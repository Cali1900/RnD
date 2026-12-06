// LOCKED (see PROTECTED.md). Story 3 approved acceptance cases, from stories/STORY-03-tests.md.
const test = require('node:test');
const assert = require('node:assert/strict');
const { weeksPayable } = require('../../src/td/benefit');

test('Story3-Acceptance-1: 100 weeks paid, 6 weeks off -> 4 weeks payable', () => {
  assert.equal(weeksPayable({ weeksPaid: 100, weeksOff: 6 }), 4);
});
test('Story3-Acceptance-2: 104 weeks paid, 2 weeks off -> 0 weeks payable', () => {
  assert.equal(weeksPayable({ weeksPaid: 104, weeksOff: 2 }), 0);
});
test('Story3-Acceptance-3: 0 weeks paid, 6 weeks off -> 6 weeks payable', () => {
  assert.equal(weeksPayable({ weeksPaid: 0, weeksOff: 6 }), 6);
});
