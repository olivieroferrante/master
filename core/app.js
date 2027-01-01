/* The course page: one engine for every course.
   Content comes from the course folder (data.js, drill.js, book.js, lab.js, exer.js, mocks.js), the exam from exam.js.
   Match, Progress, saved items and notes are in plus.js. */
"use strict";
const C = courseById[document.documentElement.dataset.course], G = C.globals;
const D = window[G.data], DR = window[G.drill] || {items:[], macros:{}}, LAB = window[G.lab] || null, XR = G.exer ? window[G.exer] : null;
const KEY = C.keys.progress, INT = [0,1,2,4,8,16,32];           // days between reviews, by box
const by = l => Object.fromEntries((l||[]).map(x=>[x.id,x]));
const topicById=by(D.topics), mcqById=by(D.mcq), tfById=by(D.tf), drillById=by(DR.items), exById=by(D.ex), secById=by(D.xsecs);
const KINDS = {S:"Say it", D:"Derive it", C:"Check", L:"Connect", E:"Exam"};
const FOCUSABLE = matchMedia("(hover:hover)").matches;
put("master-last", C.id);

// ---------- the frame of the page ----------
const MODES = {
  home:["Today","home"], book:["Book","book","Every chapter, equation and figure"], lab:["Lab","lab",`${LAB?LAB.sims.length:0} simulations to play with`], formulas:["Formulas","formulas",`${D.formulas.length} results, shown or hidden`], elec:C.extra?[C.extra.name,"circuit",C.extra.desc]:null, elements:["Periodic table","table","118 elements: symbols, names, Z"],
  drill:["Drill","drill",`${DR.items.length} prompts, repeated at the right time`], exer:["Exercises","exer",XR?`${XR.gens.length} types with new numbers every time`:""], review:["Mistakes","review","What you answered wrong, to fix"], saved:["Saved and notes","mark","What you want to see again, and your notes"],
  quiz:["Quiz","quiz",`${D.mcq.length} questions with four answers`], flash:["Cards","flash",`${D.flash.length} short cards`], lightning:["Lightning","lightning","True or false in 60 seconds"], build:["Build","build",`${DR.items.filter(x=>x.o).length} derivations to put in order`], match:["Match","match",`${(D.match||[]).length} formulas and their names, against the clock`],
  exam:["Exam simulation","exam",C.exam], bank:["Question bank","bank","The official questions, with answers"], stats:["Progress","stats","Weak topics, reviews to come, past simulations"] };
const GROUPS = [["learn","Learn",["book","lab","formulas",...(C.extra?["elec"]:[]),...(C.elements?["elements"]:[])]],["train","Train",["drill",...(XR?["exer"]:[]),"review","saved"]],["play","Play",["lightning","match","flash","quiz","build"]],["examg","Exam",["exam","bank","stats"]]];
const groupOf = v => (GROUPS.find(g=>g[2].includes(v))||["home"])[0];
document.documentElement.style.cssText += ";"+paletteVars(C.palette);
$("#shell").innerHTML = `<a class="skip" href="#app">Skip to content</a>
<aside class="rail"><a class="rback" href="../index.html">${ic("back")}All courses</a><a class="rtitle" href="#home">${esc(C.name)}</a>
  <nav aria-label="Course"><a href="#home" data-v="home">${ic("home")}Today</a>${GROUPS.map(g=>`<h2>${g[1]}</h2>${g[2].map(m=>`<a href="#${m}" data-v="${m}">${ic(MODES[m][1])}${MODES[m][0]}<b class="pill" data-n="${m}"></b></a>`).join("")}`).join("")}</nav>
  <div class="rfoot"><button type="button" data-search>${ic("search")}Search</button><button type="button" id="keysb">${ic("keys")}Keys</button><a href="../index.html#settings">${ic("gear")}<span>Settings<small class="syncst"></small></span></a></div></aside>
<header class="cbar"><a class="iconbtn" href="../index.html" aria-label="All courses">${ic("back")}</a><a class="ctitle" href="#home">${esc(C.name)}</a><button type="button" class="iconbtn" data-search aria-label="Search">${ic("search")}</button></header>
<main id="app" tabindex="-1"></main>
<div id="group" hidden></div>
<nav class="tabs" aria-label="Course"><a href="#home" data-g="home">${ic("home")}<span>Today</span></a>${GROUPS.map(g=>`<button type="button" data-g="${g[0]}" aria-expanded="false">${ic(g[0]==="examg"?"exam":g[0])}<span>${g[1]}</span><b class="pill" data-gn="${g[0]}"></b></button>`).join("")}</nav>`;
const app = $("#app"); $("#keysb").onclick=()=>openKeys();
function closeGroup(){ const g=$("#group"); g.hidden=true; $$(".tabs button").forEach(b=>b.setAttribute("aria-expanded","false")); }
$$(".tabs button").forEach(b=>b.onclick=()=>{ const g=$("#group"), was=b.getAttribute("aria-expanded")==="true"; closeGroup(); if(was) return; const d=GROUPS.find(x=>x[0]===b.dataset.g);
  g.innerHTML=`<div class="gback"></div><div class="gpanel" role="dialog" aria-label="${d[1]}">${d[2].map(m=>`<a href="#${m}">${ic(MODES[m][1])}<span><b>${MODES[m][0]}</b><small>${MODES[m][2]}</small></span></a>`).join("")}</div>`; g.hidden=false; b.setAttribute("aria-expanded","true"); $(".gback",g).onclick=closeGroup;
  $$("a",g).forEach(a=>a.onclick=()=>{ closeGroup(); if(a.getAttribute("href")===location.hash) route(); }); });

// ---------- state ----------
const blank = () => Object.assign(blankState(), {sel:D.topics.map(t=>t.id)});
let S = Object.assign(blank(), load(KEY, {}));
function tidy(){ if(!Array.isArray(S.sel)) S.sel=D.topics.map(t=>t.id);           // topics added later are selected by default
  D.topics.forEach(t=>{ if(!S.seenTopics || !S.seenTopics.includes(t.id)){ if(!S.sel.includes(t.id)) S.sel.push(t.id); } }); S.seenTopics = D.topics.map(t=>t.id); }
tidy();
let full=false;
function store(){ if(!put(KEY,S) && !full){ full=true; toast("This browser is not saving your progress. Check that you are not in private browsing."); } }
function save(){ S.ts = Date.now(); store(); updateBadge(); schedulePush(); }

// ---------- helpers ----------
const tx = C.plainText ? esc : (s => s);
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
const MACROS = Object.assign({}, DR.macros||{});
function math(el){ if(!window.renderMathInElement){ setTimeout(()=>math(el),60); return; }
  window.renderMathInElement(el,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false,macros:Object.assign({},MACROS)});
  // on the iPhone a long formula inside a sentence scrolls by itself, and does not widen the page
  if(innerWidth<=860) $$(".katex",el).forEach(k=>{ if(k.closest(".katex-display")) return; const b=k.closest("p,li,td,div"); if(b&&k.offsetWidth>b.clientWidth+1) k.classList.add("wide"); }); }
function katexBlock(el, tex){ if(!window.katex){ setTimeout(()=>katexBlock(el,tex),60); return; } try{ window.katex.render(tex, el, {displayMode:true, throwOnError:false, macros:Object.assign({},MACROS)}); }catch(e){ el.textContent = tex; } }
const sel = () => S.sel.length ? S.sel : D.topics.map(t=>t.id);
const inSel = x => sel().includes(x.t);
let shownChapter = null, headArt = null;
// focus: "work" for a session (the iPhone hides its bars), "stage" for the 60-second game
function render(html, focus){ shownChapter=null; if(headArt){ headArt.stop(); headArt=null; } document.body.classList.toggle("focus",!!focus); document.body.classList.toggle("stage",focus==="stage"); app.innerHTML=html; math(app); window.scrollTo(0,0); }
const today = () => dayKey(new Date());
function tick(){ const k=today(); S.days[k]=(S.days[k]||0)+1; }
const kindTag = k => `<span class="ktag">${KINDS[k]}</span>`;
const star = s => s ? `<span class="star" title="Close to the exam">★</span>` : "";
const tname = x => esc(topicById[x.t]?topicById[x.t].name:x.t);
// top line of every session: stop, progress, position
const shead = (pos, pct, exit, extra) => `<div class="shead"><button type="button" class="iconbtn" data-exit="${exit}" aria-label="Stop">${ic("close")}</button><div class="pbar"><i style="width:${pct}%"></i></div>${extra||""}<span class="pos">${pos}</span></div>`;
document.addEventListener("click", e=>{ const b=e.target.closest("[data-exit]"); if(b){ const h="#"+b.dataset.exit; DS=null; if(location.hash===h) route(); else location.hash=h; } const t=e.target.closest("[data-tools]"); if(t){ e.preventDefault(); openTools(); } });
const toolsBtn = () => typeof openTools==="function" ? `<button class="btn sm" type="button" data-tools>${ic("tools")}Constants and calculator</button>` : "";
const again = (id, fn) => { const b=$("#"+id); if(b) b.onclick=e=>{ e.preventDefault(); fn(); }; };
const doneCard = (big, of, title, text, btns) => `<div class="done"><p class="big">${big}${of!=null?`<small> / ${of}</small>`:""}</p><h1>${title}</h1><p class="lead">${text}</p><div class="row">${btns}</div></div>`;

