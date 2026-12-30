#!/bin/sh
# لوحة مراجعة سريعة: ./sh.sh <نسبة> <سطور بفاصلة> <خارج.png> [أعمدة]
cd "$(dirname "$0")"; ./build.sh;  python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py check . >build/chk 2>&1 || cat build/chk; grep -v ✓ build/chk
rm -f build/stills/*_9.png; node stills.js $1 $2 9; montage build/stills/*_9.png -tile ${4:-5}x -geometry 400x+6+6 -background '#222' $3
