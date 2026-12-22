/* Rio Code — app. Python runs in the page (Pyodide, self-hosted in ./py). Progress is saved on this device. */
const $=s=>document.querySelector(s),app=$("#app");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const KEY="rioCode1";
const P=(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}})();
P.days=P.days||{};P.files=P.files||{};P.xp=P.xp||0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
const D=id=>P.days[id]=P.days[id]||{learn:false,quiz:0,code:{},build:false};
const addXP=n=>{P.xp+=n;save()};
const ALL=WEEKS.flatMap(w=>w.days);

/* ---------------- Python engine ---------------- */
let PY=null,pyLoading=null;
function loadPy(){if(PY)return Promise.resolve(PY);if(pyLoading)return pyLoading;
  pyLoading=new Promise((res,rej)=>{const s=document.createElement("script");s.src="py/pyodide.js";s.onload=async()=>{try{PY=await loadPyodide({indexURL:new URL("py/",location.href).href});res(PY)}catch(e){rej(e)}};s.onerror=rej;document.head.appendChild(s)});
  return pyLoading}
/* run code. inputs=array → test mode (no popups). inputs=null → asks the player with a popup. */
async function runPy(code,inputs){
  const py=await loadPy();let out="";const dec=new TextDecoder();
  py.setStdout({write:b=>{out+=dec.decode(b,{stream:true});return b.length}});
  py.setStderr({write:b=>{out+=dec.decode(b,{stream:true});return b.length}});
  const q=inputs?inputs.slice():null;let asked=0;
  py.setStdin({stdin:()=>{asked++;if(asked>200)return null;let v;
    if(q){v=q.length?q.shift():""}else{const last=out.split("\n").pop();v=window.prompt(last||"Type your answer:","");if(v===null)v=""}
    out+=v+"\n";return v}});
  const ns=py.globals.get("dict")();let err=null;
  try{await py.runPythonAsync(code,{globals:ns})}catch(e){err=friendly(String(e.message||e))}
  ns.destroy();return{out:out.replace(/\n$/,""),err}}
