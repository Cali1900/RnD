// TD benefit module: claim facts in, rate (and later limits and weeks) out.
// Public functions are the seam the tests plug into.
const { limitsFor } = require('./rates');

const toCents = (x) => Math.round(x * 100) / 100;

// Weekly rate = two-thirds of average weekly earnings, kept within the injury year's limits.
// Rounded to the nearest cent (decided at Gate 2 by the claims lead).
function weeklyRate({ injuryYear, averageWeeklyEarnings }) {
  if (!(averageWeeklyEarnings >= 0)) throw new Error('averageWeeklyEarnings must be a number, 0 or more');
  const { min, max } = limitsFor(injuryYear);
  const twoThirds = toCents((averageWeeklyEarnings * 2) / 3);
  return Math.min(max, Math.max(min, twoThirds));
}

// Weeks of TD that can still be paid for a period off work, stopping at the 104-week limit.
function weeksPayable({ weeksPaid, weeksOff }) {
  const left = Math.max(0, 104 - weeksPaid);
  return Math.min(weeksOff, left);
}

module.exports = { weeklyRate, weeksPayable };
