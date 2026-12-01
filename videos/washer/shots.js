// غسالة أوتوماتيك: سكتش. كل سطر ليه مشهد، من 0 لـ20.
var STILL = {};
var STEEL = "#9aa0a6", BODY = "#f1ece0", GLASSD = "#4c5559", WATER = "#5f8fb3", DIRT = "#7a5a3a", CONC = "#a8a294", RUBBER = "#3a3633";
var CLOTH = ["#c4532c", "#46698a", "#d4a23a", "#6b7d3c", "#8a5a6a", "#4f7aa0"];
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" fill="none"' + (ex || "") + '/>'; }
function hatchR(x, y, w, h) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#hatch)"/>'; }
function frac(x) { return x - Math.floor(x); }
function bubble(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function qMark(x, y, k) { return bubble(x, y, k, circle(0, 0, 62, BONE, false, 3) + T("؟", 0, 34, 100, ORANGE, 900)); }
function clip(id, d, inner) { return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function circD(x, y, r) { return "M" + f(x - r) + " " + f(y) + " a" + f(r) + " " + f(r) + " 0 1 0 " + f(2 * r) + " 0 a" + f(r) + " " + f(r) + " 0 1 0 " + f(-2 * r) + " 0Z"; }
function check(x, y, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(0, 0, 34, OLIVE, false, 3) + '<path d="M-15 0 L-4 12 L17 -12" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }

// تيشيرت صغير
function tshirt(x, y, s, rot, col) { return G(x, y, s, '<path d="M-14 -12 L-6 -16 Q0 -11 6 -16 L14 -12 L21 -3 L13 1 L12 16 L-12 16 L-13 1 L-21 -3 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M-14 -12 L-6 -16 Q0 -11 6 -16 L14 -12 L21 -3 L13 1 L12 16 L-12 16 L-13 1 L-21 -3 Z" fill="url(#hatch)"/>', rot); }
// كومة هدوم متطبقة نضيفة
function folded(x, y, k, t) { var s = ""; for (var i = 0; i < 4; i++) s += R(x - 110 + (i % 2) * 6, y - i * 38, 220, 38, CLOTH[i], 2.4, 8) + line(x - 95 + (i % 2) * 6, y - i * 38 + 19, x + 95, y - i * 38 + 19, "rgba(0,0,0,.15)", 2.5); if (k > 0) for (var j = 0; j < 4; j++) { var a = t * 2 + j * 1.6, q = 0.5 + 0.5 * Math.sin(a * 2); s += G(x - 140 + j * 95, y - 190 + (j % 2) * 50, q * k, '<path d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4Z" fill="#f2c94c" stroke="' + INK + '" stroke-width="1.5"/>'); } return s; }

// ── الحلة من قدام (جوه الإزاز): ang زاوية الحلة، o.water مستوى المية 0..1، o.mode: "tumble" تقليب أو "press" عصر
function drum(r, ang, t, o) {
  o = o || {}; var id = "dr" + (++CLIPN), s = '<rect x="' + (-r) + '" y="' + (-r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="' + GLASSD + '"/>';
  // خروم الحلة بتلف معاها
  var holes = ""; for (var ring_ = 0; ring_ < 3; ring_++) { var rr = r * (0.42 + ring_ * 0.22), n = 10 + ring_ * 6; for (var i = 0; i < n; i++) { var a = (ang + i * 360 / n + ring_ * 9) * Math.PI / 180; holes += '<circle cx="' + f(rr * Math.cos(a)) + '" cy="' + f(rr * Math.sin(a)) + '" r="' + f(r * 0.022) + '" fill="#2f3437"/>'; } }
  s += '<circle r="' + f(r) + '" fill="#7d868b"/>' + holes;
  // المية تحت
  var w = o.water || 0;
  if (w > 0) { var wy = r - 2 * r * w * 0.55, d = "M" + (-r) + " " + f(wy); for (var x = -r; x <= r; x += 8) d += " L" + x + " " + f(wy + 3 * Math.sin(x * 0.08 + t * 4)); d += " L" + r + " " + r + " L" + (-r) + " " + r + "Z"; s += '<path d="' + d + '" fill="' + (o.dirty ? "#8b7a5c" : WATER) + '" opacity=".75"/>'; }
  // الهدوم
  var n2 = o.n || 5;
  for (var k = 0; k < n2; k++) {
    var x2, y2, rot;
    if (o.mode === "press") { var a2 = (ang + k * 360 / n2) * Math.PI / 180, rr2 = r * 0.8; x2 = rr2 * Math.cos(a2); y2 = rr2 * Math.sin(a2); rot = ang + k * 360 / n2 + 90; }
    else {
      var p = frac((o.ph != null ? o.ph : t * 0.45) + k / n2), dir = o.dir || 1;
      if (p < 0.6) { var q = p / 0.6, a3 = (90 - dir * q * 160) * Math.PI / 180; x2 = r * 0.72 * Math.cos(a3); y2 = r * 0.72 * Math.sin(a3); }
      else { var q2 = (p - 0.6) / 0.4, a4 = (90 - dir * 160) * Math.PI / 180, xs = r * 0.72 * Math.cos(a4), ys = r * 0.72 * Math.sin(a4); x2 = lerp(xs, xs * 0.3, q2); y2 = lerp(ys, r * 0.6, q2 * q2); }
      rot = k * 70 + t * 60 * (k % 2 ? 1 : -1);
    }
    s += tshirt(x2, y2, r / 95 * (o.big || 1), rot, CLOTH[k % CLOTH.length]);
  }
  // البروزات (٣)
  for (var j = 0; j < 3; j++) { var b = ang + j * 120; s += G(0, 0, 1, '<path d="M' + f(-r * 0.1) + ' ' + f(r) + ' L' + f(-r * 0.06) + ' ' + f(r * 0.78) + ' L' + f(r * 0.06) + ' ' + f(r * 0.78) + ' L' + f(r * 0.1) + ' ' + f(r) + 'Z" fill="' + (o.hlLift ? ORANGE : "#c9ccce") + '" stroke="' + INK + '" stroke-width="2"/>', b); }
  if (o.blur) for (var m = 0; m < 3; m++) s += '<circle r="' + f(r * (0.5 + m * 0.18)) + '" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="20 30" opacity=".35" transform="rotate(' + f(ang * 1.3 + m * 40) + ')"/>';
  // لمعة الإزاز
  s += '<path d="M' + f(-r * 0.6) + ' ' + f(-r * 0.45) + ' Q' + f(-r * 0.3) + ' ' + f(-r * 0.8) + ' ' + f(r * 0.15) + ' ' + f(-r * 0.78) + '" stroke="#fff" stroke-width="' + f(r * 0.07) + '" fill="none" opacity=".35" stroke-linecap="round"/>';
  return clip(id, circD(0, 0, r), s) + '<circle r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
}

// ── الغسالة من قدام: حوالين (0,0)، عرض 360 وطول 480
function washer(x, y, s, t, o) {
  o = o || {};
  var g = R(-180, -240, 360, 480, BODY, 3, 14) + R(-180, -240, 360, 70, "#e3dccb", 3, 14) + line(-180, -170, 180, -170, INK, 2.5);
  // الدرج والشاشة والزرار
  g += R(-165, -228, 110, 44, "#f8f4ea", 2, 4) + R(-150, -212, 80, 8, "#cfc7b4", 1.5, 3);
  g += R(-20, -224, 90, 36, "#2e3a35", 2, 5) + T(o.disp || "", 25, -198, 20, "#8de0a0", 800);
  g += circle(125, -206, 22, "#d8d2c2", true, 2.4) + line(125, -206, 125 + 15 * Math.cos(o.knob || -1.2), -206 + 15 * Math.sin(o.knob || -1.2), INK, 3);
  if (o.btn) g += circle(-40, -206, 9, o.btn > 0.5 ? ORANGE : "#bbb", false, 1.8);
  // الباب
  g += circle(0, 40, 150, "#d8d2c2", true, 3);
  var open = o.open || 0;
  if (open > 0) { g += circle(0, 40, 118, "#2a2f31", false, 3); }
  else g += G(0, 40, 1, drum(118, o.ang || 0, t, o));
  g += '<circle cx="0" cy="40" r="128" fill="none" stroke="' + RUBBER + '" stroke-width="10" opacity=".8"/>';
  if (open > 0) g += G(-150 - 0 * open, 40, 1, '<g transform="scale(' + f(1 - open * 0.85) + ' 1)">' + circle(-150, 0, 150, "#d8d2c2", true, 3) + circle(-150, 0, 110, "#9fb4c0", false, 3) + '</g>');
  // مقبض ورجول
  g += R(140, 10, 14, 60, "#cfc7b4", 2, 5) + R(-160, 240, 40, 14, RUBBER, 2, 3) + R(120, 240, 40, 14, RUBBER, 2, 3);
  if (o.lock) g += G(150, 40, 1, R(-14, -10, 28, 22, ORANGE, 2, 4) + '<path d="M-8 -10 V-18 A8 8 0 0 1 8 -18 V-10" fill="none" stroke="' + INK + '" stroke-width="3"/>') ;
  return G(x, y, s, g);
}

// ── قطاع جانبي للغسالة (الباب ناحية الشمال): حوالين (0,0)
// o: ang، water، heat (0..1)، pump، spring (اهتزاز)، hl: اسم الجزء المتلوّن، dim: يبهّت الباقي، shake
function section(x, y, s, t, o) {
  o = o || {}; var sh = o.shake || 0, ty = sh * Math.sin(t * 30) * 6;
  var g = R(-210, -270, 420, 540, "#f5f1e6", 3, 10) + hatchR(-210, -270, 420, 540) + R(-200, -260, 400, 520, "#efe8d8", 1.5, 6);
  var dimO = function (name) { return o.dim && o.hl !== name ? 0.45 : 1; };
  // السوست من فوق
  var sp = function (x0, y0, x1, y1) { var dd = "M" + f(x0) + " " + f(y0), n = 10; for (var i = 1; i < n; i++) { var k = i / n, px = lerp(x0, x1, k) + (i % 2 ? -9 : 9), py = lerp(y0, y1, k); dd += " L" + f(px) + " " + f(py); } dd += " L" + f(x1) + " " + f(y1); return '<path d="' + dd + '" fill="none" stroke="' + (o.hl === "spring" ? ORANGE : "#6c6f73") + '" stroke-width="4" stroke-linejoin="round"/>'; };
  var tub = '';
  tub += op(dimO("spring"), sp(-150, -255, -130, -150 + ty) + sp(150, -255, 130, -150 + ty));
  // المخمدات تحت
  var dmp = function (x0, x1) { return '<path d="M' + x0 + ' ' + f(130 + ty) + ' L' + f(lerp(x0, x1, .55)) + ' ' + f(190 + ty * .5) + '" stroke="#8b8f96" stroke-width="8" stroke-linecap="round"/>' + '<path d="M' + f(lerp(x0, x1, .4)) + ' ' + f(175) + ' L' + x1 + ' 255" stroke="' + (o.hl === "damper" ? ORANGE : "#4f5358") + '" stroke-width="16" stroke-linecap="round"/>'; };
  tub += op(dimO("damper"), dmp(-100, -130) + dmp(100, 130));
  // الحلة اللي برة
  var tb = '<g transform="translate(0 ' + f(ty) + ')">';
  tb += op(dimO("tub"), R(-160, -150, 310, 280, o.hl === "tub" ? "#d7dde2" : "#c9ced3", 3, 46) + hatchR(-150, -140, 290, 260));
  // المية في الحلة
  var w = o.water || 0;
  if (w > 0) { var wy = 120 - 250 * w, d = "M-150 " + f(wy); for (var xx = -150; xx <= 140; xx += 10) d += " L" + xx + " " + f(wy + 3 * Math.sin(xx * 0.07 + t * 4)); d += " L140 118 Q140 122 120 122 L-130 122 Q-150 122 -150 110Z"; tb += '<path d="' + d + '" fill="' + (o.dirty ? "#8b7a5c" : WATER) + '" opacity=".6"/>'; }
  // الحلة اللي جوه (مخرمة)
  var din = o.drumOut || 0;
  var dr = R(-135 + din, -128, 255, 236, o.hl === "drum" ? "#e6e8ea" : "#b9bec2", 2.5, 34);
  for (var i = 0; i < 9; i++) for (var j = 0; j < 7; j++) { var hx = -115 + din + i * 27 + (j % 2) * 10, hy = -105 + j * 32 + 0 * (o.ang || 0); dr += '<circle cx="' + hx + '" cy="' + hy + '" r="4" fill="#5a6066"/>'; }
  // خطوط بتلف عشان تحس إن الحلة بتلف
  if (o.ang != null) for (var m = 0; m < 4; m++) { var yy = -128 + frac(((o.ang || 0) / 360) * 2 + m / 4) * 236; dr += line(-130 + din, yy, 115 + din, yy, "rgba(40,40,40,.25)", 3); }
  tb += op(dimO("drum"), dr);
  // الباب
  tb += op(dimO("door"), '<path d="M-160 -95 Q-215 -10 -160 75" fill="#9fb4c0" stroke="' + INK + '" stroke-width="3"/>' + R(-172, -110, 18, 200, "#d8d2c2", 2.5, 6));
  // البكرة ورا والسير للموتور
  var pa = (o.ang || 0) * Math.PI / 180;
  tb += op(dimO("motor"), circle(170, -10, 46, "#b9bec2", true, 2.5) + line(170, -10, 170 + 40 * Math.cos(pa), -10 + 40 * Math.sin(pa), INK, 3) + line(170, -10, 170 - 40 * Math.cos(pa), -10 - 40 * Math.sin(pa), INK, 3));
  // السخان تحت
  var hk = o.heat || 0, hcol = hk > 0 ? "rgb(" + Math.round(lerp(110, 230, hk)) + "," + Math.round(lerp(110, 70, hk)) + ",60)" : "#7a7f84";
  var hd = "M-90 113"; for (var q = 0; q < 8; q++) hd += " q8 -10 16 0";
  tb += op(dimO("heater"), (hk > 0.3 ? '<ellipse cx="-26" cy="112" rx="90" ry="24" fill="url(#glowO)" opacity="' + f(hk) + '"/>' : "") + '<path d="' + hd + '" fill="none" stroke="' + hcol + '" stroke-width="6" stroke-linecap="round"/>');
  tb += '</g>';
  g += tub + tb;
  // الموتور تحت والسير
  var mx = 120, my = 205;
  g += op(dimO("motor"), '<path d="M' + (mx + 22) + ' ' + my + ' L216 ' + f(-10 + ty) + ' M' + (mx - 4) + ' ' + (my - 18) + ' L130 ' + f(-30 + ty) + '" stroke="' + RUBBER + '" stroke-width="5"/>' + R(mx - 50, my - 30, 90, 60, OLIVE, 2.5, 8) + hatchR(mx - 50, my - 30, 90, 60) + circle(mx + 22, my, 12, "#ccc", false, 2));
  // الطلمبة والصرف
  var pump = circle(-140, 215, 26, o.hl === "pump" ? ORANGE : "#8b8f96", true, 2.5) + G(-140, 215, 1, line(-16, 0, 16, 0, INK, 3) + line(0, -16, 0, 16, INK, 3), (o.pump || 0) * 900);
  pump += '<path d="M-130 ' + f(130 + ty) + ' Q-130 170 -140 190" fill="none" stroke="' + RUBBER + '" stroke-width="10"/><path d="M-114 215 L60 215 Q90 215 90 240 L90 300" fill="none" stroke="' + (o.hl === "drain" ? ORANGE : RUBBER) + '" stroke-width="10"/>';
  g += op(dimO("pump"), pump);
  // صمام المية والدرج فوق
  g += op(dimO("valve"), R(130, -250, 54, 34, o.hl === "valve" ? ORANGE : "#b9bec2", 2.5, 4) + '<path d="M184 -233 L240 -233" stroke="' + RUBBER + '" stroke-width="10"/><path d="M130 -233 Q-40 -233 -100 -225" fill="none" stroke="' + RUBBER + '" stroke-width="7"/>');
  g += op(dimO("drawer"), R(-195, -250, 110, 46, o.hl === "drawer" ? "#f2d6a2" : "#e3dccb", 2.5, 4) + '<path d="M-140 -204 Q-150 -175 -150 ' + f(-140 + ty) + '" fill="none" stroke="' + RUBBER + '" stroke-width="7"/>');
  // خرطوم الضغط والحساس
  g += op(dimO("pressure"), '<path d="M-60 ' + f(128 + ty) + ' Q-60 160 -20 160 L40 160 Q60 160 60 120 L60 -180" fill="none" stroke="#3f6b8a" stroke-width="3"/>' + R(40, -215, 40, 34, o.hl === "pressure" ? ORANGE : "#b9bec2", 2.2, 4));
  // الخرسانة
  g += op(dimO("concrete") * (1 - (o.concOut || 0) * 0), (o.concOut ? "" : concBlock(-60, -205 + ty, 120, 46, o.hl === "concrete")));
  g += R(-210, -270, 420, 540, "none", 3, 10);
  return G(x, y, s, g);
}
function concBlock(x, y, w, h, hot) { var g = R(x, y, w, h, hot ? "#c9b48a" : CONC, 2.5, 4) + '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#soilDots)"/>'; return g; }

// ── مشاهد صغيرة
function hand(x, y, s, rot) { return G(x, y, s, R(-120, -18, 110, 36, "#4f7aa0", 2.4, 6) + hatchR(-120, -18, 110, 36) + '<path d="M-14 -16 Q20 -26 40 -12 Q56 -6 50 4 L30 6 Q40 14 34 20 Q10 26 -14 16 Z" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>', rot); }
function finger(x, y, s, press) { return G(x, y + press * 10, s, '<path d="M-14 0 L-14 -60 Q-14 -74 0 -74 Q14 -74 14 -60 L14 0" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4"/>' + R(-30, 0, 60, 80, SKIN, 2.4, 18) + R(-40, 70, 80, 120, "#4f7aa0", 2.4, 4) + hatchR(-40, 70, 80, 120)); }
function clock(x, y, r, a) { return circle(x, y, r, BONE, false, 3) + line(x, y, x + r * 0.55 * Math.cos(a / 12 - 1.57), y + r * 0.55 * Math.sin(a / 12 - 1.57), INK, 5) + line(x, y, x + r * 0.8 * Math.cos(a - 1.57), y + r * 0.8 * Math.sin(a - 1.57), ORANGE, 3) + circle(x, y, 5, INK, false, 1); }
function drop(x, y, s, col) { return G(x, y, s, '<path d="M0 -14 Q10 0 8 6 A8 8 0 0 1 -8 6 Q-10 0 0 -14Z" fill="' + (col || WATER) + '" stroke="' + INK + '" stroke-width="1.5"/>'); }
function flow(t, pts, n, col, sp, sz) { // نقط مية ماشية على مسار نقط
  var s = "", segL = [], tot = 0; for (var i = 1; i < pts.length; i++) { var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segL.push(l); tot += l; }
  for (var k = 0; k < n; k++) { var dd = frac(t * (sp || 0.6) + k / n) * tot, j = 0; while (j < segL.length - 1 && dd > segL[j]) { dd -= segL[j]; j++; } var q = dd / segL[j]; s += '<circle cx="' + f(lerp(pts[j][0], pts[j + 1][0], q)) + '" cy="' + f(lerp(pts[j][1], pts[j + 1][1], q)) + '" r="' + (sz || 5) + '" fill="' + (col || WATER) + '" stroke="' + INK + '" stroke-width="1"/>'; }
  return s;
}
function pill(text, x, y, on, sz) { sz = sz || 20; var w = text.length * sz * 0.55 + 30; return R(x - w / 2, y - sz, w, sz * 2, on ? ORANGE : BONE, 2.2, sz) + T(text, x, y + sz * 0.36, sz, on ? "#fff" : INK, 800); }
function gauge(x, y, r, v, txt) { var a = Math.PI * (1 + v), s = '<path d="M' + f(x - r) + ' ' + y + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x + r) + ' ' + y + 'Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.5"/>'; for (var i = 0; i <= 8; i++) { var b = Math.PI * (1 + i / 8); s += line(x + r * 0.82 * Math.cos(b), y + r * 0.82 * Math.sin(b), x + r * 0.95 * Math.cos(b), y + r * 0.95 * Math.sin(b), INK, 2); } s += '<path d="M' + f(x + r * 0.7 * Math.cos(Math.PI * 1.75)) + ' ' + f(y + r * 0.7 * Math.sin(Math.PI * 1.75)) + ' A' + f(r * 0.7) + ' ' + f(r * 0.7) + ' 0 0 1 ' + f(x + r * 0.7) + ' ' + y + '" stroke="' + ORANGE + '" stroke-width="6" fill="none"/>'; s += line(x, y, x + r * 0.8 * Math.cos(a), y + r * 0.8 * Math.sin(a), ORANGE, 4) + circle(x, y, 7, INK, false, 1); if (txt) s += T(txt, x, y + 36, 22, INK, 800); return s; }

// ═════════════ المشاهد ═════════════
// 0: هدوم بتترمي في الغسالة، زرار، ساعة، وهدوم نضيفة
shot(0, camMove([320, 560, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var s = paper(), opn = u < 1.4 ? 1 : u < 3.0 ? 0 : ease((u - 3.1) / 0.4);
  s += washer(320, 600, 1, t, { open: opn, ang: u > 1.6 ? (u - 1.6) * 200 : 0, water: u > 1.8 && u < 3.1 ? 0.35 : 0, disp: u > 1.6 && u < 3.1 ? "٠:٥٩" : "", lock: u > 1.6 && u < 3.1, btn: u > 1.4 ? 1 : 0.2, n: 4, big: 1.7 });
  // الهدوم بتطير جوه
  for (var k = 0; k < 4; k++) { var p = clamp((u - 0.15 - k * 0.22) / 0.55); if (p > 0 && p < 1) s += tshirt(lerp(90 + k * 25, 320, p), lerp(300, 640, p) - 220 * Math.sin(p * Math.PI) * 0.6, 3.4 * (1 - p * 0.45), p * 400, CLOTH[k]); }
  // اللي وقع جوه الحلة يفضل باين لحد ما الباب يتقفل
  if (u < 1.4) for (var m = 0; m < 4; m++) if (clamp((u - 0.15 - m * 0.22) / 0.55) >= 1) s += tshirt(270 + m * 34, 690 - (m % 2) * 26, 1.9, m * 50, CLOTH[m]);
  if (u < 1.2) s += hand(110, 330, 1.2, 15);
  // الزرار
  if (u > 1.2 && u < 1.9) s += finger(280, 405 - 0, 0.7, clamp((u - 1.35) / 0.15)) + ring(280, 394, 28, t, ease((u - 1.4) / 0.3));
  // الساعة
  if (u > 1.7 && u < 3.2) s += G(500, 260, pop((u - 1.7) / 0.4), clock(0, 0, 70, (u - 1.7) * 40) + T("ساعة", 0, 110, 30, INK, 900));
  if (u > 3.2) s += G(320, 0, pop((u - 3.25) / 0.4), folded(0, 790, 1, t)) + op(ease((u - 3.4) / 0.3), T("نضيفة", 320, 260, 46, OLIVE, 900));
  return s;
});
// 1: طب إزاي؟
shot(1, camMove([320, 560, 1.1], [320, 520, 1.25]), function (u, d, t) {
  return paper() + washer(320, 620, 1, t, { ang: t * 160, water: 0.3, disp: "٠:٤٥" }) + qMark(470, 300, u / 0.35);
});
// 2: الكارت الإلكتروني = المخ، وماشي على البرنامج
shot(2, camMove([320, 420, 1.25], [320, 520, 1.0]), function (u, d, t) {
  var s = paper() + op(0.35, washer(320, 560, 1, t, { ang: t * 40 }));
  // الكارت
  var k = ease((u - 0.2) / 0.5), b = '';
  b += R(-200, -110, 400, 220, "#3f6b4a", 3, 10) + '<rect x="-200" y="-110" width="400" height="220" fill="url(#hatchW)"/>';
  var tr = [[-170, -70, 170, -70], [-170, 0, -40, 0], [40, 0, 170, 0], [-170, 70, 170, 70], [-120, -70, -120, 70], [120, -70, 120, 70]];
  tr.forEach(function (l2) { b += line(l2[0], l2[1], l2[2], l2[3], "#c9a24a", 3); });
  b += R(-50, -45, 100, 90, "#222", 2.5, 6); for (var i = 0; i < 6; i++) b += line(-40 + i * 16, -45, -40 + i * 16, -58, "#ccc", 3) + line(-40 + i * 16, 45, -40 + i * 16, 58, "#ccc", 3);
  b += R(-170, -100, 40, 26, "#d4a23a", 2) + R(130, 30, 40, 50, "#46698a", 2) + circle(-140, 40, 16, "#2a2622", false, 2);
  tr.forEach(function (l2, j) { var q = frac(t * 0.8 + j * 0.23); b += '<circle cx="' + f(lerp(l2[0], l2[2], q)) + '" cy="' + f(lerp(l2[1], l2[3], q)) + '" r="6" fill="#ffe28a"/><circle cx="' + f(lerp(l2[0], l2[2], q)) + '" cy="' + f(lerp(l2[1], l2[3], q)) + '" r="14" fill="url(#glowW)"/>'; });
  s += G(320, 360, k, b) + label(320, 340, 320, 200, "المخ", ORANGE, ease((u - 1.1) / 0.6), 30);
  // خطوات البرنامج
  var st = ["ملا", "غسيل", "شطف", "عصر"], cur = Math.floor(clamp((u - 2.2) / (d - 2.4)) * 4 - 0.001);
  for (var j = 0; j < 4; j++) { var x = 530 - j * 140; s += op(ease((u - 1.8 - j * 0.15) / 0.3), pill(st[j], x, 860, j === cur, 24) + (j < 3 ? arrow(x - 52, 860, x - 86, 860, INK, 2.5, 1) : "")); }
  return s;
});
// 3: الباب بيتقفل بقفل كهربا
shot(3, camMove([320, 600, 1.0], [400, 600, 1.5]), function (u, d, t) {
  var cl = ease((u - 0.1) / 0.6), s = paper() + washer(320, 600, 1, t, { open: 1 - cl, ang: 0, water: 0, n: 5 });
  var lk = ease((u - 0.9) / 0.4);
  if (lk > 0) { var g = R(-24, -18, 48, 38, ORANGE, 2.5, 6) + '<path d="M-14 -18 V' + f(-30 - (1 - lk) * 10) + ' A14 14 0 0 1 14 ' + f(-30 - (1 - lk) * 10) + ' V-18" fill="none" stroke="' + INK + '" stroke-width="5"/>' + circle(0, 0, 5, INK, false, 1); s += '<circle cx="470" cy="640" r="50" fill="url(#glowO)" opacity="' + f(0.5 + 0.4 * Math.sin(t * 6)) + '"/>' + G(470, 640, pop(lk), g); }
  s += label(470, 640, 560, 470, "قفل كهربا", ORANGE, ease((u - 1.3) / 0.6), 24);
  // المية من جوه خلف الباب = ممنوع تفتحه
  s += op(ease((u - 2.2) / 0.4), G(320, 640, 1, drum(118, t * 20, t, { water: 0.4, n: 4 })));
  return s;
});
// 4: لفة خفيفة وتحس التقل
shot(4, camMove([320, 560, 1.05], [320, 520, 1.1]), function (u, d, t) {
  var s = paper() + washer(220, 560, 0.8, t, { ang: Math.sin(u * 2) * 60, n: 5, lock: true, disp: "..." });
  var v = clamp((u - 0.6) / 2) * 0.65 + 0.03 * Math.sin(t * 9);
  s += G(500, 430, 1, gauge(0, 0, 80, v, "التقل"));
  s += op(ease((u - 2.2) / 0.4), numBox("٧ كيلو", 500, 520, 1, 26));
  s += arrow(500, 580, 500, 660, INK, 3, ease((u - 2.8) / 0.4));
  s += op(ease((u - 3.0) / 0.4), drop(470, 720, 2.2) + drop(530, 730, 1.6) + T("مية قد إيه؟", 500, 820, 28, BLUE, 900));
  return s;
});
// ── أدوات ٣D (مشاهد ٥ لـ١٠): أسطوانات ومجسمات بتظليل وعمق ──
function defs3d() {
  return '<defs>' +
    '<linearGradient id="mG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#c9ced2"/><stop offset=".75" stop-color="#8f969c"/><stop offset="1" stop-color="#6a7177"/></linearGradient>' +
    '<linearGradient id="mGd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b0b5"/><stop offset="1" stop-color="#5d646a"/></linearGradient>' +
    '<linearGradient id="cG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a4220"/><stop offset=".35" stop-color="#e3a56a"/><stop offset=".7" stop-color="#b0683a"/><stop offset="1" stop-color="#6e3a1c"/></linearGradient>' +
    '<linearGradient id="wG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc3de" stop-opacity=".9"/><stop offset="1" stop-color="#3f6f96" stop-opacity=".9"/></linearGradient>' +
    '<linearGradient id="dG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8957a" stop-opacity=".9"/><stop offset="1" stop-color="#6e5a40" stop-opacity=".9"/></linearGradient>' +
    '<linearGradient id="bG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf8f1"/><stop offset="1" stop-color="#ddd5c3"/></linearGradient>' +
    '<linearGradient id="glassG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".15"/><stop offset=".3" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity=".1"/></linearGradient>' +
    '<radialGradient id="sG" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#9cc3de"/><stop offset="1" stop-color="#3f6f96"/></radialGradient>' +
    '<radialGradient id="aG" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd8de"/></radialGradient>' +
    '<radialGradient id="pG" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#d6e6fb"/><stop offset="1" stop-color="#5f8fc9"/></radialGradient>' +
    '<radialGradient id="rG" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffd2a8"/><stop offset="1" stop-color="#c4532c"/></radialGradient>' +
    '</defs>';
}
function ell(x, y, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(Math.abs(rx)) + '" ry="' + f(Math.abs(ry)) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2.4 : sw) + '"' + (ex || "") + '/>'; }
function poly(pts, fill, sw, ex) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + 'Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2.2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
// صندوق مجسم: الوش (x,y,w,h) والعمق (dx لليمين، dy لفوق)
function box3(x, y, w, h, dx, dy, col, sw) {
  return poly([[x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y]], col, sw) + poly([[x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y]], "rgba(255,255,255,.35)", 0) +
    poly([[x + w, y], [x + w + dx, y - dy], [x + w + dx, y + h - dy], [x + w, y + h]], col, sw) + poly([[x + w, y], [x + w + dx, y - dy], [x + w + dx, y + h - dy], [x + w, y + h]], "rgba(0,0,0,.2)", 0) +
    R(x, y, w, h, col, sw == null ? 2.2 : sw) + hatchR(x, y, w, h);
}
// أسطوانة أفقية (محورها على x من 0 لـL): الغطا اللي قدام عند x=0 والجسم بيبان لحد الغطا اللي ورا
function cylBody(L, r, e, fill, sw, ex) { return '<path d="M0 ' + f(-r) + ' H' + f(L) + ' A' + f(r * e) + ' ' + f(r) + ' 0 0 1 ' + f(L) + ' ' + f(r) + ' H0 Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2.6 : sw) + '"' + (ex || "") + '/>'; }
function cylD(L, r, e) { return 'M0 ' + f(-r) + ' H' + f(L) + ' A' + f(r * e) + ' ' + f(r) + ' 0 0 1 ' + f(L) + ' ' + f(r) + ' H0 A' + f(r * e) + ' ' + f(r) + ' 0 0 1 0 ' + f(-r) + 'Z'; }
function cyl(L, r, e, fill, cap) { return cylBody(L, r, e, fill) + '<path d="M0 ' + f(-r) + ' H' + f(L) + '" stroke="#fff" stroke-width="' + f(r * 0.12) + '" opacity=".35" transform="translate(0 ' + f(r * 0.35) + ')"/>' + ell(0, 0, r * e, r, cap || fill); }
// خرطوم مجسم
function tube3(d, w, col, k) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 5) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + (col || "#5b5650") + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="#fff" stroke-width="' + f(w * 0.22) + '" stroke-linecap="round" stroke-linejoin="round" opacity=".35" transform="translate(-' + f(w * 0.2) + ' -' + f(w * 0.2) + ')"/>'; }
// كورة مية/هوا صغيرة
function ball(x, y, r, g) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + (g || "sG") + ')" stroke="' + INK + '" stroke-width="1.1"/>'; }
function flow3(t, pts, n, sp, r, g) {
  var s = "", segL = [], tot = 0; for (var i = 1; i < pts.length; i++) { var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segL.push(l); tot += l; }
  for (var k = 0; k < n; k++) { var dd = frac(t * (sp || 0.6) + k / n) * tot, j = 0; while (j < segL.length - 1 && dd > segL[j]) { dd -= segL[j]; j++; } var q = dd / segL[j]; s += ball(lerp(pts[j][0], pts[j + 1][0], q), lerp(pts[j][1], pts[j + 1][1], q), r || 6, g); }
  return s;
}
// خروم الحلة على الجسم بتلف مع الزاوية (بتبان بس في النص اللي قدام)
function drumHoles(L, r, ang, nRow, nCol, col) {
  var s = ""; for (var i = 0; i < nRow; i++) { var ph = (i / nRow) * Math.PI * 2 + ang * Math.PI / 180, c = Math.cos(ph); if (c <= 0.05) continue; var y = -r * Math.sin(ph); for (var j = 0; j < nCol; j++) { var x = (j + 0.5 + (i % 2) * 0.5) * L / (nCol + 0.5); s += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r * 0.03) + '" ry="' + f(r * 0.03 * c) + '" fill="' + (col || "#3b4247") + '"/>'; } } return s;
}
function capHoles(r, e, ang, col) { var s = ""; for (var rr = 0.35; rr < 0.9; rr += 0.2) { var n = Math.round(10 * rr / 0.35); for (var i = 0; i < n; i++) { var a = (i / n) * Math.PI * 2 + ang * Math.PI / 180; s += '<ellipse cx="' + f(r * rr * Math.cos(a) * e) + '" cy="' + f(r * rr * Math.sin(a)) + '" rx="' + f(r * 0.025 * e) + '" ry="' + f(r * 0.025) + '" fill="' + (col || "#3b4247") + '"/>'; } } return s; }
// غسالة مجسمة صغيرة (صندوق) من ضهرها أو من قدام
function washer3(x, y, w, h, t, o) { o = o || {}; var dx = w * 0.28, dy = w * 0.18, s = box3(x, y, w, h, dx, dy, BODY); if (!o.back) s += ell(x + w / 2, y + h * 0.58, w * 0.32, w * 0.32, "#d8d2c2", 2.4) + ell(x + w / 2, y + h * 0.58, w * 0.24, w * 0.24, "#9fb4c0", 2.4) + R(x + 12, y + 12, w * 0.35, h * 0.1, "#f8f4ea", 1.6, 3); else s += ell(x + w / 2, y + h * 0.3, 14, 14, "#8b8f96", 2); return s; }

// الحلة اللي برة مقطوعة (شفافة) وفيها مية: L طول، r نص القطر. o.water، o.dirty، o.inner (رسم جوه)
function tubCut(L, r, e, t, o) {
  o = o || {}; var id = "tc" + (++CLIPN), s = "";
  s += cylBody(L, r, e, "url(#mGd)", 2.6, ' opacity=".55"');      // الضهر من جوه
  var w = o.water || 0;
  if (w > 0) {
    var wy = r - 2 * r * w, inner = '<rect x="' + f(-r * e - 5) + '" y="' + f(wy) + '" width="' + f(L + 2 * r * e + 10) + '" height="' + f(2 * r) + '" fill="url(#' + (o.dirty ? "dG" : "wG") + ')"/>';
    for (var x = 10; x < L; x += 30) inner += '<path d="M' + f(x) + ' ' + f(wy + 2 * Math.sin(x * 0.1 + t * 4)) + ' h18" stroke="#fff" stroke-width="2.5" opacity=".6" stroke-linecap="round"/>';
    inner += '<rect x="' + f(-r * e - 5) + '" y="' + f(wy - 3) + '" width="' + f(L + 2 * r * e + 10) + '" height="7" fill="#d4e6f2" opacity=".7"/>';
    s += clip(id, cylD(L, r, e), inner);
  }
  if (o.inner) s += o.inner;
  s += cylBody(L, r, e, "url(#glassG)", 2.6) + cylBody(L, r, e, "none", 2.6, ' stroke-dasharray="0"');
  s += ell(0, 0, r * e, r, "none", 3) + ell(0, 0, r * e * 0.8, r * 0.8, "none", 1.4, ' stroke-dasharray="6 5"');
  return s;
}

// ═════════════ المشاهد من ٥ لـ١٠ (٣D) ═════════════
// 5: صمام كهربا بيفتح والمية تدخل من الحنفية
shot(5, camMove([320, 500, 1.05], [320, 540, 1.15]), function (u, d, t) {
  var s = paper() + defs3d(), on = ease((u - 0.5) / 0.4);
  // الحيطة والحنفية
  s += box3(500, 160, 70, 760, 40, 26, "#d8cbb0");
  s += G(430, 320, 1, cyl(70, 20, 0.4, "url(#mG)", "#b9bec2")) + box3(452, 280, 22, 20, 10, 7, "#c4532c") + G(463, 270, 1, '<path d="M-22 0 H22" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>', on * 60);
  // الخرطوم من الحنفية للصمام
  var hoseA = "M430 320 Q380 320 380 370 L380 392";
  s += tube3(hoseA, 18);
  // الصمام: جسم معدن + ملف نحاس فوق
  s += box3(300, 440, 170, 100, 40, 26, "#b9bec2");
  s += G(400, 360, 1, cylBody(70, 42, 0.35, "url(#cG)") + ell(0, 0, 42 * 0.35, 42, "#c98a52"), 90);
  for (var i = 1; i < 7; i++) s += '<path d="M358 ' + (360 + i * 10) + ' Q400 ' + (366 + i * 10) + ' 442 ' + (360 + i * 10) + '" stroke="#6e3a1c" stroke-width="1.6" fill="none"/>';
  // شباك مقطوع يبين البلنجر بيطلع
  s += R(340, 455, 90, 70, "#3b4247", 2.2, 6) + R(375, 470 - on * 22, 20, 46, "url(#mG)", 2, 4) + '<path d="M345 515 H425" stroke="' + WATER + '" stroke-width="' + f(4 + on * 10) + '" opacity=".85"/>';
  if (on > 0.4) for (var z = 0; z < 2; z++) s += '<path d="M' + (356 + z * 82) + ' 340 l-10 -18 h8 l-10 -18" stroke="#f2c94c" stroke-width="3.2" fill="none" stroke-linejoin="round" opacity="' + f(0.5 + 0.5 * Math.sin(t * 22 + z * 2)) + '"/>';
  // الخرطوم للغسالة
  var hoseB = "M300 500 Q230 500 220 560 L215 690";
  s += tube3(hoseB, 18) + realWasher(80, 740, 0.55, t, { xray: false, ang: t * 20 });
  if (on > 0) s += flow3(t, [[425, 320], [384, 330], [380, 392], [380, 440], [300, 500], [228, 520], [215, 690]], 16, 0.55, 7);
  s += label(300, 480, 220, 380, "صمام كهربا", OLIVE, ease((u - 0.8) / 0.6), 24) + label(470, 300, 520, 140, "الحنفية", GREY, ease((u - 1.6) / 0.6), 22);
  return s;
});
// 6: المية بتعدي على درج المسحوق وتسحبه معاها
shot(6, camMove([320, 460, 1.15], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + defs3d(), k = clamp((u - 0.4) / 2.4);
  // الدرج مجسم مفتوح: نقطة على وشه P(u,v)
  var A = [100, 420], B = [230, 300], D = [440, 420];
  var P = function (a, b) { return [A[0] + a * (D[0] - A[0]) + b * (B[0] - A[0]), A[1] + a * (D[1] - A[1]) + b * (B[1] - A[1])]; };
  var H = 80;
  s += poly([A, D, [D[0], D[1] + H], [A[0], A[1] + H]], "url(#bG)") + hatchR(A[0], A[1], D[0] - A[0], H) + poly([D, P(1, 1), [P(1, 1)[0], P(1, 1)[1] + H], [D[0], D[1] + H]], "#cfc6b2") + poly([A, P(0, 1), P(1, 1), D], "#f6f1e6");
  s += R(240, 460, 60, 14, "#cfc6b2", 1.8, 6);   // مقبض
  var comp = [[0.05, 0.5], [0.55, 0.77], [0.81, 0.96]];
  comp.forEach(function (c) { s += poly([P(c[0], 0.1), P(c[0], 0.9), P(c[1], 0.9), P(c[1], 0.1)], "#cbbfa6") + poly([P(c[0], 0.9), P(c[1], 0.9), [P(c[1], 0.9)[0], P(c[1], 0.9)[1] + 26], [P(c[0], 0.9)[0], P(c[0], 0.9)[1] + 26]], "#b3a68c", 0); });
  // البودرة بتقل
  var pc = P(0.27, 0.5), pw = 1 - k;
  if (pw > 0.05) { s += ell(pc[0], pc[1] + 6, 70 * pw + 6, 26 * pw + 3, "url(#pG)", 2); for (var i = 0; i < 14; i++) s += circle(pc[0] + (hash(i) - 0.5) * 120 * pw, pc[1] + (hash(i + 7) - 0.5) * 40 * pw, 3, "#e9f1fb", false, 0.8); }
  // المية نازلة من فوق على الخانة
  for (var j = 0; j < 4; j++) s += flow3(t + j * 0.13, [[pc[0] - 30 + j * 20, 120], [pc[0] - 30 + j * 20 + 10, pc[1]]], 3, 1.1, 5);
  // الطالع: مية زرقا مخلوطة نازلة في خرطوم للحلة
  var out = P(0.22, 0); s += tube3("M" + f(out[0]) + " " + f(out[1] + H) + " L" + f(out[0]) + " 640 Q" + f(out[0]) + " 690 220 700", 18) + flow3(t, [[out[0], out[1] + H], [out[0], 640], [220, 698]], 10, 0.8, 6, "pG");
  // الحلة من قدام مجسمة
  s += G(330, 790, 0.85, ell(0, 0, 170, 170, "#d8d2c2", 3) + ell(10, 0, 150, 150, "#6e767b", 2) + G(10, 0, 0.72, drum(200, t * 30, t, { water: 0.2 + k * 0.4 })) + ell(0, 0, 170, 170, "none", 3));
  s += label(P(0.3, 0.9)[0], P(0.3, 0.9)[1], 400, 215, "درج المسحوق", OLIVE, ease((u - 0.5) / 0.6), 20);
  return s;
});
// ── غسالة حقيقية مجسمة (نظرة ٣/٤) بجسم شفاف زي الأشعة، وجواها كل الأجزاء بتتحرك ──
// realWasher(X, Y, S, t, o): الوش اللي قدام عرضه 320 وطوله 460، والعمق لفوق يمين (150، -90).
// o: xray، ang زاوية الحلة، water 0..1، dirty، heat 0..1، pump (وقت الطلمبة)، shake، hl اسم الجزء، dim، noConc، extra (رسم جوه الحلة)
var RW = { X: 0, Y: 0, S: 1 }, WDX = 150, WDY = -90, WW = 320, WH = 460, TR = 130, DRR = 112;
function rw(lx, ly) { return [RW.X + RW.S * lx, RW.Y + RW.S * ly]; }
function wc(d) { return [160 + WDX * d, 250 + WDY * d]; }
function hullAt(bx, by, r, d0, d1, fill, sw, ex) {
  var L = Math.hypot(WDX, WDY), ux = WDX / L, uy = WDY / L, nx = -uy, ny = ux, c0 = [bx + WDX * d0, by + WDY * d0], c1 = [bx + WDX * d1, by + WDY * d1];
  var q = [[c0[0] + r * nx, c0[1] + r * ny], [c1[0] + r * nx, c1[1] + r * ny], [c1[0] - r * nx, c1[1] - r * ny], [c0[0] - r * nx, c0[1] - r * ny]];
  sw = sw == null ? 2.4 : sw;
  return '<circle cx="' + f(c1[0]) + '" cy="' + f(c1[1]) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + sw + '"' + (ex || "") + '/>' + poly(q, fill, 0, ex) +
    line(q[0][0], q[0][1], q[1][0], q[1][1], INK, sw) + line(q[2][0], q[2][1], q[3][0], q[3][1], INK, sw) +
    '<circle cx="' + f(c0[0]) + '" cy="' + f(c0[1]) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + sw + '"' + (ex || "") + '/>';
}
function hullD(bx, by, r, d0, d1) {
  var L = Math.hypot(WDX, WDY), nx = -WDY / L, ny = WDX / L, c0 = [bx + WDX * d0, by + WDY * d0], c1 = [bx + WDX * d1, by + WDY * d1];
  return circD(c0[0], c0[1], r) + " " + circD(c1[0], c1[1], r) + " M" + f(c0[0] + r * nx) + " " + f(c0[1] + r * ny) + " L" + f(c1[0] + r * nx) + " " + f(c1[1] + r * ny) + " L" + f(c1[0] - r * nx) + " " + f(c1[1] - r * ny) + " L" + f(c0[0] - r * nx) + " " + f(c0[1] - r * ny) + "Z";
}
function coil(x0, y0, x1, y1, w, n, col, sw) { var d = "M" + f(x0) + " " + f(y0), dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), px = -dy / L, py = dx / L; for (var i = 1; i < n; i++) { var k = i / n, s = i % 2 ? 1 : -1; d += " L" + f(x0 + dx * k + px * w * s) + " " + f(y0 + dy * k + py * w * s); } d += " L" + f(x1) + " " + f(y1); return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw + 2.4) + '" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '" stroke-linejoin="round"/>'; }
function tangents(a, r1, b, r2) { var dx = b[0] - a[0], dy = b[1] - a[1], dist = Math.hypot(dx, dy), base = Math.atan2(dy, dx), al = Math.acos(clamp((r1 - r2) / dist)), out = []; [1, -1].forEach(function (s) { var p = base + s * al; out.push([[a[0] + r1 * Math.cos(p), a[1] + r1 * Math.sin(p)], [b[0] + r2 * Math.cos(p), b[1] + r2 * Math.sin(p)]]); }); return out; }
// الأماكن المهمة جوه الغسالة (محلي)
var WP = {
  pump: [92, 410], sensor: [45, 97], valve: [385, -48], drawer: [68, 36], motor: [300, 360], pulley: wc(0.92), heater: [250, 352], conc: [175, 86],
  springA: [138, 60], springB: [258, -10], damperA: [140, 420], tubTop: [330, 60], drum: [300, 200]
};
function realWasher(X, Y, S, t, o) {
  o = o || {}; RW = { X: X, Y: Y, S: S }; var xr = o.xray !== false, g = "", sh = (o.shake || 0) * Math.sin(t * 30) * 7, ang = o.ang || 0;
  var dimO = function (n) { return o.dim && o.hl !== n && !(o.hl2 && o.hl2 === n) ? 0.35 : 1; };
  var HL = function (n, col) { return o.hl === n || o.hl2 === n ? ORANGE : col; };
  if (xr) {
    // الحواف اللي ورا متقطعة
    g += line(WDX, WDY, WDX, WH + WDY, GREY, 1.6, ' stroke-dasharray="6 6"') + line(WDX, WH + WDY, WW + WDX, WH + WDY, GREY, 1.6, ' stroke-dasharray="6 6"') + line(0, WH, WDX, WH + WDY, GREY, 1.6, ' stroke-dasharray="6 6"');
    g += poly([[0, WH], [WDX, WH + WDY], [WW + WDX, WH + WDY], [WW, WH]], "rgba(120,110,90,.12)", 0);
    // البكرة الكبيرة ورا الحلة + الموتور والسير
    var P = wc(0.92), pr = TR * 0.82, mp = [230 + WDX * 0.9, 412 + WDY * 0.9], mr = 15;
    var pul = circle(P[0], P[1] + sh, pr, HL("motor", "#b0b6bb"), false, 2.4) + circle(P[0], P[1] + sh, pr * 0.86, "#d5d9dc", false, 1.6);
    for (var i = 0; i < 5; i++) { var q = (ang + i * 72) * Math.PI / 180; pul += line(P[0], P[1] + sh, P[0] + pr * 0.84 * Math.cos(q), P[1] + sh + pr * 0.84 * Math.sin(q), "#6a7177", 6); }
    pul += circle(P[0], P[1] + sh, 12, "#6a7177", false, 2);
    var tg = tangents([P[0], P[1] + sh], pr, mp, mr), belt = "";
    tg.forEach(function (l2) { belt += '<path d="M' + f(l2[0][0]) + ' ' + f(l2[0][1]) + ' L' + f(l2[1][0]) + ' ' + f(l2[1][1]) + '" stroke="' + RUBBER + '" stroke-width="6"/><path d="M' + f(l2[0][0]) + ' ' + f(l2[0][1]) + ' L' + f(l2[1][0]) + ' ' + f(l2[1][1]) + '" stroke="' + (o.hl === "motor" ? ORANGE : "#8a8070") + '" stroke-width="2" stroke-dasharray="8 9" stroke-dashoffset="' + f(-ang * 2) + '"/>'; });
    var mot = hullAt(230, 412, 30, 0.45, 0.88, HL("motor", OLIVE)) + '<path d="' + hullD(230, 412, 30, 0.45, 0.88) + '" fill="url(#hatch)"/>' + circle(mp[0], mp[1], mr, "#c9ced2", false, 2) + line(mp[0], mp[1], mp[0] + 12 * Math.cos(ang * 0.3), mp[1] + 12 * Math.sin(ang * 0.3), INK, 2);
    g += op(dimO("motor"), pul + belt + mot);
    // المخمدات تحت (ثابتة في الأرض، والجزء اللي فوق بيتحرك مع الحلة)
    var dmp = "";
    [[0.3, -48], [0.3, 48], [0.72, -48], [0.72, 48]].forEach(function (p, k) { var c = wc(p[0]), tx = c[0] + p[1], ty = c[1] + TR - 10 + sh, bx = c[0] + p[1] * 1.6, by = WH + WDY * p[0] - 10; if (k > 1) return; dmp += line(tx, ty, lerp(tx, bx, 0.55), lerp(ty, by, 0.55), "#9aa0a6", 8) + line(lerp(tx, bx, 0.4), lerp(ty, by, 0.4), bx, by, HL("damper", "#4f5358"), 15) + circle(bx, by, 6, "#ccc", false, 1.6); });
    g += op(dimO("damper"), dmp);
    // الحلة: بتتهز مع sh
    var tub = '<g transform="translate(0 ' + f(sh) + ')">';
    var c0 = wc(0.12), c1 = wc(0.88);
    tub += op(dimO("tub"), '<circle cx="' + f(c1[0]) + '" cy="' + f(c1[1]) + '" r="' + TR + '" fill="#59626a" stroke="' + INK + '" stroke-width="2.4"/>');
    // المية
    var w = o.water || 0;
    if (w > 0) { var id = "rwW" + (++CLIPN), wy = 335 - 2 * TR * w, inner = '<rect x="-50" y="' + f(wy) + '" width="600" height="400" fill="url(#' + (o.dirty ? "dG" : "wG") + ')"/><rect x="-50" y="' + f(wy - 3) + '" width="600" height="6" fill="#d4e6f2" opacity=".7"/>'; for (var x = 30; x < 470; x += 34) inner += '<path d="M' + x + ' ' + f(wy + 2 * Math.sin(x * 0.1 + t * 4)) + ' h16" stroke="#fff" stroke-width="2.4" opacity=".6" stroke-linecap="round"/>'; tub += '<clipPath id="' + id + '"><path d="' + hullD(160, 250, TR - 2, 0.12, 0.88) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
    // الحلة اللي جوه المخرمة بتلف
    var dr = hullAt(160, 250, DRR, 0.18, 0.82, HL("drum", "#b9bec2"), 2.2, ' fill-opacity=".55"');
    var Lu = Math.hypot(WDX, WDY), ux = WDX / Lu, uy = WDY / Lu;
    for (var r2 = 0; r2 < 16; r2++) { var ph = r2 / 16 * Math.PI * 2 + ang * Math.PI / 180, cs = Math.cos(ph), sn = Math.sin(ph), fc = cs * ux + sn * uy; if (fc < 0.05) continue; for (var j = 0; j < 7; j++) { var dd = 0.2 + (j + 0.5 + (r2 % 2) * 0.5) / 7.5 * 0.6, cc = wc(dd); dr += '<circle cx="' + f(cc[0] + DRR * cs) + '" cy="' + f(cc[1] + DRR * sn) + '" r="3.2" fill="#2f3437" opacity="' + f(0.4 + 0.6 * fc) + '"/>'; } }
    // صليبة الحلة من ورا بتلف
    var cb = wc(0.82); for (var a2 = 0; a2 < 3; a2++) { var qa = (ang + a2 * 120) * Math.PI / 180; dr += line(cb[0], cb[1], cb[0] + DRR * 0.9 * Math.cos(qa), cb[1] + DRR * 0.9 * Math.sin(qa), "#7d868b", 7); }
    tub += op(dimO("drum"), dr);
    // السخان في قاع الحلة
    var hk = o.heat || 0, hcol = hk > 0 ? "rgb(" + Math.round(lerp(120, 235, hk)) + "," + Math.round(lerp(120, 80, hk)) + "," + Math.round(lerp(125, 50, hk)) + ")" : "#7a7f84";
    var h0 = wc(0.2), h1 = wc(0.8), hy = TR - 14, hd = "M" + f(h0[0]) + " " + f(h0[1] + hy) + " L" + f(h1[0]) + " " + f(h1[1] + hy) + " L" + f(h1[0] + 6) + " " + f(h1[1] + hy + 8) + " L" + f(h0[0] + 6) + " " + f(h0[1] + hy + 8);
    tub += op(dimO("heater"), (hk > 0.3 ? '<ellipse cx="' + f((h0[0] + h1[0]) / 2) + '" cy="' + f((h0[1] + h1[1]) / 2 + hy) + '" rx="120" ry="40" fill="url(#glowO)" opacity="' + f(hk) + '"/>' : "") + '<path d="' + hd + '" fill="none" stroke="' + INK + '" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="' + hd + '" fill="none" stroke="' + (o.hl === "heater" && hk < 0.2 ? ORANGE : hcol) + '" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/>');
    if (o.extra) tub += o.extra;
    // جلد الحلة الشفاف
    tub += op(dimO("tub"), hullAt(160, 250, TR, 0.12, 0.88, "url(#glassG)", 2.6) + (o.hl === "tub" ? '<path d="' + hullD(160, 250, TR, 0.12, 0.88) + '" fill="none" stroke="' + BLUE + '" stroke-width="4" opacity=".8"/>' : "") + '<circle cx="' + f(c0[0]) + '" cy="' + f(c0[1]) + '" r="' + (TR - 18) + '" fill="none" stroke="' + RUBBER + '" stroke-width="5" opacity=".6"/>');
    // الخرسانة فوق الحلة
    if (!o.noConc) tub += op(dimO("concrete"), box3(110, 86, 130, 34, 45, 27, o.hl === "concrete" ? "#d0b37a" : CONC) + '<rect x="110" y="86" width="130" height="34" fill="url(#soilDots)"/>');
    tub += '</g>';
    // السوست من فوق للحلة (بتتمط مع الهزة)
    var spr = "";
    [[0.3, -40], [0.75, 40]].forEach(function (p) { var c = wc(p[0]); spr += coil(c[0] + p[1], WDY * p[0] + 6, c[0] + p[1] * 0.5, c[1] - TR + 8 + sh, 8, 12, HL("spring", "#8b8f96"), 3.2) + circle(c[0] + p[1], WDY * p[0] + 6, 4, INK, false, 1); });
    g += op(dimO("spring"), spr) + tub;
    // الطلمبة وخرطوم الصرف
    var pp = WP.pump, tb = wc(0.2), pump = tube3("M" + f(tb[0]) + " " + f(tb[1] + TR + sh) + " Q" + f(tb[0] - 20) + " " + f(pp[1] - 10) + " " + f(pp[0] + 20) + " " + f(pp[1]), 10);
    pump += tube3("M" + f(pp[0] + 10) + " " + f(pp[1] + 10) + " L" + f(pp[0] + WDX * 0.8) + " " + f(pp[1] + 10 + WDY * 0.8) + " L" + f(pp[0] + WDX * 0.8) + " " + f(pp[1] - 150 + WDY * 0.8), 10, o.hl === "drain" ? ORANGE : "#5b5650");
    pump += circle(pp[0], pp[1], 24, HL("pump", "#8b8f96"), true, 2.4) + G(pp[0], pp[1], 1, line(-15, 0, 15, 0, INK, 3) + line(0, -15, 0, 15, INK, 3), (o.pump || 0) * 900);
    g += op(dimO("pump"), pump);
    // صمام المية والخرطوم للدرج والدرج للحلة
    var vv = WP.valve;
    g += op(dimO("valve"), tube3("M" + f(vv[0] - 20) + " " + f(vv[1] + 10) + " L" + f(120) + " " + f(22), 8) + box3(vv[0] - 22, vv[1], 44, 30, 14, 9, HL("valve", "#b9bec2")) + tube3("M120 22 Q130 60 150 " + f(105 + sh), 10));
    // خرطوم الضغط والحساس
    var pw = o.pWater != null ? o.pWater : 335 - 2 * TR * w, ptube = "M232 " + f(372) + " L232 392 Q232 404 220 404 L52 404 Q40 404 40 392 L40 116";
    var pt = '<path d="' + ptube + '" fill="none" stroke="' + INK + '" stroke-width="14" stroke-linejoin="round"/><path d="' + ptube + '" fill="none" stroke="' + (o.hl === "pressure" ? "#f4efe0" : "#dfe6ea") + '" stroke-width="9.5" stroke-linejoin="round"/>';
    if (w > 0) { var top = Math.max(118, pw); pt += '<path d="M232 380 L232 392 Q232 404 220 404 L52 404 Q40 404 40 392 L40 ' + f(top) + '" fill="none" stroke="#5f8fb3" stroke-width="8" stroke-linejoin="round"/>'; if (o.air) for (var b = 0; b < 7; b++) { var by2 = lerp(122, top - 8, (b + 0.5) / 7) + 1.5 * Math.sin(t * 9 + b); pt += circle(40, by2, 3.4, "#fff", false, 1); } }
    pt += '<path d="M' + f(c0[0] + 72) + ' ' + f(c0[1] + 112 + sh) + ' L232 372" stroke="' + INK + '" stroke-width="3"/>' + box3(22, 82, 46, 34, 12, 8, HL("pressure", "#b9bec2"));
    g += op(dimO("pressure"), pt);
  }
  // الوش اللي قدام
  g += R(0, 0, WW, WH, BODY, 2.8, 10, xr ? ' fill-opacity=".16"' : "");
  if (!xr) g += poly([[WW, 0], [WW + WDX, WDY], [WW + WDX, WH + WDY], [WW, WH]], "#ddd5c3") + poly([[WW, 0], [WW + WDX, WDY], [WW + WDX, WH + WDY], [WW, WH]], "rgba(0,0,0,.12)", 0) + poly([[0, 0], [WDX, WDY], [WW + WDX, WDY], [WW, 0]], "#f8f4ea");
  else g += poly([[WW, 0], [WW + WDX, WDY], [WW + WDX, WH + WDY], [WW, WH]], "rgba(240,232,214,.14)") + poly([[0, 0], [WDX, WDY], [WW + WDX, WDY], [WW, 0]], "rgba(248,244,234,.25)");
  // لوحة الزراير والدرج
  g += R(0, 0, WW, 64, "#e9e2d2", 2.6, 10) + R(14, 14, 100, 36, HL("drawer", "#f8f4ea"), 2, 4) + R(30, 28, 66, 7, "#cfc7b4", 1.4, 3) + R(150, 16, 84, 32, "#2e3a35", 2, 5) + T(o.disp || "", 192, 39, 18, "#8de0a0", 800) + circle(272, 32, 19, "#d8d2c2", true, 2.2) + line(272, 32, 272 + 13 * Math.cos(-1.2), 32 + 13 * Math.sin(-1.2), INK, 3);
  // الباب: حلقة كروم وإزاز بيبين الهدوم
  g += '<circle cx="160" cy="250" r="118" fill="#e1dbcc" stroke="' + INK + '" stroke-width="2.6"' + (xr ? ' fill-opacity=".45"' : "") + '/>';
  g += G(160, 250, 1, drum(98, ang, t, { water: (o.water || 0) * 0.9, dirty: o.dirty, mode: o.mode, blur: o.blur, n: 5 }));
  g += '<circle cx="160" cy="250" r="104" fill="none" stroke="#c9ccce" stroke-width="10"/><circle cx="160" cy="250" r="104" fill="none" stroke="' + INK + '" stroke-width="1.6"/><circle cx="160" cy="250" r="110" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
  g += R(270, 224, 12, 54, "#cfc7b4", 1.8, 5);
  // الرجول
  g += R(16, WH - 4, 34, 14, RUBBER, 2, 3) + R(WW - 50, WH - 4, 34, 14, RUBBER, 2, 3) + R(WW + WDX - 40, WH + WDY - 6, 24, 10, RUBBER, 1.6, 3);
  return defs3d() + G(X, Y, S, g);
}
// ═════ المشاهد جوه الغسالة الحقيقية ═════
// 7: خرطوم هوا بيتضغط، والحساس يقول كفاية
shot(7, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var w = clamp((u - 0.3) / (d - 2.4)) * 0.5, s = paper();
  var wyL = 335 - 2 * TR * w;
  s += realWasher(80, 400, 1.08, t, { ang: t * 20, water: w, pWater: wyL, air: true, hl: "pressure", hl2: "valve", dim: true, disp: "ملا" });
  // نقط مية نازلة من الدرج
  if (w < 0.49) { var a = rw(150, 110); for (var i = 0; i < 5; i++) s += ball(a[0] + (i % 2) * 8, a[1] + frac(t * 1.4 + i / 5) * 160, 5); }
  // عداد الحساس مكبّر
  var sp = rw(45, 97), gk = ease((u - 1.6) / 0.5);
  s += op(gk, line(sp[0], sp[1], 150, 300, INK, 1.6) + G(150, 260, 1, R(-80, -60, 160, 110, BONE, 2.4, 10) + gauge(0, 20, 60, clamp(w / 0.5) * 0.8)));
  s += label(rw(40, 260)[0], rw(40, 260)[1], 70, 960, "خرطوم هوا", BLUE, ease((u - 0.8) / 0.5), 22) + label(sp[0], sp[1] - 6, 330, 210, "حساس الضغط", OLIVE, ease((u - 2.0) / 0.6), 22);
  var done = ease((u - (d - 1.6)) / 0.4);
  if (done > 0) s += G(470, 250, pop(done), R(-90, -34, 180, 68, ORANGE, 3, 34) + T("كفاية!", 0, 12, 34, "#fff", 900));
  return s;
});
// 8: السخان تحت بيسخن المية لأربعين أو ستين
shot(8, camMove([320, 600, 1.12], [320, 560, 1.0]), function (u, d, t) {
  var hk = clamp((u - 0.4) / 1.4), s = paper(), ex = "";
  if (hk > 0.4) for (var i = 0; i < 12; i++) { var c = wc(0.22 + hash(i) * 0.56); ex += ball(c[0] + 4 * Math.sin(t * 5 + i), c[1] + TR - 20 - frac(t * 0.8 + hash(i + 3)) * 90, 3.5 + hash(i) * 3, "aG"); }
  s += realWasher(60, 420, 1.05, t, { ang: t * 15, water: 0.45, heat: hk, hl: "heater", dim: true, extra: ex, disp: "٦٠°" });
  var tv = u < 2.2 ? lerp(20, 40, clamp((u - 0.6) / 1.2)) : lerp(40, 60, clamp((u - 2.4) / 1.0));
  s += G(560, 170, 1, cylBody(180, 16, 0.4, "url(#glassG)") + ell(0, 0, 6.4, 16, "#fff"), 90) + ball(560, 370, 28, "rG") + R(553, 340 - (tv - 10) * 3, 14, 20 + (tv - 10) * 3, ORANGE, 1.4, 6);
  s += T(ar(Math.round(tv)), 560, 455, 44, ORANGE, 900) + T("درجة", 560, 495, 24, INK, 800);
  var hp = rw(250, 370);
  s += label(hp[0], hp[1], 220, 960, "سخان", OLIVE, ease((u - 0.6) / 0.6), 26);
  return s;
});
// 9: حلتين: برة ثابتة، وجوه مخرمة
shot(9, camMove([320, 540, 1.0], [330, 520, 1.1]), function (u, d, t) {
  var s = paper(), two = u >= 2.4;
  s += realWasher(70, 410, 1.08, t, { ang: t * 40, water: 0.3, hl: two ? "drum" : "tub", dim: true });
  var tp = rw(360, 70), dp = rw(300, 230);
  s += label(tp[0], tp[1], 420, 210, "حلة برة ثابتة", BLUE, ease((u - 0.6) / 0.6), 24);
  s += label(dp[0], dp[1], 300, 960, "حلة جوه مخرمة", OLIVE, ease((u - 2.6) / 0.6), 24);
  return s;
});
// 10: الموتور بيلف الحلة ناحية، يقف، ويلف الناحية التانية
shot(10, camMove([330, 560, 1.08], [320, 560, 1.0]), function (u, d, t) {
  var cyc = 3.0, p = frac(u / cyc), a = p < 0.4 ? p / 0.4 : p < 0.5 ? 1 : p < 0.9 ? 1 - (p - 0.5) / 0.4 : 0, ang = a * 300;
  var dir = p < 0.45 ? 1 : p < 0.5 || p >= 0.9 ? 0 : -1, s = paper();
  s += realWasher(70, 420, 1.08, t, { ang: ang, water: 0.3, hl: "motor", dim: true });
  var mp = rw(300, 372), dc = rw(160, 250);
  s += label(mp[0], mp[1], 470, 960, "الموتور", OLIVE, ease((u - 0.3) / 0.6), 26) + label(rw(330, 230)[0], rw(330, 230)[1], 560, 230, "سير", GREY, ease((u - 1.0) / 0.6), 22);
  if (dir !== 0) { var a0 = dir > 0 ? -2.6 : -0.5, a1 = dir > 0 ? -0.5 : -2.6, pa = "", R0 = 150; for (var m = 0; m <= 14; m++) { var qq = lerp(a0, a1, m / 14); pa += (m ? " L" : "M") + f(dc[0] + R0 * Math.cos(qq)) + " " + f(dc[1] + R0 * Math.sin(qq)); } s += '<path d="' + pa + '" fill="none" stroke="' + ORANGE + '" stroke-width="7" stroke-linecap="round"/>' + arrow(dc[0] + R0 * Math.cos(lerp(a0, a1, 0.9)), dc[1] + R0 * Math.sin(lerp(a0, a1, 0.9)), dc[0] + R0 * Math.cos(a1), dc[1] + R0 * Math.sin(a1), ORANGE, 7, 1); }
  else s += T("وقفة", dc[0], dc[1] - 165, 32, ORANGE, 900);
  return s;
});
// 12: الوسخ على التيشيرت بيطلع، زي الفرك بالإيد
var SHIRT = "M-14 -12 L-6 -16 Q0 -11 6 -16 L14 -12 L21 -3 L13 1 L12 16 L-12 16 L-13 1 L-21 -3 Z";
shot(12, camMove([320, 520, 1.1], [320, 540, 1.0]), function (u, d, t) {
  var s = paper(), sc = 11, id = "sh" + (++CLIPN), cx = 320, cy = 450, clean = clamp((u - 0.6) / (d - 1.4));
  var g = '<rect x="-30" y="-30" width="60" height="60" fill="#5b7fa3"/>';
  for (var i = -24; i < 24; i += 1.6) g += '<path d="M' + i + ' -30 V30" stroke="#4a6d90" stroke-width=".5"/><path d="M-30 ' + i + ' H30" stroke="#6b8fb3" stroke-width=".4"/>';
  // البقع
  var ST = [[-6, -4, 5], [5, 3, 4], [-3, 9, 3.5], [8, -8, 2.6], [-10, 2, 2.4], [2, -9, 2]];
  ST.forEach(function (p, k) { var o2 = clamp(1 - clean * 1.2 + hash(k) * 0.3); if (o2 <= 0) return; var bl = "M" + f(p[0] + p[2]) + " " + f(p[1]); for (var a = 1; a <= 10; a++) { var q = a / 10 * Math.PI * 2, rr = p[2] * (0.75 + 0.35 * hash(k * 13 + a)); bl += " L" + f(p[0] + rr * Math.cos(q)) + " " + f(p[1] + rr * Math.sin(q)); } g += '<path d="' + bl + 'Z" fill="' + DIRT + '" opacity="' + f(o2 * 0.85) + '"/><path d="' + bl + 'Z" fill="url(#hatch)" opacity="' + f(o2) + '"/>'; });
  s += G(cx, cy, sc, '<clipPath id="' + id + '"><path d="' + SHIRT + '"/></clipPath><g clip-path="url(#' + id + ')">' + g + '</g><path d="' + SHIRT + '" fill="none" stroke="' + INK + '" stroke-width=".26" stroke-linejoin="round"/><path d="M-6 -16 Q0 -10 6 -16" fill="none" stroke="' + INK + '" stroke-width=".22"/>');
  // حبيبات وسخ طالعة من البقع مع المية
  for (var k = 0; k < 26; k++) { var p0 = ST[k % ST.length], q2 = frac(t * 0.5 + hash(k)), lift = clamp((u - 0.5 - hash(k) * 1.2) / 1.2); if (lift <= 0) continue; var x = cx + sc * p0[0] + (hash(k + 5) - 0.5) * 60, y = cy + sc * p0[1] - q2 * 220 * lift; s += circle(x + 10 * Math.sin(t * 3 + k), y, 4 + hash(k) * 4, DIRT, false, 0.8); }
  s += arrows(t, 140, 700, 140, 260, 4, WATER, 300) + flow3(t, [[540, 260], [540, 700]], 6, 0.8, 6);
  s += label(cx + sc * -6, cy + sc * -4, 160, 190, "الوسخ", DIRT, ease((u - 0.4) / 0.5), 26);
  // إيدين بتفرك التيشيرت
  var rub = Math.sin(t * 8) * 26;
  s += op(ease((u - 1.8) / 0.5), hand(230 + rub, 590, 1.5, -8) + G(410 - rub, 605, 1.5, '<g transform="scale(-1 1)">' + hand(0, 0, 1, -8) + '</g>'));
  return s;
});
// 13: الطلمبة بتشفط المية الوسخة لخرطوم الصرف
shot(13, camMove([260, 720, 1.25], [320, 600, 1.0]), function (u, d, t) {
  var w = 0.4 * (1 - clamp((u - 0.5) / (d - 0.8))), s = paper();
  s += realWasher(70, 400, 1.08, t, { ang: t * 10, water: w, dirty: true, pump: t, hl: u < 2.2 ? "pump" : "drain", hl2: u < 2.2 ? "drain" : "pump", dim: true });
  var tb = wc(0.2), pp = WP.pump, pts = [[tb[0], tb[1] + TR], [pp[0] + 20, pp[1]], [pp[0] + 10, pp[1] + 10], [pp[0] + WDX * 0.8, pp[1] + 10 + WDY * 0.8], [pp[0] + WDX * 0.8, pp[1] - 150 + WDY * 0.8]];
  pts = pts.map(function (p) { return rw(p[0], p[1]); });
  s += flow3(t, pts, 16, 0.7, 5.5, "dG");
  var pw = rw(pp[0], pp[1]);
  s += label(pw[0], pw[1], 120, 960, "طلمبة", ORANGE, ease((u - 0.5) / 0.6), 26) + label(pts[4][0], pts[4][1], 420, 300, "الصرف", OLIVE, ease((u - 2.4) / 0.6), 24);
  return s;
});
// 19: سوست، ومخمدات، وكتل خرسانة
shot(19, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var hl = u < 1.0 ? "spring" : u < 1.9 ? "damper" : "concrete", s = paper();
  s += realWasher(70, 420, 1.08, t, { ang: t * 600, mode: "press", blur: true, shake: 0.7, hl: hl, dim: true, disp: "عصر" });
  var sp = rw(WP.springA[0], WP.springA[1] + 10), dp = rw(130, 400), cp = rw(WP.conc[0], WP.conc[1]);
  s += label(sp[0], sp[1], 330, 330, "سوست", ORANGE, ease((u - 0.2) / 0.5), 24) + label(dp[0], dp[1], 300, 980, "مخمدات", ORANGE, ease((u - 1.0) / 0.5), 24);
  s += label(cp[0], cp[1], 440, 250, "خرسانة", ORANGE, ease((u - 2.0) / 0.5), 28) + G(470, 170, 1, numBox("+٢٠ كيلو", 0, 0, (u - 2.8) / 0.4, 26));
  return s;
});
// 20: حجارة أسمنت جوه غسالتك
shot(20, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var k = ease((u - 0.3) / 0.9), s = paper();
  s += realWasher(40, 450, 0.92, t, { ang: t * 30, noConc: true });
  var a = rw(110, 86), x = lerp(a[0], 330, k), y = lerp(a[1], 840, k * k), sc = 0.92 + k * 1.0;
  if (k > 0.95) s += '<ellipse cx="' + f(x + 85 * sc) + '" cy="' + f(y + 40 * sc) + '" rx="' + f(110 * sc * 0.8) + '" ry="12" fill="rgba(0,0,0,.18)"/>';
  s += G(x, y, sc, box3(0, 0, 130, 34, 45, 27, "#c9b48a") + '<rect x="0" y="0" width="130" height="34" fill="url(#soilDots)"/>');
  s += op(ease((u - 1.3) / 0.4), T("حجارة أسمنت!", 320, 220, 48, ORANGE, 900));
  s += check(540, 330, (u - 2.2) / 0.4) + op(ease((u - 2.3) / 0.4), T("ثابتة", 540, 400, 30, OLIVE, 900));
  return s;
});

