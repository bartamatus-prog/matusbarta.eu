/* Kontaktný formulár: poskladá správu a otvorí ju v Gmaile alebo v mailovej appke.
   Nič sa neposiela na žiadny server. Bez JS ostávajú obyčajné mailto odkazy. */
(() => {
  'use strict';
  if (!window.HTMLDialogElement) return;
  const EN = document.documentElement.lang === 'en';
  const TO = 'barta.matus@gmail.com';
  const L = EN ? {
    h: 'Get in touch', p: 'Shoots from €110. I will reply by email.', name: 'Your name', what: 'What do you want to shoot?',
    opts: ['Portrait', 'Fashion / editorial', 'Merch / product', 'Campaign / poster', 'Concert / event', 'Something else'],
    when: 'When (optional)', whenP: 'e.g. mid-January', msg: 'Message', msgP: 'What the photos are for, how many people, where…',
    gmail: 'Open in Gmail', app: 'Open in mail app', copy: 'Copy message', copied: 'Copied ✓', copyFail: 'Copying failed',
    note: 'The message opens ready to go, you just press Send. No Gmail? Copy it and send it to', close: 'Close', subj: 'Photo shoot', call: 'or call'
  } : {
    h: 'Napíš mi', p: 'Fotenie od 110 €. Odpíšem ti na e-mail.', name: 'Tvoje meno', what: 'Čo chceš fotiť?',
    opts: ['Portrét', 'Fashion / editorial', 'Merch / produkt', 'Kampaň / plagát', 'Koncert / event', 'Niečo iné'],
    when: 'Kedy (nepovinné)', whenP: 'napr. v polovici januára', msg: 'Správa', msgP: 'Na čo fotky potrebuješ, koľko ľudí, kde…',
    gmail: 'Otvoriť v Gmaile', app: 'Otvoriť v mailovej appke', copy: 'Skopírovať správu', copied: 'Skopírované ✓', copyFail: 'Nepodarilo sa skopírovať',
    note: 'Správa sa otvorí hotová, stačí stlačiť Odoslať. Nemáš Gmail? Skopíruj ju a pošli na', close: 'Zavrieť', subj: 'Fotenie', call: 'alebo zavolaj'
  };
  const st = document.createElement('style');
  st.textContent = `
.cform{margin:auto;width:min(560px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;border:0;border-radius:16px;padding:28px;background:#CDC8BF;color:#1E1C1D;cursor:auto;font-family:inherit;text-align:left}
.cform *{cursor:auto;box-sizing:border-box}.cform button,.cform a,.cform select{cursor:pointer}
.cform::backdrop{background:rgba(20,18,19,.72)}
.cform h2{font-stretch:125%;font-weight:800;text-transform:uppercase;font-size:clamp(28px,6vw,42px);line-height:1;margin:0 60px 8px 0;color:#1E1C1D}
.cform p{margin:0;font-size:15px;line-height:1.5;max-width:none;color:#1E1C1D}
.cform label{display:block;font-size:14px;font-weight:700;margin-top:16px}
.cform input,.cform select,.cform textarea{display:block;width:100%;margin-top:6px;padding:12px 14px;font:inherit;font-size:16px;font-weight:400;color:#1E1C1D;background:#fff;border:1.5px solid #1E1C1D;border-radius:10px;min-height:48px}
.cform textarea{min-height:110px;resize:vertical}
.cform .two{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
.cform .acts{display:flex;flex-wrap:wrap;gap:10px;margin:20px 0 16px}
.cform .b{flex:1 1 auto;text-align:center;font:inherit;font-weight:700;font-size:15px;min-height:48px;padding:13px 18px;border-radius:99px;border:1.5px solid #1E1C1D;background:transparent;color:#1E1C1D;text-decoration:none}
.cform .b.main{flex-basis:100%;background:#2F5BFF;border-color:#2F5BFF;color:#fff}
.cform .x{position:absolute;top:18px;right:18px;width:44px;height:44px;border-radius:50%;border:0;background:#1E1C1D;color:#fff;font-size:20px;line-height:1}
.cform .note{font-size:13px}.cform .note a{color:inherit;font-weight:700}
.cform :focus-visible{outline:3px solid #2F5BFF;outline-offset:2px}
@media (max-width:480px){.cform{padding:22px 18px}.cform .two{grid-template-columns:1fr}}`;
  document.head.append(st);

  const d = document.createElement('dialog');
  d.className = 'cform'; d.setAttribute('aria-labelledby', 'cf-h');
  d.innerHTML = `<h2 id="cf-h">${L.h}</h2><p>${L.p}</p><button class="x" type="button" aria-label="${L.close}">✕</button>
<div class="two"><label>${L.name}<input id="cf-name" autocomplete="name"></label>
<label>${L.what}<select id="cf-what">${L.opts.map(o => `<option>${o}</option>`).join('')}</select></label></div>
<label>${L.when}<input id="cf-when" placeholder="${L.whenP}" autocomplete="off"></label>
<label>${L.msg}<textarea id="cf-msg" placeholder="${L.msgP}"></textarea></label>
<div class="acts"><a class="b" data-gmail target="_blank" rel="noopener noreferrer">${L.gmail}</a><a class="b" data-app>${L.app}</a><button class="b" data-copy type="button">${L.copy}</button></div>
<p class="note">${L.note} <strong>${TO}</strong>, ${L.call} <a href="tel:+421917844477">0917 844 477</a>.</p>`;
  document.body.append(d);
  const q = s => d.querySelector(s), v = id => q('#cf-' + id).value.trim();
  const gmail = q('[data-gmail]'), app = q('[data-app]'), copy = q('[data-copy]');
  // na telefóne je hlavná mailová appka, na počítači Gmail
  const phone = matchMedia('(pointer:coarse)').matches;
  (phone ? app : gmail).classList.add('main');
  // na počítači bez nastaveného mailového programu by mailto neurobilo nič, preto tam tlačidlo nie je
  if (phone) app.parentNode.prepend(app); else app.remove();

  const build = () => {
    const subject = `${L.subj}: ${v('what')}${v('name') ? ' – ' + v('name') : ''}`;
    const body = [v('msg'), v('when') && `${L.when.replace(/ \(.*/, '')}: ${v('when')}`, v('name')].filter(Boolean).join('\n\n');
    return { subject, body };
  };
  const sync = () => {
    const { subject, body } = build(), s = encodeURIComponent(subject), b = encodeURIComponent(body.replace(/\n/g, '\r\n'));
    gmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${TO}&su=${s}&body=${b}`;
    app.href = `mailto:${TO}?subject=${s}&body=${b}`;
  };
  d.addEventListener('input', sync); d.addEventListener('change', sync); sync();
  copy.addEventListener('click', async () => {
    const { subject, body } = build();
    try { await navigator.clipboard.writeText(`${subject}\n\n${body}`); copy.textContent = L.copied; }
    catch { copy.textContent = L.copyFail; }
    setTimeout(() => { copy.textContent = L.copy; }, 2500);
  });
  q('.x').addEventListener('click', () => d.close());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  document.querySelectorAll('a[href^="mailto:"], a.cta[href="#fotenie"]').forEach(a => {
    if (d.contains(a)) return;
    a.addEventListener('click', e => { e.preventDefault(); d.showModal(); });
  });
})();
