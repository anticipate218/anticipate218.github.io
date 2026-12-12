/* Page edges follow the scroll position. The document keeps its native scroll and anchors. */
(() => {
  const root = document.documentElement;
  const pages = Array.from(document.querySelectorAll('.content > section'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const number = n => String(n).padStart(2,'0');
  const controls = pages.map((page,i) => {
    const folio = document.createElement('span');
    folio.className = 'folio';
    folio.setAttribute('aria-hidden','true');
    folio.textContent=number(i+1);
    page.querySelector('h2').prepend(folio);
    const ink = document.createElement('canvas');
    ink.className='turn-edge';
    ink.setAttribute('aria-hidden','true');
    const seam = document.createElement('div');
    seam.className='seam';
    seam.appendChild(ink);
    page.prepend(seam);
    const corner = document.createElement('a');
    corner.className='corner';
    corner.href='#'+(pages[i+1]?.id || 'top');
    page.appendChild(corner);
    return {page,ink,corner,folio};
  });
  let frame=0, stationary, paper, shade, text, trace;
  function configure() {
    const style=getComputedStyle(root);
    paper=style.getPropertyValue('--bg').trim();
    shade=style.getPropertyValue('--paper-edge').trim();
    text=style.getPropertyValue('--muted').trim();
    trace=style.getPropertyValue('--line').trim();
    const t=window.I18N[root.dataset.lang || 'zh'];
    const chapters = document.getElementById('opening-index');
    chapters.replaceChildren();
    controls.forEach(({page,corner,folio,ink},i)=>{
      const item = document.createElement('li');
      const index = document.createElement('i');
      index.textContent=number(i+1);
      item.append(index,page.querySelector('h2').textContent.replace(/^\d+/,''));
      chapters.appendChild(item);
      ink.hidden=true;
      const target=pages[i+1];
      const name=target ? t['pages.next']+' · '+target.querySelector('h2').textContent.replace(/^\d+/,'') : t['footer.top'];
      corner.setAttribute('aria-label',name);
      corner.title=name;
      if(!folio.isConnected) page.querySelector('h2').prepend(folio);
    });
  }
  function paint(canvas, amount, n) {
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if(!w || !h) return;
    const scale=Math.min(devicePixelRatio || 1,1.6);
    if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){
      canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
    }
    const c=canvas.getContext('2d');
    c.setTransform(scale,0,0,scale,0,0);
    c.clearRect(0,0,w,h);
    const strength=Math.sin(Math.PI*amount);
    const y=h*(.23+.48*amount), lift=h*.29*strength, depth=h*.37*strength;
    const a=y-lift*.2, b=y-lift, e=y+depth*.55;
    c.save();
    c.globalAlpha=Math.min(1,strength*2);
    c.beginPath();
    c.moveTo(0,a);
    c.bezierCurveTo(w*.31,y,w*.66,b-lift*.23,w,b);
    c.lineTo(w,e);
    c.bezierCurveTo(w*.67,e+depth*.41,w*.33,y+depth*.28,0,a);
    c.closePath();
    const tint=c.createLinearGradient(w*.64,b,w*.65,e+depth*.25);
    tint.addColorStop(0,shade);
    tint.addColorStop(.28,paper);
    tint.addColorStop(.48,paper);
    tint.addColorStop(.92,shade);
    tint.addColorStop(1,trace);
    c.shadowColor='rgba(2,8,21,.29)';c.shadowOffsetY=7*strength;c.shadowBlur=14*strength;
    c.fillStyle=tint;c.fill();c.shadowColor='transparent';c.strokeStyle=trace;c.lineWidth=.65;c.stroke();
    if(strength>.68) {
      c.fillStyle=text;c.font='italic 13px Georgia';
      c.textAlign='right';c.globalAlpha=(strength-.68)*2;
      c.fillText(number(n),w-26,y+3);
    }
    c.restore();
  }
  function update() {
    frame=0;
    const off=reduce.matches||root.dataset.motion==='off';
    const distance=Math.min(innerHeight*.54,520);
    controls.forEach(({page,ink},i)=>{
      const y=page.getBoundingClientRect().top;
      const progress=(innerHeight*.98-y)/distance;
      if(off || progress<=0 || progress>=1) {
        ink.hidden=true;
        page.style.removeProperty('--lift');
        return;
      }
      page.style.setProperty('--lift',(Math.sin(progress*Math.PI)*-5).toFixed(2)+'deg');
      ink.hidden=false;
      ink.style.opacity='1';
      paint(ink,progress,i+1);
    });
  }
  function shift(){
    if(!frame)frame=requestAnimationFrame(update);
    clearTimeout(stationary);
    stationary=setTimeout(()=>{
      controls.forEach(({ink,page})=>{
        ink.style.opacity='0';
        page.style.removeProperty('--lift');
      });
    },155);
  }
  configure();
  window.addEventListener('scroll',shift,{passive:true});
  window.addEventListener('resize',configure);
  reduce.addEventListener('change',configure);
  new MutationObserver(configure).observe(root,{attributes:true,attributeFilter:['data-lang','data-theme','data-motion']});
})();
