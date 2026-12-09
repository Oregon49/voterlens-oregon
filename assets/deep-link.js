(function(){
  // Deep-link restore: ?view=grades|votes|match|measures|method|feedback|ballot
  // and ?zip=97355. No accounts, no names, no stored identity — the link
  // itself carries only the public view and ZIP the sharer was looking at.
  var params = new URLSearchParams(window.location.search);
  var views = ["ballot","grades","votes","match","measures","method","feedback"];
  var view = params.get("view") || "";
  var zip = params.get("zip") || "";
  var lawmaker = params.get("lawmaker") || "";
  function apply(){
    // Roster link (?view=grades&lawmaker=<id>): a lawmaker id implies the
    // grades view even if the view param is missing.
    if (lawmaker && /^[a-z0-9-]+$/.test(lawmaker)) view = "grades";
    if (views.indexOf(view) >= 0) {
      var tab = document.getElementById("tab-" + view);
      if (tab) tab.click();
    }
    if (/^\d{5}$/.test(zip)) {
      var inp = document.getElementById("zip-code");
      if (inp) inp.value = zip;
      // Only auto-run the ballot lookup when the link is for the ballot
      // itself; a grades/votes/measures link should land on that section,
      // with the ZIP prefilled for later.
      if (!view || view === "ballot") {
        var form = document.getElementById("address-form");
        if (form) {
          if (typeof form.requestSubmit === "function") form.requestSubmit();
          else form.dispatchEvent(new Event("submit", {bubbles: true, cancelable: true}));
        }
      }
    }
    // Roster deep link: after the grades tab opens and the cards render,
    // jump to the exact lawmaker card. jumpToPerson clears the filters,
    // re-renders, scrolls the .person-card[data-id] into view and highlights
    // it. The tab click above is synchronous, so a short deferral is enough
    // for the view to switch before scrolling; retry once if the card is
    // not there yet.
    if (lawmaker && /^[a-z0-9-]+$/.test(lawmaker) && view === "grades" && typeof window.jumpToPerson === "function") {
      setTimeout(function(){ window.jumpToPerson("leg:" + lawmaker); }, 100);
      setTimeout(function(){
        if (!document.querySelector('.person-card[data-id="' + lawmaker + '"]')) window.jumpToPerson("leg:" + lawmaker);
      }, 600);
    }
    // Per-section Share buttons, so a family member can send exactly the
    // section they are looking at, not just the home page.
    ["grades","votes","measures","match"].forEach(function(v){
      var section = document.getElementById(v);
      if (!section || section.querySelector("[data-share-entry='section-" + v + "']")) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "secondary-button";
      btn.setAttribute("data-share-action", "");
      btn.setAttribute("data-share-entry", "section-" + v);
      btn.textContent = "Share this section";
      var h = section.querySelector("h2");
      if (h && h.parentNode) h.parentNode.insertBefore(btn, h.nextSibling);
      else section.insertBefore(btn, section.firstChild);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
