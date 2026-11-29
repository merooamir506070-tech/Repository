// ── المشاهد والكاميرا (سكتش بشاشة كاملة: العالم 640×1138، النص عند 320,569) ──
// shot(line, cam, draw) لكل سطر من 0 لآخر سطر. الكلام فوق بياخد لحد y≈230، فخلي المهم من y=260 لتحت.
var SH = [];
function shot(line, cam, draw) { SH.push({ line: line, a: L(line), cam: cam, draw: draw }); SH.sort(function (p, q) { return p.a - q.a; }); }
function at(t) { var i = 0; while (i < SH.length - 1 && SH[i + 1].a <= t) i++; return i; }
function camPush(x, y, z0, z1) { return function (u, d) { return [x, y, lerp(z0 || 1, z1 || 1.1, clamp(u / d))]; }; }
function camPan(x0, x1, y, z) { return function (u, d) { var k = ease(u / d); return [lerp(x0, x1, k), y == null ? 640 : y, z || 1.05]; }; }
function camMove(a, b) { return function (u, d) { var k = ease(u / d); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; }; }
window.__panel = function (svg, t) {
  CLIPN = 0;
  if (!SH.length) { svg.innerHTML = paper(); return 0; }
  var i = at(t), sh = SH[i], next = i + 1 < SH.length ? SH[i + 1].a : L(LN.length), u = Math.max(0, t - sh.a), d = Math.max(0.5, next - sh.a);
  var c = sh.cam(u, d), cx = c[0] + 8 * Math.sin(t * 1.1), cy = c[1] + 7 * Math.cos(t * 1.1), z = c[2] * (1 + 0.015 * Math.sin(t * 0.9));
  svg.innerHTML = '<g transform="translate(320 569) scale(' + z.toFixed(4) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')">' + sh.draw(u, d, t) + '</g><rect width="640" height="1138" filter="url(#paperN)"/>';
  return i;
};
