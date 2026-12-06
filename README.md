# TD demo kit · AI development workshop

A small, made-up California TD (temporary disability) benefit app, used to show the five steps and three gates live. **All data is made up.**

## What's here

| Path | What it is |
|---|---|
| `.claude/skills/` | map-it, interview-me, plan-stories, plan-tests, build-task, review |
| `once.sh`, `afk.sh`, `merge-check` | run one AFK sub-task, run them in a loop, check a story before merge |
| `SPEC.md`, `research.md`, `stories/` | the planning files (deleted at close-out in real work) |
| `jira-import.csv`, `jira/`, `prs/` | fake Jira and fake PRs, because this repo has no Jira or GitHub CLI connected |
| `src/`, `tests/`, `public/`, `data/` | the app and its tests |
| `demo/` | reset, the finished map, and backups for each demo |
| `DEMO-SCRIPT.md` | what to type during the workshop |
| `workshop/` | the workshop deck (`deck.html`, open in a browser), the demo cheat sheet, and the developer manual |

## Setup

Needs Claude Code, Git (on Windows, run the scripts in Git Bash) and Node 20 or later.

```
git clone https://github.com/Cali1900/RnD.git
cd RnD
./demo/reset.sh
npm test
```

`npm test` should show 3 failing tests on the starting branch: Story 3's locked tests, waiting for TD-142 to be built. Then follow `DEMO-SCRIPT.md`.
