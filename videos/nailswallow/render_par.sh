#!/bin/bash
# الإخراج على 4 أجزاء مع بعض وبعدين التجميع مع الصوت
cd "$(dirname "$0")"; P=(); for k in 0 1 2 3; do node render_part.js $k 4 & P+=($!); done
for x in "${P[@]}"; do wait $x || exit 1; done
for k in 0 1 2 3; do echo "file 'v$k.mp4'"; done > build/list.txt
T=$(node -e "global.window={};require('./build/timing.js');console.log((window.TIMING.duration+1.5).toFixed(2))")
A=$(node -e "console.log(($T-0.8).toFixed(2))")
ffmpeg -v error -y -f concat -safe 0 -i build/list.txt -i build/mix.wav -map 0:v -map 1:a -c:v copy -t $T -af "apad,afade=t=out:st=$A:d=0.8,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.7:level=false" -c:a aac -b:a 192k -ar 48000 -movflags +faststart build/video.mp4 && echo DONE
