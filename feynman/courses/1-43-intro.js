Feynman.add('1-43', 'intro', {
 "title": "How can particles spread without a preferred direction?",
 "model": true,
 "groups": [
  {
   "body": "<p>Deposit a narrow band of dye in a long tube of still water. Molecules move in both directions. At a point just to the right of the band, more dye arrives from the left than from the right. An outward current can arise even though individual steps have no directional preference.</p>"
  },
  {
   "body": "<p>Use a simple one-dimensional walk with step length <span class=\"fl-inline\">a</span> and step time <span class=\"fl-inline\">\\tau</span>. Let <span class=\"fl-inline\">n(x)</span> be particle number per unit length. In adjacent cells centered at <span class=\"fl-inline\">x-a/2</span> and <span class=\"fl-inline\">x+a/2</span>, the expected particle counts are approximately <span class=\"fl-inline\">a n(x-a/2)</span> and <span class=\"fl-inline\">a n(x+a/2)</span>. Half of each group crosses their shared boundary on a step.</p><p>Subtract the leftward crossings from the rightward crossings and divide by the step time to get the net flux.</p><span class=\"fl-display\">J(x)=\\frac{a}{2\\tau}\\left[n(x-a/2)-n(x+a/2)\\right].</span><p>For a smoothly varying density the bracket is approximately <span class=\"fl-inline\">-a\\,\\partial n/\\partial x</span>. This gives Fick’s law with a positive diffusion coefficient.</p><span class=\"fl-display\">J=-D\\frac{\\partial n}{\\partial x},\\qquad D=\\frac{a^2}{2\\tau}.</span>",
   "heading": "Count two opposing streams"
  },
  {
   "body": "<p>A short segment gains particles through its left boundary at rate <span class=\"fl-inline\">J(x)</span> and loses them through its right boundary at rate <span class=\"fl-inline\">J(x+dx)</span>. The change of its population <span class=\"fl-inline\">n\\,dx</span> is the difference. Divide by <span class=\"fl-inline\">dx</span> and take the limit.</p><span class=\"fl-display\">\\frac{\\partial n}{\\partial t}=-\\frac{\\partial J}{\\partial x}=D\\frac{\\partial^2 n}{\\partial x^2}.</span><p>The last equality assumes constant <span class=\"fl-inline\">D</span>. At a rounded density peak the second derivative is negative, so the peak falls. A region with constant nonzero slope has a current, yet its density can remain unchanged when equal amounts enter and leave.</p><div class=\"fl-lab\"></div>",
   "heading": "Enforce conservation"
  },
  {
   "body": "<p>For a unit point release in an effectively infinite tube, the solution at positive time is</p><span class=\"fl-display\">n(x,t)=\\frac1{\\sqrt{4\\pi Dt}}\\exp\\left(-\\frac{x^2}{4Dt}\\right).</span><p>Increasing time by a factor of four doubles the width and halves the peak, keeping the total area one. Differentiating with respect to <span class=\"fl-inline\">x</span> gives <span class=\"fl-inline\">\\partial n/\\partial x=-xn/(2Dt)</span>, hence <span class=\"fl-inline\">J=xn/(2t)</span>. This expression explains both the outward flow and the zero net flux through the exact center.</p>",
   "heading": "Test a spreading solution"
  },
  {
   "body": "<p>If no particles cross the center on average, how can the concentration at the center decrease?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Look at a small interval straddling zero. At the left boundary the flux points left. At the right boundary it points right. Both remove particles from the interval. The change depends on the difference of the boundary fluxes, so the peak can fall even though <span class=\"fl-inline\">J(0)=0</span>.</p>"
  }
 ]
});
