Feynman.add('3-09', 'intro', {
 "title": "Why does a mistuned field leave some molecules behind?",
 "model": true,
 "groups": [
  {
   "body": "<p>Consider two molecular energy levels separated by <span class=\"fl-inline\">\\hbar\\omega_0</span>. A weak oscillating electric field can drive transitions between them when it couples their electric dipole amplitudes. Tune the applied angular frequency <span class=\"fl-inline\">\\omega</span> close to <span class=\"fl-inline\">\\omega_0</span>. The duration of the pulse matters as much as its frequency. A pulse can move the population up and then bring it back.</p>"
  },
  {
   "body": "<p>In the absence of the drive the two components rotate relative to each other at <span class=\"fl-inline\">\\omega_0</span>. Describe the amplitudes in a basis whose relative phase rotates at the drive frequency. The residual angular frequency is the detuning <span class=\"fl-inline\">\\Delta=\\omega_0-\\omega</span>.</p><p>Near resonance the rapidly oscillating terms average to a small contribution over a slow transition cycle. In the rotating-wave approximation, with a convenient choice of phases and level order, the effective two-state Hamiltonian is</p><span class=\"fl-display\">H_{\\rm eff}=\\frac{\\hbar}{2}\\begin{pmatrix}-\\Delta&amp;\\Omega\\\\\\Omega&amp;\\Delta\\end{pmatrix}.</span><p>The real coupling <span class=\"fl-inline\">\\Omega</span> is the on-resonance Rabi angular frequency. It depends on the drive amplitude and the transition dipole. This approximate model assumes coherent evolution during a rectangular pulse and neglects relaxation.</p>",
   "heading": "Look in a rotating basis"
  },
  {
   "body": "<p>Call the matrix without the factor <span class=\"fl-inline\">\\hbar/2</span> by the name <span class=\"fl-inline\">M</span>. Multiply it by itself. The off-diagonal terms cancel because <span class=\"fl-inline\">-\\Delta\\Omega+\\Omega\\Delta=0</span>. Both diagonal entries are <span class=\"fl-inline\">\\Omega^2+\\Delta^2</span>. Define <span class=\"fl-inline\">\\Omega_R=\\sqrt{\\Omega^2+\\Delta^2}</span>. Then <span class=\"fl-inline\">M^2=\\Omega_R^2 I</span>.</p><p>Separating even and odd powers in the exponential gives</p><span class=\"fl-display\">U(t)=I\\cos\\frac{\\Omega_Rt}{2}-i\\frac{M}{\\Omega_R}\\sin\\frac{\\Omega_Rt}{2}.</span><p>For a molecule initially in the lower state, only the off-diagonal term contributes to the upper-state amplitude. Its squared magnitude gives</p><span class=\"fl-display\">P_e(t)=\\frac{\\Omega^2}{\\Omega^2+\\Delta^2}\\sin^2\\frac{\\Omega_Rt}{2}.</span><div class=\"fl-lab\"></div>",
   "heading": "Use a simplifying property of the matrix"
  },
  {
   "body": "<p>At resonance <span class=\"fl-inline\">\\Delta=0</span>. The first maximum reaches one at <span class=\"fl-inline\">t=\\pi/\\Omega</span>, called a <span class=\"fl-inline\">\\pi</span> pulse. Double that pulse length and the state returns to its original population. At <span class=\"fl-inline\">|\\Delta|=\\Omega</span> the oscillation is faster by <span class=\"fl-inline\">\\sqrt2</span>, yet the ceiling is only one half.</p><p>The same coherent coupling can stimulate an initially upper-state molecule to transfer energy to the field. In a maser the preparation favors upper-state molecules so that stimulated emission can exceed absorption.</p>",
   "heading": "Distinguish fast oscillation from complete transfer"
  },
  {
   "body": "<p>If <span class=\"fl-inline\">|\\Delta|=2\\Omega</span>, can a sufficiently long pulse at that same frequency transfer 90% of the molecules?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The prefactor is <span class=\"fl-inline\">1/(1+4)=0.2</span>. The sine squared can reach one but can never compensate for the reduced prefactor. Within this model, changing the pulse length alone cannot exceed 20% transfer.</p>"
  }
 ]
});
