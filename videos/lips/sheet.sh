#!/bin/sh
# يجمع صور المشاهد في صورة واحدة مرقّمة: sh sheet.sh <out> <cols> سطر سطر ...
cd "$(dirname "$0")"; out=$1; cols=$2; shift 2; a=""; for i in "$@"; do a="$a -label $i build/stills/scene$(printf %02d $i).png"; done
montage $a -tile ${cols}x -geometry 360x640+6+6 -background "#ede4cf" -pointsize 24 $out
