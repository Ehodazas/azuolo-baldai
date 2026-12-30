import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linkIssues, pageLang, pathKey } from './seo-links.mjs';

const U = 'https://studija.lt/';
const one = { indexing: 'public', siteUrl: U, lang: 'lt', langOverrides: {} };
const two = { ...one, langOverrides: { 'en/': 'en' } };
const page = (path, canonical, alternates = []) => ({ path, canonicals: [].concat(canonical ?? []), alternates });
const alt = (lt, en, x) => [{ lang: 'lt', href: lt }, { lang: 'en', href: en }, ...(x ? [{ lang: 'x-default', href: x }] : [])];
const pair = () => [page('', U, alt(U, `${U}en/`, U)), page('en/index.html', `${U}en/`, alt(U, `${U}en/`, U))];
const text = (pages, seo) => linkIssues(pages, seo).blockers.join('\n');

test('single-language site: self canonicals pass and hreflang is not required', () => {
  const r = linkIssues([page('', U), page('kontaktai.html', `${U}kontaktai`)], one);
  assert.deepEqual([r.blockers, r.notes], [[], []]);
});

test('canonical: missing, duplicate, relative, wrong host, wrong page, query → blockers', () => {
  assert.match(text([page('')], one), /canonical"> missing/);
  assert.match(text([page('', [U, U])], one), /2 canonical links/);
  assert.match(text([page('', '/')], one), /absolute URL/);
  assert.match(text([page('', 'https://www.studija.lt/')], one), /not under siteUrl/);
  assert.match(text([page('darbai.html', U)], one), /another page/);
  assert.match(text([page('', `${U}?a=1`)], one), /query/);
});

test('site in a subfolder (GitHub Pages): the folder must be part of the canonical', () => {
  const seo = { ...one, siteUrl: 'https://x.github.io/demo' };
  assert.equal(text([page('', 'https://x.github.io/demo/'), page('a.html', 'https://x.github.io/demo/a.html')], seo), '');
  assert.match(text([page('', 'https://x.github.io/')], seo), /not under siteUrl/);
  assert.match(text([page('', 'https://x.github.io/demo2/')], seo), /not under siteUrl/);
});

test('public site without siteUrl → blocker; noindex site may omit canonical and hreflang', () => {
  assert.match(text([page('')], { ...one, siteUrl: null }), /siteUrl not set/);
  assert.equal(text([page(''), page('en/')], { ...two, indexing: 'noindex' }), '');
  assert.match(text([page('', '/')], { ...one, indexing: 'noindex' }), /absolute URL/);
});

test('two languages with self, return and x-default links → pass', () => {
  const r = linkIssues(pair(), two);
  assert.deepEqual([r.blockers, r.notes], [[], []]);
});

test('two languages: hreflang missing → blocker unless the page is listed as monolingual', () => {
  const pages = [...pair(), page('blogas.html', `${U}blogas`)];
  assert.match(text(pages, two), /\/blogas: hreflang links missing/);
  assert.equal(text(pages, { ...two, monolingual: ['blogas.html'] }), '');
});

test('hreflang: no self link, no return link, wrong language, bad code, duplicate, unknown page', () => {
  const [lt, en] = pair();
  assert.match(text([{ ...lt, alternates: [{ lang: 'en', href: `${U}en/` }] }, en], two), /no link to the page itself/);
  assert.match(text([lt, { ...en, alternates: [{ lang: 'en', href: `${U}en/` }] }], two), /no return link/);
  assert.match(text([{ ...lt, alternates: alt(`${U}en/`, U) }, en], two), /whose language is/);
  assert.match(text([{ ...lt, alternates: [...lt.alternates, { lang: 'en_GB', href: `${U}en/` }] }, en], two), /invalid hreflang/);
  assert.match(text([{ ...lt, alternates: [...lt.alternates, { lang: 'lt', href: U }] }, en], two), /used twice/);
  assert.match(text([{ ...lt, alternates: alt(U, `${U}en/apie`) }, en], two), /not in qa.config.json pages/);
});

test('hreflang target must equal the canonical address of that page', () => {
  const [lt, en] = pair();
  assert.match(text([{ ...lt, alternates: alt(U, `${U}en/index.html`) }, en], two), /differs from that page's canonical/);
});

test('x-default missing is only a note', () => {
  const pages = [page('', U, alt(U, `${U}en/`)), page('en/', `${U}en/`, alt(U, `${U}en/`))];
  const r = linkIssues(pages, two);
  assert.deepEqual(r.blockers, []);
  assert.equal(r.notes.length, 2);
});

test('page language matches whole path segments', () => {
  assert.equal(pageLang('en/works.html', two), 'en');
  assert.equal(pageLang('en', two), 'en');
  assert.equal(pageLang('energija.html', two), 'lt');
  assert.equal(pathKey('/en/index.html'), 'en');
  assert.equal(pathKey('myindex.html'), 'myindex');
});
