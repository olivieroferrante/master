/* Course artwork: small physics models drawn on a canvas.
   lattice  a phonon crossing a crystal with two atoms per cell
   mode     transverse modes of a laser beam, drawn as an engraving
   lambert  a Lambertian source: I(θ) = I₀ cos θ, so its polar plot is a circle that touches the source
   fringes  two coherent sources; orbits  wave packets on an orbit; both free for future courses */
(function(){
"use strict";
const PI=Math.PI, ss=(a,b,x)=>{ x=Math.max(0,Math.min(1,(x-a)/(b-a))); return x*x*(3-2*x); }, calm=matchMedia("(prefers-reduced-motion: reduce)");

const KINDS={
  lattice(c,w,h,t,p,m){
    const a=Math.max(46,Math.min(86,Math.sqrt(w*h)/8.2)), r1=a*.335, r2=a*.15;
    const k=2*PI/(a*7.5), om=1.05, nx=Math.ceil(w/a)+3, ny=Math.ceil(h/a)+3, A=a*.17;
    const env=(x,y)=>{ const L=w+h, s=((t*.075)%1.5-.25)*L, d=(x+y*.55-s)/(a*4.2); return .32+1.25*Math.exp(-d*d); };
    const at=(x,y)=>{ const g=env(x,y), ph=k*(x+y*.55)-om*t*2.1; let ux=A*g*Math.cos(ph), uy=A*g*.55*Math.cos(ph);
      if(m.on){ const dx=x-m.x, dy=y-m.y, d=Math.hypot(dx,dy)+1, f=a*.62*Math.exp(-d*d/(a*a*5)); ux+=dx/d*f; uy+=dy/d*f; } return [x+ux,y+uy]; };
    const F=y=>ss(m.top-a*.2,m.top+Math.min(h*.24,a*2.6),y);
    const ox=w-(nx-1.4)*a, oy=h-(ny-1.45)*a;
    // one unit cell, carried by its four atoms
    const ci=Math.max(1,Math.round((w*.66-ox)/a)), cj=Math.max(1,Math.round(((m.top*.35+m.bot*.65)-oy)/a-.5));
    const q=[[0,0],[1,0],[1,1],[0,1]].map(([i,j])=>at(ox+(ci+i)*a,oy+(cj+j)*a));
    c.fillStyle=p.third; c.beginPath(); q.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1])); c.closePath(); c.fill();
    c.fillStyle=p.second; c.beginPath();
    for(let j=0;j<ny;j++) for(let i=0;i<nx;i++){ const [x,y]=at(ox+i*a,oy+j*a); const z=r1*F(y); if(z<.6) continue; c.moveTo(x+z,y); c.arc(x,y,z,0,2*PI); } c.fill();
    c.fillStyle=p.on; c.beginPath();
    for(let j=0;j<ny;j++) for(let i=0;i<nx;i++){ const [x,y]=at(ox+(i+.5)*a,oy+(j+.5)*a); const z=r2*F(y); if(z<.6) continue; c.moveTo(x+z,y); c.arc(x,y,z,0,2*PI); } c.fill();
  },

  mode(c,w,h,t,p,m){
    const list=[[0,0],[1,0],[1,1],[2,1],[0,2],[2,2],[3,1]], T=6.5, n=Math.floor(t/T), f=(t/T)%1, s=f<.72?0:(1-Math.cos(PI*(f-.72)/.28))/2;
    const H=[()=>1,x=>2*x,x=>4*x*x-2,x=>8*x*x*x-12*x];
    const one=([a,b],x,y)=>{ const v=H[a](x)*H[b](y)*Math.exp(-(x*x+y*y)/2); return v*v; };
    const mx=k=>{ let M=0; for(let i=0;i<=60;i++){ const x=i/15, v=H[k](x)*Math.exp(-x*x/2); M=Math.max(M,v*v);} return M; };
    const A=list[n%list.length], B=list[(n+1)%list.length], ma=mx(A[0])*mx(A[1]), mb=mx(B[0])*mx(B[1]);
    const cx=w*.5+(m.on?(m.x-w/2)*.12:0), cy=(m.top+m.bot)/2+(m.on?(m.y-h/2)*.08:0), R=Math.min(w*.27,(m.bot-m.top)*.21), gap=Math.max(9,Math.min(15,R/11));
    const I=(x,y)=>{ const X=(x-cx)/R, Y=(y-cy)/R; return (1-s)*one(A,X,Y)/ma+s*one(B,X,Y)/mb; };
    const rows=Math.ceil(h/gap)+1, step=Math.max(5,w/110);
    for(let j=0;j<rows;j++){ const y=j*gap+gap/2, up=[],dn=[]; const F=ss(m.top,m.top+(m.bot-m.top)*.5,y); if(F<.02) continue;
      for(let x=-step;x<=w+step;x+=step){ const v=Math.sqrt(I(x,y)), th=(.8+.3*Math.sin(x*.012+j*.35-t*.9))*F+v*gap*.62; up.push([x,y-Math.max(.05,th)]); dn.push([x,y+Math.max(.05,th)]); }
      c.fillStyle=p.second; c.beginPath(); up.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1])); for(let i=dn.length-1;i>=0;i--) c.lineTo(dn[i][0],dn[i][1]); c.closePath(); c.fill(); }
    // the hot part of the beam in the third ink
    c.save(); c.globalCompositeOperation="source-atop"; const S=26, g=R*3.1;
    c.fillStyle=p.third; for(let y=cy-g;y<cy+g;y+=6) for(let x=cx-g;x<cx+g;x+=6){ const v=I(x+3,y+3); if(v>.5){ const z=Math.min(1,(v-.5)/.22)*6.4; c.fillRect(x+3-z/2,y+3-z/2,z,z); } } c.restore();
  },

  lambert(c,w,h,t,p,m){
    const sx=w*.5, sy=m.bot, L=Math.min((m.bot-m.top)*.95,w*1.12);
    let tilt=.2*Math.sin(t*.32); if(m.on) tilt=Math.max(-.9,Math.min(.9,Math.atan2(m.x-sx,sy-m.y)))*.7;
    // polar plot of I(θ) = I₀ cos θ: a circle that touches the source. Brighter source, larger circle
    const N=9, v=t*.16, base=Math.floor(v), f=v-base, ink=[p.third,p.second,p.ground,p.second], C=(q,col)=>{ const R=L/2*q; c.fillStyle=col; c.beginPath(); c.arc(sx+Math.sin(tilt)*R,sy-Math.cos(tilt)*R,R,0,2*PI); c.fill(); };
    for(let k=N;k>=0;k--){ const q=Math.min(1,(k+f)/N); if(q<=0) continue; C(q, ink[(((k-base)%4)+4)%4]); }
    // photons leave in every direction, more along the axis
    c.fillStyle=p.on; for(let i=0;i<15;i++){ const th=(-.5+(i+.5)/15)*PI*.86, r=L*Math.cos(th), a=tilt+th, u=(t*.2+((i*.618)%1))%1, d=u*r; if(d<L*.16) continue; c.beginPath(); c.arc(sx+Math.sin(a)*d,sy-Math.cos(a)*d,Math.max(2.6,L*.0125),0,2*PI); c.fill(); }
    c.fillStyle=p.on; c.beginPath(); c.arc(sx,sy,L*.1,0,2*PI); c.fill();
  },

  fringes(c,w,h,t,p,m){
    const d=w*.34, y0=m.bot-h*.06, x1=w/2-d/2, x2=w/2+d/2, g=Math.max(22,w*.06); c.lineWidth=g*.42;
    [[x1,p.second],[x2,p.on]].forEach(([x,col],q)=>{ c.strokeStyle=col; c.globalAlpha=q?.75:1; for(let i=0;i<30;i++){ const r=((i+(t*.35)%1))*g; if(r>(y0-m.top)) continue; c.beginPath(); c.arc(x,y0,r,0,2*PI); c.stroke(); } }); c.globalAlpha=1;
    c.fillStyle=p.third; [x1,x2].forEach(x=>{ c.beginPath(); c.arc(x,y0,g*.55,0,2*PI); c.fill(); });
  },

  orbits(c,w,h,t,p,m){
    const cx=w*.5, cy=(m.top+m.bot)/2, R=Math.min(w*.44,(m.bot-m.top)*.46); 
    for(let n=1;n<=3;n++){ const r=R*n/3, k=n*3+1; c.fillStyle=[p.second,p.on,p.second][n-1]; c.beginPath(); for(let i=0;i<=240;i++){ const a=i/240*2*PI, v=r+R*.07*Math.sin(k*a+t*(n%2?1:-1)*1.2); c.lineTo(cx+Math.cos(a)*(v+R*.05),cy+Math.sin(a)*(v+R*.05)); } for(let i=240;i>=0;i--){ const a=i/240*2*PI, v=r-R*.07*Math.sin(k*a+t*(n%2?1:-1)*1.2); c.lineTo(cx+Math.cos(a)*(v-R*.02),cy+Math.sin(a)*(v-R*.02)); } c.fill("evenodd"); }
    c.fillStyle=p.third; c.beginPath(); c.arc(cx,cy,R*.13,0,2*PI); c.fill();
  }
};

