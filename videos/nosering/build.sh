#!/bin/sh
# تجميع المكتبات في shots.js
cd "$(dirname "$0")" && cat lib.js lib_zizo.js common_src.js eye_lib.js face_lib.js nose_lib.js ring_lib.js foreign_lib.js scenes_src.js > shots.js
