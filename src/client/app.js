// Bendras visų puslapių kodas: išsaugotų pasirinkimų saugykla, meniu, pradžios frontas, galerija, nuotraukų langas.
import DATA from './data.js';
import * as T from './stalas.js';
export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
export const ROOT = document.documentElement.dataset.root || '';
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const plural = (n, one, few, many) => (n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 9 && (n % 100 < 11 || n % 100 > 19) ? few : many);
export { DATA, T };

/* ---------- Išsaugoti pasirinkimai (tik šioje naršyklėje) ---------- */
const KEY = 'ab1-projektas'; const MAX = 60;
const valid = k => {
  if (typeof k !== 'string') return false; const i = k.indexOf(':'); const t = k.slice(0, i), id = k.slice(i + 1);
  if (t === 'stalas') return !!T.decode(id);
  if (t === 'mediena') { const [w, f] = id.split('-'); return !!DATA.mediena[w] && (f === undefined || !!DATA.apdaila[f]); }
  return (t === 'baldas' || t === 'projektas') && Object.prototype.hasOwnProperty.call(DATA[t], id);
};
let memory = [];
const read = () => { try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); memory = d && d.v === 1 && Array.isArray(d.items) ? [...new Set(d.items.filter(valid))].slice(0, MAX) : []; } catch { /* saugykla neprieinama arba sugadinta */ if (!(memory instanceof Array)) memory = []; } return memory; };
const write = items => { memory = items; let ok = true; try { localStorage.setItem(KEY, JSON.stringify({ v: 1, items })); } catch { ok = false; } sync(); return ok; };
export const store = {
  items: () => [...memory],
  has: k => memory.includes(k),
  add(k) { if (!valid(k) || memory.includes(k)) return false; write([...memory, k].slice(-MAX)); return true; },
  remove(k) { const i = memory.indexOf(k); if (i < 0) return -1; write(memory.filter(x => x !== k)); return i; },
  insert(k, i) { if (valid(k) && !memory.includes(k)) { const a = [...memory]; a.splice(i, 0, k); write(a); } },
  replace(a, b) { if (!valid(b)) return; const l = memory.map(x => (x === a ? b : x)); write([...new Set(l)]); },
  removeAll(l) { write(memory.filter(x => !l.includes(x))); },
  clear() { const old = [...memory]; write([]); return old; }, restore(l) { write(l.filter(valid)); },
};
/** Žmogui skaitomas elemento aprašymas. */
export function info(key) {
  const i = key.indexOf(':'), t = key.slice(0, i), id = key.slice(i + 1);
  if (t === 'stalas') { const c = T.decode(id); return { t, id, title: `Stalas ${T.size(c)}`, detail: T.describe(c), price: T.price(c), url: `stalo-konfiguratorius.html#${id}`, cfg: c }; }
  if (t === 'mediena') { const [w, f] = id.split('-'); return { t, id, title: DATA.mediena[w].t, lq: DATA.lq[DATA.mediena[w].i], fin: !!f, detail: f ? `Apdaila: ${DATA.apdaila[f].toLowerCase()}` : DATA.mediena[w].look, img: DATA.mediena[w].i, url: `mediena.html#${w}` }; }
  const d = DATA[t][id]; return { t, id, title: d.t, detail: d.d, img: d.i, lq: DATA.lq[d.i], url: d.u };
}
export const thumb = i => `${ROOT}img/${i}-480.webp`;
function sync() {
  const n = memory.length;
  $$('.cnt').forEach(e => { e.textContent = n; e.classList.toggle('has', n > 0); });
  $$('[data-add]').forEach(b => { const on = memory.includes(b.dataset.add); b.setAttribute('aria-pressed', on); const l = $('[data-label]', b); if (l) l.textContent = on ? 'Išsaugota' : 'Išsaugoti'; });
  document.dispatchEvent(new CustomEvent('ab:projektas'));
}
let tt;
export function toast(text, { undo, link } = {}) {
  const el = $('[data-toast]'); clearTimeout(tt); el.classList.remove('bye'); el.innerHTML = `<span>${esc(text)}</span>${undo ? '<button type="button">Atšaukti</button>' : ''}${link ? `<a href="${ROOT}mano-projektas.html">Peržiūrėti</a>` : ''}`; el.hidden = false;
  if (undo) $('button', el).onclick = () => { undo(); hide(); };
  const hide = () => { el.classList.add('bye'); tt = setTimeout(() => { el.hidden = true; }, 220); };
  tt = setTimeout(hide, 8000);
  // kol rodyklė ar fokusas ant pranešimo, jis nedingsta
  const hold = () => clearTimeout(tt), go = () => { clearTimeout(tt); tt = setTimeout(hide, 3000); };
  el.onpointerenter = hold; el.onpointerleave = go; const u = $('button, a', el); if (u) { u.onfocus = hold; u.onblur = go; }
}
export function toggle(key) {
  if (store.has(key)) { const i = store.remove(key); toast(`Pašalinta: ${info(key).title}`, { undo: () => store.insert(key, i) }); }
  else if (store.add(key)) toast(`Išsaugota: ${info(key).title}`, { link: true });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) toggle(b.dataset.add); });
