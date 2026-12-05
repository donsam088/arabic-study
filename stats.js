/* Study tracking for the weekly parent report + Calm mode switch. Everything stays on this device.
   STATS.ans(lesson, itemText, ok)  → logs a right/wrong answer
   STATS.week()                     → summary of the last 7 days
   STATS.calm() / STATS.setCalm(b)  → Calm mode (no hearts, slower voice) */
(function(){
  var KEY="studyStats";
  var D;try{D=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}
  if(!D||typeof D!=="object")D={days:{},items:{}};
  var dirty=false,save=function(){if(!dirty)return;dirty=false;try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
  var day=function(o){var d=new Date();d.setDate(d.getDate()-(o||0));return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
  var today=function(){var k=day(0);return D.days[k]||(D.days[k]={min:0,r:0,w:0})};
  var N=function(t){return String(t||"").replace(/[ً-ْـ]/g,"").replace(/\s+/g," ").trim()};
  var last=Date.now();
  ["click","keydown","touchstart"].forEach(function(ev){document.addEventListener(ev,function(){last=Date.now()},{passive:true})});
  setInterval(function(){
    if(document.visibilityState==="visible"&&Date.now()-last<120000){today().min+=0.5;dirty=true;save()}
  },30000);
  addEventListener("pagehide",save);
  function ans(lesson,item,ok){
    if(!item)return;var t=today();ok?t.r++:t.w++;
    var k=N(item),it=D.items[k]||(D.items[k]={r:0,w:0,l:lesson});ok?it.r++:it.w++;it.l=lesson;it.t=Date.now();
    dirty=true;save();
  }
  function weak(){return Object.keys(D.items).map(function(k){return[k,D.items[k]]}).filter(function(p){return p[1].w>0&&p[1].w>=p[1].r}).sort(function(a,b){return b[1].w-a[1].w}).map(function(p){return p[0]})}
  function week(){
    var min=0,r=0,w=0,active=0;
    for(var i=0;i<7;i++){var d=D.days[day(i)];if(d){min+=d.min;r+=d.r;w+=d.w;if(d.min>0||d.r+d.w>0)active++}}
    return{min:Math.round(min),right:r,wrong:w,acc:r+w?Math.round(r/(r+w)*100):null,days:active,weak:weak().slice(0,8)};
  }
  function calm(){try{return localStorage.getItem("calm")==="1"}catch(e){return false}}
  function setCalm(b){try{localStorage.setItem("calm",b?"1":"0")}catch(e){}}
  window.STATS={ans:ans,week:week,weak:weak,calm:calm,setCalm:setCalm,norm:N};
})();
