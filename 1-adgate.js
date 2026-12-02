/* RTO Services Hub - ad lock gate (v9, user directive Dec 2).
   App stays LOCKED behind a full-screen gate until the ad button is tapped;
   the tap opens the sponsor link in the external browser and unlocks 3 hours
   (same tap-gated standard, keys and rotation as 2-sponsor.js).
   When the 3 hours run out, the gate returns. Plain-JS injection, same pattern
   as 2-sponsor.js / 3-capacitor-backpatch.js. Loads before them (1- prefix). */
(function(){
  var LINKS=[
    "https://asiafilm.org/4/7feeccaa71e0c14dd5a1e903a7737650",
    "https://uplcm.com/4/12400367"
  ];
  var K_UNTIL="@rto_ad_unlock_until", K_ROT="@rto_ad_rotation", K_LANG="@rto_lang_v1";
  function lsGet(k){try{return window.localStorage.getItem(k);}catch(e){return null;}}
  function lsSet(k,v){try{window.localStorage.setItem(k,v);}catch(e){}}
  function ml(){try{return (lsGet(K_LANG)||"").indexOf("ml")>=0;}catch(e){return false;}}
  function T(en,mlv){return ml()?mlv:en;}
  function nextLink(){
    var i=parseInt(lsGet(K_ROT)||"0",10)||0;
    lsSet(K_ROT,String((i+1)%LINKS.length));
    return LINKS[i%LINKS.length];
  }
  function unlockLeft(){
    var u=parseInt(lsGet(K_UNTIL)||"0",10)||0;
    return Math.max(0,u-Date.now());
  }
  var ov=null;
  function openAd(){
    var url=nextLink();
    lsSet(K_UNTIL,String(Date.now()+3*3600*1000));
    try{window.open(url,"_blank","noopener");}catch(e){var a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();}
    render();
  }
  function build(){
    ov=document.createElement("div");
    ov.id="rto-ad-gate";
    ov.setAttribute("style",
      "position:fixed;inset:0;z-index:2147483646;"+
      "display:flex;flex-direction:column;align-items:center;justify-content:center;"+
      "background:#160608;padding:24px;text-align:center;"+
      "font-family:system-ui,-apple-system,Roboto,sans-serif;");
    ov.innerHTML=
      '<div style="font-size:56px;line-height:1;margin-bottom:14px;">🔒</div>'+
      '<div style="color:#fff;font-size:20px;font-weight:800;margin-bottom:10px;">'+
        T("RTO Services Hub is locked","RTO Services Hub ലോക്ക് ആണ്")+
      '</div>'+
      '<div style="color:#d8c9c9;font-size:14px;line-height:1.55;max-width:340px;margin-bottom:22px;">'+
        T("Ads keep this app free. Tap the button to open an ad - the app unlocks for 3 hours as soon as you tap.",
          "Ads ആണ് ഈ ആപ്പ് സൗജന്യമായി നിലനിർത്തുന്നത്. ബട്ടൺ അമർത്തിയാൽ ഒരു ad തുറക്കും - tap ചെയ്തതുമുടനെ 3 മണിക്കൂർ അൺലോക്ക് ലഭിക്കും.")+
      '</div>'+
      '<button id="rto-ad-gate-btn" style="background:linear-gradient(135deg,#ff2fb3,#7b2ff7);border:none;border-radius:12px;color:#fff;font-size:16px;font-weight:800;padding:14px 22px;cursor:pointer;">'+
        T("🎬 Open Ad · Unlock 3 hrs","🎬 Ad തുറക്കൂ · 3 മണിക്കൂർ അൺലോക്ക്")+
      '</button>'+
      '<div style="color:#8a7575;font-size:11px;margin-top:16px;">'+
        T("Free for 3 hours after every tap","ഓരോ tap-ലും 3 മണിക്കൂർ സൗജന്യം")+
      '</div>';
    document.body.appendChild(ov);
    var btn=ov.querySelector("#rto-ad-gate-btn");
    if(btn)btn.addEventListener("click",openAd);
  }
  function render(){
    if(unlockLeft()>0){
      if(ov){ov.remove();ov=null;}
      try{document.body.style.overflow="";}catch(e){}
      return;
    }
    if(!ov||!ov.isConnected){build();}
    try{document.body.style.overflow="hidden";}catch(e){}
  }
  function boot(){
    if(!document.body){setTimeout(boot,250);return;}
    render();
    setInterval(render,5000);
  }
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",boot);}else{boot();}
})();
