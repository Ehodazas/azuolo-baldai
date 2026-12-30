// Stalo konfigūracijos taisyklės, kaina, vietų skaičius ir brėžinys.
// Naudoja naršyklė (konfigūratorius, pradžios įrankis) ir Node testai. Be priklausomybių.
//
// KAINA yra PAVYZDINĖ: formulė ir koeficientai perimti iš V1 skaičiuoklės ir verslo dar nepatvirtinti.
// Patvirtinus tikras kainas, keiskite tik PRICE.
export const PRICE = { approved: false, perM2: 600, base: 380, metalLegs: 160, lacquer: 90 };

export const WOOD = {
  azuolas: { name: 'Ąžuolas', k: 1 }, uosis: { name: 'Uosis', k: 0.85 },
  riesutmedis: { name: 'Riešutmedis', k: 1.45 }, berzas: { name: 'Beržas', k: 0.7 },
};
export const SHAPE = {
  staciakampis: { name: 'Stačiakampis' }, uzapvalintas: { name: 'Apvalintais kampais' },
  ovalus: { name: 'Ovalus' }, apvalus: { name: 'Apvalus' },
};
export const LEGS = { medines: { name: 'Medinės kojos' }, metalines: { name: 'Metalinės kojos' } };
export const FINISH = { alyva: { name: 'Alyva' }, lakas: { name: 'Lakas' } };
export const EDGE = { tiesi: { name: 'Tiesi briauna' }, nuozulni: { name: 'Nusklembta briauna' }, apvali: { name: 'Apvalinta briauna' } };
export const WIDTHS = [80, 90, 100];
export const LEN = { min: 120, max: 300, step: 5 };
export const DIA = { min: 90, max: 150, step: 5 };
export const DEFAULT = { wood: 'azuolas', shape: 'staciakampis', l: 180, w: 90, legs: 'medines', finish: 'alyva', edge: 'tiesi' };

const clamp = (v, r) => Math.min(r.max, Math.max(r.min, Math.round((Number(v) || r.min) / r.step) * r.step));
const own = (o, k, d) => (Object.prototype.hasOwnProperty.call(o, k) ? k : d);

/** Bet kokią įvestį paverčia galiojančia konfigūracija. */
export function normalize(c = {}) {
  const n = {
    wood: own(WOOD, c.wood, DEFAULT.wood), shape: own(SHAPE, c.shape, DEFAULT.shape), legs: own(LEGS, c.legs, DEFAULT.legs),
    finish: own(FINISH, c.finish, DEFAULT.finish), edge: own(EDGE, c.edge, DEFAULT.edge),
  };
  if (n.shape === 'apvalus') { n.l = clamp(c.l ?? 120, DIA); n.w = n.l; }
  else { n.l = clamp(c.l ?? DEFAULT.l, LEN); n.w = WIDTHS.includes(Number(c.w)) ? Number(c.w) : WIDTHS.reduce((a, b) => (Math.abs(b - (Number(c.w) || 90)) < Math.abs(a - (Number(c.w) || 90)) ? b : a)); }
  return n;
}

/** Kainos dalys. Stalviršio plotas skaičiuojamas pagal stačiakampį ruošinį, iš kurio išpjaunama forma. */
export function priceParts(cfg) {
  const c = normalize(cfg);
  const area = (c.l * c.w) / 10000;
  const top = area * PRICE.perM2 * WOOD[c.wood].k;
  const legs = c.legs === 'metalines' ? PRICE.metalLegs : 0;
  const finish = c.finish === 'lakas' ? PRICE.lacquer : 0;
  return { area, top, base: PRICE.base, legs, finish, total: Math.round((top + PRICE.base + legs + finish) / 10) * 10 };
}
export const price = cfg => priceParts(cfg).total;

/** Apytikslis vietų skaičius: apie 60 cm stalo krašto žmogui. */
export function seats(cfg) {
  const c = normalize(cfg);
  if (c.shape === 'apvalus') return Math.floor((Math.PI * c.l) / 62);
  const allow = c.shape === 'ovalus' ? 44 : 16;
  return Math.floor((c.l - allow) / 60) * 2 + 2;
}