function mount(cv, kind, palette, opt){
  opt=opt||{}; const draw=KINDS[kind]||KINDS.fringes, c=cv.getContext("2d"), m={on:false,x:0,y:0,top:0,bot:0}, host=opt.host||cv.parentElement;
  let w=0,h=0,raf=0,seen=true,t0=performance.now(),off=opt.start!=null?opt.start:4,last=0,dead=false;
  const paint=now=>{ if(!w||!h) return; const r=Math.min(2,window.devicePixelRatio||1); c.setTransform(r,0,0,r,0,0); c.clearRect(0,0,w,h); const z=opt.zone?opt.zone(h):null; m.top=z?z[0]:0; m.bot=z?z[1]:h; draw(c,w,h,off+(now-t0)/1000,palette,m); };
  const size=()=>{ const b=cv.getBoundingClientRect(), W=Math.round(cv.clientWidth||b.width), H=Math.round(cv.clientHeight||b.height), r=Math.min(2,window.devicePixelRatio||1); if(!W||!H) return; if(W!==w||H!==h){ w=W; h=H; cv.width=W*r; cv.height=H*r; paint(calm.matches?t0:performance.now()); } };
  const loop=now=>{ raf=0; if(dead) return; if(!cv.isConnected){ stop(); return; } if(now-last>24){ last=now; paint(now); } go(); };
  const go=()=>{ if(!raf&&seen&&!document.hidden&&!calm.matches&&!dead) raf=requestAnimationFrame(loop); };
  const ro=new ResizeObserver(size); ro.observe(cv);
  const io=new IntersectionObserver(e=>{ seen=e[e.length-1].isIntersecting; go(); }); io.observe(cv);
  const vis=()=>go(); document.addEventListener("visibilitychange",vis);
  if(matchMedia("(hover:hover)").matches&&host){ host.addEventListener("pointermove",e=>{ const b=cv.getBoundingClientRect(); m.on=true; m.x=e.clientX-b.left; m.y=e.clientY-b.top; }); host.addEventListener("pointerleave",()=>{ m.on=false; }); }
  function stop(){ dead=true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange",vis); }
  size(); go(); return {stop, redraw:()=>paint(performance.now())};
}
window.ART={mount, kinds:Object.keys(KINDS)};
})();
