# Backup for demo 3 · ./once.sh TD-140 (builds TD-142)

If the live run stalls: git checkout backup/TD-142-weeks-math && npm test

$ ./once.sh TD-140
  next AFK sub-task in TD-140: TD-142 "Weeks math in the TD benefit module"
  branch TD-142-weeks-math from TD-140-weeks-payable
  locked tests first: 3 failing (weeksPayable is not a function) ✓ right reason
  unit test 1: 100 paid, 6 off → 4 · write code · pass
  unit test 2: never negative after the limit · pass
  ✓ Story3-Acceptance-1  100 paid, 6 off → 4 payable
  ✓ Story3-Acceptance-2  104 paid, 2 off → 0 payable
  ✓ Story3-Acceptance-3    0 paid, 6 off → 6 payable
  full suite: 14 of 14 pass · attempt 1 of 3
  no expected answers written into the code ✓
  PR TD-142 written to prs/TD-142.md · TD-142 → In review · waiting for Priya
