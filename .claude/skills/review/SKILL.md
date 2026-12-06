---
name: review
description: Gate 3, first pass. In a fresh chat, review one task's change against the team's standards and against its story and approved tests, write the findings into the PR, and never approve. Use after build-task opens a PR, before a person reviews.
---

# Review

Gate 3, first pass: build-task opens a PR, then **review** in a fresh chat, then a person reads the tests, reads the code and tries it. Input: one Jira task key, for example `/review TD-142`. Output: review findings written into the PR. You never approve, merge or fix.

Use a fresh chat, never the chat that built the change: a reviewer who watched the build trusts it too much.

## Find the change

1. Find the task: in Jira if connected, otherwise in `jira-import.csv` (and `jira/` files), as `AGENTS.md` describes.
2. Find its PR: `gh pr list --search <KEY>` if the GitHub CLI works. Otherwise the branch `<KEY>-...` and its description in `prs/<KEY>.md`.
3. Read the diff against the branch it will merge into. Read the story file, the story's tests file, `PROTECTED.md`, `AGENTS.md` and `docs/standards.md`. Nothing else unless a finding needs it.

## Three checks first

Report each as pass or fail, with the evidence:

1. **Locked tests unchanged:** no file listed in `PROTECTED.md` was edited, skipped or weakened.
2. **No answers in the code:** no expected value from a test or the answer key appears as a constant in product code, and no placeholder is left: no `TODO`, stub, hard-coded return or fake implementation.
3. **Tests run:** run the full suite and report the command and the counts.

## Two reviews

Start two sub-agents with fresh contexts at the same time, each given the diff:

- **Standards:** also given `AGENTS.md` and `docs/standards.md`. Flags breaches of them, plus code smells (unclear names, duplication, needless abstraction) as judgement calls. The team's written standards win over taste.
- **Spec:** also given the task, its story file and its tests file. Flags anything asked for that is missing, anything built that wasn't asked for, anything that looks implemented but wrong, and any approved case with no test.

Both also flag security issues: secrets, one customer's data reaching another, injection, prompt injection in AI features, and real personal or medical data in tests or samples.

## Write the findings

Keep the two reviews separate; don't merge them. For each finding: file and line, what's wrong, why it matters, and a suggested fix. Mark each **must fix** or **consider**. If a review finds nothing, say so in one line.

Write them into the PR: `gh pr comment <PR> --body-file <file>` if the GitHub CLI works, otherwise append a `## Review` section to `prs/<KEY>.md`.

End with: "This review is a first pass. A person must still read the tests and the code and try the change before merging. Problems become new sub-tasks in the same story."

## Never

- Never approve, merge, push fixes or edit the code under review.
- Never edit a file listed in `PROTECTED.md`.
- Never soften a must-fix finding because the tests pass.
