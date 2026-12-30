// Sugeneruoja V1 svetainę į projekto šaknį (GitHub Pages: main, /). Be priklausomybių. npm run build
// Turinys: src/data.mjs. Išvaizda: src/styles.css. Sugeneruotų *.html, js/, styles.css ranka nekeiskite.
import { mkdirSync, writeFileSync, readFileSync, readdirSync, copyFileSync } from 'node:fs';
import { dirname } from 'node:path';
import * as D from './src/data.mjs';
import * as T from './src/client/stalas.js';
import { boardSVG } from './src/boards.mjs';
const { SITE, CATEGORIES, PROJECTS, WOODS, FINISHES, BOARDS, STEPS, FACTORS, CARE, FAQ } = D;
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
  mark: '<path class="hf" d="M6.500 4h11a.8.8 0 0 1 .8.8V20.500L12 16.200 5.700 20.500V4.800A.8.8 0 0 1 6.500 4Z" stroke-width="1.7" stroke-linejoin="round"/>',
};
const ico = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">${ICONS[n]}</svg>`;
const logo = `<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="17" cy="17" r="15.500" stroke-width="1.500"/><circle cx="17" cy="17" r="10.500" stroke-width="1.400"/><circle cx="17" cy="17" r="6" stroke-width="1.300"/><path d="M17 11v12" stroke-width="1.300"/></svg>`;

function pic(r, name, alt, { sizes = '100vw', pos = '', lazy = true, high = false, cls = '', attrs = '' } = {}) {
  const m = IMG[name]; if (!m) throw new Error('Nėra nuotraukos ' + name);
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/avif" srcset="${m.ws.map(w => `${r}img/${name}-${w}.avif ${w}w`).join(', ')}" sizes="${sizes}"><img src="${r}img/${name}.webp" width="${m.w}" height="${m.h}" alt="${esc(alt)}"${pos ? ` style="object-position:${pos}"` : ''}${high ? ' fetchpriority="high"' : ''}${lazy ? ' loading="lazy"' : ''} decoding="async"${attrs}></picture>`;
}
const save = (key, name, cls = '') => `<button class="save ${cls}" type="button" data-add="${key}" aria-pressed="false" aria-label="Įsiminti: ${esc(name)}">${ico('mark')}<span data-label>Įsiminti</span></button>`;
const NAV = [['projektai.html', 'Projektai'], ['mediena.html', 'Mediena'], ['stalo-konfiguratorius.html', 'Konfigūratorius'], ['kainos.html', 'Kainos'], ['index.html#kontaktai', 'Kontaktai']];
const illus = (t = 'Nuotraukos iliustracinės: tai ne mūsų atlikti darbai.') => `<p class="illus">${t}</p>`;
const heroAlt = c => PROJECTS.flatMap(p => p.images).find(i => i[0] === c.hero)[1];

