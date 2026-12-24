var STILL = {};
var BLOOD = "#b8483e", BLOODL = "#e8a59b", DRUG = "#fbfaf2", SHIRT = "#4f7aa0", SCRUB = "#6f9f94", SCRUBD = "#4f7d72", SHEET = "#a9c3cf", STEEL = "#b9bcc0", SCREEN = "#1f2a2a", ECG = "#7ee08a", MINUS = "#46698a", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", COAT = "#3a3430";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.62 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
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
var MILK = "#fbfaf2";
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
// ══════════════ Eye movement & sleep (English) ══════════════ رسومات جديدة لفيديو حركة العين والنوم
function S(u, a, b) { return ease((u - a) / (b - a)); }
function W(i, n) { if (LN[i].w[n] == null && LN[i].w.length < 90 && LN[i].w.length) throw new Error("word " + i + "/" + n); return LN[i].w[n] - LN[i].start; }      // وقت الكلمة رقم n من أول السطر
var SK = "#f2c9aa", SKD = "#d99b78", HAIRB = "#c8944a", HAIRD = "#9a6a2c", PJ = "#7f9cb5", PJD = "#5f7d98", NAVY = "#36415c", NAVYL = "#46537a", LINEN = "#f4eee0", QUILT = "#a65a44", QUILTD = "#8a4634", MUS = "#c4574c", BRAIN = "#eab7a6", BRAIND = "#c98672", IRIS = "#4d86a0", GOLD = "#f2c14e", WOODT = "#b98654", WOODD = "#8f6238";
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function blob(d, col, ex) { return '<path d="' + d + '" fill="' + col + '"' + (ex || "") + '/>'; }
function lbl(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 1.7); return P_("M" + f(px) + " " + f(py) + " L" + f(lerp(px, cx, a)) + " " + f(lerp(py, cy, a)), INK, 2.4) + circle(px, py, 6, col || INK, false, 1.8) + (k > 0.45 ? tag(text, cx, cy, (k - 0.45) * 0.7, col, sz || 28) : ""); }
function qm(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 50, "#f8f2e4", false, 3) + T("?", 0, 30, 84, ORANGE, 900), Math.sin(t * 3) * 8); }
function okk(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 0.6), check(0, 0, 1)); }
function bg(col) { return '<rect x="-600" y="-600" width="1840" height="2400" fill="' + col + '"/>'; }
function papr() { return bg("#ece1c8") + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)"/>'; }
function night(t) { var g = bg(NAVY); for (var i = 0; i < 60; i++) g += '<circle cx="' + f(hash(i) * 900 - 130) + '" cy="' + f(hash(i + 90) * 1200 - 60) + '" r="' + f(1.4 + hash(i + 40) * 2.4) + '" fill="#f6e7b8" opacity="' + f(0.3 + 0.6 * Math.abs(Math.sin(t * (0.6 + hash(i)) + i))) + '"/>'; return g; }
function moon(x, y, s) { return G(x, y, s, circle(0, 0, 60, "#f6e3a4", false, 3) + circle(-18, -14, 11, "#e6cd85", false, 1.6) + circle(20, 18, 15, "#e6cd85", false, 1.6) + circle(18, -26, 6, "#e6cd85", false, 1.4)); }
function sclip(r, inner) { return clipD("M" + (-r) + " 0 A" + r + " " + r + " 0 0 1 " + r + " 0 A" + r + " " + r + " 0 0 1 " + (-r) + " 0 Z", inner); }
function lens(x, y, r, k, inner, fill, col) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(6, 8, r + 3, INK, false, 0) + circle(0, 0, r, fill || PAPER, false, 0) + sclip(r, inner) + '<circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="8"/><circle r="' + (r - 4) + '" fill="none" stroke="' + (col || "#f8f2e4") + '" stroke-width="4"/>'); }

// ══ 1) العين: a نص العرض، gx/gy النظرة، lid 0 مفتوحة..1 مقفولة، ghost بيبيّن القزحية تحت الجفن ══
function eye(x, y, a, o) {
  o = o || {}; var h = a * 0.52, l = clamp(o.lid || 0), gx = o.gx || 0, gy = o.gy || 0, ix = gx * a * 0.42, iy = gy * h * 0.5, r = a * 0.4, sw = o.sw || 2.6;
  var al = "M" + f(-a) + " 0 C" + f(-a * 0.5) + " " + f(-h * 1.25) + " " + f(a * 0.5) + " " + f(-h * 1.25) + " " + f(a) + " 0 C" + f(a * 0.5) + " " + f(h * 1.05) + " " + f(-a * 0.5) + " " + f(h * 1.05) + " " + f(-a) + " 0 Z";
  var iris = circle(ix, iy, r, o.iris || IRIS, false, sw * 0.8) + '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="' + f(r * 0.74) + '" fill="none" stroke="#2f5f77" stroke-width="' + f(r * 0.16) + '" stroke-dasharray="' + f(r * 0.1) + ' ' + f(r * 0.17) + '"/>' + '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="' + f(r * (o.pup || 0.45)) + '" fill="#1d1a18"/>' + '<circle cx="' + f(ix - r * 0.32) + '" cy="' + f(iy - r * 0.36) + '" r="' + f(r * 0.2) + '" fill="#fff"/>';
  var g = blob(al, "#fdfaf2") + clipD(al, iris), ly = lerp(-h * 1.25, h * 1.05, l);
  // الجفن بينزل
  var lidD = "M" + f(-a) + " 0 C" + f(-a * 0.5) + " " + f(-h * 1.25) + " " + f(a * 0.5) + " " + f(-h * 1.25) + " " + f(a) + " 0 C" + f(a * 0.5) + " " + f(ly) + " " + f(-a * 0.5) + " " + f(ly) + " " + f(-a) + " 0 Z";
  if (l > 0.02) {
    g += blob(lidD, l > 0.7 ? "#eebf9e" : "#e9b795");
    if (l > 0.7) { var q = (l - 0.7) / 0.3; g += clipD(al, '<ellipse cx="' + f(ix) + '" cy="' + f(iy) + '" rx="' + f(r * 1.35) + '" ry="' + f(r * 1.25) + '" fill="#fadfc9" opacity="' + f(q * 0.9) + '"/>' + (o.ghost ? '<g opacity="' + f(q * o.ghost) + '"><circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="' + f(r) + '" fill="#a8765c" opacity=".5" stroke="' + INK + '" stroke-width="' + f(sw * 0.8) + '" stroke-dasharray="' + f(a * 0.12) + ' ' + f(a * 0.08) + '"/><circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="' + f(r * 0.42) + '" fill="#7a4a38" opacity=".6"/></g>' : "")); }
  }
  if (l < 0.7) g += '<path d="' + al + '" fill="none" stroke="' + INK + '" stroke-width="' + sw + '"/>';
  else g += P_("M" + f(-a) + " 0 C" + f(-a * 0.5) + " " + f(-h * 1.25) + " " + f(a * 0.5) + " " + f(-h * 1.25) + " " + f(a) + " 0", SKD, sw);
  // الرموش على حافة الجفن
  for (var i = 0; i < 7; i++) { var p = (i + 1) / 8, m = 1 - p, by = 3 * m * p * ly, bx = m * m * m * a + 3 * m * m * p * a * 0.5 - 3 * m * p * p * a * 0.5 - p * p * p * a, dir = l > 0.5 ? 1 : -1; g += P_("M" + f(bx) + " " + f(by) + " l" + f(bx * 0.09) + " " + f(dir * a * 0.17), INK, sw * 0.8); }
  g += P_("M" + f(-a) + " 0 C" + f(-a * 0.5) + " " + f(ly) + " " + f(a * 0.5) + " " + f(ly) + " " + f(a) + " 0", INK, sw * (l > 0.7 ? 2.3 : 1.7));
  if (l < 0.8) g += P_("M" + f(-a * 0.95) + " " + f(-h * 0.55) + " C" + f(-a * 0.45) + " " + f(-h * 1.6) + " " + f(a * 0.45) + " " + f(-h * 1.6) + " " + f(a * 0.95) + " " + f(-h * 0.55), SKD, sw);
  return G(x, y, 1, g);
}

