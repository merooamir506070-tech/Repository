# صور كل المشاهد: bash sheet.sh [نسبة] [سطور]
cd "$(dirname "$0")"; python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py build . >/dev/null && python3 parts/split.py >/dev/null && node stills.js ${1:-.85} "$2" ${3:-scene} && montage build/stills/${3:-scene}*.png -resize 380x -tile 5x -geometry +6+6 build/${3:-scene}.jpg
