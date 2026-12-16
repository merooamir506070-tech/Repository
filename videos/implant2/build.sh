#!/bin/sh
cd "$(dirname "$0")" && cat lib.js common_src.js scenes_src.js > shots.js