// ══ 2) وش الراجل من قدام ══ (0,0) بين العينين. o: gx,gy,lid,ghost,mouth,brow,t,glow
function face(x, y, s, o) {
  o = o || {}; var t = o.t || 0, g = "", br = o.brow || 0, bl = o.lid || 0;
  if (!bl && (t * 0.27) % 1 > 0.965) bl = 1;
  g += shape("M-128 -10 C-158 -96 -122 -186 -30 -196 C70 -210 150 -150 130 -10 C120 30 -118 30 -128 -10 Z", HAIRB, true, 3);
  g += E(-119, 20, 17, 30, SK, 2.6) + E(119, 20, 17, 30, SK, 2.6) + P_("M-122 8 q-8 12 2 26 M122 8 q8 12 -2 26", SKD, 2.4);
  g += shape("M-114 -40 C-114 -156 114 -156 114 -40 C118 40 102 108 52 146 C22 168 -22 168 -52 146 C-102 108 -118 40 -114 -40 Z", SK, false, 3);
  // لحية خفيفة
  g += blob("M-108 48 C-98 104 -74 132 -52 146 C-22 168 22 168 52 146 C74 132 98 104 108 48 C92 70 70 74 42 74 C18 66 -18 66 -42 74 C-70 74 -92 70 -108 48 Z", "#c89a6a", ' opacity=".1"');
  g += E(-72, 46, 21, 12, "#e2745a", 0, ' opacity=".24"') + E(72, 46, 21, 12, "#e2745a", 0, ' opacity=".24"');
  if (o.glow) g += '<ellipse cx="0" cy="-84" rx="80" ry="40" fill="url(#glowO)" opacity="' + f(o.glow) + '"/>';
  [-1, 1].forEach(function (q) {
    g += eye(q * 50, 0, 33, { gx: o.gx, gy: o.gy, lid: bl, ghost: o.ghost, sw: 2.4 });
    if (o.squeeze) g += P_("M" + q * 88 + " -8 l" + q * 14 + " -9 M" + q * 89 + " 2 h" + q * 16 + " M" + q * 88 + " 12 l" + q * 14 + " 8", INK, 2.6);
    g += P_("M" + q * 86 + " " + f(-34 + br * 8) + " Q" + q * 54 + " " + f(-52 - br * 2) + " " + q * 20 + " " + f(-36 - br * 9), HAIRD, 8);
  });
  g += P_("M-6 14 C-10 34 -22 44 -14 54 C-6 60 8 60 16 53", INK, 2.8);
  var m = o.mouth || "calm";
  if (m === "calm") g += P_("M-24 96 Q0 108 24 96", INK, 3.2);
  if (m === "flat") g += P_("M-22 100 H22", INK, 3.2);
  if (m === "sad") g += P_("M-22 106 Q0 90 22 106", INK, 3.2);
  if (m === "sleep") g += E(2, 101, 12, 6 + 2 * Math.sin(t * 1.6), "#7a2f2a", 2.6);
  if (m === "grit") g += R(-26, 90, 52, 18, "#fff", 2.8, 7) + P_("M-26 99 H26 M-13 90 V108 M0 90 V108 M13 90 V108", INK, 1.8);
  g += shape("M-118 -26 C-128 -96 -98 -150 -20 -164 C60 -176 126 -120 118 -26 C108 -70 92 -92 66 -104 C40 -84 -8 -88 -30 -112 C-52 -92 -92 -86 -118 -26 Z", HAIRB, true, 3) + P_("M-86 -96 C-68 -122 -48 -134 -26 -140 M10 -150 C46 -148 74 -130 90 -104 M-6 -118 C10 -108 34 -106 52 -112", HAIRD, 2.8);
  return G(x, y, s, g);
}
// ══ 3) السرير من فوق ══ o: نفس أوبشنز الوش + day
function mitt(x, y, a, sk, s) { return G(x, y, s || 1, shape("M-26 18 C-34 -10 -24 -34 0 -36 C24 -34 34 -10 26 18 C18 32 -18 32 -26 18 Z", sk, false, 2.8) + P_("M-11 -32 V-6 M2 -34 V-6 M15 -28 V-5", INK, 1.9, ' opacity=".55"'), a); }
function bedTop(t, o) {
  o = o || {}; var b = Math.sin(t * 1.7) * 4, g = bg("#4b4a55"), i;
  for (i = -8; i < 18; i++) g += P_("M" + i * 80 + " -600 V1800", "#3b3a45", 3);
  g += R(30, -40, 580, 90, WOODD, 3.4, 10) + '<rect x="30" y="-40" width="580" height="90" fill="url(#hatch)"/>' + R(46, 30, 548, 1400, LINEN, 3.4, 26);
  g += shape("M96 110 C200 82 440 82 544 110 C570 200 570 330 540 420 C440 446 200 446 100 420 C70 330 70 200 96 110 Z", "#e3e8ea", true, 3.2) + P_("M120 140 C150 170 150 200 140 230 M520 140 C492 168 494 204 504 236 M130 390 C160 380 170 360 172 340 M510 390 C484 380 474 362 470 342", "#aab4ba", 3);
  // كتاف ورقبة
  var body = shape("M-44 0 V60 C-30 92 30 92 44 60 V0 Z", SK, false, 2.8) + shape("M-40 44 C-110 58 -200 72 -216 150 L-226 420 H226 L216 150 C200 72 110 58 40 44 C26 96 -26 96 -40 44 Z", PJ, true, 3.2) + shape("M-42 42 C-66 66 -54 104 -6 122 L0 100 C-18 92 -36 72 -42 42 Z", PJD, false, 2.6) + shape("M42 42 C66 66 54 104 6 122 L0 100 C18 92 36 72 42 42 Z", PJD, false, 2.6) + P_("M0 116 V400", INK, 2.4) + circle(9, 150, 6, LINEN, false, 1.8) + circle(9, 210, 6, LINEN, false, 1.8);
  g += G(320, 440, 1, body) + face(320, 300, 1.06, Object.assign({ t: t }, o));
  g += shape("M10 " + f(690 + b) + " C120 " + f(664 + b) + " 200 " + f(682 + b) + " 320 " + f(668 + b) + " C440 " + f(682 + b) + " 520 " + f(664 + b) + " 630 " + f(690 + b) + " L660 1700 H-20 Z", QUILT, true, 3.4);
  for (i = 0; i < 6; i++) g += P_("M0 " + f(820 + i * 120 + b) + " C200 " + f(800 + i * 120 + b) + " 440 " + f(842 + i * 120 + b) + " 640 " + f(818 + i * 120 + b), QUILTD, 3) + P_("M" + (60 + i * 104) + " " + f(760 + b) + " q12 200 -4 900", QUILTD, 3);
  g += shape("M10 " + f(690 + b) + " C120 " + f(664 + b) + " 200 " + f(682 + b) + " 320 " + f(668 + b) + " C440 " + f(682 + b) + " 520 " + f(664 + b) + " 630 " + f(690 + b) + " L632 " + f(748 + b) + " C480 " + f(728 + b) + " 440 " + f(746 + b) + " 320 " + f(732 + b) + " C200 " + f(746 + b) + " 120 " + f(728 + b) + " 8 " + f(748 + b) + " Z", LINEN, true, 3);
  g += mitt(206, 712 + b, 16, SK, 1.1) + mitt(434, 712 + b, -16, SK, 1.1);
  if (o.dark !== 0) g += '<rect x="-600" y="-600" width="1840" height="2400" fill="#1a2340" opacity="' + (o.dark || 0.22) + '"/>';
  return g;
}
function digi(x, y, txt, s, t) { return G(x, y, s, card(-92, -46, 184, 92, "#23272f") + '<text x="0" y="22" text-anchor="middle" style="font:900 58px Noto Sans Arabic;fill:#ff8a5a">' + (Math.floor(t * 2) % 2 ? txt : txt.replace(":", '<tspan fill-opacity=".25">:</tspan>')) + '</text>'); }
function gaze(t, sp) { return Math.sin(t * sp); }

