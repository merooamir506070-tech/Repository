#!/bin/sh
# shots.js = المكتبات + المشاهد
cd "$(dirname "$0")" && cat lib_part.js scenes_src.js > shots.js
