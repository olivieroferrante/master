/* Extras of the course page: saved items and notes, chapters read, the Match game, the Progress page, help.
   app.js calls the functions of this file while it draws the pages, so the file is loaded after it. */
"use strict";
// ---------- saved items and notes. Keys: d:S1 (prompt), q:m1 (quiz), f:f1 (card), x:A1 (exercise), b:ch1 (chapter) ----------
const SAVE_KINDS = {
  d:{name:"Drill prompts", get:id=>drillById[id], text:x=>x.q, href:id=>"#drill/"+encodeURIComponent(id)},
  q:{name:"Quiz questions", get:id=>mcqById[id], text:x=>`<p>${tx(x.q)}</p>`, more:x=>`<p class="a">${tx(x.o[0])}</p><p class="e">${tx(x.e)}</p>`},
  f:{name:"Cards", get:id=>D.flash.find(x=>x.id===id), text:x=>`<p>${tx(x.q)}</p>`, more:x=>`<p class="e">${tx(x.a)}</p>`},
  x:{name:"Exercises", get:id=>exById[id], text:x=>`<p><b>${x.id}</b> ${x.title}</p>`, href:id=>"#exer/b/"+encodeURIComponent(id)} };
const isSaved = k => !!(S.saved[k]&&S.saved[k].v), noteOf = k => (S.notes[k]&&S.notes[k].x)||"";
const saveBtn = k => `<button type="button" class="mk ${isSaved(k)?"on":""}" data-mk="${esc(k)}" aria-pressed="${isSaved(k)}" title="Save this for later">${ic("mark")}<span>${isSaved(k)?"Saved":"Save"}</span></button>`;
const noteBox = k => { const t=noteOf(k); return `<details class="scratch mynote" ${t?"open":""}><summary>${t?"Your note":"Add a note"}</summary><textarea class="notes" data-note="${esc(k)}" aria-label="Your note" placeholder="Your own words, a trick to remember, a doubt to ask in class">${esc(t)}</textarea></details>`; };
const savedKeys = () => Object.keys(S.saved).filter(k=>isSaved(k)&&SAVE_KINDS[k[0]]&&SAVE_KINDS[k[0]].get(k.slice(2)));
const noteKeys = () => Object.keys(S.notes).filter(k=>noteOf(k).trim());
document.addEventListener("click", e=>{ const b=e.target.closest("[data-mk]"); if(!b) return; e.stopPropagation(); const k=b.dataset.mk, on=!isSaved(k); S.saved[k]={v:on?1:0,t:Date.now()}; save();
  b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); $("span",b).textContent=on?"Saved":"Save"; if(cur==="saved") viewSaved(); else toast(on?"Saved. You find it in Saved and notes.":"Removed from the saved ones."); }, true);
document.addEventListener("input", e=>{ const t=e.target; if(!t.dataset||!t.dataset.note) return; S.notes[t.dataset.note]={x:t.value,t:Date.now()}; clearTimeout(noteBox.t); noteBox.t=setTimeout(save,500); store(); });

