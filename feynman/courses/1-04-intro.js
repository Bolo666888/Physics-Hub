Feynman.add('1-04', 'intro', {
 "title": "Does the shape of a ramp change the final speed?",
 "model": true,
 "groups": [
  {
   "body": "<p>Release a cart on a long, gentle ramp and an identical one on a steep ramp. Both start from rest at the same height. The steep ramp gives the larger acceleration. Does its cart also arrive at the bottom with more energy?</p><p>We will neglect friction, air resistance and any rotation. Include Earth and the cart in the system so that their gravitational interaction is counted. Take a small enough height range for the weight <span class=\"fl-inline\">mg</span> to stay essentially constant.</p>"
  },
  {
   "body": "<p>On a straight track inclined at angle <span class=\"fl-inline\">\\theta</span> below the horizontal, the part of gravity along the track is <span class=\"fl-inline\">mg\\sin\\theta</span>. The track pushes perpendicular to the motion, so it supplies no work. Over a distance <span class=\"fl-inline\">s</span> gravity does work equal to the force along the path times that distance.</p><span class=\"fl-display\">W=(mg\\sin\\theta)s=mg(s\\sin\\theta)=mg\\,\\Delta h_{\\rm drop}.</span><p>Here <span class=\"fl-inline\">\\Delta h_{\\rm drop}</span> is the positive vertical drop. The steep ramp provides more force over a shorter distance. The two effects cancel. For a curved track divide the path into short straight pieces and sum their vertical drops. A segment going uphill contributes with the opposite sign.</p>",
   "heading": "Account for the loss of height"
  },
  {
   "body": "<p>Why does this work have anything to do with speed? During a small interval <span class=\"fl-inline\">dt</span> the cart moves <span class=\"fl-inline\">ds=v\\,dt</span>, and the net force along the track is <span class=\"fl-inline\">m\\,dv/dt</span>. Multiply them to find the small work done during that interval. Then add from the initial speed <span class=\"fl-inline\">v_i</span> to the final speed <span class=\"fl-inline\">v_f</span>.</p><span class=\"fl-display\">dW=m\\frac{dv}{dt}v\\,dt=mv\\,dv</span><span class=\"fl-display\">W=\\int_{v_i}^{v_f}mv\\,dv=\\tfrac12 mv_f^2-\\tfrac12 mv_i^2.</span><p>We call <span class=\"fl-inline\">\\tfrac12 mv^2</span> kinetic energy. Setting the two expressions for work equal and rearranging gives</p><span class=\"fl-display\">\\tfrac12 mv_i^2+mgh_i=\\tfrac12 mv_f^2+mgh_f.</span><p>Each side counts energy at one instant. Assigning zero gravitational energy to the bottom is a convention. Changing that reference adds the same amount on both sides.</p><div class=\"fl-lab\"></div>",
   "heading": "Identify the quantity that grows"
  },
  {
   "body": "<p>From rest at 4 m, with <span class=\"fl-inline\">g=10\\,\\mathrm{m/s^2}</span>, both carts reach <span class=\"fl-inline\">\\sqrt{2g(4\\,\\mathrm m)}\\approx8.94\\,\\mathrm{m/s}</span>. This says nothing about which wins a race. On a steep track a cart can spend a greater portion of the journey moving quickly.</p><p>If a brake rubs, measure the heating of the wheels and track. A drop in the sum of kinetic and gravitational energies tells us how much energy must be accounted for elsewhere. It is evidence about the system we chose.</p>",
   "heading": "Use the result"
  },
  {
   "body": "<p>The 2 kg cart starts from rest at 4 m and reaches the bottom at 8 m/s. How much energy left the two mechanical forms we are tracking?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Its initial gravitational energy is <span class=\"fl-inline\">2(10)(4)=80\\,\\mathrm J</span>. The final kinetic energy is <span class=\"fl-inline\">\\tfrac12(2)(8^2)=64\\,\\mathrm J</span>. The missing 16 J went into other forms or crossed the system boundary. Speed alone cannot distinguish heating from sound or rotation.</p>"
  }
 ]
});
