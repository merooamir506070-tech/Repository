// ابنك بلع بطارية: مشهد لكل سطر. العالم 640×1045، ونص الكاميرا (320, 522)
function f2(n) { return n.toFixed(2); }
// 0: الطفل قاعد جنب الكنبة، الدنيا بتضلم، والبطارية بتلمع قدامه وهو بيمد إيده
shot(0, camMove([330, 560, 1.0], [345, 600, 1.16]), function (u, d, t) {
  var k = ease(u / 1.3), r = nk(u, 0, "معدن", .9), re = ease(r), BX = 480, BY = 870, s = paper();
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
  // الطفل قاعد على السجادة، وإيده بتتمد للبطارية
  var br = Math.sin(t * 2.2) * 2, ln = 14 * re, SF = [232 + ln, 650 + br], SN = [104 + ln, 656 + br], fl = Math.sin(t * 9) * 3 * re;
  s += '<ellipse cx="190" cy="900" rx="230" ry="36" fill="' + INK + '" opacity=".22"/>';
  s += babyLeg([210, 836], [292, 812], [352, 838], ROMPD, 16, t);
  s += batt(BX, BY, 1.05, t, k);
  s += shape("M" + f(84 + ln) + " 612 C40 680 24 800 46 868 C90 904 230 906 276 862 C300 800 290 680 " + f(252 + ln) + " 612 C210 590 130 590 " + f(84 + ln) + " 612 Z", ROMP, true, 3.2);
  [680, 740, 800].forEach(function (y, i) { s += circle(196 + ln * (1 - i * .4), y, 7, BONE, false, 2.4); });
  s += babyLeg([112, 862], [196, 874], [270, 912], ROMP, 24, t);
  // الإيد الساندة، والإيد اللي بتتمد
  s += babyPalm(58, 868, .95, 84) + sleeve(SN, [58, 832], 74, 52, ROMP);
  var HW = [lerp(326, 388, re), lerp(706, 806 + fl, re)];
  s += babyPalm(HW[0] + 14, HW[1] + 12, 1, lerp(4, 34, re)) + sleeve(SF, HW, 74, 50, ROMP);
  // الضلمة، ومركزها نور البطارية
  s += '<defs><radialGradient id="nt" gradientUnits="userSpaceOnUse" cx="' + BX + '" cy="' + (BY - 40) + '" r="760"><stop offset="0" stop-color="#ffffff"/><stop offset=".2" stop-color="#d3ecff"/><stop offset=".5" stop-color="#7d9cc6"/><stop offset="1" stop-color="#30446c"/></radialGradient></defs><rect x="-600" y="-600" width="1840" height="2400" fill="url(#nt)" opacity="' + f(k * .96) + '" style="mix-blend-mode:multiply"/>';
  s += '<g style="filter:brightness(' + f2(1 - .2 * k) + ') saturate(' + f2(1 - .15 * k) + ')">' + babyBig(196 + ln * 1.6, 490 + br + 8 * re, 1.12, t, { look: [5, 7], blink: (u > .75 && u < .9) ? 1 : 0, open: ease(r * 1.4), lift: 8 * re, rot: 3 + 4 * re + Math.sin(t * 1.7) * 1.2 }) + "</g>";
  s += op(k * .5, glowC(BX, BY - 30, 210, "gB", 1));
  return s + qMark(520, 190, nk(u, 0, "تعملي"), t, 1.2);
});
