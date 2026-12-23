#!/bin/sh
# يجمع المكتبة والمشاهد في shots.js، وبعدين يبني build/index.html
cd "$(dirname "$0")" && cat lib.js lib_zizo.js lib_hand.js scenes_src.js > shots.js && python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py "${1:-build}" .
