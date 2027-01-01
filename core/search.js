/* Search in every course: sections of the books, formulas, drills, exercises, simulations.
   It reads the content files of each course, one course at a time, the first time you open it. */
(function(){
"use strict";
const GREEK="alpha beta gamma delta epsilon zeta eta theta kappa lambda mu nu xi pi rho sigma tau phi chi psi omega Gamma Delta Theta Lambda Xi Sigma Phi Psi Omega".split(" ");
const UNI={α:"alpha",β:"beta",γ:"gamma",δ:"delta",ε:"epsilon",η:"eta",θ:"theta",κ:"kappa",λ:"lambda",μ:"mu",ν:"nu",ξ:"xi",π:"pi",ρ:"rho",σ:"sigma",τ:"tau",φ:"phi",χ:"chi",ψ:"psi",ω:"omega",Γ:"gamma",Δ:"delta",Θ:"theta",Λ:"lambda",Σ:"sigma",Φ:"phi",Ψ:"psi",Ω:"omega",ħ:"hbar"};
const strip=h=>String(h).replace(/<[^>]*>/g," ").replace(/&nbsp;|&thinsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();
const norm=t=>strip(t).replace(/[α-ωΑ-Ωħ]/g,c=>" "+(UNI[c]||c)+" ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\\([a-z]+)/g," $1 ").replace(/[–—‑-]/g," ").replace(/[${}^_\\~]/g,"").replace(/\s+/g," ");
let IDX=[], ready=0, loading=null, box=null, res=[], at=-1, filter="all", opener=null;
const KIND={sec:"Book",elec:"Electronics",formula:"Formula",drill:"Drill",ex:"Solved exercise",num:"Exercise",sim:"Simulation",bank:"Exam question",el:"Element"};

function script(src){ return new Promise((ok,no)=>{ const s=document.createElement("script"); s.src=src; s.onload=()=>{ s.remove(); ok(); }; s.onerror=()=>{ s.remove(); no(new Error(src)); }; document.head.appendChild(s); }); }
async function build(){
  for(const c of COURSES){ const g=c.globals, names=Object.values(g).concat(c.extra?[c.extra.global]:[],c.elements?[c.elements]:[]), kept={}; names.forEach(n=>kept[n]=window[n]);
    try{ for(const f of ["data","drill","book",...(g.exer?["exer"]:[]),"lab",...(c.extra?[c.extra.file.replace(".js","")]:[]),...(c.elements?["elements"]:[])]){ await script(`${ROOT}${c.folder}/${f}.js`).catch(()=>{}); }
      const D=window[g.data]||{}, R=window[g.drill]||{items:[]}, B=window[g.book]||{chapters:[]}, X=g.exer&&window[g.exer], L=window[g.lab]; const P=c.plainText?esc:(x=>x), mac=R.macros||{};
      const add=(k,t,x,h,extra)=>IDX.push({c,k,t,x,h,mac,nt:norm(t),nx:norm(x||"")+(extra?" "+norm(extra):"")});
      const E=c.extra&&window[c.extra.global]; B.chapters.concat(E?E.chapters:[]).forEach(ch=>{ const sk=ch.grp?"elec":"sec", parts=ch.html.replace(/<h2 id="[^"]*">Quick check<\/h2>[\s\S]*$/,"").split(/(?=<h2 id=)/); parts.forEach(p=>{ const m=p.match(/^<h2 id="(b-[^"]+)">([\s\S]*?)<\/h2>/); if(m) add(sk,m[2].replace(/<span class="sn">([^<]*)<\/span>/,"$1 "),strip(p.slice(m[0].length)).slice(0,6000),`book/${encodeURIComponent(ch.id)}/${encodeURIComponent(m[1])}`,ch.title); else add(sk,(ch.n?ch.n+" ":"")+ch.title,strip(p).slice(0,3000),`book/${encodeURIComponent(ch.id)}`); }); });
      (D.formulas||[]).forEach((f,i)=>f.sec?add("formula",f.f,f.n,`formulas/${i}`):add("formula",`$${P(f.f)}$`,P(f.l),`formulas/${i}`));
      R.items.forEach(x=>add("drill",x.q,strip(x.a).slice(0,1500),`drill/${x.id}`,x.chap)); (D.ex||[]).forEach(x=>add("ex",`${x.id} ${x.title}`,strip(x.text),`exer/b/${x.id}`)); if(X) X.gens.forEach(x=>add("num",x.title,"",`exer/n/${x.id}`)); if(L) L.sims.forEach(x=>add("sim",x.title,strip(x.intro),`lab/${x.id}`));
      if(c.plainText) (D.exam||[]).forEach(x=>add("bank",P(x.q),P((x.plan||[]).join(" ")),"bank")); (D.tq||[]).forEach(x=>add("bank",x.text,"",`bank/${x.id}`)); const T=c.elements&&window[c.elements]; if(T) T.rows.forEach(r=>add("el",`${r[1]}, ${r[3]}, ${r[2]}`,`Z = ${r[0]}. ${r[10]}`,`elements/e/${r[0]}`));
    }finally{ names.forEach(n=>{ if(kept[n]===undefined) delete window[n]; else window[n]=kept[n]; }); }
    ready++; run(); }
}
const PRI={sec:3,elec:2,formula:2,sim:2,num:1,drill:1,ex:1,bank:1,el:2};
function find(q){ const ws=norm(q).trim().split(" ").filter(Boolean); if(!ws.length) return []; const ph=ws.join(" "), out=[];
  for(const e of IDX){ if(filter!=="all"&&e.c.id!==filter) continue; let s=0, ok=true; for(const w of ws){ const re=e.nt.indexOf(w), rx=re<0?e.nx.indexOf(w):-1; if(re<0&&rx<0){ ok=false; break; } s+=re>=0?((re===0||e.nt[re-1]===" ")?12:5):((rx===0||e.nx[rx-1]===" ")?2:.6); } if(!ok) continue; if(ws.length>1&&e.nt.includes(ph)) s+=16; else if(ws.length>1&&e.nx.includes(ph)) s+=5; if(e.nt.replace(/^[a-z]?[\d.]+ /,"")===ph) s+=14; out.push([s+PRI[e.k]-Math.min(3,e.nt.length/90),e]); }
  const cur=document.documentElement.dataset.course; return out.sort((a,b)=>b[0]-a[0]||(b[1].c.id===cur)-(a[1].c.id===cur)).slice(0,50).map(x=>x[1]); }
function snippet(e,q){ if(!e.x) return ""; if(e.k==="formula") return e.x; const w=q.trim().split(/\s+/)[0]||"", t=e.x, i=t.toLowerCase().indexOf(w.toLowerCase()); let a=Math.max(0,i<0?0:i-70), s=t.slice(a,a+230); 
  // never cut a formula in half
  if((t.slice(0,a).split("$").length-1)%2){ const k=s.indexOf("$"); s=k<0?"":s.slice(k+1); } if((s.split("$").length-1)%2) s=s.slice(0,s.lastIndexOf("$")); s=esc(s); if(!s) return ""; const mk=w.length>2&&!/[$\\]/.test(w)?s.split("$").map((p,j)=>j%2?p:p.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"ig"),m=>`<mark>${m}</mark>`)).join("$"):s; return (a?"… ":"")+mk+"…"; }
function run(){ if(!box||!box.classList.contains("on")) return; const q=$("input",box).value, out=$(".fres",box); res=find(q); at=-1;
  $(".fstat",box).textContent=!q.trim()?(ready<COURSES.length?`Reading your courses, ${ready} of ${COURSES.length}…`:"Try: Fermi level, D*, skin depth, Bragg"):res.length?`${res.length===50?"The first 50 results":plural(res.length,"result")}${ready<COURSES.length?", still reading…":""}`:ready<COURSES.length?"Still reading your courses…":`Nothing found for “${q.trim()}”. Try fewer words, or the name of the symbol.`;
  const here=document.documentElement.dataset.course; out.innerHTML=res.map((e,i)=>`<a class="hit" data-i="${i}" style="${paletteVars(e.c.palette)}" href="${here===e.c.id?"#"+e.h:`${ROOT}${e.c.folder}/index.html#${e.h}`}"><span class="w">${esc(e.c.short)}<small>${KIND[e.k]}</small></span><span class="t">${e.k==="drill"||e.k==="bank"?e.t.replace(/<\/?p>/g," "):e.t}</span>${e.x?`<span class="x">${snippet(e,q)}</span>`:""}</a>`).join("");
  typeset(out); }
let kt=null; function katex(){ if(window.renderMathInElement) return Promise.resolve(); return kt=kt||(async()=>{ const l=document.createElement("link"); l.rel="stylesheet"; l.href=ROOT+"core/katex/katex.min.css"; document.head.prepend(l); await script(ROOT+"core/katex/katex.min.js"); await script(ROOT+"core/katex/auto-render.min.js"); })(); }
function typeset(out){ const my=res; katex().then(()=>{ if(my!==res) return; $$(".hit",out).forEach((a,i)=>window.renderMathInElement(a,{delimiters:[{left:"$$",right:"$$",display:false},{left:"$",right:"$",display:false}],throwOnError:false,macros:Object.assign({},res[i].mac)})); }).catch(()=>{}); }
function open(){ if(!box){ box=document.createElement("div"); box.id="find"; box.setAttribute("role","dialog"); box.setAttribute("aria-modal","true"); box.setAttribute("aria-label","Search");
    box.innerHTML=`<div class="fbar">${ic("search")}<input type="search" placeholder="Search every course" aria-label="Search every course" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button type="button" class="iconbtn" aria-label="Close">${ic("close")}</button></div><div class="fbody"><div class="ffil"><div class="seg">${[["all","All"],...COURSES.map(c=>[c.id,c.short])].map(([k,t])=>`<button type="button" data-f="${k}" class="${k==="all"?"on":""}">${esc(t)}</button>`).join("")}</div></div><p class="note fstat" role="status"></p><div class="fres"></div></div>`; document.body.appendChild(box);
    let t; $("input",box).addEventListener("input",()=>{ clearTimeout(t); t=setTimeout(run,110); }); $(".fbar button",box).onclick=close; $$("[data-f]",box).forEach(b=>b.onclick=()=>{ filter=b.dataset.f; $$("[data-f]",box).forEach(x=>x.classList.toggle("on",x===b)); run(); });
    box.addEventListener("click",e=>{ if(e.target.closest("a.hit")) close(); });
    box.addEventListener("keydown",e=>{ if(e.key==="Escape"){ e.stopPropagation(); close(); } else if(e.key==="ArrowDown"||e.key==="ArrowUp"){ e.preventDefault(); const h=$$(".hit",box); if(!h.length) return; at=(at+(e.key==="ArrowDown"?1:-1)+h.length)%h.length; h.forEach((x,i)=>x.classList.toggle("sel",i===at)); h[at].scrollIntoView({block:"nearest"}); } else if(e.key==="Enter"&&e.target.tagName==="INPUT"){ e.preventDefault(); const h=$$(".hit",box)[Math.max(0,at)]; if(h) h.click(); } else if(e.key==="Tab"){ const f=$$("input,button,a",box), i=f.indexOf(document.activeElement); if(e.shiftKey&&i===0){ e.preventDefault(); f[f.length-1].focus(); } else if(!e.shiftKey&&i===f.length-1){ e.preventDefault(); f[0].focus(); } } }); }
  opener=document.activeElement; box.classList.add("on"); document.body.classList.add("noscroll"); const i=$("input",box); i.focus(); i.select(); if(!loading) loading=build(); run(); }
function close(){ box.classList.remove("on"); document.body.classList.remove("noscroll"); if(opener&&opener.isConnected) opener.focus({preventScroll:true}); }
document.addEventListener("click",e=>{ if(e.target.closest("[data-search]")) open(); });
document.addEventListener("keydown",e=>{ if((e.key==="k"&&(e.metaKey||e.ctrlKey))||(e.key==="/"&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))){ e.preventDefault(); if(!(box&&box.classList.contains("on"))) open(); } });
window.SEARCH={open, find:q=>{ return find(q); }, ready:()=>loading||(loading=build()), size:()=>IDX.length};
})();
