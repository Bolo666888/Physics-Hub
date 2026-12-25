Feynman.add('1-51', 'intro', {
 "title": "Why does a fast source leave a V-shaped front?",
 "model": true,
 "groups": [
  {
   "body": "<p>Drop a succession of tiny disturbances into a medium, moving the source a little between emissions. Each disturbance spreads from the location where it was created. If the source outruns its own waves, the family of expanding wavefronts develops a common tangent. This defines the angle of the ideal Mach cone.</p>"
  },
  {
   "body": "<p>Suppose the medium is at rest and the disturbance propagates in all directions at a single speed <span class=\"fl-inline\">c</span>. The source moves steadily along a straight line at speed <span class=\"fl-inline\">v</span>. A disturbance emitted a time <span class=\"fl-inline\">\\tau</span> ago has radius <span class=\"fl-inline\">c\\tau</span> now. Its center is at the source’s earlier position, a distance <span class=\"fl-inline\">v\\tau</span> behind the current source.</p><p>For <span class=\"fl-inline\">v&lt;c</span>, the present source lies inside every earlier sphere. When <span class=\"fl-inline\">v&gt;c</span>, it lies outside each one. Only then can we draw a straight line from the present source tangent to one of those spheres.</p><div class=\"fl-lab\"></div>",
   "heading": "Draw all the fronts at the same instant"
  },
  {
   "body": "<p>Take a cross section through the path. Call the current source S, an earlier source position O and a point of tangency P. The radius OP is perpendicular to the tangent SP. The hypotenuse OS is the distance traveled by the source. The angle <span class=\"fl-inline\">\\mu</span> at S is measured from the backward direction of travel to the tangent.</p><span class=\"fl-display\">\\sin\\mu=\\frac{OP}{OS}=\\frac{c\\tau}{v\\tau}=\\frac cv.</span><p>The elapsed time cancels. The same line therefore touches all the expanding circles on that side. Rotating the two-dimensional picture about the path gives the cone in three dimensions.</p><span class=\"fl-display\">M=\\frac vc,\\qquad \\mu=\\arcsin(1/M).</span><p>For a wave speed of 340 m/s and source speed of 680 m/s, <span class=\"fl-inline\">M=2</span> and <span class=\"fl-inline\">\\mu=30^\\circ</span>. The full angle in the cross section is twice that. Faster motion produces a narrower cone.</p>",
   "heading": "Use the right angle at tangency"
  },
  {
   "body": "<p>The argument uses small disturbances and one wave speed. A real shock can involve large, abrupt changes of pressure and density. A finite-strength shock angle can differ from this weak-disturbance Mach angle. Surface waves on water can also travel at different speeds for different wavelengths, so a boat wake needs a dispersive analysis.</p>",
   "heading": "Identify the limits of the geometry"
  },
  {
   "body": "<p>A distant observer measures a cone half-angle of <span class=\"fl-inline\">45^\\circ</span>. What Mach number does the simple wavefront picture imply?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Solve <span class=\"fl-inline\">M=1/\\sin\\mu</span>. Since <span class=\"fl-inline\">\\sin45^\\circ=1/\\sqrt2</span>, the model gives <span class=\"fl-inline\">M=\\sqrt2\\approx1.41</span>. The observed full opening would be <span class=\"fl-inline\">90^\\circ</span>. Using the full angle in the sine would give the wrong speed.</p>"
  }
 ]
});