addEventListener('storage', e => { if (e.key === KEY) { read(); sync(); } });
addEventListener('pageshow', e => { if (e.persisted) { read(); sync(); } });
read(); sync();

/* Nuslinkus antraštė tampa ištisine juosta: turinys pro kraštus nebematomas */
const head = $('[data-header]');
if (head) { const st = () => head.classList.toggle('is-on', scrollY > 12); addEventListener('scroll', st, { passive: true }); st(); }

/* Slinkties užraktas, kai atidarytas langas: juostos vieta lieka, todėl turinys nepašoka */
const lock = on => { const h = document.documentElement; if (on && innerWidth > h.clientWidth) h.style.scrollbarGutter = 'stable'; h.style.overflow = on ? 'hidden' : ''; if (!on) h.style.scrollbarGutter = ''; };

/* ---------- Meniu ---------- */
const menu = $('#meniu');
if (menu) {
  
  $('[data-menu-open]').addEventListener('click', () => { menu.showModal(); lock(true); });
  $('[data-menu-close]').addEventListener('click', () => menu.close());
  let went = false; menu.addEventListener('close', () => { lock(false); if (!went) $('[data-menu-open]').focus(); went = false; });
  menu.addEventListener('click', e => { const a = e.target.closest('a'); if (e.target !== menu && !a) return; went = !!a; menu.close(); if (a?.hash && a.pathname === location.pathname) { const t = document.getElementById(a.hash.slice(1)); if (t) { t.tabIndex = -1; setTimeout(() => t.focus(), 0); } } });
  matchMedia('(min-width: 72.5em)').addEventListener('change', e => { if (e.matches && menu.open) menu.close(); });
}

/** Kojų ir briaunų tonas, artimas medienos nuotraukai. */
export const TONE = { azuolas: '#b08a5e', uosis: '#b89c7c', riesutmedis: '#6b4029', berzas: '#d9b98f' };
/** Stalviršis iš 15 cm pločio lamelių: kiekviena rodo kitą tos pačios medienos nuotraukos vietą. */
export const topImage = (wood, extra = '') => `<g${extra}>${Array.from({ length: 10 }, (_, i) => `<svg x="20" y="${50 + i * 15}" width="360" height="15.2" viewBox="0 0 360 15.2"><image href="${ROOT}img/mediena-${wood}-800.webp" width="372" height="465" preserveAspectRatio="none" transform="translate(${360 + ((i * 47) % 100)} ${-((i * 97) % 340)}) rotate(90)"/></svg><path d="M20 ${50 + i * 15}H380" stroke="#1f1a1a" stroke-opacity=".16" stroke-width=".4"/>`).join('')}</g>`;
const calc = $('[data-calc]');
if (calc) {
  const input = $('#calc-l'), svg = $('[data-plan]', calc);
  const draw = () => {
    const c = T.normalize({ ...T.DEFAULT, wood: $('input[name="wood"]:checked', calc).value, l: +input.value }), n = T.seats(c);
    svg.style.setProperty('--wt', TONE[c.wood]); svg.innerHTML = T.viewSVG(c, null, { img: topImage(c.wood) });
    $('[data-len]', calc).textContent = `${c.l} cm`; input.setAttribute('aria-valuetext', `${c.l} ${plural(c.l, 'centimetras', 'centimetrai', 'centimetrų')}`); $('[data-price]', calc).textContent = T.eur(T.price(c));
    $('[data-seats]', calc).textContent = `Vietų skaičius: apie ${n}`; $('[data-calc-link]', calc).href = `stalo-konfiguratorius.html#${T.encode(c)}`;
  };
  calc.addEventListener('input', draw); near(calc, draw);
}
/** Vykdo, kai elementas priartėja prie ekrano: brėžiniai netrukdo pirmam ekranui. */
function near(el, fn) { if (!('IntersectionObserver' in window)) { fn(); return; } const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: '500px' }); io.observe(el); }

