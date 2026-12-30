import { test } from 'node:test';
import assert from 'node:assert/strict';
import { median, summarize, belowThreshold, parseRuns } from './lh-median.mjs';

const lhr = (p, lcp = 1000, a = 1) => ({
  categories: { performance: { score: p }, accessibility: { score: a }, 'best-practices': { score: 1 }, seo: { score: 1 } },
  audits: { 'largest-contentful-paint': { numericValue: lcp }, 'cumulative-layout-shift': { numericValue: 0 }, 'total-blocking-time': { numericValue: 100 } },
});

test('median: odd, even, unsorted; any missing value → null', () => {
  assert.equal(median([0.95, 0.7, 0.92]), 0.92);
  assert.equal(median([1, 3]), 2);
  assert.equal(median([0.9, null, 0.9]), null);
  assert.equal(median([]), null);
});

test('one slow outlier does not fail the page; two slow runs do', () => {
  assert.deepEqual(belowThreshold(summarize([lhr(0.6), lhr(0.95), lhr(0.93)]).scores, { performance: 90 }), []);
  assert.deepEqual(belowThreshold(summarize([lhr(0.6), lhr(0.95), lhr(0.8)]).scores, { performance: 90 }), ['performance 80<90']);
});

test('category missing in one run → below threshold, never a pass', () => {
  assert.deepEqual(belowThreshold(summarize([lhr(1), lhr(1, 1000, null), lhr(1)]).scores, { accessibility: 95 }), ['accessibility –<95']);
});

test('metrics have their own median; the representative run is nearest to the median performance', () => {
  const s = summarize([lhr(0.7, 3000), lhr(0.99, 900), lhr(0.95, 1200)]);
  assert.equal(s.metrics['largest-contentful-paint'], 1200);
  assert.equal(s.representative, 2);
});

test('a score just under the limit is not rounded up to a pass', () => {
  assert.deepEqual(belowThreshold({ performance: 0.895 }, { performance: 90 }), ['performance 89<90']);
});

test('runs: default 3, whole numbers ≥1 only', () => {
  assert.equal(parseRuns(undefined), 3);
  assert.equal(parseRuns('1'), 1);
  for (const bad of ['0', '2.5', 'x']) assert.throws(() => parseRuns(bad));
});
