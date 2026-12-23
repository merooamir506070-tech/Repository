#!/bin/sh
# يطلّع كل المشاهد بالتوازي ويلزقهم في build/video.mp4 مع الصوت كله مرة واحدة
set -e; cd "$(dirname "$0")/.."; V=../../.claude/skills/eh-elhekaya-animation/engine/video.py
sh build.sh; python3 $V build .; python3 $V sound .
node parts/render_scenes.js $(seq -s, 0 23)
ls build/clips/p*_scene*.mp4 | sort -t_ -k2 | sed "s|build/|file '|; s|\$|'|" > build/list.txt
D=$(node -e "const T=JSON.parse(require('fs').readFileSync('build/timing.js','utf8').replace(/^[^=]*=/,'').trim().replace(/;\$/,''));console.log(Math.round((T.duration+1.5)*30)/30)")
F=$(node -e "console.log($D-.6)")
ffmpeg -v error -y -f concat -safe 0 -i build/list.txt -i build/mix_norm.wav -map 0:v -map 1:a -vf "fade=t=out:st=$F:d=0.6" -af "apad,afade=t=out:st=$F:d=0.6" -t $D -r 30 -c:v libx264 -profile:v high -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart build/video_new.mp4
mv build/video_new.mp4 build/video.mp4; echo "done $D"
