# صور كل المشاهد: bash sheet.sh [نسبة] [سطور] [بادئة]
cd "$(dirname "$0")"; cat lib.js hair_lib.js shots_src.js > shots.js; python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py build . >/dev/null && python3 parts/split.py >/dev/null && node stills.js ${1:-.85} "$2" ${3:-scene} && montage build/stills/${3:-scene}*.png -resize 380x -tile 4x -geometry +6+6 build/${3:-scene}.jpg
