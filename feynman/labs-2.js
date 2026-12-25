/* global FeynmanModels */
'use strict';
FeynmanModels.register(2, ({
  chart, line, circle, box, path, label, arrow, trace, repeat,
  fmt, rad, cos, sin, sqrt, PI, exp, abs, hypot, gold, blue, violet, pale, edge, paper, white
}) => {
  const reactance = w => .1 * w - 1e5 / w;
  const guidedSpeed = f => sqrt(1 - 1 / (f * f));
  const boost = b => 1 / sqrt(1 - b * b);
  const reflect = n => (1 - n) / (1 + n);
  return {
    1: chart('Balance electric and magnetic forces',
      'A proton travels to the right. The electric field is 3 kV/m upward and the magnetic field points out of the page. Find the speed for zero vertical deflection at each field strength.',
      ['Speed', 'km/s', 0, 60, .5, 30], ['Net force', 'fN', -1, 1], (v, b) => .1602176634 * (3 - b * v),
      { controls: [['Magnetic field', 'T', .05, .15, .005, .1]], extra: (v, b) => [['Electric force', .4806529902, 'fN'], ['Magnetic force', -.1602176634 * b * v, 'fN']] }),
    2: {
      title: 'Walk across a temperature map',
      description: 'Temperature rises by 3 K per meter east and 4 K per meter north. The parallel lines are contours of equal temperature. Rotate your heading in gold and compare it with the blue gradient.',
      controls: [['Heading from east', '°', 0, 360, 1, 0]],
      draw(w, a) {
        const u = cos(a * rad), v = sin(a * rad);
        return repeat(13, i => {
          const x = 270 + (i - 6) * 26.4, y = 129 - (i - 6) * 35.2;
          return line(x - 360, y - 270, x + 360, y + 270, '#344963', 1.5);
        }) + line(104, 129, 436, 129, edge, 1, '6 4') + line(270, 12, 270, 246, edge, 1, '6 4') +
          label(459, 135, 'E') + label(292, 26, 'N') +
          arrow(270, 129, 336, 41, blue, 5) + arrow(270, 129, 270 + 83 * u, 129 - 83 * v, gold, 3.5) + circle(270, 129, 4, white);
      },
      readings: a => [['Rate along walk', 3 * cos(a * rad) + 4 * sin(a * rad), 'K/m'], ['Steepest rise', 5, 'K/m']]
    },
    3: {
      title: 'Separate expansion from rotation',
      description: 'These arrows give the local velocity in a square of side 2 m. Change expansion and rotation independently. The outward flux counts flow through the four edges. Circulation is positive counterclockwise.',
      controls: [['Expansion a', 's⁻¹', -1, 1, .1, .6], ['Rotation b', 's⁻¹', -1, 1, .1, .6]],
      draw(w, a, b) {
        return box(182, 41, 176, 176, '#101c29', pale, 0) +
          repeat(7, j => repeat(11, i => {
            const x = i - 5, y = j - 3, u = 270 + 32 * x, v = 129 - 32 * y;
            return circle(u, v, 1.7, edge) + arrow(u, v, u + 3.5 * (a * x - b * y), v - 3.5 * (b * x + a * y),
              (abs(x) <= 2 && abs(y) <= 2) ? gold : blue, 2.1, 5.5);
          }));
      },
      readings: (a, b) => [['Outward flux', 8 * a, 'm²/s'], ['Circulation', 8 * b, 'm²/s']]
    },
    4: chart('Cross the surface of a charged ball',
      'The total charge is spread uniformly through a solid sphere of radius R. Compare the local radial field with the fraction of total charge enclosed by your Gaussian sphere.',
      ['Radius', 'R', 0, 3, .01, 1], ['Field / surface field', '', 0, 1], r => r <= 1 ? r : 1 / (r * r),
      { compare: ['Charge fraction', r => Math.min(r ** 3, 1)], axis: 'Fraction' }),
    5: chart('Change the radius of a Gaussian cylinder',
      'A long line of charge runs along the axis. The cylinder is 1 m long. As the cylindrical wall area grows, compare the radial field with the flux through that wall.',
      ['Radius', 'cm', 1, 9, .05, 2], ['Electric field', 'kV/m', 0, 10], (r, l) => 1.79751 * l / r,
      { controls: [['Linear charge', 'nC/m', 1, 5, .25, 2]], extra: (r, l) => [['Electric flux', 112.94 * l, 'V m'], ['Side area', 2 * PI * r / 100, 'm²']] }),
    6: {
      title: 'Replace the conductor with an image charge',
      description: 'A positive charge sits above a grounded plane. The lower charge is a mathematical image. The arrows show field directions at the probe. Sideways components cancel and downward components add.',
      controls: [['Probe position', 'cm', -8, 8, .1, 3], ['Source height', 'cm', 2, 5, .1, 4]],
      draw(w, x, h) {
        const X = 270 + x * 18, Y = 18 * h, r = hypot(x, h), d = Math.min(54, 18 * r - 17) / r;
        return box(0, 129, 540, 129, '#142436') + line(20, 129, 520, 129, pale, 2.5) +
          line(270, 129 - Y, X, 129, edge, 1.2, '5 4') + line(270, 129 + Y, X, 129, edge, 1.2, '5 4') +
          circle(270, 129 - Y, 13, gold) + label(270, 135 - Y, '+', paper) +
          circle(270, 129 + Y, 13, blue) + label(270, 135 + Y, '−', paper) +
          arrow(X, 129, X + d * x, 129 + d * h, gold, 3) + arrow(X, 129, X - d * x, 129 + d * h, blue, 3) +
          circle(X, 129, 4.5, white) + label(31, 112, '0 V', pale, 'start') +
          label(31, 233, 'Image region', blue, 'start');
      },
      readings: (x, h) => [['Normal field, +1 nC', -179.751 * h / hypot(x, h) ** 3, 'kV/m'], ['Tangential field', 0, 'kV/m']]
    },
    7: chart('Displace an electron cloud',
      'In a cold plasma with fixed ions, the electron cloud starts 1 μm from its equilibrium position and is released. Compare the oscillation frequencies as you change the electron density.',
      ['Time', 'ns', 0, 12, .01, 2], ['Displacement', 'μm', -1, 1], (t, n) => cos(1.78399 * sqrt(n) * t),
      { controls: [['Density', '10¹⁵/m³', .25, 4, .25, 1]], extra: (t, n) => [['Frequency', 1783.99 * sqrt(n) / (2 * PI), 'MHz'], ['Period', 2 * PI / (1.78399 * sqrt(n)), 'ns']] }),
    8: chart('Separate two capacitor plates',
      'Start with 1 mJ in the electric field at a 1 mm gap. Compare an isolated capacitor with one connected to a battery that keeps the voltage fixed. Ignore edge fields.',
      ['Plate separation', 'mm', .5, 4.5, .05, 1], ['Fixed charge', 'mJ', 0, 5], d => d,
      { compare: ['Fixed voltage', d => 1 / d], axis: 'Stored field energy', extra: d => [['Attraction at fixed V', 1 / (d * d), 'N']] }),
    9: chart('Switch off the atmospheric charging current',
      'The initial downward electric field has magnitude 100 V/m. In a simplified air column with uniform conductivity, conduction gradually removes the separated surface charge.',
      ['Time', 'min', 0, 60, .5, 10], ['Field magnitude', 'V/m', 0, 100], (t, s) => 100 * exp(-t * s / 14.75698),
      { controls: [['Conductivity', '10⁻¹⁴ S/m', .5, 4, .1, 1]], extra: (t, s) => [['Relaxation time', 14.75698 / s, 'min']] }),
    10: chart('Fill an isolated capacitor',
      'Start with 1 kV/m in an empty capacitor. Leave the free plate charge fixed. The material fills the whole gap. Observe how the bound surface charge and the field change together.',
      ['Relative permittivity', '', 1, 9, .05, 2], ['Remaining field', '%', 0, 100], k => 100 / k,
      { compare: ['Bound / free charge', k => 100 * (1 - 1 / k)], axis: 'Relative magnitude', extra: k => [['Electric field', 1000 / k, 'V/m']] }),
    11: chart('Align permanent molecular dipoles',
      'Increase the ratio of the dipole’s field energy scale to thermal energy. Compare the exact classical mean projection with the prediction that all dipoles align (dashed).',
      ['pE / kBT', '', 0, 8, .02, 1], ['Mean projection', '', 0, 1], x => x === 0 ? 0 : 1 / Math.tanh(x) - 1 / x,
      { compare: ['Perfect alignment', () => 1], extra: x => [['Weak-field estimate', x / 3]] }),
    12: chart('Use the same radial law twice',
      'A source releases 10 W of heat into a large uniform medium. Compare the temperature rise with the outward heat flux density. Far from the source the excess temperature tends to zero.',
      ['Distance', 'm', .2, 2.2, .01, .5], ['Temperature rise', 'K', 0, 8], (r, k) => 10 / (4 * PI * k * r),
      { controls: [['Conductivity', 'W/(m K)', .5, 2, .05, 1]], extra: r => [['Heat flux density', 10 / (4 * PI * r * r), 'W/m²'], ['Total heat rate', 10, 'W']] }),
    13: {
      title: 'Walk a circle around a current',
      description: 'Look down the axis of a long wire. Positive current comes out of the page. The dashed circle is your integration path. The arrows show the direction of the magnetic field outside the wire.',
      controls: [['Path radius', 'cm', 1, 5, .05, 3], ['Current', 'A', -10, 10, .5, 6]],
      draw(w, r, i) {
        const d = 21 * r, dir = Math.sign(i);
        return circle(270, 129, 15, '#1e3042', white, 2) +
          label(270, 135, dir > 0 ? '•' : dir < 0 ? '×' : '0', gold) +
          path(`M${270 - d} 129a${d} ${d} 0 1 0 ${2 * d} 0a${d} ${d} 0 1 0 ${-2 * d} 0`, edge, 1.4, 'none', '4 5') +
          repeat(6, n => {
            const a = PI * n / 3, b = .32 * dir;
            return arrow(270 + d * cos(a - b), 129 - d * sin(a - b), 270 + d * cos(a + b), 129 - d * sin(a + b), blue, 2.5, 8);
          });
      },
      readings: (r, i) => [['Tangential field', 20 * i / r, 'μT'], ['Circulation', .4 * PI * i, 'μT m']]
    },
    14: chart('Map a current loop along its axis',
      'Use a circular loop of radius 5 cm carrying 10 A. The field points along the axis on both sides of the loop. Watch the field at distances comparable to the loop radius.',
      ['Axial position', 'cm', -20, 20, .1, 5], ['Axial field', 'μT', 0, 128],
      z => 40 * PI / (1 + (z / 5) ** 2) ** 1.5, { extra: z => [['Fraction of center', (1 + (z / 5) ** 2) ** -1.5]] }),
    15: chart('Shift two electron paths with flux',
      'An ideal interferometer encloses a shielded flux and its paths lie outside the magnetic field. Flux is measured in units of h/e. Set a path phase offset and move the fringes.',
      ['Flux', 'h/e', 0, 2, .01, .25], ['Detection probability', '%', 0, 100],
      (x, a) => 50 * (1 + cos(a * rad - 2 * PI * x)),
      { controls: [['Other path phase', '°', 0, 360, 5, 0]], extra: x => [['Electron phase shift', -360 * x, '°']] }),
    16: chart('Pull a conductor through a field',
      'A 0.50 m rod slides along conducting rails in a 1 T field. Change its speed or the total circuit resistance. Mechanical input and resistive heat have equal powers in steady motion.',
      ['Speed', 'm/s', 0, 8, .1, 4], ['Pulling force', 'N', 0, 4], (v, r) => .25 * v / r,
      { controls: [['Resistance', 'Ω', .5, 4, .1, 2]], extra: (v, r) => [['Current', .5 * v / r, 'A'], ['Heating rate', .25 * v * v / r, 'W']] }),
    17: chart('Rotate a coil in a magnetic field',
      'The coil has 100 turns of area 0.01 m² in a 0.5 T field. The normal starts along the field. Compare the flux linkage with the emf during one complete turn.',
      ['Rotation angle', '°', 0, 360, 1, 90], ['Induced emf', 'V', -50, 50], (a, w) => .5 * w * sin(a * rad),
      { controls: [['Angular speed', 'rad/s', 10, 100, 5, 50]], extra: (a, w) => [['Flux linkage', .5 * cos(a * rad), 'Wb'], ['Time', a * rad / w, 's']] }),
    18: chart('Trace a circle inside a charging capacitor',
      'Current of 1 A charges round plates of radius 5 cm. Ignore fringing and take the changing electric field to be uniform between the plates. Increase the radius of the integration loop.',
      ['Loop radius', 'cm', 0, 10, .05, 5], ['Magnetic field', 'μT', 0, 4], r => r <= 5 ? .8 * r : 20 / r,
      { extra: r => [['Enclosed displacement current', Math.min(1, (r / 5) ** 2), 'A']] }),
    19: {
      title: 'Vary a path with fixed endpoints',
      description: 'A free 1 kg particle goes from 0 to 2 m in 2 s. The blue dashed trajectory has constant speed. Change the midpoint displacement of the gold trial path and compare the actions.',
      controls: [['Midpoint shift', 'm', -1, 1, .02, .5]],
      draw(w, a) {
        const x = t => 95 + 365 * t, y = z => 189 - 60 * z;
        return line(95, 24, 95, 212) + line(95, 189, 487, 189) +
          label(95, 237, '0 s') + label(460, 237, '2 s') + label(82, 74, '2 m', pale, 'end') + label(82, 194, '0 m', pale, 'end') +
          line(95, y(2), x(1), y(2), edge, 1, '4 4') + line(x(1), y(2), x(1), 189, edge, 1, '4 4') +
          line(x(0), y(0), x(1), y(2), blue, 2.6, '5 5') +
          trace(120, t => [x(t), y(2 * t + 4 * a * t * (1 - t))], gold, 3) +
          circle(x(.5), y(1 + a), 4, gold) + circle(x(0), y(0), 4, white) + circle(x(1), y(2), 4, white);
      },
      readings: a => [['Trial action', 1 + 4 * a ** 2 / 3, 'J s'], ['Straight path', 1, 'J s'], ['First derivative', 8 * a / 3, 'kg m/s']]
    },
    20: {
      title: 'Track an electromagnetic plane wave',
      description: 'The electric field (gold) and magnetic field (blue) are plotted on different vertical scales along the same x axis. They point in perpendicular directions. Reverse the propagation and watch the magnetic component.',
      controls: [['Time', 'ns', 0, 10, .1, 2.5], ['Travel direction', '', -1, 1, 2, 1]],
      draw(w, t, s) {
        return [0, 1].map(j => {
          const h = 72 + 118 * j;
          const c = j ? blue : gold;
          return label(47, h + 6, j ? 'Bz' : 'Ey', c) + line(83, h, 505, h) +
            trace(210, u => [83 + 422 * u, h - 37 * (j ? s : 1) * cos(4 * PI * u - s * PI * t / 5)], c) +
            circle(83, h - 37 * (j ? s : 1) * cos(PI * t / 5), 4, c);
        }).join('') + arrow(270 - s * 43, 130, 270 + s * 43, 130, pale);
      },
      readings: (t, s) => [['E at origin', 300 * cos(PI * t / 5), 'V/m'], ['B at origin', s * 300 / 299.792458 * cos(PI * t / 5), 'μT']]
    },
    21: chart('Compare a source and its delayed signal',
      'A 100 MHz source drives a sinusoidal signal. Both traces are normalized to unit amplitude. Move the receiver away and watch the measured signal (gold) lag the source (blue). Use c ≈ 0.30 m/ns.',
      ['Observation time', 'ns', 0, 20, .1, 5], ['Received signal', '', -1, 1], (t, r) => cos(.2 * PI * (t - r / .3)),
      { controls: [['Distance', 'm', .3, 6, .05, .75]], axis: 'Relative signal', compare: ['Source now', t => cos(.2 * PI * t)],
        extra: (t, r) => [['Delay', r / .3, 'ns']] }),
    22: chart('Tune a series RLC circuit',
      'Use a 10 V rms source, a 0.10 H inductor and a 10 μF capacitor. Look for the largest current, then change the resistance. Watch the current phase relative to the voltage.',
      ['Angular frequency', 'rad/s', 200, 1800, 5, 1000], ['RMS current', 'A', 0, 1], (w, r) => 10 / hypot(r, reactance(w)),
      { controls: [['Resistance', 'Ω', 10, 100, 5, 20]], extra: (w, r) => [['Current phase', -Math.atan2(reactance(w), r) / rad, '°'],
        ['Average power', 100 * r / (r * r + reactance(w) ** 2), 'W']] }),
    23: {
      title: 'Count standing waves inside a cavity',
      description: 'View a rectangular cavity from above at a crest in time. The electric field points out of the page in gold regions and into the page in blue. The cavity is 20 cm across and 30 cm long.',
      controls: [['Half waves across', '', 1, 4, 1, 1], ['Half waves along', '', 1, 5, 1, 2]],
      draw(w, m, n) {
        return '<g shape-rendering="crispEdges">' + repeat(40, j => repeat(60, i => {
          const a = sin(m * PI * (j + .5) / 40) * sin(n * PI * (i + .5) / 60);
          const shade = (a > 0 ? gold : blue) + Math.round(240 * abs(a)).toString(16).padStart(2, '0');
          return box(120 + i * 5, 29 + j * 5, 5.2, 5.2, shade, 'none', 0);
        })) + '</g>' + box(120, 29, 300, 200, 'none', pale, 0) + label(270, 251, '30 cm') +
          label(105, 135, '20 cm', pale, 'end');
      },
      readings: (m, n) => [['Frequency', .149896229 * hypot(m / .2, n / .3), 'GHz'], ['Interior node lines', m + n - 2]]
    },
    24: chart('Slow a packet near cutoff',
      'The guide is empty. The horizontal scale gives frequency divided by the lowest cutoff. The gold curve shows how quickly a narrow packet travels along the guide.',
      ['Frequency / cutoff', '', 1, 3, .01, 1.25], ['Group speed', 'c', 0, 1], guidedSpeed,
      { extra: f => [['Phase speed', f === 1 ? 'Undefined at cutoff' : fmt(1 / guidedSpeed(f)) + ' c'],
        ['Axial wavelength', f === 1 ? 'Infinite limit' : fmt(1 / guidedSpeed(f)) + ' λ₀']] }),
    25: chart('View a neutral current from a moving frame',
      'A wire has zero net charge density in its rest frame and a positive current along x. Boost along x. Use the original current density divided by c as the unit for both plotted quantities.',
      ['Frame velocity', 'c', -.9, .9, .01, .6], ['Charge density', '', -2.5, 2.5], b => -boost(b) * b,
      { compare: ['Current density / c', boost], axis: 'Normalized components', extra: b => [['Invariant square', (-boost(b) * b) ** 2 - boost(b) ** 2]] }),
    26: chart('Change a magnetic field by changing frame',
      'In the lab there is only a 1 μT magnetic field along z. Move along x and compare the transformed Bz with Ey divided by c. The electric field changes sign when the velocity reverses.',
      ['Frame velocity', 'c', -.8, .8, .01, .6], ['Transformed Bz', 'μT', -1.6, 1.8], boost,
      { axis: 'Field components', compare: ['Transformed Ey / c', b => -b * boost(b)],
        extra: b => [['Electric field', -b * boost(b) * 299.792458, 'V/m']] }),
    27: chart('Find the energy in a coaxial cable',
      'An ideal cable has conductor radii 1 mm and 5 mm and carries 2 A at 10 V. Move an imaginary boundary through its insulating gap. The plotted power counts only the area from the inner conductor to your boundary.',
      ['Boundary radius', 'mm', 1, 5, .01, 2], ['Enclosed power', 'W', 0, 20],
      r => 20 * Math.log(r) / Math.log(5),
      { extra: r => [['Local flux density', 20 / (2 * PI * Math.log(5) * r ** 2), 'MW/m²'], ['Total power', 20, 'W']] }),
    28: chart('Shrink a charged shell',
      'Keep 1 nC on a thin spherical shell in vacuum. The field vanishes inside. Compare the total electric energy outside the shell with the amount stored between one and two shell radii.',
      ['Shell radius', 'mm', .5, 4.5, .05, 1], ['Total energy', 'μJ', 0, 10], a => 4.493776 / a,
      { compare: ['Between a and 2a', a => 2.246888 / a], axis: 'Field energy' }),
    29: {
      title: 'Read momentum from curvature',
      description: 'An electron starts at the bottom of its circular orbit in a uniform field out of the page. Change the momentum or the field. The drawing uses one length scale.',
      controls: [['Momentum', 'MeV/c', 30, 150, 5, 90], ['Field magnitude', 'T', .5, 2, .1, 1]],
      draw(w, p, b) {
        const d = 100 * p / (299.792458 * b);
        return repeat(5, j => repeat(11, i => circle(45 + i * 45, 35 + j * 46, 1.8, '#46617e'))) +
          circle(270, 230 - d, d, 'none', blue, 2.5) + line(270, 230, 270, 230 - d, pale, 1.6, '4 4') +
          circle(270, 230 - d, 3, pale) + arrow(270, 230, 270 + p * .66, 230, gold, 3) +
          circle(270, 230, 5, gold) + line(46, 184, 96, 184, white, 2) + label(71, 167, '0.5 m');
      },
      readings: (p, b) => [['Orbit radius', p / (299.792458 * b), 'm'], ['Magnetic rigidity', p / 299.792458, 'T m']]
    },
    30: chart('Identify the spacing of crystal planes',
      'Use a wavelength of 0.10 nm and first-order reflection. Vary the spacing between neighboring parallel planes. The angle is measured from a plane. A detector records twice that angle.',
      ['Plane spacing', 'nm', .05, .45, .005, .2], ['Glancing angle', '°', 0, 92],
      d => Math.asin(.05 / d) / rad, { extra: d => [['Detector angle', 2 * Math.asin(.05 / d) / rad, '°'], ['Max. geometric order', Math.floor(20 * d + 1e-10)]] }),
    31: {
      title: 'Rotate the field in an anisotropic material',
      description: 'In principal axes the horizontal response coefficient is 2 and the vertical one is 1. Rotate a unit electric field (blue). The induced dipole (gold) traces an ellipse.',
      controls: [['Field angle', '°', 0, 360, 1, 45]],
      draw(w, a) {
        const u = cos(a * rad), v = sin(a * rad);
        return line(45, 129, 495, 129, edge, 1) + line(270, 15, 270, 243, edge, 1) +
          circle(270, 129, 89, 'none', '#385773', 2) +
          trace(200, t => [270 + 178 * cos(2 * PI * t), 129 - 89 * sin(2 * PI * t)], '#754f38', 2) +
          arrow(270, 129, 270 + 178 * u, 129 - 89 * v, gold, 4) +
          arrow(270, 129, 270 + 89 * u, 129 - 89 * v, blue, 2.6) + circle(270, 129, 4, white);
      },
      readings: a => [['Dipole magnitude', hypot(2 * cos(a * rad), sin(a * rad))], ['Along field', 1 + cos(a * rad) ** 2],
        ['Transverse', -sin(a * rad) * cos(a * rad)]]
    },
    32: chart('Follow a wave into a conductor',
      'Depth is measured in skin depths. The gold curve is the electric-field amplitude. The dashed curve is the fraction of the initial time-averaged power flux that remains.',
      ['Depth', 'δ', 0, 4, .02, 1], ['Field fraction', '', 0, 1], x => exp(-x),
      { compare: ['Power fraction', x => exp(-2 * x)], axis: 'Fraction remaining', extra: x => [['Phase lag', x / rad, '°']] }),
    33: chart('Share a beam across an interface',
      'Send a beam normally from air into a lossless nonmagnetic medium. Change the second refractive index. The plotted fractions refer to power, while the signed readout refers to electric field.',
      ['Second index', '', 1, 4, .05, 1.5], ['Reflected power', '%', 0, 100], n => 100 * reflect(n) ** 2,
      { compare: ['Transmitted power', n => 400 * n / (1 + n) ** 2], axis: 'Fraction of incident power', extra: n => [['Field reflection', reflect(n)]] }),
    34: {
      title: 'Change the sign of the magnetic moment',
      description: 'Look down the applied field axis. The gold arrow is the projection of the angular momentum in the perpendicular plane. Reverse the sign of the gyromagnetic ratio to reverse precession.',
      controls: [['Time', 's', 0, 6, .02, 1], ['Gyromagnetic ratio', 'rad/(s T)', -4, 4, .1, 1]],
      draw(w, t, g) {
        const a = -g * .5 * t;
        return circle(270, 129, 93, 'none', '#435976', 1.4) + line(149, 129, 391, 129) +
          line(270, 16, 270, 242) + label(414, 135, 'x') + label(290, 27, 'y') +
          arrow(270, 129, 270 + 93 * cos(a), 129 - 93 * sin(a), gold, 3.6) +
          circle(270, 129, 11, paper, blue, 2) + circle(270, 129, 3, blue) + label(57, 39, 'B = 0.5 T', blue, 'start');
      },
      readings: (t, g) => [['Angular velocity', -.5 * g, 'rad/s'], ['Total angle', -.5 * g * t / rad, '°']]
    },
    35: chart('Polarize a collection of two-state moments',
      'Tune the signed field energy divided by thermal energy. Compare the net moment per particle (gold) with the fraction occupying the state whose moment is positive (blue).',
      ['μB / kBT', '', -4, 4, .02, .5], ['Mean moment / μ', '', -1, 1], x => Math.tanh(x),
      { compare: ['Positive fraction', x => .5 * (1 + Math.tanh(x))], axis: 'Normalized value', extra: x => [['Negative fraction', .5 * (1 - Math.tanh(x))]] }),
    36: chart('Find a self-consistent magnetization',
      'In a simple mean-field model the trial magnetization produces an internal field. The returned value must agree with the trial. Lower the temperature ratio through 1 and count the intersections.',
      ['Trial fraction m', '', -1, 1, .01, .5], ['Returned fraction', '', -1, 1], (m, t) => Math.tanh(m / t),
      { controls: [['Temperature / Tc', '', .4, 1.6, .02, .8]], compare: ['Trial fraction', m => m], axis: 'Magnetization fraction',
        extra: (m, t) => [['Slope at zero', 1 / t]] }),
    37: {
      title: 'Trace a magnetic hysteresis loop',
      description: 'Follow one sinusoidal drive cycle. A simple elliptical loop models a lagging response. Change the out-of-phase component while holding the peak drive at 100 A/m. The loop area is the loss per volume per cycle.',
      controls: [['Drive phase', '°', 0, 360, 1, 90], ['Lag component', 'T', 0, .6, .02, .3]],
      draw(w, phase, b) {
        const xy = a => [270 + 169 * cos(a), 129 - 125 * (.6 * cos(a) + b * sin(a))];
        return line(58, 129, 497, 129) + line(270, 12, 270, 246) +
          label(490, 158, 'H') + label(243, 28, 'B') +
          trace(250, u => xy(2 * PI * u), gold, 2.7, '#ffbb781a') + circle(...xy(phase * rad), 5.7, blue, paper);
      },
      readings: (a, b) => [['Cycle loss density', 100 * PI * b, 'J/m³'], ['Drive H', 100 * cos(a * rad), 'A/m'],
        ['Flux density B', .6 * cos(a * rad) + b * sin(a * rad), 'T']]
    },
    38: {
      title: 'Bend a beam with a tip load',
      description: 'A 10 N downward force acts at the free end of a cantilever. The flexural rigidity EI is 500 N m². Deflection is exaggerated by a factor of five. Compare the tip drop for two beam lengths.',
      controls: [['Beam length', 'm', .5, 2, .02, 1]],
      draw(w, L) {
        const X = 64 + 202 * L, Y = 90 + 202 * L ** 3 / 30;
        return box(39, 26, 25, 183, '#33455a') + line(64, 90, 479, 90, edge, 1.5, '5 5') +
          trace(90, t => [64 + 202 * L * t, 90 + 202 * L ** 3 * t * t * (3 - t) / 60], blue, 7) +
          arrow(X, Y + 6, X, Y + 76, gold, 3) + label(X - 17, Y + 62, '10 N', gold, 'end') +
          label(64, 235, 'Fixed end', pale, 'start');
      },
      readings: L => [['Tip drop', 1000 * L ** 3 / 150, 'mm'], ['Support moment', 10 * L, 'N m']]
    },
    39: chart('Two speeds in one solid',
      'Hold the bulk modulus at 50 GPa and the mass density at 2,500 kg/m³. Increase the shear modulus. The two curves describe small bulk waves in an isotropic solid.',
      ['Shear modulus', 'GPa', 0, 60, 1, 30], ['Longitudinal', 'km/s', 0, 8], g => sqrt((50 + 4 * g / 3) / 2.5),
      { compare: ['Transverse', g => sqrt(g / 2.5)], axis: 'Wave speed', extra: g => [['Poisson ratio', (150 - 2 * g) / (300 + 2 * g)]] }),
    40: chart('Narrow a horizontal pipe',
      'Water enters a wide part of an ideal pipe at 2 m/s. Reduce the ratio of throat area to inlet area. The pressure difference is the inlet pressure minus the throat pressure.',
      ['Throat / inlet area', '', .25, 1, .01, .5], ['Pressure drop', 'kPa', 0, 32], r => 2 * (1 / (r * r) - 1),
      { extra: r => [['Throat speed', 2 / r, 'm/s'], ['Inlet speed', 2, 'm/s']] }),
    41: chart('Follow a viscous flow from wall to wall',
      'In a pipe of radius 2 mm a steady axial pressure gradient drives a fluid of viscosity 0.01 Pa s. Cross the diameter. The dashed line is the average axial speed over the disk.',
      ['Transverse position', 'mm', -2, 2, .02, 0], ['Local speed', 'cm/s', 0, 20], (r, g) => .01 * g * (1 - r * r / 4),
      { controls: [['Pressure drop per m', 'Pa/m', 200, 2000, 100, 1000]], compare: ['Mean speed', (r, g) => .005 * g],
        axis: 'Axial speed', extra: (r, g) => [['Volume flow', .0002 * PI * g, 'mL/s']] }),
    42: chart('Measure circles on a sphere',
      'Start at the north pole of a sphere of unit radius. Use distance along a meridian as the radius of each surface circle. The dashed line shows the flat-space result.',
      ['Surface radius', 'rad', 0, 3.14, .01, 1.57], ['Surface circle', '', 0, 20], a => 2 * PI * sin(a),
      { compare: ['Flat circle', a => 2 * PI * a], axis: 'Circumference / sphere radius',
        extra: a => [['Ratio to flat', a === 0 ? 1 : sin(a) / a]] }),
  };
});
