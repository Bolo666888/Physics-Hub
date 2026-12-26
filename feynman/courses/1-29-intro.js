Feynman.add('1-29', 'intro', {
 "title": "How can two radiators make a dark spot?",
 "model": true,
 "groups": [
  {
   "body": "<p>A single transmitter gives a measurable signal at a receiver. Switch on an identical transmitter and the signal can fall almost to zero. To predict what happens, we need to know when each wave reaches its crest. A receiver responds to the electric fields that arrive together.</p>"
  },
  {
   "body": "<p>Suppose the waves have the same frequency and polarization. At the receiver write <span class=\"fl-inline\">E_1=A\\cos\\omega t</span> and <span class=\"fl-inline\">E_2=B\\cos(\\omega t+\\delta)</span>. The phase difference <span class=\"fl-inline\">\\delta</span> includes the source timing and any extra travel distance. Propagation through one additional wavelength changes phase by a full turn.</p><p>The resultant field is <span class=\"fl-inline\">E_1+E_2</span>. For waves traveling in nearly the same direction in the same medium, the detected average intensity is proportional to the cycle average of its square. Expand before averaging.</p><span class=\"fl-display\">\\langle E^2\\rangle=\\langle E_1^2\\rangle+\\langle E_2^2\\rangle+2\\langle E_1 E_2\\rangle.</span><p>Each individual cosine squared averages to one half. For the cross term use the product-to-sum identity</p><span class=\"fl-display\">2\\cos u\\cos v=\\cos(u-v)+\\cos(u+v).</span><p>The difference has the constant value <span class=\"fl-inline\">-\\delta</span>, while the sum oscillates twice per cycle and averages to zero.</p><span class=\"fl-display\">\\langle E^2\\rangle=\\tfrac12(A^2+B^2)+AB\\cos\\delta.</span><p>Write <span class=\"fl-inline\">I_1</span> and <span class=\"fl-inline\">I_2</span> for the individual intensities. Absorb the shared conversion factor into them to obtain</p><span class=\"fl-display\">I=I_1+I_2+2\\sqrt{I_1I_2}\\cos\\delta.</span><div class=\"fl-lab\"></div>",
   "heading": "Add fields at one place"
  },
  {
   "body": "<p>With equal single-source intensity <span class=\"fl-inline\">I_0</span>, waves arriving in phase give <span class=\"fl-inline\">4I_0</span>. At opposite phase they give zero. If the relative phase wanders uniformly during the measurement, the cosine averages away and the result is <span class=\"fl-inline\">2I_0</span>. A stable phase relationship is what makes persistent bright and dark fringes possible.</p><p>With unequal amplitudes the smallest intensity is proportional to <span class=\"fl-inline\">(A-B)^2</span>. The weaker field cannot cancel the stronger one completely. Orthogonal polarizations can also prevent cancellation because the electric fields add as vectors.</p>",
   "heading": "Compare three ways of doubling the sources"
  },
  {
   "body": "<p>A dark spot is a local measurement. At a different receiver the path difference changes and the same sources can reinforce. In a balanced fringe pattern, averaging over a full cycle of spatial phase removes the interference term. Energy conservation concerns the full pattern together with the power supplied by the sources.</p>",
   "heading": "Account for the energy"
  },
  {
   "body": "<p>At one receiver the second field amplitude is half the first. With the first source alone defined as one intensity unit, what are the extremes when the phase is swept?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The amplitudes add to <span class=\"fl-inline\">1+0.5</span> in phase and leave <span class=\"fl-inline\">1-0.5</span> in opposition. Squaring gives 2.25 and 0.25 intensity units. The independent-source sum would be <span class=\"fl-inline\">1+0.5^2=1.25</span>, halfway between these extremes.</p>"
  }
 ]
});
