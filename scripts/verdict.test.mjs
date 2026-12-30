// Regression tests for gate verdict rules: npm run qa:verdict-test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { testBlockers, configBlockers, projectBlockers, requiredFeatures, reviewNotes, ALWAYS } from './verdict.mjs';

const t = (title, status, tags = [], project = 'mobile', ann = []) => ({ title, status, tags, project, ann, error: '' });
const always = ALWAYS.map(x => [x, false]);
const req = (...tags) => tags.map(x => [x, false]);

test('all required tests passed → no blockers', () => {
  const r = testBlockers([t('nav', 'expected', ['@navigation']), t('nav', 'expected', ['@navigation'], 'desktop')], req('@navigation'));
  assert.deepEqual(r.blockers, []);
});

test('required test skipped in every project → blocker', () => {
  const r = testBlockers([t('form', 'skipped', ['@contact-form']), t('form', 'skipped', ['@contact-form'], 'desktop')], req('@contact-form'));
  assert.equal(r.blockers.length, 1);
  assert.match(r.blockers[0], /skipped\/not passing/);
});

test('required feature without tests → blocker', () => {
  assert.match(testBlockers([], req('@calculator')).blockers[0], /no tests/);
});

test('blocked annotation blocks even on an optional feature', () => {
  const r = testBlockers([t('map', 'skipped', ['@map'], 'mobile', [{ type: 'blocked', description: 'API key pending' }])], []);
  assert.equal(r.blockers.length, 1);
  assert.match(r.blockers[0], /blocked/);
});

test('failed or flaky test → blocker', () => {
  assert.equal(testBlockers([t('a', 'unexpected'), t('b', 'flaky')], []).blockers.length, 2);
});

test('interrupted / timed-out test → blocker', () => {
  assert.match(testBlockers([t('a', 'timedOut')], []).blockers[0], /not completed/);
});

test('optional test skipped by design (e.g. mobile-only check) → no blocker', () => {
  assert.deepEqual(testBlockers([t('x', 'skipped', ['@gallery'], 'desktop'), t('x', 'expected', ['@gallery'])], []).blockers, []);
});

test('final gate without primaryCta → blocker; checkpoint → none', () => {
  assert.equal(configBlockers({ primaryCta: null }, { final: true }).length, 1);
  assert.equal(configBlockers({ primaryCta: null }, { final: false }).length, 0);
  assert.equal(configBlockers({ primaryCta: { selector: '[data-testid=primary-cta]' } }, { final: true }).length, 0);
});

test('@cta becomes required when primaryCta is set; integration only in final client', () => {
  const cfg = { requiredFeatures: ['@navigation'], primaryCta: { selector: 'x' }, integrationFeatures: ['@contact-form'] };
  assert.deepEqual(requiredFeatures(cfg, { final: false, client: true }), [['@navigation', false], ['@cta', false], ...always]);
  assert.equal(requiredFeatures(cfg, { final: true, client: true }).length, 3 + always.length);
  assert.equal(requiredFeatures(cfg, { final: true, client: false }).length, 2 + always.length);
});

test('@cta skipped everywhere while primaryCta set → blocker (H1/CTA check never ran)', () => {
  const cfg = { requiredFeatures: [], primaryCta: { selector: 'x' } };
  const r = testBlockers([t('cta', 'skipped', ['@cta']), t('cta', 'skipped', ['@cta'], 'desktop'), ...ALWAYS.map(x => t(x, 'expected', [x]))], requiredFeatures(cfg, { final: true, client: true }));
  assert.equal(r.blockers.length, 1);
});

test('a browser project that never ran or only skipped → blocker', () => {
  const tests = [t('nav', 'expected'), t('nav', 'expected', [], 'desktop'), t('nav', 'skipped', [], 'webkit')];
  assert.deepEqual(projectBlockers(tests, ['mobile', 'desktop']), []);
  assert.match(projectBlockers(tests, ['mobile', 'desktop', 'webkit'])[0], /"webkit"/);
});

test('review notes are collected once and never block', () => {
  const tests = [t('s', 'expected', ['@text-size'], 'mobile', [{ type: 'review', description: 'a' }]), t('s', 'expected', ['@text-size'], 'desktop', [{ type: 'review', description: 'a' }])];
  assert.deepEqual(reviewNotes(tests), ['a']);
  assert.deepEqual(testBlockers(tests, req('@text-size')).blockers, []);
});

test('@fonts is always required: missing or failing fonts test → blocker', () => {
  assert.deepEqual(requiredFeatures({ requiredFeatures: [] }, { final: false, client: false }), always);
  const req = [['@fonts', false]];
  assert.match(testBlockers([], req).blockers[0], /@fonts: no tests/);
  assert.equal(testBlockers([t('fonts', 'unexpected', ['@fonts']), t('fonts', 'unexpected', ['@fonts'], 'desktop')], req).blockers.length, 3);
});
