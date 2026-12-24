/* Exam simulation with papers: a list of questions, a timer, solutions and self-grading out of 30.
   Used by the courses whose exam is made of exercises. The course's exam.js gives:
   unit(id) → {text, sol, figs, sec, name, theory}, chooser() → HTML, pick(p) → {ex, name}, EXAM_LEAD, minutes(ex). */
"use strict";
let E = null;
const EKEY = C.keys.exam;
function saveE(){ if(E){ const {timer,...z}=E; put(EKEY,z); } else localStorage.removeItem(EKEY); }
function tickE(){ clearInterval(E.timer); if(E.end&&!E.open) E.timer=setInterval(()=>{ const el=$("#etm"); if(el&&E) el.textContent=fmtT(E.end-Date.now()); },1000); }
function leaveExam(){ if(E) clearInterval(E.timer); }
function fmtT(ms){ if(ms<=0) return "Time is up"; const s=Math.floor(ms/1000); return `${Math.floor(s/3600)}:${String(Math.floor(s%3600/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`; }
function restoreE(){ const z=load(EKEY,null); if(z&&z.ex&&z.ex.every(l=>l.every(id=>unit(id)))&&Date.now()-z.t0<864e5) E=z; }
function viewExam(){
  if(!E) restoreE(); if(E){ showE(); tickE(); return; } const last=S.exams.slice(-6).reverse();
  render(`<h1>Exam simulation</h1><p class="lead">${EXAM_LEAD} Work on paper. At the end open the solutions and grade yourself honestly, out of 30.</p><div class="panel papers">${chooser()}<div class="opt-row"><label class="row"><input type="checkbox" id="tmr" checked> Timer</label><label class="row"><input class="field" id="mins" inputmode="numeric" value="${minutes()}" style="width:84px"> minutes</label></div>${typeof EXAM_NOTE==="string"?`<p class="note">${EXAM_NOTE}</p>`:""}</div>
    ${last.length?`<h2 class="sech">Your last simulations</h2><div class="rows">${last.map(r=>`<div class="rowb"><span class="rk">${r.score}/30</span><span class="rt">${esc(r.name||"")}</span><span class="rn">${new Date(r.d).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}, ${r.min||"?"} min</span></div>`).join("")}</div>`:""}`);
  $$("button[data-p]").forEach(b=>b.onclick=()=>{ const r=pick(b.dataset.p), mm=Math.max(5,Math.min(300,parseInt($("#mins").value,10)||90)); S.xopt=Object.assign({},S.xopt,{min:mm}); save(); E={ex:r.ex,name:r.name,t0:Date.now(),end:$("#tmr").checked?Date.now()+mm*60000:null,notes:r.ex.map(()=>""),open:false}; showE(); saveE(); tickE(); });
}
function showE(){
  const max=E.ex.length===1?30:30/E.ex.length;
  render(`<div class="shead"><button type="button" class="iconbtn" data-exit="home" aria-label="Leave, the exam stays open">${ic("close")}</button><b class="ename">${esc(E.name)}</b><span class="pos">${E.end&&!E.open?`<span class="timer" id="etm">${fmtT(E.end-Date.now())}</span>`:""}</span></div>
    ${E.ex.map((l,i)=>`<article class="work bookbody paper"><h2>${E.ex.length>1?"Question "+(i+1):"The exercise"}</h2>${l.map((id,k)=>{ const x=unit(id); return `${l.length>1?`<p><b>Part ${k+1}</b></p>`:""}<div class="exbody">${x.text}</div>${E.open?`<details class="sol" open><summary>Solution (${x.name})</summary><div class="dans">${x.sol}</div>${secExtras(["xsec:"+x.sec],x.figs)}</details>`:""}`; }).join("")}
      ${E.open?`${E.notes[i]?`<details class="scratch" open><summary>Your notes</summary><div class="att">${esc(E.notes[i])}</div></details>`:""}<div class="grade"><label>Your grade for this question: <b><span id="gv${i}">0</span> out of ${max}</b><input type="range" min="0" max="${max}" step="0.5" value="0" data-g="${i}"></label><p class="note">${unit(l[0]).theory?"Are all the steps there, with the definitions, the hypotheses and the drawings?":"Each step counts by itself: formula in symbols, number, unit. A wrong final number costs little if the method is right."}</p></div>`:`<textarea class="notes" data-n="${i}" aria-label="Notes" placeholder="Results or notes, if you like">${esc(E.notes[i])}</textarea>`}</article>`).join("")}
    ${E.open||typeof TOOLS_IN_EXAM!=="undefined"?`<div class="extras">${toolsBtn()}</div>`:""}<div class="actions">${E.open?`<button class="btn primary" id="fin">Save the grade</button>`:`<button class="btn" id="quit">Give up</button><button class="btn primary" id="rev">Finish and see the solutions</button>`}</div>`, "work");
  $$("textarea[data-n]").forEach(t=>t.oninput=()=>{ E.notes[+t.dataset.n]=t.value; saveE(); });
  if($("#rev")) $("#rev").onclick=()=>{ if(E.end&&Date.now()-E.t0<600000&&!confirm("Only a few minutes have passed. See the solutions anyway?")) return; E.min=Math.round((Date.now()-E.t0)/60000); E.open=true; clearInterval(E.timer); saveE(); showE(); };
  if($("#quit")) $("#quit").onclick=()=>{ if(!confirm("Give up this simulation?")) return; clearInterval(E.timer); E=null; saveE(); viewExam(); };
  const g=E.ex.map(()=>0); $$("input[data-g]").forEach(r=>r.oninput=()=>{ g[+r.dataset.g]=+r.value; $("#gv"+r.dataset.g).textContent=r.value; });
  if($("#fin")) $("#fin").onclick=()=>{ const sc=g.reduce((a,b)=>a+b,0), min=E.min; S.exams.push({d:Date.now(),score:sc,max:30,name:E.name,min}); E.ex.forEach((l,i)=>l.forEach(id=>{ const f=g[i]/max, r=f>=.8?2:f>=.5?1:0; if(unit(id).theory){ S.bank[id]=r; S.bt[id]=Date.now(); } else S.exb[id]={r,t:Date.now()}; })); tick(); save(); const nm=E.name; E=null; saveE();
    render(doneCard(sc,30,sc>=18?"Passed":"Not yet",`${esc(nm)}, in ${plural(min,"minute")}. ${sc>=18?"":"Go back to the sections where you lost points."}`,`<button class="btn primary" id="again">New simulation</button><a class="btn" href="#exer">Exercises</a>`)); again("again",viewExam); };
}
