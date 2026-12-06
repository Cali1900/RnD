#!/usr/bin/env bash
# Run AFK sub-tasks in a loop, each in a fresh chat, nobody watching.
# Usage: ./afk.sh TD-140 [TD-152 TD-190 ...]
#   Stories run one after another. Each story loops until it prints NO MORE AFK TASKS,
#   stops for a person, hits a cap, or reaches MAX_RUNS; then the next story starts.
#
# Settings (optional):  MAX_RUNS=5  AFK_MINUTES=30  MAX_REVIEW=3   e.g.  MAX_RUNS=3 ./afk.sh TD-140
#
# Walls (read before running unattended):
#   - AFK sub-tasks only. HITL work, gates and merges never run here.
#   - Run on a separate machine with made-up data only and no production secrets.
#   - Each run is capped (AFK_MINUTES) and each story is capped (MAX_RUNS).
#   - Edits are auto-accepted; only the commands listed in ALLOWED can run without a person.
#   - Review cap: a story stops when MAX_REVIEW PRs (default 3) already wait for review, so the
#     night never produces more than the owners can review in the morning.
#   - Locked tests are protected by a hook in .claude/settings.json, even unattended.
set -uo pipefail
[ $# -ge 1 ] || { echo "Usage: ./afk.sh <STORY-KEY> [more story keys]   for example: ./afk.sh TD-140 TD-152"; exit 1; }
for k in "$@"; do [[ "$k" =~ ^[A-Z][A-Z0-9]*-[0-9]+$ ]] || { echo "'$k' is not a story key like TD-140. (Max runs is now a setting: MAX_RUNS=5 ./afk.sh TD-140)"; exit 1; }; done
MAX="${MAX_RUNS:-5}"
MINUTES="${AFK_MINUTES:-30}"
MAX_REVIEW="${MAX_REVIEW:-3}"
ALLOWED=("Bash(node *)" "Bash(npm test*)" "Bash(git *)" "Bash(gh pr *)")
command -v claude >/dev/null || { echo "claude not found. Install Claude Code first."; exit 1; }
CAP=(); if command -v timeout >/dev/null; then CAP=(timeout "${MINUTES}m"); else echo "Note: no 'timeout' command here, so runs have no time cap."; fi
waiting(){
  if [ -f jira-import.csv ]; then
    node -e 'const s=process.argv[1];const r=require("fs").readFileSync("jira-import.csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(","));console.log(r.filter(x=>x[3]===s&&x[x.length-1]==="In review").length)' "$1"
  elif command -v gh >/dev/null; then
    gh pr list --state open --json baseRefName --jq "[.[]|select(.baseRefName|startswith(\"$1-\"))]|length"
  else echo 0; fi
}
mkdir -p logs
SUMMARY=()
run_story(){
  local STORY="$1" i log status w
  for i in $(seq 1 "$MAX"); do
    w=$(waiting "$STORY"); if [ "${w:-0}" -ge "$MAX_REVIEW" ]; then SUMMARY+=("$STORY: stopped, $w PRs already wait for review"); return 0; fi
    log="logs/afk-$STORY-$(date +%Y%m%d-%H%M%S)-run$i.log"
    echo "== $STORY · run $i of $MAX · $(date +%H:%M) · log: $log"
    "${CAP[@]}" claude -p "/build-task next AFK sub-task in story $STORY" \
      --permission-mode acceptEdits --allowedTools "${ALLOWED[@]}" --max-turns 80 2>&1 | tee "$log"
    status=${PIPESTATUS[0]}
    if grep -q '^NO MORE AFK TASKS' "$log"; then SUMMARY+=("$STORY: done, no more AFK tasks"); return 0; fi
    if grep -q '^STOPPED: ' "$log"; then SUMMARY+=("$STORY: $(grep -m1 '^STOPPED: ' "$log")"); return 0; fi
    if [ "$status" -eq 124 ]; then SUMMARY+=("$STORY: a run hit the ${MINUTES}-minute cap, needs a person"); return 0; fi
    if [ "$status" -ne 0 ]; then SUMMARY+=("$STORY: claude exited with code $status"); return 1; fi
  done
  SUMMARY+=("$STORY: reached $MAX runs")
}
for STORY in "$@"; do
  run_story "$STORY" || { echo "== Stopping everything: claude itself failed. Check the log."; break; }
done
echo "== Morning summary"; for line in "${SUMMARY[@]}"; do echo "   $line"; done
