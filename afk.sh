#!/usr/bin/env bash
# Run a story's AFK sub-tasks in a loop, each in a fresh chat, nobody watching.
# Usage: ./afk.sh TD-140 [max-runs]
#
# Walls (read before running unattended):
#   - AFK sub-tasks only. HITL work, gates and merges never run here.
#   - Run on a separate machine with made-up data only and no production secrets.
#   - Each run is capped (AFK_MINUTES, default 30) and the loop is capped (max-runs, default 5).
#   - Edits are auto-accepted; only the commands listed in ALLOWED can run without a person.
#   - Review cap: it stops when MAX_REVIEW PRs (default 3) already wait for review, so the
#     night never produces more than the owners can review in the morning.
#   - Locked tests are protected by a hook in .claude/settings.json, even unattended.
set -uo pipefail
STORY="${1:?Usage: ./afk.sh <STORY-KEY> [max-runs]   for example: ./afk.sh TD-140}"
MAX="${2:-5}"
MINUTES="${AFK_MINUTES:-30}"
MAX_REVIEW="${MAX_REVIEW:-3}"
ALLOWED=("Bash(node *)" "Bash(npm test*)" "Bash(git *)" "Bash(gh pr *)")
command -v claude >/dev/null || { echo "claude not found. Install Claude Code first."; exit 1; }
CAP=(); if command -v timeout >/dev/null; then CAP=(timeout "${MINUTES}m"); else echo "Note: no 'timeout' command here, so runs have no time cap."; fi
waiting(){
  if [ -f jira-import.csv ]; then
    node -e 'const s=process.argv[1];const r=require("fs").readFileSync("jira-import.csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(","));console.log(r.filter(x=>x[3]===s&&x[x.length-1]==="In review").length)' "$STORY"
  elif command -v gh >/dev/null; then
    gh pr list --state open --json baseRefName --jq "[.[]|select(.baseRefName|startswith(\"$STORY-\"))]|length"
  else echo 0; fi
}
mkdir -p logs
for i in $(seq 1 "$MAX"); do
  w=$(waiting); if [ "${w:-0}" -ge "$MAX_REVIEW" ]; then echo "== $w PRs already wait for review in $STORY (cap $MAX_REVIEW). Stopping."; exit 4; fi
  log="logs/afk-$STORY-$(date +%Y%m%d-%H%M%S)-run$i.log"
  echo "== Run $i of $MAX · $(date +%H:%M) · log: $log"
  "${CAP[@]}" claude -p "/build-task next AFK sub-task in story $STORY" \
    --permission-mode acceptEdits --allowedTools "${ALLOWED[@]}" --max-turns 80 2>&1 | tee "$log"
  status=${PIPESTATUS[0]}
  if grep -q '^NO MORE AFK TASKS' "$log"; then echo "== Done: no more AFK tasks in $STORY."; exit 0; fi
  if grep -q '^STOPPED: ' "$log"; then echo "== $(grep -m1 '^STOPPED: ' "$log")"; exit 2; fi
  if [ "$status" -eq 124 ]; then echo "== Run $i hit the ${MINUTES}-minute cap. Stopping for a person."; exit 3; fi
  if [ "$status" -ne 0 ]; then echo "== claude exited with code $status. Stopping."; exit "$status"; fi
done
echo "== Reached the $MAX-run cap. Stopping."
