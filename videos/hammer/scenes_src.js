
// ══════════════════════════════════════════════════════════════════
// Hammer on the finger / subungual hematoma — one scene per line (0..23), sketch style, English.
// World 640×1045, camera [x, y, zoom], centre (320, 522).
// Shared drawing: side section of the fingertip fingerSec() for lines 2–8, 10–15, 17–20 (and solid, small, in line 0).
// ══════════════════════════════════════════════════════════════════
var SKINB = "#f2c7a6", HAIRC = "#2f2a26", PANTS = "#3d4a5c";
var SKN = "#efc3a2", SKND = "#d9a184", FAT = "#f3dc9e", NAILC = "#f3e6dc", BEDC = "#eea0a0", BONEC = "#f4efe0", CART = "#cfe3e8",
    VES = "#c43c3c", NERV = "#e2b52a", WOODC = "#c99a62", WOODD = "#a87a45", STEELC = "#9aa3ab", STEELD = "#6f7880", HANDLE = "#b07a45",
    ICE = "#cfe8f3", PURP = "#6e3d72", BLK = "#2c1b24";
function mixC(a, b, k) { k = clamp(k); var pa = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); });
  return "#" + pa.map(function (v, i) { var c = Math.round(lerp(v, pb[i], k)).toString(16); return c.length < 2 ? "0" + c : c; }).join(""); }
// bruise colour: c 0 = red, 1 = purple, 2 = almost black
function bruiseC(c) { return c <= 1 ? mixC(BLOOD, PURP, c) : mixC(PURP, BLK, c - 1); }
function pulseK(t, bpm) { var ph = (t * (bpm || 72) / 60) % 1; return ph < 0.15 ? Math.sin(ph / 0.15 * Math.PI) : 0; }

// ── hammer: handle end at the pivot, handle to the left, head vertical with the face at the bottom. a = rotation (deg, + = raised)
function hammerArm(px, py, a, s) {
  var g = '<rect x="-400" y="-16" width="410" height="32" rx="14" fill="' + HANDLE + '" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M-380 -8 C-300 -12 -200 -6 -20 -9" stroke="' + WOODD + '" stroke-width="1.6" fill="none" opacity=".6"/>' +
    '<rect x="-80" y="-18" width="90" height="36" rx="12" fill="#3b3f46" stroke="' + INK + '" stroke-width="2.2"/>' +
    shape("M-440 -40 C-446 -80 -440 -120 -420 -150 C-404 -170 -384 -176 -360 -178 L-358 -164 C-380 -160 -396 -146 -404 -126 C-412 -104 -410 -70 -404 -40 Z", STEELD, false, 2.2) +
    shape("M-436 -44 L-380 -44 L-382 18 L-434 18 Z", STEELC, true, 2.6) +
    shape("M-446 16 L-370 16 L-364 30 L-364 64 L-452 64 L-452 30 Z", STEELC, true, 2.6) +
    R(-454, 56, 92, 12, STEELD, 2.2, 3) +
    '<path d="M-428 -36 V12 M-442 24 V56" stroke="#fff" stroke-width="5" opacity=".4" stroke-linecap="round"/>';
  return '<g transform="translate(' + f(px) + ' ' + f(py) + ') rotate(' + f(a) + ') scale(' + f(s || 1) + ')">' + g + '</g>';
}
// pivot so that the hammer face (local (-408, 66)) lands on (tx, ty) at a = 0
function hammerAt(tx, ty, a, s) { s = s || 1; return hammerArm(tx + 408 * s, ty - 68 * s, a, s); }
function stars(x, y, t, k, n) { if (k <= 0) return ""; var s = ""; n = n || 6; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 1.5, r = 70 + 30 * k; s += op(k, star(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.6, 16, i % 2 ? "#f2c14e" : "#fff4c2", t * 90)); } return s; }
function impact(x, y, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 10; i++) { var a = i / 10 * 6.283, r0 = 30 + 40 * k, r1 = r0 + 40; s += line(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, ORANGE, 4); } return op(1 - k * 0.6, s); }
function painZap(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var a = -2.4 + i * 0.8, j = 6 * Math.sin(t * 30 + i); s += '<path d="M' + f(x + Math.cos(a) * 40) + ' ' + f(y + Math.sin(a) * 40) + ' l' + f(Math.cos(a) * 22 + j) + ' ' + f(Math.sin(a) * 22) + ' l-10 6 l' + f(Math.cos(a) * 24) + ' ' + f(Math.sin(a) * 24) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; } return op(k, s); }

