/* RTO Services Hub - paywall screens (v11, user directive Dec 3: "OK ADD THESE IN APP").
   Four screens, matching the approved mockups: M1 daily limit (5 free service
   service opens/day), M2 plan picker, M3 Plus features, M4 Rs 9 Day Pass.
   ALL paid CTAs are DORMANT ("coming soon") until Cashfree goes live - no payment
   is taken and nothing claims otherwise. The ad unlock here is the same honest
   tap-to-unlock as 1-adgate.js: tap opens the sponsor link, no verified view.
   Plain-JS injection, same pattern as 1-adgate.js / 2-sponsor.js. */
(function(){
  var LINKS=[
    "https://asiafilm.org/4/7feeccaa71e0c14dd5a1e903a7737650",
    "https://uplcm.com/4/12400367"
  ];
  var FREE_LIMIT=5;
  var K_METER="@rto_meter_v1", K_PLAN="@rto_plan_v1", K_UNTIL="@rto_ad_unlock_until", K_ROT="@rto_ad_rotation", K_LANG="@rto_lang_v1";
  var TITLES=["Learner licence (new)","Book learner test slot","Permanent driving licence","Book driving test","Licence renewal","Duplicate licence","Licence address change","Add vehicle class","Licence status check","International driving permit","Non-transport licence renewal","Name or date of birth correction","Commercial driver badge","New vehicle registration","RC renewal","RC duplicate","Ownership transfer after sale","RC address change","Fitness certificate","Fitness renewal","NOC for another state","Loan entry on RC","Loan closure on RC","Vehicle details lookup","PUC emission certificate","Fancy number","Road tax payment","Scrap or deregister vehicle","National permit","All-India tourist permit","ഇന്റർനാഷണൽ ഡ്രൈവിംഗ് പെർമിറ്റ്","മറ്റൊരു സംസ്ഥാനത്തേക്ക് NOC","PUC എമിഷൻ സർട്ടിഫിക്കറ്റ്","ഫാൻസി നമ്പർ"];
  function lsGet(k){try{return window.localStorage.getItem(k);}catch(e){return null;}}
  function lsSet(k,v){try{window.localStorage.setItem(k,v);}catch(e){}}
  function ml(){try{return (lsGet(K_LANG)||"").indexOf("ml")>=0;}catch(e){return false;}}
  function T(en,mlv){return ml()?mlv:en;}
  function plan(){return lsGet(K_PLAN)||"free";}
  function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
  function meter(){try{var m=JSON.parse(lsGet(K_METER)||"null");if(m&&m.d===today())return m;}catch(e){}return {d:today(),n:0};}
  function meterAdd(){var m=meter();m.n+=1;lsSet(K_METER,JSON.stringify(m));return m.n;}
  function meterReset(){lsSet(K_METER,JSON.stringify({d:today(),n:0}));}
  function overLimit(){return plan()==="free"&&meter().n>FREE_LIMIT;}
  function nextLink(){var i=parseInt(lsGet(K_ROT)||"0",10)||0;lsSet(K_ROT,String((i+1)%LINKS.length));return LINKS[i%LINKS.length];}
  function openAdUnlock(){
    var url=nextLink();
    lsSet(K_UNTIL,String(Date.now()+3*3600*1000));
    meterReset();
    try{window.open(url,"_blank","noopener");}catch(e){var a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();}
    closeAll();
  }
  /* ---------- UI helpers ---------- */
  var Z=2147483600, open=[];
  function closeAll(){open.forEach(function(el){try{el.remove();}catch(e){}});open=[];}
  function sheet(html){
    var w=document.createElement("div");
    w.setAttribute("style","position:fixed;inset:0;z-index:"+Z+";background:rgba(10,4,18,.82);display:flex;align-items:center;justify-content:center;padding:18px;font-family:system-ui,-apple-system,Roboto,sans-serif;");
    var c=document.createElement("div");
    c.setAttribute("style","width:100%;max-width:360px;max-height:92vh;overflow-y:auto;background:#160a24;border:1px solid #3a2456;border-radius:20px;padding:26px 22px;color:#fff;text-align:center;position:relative;");
    c.innerHTML=html;
    w.appendChild(c);document.body.appendChild(w);open.push(w);
    w.addEventListener("click",function(e){if(e.target===w)closeAll();});
    return c;
  }
  var CTA="display:block;width:100%;padding:16px 0;border:none;border-radius:14px;background:linear-gradient(135deg,#ff2fb3,#7b2ff7);color:#fff;font-size:16px;font-weight:800;text-align:center;box-shadow:0 6px 24px rgba(255,47,179,.45);cursor:pointer;margin-top:20px;";
  var SUB="display:block;text-align:center;margin-top:13px;color:#b39dc7;font-size:13px;text-decoration:underline;cursor:pointer;background:none;border:none;width:100%;";
  var BADGE='<span style="display:inline-block;background:#3d163a;color:#ff8fd0;font-size:10px;font-weight:800;letter-spacing:.6px;padding:3px 10px;border-radius:20px;">';
  var ROW="background:#221335;border-radius:12px;padding:11px 13px;margin-bottom:9px;font-size:13px;display:flex;gap:9px;align-items:center;text-align:left;";
  function comingSoon(){
    var c=sheet(
      '<div style="font-size:42px;margin-bottom:10px;">🚀</div>'+
      '<div style="font-size:19px;font-weight:800;margin-bottom:10px;">'+T("Payments are coming soon","പേയ്‌മെന്റുകൾ ഉടൻ വരുന്നു")+'</div>'+
      '<div style="color:#b39dc7;font-size:13px;line-height:1.55;">'+T("Plans are not on sale yet and no payment works in this build. The free tier and the ad unlock keep working as always.","പ്ലാനുകൾ ഇതുവരെ വിൽപ്പനയ്ക്കല്ല; ഈ ബിൽഡിൽ പേയ്‌മെന്റ് പ്രവർത്തിക്കില്ല. ഫ്രീ ടയറും ad അൺലോക്കും പോലെതന്നെ പ്രവർത്തിക്കും.")+'</div>'+
      '<button style="'+CTA+'" data-x="1">'+T("OK","ശരി")+'</button>');
    c.querySelector("[data-x]").addEventListener("click",closeAll);
  }
  /* ---------- M4: Day Pass ---------- */
  function showDayPass(){
    var c=sheet(
      '<div style="display:inline-block;background:#3d163a;color:#ff8fd0;font-size:11px;font-weight:700;padding:5px 13px;border-radius:20px;margin-bottom:14px;">'+T("⚡ TODAY ONLY · ONE-TIME, NOT A SUBSCRIPTION","⚡ ഇന്ന് മാത്രം · ഒറ്റത്തവണ, സബ്‌സ്ക്രിപ്ഷൻ അല്ല")+'</div>'+
      '<div style="font-size:23px;font-weight:800;margin-bottom:8px;">'+T("At the RTO today?","ഇന്ന് RTO-യിൽ ആണോ?")+'</div>'+
      '<div style="color:#b39dc7;font-size:13px;line-height:1.5;margin-bottom:12px;">'+T("Get everything unlimited for 24 hours. No plan, no renewal.","24 മണിക്കൂർ എല്ലാം പരിധിയില്ലാതെ ഉപയോഗിക്കൂ. പ്ലാനില്ല, റിന്യൂവലില്ല.")+'</div>'+
      '<div style="font-size:46px;font-weight:900;background:linear-gradient(135deg,#ff2fb3,#b26bff);-webkit-background-clip:text;background-clip:text;color:transparent;">₹9</div>'+
      '<div style="color:#b39dc7;font-size:12px;margin-bottom:14px;">'+T("24-hour Day Pass · one UPI payment","24-മണിക്കൂർ ഡേ പാസ് · ഒരു UPI പേയ്‌മെന്റ്")+'</div>'+
      '<div style="'+ROW+'"><b style="color:#ffd166">✓</b> '+T("Unlimited vehicle lookups all day","ദിവസം മുഴുവൻ പരിധിയില്ലാത്ത വാഹന lookup")+'</div>'+
      '<div style="'+ROW+'"><b style="color:#ffd166">✓</b> '+T("No ad gate for 24 hours","24 മണിക്കൂർ ad gate ഇല്ല")+'</div>'+
      '<div style="'+ROW+'"><b style="color:#ffd166">✓</b> '+T("All forms &amp; letters unlocked","എല്ലാ ഫോമുകളും കത്തുകളും അൺലോക്ക്")+'</div>'+
      '<div style="margin-top:14px;">'+BADGE+T("Coming soon — not on sale yet","ഉടൻ വരുന്നു — ഇതുവരെ വിൽപ്പനയ്ക്കല്ല")+'</span></div>'+
      '<button style="'+CTA+'" data-pay="1">'+T("Get Day Pass · ₹9","ഡേ പാസ് എടുക്കൂ · ₹9")+'</button>'+
      '<button style="'+SUB+'" data-back="1">'+T("or continue free with ads","അല്ലെങ്കിൽ ads-ഓടെ സൗജന്യമായി തുടരൂ")+'</button>');
    c.querySelector("[data-pay]").addEventListener("click",comingSoon);
    c.querySelector("[data-back]").addEventListener("click",closeAll);
  }
  /* ---------- M3: Plus features ---------- */
  function showFeatures(){
    var c=sheet(
      '<div style="width:104px;height:104px;margin:0 auto 14px;border-radius:26px;background:linear-gradient(135deg,#2a1545,#3a2456);display:flex;align-items:center;justify-content:center;box-shadow:0 8px 30px rgba(122,47,247,.35);"><svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#ff5fc0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg></div>'+
      '<div style="font-size:21px;font-weight:800;margin-bottom:14px;">'+T("Never miss an expiry again","ഒരു expiry-യും ഇനി നഷ്ടമല്ല")+'</div>'+
      '<div style="'+ROW+'"><b style="color:#ffd166">✓</b> '+T("Insurance, pollution &amp; licence expiry reminders","ഇൻഷുറൻസ്, പൊളൂഷൻ, ലൈസൻസ് expiry റിമൈൻഡറുകൾ")+'</div>'+
      '<div style="'+ROW+'"><b style="color:#ffd166">✓</b> '+T("Save all your family vehicles in one place","കുടുംബത്തിലെ എല്ലാ വാഹനങ്ങളും ഒരിടത്ത് സേവ് ചെയ്യൂ")+'</div>'+
      '<div style="'+ROW+'"><b style="color:#ffd166">✓</b> '+T("Download filled RTO forms &amp; letters","പൂരിപ്പിച്ച RTO ഫോമുകളും കത്തുകളും ഡൗൺലോഡ് ചെയ്യൂ")+'</div>'+
      '<div style="'+ROW+'"><b style="color:#ffd166">✓</b> '+T("No ad gate, unlimited lookups","ad gate ഇല്ല, പരിധിയില്ലാത്ത lookup")+'</div>'+
      '<div style="margin-top:14px;">'+BADGE+T("Coming soon — not on sale yet","ഉടൻ വരുന്നു — ഇതുവരെ വിൽപ്പനയ്ക്കല്ല")+'</span></div>'+
      '<button style="'+CTA+'" data-pay="1">'+T("Get Plus · ₹149/year","Plus എടുക്കൂ · ₹149/വർഷം")+'</button>'+
      '<div style="text-align:center;color:#b39dc7;font-size:12px;margin-top:10px;">'+T("Planned plan · no payment in this build","പ്ലാൻ ചെയ്തത് · ഈ ബിൽഡിൽ പേയ്‌മെന്റില്ല")+'</div>');
    c.querySelector("[data-pay]").addEventListener("click",comingSoon);
  }
  /* ---------- M2: plan picker ---------- */
  function showPlans(){
    var card="position:relative;background:#221335;border:2px solid #3a2456;border-radius:16px;padding:13px 15px;margin-bottom:11px;display:flex;align-items:center;justify-content:space-between;text-align:left;width:100%;color:#fff;cursor:pointer;";
    var hot="border:2px solid #ff2fb3;background:#2a1545;box-shadow:0 8px 28px rgba(255,47,179,.3);";
    var c=sheet(
      '<div style="font-size:21px;font-weight:800;">'+T("Choose your plan","നിങ്ങളുടെ പ്ലാൻ തിരഞ്ഞെടുക്കൂ")+'</div>'+
      '<div style="margin:6px 0 14px;">'+BADGE+T("Coming soon — plans are not on sale yet","ഉടൻ വരുന്നു — പ്ലാനുകൾ ഇതുവരെ വിൽപ്പനയ്ക്കല്ല")+'</span>'+'<div style="color:#b39dc7;font-size:12px;margin-top:8px;">'+T("All prices per year","എല്ലാ വിലയും വാർഷികം")+'</div></div>'+
      '<button style="'+card+'" data-pay="1"><span><b style="font-size:15px">Starter</b><span style="display:block;color:#b39dc7;font-size:11px;margin-top:2px;">'+T("No ads · unlimited lookups","Ads ഇല്ല · പരിധിയില്ലാത്ത lookup")+'</span></span><span style="text-align:right"><b style="font-size:18px">₹49</b><span style="display:block;color:#ffd166;font-size:10px">'+T("/year","/വർഷം")+'</span><span style="display:block;color:#ff8fd0;font-size:9px;font-weight:700">'+T("coming soon","ഉടൻ")+'</span></span></button>'+
      '<button style="'+card+hot+'" data-pay="1"><span style="position:absolute;top:-11px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#ff2fb3,#7b2ff7);font-size:9px;font-weight:800;letter-spacing:1px;padding:4px 12px;border-radius:20px;">'+T("COMING SOON","ഉടൻ വരുന്നു")+'</span><span><b style="font-size:15px">Plus</b><span style="display:block;color:#b39dc7;font-size:11px;margin-top:2px;">'+T("Starter + reminders + forms","Starter + റിമൈൻഡറുകൾ + ഫോമുകൾ")+'</span></span><span style="text-align:right"><b style="font-size:18px">₹149</b><span style="display:block;color:#ffd166;font-size:10px">'+T("₹149/year","₹149/വർഷം")+'</span></span></button>'+
      '<button style="'+card+'" data-pay="1"><span><b style="font-size:15px">Family</b><span style="display:block;color:#b39dc7;font-size:11px;margin-top:2px;">'+T("Plus for 5 family vehicles","5 കുടുംബ വാഹനങ്ങൾക്ക് Plus")+'</span></span><span style="text-align:right"><b style="font-size:18px">₹299</b><span style="display:block;color:#ffd166;font-size:10px">'+T("/year","/വർഷം")+'</span><span style="display:block;color:#ff8fd0;font-size:9px;font-weight:700">'+T("coming soon","ഉടൻ")+'</span></span></button>'+
      '<button style="'+CTA+'" data-pay="1">'+T("Get Plus · ₹149/year","Plus എടുക്കൂ · ₹149/വർഷം")+'</button>'+
      '<button style="'+SUB+'" data-feat="1">'+T("See all Plus features","എല്ലാ Plus ഫീച്ചറുകളും കാണൂ")+'</button>'+
      '<button style="'+SUB+'" data-day="1">'+T("Need just one day? ₹9 Day Pass","ഒരു ദിവസം മതി എന്നോ? ₹9 ഡേ പാസ്")+'</button>'+
      '<div style="text-align:center;color:#8a7575;font-size:11px;margin-top:10px;">'+T("Free tier: full app with ads, "+FREE_LIMIT+" service opens a day (preview meter)","ഫ്രീ ടയർ: ads-ഓടെ full ആപ്പ്, ദിവസം "+FREE_LIMIT+" സർവീസ് ഓപ്പൺ (പ്രിവ്യൂ മീറ്റർ)")+'</div>');
    c.querySelectorAll("[data-pay]").forEach(function(b){b.addEventListener("click",comingSoon);});
    c.querySelector("[data-feat]").addEventListener("click",function(){closeAll();showFeatures();});
    c.querySelector("[data-day]").addEventListener("click",function(){closeAll();showDayPass();});
  }
  /* ---------- M1: daily limit ---------- */
  function showLimit(){
    if(open.length)return;
    var c=sheet(
      '<div style="width:130px;height:130px;border-radius:50%;margin:6px auto 16px;background:conic-gradient(#ff2fb3 0 100%,#2c1a44 0);display:flex;align-items:center;justify-content:center;"><div style="width:114px;height:114px;border-radius:50%;background:#160a24;display:flex;flex-direction:column;align-items:center;justify-content:center;"><b style="font-size:30px">'+FREE_LIMIT+'/'+FREE_LIMIT+'</b><span style="font-size:10px;color:#b39dc7">'+T("free service opens used","ഫ്രീ സർവീസ് ഓപ്പൺ ഉപയോഗിച്ചു")+'</span></div></div>'+
      '<div style="font-size:21px;font-weight:800;margin-bottom:8px;">'+T("Daily free limit reached","ദിവസേനയുള്ള ഫ്രീ പരിധി കഴിഞ്ഞു")+'</div>'+
      '<div style="color:#b39dc7;font-size:13px;line-height:1.55;">'+T("Go Plus for unlimited vehicle lookups, reminders and no ad gate.","പരിധിയില്ലാത്ത lookup, റിമൈൻഡറുകൾ, ad gate ഇല്ലാതിരിക്കാൻ Plus എടുക്കൂ.")+'<br><b style="color:#fff">₹149/'+T("yr","വർഷം")+' · '+T("less than 50p/day","ദിവസം 50p-യിൽ താഴെ")+'</b></div>'+
      '<div style="display:inline-block;background:#ffd166;color:#3a2a00;font-size:11px;font-weight:800;padding:4px 10px;border-radius:20px;margin-top:10px;">'+T("PLUS COMING SOON","PLUS ഉടൻ വരുന്നു")+'</div>'+
      '<button style="'+CTA+'" data-pay="1">'+T("Get Plus · ₹149/year","Plus എടുക്കൂ · ₹149/വർഷം")+'</button>'+
      '<button style="'+SUB+'" data-ad="1">'+T("or tap an ad to keep going 3 more hours (resets today's count)","അല്ലെങ്കിൽ ഒരു ad ടാപ്പ് ചെയ്ത് 3 മണിക്കൂർ കൂടി തുടരൂ (ഇന്നത്തെ എണ്ണം പൂജ്യമാകും)")+'</button>');
    c.querySelector("[data-pay]").addEventListener("click",comingSoon);
    c.querySelector("[data-ad]").addEventListener("click",openAdUnlock);
  }
  /* ---------- plans pill ---------- */
  var pill=null;
  function buildPill(){
    pill=document.createElement("button");
    pill.id="rto-plans-pill";
    pill.textContent=T("👑 Plans","👑 പ്ലാനുകൾ");
    pill.setAttribute("style","position:fixed;right:14px;bottom:86px;z-index:"+(Z-1)+";background:linear-gradient(135deg,#ff2fb3,#7b2ff7);color:#fff;border:none;border-radius:24px;padding:11px 16px;font-size:14px;font-weight:800;box-shadow:0 4px 18px rgba(255,47,179,.5);cursor:pointer;font-family:system-ui,-apple-system,Roboto,sans-serif;");
    pill.addEventListener("click",function(e){e.stopPropagation();showPlans();});
    document.body.appendChild(pill);
  }
  /* ---------- meter: count a lookup when a service detail opens ---------- */
  function hasSearch(){
    var ins=document.querySelectorAll("#root input");
    for(var i=0;i<ins.length;i++){var r=ins[i].getBoundingClientRect();if(r.width>80&&r.top>=0&&r.top<window.innerHeight)return true;}
    return false;
  }
  function titleHit(t){
    if(!t)return false;t=t.slice(0,400);
    for(var i=0;i<TITLES.length;i++){if(t.indexOf(TITLES[i])>=0)return true;}
    return false;
  }
  var lastCount=0;
  function onTap(e){
    if(plan()!=="free")return;
    var now=Date.now();if(now-lastCount<2000)return;
    if(e.target&&e.target.closest&&e.target.closest("#rto-plans-pill"))return;
    var before=hasSearch();
    var cardText="";
    var n=e.target;
    for(var i=0;n&&i<6;i++){cardText=n.textContent||cardText;if(titleHit(cardText))break;n=n.parentElement;}
    var hit=titleHit(cardText);
    if(!before&&!hit)return;
    setTimeout(function(){
      var after=hasSearch();
      if(hit||(before&&!after)){
        lastCount=Date.now();
        var k=meterAdd();
        if(overLimit())showLimit();
      }
    },500);
  }
  function boot(){
    if(!document.body){setTimeout(boot,250);return;}
    buildPill();
    document.addEventListener("click",onTap,true);
    if(overLimit())showLimit();
  }
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",boot);}else{boot();}
})();
