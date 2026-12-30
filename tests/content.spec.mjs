// Content reach, driven by qa.config.json. Run by every gate, one worker.
//
// @nojs – essential content without JavaScript: headings, text, images, content links and the primary CTA (if it is a link)
//   that are visible with JavaScript are visible without it, and every page in the menu can still be reached by a visible link.
//   Interactive features need not work without JavaScript. Left out: forms, buttons, dialogs, live regions, tabs/sliders,
//   [data-js-only], and "noJs": { "exempt": [{ "selector": "#calculator", "reason": "…" }] }.
// @zoom – the page does not block zooming: viewport meta (also when a script changes it), touch-action on page-sized
//   elements, cancelled Ctrl+wheel / Ctrl++ / Safari pinch. A map or viewer that handles its own zoom is fine.
// @text-size – visible text under 12 px, judged by purpose in scripts/text-size.mjs. Most of it is only listed for review.
//   "smallText": { "allow": [{ "selector": ".plan-dims", "reason": "…" }] } for judged and accepted cases.
// Ideas for these checks: owenisas/awwwards-web-design 4546147 (MIT); own code, nothing copied.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { judgeText, validAllow } from '../scripts/text-size.mjs';

const CFG = JSON.parse(readFileSync('qa.config.json', 'utf8'));
const go = (page, p) => page.goto(p || './', { waitUntil: 'load' });
const NOJS_EXEMPT = ['form', 'button', '[role=button]', 'dialog', '[role=dialog]', '[aria-live]', '[role=status]', '[role=alert]',
  '[role=tablist]', '[role=tabpanel]', '[role=slider]', '[data-js-only]', ...validAllow(CFG.noJs?.exempt).map(e => e.selector)].join(',');

// Runs in the page. Visible content blocks: [{ key, tag }]; key = normalised text, or picture alt text.
function collect({ exempt, only }) {
  const shown = el => {
    const r = el.getBoundingClientRect();
    if (r.width <= 1 || r.height <= 1 || r.right <= 0 || r.left >= document.documentElement.clientWidth) return false;
    if (getComputedStyle(el).visibility !== 'visible') return false;
    let opacity = 1;
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      opacity *= Number(s.opacity);
      const m = s.clipPath.match(/^inset\(([^)]*)\)/);
      if (m) {
        const v = m[1].split(' round ')[0].trim().split(/\s+/).map(x => x.endsWith('%') ? parseFloat(x) : 0);
        const [t, rt = t, b = t, l = rt] = v;
        if (t + b >= 99 || l + rt >= 99) return false;
      }
      const p = n.parentElement;
      if (p && p !== document.body && getComputedStyle(p).overflowY !== 'visible' && p.getBoundingClientRect().height <= 1) return false;
    }
    return opacity >= 0.5;
  };
  const norm = s => (s || '').replace(/\s+/g, ' ').trim();
  const out = new Map();
  for (const el of document.querySelectorAll('h1,h2,h3,h4,p,li,dt,dd,blockquote,figcaption,td,th,main a[href],a[href^="tel:"],a[href^="mailto:"],main img[alt]')) {
    if (el.closest(exempt) || el.closest('[aria-hidden=true],noscript')) continue;
    const img = el.tagName === 'IMG';
    if (img && !el.alt.trim()) continue;
    const key = img ? `img: ${norm(el.alt)}` : norm(el.textContent);
    if (key.length < 2 || (only && !only.includes(key))) continue;
    if (shown(el) && (!img || !el.complete || el.naturalWidth > 0)) out.set(key, el.tagName.toLowerCase());
  }
  return [...out].map(([key, tag]) => ({ key, tag }));
}

const menuLinks = page => page.evaluate(() => [...new Set([...document.querySelectorAll('[data-testid=nav-menu] a[href]')].map(a => a.href))].filter(h => /^https?:/.test(h)));

