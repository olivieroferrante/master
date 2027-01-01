/* The periodic table: the table to look at, cards to learn it, quizzes, and "Find it on the table".
   Switched on by `elements` in courses.js; the data are in elements.js of the course folder. app.js calls viewElements.
   Progress: S.el[Z] = {b: box, due, seen, right, last, day, t}. The box goes up at most once a day, so an element counts as known after three different days. */
"use strict";
const EL = (()=>{ const d=window[C.elements]; if(!d) return null; const l=d.rows.map(r=>({z:r[0],s:r[1],en:r[2],it:r[3],m:r[4],conf:r[5],g:r[6],p:r[7],fam:r[8],st:r[9],note:r[10]})); return {list:l, by:Object.fromEntries(l.map(e=>[e.z,e])), alt:d.alt, packs:d.packs}; })();
const EFAM = {alk:["Alkali metal","metallo alcalino"],ear:["Alkaline earth metal","metallo alcalino-terroso"],tra:["Transition metal","metallo di transizione"],lan:["Lanthanide","lantanide"],act:["Actinide","attinide"],post:["Post-transition metal","metallo del blocco p"],semi:["Metalloid","semimetallo"],non:["Nonmetal","non metallo"],hal:["Halogen","alogeno"],nob:["Noble gas","gas nobile"]};
const ESTR = {bcc:"Body-centred cubic (bcc)",fcc:"Face-centred cubic (fcc)",hcp:"Hexagonal close-packed (hcp)",dhcp:"Double hexagonal close-packed",diamond:"Diamond",sc:"Simple cubic (sc)",liquid:"Liquid at room temperature",gas:"Gas at room temperature"};
const EASK = {name:"Names",sym:"Symbols",z:"Z",fam:"Family",str:"Crystal structure"};
const EBLOCK = {alk:"s",ear:"s",tra:"d",lan:"f",act:"f",post:"p",semi:"p",non:"p",hal:"p",nob:"p"};
const eblock = e => e.z<=2?"s":EBLOCK[e.fam];
const econf = c => esc(c).replace(/\^(\d+)/g,"<sup>$1</sup>");
const erec = z => S.el[z], elevel = z => { const r=erec(z); return !r?0:r.b>=3?2:1; };
const eknown = () => EL.list.filter(e=>elevel(e.z)===2).length, emet = () => EL.list.filter(e=>erec(e.z)).length;
const edue = () => { const t=endOfToday(); return EL.list.filter(e=>erec(e.z)&&erec(e.z).due<=t); };
const eorder = () => [...new Set(EL.packs.flatMap(p=>p[2]))].map(z=>EL.by[z]);
const eopt = () => Object.assign({ask:["name","sym","z"],how:"mc",which:"all",n:10}, S.elopt);
function rateEl(z, ok){ const o=erec(z)||{b:0,seen:0,right:0}, d=today(), up=ok&&o.day!==d, b=ok?Math.min(6,o.b+(up?1:0)):0;
  S.el[z]={b, seen:o.seen+1, right:o.right+(ok?1:0), last:ok, day:ok?d:o.day, due:ok&&!up?o.due:at4()+(ok?INT[b]:1)*DAY, t:Date.now()}; tick(); save(); }

// ---------- the table ----------
const ecol = e => e.z>=57&&e.z<=71 ? e.z-54 : e.z>=89&&e.z<=103 ? e.z-86 : e.g;
const erow = e => e.z>=57&&e.z<=71 ? 9 : e.z>=89&&e.z<=103 ? 10 : e.p;
function etable(mode){      // mode: block, prog, blank
  return `<div class="ptw"><div class="pt ${mode==="blank"?"blank":""}">${EL.list.map(e=>`<button type="button" class="pe ${mode==="block"?"k-"+eblock(e):mode==="prog"?"l"+elevel(e.z):""}" data-z="${e.z}" data-fam="${e.fam}" style="grid-area:${erow(e)}/${ecol(e)}" ${mode==="blank"?`aria-label="Period ${e.p}, ${e.g?"group "+e.g:"place "+(ecol(e)-2)+" of the row"}"`:`aria-label="${e.s}, ${e.it}, ${e.en}, ${e.z}"`}>${mode==="blank"?"":`<small>${e.z}</small><b>${e.s}</b>`}</button>`).join("")}<span class="pgap" style="grid-area:6/3">57 to 71</span><span class="pgap" style="grid-area:7/3">89 to 103</span><i class="psp" style="grid-area:8/1"></i></div></div>`; }
