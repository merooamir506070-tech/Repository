#!/bin/sh
# لقطات المراجعة + شيتات stills/partN.png
cd "$(dirname "$0")" && rm -rf build/snap && mkdir -p stills && COLS=9x node snap.js build/all.png 3 0:.9 1:.4 1:.9 2:.8 3:.3 3:.95 4:.9 5:.95 6:.95 7:.4 7:.85 8:.95 9:.9 10:.95 11:.55 11:.9 12:.95 13:.95 14:.8 15:.9 16:.95 17:.95 18:.7 19:.95 20:.97 21:.85 22:.97 23:.95 24:.3 24:.92 && python3 sheets.py
