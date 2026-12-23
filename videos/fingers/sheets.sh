#!/bin/sh
# صور المشاهد بأرقامها، 8 في الصورة: sh sheets.sh [النسبة]. بيصوّر على 4 متصفحات مع بعض
cd "$(dirname "$0")"; P=${1:-0.85}
for r in 0,1,2,3,4,5 6,7,8,9,10,11 12,13,14,15,16,17 18,19,20,21,22,23; do node stills.js $P $r & done; wait
F=$(fc-list | grep -i bold | head -1 | cut -d: -f1)
for k in 0 1 2; do for i in $(seq $((k*8)) $((k*8+7))); do n=$(printf %02d $i); ffmpeg -v error -y -i build/stills/scene$n.png -vf "scale=540:-2,pad=iw:ih+50:0:50:0x2a2622,drawtext=fontfile=$F:text='$i':fontcolor=white:fontsize=36:x=(w-tw)/2:y=8" build/stills/n$n.png; done; ffmpeg -v error -y -start_number $((k*8)) -i build/stills/n%02d.png -frames:v 1 -vf "trim=end_frame=8,tile=4x2:padding=10:color=gray" build/review_$((k+1)).png & done; wait
