(function(){"use strict";
  /* Owner configuration: set the public Apps Script /exec endpoint before publishing analytics. Keep the admin token only in Apps Script; the dashboard collects it from the in-page sign-in form and never stores it. */
  var ANALYTICS_ENDPOINT_URL="https://script.google.com/macros/s/AKfycbwkO6pzkGEMG489WJLG0d-KOC6WO05wMvT-BqaEpIkO0GnymJmi3uukIGLe9btRo0I/exec";
  var SITE_BASE_URL=window.location.origin+window.location.pathname;
  var ELECTION_DATE="2026-11-03T20:00:00-08:00";
  var params=new URLSearchParams(window.location.search);
  var adminParam=params.get("admin")||"";
  var isAdminRequest=!!adminParam;
  var sourceTag=(params.get("src")||"direct").slice(0,100);
  var orgTag=(params.get("org")||"").slice(0,100);
  var viaChain=(params.get("via")||"").split(">").map(function(v){return v.trim().slice(0,100)}).filter(Boolean).slice(0,12);
  var incomingShareDepth=Math.max(0,Number(params.get("depth"))||(sourceTag==="share"?Math.max(1,viaChain.length):0));
  var memoryToken="vl-session-"+randomId();
  var sessionId="vls-"+randomId();
  var tokenState=getTokenState(isAdminRequest);
  var refIdentity=getReferralIdentity();
  function shortCode(){var alphabet="ABCDEFGHJKMNPQRSTUVWXYZ23456789",out="";try{var b=new Uint8Array(6);crypto.getRandomValues(b);for(var i=0;i<6;i++)out+=alphabet[b[i]%alphabet.length]}catch(e){for(var j=0;j<6;j++)out+=alphabet[Math.floor(Math.random()*alphabet.length)]}return out}
  function getReferralIdentity(){
    var incomingRef=(params.get("ref")||"").slice(0,40);
    var legacyParent=orgTag||(viaChain.length?viaChain[viaChain.length-1]:"");
    var code="",parent="",name="",minted=false;
    try{
      code=localStorage.getItem("vl-ref-code")||"";
      parent=localStorage.getItem("vl-ref-parent")||"";
      name=localStorage.getItem("vl-ref-name")||"";
      if(!code){
        code=shortCode();minted=true;
        parent=incomingRef||legacyParent||"fresh-start";
        localStorage.setItem("vl-ref-code",code);
        localStorage.setItem("vl-ref-parent",parent);
      }else if(!parent&&(incomingRef||legacyParent)){
        parent=incomingRef||legacyParent;
        localStorage.setItem("vl-ref-parent",parent);
      }
    }catch(e){ if(!code){code=shortCode();minted=true;parent=incomingRef||legacyParent||"fresh-start"} }
    return{code:code,parent:parent||"fresh-start",name:name,minted:minted,incomingRef:incomingRef};
  }
  var state={zip:"",city:"",district:"",races:[],quizCompleted:false,outcome:"",shareOuts:0,votingMethod:getSessionMethod(),returnCount:tokenState.returnCount};
  var zipCities={"97402":"Eugene","97355":"Lebanon","97424":"Cottage Grove","97321":"Albany","97322":"Albany","97301":"Salem","97302":"Salem","97303":"Salem","97304":"Salem","97305":"Salem","97306":"Salem","97317":"Salem","97071":"Woodburn","97122":"Hebo","97501":"Medford","97504":"Medford","97026":"Gervais","97103":"Knappa","97058":"The Dalles","38671":"Southaven","84041":"Layton","84040":"Layton","84770":"St. George","84771":"St. George","84790":"St. George","97019":"Corbett","97024":"Fairview","97030":"Gresham","97060":"Troutdale","97080":"Gresham","97201":"Portland","97202":"Portland","97203":"Portland","97204":"Portland","97205":"Portland","97206":"Portland","97209":"Portland","97210":"Portland","97211":"Portland","97212":"Portland","97213":"Portland","97214":"Portland","97215":"Portland","97216":"Portland","97217":"Portland","97218":"Portland","97219":"Portland","97220":"Portland","97221":"Portland","97227":"Portland","97230":"Portland","97231":"Portland","97232":"Portland","97233":"Portland","97236":"Portland","97239":"Portland","97266":"Portland","97003":"Beaverton","97005":"Beaverton","97006":"Beaverton","97007":"Beaverton","97008":"Beaverton","97062":"Tualatin","97078":"Beaverton","97106":"Banks","97109":"Buxton","97113":"Cornelius","97116":"Forest Grove","97117":"Gales Creek","97119":"Gaston","97123":"Hillsboro","97124":"Hillsboro","97129":"Rock Creek","97133":"North Plains","97140":"Sherwood","97223":"Tigard","97224":"Tigard","97225":"Cedar Mill","97229":"Bethany","97015":"Clackamas","97034":"Lake Oswego","97035":"Lake Oswego","97045":"Oregon City","97068":"West Linn","97070":"Wilsonville","97086":"Happy Valley","97128":"McMinnville · Yamhill County","97132":"Newberg · Yamhill County","97410":"Azalea","97416":"Camas Valley","97417":"Canyonville","97426":"Curtin","97429":"Days Creek","97432":"Dillard","97435":"Drain","97436":"Elkton","97441":"Gardiner","97442":"Glendale","97443":"Glide","97447":"Idleyld Park","97455":"Milo","97457":"Myrtle Creek","97462":"Oakland","97467":"Reedsport","97469":"Riddle","97470":"Roseburg","97471":"Roseburg","97473":"Scottsburg","97477":"Springfield","97478":"Springfield","97479":"Sutherlin","97481":"Tenmile","97484":"Tiller","97486":"Umpqua","97494":"Wilbur","97495":"Winchester","97496":"Winston","97497":"Wolf Creek · Josephine County","97499":"Yoncalla","97520":"Ashland · Jackson County","97523":"Cave Junction · Josephine County","97526":"Grants Pass · Josephine County","97527":"Grants Pass · Josephine County","97528":"Grants Pass (PO Box) · Josephine County","97531":"Kerby · Josephine County","97532":"Merlin · Josephine County","97533":"Murphy · Josephine County","97534":"O'Brien · Josephine County","97538":"Selma · Josephine County","97543":"Wilderville · Josephine County","97544":"Williams · Josephine County","97601":"Klamath Falls","97602":"Klamath Falls","97603":"Klamath Falls","97621":"Beatty","97622":"Bly","97623":"Bonanza","97624":"Chiloquin","97625":"Dairy","97626":"Fort Klamath","97627":"Keno","97632":"Malin","97633":"Merrill","97634":"Midland","97639":"Sprague River","97701":"Bend","97702":"Bend","97703":"Bend","97707":"Sunriver","97731":"Chemult","97733":"Crescent","97737":"Gilchrist","97739":"La Pine","97756":"Redmond"};

  function randomId(){try{var bytes=new Uint8Array(16);crypto.getRandomValues(bytes);return Array.from(bytes,function(b){return b.toString(16).padStart(2,"0")}).join("")}catch(err){return String(Date.now())+"-"+Math.random().toString(36).slice(2)}}
  function getTokenState(adminMode){var key="voterlens-anon-token",visitsKey="voterlens-anon-visits";try{var test="__vl_storage_test__";localStorage.setItem(test,"1");localStorage.removeItem(test);var token=localStorage.getItem(key);if(!token){token="vl-"+randomId();localStorage.setItem(key,token)}var visits=parseInt(localStorage.getItem(visitsKey)||"0",10);if(!adminMode){visits++;localStorage.setItem(visitsKey,String(visits))}return{token:token,persistence:"persistent",returnCount:visits,sessionStorage:false,scope:"persistent"}}catch(err){try{var sessionKey="voterlens-session-token",sessionVisitsKey="voterlens-session-visits",sessionToken=sessionStorage.getItem(sessionKey);if(!sessionToken){sessionToken="vlsession-"+randomId();sessionStorage.setItem(sessionKey,sessionToken)}var sessionVisits=parseInt(sessionStorage.getItem(sessionVisitsKey)||"0",10);if(!adminMode){sessionVisits++;sessionStorage.setItem(sessionVisitsKey,String(sessionVisits))}return{token:sessionToken,persistence:"session",returnCount:sessionVisits,sessionStorage:true,scope:"tab"}}catch(sessionErr){return{token:memoryToken,persistence:"session",returnCount:adminMode?0:1,sessionStorage:false,scope:"memory"}}}}
  function getSessionMethod(){try{return sessionStorage.getItem("voterlens-voting-method")||"unanswered"}catch(err){return"unanswered"}}
  function setSessionMethod(method){try{sessionStorage.setItem("voterlens-voting-method",method)}catch(err){}}
  function payload(type,detail,attribution){var eventDepth=attribution?attribution.depth:incomingShareDepth,eventSource=attribution?attribution.src:(orgTag||sourceTag),eventVia=attribution?attribution.via:viaChain,eventDetail={session_id:sessionId,share_depth:eventDepth,races_viewed:state.races.slice(),quiz_completed:state.quizCompleted,quiz_outcome_bucket:state.outcome,share_outs:state.shareOuts,token_persistence:tokenState.persistence,token_scope:tokenState.scope,return_visit_count:state.returnCount,voting_method:state.votingMethod,ref_code:refIdentity.code,ref_parent:refIdentity.parent,ref_name:refIdentity.name||"",ref_minted:!!refIdentity.minted};if(orgTag)eventDetail.org_tag=orgTag;if(detail&&typeof detail==="object"&&!Array.isArray(detail)){Object.keys(detail).forEach(function(key){eventDetail[key]=detail[key]})}return{timestamp:new Date().toISOString(),device_token:String(tokenState.token||""),src_tag:String(eventSource||"direct"),via_chain:eventVia.join(">"),zip:String(state.zip||""),city:String(state.city||""),district:String(state.district||""),event_type:String(type||""),detail:eventDetail}}
  function beaconFallback(body){
    try{
      if(navigator.sendBeacon){
        var queued=navigator.sendBeacon(ANALYTICS_ENDPOINT_URL,new Blob([body],{type:"text/plain;charset=UTF-8"}));
        if(queued)return;
      }
    }catch(err){}
    try{
      var request=new XMLHttpRequest();
      request.open("POST",ANALYTICS_ENDPOINT_URL,true);
      request.setRequestHeader("Content-Type","text/plain;charset=UTF-8");
      request.send(body);
    }catch(err){}
  }
  function post(type,detail,attribution){
    if(!ANALYTICS_ENDPOINT_URL||/^OWNER_|^SET_|^https:\/\/example\./i.test(ANALYTICS_ENDPOINT_URL))return;
    var body=JSON.stringify(payload(type,detail,attribution));
    /* A normal CORS request lets us confirm Apps Script returned {ok:true} after
       its redirect. If a browser rejects that redirect, sendBeacon still delivers
       the original POST; an XHR is the last compatibility fallback. */
    try{
      fetch(ANALYTICS_ENDPOINT_URL,{method:"POST",mode:"cors",redirect:"follow",credentials:"omit",cache:"no-store",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:body})
        .then(function(response){if(!response.ok)throw new Error("analytics response");return response.json()})
        .then(function(result){if(!result||result.ok!==true)beaconFallback(body)})
        .catch(function(){beaconFallback(body)});
    }catch(err){beaconFallback(body)}
  }
  function setGeo(zip,city,district){if(zip)state.zip=zip;if(city)state.city=city;if(district)state.district=district;post("geo_selected",{})}
  function deriveDistrict(button){if(button.dataset.ward)return"Lebanon Ward "+button.dataset.ward;if(button.dataset.albanyArea)return"Albany Ward "+(button.dataset.albanyArea==="north"?"1 North":button.dataset.albanyArea);if(button.dataset.cottageScope)return button.dataset.cottageScope==="city"?"Cottage Grove city":"Lane County unincorporated";return""}
  function uniquePush(array,value){if(value&&array.indexOf(value)===-1)array.push(value)}
  function shareAttribution(){var chain=viaChain.slice();chain.push(refIdentity.code);return{src:orgTag||sourceTag||"direct",via:chain,depth:incomingShareDepth+1}}
  function makeShareUrl(){var attribution=shareAttribution(),url=SITE_BASE_URL+"?ref="+encodeURIComponent(refIdentity.code)+"&src="+encodeURIComponent(attribution.src)+"&depth="+attribution.depth+"&via="+encodeURIComponent(attribution.via.join(">"));if(orgTag)url+="&org="+encodeURIComponent(orgTag);var views=["ballot","grades","votes","match","measures","method","feedback"],view=params.get("view")||"",zip=params.get("zip")||"";if(views.indexOf(view)<0){var tab=document.querySelector('.tab[aria-selected="true"]');view=tab&&tab.dataset.view?tab.dataset.view:""}if(!/^\d{5}$/.test(zip)){var inp=document.getElementById("zip-code");zip=inp&&/^\d{5}$/.test(inp.value.trim())?inp.value.trim():""}if(view)url+="&view="+encodeURIComponent(view);if(zip)url+="&zip="+encodeURIComponent(zip);return url}
  function shareDetail(attribution,detail){var result={outbound_src:attribution.src,outbound_via_chain:attribution.via.join(">"),outbound_share_depth:attribution.depth};if(detail)Object.keys(detail).forEach(function(key){result[key]=detail[key]});return result}
  function copyShare(node){var attribution=shareAttribution(),url=makeShareUrl();state.shareOuts++;post("share_generated",shareDetail(attribution,{url_tagged:true,entry_point:"link"}),attribution);node.textContent=url;function copyStatus(copied){post("share_copy_status",shareDetail(attribution,{copied:copied,entry_point:"link"}),attribution);if(copied)node.setAttribute("title","Tagged share link copied")}
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(url).then(function(){copyStatus(true)},function(){copyStatus(false)})}else{var t=document.createElement("textarea");t.value=url;t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();var copied=false;try{copied=document.execCommand("copy")}catch(err){}document.body.removeChild(t);copyStatus(!!copied)}}
  function recordShare(entry,method){var attribution=shareAttribution();state.shareOuts++;post("share_generated",shareDetail(attribution,{url_tagged:true,entry_point:String(entry||"unknown"),share_method:String(method||"unknown")}),attribution)}
  window.VOTERLENS_ANALYTICS={referral:refIdentity,setReferralName:function(n){refIdentity.name=String(n||"").trim().slice(0,40);try{localStorage.setItem("vl-ref-name",refIdentity.name)}catch(e){}post("referral_name_set",{});return refIdentity.name},makeShareUrl:makeShareUrl,recordShare:recordShare,recordEvent:function(type,detail){post(String(type||""),detail||{})},recordPrompt:function(context){post("share_prompt_shown",{prompt_context:String(context||"unknown")})},recordCopyStatus:function(copied,entry){var attribution=shareAttribution();post("share_copy_status",shareDetail(attribution,{copied:!!copied,entry_point:String(entry||"unknown")}),attribution)}};

  function renderReferralPanel(){
    if(document.getElementById("vl-referral-panel"))return;
    var footer=document.querySelector(".site-footer");
    var panel=document.createElement("section");
    panel.id="vl-referral-panel";
    panel.setAttribute("aria-label","Your VoterLens share code");
    panel.style.cssText="max-width:640px;margin:24px auto;padding:18px;border:2px solid #888;border-radius:12px;text-align:center;font-size:1.05rem";
    var url=makeShareUrl();
    panel.innerHTML="<h2 style=\"margin-top:0\">Your share code: "+escapeHtml(refIdentity.code)+"</h2>"+
      "<p>Share VoterLens with this link or QR code. When someone opens it, they get their own code under yours, so we can see how sharing spreads. No name or phone number is collected.</p>"+
      "<div id=\"vl-ref-qr\" style=\"display:flex;justify-content:center;margin:12px 0\"></div>"+
      "<p style=\"word-break:break-all\"><a href=\""+escapeHtml(url)+"\">"+escapeHtml(url)+"</a></p>"+
      "<label>Optional first name for your code: <input id=\"vl-ref-name\" maxlength=\"40\" value=\""+escapeHtml(refIdentity.name||"")+"\" style=\"font-size:1rem;padding:6px\"></label> "+
      "<button type=\"button\" id=\"vl-ref-save\" style=\"font-size:1rem;padding:8px 14px\">Save name</button> "+
      "<button type=\"button\" data-share-action data-share-entry=\"referral-panel\" style=\"font-size:1rem;padding:8px 14px\">Share VoterLens</button>"+
      "<p id=\"vl-ref-status\" role=\"status\"></p>";
    if(footer&&footer.parentNode)footer.parentNode.insertBefore(panel,footer);else document.body.appendChild(panel);
    try{if(window.QRCode)new QRCode(document.getElementById("vl-ref-qr"),{text:url,width:180,height:180})}catch(e){}
    document.getElementById("vl-ref-save").addEventListener("click",function(){
      var n=window.VOTERLENS_ANALYTICS.setReferralName(document.getElementById("vl-ref-name").value);
      document.getElementById("vl-ref-status").textContent=n?("Saved. Your code "+refIdentity.code+" is labeled "+n+"."):"Name cleared. Your code stays anonymous.";
    });
  }
  function bindVoterAnalytics(){
    var methodBox=document.getElementById("voting-method-box");
    if(methodBox){methodBox.hidden=state.votingMethod!=="unanswered";methodBox.querySelectorAll("button[data-method]").forEach(function(button){button.addEventListener("click",function(){state.votingMethod=button.dataset.method;setSessionMethod(state.votingMethod);methodBox.hidden=true;post("voting_method_selected",{method:state.votingMethod});document.dispatchEvent(new CustomEvent("voterlens:mode-selected",{detail:{method:state.votingMethod}}))})})}
    var zipForm=document.getElementById("address-form");if(zipForm)zipForm.addEventListener("submit",function(){var zip=(document.getElementById("zip-code").value||"").trim();setGeo(zip,zipCities[zip]||"","")});
    var exactForm=document.getElementById("exact-address-form");if(exactForm)exactForm.addEventListener("submit",function(){var zip=(document.getElementById("exact-zip-code").value||"").trim();setGeo(zip,zipCities[zip]||"","")});
    document.addEventListener("voterlens:demo-zip-selected",function(e){var detail=e.detail||{};post("demo_zip_selected",detail);setGeo(detail.demo_zip||"",detail.demo_city||"","")});
    document.addEventListener("voterlens:waitlist-signup",function(e){post("waitlist_signup",e.detail||{})});
    document.addEventListener("click",function(e){var choice=e.target.closest("[data-ward],[data-albany-area],[data-cottage-scope]");if(choice){var d=deriveDistrict(choice);if(d)setGeo(state.zip,state.city,d)}var resultButton=e.target.closest("button[data-preview-expanded]");if(resultButton)setGeo(state.zip,resultButton.dataset.previewExpanded||"",resultButton.dataset.previewExpanded||"")});
    var expandedForm=document.getElementById("expanded-confirm-form");if(expandedForm)expandedForm.addEventListener("submit",function(){var form=new FormData(expandedForm),ward=String(form.get("ward")||"").replace(/^w/,""),district=state.city||"Expanded district";if(ward&&ward!=="unsure")district+=(" Ward "+ward);else if(form.get("district"))district+=(" "+String(form.get("district")).toUpperCase());setGeo(state.zip,state.city,district)});
    document.querySelectorAll(".share-url").forEach(function(node){node.setAttribute("role","button");node.setAttribute("tabindex","0");node.setAttribute("title","Copy a tagged share link")});
    document.addEventListener("click",function(e){var node=e.target.closest(".share-url");if(node)copyShare(node)});
    document.addEventListener("keydown",function(e){var node=e.target.closest&&e.target.closest(".share-url");if(node&&(e.key==="Enter"||e.key===" ")){e.preventDefault();copyShare(node)}});
    document.addEventListener("toggle",function(e){var details=e.target;if(!details.matches||!details.matches("details.race-card")||!details.open)return;var title=details.querySelector(".race-title");if(title){uniquePush(state.races,title.textContent.trim());post("race_viewed",{race:title.textContent.trim(),position:state.races.length})}},true);
    [["quiz-form","quiz-result"],["candidate-quiz","candidate-quiz-result"],["expanded-candidate-quiz","expanded-quiz-result"]].forEach(function(pair){var form=document.getElementById(pair[0]);if(!form)return;form.addEventListener("submit",function(){setTimeout(function(){var result=document.getElementById(pair[1]),heading=result&&result.querySelector("h3");if(result&&!result.hidden&&heading){state.quizCompleted=true;state.outcome=heading.textContent.trim().slice(0,100);post("quiz_completed",{outcome_bucket:state.outcome})}},30)})});
    var displayMode="browser";
    try{if(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)displayMode="standalone";else if(window.navigator.standalone)displayMode="standalone"}catch(err){}
    post("session_started",{returning:state.returnCount>1,display_mode:displayMode});
    if(refIdentity.minted)post("referral_minted",{});
    renderReferralPanel();
  }

  var sampleEvents=makeSampleEvents(),dashboardEvents=sampleEvents,dashboardSummary=null;
  var registeredVoters=[
    {district:"Lebanon Ward 1",registered:4200,sample:true},{district:"Lebanon Ward 2",registered:5100,sample:true},{district:"Lebanon Ward 3",registered:4600,sample:true},
    {district:"Albany Ward 1",registered:9800,sample:true},{district:"Albany Ward 2",registered:10400,sample:true},{district:"Albany Ward 3",registered:9900,sample:true},
    {district:"Eugene Ward 7",registered:15000,sample:true},{district:"Salem Ward 6",registered:12700,sample:true},{district:"Woodburn Ward 3",registered:6300,sample:true},
    {district:"Medford Ward 3",registered:11800,sample:true}
  ];
  function ago(hours){return new Date(Date.now()-hours*3600000).toISOString()}
  function makeSampleEvents(){var seed=[
    ["yard-lebanon-04","Lebanon","97355","Lebanon Ward 1",["U.S. Senator","Governor","Mayor","City Councilor — Ward 1"],"Libertarian-leaning",1,2,"mail"],
    ["yard-lebanon-04","Lebanon","97355","Lebanon Ward 1",["U.S. Senator","Governor","Mayor"],"",0,1,"mail"],
    ["street-salem-02","Salem","97305","Salem Ward 6",["Governor","State Senator — District 11"],"",0,1,"mail"],
    ["org-linn-county-civic-01","Albany","97321","Albany Ward 1",["U.S. Senator","U.S. House — District 4","Governor","County Commissioner"],"Conservative-leaning",2,3,"prep"],
    ["share","Albany","97322","Albany Ward 2",["Governor","Councilor — Ward 2A","County Sheriff"],"Mixed / independent",1,2,"prep"],
    ["street-woodburn-01","Woodburn","97071","Woodburn Ward 3",["U.S. Senator","Governor","Mayor"],"Community-investment leaning",1,1,"mail"],
    ["yard-medford-03","Medford","97504","Medford Ward 3",["U.S. Senator","U.S. House — District 2","Governor","State Senator — District 3","Councilor — Ward 3"],"Civil-liberties leaning",3,4,"booth"],
    ["share","Medford","97501","Medford Ward 3",["Governor","County Sheriff"],"",0,2,"booth"],
    ["yard-eugene-02","Eugene","97402","Eugene Ward 7",["U.S. Senator","U.S. House — District 4","Governor","State Senator — District 7"],"Liberal / progressive",2,1,"mail"],
    ["org-neighborhood-01","Eugene","97402","Eugene Ward 7",["Governor"],"",0,1,"prep"],
    ["direct","Lebanon","97355","Lebanon Ward 2",["Mayor","City Councilor — Ward 2"],"",0,5,"mail"],
    ["yard-lebanon-06","Lebanon","97355","Lebanon Ward 3",["U.S. Senator","Governor","Mayor","City Councilor — Ward 3"],"Conservative-leaning",1,2,"booth"]
  ];return seed.map(function(r,i){return{id:"sample-"+(i+1),sessionId:"sample-session-"+(i+1),timestamp:ago(i*5+1),src:r[0],via:r[0]==="share"?["yard-lebanon-04","friend"]:[],city:r[1],zip:r[2],district:r[3],races:r[4],quiz:r[5]?"Y":"N",outcome:r[5],shares:r[6],returnCount:r[7],method:r[8],token:"sample-device-"+(i%9),persistence:i===9?"session":"persistent",scope:i===9?"tab":"persistent",shareDepth:r[0]==="share"?Math.max(1,(r[0]==="share"?2:0)):0}})}
  function channel(tag){return(tag.split("-")[0]||"direct").toLowerCase()}
  function org(tag){if(tag.indexOf("org-")!==0)return"None";var p=tag.split("-");return p.slice(1,-1).join(" ").replace(/\b\w/g,function(c){return c.toUpperCase()})}
  function filteredEvents(){var city=document.getElementById("admin-city-filter").value,orgFilter=document.getElementById("admin-org-filter").value,channelFilter=document.getElementById("admin-channel-filter").value,from=document.getElementById("admin-date-from").value,to=document.getElementById("admin-date-to").value;return dashboardEvents.filter(function(e){var day=e.timestamp.slice(0,10);return(!city||e.city===city)&&(!orgFilter||org(e.src)===orgFilter)&&(!channelFilter||channel(e.src)===channelFilter)&&(!from||day>=from)&&(!to||day<=to)})}
  function groupCounts(events,getter){var out={};events.forEach(function(e){var keys=getter(e);if(!Array.isArray(keys))keys=[keys];keys.forEach(function(k){if(k)out[k]=(out[k]||0)+1})});return out}
  function entriesSorted(obj){return Object.keys(obj).map(function(k){return[k,obj[k]]}).sort(function(a,b){return b[1]-a[1]})}
  function pct(n,d){return d?Math.round(n/d*100):0}
  function renderBars(id,entries,total,suffix){var root=document.getElementById(id);root.innerHTML=entries.length?entries.map(function(row){var width=pct(row[1],total||row[1]);return'<div class="admin-bar-row"><span>'+escapeHtml(row[0])+'</span><strong>'+escapeHtml(String(row[1]))+(suffix||"")+'</strong><i style="width:'+Math.max(2,width)+'%"></i></div>'}).join(""):'<p class="admin-empty">No matching sample events.</p>'}
  function escapeHtml(v){return String(v).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]})}
  function renderDashboard(){var events=filteredEvents(),total=events.length,deep=events.filter(function(e){return e.races.length>=3||e.quiz==="Y"}).length,shares=events.reduce(function(a,e){return a+e.shares},0),persistent=events.filter(function(e){return e.persistence==="persistent"}),unique=new Set(persistent.map(function(e){return e.token})).size,returning=persistent.filter(function(e){return e.returnCount>1}).length;
    var allUnique=new Set(events.map(function(e){return e.token})).size,returningTokens=new Set(persistent.filter(function(e){return e.returnCount>1}).map(function(e){return e.token})).size;
    var sessionOnly=events.filter(function(e){return e.persistence==="session"&&e.scope==="tab"}),memoryOnly=events.filter(function(e){return e.persistence==="session"&&e.scope!=="tab"}),sessionUnique=new Set(sessionOnly.map(function(e){return e.token})).size,sessionReturning=new Set(sessionOnly.filter(function(e){return e.returnCount>1}).map(function(e){return e.token})).size,exactRate=unique?pct(returningTokens,unique)+"% exact":"Unavailable",sessionRate=sessionUnique?pct(sessionReturning,sessionUnique)+"% session estimate":"Unavailable";
    document.getElementById("metric-scans").textContent=total;document.getElementById("metric-deep").textContent=pct(deep,total)+"%";document.getElementById("metric-share").textContent=(allUnique?(shares/allUnique).toFixed(2):"0")+" / visitor";document.getElementById("metric-return").textContent=exactRate+(sessionUnique?" · "+sessionRate:"");
    var nowMs=Date.now(),dayMs=86400000,installedDevices=new Set(),lastSeenByToken={},promptShownSessions=0,promptAcceptedSessions=0,promptDismissedSessions=0,standaloneSessions=0;
    events.forEach(function(e){if(e.promptShown)promptShownSessions++;if(e.promptAccepted)promptAcceptedSessions++;if(e.promptDismissed)promptDismissedSessions++;if(e.standalone)standaloneSessions++;if(e.persistence==="persistent"&&e.token&&(e.installed||e.standalone))installedDevices.add(e.token);if(e.token){var t=new Date(e.timestamp).getTime();if(isFinite(t)&&(lastSeenByToken[e.token]===undefined||t>lastSeenByToken[e.token]))lastSeenByToken[e.token]=t}});
    var installedActive=0,installedDormant=0;
    installedDevices.forEach(function(tok){var last=lastSeenByToken[tok];if(last!==undefined&&nowMs-last<=7*dayMs)installedActive++;if(last===undefined||nowMs-last>30*dayMs)installedDormant++});
    var installsEl=document.getElementById("metric-installs");if(installsEl)installsEl.textContent=installedDevices.size;
    var installCopyEl=document.getElementById("install-copy");if(installCopyEl)installCopyEl.textContent=installedDevices.size+" devices have the app installed · "+installedActive+" active in the last 7 days · "+installedDormant+" dormant (not seen in 30 days) · "+standaloneSessions+" sessions opened from the home screen. Install prompt: shown in "+promptShownSessions+" sessions, accepted in "+promptAcceptedSessions+", dismissed in "+promptDismissedSessions+".";
    document.getElementById("token-quality").textContent=(sessionUnique?"Persistent-token return rate is exact within retained browser storage; the separate session estimate counts repeat opens within the same browser tab/session and is approximate. ":"")+(memoryOnly.length?"Return rate is unavailable for "+memoryOnly.length+" in-memory session"+(memoryOnly.length===1?"":"s")+" because storage was unavailable.":(!sessionUnique?"Unique-device and return-visitor figures are exact within the persistent-token sample.":""));
    renderBars("source-bars",entriesSorted(groupCounts(events,function(e){return e.src})),total);
    renderBars("geo-bars",entriesSorted(groupCounts(events,function(e){return e.city+" · "+e.zip})),total);
    var drop={};events.forEach(function(e){e.races.forEach(function(r,i){drop["Race "+(i+1)]=(drop["Race "+(i+1)]||0)+1})});renderBars("dropoff-bars",entriesSorted(drop),total);
    renderBars("race-bars",entriesSorted(groupCounts(events,function(e){return e.races})).slice(0,8),total);
    var modeLabels={mail:"Vote by mail",prep:"Going to the polls — get me ready",booth:"At the polls now"},modeCounts={};Object.keys(modeLabels).forEach(function(mode){modeCounts[modeLabels[mode]]=0});events.forEach(function(e){var mode=e.method;if(mode==="mail-in")mode="mail";if(mode==="at-polls")mode="prep";if(modeLabels[mode])modeCounts[modeLabels[mode]]++});renderBars("mode-bars",Object.keys(modeLabels).map(function(mode){return[modeLabels[mode],modeCounts[modeLabels[mode]]]}),total);
    var depths={};events.forEach(function(e){var d=Number.isFinite(e.shareDepth)?e.shareDepth:e.via.length;depths[d+" hop"+(d===1?"":"s")]=(depths[d+" hop"+(d===1?"":"s")]||0)+1});renderBars("chain-bars",entriesSorted(depths),total);
    var hours=groupCounts(events,function(e){var d=new Date(e.timestamp);return d.toLocaleDateString([], {weekday:"short"})+" · "+d.toLocaleTimeString([], {hour:"numeric"})});renderBars("time-bars",entriesSorted(hours).slice(0,8),total);
    document.getElementById("engagement-copy").textContent=deep+" of "+total+" sessions viewed 3+ races or completed a quiz.";document.getElementById("share-copy").textContent=shares+" tagged share-out"+(shares===1?"":"s")+" across "+total+" sessions.";
    renderQrTable(events);renderPenetration(events);populateOrgReport(events);renderReferralTree(events)
  }
  function renderReferralTree(events){
    var host=document.getElementById("chain-bars");if(!host)return;
    var box=document.getElementById("referral-tree");
    if(!box){box=document.createElement("div");box.id="referral-tree";host.parentNode.appendChild(box)}
    var nodes={};
    function node(code){if(!nodes[code])nodes[code]={code:code,name:"",parent:"",scans:0,children:{}};return nodes[code]}
    events.forEach(function(e){
      var code=e.refCode||(e.via&&e.via.length?e.via[e.via.length-1]:"");
      if(!code)return;
      var n=node(code);n.scans++;
      if(e.refName)n.name=e.refName;
      var parent=e.refParent||(e.via&&e.via.length>1?e.via[e.via.length-2]:"")||e.src||"fresh-start";
      if(parent&&parent!==code)n.parent=parent;
    });
    Object.keys(nodes).forEach(function(c){var p=nodes[c].parent;if(p&&nodes[p])nodes[p].children[c]=nodes[c]});
    var roots=Object.keys(nodes).filter(function(c){var p=nodes[c].parent;return !p||!nodes[p]});
    function label(n){return escapeHtml(n.name?n.name+" ("+n.code+")":n.code)+" — "+n.scans+" scan"+(n.scans===1?"":"s")}
    function branch(n,seen){
      if(seen[n.code])return "";
      seen[n.code]=true;
      var kids=Object.keys(n.children).map(function(c){return n.children[c]}).sort(function(a,b){return b.scans-a.scans});
      var html="<li>"+label(n);
      if(kids.length)html+="<ul>"+kids.map(function(k){return branch(k,seen)}).join("")+"</ul>";
      return html+"</li>";
    }
    if(!roots.length){box.innerHTML="<h3>Referral tree</h3><p>No referral codes in these events yet. Codes appear after visitors open the updated page.</p>";return}
    var seen={};
    box.innerHTML="<h3>Referral tree</h3><p>Each code was minted under the person or tag that brought that visitor. Counts are sessions in the current filter.</p><ul>"+
      roots.map(function(c){return nodes[c]}).sort(function(a,b){return b.scans-a.scans}).map(function(n){return branch(n,seen)}).join("")+"</ul>";
  }
  function renderQrTable(events){var groups={};events.forEach(function(e){if(!groups[e.src])groups[e.src]={tag:e.src,scans:0,deep:0,shares:0,org:org(e.src)};var g=groups[e.src];g.scans++;if(e.races.length>=3||e.quiz==="Y")g.deep++;g.shares+=e.shares});var rows=Object.keys(groups).map(function(k){return groups[k]}).sort(function(a,b){return b.scans-a.scans});document.getElementById("qr-table-body").innerHTML=rows.length?rows.map(function(r){return'<tr><td data-label="QR tag"><code>'+escapeHtml(r.tag)+'</code></td><td data-label="Org">'+escapeHtml(r.org)+'</td><td data-label="Scans">'+r.scans+'</td><td data-label="Deep sessions">'+r.deep+'</td><td data-label="Shares">'+r.shares+'</td></tr>'}).join(""):'<tr><td colspan="5">No matching sample events.</td></tr>'}
  function renderPenetration(events){var uniqueByDistrict={};events.forEach(function(e){if(!uniqueByDistrict[e.district])uniqueByDistrict[e.district]=new Set();uniqueByDistrict[e.district].add(e.token)});var now=Date.now(),days=Math.max(0,Math.ceil((new Date(ELECTION_DATE)-now)/86400000)),times=events.map(function(e){return new Date(e.timestamp).getTime()}).filter(isFinite),elapsed=times.length?(now-Math.min.apply(null,times))/86400000:0,canProject=elapsed>=1&&times.length>=2;document.getElementById("penetration-body").innerHTML=registeredVoters.map(function(d,i){var reached=uniqueByDistrict[d.district]?uniqueByDistrict[d.district].size:0,p=+((reached/Math.max(d.registered,1))*100).toFixed(2),projected=canProject&&reached?Math.min(100,p+(p/elapsed)*days):null,milestone=p>=100?"100%":p>=75?"75%":p>=50?"50%":p>=25?"25%":"—";return'<tr><td data-label="District">'+escapeHtml(d.district)+'</td><td data-label="Registered"><input class="registered-input" inputmode="numeric" min="0" type="number" data-index="'+i+'" value="'+d.registered+'" aria-label="Registered voters for '+escapeHtml(d.district)+'"></td><td data-label="Unique">'+reached+'</td><td data-label="Penetration">'+p+'%</td><td data-label="Milestone">'+milestone+'</td><td data-label="Election-day projection">'+(projected===null?"Unavailable":projected.toFixed(1)+"%")+'</td></tr>'}).join("");document.getElementById("days-left").textContent=days+" days to election day"+(canProject?" · projection uses "+elapsed.toFixed(1)+" days of observed activity":" · projection needs at least one full day of activity");document.querySelectorAll(".registered-input").forEach(function(input){input.addEventListener("change",function(){registeredVoters[Number(input.dataset.index)].registered=Math.max(0,Number(input.value)||0);renderPenetration(filteredEvents())})})}
  function populateFilters(){
    var unique=function(list){return Array.from(new Set(list)).sort()};
    var filters=[
      ["admin-city-filter",unique(dashboardEvents.map(function(e){return e.city}))],
      ["admin-org-filter",unique(dashboardEvents.map(function(e){return org(e.src)})).filter(function(v){return v!=="None"})],
      ["admin-channel-filter",unique(dashboardEvents.map(function(e){return channel(e.src)}))]
    ];
    filters.forEach(function(pair){var s=document.getElementById(pair[0]);pair[1].forEach(function(v){var o=document.createElement("option");o.value=v;o.textContent=v;s.appendChild(o)})})
  }
  function populateOrgReport(events){var select=document.getElementById("org-report-select"),orgs=Array.from(new Set(dashboardEvents.map(function(e){return org(e.src)}).filter(function(v){return v!=="None"}))).sort();if(!select.options.length){orgs.forEach(function(v){var o=document.createElement("option");o.value=v;o.textContent=v;select.appendChild(o)})}var selected=select.value||orgs[0]||"",items=events.filter(function(e){return org(e.src)===selected}),deep=items.filter(function(e){return e.races.length>=3||e.quiz==="Y"}).length,shares=items.reduce(function(a,e){return a+e.shares},0);document.getElementById("org-report-output").innerHTML=selected?'<strong>'+escapeHtml(selected)+'</strong><span>'+items.length+' scans</span><span>'+deep+' deep sessions</span><span>'+shares+' share-outs</span>':'<span>No organization sample rows match the active filters.</span>'}
  function csvCell(v){return'"'+String(v==null?"":v).replace(/"/g,'""')+'"'}
  function downloadCsv(){var rows=[["EVENTS"],["timestamp","session_id","src","via_chain","share_depth","city","zip","district","races_viewed","quiz_completed","outcome_bucket","share_outs","return_count","voting_method","token_persistence","anonymous_token"]];dashboardEvents.forEach(function(e){rows.push([e.timestamp,e.sessionId||e.id,e.src,e.via.join(">"),e.shareDepth,e.city,e.zip,e.district,e.races.join(" > "),e.quiz,e.outcome,e.shares,e.returnCount,e.method,e.persistence,e.token])});rows.push([], ["REGISTERED VOTER CONFIG"],["district","registered_voters","sample_value"]);registeredVoters.forEach(function(d){rows.push([d.district,d.registered,d.sample?"YES":"NO"])});var blob=new Blob([rows.map(function(r){return r.map(csvCell).join(",")}).join("\n")],{type:"text/csv;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="voterlens-analytics-export.csv";document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(a.href)},1000)}
  function generateQr(){var input=document.getElementById("qr-tag"),tag=input.value.trim().toLowerCase(),message=document.getElementById("qr-message"),box=document.getElementById("qr-output"),link=document.getElementById("qr-full-url");if(!/^[a-z0-9]+(?:-[a-z0-9]+){2,}$/.test(tag)){message.textContent="Use channel-place-id format, such as yard-lebanon-04.";box.innerHTML="";link.textContent="";return}var url=SITE_BASE_URL+"?src="+encodeURIComponent(tag);link.textContent=url;box.innerHTML="";message.textContent="";if(typeof QRCode!=="function"){message.textContent="The QR library did not load. The tagged URL is ready to copy.";return}new QRCode(box,{text:url,width:256,height:256,colorDark:"#000000",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});setTimeout(function(){var img=box.querySelector("img"),canvas=box.querySelector("canvas"),download=document.getElementById("download-qr");download.hidden=false;download.onclick=function(){var data=img&&img.src?img.src:canvas?canvas.toDataURL("image/png"):"";if(!data)return;var a=document.createElement("a");a.href=data;a.download=tag+".png";a.click()}},50)}
  var sponsorWardCounts={Lebanon:3,Albany:3,Eugene:8,Salem:8,Woodburn:6,Medford:4};
  function sponsorSlug(value){return String(value||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
  function updateSponsorWards(){var city=document.getElementById("sponsor-city").value,count=sponsorWardCounts[city]||0,select=document.getElementById("sponsor-ward");select.innerHTML="";for(var i=1;i<=count;i++){var option=document.createElement("option");option.value="Ward "+i;option.textContent="Ward "+i;select.appendChild(option)}}
  function renderSponsorTable(){var rows=window.VOTERLENS_SPONSORS.records;document.getElementById("sponsor-table-body").innerHTML=rows.length?rows.map(function(item){return'<tr><td data-label="Sponsor">'+escapeHtml(item.name)+'</td><td data-label="Ward">'+escapeHtml(item.city+" · "+item.ward)+'</td><td data-label="Tier">'+(item.tier==="exclusive"?"Exclusive":"Co-sponsor")+'</td><td data-label="Source tag"><code>sponsor-'+escapeHtml(item.id)+'</code></td></tr>'}).join(""):'<tr><td colspan="4">No staged sponsor entries.</td></tr>'}
  function renderSponsorQr(record){var tag="sponsor-"+record.id,url=SITE_BASE_URL+"?src="+encodeURIComponent(tag),box=document.getElementById("sponsor-qr-output"),link=document.getElementById("sponsor-qr-url"),result=document.getElementById("sponsor-admin-result"),download=document.getElementById("download-sponsor-qr");result.hidden=false;link.textContent=url;box.innerHTML="";if(typeof QRCode!=="function"){box.textContent="The QR library did not load. The tagged URL is ready to copy.";download.hidden=true;return}new QRCode(box,{text:url,width:256,height:256,colorDark:"#000000",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});download.hidden=false;download.onclick=function(){var img=box.querySelector("img"),canvas=box.querySelector("canvas"),data=img&&img.src?img.src:canvas?canvas.toDataURL("image/png"):"";if(!data)return;var a=document.createElement("a");a.href=data;a.download=tag+".png";a.click()}}
  function setupSponsorAdmin(){var form=document.getElementById("sponsor-admin-form"),city=document.getElementById("sponsor-city"),message=document.getElementById("sponsor-message"),preview=document.getElementById("sponsor-preview-line");if(!form||!window.VOTERLENS_SPONSORS)return;updateSponsorWards();city.addEventListener("change",updateSponsorWards);form.addEventListener("submit",function(e){e.preventDefault();var name=document.getElementById("sponsor-name").value.trim(),ward=document.getElementById("sponsor-ward").value,tier=document.getElementById("sponsor-tier").value;if(!name)return;var id=[sponsorSlug(name).slice(0,28),sponsorSlug(city.value),sponsorSlug(ward),randomId().slice(0,6)].filter(Boolean).join("-");try{var record=window.VOTERLENS_SPONSORS.add({id:id,name:name,city:city.value,ward:ward,tier:tier});message.textContent="Created "+(tier==="exclusive"?"exclusive sponsor":"co-sponsor")+" entry for "+city.value+" "+ward+". Its sponsor source tag will flow through existing analytics attribution.";window.VOTERLENS_SPONSORS.render(document.querySelector(".sponsor-preview"),city.value,ward);renderSponsorTable();renderSponsorQr(record);document.getElementById("sponsor-name").value=""}catch(err){message.textContent=err.message}})}
  function parseEventDetail(value){if(value&&typeof value==="object"&&!Array.isArray(value))return value;if(typeof value==="string"&&value){try{var parsed=JSON.parse(value);return parsed&&typeof parsed==="object"&&!Array.isArray(parsed)?parsed:{}}catch(err){return{}}}return{}}
  function collapseEventRows(rows){
    var sessions={};
    (rows||[]).forEach(function(r,i){
      if(r.races&&r.token){if(!Number.isFinite(r.shareDepth))r.shareDepth=Array.isArray(r.via)?r.via.length:0;if(!r.scope)r.scope=r.persistence==="persistent"?"persistent":"unknown";sessions[r.sessionId||r.id||("ready-"+i)]=r;return}
      var detail=parseEventDetail(r.detail),token=String(r.device_token||r.anonymous_device_token||""),sid=detail.session_id||r.session_id||("event-"+(token||i)+"-"+String(r.timestamp||"").slice(0,16));
      var via=Array.isArray(r.via_chain)?r.via_chain:String(r.via_chain||"").split(">").map(function(v){return v.trim()}).filter(Boolean),g=sessions[sid];
      if(!g){g=sessions[sid]={id:sid,sessionId:sid,timestamp:r.timestamp||new Date().toISOString(),src:String(r.src_tag||r.src||"direct"),via:via,city:String(r.city||(r.geo&&r.geo.city)||""),zip:String(r.zip||(r.geo&&r.geo.zip)||""),district:String(r.district||(r.geo&&r.geo.district)||""),races:[],quiz:"N",outcome:"",shares:0,returnCount:Number(detail.return_visit_count||r.return_visit_count)||1,method:detail.voting_method||r.voting_method||"unanswered",token:token||sid,persistence:detail.token_persistence||r.token_persistence||"session",scope:detail.token_scope||r.token_scope||"memory",shareDepth:Number(detail.share_depth||r.share_depth)||via.length,installed:false,standalone:false,promptShown:false,promptAccepted:false,promptDismissed:false}}
      if(r.timestamp&&r.timestamp<g.timestamp)g.timestamp=r.timestamp;if(r.src_tag||r.src)g.src=String(r.src_tag||r.src);if(via.length)g.via=via;if(Number(detail.share_depth||r.share_depth)>g.shareDepth)g.shareDepth=Number(detail.share_depth||r.share_depth);g.city=String(r.city||(r.geo&&r.geo.city)||g.city);g.zip=String(r.zip||(r.geo&&r.geo.zip)||g.zip);g.district=String(r.district||(r.geo&&r.geo.district)||g.district);
      var viewed=Array.isArray(detail.races_viewed)?detail.races_viewed:Array.isArray(r.races_viewed)?r.races_viewed:[];if(viewed.length>=g.races.length)g.races=viewed.slice();if(detail.ref_code)g.refCode=String(detail.ref_code);if(detail.ref_parent)g.refParent=String(detail.ref_parent);if(detail.ref_name)g.refName=String(detail.ref_name);
      if(r.event_type==="pwa_installed")g.installed=true;
      if(r.event_type==="pwa_prompt_available")g.promptShown=true;
      if(r.event_type==="pwa_install_accepted")g.promptAccepted=true;
      if(r.event_type==="pwa_install_dismissed")g.promptDismissed=true;
      if(r.event_type==="session_started"&&detail.display_mode==="standalone")g.standalone=true;
      if(r.event_type==="race_viewed"&&detail.race&&g.races.indexOf(detail.race)===-1)g.races.push(String(detail.race));if(r.event_type==="quiz_completed"||detail.quiz_completed||r.quiz_completed){g.quiz="Y";g.outcome=String(detail.outcome_bucket||detail.quiz_outcome_bucket||r.quiz_outcome_bucket||g.outcome)}g.shares=Math.max(g.shares,Number(detail.share_outs||r.share_outs)||0);g.returnCount=Math.max(g.returnCount,Number(detail.return_visit_count||r.return_visit_count)||1);var rowMethod=detail.method||detail.voting_method||r.voting_method;if(rowMethod&&rowMethod!=="unanswered")g.method=rowMethod
    });return Object.keys(sessions).map(function(k){return sessions[k]})
  }
  function resetFilterOptions(){[["admin-city-filter","All cities"],["admin-org-filter","All organizations"],["admin-channel-filter","All channels"]].forEach(function(p){document.getElementById(p[0]).innerHTML='<option value="">'+p[1]+'</option>'});document.getElementById("org-report-select").innerHTML=""}
  function loadAdminData(adminToken,onSuccess,onFailure){function get(action){var body="action="+encodeURIComponent(action)+"&token="+encodeURIComponent(adminToken);return fetch(ANALYTICS_ENDPOINT_URL,{method:"POST",cache:"no-store",headers:{"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},body:body}).then(function(r){if(!r.ok)throw new Error(action+" response");return r.json()})}Promise.all([get("summary"),get("events"),get("districts")]).then(function(results){var summaryData=results[0],eventData=results[1],districtData=results[2],rows=Array.isArray(eventData)?eventData:eventData.events;if(summaryData&&summaryData.ok===false||eventData&&eventData.ok===false||!rows)throw new Error("unauthorized");dashboardSummary=summaryData||{};dashboardEvents=collapseEventRows(rows);var districts=Array.isArray(districtData)?districtData:districtData.districts;if(districtData&&districtData.ok!==false&&districts&&districts.length){registeredVoters=districts.map(function(d){return{district:String(d.district_name||d.district||d.name||""),registered:Number(d.registered||d.registered_voters)||0,sample:false}})}onSuccess()}).catch(onFailure)}
  function hideVoterView(){document.querySelectorAll(".site-head,.tabs-wrap,#main-content,.site-footer,#voting-method-box").forEach(function(node){if(node)node.hidden=true});document.body.classList.remove("booth-mode");document.body.classList.add("admin-mode")}
  function showAdminMessage(message){hideVoterView();var app=document.getElementById("admin-app"),login=document.getElementById("admin-login"),dashboard=document.getElementById("admin-dashboard"),status=document.getElementById("admin-login-status");app.hidden=false;dashboard.hidden=true;login.hidden=false;status.textContent=message;status.hidden=false}
  function setupAdminApp(sampleMode){hideVoterView();var app=document.getElementById("admin-app"),login=document.getElementById("admin-login"),dashboard=document.getElementById("admin-dashboard");app.hidden=false;login.hidden=true;dashboard.hidden=false;document.getElementById("admin-storage-status").textContent=tokenState.persistence==="persistent"?"Persistent client storage is available in this browser. Unique-device counts can be exact for returning users who keep site data.":tokenState.sessionStorage?"Persistent client storage is unavailable in this browser. A per-session token is available, so unique-device and return counts are session approximations.":"Persistent client storage is unavailable in this browser. Unique-device counts use an in-memory session token and are approximate.";if(!sampleMode)document.querySelector(".sample-banner").innerHTML='<strong>Endpoint data loaded.</strong> Summary, raw events, and district configuration were loaded from the configured analytics endpoint.';resetFilterOptions();populateFilters();["admin-city-filter","admin-org-filter","admin-channel-filter","admin-date-from","admin-date-to"].forEach(function(id){document.getElementById(id).addEventListener("change",renderDashboard)});document.getElementById("clear-admin-filters").addEventListener("click",function(){["admin-city-filter","admin-org-filter","admin-channel-filter","admin-date-from","admin-date-to"].forEach(function(id){document.getElementById(id).value=""});renderDashboard()});document.getElementById("org-report-select").addEventListener("change",function(){populateOrgReport(filteredEvents())});document.getElementById("export-csv").addEventListener("click",downloadCsv);document.getElementById("generate-qr").addEventListener("click",generateQr);setupSponsorAdmin();renderDashboard()}
  function sanitizeAdminUrl(){params.set("admin","1");var query=params.toString();try{window.history.replaceState(null,"",window.location.pathname+(query?"?"+query:"")+window.location.hash)}catch(err){}}
  function showAdminLogin(message){hideVoterView();var app=document.getElementById("admin-app"),login=document.getElementById("admin-login"),dashboard=document.getElementById("admin-dashboard"),form=document.getElementById("admin-login-form"),input=document.getElementById("admin-password"),status=document.getElementById("admin-login-status"),button=form.querySelector('button[type="submit"]');app.hidden=false;dashboard.hidden=true;login.hidden=false;input.value="";status.textContent=message||"";status.hidden=!message;if(!form.dataset.bound){form.dataset.bound="true";form.addEventListener("submit",function(e){e.preventDefault();var token=input.value;if(!token){status.textContent="Enter the dashboard password.";status.hidden=false;input.focus();return}input.value="";button.disabled=true;status.textContent="Checking the password…";status.hidden=false;if(!ANALYTICS_ENDPOINT_URL||/^OWNER_|^SET_|^https:\/\/example\./i.test(ANALYTICS_ENDPOINT_URL)){button.disabled=false;status.textContent="The analytics endpoint is not configured.";return}loadAdminData(token,function(){token="";button.disabled=false;setupAdminApp(false)},function(){token="";button.disabled=false;status.textContent="That password was not accepted. Try again.";status.hidden=false;input.focus()})})}setTimeout(function(){input.focus()},0)}
  function initAdmin(){var value=adminParam;if(!value)return false;if(value==="demo"){setupAdminApp(true);return true}if(value!=="1"){sanitizeAdminUrl();showAdminLogin("That older dashboard link has been retired. Enter the password below instead.");return true}showAdminLogin("");return true}
  if(!initAdmin())bindVoterAnalytics();
}());
