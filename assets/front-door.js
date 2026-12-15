/* VoterLens USA front door — ZIP routing. Preview build 2026-12-14.
   Oregon is live in this build. Ten more states are built and in preview
   (separate branches, not merged); the rest are not yet available.
   Referral tags (?org=, ?ref=, ?via=) are preserved through routing. */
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
  window.VoterLensFrontDoor = { stateForZip: stateForZip, LIVE: LIVE, PREVIEW: PREVIEW };

  var params = new URLSearchParams(location.search);
  var storedState = null, storedZip = null;
  try {
    storedState = localStorage.getItem("vl-state");
    storedZip = localStorage.getItem("vl-zip");
  } catch (e) {}
  var urlState = (params.get("state") || "").toUpperCase();
  /* Existing Oregon phones (referral code already minted) skip the door. */
  var returning = false;
  try { returning = !!localStorage.getItem("vl-ref-code"); } catch (e) {}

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
  }

  var css = "#vl-front-door{position:fixed;inset:0;z-index:9999;overflow-y:auto;" +
    "background:#16265c;color:#fff;font-family:Georgia,'Times New Roman',serif;" +
    "display:flex;flex-direction:column;align-items:center;justify-content:center;" +
    "padding:24px 20px;text-align:center;box-sizing:border-box}" +
    "#vl-front-door .vl-brand{font-size:2.6rem;font-weight:700;letter-spacing:.02em;margin:0}" +
    "#vl-front-door .vl-sub{letter-spacing:.35em;font-size:.8rem;text-transform:uppercase;" +
    "color:#f0c9a8;margin:6px 0 0}" +
    "#vl-front-door .vl-rule{width:120px;height:3px;background:#b5442c;margin:18px auto}" +
    "#vl-front-door .vl-tag{font-style:italic;font-size:1.15rem;margin:0 0 8px}" +
    "#vl-front-door .vl-note{font-family:system-ui,sans-serif;font-size:.95rem;line-height:1.45;" +
    "max-width:26rem;margin:0 auto 20px;color:#dbe2f5}" +
    "#vl-front-door form{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}" +
    "#vl-front-door input{font-size:1.4rem;padding:12px 14px;width:9.5rem;text-align:center;" +
    "border-radius:10px;border:2px solid #fff;letter-spacing:.15em}" +
    "#vl-front-door button{font-size:1.1rem;padding:12px 22px;border-radius:10px;border:0;" +
    "background:#b5442c;color:#fff;font-weight:700;cursor:pointer}" +
    "#vl-front-door .vl-msg{font-family:system-ui,sans-serif;font-size:1rem;line-height:1.5;" +
    "max-width:26rem;margin:18px auto 0;min-height:1.5em}" +
    "#vl-front-door .vl-msg a{color:#f0c9a8}" +
    "#vl-front-door .vl-foot{font-family:system-ui,sans-serif;font-size:.8rem;color:#aebadd;margin-top:26px}" +
    "#vl-change-state{position:fixed;right:12px;bottom:12px;z-index:9998;background:#16265c;color:#fff;" +
    "border:1px solid #fff;border-radius:999px;padding:8px 14px;font-size:.85rem;cursor:pointer;" +
    "font-family:system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.35)}";

  function showChangeChip() {
    if (document.getElementById("vl-change-state")) return;
    var chip = document.createElement("button");
    chip.id = "vl-change-state";
    chip.type = "button";
    chip.textContent = "VoterLens USA · Oregon — change ZIP";
    chip.addEventListener("click", function () { showDoor(true); });
    document.body.appendChild(chip);
  }

  function enterOregon(zip) {
    remember("OR", zip);
    setStateParam("OR");
    var door = document.getElementById("vl-front-door");
    if (door) door.remove();
    document.body.style.overflow = "";
    showChangeChip();
  }

  function showDoor(force) {
    if (document.getElementById("vl-front-door")) return;
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    var door = document.createElement("div");
    door.id = "vl-front-door";
    door.setAttribute("role", "dialog");
    door.setAttribute("aria-label", "VoterLens USA — enter your ZIP code");
    door.innerHTML =
      '<p class="vl-brand">VoterLens</p>' +
      '<p class="vl-sub">USA</p>' +
      '<div class="vl-rule"></div>' +
      '<p class="vl-tag">Your ballot in plain English.</p>' +
      '<p class="vl-note">Races, measures, and candidate money, with sources and caveats shown plainly. Free and nonpartisan. Enter your ZIP code and we&rsquo;ll take you to ' +
      'your state&rsquo;s ballot.</p>' +
      '<form id="vl-zip-form"><label class="vl-note" for="vl-zip" style="width:100%;margin:0">ZIP code</label>' +
      '<input id="vl-zip" name="zip" inputmode="numeric" autocomplete="postal-code" ' +
      'pattern="[0-9]{5}" maxlength="5" placeholder="97355" aria-label="ZIP code">' +
      '<button type="submit">See my ballot</button></form>' +
      '<p class="vl-msg" id="vl-zip-msg" role="status" aria-live="polite"></p>' +
      '<p class="vl-foot">All fifty states are in. Caveats and sources are shown plainly on each state page.</p>';
    document.body.appendChild(door);
    document.body.style.overflow = "hidden";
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
      if (LIVE[st.code]) {
        remember(st.code, zip);
        if (st.code === "OR") { enterOregon(zip); return; }
        var q = new URLSearchParams(location.search);
        q.set("state", st.code.toLowerCase()); q.set("zip", zip);
        location.href = "assets/" + SLUG[st.code] + ".html?" + q.toString();
        return;
      }
      remember(st.code, zip);
      setStateParam(st.code);
      if (!LIVE[st.code]) {
        msg.innerHTML = "Your ZIP is in <strong>" + st.name + "</strong>. VoterLens covers the fifty states; " +
          st.name + " voters use their state of residence ballot. Enter that ZIP, or " +
          '<a href="#" id="vl-see-oregon">see how the Oregon ballot works</a>.';
      } else if (PREVIEW[st.code]) {
        msg.innerHTML = "Your ZIP is in <strong>" + st.name + "</strong>. The " + st.name +
          " ballot is built and in preview, but it is not live yet &mdash; we won't show you a " +
          "half-finished ballot. Check back soon. " +
          '<a href="#" id="vl-see-oregon">See how the live Oregon ballot works</a>.';
      } else {
        msg.innerHTML = "Your ZIP is in <strong>" + st.name + "</strong>. VoterLens " + st.name +
          " is not yet available &mdash; states are being built one at a time, and yours is " +
          "still on the way. " +
          '<a href="#" id="vl-see-oregon">See how the live Oregon ballot works</a>.';
      }
      var link = door.querySelector("#vl-see-oregon");
      if (link) link.addEventListener("click", function (e) {
        e.preventDefault(); enterOregon(null);
      });
    });
    if (force) { /* reopened via chip; stored ZIP prefilled above */ }
  }

  function init() {
    if (urlState === "OR" || storedState === "OR" || (returning && !urlState && !storedState) ||
        (location.hash && location.hash.length > 1 && !urlState && !storedState)) {
      if (urlState !== "OR") setStateParam("OR");
      showChangeChip();
      return;
    }
    var knownLive = urlState || storedState;
    if (knownLive && LIVE[knownLive] && knownLive !== "OR" && !location.hash) {
      var q2 = new URLSearchParams(location.search);
      q2.set("state", knownLive.toLowerCase());
      location.replace("assets/" + SLUG[knownLive] + ".html?" + q2.toString());
      return;
    }
    showDoor(false);
    /* If they arrived tagged for a preview/unbuilt state, say so up front. */
    var known = urlState || storedState;
    if (known && known !== "OR") {
      var msg = document.getElementById("vl-zip-msg");
      var name = PREVIEW[known] || known;
      if (msg) msg.textContent = PREVIEW[known]
        ? "The " + name + " ballot is built and in preview, but not live yet."
        : "VoterLens " + name + " is not yet available.";
    }
  }
  if (document.body) { init(); }
  else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})();
