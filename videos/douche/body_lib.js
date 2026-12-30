// الست رقم ٢ من الأمام كاملة: الوش الناعم بتاع فيديو الفيلر، ودراعات بتتحرك، وكعب أو حافية
// o: l/r = [كوع, إيد] بإحداثيات الجسم · heel 0..1 · worry · sm · gx/gy
function armF(d, el_, ha) {
  var A0 = Math.atan2(ha[1] - el_[1], ha[0] - el_[0]), e = [ha[0] - 14 * Math.cos(A0), ha[1] - 14 * Math.sin(A0)], B = function (w, c, x) { return '<path d="' + p + '" fill="none" stroke="' + c + '" stroke-width=\'' + w + '\'' + (x || "") + "/>"; };
  var p = "M" + d * 226 + " 452 Q" + f(el_[0]) + " " + f(el_[1]) + " " + f(e[0]) + " " + f(e[1]), a = Math.atan2(ha[1] - el_[1], ha[0] - el_[0]) * 180 / Math.PI;
  var hand = '<g transform="translate(' + f(ha[0]) + ' ' + f(ha[1]) + ') rotate(' + f(a) + ') scale(1 ' + (d * (ha[1] < 700 ? -1 : 1)) + ')">'
    + fs("M-20 -27 C10 -34 40 -34 62 -36 C92 -38 118 -34 118 -24 C124 -22 126 -10 120 -6 C124 0 122 11 114 13 C116 22 108 30 96 29 C70 34 20 32 -20 27 Z", "url(#bSkin)", 2, "#8a5136") + fs("M8 -24 C22 -52 46 -66 60 -60 C68 -52 52 -40 44 -26 Z", "url(#bSkin)", 2, "#8a5136") + P_("M74 -20 H116 M74 -5 H118 M74 11 H112", "#b87b5d", 1.7) + '</g>';
  var nx = -Math.sin(A0) * 52, ny = Math.cos(A0) * 52, cap = '<circle cx="' + d * 226 + '" cy="452" r="';
  return G(ha[0], ha[1], 1.18, G(-ha[0], -ha[1], 1, hand)) + cap + '55" fill="#5e2f34"/>' + B(110, "#5e2f34") + cap + '50" fill="#cc7c83"/>' + B(100, "#cc7c83") + B(34, "#dc979c", ' opacity=".45"')
    + P_("M" + f(e[0] + nx) + " " + f(e[1] + ny) + " L" + f(e[0] - nx) + " " + f(e[1] - ny), "#5e2f34", 4) + P_("M" + f(e[0] + nx - 26 * Math.cos(A0)) + " " + f(e[1] + ny - 26 * Math.sin(A0)) + " L" + f(e[0] - nx - 26 * Math.cos(A0)) + " " + f(e[1] - ny - 26 * Math.sin(A0)), "#a85c64", 3);
}
function shoeF(d, h) {   // مقدمة القدم من قدام: كعب مدبب أو حافية
  var x = d * 118, s = "";
  if (h > 0.5) return fs("M" + (x - 52) + " 2560 L" + (x + 52) + " 2560 C" + (x + 60) + " 2620 " + (x + 34) + " 2690 " + (x + 12 * d) + " 2728 C" + (x + 4 * d) + " 2738 " + (x - 6) + " 2736 " + (x - 8) + " 2726 C" + (x - 34) + " 2690 " + (x - 60) + " 2620 " + (x - 52) + " 2560 Z", "#1c1819", 2.4) + fs("M" + (x - 42) + " 2556 H" + (x + 42) + " Q" + (x + 30) + " 2606 " + x + " 2622 Q" + (x - 30) + " 2606 " + (x - 42) + " 2556 Z", "url(#bSkin)", 2, "#8a5136") + P_("M" + (x + 22) + " 2636 Q" + (x + 18) + " 2670 " + (x + 8) + " 2696", "#fff", 5, ' opacity=".55"');
  s += fs("M" + (x - 48) + " 2550 C" + (x - 62) + " 2600 " + (x - 66) + " 2640 " + (x - 60) + " 2664 L" + (x + 60) + " 2664 C" + (x + 66) + " 2640 " + (x + 62) + " 2600 " + (x + 48) + " 2550 Z", "url(#bSkin)", 2, "#8a5136");
  for (var i = 4; i >= 0; i--) { var w = i ? 12.5 : 19, q = x - d * (44 - (i ? 31 + (i - 1) * 23 : 0)), y = 2670 - i * 5; s += '<ellipse cx="' + q + '" cy="' + y + '" rx="' + w + '" ry="' + (w * 1.25) + '" fill="url(#bSkin)" stroke="#8a5136" stroke-width="2"/><ellipse cx="' + q + '" cy="' + (y + w * 0.45) + '" rx="' + w * 0.6 + '" ry="' + w * 0.6 + '" fill="#c8303c"/>'; }
  return s;
}
function bodyF(t, o) {
  var s = "", b = 6 * Math.sin(t * 1.6), L = o.l || [[-318, 760], [-296, 1090 + b]], Rr = o.r || [[318, 760], [296, 1090 + b]];
  s += shoeF(-1, o.heel || 0) + shoeF(1, o.heel || 0);
  s += fs("M-226 860 C-256 1040 -262 1240 -250 1420 L-226 2570 H-26 L-8 1300 H8 L26 2570 H226 L250 1420 C262 1240 256 1040 226 860 Z", "url(#bTr)", 2.4, "#6b5836") + P_("M0 900 V1290 M-140 1300 L-128 2540 M140 1300 L128 2540 M-216 960 q40 60 10 130 M216 960 q-40 60 -10 130", "#a18a60", 2.2);
  var up = function (a) { return a[1][1] < 700; };
  var low = (up(L) ? "" : armF(-1, L[0], L[1])) + (up(Rr) ? "" : armF(1, Rr[0], Rr[1])), hi = (up(L) ? armF(-1, L[0], L[1]) : "") + (up(Rr) ? armF(1, Rr[0], Rr[1]) : "");
  var h = bustB(t, o);
  if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 ');
  return s + low + h + hi;
}
function GB(x, y, s, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s.toFixed(4) + ')">' + inner + '</g>'; }   // G بيقرّب المقاس لرقم عشري واحد

