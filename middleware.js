// VoterLens USA probe detection — Vercel Edge Middleware.
// Runs on every request before static files are served.
// Honest scope: this records what a web server can actually see — IP address,
// rough geography and network headers Vercel provides, user-agent, path,
// referrer, timestamp, and which probe pattern matched. It cannot identify a
// person, and it cannot see through a VPN, Tor, or incognito mode to a name.
// Ordinary voter traffic is not logged here; only requests matching a probe
// pattern below produce an event.

const PROBE_PATTERNS = [
  // Secrets / config hunting
  { id: "env-file", re: /(^|\/)\.env(\.|$|\/)/i, label: "Environment/secrets file probe" },
  { id: "git-dir", re: /(^|\/)\.git(\/|$)/i, label: "Git directory probe" },
  { id: "aws-creds", re: /(^|\/)\.aws(\/|$)|credentials(\.json)?$/i, label: "Cloud credentials probe" },
  { id: "config-file", re: /(wp-config|config\.php|configuration\.php|settings\.py|database\.yml|secrets?\.(json|ya?ml|txt))$/i, label: "Config file probe" },
  // WordPress / CMS exploit scans (VoterLens runs none of these)
  { id: "wordpress", re: /(^|\/)(wp-admin|wp-login\.php|wp-content|wp-includes|xmlrpc\.php|wp-json)/i, label: "WordPress scan" },
  { id: "cms-admin", re: /(^|\/)(administrator|phpmyadmin|pma|adminer|cpanel|webmail)(\/|$)/i, label: "CMS/database admin scan" },
  { id: "php-shell", re: /\.(php|asp|aspx|jsp|cgi)$/i, label: "Server-script probe (site is static)" },
  // Internal research / non-public material
  { id: "research-dir", re: /(^|\/)research(\/|$)/i, label: "Internal research directory probe" },
  { id: "internal-notes", re: /(SOURCES|QA-REPORT|BUILD-PATTERN|internal|private|backup|dump|export).*(\.md|\.sql|\.zip|\.tar|\.gz|\.bak)$/i, label: "Internal file / backup probe" },
  // Path traversal / encoding tricks
  { id: "traversal", re: /(\.\.|%2e%2e|%252e|%c0%ae)/i, label: "Path traversal attempt" },
  { id: "null-byte", re: /(%00|\x00)/, label: "Null-byte attempt" },
  // Exploit signatures in path or query
  { id: "sqli", re: /(union(\+|%20)+select|information_schema|sleep\(|benchmark\()/i, label: "SQL injection signature" },
  { id: "xss", re: /(<script|%3cscript|javascript:|onerror=)/i, label: "XSS signature" },
  { id: "shell-cmd", re: /(;|\||`|\$\()\s*(cat|wget|curl|bash|sh|id|whoami)\b/i, label: "Shell command signature" },
  { id: "log4shell", re: /\$\{jndi:/i, label: "Log4Shell signature" },
];

const SCANNER_UA = /(sqlmap|nikto|nmap|masscan|zgrab|dirbuster|gobuster|wpscan|nuclei|hydra|metasploit|python-requests\/|go-http-client|curl\/|wget\/)/i;

// Best-effort in-memory burst counter per edge instance. This is a signal,
// not a guarantee: edge instances are many and short-lived, so counts reset.
// Durable counting happens in the Apps Script log (see docs).
const burst = new Map();
function burstCount(ip) {
  const now = Date.now();
  const arr = (burst.get(ip) || []).filter((t) => now - t < 60000);
  arr.push(now);
  burst.set(ip, arr);
  if (burst.size > 5000) burst.clear();
  return arr.length;
}

function clientIp(req) {
  const fwd = req.headers.get("x-forwarded-for") || "";
  return (fwd.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim();
}

async function logProbe(event) {
  const endpoint = process.env.PROBE_LOG_ENDPOINT || "";
  const webhook = process.env.PROBE_ALERT_WEBHOOK || "";
  const jobs = [];
  if (endpoint) {
    jobs.push(fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type: "probe", detail: event }),
    }).catch(() => {}));
  }
  if (webhook && event.severity === "high") {
    jobs.push(fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: "VoterLens probe: " + event.patternLabel + " from " + event.ip +
        " (" + [event.city, event.region, event.country].filter(Boolean).join(", ") + ") at " + event.timestamp + " path " + event.path }),
    }).catch(() => {}));
  }
  // Edge runtime: waitUntil is provided by Vercel via the event object in
  // newer runtimes; Promise.all with a short race keeps response latency low.
  await Promise.race([Promise.all(jobs), new Promise((r) => setTimeout(r, 800))]);
}

export default async function middleware(req) {
  const url = new URL(req.url);
  const path = url.pathname;
  const query = url.search || "";
  const ua = req.headers.get("user-agent") || "";
  const ip = clientIp(req);

  let matched = null;
  for (const p of PROBE_PATTERNS) {
    if (p.re.test(path) || p.re.test(query)) { matched = p; break; }
  }
  const scannerUa = SCANNER_UA.test(ua);
  const hits = burstCount(ip);
  const burstFlag = hits >= 30;

  if (!matched && !scannerUa && !burstFlag) {
    return; // ordinary traffic: not logged, not touched
  }

  const event = {
    timestamp: new Date().toISOString(),
    ip: ip,
    // Vercel geo headers: rough location of the IP, not of a person.
    city: req.headers.get("x-vercel-ip-city") || "",
    region: req.headers.get("x-vercel-ip-country-region") || "",
    country: req.headers.get("x-vercel-ip-country") || "",
    latitude: req.headers.get("x-vercel-ip-latitude") || "",
    longitude: req.headers.get("x-vercel-ip-longitude") || "",
    // ISP/ASN is not provided by Vercel headers; look the IP up from the
    // security view. Recorded as empty rather than guessed.
    isp: "",
    asn: "",
    userAgent: ua.slice(0, 300),
    method: req.method,
    path: path.slice(0, 500),
    query: query.slice(0, 500),
    referrer: (req.headers.get("referer") || "").slice(0, 300),
    pattern: matched ? matched.id : (scannerUa ? "scanner-ua" : "burst"),
    patternLabel: matched ? matched.label : (scannerUa ? "Known scanner user-agent" : "Rapid-fire burst (30+ req/min from one IP)"),
    severity: matched ? "high" : "medium",
    burstCount60s: hits,
    note: "IP/geo identify a network connection, not a person. VPN/Tor/incognito cannot be unmasked from server logs.",
  };

  await logProbe(event);

  // Probe paths get a plain 404 — nothing to learn, nothing served.
  if (matched) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain", "cache-control": "no-store" },
    });
  }
  // Scanner-UA / burst on a real path: serve normally (could be a researcher
  // or a shared NAT), but the event is logged.
  return;
}

export const config = {
  matcher: ["/((?!_next/static|favicon.ico).*)"],
};
