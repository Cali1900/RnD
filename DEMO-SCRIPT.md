# Demo script · workshop 1 (keep beside the laptop)

Four demos, about 20 minutes. Run everything in **Git Bash** (Windows) or Terminal (Mac), inside this folder. All data is made up.

## Before the session (10 minutes)

1. `git pull`
2. `./demo/reset.sh` and type `yes`. You're now on branch `TD-140-weeks-payable` at the starting point.
3. `npm test`. Expect **3 failing tests** (Story3-Acceptance-1..3). That's correct: TD-142 isn't built yet.
4. Open two terminal tabs in this folder: **A (live)** and **B (backup)**. In B, open `demo/backup/` so the backups are one click away.
5. Run `claude` once in tab A to check you're signed in, then `/exit`.

## Demo 0 · map, session 1 (after slide 6, 3 minutes)

Tab A: `claude`, then type:

```
/map-it "Let the AI work out the claimant's disability benefits from their documents"
```

- Say yes to its recommended destination.
- Show the two new cards: `jira/TD-100.md` (the map) and `jira/TD-101.md` (the first question).
- Say: "No Jira here, so the cards are files. In real life these are Jira cards."
- Say: "Sessions 2 to 5 happen over days. The slide showed them."
- `/exit`

If it stalls: open `demo/backup/demo0-map-session1.md`.

## Demo 1 · interview (after slide 7, 7 minutes)

Tab A:

```
./demo/use-finished-map.sh
claude
/interview-me TD-100
```

- Watch for: it reads the map and the code, says "4 decisions settled, 3 left", and asks only those 3.
- Answer one round with yes to each recommendation.
- Stop at the decision list. Don't say "yes, all confirmed" (that writes SPEC.md, which the repo already has).
- `/exit`

If it stalls: `demo/backup/demo1-interview.md`, or slide 7's sample.

## Demo 2 · planning files (after slide 12, 3 minutes, nothing live)

In Git Bash, not in Claude, one at a time:

```
cat SPEC.md
cat stories/STORY-03.md
cat stories/STORY-03-tests.md
cat jira-import.csv
```

With VS Code installed, `code .` opens the folder instead, easier to scroll.

- Point at: a thin foundation, each story needs only the foundation (`stories/DEPENDENCIES.md`), every sub-task labelled AFK or HITL, acceptance cases with whole-word IDs, and the Jira rows with keys TD-140 to TD-146.

## Demo 3 · build and review (after slide 16, 7 minutes)

Tab A:

```
./once.sh TD-140
```

- It picks TD-142, the next AFK sub-task. Approve its steps as it asks.
- Watch for: the 3 locked tests fail first, then pass; no answers written into the code; the PR description in `prs/TD-142.md`; TD-142 set to In review in `jira-import.csv`.
- `/exit`, then in a **new** chat: `claude`, then `/review TD-142`.
- Watch for: three checks, then Standards and Spec findings, kept separate. It never approves.

If the build stalls: in tab B, `git checkout backup/TD-142-weeks-math`, `npm test`, then `/review TD-142` there. Or show `demo/backup/demo3-build.md` and `demo3-review.md`.

## After the session

`./demo/reset.sh` puts everything back for the next run.
