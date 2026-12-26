Feynman.add('1-09', 'intro', {
 "title": "How can a motor keep pushing at constant speed?",
 "model": true,
 "groups": [
  {
   "body": "<p>A motor supplies a steady 6 N forward force to a 2 kg cart. If this were the only horizontal force, its speed would grow by 3 m/s every second. A real cart can settle into steady motion. To predict that behavior we must distinguish the motor’s force from the total force.</p>"
  },
  {
   "body": "<p>Take the positive direction along the track. The weight and the upward track force cancel vertically. Model the resistance to horizontal motion by <span class=\"fl-inline\">-bv</span>, with <span class=\"fl-inline\">b&gt;0</span>. Reversing the velocity reverses the resistance. The coefficient has units of force divided by speed, or kg/s.</p><p>Newton’s momentum law is <span class=\"fl-inline\">dp/dt=F_{\\rm net}</span>. The cart has constant mass, so <span class=\"fl-inline\">p=mv</span> gives</p><span class=\"fl-display\">m\\frac{dv}{dt}=F-bv.</span><p>This equation is a rule for making the next prediction from the present state. If the speed is known now, we know the drag, hence the acceleration. Over a short interval <span class=\"fl-inline\">\\Delta t</span> the velocity changes by approximately <span class=\"fl-inline\">(F-bv)\\Delta t/m</span>. Repeating the update with the new speed gives a numerical trajectory.</p>",
   "heading": "Describe the surroundings as well as the cart"
  },
  {
   "body": "<p>At steady speed the derivative is zero, so <span class=\"fl-inline\">v_\\infty=F/b</span>. To see whether the cart approaches that value, call the remaining gap <span class=\"fl-inline\">u=v_\\infty-v</span>. Since <span class=\"fl-inline\">v_\\infty</span> is constant, the time derivative of <span class=\"fl-inline\">u</span> is the negative of the acceleration.</p><span class=\"fl-display\">\\frac{du}{dt}=-\\frac{F-bv}{m}=-\\frac{b}{m}u.</span><p>A fixed fraction of the gap disappears per small time interval. The function whose derivative is a constant times itself is an exponential. With the cart initially at rest, <span class=\"fl-inline\">u(0)=F/b</span>. Subtract the shrinking gap from the terminal speed.</p><span class=\"fl-display\">v(t)=\\frac{F}{b}\\left(1-e^{-bt/m}\\right).</span><div class=\"fl-lab\"></div>",
   "heading": "Solve for the gap from steady motion"
  },
  {
   "body": "<p>For <span class=\"fl-inline\">b=1\\,\\mathrm{kg/s}</span>, the terminal speed is 6 m/s. After one time constant <span class=\"fl-inline\">m/b=2</span> s, the speed has reached about 3.79 m/s. The motor still pushes with 6 N, while drag has grown to 3.79 N. The remaining 2.21 N accounts for the continuing acceleration.</p><p>At long times the motor supplies energy as rapidly as resistance transfers it to the surroundings. Different laws of resistance give different approaches to steady motion. The form of the drag must be measured or justified for the particular cart.</p>",
   "heading": "Interpret the time scale"
  },
  {
   "body": "<p>Keep the same motor and resistance but double the cart’s mass. What changes at the start and what changes in the long run?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>At rest there is no drag, so <span class=\"fl-inline\">a(0)=F/m</span> halves. The time constant <span class=\"fl-inline\">m/b</span> doubles. The force balance <span class=\"fl-inline\">F=bv_\\infty</span> contains no mass, so the terminal speed stays the same.</p>"
  }
 ]
});
