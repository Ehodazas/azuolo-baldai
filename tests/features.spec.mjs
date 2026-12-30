// Funkciniai testai pagal DESIGN.md „Business functionality“.
import { test, expect } from '@playwright/test';
const KEY = 'ab1-projektas'; const seed = (page, items) => page.addInitScript(([k, i]) => { if (!sessionStorage.s) { localStorage.setItem(k, JSON.stringify({ v: 1, items: i })); sessionStorage.s = 1; } }, [KEY, items]);
const saved = page => page.evaluate(k => JSON.parse(localStorage.getItem(k) || '{"items":[]}').items, KEY);
const pick = (page, name, value) => page.locator(`input[name="${name}"][value="${value}"]`).check({ force: true });
const range = (page, sel, v) => page.locator(sel).evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);

test.describe('navigacija @navigation', () => {
  test('meniu telefone: fokusas, Escape, nuorodos', async ({ page }, i) => {
    test.skip(i.project.name === 'desktop', 'tik telefone'); await page.goto('./'); const b = page.locator('[data-menu-open]'); await b.click(); const d = page.locator('#meniu'); await expect(d).toBeVisible();
    expect(await d.evaluate(e => e.contains(document.activeElement))).toBe(true); await page.keyboard.press('Escape'); await expect(d).toBeHidden(); await expect(b).toBeFocused();
    await b.click(); await d.getByRole('link', { name: 'Medžiagos', exact: true }).click(); await expect(page).toHaveURL(/mediena/); await expect(page.locator('h1')).toBeVisible();
  });
  test('kompiuteryje „Baldai“ sąrašas: pelė, rodyklės, Escape', async ({ page }, i) => {
    test.skip(i.project.name !== 'desktop', 'tik kompiuteryje'); await page.goto('projektai/drabuzine.html'); await expect(page.locator('.nav__links > [aria-current]')).toHaveText('Projektai'); const b = page.locator('.dd__btn'); await b.click(); await expect(page.locator('#dd')).toBeVisible(); await expect(page.locator('#dd a')).toHaveCount(6); await page.keyboard.press('Escape'); await expect(page.locator('#dd')).toBeHidden(); await expect(b).toBeFocused();
    await page.keyboard.press('ArrowDown'); await expect(page.locator('#dd a').first()).toBeFocused(); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await expect(page).toHaveURL(/baldai\/spintos/);
  });
  test('„Baldai“ sąrašas veikia visuose puslapiuose, kodas įkeliamas vieną kartą', async ({ page }, i) => { test.skip(i.project.name !== 'desktop', 'tik kompiuteryje'); const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => m.type() === 'error' && errs.push(m.text())); for (const u of ['', 'baldai/stalai.html', 'projektai.html', 'projektai/drabuzine.html', 'mediena.html', 'kainos.html', 'apie.html', 'procesas.html', 'prieziura.html', 'stalo-konfiguratorius.html', 'mano-projektas.html', 'uzklausa.html', 'privatumas.html']) { const app = []; const f = r => /\/js\/app\.js/.test(r.url()) && app.push(r.url()); page.on('request', f); await page.goto(u || './'); await page.locator('.dd__btn').click(); await expect(page.locator('#dd'), u).toBeVisible(); page.off('request', f); expect(new Set(app).size, u).toBe(1); } expect(errs).toEqual([]); });
  test('poraštė: „Kontaktai“, klausimai, visos nuorodos', async ({ page, request }, i) => {
    for (const u of ['', 'baldai/stalai.html', 'uzklausa.html']) {
      await page.goto(u || './'); const f = page.locator('.footer'); await expect(f.locator('a[href^="tel:"]')).toHaveCount(1); await expect(f.locator('a[href^="mailto:"]')).toHaveCount(1); await expect(f).toContainText('Demonstracinė svetainė.'); await expect(f.getByRole('link', { name: 'Privatumo politika' })).toBeVisible();
      if (i.project.name === 'desktop') await page.locator('.nav__links').getByRole('link', { name: 'Kontaktai' }).click(); else { await page.locator('[data-menu-open]').click(); await page.locator('#meniu').getByRole('link', { name: 'Kontaktai' }).click(); await expect(page.locator('#meniu')).toBeHidden(); }
      await expect(page).toHaveURL(/#kontaktai$/); await expect(f.locator('a[href^="tel:"]')).toBeInViewport();
      for (const h of await f.locator('a:not([href^="tel"]):not([href^="mailto"]):not([target])').evaluateAll(a => a.map(x => x.href))) expect((await request.get(h)).status(), h).toBe(200);
    }
    await page.locator('.footer').getByRole('link', { name: 'Dažniausi klausimai' }).click(); await expect(page).toHaveURL(/procesas\.html#duk$/); await expect(page.locator('#duk h2')).toBeInViewport(); await expect(page.locator('#duk dt')).toHaveCount(3);
  });
  test('sena klausimų nuoroda nukreipia į užsakymo eigą', async ({ page }) => { await page.goto('index.html#duk'); await expect(page).toHaveURL(/procesas\.html#duk$/); });
  test('seni V1 adresai nuveda į naujus puslapius', async ({ page }) => { for (const [from, to] of [['index.html#kainos', /kainos\.html/], ['index.html#u-spinta', /uzklausa\.html/], ['index.html#skaiciuokle', /stalo-konfiguratorius/], ['projektas.html#sviesi-virtuve', /projektai\.html/], ['informacija.html#prieziura', /prieziura\.html/]]) { await page.goto('about:blank'); await page.goto(from).catch(() => {}); await expect(page).toHaveURL(to); } });
  test('praleidimo nuoroda pirma', async ({ page }, i) => { test.skip(i.project.name === 'webkit', 'iOS Tab klavišas pagal nutylėjimą neina per nuorodas'); await page.goto('./'); await page.keyboard.press('Tab'); await expect(page.locator('.skip')).toBeFocused(); });
});

test.describe('pradžia @home', () => {
  test('stalo skaičiuoklė: kaina, vietos ir nuoroda su pasirinkimu', async ({ page }) => {
    await page.goto('./'); await page.locator('#skaiciuokle').scrollIntoViewIfNeeded(); await expect(page.locator('[data-calc] [data-price]')).toHaveText('1 350 €'); await range(page, '#calc-l', 240); expect(await page.locator('#tv').count(), 'iškarpos id turi būti vienintelis').toBe(1); await pick(page, 'wood', 'uosis'); await expect(page.locator('[data-calc] [data-price]')).toHaveText('1 480 €'); await expect(page.locator('[data-calc] [data-seats]')).toContainText('8'); await expect(page.locator('[data-calc] [data-plan]')).toContainText('240 cm');
    await page.locator('[data-calc-link]').click(); await expect(page.getByTestId('price')).toHaveText('1 480 €'); await expect(page.locator('input[name="wood"][value="uosis"]')).toBeChecked();
  });
  test('pabaigos kvietimas veda į užklausą, telefono nuoroda teisinga', async ({ page }) => { await page.goto('./'); const c = page.locator('.cta--h'); await expect(c.getByRole('heading', { name: 'Planuojate užsakyti baldus?' })).toBeAttached(); await expect(c.locator('a[href^="tel:"]')).toHaveAttribute('href', 'tel:+37060000000'); await expect(page.locator('main form, main #duk')).toHaveCount(0); await c.getByRole('link', { name: 'Gauti pasiūlymą' }).click(); await expect(page).toHaveURL(/uzklausa\.html$/); await expect(page.locator('#vardas')).toBeVisible(); });
  test('nuoroda perduoda baldą ir matmenis į užklausą', async ({ page }) => { await page.goto('uzklausa.html?tipas=spintos&matmenys=' + encodeURIComponent('Niša 240 × 265 cm')); await expect(page.locator('[name="tipai[]"][value="spintos"]')).toBeChecked(); await expect(page.locator('#matmenys')).toHaveValue('Niša 240 × 265 cm'); });
  test('nėra išgalvotų faktų, krepšelio, paskyros ir sutikimo lango', async ({ page }) => { await page.goto('./'); const t = await page.locator('body').innerText(); for (const bad of ['4,9', '180+', '1 240', '2009', 'garantija', 'Blum', 'krepšel', 'Paskyra', 'sertifikuot', 'nemokam']) expect(t.toLowerCase()).not.toContain(bad.toLowerCase()); await expect(page.locator('a[href="#"], #cookie')).toHaveCount(0); });
});

test.describe('kainos @prices', () => {
  test('skirtukai pele ir klaviatūra, aiški žyma', async ({ page }) => { await page.goto('kainos.html'); await expect(page.getByRole('tab')).toHaveCount(5); await expect(page.getByRole('tabpanel')).toHaveCount(1); await expect(page.locator('main')).toContainText('Pavyzdinės kainos'); await page.getByRole('tab', { name: 'Spintos ir drabužinės' }).click(); await expect(page.getByRole('tabpanel')).toContainText('Įmontuojama spinta'); await page.keyboard.press('ArrowRight'); await expect(page.getByRole('tab', { name: 'Stalai' })).toBeFocused(); await expect(page.getByRole('tabpanel')).toContainText('Valgomojo'); await page.reload(); await expect(page.getByRole('tab', { name: 'Spintos ir drabužinės' })).toHaveAttribute('aria-selected', 'true'); });
});

test.describe('filtrai @filters', () => {
  test('filtruoja, praneša skaičių, atsimena adresą', async ({ page }) => {
    await page.goto('projektai.html'); await expect(page.locator('.pcard:visible')).toHaveCount(9); await page.locator('[data-f="stalai"]').click(); await expect(page.locator('.pcard:visible')).toHaveCount(3); await expect(page.locator('[data-filter-status]')).toHaveText('Rodoma: 3 pavyzdžiai'); for (const [f, n] of [['virtuves', 2], ['lentynos', 1], ['stalai', 3]]) { await page.locator(`[data-f="${f}"]`).click(); await expect(page.locator('.pcard:visible')).toHaveCount(n); const [used, all] = await page.locator('[data-gallery]').evaluate(g => { const w = g.getBoundingClientRect(); return [Math.max(...[...g.children].filter(c => !c.hidden).map(c => c.getBoundingClientRect().right)), w.right]; }); expect(all - used, `${f}: tuščia vieta dešinėje`).toBeLessThan(4); }
    await page.reload(); await expect(page.locator('.pcard:visible')).toHaveCount(3); await page.locator('[data-f=""]').click(); await expect(page.locator('.pcard:visible')).toHaveCount(9);
  });
});

test.describe('grįžimas @filters', () => { test('Atgal grąžina ankstesnį filtrą', async ({ page }) => { await page.goto('projektai.html'); await page.locator('[data-f="stalai"]').click(); await page.locator('[data-f="virtuves"]').click(); await expect(page.locator('.pcard:visible')).toHaveCount(2); await page.goBack(); await expect(page.locator('.pcard:visible')).toHaveCount(3); await page.goBack(); await expect(page.locator('.pcard:visible')).toHaveCount(9); }); });

test.describe('nuotraukos ir projektai @gallery', () => {
  test('didinimas: rodyklės, Escape, fokusas grįžta', async ({ page }) => {
    await page.goto('projektai/istraukiamas-stalas.html'); const z = page.locator('[data-zoom="0"]'); await z.click(); const d = page.locator('.lb'); await expect(d).toBeVisible(); await expect(d.locator('p')).toContainText('1 iš 3'); await page.keyboard.press('ArrowRight'); await expect(d.locator('p')).toContainText('2 iš 3'); await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft'); await expect(d.locator('p')).toContainText('3 iš 3');
    await expect.poll(() => d.locator('img').evaluate(i => i.naturalWidth)).toBeGreaterThan(700); await page.keyboard.press('Escape'); await expect(d).toBeHidden(); await expect(z).toBeFocused();
  });
  test('projektą galima atidaryti vien klaviatūra', async ({ page }, i) => { test.skip(i.project.name === 'webkit', 'iOS Tab klavišas pagal nutylėjimą neina per nuorodas'); await page.goto('projektai.html'); await page.locator('[data-f="lovos"]').focus(); await page.keyboard.press('Tab'); await expect(page.locator('.pcard__a').first()).toBeFocused(); await page.keyboard.press('Enter'); await expect(page).toHaveURL(/istraukiamas-stalas/); });
  test('iš galerijos į projektą ir į užklausą su kontekstu', async ({ page }) => { await page.goto('projektai.html'); await page.getByRole('link', { name: 'Atvira drabužinė' }).click(); await expect(page.locator('h1')).toHaveText('Atvira drabužinė'); await page.getByRole('link', { name: 'Teirautis apie panašų baldą' }).click(); await expect(page.getByTestId('summary')).toContainText('Atvira drabužinė'); await expect(page.locator('[name="tipai[]"][value="spintos"]')).toBeChecked(); });
});

test.describe('medžiagos @wood', () => {
  test('biblioteka: didinimas, išsaugojimas, perkėlimas į konfigūratorių', async ({ page }) => {
    await page.goto('mediena.html'); await expect(page.locator('.lib__a')).toHaveCount(4); const a = page.locator('#uosis'); await expect(a).toContainText('tampri');
    await a.locator('[data-zoom]').click(); await expect(page.locator('.lb p')).toContainText('2 iš 4'); await page.keyboard.press('Escape'); await expect(a.locator('[data-zoom]')).toBeFocused();
    await a.locator('[data-add]').click(); expect(await saved(page)).toEqual(['mediena:uosis']); await expect(a.locator('[data-add]')).toHaveAttribute('aria-pressed', 'true');
    await a.getByRole('link', { name: 'Pasirinkti stalui' }).click(); await expect(page.locator('input[name="wood"][value="uosis"]')).toBeChecked();
  });
});

test.describe('konfigūratorius @calculator', () => {
  test('kaina, dalys, brėžinys ir forma', async ({ page }) => {
    await page.goto('stalo-konfiguratorius.html'); const p = page.getByTestId('price'); await expect(p).toHaveText('1 350 €'); await pick(page, 'wood', 'riesutmedis'); await expect(p).toHaveText('1 790 €'); await pick(page, 'legs', 'metalines'); await page.locator('[data-more] summary').click(); await pick(page, 'finish', 'lakas'); await expect(p).toHaveText('2 040 €'); await expect(page.locator('[data-parts]')).toContainText('Priedas už metalines kojas');
    await range(page, '#c-l', 240); await pick(page, 'w', '100'); await expect(p).toHaveText('2 720 €'); await expect(page.locator('[data-seats]')).toContainText('8'); await expect(page.locator('[data-plan]')).toContainText('240 cm');
    await pick(page, 'edge', 'apvali'); await expect(p).toHaveText('2 720 €'); await pick(page, 'shape', 'apvalus'); await expect(page.locator('[data-l-name]')).toHaveText('Skersmuo'); await expect(page.locator('[data-w-row]')).toBeHidden(); await expect(page.locator('#c-l')).toHaveValue('120');
    await pick(page, 'shape', 'ovalus'); await expect(page.locator('#c-l')).toHaveValue('240'); await expect(page.locator('[data-blank]')).toBeVisible(); await pick(page, 'shape', 'staciakampis'); await expect(page.locator('[data-blank]')).toBeHidden(); await expect(page.locator('.cfg .note').first()).toContainText('Pavyzdinės kainos');
  });
  test('kaina atsinaujina ir sustabdžius animacijų kadrus', async ({ page }) => { await page.addInitScript(() => { window.requestAnimationFrame = () => 0; }); await page.goto('stalo-konfiguratorius.html'); await pick(page, 'wood', 'berzas'); await expect(page.getByTestId('price')).toHaveText('1 060 €'); await expect(page.locator('[data-cfg-ask]')).toHaveAttribute('href', /berzas/); });
  test('išsaugojimas, perkrovimas, keitimas ir užklausa', async ({ page }) => {
    await page.goto('stalo-konfiguratorius.html'); await pick(page, 'wood', 'uosis'); await range(page, '#c-l', 200); await page.getByTestId('cfg-save').click(); await expect(page.locator('[data-count]').first()).toHaveText('1'); const [k] = await saved(page); expect(k).toBe('stalas:uosis.staciakampis.200x90.medines.alyva.tiesi');
    await page.reload(); await expect(page.locator('input[name="wood"][value="uosis"]')).toBeChecked(); await expect(page.getByTestId('cfg-save')).toHaveText('Išsaugota'); await pick(page, 'legs', 'metalines'); await expect(page.getByTestId('cfg-save')).toHaveText('Išsaugoti pakeitimus'); await page.getByTestId('cfg-save').click(); expect(await saved(page)).toEqual(['stalas:uosis.staciakampis.200x90.metalines.alyva.tiesi']);
    await page.goto('uzklausa.html'); await expect(page.getByTestId('summary')).toContainText('metalinės kojos'); await expect(page.getByTestId('summary')).toContainText('pavyzdinė kaina 1 460 €');
  });
  test('formų kaita be klaidų naršyklės konsolėje', async ({ page }) => { const errs = []; page.on('console', m => m.type() === 'error' && errs.push(m.text())); await page.goto('stalo-konfiguratorius.html'); for (const s of ['apvalus', 'ovalus', 'uzapvalintas', 'staciakampis', 'apvalus']) { await pick(page, 'shape', s); await page.waitForTimeout(90); } expect(errs).toEqual([]); });
  test('tikslus ilgio keitimas mygtukais ir ribos', async ({ page }) => { await page.goto('stalo-konfiguratorius.html'); const plus = page.locator('[data-step="5"]'), minus = page.locator('[data-step="-5"]'); await plus.click(); await expect(page.locator('[data-l-out]')).toHaveText('185 cm'); await expect(page.locator('[data-view]')).toContainText('185 cm'); await range(page, '#c-l', 120); await expect(minus).toBeDisabled(); await range(page, '#c-l', 300); await expect(plus).toBeDisabled(); });
  test('sutartos kainos nepakito: 1 350, 1 790 ir 1 630 €', async ({ page }) => { for (const [h, e] of [['azuolas.staciakampis.180x90', '1 350 €'], ['riesutmedis.staciakampis.180x90', '1 790 €'], ['riesutmedis.apvalus.120x120', '1 630 €']]) { await page.goto('about:blank'); await page.goto(`stalo-konfiguratorius.html#${h}.medines.alyva.tiesi`); await expect(page.getByTestId('price')).toHaveText(e); } });
  test('pakeistas išsaugotas stalas: į užklausą eina tik naujas variantas', async ({ page }) => { await seed(page, ['stalas:azuolas.staciakampis.180x90.medines.alyva.tiesi']); await page.goto('stalo-konfiguratorius.html'); await pick(page, 'wood', 'riesutmedis'); await page.locator('[data-cfg-ask]').click(); const b = page.getByTestId('summary').locator('input'); await expect(b).toHaveCount(2); await expect(b.nth(0)).toBeChecked(); await expect(b.nth(1)).not.toBeChecked(); await expect(page.getByTestId('summary')).toContainText('ankstesnis variantas'); });
  test('kambario patikra reaguoja į stalo dydį', async ({ page }) => { await page.goto('stalo-konfiguratorius.html'); const f = page.getByTestId('fit'); await page.locator('[data-room] summary').click(); await page.locator('#k-l').fill('420'); await page.locator('#k-w').fill('320'); await expect(f).toContainText('Vietos užteks'); await range(page, '#c-l', 280); await expect(f).toContainText('per mažai'); await page.locator('#k-w').fill('abc'); await expect(f).toContainText('centimetrais'); });
  test('sugadinta nuoroda atveria numatytąjį stalą', async ({ page }) => { await page.goto('stalo-konfiguratorius.html#zzz.<img>'); await expect(page.getByTestId('price')).toHaveText('1 350 €'); });
});

test.describe('apie mus @about', () => {
  test('meniu, rodikliai ir pavyzdinių duomenų žyma', async ({ page }, i) => {
    await page.goto('./'); if (i.project.name === 'desktop') await page.locator('.nav__links').getByRole('link', { name: 'Apie mus' }).click(); else await page.getByRole('link', { name: 'Daugiau apie mus' }).click();
    await expect(page).toHaveURL(/apie\.html/); await expect(page.locator('h1')).toHaveText('Apie mus'); await page.locator('.stats--l').scrollIntoViewIfNeeded(); await expect(page.locator('.stats--l dd')).toHaveText(['12+', '350+', '8']); await expect(page.locator('.ap__s')).toContainText('Skaičiai pavyzdiniai'); await expect(page.locator('.ap__k')).toContainText('aprašymas pavyzdinis'); await expect(page.locator('.ap__h')).toContainText('ne mūsų darbuotojai');
    await page.locator('.cta').getByRole('link', { name: 'Gauti pasiūlymą' }).click(); await expect(page).toHaveURL(/uzklausa/);
  });
  test('be judesio skaičiai ir nuotraukos matomi iškart', async ({ page }) => { await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto('apie.html'); expect(await page.locator('.stats--l dd').allInnerTexts()).toEqual(['12+', '350+', '8']); expect(await page.locator('main picture').evaluateAll(l => l.filter(p => getComputedStyle(p).clipPath !== 'none').length)).toBe(0); });
  test('nuotraukos atidengiamos slenkant ir skaitant būna pilnos', async ({ page }) => { await page.goto('apie.html'); if (await page.evaluate(() => CSS.supports('animation-timeline: view()'))) for (const s of ['.ap__p1', '.ap__ki']) expect(await page.locator(`${s} picture`).evaluate(p => getComputedStyle(p).clipPath), `${s}: prieš pasirodant turi būti pridengta`).toMatch(/inset\((?!0(px|%)?\))/); for (const s of ['.ap__p1', '.ap__ki']) { await page.locator(s).evaluate(e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(150); expect(await page.locator(`${s} picture`).evaluate(p => { const c = getComputedStyle(p).clipPath; return c === 'none' || /^inset\((0(px|%)? ?)+\)$/.test(c); }), s).toBe(true); } });
});

test.describe('įkėlimo būsenos @loading', () => {
  test('nušokus žemyn nuotraukos jau įkeltos', async ({ page }) => { await page.goto('./', { waitUntil: 'load' }); await expect.poll(() => page.locator('main img').evaluateAll(l => l.filter(i => !(i.complete && i.naturalWidth)).length), { timeout: 12000 }).toBe(0); });
  const slowJs = page => page.route('**/js/*.js*', async r => { await new Promise(x => setTimeout(x, 700)); await r.continue(); });
  const watch = page => page.addInitScript(() => { window.__seen = []; const f = () => { document.querySelectorAll('[data-price],[data-my],.my-0,.pcard').forEach(e => { if (e.offsetParent && getComputedStyle(e).visibility === 'visible') { const t = e.matches('.pcard') ? 'kortelė:' + e.dataset.cat : e.innerText.trim(); if (!window.__seen.includes(t)) window.__seen.push(t); } }); requestAnimationFrame(f); }; f(); });
  test('konfigūracijos nuoroda niekada nerodo numatytosios kainos', async ({ page }) => { await slowJs(page); await watch(page); await page.goto('stalo-konfiguratorius.html#riesutmedis.apvalus.120x120.medines.alyva.tiesi', { waitUntil: 'commit' }); await expect(page.getByTestId('price')).toHaveText('1 630 €'); await expect(page.getByTestId('price')).toBeVisible(); expect((await page.evaluate(() => window.__seen)).map(x => x.replace(/\s/g, ' '))).toEqual(['1 630 €']); });
  test('išsaugotų pasirinkimų puslapis nemeluoja, kad sąrašas tuščias', async ({ page }) => { await slowJs(page); await seed(page, ['projektas:drabuzine']); await watch(page); await page.goto('mano-projektas.html', { waitUntil: 'commit' }); await expect(page.getByTestId('my-item')).toHaveCount(1); expect((await page.evaluate(() => window.__seen)).join(' ')).not.toContain('dar nėra'); });
  test('filtro nuoroda iš karto rodo tik savo grupę', async ({ page }) => { await slowJs(page); await watch(page); await page.goto('projektai.html#lovos', { waitUntil: 'commit' }); await expect(page.locator('.pcard:visible')).toHaveCount(1); expect((await page.evaluate(() => window.__seen)).filter(x => x.startsWith('kortelė'))).toEqual(['kortelė:lovos']); });
  test('nuotraukos turi miniatiūrą, langas niekada nebūna tuščias', async ({ page }) => { await page.goto('mediena.html'); expect(await page.locator('main img').evaluateAll(l => l.filter(i => !i.style.backgroundImage.includes('data:image')).length)).toBe(0); await page.route('**/*-1080.avif', async r => { await new Promise(x => setTimeout(x, 1500)); await r.continue(); }); await page.locator('[data-zoom="1"]').click(); await expect.poll(() => page.locator('.lb img').evaluate(i => i.complete && i.naturalWidth > 0 && i.getBoundingClientRect().width > 200), { timeout: 900 }).toBe(true); });
});

test.describe('išsaugoti pasirinkimai @favourites', () => {
  test('pridėti, išlieka, pašalinti, atšaukti', async ({ page }) => {
    await page.goto('projektai.html'); const b = page.locator('[data-add="projektas:arkine-lentyna"]'); await b.click(); await expect(b).toHaveAttribute('aria-pressed', 'true'); await page.goto('baldai/lovos.html'); await page.locator('[data-add="baldas:lovos"]').click();
    await page.goto('mano-projektas.html'); await expect(page.getByTestId('my-item')).toHaveCount(2); await page.getByRole('button', { name: 'Pašalinti: Miegamojo baldai' }).click(); await expect(page.getByTestId('my-item')).toHaveCount(1); await page.getByRole('button', { name: 'Atšaukti' }).click(); await expect(page.getByTestId('my-item')).toHaveCount(2);
    await page.reload(); await expect(page.getByTestId('my-item')).toHaveCount(2); await page.getByRole('button', { name: 'Išvalyti sąrašą' }).click(); await expect(page.getByTestId('my-project')).toContainText('pasirinkimų dar nėra');
  });
  test('pašalinus klaviatūra, fokusas pereina į „Atšaukti“', async ({ page }) => { await seed(page, ['projektas:virtuve-su-sala', 'mediena:berzas']); await page.goto('mano-projektas.html'); await page.locator('[data-rm]').first().focus(); await page.keyboard.press('Enter'); await expect(page.getByRole('button', { name: 'Atšaukti' })).toBeFocused(); await page.keyboard.press('Enter'); await expect(page.getByTestId('my-item')).toHaveCount(2); });
  test('pašalinimas veikia iškart po perėjimo iš kito puslapio, dublikatų nėra', async ({ page }) => { await seed(page, ['projektas:virtuve-su-sala', 'mediena:berzas']); await page.goto('projektai.html'); await page.locator('.nav__my').click(); await page.locator('[data-rm]').first().waitFor(); const q = await page.locator('[data-rm]').first().boundingBox(); await page.mouse.click(q.x + q.width / 2, q.y + q.height / 2); await expect(page.getByTestId('my-item')).toHaveCount(1); expect(await page.locator('.my-i img').evaluateAll(l => l.every(i => i.style.backgroundImage.includes('data:image')))).toBe(true); await page.goto('projektai.html'); const b = page.locator('[data-add="projektas:drabuzine"]'); await b.click(); await b.click(); await b.click(); const l = await saved(page); expect(new Set(l).size).toBe(l.length); });
  test('sugadinta saugykla ir nežinomi įrašai nesugriauna puslapio, senas medienos įrašas veikia', async ({ page }) => { const errs = []; page.on('pageerror', e => errs.push(e.message)); await seed(page, ['projektas:nera', 'stalas:<script>', 5, 'baldas:stalai', 'projektas:constructor', 'mediena:uosis-lakas']); await page.goto('mano-projektas.html'); await expect(page.getByTestId('my-item')).toHaveCount(2); await expect(page.getByTestId('my-project')).toContainText('Apdaila: lakas'); await page.evaluate(k => localStorage.setItem(k, '{blogai'), KEY); await page.reload(); await expect(page.getByTestId('my-project')).toContainText('dar nėra'); expect(errs).toEqual([]); });
});

const fill = async page => { await page.getByLabel('Vardas').fill('Testas'); await page.getByLabel('El. paštas').fill('testas@example.com'); await page.getByTestId('consent').check(); };
const send = page => page.getByRole('button', { name: 'Siųsti užklausą' }).click();
const withApi = async (page, handler) => { await page.route('**/config.js*', r => r.fulfill({ contentType: 'text/javascript', body: "export default { formEndpoint: 'api/uzklausa.php' };" })); await page.route('**/api/uzklausa.php', handler); };
test.describe('užklausa @contact-form', () => {
  test('klaidos, fokusas, užtenka vieno kontakto', async ({ page }) => {
    await page.goto('uzklausa.html'); await send(page); await expect(page.locator('#vardas')).toBeFocused(); await expect(page.locator('#vardas')).toHaveAttribute('aria-invalid', 'true'); await expect(page.locator('#telefonas-e')).toContainText('telefono numerį arba el. paštą'); await expect(page.locator('#sutikimas-e')).toBeVisible();
    await page.locator('#telefonas').fill('abc'); await page.locator('#vardas').fill('Testas'); await send(page); await expect(page.locator('#telefonas-e')).toContainText('telefono numerį, pvz.'); await page.locator('#telefonas').fill(''); await page.locator('#pastas').fill('blogas@'); await send(page); await expect(page.locator('#pastas-e')).toContainText('el. pašto adresą');
  });
  test('demonstracinė būsena: niekada nerodo sėkmės, duomenys lieka', async ({ page }) => {
    const posts = []; page.on('request', r => r.method() === 'POST' && posts.push(r.url())); await page.goto('uzklausa.html'); await expect(page.locator('[data-demo]')).toBeVisible(); await fill(page); await send(page); const r = page.locator('[data-result]'); await expect(r).toContainText('Užklausa neišsiųsta'); await expect(r).not.toHaveClass(/ok/); await expect(page.locator('#vardas')).toHaveValue('Testas'); expect(posts).toEqual([]);
  });
  test('failų ribos', async ({ page }) => {
    await page.goto('uzklausa.html'); const f = page.locator('#failai'); await f.setInputFiles({ name: 'a.exe', mimeType: 'application/octet-stream', buffer: Buffer.from('x') }); await expect(page.locator('#failai-e')).toContainText('pridėti negalima'); await f.setInputFiles({ name: 'didelis.jpg', mimeType: 'image/jpeg', buffer: Buffer.alloc(11 * 1048576) }); await expect(page.locator('#failai-e')).toContainText('didesnis nei 10 MB');
    await f.setInputFiles(Array.from({ length: 6 }, (_, i) => ({ name: `${i}.png`, mimeType: 'image/png', buffer: Buffer.from('x') }))); await expect(page.locator('#failai-e')).toContainText('iki 5 failų'); await f.setInputFiles({ name: 'eskizas.pdf', mimeType: 'application/pdf', buffer: Buffer.from('x') }); await expect(page.locator('#failai-e')).toBeHidden(); await expect(page.locator('[data-files]')).toContainText('eskizas.pdf');
  });
  test('patvirtintas siuntimas: visas kontekstas vieną kartą, sąrašas išvalomas', async ({ page }) => {
    const got = []; await seed(page, ['mediena:azuolas-alyva', 'projektas:drabuzine']); await withApi(page, async r => { got.push(r.request().postDataBuffer().toString('utf8')); await new Promise(x => setTimeout(x, 200)); await r.fulfill({ json: { ok: true } }); });
    await page.goto('uzklausa.html?stalas=azuolas.ovalus.220x100.medines.alyva.tiesi'); await expect(page.locator('[data-demo]')).toBeHidden(); await page.locator('[data-k="projektas:drabuzine"]').uncheck(); await fill(page); await send(page); await page.locator('[type=submit]').click({ force: true }).catch(() => {});
    await expect(page.locator('[data-result]')).toContainText('Užklausa išsiųsta'); expect(got).toHaveLength(1); expect(got[0]).toContain('220'); expect(got[0]).toContain('Mediena: Ąžuolas'); expect(got[0]).not.toContain('Atvira drabužinė'); expect(await saved(page)).toEqual(['projektas:drabuzine']);
  });
  for (const [n, h, t] of [['500', r => r.fulfill({ status: 500, body: 'x' }), 'Bandykite dar kartą'], ['200 ne JSON', r => r.fulfill({ status: 200, body: 'ok' }), 'Bandykite dar kartą'], ['429', r => r.fulfill({ status: 429, json: { ok: false } }), 'per daug užklausų'], ['nėra ryšio', r => r.abort(), 'interneto ryšį']])
    test(`serverio klaida (${n}): duomenys lieka`, async ({ page }) => { await withApi(page, h); await page.goto('uzklausa.html'); await fill(page); await send(page); await expect(page.locator('[data-result]')).toContainText('Išsiųsti nepavyko'); await expect(page.locator('[data-result]')).toContainText(t); await expect(page.locator('#vardas')).toHaveValue('Testas'); await expect(page.locator('[type=submit]')).toBeEnabled(); });
});

test.describe('ramesnis judesys @reduced-motion', () => {
  test('viskas matoma ir veikia be animacijų', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto('./'); await expect(page.locator('.cta--h .acts')).toHaveCSS('transform', 'none'); await expect(page.locator('.hero__bg img')).toHaveCSS('transform', 'none'); const long = await page.evaluate(() => document.getAnimations().filter(a => a.effect.getTiming().duration > 50).length); expect(long).toBe(0);
    await page.goto('stalo-konfiguratorius.html'); await pick(page, 'shape', 'ovalus'); expect(await page.locator('[data-plan] .top-l').getAttribute('rx')).toBe('90');
  });
});

test.describe('judesys @motion', () => {
  test('turinys matomas iškart, slenkant niekas nepaslepiama', async ({ page }) => { await page.goto('./'); await expect(page.locator('h1')).toHaveCSS('opacity', '1'); const hidden = await page.evaluate(async () => { const bad = []; for (let y = 0; y < document.body.scrollHeight; y += innerHeight * .7) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); document.querySelectorAll('main h2, main h3, main p, main img').forEach(e => { let o = 1; for (let n = e; n && n !== document.body; n = n.parentElement) o *= +getComputedStyle(n).opacity; if (o < .99) bad.push(e.className || e.tagName); }); } return bad; }); expect(hidden).toEqual([]); });
  test('antraštė nuslinkus nepermatoma', async ({ page }) => { await page.goto('./'); await page.evaluate(() => scrollTo(0, 1200)); await expect(page.locator('[data-header]')).toHaveClass(/is-on/); await expect.poll(() => page.evaluate(() => getComputedStyle(document.querySelector('[data-header]'), '::before').opacity)).toBe('1'); });
});

test.describe('pločiai @layout', () => {
  const P = ['', 'apie.html', 'projektai.html', 'mediena.html', 'stalo-konfiguratorius.html', 'uzklausa.html', 'baldai/stalai.html', 'projektai/istraukiamas-stalas.html', 'mano-projektas.html', 'kainos.html', 'privatumas.html'];
  for (const w of [320, 360, 390, 430, 768, 1024, 1170, 1280, 1366, 1440, 1920]) test(`${w} px: niekas neišlenda, antraštė vienoje eilutėje`, async ({ page }, i) => {
    test.skip(i.project.name !== 'desktop', 'pločiai tikrinami vieną kartą'); await seed(page, ['stalas:azuolas.uzapvalintas.240x100.metalines.lakas.nuozulni', 'baldas:stalai']); await page.setViewportSize({ width: w, height: w < 700 ? 780 : 900 });
    for (const p of P) { await page.goto(p || './'); const r = await page.evaluate(() => { const h = document.querySelector('.nav'); const wrapped = [...h.querySelectorAll('a,button')].filter(e => e.offsetParent && e.getBoundingClientRect().height > 60).length; const over = [...h.children].filter(e => e.offsetParent && e.getBoundingClientRect().right > h.getBoundingClientRect().right + 1).length; return [document.documentElement.scrollWidth - document.documentElement.clientWidth, wrapped, over]; }); expect(r, `${p || 'pradžia'} ${w}`).toEqual([0, 0, 0]); }
  });
});
