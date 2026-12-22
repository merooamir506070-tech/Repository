#!/bin/sh
# بيجمع الأدوات والمشاهد في shots.js
cd "$(dirname "$0")" && cat lib_part.js lib_extra.js scenes_src.js > shots.js
