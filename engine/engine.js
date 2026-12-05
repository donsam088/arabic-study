/* Shared lesson engine. Each lesson page defines `const L = {...}` then loads this file.
   L = { id, ar, en, learn:[{h,body}], qa:[{tag,q,a,n}], sets:[{name,en,items:[...] }], writing?:{...} }
   Practice items: {k:"mc",p,big,opts,ans,why} or {k:"build",p,big,ans,extra,why}. */
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuf=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
const say=t=>{if(window.arSay)return window.arSay(t);try{const u=new SpeechSynthesisUtterance(t);u.lang="ar-SA";u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
const KEY="rev:"+L.id;
let P={xp:0,best:0,sets:{}};
try{P=Object.assign(P,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
const saveP=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
const BIRD='<svg class="bird" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="114" rx="30" ry="5" fill="rgba(0,0,0,.18)"/><path d="M78 92 L104 112 L92 90Z" fill="#2f7fd6"/><ellipse cx="60" cy="78" rx="30" ry="32" fill="#43b05c"/><ellipse cx="72" cy="82" rx="16" ry="22" fill="#2f8f47"/><circle cx="56" cy="42" r="24" fill="#ff7a3d"/><circle cx="48" cy="38" r="8" fill="#fff"/><circle cx="46" cy="38" r="4.5" fill="#1d2a2b"/><circle cx="45" cy="36.5" r="1.5" fill="#fff"/><path d="M34 44 Q24 50 34 56 Q40 52 38 46Z" fill="#e83f2f"/></svg>';

/* ---------- page shell ---------- */
const tabs=[];if(L.learn&&L.learn.length)tabs.push(["learn","Learn"]);tabs.push(["qa","Questions"],["duo","Duolingo"]);
const calm=()=>window.STATS&&STATS.calm();
if(L.writing)tabs.push(["write","Write"]);
document.body.innerHTML=`<div class="wrap">
<header><a href="../../index.html" class="en">← All lessons</a><h1>${esc(L.ar)}</h1><p class="sub en">${esc(L.en)}</p></header>
<nav class="tabs" role="tablist">${tabs.map(([k,t],i)=>`<button role="tab" data-v="${k}" aria-selected="${i===0}"><span class="en">${t}</span></button>`).join("")}</nav>
<section id="v-learn" ${L.learn&&L.learn.length?"":"hidden"}><div class="tipb"><span class="ic">🔊</span><span><b>Listen first, then check</b>Go one step at a time: press Listen, read along, then Check yourself. Tap any Arabic word to hear it.</span></div>
<div class="coach" id="coach"></div>
${L.learn.map((c,k)=>`<div class="paper lstep" data-k="${k}"><h2 class="en">${c.h}</h2>${c.body}${c.tip?`<div class="tipb" style="margin:12px 0 0"><span class="ic">💡</span><span>${c.tip}</span></div>`:""}</div>`).join("")}
<div class="paper en" id="ldone" style="text-align:center"><b>All steps done?</b> Go to <b>Questions</b>, then <b>Duolingo</b>.</div></section>
<section id="v-qa" ${L.learn&&L.learn.length?"hidden":""}><div class="tipb"><span class="ic">👨‍🏫</span><span><b>Be the teacher</b>Say each answer out loud — explain it to Mum or Dad in English, then in Arabic.</span></div>
<div id="hx"></div></section>
<section id="v-duo" hidden><div class="tipb"><span class="ic">⏱️</span><span><b>Little and often</b>One or two sets a day beats many in one night. Read the answer out loud each time.</span></div>
 <div class="stats"><span class="stat">⚡ <span id="sxp">0</span> XP</span><span class="stat">🏆 Best <span id="sbest">0</span>%</span></div>
 <div class="hello">${BIRD}<div class="bub en">Pick a practice set. Each one is about 12 questions.</div></div>
 <div class="sets" id="sets"></div>
</section>
${L.writing?`<section id="v-write" hidden></section>`:""}
</div>
<div class="lesson" id="lesson" hidden>
 <div class="ltop"><button class="x" id="lx" aria-label="Close">✕</button><div class="bar"><i id="lbar"></i></div><span class="hearts" id="lh">❤ 5</span></div>
 <div class="lbody" id="lbody"></div>
 <div class="lbot" id="lbot"><div class="in"><div class="fb" id="fb"></div><button class="chk en" id="chk" disabled>Check</button></div></div>
</div>`;

document.querySelectorAll(".tabs button").forEach(t=>t.onclick=()=>{
  document.querySelectorAll(".tabs button").forEach(x=>x.setAttribute("aria-selected",x===t));
  tabs.forEach(([k])=>{const s=document.getElementById("v-"+k);if(s)s.hidden=k!==t.dataset.v});
  window.scrollTo(0,0);
});
document.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b&&!b.closest(".lesson"))say(b.dataset.say)});

/* ---------- Duolingo practice ---------- */
const allItems=L.sets.flatMap(s=>s.items);
const renderSets=()=>{
  document.getElementById("sxp").textContent=P.xp;
  document.getElementById("sbest").textContent=P.best;
  const list=[...L.sets.map((s,i)=>({i,name:s.name,en:s.en,n:s.items.length})),{i:-1,name:"كل الأسئلة",en:"Mix of everything",n:allItems.length}];
  document.getElementById("sets").innerHTML=list.map(s=>`<button class="set" data-set="${s.i}"><span class="ar">${esc(s.name)}</span><small class="en">${esc(s.en)}${P.sets[s.i]!=null?` · best ${P.sets[s.i]}%`:""}</small></button>`).join("");
};
renderSets();
document.getElementById("sets").addEventListener("click",e=>{const b=e.target.closest(".set");if(b)start(+b.dataset.set)});

let AC;const beep=ok=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.connect(g);g.connect(AC.destination);o.frequency.setValueAtTime(ok?660:240,t);o.frequency.setValueAtTime(ok?880:180,t+.1);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.start(t);o.stop(t+.32)}catch(e){}};
const LZ=document.getElementById("lesson"),LB=document.getElementById("lbody"),BOT=document.getElementById("lbot"),CHK=document.getElementById("chk"),FB=document.getElementById("fb");
let S=null;
const start=si=>{
  const src=si<0?allItems:L.sets[si].items;
  const q=shuf(src).slice(0,12).map(x=>Object.assign({},x,{opts:x.opts&&shuf(x.opts),tiles:x.k==="build"?shuf([...x.ans.split(" "),...(x.extra?x.extra.split(" "):[])]):null}));
  const sp=shuf(src.filter(x=>x.k==="mc"&&/mean/i.test(x.p||"")&&!/^[\x00-\x7F]/.test(x.big)&&x.big.split(" ").length<=3)).slice(0,2);
  sp.forEach((x,k)=>q.splice(Math.min(q.length,3+k*4),0,{k:"speak",p:"Say it out loud 🎤",big:x.big,ans:x.big}));
  S={si,q,i:0,h:5,ok:0,n:0,mode:"check"};LZ.hidden=false;document.body.style.overflow="hidden";show();
};
const close=()=>{LZ.hidden=true;document.body.style.overflow="";S=null;renderSets()};
document.getElementById("lx").onclick=close;
const setBot=(c,h,btn,en)=>{BOT.className="lbot"+(c?" "+c:"");FB.innerHTML=h;CHK.textContent=btn;CHK.disabled=!en};
const show=()=>{
  if(S.i>=S.q.length)return end(true);
  const e=S.q[S.i];S.sel=null;S.mode="check";
  document.getElementById("lbar").style.width=(S.i/S.q.length*100)+"%";
  document.getElementById("lh").textContent=calm()?"😌 Calm":"❤ "+S.h;
  setBot("","","Check",false);
  const arBig=!/^[\x00-\x7F]/.test(e.big);
  const hasH=window.HELP&&arBig&&HELP.has(e.big);
  let h=`<div class="p en">${esc(e.p)}${hasH?` <button class="hbtn" data-help="1">💡 Explain</button>`:""}</div><div class="hbox" id="hbox"></div><div class="big ${arBig?"ar":"en"}">${esc(e.big)}${arBig?`<button class="spk" data-s="${esc(e.big)}" aria-label="Listen">🔊</button>`:""}</div>`;
  if(e.k==="speak"){h=`<div class="p en">${esc(e.p)}</div><div class="big ar">${esc(e.big)}</div><div id="spkHere"></div>`;LB.innerHTML=h;LB.scrollTop=0;
    if(window.SPEAK)SPEAK.mount(document.getElementById("spkHere"),e.big,ok=>{S.sel=ok?"ok":"no";CHK.disabled=false;if(ok)CHK.click()});else{S.sel="ok";CHK.disabled=false}
    setBot("","",`Skip`,true);S.sel="skip";return}
  if(e.k==="mc")h+=`<div class="tiles">${e.opts.map(o=>`<button class="tile ${/^[\x00-\x7F]/.test(o)?"en":"ar"}" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  else h+=`<div class="ansrow ar" id="ansrow"></div><div class="bank ar" id="bank">${e.tiles.map(t=>`<button class="tile">${esc(t)}</button>`).join("")}</div>`;
  LB.innerHTML=h;LB.scrollTop=0;
};
LB.addEventListener("click",ev=>{
  const b=ev.target.closest("button");if(!b||!S||S.mode!=="check")return;
  const e=S.q[S.i];
  if(b.dataset.s){say(b.dataset.s);return}
  if(b.dataset.help){const x=document.getElementById("hbox");x.innerHTML=x.innerHTML?"":HELP.explain(e.big);return}
  if(b.closest(".hbox"))return;
  if(e.k==="speak")return;
  if(e.k==="mc"){LB.querySelectorAll(".tile").forEach(t=>t.classList.toggle("sel",t===b));S.sel=b.dataset.o;CHK.disabled=false}
  else{const row=document.getElementById("ansrow"),bank=document.getElementById("bank");(b.parentElement===bank?row:bank).appendChild(b);say(b.textContent);CHK.disabled=!row.children.length}
});
const praise=["Great!","Awesome!","Nice one!","Correct!","You got it!"];
CHK.onclick=()=>{
  if(!S)return;
  if(S.mode==="end")return close();
  if(S.mode==="dead")return end(false);
  if(S.mode==="next"){S.i++;return show()}
  const e=S.q[S.i];
  if(e.k==="speak"){if(S.sel==="ok"){beep(true);setBot("ok",'<span class="en">Great speaking! 🎤</span>',"Continue",true)}else setBot("",'<span class="en">Okay — keep practising this word.</span>',"Continue",true);S.mode="next";return}
  const got=e.k==="build"?[...document.getElementById("ansrow").children].map(t=>t.textContent).join(" "):S.sel;
  const norm=x=>String(x).replace(/[.،؟!]/g,"").replace(/\s+/g," ").trim();
  const ok=e.k==="build"?norm(got)===norm(e.ans):got===e.ans;S.n++;
  if(window.STATS)STATS.ans(L.id,e.big,ok);
  const why=e.why?`<span class="why">${esc(e.why)}</span>`:"";
  if(ok){S.ok++;beep(true);setBot("ok",`<span class="en">${praise[Math.floor(Math.random()*praise.length)]}</span>${why}`,"Continue",true);S.mode="next"}
  else{beep(false);if(!calm())S.h--;S.q.push(Object.assign({},e,{opts:e.opts&&shuf(e.opts),tiles:e.tiles&&shuf(e.tiles)}));
    document.getElementById("lh").textContent=calm()?"😌 Calm":"❤ "+S.h;
    const mm=window.HELP&&S.sel?HELP.meaning(S.sel):"";setBot("bad",`<span class="en">Correct answer:</span><small class="ar">${esc(e.ans)}</small>${why}${mm?`<span class="why">You chose an answer that means: “${esc(mm)}”</span>`:""}`,"Continue",true);
    S.mode=S.h<=0?"dead":"next"}
};
const confetti=()=>{const c=["#f5a524","#e8553f","#43b05c","#2f7fd6","#ffd98a"];for(let k=0;k<40;k++){const d=document.createElement("i");d.className="conf";d.style.left=Math.random()*100+"vw";d.style.background=c[k%5];d.style.animationDelay=Math.random()*.6+"s";document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}};
const end=win=>{
  document.getElementById("lbar").style.width="100%";
  if(win){
    const acc=Math.round(S.ok/S.n*100),xp=10+(S.h===5?5:0);
    P.xp+=xp;P.best=Math.max(P.best,acc);P.sets[S.si]=Math.max(P.sets[S.si]||0,acc);saveP();
    LB.innerHTML=`<div class="end">${BIRD}<h2 class="en">Set complete!</h2><div class="boxes"><div class="bx">+${xp}<small class="en">XP</small></div><div class="bx">${acc}%<small class="en">accuracy</small></div></div><p class="en">${S.h===5?"Perfect — no hearts lost!":"Well done! Try another set."}</p></div>`;
    confetti();beep(true);
  }else LB.innerHTML=`<div class="end">${BIRD}<h2 class="en">Out of hearts!</h2><p class="en">Mistakes help you learn. Read the Learn tab again, then retry.</p></div>`;
  setBot("","","Continue",true);S.mode="end";
};


