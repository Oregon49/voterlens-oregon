/* VoterLens ballot-page menu — menu redesign preview 2026-12-16.
   On a state ballot page the menu narrows to ballot business: the sections
   actually on this ballot (races, judges/courts, measures, sources), plus
   one door back to the main menu of all boards. Referral tags survive. */
(function () {
  "use strict";
  function build() {
    if (document.getElementById("vl-ballot-menu")) return;
    var p = new URLSearchParams(location.search);
    var q = new URLSearchParams();
    ["org", "ref", "via", "src", "depth", "view", "state", "zip"].forEach(function (k) {
      if (p.get(k)) q.set(k, p.get(k));
    });
    var heads = Array.prototype.slice.call(document.querySelectorAll("main h2, h2"));
    var seen = {};
    heads = heads.filter(function (h) {
      var t = h.textContent.trim();
      if (!t || seen[t]) return false;
      seen[t] = true;
      return true;
    });
    var nav = document.createElement("nav");
    nav.id = "vl-ballot-menu";
    nav.setAttribute("aria-label", "On your ballot");
    nav.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:center;" +
      "background:#101d47;color:#fff;padding:10px 14px;font-family:system-ui,sans-serif";
    var label = document.createElement("label");
    label.setAttribute("for", "vl-ballot-menu-select");
    label.textContent = "On your ballot:";
    label.style.cssText = "font-weight:700;font-size:.95rem";
    var sel = document.createElement("select");
    sel.id = "vl-ballot-menu-select";
    sel.setAttribute("aria-label", "Jump to a section of your ballot");
    sel.style.cssText = "font-size:1rem;padding:9px 10px;border-radius:8px;border:0;max-width:62vw;min-height:44px";
    var opts = '<option value="">Jump to a section…</option>';
    heads.forEach(function (h, i) {
      if (!h.id) h.id = "vl-ballot-sec-" + i;
      h.style.scrollMarginTop = "70px";
      opts += '<option value="' + h.id + '">' +
        h.textContent.trim().replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</option>";
    });
    sel.innerHTML = opts;
    sel.addEventListener("change", function () {
      var t = document.getElementById(sel.value);
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
      sel.value = "";
    });
    var all = document.createElement("a");
    all.href = "../" + (q.toString() ? "?" + q.toString() : "");
    all.textContent = "All boards";
    all.style.cssText = "color:#f0c9a8;font-weight:700;font-size:.95rem;padding:10px 6px;text-decoration:none";
    nav.appendChild(label);
    nav.appendChild(sel);
    nav.appendChild(all);
    var header = document.querySelector("header");
    if (header && header.parentNode) header.parentNode.insertBefore(nav, header.nextSibling);
    else document.body.insertBefore(nav, document.body.firstChild);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