function updateBadge(){ const n=Object.keys(S.wrong).length, d=dueDrill().length; const set=(k,v)=>$$(k).forEach(e=>e.textContent=v||""); set('[data-n=review]',n); set('[data-n=drill]',d); set('[data-gn=train]',d); }
function topicMastery(tid){
  const f=l=>(l||[]).filter(x=>x.t===tid), m=f(D.mcq), c=f(D.flash), t=f(D.tf), d=f(DR.items), xb=f(D.ex), ng=XR?f(XR.gens):[];
  const total = m.length+c.length+t.length+d.length+2*xb.length+2*ng.length; let got=0;
  m.forEach(x=>{ if(S.mcq[x.id]&&S.mcq[x.id].last) got++; }); t.forEach(x=>{ if(S.tf[x.id]&&S.tf[x.id].last) got++; });
  c.forEach(x=>{ if((S.flash[x.id]||0)>=3) got++; }); d.forEach(x=>{ if(S.drill[x.id]&&S.drill[x.id].b>=3) got++; });
  xb.forEach(x=>{ if(S.exb[x.id]&&S.exb[x.id].r===2) got+=2; }); ng.forEach(x=>{ if(S.num[x.id]&&S.num[x.id].run>=2) got+=2; });
  return total ? got/total : 0;
}
function record(kind, id, ok){ const r=S[kind][id]||{seen:0,right:0,last:false}; r.seen++; if(ok) r.right++; r.last=ok; r.t=Date.now(); S[kind][id]=r; if(ok) delete S.wrong[id]; else S.wrong[id]=1; tick(); save(); }
function prioritise(list, st){ const a=[],b=[],c=[]; list.forEach(x=>{ const r=st[x.id]; if(!r) a.push(x); else if(!r.last) b.push(x); else c.push(x); }); return shuffle(b).concat(shuffle(a), shuffle(c)); }

// ---------- spaced repetition ----------
function drillPool(){ const o=S.dopt; return DR.items.filter(x=>inSel(x) && o.kinds.includes(x.k) && (!o.star || x.s)); }
function dueDrill(pool){ const e=endOfToday(); return (pool||DR.items).filter(x=>S.drill[x.id] && S.drill[x.id].due<=e); }
function newDrill(pool){ return (pool||DR.items).filter(x=>!S.drill[x.id]); }
function nextBox(b, r){ if(r===0) return 0; if(r===1) return Math.max(1,b); if(r===2) return Math.min(6,b+1); return Math.min(6,b+2); }   // again, hard, good, easy
function interval(b, r){ if(r===0) return 0; if(r===1) return Math.max(1, Math.round(INT[Math.max(1,b)]/2)); return INT[nextBox(b,r)]; }
const at4 = () => { const d=new Date(); d.setHours(4,0,0,0); return d.getTime(); };
function rateDrill(id, r){ const o=S.drill[id]||{b:0,n:0,lapses:0}; S.drill[id]={b:nextBox(o.b,r), n:o.n+1, lapses:o.lapses+(r===0?1:0), due:r===0?Date.now():at4()+interval(o.b,r)*DAY, last:Date.now()}; tick(); save(); }
const fmtDays = d => d===0 ? "again now" : d===1 ? "tomorrow" : `in ${d} days`;

// ---------- TODAY ----------
// the things to do today for this course, from the To do page of the home
function todoBox(){ if(typeof taskList!=="function") return ""; const now=today(), l=taskList(C.id).filter(x=>x.day===now||x.day<now&&!x.done), all=`<a href="../index.html#todo/${C.id}">${l.length?"All the days":"Plan your days"}</a>`;
  return `<section class="ctodo"><div class="hrow"><h2>To do today</h2>${all}</div>${l.length?`<ul class="tasks">${l.map(x=>taskRow(x,{day:x.day<now})).join("")}</ul>`:`<p class="note">Nothing planned for today.</p>`}</section>`; }
function viewHome(){
  const pool=drillPool(), due=dueDrill(pool).length, nw=newDrill(pool).length, ex=examText(C.id), learned=DR.items.filter(x=>S.drill[x.id]&&S.drill[x.id].b>=3).length;
  const ans=Object.values(S.mcq).concat(Object.values(S.tf)), seen=ans.reduce((s,r)=>s+r.seen,0), right=ans.reduce((s,r)=>s+r.right,0), st=streakOf(S.days), wr=Object.keys(S.wrong).length;
  const facts=[[learned,DR.items.length,"drill prompts you know well"], ...(typeof examFacts==="function"?examFacts():[]), ...(seen?[[Math.round(100*right/seen)+"%",null,`right answers in quiz and lightning, out of ${seen}`]]:[]), ...(st>1?[[st,null,"days in a row"]]:[])];
  render(`<section class="chead" style="view-transition-name:poster-${C.id}"><canvas class="art" aria-hidden="true"></canvas><h1 class="ctit">${C.words.map(w=>`<span>${w}</span>`).join(" ")}</h1>
      <div class="cfoot"><p class="pfacts">${ex?`<b>${ex}</b>`:`<a class="setdate" href="../index.html#plan/${C.id}">Set the exam date</a>`}<span>${due?`${plural(due,"review")} due`:"No reviews due"}, ${nw} new ${nw===1?"prompt":"prompts"} waiting</span></p><a class="btn onposter" href="#today">Study now</a></div></section>
    <div class="homegrid">${todoBox()}<section><div class="hrow"><h2>Topics</h2><div class="row"><button class="btn sm" id="all">Tick all</button><button class="btn sm" id="none">Untick all</button></div></div><p class="note">Study, games and exercises use only the ticked topics.</p>
        <ul class="topics">${D.topics.map(t=>{ const on=S.sel.includes(t.id), m=Math.round(topicMastery(t.id)*100); return `<li class="${on?"":"off"}"><label><input type="checkbox" data-t="${t.id}" ${on?"checked":""}><span><b>${esc(t.name)}</b><small>${esc(t.ch)}</small></span></label><span class="tbar" role="img" aria-label="${m}% learned"><i style="width:${m}%"></i></span><em>${m}%</em></li>`; }).join("")}</ul></section>
      <section class="side"><h2>How it is going</h2><dl class="facts">${facts.map(f=>`<div><dt>${f[0]}${f[1]!=null?`<small> of ${f[1]}</small>`:""}</dt><dd>${f[2]}</dd></div>`).join("")}</dl>
        <p class="note"><a href="#stats">See all your progress</a></p>
        <h2>The exam</h2>${paceText()}<p>${typeof EXAM_LEAD==="string"?EXAM_LEAD:esc(C.exam)}</p>
        <h2>Next</h2><ul class="next">${S.bookAt?`<li><a href="#book/${encodeURIComponent(S.bookAt.ch)}${S.bookAt.id?"/"+encodeURIComponent(S.bookAt.id):""}">Read on: ${esc(S.bookAt.t||"the book")}</a></li>`:`<li><a href="#book">Open the book</a></li>`}${wr?`<li><a href="#review">Fix ${plural(wr,"mistake")}</a></li>`:""}${XR?`<li><a href="#exer">Do an exercise with new numbers</a></li>`:""}${C.elements?`<li><a href="#elements">Learn the periodic table</a></li>`:""}<li><a href="#lightning/go">Play Lightning for 60 seconds</a></li>${savedKeys().length?`<li><a href="#saved">Look at the ${plural(savedKeys().length,"thing")} you saved</a></li>`:""}</ul>
        <p class="note foot">${syncOn()?`<span class="syncst"></span>`:`Progress is only on this device. <a href="../index.html#settings">Sync it with your other devices</a>`}<br><button type="button" class="link" id="reset">Erase the progress of this course</button></p></section></div>`);
  const cv=$(".chead .art"), h=$(".chead"); headArt=ART.mount(cv,C.art,C.palette,{host:h, zone:H=>innerWidth<=860?[$(".ctit").offsetTop+$(".ctit").offsetHeight, H-$(".cfoot").offsetHeight]:[0, H-$(".cfoot").offsetHeight]});
  $$("[data-task]",app).forEach(li=>$("input",li).onchange=e=>{ setTask(li.dataset.task,{done:e.target.checked?1:0}); li.classList.toggle("done",e.target.checked); });
  $$("[data-t]",app).forEach(i=>i.onchange=()=>{ const id=i.dataset.t; S.sel=i.checked?S.sel.concat(id):S.sel.filter(x=>x!==id); save(); i.closest("li").classList.toggle("off",!i.checked); });
  $("#all").onclick=()=>{ S.sel=D.topics.map(t=>t.id); save(); viewHome(); }; $("#none").onclick=()=>{ S.sel=[]; save(); $$("[data-t]",app).forEach(i=>{ i.checked=false; i.closest("li").classList.add("off"); }); toast("Tick the topics you want. With none ticked, all of them are used."); };
  $("#reset").onclick=()=>{ if(confirm(`Erase all the progress of ${C.name}${syncOn()?" on every synced device":""}? The other courses are not touched. This can't be undone.`)){ S=blank(); S.seenTopics=D.topics.map(t=>t.id); S.epoch=Date.now(); put(KEY+"-elec",null); save(); route(); } };
  syncLabel();
}
function viewToday(){ history.replaceState(null,"","#drill"); cur="drill"; const s=buildDrillSession(); if(s.length) startDrill(s,"Today"); else { toast("Nothing is due and nothing is new on your ticked topics."); viewDrill(); } }

