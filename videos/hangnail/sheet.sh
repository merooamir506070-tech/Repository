#!/bin/sh
# لوحة مراجعة: ./sheet.sh <نسبة> <خارج.png> [سطور بفاصلة]
cd "$(dirname "$0")"; rm -f build/stills/*_q.png; L=${3:-$(seq -s, 0 32)}
echo "$L" | tr , '\n' | awk '{a[NR%4]=a[NR%4] (a[NR%4]?",":"") $1} END{for(i in a)print a[i]}' | xargs -P4 -I{} node stills.js "$1" {} q
montage build/stills/*_q.png -tile 6x -geometry 320x+5+5 -background '#222' "$2"
