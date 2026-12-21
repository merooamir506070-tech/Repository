#!/bin/sh
# يجمع المكتبة والرسومات والمشاهد في shots.js
cd "$(dirname "$0")" && cat lib.js draw_src.js scenes_src.js > shots.js
