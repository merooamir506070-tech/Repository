#!/bin/sh
# بيجمع الأدوات والشخصيات والمشاهد في shots.js
cd "$(dirname "$0")" && cat lib_part.js lib_zizo.js scenes_src.js > shots.js
