cd "$(dirname "$0")"; ./build.sh || exit 1; rm -rf build/stills; for p in 0.3 0.6 0.93; do node stills.js $p "$1" p$p- ; done
for p in 0.3 0.6 0.93; do ffmpeg -v error -y -pattern_type glob -i "build/stills/p$p-*.png" -vf "scale=330:-1,tile=6x2:padding=6" build/r$p.png; done