function friendly(m){
  const lines=m.trim().split("\n");const last=lines[lines.length-1]||m;
  let ln=null;const mm=[...m.matchAll(/File "<exec>", line (\d+)/g)];if(mm.length)ln=+mm[mm.length-1][1];
  const [type]=last.split(":");let tip="Read the message: it tells you what went wrong.";
  if(/IndentationError|TabError/.test(type))tip="The spaces at the start of a line are wrong. Lines inside if/else need exactly 4 spaces. Lines outside need none.";
  else if(/SyntaxError/.test(type))tip="Python couldn't read this line. Check for a missing quote \" \", a bracket ( ), or a colon : at the end of if/else/elif lines.";
  else if(/NameError/.test(type)){const n=(last.match(/name '([^']+)'/)||[])[1];tip=`Python doesn't know <code>${esc(n||"that name")}</code>. Check the spelling and capitals, and make sure you created it on an earlier line.`}
  else if(/TypeError/.test(type)&&/concatenate|str/.test(last))tip="You're mixing text and numbers. Use an f-string, or int() to make a number, or str() to make text.";
  else if(/ValueError/.test(type)&&/int\(\)/.test(last))tip="int() got something that isn't a whole number. Type digits only.";
  else if(/ZeroDivisionError/.test(type))tip="You can't divide by zero!";
  return{type:esc(type),msg:esc(last),line:ln,tip}}
function errHTML(e){return`<div class="err">🐞 <b>${e.type}</b>${e.line?` on line <b>${e.line}</b>`:""}<br><small class="s mono">${e.msg}</small><br>💡 ${e.tip}</div>`}

/* ---------------- Home ---------------- */
function home(){
  const w=WEEKS[0];
  app.innerHTML=`<header><h1>🦜 Rio Code</h1><span class="pill">⚡ ${P.xp} XP</span></header>
  <div class="hero"><h2>Garage AI Tycoon 🖥️</h2><p>Learn Python by building your own AI tycoon game. Every day you add a new part.</p></div>
  <div class="card"><div class="who"><span>👤 Coder:</span><input id="nm" placeholder="Your name" value="${esc(P.name||"")}" autocapitalize="words">
   <button class="toggle ${P.captain?"on":""}" id="cap">⭐ Captain mode ${P.captain?"ON":"off"}</button></div>
   <small class="s">Captain mode shows the harder ⭐ challenges first. Great for whoever is teaching!</small></div>
  <h2 style="margin:18px 0 4px">Week ${w.n}: ${esc(w.title)}</h2>
  ${w.days.map((d,i)=>{const s=D(d.id),st=dayStatus(d);return`<button class="day" data-id="${d.id}"><span class="e">${d.emoji}</span><span class="t"><b>Day ${i+1} · ${esc(d.title)}</b><small class="s">${esc(d.goal)}</small>
   <span class="chips">${st.parts.map(p=>`<span class="chip ${p.ok?"ok":""}">${p.ok?"✓ ":""}${p.label}</span>`).join("")}</span><span class="bar"><i style="width:${Math.round(st.pct*100)}%"></i></span></span></button>`}).join("")}
  <button class="day" id="play"><span class="e">🧪</span><span class="t"><b>Free code</b><small class="s">Your own Python playground, like Online Python</small></span></button>
  ${COMING.map(c=>`<div class="soon"><b>Week ${c.n}: ${esc(c.title)}</b> <span class="pill">coming soon</span><br><small class="s">${esc(c.bits)}</small></div>`).join("")}
  <p class="s" style="color:var(--soft);font-size:14px;margin-top:16px">Plan: about 90 minutes a day: 20 min Learn + Quiz, 40 min Code, 30 min Build. Progress is saved on this iPad.</p>`;
  $("#nm").onchange=e=>{P.name=e.target.value.trim();save()};
  $("#cap").onclick=()=>{P.captain=!P.captain;save();home()};
  document.querySelectorAll(".day[data-id]").forEach(b=>b.onclick=()=>day(b.dataset.id,"learn"));
  $("#play").onclick=playground;
  loadPy().catch(()=>{}); /* warm up Python in the background */
}
function dayStatus(d){const s=D(d.id);const core=d.code.filter(c=>!c.captain);const cd=core.filter(c=>s.code[c.id]).length;
  const parts=[{label:"Learn",ok:s.learn},{label:`Quiz ${s.quiz}/${d.quiz.length}`,ok:s.quiz>=Math.ceil(d.quiz.length*.75)},{label:`Code ${cd}/${core.length}`,ok:cd===core.length},{label:"Build",ok:s.build}];
  const cap=d.code.filter(c=>c.captain);if(cap.some(c=>s.code[c.id]))parts.push({label:"⭐ Captain",ok:true});
  const pct=(parts.slice(0,4).filter(p=>p.ok).length)/4;return{parts,pct}}

/* ---------------- Day ---------------- */
function day(id,tab,sub){
  const d=ALL.find(x=>x.id===id),i=ALL.indexOf(d),s=D(id);
  const T=[["learn","📖 Learn",s.learn],["quiz","🎯 Quiz",s.quiz>=Math.ceil(d.quiz.length*.75)],["code","💻 Code",d.code.filter(c=>!c.captain).every(c=>s.code[c.id])],["build","🏗️ Build",s.build]];
  app.innerHTML=`<header><button class="back" id="bk">‹ Home</button><h1>${d.emoji} Day ${i+1}: ${esc(d.title)}</h1><span class="pill">⚡ ${P.xp}</span></header>
   <div class="tabs">${T.map(t=>`<button data-t="${t[0]}" class="${t[0]===tab?"on":""}">${t[1]} ${t[2]?'<span class="d">✓</span>':""}</button>`).join("")}</div><div id="pane"></div>`;
  $("#bk").onclick=home;document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>day(id,b.dataset.t));
  ({learn:learnTab,quiz:quizTab,code:codeTab,build:buildTab})[tab](d,sub);
}
function learnTab(d,k=0){
  const c=d.learn[k],last=k===d.learn.length-1,lua=c.code&&/^--/.test(c.code);
  $("#pane").innerHTML=`<div class="dots">${d.learn.map((_,j)=>`<i class="${j<=k?"on":""}"></i>`).join("")}</div>
  <div class="card"><h3>${esc(c.t)}</h3><div class="task">${c.body}</div>
  ${c.code?`<pre class="ex">${esc(c.code)}</pre>${c.out?`<div class="outl">Output:</div><pre class="out">${esc(c.out)}</pre>`:""}
   ${!lua&&!/❌/.test(c.code)?`<div class="row" style="justify-content:flex-start"><button class="alt" id="try">🧪 Try it in Free code</button></div>`:""}`:""}</div>
  <div class="row"><button class="alt" id="pv" ${k?"":"style='visibility:hidden'"}>‹ Back</button><button class="go" id="nx">${last?"Done! Go to Quiz ›":"Next ›"}</button></div>`;
  if($("#try"))$("#try").onclick=()=>{P.files.play=c.code.replace(/\s+#.*$/gm,"");save();playground(d.id)};
  $("#pv").onclick=()=>learnTab(d,k-1);
  $("#nx").onclick=()=>{if(!last)return learnTab(d,k+1);const s=D(d.id);if(!s.learn){s.learn=true;addXP(10)}day(d.id,"quiz")};
}
function quizTab(d){
  let i=0,first=0;const s=D(d.id);
  const show=()=>{
    if(i>=d.quiz.length){if(first>s.quiz)s.quiz=first;save();
      $("#pane").innerHTML=`<div class="card" style="text-align:center"><h3>🎯 Quiz done!</h3><p style="font-size:22px">${first} / ${d.quiz.length} right first time</p><p class="s" style="color:var(--soft)">${first>=Math.ceil(d.quiz.length*.75)?"Great: now let's write real code!":"Have another go to get 75% or more, or move on to the code."}</p>
      <div class="row" style="justify-content:center"><button class="alt" id="ag">↻ Again</button><button class="go" id="gc">💻 Go to Code ›</button></div></div>`;
      $("#ag").onclick=()=>quizTab(d);$("#gc").onclick=()=>day(d.id,"code");return}
    const q=d.quiz[i];let tries=0;
    $("#pane").innerHTML=`<div class="dots">${d.quiz.map((_,j)=>`<i class="${j<=i?"on":""}"></i>`).join("")}</div><div class="card"><h3>${q.q}</h3>${q.code?`<pre class="ex">${esc(q.code)}</pre>`:""}<div id="qa"></div><div id="fb"></div></div>
    <div class="row" style="justify-content:flex-end"><button class="go" id="nx" style="visibility:hidden">Next ›</button></div>`;
    const fb=$("#fb"),nx=$("#nx");nx.onclick=()=>{i++;show()};
    const done=(ok)=>{if(ok&&tries===1){first++;addXP(5)}fb.innerHTML=`<div class="fb ${ok?"ok":"no"}">${ok?"✅ Correct!":"💡 Here's why:"} ${esc(q.why)}</div>`;nx.style.visibility="visible"};
    if(q.k==="mc"){$("#qa").innerHTML=q.o.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o)}</button>`).join("");
      document.querySelectorAll("#qa .opt").forEach(b=>b.onclick=()=>{if(b.disabled)return;tries++;const j=+b.dataset.j;
        if(j===q.a){b.classList.add("ok");document.querySelectorAll("#qa .opt").forEach(x=>x.disabled=true);done(true)}
        else{b.classList.add("no");b.disabled=true;if(tries>=2){document.querySelector(`#qa .opt[data-j="${q.a}"]`).classList.add("ok");document.querySelectorAll("#qa .opt").forEach(x=>x.disabled=true);done(false)}else fb.innerHTML=`<div class="fb no">Not that one. Try again!</div>`}})}
    else{const bank=[...q.tiles,...(q.extra||[])].sort(()=>Math.random()-.5);
      $("#qa").innerHTML=`<div class="ansrow" id="ar"></div><div class="tiles" id="tb">${bank.map(t=>`<button class="tile">${esc(t)}</button>`).join("")}</div><div class="row"><button class="go" id="ck">Check</button></div>`;
      document.querySelectorAll("#qa .tile").forEach(t=>t.onclick=()=>{const ar=$("#ar"),tb=$("#tb");(t.parentElement===tb?ar:tb).appendChild(t)});
      $("#ck").onclick=()=>{tries++;const got=[...$("#ar").children].map(t=>t.textContent);
        if(got.join(" ")===q.tiles.join(" ")){$("#ck").disabled=true;done(true)}else if(tries>=2){$("#ck").disabled=true;done(false)}else fb.innerHTML=`<div class="fb no">Not quite. Check the order and try again!</div>`}}
  };show();
}
/* ---------------- editor ---------------- */
function editorHTML(id,val){return`<textarea class="ed" id="${id}" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" wrap="off">${esc(val)}</textarea>
 <div class="keys" data-for="${id}">${["⇥","(",")",'"',":","=","+","-","*","/",">","<","[","]","{","}","#",",","_","f\""].map(k=>`<button type="button" data-k="${esc(k)}">${esc(k)}</button>`).join("")}</div>`}
