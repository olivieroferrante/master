/* Solid State Trainer · Lab: interactive simulations that follow the notation of book v2.0 */
(function(){
"use strict";
const C = {blue:"#1f4e80", orange:"#d9822b", green:"#2e8b57", red:"#b03a2e", grey:"#8a8a8a", purple:"#6a4c93",
           teal:"#2a9d8f", ink:"#1d2733", muted:"#6b7480", line:"#e3ddd0", soft:"#dfe8f2", paper:"#fffdf8"};
const PI = Math.PI;

// ---------- small UI helpers ----------
function h(tag, cls, html){ const e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }
function slider(box, o, on){
  const w=h("label","sl"); const l=h("span","sl-l",o.label); const inp=document.createElement("input");
  inp.type="range"; inp.min=o.min; inp.max=o.max; inp.step=o.step||((o.max-o.min)/200); inp.value=o.value;
  const v=h("span","sl-v"); w.append(l,inp,v); box.appendChild(w);
  const fmt=o.fmt||(x=>(+x).toFixed(2));
  const upd=()=>{ v.textContent=fmt(+inp.value); on&&on(+inp.value); };
  inp.addEventListener("input",upd); v.textContent=fmt(+inp.value);
  return {get value(){return +inp.value;}, set(x){inp.value=x; upd();}, el:inp};
}
function seg(box, label, opts, value, on){
  const w=h("div","sl"); w.appendChild(h("span","sl-l",label)); const s=h("div","seg");
  opts.forEach(([k,t])=>{ const b=h("button",k===value?"on":"",t); b.type="button"; b.onclick=()=>{ s.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b)); on(k); }; s.appendChild(b); });
  w.appendChild(s); box.appendChild(w); return s;
}
function button(box, text, on, cls){ const b=h("button","btn sm"+(cls?" "+cls:""),text); b.type="button"; b.onclick=on; box.appendChild(b); return b; }
function readout(box){ const r=h("div","readout"); box.appendChild(r); return r; }

// canvas with device-pixel-ratio handling and automatic redraw on resize
// tall: another aspect for a narrow screen (iPhone); then st.tall is true and the panels go one above the other
function canvas(box, aspect, draw, tall){
  const wrap=h("div","cvwrap"); const cv=document.createElement("canvas"); wrap.appendChild(cv); box.appendChild(wrap);
  const ctx=cv.getContext("2d"); const st={cv,ctx,w:0,h:0};
  st.resize=()=>{ const w=Math.max(260, wrap.clientWidth||600); st.tall=!!tall&&w<520; const hh=Math.round(w*(st.tall?tall:aspect)); const r=window.devicePixelRatio||1;
    cv.width=Math.round(w*r); cv.height=Math.round(hh*r); cv.style.width=w+"px"; cv.style.height=hh+"px"; ctx.setTransform(r,0,0,r,0,0); st.w=w; st.h=hh; draw&&draw(); };
  st.redraw=()=>{ ctx.clearRect(0,0,st.w,st.h); draw&&draw(); };
  if(window.ResizeObserver){ const ro=new ResizeObserver(()=>{ if(Math.abs((wrap.clientWidth||0)-st.w)>2) st.resize(); }); ro.observe(wrap); }
  requestAnimationFrame(st.resize);
  return st;
}
// axes inside a rectangle of a canvas
function Ax(ctx, r, xr, yr){
  const a={ctx, r, xr, yr};
  a.X=x=>r.x+(x-xr[0])/(xr[1]-xr[0])*r.w;
  a.Y=y=>r.y+r.h-(y-yr[0])/(yr[1]-yr[0])*r.h;
  a.frame=(xl,yl,o={})=>{
    ctx.save(); ctx.strokeStyle="#b9b2a4"; ctx.lineWidth=1; ctx.fillStyle=C.muted; ctx.font="12px system-ui, sans-serif";
    const x0 = (o.yAxisAt!=null)?a.X(o.yAxisAt):r.x, y0=(o.xAxisAt!=null)?a.Y(o.xAxisAt):r.y+r.h;
    ctx.beginPath(); ctx.moveTo(r.x,y0); ctx.lineTo(r.x+r.w,y0); ctx.moveTo(x0,r.y); ctx.lineTo(x0,r.y+r.h); ctx.stroke();
    (o.xt||[]).forEach(([v,t])=>{ const X=a.X(v); ctx.beginPath(); ctx.moveTo(X,y0); ctx.lineTo(X,y0+4); ctx.stroke(); ctx.textAlign="center"; ctx.fillText(t,X,y0+16); });
    (o.yt||[]).forEach(([v,t])=>{ const Y=a.Y(v); ctx.beginPath(); ctx.moveTo(x0-4,Y); ctx.lineTo(x0,Y); ctx.stroke(); ctx.textAlign="right"; ctx.fillText(t,x0-6,Y+4); });
    ctx.fillStyle=C.ink; ctx.font="13px system-ui, sans-serif";
    if(xl){ ctx.textAlign="right"; ctx.fillText(xl, r.x+r.w, y0-6); }
    if(yl){ ctx.textAlign="left"; ctx.fillText(yl, x0+6, r.y+11); }
    ctx.restore();
  };
  a.path=(xs,ys,col,lw,dash)=>{ ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=lw||2; if(dash) ctx.setLineDash(dash);
    ctx.beginPath(); let pen=false; for(let i=0;i<xs.length;i++){ const y=ys[i]; if(!isFinite(y)||y<yr[0]-5*(yr[1]-yr[0])||y>yr[1]+5*(yr[1]-yr[0])){ pen=false; continue; }
      const X=a.X(xs[i]), Y=a.Y(y); if(!pen){ ctx.moveTo(X,Y); pen=true; } else ctx.lineTo(X,Y); } ctx.stroke(); ctx.restore(); };
  a.fn=(f,col,lw,dash,x0,x1,n)=>{ x0=x0??xr[0]; x1=x1??xr[1]; n=n||300; const xs=[],ys=[]; for(let i=0;i<=n;i++){ const x=x0+(x1-x0)*i/n; xs.push(x); ys.push(f(x)); } a.path(xs,ys,col,lw,dash); };
  a.clip=(fnc)=>{ ctx.save(); ctx.beginPath(); ctx.rect(r.x,r.y,r.w,r.h); ctx.clip(); fnc(); ctx.restore(); };
  a.dot=(x,y,col,rad)=>{ ctx.save(); ctx.fillStyle=col; ctx.beginPath(); ctx.arc(a.X(x),a.Y(y),rad||5,0,2*PI); ctx.fill(); ctx.restore(); };
  a.vline=(x,col,dash)=>{ ctx.save(); ctx.strokeStyle=col; ctx.setLineDash(dash||[4,4]); ctx.beginPath(); ctx.moveTo(a.X(x),r.y); ctx.lineTo(a.X(x),r.y+r.h); ctx.stroke(); ctx.restore(); };
  a.hline=(y,col,dash)=>{ ctx.save(); ctx.strokeStyle=col; ctx.setLineDash(dash||[4,4]); ctx.beginPath(); ctx.moveTo(r.x,a.Y(y)); ctx.lineTo(r.x+r.w,a.Y(y)); ctx.stroke(); ctx.restore(); };
  a.text=(x,y,t,col,align,font)=>{ ctx.save(); ctx.fillStyle=col||C.ink; ctx.font=font||"13px system-ui, sans-serif"; ctx.textAlign=align||"left"; ctx.fillText(t,a.X(x),a.Y(y)); ctx.restore(); };
  return a;
}
function arrow(ctx,x0,y0,x1,y1,col,lw){ ctx.save(); ctx.strokeStyle=col; ctx.fillStyle=col; ctx.lineWidth=lw||2; ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke();
  const ang=Math.atan2(y1-y0,x1-x0), s=9; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x1-s*Math.cos(ang-0.35),y1-s*Math.sin(ang-0.35)); ctx.lineTo(x1-s*Math.cos(ang+0.35),y1-s*Math.sin(ang+0.35)); ctx.closePath(); ctx.fill(); ctx.restore(); }