// ---------- DRILL ----------
let DS = null, pendingDrill = null;
function goDrill(items, label){ pendingDrill={items,label}; if(location.hash==="#drill") viewDrill(); else location.hash="#drill"; }
function buildDrillSession(){ const pool=drillPool(), n=S.dopt.n, due=dueDrill(pool).sort((a,b)=>S.drill[a.id].due-S.drill[b.id].due); return due.slice(0,n).concat(newDrill(pool).slice(0, Math.max(0, n-due.length))); }
const chLabel = c => { const it=DR.items.find(x=>x.ch===c); return /^\d+$/.test(c) ? `<b>${c}</b> ${esc(it.chap)}` : `<b>${esc(c)}</b> ${esc(it.chap)}`; };
function viewDrill(args){
  if(pendingDrill){ const p=pendingDrill; pendingDrill=null; return startDrill(p.items, p.label); }
  if(args && args[0] && drillById[args[0]]) return startDrill([drillById[args[0]]], "One prompt");
  const o=S.dopt, pool=drillPool(), chapters=[...new Set(DR.items.map(x=>x.ch))];
  render(`<h1>Drill</h1><p class="lead">Read the prompt, answer out loud or on paper, then compare and rate yourself. What you miss comes back tomorrow, what you know comes back later and later.</p>
    <div class="panel"><div class="opt-row"><span>Kinds</span><div class="chips" id="kinds">${Object.entries(KINDS).map(([k,l])=>`<button type="button" class="tog ${o.kinds.includes(k)?"on":""}" data-k="${k}" aria-pressed="${o.kinds.includes(k)}">${l}</button>`).join("")}</div></div>
      <div class="opt-row"><span>How many</span><div class="seg" id="n">${[10,20,40].map(k=>`<button type="button" data-n="${k}" class="${o.n===k?"on":""}">${k}</button>`).join("")}</div></div>
      <label class="opt-row"><span>Only ★</span><span class="row"><input type="checkbox" id="star" ${o.star?"checked":""}> the prompts closest to the exam</span></label>
      <div class="go"><button class="btn primary" id="go" ${pool.length?"":"disabled"}>Start</button><span class="note">${plural(pool.length,"prompt")} on your topics: ${dueDrill(pool).length} due, ${newDrill(pool).length} new</span></div></div>
    <h2 class="sech">One chapter, in the order of the book</h2><div class="rows">${chapters.map(c=>{ const it=DR.items.filter(x=>x.ch===c), done=it.filter(x=>S.drill[x.id]).length; return `<button type="button" class="rowb" data-ch="${esc(c)}"><span class="rt">${chLabel(c)}</span><span class="rn">${done} of ${it.length}</span></button>`; }).join("")}</div>`);
  $$("#kinds button").forEach(b=>b.onclick=()=>{ const k=b.dataset.k; o.kinds=o.kinds.includes(k)?o.kinds.filter(x=>x!==k):o.kinds.concat(k); if(!o.kinds.length) o.kinds=[k]; save(); viewDrill(); });
  $("#star").onchange=e=>{ o.star=e.target.checked; save(); viewDrill(); }; $$("#n button").forEach(b=>b.onclick=()=>{ o.n=+b.dataset.n; save(); viewDrill(); });
  $("#go").onclick=()=>{ const s=buildDrillSession(); if(!s.length){ toast("Nothing is due and nothing is new with these choices."); return; } startDrill(s,"Session"); };
  $$("button[data-ch]").forEach(b=>b.onclick=()=>startDrill(DR.items.filter(x=>x.ch===b.dataset.ch), "Chapter "+b.dataset.ch));
}
function startDrill(items, label){ DS={items:items.slice(), i:0, label:label||"Session", counts:[0,0,0,0], requeued:{}, t0:Date.now()}; showDrill(false); }
const HINT = {S:"Say it out loud, in full sentences, as if to a friend. Stop where you hesitate.", D:"Write the derivation on paper from the start, without looking.", C:"Answer in one or two sentences, with the number or the reason.", L:"Say the link in a few sentences: what is the same, what is different.", E:"Say or write the plan of the answer: the points, the sketches, the key formulas."};
function showDrill(revealed){
  const x=DS.items[DS.i]; if(!x) return drillEnd(); const r=S.drill[x.id], box=r?r.b:0;
  render(`${shead(`${DS.i+1} / ${DS.items.length}`, 100*DS.i/DS.items.length, "drill", DS.last&&!revealed?undoBtn:"")}
    <article class="work drillcard"><p class="where">${kindTag(x.k)} ${star(x.s)} <span>${tname(x)}</span>${saveBtn("d:"+x.id)}</p><div class="question">${x.q}</div>
      ${revealed?`${DS.att?`<details class="scratch" open><summary>Your attempt</summary><div class="att">${esc(DS.att)}</div></details>`:""}<div class="dans">${x.a}</div>${drillExtras(x)}${noteBox("d:"+x.id)}<p class="dsec">${esc(x.id)}, ${x.sec}</p>`
        :`<p class="note">${HINT[x.k]}</p><details class="scratch"><summary>Write your attempt here</summary><textarea class="notes" id="att" placeholder="Your answer, or the outline of the derivation">${esc(DS.att||"")}</textarea></details>`}</article>
    <div class="actions ${revealed?"rates":""}">${revealed?[0,1,2,3].map(k=>`<button type="button" class="rate r${k}" data-r="${k}"><b>${["Again","Hard","Good","Easy"][k]}</b><small>${fmtDays(interval(box,k))}</small></button>`).join("") : `<button class="btn" id="skipd">Skip</button><button class="btn primary" id="show">Show the answer</button>`}</div>
    <p class="keys">${revealed?"Keys 1 to 4 rate the answer":"Space shows the answer"}</p>`, "work");
  if($("#undo")) $("#undo").onclick=undoD;
  if(revealed) $$(".rate").forEach(b=>b.onclick=()=>rateD(+b.dataset.r));
  else { $("#show").onclick=()=>{ const a=$("#att"); DS.att=a?a.value:""; showDrill(true); }; $("#skipd").onclick=()=>{ DS.att=""; DS.last=null; DS.i++; showDrill(false); }; }
}
const undoBtn = `<button type="button" class="iconbtn" id="undo" aria-label="Undo the last rating" title="Undo the last rating (U)">${ic("undo")}</button>`;
// go back to the prompt before, as it was before the rating
function undoD(){ const u=DS&&DS.last; if(!u) return; if(u.old) S.drill[u.id]=Object.assign({},u.old,{last:Date.now()}); else delete S.drill[u.id]; const k=today(); if(S.days[k]) S.days[k]--; DS.counts[u.r]--; if(u.added){ DS.items.pop(); delete DS.requeued[u.id]; } DS.i=u.i; DS.att=u.att; DS.last=null; save(); showDrill(true); toast("Rate it again."); }
function rateD(r){ const x=DS.items[DS.i]; DS.last={id:x.id,r,i:DS.i,att:DS.att||"",added:r===0&&!DS.requeued[x.id],old:S.drill[x.id]?Object.assign({},S.drill[x.id]):null}; rateDrill(x.id,r); DS.counts[r]++; if(r===0 && !DS.requeued[x.id]){ DS.requeued[x.id]=1; DS.items.push(x); } DS.att=""; DS.i++; showDrill(false); }
function drillEnd(){
  const c=DS.counts, tot=c.reduce((a,b)=>a+b,0), mins=Math.max(1,Math.round((Date.now()-DS.t0)/60000)), e=endOfToday(), tm=DR.items.filter(x=>S.drill[x.id]&&S.drill[x.id].due<=e+DAY&&S.drill[x.id].due>e).length;
  render(doneCard(c[2]+c[3], tot, tot?"Session done":"Nothing rated", tot?`${c[3]} easy, ${c[2]} good, ${c[1]} hard, ${c[0]} to repeat, in ${plural(mins,"minute")}. Tomorrow ${tm===1?"1 prompt comes":tm+" prompts come"} back.`:"You skipped every prompt.", `<button class="btn primary" id="again">Another session</button><a class="btn" href="#build/go">Build a derivation</a>${DS.last?`<button class="btn" id="undo">Undo the last rating</button>`:""}<a class="btn" href="#home">Today</a>`));
  if($("#undo")) $("#undo").onclick=undoD; again("again",()=>{ const s=buildDrillSession(); if(s.length) startDrill(s); else viewDrill(); });
}

// ---------- BUILD: put the steps in order ----------
let B = null;
const buildPick = (pool, not) => { const l=pool.filter(x=>!not||x.id!==not), a=l.filter(x=>!S.order[x.id]), b=l.filter(x=>S.order[x.id]&&S.order[x.id].last>0), c=l.filter(x=>S.order[x.id]&&S.order[x.id].last===0); return shuffle(b).concat(shuffle(a),shuffle(c))[0]; };
function viewBuild(args){
  const pool=DR.items.filter(x=>x.o&&inSel(x)); if(args&&args[0]==="go"){ history.replaceState(null,"","#build"); const p=buildPick(pool.filter(x=>x.k==="D"))||buildPick(pool); if(p) return startBuild(p); }
  render(`<h1>Build</h1><p class="lead">A derivation or an exam plan, cut into steps and shuffled. Tap the steps in the right order. Before each tap, say why that step comes next.</p>
    <div class="panel"><div class="opt-row"><span>What</span><div class="seg" id="kind"><button type="button" data-k="D" class="on">Derivations</button><button type="button" data-k="E">Exam plans</button><button type="button" data-k="*">Both</button></div></div><div class="go"><button class="btn primary" id="go" ${pool.length?"":"disabled"}>Start</button><span class="note">${pool.length} on your topics, ${pool.filter(x=>S.order[x.id]).length} already built</span></div></div>
    <h2 class="sech">Or pick one</h2><div class="rows">${pool.map(x=>{ const r=S.order[x.id]; return `<button type="button" class="rowb" data-id="${x.id}"><span class="rt read">${x.q.replace(/<\/?p>/g,"")}</span>${r?`<span class="conf ${r.last===0?"c2":r.last<=2?"c1":"c0"}">${r.last===0?"perfect":plural(r.last,"mistake")}</span>`:""}</button>`; }).join("")}</div>`);
  let kind="D"; $$("#kind button").forEach(b=>b.onclick=()=>{ kind=b.dataset.k; $$("#kind button").forEach(z=>z.classList.toggle("on",z===b)); });
  $("#go").onclick=()=>{ const p=buildPick(pool.filter(x=>kind==="*"||x.k===kind)); if(p) startBuild(p); else toast("No plans of this kind on your topics."); };
  $$(".rowb").forEach(b=>b.onclick=()=>startBuild(drillById[b.dataset.id]));
}
function startBuild(x){ const n=x.o.steps.length; let order=shuffle([...Array(n).keys()]); if(n>1&&order.every((v,i)=>v===i)) order=order.reverse(); B={x,order,placed:[],errors:0,done:false}; showBuild(); }
function showBuild(flash){
  const x=B.x, n=x.o.steps.length, y=window.scrollY, first=!$(".built");
  render(`${shead(`${B.placed.length} / ${n}`, 100*B.placed.length/n, "build")}<article class="work"><p class="where">${kindTag(x.k)} ${star(x.s)} <span>${tname(x)}</span></p><div class="question">${x.q}</div>${x.o.intro?`<div class="intro">${x.o.intro}</div>`:""}
      <ol class="built">${B.placed.map(i=>`<li>${x.o.steps[i]}</li>`).join("")||`<li class="ph">Tap the first step below</li>`}</ol>
      ${B.done?`<div class="explain ${B.errors===0?"good":"bad"}"><b class="v">${B.errors===0?"Perfect order.":`${plural(B.errors,"mistake")}. Build it again tomorrow.`}</b>Read the full answer once more, and say the reason of each step out loud.</div><details class="scratch"><summary>Full answer</summary><div class="dans">${x.a}</div>${drillExtras(x)}</details>`
        :`<div class="pieces">${B.order.filter(i=>!B.placed.includes(i)).map(i=>`<button type="button" class="piece" data-i="${i}">${x.o.steps[i]}</button>`).join("")}</div>`}</article>
    <div class="actions">${B.done?`<button class="btn" id="list">Choose another</button><button class="btn primary" id="next">Next one</button>`:`<button class="btn" id="giveup">Show the answer</button><button class="btn" id="hint">Next step, please</button>`}</div>`, "work");
  if(!first) window.scrollTo(0,y);
  if(flash!==undefined){ const el=$(`.piece[data-i="${flash}"]`); if(el) el.classList.add("shake"); }
  $$(".piece").forEach(b=>b.onclick=()=>tapPiece(+b.dataset.i));
  if($("#hint")) $("#hint").onclick=()=>{ B.errors++; tapPiece(B.placed.length); }; if($("#giveup")) $("#giveup").onclick=()=>{ B.errors+=n-B.placed.length; B.placed=[...Array(n).keys()]; finishBuild(); };
  if($("#next")) $("#next").onclick=()=>{ const p=buildPick(DR.items.filter(z=>z.o&&inSel(z)&&z.k===x.k), x.id); if(p) startBuild(p); else viewBuild(); }; if($("#list")) $("#list").onclick=()=>viewBuild();
}
function tapPiece(i){ if(B.done) return; if(i===B.placed.length){ B.placed.push(i); if(B.placed.length===B.x.o.steps.length) return finishBuild(); showBuild(); const l=$$(".built li"), el=l[l.length-1]; if(el) el.classList.add("pop"); } else { B.errors++; showBuild(i); } }
function finishBuild(){ B.done=true; const r=S.order[B.x.id]||{plays:0,best:99}; S.order[B.x.id]={plays:r.plays+1,best:Math.min(r.best,B.errors),last:B.errors,t:Date.now()}; tick(); save(); showBuild(); }

