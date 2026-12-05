/* Shared speech for all lessons.
   - Picks the best real Arabic voice on the device (natural/online/enhanced first).
   - Voice button in the page header: choose voice, speed, test, and setup help.
   - window.arSay(text)        → Arabic voice
   - window.sayMixed(el|text)  → reads English parts in an English voice and Arabic parts in the Arabic voice
   - Tap any Arabic example (verb forms, chips, word parts, table cells, rule boxes) to hear it. */
(function(){
  var NO=!("speechSynthesis" in window);
  var STOPB=null;
  var S=NO?{getVoices:function(){return[]},cancel:function(){},speak:function(){}}:window.speechSynthesis,AR=[],EN=[],ar=null,en=null,rate=0.8;
  var PREF=["Hamed","Zariyah","Shakir","Salma","Fahed","Moaz","Amina","Hoda","Naayf","Majed","Maged","Tarik","Laila","Mariam","Google العربية"];
  try{rate=parseFloat(localStorage.getItem("arRate"))||0.9}catch(e){}
  function score(v){var n=v.name+" "+(v.voiceURI||""),s=0;if(/premium/i.test(n))s+=30;else if(/enhanced|natural|online|neural/i.test(n))s+=20;if(/compact/i.test(n))s-=10;PREF.forEach(function(p,i){if(n.indexOf(p)>=0)s+=20-i/2});if(/SA|KW|AE|EG/.test(v.lang))s+=2;return s}
  function load(){
    var all=S.getVoices();
    AR=all.filter(function(v){return /^ar/i.test(v.lang)}).sort(function(a,b){return score(b)-score(a)});
    EN=all.filter(function(v){return /^en/i.test(v.lang)}).sort(function(a,b){return score(b)-score(a)});
    var saved;try{saved=localStorage.getItem("arVoice")}catch(e){}
    ar=AR.filter(function(v){return (v.voiceURI||v.name)===saved})[0]||AR[0]||null;
    en=EN.filter(function(v){return /GB|US/.test(v.lang)})[0]||EN[0]||null;
    paint();
  }
  if(!NO)S.onvoiceschanged=load;load();setTimeout(load,800);
  function utt(t,lang){if(NO)return {};var u=new SpeechSynthesisUtterance(t);var v=lang==="ar"?ar:en;if(v){u.voice=v;u.lang=v.lang}else u.lang=lang==="ar"?"ar-SA":"en-GB";var r=(window.STATS&&STATS.calm())?Math.min(rate,0.62):rate;u.rate=lang==="ar"?r:Math.min(1,r+0.15);return u}
  window.arSay=function(t){try{S.cancel();S.speak(utt(t,"ar"))}catch(e){}};
  function split(t){var out=[],re=/([؀-ۿﷺ][؀-ۿﷺ\s،؛؟«»\-–—:0-9٠-٩]*)|([^؀-ۿﷺ]+)/g,m;
    while((m=re.exec(t))){var s=(m[0]||"").replace(/[→←·•|=+]/g," ").trim();if(!s||!/[\w؀-ۿ]/.test(s))continue;out.push([m[1]?"ar":"en",s])}return out}
  window.sayMixed=function(x,done){
    var t=typeof x==="string"?x:x.innerText;S.cancel();var parts=split(t);
    parts.forEach(function(p,i){var u=utt(p[1],p[0]);if(i===parts.length-1&&done)u.onend=done;S.speak(u)});
  };
  window.stopSay=function(){RW=null;S.cancel();hideStop()};
  /* floating Stop button while Rio is talking */
  function showStop(){if(NO)return;if(!STOPB){STOPB=document.createElement("button");STOPB.type="button";STOPB.className="stopb";STOPB.textContent="⏹ Stop";STOPB.onclick=function(e){e.stopPropagation();window.stopSay()};document.body.appendChild(STOPB)}
    STOPB.hidden=false;clearInterval(showStop.t);showStop.t=setInterval(function(){if(!S.speaking&&!S.pending&&!RW)hideStop()},400)}
  function hideStop(){if(STOPB)STOPB.hidden=true;clearInterval(showStop.t)}
  var _speak=S.speak.bind(S);S.speak=function(u){_speak(u);showStop()};
  document.addEventListener("click",function(e){if(e.target.closest(".tabs button,.x,#lx,.hx-back,[data-close],a"))window.stopSay()},true);
  document.addEventListener("visibilitychange",function(){if(document.hidden)window.stopSay()});
  addEventListener("pagehide",function(){window.stopSay()});
  /* Read with me: says a text in small chunks with a pause after each, so he can repeat */
  var RW=null;
  window.readWithMe=function(text,onChunk){
    S.cancel();var parts=String(text).split(/[.،؟!:؛«»]+/).map(function(x){return x.trim()}).filter(function(x){return /[\u0600-\u06FF]/.test(x)});
    var id={};RW=id;var i=0;
    (function next(){if(RW!==id||i>=parts.length){if(onChunk&&RW===id)onChunk(-1);if(RW===id)RW=null;return}
      if(onChunk)onChunk(i,parts[i]);var u=utt(parts[i],"ar");u.onend=function(){setTimeout(next,2600)};i++;S.speak(u)})();
  };

  /* tap any Arabic example to hear it */
  var SEL=".forms div,.chip,.pt,.tbl td,.sign .ex,.rule .big-ar,.rule p.ar,.ans,.kind b,.fam,.sfx .eq,td.ar,.ar.big-ar";
  document.addEventListener("click",function(e){
    if(e.target.closest("button,a,summary,input,textarea,.tile,.story b,.story .g,.story i.pr,label"))return;
    var el=e.target.closest(SEL);if(!el)return;
    var t=(el.innerText||"").replace(/[^؀-ۿ\s،.؟!]/g," ").replace(/\s+/g," ").trim();
    if(t){window.arSay(t);el.classList.add("saying");setTimeout(function(){el.classList.remove("saying")},700)}
  });
  var st=document.createElement("style");
  st.textContent=".forms div,.chip,.pt,.tbl td,.sign .ex,.rule .big-ar,.ans,.kind b,.fam{cursor:pointer}.forms div::after,.pt::after{content:'🔊';display:block;font-size:12px;opacity:.55;line-height:1}.saying{outline:3px solid #2f7fd6!important;outline-offset:2px;border-radius:8px}"+
  ".stopb{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:80;border:0;border-radius:30px;background:#e8553f;color:#fff;font:800 18px Nunito,system-ui,sans-serif;min-height:50px;padding:0 26px;box-shadow:0 6px 20px rgba(0,0,0,.35);cursor:pointer}.stopb[hidden]{display:none}"+
  ".vbtn{direction:ltr;position:absolute;top:14px;left:max(4vw,14px);background:rgba(255,255,255,.16);color:#fff;border:0;border-radius:12px;min-height:40px;padding:0 12px;font:700 15px Nunito,system-ui,sans-serif;cursor:pointer;z-index:6}"+
  ".vpan{position:fixed;inset:auto 0 0 0;z-index:60;background:#fbf3e2;color:#1d2a2b;border-top:4px solid #2f7fd6;border-radius:20px 20px 0 0;padding:18px max(5vw,18px) 22px;box-shadow:0 -10px 30px rgba(0,0,0,.3);font:16px/1.5 Nunito,system-ui,sans-serif;direction:ltr;max-height:80vh;overflow:auto}"+
  ".vpan h3{margin:0 0 8px;font-size:20px}.vpan select,.vpan input{font:inherit;width:100%;min-height:44px;margin:4px 0 10px}.vpan .row{display:flex;gap:8px;flex-wrap:wrap}.vpan button{font:700 16px Nunito,sans-serif;min-height:44px;border:0;border-radius:12px;padding:0 16px;cursor:pointer;background:#0b5d63;color:#fff}.vpan .alt{background:#e6d6b3;color:#1d2a2b}.vpan .warn{background:#fff1c2;border-radius:12px;padding:10px 12px;margin:8px 0}.vpan ol{margin:4px 0;padding-left:20px}";
  document.head.appendChild(st);
  var btn,pan;
  function paint(){if(btn)btn.textContent=ar?"🔊 Voice":"🔊 Voice ⚠";}
  function help(){return '<div class="warn"><b>'+(ar?"Want a more natural voice?":"No Arabic voice found on this device — words are read with an English accent.")+'</b><ol>'+
    '<li><b>Windows PC:</b> open the app in <b>Microsoft Edge</b> — it has natural Arabic voices (Hamed, Zariyah). Or: Settings → Time &amp; language → Speech → Add voices → <b>Arabic (Saudi Arabia)</b>.</li>'+
    '<li><b>iPad:</b> Settings → Accessibility → Spoken Content → Voices → <b>Arabic</b> → download <b>Majed (Enhanced)</b>. Then reopen the app.</li></ol></div>'}
  function openPan(){
    if(pan){pan.remove();pan=null;return}
    pan=document.createElement("div");pan.className="vpan";
    pan.innerHTML='<h3>Arabic voice</h3>'+(AR.length?'<label>Voice<select id="vsel">'+AR.map(function(v){return '<option value="'+(v.voiceURI||v.name).replace(/["<>&]/g,"")+'"'+(ar&&v===ar?" selected":"")+'>'+v.name.replace(/[<>&]/g,"")+(/premium/i.test(v.voiceURI||"")?" — Premium ⭐":/enhanced/i.test(v.voiceURI||"")?" — Enhanced":/compact/i.test(v.voiceURI||"")?" — basic":"")+'</option>'}).join("")+'</select></label>':"")+
      '<label>Speed <input id="vrate" type="range" min="0.5" max="1.1" step="0.05" value="'+rate+'"></label>'+help()+
      '<div class="row"><button id="vtest">Test: أهلًا وسهلًا يا بطل</button><button class="alt" id="vclose">Close</button></div>';
    document.body.appendChild(pan);
    var sel=pan.querySelector("#vsel");if(sel)sel.onchange=function(){ar=AR.filter(function(v){return (v.voiceURI||v.name)===sel.value})[0]||ar;try{localStorage.setItem("arVoice",ar.voiceURI||ar.name)}catch(e){};window.arSay("مرحبًا")};
    pan.querySelector("#vrate").oninput=function(e){rate=parseFloat(e.target.value);try{localStorage.setItem("arRate",rate)}catch(x){}};
    pan.querySelector("#vtest").onclick=function(){window.arSay("أهلًا وسهلًا يا بطل")};
    pan.querySelector("#vclose").onclick=openPan;
  }
  function mount(){var h=document.querySelector("header");if(!h||btn)return;h.style.position="relative";btn=document.createElement("button");btn.className="vbtn";btn.type="button";btn.onclick=openPan;h.appendChild(btn);paint()}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(mount,0)});else setTimeout(mount,0);
  new MutationObserver(function(){if(!btn||!document.body.contains(btn)){btn=null;mount()}}).observe(document.documentElement,{childList:true,subtree:false});
  window.addEventListener("load",mount);
})();
