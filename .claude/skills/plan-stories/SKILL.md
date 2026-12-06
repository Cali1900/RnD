---
name: plan-stories
description: Split an agreed SPEC.md into a thin foundation and independent vertical stories with acceptance scenarios and labelled tasks, then push them to Jira. Use after interview-me.
---

# Plan Stories

Step 2, part one: interview-me, then **plan-stories**, then plan-tests, then build-task. Input: `SPEC.md` (and `research.md` if present). Output: story files and Jira issues. Write no code or tests here.

**Independent** means a story can be built, tested, merged and released in any order, without code from any other story. Tasks inside one story may depend on each other.

## Step 1: Foundation

Find what two or more stories need (shared data model, a new module's interface, the screen they all live on). Put only that in `stories/FOUNDATION.md`.

The foundation must end with something that runs end to end: the thinnest path from input to visible result (a walking skeleton). Never a bare layer such as "schema only" or "service only". Keep every story's main behavior out of it. Give it its own examples and tasks, like a story; Task 1 is "Lock the acceptance tests".

If a small cleanup of existing code would make every story easier, make it the first item of the foundation: make the change easy, then make the easy change.

## Step 2: Stories

Split the rest by user-visible behavior: one path through a workflow, one business rule, or one data variation. Never by technical layer ("backend story", "frontend story").

For each story write `stories/STORY-NN.md`:

- **Goal:** one sentence a non-developer understands.
- **Owner:** the developer accountable for the story. Every story has a human owner who starts the work, reviews every PR and merges. AI never owns a story.
- **Spec sections** it delivers, and **risk tier**.
- **Acceptance scenarios:** 3 to 8 lines of Given / When / Then with real values, at the seams agreed in SPEC.md. These are what people approve and what become locked tests. Keep them few: they check behavior people care about, not every detail. Include QA's edge cases at the limits. Never fill in an expected value yourself: write `TBD` and ask the domain expert.
- **User journeys** (only if the story has a screen): one to three, in plain words, written with QA. They become end-to-end tests in a journey test sub-task, after the screen is built.
- **Evals** (only if the story calls a model): note that the story needs them. `/plan-tests` drafts the eval cases and adds the answer-key work as test sub-tasks.
- **Tests:** build tasks write the code and its unit tests. Integration, end-to-end journey and eval tests become test sub-tasks from `/plan-tests`.
- **Tasks:** at most 5. Task 1 is always "Lock the acceptance tests". Each task lists goal, files in scope, the exact check command, short steps and traps, and a label: **AFK** (an agent can run it unattended) or **HITL** (a person must be involved, for example visual design or wording).

More than 5 tasks means split the story.

**Every task builds something:** the logic behind the behavior, the API, or the screen. Each story needs a task for its logic, not only screens. Never turn a decision, a question or a confirmation into a task: open decisions go back to the spec's open questions, and confirming expected values happens at Gate 2.

**Data from another story:** if a story uses data another story produces (for example, extracted wages), it must work with that data entered by hand through the foundation, and the story file says so. Otherwise it is not independent.

## Testing depth by risk tier

| Tier | Tests required |
|---|---|
| Green | Acceptance scenarios and unit tests. The developer tries the feature. |
| Yellow | Plus integration tests for API and data tasks, one or two end-to-end journeys, and QA tries the feature. |
| Red | Plus evals with a pass mark for any AI feature, a scenario at every limit, mutation testing on the core module, a senior reviewer for the test code, and a named approver who signs off the scenarios. |

Who decides what: the domain expert gives the expected values; QA adds edge cases, writes the journeys and the eval answer key; the AI writes the test code and never decides a right answer.

**The one exception to vertical slices:** a wide mechanical change (renaming or retyping something used everywhere) can't land as one slice. Plan it in three steps instead: add the new form beside the old, move callers over in batches, then remove the old form.

## Step 3: Independence check

Write `stories/DEPENDENCIES.md`:

- A table: each story, what it needs. Only "Foundation" is allowed.
- If a story needs another story, fix it: move the shared part into the foundation if it is small and shared, otherwise merge the two stories. Repeat until no story depends on another.
- A shared-files list: files two or more stories touch. Allowed, but flag them; those stories should merge one at a time.

Agents drift toward layer-by-layer plans. Before showing the result, check every story is a vertical slice.

## Step 4: Approval gate

Show the foundation, each story's goal and scenarios, the task labels and the dependency table. Ask the user to approve or change them. **Wait.** The domain expert must confirm every expected value; QA must confirm the edge cases, the journeys and the eval cases. Any `TBD` blocks approval.

## Step 5: Push to Jira

After approval, and only then:

- Feature → Epic (the coding epic). If the work came from a map, link this Epic to the map's epic with "relates to". Foundation → Task that "blocks" each story. Story → Story with its scenarios, assigned to its owner. Do not push a story without an owner; ask for one. Task → Sub-task with label `AFK` or `HITL`.
- Add a last Task, "Close-out", under the Epic.
- No story-to-story links.
- Use the Atlassian connector if connected. Otherwise write `jira-import.csv` and say so.
- Branch names: `<JIRA-KEY>-short-name` per story; foundation and close-out get their own.

## Step 6: Stop

List what you wrote and created. Tell the user to run `/plan-tests` next, so every story gets its test cases before Gate 2 is complete. Then build the foundation first with `/build-task`, and the stories in any order, one task per fresh session.
