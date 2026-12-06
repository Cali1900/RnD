# Story 2: Conflicting sources flagged · TD-130 · owner Lena

Goal: when two wage sources disagree, the claim shows both values with their pages and a flag for the adjuster. The AI never picks one. Needs only the foundation; test data is entered by hand.

Acceptance scenarios:
- Story2-Acceptance-1: Given $1,200 and $1,150 from two sources, then a flag with both values
- Story2-Acceptance-2: Given $1,200 from both sources, then no flag
- Story2-Acceptance-3: Given only one source, then no flag

Tasks:
- TD-131 [AFK, test] Lock the acceptance tests
- TD-132 [AFK] Flag when sources disagree
- TD-133 [HITL] Show the flag on the claim screen
