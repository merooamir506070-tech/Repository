#!/bin/sh
cd "$(dirname "$0")" && cat lib.js lib_zizo.js common_src.js lib_sec.js scenes_src.js > shots.js
