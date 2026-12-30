import { test } from 'node:test';
import assert from 'node:assert/strict';
import { judgeText, validAllow } from './text-size.mjs';

const item = (px, kind, extra = {}) => ({ text: 'Tekstas', px, kind, where: 'p.x', contrast: 7, weight: 400, count: 1, ...extra });
const sizes = r => [r.fail.length, r.review.length];

test('12 px and larger is not reported', () => assert.deepEqual(sizes(judgeText([item(12, 'read'), item(11.97, 'act'), item(16, 'read')])), [0, 0]));
test('10–12 px is a review for every purpose, never a fail', () => assert.deepEqual(sizes(judgeText([item(11, 'read'), item(10, 'act'), item(11, 'note')])), [0, 3]));
test('under 10 px fails only when the text must be read or used', () => assert.deepEqual(sizes(judgeText([item(9, 'read'), item(8, 'act'), item(8, 'note')])), [2, 1]));
test('the line gives the facts needed to judge it', () => assert.match(judgeText([item(11, 'note', { contrast: null, count: 3 })]).review[0], /11 px, note, weight 400, contrast not measured, 3×/));
test('an exception needs a selector and a real reason', () => assert.equal(validAllow([{ selector: '.a' }, { selector: '.b', reason: 'ok' }, { selector: '.c', reason: 'brėžinio matmenys, dubliuojami lentelėje' }]).length, 1));
