---
name: plan-tests
description: Turn an agreed SPEC.md and approved story files into test cases of every kind, each labelled AFK or HITL, check coverage, run Gate 2 with the people, then create every Jira issue (epic, stories, build and test sub-tasks). Use after plan-stories.
---

# Plan Tests

Step 2, part two: interview-me, then plan-stories, then **plan-tests**, then build-task. Input: `SPEC.md` and the files in `stories/`. Output: one `stories/STORY-NN-tests.md` per story (and `stories/FOUNDATION-tests.md`), plus, after Gate 2, every Jira issue for the feature. Write no test code here: build-task does that.

QA usually runs this skill, with the domain expert nearby to answer questions.

## Rules

- **Draft cases; never decide a right answer.** Write an expected value only when it is stated in SPEC.md, in the story's examples, or in a public rule SPEC.md cites, and give the source in brackets. Otherwise write `TBD (domain expert)`.
- Made-up data only. Never real people, claims or medical records.
- Test behavior at the seams in the module map, never internals.
- Give every case an ID in whole words: where, kind, number. `Story1-Acceptance-3` is story 1, acceptance case 3. Kinds: Acceptance, Integration, Journey, Eval, Exploratory. The foundation uses `Base`, for example `Base-Integration-1`.
- Label every case by who has to do the work for it:
  - **AFK:** an agent can write and run it alone once its inputs are approved.
  - **HITL:** a person must write, decide or approve it.

## Step 1: Read

Read SPEC.md (decisions, module map, examples, evals, journeys, risk tier) and every story file. List what must be covered: each decision, each limit, each error state, each journey, each AI behavior.

## Step 2: Draft cases per story, by kind

For each story, draft only the kinds that apply:

1. **Acceptance (functional)**, AFK to lock once values are confirmed; HITL while any value is TBD. Given / When / Then at the module's front door. Cover every limit: exactly on it, just under, just over. Add errors and missing or empty input. Keep the story's approved examples first.
2. **Integration**, AFK. What the API and the database must return or store for this story, at the contracts in the module map. Only that pieces work together: a business rule or a limit is always an acceptance case. Becomes its own test sub-task, run with build-task after the API or data task.
3. **End-to-end journeys**, HITL. Each user journey in plain steps a person could follow on screen, with what they must see. The AI writes the browser test; QA watches it run and approves it.
4. **Evals** (only if the story calls a model). One HITL case per kind of made-up document (clean, conflicting, vague dates, poor scan, the domain's own tricky cases) with how many to create; people write the answer key. One AFK case for the eval runner and the pass mark from SPEC.md.
5. **Exploratory**, HITL. Three to six things QA should try by hand at Gate 3 that are hard to automate.

Start each acceptance list with the story's own examples, unchanged. Every acceptance case reads "Given …, then <expected result>" or "then TBD (domain expert)". Never turn a question into a case: list open questions separately for the domain expert.

Do not draft unit tests: build-task writes them while building. Do not draft regression tests: regression is every test above, run again automatically. Say in one line which existing suites this story must rerun.

Size depends on the risk tier from plan-stories: green needs acceptance only; yellow adds integration and one or two journeys; red adds evals, every limit and exploratory.

## Step 3: Coverage check

Write a table: each SPEC.md decision and acceptance criterion, and the case IDs that cover it. Anything not covered gets a case, or is listed as a gap with a reason. Then list every `TBD`.

## Step 4: Consistency check (report only)

Before showing anything, check the plan as a whole, in a sub-agent with a fresh context given `SPEC.md` and every file in `stories/`. It changes no file; it reports. Check:

1. Every SPEC.md decision, limit, error state and acceptance criterion is covered by a story scenario and a case.
2. Every story scenario has a case, and every case has exactly one expected result.
3. No story needs another story (only the foundation), and the foundation holds only what two or more stories need.
4. Every task builds something; a decision is never a task.
5. Every limit has cases exactly on it, just under and just over.
6. No integration case holds a business rule or a limit.
7. Every case tests at a seam named in the module map.
8. Nothing contradicts SPEC.md, and nothing was added that SPEC.md doesn't ask for.

Show the report as a short list: conflicts, gaps, ambiguities, each with a suggested fix. Fix only what the people agree to.

## Step 5: Approval (Gate 2), one story at a time

Show, per story: the cases by kind with their labels, the counts, the coverage table, the consistency report and the TBD list. **Wait.** The domain expert fills in or confirms every expected value. QA confirms the edge cases, journeys, eval cases and exploratory list. The story gets a human owner. Any `TBD` blocks approval for that story only: approve each story on its own, so one open question never holds up the others. Collect the TBDs for the domain expert in one list, ordered by story priority, for their next office-hours slot.

## Step 6: Push to Jira, as each story is approved

Create a story's Jira issues as soon as that story is approved; don't wait for the others. With the first approval, also create the shared issues. From the story files, as `/plan-stories` wrote them down: the coding Epic (linked "relates to" the map's epic if there was a map), the Foundation task that "blocks" each story, each Story with its owner, its build Sub-tasks labelled `AFK` or `HITL`, and the Close-out task. Never create a story without an owner.

Then the tests. By now every value is confirmed, so acceptance cases need no sub-task of their own: list their IDs on the story's Task 1, "Lock the acceptance tests", and add the label `test` to it. Then add under each Story one Sub-task per other kind that has cases:

| Sub-task | Label | Assign to |
|---|---|---|
| Tests: integration (n) | `test`, `AFK` | Story owner |
| Tests: end-to-end journeys (n) | `test`, `HITL` | QA |
| Tests: eval answer key (n documents) | `test`, `HITL` | QA |
| Tests: eval runner and pass mark | `test`, `AFK` | Story owner |
| Tests: exploratory at Gate 3 (n) | `test`, `HITL` | QA |

Put the cases with their IDs in each description. Build sub-tasks write the code and its unit tests; test sub-tasks are run with `/build-task` like any other task (AFK), or with QA (HITL). Unit tests and regression get no Jira tasks. Use the Atlassian connector if connected; otherwise add rows to `jira-import.csv` and say so.

## Step 7: Stop

Report the totals: stories, build tasks, test cases by kind, AFK versus HITL, Jira test sub-tasks, and any TBDs left. Tell the user to build the foundation first with `/build-task`; Task 1 of each story locks the approved acceptance cases from its tests file.
