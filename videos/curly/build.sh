#!/bin/sh
# بيجمع الأدوات ورسومات الشعر والمشاهد في shots.js
cd "$(dirname "$0")" && cat lib_part.js curl_lib.js scenes_src.js > shots.js