function legend(ctx,x,y,items){ ctx.save(); ctx.font="12.5px system-ui, sans-serif"; items.forEach(([col,t,dash],i)=>{ ctx.strokeStyle=col; ctx.lineWidth=2.4; ctx.setLineDash(dash||[]); ctx.beginPath(); ctx.moveTo(x,y+i*18); ctx.lineTo(x+22,y+i*18); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle=C.ink; ctx.textAlign="left"; ctx.fillText(t,x+28,y+i*18+4); }); ctx.restore(); }
function animator(st, step){ // runs step(dt) while the canvas is in the page
  let last=null, on=true, raf=0;
  const loop=t=>{ if(!st.cv.isConnected){ on=false; return; } if(last==null) last=t; const dt=Math.min(0.05,(t-last)/1000); last=t; if(on) step(dt); raf=requestAnimationFrame(loop); };
  raf=requestAnimationFrame(loop);
  return {pause(){on=false;}, play(){on=true; last=null;}, get on(){return on;}, stop(){ cancelAnimationFrame(raf); }};
}
// symmetric real matrix eigenvalues (Jacobi)
function eigSym(A){ const n=A.length; const a=A.map(r=>r.slice());
  for(let sweep=0;sweep<60;sweep++){ let off=0; for(let p=0;p<n;p++) for(let q=p+1;q<n;q++) off+=a[p][q]*a[p][q]; if(off<1e-18) break;
    for(let p=0;p<n;p++) for(let q=p+1;q<n;q++){ if(Math.abs(a[p][q])<1e-15) continue; const th=(a[q][q]-a[p][p])/(2*a[p][q]); const t=Math.sign(th||1)/(Math.abs(th)+Math.sqrt(th*th+1)); const c=1/Math.sqrt(t*t+1), s=t*c;
      for(let k=0;k<n;k++){ const akp=a[k][p], akq=a[k][q]; a[k][p]=c*akp-s*akq; a[k][q]=s*akp+c*akq; }
      for(let k=0;k<n;k++){ const apk=a[p][k], aqk=a[q][k]; a[p][k]=c*apk-s*aqk; a[q][k]=s*apk+c*aqk; } } }
  return a.map((r,i)=>r[i]).sort((x,y)=>x-y); }
const fmt=(x,d=2)=>(Math.abs(x)<1e-9?0:x).toFixed(d);

// =====================================================================
const SIMS = [];

// 1 · Fermi–Dirac, Bose–Einstein, Boltzmann ---------------------------------
SIMS.push({id:"stats", ch:"5", title:"Fermi–Dirac, Bose–Einstein and Boltzmann occupations",
  secs:["sec:boltzmann","sec:FDBE","sec:quantumgas","sec:electronicC"],
  intro:`Left: the mean occupation of a single-particle state as a function of $x=(E-\\mu)/k_BT$, for the three statistics of §5.10–§5.11. Right: electrons in 3D, density of states $g(E)\\propto\\sqrt E$ times the Fermi–Dirac function, at temperature $T$.`,
  notice:[`For $x\\gg1$ (states far above $\\mu$, few particles per state) the three curves coincide: this is the classical (Boltzmann) limit.`,
          `Bose–Einstein diverges as $E\\to\\mu$: bosons can pile up in one state. Fermi–Dirac never exceeds 1 (Pauli).`,
          `Right panel: heating changes the occupation only in a shell of width $\\sim k_BT$ around $E_F$. Only these electrons can absorb heat: this is why the electronic specific heat is small and $\\propto T$ (§11.7).`],
  mount(box){
    const ctl=h("div","ctl"); let T=0.08;
    const st=canvas(box,0.46,draw,1.35); box.appendChild(ctl);
    const s=slider(ctl,{label:"k<sub>B</sub>T / E<sub>F</sub>",min:0.005,max:0.4,step:0.005,value:T,fmt:x=>x.toFixed(3)},v=>{T=v; st.redraw();});
    function draw(){ const {ctx,w,h:H,tall}=st; const half=tall?0:w/2, hA=tall?H/2:H, wA=tall?w:w/2;
      const A=Ax(ctx,{x:tall?16:40,y:18,w:wA-(tall?30:60),h:hA-50},[-4,5],[0,2.05]);
      A.frame("x","n(x)",{yAxisAt:0,xt:[[-4,"−4"],[-2,"−2"],[0,"0"],[2,"2"],[4,"4"]],yt:[[1,"1"],[2,"2"]]});
      A.clip(()=>{ A.fn(x=>Math.exp(-x),C.grey,2,[6,4]); A.fn(x=>1/(Math.exp(x)-1),C.orange,2.4,null,0.02,5); A.fn(x=>1/(Math.exp(x)+1),C.blue,2.6); });
      A.hline(1,"#c9c2b4",[2,4]);
      legend(ctx,A.X(tall?1.6:1.2),A.Y(1.75),[[C.blue,"Fermi–Dirac"],[C.orange,"Bose–Einstein"],[C.grey,"Boltzmann",[6,4]]]);
      const B=Ax(ctx,{x:half+30,y:tall?H/2+18:18,w:wA-50,h:hA-50},[0,1.8],[0,1.6]);
      B.frame("E / EF","",{xt:[[0,"0"],[1,"EF"],[1.5,"1.5"]],yt:[[1,"1"]]});
      const f=E=>1/(Math.exp((E-1)/T)+1), g=E=>Math.sqrt(E);
      // shaded occupied states g·f
      ctx.save(); ctx.fillStyle="rgba(31,78,128,0.18)"; ctx.beginPath(); ctx.moveTo(B.X(0),B.Y(0)); for(let i=0;i<=300;i++){ const E=1.8*i/300; ctx.lineTo(B.X(E),B.Y(g(E)*f(E))); } ctx.lineTo(B.X(1.8),B.Y(0)); ctx.closePath(); ctx.fill(); ctx.restore();
      B.fn(g,C.grey,1.6,[5,4]); B.fn(f,C.blue,2.4); B.fn(E=>g(E)*f(E),C.blue,1.2);
      B.vline(1,C.red); ctx.save(); ctx.fillStyle="rgba(176,58,46,0.12)"; ctx.fillRect(B.X(1-2*T),B.r.y,B.X(1+2*T)-B.X(1-2*T),B.r.h); ctx.restore();
      legend(ctx,B.r.x+10,B.r.y+8,[[C.blue,tall?"f(E), Fermi–Dirac":"f(E)"],[C.grey,"g(E) ∝ √E",[5,4]]]);
      B.text(1+2*T+0.02,1.45,"±2kBT",C.red);
    }
  }});

// 2 · 2D Bravais lattices, reciprocal lattice, Wigner–Seitz cell and Brillouin zone -----------
function wsCell(pts){ // pts: lattice vectors near origin (excluding 0); returns polygon of {x|x·G ≤ G²/2}
  let poly=[[-50,-50],[50,-50],[50,50],[-50,50]];
  pts.forEach(([gx,gy])=>{ const c=(gx*gx+gy*gy)/2; const inside=p=>p[0]*gx+p[1]*gy<=c+1e-9; const out=[];
    for(let i=0;i<poly.length;i++){ const P=poly[i], Q=poly[(i+1)%poly.length]; const pi=inside(P), qi=inside(Q);
      if(pi) out.push(P); if(pi!==qi){ const dp=P[0]*gx+P[1]*gy-c, dq=Q[0]*gx+Q[1]*gy-c; const t=dp/(dp-dq); out.push([P[0]+t*(Q[0]-P[0]),P[1]+t*(Q[1]-P[1])]); } }
    poly=out; });
  return poly; }
