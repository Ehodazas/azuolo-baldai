// Small visible text (pure; covered by scripts/text-size.test.mjs → npm run qa:verdict-test).
// Text under 12 px is never a blocker because of its size alone. The purpose decides:
//   read / act (paragraphs, labels, errors, links, buttons, inputs): under 10 px → fail, 10–12 px → review
//   note (caption, legal line, date, badge, other short text):       under 12 px → review
// "review" is printed by the gate for a person to judge on a phone; it does not block.
export const REVIEW_PX = 12;
export const FAIL_PX = 10;

// allow: [{ selector, reason }] – entries without a reason do not count
export const validAllow = (allow = []) => allow.filter(a => a?.selector && String(a.reason || '').trim().length >= 10);

// items: [{ text, px, kind: 'read' | 'act' | 'note', where, contrast: number|null, weight, count }]
export function judgeText(items) {
  const fail = [], review = [];
  for (const i of items) {
    if (!(i.px < REVIEW_PX - 0.05)) continue;
    const facts = [`${Math.round(i.px * 10) / 10} px`, i.kind, `weight ${i.weight}`, `contrast ${i.contrast == null ? 'not measured' : `${i.contrast.toFixed(1)}:1`}`];
    const line = `${i.where} "${i.text.slice(0, 40)}" (${facts.join(', ')}${i.count > 1 ? `, ${i.count}×` : ''})`;
    (i.px < FAIL_PX - 0.05 && i.kind !== 'note' ? fail : review).push(line);
  }
  return { fail, review };
}
