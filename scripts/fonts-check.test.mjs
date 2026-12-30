// Regression tests for the fonts-in-use check: npm run qa:verdict-test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fontIssues, parseRange, firstFamily } from './fonts-check.mjs';

const LATIN = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD';
const LATIN_EXT = 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF';
const face = (family, weight, unicodeRange, status = 'loaded', style = 'normal') => ({ family, weight, style, unicodeRange, status });
const use = (family, weight = '400', style = 'normal') => ({ family, weight, style, sample: 'h1' });
const variable = fam => [face(fam, '200 800', LATIN), face(fam, '200 800', LATIN_EXT)];

test('A/B X case: family in the stack but no @font-face → issue (fallback font shown)', () => {
  const r = fontIssues([use('Fraunces', '700'), use('Onest'), use('Onest', '600')], []);
  assert.equal(r.length, 2);
  assert.match(r[0], /no @font-face/);
});

test('variable font with latin + latin-ext loaded → no issue', () => {
  assert.deepEqual(fontIssues([use('Bricolage', '400'), use('Bricolage', '800')], variable('Bricolage')), []);
});

test('declared but unused fonts are not required', () => {
  const faces = [...variable('Bricolage'), face('Unused Serif', '400', LATIN, 'unloaded')];
  assert.deepEqual(fontIssues([use('Bricolage')], faces), []);
});

test('weight used but not provided (faux bold) → issue', () => {
  const r = fontIssues([use('Lora', '700')], [face('Lora', '400', LATIN), face('Lora', '400', LATIN_EXT)]);
  assert.match(r[0], /no @font-face with this weight/);
});

test('italic used but only upright face → issue', () => {
  assert.match(fontIssues([use('Lora', '400', 'italic')], [face('Lora', '400', '')])[0], /weight\/style/);
});

test('latin subset only (no latin-ext) → Lithuanian letters missing', () => {
  const r = fontIssues([use('Inter')], [face('Inter', '400', LATIN)]);
  assert.match(r[0], /Lithuanian letters/);
});

test('latin-ext face failed to load → Lithuanian letters missing', () => {
  const r = fontIssues([use('Inter')], [face('Inter', '400', LATIN), face('Inter', '400', LATIN_EXT, 'error')]);
  assert.match(r[0], /Lithuanian letters/);
});

test('matching face not loaded → issue', () => {
  assert.match(fontIssues([use('Inter')], [face('Inter', '400', '', 'error')])[0], /not loaded/);
});

test('deliberate system font listed in fonts.system → no issue; generic family not listed → issue', () => {
  assert.deepEqual(fontIssues([use('system-ui'), use('Georgia')], [], { system: ['system-ui', 'georgia'] }), []);
  assert.match(fontIssues([use('sans-serif')], [])[0], /generic family/);
});

test('family names match case-insensitively and without quotes', () => {
  assert.deepEqual(fontIssues([use('"Fraunces"', '600')], variable('fraunces')), []);
  assert.equal(firstFamily('"Fraunces Variable", Georgia, serif'), 'Fraunces Variable');
});

test('unicode-range parsing: lists, ranges, wildcards, empty', () => {
  assert.deepEqual(parseRange('U+0100-017F, U+0131'), [[0x100, 0x17f], [0x131, 0x131]]);
  assert.deepEqual(parseRange('U+4??'), [[0x400, 0x4ff]]);
  assert.deepEqual(parseRange(''), [[0, 0x10ffff]]);
});
