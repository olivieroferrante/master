/* Shared by the home page and by every course page: storage, plan, icons, sync with GitHub, offline copy. */
"use strict";
const COURSES = window.COURSES;
const courseById = Object.fromEntries(COURSES.map(c=>[c.id,c]));
const ROOT = document.documentElement.dataset.course ? "../" : "";
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const DAY = 86400000;
const load = (k, f) => { try{ const v=JSON.parse(localStorage.getItem(k)); return v==null?f:v; }catch(e){ return f; } };
const put = (k, v) => { try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } };
const plural = (n, one, many) => `${n} ${n===1?one:(many||one+"s")}`;
const dayKey = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const endOfToday = () => { const d=new Date(); d.setHours(23,59,59,999); return d.getTime(); };
const daysTo = iso => { const [y,m,d]=iso.split("-").map(Number), a=new Date(y,m-1,d), b=new Date(); b.setHours(0,0,0,0); return Math.round((a-b)/DAY); };
const niceDate = (iso, o) => { const [y,m,d]=iso.split("-").map(Number); return new Date(y,m-1,d).toLocaleDateString("en-GB", o||{day:"numeric",month:"long"}); };

// ---------- icons: one weight, one grid ----------
const ICONS = {
  home:'<path d="M4 11 12 4l8 7v9h-5.5v-6h-5v6H4z"/>',
  play:'<path d="M7 4.5v15l12-7.5z"/>',
  plan:'<path d="M4 7h7l5 10h4"/><circle cx="6" cy="7" r="2.4" fill="var(--icbg,none)"/><circle cx="18" cy="17" r="2.4" fill="var(--icbg,none)"/>',
  search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  gear:'<path d="M4 7h9m5 0h2M4 17h2m5 0h9"/><circle cx="15.5" cy="7" r="2.5"/><circle cx="8.5" cy="17" r="2.5"/>',
  book:'<path d="M12 6.5C10 5 7 4.500 4 4.500v13.500c3 0 6 .5 8 2 2-1.500 5-2 8-2V4.500c-3 0-6 .5-8 2zM12 6.500V20"/>',
  circuit:'<path d="M2 12h4l1.500-4 3 8 3-8 3 8 1.500-4h4"/>',
  lab:'<path d="M3 12c2-8 4-8 6 0s4 8 6 0 4-8 6 0"/>',
  formulas:'<path d="M17 5H7l6 7-6 7h10"/>',
  table:'<path d="M4 4v16h16V9h-5v3H9V4zM4 9h5M4 14.500h16M9 12v8M14.500 12v8"/>',
  drill:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  exer:'<path d="m4 20 1-4L16 5l3 3L8 19zM13.500 7.500l3 3"/>',
  todo:'<path d="m3.500 6.500 2 2L9 5M3.500 15.500l2 2L9 14M12.500 7H21M12.500 16H21"/>',
  review:'<path d="M5 12a7 7 0 1 1 2.200 5.100M5 18v-4.500h4.500"/>',
  quiz:'<path d="M4 6h3v3H4zM4 15h3v3H4zM11 7.500h9M11 16.500h9"/>',
  flash:'<path d="M4 8h12v12H4zM8 8V4h12v12h-4"/>',
  lightning:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
  build:'<path d="M4 19h16M4 14h11M4 9h6M17 3v8m0 0 3-3m-3 3-3-3"/>',
  exam:'<circle cx="12" cy="13.500" r="7"/><path d="M12 9.500v4l2.500 2M9.500 3h5"/>',
  bank:'<path d="M5 4h14v16H5zM8.500 8.500h7M8.500 12h7M8.500 15.500h4"/>',
  match:'<path d="M4 5h7v5H4zM13 14h7v5h-7zM11 7.500h5.500V14"/>',
  mark:'<path d="M6.500 4h11v16L12 15.500 6.500 20z"/>',
  stats:'<path d="M4 20h16M6.500 20v-7M12 20V5M17.500 20v-10"/>',
  undo:'<path d="M9 5 4.500 9.500 9 14M5 9.500h9a5 5 0 0 1 0 10h-3"/>',
  keys:'<path d="M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M8 14h8"/>',
  back:'<path d="M14.500 5 8 12l6.500 7"/>', next:'<path d="M9.500 5 16 12l-6.500 7"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>', plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="m5 12.500 4.500 4.500L19 7"/>',
  learn:'<path d="M12 6.500C10 5 7 4.500 4 4.500v13.500c3 0 6 .5 8 2 2-1.500 5-2 8-2V4.500c-3 0-6 .5-8 2zM12 6.500V20"/>',
  train:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>', tools:'<path d="M5 3h14v18H5zM8 6.500h8v3H8zM8.500 13.500h.01M12 13.500h.01M15.500 13.500h.01M8.500 17h.01M12 17h.01M15.500 17h.01"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||""}</svg>`;

// ---------- progress of a course ----------
function blankState(){ return {mcq:{}, tf:{}, flash:{}, fdue:{}, bank:{}, wrong:{}, best:{lightning:0}, exams:[], skipStat:false, drill:{}, order:{}, days:{}, ft:{}, bt:{}, num:{}, exb:{}, saved:{}, notes:{}, read:{}, xopt:{tab:"num"}, el:{},
  ts:0, epoch:0, dopt:{n:20, kinds:["S","D","C","L","E"], star:false}}; }
const progressOf = c => Object.assign(blankState(), load(c.keys.progress, {}));
const dueCount = s => { const e=endOfToday(); return Object.values(s.drill||{}).filter(r=>r&&r.due<=e).length; };
function streakOf(days){ let n=0; const d=new Date(); if(!days[dayKey(d)]) d.setDate(d.getDate()-1); while(days[dayKey(d)]){ n++; d.setDate(d.getDate()-1); } return n; }

// two copies of the same course, merged item by item: the newest rating wins, so no device overwrites another
function mergeState(a, b){
  a = Object.assign(blankState(), a||{}); b = Object.assign(blankState(), b||{});
  if((b.epoch||0) > (a.epoch||0)) return b;          // the other device reset its progress after our data
  if((a.epoch||0) > (b.epoch||0)) return a;
  const m = Object.assign({}, b, a), newer = (b.ts||0) > (a.ts||0) ? b : a;
  ["sel","skipStat","dopt","xopt","seenTopics","bookAt","elopt"].forEach(k=>{ if(newer[k]!==undefined) m[k]=newer[k]; });
  const pick = (x, y, better) => { const o = Object.assign({}, x||{}); for(const id in (y||{})) if(!(id in o) || better(y[id], o[id])) o[id] = y[id]; return o; };
  const byT = (u,v) => ((u&&u.t)||0) > ((v&&v.t)||0) || (((u&&u.t)||0) === ((v&&v.t)||0) && ((u&&(u.seen||u.plays))||0) > ((v&&(v.seen||v.plays))||0));
  ["mcq","tf","order","num","exb","saved","notes","read","el"].forEach(k=>{ m[k]=pick(a[k], b[k], byT); });
  m.drill = pick(a.drill, b.drill, (u,v)=>(u.last||0) > (v.last||0));
  const byClock = (st, ts, ids) => { const o={}; ids.forEach(id=>{ const ta=(a[ts]||{})[id]||0, tb=(b[ts]||{})[id]||0;
      const src = tb>ta ? b : ta>tb ? a : (id in (a[st]||{}) ? a : b); if(id in (src[st]||{})) o[id]=src[st][id]; }); return o; };
  const fid = new Set([...Object.keys(a.flash||{}), ...Object.keys(b.flash||{})]);
  m.flash = byClock("flash","ft",fid); m.fdue = byClock("fdue","ft",fid); m.ft = pick(a.ft, b.ft, (u,v)=>u>v);
  m.bank = byClock("bank","bt",new Set([...Object.keys(a.bank||{}), ...Object.keys(b.bank||{})])); m.bt = pick(a.bt, b.bt, (u,v)=>u>v);
  const seen = new Set((a.exams||[]).map(e=>e.d)); m.exams = (a.exams||[]).concat((b.exams||[]).filter(e=>!seen.has(e.d))).sort((x,y)=>x.d-y.d);
  m.days = Object.assign({}, a.days); for(const k in (b.days||{})) m.days[k] = Math.max(m.days[k]||0, b.days[k]);
  m.best = {lightning: Math.max((a.best||{}).lightning||0, (b.best||{}).lightning||0)};
  const mt = [(a.best||{}).match, (b.best||{}).match].filter(Boolean); if(mt.length) m.best.match = Math.min(...mt);      // Match: the shortest time
  m.wrong = {}; [m.mcq, m.tf].forEach(st=>{ for(const id in st) if(st[id] && st[id].last===false) m.wrong[id]=1; });
  m.ts = Math.max(a.ts||0, b.ts||0);
  return m;
}

// ---------- the master's plan (exams, credits, grades) ----------
const PLAN_KEY = "master-v1", PLAN_GIST = {file:"master-plan.json", desc:"Engineering Physics plan (synced by the app, do not edit)"}, PLAN_SYNC = "master-sync-v1";
function defaultPlan(){ const o={ts:0, items:{}, tasks:{}};
  COURSES.forEach((c,i)=>{ o.items[c.id]={id:c.id, name:c.name, sem:c.sem||1, course:c.id, pos:i, t:0}; });
  COURSES.forEach(c=>(c.todo||[]).forEach((x,i)=>{ const id=`${c.id}-${i}`; o.tasks[id]={id, day:x[0], text:x[1], go:x[2]||"", course:c.id, pos:i, t:0}; }));
  o.items.num={id:"num", name:"Numerical Methods", sem:1, pos:9, t:0}; o.items.thesis={id:"thesis", name:"Thesis", sem:4, pos:99, t:0}; return o; }
function getPlan(){ const d=defaultPlan(), p=load(PLAN_KEY,null); if(!p||!p.items) return d; for(const k in d.items) if(!p.items[k]) p.items[k]=d.items[k];
  p.tasks=p.tasks||{}; for(const k in d.tasks) if(!p.tasks[k]||!p.tasks[k].t) p.tasks[k]=d.tasks[k]; return p; }   // a task never touched follows courses.js
function savePlan(p){ p.ts=Date.now(); put(PLAN_KEY,p); }
function mergePlan(a,b){ const o={ts:Math.max((a&&a.ts)||0,(b&&b.ts)||0), items:Object.assign({}, a&&a.items), tasks:Object.assign({}, a&&a.tasks)};
  ["items","tasks"].forEach(s=>{ const y=(b&&b[s])||{}; for(const k in y) if(!o[s][k] || (y[k].t||0)>(o[s][k].t||0)) o[s][k]=y[k]; }); return o; }
const planItems = p => Object.values(p.items).filter(x=>!x.gone).sort((a,b)=>a.sem-b.sem||((a.date||"9")<(b.date||"9")?-1:(a.date||"9")>(b.date||"9")?1:0)||(a.pos||0)-(b.pos||0));
const examDate = id => { const x=getPlan().items[id]; return x&&!x.gone&&x.date&&!x.grade ? x.date : null; };
function examText(id){ const x=getPlan().items[id]; if(!x||x.gone) return ""; if(x.grade) return `Passed with ${gradeText(x)}`; if(!x.date) return ""; const n=daysTo(x.date);
  return n>1?`Exam in ${n} days`:n===1?"Exam tomorrow":n===0?"Exam today":`Exam was on ${niceDate(x.date)}`; }
const gradeText = x => x.grade ? (x.laude?"30L":String(x.grade)) : "";

// ---------- things to do, day by day (saved and synced with the plan) ----------
const isoToday = () => dayKey(new Date());
const taskList = id => Object.values(getPlan().tasks).filter(x=>!x.gone&&(!id||x.course===id)).sort((a,b)=>a.day<b.day?-1:a.day>b.day?1:(a.pos||0)-(b.pos||0)||(a.id<b.id?-1:1));
function setTask(id, v){ const p=getPlan(), k=id||"t"+Date.now().toString(36)+Math.random().toString(36).slice(2,5); p.tasks[k]=Object.assign({pos:Date.now()}, p.tasks[k], v, {id:k, t:Date.now()}); savePlan(p); pushPlan(); return k; }
const pushPlan = () => { clearTimeout(pushPlan.t); pushPlan.t=setTimeout(()=>syncOnce(planSync()).catch(()=>{}),800); };
function dayName(iso){ const n=daysTo(iso), d=niceDate(iso,{weekday:"long",day:"numeric",month:"long"}); return n===0?`Today, ${d}`:n===1?`Tomorrow, ${d}`:d; }
// one line; o.tag shows the course, o.day the day, o.edit the button to change it
function taskRow(x, o){ o=o||{}; const c=courseById[x.course], here=document.documentElement.dataset.course;
  const href=c&&x.go?(here===c.id?"#"+x.go:`${ROOT}${c.folder}/index.html#${x.go}`):"";
  const sub=[o.tag&&c?`<i style="--cg:${c.palette.ground}"></i>${esc(c.short)}`:"", o.day?esc(niceDate(x.day,{weekday:"short",day:"numeric",month:"short"})):""].filter(Boolean).join(", ");
  return `<li class="task ${x.done?"done":""}" data-task="${esc(x.id)}"><label><input type="checkbox" ${x.done?"checked":""}><span><b>${esc(x.text)}</b>${sub?`<small>${sub}</small>`:""}</span></label>${href?`<a class="iconbtn" href="${esc(href)}" aria-label="Open: ${esc(x.text)}">${ic("next")}</a>`:""}${o.edit?`<button type="button" class="iconbtn" data-edit aria-label="Change: ${esc(x.text)}">${ic("exer")}</button>`:""}</li>`; }

