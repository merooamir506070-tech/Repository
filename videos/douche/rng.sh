#!/bin/sh
# لقطات متتابعة من سطر واحد: ./rng.sh <سطر> <خارج.png> نسب...
cd "$(dirname "$0")"; l=$1; o=$2; shift 2; rm -f build/stills/s$(printf %02d $l)_r*.png; i=10; for r in "$@"; do NODE_PATH=$(npm root -g) node stills.js $r $l r$i & i=$((i+1)); [ $((i%4)) = 0 ] && wait; done; wait
montage build/stills/s$(printf %02d $l)_r*.png -tile 4x -geometry 440x+5+5 -background '#222' $o
