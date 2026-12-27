#!/bin/sh
# يجمع الملفات ويبني الصفحة
cd "$(dirname "$0")" && cat lib.js ist_lib.js scenes_src.js > shots.js && python3 parts/split.py && python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py build .
