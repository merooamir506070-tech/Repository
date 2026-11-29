// «إزاي الست بتعرف إن جوزها بيحبها من غير ما يتكلم؟»: أنيميشن كرتون مالي الشاشة العمودية
// العالم 360×640، والكاميرا في النص (180، 320). الترجمة فوق (y من 30 لـ80)، فالمهم من y = 110 لتحت.
// زيزو: الراجل بالقميص الأزرق. الزوجة: شعر مرفوع كحكة، فستان مسطردة بأكمام زرقا، وحلق برتقاني صغير.

var SKIN_M = "#eec29b", SKIN_W = "#f4cfae", HAIR = "#2a211c";
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", DRESS = "#d9a62e", SLEEVE = "#5d84b5";
var PINK = "#ff6f9a", RED = "#e2405a";

function T(x, y, s, r) { return 'translate(' + f(x) + ' ' + f(y) + ')' + (s != null && s !== 1 ? ' scale(' + f3(s) + ')' : '') + (r ? ' rotate(' + f(r) + ')' : ''); }
function f3(n) { return (+n).toFixed(3); }
function G(tr, inner, extra) { return '<g transform="' + tr + '"' + (extra || '') + '>' + inner + '</g>'; }
function wordAt(line, frac) { var l = LN[line]; return l.start + (l.end - l.start) * frac - L(line); }   // ثانية الكلمة من أول المشهد

// ── قلب ───────────────────────────────────────────────
function heart(x, y, s, col, op) {
  return '<path transform="' + T(x, y, s) + '" d="M0 8 C-14 -2 -20 -10 -14 -17 C-9 -23 -2 -20 0 -14 C2 -20 9 -23 14 -17 C20 -10 14 -2 0 8 Z" fill="' + (col || RED) + '" stroke="' + INK + '" stroke-width="' + f(2 / (s || 1)) + '" opacity="' + (op == null ? 1 : op) + '"/>';
}
function floatHearts(t, x, y, n, spread) {   // قلوب صغيرة طالعة لفوق وبتختفي
  var s = "";
  for (var i = 0; i < n; i++) { var k = ((t * 0.35 + hash(i + x) ) % 1), xx = x + (hash(i * 5) - 0.5) * spread + Math.sin(t * 2 + i) * 6, yy = y - k * 110;
    s += heart(xx, yy, 0.45 + hash(i) * 0.35, i % 2 ? PINK : RED, (1 - k) * 0.9); }
  return s;
}

// ── الوش ───────────────────────────────────────────────
// o: kind "m"|"w", mood "n"|"happy"|"love"|"laugh"|"worry"|"shut"|"o", look -1..1, tilt بالدرجات
function face(x, y, r, t, o) {
  o = o || {}; var w = o.kind === "w", skin = w ? SKIN_W : SKIN_M, k = r / 26, lk = (o.look || 0) * r * 0.16, s = "";
  var blink = ((t * 0.43 + (w ? 0.5 : 0.1)) % 1) < 0.045;
  if (w) s += '<circle cx="0" cy="' + f(-r * 1.05) + '" r="' + f(r * 0.45) + '" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="' + f(2.2 * k) + '"/>' +   // الكحكة
              '<path d="M' + f(-r * 1.02) + ' ' + f(r * 0.35) + ' C' + f(-r * 1.25) + ' ' + f(-r * 0.9) + ' ' + f(r * 1.25) + ' ' + f(-r * 0.9) + ' ' + f(r * 1.02) + ' ' + f(r * 0.35) + ' Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="' + f(2.2 * k) + '"/>';
  s += '<ellipse cx="' + f(-r * 0.98) + '" cy="' + f(r * 0.1) + '" rx="' + f(r * 0.2) + '" ry="' + f(r * 0.26) + '" fill="' + skin + '" stroke="' + INK + '" stroke-width="' + f(2 * k) + '"/>' +
       '<ellipse cx="' + f(r * 0.98) + '" cy="' + f(r * 0.1) + '" rx="' + f(r * 0.2) + '" ry="' + f(r * 0.26) + '" fill="' + skin + '" stroke="' + INK + '" stroke-width="' + f(2 * k) + '"/>';
  if (w) s += '<circle cx="' + f(-r * 1.0) + '" cy="' + f(r * 0.45) + '" r="' + f(r * 0.09) + '" fill="#f08a2a" stroke="' + INK + '" stroke-width="' + f(1.2 * k) + '"/><circle cx="' + f(r * 1.0) + '" cy="' + f(r * 0.45) + '" r="' + f(r * 0.09) + '" fill="#f08a2a" stroke="' + INK + '" stroke-width="' + f(1.2 * k) + '"/>';
  s += '<ellipse cx="0" cy="0" rx="' + f(r) + '" ry="' + f(r * 1.06) + '" fill="' + skin + '" stroke="' + INK + '" stroke-width="' + f(2.4 * k) + '"/>';
  // الشعر من قدام
  if (w) s += '<path d="M' + f(-r * 0.98) + ' ' + f(-r * 0.1) + ' C' + f(-r * 0.9) + ' ' + f(-r * 1.15) + ' ' + f(r * 0.9) + ' ' + f(-r * 1.15) + ' ' + f(r * 0.98) + ' ' + f(-r * 0.1) + ' C' + f(r * 0.6) + ' ' + f(-r * 0.55) + ' ' + f(-r * 0.2) + ' ' + f(-r * 0.75) + ' ' + f(-r * 0.98) + ' ' + f(-r * 0.1) + ' Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="' + f(2 * k) + '"/>';
  else s += '<path d="M' + f(-r * 1.0) + ' ' + f(-r * 0.05) + ' C' + f(-r * 1.08) + ' ' + f(-r * 1.2) + ' ' + f(r * 1.08) + ' ' + f(-r * 1.25) + ' ' + f(r * 1.0) + ' ' + f(-r * 0.05) + ' C' + f(r * 0.85) + ' ' + f(-r * 0.5) + ' ' + f(r * 0.3) + ' ' + f(-r * 0.62) + ' ' + f(-r * 0.1) + ' ' + f(-r * 0.55) + ' C' + f(-r * 0.5) + ' ' + f(-r * 0.6) + ' ' + f(-r * 0.85) + ' ' + f(-r * 0.45) + ' ' + f(-r * 1.0) + ' ' + f(-r * 0.05) + ' Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="' + f(2 * k) + '"/>';
  // العينين والحواجب
  var ey = -r * 0.05, ex = r * 0.36, m = o.mood || "n", sw = f(2.4 * k);
  if (m === "love" || m === "laugh" || blink) {
    s += '<path d="M' + f(-ex - r * 0.13 + lk) + ' ' + f(ey) + ' q' + f(r * 0.13) + ' ' + f(-r * 0.14) + ' ' + f(r * 0.26) + ' 0 M' + f(ex - r * 0.13 + lk) + ' ' + f(ey) + ' q' + f(r * 0.13) + ' ' + f(-r * 0.14) + ' ' + f(r * 0.26) + ' 0" stroke="' + INK + '" stroke-width="' + sw + '" fill="none" stroke-linecap="round"/>';
  } else {
    var er = m === "o" ? r * 0.12 : r * 0.09;
    s += '<circle cx="' + f(-ex + lk) + '" cy="' + f(ey) + '" r="' + f(er) + '" fill="' + INK + '"/><circle cx="' + f(ex + lk) + '" cy="' + f(ey) + '" r="' + f(er) + '" fill="' + INK + '"/>' +
         '<circle cx="' + f(-ex + lk + er * 0.35) + '" cy="' + f(ey - er * 0.35) + '" r="' + f(er * 0.35) + '" fill="#fff"/><circle cx="' + f(ex + lk + er * 0.35) + '" cy="' + f(ey - er * 0.35) + '" r="' + f(er * 0.35) + '" fill="#fff"/>';
  }
  var by = ey - r * 0.27, bt = m === "worry" ? r * 0.08 : 0;
  s += '<path d="M' + f(-ex - r * 0.14) + ' ' + f(by + bt) + ' L' + f(-ex + r * 0.14) + ' ' + f(by - bt) + ' M' + f(ex - r * 0.14) + ' ' + f(by - bt) + ' L' + f(ex + r * 0.14) + ' ' + f(by + bt) + '" stroke="' + INK + '" stroke-width="' + f(2.2 * k) + '" stroke-linecap="round"/>';
  if (w || m === "love" || m === "laugh") s += '<ellipse cx="' + f(-r * 0.58) + '" cy="' + f(r * 0.32) + '" rx="' + f(r * 0.16) + '" ry="' + f(r * 0.09) + '" fill="#f28b95" opacity=".55"/><ellipse cx="' + f(r * 0.58) + '" cy="' + f(r * 0.32) + '" rx="' + f(r * 0.16) + '" ry="' + f(r * 0.09) + '" fill="#f28b95" opacity=".55"/>';
  // البق
  var my = r * 0.45, mx = lk * 0.6;
  if (m === "laugh") { var op = 0.7 + 0.3 * Math.abs(Math.sin(t * 9)); s += '<path d="M' + f(mx - r * 0.28) + ' ' + f(my - r * 0.05) + ' Q' + f(mx) + ' ' + f(my + r * 0.45 * op) + ' ' + f(mx + r * 0.28) + ' ' + f(my - r * 0.05) + ' Z" fill="#8a2b2b" stroke="' + INK + '" stroke-width="' + f(2 * k) + '"/>'; }
  else if (m === "worry") s += '<path d="M' + f(mx - r * 0.16) + ' ' + f(my + r * 0.06) + ' q' + f(r * 0.16) + ' ' + f(-r * 0.1) + ' ' + f(r * 0.32) + ' 0" stroke="' + INK + '" stroke-width="' + sw + '" fill="none" stroke-linecap="round"/>';
  else if (m === "shut") s += '<path d="M' + f(mx - r * 0.14) + ' ' + f(my) + ' h' + f(r * 0.28) + '" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
  else if (m === "o") s += '<ellipse cx="' + f(mx) + '" cy="' + f(my) + '" rx="' + f(r * 0.09) + '" ry="' + f(r * 0.12) + '" fill="#8a2b2b" stroke="' + INK + '" stroke-width="' + f(1.6 * k) + '"/>';
  else s += '<path d="M' + f(mx - r * 0.22) + ' ' + f(my - r * 0.04) + ' q' + f(r * 0.22) + ' ' + f(r * (m === "happy" || m === "love" ? 0.24 : 0.12)) + ' ' + f(r * 0.44) + ' 0" stroke="' + INK + '" stroke-width="' + sw + '" fill="none" stroke-linecap="round"/>';
  return G(T(x, y, 1, o.tilt || 0), s);
}

