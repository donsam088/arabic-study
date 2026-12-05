/* Offline support on the web version (GitHub Pages): registers the service worker and adds app/iPad tags. */
(function(){
  var root=document.currentScript&&document.currentScript.src?document.currentScript.src.replace(/pwa\.js.*$/,""):"./";
  var add=function(tag,attrs){var e=document.createElement(tag);for(var k in attrs)e.setAttribute(k,attrs[k]);document.head.appendChild(e)};
  add("link",{rel:"manifest",href:root+"manifest.webmanifest"});
  add("link",{rel:"apple-touch-icon",href:root+"rio-180.png"});
  add("link",{rel:"icon",href:root+"rio-192.png"});
  add("meta",{name:"apple-mobile-web-app-capable",content:"yes"});
  add("meta",{name:"apple-mobile-web-app-title",content:"Arabic Study"});
  add("meta",{name:"theme-color",content:"#0b5d63"});
  add("meta",{name:"robots",content:"noindex, nofollow"});
  if("serviceWorker" in navigator&&location.protocol==="https:"){
    navigator.serviceWorker.register(root+"sw.js").catch(function(){});
  }
})();
