#!/bin/sh
# صور للمراجعة: sh review.sh [النسبة] [اسم]
cd "$(dirname "$0")" && node stills.js "${1:-0.88}" && P=${2:-r}
for k in 0 1 2; do ffmpeg -v error -y -start_number $((k*8)) -i build/stills/scene%02d.png -frames:v 1 -vf "scale=480:-2,trim=end_frame=8,tile=4x2:padding=10:color=gray" build/$P$((k+1)).png & done; wait
