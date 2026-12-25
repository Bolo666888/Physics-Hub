Feynman.add('1-22', 'intro', {
 "title": "How can an exponential describe a rotation?",
 "model": true,
 "groups": [
  {
   "body": "<p>Think of a complex number <span class=\"fl-inline\">z=x+iy</span> as an arrow from the origin to <span class=\"fl-inline\">(x,y)</span>. Multiplying by <span class=\"fl-inline\">i</span> gives <span class=\"fl-inline\">iz=-y+ix</span>. The new point is <span class=\"fl-inline\">(-y,x)</span>, a quarter turn counterclockwise. This gives the rule <span class=\"fl-inline\">i^2=-1</span> an immediate geometric interpretation. Two quarter turns reverse the arrow.</p>"
  },
  {
   "body": "<p>Suppose we want a rotation through angle <span class=\"fl-inline\">\\theta</span> in radians. Break the proposed turn into <span class=\"fl-inline\">n</span> steps. At each step, add a vector perpendicular to the current arrow with length <span class=\"fl-inline\">\\theta/n</span> times its length, taking <span class=\"fl-inline\">\\theta</span> positive for now. If the old arrow is <span class=\"fl-inline\">z</span>, the new one is</p><span class=\"fl-display\">z+i\\frac{\\theta}{n}z=\\left(1+i\\frac{\\theta}{n}\\right)z.</span><p>Start with <span class=\"fl-inline\">z=1</span> and repeat. The endpoint is <span class=\"fl-inline\">(1+i\\theta/n)^n</span>. Each segment is tangent to a circle about the origin at the start of that step. A finite tangent step runs a little outside the circle, so we need to check both the final direction and the final length.</p><div class=\"fl-lab\"></div>",
   "heading": "Make a large turn from many little ones"
  },
  {
   "body": "<p>The factor <span class=\"fl-inline\">1+i\\theta/n</span> is a right triangle with horizontal side 1 and vertical side <span class=\"fl-inline\">\\theta/n</span>. Its angle is <span class=\"fl-inline\">\\arctan(\\theta/n)</span> and its length is <span class=\"fl-inline\">\\sqrt{1+\\theta^2/n^2}</span>. Complex multiplication adds angles and multiplies lengths. After <span class=\"fl-inline\">n</span> steps,</p><span class=\"fl-display\">\\alpha_n=n\\arctan(\\theta/n),\\qquad R_n=(1+\\theta^2/n^2)^{n/2}.</span><p>For small <span class=\"fl-inline\">u</span>, <span class=\"fl-inline\">\\arctan u\\approx u</span>, so <span class=\"fl-inline\">\\alpha_n</span> approaches <span class=\"fl-inline\">\\theta</span>. To see what happens to the length, take its logarithm. Since <span class=\"fl-inline\">\\ln(1+u)\\approx u</span> for small <span class=\"fl-inline\">u</span>,</p><span class=\"fl-display\">\\ln R_n=\\frac n2\\ln(1+\\theta^2/n^2)\\approx\\frac{\\theta^2}{2n}\\longrightarrow0.</span><p>The length tends to one. The angular changes accumulate to a finite turn while the extra length disappears.</p>",
   "heading": "Check the two errors separately"
  },
  {
   "body": "<p>Using the limit definition <span class=\"fl-inline\">e^z=\\lim_{n\\to\\infty}(1+z/n)^n</span>, the endpoint just found is <span class=\"fl-inline\">e^{i\\theta}</span>. In Cartesian coordinates a unit arrow with this direction has components <span class=\"fl-inline\">\\cos\\theta</span> and <span class=\"fl-inline\">\\sin\\theta</span>. Therefore</p><span class=\"fl-display\">e^{i\\theta}=\\cos\\theta+i\\sin\\theta.</span><p>When <span class=\"fl-inline\">\\theta=\\omega t</span>, the real part of the rotating arrow is a harmonic oscillation. Differentiating the exponential just multiplies it by <span class=\"fl-inline\">i\\omega</span>, which will simplify driven oscillations in the next chapter.</p>",
   "heading": "Recognize the exponential"
  },
  {
   "body": "<p>What does multiplying <span class=\"fl-inline\">3+4i</span> by <span class=\"fl-inline\">e^{-i\\pi/2}</span> do to its coordinates and length?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The factor is <span class=\"fl-inline\">-i</span>, so the result is <span class=\"fl-inline\">4-3i</span>. It is a clockwise quarter turn. Both lengths are <span class=\"fl-inline\">\\sqrt{3^2+4^2}=5</span>, because the multiplier has unit magnitude.</p>"
  }
 ]
});
