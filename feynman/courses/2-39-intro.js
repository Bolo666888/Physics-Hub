Feynman.add('2-39', 'intro', {
 "title": "Why can a solid carry two different wave speeds?",
 "model": true,
 "groups": [
  {
   "body": "<p>Strike a long block of solid material and two kinds of elastic disturbance can travel through it. In one the material moves along the direction of travel. In the other it moves sideways. The mass density is the same for both, so the difference must lie in the restoring stresses.</p>"
  },
  {
   "body": "<p>Consider a small transverse displacement <span class=\"fl-inline\">u_y(x,t)</span>. Adjacent layers separated along <span class=\"fl-inline\">x</span> slide relative to one another. Their engineering shear strain is <span class=\"fl-inline\">\\partial u_y/\\partial x</span>. For an isotropic linear elastic solid the shear stress is <span class=\"fl-inline\">\\sigma_{yx}=G\\,\\partial u_y/\\partial x</span>, where <span class=\"fl-inline\">G</span> is the shear modulus.</p><p>The force per volume on a thin slice is the difference in the stresses on its faces divided by the thickness. Newton’s law then gives</p><span class=\"fl-display\">\\rho\\frac{\\partial^2u_y}{\\partial t^2}=\\frac{\\partial\\sigma_{yx}}{\\partial x}=G\\frac{\\partial^2u_y}{\\partial x^2}.</span><p>Comparison with the wave equation identifies the transverse speed <span class=\"fl-inline\">c_T=\\sqrt{G/\\rho}</span>. A fluid with no static shear stiffness cannot support this ordinary bulk elastic shear mode.</p>",
   "heading": "Start with a shear displacement"
  },
  {
   "body": "<p>For a longitudinal plane wave <span class=\"fl-inline\">u_x(x,t)</span> in a large solid, the only nonzero normal strain is <span class=\"fl-inline\">\\epsilon_{xx}=\\partial u_x/\\partial x=e</span>. The volume strain is <span class=\"fl-inline\">e</span>. Separate it into a uniform part <span class=\"fl-inline\">e/3</span> along each axis and a shape-changing part. The latter contributes <span class=\"fl-inline\">e-e/3=2e/3</span> along <span class=\"fl-inline\">x</span>.</p><p>The isotropic stress law gives <span class=\"fl-inline\">K e</span> from volume change with bulk modulus <span class=\"fl-inline\">K</span>, plus <span class=\"fl-inline\">2G</span> times the shape-changing strain. Thus</p><span class=\"fl-display\">\\sigma_{xx}=Ke+2G\\frac{2e}{3}=\\left(K+\\frac43G\\right)e.</span><p>The same thin-slice argument now gives the longitudinal wave speed.</p><span class=\"fl-display\">c_L=\\sqrt{\\frac{K+4G/3}{\\rho}}.</span><div class=\"fl-lab\"></div>",
   "heading": "Compress a layer while its neighbors constrain it"
  },
  {
   "body": "<p>At <span class=\"fl-inline\">K=50</span> GPa, <span class=\"fl-inline\">G=30</span> GPa and <span class=\"fl-inline\">\\rho=2500\\,\\mathrm{kg/m^3}</span>, the speeds are about 6.0 km/s and 3.46 km/s. Conversely, measuring both wave speeds lets us recover <span class=\"fl-inline\">G=\\rho c_T^2</span> and <span class=\"fl-inline\">K=\\rho(c_L^2-4c_T^2/3)</span>.</p><p>The longitudinal result is for a bulk plane wave. A thin free-sided rod can contract sideways during extension and has a different long-wavelength extensional speed. The stress constraints are part of the physical problem.</p>",
   "heading": "Use two arrivals to measure the material"
  },
  {
   "body": "<p>If the shear modulus tends to zero while the bulk modulus stays finite, what happens to the two speeds?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The transverse speed tends to zero. The longitudinal speed tends to <span class=\"fl-inline\">\\sqrt{K/\\rho}</span>, the compressional sound speed for a medium with the corresponding bulk modulus. Resistance to compression alone is sufficient for that wave.</p>"
  }
 ]
});