// ---------- QUIZ ----------
let Q = null;
function viewQuiz(args){
  const pool=D.mcq.filter(inSel); if(args&&args[0]==="go"&&pool.length){ history.replaceState(null,"","#quiz"); return startQuiz(prioritise(pool,S.mcq).slice(0,10)); }
  render(`<h1>Quiz</h1><p class="lead">Four answers, one is right. The questions you missed or never saw come first. In the exam you must explain, so follow it with a drill.</p>
    <div class="panel"><div class="opt-row"><span>How many</span><div class="seg" id="n"><button type="button" data-n="10" class="on">10</button><button type="button" data-n="20">20</button><button type="button" data-n="40">40</button></div></div><div class="go"><button class="btn primary" id="go" ${pool.length?"":"disabled"}>Start</button><span class="note">${plural(pool.length,"question")} on your topics</span></div></div>`);
  let n=10; $$("#n button").forEach(b=>b.onclick=()=>{ n=+b.dataset.n; $$("#n button").forEach(x=>x.classList.toggle("on",x===b)); }); $("#go").onclick=()=>startQuiz(prioritise(pool,S.mcq).slice(0,n));
}
function startQuiz(items, label){ Q={items,i:0,score:0,answered:false,wrong:[],label:label||"Quiz"}; showQ(); }
function showQ(){
  const x=Q.items[Q.i]; if(!x) return quizEnd(); Q.answered=false;
  render(`${shead(`${Q.i+1} / ${Q.items.length}`, 100*Q.i/Q.items.length, cur)}<article class="work"><p class="where"><span>${tname(x)}</span>${saveBtn("q:"+x.id)}</p><div class="question">${tx(x.q)}</div>
    <div class="opts">${shuffle([0,1,2,3]).map((o,k)=>`<button type="button" class="opt" data-o="${o}"><i>${k+1}</i><span>${tx(x.o[o])}</span></button>`).join("")}</div><div id="fb" aria-live="polite"></div></article>
    <div class="actions"><button class="btn" id="skip">Skip</button><button class="btn primary" id="next" hidden>Next</button></div>`, "work");
  $$(".opt").forEach(b=>b.onclick=()=>answerQ(+b.dataset.o)); $("#skip").onclick=$("#next").onclick=()=>{ Q.i++; showQ(); };
}
function answerQ(o){ if(Q.answered) return; Q.answered=true; const x=Q.items[Q.i], ok=o===0; if(ok) Q.score++; else Q.wrong.push(x); record("mcq",x.id,ok);
  $$(".opt").forEach(b=>{ b.disabled=true; const k=+b.dataset.o; if(k===0) b.classList.add("right"); else if(k===o) b.classList.add("wrong"); });
  const fb=$("#fb"); fb.innerHTML=`<div class="explain ${ok?"good":"bad"}"><b class="v">${ok?"Right.":"Not this one. The right answer is green."}</b>${tx(x.e)}</div>${noteBox("q:"+x.id)}`; math(fb); $("#skip").hidden=true; const n=$("#next"); n.hidden=false; if(FOCUSABLE) n.focus({preventScroll:true}); fb.scrollIntoView({block:"nearest",behavior:"smooth"}); }
const missed = l => l.length?`<h2 class="sech">What you missed</h2><div class="mist">${l.join("")}</div>`:"";
const mQ = x => `<div class="mistake"><small>${tname(x)}</small><div class="q">${tx(x.q)}</div><div class="a">${tx(x.o[0])}</div><div class="e">${tx(x.e)}</div></div>`;
const mT = x => `<div class="mistake"><small>${tname(x)}</small><div class="q">${tx(x.s)}</div><div class="a">${x.v?"True":"False"}</div><div class="e">${tx(x.e)}</div></div>`;
function quizEnd(){ const n=Q.items.length, p=n?Q.score/n:0; render(doneCard(Q.score, n, p>=.8?"Solid":p>=.5?"Good base":"Worth another pass", p===1?"No mistakes at all.":"Your misses are saved in Mistakes, until you get them right.", `<button class="btn primary" id="again">New round</button><a class="btn" href="#review">Mistakes</a><a class="btn" href="#home">Today</a>`)+missed(Q.wrong.map(mQ))); again("again",()=>{ if(cur!=="quiz") location.hash="#quiz/go"; else startQuiz(prioritise(D.mcq.filter(inSel),S.mcq).slice(0,n||10)); }); }

// ---------- CARDS ----------
let F = null;
function viewFlash(){
  const pool=D.flash.filter(inSel), e=endOfToday(), due=pool.filter(x=>(S.fdue[x.id]||0)<=e); F={items:shuffle(due).sort((a,b)=>(S.flash[a.id]||0)-(S.flash[b.id]||0)).slice(0,15),i:0,got:0};
  if(!F.items.length){ const nx=Math.min(...pool.map(x=>S.fdue[x.id]||Infinity)); render(`<h1>Cards</h1><p class="lead">You did all the cards of your topics for today. The next one comes back on ${new Date(nx).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}.</p><div class="row"><button class="btn primary" id="anyway">Practise anyway</button><a class="btn" href="#today">Drill instead</a></div>`); again("anyway",()=>{ F={items:shuffle(pool).slice(0,15),i:0,got:0}; showF(false); }); return; }
  showF(false);
}
function showF(rev){
  const x=F.items[F.i]; if(!x){ render(doneCard(F.got, F.items.length, "Cards done", "Cards you knew come back after 1, 2, 4, 8 and 16 days. The others come back tomorrow.", `<button class="btn primary" id="again">More cards</button><a class="btn" href="#home">Today</a>`)); again("again",viewFlash); return; }
  render(`${shead(`${F.i+1} / ${F.items.length}`, 100*F.i/F.items.length, "home")}<div class="fwrap"><div class="fcard ${rev?"turned":""}" id="fc" ${rev?"":`role="button" tabindex="0" aria-label="Turn the card"`}><p class="where"><span>${tname(x)}</span>${saveBtn("f:"+x.id)}</p><div class="question">${tx(x.q)}</div>${rev?`<div class="fans">${tx(x.a)}</div>`:`<p class="note turn">Say the answer, then tap to turn</p>`}<span class="stamp yes">Knew it</span><span class="stamp no">Missed it</span></div></div>
    <div class="actions">${rev?`<button class="btn bad" id="miss">Missed it</button><button class="btn good" id="hit">Knew it</button>`:`<button class="btn primary" id="show">Turn the card</button>`}</div><p class="keys">${rev?"Left arrow: missed. Right arrow: knew it":"Space turns the card"}</p>`, "work");
  F.revealed=rev; const c=$("#fc"); if(rev){ $("#miss").onclick=()=>fly(-1); $("#hit").onclick=()=>fly(1); swipe(c); } else { $("#show").onclick=()=>showF(true); c.onclick=e=>{ if(!e.target.closest("a,[data-mk]")) showF(true); }; }
}
function fly(d){ const c=$("#fc"); if(!c||c.dataset.go) return; c.dataset.go=1; c.style.transition="transform .22s ease-in, opacity .22s"; c.style.transform=`translateX(${d*120}%) rotate(${d*9}deg)`; c.style.opacity=0; setTimeout(()=>rateF(d>0), matchMedia("(prefers-reduced-motion:reduce)").matches?0:200); }
function swipe(c){ let x0=null,y0=0,dx=0,lock=0; c.addEventListener("pointerdown",e=>{ if(e.pointerType==="mouse"||e.target.closest("a,button")) return; x0=e.clientX; y0=e.clientY; dx=0; lock=0; c.style.transition="none"; });
  c.addEventListener("pointermove",e=>{ if(x0===null) return; dx=e.clientX-x0; if(!lock&&Math.abs(dx)>9&&Math.abs(dx)>1.3*Math.abs(e.clientY-y0)){ lock=1; try{ c.setPointerCapture(e.pointerId); }catch(_){} } if(!lock) return; c.style.transform=`translateX(${dx}px) rotate(${dx*.035}deg)`; c.style.setProperty("--yes",Math.max(0,Math.min(1,dx/90))); c.style.setProperty("--no",Math.max(0,Math.min(1,-dx/90))); });
  const up=()=>{ if(x0===null) return; x0=null; if(lock&&Math.abs(dx)>90) fly(Math.sign(dx)); else { c.style.transition="transform .2s"; c.style.transform=""; c.style.setProperty("--yes",0); c.style.setProperty("--no",0); } }; c.addEventListener("pointerup",up); c.addEventListener("pointercancel",up); }
