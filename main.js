/* SIN concept v2. Phone first: every effect runs on scroll/touch; mouse effects are a desktop bonus.
   Without GSAP or with reduced motion the page is a calm static layout (CSS default). */
(() => {
  const d = document, html = d.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  if (fine) html.classList.add('fine');

  /* ---------- open / closed, in Chișinău time ---------- */
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Chisinau', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  function status() {
    const p = fmt.formatToParts(new Date());
    const t = +p.find(x => x.type === 'hour').value * 60 + +p.find(x => x.type === 'minute').value;
    const open = t >= 480 && t < 1260;
    const L = { en: ['Open now · until 21:00', 'Closed now · opens at 08:00', 'Closed now · opens tomorrow at 08:00'],
                ru: ['Открыто · до 21:00', 'Закрыто · откроемся в 08:00', 'Закрыто · откроемся завтра в 08:00'],
                ro: ['Deschis · până la 21:00', 'Închis · deschidem la 08:00', 'Închis · deschidem mâine la 08:00'] }[window.SIN_LANG || 'en'];
    const txt = open ? L[0] : t < 480 ? L[1] : L[2];
    d.querySelectorAll('[data-status]').forEach(el => { el.textContent = txt; el.classList.toggle('open', open); });
  }
  status(); setInterval(status, 60000);
  const H = { en: ['Move the light over the rolls', 'Touch to move the light', 'Drag sideways or keep scrolling →', 'Swipe →'],
              ru: ['Поводите светом по булочкам', 'Коснитесь, чтобы подвинуть свет', 'Тяните вбок или листайте дальше →', 'Листайте вбок →'],
              ro: ['Plimbă lumina peste rulouri', 'Atinge ca să muți lumina', 'Trage în lateral sau derulează →', 'Glisează →'] }[window.SIN_LANG || 'en'];
  d.querySelectorAll('[data-hint]').forEach(h => h.textContent = fine ? H[0] : H[1]);
  d.querySelectorAll('[data-swipe]').forEach(h => h.textContent = fine ? H[2] : H[3]);
  const CUE = { en: 'Scroll', ru: 'Листайте', ro: 'Derulează' }[window.SIN_LANG || 'en'];
  d.querySelectorAll('[data-cue]').forEach(c => c.textContent = CUE);

  /* ---------- menu tabs (work without GSAP) ---------- */
  const tabs = [...d.querySelectorAll('.tabs [role=tab]')];
  const show = t => tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); d.getElementById(b.getAttribute('aria-controls')).hidden = !on; });
  tabs.forEach(b => b.addEventListener('click', () => show(b)));
  if (tabs.length) show(tabs[0]);

  /* ---------- videos: load and play only near the screen ---------- */
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) { v.src = v.dataset.src; } v.play().catch(() => {}); }
    else if (v.src) v.pause();
  }), { rootMargin: '200px 0px' });
  d.querySelectorAll('video[data-src]').forEach(v => { if (reduce) { v.removeAttribute('loop'); } vio.observe(v); });

  /* ---------- phone action bar: appears after the hero ---------- */
  const abar = d.querySelector('.abar');
  new IntersectionObserver(([e]) => abar.classList.toggle('on', !e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 })
    .observe(d.querySelector('#hero .htext'));

  /* desktop rooms keep each photo's own proportions */
  d.querySelectorAll('figure.room .lightbox .base').forEach(img => img.closest('.lightbox').style.setProperty('--ar', img.width + '/' + img.height));

  const ok = !reduce && window.gsap && window.ScrollTrigger;
  if (!ok) { html.classList.remove('motion', 'intro-on', 'lock'); d.getElementById('intro')?.remove(); return; }

  html.classList.add('motion');
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* ---------- smooth scroll on mouse / trackpad only ---------- */
  let lenis = null;
  if (fine && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  d.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = d.querySelector(a.getAttribute('href')); if (!t) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(t, { duration: 1.6 }) : t.scrollIntoView({ behavior: 'smooth' });
  }));

  /* ---------- candle light: colour comes alive under the pointer or finger ---------- */
  const P = { x: -9999, y: -9999, t: -1e9 };
  const mark = e => { P.x = e.clientX; P.y = e.clientY; P.t = performance.now(); };
  addEventListener('pointermove', mark, { passive: true });
  addEventListener('pointerdown', mark, { passive: true });
  addEventListener('touchmove', e => { const t = e.touches[0]; if (t) { P.x = t.clientX; P.y = t.clientY; P.t = performance.now(); } }, { passive: true });
  const boxes = [...d.querySelectorAll('.lightbox')].map(el => {
    const [hx, hy] = (el.dataset.home || '.5,.5').split(',').map(Number);
    return { el, hx, hy, rk: +el.dataset.r || .5, x: hx, y: hy, vis: false, seed: Math.random() * 9 };
  });
  const io = new IntersectionObserver(es => es.forEach(e => { boxes.find(b => b.el === e.target).vis = e.isIntersecting; }), { rootMargin: '120px' });
  boxes.forEach(b => io.observe(b.el));
  gsap.ticker.add(() => {
    const now = performance.now();
    for (const b of boxes) {
      if (!b.vis) continue;
      const r = b.el.getBoundingClientRect();
      // idle: the light wanders slowly; on phones it also drifts with scroll position
      const sc = fine ? 0 : (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      let tx = b.hx + Math.sin(now / 2100 + b.seed) * .12, ty = b.hy + Math.cos(now / 2700 + b.seed) * .08 - sc * .35;
      const fresh = fine || now - P.t < 2200;
      if (fresh && P.x > r.left - 30 && P.x < r.right + 30 && P.y > r.top - 30 && P.y < r.bottom + 30) {
        tx = (P.x - r.left) / r.width; ty = (P.y - r.top) / r.height;
      }
      b.x += (tx - b.x) * .08; b.y += (ty - b.y) * .08;
      const flick = 1 + Math.sin(now / 97 + b.seed) * .010 + Math.sin(now / 241) * .008;
      const s = b.el.style;
      s.setProperty('--x', (b.x * 100).toFixed(2) + '%');
      s.setProperty('--y', (b.y * 100).toFixed(2) + '%');
      s.setProperty('--r', Math.round(Math.max(r.width, r.height) * b.rk * flick) + 'px');
    }
  });

  /* ---------- intro ---------- */
  function heroIn(delay) {
    gsap.from('#hero .kicker, #hero h1 .ln, #hero .cta, #hero .status', { y: 26, opacity: 0, duration: 1.1, stagger: .09, delay, ease: 'power3.out' });
    gsap.from('#hero .hpic', { opacity: 0, y: 20, duration: 1.4, delay: delay * .6, ease: 'power2.out' });
  }
  (function intro() {
    const el = d.getElementById('intro');
    if (!html.classList.contains('intro-on')) { el?.remove(); heroIn(.1); return; }
    el.style.animation = 'none'; html.classList.add('lock');
    lenis && lenis.stop(); scrollTo(0, 0);
    const big = el.querySelector('.logo'), small = d.querySelector('.top .logo'), glow = el.querySelector('.glow');
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to(glow, { opacity: 1, duration: 1.6, ease: 'power2.inOut' }, .15)
      .fromTo(big.querySelector('.lw'), { opacity: 0, y: 14, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: 1.4, ease: 'power2.out', clearProps: 'transform' }, .55)
      .fromTo(big.querySelector('.lh'), { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, clearProps: 'transform,opacity' }, 1.45)
      .add(() => {
        const a = big.getBoundingClientRect(), b = small.getBoundingClientRect();
        gsap.to(big, { x: b.left - a.left, y: b.top - a.top, scale: b.width / a.width, duration: 1, ease: 'power3.inOut' });
        gsap.to(el.querySelector('.ibg'), { opacity: 0, duration: .9, delay: .2, ease: 'power2.inOut' });
        gsap.to(glow, { opacity: 0, duration: .7, delay: .1 });
        heroIn(.45);
        gsap.delayedCall(1.05, done);
      }, 2.7);
    function done() {
      html.classList.remove('intro-on', 'lock'); el.remove(); lenis && lenis.start();
      try { sessionStorage.setItem('sinIntro', '1'); } catch (e) {}
      ScrollTrigger.refresh();
    }
    const skip = () => tl.timeScale(5);
    el.addEventListener('pointerdown', skip);
    addEventListener('keydown', skip, { once: true });
    addEventListener('wheel', skip, { once: true, passive: true });
    addEventListener('touchmove', skip, { once: true, passive: true });
  })();

  /* ---------- scroll scenes (rebuilt when crossing the phone / desktop breakpoint) ---------- */
  d.querySelectorAll('#meaning .lines .l').forEach(p => {
    p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span class="word-s">${w}</span>`).join(' ');
  });
  const top = d.getElementById('top');

  const mm = gsap.matchMedia();
  mm.add({ phone: '(max-width: 860px)', wide: '(min-width: 861px)' }, ctx => {
    const phone = ctx.conditions.phone;

    // 2. Two meanings: words light up, then a halo-shaped window opens onto the Monkey Bread video
    {
      const sec = d.getElementById('meaning'), st = sec.querySelector('.stage');
      const words = st.querySelectorAll('.word-s'), lines = st.querySelector('.lines'), art = st.querySelector('.art');
      const win = st.querySelector('.window'), vid = win.querySelector('video'), fin = st.querySelector('.final');
      gsap.set(words, { opacity: .14 });
      gsap.set(fin, { opacity: 0, y: 30 });
      // the halo window sits just under the line, whatever the screen height
      const winY = () => { const sr = st.getBoundingClientRect(), lb = lines.getBoundingClientRect().bottom - sr.top; return Math.min(82, Math.max(52, (lb + (phone ? 64 : 80)) / st.clientHeight * 100)).toFixed(1); };
      gsap.set(win, { clipPath: phone ? `ellipse(32% 5% at 50% ${winY()}%)` : `ellipse(17% 6.5% at 50% ${winY()}%)`, '--scrim': 0 });
      gsap.set(vid, { scale: 1.5 });
      gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: phone ? '+=150%' : '+=240%', pin: true, scrub: .8 } })
        .from(art, { y: 30, opacity: 0, duration: .5 })
        .to(words, { opacity: 1, stagger: .12, duration: .45, ease: 'none' })
        .to(lines, { y: -60, opacity: 0, duration: 1 }, '+=.5')
        .to(win, { clipPath: 'ellipse(95% 95% at 50% 50%)', duration: 2.2, ease: 'power2.inOut' }, '<')
        .to(vid, { scale: 1, duration: 2.2, ease: 'power2.inOut' }, '<')
        .to(win, { '--scrim': 1, duration: .8 }, '-=.7')
        .to(st.querySelector('.scue'), { opacity: 0, duration: .4 }, '<-=.9')
        .to(fin, { opacity: 1, y: 0, duration: .8 })
        .to({}, { duration: .6 });
    }

    // 3. Pastry. Phones: a native swipe row (what people expect). Wide screens: vertical scroll walks sideways.
    if (phone) {
      const track = d.querySelector('#pastry .track'), bar = d.querySelector('#pastry .gbar i');
      const upd = () => gsap.set(bar, { scaleX: track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth) });
      track.addEventListener('scroll', upd, { passive: true }); upd();
      gsap.from('#pastry figure.room', { opacity: 0, x: 40, stagger: .08, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '#pastry', start: 'top 75%' } });
      ctx.add(() => () => track.removeEventListener('scroll', upd));
    } else {
      const sec = d.getElementById('pastry'), track = sec.querySelector('.track'), bar = sec.querySelector('.gbar i');
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const walk = gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true,
          onUpdate: s => gsap.set(bar, { scaleX: s.progress }) }
      });
      // sideways too: swipe on phones, drag or trackpad on desktop; release glides and settles on the nearest pastry
      {
        const stt = walk.scrollTrigger, ac = new AbortController(), sig = { signal: ac.signal };
        const ratio = () => (stt.end - stt.start) / Math.max(1, dist());
        const cur = () => lenis ? lenis.scroll : scrollY;
        const clampY = y => Math.min(stt.end - 2, Math.max(stt.start + 2, y));
        const go = (y, smooth) => { y = clampY(y); if (lenis) lenis.scrollTo(y, smooth ? { duration: .9 } : { immediate: true, force: true }); else scrollTo({ top: y, behavior: smooth ? 'smooth' : 'instant' }); };
        const rooms = [...track.querySelectorAll('.room')];
        const nearest = y => {
          let best = y, bd = 1e9;
          for (const r of rooms) {
            const p = Math.min(1, Math.max(0, (r.offsetLeft + r.offsetWidth / 2 - innerWidth / 2) / Math.max(1, dist())));
            const ty = stt.start + p * (stt.end - stt.start);
            if (Math.abs(ty - y) < bd) { bd = Math.abs(ty - y); best = ty; }
          }
          return best;
        };
        let sx = 0, sy = 0, lx = 0, lt = 0, v = 0, mode = 0;
        const down = (x, y) => { sx = lx = x; sy = y; lt = performance.now(); v = 0; mode = 0; };
        const move = (x, y) => {
          if (mode === 0) { const dx = Math.abs(x - sx), dy = Math.abs(y - sy); if (dx < 7 && dy < 7) return; mode = dx > dy * 1.15 ? 1 : 2; if (mode === 1) track.classList.add('dragging'); }
          if (mode !== 1) return;
          const now = performance.now(), dd = x - lx;
          v = .75 * (dd / Math.max(1, now - lt)) + .25 * v; lx = x; lt = now;
          go(cur() - dd * ratio(), false);
        };
        const up = () => {
          if (mode === 1) { if (performance.now() - lt > 90) v = 0; go(nearest(cur() - v * 320 * ratio()), true); }
          mode = 0; track.classList.remove('dragging');
        };
        sec.addEventListener('touchstart', e => { const t = e.touches[0]; down(t.clientX, t.clientY); }, { passive: true, ...sig });
        sec.addEventListener('touchmove', e => { const t = e.touches[0]; move(t.clientX, t.clientY); }, { passive: true, ...sig });
        sec.addEventListener('touchend', up, { passive: true, ...sig });
        sec.addEventListener('touchcancel', up, { passive: true, ...sig });
        track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; down(e.clientX, e.clientY);
          const mv = ev => move(ev.clientX, ev.clientY), fin = () => { removeEventListener('pointermove', mv); up(); };
          addEventListener('pointermove', mv); addEventListener('pointerup', fin, { once: true }); }, sig);
        sec.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2) { e.preventDefault(); go(cur() + e.deltaX * ratio(), false); } }, { passive: false, ...sig });
        ctx.add(() => () => ac.abort());
      }
      sec.querySelectorAll('figure.room').forEach(f => {
        gsap.from(f.querySelector('figcaption'), { opacity: 0, y: 22, ease: 'power2.out',
          scrollTrigger: { trigger: f, containerAnimation: walk, start: 'left 85%', end: 'left 50%', scrub: true } });
        gsap.fromTo(f.querySelector('.lightbox'), { scale: .9, rotate: phone ? 0 : -1.2 }, { scale: 1, rotate: 0, ease: 'power2.out',
          scrollTrigger: { trigger: f, containerAnimation: walk, start: 'left 100%', end: 'left 45%', scrub: true } });
      });
    }

    // 4. Morning: night lifts off the bakery, the page turns to day, the clock runs to opening time
    {
      const sec = d.getElementById('morning'), hh = sec.querySelector('[data-hh]'), mn = sec.querySelector('[data-mm]');
      const night = sec.querySelector('.night'), sun = sec.querySelector('.sun'), open = sec.querySelector('.open'), pic = sec.querySelector('.mpic video');
      const clock = { m: 330 };
      const cbar = sec.querySelector('.cbar i'), cue = sec.querySelector('.scue');
      const draw = () => { const m = Math.round(clock.m); hh.textContent = String(Math.floor(m / 60)).padStart(2, '0'); mn.textContent = String(m % 60).padStart(2, '0'); cbar.style.transform = 'scaleX(' + ((clock.m - 330) / 150).toFixed(3) + ')'; };
      draw();
      gsap.set(night, { opacity: .88 }); gsap.set(sun, { opacity: 0 }); gsap.set(open, { opacity: 0, y: 16 }); gsap.set(pic, { scale: 1.08 });
      gsap.set(sec, { backgroundColor: '#0E1220', color: '#EFE6D8' });
      gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: phone ? '+=150%' : '+=220%', pin: true, scrub: .8,
          onToggle: s => top.classList.toggle('dark', s.isActive && s.progress < .6),
          onUpdate: s => top.classList.toggle('dark', s.isActive && s.progress < .6) } })
        .to(clock, { m: 480, duration: 3, ease: 'none', onUpdate: draw })
        .to(night, { opacity: 0, duration: 2.6, ease: 'power1.in' }, 0)
        .to(sun, { opacity: .5, duration: 2, ease: 'power1.inOut' }, .9)
        .to(pic, { scale: 1, duration: 3, ease: 'none' }, 0)
        .to(sec, { backgroundColor: '#F6EFE4', color: '#3A2A20', duration: 1.4, ease: 'power1.inOut' }, 1.7)
        .to(open, { opacity: 1, y: 0, duration: .6 }, 2.6)
        .to(cue, { opacity: 0, duration: .3 }, 2.7)
        .to({}, { duration: .5 });
      ctx.add(() => () => { top.classList.remove('dark'); clock.m = 480; draw(); });
    }

    // 5. Coffee. Phones: no pin, the clip just eases in as it passes. Wide: walk up to the counter, text slides in.
    if (phone) {
      const sec = d.getElementById('coffee');
      gsap.fromTo(sec.querySelector('.cpic video'), { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: sec.querySelector('.cpic'), start: 'top bottom', end: 'bottom 40%', scrub: .6 } });
      gsap.from(sec.querySelectorAll('.ctext > *'), { opacity: 0, y: 22, stagger: .1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: sec.querySelector('.ctext'), start: 'top 85%' } });
    } else {
      const sec = d.getElementById('coffee'), v = sec.querySelector('.cpic video'), txt = sec.querySelector('.ctext');
      const parts = sec.querySelectorAll('.ctext > *');
      gsap.set(txt, { xPercent: -102 });
      gsap.set(parts, { opacity: 0, y: 22 });
      gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=200%', pin: true, scrub: .8 } })
        .fromTo(v, { scale: 1 }, { scale: 1.25, duration: 3, ease: 'power1.inOut' })
        .to(txt, { xPercent: 0, duration: 1.1, ease: 'power3.out' }, .6)
        .to(parts, { opacity: 1, y: 0, stagger: .25, duration: .6 }, 1.1)
        .to({}, { duration: .5 });
    }
  });

  // 7. Place: the two photo columns drift at different speeds; the video grows into the page
  gsap.fromTo('#place .pvid', { clipPath: 'inset(8% 10% 8% 10% round 6px)' }, { clipPath: 'inset(0% 0% 0% 0% round 6px)', ease: 'none',
    scrollTrigger: { trigger: '#place .pvid', start: 'top 95%', end: 'top 35%', scrub: .6 } });
  gsap.fromTo('#place .col.a', { yPercent: 6 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '#place .mosaic', start: 'top bottom', end: 'bottom top', scrub: .5 } });
  gsap.fromTo('#place .col.b', { yPercent: -2 }, { yPercent: -16, ease: 'none', scrollTrigger: { trigger: '#place .mosaic', start: 'top bottom', end: 'bottom top', scrub: .5 } });

  // Menu and visit: quiet entrances
  gsap.from('#menu .mlist:not([hidden]) li', { opacity: 0, y: 16, stagger: .05, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '#menu .panels', start: 'top 80%' } });
  gsap.fromTo('#visit .vpic', { yPercent: 12, opacity: 0 }, { yPercent: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: '#visit', start: 'top 85%', end: 'top 30%', scrub: .8 } });
  gsap.from('#visit h2, #visit .status, #visit dl > div, #visit .links', { opacity: 0, y: 26, stagger: .08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '#visit', start: 'top 65%' } });

  /* ---------- halo cursor (desktop bonus) ---------- */
  if (fine) {
    const c = d.querySelector('.hc'); let x = -100, y = -100, cx = x, cy = y;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; }, { passive: true });
    gsap.ticker.add(() => { cx += (x - cx) * .22; cy += (y - cy) * .22; c.style.transform = `translate(${cx}px,${cy}px)`; });
    d.addEventListener('pointerover', e => c.classList.toggle('on', !!e.target.closest('a,button')));
  }

  addEventListener('load', () => ScrollTrigger.refresh());
})();
