window.__panel = function (svg, t) {
  var i = 0; while (i < SH.length - 1 && SH[i + 1].a <= t) i++;
  var h = SH[i], u = Math.max(0, t - h.a), d = Math.max(.5, (i + 1 < SH.length ? SH[i + 1].a : L(LN.length)) - h.a), c = h.cam(u, d);
  svg.innerHTML = DEFS + '<g transform="translate(320 522) scale(' + (c[2] * 1.187).toFixed(4) + ') translate(' + f(-c[0] + 5 * Math.sin(t)) + ' ' + f(-c[1] + 4 * Math.cos(t * 1.1)) + ')">' + h.draw(u, d, t) + '</g>' + '<rect width="640" height="1045" filter="url(#paperN)"/>';
  return i;
};
