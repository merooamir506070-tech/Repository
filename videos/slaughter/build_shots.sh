#!/bin/sh
# shots.js = المكتبات + المشاهد
cd "$(dirname "$0")" && cat lib_part.js lib_zizo.js lib_quran.js scenes_src.js > shots.js
