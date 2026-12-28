// ══ أدوات مشتركة (من فيديو ringstring) ══
function ink(fl, ex, w) { return /^#/.test(fl) && fl !== '#fff' && !/stroke|opacity|filter/.test(ex || '') ? ' stroke="' + INK + '" stroke-width="' + (w || 2.6) + '" stroke-linejoin="round"' : ''; }
function W(i, k, t) { return t - LN[i].w[k]; }                       // ثواني من نطق الكلمة k
function on(x, d) { return ease(x / (d || .35)); }
function tx(x, y, s, str, col, o, ex) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:800 ' + s + 'px Noto Sans Arabic;fill:' + (col || INK) + '"' + (o == null ? '' : ' opacity="' + (+o).toFixed(2) + '"') + (ex || '') + '>' + str + '</text>'; }
function tag(x, y, str, col, k, s) { if (k <= 0) return ''; s = s || 30; var w = str.length * s * .64 + 34, h = s * 1.65; return G(x, y, pop(k), R(-w / 2 + 5, -h / 2 + 5, w, h, INK, 10) + R(-w / 2, -h / 2, w, h, col, 10) + tx(0, s * .36, s, str, '#f8f2e4')); }
function bgc(c, g) { return R(-120, -120, 780, 1200, c) + (g === 0 ? '' : R(-120, -120, 780, 1200, 'url(#grid)')); }
function cross(x, y, s, k) { return k <= 0 ? '' : G(x, y, s * pop(k), P('M-34 -34L34 34M34 -34L-34 34', '', INK, 24) + P('M-34 -34L34 34M34 -34L-34 34', '', '#c4532c', 16)); }
function limb(d, w, c) { return P(d, '', INK, w + 5.5) + P(d, '', c || SK, w); }
function pinchB(c) { c = c || SK; return limb('M300 -190L190 -130', 120, c) + limb('M170 -70Q110 -30 84 6', 36, c) + limb('M190 -60Q150 0 118 26', 34, c); }
function pinchF(c) { c = c || SK; return limb('M190 -120Q120 -150 62 -96Q30 -62 8 -14', 42, c) + limb('M196 -90Q110 -74 70 -36Q46 -10 14 6', 40, c) + P('M170 -160Q210 -120 196 -66L300 -130L280 -250Z', c, 'none', 0) + (c === GLV ? '' : E(16, -26, 10, 15, '#f6d6c6', 1, ' stroke="#2a2622" stroke-width="2" transform="rotate(28 16 -26)"') + E(28, 2, 14, 9, '#f6d6c6', 1, ' stroke="#2a2622" stroke-width="2" transform="rotate(-28 28 2)"')) + P('M98 -118q8 10 6 20M108 -58q-6 -8 -14 -8', '', '#8a5a44', 2); }
function pinch(x, y, s, r, c, mir) { var g = pinchB(c) + pinchF(c); return G(x, y, s, mir ? '<g transform="scale(-1 1)">' + g + '</g>' : g, r); }
function arr(x, y, r, len, c, s) { return G(x, y, s || 1, P('M0 0V' + -len + 'M-17 ' + (-len + 17) + 'L0 ' + -len + 'L17 ' + (-len + 17), '', INK, 17) + P('M0 0V' + -len + 'M-17 ' + (-len + 17) + 'L0 ' + -len + 'L17 ' + (-len + 17), '', c, 10.5), r); }
function check(x, y, s, k) { return k <= 0 ? '' : G(x, y, s * pop(k), P('M-32 2L-8 28L36 -28', '', INK, 24) + P('M-32 2L-8 28L36 -28', '', GRN, 16)); }
function star(x, y, s, k) { return k <= 0 || k > 1 ? '' : G(x, y, s * Math.sin(k * 3.14), P('M0 -26Q4 -4 26 0Q4 4 0 26Q-4 4 -26 0Q-4 -4 0 -26Z', '#f3cf7a', INK, 2.4), k * 60); }
