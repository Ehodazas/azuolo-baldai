// Generic, layout-agnostic checks reused in every project. Pages come from qa.config.json.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const { pages: PAGES } = JSON.parse(readFileSync('qa.config.json', 'utf8')); // relative to basePath: '' = home
// Meta description: starts with a non-space character, at least 41 characters, spaces allowed.
// (Was /\S{20,}/, which required 20 characters without any space and rejected every normal sentence.)
const DESCRIPTION_RE = /^\S.{40,}$/;
const go = (page, p) => page.goto(p || './', { waitUntil: 'load' });

for (const path of PAGES) {
  test(`page /${path} loads cleanly @smoke`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => m.type() === 'error' && errors.push(m.text()));
    page.on('response', r => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    const res = await go(page, path);
    expect(res?.status(), 'HTTP status').toBeLessThan(400);
    await expect(page).toHaveTitle(/\S{3,}/);
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.getAttribute('html', 'lang')).toMatch(/^lt/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', DESCRIPTION_RE);
    expect(errors, 'console/JS/HTTP errors').toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, 'horizontal scroll').toBeLessThanOrEqual(1);
  });
}

test('meta description rule accepts normal sentences, rejects empty and short @smoke', () => {
  expect(DESCRIPTION_RE.test('Profilaktika, tyrimai ir operacijos šunims bei katėms Vilniuje.')).toBe(true);
  expect(DESCRIPTION_RE.test('Per trumpas aprašymas')).toBe(false);
  expect(DESCRIPTION_RE.test('')).toBe(false);
  expect(DESCRIPTION_RE.test(' '.repeat(60))).toBe(false);
});

test('visos vidinės nuorodos ir paveikslėliai pasiekiami @navigation', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'tikrinama vieną kartą');
  const seen = new Set();
  for (const p of PAGES) { await go(page, p); for (const u of await page.evaluate(() => [...[...document.querySelectorAll('a[href]')].map(a => a.href), ...[...document.querySelectorAll('source[srcset]')].flatMap(s => s.srcset.split(', ').map(x => new URL(x.split(' ')[0], location.href).href))])) if (u.startsWith(new URL(page.url()).origin)) seen.add(u.split('#')[0].split('?')[0]); }
  const bad = []; for (const u of seen) { const r = await page.request.head(u); if (r.status() >= 400) bad.push(`${r.status()} ${u}`); }
  expect(bad).toEqual([]); expect(seen.size).toBeGreaterThan(80);
});
