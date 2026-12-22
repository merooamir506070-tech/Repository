#!/bin/sh
# صور كل المشاهد مجمّعة: sh sheets.sh [النسبة]
cd "$(dirname "$0")" && node stills.js "${1:-0.8}" && for k in 0 1 2; do a=$((k*8)); ffmpeg -v error -y -start_number $a -i build/stills/scene%02d.png -frames:v 1 -vf "trim=end_frame=8,scale=450:-2,tile=4x2:padding=8:color=gray" build/sheet_$k.png; done
