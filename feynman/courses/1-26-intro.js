Feynman.add('1-26', 'intro', {
 "title": "Why does a ray bend at a boundary?",
 "model": true,
 "groups": [
  {
   "body": "<p>A beam travels from a point A in air to a point B under water. The straight line is the shortest route. Yet light travels more slowly in water, so it can save time by doing a little more of its sideways travel in air. The question is how much more.</p>"
  },
  {
   "body": "<p>Let A be height <span class=\"fl-inline\">a</span> above a horizontal boundary and B be depth <span class=\"fl-inline\">b</span> below it. Their horizontal separation is <span class=\"fl-inline\">D</span>. Specify a candidate path by the horizontal distance <span class=\"fl-inline\">x</span> from A’s vertical line to the crossing point. Within each uniform material a straight segment gives the shortest time between its endpoints.</p><p>The first segment has length <span class=\"fl-inline\">\\ell_1=\\sqrt{a^2+x^2}</span> and the second <span class=\"fl-inline\">\\ell_2=\\sqrt{b^2+(D-x)^2}</span>. If light speeds are <span class=\"fl-inline\">c/n_1</span> and <span class=\"fl-inline\">c/n_2</span>, divide each length by the appropriate speed and add.</p><span class=\"fl-display\">T(x)=\\frac{n_1\\ell_1+n_2\\ell_2}{c}.</span><div class=\"fl-lab\"></div>",
   "heading": "Describe a family of possible paths"
  },
  {
   "body": "<p>Move the crossing a small distance <span class=\"fl-inline\">dx</span> to the right. The first segment lengthens at rate <span class=\"fl-inline\">d\\ell_1/dx=x/\\ell_1</span>. The second shortens at rate <span class=\"fl-inline\">d\\ell_2/dx=-(D-x)/\\ell_2</span>. The minus sign is the whole tradeoff. At a stationary travel time the first-order cost in one medium exactly balances the saving in the other.</p><span class=\"fl-display\">c\\,\\frac{dT}{dx}=n_1\\frac{x}{\\ell_1}-n_2\\frac{D-x}{\\ell_2}=0.</span><p>Measure each ray angle from the normal, the line perpendicular to the boundary. In each right triangle the horizontal side divided by the hypotenuse is the sine of that angle. The condition above is Snell’s law.</p><span class=\"fl-display\">n_1\\sin\\theta_1=n_2\\sin\\theta_2.</span><p>If <span class=\"fl-inline\">n_2&gt;n_1</span>, the transmitted angle is smaller. The ray bends toward the normal. For an incoming angle of <span class=\"fl-inline\">30^\\circ</span> and indices 1 and 1.5, <span class=\"fl-inline\">\\sin\\theta_2=1/3</span>, giving about <span class=\"fl-inline\">19.5^\\circ</span>.</p>",
   "heading": "Compare two very close crossings"
  },
  {
   "body": "<p>Nearby paths with appreciably different travel times carry different phases at a fixed frequency. In a wave description many of those contributions cancel. Around a stationary path the time changes only to second order in a small shift, so neighboring contributions can reinforce. This explains why the ray rule works well when the relevant lengths greatly exceed the wavelength. The time is a minimum in this example, though the broader optical principle is stationarity.</p>",
   "heading": "Why a stationary path stands out"
  },
  {
   "body": "<p>Set the indices equal. Where should the crossing lie if both points are the same distance from the boundary and <span class=\"fl-inline\">D=3</span> m?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Equal indices give equal ray angles. With equal vertical legs the two horizontal legs must also match, so <span class=\"fl-inline\">x=1.5</span> m. The two segments form one straight line, as expected when the boundary changes no optical property.</p>"
  }
 ]
});
