Feynman.add('1-38', 'intro', {
 "title": "Why does a hydrogen atom have a preferred size?",
 "model": true,
 "groups": [
  {
   "body": "<p>An electron and a proton attract. A purely electrostatic energy calculation rewards bringing them closer and closer together. But localizing an electron in a smaller region requires a wider range of momenta. That costs kinetic energy. The two changes scale differently with the size of the region.</p>"
  },
  {
   "body": "<p>Treat the proton as fixed and use <span class=\"fl-inline\">r</span> for a characteristic width of the electron cloud. A wave assembled from momenta confined to a very narrow range extends over a large distance. To concentrate it on scale <span class=\"fl-inline\">r</span>, a spread of order <span class=\"fl-inline\">\\hbar/r</span> is required. In a state with no preferred direction the average momentum can vanish while the mean squared momentum is positive.</p><p>Use <span class=\"fl-inline\">p\\sim\\hbar/r</span> in the nonrelativistic kinetic energy. For attraction at separation of order <span class=\"fl-inline\">r</span> use <span class=\"fl-inline\">-ke^2/r</span>, with <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. Together they give the size estimate</p><span class=\"fl-display\">E(r)\\approx\\frac{\\hbar^2}{2mr^2}-\\frac{ke^2}{r}.</span><p>Shrinking the cloud by a factor of two makes the attractive term twice as negative. The positive kinetic cost becomes four times as large. Sufficiently tight confinement must eventually raise the total energy in this model.</p>",
   "heading": "Estimate both contributions with the same length"
  },
  {
   "body": "<p>Differentiate both terms. At a stationary point the two slopes cancel. Multiplying by <span class=\"fl-inline\">r^3</span> removes the denominators.</p><span class=\"fl-display\">\\frac{dE}{dr}=-\\frac{\\hbar^2}{mr^3}+\\frac{ke^2}{r^2}=0</span><span class=\"fl-display\">r=\\frac{\\hbar^2}{mke^2}=a_0.</span><p>For <span class=\"fl-inline\">r&lt;a_0</span> the slope is negative, and for <span class=\"fl-inline\">r&gt;a_0</span> it is positive. The stationary point is a minimum. The length <span class=\"fl-inline\">a_0</span> is about <span class=\"fl-inline\">5.29\\times10^{-11}</span> m, the Bohr radius. Measure lengths in units of <span class=\"fl-inline\">a_0</span> and energies in hartrees <span class=\"fl-inline\">ke^2/a_0</span> to see the competition directly.</p><div class=\"fl-lab\"></div>",
   "heading": "Find the size of minimum energy"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">r=a_0</span> the positive term is half the magnitude of the negative term. The total energy is <span class=\"fl-inline\">-ke^2/(2a_0)</span>, about <span class=\"fl-inline\">-13.6</span> eV. Zero energy here refers to a separated electron and proton at rest.</p><p>A scale estimate by itself cannot establish precise numerical coefficients. In this special case the energy formula can also be obtained exactly for a normalized exponential trial wavefunction proportional to <span class=\"fl-inline\">e^{-|\\mathbf x|/r}</span>. Its best width gives the nonrelativistic hydrogen ground state for a fixed proton. The width describes a distribution of positions, with no prescribed circular orbit.</p>",
   "heading": "Interpret the minimum carefully"
  },
  {
   "body": "<p>Replace the proton by a fixed nucleus of charge <span class=\"fl-inline\">+2e</span> and keep just one electron. What happens to the preferred width and binding energy in this model?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The attraction coefficient doubles. The equation for the minimizing radius gives <span class=\"fl-inline\">r=a_0/2</span>. At that radius the kinetic and potential terms both increase in magnitude by a factor of four. The binding energy grows from about 13.6 eV to 54.4 eV.</p>"
  }
 ]
});
