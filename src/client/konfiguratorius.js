// Stalo konfigūratorius. Būsena (kaina, tekstai, nuoroda) atnaujinama iš karto, animuojamas tik brėžinys.
import { $, $$, T, store, toast, topImage, calm, TONE, plural } from './app.js';
const root = $('[data-cfg]'), form = $('.cfg__f', root), plan = $('[data-plan]', root), side = $('[data-side]', root), view = $('[data-view]', root), len = $('#c-l');
let cfg = T.decode(location.hash.slice(1)) || { ...T.DEFAULT };
let editing = store.has('stalas:' + T.encode(cfg)) ? 'stalas:' + T.encode(cfg) : null;
let geo = { l: cfg.l, w: cfg.w, r: T.radii(cfg) }, raf = 0, lastWood = cfg.wood, lastRect = cfg.shape === 'apvalus' ? 180 : cfg.l;

const paint = (g, prevWood) => {
  const img = (prevWood ? topImage(prevWood) : '') + topImage(cfg.wood, prevWood ? ' class="nw"' : ''); root.style.setProperty('--wt', TONE[cfg.wood]); view.style.setProperty('--wt', TONE[cfg.wood]);
  view.innerHTML = `<title id="vw-t">Stalo vaizdas: ${T.describe(cfg)}</title>` + T.viewSVG(cfg, g, { img });
  plan.innerHTML = `<title id="pl-t">Stalas iš viršaus: ${T.describe(cfg)}</title>` + T.planSVG(cfg, g) + `<g class="dim">${T.dimsSVG(cfg, g)}</g>`;
  side.innerHTML = '<title id="sd-t">Stalas iš šono, aukštis 75 cm</title>' + T.sideSVG(cfg, g);
};
const draw = instant => {
  cancelAnimationFrame(raf); const to = { l: cfg.l, w: cfg.w, r: T.radii(cfg) }; const from = geo; const wood = lastWood !== cfg.wood ? lastWood : null; lastWood = cfg.wood;
  const still = from.l === to.l && from.w === to.w && from.r[0] === to.r[0] && from.r[1] === to.r[1];
  if (instant || calm() || document.hidden || still) { geo = to; paint(geo, wood); if (wood && !calm()) $('.nw', view)?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }); return; }
  const t0 = performance.now(), D = 260; const mix = (a, b, k) => a + (b - a) * k;
  const tick = t => { const p = Math.max(0, Math.min(1, (t - t0) / D)), k = 1 - (1 - p) ** 4; geo = { l: mix(from.l, to.l, k), w: mix(from.w, to.w, k), r: [mix(from.r[0], to.r[0], k), mix(from.r[1], to.r[1], k)] }; paint(geo); if (p < 1) raf = requestAnimationFrame(tick); else geo = to; };
  raf = requestAnimationFrame(tick);
};
const fill = () => {
  for (const n of ['wood', 'shape', 'legs', 'finish', 'edge']) $(`input[name="${n}"][value="${cfg[n]}"]`, form).checked = true;
  const round = cfg.shape === 'apvalus', R = round ? T.DIA : T.LEN; len.min = R.min; len.max = R.max; len.value = cfg.l;
  $('[data-l-name]').textContent = round ? 'Skersmuo' : 'Ilgis'; $('[data-w-row]').hidden = round; if (!round) $(`input[name="w"][value="${cfg.w}"]`, form).checked = true;
};
const room = () => {
  const a = $('#k-l').value.trim(), b = $('#k-w').value.trim(), el = $('[data-fit]'); const r = T.clearance(cfg, a, b);
  if (!a || !b) { el.textContent = ''; el.dataset.fit = ''; return; }
  if (!r) { el.textContent = 'Įrašykite kambario matmenis centimetrais, nuo 100 iki 2000.'; el.dataset.fit = ''; return; }
  const left = `Aplink stalą liks ${r.sides} cm iš šonų ir ${r.ends} cm iš galų.`;
  el.dataset.fit = r.fit;
  el.textContent = r.fit === 'gerai' ? `${left} Vietos užteks atsisėsti ir praeiti už sėdinčiojo.` : r.fit === 'ankšta' ? `${left} Atsisėsti vietos užteks, bet praeiti už sėdinčiojo bus ankšta.` : r.fit === 'per mažai' ? `${left} Vietos per mažai. Rinkitės mažesnį stalą arba vieną jo pusę statykite prie sienos.` : 'Šis stalas į tokį kambarį netelpa. Rinkitės mažesnį stalą.';
};
let live;
let soft = false; // kaina švelniai pasikeičia tik paspaudus, tempiant slankiklį – iškart
const state = () => {
  room();
  const p = T.priceParts(cfg), n = T.seats(cfg), code = T.encode(cfg);
  $('[data-l-out]').textContent = `${cfg.l} cm`; len.setAttribute('aria-valuetext', `${cfg.l} ${plural(cfg.l, 'centimetras', 'centimetrai', 'centimetrų')}`);
  const pr = $('[data-price]'), txt = T.eur(p.total); if (pr.textContent !== txt) { pr.textContent = txt; if (soft && !calm()) pr.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' }); } $('[data-seats]').textContent = `Vietų skaičius: apie ${n}`;
  const rows = [[`Stalviršio ruošinys, ${T.WOOD[cfg.wood].name.toLowerCase()}, ${p.area.toFixed(2).replace('.', ',')}\u00a0m²`, p.top], ['Kojos, pagrindas ir surinkimas', p.base]];
  if (p.legs) rows.push(['Priedas už metalines kojas', p.legs]); if (p.finish) rows.push(['Priedas už laką', p.finish]);
  $('[data-parts]').innerHTML = rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${T.eur(Math.round(b))}</dd></div>`).join('') + `<div><dt>Iš viso (suapvalinta)</dt><dd>${T.eur(p.total)}</dd></div>`;
  $('[data-more-t]').textContent = `${T.FINISH[cfg.finish].name}, ${T.EDGE[cfg.edge].name.toLowerCase()}`; const R = cfg.shape === 'apvalus' ? T.DIA : T.LEN; $$('[data-step]').forEach(b => { b.disabled = +b.dataset.step < 0 ? cfg.l <= R.min : cfg.l >= R.max; });
  $('[data-blank]').hidden = cfg.shape !== 'apvalus' && cfg.shape !== 'ovalus';
  $('[data-long]').hidden = cfg.l < 240; $('[data-cfg-ask]').href = `uzklausa.html?stalas=${code}${editing && store.has(editing) && editing !== 'stalas:' + code ? `&vietoj=${editing.slice(7)}` : ''}`; history.replaceState(null, '', '#' + code);
  const key = 'stalas:' + code, b = $('[data-cfg-save]'); b.textContent = store.has(key) ? 'Išsaugota' : editing && store.has(editing) ? 'Išsaugoti pakeitimus' : 'Išsaugoti';
  clearTimeout(live); live = setTimeout(() => { $('[data-cfg-live]').textContent = `${T.describe(cfg)}. Vietų skaičius: apie ${n}. Pavyzdinė kaina ${T.eur(p.total)}.`; }, 700);
};
form.addEventListener('input', e => {
  if (e.target.id === 'k-l' || e.target.id === 'k-w') { room(); return; }
  const v = n => form.elements[n].value; const was = cfg.shape;
  const next = { wood: v('wood'), shape: v('shape'), legs: v('legs'), finish: v('finish'), edge: v('edge'), l: +len.value, w: +v('w') };
  if (was !== next.shape && next.shape === 'apvalus') { lastRect = cfg.l; next.l = 120; } else if (was === 'apvalus' && next.shape !== 'apvalus') next.l = lastRect;
  cfg = T.normalize(next); if (was !== cfg.shape) fill(); soft = e.target !== len; state(); soft = false; draw(e.target === len);
});
$$('[data-step]').forEach(b => b.addEventListener('click', () => { len.value = cfg.l + +b.dataset.step; len.dispatchEvent(new Event('input', { bubbles: true })); }));
form.addEventListener('submit', e => e.preventDefault());
$('[data-cfg-save]').addEventListener('click', () => {
  const key = 'stalas:' + T.encode(cfg); if (store.has(key)) { toast('Šis stalas jau išsaugotas', { link: true }); return; }
  if (editing && store.has(editing)) store.replace(editing, key); else store.add(key); editing = key; state(); toast('Stalas išsaugotas', { link: true });
});
$('[data-cfg-reset]').addEventListener('click', () => { cfg = { ...T.DEFAULT }; editing = null; fill(); state(); draw(); });
addEventListener('hashchange', () => { const c = T.decode(location.hash.slice(1)); if (c && T.encode(c) !== T.encode(cfg)) { cfg = c; fill(); state(); draw(); } });
document.addEventListener('ab:projektas', state);
fill(); state(); draw(true); document.documentElement.classList.remove('wait');
