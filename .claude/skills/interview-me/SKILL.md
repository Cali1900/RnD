---
name: interview-me
description: Interview the team in rounds to turn a rough feature idea into agreed decisions and a short SPEC.md with a module map. Use when the user says interview me or wants to spec a feature before coding.
---

# Interview Me

Step 1: (map-it, if the idea was too big), then **interview-me**, then plan-stories and plan-tests, then build-task. Input: a feature (one line, a brief, or a meeting transcript), or a finished map key from map-it, for example `/interview-me TD-100`. Output: a short `SPEC.md` the people in the session have agreed to. Never write plans or product code here.

**Starting from a map:** read the map issue and its closed tickets (in Jira if connected, otherwise `jira/<KEY>.md` as `AGENTS.md` describes). Say in one line how many decisions are settled and how many items are left. Treat every recorded decision as settled: never re-ask it. Start the interview from **Left for the interview**, and keep everything under **Out of scope** out. If the map still has an open ticket, stop and say to finish it with `/map-it <KEY>` first.

The interview method in Step 2 is adapted from Matt Pocock's `grilling` skill (MIT license, see the end of this file).

## Step 0: Who is in the room

Ask once who is answering. Alignment needs the person who knows the domain (product owner, domain expert or QA), not only a developer. If a business question comes up that nobody present can answer, record it as an open question instead of guessing.

## Step 1: Research

For a new feature in an existing product:

1. Read `GLOSSARY.md` and the decision notes in `docs/decisions/` if they exist. Use the glossary's words, and don't reopen settled decisions without saying so.
2. Write neutral research questions about the code this idea touches: modules, patterns, data models, tests. Do not mention the feature, so the research stays objective.
3. Give only those questions to a sub-agent with a fresh context. It answers with facts and file paths, no opinions.
4. Save the answers as `research.md` and use them to ground your questions.

For a brand-new project with no code: read the brief, any transcripts, sample documents and the glossary you were given, and look up public facts yourself (rules, rates, standards) instead of asking.

## Step 2: Interview

Model the idea as a **design tree**: each decision branches into the decisions that depend on it. The **frontier** is every decision whose prerequisites are settled.

Ask the whole frontier in one round, then wait. Format:

```
❓ **Q1** - **<title>**: <question, with options if useful>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommendation. After each round, recompute the frontier. A question that depends on another open question waits for a later round.

Facts are your job: look them up rather than asking. Decisions are the people's: never answer them yourself.

If a question can't be settled by talking (how something should look or feel), suggest two or three throwaway prototypes in a separate session, then resume.

Before the frontier can be empty, cover whichever apply:

1. Users and the job they are doing
2. In scope for v1, and explicit non-goals
3. Flows, edge cases and error states, with exact expected results and real numbers
4. Data, retention, and how each customer's data stays separate
5. AI features: model, prompt inputs, good versus bad output, failure handling, eval cases
6. Industry regulations and audit needs
7. Performance, accessibility, devices, cost per request
8. **Module map:** modules that change; any new deep module (small interface, much logic inside) and its interface; where tests plug in (the seams), agreed with the people present
9. Risk tier: red (auth, billing, customer data, compliance), yellow (core features, exact calculations), green (UI, internal tools)
10. **Testing:** the key examples with real numbers, including an example at every limit (minimum, maximum, exactly on a cap, just over it); which user journeys need an end-to-end test; for AI features, the eval cases and the pass mark. QA leads these questions and the domain expert gives the expected values. The risk tier sets how much testing is required.

**Keep the session to about 45 minutes.** If time runs out with questions left, write them, each with your recommended answer and who should answer it, to `open-questions.md`, and stop. People answer in writing; the next session (`/interview-me` again) reads their answers and continues. Nothing is decided until people answer.

When the frontier is empty, list the decisions in a few lines and ask the people present to confirm. **This confirmation is the gate. Do not continue until they confirm.**

## Step 3: Write SPEC.md

SPEC.md is the destination document for the agents. Nobody is required to read it: the people in the session already agreed to every decision. Keep it under about 150 lines. If there is no file system, put it in the reply.

- **Problem and outcome:** two or three sentences.
- **Decisions:** one line each.
- **Non-goals**
- **Behavior:** flows, edge cases and errors as concrete input and output examples.
- **Module map:** modules, new interfaces, where tests plug in, existing patterns to follow. No file paths or code: they go stale quickly.
- **AI behavior and evals**, if any feature calls a model: the kinds of eval cases (clean, conflicting, vague, poor quality), what is scored, and the pass mark the team agreed (for example: 95% of facts correct, every vague input flagged, nothing invented).
- **User journeys** that need an end-to-end test, in plain words.
- **Constraints:** regulations and non-functional needs.
- **Acceptance criteria:** numbered, checkable, with real numbers, including the limit cases. Never invent an expected value: if nobody gave one, list it under open questions.
- **Risk tier** and why. For red tier, name an approver who did not write the spec.
- **Open questions**

Record only what was decided. Do not add features.

## Step 4: Stop

List the files you wrote. Tell the user that anyone who missed the session may read SPEC.md and comment (optional), that red-tier work needs its named approver to sign off, and then to run `/plan-stories` in a fresh session.

---

## License

Step 2 is adapted from the `grilling` skill in https://github.com/mattpocock/skills.

MIT License

Copyright (c) 2026 Matt Pocock

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
