/* VoterLens USA front door — main menu + ZIP routing.
   Menu redesign preview 2026-12-16 (Allan): the site opens on VoterLens
   with every board as a door; ZIP first if the state is unknown, then the
   main menu for that state. Referral tags (?org=, ?ref=, ?via=) are
   preserved through every door. Boards not built yet for a state open on
   an honest coming page. */
(function () {
  "use strict";
  var LIVE = { AL:"Alabama", AK:"Alaska", AZ:"Arizona", AR:"Arkansas", CA:"California", CO:"Colorado", CT:"Connecticut", DE:"Delaware", FL:"Florida", GA:"Georgia", HI:"Hawaii", ID:"Idaho", IL:"Illinois", IN:"Indiana", IA:"Iowa", KS:"Kansas", KY:"Kentucky", LA:"Louisiana", ME:"Maine", MD:"Maryland", MA:"Massachusetts", MI:"Michigan", MN:"Minnesota", MS:"Mississippi", MO:"Missouri", MT:"Montana", NE:"Nebraska", NV:"Nevada", NH:"New Hampshire", NJ:"New Jersey", NM:"New Mexico", NY:"New York", NC:"North Carolina", ND:"North Dakota", OH:"Ohio", OK:"Oklahoma", OR:"Oregon", PA:"Pennsylvania", RI:"Rhode Island", SC:"South Carolina", SD:"South Dakota", TN:"Tennessee", TX:"Texas", UT:"Utah", VT:"Vermont", VA:"Virginia", WA:"Washington", WV:"West Virginia", WI:"Wisconsin", WY:"Wyoming" };
  var SLUG = { AL:"alabama", AK:"alaska", AZ:"arizona", AR:"arkansas", CA:"california", CO:"colorado", CT:"connecticut", DE:"delaware", FL:"florida", GA:"georgia", HI:"hawaii", ID:"idaho", IL:"illinois", IN:"indiana", IA:"iowa", KS:"kansas", KY:"kentucky", LA:"louisiana", ME:"maine", MD:"maryland", MA:"massachusetts", MI:"michigan", MN:"minnesota", MS:"mississippi", MO:"missouri", MT:"montana", NE:"nebraska", NV:"nevada", NH:"new-hampshire", NJ:"new-jersey", NM:"new-mexico", NY:"new-york", NC:"north-carolina", ND:"north-dakota", OH:"ohio", OK:"oklahoma", OR:"oregon", PA:"pennsylvania", RI:"rhode-island", SC:"south-carolina", SD:"south-dakota", TN:"tennessee", TX:"texas", UT:"utah", VT:"vermont", VA:"virginia", WA:"washington", WV:"west-virginia", WI:"wisconsin", WY:"wyoming" };
  var PREVIEW = {};
  /* ZIP3 prefix ranges by state (state-level routing only). */
  var RANGES = [
    [350,369,"AL","Alabama"],[995,999,"AK","Alaska"],[850,865,"AZ","Arizona"],
    [716,729,"AR","Arkansas"],[900,961,"CA","California"],[800,816,"CO","Colorado"],
    [60,69,"CT","Connecticut"],[197,199,"DE","Delaware"],[201,201,"VA","Virginia"],[200,205,"DC","District of Columbia"],
    [320,339,"FL","Florida"],[341,349,"FL","Florida"],[300,319,"GA","Georgia"],[398,399,"GA","Georgia"],
    [967,968,"HI","Hawaii"],[832,838,"ID","Idaho"],[600,629,"IL","Illinois"],
    [460,479,"IN","Indiana"],[500,528,"IA","Iowa"],[660,679,"KS","Kansas"],
    [400,427,"KY","Kentucky"],[700,714,"LA","Louisiana"],[39,49,"ME","Maine"],
    [206,219,"MD","Maryland"],[10,27,"MA","Massachusetts"],[480,499,"MI","Michigan"],
    [550,567,"MN","Minnesota"],[386,397,"MS","Mississippi"],[630,658,"MO","Missouri"],
    [590,599,"MT","Montana"],[680,693,"NE","Nebraska"],[889,898,"NV","Nevada"],
    [30,38,"NH","New Hampshire"],[70,89,"NJ","New Jersey"],[870,884,"NM","New Mexico"],
    [100,149,"NY","New York"],[270,289,"NC","North Carolina"],[580,588,"ND","North Dakota"],
    [430,458,"OH","Ohio"],[730,732,"OK","Oklahoma"],[733,733,"TX","Texas"],[734,749,"OK","Oklahoma"],[970,979,"OR","Oregon"],
    [150,196,"PA","Pennsylvania"],[28,29,"RI","Rhode Island"],[290,299,"SC","South Carolina"],
    [570,577,"SD","South Dakota"],[370,385,"TN","Tennessee"],[750,799,"TX","Texas"],
    [840,847,"UT","Utah"],[50,54,"VT","Vermont"],[55,55,"MA","Massachusetts"],[56,59,"VT","Vermont"],[220,246,"VA","Virginia"],
    [980,994,"WA","Washington"],[247,268,"WV","West Virginia"],[530,549,"WI","Wisconsin"],
    [820,831,"WY","Wyoming"],[6,7,"PR","Puerto Rico"],[8,8,"VI","U.S. Virgin Islands"],[9,9,"PR","Puerto Rico"],[5,5,"NY","New York"],[459,459,"OH","Ohio"],[569,569,"DC","District of Columbia"],[885,885,"TX","Texas"]
  ];
  function stateForZip(zip) {
    if (!/^\d{5}$/.test(zip)) return null;
    var p = parseInt(zip.slice(0, 3), 10);
    for (var i = 0; i < RANGES.length; i++) {
      if (p >= RANGES[i][0] && p <= RANGES[i][1]) return { code: RANGES[i][2], name: RANGES[i][3] };
    }
    return null;
  }
  window.VoterLensFrontDoor = { stateForZip: stateForZip, LIVE: LIVE, PREVIEW: PREVIEW, SLUG: SLUG };

  var params = new URLSearchParams(location.search);
  var storedState = null, storedZip = null;
  try {
    storedState = localStorage.getItem("vl-state");
    storedZip = localStorage.getItem("vl-zip");
  } catch (e) {}
  var urlState = (params.get("state") || "").toUpperCase();
  var urlZip = params.get("zip") || "";
  var returning = false;
  try { returning = !!localStorage.getItem("vl-ref-code"); } catch (e) {}

  function tagQuery(code, zip) {
    var q = new URLSearchParams();
    ["org", "ref", "via", "src", "depth", "view"].forEach(function (k) {
      if (params.get(k)) q.set(k, params.get(k));
    });
    if (code) q.set("state", code.toLowerCase());
    if (zip) q.set("zip", zip);
    return q.toString();
  }
  function setStateParam(code) {
    var p = new URLSearchParams(location.search);
    p.set("state", code.toLowerCase());
    history.replaceState(null, "", location.pathname + "?" + p.toString() + location.hash);
  }
  function remember(code, zip) {
    try {
      localStorage.setItem("vl-state", code);
      if (zip) localStorage.setItem("vl-zip", zip);
    } catch (e) {}
    storedState = code;
    if (zip) storedZip = zip;
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  }

  var css = "#vl-front-door{position:fixed;inset:0;z-index:9999;overflow-y:auto;-webkit-overflow-scrolling:touch;" +
    "background:#16265c;color:#fff;font-family:Georgia,'Times New Roman',serif;" +
    "display:flex;flex-direction:column;align-items:center;justify-content:flex-start;" +
    "padding:28px 18px 40px;text-align:center;box-sizing:border-box}" +
    "#vl-front-door .vl-brand{font-size:2.6rem;font-weight:700;letter-spacing:.02em;margin:0}" +
    "#vl-front-door .vl-sub{letter-spacing:.35em;font-size:.8rem;text-transform:uppercase;" +
    "color:#f0c9a8;margin:6px 0 0}" +
    "#vl-front-door .vl-rule{width:120px;height:3px;background:#b5442c;margin:18px auto}" +
    "#vl-front-door .vl-tag{font-style:italic;font-size:1.15rem;margin:0 0 8px}" +
    "#vl-front-door .vl-note{font-family:system-ui,sans-serif;font-size:.95rem;line-height:1.45;" +
    "max-width:26rem;margin:0 auto 20px;color:#dbe2f5}" +
    "#vl-front-door form{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:8px}" +
    "#vl-front-door input{font-size:1.4rem;padding:12px 14px;width:9.5rem;text-align:center;" +
    "border-radius:10px;border:2px solid #fff;letter-spacing:.15em}" +
    "#vl-front-door button{font-size:1.1rem;padding:12px 22px;border-radius:10px;border:0;" +
    "background:#b5442c;color:#fff;font-weight:700;cursor:pointer}" +
    "#vl-front-door .vl-msg{font-family:system-ui,sans-serif;font-size:1rem;line-height:1.5;" +
    "max-width:26rem;margin:18px auto 0;min-height:1.5em}" +
    "#vl-front-door .vl-msg a{color:#f0c9a8}" +
    "#vl-front-door .vl-foot{font-family:system-ui,sans-serif;font-size:.8rem;color:#aebadd;margin-top:26px;max-width:26rem;line-height:1.5}" +
    "#vl-front-door .vl-menu{width:100%;max-width:30rem;display:flex;flex-direction:column;gap:10px;margin-top:6px;text-align:left}" +
    "#vl-front-door .vl-door{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;min-height:60px;" +
    "background:#fff;color:#16265c;border:0;border-radius:12px;padding:12px 16px;cursor:pointer;text-decoration:none;" +
    "font-family:system-ui,sans-serif;text-align:left}" +
    "#vl-front-door .vl-door:active{background:#f0c9a8}" +
    "#vl-front-door .vl-door b{font-size:1.12rem;display:block;line-height:1.25}" +
    "#vl-front-door .vl-door span{font-size:.86rem;color:#445;display:block;line-height:1.35;margin-top:2px}" +
    "#vl-front-door .vl-door .vl-arrow{margin-left:auto;font-size:1.3rem;color:#b5442c;flex:none}" +
    "#vl-front-door .vl-pill{display:inline-block;background:#b5442c;color:#fff;border-radius:999px;" +
    "padding:1px 9px;font-size:.72rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;vertical-align:2px;margin-left:6px}" +
    "#vl-front-door .vl-changezip{background:transparent;border:1px solid #aebadd;color:#dbe2f5;" +
    "font-size:.95rem;padding:10px 18px;margin-top:18px}" +
    "#vl-change-state{position:fixed;right:12px;bottom:12px;z-index:9998;background:#16265c;color:#fff;" +
    "border:1px solid #fff;border-radius:999px;padding:8px 14px;font-size:.85rem;cursor:pointer;" +
    "font-family:system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.35)}";

  function ensureStyle() {
    if (document.getElementById("vl-front-door-style")) return;
    var style = document.createElement("style");
    style.id = "vl-front-door-style";
    style.textContent = css;
    document.head.appendChild(style);
  }
  function openOverlay(label) {
    ensureStyle();
    var old = document.getElementById("vl-front-door");
    if (old) old.remove();
    var door = document.createElement("div");
    door.id = "vl-front-door";
    door.setAttribute("role", "dialog");
    door.setAttribute("aria-label", label);
    document.body.appendChild(door);
    document.body.style.overflow = "hidden";
    return door;
  }
  function closeOverlay() {
    var door = document.getElementById("vl-front-door");
    if (door) door.remove();
    document.body.style.overflow = "";
  }

  function showChangeChip() {
    if (document.getElementById("vl-change-state")) return;
    var chip = document.createElement("button");
    chip.id = "vl-change-state";
    chip.type = "button";
    chip.textContent = "VoterLens USA · Oregon — all boards / change ZIP";
    chip.addEventListener("click", function () { showMainMenu("OR", storedZip); });
    document.body.appendChild(chip);
  }

  function enterOregon(zip, tab) {
    remember("OR", zip);
    setStateParam("OR");
    closeOverlay();
    showChangeChip();
    if (tab) {
      var t = document.getElementById("tab-" + tab);
      if (t) t.click();
    }
    var main = document.getElementById("main-content");
    if (main) main.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }

  /* Board doors. Real pages where they exist; honest "coming" doors where
     a board is not built yet for that state. Nothing here invents data. */
  function doorsFor(code, zip) {
    var slug = SLUG[code], name = LIVE[code], q = tagQuery(code, zip);
    var ballotFile = code === "WY" ? "wyoming-ballot-2026.html" : slug + "-ballot.html";
    var countiesFile = code === "AK" ? "alaska-boroughs.html"
      : code === "LA" ? "louisiana-parishes.html"
      : code === "WY" ? "wyoming-counties-courts.html" : slug + "-counties.html";
    function coming(board) {
      return "assets/board-coming.html?board=" + encodeURIComponent(board) + "&" + q;
    }
    if (code === "OR") {
      return [
        { title: "Your Ballot", sub: "Your Oregon races, judges, and measures in plain English", tab: "ballot" },
        { title: "The Judges Board", sub: "Judges by level — federal, Oregon, local", href: "assets/judicial-watch.html?" + q },
        { title: "Lawmaker Grades", sub: "How Oregon lawmakers scored", tab: "grades" },
        { title: "Measure Guide", sub: "Ballot measures, explained plainly", tab: "measures" },
        { title: "Key Votes", sub: "The votes that mattered, on the record", tab: "votes" },
        { title: "Bill Stripper", sub: "Federal bills stripped plain — poison pills flagged", href: "assets/bill-stripper.html?" + q },
        { title: "Your Federal Reps & Votes", sub: "Senators and House members — how each voted", href: "assets/federal-reps.html?state=" + code + "&" + q },
      { title: "Journalist Scoreboard", sub: "How straight was the news — five outlets scored", href: "assets/journalist-scoreboard.html?" + q },
        { title: "Supreme Court Scoreboard", sub: "Does each ruling match the Constitution as written", href: "assets/scotus-scoreboard.html?" + q },
        { title: "AI Constitutional Arbiter", sub: "Two AIs argue the case, Arbiter projects", href: "assets/ai-arbiter.html?" + q },
        { title: "Who Wrote This Rule?", sub: "Where a rule came from and who wrote it", href: "assets/who-wrote-this-rule.html?" + q },
        { title: "Lame-Duck Judicial Tracker", sub: "Pending nominees and the Jan 3 countdown", href: "assets/lame-duck-judicial-tracker.html?" + q },
        { title: "Referendum", sub: "Raise your hand, get the signature sheet", href: "assets/referendum.html?" + q },
        { title: "Get Alerts", sub: "We tell you when something happens", href: "assets/get-alerts.html?" + q },
        { title: "So You Want to Run", sub: "Running for office in Oregon, step by step", href: "assets/run-for-office.html?" + q },
        { title: "Find Your Match", sub: "Match your priorities to documented positions", tab: "match" },
        { title: "How It Works", sub: "How VoterLens gathers and checks its facts", tab: "method" },
        { title: "Give Feedback", sub: "Tell us what is missing or wrong", tab: "feedback" }
      ];
    }
    return [
      { title: "Your Ballot", sub: "Your " + name + " races, judges, and measures in plain English", href: "assets/" + ballotFile + "?" + q },
      { title: "The Judges Board", sub: "Judges by level — federal, " + name + ", local", href: "assets/judicial-watch.html?" + q },
      { title: "Lawmaker Grades", sub: name + " lawmaker roster — grades for " + name + " are coming", href: "assets/" + slug + "-lawmaker-roster.html?" + q },
      { title: "Measure Guide", sub: "Measures are covered on your " + name + " ballot page", href: "assets/" + ballotFile + "?" + q },
      { title: "Key Votes", sub: "The votes that mattered — coming for " + name, coming: true, href: coming("Key Votes") },
      { title: "Bill Stripper", sub: "Federal bills stripped plain — poison pills flagged", href: "assets/bill-stripper.html?" + q },
      { title: "Your Federal Reps & Votes", sub: "Senators and House members — how each voted", href: "assets/federal-reps.html?state=" + code + "&" + q },
      { title: "Journalist Scoreboard", sub: "How straight was the news — five outlets scored", href: "assets/journalist-scoreboard.html?" + q },
      { title: "Supreme Court Scoreboard", sub: "Does each ruling match the Constitution as written", href: "assets/scotus-scoreboard.html?" + q },
      { title: "AI Constitutional Arbiter", sub: "Two AIs argue the case, Arbiter projects", href: "assets/ai-arbiter.html?" + q },
      { title: "Who Wrote This Rule?", sub: "Where a rule came from and who wrote it", href: "assets/who-wrote-this-rule.html?" + q },
      { title: "Lame-Duck Judicial Tracker", sub: "Pending nominees and the Jan 3 countdown", href: "assets/lame-duck-judicial-tracker.html?" + q },
      { title: "Referendum", sub: "Raise your hand, get the signature sheet", href: "assets/referendum.html?" + q },
        { title: "Get Alerts", sub: "We tell you when something happens", href: "assets/get-alerts.html?" + q },
      { title: "So You Want to Run", sub: "Running for office — the " + name + " guide is coming", coming: true, href: coming("So You Want to Run") },
      { title: "Counties & Courts", sub: name + " counties and courts, in overview", href: "assets/" + countiesFile + "?" + q },
      { title: "Find Your Match", sub: "Match your priorities to documented positions — coming for " + name, coming: true, href: coming("Find Your Match") },
      { title: "How It Works", sub: name + " overview, official sources, and caveats", href: "assets/" + slug + ".html?" + q },
      { title: "Give Feedback", sub: "Tell us what is missing or wrong — coming for " + name, coming: true, href: coming("Give Feedback") }
    ];
  }

  function showMainMenu(code, zip) {
    var name = LIVE[code];
    if (!name) { showDoor(false); return; }
    remember(code, zip);
    var door = openOverlay("VoterLens USA — " + name + " main menu");
    var html =
      '<p class="vl-brand">VoterLens</p>' +
      '<p class="vl-sub">USA · ' + esc(name) + '</p>' +
      '<div class="vl-rule"></div>' +
      '<p class="vl-tag">Your ballot in plain English.</p>' +
      '<p class="vl-note">Every board, one door each. Pick where you want to go — ' +
      'nothing is hidden in a menu.</p>' +
      '<nav class="vl-menu" aria-label="VoterLens boards">';
    doorsFor(code, zip).forEach(function (d, i) {
      var pill = d.coming ? '<em class="vl-pill">Coming</em>' : "";
      var inner = "<span style=\"flex:1\"><b>" + esc(d.title) + pill + "</b><span>" + esc(d.sub) + "</span></span>" +
        '<span class="vl-arrow" aria-hidden="true">›</span>';
      if (d.tab) {
        html += '<button type="button" class="vl-door" data-tab="' + esc(d.tab) + '">' + inner + "</button>";
      } else {
        html += '<a class="vl-door" href="' + esc(d.href) + '">' + inner + "</a>";
      }
    });
    html += "</nav>" +
      '<button type="button" class="vl-changezip" id="vl-menu-changezip">Not ' + esc(name) + '? Change ZIP</button>' +
      '<p class="vl-foot">Free and nonpartisan. Sources and caveats are shown plainly on each page. ' +
      'Boards marked Coming are not built yet — the door tells you so instead of showing a half-finished page.</p>';
    door.innerHTML = html;
    door.scrollTop = 0;
    door.querySelectorAll("[data-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () { enterOregon(zip, btn.getAttribute("data-tab")); });
    });
    door.querySelector("#vl-menu-changezip").addEventListener("click", function () { showDoor(true); });
  }

  function showDoor(force) {
    var door = openOverlay("VoterLens USA — enter your ZIP code");
    door.innerHTML =
      '<p class="vl-brand">VoterLens</p>' +
      '<p class="vl-sub">USA</p>' +
      '<div class="vl-rule"></div>' +
      '<p class="vl-tag">Your ballot in plain English.</p>' +
      '<p class="vl-note">Races, measures, judges, and candidate money, with sources and caveats shown plainly. ' +
      'Free and nonpartisan. Enter your ZIP code and we&rsquo;ll show you every board for your state.</p>' +
      '<form id="vl-zip-form"><label class="vl-note" for="vl-zip" style="width:100%;margin:0">ZIP code</label>' +
      '<input id="vl-zip" name="zip" inputmode="numeric" autocomplete="postal-code" ' +
      'pattern="[0-9]{5}" maxlength="5" placeholder="97355" aria-label="ZIP code">' +
      '<button type="submit">Show my boards</button></form>' +
      '<p class="vl-msg" id="vl-zip-msg" role="status" aria-live="polite"></p>' +
      '<p class="vl-foot">All fifty states are in. Caveats and sources are shown plainly on each state page.</p>';
    var input = door.querySelector("#vl-zip");
    var msg = door.querySelector("#vl-zip-msg");
    if (storedZip) input.value = storedZip;
    input.focus();
    door.querySelector("#vl-zip-form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var zip = input.value.trim();
      var st = stateForZip(zip);
      if (!st) {
        msg.textContent = "That doesn't look like a 5-digit ZIP code. Check it and try again.";
        return;
      }
      if (LIVE[st.code]) { showMainMenu(st.code, zip); return; }
      remember(st.code, zip);
      setStateParam(st.code);
      msg.innerHTML = "Your ZIP is in <strong>" + esc(st.name) + "</strong>. VoterLens covers the fifty states; " +
        esc(st.name) + " voters use their state-of-residence ballot. Enter that ZIP, or " +
        '<a href="#" id="vl-see-oregon">see how the Oregon boards work</a>.';
      var link = door.querySelector("#vl-see-oregon");
      if (link) link.addEventListener("click", function (e) {
        e.preventDefault(); showMainMenu("OR", null);
      });
    });
  }

  /* Ballot-page dropdown narrows to ballot business; other pages keep the
     full board list. The ballot page already has its own section jump;
     this keeps the top dropdown honest about where you are. */
  function wireBallotDropdown() {
    var sel = document.getElementById("view-jump-select");
    if (!sel || sel.getAttribute("data-vl-wired")) return;
    sel.setAttribute("data-vl-wired", "1");
    var label = document.querySelector('label[for="view-jump-select"]');
    var full = sel.innerHTML;
    var narrowed =
      '<option value="">On your ballot…</option>' +
      '<option value="vl-ballot-top">Top of your ballot</option>' +
      '<option value="vl-ballot-races">Races</option>' +
      '<option value="vl-ballot-judicial">Judicial offices</option>' +
      '<option value="vl-ballot-measures">Ballot measures</option>' +
      '<option value="vl-ballot-missing">Missing something?</option>';
    function activeTab() {
      var t = document.querySelector('[id^="tab-"][aria-selected="true"]');
      return t ? t.id.replace("tab-", "") : "ballot";
    }
    function apply() {
      if (activeTab() === "ballot") {
        sel.innerHTML = narrowed;
        if (label) label.textContent = "On your ballot:";
        sel.setAttribute("aria-label", "Jump to a section of your ballot");
      } else {
        sel.innerHTML = full;
        if (label) label.textContent = "Go to:";
        sel.setAttribute("aria-label", "Go to a section of VoterLens");
      }
    }
    sel.addEventListener("change", function () {
      var v = sel.value;
      if (v.indexOf("vl-ballot-") !== 0) return;
      var ids = {
        "vl-ballot-top": "jump-top",
        "vl-ballot-races": "ballot-result",
        "vl-ballot-judicial": "jump-judicial",
        "vl-ballot-measures": "jump-measure",
        "vl-ballot-missing": "jump-missing"
      };
      var target = document.getElementById(ids[v]) || document.getElementById("main-content");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      sel.value = "";
    });
    document.querySelectorAll('[id^="tab-"]').forEach(function (t) {
      t.addEventListener("click", function () { setTimeout(apply, 0); });
    });
    apply();
  }

  function init() {
    wireBallotDropdown();
    /* Deep links (hash anchors from QR codes already in the wild) still
       land where they always did. */
    if (location.hash && location.hash.length > 1 && (!urlState || urlState === "OR")) {
      var anchor = location.hash.slice(1);
      enterOregon(storedZip, "ballot");
      setTimeout(function () {
        var t = document.getElementById(anchor);
        if (t) t.scrollIntoView({ block: "start" });
      }, 350);
      return;
    }
    var zipState = urlZip ? stateForZip(urlZip) : null;
    var known = (zipState && zipState.code) || urlState || storedState ||
      (returning ? "OR" : null);
    /* Allan's flow: opening starts at ZIP entry (prefilled for returning
       phones), then the state main menu. An explicit ?state=/?zip= link —
       e.g. "All boards" back from a board page — goes straight to that
       state's main menu, since the ZIP step already happened. */
    if ((urlState || urlZip) && known && LIVE[known]) {
      showMainMenu(known, urlZip || storedZip);
      return;
    }
    showDoor(false);
    if (known && known !== "OR") {
      var msg = document.getElementById("vl-zip-msg");
      if (msg) msg.textContent = "VoterLens " + known + " is not yet available.";
    }
  }
  if (document.body) { init(); }
  else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireBallotDropdown);
  }
})();
