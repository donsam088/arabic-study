/* Help assistant ("Rio explains") — shared by all lessons.
   HELP.mount(el, items, key)  → exam trainer: one question at a time, 4 levels
      1 Understand (Explain card)  2 Choose  3 Fill the gap  4 Write it (key-word check, like a teacher)
   HELP.explain(arText)        → Explain HTML for any Arabic question (used by Duolingo "Explain" button)
   HELP.meaning(arText)        → English meaning of a known answer, or ""
   item = {tag,q,a,qen,aen,keys:[...],src?,srcen?} */
(function(){
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var N=function(t){return String(t||"").replace(/[ً-ْـٰ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[.،؟!:«»()\-–—]/g," ").replace(/\s+/g," ").trim()};
var shuf=function(a){return a.map(function(v){return[Math.random(),v]}).sort(function(p,q){return p[0]-q[0]}).map(function(p){return p[1]})};
var say=function(t){if(window.arSay)window.arSay(t)};

/* ---- question-word decoder ---- */
var QW=[
 ["لماذا","Why?","Give a REASON. Start with لكي… or لأنّ… or لـ…"],
 ["كيف","How?","Describe the WAY it happens."],
 ["عدد","List them (count them).","Write each item, separated by ، — usually 2 or 3 items."],
 ["اذكر","Mention / list.","Write the items from the text, separated by ،"],
 ["دلل","Give proof.","Write ACTIONS or sentences from the text that show it."],
 ["ضع عنوانا","Give a title.","Just 2–4 words. Not a full sentence."],
 ["اكمل","Complete.","Write only the missing part of the sentence."],
 ["وضح معني","Explain the meaning.","Give a word with the SAME meaning (synonym)."],
 ["الام","To what?","Say WHAT he calls us to."],
 ["ما الغرض","What is the purpose?","Start with: الدعوة إلى…"],
 ["ما المرجع","What do we go back to?","One word or a short phrase."],
 ["ضد","Opposite.","One word with the OPPOSITE meaning."],
 ["جمع","Plural.","The word for MANY."],
 ["مفرد","Singular.","The word for ONE."],
 ["مرادف","Synonym.","A word with the SAME meaning."],
 ["ميز","Tell apart.","Write تعبير حقيقي (real) or تعبير خيالي (imaginary)."],
 ["حدد","Identify.","Name each part."],
 ["اركان التشبيه","Parts of the simile.","المشبّه — المشبّه به — أداة التشبيه"],
 ["رتب","Put in order.","Noun sentence → start with the noun. Verb sentence → start with the verb."],
 ["صنف","Sort.","Put each word under اسم / فعل / حرف."],
 ["اجعل","Make it…","Write your OWN short sentence."],
 ["عبر","Express.","Write a sentence about the picture."],
 ["ضع خطا","Underline.","One line under the 1st part, two lines under the 2nd."],
 ["متي","When?","Give a TIME."],
 ["اين","Where?","Give a PLACE."],
 ["من ","Who?","Give a PERSON."],
 ["ما ","What?","A short answer from the text."]
];
function decode(q){var w=N(q).split(" ");for(var i=0;i<QW.length;i++){var p=N(QW[i][0]).split(" ");for(var k=0;k+p.length<=w.length;k++){var ok=true;for(var j=0;j<p.length;j++)if(w[k+j]!==p[j]){ok=false;break}if(ok)return QW[i]}}return null}
function decoderCard(){return '<details class="hx-dec"><summary>❓ Question-word decoder — what is the question asking?</summary><table>'+QW.slice(0,22).map(function(r){return '<tr><td class="ar">'+esc(r[0])+'</td><td><b>'+esc(r[1])+'</b><br><small>'+esc(r[2])+'</small></td></tr>'}).join("")+'</table></details>'}

/* ---- registry for lookups ---- */
var REG=[];
function find(ar){var n=N(ar);if(!n)return null;for(var i=0;i<REG.length;i++){var q=N(REG[i].q);if(q&&(q===n||q.indexOf(n)>=0||n.indexOf(q)>=0))return REG[i]}return null}
function meaning(ar){var n=N(ar);for(var i=0;i<REG.length;i++)if(N(REG[i].a)===n)return REG[i].aen;return ""}

function explainHTML(it,qText,noKeys){
  var q=it?it.q:qText,d=decode(q),h='<div class="hx-card">';
  h+='<div class="hx-row"><span class="hx-ic">🇬🇧</span><div><b>In English</b><br>'+(it&&it.qen?esc(it.qen):'<i>Read it slowly — tap the 🔊 to hear it.</i>')+'</div></div>';
  if(d)h+='<div class="hx-row"><span class="hx-ic">❓</span><div><b>Question word: <span class="ar">'+esc(d[0])+'</span> = '+esc(d[1])+'</b><br>'+esc(d[2])+'</div></div>';
  if(it&&it.src)h+='<div class="hx-row"><span class="hx-ic">📖</span><div><b>Find it in the text</b><div class="hx-src ar">'+esc(it.src)+'</div>'+(it.srcen?'<small>'+esc(it.srcen)+'</small>':'')+'</div></div>';
  if(!noKeys&&it&&it.keys&&it.keys.length)h+='<div class="hx-row"><span class="hx-ic">🔑</span><div><b>Key words your answer needs</b><div class="hx-keys">'+it.keys.map(function(k){return '<span class="hx-key ar" data-say="'+esc(k)+'">'+esc(k)+'</span>'}).join("")+'</div></div></div>';
  return h+'</div>';
}

/* ---- trainer ---- */
var LEV=["Understand","Choose","Fill the gap","Write it"];
function mount(el,items,key){
  items.forEach(function(it){REG.push(it)});
  var P={};try{P=JSON.parse(localStorage.getItem(key)||"{}")}catch(e){}
  var save=function(){try{localStorage.setItem(key,JSON.stringify(P))}catch(e){}};
  var cur=-1,lv=0,st={};
  function lvl(i){return P[i]||0}
  function list(){
    var done=items.filter(function(_,i){return lvl(i)>=4}).length;
    el.innerHTML='<div class="hx-top"><div class="hx-rio">🦜</div><div><b>Exam trainer</b> — the exam asks you to <b>write</b> answers. For each question: understand it → choose → fill the gap → write it.<div class="hx-prog"><i style="width:'+Math.round(done/items.length*100)+'%"></i></div><small>'+done+' of '+items.length+' questions mastered ✓</small></div></div>'+decoderCard()+
    items.map(function(it,i){var L=lvl(i);return '<button class="hx-q" data-i="'+i+'"><span class="hx-dots">'+[1,2,3,4].map(function(k){return '<i class="'+(L>=k?"on":"")+'"></i>'}).join("")+'</span>'+(it.tag?'<span class="hx-tag">'+esc(it.tag)+'</span>':'')+'<span class="ar hx-qt">'+esc(it.q)+'</span>'+(L>=4?'<span class="hx-ok">✓</span>':'')+'</button>'}).join("");
  }
  function open(i){cur=i;lv=Math.min(lvl(i),3);st={};one()}
  function bar(){return '<div class="hx-steps">'+LEV.map(function(n,k){return '<span class="'+(k<lv?"done":k===lv?"cur":"")+'">'+(k<lv?"✓ ":"")+n+'</span>'}).join("")+'</div>'}
  function head(it){return '<button class="hx-back">← All questions</button>'+bar()+'<div class="hx-qbig ar">'+esc(it.q)+' <button class="hx-say" data-say="'+esc(it.q)+'">🔊</button></div>'}
  function up(){if(lvl(cur)<lv+1){P[cur]=lv+1;save()}lv++;st={};one()}
  function others(it){return shuf(items.filter(function(x){return x!==it&&x.a!==it.a}))}
  function one(){
    var it=items[cur],h=head(it);
    if(lv===0){h+=explainHTML(it)+'<div class="hx-act"><button class="hx-btn" data-act="up">I understand → next</button></div>'}
    else if(lv===1){
      if(!st.o){var os=others(it);var same=os.filter(function(x){return x.tag===it.tag});st.o=shuf([it].concat((same.length>=2?same:os).slice(0,2)))}
      h+='<p class="hx-p">Which is the right answer? <small>(Stuck? tap 💡)</small> <button class="hx-mini" data-act="exp">💡 Explain</button></p><div class="hx-exp"></div><div class="hx-opts">'+st.o.map(function(x){return '<button class="hx-opt ar" data-a="'+esc(x.a)+'">'+esc(x.a)+'</button>'}).join("")+'</div><div class="hx-fb"></div>';
    }
    else if(lv===2){
      if(!st.k){var keys=(it.keys||[]).filter(function(k){return N(it.a).indexOf(N(k))>=0});st.k=keys.length?keys[Math.floor(Math.random()*keys.length)]:null;
        var pool=[];others(it).forEach(function(x){(x.keys||[]).forEach(function(k){if(N(k)!==N(st.k))pool.push(k)})});st.o=shuf([st.k].concat(shuf(pool).slice(0,2)))}
      if(!st.k){up();return}
      var gap=it.a.replace(new RegExp(st.k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")),"_____");
      if(gap===it.a){gap=it.a.split(" ").map(function(w){return N(w).indexOf(N(st.k))>=0?"_____":w}).join(" ")}
      h+='<p class="hx-p">Fill the missing word:</p><div class="hx-gap ar">'+esc(gap)+'</div><div class="hx-opts">'+st.o.map(function(x){return '<button class="hx-opt ar" data-g="'+esc(x)+'">'+esc(x)+'</button>'}).join("")+'</div><div class="hx-fb"></div>';
    }
    else if(lv===3){
      h+='<p class="hx-p">Now write the full answer — <b>on paper</b> or type it here. Then press <b>Check</b>.</p><textarea class="hx-ta" placeholder="اكتب إجابتك هنا…">'+esc(st.t||"")+'</textarea><div class="hx-act"><button class="hx-btn" data-act="check">Check</button><button class="hx-btn alt" data-act="paper">I wrote it on paper</button></div><div class="hx-res"></div>';
    }
    else{
      h+='<div class="hx-win">🎉 <b>Mastered!</b><br>You can understand, choose, fill and write this answer.</div><div class="hx-act"><button class="hx-btn" data-act="next">Next question →</button><button class="hx-btn alt" data-act="again">Practise again</button></div>';
    }
    el.innerHTML='<div class="hx-one">'+h+'</div>';
    el.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function result(typed){
    var it=items[cur],t=N(typed||""),keys=it.keys||[];
    var hit=keys.map(function(k){return typed!=null&&t.indexOf(N(k))>=0});
    var box=el.querySelector(".hx-res");
    box.innerHTML='<div class="hx-model"><b>Model answer</b> <button class="hx-say" data-say="'+esc(it.a)+'">🔊</button><div class="ar hx-a">'+esc(it.a)+'</div><small>'+esc(it.aen||"")+'</small></div>'+
      '<p class="hx-p">'+(typed!=null?'Key words in your answer:':'Tick the key words you wrote:')+'</p><div class="hx-keys">'+keys.map(function(k,i){return '<button class="hx-key ar '+(hit[i]?"on":"")+'" data-k="'+i+'">'+(hit[i]?"✓ ":"")+esc(k)+'</button>'}).join("")+'</div>'+
      '<div class="hx-act"><button class="hx-btn" data-act="mark">'+(hit.every(Boolean)&&keys.length?'All key words ✓ — mark as mastered':'Mark as mastered')+'</button><button class="hx-btn alt" data-act="retry">Try again</button></div>';
  }
  el.addEventListener("click",function(e){
    var b=e.target.closest("button,[data-say]");if(!b)return;
    if(b.dataset.say){say(b.dataset.say);return}
    if(b.classList.contains("hx-q")){open(+b.dataset.i);return}
    if(b.classList.contains("hx-back")){cur=-1;list();return}
    var it=items[cur],act=b.dataset.act;
    if(act==="up")return up();
    if(act==="exp"){var x=el.querySelector(".hx-exp");x.innerHTML=x.innerHTML?"":explainHTML(it,null,true);return}
    if(b.dataset.a!==undefined){
      var ok=b.dataset.a===it.a,fb=el.querySelector(".hx-fb");if(window.STATS)STATS.ans(key,it.q,ok);
      if(ok){b.classList.add("right");fb.innerHTML='<div class="hx-good">✓ Right! <span class="ar">'+esc(it.a)+'</span><br><small>'+esc(it.aen||"")+'</small></div>';setTimeout(up,1400)}
      else{b.classList.add("wrong");var m=meaning(b.dataset.a);fb.innerHTML='<div class="hx-bad">Not this one. '+(m?'This answer means: <b>'+esc(m)+'</b> — it answers a different question.':'')+' Try again, or tap 💡 Explain.</div>'}
      return}
    if(b.dataset.g!==undefined){
      var fb2=el.querySelector(".hx-fb");
      if(b.dataset.g===st.k){b.classList.add("right");fb2.innerHTML='<div class="hx-good">✓ Yes! <span class="ar">'+esc(it.a)+'</span></div>';say(it.a);setTimeout(up,1500)}
      else{b.classList.add("wrong");fb2.innerHTML='<div class="hx-bad">Not quite — read the sentence again. Which word makes sense?</div>'}
      return}
    if(act==="check"){var ta=el.querySelector(".hx-ta");st.t=ta.value;if(!ta.value.trim()){ta.focus();return}result(ta.value);return}
    if(act==="paper"){result(null);return}
    if(b.dataset.k!==undefined){b.classList.toggle("on");return}
    if(act==="mark"){P[cur]=4;save();lv=4;one();return}
    if(act==="retry"){st={};one();return}
    if(act==="next"){var nx=items.findIndex(function(_,i){return i>cur&&lvl(i)<4});if(nx<0)nx=items.findIndex(function(_,i){return lvl(i)<4});if(nx<0){cur=-1;list()}else open(nx);return}
    if(act==="again"){lv=0;st={};one();return}
  });
  list();
}

function explainFor(ar){var it=find(ar);return explainHTML(it,ar,true)}

var css=document.createElement("style");
css.textContent=[
".hx-top{display:flex;gap:12px;align-items:flex-start;background:var(--paper);border-radius:18px;padding:14px 16px;margin-bottom:10px;direction:ltr;font-family:Nunito,system-ui,sans-serif}",
".hx-rio{font-size:40px;line-height:1}.hx-prog{height:10px;border-radius:8px;background:var(--line);overflow:hidden;margin:8px 0 2px}.hx-prog i{display:block;height:100%;background:var(--ok,#1f9d6b)}",
".hx-dec{background:var(--paper);border-radius:16px;padding:10px 14px;margin-bottom:10px;direction:ltr;font-family:Nunito,system-ui,sans-serif}.hx-dec summary{cursor:pointer;font-weight:800;min-height:40px;display:flex;align-items:center}",
".hx-dec table{width:100%;border-collapse:collapse;margin-top:6px}.hx-dec td{padding:6px;border-bottom:1px solid var(--line);vertical-align:top}.hx-dec td.ar{font-size:22px;font-weight:800;white-space:nowrap;text-align:right;width:110px}",
".hx-q{display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:var(--paper);color:var(--ink);border:0;border-radius:16px;padding:12px 14px;margin-bottom:8px;cursor:pointer;min-height:56px;box-shadow:0 4px 0 rgba(0,0,0,.12);direction:rtl}",
".hx-qt{flex:1;font-size:19px;font-weight:700}.hx-tag{font:700 12px Nunito,sans-serif;background:var(--acc,#e8553f);color:#fff;border-radius:8px;padding:0 8px;white-space:nowrap}",
".hx-dots{display:flex;gap:4px;direction:ltr}.hx-dots i{width:10px;height:10px;border-radius:50%;background:var(--line)}.hx-dots i.on{background:var(--ok,#1f9d6b)}.hx-ok{color:var(--ok,#1f9d6b);font-weight:800;font-size:22px}",
".hx-one{background:var(--paper);border-radius:20px;padding:16px;direction:ltr;font-family:Nunito,system-ui,sans-serif}",
".hx-back{background:none;border:0;color:var(--soft);font:700 15px Nunito,sans-serif;cursor:pointer;min-height:40px;padding:0}",
".hx-steps{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px}.hx-steps span{border-radius:20px;padding:2px 12px;font-size:14px;font-weight:800;background:var(--line);color:var(--soft)}.hx-steps span.cur{background:#2f7fd6;color:#fff}.hx-steps span.done{background:var(--ok,#1f9d6b);color:#fff}",
".hx-qbig{font:800 clamp(22px,5vw,30px)/1.6 'Baloo Bhaijaan 2',sans-serif;direction:rtl;text-align:right;margin:4px 0 12px}",
".hx-say,.hx-mini{border:0;border-radius:10px;background:#2f7fd6;color:#fff;font:700 15px Nunito,sans-serif;min-height:36px;padding:0 10px;cursor:pointer;vertical-align:middle}.hx-mini{background:#f5a524}",
".hx-card{display:grid;gap:8px;margin:8px 0;direction:ltr;text-align:left;font-family:Nunito,system-ui,sans-serif}.hx-card .ar{direction:rtl;unicode-bidi:isolate}.hx-card .hx-src,.hx-card .hx-keys{direction:rtl;text-align:right}.hx-row{display:flex;gap:10px;background:light-dark(#fff,#0b4448);border-radius:14px;padding:10px 12px;border:2px solid var(--line)}.hx-ic{font-size:24px;line-height:1.2}",
".hx-src{background:light-dark(#fff7d6,#3d3410);border-radius:10px;padding:6px 10px;margin:4px 0;font:700 19px/1.8 'Baloo Bhaijaan 2',sans-serif;direction:rtl;text-align:right}",
".hx-keys{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0;direction:rtl}.hx-key{border:2px solid var(--line);background:light-dark(#fff,#0b4448);color:var(--ink);border-radius:12px;padding:2px 12px;font:800 19px 'Baloo Bhaijaan 2',sans-serif;cursor:pointer;min-height:40px}.hx-key.on{background:var(--ok,#1f9d6b);border-color:var(--ok,#1f9d6b);color:#fff}",
".hx-act{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}.hx-btn{border:0;border-radius:14px;background:#0b5d63;color:#fff;font:800 17px Nunito,sans-serif;min-height:48px;padding:0 18px;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.2)}.hx-btn.alt{background:transparent;color:var(--ink);border:2px solid var(--line);box-shadow:none}",
".hx-p{margin:8px 0;font-weight:700}.hx-opts{display:grid;gap:8px}.hx-opt{border:2px solid var(--line);background:light-dark(#fff,#0b4448);color:var(--ink);border-radius:14px;font:700 19px/1.6 'Baloo Bhaijaan 2',sans-serif;padding:8px 12px;cursor:pointer;text-align:right;direction:rtl;box-shadow:0 4px 0 var(--line)}",
".hx-opt.right{background:var(--ok,#1f9d6b);color:#fff;border-color:var(--ok,#1f9d6b)}.hx-opt.wrong{background:#fde2dc;border-color:var(--acc,#e8553f);color:#7a1d0d}",
".hx-good{background:light-dark(#d7f5e3,#123f2c);color:var(--ink);border-radius:12px;padding:8px 12px;margin-top:8px;font-weight:700}.hx-bad{background:light-dark(#ffe0da,#4a1d16);border-radius:12px;padding:8px 12px;margin-top:8px}",
".hx-gap{font:800 24px/1.8 'Baloo Bhaijaan 2',sans-serif;direction:rtl;text-align:right;background:light-dark(#fff7d6,#3d3410);border-radius:12px;padding:8px 12px;margin-bottom:10px}",
".hx-ta{width:100%;min-height:110px;font:20px/1.8 'Baloo Bhaijaan 2',sans-serif;direction:rtl;border:2px solid var(--line);border-radius:14px;padding:10px;background:light-dark(#fff,#0b4448);color:var(--ink)}",
".hx-model{background:light-dark(#eef6ff,#0d3a4a);border-radius:14px;padding:10px 12px;margin-top:12px}.hx-a{font:800 22px/1.7 'Baloo Bhaijaan 2',sans-serif;direction:rtl;text-align:right}",
".hx-win{background:light-dark(#d7f5e3,#123f2c);border-radius:16px;padding:16px;text-align:center;font-size:18px}",
".hbtn{border:0;border-radius:12px;background:#f5a524;color:#1d2a2b;font:800 15px Nunito,sans-serif;min-height:38px;padding:0 12px;cursor:pointer;margin-left:8px}.hbox{margin:0 0 12px}"
].join("");
document.head.appendChild(css);

window.HELP={has:function(ar){return !!(find(ar)||decode(ar))},mount:mount,explain:explainFor,meaning:meaning,decode:decode,register:function(a){a.forEach(function(x){REG.push(x)})}};
})();
