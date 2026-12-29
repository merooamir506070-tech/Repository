// التنميل: مشهد لكل سطر. العالم 640×1045
// 0: أوضة بالليل، راجل نايم على جنبه ودراعه محشور تحته. نقرّب على الدراع والعصب يبان مزنوق، وبعدين الإيد بتشكشك
shot(0, function (u, d) {
  var a = cue(0, "جوه") - 0.15, b = cue(0, "لما"), k1 = ease((u - a) / (b - a + 0.1)), k2 = ease((u - b - 0.1) / 0.9);
  return [lerp(lerp(320, 322, k1), 320, k2), lerp(lerp(540, 752, k1), 738, k2), lerp(lerp(1.0 + 0.04 * clamp(u / a), 1.75, k1), 1.3, k2)];
}, function (u, d, t) {
  var a = cue(0, "جوه") - 0.15, b = cue(0, "لما"), x = ease((u - a) / 0.6), y = 1 - ease((u - b - 0.1) / 0.8), e = ease((u - b - 0.1) / 0.8), s = nightN(t), P = AP(326, 1330);
  s += sleepBed(t, { numb: 1, xr: x * y, nerve: x * (0.25 + 0.75 * y), weak: x, tw: 1.4 });
  s += op(x * y, gl(P[0], P[1] - 6, 74 + 8 * Math.sin(t * 7), "gRd", 1) + arrow(P[0] - 62, 560, P[0] - 62, 640 + 6 * Math.sin(t * 6), "#d8392e", 9) + arrow(P[0] + 62, 560, P[0] + 62, 640 + 6 * Math.sin(t * 6), "#d8392e", 9));
  s += G(AX, AY, AS, pricks(t, lerp(0.75, 1, e), lerp(1.5, 1.35, e)), 180) + zzz(70, 440, t, 1, "#f8f2e4");
  return s;
});
