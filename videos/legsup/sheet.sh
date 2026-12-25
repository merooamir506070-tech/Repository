cd "$(dirname "$0")"; ./build.sh; for p in 0.3 0.95; do node stills.js $p "" p$p- ; done
ffmpeg -v error -y -pattern_type glob -i 'build/stills/p0.3-*.png' -vf "scale=360:-1,tile=8x1:padding=6" build/r1.png; ffmpeg -v error -y -pattern_type glob -i 'build/stills/p0.95-*.png' -vf "scale=360:-1,tile=8x1:padding=6" build/r2.png
ffmpeg -v error -y -i build/r1.png -i build/r2.png -filter_complex vstack build/sheet.png
