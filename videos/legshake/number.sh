#!/bin/sh
# صور المشاهد بأرقامها في build/send/
cd "$(dirname "$0")" && rm -rf build/send && mkdir -p build/send && node stills.js 0.93 || exit 1
node stills.js 0.48 3 a & node stills.js 0.3 21 a & node stills.js 0.73 6 b & wait; cp build/stills/b06.png build/stills/scene06.png
F=$(fc-list | grep -i bold | head -1 | cut -d: -f1)
lab() { ffmpeg -v error -y -threads 1 -i "$1" -vf "scale=720:-2,pad=iw:ih+64:0:64:0x2a2622,drawtext=fontfile=$F:text='$2':fontcolor=white:fontsize=42:x=(w-tw)/2:y=12" "build/send/$3.png"; }
for i in $(seq 0 22); do n=$(printf %02d $i); lab build/stills/scene$n.png $i scene$n & [ $((i % 4)) = 3 ] && wait; done; wait
mv build/send/scene03.png build/send/scene03b.png; mv build/send/scene21.png build/send/scene21b.png; lab build/stills/a03.png 3 scene03a; lab build/stills/a21.png 21 scene21a; ls build/send | wc -l