function rateF(ok){ const x=F.items[F.i]; if(!x) return; const b=S.flash[x.id]||0, nb=ok?Math.min(5,b+1):0; S.flash[x.id]=nb; S.ft[x.id]=Date.now(); if(ok) F.got++; S.fdue[x.id]=at4()+(ok?INT[nb]:1)*DAY; tick(); save(); F.i++; if(cur==="flash") showF(false); }

// ---------- LIGHTNING ----------
let L = null;
function viewLightning(args){
  const pool=D.tf.filter(inSel); if(args&&args[0]==="go"&&pool.length){ history.replaceState(null,"","#lightning"); return startL(pool); }
  render(`<h1>Lightning</h1><p class="lead">True or false, for 60 seconds. The wrong ones are explained at the end and saved in Mistakes.</p><div class="panel"><div class="go"><button class="btn primary" id="go" ${pool.length?"":"disabled"}>Start the clock</button><span class="note">${plural(pool.length,"statement")} on your topics. ${S.best.lightning?`Your record is ${S.best.lightning}.`:"No record yet."}</span></div></div>`); $("#go").onclick=()=>startL(pool);
}
function startL(pool){ if(L) clearInterval(L.timer); L={pool:prioritise(pool,S.tf),i:0,score:0,row:0,wrong:[],end:Date.now()+60000,done:false}; showL(); L.timer=setInterval(tickL,200); }
function tickL(){ if(!L||L.done) return; const t=L.end-Date.now(), e=$("#tm"), b=$("#tbar"); if(e) e.textContent=Math.max(0,Math.ceil(t/1000)); if(b) b.style.transform=`scaleX(${Math.max(0,t/60000)})`; if(t<=0) endL(); }
function showL(res){
  if(L.i>=L.pool.length) L.pool=L.pool.concat(shuffle(L.pool)); const x=L.pool[L.i], t=Math.max(0,Math.ceil((L.end-Date.now())/1000));
  render(`<div class="light ${res===true?"hit":res===false?"miss":""}"><div class="ltop"><button type="button" class="iconbtn" data-exit="home" aria-label="Stop">${ic("close")}</button><div class="ltime"><i id="tbar" style="transform:scaleX(${Math.max(0,(L.end-Date.now())/60000)})"></i></div><b id="tm">${t}</b></div>
    <p class="lscore"><b>${L.score}</b>${L.row>2?`<span>${L.row} in a row</span>`:""}</p><div class="lst"><div>${tx(x.s)}</div></div><div class="tfb"><button type="button" id="f">False</button><button type="button" id="t">True</button></div></div>`, "stage");
  $("#f").onclick=()=>ansL(false); $("#t").onclick=()=>ansL(true);
}
function ansL(v){ if(!L||L.done) return; const x=L.pool[L.i], ok=v===x.v; record("tf",x.id,ok); if(ok){ L.score++; L.row++; } else { L.row=0; L.wrong.push(x); } L.i++; showL(ok); }
function endL(){ L.done=true; clearInterval(L.timer); const rec=L.score>(S.best.lightning||0); if(rec){ S.best.lightning=L.score; save(); }
  render(doneCard(L.score, null, rec?"A new record":"Time is up", `${L.wrong.length?plural(L.wrong.length,"mistake"):"No mistakes"}. Your record is ${S.best.lightning||0}.`, `<button class="btn primary" id="again">Play again</button><a class="btn" href="#home">Today</a>`)+missed(L.wrong.map(mT))); again("again",()=>startL(D.tf.filter(inSel))); }

// ---------- EXERCISES ----------
const lab = t => esc(t).replace(/_([A-Za-z0-9]+)/g,"<sub>$1</sub>");       // "E_Fc − E_c" with subscripts
let X = null; const RL = ["not yet","with help","alone"], KN = {THEORY:"Theory",EX:"Official",NEW:"New"};
const selSecs = () => D.xsecs.filter(z=>D.ex.some(x=>x.sec===z.id && inSel(x)));
const conf = (r,t) => `<span class="conf c${r}">${t}</span>`;
function numStat(id){ const r=S.num[id]; return r ? (r.run>=2?conf(2,`${r.run} in a row`):r.ok?conf(1,`${r.ok} of ${r.n}`):conf(0,`0 of ${r.n}`)) : ""; }
function viewExer(args){
  if(!XR) return go404(); if(args&&args[0]==="n"&&XR.byId[args[1]]) return startNum(args[1]); if(args&&args[0]==="b"&&exById[args[1]]) return showExb(args[1]);
  const tab=S.xopt.tab||"num", secs=selSecs();
  const list=secs.map(z=>{ const g=tab==="num"?XR.gens.filter(x=>x.sec===z.id):D.ex.filter(x=>x.sec===z.id); if(!g.length) return ""; return `<h2 class="sech"><span>${z.id}</span> ${z.title}</h2><p class="note"><a class="xr" href="#b/xsec:${z.id}">Theory and method</a></p><div class="rows">${g.map(x=>tab==="num"?`<a class="rowb" href="#exer/n/${x.id}"><span class="rt">${x.title}</span>${numStat(x.id)}</a>`:`<a class="rowb" href="#exer/b/${x.id}"><span class="rk">${x.id}</span><span class="rt">${x.title}</span><span class="rn">${KN[x.k]}</span>${S.exb[x.id]?conf(S.exb[x.id].r,RL[S.exb[x.id].r]):""}</a>`).join("")}</div>`; }).join("");
  render(`<h1>Exercises</h1><p class="lead">${tab==="num"?"New numbers every time. Solve it on paper, type the results: the site checks them and tells you when it recognises a typical mistake.":`The ${D.ex.length} solved exercises of the exercise book. Try on paper, open the hint only if you are stuck, then say how it went.`}</p>
    <div class="row"><div class="seg" id="tab"><button type="button" data-k="num" class="${tab==="num"?"on":""}">New numbers</button><button type="button" data-k="book" class="${tab==="book"?"on":""}">Exercise book</button></div>${toolsBtn()}</div>
    ${tab==="num"?`<div class="panel"><div class="go"><button class="btn primary" id="mix">Give me one</button><span class="note">It starts from the types you never did, or got wrong. You can write 1.5e17 or 1.5x10^17.</span></div></div>`:""}${list}`);
  $$("#tab button").forEach(b=>b.onclick=()=>{ S.xopt=Object.assign({},S.xopt,{tab:b.dataset.k}); save(); viewExer(); }); if($("#mix")) $("#mix").onclick=()=>{ const id=nextNum(); if(id) location.hash="#exer/n/"+id; };
}
function nextNum(not){ const pool=XR.gens.filter(x=>inSel(x)&&x.id!==not); if(!pool.length) return null; const w=x=>{ const r=S.num[x.id]; return !r?0:r.run===0?0.5:r.run+1; }, m=Math.min(...pool.map(w)); return shuffle(pool.filter(x=>w(x)<=m+0.6))[0].id; }
function startNum(id){ const g=XR.byId[id]; X={g,e:g.gen(),tries:0,hint:false,done:false}; showNum(); }
function showNum(){
  const {g,e}=X, z=secById[g.sec], r=S.num[g.id];
  render(`${shead(r?`${r.ok} of ${r.n} right`:"First time", r?Math.min(100,50*r.run):0, "exer")}<article class="work"><p class="where"><span>${g.title}</span></p><div class="question">${e.text}</div>
      ${e.ask.map((a,i)=>`<div class="ansrow" data-i="${i}"><label for="an${i}">${lab(a.label)}</label><input class="field nin" id="an${i}" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="text"><span class="unit">${a.unit}</span><span class="fb" aria-live="polite"></span></div>`).join("")}
      <div id="hintbox"></div><div id="solbox"></div><div class="extras">${toolsBtn()}<a class="chip xr" href="#b/xsec:${z.id}">Theory and method, ${z.id}</a></div></article>
    <div class="actions"><button class="btn" id="hint">Hint</button><button class="btn" id="sol">Solution</button><button class="btn primary" id="chk">Check</button></div>`, "work");
  $("#hint").onclick=()=>{ X.hint=true; const b=$("#hintbox"); b.innerHTML=`<div class="explain"><b class="v">Hint</b>${e.hint}</div>`; math(b); b.scrollIntoView({block:"nearest",behavior:"smooth"}); }; $("#sol").onclick=()=>endNum(false); $("#chk").onclick=checkNum;
  $$(".nin").forEach((el,i,all)=>el.addEventListener("keydown",ev=>{ if(ev.key==="Enter"){ ev.preventDefault(); if(all[i+1]&&!all[i+1].value) all[i+1].focus(); else checkNum(); } })); if(FOCUSABLE&&$("#an0")) $("#an0").focus({preventScroll:true});
}
function checkNum(){ if(X.done) return; let all=true, some=false;
  X.e.ask.forEach((a,i)=>{ const row=$(`.ansrow[data-i="${i}"]`), inp=$("input",row), fb=$(".fb",row); row.classList.remove("ok","no"); if(!inp.value.trim()){ all=false; fb.textContent=""; return; } some=true; const c=XR.check(a,inp.value);
    if(c===true){ row.classList.add("ok"); fb.textContent="Right"; } else { all=false; row.classList.add("no"); fb.textContent=c===null?"I can't read this number":(c.why||"Not right"); if(c!==null) X.wrong=true; } });
  if(!some) toast("Type at least one result."); if(some&&!all) X.tries++; if(all) endNum(true); }
function endNum(ok){ if(X.done) return; X.done=true; const clean=ok&&!X.wrong&&!X.hint, r=S.num[X.g.id]||{n:0,ok:0,run:0}; r.n++; if(ok) r.ok++; r.run=clean?r.run+1:0; r.t=Date.now(); r.plays=r.n; S.num[X.g.id]=r; tick(); save();
  const b=$("#solbox"); b.innerHTML=`<div class="explain ${ok?"good":""}"><b class="v">${ok?(clean?"Right at the first try.":"Right."):"Solution"}</b>${X.e.sol}<p class="note">${X.e.ask.map(a=>`${lab(a.label)} = $${XR.sci(a.val)}$ ${a.unit}`).join("; ")}</p></div>`; math(b);
  $(".actions").innerHTML=`<button class="btn" id="again">Same type, new numbers</button><button class="btn primary" id="nx">Next type</button>`; $("#again").onclick=()=>startNum(X.g.id); $("#nx").onclick=()=>{ const id=nextNum(X.g.id)||X.g.id; if(location.hash==="#exer/n/"+id) startNum(id); else location.hash="#exer/n/"+id; }; b.scrollIntoView({block:"start",behavior:"smooth"}); }
