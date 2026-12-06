# Foundation (the shared base) · TD-121

Goal: the thinnest working slice every story builds on: a claim with hand-entered wages and weeks paid, and its weekly rate on the claim screen.

Acceptance scenarios (approved):
- Base-Acceptance-1: Given a 2026 injury and $1,200 a week, then the weekly rate is $800.00
- Base-Acceptance-2: Given a 2026 injury and $3,000 a week, then $1,764.11 (the maximum)
- Base-Acceptance-3: Given a 2027 injury and $300 a week, then $277.18 (the minimum)

Tasks:
- TD-122 [AFK, test] Lock the acceptance tests · Done
- TD-123 [AFK] Rate math in the TD benefit module · Done
- TD-124 [HITL] Claim screen shows the rate · Done
