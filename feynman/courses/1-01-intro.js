Feynman.add('1-01', 'intro', {
 "title": "How can invisible molecules push a piston?",
 "model": true,
 "groups": [
  {
   "body": "<p>Seal the tip of a syringe. Push the plunger in a little, hold it still, then let go. It springs back. There is no mechanical spring inside. What, then, stored the ability to push?</p><p>Consider the air as a collection of tiny moving particles. A molecule that strikes the plunger and bounces back gives the plunger a small push. Impacts arrive at irregular times. A pressure gauge averages so many of these pushes that its needle can look perfectly steady.</p>"
  },
  {
   "body": "<p>Picture a rectangular box with a piston of area <span class=\"fl-inline\">A</span> a distance <span class=\"fl-inline\">L</span> from the opposite end. Take a molecule of mass <span class=\"fl-inline\">m</span> and call the speed along the length of the box <span class=\"fl-inline\">u</span>. Its sideways motion can wait. It goes toward the piston with momentum <span class=\"fl-inline\">mu</span> and leaves with <span class=\"fl-inline\">-mu</span> in a perfectly elastic bounce. The piston receives the difference, <span class=\"fl-inline\">2mu</span>.</p><p>To hit that same piston again the molecule must travel to the other end and back. Traveling a distance <span class=\"fl-inline\">2L</span> along the box takes time <span class=\"fl-inline\">2L/u</span>. Force is momentum delivered per unit time, so this molecule contributes a time-averaged force</p><span class=\"fl-display\">F_1=\\frac{2mu}{2L/u}=\\frac{mu^2}{L}.</span><p>Notice the square. Doubling <span class=\"fl-inline\">u</span> doubles the impulse and also doubles the rate of visits. The combined effect is a factor of four.</p>",
   "heading": "Count one molecule’s visits"
  },
  {
   "body": "<p>Add the forces from <span class=\"fl-inline\">N</span> identical molecules. Some are fast, some slow. Write <span class=\"fl-inline\">\\langle u^2\\rangle</span> for their mean squared speed along the box. Dividing the total force by the piston area gives the pressure. The product <span class=\"fl-inline\">AL</span> is the volume <span class=\"fl-inline\">V</span>.</p><span class=\"fl-display\">p=\\frac{F}{A}=\\frac{Nm\\langle u^2\\rangle}{AL}=\\frac{Nm\\langle u^2\\rangle}{V}.</span><p>In a dilute gas at thermal equilibrium the mean squared speed along one axis is proportional to the absolute temperature <span class=\"fl-inline\">T</span>. Chapter 39 develops the relation <span class=\"fl-inline\">m\\langle u^2\\rangle=k_\\mathrm{B}T</span>. Substituting it gives <span class=\"fl-inline\">pV=Nk_\\mathrm{B}T</span>. Our straight trips are a simplification. Collisions between molecules scramble their velocities while preserving the equilibrium averages.</p><div class=\"fl-lab\"></div>",
   "heading": "From many tiny pushes to pressure"
  },
  {
   "body": "<p>Start at 1 L and 100 kPa. Compress slowly to 0.5 L while the gas stays in thermal contact with the room. The same molecules now cover a shorter distance between visits, so the pressure reaches 200 kPa. The room takes up energy during this process.</p><p>Compress quickly instead and the moving piston can send molecules back faster than they arrived. Little energy escapes during the push. The gas warms, and the pressure can initially exceed 200 kPa. As it cools at the new volume, the reading falls. The time you wait before measuring is part of the experiment.</p>",
   "heading": "Compare two compressions"
  },
  {
   "body": "<p>A rigid tank leaks until half its molecules have escaped. The remaining gas warms from 300 K to 360 K. What fraction of the original pressure remains?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>At fixed volume, count and temperature enter as a product. Half as many molecules give half the original rate of momentum transfer at 300 K. The higher temperature multiplies that rate by <span class=\"fl-inline\">360/300</span>.</p><span class=\"fl-display\">\\frac{p_f}{p_i}=\\frac{N_f}{N_i}\\frac{T_f}{T_i}=\\frac12\\frac{360}{300}=0.60.</span><p>The pressure is 60% of its initial value. A ratio of Celsius readings would give the wrong answer because molecular kinetic energy uses an absolute temperature scale.</p>"
  }
 ]
});
