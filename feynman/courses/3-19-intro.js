Feynman.add('3-19', 'intro', {
 "title": "Where is a hydrogen electron most likely to be found?",
 "model": true,
 "groups": [
  {
   "body": "<p>For the hydrogen ground state the probability per unit volume is greatest at the nucleus. A measurement of distance from the nucleus, however, has its most likely value one Bohr radius away. These statements can both hold because a thin spherical shell contains more volume as its radius grows.</p>"
  },
  {
   "body": "<p>Use a fixed proton and the Coulomb potential <span class=\"fl-inline\">-ke^2/r</span>, where <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. For a spherically symmetric state, <span class=\"fl-inline\">\\nabla^2\\psi=\\psi''+2\\psi'/r</span>. Try <span class=\"fl-inline\">\\psi=Ce^{-r/a}</span>. Its first and second radial derivatives are <span class=\"fl-inline\">-\\psi/a</span> and <span class=\"fl-inline\">\\psi/a^2</span>. Insert them into the stationary Schrödinger equation and divide by <span class=\"fl-inline\">\\psi</span>.</p><span class=\"fl-display\">E=-\\frac{\\hbar^2}{2ma^2}+\\frac1r\\left(\\frac{\\hbar^2}{ma}-ke^2\\right).</span><p>The eigenvalue must be constant throughout space. Setting the coefficient of <span class=\"fl-inline\">1/r</span> to zero fixes <span class=\"fl-inline\">a=a_0=\\hbar^2/(mke^2)</span>. The remaining constant is negative, as expected for a bound state.</p>",
   "heading": "Check the exponential ground state"
  },
  {
   "body": "<p>A thin shell of radius <span class=\"fl-inline\">r</span> and thickness <span class=\"fl-inline\">dr</span> has volume <span class=\"fl-inline\">4\\pi r^2dr</span>. With <span class=\"fl-inline\">C</span> chosen real and positive, unit total probability requires</p><span class=\"fl-display\">1=4\\pi C^2\\int_0^\\infty r^2e^{-2r/a_0}\\,dr.</span><p>Two integrations by parts give <span class=\"fl-inline\">\\int_0^\\infty r^2e^{-\\alpha r}dr=2/\\alpha^3</span>. With <span class=\"fl-inline\">\\alpha=2/a_0</span> the radial integral is <span class=\"fl-inline\">a_0^3/4</span>, so <span class=\"fl-inline\">C=1/\\sqrt{\\pi a_0^3}</span>. The probability density for distance is therefore</p><span class=\"fl-display\">p_r(r)=4\\pi r^2|\\psi|^2=\\frac{4r^2}{a_0^3}e^{-2r/a_0}.</span><div class=\"fl-lab\"></div>",
   "heading": "Normalize using spherical shells"
  },
  {
   "body": "<p>For <span class=\"fl-inline\">r&gt;0</span>, take a logarithmic derivative. The factor <span class=\"fl-inline\">r^2</span> contributes <span class=\"fl-inline\">2/r</span> and the exponential contributes <span class=\"fl-inline\">-2/a_0</span>. These balance at <span class=\"fl-inline\">r=a_0</span>. The density rises before this point and falls afterward. The electron has no assigned circular orbit at that radius.</p><p>The cumulative probability inside <span class=\"fl-inline\">a_0</span> is <span class=\"fl-inline\">1-5e^{-2}\\approx0.323</span>. A most likely shell need not divide the distribution in half. Higher atomic states bring in angular structure and nodes. Their allowed orbital and spin states, together with exclusion, help explain the organization of electrons in many-electron atoms.</p>",
   "heading": "Find the peak and interpret it"
  },
  {
   "body": "<p>Compare two tiny equal-volume detectors centered near the nucleus and near <span class=\"fl-inline\">r=a_0</span>. Which receives more events over repeated identical preparations?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>For equal small volumes compare <span class=\"fl-inline\">|\\psi|^2</span> directly. At <span class=\"fl-inline\">r=a_0</span> the local density is <span class=\"fl-inline\">e^{-2}</span> times its central value. The central detector therefore receives about <span class=\"fl-inline\">e^2\\approx7.4</span> times as many events in the small-volume limit. The shell-area factor applies to equal radial thicknesses.</p>"
  }
 ]
});