/* ---------- „Baldai“ sąrašas antraštėje ---------- */
const dd = $('.dd');
if (dd) {
  const b = $('.dd__btn', dd), m = $('.dd__menu', dd), items = $$('a', m); const open = (o, f) => { b.setAttribute('aria-expanded', o); m.hidden = !o; if (o && f) f.focus(); };
  b.addEventListener('click', () => open(m.hidden)); b.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); open(true, items[0]); } });
  m.addEventListener('keydown', e => { const i = items.indexOf(document.activeElement), d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); items[(i + d + items.length) % items.length].focus(); } });
  dd.addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) { open(false); b.focus(); } }); document.addEventListener('pointerdown', e => { if (!dd.contains(e.target)) open(false); }); dd.addEventListener('focusout', e => { if (e.relatedTarget && !dd.contains(e.relatedTarget)) open(false); });
}

/* ---------- Nuotraukos iš anksto: įkėlus pirmą ekraną, likusios parsiunčiamos fone po tris, kad slenkant jau būtų ryškios ---------- */
const net = navigator.connection || {};
if (!net.saveData && !/2g/.test(net.effectiveType || '')) {
  const go = () => { const q = $$('img[loading="lazy"]'); const next = () => { const i = q.shift(); if (!i) return; i.loading = 'eager'; i.decode().catch(() => {}).then(next); }; next(); next(); next(); };
  const later = () => ('requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 1200 }) : setTimeout(go, 400));
  if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true });
}

/* ---------- Įmonės skaičiai: priartėjus suskaičiuoja iki HTML jau įrašytos reikšmės ---------- */
const nums = $$('.stats [data-count]');
if (nums.length && !calm() && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(l => l.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target); const el = e.target, to = +el.dataset.count, D = Math.min(1100, 420 + to * 2), t0 = performance.now();
    const tick = t => { const p = Math.max(0, Math.min(1, (t - t0) / D)); el.textContent = Math.round(to * (.6 + .4 * (1 - (1 - p) ** 3))); if (p < 1) requestAnimationFrame(tick); else el.textContent = to; };
    requestAnimationFrame(tick); setTimeout(() => { el.textContent = to; }, D + 400);
  }), { threshold: .6 });
  // tik didesni skaičiai ir tik žemiau ekrano: nuo dviejų trečdalių, kad niekada nebūtų rodomas nulis
  nums.filter(n => +n.dataset.count > 10 && n.getBoundingClientRect().top > innerHeight).forEach(n => { n.textContent = Math.round(n.dataset.count * .6); io.observe(n); });
}

/** Pasirinktą skirtuką telefone paslenka į matomą eilutės dalį (puslapis vertikaliai nejuda). */
export const intoRow = t => { const r = t.parentElement; if (r.scrollWidth > r.clientWidth) r.scrollLeft = t.offsetLeft - r.offsetLeft - 24; };