let eview="block", efam=null;
function viewElements(args){
  Q=null; if(!EL) return go404(); const a=args&&args[0];
  if(a==="learn"||a==="quiz"){ history.replaceState(null,"","#elements"); return a==="learn"?learnNext():startEQ(); }
  const met=emet(), known=eknown(), due=edue().length, left=118-met, o=eopt(), iso=examDate(C.id), days=iso?daysTo(iso):0;
  const pace = left&&days>2 ? ` To meet them all before the exam, learn ${Math.ceil(left/(days-1))} a day.` : "";
  render(`<h1>Periodic table</h1><p class="lead">For the short quiz in the exam: the symbol, the name in Italian and in English, the atomic number, and a few characteristics. ${met?`You have met <b>${met}</b> of 118 and you know <b>${known}</b>.`:""}${pace}</p>
    <div class="row"><button class="btn primary" id="eln">${left?`Learn the next ${Math.min(10,left)}`:"Repeat the weakest 10"}</button>${due?`<button class="btn" id="edu">Review ${due} due</button>`:""}<button class="btn" id="epl">Find it on the table</button></div>
    <div class="ehead"><div class="seg" id="ev"><button type="button" data-k="block" class="${eview==="block"?"on":""}">Blocks</button><button type="button" data-k="prog" class="${eview==="prog"?"on":""}">My progress</button></div>
      <p class="eleg">${eview==="block"?`<span><i class="k-s"></i>s</span><span><i class="k-p"></i>p</span><span><i class="k-d"></i>d</span><span><i class="k-f"></i>f</span>`:`<span><i class="l0"></i>New</span><span><i class="l1"></i>Learning</span><span><i class="l2"></i>Known</span>`}</p></div>
    ${etable(eview)}<p class="note eswipe">Tap an element to read about it.<span> Swipe the table to see the other side.</span></p>
    <div class="chips efam" role="group" aria-label="Show one family">${Object.entries(EFAM).map(([k,v])=>`<button type="button" class="tog ${efam===k?"on":""}" data-f="${k}" aria-pressed="${efam===k}">${v[0]}s</button>`).join("").replace("Noble gass","Noble gases")}</div>
    <div class="panel"><h2>Quiz</h2><div class="opt-row"><span>Ask me</span><div class="chips" id="eask">${Object.entries(EASK).map(([k,l])=>`<button type="button" class="tog ${o.ask.includes(k)?"on":""}" data-k="${k}" aria-pressed="${o.ask.includes(k)}">${l}</button>`).join("")}</div></div>
      <div class="opt-row"><span>Answer by</span><div class="seg" id="ehow">${[["mc","Choosing"],["write","Writing"]].map(([k,l])=>`<button type="button" data-k="${k}" class="${o.how===k?"on":""}">${l}</button>`).join("")}</div></div>
      <div class="opt-row"><span>Elements</span><div class="seg" id="ewh">${[["all","All 118"],["met","Already met"],["weak","My weak ones"]].map(([k,l])=>`<button type="button" data-k="${k}" class="${o.which===k?"on":""}">${l}</button>`).join("")}</div></div>
      <div class="opt-row"><span>How many</span><div class="seg" id="ehn">${[10,20,40].map(k=>`<button type="button" data-k="${k}" class="${o.n===k?"on":""}">${k}</button>`).join("")}</div></div>
      <div class="go"><button class="btn primary" id="eq">Start</button><span class="note">Start by choosing. Writing is harder: you type both names and the number.</span></div></div>
    <h2 class="sech">Learn it in pieces</h2><p class="note">A few minutes each. First the cards, then the questions on them. An element is known when you get it right on three different days.</p>
    <div class="rows">${EL.packs.map((p,i)=>{ const k=p[2].filter(z=>elevel(z)===2).length, m=p[2].filter(z=>erec(z)).length; return `<button type="button" class="rowb" data-p="${i}"><span class="rt"><b class="tn">${p[0]}</b><small>${p[1]}</small></span><span class="rn">${m?`${m} met, ${k} known, of ${p[2].length}`:`${p[2].length} new`}</span></button>`; }).join("")}</div>
    <h2 class="sech">How to remember Z</h2><p class="etip">Do not learn 118 numbers. Learn these fixed points, then count from the nearest one.</p>
    <div class="fsheet etips"><div class="formula"><div class="l">The tens</div><div class="eanch">${[10,20,30,40,50,60,70,80,90,100].map(z=>`<button type="button" data-ez="${z}"><b>${EL.by[z].s}</b> ${z}</button>`).join("")}</div></div><div class="formula"><div class="l">The noble gases, the end of each row</div><div class="eanch">${[2,10,18,36,54,86,118].map(z=>`<button type="button" data-ez="${z}"><b>${EL.by[z].s}</b> ${z}</button>`).join("")}</div></div><div class="formula"><div class="l">Symbols that come from Latin or German, difficult from English</div><div class="eanch">${[11,19,26,29,47,50,51,74,79,80,82].map(z=>`<button type="button" data-ez="${z}"><b>${EL.by[z].s}</b> ${EL.by[z].en}</button>`).join("")}</div></div></div>`);
  const dim=()=>$$(".pe").forEach(b=>b.classList.toggle("dim",!!efam&&b.dataset.fam!==efam)); dim();
  $$(".pe").forEach(b=>b.onclick=()=>peekEl(+b.dataset.z)); $$("[data-ez]").forEach(b=>b.onclick=()=>peekEl(+b.dataset.ez));
  const redraw=()=>{ const y=scrollY, w=$(".ptw").scrollLeft; viewElements(); scrollTo(0,y); $(".ptw").scrollLeft=w; };
  $$("#ev button").forEach(b=>b.onclick=()=>{ eview=b.dataset.k; redraw(); });
  $$(".efam .tog").forEach(b=>b.onclick=()=>{ efam=efam===b.dataset.f?null:b.dataset.f; $$(".efam .tog").forEach(x=>{ const on=x.dataset.f===efam; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on); }); dim(); });
  const set=x=>{ S.elopt=Object.assign(eopt(),x); save(); redraw(); };
  $$("#eask button").forEach(b=>b.onclick=()=>{ const k=b.dataset.k, l=o.ask.includes(k)?o.ask.filter(x=>x!==k):o.ask.concat(k); set({ask:l.length?l:[k]}); });
  $$("#ehow button").forEach(b=>b.onclick=()=>set({how:b.dataset.k})); $$("#ewh button").forEach(b=>b.onclick=()=>set({which:b.dataset.k})); $$("#ehn button").forEach(b=>b.onclick=()=>set({n:+b.dataset.k}));
  $("#eln").onclick=learnNext; $("#eq").onclick=startEQ; $("#epl").onclick=startFind; if($("#edu")) $("#edu").onclick=()=>startEQ(shuffle(edue()).slice(0,20));
  $$("[data-p]").forEach(b=>b.onclick=()=>learnEls(EL.packs[+b.dataset.p][2].map(z=>EL.by[z]), EL.packs[+b.dataset.p][0]));
  if(a==="e"&&EL.by[args[1]]) peekEl(+args[1]);
}
// one element: the tile and what to know about it
const etile = e => `<div class="etile"><small>${e.z}</small><b>${e.s}</b></div>`;
const efacts = e => `<dl class="edl">${[["Z",e.z],["Family",`${EFAM[e.fam][0]}, <i lang="it">${EFAM[e.fam][1]}</i>`],["Place",e.g?`Group ${e.g}, period ${e.p}`:`Period ${e.p}, in the row below the table`],["Configuration",econf(e.conf)],["Atomic mass",e.m+(e.m[0]==="["?" (no stable isotope)":" u")],...(e.st?[[ /liquid|gas/.test(e.st)?"State":"Structure", ESTR[e.st]]]:[])].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl><p class="enote">${esc(e.note)}.</p>`;
const ecard = e => `<div class="ecard">${etile(e)}<div class="enames"><p><span>Italian</span><b lang="it">${e.it}</b></p><p><span>English</span><b>${e.en}</b></p></div></div>${efacts(e)}`;
function peekEl(z){ const e=EL.by[z], b=openPeek(`${e.s}, element ${z}`); b.innerHTML=ecard(e)+`<div class="row" style="margin-top:22px">${z>1?`<button type="button" class="btn sm" data-g="${z-1}">${ic("back")}${EL.by[z-1].s}</button>`:""}${z<118?`<button type="button" class="btn sm" data-g="${z+1}">${EL.by[z+1].s}${ic("next")}</button>`:""}</div>`; $$("[data-g]",b).forEach(x=>x.onclick=()=>peekEl(+x.dataset.g)); }

