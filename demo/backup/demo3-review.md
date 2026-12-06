# Backup for demo 3 · /review TD-142 (fresh chat)

Three checks
  ✓ Locked tests unchanged (PROTECTED.md)
  ✓ No expected answers in product code
  ✓ npm test: 14 tests, 14 pass

Standards review
  consider · src/td/benefit.js: 104 appears as a bare number. Name it (MAX_TD_WEEKS) so the rule is searchable.

Spec review
  must fix · weeksPayable accepts negative weeksOff and returns a negative number. The story says weeks off; add a check and a unit test.
  consider · Story3-Exploratory-1 (a period crossing week 104) is QA's at Gate 3; no code change needed now.

This review is a first pass. A person must still read the tests and the code and try the change before merging.
