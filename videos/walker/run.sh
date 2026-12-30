#!/bin/sh
# توقيت + تجميع + فحص
cd "$(dirname "$0")" && ./build.sh && python3 parts/split.py >/dev/null && python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py check .
