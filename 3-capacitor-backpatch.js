(function(){
  function native(){try{return window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform();}catch(e){return false;}}
  if(!native())return;
  var LABELS=["Back to list","ലിസ്റ്റിലേക്ക് മടങ്ങുക"];
  function findBack(){
    var all=document.querySelectorAll("div,span,a,button");
    for(var i=all.length-1;i>=0;i--){
      var t=(all[i].textContent||"").replace(/\s+/g," ").trim();
      for(var j=0;j<LABELS.length;j++){
        if(t===LABELS[j]){
          return all[i].closest('[role="button"],[tabindex="0"]')||all[i];
        }
      }
    }
    return null;
  }
  function onBack(){
    try{
      var b=findBack();
      if(b){b.click();return;}
      var App=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;
      if(App&&App.minimizeApp){App.minimizeApp();}
    }catch(e){}
  }
  function hook(){
    var App=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;
    if(App&&App.addListener){App.addListener("backButton",onBack);}
    else{setTimeout(hook,250);}
  }
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",hook);}else{hook();}
})();
