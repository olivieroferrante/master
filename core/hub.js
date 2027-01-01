/* Home page: posters, games, plan of the master's, settings. */
(function(){
"use strict";
const app=$("#app"); let arts=[], cur="home";
const NAV={home:["home","Courses"],play:["play","Play"],plan:["plan","Plan"],todo:["todo","To do"],settings:["gear","Settings"]};
$$(".hnav a").forEach(a=>{ const [i,t]=NAV[a.dataset.v]; a.innerHTML=ic(i)+`<span>${t}</span>`; });
$(".hnav button").innerHTML=ic("search")+`<span>Search</span>`;

const stats=c=>{ const s=progressOf(c); return {s, due:dueCount(s), wrong:Object.keys(s.wrong).length, started:Object.keys(s.drill).length>0||Object.keys(s.mcq).length>0}; };
const url=(c,h)=>`${c.folder}/index.html${h?"#"+h:""}`;
// the course to put first: the next exam, or the last one opened, or the first
function lead(){ const last=load("master-last",null), withDate=COURSES.filter(c=>examDate(c.id)&&daysTo(examDate(c.id))>=0).sort((a,b)=>examDate(a.id)<examDate(b.id)?-1:1); return last&&courseById[last]?last:withDate[0]?withDate[0].id:COURSES[0].id; }

function viewHome(){
  const first=lead(), order=COURSES.slice();
  document.title="Engineering Physics";
  app.innerHTML=`<h1 class="vh">My courses</h1><section class="wall" aria-label="Courses">${order.map(c=>{ const x=stats(c), ex=examText(c.id);
    const todo=x.due?`${plural(x.due,"review")} due today`:x.started?"No reviews due today":"Not started yet";
    return `<article class="poster ${c.id===first?"open":""}" data-c="${c.id}" style="${paletteVars(c.palette)};view-transition-name:poster-${c.id}">
      <canvas class="art" aria-hidden="true"></canvas>
      <h2 class="ptitle">${c.words.map(w=>`<span>${w}</span>`).join(" ")}</h2>
      <a class="cover" href="${url(c)}" aria-label="${esc(c.name)}"></a>
      <div class="pfoot"><p class="pfacts">${ex?`<b>${ex}</b>`:`<a class="setdate" href="#plan/${c.id}">Set the exam date</a>`}<span>${todo}</span></p>
        <p class="pshort"><b>${x.due||""}</b></p>
        <a class="btn onposter" href="${url(c,"today")}">Study now</a></div></article>`; }).join("")}</section>
  <section class="under"><div class="stops"><h2>Where you stopped</h2><ul>${order.map(c=>{ const {s,wrong}=stats(c), l=[];
      if(s.bookAt) l.push(`<a href="${url(c,"book/"+encodeURIComponent(s.bookAt.ch)+(s.bookAt.id?"/"+encodeURIComponent(s.bookAt.id):""))}">Read on: ${esc((s.bookAt.t||"the book").replace(/&/g,"&"))}</a>`);
      if(c.keys.exam&&load(c.keys.exam,null)) l.push(`<a href="${url(c,"exam")}">Go back to the exam you left open</a>`);
      if(wrong) l.push(`<a href="${url(c,"review")}">Fix ${plural(wrong,"mistake")}</a>`);
      if(!l.length) l.push(`<a href="${url(c,"book")}">Open the book</a>`);
      return `<li style="${paletteVars(c.palette)}"><b>${esc(c.short)}</b>${l.join("")}</li>`; }).join("")}</ul></div>
    <div class="weeks">${weeks()}</div></section>`;
  fit(); arts.forEach(a=>a.stop()); arts=$$(".poster").map((p,i)=>ART.mount($(".art",p),courseById[p.dataset.c].art,courseById[p.dataset.c].palette,{host:p,start:4+i*3,zone:h=>zone(p,h)}));
  const open=p=>$$(".poster").forEach(q=>q.classList.toggle("open",q===p));
  if(matchMedia("(hover:hover)").matches) $$(".poster").forEach(p=>{ let t; p.addEventListener("pointerenter",()=>{ t=setTimeout(()=>open(p),70); }); p.addEventListener("pointerleave",()=>clearTimeout(t)); });
  $$(".poster").forEach(p=>p.addEventListener("focusin",()=>open(p)));
}
// the free part of a poster, between the title and the foot, where the artwork is drawn
function zone(p,h){ if(innerWidth<=860&&!p.classList.contains("open")) return [0,h]; const t=$(".ptitle",p), f=$(".pfoot",p); return [Math.min(h*.8,t.offsetTop+t.offsetHeight),h-f.offsetHeight]; }
// how wide is the longest line of each title, in em, in the narrow and in the wide cut of the typeface
function fit(){ const m=document.createElement("span"); m.className="measure"; document.body.appendChild(m);
  $$(".poster").forEach(p=>["n","w"].forEach(k=>{ m.dataset.k=k; let M=0; $$(".ptitle span",p).forEach(s=>s.textContent.split(k==="n"?/\u00AD/:/$^/).forEach((q,i,a)=>{ m.textContent=q.replace(/\u00AD/g,"")+(i<a.length-1?"-":""); M=Math.max(M,m.getBoundingClientRect().width/100); })); p.style.setProperty("--em-"+k,(M*1.015).toFixed(3)); }));
  m.remove(); }

// the last twelve weeks, one dot a day, as big as the work done
function weeks(){ const all={}; COURSES.forEach(c=>{ const d=progressOf(c).days; for(const k in d){ (all[k]=all[k]||{n:0,by:{}}).n+=d[k]; all[k].by[c.id]=d[k]; } });
  const st=streakOf(all), end=new Date(); end.setHours(12,0,0,0); const wd=(end.getDay()+6)%7, start=new Date(end); start.setDate(end.getDate()-wd-77);
  let h=""; for(let w=0;w<12;w++) for(let i=0;i<7;i++){ const d=new Date(start); d.setDate(start.getDate()+w*7+i); if(d>end) continue; const x=all[dayKey(d)], n=x?x.n:0, r=n?Math.min(10,3.6+Math.sqrt(n)*.72):1.6, top=x?Object.entries(x.by).sort((a,b)=>b[1]-a[1])[0][0]:null;
    h+=`<circle cx="${12+w*24}" cy="${12+i*24}" r="${r.toFixed(1)}" ${top?`fill="${courseById[top].palette.ground}"`:`class="none"`}><title>${d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}: ${n?plural(n,"answer"):"no answers"}</title></circle>`; }
  const total=Object.values(all).reduce((s,x)=>s+x.n,0);
  return `<h2>${st>1?`${st} days in a row`:st===1?"One day done, keep going":"Start a new streak today"}</h2><svg viewBox="0 0 288 168" role="img" aria-label="Answers per day in the last twelve weeks">${h}</svg><p class="note">Each column is a week, from Monday. The dot grows with the answers you gave${total?` (${total.toLocaleString("en-GB")} so far)`:""}.</p>`; }

// ---------- play ----------
let playC=null;
function viewPlay(){
  document.title="Play"; playC=playC||lead(); const c=courseById[playC], x=stats(c), p=c.palette;
  const G=[["lightning","Lightning","True or false, against a 60-second clock.",x.s.best.lightning?`Your record is ${x.s.best.lightning}`:"No record yet","lightning/go"],["match","Match","Ten names and ten formulas. Find the pairs as fast as you can.",x.s.best.match?`Your record is ${(x.s.best.match/1000).toFixed(1)} s`:"No record yet","match/go"],["flash","Cards","Turn a card, then swipe it: right if you knew it, left if not.","15 cards","flash"],["quiz","Quiz","Four answers, one is right. Your misses come back first.","10 questions","quiz/go"],["build","Build","A derivation is cut into steps. Put them back in order.","1 derivation","build/go"]];
  app.innerHTML=`<div class="page play" style="${paletteVars(p)}"><h1>Five minutes to play</h1>
    <div class="cseg" role="group" aria-label="Course">${COURSES.map(k=>`<button type="button" data-c="${k.id}" style="${paletteVars(k.palette)}" aria-pressed="${k.id===playC}">${esc(k.short)}</button>`).join("")}</div>
    <div class="games">${G.map((g,i)=>`<a class="game g${i}" href="${url(c,g[4])}">${ic(g[0])}<h2>${g[1]}</h2><p>${g[2]}</p><small>${g[3]}</small></a>`).join("")}</div></div>`;
  $$(".cseg button").forEach(b=>b.onclick=()=>{ playC=b.dataset.c; viewPlay(); $(`.cseg [data-c=${playC}]`).focus({preventScroll:true}); });
}

// ---------- plan: the two years as an underground map ----------
const LINES=["#E1261C","#2E9B47","#F5B400","#1D5FBF"], SEM=["First semester","Second semester","Third semester","Fourth semester"], YEARS=["2026/27","2027/28"];
function viewPlan(args){
  document.title="Plan of the master's"; const p=getPlan(), it=planItems(p), done=it.filter(x=>x.grade), cfu=done.reduce((s,x)=>s+(+x.cfu||0),0), w=done.filter(x=>+x.cfu), avg=w.length?w.reduce((s,x)=>s+x.grade*x.cfu,0)/w.reduce((s,x)=>s+ +x.cfu,0):null;
  const next=it.filter(x=>x.date&&!x.grade&&daysTo(x.date)>=0).sort((a,b)=>a.date<b.date?-1:1)[0];
  app.innerHTML=`<div class="page plan"><h1>Two years, four lines, 120 credits</h1>
    <p class="lead">${next?`Next stop: <b>${esc(next.name)}</b>, ${niceDate(next.date)} (${daysTo(next.date)===0?"today":daysTo(next.date)===1?"tomorrow":"in "+daysTo(next.date)+" days"}). `:""}${done.length?`You passed ${plural(done.length,"exam")} and earned ${cfu} of 120 credits.${avg?` Weighted average ${avg.toFixed(2)}, which is ${(avg*110/30).toFixed(1)} out of 110.`:""}`:"Each stop is an exam. Tap one to add its date, credits and grade."}</p>
    <div class="cfubar" role="img" aria-label="${cfu} of 120 credits"><i style="width:${Math.min(100,cfu/1.2)}%"></i></div>
    <div class="map" id="map"></div></div>`;
  drawMap(it,next); if(args&&args[0]) editItem(args[0]);
}
function drawMap(it,next){
  const box=$("#map"), W=box.clientWidth; box.innerHTML="";
  const label=x=>`<b>${esc(x.name)}</b><small>${[x.grade?"Passed":x.date?niceDate(x.date,{day:"numeric",month:"short"}):"No date yet", x.cfu?x.cfu+" credits":""].filter(Boolean).join(", ")}</small>`;
  const dot=x=>`<span class="dot ${x.grade?"done":""}" ${x.course&&courseById[x.course]?`style="--cg:${courseById[x.course].palette.ground}"`:""}>${gradeText(x)}</span>`;
  if(W<860){ // iPhone: one vertical line
    box.className="map tall"; box.innerHTML=[1,2,3,4].map(s=>{ const l=it.filter(x=>x.sem===s); return `<section style="--line:${LINES[s-1]}"><h2>${SEM[s-1]} <small>${YEARS[s>2?1:0]}</small></h2><ol>${l.map(x=>`<li><button type="button" data-id="${x.id}" class="${next&&x.id===next.id?"next":""}">${dot(x)}<span>${label(x)}</span></button></li>`).join("")}<li><button type="button" class="add" data-add="${s}"><span class="dot">${ic("plus")}</span><span>Add an exam</span></button></li></ol></section>`; }).join("");
  } else { box.className="map wide"; const rowH=300, H=rowH*2, step=34, pad=26, mid=W/2; let svg="", html="";
    [0,1].forEach(y=>{ const y0=y*rowH+150-step/2, y1=y0+step, s1=y*2+1, s2=s1+1, a=LINES[s1-1], b=LINES[s2-1];
      svg+=`<path d="M${y?-20:pad} ${y0}H${mid-step}" stroke="${a}"/><path d="M${mid-step} ${y0}L${mid} ${y1}H${y?W-pad:W+20}" stroke="${b}"/>`;
      html+=`<h2 class="sem" style="left:${pad-8}px;top:${y*rowH}px">${SEM[s1-1]} <small>${YEARS[y]}</small></h2><h2 class="sem" style="left:${mid+step}px;top:${y*rowH}px">${SEM[s2-1]} <small>${YEARS[y]}</small></h2>`;
      [[s1,pad+12,mid-step-34,y0],[s2,mid+34,W-pad-12,y1]].forEach(([s,x0,x1,yy])=>{ const l=it.filter(x=>x.sem===s), n=l.length+1; l.concat({add:s}).forEach((x,i)=>{ const X=x0+(n===1?0:(x1-x0)*i/Math.max(n-1,3)), up=i%2===1, wmax=Math.max(110,(x1-x0)/Math.max(n-1,3)*1.75-12);
        html+=x.add?`<button type="button" class="st add" data-add="${s}" style="left:${X}px;top:${yy}px" aria-label="Add an exam to the ${SEM[s-1].toLowerCase()}"><span class="dot">${ic("plus")}</span></button>`
          :`<button type="button" class="st ${up?"up":""} ${next&&x.id===next.id?"next":""}" data-id="${x.id}" style="left:${X}px;top:${yy}px">${dot(x)}<span class="lb" style="width:${Math.min(170,wmax)}px">${label(x)}</span></button>`; }); }); });
    box.style.height=H+"px"; box.innerHTML=`<svg width="${W}" height="${H}" aria-hidden="true">${svg}</svg>${html}`; }
  $$("[data-id]",box).forEach(b=>b.onclick=()=>editItem(b.dataset.id)); $$("[data-add]",box).forEach(b=>b.onclick=()=>editItem(null,+b.dataset.add));
}
function editItem(id, sem){
  const p=getPlan(), x=id?p.items[id]:{sem:sem||1}; if(!x) return; const d=document.createElement("dialog"); d.className="sheet"; d.setAttribute("aria-labelledby","dlgt");
  d.innerHTML=`<form method="dialog"><h2 id="dlgt">${id?esc(x.name):"Add an exam"}</h2>
    <label>Name<input name="name" required maxlength="80" value="${esc(x.name||"")}" autocomplete="off"></label>
    <div class="two"><label>Semester<select name="sem">${SEM.map((s,i)=>`<option value="${i+1}" ${x.sem===i+1?"selected":""}>${s}</option>`).join("")}</select></label><label>Exam date<input type="date" name="date" value="${x.date||""}"></label></div>
    <div class="two"><label>Credits (CFU)<input name="cfu" type="number" min="0" max="60" step="0.5" inputmode="decimal" value="${x.cfu||""}"></label><label>Grade<select name="grade"><option value="">Not taken yet</option>${[31,...Array.from({length:13},(_,i)=>30-i)].map(g=>`<option value="${g}" ${(x.laude?31:x.grade)===g?"selected":""}>${g===31?"30 e lode":g}</option>`).join("")}</select></label></div>
    <div class="actions">${id&&!x.course?`<button class="btn quiet" value="del" formnovalidate>Remove</button>`:""}<button class="btn" value="no" formnovalidate>Cancel</button><button class="btn primary" value="ok">Save</button></div></form>`;
  document.body.appendChild(d); d.addEventListener("click",e=>{ if(e.target===d) d.close("no"); });
  d.addEventListener("close",()=>{ const v=d.returnValue, f=new FormData($("form",d)); d.remove(); if(location.hash.startsWith("#plan/")) history.replaceState(null,"","#plan"); if(v!=="ok"&&v!=="del") return; const q=getPlan();
    if(v==="del") q.items[id]={id,gone:1,t:Date.now()};
    else { const k=id||"x"+Date.now().toString(36), g=+f.get("grade"); q.items[k]=Object.assign({},q.items[k],{id:k,name:String(f.get("name")).trim()||"Exam",sem:+f.get("sem"),date:f.get("date")||"",cfu:+f.get("cfu")||0,grade:g?Math.min(30,g):0,laude:g===31,t:Date.now()}); }
    savePlan(q); viewPlan(); syncPlan(); });
  d.showModal(); if(id) $("[name=date]",d).focus({preventScroll:true});
}
const syncPlan=pushPlan;

// ---------- to do: day by day, for one course or for all ----------
let todoC="", addDay="";
function viewTodo(args){
  if(args&&args[0]!=null&&(courseById[args[0]]||args[0]==="all")){ todoC=args[0]==="all"?"":args[0]; history.replaceState(null,"","#todo"); }
  document.title="To do"; const now=isoToday(), all=taskList(todoC), late=all.filter(x=>x.day<now&&!x.done), past=all.filter(x=>x.day<now&&x.done).reverse(), days=[...new Set([now,...all.filter(x=>x.day>=now).map(x=>x.day)])].sort(), openPast=$("#past")&&$("#past").open;
  const o={tag:!todoC,edit:true}, T=all.filter(x=>x.day===now), left=T.filter(x=>!x.done).length, ex=todoC?examText(todoC):"";
  if(!addDay||addDay<now) addDay=now;
  const rows=(l,q)=>`<ul class="tasks">${l.map(x=>taskRow(x,Object.assign({},o,q))).join("")}</ul>`;
  app.innerHTML=`<div class="page todo"><h1>Day by day</h1>
    <p class="lead">${ex?`<b>${ex}</b>. `:""}${!T.length?"Nothing planned for today.":left?`${plural(left,"thing")} left for today${T.length>left?`, ${T.length-left} done`:""}.`:"Everything for today is done."}</p>
    <div class="cseg" role="group" aria-label="Course"><button type="button" data-c="" aria-pressed="${!todoC}">All</button>${COURSES.map(k=>`<button type="button" data-c="${k.id}" style="${paletteVars(k.palette)}" aria-pressed="${k.id===todoC}">${esc(k.short)}</button>`).join("")}</div>
    <form class="addtask" id="addt"><input class="field" name="text" maxlength="200" required autocomplete="off" aria-label="What to do" placeholder="Add something to do"><input class="field" type="date" name="day" required aria-label="Day" value="${addDay}">${todoC?"":`<select class="field" name="course" aria-label="Course"><option value="">No course</option>${COURSES.map(k=>`<option value="${k.id}">${esc(k.short)}</option>`).join("")}</select>`}<button class="btn primary">Add</button></form>
    ${late.length?`<section class="day late"><div class="dhead"><h2>Left behind</h2><button type="button" class="btn sm" id="move">Move to today</button></div>${rows(late,{day:true})}</section>`:""}
    ${days.map(d=>{ const l=all.filter(x=>x.day===d); return `<section class="day ${d===now?"now":""}"><div class="dhead"><h2>${dayName(d)}</h2>${l.length?`<span>${l.filter(x=>x.done).length} of ${l.length} done</span>`:""}</div>${l.length?rows(l):`<p class="note">Nothing planned. Add something above.</p>`}</section>`; }).join("")}
    ${past.length?`<details id="past" ${openPast?"open":""}><summary>Done on the past days (${past.length})</summary>${rows(past,{day:true})}</details>`:""}</div>`;
  $$(".cseg button").forEach(b=>b.onclick=()=>{ todoC=b.dataset.c; viewTodo(); $(`.cseg [data-c="${todoC}"]`).focus({preventScroll:true}); });
  $("#addt").onsubmit=e=>{ e.preventDefault(); const f=new FormData(e.target), t=String(f.get("text")).trim(), k=todoC||f.get("course")||""; if(!t) return; addDay=f.get("day"); setTask(null,{text:t,day:addDay,course:k}); viewTodo(); const s=$("#addt [name=course]"); if(s) s.value=k; $("#addt [name=text]").focus({preventScroll:true}); };
  if($("#move")) $("#move").onclick=()=>{ late.forEach(x=>setTask(x.id,{day:now})); viewTodo(); };
  $$("[data-task]").forEach(li=>{ const id=li.dataset.task; $("input",li).onchange=e=>{ setTask(id,{done:e.target.checked?1:0}); viewTodo(); const b=$$("[data-task]").find(z=>z.dataset.task===id); if(b) $("input",b).focus({preventScroll:true}); }; $("[data-edit]",li).onclick=()=>editTask(id); });
}
function editTask(id){
  const x=getPlan().tasks[id]; if(!x) return; const d=document.createElement("dialog"); d.className="sheet"; d.setAttribute("aria-labelledby","dlgt");
  d.innerHTML=`<form method="dialog"><h2 id="dlgt">Change this</h2><label>What to do<input name="text" required maxlength="200" value="${esc(x.text)}" autocomplete="off"></label>
    <div class="two"><label>Day<input type="date" name="day" required value="${x.day}"></label><label>Course<select name="course"><option value="">No course</option>${COURSES.map(k=>`<option value="${k.id}" ${x.course===k.id?"selected":""}>${esc(k.short)}</option>`).join("")}</select></label></div>
    <div class="actions"><button type="button" class="btn quiet" id="tdel">Remove</button><button type="button" class="btn" id="tno">Cancel</button><button class="btn primary" value="ok">Save</button></div></form>`;
  document.body.appendChild(d); d.addEventListener("click",e=>{ if(e.target===d) d.close("no"); }); $("#tdel",d).onclick=()=>d.close("del"); $("#tno",d).onclick=()=>d.close("no");
  d.addEventListener("close",()=>{ const v=d.returnValue, f=new FormData($("form",d)); d.remove(); if(v==="del") setTask(id,{gone:1}); else if(v==="ok"){ const k=f.get("course")||""; setTask(id,{text:String(f.get("text")).trim()||x.text,day:f.get("day")||x.day,course:k,go:k===x.course?x.go||"":""}); } else return; viewTodo(); });
  d.showModal();
}
const typing=()=>{ const i=$("#addt [name=text]"); return !!(i&&(i.value||document.activeElement===i)); };

// ---------- settings ----------
function viewSettings(){
  document.title="Settings"; const sy=syncState(), t=THEME.get(), last=Math.max(0,...sy.on.map(x=>x.s.last||0));
  app.innerHTML=`<div class="page settings"><h1>Settings</h1>
    <section><h2>Light or dark</h2><div class="seg" id="th">${[["auto","Same as the device"],["light","Light"],["dark","Dark"]].map(([k,l])=>`<button type="button" data-k="${k}" class="${t===k?"on":""}" aria-pressed="${t===k}">${l}</button>`).join("")}</div></section>
    <section><h2>Sync between Mac and iPhone</h2>${sy.on.length?`<p>${sy.all?"All your courses are connected":`${sy.on.map(x=>esc(x.c.short)).join(" and ")} ${sy.on.length>1?"are":"is"} connected`}${sy.login?` to the GitHub account <b>${esc(sy.login)}</b>`:""}${planSynced()?", and so is the plan":""}. <span id="syst">${last?`Last sync ${new Date(last).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}.`:""}</span></p>
        <div class="row"><button class="btn primary" id="now">Sync now</button>${sy.all&&planSynced()?"":`<button class="btn" id="rest">Connect everything</button>`}<button class="btn" id="off">Disconnect this device</button></div>`
      :`<p>Progress is saved only on this device. To share it, connect the same GitHub account on each device. You do this once, for all the courses.</p>
        <ol class="howto"><li>Open <a href="https://github.com/settings/tokens/new?scopes=gist&description=Engineering%20Physics%20sync" target="_blank" rel="noopener">this GitHub page</a>. The name and the <b>gist</b> box are already filled in: leave the other boxes empty.</li><li>Choose an expiry date, press <b>Generate token</b> and copy it.</li><li>Paste it here.</li></ol>
        <form id="tk" class="row"><input type="password" id="tok" class="field" aria-label="GitHub token" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ghp_…"><button class="btn primary">Connect</button></form>`}<p id="cmsg" class="note" role="status"></p>
      <p class="note">Your progress goes to secret gists on your own GitHub account. The token stays in this browser and is sent only to api.github.com.</p></section>
    <section><h2>Use it without internet</h2>${canOffline?`<p id="offt">Pages you open are saved automatically. You can also save everything now, about 30 MB, so the whole site works on a train.</p><div class="row"><button class="btn" id="offl">Save everything on this device</button></div>`:`<p>You opened the site from a file, so it already works without internet. On the published site, a button here saves everything on the iPhone.</p>`}
      <p class="note">On the iPhone, open the site in Safari, tap Share, then “Add to Home Screen”. It opens full screen, like an app.</p></section>
    <section><h2>Backup</h2><p>Save the progress of every course and the plan in one file, or bring it back. Loading a backup adds to what is here: nothing is overwritten by older answers.</p><div class="row"><button class="btn" id="exp">Save a backup file</button><label class="btn">Load a backup file<input type="file" id="imp" accept="application/json,.json" hidden></label></div></section></div>`;
  $$("#th button").forEach(b=>b.onclick=()=>{ THEME.set(b.dataset.k); viewSettings(); });
  const msg=(h,bad)=>{ const e=$("#cmsg"); if(e){ e.textContent=h; e.className="note"+(bad?" bad":""); } };
  const conn=async(tok)=>{ msg("Connecting…"); try{ await connectAll(tok); await syncAll(); viewSettings(); toast("Connected. Your progress is up to date."); }catch(e){ msg(e.status===401?"GitHub refused the token. Check that you copied all of it.":e.status===403||e.status===404?"The token works, but it can't use gists. Tick the gist box when you create it.":"GitHub can't be reached. Check the connection and try again.",true); } };
  if($("#tk")) $("#tk").onsubmit=e=>{ e.preventDefault(); const v=$("#tok").value.trim(); if(!/^(ghp_|github_pat_|gho_)/.test(v)) return msg("This is not a GitHub token: it should start with ghp_.",true); conn(v); };
  if($("#rest")) $("#rest").onclick=()=>conn(sy.token);
  if($("#now")) $("#now").onclick=async()=>{ msg("Syncing…"); try{ await syncAll(true); viewSettings(); toast("Everything is synced."); }catch(e){ msg(SYNC_ERR(e),true); } };
  if($("#off")) $("#off").onclick=()=>{ if(confirm("Disconnect this device? Your progress stays here and on GitHub, but it will no longer sync.")){ COURSES.map(c=>c.keys.sync).concat(PLAN_SYNC).forEach(k=>localStorage.removeItem(k)); viewSettings(); } };
  if($("#offl")) $("#offl").onclick=async e=>{ const b=e.target; b.disabled=true; try{ const reg=await navigator.serviceWorker.ready, ch=new MessageChannel(); ch.port1.onmessage=m=>{ const d=m.data; if(!$("#offt")) return; if(d.done){ $("#offt").textContent=d.failed?`${d.total-d.failed} of ${d.total} files are saved. Check the connection and try again.`:`All ${d.total} files are saved on this device.`; b.disabled=false; } else $("#offt").textContent=`Saving file ${d.n} of ${d.total}…`; }; reg.active.postMessage("save-all",[ch.port2]); }catch(x){ b.disabled=false; $("#offt").textContent="This browser can't save the site. Open it in Safari or Chrome, outside private browsing."; } };
  $("#exp").onclick=()=>{ const o={what:"Engineering Physics backup",date:new Date().toISOString(),plan:getPlan(),courses:{}}; COURSES.forEach(c=>o.courses[c.id]=load(c.keys.progress,{})); const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})); a.download=`Engineering Physics backup ${dayKey(new Date())}.json`; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); };
  $("#imp").onchange=async e=>{ try{ const o=JSON.parse(await e.target.files[0].text()); if(!o.courses) throw 0; COURSES.forEach(c=>{ if(o.courses[c.id]) put(c.keys.progress,mergeState(load(c.keys.progress,{}),o.courses[c.id])); }); if(o.plan) put(PLAN_KEY,mergePlan(getPlan(),o.plan)); toast("Backup loaded."); }catch(x){ toast("This file is not a backup of this site."); } e.target.value=""; };
}

// ---------- sync of everything, when the page opens or comes back ----------
let busy=null;
async function syncAll(loud){ if(busy) return busy; busy=(async()=>{ let changed=false, err=null; const sy=syncState();
    if(sy.all&&sy.token&&!planSynced()) try{ await connectAll(sy.token); }catch(e){ err=e; }
    for(const d of COURSES.map(courseSync).concat(planSync())) try{ if(await syncOnce(d)) changed=true; }catch(e){ err=e; }
    if(changed&&(cur==="home"||cur==="plan"||cur==="todo")&&!$("dialog")&&!typing()) route(); if(err&&loud) throw err; })(); try{ return await busy; }finally{ busy=null; } }

// ---------- router ----------
const V={home:viewHome,play:viewPlay,plan:viewPlan,todo:viewTodo,settings:viewSettings};
function route(){ const q=decodeURIComponent(location.hash.slice(1)||"home").split("/"); cur=V[q[0]]?q[0]:"home"; document.body.dataset.v=cur; if(cur!=="home"){ arts.forEach(a=>a.stop()); arts=[]; } $$(".hnav a").forEach(a=>{ const on=a.dataset.v===cur; a.classList.toggle("on",on); on?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"); }); V[cur](q.slice(1)); const tc=$('meta[name="theme-color"]'); tc.content=getComputedStyle(document.body).backgroundColor; }
addEventListener("hashchange",()=>{ route(); scrollTo(0,0); });
addEventListener("themechange",()=>route());
addEventListener("pageshow",e=>{ if(e.persisted) route(); });
document.addEventListener("visibilitychange",()=>{ if(!document.hidden){ syncAll(); if(cur==="home"||cur==="todo"&&!$("dialog")&&!typing()) route(); } });
let rw=innerWidth; addEventListener("resize",()=>{ if(cur==="plan"&&innerWidth!==rw&&!$("dialog")){ rw=innerWidth; viewPlan(); } });
route(); document.fonts&&document.fonts.ready.then(()=>{ if(cur==="home") fit(); });
if(navigator.onLine!==false) syncAll();
})();
