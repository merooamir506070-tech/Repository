#!/bin/sh
cd "$(dirname "$0")" && cat lib.js lib_extra.js scenes_src.js > shots.js