const noteTitle = k => { const id=k.slice(2), K=SAVE_KINDS[k[0]]; if(k[0]==="b"){ const t=S.notes[k].h; return `<p><b>${t?esc(t):"Book"}</b></p>`; } const x=K&&K.get(id); return x?K.text(x):""; };
const noteHref = k => k[0]==="b"?"#book/"+encodeURIComponent(k.slice(2)):SAVE_KINDS[k[0]]&&SAVE_KINDS[k[0]].href?SAVE_KINDS[k[0]].href(k.slice(2)):"";
function viewSaved(){
  const l=savedKeys(), n=noteKeys(), of=c=>l.filter(k=>k[0]===c).map(k=>SAVE_KINDS[c].get(k.slice(2))), d=of("d"), q=of("q"), f=of("f");
  if(!l.length&&!n.length) return render(`<h1>Saved and notes</h1><p class="lead">Nothing here yet. Tap <b>Save</b> on a prompt, a question, a card or an exercise that you want to see again. Under every answer, and at the end of every chapter, you can also write your own note.</p><a class="btn primary" href="#today">Study now</a>`);
  render(`<h1>Saved and notes</h1><p class="lead">What you chose to see again, and what you wrote. They travel with your progress to your other devices.</p>
    <div class="row">${d.length?`<button class="btn primary" id="sd">Drill ${plural(d.length,"saved prompt")}</button>`:""}${q.length?`<button class="btn ${d.length?"":"primary"}" id="sq">Quiz on ${q.length}</button>`:""}${f.length?`<button class="btn" id="sf">Turn ${plural(f.length,"card")}</button>`:""}${n.length?`<button class="btn" id="cp">Copy all the notes</button>`:""}</div>
    ${n.length?`<h2 class="sech">Your notes</h2><div class="mist">${n.sort((a,b)=>S.notes[b].t-S.notes[a].t).map(k=>`<div class="mistake"><div class="q">${noteTitle(k)}</div><div class="att">${esc(noteOf(k))}</div>${noteHref(k)?`<p class="note"><a href="${noteHref(k)}">Open it</a></p>`:""}</div>`).join("")}</div>`:""}
    ${Object.entries(SAVE_KINDS).map(([c,K])=>{ const z=l.filter(k=>k[0]===c); return z.length?`<h2 class="sech">${K.name}</h2><div class="mist">${z.map(k=>{ const x=K.get(k.slice(2)); return `<div class="mistake sv"><div class="svt"><div class="q">${K.text(x)}</div>${K.more?K.more(x):""}${K.href?`<p class="note"><a href="${K.href(k.slice(2))}">Open it</a></p>`:""}</div>${saveBtn(k)}</div>`; }).join("")}</div>`:""; }).join("")}`);
  if($("#sd")) $("#sd").onclick=()=>goDrill(shuffle(d),"Saved prompts"); if($("#sq")) $("#sq").onclick=()=>startQuiz(shuffle(q),"Saved"); if($("#sf")) $("#sf").onclick=()=>{ F={items:shuffle(f),i:0,got:0}; showF(false); };
  if($("#cp")) $("#cp").onclick=()=>{ const strip=h=>{ const e=document.createElement("div"); e.innerHTML=h; return e.textContent.trim(); }, t=`${C.name}: my notes\n\n`+n.map(k=>strip(noteTitle(k))+"\n"+noteOf(k).trim()).join("\n\n"); (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("Copied. Paste them where you like.")).catch(()=>{ const b=openPeek("Your notes"); b.innerHTML=`<textarea class="notes" style="min-height:60vh" readonly>${esc(t)}</textarea>`; $("textarea",b).select(); }); };
}

// ---------- chapters read ----------
const isRead = id => !!(S.read[id]&&S.read[id].v);
function setRead(id,on){ S.read[id]={v:on?1:0,t:Date.now()}; save(); }
// the end of a chapter: mark it as read, write a note, study it
function chapterEnd(ch){
  const items=DR.items.filter(x=>x.ch===ch.n), k="b:"+ch.id;
  return `<section class="chend"><div class="row"><button type="button" class="btn ${isRead(ch.id)?"":"primary"}" id="rd" aria-pressed="${isRead(ch.id)}">${ic("check")}<span>${isRead(ch.id)?"Read. Mark as not read":"Mark as read"}</span></button>${items.length?`<button type="button" class="btn" id="chd">Drill ${plural(items.length,"prompt")} of this chapter</button>`:""}</div>${noteBox(k)}</section>`; }
function wireChapterEnd(ch){ const b=$("#rd"); if(!b) return; b.onclick=()=>{ const on=!isRead(ch.id); setRead(ch.id,on); b.classList.toggle("primary",!on); b.setAttribute("aria-pressed",on); $("span",b).textContent=on?"Read. Mark as not read":"Mark as read"; };
  if($("#chd")) $("#chd").onclick=()=>goDrill(DR.items.filter(x=>x.ch===ch.n),chName(ch)); const t=$("[data-note]",$(".chend")); if(t) t.addEventListener("input",()=>{ setTimeout(()=>{ S.notes[t.dataset.note].h=(chName(ch)?chName(ch)+": ":"")+ch.title; store(); }); }); }

