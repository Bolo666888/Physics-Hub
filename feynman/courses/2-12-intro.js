Feynman.add('2-12', 'intro', {
 "title": "What can an electric charge teach us about a heater?",
 "model": true,
 "groups": [
  {
   "body": "<p>A small heater releases power <span class=\"fl-inline\">P</span> into a large homogeneous solid. After a steady temperature profile is established, the heat passing through every sphere surrounding the heater must equal the supplied power. This is mathematically close to the electric flux of a point charge. We can transfer the solution if we also transfer the boundary conditions correctly.</p>"
  },
  {
   "body": "<p>Assume a pointlike source, uniform thermal conductivity <span class=\"fl-inline\">\\kappa</span>, no other sources or sinks nearby and an effectively infinite medium held at temperature <span class=\"fl-inline\">T_\\infty</span> far away. Spherical symmetry makes the heat current density <span class=\"fl-inline\">\\mathbf j</span> radial. The area of a sphere of radius <span class=\"fl-inline\">r</span> is <span class=\"fl-inline\">4\\pi r^2</span>, so conservation requires</p><span class=\"fl-display\">4\\pi r^2j_r=P,\\qquad j_r=\\frac{P}{4\\pi r^2}.</span><p>This is power per area. It is the quantity analogous to electric field or electric displacement, depending on where we put the material constant. A temperature sensor measures a different quantity.</p>",
   "heading": "Find the radial heat current"
  },
  {
   "body": "<p>Fourier’s conduction law gives <span class=\"fl-inline\">j_r=-\\kappa\\,dT/dr</span>. The outward current is positive, so temperature decreases outward. Integrate from radius <span class=\"fl-inline\">r</span> to infinity using the specified distant temperature.</p><span class=\"fl-display\">T_\\infty-T(r)=-\\frac{P}{4\\pi\\kappa}\\int_r^\\infty\\frac{ds}{s^2}</span><span class=\"fl-display\">T(r)-T_\\infty=\\frac{P}{4\\pi\\kappa r}.</span><p>The flux density falls as <span class=\"fl-inline\">1/r^2</span> and the temperature rise as <span class=\"fl-inline\">1/r</span>. The units check independently. Watts divided by conductivity in watts per meter-kelvin and by distance in meters gives kelvins.</p><div class=\"fl-lab\"></div>",
   "heading": "Recover the temperature"
  },
  {
   "body": "<p>The electrostatic potential of a point charge in a uniform medium is <span class=\"fl-inline\">q/(4\\pi\\epsilon r)</span>. In this analogy replace <span class=\"fl-inline\">q</span> by heating power, <span class=\"fl-inline\">\\epsilon</span> by thermal conductivity and potential by excess temperature. A plane held at <span class=\"fl-inline\">T_\\infty</span> can be modeled using a reflected source of negative power. The two excess temperatures cancel on the plane.</p><p>An insulating plane requires zero normal current. A reflected source of the same sign makes the normal derivatives cancel there. Using the wrong sign solves a different physical problem even though both candidate fields obey the same equation away from their sources.</p>",
   "heading": "Transfer a boundary construction"
  },
  {
   "body": "<p>At a point 0.5 m from a 10 W heater in a medium with <span class=\"fl-inline\">\\kappa=1\\,\\mathrm{W/(m\\,K)}</span>, what happens to the excess temperature and flux density if conductivity doubles?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Initially the rise is <span class=\"fl-inline\">10/(4\\pi\\times0.5)\\approx1.59</span> K. It falls to about 0.796 K. The outward flux density remains <span class=\"fl-inline\">10/[4\\pi(0.5)^2]\\approx3.18\\,\\mathrm{W/m^2}</span> because every enclosing sphere must still carry the same 10 W. A smaller gradient now suffices.</p>"
  }
 ]
});
