// LOCKED (see PROTECTED.md). Approved base examples; expected values from SPEC.md.
const test = require('node:test');
const assert = require('node:assert/strict');
const { weeklyRate } = require('../../src/td/benefit');

test('Base-Acceptance-1: 2026 injury, $1,200 a week -> $800.00', () => {
  assert.equal(weeklyRate({ injuryYear: 2026, averageWeeklyEarnings: 1200 }), 800.0);
});
test('Base-Acceptance-2: 2026 injury, $3,000 a week -> $1,764.11 (the maximum)', () => {
  assert.equal(weeklyRate({ injuryYear: 2026, averageWeeklyEarnings: 3000 }), 1764.11);
});
test('Base-Acceptance-3: 2027 injury, $300 a week -> $277.18 (the minimum)', () => {
  assert.equal(weeklyRate({ injuryYear: 2027, averageWeeklyEarnings: 300 }), 277.18);
});