// ---------- learn and quiz: one queue of steps, {k: card, name, sym, z, fam, str, write, wsym, wz} ----------
let ES = null;
function learnNext(){ const fresh=eorder().filter(e=>!erec(e.z)).slice(0,10); learnEls(fresh.length?fresh:EL.list.slice().sort((a,b)=>erec(a.z).b-erec(b.z).b||erec(a.z).due-erec(b.z).due).slice(0,10)); }
function learnEls(l, label){ const q=[]; for(let i=0;i<l.length;i+=5){ const c=l.slice(i,i+5); c.forEach(e=>q.push({k:"card",e})); shuffle(c).forEach(e=>q.push({k:"name",e})); shuffle(c).forEach(e=>q.push({k:"wsym",e})); } startES(q, ()=>learnEls(l,label), label||"Learned"); }
function epool(){ const o=eopt(), t=endOfToday(); if(o.which==="met") return EL.list.filter(e=>erec(e.z)); if(o.which==="weak") return EL.list.filter(e=>erec(e.z)&&(!erec(e.z).last||erec(e.z).b<2)); return EL.list; }
function startEQ(list){
  const o=eopt(), t=endOfToday(); let l=Array.isArray(list)?list:null;
  if(!l){ const p=epool(); if(!p.length){ toast(o.which==="weak"?"No weak elements now. Choose another group.":"You have not met any element yet. Learn the first ten."); return; }
    const w=e=>{ const r=erec(e.z); return r&&(!r.last||r.due<=t)?0:!r?1:2; }; l=shuffle(p).sort((a,b)=>w(a)-w(b)).slice(0,o.n); if(l.length>4) l=shuffle(l); }
  const can=(k,e)=>k==="fam"?e.z<=103&&e.z!==84:k==="str"?/^(bcc|fcc|hcp|diamond)$/.test(e.st):true, wr=o.how==="write";
  let ks=o.ask.slice(); if(wr&&ks.includes("name")&&ks.includes("z")) ks=ks.filter(k=>k!=="z");
  const q=l.map((e,i)=>{ const c=ks.filter(k=>can(k,e)), k=c.length?c[i%c.length]:"name"; return {k:wr?({name:"write",sym:"wsym",z:"wz"}[k]||k):k, e}; });
  startES(shuffle(q), ()=>startEQ(list), "Quiz");
}
function startES(q, again, label){ ES={q:q.map(x=>Object.assign({lang:Math.random()<.5?"it":"en"},x)),i:0,ok:0,n:q.filter(x=>x.k!=="card").length,wrong:[],again,label,done:false}; showES(); }
const eother = (e, l, n, skip) => { const near=x=>Math.abs(x.z-e.z), c=l.filter(x=>x!==e&&!(skip&&skip(x))), same=shuffle(c.filter(x=>x.s[0]===e.s[0]||x.s.slice(-1)===e.s.slice(-1))).slice(0,2), rest=shuffle(c.filter(x=>!same.includes(x)&&near(x)<=6)); return same.concat(rest).slice(0,n); };
const EAMB = e => e.g===12?["post"]:[34,85,6].includes(e.z)?["semi"]:["lan","act"].includes(e.fam)?["tra"]:e.fam==="post"||e.fam==="semi"?["post","semi"]:e.z===1?["alk"]:[];
function eoptions(x){ const e=x.e, k=x.k; let right, others;
  if(k==="name"){ const t=y=>`<b>${y.it}</b> <em>${y.en}</em>`; right=t(e); others=eother(e,EL.list,3).map(t); }
  else if(k==="sym"){ right=`<b>${e.s}</b>`; others=eother(e,EL.list,3).map(y=>`<b>${y.s}</b>`); }
  else if(k==="z"){ right=String(e.z); const c=[-10,-8,-3,-2,-1,1,2,3,8,10].map(d=>e.z+d).filter(n=>n>0&&n<119); others=shuffle(c).slice(0,3).map(String); }
  else if(k==="fam"){ right=EFAM[e.fam][0]; const no=EAMB(e); others=shuffle(Object.keys(EFAM).filter(f=>f!==e.fam&&!no.includes(f))).slice(0,3).map(f=>EFAM[f][0]); }
  else { right=ESTR[e.st]; others=["bcc","fcc","hcp","diamond"].filter(f=>f!==e.st).map(f=>ESTR[f]); }
  return shuffle([[right,1],...others.map(o=>[o,0])]); }
