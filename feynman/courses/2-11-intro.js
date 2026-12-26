Feynman.add('2-11', 'intro', {
 "title": "Why don’t all molecular dipoles line up with a field?",
 "model": true,
 "groups": [
  {
   "body": "<p>A molecule with permanent dipole moment <span class=\"fl-inline\">p</span> has lower energy when it points along an electric field. Yet a warm gas of these molecules often has only a small average alignment. Thermal motion continually changes the orientations. The observed polarization depends both on the energy preference and on how many directions are available.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">\\theta</span> be the angle between a dipole and a uniform local field <span class=\"fl-inline\">E</span>. The energy is <span class=\"fl-inline\">U=-pE\\cos\\theta</span>. The Boltzmann weight is therefore <span class=\"fl-inline\">e^{x\\cos\\theta}</span> with <span class=\"fl-inline\">x=pE/(k_\\mathrm{B}T)</span>. Large positive projections are favored.</p><p>A band of directions between <span class=\"fl-inline\">\\theta</span> and <span class=\"fl-inline\">\\theta+d\\theta</span> on a unit sphere has area <span class=\"fl-inline\">2\\pi\\sin\\theta\\,d\\theta</span>. The bands near the equator contain more directions than bands of the same angular width near a pole. Set <span class=\"fl-inline\">u=\\cos\\theta</span>. Then <span class=\"fl-inline\">du=-\\sin\\theta\\,d\\theta</span> takes care of this geometric weighting.</p><span class=\"fl-display\">\\langle u\\rangle=\\frac{\\int_{-1}^{1}u e^{xu}\\,du}{\\int_{-1}^{1}e^{xu}\\,du}.</span>",
   "heading": "Count orientations on a sphere"
  },
  {
   "body": "<p>Call the denominator <span class=\"fl-inline\">Z(x)</span>. Its derivative brings down exactly the extra factor <span class=\"fl-inline\">u</span> in the numerator, so <span class=\"fl-inline\">\\langle u\\rangle=Z'/Z=d\\ln Z/dx</span>. Integrate the denominator and take that derivative.</p><span class=\"fl-display\">Z=\\frac{e^x-e^{-x}}{x}=\\frac{2\\sinh x}{x}</span><span class=\"fl-display\">\\langle\\cos\\theta\\rangle=\\coth x-\\frac1x.</span><p>At zero field the original integral gives zero by symmetry, even though the final expression appears to subtract two infinite terms.</p><div class=\"fl-lab\"></div>",
   "heading": "Differentiate one integral to obtain the other"
  },
  {
   "body": "<p>For <span class=\"fl-inline\">x\\ll1</span>, replace <span class=\"fl-inline\">e^{xu}</span> by <span class=\"fl-inline\">1+xu</span> in the integrals. The denominator is about 2 since the integral of <span class=\"fl-inline\">u</span> vanishes. The numerator is <span class=\"fl-inline\">x\\int_{-1}^1 u^2\\,du=2x/3</span>. Thus <span class=\"fl-inline\">\\langle u\\rangle\\approx x/3</span>. For <span class=\"fl-inline\">n</span> independent dipoles per volume the orientation contribution to polarization is</p><span class=\"fl-display\">P=np\\langle u\\rangle\\approx\\frac{np^2E}{3k_\\mathrm{B}T}.</span><p>This decrease with temperature is characteristic of orienting existing dipoles. Distorting an electron cloud produces another contribution with different temperature dependence. The model neglects interactions between molecules and differences between the local and macroscopic fields.</p>",
   "heading": "Extract the weak-field law without delicate cancellation"
  },
  {
   "body": "<p>A calculation at <span class=\"fl-inline\">x=6</span> predicts <span class=\"fl-inline\">\\langle\\cos\\theta\\rangle=2</span>. Which step has failed?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The average of a cosine cannot exceed one. The approximation <span class=\"fl-inline\">e^{xu}\\approx1+xu</span> was used far outside its small-<span class=\"fl-inline\">x</span> range. The full result is about <span class=\"fl-inline\">1-1/6=0.833</span> at <span class=\"fl-inline\">x=6</span>. The response approaches saturation instead of growing indefinitely.</p>"
  }
 ]
});
