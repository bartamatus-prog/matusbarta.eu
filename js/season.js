/* Sezónne drobnosti: padanie, nános na tlačidlách „Napíš mi“ (dá sa zotrieť) a zvieratká na nadpisoch.
   Sezóna ide podľa dátumu; na skúšku sa dá vynútiť adresou #zima #jar #leto #jesen #halloween,
   počasie #dazd #snezi #slnko #noc #hmla #oblacno alebo spolu, napr. #jesen-dazd */
(() => {
  'use strict';
  const byDate = d => {
    const k = (d.getMonth() + 1) * 100 + d.getDate();
    if (k >= 1020 && k <= 1102) return 'halloween';
    return k >= 1201 || k < 301 ? 'zima' : k < 601 ? 'jar' : k < 901 ? 'leto' : 'jesen';
  };
  const forced = () => location.hash.match(/^#(zima|jar|leto|jesen|halloween)?-?(dazd|snezi|slnko|noc|hmla|oblacno)?$/) || [];
  const season = forced()[1] || byDate(new Date());
  addEventListener('hashchange', () => { const [, s, w] = forced(); if (s && s !== season) location.reload(); else if (s || w) weather(w || ''); });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
  const INK = '#1E1C1D', STONE = '#CDC8BF';

  // ---------- kresby (postavičky stoja na spodku 64 × 64) ----------
  const legs = (a, b, c) => `<path d="M${a} 48V63h5M${b} 48V63h5" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`;
  const ART = {
    vrana: `${legs(29, 37, 'currentColor')}<path fill="currentColor" d="M3 47 21 33C25 23 34 18 42 20 44 12 53 11 57 18L64 22 56 25C56 39 45 51 30 51L8 55 17 47Z"/><circle cx="51" cy="19" r="2" fill="#F2C230"/>`,
    lastovicka: `${legs(33, 39, 'currentColor')}<path fill="currentColor" d="M44 14C51 13 55 17 55 21L62 23 55 26C54 38 45 47 35 49L8 63 20 51 2 55C17 47 25 38 30 28 33 19 38 14 44 14Z"/><path fill="#fff" d="M52 29C51 38 44 45 36 47 41 41 45 36 46 29Z"/><path fill="#D8553A" d="M55 21C55 27 51 30 46 29 46 24 50 21 55 21Z"/><circle cx="48" cy="19" r="1.7" fill="#fff"/>`,
    snehuliak: `<g stroke="${INK}" stroke-width="1.6"><circle cx="32" cy="48" r="15" fill="#fff"/><circle cx="32" cy="27" r="11" fill="#fff"/></g><path d="M18 40 7 31M46 40 58 30M9 33 6 36M55 32 59 35" stroke="#6B4A33" stroke-width="2.4" stroke-linecap="round"/><path fill="#2F5BFF" d="M22 33Q32 41 42 33L43 38Q32 45 21 38ZM37 39 43 38 45 50 39 51Z"/><path fill="#F08A24" d="M32 27 45 30 32 31Z"/><g fill="${INK}"><circle cx="28" cy="24" r="1.7"/><circle cx="36" cy="24" r="1.7"/><circle cx="32" cy="48" r="1.7"/><circle cx="32" cy="55" r="1.7"/><path d="M20 16H44V19H20ZM25 3H39V17H25Z" stroke="#fff" stroke-width=".8"/></g>`,
    tucniak: `<path fill="#F08A24" d="M20 60H31V64H17ZM33 60H44L47 64H33Z"/><path fill="${INK}" stroke="${STONE}" stroke-width="1.4" d="M32 8C44 8 47 19 47 30 52 36 53 43 51 47L47 44C47 55 42 62 32 62S17 55 17 44L13 47C11 43 12 36 17 30 17 19 20 8 32 8Z"/><path fill="#fff" d="M32 24C35 17 43 19 42 27 43 42 42 58 32 58S21 42 22 27C21 19 29 17 32 24Z"/><circle cx="27" cy="23" r="1.9"/><circle cx="37" cy="23" r="1.9"/><path fill="#F08A24" d="M28 27H36L32 32Z"/>`,
    tulipan: `<path d="M32 63V32" stroke="#3E8E4E" stroke-width="3"/><path fill="#3E8E4E" d="M32 62C20 58 16 46 17 38 27 42 32 50 32 62ZM32 62C44 58 47 50 47 44 38 47 32 53 32 62Z"/><path fill="#E8537A" d="M19 8 26 15 32 5 38 15 45 8C49 24 44 34 32 34S15 24 19 8Z"/><path fill="#F48BA8" d="M32 5 38 15C40 24 37 31 32 34 27 31 24 24 26 15Z"/>`,
    zajac: `<path fill="#fff" stroke="${INK}" stroke-width="1.6" d="M25 26C18 14 19 1 25 2S31 14 30 23H35C35 12 38 1 43 3S45 17 40 26C46 31 46 38 42 42 50 47 50 63 40 63H22C13 63 13 48 22 42 18 37 19 30 25 26Z"/><path fill="#F4A9B8" d="M26 21C22 13 23 6 25 6S28 14 28 21ZM38 21C37 13 40 6 42 7S42 15 40 21Z"/><circle cx="27" cy="33" r="1.8"/><circle cx="37" cy="33" r="1.8"/><path fill="#E8537A" d="M30 36H34L32 39Z"/><circle cx="13" cy="56" r="4" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`,
    zmrzlina: `<path fill="#D99A4E" d="M20 34H44L32 64Z"/><path d="M24 36 38 50M31 35 41 43M40 36 26 50M33 35 23 43" stroke="#A96F2C" stroke-width="1.4"/><circle cx="24" cy="28" r="10" fill="#F48BA8"/><circle cx="40" cy="28" r="10" fill="#FFF1CF"/><circle cx="32" cy="16" r="11" fill="#7FD1C0"/><circle cx="34" cy="4" r="3.6" fill="#D8332A"/>`,
    lopta: `<circle cx="32" cy="42" r="21" fill="#fff"/><path fill="#E4402F" d="M32 21C43 21 53 31 53 42L32 42Z"/><path fill="#2F5BFF" d="M53 42C53 54 43 63 32 63L32 42Z" opacity=".0"/><path fill="#F2C230" d="M32 63C20 63 11 53 11 42L32 42Z"/><path fill="#2F5BFF" d="M32 42 46 26A21 21 0 0 1 53 42ZM32 42 18 58A21 21 0 0 1 11 42Z"/><circle cx="32" cy="42" r="21" fill="none" stroke="${INK}" stroke-width="1.6"/><circle cx="32" cy="42" r="3" fill="#fff"/>`,
    slnecnik: `<path d="M32 63V30" stroke="#3E8E4E" stroke-width="3.4"/><path fill="#3E8E4E" d="M32 58C22 57 17 51 16 45 26 45 32 50 32 58ZM32 54C41 53 46 47 47 42 38 42 32 47 32 54Z"/><g fill="#F6BE1F">${[...Array(12)].map((_, i) => `<ellipse cx="32" cy="7" rx="4" ry="8" transform="rotate(${i * 30} 32 20)"/>`).join('')}</g><circle cx="32" cy="20" r="8" fill="#5B3A22"/>`,
    jezko: `<path fill="#6B4A33" d="M4 58C2 50 5 42 9 40L8 34 15 36 16 28 22 32 26 25 30 31 37 26 38 34 45 33 44 41 50 45 47 60H8Z"/><path fill="#E3BE93" d="M44 42C52 42 58 50 63 54 62 60 54 62 46 62H20C30 60 41 54 44 42Z"/><circle cx="62" cy="54" r="2.6"/><circle cx="51" cy="50" r="1.9"/><path d="M20 62h6M38 62h6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path fill="#D8332A" d="M20 24a6 6 0 1 1 9 0c-2 5-7 5-9 0Z"/>`,
    hribik: `<path fill="#F5EBDD" stroke="${INK}" stroke-width="1.4" d="M25 34H39C38 46 41 54 43 63H21C23 54 26 46 25 34Z"/><path fill="#D8332A" stroke="${INK}" stroke-width="1.4" d="M5 36C6 16 20 7 32 7S58 16 59 36C46 41 18 41 5 36Z"/><g fill="#fff"><circle cx="20" cy="22" r="4"/><circle cx="36" cy="15" r="3.6"/><circle cx="46" cy="28" r="4.4"/><circle cx="30" cy="31" r="3"/></g>`,
    tekvica: `<path fill="#4B7A35" d="M30 20C30 12 34 8 40 7L42 12C38 13 36 16 36 21Z"/><g stroke="#B4540C" stroke-width="1.3"><ellipse cx="14" cy="42" rx="12" ry="19" fill="#EE7A17"/><ellipse cx="50" cy="42" rx="12" ry="19" fill="#EE7A17"/><ellipse cx="24" cy="41" rx="13" ry="21" fill="#F58A22"/><ellipse cx="40" cy="41" rx="13" ry="21" fill="#F58A22"/><ellipse cx="32" cy="41" rx="11" ry="22" fill="#FF9A33"/></g><g class="svieti" fill="${INK}"><path d="M15 38 21 28 27 38ZM37 38 43 28 49 38ZM29 45 32 40 35 45ZM12 47 19 50 23 47 28 52 32 49 36 52 41 47 45 50 52 47C48 60 16 60 12 47Z"/></g>`,
    duch: `<path fill="#fff" stroke="${INK}" stroke-width="1.6" d="M12 62V28C12 13 20 4 32 4S52 13 52 28V62L45 56 39 62 32 56 25 62 19 56Z"/><ellipse cx="25" cy="25" rx="3" ry="4.4"/><ellipse cx="39" cy="25" rx="3" ry="4.4"/><ellipse cx="32" cy="37" rx="4" ry="5.6"/>`
  };
  // letiace vtáky zhora (64 × 40, letia doprava)
  const FLY = {
    lastovicka: '<path d="M60 20C52 16 46 16 40 17 36 8 26 2 14 0 22 6 26 12 27 18L4 12 16 20 4 28 27 22C26 28 22 34 14 40 26 38 36 32 40 23 46 24 52 24 60 20Z"/>',
    vrana: '<path d="M62 20 52 17C48 15 44 15 40 16 38 6 32 0 22 0L24 5 17 4 20 9 14 9C20 12 22 15 22 18L6 14 8 20 6 26 22 22C22 25 20 28 14 31L20 31 17 36 24 35 22 40C32 40 38 34 40 24 44 25 48 25 52 23Z"/>',
    netopier: '<path d="M32 14 28 8 27 14C20 4 10 4 0 10 6 12 8 18 8 24 12 20 17 20 20 26 23 22 27 24 32 34 37 24 41 22 44 26 47 20 52 20 56 24 56 18 58 12 64 10 54 4 44 4 37 14L36 8Z"/>'
  };
  const S = {
    zima: { sit: ['snehuliak', 'tucniak', 'vrana'], fly: 'vrana', fall: ['#fff'], pile: 'blob', main: '#fff', grain: '#C9D0DA' },
    jar: { sit: ['lastovicka', 'tulipan', 'zajac'], fly: 'lastovicka', fall: ['#F7B9CB', '#FBD9E3', '#fff'], pile: 'petal' },
    leto: { sit: ['zmrzlina', 'lopta', 'slnecnik', 'lastovicka'], fly: 'lastovicka', fall: ['#fff'], pile: 'blob', main: '#EBCB8E', grain: '#B98F4C', top: 'slnecnik' },
    jesen: { sit: ['vrana', 'jezko', 'hribik'], fly: 'vrana', fall: ['#D9622B', '#E9A22C', '#A63D2A', '#8A6B2D'], pile: 'leaf' },
    halloween: { sit: ['tekvica', 'duch', 'tekvica', 'vrana'], fly: 'netopier', fall: ['#D9622B', '#E9A22C', '#7A4B2A'], pile: 'leaf', top: 'tekvica' }
  }[season];

  const css = document.createElement('style');
  css.textContent = `
.sz-fall{position:fixed;inset:0;width:100%;height:100%;z-index:40;pointer-events:none}
.sz-sky{position:absolute;inset:0;z-index:0;pointer-events:none;opacity:0;transition:opacity 1.5s}.sz-sky.on{opacity:1}
.sz-sky.slnko i,.sz-sky.noc i{position:absolute;left:64%;top:62px;width:clamp(84px,11vw,150px);aspect-ratio:1;border-radius:50%}
.sz-sky.slnko i{background:#FFC93C;box-shadow:0 0 0 14px rgba(255,201,60,.32),0 0 0 32px rgba(255,201,60,.16),0 0 120px 50px rgba(255,214,102,.5)}
.sz-sky.noc i{border-radius:50%;box-shadow:inset -.9em -.35em 0 0 #fff;font-size:clamp(26px,3.4vw,46px);transform:rotate(12deg)}
.sz-sky.hmla{z-index:4}
.sz-sky.hmla i,.sz-sky.oblacno i{position:absolute;left:-30%;width:160%;height:34%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.45),rgba(255,255,255,0));animation:sz-mist 26s ease-in-out infinite alternate}
.sz-sky i:nth-child(1){top:4%}.sz-sky.hmla i:nth-child(2),.sz-sky.oblacno i:nth-child(2){top:34%;animation-duration:34s;animation-direction:alternate-reverse}
@keyframes sz-mist{from{transform:translateX(-9%)}to{transform:translateX(9%)}}
.sz-btn{position:relative;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.hero .sub .sz-btn{margin-top:38px}.pcard ul:has(+.sz-btn){margin-bottom:44px}
.sz-pile{position:absolute;left:-6px;top:-34px;pointer-events:auto}
.sz-pet{position:absolute;width:1em;height:1em;font-size:max(38px,.62em);cursor:pointer;line-height:0;letter-spacing:0;transform-origin:50% 100%;-webkit-tap-highlight-color:transparent}
.sz-at{position:absolute;width:0;height:0}.sz-at .sz-pet{left:-.5em;bottom:-1px}
.sz-pet svg{width:100%;height:100%;overflow:visible;display:block}
.sz-pet.hop{animation:sz-hop .6s}
.sz-pet.svieti .svieti{fill:#FFE14A;filter:drop-shadow(0 0 5px #FFB800)}
.sz-fly{position:fixed;left:0;top:0;z-index:41;width:46px;height:30px;pointer-events:none;color:${INK}}
.sz-fly svg{width:100%;height:100%;overflow:visible;fill:currentColor;stroke:${STONE};stroke-width:1.6;paint-order:stroke;animation:sz-flap .32s ease-in-out infinite alternate}
@keyframes sz-flap{to{transform:scaleY(.45)}}
@keyframes sz-hop{30%{transform:translateY(-38%) rotate(-9deg) scaleY(1.08)}60%{transform:translateY(0) scale(1.12,.86)}80%{transform:translateY(-8%) rotate(4deg)}}
@media (prefers-reduced-motion:reduce){.sz-pet.hop,.sz-sky i{animation:none!important}}`;
  document.head.appendChild(css);
  const svg = (inner, vb = '0 0 64 64') => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;

  // ---------- jeden kúsok (vločka, lupienok, list, páperie) ----------
  const shape = (g, kind, r) => {
    g.beginPath();
    if (kind === 'petal') { g.ellipse(0, 0, r, r * .62, 0, 0, 7); g.fill(); return; }
    if (kind === 'leaf') {
      g.moveTo(-r * 1.3, 0); g.quadraticCurveTo(0, -r * 1.15, r * 1.3, 0); g.quadraticCurveTo(0, r * 1.15, -r * 1.3, 0); g.fill();
      g.strokeStyle = 'rgba(30,28,29,.35)'; g.lineWidth = .8; g.beginPath(); g.moveTo(-r * 1.8, 0); g.lineTo(r, 0); g.stroke(); return;
    }
    g.arc(0, 0, r, 0, 7); g.fill();
  };
  const fluff = (g, r) => { // letné páperie z púpavy
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 1; g.beginPath();
    for (let i = -2; i < 3; i++) { g.moveTo(0, 0); g.lineTo(Math.sin(i * .5) * r * 2, -Math.cos(i * .5) * r * 2); }
    g.moveTo(0, 0); g.lineTo(0, r * 1.8); g.stroke(); g.fillStyle = '#6B4A33'; g.fillRect(-.8, r * 1.6, 1.6, 3);
  };
  const flake = S.pile === 'blob' ? 'dot' : S.pile;

  // ---------- padanie ----------
  const DPR = Math.min(2, devicePixelRatio || 1);
  let bits = [], drops = [], fc, W = 0, H = 0;
  // čo padá: '' = sezónne, 'snezi', 'dazd'
  const make = k => {
    const m = W < 700 ? 1 : 1.9, snow = k === 'snezi' || (!k && season === 'zima');
    if (k === 'dazd') return [...Array(Math.round(60 * m))].map(() => ({ k, x: rnd(0, W), y: rnd(-H, 0), r: rnd(9, 17), v: rnd(620, 860), p: 0, a: 0, s: 0 }));
    const n = Math.round(22 * m * (snow ? 1.3 : season === 'leto' ? .4 : .6));
    return [...Array(n)].map(() => ({ k: snow ? 'snezi' : '', x: rnd(0, W), y: rnd(-H, W && bits.length ? 0 : H), r: snow || flake === 'dot' ? rnd(1.4, 3.6) : rnd(3.5, 6), v: rnd(22, 55), a: rnd(0, 6), s: snow ? 0 : rnd(-1.4, 1.4), p: rnd(0, 6), c: snow ? '#fff' : pick(S.fall) }));
  };
  if (!reduce) {
    const c = document.createElement('canvas'); c.className = 'sz-fall'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c); fc = c.getContext('2d');
    const size = () => { W = innerWidth; H = c.clientHeight; c.width = W * DPR; c.height = H * DPR; };
    size(); addEventListener('resize', size);
    bits = make('');
  }
  // naplno len na úvode, nižšie na stránke ostane asi 5 %
  const top = () => Math.max(0, Math.min(1, 1.5 - scrollY / (innerHeight * .5)));
  const drawBits = (dt, t) => {
    const vis = top(), live = bits.filter(b => !b.out).length, keep = live && Math.max(1, Math.round(live * .05));
    bits = bits.filter(b => !b.out || b.y < H);
    fc.setTransform(DPR, 0, 0, DPR, 0, 0); fc.clearRect(0, 0, W, H);
    const one = (b, sm) => {
      fc.save(); fc.translate(b.x, b.y); fc.rotate(b.a); fc.fillStyle = b.c;
      if (b.k === 'dazd') { fc.strokeStyle = '#8698BD'; fc.lineWidth = 1.5; fc.lineCap = 'round'; fc.beginPath(); fc.moveTo(0, 0); fc.lineTo(b.r * .16, -b.r); fc.stroke(); }
      else if (b.k === 'snezi') { fc.shadowColor = 'rgba(30,28,29,.35)'; fc.shadowBlur = 2 * DPR; shape(fc, 'dot', b.r); }
      else if (season === 'leto' && !sm) fluff(fc, b.r * 1.7);
      else { if (season === 'zima') { fc.shadowColor = 'rgba(30,28,29,.35)'; fc.shadowBlur = 2 * DPR; } shape(fc, flake, b.r); }
      fc.restore();
    };
    bits.forEach((b, i) => {
      b.seen ||= b.y > 0; b.y += b.v * (b.out ? 3 : 1) * dt; b.x += b.k === 'dazd' ? -b.v * .16 * dt : Math.sin(t / 1400 + b.p) * 16 * dt; b.a += b.s * dt;
      if (b.y > H + 12 && !b.out) { b.y = -12; b.x = rnd(0, W * (b.k === 'dazd' ? 1.15 : 1)); }
      const al = i < keep ? 1 : vis;
      if (al) { fc.globalAlpha = al; one(b); }
    });
    fc.globalAlpha = 1;
    drops = drops.filter(b => b.y < H + 20);
    drops.forEach(b => { b.vy += 700 * dt; b.y += b.vy * dt; b.x += b.vx * dt; b.a += b.s * 3 * dt; one(b, true); });
  };

  // ---------- nános na tlačidle ----------
  const STEP = 3, MAX = 23, UP = 34;
  const piles = [...document.querySelectorAll('.hero .sub .cta,.pcard .pill')].map(btn => {
    btn.classList.add('sz-btn'); btn.draggable = false;
    const cv = document.createElement('canvas'); cv.className = 'sz-pile'; cv.setAttribute('aria-hidden', 'true'); btn.appendChild(cv);
    const g = cv.getContext('2d'), P = { btn, cv, dirty: true };
    P.fit = () => {
      const w = btn.offsetWidth + 12; if (w === P.w) return;
      P.w = w; cv.width = w * DPR; cv.height = 60 * DPR; cv.style.width = w + 'px'; cv.style.height = '60px';
      const n = Math.ceil(w / STEP) + 1, a = rnd(0, 6), b = rnd(0, 6);
      P.goal = [...Array(n)].map((_, i) => {
        const x = i * STEP, e = Math.min(1, Math.min(x, w - x) / 26);
        return MAX * Math.sqrt(Math.max(0, e)) * (.68 + .2 * Math.sin(x / 23 + a) + .12 * Math.sin(x / 9 + b));
      });
      P.h = P.goal.map(v => v * (reduce ? 1 : .55));
      P.grain = [...Array(Math.round(w * 1.6))].map(() => ({ x: rnd(4, w - 4), k: rnd(.05, .95), r: rnd(.5, 1.1) }));
      P.bits = S.pile === 'blob' ? [] : [...Array(Math.round(w * .75))].map(() => ({ x: rnd(7, w - 7), k: Math.random(), r: rnd(4, 6.4), a: rnd(0, 6), c: pick(S.fall) })).sort((p, q) => q.k - p.k).reverse();
      P.dirty = true;
    };
    // horná hrana tlačidla vrátane zaoblených rohov
    const base = x => { const r = 14, d = Math.min(x - 6, P.w - 6 - x); return UP + (d >= r ? 0 : d <= 0 ? r : r - Math.sqrt(r * r - (r - d) * (r - d))); };
    const at = x => { const i = Math.max(0, Math.min(P.h.length - 1, x / STEP)), j = i | 0; return P.h[j] + ((P.h[j + 1] ?? P.h[j]) - P.h[j]) * (i - j); };
    P.draw = () => {
      P.dirty = false; g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, P.w, 60);
      if (S.pile === 'blob') {
        const lip = x => { const h = at(x); return base(x) + Math.min(1, h / 9) * (4.5 + 2.2 * Math.sin(x / 11) + 1.4 * Math.sin(x / 5)); };
        g.beginPath(); g.moveTo(0, base(0));
        for (let x = 0; x <= P.w; x += STEP) g.lineTo(x, base(x) - at(x));
        for (let x = P.w; x >= 0; x -= STEP) g.lineTo(x, at(x) > .4 ? lip(x) : base(x));
        g.closePath(); g.fillStyle = S.main; g.shadowColor = 'rgba(30,28,29,.38)'; g.shadowBlur = 3 * DPR; g.shadowOffsetY = DPR; g.fill(); g.shadowColor = 'transparent';
        g.fillStyle = S.grain;
        P.grain.forEach(q => { const h = at(q.x); if (h > 4) { g.beginPath(); g.arc(q.x, base(q.x) + 3 - (h + 1) * q.k * q.k, q.r, 0, 7); g.fill(); } });
      } else P.bits.forEach(q => {
        const h = at(q.x); if (h < 1.5 || q.k * MAX > h + 3) return;
        g.save(); g.translate(q.x, base(q.x) + 2 - q.k * h); g.rotate(q.a); g.fillStyle = q.c; shape(g, S.pile, q.r); g.restore();
      });
      if (P.top) { const x = P.w * .76, on = at(x) > 9; P.top.style.opacity = on ? 1 : 0; P.top.style.transform = `translate(-50%,${-at(x) * .55}px)`; }
    };
    P.wipe = (cx, cy) => {
      const q = cv.getBoundingClientRect(), x = cx - q.left, y = cy - q.top;
      if (x < -8 || x > P.w + 8 || y < 0 || y > 58) return;
      const R = 17; let took = 0;
      P.h.forEach((h, i) => { const d = Math.abs(i * STEP - x); if (d < R && h > 0) { const n = Math.max(0, h - (R - d) * 1.5); took += h - n; P.h[i] = n; } });
      if (took < 1) return;
      P.dirty = true; P.rest = performance.now() + 2500;
      if (!reduce) for (let i = 0; i < Math.min(7, 1 + took / 9) && drops.length < 160; i++) drops.push({ x: cx + rnd(-12, 12), y: q.top + UP - rnd(0, 14), r: flake === 'dot' ? rnd(1.4, 3.4) : rnd(3.5, 5.5), vx: rnd(-70, 70), vy: rnd(-130, 10), a: rnd(0, 6), s: rnd(-2, 2), c: S.main || pick(S.fall) });
    };
    if (S.top) {
      const e = P.top = document.createElement('span'); e.className = 'sz-pet'; e.setAttribute('aria-hidden', 'true');
      e.style.cssText = 'font-size:26px;left:76%;top:-25px;pointer-events:none;transition:opacity .3s'; e.innerHTML = svg(ART[S.top]); btn.appendChild(e);
    }
    // myš stiera prejdením, prst ťahaním do strany; po stieraní sa formulár neotvorí
    let sx = 0, moved = false;
    btn.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; });
    const mv = e => (e.getCoalescedEvents?.() || [e]).concat(e).forEach(p => P.wipe(p.clientX, p.clientY));
    btn.addEventListener('pointermove', e => { if (e.buttons && Math.abs(e.clientX - sx) > 10) moved = true; mv(e); });
    btn.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopImmediatePropagation(); moved = false; } }, true);
    btn.addEventListener('dragstart', e => e.preventDefault());
    P.fit(); return P;
  });
  addEventListener('resize', () => piles.forEach(p => p.fit()));
  document.fonts?.ready.then(() => piles.forEach(p => p.fit()));

  // ---------- slučka ----------
  let last = 0, id = 0, slow = 0;
  const loop = t => {
    id = requestAnimationFrame(loop);
    const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; drawBits(dt, t);
    if ((slow += dt) > .1) {
      piles.forEach(P => {
        if (t > (P.rest || 0)) P.h.forEach((h, i) => { if (h < P.goal[i]) { P.h[i] = Math.min(P.goal[i], h + rnd(0, 2) * slow); P.dirty = true; } });
      }); slow = 0;
    }
    piles.forEach(P => { if (P.dirty) P.draw(); });
  };
  if (reduce) { const d = () => { piles.forEach(P => { if (P.dirty) P.draw(); }); }; d(); addEventListener('pointermove', d); addEventListener('resize', d); }
  else {
    const go = () => { cancelAnimationFrame(id); if (!document.hidden) { last = performance.now(); id = requestAnimationFrame(loop); } };
    document.addEventListener('visibilitychange', go); go();
  }

  // ---------- vtáky a netopiere ----------
  const fly = (x, y, dir = Math.random() < .5 ? 1 : -1) => {
    if (reduce || document.hidden) return;
    const e = document.createElement('span'); e.className = 'sz-fly'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = svg(FLY[S.fly], '0 0 64 40'); document.body.appendChild(e);
    const w = innerWidth, x0 = x ?? (dir > 0 ? -60 : w + 60), y0 = y ?? rnd(.15, .6) * innerHeight, x1 = dir > 0 ? w + 80 : -80, y1 = y0 - rnd(60, 260);
    const bat = S.fly === 'netopier';
    e.animate([...Array(9)].map((_, i) => { const k = i / 8, yy = y0 + (y1 - y0) * k + Math.sin(k * 9) * (bat ? 42 : 20);
      return { transform: `translate(${x0 + (x1 - x0) * k}px,${yy}px) rotate(${bat ? Math.sin(k * 9) * 14 : (dir > 0 ? -12 : -168)}deg)` }; }), { duration: Math.abs(x1 - x0) / (w < 700 ? .16 : .3) }).onfinish = () => e.remove();
  };
  const flock = () => { const n = top() || Math.random() < .05 ? 1 + (Math.random() * 3 | 0) : 0, d = Math.random() < .5 ? 1 : -1, y = rnd(.2, .6) * innerHeight; for (let i = 0; i < n; i++) setTimeout(() => fly(undefined, y + rnd(-40, 40), d), i * 260); setTimeout(flock, rnd(14000, 28000)); };
  if (!reduce) setTimeout(flock, 5000);

  // ---------- počasie ----------
  // jasno: nič nepadá; v zime sneží, len keď naozaj sneží; to, čo práve padá, dopadne
  const weather = w => {
    if (!reduce) {
      const kind = w === 'dazd' || w === 'snezi' ? w : !w ? '' : w === 'slnko' || w === 'noc' || season === 'zima' ? null : '';
      bits = bits.filter(b => b.seen); bits.forEach(b => { b.out = true; });
      if (kind !== null) bits = make(kind).concat(bits);
    }
    document.querySelectorAll('.sz-sky').forEach(e => e.remove());
    const hero = document.querySelector('.hero');
    if (!hero || !['slnko', 'noc', 'hmla', 'oblacno'].includes(w)) return;
    const e = document.createElement('div'); e.className = 'sz-sky ' + w; e.setAttribute('aria-hidden', 'true'); e.innerHTML = '<i></i><i></i>'.slice(0, w === 'slnko' || w === 'noc' ? 7 : 14);
    hero.prepend(e); requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('on')));
  };
  // symbol z MET Norway, napr. lightrainshowers_day, fair_night, partlycloudy_day
  const toWx = c => /snow/.test(c) ? 'snezi' : /rain|sleet/.test(c) ? 'dazd' : /^fog/.test(c) ? 'hmla' : /^cloudy/.test(c) ? 'oblacno' : /^(clearsky|fair)/.test(c) ? (/night/.test(c) ? 'noc' : 'slnko') : 'polojasno';
  const KEY = 'sz-pocasie', dir = document.currentScript?.src || new URL('js/season.js', document.baseURI).href;
  const load = async () => {
    try { const c = JSON.parse(sessionStorage.getItem(KEY)); if (c && Date.now() - c.t < 18e5) return weather(c.w); } catch {}
    try {
      const signal = AbortSignal.timeout(6000);
      const zones = await (await fetch(new URL('zones.json', dir), { signal })).json(), at = zones[Intl.DateTimeFormat().resolvedOptions().timeZone];
      if (!at) return;
      const res = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${at[0]}&lon=${at[1]}`, { signal, referrerPolicy: 'origin' });
      if (!res.ok) return;
      const ts = (await res.json()).properties.timeseries, d = (ts.filter(q => new Date(q.time) <= Date.now()).pop() || ts[0]).data;
      const w = toWx((d.next_1_hours || d.next_6_hours).summary.symbol_code);
      try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), w })); } catch {}
      weather(w);
    } catch {} // bez počasia ostáva sezóna podľa dátumu
  };
  const f = forced(); if (f[2]) weather(f[2]); else if (!f[1]) load();

  // ---------- postavičky na náhodných nadpisoch ----------
  const CAP = .686; // výška verzálok fontu Archivo
  const BIRD = ['vrana', 'lastovicka'];
  const place = () => {
    const mix = a => a.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(v => v[1]);
    const kinds = mix(S.sit), spots = mix([...document.querySelectorAll('.head h2')]).slice(0, 5);
    spots.forEach((h, i) => {
      h.style.position = 'relative';
      const kind = kinds[i % kinds.length], fs = parseFloat(getComputedStyle(h).fontSize);
      const probe = document.createElement('span'); probe.style.cssText = 'display:inline-block;width:0;height:0'; h.appendChild(probe);
      const cap = probe.offsetTop - fs * CAP; probe.remove();
      const e = document.createElement('span'); e.className = 'sz-pet'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = svg(ART[kind]);
      // kotva v jednotkách písma nadpisu, nech postavička sedí aj po zmene šírky okna
      const rg = document.createRange(); rg.selectNodeContents(h); const rs = [...rg.getClientRects()], w = rs.length ? rs[rs.length - 1].width : h.offsetWidth;
      const half = Math.max(38, fs * .62) / 2, at = document.createElement('span'); at.className = 'sz-at';
      at.style.cssText = `left:${(rnd(half, Math.max(half, w - half)) / fs).toFixed(3)}em;top:${(cap / fs).toFixed(3)}em`; at.appendChild(e);
      if (Math.random() < .5 && kind !== 'zajac') e.firstChild.style.transform = 'scaleX(-1)';
      h.appendChild(at);
      e.addEventListener('click', () => {
        if (BIRD.includes(kind) && !reduce && kind === S.fly) { const r = e.getBoundingClientRect(); fly(r.left, r.top); e.style.visibility = 'hidden'; setTimeout(() => { e.style.visibility = ''; }, 9000); return; }
        if (kind === 'tekvica') e.classList.toggle('svieti');
        e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop');
      });
    });
  };
  (document.fonts?.ready || Promise.resolve()).then(place);
})();
