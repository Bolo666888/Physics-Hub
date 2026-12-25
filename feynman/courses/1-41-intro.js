Feynman.add('1-41', 'intro', {
 "title": "Can random collisions reveal the size of invisible molecules?",
 "model": true,
 "groups": [
  {
   "body": "<p>A fine suspended bead appears to wander even when the liquid has no visible current. Molecules strike it from all sides. Their average push is balanced, but during any short interval the impulses need not cancel exactly. The bead’s irregular path is a record of thermal fluctuations.</p><p>A single path is hard to predict. A whole collection of paths has a spread that can be measured accurately. Connecting that spread to an independently measured drag gives a way to determine the thermal energy scale.</p>"
  },
  {
   "body": "<p>Take one coordinate <span class=\"fl-inline\">x</span> and choose a time step <span class=\"fl-inline\">\\tau</span> long enough that successive displacement increments are effectively independent. Suppose each increment <span class=\"fl-inline\">\\xi</span> has zero mean and mean square <span class=\"fl-inline\">s^2</span>. Expanding <span class=\"fl-inline\">(x+\\xi)^2</span> and averaging leaves</p><span class=\"fl-display\">\\langle(x+\\xi)^2\\rangle=\\langle x^2\\rangle+s^2.</span><p>The cross term vanishes because the next increment is unbiased and independent of the previous position. Starting at the origin and taking <span class=\"fl-inline\">t/\\tau</span> steps gives <span class=\"fl-inline\">\\langle x^2\\rangle=(s^2/\\tau)t</span>. Define the one-dimensional diffusion coefficient <span class=\"fl-inline\">D=s^2/(2\\tau)</span>.</p><span class=\"fl-display\">\\langle x^2\\rangle=2Dt,\\qquad x_{\\rm rms}=\\sqrt{2Dt}.</span><div class=\"fl-lab\"></div>",
   "heading": "Average over the square of the displacement"
  },
  {
   "body": "<p>Imagine many such beads subject to a weak constant force <span class=\"fl-inline\">F</span> in the positive <span class=\"fl-inline\">x</span> direction. Call their drift velocity <span class=\"fl-inline\">\\mu F</span>, where <span class=\"fl-inline\">\\mu</span> is the mobility. At number density <span class=\"fl-inline\">n</span> this gives a particle flux <span class=\"fl-inline\">n\\mu F</span>. Diffusion contributes <span class=\"fl-inline\">-D\\,dn/dx</span> down a concentration gradient.</p><p>In a closed vessel at equilibrium the two fluxes cancel. The potential energy is <span class=\"fl-inline\">U=-Fx</span>, so the Boltzmann distribution <span class=\"fl-inline\">n\\propto e^{Fx/(k_\\mathrm{B}T)}</span> gives <span class=\"fl-inline\">dn/dx=nF/(k_\\mathrm{B}T)</span>. Substitution yields</p><span class=\"fl-display\">n\\mu F=D\\frac{nF}{k_\\mathrm{B}T}\\quad\\Longrightarrow\\quad D=\\mu k_\\mathrm{B}T.</span><p>If the drag is <span class=\"fl-inline\">-\\zeta v</span>, steady drift gives <span class=\"fl-inline\">\\mu=1/\\zeta</span>. Thus measuring drag, temperature and spreading gives <span class=\"fl-inline\">k_\\mathrm{B}=D\\zeta/T</span>. This argument links the random forcing and the dissipation supplied by the same bath.</p>",
   "heading": "Connect the wandering to a steady force"
  },
  {
   "body": "<p>For <span class=\"fl-inline\">D=0.5\\,\\mu\\mathrm m^2/\\mathrm s</span>, a 25 s wait gives an rms displacement of 5 μm in one direction. At very short times inertia can preserve a velocity from one measurement to the next. The independent-step description then needs revision.</p>",
   "heading": "Read a measurement"
  },
  {
   "body": "<p>A camera tracks both coordinates in the image plane. If each has diffusion coefficient <span class=\"fl-inline\">D</span>, what is the mean squared distance from the starting point after time <span class=\"fl-inline\">t</span>?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The squared radial distance is <span class=\"fl-inline\">r^2=x^2+y^2</span>. Each coordinate contributes <span class=\"fl-inline\">2Dt</span>, so <span class=\"fl-inline\">\\langle r^2\\rangle=4Dt</span>. The rms radius is <span class=\"fl-inline\">\\sqrt2</span> times the rms displacement along one axis.</p>"
  }
 ]
});
