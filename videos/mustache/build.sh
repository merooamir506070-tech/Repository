#!/bin/sh
# بيجمع lib_part.js (الأدوات والشخصيات) وscenes_src.js (المشاهد) في shots.js
cd "$(dirname "$0")" && cat lib_part.js scenes_src.js > shots.js
