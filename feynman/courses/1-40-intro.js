Feynman.add('1-40', 'intro', {
 "title": "Why does atmospheric pressure fall exponentially?",
 "model": true,
 "groups": [
  {
   "body": "<p>Air high on a mountain supports less weight above it than air near sea level. That suggests a decrease of pressure with height. Why should equal climbs remove a fixed fraction of the pressure instead of a fixed amount?</p><p>The gas is compressible. Where pressure is already small, a given volume of air contains less mass. A layer of that thickness therefore needs a smaller pressure difference to support it.</p>"
  },
  {
   "body": "<p>Take an imaginary horizontal slab with area <span class=\"fl-inline\">A</span> and thickness <span class=\"fl-inline\">dz</span> at height <span class=\"fl-inline\">z</span>. The pressure below pushes upward with force <span class=\"fl-inline\">p(z)A</span>. The pressure above pushes downward with force <span class=\"fl-inline\">p(z+dz)A</span>. In mechanical equilibrium their difference supports the layer’s weight <span class=\"fl-inline\">\\rho gA\\,dz</span>.</p><span class=\"fl-display\">p(z)A-p(z+dz)A=\\rho gA\\,dz.</span><p>Cancel the area and take the thin-layer limit to get <span class=\"fl-inline\">dp/dz=-\\rho g</span>. This relation applies to a static fluid. The connection between density and pressure determines the shape of the profile.</p>",
   "heading": "Balance one thin slab"
  },
  {
   "body": "<p>Consider a single ideal gas at uniform temperature <span class=\"fl-inline\">T</span> with molecular mass <span class=\"fl-inline\">m</span>. Its pressure is <span class=\"fl-inline\">p=nk_\\mathrm{B}T</span> and its mass density is <span class=\"fl-inline\">\\rho=mn</span>. Eliminate the number density <span class=\"fl-inline\">n</span>.</p><span class=\"fl-display\">\\frac{dp}{dz}=-\\frac{mg}{k_\\mathrm{B}T}p.</span><p>Divide by <span class=\"fl-inline\">p</span> and integrate from the reference altitude zero to height <span class=\"fl-inline\">z</span>, assuming constant <span class=\"fl-inline\">g</span>. The integral of <span class=\"fl-inline\">dp/p</span> is a logarithm. Exponentiating the result gives</p><span class=\"fl-display\">\\ln\\frac{p(z)}{p(0)}=-\\frac{mgz}{k_\\mathrm{B}T}</span><span class=\"fl-display\">p(z)=p(0)e^{-z/H},\\qquad H=\\frac{k_\\mathrm{B}T}{mg}.</span><div class=\"fl-lab\"></div>",
   "heading": "Let the density respond"
  },
  {
   "body": "<p>A climb of one scale height <span class=\"fl-inline\">H</span> reduces pressure and number density to <span class=\"fl-inline\">1/e</span> of their starting values. With nitrogen at 280 K the model gives about 8.5 km. A second equal climb applies the same fraction again.</p><p>The energy cost for a molecule to rise through height <span class=\"fl-inline\">z</span> is <span class=\"fl-inline\">mgz</span>. The profile contains the ratio of this cost to the thermal energy scale <span class=\"fl-inline\">k_\\mathrm{B}T</span>. This is an example of the Boltzmann factor. The derivation also explains why an actual atmosphere with changing temperature, winds and different gases need not follow one exact exponential.</p>",
   "heading": "Read a probability from the profile"
  },
  {
   "body": "<p>At fixed gravity and molecular mass, what altitude change halves the pressure? How does warming the whole model atmosphere affect this height difference?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Set <span class=\"fl-inline\">p(z)/p(0)=1/2</span>. Taking logarithms gives <span class=\"fl-inline\">z=H\\ln2\\approx0.693H</span>. Since <span class=\"fl-inline\">H</span> is proportional to <span class=\"fl-inline\">T</span>, doubling the absolute temperature doubles the half-pressure height.</p>"
  }
 ]
});
