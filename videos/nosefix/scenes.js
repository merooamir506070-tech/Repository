// 15 سطر: كل زوج (سؤال/حل) على نفس الوش. t = الوقت الكلي
const L = TIMING.lines, cl = v => Math.max(0, Math.min(1, v)), ease = v => { v = cl(v); return v * v * (3 - 2 * v); };
const pop = u => u <= 0 ? 0 : 1 - Math.exp(-7 * u) * Math.cos(13 * u);           // spring 0→1
const W = (i, k) => L[i].w[k];
const blinkAt = (t, p) => ((t + p) % 2.7) < .11;
const bob = (t, g) => grp(0, 1.8 * Math.sin(t * 2.1), 1, 0, g);
const X = (x, y, t, t0, t1) => grp(x, y, pop(t - t0), 0, cross(0, 0), 1 - ease((t - t1) / .15));
const sparks = (t, t0, P3) => P3.map(([x, y, r], i) => { const u = t - t0 - i * .12; return u <= 0 ? '' : spark(x, y, r * pop(u) * (.75 + .25 * Math.sin(t * 6 + i * 2))); }).join('');
const zoomC = (k, y, g) => grp(180, y, k, 0, `<g transform="translate(-180 ${-y})">${g}</g>`);
const swap = (t, t0, A, B) => { const k = ease((t - t0) / .22); return k <= 0 ? A() : k >= 1 ? B() : A() + `<g opacity="${k.toFixed(2)}">${B()}</g>`; };
const jig = (t, t0) => 1 + .035 * Math.exp(-6 * Math.max(0, t - t0)) * Math.sin(18 * Math.max(0, t - t0));

