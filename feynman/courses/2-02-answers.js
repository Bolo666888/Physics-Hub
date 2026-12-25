Feynman.add('2-02', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 4,
  "why": "<p>An equation such as <span class=\"fl-inline\">\\nabla^2T=0</span> admits both constant and nonconstant solutions. The shape of the body and the temperatures or fluxes specified on its surface restrict which solution applies. Predicting scale, symmetries and a simple limiting case gives a physical check on any calculation.</p>",
  "other": {
   "A": "<p>A constant may solve the local differential equation but cannot match two faces held at different temperatures.</p>",
   "B": "<p>A boundary can break a symmetry of the equation. A hot spot on one side of a sphere selects a direction.</p>",
   "C": "<p>Simplicity of the coordinate expression depends on the chosen axes. Agreement with physical boundary data is independent of that choice.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 4,
  "why": "<p>Knowing the symbols tells you what a program claims to solve. A smooth curve can still come from the wrong boundary condition or an inaccurate grid. Compare with a known case, check units and boundary values, then refine the grid to see whether the result settles.</p>",
  "other": {
   "B": "<p>Interpolation reuses the same computed temperatures. It can hide a sharp error near an edge without correcting it.</p>",
   "C": "<p>A change in variable names leaves every computed value and every discrepancy intact.</p>",
   "D": "<p>Separate normalizations can conceal a wrong overall temperature difference or a boundary mismatch.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 5,
  "why": "<p>A thermometer at one physical point reads one temperature. Rotating the spatial axes changes the coordinates used to label that point. The formula for <span class=\"fl-inline\">T(x,y,z)</span> may change under that relabeling, while the temperature reading stays the same.</p>",
  "other": {
   "A": "<p>A scalar has one value at each point. Temperatures at two different locations in the solid can differ.</p>",
   "B": "<p>The axes can rotate without changing the temperature at the fixed position of the sensor.</p>",
   "D": "<p>The direction of steepest temperature increase belongs to <span class=\"fl-inline\">\\nabla T</span>. Its magnitude has units of kelvins per metre and measures a slope.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 6,
  "why": "<p>Scalar describes how a value transforms at a fixed point. It places no requirement on values at other points. Two electrodes can maintain different values of the scalar potential <span class=\"fl-inline\">V</span>. The gradient then supplies direction through <span class=\"fl-inline\">\\mathbf E=-\\nabla V</span> in electrostatics.</p>",
  "other": {
   "A": "<p>The components belong to the gradient of the potential. Potential itself is one number at a point for a fixed reference.</p>",
   "B": "<p>A single constant throughout the gap would imply <span class=\"fl-inline\">\\mathbf E=-\\nabla V=\\mathbf0</span> there. Electrodes at different potentials cannot give this map.</p>",
   "D": "<p>Changing the viewing direction at fixed position and potential reference leaves the scalar value unchanged.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 6,
  "why": "<p>The heat-flow vector <span class=\"fl-inline\">\\mathbf h</span> gives energy per time per area perpendicular to the flow. On a tilted patch, only the component across the patch contributes. Reversing the chosen normal reverses the sign of this contribution.</p><span class=\"fl-display\">\\frac{dP}{dA}=\\mathbf h\\cdot\\hat{\\mathbf n}</span>",
  "other": {
   "A": "<p>This value would predict positive flow even through a patch parallel to the heat flow.</p>",
   "B": "<p>The cross product has magnitude <span class=\"fl-inline\">|\\mathbf h|\\sin\\theta</span>, which selects the component in the plane of the patch.</p>",
   "C": "<p>Absolute value erases the difference between flow along the chosen normal and flow against it.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 7,
  "why": "<p>For uniform velocity <span class=\"fl-inline\">\\mathbf v</span> and flat area <span class=\"fl-inline\">A</span>, the volume crossing per time is <span class=\"fl-inline\">Av\\cos\\theta</span>, where <span class=\"fl-inline\">\\theta</span> is measured from the normal. Rotating the normal from parallel to perpendicular changes the projection from <span class=\"fl-inline\">v</span> to zero, at fixed speed.</p>",
  "other": {
   "B": "<p>The expression <span class=\"fl-inline\">Av</span> assumes the velocity is parallel to the chosen normal. After the turn the two are perpendicular.</p>",
   "C": "<p>A negative value of this size requires motion directly opposite the chosen normal. Tangential flow crosses neither way.</p>",
   "D": "<p>Contact on both sides supplies no factor of one half. The flux counts fluid that passes from one side to the other.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 7,
  "why": "<p>Move a short distance along any tangent of an isotherm. The first-order change is <span class=\"fl-inline\">dT=\\nabla T\\cdot d\\mathbf r=0</span>. A nonzero vector perpendicular to every tangent lies along the surface normal. Its sense points toward hotter material.</p>",
  "other": {
   "B": "<p>Along an isotherm the temperature stays constant. A tangent displacement therefore has zero first-order temperature change.</p>",
   "C": "<p>This points along <span class=\"fl-inline\">-\\nabla T</span>, the direction of steepest decrease and of conductive heat flow in an isotropic material.</p>",
   "D": "<p>A nonzero gradient cannot point in every direction in a tangent plane. Its dot product with each tangent vanishes.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 8,
  "why": "<p>A tangent displacement on an equipotential has zero first-order change in <span class=\"fl-inline\">V</span>. If a nonzero gradient lay along that tangent, the dot product with the displacement would give a nonzero change. For a point charge the equipotentials are spheres and the gradients are radial.</p>",
  "other": {
   "B": "<p>The electric field of a point charge is radial. A stationary probe experiences a radial force whenever its charge is nonzero.</p>",
   "C": "<p>Equipotential means equal values on one surface. For the usual reference at infinity a charged source gives <span class=\"fl-inline\">V=kq/r</span> on a sphere of finite radius.</p>",
   "D": "<p>The radial derivative is <span class=\"fl-inline\">-kq/r^2</span> while every tangential derivative is zero. The direction of the displacement matters.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 9,
  "why": "<p>Differentiate one coordinate at a time while holding the others fixed. The term <span class=\"fl-inline\">3xy</span> contributes <span class=\"fl-inline\">3y</span> to the <span class=\"fl-inline\">x</span> derivative and <span class=\"fl-inline\">3x</span> to the <span class=\"fl-inline\">y</span> derivative. There is no <span class=\"fl-inline\">z</span> dependence. The three derivatives are components measured in kelvin per meter.</p>",
  "other": {
   "A": "<p>The mixed term contributes <span class=\"fl-inline\">3y</span> to the <span class=\"fl-inline\">x</span> derivative as well as <span class=\"fl-inline\">3x</span> to the <span class=\"fl-inline\">y</span> derivative.</p>",
   "C": "<p>When differentiating <span class=\"fl-inline\">3xy</span> with respect to <span class=\"fl-inline\">x</span>, the factor <span class=\"fl-inline\">y</span> stays fixed. This choice keeps the variable being differentiated instead.</p>",
   "D": "<p>These are terms of the temperature itself, with units of kelvins. Gradient components require derivatives with respect to lengths.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 9,
  "why": "<p>The three partial derivatives form a vector. Adding the numbers alone gives the derivative along the particular displacement <span class=\"fl-inline\">(1,1,1)</span> per unit of its parameter. The full gradient lets you project onto any chosen unit direction to obtain change per distance.</p>",
  "other": {
   "A": "<p>Taking absolute values loses which way concentration increases. A slope and its negative would then be indistinguishable.</p>",
   "B": "<p>The steepest direction can be oblique. For example, slopes <span class=\"fl-inline\">(3,4,0)</span> give a maximum rate of <span class=\"fl-inline\">5</span>, larger than any individual component.</p>",
   "D": "<p>Opposite directions have opposite directional derivatives. A single average would give the same value to both.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 10,
  "why": "<p>The vector <span class=\"fl-inline\">(3,4)</span> has length 5, so the unit tangent to the tunnel is <span class=\"fl-inline\">(3/5,4/5)</span>. A displacement of one meter along the tunnel advances only <span class=\"fl-inline\">3/5</span> of a meter in the direction of the gradient. The slope is</p><span class=\"fl-display\">D_{\\hat{\\mathbf t}}T=(5,0)\\cdot(3/5,4/5)=3\\,\\mathrm{K/m}.</span>",
  "other": {
   "A": "<p>The dot product with <span class=\"fl-inline\">(3,4)</span> gives the change per five metres along the tunnel. Divide it by the length of that vector to obtain change per metre.</p>",
   "C": "<p>This uses the <span class=\"fl-inline\">y</span> component of the tunnel direction for a gradient that points entirely along <span class=\"fl-inline\">x</span>.</p>",
   "D": "<p>The full <span class=\"fl-inline\">5\\,\\mathrm{K/m}</span> applies to motion directly along <span class=\"fl-inline\">+x</span>. The tunnel is inclined to that direction.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 11,
  "why": "<p>A small horizontal step <span class=\"fl-inline\">ds</span> along unit vector <span class=\"fl-inline\">\\hat{\\mathbf t}</span> changes height by <span class=\"fl-inline\">dh=\\nabla h\\cdot\\hat{\\mathbf t}\\,ds</span>. The dot product gives a signed slope. A cross product would vanish along the steepest ascent, where the actual slope is largest.</p>",
  "other": {
   "B": "<p>This magnitude uses the sine of the angle. It vanishes on the steepest uphill path, where the desired slope is greatest.</p>",
   "C": "<p>The gradient magnitude gives the greatest possible ascent rate. A path along a contour instead has zero slope.</p>",
   "D": "<p>Absolute value makes a descent positive and loses the requested distinction between climbing and descending.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 11,
  "why": "<p>The slope along unit direction <span class=\"fl-inline\">\\hat{\\mathbf u}</span> is <span class=\"fl-inline\">|\\nabla h|\\cos\\theta</span> with <span class=\"fl-inline\">\\theta</span> measured from the gradient. Its largest value occurs for <span class=\"fl-inline\">\\theta=0</span>. The gradient crosses a height contour at right angles, pointing toward higher contours.</p>",
  "other": {
   "A": "<p>Staying on the contour preserves height. Its curvature in the map does not change that fact.</p>",
   "C": "<p>This direction gives the greatest descent per metre, the minimum of the signed derivative.</p>",
   "D": "<p>At <span class=\"fl-inline\">45^\\circ</span> the slope is <span class=\"fl-inline\">|\\nabla h|/\\sqrt2</span>. Only the component of the step along the gradient contributes.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 12,
  "why": "<p>The dot product of perpendicular vectors is zero. Consequently a step perpendicular to <span class=\"fl-inline\">\\nabla c</span> produces zero first-order change in concentration. Finite straight steps can still change concentration if the level surface is curved.</p>",
  "other": {
   "B": "<p>This requires a step parallel to the gradient in the direction of increasing concentration.</p>",
   "C": "<p>This is the slope for a step directly opposite the gradient, at <span class=\"fl-inline\">180^\\circ</span>.</p>",
   "D": "<p>Half the maximum would require <span class=\"fl-inline\">\\cos\\theta=1/2</span>, or <span class=\"fl-inline\">\\theta=60^\\circ</span>. The given direction makes <span class=\"fl-inline\">90^\\circ</span>.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 13,
  "why": "<p>Apply both expressions to a test field <span class=\"fl-inline\">g</span>. The operator <span class=\"fl-inline\">f\\nabla</span> differentiates <span class=\"fl-inline\">g</span> and then multiplies the result by <span class=\"fl-inline\">f</span>. In <span class=\"fl-inline\">\\nabla(fg)</span> the derivative also acts on <span class=\"fl-inline\">f</span>. Each Cartesian component obeys the ordinary product rule.</p><span class=\"fl-display\">\\nabla(fg)=f\\nabla g+g\\nabla f</span>",
  "other": {
   "A": "<p>This term is already present. It accounts for the change of <span class=\"fl-inline\">g</span> with <span class=\"fl-inline\">f</span> held fixed.</p>",
   "C": "<p>This dot product is a scalar. The missing contribution to a gradient must be a vector.</p>",
   "D": "<p>The product has no derivative and gives a scalar with the wrong dimensions for a spatial gradient.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 13,
  "why": "<p>In Cartesian coordinates the <span class=\"fl-inline\">x</span> contribution is <span class=\"fl-inline\">\\partial_x(\\rho v_x)=v_x\\partial_x\\rho+\\rho\\partial_x v_x</span>. Add the corresponding <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> terms. Even a uniform velocity can transport a density that differs from place to place.</p>",
  "other": {
   "A": "<p>This omits the variation of density along the flow. For <span class=\"fl-inline\">\\rho=x</span> and <span class=\"fl-inline\">\\mathbf v=\\hat{\\mathbf x}</span> the divergence of the mass flux is one even though <span class=\"fl-inline\">\\nabla\\cdot\\mathbf v=0</span>.</p>",
   "B": "<p>For a nonzero constant density, this expression vanishes even when nearby fluid elements move apart. It omits <span class=\"fl-inline\">\\rho\\nabla\\cdot\\mathbf v</span>.</p>",
   "D": "<p>Both derivatives enter the product rule with plus signs. A minus sign may arise when a term is moved across an equation, but no rearrangement is needed here.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 14,
  "why": "<p>First take the gradient of the scalar <span class=\"fl-inline\">T</span>. Multiply the resulting vector by <span class=\"fl-inline\">k</span> and then take the divergence of that whole vector. Applying the product rule gives</p><span class=\"fl-display\">\\nabla\\cdot(k\\nabla T)=k\\nabla^2T+\\nabla k\\cdot\\nabla T.</span><p>The second term vanishes for constant conductivity.</p>",
  "other": {
   "B": "<p>This would suffice for spatially constant <span class=\"fl-inline\">k</span>. A gradient in <span class=\"fl-inline\">k</span> can change the flux even when the temperature slope is constant.</p>",
   "C": "<p>With uniform temperature the heat flux vanishes even if <span class=\"fl-inline\">k</span> has nonzero curvature. This expression need not vanish then.</p>",
   "D": "<p>This leaves out the divergence of the gradient of <span class=\"fl-inline\">T</span>. For constant <span class=\"fl-inline\">k</span> and <span class=\"fl-inline\">T=x^2</span> the result should be <span class=\"fl-inline\">2k</span>.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 14,
  "why": "<p>The field <span class=\"fl-inline\">f\\mathbf A</span> is <span class=\"fl-inline\">(x,0,0)</span>, so its divergence is <span class=\"fl-inline\">\\partial_x x=1</span>. The term <span class=\"fl-inline\">f\\nabla\\cdot\\mathbf A</span> vanishes here. All the divergence comes from <span class=\"fl-inline\">\\mathbf A\\cdot\\nabla f</span>, the term that would be lost by ignoring the scalar factor.</p>",
  "other": {
   "A": "<p>The divergence of <span class=\"fl-inline\">\\mathbf A</span> alone is zero. Multiplication by <span class=\"fl-inline\">x</span> creates a varying <span class=\"fl-inline\">x</span> component.</p>",
   "C": "<p>This gives the first component of the product field before differentiating it.</p>",
   "D": "<p>This is <span class=\"fl-inline\">\\nabla f</span>. The divergence contracts the derivative with the matching field component and returns one scalar.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 15,
  "why": "<p>Pair the two faces perpendicular to each Cartesian axis. Their difference measures the corresponding component derivative. Dividing total outward flux by the box volume and shrinking the box gives</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf v=\\partial_x v_x+\\partial_y v_y+\\partial_z v_z.</span><p>A positive value signals local expansion.</p>",
  "other": {
   "A": "<p>A constant flow can have a large mean speed and zero net flux through the box. A speed average also has the wrong dimensions.</p>",
   "B": "<p>This loop measurement approaches one component of curl, which tests local circulation.</p>",
   "C": "<p>For a smooth source the leading net flux scales with volume. Dividing by area leaves a length factor that tends to zero.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 16,
  "why": "<p>Heat flux has units of watts per square meter. Its divergence measures net outward thermal power per cubic meter. The gradient of the flux magnitude would be a vector and could miss a change of direction that gives unequal inflow and outflow.</p>",
  "other": {
   "A": "<p>This describes <span class=\"fl-inline\">\\nabla|\\mathbf h|</span>. It measures how a magnitude varies in space, while divergence returns a single signed number.</p>",
   "C": "<p>The direction of heat transport belongs to <span class=\"fl-inline\">\\mathbf h</span> itself. Uniform transport in that direction can have zero divergence.</p>",
   "D": "<p>Summing absolute fluxes counts inflow and outflow alike. Divergence can be negative where more heat enters than leaves.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 16,
  "why": "<p>For a uniform velocity the same volume per second enters and leaves opposite faces. The signed flux through the whole box is zero. Dividing by any box volume still gives zero, even though the speed at each point is nonzero.</p>",
  "other": {
   "A": "<p>Set the velocity everywhere to <span class=\"fl-inline\">(1,0,0)</span> in suitable units. It has nonzero speed and all component derivatives vanish.</p>",
   "B": "<p>Two opposite faces perpendicular to a uniform stream have nonzero fluxes of equal magnitude and opposite sign.</p>",
   "D": "<p>A stream can pass straight across the box. The only requirement on the closed-surface integral is cancellation of inward and outward contributions.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 17,
  "why": "<p>Take <span class=\"fl-inline\">\\mathbf v=(-\\omega y,\\omega x,0)</span>. Both nonzero components depend on the other coordinate. Thus <span class=\"fl-inline\">\\partial_xv_x=\\partial_yv_y=0</span> and the divergence vanishes. A parcel can rotate while preserving its volume.</p>",
  "other": {
   "A": "<p>The two diagonal derivatives are both <span class=\"fl-inline\">\\omega</span>, giving divergence <span class=\"fl-inline\">2\\omega</span>. This field expands radially in the plane.</p>",
   "B": "<p>The <span class=\"fl-inline\">x</span> derivative of <span class=\"fl-inline\">v_x</span> alone contributes <span class=\"fl-inline\">\\omega</span>. The field stretches the flow along <span class=\"fl-inline\">x</span>.</p>",
   "C": "<p>The <span class=\"fl-inline\">y</span> derivative of <span class=\"fl-inline\">v_y</span> is <span class=\"fl-inline\">-\\omega</span>. This field compresses the flow along <span class=\"fl-inline\">y</span>.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 18,
  "why": "<p>On a small planar loop the circulation is approximately the normal component of curl times area. A tiny paddle wheel responds to this local rotation. For rigid rotation the angular velocity about its axle equals one half the corresponding curl component.</p>",
  "other": {
   "A": "<p>A uniform stream can carry a wheel along without making opposite blades rotate around its center.</p>",
   "B": "<p>Net outward flux per volume measures divergence. A uniform radial expansion can have positive divergence and no local spin.</p>",
   "C": "<p>Variation of speed along the axle leaves out how transverse velocity changes around the rim.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 18,
  "why": "<p>Choose a unit normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span> and traverse the boundary by the right-hand rule. In the limit of a shrinking planar loop,</p><span class=\"fl-display\">\\frac{\\oint\\mathbf v\\cdot d\\boldsymbol\\ell}{\\text{area}}\\to(\\nabla\\times\\mathbf v)\\cdot\\hat{\\mathbf n}.</span><p>Using three independent normals reveals three components. A scalar source strength would instead describe divergence.</p>",
  "other": {
   "A": "<p>Divergence comes from flux through a closed surface divided by the enclosed volume. This experiment samples a closed curve.</p>",
   "B": "<p>Adding a uniform velocity changes the speed at the center without changing the circulation around the loop.</p>",
   "C": "<p>Tilt the loop until its normal is perpendicular to the curl. The measured circulation per area then tends to zero even with nonzero curl.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 19,
  "why": "<p>Curl the fingers of your right hand counterclockwise as seen from <span class=\"fl-inline\">+z</span>. Your thumb points toward <span class=\"fl-inline\">+z</span>. With that normal, positive limiting circulation per area gives a positive <span class=\"fl-inline\">z</span> component of curl. The other components need separate measurements.</p>",
  "other": {
   "A": "<p>To select the <span class=\"fl-inline\">x</span> component, the loop would need a normal along <span class=\"fl-inline\">x</span>, as for a loop in the <span class=\"fl-inline\">yz</span> plane.</p>",
   "B": "<p>A negative <span class=\"fl-inline\">z</span> component would give negative circulation for the specified counterclockwise sense.</p>",
   "D": "<p>The normal of an <span class=\"fl-inline\">xy</span> loop has no <span class=\"fl-inline\">y</span> component. Either sign of the <span class=\"fl-inline\">y</span> component of curl is compatible with this measurement.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 20,
  "why": "<p>Moving the observer to the opposite side changes what the same path looks like. Both the directed line elements and the original normal remain fixed, so the integral is unchanged. Reversing the actual traversal would negate it.</p>",
  "other": {
   "A": "<p>Looking from the other side reverses the apparent winding sense, but it changes no integration step.</p>",
   "B": "<p>The winding looks clockwise. The line integral would change sign only if the direction of traversal were also reversed.</p>",
   "C": "<p>The integral stays fixed, but the second observer sees the arrows wind in the opposite sense.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 20,
  "why": "<p>Choose the rotation axis along <span class=\"fl-inline\">z</span>. The velocity components are <span class=\"fl-inline\">v_x=-\\Omega y</span> and <span class=\"fl-inline\">v_y=\\Omega x</span>. Matching partial derivatives give zero divergence. The cross derivatives give <span class=\"fl-inline\">\\partial_xv_y-\\partial_yv_x=\\Omega-(-\\Omega)=2\\Omega</span>, with curl along the rotation axis.</p>",
  "other": {
   "A": "<p>The local angular velocity is half the curl. Both transverse derivatives contribute to the curl of a rigid rotation.</p>",
   "B": "<p>Rigid rotation preserves volume, so its divergence vanishes. Its velocity circulates around the axis, giving a nonzero curl for nonzero rotation.</p>",
   "D": "<p>Zero divergence describes volume preservation. A circle of radius <span class=\"fl-inline\">r</span> normal to a nonzero rotation has circulation <span class=\"fl-inline\">2\\pi r^2|\\boldsymbol\\Omega|</span> in the positive sense.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 21,
  "why": "<p>On a circle of radius <span class=\"fl-inline\">r</span> centered on the rotation axis the motion is tangential, so the outward flow vanishes. The circulation is <span class=\"fl-inline\">(\\Omega r)(2\\pi r)</span>. Dividing by <span class=\"fl-inline\">\\pi r^2</span> gives <span class=\"fl-inline\">2\\Omega</span>, while a wheel carried by the rotation spins at <span class=\"fl-inline\">\\Omega</span>.</p>",
  "other": {
   "B": "<p>Rigid rotation keeps all distances between material points fixed, ruling out any expansion. The wheel also turns with its surroundings.</p>",
   "C": "<p>A shrinking patch would indicate negative planar divergence. A rigid rotation has unit area scale factor.</p>",
   "D": "<p>Preserving area allows an entire patch to rotate. A marked spoke turns even while the patch keeps its size.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 22,
  "why": "<p>The gradient points toward rising temperature. In an isotropic solid with positive thermal conductivity <span class=\"fl-inline\">k</span>, heat flows in the opposite direction. The minus sign implements that direction while <span class=\"fl-inline\">k</span> converts temperature slope to power per unit area.</p>",
  "other": {
   "A": "<p>This would drive heat toward higher temperature because <span class=\"fl-inline\">\\nabla T</span> points uphill in temperature.</p>",
   "C": "<p>For a given gradient a better conductor gives a larger heat flux. Division by <span class=\"fl-inline\">k</span> predicts the opposite dependence and has incorrect units.</p>",
   "D": "<p>This introduces an extra temperature factor and points toward higher temperature for positive absolute <span class=\"fl-inline\">T</span>.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 22,
  "why": "<p>With <span class=\"fl-inline\">T</span> increasing linearly along the rod, the slope is constant and positive. Fourier's law gives <span class=\"fl-inline\">h_x=-k\\,dT/dx&lt;0</span> for <span class=\"fl-inline\">k&gt;0</span>. Every cross section transmits heat toward decreasing <span class=\"fl-inline\">x</span> at the same rate for a uniform rod.</p>",
  "other": {
   "A": "<p>Temperature itself changes with <span class=\"fl-inline\">x</span>, but its gradient stays constant. The conducting flux depends on that gradient and points left.</p>",
   "B": "<p>A constant slope makes the flux uniform. The slope must vanish for zero flux in this conducting rod.</p>",
   "D": "<p>The magnitude is uniform here. The minus sign in <span class=\"fl-inline\">h_x=-k\\,dT/dx</span> makes the direction opposite to the temperature increase.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 23,
  "why": "<p>During a short interval, energy increases by the heat generated inside and decreases by the net energy that leaves. Divide by volume and time to obtain the local rate. Both terms have units of watts per cubic meter.</p><span class=\"fl-display\">\\partial_t u=s-\\nabla\\cdot\\mathbf h</span>",
  "other": {
   "A": "<p>This adds net outward flow to stored energy. A region losing energy through its surface should lose stored energy when <span class=\"fl-inline\">s=0</span>.</p>",
   "B": "<p>Both signs are reversed. With no transport it would make a positive source cool the material.</p>",
   "C": "<p>The outflow sign is correct, but a positive generation rate supplies energy inside the volume.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 23,
  "why": "<p>Positive divergence means more energy leaves the volume than enters. In the absence of generation the thermal energy density must drop. Dividing that rate by the positive heat capacity per unit volume gives a negative temperature rate.</p>",
  "other": {
   "A": "<p>Positive divergence measures a net loss across the boundary, so a positive heat capacity gives a temperature decrease.</p>",
   "B": "<p>A steady temperature would require equal incoming and outgoing heat rates in the absence of sources.</p>",
   "C": "<p>The energy imbalance and heat capacity fix the sign of the change. The same initial temperature can occur in a cell gaining heat.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 24,
  "why": "<p>With constant diffusivity and no sources the equation is <span class=\"fl-inline\">\\partial_t T=D\\nabla^2T</span>. A negative curvature sum gives cooling, while a positive sum gives warming. If no heat crosses the outer boundary, the total thermal energy is conserved as the temperature profile smooths.</p>",
  "other": {
   "A": "<p>Negative curvature gives <span class=\"fl-inline\">\\partial_tT=D\\partial_x^2T&lt;0</span> at the peak. An insulated rod with no sources also cannot gain energy.</p>",
   "B": "<p>Zero slope makes the instantaneous flux vanish at the peak itself. The flux on either side can still carry heat away.</p>",
   "D": "<p>Insulation rules out heat transfer through the ends. The heat removed from the peak warms cooler parts of the rod.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 25,
  "why": "<p>A concentration step produces diffusion from higher concentration toward lower concentration even when the bulk fluid is stationary. The characteristic smoothing length is proportional to <span class=\"fl-inline\">\\sqrt{Dt}</span>. Smoothing over twice the distance takes about four times as long.</p>",
  "other": {
   "A": "<p>A jump drives diffusion as soon as the two regions are in contact, creating a transition of nonzero width at any <span class=\"fl-inline\">t&gt;0</span>.</p>",
   "B": "<p>A decreasing width would sharpen the boundary. Positive diffusivity smooths it by spreading material across the initial step.</p>",
   "C": "<p>A width proportional to time would correspond to a fixed propagation speed. The product <span class=\"fl-inline\">Dt</span> has units of length squared.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 26,
  "why": "<p>The <span class=\"fl-inline\">x</span> curvature is <span class=\"fl-inline\">2</span>, the <span class=\"fl-inline\">y</span> curvature is <span class=\"fl-inline\">-2</span>, and the <span class=\"fl-inline\">z</span> curvature is zero. The Laplacian sums these values and vanishes. Meanwhile <span class=\"fl-inline\">\\nabla T=(2x,-2y,0)</span> can be nonzero away from the axis.</p>",
  "other": {
   "A": "<p>This would result from <span class=\"fl-inline\">x^2+y^2</span>. Here the <span class=\"fl-inline\">y</span> curvature has the opposite sign to the <span class=\"fl-inline\">x</span> curvature.</p>",
   "C": "<p>This adds the two first derivatives. The Laplacian requires a second derivative along each coordinate.</p>",
   "D": "<p>This is <span class=\"fl-inline\">|\\nabla T|^2</span> for the given field. It squares the slopes instead of differentiating them again.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 26,
  "why": "<p>For <span class=\"fl-inline\">\\psi=x</span> the gradient is <span class=\"fl-inline\">(1,0,0)</span> with squared magnitude one. Every second derivative is zero, so <span class=\"fl-inline\">\\nabla^2\\psi=0</span>. This harmonic function has a slope even though its curvature sum vanishes.</p>",
  "other": {
   "A": "<p>The squared slope is one, but a constant slope has zero derivative. The Laplacian cannot be one here.</p>",
   "C": "<p>These are the two results in reverse order. The first derivative is nonzero and the second derivative vanishes.</p>",
   "D": "<p>Harmonicity gives a zero Laplacian. It still allows a nonzero uniform gradient such as <span class=\"fl-inline\">\\hat{\\mathbf x}</span>.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 27,
  "why": "<p>The <span class=\"fl-inline\">z</span> component of the curl of a gradient is</p><span class=\"fl-display\">\\partial_x\\partial_y\\phi-\\partial_y\\partial_x\\phi.</span><p>The two mixed derivatives agree by smoothness. The other two components cancel by the same argument, regardless of the value of the Laplacian.</p>",
  "other": {
   "A": "<p>The divergence equals <span class=\"fl-inline\">\\nabla^2\\phi</span>. For <span class=\"fl-inline\">\\phi=x^2</span> it is <span class=\"fl-inline\">2</span>, even though the curl vanishes.</p>",
   "B": "<p>For <span class=\"fl-inline\">\\phi=x^2</span> the gradient is <span class=\"fl-inline\">2x\\hat{\\mathbf x}</span>, whose magnitude varies with position.</p>",
   "D": "<p>At any point where <span class=\"fl-inline\">\\mathbf F\\ne0</span>, its dot product with <span class=\"fl-inline\">\\nabla\\phi</span> is <span class=\"fl-inline\">|\\mathbf F|^2&gt;0</span>.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 28,
  "why": "<p>Curl tests tiny loops in the domain. A loop winding around an excluded axis may have no spanning surface entirely in that domain. Nonzero circulation around such a loop rules out a single-valued potential even though the curl is zero everywhere accessible.</p>",
  "other": {
   "A": "<p>Nonzero magnitude does not determine the circulation. A uniform nonzero field is a gradient even on a punctured plane.</p>",
   "B": "<p>Matching component units is necessary for a vector field but tells us nothing about the integral around a closed path.</p>",
   "C": "<p>Divergence measures net outflow near the point. It cannot detect a nonzero circulation around an excluded axis.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 28,
  "why": "<p>In <span class=\"fl-inline\">\\nabla\\cdot(\\nabla\\times\\mathbf A)</span> each mixed second derivative occurs twice with opposite signs. For example, <span class=\"fl-inline\">\\partial_x\\partial_y A_z</span> cancels <span class=\"fl-inline\">-\\partial_y\\partial_x A_z</span>. Smoothness allows the derivative order to be interchanged.</p>",
  "other": {
   "A": "<p>Take <span class=\"fl-inline\">\\mathbf A=(0,x^2,0)</span>. Then <span class=\"fl-inline\">\\mathbf B=(0,0,2x)</span>, which varies with position.</p>",
   "C": "<p>For <span class=\"fl-inline\">\\mathbf A=(0,x^2,0)</span> the curl of <span class=\"fl-inline\">\\mathbf B</span> is <span class=\"fl-inline\">(0,-2,0)</span>. The vanishing identity concerns its divergence.</p>",
   "D": "<p>A uniform nonzero field such as <span class=\"fl-inline\">\\nabla\\times(0,x,0)=\\hat{\\mathbf z}</span> already satisfies zero divergence.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 29,
  "why": "<p>The vector potential <span class=\"fl-inline\">\\mathbf A=(0,x,0)</span> has <span class=\"fl-inline\">\\partial_x A_y=1</span>, so <span class=\"fl-inline\">\\nabla\\times\\mathbf A=(0,0,1)</span>. This field has magnitude one but zero divergence. A source-free magnetic field need not vanish.</p>",
  "other": {
   "A": "<p>The derivative <span class=\"fl-inline\">\\partial_x A_x=1</span> enters the divergence. The cross derivatives that enter the curl vanish.</p>",
   "B": "<p>Here <span class=\"fl-inline\">A_y</span> changes only along <span class=\"fl-inline\">y</span>. The vector is the gradient of <span class=\"fl-inline\">y^2/2</span> and its curl vanishes.</p>",
   "D": "<p>A constant vector potential has no spatial derivatives, so every component of its curl is zero.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 30,
  "why": "<p>Expand just the <span class=\"fl-inline\">x</span> component. It contains <span class=\"fl-inline\">\\partial_x\\partial_y A_y+\\partial_x\\partial_z A_z</span> and the negative <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> curvatures of <span class=\"fl-inline\">A_x</span>. Add and subtract <span class=\"fl-inline\">\\partial_x^2 A_x</span> to form <span class=\"fl-inline\">\\partial_x(\\nabla\\cdot\\mathbf A)-\\nabla^2 A_x</span>. Cycling the coordinates gives the vector identity.</p>",
  "other": {
   "A": "<p>The order of subtraction is reversed. For <span class=\"fl-inline\">\\mathbf A=(0,x^2,0)</span> this form gives <span class=\"fl-inline\">(0,2,0)</span> instead of <span class=\"fl-inline\">(0,-2,0)</span>.</p>",
   "B": "<p>For <span class=\"fl-inline\">\\mathbf A=(x^2,0,0)</span> the field is a gradient and has zero curl. The proposed sum would give <span class=\"fl-inline\">(4,0,0)</span>.</p>",
   "C": "<p>This drops the componentwise Laplacian. A divergence-free field can still have nonzero second derivatives.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 30,
  "why": "<p>When <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=0</span> the curl of the curl is <span class=\"fl-inline\">-\\nabla^2\\mathbf A</span>. This field varies only along <span class=\"fl-inline\">x</span>, and <span class=\"fl-inline\">\\partial_x^2(x^2)=2</span>. Thus the result is a nonzero vector pointing along negative <span class=\"fl-inline\">y</span>.</p>",
  "other": {
   "B": "<p>Zero divergence removes the gradient of the divergence. The surviving Laplacian term contains <span class=\"fl-inline\">\\partial_x^2 A_y=2</span>.</p>",
   "C": "<p>This gives the Laplacian with a positive sign. The curl of the curl contains its negative.</p>",
   "D": "<p>This is only the first curl. Taking the curl again differentiates <span class=\"fl-inline\">2x</span> with respect to <span class=\"fl-inline\">x</span> and puts the result in the negative <span class=\"fl-inline\">y</span> direction.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 31,
  "why": "<p>Expand the divergence using the product rule. The velocity is constant, so the spreading term <span class=\"fl-inline\">\\rho\\nabla\\cdot\\mathbf v</span> is zero. The transport term <span class=\"fl-inline\">\\mathbf v\\cdot\\nabla\\rho</span> is <span class=\"fl-inline\">u a</span>. Equal volumes pass the two faces but can carry different masses.</p>",
  "other": {
   "A": "<p>Uniform velocity gives zero velocity divergence, but the transported density varies along the direction of motion.</p>",
   "C": "<p>This constant part of the mass flux disappears when differentiated with respect to <span class=\"fl-inline\">x</span>.</p>",
   "D": "<p>This is the mass flux along <span class=\"fl-inline\">x</span> before taking its derivative. Its units are mass per area per time.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 31,
  "why": "<p>The derivative acts on both factors in <span class=\"fl-inline\">k\\,dT/dx</span>. Here <span class=\"fl-inline\">k'=1</span>, <span class=\"fl-inline\">T'=2x</span> and <span class=\"fl-inline\">T''=2</span>. Therefore</p><span class=\"fl-display\">(kT')'=k'T'+kT''=2x+2(1+x).</span><p>Differentiating only the conductivity would leave out the curvature term.</p>",
  "other": {
   "B": "<p>This is <span class=\"fl-inline\">k'T'</span>. It misses <span class=\"fl-inline\">kT''=2(1+x)</span> from differentiating the temperature gradient itself.</p>",
   "C": "<p>This gives <span class=\"fl-inline\">kT''</span> alone. The changing conductivity contributes another <span class=\"fl-inline\">k'T'=2x</span>.</p>",
   "D": "<p>This is <span class=\"fl-inline\">kT'=(1+x)2x</span> before the outer derivative is taken.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 32,
  "why": "<p>Components are projections on basis vectors. Rotating the basis changes those projections but preserves the vector length. If both the gradient and the chosen direction are expressed in the new basis, their dot product and the measured directional slope stay fixed.</p>",
  "other": {
   "A": "<p>Each component is a projection onto a chosen axis. Turning an axis can change this projection while the physical vector remains fixed.</p>",
   "C": "<p>Orthogonal transformations preserve the sum of the squares of the components even when each individual component changes.</p>",
   "D": "<p>Turning a coordinate grid leaves the physical hot and cold regions in place. The steepest uphill direction in the material is unchanged.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 33,
  "why": "<p>The new component is a directional derivative, so project <span class=\"fl-inline\">(3,4)</span> onto <span class=\"fl-inline\">(1,1)/\\sqrt2</span>. The projection is <span class=\"fl-inline\">(3+4)/\\sqrt2</span>. The gradient magnitude remains <span class=\"fl-inline\">5</span> and is slightly greater than this projection, as it must be.</p>",
  "other": {
   "B": "<p>This is the projection on the old <span class=\"fl-inline\">x</span> axis. The new axis also has a nonzero component along <span class=\"fl-inline\">y</span>.</p>",
   "C": "<p>Adding <span class=\"fl-inline\">3+4</span> uses <span class=\"fl-inline\">(1,1)</span> without dividing by its length. It even gives a component larger than the gradient magnitude <span class=\"fl-inline\">5</span>.</p>",
   "D": "<p>The difference <span class=\"fl-inline\">4-3</span> projects onto <span class=\"fl-inline\">(-1,1)/\\sqrt2</span> after normalization. That axis is perpendicular to the one given.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 33,
  "why": "<p>The outward flux across a sphere is <span class=\"fl-inline\">4\\pi r^2 A_r</span>. Subtract the flux on the inner sphere of a thin shell and divide by its volume <span class=\"fl-inline\">4\\pi r^2\\,dr</span>. The area variation remains inside the derivative.</p>",
  "other": {
   "A": "<p>With constant <span class=\"fl-inline\">A_r</span> this predicts zero divergence even though the total outward flux grows as <span class=\"fl-inline\">r^2</span>.</p>",
   "B": "<p>This accounts for the circumference of a cylinder per unit length. A sphere has an additional power of radius in its area.</p>",
   "D": "<p>Expanding this gives <span class=\"fl-inline\">A_r'-2A_r/r</span>. The area of an outer sphere is larger, so its contribution gives a plus sign.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 34,
  "why": "<p>For constant radial component <span class=\"fl-inline\">u</span> the flux through the curved side of a cylinder grows as <span class=\"fl-inline\">2\\pi r L u</span>, and through a sphere as <span class=\"fl-inline\">4\\pi r^2u</span>. Differentiating and dividing by the corresponding area gives <span class=\"fl-inline\">u/r</span> and <span class=\"fl-inline\">2u/r</span>. The radial unit vectors vary from point to point.</p>",
  "other": {
   "B": "<p>A constant radial component still points in different directions at different points. The cross section of a bundle of outward paths grows.</p>",
   "C": "<p>The factors are exchanged. A cylindrical side grows as <span class=\"fl-inline\">r</span> at fixed height, while a sphere grows as <span class=\"fl-inline\">r^2</span>.</p>",
   "D": "<p>This uses the cylindrical area factor in both cases. Differentiating the spherical factor <span class=\"fl-inline\">r^2</span> yields <span class=\"fl-inline\">2r</span>, giving a second contribution.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 35,
  "why": "<p>For <span class=\"fl-inline\">r&gt;0</span>, <span class=\"fl-inline\">r^2 A_r=1</span>, so the ordinary divergence is zero. But on a centered sphere the normal component <span class=\"fl-inline\">1/r^2</span> multiplies area <span class=\"fl-inline\">4\\pi r^2</span>, giving <span class=\"fl-inline\">4\\pi</span>. The origin is excluded from the derivative calculation. A spherical shell with no origin has canceling inner and outer fluxes.</p>",
  "other": {
   "A": "<p>The origin is missing from the domain. One cannot integrate the ordinary zero divergence through that point and discard the inner boundary.</p>",
   "C": "<p>The field falls as <span class=\"fl-inline\">1/R^2</span> but the area element brings a compensating <span class=\"fl-inline\">R^2</span>.</p>",
   "D": "<p>This is the area for a unit normal field. Here the normal component is <span class=\"fl-inline\">1/R^2</span>.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 35,
  "why": "<p>The divergence theorem requires regularity throughout the enclosed region in its usual form. A singular point can contribute flux and a line defect can affect circulation. Excise the defect and include the new inner boundary when applying an integral theorem.</p>",
  "other": {
   "B": "<p>The field can be smooth on the entire sphere and singular inside it. A field <span class=\"fl-inline\">\\hat{\\mathbf r}/r^2</span> illustrates that possibility.</p>",
   "C": "<p>Centering simplifies integration but places the excluded point inside the volume. Its effect still has to be counted.</p>",
   "D": "<p>Tangential circulation measures a different quantity. A radial field gives zero equatorial circulation even when the sphere carries net flux.</p>"
  }
 },
 "FRQ-01": {
  "page": 36,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\gamma&gt;0</span>, a positive amplitude has a negative slope and a negative amplitude has a positive slope. In either case the amplitude moves toward zero. At zero it stays there.</p><p><b>(b)</b> For nonzero initial amplitude, divide by <span class=\"fl-inline\">A</span> and integrate from the initial time.</p><span class=\"fl-display\">\\ln\\left|\\frac{A(t)}{A_0}\\right|=-\\gamma t,</span><span class=\"fl-display\">A(t)=A_0 e^{-\\gamma t}.</span><p>The solution keeps its initial sign and also gives the zero solution if <span class=\"fl-inline\">A_0=0</span>.</p><p><b>(c)</b> The exponent must be dimensionless, so <span class=\"fl-inline\">\\gamma</span> has units of inverse time. In one time constant <span class=\"fl-inline\">\\tau=1/\\gamma</span>, the amplitude magnitude falls by the factor <span class=\"fl-inline\">1/e</span>.</p><p><b>(d)</b> One decay rate describes only the time dependence of a mode. To reconstruct a field, specify the quantity being measured, the spatial shape that obeys the boundary conditions and the initial weights and evolution of every other excited mode.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Test positive amplitude, test negative amplitude and identify the stable equilibrium.</li><li><b>(b)</b> Separate variables, integrate and impose the initial condition.</li><li><b>(c)</b> Check the exponent, identify the time constant and interpret the decay factor.</li><li><b>(d)</b> Name the spatial mode, state the role of the boundary and account for the remaining modes.</li></ul><p><b>Alternative approach.</b> A phase-line argument is acceptable for part (a).</p><p><b>Common errors.</b> Confusing one mode with the whole field, missing the negative exponent or assigning time units to <span class=\"fl-inline\">\\gamma</span>.</p>"
 },
 "FRQ-02": {
  "page": 37,
  "why": "<p><b>(a)</b> The slopes along <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> are constant. Draw equal arrows at several points, each four units right and three down.</p><span class=\"fl-display\">\\nabla T=(4,-3)\\,\\mathrm{K/m},\\quad |\\nabla T|=5\\,\\mathrm{K/m}.</span><p><b>(b)</b> At fixed <span class=\"fl-inline\">T=T_c</span>, the level curves obey <span class=\"fl-inline\">4x-3y=T_c-300</span> in the stated units. Each has slope <span class=\"fl-inline\">4/3</span>. Its tangent <span class=\"fl-inline\">(3,4)</span> has zero dot product with <span class=\"fl-inline\">(4,-3)</span>.</p><p><b>(c)</b> Fourier's law reverses the gradient and multiplies by the conductivity. The flow points left and up, from hotter to cooler material.</p><span class=\"fl-display\">\\mathbf h=-\\kappa\\nabla T=(-8,6)\\,\\mathrm{W/m^2}.</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-2-02-02.svg\" width=\"720\" height=\"507\" alt=\"Three parallel contours at 290 K, 300 K and 310 K slope up to the right. Identical temperature gradients point four steps right and three down. Heat flows in the opposite direction, up and to the left.\"></button><figcaption>Each isotherm has tangent <span class=\"fl-inline\">(3,4)</span>. Its dot product with <span class=\"fl-inline\">\\nabla T=(4,-3)</span> is zero. Arrows show directions on separate scales. Heat flows toward smaller temperature, with <span class=\"fl-inline\">h_x=-8\\,\\mathrm{W/m^2}</span>.</figcaption></figure><p><b>(d)</b> Project onto the normal to get <span class=\"fl-inline\">\\mathbf h\\cdot\\hat{\\mathbf x}=-8\\,\\mathrm{W/m^2}</span>. The negative sign indicates crossing toward negative <span class=\"fl-inline\">x</span>. The upward component runs tangent to the patch.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Differentiate both coordinates, give the units and sketch the gradient.</li><li><b>(b)</b> Fix a temperature, obtain straight lines and check perpendicularity.</li><li><b>(c)</b> Use Fourier's law, evaluate the components and give the units.</li><li><b>(d)</b> Choose the normal, project and interpret the sign.</li></ul><p><b>Alternative approach.</b> A contour sketch with any correct scale is acceptable.</p><p><b>Common errors.</b> Forgetting conductivity units, omitting the Fourier minus sign, or drawing contours parallel to the gradient.</p>"
 },
 "FRQ-03": {
  "page": 39,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\hat{\\mathbf n}=(2,1,2)/3</span>, the sum of the squared components is <span class=\"fl-inline\">(4+1+4)/9=1</span>. The vector already has unit length.</p><p><b>(b)</b> Only the component perpendicular to the patch counts. In watts per square meter it is</p><span class=\"fl-display\">\\mathbf h\\cdot\\hat{\\mathbf n}=\\frac{240-50+80}{3}=90.</span><p>Multiplying this by <span class=\"fl-inline\">0.030\\,\\mathrm{m^2}</span> gives <span class=\"fl-inline\">P=+2.70\\,\\mathrm W</span> in the chosen sense.</p><p><b>(c)</b> Reversing the normal changes the sign of every projection and gives <span class=\"fl-inline\">-2.70\\,\\mathrm W</span>. The physical flow and its magnitude are unchanged.</p><p><b>(d)</b> Since <span class=\"fl-inline\">|\\cos\\theta|\\le1</span>, the greatest magnitude occurs when the flow is perpendicular to the patch. Parallel and antiparallel normals both work.</p><span class=\"fl-display\">|P|_{\\max}=0.030\\sqrt{120^2+50^2+40^2}\\,\\mathrm W</span><p>This gives about <span class=\"fl-inline\">4.08\\,\\mathrm W</span>, larger than the power for the specified orientation.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Square the components, add them and check unit length.</li><li><b>(b)</b> Form the signed projection, multiply by area and give power in watts.</li><li><b>(c)</b> Reverse the normal, find the new sign and retain the magnitude.</li><li><b>(d)</b> Bound the projection, identify the orientation and evaluate maximum power.</li></ul><p><b>Alternative approach.</b> Angles may be used instead of components.</p><p><b>Common errors.</b> Multiplying full magnitude by area for the given orientation, not normalizing, or changing the field when the normal reverses.</p>"
 },
 "FRQ-04": {
  "page": 40,
  "why": "<p><b>(a)</b> Hold the other two coordinates fixed in each derivative. Only <span class=\"fl-inline\">x^2 y</span> contributes to the <span class=\"fl-inline\">x</span> slope, both terms to the <span class=\"fl-inline\">y</span> slope and only <span class=\"fl-inline\">yz^2</span> to the <span class=\"fl-inline\">z</span> slope.</p><span class=\"fl-display\">\\nabla\\psi=(2xy,x^2+z^2,2yz).</span><p><b>(b)</b> At <span class=\"fl-inline\">(1,2,-1)</span> this is <span class=\"fl-inline\">(4,2,-4)</span>. The <span class=\"fl-inline\">z</span> component carries the sign of <span class=\"fl-inline\">z</span> because differentiating <span class=\"fl-inline\">z^2</span> gives <span class=\"fl-inline\">2z</span>.</p><p><b>(c)</b> Divide the direction vector by its length 3. The projection is</p><span class=\"fl-display\">(4,2,-4)\\cdot\\frac{(2,-1,2)}3=\\frac{8-2-8}3=-\\frac23.</span><p><b>(d)</b> The most negative projection occurs opposite the gradient. Its length is <span class=\"fl-inline\">\\sqrt{16+4+16}=6</span>, so the required unit direction is <span class=\"fl-inline\">(-2,-1,2)/3</span>. The slope in this direction is <span class=\"fl-inline\">-6</span>.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Find the first partial derivative, include both terms in the second and compute the third.</li><li><b>(b)</b> Evaluate the first component, evaluate the second and keep the sign of the third.</li><li><b>(c)</b> Normalize the direction, project and give the signed slope.</li><li><b>(d)</b> Reverse the gradient, compute its norm and give the unit vector.</li></ul><p><b>Alternative approach.</b> A correctly normalized equivalent vector is acceptable.</p><p><b>Common errors.</b> Using the raw direction without normalization, adding gradient components, or choosing positive gradient for descent.</p>"
 },
 "FRQ-05": {
  "page": 41,
  "why": "<p><b>(a)</b> The component along the new <span class=\"fl-inline\">x'</span> axis is the directional derivative along that unit vector.</p><span class=\"fl-display\">\\nabla T\\cdot\\hat{\\mathbf x}'=\\frac{3+4}{\\sqrt2}=\\frac7{\\sqrt2}.</span><p><b>(b)</b> The second new basis vector points partly toward negative <span class=\"fl-inline\">x</span>, so its projection is <span class=\"fl-inline\">(-3+4)/\\sqrt2=1/\\sqrt2</span>.</p><p><b>(c)</b> In the new coordinates the squared magnitude is <span class=\"fl-inline\">49/2+1/2=25</span>. The old components give <span class=\"fl-inline\">3^2+4^2=25</span>. Both observers find a maximum temperature slope of <span class=\"fl-inline\">5</span>.</p><p><b>(d)</b> A thermometer at the same physical point gives the same value. Rotating the axes changes the pair of numbers that names that point and hence the coordinate formula for <span class=\"fl-inline\">T</span>. The projections of its gradient change along with the basis.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Use the new axis, project both components and give the first slope.</li><li><b>(b)</b> Use the second axis, keep the negative projection and give the second slope.</li><li><b>(c)</b> Compute the old norm, compute the new norm and compare.</li><li><b>(d)</b> Identify the same point, distinguish coordinates from readings and explain the changed formula.</li></ul><p><b>Alternative approach.</b> A rotation-matrix calculation is acceptable.</p><p><b>Common errors.</b> Rotating the field but not the basis consistently, leaving components unchanged, or treating scalar invariance as formula invariance.</p>"
 },
 "FRQ-06": {
  "page": 42,
  "why": "<p><b>(a)</b> Holding the other coordinates fixed gives <span class=\"fl-inline\">\\nabla f=(z,0,x)</span>. Each component of <span class=\"fl-inline\">\\mathbf A</span> has unit slope along its own axis, so <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=1+1+1=3</span>.</p><p><b>(b)</b> In each term <span class=\"fl-inline\">\\partial_i(fA_i)</span> the derivative can act on either factor. Adding the three product rules gives</p><span class=\"fl-display\">\\begin{aligned}\\nabla\\cdot(f\\mathbf A)&amp;=\\mathbf A\\cdot\\nabla f+f\\nabla\\cdot\\mathbf A\\\\&amp;=xz+zx+3xz=5xz.\\end{aligned}</span><p><b>(c)</b> As an independent check, <span class=\"fl-inline\">f\\mathbf A=(x^2z,xyz,xz^2)</span>. The matching derivatives are <span class=\"fl-inline\">2xz</span>, <span class=\"fl-inline\">xz</span> and <span class=\"fl-inline\">2xz</span>, again totaling <span class=\"fl-inline\">5xz</span>.</p><p><b>(d)</b> The extra term vanishes wherever <span class=\"fl-inline\">\\mathbf A\\cdot\\nabla f=0</span>. For this pair that means <span class=\"fl-inline\">xz=0</span>. More generally the field may run along a level surface of a varying <span class=\"fl-inline\">f</span>.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Find both nonzero slopes, include the zero component and compute the divergence.</li><li><b>(b)</b> Apply the product rule, evaluate the dot product and combine terms.</li><li><b>(c)</b> Expand the vector, differentiate matching components and check the sum.</li><li><b>(d)</b> Identify the omitted term, state its zero condition and apply it to this field.</li></ul><p><b>Alternative approach.</b> Start from the component expansion and group the terms by which factor was differentiated.</p><p><b>Common errors.</b> Treating <span class=\"fl-inline\">f</span> as constant loses <span class=\"fl-inline\">2xz</span>. A constant scalar is sufficient for the shortcut but unnecessary.</p>"
 },
 "FRQ-07": {
  "page": 43,
  "why": "<p><b>(a)</b> Take the derivative normal to each pair of coordinate faces. For example, <span class=\"fl-inline\">\\partial_x(ax)=a</span>. Together these give <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=a+b+c</span>.</p><p><b>(b)</b> A positive sum gives net outflow, a negative sum gives net inflow and zero means that the flows balance. An individual face can still carry flux.</p><p><b>(c)</b> The difference of the two <span class=\"fl-inline\">x</span> components is <span class=\"fl-inline\">a\\,\\Delta x</span>. Multiply by the face area <span class=\"fl-inline\">\\Delta y\\,\\Delta z</span> to get <span class=\"fl-inline\">aV</span>. Adding the other pairs gives</p><span class=\"fl-display\">\\Phi_{\\rm out}=(a+b+c)V.</span><p>The field is linear, so the first-order result is exact even for a finite box.</p><p><b>(d)</b> Take <span class=\"fl-inline\">(a,b,c)=(1,1,-2)</span>. Two nearby particles following this field separate along <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> and approach along <span class=\"fl-inline\">z</span>. The three rates sum to zero, so a small material box changes shape while preserving its volume.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Differentiate each component along its own axis for one point each.</li><li><b>(b)</b> Interpret each of the three signs.</li><li><b>(c)</b> Orient opposite faces, obtain one pair’s contribution and sum over all pairs.</li><li><b>(d)</b> Choose nonzero coefficients, verify their sum and describe the deformation.</li></ul><p><b>Alternative approach.</b> Integrate the constant divergence over the box. Any nonzero triple summing to zero works for the last part.</p><p><b>Common errors.</b> Adding the field components instead of their derivatives gives a position-dependent result. Balanced flux still allows stretching.</p>"
 },
 "FRQ-08": {
  "page": 44,
  "why": "<p><b>(a)</b> The only nonzero component, <span class=\"fl-inline\">v_x=\\gamma y</span>, is independent of <span class=\"fl-inline\">x</span>. Thus <span class=\"fl-inline\">\\partial_xv_x+\\partial_yv_y+\\partial_zv_z=0</span>.</p><p><b>(b)</b> Only one transverse derivative survives. With a right-handed coordinate system,</p><span class=\"fl-display\">(\\nabla\\times\\mathbf v)_z=\\partial_xv_y-\\partial_yv_x=-\\gamma.</span><p>The curl is <span class=\"fl-inline\">-\\gamma\\hat{\\mathbf z}</span> and has units of inverse time.</p><p><b>(c)</b> For <span class=\"fl-inline\">\\gamma&gt;0</span> the top of the wheel moves to the right relative to the bottom. Seen from <span class=\"fl-inline\">+z</span> this gives clockwise rotation. For <span class=\"fl-inline\">\\gamma&lt;0</span> it is counterclockwise. For <span class=\"fl-inline\">\\gamma=0</span> the wheel stays still.</p><p><b>(d)</b> Rigid rotation has curl <span class=\"fl-inline\">2\\boldsymbol\\Omega</span>, so the matching angular velocity is <span class=\"fl-inline\">-\\tfrac12\\gamma\\hat{\\mathbf z}</span>. Its velocity field is <span class=\"fl-inline\">(\\gamma y/2,-\\gamma x/2,0)</span>. A small square of fluid turns without changing shape in rigid rotation. In shear its top slides past its bottom, deforming it into a parallelogram.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Identify the varying component, take its longitudinal derivative and find the divergence.</li><li><b>(b)</b> Select the transverse derivatives, subtract in the right order and give the curl vector.</li><li><b>(c)</b> Compare the velocities at the rim, give the sense for positive shear and explain the sign dependence.</li><li><b>(d)</b> Use the factor of two, obtain the signed angular velocity and distinguish the change of shape.</li></ul><p><b>Alternative approach.</b> Traverse a small rectangle counterclockwise. The bottom and top segments give a net circulation of <span class=\"fl-inline\">-\\gamma</span> times the area.</p><p><b>Common errors.</b> The sign depends on the viewing direction and on <span class=\"fl-inline\">\\gamma</span>. Equal curl fixes local spin, while the strain rates may differ.</p>"
 },
 "FRQ-09": {
  "page": 45,
  "why": "<p><b>(a)</b> Take the cross product using <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\mathbf x}=\\hat{\\mathbf y}</span> and <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\mathbf y}=-\\hat{\\mathbf x}</span>. With distances in meters, <span class=\"fl-inline\">\\mathbf v=(-5y,5x,0)\\,\\mathrm{m/s}</span>.</p><p><b>(b)</b> Every component is independent of its own coordinate, so <span class=\"fl-inline\">\\nabla\\cdot\\mathbf v=0</span>. The flow carries material around circles without changing its volume.</p><p><b>(c)</b> Both transverse slopes contribute with the same sign after subtraction.</p><span class=\"fl-display\">\\nabla\\times\\mathbf v=[5-(-5)]\\hat{\\mathbf z}\\,\\mathrm{s^{-1}}.</span><p>This is twice the angular velocity.</p><p><b>(d)</b> Along the specified path the velocity is tangent, with speed <span class=\"fl-inline\">\\Omega R=1.0\\,\\mathrm{m/s}</span>. Multiply by the circumference.</p><span class=\"fl-display\">\\oint_C\\mathbf v\\cdot d\\mathbf r=2\\pi\\Omega R^2\\approx1.26\\,\\mathrm{m^2/s}.</span><p>Reversing the traversal reverses the sign.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Evaluate the two transverse components and specify the axial component.</li><li><b>(b)</b> Use matching derivatives, show why they vanish and conclude zero divergence.</li><li><b>(c)</b> Take both transverse derivatives, combine their signs and give direction and units.</li><li><b>(d)</b> Find tangent speed, use the oriented circumference and give the result with units.</li></ul><p><b>Alternative approach.</b> Stokes’ theorem gives <span class=\"fl-inline\">10\\,\\mathrm{s^{-1}}\\times\\pi R^2</span> for a disk oriented along <span class=\"fl-inline\">+z</span>.</p><p><b>Common errors.</b> The speed increases with radius even though no fluid flows across a concentric circle. Curl has a factor of two relative to angular velocity.</p>"
 },
 "FRQ-10": {
  "page": 46,
  "why": "<p><b>(a)</b> Fourier’s law is <span class=\"fl-inline\">\\mathbf h=-\\kappa\\nabla T</span>. Positive conductivity makes heat flow toward lower temperature.</p><p><b>(b)</b> A positive outward flux drains energy. A small volume <span class=\"fl-inline\">V</span> therefore gains heat at rate <span class=\"fl-inline\">-V\\nabla\\cdot\\mathbf h</span> to leading order. Divide by <span class=\"fl-inline\">V</span> and use the heat capacity per unit volume to obtain</p><span class=\"fl-display\">c_V\\frac{\\partial T}{\\partial t}=-\\nabla\\cdot\\mathbf h.</span><p><b>(c)</b> Substitution gives <span class=\"fl-inline\">c_V\\partial_t T=\\nabla\\cdot(\\kappa\\nabla T)</span>. For uniform, constant properties the two minus signs have canceled and <span class=\"fl-inline\">\\kappa</span> comes outside the derivative.</p><span class=\"fl-display\">\\partial_t T=D\\nabla^2 T,\\qquad D=\\frac{\\kappa}{c_V}.</span><p><b>(d)</b> At a smooth interior maximum the second derivatives along all three axes are nonpositive. Their sum is nonpositive, so <span class=\"fl-inline\">\\partial_t T\\le0</span>. A peak with negative Laplacian cools. A flat-topped maximum can have zero instantaneous rate even if it cools later.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Relate flux to the gradient, include conductivity and choose the downhill sign.</li><li><b>(b)</b> Express storage per volume, use the flux divergence and assign the loss sign.</li><li><b>(c)</b> Substitute the flux, simplify for constant conductivity and identify the diffusivity.</li><li><b>(d)</b> Determine the curvature sign, infer the temperature trend and allow a zero instantaneous rate.</li></ul><p><b>Alternative approach.</b> Start with the outward surface integral over a fixed volume and apply the divergence theorem to obtain the local equation.</p><p><b>Common errors.</b> Zero slope at a maximum says the local flux vanishes. The divergence of that flux determines the rate of cooling.</p>"
 },
 "FRQ-11": {
  "page": 47,
  "why": "<p><b>(a)</b> In a steady state <span class=\"fl-inline\">\\partial_t T=0</span>. With constant conductivity and no internal source, the one-dimensional heat equation reduces to <span class=\"fl-inline\">d^2T/dx^2=0</span>.</p><p><b>(b)</b> Integrating twice gives <span class=\"fl-inline\">T(x)=B+Mx</span>. At the hot face <span class=\"fl-inline\">B=T_h</span>. The cold face requires <span class=\"fl-inline\">T_c=T_h+ML</span>, fixing the slope.</p><span class=\"fl-display\">T(x)=T_h+(T_c-T_h)\\frac{x}{L}.</span><p><b>(c)</b> Temperature falls as <span class=\"fl-inline\">x</span> increases. Fourier’s law therefore gives a positive, uniform heat flux toward the cold face.</p><span class=\"fl-display\">h_x=-\\kappa\\frac{dT}{dx}=\\kappa\\frac{T_h-T_c}{L}.</span><p><b>(d)</b> A slice of area <span class=\"fl-inline\">S</span> receives power <span class=\"fl-inline\">S h_x</span> on the hot side and loses exactly that much on the other side. It stores no additional energy even as heat passes through it. Doubling the thickness at fixed temperatures halves the power.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Set the time derivative to zero, use the source-free condition and obtain the second derivative equation.</li><li><b>(b)</b> Integrate and apply each face temperature.</li><li><b>(c)</b> Use Fourier’s law, evaluate the slope and specify the direction.</li><li><b>(d)</b> Compare input and output power, show zero accumulation and relate it to steady temperature.</li></ul><p><b>Alternative approach.</b> Use the fractional distances from the two faces as weights in a linear interpolation.</p><p><b>Common errors.</b> The steady condition fixes the time derivative. The spatial derivative can remain nonzero.</p>"
 },
 "FRQ-12": {
  "page": 48,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">T=T_0+A(t)\\cos(kx)</span> with <span class=\"fl-inline\">A(0)=A_0</span>. The constant background has zero curvature, so diffusion leaves it unchanged.</p><p><b>(b)</b> The time derivative acts on <span class=\"fl-inline\">A</span> alone. Each pair of spatial derivatives returns the same cosine multiplied by <span class=\"fl-inline\">-k^2</span>. Substitution gives</p><span class=\"fl-display\">A'(t)\\cos(kx)=-Dk^2A(t)\\cos(kx).</span><p>Matching the cosine coefficients gives <span class=\"fl-inline\">A'=-Dk^2A</span>. This argument also accounts for the nodes, where dividing by the cosine would fail.</p><p><b>(c)</b> Integrate the constant fractional decay rate and impose the initial value.</p><span class=\"fl-display\">A(t)=A_0 e^{-Dk^2t}.</span><p>The exponent is dimensionless because <span class=\"fl-inline\">D</span> has dimensions of length squared per time.</p><p><b>(d)</b> Since <span class=\"fl-inline\">k=2\\pi/\\lambda</span>, halving the wavelength doubles the wavenumber. The decay rate <span class=\"fl-inline\">Dk^2</span> quadruples and the time to fall by a factor of <span class=\"fl-inline\">e</span> drops to one quarter. At the same amplitude, the shorter wave has four times the curvature at a crest.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Keep the background, choose the spatial mode and specify the initial amplitude.</li><li><b>(b)</b> Differentiate in time, differentiate twice in space and match coefficients.</li><li><b>(c)</b> Integrate the rate, impose the initial value and give the decaying exponential.</li><li><b>(d)</b> Relate wavelength to wavenumber, find the rate ratio and interpret it in time.</li></ul><p><b>Alternative approach.</b> Take the real part of a complex exponential mode with the same initial amplitude.</p><p><b>Common errors.</b> Two spatial derivatives supply a minus sign and two factors of <span class=\"fl-inline\">k</span>. A positive exponent would amplify temperature contrasts.</p>"
 },
 "FRQ-13": {
  "page": 49,
  "why": "<p><b>(a)</b> Differentiate in each direction, treating the other coordinates as fixed. The linear term contributes <span class=\"fl-inline\">3</span> to the first component.</p><span class=\"fl-display\">\\nabla\\psi=(2x+3,-2y,0).</span><p><b>(b)</b> Differentiate those components along their own axes. The linear term drops out on the second derivative.</p><span class=\"fl-display\">\\nabla^2\\psi=2-2+0=0.</span><p><b>(c)</b> The upward curvature along <span class=\"fl-inline\">x</span> balances the downward curvature along <span class=\"fl-inline\">y</span>. The slopes need not cancel. At the origin, for instance, the gradient is <span class=\"fl-inline\">(3,0,0)</span>.</p><p><b>(d)</b> With constant <span class=\"fl-inline\">D</span> and no sources, <span class=\"fl-inline\">\\partial_t\\psi=D\\nabla^2\\psi=0</span> throughout the interior at that instant. To conclude that this profile persists, one must also check that the boundary conditions maintain it.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Give the three first derivatives.</li><li><b>(b)</b> Obtain the two nonzero curvatures and sum them.</li><li><b>(c)</b> Distinguish slopes from curvatures, explain the cancellation and exhibit a nonzero gradient.</li><li><b>(d)</b> Apply the diffusion equation, state the rate and specify where or when it holds.</li></ul><p><b>Alternative approach.</b> Evaluate the trace of the Hessian matrix to obtain the Laplacian.</p><p><b>Common errors.</b> A harmonic field can vary in space. Even a uniform nonzero slope has zero curvature.</p>"
 },
 "FRQ-14": {
  "page": 50,
  "why": "<p><b>(a)</b> The <span class=\"fl-inline\">y</span> derivative acts on both terms, whereas each of the other derivatives acts on only one.</p><span class=\"fl-display\">\\mathbf A=\\nabla\\psi=(2xy,x^2+z^2,2yz).</span><p><b>(b)</b> Compute the three differences in cyclic order.</p><span class=\"fl-display\">\\begin{aligned}(\\nabla\\times\\mathbf A)_x&amp;=2z-2z=0,\\\\(\\nabla\\times\\mathbf A)_y&amp;=0-0=0,\\\\(\\nabla\\times\\mathbf A)_z&amp;=2x-2x=0.\\end{aligned}</span><p><b>(c)</b> For instance, the last difference is <span class=\"fl-inline\">\\partial_x\\partial_y\\psi-\\partial_y\\partial_x\\psi</span>. The mixed derivatives agree because the second derivatives of this polynomial are continuous. The same reasoning works for the other two pairs.</p><p><b>(d)</b> The polar angle is a useful warning. A smooth choice of angle exists locally away from the axis, yet going around the axis once changes the angle by <span class=\"fl-inline\">2\\pi</span>. Check for a single-valued smooth potential before inferring zero circulation around every closed path.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Compute the three components of the gradient.</li><li><b>(b)</b> Evaluate the three components of the curl.</li><li><b>(c)</b> Identify a mixed pair, state the smoothness condition and explain why it applies.</li><li><b>(d)</b> Name the obstruction, state the local result and explain which global claim needs care.</li></ul><p><b>Alternative approach.</b> Check one component explicitly and use cyclic permutation of the mixed-derivative identity for the rest.</p><p><b>Common errors.</b> A hole in the domain does not spoil a local derivative identity. It can matter when inferring a global potential from a curl-free field.</p>"
 },
 "FRQ-15": {
  "page": 52,
  "why": "<p><b>(a)</b> The first component is <span class=\"fl-inline\">\\partial_y(xy)-\\partial_z(xz)=x-x</span>. The other two give the same type of cancellation.</p><span class=\"fl-display\">\\nabla\\times\\mathbf A=(x-x,y-y,z-z)=\\mathbf 0.</span><p><b>(b)</b> Each component of this zero field has zero derivative. Hence <span class=\"fl-inline\">\\nabla\\cdot(\\nabla\\times\\mathbf A)=0</span>.</p><p><b>(c)</b> The general identity also applies to fields with nonzero curl. In the divergence of the curl, the two terms involving <span class=\"fl-inline\">A_z</span> are</p><span class=\"fl-display\">\\partial_x\\partial_y A_z-\\partial_y\\partial_x A_z.</span><p>They cancel for continuous second derivatives. The pairs involving <span class=\"fl-inline\">A_x</span> and <span class=\"fl-inline\">A_y</span> cancel in the same way, accounting for all six terms.</p><p><b>(d)</b> At a singular point the ordinary derivatives used in that proof may be undefined. Excise the singularity and include the new inner boundary, with its normal pointing into the hole, when using a flux theorem. A pointwise calculation away from the hole says nothing about the missing point itself.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Check each component of the curl.</li><li><b>(b)</b> Take the divergence, evaluate the derivatives and report the scalar result.</li><li><b>(c)</b> Display one mixed pair, justify commutation and account for all three pairs.</li><li><b>(d)</b> Locate the failure of ordinary differentiation, restrict the domain and account for the new boundary.</li></ul><p><b>Alternative approach.</b> Observe that <span class=\"fl-inline\">\\mathbf A=\\nabla(xyz)</span> here. To establish the general identity, use antisymmetry of the curl and symmetry of the second derivatives.</p><p><b>Common errors.</b> The example has zero curl for a special reason. A field such as <span class=\"fl-inline\">(-y,x,0)</span> has nonzero curl but its curl still has zero divergence.</p>"
 },
 "FRQ-16": {
  "page": 53,
  "why": "<p><b>(a)</b> In Cartesian coordinates the vector Laplacian acts on each component. The double curl obeys</p><span class=\"fl-display\">\\nabla\\times(\\nabla\\times\\mathbf A)=\\nabla(\\nabla\\cdot\\mathbf A)-\\nabla^2\\mathbf A.</span><p><b>(b)</b> The divergence is zero everywhere in the region, so its gradient vanishes. In the second term the two minus signs cancel.</p><span class=\"fl-display\">-\\nabla^2\\mathbf A=-(-k^2\\mathbf A)=k^2\\mathbf A.</span><p><b>(c)</b> Acting twice with curl returns the same field multiplied by <span class=\"fl-inline\">k^2</span>. For a nonzero field satisfying the imposed boundary conditions, this makes <span class=\"fl-inline\">\\mathbf A</span> an eigenfunction of the double curl with eigenvalue <span class=\"fl-inline\">k^2</span>.</p><p><b>(d)</b> If <span class=\"fl-inline\">k=0</span> the double curl vanishes. A constant nonzero field is an example when the boundaries permit it. Even the first curl may be nonzero, as for <span class=\"fl-inline\">\\mathbf A=(-y,x,0)</span> with constant curl <span class=\"fl-inline\">2\\hat{\\mathbf z}</span>.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Include the gradient of the divergence, the vector Laplacian and the relative minus sign.</li><li><b>(b)</b> Eliminate the first term, substitute the Laplacian and simplify the signs.</li><li><b>(c)</b> Identify the operator, the nonzero eigenfunction and the eigenvalue.</li><li><b>(d)</b> Give the zero result, state what it does not force and exhibit an example.</li></ul><p><b>Alternative approach.</b> Apply the component form of the identity to each Cartesian component separately.</p><p><b>Common errors.</b> The eigenvalue is for two applications of curl. A zero double curl alone does not determine the first curl.</p>"
 },
 "FRQ-17": {
  "page": 54,
  "why": "<p><b>(a)</b> The radial unit vector changes from point to point. Multiplying it by the radius gives the position vector, so the field extends smoothly to zero at the origin.</p><span class=\"fl-display\">\\mathbf A=A_0 r\\,\\hat{\\mathbf r}=A_0(x\\hat{\\mathbf x}+y\\hat{\\mathbf y}+z\\hat{\\mathbf z})</span><p><b>(b)</b> Across a small box, the change in the normal component on each pair of faces equals <span class=\"fl-inline\">A_0</span> times the separation of the faces. The three pairs contribute equally to flux per volume.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf A=\\partial_x(A_0x)+\\partial_y(A_0y)+\\partial_z(A_0z)=3A_0</span><p><b>(c)</b> A sphere of radius <span class=\"fl-inline\">r</span> has outward flux <span class=\"fl-inline\">4\\pi r^2 A_r</span>. For a thin shell, take the difference of the outer and inner fluxes and divide by its volume <span class=\"fl-inline\">4\\pi r^2\\,dr</span>. At <span class=\"fl-inline\">r&gt;0</span> this gives</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf A=\\frac1{r^2}\\frac{d}{dr}(r^2 A_0 r)=3A_0</span><p>The Cartesian calculation supplies the same value at <span class=\"fl-inline\">r=0</span>.</p><p><b>(d)</b> Differentiating only <span class=\"fl-inline\">A_r</span> gives <span class=\"fl-inline\">A_0</span>. The outward area also increases. Applying the product rule adds <span class=\"fl-inline\">2A_r/r=2A_0</span>. As a check, dividing a sphere’s flux by its enclosed volume gives <span class=\"fl-inline\">3A_0</span> for every radius.</p>",
  "review": "<p><b>(a) 3 points.</b> Identify the position vector and give all three components.</p><p><b>(b) 3 points.</b> Take one matching component derivative per axis and sum them.</p><p><b>(c) 3 points.</b> Include the spherical area factor, differentiate <span class=\"fl-inline\">A_0r^3</span>, and compare with the Cartesian value. A flux balance on a shell is equivalent.</p><p><b>(d) 3 points.</b> Identify the missed term <span class=\"fl-inline\">2A_r/r</span>, evaluate it, and explain the change in area or direction of the radial basis.</p>"
 },
 "FRQ-18": {
  "page": 55,
  "why": "<p><b>(a)</b> The radial component falls as <span class=\"fl-inline\">1/r^2</span> while a sphere’s area grows as <span class=\"fl-inline\">r^2</span>. For <span class=\"fl-inline\">r&gt;0</span> these factors cancel inside the derivative.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf A=\\frac1{r^2}\\frac{d}{dr}(r^2 A_r)=\\frac1{r^2}\\frac{dC}{dr}=0.</span><p><b>(b)</b> At radius <span class=\"fl-inline\">R</span> the field is normal and its outward component is constant on the sphere.</p><span class=\"fl-display\">\\Phi(R)=4\\pi R^2\\frac{C}{R^2}=4\\pi C.</span><p><b>(c)</b> A solid ball contains the singular point. Remove a smaller concentric ball and apply the divergence theorem to the remaining shell. Its inner normal points toward the center, giving flux <span class=\"fl-inline\">-4\\pi C</span>. The two fluxes cancel exactly. As the hole shrinks, the inner contribution stays finite, identifying a point source for <span class=\"fl-inline\">C&gt;0</span> or sink for <span class=\"fl-inline\">C&lt;0</span>.</p><p><b>(d)</b> In a ball entirely away from the origin the field is smooth and its divergence vanishes throughout. The net flux is exactly zero, regardless of how uneven the field is on that surface.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Use the radial area factor, simplify the product and differentiate in the stated domain.</li><li><b>(b)</b> Project onto the normal, use the area and give the signed result.</li><li><b>(c)</b> Identify the singularity, orient the inner surface and balance both fluxes.</li><li><b>(d)</b> Check smoothness, apply the divergence theorem and give the exact flux.</li></ul><p><b>Alternative approach.</b> In distributional notation the concentrated divergence is <span class=\"fl-inline\">4\\pi C\\,\\delta^{(3)}(\\mathbf r)</span>. Its integral counts whether the origin lies inside.</p><p><b>Common errors.</b> Extending the ordinary zero-divergence calculation through <span class=\"fl-inline\">r=0</span> discards a finite flux, even for an arbitrarily small hole.</p>"
 },
 "FRQ-19": {
  "page": 56,
  "why": "<p><b>(a)</b> A spatial derivative divides by length, so each component of <span class=\"fl-inline\">\\nabla T</span> is measured in <span class=\"fl-inline\">\\mathrm{K/m}</span>.</p><p><b>(b)</b> Fourier’s law multiplies this gradient by conductivity. The kelvins cancel, leaving power per area.</p><span class=\"fl-display\">[\\kappa\\nabla T]=\\frac{\\mathrm W}{\\mathrm{m\\,K}}\\frac{\\mathrm K}{\\mathrm m}=\\frac{\\mathrm W}{\\mathrm{m^2}}=[\\mathbf h].</span><p><b>(c)</b> Divergence differentiates each component once in space. Each term therefore has units <span class=\"fl-inline\">\\mathrm{W/m^3}</span>, the rate of energy loss per volume for positive divergence.</p><p><b>(d)</b> The Laplacian takes two spatial derivatives. Multiplication by diffusivity then removes both inverse lengths.</p><span class=\"fl-display\">[D\\nabla^2T]=\\frac{\\mathrm{m^2}}{\\mathrm s}\\frac{\\mathrm K}{\\mathrm{m^2}}=\\frac{\\mathrm K}{\\mathrm s}=[\\partial_t T].</span>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Identify the temperature unit, divide by the length unit and give the gradient unit.</li><li><b>(b)</b> Insert conductivity units, cancel kelvins and match the flux unit.</li><li><b>(c)</b> Apply the inverse length, give the resulting unit and interpret it.</li><li><b>(d)</b> Form the Laplacian unit, multiply by diffusivity and compare with the time derivative.</li></ul><p><b>Alternative approach.</b> Reduce all terms to SI base units, using <span class=\"fl-inline\">\\mathrm W=\\mathrm{kg\\,m^2/s^3}</span>.</p><p><b>Common errors.</b> A dimensional check cannot determine the sign of Fourier’s law. The direction of heat flow supplies that information.</p>"
 },
 "FRQ-20": {
  "page": 57,
  "why": "<p><b>(a)</b> In steady conduction with no sources, <span class=\"fl-inline\">\\nabla\\cdot\\mathbf h=0</span>. Combining this with <span class=\"fl-inline\">\\mathbf h=-\\kappa\\nabla T</span> and constant positive <span class=\"fl-inline\">\\kappa</span> gives <span class=\"fl-inline\">\\nabla^2T=0</span> in the interior.</p><p><b>(b)</b> A harmonic temperature equals its average over any sufficiently small sphere about the point. At an isolated strict maximum every value on that sphere would be lower than the center. This contradicts the mean-value property, even if the peak has zero curvature at its tip.</p><p><b>(c)</b> Insulation gives <span class=\"fl-inline\">\\mathbf h\\cdot\\hat{\\mathbf n}=0</span> on every boundary patch. Thus</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf h\\cdot\\hat{\\mathbf n}\\,dS=0.</span><p>Without sources the total thermal energy stays constant during relaxation. In a connected insulated body the only steady temperature is uniform.</p><p><b>(d)</b> First evaluate the discrete Laplacian at the peak and compare with the required zero. Then sum the normal flux over each boundary face, looking for any leaking face even if the total cancels. Refine the mesh and repeat both checks.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Write Fourier’s law, impose zero divergence and derive Laplace’s equation.</li><li><b>(b)</b> Apply a harmonic-function property, test a small neighborhood and rule out the strict peak.</li><li><b>(c)</b> State the local boundary condition, integrate it and relate the result to conservation.</li><li><b>(d)</b> Specify two independent diagnostics and state the expected result for each.</li></ul><p><b>Alternative approach.</b> Multiply Laplace’s equation by <span class=\"fl-inline\">T</span> and integrate by parts. Insulation removes the surface term, leaving <span class=\"fl-inline\">\\int_V|\\nabla T|^2\\,dV=0</span>. A continuous gradient must therefore vanish everywhere.</p><p><b>Common errors.</b> Zero total flux alone also occurs when inflow and outflow balance. Insulation requires zero normal flux at each boundary point.</p>"
 }
});
