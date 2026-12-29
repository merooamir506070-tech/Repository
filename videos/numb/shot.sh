#!/bin/sh
# صور مشهد: ./shot.sh 0:.1 0:.5  -> build/s.png
cd "$(dirname "$0")"; ./build.sh; python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py build . >/dev/null; rm -f build/stills/*; node grab.js "$@" && ffmpeg -v error -y -pattern_type glob -i 'build/stills/*.png' -vf "scale=560:-1,tile=$#x1" -frames:v 1 build/s.png
