#!/bin/sh
# 3 ورقات مراجعة مرقمة من build/stills
cd "$(dirname "$0")/build" && F=$(fc-list | grep -iE "bold" | grep -iE "dejavu|liberation|noto" | head -1 | cut -d: -f1)
for k in 0 1 2; do ffmpeg -v error -y -start_number $((k*8)) -i stills/scene%02d.png -frames:v 1 -vf "trim=end_frame=8,scale=540:-2,drawtext=fontfile=$F:text='%{eif\:n+$((k*8))\:d}':x=w-tw-26:y=h-th-26:fontsize=44:fontcolor=white:box=1:boxcolor=0xc4532c:boxborderw=12,tile=4x2:padding=10:color=gray" sheet$((k+1)).png & done; wait
