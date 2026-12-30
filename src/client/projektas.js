// Puslapis „Mano projektas“.
import { $, T, store, info, thumb, toast, esc, plural, topImage } from './app.js';
const root = $('[data-my]'); const G = [['stalas', 'Sukonfigūruoti stalai'], ['baldas', 'Baldai'], ['projektas', 'Projektų pavyzdžiai'], ['mediena', 'Mediena ir apdaila']];
const draw = () => {
  const items = store.items().map(k => ({ k, ...info(k) })); root.classList.toggle('has', items.length > 0);
  if (!items.length) { root.innerHTML = '<div class="my-0"><p class="lead">Kol kas čia tuščia. Paspauskite „Įsiminti“ prie patikusio pavyzdžio arba susidėliokite stalą.</p><ul><li><a href="projektai.html">Peržiūrėti projektų pavyzdžius</a></li><li><a href="stalo-konfiguratorius.html">Susidėlioti stalą</a></li><li><a href="mediena.html">Palyginti medieną</a></li></ul></div>'; return; }
  const row = i => `<li class="my-i" data-testid="my-item">${i.cfg ? `<svg viewBox="0 0 400 250" aria-hidden="true">${T.planSVG(i.cfg, null, { img: topImage(i.cfg.wood) }).replaceAll('"tc"', `"tc-${i.k.replace(/\W/g, '')}"`).replace('url(#tc)', `url(#tc-${i.k.replace(/\W/g, '')})`)}</svg>` : `<img src="${thumb(i.img)}" width="128" height="112" alt="" loading="lazy">`}<div><h3>${esc(i.title)}</h3><p>${esc(i.detail)}</p>${i.price ? `<p class="pr1">Pavyzdinė kaina ${T.eur(i.price)}</p>` : ''}</div><div class="my-a"><a href="${i.url}">${i.cfg ? 'Keisti' : 'Atidaryti'}</a><button type="button" data-rm="${esc(i.k)}" aria-label="Pašalinti: ${esc(i.title)}">Pašalinti</button></div></li>`;
  const n = items.length;
  root.innerHTML = `<div>${G.map(([t, h]) => { const l = items.filter(i => i.t === t); return l.length ? `<section class="my-g"><h2>${h}</h2><ul>${l.map(row).join('')}</ul></section>` : ''; }).join('')}</div><aside class="my-f"><p>${n} ${plural(n, 'elementas', 'elementai', 'elementų')} užklausai. Santrauką pridėsime prie formos, o prieš siųsdami galėsite ją pakeisti.</p><a class="btn btn--light" href="uzklausa.html">Tęsti į užklausą</a><button type="button" data-clr>Išvalyti sąrašą</button></aside>`;
};
root.addEventListener('click', e => {
  const b = e.target.closest('[data-rm]'); if (b) { const at = [...root.querySelectorAll('[data-rm]')].indexOf(b), k = b.dataset.rm, t = info(k).title, i = store.remove(k); toast(`Pašalinta: ${t}`, { undo: () => store.insert(k, i) }); const l = root.querySelectorAll('[data-rm]'); (l[Math.min(at, l.length - 1)] || root.querySelector('a')).focus(); }
  if (e.target.closest('[data-clr]')) { const old = store.clear(); toast('Sąrašas išvalytas', { undo: () => store.restore(old) }); root.querySelector('a')?.focus(); }
});
document.addEventListener('ab:projektas', draw); draw();
