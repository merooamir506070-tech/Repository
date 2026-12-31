#!/bin/sh
cd "$(dirname "$0")" && ./build.sh && python3 -c "
import sys;sys.path.insert(0,'../../.claude/skills/eh-elhekaya-animation/engine')
import video;video.cmd_build('.')"
