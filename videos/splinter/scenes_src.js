// ══ المشاهد (نفس ترتيب script.txt) ══
// 0: فكرة أول مشهدين من الفيديو المرجعي: الصباع على الخشب والشظية بتغرز، وبعدين الملقاط بيشدها فتتكسر
var S0 = { rot: 21, s: 1.12, tip: [418, 742], ang: 40 };   // سن الشظية على الترابيزة واتجاهها
function s0cut() { return cue(0, "واتكسرت") - 0.4; }
shot(0, function (u, d) { var c = s0cut(); if (u < c) { var k = ease(u / 0.8), q = ease((u - 0.95) / 0.6); return [lerp(lerp(330, 350, k), 380, q), lerp(lerp(560, 640, k), 520, q), lerp(lerp(1.0, 1.2, k), 1.3, q)]; } var v = u - c, z = ease((v - 0.75) / 1.2); return [lerp(320, 312, z), lerp(500, 540, z), lerp(1.0, 1.32, z)]; }, function (u, d, t) {
  var c = s0cut(), S;
  if (u < c) {
    // الحركة: يزحلق ناحية الشظية، يغرز، وبعدين يترفع وهي فيه
    var r0 = S0.rot * Math.PI / 180, a = S0.ang * Math.PI / 180, ex = -6, ey = 34, ox = S0.s * (ex * Math.cos(r0) - ey * Math.sin(r0)), oy = S0.s * (ex * Math.sin(r0) + ey * Math.cos(r0));
    var kx = ease(u / 0.72), dep = 52 * ease((u - 0.6) / 0.2), up = ease((u - 0.95) / 0.5), hx = S0.tip[0] - ox, hy = S0.tip[1] - oy;
    var fx = lerp(hx - 250, hx, kx) + dep * Math.cos(a), fy = lerp(hy - 50, hy, kx) + dep * Math.sin(a), rot = S0.rot;
    var jolt = u > 0.78 && u < 1.3 ? Math.sin(u * 60) * 6 * (1.3 - u) : 0; fx += 6 * up + jolt; fy -= 215 * up; rot = lerp(S0.rot, 2, up);
    S = plainW("#cfe2ea") + defsS() + woodT(430);
    S += '<ellipse cx="' + f(fx - 250) + '" cy="' + f(lerp(fy + 118, 812, up)) + '" rx="' + f(lerp(330, 280, up)) + '" ry="' + f(lerp(46, 34, up)) + '" fill="#3a2413" opacity="' + f(lerp(0.42, 0.24, up)) + '"/>';
    var red = clamp((u - 0.68) / 0.3), inS = u > 0.8;
    // بعد الغرز الشظية بتمشي مع الصباع
    if (!inS) S += '<ellipse cx="' + (S0.tip[0] + 62) + '" cy="' + (S0.tip[1] + 62) + '" rx="66" ry="9" fill="#3a2413" opacity=".35" transform="rotate(40 ' + (S0.tip[0] + 62) + ' ' + (S0.tip[1] + 62) + ')"/>' + splin(S0.tip[0], S0.tip[1], 1.12, S0.ang, 142, 30);
    else { var la = (S0.ang - S0.rot) * Math.PI / 180, dl = 52 / S0.s; S += G(fx, fy, S0.s, splin(ex - dl * Math.cos(la), ey - dl * Math.sin(la), 1, S0.ang - S0.rot, 142, 30), rot); }
    S += fingS(fx, fy, S0.s, rot, { red: red });
    if (inS) { var r1 = rot * Math.PI / 180, wx = fx + S0.s * (ex * Math.cos(r1) - ey * Math.sin(r1)), wy = fy + S0.s * (ex * Math.sin(r1) + ey * Math.cos(r1)); S += E(wx - 2, wy, 8, 12, "#c2382c", 2.6) + ouch(wx + 6, wy, 130, t, clamp((u - 0.78) / 0.1) * clamp((1.5 - u) / 0.3)); }
    return S;
  }
  var v = u - c, br = 0.85, gk = ease(v / 0.32), pull = clamp((v - 0.4) / (br - 0.4)), out = v - br, bx = 288, by = 512, A = -98, L = 262, W = 44, C = 158;
  var bump = out < 0 ? 16 * pull : 0, sh = out < 0 && pull > 0 ? Math.sin(t * 50) * 2.4 * pull : 0, fly = out > 0 ? 150 * ease(out / 0.6) : 0, ar = A * Math.PI / 180, tr = f(sh) + " " + f(-bump);
  var px = bx - 122 * Math.cos(ar), py = by - 122 * Math.sin(ar), gx = px + 226 * Math.cos(ar), gy = py + 226 * Math.sin(ar), S2;
  var see = clamp((out - 0.25) / 0.5);   // الجزء المدفون بيبان شفاف بعد الكسر
  var inn = see > 0 ? '<g opacity="' + f(0.9 * see) + '">' + glowC(px + 60 * Math.cos(ar), py + 60 * Math.sin(ar), 130 + 10 * Math.sin(t * 6), "gR", 0.9) + splin(px, py, 1, A, L, W, [0, C]) + '</g>' : "";
  S2 = plainW("#cfe2ea") + defsS() + '<circle cx="300" cy="380" r="430" fill="#e4f0f3"/>';
  S2 += '<g transform="translate(' + tr + ')">' + splin(px, py, 1, A, L, W, out > 0 ? [0, C] : null) + '</g>';
  if (out > 0) S2 += splin(px + 0.14 * fly, py - fly, 1, A, L, W, [C, L]);
  S2 += fingP(t, { bump: bump, red: 0.55 + 0.25 * Math.sin(t * 6), inn: inn });
  S2 += G(bx - 1, by - 3 - bump, 1, E(0, 0, 27, 9, "#a92c22", 3), -10) + '<g transform="translate(' + tr + ')">' + clipD("M200 " + (by - 2) + " H400 V200 H200 Z", splin(px, py, 1, A, L, W, out > 0 ? [0, C] : null)) + '</g>';
  S2 += tweezV(gx + sh + 0.14 * fly + 1 - 46 * (1 - gk), lerp(gy - 330, gy, gk) - bump - fly + 14, 1, -8, lerp(62, 27, ease((v - 0.16) / 0.2)));
  if (out > 0) { for (var i = 0; i < 7; i++) { var q = clamp(out / 0.55), an = -2.7 + i * 0.36; if (q < 1) S2 += splin(bx + Math.cos(an) * 170 * q, by - 40 + Math.sin(an) * 130 * q + 90 * q * q, 0.2, i * 70 + out * 400, 90, 34); } S2 += ouch(bx, by - 40, 150, t, clamp(out / 0.08) * clamp((0.7 - out) / 0.25)); }
  return S2;
});
