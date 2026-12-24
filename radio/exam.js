/* Photonics and Radiometry: one exercise and one theory question; exam calls, theory questions, class problems; calculator. */
"use strict";
const EXAM_LEAD = "Usually one numerical exercise and one theory question, without a formula sheet.";
const EXAM_NOTE = "Your documents don't say how long the real exam is. 90 minutes is a guess: change it when you know.";
const CONF = ["not yet","almost","confident"], tqById = by(D.tq), XP = D.exam.flatMap(x=>x.ex.map(e=>({...e, date:x.date})));
const uniqXP = () => [...new Set(XP.map(x=>x.id))];
const examFacts = () => [[XR.gens.filter(x=>S.num[x.id]&&S.num[x.id].run>=2).length, XR.gens.length, "types of numerical exercise solved twice in a row"], [uniqXP().filter(i=>S.exb[i]&&S.exb[i].r===2).length, uniqXP().length, "exam exercises you can solve alone"], [D.tq.filter(q=>S.bank[q.id]===2).length, D.tq.length, "theory questions you would answer with confidence"]];
// a part of a paper: an exercise of the book ("C5.4") or an official theory question ("q7")
function unit(id){ const q=tqById[id]; if(q) return {text:q.text, sol:q.ex.map(i=>`${q.ex.length>1?`<p><b>${i}. ${exById[i].title}</b></p>`:""}${exById[i].sol}`).join(""), figs:[...new Set(q.ex.flatMap(i=>exById[i].figs))], sec:q.sec, name:"official question "+q.n, theory:true}; const x=exById[id]; return x?{text:x.text,sol:x.sol,figs:x.figs,sec:x.sec,name:x.id,theory:false}:null; }
const pickQ = t => { const same=D.tq.filter(q=>q.t!==t&&inSel(q)), all=D.tq.filter(q=>q.t!==t); return shuffle(same.length?same:all)[0].id; };
// when the theory question of a paper is not known, one of the official list is drawn
function paper(x){ if(x.q) return {ex:[x.ex.map(e=>e.id),[x.q]],known:true}; if(x.q===""||x.ex.length>1) return {ex:x.ex.map(e=>[e.id]),known:true}; return {ex:[[x.ex[0].id],[pickQ(x.ex[0].t)]],known:false}; }
const minutes = () => S.xopt.min||90;
const chooser = () => { const ps=D.exam.slice().reverse(), b=x=>`<button type="button" class="tog" data-p="${x.date}">${x.date}</button>`, known=x=>x.q!=null||x.ex.length>1; return `<div class="go"><button class="btn primary" data-p="rand">A random paper</button><button class="btn" data-p="real">A random past paper</button></div>
  <h2>Mock exams</h2><p class="note">New exercises, with an official theory question.</p><div class="chips">${D.mock.map((m,i)=>`<button type="button" class="tog" data-p="mock${i}">Mock ${i+1}</button>`).join("")}</div>
  <h2>Complete past papers</h2><div class="chips">${ps.filter(known).map(b).join("")}</div><h2>Past papers with the exercise only</h2><p class="note">The theory question of that day is not in your material, so the site draws one from the official list.</p><div class="chips">${ps.filter(x=>!known(x)).map(b).join("")}</div>`; };
function pick(p){ if(p==="rand"){ const pool=XP.filter(inSel), a=shuffle(pool.length?pool:XP)[0]; return {ex:[[a.id],[pickQ(a.t)]],name:"Random paper"}; } if(p.startsWith("mock")){ const m=D.mock[+p.slice(4)]; return {ex:[[m.ex],[m.q]],name:"Mock "+(+p.slice(4)+1)}; }
  const z=p==="real"?shuffle(D.exam)[0]:D.exam.find(x=>x.date===p), r=paper(z); return {ex:r.ex,name:"Paper of "+z.date+(r.known?"":", theory question drawn")}; }