SIMS.push({id:"lattice2d", ch:"2–3", title:"2D lattices: primitive cell, Wigner–Seitz cell, reciprocal lattice and first Brillouin zone",
  secs:["sec:bravais","sec:cells","sec:2d","sec:rl1d","sec:rl3d","sec:rlprops","sec:rlexamples","sec:rlmeaning"],
  intro:`Choose the primitive vectors $\\va_1$, $\\va_2$ (left). The program builds $\\vb_1,\\vb_2$ from $\\va_i\\cdot\\vb_j=2\\pi\\delta_{ij}$ and draws the reciprocal lattice (right). Green: the Wigner–Seitz cell (left) and its reciprocal-space version, the first Brillouin zone (right), both built from perpendicular bisectors.`,
  notice:[`$\\vb_1\\perp\\va_2$ and $\\vb_2\\perp\\va_1$: stretch $\\va_2$ and watch $\\vb_2$ shrink. A long period in real space is a short one in reciprocal space.`,
          `The reciprocal of a square lattice is square; of a hexagonal lattice, hexagonal (rotated by 30°); of a rectangular one, rectangular with the long side swapped.`,
          `The Wigner–Seitz cell and the primitive parallelogram have the same area: both contain exactly one lattice point.`,
          `Centred rectangular: the WS cell is a non-regular hexagon. Hexagonal: a regular hexagon.`],
  mount(box){
    let r=1, g=90; const ctl=h("div","ctl");
    const st=canvas(box,0.5,draw,1.7); box.appendChild(ctl);
    const name=h("div","readout");
    const sr=slider(ctl,{label:"|a₂| / |a₁|",min:0.5,max:2,step:0.01,value:r},v=>{r=v; st.redraw();});
    const sg=slider(ctl,{label:"angle γ",min:30,max:150,step:0.5,value:g,fmt:x=>x.toFixed(1)+"°"},v=>{g=v; st.redraw();});
    const pre=h("div","row"); ctl.appendChild(pre);
    [["Square",1,90],["Rectangular",1.6,90],["Centred rect.",Math.hypot(0.5,0.9),Math.atan2(0.9,0.5)*180/PI],["Hexagonal",1,120],["Oblique",1.3,75]].forEach(([t,rr,gg])=>button(pre,t,()=>{ sr.set(+rr.toFixed(3)); sg.set(+gg.toFixed(1)); }));
    ctl.appendChild(name);
    function kind(){ const eq=(a,b)=>Math.abs(a-b)<0.015; const c=r*Math.cos(g*PI/180);
      if(eq(g,90)) return eq(r,1)?"square":"rectangular";
      if(eq(r,1)&&(eq(g,60)||eq(g,120))) return "hexagonal";
      if(eq(r,1)||eq(Math.abs(c),0.5)||eq(Math.abs(c),r*r)) return "centred rectangular";
      return "oblique"; }
    function draw(){ const {ctx,w,tall}=st; const half=tall?w:w/2, H=tall?st.h/2:st.h, rx=tall?0:half, ry=tall?H:0;
      const a1=[1,0], a2=[r*Math.cos(g*PI/180), r*Math.sin(g*PI/180)];
      const det=a1[0]*a2[1]-a1[1]*a2[0];
      const b1=[2*PI*a2[1]/det,-2*PI*a2[0]/det], b2=[-2*PI*a1[1]/det,2*PI*a1[0]/det];
      const panel=(x0,yy,v1,v2,scale,lab1,lab2,col)=>{ ctx.save(); ctx.translate(0,yy);
        const cx=x0+half/2, cy=H/2; const P=(x,y)=>[cx+x*scale, cy-y*scale];
        ctx.save(); ctx.beginPath(); ctx.rect(x0+4,4,half-8,H-8); ctx.clip();
        const nb=[]; for(let i=-3;i<=3;i++) for(let j=-3;j<=3;j++){ if(!i&&!j) continue; nb.push([i*v1[0]+j*v2[0], i*v1[1]+j*v2[1]]); }
        const ws=wsCell(nb);
        // parallelogram
        ctx.fillStyle="rgba(31,78,128,0.10)"; ctx.beginPath(); [[0,0],v1,[v1[0]+v2[0],v1[1]+v2[1]],v2].forEach((p,k)=>{ const q=P(p[0],p[1]); k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]); }); ctx.closePath(); ctx.fill();
        ctx.fillStyle="rgba(46,139,87,0.20)"; ctx.strokeStyle=C.green; ctx.lineWidth=1.8; ctx.beginPath(); ws.forEach((p,k)=>{ const q=P(p[0],p[1]); k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]); }); ctx.closePath(); ctx.fill(); ctx.stroke();
        const N=14; ctx.fillStyle=C.ink;
        for(let i=-N;i<=N;i++) for(let j=-N;j<=N;j++){ const x=i*v1[0]+j*v2[0], y=i*v1[1]+j*v2[1]; const q=P(x,y); if(q[0]<x0-10||q[0]>x0+half+10||q[1]<-10||q[1]>H+10) continue; ctx.beginPath(); ctx.arc(q[0],q[1],(i||j)?3.2:4.5,0,2*PI); ctx.fill(); }
        const o=P(0,0), e1=P(v1[0],v1[1]), e2=P(v2[0],v2[1]);
        arrow(ctx,o[0],o[1],e1[0],e1[1],col,2.4); arrow(ctx,o[0],o[1],e2[0],e2[1],C.orange,2.4);
        ctx.font="bold 14px system-ui, sans-serif"; ctx.fillStyle=col; ctx.fillText(lab1,e1[0]+4,e1[1]+16); ctx.fillStyle=C.orange; ctx.fillText(lab2,e2[0]+6,e2[1]-4);
        ctx.restore(); ctx.restore();
      };
      const sReal=Math.min(half,H)/4.2, bmax=Math.max(Math.hypot(...b1),Math.hypot(...b2));
      panel(0,0,a1,a2,sReal*0.9,"a₁","a₂",C.blue);
      panel(rx,ry,b1,b2,Math.min(half,H)/(2.6*bmax),"b₁","b₂",C.purple);
      ctx.save(); ctx.strokeStyle=C.line; ctx.beginPath(); if(tall){ ctx.moveTo(8,H); ctx.lineTo(w-8,H); } else { ctx.moveTo(half,8); ctx.lineTo(half,H-8); } ctx.stroke();
      ctx.font="12.5px system-ui, sans-serif"; [["real space (WS cell in green)",0,0],["reciprocal space (1st Brillouin zone in green)",rx,ry]].forEach(([t,x,y])=>{ ctx.fillStyle=C.paper; ctx.fillRect(x+5,y+4,ctx.measureText(t).width+10,20); ctx.fillStyle=C.muted; ctx.fillText(t,x+10,y+18); }); ctx.restore();
      name.innerHTML=`Lattice: <b>${kind()}</b> · |b₁| = ${fmt(Math.hypot(...b1))}, |b₂| = ${fmt(Math.hypot(...b2))} (units 1/|a₁|) · a₁·b₁ = ${fmt(a1[0]*b1[0]+a1[1]*b1[1])} = 2π, a₁·b₂ = ${fmt(a1[0]*b2[0]+a1[1]*b2[1])}, a₂·b₁ = ${fmt(a2[0]*b1[0]+a2[1]*b1[1])}`;
    }
  }});

// 3 · Ewald construction ---------------------------------------------------------------------
SIMS.push({id:"ewald", ch:"4", title:"The Ewald construction: which reflections does a wave see?",
  secs:["sec:laue","sec:braggplanes","sec:bragg","app:ewald","sec:probes"],
  intro:`A 2D square crystal of spacing $a$; its reciprocal lattice has spacing $2\\pi/a$. The incident wave vector $\\vk$ (length $2\\pi/\\lambda$) is drawn so that it ends on the origin O. The circle of radius $k$ around its start is the Ewald circle. A diffracted beam $\\vk'=\\vk+\\vG$ exists only if a reciprocal-lattice point $\\vG$ lies on the circle (von Laue condition, elastic: $|\\vk'|=|\\vk|$).`,
  notice:[`For a fixed direction and wavelength usually <em>no</em> point lies exactly on the circle: a monochromatic beam on a still crystal gives almost no reflections. That is why experiments rotate the crystal, use powders, or use a range of wavelengths (Laue method).`,
          `Press “Rotate the crystal”: every time a point crosses the circle a reflection flashes. Each reflection $(h,k)$ satisfies Bragg's law with $d=2\\pi/|\\vG|$.`,
          `If $\\lambda>2a$ the circle is too small to reach any point except O: no diffraction at all. Probes must have $\\lambda\\lesssim a$ (§4.1).`],
  mount(box){
    let lam=0.7, th=200, rot=false; const ctl=h("div","ctl");
    const st=canvas(box,0.62,draw); box.appendChild(ctl);
    const sl=slider(ctl,{label:"λ / a",min:0.25,max:2.5,step:0.01,value:lam},v=>{lam=v; st.redraw();});
    const sa=slider(ctl,{label:"direction of k",min:0,max:360,step:0.5,value:th,fmt:x=>x.toFixed(0)+"°"},v=>{th=v; st.redraw();});
    const row=h("div","row"); ctl.appendChild(row);
    const rb=button(row,"▶ Rotate the crystal",()=>{ rot=!rot; rb.textContent=rot?"❚❚ Stop":"▶ Rotate the crystal"; });
    const out=readout(ctl); const flashes=[];
    animator(st,dt=>{ if(rot){ th=(th+dt*14)%360; sa.el.value=th; sa.el.nextSibling&&(sa.el.nextSibling.textContent=th.toFixed(0)+"°"); }
      for(let i=flashes.length-1;i>=0;i--){ flashes[i].t-=dt; if(flashes[i].t<=0) flashes.splice(i,1); }
      if(rot||flashes.length) st.redraw(); });
    let prevOn=new Set();
    function draw(){ const {ctx,w,h:H}=st; const k=1/lam; // in units of 2π/a
      const sc=Math.min(w,H)/ (2*Math.max(2.4,2*k+0.6)); const ox=w*0.55, oy=H*0.5;
      const P=(x,y)=>[ox+x*sc, oy-y*sc];
      const dir=[Math.cos(th*PI/180), Math.sin(th*PI/180)]; const Cc=[-k*dir[0],-k*dir[1]];
      const N=Math.ceil(Math.max(w,H)/sc/2)+1; const hits=[]; const tol=0.035*Math.max(1,k*0.7);
      ctx.save();
      const pc=P(Cc[0],Cc[1]); ctx.strokeStyle=C.blue; ctx.lineWidth=1.6; ctx.setLineDash([5,4]); ctx.beginPath(); ctx.arc(pc[0],pc[1],k*sc,0,2*PI); ctx.stroke(); ctx.setLineDash([]);
      for(let i=-N;i<=N;i++) for(let j=-N;j<=N;j++){ const q=P(i,j); if(q[0]<-5||q[0]>w+5||q[1]<-5||q[1]>H+5) continue;
        const d=Math.hypot(i-Cc[0],j-Cc[1]); const on=(i||j)&&Math.abs(d-k)<tol; if(on) hits.push([i,j]);
        ctx.fillStyle=on?C.red:(i||j?"#3b4652":C.ink); ctx.beginPath(); ctx.arc(q[0],q[1],on?6:(i||j?3:5),0,2*PI); ctx.fill(); }
      const key=hits.map(x=>x.join(",")); key.forEach((kk,n)=>{ if(!prevOn.has(kk)) flashes.push({p:hits[n],t:1.2}); }); prevOn=new Set(key);
      flashes.forEach(f=>{ const q=P(f.p[0],f.p[1]); ctx.strokeStyle=`rgba(176,58,46,${f.t/1.2})`; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(q[0],q[1],8+18*(1.2-f.t),0,2*PI); ctx.stroke(); });
      const o=P(0,0); arrow(ctx,pc[0],pc[1],o[0],o[1],C.blue,2.6);
      ctx.font="bold 14px system-ui, sans-serif"; ctx.fillStyle=C.blue; ctx.fillText("k",(pc[0]+o[0])/2+6,(pc[1]+o[1])/2-6); ctx.fillStyle=C.ink; ctx.fillText("O",o[0]+7,o[1]+15);
      hits.forEach(([i,j])=>{ const q=P(i,j); arrow(ctx,pc[0],pc[1],q[0],q[1],C.red,2); ctx.fillStyle=C.red; ctx.font="12.5px system-ui, sans-serif"; ctx.fillText(`(${i} ${j})`,q[0]+8,q[1]-6); });
      ctx.restore();
      const lines=hits.map(([i,j])=>{ const G=Math.hypot(i,j); const d=1/G; const s=lam/(2*d); return `(${i} ${j}): d = a/${fmt(G,2)}, θ = ${fmt(Math.asin(Math.min(1,s))*180/PI,1)}°`; });
      out.innerHTML = lam>2? `λ > 2a: the circle reaches no point except O → <b>no diffraction</b>.` : hits.length? `<b>Reflections now:</b> ${lines.join(" · ")} &nbsp;(check: 2d sinθ = λ)` : `No reciprocal-lattice point on the circle: no reflection in this direction.`;
    }
  }});

