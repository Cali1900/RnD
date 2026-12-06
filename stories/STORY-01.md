# Story 1: Wages read from documents · TD-125 · owner Marco

Goal: the AI reads average weekly earnings from a pay stub or wage statement and shows the page it came from. Needs only the foundation; the adjuster can still type wages by hand.

Acceptance scenarios:
- Story1-Acceptance-1: Given the sample pay stub, then $1,200.00 a week, page 1
- Story1-Acceptance-2: Given the sample wage statement, then $1,150.00 a week, page 1
- Story1-Acceptance-3: Given a document with no wages, then "no wages found", never a guess

Tasks:
- TD-126 [AFK, test] Lock the acceptance tests
- TD-127 [AFK] Document reading returns wages with the page
- TD-128 [HITL, test] Eval answer key (8 documents) · QA