/** Ar stalas telpa kambaryje: laisvas tarpas (cm) nuo stalo krašto iki sienos, stalui stovint viduryje.
 *  Nuo 110 cm patogu praeiti už sėdinčiojo, nuo 80 cm užtenka vietos atsisėsti (NKBA planavimo gairės: 44 ir 32 coliai). */
export function clearance(cfg, roomL, roomW) {
  const c = normalize(cfg); const a = Number(roomL), b = Number(roomW);
  if (!(a >= 100 && a <= 2000 && b >= 100 && b <= 2000)) return null;
  const long = Math.max(a, b), short = Math.min(a, b); const ends = Math.floor((long - c.l) / 2), sides = Math.floor((short - c.w) / 2); const m = Math.min(ends, sides);
  return { ends, sides, fit: m >= 110 ? 'gerai' : m >= 80 ? 'ankšta' : m >= 0 ? 'per mažai' : 'netelpa' };
}

export const encode = cfg => { const c = normalize(cfg); return [c.wood, c.shape, `${c.l}x${c.w}`, c.legs, c.finish, c.edge].join('.'); };
export function decode(code) {
  const p = String(code || '').split('.');
  if (p.length !== 6 || !/^\d{2,3}x\d{2,3}$/.test(p[2])) return null;
  const [l, w] = p[2].split('x').map(Number);
  if (!WOOD[p[0]] || !SHAPE[p[1]] || !LEGS[p[3]] || !FINISH[p[4]] || !EDGE[p[5]]) return null;
  return normalize({ wood: p[0], shape: p[1], l, w, legs: p[3], finish: p[4], edge: p[5] });
}

export const eur = n => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')}\u00a0€`;
export const size = c => (c.shape === 'apvalus' ? `Ø ${c.l}\u00a0cm` : `${c.l}\u00a0×\u00a0${c.w}\u00a0cm`);
export const describe = cfg => { const c = normalize(cfg); return `${WOOD[c.wood].name}, ${SHAPE[c.shape].name.toLowerCase()}, ${size(c)}, ${LEGS[c.legs].name.toLowerCase()}, ${FINISH[c.finish].name.toLowerCase()}, ${EDGE[c.edge].name.toLowerCase()}`; };

/** Kampų spinduliai (cm): visos formos yra tas pats stačiakampis su skirtingu rx/ry, todėl forma gali tolygiai keistis. */
export const radii = c => (c.shape === 'staciakampis' ? [1, 1] : c.shape === 'uzapvalintas' ? [12, 12] : [c.l / 2, c.w / 2]);

/** Kėdžių vietos aplink stalą: [x, y, kampas] nuo stalo centro, cm. */
export function chairs(cfg) {
  const c = normalize(cfg); const n = seats(c); const out = []; const gap = 8;
  if (c.shape === 'apvalus') {
    for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI - Math.PI / 2; const r = c.l / 2 + gap; out.push([Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90]); }
    return out;
  }
  const side = (n - 2) / 2; const usable = c.l - (c.shape === 'ovalus' ? 44 : 16);
  for (let i = 0; i < side; i++) {
    const x = -usable / 2 + (usable / side) * (i + 0.5);
    const y = c.shape === 'ovalus' ? (c.w / 2) * Math.sqrt(Math.max(0, 1 - (x / (c.l / 2)) ** 2)) : c.w / 2;
    out.push([x, -y - gap, 0], [x, y + gap, 180]);
  }
  out.push([c.l / 2 + gap, 0, 90], [-c.l / 2 - gap, 0, -90]);
  return out;
}

