/* RTO Services Hub - sponsor bar (v7). Plain-JS injection, same pattern as capacitor-backpatch.js.
   - Bottom sponsor card + "Watch ad, 3 hours" button (user directive Dec 2).
   - Tap opens the sponsor link in the EXTERNAL browser (Capacitor default for non-app hosts).
   - 3-hour unlock: while active the bar collapses to a slim thanks strip.
   - Rotates Adsterra / Monetag per tap. Labels follow @rto_lang_v1 (en/ml). */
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
  function fmtLeft(ms){
    var m=Math.ceil(ms/60000), h=Math.floor(m/60), mm=m%60;
    return h>0 ? (h+"h "+mm+"m") : (mm+"m");
  }
  var bar=null;
  function openAd(){
    var url=nextLink();
    lsSet(K_UNTIL,String(Date.now()+3*3600*1000));
    try{window.open(url,"_blank","noopener");}catch(e){var a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();}
    render();
  }
  function render(){
    if(!bar||!bar.isConnected){build();}
    var left=unlockLeft();
    if(left>0){
      bar.style.height="30px";
      bar.innerHTML=
        '<div style="flex:1;display:flex;align-items:center;justify-content:center;gap:6px;">'+
        '<span style="font-size:12px;color:#b8f5c8;">'+
          T("✅ Free use unlocked · ","✅ 3 മണിക്കൂർ സൗജന്യ ഉപയോഗം · ")+fmtLeft(left)+
        '</span></div>';
    }else{
      bar.style.height="64px";
      bar.innerHTML=
        '<div id="rto-ad-card" style="flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 4px;cursor:pointer;">'+
          '<span style="font-size:10px;letter-spacing:1px;color:#ffb3e2;text-transform:uppercase;">Sponsored</span>'+
          '<span style="font-size:12px;color:#f2e9ff;">'+
            T("Tap to view a quick ad & support this free app","ഒരു ചെറിയ ad കാണിച്ച് ഈ സൗജന്യ ആപ്പിനെ പിന്തുണയ്ക്കൂ")+
          '</span>'+
        '</div>'+
        '<button id="rto-ad-watch" style="margin-left:8px;background:linear-gradient(135deg,#ff2fb3,#7b2ff7);border:none;border-radius:10px;color:#fff;font-size:12px;font-weight:700;padding:10px 12px;white-space:nowrap;">'+
          T("🎬 Watch Ad · 3 hrs","🎬 Ad കാണൂ · 3 മണിക്കൂർ")+
        '</button>';
      var card=bar.querySelector("#rto-ad-card"), btn=bar.querySelector("#rto-ad-watch");
      if(card)card.addEventListener("click",openAd);
      if(btn)btn.addEventListener("click",openAd);
    }
  }
  function build(){
    bar=document.createElement("div");
    bar.id="rto-sponsor-bar";
    bar.setAttribute("style",
      "position:fixed;left:0;right:0;bottom:0;z-index:2147483000;"+
      "display:flex;align-items:center;padding:6px 12px;"+
      "background:rgba(24,6,40,0.97);border-top:1px solid rgba(255,47,179,0.35);"+
      "font-family:system-ui,-apple-system,Roboto,sans-serif;");
    document.body.appendChild(bar);
    var st=document.createElement("style");
    st.textContent="#root{padding-bottom:66px;box-sizing:border-box;}";
    document.head.appendChild(st);
  }
  function boot(){
    if(!document.body){setTimeout(boot,250);return;}
    build();render();
    setInterval(render,30000);
  }
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",boot);}else{boot();}
})();

/* RTO TAPS share & refer panel (standing standard: after-service promote/refer).
   Injected layer: offered from the sponsor bar; service-screen hooks live in the minified bundle and are not reachable here. */