// ---------- MATCH: a name and its formula ----------
let M = null;
const PAIRS = D.match||[], matchPool = () => { const l=PAIRS.filter(p=>sel().includes(p[0])); return l.length>=5?l:PAIRS; };
const secs1 = ms => (ms/1000).toFixed(1)+" s";
function viewMatch(args){
  if(args&&args[0]==="go"){ history.replaceState(null,"","#match"); return startMatch(); } const b=S.best.match;
  render(`<h1>Match</h1><p class="lead">Ten names, ten formulas. Tap a name, then its formula. A wrong pair costs 3 seconds, so think before you tap.</p><div class="panel"><div class="go"><button class="btn primary" id="go">Start</button><span class="note">${plural(matchPool().length,"pair")} on your topics. ${b?`Your record is ${secs1(b)}.`:"No record yet."}</span></div></div>`); $("#go").onclick=startMatch;
}
function startMatch(){ const l=shuffle(matchPool()).slice(0,10); clearInterval(M&&M.timer); M={boards:l.length>5?[l.slice(0,5),l.slice(5)]:[l],b:0,found:[],pick:null,errors:0,wrong:[],t0:Date.now(),n:l.length,done:false}; layBoard(); }
function layBoard(){ const l=M.boards[M.b]; M.found=[]; M.pick=null; M.names=shuffle([...l.keys()]); M.forms=shuffle([...l.keys()]); if(l.length>2&&M.names.every((v,i)=>v===M.forms[i])) M.forms.reverse();
  const before=M.boards.slice(0,M.b).reduce((s,x)=>s+x.length,0);
  render(`<div class="light mt"><div class="ltop"><button type="button" class="iconbtn" data-exit="match" aria-label="Stop">${ic("close")}</button><div class="ltime"><i id="mbar" style="transform:scaleX(${before/M.n})"></i></div><b id="tm">0</b></div>
    <div class="mgrid"><div class="mcol" role="group" aria-label="Names">${M.names.map(i=>`<button type="button" class="mtile nm" data-s="n" data-i="${i}"><span>${l[i][1]}</span></button>`).join("")}</div><div class="mcol" role="group" aria-label="Formulas">${M.forms.map(i=>`<button type="button" class="mtile fm" data-s="f" data-i="${i}"><span>$\\displaystyle ${l[i][2]}$</span></button>`).join("")}</div></div><p class="mmsg" aria-live="polite"></p></div>`,"stage");
  fitTiles(); $$(".mtile").forEach(b=>b.onclick=()=>tapTile(b)); clearInterval(M.timer); M.timer=setInterval(tickM,200); tickM(); }
const matchTime = () => Date.now()-M.t0+3000*M.errors;
function tickM(){ const e=$("#tm"); if(!M||M.done||!e){ if(M) clearInterval(M.timer); return; } e.textContent=Math.floor(matchTime()/1000); }
// a long formula gets a smaller type until it fits in its tile
function fitTiles(){ if(!window.renderMathInElement) return setTimeout(fitTiles,80); requestAnimationFrame(()=>$$(".mtile.fm").forEach(b=>{ const s=$("span",b), w=b.clientWidth-20, h=b.clientHeight-10; let z=21; s.style.fontSize=z+"px"; while(z>10&&(s.offsetWidth>w||s.offsetHeight>h)){ z-=1; s.style.fontSize=z+"px"; } })); }
function tapTile(b){ if(M.done||b.classList.contains("gone")) return; const side=b.dataset.s, i=+b.dataset.i, msg=$(".mmsg"); msg.textContent="";
  if(!M.pick||M.pick.dataset.s===side){ if(M.pick) M.pick.classList.remove("on"); if(M.pick===b){ M.pick=null; return; } M.pick=b; b.classList.add("on"); return; }
  const a=M.pick; M.pick=null; a.classList.remove("on");
  if(+a.dataset.i===i){ [a,b].forEach(z=>{ z.classList.add("gone"); z.disabled=true; }); M.found.push(i); tick(); const before=M.boards.slice(0,M.b).reduce((s,x)=>s+x.length,0); $("#mbar").style.transform=`scaleX(${(before+M.found.length)/M.n})`; if(M.found.length===M.boards[M.b].length) setTimeout(nextBoard,280); }
  else { M.errors++; const p=M.boards[M.b][+(side==="n"?b:a).dataset.i]; if(!M.wrong.includes(p)) M.wrong.push(p); [a,b].forEach(z=>{ z.classList.remove("shk"); void z.offsetWidth; z.classList.add("shk"); }); msg.textContent="Not a pair: 3 seconds more."; tickM(); } }
