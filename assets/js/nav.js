/*
 * 顶栏导航 / Top navigation
 * 滚动高亮、金色书签（弹簧位移 + 单摆摆动）、书眉翻页、阅读进度刻度、标志卫星随滚动绕行，
 * 以及小屏幕的翻页目录。页面保留原生滚动和锚点。
 * Scroll spy, a ribbon bookmark (spring travel + pendulum sway), a flipping running head,
 * reading-progress ticks, a logo satellite that orbits with the scroll position and the
 * contents page for small screens. Native scrolling and anchors stay in charge.
 */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const bar = $('#topbar');
  const nav = $('#site-nav');
  if (!bar || !nav) return;

  const links = $$('a', nav);
  const keys = links.map(a => a.querySelector('[data-i18n]').dataset.i18n);
  const sections = links.map(a => document.getElementById(a.hash.slice(1)));
  const rule = $('.bookmark__rule', bar);
  const ribbon = $('.bookmark__ribbon', bar);
  const head = $('#running-head');
  const fill = $('.spine__fill', bar);
  const comet = $('.spine__comet', bar);
  const ticksHost = $('#spine-ticks');
  const sat = $('.brand__sat', bar);
  const brand = $('.brand', bar);
  const toggle = $('#nav-toggle');
  const toc = $('#toc');
  const tocDialog = $('.toc__page', toc);
  const tocList = $('#toc-list');
  const closeButton = $('#toc-close');
  const background = [bar, $('#main'), $('.footer'), $('.skip-link')].filter(Boolean);

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 1030px)');
  const motionOK = () => !reduce.matches && root.dataset.motion !== 'off';
  const lang = () => (root.dataset.lang === 'en' ? 'en' : 'zh');
  const words = l => (window.I18N && window.I18N[l]) || {};
  const pad = n => String(n).padStart(2, '0');
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const LINE = 132; // 章节顶部越过这条线即成为当前章节 / a chapter becomes current once its top passes this line

  links.forEach((a, i) => a.style.setProperty('--i', i));

  /* ---------- 书签：横线用临界阻尼弹簧，丝带按受驱单摆摆动 ----------
   * The rule glides on a critically damped spring, so it never overshoots. The ribbon hangs
   * from it as a damped pendulum driven by the rule's horizontal acceleration. */
  const SPRING = 135;
  const DAMP = 2 * Math.sqrt(SPRING);
  const SWING = 64;      // 固有频率约 1.27 Hz / natural frequency
  const DRAG = 6.6;      // 约 1.1 秒内停稳 / settles in about 1.1 s
  const COUPLE = 0.003;  // 移动一格约摆 3°，跨越全程约 20° / ~3° for one step, ~20° across the bar
  const LIMIT = 0.42;
  const body = { x: 0, v: 0, w: 0, vw: 0, tx: 0, tw: 0, th: 0, om: 0, placed: false };
  let raf = 0;
  let last = 0;

  function paintBookmark() {
    rule.style.transform = 'translateX(' + (body.x - body.w / 2).toFixed(2) + 'px) scaleX(' + (body.w / 100).toFixed(4) + ')';
    ribbon.style.transform = 'translateX(' + body.x.toFixed(2) + 'px) rotate(' + body.th.toFixed(4) + 'rad)';
  }

  function step(now) {
    const dt = clamp((now - last) / 1000, 0, 0.032);
    last = now;
    const n = 4;
    const h = dt / n;
    for (let k = 0; k < n; k++) {
      const ax = SPRING * (body.tx - body.x) - DAMP * body.v;
      body.v += ax * h;
      body.x += body.v * h;
      const aw = SPRING * (body.tw - body.w) - DAMP * body.vw;
      body.vw += aw * h;
      body.w += body.vw * h;
      const alpha = -SWING * Math.sin(body.th) - DRAG * body.om + COUPLE * ax * Math.cos(body.th);
      body.om += alpha * h;
      body.th = clamp(body.th + body.om * h, -LIMIT, LIMIT);
    }
    const resting = Math.abs(body.tx - body.x) < 0.15 && Math.abs(body.v) < 2 &&
      Math.abs(body.tw - body.w) < 0.15 && Math.abs(body.vw) < 2 &&
      Math.abs(body.th) < 0.003 && Math.abs(body.om) < 0.02;
    if (resting) {
      Object.assign(body, { x: body.tx, w: body.tw, v: 0, vw: 0, th: 0, om: 0 });
      paintBookmark();
      raf = 0;
      return;
    }
    paintBookmark();
    raf = requestAnimationFrame(step);
  }

  function animate() {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(step);
  }

  function settle() {
    cancelAnimationFrame(raf);
    raf = 0;
    Object.assign(body, { x: body.tx, w: body.tw, v: 0, vw: 0, th: 0, om: 0, placed: true });
    paintBookmark();
  }

  /* instant: 布局变化时直接就位 / jump straight to the target after layout changes */
  function place(instant) {
    const link = links[current];
    if (!link || compact.matches) return;
    const label = link.querySelector('span').getBoundingClientRect();
    if (!label.width) return;
    const frame = bar.getBoundingClientRect();
    const tx = label.left - frame.left + label.width / 2;
    const tw = label.width + 14;
    if (body.placed && Math.abs(tx - body.tx) < 0.5 && Math.abs(tw - body.tw) < 0.5) return;
    body.tx = tx;
    body.tw = tw;
    if (instant || !body.placed || !motionOK()) settle();
    else animate();
  }

  function sway(kick) {
    if (!motionOK() || compact.matches || !body.placed) return;
    body.om += kick;
    animate();
  }

  /* ---------- 书眉 / running head ---------- */
  let headKey = '';
  function writeHead() {
    if (!head) return;
    const l = lang();
    const w = words(l);
    const key = l + current;
    if (key === headKey) return;
    const first = !headKey;
    headKey = key;
    const page = document.createElement('span');
    page.className = 'rh';
    if (current === 0) {
      page.textContent = w['nav.home'] || '';
    } else {
      const num = document.createElement('i');
      num.textContent = pad(current);
      page.append(num, document.createTextNode(w[keys[current]] || ''));
    }
    const old = $$('.rh', head);
    head.append(page);
    if (first || !motionOK() || !page.animate) {
      old.forEach(o => o.remove());
      return;
    }
    old.forEach(o => {
      o.classList.add('is-leaving');
      const out = o.animate([{ transform: 'none', opacity: 1 }, { transform: 'rotateX(84deg)', opacity: 0 }],
        { duration: 260, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' });
      out.onfinish = () => o.remove();
    });
    page.animate([{ transform: 'rotateX(-84deg)', opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 420, delay: 60, easing: 'cubic-bezier(.2,0,0,1)', fill: 'backwards' });
  }

  /* ---------- 当前章节 / current chapter ---------- */
  let current = 0;
  let ready = false;
  function mark(a, on) {
    a.classList.toggle('is-current', on);
    if (on) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
  function setCurrent(idx) {
    if (idx === current && ready) return;
    current = idx;
    ready = true;
    links.forEach((a, i) => mark(a, i === idx));
    $$('a', tocList).forEach((a, i) => mark(a, i === idx));
    place(false);
    writeHead();
  }

  /* 点击后在滚动结束前保持目标章节，避免书签逐格跳动 / hold the clicked chapter until the smooth scroll ends */
  let held = -1;
  let holdTimer = 0;
  function release() {
    held = -1;
    clearTimeout(holdTimer);
    removeEventListener('scrollend', release);
    queue();
  }
  function hold(idx) {
    if (idx < 0) return;
    removeEventListener('scrollend', release);
    clearTimeout(holdTimer);
    held = idx;
    setCurrent(idx);
    if ('onscrollend' in window) addEventListener('scrollend', release, { once: true });
    holdTimer = setTimeout(release, 1500);
  }

  /* ---------- 阅读进度、章节刻度与卫星 / progress, ticks and the satellite ---------- */
  let marks = [];
  let ticks = [];
  function measureMarks() {
    const max = Math.max(1, root.scrollHeight - innerHeight);
    const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    marks = sections.slice(1).map(s => clamp((s.getBoundingClientRect().top + scrollY - offset) / max, 0, 1));
    ticksHost.replaceChildren(...marks.map(m => {
      const t = document.createElement('i');
      t.style.left = (m * 100).toFixed(3) + '%';
      return t;
    }));
    ticks = Array.from(ticksHost.children);
  }

  const SAT0 = Math.atan2(-0.6, 19 / 24); // 标志中卫星的初始位置 / where the logo draws the satellite
  function orbit(p) {
    if (!sat) return;
    const a = SAT0 + (motionOK() ? p * Math.PI * 2 : 0);
    const x = 24 + 24 * Math.cos(a);
    const y = 24 + 5 * Math.sin(a);
    sat.setAttribute('cx', x.toFixed(2));
    sat.setAttribute('cy', y.toFixed(2));
    /* 轨道后半圈经过行星背面时隐去 / hide the satellite while it passes behind the planet */
    sat.style.opacity = Math.sin(a) < 0 ? clamp((Math.abs(x - 24) - 12.5) / 3.5, 0, 1).toFixed(2) : '1';
  }

  let queued = false;
  function read() {
    queued = false;
    const y = scrollY;
    const max = Math.max(1, root.scrollHeight - innerHeight);
    const p = clamp(y / max, 0, 1);
    bar.classList.toggle('is-condensed', y > 4 || tocOpen);
    fill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    comet.style.transform = 'translateX(' + (p * 100).toFixed(3) + '%)';
    comet.style.opacity = p > 0.002 ? '1' : '0';
    ticks.forEach((t, i) => t.classList.toggle('is-passed', p + 1e-4 >= marks[i]));
    orbit(p);
    let idx = 0;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= LINE) idx = i; });
    if (y > 4 && y + innerHeight >= root.scrollHeight - 2) idx = sections.length - 1;
    setCurrent(held >= 0 ? held : idx);
  }
  function queue() {
    if (!queued) { queued = true; requestAnimationFrame(read); }
  }

  /* ---------- 目录页 / contents page ---------- */
  let tocOpen = false;
  let closeTimer = 0;

  function buildToc() {
    const l = lang();
    const w = words(l);
    const o = words(l === 'en' ? 'zh' : 'en');
    tocList.replaceChildren(...links.map((a, i) => {
      const li = document.createElement('li');
      li.style.setProperty('--i', i);
      const link = document.createElement('a');
      link.href = a.hash;
      const num = document.createElement('i');
      num.setAttribute('aria-hidden', 'true');
      num.textContent = pad(i);
      const label = document.createElement('span');
      label.className = 'toc__label';
      label.textContent = w[keys[i]] || '';
      const dots = document.createElement('b');
      dots.className = 'toc__dots';
      dots.setAttribute('aria-hidden', 'true');
      const alt = document.createElement('small');
      alt.className = 'toc__alt';
      alt.setAttribute('aria-hidden', 'true');
      alt.lang = l === 'en' ? 'zh-CN' : 'en';
      alt.textContent = o[keys[i]] || '';
      link.append(num, label, dots, alt);
      mark(link, i === current);
      li.append(link);
      return li;
    }));
  }

  function labelToggle() {
    const text = words(lang())[tocOpen ? 'nav.close' : 'nav.menu'] || '';
    toggle.setAttribute('aria-label', text);
    toggle.title = text;
  }

  function openToc() {
    if (tocOpen || !compact.matches) return;
    tocOpen = true;
    clearTimeout(closeTimer);
    buildToc();
    toc.hidden = false;
    toc.classList.remove('is-closing');
    void toc.offsetWidth; // 重新开始动画 / restart the animation
    toc.classList.add('is-open');
    root.classList.add('toc-open');
    toggle.setAttribute('aria-expanded', 'true');
    labelToggle();
    background.forEach(el => { el.inert = true; });
    read();
    const target = tocList.querySelector('[aria-current]') || tocList.querySelector('a');
    if (target) target.focus({ preventScroll: true });
  }

  function closeToc(returnFocus, afterClose) {
    if (!tocOpen) return;
    tocOpen = false;
    toggle.setAttribute('aria-expanded', 'false');
    labelToggle();
    toc.classList.remove('is-open');
    const done = () => {
      toc.hidden = true;
      toc.classList.remove('is-closing');
      root.classList.remove('toc-open');
      background.forEach(el => { el.inert = false; });
      if (returnFocus) toggle.focus({ preventScroll: true });
      if (afterClose) afterClose();
      read();
    };
    clearTimeout(closeTimer);
    if (motionOK()) {
      toc.classList.add('is-closing');
      closeTimer = setTimeout(done, 400);
    } else {
      done();
    }
  }

  toggle.addEventListener('click', () => (tocOpen ? closeToc(false) : openToc()));
  closeButton.addEventListener('click', () => closeToc(true));
  toc.addEventListener('click', e => { if (e.target === toc) closeToc(true); });

  tocList.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    const idx = $$('a', tocList).indexOf(a);
    const target = sections[idx];
    if (!target) return;
    hold(idx);
    if (location.hash !== a.hash) history.pushState(null, '', a.hash);
    closeToc(false, () => {
      target.scrollIntoView({ behavior: motionOK() ? 'smooth' : 'auto', block: 'start' });
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  brand.addEventListener('click', () => { closeToc(false); hold(0); });
  nav.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a) hold(links.indexOf(a));
  });

  tocDialog.addEventListener('keydown', e => {
    if (e.key === 'Tab' && tocOpen) {
      const focusable = $$('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])', tocDialog)
        .filter(el => !el.hidden && el.getClientRects().length);
      if (!focusable.length) {
        e.preventDefault();
        tocDialog.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !tocDialog.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !tocDialog.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && tocOpen && !e.defaultPrevented) {
      e.preventDefault();
      closeToc(true);
    }
  });

  /* ---------- 布局与设置变化 / layout and preference changes ---------- */
  function relayout() {
    measureMarks();
    place(true);
    queue();
  }
  const onCompact = () => {
    if (!compact.matches) closeToc(false);
    relayout();
  };
  if (compact.addEventListener) compact.addEventListener('change', onCompact);
  else if (compact.addListener) compact.addListener(onCompact);
  if (reduce.addEventListener) reduce.addEventListener('change', relayout);

  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', relayout, { passive: true });
  addEventListener('load', relayout);
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => { measureMarks(); place(false); queue(); });
    ro.observe($('#main'));
    ro.observe(nav);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);

  new MutationObserver(records => {
    let langChanged = false;
    let motionChanged = false;
    let arrived = false;
    records.forEach(r => {
      if (r.attributeName === 'data-lang') langChanged = true;
      if (r.attributeName === 'data-motion') motionChanged = true;
      if (r.attributeName === 'class' && root.classList.contains('has-arrived') &&
        !String(r.oldValue || '').split(/\s+/).includes('has-arrived')) arrived = true;
    });
    if (langChanged) {
      labelToggle();
      writeHead();
      if (tocOpen) buildToc();
      requestAnimationFrame(() => { measureMarks(); place(false); });
    }
    if (motionChanged) {
      place(true);
      queue();
    }
    if (arrived) setTimeout(() => sway(1.8), 620);
  }).observe(root, { attributes: true, attributeFilter: ['data-lang', 'data-motion', 'class'], attributeOldValue: true });

  /* ---------- 初始化 / start ---------- */
  bar.classList.add('is-instant');
  labelToggle();
  measureMarks();
  read();
  place(true);
  requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.remove('is-instant')));
})();
