---
name: map-it
description: Step 0 (optional). Map a big or foggy idea as a Jira map issue plus decision tickets that block each other, one ticket per session, until no ticket is open; then hand the map to interview-me. Use for work too big for one interview.
---

# Map It

Step 0, optional: **map-it**, then interview-me, plan-stories and plan-tests, build-task. Use it when an idea is too big or foggy for one interview. A small, clear feature skips this step and goes straight to `/interview-me "one sentence"`.

Input: one sentence (session 1), or a map key (every later session). Output: a **map issue** and **decision tickets** in Jira. No code, no SPEC.md, no plans. Map-it decides the big questions; detail questions are left for the interview.

The method is adapted from Matt Pocock's `wayfinder` skill (MIT license, see the end of this file).

## Where the map lives

- **Jira connected:** use the Atlassian connector. The map is an **Epic** labelled `map` (the decision epic); each decision is a child task labelled `decision`, with native "blocks" links between tickets. The coding epic comes later, from plan-stories, and links back to this one.
- **No Jira:** write one file per issue in `jira/<KEY>.md`, following the fake-Jira rules in `AGENTS.md`, and say so: "No Jira connected, so the cards are files in `jira/`."

Never keep the map only in the chat. The next session starts fresh and reads only the map.

## Two ways to call it

- `/map-it "<one sentence>"`: **session 1, chart the map.**
- `/map-it <MAP-KEY>` or `/map-it <MAP-KEY> <TICKET-KEY>`: **every later session, work one ticket.** Without a ticket key, take the first open ticket that nothing blocks.

## Session 1: chart the map

1. Ask who is in the room. Map-it needs the person who owns the idea (product owner or tech lead).
2. Ask **one** question to name the **destination**: usually "a spec for <one piece> that one interview can handle". Recommend an answer; word it so "yes" accepts it. Ask nothing else in session 1: details (approvals, screens, numbers) go under **Left for the interview** or become tickets later.
3. Create the **map issue** with these sections:
   - **Destination**
   - **Decisions** (empty for now)
   - **Open tickets** and **Blocked**
   - **Left for the interview**: detail questions to hand on, not tickets
   - **Out of scope**
4. Create only the tickets you can name now, usually one: the question every other question depends on (for example "Which part first?"). Don't invent tickets for questions nobody can see yet.
5. Show the map, list the keys you created, and stop. Tell the user: next session, in a new chat, `/map-it <MAP-KEY>`.

## Ticket kinds

| Kind | Who answers | Label |
|---|---|---|
| Research: facts from public rules, the code or the docs | The AI, alone | AFK |
| Task: something a person must do or get (sample data, access) | A person | HITL |
| Interview: a decision only people can make | The people named on the ticket | HITL |
| Prototype: a question about look or feel | People, after 2 or 3 throwaway versions | HITL |

A ticket is only for a decision that needs research, a person, or time. If the people in the room can answer it in two minutes, it isn't a ticket: write it under **Left for the interview**.

Each ticket says: the question, why it matters, what it blocks, who answers it, and its label.

## Later sessions: work one ticket

1. Read the map issue and the ticket. Read nothing else unless the ticket needs it.
2. Work the ticket by its kind:
   - Research: look it up and give sources. Don't decide anything.
   - Interview: ask the question with a recommended answer and wait. Never answer it yourself.
   - Task or prototype: check the person has done it, and record where the result is.
3. Write the answer into the ticket and close it. Copy the one-line answer into the map's **Decisions**.
4. Update the map:
   - Create new tickets only for questions this answer revealed, with "blocks" links.
   - Move detail questions you noticed to **Left for the interview**.
   - Move anything ruled out to **Out of scope**.
5. Stop after one ticket. Tell the user what changed, and the command for the next session.

## Done

The map is done when no ticket is open or blocked. Say: "The map is finished. Next, Step 1 in a new chat: `/interview-me <MAP-KEY>`." Interview-me reads the map, never re-asks a settled decision, and starts from **Left for the interview**.

## Never

- Never write code, SPEC.md, stories or plans.
- Never answer a people question yourself, and never fill in a number a person must confirm.
- Never work more than one ticket per session.
- Use made-up data only in examples and samples.

---

## License

This skill is adapted from the `wayfinder` skill in https://github.com/mattpocock/skills.

MIT License

Copyright (c) 2026 Matt Pocock

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