/* ---------- Learn coach: one step at a time, listen, check, tick ---------- */
{
if(!L.learn||!L.learn.length){}else{
const steps=[...document.querySelectorAll(".lstep")],coach=document.getElementById("coach"),ldone=document.getElementById("ldone");
if(!P.learn)P.learn=[];
let li=0,all=false,q=null;
const mark=k=>{if(!P.learn.includes(k)){P.learn.push(k);saveP()}};
const text=el=>[...el.querySelectorAll("h2,p,.chip,tr,.rule")].filter(x=>!x.closest(".lctl,.tipb")&&!x.querySelector("th")&&!(x.matches("p")&&x.closest(".rule"))).map(x=>x.matches("tr")?[...x.cells].map(c=>c.innerText).join(" — "):x.innerText).join(". ");
const render=()=>{
  const n=steps.length;
  steps.forEach((p,k)=>p.hidden=!all&&k!==li);
  ldone.hidden=!all&&li<n-1;
  coach.innerHTML=`<div class="gdots">${steps.map((_,k)=>`<button class="gd ${P.learn.includes(k)?"ok":""} ${k===li&&!all?"cur":""}" data-g="${k}" aria-label="Step ${k+1}">${P.learn.includes(k)?"✓":k+1}</button>`).join("")}</div>
  <div class="row en"><span><b>${all?"All steps":`Step ${li+1} of ${n}`}</b> · ${P.learn.length}/${n} done ✓</span><button class="btn alt" id="lAll">${all?"Step by step":"Show all"}</button></div>`;
  document.querySelectorAll(".lctl").forEach(x=>x.remove());
  if(all)return;
  const chk=L.learn[li].check,ctl=document.createElement("div");ctl.className="lctl en";
  ctl.innerHTML=`<div class="row"><button class="btn" id="lLis">🔊 Listen to this step</button>${chk?`<button class="btn good" id="lChk">${P.learn.includes(li)?"Check again":"Check yourself"}</button>`:""}</div><div id="lQ"></div>
  <div class="row"><button class="btn alt" id="lPrev" ${li?"":"disabled"}>Back</button><button class="btn" id="lNx">${li<n-1?"Next step →":"Done ✓"}</button></div>`;
  steps[li].appendChild(ctl);
  if(!chk)mark(li);
};
const ask=()=>{const box=document.getElementById("lQ");if(!box||!q)return;const [w,pr,o]=L.learn[li].check[q.k];
  box.innerHTML=`<div class="gq"><b>Check ${q.k+1}/${L.learn[li].check.length}:</b> ${esc(pr)} ${w?`<span class="ar" style="font-size:24px;font-weight:800">${esc(w)}</span>`:""}<div class="opts2">${shuf(o).map(x=>`<button class="tile ${/^[\x00-\x7F]/.test(x)?"en":"ar"}" data-la="${esc(x)}">${esc(x)}</button>`).join("")}</div></div>`};
const top=()=>coach.scrollIntoView({behavior:"smooth",block:"start"});
document.getElementById("v-learn").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.g!==undefined){li=+b.dataset.g;all=false;q=null;render();top();return}
  if(b.id==="lAll"){all=!all;render();return}
  if(b.id==="lLis"){window.sayMixed?window.sayMixed(text(steps[li])):say(steps[li].innerText);return}
  if(b.id==="lChk"){q={k:0};ask();return}
  if(b.id==="lPrev"){li--;q=null;render();top();return}
  if(b.id==="lNx"){if(window.stopSay)stopSay();if(li<steps.length-1){li++;q=null;render();top()}else{document.querySelector('.tabs button[data-v="qa"]').click()}return}
  if(b.dataset.la!==undefined&&q){const a=L.learn[li].check[q.k][3];
    if(b.dataset.la===a){beep(true);b.classList.add("right");q.k++;setTimeout(()=>{if(q.k>=L.learn[li].check.length){mark(li);q=null;render();const c=document.getElementById("lQ");if(c)c.innerHTML='<div class="gq" style="color:var(--ok);font-weight:800">Step done ✓ — press Next step</div>'}else ask()},500)}
    else{beep(false);b.classList.add("wrong");setTimeout(()=>b.classList.remove("wrong"),600)}}
});
render();
}}

