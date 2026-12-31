// Semi-realistic flat faces (360x640 world). Pure functions returning SVG strings.
let _s = 7; const seed = s => { _s = s; };
const R = (a = 0, b = 1) => { _s = (_s * 16807) % 2147483647; return a + (b - a) * (_s / 2147483647); };
const f1 = n => n.toFixed(1), mix = (a, b, k) => a + (b - a) * k;
const INK = '#2a1a14';
const P = (d, fill = 'none', st = INK, w = 1.6, x = '') => `<path d="${d}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const SK = { a: ['#efb98f', '#d99a6e', '#c27f56'], b: ['#e3a878', '#c98a5b', '#a96c43'] };
const HAIR = { br: ['#3b2820', '#5b4032', '#7a5a46', '#1e130f'], bk: ['#1f1c1f', '#34303a', '#4e4957', '#0d0b0d'] };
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

// side view, facing right. o.nose 0..1, o.beard 0..1
function side(o = {}) {
  const n = o.nose || 0, b = o.beard || 0, sk = SK[o.skin || 'a'], h = HAIR[o.hair || 'br'];
  const tx = 279 + 58 * n, ty = 303 + 10 * n, up = 262 - 6 * n;
  const face = `M222 168 C240 186 250 206 251 226 C252 236 246 242 247 250 C${f1(252 + 26 * n)} ${f1(up - 8 * n)} ${f1(tx - 6)} ${f1(ty - 26)} ${f1(tx)} ${f1(ty - 6)} C${f1(tx + 3)} ${f1(ty + 5)} ${f1(tx - 8)} ${f1(ty + 10)} ${f1(tx - 14)} ${f1(ty + 8)} C${f1(mix(262, 278, n))} ${f1(315 + 5 * n)} 257 316 257 321 C258 327 268 328 269 333 C269 337 262 338 259 339 C264 341 268 344 266 349 C264 354 256 354 256 360 C258 367 264 374 260 385 C255 397 238 400 226 398`;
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
  // fade on the side of the head
  const sideP = 'M222 168 C210 200 196 214 190 232 C190 256 186 276 180 288 L170 286 C170 262 158 246 142 250 C126 256 124 290 136 312 L112 362 C104 380 98 388 92 384 C66 350 54 300 58 250 C62 190 120 140 180 146Z';
  seed(11);
  g += `<mask id="fm"><rect x="40" y="120" width="200" height="290" fill="url(#fade)"/></mask><clipPath id="sc"><path d="${sideP}"/></clipPath><g clip-path="url(#sc)"><g mask="url(#fm)"><path d="${sideP}" fill="${h[0]}"/>${fuzz(900, [54, 150, 200, 390], (x, y) => 1.7 + (x - 120) / 260, 8, [h[1], h[3], h[2], h[3]])}</g></g>`;
  // ear
  g += P('M138 262 C140 242 168 240 170 262 C171 278 162 284 160 298 C157 312 142 312 140 298Z', sk[0], INK, 1.7) + P('M145 266 C147 252 163 252 163 265 C163 275 154 278 154 288 C152 296 147 296 146 291 M151 268 C152 262 158 262 157 268 C156 274 150 276 149 282', 'none', sk[2], 1.7);
  // beard
  if (b > 0) {
    const d = 9 * b, B = `M172 284 C176 300 178 322 190 334 C204 344 222 330 236 325 C246 321 254 319 259 320 C266 324 271 328 271 332 C262 331 250 334 240 344 C246 350 254 353 257 357 C264 366 ${f1(268 + d)} 380 ${f1(264 + d)} ${f1(392 + d)} C250 ${f1(410 + d)} 222 ${f1(408 + d)} 206 ${f1(400 + d)} C186 392 170 372 166 340 C163 316 162 304 162 294Z`;
    g += `<g opacity="${Math.min(1, b * 1.6)}">` + P(B, h[0], h[3], 1.4) + `<clipPath id="bc"><path d="${B}"/></clipPath><g clip-path="url(#bc)">` + fuzz(650, [158, 284, 280, 416], (x, y) => 1.5 - (x - 170) / 130, 10, [h[1], h[2], h[3]], 1) + '</g>';
    for (let i = 0; i < 46; i++) { const k = i / 45, x = mix(172, 262 + d, k), y = 374 + 30 * Math.sin(k * 2.3) + d; g += strand(x, y, 1.3 - k * .7, R(6, 11), 1, h[0], 1.3); }
    g += '</g>';
  }
  // top hair: textured, swept forward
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
  const w = o.wide || 0, sk = SK[o.skin || 'b'], h = HAIR[o.hair || 'bk'];
  const face = 'M98 226 C98 180 130 160 180 160 C230 160 262 180 262 226 C264 262 262 300 250 336 C240 362 206 398 180 398 C154 398 120 362 110 336 C98 300 96 262 98 226Z';
  let g = P('M126 330 C128 400 124 440 96 465 L96 540 L264 540 L264 465 C236 440 232 400 234 330Z', sk[0], INK, 2) + P('M126 348 C146 396 164 414 180 414 C196 414 214 396 234 348 L233 400 C212 436 148 436 127 400Z', sk[1], 'none')
    + P('M146 432 C152 452 160 466 170 476 M214 432 C208 452 200 466 190 476', 'none', sk[2], 1.4);
  for (const s of [1, -1]) g += `<g transform="translate(180 0) scale(${s} 1)">` + P('M80 254 C92 236 106 246 102 270 C100 292 94 312 82 310 C78 300 76 270 80 254Z', sk[0], INK, 1.8) + P('M86 262 C92 252 98 256 96 270 C94 284 90 294 86 300 M88 276 c4 -2 4 6 0 10', 'none', sk[2], 1.6) + '</g>';
  g += P(face, sk[0], INK, 2) + el(180, 205, 46, 26, 'hi');
  for (const s of [1, -1]) g += `<g transform="translate(180 0) scale(${s} 1)">` + el(60, 334, 20, 44, 'sh', 22) + el(46, 304, 20, 13, 'hi', -15) + el(22, 262, 13, 17, 'sh')
    + P('M17 270 C24 257 46 254 58 266 C48 278 28 280 17 270Z', '#fbf4ec', INK, .9) + `<circle cx="37" cy="267" r="8.6" fill="#5a3520"/><circle cx="37" cy="267" r="4" fill="#160c08"/><circle cx="${s > 0 ? 40 : 34}" cy="263.5" r="2" fill="#fff"/>`
    + P('M16 270 C24 256 46 252 60 265 C46 257 28 259 18 271Z', INK, INK, 2) + P('M22 254 C34 247 48 249 57 257', 'none', sk[2], 1.2) + P('M26 281 C36 285 48 282 54 276', 'none', sk[2], 1)
    + P('M13 249 C28 238 50 234 66 247 C50 243 30 247 15 256Z', h[0], h[3], 1.2) + '</g>';
  // nose
  const nw = mix(17, 40, w), nh = mix(9, 17, w), ny = 322;
  g += el(180, ny - 4, nw + 12, nh + 12, 'sh') + el(180, ny - nh - 1, nw * .55, nh * .8, 'hi') + P(`M170 274 C167 292 ${f1(172 - 6 * w)} 302 ${f1(171 - 6 * w)} 308`, 'none', sk[2], 1.4);
  g += P(`M${f1(180 - nw + 3)} ${ny - nh} C${f1(180 - nw - 5)} ${ny - nh + 5} ${f1(180 - nw - 3)} ${ny + 5} ${f1(180 - nw + 7)} ${ny + 3} C${f1(180 - nw * .4)} ${ny - 1} ${f1(180 - nw * .25)} ${ny + 7} 180 ${ny + 7} C${f1(180 + nw * .25)} ${ny + 7} ${f1(180 + nw * .4)} ${ny - 1} ${f1(180 + nw - 7)} ${ny + 3} C${f1(180 + nw + 3)} ${ny + 5} ${f1(180 + nw + 5)} ${ny - nh + 5} ${f1(180 + nw - 3)} ${ny - nh}`, 'none', '#6d3a25', 2);
  for (const s of [1, -1]) g += `<ellipse cx="${f1(180 + s * nw * .55)}" cy="${ny + 1}" rx="${f1(nw * .22)}" ry="${f1(2.2 + 1.6 * w)}" fill="#5a2a1b"/>`;
  // mouth
  const m = 6 * w;
  g += `<g transform="translate(0 ${m})">` + P('M154 350 C166 345 174 343 180 346 C186 343 194 345 206 350 C194 352 166 352 154 350Z', '#b96a52', 'none') + P('M154 350 C166 352 194 352 206 350 C198 362 162 362 154 350Z', '#cb7d63', 'none') + P('M152 350 C166 353 194 353 208 350', 'none', '#6b2f20', 1.9) + P('M168 366 C176 369 184 369 192 366', 'none', sk[2], 1.4) + '</g>';
  // hair: short sides + textured top
  seed(5);
  for (const s of [1, -1]) { const d = s > 0 ? 'M250 190 C274 196 276 230 268 262 C264 262 260 256 260 246 C260 226 256 214 246 206Z' : 'M110 190 C86 196 84 230 92 262 C96 262 100 256 100 246 C100 226 104 214 114 206Z';
    g += P(d, h[0], h[3], 1.4) + `<clipPath id="k${s + 1}"><path d="${d}"/></clipPath><g clip-path="url(#k${s + 1})">` + fuzz(200, s > 0 ? [246, 190, 276, 262] : [84, 190, 114, 262], () => 1.57, 8, [h[1], h[2]], .9) + '</g>'; }
  g += P('M94 212 C82 160 120 120 182 118 C244 118 280 160 266 212 C254 196 240 200 220 192 C196 202 160 196 138 194 C118 200 104 200 94 212Z', h[0], h[3], 2);
  const L = []; for (let i = 0; i < 340; i++) L.push([R(-1, 1), R()]); L.sort((a, b) => a[1] - b[1]);
  L.forEach(([u, v]) => { const top = 212 - 94 * Math.sqrt(1 - .86 * u * u), x = 180 + u * 78, y = mix(top + 1, 192, v); g += lock(x, y, Math.PI / 2 - u * .75 + R(-.35, .35) + .25, R(13, 24), R(2, 3.8), R(-5, 5), h[Math.floor(R(0, 2.6))], h[3]); });
  for (let i = 0; i < 26; i++) { const u = -1 + i / 12.5; g += lock(180 + u * 76, 192 + 4 * Math.abs(u), Math.PI / 2 - u * .3 + .3 + R(-.2, .2), R(14, 24), 4.5, R(-4, 4), h[i % 2], h[3]); }
  for (let i = 0; i < 24; i++) { const u = -.96 + i / 12.5, yy = 214 - 94 * Math.sqrt(1 - .86 * u * u); g += lock(180 + u * 80, yy, -Math.PI / 2 + u * 1.1 + R(-.25, .25), R(9, 16), 4.5, R(-3, 3), h[i % 2], h[3]); }
  // glasses
  if (o.glasses === 'tiny') g += P('M124 266 C124 256 134 256 143 256 C154 256 160 260 160 267 C160 277 150 280 142 280 C130 280 124 276 124 266Z M200 267 C200 260 206 256 217 256 C226 256 236 256 236 266 C236 276 230 280 218 280 C210 280 200 277 200 267Z M160 266 C170 260 190 260 200 266 M124 264 L98 260 M236 264 L262 260', '#ffffff22', '#2b2b30', 2.2);
  if (o.glasses === 'big') { const p = 'M108 246 L164 246 C170 246 171 252 170 262 C168 286 160 298 142 298 C120 298 110 290 107 266Z'; for (const s of [1, -1]) g += `<g transform="translate(180 0) scale(${s} 1) translate(-180 0)">` + P(p, '#dff1ff33', '#17171b', 7) + P('M116 262 L130 252 M118 274 L142 253', 'none', '#ffffffaa', 2.4) + P('M107 254 L95 252', 'none', '#17171b', 6) + '</g>'; g += P('M170 258 C176 253 184 253 190 258', 'none', '#17171b', 6); }
  return g;
}
const shirtF = c => P('M-6 650 L-6 512 C40 482 80 470 106 456 C122 500 238 500 254 456 C280 470 320 482 366 512 L366 650Z', c, INK, 2) + P('M106 456 C122 500 238 500 254 456 M98 460 C116 514 244 514 262 460', 'none', INK, 1.5) + P('M40 520 C52 560 54 600 50 640 M318 520 C306 560 304 600 308 640 M120 560 C130 590 130 616 126 640', 'none', '#00000044', 3);
const shirtS = c => P('M20 650 C22 570 48 510 94 474 C112 500 170 508 198 474 C240 490 290 520 306 650Z', c, INK, 2) + P('M94 474 C112 500 170 508 198 474 M84 482 C106 516 176 520 207 480', 'none', INK, 1.5) + P('M92 530 C82 570 80 610 84 640 M240 530 C252 570 256 610 254 640', 'none', '#00000044', 3);
const pill = (t, ok, fs = 25) => `<foreignObject x="0" y="38" width="360" height="70"><div class="pw"><span class="pill ${ok ? 'ok' : ''}" style="font-size:${fs}px">${t}</span></div></foreignObject>`;
const cap = ws => `<foreignObject x="0" y="520" width="360" height="60"><div class="pw"><span class="cap">${ws}</span></div></foreignObject>`;
const cross = (x, y) => `<circle cx="${x}" cy="${y}" r="24" fill="#f0453f" stroke="#111" stroke-width="3"/><path d="M${x - 9} ${y - 9}l18 18m0 -18l-18 18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
const spark = (x, y, r) => P(`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`, '#fff', '#111', 1.6);
