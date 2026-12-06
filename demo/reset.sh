#!/usr/bin/env bash
# Put the demo repo back to the starting point (the demo-start branch on GitHub): story branch TD-140-weeks-payable,
# TD-141 (locked tests) done, TD-142 not built, jira/ empty.
# WARNING: throws away every change in this folder. Demo repo only.
set -euo pipefail
cd "$(dirname "$0")/.."
read -r -p "Reset the demo repo and lose all local changes? Type yes: " ans
[ "$ans" = "yes" ] || { echo "Nothing changed."; exit 1; }
git fetch --quiet origin
git checkout --quiet -f -B TD-140-weeks-payable origin/demo-start
git clean --quiet -fd
for b in $(git branch --format='%(refname:short)' | grep -E '^TD-14[2-9]-' || true); do git branch --quiet -D "$b"; done
echo "Reset done. On branch $(git branch --show-current), same as demo-start."
echo "Check: npm test   (expect 3 failing locked tests: Story3-Acceptance-1..3)"
