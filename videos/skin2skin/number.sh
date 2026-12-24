#!/bin/sh
# صور المشاهد بأرقامها في 3 صور للمراجعة: sh number.sh [النسبة]
cd "$(dirname "$0")" && node stills.js "${1:-0.88}" && F=$(fc-list | grep -i "bold" | head -1 | cut -d: -f1)
for i in $(seq 0 24); do n=$(printf %02d $i); ffmpeg -v error -y -i build/stills/scene$n.png -vf "scale=540:-2,pad=iw:ih+50:0:50:0x2a2622,drawtext=fontfile=$F:text='$i':fontcolor=white:fontsize=36:x=(w-tw)/2:y=8" build/stills/n$n.png & done; wait
for k in 0 1 2 3; do ffmpeg -v error -y -start_number $((k*8)) -i build/stills/n%02d.png -frames:v 1 -vf "trim=end_frame=8,tile=4x2:padding=10:color=gray" review_$((k+1)).png & done; wait