// 4 · Nearly free electrons in 1D ----------------------------------------------------------
SIMS.push({id:"nfe", ch:"8", title:"Nearly free electrons: how a weak periodic potential opens gaps",
  secs:["sec:emptylattice","sec:nfe","sec:gapdiffraction","sec:blochreciprocal"],
  intro:`The central equation (7.13) in 1D, solved numerically with 9 plane waves $k-nG_1$. Energies in units of $\\lambda_{\\pi/a}=\\hbar^2(\\pi/a)^2/2m$, wave vector in units of $\\pi/a$. $V_{G_1}$ and $V_{G_2}$ are the first two Fourier coefficients of the potential (in the same energy units).`,
  notice:[`With $V=0$ you get the empty-lattice bands (§8.1): the free parabola folded into the first zone.`,
          `A small $V_{G_1}$ opens a gap of exactly $2|V_{G_1}|$ at $k=\\pm\\pi/a$ (8.4); the gap between bands 2 and 3 at $k=0$ is set by $V_{G_2}$.`,
          `Away from the zone boundaries the bands stay almost on the free parabola: the potential matters only where two plane waves have nearly the same energy (Bragg reflection).`,
          `Near the gap the bands flatten: zero slope means zero group velocity, a standing wave.`],
  mount(box){
    let V1=0.15, V2=0.08, mode="red"; const ctl=h("div","ctl");
    const st=canvas(box,0.58,draw); box.appendChild(ctl);
    slider(ctl,{label:"V<sub>G₁</sub>",min:0,max:0.6,step:0.005,value:V1,fmt:x=>x.toFixed(3)},v=>{V1=v; st.redraw();});
    slider(ctl,{label:"V<sub>G₂</sub>",min:0,max:0.6,step:0.005,value:V2,fmt:x=>x.toFixed(3)},v=>{V2=v; st.redraw();});
    seg(ctl,"Scheme",[["red","Reduced zone"],["ext","Extended zone"]],mode,m=>{mode=m; st.redraw();});
    const out=readout(ctl);
    const bands=k=>{ const n=9, H=[]; for(let i=0;i<n;i++){ H.push([]); for(let j=0;j<n;j++){ const d=Math.abs(i-j); H[i][j]= i===j ? Math.pow(k-2*(i-4),2) : d===1?V1:d===2?V2:0; } } return eigSym(H); };
    function draw(){ const {ctx,w,h:H}=st;
      const xr = mode==="red"?[-1,1]:[-3,3];
      const A=Ax(ctx,{x:46,y:14,w:w-70,h:H-46},xr,[0,9.5]);
      const xt = mode==="red"?[[-1,"−π/a"],[0,"0"],[1,"π/a"]]:[[-3,"−3π/a"],[-2,"−2π/a"],[-1,"−π/a"],[0,"0"],[1,"π/a"],[2,"2π/a"],[3,"3π/a"]];
      A.frame("k","E",{yAxisAt:0,xt,yt:[[1,"1"],[4,"4"],[9,"9"]]});
      A.clip(()=>{
        A.fn(k=>k*k,C.grey,1.4,[5,4]);
        if(mode==="red"){ for(let n=-3;n<=3;n++) if(n) A.fn(k=>Math.pow(k-2*n,2),"#c9c2b4",1,[3,4]);
          const ks=[],E=[[],[],[],[]]; for(let i=0;i<=240;i++){ const k=-1+2*i/240; ks.push(k); const e=bands(k); for(let b=0;b<4;b++) E[b].push(e[b]); }
          [C.blue,C.orange,C.green,C.purple].forEach((c,b)=>A.path(ks,E[b],c,2.6));
        } else {
          for(let b=1;b<=3;b++){ [-1,1].forEach(sgn=>{ const ks=[],E=[]; for(let i=0;i<=120;i++){ const kk=(b-1)+i/120; const kext=sgn*kk; let kr=kext; while(kr>1) kr-=2; while(kr<-1) kr+=2; ks.push(kext); E.push(bands(kr)[b-1]); } A.path(ks,E,[C.blue,C.orange,C.green][b-1],2.6); }); }
          [1,2,-1,-2].forEach(x=>A.vline(x,"#c9c2b4"));
        }
      });
      const e1=bands(1), e0=bands(0);
      const g1=e1[1]-e1[0], g2=e0[2]-e0[1];
      out.innerHTML=`Gap at k = π/a: <b>${fmt(g1,3)}</b> (2|V<sub>G₁</sub>| = ${fmt(2*V1,3)}) · gap at k = 0 between bands 2 and 3: <b>${fmt(g2,3)}</b> (2|V<sub>G₂</sub>| = ${fmt(2*V2,3)}). Dashed: free-electron parabola.`;
    }
  }});

