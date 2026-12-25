/* Semiconductor Photonics: papers of two exercises, the official collection by date or type, and the F1/2 calculator. */
"use strict";
const EXAM_LEAD = "Two exercises in 1 hour and 30 minutes, each with a theory part and a numerical part. You can use a calculator and the graph of F₁/₂.";
const TOOLS_IN_EXAM = true;             // the graph of F1/2 is allowed
const XP = D.exam.filter(x=>x.ex);
const examFacts = () => [[XR.gens.filter(x=>S.num[x.id]&&S.num[x.id].run>=2).length, XR.gens.length, "types of numerical exercise solved twice in a row"], [XP.filter(x=>S.exb[x.ex]&&S.exb[x.ex].r===2).length, XP.length, "official problems you can solve alone"]];
const MK = window.SPT_MOCKS||[], mkById = by(MK.flatMap(m=>m.parts.map((p,i)=>({...p, name:`mock ${m.n}, exercise ${i+1}`, figs:[], theory:false}))));   // mocks 7 to 12, one exercise and the other from different topics
function unit(id){ if(mkById[id]) return mkById[id]; const x=exById[id]; return x?{text:x.text,sol:x.sol,figs:x.figs,sec:x.sec,name:x.id,theory:false}:null; }
const papers = () => { const m={}; D.exam.forEach(x=>{ (m[x.date]=m[x.date]||[]).push(x); }); return Object.entries(m).filter(([d,l])=>l.every(x=>x.ex)).map(([d,l])=>({d,l})).reverse(); };
const minutes = () => S.xopt.min||90;
const mkBtn = n => { const l=S.exams.filter(e=>e.name==="Mock "+n), b=l.length?Math.max(...l.map(e=>e.score)):null; return `<button type="button" class="tog" data-p="mock${n-1}">Mock ${n}${b!=null?` <small>${b}/30</small>`:""}</button>`; };
const chooser = () => `<div class="go"><button class="btn primary" data-p="rand">Two random problems</button><button class="btn" data-p="real">A random past paper</button></div>
  <h2>Mock exams</h2><p class="note">New problems, not in the official collection. In mocks 7 to 12 every question shows its points, and so does the solution.</p><div class="chips">${D.mock.map((m,i)=>mkBtn(i+1)).join("")}${MK.map(m=>mkBtn(m.n)).join("")}</div>
  <h2>Past papers</h2><p class="note">Complete, without quantum dots, which are not in the programme this year.</p><div class="chips">${papers().map((p,i)=>`<button type="button" class="tog" data-p="p${i}">${p.d}${p.l.length<2?" (1 exercise)":""}</button>`).join("")}</div>`;
function pick(p){ const ps=papers(); if(p==="rand"){ const pool=XP.filter(inSel), l=pool.length>1?pool:XP, a=shuffle(l)[0], r=l.filter(x=>x.t!==a.t), c=shuffle(r.length?r:XP.filter(x=>x.t!==a.t))[0]; return {ex:[[a.ex],[c.ex]], name:`Problems ${a.n} and ${c.n}`}; }
  if(p.startsWith("mock")){ const m=MK.find(x=>x.n===+p.slice(4)+1); if(m) return {ex:m.parts.map(x=>[x.id]), name:"Mock "+m.n}; }
  if(p.startsWith("mock")) return {ex:D.mock[+p.slice(4)], name:"Mock "+(+p.slice(4)+1)}; const z=p==="real"?shuffle(ps.filter(x=>x.l.length>1))[0]:ps[+p.slice(1)]; return {ex:z.l.map(x=>[x.ex]), name:"Paper of "+z.d}; }
