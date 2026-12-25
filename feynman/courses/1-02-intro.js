Feynman.add('1-02', 'intro', {
 "title": "What would make an electron behave like a wave?",
 "model": true,
 "groups": [
  {
   "body": "<p>Imagine firing electrons one at a time toward a thin crystal. A detector behind it registers individual, localized hits. After many arrivals a set of bright directions emerges. Some angles receive very few electrons. Why should the arrangement of atoms control which directions are favored?</p><p>A crystal supplies a repeating distance, typically a fraction of a nanometer. For light, a repeating structure can select directions by interference. If electrons have a wavelength too, we can calculate the speed needed to make that wavelength comparable to an atomic spacing. That gives us a way to design a test.</p>"
  },
  {
   "body": "<p>Let an electron begin nearly at rest and move through a potential difference <span class=\"fl-inline\">U</span> toward higher electric potential. Its charge is <span class=\"fl-inline\">-e</span>, with <span class=\"fl-inline\">e&gt;0</span>. The change in its electric potential energy is <span class=\"fl-inline\">-eU</span>. If it loses no energy along the way, its kinetic energy increases by <span class=\"fl-inline\">eU</span>.</p><p>At speeds small compared with the speed of light, <span class=\"fl-inline\">K=mv^2/2</span> and <span class=\"fl-inline\">p=mv</span>. Replace <span class=\"fl-inline\">v</span> by <span class=\"fl-inline\">p/m</span> and solve for the magnitude of the momentum.</p><span class=\"fl-display\">eU=\\frac{p^2}{2m}\\quad\\Longrightarrow\\quad p=\\sqrt{2meU}.</span><p>The square root is a useful check. Four times the voltage gives four times the kinetic energy and twice the momentum.</p>",
   "heading": "Turn voltage into momentum"
  },
  {
   "body": "<p>Quantum mechanics associates a wavelength <span class=\"fl-inline\">\\lambda=h/p</span> with a state of definite momentum. This is the new physical input. The energy argument tells us how to vary that wavelength in the laboratory. Using Planck’s constant <span class=\"fl-inline\">h</span> and the electron mass gives</p><span class=\"fl-display\">\\lambda=\\frac{h}{\\sqrt{2meU}}\\simeq\\frac{1.226\\ \\mathrm{nm}}{\\sqrt{U/(1\\ \\mathrm{V})}}.</span><p>At 100 V the wavelength is about 0.123 nm. Thus the crystal is a suitable ruler. The electron has gained only 100 eV, much less than its rest energy of about 511,000 eV, which justifies the low-speed calculation.</p><div class=\"fl-lab\"></div>",
   "heading": "Make a prediction about a pattern"
  },
  {
   "body": "<p>For waves scattered from successive planes of atoms separated by <span class=\"fl-inline\">d</span>, the extra distance along an incident and a reflected ray is <span class=\"fl-inline\">2d\\sin\\theta</span>, with <span class=\"fl-inline\">\\theta</span> measured from a plane. When this equals one wavelength, the contributions reinforce in that direction. Increasing <span class=\"fl-inline\">U</span> shortens <span class=\"fl-inline\">\\lambda</span> and moves that first reinforcement toward a smaller angle.</p><p>Individual detections still occur at points. The waves used to predict the pattern are probability amplitudes. They can cancel before the probability is calculated. Watch for this division of labor throughout the book. Classical fields help us prepare the incoming electrons, quantum rules describe the interference, and a detector gives a record we can count.</p>",
   "heading": "What is waving?"
  },
  {
   "body": "<p>A beam at 40 V makes a first-order peak at angle <span class=\"fl-inline\">\\theta</span>. At 160 V, does the peak move to precisely half the angle?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The wavelength falls by a factor of two. The crystal spacing stays fixed, so <span class=\"fl-inline\">\\sin\\theta</span> halves. The new angle is <span class=\"fl-inline\">\\arcsin(\\sin\\theta/2)</span>. Halving the angle itself works only as a small-angle approximation. For an initial angle of <span class=\"fl-inline\">30^\\circ</span> the new one is about <span class=\"fl-inline\">14.5^\\circ</span>.</p>"
  }
 ]
});
