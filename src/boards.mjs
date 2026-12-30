// Plokščių pjūvių schemos (SVG). Atsitiktinumas pastovus, kad kiekvienas build duotų tą patį vaizdą.
const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const W = 220, H = 84;
const wrap = (id, inner, name) => `<svg class="bd" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Schema: ${name}, pjūvis"><clipPath id="b-${id}"><rect width="${W}" height="${H}" rx="3"/></clipPath><g clip-path="url(#b-${id})">${inner}</g></svg>`;
let n = 0;
export function boardSVG(id) {
  const u = `${id}-${n++}`; let s = '';
  if (id === 'masyvas') {
    const r = rng(77); s = `<rect width="${W}" height="${H}" fill="#c69a63"/>`;
    [[-10, 74], [74, 146], [146, 232]].forEach(([a, b], k) => { const up = k % 2; let g = ''; for (let i = 1; i < 11; i++) { const R = 14 + i * 9 + r() * 3; g += `<circle cx="${(a + b) / 2 + (k - 1) * 6}" cy="${up ? -16 : H + 16}" r="${R.toFixed(1)}" fill="none" stroke="#8f6335" stroke-width="${(0.8 + r() * 1.1).toFixed(1)}" opacity=".75"/>`; } s += `<clipPath id="l-${u}-${k}"><rect x="${a}" width="${b - a}" height="${H}"/></clipPath><g clip-path="url(#l-${u}-${k})">${g}</g>`; });
    s += `<path d="M74 0v${H}M146 0v${H}" stroke="#7a5229" stroke-width="1"/>`;
    return wrap(u, s, 'medienos masyvas');
  }
  if (id === 'fanera') { const c = ['#d9bb8c', '#b88c57']; for (let i = 0; i < 9; i++) { const h = H / 9; s += `<rect y="${(i * h).toFixed(1)}" width="${W}" height="${(h + 0.3).toFixed(1)}" fill="${c[i % 2]}"/>`; if (i % 2) { const r = rng(31 + i); let d = ''; for (let k = 0; k < 46; k++) d += `M${(r() * W).toFixed(0)} ${(i * h + 1.5 + r() * 5).toFixed(1)}h1.4v1.4h-1.4z`; s += `<path d="${d}" fill="#8d6538"/>`; } } return wrap(u, s, 'fanera'); }
  const chips = (seed, count, min, max, cols, y0, y1) => { const r = rng(seed); const d = cols.map(() => ''); for (let i = 0; i < count; i++) { const w = min + r() * (max - min), h = Math.max(1, w * 0.35), k = (r() - 0.5) * w * 0.4; d[i % cols.length] += `M${(r() * W - 4).toFixed(0)} ${(y0 + r() * (y1 - y0 - h)).toFixed(0)}l${w.toFixed(1)} ${k.toFixed(1)}v${h.toFixed(1)}l${(-w).toFixed(1)} ${(-k).toFixed(1)}z`; } return d.map((x, i) => `<path d="${x}" fill="${cols[i]}"/>`).join(''); }; // viena spalva = vienas kelias: mažiau elementų
  if (id === 'mdf') { s = `<rect width="${W}" height="${H}" fill="#b7966c"/>${chips(5, 130, 1.5, 3, ['#a88559', '#c6a67d'], 0, H)}<rect width="${W}" height="5" fill="#5f7a6d"/><rect y="${H - 5}" width="${W}" height="5" fill="#5f7a6d"/>`; return wrap(u, s, 'dažytas MDF'); }
  if (id === 'mdp') { s = `<rect width="${W}" height="${H}" fill="#b18a5a"/>${chips(9, 120, 5, 16, ['#96703f', '#cfab7b', '#a27c4d', '#dcc095'], 6, H - 8)}<rect width="${W}" height="3" fill="#6b5a48"/><rect y="${H - 3}" width="${W}" height="3" fill="#6b5a48"/>`; return wrap(u, s, 'laminuota drožlių plokštė'); }
  s = `<rect width="${W}" height="${H}" fill="#b9986e"/>${chips(13, 170, 3, 7, ['#97744a', '#d3b68e'], 6, H - 6)}<rect width="${W}" height="6" fill="#8f5f33"/><rect y="${H - 6}" width="${W}" height="6" fill="#8f5f33"/><path d="M0 3q40-2 90 0t130-1M0 ${H - 3}q60 2 110 0t110 1" stroke="#6b4423" fill="none" stroke-width=".8"/>`;
  return wrap(u, s, 'faneruota plokštė');
}
