#!/bin/sh
cd "$(dirname "$0")" && cat lib.js lib_zizo.js lib_head.js scenes_src.js > shots.js