if(window.HELP)HELP.mount(document.getElementById("hx"),L.qa,"help:"+L.id);
if(L.startTab){const t=document.querySelector(`.tabs button[data-v="${L.startTab}"]`);if(t)t.click()}
/* ---------- Writing ---------- */
if(L.writing){
  const W=L.writing,DK=KEY+":draft",el=document.getElementById("v-write");
  let draft="";try{draft=localStorage.getItem(DK)||""}catch(e){}
  el.innerHTML=`<div class="paper"><h2 class="en">Write your own paragraph</h2><p class="en">${W.task}</p>
   <div class="chips">${W.topics.map((t,i)=>`<span class="chip"><b>${i+1}</b> <span class="ar">${esc(t.ar)}</span> <span class="en">· ${esc(t.en)}</span></span>`).join("")}</div>
   <textarea id="ta" placeholder="اكتب هنا…">${esc(draft)}</textarea>
   <div class="checks" id="cks"></div>
   <p class="en" style="color:var(--soft);font-size:14px">Your writing is saved automatically. Show it to Mum or Dad to check the spelling.</p></div>`;
  const ta=document.getElementById("ta"),cks=document.getElementById("cks");
  const check=()=>{
    const t=ta.value;
    const sent=t.split(/[.!؟?]+/).filter(x=>x.trim().split(/\s+/).length>=3).length;
    const found=W.linkers.filter(l=>new RegExp("(^|[\\s،])(و?)"+l+"([\\s،.]|$)").test(t));
    const ends=/[.!؟]\s*$/.test(t.trim());
    const comma=/،/.test(t);
    const rows=[[sent>=5,`5 sentences — you have <b>${sent}</b>`],[found.length>=3,`At least 3 linking words — found: <b class="ar">${found.length?found.join("، "):"none yet"}</b>`],[comma,"Used a comma ،"],[ends,"Ends with . or ! or ؟"]];
    cks.innerHTML=rows.map(([on,txt])=>`<div class="ck en ${on?"on":""}"><i>${on?"✓":""}</i><span>${txt}</span></div>`).join("");
    try{localStorage.setItem(DK,t)}catch(e){}
  };
  ta.addEventListener("input",check);check();
}
}