// ── الجسم ──────────────────────────────────────────────
function limb(x0, y0, x1, y1, x2, y2, col, w) {
  var d = 'M' + f(x0) + ' ' + f(y0) + ' Q' + f(x1) + ' ' + f(y1) + ' ' + f(x2) + ' ' + f(y2);
  return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 4) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>';
}
function hand(x, y, skin) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="7" fill="' + skin + '" stroke="' + INK + '" stroke-width="2.2"/>'; }
// شخص: رجليه (أو كرسيه) عند (x, y). o: kind "m"|"w", sit, s, mood, look, tilt, aL/aR = [كوع x, كوع y, إيد x, إيد y] نسبةً للكتف, prop(hx, hy) يترسم في الإيد
function human(x, y, t, o) {
  o = o || {}; var w = o.kind === "w", sit = !!o.sit, s = "", skin = w ? SKIN_W : SKIN_M;
  var bob = (o.walk ? Math.abs(Math.sin(t * 6)) * 4 : Math.sin(t * 1.8 + x) * 1.2), breathe = 1 + 0.012 * Math.sin(t * 2.2 + x);
  var hip = sit ? -62 : -92, top = hip - 76, sh = top + 10;
  // الرجلين
  if (sit && o.lap) {   // قعدة واضحة: الفخدين لقدام (حجر قصير) والرجلين نازلين من الركبة
    var pc = w ? DRESS : PANTS;
    s += limb(-16, hip + 14, -17, -30, -17, -6, w ? SKIN_W : PANTS, w ? 10 : 16) + limb(16, hip + 14, 17, -30, 17, -6, w ? SKIN_W : PANTS, w ? 10 : 16);
    s += '<path d="M-30 ' + f(hip - 4) + ' H30 Q34 ' + f(hip + 8) + ' 30 ' + f(hip + 20) + ' Q16 ' + f(hip + 26) + ' 0 ' + f(hip + 20) + ' Q-16 ' + f(hip + 26) + ' -30 ' + f(hip + 20) + ' Q-34 ' + f(hip + 8) + ' -30 ' + f(hip - 4) + ' Z" fill="' + pc + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M0 ' + f(hip + 2) + ' V' + f(hip + 20) + '" stroke="' + INK + '" stroke-width="2"/>';
  } else if (sit) {
    var lc = w ? SKIN_W : PANTS;
    s += limb(-14, hip, -16, -40, -16, -6, w ? DRESS : PANTS, 17) + limb(14, hip, 16, -40, 16, -6, w ? DRESS : PANTS, 17);
    if (w) s += limb(-15, -34, -15, -20, -15, -6, SKIN_W, 9) + limb(15, -34, 15, -20, 15, -6, SKIN_W, 9);
  } else {
    var st = o.walk ? Math.sin(t * 6) * 8 : 0;
    s += limb(-12, hip, -13 + st * 0.5, hip / 2, -14 + st, -6, w ? SKIN_W : PANTS, w ? 10 : 18) + limb(12, hip, 13 - st * 0.5, hip / 2, 14 - st, -6, w ? SKIN_W : PANTS, w ? 10 : 18);
  }
  s += '<ellipse cx="-17" cy="-3" rx="11" ry="5.5" fill="' + (w ? "#8a3b2e" : "#1e1e22") + '" stroke="' + INK + '" stroke-width="2"/><ellipse cx="17" cy="-3" rx="11" ry="5.5" fill="' + (w ? "#8a3b2e" : "#1e1e22") + '" stroke="' + INK + '" stroke-width="2"/>';
  // الجسم
  if (w) {
    s += '<path d="M-24 ' + f(top + 4) + ' Q0 ' + f(top - 4) + ' 24 ' + f(top + 4) + ' L30 ' + f(hip + 4) + ' Q34 ' + f(hip + (sit ? (o.lap ? 12 : 34) : 50)) + ' 30 ' + f(hip + (sit ? (o.lap ? 16 : 38) : 56)) + ' L-30 ' + f(hip + (sit ? (o.lap ? 16 : 38) : 56)) + ' Q-34 ' + f(hip + (sit ? (o.lap ? 12 : 34) : 50)) + ' -30 ' + f(hip + 4) + ' Z" fill="' + DRESS + '" stroke="' + INK + '" stroke-width="2.6"/>' +
         '<path d="M-24 ' + f(top + 4) + ' Q0 ' + f(top - 4) + ' 24 ' + f(top + 4) + ' L30 ' + f(hip + 4) + ' L-30 ' + f(hip + 4) + ' Z" fill="url(#shine)"/>' +
         '<path d="M-26 ' + f(hip - 6) + ' H26" stroke="#b5841c" stroke-width="4"/>';
  } else {
    s += '<path d="M-27 ' + f(top + 5) + ' Q0 ' + f(top - 5) + ' 27 ' + f(top + 5) + ' L25 ' + f(hip + 2) + ' L-25 ' + f(hip + 2) + ' Z" fill="' + SHIRT + '" stroke="' + INK + '" stroke-width="2.6"/>' +
         '<path d="M-27 ' + f(top + 5) + ' Q0 ' + f(top - 5) + ' 27 ' + f(top + 5) + ' L25 ' + f(hip + 2) + ' L-25 ' + f(hip + 2) + ' Z" fill="url(#shine)"/>' +
         '<rect x="-25" y="' + f(hip - 5) + '" width="50" height="6" fill="#151515"/><path d="M-8 ' + f(top + 1) + ' L0 ' + f(top + 12) + ' L8 ' + f(top + 1) + '" fill="#e9eef3" stroke="' + INK + '" stroke-width="1.8"/>' +
         '<path d="M0 ' + f(top + 12) + ' V' + f(hip - 6) + '" stroke="#3c6386" stroke-width="1.6"/>';
  }
  // الدراعين
  var aL = o.aL || [-34, 34, -30, 66], aR = o.aR || [34, 34, 30, 66], sc = w ? SLEEVE : SHIRT;
  if (o.aBack) { s = limb(-23, sh, -23 + aL[0] * 0 + aL[0], sh + aL[1], -23 + aL[2], sh + aL[3], sc, 12) + s; }
  else s += limb(-23, sh, -23 + aL[0], sh + aL[1], -23 + aL[2], sh + aL[3], sc, 12) + hand(-23 + aL[2], sh + aL[3], skin);
  s += limb(23, sh, 23 + aR[0], sh + aR[1], 23 + aR[2], sh + aR[3], sc, 12) + hand(23 + aR[2], sh + aR[3], skin);
  // الرقبة والراس
  var hr = 27, hy = top - hr + 2;
  s += '<rect x="-7" y="' + f(top - 10) + '" width="14" height="14" fill="' + skin + '" stroke="' + INK + '" stroke-width="2"/>';
  s += face(0, hy, hr, t, { kind: o.kind, mood: o.mood, look: o.look, tilt: o.tilt });
  if (o.prop) s += o.prop(23 + aR[2], sh + aR[3], -23 + aL[2], sh + aL[3]);
  if (o.handsFront) s += hand(23 + aR[2], sh + aR[3], skin) + hand(-23 + aL[2], sh + aL[3], skin);   // الإيدين فوق الحاجة اللي ماسكها
  return G(T(x, y + (sit ? 0 : -bob), o.s || 1) + ' scale(1 ' + f3(breathe) + ')', s);
}
function zizo(x, y, t, o) { o = o || {}; o.kind = "m"; return human(x, y, t, o); }
function wife(x, y, t, o) { o = o || {}; o.kind = "w"; return human(x, y, t, o); }

