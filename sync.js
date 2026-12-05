/* Saves progress to progress.json beside "Arabic Study.exe" (only when opened through the exe). */
(function(){
  if(!/^http:\/\/127\.0\.0\.1:47615/.test(location.href))return;
  var S=window.localStorage,set=Storage.prototype.setItem,rem=Storage.prototype.removeItem,t=null;
  try{var x=new XMLHttpRequest();x.open("GET","/api/progress",false);x.send();
    if(x.status===200){var d=JSON.parse(x.responseText||"{}");for(var k in d)set.call(S,k,d[k]);}}catch(e){}
  function snap(){var o={};for(var i=0;i<S.length;i++){var k=S.key(i);o[k]=S.getItem(k)}return JSON.stringify(o)}
  function push(){t=null;try{fetch("/api/progress",{method:"POST",body:snap(),keepalive:true})}catch(e){}}
  function later(){if(!t)t=setTimeout(push,800)}
  Storage.prototype.setItem=function(k,v){set.call(this,k,v);if(this===S)later()};
  Storage.prototype.removeItem=function(k){rem.call(this,k);if(this===S)later()};
  setInterval(function(){fetch("/api/ping").catch(function(){})},20000);
  addEventListener("pagehide",function(){if(t){clearTimeout(t);try{navigator.sendBeacon("/api/progress",snap())}catch(e){}}});
})();