// ══ 4) راس من الجنب (مقطع): (0,0) نص الراس، باصص يمين ══
var PROF = "M-62 260 C-60 200 -70 160 -100 118 C-128 80 -140 30 -128 -30 C-114 -106 -50 -146 14 -142 C78 -140 118 -102 119 -52 C120 -34 113 -24 116 -8 C126 14 142 32 151 46 C154 56 142 62 127 62 C127 70 138 74 137 84 C136 91 129 93 126 95 C134 99 137 108 128 115 C123 121 129 134 120 148 C108 168 72 162 44 152 C38 180 42 220 50 260 Z";
var BR = "M96 -44 C98 -96 54 -126 4 -126 C-60 -126 -112 -86 -114 -22 C-114 4 -100 22 -76 26 C-50 34 -20 26 0 22 C30 30 52 20 58 4 C84 0 96 -18 96 -44 Z";
function headS(x, y, s, o) {
  o = o || {}; var t = o.t || 0, g = "", l = o.lid || 0, q = o.quiet || 0;
  // هودي وشعر
  g += shape("M-150 300 C-140 236 -96 214 -66 210 C-30 226 20 226 48 206 C84 214 112 240 118 300 L128 800 H-162 Z", PJ, true, 3);
  g += shape(PROF, "#f6dcc9", false, 3.2);
  g += shape("M118 -52 C116 -112 74 -152 14 -154 C-62 -156 -126 -110 -140 -30 C-146 12 -136 60 -112 100 C-108 70 -120 40 -120 0 C-118 -80 -66 -134 10 -132 C60 -130 100 -100 106 -56 Z", HAIRB, true, 2.8);
  // جذع المخ والمخيخ
  g += shape("M-6 14 C-18 60 -30 90 -34 150 L-34 262 H-10 L-8 150 C-2 100 18 60 24 18 Z", "#e6c08c", true, 2.4);
  g += shape("M-92 26 C-108 50 -92 84 -58 84 C-34 82 -22 62 -28 34 C-46 34 -70 34 -92 26 Z", "#dba38f", true, 2.4) + P_("M-90 44 C-70 48 -50 48 -30 46 M-86 60 C-68 62 -48 62 -30 60 M-74 74 q18 2 34 -2", BRAIND, 2);
  g += shape(BR, o.sleep ? "#cdb3c4" : BRAIN, true, 2.8);
  g += P_("M60 -100 C40 -90 50 -70 70 -72 M20 -122 C8 -100 30 -86 22 -64 C16 -46 36 -36 54 -42 M-30 -118 C-44 -92 -14 -84 -22 -58 C-28 -38 -4 -28 12 -36 M-74 -96 C-84 -72 -52 -64 -62 -40 C-70 -22 -46 -8 -30 -14 M-104 -56 C-88 -46 -94 -26 -82 -14 M58 4 C30 -6 0 -4 -30 6 C-46 12 -60 14 -76 10", BRAIND, 3);
  // القشرة البصرية ورا
  if (o.vis != null) g += clipD(BR, '<ellipse cx="-104" cy="-4" rx="46" ry="52" fill="' + ORANGE + '" opacity="' + f(0.15 + 0.6 * o.vis) + '"/>' + (o.vis > 0.3 ? '<circle cx="-100" cy="-4" r="' + f(34 + 8 * Math.sin(t * 9)) + '" fill="url(#glowO)"/>' : ""));
  // المدار والعين
  g += shape("M118 -30 C92 -34 60 -22 34 -2 C56 24 92 36 118 30 Z", "#f3d6a6", false, 2);
  g += P_("M34 -1 C50 -14 76 -24 94 -24", MUS, 8) + P_("M34 1 C50 18 74 28 92 28", MUS, 8) + P_("M34 0 C44 2 56 2 72 2", "#e8c25a", 8) + P_("M34 0 C10 6 -40 4 -84 -4", "#e8c25a", 5, ' stroke-dasharray="' + (o.vis != null ? "9 7" : "1 900") + '" stroke-dashoffset="' + f(t * 40 * (1 - q)) + '"');
  g += circle(94, 2, 25, "#fdfaf2", false, 2.6);
  var a = (o.gy || 0) * 26; g += '<g transform="rotate(' + f(a) + ' 94 2)">' + shape("M112 -15 C125 -8 125 12 112 19 C108 8 108 -4 112 -15 Z", IRIS, false, 2) + circle(116, 2, 3.4, "#1d1a18", false, 0) + '</g>';
  var arc = function (a0, a1, rr) { var P = [], i, z; for (i = 0; i <= 10; i++) { z = lerp(a0, a1, i / 10) * Math.PI / 180; P.push([94 + Math.cos(z) * rr, 2 + Math.sin(z) * rr]); } return poly(P); }, e1 = lerp(-34, 38, l), z1 = e1 * Math.PI / 180;
  g += P_(arc(-88, e1, 30), INK, 11) + P_(arc(88, 46, 30), INK, 11) + P_(arc(-88, e1, 30), "#eebf9e", 6.5) + P_(arc(88, 46, 30), "#eebf9e", 6.5) + P_("M" + f(94 + Math.cos(z1) * 33) + " " + f(2 + Math.sin(z1) * 33) + " l13 " + f(lerp(-8, 6, l)), INK, 3);
  g += P_("M84 -56 Q108 -62 122 -50", HAIRD, 7) + P_("M126 95 C112 96 104 95 96 92", INK, 2.6);
  // إشارات من جذع المخ للعين
  if (o.sig) { var P = [[-4, 60], [14, 36], [36, 14], [60, 24], [90, 28]], P2 = [[-4, 60], [12, 30], [34, -4], [60, -20], [92, -24]]; g += op(o.sig, P_(smooth(P), GOLD, 3) + P_(smooth(P2), GOLD, 3) + flow(P, t, 4, GOLD, 1.1, 5) + flow(P2, t + 0.3, 4, GOLD, 1.1, 5)); }
  return G(x, y, s, g);
}
function HP(x, y, s, px, py) { return [x + px * s, y + py * s]; }

// ══ 5) أوضة النوم من الجنب ══
function roomS(t, o) {
  o = o || {}; var g = bg("#5c6685"), i, L0 = o.lamp == null ? 1 : o.lamp;
  for (i = -6; i < 16; i++) g += P_("M" + i * 86 + " -600 V760", "#535d7b", 4);
  g += R(350, 110, 220, 270, "#27304a", 5, 6) + clipD("M353 113 h214 v264 h-214 Z", [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (k) { return circle(365 + hash(k) * 190, 125 + hash(k + 9) * 150, 2 + 1.4 * Math.sin(t * 2 + k), "#f6e7b8", false, 0); }).join("") + moon(500, 190, 0.6) + shape("M340 380 V330 h50 v-40 h46 v60 h40 v-34 h54 v24 h50 V380 Z", "#1c2338", false, 2)) + P_("M460 112 V378 M352 245 H568", INK, 5);
  var cv = Math.sin(t * 1.2) * 8; g += shape("M330 86 H400 C392 200 " + f(396 + cv) + " 300 " + f(372 + cv) + " 410 H330 Z", "#c9b48c", true, 3) + shape("M592 86 H524 C532 200 " + f(528 - cv) + " 300 " + f(552 - cv) + " 410 H592 Z", "#c9b48c", true, 3) + P_("M314 84 H608", INK, 8);
  g += R(-600, 900, 1840, 900, "#7d5c42", 3.4) + P_("M-600 960 H1240 M-600 1040 H1240", "#664a34", 3) + E(330, 952, 330, 30, "#8c3a33", 3);
  // كومودينو ولمبة
  g += R(14, 640, 128, 262, WOODT, 3.2, 6) + '<rect x="14" y="640" width="128" height="262" fill="url(#hatch)"/>' + R(26, 780, 104, 100, "#c99764", 2.8, 4) + circle(78, 828, 7, GOLD, false, 2);
  var dr = o.drawer || 0; g += R(26, 666, 104, 92, dr > 0.05 ? "#5a3d26" : "#c99764", 2.8, 4);
  if (o.inD) g += o.inD();
  g += G(26 - dr * 12, 666 + dr * 34, 1 + dr * 0.2, R(0, 0, 104, 92 - dr * 26, "#c99764", 2.8, 4) + circle(52, 44 - dr * 12, 7, GOLD, false, 2));
  if (L0) g += '<circle cx="66" cy="540" r="' + f(230 + 5 * Math.sin(t * 3)) + '" fill="url(#glowW)" opacity="' + f(0.75 * L0) + '"/>';
  g += P_("M66 640 V570", INK, 10) + P_("M66 640 V570", "#d8b06a", 5) + E(66, 640, 32, 8, "#d8b06a", 2.6) + shape("M34 490 H98 L118 572 H14 Z", L0 ? "#ffe9b0" : "#a99f88", true, 3);
  // السرير
  g += R(160, 600, 30, 306, WOODD, 3.2, 8) + R(650, 690, 30, 216, WOODD, 3.2, 8) + R(180, 800, 490, 60, WOODT, 3.2, 4) + R(184, 730, 480, 76, LINEN, 3.2, 16) + shape("M192 742 C184 690 214 664 262 668 C318 670 336 690 330 736 C300 748 220 750 192 742 Z", "#e3e8ea", true, 3);
  return g;
}
// راجل من الجنب نايم أو قاعد: الحوض عند (hx,hy)، ang لفة الجذع (‎-90 نايم على ضهره)
function manS(hx, hy, ang, o) {
  o = o || {}; var t = o.t || 0, l = o.lid || 0, br = Math.sin(t * 1.7) * 3, s = 0.36, g = "";
  g += shape("M-34 10 C-42 -60 " + f(-44 - br) + " -130 -26 -168 C-8 -182 18 -180 30 -160 C" + f(46 + br) + " -120 40 -50 36 10 Z", PJ, true, 3) + shape("M-18 -162 V-196 H18 V-162 C10 -152 -8 -152 -18 -162 Z", SK, false, 2.6);
  var h = shape(PROF.replace("M-62 260", "M-50 190").replace("50 260 Z", "46 190 Z").replace("C-60 200 -70 160", "C-50 170 -70 150").replace("C38 180 42 220", "C40 160 44 180"), SK, false, 7) + shape("M118 -52 C116 -112 74 -154 14 -156 C-62 -158 -128 -112 -142 -30 C-150 20 -136 74 -108 112 C-92 104 -76 90 -70 66 C-62 40 -50 0 -30 -20 C10 -40 60 -50 118 -52 Z", HAIRB, true, 7) + E(-34, 26, 19, 30, SK, 6);
  h += (l > 0.5 ? P_("M74 2 Q92 14 110 2", INK, 7) + P_("M80 9 l-3 10 M92 12 v11 M104 9 l4 9", INK, 4) : E(94, 0, 15, 13, "#fff", 5) + circle(101, 0, 7, IRIS, false, 3)) + P_("M70 -32 Q94 -44 116 -30", HAIRD, 10) + P_("M127 95 Q112 98 100 " + (o.sad ? 104 : 88), INK, 6);
  g += G(-2, -238, s, h, o.nod || 0);
  if (o.arm) { var d = "M4 -146 Q" + f(o.arm[2]) + " " + f(o.arm[3]) + " " + f(o.arm[0]) + " " + f(o.arm[1]); g += P_(d, INK, 36) + P_(d, PJD, 30) + (o.hold || "") + G(o.arm[0], o.arm[1], 1, circle(0, 0, 17, SK, false, 2.8)); }
  return '<g transform="translate(' + f(hx) + ' ' + f(hy) + ') rotate(' + f(ang) + ')">' + g + '</g>';
}
function quiltS(t, b) { b = b || 0; return shape("M408 " + f(726 + b) + " C420 " + f(660 + b) + " 470 " + f(652 + b) + " 520 664 C580 660 620 640 640 668 C664 690 664 760 660 820 C600 836 480 830 402 822 Z", QUILT, true, 3.2) + P_("M450 " + f(680 + b) + " C446 730 452 780 448 822 M520 666 C514 720 524 780 518 826 M590 660 C584 720 596 780 590 826 M412 764 C500 752 580 772 660 758", QUILTD, 3) + shape("M400 " + f(730 + b) + " C408 " + f(662 + b) + " 440 " + f(650 + b) + " 458 " + f(656 + b) + " C438 690 436 760 432 824 L396 822 Z", LINEN, true, 3); }
function phone(w, h, inner) { return R(-w / 2, -h / 2, w, h, "#23272f", 3, w * 0.14) + clipD("M" + (-w / 2 + 5) + " " + (-h / 2 + 9) + " h" + (w - 10) + " v" + (h - 18) + " h" + (10 - w) + " Z", '<rect x="' + (-w / 2) + '" y="' + (-h / 2) + '" width="' + w + '" height="' + h + '" fill="#dff0f8"/>' + (inner || "")); }

