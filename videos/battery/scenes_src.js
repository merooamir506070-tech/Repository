// ابنك بلع بطارية: مشهد لكل سطر. العالم 640×1045، ونص الكاميرا (320, 522)
function f2(n) { return n.toFixed(2); }
// 0: الطفل بيحبي جنب الكنبة، الدنيا بتضلم، والبطارية بتلمع قدامه وهو بيمد إيده
shot(0, camMove([330, 560, 1.0], [345, 600, 1.16]), function (u, d, t) {
  var k = ease(u / 1.3), r = nk(u, 0, "معدن", .9), re = ease(r), BX = 480, BY = 870, cr = Math.sin(t * 5) * (1 - k), s = paper();
  // الحيطة والشباك
  s += R(-300, -300, 1240, 900, "#dcc9a2", 0) + '<rect x="-300" y="-300" width="1240" height="900" fill="url(#hatch)" opacity=".25"/>';
  s += R(34, 60, 190, 270, "#f7e3a6", 4) + line(129, 60, 129, 330, INK, 4) + line(34, 190, 224, 190, INK, 4) + shape("M14 44 H66 C70 160 56 250 22 350 H6 Z", "#c9785a", true, 3) + shape("M244 44 H192 C188 160 202 250 236 350 H252 Z", "#c9785a", true, 3) + line(-4, 44, 262, 44, INK, 7);
  s += R(-300, 575, 1240, 22, "#c2a878", 2.6);
  // الأرضية والسجادة
  s += R(-300, 597, 1240, 700, "#b98a5a", 3); [660, 745, 850, 980].forEach(function (y, i) { s += line(-300, y, 940, y, "#8d6540", 2.4) + line(60 + i * 170, y, 40 + i * 180, y + 90, "#8d6540", 2.4); });
  s += shape("M-60 720 L640 700 L800 1010 L-200 1040 Z", "#b9c4b0", true, 3) + '<path d="M-38 742 L624 722 L752 988 L-160 1016 Z" fill="none" stroke="#c4532c" stroke-width="6" stroke-dasharray="26 16"/>';
  // الكنبة
  s += shape("M330 640 L760 700 L760 790 L330 690 Z", "#2c2521", false, 2) + R(362, 640, 26, 74, "#7b5232", 3) + R(586, 690, 30, 88, "#7b5232", 3);
  s += shape("M318 330 C318 296 350 286 384 286 L760 236 V520 L320 520 Z", SOFC, true, 3.4) + shape("M300 452 C300 420 330 412 360 414 L760 420 V560 L300 536 Z", "#86a8a2", true, 3.4) + shape("M300 532 L760 556 V716 L300 654 Z", SOFD, true, 3.4) + line(520, 422, 520, 546, INK, 3) + shape("M560 420 L604 300 L716 330 L690 424 Z", "#e2b23c", true, 3);
  // نور الشباك على الأرض
  s += op(.55 * (1 - k), '<path d="M40 760 L330 740 L450 940 L90 980 Z" fill="#ffe9a0"/>');
  // جسم الطفل
  var b = cr * 6, SF = [214, 676 + b], SN = [96, 690 + b];
  s += shape("M-120 610 C-90 560 -20 548 60 556 C160 560 250 596 262 668 C262 740 210 770 130 768 C40 786 -60 800 -130 790 Z", ROMP, true, 3.2) + shape("M-140 700 C-60 680 20 720 26 800 C20 850 -40 862 -150 850 Z", ROMPD, true, 3);
  s += sleeve(SF, [252 + cr * 8, 822], 78, 50, ROMPD) + babyPalm(264 + cr * 8, 842, .85, 14, "#e6b392");
  // الإيد القريبة: ساندة، وبعدين بتتمد للبطارية
  var fl = Math.sin(t * 9) * 3 * re, HW = [lerp(120 - cr * 8, 336, re), lerp(866, 838 + fl, re)];
  // البطارية ورا الإيد
  s += batt(BX, BY, 1.05, t, k);
  s += sleeve(SN, HW, 94, 56, ROMP);
  s += babyPalm(HW[0] + lerp(12, 24, re), HW[1] + lerp(20, 4, re), 1.1, lerp(24, 6, re));
  s += shape("M136 540 H250 L240 622 H128 Z", "#e0a88c", false, 3);
  s += shape("M110 604 C140 640 210 646 246 610 L238 584 H116 Z", BONE, false, 3);
  var bl = (u > .75 && u < .9) ? 1 : 0;
  // الضلمة، ومركزها نور البطارية
  s += '<defs><radialGradient id="nt" gradientUnits="userSpaceOnUse" cx="' + BX + '" cy="' + (BY - 40) + '" r="760"><stop offset="0" stop-color="#ffffff"/><stop offset=".2" stop-color="#d3ecff"/><stop offset=".5" stop-color="#7d9cc6"/><stop offset="1" stop-color="#30446c"/></radialGradient></defs><rect x="-600" y="-600" width="1840" height="2400" fill="url(#nt)" opacity="' + f(k * .96) + '" style="mix-blend-mode:multiply"/>';
  s += '<g style="filter:brightness(' + f2(1 - .2 * k) + ') saturate(' + f2(1 - .15 * k) + ')">' + babyBig(206 + 12 * re, 440 + b + 14 * re, 1.12, t, { look: [5, 7], blink: bl, open: ease(r * 1.4), lift: 8 * re, rot: 7 + 4 * re + Math.sin(t * 1.7) * 1.2 }) + "</g>";
  s += op(k * .5, glowC(BX, BY - 30, 210, "gB", 1));
  return s + qMark(520, 190, nk(u, 0, "تعملي"), t, 1.2);
});
