/* "Say it" speaking practice. SPEAK.mount(el, word, done(ok))
   Uses the device's speech recognition (Arabic) when available; otherwise Listen → say it → "I said it". */
(function(){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  var N=function(t){return String(t||"").replace(/[ً-ْـٰ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[^ء-ي]/g,"")};
  function lev(a,b){var m=a.length,n=b.length,d=[];for(var i=0;i<=m;i++){d[i]=[i]}for(var j=1;j<=n;j++)d[0][j]=j;
    for(i=1;i<=m;i++)for(j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
  function close(heard,word){var a=N(heard),b=N(word);if(!a||!b)return false;if(a.indexOf(b)>=0||b.indexOf(a)>=0&&a.length>=b.length*0.7)return true;return 1-lev(a,b)/Math.max(a.length,b.length)>=0.6}
  var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
  function mount(el,word,done){
    el.innerHTML='<div class="spk-box"><button class="spk-l" type="button">🔊 Listen first</button><button class="spk-mic" type="button">🎤 '+(SR?"Tap and say it":"Say it out loud")+'</button><div class="spk-msg">'+(SR?"Listen, then tap the microphone and say the word.":"Listen, say it out loud 2 times, then tap “I said it”.")+'</div>'+(SR?'':'<button class="spk-ok" type="button">✓ I said it</button>')+'</div>';
    var msg=el.querySelector(".spk-msg"),mic=el.querySelector(".spk-mic"),tries=0;
    el.querySelector(".spk-l").onclick=function(){if(window.arSay)arSay(word)};
    var ok=el.querySelector(".spk-ok");if(ok)ok.onclick=function(){msg.textContent="Great job! ✓";done(true)};
    if(!SR){mic.onclick=function(){if(window.arSay)arSay(word);msg.textContent="Now you say it… then tap “I said it”."};return}
    mic.onclick=function(){
      var r;try{r=new SR()}catch(e){fallback();return}
      r.lang="ar-SA";r.interimResults=false;r.maxAlternatives=5;
      mic.classList.add("on");msg.textContent="Listening… say: "+word;
      r.onresult=function(e){mic.classList.remove("on");var alts=[];for(var i=0;i<e.results[0].length;i++)alts.push(e.results[0][i].transcript);
        if(alts.some(function(a){return close(a,word)})){msg.innerHTML="Excellent! ✓ I heard: <b>"+esc(alts[0])+"</b>";done(true)}
        else{tries++;msg.innerHTML="I heard: <b>"+esc(alts[0]||"…")+"</b> — listen again and try once more."+(tries>=2?' <button class="spk-ok" type="button">✓ I said it</button>':"");var b=el.querySelector(".spk-msg .spk-ok");if(b)b.onclick=function(){msg.textContent="Good effort ✓";done(true)}}};
      r.onerror=function(){mic.classList.remove("on");fallback()};
      r.onend=function(){mic.classList.remove("on")};
      try{r.start()}catch(e){fallback()}
    };
    function fallback(){msg.innerHTML='The microphone isn’t available here. Say it out loud, then tap: <button class="spk-ok" type="button">✓ I said it</button>';var b=msg.querySelector(".spk-ok");b.onclick=function(){msg.textContent="Great job! ✓";done(true)}}
  }
  var css=document.createElement("style");
  css.textContent=".spk-box{display:grid;gap:10px;justify-items:start;direction:ltr;font-family:Nunito,system-ui,sans-serif}.spk-box button{border:0;border-radius:16px;font:800 18px Nunito,sans-serif;min-height:52px;padding:0 20px;cursor:pointer;color:#fff;background:#2f7fd6;box-shadow:0 5px 0 #1d5aa0}"+
  ".spk-box .spk-mic{background:#e8553f;box-shadow:0 5px 0 #a8321f;font-size:20px;min-height:64px}.spk-box .spk-mic.on{animation:spkp 1s infinite}@keyframes spkp{50%{transform:scale(1.06)}}"+
  ".spk-box .spk-ok{background:#1f9d6b;box-shadow:0 5px 0 #13704b}.spk-msg{font-weight:700;font-size:17px}.spk-msg .spk-ok{min-height:40px;font-size:15px;margin-left:6px}";
  document.head.appendChild(css);
  window.SPEAK={mount:mount,available:!!SR};
})();
