Feynman.add('2-28', 'intro', {
 "title": "Why does a point charge have a self-energy problem?",
 "model": true,
 "groups": [
  {
   "body": "<p>An electric field stores energy. For charges held a fixed distance apart, the change in their interaction energy is often all we need. But if we ask how much energy is in the field of a single isolated point charge, the region extremely close to the charge causes a difficulty.</p><p>Begin with a finite object so we can see exactly where the problem develops.</p>"
  },
  {
   "body": "<p>Put total charge <span class=\"fl-inline\">q</span> uniformly on a spherical shell of radius <span class=\"fl-inline\">a</span> in vacuum. The field inside is zero by spherical symmetry and Gauss’s law. Outside, the field is <span class=\"fl-inline\">E=q/(4\\pi\\epsilon_0r^2)</span> in the radial direction. The electrostatic field energy per unit volume is <span class=\"fl-inline\">\\epsilon_0 E^2/2</span>.</p><p>At distance <span class=\"fl-inline\">r</span> take a thin spherical layer of volume <span class=\"fl-inline\">4\\pi r^2dr</span>. The energy in that layer is</p><span class=\"fl-display\">dU=\\frac{\\epsilon_0}{2}\\left(\\frac{q}{4\\pi\\epsilon_0 r^2}\\right)^2 4\\pi r^2dr=\\frac{q^2}{8\\pi\\epsilon_0}\\frac{dr}{r^2}.</span><p>The growing area cancels two of the four inverse powers of distance from the squared field. Two remain.</p>",
   "heading": "Spread the charge over a thin shell"
  },
  {
   "body": "<p>Integrate from the first nonzero field just outside the shell to infinity. The upper endpoint contributes zero.</p><span class=\"fl-display\">U(a)=\\frac{q^2}{8\\pi\\epsilon_0}\\int_a^\\infty\\frac{dr}{r^2}=\\frac{q^2}{8\\pi\\epsilon_0a}.</span><p>Alternatively, assemble the shell by bringing small amounts of charge from infinity. When it already holds charge <span class=\"fl-inline\">q'</span>, the surface potential is <span class=\"fl-inline\">q'/(4\\pi\\epsilon_0a)</span>. Integrating that potential times <span class=\"fl-inline\">dq'</span> from zero to <span class=\"fl-inline\">q</span> gives the same factor of one half and the same final energy.</p><div class=\"fl-lab\"></div>",
   "heading": "Find the energy by two routes"
  },
  {
   "body": "<p>At fixed charge, halving the radius doubles the energy. Exactly half the total energy lies between <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">2a</span> because the energy beyond <span class=\"fl-inline\">2a</span> is <span class=\"fl-inline\">U(a)/2</span>. Shrinking the shell concentrates an increasing amount of energy in an ever smaller neighborhood.</p><p>As <span class=\"fl-inline\">a\\to0</span> the classical expression diverges. Energy contributes to the inertia of a complete closed system, but the charged shell also requires stresses to hold it together. Assigning the field energy alone to a particle’s entire mass leaves out those stresses and does not solve the point-charge problem. The finite shell is a model for diagnosing that limitation.</p>",
   "heading": "Identify which limit fails"
  },
  {
   "body": "<p>If the shell radius is halved while its charge is also halved, does the energy still grow?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The energy scales as <span class=\"fl-inline\">q^2/a</span>. The charge change contributes <span class=\"fl-inline\">1/4</span>, and halving the radius contributes a factor of 2. The result is half the original energy. The divergent limit requires the charge to remain fixed as the radius shrinks.</p>"
  }
 ]
});
