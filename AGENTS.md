# AGENTS.md

Short rules every AI reads. Keep this file short: every line is loaded into every chat.

## This repo

- Workshop demo: the California TD (temporary disability) benefit. **All data is made up.** Never add real claimant, medical or company data.
- Node 20+, no dependencies. Run every test with `npm test`. Start the app with `npm start`.
- Code in `src/`, tests in `tests/acceptance` (locked), `tests/unit`, `tests/integration`.
- Use the words in `GLOSSARY.md`.
- Follow `docs/standards.md`. Locked tests are enforced by a hook (`.claude/settings.json`): editing them is blocked.

## Rules

- Never edit, skip or weaken a file listed in `PROTECTED.md`. If a locked test looks wrong, stop and say why.
- Never write a test's expected answer into product code.
- The AI never answers a business question. Write `TBD (claims expert)` and ask.
- One task per chat. One small PR per task, titled with its Jira key. Never merge.

## Fake Jira (this repo has no Jira connected)

- Planned work lives in `jira-import.csv` (columns: Key, Type, Summary, Parent, Labels, Assignee, Status). Status is To Do, In progress, In review or Done.
- Maps and decision tickets from `/map-it` are files: `jira/<KEY>.md`, one per issue. Map keys start at TD-100; use the next free number below TD-120.
- No GitHub CLI? Write the PR description to `prs/<KEY>.md` and commit on the task's branch.
- Story branches are named `<STORY-KEY>-short-name`, for example `TD-140-weeks-payable`.
