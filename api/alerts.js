/* VoterLens USA — email opt-in + referendum forms (PREVIEW build, Dec 26, 2026).
 *
 * Allan approved building this on a preview branch only. Nothing here sends
 * an alert to a real subscriber.
 *
 * How it works in preview:
 *  - subscribe: validates email/categories/consent, mints a signed token
 *    (HMAC, ALERTS_SECRET env; a clearly-labeled preview fallback secret is
 *    used only when ALERTS_LIVE is not "1"), and returns a confirm link in
 *    the response so Allan can tap through the double-opt-in flow. If
 *    RESEND_API_KEY is set, a copy of the signup is forwarded to Allan
 *    (adplagmann@gmail.com, the only recipient the unverified Resend sender
 *    can reach — same pattern as api/submit-ballot.js). The confirmation
 *    email to the subscriber is sent ONLY when ALERTS_LIVE=1 AND
 *    ALERTS_FROM (a verified-domain sender) are set in Vercel.
 *  - confirm / manage / stop: token carries email + categories; manage and
 *    stop validate the token. There is no subscriber database yet (TODO:
 *    hosted Postgres per Dec 23 design) — in preview the token IS the
 *    record, and Allan's forwarded copy is the list. Do not launch publicly
 *    until storage, Resend domain verification, and postal-address footer
 *    are in place.
 *  - suggest / raise-hand: referendum forms; forwarded to Allan by Resend
 *    when the key is set, otherwise accepted in test mode with a plain
 *    message. Separate consent from alerts.
 *
 * Secrets are read from env only. Never hardcode a real secret here.
 */
'use strict';
var crypto = require('crypto');

var OWNER_TO = ['adplagmann@gmail.com'];
var CATEGORIES = ['bill-stripped', 'vote-taken', 'court-hears', 'court-rules'];

function json(res, code, obj) {
  res.setHeader('Content-Type', 'application/json');
  res.statusCode = code;
  res.end(JSON.stringify(obj));
}
function clean(v, max) { return typeof v === 'string' ? v.trim().slice(0, max || 500) : ''; }
function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v || ''); }
function secret() {
  if (process.env.ALERTS_SECRET) return process.env.ALERTS_SECRET;
  if (process.env.ALERTS_LIVE === '1') return null; // refuse live without a real secret
  return 'preview-only-not-a-secret';
}
function sign(payload) {
  var body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  var sig = crypto.createHmac('sha256', secret()).update(body).digest('base64url');
  return body + '.' + sig;
}
function verify(token) {
  if (!secret() || typeof token !== 'string') return null;
  var parts = token.split('.');
  if (parts.length !== 2) return null;
  var expect = crypto.createHmac('sha256', secret()).update(parts[0]).digest('base64url');
  if (expect.length !== parts[1].length ||
      !crypto.timingSafeEqual(Buffer.from(expect), Buffer.from(parts[1]))) return null;
  try { return JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8')); }
  catch (e) { return null; }
}
async function forwardToOwner(subject, lines) {
  var key = process.env.RESEND_API_KEY;
  if (!key) return { forwarded: false, reason: 'RESEND_API_KEY not set' };
  try {
    var r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json',
                 'User-Agent': 'voterlens-alerts/1.0' },
      body: JSON.stringify({ from: 'VoterLens <onboarding@resend.dev>', to: OWNER_TO,
                             subject: subject, text: lines.join('\n') }),
      signal: AbortSignal.timeout(20000)
    });
    return { forwarded: r.ok, reason: r.ok ? '' : 'Resend refused (' + r.status + ')' };
  } catch (e) { return { forwarded: false, reason: 'email service unreachable' }; }
}
async function sendConfirmEmail(email, confirmUrl) {
  // Live-only path: requires Allan's go (ALERTS_LIVE=1), a verified-domain
  // sender (ALERTS_FROM), and the Resend key. Otherwise never sends.
  if (process.env.ALERTS_LIVE !== '1' || !process.env.ALERTS_FROM || !process.env.RESEND_API_KEY) {
    return { sent: false, reason: 'preview mode — confirmation email not sent' };
  }
  var r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + process.env.RESEND_API_KEY,
               'Content-Type': 'application/json', 'User-Agent': 'voterlens-alerts/1.0' },
    body: JSON.stringify({
      from: process.env.ALERTS_FROM, to: [email],
      subject: 'Confirm your VoterLens USA alerts',
      text: ['Tap this link to confirm your VoterLens USA alerts:', '', confirmUrl, '',
             'If you did not ask for this, ignore this email and nothing happens.',
             '', 'VoterLens USA · ' + (process.env.ALERTS_POSTAL_ADDRESS || '[postal address not set]')]
    }),
    signal: AbortSignal.timeout(20000)
  });
  return { sent: r.ok, reason: r.ok ? '' : 'Resend refused (' + r.status + ')' };
}