// رجل بمفاصل: hp حوض، kn ركبة، an كاحل، rot لفة القدم، tw 0..1 التواء (الكاحل يبان ويحمر)
function legF(d, hp, kn, an, rot, tw) {
  var a = Math.atan2(an[1] - kn[1], an[0] - kn[0]), c = Math.cos(a), n = Math.sin(a), cut = 6 + 120 * tw, hem = [an[0] - c * cut, an[1] - n * cut];
  var m1 = [lerp(hp[0], kn[0], 0.78), lerp(hp[1], kn[1], 0.78)], m2 = [lerp(kn[0], hem[0], 0.26), lerp(kn[1], hem[1], 0.26)];
  var p = "M" + f(hp[0]) + " " + f(hp[1]) + " L" + f(m1[0]) + " " + f(m1[1]) + " Q" + f(kn[0]) + " " + f(kn[1]) + " " + f(m2[0]) + " " + f(m2[1]) + " L" + f(hem[0]) + " " + f(hem[1]);
  var B = function (w, col, x) { return '<path d="' + p + '" fill="none" stroke="' + col + '" stroke-width=\'' + w + '\'' + (x || "") + '/>'; }, s = "";
  s += '<g transform="translate(' + f(an[0] - 118 * d) + ' ' + f(an[1] - 2560) + ') rotate(' + f(rot) + ' ' + 118 * d + ' 2560)">' + shoeF(d, 1) + '</g>';
  if (tw > 0.02) { var sk = "M" + f(hem[0] - c * 20) + " " + f(hem[1] - n * 20) + " L" + f(an[0] + c * 26) + " " + f(an[1] + n * 26); s += '<path d="' + sk + '" stroke="#8a5136" stroke-width=\'98\' fill="none" stroke-linecap="round"/><path d="' + sk + '" stroke="#f1c19f" stroke-width=\'88\' fill="none" stroke-linecap="round"/>' + op(tw, hot(an[0] - c * 20, an[1] - n * 20, 88, 88, 1)); }
  s += '<circle cx="' + f(hp[0]) + '" cy="' + f(hp[1]) + '" r="106" fill="#6b5836"/>' + B(212, "#6b5836") + '<circle cx="' + f(hp[0]) + '" cy="' + f(hp[1]) + '" r="101" fill="#cdb78e"/>' + B(202, "#cdb78e") + B(70, "#dcc8a2", ' opacity=".6"') + B(5, "#a18a60");
  return s + P_("M" + f(hem[0] - n * 104) + " " + f(hem[1] + c * 104) + " L" + f(hem[0] + n * 104) + " " + f(hem[1] - c * 104), "#6b5836", 2.6);
}
// الست بمفاصل: الحوض في (x,y)، o.rot ميل الجسم، o.L/o.R = [ركبة، كاحل، لفة القدم، التواء]
function bodyJ(x, y, s, t, o, k) {
  var top = '<g transform="rotate(' + f(o.rot || 0) + ' 0 1010)">', hips = fp("M-228 858 C-240 940 -228 1040 -207 1110 L207 1110 C228 1040 240 940 228 858 Z", "#cdb78e") + P_("M-228 858 C-240 940 -228 1000 -213 1060 M228 858 C240 940 228 1000 213 1060", "#6b5836", 2.4) + P_("M0 900 V1090", "#a18a60", 2);
  var Lg = legF(-1, [-108, 1050], o.L[0], o.L[1], o.L[2], o.L[3]), Rg = legF(1, [108, 1050], o.R[0], o.R[1], o.R[2], o.R[3]);
  var up = function (a) { return a[1][1] < 700; }, aL = armF(-1, o.l[0], o.l[1]), aR = armF(1, o.r[0], o.r[1]), h = bustB(t, o);
  if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 ');
  var body = top + (up(o.r) ? "" : aR) + (o.sit || up(o.l) ? "" : aL) + '</g>' + (o.sit ? "" : Lg + Rg) + top + hips + h + (up(o.r) ? aR : "") + (up(o.l) ? aL : "") + '</g>' + (o.sit ? Rg + Lg + top + (up(o.l) ? "" : aL) + '</g>' : "");
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s.toFixed(4) + ') translate(0 -1010)">' + lwk(body, k) + '</g>';
}
