// Sugeneruoja V1 svetainę į projekto šaknį (GitHub Pages: main, /). Be priklausomybių. npm run build
// Turinys: src/data.mjs. Išvaizda: src/styles.css. Sugeneruotų *.html, js/, styles.css ranka nekeiskite.
import { mkdirSync, writeFileSync, readFileSync, readdirSync, copyFileSync } from 'node:fs';
import { dirname } from 'node:path';
import * as D from './src/data.mjs';
import * as T from './src/client/stalas.js';
import { boardSVG } from './src/boards.mjs';
const { SITE, CATEGORIES, PROJECTS, WOODS, FINISHES, BOARDS, STEPS, PREPARE, FACTORS, CARE, FAQ, ABOUT } = D;
const BASE = process.env.BASE_PATH || '/azuolo-baldai/'; const URL_ = process.env.SITE_URL || SITE.url;
const IMG = JSON.parse(readFileSync('src/images.json', 'utf8')); const V = Date.now().toString(36);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cat = id => CATEGORIES.find(c => c.id === id); const lc = s => (/^\p{Lu}{2}/u.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

const ICONS = {
  phone: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" stroke-width="1.6" stroke-linejoin="round"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2" stroke-width="1.6"/><path d="m3.5 6.5 8.5 6 8.5-6" stroke-width="1.6"/>',
  clock: '<circle cx="12" cy="12" r="9" stroke-width="1.6"/><path d="M12 7v5l3 2" stroke-width="1.6" stroke-linecap="round"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" stroke-width="1.6"/><circle cx="12" cy="9" r="2.5" stroke-width="1.6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  chev: '<path d="m6 9 6 6 6-6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  zoom: '<circle cx="11" cy="11" r="6.5" stroke-width="1.7"/><path d="m16 16 4.500 4.500M11 8v6M8 11h6" stroke-width="1.7" stroke-linecap="round"/>',
  upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  minus: '<path d="M6 12h12" stroke-width="1.8" stroke-linecap="round"/>',
  plus: '<path d="M6 12h12M12 6v12" stroke-width="1.8" stroke-linecap="round"/>',
  mark: '<path class="hf" d="M6.500 4h11a.8.8 0 0 1 .8.8V20.500L12 16.200 5.700 20.500V4.800A.8.8 0 0 1 6.500 4Z" stroke-width="1.7" stroke-linejoin="round"/>',
};
const ico = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">${ICONS[n]}</svg>`;
// Vienos šeimos linijinės ikonėlės: 32 px tinklelis, 1.4 linija
const LINE = {
  pokalbis: '<path d="M4 6h17v11H12l-5 4.500V17H4zM24 11h4v10h-3v4.500L20 21h-7v-1.500M8.500 10h8M8.500 13h5"/>',
  matavimas: '<path d="M4 23V14a8 8 0 0 1 16 0v9zM20 23h8v-4M23.500 23v-2.500M4 23h16"/><circle cx="12" cy="14.500" r="3.200"/>',
  projektas: '<path d="M4 6h24v20H4zM9 11.500h9.500v6H9zM22.500 11.500v6M21 11.500h3M21 17.500h3M9 21.500h9.500M9 20v3M18.500 20v3"/>',
  gamyba: '<path d="M3 23h26v-6h-9l-2.500-6H12l-2 6H3zM22 17c0-4 1.200-6.500 4.500-6.500M13.500 11l4 12M7 17v6"/>',
  montavimas: '<path d="M3 9h15.500v13.500H12M7 22.500H3V9M18.500 13.500h6L29 18v4.500h-2M22 22.500h-3.500M23.500 13.500V18H29"/><circle cx="9.500" cy="23" r="2.500"/><circle cx="24.500" cy="23" r="2.500"/>',
  nuotrauka: '<path d="M4 9.500h6L12.500 6h7L22 9.500h6V25H4z"/><circle cx="16" cy="17" r="4.500"/>',
  matmenys: '<path d="M3 12h26v9H3zM7.500 12v4M12 12v5.500M16.500 12v4M21 12v5.500M25.500 12v4"/>',
  pavyzdys: '<path d="M8 4h16v24l-8-6-8 6zM12 10h8M12 14h5"/>',
  namas: '<path d="M4 15.500 16 5l12 10.500M7.500 13v14h17V13M13 27v-8h6v8"/>',
  dizainas: '<path d="M5 27 7 20.500 22.500 5l4.500 4.500L11.500 25 5 27zM19.500 8l4.500 4.500M17 27h10"/>',
  verslas: '<path d="M4 12 6.500 5h19L28 12M4 12c0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0M6.500 16v11h19V16M12 27v-7h8v7"/>',
  statyba: '<path d="M5 28V9h11v19M16 28V15h11v13M3 28h26M9 13.500h3M9 18h3M9 22.500h3M20 19h3M20 23.500h3"/>',
  terminas: '<path d="M4 7h24v20H4zM4 13h24M10 4v5M22 4v5M12.500 20l2.500 2.500 5-5"/>',
};
const line = n => `<svg class="li" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.400" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${LINE[n]}</svg>`;
const STEP_I = ['pokalbis', 'matavimas', 'projektas', 'gamyba', 'montavimas'], PREP_I = ['nuotrauka', 'matmenys', 'pavyzdys', 'terminas'];
const drawn = n => line(n).replace('class="li"', 'class="li li--d"').replace(/<path /g, '<path pathLength="1" ');
const stats = (l, cls, foto = '') => `<dl class="stats ${cls}">${l.map(x => `<div><dt>${x.label}</dt><dd><span data-count="${x.n}">${x.n}</span>${x.plus ? '+' : ''}</dd></div>`).join('')}</dl>${l.some(x => x.demo) ? `<p class="illus stats__n"><strong>Skaičiai pavyzdiniai</strong>${foto || ', nes svetainė demonstracinė'}.</p>` : ''}`;
const stepsHTML = lvl => `<ol class="flow">${STEPS.map(([t, d], i) => `<li>${line(STEP_I[i])}<div><${lvl}><span class="flow__n">${i + 1}.</span> ${t}</${lvl}><p>${d}</p></div></li>`).join('')}</ol>`;
const logo = `<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="17" cy="17" r="15.500" stroke-width="1.500"/><circle cx="17" cy="17" r="10.500" stroke-width="1.400"/><circle cx="17" cy="17" r="6" stroke-width="1.300"/><path d="M17 11v12" stroke-width="1.300"/></svg>`;

function pic(r, name, alt, { sizes = '100vw', pos = '', lazy = true, high = false, cls = '', attrs = '', max = 1800 } = {}) {
  const m = IMG[name]; if (!m) throw new Error('Nėra nuotraukos ' + name);
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/avif" srcset="${m.ws.filter(w => w <= max).map(w => `${r}img/${name}-${w}.avif ${w}w`).join(', ')}" sizes="${sizes}"><img src="${r}img/${name}.webp" width="${m.w}" height="${m.h}" alt="${esc(alt)}" style="background-image:url(${m.b})${pos ? `;object-position:${pos};background-position:${pos}` : ''}"${high ? ' fetchpriority="high"' : ''}${lazy ? ' loading="lazy"' : ''} decoding="async"${attrs}></picture>`;
}
const save = (key, name, cls = '') => `<button class="save ${cls}" type="button" data-add="${key}" aria-pressed="false" aria-label="Išsaugoti: ${esc(name)}">${ico('mark')}<span data-label>Išsaugoti</span></button>`;
const NAV = [['projektai.html', 'Projektai'], ['mediena.html', 'Medžiagos'], ['kainos.html', 'Kainos'], ['apie.html', 'Apie mus'], ['index.html#kontaktai', 'Kontaktai']];
const illus = (t = 'Nuotraukos iliustracinės, ne mūsų atlikti darbai.') => `<p class="illus">${t}</p>`;
const heroAlt = c => PROJECTS.flatMap(p => p.images).find(i => i[0] === c.hero)[1];

function page({ path, title, desc, body, cls = '', scripts = [], nav = '', head = '', band = true, hold = false }) {
  const r = '../'.repeat(path.split('/').length - 1), here = nav || path;
  const a = ([h, t]) => `<a href="${r}${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a>`;
  const cats = CATEGORIES.map(c => ({ ...c, u: `${r}baldai/${c.id}.html` }));
  const html = `<!doctype html>
<html lang="lt" data-root="${r}">
<head>
<meta charset="utf-8">
${path === '404.html' ? `<base href="${BASE}">\n` : ''}<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${head}<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${URL_ ? `<link rel="canonical" href="${URL_}/${path === 'index.html' ? '' : path}">\n<meta property="og:image" content="${URL_}/img/og.jpg">` : ''}
<meta property="og:type" content="website"><meta property="og:locale" content="lt_LT"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta name="theme-color" content="#f6f2ea">
<link rel="icon" href="${r}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${r}fonts/playfair-1.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="${r}fonts/manrope-1.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}styles.css?v=${V}">
<script>document.documentElement.classList.add('js')</script>${hold ? "\n<script>if(location.hash.length>1){document.documentElement.classList.add('wait');setTimeout(function(){document.documentElement.classList.remove('wait')},8000)}</script>" : ''}
<link rel="modulepreload" href="${r}js/stalas.js?v=${V}"><link rel="modulepreload" href="${r}js/data.js?v=${V}">
<script type="module" src="${r}js/app.js?v=${V}"></script>
${scripts.map(s => `<script type="module" src="${r}js/${s}?v=${V}"></script>`).join('\n')}
</head>
<body class="${cls}">
<a class="skip" href="#turinys">Pereiti prie turinio</a>
<header class="site-header" data-header><div class="wrap"><div class="nav">
  <a class="logo" href="${r}index.html" aria-label="Ąžuolo Baldai, pradžia">${logo}<span class="logo__text"><strong>Ąžuolo</strong> Baldai</span></a>
  <nav class="nav__links" aria-label="Pagrindinis meniu">
    <div class="dd"><button class="dd__btn" type="button" aria-expanded="false" aria-controls="dd"${/^baldai/.test(here) ? ' data-on' : ''}>Baldai ${ico('chev')}</button>
      <div class="dd__menu" id="dd" hidden>${cats.map(c => `<a class="dd__item" href="${c.u}"><strong>${c.nav}</strong><span>${esc(c.types.slice(0, 3).map((t, i) => (i ? lc(t[1]) : t[1])).join(', '))}</span></a>`).join('')}<a class="dd__item" href="${r}stalo-konfiguratorius.html"><strong>Stalo konfigūratorius</strong><span>Matmenys, mediena ir pavyzdinė kaina</span></a></div></div>
    ${NAV.map(a).join('')}
  </nav>
  <a class="nav__phone" href="tel:${SITE.phoneHref}" aria-label="Skambinti ${SITE.phone}">${ico('phone')}<span>${SITE.phone}</span></a>
  <a class="nav__my" href="${r}mano-projektas.html"${here === 'mano-projektas.html' ? ' aria-current="page"' : ''} title="Išsaugoti pasirinkimai">${ico('mark')}<span class="vh">Išsaugoti pasirinkimai: </span><span class="cnt" data-count>0</span></a>
  <a class="btn btn--sm nav__cta" href="${r}uzklausa.html">Gauti pasiūlymą</a>
  <a class="nojs" href="#meniu-apacioje">Meniu</a><button class="burger" type="button" aria-haspopup="dialog" aria-label="Atidaryti meniu" data-menu-open><span></span><span></span></button>
</div></div></header>
<dialog class="mobile-menu" id="meniu" aria-label="Meniu"><div class="mm">
  <div class="mm__top"><span class="logo">${logo}<span class="logo__text"><strong>Ąžuolo</strong> Baldai</span></span><button class="mm__x" type="button" data-menu-close>Uždaryti</button></div>
  <nav aria-label="Meniu telefone"><details class="mm__g"${/^baldai/.test(here) ? ' open' : ''}><summary>Baldai ${ico('chev')}</summary>${cats.map(c => `<a href="${c.u}"${path === `baldai/${c.id}.html` ? ' aria-current="page"' : ''}>${c.nav}</a>`).join('')}<a href="${r}stalo-konfiguratorius.html"${path === 'stalo-konfiguratorius.html' ? ' aria-current="page"' : ''}>Stalo konfigūratorius</a></details>${NAV.map(a).join('')}${a(['procesas.html', 'Užsakymo eiga'])}</nav>
  <div class="mm__f"><a class="btn btn--block" href="${r}uzklausa.html">Gauti pasiūlymą</a><a class="btn btn--ghost btn--block" href="tel:${SITE.phoneHref}">${ico('phone')}${SITE.phone}</a></div>
</div></dialog>
<main id="turinys" tabindex="-1">
${body(r)}
${band ? `<section class="cta"><div class="wrap cta__in"><div><h2 class="h3">${band.t || 'Reikia baldų pagal matmenis?'}</h2><p>Atsiųskite baldo eskizą, nuotrauką arba apytikslius matmenis ir gaukite pasiūlymą.</p></div><div class="acts"><a class="btn" href="${r}uzklausa.html">Gauti pasiūlymą</a>${band.t ? `<a class="btn btn--ghost" href="${r}projektai.html">Peržiūrėti projektus</a>` : `<a class="btn btn--ghost" href="tel:${SITE.phoneHref}">${ico('phone')}${SITE.phone}</a>`}</div></div></section>` : ''}
</main>
<footer class="footer" id="meniu-apacioje"><div class="wrap">
  <div class="footer__top">
    <div class="footer__brand"><span class="logo logo--light">${logo}<span class="logo__text"><strong>Ąžuolo</strong> Baldai</span></span><p>Individualių baldų projektavimas ir gamyba Kaune.</p></div>
    <div class="footer__col"><h2>Baldai</h2>${cats.map(c => `<a href="${c.u}">${c.nav}</a>`).join('')}</div>
    <div class="footer__col"><h2>Informacija</h2><a href="${r}apie.html">Apie mus</a><a href="${r}stalo-konfiguratorius.html">Stalo konfigūratorius</a><a href="${r}mediena.html">Medžiagos ir apdaila</a><a href="${r}kainos.html">Pavyzdinės kainos</a><a href="${r}procesas.html">Užsakymo eiga</a><a href="${r}prieziura.html">Baldų priežiūra</a></div>
    <div class="footer__col"><h2>Kontaktai</h2><a href="tel:${SITE.phoneHref}">${SITE.phone}</a><a href="mailto:${SITE.email}">${SITE.email}</a><span>${SITE.address}</span><span>${SITE.hours}</span></div>
  </div>
  <div class="footer__bottom"><p><strong>Demonstracinė svetainė.</strong> Įmonė, skaičiai, kontaktai ir kainos pavyzdiniai, nuotraukos iliustracinės.</p><a href="${r}privatumas.html">Privatumo politika</a></div>
</div></footer>
<div class="toast" role="status" aria-live="polite" data-toast hidden></div>
</body>
</html>`;
  mkdirSync(dirname('./' + path), { recursive: true }); writeFileSync(path, html); return path;
}
const h = (e, t, side = '') => `<div class="section__head${side ? ' section__head--row' : ''}"><div>${e ? `<p class="eyebrow">${e}</p>` : ''}<h2 class="h2">${t}</h2></div>${side ? `<p class="section__side">${side}</p>` : ''}</div>`;
const ph = (e, t, lead, extra = '') => `<div class="wrap ph"><div>${e ? `<p class="eyebrow">${e}</p>` : ''}<h1 class="h1">${t}</h1></div><div class="ph__s"><p class="lead">${lead}</p>${extra}</div></div>`;
const crumb = (r, l) => l.map(([u, t]) => `<a href="${r}${u}">${t}</a>`).join('<span aria-hidden="true">/</span>');
const pcard = (r, p, sizes, first = 0, i = 0) => { const [im, alt, pos] = p.images[0]; return `<article class="pcard" data-cat="${p.cat}"${i ? ` data-i="${i}"` : ''}><span class="pcard__img">${pic(r, im, alt, { sizes, pos, lazy: !first, high: first === 1, max: 1200 })}</span><h3><a class="pcard__a" href="${r}projektai/${p.slug}.html">${esc(p.title)}</a></h3>${save('projektas:' + p.slug, p.title, 'save--i')}<p>${esc(p.materials)}</p><p class="pcard__l">${esc(p.lead)}</p></article>`; };
const rows = l => `<div class="prices">${l.map(([n, d, p]) => `<div class="row"><div><h3>${esc(n)}</h3><p>${esc(d)}</p></div><span>${p.replace(/ /g, '\u00a0')}</span></div>`).join('')}</div>`;
const viewBox = 'viewBox="4 20 428 226"';
const priceNote = '<p class="note"><strong>Pavyzdinės kainos.</strong> Tiksli kaina nurodoma sąmatoje.</p>';
const swatch = (def, eager) => `<fieldset data-group="wood"><legend>Mediena</legend><div class="sw">${WOODS.map(w => `<label><input type="radio" name="wood" value="${w.id}"${w.id === def ? ' checked' : ''}><span><img src="img/${w.img}-480.webp" width="480" height="600" alt=""${eager ? '' : ' loading="lazy"'} decoding="async">${w.name}</span></label>`).join('')}</div></fieldset>`;
const facts = l => `<dl class="facts">${l.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
const seg = (name, map, legend, def, sub = {}) => `<fieldset data-group="${name}"><legend>${legend}</legend><div class="seg">${Object.entries(map).map(([k, v]) => `<label><input type="radio" name="${name}" value="${k}"${def === k ? ' checked' : ''}><span>${name === 'wood' ? `<i style="background-image:url(img/mediena-${k}-480.webp)"></i>` : ''}${v.name}${sub[k] ? `<small>${sub[k]}</small>` : ''}</span></label>`).join('')}</div></fieldset>`;

const pages = [];
/* ---------- Pradžia ---------- */
const hm = IMG['hero-valgomasis'];
pages.push(page({
  path: 'index.html', cls: 'home', band: false, title: 'Baldai pagal individualų užsakymą Kaune | Ąžuolo Baldai', desc: 'Projektuojame ir gaminame virtuves, spintas, stalus ir kitus nestandartinius baldus. Projektų pavyzdžiai ir stalo konfigūratorius.',
  head: `<script>(function(m,h){h=location.hash.slice(1);if(m[h])location.replace(m[h]);else if(h.indexOf('f-')===0)location.replace('projektai.html');else if(h.indexOf('u-')===0)location.replace('uzklausa.html')})({darbai:'projektai.html',kainos:'kainos.html',skaiciuokle:'stalo-konfiguratorius.html',pavyzdziai:'mediena.html'})</script>
<link rel="preload" as="image" type="image/avif" imagesrcset="${hm.ws.map(w => `img/hero-valgomasis-${w}.avif ${w}w`).join(', ')}" imagesizes="100vw" fetchpriority="high">\n`,
  body: r => `
<section class="hero"><div class="hero__bg">${pic(r, 'hero-valgomasis', 'Valgomasis žalsvomis sienomis: medinis stalas, kėdės ir medinė komoda', { sizes: '100vw', lazy: false, high: true })}</div>
  <div class="wrap hero__in"><h1 class="hero__title">Baldai pagal individualų užsakymą</h1>
    <p class="hero__sub">Kaune projektuojame ir gaminame virtuves, spintas, stalus ir kitus nestandartinius baldus.</p>
    <div class="hero__actions"><a href="uzklausa.html" class="btn btn--light" data-testid="primary-cta">Gauti pasiūlymą</a><a href="projektai.html" class="btn btn--outline">Peržiūrėti projektus</a></div></div>
</section>

<section class="section" id="paslaugos"><div class="wrap">${h('', 'Ką gaminame', 'Baldus pritaikome nišoms, nuožulnioms luboms ir kitoms vietoms, kurioms standartiniai baldai netinka.')}
  <div class="cat">${CATEGORIES.map((c, i) => { const [n, alt, pos] = c.home; return `<a href="baldai/${c.id}.html" class="cat__a cat__a--${i + 1}"><span class="cat__i">${pic(r, n, alt, { sizes: i < 2 ? '(max-width: 700px) 92vw, 55vw' : '(max-width: 700px) 46vw, 38vw', pos, max: 1200, lazy: i > 1, attrs: i > 1 ? '' : ' fetchpriority="low"' })}</span><div class="cat__t"><h3>${c.make[0]}</h3>${ico('arrow')}</div><span class="cat__d">${c.make[1]}</span></a>`; }).join('')}</div>
</div></section>

<section class="section section--t" id="darbai"><div class="wrap">${h('', 'Projektų pavyzdžiai', '<a class="link-arrow" href="projektai.html">Visi projektai</a>')}
  <div class="strip" tabindex="0" role="group" aria-label="Projektų pavyzdžiai">${[PROJECTS[8], PROJECTS[5], PROJECTS[7]].map(p => pcard(r, p, '(max-width: 700px) 78vw, 42vw')).join('')}</div>${illus()}
</div></section>

<section class="section section--t" id="apie"><div class="wrap ab"><div class="ab__t"><h2 class="h2">Apie mus</h2><p>${ABOUT.home}</p>${stats(ABOUT.stats.filter(x => x.home), 'stats--s', ', nuotrauka iliustracinė')}<a class="link-arrow" href="apie.html">Daugiau apie mus</a></div><figure class="ab__i wipe-l">${pic(r, 'meistras-dirbtuve', 'Stalius prie darbastalio baldų dirbtuvėse', { sizes: '(max-width: 900px) 92vw, 54vw', pos: '50% 60%' })}</figure></div></section>

<section class="section section--alt" id="skaiciuokle"><div class="wrap calc" data-calc>
  <div class="calc__v"><svg ${viewBox} role="img" aria-label="Stalo vaizdas pagal pasirinktus matmenis" style="--wt:#b08a5e" data-plan>${T.viewSVG(T.DEFAULT)}</svg></div>
  <div class="calc__form"><h2 class="h2">Kiek kainuotų jūsų stalas?</h2>
    ${swatch('azuolas')}
    <fieldset><legend><label for="calc-l">Ilgis</label> <output data-len>180 cm</output></legend><input id="calc-l" type="range" min="120" max="300" step="5" value="180"><div class="range-scale"><span>120</span><span>300 cm</span></div></fieldset>
    <div class="calc__p"><div><p class="calc__label">Pavyzdinė kaina</p><p class="calc__price" data-price>${T.eur(T.price(T.DEFAULT))}</p><p class="calc__note" data-seats>Vietų skaičius: apie 6</p></div><a class="btn" href="stalo-konfiguratorius.html" data-calc-link>Konfigūruoti stalą</a></div>
    <p class="fine">Konfigūratoriuje pasirinksite formą, plotį, kojas, apdailą ir patikrinsite, ar stalas tilps kambaryje.</p></div>
</div></section>

<section class="section" id="mediena"><div class="wrap">${h('', 'Medienos rūšys', '<a class="link-arrow" href="mediena.html">Visos medžiagos</a>')}
  <div class="woods">${WOODS.map(w => `<a class="wood" href="mediena.html#${w.id}">${pic(r, w.img, w.name + ', medienos raštas iš arti', { sizes: '(max-width: 700px) 46vw, 23vw' })}<h3>${w.name}</h3><p>${w.look}</p></a>`).join('')}</div></div></section>

<section class="section section--line" id="procesas"><div class="wrap">${h('', 'Užsakymo eiga', '<a class="link-arrow" href="procesas.html">Kaip pasiruošti konsultacijai</a>')}${stepsHTML('h3')}</div></section>

<section class="section section--line" id="duk"><div class="wrap faq"><h2 class="h2">Dažniausi klausimai</h2><dl class="faq__list">${FAQ.map(([q, t]) => `<div><dt>${q}</dt><dd>${t}</dd></div>`).join('')}</dl></div></section>

<section class="contact" id="kontaktai"><div class="wrap contact__grid"><div class="contact__l"><h2 class="h2">Kontaktai</h2>
  <a class="contact__tel" href="tel:${SITE.phoneHref}">${SITE.phone}</a>
  <dl><div><dt>El. paštas</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div><div><dt>Darbo laikas</dt><dd>${SITE.hours}</dd></div><div><dt>Dirbtuvė</dt><dd>${SITE.address}<br><a href="https://www.google.com/maps/search/?api=1&amp;query=Kaunas" target="_blank" rel="noopener">Atidaryti „Google Maps“</a></dd></div></dl>
  <p class="contact__n">Kontaktai pavyzdiniai, bus pakeisti tikrais.</p></div>
  <form class="ask" action="uzklausa.html" method="get" novalidate data-quick><h3 class="h3">Greita užklausa</h3><p>Kitame žingsnyje pridėsite nuotraukas ir įrašysite kontaktus.</p>
    <div class="field"><label for="q-type">Kokių baldų reikia?</label><select id="q-type" name="tipas">${CATEGORIES.map(c => `<option value="${c.id}">${c.nav}</option>`).join('')}</select></div><div class="field"><label for="q-size">Apytiksliai matmenys</label><input id="q-size" name="matmenys" maxlength="120" placeholder="Pvz., niša 240 × 265 cm"></div><button class="btn btn--block" type="submit">Tęsti</button></form>
</div></section>` }));

/* ---------- Baldų grupės ---------- */
for (const c of CATEGORIES) {
  const ps = PROJECTS.filter(p => p.cat === c.id);
  pages.push(page({
    path: `baldai/${c.id}.html`, nav: 'baldai/', title: `${c.seo} | Ąžuolo Baldai`, desc: c.desc,
    body: r => `<div class="wrap ch"><div class="ch__t"><h1 class="h1">${c.title}</h1><p class="lead">${esc(c.lead)}</p><div class="acts"><a class="btn" href="${r}uzklausa.html?tipas=${c.id}">Gauti pasiūlymą</a>${save('baldas:' + c.id, c.nav)}</div></div><div class="ch__i">${pic(r, ...(c.top || [c.hero, heroAlt(c)]).slice(0, 2), { sizes: '(max-width: 900px) 92vw, 56vw', pos: (c.top || [])[2] || c.pos, lazy: false, high: true })}</div></div>
<section class="wrap types"><h2 class="h3">Ką galima užsakyti</h2><ul>${c.types.map(([k, t]) => `<li><a href="${r}uzklausa.html?tipas=${c.id}&amp;kas=${k}">${t}${ico('arrow')}</a></li>`).join('')}</ul></section>
<section class="section section--alt mt"><div class="wrap">${h('', 'Ką verta žinoti prieš užsakant')}${facts(c.facts)}</div></section>
${c.id === 'stalai' ? `<section class="wrap tcfg"><svg ${viewBox} aria-hidden="true" style="--wt:#b08a5e">${T.viewSVG({ ...T.DEFAULT, shape: 'ovalus', l: 220, w: 100 }, null, { dims: false, id: 'tv-s' })}</svg><div><h2 class="h2">Stalo konfigūratorius</h2><p class="lead">Pasirinkite medieną, formą ir matmenis. Matysite stalo vaizdą, vietų skaičių ir pavyzdinę kainą.</p><a class="btn" href="${r}stalo-konfiguratorius.html">Konfigūruoti stalą</a></div></section>` : ''}
<section class="section section--t"><div class="wrap two-c"><div><h2 class="h2">Pavyzdinės kainos</h2><p class="note">Tiksli kaina priklauso nuo matmenų, medžiagų ir furnitūros. Ji nurodoma sąmatoje.</p></div>${rows(c.prices)}</div></section>
<section class="section section--t"><div class="wrap">${h('', 'Projektų pavyzdžiai')}<div class="pgrid pgrid--u" data-n="${ps.length}">${ps.map((p, k) => pcard(r, p, '(max-width: 700px) 92vw, 54vw', 0, k + 1)).join('')}</div>${illus()}</div></section>` }));
}

/* ---------- Projektai ---------- */
pages.push(page({
  path: 'projektai.html', hold: true, title: 'Baldų projektų pavyzdžiai | Ąžuolo Baldai', desc: 'Virtuvių, spintų, stalų ir kitų baldų pavyzdžiai: galimos medžiagos, konstrukcija ir ką reikia patikrinti prieš gamybą.',
  body: r => `${ph('', 'Projektų pavyzdžiai', 'Iliustraciniai pavyzdžiai su galimomis medžiagomis ir konstrukcija. Tai nėra mūsų atlikti darbai.')}
<div class="wrap"><div class="filters" role="group" aria-label="Filtruoti pagal baldą" data-filter><button class="tab" type="button" data-f="" aria-pressed="true">Visi <span class="tab__n">${PROJECTS.length}</span></button>${CATEGORIES.map(c => `<button class="tab" type="button" data-f="${c.id}" aria-pressed="false">${c.nav} <span class="tab__n">${PROJECTS.filter(p => p.cat === c.id).length}</span></button>`).join('')}</div>
<p class="vh" role="status" data-filter-status></p><h2 class="vh">Pavyzdžių sąrašas</h2><div class="pgrid pgrid--m" data-gallery>${PROJECTS.map((p, i) => pcard(r, p, '(max-width: 700px) 92vw, 54vw', i < 5 ? i + 1 : 0)).join('')}</div></div>` }));
PROJECTS.forEach((p, i) => {
  const next = PROJECTS[(i + 1) % PROJECTS.length], c = cat(p.cat);
  const z = (r, [n, a, o], j, sizes, first, near) => `<button class="zm" type="button" data-zoom="${j}" aria-label="Padidinti nuotrauką: ${esc(a)}">${pic(r, n, a, { sizes, pos: o, lazy: !first && !near, high: first })}<span class="zm__i">${ico('zoom')}</span></button>`;
  const im = IMG[p.images[0][0]], kind = p.images.length > 2 ? 'set' : im.w > im.h ? 'wide' : 'tall';
  const spec = `<dl class="spec"><div><dt>Paskirtis</dt><dd>${esc(p.purpose)}</dd></div><div><dt>Galimos medžiagos</dt><dd>${esc(p.materials)}</dd></div><div><dt>Ką reikia patikrinti</dt><dd>${esc(p.check)}</dd></div></dl>`;
  const head = r => `<p class="crumb">${crumb(r, [['projektai.html', 'Projektai'], [`baldai/${c.id}.html`, c.nav]])}</p><h1 class="h1">${esc(p.title)}</h1><p class="lead">${esc(p.lead)}</p><div class="acts"><a class="btn" href="${r}uzklausa.html?projektas=${p.slug}">Teirautis apie panašų baldą</a>${save('projektas:' + p.slug, p.title)}</div>`;
  const build = `<section class="pj__b"><h2 class="h3">Konstrukcija</h2><dl>${p.build.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>`, note = illus('Iliustracinis pavyzdys, ne mūsų atliktas darbas. Medžiagos ir konstrukcija – galimas sprendimas.');
  const body = {
    set: r => `<div class="wrap pj pj--set"><div class="pj__m"><div class="pj__c" data-cover>${z(r, p.images[0], 0, '(max-width: 900px) 92vw, 58vw', true)}</div>${p.images.slice(1).map((m, j) => z(r, m, j + 1, '(max-width: 900px) 46vw, 34vw', false, true)).join('')}</div>${note}<div class="pj__x"><div class="pj__t">${head(r)}</div><div>${spec}${build}</div></div></div>`,
    wide: r => `<div class="pj pj--wide"><div class="wrap"><div class="pj__c" data-cover>${z(r, p.images[0], 0, '(max-width: 1360px) 92vw, 1232px', true)}</div>${note}<div class="pj__x"><div class="pj__t">${head(r)}${p.images[1] ? build : ''}</div><div>${spec}${p.images[1] ? z(r, p.images[1], 1, '(max-width: 900px) 92vw, 48vw', false) : build}</div></div></div></div>`,
    tall: r => `<div class="wrap pj pj--tall"><div><div class="pj__c" data-cover>${z(r, p.images[0], 0, '(max-width: 900px) 92vw, 46vw', true)}</div>${note}</div><div class="pj__t">${head(r)}${spec}${build}</div></div>`,
  }[kind];
  pages.push(page({
    path: `projektai/${p.slug}.html`, nav: 'projektai.html', title: `${p.title} | Projekto pavyzdys`, desc: p.lead.slice(0, 155),
    body: r => `<article data-zoom-group>${body(r)}</article>
<nav class="wrap nx" aria-label="Kitas projektas"><a href="${next.slug}.html"><span class="nx__i">${pic(r, next.images[0][0], '', { sizes: '200px', pos: next.images[0][2] })}</span><span><small>Kitas projektas</small><strong>${esc(next.title)}</strong></span>${ico('arrow')}</a></nav>` }));
});

/* ---------- Apie mus ---------- */
pages.push(page({
  path: 'apie.html', band: { t: 'Planuojate užsakyti baldus?' }, title: 'Apie mus – baldų gamyba Kaune | Ąžuolo Baldai', desc: 'Individualių baldų gamybos įmonė Kaune: projektavimas, medžiagų parinkimas, gamyba, apdaila ir montavimas. Kas dirba prie jūsų baldų ir kam juos gaminame.',
  body: r => `<div class="wrap ph ph--s"><h1 class="h1">Apie mus</h1><p class="lead">${ABOUT.lead}</p></div>
<div class="wrap"><figure class="ap__h"><div class="ap__hi">${pic(r, 'meistras-dirbtuve', 'Stalius prie darbastalio baldų dirbtuvėse, priekyje – oblius ir drožlės', { sizes: '(max-width: 1360px) 92vw, 1232px', pos: '50% 62%', lazy: false, high: true })}</div><figcaption class="illus">Nuotraukos iliustracinės: jose ne mūsų dirbtuvės ir ne mūsų darbuotojai.</figcaption></figure>
<div class="ap__in"><p class="ap__b">${ABOUT.text[0]}</p><div><p>${ABOUT.text[1]}</p><a class="link-arrow" href="projektai.html">Projektų pavyzdžiai</a></div></div></div>
<section class="wrap ap__s" aria-labelledby="ap-s"><h2 class="vh" id="ap-s">Įmonė skaičiais</h2>${stats(ABOUT.stats, 'stats--l')}</section>
<section class="section section--alt"><div class="wrap ap__g"><div class="ap__p"><figure class="ap__p1 wipe-u">${pic(r, 'meistras-kresle', 'Stalius dirbtuvėse apžiūri surinktą medinį krėslą', { sizes: '(max-width: 900px) 72vw, 34vw', pos: '50% 78%' })}</figure><figure class="ap__p2">${pic(r, 'meistras-oblius', 'Medinis oblius tarp drožlių', { sizes: '(max-width: 900px) 44vw, 20vw', pos: '60% 50%' })}</figure></div>
<div><h2 class="h2">Nuo brėžinio iki montavimo</h2><dl class="ap__w">${ABOUT.work.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl><div class="acts"><a class="link-arrow" href="procesas.html">Užsakymo eiga</a><a class="link-arrow" href="mediena.html">Medžiagos ir apdaila</a></div></div></div></section>
<section class="ap__k"><figure class="ap__ki wipe-l">${pic(r, 'komanda-brezinys', 'Trys žmonės, palinkę prie ant medinės plokštės patiesto brėžinio', { sizes: '(max-width: 900px) 100vw, 60vw', pos: '50% 38%' })}</figure><div class="ap__kt"><h2 class="h2">Komanda</h2><p>${ABOUT.team}</p><a class="link-arrow" href="procesas.html#sutartis">Kas nurodoma sutartyje</a><p class="illus">Komandos aprašymas pavyzdinis, nuotrauka iliustracinė.</p></div></section>
<section class="section"><div class="wrap"><h2 class="h2">Kam gaminame baldus</h2><ul class="ap__c">${ABOUT.clients.map(([i, t, d]) => `<li>${drawn(i)}<h3>${t}</h3><p>${d}</p></li>`).join('')}</ul></div></section>` }));

/* ---------- Mediena ---------- */
pages.push(page({
  path: 'mediena.html', title: 'Baldų medžiagos ir apdaila | Ąžuolo Baldai', desc: 'Ąžuolas, uosis, riešutmedis ir beržas, alyva ir lakas. Kuo skiriasi masyvas, faneruota plokštė, fanera, MDF ir LMDP.',
  body: r => `${ph('', 'Medžiagos ir apdaila', 'Medienos rūšys, apdaila ir plokštės: kuo jos skiriasi ir kur naudojamos.')}
<section class="wrap" aria-labelledby="m-r"><h2 class="vh" id="m-r">Medienos rūšys</h2><div class="lib" data-zoom-group>${WOODS.map((w, i) => `<article class="lib__a" id="${w.id}"><button class="zm" type="button" data-zoom="${i}" aria-label="Padidinti pavyzdį: ${w.name}">${pic(r, w.img, w.name + ', medienos paviršius iš arti', { sizes: '(max-width: 700px) 40vw, 24vw', lazy: false, high: !i })}<span class="zm__i">${ico('zoom')}</span></button><div class="lib__t"><h3>${w.name}</h3><p>${w.look}</p><dl><div><dt>Kur naudojama</dt><dd>${w.work}</dd></div><div><dt>Kas svarbu</dt><dd>${w.mind}</dd></div></dl><div class="lib__b"><a class="lnk" href="stalo-konfiguratorius.html#${T.encode({ ...T.DEFAULT, wood: w.id })}">Pasirinkti stalui</a>${save('mediena:' + w.id, w.name, 'save--i')}</div></div></article>`).join('')}</div>${illus('Riešutmedžio ir beržo nuotraukos: Achim Raschka ir <a href="https://commons.wikimedia.org/wiki/File:Furnier_messerbirke.jpg">MatthiasKabel</a>, <a href="https://commons.wikimedia.org/wiki/Category:Wood_by_species">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.lt">CC BY-SA 3.0</a>, apkirptos. Ąžuolo ir uosio pavyzdžiai: <a href="https://polyhaven.com/a/oak_veneer_01">Poly Haven</a>, CC0. Spalva ekrane gali skirtis, o apdaila ją taip pat keičia, todėl prieš užsakydami apžiūrėkite tikrą pavyzdį.')}</section>
<section class="section section--line fin"><div class="wrap fin__in"><div><h2 class="h2">Alyva ar lakas?</h2><p class="lead">Jei norite įbrėžimus pataisyti patys, rinkitės alyvą. Jei svarbesnė paprasta kasdienė priežiūra – laką.</p><a class="link-arrow" href="prieziura.html">Baldų priežiūra</a></div><dl>${FINISHES.map(f => `<div><dt>${f.name}</dt><dd>${f.text}</dd></div>`).join('')}</dl></div></section>
<section class="section section--alt"><div class="wrap">${h('', 'Plokštės ir masyvas', 'Schemose parodytas medžiagos pjūvis. Stalviršiams dažniausiai tinka masyvas, dideliems fasadams – faneruota plokštė.')}<div class="boards">${BOARDS.map(b => `<article>${boardSVG(b.id)}<div><h3>${b.name}</h3><p>${b.what}</p></div><dl><div><dt>Privalumas</dt><dd>${b.plus}</dd></div><div><dt>Trūkumas</dt><dd>${b.minus}</dd></div><div><dt>Kur naudojama</dt><dd>${b.use}</dd></div></dl></article>`).join('')}</div></div></section>` }));

/* ---------- Konfigūratorius ---------- */
pages.push(page({
  path: 'stalo-konfiguratorius.html', nav: 'baldai/', hold: true, cls: 'cfgp', band: false, title: 'Stalo konfigūratorius su pavyzdine kaina | Ąžuolo Baldai', desc: 'Pasirinkite stalo medieną, formą, matmenis, kojas ir apdailą. Matysite brėžinį mastelyje, vietų skaičių ir pavyzdinę kainą.', scripts: ['konfiguratorius.js'],
  body: r => `${ph('', 'Stalo konfigūratorius', 'Pasirinkite medieną, formą ir matmenis. Vaizdas ir pavyzdinė kaina atsinaujins iš karto.')}
<div class="wrap hold-w"><p class="hold" role="status">Įkeliamas pasirinktas stalas…</p><div class="cfg" data-cfg data-testid="configurator"><div class="cfg__v"><div class="cfg__s">
  <svg class="view" ${viewBox} role="img" aria-labelledby="vw-t" style="--wt:#b08a5e" data-view><title id="vw-t">Stalo vaizdas</title>${T.viewSVG(T.DEFAULT)}</svg>
  <div class="cfg__d"><figure><svg class="plan" viewBox="-6 0 412 276" role="img" aria-labelledby="pl-t" data-plan><title id="pl-t">Stalas iš viršaus</title></svg><figcaption>Iš viršaus</figcaption></figure><figure><svg class="side" viewBox="-6 0 412 92" role="img" aria-labelledby="sd-t" data-side><title id="sd-t">Stalas iš šono</title></svg><figcaption>Iš šono</figcaption></figure></div>
  <div class="cfg__p"><div><p class="calc__label">Pavyzdinė kaina</p><p class="calc__price" data-price data-testid="price">${T.eur(T.price(T.DEFAULT))}</p><p class="calc__note" data-seats>Vietų skaičius: apie 6</p></div><button class="btn btn--ghost" type="button" data-cfg-save data-testid="cfg-save">Išsaugoti</button></div><p class="fine cfg__n">Vaizdas iliustracinis: proporcijos tikros, o medienos raštas ir atspalvis gali skirtis.</p></div></div>
<form class="cfg__f" autocomplete="off">
  ${swatch('azuolas', true)}
  <fieldset data-group="shape"><legend>Stalviršio forma</legend><div class="opt">${Object.entries(T.SHAPE).map(([k, v]) => `<label><input type="radio" name="shape" value="${k}"${k === 'staciakampis' ? ' checked' : ''}><span><svg viewBox="0 0 64 40" aria-hidden="true">${{ staciakampis: '<rect x="8" y="9" width="48" height="22" rx=".5"/>', uzapvalintas: '<rect x="8" y="9" width="48" height="22" rx="6"/>', ovalus: '<ellipse cx="32" cy="20" rx="25" ry="12"/>', apvalus: '<circle cx="32" cy="20" r="14"/>' }[k]}</svg>${v.name}</span></label>`).join('')}</div></fieldset>
  <fieldset data-group="size"><legend>Matmenys</legend><div class="len"><label for="c-l" data-l-name>Ilgis</label><div class="len__b"><button type="button" data-step="-5" aria-label="Sumažinti 5 cm">${ico('minus')}</button><output data-l-out>180 cm</output><button type="button" data-step="5" aria-label="Padidinti 5 cm">${ico('plus')}</button></div></div><input id="c-l" type="range" name="l" min="120" max="300" step="5" value="180"><div data-w-row><p class="sublab" id="w-l">Plotis</p><div class="seg seg--j" role="group" aria-labelledby="w-l">${T.WIDTHS.map(w => `<label><input type="radio" name="w" value="${w}"${w === 90 ? ' checked' : ''}><span>${w} cm</span></label>`).join('')}</div></div><p class="fine" data-long hidden>Tokio ilgio stalui gali reikėti papildomo sutvirtinimo. Jį suderiname projektuodami.</p></fieldset>
  <fieldset data-group="legs"><legend>Kojos</legend><div class="legs">${[['medines', 'stalas-a3', 'Keturios kojos ir rėmas po stalviršiu', '30% 78%'], ['metalines', 'stalas-c1', 'Du rėmai, vidurys laisvas', '42% 78%']].map(([k, n, d, pos], i) => `<label><input type="radio" name="legs" value="${k}"${i ? '' : ' checked'}><span>${pic(r, n, '', { sizes: '(max-width: 700px) 44vw, 22vw', pos, lazy: false, attrs: ' fetchpriority="low"' })}<strong>${T.LEGS[k].name}</strong><small>${d}</small></span></label>`).join('')}</div><p class="fine">Nuotraukos iliustracinės: parodytas kojų tipas, o ne tikslus gaminys.</p></fieldset>
  <details class="more-o" data-more><summary><span>Apdaila ir briauna</span><small data-more-t>Alyva, tiesi briauna</small>${ico('chev')}</summary><div>${seg('finish', T.FINISH, 'Apdaila', 'alyva', { alyva: 'Lengviau pataisyti, bet reikia atnaujinti', lakas: 'Paprastesnė kasdienė priežiūra' })}
  <fieldset data-group="edge"><legend>Briaunos profilis</legend><div class="opt opt--3">${Object.entries(T.EDGE).map(([k, v]) => `<label><input type="radio" name="edge" value="${k}"${k === 'tiesi' ? ' checked' : ''}><span><svg viewBox="0 0 64 40" aria-hidden="true"><path d="${{ tiesi: 'M4 12H50V28H4', nuozulni: 'M4 12H54V15L36 28H4', apvali: 'M4 12H44a8 8 0 0 1 0 16H4' }[k]}"/></svg>${v.name}</span></label>`).join('')}</div></fieldset><p class="fine">Briaunos profilis pavyzdinės kainos nekeičia, bet bus nurodytas užklausoje.</p></div></details>
  <details class="more-o" data-room><summary><span>Ar tilps jūsų kambaryje?</span><small>Neprivaloma</small>${ico('chev')}</summary><div><div class="room"><div class="field"><label for="k-l">Kambario ilgis, cm</label><input id="k-l" inputmode="numeric" maxlength="4" autocomplete="off"></div><div class="field"><label for="k-w">Kambario plotis, cm</label><input id="k-w" inputmode="numeric" maxlength="4" autocomplete="off"></div></div><p class="fit" data-fit role="status" data-testid="fit"></p></div></details>
  <section class="sum" aria-labelledby="su-h"><h2 class="h3" id="su-h">Kainos sudėtis</h2><dl data-parts></dl><p class="fine" data-blank hidden>Apvalus ir ovalus stalviršis išpjaunamas iš stačiakampio ruošinio, todėl kaina skaičiuojama pagal ruošinio plotą, o ne pagal gatavo stalviršio plotą.</p>${priceNote}<div class="acts"><a class="btn" href="uzklausa.html" data-cfg-ask>Gauti pasiūlymą šiam stalui</a><button class="lnk" type="button" data-cfg-reset>Pradėti iš naujo</button></div></section>
</form></div></div><p class="vh" role="status" data-cfg-live></p>
<noscript><p class="wrap note">Konfigūratoriui reikia JavaScript. Stalo matmenis galite parašyti <a href="uzklausa.html">užklausoje</a>.</p></noscript>` }));

/* ---------- Kainos, procesas, priežiūra ---------- */
pages.push(page({
  path: 'kainos.html', title: 'Pavyzdinės baldų kainos | Ąžuolo Baldai', desc: 'Pavyzdinės virtuvių, spintų, stalų, svetainės ir miegamojo baldų kainos bei veiksniai, nuo kurių priklauso sąmata.', scripts: ['kainos.js'],
  body: r => `${ph('', 'Pavyzdinės kainos', 'Tiksli kaina priklauso nuo matmenų, medžiagų, furnitūros ir montavimo. Ji nurodoma sąmatoje.')}
<div class="wrap"><div class="tabs" data-tabs hidden>${CATEGORIES.map((c, i) => `<button class="tab" type="button" id="t-${c.id}" data-tab="${c.id}">${c.nav}</button>`).join('')}</div>${CATEGORIES.map(c => `<section class="panel" id="k-${c.id}" data-panel="${c.id}"><h2 class="h3">${c.nav}</h2>${rows(c.prices)}<p class="more more--l"><a class="link-arrow" href="${c.id === 'stalai' ? 'stalo-konfiguratorius.html' : `baldai/${c.id}.html`}">${c.id === 'stalai' ? 'Konfigūruoti stalą' : 'Plačiau apie šiuos baldus'} </a></p></section>`).join('')}</div>
<section class="section section--alt mt" id="veiksniai"><div class="wrap">${h('', 'Nuo ko priklauso kaina')}${facts(FACTORS)}</div></section>` }));
pages.push(page({
  path: 'procesas.html', title: 'Baldų užsakymo eiga | Ąžuolo Baldai', desc: 'Konsultacija, matavimas, projektavimas, gamyba ir montavimas. Ką paruošti konsultacijai.',
  body: r => `${ph('', 'Užsakymo eiga', 'Nuo konsultacijos iki sumontuotų baldų.')}
<div class="wrap">${stepsHTML('h2')}</div>
<section class="section"><div class="wrap prep"><figure class="prep__i">${pic(r, 'dirbtuve-matavimas', 'Meistras rulete matuoja faneros detales ant darbastalio', { sizes: '(max-width: 900px) 92vw, 40vw', lazy: false, pos: '70% 50%' })}<figcaption class="illus">Nuotrauka iliustracinė, ne iš mūsų dirbtuvės.</figcaption></figure><div><h2 class="h2">Ką paruošti konsultacijai</h2><ul class="prep__l">${PREPARE.map(([t, d], i) => `<li>${line(PREP_I[i])}<div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ul></div></div></section>
<section class="section section--alt terms" id="sutartis"><div class="wrap">${h('', 'Kas nurodoma sutartyje', 'Šias sąlygas suderiname ir surašome prieš pradėdami gaminti.')}<dl>${ABOUT.terms.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl><p class="illus">Svetainė demonstracinė, todėl konkrečios sąlygos čia nenurodytos.</p></div></section>` }));
pages.push(page({
  path: 'prieziura.html', title: 'Medinių baldų priežiūra: alyva ir lakas | Ąžuolo Baldai', desc: 'Kaip valyti ir atnaujinti alyvuotus bei lakuotus medinius baldus, kokios drėgmės reikia medienai ir ko vengti.',
  body: r => `${ph('', 'Baldų priežiūra', 'Alyvuotus ir lakuotus baldus reikia prižiūrėti skirtingai. Jei nežinote, kuo baldas padengtas, pasiteiraukite gamintojo.')}
<div class="wrap care">${['alyva', 'lakas'].map(k => `<section><h2 class="h3">${k === 'alyva' ? 'Alyvuota mediena' : 'Lakuota mediena'}</h2><ul class="dash">${CARE[k].map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>
<section class="section section--alt mt"><div class="wrap">${h('', 'Bendri patarimai')}${facts(CARE.bendra)}</div></section>` }));

/* ---------- Mano projektas ir užklausa ---------- */
pages.push(page({
  path: 'mano-projektas.html', band: false, title: 'Išsaugoti pasirinkimai | Ąžuolo Baldai', desc: 'Jūsų išsaugoti baldai, projektų pavyzdžiai, mediena ir stalo konfigūracijos vienoje vietoje.', scripts: ['projektas.js'],
  body: r => `${ph('', 'Išsaugoti pasirinkimai', 'Pasirinkimai saugomi tik šioje naršyklėje. Juos galite pridėti prie užklausos.')}<div class="wrap my" data-my data-testid="my-project"><p class="hold hold--on" role="status">Įkeliami išsaugoti pasirinkimai…</p><div class="my-0 my-0--s"><p class="lead">Išsaugotų pasirinkimų dar nėra. Paspauskite „Išsaugoti“ prie patikusio projekto, medienos ar stalo.</p><ul><li><a href="projektai.html">Projektų pavyzdžiai</a></li><li><a href="stalo-konfiguratorius.html">Stalo konfigūratorius</a></li><li><a href="mediena.html">Medžiagos</a></li></ul></div></div><noscript><p class="wrap note">Pasirinkimams išsaugoti reikia JavaScript. Pageidavimus galite aprašyti <a href="uzklausa.html">užklausoje</a>.</p></noscript>` }));
const fld = (id, label, input, hint = '', cls = '') => `<div class="field ${cls}" data-f="${id}"><label for="${id}">${label}</label>${input}${hint ? `<p class="hint" id="${id}-h">${hint}</p>` : ''}<p class="err" id="${id}-e" data-testid="form-error" hidden></p></div>`; const opt = '<span class="muted">(neprivaloma)</span>';
pages.push(page({
  path: 'uzklausa.html', band: false, title: 'Gauti pasiūlymą | Ąžuolo Baldai', desc: 'Nurodykite, kokių baldų reikia, ir pridėkite nuotrauką, eskizą ar brėžinį. Pradžiai pakanka apytikslių matmenų.', scripts: ['uzklausa.js'],
  body: r => `<div class="wrap uz"><div class="uz__s"><h1 class="h1">Gaukite pasiūlymą</h1><p class="lead">Įrašykite vardą ir telefono numerį arba el. pašto adresą. Kiti laukai neprivalomi, bet padės tiksliau įvertinti kainą.</p><div data-summary data-testid="summary"></div><p class="alt">Taip pat galite paskambinti: <a href="tel:${SITE.phoneHref}">${SITE.phone}</a></p></div>
<form class="form" novalidate data-form data-testid="contact-form"><p class="demo-n" data-demo><strong>Demonstracinė forma.</strong> Užklausos niekam nesiunčiamos.</p>
  <div class="form__grid">
  ${fld('vardas', 'Vardas', '<input id="vardas" name="vardas" autocomplete="name" maxlength="100" required>', '', 'field--full')}
  ${fld('telefonas', 'Telefono numeris', '<input id="telefonas" name="telefonas" type="tel" inputmode="tel" autocomplete="tel" maxlength="25" aria-describedby="kont-h">')}${fld('pastas', 'El. paštas', '<input id="pastas" name="pastas" type="email" inputmode="email" autocomplete="email" maxlength="150" aria-describedby="kont-h">')}
  <p class="hint field--full" id="kont-h">Nurodykite telefoną arba el. paštą.</p></div>
  <fieldset><legend>Kokių baldų reikia? <span class="muted">(galima pasirinkti kelis)</span></legend><div class="seg" data-types>${CATEGORIES.map(c => `<label><input type="checkbox" name="tipai[]" value="${c.id}"><span>${c.nav}</span></label>`).join('')}<label><input type="checkbox" name="tipai[]" value="kita"><span>Kita</span></label></div><div class="seg seg--sub" data-sub hidden></div></fieldset>
  <div class="form__grid">${fld('matmenys', `Apytiksliai matmenys ${opt}`, '<input id="matmenys" name="matmenys" maxlength="200" placeholder="Pvz., niša 240 × 265 cm">')}${fld('biudzetas', `Biudžetas ${opt}`, '<select id="biudzetas" name="biudzetas"><option value="">Dar nežinau</option><option value="iki-1000">Iki 1 000 €</option><option value="1000-3000">1 000–3 000 €</option><option value="3000-7000">3 000–7 000 €</option><option value="virs-7000">Daugiau nei 7 000 €</option></select>')}
  ${fld('zinute', `Papildoma informacija ${opt}`, '<textarea id="zinute" name="zinute" rows="4" maxlength="3000"></textarea>', '', 'field--full')}
  ${fld('failai', `Nuotraukos, eskizai ar brėžiniai ${opt}`, `<div class="upload"><input id="failai" name="failai[]" type="file" multiple accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf" aria-describedby="failai-h">${ico('upload')}<span aria-hidden="true">Pasirinkti failus</span></div><ul class="fl" data-files></ul>`, 'JPG, PNG arba PDF. Iki 5 failų, kiekvienas iki 10 MB, iš viso iki 20 MB', 'field--full')}
  ${fld('laikas', `Kada reikia baldų? ${opt}`, '<input id="laikas" name="laikas" maxlength="100" placeholder="Pvz., iki rugsėjo">', '', 'field--full')}</div>
  <div class="hp" aria-hidden="true"><label for="website">Svetainė</label><input id="website" name="website" tabindex="-1" autocomplete="off"></div>
  <div class="field" data-f="sutikimas"><label class="check"><input type="checkbox" id="sutikimas" name="sutikimas" value="1" data-testid="consent" required><span>Sutinku, kad mano duomenys būtų naudojami atsakyti į šią užklausą. <a href="privatumas.html">Privatumo politika</a></span></label><p class="err" id="sutikimas-e" data-testid="form-error" hidden></p></div>
  <noscript><p class="demo-n">Formai reikia JavaScript. Taip pat galite skambinti <a href="tel:${SITE.phoneHref}">${SITE.phone}</a> arba rašyti <a href="mailto:${SITE.email}">${SITE.email}</a>.</p></noscript><button class="btn btn--block" type="submit">Siųsti užklausą</button><div class="res" data-result role="alert" tabindex="-1" hidden></div></form></div>` }));
pages.push(page({ path: 'privatumas.html', band: false, title: 'Privatumo politika | Ąžuolo Baldai', desc: 'Kaip tvarkomi užklausos formoje pateikti duomenys ir kas saugoma jūsų naršyklėje.', body: () => `<div class="wrap prose"><h1 class="h1">Privatumo politika</h1>${readFileSync('src/privatumas.html', 'utf8')}</div>` }));
page({ path: '404.html', band: false, title: 'Puslapis nerastas | Ąžuolo Baldai', desc: 'Tokio puslapio nėra.', body: () => `<div class="wrap nf"><p class="eyebrow">404</p><h1 class="h1">Puslapis nerastas</h1><p class="lead">Puslapis perkeltas arba nuorodoje yra klaida.</p><div class="acts"><a class="btn" href="index.html">Į pradžią</a><a class="btn btn--ghost" href="projektai.html">Projektų pavyzdžiai</a></div></div>` });
// Seni V1 adresai
const go = (f, to, js = '') => writeFileSync(f, `<!doctype html><html lang="lt"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Puslapis perkeltas | Ąžuolo Baldai</title>${js}<meta http-equiv="refresh" content="0;url=${to}"></head><body><p>Puslapis perkeltas: <a href="${to}">atidaryti</a></p></body></html>`);
go('projektas.html', 'projektai.html'); go('informacija.html', 'procesas.html', "<script>if(location.hash==='#prieziura')location.replace('prieziura.html')</script>");

/* ---------- Failai ---------- */
const slim = t => t.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//')).join('\n');
mkdirSync('js', { recursive: true }); mkdirSync('fonts', { recursive: true });
for (const f of readdirSync('src/client')) writeFileSync(`js/${f}`, slim(readFileSync(`src/client/${f}`, 'utf8')).replace(/(from\s*'\.{1,2}\/[\w.]+\.js)'/g, `$1?v=${V}'`)); // ta pati ?v= visur, kad modulis nebūtų paleistas du kartus
for (const f of readdirSync('src/fonts').filter(f => f.endsWith('.woff2'))) copyFileSync(`src/fonts/${f}`, `fonts/${f}`);
copyFileSync('src/config.js', 'config.js');
const data = { baldas: Object.fromEntries(CATEGORIES.map(c => [c.id, { t: c.nav, d: c.types.map(t => t[1]).slice(0, 3).join(', '), i: c.home[0], u: `baldai/${c.id}.html`, types: c.types }])), projektas: Object.fromEntries(PROJECTS.map(p => [p.slug, { t: p.title, d: p.materials, i: p.images[0][0], u: `projektai/${p.slug}.html`, c: p.cat }])), mediena: Object.fromEntries(WOODS.map(w => [w.id, { t: w.name, look: w.look, work: w.work, mind: w.mind, i: w.img }])), apdaila: Object.fromEntries(FINISHES.map(f => [f.id, f.name])) };
data.lq = Object.fromEntries([...new Set([...Object.values(data.baldas), ...Object.values(data.projektas), ...Object.values(data.mediena)].map(x => x.i))].map(n => [n, IMG[n].b]));
writeFileSync('js/data.js', `// Sugeneruota iš src/data.mjs\nexport default ${JSON.stringify(data)};\n`);
writeFileSync('styles.css', readFileSync('src/styles.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').trim());
writeFileSync('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#2e5a4c"/><circle cx="16" cy="16" r="10" fill="none" stroke="#f6f2ea" stroke-width="1.6"/><circle cx="16" cy="16" r="5" fill="none" stroke="#f6f2ea" stroke-width="1.4"/></svg>`);
const php = o => '[' + Object.entries(o).map(([k, v]) => `'${k}' => '${v}'`).join(', ') + ']';
mkdirSync('api', { recursive: true }); writeFileSync('api/uzklausa.php', readFileSync('src/api/uzklausa.php', 'utf8').replace('@@TYPES@@', php({ ...Object.fromEntries(CATEGORIES.map(c => [c.id, c.nav])), kita: 'Kita' })).replace('@@DETAILS@@', php(Object.fromEntries(CATEGORIES.flatMap(c => c.types.map(([k, t]) => [`${c.id}:${k}`, t])))))); copyFileSync('src/api/.user.ini', 'api/.user.ini');
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n${URL_ ? `Sitemap: ${URL_}/sitemap.xml\n` : ''}`);
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p => p !== 'mano-projektas.html').map(p => `<url><loc>${URL_}/${p === 'index.html' ? '' : p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('src/pages.json', JSON.stringify(pages.map(p => (p === 'index.html' ? '' : p))));
console.log(`${pages.length + 1} puslapiai`);