const EQT = {name:"What is this element?",sym:"What is its symbol?",z:"What is its atomic number?",fam:"What family is it in?",str:"What is its crystal structure?",write:"Write its two names and its number",wsym:"Write its symbol",wz:"Write its atomic number"};
function showES(){
  const x=ES.q[ES.i]; if(!x) return endES(); const e=x.e, head=shead(`${ES.i+1} / ${ES.q.length}`,100*ES.i/ES.q.length,"elements"); ES.answered=false;
  if(x.k==="card"){ render(`${head}<article class="work">${ecard(e)}</article><div class="actions">${ES.i?`<button class="btn" id="eprev">Back</button>`:""}<button class="btn primary" id="next">Next</button></div><p class="keys">Say the two names out loud. Space goes on</p>`,"work"); if($("#eprev")) $("#eprev").onclick=()=>{ ES.i--; showES(); }; $("#next").onclick=nextES; if($("#eprev")&&ES.q[ES.i-1].k!=="card") $("#eprev").remove(); return; }
  const bySym=!["sym","wsym"].includes(x.k), top=bySym?(["name","write"].includes(x.k)?`<div class="esym">${e.s}</div>`:`<div class="esym">${e.s}</div><p class="esub">${x.lang==="it"?e.it:e.en}</p>`):`<div class="esym nm">${x.lang==="it"?e.it:e.en}</div>`;
  const F=(id,l,a)=>`<div class="ansrow erow"><label for="${id}">${l}</label><input class="field ein" id="${id}" autocomplete="off" autocapitalize="${a||"none"}" autocorrect="off" spellcheck="false" ${id==="ez"?'inputmode="numeric"':""}><span class="fb" aria-live="polite"></span></div>`;
  const wr=x.k==="write"?F("eit","Italian")+F("een","English")+(eopt().ask.includes("z")?F("ez","Z"):""):x.k==="wsym"?F("esy","Symbol","words"):x.k==="wz"?F("ez","Z"):"";
  if(!wr) ES.opts=eoptions(x);
  render(`${head}<article class="work"><p class="where"><span>${EQT[x.k].replace(" and its number",eopt().ask.includes("z")?" and its number":"")}</span></p>${top}${wr||`<div class="opts">${ES.opts.map((o,i)=>`<button type="button" class="opt" data-o="${i}"><i>${i+1}</i><span>${o[0]}</span></button>`).join("")}</div>`}<div id="fb" aria-live="polite"></div></article>
    <div class="actions"><button class="btn" id="edk">I don't know</button>${wr?`<button class="btn primary" id="chk">Check</button>`:""}<button class="btn primary" id="next" hidden>Next</button></div>`,"work");
  $("#next").onclick=nextES; $("#edk").onclick=()=>answerES(false,-1);
  if(wr){ $("#chk").onclick=checkES; const f=$$(".ein"); f.forEach((el,i)=>el.addEventListener("keydown",ev=>{ if(ev.key!=="Enter"||ev.isComposing) return; ev.preventDefault(); if(f[i+1]&&!f[i+1].value) f[i+1].focus(); else checkES(); })); f[0].focus({preventScroll:true}); }
  else $$(".opt").forEach(b=>b.onclick=()=>{ const i=+b.dataset.o; answerES(!!ES.opts[i][1],i); });
}
function nextES(){ ES.i++; showES(); }
// writing: capitals and accents do not matter, one wrong letter in a long name passes with a warning, unless it makes another element
const enorm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
function edist(a,b){ let p=[...Array(b.length+1).keys()]; for(let i=1;i<=a.length;i++){ const c=[i]; for(let j=1;j<=b.length;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; } return p[b.length]; }
function ename(v, e, l){ const t=enorm(v), w=enorm(e[l]), other=enorm(e[l==="it"?"en":"it"]); if(!t) return [false,e[l]]; if(t===w||(EL.alt[e.s]||[]).includes(t)) return [true,"Right"];
  if(t===other) return [false,`${e[l]}. You wrote the ${l==="it"?"English":"Italian"} name`]; const o=EL.list.find(y=>y!==e&&(enorm(y.it)===t||enorm(y.en)===t)); if(o) return [false,`${e[l]}. You wrote element ${o.z}, ${o.s}`];
  return w.length>=6&&edist(t,w)===1?[true,`Accepted, but it is written ${e[l]}`]:[false,e[l]]; }
function checkES(){ if(ES.answered) return; const e=ES.q[ES.i].e; if($$(".ein").every(i=>!i.value.trim())){ toast("Write an answer, or tap I don't know."); return; } let all=true;
  const put1=(id,r)=>{ const i=$("#"+id); if(!i) return; const row=i.closest(".ansrow"); row.classList.add(r[0]?"ok":"no"); $(".fb",row).textContent=r[1]; if(!r[0]) all=false; };
  if($("#eit")) put1("eit",ename($("#eit").value,e,"it")); if($("#een")) put1("een",ename($("#een").value,e,"en")); if($("#ez")){ const n=$("#ez").value.trim(); put1("ez",[n===String(e.z),n===String(e.z)?"Right":String(e.z)]); }
  if($("#esy")){ const v=$("#esy").value.trim(), ok=v.toLowerCase()===e.s.toLowerCase(), o=EL.list.find(y=>y.s.toLowerCase()===v.toLowerCase()); put1("esy",[ok,ok?(v===e.s?"Right":`Right, but write it ${e.s}`):e.s+(o?`. ${o.s} is ${o.it}`:"")]); }
  answerES(all,null); }
function answerES(ok, i){
  if(ES.answered) return; ES.answered=true; const x=ES.q[ES.i], e=x.e; rateEl(e.z,ok); if(!x.again){ if(ok) ES.ok++; else if(!ES.wrong.includes(e)) ES.wrong.push(e); }
  if(!ok) ES.q.splice(Math.min(ES.q.length,ES.i+4),0,{k:x.k,e,lang:x.lang,again:1});            // it comes back a few questions later
  $$(".opt").forEach((b,k)=>{ b.disabled=true; if(ES.opts[k][1]) b.classList.add("right"); else if(k===i) b.classList.add("wrong"); }); $$(".ein").forEach(f=>f.readOnly=true);
  $("#fb").innerHTML=`<div class="explain ${ok?"good":"bad"}"><b class="v">${ok?"Right.":"Not yet. It comes back in a moment."}</b><p class="eans"><b>${e.s}</b> ${e.z}, <span lang="it">${e.it}</span>, ${e.en}. ${x.k==="fam"?EFAM[e.fam][0]+". ":x.k==="str"?ESTR[e.st]+". ":""}</p>${esc(e.note)}.</div>`;
  $("#edk").hidden=true; if($("#chk")) $("#chk").hidden=true; const n=$("#next"); n.hidden=false; if(document.activeElement) document.activeElement.blur(); if(FOCUSABLE) n.focus({preventScroll:true}); $("#fb").scrollIntoView({block:"nearest",behavior:"smooth"});
}
function endES(){ const w=ES.wrong, a=ES.again; render(doneCard(ES.ok,ES.n,ES.ok===ES.n?"All right":ES.ok>=.7*ES.n?"Good":"They will come back",`At the first try. You have met ${emet()} of 118 elements, and ${edue().length?plural(edue().length,"element")+" "+(edue().length===1?"is":"are")+" due today":"nothing more is due today"}.`,`${emet()<118?`<button class="btn primary" id="enx">Learn the next ones</button>`:""}<button class="btn" id="again">Once more</button><a class="btn" href="#elements" id="eback">The table</a>`)+(w.length?`<h2 class="sech">Look at these again</h2><div class="rows">${w.map(e=>`<button type="button" class="rowb" data-ez="${e.z}"><span class="rk">${e.s}</span><span class="rt">${e.it}, ${e.en}</span><span class="rn">Z = ${e.z}</span></button>`).join("")}</div>`:""));
  if($("#enx")) $("#enx").onclick=learnNext; again("again",a); again("eback",()=>viewElements()); $$("[data-ez]").forEach(b=>b.onclick=()=>peekEl(+b.dataset.ez)); }

// ---------- find it on the empty table ----------
let EF = null;
function startFind(){ const m=EL.list.filter(e=>erec(e.z)), l=shuffle(m.length>=10?m:EL.list.filter(e=>e.z<=36)).slice(0,10); EF={l,i:0,ok:0,miss:0,filled:{}};
  render(`${shead("1 / 10",0,"elements")}<article class="work efind"><p class="where"><span>Tap its place on the table</span></p><div class="esym nm" id="efq"></div><p class="emsg" id="efm" aria-live="polite"></p>${etable("blank")}</article>`,"work"); $$(".pe").forEach(b=>b.onclick=()=>tapFind(b)); askFind(); }
function askFind(){ const e=EF.l[EF.i]; if(!e){ tick(); save(); return render(doneCard(EF.ok,EF.l.length,EF.ok>=8?"You know your way":"Keep looking at the table","Found at the first tap. The game uses the elements you have met, or the first 36 if they are few.",`<button class="btn primary" id="again">Play again</button><a class="btn" href="#elements" id="eback">The table</a>`)), again("again",startFind), again("eback",()=>viewElements()); }
  EF.miss=0; EF.lock=false; $("#efq").innerHTML=`${e.s} <small><span lang="it">${e.it}</span>, ${e.en}</small>`; $(".pos").textContent=`${EF.i+1} / ${EF.l.length}`; $(".pbar i").style.width=100*EF.i/EF.l.length+"%"; }
function tapFind(b){ if(EF.lock||b.classList.contains("got")) return; const e=EF.l[EF.i], t=EL.by[b.dataset.z], show=(x,c)=>{ const el=$(`.pe[data-z="${x.z}"]`); el.innerHTML=`<small>${x.z}</small><b>${x.s}</b>`; el.classList.add("got",c); return el; };
  if(t===e){ show(e,EF.miss?"l1":"l2"); if(!EF.miss) EF.ok++; $("#efm").textContent=`Yes. Number ${e.z}.`; EF.lock=true; EF.i++; setTimeout(()=>{ if(cur==="elements"&&$("#efq")) askFind(); },700); }
  else { EF.miss++; if(EF.miss<3){ b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); setTimeout(()=>b.classList.remove("shake"),400); $("#efm").textContent=`That is ${t.s}, ${t.it}, number ${t.z}. ${t.z<e.z?"Go further.":"Go back."}`; } else { const el=show(e,"miss"); el.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"}); $("#efm").textContent=`It is here, number ${e.z}.`; EF.lock=true; EF.i++; setTimeout(()=>{ if(cur==="elements"&&$("#efq")) askFind(); },1900); } } }

document.addEventListener("keydown", ev=>{ if(cur!=="elements"||peekOpen()||ev.metaKey||ev.ctrlKey||ev.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)||$("#find.on")||!ES||!$(".work")) return;
  if(/^[1-4]$/.test(ev.key)&&!ES.answered&&$(`.opt[data-o="${ev.key-1}"]`)) $(`.opt[data-o="${ev.key-1}"]`).click();
  else if((ev.key===" "||ev.key==="Enter")&&$("#next")&&!$("#next").hidden&&!(ev.target.closest&&ev.target.closest("button,a"))){ ev.preventDefault(); $("#next").click(); } });