function nextBoard(){ if(!M||M.done||cur!=="match") return; if(M.b<M.boards.length-1){ M.b++; layBoard(); } else endMatch(); }
function endMatch(){ M.done=true; clearInterval(M.timer); const t=matchTime(), old=S.best.match||0, rec=M.n===10&&(!old||t<old); if(rec) S.best.match=t; save();
  render(doneCard((t/1000).toFixed(1),null,rec?"A new record":"All matched",`${M.errors?plural(M.errors,"wrong pair"):"No wrong pairs"}, ${secs1(t)} in all. ${S.best.match?`Your record is ${secs1(S.best.match)}.`:""}`,`<button class="btn primary" id="again">Play again</button><a class="btn" href="#formulas">All the formulas</a><a class="btn" href="#home">Today</a>`)+(M.wrong.length?`<h2 class="sech">Look at these again</h2><div class="fsheet">${M.wrong.map(p=>`<div class="formula"><div class="l">${p[1]}</div><div class="f">$\\displaystyle ${p[2]}$</div></div>`).join("")}</div>`:"")); again("again",startMatch); }
const leaveMatch = () => { if(M&&!M.done){ M.done=true; clearInterval(M.timer); } };

// ---------- the pace towards the exam ----------
function pace(){ const iso=examDate(C.id); if(!iso) return null; const days=daysTo(iso); if(days<1) return null; const left=DR.items.filter(x=>inSel(x)&&!S.drill[x.id]).length, span=days>10?days-7:Math.max(1,days-1); return {days,left,span,week:days>10,per:Math.ceil(left/span)}; }
function paceText(){ const p=pace(); if(!p) return examDate(C.id)?"":`<p class="note"><a href="../index.html#plan/${C.id}">Set the exam date</a> and this page tells you how many new prompts to do each day.</p>`;
  if(!p.left) return `<p>You have seen every prompt of your topics. From now to the exam: reviews and simulations.</p>`;
  return `<p>To see all your prompts ${p.week?"a week before the exam":"before the exam"}, do <b>${p.per} new ${p.per===1?"prompt":"prompts"} a day</b>. ${p.left} are left, in ${plural(p.span,"day")}.</p>`; }

