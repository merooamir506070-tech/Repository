#!/bin/sh
# توقيت + تجميع + فحص. من غير parts/whisper.json بيستخدم توقيت تقديري (قبل ما الصوت يوصل)
cd "$(dirname "$0")" && ./build.sh && if [ -f parts/whisper.json ]; then python3 parts/split.py >/dev/null; else python3 parts/fake.py; fi && python3 ../../.claude/skills/eh-elhekaya-animation/engine/video.py check .
