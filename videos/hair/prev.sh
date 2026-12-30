#!/bin/sh
# معاينة: sh prev.sh "0:.2,0:.5"
cd "$(dirname "$0")" && sh build.sh && python3 draft_timing.py >/dev/null && python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py build . >/dev/null && rm -rf build/stills && node stills.js "$1" && cd build/stills && ffmpeg -v error -y -pattern_type glob -i '*.png' -vf tile=4x1 -frames:v 1 ../t.png
