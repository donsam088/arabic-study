/* Keeps mixed English + Arabic lines in the right order.
   In every left-to-right (English) line, each Arabic phrase is isolated in <bdi dir="rtl">,
   so "أثاثه = أثاث + ـه" reads in the order it was written instead of being flipped. */
(function(){
  var RUN=/[؀-ۿﷺ](?:[؀-ۿﷺً-ْ\s،]*[؀-ۿﷺ])?/g;
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,BDI:1,OPTION:1,SELECT:1,TITLE:1};
  function ltr(el){try{return getComputedStyle(el).direction==="ltr"}catch(e){return false}}
  function fix(root){
    if(!root||root.nodeType!==1||SKIP[root.tagName])return;
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      var p=n.parentElement;if(!p||SKIP[p.tagName]||p.closest("bdi,textarea,[data-nobidi]"))return 2;
      RUN.lastIndex=0;if(!RUN.test(n.nodeValue))return 2;
      /* only lines that ALSO contain English letters, digits or symbols need help */
      if(!/[A-Za-z0-9=+→←\/·|]/.test(p.textContent))return 2;
      return ltr(p)?1:2}});
    var list=[];while(w.nextNode())list.push(w.currentNode);
    list.forEach(function(n){
      var t=n.nodeValue,f=document.createDocumentFragment(),last=0,m;RUN.lastIndex=0;
      while((m=RUN.exec(t))){if(m.index>last)f.appendChild(document.createTextNode(t.slice(last,m.index)));
        var b=document.createElement("bdi");b.dir="rtl";b.textContent=m[0];f.appendChild(b);last=m.index+m[0].length}
      if(last<t.length)f.appendChild(document.createTextNode(t.slice(last)));
      n.parentNode.replaceChild(f,n);
    });
  }
  var queued=[],timer=null;
  function flush(){timer=null;var q=queued;queued=[];q.forEach(function(n){tables(n);fix(n)})}
  /* tables whose headers are English read left-to-right; all-Arabic tables stay right-to-left */
  function tables(root){(root.querySelectorAll?root:document).querySelectorAll("table").forEach(function(t){var h=t.rows[0];if(h&&/[A-Za-z]/.test(h.textContent)){t.style.direction="ltr";[].forEach.call(t.querySelectorAll("th"),function(c){c.style.textAlign="left"})}})}
  function start(){
    tables(document);fix(document.body);
    new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)queued.push(n);else if(n.nodeType===3&&n.parentElement)queued.push(n.parentElement)})});if(!timer)timer=setTimeout(flush,30)})
      .observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
  window.addEventListener("load",function(){fix(document.body)});
})();
