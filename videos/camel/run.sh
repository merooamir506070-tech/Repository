#!/bin/sh
# توقيت + تجميع + صفحة المعاينة
cd "$(dirname "$0")" && ./build.sh && node --check shots.js && python3 parts/split.py | grep -E "!!|total" && python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py build .
