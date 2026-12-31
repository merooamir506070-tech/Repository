// من فيديو night-body: الشباك والمنبه
function skyWin(x, y, w, h, t, k) {
  var g = R(x, y, w, h, mix("#1d2540", "#a9d3e6", k), 0) + '<rect x="' + x + '" y="' + f(y + h * 0.5) + '" width="' + w + '" height="' + f(h * 0.5) + '" fill="' + mix("#2a3358", "#f8dfa6", k) + '" opacity=".8"/>', my = y + 74 + k * h, sy = y + h + 60 - k * h * 0.72;
  for (var i = 0; i < 14; i++) g += op((1 - k) * (0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 1.7))), circle(x + 12 + hash(i) * (w - 24), y + 12 + hash(i + 9) * (h * 0.65), 2.6, "#fff8d8", false, 0));
  g += '<circle cx="' + (x + w * 0.7) + '" cy="' + f(my) + '" r="70" fill="url(#glowW)" opacity="' + f(0.4 * (1 - k)) + '"/>' + '<path d="M' + (x + w * 0.7 + 6) + ' ' + f(my - 30) + ' A32 32 0 1 0 ' + (x + w * 0.7 + 32) + ' ' + f(my + 10) + ' A26 26 0 0 1 ' + (x + w * 0.7 + 6) + ' ' + f(my - 30) + ' Z" fill="#f6e7a8" stroke="' + INK + '" stroke-width="2"/>';
  g += '<circle cx="' + (x + w * 0.36) + '" cy="' + f(sy) + '" r="110" fill="url(#glowW)"/>' + circle(x + w * 0.36, sy, 36, "#f7c64a", true, 2.4);
  var H = [[0, 60, 80], [54, 46, 120], [96, 60, 66], [150, 44, 104], [190, 70, 58]]; H.forEach(function (b) { g += R(x + b[0] * w / 250, y + h - b[2] * h / 300, b[1] * w / 250 + 2, b[2], mix("#141a30", "#b98d74", k), 1.6); });
  return R(x - 16, y - 16, w + 32, h + 32, "#e8dcc2", 3, 6) + clipD("M" + x + " " + y + " h" + w + " v" + h + " h" + (-w) + " Z", g) + R(x, y, w, h, "none", 2.6) + line(x + w / 2, y, x + w / 2, y + h, "#e8dcc2", 9) + line(x, y + h * 0.46, x + w, y + h * 0.46, "#e8dcc2", 9) + R(x - 34, y + h + 14, w + 68, 18, "#e8dcc2", 2.8, 4);
}
function alarm(x, y, s, t, ringing, hh) {   // hh الساعة بالأرقام
  var a = ringing ? Math.sin(t * 60) * 7 : 0, h = hh == null ? 7 : hh, g = "", ha = h / 12 * 6.283 - 1.571, ma = (h % 1) * 6.283 - 1.571;
  g += P_("M-24 40 L-34 58 M24 40 L34 58", INK, 8) + E(-28, -40, 19, 15, ORANGE, 2.4, ' transform="rotate(-35 -28 -40)"') + E(28, -40, 19, 15, ORANGE, 2.4, ' transform="rotate(35 28 -40)"') + circle(0, 0, 48, ORANGE, true, 2.8) + circle(0, 0, 37, "#f8f2e4", false, 2.2);
  for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; g += line(Math.cos(b) * 29, Math.sin(b) * 29, Math.cos(b) * 33, Math.sin(b) * 33, INK, 2.2); }
  g += line(0, 0, Math.cos(ha) * 17, Math.sin(ha) * 17, INK, 5) + line(0, 0, Math.cos(ma) * 26, Math.sin(ma) * 26, INK, 3.4) + circle(0, 0, 3.4, INK, false, 0);
  var o_ = G(x, y, s, g, a);
  if (ringing) for (i = 0; i < 3; i++) o_ += op(0.4 + 0.6 * Math.abs(Math.sin(t * 12 + i)), P_("M" + f(x - (62 + i * 13) * s) + " " + f(y - 34 * s) + " q" + f(-12 * s) + " " + f(26 * s) + " 0 " + f(52 * s) + " M" + f(x + (62 + i * 13) * s) + " " + f(y - 34 * s) + " q" + f(12 * s) + " " + f(26 * s) + " 0 " + f(52 * s), ORANGE, 3.6));
  return o_;
}
