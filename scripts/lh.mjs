// Lighthouse via Node API (no shell quoting issues on Windows), using Playwright's Chromium.
// Usage: node scripts/lh.mjs <url> [<url> ...] [--desktop] [--runs=1]
// Measures every URL several times, one after another (qa.config.json "lighthouseRuns", default 3), and judges the median
// of each category and metric. Prints every performance score, the medians and the top failed audits of the run nearest
// to the median. --runs=1 is for quick checks while building, not for decisions.
// Exit 1 if any run failed or a median is below qa.config.json "lighthouseMin" (defaults P90 A95 BP90 SEO90 – global targets).
// Final checks must target the production build (scripts/gate.mjs --final does this).
import { chromium } from '@playwright/test';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { summarize, belowThreshold, parseRuns } from './lh-median.mjs';

const args = process.argv.slice(2);
const urls = args.filter(a => !a.startsWith('--'));
const desktop = args.includes('--desktop');
if (!urls.length) { console.error('Usage: node scripts/lh.mjs <url> [<url> ...] [--desktop] [--runs=1]'); process.exit(1); }
const CFG = existsSync('qa.config.json') ? JSON.parse(readFileSync('qa.config.json', 'utf8')) : {};
const RUNS = parseRuns(args.find(a => a.startsWith('--runs='))?.slice(7) ?? CFG.lighthouseRuns);
mkdirSync('.qa', { recursive: true });
const MIN = { performance: 90, accessibility: 95, 'best-practices': 90, seo: 90, ...CFG.lighthouseMin };

let failed = 0;
let chrome;
try {
  chrome = await chromeLauncher.launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'] });
} catch (e) {
  console.log(`LIGHTHOUSE ERROR: could not launch Chromium (${e.message}). Run: npx playwright install chromium`);
  process.exit(1);
}

try {
  for (const url of urls) {
    try {
      const flags = { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] };
      const runs = [];
      for (let i = 0; i < RUNS; i++) {
        const res = await lighthouse(url, flags, desktop ? desktopConfig : undefined);
        if (!res?.lhr) throw new Error(`run ${i + 1}/${RUNS}: no result`);
        if (res.lhr.runtimeError) throw new Error(`run ${i + 1}/${RUNS}: ${res.lhr.runtimeError.code} – ${res.lhr.runtimeError.message}`);
        runs.push(res);
      }
      const { scores, metrics, representative } = summarize(runs.map(r => r.lhr));
      const { lhr, report } = runs[representative];
      const name = (new URL(url).pathname.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home') + (desktop ? '-desktop' : '');
      writeFileSync(`.qa/lh-${name}.json`, report);

      const pct = v => v == null ? '–' : Math.floor(v * 100 + 1e-9);
      const a = lhr.audits;
      const ms = v => v == null ? '–' : v >= 1000 ? `${(v / 1000).toFixed(1)} s` : `${Math.round(v)} ms`;
      const cls = metrics['cumulative-layout-shift'];
      console.log(`${url} [${desktop ? 'desktop' : 'mobile'}, ${RUNS > 1 ? `median of ${RUNS}` : '1 run'}]: P${pct(scores.performance)}${RUNS > 1 ? ` (${runs.map(r => pct(r.lhr.categories.performance?.score)).join('/')})` : ''} A${pct(scores.accessibility)} BP${pct(scores['best-practices'])} SEO${pct(scores.seo)} | LCP ${ms(metrics['largest-contentful-paint'])} CLS ${cls == null ? '–' : cls.toFixed(3)} TBT ${ms(metrics['total-blocking-time'])}`);
      const low = belowThreshold(scores, MIN);
      if (low.length) { console.log(`  BELOW THRESHOLD: ${low.join(', ')}`); failed++; }
      if (lhr.runWarnings?.length) console.log(`  warnings: ${lhr.runWarnings.slice(0, 2).join(' ; ')}`);
      const top = Object.values(a)
        .filter(x => x.score !== null && x.score < 0.9 && ['binary', 'numeric', 'metricSavings'].includes(x.scoreDisplayMode))
        .sort((x, y) => x.score - y.score).slice(0, 8)
        .map(x => `  - ${x.title}${x.displayValue ? ` (${x.displayValue})` : ''}`);
      if (top.length) console.log(top.join('\n'));
    } catch (e) {
      console.log(`${url}: LIGHTHOUSE ERROR – ${e.message.split('\n')[0]} (is the dev server running?)`);
      failed++;
    }
  }
} finally {
  await chrome.kill();
}
process.exit(failed ? 1 : 0);
