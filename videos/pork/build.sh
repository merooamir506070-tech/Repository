#!/bin/sh
cd "$(dirname "$0")" && cat lib.js lib_head.js lib_quran.js pork_lib.js scenes_src.js > shots.js && python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py build .
