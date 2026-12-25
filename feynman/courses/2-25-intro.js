Feynman.add('2-25', 'intro', {
 "title": "Can a neutral wire be charged in another frame?",
 "model": true,
 "groups": [
  {
   "body": "<p>A stationary wire carries a steady current. In the laboratory the positive lattice charge and the mobile negative charge balance in every small length. A second observer moves parallel to the wire. This observer need not assign zero net charge to a segment, even though the charge of each particle is invariant.</p><p>The subtlety is in the word “segment.” Measuring a density means counting charges inside a specified region at one time. Moving observers disagree about which separated events occur at the same time.</p>"
  },
  {
   "body": "<p>For one species of carriers with proper charge density <span class=\"fl-inline\">\\rho_0</span> and velocity <span class=\"fl-inline\">\\mathbf u</span>, length contraction gives laboratory density <span class=\"fl-inline\">\\rho=\\gamma_u\\rho_0</span>. Charge crossing a unit area per unit time is <span class=\"fl-inline\">\\mathbf J=\\rho\\mathbf u</span>. These components can be assembled as</p><span class=\"fl-display\">j^\\mu=(c\\rho,\\mathbf J)=\\rho_0\\gamma_u(c,\\mathbf u).</span><p>The last factor is the four-velocity. Multiplication by a scalar gives a four-vector. Sum the four-currents of all carrier species, including the positive lattice, to get the total. There need not be a single common rest frame for the different species.</p>",
   "heading": "Combine density and current into one object"
  },
  {
   "body": "<p>Use an observer traveling at <span class=\"fl-inline\">v=\\beta c</span> along <span class=\"fl-inline\">x</span>. Apply the same Lorentz transformation used for time and longitudinal position, now to <span class=\"fl-inline\">c\\rho</span> and <span class=\"fl-inline\">J_x</span>.</p><span class=\"fl-display\">\\rho'=\\gamma(\\rho-\\beta J_x/c),\\qquad J'_x=\\gamma(J_x-\\beta c\\rho).</span><p>For a neutral laboratory wire <span class=\"fl-inline\">\\rho=0</span>. Therefore <span class=\"fl-inline\">\\rho'=-\\gamma\\beta J_x/c</span> and <span class=\"fl-inline\">J'_x=\\gamma J_x</span>. If the conventional current is positive, an observer moving along it measures negative net charge.</p><div class=\"fl-lab\"></div>",
   "heading": "Boost along the wire"
  },
  {
   "body": "<p>Normalize the density to <span class=\"fl-inline\">J_x/c</span> and take <span class=\"fl-inline\">\\beta=0.6</span>. The transformed components in these units are <span class=\"fl-inline\">-0.75</span> and <span class=\"fl-inline\">1.25</span> for <span class=\"fl-inline\">\\rho'</span> and <span class=\"fl-inline\">J'_x/c</span>. Their difference of squares is <span class=\"fl-inline\">0.75^2-1.25^2=-1</span>, unchanged from the laboratory value <span class=\"fl-inline\">0^2-1^2</span>.</p><p>A negative value of <span class=\"fl-inline\">(c\\rho)^2-|\\mathbf J|^2</span> means there is no inertial frame in which this total current vanishes. That can happen because different charged species move at different speeds. The local continuity law <span class=\"fl-inline\">\\partial_t\\rho+\\nabla\\cdot\\mathbf J=0</span> still holds in every frame.</p>",
   "heading": "Check an invariant"
  },
  {
   "body": "<p>A second observer moves at the same speed in the opposite direction. Which of the two measured quantities changes sign for this laboratory-neutral wire?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The density is proportional to <span class=\"fl-inline\">-\\gamma\\beta</span> and changes sign when <span class=\"fl-inline\">\\beta</span> does. The current is proportional to <span class=\"fl-inline\">\\gamma</span>, which depends on <span class=\"fl-inline\">\\beta^2</span>, so it is unchanged between these two observers.</p>"
  }
 ]
});