// ---------- sync through secret GitHub gists ----------
async function gh(token, path, opt){
  opt = opt || {}; const headers = {Authorization:"Bearer "+token, Accept:"application/vnd.github+json"}; if(opt.body) headers["Content-Type"]="application/json";
  const r = await fetch("https://api.github.com"+path, Object.assign({cache:"no-store"}, opt, {headers}));
  if(!r.ok){ const e=new Error("GitHub "+r.status); e.status=r.status; throw e; }
  return r.status===204 ? null : r.json();
}
async function listGists(token){ const out=[]; for(let p=1;p<=5;p++){ const l=await gh(token,"/gists?per_page=100&page="+p); out.push(...l); if(l.length<100) break; } return out; }
const SYNC_ERR = e => e.status===401 ? "The GitHub token has expired or was deleted. Connect again in Settings." : e.status===404 ? "The progress file was not found on GitHub. Connect again in Settings." : "GitHub can't be reached now. Your progress is saved here and will sync later.";
// d: {key, sync, gist, merge, get(), set(state)}
async function syncOnce(d){
  const sy = load(d.sync, {}); if(!sy.token||!sy.gist) return null;
  const g = await gh(sy.token, "/gists/"+sy.gist), f = g.files && g.files[d.gist.file]; let raw="", remote={};
  if(f){ raw = f.truncated ? await (await fetch(f.raw_url,{cache:"no-store"})).text() : f.content; try{ remote=JSON.parse(raw)||{}; }catch(e){ remote={}; } }
  const before = JSON.stringify(d.get()), merged = d.merge(d.get(), remote), out = JSON.stringify(merged); d.set(merged);
  if(out!==raw) await gh(sy.token, "/gists/"+sy.gist, {method:"PATCH", body:JSON.stringify({files:{[d.gist.file]:{content:out}}})});
  const s2 = load(d.sync, {}); if(s2.token){ s2.last=Date.now(); put(d.sync, s2); }
  return out!==before;
}
const courseSync = c => ({key:c.keys.progress, sync:c.keys.sync, gist:c.gist, merge:mergeState, get:()=>load(c.keys.progress,{}), set:s=>put(c.keys.progress,s)});
const planSync = () => ({key:PLAN_KEY, sync:PLAN_SYNC, gist:PLAN_GIST, merge:mergePlan, get:getPlan, set:p=>put(PLAN_KEY,p)});
async function connectAll(token){
  const me = await gh(token,"/user"), list = await listGists(token);
  for(const d of COURSES.map(courseSync).concat(planSync())){
    let g = list.find(x=>x.description===d.gist.desc && x.files && x.files[d.gist.file]);
    if(!g) g = await gh(token,"/gists",{method:"POST", body:JSON.stringify({description:d.gist.desc, public:false, files:{[d.gist.file]:{content:JSON.stringify(d.get())}}})});
    put(d.sync, {token, login:me.login, gist:g.id});
  }
  return me.login;
}
const syncState = () => { const l=COURSES.map(c=>({c, s:load(c.keys.sync,{})})); const on=l.filter(x=>x.s.token&&x.s.gist); return {on, all:on.length===l.length, token:on.length?on[0].s.token:null, login:(on.find(x=>x.s.login)||{s:{}}).s.login||""}; };
const planSynced = () => { const s=load(PLAN_SYNC,{}); return !!(s.token&&s.gist); };

// ---------- offline copy (only on the published site, not when the file is opened by double click) ----------
const canOffline = "serviceWorker" in navigator && /^https?:$/.test(location.protocol);
if(canOffline) navigator.serviceWorker.register(ROOT+"sw.js").catch(()=>{});
if(navigator.storage && navigator.storage.persist && canOffline) navigator.storage.persist().catch(()=>{});

function toast(t){ let e=$("#toast"); if(!e){ e=document.createElement("div"); e.id="toast"; e.setAttribute("role","status"); document.body.appendChild(e); } e.textContent=t; e.classList.add("on"); clearTimeout(toast.t); toast.t=setTimeout(()=>e.classList.remove("on"),2600); }
function paletteVars(p){ return `--ground:${p.ground};--on:${p.on};--second:${p.second};--third:${p.third};--c-accent:${p.accent};--c-accent-d:${p.accentDark};--tint:${p.tint};--night:${p.night};--night-card:${p.nightCard}`; }
