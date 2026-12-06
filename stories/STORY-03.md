# Story 3: Weeks payable and the 104-week limit · TD-140 · owner Priya

Goal: for a period off work, show how many TD weeks can still be paid, stopping at the 104-week limit. Needs only the foundation: weeks paid and weeks off are entered by hand.

Acceptance scenarios (approved at Gate 2):
- Story3-Acceptance-1: Given 100 weeks paid and 6 weeks off, then 4 weeks payable
- Story3-Acceptance-2: Given 104 weeks paid and 2 weeks off, then 0 weeks payable
- Story3-Acceptance-3: Given 0 weeks paid and 6 weeks off, then 6 weeks payable

Seam: `weeksPayable({ weeksPaid, weeksOff })` in `src/td/benefit.js`.
Branch: `TD-140-weeks-payable`.

Tasks (in order):
- TD-141 [AFK, test] Lock the acceptance tests
- TD-142 [AFK] Weeks math in the TD benefit module
- TD-143 [AFK] API returns weeks payable
- TD-144 [HITL] Show the limit on the claim screen
- TD-145 [HITL, test] End-to-end journeys (1) · QA
- TD-146 [HITL, test] Exploratory at Gate 3 (1) · QA
