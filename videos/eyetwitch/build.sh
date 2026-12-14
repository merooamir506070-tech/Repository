#!/bin/sh
# يجمع الأدوات والمشاهد في shots.js
cd "$(dirname "$0")" && cat lib.js lib_zizo.js scenes_src.js > shots.js
