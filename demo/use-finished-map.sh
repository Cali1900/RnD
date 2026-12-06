#!/usr/bin/env bash
# Before demo 1: replace the half-made map from demo 0 with the finished one
# (sessions 2 to 5 happen "over days", so we don't run them live).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p jira
cp demo/finished-map/TD-10*.md jira/
echo "Finished map is in jira/: $(ls jira | grep -c 'TD-10') files (TD-100 map + TD-101..TD-104 closed)."
echo "Next, in a NEW chat: /interview-me TD-100"
