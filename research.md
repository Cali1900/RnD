# research.md (facts about the code, no opinions)

- `src/td/benefit.js` exports `weeklyRate({ injuryYear, averageWeeklyEarnings })`. Two-thirds, rounded to cents, clamped by `limitsFor`.
- `src/td/rates.js` holds limits for injury years 2026 and 2027 only; other years throw.
- `src/api/server.js` serves GET /claims/<id>/benefit and `public/claim.html`; claims come from `data/claims.json`.
- Tests use Node's built-in runner (`node --test`), no dependencies. Locked tests are listed in `PROTECTED.md`.
- There is no document-reading code yet.
