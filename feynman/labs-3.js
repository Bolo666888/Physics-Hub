/* global FeynmanModels */
'use strict';
FeynmanModels.register(3, ({
  chart, line, circle, box, path, label, arrow, trace, repeat,
  fmt, rad, cos, sin, sqrt, PI, exp, abs, hypot, gold, blue, violet, pale, edge, paper, white
}) => {
  const spinOne = a => [cos(a * rad / 2) ** 4, .5 * sin(a * rad) ** 2, sin(a * rad / 2) ** 4];
  const spinMeans = (t, a) => [sin(t * rad) * cos(a * rad), sin(t * rad) * sin(a * rad), cos(t * rad)];
  const hall = (b, n) => 12.483018 * b / n;
  // Horizontal position on the energy diagram, then energy relative to a site.
  const orbitals = [[290, -2], [212, -1], [368, -1], [212, 1], [368, 1], [290, 2]];
  return {
    1: chart('Count detections in a small screen patch',
      'The left slit alone gives a 4% chance of a hit here. Change the right-slit probability and the path difference. Compare a coherent beam with one whose alternatives leave distinct records.',
      ['Path difference', 'λ', -1, 1, .005, .5], ['Coherent hits', '%', 0, 36], (d, p) => 4 + p + 4 * sqrt(p) * cos(2 * PI * d),
      { controls: [['Right slit alone', '%', 0, 16, .25, 9]], compare: ['Recorded paths', (d, p) => 4 + p], axis: 'Hit probability' }),
    2: chart('Localize a Gaussian wave packet',
      'Follow the position density of a minimum-uncertainty packet. Reduce its position spread and compare the momentum spread. Frequencies in the wave superposition must cover a wider range.',
      ['Position', 'nm', -6, 6, .05, 0], ['Position density', 'nm⁻¹', 0, 1.6], (x, s) => exp(-.5 * (x / s) ** 2) / (sqrt(2 * PI) * s),
      { controls: [['Position spread', 'nm', .25, 2, .05, 1]], extra: (x, s) => [['Momentum spread', .5 / s, 'ℏ/nm'], ['Spread product', .5, 'ℏ']] }),
    3: chart('Insert a pair of intermediate states',
      'A horizontal preparation meets a vertical analyzer. Compare a coherent resolution of the identity with a device that records the intermediate polarization and discards its result.',
      ['Intermediate basis', '°', 0, 90, 1, 45], ['Coherent result', '%', 0, 52], () => 0,
      { compare: ['With a record', a => 50 * sin(2 * a * rad) ** 2], axis: 'Vertical output probability',
        extra: a => [['One path amplitude', .5 * sin(2 * a * rad)]] }),
    4: chart('Send two particles into a beam splitter',
      'One particle enters each port. A coincidence means one leaves each output. The blue curve describes distinguishable arrivals. The other two cases use indistinguishable particles in matching internal states.',
      ['Reflection probability', '%', 0, 100, 1, 50], ['Boson coincidence', '%', 0, 100], r => 100 * (1 - .02 * r) ** 2,
      { compare: ['Distinguishable', r => 100 - 2 * r * (1 - r / 100)], axis: 'Coincidence probability',
        extra: () => [['Fermion coincidence', 100, '%']] }),
    5: {
      title: 'Rotate a spin-one analyzer',
      description: 'The atoms start in the +1 state along z. Tilt the analyzing direction and track all three possible projections. The bars display probabilities over many identically prepared trials.',
      controls: [['Analyzer tilt', '°', 0, 180, 1, 90]],
      draw(w, a) {
        const p = spinOne(a);
        return line(64, 40, 494, 40, edge, 1, '5 5') + line(64, 208, 494, 208, edge) +
          label(58, 45, '1', pale, 'end') + label(58, 213, '0', pale, 'end') +
          repeat(3, i => box(105 + 142 * i, 208 - 168 * p[i], 67, 168 * p[i], [gold, blue, violet][i]) +
            label(138 + 142 * i, 236, ['+1', '0', '−1'][i], white));
      },
      readings: a => spinOne(a).map((p, i) => [['+1', '0', '−1'][i] + ' outcome', 100 * p, '%'])
    },
    6: chart('Turn a spinor through two full rotations',
      'The solid curve is the real amplitude for remaining spin up after a y rotation. The dashed curve gives the direct spin probability. Compare a 360° rotation with 720° using the third readout.',
      ['Rotation angle', '°', 0, 720, 2, 360], ['Up amplitude', '', -1, 1], a => cos(a * rad / 2),
      { compare: ['Up probability', a => cos(a * rad / 2) ** 2], axis: 'Amplitude or probability',
        extra: a => [['Bright port probability', 50 * (1 + cos(a * rad / 2)), '%']] }),
    7: {
      title: 'Watch a relative phase advance',
      description: 'The two energy eigenstates start with equal, in-phase amplitudes. Use the first as a fixed reference. The energy difference is given as a frequency ΔE/h. The arrows show phases, each normalized to unit length.',
      controls: [['Time', 'ns', 0, 4, .01, .25], ['Energy gap / h', 'GHz', .25, 2, .05, 1]],
      draw(w, t, f) {
        const a = -2 * PI * t * f;
        return circle(270, 129, 94, 'none', '#40577a') + line(140, 129, 400, 129) + line(270, 18, 270, 239) +
          arrow(270, 129, 364, 129, blue, 5) + arrow(270, 129, 270 + 94 * cos(a), 129 - 94 * sin(a), gold, 3) +
          label(421, 135, 'Reference', blue, 'start') + circle(270, 129, 4, white);
      },
      readings: (t, f) => [['Relative phase', -360 * t * f, '°'], ['Return probability', 100 * cos(PI * t * f) ** 2, '%'], ['Period', 1 / f, 'ns']]
    },
    8: chart('Follow tunneling between two configurations',
      'Prepare a localized state L. A constant coupling allows transfer to R. The control A/h gives the coupling as a frequency. Watch the two probabilities trade places.',
      ['Time', 'ps', 0, 200, .5, 25], ['State R', '%', 0, 100], (t, f) => 100 * sin(.002 * PI * f * t) ** 2,
      { controls: [['Coupling A/h', 'GHz', 2, 20, 1, 10]], axis: 'Probability', compare: ['State L', (t, f) => 100 * cos(.002 * PI * f * t) ** 2],
        extra: (t, f) => [['Energy gap / h', 2 * f, 'GHz']] }),
    9: chart('Detune a resonant drive',
      'Pulse length is in units of a resonant π pulse. Change the drive detuning relative to the on-resonance Rabi frequency. The dashed line marks the maximum possible transfer at that detuning.',
      ['Pulse duration', 'π pulses', 0, 4, .01, 1], ['Excited population', '%', 0, 100], (t, d) => 100 * sin(.5 * PI * t * hypot(1, d)) ** 2 / (1 + d * d),
      { controls: [['Detuning Δ/Ω', '', -3, 3, .05, 0]], compare: ['Transfer ceiling', (t, d) => 100 / (1 + d ** 2)], axis: 'Population' }),
    10: chart('Bring two levels through a crossing',
      'Two localized states have uncoupled energies +ε and −ε. Increase the coupling and sweep the energy bias. Watch whether the measured levels can cross.',
      ['Bias ε', 'eV', -2, 2, .02, 0], ['Upper energy', 'eV', -2.4, 2.4], (x, a) => hypot(x, a),
      { controls: [['Coupling', 'eV', 0, 1, .02, .4]], compare: ['Lower energy', (x, a) => -hypot(x, a)],
        axis: 'Energy', extra: (x, a) => [['Gap', 2 * hypot(x, a), 'eV']] }),
    11: {
      title: 'Read a two-state system along three axes',
      description: 'A pure state has polar angle θ and relative phase φ. Each bar gives the signed mean of a Pauli measurement. Its endpoints correspond to −1 and +1. A single trial still yields only one of those two values.',
      controls: [['Polar angle θ', '°', 0, 180, 1, 90], ['Relative phase φ', '°', 0, 360, 1, 45]],
      draw(w, t, a) {
        const means = spinMeans(t, a);
        return repeat(3, i => {
          const x = 289 + 175 * means[i], y = 42 + 66 * i;
          return label(71, y + 6, ['x', 'y', 'z'][i], white) +
            line(114, y, 464, y, '#2f4059', 12) + line(289, y, x, y, [gold, blue, violet][i], 12);
        }) + line(289, 19, 289, 203, white, 1.5) +
          label(114, 231, '−1') + label(289, 231, '0') + label(464, 231, '+1');
      },
      readings: (t, a) => spinMeans(t, a).map((v, i) => [['x mean', 'y mean', 'z mean'][i], v])
    },
    12: chart('Split the two opposite-spin states',
      'Focus on the pair with total magnetic projection zero. Use the positive zero-field hyperfine splitting A as the energy unit. The field bias gives a diagonal energy difference in this two-state subspace.',
      ['Field bias / A', '', -3, 3, .03, 0], ['Upper energy', 'A', -2, 2], x => -.25 + .5 * hypot(1, x),
      { compare: ['Lower energy', x => -.25 - .5 * hypot(1, x)], axis: 'Energy', extra: x => [['Separation', hypot(1, x), 'A']] }),
    13: chart('Track a particle through a crystal band',
      'In a chain with equal nearest-neighbor transfer A, move the phase difference between adjacent sites across the first Brillouin zone. Compare energy, group velocity and curvature.',
      ['Phase ka', 'π', -1, 1, .005, .5], ['Energy shift', 'A', -2, 2], q => -2 * cos(PI * q),
      { extra: q => [['Group velocity', 2 * sin(PI * q), 'Aa/ℏ'], ['Curvature', 2 * cos(PI * q), 'Aa²']] }),
    14: chart('Read the sign of a Hall voltage',
      'A slab 0.5 mm thick carries 10 mA along x. Sweep the magnetic field along z. Compare single-carrier samples with the same number density and opposite carrier charge.',
      ['Magnetic field', 'T', -1, 1, .01, .5], ['Holes', 'mV', -13, 13], hall,
      { controls: [['Carrier density', '10²²/m³', 1, 10, .5, 2]], axis: 'Hall voltage', compare: ['Electrons', (b, n) => -hall(b, n)] }),
    15: {
      title: 'Fill the six orbitals of a ring',
      description: 'Change the number of π electrons in a six-site model with coupling A. Each line can hold two opposite spins. The display uses one possible filling when levels tie. Energies are relative to the on-site energy.',
      controls: [['Electrons', '', 0, 12, 1, 6]],
      draw(w, n) {
        return repeat(4, k => label(65, [32, 80, 186, 237][k], ['+2A', '+A', '−A', '−2A'][k], pale, 'start')) +
          orbitals.map(([x, e], i) => {
            const y = 132 - e * 51;
            return line(x - 51, y, x + 51, y, edge, 2.6) +
              (n > 2 * i ? arrow(x - 11, y + 14, x - 11, y - 14, gold, 2.6, 8) : '') +
              (n > 2 * i + 1 ? arrow(x + 11, y - 14, x + 11, y + 14, blue, 2.6, 8) : '');
          }).join('');
      },
      readings: n => [['Occupied energy sum', orbitals.reduce((s, [, e], i) => s + e * Math.min(2, Math.max(0, n - 2 * i)), 0), 'A'],
        ['Next orbital energy', n === 12 ? 'All filled' : fmt(orbitals[Math.floor(n / 2)][1]) + ' A']]
    },
    16: chart('Find a particle in a box',
      'Choose the energy level of a particle in a one-dimensional infinite well of length L. Compare the density at the pointer with the integrated probability from the left wall up to that point.',
      ['Position', 'L', 0, 1, .005, .5], ['Probability density', '1/L', 0, 2], (x, n) => 2 * sin(n * PI * x) ** 2,
      { controls: [['Level n', '', 1, 8, 1, 2]], samples: 700,
        extra: (x, n) => [['Left of pointer', 100 * (x - sin(2 * n * PI * x) / (2 * n * PI)), '%'], ['Energy', n * n, 'E₁']] }),
    17: chart('Break a reflection symmetry',
      'Start in the even state of a two-site system. The dimensionless bias b makes the two sites inequivalent. Watch how much of the initially even population can become odd.',
      ['Time', 'ℏ/A', 0, 8, .01, 2], ['Odd probability', '%', 0, 100],
      (t, b) => 100 * b * b * sin(hypot(1, b) * t) ** 2 / (1 + b * b),
      { controls: [['Bias b', '', 0, 3, .05, .6]], compare: ['Transfer ceiling', (t, b) => 100 * b * b / (1 + b * b)], axis: 'Odd probability' }),
    18: chart('Measure a pair with zero total spin',
      'Use two analyzers on a spin-half singlet. Vary the angle between the measurement axes and compare the probabilities of matching and opposite signs over repeated trials.',
      ['Angle between axes', '°', 0, 180, 1, 60], ['Matching signs', '%', 0, 100], a => 100 * sin(a * rad / 2) ** 2,
      { compare: ['Opposite signs', a => 100 * cos(a * rad / 2) ** 2], axis: 'Pair probability', extra: a => [['Correlation', -cos(a * rad)]] }),
    19: chart('Find the most likely radial shell',
      'Compare the radial probability density of the hydrogen 1s state with the volume density scaled to its value at the nucleus. The horizontal coordinate is the distance in Bohr radii.',
      ['Radius', 'a₀', 0, 6, .01, 1], ['Radial density × a₀', '', 0, 1], r => 4 * r ** 2 * exp(-2 * r),
      { compare: ['Scaled volume density', r => exp(-2 * r)], axis: 'Scaled densities',
        extra: r => [['Inside radius', 100 * (1 - exp(-2 * r) * (1 + 2 * r + 2 * r * r)), '%']] }),
    20: chart('Follow a quantum average under a force',
      'The initial mean position is 0 and the initial mean velocity is 2 in the chosen units. The particle has unit mass. Vary the uniform force and watch the mean position and momentum.',
      ['Time', '', 0, 4, .05, 2], ['Mean position', '', -8, 16], (t, f) => 2 * t + .5 * f * t * t,
      { controls: [['Force', '', -2, 1, .1, -1]], extra: (t, f) => [['Mean momentum', 2 + f * t], ['Acceleration', f]] }),
    21: chart('Convert a dc voltage into a phase rate',
      'An ideal Josephson junction starts at zero phase difference. Set a constant voltage and follow the pair current in units of its critical value. This model omits other circuit currents.',
      ['Time', 'ns', 0, 6, .005, .5], ['Pair current / Ic', '', -1, 1], (t, v) => sin(2 * PI * .4835978484 * v * t),
      { controls: [['Voltage', 'μV', 0, 4, .1, 1]], samples: 1000, extra: (t, v) => [['Frequency', .4835978484 * v, 'GHz'], ['Phase turns', .4835978484 * t * v]] }),
  };
});
