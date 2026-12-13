// ══ المصحف وكارت الآية (من فيديو رجب: videos/rajab) ══
var MGREEN = "#2f6b4f", MGOLD = "#c9a24a";
function QT(text, x, y, sz, col, op_) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" opacity="' + (op_ == null ? 1 : f(op_)) + '" style="font:' + sz + 'px Hafs, serif;fill:' + (col || INK) + ';direction:rtl">' + text + '</text>'; }
function mushaf(x, y, s, t, k, sura) { sura = sura || "سُورَةُ التَّوۡبَةِ";
  var g = '<circle cx="0" cy="-20" r="' + f(280 + Math.sin(t * 2) * 10) + '" fill="url(#glowW)" opacity="' + f(0.9 * k) + '"/>';
  // الرحلة (حامل المصحف) على شكل X
  g += '<path d="M-210 250 L190 70 L210 96 L-180 280 Z" fill="#9a6a3e" stroke="' + INK + '" stroke-width="2.6"/><path d="M210 250 L-190 70 L-210 96 L180 280 Z" fill="#b07f4e" stroke="' + INK + '" stroke-width="2.6"/>';
  // الغلاف الأخضر من ورا
  g += '<path d="M0 -70 C-70 -112 -160 -112 -226 -82 L-226 150 C-160 120 -70 120 0 160 C70 120 160 120 226 150 L226 -82 C160 -112 70 -112 0 -70 Z" fill="' + MGREEN + '" stroke="' + INK + '" stroke-width="2.6"/>';
  // الصفحتين
  g += '<path d="M0 -58 C-60 -98 -150 -98 -212 -70 L-212 136 C-150 106 -60 106 0 146 Z" fill="#fbf4df" stroke="' + INK + '" stroke-width="2.4"/><path d="M0 -58 C60 -98 150 -98 212 -70 L212 136 C150 106 60 106 0 146 Z" fill="#fbf4df" stroke="' + INK + '" stroke-width="2.4"/>';
  [-1, 1].forEach(function (d) {
    g += '<g transform="scale(' + d + ' 1)">';
    g += '<path d="M16 -46 C60 -78 140 -80 196 -58 L196 118 C140 96 60 96 16 124 Z" fill="none" stroke="' + MGOLD + '" stroke-width="4"/>';
    g += '<path d="M26 -36 C64 -64 136 -66 186 -48 L186 108 C136 88 64 88 26 112 Z" fill="none" stroke="' + MGREEN + '" stroke-width="1.6"/>';
    g += '<path d="M28 -46 C72 -70 142 -72 192 -56 L192 -4 C142 -20 72 -18 28 8 Z" fill="' + MGREEN + '" stroke="' + MGOLD + '" stroke-width="3"/>';   // خانة اسم السورة
    for (var i = 0; i < 4; i++) g += '<path d="M40 ' + f(30 + i * 20) + ' C80 ' + f(-4 + i * 18) + ' 130 ' + f(-6 + i * 18) + ' 174 ' + f(2 + i * 18) + '" stroke="' + GREY + '" stroke-width="2.4" fill="none" opacity=".55"/>';
    g += '</g>';
  });
  g += QT(sura, 110, -14, 31, "#fff3cf") + QT(sura, -110, -14, 31, "#fff3cf");
  g += line(0, -58, 0, 146, INK, 2.4);
  return G(x, y, s, g);
}
function verseCard(y, lines, sz, n, cols) {
  var h = 70 + lines.length * sz * 1.55, s = card(30, y, 580, h, "#fbf4df") + '<rect x="46" y="' + f(y + 16) + '" width="548" height="' + f(h - 32) + '" rx="10" fill="none" stroke="' + MGOLD + '" stroke-width="4"/><rect x="58" y="' + f(y + 28) + '" width="524" height="' + f(h - 56) + '" rx="8" fill="none" stroke="' + MGREEN + '" stroke-width="1.6"/>';
  lines.forEach(function (ln, i) { s += QT(ln, 320, y + 50 + sz * 1.05 + i * sz * 1.55, sz, (cols && cols[i]) || INK, clamp(n - i)); });
  return s;
}
