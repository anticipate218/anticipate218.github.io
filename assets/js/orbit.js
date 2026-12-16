/* Orthographic Earth. Longitudes increase eastwards. No network or rendering library needed.
 * Colours come from the theme (--orbit, --globe-*, --ring-*, --seal, --star-*) so the globe reads
 * like an engraved plate: ink oceans, parchment land, muted-gold graticule and a cinnabar marker. */
(() => {
  'use strict';
  const root = document.documentElement;
  const el = id => document.getElementById(id);
  const intro = el('opening'), shot = el('flight'), globe = el('globe');
  const volume = intro.querySelector(".volume"), skip = el('skip-opening');
  const replay = el('replay'), pause = el('globe-switch');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const TAU = Math.PI * 2, rad = Math.PI / 180;
  const {cos, sin, min, max} = Math;
  const clamp = n => max(0,min(1,n));
  const ease = n => 1 - (1-clamp(n))**3;
  const smooth = n => (n=clamp(n), n*n*(3-2*n));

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
  /* 降低星点密度与闪烁幅度，保留克制的星空动势 / fewer stars and gentler twinkle keep the reveal editorial */
  for(let i=0;i<360;i++) stars.push([Math.random()*TAU,Math.random(),Math.random()]);

  function fit(canvas) {
    const w=canvas.clientWidth, h=canvas.clientHeight;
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
    [-.34,1.55,.39,1.15,'#c9b67c'],
    [.64,1.36,.49,4.93,'#ece7da'],
    [-.92,1.39,.63,2.9,'#9fc0e3']
  ];
  const pal = {
    land:'#e8e1cc', hi:'#1c3557', mid:'#0c2340', lo:'#05142b', rim:'#c9b67c', glow:'#9db4d1', grid:'#b3a369',
    seal:'#b5473a', star1:'#ebe6da', star2:'#a9c0dc'
  };
  function readPalette() {
    const css=getComputedStyle(root);
    const hex=(name,fallback)=>{ const v=css.getPropertyValue(name).trim(); return /^#[0-9a-f]{6}$/i.test(v)?v:fallback; };
    Object.assign(pal,{
      land:hex('--orbit',pal.land), hi:hex('--globe-hi',pal.hi), mid:hex('--globe-mid',pal.mid), lo:hex('--globe-lo',pal.lo),
      rim:hex('--globe-rim',pal.rim), glow:hex('--globe-glow',pal.glow), grid:hex('--globe-grid',pal.grid),
      seal:hex('--seal',pal.seal), star1:hex('--star-1',pal.star1), star2:hex('--star-2',pal.star2)
    });
    ['--ring-1','--ring-2','--ring-3'].forEach((name,i)=>{ orbits[i][4]=hex(name,orbits[i][4]); });
  }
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
        halo(c,x,y,6,ink); circle(c,x,y,2.2,'#f4efe4');
      }
      c.restore();
    });
  }
  function earth(c, x,y,r, t, formation=1) {
    if(r<1) return;
    const spin=(103 + 25*sin(t*.085) - 82*(1-formation))*rad;
    const co=cos(spin), si=sin(spin);
    const k = max(.9,r/159);
    c.save(); c.translate(x,y);
    const glow=c.createRadialGradient(0,0,r*.89,0,0,r*1.32);
    glow.addColorStop(0,pal.glow+'3a'); glow.addColorStop(.34,pal.glow+'16'); glow.addColorStop(1,pal.glow+'00');
    circle(c,0,0,r*1.32,glow);
    rings(c,r,t,false,formation*1.3);
    const ocean=c.createRadialGradient(-.33*r,-.45*r,0,0,0,r);
    ocean.addColorStop(0,pal.hi); ocean.addColorStop(.55,pal.mid);
    ocean.addColorStop(.91,pal.lo); ocean.addColorStop(.986,pal.mid); ocean.addColorStop(1,pal.rim+'99');
    circle(c,0,0,r,ocean);
    c.strokeStyle=pal.grid+'30'; c.lineWidth=.6;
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
    c.fillStyle=pal.land;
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
    shade.addColorStop(0,pal.lo+'00'); shade.addColorStop(1,pal.lo+'cc');
    circle(c,0,0,r*.99,shade);
    c.strokeStyle=pal.rim+'8c'; c.lineWidth=1; circle(c,0,0,r);
    // Changsha, Central South University.
    const lat=28.17*rad, lon=112.93*rad-spin;
    const px=r*sin(lon)*cos(lat), py=r*(cos(lon)*cos(lat)*sp-sin(lat)*cp);
    const beat=((t*.7)%1+1)%1;
    c.globalAlpha=smooth(formation*3-1.8);
    halo(c,px,py,9*k,pal.seal); circle(c,px,py,2.5*k,'#f6eedc');
    c.strokeStyle=pal.seal+Math.round((1-beat)*200).toString(16).padStart(2,'0');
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
      const trail=R*(.001+(.012+seed*.055)*(1-smooth(p*1.75)));
      const a=cos(angle),b=sin(angle);
      c.globalAlpha=.16+.24*seed+.08*sin(sec*1.2+dist*24);
      c.strokeStyle=i%3?pal.star1:pal.star2;
      c.lineWidth=.45+seed*.55;
      c.beginPath(); c.moveTo(a*(R-trail),b*(R-trail)); c.lineTo(a*R,b*R); c.stroke();
    }
    c.restore();
  }
  let stage, sky, inView=true, paused=false, t=0, prev=0, start=0, raf=0, safety;
  function motion() { return !reduce.matches && root.dataset.motion!=='off'; }
  function measure() {
    readPalette();
    stage=fit(globe);
    if(!intro.hidden) {
      sky=fit(shot);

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
    volume.style.setProperty("--hinge","0deg");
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
      const sec=max(0,(now-start)/1000), p=sec/2.65;
      if(p>=1) { arrive(); return; }
      const {ctx:c,w,h}=sky;
      c.clearRect(0,0,w,h);
      starfield(c,w,h,sec,p);
      const fold = smooth((p-.43)/.39), reveal = smooth((p-.78)/.22);
      const cx=w/2, cy=h/2;
      const r=min(w*.30,h*.376)*(.24+.76*ease(p/.36));
      earth(c,cx,cy,r,t+sec*.4,ease(p/.36));
      if(p<.34) {
        const burst=1-smooth(p/.34);
        c.save();c.globalCompositeOperation='lighter'; c.globalAlpha=burst*.38;
        halo(c,cx,cy,min(w*.48,h*.43),pal.glow);
        c.globalAlpha=burst*.5;
        c.translate(cx,cy);c.scale(1,.018);halo(c,0,0,w*.61,pal.star1);
        c.restore();
      }
      volume.style.setProperty("--hinge", (-178*fold)+"deg");
      volume.style.setProperty("--turn", (-158*smooth((p-.55)/.37))+"deg");
      volume.style.setProperty("--flare", String(sin(fold*Math.PI)));
      const openedScale=min(1,innerWidth/(volume.offsetWidth*2.25));
      volume.style.transform="translateX("+(48*fold)+"%) scale("+(.79+.21*ease(p/.32)+fold*(openedScale-1)+reveal*.22)+") rotateX("+(12*(1-ease(p/.42)))+"deg) rotateZ("+(-5*(1-ease(p/.43)))+"deg)";
      intro.style.opacity=1-reveal;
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
