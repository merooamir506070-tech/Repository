#!/bin/sh
# يجمع الرسم ويبني الصفحة: sh build.sh
cd "$(dirname "$0")" && cat lib.js lib_zizo.js scenes_src.js > shots.js && python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py build .
