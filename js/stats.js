{
  const SITES = [
    { code: 'zipspace', name: 'ZIP Space', dom: 'zipspace.sk' },
    { code: 'matusbarta', name: 'Matúš Barta', dom: 'matusbarta.eu' },
    { code: 'maliarbarta', name: 'Maliar Barta', dom: 'maliarbarta.sk' }
  ];
  const DAYS = 14;
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
  const fmt = n => n == null ? '–' : n.toLocaleString('sk-SK');

  const get = async (code, q) => {
    const r = await fetch(`https://${code}.goatcounter.com/counter/TOTAL.json${q}`, { cache: 'no-store' });
    if (r.status === 404) return 0;
    if (!r.ok) throw new Error(r.status);
    const j = await r.json();
    return parseInt(String(j.count).replace(/\D/g, ''), 10) || 0;
  };

  const sitesEl = document.getElementById('sites');
  sitesEl.innerHTML = SITES.map(s => `
    <article class="site" id="s-${s.code}">
      <h2></h2><a class="dom" target="_blank" rel="noopener"></a>
      <div class="nums">
        <div><b>–</b><small>dnes</small></div><div><b>–</b><small>7 dní</small></div>
        <div><b>–</b><small>30 dní</small></div><div><b>–</b><small>celkovo</small></div>
      </div>
      <div class="chart" aria-label="Návštevy za posledných ${DAYS} dní"></div>
      <div class="axis"><span></span><span>dnes</span></div>
      <a class="more" target="_blank" rel="noopener">Podrobnosti →</a>
    </article>`).join('');
  SITES.forEach(s => {
    const el = document.getElementById('s-' + s.code);
    el.querySelector('h2').textContent = s.name;
    const d = el.querySelector('.dom'); d.textContent = s.dom; d.href = 'https://' + s.dom;
    el.querySelector('.more').href = `https://${s.code}.goatcounter.com/`;
  });

  const load = async () => {
    const when = document.getElementById('when');
    when.textContent = 'Načítavam…'; when.classList.remove('err');
    const periods = ['?start=' + ymd(new Date()), '?start=' + ymd(ago(6)), '?start=' + ymd(ago(29)), ''];
    const sums = [0, 0, 0, 0];
    let failed = 0;
    await Promise.all(SITES.map(async s => {
      const el = document.getElementById('s-' + s.code);
      const bs = el.querySelectorAll('.nums b');
      try {
        const vals = await Promise.all(periods.map(q => get(s.code, q)));
        vals.forEach((v, i) => { bs[i].textContent = fmt(v); sums[i] += v; });
        const days = await Promise.all(Array.from({ length: DAYS }, (_, i) => {
          const d = ymd(ago(DAYS - 1 - i)), e = ymd(ago(DAYS - 2 - i));
          return get(s.code, `?start=${d}&end=${e}`).catch(() => 0);
        }));
        const max = Math.max(1, ...days);
        const chart = el.querySelector('.chart');
        chart.innerHTML = days.map((v, i) => `<i style="height:${(v / max) * 100}%"${i === DAYS - 1 ? ' class="today"' : ''}></i>`).join('');
        chart.querySelectorAll('i').forEach((b, i) => { b.title = `${ymd(ago(DAYS - 1 - i))}: ${v(days[i])}`; });
        el.querySelector('.axis span').textContent = ago(DAYS - 1).toLocaleDateString('sk-SK', { day: 'numeric', month: 'numeric' });
      } catch (e) {
        failed++;
        bs.forEach(b => { b.textContent = '?'; });
      }
    }));
    document.querySelectorAll('#total b').forEach((b, i) => { b.textContent = fmt(sums[i]); });
    if (failed) { when.textContent = `${failed} stránku sa nepodarilo načítať`; when.classList.add('err'); }
    else when.textContent = 'Načítané ' + new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' });
  };
  const v = n => n + (n === 1 ? ' návšteva' : n >= 2 && n <= 4 ? ' návštevy' : ' návštev');

  document.getElementById('reload').addEventListener('click', load);
  load();
}