/* ---------- Galerijos filtras ---------- */
const flt = $('[data-filter]');
if (flt) {
  const gal = $('[data-gallery]'), cards = $$('.pcard', gal), btns = $$('[data-f]', flt);
  const set = (f, push) => {
    const apply = () => { let n = 0; gal.classList.toggle('pgrid--m', !f); gal.classList.toggle('pgrid--u', !!f); cards.forEach(c => { c.hidden = !!f && c.dataset.cat !== f; if (!c.hidden) c.dataset.i = ++n; }); gal.dataset.n = n; $('[data-filter-status]').textContent = `Rodoma: ${n} ${plural(n, 'pavyzdys', 'pavyzdžiai', 'pavyzdžių')}`; };
    btns.forEach(b => { const on = b.dataset.f === f; b.setAttribute('aria-pressed', on); if (on) intoRow(b); });
    if (push) history.pushState(null, '', f ? `#${f}` : location.pathname);
    apply(); if (push && !calm()) gal.animate([{ opacity: .3 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
  };
  flt.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) set(b.dataset.f, true); });
  const from = () => { const h = location.hash.slice(1); if (btns.some(b => b.dataset.f === h)) set(h, false); };
  from(); document.documentElement.classList.remove('wait'); addEventListener('popstate', from);
}

/* ---------- Nuotraukų langas ---------- */
let lb;
export function openPhotos(list, index, from) {
  if (!lb) {
    lb = document.createElement('dialog'); lb.className = 'lb'; lb.setAttribute('aria-label', 'Nuotraukos peržiūra');
    lb.innerHTML = '<div class="lb-in"><div class="lb-s"><img alt=""></div><div class="lb-b"><p aria-live="polite"></p><button type="button" data-p>Ankstesnė</button><button type="button" data-n>Kita</button><button type="button" data-x>Uždaryti</button></div></div>';
    document.body.append(lb); $('[data-x]', lb).onclick = () => lb.close();
    lb.addEventListener('close', () => { lock(false); lb.from?.focus(); });
    lb.addEventListener('click', e => { if (e.target.classList.contains('lb-s')) lb.close(); });
    let sx = null; lb.addEventListener('pointerdown', e => { sx = e.clientX; }); lb.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 60) lb.step?.(e.clientX < sx ? 1 : -1); sx = null; });
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') lb.step(1); if (e.key === 'ArrowLeft') lb.step(-1); });
  }
  const img = $('img', lb); img.draggable = false; let i = index;
  const show = () => { const p = list[i]; img.alt = p.alt; img.style.setProperty('--ar', p.w / p.h); img.src = p.small || p.src; if (p.small && p.small !== p.src) { const hi = new Image(); hi.src = p.src; hi.decode().then(() => { if (list[i] === p) img.src = p.src; }).catch(() => {}); } $('p', lb).textContent = `${p.alt}${list.length > 1 ? ` (${i + 1} iš ${list.length})` : ''}`; };
  lb.step = d => { if (list.length < 2) return; i = (i + d + list.length) % list.length; show(); };
  $('[data-p]', lb).hidden = $('[data-n]', lb).hidden = list.length < 2; $('[data-p]', lb).onclick = () => lb.step(-1); $('[data-n]', lb).onclick = () => lb.step(1);
  lb.from = from; show(); lb.showModal(); $('[data-x]', lb).focus(); lock(true);
  if (from && !calm()) { const a = from.getBoundingClientRect(); img.decode().catch(() => {}).then(() => { const b = img.getBoundingClientRect(); if (!b.width) return; const s = Math.max(.3, Math.min(1, a.width / b.width)); img.animate([{ transform: `translate(${a.x + a.width / 2 - b.x - b.width / 2}px,${a.y + a.height / 2 - b.y - b.height / 2}px) scale(${s})` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.23,1,.32,1)' }); }); }
}
const big = p => { const im = $('img', p); /* didelis AVIF tik jei naršyklė jį tikrai rodo, kitaip WebP */ const s = /\.avif$/.test(im.currentSrc) && $('source', p)?.srcset.split(', ').at(-1).split(' ')[0]; return { src: s ? new URL(s, location.href).href : im.src, alt: im.alt, small: im.complete && im.naturalWidth ? im.currentSrc : thumb(im.src.match(/([\w-]+)\.webp$/)[1]), w: +im.getAttribute('width'), h: +im.getAttribute('height') }; };
const grp = $('[data-zoom-group]');
if (grp) { const zs = $$('[data-zoom]', grp); zs.forEach((z, i) => z.addEventListener('click', () => openPhotos(zs.map(x => big($('picture', x))), i, z))); }
export { big };
