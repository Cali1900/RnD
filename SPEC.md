# SPEC: TD benefit

Source: map TD-100 (Step 0) and the /interview-me session (Step 1), confirmed by the room at Gate 1. All examples are made up.

## Problem and outcome
Adjusters work out the weekly TD rate and the weeks left by hand from wage and medical documents. v1 calculates the rate and the weeks payable from claim facts, and lets the AI read wages from documents, always showing the source page.

## Decisions
1. Rate = 2/3 of average weekly earnings, within the injury year's limits.
2. Sources disagree → flag it; the adjuster decides. The AI never picks a number.
3. Vague dates ("about 6 weeks") → marked unclear, never guessed.
4. Medical records go to a person in v1; the AI doesn't read them.
5. Round two-thirds to the nearest cent (claims lead, answered at Gate 2).
6. Weeks payable stop at the 104-week limit.

## Not in v1
PD, life pension, sending payments, paying advances, the five-year window.

## Behavior (examples)
| Case | Input | Expected |
|---|---|---|
| Rate | 2026 injury, $1,200 a week | $800.00 |
| Rate at max | 2026 injury, $3,000 a week | $1,764.11 |
| Rate at min | 2027 injury, $300 a week | $277.18 |
| Weeks | 100 weeks paid, 6 weeks off | 4 weeks payable |
| Weeks at limit | 104 weeks paid, 2 weeks off | 0 weeks payable |
| Weeks, new claim | 0 weeks paid, 6 weeks off | 6 weeks payable |
| Conflict | Pay stub $1,200 a week, wage statement $1,150 | Flag, both values and pages shown |
| Vague date | "Off work for about 6 weeks" | Marked unclear; adjuster asked |
| Unknown year | 2019 injury | Error, never a guess |

## Module map
- **TD benefit** (`src/td/benefit.js`): claim facts in → rate, weeks payable out. Deep module; tests plug in at its public functions.
- **Document reading** (new): documents in → facts with page numbers. Tests plug in at its output; evals check it.
- **API** (`src/api/`): GET /claims/<id>/benefit. Integration tests at the HTTP level.
- **Claim screen** (`public/claim.html`): end-to-end journeys.

## AI behavior and evals
Reads wages from pay stubs and wage statements; returns each value with its page. Eval set: made-up documents (clean, conflicting, vague dates, poor scan); the answer key is written by QA and the claims expert. Pass mark: 95% of values exact, 100% of conflicts flagged.

## Constraints
California workers' comp rules (public). Made-up data only outside production. Every value shown with its source.

## Acceptance criteria
1. The weekly rate matches every rate example above.
2. Weeks payable match every weeks example above.
3. Every conflict between wage sources is flagged, never resolved by the AI.
4. Vague dates are never turned into exact dates.
5. Medical records are routed to a person.

## Risk tier
Red: money and medical data. Approver who didn't write this spec: the claims lead.

## Open questions
None left. (Rounding was answered at Gate 2: nearest cent.)
