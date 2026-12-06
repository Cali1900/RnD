// Weekly TD limits by injury year (public California figures, used here as sample data).
const LIMITS = {
  2026: { min: 264.61, max: 1764.11 },
  2027: { min: 277.18, max: 1847.93 },
};

function limitsFor(injuryYear) {
  const limits = LIMITS[injuryYear];
  if (!limits) throw new Error(`No TD limits for injury year ${injuryYear}`);
  return limits;
}

module.exports = { limitsFor };