// 5 · Tight binding: bands, velocity, DOS, filling, Fermi surface --------------------------
SIMS.push({id:"tb", ch:"8", title:"Tight binding: band, velocity, density of states, filling and Fermi surface",
  secs:["sec:tightbinding","sec:bandvelocity","sec:filling","sec:fermisurface","sec:dos"],
  intro:`Left: the 1D band $E(k)=E_s-|\\beta|-2|\\gamma|\\cos ka$ (8.14), with its group velocity $v=\\frac1\\hbar\\frac{\\dd E}{\\dd k}$ and density of states. Right: the 2D square lattice, $E=-2|\\gamma|(\\cos k_xa+\\cos k_ya)$, with its Fermi surface (a curve in 2D) for the same number of electrons per atom. Energies measured from $E_s-|\\beta|$, in units of $|\\gamma|$.`,
  notice:[`Each band holds 2 electrons per atom (two spin states). 1 electron per atom: half-filled band, a <b>metal</b>. 2 per atom: full band, an <b>insulator</b>; a full band carries no current, because $v(k)$ and $v(-k)$ cancel.`,
          `The velocity is zero at the bottom, at the top and at the zone edge, and largest in the middle of the band.`,
          `In 1D the DOS diverges at the band edges (van Hove singularities), where the band is flat.`,
          `2D: at low filling the Fermi surface is a circle (free electrons); at half filling it becomes a square touching the zone boundary; above, it is better described by holes around the corners.`],
  mount(box){
    let n=1; const ctl=h("div","ctl");
    const st=canvas(box,0.5,draw,1.75); box.appendChild(ctl);
    slider(ctl,{label:"electrons per atom",min:0.02,max:2,step:0.01,value:n},v=>{n=v; st.redraw();});
    const out=readout(ctl);
    // 2D: E_F for filling n by grid counting
    const G=120, grid=[]; for(let i=0;i<G;i++) for(let j=0;j<G;j++){ const kx=-PI+2*PI*(i+0.5)/G, ky=-PI+2*PI*(j+0.5)/G; grid.push(-2*(Math.cos(kx)+Math.cos(ky))); }
    const sorted=grid.slice().sort((a,b)=>a-b);
    function draw(){ const {ctx,w,tall}=st; const W1=tall?w:w*0.56, H=tall?st.h*0.46:st.h;
      const kF=n*PI/2; const EF1=-2*Math.cos(kF);
      const top=tall?16:42; const A=Ax(ctx,{x:44,y:top,w:W1*0.62-50,h:H-32-top},[-PI,PI],[-2.6,2.6]);
      A.frame("k","E",{yAxisAt:0,xAxisAt:-2.6,xt:[[-PI,"−π/a"],[0,"0"],[PI,"π/a"]],yt:[[-2,"−2"],[0,"0"],[2,"2"]]});
      // occupied states
      ctx.save(); ctx.fillStyle="rgba(31,78,128,0.18)"; ctx.beginPath(); ctx.moveTo(A.X(-kF),A.Y(-2.6)); for(let i=0;i<=200;i++){ const k=-kF+2*kF*i/200; ctx.lineTo(A.X(k),A.Y(-2*Math.cos(k))); } ctx.lineTo(A.X(kF),A.Y(-2.6)); ctx.closePath(); ctx.fill(); ctx.restore();
      A.fn(k=>-2*Math.cos(k),C.blue,2.6); A.fn(k=>2*Math.sin(k)*0.9,C.orange,1.8,[6,4]);
      A.hline(EF1,C.red); A.text(PI*0.98,EF1+0.12,"EF",C.red,"right");
      if(tall) legend(ctx,A.r.x+2,A.r.y+2,[[C.blue,"E(k)"],[C.orange,"v(k)",[6,4]]]); else { legend(ctx,A.r.x,10,[[C.blue,"E(k)"]]); legend(ctx,A.r.x+72,10,[[C.orange,"v(k), scaled",[6,4]]]); }
      // DOS panel
      const B=Ax(ctx,{x:W1*0.62+4,y:top,w:W1*0.38-16,h:H-32-top},[0,1.2],[-2.6,2.6]);
      B.frame("g(E)","",{});
      B.clip(()=>{ const ys=[],xs=[]; for(let i=1;i<300;i++){ const E=-2+4*i/300; ys.push(E); xs.push(Math.min(1.15,0.18/Math.sqrt(4-E*E))); }
        ctx.save(); ctx.fillStyle="rgba(31,78,128,0.18)"; ctx.beginPath(); ctx.moveTo(B.X(0),B.Y(-2)); for(let i=0;i<ys.length;i++){ if(ys[i]>EF1) break; ctx.lineTo(B.X(xs[i]),B.Y(ys[i])); } ctx.lineTo(B.X(0),B.Y(Math.min(EF1,2))); ctx.closePath(); ctx.fill(); ctx.restore();
        ctx.save(); ctx.strokeStyle=C.blue; ctx.lineWidth=2; ctx.beginPath(); xs.forEach((x,i)=>{ const X=B.X(x),Y=B.Y(ys[i]); i?ctx.lineTo(X,Y):ctx.moveTo(X,Y); }); ctx.stroke(); ctx.restore(); });
      B.hline(EF1,C.red);
      // 2D Fermi surface
      const idx=Math.min(sorted.length-1,Math.max(0,Math.round(n/2*sorted.length)-1)); const EF2=n>=1.999?4:sorted[idx];
      const H2=st.h-H, sz=tall?Math.min(w-60,H2-40):Math.min(w-W1-30,H-40), x0=tall?(w-sz)/2:W1+14+(w-W1-28-sz)/2, y0=tall?H+30:(H-sz)/2+4;
      const cell=sz/G; ctx.save();
      for(let i=0;i<G;i++) for(let j=0;j<G;j++){ if(grid[i*G+j]<=EF2){ ctx.fillStyle="rgba(31,78,128,0.30)"; ctx.fillRect(x0+i*cell,y0+(G-1-j)*cell,cell+0.6,cell+0.6); } }
      ctx.strokeStyle=C.green; ctx.lineWidth=1.6; ctx.strokeRect(x0,y0,sz,sz);
      // contour by marching squares
      ctx.strokeStyle=C.red; ctx.lineWidth=2.2; ctx.beginPath(); const M=80; const f=(i,j)=>-2*(Math.cos(-PI+2*PI*i/M)+Math.cos(-PI+2*PI*j/M))-EF2;
      const XY=(i,j)=>[x0+i/M*sz, y0+sz-j/M*sz];
      for(let i=0;i<M;i++) for(let j=0;j<M;j++){ const v=[f(i,j),f(i+1,j),f(i+1,j+1),f(i,j+1)]; const p=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]]; const pts=[];
        for(let e=0;e<4;e++){ const a=v[e], b=v[(e+1)%4]; if((a<0)!==(b<0)){ const t=a/(a-b); const P0=p[e],P1=p[(e+1)%4]; pts.push(XY(P0[0]+t*(P1[0]-P0[0]),P0[1]+t*(P1[1]-P0[1]))); } }
        if(pts.length>=2){ ctx.moveTo(...pts[0]); ctx.lineTo(...pts[1]); if(pts.length===4){ ctx.moveTo(...pts[2]); ctx.lineTo(...pts[3]); } } }
      ctx.stroke();
      ctx.fillStyle=C.muted; ctx.font="12.5px system-ui, sans-serif"; ctx.textAlign="center"; ctx.fillText(tall?"2D: 1st BZ, occupied states, Fermi surface (red)":"2D square lattice: 1st BZ, occupied states, Fermi surface (red)",x0+sz/2,y0-8<14?14:y0-8);
      ctx.restore();
      const kind = n>1.98?"full band → <b>insulator</b>":n<0.03?"almost empty band":"partly filled band → <b>metal</b>";
      out.innerHTML=`1D: k<sub>F</sub> = ${fmt(n/2,2)}·π/a, E<sub>F</sub> = ${fmt(EF1,2)} |γ| · ${kind}. ${Math.abs(n-1)<0.02?" Half filling: in 2D the Fermi surface is the square joining the midpoints of the zone edges.":""}`;
    }
  }});

// 6 · Bloch oscillations --------------------------------------------------------------------
SIMS.push({id:"blochosc", ch:"9", title:"An electron in a constant field: Bloch oscillations (and why collisions hide them)",
  secs:["sec:hkdot","sec:effmass","sec:blochosc","sec:holes","sec:ohm"],
  intro:`Semiclassical motion in the band $E(k)=-2t\\cos ka$ (§9.7): $\\hbar\\dot k=-eE$, so $k$ moves at constant speed across the zone; when it leaves at $-\\pi/a$ it re-enters at $+\\pi/a$ (the same state). The velocity is $v=\\frac1\\hbar\\frac{\\dd E}{\\dd k}$. Time in units of the Bloch period $T_B=2\\pi\\hbar/eEa$.`,
  notice:[`The electron does not accelerate forever: it oscillates in real space and returns to its starting point every $T_B$, with no net drift.`,
          `In the upper half of the band ($|k|>\\pi/2a$, red) the effective mass $m^*=\\hbar^2/(\\dd^2E/\\dd k^2)$ is negative: the field slows the electron down.`,
          `Collisions (time $\\tau$) reset $k$ before the oscillation completes. With $\\tau\\ll T_B$, the normal case in metals, the electron only explores the bottom of the band, behaves like a free particle of mass $m^*$, and drifts: Ohm's law. Bloch oscillations need $\\tau\\gg T_B$ (superlattices, cold atoms).`],
  mount(box){
    let tau=Infinity, k=0, t=0, x=0, trace=[], drift=0, simt=0; const ctl=h("div","ctl");
    const st=canvas(box,0.56,draw,1.15); box.appendChild(ctl);
    const row=h("div","row"); ctl.appendChild(row);
    let an; const pb=button(row,"❚❚ Pause",()=>{ if(an.on){ an.pause(); pb.textContent="▶ Play"; } else { an.play(); pb.textContent="❚❚ Pause"; } });
    button(row,"↺ Reset",()=>{ k=0; t=0; x=0; trace=[]; drift=0; simt=0; st.redraw(); });
    const taus=[Infinity,3,1,0.3,0.1];
    slider(ctl,{label:"collision time τ / T<sub>B</sub>",min:0,max:4,step:1,value:0,fmt:i=>taus[i]===Infinity?"∞ (no collisions)":String(taus[i])},i=>{ tau=taus[i]; trace=[]; x=0; t=0; drift=0; simt=0; k=0; });
    const out=readout(ctl);
    const speed=0.25; // T_B per second
    an=animator(st,dt=>{ const dT=dt*speed; const steps=8; for(let s=0;s<steps;s++){ const d=dT/steps; k-=2*PI*d; if(k<-PI) k+=2*PI; x+=Math.sin(k)*d*2*PI; t+=d; simt+=d;
        if(isFinite(tau) && Math.random()<d/tau){ k=0; } }
      trace.push([t,x]); if(trace.length>1200) trace.shift(); drift = simt>0? x/simt:0; st.redraw(); });
    function draw(){ const {ctx,w,h:H,tall}=st; const W1=tall?w/2:w*0.42;
      const A=Ax(ctx,{x:tall?26:40,y:16,w:W1-(tall?42:56),h:H*0.5-(tall?46:30)},[-PI,PI],[-2.4,2.4]);
      A.frame("k","E",{yAxisAt:0,xAxisAt:-2.4,xt:[[-PI,"−π/a"],[0,"0"],[PI,"π/a"]],yt:[[-2,"−2t"],[2,"2t"]]});
      A.fn(q=>-2*Math.cos(q),C.blue,2.4);
      ctx.save(); ctx.fillStyle="rgba(176,58,46,0.08)"; ctx.fillRect(A.X(-PI),A.r.y,A.X(-PI/2)-A.X(-PI),A.r.h); ctx.fillRect(A.X(PI/2),A.r.y,A.X(PI)-A.X(PI/2),A.r.h); ctx.restore();
      const neg=Math.abs(k)>PI/2; A.dot(k,-2*Math.cos(k),neg?C.red:C.blue,6);
      const B=Ax(ctx,tall?{x:W1+20,y:16,w:W1-42,h:H*0.5-46}:{x:40,y:H*0.5+12,w:W1-56,h:H*0.5-40},[-PI,PI],[-1.2,1.2]);
      B.frame("k","v",{yAxisAt:0,xAxisAt:0,xt:[[-PI,"−π/a"],[PI,"π/a"]],yt:[]});
      B.fn(q=>Math.sin(q),C.orange,2.2); B.dot(k,Math.sin(k),neg?C.red:C.orange,5);
      const tmax=Math.max(3,t), tmin=Math.max(0,tmax-3);
      const xs=trace.map(p=>p[1]); const lo=Math.min(-2.2,...xs.slice(-600)), hi=Math.max(0.4,...xs.slice(-600));
      const Cx=Ax(ctx,tall?{x:26,y:H*0.5+20,w:w-46,h:H*0.5-36}:{x:W1+40,y:16,w:w-W1-56,h:H-48},[tmin,tmax],[lo-0.2,hi+0.2]);
      Cx.frame("t / TB","x (position)",{xAxisAt:0,xt:[[Math.ceil(tmin),String(Math.ceil(tmin))],[Math.ceil(tmin)+1,String(Math.ceil(tmin)+1)],[Math.ceil(tmin)+2,String(Math.ceil(tmin)+2)]],yt:[]});
      Cx.clip(()=>Cx.path(trace.map(p=>p[0]),xs,C.purple,2));
      out.innerHTML = `k = ${fmt(k/PI,2)} π/a · m* ${neg?'<b style="color:#b03a2e">&lt; 0</b> (upper half of the band)':"&gt; 0"} · ${isFinite(tau)?`mean drift velocity ≈ ${fmt(drift,2)} (negative: electrons drift against the field)`:"no collisions: pure oscillation, no drift"}`;
    }
  }});