test.describe('content without JavaScript @nojs', () => {
  for (const path of CFG.pages) {
    test(`/${path}: essential content is visible without JavaScript`, async ({ page, browser, baseURL }, info) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await go(page, path);
      for (let y = 0, h = await page.evaluate(() => document.body.scrollHeight); y < Math.min(h, 20000); y += 700) {
        await page.evaluate(top => scrollTo(0, top), y); await page.waitForTimeout(40);
      }
      await page.waitForTimeout(300);
      const withJs = await page.evaluate(collect, { exempt: NOJS_EXEMPT });
      const menu = await menuLinks(page);

      const { defaultBrowserType, ...device } = info.project.use;
      const ctx = await browser.newContext({ viewport: device.viewport, userAgent: device.userAgent, isMobile: device.isMobile, hasTouch: device.hasTouch,
        deviceScaleFactor: device.deviceScaleFactor, locale: device.locale, baseURL, javaScriptEnabled: false });
      try {
        const plain = await ctx.newPage(); // normal motion: this is where hidden start states show up
        await go(plain, path);
        const missingNow = async only => {
          const have = new Set((await plain.evaluate(collect, { exempt: NOJS_EXEMPT, only })).map(b => b.key));
          return only.filter(k => !have.has(k));
        };
        let missing = await missingNow(withJs.map(b => b.key));
        if (missing.length) { await plain.waitForTimeout(2500); missing = await missingNow(missing); } // CSS entrances may finish
        for (const key of missing.slice(0, 12)) { // CSS scroll-driven reveals: look at the element where a visitor would
          await plain.evaluate(k => [...document.querySelectorAll('h1,h2,h3,h4,p,li,dt,dd,blockquote,figcaption,td,th,a,img')]
            .find(e => (e.tagName === 'IMG' ? `img: ${e.alt.replace(/\s+/g, ' ').trim()}` : e.textContent.replace(/\s+/g, ' ').trim()) === k)
            ?.scrollIntoView({ block: 'center', behavior: 'instant' }), key);
          await plain.waitForTimeout(150);
          if (!(await missingNow([key])).length) missing = missing.filter(m => m !== key);
        }
        const tag = Object.fromEntries(withJs.map(b => [b.key, b.tag]));
        expect(missing.slice(0, 6).map(k => `<${tag[k]}> ${k.slice(0, 60)}`),
          `/${path}: ${missing.length} of ${withJs.length} content blocks missing or hidden without JavaScript`).toEqual([]);

        const reachable = new Set(await plain.evaluate(() => [...document.querySelectorAll('a[href]')]
          .filter(a => { const r = a.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(a).visibility === 'visible'; }).map(a => a.href)));
        const here = plain.url().split('#')[0];
        expect(menu.filter(h => !reachable.has(h) && h.split('#')[0] !== here), `/${path}: menu pages with no visible link without JavaScript`).toEqual([]);

        const sel = CFG.primaryCta?.selector;
        if (sel && (CFG.primaryCta.pages || ['']).includes(path) && await page.locator(sel).first().evaluate(e => e.matches('a[href]')).catch(() => false)) {
          await expect(plain.locator(sel).first(), `/${path}: primary CTA link without JavaScript`).toBeVisible();
        }
      } finally { await ctx.close(); }
    });
  }
});

test.describe('zoom is not blocked @zoom', () => {
  for (const path of CFG.pages) {
    test(`/${path}: the visitor can zoom the page`, async ({ page }) => {
      await go(page, path);
      await page.waitForTimeout(300); // scripts that rewrite the viewport meta
      const issues = await page.evaluate(() => {
        const out = [];
        for (const m of document.querySelectorAll('meta[name=viewport i]')) {
          const v = Object.fromEntries((m.content || '').toLowerCase().split(/[,;]/).map(x => x.split('=').map(s => s.trim())));
          if (['no', '0', 'none'].includes(v['user-scalable'])) out.push(`viewport meta: user-scalable=${v['user-scalable']}`);
          if (v['maximum-scale'] !== undefined && parseFloat(v['maximum-scale']) < 2) out.push(`viewport meta: maximum-scale=${v['maximum-scale']} (200 % must be possible)`);
        }
        const area = innerWidth * innerHeight;
        for (const el of [document.documentElement, document.body, ...document.querySelectorAll('body *')]) {
          const ta = getComputedStyle(el).touchAction;
          if (/auto|manipulation|pinch-zoom/.test(ta)) continue;
          const r = el.getBoundingClientRect();
          const seen = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
          if (seen >= area * 0.8 && getComputedStyle(el).pointerEvents !== 'none') { out.push(`touch-action: ${ta} on <${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}> covering the screen (add pinch-zoom)`); break; }
        }
        const cancelled = e => { document.body.dispatchEvent(e); return e.defaultPrevented; };
        if (cancelled(new WheelEvent('wheel', { ctrlKey: true, deltaY: -100, bubbles: true, cancelable: true }))) out.push('a script cancels Ctrl + mouse wheel');
        if (cancelled(new KeyboardEvent('keydown', { key: '+', code: 'Equal', ctrlKey: true, bubbles: true, cancelable: true }))) out.push('a script cancels Ctrl and +');
        if (cancelled(new Event('gesturestart', { bubbles: true, cancelable: true }))) out.push('a script cancels the Safari pinch gesture');
        return out;
      });
      expect(issues, `/${path}: ${issues.join(' | ')}`).toEqual([]);
    });
  }
});

