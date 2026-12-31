#!/bin/sh
cd "$(dirname "$0")" && cat lib.js lib_zizo.js common_src.js eye_lib.js nose_lib.js food_lib.js night_bits.js body_lib.js scenes_src.js > shots.js