// 11: البروزات بترفع الهدوم وتسيبها تقع
shot(11, camMove([320, 520, 1.0], [320, 520, 1.15]), function (u, d, t) {
  var ang = u * 70, s = paper() + G(320, 520, 1, circle(0, 0, 250, "#d8d2c2", true, 3) + drum(225, ang, t, { water: 0.35, n: 4, ph: u * 0.35, hlLift: true, big: 1.2 }));
  var sp = frac(u * 0.35 + 0.0); if (sp > 0.6 && sp < 0.75) for (var i = 0; i < 6; i++) s += drop(320 + (i - 2.5) * 30, 650 - Math.sin((sp - 0.6) / 0.15 * Math.PI) * 50 * (1 + (i % 2)), 1.2);
  s += label(320 + 205 * Math.cos((ang + 90) * Math.PI / 180), 520 + 205 * Math.sin((ang + 90) * Math.PI / 180), 200, 880, "بروزات", ORANGE, ease((u - 0.4) / 0.6), 26);
  return s;
});
// 14: شطف ×٢ ×٣
shot(14, camMove([320, 540, 1.0], [320, 520, 1.08]), function (u, d, t) {
  var cyc = Math.max(1.1, (d - 0.4) / 3), c = Math.min(2, Math.floor(u / cyc)), p = frac(u / cyc), w = p < 0.4 ? p / 0.4 : p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3;
  var s = paper() + washer(320, 520, 1, t, { ang: t * 120, water: 0.4 * w, lock: true, disp: "شطف" });
  if (p < 0.4) s += flow(t, [[120, 200], [160, 330], [260, 520]], 8, WATER, 1.2, 6);
  s += G(320, 930, 1, numBox("×" + ar(c + 1), 0, 0, 1, 40));
  return s;
});
// 15: العصر: ١٤٠٠ لفة في الدقيقة
shot(15, camMove([320, 560, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var k = clamp((u - 0.6) / (d - 1.2)), rpm = Math.round(Math.pow(k, 1.3) * 1400 / 10) * 10, ang = 180 * u + 1500 * Math.pow(k, 2) * u;
  var shk = k * 2 * Math.sin(t * 50), s = paper() + washer(320 + shk, 620, 1, t, { ang: ang, mode: "press", blur: k > 0.3, lock: true, disp: "عصر" });
  s += G(320, 230, 1, gauge(0, 0, 110, k * 0.85) + T(ar(rpm), 0, 50, 44, ORANGE, 900) + T("لفة في الدقيقة", 0, 90, 22, INK, 800));
  for (var i = 0; i < 4 && k > 0.5; i++) s += line(120 + 0, 520 + i * 40, 90, 520 + i * 40, INK, 3) + line(520, 520 + i * 40, 550, 520 + i * 40, INK, 3);
  return s;
});
// 16: الهدوم بتتزنق على الجدار بقوة ٤٠٠ مرة وزنها
shot(16, camMove([320, 520, 1.05], [320, 520, 0.98]), function (u, d, t) {
  var ang = t * 900, s = paper() + G(320, 500, 1, circle(0, 0, 250, "#d8d2c2", true, 3) + drum(225, ang, t, { mode: "press", n: 6, blur: true, big: 1.3 }));
  for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4 + t * 0.4, k = ease((u - 0.6 - i * 0.08) / 0.5); s += arrow(320 + 120 * Math.cos(a), 500 + 120 * Math.sin(a), 320 + (120 + 140 * k) * Math.cos(a), 500 + (120 + 140 * k) * Math.sin(a), ORANGE, 5, k); }
  s += G(320, 900, 1, numBox("أكتر من ٤٠٠ × وزنها", 0, 0, (u - 1.8) / 0.4, 30));
  return s;
});
// 17: المية بتطير من الخروم للحلة اللي برة وتتصرف
shot(17, camMove([320, 500, 1.3], [320, 560, 1.0]), function (u, d, t) {
  var s = paper();
  // قطعة من الحلة: جدار جوه بخروم، ووراه الحلة اللي برة
  s += R(60, 180, 520, 90, "#b9bec2", 3, 8) + hatchR(60, 180, 520, 90);
  for (var i = 0; i < 8; i++) s += R(88 + i * 64, 180, 20, 90, GLASSD, 1.5, 4);
  s += R(40, 120, 560, 60, "#e6dcc4", 2.5) + tshirt(320, 140, 3, 0, CLOTH[1]);
  s += '<path d="M40 520 Q320 640 600 520 L600 560 Q320 690 40 560Z" fill="#c9ced3" stroke="' + INK + '" stroke-width="3"/>';
  // النقط بتطير
  for (var k = 0; k < 24; k++) { var hx = 98 + (k % 8) * 64, q = frac(t * 0.9 + hash(k)), x = hx + (hash(k + 4) - 0.5) * 90 * q, y = 280 + q * 300; s += drop(x, y, 1.1 + hash(k) * 0.4); }
  s += label(98, 240, 120, 380, "الخروم", OLIVE, ease((u - 0.3) / 0.5), 24) + label(500, 560, 520, 720, "الحلة اللي برة", BLUE, ease((u - 1.8) / 0.6), 24);
  s += '<path d="M320 610 L320 760 Q320 800 360 800 L560 800" fill="none" stroke="' + RUBBER + '" stroke-width="16"/>' + flow(t, [[320, 610], [320, 760], [360, 800], [560, 800]], 10, WATER, 0.8, 6);
  s += op(ease((u - 3.0) / 0.5), T("الصرف", 560, 860, 26, OLIVE, 900));
  return s;
});
// 18: ليه ما بتتنططش؟
shot(18, camMove([320, 560, 1.05], [320, 540, 1.1]), function (u, d, t) {
  var j = Math.abs(Math.sin(t * 7)) * 30, r = Math.sin(t * 7) * 4, s = paper();
  s += line(40, 880, 600, 880, INK, 3) + '<ellipse cx="320" cy="880" rx="' + f(170 - j * 1.5) + '" ry="10" fill="rgba(0,0,0,.15)"/>';
  s += G(320, 630 - j, 0.9, washer(0, -10, 1, t, { ang: t * 900, mode: "press", blur: true, lock: true, disp: "عصر" }), r);
  for (var i = 0; i < 3; i++) s += line(90 - i * 10, 520 + i * 60, 60 - i * 10, 520 + i * 60, INK, 3) + line(550 + i * 10, 520 + i * 60, 580 + i * 10, 520 + i * 60, INK, 3);
  return s + qMark(500, 250, (u - 0.4) / 0.35);
});
