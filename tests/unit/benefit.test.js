const test = require('node:test');
const assert = require('node:assert/strict');
const { weeklyRate } = require('../../src/td/benefit');

test('rounds two-thirds to the nearest cent', () => {
  assert.equal(weeklyRate({ injuryYear: 2026, averageWeeklyEarnings: 1000 }), 666.67);
});
test('exactly on the maximum stays on the maximum', () => {
  assert.equal(weeklyRate({ injuryYear: 2026, averageWeeklyEarnings: 2646.165 }), 1764.11);
});
test('unknown injury year is an error, never a guess', () => {
  assert.throws(() => weeklyRate({ injuryYear: 2019, averageWeeklyEarnings: 1000 }), /No TD limits/);
});
test('missing earnings is an error', () => {
  assert.throws(() => weeklyRate({ injuryYear: 2026 }), /averageWeeklyEarnings/);
});

const { weeksPayable } = require('../../src/td/benefit');
test('weeks payable is never negative after the limit', () => {
  assert.equal(weeksPayable({ weeksPaid: 110, weeksOff: 3 }), 0);
});
test('weeks payable is the weeks off when far from the limit', () => {
  assert.equal(weeksPayable({ weeksPaid: 10, weeksOff: 2 }), 2);
});
test('a period that reaches the limit exactly pays the remaining weeks', () => {
  assert.equal(weeksPayable({ weeksPaid: 102, weeksOff: 2 }), 2);
});