(function(){
  var SHARE_URL="https://weguypower-crypto.github.io/rto-services-hub/";
  function msg(){
    var ml=(document.documentElement.lang||"").toLowerCase().indexOf("ml")===0;
    return ml?"RTO Services Hub - കേരള RTO സേവന ഗൈഡ് ഇതാ, ശ്രമിക്കൂ: ":"RTO Services Hub - Kerala RTO services guide, try it: ";
  }
  function buildPanel(){
    var old=document.getElementById("rto-share-panel"); if(old)old.remove();
    var t=encodeURIComponent(msg()+SHARE_URL), u=encodeURIComponent(SHARE_URL);
    var links=[
      ["WhatsApp","https://wa.me/?text="+t,"#25D366"],
      ["Telegram","https://t.me/share/url?url="+u+"&text="+encodeURIComponent(msg()),"#229ED9"],
      ["X","https://x.com/intent/post?text="+t,"#e7e9ea"],
      ["Facebook","https://www.facebook.com/sharer/sharer.php?u="+u,"#1877F2"],
      ["LinkedIn","https://www.linkedin.com/sharing/share-offsite/?url="+u,"#0A66C2"],
      ["Reddit","https://www.reddit.com/submit?url="+u+"&title="+encodeURIComponent("RTO Services Hub"),"#FF4500"],
      ["Threads","https://www.threads.net/intent/post?text="+t,"#dddddd"],
      ["Bluesky","https://bsky.app/intent/compose?text="+t,"#0085ff"]
    ];
    var p=document.createElement("div");
    p.id="rto-share-panel";
    p.style.cssText="position:fixed;left:12px;right:12px;bottom:86px;z-index:2147483647;background:#15102b;border:1px solid #6d28d9;border-radius:14px;padding:12px 12px 10px;box-shadow:0 10px 30px rgba(0,0,0,.6);font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;";
    var h=document.createElement("div");
    h.textContent=(document.documentElement.lang||"").toLowerCase().indexOf("ml")===0?"ആപ്പ് ഷെയർ ചെയ്യൂ 💜":"Share this app 💜";
    h.style.cssText="color:#e9d5ff;font-size:13px;font-weight:700;margin:0 0 8px;text-align:center;";
    p.appendChild(h);
    var row=document.createElement("div");
    row.style.cssText="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;";
    links.forEach(function(l){
      var a=document.createElement("a");
      a.href=l[1]; a.target="_blank"; a.rel="noopener";
      a.textContent=l[0];
      a.style.cssText="display:inline-block;padding:7px 10px;border-radius:999px;background:#221a3d;color:"+l[2]+";font-size:11px;font-weight:700;text-decoration:none;border:1px solid #3b2d66;";
      row.appendChild(a);
    });
    if(navigator.share){
      var s=document.createElement("button");
      s.textContent="⋯ More";
      s.style.cssText="padding:7px 10px;border-radius:999px;background:#221a3d;color:#c4b5fd;font-size:11px;font-weight:700;border:1px solid #3b2d66;";
      s.onclick=function(){navigator.share({title:"RTO Services Hub",text:msg(),url:SHARE_URL}).catch(function(){});};
      row.appendChild(s);
    }
    p.appendChild(row);
    var x=document.createElement("button");
    x.textContent="✕";
    x.style.cssText="position:absolute;top:6px;right:10px;background:none;border:none;color:#a78bfa;font-size:14px;";
    x.onclick=function(){p.remove();};
    p.appendChild(x);
    document.body.appendChild(p);
  }
  function addShareBtn(){
    var bar=document.getElementById("rto-sponsor-bar"); if(!bar||document.getElementById("rto-share-btn"))return;
    var b=document.createElement("button");
    b.id="rto-share-btn";
    b.textContent="📣";
    b.title="Share this app";
    b.style.cssText="margin-left:6px;background:none;border:none;font-size:16px;cursor:pointer;";
    b.onclick=function(){document.getElementById("rto-share-panel")?document.getElementById("rto-share-panel").remove():buildPanel();};
    bar.appendChild(b);
  }
  var t=setInterval(function(){addShareBtn();},1500);
  setTimeout(function(){clearInterval(t);},60000);
})();
