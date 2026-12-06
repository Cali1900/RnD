# Story 3 tests · TD-140 (approved at Gate 2)

Risk tier: red (inherited from SPEC.md). Expected values: claims expert. Edge cases and journeys: QA.

## Acceptance (locked by TD-141)
- [AFK] Story3-Acceptance-1: Given 100 weeks paid and 6 weeks off, then 4 weeks payable [SPEC.md example]
- [AFK] Story3-Acceptance-2: Given 104 weeks paid and 2 weeks off, then 0 weeks payable [claims expert, Gate 2]
- [AFK] Story3-Acceptance-3: Given 0 weeks paid and 6 weeks off, then 6 weeks payable [SPEC.md example]

## End-to-end journeys (TD-145, QA)
- [HITL] Story3-Journey-1: The adjuster opens a claim at week 102 and sees "2 weeks left"

## Exploratory at Gate 3 (TD-146, QA)
- [HITL] Story3-Exploratory-1: A period that starts before week 104 and ends after it

## Unit and regression
No Jira tasks. build-task writes unit tests while building; the full suite reruns on every PR.

## Coverage
| SPEC.md | Cases |
|---|---|
| Decision 6 (104-week limit) | Story3-Acceptance-1, -2, Story3-Exploratory-1 |
| Acceptance criterion 2 | Story3-Acceptance-1, -2, -3 |

TBD left: none.
