#!/bin/sh
# لقطات المراجعة + شيتات stills/partN.png (الترقيم من 0)
cd "$(dirname "$0")" && rm -rf build/snap && mkdir -p stills && COLS=8x node snap.js build/all.png 2 $(python3 -c "
import sheets_cfg as c
print(' '.join(f'{n}:{q}' for n,q in c.J))") && python3 sheets.py
