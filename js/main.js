/* Matúš Barta – portfólio */
(() => {
  'use strict';
  const EN = document.documentElement.lang === 'en';
  const BASE = EN ? '../' : '';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = n => String(n).padStart(2, '0');

  // hviezda ZIP (zdieľaný SVG symbol)
  let d = '';
  for (let i = 0; i < 24; i++) {
    const r = i % 2 ? 16 : 48, a = Math.PI * i / 12 - Math.PI / 2;
    d += (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1);
  }
  $('#stp').setAttribute('d', d + 'Z');
  const star = () => {
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), use = document.createElementNS(ns, 'use');
    svg.setAttribute('aria-hidden', 'true'); use.setAttribute('href', '#st'); svg.appendChild(use); return svg;
  };

  // časovače bežia iba keď je karta viditeľná
  const timers = [];
  const every = (fn, ms) => timers.push({ fn, ms, id: 0 });
  const startTimers = () => timers.forEach(t => { if (!t.id) t.id = setInterval(t.fn, t.ms); });
  const stopTimers = () => timers.forEach(t => { clearInterval(t.id); t.id = 0; });
  document.addEventListener('visibilitychange', () => document.hidden ? stopTimers() : startTimers());

  const imgs = ['f_blue', 'p_satin', 'p_amp', 'f_forest', 'p_blue', 'p_profile', 'p_sky', 'p_boots', 'p_knit', 'p_pink',
    ...[1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(pad)].map(n => `${BASE}img/${n}.webp`);
  const N = imgs.length;
  const DIMS = {"03.jpg":[982,1100],"04.jpg":[968,1100],"14.jpg":[1100,735],"p_pink.jpg":[378,504],"f_red.jpg":[1125,1129],"p_satin.jpg":[784,1300],"09.jpg":[971,1100],"07.jpg":[735,1100],"05.jpg":[735,1100],"12.jpg":[959,1100],"15.jpg":[1100,735],"13.jpg":[885,1100],"08.jpg":[897,1100],"bts.jpg":[732,1300],"p_knit.jpg":[378,506],"p_profile.jpg":[1041,1300],"10.jpg":[1100,735],"og.jpg":[1200,630],"06.jpg":[893,1100],"f_orange.jpg":[1125,1159],"18.jpg":[1100,735],"zip.png":[480,311],"blackhole.png":[1200,477],"02.jpg":[735,1100],"01.jpg":[903,1100],"p_amp.jpg":[731,1300],"16.jpg":[735,1100],"17.jpg":[881,1100],"p_blue.jpg":[1039,1300],"f_blue.jpg":[1110,1192],"11.jpg":[735,1100],"f_forest.jpg":[1103,1132],"p_boots.jpg":[731,1300],"p_sky.jpg":[1125,1223]};

  // balíček fotiek v hero
  const deck = $('#deck');
  const cards = [17, 8, 6, 13, 9, 2, 1].map((k, i) => {
    const im = new Image();
    im.src = imgs[k - 1]; im.alt = ''; im.decoding = 'async';
    if (i === 6) im.fetchPriority = 'high';
    deck.appendChild(im); return im;
  });
  let top = 0, spread = 0;
  const layoutDeck = () => cards.forEach((c, i) => {
    const pos = (i - top + cards.length) % cards.length, off = pos - (cards.length - 1) / 2;
    const rot = spread * off * 7 + (pos === cards.length - 1 ? 0 : (i % 2 ? 2 : -2));
    c.style.zIndex = pos;
    c.style.transform = `translate(${spread * off * 28}%,${spread * Math.abs(off) * 10}%) rotate(${rot}deg)`;
  });
  const nextCard = () => { top = (top + 1) % cards.length; layoutDeck(); };
  layoutDeck();
  // vejár sa rozloží raz po načítaní, scroll ho už nehýbe (žiadne sekanie)
  setTimeout(() => { spread = innerWidth < 700 ? .5 : .85; layoutDeck(); }, 350);
  deck.addEventListener('click', nextCard);

  // ticker s menami
  const names = ['Post Malone', 'AC/DC', 'David Guetta', 'METRO', 'FVLCRVM', 'Kristie Kardio', 'Pohoda', 'TV JOJ', 'Dominika Mirgová', 'Nigel Marven', 'Grape', 'Refresher', 'SEXTA', 'Ventolin', 'ECO TOUR', 'Thomas Puskailer', 'Slzy Janka Borodáča', 'Lovestream', 'Gwyneth McMullen', 'EEST'];
  const tick = $('#tick');
  for (let k = 0; k < 2; k++) {
    const span = document.createElement('span');
    if (k) span.setAttribute('aria-hidden', 'true');
    names.forEach(n => { span.append(n + ' '); span.appendChild(star()); span.append(' '); });
    tick.appendChild(span);
  }

  // galéria Foto – posúva sa iba do strany
  const track = $('#track'), prog = $('#prog'), count = $('#count'), prev = $('#prev'), next = $('#next');
  const frag = document.createDocumentFragment();
  imgs.forEach((src, i) => {
    const f = document.createElement('figure'), im = document.createElement('img'), cap = document.createElement('figcaption');
    if (/\/(10|14|15|18)\.(jpg|webp)$/.test(src)) f.className = 'wide';
    if (/f_forest|p_sky/.test(src)) f.className = 'sq';
    const dm = DIMS[src.split('/').pop().replace('.webp', '.jpg')]; if (dm) { im.width = dm[0]; im.height = dm[1]; }
    im.src = src; im.alt = EN ? `Fashion and portrait photo ${i + 1} – Matúš Barta, photographer, Bratislava` : `Fashion a portrétna fotografia ${i + 1} – Matúš Barta, fotograf Bratislava`; im.loading = 'lazy'; im.decoding = 'async'; im.draggable = false;
    cap.className = 'mono'; cap.textContent = pad(i + 1);
    f.append(im, cap); frag.appendChild(f);
  });
  track.appendChild(frag);
  const onTrack = () => {
    const max = track.scrollWidth - track.clientWidth, p = max > 0 ? clamp(track.scrollLeft / max) : 0;
    prog.style.width = (p * 100) + '%';
    count.textContent = pad(Math.min(N, 1 + Math.floor(p * N))) + ' / ' + N;
    prev.disabled = track.scrollLeft < 4;
    next.disabled = max <= 0 || track.scrollLeft > max - 4;
  };
  track.addEventListener('scroll', onTrack, { passive: true });
  const step = dir => track.scrollBy({ left: dir * track.clientWidth * .75, behavior: reduce ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });
  let dx = null, ds = 0;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button) return;
    dx = e.clientX; ds = track.scrollLeft; track.classList.add('drag'); track.setPointerCapture(e.pointerId);
  });
  track.addEventListener('pointermove', e => { if (dx !== null) track.scrollLeft = ds - (e.clientX - dx); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => track.addEventListener(t, () => { dx = null; track.classList.remove('drag'); }));

  // menu
  const bar = $('.bar'), burger = $('#burger'), menu = $('#menu'), fab = $('#fab');
  const isOpen = () => menu.classList.contains('on');
  const setMenu = open => {
    menu.classList.toggle('on', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    [burger, fab].forEach(b => { b.textContent = open ? (EN ? 'Close' : 'Zavrieť') : 'Menu'; b.setAttribute('aria-expanded', String(open)); });
    if (open) { const a = $('a', menu); if (a) a.focus({ preventScroll: true }); }
  };
  burger.addEventListener('click', () => setMenu(!isOpen()));
  fab.addEventListener('click', () => setMenu(!isOpen()));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { setMenu(false); (scrollY > 140 ? fab : burger).focus(); } });

  // jeden scroll handler, zladený s vykresľovaním
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY, h = innerHeight;
    const away = y > 140;
    bar.classList.toggle('hide', away);
    fab.classList.toggle('on', away);
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', () => { queue(); onTrack(); });
  onScroll(); onTrack();

  // kôpky fotiek – striedajú sa iba keď sú na obrazovke
  // videá zo zákulisia hrajú len keď sú na obrazovke (nesťahujú sa hneď pri otvorení webu)
  const vids = $$('video.vbg');
  if (vids.length) {
    const vo = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!reduce) v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '200px' });
    vids.forEach(v => vo.observe(v));
  }
  const visible = new WeakSet();
  // keď sa kôpka priblíži k obrazovke, načítaj všetky jej fotky (Safari inak skryté fotky nenačíta)
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { visible.add(e.target); $$('img', e.target).forEach(im => { im.loading = 'eager'; }); } else visible.delete(e.target); }), { rootMargin: '300px' });
  $$('.stack').forEach(st => {
    const ims = $$('img', st); let k = 0;
    const lay = () => ims.forEach((im, i) => {
      const p = (i - k + ims.length) % ims.length;
      im.style.zIndex = 10 - p;
      im.style.transform = `translate(${p * 4}%,${p * -3}%) rotate(${p * 3}deg) scale(${1 - p * .05})`;
      im.style.opacity = p > 2 ? 0 : 1;
      im.style.pointerEvents = p ? 'none' : 'auto';
    });
    const adv = () => { k = (k + 1) % ims.length; lay(); };
    lay(); seen.observe(st);
    st.setAttribute('role', 'button'); st.tabIndex = 0;
    st.addEventListener('click', adv);
    st.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); adv(); } });
  });

  // vlastný kurzor – iba myš a len kým sa hýbe
  const cur = $('#cur');
  if (cur && matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce) {
    let cx = 0, cy = 0, tx = 0, ty = 0, ang = 0, raf = 0;
    const loop = () => {
      cx += (tx - cx) * .2; cy += (ty - cy) * .2; ang += 1.2;
      cur.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%) rotate(${ang}deg)`;
      raf = (Math.abs(tx - cx) + Math.abs(ty - cy) > .5) ? requestAnimationFrame(loop) : 0;
    };
    addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
  } else if (cur) cur.remove();

  // jemné objavenie sekcií
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach(e => io.observe(e));

  startTimers();
})();
