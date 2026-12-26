cd "$(dirname "$0")"; ./build.sh; rm -rf build/stills; for p in 0.2 0.55 0.93; do node stills.js $p "" p$p- ; done
i=0; for p in 0.2 0.55 0.93; do i=$((i+1)); ffmpeg -v error -y -pattern_type glob -i "build/stills/p$p-*.png" -vf "scale=300:-1,tile=13x1:padding=6" build/r$i.png; done
ffmpeg -v error -y -i build/r1.png -i build/r2.png -i build/r3.png -filter_complex vstack=3 build/sheet.png
ffmpeg -v error -y -i build/sheet.png -vf "crop=iw*7/13:ih:0:0" build/sA.png; ffmpeg -v error -y -i build/sheet.png -vf "crop=iw*6/13:ih:iw*7/13:0" build/sB.png