const S = [
  { from: 0, q: 'Big nose?', a: 'Grow a beard', draw(t) {
    const back = ease((t - L[1].start) / .35), n = mix(pop(t - W(0, 2)), .28, back), tb = W(1, 5), b = ease((t - tb) / .5);
    const rz = ease((t - W(1, 0)) / .35) - ease((t - tb + .1) / .3);
    return bob(t, side({ nose: n, beard: b, blink: blinkAt(t, .4) })) + shirtS('#7fa6cf')
      + grp(mix(420, 226, rz), 376 + 14 * Math.sin(t * 9) * rz, .95, -24, razor(), rz > .02 ? 1 : 0) + X(262, 432, t, W(1, 2), tb - .1)
      + sparks(t, tb + .35, [[318, 392, 14], [304, 432, 8], [36, 330, 9]]); } },
  { from: 2, q: 'Wide nose?', a: 'Bigger frames', draw(t) {
    const back = ease((t - L[3].start) / .35), w = mix(.25 + 1.3 * pop(t - W(2, 3)), .3, back), tf = W(3, 4), y = -190 * (1 - ease((t - tf) / .3)), off = ease((t - tf + .15) / .25);
    const o = { wide: w, skin: 'b', hair: 'bk', blink: blinkAt(t, 1) };
    return bob(t, front(o) + grp(0, 60 * off, 1, 0, glassesF('tiny'), 1 - off) + (t > tf ? grp(0, y, 1, 0, glassesF('big')) : '')) + shirtF('#8d3f45')
      + X(180, 268, t, W(3, 2), tf - .15) + sparks(t, tf + .3, [[306, 250, 14], [44, 330, 9], [312, 300, 7]]); } },
  { from: 4, q: 'Crooked nose?', a: 'Side part', draw(t) {
    const back = ease((t - L[5].start) / .35), ln = mix(1.15 * pop(t - W(4, 3)), .3, back), ts = W(5, 7), k = ease((t - W(5, 4)) / .6), o = { lean: ln, skin: 'd', hair: 'cb', stub: .5, blink: blinkAt(t, .2) };
    const dash = t > W(5, 4) && t < ts ? `<clipPath id="ds"><rect x="160" y="112" width="40" height="${f1(270 * k)}"/></clipPath><g clip-path="url(#ds)"><path d="M180 116V376" stroke="#111" stroke-width="9" stroke-dasharray="17 7"/><path d="M180 118V376" stroke="#f0453f" stroke-width="5" stroke-dasharray="13 11"/></g>` : '';
    return bob(t, zoomC(jig(t, ts), 270, swap(t, ts, () => front({ ...o, style: 'curtain' }), () => front({ ...o, style: 'part' }))) + dash) + shirtF('#7b8087') + X(180, 402, t, W(5, 6), ts - .1)
      + sparks(t, ts + .2, [[312, 176, 14], [318, 226, 8], [46, 160, 9]]); } },
  { from: 6, q: 'Bump on your nose?', a: 'Volume up front', draw(t) {
    const back = ease((t - L[7].start) / .35), b = mix(pop(t - W(6, 2)), .25, back), ts = W(7, 5), o = { bump: b, skin: 'c', hair: 'bk', blink: blinkAt(t, 1.4) };
    const c = cl((t - W(7, 0)) / 1.0), on = t > W(7, 0) - .1 && t < ts;
    return bob(t, zoomC(jig(t, ts), 270, swap(t, ts, () => side({ ...o, style: 'slick' }), () => side({ ...o, style: 'volume' })))
      + grp(mix(214, 104, ease(c)), mix(122, 142, c) - 14 * Math.sin(c * 3), 1, mix(18, -42, c), comb(), on ? 1 : 0)) + shirtS('#2f3b63') + X(150, 178, t, W(7, 4), ts - .1)
      + (t > ts + .15 ? grp(308, 178, 1, 0, `<g transform="translate(0 ${f1(-5 * Math.sin(t * 5))}) scale(1 ${pop(t - ts - .15).toFixed(2)})">` + P('M0 0V-74M-15 -56L0 -76L15 -56', 'none', '#111', 11) + P('M0 0V-74M-15 -56L0 -76L15 -56', 'none', '#2fd07c', 6.5) + '</g>') : '')
      + sparks(t, ts + .35, [[330, 226, 9], [38, 150, 10]]); } },
  { from: 8, q: 'Long nose?', a: 'Thick mustache', draw(t) {
    const back = ease((t - L[9].start) / .35), l = mix(1.15 * pop(t - W(8, 3)), .3, back), ts = W(9, 4), o = { len: l, skin: 'b', hair: 'br', style: 'wavy', blink: blinkAt(t, .7) }, ry = 342 + 23 * l, rk = pop(t - W(9, 2));
    const ring = t > W(9, 2) && t < ts ? grp(180, ry, rk, 0, '<ellipse rx="58" ry="25" fill="none" stroke="#111" stroke-width="9"/><ellipse rx="58" ry="25" fill="none" stroke="#f0453f" stroke-width="5"/>') : '';
    return bob(t, zoomC(jig(t, ts), 300, swap(t, ts, () => front({ ...o, mus: 'thin' }), () => front({ ...o, mus: 'thick' }))) + ring) + shirtF('#2f6d6a')
      + sparks(t, ts + .25, [[300, 356, 14], [50, 372, 10], [306, 318, 7]]); } },
  { from: 10, q: 'Huge in selfies?', a: 'Move back + zoom', draw(t) {
    const nr = pop(t - W(10, 4)), bk = ease((t - W(11, 5)) / .55), zm = ease((t - W(11, 9)) / .45), near = nr * (1 - bk);
    const sc = mix(1 + .2 * near, .62, bk) + .3 * zm, o = { wide: .15 + .85 * near, len: .35 * near, near, stub: 1, skin: 'a', hair: 'br', blink: blinkAt(t, 1.9) };
    const px = mix(296, 316, bk), py = mix(412, 470, bk), ps = mix(1.15, .42, bk) * ease((t - W(11, 0)) / .3), vf = ease((t - W(11, 8)) / .25);
    let fr = ''; if (vf > 0) { const a = mix(150, 118, zm), b = mix(190, 158, zm); for (const [i, j] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) for (const [c, w] of [['#111', 8], ['#fff', 4.5]]) fr += P(`M${i * a} ${j * b - j * 26}V${j * b}H${i * a - i * 26}`, 'none', c, w); fr = grp(180, 300, 1, 0, fr, vf); }
    return zoomC(sc, mix(300, 330, bk), bob(t, front(o)) + shirtF('#38383d').replace(/650/g, '900').replace(/M-6 900 L-6 512/, 'M-140 900 L-140 560 L-6 512').replace('366 512 L366 900Z', '366 512 L500 560 L500 900Z'))
      + grp(px, py, ps, 8 + 3 * Math.sin(t * 5), phone()) + X(296, 412, t, W(11, 3), W(11, 5)) + fr + sparks(t, W(11, 9) + .4, [[322, 210, 13], [40, 236, 9]]); } },
  { from: 12, q: 'Nostrils showing?', a: 'Eye level', draw(t) {
    const up = ease((t - W(13, 4)) / .6), lo = 1 - up, puls = 1 + .02 * Math.sin(t * 5) * lo, py = mix(486, 268, up), k = ease((t - W(13, 0)) / .3), o = { low: lo, skin: 'c', hair: 'bk', style: 'part', blink: blinkAt(t, .1) };
    const e = ease((t - W(13, 8)) / .35), ln = e > 0 ? P(`M${f1(mix(290, 92, e))} 268H290`, 'none', '#111', 7, 'stroke-dasharray="12 8"') + P(`M${f1(mix(290, 92, e))} 268H290`, 'none', '#2fd07c', 4, 'stroke-dasharray="12 8"') : '';
    return bob(t, zoomC(puls, 300, front(o))) + shirtF('#d9c7a8') + ln + grp(mix(420, 316, k), py - 40 * lo, mix(1, .72, up), mix(-24, 5, up), phone()) + X(mix(420, 304, k), 446, t, W(13, 3), W(13, 4))
      + sparks(t, W(13, 8) + .2, [[52, 190, 12], [40, 330, 8], [318, 350, 9]]); } },
  { from: 14, q: 'Change your nose?', a: "Change what's around it", aAt: () => W(14, 8), draw(t) {
    const tc = W(14, 8), r = pop(t - W(14, 7)) * (1 - ease((t - tc) / .2)), b = ease((t - tc - .15) / .4), th = tc + .55, o = { nose: .28, beard: b, blink: blinkAt(t, .9) };
    const arr = (x, y, a, d) => t > d ? grp(x, y, pop(t - d), a, P(`M${f1(44 + 4 * Math.sin(t * 6))} 0H8M22 -13L6 0L22 13`, 'none', '#111', 11) + P(`M${f1(44 + 4 * Math.sin(t * 6))} 0H8M22 -13L6 0L22 13`, 'none', '#2fd07c', 6.5)) : '';
    return bob(t, zoomC(jig(t, th), 270, swap(t, th, () => side(o), () => side({ ...o, style: 'volume' })))) + shirtS('#7fa6cf')
      + grp(276, 292, r, 0, '<circle r="36" fill="none" stroke="#111" stroke-width="9"/><circle r="36" fill="none" stroke="#f0453f" stroke-width="5" stroke-dasharray="16 8"/>') + arr(284, 392, 20, tc + .3) + arr(284, 142, -20, th + .2)
      + sparks(t, th + .2, [[330, 230, 12], [36, 180, 9], [40, 400, 8]]); } },
];
// ترجمة: جملة جملة، والكلمة اللي بتتقال لونها أصفر
const CAPS = []; L.forEach((l, i) => { let c = []; l.text.split(' ').forEach((w, k, A) => { c.push([w, l.w[k]]); if (/[.?!,]$/.test(w) || k === A.length - 1 || (i === 14 && k === 4)) { CAPS.push(c); c = []; } }); });
window.VIDEO_END = TIMING.duration;
window.renderAt = t => { _id = 0;
  let si = 0; S.forEach((s, i) => { if (t >= L[s.from].start - .12) si = i; }); const s = S[si], t0 = si ? L[s.from].start - .12 : 0, aT = s.aAt ? s.aAt() : L[s.from + 1].start;
  const isA = t >= aT, pu = pop(t - (isA ? aT : t0) + .08), end = S[si + 1] ? L[S[si + 1].from].start - .12 : VIDEO_END + 1.5;
  document.getElementById('art').innerHTML = DEFS + '<rect width="360" height="640" fill="#c9b79c"/>' + zoomC(1 + .035 * cl((t - t0) / (end - t0)), 300, s.draw(t));
  const p = document.getElementById('pill'); p.textContent = isA ? s.a : s.q; p.className = isA ? 'ok' : ''; p.style.transform = `scale(${(.6 + .4 * pu).toFixed(3)})`;
  let c = CAPS[0]; CAPS.forEach(x => { if (t >= x[0][1] - (S.some(q => L[q.from].start === x[0][1]) ? .12 : .04)) c = x; }); let cur = -1; c.forEach((w, k) => { if (t >= w[1] - .03) cur = k; });
  document.getElementById('cap').innerHTML = c.map((w, k) => `<span class="${k > cur ? 'd' : k === cur ? 'y' : ''}">${w[0]}</span>`).join(' ');
};