const f = n => Math.round(n * 10) / 10;
/** Stalas iš viršaus. Mastelis pastovus: 1 vienetas = 1 cm, todėl ilgesnis stalas ir ekrane ilgesnis. */
export function planSVG(cfg, geo, { img = '' } = {}) {
  const c = normalize(cfg); const g = geo || { l: c.l, w: c.w, r: radii(c) };
  const X = 200, Y = 125; const x = X - g.l / 2, y = Y - g.w / 2;
  const seat = chairs(c).map(([cx, cy, a]) => `<g transform="translate(${f(X + cx)} ${f(Y + cy)}) rotate(${f(a)})"><path class="ch" d="M-21-30h42a3 3 0 0 1 3 3V9a3 3 0 0 1-3 3h-42a3 3 0 0 1-3-3v-36a3 3 0 0 1 3-3Z"/><path class="ch-b" d="M-22-33q22-6 44 0"/></g>`).join('');
  return `<g class="chairs">${seat}</g>
<rect class="top-sh" x="${f(x)}" y="${f(y + 3)}" width="${f(g.l)}" height="${f(g.w)}" rx="${f(g.r[0])}" ry="${f(g.r[1])}"/>
<clipPath id="tc"><rect x="${f(x)}" y="${f(y)}" width="${f(g.l)}" height="${f(g.w)}" rx="${f(g.r[0])}" ry="${f(g.r[1])}"/></clipPath>
<g clip-path="url(#tc)">${img}<rect class="top-l" x="${f(x)}" y="${f(y)}" width="${f(g.l)}" height="${f(g.w)}" rx="${f(g.r[0])}" ry="${f(g.r[1])}"/></g>`;
}
/** Matmenų linijos planui. */
export function dimsSVG(cfg, geo) {
  const c = normalize(cfg); const g = geo || { l: c.l, w: c.w }; const X = 200, Y = 125;
  const x1 = f(X - g.l / 2), x2 = f(X + g.l / 2), y1 = f(Y - g.w / 2), y2 = f(Y + g.w / 2);
  const horizontal = `<path d="M${x1} 252H${x2}M${x1} 246v12M${x2} 246v12"/><text x="${X}" y="271" text-anchor="middle">${c.shape === 'apvalus' ? 'Ø ' : ''}${c.l} cm</text>`;
  return c.shape === 'apvalus' ? horizontal : `${horizontal}<path d="M8 ${y1}V${y2}M2 ${y1}h12M2 ${y2}h12"/><text transform="translate(26 ${Y}) rotate(-90)" text-anchor="middle">${c.w} cm</text>`;
}
/** Stalas iš šono: kojos, briauna ir 75 cm aukštis. */
export function sideSVG(cfg, geo) {
  const c = normalize(cfg); const g = geo || { l: c.l }; const X = 200, T = 8, H = 75, th = 4;
  const x1 = X - g.l / 2, x2 = X + g.l / 2; const round = c.shape === 'apvalus' || c.shape === 'ovalus';
  const edge = c.edge === 'nuozulni' ? `M${f(x1)} ${T}H${f(x2)}L${f(x2 - 5)} ${T + th}H${f(x1 + 5)}Z`
    : c.edge === 'apvali' ? `M${f(x1 + 2)} ${T}H${f(x2 - 2)}a2 2 0 0 1 0 ${th}H${f(x1 + 2)}a2 2 0 0 1 0-${th}Z` : `M${f(x1)} ${T}H${f(x2)}V${T + th}H${f(x1)}Z`;
  const inset = round ? g.l * 0.2 : 8; const a = x1 + inset, b = x2 - inset; const B = T + H;
  const legs = c.legs === 'medines'
    ? `<path class="leg" d="M${f(a)} ${T + th}h7v${H - th}h-6ZM${f(b)} ${T + th}h-7v${H - th}h6Z"/><path class="apron" d="M${f(a + 7)} ${T + th}H${f(b - 7)}v8H${f(a + 7)}Z"/>`
    : `<path class="metal" d="M${f(a)} ${T + th}V${B}M${f(b)} ${T + th}V${B}"/>`;
  return `<path class="floor" d="M-6 ${B}H406"/>${legs}<path class="slab" d="${edge}"/><g class="dim"><path d="M392 ${T}V${B}M386 ${T}h12M386 ${B}h12"/><text transform="translate(382 ${T + H / 2}) rotate(-90)" text-anchor="middle">75 cm</text></g>`;
}

/* ---------- Erdvinis vaizdas ----------
 * Aksonometrija: kiekvienas taškas skaičiuojamas iš tikrų matmenų (cm), todėl proporcijos teisingos.
 * x – stalo ilgis, y – plotis (į žiūrovą), z – aukštis. */