// 7 · Phonons: monatomic and diatomic chain ---------------------------------------------------
SIMS.push({id:"chain", ch:"10", title:"Lattice vibrations: the chain of equal atoms and the chain with two atoms per cell",
  secs:["sec:latticeeqs","sec:monochain","sec:diatomic","sec:crystalmomentum","sec:LT"],
  intro:`Top: the dispersion relation. Equal atoms: $\\omega=2\\sqrt{K/M}\\,|\\sin(qa/2)|$ (10.9). Two atoms (masses $M\\ge m$, springs $K$, cell $a$): acoustic and optical branches (10.13). Bottom: the motion of the atoms for the chosen $q$ and branch; displacements along the chain are drawn vertically so they are easy to see.`,
  notice:[`Long wavelength ($q\\to0$), acoustic branch: neighbouring atoms move together, a sound wave with $\\omega=v_sq$.`,
          `Zone edge $q=\\pi/a$: the group velocity $\\dd\\omega/\\dd q$ vanishes, a standing wave. For the diatomic chain, at the zone edge only one kind of atom moves in each branch.`,
          `Optical branch at $q\\to0$: the two atoms of a cell move against each other (if they are ions of opposite charge, light can excite this mode).`,
          `Equal atoms: try $q$ beyond $\\pi/a$. The dashed wave has a different wavelength but moves the atoms exactly as the solid one: $q$ and $q-2\\pi/a$ are the same mode. Only the first zone is needed.`,
          `Diatomic with $m\\to M$: the gap closes and you recover the equal-atom chain folded into a zone half as large.`],
  mount(box){
    let mode="mono", q=0.4*PI, ratio=0.5, br="ac", ph=0; const ctl=h("div","ctl");
    const st=canvas(box,0.66,draw,0.98); box.appendChild(ctl);
    seg(ctl,"Chain",[["mono","Equal atoms"],["di","Two atoms per cell"]],mode,m=>{ mode=m; qs.el.min = m==="mono"?-2*PI:-PI; qs.el.max = m==="mono"?2*PI:PI; if(Math.abs(q)>PI&&m==="di") qs.set(0.4*PI); brWrap.style.display=m==="di"?"":"none"; ms.el.closest(".sl").style.display=m==="di"?"":"none"; st.redraw(); });
    const qs=slider(ctl,{label:"q",min:-2*PI,max:2*PI,step:0.005,value:q,fmt:x=>(x/PI).toFixed(2)+" π/a"},v=>{q=v; st.redraw();});
    const ms=slider(ctl,{label:"m / M",min:0.1,max:1,step:0.01,value:ratio},v=>{ratio=v; st.redraw();}); ms.el.closest(".sl").style.display="none";
    const brWrap=seg(ctl,"Branch",[["ac","Acoustic"],["op","Optical"]],br,b=>{br=b; st.redraw();}).parentNode; brWrap.style.display="none";
    const out=readout(ctl);
    animator(st,dt=>{ ph+=dt*2.2; st.redraw(); });
    const wMono=qq=>2*Math.abs(Math.sin(qq/2));        // units sqrt(K/M), a=1
    const wDi=(qq,s)=>{ const M=1,m=ratio, a=1/m+1/M; const r=Math.sqrt(Math.max(0,a*a-4/(m*M)*Math.pow(Math.sin(qq/2),2))); return Math.sqrt(Math.max(0,a+s*r)); };
    function draw(){ const {ctx,w,h:H}=st;
      const top=H*0.46;
      if(mode==="mono"){
        const A=Ax(ctx,{x:48,y:14,w:w-70,h:top-36},[-2*PI,2*PI],[0,2.3]);
        A.frame("q","ω",{yAxisAt:0,xt:[[-2*PI,"−2π/a"],[-PI,"−π/a"],[PI,"π/a"],[2*PI,"2π/a"]],yt:[[2,"2√(K/M)"]]});
        ctx.save(); ctx.fillStyle="rgba(46,139,87,0.08)"; ctx.fillRect(A.X(-PI),A.r.y,A.X(PI)-A.X(-PI),A.r.h); ctx.restore();
        A.fn(wMono,C.blue,2.6); A.vline(-PI,C.green); A.vline(PI,C.green); A.dot(q,wMono(q),C.red,6);
        A.text(-PI*0.5,0.12,"1st Brillouin zone","#2e8b57","center","12px system-ui, sans-serif");
      } else {
        const A=Ax(ctx,{x:48,y:14,w:w-70,h:top-36},[-PI,PI],[0,Math.sqrt(2*(1+1/ratio))*1.12]);
        A.frame("q","ω",{yAxisAt:0,xt:[[-PI,"−π/a"],[0,"0"],[PI,"π/a"]],yt:[[Math.sqrt(2),"√(2K/M)"],[Math.sqrt(2/ratio),"√(2K/m)"]]});
        A.fn(qq=>wDi(qq,-1),C.blue,2.6); A.fn(qq=>wDi(qq,1),C.orange,2.6);
        if(ratio<0.98){ ctx.save(); ctx.fillStyle="rgba(176,58,46,0.08)"; ctx.fillRect(A.r.x,A.Y(Math.sqrt(2/ratio)),A.r.w,A.Y(Math.sqrt(2))-A.Y(Math.sqrt(2/ratio))); ctx.restore(); A.text(-PI*0.97,(Math.sqrt(2)+Math.sqrt(2/ratio))/2,"gap","#b03a2e"); }
        A.dot(q,wDi(q,br==="ac"?-1:1),C.red,6);
        legend(ctx,A.r.x+A.r.w-150,A.r.y+12,[[C.orange,"optical"],[C.blue,"acoustic"]]);
      }
      // atoms
      const y0=top+(H-top)/2+6, cells=14, sp=(w-60)/cells, amp=Math.min(26,(H-top)/3.2);
      ctx.save(); ctx.strokeStyle=C.line; ctx.beginPath(); ctx.moveTo(20,y0); ctx.lineTo(w-20,y0); ctx.stroke();
      if(mode==="mono"){
        const om=wMono(q), u=n=>amp*Math.cos(q*n-om*ph);
        // continuous waves for aliasing
        const qr=((q+PI)%(2*PI)+2*PI)%(2*PI)-PI;
        const wave=(qq,col,dash)=>{ ctx.strokeStyle=col; ctx.lineWidth=1.4; ctx.setLineDash(dash||[]); ctx.beginPath(); for(let i=0;i<=400;i++){ const n=-0.5+(cells)*i/400; const X=30+(n+0.5)*sp, Y=y0-amp*Math.cos(qq*n-om*ph); i?ctx.lineTo(X,Y):ctx.moveTo(X,Y); } ctx.stroke(); ctx.setLineDash([]); };
        wave(q,"rgba(31,78,128,0.55)"); if(Math.abs(q)>PI+1e-3) wave(qr,"rgba(217,130,43,0.9)",[5,4]);
        for(let n=0;n<cells;n++){ const X=30+(n+0.5)*sp, Y=y0-u(n); ctx.fillStyle=C.blue; ctx.beginPath(); ctx.arc(X,Y,7,0,2*PI); ctx.fill(); }
        out.innerHTML=`ω = ${fmt(om,3)} √(K/M) · phase velocity ω/q = ${q?fmt(om/Math.abs(q),3):"—"} · group velocity dω/dq = ${fmt(Math.cos(q/2)*Math.sign(Math.sin(q/2)||1),3)} (units a√(K/M))${Math.abs(q)>PI+1e-3?` · <b>same atomic motion as q = ${fmt(qr/PI,2)} π/a</b> (dashed)`:""}`;
      } else {
        const s=br==="ac"?-1:1, om=wDi(q,s), M=1, m=ratio;
        // amplitude ratio V/U from first row: (2K - M ω²) U - K(1+e^{-iqa}) V = 0
        const re=1+Math.cos(q), im=-Math.sin(q); let U=1, Vr, Vi; const den=re*re+im*im;
        if(den>1e-9){ const num=2-M*om*om; Vr=num*re/den; Vi=-num*im/den; } else { U=0; Vr=1; Vi=0; }
        const mag=Math.max(Math.abs(U),Math.hypot(Vr,Vi),1e-9); U/=mag; Vr/=mag; Vi/=mag;
        for(let n=0;n<cells;n++){ const X=30+(n+0.25)*sp, X2=30+(n+0.75)*sp; const th=q*n-om*ph;
          const uM=amp*U*Math.cos(th), um=amp*(Vr*Math.cos(th)-Vi*Math.sin(th));
          ctx.fillStyle=C.blue; ctx.beginPath(); ctx.arc(X,y0-uM,8,0,2*PI); ctx.fill();
          ctx.fillStyle=C.orange; ctx.beginPath(); ctx.arc(X2,y0-um,5.5,0,2*PI); ctx.fill(); }
        out.innerHTML=`${br==="ac"?"Acoustic":"Optical"} branch · ω = ${fmt(om,3)} √(K/M) · amplitude ratio |V/U| = ${U?fmt(Math.hypot(Vr,Vi)/Math.abs(U),2):"∞ (only the light atoms move)"} · blue: mass M, orange: mass m`;
      }
      ctx.restore();
    }
  }});

