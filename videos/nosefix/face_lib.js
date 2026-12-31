// Semi-realistic flat faces (360x640 world). Pure functions returning SVG strings.
let _s = 7; const seed = s => { _s = s; };
const R = (a = 0, b = 1) => { _s = (_s * 16807) % 2147483647; return a + (b - a) * (_s / 2147483647); };
const f1 = n => n.toFixed(1), mix = (a, b, k) => a + (b - a) * k;
const INK = '#2a1a14';
const P = (d, fill = 'none', st = INK, w = 1.6, x = '') => `<path d="${d}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const SK = { c: ['#d59a6c', '#b87c50', '#965d38'], d: ['#f3c6a2', '#dda680', '#c48a63'], a: ['#efb98f', '#d99a6e', '#c27f56'], b: ['#e3a878', '#c98a5b', '#a96c43'] };
const HAIR = { cb: ['#4a2f1f', '#6d4a32', '#8f6748', '#25150c'], br: ['#3b2820', '#5b4032', '#7a5a46', '#1e130f'], bk: ['#1f1c1f', '#34303a', '#4e4957', '#0d0b0d'] };
// tapered lock of hair: root -> tip with sideways bend
function lock(x, y, ang, len, w, bend, fill, st, sw = .7) {
  const c = Math.cos(ang), s = Math.sin(ang), q = (u, v) => f1(x + c * u - s * v) + ' ' + f1(y + s * u + c * v);
  return P(`M${q(-len * .35, bend * .3)} Q${q(len * .3, bend - w * 1.5)} ${q(len, bend * .55)} Q${q(len * .3, bend + w * 1.3)} ${q(-len * .35, bend * .3)}Z`, fill, st, sw);
}
const strand = (x, y, ang, len, bend, col, w) => { const c = Math.cos(ang), s = Math.sin(ang);
  return `<path d="M${f1(x)} ${f1(y)} q${f1(c * len * .5 - s * bend)} ${f1(s * len * .5 + c * bend)} ${f1(c * len)} ${f1(s * len)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; };
function fuzz(n, box, angF, len, cols, w = .9) { let o = '';
  for (let i = 0; i < n; i++) { const x = R(box[0], box[2]), y = R(box[1], box[3]); o += strand(x, y, angF(x, y) + R(-.3, .3), R(len * .6, len * 1.3), R(-1.5, 1.5), cols[Math.floor(R(0, cols.length))], w); } return o; }
