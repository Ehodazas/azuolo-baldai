// Regression tests for DESIGN.md checks: npm run qa:verdict-test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { designBlockers } from './design-check.mjs';

const urls = n => Array.from({ length: n }, (_, i) => `- S${i + 1} https://example${i + 1}.lt/tortai – read 2026-12-15, verified`).join('\n');
const row = (area, finding = 'S1 https://a.lt – prices hidden everywhere, verified') =>
  `| ${finding} | ${area} | Price and lead time sit in the hero next to the CTA |`;
const doc = ({ depth = 'light – one-page demo', sources = 7, scores = '- Competitor scores (evaluation.md): A 24/52, B 31/52', rows, personality = 'quick, paper-like', pass = '' } = {}) => `# DESIGN.md
## Research
- Depth: ${depth}
${urls(sources)}
${scores}
### Research → decisions
| Finding (source; verified / assumption) | Applied to | Decision in this design |
|---|---|---|
${(rows ?? ['composition', 'colour', 'type', 'functions', 'motion'].map(a => row(a))).join('\n')}

## Motion plan (personality: ${personality})
| Animation | Purpose | Trigger | Tool | Reduced-motion fallback |
- Motion pass: ${pass}
`;

test('complete research, decisions and motion plan → no blockers at checkpoint', () => {
  assert.deepEqual(designBlockers(doc(), { final: false }), []);
});

test('missing DESIGN.md → blocker', () => {
  assert.match(designBlockers(null)[0], /DESIGN.md missing/);
});

test('A/B X case: light research with 3 links, no scores, no decisions table → blockers', () => {
  const md = `## Research (light – small one-page demo)\n- https://paslaugos.lt/x verified\n- https://typeform.com/y\n- https://paperform.co/z\n## Motion plan (personality: quick)`;
  const b = designBlockers(md).join('\n');
  assert.doesNotMatch(b, /choose the depth/); // depth given in the heading is accepted
  assert.match(b, /3 source links, light research needs ≥7/);
  assert.match(b, /competitor scores/);
  assert.match(b, /Research → decisions/);
});

test('depth left as the template choice list → blocker', () => {
  assert.match(designBlockers(doc({ depth: 'light | standard | deep – why' })).join(), /choose the depth/);
});

test('standard depth needs more sources than light', () => {
  assert.match(designBlockers(doc({ depth: 'standard – new sector', sources: 7 })).join(), /≥10/);
  assert.deepEqual(designBlockers(doc({ depth: 'standard – new sector', sources: 10 })), []);
});

test('a decision area without a sourced, marked finding → blocker naming the area', () => {
  const rows = ['composition', 'colour', 'type', 'functions'].map(a => row(a)).concat(row('motion', 'competitors use fade-ups'));
  assert.match(designBlockers(doc({ rows })).join(), /for: motion$/);
});

test('template placeholders (empty decision or "…") do not count', () => {
  const rows = ['composition', 'colour', 'type', 'functions', 'motion'].map(a => `| | ${a} | |`);
  assert.match(designBlockers(doc({ rows })).join(), /composition, colour, type, functions, motion/);
});

test('Lithuanian area names and markers are accepted', () => {
  const rows = ['kompozicija', 'spalvos', 'tipografija', 'funkcijos', 'judesys'].map(a => row(a, 'S2 – kainos slepiamos, patikrinta'));
  assert.deepEqual(designBlockers(doc({ rows })), []);
});

test('motion personality must be named', () => {
  assert.match(designBlockers(doc({ personality: '…' })).join(), /motion personality/);
});

test('final gate: Motion pass required; animate + choreograph statement or skipped with reason', () => {
  assert.match(designBlockers(doc(), { final: true }).join(), /Motion pass/);
  assert.match(designBlockers(doc({ pass: '…' }), { final: true }).join(), /Motion pass/);
  assert.match(designBlockers(doc({ pass: 'skipped' }), { final: true }).join(), /Motion pass/);
  assert.deepEqual(designBlockers(doc({ pass: 'animate – slip tick and print reveal tuned (280/450 ms); choreograph – not needed: one element moves at a time' }), { final: true }), []);
  assert.deepEqual(designBlockers(doc({ pass: 'skipped – M 1/10, only colour hover states, nothing moves' }), { final: true }), []);
});