// ---------- PROGRESS ----------
// one series, one colour: thin columns with the value on hover, and the same numbers in a table
function columns(list, what){
  const W=720,H=170,b=24,max=Math.max(4,...list.map(x=>x.n)), bw=W/list.length, top=list.reduce((m,x,i)=>x.n>=list[m].n?i:m,0);
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H+b}" role="img" aria-label="${what}: ${list.filter(x=>x.n).map(x=>x.full+" "+x.n).join(", ")||"nothing yet"}"><line x1="0" x2="${W}" y1="${H}" y2="${H}" class="ax"/>${list.map((x,i)=>{ const h=x.n?Math.max(4,(H-26)*x.n/max):0, X=i*bw+1.5, w=Math.min(bw-3,26), x0=X+(bw-3-w)/2, r=Math.min(4,h/2,w/2);
    return `<g class="col" tabindex="${x.n?0:-1}" data-tip="${esc(x.full)}: ${x.n}"><rect x="${i*bw}" y="0" width="${bw}" height="${H}" fill="transparent"/>${h?`<path d="M${x0} ${H}V${H-h+r}q0 ${-r} ${r} ${-r}h${w-2*r}q${r} 0 ${r} ${r}V${H}z"/>`:""}${x.n&&i===top?`<text x="${x0+w/2}" y="${H-h-7}">${x.n}</text>`:""}${x.lab?`<text class="lb" x="${x0+w/2}" y="${H+18}">${x.lab}</text>`:""}</g>`; }).join("")}</svg><div class="tip" hidden></div></div>
    <details class="scratch tbl"><summary>The same numbers in a table</summary><div class="tw"><table class="dt"><tr><th>Day</th><th>${what}</th></tr>${list.filter(x=>x.n).map(x=>`<tr><td>${x.full}</td><td>${x.n}</td></tr>`).join("")||`<tr><td colspan="2">Nothing yet</td></tr>`}</table></div></details>`; }
function wireTips(){ $$(".chart").forEach(c=>{ const tip=$(".tip",c), show=g=>{ const r=g.getBoundingClientRect(), p=c.getBoundingClientRect(); tip.textContent=g.dataset.tip; tip.hidden=false; tip.style.left=Math.max(50,Math.min(p.width-50,r.left-p.left+r.width/2))+"px"; }; $$(".col",c).forEach(g=>{ g.addEventListener("pointerenter",()=>show(g)); g.addEventListener("click",()=>show(g)); g.addEventListener("focus",()=>show(g)); }); c.addEventListener("pointerleave",()=>tip.hidden=true); c.addEventListener("focusout",()=>tip.hidden=true); }); }
const dayAt = i => { const d=new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()+i); return d; };
const fullDay = d => d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
function topicRow(t){
  const m=D.mcq.concat(D.tf).filter(x=>x.t===t.id).map(x=>S.mcq[x.id]||S.tf[x.id]).filter(Boolean), seen=m.reduce((s,r)=>s+r.seen,0), right=m.reduce((s,r)=>s+r.right,0), dr=DR.items.filter(x=>x.t===t.id);
  return {t, p:topicMastery(t.id), acc:seen?right/seen:null, known:dr.filter(x=>S.drill[x.id]&&S.drill[x.id].b>=3).length, seen:dr.filter(x=>S.drill[x.id]).length, n:dr.length}; }
// what to do on a weak topic: prompts due, then never seen, then the ones with the lowest box
function weakSession(id){ const l=DR.items.filter(x=>x.t===id), e=endOfToday(), w=x=>{ const r=S.drill[x.id]; return !r?1:r.due<=e?0:2+r.b; }; return l.slice().sort((a,b)=>w(a)-w(b)).slice(0,S.dopt.n); }
function viewStats(){
  const tot=Object.values(S.days).reduce((a,b)=>a+b,0), nd=Object.keys(S.days).length, week=[...Array(7).keys()].reduce((s,i)=>s+(S.days[dayKey(dayAt(-i))]||0),0), ans=Object.values(S.mcq).concat(Object.values(S.tf)), seen=ans.reduce((s,r)=>s+r.seen,0), right=ans.reduce((s,r)=>s+r.right,0);
  const rows=D.topics.map(topicRow).filter(r=>r.n||D.mcq.some(x=>x.t===r.t.id)).sort((a,b)=>a.p-b.p), pc=paceText();
  const past=[...Array(30).keys()].map(i=>{ const d=dayAt(i-29); return {n:S.days[dayKey(d)]||0, full:fullDay(d), lab:(29-i)%7===0?(i===29?"today":d.toLocaleDateString("en-GB",{day:"numeric",month:"short"})):""}; });
  const e0=endOfToday(), dues=DR.items.map(x=>S.drill[x.id]&&S.drill[x.id].due).filter(Boolean).concat(D.flash.map(x=>S.fdue[x.id]).filter(Boolean)), next=[...Array(14).keys()].map(i=>{ const d=dayAt(i), hi=e0+i*DAY, lo=i?hi-DAY:-Infinity; return {n:dues.filter(t=>t<=hi&&t>lo).length, full:i?fullDay(d):"Today", lab:i%2?"":i?d.toLocaleDateString("en-GB",{day:"numeric",month:"short"}):"today"}; });
  const known=DR.items.filter(x=>S.drill[x.id]&&S.drill[x.id].b>=3).length, learning=DR.items.filter(x=>S.drill[x.id]&&S.drill[x.id].b<3).length, never=DR.items.length-known-learning, ex=S.exams.slice().reverse();
  render(`<h1>Progress</h1><p class="lead">${tot?`${plural(tot,"answer")} in ${plural(nd,"day")}, ${week} in the last week.${seen?` ${Math.round(100*right/seen)}% of the quiz and lightning answers were right.`:""}`:"No answers yet. Study for ten minutes and this page starts to fill."}</p>
    ${pc?`<div class="panel pacep"><h2>The pace</h2><div>${pc}</div></div>`:""}
    <h2 class="sech">Topics, the weakest first</h2><p class="note">A prompt counts as known when you remembered it so well that it comes back only after four days or more. Tap a topic to work on it now.</p>
    <div class="rows">${rows.map(r=>`<button type="button" class="rowb tr" data-t="${r.t.id}"><span class="rt"><b class="tn">${esc(r.t.name)}</b><small>${r.known} of ${r.n} prompts known, ${r.seen-r.known} in progress${r.acc!=null?`, ${Math.round(100*r.acc)}% right in the quiz`:""}</small></span><span class="tbar"><i style="width:${Math.round(100*r.p)}%"></i></span><em>${Math.round(100*r.p)}%</em></button>`).join("")}</div>
    <h2 class="sech">The ${DR.items.length} drill prompts</h2><div class="split" role="img" aria-label="${known} known, ${learning} in progress, ${never} never seen">${[[known,"k"],[learning,"l"],[never,"n"]].filter(x=>x[0]).map(([n,c])=>`<i class="${c}" style="flex:${n}"></i>`).join("")}</div><p class="splitl"><span><i class="k"></i>${known} known</span><span><i class="l"></i>${learning} in progress</span><span><i class="n"></i>${never} never seen</span></p>
    <h2 class="sech">Answers in the last 30 days</h2>${columns(past,"Answers")}
    <h2 class="sech">Reviews that come back in the next two weeks</h2>${columns(next,"Prompts and cards")}
    <h2 class="sech">Exam simulations</h2>${ex.length?`<div class="rows">${ex.map(r=>`<div class="rowb"><span class="rk wide">${+r.score.toFixed(1)}/${r.max.toFixed(0)}</span><span class="rt">${esc(r.name||(r.qs?"Questions "+r.qs.join(", "):""))}</span><span class="tbar" style="flex:0 0 90px"><i style="width:${Math.round(100*r.score/r.max)}%"></i></span><span class="rn">${new Date(r.d).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</span></div>`).join("")}</div>`:`<p>None yet. <a href="#exam">Do the first one</a>, even if you are not ready: it shows what to study.</p>`}`);
  $$(".tr").forEach(b=>b.onclick=()=>{ const l=weakSession(b.dataset.t); if(l.length) goDrill(l,topicById[b.dataset.t].name); }); wireTips();
}

// ---------- help with the keys ----------
const KEYHELP = [["?","This help"],["/ or Cmd K","Search in every course"],["Space","Show the answer, turn the card"],["1 2 3 4","Rate the answer, choose an answer in the quiz"],["Enter","Next question"],["U","Undo the last rating in the drill"],["S","Save the prompt or the question you are looking at"],["← →","Cards: missed, knew it. Lightning: false, true"],["Esc","Close a panel"]];
function openKeys(){ const b=openPeek("Keys"); b.innerHTML=`<table class="dt keyt">${KEYHELP.map(([k,t])=>`<tr><th>${k}</th><td>${t}</td></tr>`).join("")}</table>`; }
document.addEventListener("keydown", e=>{ if(e.metaKey||e.ctrlKey||e.altKey||/^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName)||peekOpen()||$("#find.on")) return;
  if(e.key==="?"){ e.preventDefault(); openKeys(); } else if((e.key==="u"||e.key==="U")&&$("#undo")) $("#undo").click(); else if((e.key==="s"||e.key==="S")&&$(".work [data-mk],.fcard [data-mk]")) $(".work [data-mk],.fcard [data-mk]").click(); });