const DEFS = `<defs>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#ccc"/><stop offset="1" stop-color="#222"/></linearGradient>
<radialGradient id="sh"><stop offset="0" stop-color="#8a4526" stop-opacity=".34"/><stop offset="1" stop-color="#8a4526" stop-opacity="0"/></radialGradient>
<radialGradient id="hi"><stop offset="0" stop-color="#ffe9d2" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9d2" stop-opacity="0"/></radialGradient></defs>`;
const el = (x, y, a, b, id, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#${id})" transform="rotate(${r} ${x} ${y})"/>`;

const lerpP = (a, b, k) => { const n = b.match(/-?[\d.]+/g); let i = 0; return a.replace(/-?[\d.]+/g, m => f1(mix(+m, +n[i++], k))); };
// hair flowing between two bounding curves of identical structure
function flow(A, B, n, h, w = 2.2) { let o = ''; const rev = [];
  for (let i = 0; i < n; i++) rev.push([R(0, 1), R(-.03, .05)]);
  rev.forEach(([k, d]) => { const c = h[Math.floor(R(0, 2.7))]; o += P(lerpP(A, B, k), 'none', c, w * R(.5, 1.4)) + P(lerpP(A, B, Math.max(0, Math.min(1, k + d))), 'none', h[3], .8); });
  return o; }
const closeP = (A, B) => { const m = B.match(/-?[\d.]+/g).map(Number), p = []; for (let i = 0; i < m.length; i += 2) p.push(m[i] + ' ' + m[i + 1]); p.reverse(); let d = A + 'L' + p[0]; for (let i = 1; i < p.length; i += 3) d += `C${p[i]} ${p[i + 1]} ${p[i + 2]}`; return d + 'Z'; };
let _id = 0;
function mass(A, B, n, h, w, ex = '') { const id = 'ms' + (_id++), d = closeP(A, B); return P(d, h[0], h[3], 2) + `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${flow(A, B, n, h, w)}</g>` + P(d, 'none', h[3], 2) + ex; }

// side view, facing right. o.nose 0..1, o.beard 0..1
function side(o = {}) {
  const n = o.nose || 0, b = o.beard || 0, sk = SK[o.skin || 'a'], h = HAIR[o.hair || 'br'];
  const tx = 279 + 58 * n, ty = 303 + 10 * n, up = 262 - 6 * n;
  const bp = o.bump, bx = 262 + 34 * (bp || 0);
  const bridge = bp == null ? `C${f1(252 + 26 * n)} ${f1(up - 8 * n)} ${f1(tx - 6)} ${f1(ty - 26)} ${f1(tx)} ${f1(ty - 6)}`
    : `C${f1(mix(250, 262, bp))} ${f1(mix(254, 240, bp))} ${f1(bx + 1)} ${f1(mix(256, 246, bp))} ${f1(bx + 3)} 272 C${f1(bx + 4)} 284 ${f1(mix(274, 276, bp))} 286 ${f1(tx)} ${f1(ty - 6)}`;
  const face = `M222 168 C240 186 250 206 251 226 C252 236 246 242 247 250 ${bridge} C${f1(tx + 3)} ${f1(ty + 5)} ${f1(tx - 8)} ${f1(ty + 10)} ${f1(tx - 14)} ${f1(ty + 8)} C${f1(mix(262, 278, n))} ${f1(315 + 5 * n)} 257 316 257 321 C258 327 268 328 269 333 C269 337 262 338 259 339 C264 341 268 344 266 349 C264 354 256 354 256 360 C258 367 264 374 260 385 C255 397 238 400 226 398`;
  const headBack = `C205 402 186 398 184 404 C184 430 188 460 204 540 L84 540 C104 460 102 420 92 384 C66 350 54 300 58 250 C62 190 120 140 180 146 C200 148 214 158 222 168Z`;
  let g = P(face + headBack, sk[0], INK, 2);
  // shading
  g += `<clipPath id="fc"><path d="${face + headBack}"/></clipPath><g clip-path="url(#fc)">`
    + P('M226 398 C200 402 182 396 172 372 C160 400 150 440 150 540 L210 540 C190 462 186 430 186 404Z', sk[1], 'none')
    + el(214, 318, 34, 40, 'sh', 20) + el(238, 246, 18, 12, 'sh') + el(262, 312, 14, 8, 'sh') + el(210, 290, 26, 18, 'hi') + el(238, 205, 12, 22, 'hi', -10)
    + el(tx - 14, ty - 14, 12 + 10 * n, 8 + 5 * n, 'hi', 30) + `</g>`;
  g += P('M150 420 C142 446 140 470 146 494 M170 408 C172 440 176 464 184 486', 'none', sk[2], 1.3);
  // nostril + wing
  g += P(`M${f1(tx - 18)} ${f1(ty + 2)} q-5 1 -7 5`, 'none', INK, 2.4) + P(`M${f1(tx - 30)} ${f1(ty + 7)} c-7 -5 -5 -17 5 -18`, 'none', sk[2], 1.8);
  // mouth
  g += P('M259 339 C250 338 243 340 237 344', 'none', '#7c3a2a', 2) + P('M269 333 C260 330 250 334 244 341 L259 339Z', '#c9775f', 'none', 0, 'opacity=".7"') + P('M259 339 L246 342 C254 351 262 352 266 348Z', '#d6876d', 'none', 0, 'opacity=".7"');
  // eye + brow
  g += P('M243 251 C236 248 226 250 219 257 C226 263 236 264 241 261Z', '#fbf4ec', INK, 1) + `<ellipse cx="236.5" cy="256" rx="4.2" ry="5.6" fill="#4a2c1c"/><circle cx="238" cy="254" r="1.4" fill="#fff"/>`
    + P('M245 250 C236 245 225 247 216 256', 'none', INK, 2.8) + P('M243 245 C234 241 226 242 220 247', 'none', sk[2], 1.1)
    + P('M249 236 C238 228 222 228 206 238 C221 234 236 236 247 241Z', h[0], h[3], 1);
  if (o.blink) g += P('M244 249 C236 246 225 249 218 257 C226 265 238 266 243 261Z', sk[0], 'none') + P('M244 257 C236 262 226 262 218 257', 'none', INK, 2.4);
  // fade on the side of the head
  const sideP = 'M222 168 C210 200 196 214 190 232 C190 256 186 276 180 288 L170 286 C170 262 158 246 142 250 C126 256 124 290 136 312 L112 362 C104 380 98 388 92 384 C66 350 54 300 58 250 C62 190 120 140 180 146Z';
  seed(11);
  g += `<mask id="fm"><rect x="40" y="120" width="200" height="290" fill="url(#fade)"/></mask><clipPath id="sc"><path d="${sideP}"/></clipPath><g clip-path="url(#sc)"><g mask="url(#fm)"><path d="${sideP}" fill="${h[0]}"/>${fuzz(900, [54, 150, 200, 390], (x, y) => 1.7 + (x - 120) / 260, 8, [h[1], h[3], h[2], h[3]])}</g></g>`;
  // ear
  g += P('M138 262 C140 242 168 240 170 262 C171 278 162 284 160 298 C157 312 142 312 140 298Z', sk[0], INK, 1.7) + P('M145 266 C147 252 163 252 163 265 C163 275 154 278 154 288 C152 296 147 296 146 291 M151 268 C152 262 158 262 157 268 C156 274 150 276 149 282', 'none', sk[2], 1.7);
  const HS = o.style || 'crop';
  // beard
  if (b > 0) {
    const d = 9 * b, B = `M172 284 C176 300 178 322 190 334 C204 344 222 330 236 325 C246 321 254 319 259 320 C266 324 271 328 271 332 C262 331 250 334 240 344 C246 350 254 353 257 357 C264 366 ${f1(268 + d)} 380 ${f1(264 + d)} ${f1(392 + d)} C250 ${f1(410 + d)} 222 ${f1(408 + d)} 206 ${f1(400 + d)} C186 392 170 372 166 340 C163 316 162 304 162 294Z`;
    g += `<g opacity="${Math.min(1, b * 1.6)}">` + P(B, h[0], h[3], 1.4) + `<clipPath id="bc"><path d="${B}"/></clipPath><g clip-path="url(#bc)">` + fuzz(650, [158, 284, 280, 416], (x, y) => 1.5 - (x - 170) / 130, 10, [h[1], h[2], h[3]], 1) + '</g>';
    for (let i = 0; i < 46; i++) { const k = i / 45, x = mix(172, 262 + d, k), y = 374 + 30 * Math.sin(k * 2.3) + d; g += strand(x, y, 1.3 - k * .7, R(6, 11), 1, h[0], 1.3); }
    g += '</g>';
  }
  // top hair: textured, swept forward
  if (HS === 'slick') { seed(9);
    g += P('M176 236 C186 226 196 214 204 204 L214 200 C206 226 194 246 184 282 L172 280 C172 264 172 250 176 236Z', h[0], 'none');
    return g + mass('M234 170 C208 112 140 102 96 144 C58 182 50 240 58 292 C62 330 74 362 92 388', 'M224 194 C206 206 194 222 176 240 C150 236 130 250 128 286 C128 324 118 356 104 384', 90, h, 2.4); }
  if (HS === 'volume') { seed(31);
    g += mass('M70 226 C54 136 150 92 214 98 C246 101 274 114 272 146 C271 153 266 158 260 162', 'M76 226 C104 204 156 208 188 210 C210 204 230 196 240 184 C246 178 252 170 258 162', 95, h, 2.6);
    for (let i = 0; i < 26; i++) g += lock(190 + i * 2.5, 116 + i * 1.7 + R(-6, 20), -.15 + i * .035 + R(-.12, .12), R(20, 30), R(3, 5.5), R(-9, -5), h[i % 3], h[3]);
    return g; }
  seed(23);
  g += P('M70 222 C60 170 96 122 150 114 C196 106 244 124 254 158 C256 172 246 184 234 186 C214 190 200 196 188 212 C160 204 110 206 70 222Z', h[0], h[3], 2);
  const L = []; for (let i = 0; i < 330; i++) { const k = R(), v = R(), x = mix(72, 238, k), q = (x - 155) / 90, top = 119 + q * q * (q < 0 ? 66 : 42); L.push([x, mix(x > 190 ? 186 : 214, top, v), k, v]); }
  L.sort((p, q) => p[3] - q[3] + (p[2] - q[2]) * .4);
  L.forEach(([x, y, k, v]) => { g += lock(x, y, mix(-1.05, .5, k) + R(-.16, .16), R(18, 34), R(2, 4), R(-8, -3), h[Math.floor(R(0, 2.6))], h[3]); });
  for (let i = 0; i < 12; i++) g += lock(208 + i * 2.6, 134 + i * 2.6, .25 + i * .05, R(26, 36), 5, -9, h[i % 3], h[3]);
  return g;
}

// front view. o.wide 0..1 nose width, o.glasses 'tiny'|'big'
function front(o = {}) {
  const w = o.wide || 0, lean = o.lean || 0, ln = o.len || 0, lo = o.low || 0, HS = o.style || 'crop', sk = SK[o.skin || 'b'], h = HAIR[o.hair || 'bk'];
  const face = lerpP('M98 226 C98 180 130 160 180 160 C230 160 262 180 262 226 C264 262 262 300 250 336 C240 362 206 398 180 398 C154 398 120 362 110 336 C98 300 96 262 98 226Z',
    'M98 216 C98 180 130 160 180 160 C230 160 262 180 262 216 C266 262 268 300 262 338 C254 372 218 384 180 384 C142 384 106 372 98 338 C92 300 94 262 98 216Z', lo);
  let g = P('M126 330 C128 400 124 440 96 465 L96 540 L264 540 L264 465 C236 440 232 400 234 330Z', sk[0], INK, 2) + P('M126 348 C146 396 164 414 180 414 C196 414 214 396 234 348 L233 400 C212 436 148 436 127 400Z', sk[1], 'none')
    + (lo ? P('M126 340 H234 C233 380 232 410 235 432 C214 452 146 452 125 432 C128 410 127 380 126 340Z', sk[1], 'none', 0, `opacity="${lo}"`) : '') + P('M146 432 C152 452 160 466 170 476 M214 432 C208 452 200 466 190 476', 'none', sk[2], 1.4);
  for (const s of [1, -1]) g += `<g transform="translate(180 ${f1(18 * lo)}) scale(${f1(s * 10 * (1 - .12 * (o.near || 0))) / 10} 1)">` + P('M80 254 C92 236 106 246 102 270 C100 292 94 312 82 310 C78 300 76 270 80 254Z', sk[0], INK, 1.8) + P('M86 262 C92 252 98 256 96 270 C94 284 90 294 86 300 M88 276 c4 -2 4 6 0 10', 'none', sk[2], 1.6) + '</g>';
  g += P(face, sk[0], INK, 2) + el(180, 205, 46, 26, 'hi');
  for (const s of [1, -1]) g += `<g transform="translate(180 ${f1(-20 * lo + 268 * .22 * lo)}) scale(${s} ${1 - .22 * lo})">` + el(60, 334, 20, 44, 'sh', 22) + el(46, 304, 20, 13, 'hi', -15) + el(22, 262, 13, 17, 'sh')
    + P('M17 270 C24 257 46 254 58 266 C48 278 28 280 17 270Z', '#fbf4ec', INK, .9) + `<circle cx="37" cy="267" r="8.6" fill="#5a3520"/><circle cx="37" cy="267" r="4" fill="#160c08"/><circle cx="${s > 0 ? 40 : 34}" cy="263.5" r="2" fill="#fff"/>`
    + P('M16 270 C24 256 46 252 60 265 C46 257 28 259 18 271Z', INK, INK, 2) + P('M22 254 C34 247 48 249 57 257', 'none', sk[2], 1.2) + P('M26 281 C36 285 48 282 54 276', 'none', sk[2], 1)
    + (o.blink ? P('M15 270 C24 254 48 251 60 266 C48 280 26 281 15 270Z', sk[0], 'none') + P('M17 270 C28 279 48 277 59 266', 'none', INK, 2.4) : '')
    + P('M13 249 C28 238 50 234 66 247 C50 243 30 247 15 256Z', h[0], h[3], 1.2) + '</g>';
  // nose (lean = tip pushed sideways, len = longer, lo = seen from below)
  const nw = mix(mix(17, 40, w), 35, lo), nh = mix(mix(9, 17, w), 24, lo), ny = 322 + 32 * ln - 30 * lo, nx = 180 + 30 * lean;
  g += el(nx, ny - 4, nw + 12, nh + 12, 'sh') + el(nx, ny - nh - 1, nw * .55, nh * .8, 'hi');
  if (!lo) g += P(`M170 272 C${f1(165 + 34 * lean)} ${f1(286 + 8 * ln)} ${f1(172 - 6 * w + 26 * lean)} ${f1(298 + 18 * ln)} ${f1(171 - 6 * w + 30 * lean)} ${f1(308 + 32 * ln)}`, 'none', sk[2], 1.4 + lean + ln * .8);
  if (lean || ln) g += P(`M190 272 C${f1(195 + 34 * lean)} ${f1(286 + 8 * ln)} ${f1(188 + 26 * lean)} ${f1(298 + 18 * ln)} ${f1(190 + 30 * lean)} ${f1(306 + 32 * ln)}`, 'none', sk[2], 1.3);
  if (lo) g += P(`M${f1(nx - nw)} ${f1(ny - 4)} C${f1(nx - nw + 4)} ${f1(ny - 34 * lo)} ${f1(nx - 10)} ${f1(ny - 42 * lo)} ${nx} ${f1(ny - 42 * lo)} C${f1(nx + 10)} ${f1(ny - 42 * lo)} ${f1(nx + nw - 4)} ${f1(ny - 34 * lo)} ${f1(nx + nw)} ${f1(ny - 4)} C${f1(nx + nw - 6)} ${f1(ny + 8)} ${f1(nx - nw + 6)} ${f1(ny + 8)} ${f1(nx - nw)} ${f1(ny - 4)}Z`, sk[1], 'none', 0, `opacity="${lo}"`);
  g += P(`M${f1(nx - nw + 3)} ${f1(ny - nh)} C${f1(nx - nw - 5)} ${f1(ny - nh + 5)} ${f1(nx - nw - 3)} ${f1(ny + 5)} ${f1(nx - nw + 7)} ${f1(ny + 3)} C${f1(nx - nw * .4)} ${f1(ny - 1)} ${f1(nx - nw * .25)} ${f1(ny + 7)} ${f1(nx)} ${f1(ny + 7)} C${f1(nx + nw * .25)} ${f1(ny + 7)} ${f1(nx + nw * .4)} ${f1(ny - 1)} ${f1(nx + nw - 7)} ${f1(ny + 3)} C${f1(nx + nw + 3)} ${f1(ny + 5)} ${f1(nx + nw + 5)} ${f1(ny - nh + 5)} ${f1(nx + nw - 3)} ${f1(ny - nh)}`, 'none', '#6d3a25', 2);
  for (const s of [1, -1]) g += `<ellipse cx="${f1(nx + s * nw * mix(.55, .46, lo))}" cy="${f1(ny + 1 - 9 * lo)}" rx="${f1(nw * mix(.22, .3, lo))}" ry="${f1(2.2 + 1.6 * w + 7 * lo)}" fill="#4a2015" transform="rotate(${f1(s * 14 * lo)} ${f1(nx + s * nw * .46)} ${f1(ny - 8)})"/>`;
  // mouth
  const m = 6 * w + 23 * ln - 20 * lo;
  if (o.stub) { seed(3); const B = `M100 288 C104 330 120 368 180 400 C240 368 256 330 260 288 C252 318 236 338 214 ${f1(334 + m)} C200 ${f1(328 + m)} 160 ${f1(328 + m)} 146 ${f1(334 + m)} C124 338 108 318 100 288Z`;
    g += P(B, h[0], 'none', 0, `opacity="${.34 * o.stub}"`) + `<clipPath id="stb"><path d="${B}"/></clipPath><g clip-path="url(#stb)"><g opacity="${o.stub}">` + fuzz(620, [98, 286, 262, 402], x => 1.57 - (x - 180) / 160, 6, [h[0], h[3], h[1]], .9) + '</g></g>' + P(`M150 ${f1(350 + m)} C162 ${f1(340 + m)} 198 ${f1(340 + m)} 210 ${f1(350 + m)} C198 ${f1(364 + m)} 162 ${f1(364 + m)} 150 ${f1(350 + m)}Z`, sk[0], 'none'); }
  g += `<g transform="translate(0 ${f1(m)})">` + P('M154 350 C166 345 174 343 180 346 C186 343 194 345 206 350 C194 352 166 352 154 350Z', '#b96a52', 'none') + P('M154 350 C166 352 194 352 206 350 C198 362 162 362 154 350Z', '#cb7d63', 'none') + P('M152 350 C166 353 194 353 208 350', 'none', '#6b2f20', 1.9) + P('M168 366 C176 369 184 369 192 366', 'none', sk[2], 1.4) + '</g>';
  const my = 341 + m;
  if (o.mus === 'thin') for (const s of [1, -1]) g += P(`M${180 + s * 4} ${f1(my + 1)} C${180 + s * 14} ${f1(my - 3)} ${180 + s * 24} ${f1(my + 1)} ${180 + s * 34} ${f1(my + 6)}`, 'none', h[3], 2);
  if (o.mus === 'thick') { seed(8); const B = `M180 ${f1(my - 8)} C196 ${f1(my - 15)} 216 ${f1(my - 4)} 226 ${f1(my + 12)} C212 ${f1(my + 14)} 194 ${f1(my + 10)} 180 ${f1(my + 6)} C166 ${f1(my + 10)} 148 ${f1(my + 14)} 134 ${f1(my + 12)} C144 ${f1(my - 4)} 164 ${f1(my - 15)} 180 ${f1(my - 8)}Z`;
    g += P(B, h[0], h[3], 1.4) + `<clipPath id="mst"><path d="${B}"/></clipPath><g clip-path="url(#mst)">` + fuzz(170, [134, my - 14, 226, my + 14], x => 1.57 - (x - 180) / 42, 10, [h[1], h[2], h[3]], 1.1) + '</g>'; }
  if (HS === 'curtain') { seed(5); for (const s of [1, -1]) g += `<g transform="translate(180 0) scale(${s} 1)">` + mass('M0 126 C46 104 96 132 103 194 C105 224 102 252 92 274', 'M0 172 C34 180 68 200 82 226 C86 244 87 258 90 273', 60, h, 2.3) + '</g>'; g += P('M180 126 L180 178', 'none', sk[1], 2.6); }
  if (HS === 'part') { seed(6); g += mass('M222 134 C262 126 284 156 284 206 C284 232 278 248 270 262', 'M222 176 C244 182 260 198 264 222 C265 236 266 248 268 260', 40, h, 2.2) + mass('M224 136 C190 82 96 94 76 176 C70 214 76 240 88 264', 'M222 178 C186 206 128 184 100 224 C94 236 92 250 90 263', 80, h, 2.6);
    for (let i = 0; i < 9; i++) g += lock(150 - i * 7, 190 + i * 3, 2.5 - i * .06, R(18, 28), 4, 5, h[i % 3], h[3]); }
  if (HS === 'wavy') { seed(14); for (const s of [1, -1]) g += P(s > 0 ? 'M254 190 C280 200 280 240 268 276 C262 270 260 240 246 206Z' : 'M106 190 C80 200 80 240 92 276 C98 270 100 240 114 206Z', h[0], h[3], 1.4);
    g += P('M88 218 C72 150 116 106 184 104 C250 106 288 150 272 218 C258 196 236 190 214 194 C190 206 160 200 140 190 C116 192 102 200 88 218Z', h[0], h[3], 2);
    for (let i = 0; i < 150; i++) { const u = R(-1, 1), v = i / 150, top = 210 - 104 * Math.sqrt(1 - .86 * u * u); g += lock(180 + u * 82, mix(top + 2, 188, v), 1.57 - u * 1.1 + R(-.7, .7), R(20, 34), R(3.5, 6), R(-13, 13), h[Math.floor(R(0, 2.6))], h[3]); }
    for (let i = 0; i < 12; i++) { const u = -1 + i / 5.5; g += lock(180 + u * 74, 190, 1.57 + .3 * Math.sin(i * 2.1), R(22, 36), 5, i % 2 ? 10 : -10, h[i % 3], h[3]); } }
  if (HS !== 'crop') return g;
  // hair: short sides + textured top
  seed(5);
  for (const s of [1, -1]) { const d = s > 0 ? 'M250 190 C274 196 276 230 268 262 C264 262 260 256 260 246 C260 226 256 214 246 206Z' : 'M110 190 C86 196 84 230 92 262 C96 262 100 256 100 246 C100 226 104 214 114 206Z';
    g += P(d, h[0], h[3], 1.4) + `<clipPath id="k${s + 1}"><path d="${d}"/></clipPath><g clip-path="url(#k${s + 1})">` + fuzz(200, s > 0 ? [246, 190, 276, 262] : [84, 190, 114, 262], () => 1.57, 8, [h[1], h[2]], .9) + '</g>'; }
  g += P('M94 212 C82 160 120 120 182 118 C244 118 280 160 266 212 C254 196 240 200 220 192 C196 202 160 196 138 194 C118 200 104 200 94 212Z', h[0], h[3], 2);
  const L = []; for (let i = 0; i < 340; i++) L.push([R(-1, 1), R()]); L.sort((a, b) => a[1] - b[1]);
  L.forEach(([u, v]) => { const top = 212 - 94 * Math.sqrt(1 - .86 * u * u), x = 180 + u * 78, y = mix(top + 1, 192, v); g += lock(x, y, Math.PI / 2 - u * .75 + R(-.35, .35) + .25, R(13, 24), R(2, 3.8), R(-5, 5), h[Math.floor(R(0, 2.6))], h[3]); });
  for (let i = 0; i < 26; i++) { const u = -1 + i / 12.5; g += lock(180 + u * 76, 192 + 4 * Math.abs(u), Math.PI / 2 - u * .3 + .3 + R(-.2, .2), R(14, 24), 4.5, R(-4, 4), h[i % 2], h[3]); }
  for (let i = 0; i < 24; i++) { const u = -.96 + i / 12.5, yy = 214 - 94 * Math.sqrt(1 - .86 * u * u); g += lock(180 + u * 80, yy, -Math.PI / 2 + u * 1.1 + R(-.25, .25), R(9, 16), 4.5, R(-3, 3), h[i % 2], h[3]); }
  return g;
}
const shirtF = c => P('M-6 650 L-6 512 C40 482 80 470 106 456 C122 500 238 500 254 456 C280 470 320 482 366 512 L366 650Z', c, INK, 2) + P('M106 456 C122 500 238 500 254 456 M98 460 C116 514 244 514 262 460', 'none', INK, 1.5) + P('M40 520 C52 560 54 600 50 640 M318 520 C306 560 304 600 308 640 M120 560 C130 590 130 616 126 640', 'none', '#00000044', 3);
const shirtS = c => P('M20 650 C22 570 48 510 94 474 C112 500 170 508 198 474 C240 490 290 520 306 650Z', c, INK, 2) + P('M94 474 C112 500 170 508 198 474 M84 482 C106 516 176 520 207 480', 'none', INK, 1.5) + P('M92 530 C82 570 80 610 84 640 M240 530 C252 570 256 610 254 640', 'none', '#00000044', 3);
const cross = (x, y) => `<circle cx="${x}" cy="${y}" r="24" fill="#f0453f" stroke="#111" stroke-width="3"/><path d="M${x - 9} ${y - 9}l18 18m0 -18l-18 18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
const spark = (x, y, r) => P(`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`, '#fff', '#111', 1.6);

const grp = (x, y, s, r, g, o = 1) => o <= 0 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s.toFixed(3)})"${o < 1 ? ` opacity="${o.toFixed(2)}"` : ''}>${g}</g>`;
const box = (x, y, w, h, r, f, st = INK, sw = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`;
const razor = () => P('M-7 14 C-12 60 -10 110 -6 150 C-2 158 6 158 9 150 C12 110 12 60 7 14Z', '#e08a2e') + P('M-3 40 C-5 80 -4 110 -2 140', 'none', '#ffd19a', 3) + box(-6, -2, 12, 20, 3, '#3a3f4a') + box(-32, -20, 64, 20, 5, '#4d5563') + [-14, -9, -4].map(y => P(`M-26 ${y}H26`, 'none', '#e8eef2', 2.6)).join('');
const comb = () => { let g = box(-70, -16, 140, 15, 5, '#2b2b30', '#111'); for (let i = 0; i < 24; i++) g += P(`M${-66 + i * 5.7} -2V22`, 'none', '#2b2b30', 2.8); return g + P('M-62 -11H62', 'none', '#6a6a74', 2); };
const phone = () => box(-32, -62, 64, 124, 11, '#1d2026', '#0b0c0f', 2.5) + box(-27, -57, 54, 114, 7, '#2a2f38', 'none', 0) + P('M-24 40 L18 -54 L27 -54 L27 -30 L-8 54 L-24 54Z', '#ffffff18', 'none') + '<circle cx="0" cy="-50" r="4" fill="#0b0c0f"/><circle cx="1" cy="-51" r="1.4" fill="#7fb2ff"/>';
function glassesF(k) { let g = '';
  // glasses
  if (k === 'tiny') g += P('M124 266 C124 256 134 256 143 256 C154 256 160 260 160 267 C160 277 150 280 142 280 C130 280 124 276 124 266Z M200 267 C200 260 206 256 217 256 C226 256 236 256 236 266 C236 276 230 280 218 280 C210 280 200 277 200 267Z M160 266 C170 260 190 260 200 266 M124 264 L98 260 M236 264 L262 260', '#ffffff22', '#2b2b30', 2.2);
  if (k === 'big') { const p = 'M108 246 L164 246 C170 246 171 252 170 262 C168 286 160 298 142 298 C120 298 110 290 107 266Z'; for (const s of [1, -1]) g += `<g transform="translate(180 0) scale(${s} 1) translate(-180 0)">` + P(p, '#dff1ff33', '#17171b', 7) + P('M116 262 L130 252 M118 274 L142 253', 'none', '#ffffffaa', 2.4) + P('M107 254 L95 252', 'none', '#17171b', 6) + '</g>'; g += P('M170 258 C176 253 184 253 190 258', 'none', '#17171b', 6); }
  return g; }
