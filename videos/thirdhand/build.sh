#!/bin/sh
cd "$(dirname "$0")" && cat lib.js lib_zizo.js common_src.js eye_lib.js cold_lib.js home_lib.js smoke_lib.js scenes_src.js > shots.js