// 8 · Specific heat: Einstein vs Debye ------------------------------------------------------
function debyeC(t){ // C/(3nkB) as a function of t = T/Θ_D
  if(t<=0) return 0; const xD=1/t, N=200; let s=0; const f=x=>x<1e-8?x*x: Math.pow(x,4)*Math.exp(x)/Math.pow(Math.exp(x)-1,2);
  const xm=Math.min(xD,60), hstep=xm/N; for(let i=0;i<=N;i++){ const x=i*hstep; s+=(i===0||i===N?1:(i%2?4:2))*f(x); } s*=hstep/3; return 3*Math.pow(t,3)*s; }
function einsteinC(t){ if(t<=0) return 0; const x=1/t; if(x>200) return 0; return x*x*Math.exp(x)/Math.pow(Math.exp(x)-1,2); }
SIMS.push({id:"heat", ch:"11", title:"Specific heat of a solid: Dulong–Petit, Einstein and Debye",
  secs:["sec:dulong","sec:generalC","sec:highT","sec:lowT","sec:debye","app:einstein","sec:phonons"],
  intro:`$C_V/3nk_B$ as a function of $T/\\Theta_D$. Debye (11.12): one curve for all solids. Einstein (App. B.2): all $3n$ oscillators with the same frequency, $k_B\\Theta_E=\\hbar\\omega_E$. Use the log–log view to see the low-temperature behaviour.`,
  notice:[`High $T$: both tend to the Dulong–Petit value $3nk_B$ ($\\approx25$ J mol⁻¹ K⁻¹): every mode is excited and carries $k_BT$.`,
          `Low $T$, log–log view: Debye falls as $T^3$ (a straight line of slope 3), as measured; Einstein falls exponentially, much too fast, because it has no low-frequency (acoustic) modes.`,
          `At $T=\\Theta_D$ the Debye value is already 95% of Dulong–Petit.`],
  mount(box){
    let rE=0.75, log=false, Tm=0.3; const ctl=h("div","ctl");
    const st=canvas(box,0.55,draw); box.appendChild(ctl);
    slider(ctl,{label:"Θ<sub>E</sub> / Θ<sub>D</sub>",min:0.3,max:1.2,step:0.01,value:rE},v=>{rE=v; st.redraw();});
    slider(ctl,{label:"T / Θ<sub>D</sub>",min:0.01,max:2,step:0.005,value:Tm,fmt:x=>x.toFixed(3)},v=>{Tm=v; st.redraw();});
    seg(ctl,"Axes",[["lin","Linear"],["log","Log–log"]],"lin",m=>{log=m==="log"; st.redraw();});
    const out=readout(ctl);
    function draw(){ const {ctx,w,h:H}=st;
      const r={x:56,y:16,w:w-80,h:H-50};
      if(!log){
        const A=Ax(ctx,r,[0,2],[0,1.1]);
        A.frame("T / ΘD","CV / 3nkB",{xt:[[0.5,"0.5"],[1,"1"],[1.5,"1.5"],[2,"2"]],yt:[[0.5,"0.5"],[1,"1"]]});
        A.hline(1,C.grey,[6,4]); A.text(1.98,1.03,"Dulong–Petit",C.muted,"right");
        A.fn(debyeC,C.blue,2.6,null,0.002,2,220); A.fn(t=>einsteinC(t/rE),C.orange,2.4,null,0.002,2,300);
        A.vline(Tm,C.red); A.dot(Tm,debyeC(Tm),C.blue,5); A.dot(Tm,einsteinC(Tm/rE),C.orange,5);
        legend(ctx,r.x+r.w-190,r.y+r.h-50,[[C.blue,"Debye"],[C.orange,"Einstein"]]);
      } else {
        const L=x=>Math.log10(x); const A=Ax(ctx,r,[-2,L(3)],[-6,0.2]);
        A.frame("T / ΘD (log)","CV / 3nkB (log)",{xt:[[-2,"0.01"],[-1,"0.1"],[0,"1"]],yt:[[0,"1"],[-2,"10⁻²"],[-4,"10⁻⁴"],[-6,"10⁻⁶"]]});
        A.clip(()=>{ A.fn(lx=>L(debyeC(Math.pow(10,lx))),C.blue,2.6,null,-2,L(3),220); A.fn(lx=>{ const c=einsteinC(Math.pow(10,lx)/rE); return c>0?L(c):-99; },C.orange,2.4,null,-2,L(3),300);
          A.fn(lx=>L(77.93*Math.pow(10,3*lx)),C.grey,1.2,[5,4],-2,-0.6); });
        A.text(-1.6,L(77.93*Math.pow(10,-4.8))+0.3,"∝ T³ (slope 3)",C.muted);
        A.vline(L(Tm),C.red);
        legend(ctx,r.x+r.w-190,r.y+r.h-50,[[C.blue,"Debye"],[C.orange,"Einstein"]]);
      }
      out.innerHTML=`At T = ${fmt(Tm,3)} Θ<sub>D</sub>: Debye ${fmt(debyeC(Tm),4)}, Einstein ${fmt(einsteinC(Tm/rE),4)} (× 3nk<sub>B</sub>)${Tm<0.1?` · low-T Debye law 234(T/Θ<sub>D</sub>)³/3 = ${fmt(78*Math.pow(Tm,3),5)}`:""}`;
    }
  }});

