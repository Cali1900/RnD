# Story 4: Medical records routed to a person · TD-135 · owner Sam

Goal: documents that are medical records go to a person's queue; the AI doesn't read them in v1. Needs only the foundation.

Acceptance scenarios:
- Story4-Acceptance-1: Given a work status report, then it goes to the medical queue unread
- Story4-Acceptance-2: Given a pay stub, then it doesn't go to the medical queue
- Story4-Acceptance-3: Given a document the AI can't classify, then it goes to the medical queue

Tasks:
- TD-136 [AFK, test] Lock the acceptance tests
- TD-137 [AFK] Route medical documents to the queue
- TD-138 [HITL] Show the queue on the claim screen
