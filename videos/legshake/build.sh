#!/bin/sh
cd "$(dirname "$0")" && cat lib.js scenes_src.js scenes2_src.js > shots.js && python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py ${1:-build} .
