#!/usr/bin/env bash
# Run ONE AFK sub-task of a story, while you watch.
# Usage: ./once.sh TD-140
# It opens Claude Code with build-task in a fresh chat. Approve each step as it asks.
set -euo pipefail
STORY="${1:?Usage: ./once.sh <STORY-KEY>   for example: ./once.sh TD-140}"
command -v claude >/dev/null || { echo "claude not found. Install Claude Code first."; exit 1; }
exec claude "/build-task next AFK sub-task in story $STORY"
