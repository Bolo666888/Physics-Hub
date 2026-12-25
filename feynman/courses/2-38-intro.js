Feynman.add('2-38', 'intro', {
 "title": "Why does a longer shelf bend so much more?",
 "model": true,
 "groups": [
  {
   "body": "<p>Clamp a beam at one end and hang a small load from the free end. Doubling the length gives the load twice the lever arm at the support. The tip deflection, however, can grow by a factor of eight. The extra factors come from how local bending builds up into a slope and then into a displacement.</p>"
  },
  {
   "body": "<p>Take a slender uniform beam of length <span class=\"fl-inline\">L</span>. Assume small deflections and linear elastic behavior. Let <span class=\"fl-inline\">x</span> run from the clamp toward the free end and take downward displacement <span class=\"fl-inline\">y</span> as positive. A load of magnitude <span class=\"fl-inline\">F</span> at the tip produces a bending moment of magnitude <span class=\"fl-inline\">F(L-x)</span> at the section <span class=\"fl-inline\">x</span>.</p><p>A fiber a distance <span class=\"fl-inline\">z</span> from the neutral surface is stretched or compressed by a fraction proportional to <span class=\"fl-inline\">z</span> times the curvature. Multiplying by Young’s modulus <span class=\"fl-inline\">E</span> gives its stress. Its contribution to bending moment contains another factor <span class=\"fl-inline\">z</span> from the lever arm. Adding over the cross section gives the stiffness <span class=\"fl-inline\">EI</span> with <span class=\"fl-inline\">I=\\int z^2dA</span>. For the chosen sign of bending and small slopes,</p><span class=\"fl-display\">EI\\frac{d^2y}{dx^2}=F(L-x).</span>",
   "heading": "Turn the moment into curvature"
  },
  {
   "body": "<p>The clamp holds both the displacement and the slope at zero. Integrate once from <span class=\"fl-inline\">0</span> to <span class=\"fl-inline\">x</span> to get the slope, and once more for the vertical displacement.</p><span class=\"fl-display\">EI\\,y'(x)=F\\left(Lx-\\frac{x^2}{2}\\right)</span><span class=\"fl-display\">EI\\,y(x)=F\\left(\\frac{Lx^2}{2}-\\frac{x^3}{6}\\right).</span><p>At the free end <span class=\"fl-inline\">x=L</span>, the two terms combine to <span class=\"fl-inline\">L^3/3</span>. The result displays the strong length dependence.</p><span class=\"fl-display\">y(L)=\\frac{FL^3}{3EI}.</span><div class=\"fl-lab\"></div>",
   "heading": "Integrate using the clamp"
  },
  {
   "body": "<p>The area moment <span class=\"fl-inline\">I</span> has units of length to the fourth power. Multiplying by <span class=\"fl-inline\">E</span> in newtons per square meter gives newton-meters squared. Dividing <span class=\"fl-inline\">FL^3</span> by this product leaves a length.</p><p>For <span class=\"fl-inline\">F=10</span> N and <span class=\"fl-inline\">EI=500\\,\\mathrm{N\\,m^2}</span>, a 1 m beam drops about 6.67 mm at the tip. A 2 m beam drops about 53.3 mm. The calculation assumes the support stays fixed and the material remains elastic. Large slopes, short thick beams and flexible joints need additional corrections.</p>",
   "heading": "Check the dimensions and the scale"
  },
  {
   "body": "<p>A rectangular beam has width <span class=\"fl-inline\">b</span> and vertical thickness <span class=\"fl-inline\">h</span>. Its area moment about the neutral axis is <span class=\"fl-inline\">bh^3/12</span>. How can doubling a dimension compensate for doubling the length?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>Double the vertical thickness. That multiplies <span class=\"fl-inline\">I</span> by eight, canceling the factor of eight from <span class=\"fl-inline\">L^3</span> for the same tip load. Doubling the width alone multiplies <span class=\"fl-inline\">I</span> by only two. The different effects follow from the squared distance weighting of the material.</p>"
  }
 ]
});