function wireEditor(id,onChange){
  const ta=$("#"+id);
  const ins=(t)=>{const a=ta.selectionStart,b=ta.selectionEnd;ta.setRangeText(t,a,b,"end");ta.focus();onChange&&onChange(ta.value)};
  document.querySelectorAll(`.keys[data-for="${id}"] button`).forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const k=b.dataset.k;ins(k==="⇥"?"    ":k==='f"'?'f"':k)}});
  ta.addEventListener("keydown",e=>{
    if(e.key==="Tab"){e.preventDefault();ins("    ")}
    else if(e.key==="Enter"){const a=ta.selectionStart,line=ta.value.slice(0,a).split("\n").pop();let ind=(line.match(/^ */)||[""])[0];if(/:\s*$/.test(line))ind+="    ";e.preventDefault();ins("\n"+ind)}
  });
  ta.addEventListener("input",()=>onChange&&onChange(ta.value));
}
function runner(box,getCode,opts){
  /* opts: {tests,must,onPass} */
  box.innerHTML=`<div class="row" style="justify-content:flex-start"><button class="go" data-a="run">▶ Run</button>${opts.tests?`<button class="alt" data-a="check">✅ Check my code</button>`:""}<span class="loading" data-a="ld"></span></div><div data-a="res"></div>`;
  const res=box.querySelector('[data-a="res"]'),ld=box.querySelector('[data-a="ld"]');
  const busy=t=>{ld.textContent=t||"";box.querySelectorAll("button").forEach(b=>b.disabled=!!t)};
  const pyMsg=()=>PY?"Running…":"Starting Python… (the first time takes about 20 seconds)";
  box.querySelector('[data-a="run"]').onclick=async()=>{busy(pyMsg());try{const r=await runPy(getCode(),null);res.innerHTML=`<div class="outl">Output:</div><pre class="out">${esc(r.out)||"<i style='opacity:.5'>(nothing printed)</i>"}</pre>${r.err?errHTML(r.err):""}`}catch(e){res.innerHTML=`<div class="err">Python couldn't start. Check the internet and try again.</div>`}busy()};
  if(opts.tests)box.querySelector('[data-a="check"]').onclick=async()=>{busy(pyMsg());const code=getCode();let html="",pass=true;
    try{
      for(const m of opts.must||[]){if(!new RegExp(m).test(code.replace(/#.*$/gm,""))){pass=false;html+=`<div>❌ Your code should use <code>${esc(m.replace(/\\/g,"").replace(/\|.*$/,""))}</code></div>`}}
      for(const [ti,t] of opts.tests.entries()){const r=await runPy(code,t.inputs||[]);const outs=r.out;
        const ok=!r.err&&t.expect.every(x=>new RegExp(x,"m").test(outs));if(!ok)pass=false;
        html+=`<div>${ok?"✅":"❌"} Test ${ti+1}${t.inputs&&t.inputs.length?` <small class="s">(typing: ${t.inputs.map(esc).join(", ")})</small>`:""}</div>`;
        if(!ok){html+=`<pre class="out">${esc(outs)||"(nothing printed)"}</pre>${r.err?errHTML(r.err):`<small class="s">Should show: <code>${t.expect.map(x=>esc(x.replace(/\\(.)/g,"$1").replace(/[\^$]/g,""))).join("</code> and <code>")}</code></small>`}`;break}}
    }catch(e){html=`<div class="err">Python couldn't start. Check the internet and try again.</div>`;pass=false}
    res.innerHTML=`<div class="tests">${html}</div>${pass?`<div class="fb ok">🎉 All tests passed! Nice coding.</div>`:""}`;busy();if(pass&&opts.onPass)opts.onPass()};
}
function codeTab(d){
  const s=D(d.id);const list=d.code.slice().sort((a,b)=>P.captain?(b.captain?1:0)-(a.captain?1:0):0);
  $("#pane").innerHTML=list.map(c=>`<div class="card ${c.captain?"cap":""}" id="cc_${c.id}"><h3>${s.code[c.id]?"✅ ":""}${esc(c.t)}</h3><div class="task">${c.task}</div>
   ${editorHTML("ed_"+c.id,P.files[d.id+c.id]??c.start)}<div id="rn_${c.id}"></div>
   <div class="row" style="justify-content:flex-start"><button class="alt" data-h="${c.id}">💡 Hint</button><button class="alt" data-s="${c.id}">👀 Show a solution</button></div><div id="hn_${c.id}"></div></div>`).join("")+
   `<div class="row" style="justify-content:flex-end"><button class="go" id="gb">🏗️ Go to Build ›</button></div>`;
  list.forEach(c=>{const k=d.id+c.id;wireEditor("ed_"+c.id,v=>{P.files[k]=v;save()});
    runner($("#rn_"+c.id),()=>$("#ed_"+c.id).value,{tests:c.tests,must:c.must,onPass:()=>{if(!s.code[c.id]){s.code[c.id]=true;addXP(c.captain?40:20);$("#cc_"+c.id+" h3").textContent="✅ "+c.t}}})});
  document.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>{const c=d.code.find(x=>x.id===b.dataset.h);$("#hn_"+c.id).innerHTML=`<div class="hint">💡 <pre class="ex" style="margin:6px 0 0">${esc(c.hint)}</pre></div>`});
  document.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{const c=d.code.find(x=>x.id===b.dataset.s);
    if(!confirm("Try for at least 5 minutes first. Real coders get stuck too! Show the solution anyway?"))return;
    $("#hn_"+c.id).innerHTML=`<div class="hint">👀 One way to do it (yours can be different!):<pre class="ex" style="margin:6px 0 0">${esc(c.solution)}</pre><small class="s">Now type it yourself and read every line. Don't copy-paste. Typing is how your brain learns it.</small></div>`});
  $("#gb").onclick=()=>day(d.id,"build");
}
function buildTab(d){
  const s=D(d.id),b=d.build;if(P.files.tycoon==null)P.files.tycoon="# 🖥️ My Garage AI Tycoon\n# by "+(P.name||"me")+"\n\n";
  $("#pane").innerHTML=`<div class="card"><h3>🏗️ Today's build ${s.build?"✅":""}</h3><div class="task">${b.task}</div><p class="s" style="color:var(--soft);font-size:14px">This is <b>one game file</b> that grows every day. Keep yesterday's code and add today's part.</p>
   ${editorHTML("edT",P.files.tycoon)}<div id="rnT"></div><div class="row" style="justify-content:flex-start"><button class="alt" id="hT">💡 Hint</button></div><div id="hnT"></div></div>
   <div class="card"><h3>🤖 Then: ask AI (with Dad or Mum)</h3><div class="task">When your build passes, ask Claude: <i>"Here is my Python tycoon game. Suggest ONE new feature I could add with what I know so far, but don't write the code for me."</i> Then try to build it yourself!</div></div>`;
  wireEditor("edT",v=>{P.files.tycoon=v;save()});
  runner($("#rnT"),()=>$("#edT").value,{tests:b.tests,must:b.must,onPass:()=>{if(!s.build){s.build=true;addXP(50)}}});
  $("#hT").onclick=()=>$("#hnT").innerHTML=`<div class="hint">💡 Something like this (make it your own!):<pre class="ex" style="margin:6px 0 0">${esc(b.hint)}</pre></div>`;
}
function playground(fromDay){
  if(P.files.play==null)P.files.play='print("Hello from Rio Code!")\n';
  app.innerHTML=`<header><button class="back" id="bk">‹ ${fromDay?"Back":"Home"}</button><h1>🧪 Free code</h1></header>
  <div class="card"><div class="task">Write any Python you like and press ▶ Run. If your code uses <code>input()</code>, a box will pop up for your answer.</div>${editorHTML("edP",P.files.play)}<div id="rnP"></div></div>`;
  $("#bk").onclick=()=>fromDay?day(fromDay,"learn"):home();
  wireEditor("edP",v=>{P.files.play=v;save()});runner($("#rnP"),()=>$("#edP").value,{});
}
home();
