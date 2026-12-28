#!/bin/sh
# بيجمع الأدوات والرسومات والمشاهد في shots.js
cd "$(dirname "$0")" && cat lib.js lib_zizo.js common_src.js eye_lib.js dark_lib.js pim_lib.js curl_lib.js iron_lib.js scenes_src.js > shots.js
