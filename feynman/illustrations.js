/* Draw the three covers from orbits, dipole field lines and a polar plot.
   These decorative views use the same warm, dark sky as the home page. */
const FeynmanCovers = (() => {
  const tau = 2 * Math.PI;
  const f = n => n.toFixed(1);
  const pt = (x, y) => f(x) + ' ' + f(y);
  const dot = (x, y, r, color, o = 1) => '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="' + color + '" opacity="' + o + '"/>';
  const trace = (fn, count = 100) => Array.from({ length: count + 1 }, (_, i) => (i === 0 ? 'M' : 'L') + fn(i / count)).join('');
  const line = (d, color, opacity, weight = 1, attr = '') =>
    '<path d="' + d + '" stroke="' + color + '" stroke-width="' + weight + '" opacity="' + f(opacity) + '" fill="none" ' + attr + '/>';
  function gradient(id, c, r) {
    return '<radialGradient id="' + id + '"><stop stop-color="' + c + '" stop-opacity="' + r +
      '"/><stop offset=".35" stop-color="' + c + '" stop-opacity="' + (.32 * r) +
      '"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>';
  }
  function glow(x, y, r, id) {
    return dot(x, y, r, 'url(#' + id + ')');
  }
  function orbits() {
    let result = '<g transform="translate(153 111) rotate(-19)">';
    const c = '#ffaf58';
    const planet = (a, e, t) => [a * (Math.cos(t) + e), .415 * a * Math.sqrt(1 - e * e) * Math.sin(t)];
    for (const [i, a] of [43, 85, 130, 176, 221, 274].entries()) {
      const e = .19;
      const t = [.6, 3.33, 4.52, .92, 2.43, 5.63][i];
      const curve = trace(u => pt(...planet(a, e, tau * u)), 140);
      result += line(curve, c, .37);
      result += line(trace(u => pt(...planet(a, e, t - u * 1.16))), '#ffca85', .78, 1.3);
      const [x, y] = planet(a, e, t);
      result += glow(x, y, 14, 'fl-amber') + dot(x, y, i === 3 ? 5.2 : 2.7, '#ffe5b9');
      if (i === 3) result += line('M0 0L' + pt(x, y), c, .5, .9, 'stroke-dasharray="3 5"');
    }
    result += glow(0, 0, 95, 'fl-amber') + glow(0, 0, 39, 'fl-amber');
    for (let i = 0; i < 12; i++) result += dot(0, 0, 22 - i * .9, '#ffc16f', .09);
    return result + dot(0, 0, 11, '#ffedbc') + dot(-2, -1, 8, '#fff7df') + '</g>';
  }
  function field() {
    // Integrate unit tangents to E for two equal, opposite point charges.
    let result = '<g transform="translate(195 104) rotate(16)">';
    const a = 70;
    for (let j = 1; j < 22; j++) {
      const t = j * Math.PI / 22;
      let x = -a + 5 * Math.cos(t), y = 5 * Math.sin(t);
      const points = [[x, y]];
      for (let n = 0; n < 180 && x < 0 && y < 179 && x > -256; n++) {
        const p = Math.hypot(x + a, y) ** -3;
        const q = Math.hypot(x - a, y) ** -3;
        const u = (x + a) * p - (x - a) * q, v = y * (p - q);
        const ds = 2.5 / Math.hypot(u, v);
        x += u * ds;
        y += v * ds;
        points.push([Math.min(0, x), y]);
      }
      for (const sign of [-1, 1]) {
        const left = points.map(([x, y]) => pt(x, sign * y));
        const right = points.map(([x, y]) => pt(-x, sign * y));
        result += line('M' + left.join('L'), '#7accff', j % 3 === 0 ? .85 : .5, 1.05);
        result += line('M' + right.join('L'), '#6fd9e6', j % 3 === 0 ? .85 : .5, 1.05);
      }
    }
    for (const x of [-a, a]) {
      result += glow(x, 0, 77, x < 0 ? 'fl-azure' : 'fl-aqua') + glow(x, 0, 31, 'fl-azure');
      result += dot(x, 0, 11, '#d6f7ff') + line('M' + pt(x - 5, 0) + 'h10' + (x < 0 ? 'm-5 -5v10' : ''), '#0c4555', 1, 1.9);
    }
    return result + '</g>';
  }
  function orbital() {
    let result = '<g transform="translate(195 103) rotate(-18)">';
    for (let j = -1; j <= 1; j += 2) {
      for (let i = 0; i <= 24; i++) {
        const a = i * Math.PI / 24;
        const d = trace(t => {
          const th = (t - .5) * Math.PI;
          const r = 141 * Math.cos(th) ** 1.6;
          return pt(j * r * Math.cos(th) + .49 * r * Math.sin(th) * Math.sin(a),
            r * Math.sin(th) * Math.cos(a));
        }, 50);
        result += line(d, j < 0 ? '#c39bff' : '#a295ff', .22 + .52 * Math.cos(a) ** 6, .85);
      }
      for (let i = 1; i < 16; i++) {
        const t = i / 16 * Math.PI / 2;
        const r = 141 * Math.cos(t) ** 1.6;
        const d = trace(u => pt(j * r * Math.cos(t) + .49 * r * Math.sin(t) * Math.sin(tau * u),
          r * Math.sin(t) * Math.cos(tau * u)), 60);
        result += line(d, '#debfff', .38, .9);
      }
      result += glow(j * 68, 0, 89, 'fl-lilac');
    }
    return result + glow(0, 0, 35, 'fl-lilac') + dot(0, 0, 4, '#fff4ff') + '</g>';
  }
  return function cover(volume) {
    let seed = volume * 23;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const stars = Array.from({ length: 138 }, () => dot(390 * random(), 210 * random(), f(.2 + .8 * random()), '#eef3ff', f(random() * .7))).join('');
    const defs = [gradient('fl-amber', '#ff8021', .72),
      gradient('fl-azure', '#377dff', .83) + gradient('fl-aqua', '#00d7eb', .78),
      gradient('fl-lilac', '#ac6fff', .47)][volume - 1];
    return '<svg class="fl-cover" viewBox="0 0 390 210" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs>' +
      defs + '</defs>' + stars + [orbits, field, orbital][volume - 1]() + '</svg>';
  };
})();