// ══ the fingertip, side section (fingertip to the right) ══
// o: {solid (skin covers the inside), hi: 'nail'|'bed'|'ves'|'bone'|'nerve', flow (blood moving), crush (0..1), tear (0..1), blood (0..1 hematoma size),
//     col (0 red..2 black), hx (hematoma centre x), press (pressure arrows), beat (0..1 pulse), clot, o2, hole (0..1 needle), ext (nail grown past the tip),
//     fall (0..1 old nail lifting off), newN (0..1 new nail length), push (blood pushing up, blocked)}
var NAILP = "M262 418 C360 404 480 404 560 418 C590 424 606 440 612 458 C606 463 599 462 595 456 C586 443 566 435 540 432 C470 425 360 425 262 434 Z";
var BEDP = "M296 432 C380 425 470 425 540 432 C566 435 584 443 595 456 C582 467 562 463 540 459 C470 452 380 452 296 461 Z";
var SKINP = "M-140 444 C40 440 190 436 236 430 C252 426 262 420 280 418 L296 432 L540 432 C566 435 584 443 595 456 C612 472 624 502 620 540 C614 602 572 642 500 650 C380 662 120 662 -140 658 Z";
var BONEP = "M64 474 C120 466 200 472 300 480 C380 485 450 488 490 484 C522 480 542 488 548 502 C554 522 542 542 520 550 C480 558 430 550 380 552 C300 554 200 558 120 562 C88 564 68 556 62 540 C54 520 54 494 64 474 Z";
var MIDP = "M-140 470 C-80 466 -10 468 26 472 C44 476 52 492 52 516 C52 542 44 558 26 562 C-10 566 -80 568 -140 566 Z";
var FOLDP = "M224 436 C242 422 262 410 294 411 C300 413 300 421 292 424 C272 426 254 432 242 444 Z";
function lensP(cx, w, h, y0) { y0 = y0 || 433; return "M" + f(cx - w) + " " + f(y0) + " C" + f(cx - w * 0.5) + " " + f(y0 - 3) + " " + f(cx + w * 0.5) + " " + f(y0 - 3) + " " + f(cx + w) + " " + f(y0) + " C" + f(cx + w * 0.55) + " " + f(y0 + h) + " " + f(cx - w * 0.55) + " " + f(y0 + h) + " " + f(cx - w) + " " + f(y0) + " Z"; }
function hiStroke(d, t) { return '<path d="' + d + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(5 + 2 * Math.sin(t * 6)) + '" stroke-linejoin="round" opacity=".9"/>'; }
function nailPlate(o, t, ext) {
  var g = shape(NAILP, o.solid ? "#f2cfc6" : NAILC, false, 2.4) + '<path d="M300 412 C380 404 480 404 550 414" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/>';
  // keratin layers (thin lines)
  g += '<path d="M280 424 C380 415 480 415 556 424 M300 429 C380 421 480 421 548 428" stroke="' + INK + '" stroke-width=".8" fill="none" opacity=".25"/>';
  if (ext > 0) g += shape("M596 447 C602 450 607 455 612 458 L" + f(612 + ext) + " 458 C" + f(616 + ext) + " 460 " + f(616 + ext) + " 465 " + f(612 + ext) + " 466 L598 464 C596 458 595 452 596 447 Z", o.solid ? "#f2cfc6" : NAILC, false, 2.2);
  return g;
}
function fingerSec(t, o) {
  o = o || {}; var s = "", hi = o.hi || "", cr = o.crush || 0, dy = 9 * cr, bl = o.blood || 0, hx = o.hx == null ? 440 : o.hx;
  // skin + fat pad
  s += shape(SKINP, o.solid ? SKN : "#f6d9b8", false, 2.6);
  if (!o.solid) {
    s += '<path d="' + SKINP + '" fill="url(#hatch)" opacity=".5"/>';
    s += '<path d="M-140 640 C120 646 380 646 500 636 C560 628 600 596 606 540" stroke="' + SKND + '" stroke-width="10" fill="none" opacity=".35"/>';
    for (var i = 0; i < 22; i++) { var fx = -100 + hash(i) * 640, fy = 580 + hash(i + 9) * 50; if (fx < 560) s += circle(fx, fy, 7 + hash(i + 4) * 4, FAT, false, 1); }
    // bones
    s += shape(MIDP, BONEC, true, 2.4) + shape(BONEP, BONEC, true, 2.6);
    s += '<path d="M52 486 C58 500 58 530 52 548" stroke="' + CART + '" stroke-width="9" fill="none"/>' + '<path d="M64 484 C58 500 58 530 64 546" stroke="' + CART + '" stroke-width="7" fill="none"/>';
    s += '<path d="M120 500 C240 502 380 508 500 506" stroke="' + INK + '" stroke-width="1" fill="none" opacity=".3" stroke-dasharray="6 6"/>';
    if (hi === "bone") s += hiStroke(BONEP, t);
    // nerves (yellow) from the left, branching into the nail bed and the pad
    var nG = hi === "nerve" ? 0.6 + 0.4 * Math.sin(t * 8) : 0, nw = 4 + nG * 3;
    var nd = "M-140 600 C40 598 300 600 440 590 C520 584 570 560 590 520 M-140 462 C60 460 200 462 296 466 C360 470 430 468 520 466";
    s += '<path d="' + nd + '" stroke="' + INK + '" stroke-width="' + f(nw + 3) + '" fill="none"/><path d="' + nd + '" stroke="' + (nG ? "#ffe066" : NERV) + '" stroke-width="' + f(nw) + '" fill="none"/>';
    for (var b = 0; b < 6; b++) { var bx = 330 + b * 46; s += '<path d="M' + f(bx) + ' 468 l6 -10 m-6 10 l-6 -9" stroke="' + (nG ? "#ffe066" : NERV) + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>'; }
    if (nG) s += '<path d="' + nd + '" stroke="#fff3a0" stroke-width="14" fill="none" opacity="' + f(nG * 0.35) + '"/>';
    // arteries into the tip
    var vd = "M-140 454 C60 452 200 452 296 452 M-140 618 C80 616 320 618 460 606 C540 598 586 570 600 530";
    s += '<path d="' + vd + '" stroke="' + INK + '" stroke-width="7" fill="none"/><path d="' + vd + '" stroke="' + VES + '" stroke-width="4" fill="none"/>';
  }
  // ── the part that moves under the hammer: bed, vessels, nail
  var top = "";
  if (!o.solid) {
    top += shape(BEDP, BEDC, false, 2);
    if (hi === "bed") top += hiStroke(BEDP, t);
    // capillary loops in the bed
    var tr = o.tear || 0, vg = hi === "ves" ? 0.5 + 0.5 * Math.sin(t * 6) : 0;
    for (var c = 0; c < 9; c++) {
      var cx = 312 + c * 32, broken = tr > 0 && c % 2 === 1;
      var d = "M" + f(cx) + " 454 C" + f(cx) + " 436 " + f(cx + 14) + " 436 " + f(cx + 14) + " 454";
      if (broken) { var gap = 6 * tr; d = "M" + f(cx) + " 454 C" + f(cx) + " " + f(444 + gap) + " " + f(cx + 2) + " " + f(440 + gap) + " " + f(cx + 4) + " " + f(440 + gap) + " M" + f(cx + 10) + " " + f(440 + gap) + " C" + f(cx + 12) + " " + f(440 + gap) + " " + f(cx + 14) + " " + f(444 + gap) + " " + f(cx + 14) + " 454"; }
      top += '<path d="' + d + '" stroke="' + VES + '" stroke-width="' + f(2.8 + vg * 2) + '" fill="none" stroke-linecap="round"/>';
      if (broken) for (var k = 0; k < 3; k++) { var p = (t * 0.9 + k / 3 + c * 0.13) % 1; top += op(tr * (1 - p), circle(cx + 7 + Math.sin(k * 2 + c) * 8 * p, 440 - 4 * p + 10 * p * p, 3.6, VES, false, 0.8)); }
    }
    top += '<path d="M300 452 C400 446 500 448 590 458" stroke="' + VES + '" stroke-width="' + f(3 + vg * 2) + '" fill="none"/>';
    if (vg) top += '<path d="M300 446 C400 440 500 442 590 452" stroke="#ff9a8a" stroke-width="18" fill="none" opacity="' + f(vg * 0.3) + '"/>';
    if (o.flow) top += flow([[300, 452], [400, 447], [500, 449], [590, 458]], t, 8, "#ffd0c8", 0.35, 3, 1);
    // hematoma
    if (bl > 0) {
      var w = 18 + 92 * bl, h = 8 + 20 * bl, col = bruiseC(o.col || 0), bt = o.beat ? 1 + 0.08 * o.beat : 1;
      var ld = lensP(hx, w * bt, h * bt);
      top += '<path d="' + ld + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>';
      if (o.clot) for (var q = 0; q < 14; q++) top += op(o.clot, circle(hx - w * 0.7 + hash(q) * w * 1.4, 437 + hash(q + 5) * h * 0.55, 2.4, mixC(col, "#000000", 0.4), false, 0));
      top += '<path d="' + ld + '" fill="url(#hatch)" opacity=".5"/>';
      if (o.o2) for (var m = 0; m < 6; m++) { var pp = (t * 0.5 + m / 6) % 1; top += op(o.o2 * (1 - pp), '<g transform="translate(' + f(hx - 60 + m * 24) + ' ' + f(430 - 210 * pp) + ')">' + circle(0, 0, 13, "#cfe6f2", false, 1.6) + T("O₂", 0, 6, 15, BLUE, 800) + '</g>'); }
    }
  }
  // nail plate (or the old one lifting off)
  var ext = o.ext || 0, np = nailPlate(o, t, ext);
  if (o.fall) { var fa = ease(o.fall); top += op(1 - fa * 0.85, '<g transform="translate(' + f(fa * 120) + ' ' + f(-fa * 150) + ') rotate(' + f(-fa * 14) + ' 440 420)">' + np + '</g>'); }
  else if (o.newN != null) top += clipD("M0 300 H" + f(262 + o.newN * 360) + " V500 H0 Z", np);
  else top += np;
  if (o.newN != null && o.fall) top += clipD("M0 300 H" + f(262 + o.newN * 360) + " V500 H0 Z", shape(NAILP, "#f7ece4", false, 2.2));
  if (o.solid && o.spot) top += op(0.9, '<path d="' + lensP(440, 90 * o.spot, 24, 414) + '" fill="' + BLK + '"/>');
  if (hi === "nail") top += hiStroke(NAILP, t);
  // the spot seen through the nail when it moves out with the growth
  if (o.hole) {
    var hk = clamp(o.hole);
    top += circle(hx, 408, 6 * hk, BLK, false, 1.2);
  }
  s += dy ? '<g transform="translate(0 ' + f(dy) + ')">' + top + '</g>' : top;
  // fold of skin over the nail root, and the cuticle
  s += shape(FOLDP, o.solid ? SKN : "#f6d9b8", false, 2.2) + (o.solid ? "" : '<path d="' + FOLDP + '" fill="url(#hatch)" opacity=".5"/>');
  if (o.solid) s += '<path d="M120 444 C130 470 130 520 122 560 M150 446 C160 470 160 520 152 556" stroke="' + SKND + '" stroke-width="2.4" fill="none"/>';
  // pressure arrows on the nerves
  if (o.press && bl > 0) { var pk = o.press * (0.6 + 0.4 * (o.beat || Math.abs(Math.sin(t * 4)))); for (var a2 = -2; a2 <= 2; a2++) s += op(pk, arrow(hx + a2 * 34, 452 + dy, hx + a2 * 34 * 1.15, 488 + dy, ORANGE, 3.4)); }
  if (o.push && bl > 0) { for (var a3 = -2; a3 <= 2; a3++) { var px = hx + a3 * 30; s += op(o.push, arrow(px, 452, px, 418, ORANGE, 3.2) + line(px - 12, 402, px + 12, 402, INK, 3)); } }
  return s;
}
function secBg(t, o) { return paper() + fingerSec(t, o); }

// ══ the finger from the top (dorsal), pointing up. o: {spot (0..1), col, streak (0..1), throb, cut}
function fingerTop(x, y, s, t, o) {
  o = o || {}; var th = o.throb ? 1 + 0.03 * o.throb : 1, g = "";
  g += shape("M-96 300 L-100 -170 C-100 -280 -60 -320 0 -320 C60 -320 100 -280 100 -170 L96 300 Z", SKN, false, 3);
  g += '<path d="M-60 60 q60 -14 120 0 M-50 80 q50 -10 100 0 M-56 230 q56 -12 112 0" stroke="' + SKND + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  g += shape("M-74 -120 L-76 -230 C-76 -282 -44 -300 0 -300 C44 -300 76 -282 76 -230 L74 -120 C40 -110 -40 -110 -74 -120 Z", "#f4c9bf", false, 2.6);
  g += '<path d="M-60 -126 C-40 -150 40 -150 60 -126" stroke="#fbeee8" stroke-width="10" fill="none" opacity=".9"/>' + '<path d="M-54 -260 C-30 -282 30 -282 54 -260" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>';
  if (o.spot) { var r = o.spot; g += '<g transform="scale(' + f(th) + ')">' + E(4, -210 + 20 * (1 - r), 62 * r, 56 * r, bruiseC(o.col == null ? 2 : o.col), 1.8) + '</g>'; }
  if (o.streak) g += op(o.streak, '<path d="M-10 -126 L-12 -294 L10 -296 L12 -126 Z" fill="#3a2418" opacity=".85"/>');
  g += '<path d="M-76 -230 C-76 -282 -44 -300 0 -300 C44 -300 76 -282 76 -230" stroke="' + INK + '" stroke-width="2.6" fill="none"/>';
  return G(x, y, s, g);
}

// ══ the workbench close-up for line 0: hand on a plank holding a nail, hammer swinging at (360,640)
function bench(t, u, hitAt) {
  var s = paper() + R(-600, 775, 1840, 120, WOODC, 2.6) + '<rect x="-600" y="775" width="1840" height="120" fill="url(#hatch)"/>';
  for (var i = 0; i < 6; i++) s += '<path d="M' + f(-40 + i * 130) + ' 800 q40 8 90 0 q30 -6 60 4" stroke="' + WOODD + '" stroke-width="2" fill="none"/>';
  s += R(-600, 895, 1840, 300, "#b9b2a4", 0) + '<rect x="-600" y="895" width="1840" height="300" fill="url(#hatch)"/>';
  // the nail standing in the wood
  s += R(472, 600, 12, 176, STEELC, 2) + R(452, 590, 52, 14, STEELD, 2.2, 3);
  // hand: palm + finger on the plank
  var hk = u > hitAt ? ease((u - hitAt) / 0.4) : 0, sh = u > hitAt && u < hitAt + 0.35 ? 6 * Math.sin(u * 80) : 0;
  var hand = G(118, 417, 0.55, fingerSec(t, { solid: 1, spot: hk })) + shape("M-120 610 C-40 590 40 600 80 640 C96 690 90 760 60 776 L-120 778 Z", SKN, false, 2.6) +
    shape("M30 620 C60 600 100 600 130 612 C140 626 130 640 110 644 C80 648 50 646 30 640 Z", SKN, false, 2.2) + R(-140, 640, 40, 140, "#4f7aa0", 2.4, 8);
  s += G(sh, 0, 1, hand);
  // spot appears on the nail after the hit
  return s;
}

// ══ skin block with a normal bruise (line 9)
function skinBlock(t, k) {
  var s = paper();
  s += shape("M-20 420 C200 404 440 404 660 420 L660 520 L-20 520 Z", SKN, false, 2.6);
  s += R(-20, 440, 680, 90, "#f3cfb0", 2, 0) + '<rect x="-20" y="440" width="680" height="90" fill="url(#hatch)" opacity=".5"/>';
  s += R(-20, 530, 680, 160, "#f0c19e", 2.2, 0) + R(-20, 690, 680, 160, FAT, 2.2, 0);
  for (var i = 0; i < 18; i++) s += circle(10 + i * 38, 740 + hash(i) * 70, 15, "#f6e4b0", false, 1.2);
  // the blood cloud spreads sideways in the soft layer
  var w = 40 + 260 * ease(k), col = mixC(BLOOD, "#5b5f9a", ease(k));
  s += '<ellipse cx="320" cy="580" rx="' + f(w) + '" ry="' + f(30 + 30 * ease(k)) + '" fill="' + col + '" opacity=".75" filter="url(#soft2)"/>';
  for (var j = 0; j < 4; j++) s += op(ease(k), arrow(320 + (j < 2 ? -1 : 1) * 40, 580 + (j % 2 ? 18 : -18), 320 + (j < 2 ? -1 : 1) * (w + 20), 580 + (j % 2 ? 30 : -30), BLUE, 3));
  // blue patch on the surface
  s += op(ease(k), '<ellipse cx="320" cy="424" rx="' + f(w * 0.8) + '" ry="10" fill="#5b5f9a" opacity=".6" filter="url(#soft2)"/>');
  return s;
}

// ══ footballer kick (line 22)
var KICK = { tr: -96, th1: 30, sh1: 60, th2: 100, sh2: 96, ua1: 150, fa1: 170, ua2: 40, fa2: 20, hd: 6 };
function toeTop(x, y, s, t, o) {
  o = o || {}; var g = shape("M-150 300 C-170 120 -150 -60 -110 -130 C-60 -190 60 -200 120 -150 C170 -100 170 100 150 300 Z", SKN, false, 3);
  var toes = [[-80, -150, 62], [10, -190, 40], [70, -180, 34], [116, -160, 29], [150, -120, 24]];
  toes.forEach(function (q, i) { g += E(q[0], q[1], q[2], q[2] * 1.25, SKN, 2.6); if (i) g += E(q[0], q[1] - q[2] * 0.6, q[2] * 0.55, q[2] * 0.5, "#f4c9bf", 1.6); });
  g += E(-80, -186, 40, 34, "#f4c9bf", 2.2);
  if (o.spot) g += op(o.spot, '<path d="M-90 -160 L-94 -214 L-70 -216 L-70 -158 Z" fill="#2e1c16" opacity=".9"/>');
  return G(x, y, s, g);
}

// ══════════════ scenes ══════════════
// pointer from a part to a framed tag
function ptr(px, py, lx, ly, text, col, k, sz) {
  k = clamp(k); if (k <= 0) return ""; var e = clamp(k * 1.8), ex = lerp(px, lx, e), ey = lerp(py, ly, e);
  return circle(px, py, 5, col || INK, false, 1.4) + line(px, py, ex, ey, INK, 2.2) + (k > 0.45 ? tag(text, lx, ly, (k - 0.45) / 0.4, col || INK, sz || 24) : "");
}
function txt(s, x, y, sz, col, k) { k = clamp(k); return k <= 0 ? "" : op(k, T(s, x, y, sz, col, 800)); }
var SC = [430, 480, 1.75];   // the usual camera on the fingertip section
function scam(dx, dy, dz, dx2, dy2, dz2) { return camMove([SC[0] + dx, SC[1] + dy, SC[2] + dz], [SC[0] + dx2, SC[1] + dy2, SC[2] + dz2]); }

// 0: workbench, the hammer misses the nail and lands on the finger
shot(0, camMove([300, 620, 1.2], [350, 640, 1.45]), function (u, d, t) {
  var hitAt = 1.4, a;
  if (u < 0.5) a = 38 * ease(u / 0.5); else if (u < hitAt) a = 38 * (1 - Math.pow((u - 0.5) / (hitAt - 0.5), 2)); else a = 7 * ease((u - hitAt) / 0.5);
  var s = bench(t, u, hitAt) + hammerAt(360, 640, a, 0.9);
  s += impact(360, 630, u > hitAt ? clamp((u - hitAt) / 0.4) : 0) + stars(360, 560, t, u > hitAt ? clamp((u - hitAt) / 0.3) : 0);
  s += tag("OUCH!", 260, 440, (u - hitAt - 0.1) / 0.4, ORANGE, 40);
  return s;
});
// 1: the finger from the top, throbbing with a black spot
shot(1, camPush(320, 470, 1, 1.1), function (u, d, t) {
  var b = pulseK(t), s = paper() + fingerTop(320, 560, 1.1, t, { spot: ease(u / 0.8), col: 1.8, throb: b });
  s += op(b, '<circle cx="324" cy="330" r="' + f(90 + 40 * b) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>');
  s += qMark(130, 300, (u - 0.3) / 0.4, t, 0.8) + qMark(510, 330, (u - 1.6) / 0.4, t, 0.8);
  s += painZap(324, 300, t, ease((u - 2) / 0.4));
  s += tag("Where from?", 180, 170, (u - 0.4) / 0.4, BLUE, 28) + tag("Why throbbing?", 440, 210, (u - 1.8) / 0.4, ORANGE, 28);
  return s;
});
// 2: cut the finger open from the side
shot(2, camMove([330, 520, 1.0], [420, 490, 1.5]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.4), s = paper(), xc = -200 + 900 * k;
  s += clipD("M-200 300 H" + f(xc) + " V760 H-200 Z", fingerSec(t, { flow: 1 }));
  s += clipD("M" + f(xc) + " 300 H900 V760 H" + f(xc) + " Z", fingerSec(t, { solid: 1 }));
  if (k < 1) s += line(xc, 330, xc, 740, ORANGE, 4, ' stroke-dasharray="12 8"');
  s += tag("SIDE VIEW", 420, 280, (u - 0.5) / 0.4, INK, 30);
  return s;
});
// 3: the nail = keratin, half a millimetre
shot(3, scam(0, 0, 0, 0, 10, 0.1), function (u, d, t) {
  var s = secBg(t, { hi: "nail" });
  s += ptr(470, 410, 430, 300, "Nail = keratin", ORANGE, ease((u - 0.3) / 0.8));
  s += op(ease((u - 1.8) / 0.5), card(300, 200, 260, 64) + '<path d="M318 232 C350 212 380 252 410 226 C430 210 450 240 466 224" stroke="' + HAIRC + '" stroke-width="5" fill="none" stroke-linecap="round"/>' + T("hair", 512, 241, 24, GREY, 800));
  var nail = '<rect x="-120" y="-120" width="240" height="240" fill="#f6d9b8"/><rect x="-120" y="-36" width="240" height="44" fill="' + NAILC + '" stroke="' + INK + '" stroke-width="2.4"/><rect x="-120" y="8" width="240" height="60" fill="' + BEDC + '" stroke="' + INK + '" stroke-width="2"/>' +
    arrow(60, -80, 60, -38, BLUE, 3) + arrow(60, 50, 60, 10, BLUE, 3) + T("0.5 mm", -30, -52, 26, BLUE, 900);
  s += inset(440, 640, 110, nail, (u - 3.0) / 0.5);
  return s;
});
// 4: the nail bed
shot(4, scam(0, 10, 0.1, 0, 10, 0.2), function (u, d, t) {
  var s = secBg(t, { hi: "bed" });
  s += ptr(450, 412, 360, 320, "Nail", INK, ease((u - 0.2) / 0.6), 22);
  s += ptr(480, 448, 440, 640, "Nail bed", OLIVE, ease((u - 0.8) / 0.8));
  s += op(ease((u - 1.6) / 0.5), arrow(540, 330, 540, 420, OLIVE, 3) + T("stuck", 540, 316, 22, OLIVE, 800));
  return s;
});
// 5: tiny vessels make it pink
shot(5, scam(0, 10, 0.2, 0, 0, 0.35), function (u, d, t) {
  var s = secBg(t, { hi: "ves", flow: 1 });
  s += ptr(408, 446, 430, 320, "Tiny blood vessels", VES, ease((u - 0.4) / 0.8));
  s += inset(440, 640, 90, circle(0, 0, 90, "#f7c4c0", false, 0) + E(0, 6, 70, 40, "#f4c9bf", 2.4) + T("pink!", 0, 14, 26, VES, 900), (u - 2.4) / 0.5);
  return s;
});
// 6: the bone underneath
shot(6, scam(0, 0, 0.1, -30, 30, -0.1), function (u, d, t) {
  var s = secBg(t, { hi: "bone", flow: 1 });
  s += ptr(400, 520, 400, 680, "Bone", OLIVE, ease((u - 0.3) / 0.7), 28);
  s += ptr(480, 448, 470, 330, "Nail bed", INK, 1, 20);
  return s;
});
// 7: hammer comes down, the bed is crushed between nail and bone
shot(7, camMove([400, 440, 1.3], [430, 470, 1.6]), function (u, d, t) {
  var hitAt = 1.6, a = u < hitAt ? 42 * (1 - Math.pow(u / hitAt, 2)) : 3 * Math.sin((u - hitAt) * 12) * Math.exp(-(u - hitAt) * 3);
  var cr = u > hitAt ? clamp((u - hitAt) / 0.15) * (1 - 0.4 * clamp((u - hitAt - 0.6) / 1.5)) : 0;
  var s = secBg(t, { flow: 1, crush: cr });
  s += hammerAt(440, 404 + 9 * cr, a, 0.8);
  s += impact(440, 420, u > hitAt ? clamp((u - hitAt) / 0.4) : 0);
  var ak = ease((u - hitAt - 0.3) / 0.5);
  s += op(ak, arrow(330, 340, 330, 410, ORANGE, 4) + arrow(570, 350, 570, 425, ORANGE, 4) + arrow(360, 680, 360, 570, BLUE, 4) + arrow(500, 680, 500, 565, BLUE, 4));
  s += ptr(520, 448, 430, 720, "Crushed!", ORANGE, ease((u - hitAt - 0.8) / 0.6), 28);
  return s;
});
// 8: vessels tear, blood leaks
shot(8, scam(0, -10, 0.2, 0, -20, 0.45), function (u, d, t) {
  var tr = ease((u - 0.2) / 0.6), s = secBg(t, { tear: tr, blood: 0.18 * ease((u - 1.2) / 1.5) });
  s += ptr(376, 442, 430, 340, "Torn vessels", VES, ease((u - 0.5) / 0.7));
  s += sparkle(440, 440, t, tr * 0.8, 6, 60);
  return s;
});
// 9: elsewhere: the blood spreads and makes a blue bruise
shot(9, camPush(320, 560, 1, 1.08), function (u, d, t) {
  var s = skinBlock(t, (u - 0.6) / 3.2);
  s += ptr(120, 428, 160, 330, "Skin", INK, ease((u - 0.3) / 0.6), 32);
  s += ptr(320, 580, 320, 790, "Blood spreads", BLUE, ease((u - 1.6) / 0.6), 32);
  s += tag("BLUE BRUISE", 320, 220, (u - 3.2) / 0.4, BLUE, 32);
  return s;
});
// 10: but the nail doesn't stretch, the blood is blocked
shot(10, scam(0, 0, 0, 0, -10, 0.15), function (u, d, t) {
  var s = secBg(t, { blood: 0.3 + 0.1 * ease(u / d), push: ease((u - 1.2) / 0.5) });
  s += ptr(540, 414, 470, 300, "Hard plate", INK, ease((u - 0.2) / 0.6));
  s += tag("Doesn't stretch", 430, 240, (u - 1.5) / 0.4, ORANGE, 26);
  s += crossMark(440, 360, 0.6, (u - 3.2) / 0.3);
  s += tag("nowhere to go", 430, 680, (u - 3.4) / 0.4, ORANGE, 26);
  return s;
});
// 11: trapped: the subungual hematoma
shot(11, scam(0, -10, 0.15, 0, 0, 0.3), function (u, d, t) {
  var bl = 0.4 + 0.5 * ease((u - 0.2) / 2.2), s = secBg(t, { blood: bl, col: 0.2 });
  s += txt("trapped!", 440, 350, 34, ORANGE, (u - 0.4) / 0.5);
  s += ptr(440, 446, 430, 650, "Subungual hematoma", ORANGE, ease((u - 2.2) / 0.8), 22);
  return s;
});
// 12: pressure on the nerves
shot(12, scam(0, 0, 0.1, 0, 10, 0), function (u, d, t) {
  var s = secBg(t, { blood: 0.9, col: 0.3, hi: "nerve", press: ease((u - 0.4) / 0.5) });
  s += ptr(360, 466, 400, 650, "Nerves", "#b88a10", ease((u - 1.0) / 0.6), 26);
  s += painZap(440, 380, t, ease((u - 1.4) / 0.4));
  s += tag("Super sensitive", 430, 270, (u - 3.0) / 0.4, ORANGE, 26);
  return s;
});
// 13: throbs with every heartbeat
shot(13, scam(0, -20, -0.05, -10, -30, -0.1), function (u, d, t) {
  var b = pulseK(t), s = secBg(t, { blood: 0.9, col: 0.4, hi: "nerve", press: 1, beat: b });
  s += G(300, 300, 1 + 0.25 * b, heart(0, 0, 1.8, VES));
  var ecg = "", x0 = 350; for (var i = 0; i <= 50; i++) { var x = x0 + i * 5, ph = ((t - i * 0.02) * 72 / 60) % 1, y = 305 - (ph < 0.06 ? 46 * Math.sin(ph / 0.06 * Math.PI) : 0); ecg += (i ? " L" : "M") + f(x) + " " + f(y); }
  s += '<path d="' + ecg + '" stroke="' + VES + '" stroke-width="3" fill="none"/>';
  s += op(b, '<circle cx="440" cy="440" r="' + f(60 + 40 * b) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>');
  s += tag("pressure ↑", 430, 660, (u - 3.0) / 0.4, ORANGE, 26);
  return s;
});
// 14: red, purple, black
shot(14, scam(0, -10, 0.1, 0, -10, 0.2), function (u, d, t) {
  var c = 2 * ease((u - 0.3) / (d - 0.8)), s = secBg(t, { blood: 0.9, col: c });
  var cols = [["red", BLOOD], ["purple", PURP], ["black", BLK]];
  cols.forEach(function (q, i) { var k = ease((u - 0.3 - i * 1.3) / 0.4); s += op(k, R(296 + i * 92, 290, 80, 46, q[1], 2.4, 8) + T(q[0], 336 + i * 92, 360, 20, INK, 800)); });
  s += arrow(336 + Math.min(2, c) * 92, 236, 336 + Math.min(2, c) * 92, 284, ORANGE, 3.4);
  return s;
});
// 15: loses oxygen, clots, breaks down
shot(15, scam(0, -20, 0.2, 0, -20, 0.3), function (u, d, t) {
  var s = secBg(t, { blood: 0.9, col: 1.6 + 0.4 * ease(u / d), o2: ease((u - 0.2) / 0.4), clot: ease((u - 1.4) / 0.6) });
  s += ptr(470, 446, 470, 620, "Clots", OLIVE, ease((u - 1.6) / 0.5));
  return s;
});
// 16: ice and hand up
shot(16, camPush(320, 560, 1, 1.08), function (u, d, t) {
  var k = ease(u / 0.8), P = lerpPose(POSE.STAND, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: -80, fa1: -95, ua2: -60, fa2: -60, hd: -12 }, k);
  var s = paper() + R(-600, 900, 1840, 300, "#d9cdb3", 2) + '<rect x="-600" y="900" width="1840" height="300" fill="url(#hatch)"/>';
  s += person(300, 618, 3.1, P, { who: "zizo" });
  var w = jw(300, 618, 3.1, P, "W1");
  s += G(w[0] + 20, w[1] - 30, 1, R(-36, -26, 72, 52, ICE, 2.6, 12) + '<rect x="-36" y="-26" width="72" height="52" rx="12" fill="url(#hatchW)"/>' + sparkle(0, 0, t, 1, 5, 60));
  s += arrow(470, 560, 470, 300, ORANGE, 5, ease((u - 1.2) / 0.6)) + tag("hand up", 500, 620, (u - 1.4) / 0.4, ORANGE, 34);
  s += tag("ICE", w[0] + 20, w[1] - 110, (u - 0.6) / 0.4, BLUE, 34);
  return s;
});
// 17: a tiny hole drains the blood
shot(17, scam(10, -30, -0.1, 10, -20, 0.05), function (u, d, t) {
  var nk = ease((u - 0.6) / 1.2), dr = ease((u - 2.2) / 2.4);
  var s = secBg(t, { blood: 0.9 * (1 - dr) + 0.02, col: 1.4, hole: u > 2.0 ? 1 : 0 });
  s += G(440, 404 - 200 * (1 - nk) - (u > 2.2 ? 60 * ease((u - 2.2) / 0.6) : 0), 1, R(-4, -200, 8, 196, STEELC, 2) + shape("M-4 -4 L0 6 L4 -4 Z", STEELD, false, 1.6) + R(-18, -250, 36, 56, "#e9e3d4", 2.4, 6));
  if (u > 2.2) for (var i = 0; i < 8; i++) { var p = (t * 1.2 + i / 8) % 1; s += op((1 - dr * 0.8) * (1 - p), circle(440 + Math.sin(i * 1.7) * 40 * p, 400 - 140 * p + 120 * p * p, 6, BLOOD, false, 1)); }
  s += ptr(446, 404, 530, 300, "tiny hole", ORANGE, ease((u - 2.0) / 0.5), 22);
  s += tag("pain gone!", 430, 660, (u - 4.6) / 0.4, OLIVE, 28);
  return s;
});
// 18: the spot moves forward as the nail grows
shot(18, scam(0, 0, -0.2, 40, 0, -0.2), function (u, d, t) {
  var g = ease(u / d), s = secBg(t, { blood: 0.5, col: 2, hx: 430 + 120 * g, ext: 30 * g });
  s += arrows(t, 330, 350, 530, 350, 3, OLIVE, 30) + T("nail grows", 430, 316, 24, OLIVE, 800);
  s += ptr(430 + 120 * g, 446, 470, 640, "the spot", INK, ease((u - 0.3) / 0.5));
  return s;
});
// 19: 3 mm a month, 5–6 months, clipped off
shot(19, camMove([490, 480, 1.5], [560, 480, 1.55]), function (u, d, t) {
  var g = ease(u / (d - 1.0)), s = secBg(t, { blood: 0.5, col: 2, hx: 550 + 100 * g, ext: 30 + 80 * g });
  var m = Math.min(6, Math.floor(g * 6.99));
  s += card(400 + 70 * ease(u / d) - 120, 250, 240, 120) + T("month " + m, 400 + 70 * ease(u / d), 302, 32, INK, 900) + T("+3 mm / month", 400 + 70 * ease(u / d), 346, 20, BLUE, 800);
  var ck = ease((u - (d - 1.2)) / 0.5), cx = 690 - 20 * ck;
  s += op(ck, G(cx, 462, 1, R(-6, -70, 12, 58, STEELD, 2) + R(-6, 12, 12, 58, STEELD, 2) + circle(0, -76, 12, STEELC, false, 2) + circle(0, 76, 12, STEELC, false, 2)));
  return s;
});
// 20: big one: the nail falls off and a new one grows
shot(20, scam(0, -20, -0.25, -20, -30, -0.2), function (u, d, t) {
  var fa = ease((u - 0.8) / 1.6), nn = ease((u - 2.4) / 1.8), s = secBg(t, { blood: 0.9 * (1 - fa), col: 2, fall: fa, newN: nn });
  s += ptr(320, 424, 380, 620, "new nail", OLIVE, ease((u - 3.0) / 0.5));
  return s;
});
// 21: a dark line with no injury → get it checked
shot(21, camPush(320, 470, 1, 1.12), function (u, d, t) {
  var s = paper() + fingerTop(320, 600, 1.1, t, { streak: ease((u - 0.4) / 0.6) });
  s += ring(324, 360, 120, t, ease((u - 1.0) / 0.8));
  s += op(ease((u - 2.0) / 0.4), G(60, 200, 0.4, hammerArm(470, 0, 0, 1)) + crossMark(110, 210, 1.2, 1) + T("no hit", 110, 300, 26, ORANGE, 800));
  s += tag("GET IT CHECKED", 320, 900, (u - 3.4) / 0.4, ORANGE, 30);
  return s;
});
// 22: a footballer, a dark spot under the toenail
shot(22, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var ph = (u * 0.8) % 1, k = Math.sin(Math.min(1, ph / 0.5) * Math.PI), P = lerpPose(POSE.STAND, KICK, k);
  var s = paper() + R(-600, 860, 1840, 300, "#9fb57a", 2) + '<rect x="-600" y="860" width="1840" height="300" fill="url(#hatch)"/>';
  s += person(200, 578, 3, P, { who: "nw" });
  var bx = 360 + (ph > 0.25 ? 300 * (ph - 0.25) : 0), by = 826 - (ph > 0.25 ? 260 * Math.sin((ph - 0.25) * 4) : 0);
  s += circle(bx, by, 32, "#fff", false, 3) + '<path d="M' + f(bx - 14) + ' ' + f(by - 8) + ' l14 10 l14 -10 M' + f(bx) + ' ' + f(by + 2) + ' v16" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  s += inset(470, 300, 130, toeTop(20, 60, 0.55, t, { spot: ease((u - 1.4) / 0.6) }), (u - 1.0) / 0.5);
  s += tag("football injury?", 450, 480, (u - 2.8) / 0.4, BLUE, 30);
  return s;
});
// 23: it was skin cancer — died at 36
shot(23, camPush(320, 500, 1, 1.1), function (u, d, t) {
  var s = paper() + toeTop(320, 560, 1.2, t, { spot: 1 });
  s += ring(224, 330, 70, t, ease((u - 0.3) / 0.7));
  s += tag("rare skin cancer", 320, 170, (u - 1.0) / 0.4, ORANGE, 38);
  s += tag("1945 – 1981", 320, 850, (u - 2.4) / 0.4, INK, 28) + tag("age 36", 320, 940, (u - 3.0) / 0.4, ORANGE, 32);
  return s;
});
// English question mark
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("?", 0, 32, 90, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
