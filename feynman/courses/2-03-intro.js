Feynman.add('2-03', 'intro', {
 "title": "Does a swirling field have to flow outward?",
 "model": true,
 "groups": [
  {
   "body": "<p>A fluid in a shallow tray can rotate like a rigid disk. A different flow can spread straight out from the center. In each case a velocity probe away from the center gives a nonzero reading. Two boundary measurements distinguish the motions. One asks how much fluid leaves a region and the other asks how strongly the flow follows its rim.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">\\mathbf v=(v_x,v_y)</span> be a smooth velocity field. For a rectangle of width <span class=\"fl-inline\">dx</span> and height <span class=\"fl-inline\">dy</span>, the right edge contributes <span class=\"fl-inline\">v_x(x+dx,y)dy</span> to the outward flux per unit depth. On the left the outward normal points in the opposite direction, so subtract <span class=\"fl-inline\">v_x(x,y)dy</span>. The difference is approximately <span class=\"fl-inline\">(\\partial v_x/\\partial x)dx\\,dy</span>.</p><p>The top and bottom give the corresponding <span class=\"fl-inline\">y</span> term. Divide the net outward flux by area and shrink the rectangle.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf v=\\frac{\\partial v_x}{\\partial x}+\\frac{\\partial v_y}{\\partial y}.</span>",
   "heading": "Count outward flow from a small rectangle"
  },
  {
   "body": "<p>For counterclockwise circulation use the tangential components. The right edge is traversed upward and the left downward, giving <span class=\"fl-inline\">(\\partial v_y/\\partial x)dx\\,dy</span>. The bottom is traversed rightward and the top leftward, giving <span class=\"fl-inline\">-(\\partial v_x/\\partial y)dx\\,dy</span>. Divide by area.</p><span class=\"fl-display\">(\\nabla\\times\\mathbf v)_z=\\frac{\\partial v_y}{\\partial x}-\\frac{\\partial v_x}{\\partial y}.</span><p>Both derivations subtract opposing sides, but one samples the normal direction and the other the tangent. The sign of the second formula follows from the chosen direction around the boundary.</p><div class=\"fl-lab\"></div>",
   "heading": "Walk around the same boundary"
  },
  {
   "body": "<p>In the figure <span class=\"fl-inline\">v_x=ax-by</span> and <span class=\"fl-inline\">v_y=bx+ay</span>. Differentiating gives divergence <span class=\"fl-inline\">a+a=2a</span> and curl component <span class=\"fl-inline\">b-(-b)=2b</span>. These are uniform throughout the square. With area 4 square meters, the outward flux is <span class=\"fl-inline\">8a</span> and the circulation is <span class=\"fl-inline\">8b</span> in corresponding SI units.</p><p>To see why multiplication by area works, tile the square with tiny rectangles and add all their fluxes. Every shared interior edge is counted twice with opposite normals. Only the outside edges survive. For circulation, the shared edges are traversed in opposite directions and cancel in the same way. This cancellation underlies the divergence and Stokes theorems.</p>",
   "heading": "Predict both readings without integrating the edges"
  },
  {
   "body": "<p>Set <span class=\"fl-inline\">a=0</span> and <span class=\"fl-inline\">b=1\\,\\mathrm{s^{-1}}</span>. A student says zero outward flux means the velocity must vanish everywhere on the square. How can you check that claim?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>At <span class=\"fl-inline\">(1,0)</span> m the velocity is <span class=\"fl-inline\">(0,1)</span> m/s. The boundary circulation is <span class=\"fl-inline\">8\\,\\mathrm{m^2/s}</span>. The net flux vanishes because outward and inward contributions balance. Even local zero divergence permits a rotating field.</p>"
  }
 ]
});