// 9 · Superconductor: penetration depth, coherence length, type I / II ----------------------
SIMS.push({id:"sclengths", ch:"12", title:"The two lengths of superconductivity: λ, ξ and type I vs type II",
  secs:["sec:meissner","sec:london","sec:lengths","sec:types","sec:critfields"],
  intro:`A normal–superconducting interface at $x=0$ (normal for $x<0$). The field decays as $B=B_0\\ee^{-x/\\lambda}$ (12.5); the density of superconducting carriers $n_s\\propto|\\psi|^2$ recovers as $\\tanh^2(x/\\sqrt2\\xi)$ (§12.10). Their ratio is $\\kappa=\\lambda/\\xi$.`,
  notice:[`$\\xi>\\lambda$ (red layer): there the field is already expelled (we pay) but the condensation energy is not yet gained. The interface costs energy: <b>type I</b>.`,
          `$\\xi<\\lambda$ (green layer): the condensation energy is gained while the field still penetrates. The interface lowers the energy, so the material makes many of them (vortices): <b>type II</b>.`,
          `The exact border from the Ginzburg–Landau equations is $\\kappa=1/\\sqrt2\\approx0.71$.`],
  mount(box){
    let lam=1, xi=2; const ctl=h("div","ctl");
    const st=canvas(box,0.5,draw,0.95); box.appendChild(ctl);
    const sl=slider(ctl,{label:"λ (penetration depth)",min:0.1,max:3,step:0.01,value:lam},v=>{lam=v; st.redraw();});
    const sx=slider(ctl,{label:"ξ (coherence length)",min:0.1,max:3,step:0.01,value:xi},v=>{xi=v; st.redraw();});
    const row=h("div","row"); ctl.appendChild(row);
    button(row,"Like Al (ξ ≫ λ)",()=>{ sl.set(0.15); sx.set(3); }); button(row,"Like an alloy (ξ ≪ λ)",()=>{ sl.set(2.5); sx.set(0.3); }); button(row,"κ = 1/√2",()=>{ sl.set(1.41); sx.set(2); });
    const out=readout(ctl);
    function draw(){ const {ctx,w,h:H,tall}=st;
      const A=Ax(ctx,{x:tall?14:40,y:18,w:w-(tall?28:60),h:H-52},[-1.5,8],[0,tall?1.4:1.15]);
      ctx.save(); ctx.fillStyle="rgba(138,138,138,0.12)"; ctx.fillRect(A.X(-1.5),A.r.y,A.X(0)-A.X(-1.5),A.r.h); ctx.restore();
      A.frame("x","",{yAxisAt:0,xt:[[0,"0"],[2,"2"],[4,"4"],[6,"6"],[8,"8"]],yt:[[1,"1"]]});
      A.text(tall?-1.4:-0.75,tall?1.31:1.07,"normal",C.muted,tall?"left":"center"); A.text(4.4,tall?1.31:1.07,"superconductor",C.muted,"center");
      const B=x=>x<0?1:Math.exp(-x/lam), n=x=>x<0?0:Math.pow(Math.tanh(x/(Math.SQRT2*xi)),2);
      // shaded layer
      ctx.save(); const typeI=xi>lam; ctx.fillStyle=typeI?"rgba(176,58,46,0.18)":"rgba(46,139,87,0.20)"; ctx.beginPath();
      // region between the two curves
      const x1=Math.min(lam,xi), x2=Math.max(lam,xi); ctx.rect(A.X(x1),A.r.y,A.X(x2)-A.X(x1),A.r.h); ctx.fill(); ctx.restore();
      A.text(tall?Math.max(2.2,(x1+x2)/2):(x1+x2)/2,tall?1.07:0.55,typeI?"field gone, nₛ not yet":"nₛ already, field still in",typeI?C.red:C.green,"center","12px system-ui, sans-serif");
      A.fn(B,C.blue,2.6,null,-1.5,8); A.fn(n,C.orange,2.6,null,-1.5,8);
      A.vline(lam,C.blue,[3,3]); A.vline(xi,C.orange,[3,3]); A.text(lam+0.05,0.05,"λ",C.blue); A.text(xi+0.05,0.12,"ξ",C.orange);
      legend(ctx,A.r.x+A.r.w-(tall?120:190),A.Y(0.55),[[C.blue,"B(x) / B₀"],[C.orange,"nₛ(x) / nₛ(∞)"]]);
      const k=lam/xi;
      out.innerHTML= Math.abs(k-1/Math.SQRT2)<0.01 ? `κ = λ/ξ = <b>${fmt(k,3)}</b> ≈ 1/√2: exactly at the border between type I and type II (zero interface energy).` : `κ = λ/ξ = <b>${fmt(k,2)}</b> → ${k<1/Math.SQRT2?'<b style="color:#b03a2e">type I</b> (κ &lt; 1/√2): positive interface energy, the field is either fully expelled or the sample goes normal':'<b style="color:#2e8b57">type II</b> (κ &gt; 1/√2): negative interface energy, above B<sub>c1</sub> the field enters as vortices'}.`;
    }
  }});

// 10 · Landau theory ---------------------------------------------------------------------------
SIMS.push({id:"landau", ch:"12", title:"Landau theory of a second-order transition",
  secs:["sec:transitions","sec:landau","sec:goldstone"],
  intro:`$F(\\eta)-F_0=\\frac{a\\tau}2\\eta^2+\\frac b4\\eta^4$ (12.7), with $\\tau=(T-T_c)/T_c$ and $a=b=1$. Left: the free energy and its minima. Right: the equilibrium order parameter, entropy and specific heat as functions of $T$, with the current temperature marked.`,
  notice:[`Above $T_c$ there is one minimum at $\\eta=0$. Below, $\\eta=0$ becomes a maximum and two minima appear at $\\pm\\eta_{eq}\\propto\\sqrt{T_c-T}$: the system must choose one (spontaneous symmetry breaking).`,
          `$S$ is continuous at $T_c$ with a kink; $C$ jumps by $\\Delta C=a^2/2bT_c$: the signature of a second-order transition (no latent heat).`],
  mount(box){
    let tau=-0.5, side=1; const ctl=h("div","ctl");
    const st=canvas(box,0.5,draw,1.45); box.appendChild(ctl);
    slider(ctl,{label:"τ = (T − T<sub>c</sub>)/T<sub>c</sub>",min:-1,max:0.6,step:0.005,value:tau},v=>{tau=v; st.redraw();});
    const row=h("div","row"); ctl.appendChild(row); button(row,"Choose the other minimum",()=>{ side=-side; st.redraw(); });
    const out=readout(ctl);
    function draw(){ const {ctx,w,tall}=st; const W1=tall?w:w*0.5, H=tall?st.h*0.46:st.h, y1=tall?H:0;
      const F=e=>tau*e*e/2+Math.pow(e,4)/4; const eq=tau<0?Math.sqrt(-tau):0;
      const A=Ax(ctx,{x:40,y:16,w:W1-56,h:H-48},[-1.4,1.4],[-0.3,0.45]);
      A.frame("η","F − F₀",{yAxisAt:0,xAxisAt:0,xt:[[-1,"−1"],[1,"1"]],yt:[]});
      A.clip(()=>A.fn(F,C.blue,2.6));
      A.dot(side*eq,F(eq)+0.015,C.red,8);
      if(eq>0){ A.vline(eq,"#c9c2b4"); A.vline(-eq,"#c9c2b4"); }
      // right: three small plots vs T/Tc
      const T=1+tau, x0=tall?30:W1+30, ww=w-x0-16, hh=((tall?st.h-H:H)-60)/3;
      const plots=[["ηeq",t=>t<1?Math.sqrt(1-t):0,[0,1.5],C.purple],["S − S₀",t=>t<1?(t-1)/2:0,[-0.9,0.2],C.green],["C",t=>t<1?t/2:0,[-0.05,0.7],C.orange]];
      plots.forEach(([lab,f,yr,col],i)=>{ const B=Ax(ctx,{x:x0,y:y1+14+i*(hh+14),w:ww,h:hh},[0,1.6],yr);
        B.frame(i===2?"T / Tc":"",lab,{xAxisAt:yr[0]<0&&yr[1]>0?0:yr[0],xt:i===2?[[1,"1"]]:[],yt:[]});
        B.fn(f,col,2.4,null,0,0.9999); B.fn(f,col,2.4,null,1.0001,1.6); B.vline(1,"#c9c2b4"); B.vline(T,C.red); });
      out.innerHTML = tau<0? `T &lt; T<sub>c</sub>: two minima at η = ±${fmt(eq,3)} = ±√(−aτ/b); F<sub>eq</sub> − F₀ = ${fmt(-tau*tau/4,3)} = −a²τ²/4b` : `T ≥ T<sub>c</sub>: single minimum at η = 0 (disordered phase)`;
    }
  }});

// ---------------- public API ----------------
const byId = Object.fromEntries(SIMS.map(s=>[s.id,s]));
function mount(id, el, renderMath){
  const s=byId[id]; if(!s){ el.textContent="Unknown simulation"; return; }
  el.innerHTML=""; el.classList.add("sim");
  const tall=window.innerWidth<560&&["stats","lattice2d","tb","landau"].includes(s.id); // panels one above the other
  const say=t=>tall?t.replace(/\bLeft\b/g,"Top").replace(/\bRight\b/g,"Bottom").replace(/\(left\)/g,"(top)").replace(/\(right\)/g,"(bottom)"):t;
  el.appendChild(h("p","sim-intro",say(s.intro)));
  const stage=h("div","sim-stage"); el.appendChild(stage);
  s.mount(stage);
  const nb=h("div","sim-notice"); nb.innerHTML="<h4>What to notice</h4><ul>"+s.notice.map(x=>"<li>"+say(x)+"</li>").join("")+"</ul>"; el.appendChild(nb);
  renderMath&&renderMath(el.querySelector(".sim-intro")); renderMath&&renderMath(nb);
  el.querySelectorAll(".sl-l").forEach(x=>{});
}
function forSections(labels){ const set=new Set(labels||[]); return SIMS.filter(s=>s.secs.some(l=>set.has(l))); }
window.SSP_LAB = {sims:SIMS, byId, mount, forSections};
})();
