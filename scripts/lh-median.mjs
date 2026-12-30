// Median of several Lighthouse runs (pure; covered by scripts/lh-median.test.mjs → npm run qa:verdict-test).
// Every category score and metric gets its own median. A missing score in any run makes that category null,
// so a partly failed measurement can never pass a threshold.
export const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'];
export const METRICS = ['largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time'];

export function median(values) {
  if (!values.length || values.some(v => typeof v !== 'number' || Number.isNaN(v))) return null;
  const s = [...values].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

// lhrs: Lighthouse result objects of the same URL and form factor
export function summarize(lhrs) {
  const scores = Object.fromEntries(CATEGORIES.map(k => [k, median(lhrs.map(l => l.categories?.[k]?.score))]));
  const metrics = Object.fromEntries(METRICS.map(k => [k, median(lhrs.map(l => l.audits?.[k]?.numericValue))]));
  // The run nearest to the median performance is the one whose report and failed audits are shown.
  const dist = l => Math.abs((l.categories?.performance?.score ?? Infinity) - (scores.performance ?? 0));
  const representative = lhrs.reduce((best, l, i) => (dist(l) < dist(lhrs[best]) ? i : best), 0);
  return { scores, metrics, representative };
}

// min: { performance: 90, … } → ["performance 88<90", …]
export function belowThreshold(scores, min) {
  return Object.entries(min).filter(([k, m]) => typeof scores[k] !== 'number' || scores[k] * 100 + 1e-9 < m)
    .map(([k, m]) => `${k} ${typeof scores[k] === 'number' ? Math.floor(scores[k] * 100 + 1e-9) : '–'}<${m}`);
}

export function parseRuns(value, fallback = 3) {
  const n = Number(value ?? fallback);
  if (!Number.isInteger(n) || n < 1) throw new Error(`lighthouse runs must be a whole number ≥1, got "${value}"`);
  return n;
}
