// Claim lookups for the API. Made-up claims live in data/claims.json.
const claims = require('../../data/claims.json');
const { weeklyRate } = require('../td/benefit');

function getBenefit(claimId) {
  const claim = claims.find((c) => c.id === claimId);
  if (!claim) return null;
  return {
    claimId: claim.id,
    claimant: claim.claimant,
    weeklyRate: weeklyRate(claim),
  };
}

module.exports = { getBenefit };