const A = (24 * Math.PI) / 180, E = (24 * Math.PI) / 180, OX = 205, OY = 118; let K = 1.16;
const CA = Math.cos(A), SA = Math.sin(A), SE = Math.sin(E), CE = Math.cos(E);
const P = (x, y, z = 0) => [f(OX + K * (x * CA - y * SA)), f(OY + K * ((x * SA + y * CA) * SE - (z - 40) * CE))];
const poly = (pts, cls, extra = '') => `<path class="${cls}"${extra} d="M${pts.map(p => p.join(' ')).join('L')}Z"/>`;
const HT = 75, TH = 4;
/** Trumpesnis stalas priartinamas, kad būtų gerai matomas, bet ilgesnis ekrane vis tiek lieka ilgesnis. */
const zoom = l => 1.16 * Math.min(1.3, (300 / Math.max(l, 90)) ** .42);
/** Stalviršio kontūras (cm) su atitraukimu nuo krašto. */
function outline(g, inset = 0) {
  const [rx, ry] = g.r, a = g.l / 2 - rx, b = g.w / 2 - ry, X = Math.max(.1, rx - inset), Y = Math.max(.1, ry - inset), o = [];
  const n = rx > 2 ? 14 : 1, sharp = rx <= 2 ? inset : 0;
  [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([sx, sy, q]) => { for (let i = 0; i <= n; i++) { const t = ((q + i / n) * Math.PI) / 2; o.push([sx * a - sx * sharp + Math.cos(t) * X, sy * b - sy * sharp + Math.sin(t) * Y]); } });
  return o;
}
const box = (x, y, sx, sy, z0, z1, m) => poly([P(x - sx, y + sy, z0), P(x + sx, y + sy, z0), P(x + sx, y + sy, z1), P(x - sx, y + sy, z1)], `${m} f1`) + poly([P(x + sx, y + sy, z0), P(x + sx, y - sy, z0), P(x + sx, y - sy, z1), P(x + sx, y + sy, z1)], `${m} f2`);
/** Kojos ar rėmo paviršiaus rievės: plonos linijos išilgai medienos. */
const grain = (x, y, s, z0, z1) => `<path class="v-g" d="${[-.45, .1, .55].map(k => `M${P(x + s * k, y + s, z0).join(' ')}L${P(x + s * k, y + s, z1).join(' ')}`).join('')}"/>`;
const leg = (x, y, u) => box(x, y, 3.2, 3.2, 0, u, 'v-w') + grain(x, y, 3.2, 1, u);
/** Stalas erdvėje: tikros proporcijos, pasirinkta forma, kojos, briauna ir medienos tekstūra. */
export function viewSVG(cfg, geo, { img = '', dims = true, id = 'tv' } = {}) {
  const c = normalize(cfg); const g = geo || { l: c.l, w: c.w, r: radii(c) }; const oval = c.shape === 'apvalus' || c.shape === 'ovalus';
  K = zoom(g.l); const hx = oval ? g.l * .3 : g.l / 2 - 8, hy = oval ? g.w * .3 : g.w / 2 - 8, u = HT - TH;
  // šviesa iš viršaus kairėje: švelnus šešėlis po stalu ir tamsesni taškai prie kojų
  let s = `<defs><filter id="${id}-b" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="6"/></filter><filter id="${id}-c" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.6"/></filter><linearGradient id="${id}-l" x1="0" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1a0c" stop-opacity=".16"/></linearGradient></defs>`;
  s += `<g filter="url(#${id}-b)">${poly(outline(g, 3).map(([x, y]) => P(x + 7, y + 5, 0)), 'v-sh')}</g><g filter="url(#${id}-c)">${[[-hx, -hy], [hx, -hy], [-hx, hy], [hx, hy]].map(([x, y]) => poly([P(x - 4, y - 4), P(x + 9, y - 3), P(x + 10, y + 7), P(x - 3, y + 6)], 'v-sc')).join('')}</g>`;
  if (c.legs === 'medines') {
    s += leg(-hx, -hy, u) + leg(hx, -hy, u) + box(0, -hy, hx - 3.2, 1.1, u - 8, u, 'v-w') + box(-hx, 0, 1.1, hy - 3.2, u - 8, u, 'v-w') + box(hx, 0, 1.1, hy - 3.2, u - 8, u, 'v-w');
    s += leg(-hx, hy, u) + box(0, hy, hx - 3.2, 1.1, u - 8, u, 'v-w') + leg(hx, hy, u);
    s += poly([P(-hx, hy + 1.2, u), P(hx, hy + 1.2, u), P(hx, hy + 1.2, u - 3), P(-hx, hy + 1.2, u - 3)], 'v-ao');
  } else {
    const fr = x => { const t = hy - 4, b = hy + 2; const bar = (a, d) => `<path class="v-m" d="M${a.join(' ')}L${d.join(' ')}"/><path class="v-mh" d="M${a[0] - 1.1} ${a[1]}L${d[0] - 1.1} ${d[1]}"/>`; return bar(P(x, -t, u - 2), P(x, -b, 3)) + bar(P(x, -b, 3), P(x, b, 3)) + bar(P(x, b, 3), P(x, t, u - 2)) + bar(P(x, -t, u - 2), P(x, t, u - 2)); };
    s += fr(-hx) + fr(hx);
  }
  const prof = c.edge === 'nuozulni' ? [[0, 0], [0, 1], [6, 4]] : c.edge === 'apvali' ? [[1.4, 0], [.3, .8], [0, 2], [.3, 3.2], [1.4, 4]] : [[0, 0], [0, 4]];
  const rings = prof.map(([i, d]) => outline(g, i).map(([x, y]) => [x, y, HT - d])); const N = rings[0].length; let side = '';
  for (let j = rings.length - 1; j > 0; j--) for (let i = 0; i < N; i++) {
    const a = rings[j - 1][i], b = rings[j - 1][(i + 1) % N], nx = b[1] - a[1], ny = a[0] - b[0], L = Math.hypot(nx, ny); if (L < .01) continue;
    const front = (nx * SA + ny * CA) / L; if (front < -.02) continue; const sh = Math.round(20 + 34 * Math.max(0, nx / L) + 9 * (j - 1));
    side += `<path class="v-e" d="M${P(...a).join(' ')}L${P(...b).join(' ')}L${P(...rings[j][(i + 1) % N]).join(' ')}L${P(...rings[j][i]).join(' ')}Z" style="--d:${sh}%"/>`;
  }
  const top = rings[0].map(p => P(...p)); const o = P(0, 0, HT); const m = [K * CA, K * SA * SE, -K * SA, K * CA * SE].map(n => Math.round(n * 1e4) / 1e4); const d = `M${top.map(p => p.join(' ')).join('L')}Z`;
  s += side + `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path class="v-t" d="${d}"/><g transform="matrix(${m.join(' ')} ${o[0]} ${o[1]}) translate(-200 -125)">${img}</g><path d="${d}" fill="url(#${id}-l)"/></g><path class="v-l" d="${d}"/>`;
  if (dims) {
    const y = g.w / 2 + 20, x = g.l / 2 + 18, tick = (p, q) => `M${p.join(' ')}L${q.join(' ')}`; const a1 = P(-g.l / 2, y), a2 = P(g.l / 2, y), b1 = P(x, g.w / 2), b2 = P(x, -g.w / 2); const rot = (p, q) => f((Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI);
    const lab = (p, q, t, dy) => `<text transform="translate(${f((p[0] + q[0]) / 2)} ${f((p[1] + q[1]) / 2)}) rotate(${rot(p, q)})" y="${dy}" text-anchor="middle">${t}</text>`;
    s += `<g class="dim"><path d="${tick(a1, a2)}${tick(P(-g.l / 2, y - 5), P(-g.l / 2, y + 5))}${tick(P(g.l / 2, y - 5), P(g.l / 2, y + 5))}"/>${lab(a1, a2, `${c.shape === 'apvalus' ? 'Ø ' : ''}${c.l} cm`, 17)}`;
    s += c.shape === 'apvalus' ? '</g>' : `<path d="${tick(b1, b2)}${tick(P(x - 5, g.w / 2), P(x + 5, g.w / 2))}${tick(P(x - 5, -g.w / 2), P(x + 5, -g.w / 2))}"/>${lab(b1, b2, `${c.w} cm`, 17)}</g>`;
  }
  return s;
}
