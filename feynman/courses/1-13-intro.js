Feynman.add('1-13', 'intro', {
 "title": "How much work does it take to leave a planet?",
 "model": true,
 "groups": [
  {
   "body": "<p>A kilogram lifted one meter close to Earth gains about 9.8 joules of gravitational energy. Could we multiply that number by the distance all the way to the Moon? The gravitational pull weakens as we climb. Each successive meter costs a little less, so we must keep track of where the lifting occurs.</p>"
  },
  {
   "body": "<p>Take a spherical, isolated planet of mass <span class=\"fl-inline\">M</span> and radius <span class=\"fl-inline\">R</span>. Outside it, gravity acts as if the mass were concentrated at the center. Move a mass <span class=\"fl-inline\">m</span> very slowly outward. At distance <span class=\"fl-inline\">r</span> from the center the outward lifting force needed to balance the inward attraction has magnitude <span class=\"fl-inline\">GMm/r^2</span>.</p><p>For a tiny outward step <span class=\"fl-inline\">dr</span>, the work supplied is the force times that step. Add the contributions from the surface to altitude <span class=\"fl-inline\">h</span>. The antiderivative of <span class=\"fl-inline\">1/r^2</span> is <span class=\"fl-inline\">-1/r</span>, since differentiating <span class=\"fl-inline\">-1/r</span> gives a positive inverse square.</p><span class=\"fl-display\">\\begin{aligned}W_{\\rm lift}&amp;=\\int_R^{R+h}\\frac{GMm}{r^2}\\,dr\\\\&amp;=GMm\\left(\\frac1R-\\frac1{R+h}\\right).\\end{aligned}</span><p>The sign is positive. The lifting agent has transferred energy into the gravitational arrangement. Gravity itself did the negative of this work.</p>",
   "heading": "Build the change from thin radial steps"
  },
  {
   "body": "<p>Write the surface acceleration as <span class=\"fl-inline\">g_0=GM/R^2</span>. Putting the two fractions over a common denominator then makes the correction to the near-surface rule explicit.</p><span class=\"fl-display\">W_{\\rm lift}=\\frac{mg_0h}{1+h/R}.</span><p>For <span class=\"fl-inline\">h\\ll R</span> the denominator is nearly one. At <span class=\"fl-inline\">h=R</span> the constant-gravity rule predicts twice the actual work. The gravitational pull at the endpoint is only a quarter of the surface value. Using that endpoint force for the whole trip would underestimate the work.</p><div class=\"fl-lab\"></div>",
   "heading": "Recover the familiar short climb"
  },
  {
   "body": "<p>As <span class=\"fl-inline\">h</span> grows without bound, <span class=\"fl-inline\">1/(R+h)</span> tends to zero. The work approaches the finite value <span class=\"fl-inline\">GMm/R</span>. An infinite distance can cost finite energy because the force falls sufficiently fast.</p><p>Choose the gravitational potential energy to vanish at infinity. At radius <span class=\"fl-inline\">r</span> it is then <span class=\"fl-inline\">U=-GMm/r</span>. A freely launched body that barely escapes has zero kinetic energy in the distant limit. Conservation of energy gives</p><span class=\"fl-display\">\\tfrac12 mv_{\\rm esc}^2-\\frac{GMm}{R}=0,\\qquad v_{\\rm esc}=\\sqrt{2g_0R}.</span><p>For the example planet this is about 11.2 km/s. We have ignored air drag, rotation and other gravitating bodies.</p>",
   "heading": "Take the limit seriously"
  },
  {
   "body": "<p>How much of the total work to reach infinity has been supplied by altitude <span class=\"fl-inline\">2R</span>?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The final radius is <span class=\"fl-inline\">3R</span>. The work is <span class=\"fl-inline\">GMm(1/R-1/(3R))</span>, or two thirds of <span class=\"fl-inline\">GMm/R</span>. The remaining third is the work against gravity from that point all the way out.</p>"
  }
 ]
});