function viewBank(args){
  if(args&&args[0]&&tqById[args[0]]) return showTQ(args[0]); const mode=S.xopt.bank||"date", st=id=>S.exb[id]?conf(S.exb[id].r,RL[S.exb[id].r]):"", one=(x,l,r)=>`<a class="rowb" href="#exer/b/${x.id}"><span class="rk">${l}</span><span class="rt">${x.subj}</span><span class="rn">${r}</span>${st(x.id)}</a>`; let html="";
  if(mode==="date"){ const m={}; D.exam.forEach(x=>(m[x.date.slice(6)]=m[x.date.slice(6)]||[]).push(x)); html=Object.entries(m).reverse().map(([y,l])=>`<h2 class="sech">${y}</h2><div class="rows">${l.slice().reverse().map(x=>x.ex.map(e=>one(e,x.date.slice(0,5),e.id)).join("")).join("")}</div>`).join(""); }
  else if(mode==="sec") html=D.xsecs.map(z=>{ const l=XP.filter(x=>x.sec===z.id); return l.length?`<h2 class="sech"><span>${z.id}</span> ${z.title}</h2><div class="rows">${l.map(x=>one(x,x.date.slice(3),x.id)).join("")}</div>`:""; }).join("");
  else if(mode==="cls") html=`<p class="note" style="margin-top:20px">The ${D.cls.length} problems of this year's exercise classes. 1.1 and 1.2 are solved together.</p><div class="rows">${D.cls.map(x=>one(x,x.n,x.id)).join("")}</div>`;
  else html=D.topics.map(t=>{ const l=D.tq.filter(q=>q.t===t.id); return l.length?`<h2 class="sech">${esc(t.name)}</h2><div class="rows">${l.map(q=>`<a class="rowb" href="#bank/${q.id}"><span class="rk">${q.n}</span><span class="rt read">${q.text.replace(/<\/p>\s*<p>/g," ").replace(/<\/?p>/g,"")}</span>${S.bank[q.id]!=null?conf(S.bank[q.id],CONF[S.bank[q.id]]):""}</a>`).join("")}</div>`:""; }).join("");
  render(`<h1>Question bank</h1><p class="lead">The ${D.exam.length} exam calls from 2016 to 2025, the ${D.tq.length} official theory questions and the ${D.cls.length} class problems, with solutions.</p><div class="seg" id="by">${[["date","Exams by date"],["sec","Exams by type"],["tq","Theory"],["cls","Classes"]].map(([k,t])=>`<button type="button" data-k="${k}" class="${mode===k?"on":""}">${t}</button>`).join("")}</div>${html}`);
  $$("#by button").forEach(b=>b.onclick=()=>{ S.xopt=Object.assign({},S.xopt,{bank:b.dataset.k}); save(); viewBank(); });
}
function showTQ(id){
  const q=tqById[id], u=unit(id), i=D.tq.indexOf(q), pv=D.tq[i-1], nx=D.tq[i+1], plan=DR.items.filter(x=>x.k==="E"&&new RegExp("[Qq]uestions? [^:]*\\b"+q.n+"\\b[^:]*:").test(x.q.replace(/<[^>]*>/g,"")));
  render(`${pager(pv&&["#bank/"+pv.id,"Q"+pv.n],["#bank","Question bank"],nx&&["#bank/"+nx.id,"Q"+nx.n])}<article class="work bookbody"><p class="where"><span class="ktag">Official question ${q.n}</span> <span>${tname(q)}</span></p><div class="question">${q.text}</div>${plan.length?`<details class="scratch"><summary>Plan of the answer</summary><div>${plan[0].a}</div></details>`:""}<details class="sol"><summary>Model answer</summary><div class="dans">${u.sol}</div>${secExtras(["xsec:"+q.sec].concat(secById[q.sec].secs),u.figs)}</details></article>
    <p class="note" style="margin:22px 0 8px">Write the answer on paper, compare, then say how sure you are.</p><div class="actions rates three">${["Not yet","Almost","Confident"].map((l,k)=>`<button type="button" class="rate r${k}" data-r="${k}"><b>${l}</b></button>`).join("")}</div>`);
  $$(".rate").forEach(b=>b.onclick=()=>{ S.bank[id]=+b.dataset.r; S.bt[id]=Date.now(); tick(); save(); location.hash=nx?"#bank/"+nx.id:"#bank"; });
}
function openTools(){
  const body = openPeek("Tools", `<a class="btn sm" href="#formulas">All the formulas</a>`);
  body.innerHTML = String.raw`<div class="tool"><h3>Quick calculator</h3><div class="row"><label>λ (nm) <input class="field nin" id="tl" value="550" inputmode="decimal" autocomplete="off"></label><label>η <input class="field nin" id="te" value="0.5" autocomplete="off"></label></div><p id="to1"></p>
    <div class="row"><label>R<sub>L</sub> (Ω) <input class="field nin" id="tr" value="50" autocomplete="off"></label><label>Δf (Hz) <input class="field nin" id="tf" value="1e8" autocomplete="off"></label><label>I (A) <input class="field nin" id="ti" value="1e-6" autocomplete="off"></label></div><p id="to2"></p><p class="note" style="margin-bottom:0">Use it to check, not to solve: in the exam you have only a calculator.</p></div>
    <div class="tool"><h3>Constants</h3><ul><li>$e=1.60\times10^{-19}$ C</li><li>$k=1.38\times10^{-23}$ J/K; at 300 K $kT/e=25.9$ mV and $4kT=1.66\times10^{-20}$ J</li><li>$hc=1.99\times10^{-25}$ J m; $hc/e=1.24$ V µm</li><li>$\sqrt{4kT/50\,\Omega}=18.2$ pA/$\sqrt{\mathrm{Hz}}$</li><li>$\sigma=5.67\times10^{-8}$ W m$^{-2}$K$^{-4}$</li><li>$\varepsilon_0=8.85\times10^{-12}$ F/m; SiO₂ 3.9, silicon 11.8</li><li>silicon at 300 K: $n_i=1.45\times10^{16}$ m$^{-3}$, gap 1.12 eV</li><li>1 nF/cm² $=10^{-5}$ F/m²</li><li>683 lm/W at 555 nm. $V(\lambda)$: 0.32 at 500, 0.95 at 550, 0.63 at 600, 0.11 at 650 nm</li></ul></div>`;
  math(body);
  const v=id=>XR.parse($(id).value), k=1.380649e-23, q=1.602177e-19, T=(x,u)=>isFinite(x)?`$${XR.sci(x)}$ ${u}`:"?";
  const f=()=>{ const l=v("#tl"),e=v("#te"),R=v("#tr"),d=v("#tf"),i=v("#ti"); $("#to1").innerHTML=`one photon ${T(1.98645e-25/(l*1e-9),"J")} = ${T(1239.84/l,"eV")}; responsivity ${T(e*l/1239.84,"A/W")}; 1 µW = ${T(1e-6*l*1e-9/1.98645e-25,"photons/s")}`;
    const a=Math.sqrt(4*k*300*d/R),b=Math.sqrt(2*q*i*d); $("#to2").innerHTML=`thermal noise ${T(a,"A")}; shot noise ${T(b,"A")}; total ${T(Math.hypot(a,b),"A")}; R<sub>L</sub>·I = ${T(R*i,"V")}: ${R*i<.0517?"thermal":"shot"} noise dominates`; math($("#to1")); math($("#to2")); };
  ["#tl","#te","#tr","#tf","#ti"].forEach(x=>$(x).oninput=f); f();
}
