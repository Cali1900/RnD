# Foundation tests · TD-121 (approved at Gate 2)

## Acceptance (locked by TD-122)
- [AFK] Base-Acceptance-1: Given a 2026 injury and $1,200 a week, then $800.00 [SPEC.md example]
- [AFK] Base-Acceptance-2: Given a 2026 injury and $3,000 a week, then $1,764.11 [SPEC.md example]
- [AFK] Base-Acceptance-3: Given a 2027 injury and $300 a week, then $277.18 [SPEC.md example]

## Integration
- [AFK] Base-Integration-1: GET /claims/C-1001/benefit returns weeklyRate 800

## Unit and regression
No Jira tasks. build-task writes unit tests while building; the full suite reruns on every PR.

TBD left: none.
