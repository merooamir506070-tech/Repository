#!/bin/sh
# بيجمع الأدوات والمشاهد في shots.js
cd "$(dirname "$0")" && cat lib.js scenes_src.js > shots.js
