/* Orthographic Earth. Longitudes increase eastwards. No network or rendering library needed. */
(() => {
  'use strict';
  const root = document.documentElement;
  const el = id => document.getElementById(id);
  const intro = el('opening'), shot = el('flight'), globe = el('globe');
  const signature = intro.querySelector('.signature'), skip = el('skip-opening');
  const replay = el('replay'), pause = el('globe-switch');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const TAU = Math.PI * 2, rad = Math.PI / 180;
  const {cos, sin, min, max} = Math;
  const clamp = n => max(0,min(1,n));
  const ease = n => 1 - (1-clamp(n))**3;
  const smooth = n => (n=clamp(n), n*n*(3-2*n));
  const lerp = (a,b,f) => a+(b-a)*f;
  const lands = [], stars = [];
  const pitch = 23*rad, cp = cos(pitch), sp = sin(pitch);
  (window.LAND_ROWS || []).forEach((row, i) => {
    const lat = (i-85)*rad, n = Math.round(360*cos(lat));
    for (let j=0; j<n; j++) {
      if (!(parseInt(row[j>>2],16) & (8 >> (j%4)))) continue;
      const lon = TAU*((j+.5)/n-.5);
      lands.push([sin(lon)*cos(lat),sin(lat),cos(lon)*cos(lat),Math.random()]);
    }
  });
  for(let i=0;i<780;i++) stars.push([Math.random()*TAU,Math.random(),Math.random()]);

  function fit(canvas) {
    const {width:w,height:h} = canvas.getBoundingClientRect();
    const pixel = min(2,window.devicePixelRatio || 1,2100/max(w,h,1));
    canvas.width=Math.round(w*pixel);
    canvas.height=Math.round(h*pixel);
    const ctx=canvas.getContext('2d');
    ctx.setTransform(pixel,0,0,pixel,0,0);
    return {ctx,w,h};
  }
  function circle(c,x,y,r,paint) {
    c.beginPath(); c.arc(x,y,r,0,TAU);
    if (paint) {c.fillStyle=paint; c.fill();}
    else c.stroke();
  }
  function halo(c,x,y,size,color) {
    const g=c.createRadialGradient(x,y,0,x,y,size);
    g.addColorStop(0,color); g.addColorStop(.38,color+'77'); g.addColorStop(1,color+'00');
    circle(c,x,y,size,g);
  }
  const orbits = [
    [-.34,1.55,.39,1.15,'#85eaff'],
    [.64,1.36,.49,4.93,'#ffd990'],
    [-.92,1.39,.63,2.9,'#94b8ff']
  ];
  function rings(c,r,t,near,progress) {
    orbits.forEach(([inclination,a,b,phase,ink],i)=>{
      const start=near?0:Math.PI;
      const end=start+Math.PI*ease(progress-i*.085);
      if (end<=start) return;
      c.save(); c.rotate(inclination);
      c.lineWidth=near?1.1:.75;
      c.strokeStyle=ink+(near?'95':'5e');
      if (i===2) c.setLineDash([2,5]);
      c.beginPath(); c.ellipse(0,0,a*r,b*r,0,start,end); c.stroke();
      c.setLineDash([]);
      const f = (phase+t*(i===1?-.34:.29)+TAU*5-(1-ease(progress))*3)%TAU;
      if(f<end && f>=start) {
        const x=a*r*cos(f), y=b*r*sin(f);
        const tail=f+(i===1?.63:-.63);
        const glow=c.createLinearGradient(x,y,a*r*cos(tail),b*r*sin(tail));
        glow.addColorStop(0,ink);glow.addColorStop(1,ink+'00');
        c.lineWidth=2.2; c.strokeStyle=glow;
        c.beginPath();c.ellipse(0,0,a*r,b*r,0,tail,f,i===1);c.stroke();
        halo(c,x,y,10,ink); circle(c,x,y,2.5,'#fff');
      }
      c.restore();
    });
  }
  function earth(c, x,y,r, t, formation=1) {
    if(r<1) return;
    const spin=(103 + 25*sin(t*.085) - 82*(1-formation))*rad;
    const co=cos(spin), si=sin(spin);
    const k = max(.9,r/159), cyan = themeInk;
    c.save(); c.translate(x,y);
    const glow=c.createRadialGradient(0,0,r*.89,0,0,r*1.32);
    glow.addColorStop(0,'#208fffaa'); glow.addColorStop(.34,'#339fff4a'); glow.addColorStop(1,'#339fff00');
    circle(c,0,0,r*1.32,glow);
    rings(c,r,t,false,formation*1.3);
    const ocean=c.createRadialGradient(-.33*r,-.45*r,0,0,0,r);
    ocean.addColorStop(0,'#215e9c'); ocean.addColorStop(.55,'#0d365e');
    ocean.addColorStop(.91,'#061a3e'); ocean.addColorStop(.986,'#14457a'); ocean.addColorStop(1,'#72ceff');
    circle(c,0,0,r,ocean);
    c.strokeStyle='#76caff3d'; c.lineWidth=.65;
    c.beginPath();
    for(let j=-75;j<=75;j+=15) {
      const lat=j*rad, v=cos(lat), h=sin(lat);
      for(let a=-180;a<=180;a+=3) {
        const z=v*cos(a*rad);
        if(z*cp+h*sp < 0) continue;
        const px=r*v*sin(a*rad), py=r*(z*sp-h*cp);
        if(a===-180||v*cos((a-3)*rad)*cp+h*sp<0)c.moveTo(px,py); else c.lineTo(px,py);
      }
    }
    for(let j=-180;j<180;j+=15) {
      const lon=j*rad-spin;
      let drawing=false;
      for(let l=-90;l<=90;l+=3) {
        const v=cos(l*rad),h=sin(l*rad),z=v*cos(lon);
        if(z*cp+h*sp<0){ drawing=false; continue; }
        const px=r*v*sin(lon),py=r*(z*sp-h*cp);
        if(drawing)c.lineTo(px,py); else c.moveTo(px,py);
        drawing=true;
      }
    }
    c.stroke();
    c.fillStyle=cyan;
    for(let i=0;i<lands.length;i++) {
      const [ax,ay,az,noise]=lands[i], zz=ax*si+az*co;
      const depth=zz*cp+ay*sp;
      if(depth<.01) continue;
      const drift=(1-formation)*(1-formation);
      const size=k*(.7+depth*.94)*(.85+noise*.36);
      const d=r*(1+drift*(.5+noise*4));
      const u=(ax*co-az*si)*d, v=(zz*sp-ay*cp)*d;
      c.globalAlpha=.35+.32*depth+.32*noise;
      c.fillRect(u-size*.5,v-size*.5,size,size);
    }
    c.globalAlpha=1;
    const shade=c.createLinearGradient(-r*.5,-r*.4,r*.87,r*.6);
    shade.addColorStop(0,'#06102200'); shade.addColorStop(1,'#000b29cc');
    circle(c,0,0,r*.99,shade);
    c.strokeStyle=cyan+'c0'; c.lineWidth=1; circle(c,0,0,r);
    // Changsha, Central South University.
    const lat=28.17*rad, lon=112.93*rad-spin;
    const px=r*sin(lon)*cos(lat), py=r*(cos(lon)*cos(lat)*sp-sin(lat)*cp);
    const beat=((t*.7)%1+1)%1;
    c.globalAlpha=smooth(formation*3-1.8);
    halo(c,px,py,13*k,'#ffb634'); circle(c,px,py,2.7*k,'#fff6ba');
    c.strokeStyle='#ffe697'+Math.round((1-beat)*255).toString(16).padStart(2,'0');
    circle(c,px,py,(4+beat*14)*k); c.globalAlpha=1;
    rings(c,r,t,true,formation*1.3);
    c.restore();
  }
  function starfield(c,w,h,sec,p) {
    const extent=Math.hypot(w,h)*.69;
    c.save();c.translate(w*.5,h*.406);
    for(let i=0;i<stars.length;i++) {
      const [angle,dist,seed]=stars[i];
      const R=dist*extent*(1+.62*ease(p*1.6));
      const trail=R*(.001+(.04+seed*.2)*(1-smooth(p*1.75)));
      const a=cos(angle),b=sin(angle);
      c.globalAlpha=.25+.45*seed+.23*sin(sec*2+dist*50);
      c.strokeStyle=i%3?'#b5e3ff':'#649cff';
      c.lineWidth=.5+seed*1.15;
      c.beginPath(); c.moveTo(a*(R-trail),b*(R-trail)); c.lineTo(a*R,b*R); c.stroke();
    }
    c.restore();
  }
  let themeInk, stage, sky, target, inView=true, paused=false, t=0, prev=0, start=0, raf=0, safety;
  function motion() { return !reduce.matches && root.dataset.motion!=='off'; }
  function measure() {
    themeInk=getComputedStyle(root).getPropertyValue('--orbit').trim();
    stage=fit(globe);
    if(!intro.hidden) {
      sky=fit(shot);
      target=globe.getBoundingClientRect();
    }
    paintHome();
  }
  function radius() { return min(stage.w*.305,stage.h*.352); }
  function paintHome() {
    const {ctx,w,h}=stage;
    ctx.clearRect(0,0,w,h);
    earth(ctx,w/2,h*.49,radius(),t);
  }
  function updateControls() {
    pause.hidden=replay.hidden=!motion();
    const key=paused?'globe.play':'globe.pause';
    pause.dataset.i18nAttr='aria-label:'+key+';title:'+key;
    pause.title=window.I18N[root.dataset.lang||'zh'][key];
    pause.setAttribute('aria-label',pause.title);
    pause.querySelector('path').setAttribute('d',paused?'M5 3L17 10L5 17Z':'M5 4h3v12H5zm7 0h3v12h-3z');
  }
  function schedule() {
    cancelAnimationFrame(raf);
    if(!document.hidden && (!intro.hidden || (inView && motion() && !paused))) raf=requestAnimationFrame(tick);
  }
  function arrive() {
    clearTimeout(safety);
    const restore=document.activeElement===skip;
    intro.hidden=true;
    shot.width=shot.height=1;
    root.classList.add('has-arrived');
    globe.style.visibility='';
    paintHome();
    if(restore && !replay.hidden) replay.focus({preventScroll:true});
    schedule();
  }
  function play() {
    if(!motion()) return;
    clearTimeout(window.openingFallback);
    root.classList.remove('has-arrived');
    intro.hidden=false; intro.style.opacity='1';
    signature.style.opacity='0'; globe.style.visibility='hidden';
    start=prev=performance.now();
    clearTimeout(safety);
    safety=setTimeout(arrive,3100);
    measure(); schedule();
  }
  function tick(now) {
    if(intro.hidden) {
      if(now-prev>40) {
        t+=min(.12,(now-prev)/1000);
        prev=now;
        paintHome();
      }
    } else {
      const sec=max(0,(now-start)/1000), p=sec/2.16;
      if(p>=1) { arrive(); return; }
      const {ctx:c,w,h}=sky;
      c.clearRect(0,0,w,h);
      starfield(c,w,h,sec,p);
      const move=smooth((p-.687)/.313), formation=ease((p-.035)/.55);
      const cx=lerp(w/2,target.left+stage.w/2,move);
      const cy=lerp(h*.406,target.top+stage.h*.49,move);
      const r=lerp(min(w*.294,h*.22)*(.22+.78*ease(p/.46)),radius(),move);
      earth(c,cx,cy,r,t-(1-move)*(.68-sec*.32),formation);
      if(p<.34) {
        const burst=1-smooth(p/.34);
        c.save();c.globalCompositeOperation='lighter'; c.globalAlpha=burst;
        halo(c,cx,cy,min(w*.48,h*.43),'#69bdff');
        c.translate(cx,cy);c.scale(1,.018);halo(c,0,0,w*.61,'#d8ffff');
        c.restore();
      }
      const title=ease((p-.175)/.235);
      signature.style.transform='translateY('+((1-title)*20-move*18)+'px) scale('+(.96+.04*title)+')';
      signature.style.opacity=title*(1-smooth((p-.62)/.15));
      intro.style.opacity=1-smooth((p-.8)/.2);
      globe.style.visibility=p>.895?'':'hidden';
    }
    schedule();
  }

  skip.addEventListener('click',arrive);
  replay.addEventListener('click',()=>{play(); if(!intro.hidden) skip.focus({preventScroll:true});});
  pause.addEventListener('click',()=>{paused=!paused;updateControls();schedule();});
  document.addEventListener('keydown',e=>{
    if(intro.hidden) return;
    if(e.key==='Escape'||e.key==='Tab'||e.key==='PageDown') arrive();
  });
  for(const ev of ['wheel','touchmove','hashchange','scroll']) {
    window.addEventListener(ev,()=>{if(!intro.hidden)arrive();},{passive:true});
  }
  document.addEventListener('visibilitychange',schedule);
  const refresh=()=>{
    updateControls();
    if(!intro.hidden && !motion()) arrive();
    measure(); schedule();
  };
  if('IntersectionObserver' in window) new IntersectionObserver(entries=>{
    inView=entries[0].isIntersecting; schedule();
  }).observe(globe);
  new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['data-theme','data-motion','data-lang']});
  if('ResizeObserver' in window) new ResizeObserver(measure).observe(globe);
  window.addEventListener('resize',measure);
  reduce.addEventListener('change',refresh);
  updateControls();
  if(!intro.hidden && motion()) play();
  else { intro.hidden=true; measure(); schedule(); }
})();