function rateExb(id,r){ S.exb[id]={r,t:Date.now()}; tick(); save(); }
const pager = (p,mid,n) => `<nav class="bnav" aria-label="Previous and next">${p?`<a class="btn sm" href="${p[0]}">${ic("back")}${p[1]}</a>`:"<span></span>"}<a class="btn sm" href="${mid[0]}">${mid[1]}</a>${n?`<a class="btn sm" href="${n[0]}">${n[1]}${ic("next")}</a>`:"<span></span>"}</nav>`;
function showExb(id){
  const x=exById[id], z=secById[x.sec], i=D.ex.indexOf(x), nx=D.ex[i+1], pv=D.ex[i-1];
  render(`${pager(pv&&["#exer/b/"+pv.id,pv.id],["#exer","All exercises"],nx&&["#exer/b/"+nx.id,nx.id])}<article class="work bookbody"><p class="where"><span class="ktag">${KN[x.k]}</span> <span>${z.id}, ${z.title}</span>${saveBtn("x:"+x.id)}</p><h1 class="exh">${x.id} <span>${x.title}</span></h1><div class="exbody">${x.text}</div>
      <details class="scratch"><summary>Hint: what you need</summary><div class="need">${x.need}</div></details><details class="sol" id="sd"><summary>Solution</summary><div class="dans">${x.sol}</div>${secExtras(["xsec:"+x.sec].concat(z.secs), x.figs)}</details>${noteBox("x:"+x.id)}<div class="extras">${toolsBtn()}</div></article><div id="rt"></div>`);
  $("#sd").addEventListener("toggle",()=>{ if(!$("#sd").open||$("#rt").innerHTML) return; $("#rt").innerHTML=`<p class="note" style="margin:22px 0 8px">How did it go?</p><div class="actions rates three">${["Not yet","With help","Alone"].map((l,k)=>`<button type="button" class="rate r${[0,1,2][k]}" data-r="${k}"><b>${l}</b></button>`).join("")}</div>`;
    $$("#rt .rate").forEach(b=>b.onclick=()=>{ rateExb(id,+b.dataset.r); location.hash=nx?"#exer/b/"+nx.id:"#exer"; }); });
}

// ---------- MISTAKES ----------
function viewReview(){
  const ids=Object.keys(S.wrong), m=ids.filter(id=>mcqById[id]).map(id=>mcqById[id]), t=ids.filter(id=>tfById[id]).map(id=>tfById[id]), hard=DR.items.filter(x=>S.drill[x.id]&&S.drill[x.id].lapses>=2);
  if(!m.length&&!t.length&&!hard.length) return render(`<h1>Mistakes</h1><p class="lead">There is nothing to fix. Wrong answers from Quiz and Lightning will wait for you here.</p><a class="btn primary" href="#quiz/go">Take a quiz</a>`);
  render(`<h1>Mistakes</h1><p class="lead">What you last answered wrong. Get it right and it leaves this list.</p><div class="row">${m.length?`<button class="btn primary" id="rq">Retry ${plural(m.length,"quiz question")}</button>`:""}${t.length?`<button class="btn ${m.length?"":"primary"}" id="rt">Retry ${t.length} true or false</button>`:""}${hard.length?`<button class="btn" id="rd">Drill your ${plural(hard.length,"hardest prompt")}</button>`:""}</div><div class="mist">${m.map(mQ).join("")}${t.map(mT).join("")}</div>`);
  if($("#rq")) $("#rq").onclick=()=>startQuiz(shuffle(m),"Mistakes"); if($("#rt")) $("#rt").onclick=()=>{ R={items:shuffle(t),i:0,score:0}; showR(); }; if($("#rd")) $("#rd").onclick=()=>goDrill(shuffle(hard),"Hardest prompts");
}
let R=null;
function showR(){ const x=R.items[R.i]; if(!x){ render(doneCard(R.score,R.items.length,"Done","The ones you got right have left the list.",`<button class="btn primary" id="again">Back to Mistakes</button>`)); again("again",viewReview); return; }
  render(`${shead(`${R.i+1} / ${R.items.length}`,100*R.i/R.items.length,"review")}<article class="work"><p class="where"><span>${tname(x)}</span></p><div class="question">${tx(x.s)}</div><div id="fb" aria-live="polite"></div></article><div class="actions" id="ac"><button class="btn bad" id="f">False</button><button class="btn good" id="t">True</button></div>`,"work");
  const go=v=>{ const ok=v===x.v; record("tf",x.id,ok); if(ok) R.score++; const fb=$("#fb"); fb.innerHTML=`<div class="explain ${ok?"good":"bad"}"><b class="v">${ok?"Right.":`No, it is ${x.v?"true":"false"}.`}</b>${tx(x.e)}</div>`; math(fb); $("#ac").innerHTML=`<button class="btn primary" id="nx">Next</button>`; $("#nx").onclick=()=>{ R.i++; showR(); }; if(FOCUSABLE) $("#nx").focus({preventScroll:true}); }; $("#f").onclick=()=>go(false); $("#t").onclick=()=>go(true); }

// ---------- FORMULAS ----------
function viewFormulas(args){
  let only=false, hidden=false; const rich=!!(D.xsecs&&D.formulas[0]&&D.formulas[0].sec);
  const draw=()=>{ const groups=(rich?D.xsecs:D.topics).map(z=>[z,D.formulas.map((f,i)=>[f,i]).filter(([f])=>(rich?f.sec:f.t)===z.id&&(!only||f.k==="K"))]).filter(g=>g[1].length);
    render(`<h1>Formulas</h1><p class="lead">${rich?`The ones with <span class="hk">♥</span> are to learn by heart. The others you can rebuild in a minute, as the note says.`:"The results worth knowing by heart: the exam is without notes."} Hide them, write each one, then tap to check.</p><div class="row stick"><button class="btn sm ${hidden?"primary":""}" id="hide" aria-pressed="${hidden}">${hidden?"Show the formulas":"Hide the formulas"}</button>${rich?`<button class="btn sm" id="only">${only?"Show all":"Only ♥"}</button>`:""}<button class="btn sm" id="prt">Print</button><a class="btn sm" href="#match/go">Play Match</a>${toolsBtn()}</div>
      ${groups.map(([z,l])=>`<h2 class="sech">${rich?`<span>${z.id}</span> ${z.title}`:esc(z.name)}</h2><div class="fsheet ${hidden?"hid":""}">${l.map(([f,i])=>`<div class="formula" id="f-${i}"><div class="l">${rich?`${f.k==="K"?`<span class="hk">♥</span> `:""}${f.n}`:tx(f.l)}</div><div class="f" ${rich?"":`data-tex="${encodeURIComponent(f.f)}"`}>${rich?f.f:""}</div></div>`).join("")}</div>`).join("")}`);
    $$(".f[data-tex]").forEach(el=>katexBlock(el,decodeURIComponent(el.dataset.tex))); if(hidden) $$(".formula .f").forEach(el=>el.onclick=()=>el.classList.toggle("seen"));
    $("#prt").onclick=()=>window.print(); $("#hide").onclick=()=>{ hidden=!hidden; draw(); }; if($("#only")) $("#only").onclick=()=>{ only=!only; draw(); }; };
  draw(); if(args&&args[0]!=null){ const e=$("#f-"+args[0]); if(e) requestAnimationFrame(()=>{ e.scrollIntoView({block:"center"}); e.classList.add("hl"); }); }
}

// ---------- BOOK, LAB and the side panel ----------
const SECMAP = DR.secmap || {}, LABNUM = Object.fromEntries(Object.entries(SECMAP).map(([n,l])=>[l,n]));
const SECRE = /§\s?([0-9A-Z]+)\.(\d+)(?:[–-](?:([0-9A-Z]+)\.)?(\d+))?/g;
function linkSecs(html){ return html.replace(SECRE,(m,c,a,c2,b)=>{ const one=(n,t)=>SECMAP[n]?`<a class="xr" href="#b/${SECMAP[n]}">${t}</a>`:t; let o=one(c+"."+a,"§"+c+"."+a); if(b) o+="–"+one((c2||c)+"."+b,(c2?c2+".":c+".")+b); return o; }); }
function secLabelsOf(where){ const out=[]; String(where).replace(SECRE,(m,c,a,c2,b)=>{ const lo=+a, hi=b&&!c2?+b:lo; for(let k=lo;k<=hi;k++){ const l=SECMAP[c+"."+k]; if(l&&!out.includes(l)) out.push(l); } if(c2&&b){ const l=SECMAP[c2+"."+b]; if(l&&!out.includes(l)) out.push(l); } return m; }); return out; }
const figFiles = f => f.files || [f.file];
function figHTML(l){ const f=(DR.figs||{})[l]; return f?`<figure class="bfig">${figFiles(f).map(z=>`<img loading="lazy" src="figs/${z}" alt="Figure ${f.n}">`).join("")}<figcaption><b>Figure ${f.n}.</b> ${f.cap}</figcaption></figure>`:""; }
function secExtras(secs, figs){ let h=""; if(figs&&figs.length) h+=`<div class="dfigs">${figs.map(figHTML).join("")}</div>`; const sims=LAB?LAB.forSections(secs||[]):[];
  const links=(secs||[]).filter(l=>LABNUM[l]).map(l=>`<a class="xr chip" href="#b/${l}">${ic("book")}Book §${LABNUM[l]}</a>`), sb=sims.map(s=>`<button class="chip simchip" type="button" data-sim="${s.id}">${ic("lab")}${esc(s.title)}</button>`); if(links.length||sb.length) h+=`<div class="extras">${links.join("")}${sb.join("")}</div>`; return h; }
function drillExtras(x){ return secExtras(x.secs, x.figs); }

