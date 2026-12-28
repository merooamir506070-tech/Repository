#!/bin/sh
# لوحة مراجعة: ./snap.sh <خارج.png> <أعمدة> <نسبة:سطور> ...
cd "$(dirname "$0")"; ./build.sh; python3 -c "import sys,os;sys.path.insert(0,os.path.abspath('../../.claude/skills/eh-elhekaya-animation/engine'));import video;video.cmd_build('.')" >/dev/null
rm -f build/stills/*_z*.png; o=$1; c=$2; shift 2
for a in "$@"; do p=${a%%:*}; node stills.js $p ${a#*:} z$p & done; wait
montage build/stills/*_z*.png -tile ${c}x -geometry 390x+6+6 -background '#222' $o
