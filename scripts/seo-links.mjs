// Canonical and hreflang rules (pure; covered by scripts/seo-links.test.mjs → npm run qa:verdict-test).
// Only <link> elements in the HTML are checked; hreflang sent in HTTP headers or the sitemap is not read.
// pages: [{ path, canonicals: [raw href], alternates: [{ lang, href }] }]; path is relative to the site root ('' = home).
// seo:   qa.config.json "seo" – indexing, siteUrl, lang, langOverrides, monolingual

// Path without index.html, .html, leading and trailing slash: 'en/index.html' and '/en/' → 'en'
export const pathKey = p => String(p || '').replace(/^\/+/, '').replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '').replace(/\/+$/, '');

// Expected language of a page. langOverrides { "en/": "en" } matches whole path segments; the longest match wins.
export function pageLang(path, { lang = 'lt', langOverrides = {} } = {}) {
  const key = pathKey(path);
  const hit = Object.keys(langOverrides).map(k => [pathKey(k), langOverrides[k]])
    .filter(([k]) => k && (key === k || key.startsWith(`${k}/`))).sort((a, b) => b[0].length - a[0].length)[0];
  return hit ? hit[1] : lang;
}

const LANG_RE = /^(x-default|[a-z]{2,3}(-[a-z]{4})?(-([a-z]{2}|\d{3}))?)$/i;
const primary = l => String(l).toLowerCase().split('-')[0];

export function linkIssues(pages, seo) {
  const blockers = [], notes = [];
  const isPublic = seo.indexing === 'public';
  const label = p => `/${pathKey(p)}`;
  if (!seo.siteUrl) {
    if (isPublic) blockers.push('seo.siteUrl not set in qa.config.json – canonical and hreflang cannot be checked');
    else if (pages.some(p => p.canonicals.length || p.alternates.length)) notes.push('canonical/hreflang not checked: seo.siteUrl not set');
    return { blockers, notes };
  }
  const site = new URL(seo.siteUrl.replace(/\/*$/, '/'));

  // Absolute production URL → page key, or an error text
  const resolveUrl = raw => {
    if (!/^https?:\/\//i.test(raw || '')) return { error: `must be an absolute URL ("${raw || ''}")` };
    let u; try { u = new URL(raw); } catch { return { error: `is not a valid URL ("${raw}")` }; }
    if (u.origin !== site.origin || !(u.pathname + '/').startsWith(site.pathname)) return { error: `is not under siteUrl ${seo.siteUrl} (${raw})` };
    if (u.search || u.hash) return { error: `must not have a query or # (${raw})` };
    let path; try { path = decodeURIComponent(u.pathname); } catch { return { error: `has a broken path (${raw})` }; }
    return { key: pathKey(path.slice(site.pathname.length)), href: u.href };
  };

  const canonicalOf = new Map();
  for (const p of pages) {
    const at = label(p.path);
    if (!p.canonicals.length) { if (isPublic) blockers.push(`${at}: <link rel="canonical"> missing`); continue; }
    if (p.canonicals.length > 1) { blockers.push(`${at}: ${p.canonicals.length} canonical links, exactly one allowed`); continue; }
    const c = resolveUrl(p.canonicals[0]);
    if (c.error) blockers.push(`${at}: canonical ${c.error}`);
    else if (c.key !== pathKey(p.path)) blockers.push(`${at}: canonical points to another page (${p.canonicals[0]})`);
    else canonicalOf.set(pathKey(p.path), c.href);
  }

  // hreflang: needed only when the site has more than one language; always checked when present
  const langs = new Set([seo.lang || 'lt', ...Object.values(seo.langOverrides || {})].map(primary));
  const mono = new Set((seo.monolingual || []).map(pathKey));
  const known = new Set(pages.map(p => pathKey(p.path)));
  const sets = new Map();
  for (const p of pages) {
    const at = label(p.path), key = pathKey(p.path);
    if (!p.alternates.length) {
      if (langs.size > 1 && isPublic && !mono.has(key)) blockers.push(`${at}: hreflang links missing (site has ${[...langs].join(', ')}; a page without a translation goes to seo.monolingual)`);
      continue;
    }
    const map = new Map();
    for (const { lang, href } of p.alternates) {
      const l = String(lang || '').toLowerCase();
      if (!LANG_RE.test(l)) { blockers.push(`${at}: invalid hreflang "${lang}"`); continue; }
      if (map.has(l)) { blockers.push(`${at}: hreflang "${lang}" used twice`); continue; }
      const r = resolveUrl(href);
      map.set(l, r);
      if (r.error) blockers.push(`${at}: hreflang "${lang}" ${r.error}`);
      else if (!known.has(r.key)) blockers.push(`${at}: hreflang "${lang}" points to /${r.key}, which is not in qa.config.json pages (return link not checked)`);
      else if (l !== 'x-default' && primary(l) !== primary(pageLang(r.key, seo))) blockers.push(`${at}: hreflang "${lang}" points to /${r.key}, whose language is ${pageLang(r.key, seo)}`);
    }
    sets.set(key, map);
    const own = [...map].filter(([l, r]) => l !== 'x-default' && r.key === key);
    if (!own.length) blockers.push(`${at}: hreflang has no link to the page itself`);
    if (langs.size > 1 && !map.has('x-default')) notes.push(`${at}: no hreflang="x-default" (recommended)`);
  }
  // Return links, and each target must be the canonical address of that page
  for (const [key, map] of sets) for (const [l, r] of map) {
    if (r.error || !known.has(r.key)) continue;
    const canon = canonicalOf.get(r.key);
    if (canon && canon !== r.href) blockers.push(`/${key}: hreflang "${l}" (${r.href}) differs from that page's canonical (${canon})`);
    if (l === 'x-default' || r.key === key) continue;
    const back = sets.get(r.key);
    if (!back || ![...back].some(([bl, b]) => bl !== 'x-default' && b.key === key)) blockers.push(`/${key}: hreflang "${l}" → /${r.key} has no return link`);
  }
  return { blockers, notes, canonicals: canonicalOf };
}