// ── الأوضة والعفش ──────────────────────────────────────
function room(t, night) {
  var s = '<rect x="-300" y="-300" width="960" height="1300" fill="url(#' + (night ? "wallN" : "wall") + ')"/>' +
    '<rect x="-300" y="470" width="960" height="500" fill="url(#floor)"/><path d="M-300 470 H660" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = 0; i < 9; i++) s += '<path d="M' + (-300 + i * 120) + ' 470 L' + (-420 + i * 150) + ' 900" stroke="#8b5c38" stroke-width="2" opacity=".5"/>';
  for (var j = 0; j < 14; j++) s += '<circle cx="' + (-280 + j * 70) + '" cy="' + (150 + (j % 2) * 35) + '" r="3" fill="' + (night ? "#5a4d74" : "#e8cfae") + '"/>';
  // شباك بستارة بتتحرك
  var sw = Math.sin(t * 1.3) * 5;
  s += '<rect x="34" y="150" width="110" height="140" rx="4" fill="' + (night ? "#1d2a52" : "url(#skyS)") + '" stroke="' + INK + '" stroke-width="4"/>' +
       (night ? '<circle cx="110" cy="185" r="12" fill="#f4f0d8"/><circle cx="116" cy="181" r="11" fill="#1d2a52"/>' : '<circle cx="118" cy="182" r="14" fill="#ffd862"/>') +
       '<path d="M89 150 V290 M34 220 H144" stroke="' + INK + '" stroke-width="3"/>' +
       '<path d="M26 144 Q' + f(40 + sw) + ' 220 ' + f(30 + sw) + ' 300 L52 300 Q' + f(58 + sw * 0.6) + ' 220 52 144 Z" fill="#e57d6e" stroke="' + INK + '" stroke-width="2.5"/>' +
       '<path d="M152 144 Q' + f(138 + sw) + ' 220 ' + f(148 + sw) + ' 300 L126 300 Q' + f(120 + sw * 0.6) + ' 220 126 144 Z" fill="#e57d6e" stroke="' + INK + '" stroke-width="2.5"/>' +
       '<rect x="20" y="138" width="138" height="8" rx="3" fill="#8a5a3a" stroke="' + INK + '" stroke-width="2"/>';
  // برواز فيه قلب
  s += '<rect x="214" y="170" width="70" height="56" fill="#fff6e8" stroke="' + INK + '" stroke-width="4"/>' + heart(249, 202, 0.8 + 0.05 * Math.sin(t * 3), RED);
  // زرعة
  s += '<path d="M318 470 L324 430 H352 L358 470 Z" fill="#c4683c" stroke="' + INK + '" stroke-width="2.5"/>';
  for (var k = 0; k < 5; k++) { var a = -1.9 + k * 0.45 + Math.sin(t * 1.5 + k) * 0.06; s += '<path d="M338 430 Q' + f(338 + Math.cos(a) * 30) + ' ' + f(430 + Math.sin(a) * 40) + ' ' + f(338 + Math.cos(a) * 46) + ' ' + f(430 + Math.sin(a) * 62) + '" stroke="#4f8a46" stroke-width="7" fill="none" stroke-linecap="round"/>'; }
  return s;
}
function sofa(x, y, w) {
  w = w || 270; var h = w / 2;
  return '<g transform="' + T(x, y) + '"><rect x="' + (-h) + '" y="-130" width="' + w + '" height="90" rx="22" fill="url(#sofa)" stroke="' + INK + '" stroke-width="3.5"/>' +
    '<rect x="' + (-h + 16) + '" y="-74" width="' + (w - 32) + '" height="30" rx="10" fill="#e0776d" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M0 -72 V-44" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<rect x="' + (-h - 12) + '" y="-96" width="32" height="74" rx="14" fill="#c95752" stroke="' + INK + '" stroke-width="3.5"/><rect x="' + (h - 20) + '" y="-96" width="32" height="74" rx="14" fill="#c95752" stroke="' + INK + '" stroke-width="3.5"/>' +
    '<rect x="' + (-h + 4) + '" y="-44" width="' + (w - 8) + '" height="30" rx="6" fill="#a8423f" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="' + (-h + 10) + '" y="-14" width="8" height="14" fill="#5a3a26"/><rect x="' + (h - 18) + '" y="-14" width="8" height="14" fill="#5a3a26"/></g>';
}
function sofaFront(x, y, w) {   // الجزء اللي قدام الشخص القاعد (المسند والقاعدة)
  w = w || 270; var h = w / 2;
  return '<g transform="' + T(x, y) + '"><rect x="' + (-h - 12) + '" y="-96" width="32" height="74" rx="14" fill="#c95752" stroke="' + INK + '" stroke-width="3.5"/><rect x="' + (h - 20) + '" y="-96" width="32" height="74" rx="14" fill="#c95752" stroke="' + INK + '" stroke-width="3.5"/></g>';
}
function tvSet(x, y, t, s) {
  var c = ["#7fc8ff", "#ffd27a", "#9fe0a8", "#f6a5c0"][Math.floor(t * 1.5) % 4], fl = 0.75 + 0.25 * Math.sin(t * 13);
  return G(T(x, y, s || 1), '<circle cx="0" cy="-60" r="120" fill="url(#tvglow)" opacity="' + f3(fl) + '"/><rect x="-62" y="-104" width="124" height="80" rx="6" fill="#1d1d22" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="-55" y="-97" width="110" height="66" rx="3" fill="' + c + '" opacity="' + f3(fl) + '"/><rect x="-55" y="-97" width="110" height="66" fill="url(#shine)"/>' +
    '<rect x="-36" y="-24" width="72" height="24" fill="#7a5235" stroke="' + INK + '" stroke-width="3"/>');
}
function newspaper(x, y, t) {
  var fl = Math.sin(t * 2) * 2;
  return G(T(x, y), '<path d="M-38 -30 L0 ' + f(-34 + fl) + ' L38 -30 L36 26 L0 ' + f(22 + fl) + ' L-36 26 Z" fill="#f4f1ea" stroke="' + INK + '" stroke-width="2.5"/><path d="M0 ' + f(-34 + fl) + ' V' + f(22 + fl) + '" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<path d="M-30 -20 H-6 M-30 -12 H-8 M-30 -4 H-6 M-30 4 H-10 M6 -20 H30 M8 -12 H30 M6 -4 H28 M8 4 H30 M6 12 H24" stroke="#9a958a" stroke-width="2.4"/><rect x="-30" y="10" width="20" height="10" fill="#c8c2b5"/>');
}
function qm(x, y, t, s, col) { var r = Math.sin(t * 2.4 + x) * 10, k = 1 + 0.1 * Math.sin(t * 4 + x); return '<text transform="' + T(x, y, (s || 1) * k, r) + '" text-anchor="middle" font-family="Noto Sans Arabic" font-weight="900" font-size="54" fill="' + (col || "#ffcf3f") + '" stroke="' + INK + '" stroke-width="3" paint-order="stroke">؟</text>'; }
function txt(text, x, y, size, col, op, weight) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" font-family="Noto Sans Arabic" font-weight="' + (weight || 800) + '" font-size="' + (size || 22) + '" fill="' + (col || INK) + '" opacity="' + (op == null ? 1 : f3(op)) + '">' + text + '</text>'; }
function sign(text, x, y, u, u0, col, size) {   // لافتة بتنط وتظهر
  var k = pop((u - u0) / 0.8); if (k <= 0) return ""; size = size || 22; var w = text.length * size * 0.55 + 34;
  return G(T(x, y, k, Math.sin(u * 2) * 1.5), '<rect x="' + f(-w / 2) + '" y="' + f(-size * 0.95) + '" width="' + f(w) + '" height="' + f(size * 1.6) + '" rx="' + f(size * 0.6) + '" fill="' + (col || "#fff") + '" stroke="' + INK + '" stroke-width="3"/>' + txt(text, 0, size * 0.32, size, INK));
}
function dots(bg, t, col) { var s = '<rect x="-300" y="-300" width="960" height="1300" fill="url(#' + bg + ')"/>'; for (var i = 0; i < 40; i++) { var x = -60 + hash(i) * 480, y = ((hash(i + 7) * 760 - t * (10 + hash(i) * 14)) % 760 + 760) % 760 - 60; s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(2 + hash(i + 3) * 4) + '" fill="' + (col || "#fff") + '" opacity=".45"/>'; } return s; }
function bird(x, y, t) { var hop = Math.abs(Math.sin(t * 5)) * 6, wg = Math.sin(t * 14) * 5; return G(T(x, y - hop), '<ellipse cx="0" cy="0" rx="13" ry="10" fill="#6aa6d8" stroke="' + INK + '" stroke-width="2.2"/><circle cx="9" cy="-7" r="7" fill="#6aa6d8" stroke="' + INK + '" stroke-width="2.2"/><circle cx="11" cy="-8" r="1.6" fill="' + INK + '"/><path d="M16 -7 L22 -5 L16 -3 Z" fill="#f2a23a" stroke="' + INK + '" stroke-width="1.2"/><path d="M-4 -3 Q-12 ' + f(-10 - wg) + ' -18 ' + f(-4 - wg) + '" fill="#4f8cc0" stroke="' + INK + '" stroke-width="2"/><path d="M-3 9 V14 M3 9 V14" stroke="#f2a23a" stroke-width="2"/>'); }
function sugarCube(x, y, s) { return '<g transform="' + T(x, y, s || 1) + '"><rect x="-9" y="-9" width="18" height="18" rx="2" fill="#fffefa" stroke="' + INK + '" stroke-width="2"/><path d="M-9 -9 L-4 -13 H13 L9 -9 M13 -13 V5 L9 9" fill="#ece7dc" stroke="' + INK + '" stroke-width="2"/></g>'; }
function teacup(x, y, t, s) {
  var st = "";
  for (var i = 0; i < 3; i++) { var k = (t * 0.6 + i / 3) % 1, xx = -14 + i * 14 + Math.sin(t * 2 + i) * 5; st += '<path d="M' + f(xx) + ' ' + f(-58 - k * 60) + ' q8 -12 0 -24 q-8 -12 0 -24" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + f3((1 - k) * 0.8) + '"/>'; }
  return G(T(x, y, s || 1), '<ellipse cx="0" cy="6" rx="84" ry="16" fill="#e8e1d4" stroke="' + INK + '" stroke-width="3"/>' + st +
    '<path d="M54 -40 C92 -40 92 0 50 -4" stroke="' + INK + '" stroke-width="14" fill="none"/><path d="M54 -40 C92 -40 92 0 50 -4" stroke="#f4efe6" stroke-width="8" fill="none"/>' +
    '<path d="M-60 -56 H60 Q58 0 0 2 Q-58 0 -60 -56 Z" fill="url(#cup)" stroke="' + INK + '" stroke-width="3.5"/><ellipse cx="0" cy="-56" rx="60" ry="12" fill="url(#tea)" stroke="' + INK + '" stroke-width="3"/>' + heart(0, -22, 0.9, RED));
}
function wrench(x, y, r, s) { return G(T(x, y, s || 1, r), '<rect x="-5" y="0" width="10" height="56" rx="4" fill="#9aa3ad" stroke="' + INK + '" stroke-width="2.5"/><path d="M-13 -2 A14 14 0 1 1 13 -2 L6 -2 L6 -14 L-6 -14 L-6 -2 Z" fill="#9aa3ad" stroke="' + INK + '" stroke-width="2.5"/>'); }
function bag(x, y, col, s) { return G(T(x, y, s || 1), '<path d="M-10 -40 Q0 -58 10 -40" stroke="' + INK + '" stroke-width="3" fill="none"/><path d="M-20 -40 H20 L24 0 H-24 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="3"/><path d="M-20 -40 H20 L24 0 H-24 Z" fill="url(#shine)"/>'); }
function clockW(x, y, r, t, sp) {
  var a1 = t * (sp || 1) * 60, a2 = t * (sp || 1) * 5;
  return G(T(x, y), '<circle r="' + r + '" fill="#fffaf0" stroke="' + INK + '" stroke-width="4"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var a = i * Math.PI / 6; return '<circle cx="' + f(Math.cos(a) * r * 0.8) + '" cy="' + f(Math.sin(a) * r * 0.8) + '" r="' + f(r * 0.05) + '" fill="' + INK + '"/>'; }).join("") +
    '<path d="M0 0 V' + f(-r * 0.7) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" transform="rotate(' + f(a1) + ')"/><path d="M0 0 V' + f(-r * 0.45) + '" stroke="' + RED + '" stroke-width="4" stroke-linecap="round" transform="rotate(' + f(a2) + ')"/><circle r="4" fill="' + INK + '"/>');
}
function phoneBig(x, y, t, s, inner) {
  return G(T(x, y, s || 1), '<rect x="-60" y="-110" width="120" height="220" rx="18" fill="#22252b" stroke="' + INK + '" stroke-width="3.5"/><rect x="-52" y="-96" width="104" height="186" rx="8" fill="#eef3f8"/><rect x="-16" y="-104" width="32" height="5" rx="2.5" fill="#444"/>' + (inner || ""));
}
function msgBubble(x, y, text, mine, k) { if (k <= 0) return ""; var w = text.length * 9 + 26; return G(T(x, y, k), '<rect x="' + f(-w / 2) + '" y="-15" width="' + f(w) + '" height="30" rx="14" fill="' + (mine ? "#5d84b5" : "#ffffff") + '" stroke="' + INK + '" stroke-width="2"/>' + txt(text, 0, 6, 15, mine ? "#fff" : INK)); }
function brain(x, y, t, s) {
  var gl = 0.5 + 0.4 * Math.sin(t * 3);
  return G(T(x, y, s || 1), '<circle r="110" fill="url(#pinkglow)" opacity="' + f3(gl) + '"/><path d="M-70 10 C-95 -10 -85 -60 -50 -65 C-45 -95 0 -100 10 -78 C30 -100 80 -85 75 -50 C100 -35 95 10 70 20 C70 50 30 60 10 45 C-10 62 -60 55 -60 30 C-75 30 -80 18 -70 10 Z" fill="#f6a6bb" stroke="' + INK + '" stroke-width="4"/>' +
    '<path d="M0 -78 C-10 -50 10 -30 0 0 C-8 20 10 35 10 45 M-50 -65 C-40 -45 -60 -30 -40 -15 M40 -82 C45 -60 30 -50 50 -35 M-60 10 C-40 0 -30 20 -10 10 M30 0 C45 15 60 0 70 20" stroke="#c9627e" stroke-width="3.5" fill="none" stroke-linecap="round"/>');
}
function ecg(x0, x1, y, t, col, ph, amp) {   // خط نبض القلب بيجري
  var d = "", sp = 90;
  for (var x = x0; x <= x1; x += 3) { var p = ((x - t * sp + ph) % 90 + 90) % 90, v = 0;
    if (p > 40 && p < 46) v = -(p - 40) * 6; else if (p >= 46 && p < 52) v = -36 + (p - 46) * 10; else if (p >= 52 && p < 56) v = 24 - (p - 52) * 6;
    d += (x === x0 ? "M" : " L") + f(x) + " " + f(y + v * (amp || 1)); }
  return '<path d="' + d + '" stroke="' + col + '" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
}
function bench(x, y) { return G(T(x, y), '<rect x="-120" y="-62" width="240" height="12" rx="4" fill="#a8743f" stroke="' + INK + '" stroke-width="3"/><rect x="-120" y="-96" width="240" height="12" rx="4" fill="#a8743f" stroke="' + INK + '" stroke-width="3"/><rect x="-120" y="-80" width="240" height="10" rx="4" fill="#a8743f" stroke="' + INK + '" stroke-width="3"/><path d="M-100 -50 V0 M100 -50 V0" stroke="#3a3a40" stroke-width="7"/>'); }
function park(t, sky) { var s = '<rect x="-300" y="-300" width="960" height="1300" fill="url(#' + (sky || "skyS") + ')"/>' + clouds(t, 12, 130, 3, 0.85, 0.7) + '<rect x="-300" y="470" width="960" height="500" fill="#8cbf5f"/><path d="M-300 470 H660" stroke="#5e8f3c" stroke-width="4"/>'; for (var i = 0; i < 40; i++) { var x = -200 + i * 20, sw = Math.sin(t * 2 + i) * 3; s += '<path d="M' + x + ' ' + (490 + (i % 3) * 30) + ' q' + f(sw) + ' -8 ' + f(sw * 1.5) + ' -14" stroke="#5e8f3c" stroke-width="2" fill="none"/>'; } return s; }

// ── المشاهد ──────────────────────────────────────────
var SY = 470;   // مستوى الأرض
function couchScene(t, zo, wo, night) {   // زيزو والزوجة قاعدين على الكنبة
  zo = zo || {}; wo = wo || {}; zo.sit = wo.sit = true; zo.s = wo.s = zo.s || 1.08;
  return sofa(180, SY) + zizo(116, SY + 2, t, zo) + wife(246, SY + 2, t, wo) + sofaFront(180, SY);
}

// 0: الكنبة، زيزو بيقرا الجرنال والزوجة باصاله ومبتسمة
shot(0, camPush(180, 340, 1.02, 1.14), function (u, d, t) {
  return room(t) + couchScene(t, { mood: "n", look: 0.3, aL: [-32, 40, -15, 26], aR: [32, 40, 15, 26], handsFront: true, prop: function (hx, hy) { return newspaper(0, hy - 2, t); } }, { mood: "love", look: -0.8, tilt: -6 }) +
    floatHearts(t, 260, 270, 4, 50) + sign("ولا كلمة", 118, 210, u, 2.0, "#fff", 18);
});
// 1: علامات استفهام فوق دماغها، ونقط طالعة من دماغه
shot(1, camPush(185, 300, 1.3, 1.45), function (u, d, t) {
  var s = room(t) + couchScene(t, { mood: "n", look: 0.2, aL: [-32, 40, -15, 26], aR: [32, 40, 15, 26], handsFront: true, prop: function (hx, hy) { return newspaper(0, hy - 2, t); } }, { mood: "o", look: -0.6 });
  s += qm(232, 200, t, 0.9) + qm(270, 180, t + 1, 0.7, "#ff9ec0");
  for (var i = 0; i < 3; i++) { var k = clamp((u - 1.8 - i * 0.25) / 0.4); if (k > 0) s += '<circle cx="' + f(130 + i * 10) + '" cy="' + f(225 - i * 18) + '" r="' + f((4 + i * 3) * pop(k)) + '" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; }
  var kb = pop((u - 2.6) / 0.6); if (kb > 0) s += G(T(160, 160, kb), '<ellipse rx="34" ry="24" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + heart(0, 6, 0.9 + 0.1 * Math.sin(t * 6), RED));
  return s;
});
// 2: عدسة مكبرة بتعدي على تفاصيل صغيرة
shot(2, camPush(180, 340, 1, 1.08), function (u, d, t) {
  var s = dots("pinkbg", t), mx = lerp(40, 320, ease(u / d)), my = 360 + Math.sin(u * 2) * 20;
  s += teacup(80, 400, t, 0.55) + G(T(180, 380), face(0, 0, 36, t, { kind: "w", mood: "love" })) + G(T(290, 400), '<path d="M-26 10 C-30 -20 -10 -30 0 -10 C10 -30 30 -20 26 10 C20 30 -20 30 -26 10 Z" fill="' + SKIN_M + '" stroke="' + INK + '" stroke-width="3"/>' + heart(0, -4, 0.6, RED));
  s += sign("التفاصيل الصغيرة", 180, 250, u, 0.6, "#fff4b8", 20);
  s += '<g transform="' + T(mx, my) + '"><circle r="56" fill="#fff" opacity=".25"/><circle r="56" fill="none" stroke="' + INK + '" stroke-width="9"/><circle r="56" fill="none" stroke="#c9a04e" stroke-width="5"/><path d="M40 40 L84 84" stroke="' + INK + '" stroke-width="16" stroke-linecap="round"/><path d="M40 40 L84 84" stroke="#6b4a2a" stroke-width="10" stroke-linecap="round"/><path d="M-30 -24 A38 38 0 0 1 -8 -40" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
  return s;
});
// 3: الاتنين واقفين بجسمهم كامل، ماسكين إيدين بعض وعيونهم في عيون بعض، وعداد ثواني
shot(3, camPush(180, 380, 1, 1.1), function (u, d, t) {
  var s = dots("pinkbg", t * 0.5, "#ffd0dc") + '<rect x="-300" y="560" width="960" height="500" fill="#e9a9b5"/><path d="M-300 560 H660" stroke="' + INK + '" stroke-width="3"/>';
  s += '<ellipse cx="180" cy="566" rx="120" ry="10" fill="#000" opacity=".12"/>';
  s += zizo(112, 560, t, { s: 1.2, mood: "happy", look: 1, tilt: 6, aR: [22, 30, 31, 44] }) + wife(248, 560, t + 0.3, { s: 1.2, mood: "happy", look: -1, tilt: -6, aL: [-22, 30, -31, 44] });
  s += heart(180, 404, 0.7 + 0.1 * Math.sin(t * 6), PINK);
  var p = clamp((u - 0.8) / 1.2);
  if (p > 0) { s += '<path d="M126 318 Q180 ' + f(300 - 10 * p) + ' ' + f(lerp(126, 234, p)) + ' 318" stroke="#ff6f9a" stroke-width="4" fill="none" stroke-dasharray="8 7" stroke-dashoffset="' + f(-t * 30) + '"/>'; s += sparkle(180, 290, t, "#ffcf3f", 5); }
  s += floatHearts(t, 180, 270, 3, 40);
  var kc = pop((u - 1.5) / 0.6);
  if (kc > 0) s += G(T(180, 222, kc * 0.7), clockW(0, 0, 36, t, 2) + '<rect x="-48" y="46" width="96" height="32" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + txt(Math.min(9, Math.floor(clamp((u - 1.5) / (d - 1.8)) * 9 + 1)) + " ثواني", 0, 69, 17, INK));
  s += sign("وقت أطول", 180, 615, u, 3.6, "#fff4b8", 20);
  return s;
});
// 4: معلقة سكر واحدة في الشاي، وإيد زيزو بتقلّب
shot(4, camPush(180, 360, 1.05, 1.18), function (u, d, t) {
  var s = dots("pinkbg", t, "#fff"), fall = clamp((u - 2.0) / 0.6), cubeY = lerp(160, 330, fall * fall);
  s += teacup(180, 440, t, 1.15);
  if (fall < 1) s += sugarCube(180 + Math.sin(u * 3) * 4, cubeY, 1.2);
  if (fall >= 1 && u < 3.4) s += '<circle cx="180" cy="372" r="' + f(10 + (u - 2.6) * 50) + '" fill="none" stroke="#f3d6b0" stroke-width="3" opacity="' + f3(clamp(1 - (u - 2.6) / 0.8)) + '"/>';
  var ang = u > 2.8 ? Math.sin((u - 2.8) * 6) * 18 : 0;
  s += G(T(196, 360, 1, 18 + ang), '<rect x="-3" y="-120" width="6" height="110" rx="3" fill="#c9ccd1" stroke="' + INK + '" stroke-width="2"/><ellipse cx="0" cy="-125" rx="10" ry="7" fill="#c9ccd1" stroke="' + INK + '" stroke-width="2"/>' +
    '<path d="M-14 -150 C-30 -150 -34 -110 -14 -104 L20 -104 C34 -110 30 -150 14 -150 Z" fill="' + SKIN_M + '" stroke="' + INK + '" stroke-width="3"/><path d="M-30 -150 L-40 -230 H40 L30 -150 Z" fill="' + SHIRT + '" stroke="' + INK + '" stroke-width="3"/>');
  var kb = pop((u - 2.7) / 0.6);
  if (kb > 0) s += G(T(84, 230, kb), '<circle r="34" fill="#ffcf3f" stroke="' + INK + '" stroke-width="3"/>' + txt("١", 0, 14, 38, INK, 1, 900));
  s += sign("معلقة واحدة", 180, 560, u, 3.4, "#fff", 20);
  return s;
});
// 5: هي بتشاور على عصفورة وهو بيلتفت، وبعدين معمل الحب
function lab(t, u) {
  var s = park(t) + '<rect x="40" y="230" width="280" height="240" fill="#f2efe8" stroke="' + INK + '" stroke-width="4"/><path d="M30 230 H330 L300 196 H60 Z" fill="#d9675f" stroke="' + INK + '" stroke-width="4"/>';
  for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++) s += '<rect x="' + (62 + c * 64) + '" y="' + (290 + r * 70) + '" width="42" height="44" fill="url(#skyS)" stroke="' + INK + '" stroke-width="3"/>';
  s += '<rect x="150" y="410" width="60" height="60" fill="#8a5a3a" stroke="' + INK + '" stroke-width="3"/>';
  s += G(T(180, 254), '<rect x="-92" y="-18" width="184" height="36" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + txt("معمل الحب", 14, 9, 20, RED, 1, 900) + heart(-66, 2, 0.6 + 0.06 * Math.sin(t * 6), RED));
  for (var k = 0; k < 2; k++) { var a = Math.sin(t * 1.5 + k * 2) * 25, x = k ? 300 : 60; s += G(T(x, 280, 1, (k ? 180 : 0) + a), '<rect x="0" y="-8" width="28" height="16" rx="3" fill="#555" stroke="' + INK + '" stroke-width="2"/><circle cx="28" cy="0" r="5" fill="#9fd8ff" stroke="' + INK + '" stroke-width="2"/><circle cx="6" cy="-3" r="2" fill="' + (Math.sin(t * 6) > 0 ? "#ff3b3b" : "#600") + '"/>'); }
  return s;
}
shot(5, function (u, d) { return u < d * 0.48 ? [180, 330, 1.05 + 0.08 * u / (d * 0.48)] : [180, 340, lerp(1.25, 1.0, ease((u - d * 0.48) / (d * 0.52)))]; }, function (u, d, t) {
  if (u < d * 0.48) {
    var turned = u > 1.1;
    return room(t) + bird(110, 222, t) + '<rect x="30" y="232" width="118" height="8" fill="#8a5a3a" stroke="' + INK + '" stroke-width="2"/>' +
      couchScene(t, { mood: turned ? "happy" : "n", look: turned ? -1 : 0.3, aL: [-34, 34, -30, 66] }, { mood: "happy", look: -1, aL: [-30, -10, -58, -34] }) + sign("بص!", 250, 200, u, 0.3, "#fff", 18);
  }
  return lab(t, u) + sign("جون جوتمان", 180, 560, u, d * 0.55, "#fff4b8", 20);
});
// 6: بيصلّح الحنفية، وبعدين بيشيل الشنط
shot(6, function (u, d) { return u < d * 0.55 ? [180, 330, 1.12] : [lerp(150, 210, (u - d * 0.55) / (d * 0.45)), 330, 1.05]; }, function (u, d, t) {
  if (u < d * 0.55) {
    var fixed = u > d * 0.4, s = '<rect x="-300" y="-300" width="960" height="1300" fill="#dfeef0"/>';
    for (var i = 0; i < 10; i++) for (var j = 0; j < 16; j++) s += '<rect x="' + (i * 40 - 20) + '" y="' + (j * 40) + '" width="40" height="40" fill="none" stroke="#c4dadd" stroke-width="2"/>';
    s += '<rect x="-20" y="380" width="400" height="300" fill="#b98a5e" stroke="' + INK + '" stroke-width="4"/><rect x="-20" y="372" width="400" height="16" fill="#e6e1d8" stroke="' + INK + '" stroke-width="3"/><path d="M60 380 Q110 430 160 380" fill="#cfd8dc" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M110 372 V300 H150 V318" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M110 372 V300 H150 V318" stroke="#c9ccd1" stroke-width="10" fill="none" stroke-linecap="round"/>';
    if (!fixed) { var k = (t * 1.6) % 1; s += '<path d="M150 ' + f(326 + k * 50) + ' q-5 8 0 12 q5 -4 0 -12 Z" fill="#6ec6ff" stroke="' + INK + '" stroke-width="1.5" opacity="' + f3(1 - k * 0.6) + '"/>'; }
    else s += check(110, 250, u, d * 0.4, 1);
    s += zizo(250, 520, t, { mood: fixed ? "happy" : "n", look: -0.8, aL: [-40, 0, -70, -8], prop: function (hx, hy, lx, ly) { return wrench(lx - 4, ly - 4, -110 + Math.sin(t * 8) * 25, 0.9); } });
    return s;
  }
  return park(t) + city(t, 470, 120, "#c9c2d6", "#fff6c8", 3) + '<rect x="-300" y="470" width="960" height="500" fill="#d8d2c4"/>' +
    wife(110, 560, t, { mood: "love", look: 0.8, walk: true }) + zizo(240, 560, t, { mood: "happy", look: -0.5, walk: true, aL: [-26, 34, -26, 66], aR: [26, 34, 26, 66], prop: function (hx, hy, lx, ly) { return bag(hx + 4, hy + 34, "#f2b632", 1) + bag(lx - 4, ly + 34, "#6fb38a", 1); } });
});
// 7: لغات الحب: كتاب بقلب وخمس فقاعات
var LOVE_ICONS = [
  function () { return '<path d="M-16 -12 H16 Q22 -12 22 -6 V8 Q22 14 16 14 H-2 L-12 22 V14 H-16 Q-22 14 -22 8 V-6 Q-22 -12 -16 -12 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + heart(0, 4, 0.5, RED); },
  function (t) { return clockW(0, 0, 20, t, 1); },
  function () { return '<rect x="-18" y="-8" width="36" height="28" fill="#e2405a" stroke="' + INK + '" stroke-width="2.5"/><rect x="-21" y="-16" width="42" height="10" fill="#f26a80" stroke="' + INK + '" stroke-width="2.5"/><path d="M0 -16 V20" stroke="#ffcf3f" stroke-width="5"/><path d="M0 -16 C-12 -30 -18 -18 0 -16 C12 -30 18 -18 0 -16" fill="#ffcf3f" stroke="' + INK + '" stroke-width="2"/>'; },
  function (t) { return wrench(0, -14, 35 + Math.sin(t * 5) * 10, 0.55); },
  function () { return '<path d="M-14 20 V-6 C-14 -10 -8 -10 -8 -6 V-16 C-8 -21 -2 -21 -2 -16 V-18 C-2 -23 4 -23 4 -18 V-14 C4 -19 10 -19 10 -14 V4 C14 0 19 2 16 8 L8 20 Z" fill="' + SKIN_W + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
];
var LOVE_COL = ["#ffb3c7", "#b9e0ff", "#ffe08a", "#c6ecb8", "#f7c6a8"];
shot(7, camPush(180, 340, 1.02, 1.1), function (u, d, t) {
  var s = dots("lilac", t);
  s += G(T(180, 360, 1 + 0.03 * Math.sin(t * 2)), '<path d="M-80 -60 Q-40 -76 0 -60 Q40 -76 80 -60 V60 Q40 44 0 60 Q-40 44 -80 60 Z" fill="#fff6e8" stroke="' + INK + '" stroke-width="4"/><path d="M0 -60 V60" stroke="' + INK + '" stroke-width="3"/>' + heart(-40, 6, 1.4 + 0.1 * Math.sin(t * 5), RED) + heart(40, 6, 1.4 + 0.1 * Math.sin(t * 5 + 1), PINK));
  s += sign("لغات الحب", 180, 250, u, 0.8, "#fff4b8", 22);
  for (var i = 0; i < 5; i++) { var k = pop((u - 2.4 - i * 0.22) / 0.6); if (k <= 0) continue; var a = -Math.PI / 2 + (i - 2) * 0.62 + Math.PI, x = 180 + Math.cos(a) * 140, y = 380 - Math.sin(a) * 130 + Math.sin(t * 2 + i) * 4;
    s += G(T(x, y + 110, k), '<circle r="30" fill="' + LOVE_COL[i] + '" stroke="' + INK + '" stroke-width="3"/>' + txt(["١", "٢", "٣", "٤", "٥"][i], 0, 12, 30, INK, 1, 900)); }
  s += txt("جاري تشابمان", 180, 214, 15, "#5a4a7a", clamp((u - 0.8) / 0.5), 700);
  return s;
});
// 8: الخمس لغات بتنور واحدة واحدة مع الكلام
var LOVE_NAMES = ["الكلام الحلو", "الوقت مع بعض", "الهدايا", "الخدمة", "اللمسة"], LOVE_FR = [0, 0.245, 0.49, 0.673, 0.837];
shot(8, camPush(180, 345, 1, 1.05), function (u, d, t) {
  var s = dots("lilac", t);
  for (var i = 0; i < 5; i++) {
    var at = wordAt(8, LOVE_FR[i]), on = u >= at, k = on ? pop((u - at) / 0.5) : 0.9, y = 170 + i * 88;
    s += G(T(180, y, on ? k : 0.92), '<rect x="-140" y="-34" width="280" height="68" rx="20" fill="' + (on ? LOVE_COL[i] : "#ece6f6") + '" stroke="' + INK + '" stroke-width="3" opacity="' + (on ? 1 : 0.55) + '"/>' +
      G(T(100, 0), (on ? '<circle r="30" fill="#fff" opacity=".7"/>' : '') + LOVE_ICONS[i](t)) + txt(LOVE_NAMES[i], -22, 9, 22, INK, on ? 1 : 0.4, 800) + (on && u - at < 1.2 ? sparkle(-120, -20, t, "#fff", 3) : ""));
  }
  return s;
});
// 9: بيقول بحبك بإيده: قلب طالع من إيده، وبقه مقفول
shot(9, camPush(180, 330, 1.05, 1.18), function (u, d, t) {
  var s = dots("pinkbg", t), rise = ease(clamp((u - 0.8) / 1.6));
  s += zizo(180, 560, t, { mood: "shut", look: 0, aR: [40, 10, 34, -40], aL: [-34, 34, -30, 66] });
  s += '<circle cx="240" cy="' + f(330 - rise * 90) + '" r="' + f(40 + 6 * Math.sin(t * 6)) + '" fill="url(#pinkglow)"/>' + heart(240, 330 - rise * 90, 2.0 + 0.15 * Math.sin(t * 7), RED) + sparkle(240, 300 - rise * 90, t, "#ffcf3f", 4);
  var kx = pop((u - 2.3) / 0.6);
  if (kx > 0) s += G(T(100, 220, kx), '<path d="M-38 -24 H38 Q46 -24 46 -16 V12 Q46 20 38 20 H-6 L-20 32 V20 H-38 Q-46 20 -46 12 V-16 Q-46 -24 -38 -24 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + txt("...", 0, 6, 26, "#888") + '<path d="M-30 -14 L30 12 M30 -14 L-30 12" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>');
  s += sign("بإيده", 240, 470, u, 1.8, "#fff4b8", 20);
  return s;
});
// 10: إيده على كتفها وهما قاعدين قدام التلفزيون
shot(10, camPan(165, 195, 350, 1.1), function (u, d, t) {
  var hug = ease(clamp((u - 1.2) / 0.9)), s = room(t, true);
  s += sofa(130, SY, 240) + wife(186, SY + 2, t, { sit: true, s: 1.05, mood: "love", look: 0.8, tilt: hug * -8 }) +
       zizo(78, SY + 2, t, { sit: true, s: 1.05, mood: "happy", look: 0.9, aR: [lerp(34, 40, hug), lerp(34, -30, hug), lerp(30, 80, hug), lerp(66, -10, hug)] }) + sofaFront(130, SY, 240);
  s += '<rect x="282" y="470" width="90" height="40" fill="#7a5235" stroke="' + INK + '" stroke-width="3"/>' + tvSet(318, 474, t, 0.62);
  if (hug > 0.9) s += heart(132, 250, 0.8 + 0.12 * Math.sin(t * 6), PINK) + sparkle(132, 240, t, "#ffd2e2", 3);
  return s;
});
// 11: الأوكسيتوسين: جسم بينوّر ومكعبات صغيرة بتتحرك
function molecule(x, y, s, rot, op) { var p = ""; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; p += (i ? " L" : "M") + f(Math.cos(a) * 12) + " " + f(Math.sin(a) * 12); } return G(T(x, y, s, rot), '<path d="' + p + ' Z" fill="none" stroke="#ffd2e2" stroke-width="3"/><circle cx="12" cy="0" r="3.5" fill="#ff9ec0"/><circle cx="-12" cy="0" r="3.5" fill="#9fd8ff"/>', ' opacity="' + f3(op) + '"'); }
shot(11, camPush(180, 340, 1, 1.12), function (u, d, t) {
  var s = '<rect x="-300" y="-300" width="960" height="1300" fill="url(#deep)"/>' + stars(t);
  s += '<g opacity=".95"><circle cx="180" cy="210" r="52" fill="#2d3a6e" stroke="#9fd8ff" stroke-width="3"/><path d="M90 560 C90 380 120 300 180 290 C240 300 270 380 270 560 Z" fill="#2d3a6e" stroke="#9fd8ff" stroke-width="3"/></g>';
  var g = 0.6 + 0.4 * Math.sin(t * 4);
  s += '<circle cx="180" cy="380" r="' + f(70 + 10 * g) + '" fill="url(#pinkglow)"/>' + heart(180, 384, 1.8 + 0.2 * g, PINK);
  for (var i = 0; i < 14; i++) { var k = (t * 0.25 + hash(i)) % 1, x = 110 + hash(i * 3) * 140 + Math.sin(t + i) * 10, y = 560 - k * 360; s += molecule(x, y, 0.7 + hash(i + 2) * 0.4, t * 40 + i * 30, Math.sin(k * Math.PI) * clamp((u - 0.6) / 0.6)); }
  s += sign("أوكسيتوسين", 180, 140, u, 2.3, "#ffd2e2", 22) + txt("هرمون الأمان", 180, 600, 20, "#ffd2e2", clamp((u - 3.4) / 0.5), 800);
  return s;
});
// 12: بيبص للساعة وهو قلقان، والموبايل بيهتز «وصلتي؟»
shot(12, camPush(180, 330, 1.02, 1.12), function (u, d, t) {
  var s = room(t, true) + clockW(260, 190, 44, t, 3);
  var ok = u > d * 0.72, vib = !ok && u > 1.0 ? Math.sin(t * 60) * 3 : 0;
  s += zizo(110, 560, t, { mood: ok ? "happy" : "worry", look: ok ? 0.4 : 0.9, aR: [30, 10, 14, -20], prop: function (hx, hy) { return phoneBig(hx + 4, hy - 4, t, 0.22); } });
  var kp = pop((u - 0.8) / 0.6);
  if (kp > 0) s += G(T(255 + vib, 400, kp * 0.95), phoneBig(0, 0, t, 1, msgBubble(10, -50, "وصلتي؟", true, pop((u - 1.0) / 0.5)) + msgBubble(-6, 0, "أيوه وصلت", false, pop((u - d * 0.72) / 0.5)) + (ok ? heart(30, 44, 0.9, RED) : "")));
  if (!ok && u > 1.0) s += '<path d="M200 300 q-8 8 0 16 M310 300 q8 8 0 16" stroke="' + INK + '" stroke-width="3" fill="none" opacity="' + f3(0.5 + 0.5 * Math.sin(t * 20)) + '"/>';
  return s;
});
// 13: بيقلّدها: هي تميل راسها فيميل زيها، وبعدين بيضحكوا سوا
shot(13, camPush(180, 330, 1.12, 1.24), function (u, d, t) {
  var wt = ease(clamp((u - 0.5) / 0.6)) * 14, zt = ease(clamp((u - 2.0) / 0.6)) * 14, laugh = u > d * 0.62;
  var s = room(t) + couchScene(t, { mood: laugh ? "laugh" : "n", look: 0.6, tilt: zt, aR: [10, 36, 30, 52] }, { mood: laugh ? "laugh" : "happy", look: -0.6, tilt: wt, aL: [-10, 36, -30, 52] });
  if (u > 2.2 && !laugh) s += '<path d="M150 200 Q180 180 210 200" stroke="#ff6f9a" stroke-width="3" fill="none" stroke-dasharray="6 6" stroke-dashoffset="' + f(-t * 30) + '"/><path d="M204 192 L212 201 L200 204" stroke="#ff6f9a" stroke-width="3" fill="none"/>';
  if (laugh) s += txt("هههه", 118, 200, 22, "#e2405a", 0.9, 900) + txt("هههه", 246, 196, 22, "#e2405a", 0.9, 900);
  s += sign("زيك بالظبط", 180, 140, u, 1.6, "#fff4b8", 18);
  return s;
});
// 14: المخ بيلمع، ومراية بتعكس صورتها
shot(14, camPush(180, 330, 1, 1.1), function (u, d, t) {
  var s = '<rect x="-300" y="-300" width="960" height="1300" fill="url(#deep)"/>' + stars(t) + brain(180, 230, t, 0.95);
  var km = pop((u - 1.0) / 0.7);
  if (km > 0) s += G(T(180, 450, km), '<ellipse rx="86" ry="110" fill="#8a5a3a" stroke="' + INK + '" stroke-width="4"/><ellipse rx="74" ry="98" fill="url(#mirror)" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M-40 -60 L-10 -86 M-50 -30 L-20 -56" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>' + face(-24, 10, 26, t, { kind: "w", mood: "love" }) + face(26, 10, 26, t, { kind: "m", mood: "love" }) + floatHearts(t, 0, 10, 2, 30));
  s += sign("المراية", 180, 345, u, 0.6, "#ffd2e2", 22) + sparkle(250, 170, t, "#ffd2e2", 4);
  return s;
});
// 15: جامعة، وتحت الاتنين قاعدين ساكتين على دكة
shot(15, camMove([180, 250, 1.15], [180, 380, 1.0]), function (u, d, t) {
  var s = park(t) + G(T(180, 330), '<path d="M-130 -20 L0 -80 L130 -20 Z" fill="#efe6d2" stroke="' + INK + '" stroke-width="4"/><rect x="-120" y="-20" width="240" height="120" fill="#f6efe0" stroke="' + INK + '" stroke-width="4"/>' +
    [-90, -45, 0, 45, 90].map(function (x) { return '<rect x="' + (x - 9) + '" y="-10" width="18" height="100" fill="#e3d8c0" stroke="' + INK + '" stroke-width="2.5"/>'; }).join("") + '<rect x="-140" y="100" width="280" height="14" fill="#d8ccb2" stroke="' + INK + '" stroke-width="3"/>' + '<circle cx="0" cy="-42" r="12" fill="#c9a04e" stroke="' + INK + '" stroke-width="2.5"/>');
  s += sign("دراسة", 180, 210, u, 0.8, "#fff4b8", 20) + tree(20, 470, t, 0.9) + tree(340, 470, t, 0.9);
  s += bench(180, 600) + zizo(128, 596, t, { sit: true, lap: true, s: 0.9, mood: "shut", look: 0.3, aL: [-12, 36, 8, 58], aR: [12, 36, -8, 58] }) + wife(232, 596, t, { sit: true, lap: true, s: 0.9, mood: "shut", look: -0.3, aL: [-12, 36, 8, 58], aR: [12, 36, -8, 58] });
  var kz = clamp((u - 2.8) / 0.5); if (kz > 0) s += txt("...", 180, 400, 34, "#5a5a5a", kz, 900);
  return s;
});
// 16: خطين نبض بيقربوا من بعض لحد ما يبقوا خط واحد
shot(16, camPush(180, 360, 1.0, 1.1), function (u, d, t) {
  var m = ease(clamp((u - 0.6) / (d * 0.6))), s = park(t, "dusk2");
  s += '<rect x="-300" y="470" width="960" height="500" fill="#6f8f58"/>' + bench(180, 600) +
       zizo(128, 596, t, { sit: true, lap: true, s: 0.9, mood: "love", look: 0.4, aR: [30, -10, 60, 2], aL: [-12, 36, 8, 58] }) + wife(232, 596, t, { sit: true, lap: true, s: 0.9, mood: "love", look: -0.4, tilt: -8, aL: [-12, 36, 8, 58], aR: [12, 36, -8, 58] });
  var y1 = lerp(200, 260, m), y2 = lerp(320, 260, m), ph2 = lerp(37, 0, m);
  s += '<rect x="20" y="160" width="320" height="200" rx="20" fill="#1d1f3a" opacity=".55"/>';
  s += ecg(30, 330, y1, t, "#7fc8ff", 0) + ecg(30, 330, y2, t, "#ff8fb1", ph2);
  var beat = Math.max(0, Math.sin(t * Math.PI * 2 * 1.2)), b2 = Math.max(0, Math.sin(t * Math.PI * 2 * 1.2 + lerp(1.4, 0, m)));
  s += heart(130, 410, 0.9 + 0.25 * beat, "#7fc8ff") + heart(230, 410, 0.9 + 0.25 * b2, PINK);
  if (m > 0.95) s += heart(180, 140, 1.4 + 0.2 * beat, RED) + sparkle(180, 130, t, "#ffe08a", 5);
  return s;
});
