// reused kit (from videos/snake)
var SKINB = "#f2c7a6", HAIRC = "#2f2a26", PANTS = "#3d4a5c", BLOOD2 = "#c23b35", VEN = "#7b3f8f";
function mixC(a, b, k) { k = clamp(k); var pa = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); });
  return "#" + pa.map(function (v, i) { var c = Math.round(lerp(v, pb[i], k)).toString(16); return c.length < 2 ? "0" + c : c; }).join(""); }
function stopwatch(x, y, s, t, k, txtv) {
  k = pop(k); if (k <= 0) return ""; var a = t * 360 / 3;
  var g = R(-14, -96, 28, 22, "#9aa3ab", 2, 4) + circle(0, 0, 80, "#fbfaf2", false, 4) + circle(0, 0, 66, "none", false, 1.4);
  for (var i = 0; i < 12; i++) { var aa = i / 12 * 6.283; g += line(Math.cos(aa) * 56, Math.sin(aa) * 56, Math.cos(aa) * 64, Math.sin(aa) * 64, INK, 2.4); }
  g += '<path d="M0 0 L' + f(Math.sin(a * Math.PI / 180) * 54) + ' ' + f(-Math.cos(a * Math.PI / 180) * 54) + '" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/>' + circle(0, 0, 6, INK, false, 0);
  g += T(txtv || "60s", 0, 40, 28, ORANGE, 900);
  return G(x, y, k * s, g);
}
function ptr(px, py, lx, ly, text, col, k, sz) {
  k = clamp(k); if (k <= 0) return ""; var e = clamp(k * 1.8), ex = lerp(px, lx, e), ey = lerp(py, ly, e);
  return circle(px, py, 5, col || INK, false, 1.4) + line(px, py, ex, ey, INK, 2.2) + (k > 0.45 ? tag(text, lx, ly, (k - 0.45) / 0.4, col || INK, sz || 24) : "");
}
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("?", 0, 32, 90, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function iconCard(x, y, k, inner, crossed, r) { k = pop(k); if (k <= 0) return ""; r = r || 90; var g = circle(0, 0, r, "#fbfaf2", false, 3.4) + inner; if (crossed) g += crossMark(0, 0, r / 45, crossed); return G(x, y, k, g); }
function phone(x, y, s, inner, rot) { return G(x, y, s, R(-70, -130, 140, 260, "#2b2a2a", 3, 20) + R(-60, -112, 120, 222, "#fbfaf2", 2, 8) + (inner || "") + R(-16, 116, 32, 6, "#666", 0, 3), rot || 0); }
function impactS(x, y, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283, r0 = 16 + 26 * k, r1 = r0 + 26; s += line(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, ORANGE, 4); } return op(1 - k * 0.6, s); }
