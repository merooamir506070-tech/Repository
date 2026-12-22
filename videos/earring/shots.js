// أدوات عامة (من فيديوهات السكتش اللي قبل كده)
var STILL = {};
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.64 + 48; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function smooth(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
function tube(P, w, col) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || DRUG) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function bubble(text, x, y, k, sz, tx) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, '<path d="M' + f(-w / 2 + 14) + ' ' + f(-sz) + ' H' + f(w / 2 - 14) + ' Q' + f(w / 2) + ' ' + f(-sz) + ' ' + f(w / 2) + ' ' + f(-sz + 14) + ' V' + f(sz - 14) + ' Q' + f(w / 2) + ' ' + f(sz) + ' ' + f(w / 2 - 14) + ' ' + f(sz) + ' H' + f((tx || 0) + 14) + ' L' + f(tx || 0) + ' ' + f(sz + 26) + ' L' + f((tx || 0) - 4) + ' ' + f(sz) + ' H' + f(-w / 2 + 14) + ' Q' + f(-w / 2) + ' ' + f(sz) + ' ' + f(-w / 2) + ' ' + f(sz - 14) + ' V' + f(-sz + 14) + ' Q' + f(-w / 2) + ' ' + f(-sz) + ' ' + f(-w / 2 + 14) + ' ' + f(-sz) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, sz * 0.36, sz, INK, 800)); }
function zzz(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 4, y - p * 70, 20 + p * 22, col || BLUE, 900)); } return s; }
function hsh(i) { var x = Math.sin(i * 91.7 + 7.3) * 43758.5; return x - Math.floor(x); }
var METAL = "#c3c6ca", METALD = "#8d9196", DERM = "#f6d9c8", FAT = "#f3dc8e", EPI = "#efbfa2", GOLD = "#e0ae3c", GOLDD = "#b98722", BEAM = "#e0424b", SKINB = "#f2c7a6", SKINS = "#e3a98a", HAIRS = "#9a4f2c", HAIRS2 = "#6e3519", BLOUSE = "#8e4a63", BLOUSED = "#6f3349", MILK = "#fbfaf2";
function glow(x, y, r, k, col) { if (k <= 0) return ""; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + (col || ORANGE) + '" opacity="' + f(0.45 * clamp(k)) + '"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 0.55) + '" fill="#f6c453" opacity="' + f(0.7 * clamp(k)) + '"/>'; }
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
// خرم الحلق: مشهد لكل سطر (0 لـ22). العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمات مشتركة: قطاع شحمة الودن lobe()، والست (رقم ٣) بورتريه من الجنب woman()، والودن ear().
var XL = 150, XR = 490, CY = 560, OUT = "M150 -200 L150 760 C150 890 230 950 320 950 C410 950 490 890 490 760 L490 -200 Z";
// كارت اسم بخط إشارة للجزء
function ltag(px, py, x, y, text, col, k, sz) { return k <= 0 ? "" : op(clamp(k * 5), line(px, py, x, y, INK, 2.6) + circle(px, py, 7, col, false, 2)) + tag(text, x, y, k, col, sz); }
var LIN = "#f4b48f", LIND = "#d98a63", RAW = "#d8434a", BLOOD = "#c8323a";

// ── الحلق: لولي قدام، وعمود دهب، وقفل ورا (بيتشال لما clasp = 0)
function stud(x, y, o) {
  o = o || {}; var g = "", h = 17, c = o.clasp == null ? 1 : o.clasp;
  g += R(-206, -h, 412, h * 2, GOLD, 2.6, 0) + '<path d="M206 -17 L226 0 L206 17 Z" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="2.6"/>' + line(-200, -8, 200, -8, "#f8e2a0", 5) + line(-200, 12, 200, 12, GOLDD, 4);
  g += op(c, G(212 + (1 - c) * 70, 0, 1, E(4, -34, 30, 26, GOLD, 2.6) + E(4, 34, 30, 26, GOLD, 2.6) + circle(4, -34, 10, GOLDD, false, 2) + circle(4, 34, 10, GOLDD, false, 2) + R(-12, -24, 26, 48, GOLDD, 2.4, 5)));
  g += R(-222, -30, 22, 60, GOLDD, 2.6, 5) + circle(-262, 0, 54, "#f6f1e6", true, 3) + '<ellipse cx="-280" cy="-20" rx="16" ry="11" fill="#fff"/>';
  return G(x, y, 1, g);
}
function needle(x, y) { return G(x, y, 1, '<path d="M-560 -13 L-34 -13 L0 9 L-560 13 Z" fill="' + METAL + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' + line(-550, -6, -50, -6, "#fff", 4) + '<path d="M-34 -13 L-60 11" stroke="' + INK + '" stroke-width="1.6"/>'); }
// كورة دم بيضا بتجري
function wbc(x, y, r, t, i) { var P = []; for (var k = 0; k <= 12; k++) { var a = k / 12 * 6.283, q = r * (1 + 0.1 * Math.sin(a * 5 + t * 5 + (i || 0))); P.push([Math.cos(a) * q, Math.sin(a) * q]); } P[12] = P[0]; return G(x, y, 1, '<path d="' + smooth(P) + ' Z" fill="#eef3fb" stroke="' + INK + '" stroke-width="2.4"/>' + E(-r * 0.25, -r * 0.1, r * 0.34, r * 0.28, "#7d76b8", 1.6) + E(r * 0.22, r * 0.16, r * 0.34, r * 0.28, "#7d76b8", 1.6)); }
function rbc(x, y, r, a) { return G(x, y, 1, E(0, 0, r, r * 0.72, "#d9474d", 1.8) + '<ellipse rx="' + f(r * 0.45) + '" ry="' + f(r * 0.28) + '" fill="#a82c35" opacity=".7"/>', a || 0); }

// ── قطاع شحمة الودن. o.hw نص وسع الخرم على الأطراف، o.hm في النص، o.line البطانة من الناحيتين (0..1)، o.rows تخانتها (1..3)،
// o.raw احمرار الجرح، o.post مكان الحلق (0 لابس، سالب طالع لقدام)، o.clasp القفل، o.plug جلدة قافلة من قدام، o.holeTo الخرم اتفتح لحد فين
function lobe(t, o) {
  o = o || {}; var hw = o.hw == null ? 30 : o.hw, hm = o.hm == null ? hw : o.hm, raw = o.raw || 0, lin = o.line || 0, rows = o.rows || 1, s = "", i, x;
  var H = function (x) { var m = Math.sin(clamp((x - XL) / (XR - XL)) * Math.PI), e = Math.min(x - XL, XR - x); return lerp(hw, hm, Math.pow(m, 0.6)) + (hw > 2 ? 12 * Math.pow(clamp(1 - e / 24), 2) : 0); };
  // اللحم والدهون والألياف
  var inn = R(100, -220, 440, 1200, DERM, 0);
  for (i = 0; i < 46; i++) { var yy = -40 + (i % 23) * 44, xx = 175 + (i > 22 ? 145 : 0) + hsh(i) * 40; if (Math.abs(yy - CY) < 34) continue; inn += '<path d="M' + f(xx) + ' ' + f(yy) + ' q28 ' + f(-14 + hsh(i + 4) * 8) + ' 56 0 t56 0" stroke="#dca58c" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>'; }
  for (i = 0; i < 60; i++) { var fy = -20 + Math.floor(i / 4) * 62 + (i % 2) * 18, fx = 250 + (i % 4) * 46 + hsh(i + 9) * 12; if (Math.abs(fy - CY) < 88 || fy > 880) continue; inn += E(fx, fy, 27, 24, i % 3 ? FAT : "#eed079", 1.8) + '<path d="M' + f(fx - 12) + ' ' + f(fy - 8) + ' q6 -8 14 -8" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/>'; }
  var V1 = [[215, -60], [205, 160], [228, 330], [212, 470], [250, 492]], V2 = [[428, 930], [436, 800], [416, 700], [430, 640], [392, 628]];
  inn += tube(V1, 13, "#d9626a") + tube(V2, 13, "#d9626a") + flow(V1, t, 7, "#a82c35", 0.22, 4.5) + flow(V2, t, 7, "#a82c35", 0.22, 4.5);
  if (raw > 0) inn += '<ellipse cx="320" cy="' + CY + '" rx="210" ry="' + f(118 + 10 * Math.sin(t * 5)) + '" fill="' + RAW + '" opacity="' + f(0.34 * raw) + '" filter="url(#soft)"/>';
  // البشرة: طبقة على الحرف كله بخطوط خلايا
  inn += '<path d="' + OUT + '" fill="none" stroke="' + INK + '" stroke-width="58"/><path d="' + OUT + '" fill="none" stroke="' + EPI + '" stroke-width="54"/><path d="' + OUT + '" fill="none" stroke="' + INK + '" stroke-width="54" stroke-dasharray="1.6 25" opacity=".45"/><path d="' + OUT + '" fill="none" stroke="' + INK + '" stroke-width="27" opacity=".35"/><path d="' + OUT + '" fill="none" stroke="' + EPI + '" stroke-width="24"/>';
  s += clipD(OUT, inn) + '<path d="' + OUT + '" fill="none" stroke="' + INK + '" stroke-width="3.4"/>';
  // الخرم
  var to = o.holeTo == null ? XR : o.holeTo;
  if (to > XL && Math.max(hw, hm) > 0.8) {
    var A = [], B = []; for (x = XL; x <= to + 0.1; x += (to - XL) / 34) { A.push([x, CY - H(x)]); B.unshift([x, CY + H(x)]); }
    s += '<path d="' + poly(A.concat(B)) + ' Z" fill="' + (o.air || "#f3e3cf") + '"/>';
    if (raw > 0) s += '<path d="' + poly(A) + '" stroke="' + RAW + '" stroke-width="10" fill="none" opacity="' + f(raw) + '"/><path d="' + poly(B) + '" stroke="' + RAW + '" stroke-width="10" fill="none" opacity="' + f(raw) + '"/>';
    s += '<path d="' + poly(A) + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/><path d="' + poly(B) + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + line(XL, CY - H(XL) + 2, XL, CY + H(XL) - 2, PAPER, 5) + (to >= XR ? line(XR, CY - H(XR) + 2, XR, CY + H(XR) - 2, PAPER, 5) : "");
  } else if (o.scar) s += '<path d="M' + XL + ' ' + CY + ' q40 -8 85 0 t85 0 t85 0 t85 0" stroke="' + RAW + '" stroke-width="7" fill="none" opacity=".8"/>';
  // البطانة: خلايا جلد ماشية من الطرفين لجوه
  if (lin > 0) {
    var CW = 167 / 7, n = lin * 7, wob = o.soft ? 2.5 : 0;
    for (var row = Math.ceil(rows) - 1; row >= 0; row--) for (var side = 0; side < 2; side++) for (var tb = -1; tb <= 1; tb += 2) for (i = 0; i < Math.ceil(n); i++) {
      var pr = Math.min(1, n - i), cx = side ? XR - 3 - (i + 0.5 * pr) * CW : XL + 3 + (i + 0.5 * pr) * CW, th = 19, lead = i >= n - 1 && lin < 1 && row === 0;
      if (row > 0 && rows - row < 1 && rows - row <= 0) continue;
      var cy = CY + tb * (H(cx) + th * (row + 0.5) - 3) + wob * Math.sin(t * 4 + i + side), cc = row === 0 ? LIN : row === 1 ? "#efa57c" : "#e8986d", cell = R(cx - CW * pr / 2, cy - th / 2, CW * pr, th, cc, 1.8, 6) + (pr > 0.5 ? E(cx, cy, 4.6, 3.6, "#9a4a3a", 0) : "");
      if (lead) cell += E(cx + (side ? -1 : 1) * (CW * pr / 2 + 3 + 3 * Math.sin(t * 6)), cy + 2 * tb, 10, 7, "#f9cdb0", 1.8);
      s += op(row === 0 ? 1 : clamp(rows - row), cell);
    }
  }
  if (o.plug) s += op(o.plug, '<path d="M136 ' + (CY - 50) + ' C128 ' + (CY - 16) + ' 128 ' + (CY + 16) + ' 136 ' + (CY + 50) + ' L180 ' + (CY + 46) + ' C172 ' + (CY + 14) + ' 172 ' + (CY - 14) + ' 180 ' + (CY - 46) + ' Z" fill="' + EPI + '" stroke="' + INK + '" stroke-width="2.6"/>' + line(142, CY - 18, 172, CY - 16, INK, 1.4, ' opacity=".5"') + line(141, CY + 4, 171, CY + 4, INK, 1.4, ' opacity=".5"') + line(143, CY + 26, 172, CY + 24, INK, 1.4, ' opacity=".5"'));
  if (o.post != null) s += op(o.ghost || 1, stud(320 + o.post, CY + (o.bump || 0), { clasp: o.clasp }));
  return s;
}
// النفق من جوه: حلقات خلايا جلد ورا بعض ونور في الآخر
function tunnel(r, t) { var g = '<circle r="' + r + '" fill="' + LIND + '"/>'; for (var i = 0; i < 7; i++) { var p = ((i + (t * 0.5) % 1) / 7), rr = r * Math.pow(1 - p, 1.5) * 1.12, n = 14; g += '<circle r="' + f(rr) + '" fill="' + (i % 2 ? "#f0ab84" : LIN) + '" stroke="' + INK + '" stroke-width="2"/>'; for (var k = 0; k < n; k++) { var a = (k + (i % 2) * 0.5) / n * 6.283; g += line(Math.cos(a) * rr, Math.sin(a) * rr, Math.cos(a) * rr * 0.8, Math.sin(a) * rr * 0.8, INK, 1.4, ' opacity=".55"'); } } return g + '<circle r="' + f(r * 0.17) + '" fill="#fff7dc" stroke="' + INK + '" stroke-width="2"/><circle r="' + f(r * 0.4) + '" fill="url(#glowW)"/>'; }
function clock(x, y, r, a) { var g = circle(4, 5, r, INK, false, 0) + circle(0, 0, r, "#fffaf0", false, 3.4); for (var i = 0; i < 12; i++) { var q = i * 0.5236; g += line(Math.cos(q) * r * 0.8, Math.sin(q) * r * 0.8, Math.cos(q) * r * 0.9, Math.sin(q) * r * 0.9, INK, 3); } return G(x, y, 1, g + line(0, 0, Math.cos(a / 12 - 1.57) * r * 0.48, Math.sin(a / 12 - 1.57) * r * 0.48, INK, 7) + line(0, 0, Math.cos(a - 1.57) * r * 0.72, Math.sin(a - 1.57) * r * 0.72, ORANGE, 5) + circle(0, 0, 7, INK, false, 0)); }

// ── الودن من الجنب (الوش ناحية اليمين). الشحمة عند (-8, 104). o.hole نص قطر الخرم، o.stud لابسة لولي، o.red احمرار، o.col/o.sh ألوان
function ear(x, y, s, o) {
  o = o || {}; var c = o.col || SKINB, d = o.sh || SKINS, D = o.deep || "#c98a6c", g = "";
  g += shape("M42 -58 C52 -132 -18 -156 -62 -114 C-104 -72 -84 14 -56 58 C-44 80 -52 112 -28 130 C-4 146 30 130 34 98 C36 76 42 56 46 20 Z", c, false, 3);
  g += '<path d="M42 -58 C52 -132 -18 -156 -62 -114 C-104 -72 -84 14 -56 58 C-50 40 -74 -20 -66 -60 C-56 -104 -6 -124 22 -88 C30 -78 32 -66 30 -56 Z" fill="' + d + '" opacity=".55"/>';
  g += '<path d="M28 -52 C38 -96 -14 -118 -44 -86 C-72 -54 -58 10 -42 40" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  g += '<path d="M20 -34 C-8 -46 -34 -18 -26 18 C-20 44 -4 58 14 52 C24 48 22 38 26 30 C40 26 40 0 28 -6 C34 -16 32 -28 20 -34 Z" fill="' + D + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="M10 -84 C-22 -84 -42 -40 -34 6 M6 -66 C-8 -66 -18 -56 -22 -44" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>';
  g += '<path d="M46 -26 C22 -22 14 6 38 24 L48 24 Z" fill="' + c + '" stroke="none"/><path d="M40 -26 C20 -18 14 8 36 24" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  if (o.red) g += '<ellipse cx="-8" cy="102" rx="34" ry="30" fill="' + RAW + '" opacity="' + f(0.5 * o.red) + '" filter="url(#soft2)"/>';
  if (o.hole) g += circle(-8, 102, o.hole, o.holeCol || "#5a2f24", false, 2.2);
  if (o.stud) g += circle(-8, 102, 15, "#f8f3e8", false, 2.6) + '<ellipse cx="-13" cy="97" rx="5" ry="3.6" fill="#fff"/>';
  return G(x, y, s, g);
}
// إيد ماسكة بصباعين: نقطة المسكة (0,0) والدراع نازل لتحت يمين
function pinch(x, y, s, rot, o) {
  o = o || {}; var c = o.col || SKINB, sl = o.sleeve || BLOUSE;
  var g = '<path d="M96 128 L330 640 L500 560 L170 90 Z" fill="' + sl + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + '<path d="M96 128 L330 640 L500 560 L170 90 Z" fill="url(#hatch)"/>';
  g += shape("M40 60 C30 100 60 150 108 150 C160 150 182 110 170 76 C160 44 110 20 74 30 Z", c, false, 3);
  g += shape("M84 34 C110 6 152 14 164 44 C172 64 160 84 140 80 Z", c, false, 2.6) + '<path d="M106 24 C98 40 104 56 116 66 M132 22 C122 40 128 60 140 72" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  g += shape("M92 48 C70 16 40 -8 8 -14 C-6 -14 -8 2 4 8 C28 20 44 40 56 66 Z", c, false, 3);
  g += shape("M46 96 C24 78 12 48 6 22 C2 8 -14 10 -14 24 C-12 62 6 104 44 126 Z", c, false, 3);
  if (!o.glove) g += '<path d="M8 -14 C0 -13 -4 -4 2 2 C8 0 12 -6 8 -14 Z" fill="#e58b93" stroke="' + INK + '" stroke-width="1.6"/>';
  return G(x, y, s, g, rot);
}
// ── الست رقم ٣ (بوب نحاسي مموّج، وبلوفر برقوقي برقبة)، بورتريه من الجنب وشها يمين، والودن باينة. الأصل نص الراس، وشحمة الودن حوالي (-49, 42)
function woman(x, y, s, t, o) {
  o = o || {}; var sw = Math.sin(t * 1.6) * 4, bl = (t % 3.3) < 0.13, g = "";

  g += shape("M-104 40 L-100 216 L-90 300 L40 300 L50 214 L46 90 Z", SKINB, false, 3);
  g += '<path d="M46 92 C20 100 -10 92 -40 66 L-44 80 C-10 124 26 130 48 122 Z" fill="' + SKINS + '" opacity=".75"/>';
  g += shape("M-118 236 C-176 252 -238 266 -262 334 L-290 640 L260 640 L224 334 C196 274 116 262 70 236 Z", BLOUSE, true, 3);
  // رقبة البلوفر العالية
  g += shape("M-108 146 C-60 176 20 178 56 146 L72 238 C30 276 -70 280 -122 238 Z", BLOUSE, true, 3) + '<path d="M-110 166 C-60 198 20 200 60 166" stroke="' + BLOUSED + '" stroke-width="6" fill="none"/>';
  for (var i = 0; i < 9; i++) g += line(-92 + i * 17, 186 + 9 * Math.sin((i + 0.5) / 9 * 3.14), -98 + i * 19, 238 + 16 * Math.sin((i + 0.5) / 9 * 3.14), BLOUSED, 3);
  // البوب المموّج ورا الودن لحد الكتف
  g += '<path d="M20 -262 C-130 -276 -226 -190 -218 -84 C-252 -46 ' + f(-206 + sw) + ' -10 ' + f(-232 + sw) + ' 34 C' + f(-262 + sw) + ' 80 ' + f(-214 + sw) + ' 112 ' + f(-232 + sw) + ' 160 C' + f(-212 + sw) + ' 204 ' + f(-160 + sw) + ' 172 ' + f(-138 + sw) + ' 190 C' + f(-100 + sw) + ' 196 ' + f(-66 + sw) + ' 160 ' + f(-82 + sw) + ' 118 C-52 90 -88 60 -66 20 L-50 -80 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  for (i = 0; i < 5; i++) { var wx = -196 + i * 25; g += '<path d="M' + f(wx) + ' -36 q-22 28 -4 56 q20 28 0 58 q-18 30 ' + f(2 + sw) + ' ' + (62 + (i % 2) * 14) + '" stroke="' + (i % 2 ? "#bf6d42" : HAIRS2) + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>'; }
  // الوش
  g += shape("M30 -236 C92 -222 118 -176 120 -124 C120 -110 114 -102 118 -92 C128 -70 142 -54 152 -36 C158 -22 146 -14 130 -14 C126 -6 128 0 134 4 C144 10 142 20 130 23 C142 28 140 42 128 46 C120 52 124 60 127 70 C130 94 110 108 82 106 C36 102 -10 84 -44 50 L-66 24 L-100 -120 Z", SKINB, false, 3);
  g += '<ellipse cx="66" cy="4" rx="26" ry="17" fill="#f0a58e" opacity=".65"/>';
  // العين والحاجب والبق
  if (bl || o.squint) g += '<path d="M66 -84 Q86 ' + (o.squint ? -92 : -74) + ' 104 -86" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/>' + (o.squint ? line(64, -66, 100, -76, INK, 2.4) : "");
  else g += '<path d="M64 -82 C76 -104 98 -104 106 -88 C100 -72 78 -68 64 -82 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>' + E(o.back ? 82 : 93, -87, 9, 12, "#4a2c1c", 0) + circle(o.back ? 84 : 96, -91, 3, "#fff", false, 0) + '<path d="M60 -82 C74 -108 98 -108 109 -90 L116 -98" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  g += '<path d="' + (o.squint ? "M58 -112 Q84 -118 112 -104" : o.worry ? "M56 -114 Q84 -140 112 -134" : "M56 -118 Q84 -138 112 -120") + '" stroke="' + HAIRS + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
  g += '<path d="M130 -14 C122 -12 118 -18 120 -26" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M132 4 C142 10 141 19 130 23 C142 28 139 41 128 45 C116 42 108 32 104 ' + (o.smile ? 14 : o.squint || o.worry ? 32 : 24) + ' C114 18 122 8 132 4 Z" fill="#c9505c" stroke="' + INK + '" stroke-width="1.8"/><path d="M131 23 Q116 24 ' + (o.smile ? "102 12" : o.squint || o.worry ? "102 34" : "104 24") + '" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  // الشعر فوق، ملموم ورا الودن
  g += '<path d="M92 -196 C96 -250 10 -286 -70 -272 C-170 -254 -228 -170 -216 -84 C-222 -60 -214 -44 -200 -32 C-170 -16 -112 -22 -86 -58 C-88 -92 -66 -112 -36 -112 C-20 -132 0 -128 16 -146 C38 -146 46 -170 64 -174 C78 -176 88 -184 92 -196 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  for (i = 0; i < 6; i++) g += '<path d="M' + f(66 - i * 20) + ' ' + f(-212 - i * 7 + i * i) + ' C' + f(18 - i * 22) + ' ' + f(-216 + i * 6) + ' ' + f(0 - i * 26) + ' ' + f(-168 + i * 6) + ' ' + f(-46 - i * 24) + ' ' + f(-138 + i * 13) + ' S' + f(-96 - i * 17) + ' ' + f(-92 + i * 9) + ' ' + f(-104 - i * 17) + ' ' + f(-50 + i * 3) + '" stroke="' + (i % 2 ? "#bf6d42" : HAIRS2) + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  g += ear(-44, -20, 0.62, o.ear || { stud: 1 });
  return G(x, y + Math.sin(t * 2) * 2, s, g);
}
function sweep(c) { return paper() + '<ellipse cx="320" cy="560" rx="330" ry="430" fill="' + (c || "#f3d9c4") + '" opacity=".6" filter="url(#soft)"/>'; }
function wear(t, o) { return Object.assign({ post: 0 }, o); }

// ══ المشاهد ═════════════════════════════════════════════════
// 0: بتشيل الحلق من ودنها
shot(0, camMove([320, 540, 1.0], [300, 570, 1.18]), function (u, d, t) {
  var p = ease((u - 1.3) / 0.9), s = sweep() + woman(330, 560, 1.12, t, { back: 1, ear: p > 0.02 ? { hole: lerp(7, 4, clamp((u - 2) / 0.8)) } : { stud: 1 } });
  var hx = 330 - 80 + p * 30 * 0 - p * 6, hy = 560 + 48 + p * 78;
  s += (p > 0.02 ? circle(hx - 2, hy, 14, "#f8f3e8", false, 2.6) + line(hx - 16, hy, hx - 34, hy, GOLD, 5) : "") + pinch(hx + 4, hy + 2, 0.85, 8);
  return s + qMark(500, 215, (u - 0.2) / 0.35, t, 0.95);
});
// 1: أيام ولا سنين
shot(1, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), c1 = ease((u - 1.4) / 1.2);
  s += pbub(470, 530, (u - 0.9) / 0.35, card(-145, -290, 290, 580) + ear(10, -90, 1.15, { hole: c1 > 0.95 ? 0 : 9 * (1 - c1) }) + (c1 > 0.95 ? line(-6, 27, 8, 27, INK, 3) : "") + T("أيام", 0, 170, 54, ORANGE, 900) + T("ويقفل", 0, 228, 36, INK, 800));
  s += pbub(170, 530, (u - 2.8) / 0.35, card(-145, -290, 290, 580) + ear(10, -90, 1.15, { hole: 9 + Math.sin(t * 3) }) + T("سنين", 0, 170, 54, OLIVE, 900) + T("ولسه مفتوح", 0, 228, 36, INK, 800));
  if (u > 1.2) s += ring(464, 556, 34, t, ease((u - 1.2) / 0.5)); if (u > 3.4) s += ring(164, 556, 34, t, ease((u - 3.4) / 0.5));
  return s + qMark(320, 190, (u - 0.1) / 0.35, t, 0.9);
});
// 2: الإبرة بتعدي في الشحمة
shot(2, camMove([320, 540, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var tip = lerp(60, 580, ease((u - 0.2) / 1.7)), s = paper() + lobe(t, { hw: 13, raw: ease((u - 1) / 1), holeTo: Math.min(XR, tip - 12) }) + needle(tip, CY);
  s += tag("شحمة الودن", 320, 330, (u - 1.2) / 0.3, OLIVE, 32) + tag("الإبرة", 118, 470, (u - 0.2) / 0.3, BLUE, 28);
  return s + pbub(320, 790, (u - 2.4) / 0.35, card(-150, -62, 300, 124) + T("مكان للحلق", 32, 14, 34, INK, 800) + circle(-104, 0, 22, "#f8f3e8", false, 2.6)) + (u > 2.9 ? crossMark(216, 790, 0.95, (u - 2.9) / 0.3) : "");
});
// 3: جرح
shot(3, camMove([320, 550, 1.15], [320, 560, 1.32]), function (u, d, t) {
  var s = paper() + lobe(t, wear(t, { raw: 1 })), k = 0.5 + 0.5 * Math.sin(t * 7);
  for (var i = 0; i < 4; i++) s += G(200 + i * 80, CY + (i % 2 ? 1 : -1) * (74 + k * 10), 1, line(0, -13, 0, 13, BEAM, 6) + line(-13, 0, 13, 0, BEAM, 6), 45);
  return s + tag("جرح", 320, 360, (u - 0.5) / 0.3, BEAM, 48, "#fff") + tag("لازم يتقفل", 320, 750, (u - 1.3) / 0.3, INK, 32);
});
// 4: تجلط ومناعة
shot(4, camMove([320, 550, 1.1], [320, 560, 1.28]), function (u, d, t) {
  var s = paper() + lobe(t, wear(t, { raw: 1, hw: 36 })), i, q = ease((u - 0.4) / 1.4);
  for (i = 0; i < 30; i++) { if (i / 30 > q) break; var bx = 168 + (i % 15) * 22 + hsh(i) * 6, up = i < 15 ? -1 : 1; s += rbc(bx, CY + up * (27 + hsh(i + 5) * 5), 10, hsh(i) * 60); }
  if (u > 1.0) for (i = 0; i < 7; i++) s += op(ease((u - 1) / 0.8), '<path d="M' + f(165 + i * 46) + ' ' + (CY - 36) + ' q22 16 46 2 M' + f(165 + i * 46) + ' ' + (CY + 36) + ' q22 -16 46 -2" stroke="#f4e2b0" stroke-width="4" fill="none"/>');
  var S0 = [[225, 200], [400, 190], [230, 900], [410, 880], [310, 130], [330, 960]], S1 = [[215, 478], [425, 482], [215, 640], [415, 645], [320, 470], [320, 652]];
  for (i = 0; i < 6; i++) { var k = ease((u - 1.3 - i * 0.12) / 1.3); if (u > 1.2) s += wbc(lerp(S0[i][0], S1[i][0], k) + Math.sin(t * 5 + i) * 4, lerp(S0[i][1], S1[i][1], k), 25, t, i); }
  return s + tag("الدم بيتجلط", 215, 390, (u - 0.7) / 0.3, BLOOD, 27) + tag("خلايا المناعة", 420, 760, (u - 2.6) / 0.3, "#5f58a0", 27);
});
// 5: خلايا الجلد بتزحف
shot(5, camMove([320, 550, 1.12], [320, 560, 1.28]), function (u, d, t) {
  var l = 0.08 + 0.34 * ease((u - 0.3) / (d - 0.8)), s = paper() + lobe(t, wear(t, { raw: 0.8, line: l, ghost: 0.35 }));
  s += arrow(185, 455, 280, 455, ORANGE, 9, ease((u - 0.8) / 0.5)) + arrow(455, 455, 360, 455, ORANGE, 9, ease((u - 0.8) / 0.5)) + arrow(185, 665, 280, 665, ORANGE, 9, ease((u - 1) / 0.5)) + arrow(455, 665, 360, 665, ORANGE, 9, ease((u - 1) / 0.5));
  return s + tag("خلايا الجلد", 320, 375, (u - 0.6) / 0.3, "#a8532c", 32) + tag("بتزحف من الناحيتين", 320, 760, (u - 1.8) / 0.3, INK, 27);
});
// 6: الحلق واقف في السكة
shot(6, camMove([320, 560, 1.28], [320, 560, 1.0]), function (u, d, t) {
  var b = u < 1.4 ? Math.max(0, Math.sin(u * 9)) * 5 : 0, s = paper() + lobe(t, wear(t, { raw: 0.7, line: 0.42 + b * 0.004, bump: b * 0.5 }));
  for (var i = 0; i < 4; i++) s += op(b / 5, star(262 + (i % 2) * 116, CY + (i < 2 ? -30 : 30), 15, "#f2c14e", t * 60));
  return s + (u > 1.5 ? ring(58, CY, 84, t, ease((u - 1.5) / 0.35)) : "") + tag("الحلق!", 130, 400, (u - 1.6) / 0.3, ORANGE, 42) + tag("السكة مسدودة", 320, 750, (u - 0.8) / 0.3, INK, 30);
});
// 7: بتلف حوالين الحلق وتبطن
shot(7, camMove([320, 560, 1.1], [320, 560, 1.3]), function (u, d, t) {
  var l = lerp(0.42, 1, ease((u - 0.9) / 2.2)), s = paper() + lobe(t, wear(t, { raw: 0.7 * (1 - l), line: l }));
  var k = ease((u - 1) / 0.4); s += op(k, inset(320, 800, 92, (function () { var g = '<circle r="100" fill="' + DERM + '"/>', n = 14, on = Math.round(n * ease((u - 1.2) / 1.6)); for (var i = 0; i < on; i++) { var a = i / n * 6.283 - 1.57; g += G(Math.cos(a) * 58, Math.sin(a) * 58, 1, R(-11, -12, 23, 24, LIN, 1.8, 6) + circle(0, 0, 4, "#9a4a3a", false, 0), a * 57.3 + 90); } return g + circle(0, 0, 38, GOLD, false, 3) + '<path d="M-22 -14 Q-8 -30 12 -26" stroke="#f8e2a0" stroke-width="6" fill="none" stroke-linecap="round"/>'; })(), 1));
  return s + tag("بتبطّن الخرم من جوه", 320, 385, (u - 2.2) / 0.3, "#a8532c", 27);
});
// 8: نفق حيطانه جلد
shot(8, camMove([320, 560, 1.15], [320, 570, 1.0]), function (u, d, t) {
  var s = paper() + lobe(t, { line: 1, rows: 1.4 });
  for (var i = 0; i < 3; i++) { var q = (t * 0.4 + i / 3) % 1; s += op(Math.sin(q * 3.14), arrow(180 + q * 220, CY, 230 + q * 220, CY, ORANGE, 6)); }
  s += '<g>' + line(320, CY + 34, 320, 690, INK, 2.4, ' stroke-dasharray="7 6"') + inset(320, 820, 135, tunnel(136, t), (u - 0.7) / 0.35) + '</g>';
  return s + tag("نفق صغير", 320, 390, (u - 1.0) / 0.3, ORANGE, 40) + ltag(450, CY - 40, 530, 440, "جلد", "#a8532c", (u - 2.0) / 0.3, 34);
});
// 9: ست لتمن أسابيع
shot(9, camMove([320, 550, 1.0], [320, 550, 1.05]), function (u, d, t) {
  var w = Math.max(1, Math.min(8, Math.floor(1 + (u - 0.6) * 2.2))), l = clamp(0.3 + 0.7 * ease((u - 0.4) / 3.2)), s = paper() + lobe(t, wear(t, { line: l, raw: 0.6 * (1 - l) }));
  s += pbub(320, 270, (u - 0.2) / 0.35, card(-215, -110, 430, 220) + T("أسبوع", 130, 24, 40, INK, 900) + (function () { var g = ""; for (var i = 0; i < 8; i++) { var on = i < w; g += R(-190 + (3 - i % 4) * 62, -82 + Math.floor(i / 4) * 86, 54, 74, on ? (i >= 5 ? ORANGE : "#f6cfae") : "#fff", 2.4, 8) + T(ar(i + 1), -163 + (3 - i % 4) * 62, -32 + Math.floor(i / 4) * 86, 34, on && i >= 5 ? "#fff" : INK, 900); } return g; })());
  return s + tag("٦ لـ ٨ أسابيع", 320, 790, (u - 2.9) / 0.3, ORANGE, 40);
});
// 10: طري من جوه شهور
shot(10, camMove([320, 560, 1.5], [320, 580, 1.2]), function (u, d, t) {
  var k = ease((u - 1.3) / 1.2), s = paper() + lobe(t, wear(t, { line: 1, rows: 1 + 2 * k, soft: k < 0.8 }));
  s += tag(k < 0.6 ? "لسه طري" : "ثبت", 320, 440, (u - 0.2) / 0.3, k < 0.6 ? BEAM : OLIVE, 34);
  return s + pbub(320, 745, (u - 0.6) / 0.35, card(-170, -52, 340, 104) + T("شهور", 110, 14, 36, INK, 900) + R(-145, -14, 200, 28, "#fff", 2.4, 14) + R(55 - 200 * Math.max(0.08, k), -14, 200 * Math.max(0.08, k), 28, OLIVE, 2.4, 14));
});
// 11: شلتي الحلق بدري
shot(11, camMove([300, 560, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var p = ease((u - 0.4) / 1.2), s = paper() + lobe(t, { line: 0.4, raw: 0.8, post: -460 * p, clasp: 1 - ease(u / 0.4) });
  s += ltag(320, CY - 34, 320, 400, "النفق ناقص", BEAM, (u - 1.2) / 0.3, 32);
  return s + (u > 1.9 ? '<rect x="250" y="' + (CY - 24) + '" width="140" height="48" rx="10" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 30) + '"/>' : "") + tag("السكة فاضية", 320, 740, (u - 2.1) / 0.3, ORANGE, 34);
});
// 12: الأنسجة بتشد وتقفل
shot(12, camMove([320, 560, 1.12], [320, 590, 1.0]), function (u, d, t) {
  var k = ease((u - 0.2) / 2.0), s = paper() + lobe(t, { hw: 30 * (1 - k * 0.85), hm: 30 * (1 - k), line: 0.4, raw: 0.8, scar: 1 });
  for (var i = 0; i < 3; i++) { var j = Math.sin(t * 6) * 6; s += arrow(230 + i * 90, 415 + j, 230 + i * 90, 490 + j, ORANGE, 9, ease(u / 0.4)) + arrow(230 + i * 90, 705 - j, 230 + i * 90, 630 - j, ORANGE, 9, ease(u / 0.4)); }
  return s + tag("بتشد وتقفل", 320, 340, (u - 0.5) / 0.3, BEAM, 34) + pbub(320, 830, (u - 1.9) / 0.35, clock(0, 0, 82, u * 5)) + tag("كام ساعة بس", 320, 965, (u - 2.4) / 0.3, INK, 32);
});
// 13: خرم بقاله سنين
shot(13, camMove([320, 560, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var s = paper() + lobe(t, wear(t, { line: 1, rows: 1.2 + 1.8 * ease((u - 0.4) / 1.2) })), y = 2016 + Math.min(10, Math.floor(Math.max(0, u - 0.2) * 7));
  s += pbub(320, 300, (u - 0.1) / 0.35, calPage(0, 0, ar(y), 1)) + tag("من أوله لآخره جلد كامل", 320, 760, (u - 2.2) / 0.3, OLIVE, 28);
  return s + arrow(320, 672, 175, 672, OLIVE, 7, ease((u - 2.6) / 0.6)) + arrow(320, 672, 465, 672, OLIVE, 7, ease((u - 2.6) / 0.6));
});
// 14: جسمك مش شايفه جرح
shot(14, camMove([320, 560, 1.12], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + lobe(t, { line: 1, rows: 3 });
  for (var i = 0; i < 4; i++) { var q = ((u * 0.16 + i * 0.27) % 1); s += wbc(i % 2 ? 235 : 405, 250 + q * 200 + (i > 1 ? 440 : 0), 24, t, i); }
  s += pbub(320, 330, (u - 0.6) / 0.35, card(-160, -46, 320, 92, "#fff") + T("مفيش جرح هنا", 0, 13, 36, "#5f58a0", 900));
  return s + check(320, 800, (u - 1.3) / 0.35) + tag("مش مستعجل", 320, 900, (u - 2.1) / 0.3, OLIVE, 32);
});
// 15: ممكن يضيق
shot(15, camMove([320, 560, 1.05], [320, 560, 1.2]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.8), s = paper() + lobe(t, { hw: lerp(30, 11, k), line: 1, rows: 3 });
  s += arrow(320, 400, 320, 470, ORANGE, 9, ease((u - 0.3) / 0.4)) + arrow(320, 720, 320, 650, ORANGE, 9, ease((u - 0.3) / 0.4)) + tag("بيضيق", 320, 350, (u - 0.5) / 0.3, ORANGE, 38);
  return s + op(0.5 * ease((u - 1.6) / 0.4), G(0, 215, 1, stud(320, CY, {}))) + (u > 2 ? crossMark(320, 775, 1.3, (u - 2) / 0.3) : "") + tag("مفيش حلق ماسكه", 320, 865, (u - 2.1) / 0.3, INK, 28);
});
// 16: مقفول من بره ومفتوح من جوه
shot(16, camMove([250, 560, 1.15], [330, 560, 1.1]), function (u, d, t) {
  var s = paper() + lobe(t, { hw: 14, line: 1, rows: 3, plug: 1 });
  s += pbub(480, 270, (u - 0.6) / 0.35, card(-110, -140, 220, 280) + ear(6, 4, 0.88, {}) + line(-6, 94, 4, 94, INK, 2.8)) + ltag(146, CY, 185, 440, "مقفول من بره", BEAM, (u - 1.5) / 0.3, 25);
  return s + (u > 2.6 ? '<rect x="186" y="' + (CY - 26) + '" width="300" height="52" rx="20" fill="#fff3c8" opacity="' + f(0.35 + 0.2 * Math.sin(t * 6)) + '"/>' : "") + tag("لسه مفتوح من جوه", 335, 730, (u - 2.7) / 0.3, OLIVE, 32);
});
// 17: دهون وخلايا ميتة
shot(17, camMove([320, 560, 1.15], [320, 570, 1.35]), function (u, d, t) {
  var s = paper() + lobe(t, { hw: 30, line: 1, rows: 3 });
  for (var i = 0; i < 22; i++) { var q = ((t * 0.35 + hsh(i)) % 1), x = 175 + (i % 11) * 29, up = i < 11 ? -1 : 1, y = CY + up * lerp(30, 4, q), k = ease((u - 0.8) / 0.6); s += op(k * Math.min(1, q * 4), i % 2 ? G(x, y, 0.42, dropS(0, 0, 1, "#f2d25a")) : G(x, y, 1, shape("M-11 -4 L2 -8 L11 0 L3 7 L-9 5 Z", "#fff4e2", false, 1.8), q * 140)); }
  return s + ltag(204, CY - 14, 215, 430, "دهون", "#a87a1a", (u - 1.2) / 0.3, 34) + ltag(407, CY + 12, 410, 710, "خلايا ميتة", INK, (u - 1.9) / 0.3, 32);
});
// 18: بتشم الحلق
shot(18, camMove([320, 540, 1.0], [380, 540, 1.14]), function (u, d, t) {
  var a = ease((u - 0.2) / 0.7), sq = u > 1.0, s = sweep("#e3e0b8") + woman(215, 540, 1.1, t, { squint: sq, ear: { hole: 6 } }), x = lerp(470, 432, a), y = lerp(760, 526, a);
  s += G(x, y, 1, line(-34, 0, -10, 0, GOLD, 6) + circle(0, 0, 18, "#f8f3e8", false, 2.8)) + pinch(x + 6, y + 4, 0.9, 0);
  for (var i = 0; i < 3; i++) { var q = (t * 0.5 + i / 3) % 1; if (sq) s += op(Math.sin(q * 3.14), '<path d="M' + f(420 + i * 44) + ' ' + f(490 - q * 90) + ' q-18 -20 0 -40 t0 -40" stroke="' + OLIVE + '" stroke-width="8" fill="none" stroke-linecap="round"/>'); }
  return s + tag("ريحة غريبة!", 490, 300, (u - 1.1) / 0.3, OLIVE, 32);
});
// 19: اوعي تزقي الحلق
shot(19, camMove([320, 560, 1.0], [300, 560, 1.1]), function (u, d, t) {
  var j = u > 1.3 ? Math.max(0, Math.sin(u * 8)) * 12 : 0, r = ease((u - 1.6) / 1.6), s = sweep("#f3cfc0") + ear(300, 470, 2.6, { red: r }) + line(272, 735, 288, 735, INK, 5);
  s += op(r, G(315, 768, 0.55, dropS(0, 10 * Math.sin(t * 3), 1, BLOOD)));
  s += G(372 - j, 742 - j * 0.3, 1, line(-74, -6, -20, -2, GOLD, 10) + circle(0, 0, 36, "#f8f3e8", true, 3)) + pinch(400 - j, 752 - j * 0.3, 1.25, 4);
  for (var i = 0; i < 5; i++) { var a = 2.3 + i * 0.45; s += op(j / 12, line(280 + Math.cos(a) * 62, 735 + Math.sin(a) * 62, 280 + Math.cos(a) * 92, 735 + Math.sin(a) * 92, BEAM, 8)); }
  return s + (u > 1.5 ? G(520, 330, 1, circle(0, 0, 74, "#fff", false, 3)) + crossMark(520, 330, 1.35, (u - 1.5) / 0.3) : "") + tag("بيلتهب", 130, 880, (u - 3.4) / 0.3, BEAM, 36);
});
// 20: متخصص بإبرة معقمة
shot(20, camMove([320, 540, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var p = ease((u - 0.8) / 0.9), s = sweep("#cfe3e6") + woman(400, 500, 1.05, t, { smile: 1, ear: { red: 0 } }), lx = 400 - 52, ly = 500 + 46;
  s += circle(lx, ly, 5, BLUE, false, 0) + ring(lx, ly, 24, t, ease((u - 0.3) / 0.4));
  var nx = lerp(170, lx - 14, p), ny = lerp(640, ly + 6, p); s += line(nx, ny, nx - 116, ny + 62, INK, 11) + line(nx - 6, ny + 3, nx - 116, ny + 62, METAL, 7);
  s += flip(nx - 96, pinch(nx - 96, ny + 50, 0.9, 0, { col: "#8fc7d8", sleeve: "#f7f7f2", glove: 1 }));
  s += pbub(465, 880, (u - 1.4) / 0.35, card(-120, -70, 240, 140, "#e8f3f6") + R(-100, -50, 200, 50, "#fff", 2.2, 6) + line(-80, -25, 70, -25, METALD, 7) + T("معقّمة", 0, 48, 32, BLUE, 900));
  return s + check(560, 805, (u - 1.9) / 0.3) + tag("متخصص", 130, 420, (u - 0.4) / 0.3, BLUE, 30);
});
function flip(x, inner) { return '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }
var MUM = "#b09a72", MUMD = "#75603f", MUMX = "#4a3a26";
// ── المومياء: راس من الجنب، جلد ناشف مشدود على العضم، خد وعين غايرين، وخرم واسع في شحمة الودن (الشحمة عند (-56, 62))
function mummy(x, y, s, t, o) {
  o = o || {}; var g = "", i;
  if (!o.head) {
    g += shape("M-70 60 C-64 140 -84 196 -170 232 C-230 256 -262 300 -270 440 L220 440 C212 310 170 262 100 240 C44 216 22 160 24 90 Z", MUM, true, 3);
    g += '<path d="M-44 90 C-40 150 -40 200 -60 262 M-10 100 C-6 160 0 210 30 262 M-24 100 C-20 170 -16 220 -14 280" stroke="' + MUMD + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-60 262 C-120 256 -190 284 -224 316 M30 262 C80 258 140 284 176 316" stroke="' + MUMD + '" stroke-width="8" fill="none" stroke-linecap="round"/>';
    for (i = 0; i < 4; i++) g += '<path d="M' + f(-70 - i * 6) + ' ' + f(320 + i * 34) + ' Q-14 ' + f(300 + i * 34) + ' ' + f(46 + i * 6) + ' ' + f(320 + i * 34) + '" stroke="' + MUMD + '" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>';
  }
  g += shape("M-30 -226 C56 -234 112 -186 112 -130 C112 -112 96 -106 104 -92 C116 -72 126 -56 134 -42 C134 -32 116 -28 108 -26 C108 -14 116 -8 114 0 L112 34 C104 40 104 48 110 58 C114 84 96 96 72 92 C34 84 0 72 -44 52 C-80 82 -130 60 -152 14 C-196 -60 -180 -214 -30 -226 Z", MUM, true, 3.2);
  // محجر العين والخد الغاير
  g += '<ellipse cx="74" cy="-86" rx="32" ry="25" fill="' + MUMX + '" opacity=".75"/><path d="M48 -82 Q74 -66 100 -84 Q74 -100 48 -82 Z" fill="' + MUMD + '" stroke="' + INK + '" stroke-width="2"/><path d="M40 -110 Q76 -132 108 -114" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M8 -36 C40 -40 66 -30 70 -14 C62 24 44 48 20 52 C4 30 0 -10 8 -36 Z" fill="' + MUMX + '" opacity=".42"/><path d="M4 -44 C36 -54 72 -44 92 -30" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>';
  // سنان باينة من الشفايف الناشفة
  g += '<path d="M114 0 C96 -4 82 2 72 12 C82 26 96 34 112 34 Z" fill="' + MUMX + '" stroke="' + INK + '" stroke-width="2"/>'; for (i = 0; i < 4; i++) g += R(82 + i * 8, 3, 7.5, 11, "#eee0bd", 1.2, 2) + R(83 + i * 8, 18, 7, 10, "#e4d4ac", 1.2, 2);
  // شقوق وتجاعيد
  g += '<path d="M-20 -200 C20 -206 56 -192 78 -168 M-40 -180 C6 -188 48 -172 72 -148 M-120 -170 l16 22 l-10 20 l18 26 M-150 -60 l20 10 l6 24 M60 -210 l-8 22 l14 12 M30 66 C44 74 60 78 78 76" stroke="' + MUMD + '" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  for (i = 0; i < 26; i++) g += '<circle cx="' + f(-110 + hsh(i) * 180) + '" cy="' + f(-190 + hsh(i + 30) * 90) + '" r="' + f(1.5 + hsh(i + 60) * 2.5) + '" fill="' + MUMD + '" opacity=".6"/>';
  g += ear(-50, -16, 0.76, { col: "#bda57a", sh: MUMD, deep: MUMX, hole: 18, holeCol: "#e6f0f5" });
  return G(x, y, s, g);
}
function alps(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#cfe0ea"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>';
  s += shape("M-200 520 L20 180 L110 300 L250 60 L390 290 L480 170 L840 540 Z", "#8b98a5", true, 3) + shape("M250 60 L186 170 L222 158 L250 196 L280 160 L322 178 Z", "#fff", false, 2.4) + shape("M480 170 L428 238 L462 232 L486 262 L510 226 L548 240 Z", "#fff", false, 2.4) + shape("M20 180 L-34 264 L2 252 L26 284 L48 236 L62 236 Z", "#fff", false, 2.4);
  return s;
}
function snow(t, n) { var s = ""; for (var i = 0; i < n; i++) s += '<circle cx="' + f(wrap(hsh(i) * 760 + t * 40 + Math.sin(t + i) * 16, -60, 700)) + '" cy="' + f(wrap(hsh(i + 40) * 1100 + t * (60 + hsh(i) * 60), -40, 1060)) + '" r="' + f(3 + hsh(i + 9) * 4) + '" fill="#fff" stroke="#9fb3c2" stroke-width="1"/>'; return s; }
// 21: مومياء جبال الألب
shot(21, camMove([320, 440, 1.0], [320, 600, 1.12]), function (u, d, t) {
  var k = ease((u - 2.2) / 1.0), s = alps(t) + shape("M-300 520 C-60 470 200 540 420 490 C600 456 760 500 940 480 L940 1500 L-300 1500 Z", "#f3f8fb", false, 3);
  s += shape("M20 620 C120 560 520 560 620 620 C660 720 600 840 500 860 C360 890 180 880 90 850 C0 810 -10 690 20 620 Z", "#a9cfe0", true, 3);
  // راجل نايم في التلج
  var b = tube([[300, 742], [390, 734], [480, 746], [585, 750]], 26, MUMD) + tube([[300, 760], [390, 776], [480, 778], [580, 792]], 26, MUM) + tube([[584, 750], [598, 730]], 16, MUMD) + tube([[580, 792], [596, 774]], 16, MUM);
  b += tube([[128, 744], [165, 746]], 24, MUMD) + shape("M160 704 C180 696 236 706 262 716 C290 722 316 724 322 744 C324 768 306 784 280 782 C240 784 186 800 160 792 C150 770 150 730 160 704 Z", MUM, true, 2.8);
  for (var i = 0; i < 5; i++) b += '<path d="M' + f(182 + i * 17) + ' 712 q9 34 0 74" stroke="' + MUMD + '" stroke-width="3.4" fill="none"/>';
  b += shape("M268 716 L326 722 L340 790 L272 788 Z", "#8a6a45", true, 2.4) + tube([[172, 716], [232, 684], [300, 704]], 17, MUM) + G(98, 742, 0.36, mummy(0, 0, 1, t, { head: 1 }), -90);
  s += op(k, G(50, 60, 0.92, b)) + '<path d="M60 640 L190 850 M300 590 L240 700 L330 870 M520 600 L440 740 L510 850" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/><path d="' + "M20 620 C120 560 520 560 620 620 C660 720 600 840 500 860 C360 890 180 880 90 850 C0 810 -10 690 20 620 Z" + '" fill="#cfe9f4" opacity="' + f(0.75 - 0.5 * k) + '"/>';
  s += tag("جبال الألب", 320, 420, (u - 3.4) / 0.3, BLUE, 32) + tag("مومياء راجل", 180, 560, (u - 2.6) / 0.3, MUMD, 30);
  return s + snow(t, 34) + numBox(ar(counter(u, 3.9, 4.8, 0, 5000)) + "+ سنة", 320, 940, (u - 3.8) / 0.3, 40);
});
// 22: خرم واسع ولسه مفتوح
shot(22, camMove([320, 500, 1.0], [285, 560, 1.5]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="#cfe0ea"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>' + shape("M-300 760 C0 700 300 790 900 720 L900 1500 L-300 1500 Z", "#f3f8fb", false, 3) + mummy(335, 520, 1.25, t);
  return s + ring(335 - 70, 520 + 77, 38, t, ease((u - 0.8) / 0.4)) + tag("لسه مفتوح", 330, 745, (u - 2.0) / 0.3, ORANGE, 32) + snow(t, 22);
});
