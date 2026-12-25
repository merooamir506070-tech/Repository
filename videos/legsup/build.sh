#!/bin/sh
cd "$(dirname "$0")" && cat lib.js body_lib.js scenes_src.js > shots.js && python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py build .
