#!/bin/sh
# معاينة من غير صوت: توقيت تقديري + تجميع + فحص
cd "$(dirname "$0")" && ./build.sh && python3 draft_timing.py && python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py check .
