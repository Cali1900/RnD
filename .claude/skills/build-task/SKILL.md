---
name: build-task
description: Build one planned task in a fresh session: lock approved tests, stay in scope, prove it with evidence, review it two ways, and open a small PR for human review. Also runs epic close-out.
---

# Build Task

Step 3: interview-me, then plan-stories and plan-tests, then **build-task**. Input: one task (from a story file or its Jira Sub-task) and the story's approved tests file (`stories/STORY-NN-tests.md`). Build exactly that, in a fresh session.

## Find the task

Called as `/build-task <JIRA-KEY>`, or `/build-task next AFK sub-task in story <STORY-KEY>` from the scripts. Find it in Jira if connected. Otherwise use `jira-import.csv`: the row with that key, or for "next", the first row whose parent is the story, labelled AFK, with status To Do. Read the task's story file and tests file in `stories/`. When you open the PR, set the task's status to In review (in Jira, or in the CSV row).

## Rules

- Read only the task, the spec sections and scenarios it names, `PROTECTED.md` and the files in scope. Use a sub-agent for wider searches and keep only its summary. Follow `docs/standards.md` and use the words in `GLOSSARY.md`.
- **Search before you build.** Before writing anything new, search the code for an existing function, module or test that already does it. Never assume something isn't implemented; duplicated rules are a money risk.
- **No placeholders.** No `TODO`, stub, hard-coded return or fake implementation may be left in a PR. If you can't finish something, stop and say so.
- Change only the files in scope. Add no dependency the task doesn't name.
- Never write a test's expected answer into product code. Compute it from the rules.
- **Never edit, skip or weaken a file listed in `PROTECTED.md`.** If a locked test looks wrong, stop and explain why.
- Tests check behavior through the agreed seams, never internals. Expected values come from the approved examples or another independent source, never recomputed the way the code computes them.
- If the task is labelled HITL, check in with the user at each decision about look, feel or wording.

## Which tests you write

- **Acceptance:** Task 1 only, from the approved acceptance cases in the story's tests file. Locked. A case still marked `TBD` becomes a pending test that says it is waiting for the domain expert; never invent the value.
- **Unit:** while implementing, one at a time, through the module's public functions. Test behavior, not private helpers. Avoid heavy mocking. Not locked, but keep them meaningful: no tests that only repeat the code.
- **Integration:** when the task is an integration test sub-task, write the checks listed in the tests file, testing the real API against a test database. Use local simulators for outside services. Not locked; must stay green.
- **End-to-end journey:** when the task is a journey test sub-task (after the screen is built), write a browser test for each journey in the tests file, from QA's plain-words steps. Show it running to QA. Once QA approves, add it to `PROTECTED.md`.
- **Evals:** if the task changes an AI feature (prompt, model or extraction code), run the eval set in `evals/` against the locked answer key and report the score next to the pass mark. Never edit the answer key, and never copy answer-key content into a prompt.
- **Regression:** before the PR, run the whole suite, plus the evals if any prompt or model changed. If an old test fails, your change broke something: fix the code, never the test.

## Task 1: Lock the acceptance tests

Turn each approved acceptance case (IDs like `Story1-Acceptance-3`) into a test at its agreed seam, named with its ID. Before committing, check that every expected value in the tests appears, unchanged, in its approved case, and that no approved case is missing. If anything doesn't match, stop and say which case. Run them and confirm each fails for the right reason (missing behavior, not a broken setup). Commit them, add their paths to `PROTECTED.md` (plus the eval answer key, if the story has one), and open the PR. Stop.

## Fixing a bug

Start from an approved example: QA reproduced the bug with made-up data and the domain expert confirmed the right answer. Add it as a locked test, show that it fails, then fix the code until it passes. If there is no confirmed expected value, stop and ask for one.

## Other tasks: implement

1. Work in red-green-refactor, one small test at a time: write a failing test and see it fail (red), write the least code that makes it pass (green), then clean up names, duplication and structure while every test stays green (refactor). Repeat. Don't write a batch of tests up front, and never refactor while a test is failing.
2. Run type checks and the task's check after each step until it passes.
3. Same failure three times: stop, report what you tried, and suggest how the task or spec should change.
4. If the chat is more than about half full, write `progress.md` (done, next, open problems) and tell the user to continue in a fresh session from it. Do not rely on compacting.
5. Run the full test suite once at the end, then commit.

## Prove it

Show evidence, not claims: the commands you ran and their output, how many tests of each kind you added and ran, the eval score if evals ran, plus a screenshot for UI work if a browser tool is available. For red-tier work, run mutation testing on the core module if the repo has it set up, and report any mistakes the tests failed to catch.

## Review it two ways

Start two sub-agents with fresh contexts at the same time (a stronger model if available), each given the diff:

- **Standards:** also given the team's coding standards. Flags breaches of those standards, plus common code smells (unclear names, duplication, needless abstraction) as judgement calls. The team's documented standards win over the smells.
- **Spec:** also given the task and its scenarios. Flags anything asked for that is missing, anything built that wasn't asked for, and anything that looks implemented but wrong.

Both also flag security issues: secrets, data leaking between customers, injection, prompt injection in AI features. Report the two reviews separately; don't merge them.

For screen or end-to-end changes in yellow or red tier, also start a **fresh tester**: a sub-agent given only the story's scenarios and journeys and the running app, never the diff or this chat. It tries to break the feature like a user would and reports each problem as a Given / Then example for QA. Fix what they find, or say why not, and commit the fixes.

## Open the PR

One PR into the story branch, titled with the Jira key. Work on a branch named `<KEY>-short-name`. If the GitHub CLI (`gh`) works, open the PR with it. If not, commit on the branch and write the PR description to `prs/<KEY>.md` instead, and say so. The description: what changed and why, the test case IDs covered (so the matching Jira test sub-tasks can be closed), the evidence, both review results, the risk tier, and what a reviewer should read most closely. Say plainly that a person must read the code and try the feature before merging, and that red-tier work needs a senior reviewer. Never merge it yourself.

If you hit a trap specific to this repo, add one or two lines to `LESSONS.md`. Do not edit AGENTS.md.

## Close-out (the epic's last task)

When every story is released (Done in Jira):

1. Move lasting facts to their real homes: behavior is already in tests; data shapes and API contracts into schemas or types; a decision that would be costly to re-argue into a short note in `docs/decisions/`.
2. Delete `SPEC.md`, `research.md`, the `stories/` files and any `progress.md`. Jira keeps the history.
3. List `LESSONS.md` entries for the team's retro.
4. Open one PR to main with these changes.

## Running unattended

First run AFK tasks while someone watches, to tune prompts. Once they behave, they can run unattended in a sandbox (Docker or a cloud devbox), one worktree per story so independent stories run in parallel. HITL tasks always run with a person.

An unattended run remembers nothing from the last one. Start each run by reading the story file and the last few commits on the story branch to see which tasks are done, then pick the next unfinished AFK task in this order: critical bug fixes, developer tooling (tests, build, checks), the next end-to-end slice, polish, refactors. If none are left, print exactly `NO MORE AFK TASKS` on its own line and stop, so the loop script knows to end. If a task hits the three-strikes rule, print `STOPPED: <Jira key> needs a person` and stop.
