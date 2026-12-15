# VoterLens USA — Probe Detection

Built Dec 14, 2026 on branch `probe-detection-2026-12-14`, stacked on
`voterlens-usa-frontdoor-2026-12-14`. **Not merged, not live.** Allan's go
required, same as the front door.

## What it does

`middleware.js` (Vercel Edge Middleware) sees every request before static
files are served. Ordinary voter traffic passes untouched and unlogged.
Requests matching a probe pattern produce one evidence event and, for
probe paths, a plain 404:

- Secrets/config hunting: `.env`, `.git/`, `.aws/`, `wp-config`, `config.php`, …
- WordPress/CMS/database-admin scans (`wp-admin`, `xmlrpc.php`, `phpmyadmin`, …)
- Server-script probes (`.php`, `.asp`, … — the site is static)
- Internal material: `research/`, `SOURCES.md`, `QA-REPORT*`, backups/dumps
- Traversal, null-byte, SQLi/XSS/shell/Log4Shell signatures in path or query
- Known scanner user-agents (sqlmap, nikto, nmap, nuclei, …)
- Rapid-fire bursts: 30+ requests/minute from one IP (best-effort per edge
  instance; durable counting is in the log)

Each event records: timestamp (UTC), IP, rough city/region/country and
lat/long from Vercel's geo headers, user-agent, method, path, query,
referrer, pattern matched, severity. Events POST to the existing Apps
Script analytics endpoint as `{type:"probe", detail:{...}}`, so they land
in the same sheet infrastructure as analytics — evidence copies Allan
already controls.

`assets/security.html` is the admin view (noindex; data requires the admin
password, entered per visit, never stored). It lists events, counts by
pattern, most frequent IPs, and an ISP/ASN lookup link per IP.

## Honest limits — read this before trusting it

- **An IP is a network connection, not a person.** Geo is the rough
  location of the IP, often the provider's hub city, not a street address.
- **VPN, Tor, and incognito cannot be unmasked** from server logs.
  Incognito only affects the visitor's own browser history. A VPN/Tor exit
  IP identifies the exit node, nothing behind it.
- **ISP/ASN is not in Vercel's headers.** The security view links each IP
  to a lookup; the provider shown there is who an abuse report goes to.
- Burst counting in middleware is per edge instance and resets; treat it
  as a signal. The sheet is the durable record.
- This detects probes; it does not make the site invulnerable. The real
  protection is that there is nothing sensitive to reach (see hardening).

## Alerts — how Allan learns it's happening

Two paths, either or both; both need Allan's approval/setup because they
touch his accounts:

1. **Apps Script email alert (recommended, fits existing stack).** Paste
   the snippet below into the existing analytics Apps Script project. On
   each `type:"probe"` event it appends to a `probes` sheet tab and, for
   high-severity events (throttled to one email per IP per hour), emails
   Allan. Also implements `action:"probe-list"` for the security view,
   gated by the same admin token the dashboard uses.
2. **Webhook.** Set Vercel env var `PROBE_ALERT_WEBHOOK` to a webhook URL
   (e.g. a chat/SMS bridge Allan chooses); high-severity probes POST a
   one-line alert. And/or `PROBE_LOG_ENDPOINT` to override the log target.

Until one is set up, events are still logged to the Apps Script endpoint
if it accepts the payload — but nobody is notified in real time. That gap
is stated plainly so it isn't mistaken for coverage.

### Apps Script snippet (Allan pastes; not auto-installed)

```javascript
// --- Probe detection additions ---
// In doPost(e), before existing handling, parse body once. If
// body.type === 'probe': appendProbe_(body.detail); return json_({ok:true});
// If body.action === 'probe-list': check body.token against the same admin
// token the dashboard uses; return json_({ok:true, events: readProbes_()}).

function appendProbe_(d) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('probes') || ss.insertSheet('probes');
  if (sh.getLastRow() === 0) sh.appendRow(['timestamp','ip','city','region','country','pattern','severity','method','path','query','userAgent','referrer','json']);
  sh.appendRow([d.timestamp, d.ip, d.city, d.region, d.country, d.patternLabel || d.pattern,
    d.severity, d.method, d.path, d.query, d.userAgent, d.referrer, JSON.stringify(d)]);
  if (d.severity === 'high') {
    var cache = CacheService.getScriptCache();
    var key = 'probe-alert-' + d.ip;
    if (!cache.get(key)) {
      cache.put(key, '1', 3600); // one email per IP per hour
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
        'VoterLens probe: ' + (d.patternLabel || d.pattern),
        'When (UTC): ' + d.timestamp + '\nIP: ' + d.ip +
        '\nRough location: ' + [d.city, d.region, d.country].filter(Boolean).join(', ') +
        '\nPath: ' + d.method + ' ' + d.path + (d.query || '') +
        '\nTool/browser: ' + d.userAgent +
        '\n\nAn IP identifies a network connection, not a person. VPN/Tor/incognito cannot be unmasked from server logs.' +
        '\nISP/ASN lookup: https://ipinfo.io/' + d.ip);
    }
  }
}

function readProbes_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('probes');
  if (!sh || sh.getLastRow() < 2) return [];
  var rows = sh.getRange(2, 13, sh.getLastRow() - 1, 1).getValues();
  return rows.map(function (r) { try { return JSON.parse(r[0]); } catch (e) { return null; } })
             .filter(Boolean).reverse().slice(0, 500);
}
```

Note: the existing `doPost` structure wasn't available to edit from here,
so integration points are described, not assumed. Whoever pastes it wires
the two branches into the existing handler and keeps the existing admin
token check for `probe-list`.

## Hardening in this branch

- `vercel.json`: security headers on all paths (nosniff, frame denial,
  referrer policy, permissions policy, HSTS) while keeping the no-cache
  rule on `/`, `/index.html`, `/sw.js`, and adding no-cache for
  `/assets/*.html` state pages.
- `.vercelignore`: `research/` and internal docs never deploy.
- Probe paths 404 at the edge even if a file somehow exists.

## What Allan must approve to go live

1. Merge order: front door (+ referral chain) first or together, then this
   branch — it stacks cleanly on the front-door branch.
2. Paste the Apps Script snippet (or approve a crew doing it with him) so
   logging, the security view, and email alerts actually work end to end.
3. Optional: set `PROBE_ALERT_WEBHOOK` / `PROBE_LOG_ENDPOINT` in Vercel.
4. After deploy: test with a deliberate probe (e.g. visit `/.env` and
   `/wp-admin`) and confirm the event + email arrive.