// ═══════════ المشاهد ═══════════
shot(0, camMove([320, 470, 1.02], [320, 470, 1.12]), function (u, d, t) {
  var e = S(u, W(0, 3) - 0.1, W(0, 3) + 0.3), r = S(u, W(0, 8), W(0, 11)), look = [0.9, -0.9, 0.2, -0.6, 1][Math.floor(u * 1.8) % 5];
  var g = bedTop(t, { gx: look * (1 - r), gy: -0.2, lid: r, brow: 1 - r, mouth: r > 0.5 ? "calm" : "sad" });
  g += digi(494, 600, "2:47", 0.8 , t) + (e < 0.5 ? tag("Can't sleep?", 214, 610, u - 0.25, ORANGE, 40) : "");
  g += lens(190, 640, 128, u - W(0, 5) + 0.1, bg(SK) + eye(0, 4, 104, { gx: Math.sin(t * 2.4), gy: 0, sw: 4 }) + P_("M-80 -72 Q0 -104 80 -72", HAIRD, 15) + arrow(-24, 86, -84, 86, ORANGE, 8, 1) + arrow(24, 86, 84, 86, ORANGE, 8, 1));
  return g + tag("Relax", 470, 740, u - W(0, 11), OLIVE, 42) + zzz(470, 220, t, r, "#f6e7b8");
});
shot(1, camPush(320, 510, 1.0, 1.08), function (u, d, t) {
  var g = night(t), k = S(u, W(1, 4) - 0.2, W(1, 5) + 0.3), k2 = S(u, W(1, 9) - 0.6, W(1, 9));
  g += G(320, 300, 1, circle(8, 10, 176, INK, false, 0) + circle(0, 0, 174, SK, false, 5) + eye(0, 14, 138, { gx: Math.sin(t * 1.8) * 0.8, gy: 0.4 * k2, sw: 5, lid: 0.25 * k2 }) + P_("M-108 -92 Q0 -136 108 -92", HAIRD, 20));
  g += P_("M320 490 V" + f(lerp(490, 650, k)), "#f6e7b8", 7, ' stroke-dasharray="4 18" stroke-dashoffset="' + f(-t * 30) + '"');
  g += G(320, 800, 1, circle(0, 0, 114, "#f6e3a4", false, 4) + circle(-66, -52, 16, "#e6cd85", false, 2) + circle(72, 44, 13, "#e6cd85", false, 2) + circle(30, -76, 9, "#e6cd85", false, 2) + circle(-50, 66, 9, "#e6cd85", false, 2)) + G(320, 800, 1, P_("M-54 -8 q20 18 40 0 M14 -8 q20 18 40 0", INK, 6) + P_("M-14 40 q14 12 28 0", INK, 5)) + zzz(430, 740, t, k2, "#f6e7b8");
  return g + qm(320, 572, u - W(1, 5), t, 1.05) + tag("Eyes", 142, 500, u - W(1, 4), BLUE, 36) + tag("Sleep", 142, 700, u - W(1, 9), BLUE, 36);
});
shot(2, camMove([330, 560, 1.02], [310, 610, 1.22]), function (u, d, t) {
  var k = S(u, 0.05, 1.2), l = S(u, W(2, 5), W(2, 8)), br = Math.sin(t * 1.7) * 2;
  var g = roomS(t, { lamp: 1 - 0.7 * l });
  g += manS(470, 726, lerp(-28, -88, k), { t: t, lid: l, arm: [lerp(60, 46, k), lerp(-40, -60, k), 70, -120] }) + quiltS(t, br);
  g += lens(430, 480, 100, u - W(2, 5), bg(SK) + eye(0, 8, 80, { lid: l, sw: 3.6 }) + P_("M-58 -48 Q0 -72 58 -48", HAIRD, 11));
  return g + tag("Get comfortable", 330, 430, k > 0.6 && u < W(2, 5) ? u - W(2, 3) : 0, OLIVE, 32) + tag("Close your eyes", 330, 900, u - W(2, 6), ORANGE, 34) + zzz(300, 600, t, l * 0.8, "#f6e7b8");
});
// 3–7: نفس الوش المكبّر
function closeUp(t, o) { var y = 560 + Math.sin(t * 1.7) * 3; return bg("#59627e") + shape("M-120 170 C80 90 560 90 760 170 C800 500 780 900 740 1010 C560 1060 80 1060 -100 1010 C-140 900 -160 500 -120 170 Z", "#dfe5e8", true, 4) + P_("M-20 300 C40 340 30 420 10 480 M650 300 C600 340 610 430 636 480", "#aab4ba", 5) + G(320, 0, 1, shape("M-110 " + (y + 200) + " V1200 H110 V" + (y + 200) + " Z", SK, false, 4) + shape("M-100 " + (y + 330) + " C-220 " + (y + 360) + " -380 " + (y + 380) + " -420 1300 H420 C380 " + (y + 380) + " 220 " + (y + 360) + " 100 " + (y + 330) + " C60 " + (y + 420) + " -60 " + (y + 420) + " -100 " + (y + 330) + " Z", PJ, true, 4)) + face(320, y, 1.85, Object.assign({ t: t, ghost: 0.95 }, o)) + '<rect x="-600" y="-600" width="1840" height="2400" fill="#1a2340" opacity=".1"/>'; }
shot(3, camMove([320, 560, 0.98], [320, 500, 1.12]), function (u, d, t) {
  var l = S(u, 0, 0.7), k = S(u, W(3, 5), W(3, 7) + 0.5);
  var g = closeUp(t, { lid: 0.2 + 0.8 * l, gy: -1.35 * k, glow: k * (0.7 + 0.3 * Math.sin(t * 4)), brow: 0.2 * k });
  [-1, 1].forEach(function (q) { g += arrow(320 + q * 92, 478, 320 + q * 92, 372, ORANGE, 11, S(u, W(3, 6), W(3, 7) + 0.4)); });
  return g + tag("Look up", 320, 885, u - W(3, 6), ORANGE, 46) + lbl(320, 400, 320, 230, "Forehead", INK, (u - W(3, 11)) / 0.5, 32);
});
shot(4, camMove([320, 500, 1.12], [320, 540, 1.04]), function (u, d, t) {
  var dr = S(u, W(4, 10), W(4, 14) + 0.2), hold = clamp(u / W(4, 6)), g = closeUp(t, { lid: 1, gy: lerp(-1.35, 0, dr), glow: 1 - dr });
  if (dr < 0.4) { var c = 2 * Math.PI * 58; g += G(320, 215, pop(u + 0.05) * (1 - dr), circle(5, 7, 74, INK, false, 0) + circle(0, 0, 74, "#f8f2e4", false, 3) + '<circle r="58" fill="none" stroke="#dccfb2" stroke-width="13"/><circle r="58" fill="none" stroke="' + ORANGE + '" stroke-width="13" stroke-dasharray="' + f(c * hold) + ' ' + f(c) + '" transform="rotate(-90)"/>' + T(String(Math.max(1, Math.ceil(3 * hold))), 0, 21, 58, INK, 900)); }
  [-1, 1].forEach(function (q) { g += arrow(320 + q * 92, 410, 320 + q * 92, 505, OLIVE, 11, dr * (1 - S(u, W(4, 14) + 0.2, W(4, 14) + 0.6))); });
  return g + (dr < 0.1 ? tag("Hold", 320, 890, u - 0.1, ORANGE, 46) : tag("Back to center", 320, 890, u - W(4, 11), OLIVE, 42));
});
shot(5, camPush(320, 560, 1.1, 1.22), function (u, d, t) {
  var r = S(u, W(5, 2), W(5, 5) + 0.3), l = S(u, W(5, 6), W(5, 10) + 0.2), gx = r * 1.15 - l * 2.3;
  var g = closeUp(t, { lid: 1, gx: gx }), left = u > W(5, 7);
  g += P_("M160 446 Q320 400 480 446", "#f8f2e4", 9, ' opacity=".85" stroke-dasharray="2 17"') + G(320 + gx * 139, 446 - 23 * (1 - gx * gx / 1.33), 1, circle(0, 0, 17, ORANGE, false, 3));
  return g + (left ? arrow(410, 835, 200, 835, ORANGE, 13, S(u, W(5, 7), W(5, 10))) + tag("Left", 200, 925, u - W(5, 6), ORANGE, 48) : arrow(230, 835, 440, 835, ORANGE, 13, S(u, W(5, 1), W(5, 4))) + tag("Right", 440, 925, u - W(5, 2), ORANGE, 48));
});
function feather(x, y, s, a) { return G(x, y, s, shape("M-120 20 C-90 -34 20 -62 120 -40 C90 20 -10 52 -96 34 Z", "#fbf7ea", true, 3) + P_("M-150 36 C-70 10 40 -20 116 -38", INK, 3) + P_("M-60 6 l-10 -24 M-20 -6 l-12 -28 M24 -16 l-12 -28 M-40 2 l22 26 M4 -12 l24 28 M50 -24 l22 22", "#b9ae92", 2.6), a); }
shot(6, camPush(320, 520, 1.04, 1.1), function (u, d, t) {
  var n = u - W(6, 6), g = closeUp(t, { lid: 1, gx: Math.sin(t * 1.1) * 0.7 });
  g += feather(330 + Math.sin(t * 1.5) * 90, 400 + Math.sin(t * 3) * 18, 1.15, Math.sin(t * 1.5 + 1) * 16) + (n < 0 ? tag("Soft &amp; lazy", 320, 880, u - W(6, 2), OLIVE, 44) : "");
  g += lens(320, 770, 160, n, bg("#c98d72") + face(0 + Math.sin(t * 40) * 2, 6, 0.96, { t: t, lid: 1, brow: -2.4, mouth: "grit", squeeze: 1 }), 0, "#f0b39c");
  return g + G(440, 860, 1, crossMark(0, 0, 1.35, n - 0.35)) + tag("Don't force it", 320, 960, n - 0.15, ORANGE, 36);
});
shot(7, camPush(320, 560, 1.0, 1.1), function (u, d, t) {
  var ph = (u * 0.42) % 1, a = ph * 6.283 - 1.57, hv = S(u, W(7, 6), W(7, 9)), gx = Math.cos(a) * 1.0 * (1 - hv), gy = Math.min(0.5, Math.sin(a) * 1.1) * (1 - hv);
  var g = closeUp(t, { lid: 1, gx: gx, gy: gy + 0.3 * hv, mouth: hv > 0.6 ? "sleep" : "calm" });
  g += G(320, 250, 1, circle(5, 7, 92, INK, false, 0) + circle(0, 0, 92, "#f8f2e4", false, 3) + '<g transform="rotate(' + f(t * 80) + ')">' + P_("M-50 -18 A54 54 0 0 1 44 -32", OLIVE, 13) + P_("M50 18 A54 54 0 0 1 -44 32", OLIVE, 13) + blob("M34 -58 L62 -22 L22 -18 Z", OLIVE) + blob("M-34 58 L-62 22 L-22 18 Z", OLIVE) + '</g>');
  [-1, 1].forEach(function (q) { var yy = lerp(330, 596, hv) + Math.sin(t * 2.4 + q) * 5 * hv; if (hv > 0) g += op(hv, P_("M" + (320 + q * 92) + " 572 V" + f(yy + 14), INK, 4) + G(320 + q * 92, yy + 60, 0.9, shape("M-30 -34 H30 L46 34 H-46 Z", "#6e7480", true, 3.4) + '<path d="M-13 -34 a13 13 0 0 1 26 0" fill="none" stroke="' + INK + '" stroke-width="7"/>' + T("Zz", 0, 20, 34, "#fff", 900))); });
  return g + (hv < 0.3 ? tag("Repeat", 320, 880, u - 0.1, OLIVE, 44) : tag("Heavy eyes", 320, 860, u - W(7, 6), BLUE, 44));
});
shot(8, camMove([320, 520, 0.92], [350, 520, 1.3]), function (u, d, t) {
  var k = S(u, 0, 0.6), g = papr();
  g += headS(300, 500, 1.75, { t: t, lid: 1, vis: 0.4 });
  if (k < 1) g += op(1 - k, bg("#59627e") + face(320, 520, 1.85, { t: t, lid: 1 }));
  return g + qm(480, 250, u - 0.55, t, 1.2) + qm(130, 200, u - 0.8, t + 1, 0.8);
});
// 9: الست عضلات (العين اليمين من قدام)
shot(9, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var g = papr(), c = [320, 500], st = W(9, 5) - 0.15, g2 = "", n = 0, gx = Math.sin(t * 1.6) * 0.6, gy = Math.cos(t * 1.3) * 0.4;
  g += shape("M320 180 C520 170 610 320 600 500 C592 690 480 800 320 806 C160 810 60 690 46 510 C36 320 130 186 320 180 Z", "#efd9b0", true, 4) + shape("M320 236 C478 230 548 350 542 504 C536 654 446 744 320 750 C196 754 112 656 102 510 C94 352 172 240 320 236 Z", "#d9a78c", true, 3);
  var M = [["M320 236 L320 400", 74, 0], ["M320 750 L320 610", 74, 0], ["M104 505 L230 500", 74, 1], ["M540 505 L410 500", 74, 1], ["M470 262 C420 292 372 330 262 412", 40, 2], ["M478 712 C420 708 330 690 238 588", 40, 2]];
  M.forEach(function (m, i) { var on = pop(u - st - i * 0.14); if (on > 0) n = i + 1; var col = on > 0 ? MUS : "#c9b3a2", w = m[1] + (on > 0 ? Math.sin(t * 5 + i) * 4 : 0); g2 += P_(m[0], INK, w + 7, ' style="stroke-linecap:butt"') + P_(m[0], col, w, ' style="stroke-linecap:butt"'); [-0.3, -0.1, 0.1, 0.3].forEach(function (q) { var v = i < 2 ? [q * w, 0] : i < 4 ? [0, q * w] : [q * w * 0.6, q * w * 0.8]; g2 += '<g transform="translate(' + f(v[0]) + ' ' + f(v[1]) + ')">' + P_(m[0], on > 0 ? "#8e352c" : "#a8917f", 2.4) + '</g>'; }); });
  g += g2 + circle(470, 262, 20, "#e8dfc6", false, 3.4);
  g += circle(c[0], c[1], 138, "#fdfaf2", false, 4.4) + P_("M206 440 q26 8 36 26 M212 560 q24 -6 34 -20 M434 440 q-24 8 -34 24 M430 566 q-22 -8 -30 -24", "#d98a7c", 2.6);
  g += G(c[0] + gx * 38, c[1] + gy * 34, 1, circle(0, 0, 62, IRIS, false, 4) + '<circle r="46" fill="none" stroke="#2f5f77" stroke-width="11" stroke-dasharray="6 9"/>' + circle(0, 0, 27, "#1d1a18", false, 0) + circle(-20, -22, 11, "#fff", false, 0));
  M.forEach(function (m, i) { var p = [[320, 292], [320, 700], [152, 503], [490, 503], [424, 300], [420, 716]][i]; g += pbub(p[0], p[1], u - st - i * 0.14, circle(0, 0, 23, "#f8f2e4", false, 3) + T(String(i + 1), 0, 10, 28, ORANGE, 900)); });
  return g + tag("6 eye muscles", 320, 900, u - st - 0.2, ORANGE, 44);
});
// 10: نط بين النقط
shot(10, camPush(320, 520, 1.0, 1.05), function (u, d, t) {
  var g = bg("#bcd6de") + G(90 + t * 3, 110, 1, E(0, 0, 70, 22, "#fff", 0) + E(30, -16, 40, 24, "#fff", 0));
  g += R(-20, 120, 200, 420, "#c98f74", 3.4) + R(178, 200, 150, 340, "#d9bd8a", 3.4) + R(500, 90, 200, 450, "#a9b49a", 3.4); var i, j; for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) g += R(8 + i * 56, 146 + j * 76, 34, 46, "#f2e3b0", 2.4) + (i < 2 ? R(196 + i * 66, 226 + j * 70, 42, 42, "#e9f0ee", 2.4) + R(522 + i * 74, 120 + j * 80, 44, 52, "#f2e3b0", 2.4) : "");
  g += R(-600, 540, 1840, 40, "#cfc7b6", 3) + R(-600, 580, 1840, 130, "#5a5c62", 3.4) + P_("M-600 646 H1240", "#e8dfc0", 6, ' stroke-dasharray="40 34"') + R(-600, 706, 1840, 900, "#e9dcc0", 3.4);
  var cx = wrap(300 + t * 60, -120, 760);
  g += R(182, 470, 150, 70, "#7a4a34", 3.2) + shape("M174 440 H340 L330 478 H184 Z", ORANGE, true, 3) + T("CAFE", 257, 520, 34, "#f8f2e4", 900);
  g += G(cx, 640, 1, shape("M-84 10 C-86 -22 -60 -24 -48 -26 C-34 -58 34 -58 50 -26 C76 -24 86 -14 84 10 Z", GOLD, true, 3.2) + shape("M-34 -28 C-26 -46 -6 -48 -2 -48 V-28 Z M8 -28 V-48 C24 -46 32 -40 38 -28 Z", "#e2eef2", false, 2.4) + circle(-48, 12, 17, "#2b2b2e", false, 3) + circle(50, 12, 17, "#2b2b2e", false, 3));
  // كلب وبالونة ومشاة
  g += G(430, 536, 1, P_("M0 0 q14 -40 " + f(8 + Math.sin(t * 14) * 10) + " -34", "#8a5a34", 9) + shape("M-70 -34 C-60 -46 -10 -44 4 -34 L6 0 H-6 L-10 -14 H-50 L-54 0 H-66 Z", "#a8703f", true, 3) + circle(-78, -46, 19, "#a8703f", false, 3) + P_("M-74 -58 q12 8 6 24", INK, 6) + circle(-84, -50, 3, INK, false, 0) + circle(-97, -43, 4, INK, false, 0));
  var by = 250 + Math.sin(t * 1.4) * 12; g += P_("M430 " + f(by + 50) + " q10 60 -4 120", INK, 2.4) + shape("M430 " + f(by + 52) + " C380 " + f(by + 10) + " 390 " + f(by - 50) + " 430 " + f(by - 50) + " C470 " + f(by - 50) + " 480 " + f(by + 10) + " 430 " + f(by + 52) + " Z", "#c4532c", true, 3);
  var PT = [[256, 460], [430, by], [350, 494], [clamp((cx - 60) / 520) * 520 + 60, 612], [92, 250], [566, 236], [430, 510]], n = Math.floor(u * 3), q = PT[n % 7], p = PT[(n + 6) % 7], fr = clamp((u * 3 - n) / 0.25), X = lerp(p[0], q[0], fr), Y = lerp(p[1], q[1], fr);
  for (i = 3; i > 0; i--) { var a = PT[(n - i + 7) % 7], b = PT[(n - i + 8) % 7]; if (n >= i) g += P_("M" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]), "#fff", 5, ' opacity="' + f(0.95 - i * 0.24) + '" stroke-dasharray="12 9"'); }
  g += '<circle cx="' + f(X) + '" cy="' + f(Y) + '" r="42" fill="#fff" opacity=".25"/><circle cx="' + f(X) + '" cy="' + f(Y) + '" r="42" fill="none" stroke="' + INK + '" stroke-width="12"/><circle cx="' + f(X) + '" cy="' + f(Y) + '" r="42" fill="none" stroke="' + ORANGE + '" stroke-width="7"/>';
  g += [170, 470].map(function (x, k) { return G(x, 856, 1, circle(6, 8, 124, INK, false, 0) + circle(0, 0, 122, SK, false, 4) + eye(0, 14, 98, { gx: (X - 320) / 270, gy: (Y - 430) / 230, sw: 4 }) + P_("M-74 -64 Q0 -96 74 -64", HAIRD, 14)); }).join("");
  return g + tag("3 times a second", 320, 716, u - W(10, 10), ORANGE, 38);
});
shot(11, camMove([320, 520, 1.0], [350, 500, 1.16]), function (u, d, t) {
  var n = Math.floor(t * 3), gy = [-0.9, 0.7, -0.2, 0.9, -0.6][n % 5], x = 300, y = 500, s = 1.8, g = papr();
  g += '<circle cx="280" cy="400" r="' + f(330 + 12 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity=".35"/>' + headS(x, y, s, { t: t, gy: gy, sig: S(u, 0.2, 0.7) });
  var b = HP(x, y, s, 0, -80), e = HP(x, y, s, 60, 26);
  return g + lbl(b[0], b[1], 230, 130, "Brain", ORANGE, (u - W(11, 1)) / 0.45, 38) + lbl(e[0], e[1], 420, 800, "Jump signals", INK, (u - W(11, 3)) / 0.45, 34);
});
shot(12, camMove([320, 500, 1.06], [290, 510, 1.12]), function (u, d, t) {
  var l = S(u, W(12, 2), W(12, 4) + 0.3), q = S(u, W(12, 6), W(12, 11) + 0.2), x = 300, y = 500, s = 1.8, g = papr() + op(q, night(t));
  if (l < 1) g += op(1 - l, arrows(t, 640, 470, 530, 500, 5, GOLD, 120));
  g += headS(x, y, s, { t: t, lid: l, vis: 1 - 0.92 * q, quiet: q, sleep: q > 0.6 });
  var v = HP(x, y, s, -98, -4);
  return g + lbl(v[0], v[1], 190, 800, "Visual brain", INK, (u - W(12, 7)) / 0.45, 34) + tag("Quiet", 460, 190, u - W(12, 11) + 0.1, BLUE, 46);
});
shot(13, camPush(320, 510, 1.0, 1.07), function (u, d, t) {
  var al = S(u, W(13, 3), W(13, 5) + 0.5), g = night(t), i, dd = "";
  g += headS(300, 690, 1.35, { t: t, lid: 1, sleep: 1 });
  [[-60, -140], [-10, -152], [44, -148], [92, -118]].forEach(function (q, k) { var p = HP(300, 690, 1.35, q[0], q[1]); g += P_("M" + f(p[0]) + " " + f(p[1]) + " C" + f(p[0]) + " " + f(p[1] - 60) + " " + (250 + k * 48) + " 470 " + (250 + k * 48) + " 390", INK, 6) + P_("M" + f(p[0]) + " " + f(p[1]) + " C" + f(p[0]) + " " + f(p[1] - 60) + " " + (250 + k * 48) + " 470 " + (250 + k * 48) + " 390", ["#c4532c", "#6b7d3c", "#46698a", "#d6a24a"][k], 3.4) + circle(p[0], p[1], 11, "#dfe4e6", false, 2.6); });
  g += card(50, 120, 540, 290, "#f8f2e4") + clipD("M53 123 h534 v284 h-534 Z", '<rect x="50" y="120" width="540" height="290" fill="url(#grid)"/>' + (function () { for (i = 0; i <= 178; i++) { var x = 53 + i * 3, tt = t * 1.0 + i * 0.012, fast = (Math.sin(tt * 61) + Math.sin(tt * 97 + 1) * 0.9 + Math.sin(tt * 143) * 0.6) * 13, slow = Math.sin(tt * 24) * (56 + 14 * Math.sin(tt * 2.2)), k = clamp((i / 178 - 1 + al * 1.7) / 0.5); dd += (i ? " L" : "M") + f(x) + " " + f(278 + lerp(fast, slow, k)); } return P_(dd, al > 0.5 ? BLUE : ORANGE, 6); })());
  return g + (al < 0.35 ? tag("Awake: fast &amp; messy", 320, 160, u - 0.1, ORANGE, 30) : tag("Alpha waves", 320, 160, u - W(13, 4), BLUE, 40)) + arrow(560, 390, 560, 200, BLUE, 11, S(u, W(13, 7), W(13, 8) + 0.2));
});
shot(14, camMove([320, 400, 1.12], [320, 450, 1.2]), function (u, d, t) {
  var gx = Math.sin(t * 1.5) * 1.1, g = bedTop(t, { lid: 1, gx: gx, ghost: 0.9, mouth: "sleep", dark: 0.32 }), k = u - W(14, 8), dd = "";
  if (k > 0) { g += G(320, 690, pop(k), card(-240, -110, 480, 220, SK) + eye(-112, -20, 88, { lid: 1, ghost: 1, gx: gx, sw: 4 }) + eye(112, -20, 88, { lid: 1, ghost: 1, gx: gx, sw: 4 }) + P_("M-180 78 H180", "#c08a68", 7) + circle(gx * 158, 78, 15, ORANGE, false, 3) + blob("M-206 78 l26 -14 v28 Z M206 78 l-26 -14 v28 Z", INK)); }
  return g + zzz(450, 220, t, 1, "#f6e7b8") + tag("Drifting off…", 320, 560, u < W(14, 6) + 0.2 ? u - W(14, 4) : 0, BLUE, 38) + tag("All by themselves", 320, 540, u - W(14, 15), OLIVE, 36);
});
shot(15, camPush(320, 510, 1.0, 1.06), function (u, d, t) {
  var gx = Math.sin(t * 1.5) * 1.1, k = S(u, W(15, 3), W(15, 5)), g = papr() + '<rect x="-600" y="522" width="1840" height="1200" fill="' + NAVY + '"/>' + P_("M-600 522 H1240", INK, 5);
  for (var i = 0; i < 22; i++) g += circle(hash(i) * 640, 545 + hash(i + 7) * 480, 1.6 + 1.6 * Math.abs(Math.sin(t + i)), "#f6e7b8", false, 0);
  var pr = function (y, a) { return G(320, y, a, circle(0, 0, 1, INK, false, 0) + card(-262, -120, 524, 240, SK) + eye(-122, 10, 98, { lid: 1, ghost: 1, gx: gx, sw: 4 }) + eye(122, 10, 98, { lid: 1, ghost: 1, gx: gx, sw: 4 }) + P_("M-204 -72 Q-122 -104 -44 -72 M204 -72 Q122 -104 44 -72", HAIRD, 13)); };
  g += pr(300, 0.98) + (k > 0 ? op(k, pr(770, 0.98)) : "");
  g += op(k, P_("M" + f(200 + gx * 40) + " 450 V640 M" + f(440 + gx * 40) + " 450 V640", OLIVE, 5, ' stroke-dasharray="4 14" stroke-dashoffset="' + f(-t * 40) + '"'));
  return g + tag("Your exercise", 320, 110, u - W(15, 1), ORANGE, 38) + tag("Falling asleep", 320, 960, u - W(15, 11), BLUE, 38) + pbub(320, 522, u - W(15, 3), circle(4, 6, 56, INK, false, 0) + circle(0, 0, 56, "#f8f2e4", false, 3.4) + P_("M-26 -11 H26 M-26 13 H26", OLIVE, 12)) + zzz(500, 650, t, k, "#f6e7b8");
});
// 16: مفتاح النوم السحري
shot(16, camPush(320, 510, 1.02, 1.08), function (u, d, t) {
  var on = Math.sin(u * 5.4) > 0 ? 1 : 0, n = u - W(16, 5), g = bg("#c8bb9b") + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#grid)" opacity=".5"/>';
  if (n < 0) {
    g += R(168, 250, 304, 450, INK, 0, 26) + R(160, 240, 304, 450, "#f4efe0", 4, 26) + '<rect x="160" y="240" width="304" height="450" rx="26" fill="url(#hatch)" opacity=".5"/>' + T("SLEEP", 312, 316, 52, BLUE, 900) + R(232, 350, 160, 260, "#d9d2bf", 3.6, 14) + (on ? R(244, 362, 136, 120, "#fbf8ee", 3.4, 10) + R(244, 482, 136, 116, "#b9b19c", 3.4, 10) : R(244, 362, 136, 116, "#b9b19c", 3.4, 10) + R(244, 478, 136, 120, "#fbf8ee", 3.4, 10)) + T("ON", 312, 434, 32, INK, 800) + T("OFF", 312, 556, 32, INK, 800) + circle(312, 652, 9, STEEL, false, 2.4);
    g += sparkle(312, 460, t, 1, 7, 235) + G(420, on ? 470 : 580, 1, P_("M60 60 L330 330", INK, 92) + P_("M60 60 L330 330", PJ, 84) + shape("M-62 -30 C-70 -52 -44 -62 -30 -46 L22 4 C40 -14 84 6 92 44 C96 84 60 100 30 84 C6 70 -10 36 -62 -30 Z", SK, true, 3.6));
    return g + G(312, 470, 1, crossMark(0, 0, 3.2, u - W(16, 4))) + tag("No magic switch", 320, 800, u - W(16, 3), ORANGE, 40);
  }
  [["#c8944a", SK, 1], ["#2a2220", "#8d5b3c", 1], ["#8a3f22", "#f6d6bf", 0], ["#3a2a24", "#c98d62", 1]].forEach(function (q, i) {
    var x = i % 2 ? 470 : 170, y = i < 2 ? 320 : 700, awake = !q[2], h = R(-122, -140, 244, 280, awake ? "#e9c98f" : NAVYL, 3.6, 18) + E(0, 40, 104, 74, "#e3e8ea", 3);
    if (i > 1) h += shape("M-78 -10 C-100 70 -88 100 -70 116 H70 C88 100 100 70 78 -10 Z", q[0], true, 3);
    h += circle(0, 10, 72, q[1], false, 3.2) + shape("M-74 6 C-86 -70 -40 -92 2 -90 C48 -90 86 -66 74 6 C60 -30 30 -40 -10 -38 C-40 -36 -62 -24 -74 6 Z", q[0], true, 3);
    h += awake ? eye(-28, 10, 19, { gx: Math.sin(t * 5), sw: 2.2 }) + eye(28, 10, 19, { gx: Math.sin(t * 5), sw: 2.2 }) + P_("M-15 52 Q0 42 15 52", INK, 3.4) : P_("M-42 10 q14 12 28 0 M14 10 q14 12 28 0", INK, 4) + E(0, 48, 8, 6, "#7a2f2a", 2.4);
    g += G(x, y, pop(n - i * 0.08), clipD("M-104 -140 H104 Q122 -140 122 -122 V122 Q122 140 104 140 H-104 Q-122 140 -122 122 V-122 Q-122 -140 -104 -140 Z", h + shape("M-140 110 C-60 88 60 88 140 110 V200 H-140 Z", QUILT, true, 3)) + R(-122, -140, 244, 280, "none", 4, 18) + (q[2] ? zzz(50, -60, t + i, 1, "#f6e7b8") : "")) + (awake ? G(x + 92, y - 116, 1, circle(0, 0, 36, "#f8f2e4", false, 3) + crossMark(0, 0, 0.62, n - 0.45)) : okk(x + 92, y - 116, n - 0.3 - i * 0.05, 0.74));
  });
  return g + tag("Not for everyone", 320, 920, u - W(16, 9), ORANGE, 38);
});
shot(17, camMove([320, 520, 1.0], [320, 440, 1.12]), function (u, d, t) {
  var k = S(u, W(17, 6), W(17, 8) + 0.5), g = night(t), P = [], i, N = 120, x, y;
  g += headS(270, 800, 1.35, { t: t, lid: 1, sleep: k > 0.5 });
  g += circle(332, 590, 14, "#f8f2e4", false, 3) + circle(352, 556, 21, "#f8f2e4", false, 3) + shape("M110 480 C40 470 30 370 96 340 C70 240 180 190 246 228 C290 150 430 160 450 232 C540 210 600 290 560 358 C614 400 580 490 500 484 C460 530 380 526 350 498 C290 536 200 530 176 494 C150 506 124 500 110 480 Z", "#f8f2e4", true, 4);
  for (i = 0; i <= N; i++) { var p = i / N, w = p * 40; x = lerp(320 + (Math.sin(w * 1.7) * 0.6 + Math.sin(w * 0.63 + t * 0.9) * 0.55) * 135, 120 + p * 420, k); y = lerp(360 + (Math.cos(w * 1.31 + t * 1.2) * 0.6 + Math.sin(w * 0.9) * 0.5) * 100, 360 - Math.sin(p * 6.283 * 1.5) * 50, k); P.push([x, y]); }
  g += P_(smooth(P), k > 0.6 ? OLIVE : ORANGE, lerp(4.5, 9, k));
  if (k < 0.5) g += op(1 - k * 2, [["Work?", 170, 290], ["Bills?", 470, 300], ["Tomorrow?", 320, 440]].map(function (q, j) { return tag(q[0], q[1] + Math.sin(t * 6 + j * 2) * 9, q[2] + Math.cos(t * 7 + j) * 7, u - 0.25 - j * 0.2, ORANGE, 27); }).join(""));
  if (k > 0.7) { var q = along(P, 0.5 - 0.4 * Math.cos(t * 1.2)); g += op((k - 0.7) / 0.3, eye(q[0], q[1], 36, { sw: 3 })); }
  return g + (u < W(17, 6) ? tag("Busy mind", 320, 110, u - W(17, 4), ORANGE, 40) : tag("One simple thing", 320, 110, u - W(17, 8), OLIVE, 40));
});
shot(18, camMove([300, 560, 1.06], [230, 640, 1.34]), function (u, d, t) {
  var c0 = W(18, 6), mv = S(u, c0, c0 + 0.8), op1 = S(u, c0 - 0.4, c0) * (1 - S(u, c0 + 0.95, c0 + 1.3)), br = Math.sin(t * 1.7) * 2, inn = u > c0 + 0.8;
  var x = lerp(330, 78, mv), y = lerp(560, 690, mv) - Math.sin(mv * 3.14) * 60;
  var g = roomS(t, { lamp: 1, drawer: op1, inD: inn ? function () { return G(78, 700, 0.8, phone(56, 92), 84); } : null });
  // الدراع بيوصل للكومودينو: نحسب مكان الإيد بالنسبة للجسم وهو نص قاعد
  var a = -52, hx = 430, hy = 740, r = -a * Math.PI / 180, back = S(u, c0 + 1.1, c0 + 1.8), tx = lerp(x, 330, back) - hx, ty = lerp(y, 690, back) - hy, lx = tx * Math.cos(r) - ty * Math.sin(r), lY = tx * Math.sin(r) + ty * Math.cos(r);
  g += manS(hx, hy, a, { t: t, arm: [lx, lY, lx * 0.5 + 70, (lY - 146) / 2 + 30 * (1 - mv)] }) + quiltS(t, br);
  if (!inn) g += G(x, y - 34, 1, '<circle r="90" fill="url(#glowW)" opacity=".8"/>' + phone(56, 92, R(-20, -30, 40, 26, "#e59a7a", 1.6, 4) + R(-20, 4, 40, 26, "#8fb0c0", 1.6, 4)), lerp(10, 80, mv)) + circle(x, y, 15, SK, false, 2.8);
  var k = u - W(18, 9);
  return g + tag("Phone away", 290, 440, inn && k < 0 ? u - c0 - 0.8 : 0, OLIVE, 32) + (k > 0 ? G(300, 345, pop(k) * 0.64, circle(6, 8, 122, INK, false, 0) + circle(0, 0, 120, "#f8f2e4", false, 4) + blob("M0 0 L0 -104 A104 104 0 0 1 0 104 Z", ORANGE, ' opacity=".35"') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return '<g transform="rotate(' + i * 30 + ')">' + P_("M0 -104 V-90", INK, 5) + '</g>'; }).join("") + P_("M0 0 V-64", INK, 9) + '<g transform="rotate(' + f(180 * S(k, 0, 1.1)) + ')">' + P_("M0 0 V-90", ORANGE, 8) + '</g>' + circle(0, 0, 10, INK)) + tag("30 min before bed", 290, 468, k - 0.25, ORANGE, 24) : "");
});
shot(19, camPush(320, 520, 1.0, 1.07), function (u, d, t) {
  var g = bg("#2c3550"), i, a = S(u, W(19, 5), W(19, 9)), sc = (t * 420) % 230;
  g += '<circle cx="190" cy="600" r="' + f(420 + 14 * Math.sin(t * 6)) + '" fill="url(#glowW)" opacity=".75"/>';
  g += headS(452, 420, 1.18, { t: t, lid: 0, vis: 0.6 + 0.4 * a }).replace("<g transform=\"translate(452.0 420.0) scale(1.2)\">", '<g transform="translate(452 420) scale(-1.18 1.18)">');
  for (i = 0; i < 6; i++) { var p = (t * 0.9 + i / 6) % 1; g += op(Math.sin(p * 3.14), P_("M" + f(lerp(236, 296, p)) + " " + f(530 + i * 14 - p * (90 + i * 13)) + " l26 -18", GOLD, 7)); }
  var post = function (y, j) { return R(-104, y, 208, 214, "#fbf8ee", 2.6, 10) + circle(-78, y + 26, 14, [ORANGE, BLUE, OLIVE][j % 3], false, 2) + P_("M-54 " + (y + 26) + " h90", "#9a9484", 7) + R(-92, y + 50, 184, 116, ["#e9b38f", "#a9c6d2", "#c3cf9c"][j % 3], 2.4, 6) + (j % 3 === 0 ? circle(0, y + 108, 30, GOLD, false, 2.4) : j % 3 === 1 ? shape("M-80 " + (y + 164) + " L-20 " + (y + 80) + " L20 " + (y + 130) + " L50 " + (y + 96) + " L84 " + (y + 164) + " Z", "#6d8f7a", false, 2.4) : heart(0, y + 108, 1.4)) + heart(-76, y + 190, 0.7); };
  var st = Math.floor(t * 420 / 230), inner = ""; for (i = -1; i < 4; i++) inner += post(-220 + i * 230 - sc, ((i + st) % 3 + 3) % 3);
  g += G(132, 660, 0.82, R(-122, -232, 256, 480, INK, 0, 34) + phone(256, 480, inner), -7);
  var th = ((t * 420) % 230) / 230; g += G(176, 830 - Math.sin(th * 3.14) * 90, 0.86, P_("M20 60 L130 420", INK, 92) + P_("M20 60 L130 420", SK, 84) + shape("M-34 -44 C-34 -76 30 -80 36 -46 L52 70 H-14 Z", SK, false, 3.6) + shape("M-22 -46 C-20 -68 18 -70 22 -46 C18 -34 -18 -34 -22 -46 Z", "#fbe6da", false, 2.4));
  var b = [452, 340]; g += G(b[0], b[1], a, sunS(0, 0, 26, t * 3));
  return g + tag("Bright light", 150, 320, u - W(19, 1), ORANGE, 28) + tag("Stay awake!", 440, 830, u - W(19, 8), ORANGE, 40);
});
shot(20, camPush(320, 510, 1.0, 1.06), function (u, d, t) {
  var c0 = W(20, 15) - 0.1, race = u > c0, k = S(u, W(20, 5), W(20, 11) + 0.4), g = night(t), fast = Math.sin(t * 15) * 0.8 + Math.sin(t * 23) * 0.45, gx = race ? fast : Math.sin(t * 0.8) * 0.15, gy = race ? Math.sin(t * 19) * 0.4 : 0;
  g += face(320, 330, 1.5, { t: t, lid: 1, gx: clamp((gx + 1.2) / 2.4) * 2.4 - 1.2, gy: gy, ghost: 0.95, mouth: "sleep" });
  if (race) [-1, 1].forEach(function (q) { g += P_("M" + (320 + q * 138) + " 296 l" + q * 30 + " -16 M" + (320 + q * 142) + " 330 h" + q * 36 + " M" + (320 + q * 138) + " 362 l" + q * 30 + " 16", ORANGE, 8, ' opacity="' + f(0.5 + 0.5 * Math.sin(t * 20)) + '"'); });
  // منحنى النوم لحد ٩٠ دقيقة
  g += card(36, 640, 568, 330, "#f8f2e4") + P_("M90 680 V900 H570", INK, 4);
  var P = [[92, 706], [140, 742], [170, 742], [200, 800], [240, 800], [270, 868], [350, 868], [386, 800], [410, 800], [450, 726], [480, 726]], pr = race ? 1 : k * 0.97, Q = []; for (var i = 0; i <= 60; i++) Q.push(along(P, pr * i / 60));
  g += '<rect x="444" y="684" width="110" height="216" fill="' + ORANGE + '" opacity="' + f(race ? 0.22 + 0.1 * Math.sin(t * 8) : 0.1) + '"/>' + P_(poly(Q), INK, 13) + P_(poly(Q), BLUE, 8) + circle(Q[60][0], Q[60][1], 14, ORANGE, false, 3);
  g += T("0 min", 112, 942, 27, INK, 800) + T(Math.round(90 * (race ? 1 : k)) + " min", 480, 942, 34, ORANGE, 900) + op((k - 0.45) * 4, T("Deep sleep", 312, 760, 24, GREY, 800));
  return g + (race ? tag("Racing again!", 320, 590, u - c0, ORANGE, 40) : tag("Asleep", 320, 590, u - W(20, 2), BLUE, 36)) + zzz(490, 150, t, race ? 0 : 1, "#f6e7b8");
});
shot(21, camMove([320, 540, 1.0], [320, 480, 1.08]), function (u, d, t) {
  var k = pop(u - W(21, 7) + 0.3), fast = Math.sin(t * 15) * 0.8 + Math.sin(t * 23) * 0.4, g = '<g transform="translate(0 400)">' + bedTop(t, { lid: 1, gx: fast, ghost: 0.9, mouth: "sleep", dark: 0.3 }) + '</g>';
  g += circle(420, 512, 15, "#f8f2e4", false, 3) + circle(400, 470, 24, "#f8f2e4", false, 3);
  var cl = "M90 440 C10 430 0 330 66 296 C30 200 120 120 206 152 C250 60 410 60 446 142 C540 110 630 190 594 280 C650 330 620 440 536 436 C490 476 400 470 366 446 C300 484 200 478 170 442 C140 456 110 452 90 440 Z", b = Math.sin(t * 1.6) * 12;
  var dr = bg("#8fb7d6") + sunS(500, 190, 34, t) + E(120, 230, 70, 22, "#fff", 0) + E(wrap(520 - t * 40, -80, 720), 320, 90, 26, "#fff", 0, ' opacity=".85"') + E(wrap(200 - t * 60, -80, 720), 390, 110, 30, "#fff", 0);
  for (var i = 0; i < 9; i++) dr += R(wrap(i * 86 - t * 34, -90, 690), 420 - hash(i) * 60, 62, 140, ["#c98f74", "#d9bd8a", "#a9b49a"][i % 3], 2.6);
  // حوت طاير وعليه الراجل
  dr += G(310, 338 + b, 0.92, '<g transform="translate(-150 0) rotate(' + f(Math.sin(t * 3) * 10) + ')">' + shape("M10 0 C-20 -20 -40 -60 -74 -58 C-66 -34 -58 -18 -34 0 C-58 10 -70 26 -70 46 C-34 44 -10 20 10 10 Z", "#4f77a0", true, 3) + '</g>' + shape("M-160 0 C-100 -40 -20 -74 70 -66 C140 -58 176 -20 166 18 C150 66 40 76 -40 54 C-90 40 -130 20 -160 0 Z", "#5f89b2", true, 3.4) + shape("M166 18 C150 66 40 76 -40 54 C20 52 100 44 166 18 Z", "#e8eef0", false, 2.8) + circle(120, -8, 7, INK, false, 0) + '<g transform="rotate(' + f(Math.sin(t * 2.4) * 14) + ' 30 40)">' + shape("M20 38 C10 80 -20 100 -46 104 C-44 70 -30 50 -10 36 Z", "#4f77a0", true, 3) + '</g>' + G(10, -68, 0.56, manS(0, 0, 6, { t: t, arm: [110, -170 + Math.sin(t * 5) * 14, 60, -120] }) + P_("M0 6 C40 10 60 30 56 70", INK, 38) + P_("M0 6 C40 10 60 30 56 70", PJD, 31)));
  if (k > 0) g += '<g transform="translate(320 440) scale(' + f(k * 0.98) + ') translate(-320 -440)">' + clipD(cl, dr) + '<path d="' + cl + '" fill="none" stroke="' + INK + '" stroke-width="13"/><path d="' + cl + '" fill="none" stroke="#f8f2e4" stroke-width="7"/></g>';
  return g + (k > 0 ? G(120, 540, 1, tag("REM", 0, 0, 1, ORANGE, 46)) + tag("Vivid dreams", 320, 905, u - W(21, 8), BLUE, 40) : tag("REM", 320, 200, u - W(21, 1), ORANGE, 84) + tag("Rapid Eye Movement", 320, 330, u - W(21, 1) - 0.35, INK, 34));
});
