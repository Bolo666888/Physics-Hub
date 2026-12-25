/* global FeynmanModels */
'use strict';
FeynmanModels.register(1, ({
  chart, line, circle, box, path, label, arrow, trace, repeat,
  fmt, rad, cos, sin, sqrt, PI, exp, abs, hypot, gold, blue, violet, pale, edge, paper, white
}) => {
  function gas(width, v, t) {
    const x = 26 + 183 * v, stride = sqrt(t / 300) * 10;
    const particles = repeat(28, i => {
      const xx = 39 + (x - 52) * ((i * .381966 + .5) % 1);
      const yy = 53 + ((i + 2) * 102.173 + 11 * sin(i * 15.95)) % 154;
      const angle = i * 2.74;
      return line(xx, yy, xx - stride * cos(angle), yy - stride * sin(angle), '#ffbe8266', 2) +
        circle(xx, yy, 3.3, gold);
    });
    return box(26, 37, 384, 185, '#101d30', edge, 6) +
      box(x, 39, 408 - x, 181, paper) + particles +
      box(x, 39, 14, 181, blue) + box(x + 12, 121, 482 - x, 17, '#7db1cc') +
      line(494, 88, 494, 172, blue, 10) +
      line(27, 19, x, 19, blue) + line(27, 14, 27, 24, blue) + line(x, 14, x, 24, blue) +
      label((x + 26) / 2, 246, fmt(v) + ' L', blue) +
      arrow(x - 3, 85, x + 22 + 24 * t / (300 * v), 85, gold) +
      arrow(x - 3, 174, x + 22 + 24 * t / (300 * v), 174, gold);
  }
  function slope(w, h) {
    const y = 213 - h * 39, x = 444 - h * 90;
    const cart = `<g transform="translate(${x} ${y}) rotate(23.43)">` +
      box(-22, -30, 44, 21, gold) + circle(-13, -6, 5, paper, gold, 2) +
      circle(13, -6, 5, paper, gold, 2) + '</g>';
    return line(20, 213, 515, 213) + line(84, 57, 444, 213, white, 2) +
      line(30, 57, 84, 57, edge, 1, '4 4') + line(30, y, x, y, edge, 1, '4 4') +
      line(33, 213, 33, y, blue, 3) + cart +
      label(35, 240, '0 m', pale) + label(35, 42, '4 m', pale) +
      label(321, 42, 'Potential', blue) + label(449, 42, 'Kinetic', gold) +
      box(267, 55, 224, 17, paper, edge) + box(267, 55, 56 * h, 17, blue) +
      box(267 + 56 * h, 55, 56 * (4 - h), 17, gold);
  }
  function walk(w, steps, p) {
    const weights = [(1 - p) ** steps];
    for (let i = 1; i <= steps; i++)
      weights.push(weights[i - 1] * p / (1 - p) * (steps - i + 1) / i);
    const x = i => 270 + i * 8.75;
    const bars = repeat(weights.length, i => {
      const h = 340 * weights[i];
      return box(x(2 * i - steps) - 6.5, 211 - h, 13, h, gold, 'none', Math.min(2, h / 2));
    });
    const ticks = repeat(7, i => label(x(8 * i - 24), 233, fmt(8 * i - 24), pale));
    const m = x(steps * (2 * p - 1));
    return line(47, 41, 47, 211) + line(47, 211, 496, 211) +
      label(39, 47, '½', pale, 'end') + label(39, 216, '0', pale, 'end') +
      label(47, 25, 'Probability', pale, 'start') + label(490, 25, 'Mean', blue, 'end') +
      line(47, 41, 496, 41, '#253650', 1) + bars + ticks +
      line(m, 41, m, 211, blue, 2.5, '6 5') + label(270, 253, 'Position in steps', white);
  }
  const cartVelocity = (t, b) => 6 / b * (1 - exp(-b * t / 2));
  const gamma = b => 1 / sqrt(1 - b * b);
  const damped = a => sqrt(16 - a * a);
  function lowpass(t, tau, n) {
    const w = n * PI * .1;
    return cos(w * t - Math.atan(w * tau)) / hypot(1, w * tau);
  }
  const grating = (x, n) => abs(sin(PI * x)) < 1e-10 ? 1 : (sin(n * PI * x) / (n * sin(PI * x))) ** 2;
  const oscillatorDen = (x, b) => (1 - x * x) ** 2 + (b * x) ** 2;
  const level = x => x < 0 ? .2 : 1;
  const scaleHeight = t => 8.314 * t / (.028 * 9.8 * 1000);
  const reactionRate = (t, e) => exp(1000 * e / 8.314 * (1 / 300 - 1 / t));
  const density = (x, t) => exp(-x * x / (4 * t)) / sqrt(4 * PI * t);
  const vaporPressure = t => 101.325 * exp(40700 / 8.314 * (1 / 373.15 - 1 / (t + 273.15)));
  function fourierSum(x, n) {
    let y = 0;
    for (let i = 1; i < 2 * n; i += 2) y += sin(i * x * rad) / i;
    return 4 * y / PI;
  }
  return {
    1: {
      title: 'A gas behind a movable piston',
      description: 'Halve the volume with the temperature fixed. Then restore the volume and double the absolute temperature. Compare the pressure readings. Each dot represents many molecules.',
      controls: [['Volume', 'L', .5, 2, .05, 1], ['Temperature', 'K', 150, 600, 10, 300]],
      draw: gas,
      readings: (v, t) => [['Pressure', t / (3 * v), 'kPa'], ['Relative speed', sqrt(t / 300), '×'], ['Pressure × volume', t / 3, 'J']]
    },
    2: chart('When does a wave fit between atoms?',
      'An electron starts at rest. Increase the accelerating voltage and watch the wavelength shrink. The dashed line marks a spacing of 0.2 nm.',
      ['Voltage', 'V', 10, 250, 1, 100], ['Wavelength', 'nm', 0, .4], u => 1.22643 / sqrt(u),
      { compare: ['Atomic spacing', () => .2], extra: u => [['Energy gained', u, 'eV']] }),
    3: chart('How large can a cell grow?',
      'Compare the supply across a spherical surface with the use throughout the interior. The curves meet when every unit entering the cell is consumed.',
      ['Radius', 'μm', 0, 6, .1, 3], ['Supply rate', 'units/s', 0, 960], r => 4 * PI * r ** 2,
      { axis: 'Rate', compare: ['Use rate', r => 4 / 3 * PI * r ** 3], extra: r => [['Net rate', 4 * PI * r ** 2 * (1 - r / 3), 'units/s']] }),
    4: {
      title: 'Follow 80 joules down the track',
      description: 'Slide a 2 kg cart along a frictionless ramp. The top bar divides its mechanical energy into two parts. Use g = 10 m/s² and ignore wheel rotation.',
      controls: [['Height above bottom', 'm', 0, 4, .05, 2.5]],
      draw: slope,
      readings: h => [['Kinetic energy', 20 * (4 - h), 'J'], ['Potential energy', 20 * h, 'J'], ['Speed', sqrt(20 * (4 - h)), 'm/s']]
    },
    5: chart('A ruler made of light',
      'Change the round-trip time. The solid line is the distance to the reflector. The dashed line counts the entire path traveled by the pulse in vacuum.',
      ['Round trip', 'μs', 0, 20, .1, 10], ['Range', 'km', 0, 6],
      t => .149896229 * t, { axis: 'Distance', compare: ['Full path', t => .299792458 * t] }),
    6: {
      title: 'Where will the walker finish?',
      description: 'Each bar gives the chance of ending at a particular position. Add a single step and watch which positions become possible. Move the probability away from 0.5 to bias the walk.',
      controls: [['Steps', '', 4, 24, 1, 12], ['Chance of going right', '', .2, .8, .05, .5]],
      draw: walk,
      readings: (n, p) => [['Mean position', n * (2 * p - 1), 'steps'], ['Standard deviation', 2 * sqrt(n * p * (1 - p)), 'steps']]
    },
    7: chart('Build a miniature solar system',
      'Place a light planet in a circular orbit around a star. Scale the radius in Earth–Sun distances and the star’s mass in solar masses.',
      ['Orbital radius', 'AU', .5, 4.5, .05, 1], ['Period', 'years', 0, 14], (r, m) => sqrt(r ** 3 / m),
      { controls: [['Star mass', 'suns', .5, 2, .1, 1]], extra: (r, m) => [['Speed', 29.78 * sqrt(m / r), 'km/s'], ['T² / r³', 1 / m, 'yr²/AU³']] }),
    8: chart('Find the turning point',
      'Follow a cart that starts at the origin. The slope tells you its velocity. Look for the point where the velocity changes sign while the acceleration remains constant.',
      ['Time', 's', 0, 6, .05, 1.5], ['Position', 'm', 0, 10], t => 6 * t - t ** 2,
      { extra: t => [['Velocity', 6 - 2 * t, 'm/s'], ['Distance traveled', t < 3 ? 6 * t - t ** 2 : 18 - 6 * t + t ** 2, 'm']] }),
    9: chart('A cart with a force that fades',
      'A 2 kg cart starts from rest. The forward drive is 6 N. Drag subtracts a force proportional to the speed. Look for a steady speed even though the motor still runs.',
      ['Time', 's', 0, 10, .1, 2], ['Speed', 'm/s', 0, 12], cartVelocity,
      { controls: [['Drag coefficient', 'kg/s', .5, 2, .1, 1]],
        extra: (t, b) => [['Net force', 6 - b * cartVelocity(t, b), 'N'], ['Terminal speed', 6 / b, 'm/s']] }),
    10: chart('Two carts lock together',
      'A 2 kg cart traveling right at 3 m/s meets a 1 kg cart. Change the second cart’s velocity. Negative values mean motion to the left.',
      ['Second velocity', 'm/s', -8, 0, .1, -3], ['Final velocity', 'm/s', -1, 3], u => (6 + u) / 3,
      { extra: u => [['Initial momentum', 6 + u, 'kg m/s'], ['Kinetic energy lost', (3 - u) ** 2 / 3, 'J']] }),
    11: {
      title: 'Rotate the coordinate axes',
      description: 'The gold arrow has fixed length and direction. Rotate the blue frame counterclockwise. Its two projections change together.',
      controls: [['Rotation', '°', 0, 360, 1, 0]],
      draw(w, deg) {
        const a = deg * rad, dx = 112, dy = 84;
        const u = dx * cos(a) + dy * sin(a), v = -dx * sin(a) + dy * cos(a);
        const X = (x, y) => 270 + .72 * (x * cos(a) - y * sin(a));
        const Y = (x, y) => 129 - .72 * (x * sin(a) + y * cos(a));
        return circle(270, 129, .72 * 140, 'none', '#2c405c') +
          line(X(-155, 0), Y(-155, 0), X(155, 0), Y(155, 0), edge) +
          line(X(0, -155), Y(0, -155), X(0, 155), Y(0, 155), edge) +
          line(X(u, 0), Y(u, 0), X(u, v), Y(u, v), blue, 1, '5 5') +
          line(X(0, v), Y(0, v), X(u, v), Y(u, v), violet, 1, '5 5') +
          arrow(270, 129, X(u, 0), Y(u, 0), blue, 4) +
          arrow(270, 129, X(0, v), Y(0, v), violet, 4) +
          arrow(270, 129, X(u, v), Y(u, v), gold, 3) +
          label(X(163, 0), Y(163, 0) + 5, 'x′', blue) +
          label(X(0, 163), Y(0, 163) + 5, 'y′', violet);
      },
      readings: a => [['Length', 5, 'm'], ['x′ component', 4 * cos(a * rad) + 3 * sin(a * rad), 'm'], ['y′ component', 3 * cos(a * rad) - 4 * sin(a * rad), 'm']]
    },
    12: chart('Which inclines can hold the box?',
      'The gold curve is the downhill pull on a 2 kg box. Blue gives the largest available static friction. A resting box can stay put while the blue curve is higher.',
      ['Tilt angle', '°', 0, 60, .5, 20], ['Downhill pull', 'N', 0, 20], a => 19.6 * sin(a * rad),
      { axis: 'Force', controls: [['Static coefficient', '', .1, 1, .05, .5]],
        compare: ['Friction limit', (a, mu) => 19.6 * mu * cos(a * rad)],
        extra: (a, mu) => [['Critical tilt', Math.atan(mu) / rad, '°']] }),
    13: chart('Climb away from a planet',
      'Compare the true work per kilogram with the constant-gravity estimate (dashed). The planet has a radius of 6,400 km and surface gravity of 9.8 m/s².',
      ['Altitude', 'km', 0, 6400, 50, 1600], ['Work per kg', 'MJ/kg', 0, 64], h => .0098 * h / (1 + h / 6400),
      { compare: ['Constant g', h => .0098 * h], extra: h => [['Local gravity', 9.8 / (1 + h / 6400) ** 2, 'm/s²']] }),
    14: chart('Read a force from an energy curve',
      'Move between the two valleys. At each flat spot, make a small displacement to either side and check whether the force pushes back or carries the particle away.',
      ['Position', 'm', -2, 2, .02, .4], ['Potential', 'J', 0, 10], x => (x ** 2 - 1) ** 2,
      { extra: x => [['Force', 4 * x * (1 - x ** 2), 'N'], ['Curvature', 12 * x ** 2 - 4, 'N/m']] }),
    15: {
      title: 'A moving light clock',
      description: 'Follow a single pulse from the lower mirror to the upper mirror. Blue shows where the clock began. The lower gold line marks the horizontal travel during the pulse’s flight.',
      controls: [['Clock speed', 'c', 0, .95, .01, .6]],
      draw(w, b) {
        const h = 120, d = h * b * gamma(b), x = 79 + d;
        return line(79, 48, 79, 168, edge, 2, '4 5') + line(79, 168, x, 168, edge, 2, '4 5') +
          line(x, 48, x, 168, pale, 2, '4 5') + line(53, 48, 105, 48, blue, 5) +
          line(53, 168, 105, 168, blue, 5) + line(x - 26, 48, x + 26, 48, white, 5) +
          line(x - 26, 168, x + 26, 168, white, 5) + arrow(79, 168, x, 50, gold, 3, 13) +
          label(53, 114, 'L', white) + arrow(79, 202, x, 202, gold, 2.5) +
          label((79 + x) / 2, 235, 'v Δt', gold) + label(79, 26, 'Start', blue);
      },
      readings: b => [['Station time', gamma(b), 'ns'], ['Clock time', 1, 'ns'], ['Light path', .299792458 * gamma(b), 'm']]
    },
    16: chart('When does the low-speed rule fail?',
      'Use a mass whose rest energy is one unit. Compare the relativistic kinetic energy (solid) with the Newtonian prediction (dashed) at the same speed.',
      ['Speed', 'c', 0, .96, .01, .8], ['Relativistic K', 'mc²', 0, 2.8],
      b => gamma(b) - 1, { axis: 'Kinetic energy', compare: ['Newtonian K', b => .5 * b * b],
        extra: b => [['Momentum', b * gamma(b), 'mc']] }),
    17: chart('Can two observers reverse the event order?',
      'Two flashes are separated by 3 seconds and 5 light-seconds in the starting frame. Change the observer’s speed. Locate the frame in which the two flashes are simultaneous.',
      ['Observer velocity', 'c', -.8, .8, .01, .6], ['Time gap', 's', -2, 14], b => gamma(b) * (3 - 5 * b),
      { extra: b => [['Space gap', gamma(b) * (5 - 3 * b), 'light-s'], ['Interval squared', -16, 'light-s²']] }),
    18: {
      title: 'Pull two masses inward',
      description: 'Two 1 kg masses slide along a light rotating rod. The external torque about the center is zero. The gold arrows show their tangential velocities to a common scale.',
      controls: [['Radius', 'm', .4, 1.6, .02, 1]],
      draw(w, r) {
        const d = 73 * r, v = 34 / r;
        return circle(270, 129, d, 'none', '#344966') +
          line(270 - d, 129, 270 + d, 129, pale, 4) +
          arrow(270 - d, 129, 270 - d, 129 + v, gold, 3) +
          arrow(270 + d, 129, 270 + d, 129 - v, gold, 3) +
          circle(270, 129, 5, paper, white, 2) +
          circle(270 - d, 129, 10, blue) + circle(270 + d, 129, 10, blue) +
          label(53, 40, 'Top view', pale, 'start');
      },
      readings: r => [['Angular speed', 1 / r ** 2, 'rad/s'], ['Angular momentum', 2, 'kg m²/s'], ['Kinetic energy', 1 / r ** 2, 'J']]
    },
    19: chart('Move the line of rotation',
      'A uniform rod of length 2 m and mass 3 kg spins about an axis perpendicular to it. Start at the center. Compare the inertia at the two ends.',
      ['Axis position', 'm', -1, 1, .02, .5], ['Inertia', 'kg m²', 0, 4], d => 1 + 3 * d * d,
      { extra: d => [['Offset contribution', 3 * d * d, 'kg m²'], ['Energy at 2 rad/s', 2 * (1 + 3 * d * d), 'J']] }),
    20: {
      title: 'Which part of a push turns a wrench?',
      description: 'A 10 N force (gold) acts 0.30 m from the pivot. Its perpendicular component is blue. Measure the angle counterclockwise from the rightward arm.',
      controls: [['Force direction', '°', -180, 180, 1, 60]],
      draw(w, a) {
        const x = 338 + 103 * cos(a * rad), y = 129 - 103 * sin(a * rad);
        return line(111, 129, 338, 129, edge, 17) + circle(111, 129, 27, paper, pale, 6) +
          circle(111, 129, 6, white) + label(111, 186, 'Pivot') + label(224, 110, '0.30 m') +
          line(x, y, 338, y, pale, 1, '5 4') + arrow(338, 129, 338, y, blue, 5) +
          arrow(338, 129, x, y, gold, 3) + circle(338, 129, 4, white);
      },
      readings: a => [['Torque', 3 * sin(a * rad), 'N m'], ['Perpendicular force', 10 * sin(a * rad), 'N'],
        ['Sense', a % 180 === 0 ? 'None' : a > 0 ? 'Out of page' : 'Into page']]
    },
    21: chart('Release a stretched spring',
      'Follow a mass released from 0.4 m. The spring constant is 4 N/m. Double the mass and compare the times of the first two returns to the starting point.',
      ['Time', 's', 0, 8, .02, 1], ['Position', 'm', -.4, .4], (t, m) => .4 * cos(2 * t / sqrt(m)),
      { controls: [['Mass', 'kg', .5, 2, .1, 1]], extra: (t, m) => [['Velocity', -.8 * sin(2 * t / sqrt(m)) / sqrt(m), 'm/s'], ['Period', PI * sqrt(m), 's']] }),
    22: {
      title: 'Build a quarter turn from tiny steps',
      description: 'Begin at 1 on the real axis. Each gold segment is perpendicular to the preceding radius. Increase the number of steps and compare the endpoint with i on the unit circle.',
      controls: [['Number of steps', '', 2, 80, 1, 5]],
      draw(w, n) {
        const c = PI / (2 * n);
        let x = 1, y = 0;
        const pts = trace(n, (t, i) => {
          if (i) [x, y] = [x - c * y, y + c * x];
          return [216 + 116 * x, 217 - 116 * y];
        }, gold, 3);
        return line(80, 217, 440, 217) + line(216, 238, 216, 16) +
          path('M332 217 A116 116 0 0 0 216 101', blue, 2, 'none', '5 4') +
          label(433, 242, 'Real', pale, 'end') + label(194, 25, 'Imaginary', pale, 'end') +
          label(332, 242, '1', white) + label(196, 106, 'i', blue) +
          circle(216, 101, 4, blue) + pts + circle(216 + 116 * x, 217 - 116 * y, 5, gold);
      },
      readings: n => [['Length', (1 + (PI / (2 * n)) ** 2) ** (n / 2)], ['Angle', n * Math.atan(PI / (2 * n)) / rad, '°']]
    },
    23: chart('Sweep the driving frequency',
      'The amplitude is measured in units of the displacement produced by a steady force of the same size. Increase the damping and look for a change in peak position as well as height.',
      ['Frequency ratio', '', 0, 2, .005, 1], ['Amplitude ratio', '', 0, 10.4], (x, g) => 1 / hypot(1 - x ** 2, g * x),
      { controls: [['Damping ratio γ/ω₀', '', .1, 1, .05, .25]], extra: (x, g) => [['Phase lag', Math.atan2(g * x, 1 - x ** 2) / rad, '°'], ['Peak ratio ω/ω₀', sqrt(1 - g * g / 2)]] }),
    24: chart('Watch a free oscillation die away',
      'Start with one centimeter of displacement and no velocity. The blue curve bounds the crests in the underdamped regime. Vary the decay rate while the natural frequency stays at 4 rad/s.',
      ['Time', 's', 0, 6, .02, 2], ['Displacement', 'cm', -1.2, 1.2],
      (t, a) => exp(-a * t) * (cos(damped(a) * t) + a * sin(damped(a) * t) / damped(a)),
      { controls: [['Decay rate', 's⁻¹', .1, 2, .05, .5]], compare: ['Upper envelope', (t, a) => 4 * exp(-a * t) / damped(a)],
        extra: (t, a) => [['Damped frequency', damped(a), 'rad/s']] }),
    25: chart('Separate two frequencies with one circuit',
      'A 1 V cosine and a 0.5 V cosine at five times its frequency enter a resistor and capacitor in series. Compare the capacitor voltage with the input after transients have decayed.',
      ['Time', 'ms', 0, 20, .05, 2], ['Output', 'V', -1.6, 1.6],
      (t, tau) => lowpass(t, tau, 1) + .5 * lowpass(t, tau, 5),
      { controls: [['RC time', 'ms', .1, 5, .1, 1]], compare: ['Input', t => cos(.1 * PI * t) + .5 * cos(.5 * PI * t)],
        axis: 'Voltage', extra: (t, tau) => [['250 Hz gain', 1 / hypot(1, .5 * PI * tau)]] }),
    26: {
      title: 'Which path takes the least time?',
      description: 'Light goes from A to B. The endpoints lie 1 m above and below a flat boundary, 3 m apart horizontally. Slide the crossing point and try to make the two values of n sin θ agree.',
      controls: [['Crossing position', 'm', 0, 3, .01, 1.5], ['Lower index', '', 1, 2, .05, 1.5]],
      draw(w, x) {
        const X = 126 + 96 * x;
        return box(0, 129, 540, 129, '#122a41') + line(0, 129, 540, 129, blue, 2) +
          line(X, 16, X, 243, pale, 1.3, '5 4') +
          path(`M126 33 L${X} 129 L414 225`, gold, 3.5) +
          circle(126, 33, 5, gold) + circle(414, 225, 5, gold) + circle(X, 129, 5, white) +
          label(104, 38, 'A', gold) + label(437, 231, 'B', gold) +
          label(24, 107, 'Air', pale, 'start') + label(24, 164, 'Medium', blue, 'start');
      },
      readings: (x, n) => [['Travel time', (hypot(x, 1) + n * hypot(3 - x, 1)) / .299792458, 'ns'],
        ['n₁ sin θ₁', x / hypot(x, 1)], ['n₂ sin θ₂', n * (3 - x) / hypot(3 - x, 1)]]
    },
    27: {
      title: 'Make a real image with a thin lens',
      description: 'A 10 cm converging lens takes a 4 cm object. Follow the ray through the center and the parallel ray that goes through the far focus. Their intersection locates the image tip.',
      controls: [['Object distance', 'cm', 13, 46, .5, 20]],
      draw(w, u) {
        const h = 18, v = 10 * u / (u - 10), X = 270 + 4.5 * v, Y = 129 + h * v / u;
        const x = 270 - 4.5 * u;
        return line(15, 129, 525, 129) + line(270, 12, 270, 224, blue, 4) +
          label(270, 250, 'Lens', blue) + circle(225, 129, 4, white) +
          circle(315, 129, 4, white) + label(221, 155, 'F') + label(315, 109, 'F') +
          path(`M${x} 111 H270 L${X} ${Y}`, pale, 1.8) +
          line(x, 111, X, Y, pale, 1.8) + arrow(x, 129, x, 111, gold, 4, 7) +
          arrow(X, 129, X, Y, violet, 4, 7) +
          label(x, 86, 'Object', gold) + label(X, Y + 30, 'Image', violet);
      },
      readings: u => [['Image distance', 10 * u / (u - 10), 'cm'], ['Magnification', -10 / (u - 10)], ['Image height', -40 / (u - 10), 'cm']]
    },
    28: {
      title: 'Map the radiation of a small dipole',
      description: 'The vertical line marks the oscillation axis. Gold shows relative power per solid angle on a polar plot. Sweep the viewing direction from one pole to the other.',
      controls: [['Viewing angle', '°', 0, 180, 1, 60]],
      draw(w, a) {
        const p = a * rad, c = cos(p), s = sin(p);
        return circle(270, 129, 99, 'none', '#34435b') + line(270, 13, 270, 245, blue, 2) +
          line(110, 129, 430, 129, edge, 1.2, '5 5') +
          trace(260, t => {
            const q = 2 * PI * t;
            return [270 + 99 * sin(q) ** 3, 129 - 99 * cos(q) * sin(q) ** 2];
          }, gold, 2.6, '#ffbd7d17') +
          arrow(270, 129, 270 + 111 * s, 129 - 111 * c, white, 2) +
          circle(270 + 99 * s ** 3, 129 - 99 * c * s ** 2, 5.5, gold) +
          label(292, 26, 'Axis', blue, 'start') + label(432, 159, '90°', pale, 'start');
      },
      readings: a => [['Relative power', sin(a * rad) ** 2], ['Field magnitude', sin(a * rad), '× peak']]
    },
    29: chart('Bring two sources in and out of phase',
      'One field has amplitude 1. Adjust the other amplitude, then sweep its phase. Blue shows the intensity sum for independent sources whose phase difference wanders randomly.',
      ['Relative phase', '°', 0, 360, 1, 90], ['Coherent intensity', '', 0, 4],
      (a, r) => 1 + r ** 2 + 2 * r * cos(a * rad), { controls: [['Second amplitude', '', .1, 1, .05, 1]],
        compare: ['Independent sum', (a, r) => 1 + r ** 2], axis: 'Relative intensity' }),
    30: chart('Sharpen a diffraction peak',
      'The horizontal coordinate is the extra distance between neighboring paths in wavelengths. Increase the number of equally spaced sources. The central peak is scaled to one each time.',
      ['Path difference', 'λ', -1, 1, .001, .25], ['Relative intensity', '', 0, 1], grating,
      { controls: [['Sources', '', 2, 20, 1, 4]], samples: 1200, extra: (x, n) => [['First zero at', 1 / n, 'λ'], ['Peak vs. one source', n ** 2, '×']] }),
    31: chart('Scan across an atomic resonance',
      'The gold curve measures the part of polarization in phase with the field. The dashed blue curve measures the lagging component. Compare their behavior near a frequency ratio of one.',
      ['Frequency ratio', '', 0, 2, .005, .8], ['In phase', '', -6, 10],
      (x, b) => (1 - x * x) / oscillatorDen(x, b),
      { controls: [['Relative damping', '', .12, .8, .02, .2]], axis: 'Normalized response',
        compare: ['In quadrature', (x, b) => b * x / oscillatorDen(x, b)] }),
    32: chart('Compare scattered colors',
      'Use the same incident intensity and the same small scatterers at every wavelength. Normalize the scattered power to its value at 600 nm. The model applies well away from resonance.',
      ['Wavelength', 'nm', 400, 720, 1, 450], ['Relative power', '', 0, 5.2], l => (600 / l) ** 4,
      { extra: l => [['Relative field', (600 / l) ** 2], ['Frequency', 299792.458 / l, 'THz']] }),
    33: chart('Put a polarizer between crossed filters',
      'The incident beam has just passed a horizontal filter. Rotate the middle filter. The last filter is vertical. Read the intensity after each stage relative to the incident beam.',
      ['Middle axis', '°', 0, 90, 1, 45], ['After last filter', '%', 0, 100], a => 25 * sin(2 * a * rad) ** 2,
      { axis: 'Transmitted intensity', compare: ['After middle filter', a => 100 * cos(a * rad) ** 2] }),
    34: chart('Time the arriving crests',
      'Positive velocity means the light source is receding along the line of sight. Compare the shifts in the arrival rate and in a line emitted at a wavelength of 500 nm.',
      ['Recession speed', 'c', -.8, .8, .01, .6], ['Frequency ratio', '', 0, 3], b => sqrt((1 - b) / (1 + b)),
      { extra: b => [['Observed wavelength', 500 * sqrt((1 + b) / (1 - b)), 'nm'], ['Arrival interval', sqrt((1 + b) / (1 - b)), '× emitted']] }),
    35: {
      title: 'Match a color with different spectra',
      description: 'This simplified detector has three channels and four possible input bands. Trade the first three bands for the fourth. Compare the changing spectrum on the left with the readings on the right.',
      controls: [['Band D power', '', 0, 2, .02, 1]],
      draw(w, t) {
        const bars = (x, names, nums, color) => repeat(nums.length, i => {
          const v = nums[i], X = x + i * 56;
          return box(X, 55, 31, 150, '#1a2739') + box(X, 205 - 75 * v, 31, 75 * v, color) +
            label(X + 15.5, 230, names[i], pale);
        });
        return label(142, 35, 'Input power', gold) + label(399, 35, 'Channel signals', blue) +
          bars(43, 'ABCD', [1 - .5 * t, 1 - .5 * t, 1 - .5 * t, t], gold) +
          bars(328, '123', [1, 1, 1], blue);
      },
      readings: t => [['Power per band A–C', 1 - .5 * t], ['Total power', 3 - t / 2], ['Three readings', '1, 1, 1']]
    },
    36: chart('Compare a patch with its surroundings',
      'A toy receptive field subtracts the mean light level of its two neighbors from the central reading. Move the center across a sharp edge. The levels on the left and right are 0.2 and 1.',
      ['Receptor number', '', -6, 6, 1, 0], ['Contrast response', '', -.4, 1.2],
      x => level(x) - .5 * (level(x - 1) + level(x + 1)), { compare: ['Light level', level], axis: 'Signal', samples: 600 }),
    37: chart('Leave a record of the path',
      'Two paths lead to the selected output of an ideal interferometer. Move from identical records (overlap 1) to fully distinct records (overlap 0). The complementary output is dashed.',
      ['Phase difference', '°', 0, 360, 1, 180], ['Output 1', '%', 0, 100], (x, m) => 50 * (1 + m * cos(x * rad)),
      { controls: [['Record overlap', '', 0, 1, .05, 1]], axis: 'Detection probability', compare: ['Output 2', (x, m) => 50 * (1 - m * cos(x * rad))] }),
    38: chart('Choose a size for a hydrogen atom',
      'The radius is in Bohr radii. A smaller radius strengthens attraction and raises the confinement energy. Look for the minimum in their sum. Energy is in hartrees.',
      ['Radius', 'a₀', .4, 3.6, .02, 1], ['Total energy', 'Ha', -.6, 1], x => .5 / (x * x) - 1 / x,
      { extra: x => [['Kinetic energy', .5 / (x * x), 'Ha'], ['Potential energy', -1 / x, 'Ha']] }),
    39: chart('Compare two gases at equilibrium',
      'The two gases have the same temperature and number density. Compare the root-mean-square speeds for helium (4 g/mol) and nitrogen (28 g/mol) with their mean translational energies.',
      ['Temperature', 'K', 100, 700, 10, 300], ['Helium speed', 'm/s', 0, 2200], t => sqrt(3 * 8.314 * t / .004),
      { axis: 'RMS speed', compare: ['Nitrogen speed', t => sqrt(3 * 8.314 * t / .028)], extra: t => [['Mean energy of either', 1.5 * 1.380649 * t / 100, 'zJ']] }),
    40: chart('Climb an isothermal atmosphere',
      'Follow nitrogen in a simplified atmosphere with constant temperature, uniform gravity and surface pressure 100 kPa. Vary the temperature while holding the surface pressure fixed.',
      ['Altitude', 'km', 0, 32, .1, 8], ['Pressure', 'kPa', 0, 100], (h, t) => 100 * exp(-h / scaleHeight(t)),
      { controls: [['Temperature', 'K', 200, 400, 10, 280]], extra: (h, t) => [['Scale height', scaleHeight(t), 'km'], ['Relative density', exp(-h / scaleHeight(t))]] }),
    41: chart('Spread of a Brownian particle cloud',
      'Start many identical particles at one point. Watch the one-dimensional root-mean-square displacement grow. Adjust the diffusion coefficient and compare the width at fixed time.',
      ['Time', 's', 0, 100, 1, 25], ['RMS displacement', 'μm', 0, 20], (t, d) => sqrt(2 * d * t),
      { controls: [['Diffusivity', 'μm²/s', .1, 2, .1, .5]], extra: (t, d) => [['Mean square', 2 * d * t, 'μm²'], ['Mean position', 0, 'μm']] }),
    42: chart('Raise the temperature of a reaction',
      'Each curve is normalized to its own rate at 300 K. Change the activation energy in the Arrhenius model with a constant prefactor. Larger barriers make temperature changes more consequential.',
      ['Temperature', 'K', 280, 340, 1, 320], ['Rate relative to 300 K', '', 0, 18], reactionRate,
      { controls: [['Barrier', 'kJ/mol', 10, 60, 1, 50]], extra: (t, e) => [['Barrier / RT', e * 1000 / (8.314 * t)]] }),
    43: chart('Watch an initially narrow pulse spread',
      'The sample diffuses along a long tube with D = 1 cm²/s. Move the time control. The area under the whole density profile stays one while the flux on the two sides has opposite signs.',
      ['Position', 'cm', -12, 12, .1, 2], ['Density', 'cm⁻¹', 0, .6], density,
      { controls: [['Elapsed time', 's', .25, 8, .25, 1]], extra: (x, t) => [['Flux', x * density(x, t) / (2 * t), 's⁻¹'], ['Standard deviation', sqrt(2 * t), 'cm']] }),
    44: {
      title: 'Divide the heat from a hot reservoir',
      description: 'An ideal reversible engine takes 1,000 J from the hot reservoir per cycle. The top bar shows the incoming heat. The bottom bar splits it into useful work and heat delivered to the cold reservoir.',
      controls: [['Hot side', 'K', 400, 1000, 10, 600], ['Cold side', 'K', 200, 400, 10, 300]],
      draw(w, hot, cold) {
        const loss = 450 * cold / hot;
        return label(45, 44, 'Heat absorbed', pale, 'start') + label(495, 44, '1,000 J', white, 'end') +
          box(45, 61, 450, 38, '#a892e0') +
          repeat(5, i => arrow(90 + 90 * i, 112, 90 + 90 * i, 145, pale, 2, 8)) +
          box(45, 159, 450 - loss, 38, gold) + box(495 - loss, 159, loss, 38, blue) +
          label(45, 230, 'Work', gold, 'start') + label(495, 230, 'Heat rejected', blue, 'end');
      },
      readings: (h, c) => [['Work', 1000 * (1 - c / h), 'J'], ['Heat rejected', 1000 * c / h, 'J'], ['Efficiency', 100 * (1 - c / h), '%']]
    },
    45: chart('Boiling at a different pressure',
      'Follow the approximate saturation curve for water. Move to a lower temperature and find the pressure that would let water boil there. The latent heat is held constant in this model.',
      ['Temperature', '°C', 60, 120, .5, 100], ['Vapor pressure', 'kPa', 0, 220], vaporPressure,
      { extra: t => [['Pressure ratio', vaporPressure(t) / 101.325], ['Temperature', t + 273.15, 'K']] }),
    46: chart('Which way does a thermal ratchet turn?',
      'Dividing each barrier by Boltzmann’s constant gives 450 K forward and 300 K backward. Compare the two activated rates for equal attempt frequencies. The pawl bath stays at 300 K.',
      ['Paddle bath', 'K', 300, 750, 5, 450], ['Forward rate', '', 0, .6], t => exp(-450 / t),
      { axis: 'Rate per attempt', compare: ['Backward rate', () => exp(-1)], extra: t => [['Net per attempt', exp(-450 / t) - exp(-1)]] }),
    47: {
      title: 'Follow a longitudinal wave',
      description: 'The dots mark equal parcels of air. Their horizontal displacements are greatly exaggerated. Compare their spacing with the pressure pattern below. The wavelength is 0.68 m and the frequency is 500 Hz.',
      controls: [['Elapsed time', 'ms', 0, 4, .02, 0]],
      draw(w, t) {
        const phi = x => 2 * PI * x / 224 - PI * t;
        return label(43, 34, 'Air parcels', pale, 'start') +
          repeat(57, i => {
            const x = 8 * i;
            return line(46 + x, 58, 46 + x, 102, '#1e3046', 1) +
              circle(46 + x + 13 * cos(phi(x)), 80, i === 28 ? 5 : 2.5, i === 28 ? gold : blue);
          }) + line(46, 181, 494, 181) +
          trace(240, p => [46 + 448 * p, 181 - 37 * sin(phi(448 * p))], blue, 2.6) +
          label(46, 136, 'Excess pressure', pale, 'start') + label(270, 246, 'Distance along the tube', pale);
      },
      readings: t => [['Marked parcel shift', .1 * cos(PI * t), 'mm'], ['Wave travel', .34 * t, 'm'], ['Wave speed', 340, 'm/s']]
    },
    48: chart('Separate the fast motion from the beats',
      'Add two unit oscillations centered on 10 Hz. The blue dashed curve bounds the positive crests. Count how many amplitude peaks fit into one second.',
      ['Time', 's', 0, 2, .002, .25], ['Sum', '', -2, 2], (t, d) => 2 * cos(PI * d * t) * cos(20 * PI * t),
      { controls: [['Frequency difference', 'Hz', .5, 4, .5, 2]], axis: 'Displacement', samples: 1000,
        compare: ['Envelope', (t, d) => 2 * abs(cos(PI * d * t))], extra: (t, d) => [['Beat interval', 1 / d, 's']] }),
    49: {
      title: 'Fit a wave between fixed ends',
      description: 'A string is 2 m long. Waves travel along it at 40 m/s. Choose a mode and change the time. Each interior gold point is a node that stays at rest throughout the cycle.',
      controls: [['Mode number', '', 1, 7, 1, 3], ['Time', 'ms', 0, 100, .5, 0]],
      draw(w, n, t) {
        const curve = (scale, color) => trace(300, p => [42 + 456 * p, 129 - 84 * scale * sin(n * PI * p)], color, color === blue ? 3.5 : 1.4);
        return line(42, 129, 498, 129, edge, 1, '5 4') + curve(1, '#354763') + curve(-1, '#354763') +
          curve(cos(.02 * PI * n * t), blue) +
          repeat(n + 1, i => circle(42 + i * 456 / n, 129, 4.5, gold)) +
          line(42, 99, 42, 159, white, 5) + line(498, 99, 498, 159, white, 5) +
          label(42, 245, '0 m') + label(498, 245, '2 m');
      },
      readings: n => [['Frequency', 10 * n, 'Hz'], ['Wavelength', 4 / n, 'm'], ['Interior nodes', n - 1]]
    },
    50: chart('Assemble a square profile',
      'Start with one sine term. Add odd harmonics and follow the shape near a jump. The Fourier sum equals the midpoint exactly at the discontinuity.',
      ['Phase', '°', -180, 180, .5, 45], ['Partial sum', '', -1.4, 1.4], fourierSum,
      { controls: [['Terms', '', 1, 20, 1, 4]], samples: 1200, axis: 'Height',
        compare: ['Target', x => abs(x) === 180 || x === 0 ? 0 : Math.sign(x)],
        extra: (x, n) => [['Highest harmonic', 2 * n - 1]] }),
    51: {
      title: 'Draw a Mach cone in cross section',
      description: 'Each circle is a wavefront emitted from a different earlier position. The source moves right. The two gold tangents form a wedge whose half-angle changes with the Mach number.',
      controls: [['Mach number', '', 1.25, 4, .05, 2]],
      draw(w, m) {
        const s = 1 / m, c = sqrt(1 - s * s), x = 461, d = Math.min(109 * m, 423 * m / (m + 1));
        const X = x - d * c * c, h = d * s * c;
        return line(42, 129, 506, 129, edge, 1, '4 5') +
          repeat(7, i => {
            const a = d * (i + 1) / 7;
            return circle(x - a, 129, a / m, 'none', '#729dc3', 1.5) + circle(x - a, 129, 2.6, pale);
          }) + line(x, 129, X, 129 - h, gold, 2.6) + line(x, 129, X, 129 + h, gold, 2.6) +
          circle(x, 129, 6, gold) + arrow(x, 129, 514, 129, gold, 3);
      },
      readings: m => [['Half-angle', Math.asin(1 / m) / rad, '°'], ['Source speed', 340 * m, 'm/s'], ['Wave speed', 340, 'm/s']]
    },
    52: {
      title: 'Reflect a spinning system',
      description: 'A point is a distance of 1 m to the right of the origin. Its momentum has magnitude 1 kg m/s. Reflect the whole arrangement across a vertical mirror. Compare the angular momentum perpendicular to the page.',
      controls: [['Momentum angle', '°', -180, 180, 1, 90]],
      draw(w, a) {
        return line(270, 22, 270, 236, edge, 2, '5 6') +
          label(125, 31, 'Original', white) + label(415, 31, 'Mirror', white) +
          [1, -1].map(s => {
            const x = 270 - s * 186;
            return arrow(x, 129, x + s * 90, 129, blue, 3) + circle(x, 129, 4, white) +
              arrow(x + s * 90, 129, x + s * (90 + 60 * cos(a * rad)), 129 - 60 * sin(a * rad), gold, 3) +
              label(x + s * 45, 234, 'Lz = ' + fmt(s * sin(a * rad)), pale);
          }).join('');
      },
      readings: a => [['Original Lz', sin(a * rad), 'kg m²/s'], ['Reflected Lz', -sin(a * rad), 'kg m²/s']]
    },
  };
});