let bankBy="date";
function viewBank(){
  const one=x=>x.qd?`<div class="rowb dim"><span class="rk">${x.n}</span><span class="rt">${x.subj}</span><span class="rn">quantum dots, not this year</span></div>`:`<a class="rowb" href="#exer/b/${x.ex}"><span class="rk">${x.n}</span><span class="rt">${x.subj}</span><span class="rn">${bankBy==="date"?x.sec:x.date}</span>${S.exb[x.ex]?conf(S.exb[x.ex].r,RL[S.exb[x.ex].r]):""}</a>`;
  let html=""; if(bankBy==="date"){ const m={}; D.exam.forEach(x=>(m[x.date]=m[x.date]||[]).push(x)); html=Object.entries(m).reverse().map(([d,l])=>`<h2 class="sech">${d}</h2><div class="rows">${l.map(one).join("")}</div>`).join(""); }
  else html=D.xsecs.map(z=>{ const l=D.exam.filter(x=>x.sec===z.id); return l.length?`<h2 class="sech"><span>${z.id}</span> ${z.title}</h2><div class="rows">${l.map(one).join("")}</div>`:""; }).join("");
  render(`<h1>Question bank</h1><p class="lead">The official collection, 2021 to 2026: ${D.exam.length} problems, ${XP.length} in this year's programme. You can solve ${XP.filter(x=>S.exb[x.ex]&&S.exb[x.ex].r===2).length} alone.</p><div class="seg" id="by"><button type="button" data-k="date" class="${bankBy==="date"?"on":""}">By date</button><button type="button" data-k="sec" class="${bankBy==="sec"?"on":""}">By type</button></div>${html}`);
  $$("#by button").forEach(b=>b.onclick=()=>{ bankBy=b.dataset.k; viewBank(); });
}
function openTools(){
  const body = openPeek("Tools", `<a class="btn sm" href="#b/ch:A">Whole toolkit</a>`);
  const ys=[-4,-3,-2.5,-2,-1.5,-1,-.5,0,.5,1,1.5,2,2.5,3,3.5,4,4.5,5,6,7,8,10];
  body.innerHTML = `<div class="tool"><h3>F₁/₂ calculator</h3><p class="note">In the exam you have only the graph. Use this to check your reading, or type a value of n/N to find y.</p>
    <div class="row"><label>y = <input class="field nin" id="fy" value="1" inputmode="text" autocomplete="off"></label><span>F = <b id="fF"></b></span></div><div class="row" style="margin-top:8px"><label>F = n/N = <input class="field nin" id="fr" value="1" autocomplete="off"></label><span>y = <b id="fY"></b></span></div></div>
    <figure class="bfig"><img src="figs/ch2_F12.svg" alt="graph of F1/2"></figure>
    <div class="tw"><table class="dt"><tr><th>y</th>${ys.slice(0,11).map(y=>`<td>${y}</td>`).join("")}</tr><tr><th>F</th>${ys.slice(0,11).map(y=>`<td>${XR.F(y).toPrecision(3)}</td>`).join("")}</tr></table><table class="dt"><tr><th>y</th>${ys.slice(11).map(y=>`<td>${y}</td>`).join("")}</tr><tr><th>F</th>${ys.slice(11).map(y=>`<td>${XR.F(y).toPrecision(3)}</td>`).join("")}</tr></table></div>
    <div class="tool"><h3>Numbers</h3><ul><li>$k_BT=25.9$ meV at 300 K; $h\\nu[\\mathrm{eV}]=1240/\\lambda[\\mathrm{nm}]$; $e=1.6\\times10^{-19}$ C; $m_0=9.11\\times10^{-31}$ kg; $\\hbar=1.055\\times10^{-34}$ J s; $h=6.626\\times10^{-34}$ J s</li>
    <li>$N=2.51\\times10^{19}\\left(\\frac{m^*}{m_0}\\frac{T}{300}\\right)^{3/2}$ cm$^{-3}$</li><li>$E_1=\\dfrac{376}{(m^*/m_0)L^2}$ meV, $L$ in nm; $\\dfrac{m_0}{\\pi\\hbar^2}=4.18\\times10^{14}$ cm$^{-2}$eV$^{-1}$; times $k_BT$: $1.08\\times10^{13}$ cm$^{-2}$</li>
    <li>GaAs: $E_g=1.424$ eV, $m_c=0.067$, $m_{hh}=0.45$, $m_{lh}=0.082$, $m_v=0.473$, $\\varepsilon_r=12.9$, $N_c=4.35\\times10^{17}$, $N_v=8.2\\times10^{18}$, $n_i=2.1\\times10^6$ cm$^{-3}$</li></ul></div>`;
  math(body);
  const f=()=>{ const y=XR.parse($("#fy").value); $("#fF").textContent=isFinite(y)&&y<200?XR.F(y).toPrecision(3):"?"; const r=XR.parse($("#fr").value); $("#fY").textContent=r>0&&r<500?XR.Fi(r).toFixed(2):"?"; }; $("#fy").oninput=f; $("#fr").oninput=f; f();
}
