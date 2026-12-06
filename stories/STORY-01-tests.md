# Story 1 tests · TD-125 (approved at Gate 2)

## Acceptance (locked by the story's first task)
- [AFK] Story1-Acceptance-1: Given the sample pay stub, then $1,200.00 a week, page 1
- [AFK] Story1-Acceptance-2: Given the sample wage statement, then $1,150.00 a week, page 1
- [AFK] Story1-Acceptance-3: Given a document with no wages, then "no wages found", never a guess

## Unit and regression
No Jira tasks. build-task writes unit tests while building; the full suite reruns on every PR.

TBD left: none.

## Evals (TD-128, QA and the claims expert)
- [HITL] Story1-Eval-1: 8 made-up documents (2 clean, 2 conflicting, 2 vague dates, 2 poor scans); answer key written by people
- [AFK] Story1-Eval-2: eval runner reports the score against the pass mark (95% exact)