test.describe('small text @text-size', () => {
  for (const path of CFG.pages) {
    test(`/${path}: text that must be read or used is not tiny`, async ({ page }, info) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await go(page, path);
      await page.evaluate(() => document.fonts?.ready).catch(() => {});
      const items = await page.evaluate(({ allow, max }) => {
        const rgb = c => { const m = c.match(/^rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[,\s/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v[3] ?? 1]; };
        const lum = c => { const f = x => (x /= 255) <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
        const contrast = el => { // only on a plain opaque ground; pictures, gradients and transparency → null
          const fg = rgb(getComputedStyle(el).color);
          if (!fg || fg[3] < 1) return null;
          for (let n = el; n; n = n.parentElement) {
            const s = getComputedStyle(n), bg = rgb(s.backgroundColor);
            if (s.backgroundImage !== 'none' || Number(s.opacity) < 1 || !bg) return null;
            if (bg[3] === 1) { const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x); return (a + 0.05) / (b + 0.05); }
            if (bg[3] > 0) return null;
          }
          const [a, b] = [lum(fg), 1].sort((x, y) => y - x); return (a + 0.05) / (b + 0.05);
        };
        const scale = el => { // zoom and transforms change the real size on screen
          if (el instanceof SVGElement) { const m = el.getScreenCTM?.(); return m ? Math.hypot(m.a, m.b) : 1; }
          let k = 1;
          for (let n = el; n; n = n.parentElement) {
            const s = getComputedStyle(n);
            if (s.transform !== 'none') { const m = new DOMMatrix(s.transform); k *= Math.hypot(m.a, m.b); }
            if (s.scale && s.scale !== 'none') k *= Math.abs(parseFloat(s.scale)) || 1;
          }
          return k;
        };
        const found = new Map();
        const add = (el, text) => {
          if (el.closest('script,style,noscript,template,[aria-hidden=true],sup,sub') || (allow && el.closest(allow))) return;
          const s = getComputedStyle(el), r = el.getBoundingClientRect();
          if (s.visibility !== 'visible' || r.width <= 1 || r.height <= 1) return;
          for (let n = el; n; n = n.parentElement) if (Number(getComputedStyle(n).opacity) === 0) return;
          const px = parseFloat(s.fontSize) * scale(el);
          if (px >= max) return;
          const block = el.closest('p,li,dd,blockquote,td');
          const kind = el.closest('a[href],button,[role=button],input,select,textarea,summary,[role=tab],[role=link]') ? 'act'
            : el.closest('label,legend,[role=alert],[aria-live],h1,h2,h3,h4,h5,h6') ? 'read'
            : el.closest('small,figcaption,caption,time,footer') ? 'note'
            : (block || el).textContent.trim().length >= 40 ? 'read' : 'note';
          const where = el.tagName.toLowerCase() + (el.id ? `#${el.id}` : typeof el.className === 'string' && el.className.trim() ? `.${el.className.trim().split(/\s+/)[0]}` : '');
          const key = `${where}|${px.toFixed(1)}|${kind}`;
          if (found.has(key)) found.get(key).count++;
          else found.set(key, { text, px, kind, where, contrast: contrast(el), weight: s.fontWeight, count: 1 });
        };
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n; (n = walk.nextNode());) if (n.parentElement && n.nodeValue.trim()) add(n.parentElement, n.nodeValue.replace(/\s+/g, ' ').trim());
        for (const f of document.querySelectorAll('input:not([type=hidden],[type=checkbox],[type=radio],[type=range],[type=color],[type=file],[type=image]),select,textarea')) add(f, f.value || f.placeholder || f.getAttribute('aria-label') || f.name || 'field');
        return [...found.values()];
      }, { allow: validAllow(CFG.smallText?.allow).map(a => a.selector).join(','), max: 12 });
      const { fail, review } = judgeText(items);
      review.forEach(description => info.annotations.push({ type: 'review', description: `/${path} ${description}` }));
      expect(fail, `/${path}: text under 10 px that must be read or used: ${fail.join(' | ')}`).toEqual([]);
    });
  }
});
