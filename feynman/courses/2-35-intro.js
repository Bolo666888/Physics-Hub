Feynman.add('2-35', 'intro', {
 "title": "How does a population imbalance become a magnet?",
 "model": true,
 "groups": [
  {
   "body": "<p>A sample contains many independent particles, each with two allowed magnetic moment projections along an applied field. One projection lowers the particle’s energy and the other raises it. At finite temperature both occur. To calculate the net magnetization, count the occupations of the two states.</p>"
  },
  {
   "body": "<p>Take <span class=\"fl-inline\">B</span> as a signed field along the measuring axis. Call the two projections <span class=\"fl-inline\">+\\mu</span> and <span class=\"fl-inline\">-\\mu</span> with <span class=\"fl-inline\">\\mu&gt;0</span>. The energy is <span class=\"fl-inline\">-\\mu_z B</span>, so the corresponding energies are <span class=\"fl-inline\">-\\mu B</span> and <span class=\"fl-inline\">+\\mu B</span>. For equal degeneracies in thermal equilibrium their weights are <span class=\"fl-inline\">e^x</span> and <span class=\"fl-inline\">e^{-x}</span>, where <span class=\"fl-inline\">x=\\mu B/(k_\\mathrm BT)</span>.</p><p>Divide each weight by their sum to obtain probabilities. The mean projection is the value of each possible moment times its own probability, added together.</p><span class=\"fl-display\">p_\\pm=\\frac{e^{\\pm x}}{e^x+e^{-x}}</span><span class=\"fl-display\">\\langle\\mu_z\\rangle=\\mu(p_+-p_-)=\\mu\\tanh x.</span><p>For number density <span class=\"fl-inline\">n</span>, the magnetization is <span class=\"fl-inline\">M=n\\langle\\mu_z\\rangle</span>. At zero field the probabilities are equal, so a sample full of magnetic moments can have zero average magnetization.</p><div class=\"fl-lab\"></div>",
   "heading": "Keep the energies and moment signs paired"
  },
  {
   "body": "<p>At weak field or high temperature <span class=\"fl-inline\">|x|\\ll1</span>. Expand the exponentials as <span class=\"fl-inline\">e^{\\pm x}\\approx1\\pm x</span>. The probability difference becomes <span class=\"fl-inline\">2x/2=x</span>. Thus</p><span class=\"fl-display\">M\\approx\\frac{n\\mu^2B}{k_\\mathrm BT}.</span><p>The linear response decreases as <span class=\"fl-inline\">1/T</span>. When <span class=\"fl-inline\">x</span> is large and positive, almost all particles occupy the positive-moment state and <span class=\"fl-inline\">M</span> approaches <span class=\"fl-inline\">n\\mu</span>. At <span class=\"fl-inline\">x=1</span> the probabilities are about 0.881 and 0.119, giving a net moment of about <span class=\"fl-inline\">0.762\\mu</span> per particle.</p>",
   "heading": "Read the two limits"
  },
  {
   "body": "<p>The energy difference between these two states is <span class=\"fl-inline\">2\\mu |B|</span>. An oscillating transverse magnetic field can drive transitions when its photon energy <span class=\"fl-inline\">hf</span> matches that separation. The same splitting therefore appears in a static population measurement and in a frequency measurement. Transition strengths, relaxation and interactions determine the detailed resonance line.</p><p>This two-state model assumes independent moments with equal statistical weights before the field is applied. Strong exchange interactions require a different account of collective behavior.</p>",
   "heading": "Connect the splitting to resonance"
  },
  {
   "body": "<p>The field and the absolute temperature both double. What happens to equilibrium polarization and the resonance frequency?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The ratio <span class=\"fl-inline\">\\mu B/(k_\\mathrm BT)</span> stays unchanged, so the occupation probabilities and mean moment stay the same. The energy splitting itself doubles, so the resonance frequency <span class=\"fl-inline\">2\\mu|B|/h</span> doubles.</p>"
  }
 ]
});
