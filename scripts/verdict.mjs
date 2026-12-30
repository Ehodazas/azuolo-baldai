// Gate verdict rules for Playwright results (pure; covered by scripts/verdict.test.mjs → npm run qa:verdict-test).
// A required feature passes only if each of its tests passed in at least one project. Blocked, skipped or not-run
// required tests never pass. A test annotated { type: 'blocked' } blocks the gate even if its feature is optional.
// "Accepted with limitations" is a separate human decision (qa-reviewer reports it) and never changes these blockers.

// tests: [{ title, status, project, tags: ['@x'], ann: [{type, description}], error }]
// required: [[tag, isIntegration]]
export function testBlockers(tests, required) {
  const blockers = [];
  const failed = tests.filter(t => t.status === 'unexpected' || t.status === 'flaky');
  failed.slice(0, 8).forEach(t => blockers.push(`test failed [${t.project}]: ${t.title}${t.error ? `\n    ${t.error}` : ''}`));
  const odd = tests.filter(t => !['expected', 'unexpected', 'flaky', 'skipped'].includes(t.status));
  odd.slice(0, 3).forEach(t => blockers.push(`test not completed (${t.status}) [${t.project}]: ${t.title}`));
  const blocked = tests.filter(t => t.status === 'skipped' && (t.ann || []).some(a => a.type === 'blocked'));
  blocked.slice(0, 5).forEach(t => blockers.push(`test blocked [${t.project}]: ${t.title} – ${(t.ann.find(a => a.type === 'blocked').description || '')}`));
  for (const [tag, isInt] of required) {
    const mine = tests.filter(t => t.tags.includes(tag) && t.tags.includes('@integration') === isInt);
    const label = `required ${isInt ? 'integration ' : ''}feature ${tag}`;
    if (!mine.length) { blockers.push(`${label}: no tests`); continue; }
    const byTitle = {};
    mine.forEach(t => (byTitle[t.title] ||= []).push(t.status));
    const never = Object.entries(byTitle).filter(([, st]) => !st.includes('expected')).map(([t]) => t);
    if (never.length) blockers.push(`${label}: skipped/not passing in any project: ${never.slice(0, 3).join(' | ')}`);
  }
  return { blockers, failed, blocked, skipped: tests.filter(t => t.status === 'skipped') };
}

// Every browser project of the gate must really have run: at least one passed test each.
export function projectBlockers(tests, projects) {
  return projects.filter(p => !tests.some(t => t.project === p && t.status === 'expected'))
    .map(p => `no passing test in the "${p}" project – check playwright.config.mjs and the installed browsers`);
}

// { type: 'review' } annotations: things a person should judge. Printed by the gate, never blockers.
export const reviewNotes = tests => [...new Set(tests.flatMap(t => (t.ann || []).filter(a => a.type === 'review').map(a => a.description)))];

// Config-level rules: the H1/CTA first-screen check is mandatory at launch.
export function configBlockers(cfg, { final }) {
  const b = [];
  if (final && !cfg.primaryCta?.selector) b.push('primaryCta not set in qa.config.json – the H1 + primary CTA first-screen check (@cta, 390×844 and 1440×900) is required before launch');
  return b;
}

// Required by every gate: @fonts – tests/qa.spec.mjs; @nojs, @zoom, @text-size – tests/content.spec.mjs
export const ALWAYS = ['@fonts', '@nojs', '@zoom', '@text-size'];

export function requiredFeatures(cfg, { final, client }) {
  const list = [...new Set(cfg.requiredFeatures || [])];
  if (cfg.primaryCta?.selector && !list.includes('@cta')) list.push('@cta');
  for (const tag of ALWAYS) if (!list.includes(tag)) list.push(tag);
  const req = list.map(f => [f, false]);
  if (final && client) (cfg.integrationFeatures || []).forEach(f => req.push([f, true]));
  return req;
}
