#!/bin/bash
# يجمع build/index.html (الرسم + التوقيت)
cd "$(dirname "$0")"; mkdir -p build; cp -r ../../.claude/skills/eh-elhekaya-animation/engine/fonts build/
cat > build/index.html <<'H'
<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="fonts/fonts.css"><style>
body{margin:0;width:360px;height:640px;overflow:hidden;position:relative;font-family:'Noto Sans Arabic',sans-serif;background:#c9b79c}#art{position:absolute;inset:0}
.r{position:absolute;left:0;right:0;text-align:center}#pr{top:40px}#cr{top:524px}
#pill{display:inline-block;background:#fff;color:#111;font-weight:900;font-size:25px;letter-spacing:-.5px;line-height:1.25;padding:5px 16px 7px;border-radius:10px;box-shadow:0 3px 8px #0004}#pill.ok{background:#2fd07c}
#cap{display:inline-block;max-width:320px;text-wrap:balance;background:#1c222ae0;color:#fff;font-weight:800;font-size:18px;line-height:1.35;padding:4px 13px 6px;border-radius:8px}.d{opacity:.5}.y{color:#ffd23f}
</style><svg id="art" width="360" height="640" viewBox="0 0 360 640"></svg><div class="r" id="pr"><span id="pill"></span></div><div class="r" id="cr"><span id="cap"></span></div>
<script src="timing.js"></script><script>
H
cat face_lib.js scenes.js >> build/index.html; echo '</script>' >> build/index.html
