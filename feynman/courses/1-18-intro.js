Feynman.add('1-18', 'intro', {
 "title": "Where does the extra energy of a faster spin come from?",
 "model": true,
 "groups": [
  {
   "body": "<p>Two equal masses rotate at opposite ends of a light rod. A mechanism pulls them toward the axis. There is essentially no external torque, and yet the masses spin faster. Conservation of angular momentum predicts the speed change. It also gives us a useful puzzle about who supplies the extra kinetic energy.</p>"
  },
  {
   "body": "<p>In the plane of the motion, the angular momentum about the center is the perpendicular distance to the momentum line multiplied by the momentum. Equivalently, take the tangential component of the momentum and multiply by the radius <span class=\"fl-inline\">r</span>. Any radial component runs straight through the center and contributes zero.</p><p>A point turning through a small angle <span class=\"fl-inline\">d\\theta</span> covers tangential distance <span class=\"fl-inline\">r\\,d\\theta</span>. Its tangential speed is therefore <span class=\"fl-inline\">v_t=r\\omega</span>, where <span class=\"fl-inline\">\\omega=d\\theta/dt</span>. For each mass <span class=\"fl-inline\">m</span> the angular momentum is <span class=\"fl-inline\">mr^2\\omega</span>.</p><span class=\"fl-display\">L=2mr^2\\omega=I\\omega,\\qquad I=2mr^2.</span><p>The two masses move in opposite directions, but their position vectors are opposite too. Both make the same sense of rotation and their angular momenta add.</p>",
   "heading": "Follow a single mass"
  },
  {
   "body": "<p>A force along the rod has zero lever arm about the axis. Since the net external torque is zero, <span class=\"fl-inline\">dL/dt=0</span>. Comparing two radii under this condition gives</p><span class=\"fl-display\">\\frac{\\omega_f}{\\omega_i}=\\left(\\frac{r_i}{r_f}\\right)^2,\\qquad \\frac{v_{t,f}}{v_{t,i}}=\\frac{r_i}{r_f}.</span><p>Halving the radius quadruples the angular speed. The tangential speed only doubles because each circuit is also shorter.</p><div class=\"fl-lab\"></div>",
   "heading": "Keep the conserved quantity fixed"
  },
  {
   "body": "<p>Compare steady rotation before and after the adjustment, when there is no radial motion. The kinetic energy is the sum of the two terms <span class=\"fl-inline\">\\tfrac12 mv_t^2</span>. Eliminate <span class=\"fl-inline\">\\omega</span> using <span class=\"fl-inline\">L=I\\omega</span>.</p><span class=\"fl-display\">K=\\tfrac12 I\\omega^2=\\frac{L^2}{2I}.</span><p>In the model, pulling the masses from 1 m to 0.5 m raises the rotational energy from 1 J to 4 J. During that adjustment, force and radial displacement both point inward. The mechanism does positive work, even though the force has zero torque. Once the radius is fixed again, the inward force is perpendicular to the motion and its power vanishes.</p>",
   "heading": "Include the agent doing the pulling"
  },
  {
   "body": "<p>If a motor instead holds the angular speed fixed while the radius is halved, what happens to the angular momentum?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The moment of inertia falls to one quarter of its initial value. With <span class=\"fl-inline\">\\omega</span> fixed, <span class=\"fl-inline\">L=I\\omega</span> also falls to one quarter. A torque from outside the two-mass system must remove the difference, so the zero-external-torque argument no longer applies.</p>"
  }
 ]
});
