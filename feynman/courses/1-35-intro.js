Feynman.add('1-35', 'intro', {
 "title": "Can two different spectra look exactly alike?",
 "model": true,
 "groups": [
  {
   "body": "<p>A display mixes light from a few types of emitters. It can match the appearance of light reflected from a painted surface even though a spectrometer distinguishes their wavelength distributions. How can a match survive such a physical difference?</p><p>Start by separating the stimulus from its measurement. A spectrum gives power as a function of wavelength. At ordinary daylight levels, the eye samples that distribution through three overlapping classes of cone sensitivity. Each class combines the light over many wavelengths.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">S(\\lambda)</span> be a spectral power distribution and <span class=\"fl-inline\">s_j(\\lambda)</span> the sensitivity of channel <span class=\"fl-inline\">j</span>, including any conversion from optical power to a signal. A narrow band of width <span class=\"fl-inline\">d\\lambda</span> contributes approximately <span class=\"fl-inline\">S(\\lambda)s_j(\\lambda)d\\lambda</span>. In a linear receptor model the contributions add.</p><span class=\"fl-display\">C_j=\\int S(\\lambda)s_j(\\lambda)\\,d\\lambda,\\qquad j=1,2,3.</span><p>The three values summarize only three weighted sums. If a change in spectrum contributes zero to all three sums, these receptors cannot distinguish it under the same viewing conditions.</p>",
   "heading": "Write the detector’s calculation"
  },
  {
   "body": "<p>Use four imaginary input bands A, B, C and D. The first three each excite just their own channel by one unit per unit power. Band D excites all three by half a unit per unit power. This deliberately simple detector lets us see the algebra without measured cone curves.</p><span class=\"fl-display\">C_1=A+\\tfrac12 D,\\quad C_2=B+\\tfrac12 D,\\quad C_3=C+\\tfrac12 D.</span><p>Start with <span class=\"fl-inline\">(A,B,C,D)=(1,1,1,0)</span>. Add power <span class=\"fl-inline\">t</span> in band D and subtract <span class=\"fl-inline\">t/2</span> from each other band. Each decrease is exactly offset by the added D response. We can continue to <span class=\"fl-inline\">t=2</span> before a power would become negative.</p><div class=\"fl-lab\"></div>",
   "heading": "Construct a match explicitly"
  },
  {
   "body": "<p>The inputs <span class=\"fl-inline\">(1,1,1,0)</span> and <span class=\"fl-inline\">(0,0,0,2)</span> have different spectra and different total powers. Both give <span class=\"fl-inline\">(1,1,1)</span>. Spectra that match in color for a particular observer and viewing situation are called metamers. A spectrometer or an observer with different sensitivities can distinguish them.</p><p>For a painted surface the spectrum reaching the eye is the illuminating spectrum multiplied by the wavelength-dependent reflectance. Two paints that match under one lamp can cease to match under another. Later visual processing, adaptation and surrounding colors also affect appearance, so the receptor model is one stage of the explanation.</p>",
   "heading": "What a color match establishes"
  },
  {
   "body": "<p>Put a filter in front of the simplified detector that transmits all of A, B and C but only half of D. Do the two endpoint spectra still match?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The first spectrum still gives <span class=\"fl-inline\">(1,1,1)</span>. The second now delivers just one unit of D, producing <span class=\"fl-inline\">(0.5,0.5,0.5)</span>. Changing the illumination reaching the detector has broken the equality of the three signals.</p>"
  }
 ]
});
