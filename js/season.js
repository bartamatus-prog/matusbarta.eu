/* Sezónne drobnosti: padanie, nános na tlačidlách „Napíš mi“ (dá sa zotrieť) a zvieratká na nadpisoch.
   Sezóna ide podľa dátumu; na skúšku sa dá vynútiť adresou #zima #jar #leto #jesen #halloween #vianoce #silvester #valentin #velkanoc #zele */
(() => {
  'use strict';
  const byDate = d => {
    const k = (d.getMonth() + 1) * 100 + d.getDate();
    if (k >= 1020 && k <= 1102) return 'halloween';
    return k >= 1201 || k < 301 ? 'zima' : k < 601 ? 'jar' : k < 901 ? 'leto' : 'jesen';
  };
  const forced = () => (location.hash.match(/^#(zima|jar|leto|jesen|halloween|vianoce|silvester|valentin|velkanoc|zele)$/) || [])[1];
  // sviatky v rámci sezóny: Valentín 10. – 14. 2., Veľká noc od Kvetnej nedele do pondelka, Dni zelá v Stupave (prvý októbrový víkend), Santa 6. – 30. 12., ohňostroje 31. 12. – 2. 1.
  const easter = y => { // Veľkonočná nedeľa, gregoriánsky výpočet
    const a = y % 19, b = y / 100 | 0, c = y % 100, h = (19 * a + b - (b >> 2) - ((b - ((b + 8) / 25 | 0) + 1) / 3 | 0) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - c % 4) % 7, m = (a + 11 * h + 22 * l) / 451 | 0, n = h + l - 7 * m + 114;
    return new Date(y, (n / 31 | 0) - 1, n % 31 + 1);
  };
  const party = d => {
    const y = d.getFullYear(), k = (d.getMonth() + 1) * 100 + d.getDate(), e = easter(y), sat = 7 - new Date(y, 9, 1).getDay() || 7;
    const days = (from, a, b) => { const n = Math.round((new Date(y, d.getMonth(), d.getDate()) - from) / 864e5); return n >= a && n <= b; };
    return k >= 1206 && k <= 1230 ? 'vianoce' : k === 1231 || k === 101 || k === 102 ? 'silvester' : k >= 210 && k <= 214 ? 'valentin' : days(e, -7, 1) ? 'velkanoc' : days(new Date(y, 9, sat), -1, 1) ? 'zele' : '';
  };
  const label = forced(), fest = label ? label : party(new Date());
  const season = { vianoce: 'zima', silvester: 'zima', valentin: 'zima', velkanoc: 'jar', zele: 'jesen' }[fest] || label || byDate(new Date());
  addEventListener('hashchange', () => { if (forced() && forced() !== label) location.reload(); });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
  const INK = '#1E1C1D', STONE = '#CDC8BF';

  // ---------- kresby (postavičky stoja na spodku 64 × 64) ----------
  const legs = (a, b, c) => `<path d="M${a} 48V63h5M${b} 48V63h5" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`;
  const ART = {
    vrana: `${legs(29, 37, INK)}<path fill="${INK}" stroke="${STONE}" stroke-width="1.2" d="M3 47 21 33C25 23 34 18 42 20 44 12 53 11 57 18L64 22 56 25C56 39 45 51 30 51L8 55 17 47Z"/><circle cx="51" cy="19" r="2" fill="#F2C230"/>`,
    sykorka: `<path d="M29 52V63h5M37 52V63h5" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><g stroke="${INK}" stroke-width="1.2"><path fill="#3F78C9" d="M20 40 2 50 5 56 24 50Z"/><path fill="#F6D13A" d="M16 40C18 26 30 16 42 16 54 16 58 26 56 35 53 48 43 55 33 55 23 55 15 49 16 40Z"/><path fill="#fff" d="M34 24C36 15 56 13 57 26 57 34 50 37 43 36 37 35 33 30 34 24Z"/><path fill="#3F78C9" d="M34 21C37 10 54 10 56 21 49 17 41 17 34 21Z"/><path fill="#6F9E5A" d="M17 40C21 30 30 27 38 32 39 42 30 49 18 48Z"/></g><path d="M35 26 57 25" stroke="${INK}" stroke-width="2.4"/><circle cx="48" cy="25.5" r="2.4" fill="${INK}"/><circle cx="48.8" cy="24.8" r=".8" fill="#fff"/><path fill="${INK}" d="M56 24 63 27 56 29Z"/>`,
    lastovicka: `${legs(33, 39, 'currentColor')}<path fill="currentColor" d="M44 14C51 13 55 17 55 21L62 23 55 26C54 38 45 47 35 49L8 63 20 51 2 55C17 47 25 38 30 28 33 19 38 14 44 14Z"/><path fill="#fff" d="M52 29C51 38 44 45 36 47 41 41 45 36 46 29Z"/><path fill="#D8553A" d="M55 21C55 27 51 30 46 29 46 24 50 21 55 21Z"/><circle cx="48" cy="19" r="1.7" fill="#fff"/>`,
    snehuliak: `<circle cx="32" cy="48" r="15" fill="#fff" stroke="${INK}" stroke-width="1.6"/><path d="M18 40 7 31M46 40 58 30M9 33 6 36M55 32 59 35" stroke="#6B4A33" stroke-width="2.4" stroke-linecap="round"/><g fill="${INK}"><circle cx="32" cy="48" r="1.7"/><circle cx="32" cy="55" r="1.7"/></g><g class="hlava"><circle cx="32" cy="27" r="11" fill="#fff" stroke="${INK}" stroke-width="1.6"/><path fill="#F08A24" d="M32 27 45 30 32 31Z"/><g fill="${INK}"><circle cx="28" cy="24" r="1.7"/><circle cx="36" cy="24" r="1.7"/><path d="M20 16H44V19H20ZM25 3H39V17H25Z" stroke="#fff" stroke-width=".8"/></g></g><path fill="#2F5BFF" d="M22 33Q32 41 42 33L43 38Q32 45 21 38ZM37 39 43 38 45 50 39 51Z"/>`,
    tucniak: `<path fill="#F08A24" d="M20 60H31V64H17ZM33 60H44L47 64H33Z"/><path fill="${INK}" stroke="${STONE}" stroke-width="1.4" d="M32 8C44 8 47 19 47 30 52 36 53 43 51 47L47 44C47 55 42 62 32 62S17 55 17 44L13 47C11 43 12 36 17 30 17 19 20 8 32 8Z"/><path fill="#fff" d="M32 24C35 17 43 19 42 27 43 42 42 58 32 58S21 42 22 27C21 19 29 17 32 24Z"/><circle cx="27" cy="23" r="1.9"/><circle cx="37" cy="23" r="1.9"/><path fill="#F08A24" d="M28 27H36L32 32Z"/>`,
    tulipan: `<path d="M32 63V32" stroke="#3E8E4E" stroke-width="3"/><path fill="#3E8E4E" d="M32 62C20 58 16 46 17 38 27 42 32 50 32 62ZM32 62C44 58 47 50 47 44 38 47 32 53 32 62Z"/><g class="kvet"><path fill="#E8537A" d="M19 8 26 15 32 5 38 15 45 8C49 24 44 34 32 34S15 24 19 8Z"/><path fill="#F48BA8" d="M32 5 38 15C40 24 37 31 32 34 27 31 24 24 26 15Z"/></g>`,
    zajac: `<path fill="#fff" stroke="${INK}" stroke-width="1.6" d="M25 26C18 14 19 1 25 2S31 14 30 23H35C35 12 38 1 43 3S45 17 40 26C46 31 46 38 42 42 50 47 50 63 40 63H22C13 63 13 48 22 42 18 37 19 30 25 26Z"/><path fill="#F4A9B8" d="M26 21C22 13 23 6 25 6S28 14 28 21ZM38 21C37 13 40 6 42 7S42 15 40 21Z"/><circle cx="27" cy="33" r="1.8"/><circle cx="37" cy="33" r="1.8"/><path fill="#E8537A" d="M30 36H34L32 39Z"/><circle cx="13" cy="56" r="4" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`,
    zmrzlina: `<path fill="#D99A4E" d="M20 34H44L32 64Z"/><path d="M24 36 38 50M31 35 41 43M40 36 26 50M33 35 23 43" stroke="#A96F2C" stroke-width="1.4"/><circle class="kop" cx="24" cy="28" r="10" fill="#F48BA8"/><circle class="kop" cx="40" cy="28" r="10" fill="#FFF1CF"/><g class="kop"><circle cx="32" cy="16" r="11" fill="#7FD1C0"/><circle cx="34" cy="4" r="3.6" fill="#D8332A"/></g>`,
    lopta: `<circle cx="32" cy="42" r="21" fill="#fff"/><path fill="#E4402F" d="M32 21C43 21 53 31 53 42L32 42Z"/><path fill="#2F5BFF" d="M53 42C53 54 43 63 32 63L32 42Z" opacity=".0"/><path fill="#F2C230" d="M32 63C20 63 11 53 11 42L32 42Z"/><path fill="#2F5BFF" d="M32 42 46 26A21 21 0 0 1 53 42ZM32 42 18 58A21 21 0 0 1 11 42Z"/><circle cx="32" cy="42" r="21" fill="none" stroke="${INK}" stroke-width="1.6"/><circle cx="32" cy="42" r="3" fill="#fff"/>`,
    slnecnik: `<path d="M32 63V30" stroke="#3E8E4E" stroke-width="3.4"/><path fill="#3E8E4E" d="M32 58C22 57 17 51 16 45 26 45 32 50 32 58ZM32 54C41 53 46 47 47 42 38 42 32 47 32 54Z"/><g class="vrtula" fill="#F6BE1F">${[...Array(12)].map((_, i) => `<ellipse cx="32" cy="7" rx="4" ry="8" transform="rotate(${i * 30} 32 20)"/>`).join('')}</g><circle cx="32" cy="20" r="8" fill="#5B3A22"/>`,
    jezko: `<path fill="#6B4A33" d="M4 58C2 50 5 42 9 40L8 34 15 36 16 28 22 32 26 25 30 31 37 26 38 34 45 33 44 41 50 45 47 60H8Z"/><path fill="#E3BE93" d="M44 42C52 42 58 50 63 54 62 60 54 62 46 62H20C30 60 41 54 44 42Z"/><circle cx="62" cy="54" r="2.6"/><circle cx="51" cy="50" r="1.9"/><path d="M20 62h6M38 62h6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path fill="#D8332A" d="M20 24a6 6 0 1 1 9 0c-2 5-7 5-9 0Z"/>`,
    hribik: `<path fill="#F5EBDD" stroke="${INK}" stroke-width="1.4" d="M25 34H39C38 46 41 54 43 63H21C23 54 26 46 25 34Z"/><path fill="#D8332A" stroke="${INK}" stroke-width="1.4" d="M5 36C6 16 20 7 32 7S58 16 59 36C46 41 18 41 5 36Z"/><g fill="#fff"><circle cx="20" cy="22" r="4"/><circle cx="36" cy="15" r="3.6"/><circle cx="46" cy="28" r="4.4"/><circle cx="30" cy="31" r="3"/></g>`,
    raketa: `<path d="M32 50V64" stroke="#8A5A35" stroke-width="3.4" stroke-linecap="round"/><g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"><path fill="#fff" d="M21 38 11 53 23 50ZM43 38 53 53 41 50Z"/><path fill="#2F5BFF" d="M21 18H43V52H21Z"/><path fill="#fff" d="M18 19 32 0 46 19Z"/></g><path fill="#fff" d="M21.8 25 42.2 33V40L21.8 32Z"/><circle cx="26" cy="23" r="2" fill="#fff"/><circle cx="38" cy="44" r="2" fill="#fff"/>`,
    raketa2: `<path d="M32 50V64" stroke="#8A5A35" stroke-width="3.4" stroke-linecap="round"/><g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"><path fill="#FFC21A" d="M21 38 11 53 23 50ZM43 38 53 53 41 50Z"/><path fill="#E4402F" d="M21 18H43V52H21Z"/><path fill="#FFC21A" d="M18 19 32 0 46 19Z"/></g><path fill="#FFC21A" d="M21.8 25 42.2 33V40L21.8 32Z"/><circle cx="26" cy="23" r="2" fill="#FFC21A"/><circle cx="38" cy="44" r="2" fill="#FFC21A"/>`,
    srdce: `<path fill="#E4402F" stroke="${INK}" stroke-width="1.6" d="M32 58C6 40 4 24 10 15 17 6 28 8 32 19 36 8 47 6 54 15 60 24 58 40 32 58Z"/><path d="M15 27C14 21 18 17 22 17" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    list: `<path fill="#E9E4DB" stroke="${INK}" stroke-width="1.6" d="M5 28H59V62H5Z"/><path class="srdiecko" fill="#E4402F" transform="translate(18 26) scale(.44)" d="M32 58C6 40 4 24 10 15 17 6 28 8 32 19 36 8 47 6 54 15 60 24 58 40 32 58Z"/><path fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" d="M5 28 32 48 59 28V62H5Z"/><g class="chlopna"><path fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" d="M5 28H59L32 50Z"/><circle cx="32" cy="45" r="5" fill="#E4402F"/></g>`,
    kraslica: `<g class="vnutri" style="visibility:hidden"><circle cx="32" cy="34" r="12" fill="#FFD84A" stroke="${INK}" stroke-width="1.4"/><circle cx="28" cy="31" r="1.8" fill="${INK}"/><circle cx="37" cy="31" r="1.8" fill="${INK}"/><path fill="#F08A24" d="M29 35H36L32.500 40Z"/></g><path fill="#2F5BFF" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" d="M11 38 18 44 25 38 32 44 39 38 46 44 53 38C54 54 45 63 32 63S10 54 11 38Z"/><path d="M15 53H49" stroke="#fff" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/><g class="vrch"><path fill="#E4402F" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" d="M11 38C13 20 23 5 32 5S51 20 53 38L46 44 39 38 32 44 25 38 18 44Z"/><path d="M17 27 22 22 27 27 32 22 37 27 42 22 47 27" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="32" cy="13" r="2.4" fill="#FFC21A"/></g>`,
    kuriatko: `<path d="M27 56V63h4M37 56V63h4" fill="none" stroke="#F08A24" stroke-width="2.4" stroke-linecap="round"/><path fill="#FFD84A" stroke="${INK}" stroke-width="1.4" d="M14 40 8 34C10 48 16 58 32 58 46 58 52 48 48 38 53 24 44 16 36 17 26 18 25 28 27 36 22 40 18 41 14 40Z"/><path fill="#F2B824" d="M22 43C28 40 36 42 37 46 33 53 24 52 22 43Z"/><path fill="#F08A24" d="M48 25 57 28 48 32Z"/><circle cx="42" cy="25" r="2.2" fill="${INK}"/>`,
    kapusta: `<circle cx="32" cy="40" r="22" fill="#7DB04A" stroke="${INK}" stroke-width="1.6"/><path fill="#A9D06F" stroke="${INK}" stroke-width="1.2" d="M32 62C14 60 9 40 18 25 28 30 33 45 32 62ZM32 62C50 60 55 40 46 25 36 30 31 45 32 62Z"/><path fill="#CDE59B" stroke="${INK}" stroke-width="1.2" d="M18 25C22 14 42 14 46 25 42 38 22 38 18 25Z"/><path d="M32 18V34M32 26 25 21M32 27 39 21M29 58C27 46 24 36 19 30M35 58C37 46 40 36 45 30" fill="none" stroke="#F3F8E2" stroke-width="1.6" stroke-linecap="round"/>`,
    sud: `<g class="kap" style="visibility:hidden" transform="translate(16 8) scale(.5)"><circle cx="32" cy="40" r="22" fill="#7DB04A" stroke="${INK}" stroke-width="1.6"/><path fill="#A9D06F" stroke="${INK}" stroke-width="1.2" d="M32 62C14 60 9 40 18 25 28 30 33 45 32 62ZM32 62C50 60 55 40 46 25 36 30 31 45 32 62Z"/><path fill="#CDE59B" stroke="${INK}" stroke-width="1.2" d="M18 25C22 14 42 14 46 25 42 38 22 38 18 25Z"/><path d="M32 18V34M32 26 25 21M32 27 39 21M29 58C27 46 24 36 19 30M35 58C37 46 40 36 45 30" fill="none" stroke="#F3F8E2" stroke-width="1.6" stroke-linecap="round"/></g><path fill="#B9803F" stroke="${INK}" stroke-width="1.6" d="M14 24H50C55 36 55 50 50 63H14C9 50 9 36 14 24Z"/><path d="M24 25C21 38 21 50 24 62M32 25V62M40 25C43 38 43 50 40 62" fill="none" stroke="#7A4B2A" stroke-width="1.4"/><path d="M12 32H52M12 55H52" stroke="${INK}" stroke-width="4"/><g class="veko"><path fill="#D9A25C" stroke="${INK}" stroke-width="1.6" d="M11 18H53V25H11Z"/><path fill="${INK}" d="M28 14H36V18H28Z"/></g>`,
    tekvica: `<path fill="#4B7A35" d="M30 20C30 12 34 8 40 7L42 12C38 13 36 16 36 21Z"/><g stroke="#B4540C" stroke-width="1.3"><ellipse cx="14" cy="42" rx="12" ry="19" fill="#EE7A17"/><ellipse cx="50" cy="42" rx="12" ry="19" fill="#EE7A17"/><ellipse cx="24" cy="41" rx="13" ry="21" fill="#F58A22"/><ellipse cx="40" cy="41" rx="13" ry="21" fill="#F58A22"/><ellipse cx="32" cy="41" rx="11" ry="22" fill="#FF9A33"/></g><g class="svieti" fill="${INK}"><path d="M15 38 21 28 27 38ZM37 38 43 28 49 38ZM29 45 32 40 35 45ZM12 47 19 50 23 47 28 52 32 49 36 52 41 47 45 50 52 47C48 60 16 60 12 47Z"/></g>`,
    duch: `<path fill="#fff" stroke="${INK}" stroke-width="1.6" d="M12 62V28C12 13 20 4 32 4S52 13 52 28V62L45 56 39 62 32 56 25 62 19 56Z"/><ellipse cx="25" cy="25" rx="3" ry="4.4"/><ellipse cx="39" cy="25" rx="3" ry="4.4"/><ellipse cx="32" cy="37" rx="4" ry="5.6"/>`
  };
  // letiace vtáky zhora (64 × 40, letia doprava)
  const FLY = {
    sykorka: '<path fill="#3F78C9" d="M40 17C38 7 32 1 22 0L18 5 14 7 16 11 12 14C20 14 24 16 26 19L6 15 9 20 5 25 26 23C24 28 20 32 14 35L20 37 22 40C32 38 38 32 40 24Z"/><path fill="#F6D13A" d="M24 21C30 14 42 14 50 17L52 23C44 27 32 27 24 21Z"/><circle cx="52" cy="20" r="5.5" fill="#fff"/><path fill="#3F78C9" d="M47 18C48 13 56 13 57 18Z"/><path fill="#1E1C1D" d="M57 18 62 20 57 22Z"/>',
    lastovicka: '<path d="M60 20C52 16 46 16 40 17 36 8 26 2 14 0 22 6 26 12 27 18L4 12 16 20 4 28 27 22C26 28 22 34 14 40 26 38 36 32 40 23 46 24 52 24 60 20Z"/>',
    vrana: '<path d="M62 20 52 17C48 15 44 15 40 16 38 6 32 0 22 0L24 5 17 4 20 9 14 9C20 12 22 15 22 18L6 14 8 20 6 26 22 22C22 25 20 28 14 31L20 31 17 36 24 35 22 40C32 40 38 34 40 24 44 25 48 25 52 23Z"/>',
    netopier: '<path d="M32 14 28 8 27 14C20 4 10 4 0 10 6 12 8 18 8 24 12 20 17 20 20 26 23 22 27 24 32 34 37 24 41 22 44 26 47 20 52 20 56 24 56 18 58 12 64 10 54 4 44 4 37 14L36 8Z"/>'
  };
  const S = {
    zima: { sit: ['snehuliak', 'tucniak', 'sykorka'], fly: 'sykorka', fall: ['#fff'], pile: 'blob', main: '#fff', grain: '#C9D0DA' },
    jar: { sit: ['lastovicka', 'tulipan', 'zajac'], fly: 'lastovicka', fall: ['#F7B9CB', '#FBD9E3', '#fff'], pile: 'petal' },
    leto: { sit: ['zmrzlina', 'lopta', 'slnecnik', 'lastovicka'], fly: 'lastovicka', fall: ['#fff'], pile: 'blob', main: '#EBCB8E', grain: '#B98F4C', top: 'slnecnik' },
    jesen: { sit: ['vrana', 'jezko', 'hribik'], fly: 'vrana', fall: ['#D9622B', '#E9A22C', '#A63D2A', '#8A6B2D'], pile: 'leaf' },
    halloween: { sit: ['tekvica', 'duch', 'tekvica', 'vrana'], fly: 'netopier', fall: ['#D9622B', '#E9A22C', '#7A4B2A'], pile: 'leaf', top: 'tekvica' }
  }[season];
  // sviatok prepíše, čo sedí, padá a kopí sa
  const FEST = {
    silvester: { sit: ['raketa', 'raketa2', 'snehuliak', 'tucniak', 'snehuliak'], fly: '' },
    valentin: { sit: ['srdce', 'list', 'srdce', 'sykorka'], fall: ['#E4402F', '#F48BA8', '#C62A3C'], pile: 'heart', top: 'srdce' },
    velkanoc: { sit: ['kraslica', 'kuriatko', 'zajac'], top: 'kraslica' },
    zele: { sit: ['kapusta', 'sud', 'kapusta', 'jezko'], fall: ['#7DB04A', '#A9D06F', '#5C8F35'], pile: 'leaf', top: 'kapusta' }
  }[fest];
  if (FEST) Object.assign(S, FEST);

  const css = document.createElement('style');
  css.textContent = `
.sz-fall{position:fixed;inset:0;width:100%;height:100%;z-index:40;pointer-events:none}
.sz-sky{position:absolute;inset:0;z-index:0;pointer-events:none;opacity:0;transition:opacity 1.5s}.sz-sky.on{opacity:1}
.sz-sky svg{position:absolute;left:58%;top:44px;width:clamp(118px,13vw,190px);aspect-ratio:1;overflow:visible}
.sz-sky .otoc{transform-origin:0 0;animation:sz-toc 60s linear infinite}@keyframes sz-toc{to{transform:rotate(360deg)}}
.sz-santa{position:fixed;left:0;top:0;z-index:42;width:clamp(190px,24vw,300px);aspect-ratio:230/68;pointer-events:none}.sz-santa svg{width:100%;height:100%;overflow:visible;display:block}
.sz-santa .n1,.sz-santa .n2{transform-box:fill-box;transform-origin:50% 0;animation:sz-cval .3s ease-in-out infinite alternate}.sz-santa .n2{animation-direction:alternate-reverse}
@keyframes sz-cval{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
.sz-dar{position:fixed;top:0;z-index:42;width:28px;height:28px;pointer-events:none}.sz-dar svg{width:100%;height:100%;overflow:visible;display:block}
.sz-btn{position:relative;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.hero .sub .sz-btn{margin-top:38px}.pcard ul:has(+.sz-btn){margin-bottom:44px}
.sz-pile{position:absolute;left:-6px;top:-34px;pointer-events:auto}
.sz-pet{position:absolute;width:1em;height:1em;font-size:max(38px,.62em);cursor:pointer;line-height:0;letter-spacing:0;transform-origin:50% 100%;-webkit-tap-highlight-color:transparent}
.sz-at{position:absolute;width:0;height:0}.sz-at .sz-pet{left:-.5em;bottom:-1px}
.sz-pet svg{width:100%;height:100%;overflow:visible;display:block}
.sz-kopia{position:fixed;z-index:42;margin:0;pointer-events:none}.sz-kopia svg{width:100%;height:100%;overflow:visible;display:block}.sz-pet.dole svg{overflow:hidden}
.sz-bub{position:fixed;white-space:nowrap;z-index:42;padding:7px 11px;border-radius:12px;background:#fff;color:${INK};border:1.5px solid ${INK};font:800 14px/1 Arch,sans-serif;pointer-events:none}
.sz-pet.hop{animation:sz-hop .6s}
.sz-pet.svieti .svieti{fill:#FFE14A;filter:drop-shadow(0 0 5px #FFB800)}
.sz-fly{position:fixed;left:0;top:0;z-index:41;width:46px;height:30px;pointer-events:none;color:${INK}}
.sz-fly svg{width:100%;height:100%;overflow:visible;fill:currentColor;stroke:${STONE};stroke-width:1.6;paint-order:stroke;animation:sz-flap .32s ease-in-out infinite alternate}
@keyframes sz-flap{to{transform:scaleY(.45)}}
@keyframes sz-hop{30%{transform:translateY(-38%) rotate(-9deg) scaleY(1.08)}60%{transform:translateY(0) scale(1.12,.86)}80%{transform:translateY(-8%) rotate(4deg)}}
@media (prefers-reduced-motion:reduce){.sz-pet.hop,.sz-sky .otoc{animation:none!important}}`;
  document.head.appendChild(css);
  const svg = (inner, vb = '0 0 64 64') => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;

  // ---------- jeden kúsok (vločka, lupienok, list, páperie) ----------
  const shape = (g, kind, r) => {
    g.beginPath();
    if (kind === 'petal') { g.ellipse(0, 0, r, r * .62, 0, 0, 7); g.fill(); return; }
    if (kind === 'heart') { g.moveTo(0, r * 1.1); g.bezierCurveTo(-r * 2, -r * .3, -r * .9, -r * 1.5, 0, -r * .45); g.bezierCurveTo(r * .9, -r * 1.5, r * 2, -r * .3, 0, r * 1.1); g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = .7; g.stroke(); return; }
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
  const make = () => {
    const m = W < 700 ? 1 : 1.9, snow = season === 'zima' && flake === 'dot', n = Math.round(22 * m * (snow ? 1 : season === 'leto' ? .4 : .6));
    return [...Array(n)].map(() => ({ x: rnd(0, W), y: rnd(-H, H), r: flake === 'dot' ? rnd(1.4, 3.6) : rnd(3.5, 6), v: rnd(22, 55), a: rnd(0, 6), s: snow ? 0 : rnd(-1.4, 1.4), p: rnd(0, 6), c: pick(S.fall) }));
  };
  if (!reduce) {
    const c = document.createElement('canvas'); c.className = 'sz-fall'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c); fc = c.getContext('2d');
    const size = () => { W = innerWidth; H = c.clientHeight; c.width = W * DPR; c.height = H * DPR; };
    size(); addEventListener('resize', size);
    bits = make();
  }
  // ohňostroj: raketa vyletí a rozprskne sa do lúčov ako hviezda z loga
  let fire = [], next = 1;
  const drawFire = dt => {
    if ((next -= dt) < 0) {
      next = rnd(.5, 1.5); if (top() < .5 && Math.random() > .05) next = 1.5;
      else for (let i = Math.random() < .3 ? 2 : 1; i--;) fire.push({ x: rnd(.1, .9) * W, y: rnd(.1, .42) * H, t: -rnd(.7, .95), R: rnd(55, W < 700 ? 95 : 150), n: pick([12, 16, 20]), a: rnd(0, 6), c: pick(['#2F5BFF', '#FFC21A', '#E4402F', '#fff']) });
    }
    fire = fire.filter(f => (f.t += dt) < 1.5);
    fc.lineCap = 'round';
    fire.forEach(f => {
      fc.save(); fc.shadowColor = 'rgba(30,28,29,.35)'; fc.shadowBlur = 2 * DPR; fc.strokeStyle = fc.fillStyle = f.c;
      if (f.t < 0 && !f.ticho) { const y = f.y + (H - f.y) * f.t * f.t * 1.3; fc.lineWidth = 2.6; fc.beginPath(); fc.moveTo(f.x, y); fc.lineTo(f.x, y + 20 * -f.t + 6); fc.stroke(); }
      else if (f.t > 0) {
        const k = f.t / 1.5, far = f.R * (1 - (1 - k) ** 3), near = f.R * k ** 1.5 * .95; fc.globalAlpha = 1 - k ** 3; fc.lineWidth = 3.4 * (1 - k) + .8;
        for (let i = 0; i < f.n; i++) { const q = f.a + i * 6.2832 / f.n, l = i % 2 ? .72 : 1, c = Math.cos(q) * l, s = Math.sin(q) * l, g = 34 * k * k; fc.beginPath(); fc.moveTo(f.x + c * near, f.y + s * near + g * .6); fc.lineTo(f.x + c * far, f.y + s * far + g); fc.stroke(); }
      }
      fc.restore();
    });
  };
  // naplno len na úvode, nižšie na stránke ostane asi 5 %
  const top = () => Math.max(0, Math.min(1, 1.5 - scrollY / (innerHeight * .5)));
  const drawBits = (dt, t) => {
    const vis = top(), keep = Math.max(1, Math.round(bits.length * .05));
    fc.setTransform(DPR, 0, 0, DPR, 0, 0); fc.clearRect(0, 0, W, H);
    const one = (b, sm) => {
      fc.save(); fc.translate(b.x, b.y); fc.rotate(b.a); fc.fillStyle = b.c;
      if (season === 'leto' && !sm) fluff(fc, b.r * 1.7);
      else { if (season === 'zima') { fc.shadowColor = 'rgba(30,28,29,.35)'; fc.shadowBlur = 2 * DPR; } shape(fc, flake, b.r); }
      fc.restore();
    };
    bits.forEach((b, i) => {
      b.y += b.v * dt; b.x += Math.sin(t / 1400 + b.p) * 16 * dt; b.a += b.s * dt;
      if (b.y > H + 12) { b.y = -12; b.x = rnd(0, W); }
      const al = i < keep ? 1 : vis;
      if (al) { fc.globalAlpha = al; one(b); }
    });
    fc.globalAlpha = 1;
    if (fest === 'silvester') drawFire(dt);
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
  const fly = (x, y, dir = Math.random() < .5 ? 1 : -1, kind = S.fly) => {
    if (reduce || document.hidden) return;
    const e = document.createElement('span'); e.className = 'sz-fly'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = svg(FLY[kind], '0 0 64 40'); document.body.appendChild(e);
    const w = innerWidth, x0 = x ?? (dir > 0 ? -60 : w + 60), y0 = y ?? rnd(.15, .6) * innerHeight, x1 = dir > 0 ? w + 80 : -80, y1 = y0 - rnd(60, 260);
    const bat = kind === 'netopier';
    e.animate([...Array(9)].map((_, i) => { const k = i / 8, yy = y0 + (y1 - y0) * k + Math.sin(k * 9) * (bat ? 42 : 20);
      return { transform: `translate(${x0 + (x1 - x0) * k}px,${yy}px) rotate(${bat ? Math.sin(k * 9) * 14 : -12 * dir}deg) scaleX(${dir})` }; }), { duration: Math.abs(x1 - x0) / (w < 700 ? .16 : .3) }).onfinish = () => e.remove();
  };
  const flock = () => { const n = top() || Math.random() < .05 ? 1 + (Math.random() * 3 | 0) : 0, d = Math.random() < .5 ? 1 : -1, y = rnd(.2, .6) * innerHeight; for (let i = 0; i < n; i++) setTimeout(() => fly(undefined, y + rnd(-40, 40), d), i * 260); setTimeout(flock, rnd(14000, 28000)); };
  if (!reduce && S.fly) setTimeout(flock, 5000);

  // ---------- Santa so sobmi ----------
  const deer = (x, nose) => `<g transform="translate(${x} 0)"><g stroke="#5B3A22" stroke-width="3" stroke-linecap="round" fill="none"><g class="n1"><path d="M12 38 8 54"/></g><g class="n2"><path d="M16 38 14 54"/></g><g class="n2"><path d="M32 38 32 54"/></g><g class="n1"><path d="M36 38 38 54"/></g></g><path fill="#8A5A35" d="M8 34C6 26 14 23 22 24L33 23 40 9 50 11 53 16 47 19 43 34C38 42 14 43 8 34ZM8 30 3 24 10 26Z"/><path d="M41 10C36 6 35 1 37 -5M36.500 2 31 -2M44 10C44 5 47 1 51 -3M46 4 52 4" stroke="#5B3A22" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M34 24 42 34" stroke="#D8332A" stroke-width="3"/><circle cx="46" cy="13.500" r="1.300" fill="${INK}"/><circle cx="53" cy="15.500" r="${nose ? 3 : 1.800}" fill="${nose ? '#E4402F' : INK}"/></g>`;
  const SANTA = `<g stroke-linejoin="round"><path fill="#A9794B" stroke="${INK}" stroke-width="1.200" d="M12 32C2 14 12 2 24 6L27 1 31 7C42 8 42 22 36 34Z"/><path fill="#D8332A" stroke="${INK}" stroke-width="1.200" d="M36 40C34 24 42 17 51 17 61 17 66 26 65 40Z"/><path fill="#fff" d="M46 18H52V40H46Z"/><circle cx="54" cy="11" r="7" fill="#F1C6A2"/><path fill="#fff" d="M48 11C48 23 56 27 61 19 62 15 60 13 58 13 54 15 50 14 48 11Z"/><path fill="#D8332A" d="M46 7C46 -3 54 -7 62 -3L60 5Z"/><path d="M46 7 61 5" stroke="#fff" stroke-width="3.600" stroke-linecap="round"/><circle cx="44" cy="0" r="3" fill="#fff"/><path fill="#D8332A" d="M49 -4 43 -1 46 6Z"/><circle cx="57" cy="10" r="1.200" fill="${INK}"/><path d="M56 25 70 28" stroke="#D8332A" stroke-width="6" stroke-linecap="round"/><circle cx="72" cy="28" r="3" fill="${INK}"/><path fill="#2F5BFF" stroke="${INK}" stroke-width="1.200" d="M4 22C2 40 10 50 24 50H68C80 50 86 42 85 28L78 30C77 36 72 37 66 37H32C22 37 16 32 14 20Z"/><path d="M8 58H76C86 58 91 53 88 46M24 50V58M64 50V58" fill="none" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/></g><path d="M73 28C96 34 116 26 140 29S180 30 202 29" fill="none" stroke="${INK}" stroke-width="1.200"/>${deer(104)}${deer(168, 1)}`;
  const GIFT = `<path d="M4 24H60V62H4Z" fill="#2F5BFF"/><path d="M1 16H63V28H1Z" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M27 16H37V62H27Z" fill="#D8332A"/><path d="M32 16C18 16 14 2 23 2 30 2 32 10 32 16 32 10 34 2 41 2 50 2 46 16 32 16Z" fill="none" stroke="#D8332A" stroke-width="5"/>`;
  let trip = 0;
  const santa = () => {
    if (!document.hidden && (top() || Math.random() < .05)) {
      const e = document.createElement('span'), dir = trip++ % 2 ? -1 : 1; e.className = 'sz-santa'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = svg(SANTA, '0 -8 230 68'); document.body.appendChild(e);
      const w = innerWidth, me = e.offsetWidth, y = rnd(.09, .2) * innerHeight, ms = (w + me) / (w < 700 ? .1 : .19), x0 = dir > 0 ? -me : w, x1 = dir > 0 ? w : -me;
      e.animate([...Array(25)].map((_, i) => { const k = i / 24; return { transform: `translate(${x0 + (x1 - x0) * k}px,${y + Math.sin(k * 12) * 13}px) rotate(${Math.cos(k * 12) * 4 * dir}deg) scaleX(${dir})` }; }), { duration: ms }).onfinish = () => e.remove();
      if (dir < 0) { // každý druhý let zhodí darček, najradšej na „Napíš mi“
        const b = piles[0]?.btn.getBoundingClientRect(), on = b && b.top > y + 120 && b.bottom < innerHeight, gx = on ? b.left + b.width * .3 : rnd(.25, .7) * w;
        setTimeout(() => drop(gx, y + 40, on ? b.top - 30 : innerHeight + 40, on), ms * (x0 + me * .8 - gx) / (x0 - x1));
      }
    }
    setTimeout(santa, trip % 2 ? 17000 : 26000);
  };
  const drop = async (x, y0, y1, stay) => {
    const g = document.createElement('span'), h = y1 - y0, s0 = scrollY; g.className = 'sz-dar'; g.setAttribute('aria-hidden', 'true'); g.style.left = x - 14 + 'px'; g.innerHTML = svg(GIFT); document.body.appendChild(g);
    const at = (y, a, o) => ({ transform: `translateY(${y}px) rotate(${a}deg)`, ...o });
    await g.animate([...Array(13)].map((_, i) => { const k = i / 12; return at(y0 + h * k * k, Math.sin(k * 8) * 22 * (1 - k)); }), { duration: Math.sqrt(h) * 62, fill: 'forwards' }).finished;
    if (!stay || Math.abs(scrollY - s0) > 4) return g.remove();
    const off = () => { g.style.marginTop = s0 - scrollY + 'px'; }; addEventListener('scroll', off, { passive: true }); // leží na tlačidle, aj keď sa stránka posúva
    await g.animate([at(y1, 0), at(y1 - 26, -10), at(y1, 0), at(y1 - 8, 5), at(y1, 0)], { duration: 620, fill: 'forwards' }).finished;
    await g.animate([at(y1, 0, { opacity: 1 }), at(y1, 0, { opacity: 1, offset: .92 }), at(y1, 0, { opacity: 0 })], { duration: 8000, fill: 'forwards' }).finished;
    removeEventListener('scroll', off); g.remove();
  };
  if (fest === 'vianoce' && !reduce) setTimeout(santa, 2500);

  // ---------- slnko cez deň, mesiac v noci ----------
  const burst = (x, y, d, c) => `<g transform="translate(${x} ${y})" style="color:${c}"><g class="otoc"><use href="#st" x="${-d / 2}" y="${-d / 2}" width="${d}" height="${d}"/></g></g>`;
  const [rise, set] = season === 'zima' ? [7, 16] : season === 'leto' ? [5, 21] : [6, 19], hour = new Date().getHours(), day = hour >= rise && hour < set;
  const sky = document.createElement('div'); sky.className = 'sz-sky'; sky.setAttribute('aria-hidden', 'true');
  sky.innerHTML = svg(day ? burst(0, 0, 100, season === 'leto' ? '#FFC21A' : '#2F5BFF') + '<circle r="17" fill="#fff"/>'
    : `<path fill="${INK}" d="M8 -38A38 38 0 1 0 36 16 30 30 0 0 1 8 -38Z"/>` + burst(24, -14, 26, '#2F5BFF') + burst(43, -36, 12, '#fff'), '-50 -50 100 100');
  document.querySelector('.hero')?.prepend(sky); requestAnimationFrame(() => requestAnimationFrame(() => sky.classList.add('on')));

  // ---------- čo postavička spraví po ťuknutí ----------
  const EN = document.documentElement.lang === 'en', wait = ms => new Promise(f => setTimeout(f, ms));
  const flip = e => e.firstChild.style.transform ? -1 : 1;
  const run = (el, frames, duration, o) => el.animate(frames, { duration, easing: 'linear', ...o }).finished;
  const part = (e, c) => e.querySelector('.' + c);
  // voľná kópia nad stránkou, aby mohla odletieť z nadpisu a nič ju neorezalo
  const copy = e => {
    const r = e.getBoundingClientRect(), c = document.createElement('span'); c.className = 'sz-kopia'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = e.innerHTML;
    c.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;color:${getComputedStyle(e).color}`;
    document.body.appendChild(c); e.style.visibility = 'hidden'; return [c, r];
  };
  const back = async (e, ms) => { await wait(ms); e.style.visibility = ''; await run(e, [{ transform: 'scale(0)' }, { transform: 'scale(1.15)', offset: .7 }, { transform: 'none' }], 420, { easing: 'ease-out' }); };
  const say = (e, t, ms = 1300) => {
    const r = e.getBoundingClientRect(), b = document.createElement('span'); b.className = 'sz-bub'; b.setAttribute('aria-hidden', 'true'); b.textContent = t;
    document.body.appendChild(b);
    b.style.left = Math.max(8, Math.min(innerWidth - b.offsetWidth - 8, r.left + r.width / 2)) + 'px'; b.style.top = Math.max(6, r.top - 34) + 'px';
    run(b, [{ transform: 'scale(0)', opacity: 1 }, { transform: 'scale(1)', offset: .15 }, { transform: 'scale(1)', opacity: 1, offset: .75 }, { transform: 'translateY(-14px)', opacity: 0 }], ms).then(() => b.remove());
  };
  // oblúk pod gravitáciou: n snímok od nuly po (dx, dy), vrchol o „up“ px vyššie
  const arc = (dx, dy, up, rot, n = 16) => [...Array(n + 1)].map((_, i) => { const k = i / n, a = 2 * (up + Math.max(0, -dy)), y = -a * 2 * k * (1 - k) + dy * k * k; return { transform: `translate(${dx * k}px,${y}px) rotate(${rot * k}deg)` }; });
  const bird = async (e, k) => {
    if (k === 'vrana') say(e, EN ? 'caw!' : 'krá!');
    const r = e.getBoundingClientRect(); fly(r.left, r.top, flip(e), k); e.style.visibility = 'hidden'; await wait(6500);
    const t = e.getBoundingClientRect();
    if (t.top > 0 && t.bottom < innerHeight) { // priletí späť a sadne si
      const c = document.createElement('span'), d = flip(e), x = d > 0 ? -60 : innerWidth + 60; c.className = 'sz-fly'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = svg(FLY[k], '0 0 64 40'); document.body.appendChild(c);
      await run(c, [{ transform: `translate(${x}px,${t.top - 150}px) rotate(${14 * d}deg) scaleX(${d})` }, { transform: `translate(${t.left}px,${t.top + 6}px) rotate(0deg) scaleX(${d})` }], 1500, { easing: 'ease-out' }); c.remove();
    }
    await back(e, 0);
  };
  const launch = async e => { // zapáli sa, vyletí a vybuchne na ohňostroj
    const [c, r] = copy(e), y = Math.max(70, r.top - innerHeight * .42), d = rnd(-30, 30);
    await run(c, [...Array(13)].map((_, i) => ({ transform: `translate(${i % 2 ? 2.5 : -2.5}px,${i % 3 ? 0 : -2}px)` })), 650);
    c.firstChild.insertAdjacentHTML('afterbegin', '<path fill="#FFC21A" d="M23 52 32 84 41 52Z"/><path fill="#E4402F" d="M27 52 32 72 37 52Z"/>');
    await run(c, [{ transform: 'none' }, { transform: `translate(${d}px,${y - r.top}px) rotate(${d / 3}deg)` }], 750, { easing: 'cubic-bezier(.5,0,.9,.7)' }); c.remove();
    ['#FFC21A', '#2F5BFF', '#E4402F'].forEach((q, i) => fire.push({ x: r.left + r.width / 2 + d + [0, -34, 34][i], y: y + [0, 26, 20][i], t: i ? -.12 * i : 0, R: i ? 70 : 125, n: 16, a: rnd(0, 6), c: q, ticho: true }));
    await back(e, 5000);
  };
  const ACT = {
    raketa: launch, raketa2: launch,
    kuriatko(e) { say(e, EN ? 'cheep!' : 'píp!'); return ACT.jezko(e); },
    async srdce(e) { // zabúcha a rozprskne sa na malé srdiečka
      const [c, r] = copy(e), b = v => ({ transform: `scale(${v})` });
      await run(c, [b(1), b(1.25), b(1), b(1.35), b(.95), b(1.6)], 900, { easing: 'ease-in-out' }); c.remove();
      for (let i = 0; i < 12; i++) {
        const p = document.createElement('span'), z = rnd(12, 22), q = i / 12 * 6.2832, R = rnd(60, 120); p.className = 'sz-kopia'; p.setAttribute('aria-hidden', 'true'); p.innerHTML = svg(ART.srdce);
        p.style.cssText = `left:${r.left + r.width / 2 - z / 2}px;top:${r.top + r.height / 2 - z / 2}px;width:${z}px;height:${z}px`; document.body.appendChild(p);
        const x = Math.cos(q) * R, y = Math.sin(q) * R;
        run(p, [{ transform: 'scale(.4)', opacity: 1 }, { transform: `translate(${x}px,${y}px) scale(1)`, opacity: 1, offset: .55 }, { transform: `translate(${x * 1.15}px,${y + 60}px) scale(.8)`, opacity: 0 }], rnd(1000, 1500), { easing: 'ease-out' }).then(() => p.remove());
      }
      await back(e, 3000);
    },
    async list(e) { // otvorí sa a vyletí z neho srdce
      const f = part(e, 'chlopna'), h = part(e, 'srdiecko'), m = 'translate(18px,26px) scale(.44)'; f.style.transformOrigin = '32px 28px';
      await run(f, [{ transform: 'none' }, { transform: 'scaleY(-.9)' }], 350, { fill: 'forwards' });
      await run(h, [{ transform: m, opacity: 1 }, { transform: 'translate(12px,-22px) scale(.62)', opacity: 1, offset: .4 }, { transform: 'translate(18px,-60px) scale(.7)', opacity: 1, offset: .8 }, { transform: 'translate(10px,-95px) scale(.8)', opacity: 0 }], 1900, { easing: 'ease-out' });
      await run(f, [{ transform: 'scaleY(-.9)' }, { transform: 'none' }], 300); f.getAnimations().forEach(a => a.cancel());
    },
    async kraslica(e) { // praskne a vykukne kuriatko
      const v = part(e, 'vrch'), k = part(e, 'vnutri'), t = v => ({ transform: v });
      await run(e, [t('none'), t('rotate(-12deg)'), t('rotate(12deg)'), t('rotate(-9deg)'), t('rotate(9deg)'), t('none')], 600);
      k.style.visibility = 'visible';
      const up = [run(v, [t('none'), t('translate(5px,-36px) rotate(18deg)')], 300, { easing: 'ease-out', fill: 'forwards' }), run(k, [t('none'), t('translateY(-9px)')], 300, { easing: 'ease-out', fill: 'forwards' })];
      await Promise.all(up); say(e, EN ? 'cheep!' : 'píp!');
      await run(k, [t('translateY(-9px)'), t('translateY(-9px) rotate(5deg)'), t('translateY(-9px) rotate(-5deg)'), t('translateY(-9px)')], 1300);
      await Promise.all([run(v, [t('translate(5px,-36px) rotate(18deg)'), t('none')], 260, { easing: 'ease-in' }), run(k, [t('translateY(-9px)'), t('none')], 220)]);
      [v, k].forEach(x => x.getAnimations().forEach(a => a.cancel())); k.style.visibility = 'hidden';
    },
    async kapusta(e) { // skotúľa sa z nadpisu a spadne
      const [c, r] = copy(e), d = r.left + r.width / 2 < innerWidth / 2 ? 1 : -1;
      await run(c, [{ transform: 'none' }, { transform: `translateX(${d * 70}px) rotate(${d * 190}deg)` }], 700, { easing: 'ease-in' });
      c.style.left = r.left + d * 70 + 'px'; await run(c, arc(d * 110, innerHeight - r.top + 80, 24, d * 620).map(f => ({ transform: f.transform.replace(/rotate\((.*)deg\)/, (_, a) => `rotate(${+a + d * 190}deg)`) })), 1100); c.remove(); await back(e, 5000);
    },
    async sud(e) { // odskočí veko a z kvasnej kapusty vyletí hlávka
      const v = part(e, 'veko'), k = part(e, 'kap'), hop = (up, rot) => [...Array(17)].map((_, i) => { const q = i / 16, y = -4 * up * q * (1 - q); return [y, rot * q]; });
      await run(e, [{ transform: 'none' }, { transform: 'scale(1.1,.88)' }, { transform: 'none' }], 260);
      k.style.visibility = 'visible'; v.style.transformOrigin = '32px 21px'; k.style.transformOrigin = '0 0';
      await Promise.all([run(v, hop(78, 360).map(([y, a]) => ({ transform: `translateY(${y}px) rotate(${a}deg)` })), 1150), run(k, hop(52, 0).map(([y]) => ({ transform: `translate(16px,${8 + y}px) scale(.5)` })), 950)]);
      k.style.visibility = 'hidden'; say(e, 'kysué, ale veseué!', 3000); await run(e, [{ transform: 'none' }, { transform: 'scale(1.08,.9)' }, { transform: 'none' }], 200);
    },
    vrana: bird, lastovicka: bird, sykorka: bird,
    async lopta(e) { // vystrelí z obrazovky
      const [c, r] = copy(e), d = r.left + r.width / 2 < innerWidth / 2 ? 1 : -1, dx = d > 0 ? innerWidth - r.left + 90 : -r.right - 90;
      await run(c, [{ transform: 'none' }, { transform: 'scale(1.2,.75) translateY(12%)' }], 110);
      await run(c, arc(dx, -60, 150, d * 900), 850); c.remove(); await back(e, 5000);
    },
    async tucniak(e) { // zoskočí a padne dole
      const [c, r] = copy(e), d = flip(e);
      await run(c, [{ transform: 'none' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }, { transform: 'none' }], 380);
      await run(c, arc(d * 90, innerHeight - r.top + 80, 70, d * 400), 1300); c.remove(); await back(e, 5000);
    },
    async zmrzlina(e) { // kopčeky vyletia a spadnú naspäť do kornútka
      const k = [...e.querySelectorAll('.kop')], up = [52, 66, 88], dx = [-13, 13, 0];
      run(e, [{ transform: 'none' }, { transform: 'scale(1.12,.84)' }, { transform: 'none' }], 260);
      await Promise.all(k.map((g, i) => run(g, [...Array(17)].map((_, n) => { const q = n / 16, h = 4 * q * (1 - q); return { transform: `translate(${dx[i] * h}px,${-up[i] * h}px)` }; }), 900 + i * 170, { delay: 90 })));
      await run(e, [{ transform: 'none' }, { transform: 'scale(1.14,.82)' }, { transform: 'none' }], 240);
    },
    async jezko(e) { // rozbehne sa a ujde
      const [c, r] = copy(e), d = flip(e), dx = d > 0 ? innerWidth - r.left + 80 : -r.right - 80, n = Math.max(8, 2 * Math.round(Math.abs(dx) / 34));
      await run(c, [{ transform: 'none' }, { transform: `translateX(${-d * 9}px) scale(.88,1.06)` }], 260, { easing: 'ease-out' });
      await run(c, [...Array(n + 1)].map((_, i) => ({ transform: `translate(${dx * i / n}px,${i % 2 ? -5 : 0}px) rotate(${i % 2 ? -d * 6 : d * 3}deg)` })), Math.abs(dx) * 2.6 + 200, { easing: 'ease-in' }); c.remove(); await back(e, 5000);
    },
    async snehuliak(e) { // hlava sa skotúľa a vyskočí naspäť
      const h = part(e, 'hlava'); h.style.transformOrigin = '32px 27px';
      await run(h, [{ transform: 'none' }, { transform: 'translate(12px,1px) rotate(50deg)', offset: .25 }, { transform: 'translate(24px,25px) rotate(150deg)', offset: .55 }, { transform: 'translate(46px,25px) rotate(360deg)' }], 900, { easing: 'ease-in', fill: 'forwards' });
      await wait(700);
      await run(h, [...Array(13)].map((_, i) => { const q = i / 12; return { transform: `translate(${46 * (1 - q)}px,${25 * (1 - q) - 150 * q * (1 - q)}px) rotate(${360 * (1 - q)}deg)` }; }), 650);
      h.getAnimations().forEach(a => a.cancel()); await run(e, [{ transform: 'none' }, { transform: 'scale(1.1,.88)' }, { transform: 'none' }], 220);
    },
    async zajac(e) { // salto na iné miesto na nadpise
      const at = e.parentNode, old = e.getBoundingClientRect().left; let i = 0, x;
      do { at.style.left = at.spot(); x = e.getBoundingClientRect().left; } while (Math.abs(x - old) < 50 && ++i < 12);
      const d = x > old ? 1 : -1, up = e.offsetHeight * 1.9;
      e.style.transformOrigin = '50% 50%';
      await run(e, [...Array(17)].map((_, n) => { const q = n / 16; return { transform: `translate(${(old - x) * (1 - q)}px,${-4 * up * q * (1 - q)}px) rotate(${d * 360 * q}deg)` }; }), 850);
      e.style.transformOrigin = ''; await run(e, [{ transform: 'scale(1.16,.8)' }, { transform: 'none' }], 200);
    },
    async tulipan(e) { // rozvinie sa a lupienky odfúkne vietor
      const k = part(e, 'kvet'); k.style.transformOrigin = '32px 34px';
      await run(k, [{ transform: 'none' }, { transform: 'scale(1.5,1.08)' }], 420, { easing: 'ease-out', fill: 'forwards' });
      const r = k.getBoundingClientRect(); k.style.opacity = 0;
      for (let i = 0; i < 8; i++) {
        const p = document.createElement('span'), z = r.width / 3; p.className = 'sz-kopia'; p.setAttribute('aria-hidden', 'true');
        p.style.cssText = `left:${r.left + rnd(0, r.width - z)}px;top:${r.top + rnd(0, r.height / 2)}px;width:${z}px;height:${z * .62}px;border-radius:60% 40% 60% 40%;background:${i % 2 ? '#E8537A' : '#F48BA8'}`; document.body.appendChild(p);
        const y = rnd(-120, 40), w = innerWidth - r.left + 60;
        run(p, [...Array(13)].map((_, n) => { const q = n / 12; return { transform: `translate(${w * q * q}px,${y * q + Math.sin(q * 9 + i) * 18 * q}px) rotate(${q * 620}deg)` }; }), rnd(1500, 2300)).then(() => p.remove());
      }
      await wait(2600); k.getAnimations().forEach(a => a.cancel()); k.style.opacity = '';
      await run(k, [{ transform: 'scale(0)' }, { transform: 'scale(1.12)', offset: .75 }, { transform: 'none' }], 700);
    },
    async slnecnik(e) { // roztočí sa ako vrtuľa a vyletí hore
      const [c, r] = copy(e), v = part(c, 'vrtula'); v.style.transformOrigin = '32px 20px';
      run(v, [{ transform: 'none' }, { transform: 'rotate(2880deg)' }], 2400, { easing: 'cubic-bezier(.5,0,.8,.6)', fill: 'forwards' });
      await wait(700);
      await run(c, [{ transform: 'none' }, { transform: `translate(10px,${-r.bottom * .35}px) rotate(8deg)`, offset: .5 }, { transform: `translate(-6px,${-r.bottom - 60}px) rotate(-5deg)` }], 1500, { easing: 'ease-in' }); c.remove(); await back(e, 5000);
    },
    async hribik(e) { // schová sa do zeme, vykukne a vylezie
      const g = e.firstChild.querySelectorAll(':scope > *'), all = (f, ms) => Promise.all([...g].map(x => run(x, f, ms, { easing: 'ease-in-out', fill: 'forwards' }))), y = v => ({ transform: `translateY(${v}px)` });
      e.classList.add('dole');
      await all([y(0), y(-5), y(66)], 480); await wait(1800);
      await all([y(66), y(38)], 350); await wait(700); await all([y(38), y(66)], 220); await wait(700);
      await all([y(66), y(-4), y(0)], 480);
      g.forEach(x => x.getAnimations().forEach(a => a.cancel())); e.classList.remove('dole');
    },
    async duch(e) { // zmizne a vyskočí na inom nadpise
      await run(e, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-60%) scale(1.15)', opacity: 0 }], 650, { easing: 'ease-in' });
      e.style.visibility = 'hidden';
      const here = e.closest('h2'), mid = here.getBoundingClientRect().top, free = heads().filter(h => !h.querySelector('.sz-pet')).sort((a, b) => Math.abs(a.getBoundingClientRect().top - mid) - Math.abs(b.getBoundingClientRect().top - mid));
      if (free[0]) sit(free[0], e.parentNode);
      await wait(500); say(e, EN ? 'boo!' : 'bú!'); await back(e, 0);
    }
  };

  // ---------- postavičky na náhodných nadpisoch ----------
  const CAP = .686; // výška verzálok fontu Archivo
  const heads = () => [...document.querySelectorAll('.head h2')];
  // kotva v jednotkách písma nadpisu, nech postavička sedí aj po zmene šírky okna
  const sit = (h, at) => {
    h.style.position = 'relative';
    const fs = parseFloat(getComputedStyle(h).fontSize), probe = document.createElement('span'); probe.style.cssText = 'display:inline-block;width:0;height:0'; h.appendChild(probe);
    const cap = probe.offsetTop - fs * CAP; probe.remove();
    const rg = document.createRange(); rg.selectNodeContents(h); const rs = [...rg.getClientRects()], w = rs.length ? rs[rs.length - 1].width : h.offsetWidth, half = Math.max(38, fs * .62) / 2;
    at.spot = () => (rnd(half, Math.max(half, w - half)) / fs).toFixed(3) + 'em';
    at.style.left = at.spot(); at.style.top = (cap / fs).toFixed(3) + 'em'; h.appendChild(at);
  };
  const place = () => {
    const mix = a => a.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(v => v[1]);
    const kinds = fest === 'silvester' ? S.sit : mix(S.sit); // raketky majú na Silvestra istotu
    mix(heads()).slice(0, 5).forEach((h, i) => {
      const kind = kinds[i % kinds.length], e = document.createElement('span'), at = document.createElement('span'); at.className = 'sz-at';
      e.className = 'sz-pet'; e.dataset.kto = kind; e.setAttribute('aria-hidden', 'true'); e.innerHTML = svg(ART[kind]); at.appendChild(e);
      if (Math.random() < .5 && kind !== 'zajac') e.firstChild.style.transform = 'scaleX(-1)';
      sit(h, at);
      let busy = false;
      e.addEventListener('click', async () => {
        if (kind === 'tekvica') { e.classList.toggle('svieti'); e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop'); return; }
        if (busy || reduce) return;
        busy = true; try { await ACT[kind](e, kind); } finally { e.style.visibility = ''; busy = false; }
      });
    });
  };
  (document.fonts?.ready || Promise.resolve()).then(place);
})();