function page({ path, title, desc, body, cls = '', scripts = [], nav = '', head = '', band = true }) {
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
<script>document.documentElement.classList.add('js')</script>
<script type="module" src="${r}js/app.js?v=${V}"></script>
${scripts.map(s => `<script type="module" src="${r}js/${s}?v=${V}"></script>`).join('\n')}
</head>
<body class="${cls}">
<a class="skip" href="#turinys">Pereiti prie turinio</a>
<header class="site-header"><div class="wrap"><div class="nav">
  <a class="logo" href="${r}index.html" aria-label="Ąžuolo Baldai, pradžia">${logo}<span class="logo__text"><strong>Ąžuolo</strong> Baldai</span></a>
  <nav class="nav__links" aria-label="Pagrindinis meniu">
    <div class="dd"><button class="dd__btn" type="button" aria-expanded="false" aria-controls="dd"${/^baldai/.test(here) ? ' data-on' : ''}>Baldai ${ico('chev')}</button>
      <div class="dd__menu" id="dd" hidden>${cats.map(c => `<a class="dd__item" href="${c.u}"><strong>${c.nav}</strong><span>${esc(c.types.slice(0, 3).map((t, i) => (i ? lc(t[1]) : t[1])).join(', '))}</span></a>`).join('')}</div></div>
    ${NAV.map(a).join('')}
  </nav>
  <a class="nav__phone" href="tel:${SITE.phoneHref}" aria-label="Skambinti ${SITE.phone}">${ico('phone')}<span>${SITE.phone}</span></a>
  <a class="nav__my" href="${r}mano-projektas.html"${here === 'mano-projektas.html' ? ' aria-current="page"' : ''}>${ico('mark')}<span class="nav__my-t">Mano projektas</span> <span class="cnt" data-count>0</span><span class="vh" data-count-w> elementų</span></a>
  <a class="btn btn--sm nav__cta" href="${r}uzklausa.html">Gauti pasiūlymą</a>
  <button class="burger" type="button" aria-haspopup="dialog" aria-label="Atidaryti meniu" data-menu-open><span></span><span></span></button>
</div></div></header>
<dialog class="mobile-menu" id="meniu" aria-label="Meniu"><div class="mm">
  <div class="mm__top"><span class="logo">${logo}<span class="logo__text"><strong>Ąžuolo</strong> Baldai</span></span><button class="mm__x" type="button" data-menu-close>Uždaryti</button></div>
  <nav aria-label="Meniu telefone"><details class="mm__g"><summary>Baldai ${ico('chev')}</summary>${cats.map(c => `<a href="${c.u}">${c.nav}</a>`).join('')}</details>${NAV.map(a).join('')}${a(['procesas.html', 'Kaip dirbame'])}</nav>
  <div class="mm__f"><a class="btn btn--block" href="${r}uzklausa.html">Gauti pasiūlymą</a><a class="btn btn--ghost btn--block" href="tel:${SITE.phoneHref}">${ico('phone')}${SITE.phone}</a></div>
</div></dialog>
<main id="turinys" tabindex="-1">
${body(r)}
${band ? `<section class="wrap band-w"><div class="band"><div><h2 class="h3">Turite idėją <em>ar tik matmenis?</em></h2><p>Atsiųskite nuotrauką arba eskizą. Pasakysime, ar tai įmanoma ir nuo ko priklausys kaina.</p></div><div class="band__a"><a class="btn btn--light" href="${r}uzklausa.html">Gauti pasiūlymą</a><a class="btn btn--outline" href="tel:${SITE.phoneHref}">${ico('phone')}${SITE.phone}</a></div></div></section>` : ''}
</main>
<footer class="footer"><div class="wrap">
  <div class="footer__top">
    <div class="footer__brand"><span class="logo logo--light">${logo}<span class="logo__text"><strong>Ąžuolo</strong> Baldai</span></span><p>Mediniai baldai pagal individualius matmenis. Dirbtuvė Kaune.</p></div>
    <div class="footer__col"><h2>Baldai</h2>${cats.map(c => `<a href="${c.u}">${c.nav}</a>`).join('')}</div>
    <div class="footer__col"><h2>Planuojantiems</h2><a href="${r}stalo-konfiguratorius.html">Stalo konfigūratorius</a><a href="${r}mediena.html">Mediena ir apdaila</a><a href="${r}kainos.html">Orientacinės kainos</a><a href="${r}procesas.html">Kaip dirbame</a><a href="${r}prieziura.html">Baldų priežiūra</a></div>
    <div class="footer__col"><h2>Kontaktai</h2><a href="tel:${SITE.phoneHref}">${SITE.phone}</a><a href="mailto:${SITE.email}">${SITE.email}</a><span>${SITE.address}</span><span>${SITE.hours}</span></div>
  </div>
  <div class="footer__bottom"><p><strong>Demonstracinė svetainė.</strong> Kontaktai ir kainos pavyzdiniai, nuotraukos iliustracinės.</p><a href="${r}privatumas.html">Privatumo politika</a></div>
</div></footer>
<div class="toast" role="status" aria-live="polite" data-toast hidden></div>
</body>
</html>`;
  mkdirSync(dirname('./' + path), { recursive: true }); writeFileSync(path, html); return path;
}
const h = (e, t, side = '') => `<div class="section__head${side ? ' section__head--row' : ''}"><div><p class="eyebrow">${e}</p><h2 class="h2">${t}</h2></div>${side ? `<p class="section__side">${side}</p>` : ''}</div>`;
const ph = (e, t, lead, extra = '') => `<div class="wrap ph"><div><p class="eyebrow">${e}</p><h1 class="h1">${t}</h1></div><div class="ph__s"><p class="lead">${lead}</p>${extra}</div></div>`;
const crumb = (r, l) => l.map(([u, t]) => `<a href="${r}${u}">${t}</a>`).join('<span aria-hidden="true">/</span>');
const pcard = (r, p, sizes, first = 0) => { const [im, alt, pos] = p.images[0]; return `<article class="pcard" data-cat="${p.cat}"><a class="pcard__a" href="${r}projektai/${p.slug}.html" data-vt><span class="pcard__img">${pic(r, im, alt, { sizes, pos, lazy: !first, high: first === 1 })}</span><span class="pcard__tag">${cat(p.cat).one}</span><h3>${esc(p.title)}</h3></a><p>${esc(p.materials)}</p>${save('projektas:' + p.slug, p.title)}</article>`; };
const rows = l => `<div class="prices">${l.map(([n, d, p]) => `<div class="row"><div><h3>${esc(n)}</h3><p>${esc(d)}</p></div><span>${p.replace(/ /g, '\u00a0')}</span></div>`).join('')}</div>`;
const priceNote = '<p class="note"><strong>Pavyzdinės kainos.</strong> Jos rodo, kaip veiktų kainoraštis. Tikras kainas turi patvirtinti dirbtuvė.</p>';
const facts = l => `<dl class="facts">${l.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
const seg = (name, map, legend, def, sub = {}) => `<fieldset data-group="${name}"><legend>${legend}</legend><div class="seg">${Object.entries(map).map(([k, v]) => `<label><input type="radio" name="${name}" value="${k}"${def === k ? ' checked' : ''}><span>${name === 'wood' ? `<i style="background-image:url(img/mediena-${k}-480.webp)"></i>` : ''}${v.name}${sub[k] ? `<small>${sub[k]}</small>` : ''}</span></label>`).join('')}</div></fieldset>`;

const pages = [];
/* ---------- Pradžia ---------- */
const hm = IMG['hero-valgomasis'];
pages.push(page({
  path: 'index.html', cls: 'home', band: false, title: 'Mediniai baldai pagal matmenis Kaune | Ąžuolo Baldai', desc: 'Stalai, virtuvės, spintos, lentynos ir lovos pagal jūsų namų matmenis. Susidėliokite stalą, palyginkite medieną ir gaukite pasiūlymą.',
  head: `<script>(function(m,h){h=location.hash.slice(1);if(m[h])location.replace(m[h]);else if(h.indexOf('f-')===0)location.replace('projektai.html');else if(h.indexOf('u-')===0)location.replace('uzklausa.html')})({darbai:'projektai.html',kainos:'kainos.html',skaiciuokle:'stalo-konfiguratorius.html',pavyzdziai:'mediena.html'})</script>
<link rel="preload" as="image" type="image/avif" imagesrcset="${hm.ws.map(w => `img/hero-valgomasis-${w}.avif ${w}w`).join(', ')}" imagesizes="(max-width: 700px) 120vw, 100vw" fetchpriority="high">\n`,
  body: r => `
<section class="hero"><div class="hero__bg">${pic(r, 'hero-valgomasis', 'Valgomasis žalsvomis sienomis: medinis stalas, kėdės ir medinė komoda', { sizes: '(max-width: 700px) 120vw, 100vw', lazy: false, high: true })}</div>
  <div class="wrap hero__in"><p class="hero__eyebrow"><span></span>Baldų dirbtuvė Kaune</p>
    <h1 class="hero__title">Mediniai baldai, kurie lieka <em>kartoms</em></h1>
    <p class="hero__sub">Stalai, virtuvės ir spintos pagal jūsų namų matmenis. Nuo brėžinio iki montavimo.</p>
    <div class="hero__actions"><a href="uzklausa.html" class="btn btn--light" data-testid="primary-cta">Gauti pasiūlymą</a><a href="projektai.html" class="btn btn--outline">Projektų pavyzdžiai</a></div></div>
</section>
<section class="quick" aria-labelledby="q-h"><div class="wrap"><form class="quick__card" action="uzklausa.html" method="get" novalidate data-quick>
  <div class="quick__head"><h2 id="q-h">Nuo ko pradedame?</h2><p>Pasirinkite baldą, o likusius klausimus užduosime formoje.</p></div>
  <div class="field"><label for="q-type">Kokio baldo reikia?</label><select id="q-type" name="tipas">${CATEGORIES.map(c => `<option value="${c.id}">${c.nav}</option>`).join('')}</select></div>
  <div class="field"><label for="q-size">Apytiksliai matmenys</label><input id="q-size" name="matmenys" maxlength="120" placeholder="Pvz., niša 240 × 265 cm"></div>
  <button class="btn quick__btn" type="submit">Tęsti užklausą ${ico('arrow')}</button>
</form></div></section>

<section class="section" id="apie"><div class="wrap about__grid">
  <div class="about__media"><div class="about__img about__img--main">${pic(r, 'dirbtuve-zymejimas', 'Rankos pieštuku žymi medinę detalę, aplink drožlės ir kaltas', { sizes: '(max-width: 900px) 80vw, 40vw', pos: '46% 50%' })}</div><div class="about__img about__img--small">${pic(r, 'stalas-a3', 'Medinio stalo kampas ir koja iš arti', { sizes: '(max-width: 900px) 40vw, 20vw', pos: '45% 70%' })}</div></div>
  <div class="about__text"><p class="eyebrow">Apie dirbtuvę</p><h2 class="h2">Pirmiausia matuojame, <em>tik tada braižome</em></h2>
    <p class="lead">Kiekvieną baldą pritaikome vietai, kurioje jis stovės: nišai, nuožulnioms luboms ar didelės šeimos stalui.</p>
    <ul class="ticks"><li>${ico('check')}Brėžinyje matote matmenis, medžiagas ir furnitūrą</li><li>${ico('check')}Gaminame tik tai, ką patvirtinote</li><li>${ico('check')}Atvežame, sumontuojame ir sureguliuojame</li></ul>
    <a href="procesas.html" class="link-arrow">Kaip dirbame ${ico('arrow')}</a>${illus('Nuotraukos iliustracinės, ne iš mūsų dirbtuvės.')}</div>
</div></section>

<section class="section section--alt" id="paslaugos"><div class="wrap">${h('Baldai', 'Ką <em>gaminame</em>', 'Kiekvienoje grupėje rasite, ką išmatuoti ir kas lemia kainą.')}
  <div class="cards swipe">${CATEGORIES.map(c => `<a href="baldai/${c.id}.html" class="card">${pic(r, c.hero, heroAlt(c), { sizes: '(max-width: 640px) 82vw, (max-width: 1100px) 46vw, 30vw', pos: c.pos })}<div class="card__body"><h3 class="card__tag">${c.nav}</h3><p>${esc(c.types.slice(0, 3).map((t, i) => (i ? lc(t[1]) : t[1])).join(', '))}</p></div></a>`).join('')}
    <a href="stalo-konfiguratorius.html" class="card card--cfg"><svg viewBox="-6 0 412 250" aria-hidden="true">${T.planSVG({ ...T.DEFAULT, shape: 'ovalus', l: 220, w: 100 }).replace('id="tc"', 'id="tc-k"').replace('url(#tc)', 'url(#tc-k)')}</svg><div class="card__body"><h3 class="card__tag">Stalas pagal jus</h3><p>Pasirinkite formą, medieną ir ilgį, iškart matysite vietų skaičių.</p></div></a></div>${illus()}
</div></section>

<section class="section" id="darbai"><div class="wrap">${h('Projektai', 'Projektai <em>su paaiškinimais</em>', 'Prie kiekvieno pavyzdžio aprašyta, kaip tokį baldą gamintume ir ką matuotume pas jus.')}
  <div class="pgrid">${[PROJECTS[1], PROJECTS[4], PROJECTS[7]].map(p => pcard(r, p, '(max-width: 640px) 92vw, 30vw')).join('')}</div>
  <p class="more"><a href="projektai.html" class="btn btn--ghost">Visi projektų pavyzdžiai ${ico('arrow')}</a></p>${illus()}
</div></section>

<section class="section section--alt" id="skaiciuokle"><div class="wrap"><div class="calc" data-calc>
  <div class="calc__form"><p class="eyebrow">Skaičiuoklė</p><h2 class="h3">Kiek kainuotų <em>jūsų stalas?</em></h2>
    ${seg('wood', T.WOOD, 'Mediena', 'azuolas')}
    <fieldset><legend><label for="calc-l">Ilgis</label> <output data-len>180 cm</output></legend><input id="calc-l" type="range" min="120" max="300" step="5" value="180"><div class="range-scale"><span>120</span><span>300 cm</span></div></fieldset>
    <p class="calc__more">Formą, plotį, kojas, apdailą ir kambario dydį pasirinksite konfigūratoriuje.</p></div>
  <div class="calc__result"><svg class="plan" viewBox="-6 0 412 276" role="img" aria-label="Stalas iš viršaus su kėdėmis" data-plan></svg>
    <p class="calc__label">Pavyzdinė kaina</p><p class="calc__price" data-price>${T.eur(T.price(T.DEFAULT))}</p><p class="calc__note" data-seats>Telpa apie 6 žmones</p>
    <a class="btn btn--light" href="stalo-konfiguratorius.html" data-calc-link>Tęsti konfigūratoriuje ${ico('arrow')}</a></div>
</div></div></section>

<section class="section" id="mediena"><div class="wrap">${h('Mediena', 'Iš kokios <em>medienos?</em>', 'Spalva ir raštas – tik pradžia. Rūšis lemia, kaip baldas senės ir kaip jį prižiūrėsite.')}
  <div class="woods">${WOODS.map(w => `<a class="wood" href="mediena.html#${w.id}-alyva">${pic(r, w.img, w.name + ', medienos raštas iš arti', { sizes: '(max-width: 640px) 46vw, 22vw' })}<h3>${w.name}</h3><p>${w.work}</p></a>`).join('')}</div>
  <p class="more"><a class="btn btn--ghost" href="mediena.html">Palyginti medieną ir plokštes ${ico('arrow')}</a></p></div></section>

<section class="process" id="procesas"><div class="wrap process__in"><div class="process__intro"><p class="eyebrow eyebrow--light">Kaip dirbame</p><h2 class="h2">Penki žingsniai iki <em>jūsų namų</em></h2><p class="process__lead">Tikslių matmenų pradžioje nereikia. Pakanka nuotraukos ir apytikslio pločio.</p><a class="btn btn--outline" href="procesas.html">Ko reikės iš jūsų</a></div>
  <ol class="steps">${STEPS.map(([t, d], i) => `<li class="step"><span class="step__n" aria-hidden="true">${i + 1}</span><div><h3>${t}</h3><p>${d.split('. ')[0].replace(/\.$/, '')}.</p></div></li>`).join('')}</ol></div></section>

<section class="section" id="duk"><div class="wrap faq"><div class="faq__head"><p class="eyebrow">DUK</p><h2 class="h2">Dažniausi <em>klausimai</em></h2></div>
  <div class="faq__list">${FAQ.map(([q, t], i) => `<details class="faq__item" name="duk"${i ? '' : ' open'}><summary>${q}</summary><div class="faq__a"><p>${t}</p></div></details>`).join('')}</div></div></section>

<section class="section contact" id="kontaktai"><div class="wrap contact__grid"><div><p class="eyebrow">Kontaktai</p><h2 class="h2">Papasakokite apie savo <em>idėją</em></h2>
  <ul class="contact__list"><li><span class="ico">${ico('phone')}</span><div><small>Telefonas</small><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></div></li><li><span class="ico">${ico('mail')}</span><div><small>El. paštas</small><a href="mailto:${SITE.email}">${SITE.email}</a></div></li><li><span class="ico">${ico('pin')}</span><div><small>Dirbtuvė</small>${SITE.address}<br><a href="https://www.google.com/maps/search/?api=1&amp;query=Kaunas" target="_blank" rel="noopener">Atidaryti „Google Maps“</a></div></li><li><span class="ico">${ico('clock')}</span><div><small>Darbo laikas</small>${SITE.hours}</div></li></ul>
  <p class="note"><strong>Pavyzdiniai kontaktai.</strong> Bus pakeisti tikrais.</p></div>
  <div class="ask"><div class="ask__i">${pic(r, 'detale-stalvirsis', 'Ąžuolo stalviršis iš arti, ant jo lėkštės ir kriaušės', { sizes: '(max-width: 900px) 92vw, 44vw', pos: "50% 55%" })}</div><div class="ask__t"><h3 class="h3">Ką verta atsiųsti</h3><ul class="ticks"><li>${ico('check')}Visos sienos ar kambario nuotrauką</li><li>${ico('check')}Apytikslį plotį, aukštį ir gylį</li><li>${ico('check')}Baldo, kuris patinka, pavyzdį</li></ul><a class="btn btn--block" href="uzklausa.html">Pildyti užklausą ${ico('arrow')}</a></div></div>
</div></section>` }));

/* ---------- Baldų grupės ---------- */
for (const c of CATEGORIES) {
  const ps = PROJECTS.filter(p => p.cat === c.id);
  pages.push(page({
    path: `baldai/${c.id}.html`, nav: 'baldai/', title: `${c.nav} pagal individualius matmenis | Ąžuolo Baldai`, desc: c.lead,
    body: r => `<div class="wrap ch"><div class="ch__t"><p class="eyebrow">Baldai</p><h1 class="h1">${c.title}</h1><p class="lead">${esc(c.lead)}</p><div class="acts"><a class="btn" href="${r}uzklausa.html?tipas=${c.id}">Gauti pasiūlymą</a>${save('baldas:' + c.id, c.nav)}</div></div><div class="ch__i">${pic(r, c.hero, heroAlt(c), { sizes: '(max-width: 900px) 92vw, 46vw', pos: c.pos, lazy: false, high: true })}</div></div>
<section class="wrap types"><h2 class="h3">Dažniausiai užsakoma</h2><ul>${c.types.map(([k, t]) => `<li><a class="chip" href="${r}uzklausa.html?tipas=${c.id}&amp;kas=${k}">${t}</a></li>`).join('')}</ul></section>
<section class="section section--alt mt"><div class="wrap">${h('Prieš užsakant', 'Ką verta <em>žinoti</em>')}${facts(c.facts)}</div></section>
${c.id === 'stalai' ? `<section class="wrap band-w"><div class="band"><div><h2 class="h3">Susidėliokite stalą <em>patys</em></h2><p>Brėžinys mastelyje, vietų skaičius ir pavyzdinė kaina.</p></div><a class="btn btn--light" href="${r}stalo-konfiguratorius.html">Atidaryti konfigūratorių</a></div></section>` : ''}
<section class="section section--t"><div class="wrap two-c"><div><p class="eyebrow">Kainos</p><h2 class="h2">Nuo ko <em>skaičiuojama</em></h2>${priceNote}</div>${rows(c.prices)}</div></section>
<section class="section section--t"><div class="wrap">${h('Projektai', 'Panašių baldų <em>pavyzdžiai</em>')}<div class="pgrid">${ps.map(p => pcard(r, p, '(max-width: 640px) 92vw, 30vw')).join('')}</div>${illus()}</div></section>` }));
}

/* ---------- Projektai ---------- */
pages.push(page({
  path: 'projektai.html', title: 'Baldų projektų pavyzdžiai ir sprendimai | Ąžuolo Baldai', desc: 'Stalų, virtuvių, spintų, lentynų ir lovų pavyzdžiai su medžiagomis ir konstrukciniais sprendimais.',
  body: r => `${ph('Projektai', 'Projektų <em>pavyzdžiai</em>', 'Tai iliustraciniai pavyzdžiai, o ne mūsų atlikti darbai. Prie kiekvieno aprašyta, kaip tokį baldą būtų galima pagaminti jums.')}
<div class="wrap"><div class="filters" role="group" aria-label="Filtruoti pagal baldą" data-filter><button class="chip" type="button" data-f="" aria-pressed="true">Visi <span class="chip__n">${PROJECTS.length}</span></button>${CATEGORIES.map(c => `<button class="chip" type="button" data-f="${c.id}" aria-pressed="false">${c.nav} <span class="chip__n">${PROJECTS.filter(p => p.cat === c.id).length}</span></button>`).join('')}</div>
<p class="vh" role="status" data-filter-status></p><h2 class="vh">Pavyzdžių sąrašas</h2><div class="pgrid" data-gallery>${PROJECTS.map((p, i) => pcard(r, p, '(max-width: 640px) 92vw, (max-width: 900px) 46vw, 30vw', i < 3 ? i + 1 : 0)).join('')}</div></div>` }));
PROJECTS.forEach((p, i) => {
  const next = PROJECTS[(i + 1) % PROJECTS.length], c = cat(p.cat);
  const z = (r, [n, a, o], j, sizes, first, near) => `<button class="zm" type="button" data-zoom="${j}" aria-label="Padidinti nuotrauką: ${esc(a)}">${pic(r, n, a, { sizes, pos: o, lazy: !first && !near, high: first })}<span class="zm__i">${ico('zoom')}</span></button>`;
  pages.push(page({
    path: `projektai/${p.slug}.html`, nav: 'projektai.html', title: `${p.title} | Projekto pavyzdys`, desc: p.lead.slice(0, 155),
    body: r => `<article data-zoom-group><div class="wrap pj"><div class="pj__m"><div data-cover>${z(r, p.images[0], 0, '(max-width: 900px) 92vw, 54vw', true)}</div>${p.images.length > 1 ? `<div class="pj__g">${p.images.slice(1).map((m, j) => z(r, m, j + 1, '(max-width: 900px) 46vw, 27vw', false, true)).join('')}</div>` : ''}${illus('Iliustracinis pavyzdys: nuotraukose ne mūsų atliktas darbas.')}</div>
<div class="pj__t"><p class="crumb">${crumb(r, [['projektai.html', 'Projektai'], [`baldai/${c.id}.html`, c.nav]])}</p><h1 class="h1">${esc(p.title)}</h1><p class="lead">${esc(p.lead)}</p><dl class="spec"><div><dt>Paskirtis</dt><dd>${esc(p.purpose)}</dd></div><div><dt>Medžiagos</dt><dd>${esc(p.materials)}</dd></div><div><dt>Pas jus matuotume</dt><dd>${esc(p.check)}</dd></div></dl><div class="acts"><a class="btn" href="${r}uzklausa.html?projektas=${p.slug}">Noriu panašaus</a>${save('projektas:' + p.slug, p.title)}</div></div></div>
<section class="section section--alt mt"><div class="wrap">${h('Konstrukcija', 'Kaip tokį baldą <em>gamintume</em>')}${facts(p.build)}</div></section></article>
<nav class="wrap nx" aria-label="Kitas projektas"><a href="${next.slug}.html" data-vt><span class="nx__i">${pic(r, next.images[0][0], '', { sizes: '200px', pos: next.images[0][2] })}</span><span><small>Kitas pavyzdys</small><strong>${esc(next.title)}</strong></span>${ico('arrow')}</a></nav>` }));
});

/* ---------- Mediena ---------- */
const sample = (side, w) => `<div class="sm" data-sm="${side}"><button class="sm__i" type="button" data-sm-zoom aria-label="Padidinti medienos pavyzdį">${WOODS.map(x => { const on = x.id === w, t = pic('', x.img, x.name + ', medienos paviršius iš arti', { sizes: '(max-width: 640px) 46vw, 44vw', cls: on ? 'on' : '', lazy: false, high: on && side === 'a', attrs: ` data-w="${x.id}"` }); return on ? t : `<template data-w="${x.id}">${t}</template>`; }).join('')}</button>
<fieldset><legend>${side === 'a' ? 'Pirmas pavyzdys' : 'Antras pavyzdys'}</legend><div class="seg">${WOODS.map(x => `<label><input type="radio" name="w-${side}" value="${x.id}"${x.id === w ? ' checked' : ''}><span>${x.name}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>Apdaila</legend><div class="seg">${FINISHES.map((x, i) => `<label><input type="radio" name="f-${side}" value="${x.id}"${i ? '' : ' checked'}><span>${x.name}</span></label>`).join('')}</div></fieldset>
<dl class="spec" data-sm-info>${[["Raštas", "look"], ["Kur tinka", "work"], ["Turėkite omenyje", "mind"]].map(([t, k]) => `<div><dt>${t}</dt><dd>${WOODS.find(x => x.id === w)[k]}</dd></div>`).join("")}</dl><div class="acts"><a class="btn btn--sm" data-sm-table href="stalo-konfiguratorius.html">Naudoti stalui</a>${save(`mediena:${w}-alyva`, w)}</div></div>`;
pages.push(page({
  path: 'mediena.html', title: 'Mediena ir apdaila: masyvas, fanera, MDF | Ąžuolo Baldai', desc: 'Palyginkite ąžuolą, uosį, riešutmedį ir beržą, alyvą ir laką. Kuo skiriasi masyvas, faneruota plokštė, fanera, MDF ir MDP.', scripts: ['mediena.js'],
  body: r => `${ph('Mediena', 'Palyginkite du pavyzdžius <em>greta</em>', 'Pasirinkite medieną kiekvienoje pusėje. Paspaudę nuotrauką pamatysite rieves iš arti.')}
<div class="wrap"><div class="smp" data-samples>${sample('a', 'azuolas')}${sample('b', 'riesutmedis')}</div>${illus('Medienos nuotraukos: Achim Raschka, <a href="https://commons.wikimedia.org/wiki/Category:Wood_by_species">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.lt">CC BY-SA 3.0</a>, apkirptos. Jose matyti rūšis, o ne apdaila. Ekrane tonas skiriasi, todėl prieš užsakydami paprašykite tikro pavyzdžio.')}</div>
<section class="section section--alt mt"><div class="wrap">${h('Apdaila', 'Alyva <em>ar lakas?</em>')}${facts(FINISHES.map(f => [f.name, f.text]))}<p class="tip"><strong>Trumpai:</strong> jei svarbiau pojūtis ranka ir galimybė pataisyti patiems, rinkitės alyvą. Jei svarbiau kuo mažiau priežiūros – laką. <a href="prieziura.html">Kaip prižiūrėti</a></p></div></section>
<section class="section"><div class="wrap">${h('Plokštės', 'Kas yra <em>po paviršiumi</em>', '„Medinis“ gali reikšti penkis skirtingus dalykus. Schemose – plokštės pjūvis iš šono.')}<div class="boards">${BOARDS.map(b => `<article>${boardSVG(b.id)}<h3>${b.name}</h3><p>${b.what}</p><dl class="spec"><div><dt>Privalumas</dt><dd>${b.plus}</dd></div><div><dt>Trūkumas</dt><dd>${b.minus}</dd></div><div><dt>Kur naudojama</dt><dd>${b.use}</dd></div></dl></article>`).join('')}</div></div></section>` }));

/* ---------- Konfigūratorius ---------- */
pages.push(page({
  path: 'stalo-konfiguratorius.html', cls: 'cfgp', band: false, title: 'Stalo konfigūratorius su pavyzdine kaina | Ąžuolo Baldai', desc: 'Pasirinkite stalo medieną, formą, matmenis, kojas ir apdailą. Matysite brėžinį mastelyje, vietų skaičių ir pavyzdinę kainą.', scripts: ['konfiguratorius.js'],
  body: r => `${ph('Stalo konfigūratorius', 'Stalas <em>pagal jus</em>', 'Brėžinys nubraižytas mastelyje: ilgesnis stalas ir čia bus ilgesnis.')}
<div class="wrap"><div class="cfg" data-cfg data-testid="configurator"><div class="cfg__v"><div class="cfg__s">
  <svg class="plan" viewBox="-6 0 412 276" role="img" aria-labelledby="pl-t" data-plan><title id="pl-t">Stalas iš viršaus</title></svg><svg class="side" viewBox="-6 0 412 92" role="img" aria-labelledby="sd-t" data-side><title id="sd-t">Stalas iš šono</title></svg>
  <div class="cfg__p"><div><p class="calc__label">Pavyzdinė kaina</p><p class="calc__price" data-price data-testid="price">${T.eur(T.price(T.DEFAULT))}</p><p class="calc__note" data-seats>Telpa apie 6 žmones</p></div><button class="btn btn--light" type="button" data-cfg-save data-testid="cfg-save">Į mano projektą</button></div></div></div>
<form class="cfg__f" autocomplete="off">
  ${seg('wood', T.WOOD, 'Mediena', 'azuolas')}${seg('shape', T.SHAPE, 'Stalviršio forma', 'staciakampis')}
  <fieldset data-group="size"><legend>Matmenys</legend><label class="rng" for="c-l"><span data-l-name>Ilgis</span> <output data-l-out>180 cm</output></label><input id="c-l" type="range" name="l" min="120" max="300" step="5" value="180"><div data-w-row><p class="sublab" id="w-l">Plotis</p><div class="seg" role="group" aria-labelledby="w-l">${T.WIDTHS.map(w => `<label><input type="radio" name="w" value="${w}"${w === 90 ? ' checked' : ''}><span>${w} cm</span></label>`).join('')}</div></div></fieldset>
  <fieldset data-group="room"><legend>Ar tilps jūsų kambaryje? <span class="muted">(neprivaloma)</span></legend><div class="room"><div class="field"><label for="k-l">Kambario ilgis, cm</label><input id="k-l" inputmode="numeric" maxlength="4" autocomplete="off"></div><div class="field"><label for="k-w">Kambario plotis, cm</label><input id="k-w" inputmode="numeric" maxlength="4" autocomplete="off"></div></div><p class="fit" data-fit role="status" data-testid="fit"></p></fieldset>
  ${seg('legs', T.LEGS, 'Kojos', 'medines', { medines: 'Kampuose, su rėmu', metalines: 'Vidurys lieka laisvas' })}<figure class="side-m"><figcaption>Vaizdas iš šono</figcaption><svg class="side" viewBox="-6 0 412 92" aria-hidden="true" data-side-m></svg></figure>${seg('edge', T.EDGE, 'Briaunos profilis', 'tiesi')}<p class="fine">Briaunos profilis pavyzdinės kainos nekeičia. Jis bus nurodytas užklausoje.</p>
  ${seg('finish', T.FINISH, 'Apdaila', 'alyva', { alyva: 'Matinė, lengva atnaujinti', lakas: 'Mažiau kasdienės priežiūros' })}
  <section class="sum" aria-labelledby="su-h"><h2 class="h3" id="su-h">Iš ko susideda <em>kaina</em></h2><dl data-parts></dl>${priceNote}<div class="acts"><a class="btn" href="uzklausa.html" data-cfg-ask>Siųsti su užklausa ${ico('arrow')}</a><button class="lnk" type="button" data-cfg-reset>Pradėti iš naujo</button></div></section>
</form></div></div><p class="vh" role="status" data-cfg-live></p>
<noscript><p class="wrap note">Konfigūratoriui reikia JavaScript. Stalo matmenis galite parašyti <a href="uzklausa.html">užklausoje</a>.</p></noscript>` }));

/* ---------- Kainos, procesas, priežiūra ---------- */
pages.push(page({
  path: 'kainos.html', title: 'Orientacinės baldų kainos ir kas jas lemia | Ąžuolo Baldai', desc: 'Pavyzdinis stalų, virtuvių, spintų, lentynų ir lovų kainoraštis bei veiksniai, nuo kurių priklauso galutinė sąmata.', scripts: ['kainos.js'],
  body: r => `${ph('Kainos', 'Orientacinės <em>kainos</em>', 'Tikslią kainą galima pasakyti tik išmatavus vietą ir pasirinkus medžiagas. Čia matote, nuo ko skaičiuojama.')}
<div class="wrap">${priceNote}<div class="tabs" data-tabs hidden>${CATEGORIES.map((c, i) => `<button class="chip" type="button" id="t-${c.id}" data-tab="${c.id}">${c.nav}</button>`).join('')}</div>${CATEGORIES.map(c => `<section class="panel" id="k-${c.id}" data-panel="${c.id}"><h2 class="h3">${c.nav}</h2>${rows(c.prices)}<p class="more more--l"><a class="link-arrow" href="${c.id === 'stalai' ? 'stalo-konfiguratorius.html' : `baldai/${c.id}.html`}">${c.id === 'stalai' ? 'Suskaičiuoti pagal savo matmenis' : 'Ką žinoti prieš užsakant'} ${ico('arrow')}</a></p></section>`).join('')}</div>
<section class="section section--alt mt" id="veiksniai"><div class="wrap">${h('Sąmata', 'Kas keičia <em>kainą</em>')}${facts(FACTORS)}</div></section>` }));
pages.push(page({
  path: 'procesas.html', title: 'Kaip gaminami baldai pagal užsakymą | Ąžuolo Baldai', desc: 'Penki etapai nuo pirmos nuotraukos iki sumontuoto baldo ir ką kiekviename iš jų turite padaryti jūs.',
  body: r => `${ph('Kaip dirbame', 'Nuo nuotraukos iki <em>sumontuoto baldo</em>', 'Penki etapai. Prie kiekvieno parašyta, ko reikia iš jūsų.')}
<section class="process process--r"><div class="wrap process__in"><div class="process__img">${pic(r, 'dirbtuve-matavimas', 'Meistras rulete matuoja faneros detales ant darbastalio', { sizes: '(max-width: 900px) 92vw, 42vw', lazy: false, high: true, pos: '60% 50%' })}<p class="illus illus--d">Nuotrauka iliustracinė, ne iš mūsų dirbtuvės.</p></div><ol class="steps">${STEPS.map(([t, d, y], i) => `<li class="step"><span class="step__n" aria-hidden="true">${i + 1}</span><div><h2>${t}</h2><p>${d}</p><span class="step__t">${y}</span></div></li>`).join('')}</ol></div></section>
<section class="section"><div class="wrap">${h('Pasiruošimas', 'Ką paruošti prieš <em>pirmą pokalbį</em>')}${facts([['Nuotrauka', 'Visos sienos ar kambario vaizdas, ne tik kampas, kuriame stovės baldas.'], ['Apytiksliai matmenys', 'Plotis, aukštis ir gylis. Kelių centimetrų paklaida pradžioje nesvarbi.'], ['Pavyzdys', 'Baldo, kuris patinka, nuotrauka. Naudinga parašyti ir kas jame nepatinka.'], ['Terminas', 'Jei laukia remontas ar kraustymasis, pasakykite datą. Gamybos terminą dirbtuvė patvirtina kartu su sąmata.']])}${illus()}</div></section>` }));
pages.push(page({
  path: 'prieziura.html', title: 'Medinių baldų priežiūra: alyva ir lakas | Ąžuolo Baldai', desc: 'Kaip valyti ir atnaujinti alyvuotus bei lakuotus medinius baldus, kokios drėgmės reikia medienai ir ko vengti.',
  body: r => `${ph('Priežiūra', 'Kad baldas gražiai <em>sentų</em>', 'Pirmiausia sužinokite, kuo jis padengtas. Užlašinkite lašą vandens nematomoje vietoje: ant lako jis lieka, į alyvuotą medieną po kelių minučių pradeda gertis.')}
<div class="wrap care">${['alyva', 'lakas'].map(k => `<section><h2 class="h3">${k === 'alyva' ? 'Alyvuota mediena' : 'Lakuota mediena'}</h2><ul class="ticks">${CARE[k].map(x => `<li>${ico('check')}<span>${x}</span></li>`).join('')}</ul></section>`).join('')}</div>
<section class="section section--alt mt"><div class="wrap">${h('Visiems baldams', 'Drėgmė, saulė <em>ir šiluma</em>')}${facts(CARE.bendra)}</div></section>` }));

/* ---------- Mano projektas ir užklausa ---------- */
pages.push(page({
  path: 'mano-projektas.html', band: false, title: 'Mano projektas | Ąžuolo Baldai', desc: 'Jūsų įsiminti baldai, projektų pavyzdžiai, mediena ir stalo konfigūracijos vienoje vietoje.', scripts: ['projektas.js'],
  body: r => `${ph('Jūsų pasirinkimai', 'Mano <em>projektas</em>', 'Viskas, ką įsiminėte. Sąrašas saugomas tik šioje naršyklėje, paskyros nereikia.')}<div class="wrap my" data-my data-testid="my-project"><div class="my-0"><p class="lead">Kol kas čia tuščia. Paspauskite „Įsiminti“ prie patikusio pavyzdžio arba susidėliokite stalą.</p><ul><li><a href="projektai.html">Peržiūrėti projektų pavyzdžius</a></li><li><a href="stalo-konfiguratorius.html">Susidėlioti stalą</a></li><li><a href="mediena.html">Palyginti medieną</a></li></ul></div></div><noscript><p class="wrap note">Įsiminti galima tik naršyklėje su JavaScript. Pageidavimus galite aprašyti <a href="uzklausa.html">užklausoje</a>.</p></noscript>` }));
const fld = (id, label, input, hint = '', cls = '') => `<div class="field ${cls}" data-f="${id}"><label for="${id}">${label}</label>${input}${hint ? `<p class="hint" id="${id}-h">${hint}</p>` : ''}<p class="err" id="${id}-e" data-testid="form-error" hidden></p></div>`; const opt = '<span class="muted">(neprivaloma)</span>';
pages.push(page({
  path: 'uzklausa.html', band: false, title: 'Užklausa dėl baldų pagal matmenis | Ąžuolo Baldai', desc: 'Papasakokite, kokio baldo reikia, ir pridėkite nuotrauką ar eskizą. Tikslių matmenų pradžioje nereikia.', scripts: ['uzklausa.js'],
  body: r => `<div class="wrap uz"><div class="uz__s"><p class="eyebrow">Užklausa</p><h1 class="h1">Papasakokite apie savo <em>idėją</em></h1><p class="lead">Privalomas tik jūsų vardas ir vienas kontaktas. Visa kita padeda greičiau įvertinti kainą, bet gali palaukti.</p><div data-summary data-testid="summary"></div><p class="alt">Paprasčiau paskambinti? <a href="tel:${SITE.phoneHref}">${SITE.phone}</a></p></div>
<form class="form" novalidate data-form data-testid="contact-form"><p class="demo-n" data-demo><strong>Demonstracinė forma.</strong> Siuntimas dar neprijungtas, todėl užklausa niekam nebus išsiųsta.</p>
  <fieldset><legend>Kokio baldo reikia? <span class="muted">(galima kelis)</span></legend><div class="seg" data-types>${CATEGORIES.map(c => `<label><input type="checkbox" name="tipai[]" value="${c.id}"><span>${c.nav}</span></label>`).join('')}<label><input type="checkbox" name="tipai[]" value="kita"><span>Kita</span></label></div><div class="seg seg--sub" data-sub hidden></div></fieldset>
  <div class="form__grid">${fld('matmenys', `Apytiksliai matmenys ${opt}`, '<input id="matmenys" name="matmenys" maxlength="200" placeholder="Pvz., niša 240 × 265 cm">')}${fld('biudzetas', `Biudžetas ${opt}`, '<select id="biudzetas" name="biudzetas"><option value="">Dar nežinau</option><option value="iki-1000">Iki 1 000 €</option><option value="1000-3000">1 000–3 000 €</option><option value="3000-7000">3 000–7 000 €</option><option value="virs-7000">Daugiau nei 7 000 €</option></select>')}
  ${fld('zinute', `Ką dar turėtume žinoti? ${opt}`, '<textarea id="zinute" name="zinute" rows="4" maxlength="3000"></textarea>', '', 'field--full')}
  ${fld('failai', `Eskizai ir nuotraukos ${opt}`, `<div class="upload"><input id="failai" name="failai[]" type="file" multiple accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf" aria-describedby="failai-h">${ico('upload')}<span aria-hidden="true">Pasirinkti failus</span></div><ul class="fl" data-files></ul>`, 'JPG, PNG arba PDF. Iki 5 failų, kiekvienas iki 10 MB', 'field--full')}
  ${fld('vardas', 'Vardas', '<input id="vardas" name="vardas" autocomplete="name" maxlength="100" required>', '', 'field--full')}
  ${fld('telefonas', 'Telefono numeris', '<input id="telefonas" name="telefonas" type="tel" inputmode="tel" autocomplete="tel" maxlength="25" aria-describedby="kont-h">')}${fld('pastas', 'El. paštas', '<input id="pastas" name="pastas" type="email" inputmode="email" autocomplete="email" maxlength="150" aria-describedby="kont-h">')}
  <p class="hint field--full" id="kont-h">Užtenka vieno: telefono arba el. pašto.</p></div>
  <div class="hp" aria-hidden="true"><label for="website">Svetainė</label><input id="website" name="website" tabindex="-1" autocomplete="off"></div>
  <div class="field" data-f="sutikimas"><label class="check"><input type="checkbox" id="sutikimas" name="sutikimas" value="1" data-testid="consent" required><span>Sutinku, kad mano duomenys būtų naudojami atsakyti į šią užklausą. <a href="privatumas.html">Privatumo politika</a></span></label><p class="err" id="sutikimas-e" data-testid="form-error" hidden></p></div>
  <button class="btn btn--block" type="submit">Siųsti užklausą</button><div class="res" data-result role="alert" tabindex="-1" hidden></div></form></div>` }));
pages.push(page({ path: 'privatumas.html', band: false, title: 'Privatumo politika | Ąžuolo Baldai', desc: 'Kaip tvarkomi užklausos formoje pateikti duomenys ir kas saugoma jūsų naršyklėje.', body: () => `<div class="wrap prose"><h1 class="h1">Privatumo politika</h1>${readFileSync('src/privatumas.html', 'utf8')}</div>` }));
page({ path: '404.html', band: false, title: 'Puslapis nerastas | Ąžuolo Baldai', desc: 'Tokio puslapio nėra.', body: () => `<div class="wrap nf"><p class="eyebrow">404</p><h1 class="h1">Tokio puslapio <em>nėra</em></h1><p class="lead">Puslapis perkeltas arba nuorodoje yra klaida.</p><div class="acts"><a class="btn" href="index.html">Į pradžią</a><a class="btn btn--ghost" href="projektai.html">Projektų pavyzdžiai</a></div></div>` });
// Seni V1 adresai
const go = (f, to, js = '') => writeFileSync(f, `<!doctype html><html lang="lt"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Puslapis perkeltas | Ąžuolo Baldai</title>${js}<meta http-equiv="refresh" content="0;url=${to}"></head><body><p>Puslapis perkeltas: <a href="${to}">atidaryti</a></p></body></html>`);
go('projektas.html', 'projektai.html'); go('informacija.html', 'procesas.html', "<script>if(location.hash==='#prieziura')location.replace('prieziura.html')</script>");

/* ---------- Failai ---------- */
const slim = t => t.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//')).join('\n');
mkdirSync('js', { recursive: true }); mkdirSync('fonts', { recursive: true });
for (const f of readdirSync('src/client')) writeFileSync(`js/${f}`, slim(readFileSync(`src/client/${f}`, 'utf8')));
for (const f of readdirSync('src/fonts').filter(f => f.endsWith('.woff2'))) copyFileSync(`src/fonts/${f}`, `fonts/${f}`);
copyFileSync('src/config.js', 'config.js');
const data = { baldas: Object.fromEntries(CATEGORIES.map(c => [c.id, { t: c.nav, d: c.types.map(t => t[1]).slice(0, 3).join(', '), i: c.hero, u: `baldai/${c.id}.html`, types: c.types }])), projektas: Object.fromEntries(PROJECTS.map(p => [p.slug, { t: p.title, d: p.materials, i: p.images[0][0], u: `projektai/${p.slug}.html`, c: p.cat }])), mediena: Object.fromEntries(WOODS.map(w => [w.id, { t: w.name, look: w.look, work: w.work, mind: w.mind, i: w.img }])), apdaila: Object.fromEntries(FINISHES.map(f => [f.id, f.name])) };
writeFileSync('js/data.js', `// Sugeneruota iš src/data.mjs\nexport default ${JSON.stringify(data)};\n`);
writeFileSync('styles.css', readFileSync('src/styles.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').trim());
writeFileSync('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#2e5a4c"/><circle cx="16" cy="16" r="10" fill="none" stroke="#f6f2ea" stroke-width="1.6"/><circle cx="16" cy="16" r="5" fill="none" stroke="#f6f2ea" stroke-width="1.4"/></svg>`);
const php = o => '[' + Object.entries(o).map(([k, v]) => `'${k}' => '${v}'`).join(', ') + ']';
mkdirSync('api', { recursive: true }); writeFileSync('api/uzklausa.php', readFileSync('src/api/uzklausa.php', 'utf8').replace('@@TYPES@@', php({ ...Object.fromEntries(CATEGORIES.map(c => [c.id, c.nav])), kita: 'Kita' })).replace('@@DETAILS@@', php(Object.fromEntries(CATEGORIES.flatMap(c => c.types.map(([k, t]) => [`${c.id}:${k}`, t])))))); copyFileSync('src/api/.user.ini', 'api/.user.ini');
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n${URL_ ? `Sitemap: ${URL_}/sitemap.xml\n` : ''}`);
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p => p !== 'mano-projektas.html').map(p => `<url><loc>${URL_}/${p === 'index.html' ? '' : p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('src/pages.json', JSON.stringify(pages.map(p => (p === 'index.html' ? '' : p))));
console.log(`${pages.length + 1} puslapiai`);
