Feynman.add('3-21', 'intro', {
 "title": "How can a steady voltage produce an alternating current?",
 "model": true,
 "groups": [
  {
   "body": "<p>Separate two superconductors by a very thin barrier. A cooperative quantum state on each side can be described by a complex amplitude with a well-defined phase. Coupling through the barrier makes the current depend on the phase difference. A fixed voltage can make that difference advance steadily, producing an oscillating pair current.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">\\psi_1=\\sqrt{n_1}e^{i\\theta_1}</span> and <span class=\"fl-inline\">\\psi_2=\\sqrt{n_2}e^{i\\theta_2}</span> describe the two sides in a simplified weak-link model. A real transfer energy <span class=\"fl-inline\">K</span> couples them. Ignore magnetic flux across the link for the moment and use a gauge with zero line integral of the vector potential.</p><span class=\"fl-display\">i\\hbar\\dot\\psi_1=E_1\\psi_1-K\\psi_2,\\qquad i\\hbar\\dot\\psi_2=E_2\\psi_2-K\\psi_1.</span><p>To find the exchange rate, differentiate <span class=\"fl-inline\">n_1=\\psi_1^*\\psi_1</span>. Insert the first evolution equation and its conjugate. The terms containing <span class=\"fl-inline\">E_1</span> cancel. Only the imaginary part of the cross product of amplitudes remains.</p><span class=\"fl-display\">\\dot n_1=-\\frac{2K}{\\hbar}\\sqrt{n_1n_2}\\sin(\\theta_2-\\theta_1).</span><p>The other side gains what this side loses. With large reservoirs and an orientation chosen for positive current, the charge flow has the Josephson form <span class=\"fl-inline\">I=I_c\\sin\\phi</span>. The critical current <span class=\"fl-inline\">I_c</span> depends on the junction. In a magnetic field the physical phase difference includes the compensating vector-potential line integral.</p>",
   "heading": "Begin with a two-amplitude model"
  },
  {
   "body": "<p>A stationary amplitude of energy <span class=\"fl-inline\">E</span> rotates as <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>. A voltage difference changes the pair energy by an amount of magnitude <span class=\"fl-inline\">2e|V|</span> because each pair carries charge magnitude <span class=\"fl-inline\">2e</span>. With consistent phase and voltage orientations the Josephson phase relation is <span class=\"fl-inline\">\\dot\\phi=2eV/\\hbar</span>.</p><p>For a constant voltage integrate once and substitute into the current relation.</p><span class=\"fl-display\">I(t)=I_c\\sin\\left(\\phi_0+\\frac{2eV}{\\hbar}t\\right),\\qquad f=\\frac{2e|V|}{h}.</span><div class=\"fl-lab\"></div>",
   "heading": "Connect a voltage to a phase rate"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">1\\,\\mu\\mathrm V</span> the frequency is about 484 MHz. The voltage determines the rate of phase advance, while the barrier controls the scale of the current. The idealized calculation concerns the coherent pair contribution. Real junction capacitance, other charge transport and the surrounding circuit can change the measured current.</p><p>At zero voltage the phase can remain fixed. A nonzero initial phase can therefore support steady current without a voltage drop. This connection between macroscopic phase and charge transport explains why interference between two junctions is sensitive to magnetic flux.</p>",
   "heading": "Compare zero and nonzero voltage"
  },
  {
   "body": "<p>At fixed nonzero voltage, what is the average ideal pair current over a whole number of periods? What changes if the voltage is doubled?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The positive and negative halves of the sine cancel, giving zero average over complete periods. Doubling the voltage doubles the frequency and halves the period. The amplitude remains <span class=\"fl-inline\">I_c</span> in the ideal model. A zero time average alone does not imply that the instantaneous current vanishes.</p>"
  }
 ]
});
