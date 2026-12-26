Feynman.add('2-02', 'intro', {
 "title": "Which way does a temperature rise fastest?",
 "model": true,
 "groups": [
  {
   "body": "<p>You stand in a room and take two short walks with a thermometer. Moving east, you find a rise of 3 kelvins per meter. Moving north, you find 4 kelvins per meter. If you can walk in any direction, is north the fastest way toward warmer air?</p><p>A temperature is a scalar. Its variation in space can nevertheless pick out a direction. We will build that direction from the two measurements.</p>"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">T(x,y)</span> be a smooth temperature field. A small move <span class=\"fl-inline\">dx</span> east gives a change <span class=\"fl-inline\">(\\partial T/\\partial x)dx</span> with <span class=\"fl-inline\">y</span> fixed. A small move <span class=\"fl-inline\">dy</span> north contributes <span class=\"fl-inline\">(\\partial T/\\partial y)dy</span>. The difference caused by taking the second derivative measurement after moving east is of order <span class=\"fl-inline\">dx\\,dy</span>, which vanishes faster than either step.</p><span class=\"fl-display\">dT=\\frac{\\partial T}{\\partial x}dx+\\frac{\\partial T}{\\partial y}dy.</span><p>This expression is a dot product. Collect the two partial derivatives into the gradient <span class=\"fl-inline\">\\nabla T</span> and the two displacements into <span class=\"fl-inline\">d\\mathbf r</span>. A walk of length <span class=\"fl-inline\">ds</span> in unit direction <span class=\"fl-inline\">\\hat{\\mathbf u}</span> has <span class=\"fl-inline\">d\\mathbf r=\\hat{\\mathbf u}\\,ds</span>.</p><span class=\"fl-display\">\\frac{dT}{ds}=\\nabla T\\cdot\\hat{\\mathbf u}=|\\nabla T|\\cos\\theta,</span><p>where <span class=\"fl-inline\">\\theta</span> is the angle between the walk and the gradient. The largest possible value occurs at <span class=\"fl-inline\">\\theta=0</span>. The gradient gives both the direction and the size of the steepest rise per unit length.</p><div class=\"fl-lab\"></div>",
   "heading": "Combine small independent steps"
  },
  {
   "body": "<p>At our location <span class=\"fl-inline\">\\nabla T=(3,4)</span> K/m. Its magnitude is 5 K/m, larger than either axis reading. Walk in direction <span class=\"fl-inline\">(3/5,4/5)</span>, about <span class=\"fl-inline\">53.1^\\circ</span> north of east. A short 10 cm step in that direction gives about 0.5 K of warming. A walk along <span class=\"fl-inline\">(4/5,-3/5)</span> gives zero first-order change.</p><p>A contour of constant temperature has <span class=\"fl-inline\">dT=0</span> for a tangent displacement. Wherever the gradient is nonzero, the tangent must therefore be perpendicular to the gradient. This explains the geometry of the lines in the map.</p>",
   "heading": "Use the measurements"
  },
  {
   "body": "<p>In an isotropic conductor with thermal conductivity <span class=\"fl-inline\">\\kappa</span>, the heat current density is <span class=\"fl-inline\">\\mathbf j=-\\kappa\\nabla T</span>. The negative sign sends heat toward lower temperature. Taking the divergence of that current tells us whether a small region loses more heat than it receives. The next chapter connects those local derivatives to flows through finite boundaries.</p>",
   "heading": "Move from a scalar to a vector field"
  },
  {
   "body": "<p>If both measured first derivatives vanish at a point, must that point be the warmest in the room?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>The vanishing gradient says only that the first-order change vanishes in every direction. At the origin, a field proportional to <span class=\"fl-inline\">x^2+y^2</span> has a minimum, while <span class=\"fl-inline\">x^2-y^2</span> rises along one axis and falls along the other. Both have zero gradient there. Curvature or nearby measurements are needed.</p>"
  }
 ]
});