const scripts = {};
const needScript = (src, ok) => ok() ? Promise.resolve(ok()) : (scripts[src] = scripts[src] || new Promise((res,rej)=>{ const s=document.createElement("script"); s.src=src; s.onload=()=>ok()?res(ok()):rej(new Error(src)); s.onerror=()=>{ delete scripts[src]; s.remove(); rej(new Error(src)); }; document.head.appendChild(s); }));
let BOOK=null; const needBook = () => BOOK ? Promise.resolve(BOOK) : needScript("book.js",()=>window[G.book]).then(b=>C.extra?needScript(C.extra.file,()=>window[C.extra.global]).then(x=>({...b, chapters:b.chapters.concat(x.chapters), where:{...b.where,...x.where}, links:x.links, extraOk:true})).catch(()=>b):b).then(b=>C.extra&&!b.extraOk?b:BOOK=b);
// the chapters of the course, without those of the extra section
const mainCh = b => b.chapters.filter(c=>!c.grp), extraCh = b => b.chapters.filter(c=>c.grp);
// the PDFs are not on the site; page images are stored one file per chapter
const bookHTML = h => h.replace(/\s*·?\s*<a href="pdf\/[^>]*>.*?<\/a>/g,"").replace(/<p class="note bsrc">\s*<\/p>/g,"").replace(/ src="study\/([^"]+)"/g,' data-pg="$1"');
function loadPages(el){ $$("img[data-pg]",el).forEach(i=>{ const ch=i.dataset.pg.split("_")[0]; needScript(`${C.bookPages}/${ch}.js`,()=>window.PAGES&&window.PAGES[ch]).then(p=>{ i.src=p[i.dataset.pg]; i.removeAttribute("loading"); }).catch(()=>{ i.alt="This page is not saved on this device. Connect to the internet to see it."; }); }); }
const chName = ch => !ch.n ? "" : /^\d+$/.test(ch.n) ? "Chapter "+ch.n : /^[A-Z]$/.test(ch.n) ? "Appendix "+ch.n : ch.n;
const noBook = `<h1>Book</h1><p class="lead">The book can't be loaded now. Check the connection and try again.</p>`;
const secList = ch => `<ol class="bsecs">${ch.secs.map(([n,t,id])=>`<li><a href="#book/${encodeURIComponent(ch.id)}/${encodeURIComponent(id)}"><span class="sn">${n||""}</span><span>${t}</span></a></li>`).join("")}</ol>`;
function viewBook(args){
  if(args&&args[0]) return openChapter(args[0], args[1]?args[1]:null);
  render(`<h1>Book</h1><div id="btoc"><p class="note">Loading the book…</p></div>`);
  needBook().then(b=>{ const el=$("#btoc"); if(!el) return; el.innerHTML=(S.bookAt?`<p class="lead">You stopped at ${esc(S.bookAt.t||"")}.</p><p><a class="btn primary" href="#book/${encodeURIComponent(S.bookAt.ch)}${S.bookAt.id?"/"+encodeURIComponent(S.bookAt.id):""}">Read on</a></p>`:"")+
    tocHTML(mainCh(b))+(C.extra?`<p class="xlink"><a class="btn" href="#elec">${ic("circuit")}${esc(C.extra.name)}</a><span class="note">An extra section on the electronics behind the detectors.</span></p>`:""); math(el); }).catch(()=>render(noBook));
}
function tocHTML(l){ return `${l.some(c=>isRead(c.id))?`<p class="note">You have read ${l.filter(c=>isRead(c.id)).length} of ${l.length} parts.</p>`:""}<div class="toc">${l.map(ch=>`<details class="bch"><summary><span class="cn">${ch.num||(/^\d+$/.test(ch.n)?ch.n:esc(chName(ch)))}</span><a href="#book/${encodeURIComponent(ch.id)}">${esc(ch.title)}${isRead(ch.id)?`<span class="rdm">${ic("check")}<span class="vh"> Read</span></span>`:""}</a></summary>${ch.secs.length?secList(ch):""}</details>`).join("")}</div>`; }
// the extra section: a second book with its own contents and its own reading place
function viewElec(){
  if(!C.extra){ location.hash="#home"; return; }
  render(`<h1>${esc(C.extra.name)}</h1><div id="btoc"><p class="note">Loading…</p></div>`);
  needBook().then(b=>{ const el=$("#btoc"); if(!el) return; const l=extraCh(b), at=load(KEY+"-elec",null); if(!l.length){ el.innerHTML=`<p class="lead">This section can't be loaded now. Check the connection and try again.</p>`; return; }
    const go=(id,t)=>`<a href="#book/${id}">${t}</a>`;
    el.innerHTML=`<p class="lead">The detector chapters use electronics without explaining it. Here it is from the beginning: what a voltage is, then op-amps, noise and the lock-in amplifier. It is outside the Radiometry programme, so nothing here counts in your statistics.</p>
      ${at?`<p><a class="btn primary" href="#book/${at.ch}${at.id?"/"+encodeURIComponent(at.id):""}">Read on: ${esc(at.t)}</a></p>`:`<p><a class="btn primary" href="#book/e1">Start from zero</a></p>`}
      <div class="bx bx-method"><div class="bt">Only what Radiometry needs</div><p>${go("e1","Voltage and current")}, ${go("e3","capacitors and time")}, <a class="xr" href="#b/e-sec:6.tia">the transimpedance amplifier</a>, ${go("e10","noise")}. In the other chapters, look at the boxes called “In Radiometry”.</p></div>
      <div class="bx bx-aside"><div class="bt">For the Electronics course of the second semester</div><p>All of it, in order. The chapters follow the public slides of the course (096032): each one says to which lessons it belongs. The exam of 2025/26 was open book: the ${go("eA","formula sheet")} can be printed.</p></div>${tocHTML(l)}`; math(el); }).catch(()=>render(noBook));
}
function viewBookRef(args){ const label=args.join("/"); needBook().then(b=>{ const cid=b.where[label]; if(!cid){ location.hash="#book"; return; } openChapter(cid,"b-"+label,true); }).catch(()=>render(noBook)); }
function openChapter(cid, anchor, flash){
  needBook().then(b=>{ const i=b.chapters.findIndex(c=>c.id===cid); if(i<0){ location.hash="#book"; return; } const ch=b.chapters[i], same=c=>c&&c.grp===ch.grp?c:null, p=same(b.chapters[i-1]), n=same(b.chapters[i+1]), lks=(b.links||{})[cid];
    if(shownChapter!==cid){ const lk=c=>c&&["#book/"+encodeURIComponent(c.id), chName(c)||"Introduction"], nav=pager(lk(p),[ch.grp?"#elec":"#book","Contents"],lk(n));
      render(`<div class="bookch">${nav}<p class="bchn">${esc(chName(ch))}</p><h1 class="bh1">${esc(ch.title)}</h1>${ch.secs.length?`<details class="btoc2"><summary>In this chapter</summary>${secList(ch)}</details>`:""}${lks?`<div class="elk"><b>${esc(C.extra.name)}</b>${lks.map(([h,t])=>`<a class="chip" href="#${h}">${esc(t)}</a>`).join("")}</div>`:""}<div class="bookbody">${bookHTML(ch.html)}</div>${chapterEnd(ch)}${nav}</div>`); shownChapter=cid; loadPages(app); wireChapterEnd(ch);
      if(LAB) LAB.sims.forEach(sm=>{ for(const l of sm.secs){ const hd=document.getElementById("b-"+l); if(hd&&hd.tagName==="H2"){ const d=document.createElement("div"); d.className="extras"; d.innerHTML=`<button class="chip simchip" type="button" data-sim="${sm.id}">${ic("lab")}${esc(sm.title)}</button>`; hd.after(d); break; } } }); }
    if(ch.grp) put(KEY+"-elec",{ch:cid, t:(ch.num==="A"?"":ch.num+". ")+ch.title, id:anchor&&anchor.startsWith("b-e-sec")?anchor:null}); else { S.bookAt={ch:cid, t:(chName(ch)&&!ch.title.startsWith(chName(ch))?chName(ch)+": ":"")+ch.title, id:anchor&&anchor.startsWith("b-s")?anchor:null}; store(); }
    if(anchor){ const el=document.getElementById(anchor); if(el) requestAnimationFrame(()=>{ el.scrollIntoView({block:"start"}); if(flash) hl(el); }); }
  }).catch(e=>{ console.error(e); render(noBook); });
}
function hl(el){ const t=el.classList.contains("anc")?(el.nextElementSibling||el.parentElement):el; t.classList.remove("hl"); void t.offsetWidth; t.classList.add("hl"); }
// side panel
let peekFrom=null;
const peekOpen = () => { const p=$("#peek"); return p&&p.classList.contains("open"); };
function closePeek(){ const p=$("#peek"); if(p&&p.classList.contains("open")){ p.classList.remove("open"); $(".pk-body",p).innerHTML=""; document.body.classList.remove("noscroll"); if(peekFrom&&peekFrom.isConnected) peekFrom.focus({preventScroll:true}); peekFrom=null; } }
function openPeek(title, extra){ let p=$("#peek"); if(!p){ p=document.createElement("div"); p.id="peek"; p.innerHTML=`<div class="pk-back"></div><div class="pk-panel" role="dialog" aria-modal="true" aria-labelledby="pkt"><div class="pk-head"><b class="pk-t" id="pkt"></b><span class="pk-x"></span><button class="iconbtn" id="pkclose" type="button" aria-label="Close">${ic("close")}</button></div><div class="pk-body"></div></div>`; document.body.appendChild(p); $(".pk-back",p).onclick=closePeek; $("#pkclose",p).onclick=closePeek; }
  if(!peekOpen()) peekFrom=document.activeElement; $(".pk-t",p).textContent=title; $(".pk-x",p).innerHTML=extra||""; p.classList.add("open"); document.body.classList.add("noscroll"); const b=$(".pk-body",p); b.scrollTop=0; $("#pkclose").focus({preventScroll:true}); return b; }
function peekBook(label){
  const body=openPeek("Book",`<a class="btn sm" href="#b/${label}">Open in the book</a>`); body.innerHTML=`<p class="note">Loading…</p>`;
  needBook().then(b=>{ const cid=b.where[label], ch=b.chapters.find(c=>c.id===cid); if(!ch){ body.innerHTML="<p>This part is not in the book.</p>"; return; }
    const tmp=document.createElement("div"); tmp.innerHTML=bookHTML(ch.html); const target=tmp.querySelector('[id="b-'+label+'"]'); let top=target; while(top&&top.parentElement!==tmp) top=top.parentElement; let start=top||tmp.firstElementChild; while(start&&start.previousElementSibling&&start.tagName!=="H2") start=start.previousElementSibling; if(!top) start=tmp.firstElementChild;
    const frag=document.createElement("div"); let n=start; while(n){ frag.appendChild(n.cloneNode(true)); n=n.nextElementSibling; if(n&&n.tagName==="H2") break; }
    body.innerHTML=`<p class="bchn">${esc(chName(ch))}</p><p class="pk-ch">${esc(ch.title)}</p><div class="bookbody">${frag.innerHTML}</div>`; $("#peek .pk-t").textContent=LABNUM[label]?"§"+LABNUM[label]:/^(e-)?eq:/.test(label)?"Equation":/^(e-)?fig:/.test(label)?"Figure":/^e-/.test(label)?C.extra.name:"Book"; math(body); loadPages(body);
    const el=body.querySelector('[id="b-'+label+'"]'); if(el) requestAnimationFrame(()=>{ el.scrollIntoView({block:el.tagName==="H2"?"start":"center"}); hl(el); });
  }).catch(()=>{ body.innerHTML="<p>The book can't be loaded now. Check the connection and try again.</p>"; }); }
function peekSim(id){ const sm=LAB&&LAB.byId[id]; if(!sm) return; const b=openPeek("Simulation",`<a class="btn sm" href="#lab/${id}">Open in the Lab</a>`); $("#peek .pk-t").textContent=sm.title; const box=document.createElement("div"); b.appendChild(box); LAB.mount(id,box,math); }
function peekImg(src, cap, cls){ const b=openPeek("Figure"); b.innerHTML=`<figure class="bfig big ${cls||""}"><img src="${src}" alt=""><figcaption>${cap||""}</figcaption></figure>`; }
document.addEventListener("click", e=>{
  const qb=e.target.closest(".qc button"); if(qb){ const q=qb.closest(".qc"); if(q.classList.contains("done")) return; q.classList.add("done"); qb.classList.add(qb.dataset.ok!=null?"good":"bad"); $$("button",q).forEach(x=>{ if(x.dataset.ok!=null) x.classList.add("good"); x.setAttribute("aria-disabled","true"); }); const w=$(".qw",q); w.insertAdjacentHTML("afterbegin",`<b class="v">${qb.dataset.ok!=null?"Right.":"No."}</b> `); w.hidden=false; return; }
  const s=e.target.closest("[data-sim]"); if(s){ e.preventDefault(); peekSim(s.dataset.sim); return; }
  const a=e.target.closest("a.xr"); if(a){ const label=a.getAttribute("href").replace(/^#b\//,""), inB=cur==="book"||cur==="b", inP=a.closest("#peek"); if(inB&&!inP) return; e.preventDefault(); if(inP&&inB){ closePeek(); location.hash="#b/"+label; } else peekBook(label); return; }
  const img=e.target.closest(".bfig img"); if(img&&!img.closest(".big")){ const fc=$("figcaption",img.parentElement); peekImg(img.getAttribute("src"), fc?fc.innerHTML:""); }
  const pg=e.target.closest(".pg img"); if(pg&&innerWidth<=860&&pg.src) peekImg(pg.src,"","zoom pg"); });
// Lab
function viewLab(args){
  const id=args&&args[0]; if(LAB&&id&&LAB.byId[id]){ const sm=LAB.byId[id], items=DR.items.filter(x=>(x.secs||[]).some(l=>sm.secs.includes(l))), i=LAB.sims.indexOf(sm), p=LAB.sims[i-1], n=LAB.sims[i+1];
    render(`${pager(p&&["#lab/"+p.id,"Previous"],["#lab","All simulations"],n&&["#lab/"+n.id,"Next"])}<h1 class="simh">${esc(sm.title)}</h1><div id="simbox"></div><div class="extras">${sm.secs.filter(l=>LABNUM[l]).map(l=>`<a class="xr chip" href="#b/${l}">${ic("book")}§${LABNUM[l]}</a>`).join("")}</div>${items.length?`<div class="row" style="margin-top:22px"><button class="btn primary" id="drillit">Drill ${plural(items.length,"prompt")} on this</button></div>`:""}`);
    LAB.mount(id,$("#simbox"),math); if($("#drillit")) $("#drillit").onclick=()=>goDrill(items,"Simulation"); return; }
  render(`<h1>Lab</h1><p class="lead">The ideas that are easier to see than to read. Move the sliders, look for what each page tells you to notice, then say the physics out loud.</p><div class="rows big">${(LAB?LAB.sims:[]).map(sm=>`<a class="rowb" href="#lab/${sm.id}"><span class="rt">${esc(sm.title)}</span><span class="rn">Chapter ${sm.ch}</span></a>`).join("")}</div>`);
}

// ---------- sync ----------
const SD = {key:KEY, sync:C.keys.sync, gist:C.gist, merge:mergeState, get:()=>S, set:s=>{ S=Object.assign(blank(),s); tidy(); store(); updateBadge(); }};
const syncOn = () => { const s=load(C.keys.sync,{}); return !!(s.token&&s.gist); };
let syncing=false, syncAgain=false, pushT=null, syncText="";
function syncLabel(){ $$(".syncst").forEach(e=>{ e.textContent=syncText||(syncOn()?"Synced with GitHub":""); }); }
const inSession = () => document.body.classList.contains("focus") || peekOpen() || cur==="book" || cur==="b" || cur==="lab";
function schedulePush(){ if(!syncOn()) return; clearTimeout(pushT); pushT=setTimeout(syncNow,3000); }
async function syncNow(){ if(!syncOn()) return; if(syncing){ syncAgain=true; return; } syncing=true; clearTimeout(pushT); pushT=null; try{ const ch=await syncOnce(SD); syncText="Synced at "+new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}); if(ch&&!inSession()&&cur==="home") route(); }catch(e){ syncText=SYNC_ERR(e); } syncing=false; syncLabel(); if(syncAgain){ syncAgain=false; syncNow(); } }

// ---------- router and keys ----------
const go404 = () => { location.hash="#home"; };
let cur="home", views={};
function route(){
  let h=location.hash||"#home"; try{ h=decodeURIComponent(h); }catch(e){} const parts=h.slice(1).split("/"), v=parts[0]; cur=views[v]?v:"home";
  if(L&&!L.done){ L.done=true; clearInterval(L.timer); } if(typeof leaveExam==="function"&&cur!=="exam") leaveExam(); leaveMatch(); closePeek(); closeGroup();
  const nv=C.extra&&(cur==="b"&&/^e-/.test(parts[1]||"")||cur==="book"&&/^e([0-9]+|A)$/.test(parts[1]||""))?"elec":cur==="b"?"book":cur==="today"?"drill":cur; $$(".rail nav a").forEach(a=>{ const on=a.dataset.v===nv; a.classList.toggle("on",on); on?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"); }); $$(".tabs [data-g]").forEach(a=>a.classList.toggle("on",a.dataset.g===groupOf(nv)));
  document.title=`${MODES[nv]?MODES[nv][0]:"Today"}, ${C.name}`; document.body.dataset.v=nv; views[cur](parts.slice(1)); syncLabel();
}
document.addEventListener("keydown", e=>{
  if(e.key==="Escape"&&!$("#group").hidden) return closeGroup(); if(peekOpen()){ if(e.key==="Escape") closePeek(); return; } if($("#find.on")||e.metaKey||e.ctrlKey||e.altKey) return;
  if(/^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName)) return; const onBtn=e.target.closest&&e.target.closest("button,a,summary,[role=button]");
  const n=/^[1-4]$/.test(e.key)?+e.key-1:-1, sp=e.key===" ";
  if($(".opt")&&Q&&!Q.answered&&n>=0){ const b=$$(".opt")[n]; if(b) b.click(); } else if($(".opt")&&Q&&Q.answered&&e.key==="Enter"&&!onBtn){ e.preventDefault(); $("#next").click(); }
  if(cur==="drill"&&DS&&$(".drillcard")){ if(sp&&$("#show")&&!(onBtn&&onBtn.id!=="show")){ e.preventDefault(); $("#show").click(); } else if(n>=0&&$(".rate")){ $(`.rate[data-r="${n}"]`).click(); } }
  if(cur==="flash"&&$("#fc")){ if((sp||e.key==="Enter")&&$("#show")){ e.preventDefault(); $("#show").click(); } else if(e.key==="ArrowLeft"&&$("#miss")) $("#miss").click(); else if(e.key==="ArrowRight"&&$("#hit")) $("#hit").click(); }
  if(cur==="lightning"&&L&&!L.done){ if(e.key==="ArrowLeft") ansL(false); else if(e.key==="ArrowRight") ansL(true); }
});
const start = ()=>{
  views={home:viewHome,today:viewToday,exer:viewExer,book:viewBook,b:viewBookRef,lab:viewLab,drill:viewDrill,build:viewBuild,quiz:viewQuiz,flash:viewFlash,lightning:viewLightning,exam:viewExam,bank:viewBank,review:viewReview,formulas:viewFormulas,elec:viewElec,match:viewMatch,saved:viewSaved,stats:viewStats}; if(C.elements&&typeof viewElements==="function") views.elements=viewElements;
  store(); updateBadge(); route(); window.addEventListener("hashchange", route);
  if(planSynced()) syncOnce(planSync()).then(ch=>{ if(ch&&cur==="home") route(); }).catch(()=>{});
  if(syncOn()){ syncNow(); setInterval(()=>{ if(!document.hidden) syncNow(); },120000); }
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden||pushT) syncNow(); }); window.addEventListener("online",syncNow);
};
// plus.js can be missing for a moment, when an old saved copy of the page meets the new files
window.addEventListener("DOMContentLoaded", ()=>{ const ok=()=>typeof viewStats==="function"; ok()?start():needScript("../core/plus.js",ok).then(start); });
window.addEventListener("pageshow",e=>{ if(e.persisted){ SD.set(mergeState(S,load(KEY,{}))); put("master-last",C.id); if(cur==="home") route(); } });