module.exports = async function (req, res) {
  if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'Use POST.' });
  if (!secret()) return json(res, 503, { ok: false, error: 'Alerts are not connected yet. Please try again later.' });
  var body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  var kind = clean(body.kind, 40);
  var origin = 'https://' + (req.headers['x-forwarded-host'] || req.headers.host || 'voterlensusa.com');

  if (kind === 'subscribe') {
    var email = clean(body.email, 160).toLowerCase();
    var zip = clean(body.zip, 5);
    var cats = Array.isArray(body.categories)
      ? body.categories.filter(function (c) { return CATEGORIES.indexOf(c) !== -1; }) : [];
    if (!isEmail(email)) return json(res, 400, { ok: false, error: 'Enter a valid email address.' });
    if (zip && !/^\d{5}$/.test(zip)) return json(res, 400, { ok: false, error: 'ZIP must be 5 digits, or leave it blank.' });
    if (!cats.length) return json(res, 400, { ok: false, error: 'Check at least one kind of alert.' });
    if (body.consent !== true) return json(res, 400, { ok: false, error: 'Check the consent box so we know you asked for these alerts.' });
    var payload = { t: 'alerts', email: email, zip: zip, cats: cats,
                    stateOnly: body.stateOnly === true, iat: Date.now() };
    var token = sign(payload);
    var confirmUrl = origin + '/assets/alerts-manage.html?action=confirm&token=' + encodeURIComponent(token);
    var fwd = await forwardToOwner('VoterLens alerts signup (preview) — ' + email, [
      'Alerts signup from VoterLens USA (preview build)', '',
      'Email: ' + email, 'ZIP: ' + (zip || 'Not given'),
      'Categories: ' + cats.join(', '), 'Only my state: ' + (payload.stateOnly ? 'yes' : 'no'),
      'Consent: yes, unchecked-by-default box checked by subscriber',
      'When: ' + new Date(payload.iat).toISOString(), '',
      'Confirm link (double opt-in): ' + confirmUrl
    ]);
    var sent = await sendConfirmEmail(email, confirmUrl);
    return json(res, 200, { ok: true, preview: !sent.sent,
      message: sent.sent
        ? 'Check your email. We sent a confirmation link — tap it and you are in. If you did not ask for this, ignore it and nothing happens.'
        : 'Preview mode: no email was sent. Tap the confirmation link below to test the next step.',
      confirmUrl: sent.sent ? null : confirmUrl,
      forwardedToOwner: fwd.forwarded });
  }

  if (kind === 'confirm' || kind === 'manage' || kind === 'stop' || kind === 'delete') {
    var data = verify(clean(body.token, 2000));
    if (!data || data.t !== 'alerts') return json(res, 400, { ok: false, error: 'That link is not valid. Sign up again to get a fresh one.' });
    if (kind === 'confirm') {
      await forwardToOwner('VoterLens alerts confirmed (preview) — ' + data.email,
        ['Confirmed alerts signup (double opt-in complete)', '', 'Email: ' + data.email,
         'Categories: ' + (data.cats || []).join(', ')]);
      return json(res, 200, { ok: true, email: data.email, cats: data.cats, zip: data.zip,
        stateOnly: !!data.stateOnly,
        message: 'You are in. You will get an alert when the items you checked happen.' });
    }
    if (kind === 'manage' && Array.isArray(body.categories)) {
      var newCats = body.categories.filter(function (c) { return CATEGORIES.indexOf(c) !== -1; });
      if (!newCats.length) return json(res, 400, { ok: false, error: 'Check at least one kind of alert, or use Stop all alerts.' });
      data.cats = newCats; data.stateOnly = body.stateOnly === true;
      await forwardToOwner('VoterLens alerts changed (preview) — ' + data.email,
        ['Alert choices changed', '', 'Email: ' + data.email, 'Categories: ' + newCats.join(', ')]);
      return json(res, 200, { ok: true, email: data.email, cats: newCats,
        token: sign(data), message: 'Your alert choices are saved.' });
    }
    if (kind === 'stop' || kind === 'delete') {
      await forwardToOwner('VoterLens alerts ' + (kind === 'stop' ? 'stopped' : 'deleted') + ' (preview) — ' + data.email,
        ['Subscriber asked to ' + (kind === 'stop' ? 'stop all alerts' : 'delete their information') + '.', '',
         'Email: ' + data.email]);
      return json(res, 200, { ok: true, email: data.email,
        message: kind === 'stop' ? 'Done. All alerts are stopped.' : 'Done. Your information is deleted from the alerts list.' });
    }
    return json(res, 200, { ok: true, email: data.email, cats: data.cats, zip: data.zip, stateOnly: !!data.stateOnly });
  }

  if (kind === 'suggest' || kind === 'raise-hand') {
    var rEmail = clean(body.email, 160).toLowerCase();
    if (!isEmail(rEmail)) return json(res, 400, { ok: false, error: 'Enter a valid email address.' });
    if (body.consent !== true) return json(res, 400, { ok: false, error: 'Check the consent box so we know you asked for this.' });
    var subject, lines;
    if (kind === 'suggest') {
      var idea = clean(body.idea, 1000);
      if (!idea) return json(res, 400, { ok: false, error: 'Tell us the item you are suggesting.' });
      subject = 'Referendum item suggestion — VoterLens USA';
      lines = ['Referendum item suggestion', '', 'From: ' + rEmail,
               'ZIP: ' + (clean(body.zip, 5) || 'Not given'), '', idea];
    } else {
      subject = 'Referendum raise-hand — VoterLens USA';
      lines = ['A voter raised their hand for the referendum signature sheet.', '',
               'Email: ' + rEmail, 'ZIP: ' + (clean(body.zip, 5) || 'Not given'),
               'Sheet choice: ' + (clean(body.sheet, 40) || 'Not given'),
               'Consent: separate referendum consent checked'];
    }
    var f = await forwardToOwner(subject, lines);
    return json(res, 200, { ok: true, forwardedToOwner: f.forwarded,
      message: kind === 'suggest'
        ? 'Thank you — your suggestion was received. Allan picks one or two items; if yours is picked, raise-hand signups open for it here.'
        : 'Your hand is raised. When the item opens, the signature sheet and plain instructions will be sent to your email. You sign in ink and mail the sheet to the signature collector — never to VoterLens.' });
  }

  return json(res, 400, { ok: false, error: 'Unknown form type.' });
};
