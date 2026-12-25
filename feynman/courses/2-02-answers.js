Feynman.add('2-02', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 4,
  "why": "<p>An equation such as <span class=\"fl-inline\">\\nabla^2T=0</span> admits both constant and nonconstant solutions. The shape of the body and the temperatures or fluxes specified on its surface restrict which solution applies. Predicting scale, symmetries and a simple limiting case gives a physical check on any calculation.</p>"
 },
 "MCQ-02": {
  "answer": "A",
  "page": 4,
  "why": "<p>Knowing the symbols tells you what a program claims to solve. A smooth curve can still come from the wrong boundary condition or an inaccurate grid. Compare with a known case, check units and boundary values, then refine the grid to see whether the result settles.</p>"
 },
 "MCQ-03": {
  "answer": "C",
  "page": 5,
  "why": "<p>A thermometer at one physical point reads one temperature. Rotating the spatial axes changes the coordinates used to label that point. The formula for <span class=\"fl-inline\">T(x,y,z)</span> may change under that relabeling, while the temperature reading stays the same.</p>"
 },
 "MCQ-04": {
  "answer": "C",
  "page": 6,
  "why": "<p>Scalar describes how a value transforms at a fixed point. It places no requirement on values at other points. Two electrodes can maintain different values of the scalar potential <span class=\"fl-inline\">V</span>. The gradient then supplies direction through <span class=\"fl-inline\">\\mathbf E=-\\nabla V</span> in electrostatics.</p>"
 },
 "MCQ-05": {
  "answer": "D",
  "page": 6,
  "why": "<p>The heat-flow vector <span class=\"fl-inline\">\\mathbf h</span> gives energy per time per area perpendicular to the flow. On a tilted patch, only the component across the patch contributes. Reversing the chosen normal reverses the sign of this contribution.</p><span class=\"fl-display\">\\frac{dP}{dA}=\\mathbf h\\cdot\\hat{\\mathbf n}</span>"
 },
 "MCQ-06": {
  "answer": "A",
  "page": 7,
  "why": "<p>For uniform velocity <span class=\"fl-inline\">\\mathbf v</span> and flat area <span class=\"fl-inline\">A</span>, the volume crossing per time is <span class=\"fl-inline\">Av\\cos\\theta</span>, where <span class=\"fl-inline\">\\theta</span> is measured from the normal. Rotating the normal from parallel to perpendicular changes the projection from <span class=\"fl-inline\">v</span> to zero, at fixed speed.</p>"
 },
 "MCQ-07": {
  "answer": "A",
  "page": 7,
  "why": "<p>Move a short distance along any tangent of an isotherm. The first-order change is <span class=\"fl-inline\">dT=\\nabla T\\cdot d\\mathbf r=0</span>. A nonzero vector perpendicular to every tangent lies along the surface normal. Its sense points toward hotter material.</p>"
 },
 "MCQ-08": {
  "answer": "A",
  "page": 8,
  "why": "<p>A tangent displacement on an equipotential has zero first-order change in <span class=\"fl-inline\">V</span>. If a nonzero gradient lay along that tangent, the dot product with the displacement would give a nonzero change. For a point charge the equipotentials are spheres and the gradients are radial.</p>"
 },
 "MCQ-09": {
  "answer": "B",
  "page": 9,
  "why": "<p>Differentiate one coordinate at a time while holding the others fixed. The term <span class=\"fl-inline\">3xy</span> contributes <span class=\"fl-inline\">3y</span> to the <span class=\"fl-inline\">x</span> derivative and <span class=\"fl-inline\">3x</span> to the <span class=\"fl-inline\">y</span> derivative. There is no <span class=\"fl-inline\">z</span> dependence. The three derivatives are components measured in kelvin per meter.</p>"
 },
 "MCQ-10": {
  "answer": "C",
  "page": 9,
  "why": "<p>The three partial derivatives form a vector. Adding the numbers alone gives the derivative along the particular displacement <span class=\"fl-inline\">(1,1,1)</span> per unit of its parameter. The full gradient lets you project onto any chosen unit direction to obtain change per distance.</p>"
 },
 "MCQ-11": {
  "answer": "B",
  "page": 10,
  "why": "<p>The vector <span class=\"fl-inline\">(3,4)</span> has length 5, so the unit tangent to the tunnel is <span class=\"fl-inline\">(3/5,4/5)</span>. A displacement of one meter along the tunnel advances only <span class=\"fl-inline\">3/5</span> of a meter in the direction of the gradient. The slope is</p><span class=\"fl-display\">D_{\\hat{\\mathbf t}}T=(5,0)\\cdot(3/5,4/5)=3\\,\\mathrm{K/m}.</span>"
 },
 "MCQ-12": {
  "answer": "A",
  "page": 11,
  "why": "<p>A small horizontal step <span class=\"fl-inline\">ds</span> along unit vector <span class=\"fl-inline\">\\hat{\\mathbf t}</span> changes height by <span class=\"fl-inline\">dh=\\nabla h\\cdot\\hat{\\mathbf t}\\,ds</span>. The dot product gives a signed slope. A cross product would vanish along the steepest ascent, where the actual slope is largest.</p>"
 },
 "MCQ-13": {
  "answer": "B",
  "page": 11,
  "why": "<p>The slope along unit direction <span class=\"fl-inline\">\\hat{\\mathbf u}</span> is <span class=\"fl-inline\">|\\nabla h|\\cos\\theta</span> with <span class=\"fl-inline\">\\theta</span> measured from the gradient. Its largest value occurs for <span class=\"fl-inline\">\\theta=0</span>. The gradient crosses a height contour at right angles, pointing toward higher contours.</p>"
 },
 "MCQ-14": {
  "answer": "A",
  "page": 12,
  "why": "<p>The dot product of perpendicular vectors is zero. Consequently a step perpendicular to <span class=\"fl-inline\">\\nabla c</span> produces zero first-order change in concentration. Finite straight steps can still change concentration if the level surface is curved.</p>"
 },
 "MCQ-15": {
  "answer": "B",
  "page": 13,
  "why": "<p>Apply both expressions to a test field <span class=\"fl-inline\">g</span>. The operator <span class=\"fl-inline\">f\\nabla</span> differentiates <span class=\"fl-inline\">g</span> and then multiplies the result by <span class=\"fl-inline\">f</span>. In <span class=\"fl-inline\">\\nabla(fg)</span> the derivative also acts on <span class=\"fl-inline\">f</span>. Each Cartesian component obeys the ordinary product rule.</p><span class=\"fl-display\">\\nabla(fg)=f\\nabla g+g\\nabla f</span>"
 },
 "MCQ-16": {
  "answer": "C",
  "page": 13,
  "why": "<p>In Cartesian coordinates the <span class=\"fl-inline\">x</span> contribution is <span class=\"fl-inline\">\\partial_x(\\rho v_x)=v_x\\partial_x\\rho+\\rho\\partial_x v_x</span>. Add the corresponding <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> terms. Even a uniform velocity can transport a density that differs from place to place.</p>"
 },
 "MCQ-17": {
  "answer": "A",
  "page": 14,
  "why": "<p>First take the gradient of the scalar <span class=\"fl-inline\">T</span>. Multiply the resulting vector by <span class=\"fl-inline\">k</span> and then take the divergence of that whole vector. Applying the product rule gives</p><span class=\"fl-display\">\\nabla\\cdot(k\\nabla T)=k\\nabla^2T+\\nabla k\\cdot\\nabla T.</span><p>The second term vanishes for constant conductivity.</p>"
 },
 "MCQ-18": {
  "answer": "B",
  "page": 14,
  "why": "<p>The field <span class=\"fl-inline\">f\\mathbf A</span> is <span class=\"fl-inline\">(x,0,0)</span>, so its divergence is <span class=\"fl-inline\">\\partial_x x=1</span>. The term <span class=\"fl-inline\">f\\nabla\\cdot\\mathbf A</span> vanishes here. All the divergence comes from <span class=\"fl-inline\">\\mathbf A\\cdot\\nabla f</span>, the term that would be lost by ignoring the scalar factor.</p>"
 },
 "MCQ-19": {
  "answer": "D",
  "page": 15,
  "why": "<p>Pair the two faces perpendicular to each Cartesian axis. Their difference measures the corresponding component derivative. Dividing total outward flux by the box volume and shrinking the box gives</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf v=\\partial_x v_x+\\partial_y v_y+\\partial_z v_z.</span><p>A positive value signals local expansion.</p>"
 },
 "MCQ-20": {
  "answer": "B",
  "page": 16,
  "why": "<p>Heat flux has units of watts per square meter. Its divergence measures net outward thermal power per cubic meter. The gradient of the flux magnitude would be a vector and could miss a change of direction that gives unequal inflow and outflow.</p>"
 },
 "MCQ-21": {
  "answer": "C",
  "page": 16,
  "why": "<p>For a uniform velocity the same volume per second enters and leaves opposite faces. The signed flux through the whole box is zero. Dividing by any box volume still gives zero, even though the speed at each point is nonzero.</p>"
 },
 "MCQ-22": {
  "answer": "D",
  "page": 17,
  "why": "<p>Take <span class=\"fl-inline\">\\mathbf v=(-\\omega y,\\omega x,0)</span>. Both nonzero components depend on the other coordinate. Thus <span class=\"fl-inline\">\\partial_xv_x=\\partial_yv_y=0</span> and the divergence vanishes. A parcel can rotate while preserving its volume.</p>"
 },
 "MCQ-23": {
  "answer": "D",
  "page": 18,
  "why": "<p>On a small planar loop the circulation is approximately the normal component of curl times area. A tiny paddle wheel responds to this local rotation. For rigid rotation the angular velocity about its axle equals one half the corresponding curl component.</p>"
 },
 "MCQ-24": {
  "answer": "D",
  "page": 18,
  "why": "<p>Choose a unit normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span> and traverse the boundary by the right-hand rule. In the limit of a shrinking planar loop,</p><span class=\"fl-display\">\\frac{\\oint\\mathbf v\\cdot d\\boldsymbol\\ell}{\\text{area}}\\to(\\nabla\\times\\mathbf v)\\cdot\\hat{\\mathbf n}.</span><p>Using three independent normals reveals three components. A scalar source strength would instead describe divergence.</p>"
 },
 "MCQ-25": {
  "answer": "C",
  "page": 19,
  "why": "<p>Curl the fingers of your right hand counterclockwise as seen from <span class=\"fl-inline\">+z</span>. Your thumb points toward <span class=\"fl-inline\">+z</span>. With that normal, positive limiting circulation per area gives a positive <span class=\"fl-inline\">z</span> component of curl. The other components need separate measurements.</p>"
 },
 "MCQ-26": {
  "answer": "D",
  "page": 20,
  "why": "<p>Moving the observer to the opposite side changes what the same path looks like. Both the directed line elements and the original normal remain fixed, so the integral is unchanged. Reversing the actual traversal would negate it.</p>"
 },
 "MCQ-27": {
  "answer": "C",
  "page": 20,
  "why": "<p>Choose the rotation axis along <span class=\"fl-inline\">z</span>. The velocity components are <span class=\"fl-inline\">v_x=-\\Omega y</span> and <span class=\"fl-inline\">v_y=\\Omega x</span>. Matching partial derivatives give zero divergence. The cross derivatives give <span class=\"fl-inline\">\\partial_xv_y-\\partial_yv_x=\\Omega-(-\\Omega)=2\\Omega</span>, with curl along the rotation axis.</p>"
 },
 "MCQ-28": {
  "answer": "A",
  "page": 21,
  "why": "<p>On a circle of radius <span class=\"fl-inline\">r</span> centered on the rotation axis the motion is tangential, so the outward flow vanishes. The circulation is <span class=\"fl-inline\">(\\Omega r)(2\\pi r)</span>. Dividing by <span class=\"fl-inline\">\\pi r^2</span> gives <span class=\"fl-inline\">2\\Omega</span>, while a wheel carried by the rotation spins at <span class=\"fl-inline\">\\Omega</span>.</p>"
 },
 "MCQ-29": {
  "answer": "B",
  "page": 22,
  "why": "<p>The gradient points toward rising temperature. In an isotropic solid with positive thermal conductivity <span class=\"fl-inline\">k</span>, heat flows in the opposite direction. The minus sign implements that direction while <span class=\"fl-inline\">k</span> converts temperature slope to power per unit area.</p>"
 },
 "MCQ-30": {
  "answer": "C",
  "page": 22,
  "why": "<p>With <span class=\"fl-inline\">T</span> increasing linearly along the rod, the slope is constant and positive. Fourier's law gives <span class=\"fl-inline\">h_x=-k\\,dT/dx&lt;0</span> for <span class=\"fl-inline\">k&gt;0</span>. Every cross section transmits heat toward decreasing <span class=\"fl-inline\">x</span> at the same rate for a uniform rod.</p>"
 },
 "MCQ-31": {
  "answer": "D",
  "page": 23,
  "why": "<p>During a short interval, energy increases by the heat generated inside and decreases by the net energy that leaves. Divide by volume and time to obtain the local rate. Both terms have units of watts per cubic meter.</p><span class=\"fl-display\">\\partial_t u=s-\\nabla\\cdot\\mathbf h</span>"
 },
 "MCQ-32": {
  "answer": "D",
  "page": 23,
  "why": "<p>Positive divergence means more energy leaves the volume than enters. In the absence of generation the thermal energy density must drop. Dividing that rate by the positive heat capacity per unit volume gives a negative temperature rate.</p>"
 },
 "MCQ-33": {
  "answer": "C",
  "page": 24,
  "why": "<p>With constant diffusivity and no sources the equation is <span class=\"fl-inline\">\\partial_t T=D\\nabla^2T</span>. A negative curvature sum gives cooling, while a positive sum gives warming. If no heat crosses the outer boundary, the total thermal energy is conserved as the temperature profile smooths.</p>"
 },
 "MCQ-34": {
  "answer": "D",
  "page": 25,
  "why": "<p>A concentration step produces diffusion from higher concentration toward lower concentration even when the bulk fluid is stationary. The characteristic smoothing length is proportional to <span class=\"fl-inline\">\\sqrt{Dt}</span>. Smoothing over twice the distance takes about four times as long.</p>"
 },
 "MCQ-35": {
  "answer": "B",
  "page": 26,
  "why": "<p>The <span class=\"fl-inline\">x</span> curvature is <span class=\"fl-inline\">2</span>, the <span class=\"fl-inline\">y</span> curvature is <span class=\"fl-inline\">-2</span>, and the <span class=\"fl-inline\">z</span> curvature is zero. The Laplacian sums these values and vanishes. Meanwhile <span class=\"fl-inline\">\\nabla T=(2x,-2y,0)</span> can be nonzero away from the axis.</p>"
 },
 "MCQ-36": {
  "answer": "B",
  "page": 26,
  "why": "<p>For <span class=\"fl-inline\">\\psi=x</span> the gradient is <span class=\"fl-inline\">(1,0,0)</span> with squared magnitude one. Every second derivative is zero, so <span class=\"fl-inline\">\\nabla^2\\psi=0</span>. This harmonic function has a slope even though its curvature sum vanishes.</p>"
 },
 "MCQ-37": {
  "answer": "C",
  "page": 27,
  "why": "<p>The <span class=\"fl-inline\">z</span> component of the curl of a gradient is</p><span class=\"fl-display\">\\partial_x\\partial_y\\phi-\\partial_y\\partial_x\\phi.</span><p>The two mixed derivatives agree by smoothness. The other two components cancel by the same argument, regardless of the value of the Laplacian.</p>"
 },
 "MCQ-38": {
  "answer": "D",
  "page": 28,
  "why": "<p>Curl tests tiny loops in the domain. A loop winding around an excluded axis may have no spanning surface entirely in that domain. Nonzero circulation around such a loop rules out a single-valued potential even though the curl is zero everywhere accessible.</p>"
 },
 "MCQ-39": {
  "answer": "B",
  "page": 28,
  "why": "<p>In <span class=\"fl-inline\">\\nabla\\cdot(\\nabla\\times\\mathbf A)</span> each mixed second derivative occurs twice with opposite signs. For example, <span class=\"fl-inline\">\\partial_x\\partial_y A_z</span> cancels <span class=\"fl-inline\">-\\partial_y\\partial_x A_z</span>. Smoothness allows the derivative order to be interchanged.</p>"
 },
 "MCQ-40": {
  "answer": "C",
  "page": 29,
  "why": "<p>The vector potential <span class=\"fl-inline\">\\mathbf A=(0,x,0)</span> has <span class=\"fl-inline\">\\partial_x A_y=1</span>, so <span class=\"fl-inline\">\\nabla\\times\\mathbf A=(0,0,1)</span>. This field has magnitude one but zero divergence. A source-free magnetic field need not vanish.</p>"
 },
 "MCQ-41": {
  "answer": "D",
  "page": 30,
  "why": "<p>Expand just the <span class=\"fl-inline\">x</span> component. It contains <span class=\"fl-inline\">\\partial_x\\partial_y A_y+\\partial_x\\partial_z A_z</span> and the negative <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> curvatures of <span class=\"fl-inline\">A_x</span>. Add and subtract <span class=\"fl-inline\">\\partial_x^2 A_x</span> to form <span class=\"fl-inline\">\\partial_x(\\nabla\\cdot\\mathbf A)-\\nabla^2 A_x</span>. Cycling the coordinates gives the vector identity.</p>"
 },
 "MCQ-42": {
  "answer": "A",
  "page": 30,
  "why": "<p>When <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=0</span> the curl of the curl is <span class=\"fl-inline\">-\\nabla^2\\mathbf A</span>. This field varies only along <span class=\"fl-inline\">x</span>, and <span class=\"fl-inline\">\\partial_x^2(x^2)=2</span>. Thus the result is a nonzero vector pointing along negative <span class=\"fl-inline\">y</span>.</p>"
 },
 "MCQ-43": {
  "answer": "B",
  "page": 31,
  "why": "<p>Expand the divergence using the product rule. The velocity is constant, so the spreading term <span class=\"fl-inline\">\\rho\\nabla\\cdot\\mathbf v</span> is zero. The transport term <span class=\"fl-inline\">\\mathbf v\\cdot\\nabla\\rho</span> is <span class=\"fl-inline\">u a</span>. Equal volumes pass the two faces but can carry different masses.</p>"
 },
 "MCQ-44": {
  "answer": "A",
  "page": 31,
  "why": "<p>The derivative acts on both factors in <span class=\"fl-inline\">k\\,dT/dx</span>. Here <span class=\"fl-inline\">k'=1</span>, <span class=\"fl-inline\">T'=2x</span> and <span class=\"fl-inline\">T''=2</span>. Therefore</p><span class=\"fl-display\">(kT')'=k'T'+kT''=2x+2(1+x).</span><p>Differentiating only the conductivity would leave out the curvature term.</p>"
 },
 "MCQ-45": {
  "answer": "B",
  "page": 32,
  "why": "<p>Components are projections on basis vectors. Rotating the basis changes those projections but preserves the vector length. If both the gradient and the chosen direction are expressed in the new basis, their dot product and the measured directional slope stay fixed.</p>"
 },
 "MCQ-46": {
  "answer": "A",
  "page": 33,
  "why": "<p>The new component is a directional derivative, so project <span class=\"fl-inline\">(3,4)</span> onto <span class=\"fl-inline\">(1,1)/\\sqrt2</span>. The projection is <span class=\"fl-inline\">(3+4)/\\sqrt2</span>. The gradient magnitude remains <span class=\"fl-inline\">5</span> and is slightly greater than this projection, as it must be.</p>"
 },
 "MCQ-47": {
  "answer": "C",
  "page": 33,
  "why": "<p>The outward flux across a sphere is <span class=\"fl-inline\">4\\pi r^2 A_r</span>. Subtract the flux on the inner sphere of a thin shell and divide by its volume <span class=\"fl-inline\">4\\pi r^2\\,dr</span>. The area variation remains inside the derivative.</p>"
 },
 "MCQ-48": {
  "answer": "A",
  "page": 34,
  "why": "<p>For constant radial component <span class=\"fl-inline\">u</span> the flux through the curved side of a cylinder grows as <span class=\"fl-inline\">2\\pi r L u</span>, and through a sphere as <span class=\"fl-inline\">4\\pi r^2u</span>. Differentiating and dividing by the corresponding area gives <span class=\"fl-inline\">u/r</span> and <span class=\"fl-inline\">2u/r</span>. The radial unit vectors vary from point to point.</p>"
 },
 "MCQ-49": {
  "answer": "B",
  "page": 35,
  "why": "<p>For <span class=\"fl-inline\">r&gt;0</span>, <span class=\"fl-inline\">r^2 A_r=1</span>, so the ordinary divergence is zero. But on a centered sphere the normal component <span class=\"fl-inline\">1/r^2</span> multiplies area <span class=\"fl-inline\">4\\pi r^2</span>, giving <span class=\"fl-inline\">4\\pi</span>. The origin is excluded from the derivative calculation. A spherical shell with no origin has canceling inner and outer fluxes.</p>"
 },
 "MCQ-50": {
  "answer": "A",
  "page": 35,
  "why": "<p>The divergence theorem requires regularity throughout the enclosed region in its usual form. A singular point can contribute flux and a line defect can affect circulation. Excise the defect and include the new inner boundary when applying an integral theorem.</p>"
 },
 "FRQ-01": {
  "page": 36,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\gamma&gt;0</span>, a positive amplitude has a negative slope and a negative amplitude has a positive slope. In either case the amplitude moves toward zero. At zero it stays there.</p><p><b>(b)</b> For nonzero initial amplitude, divide by <span class=\"fl-inline\">A</span> and integrate from the initial time.</p><span class=\"fl-display\">\\ln\\left|\\frac{A(t)}{A_0}\\right|=-\\gamma t,</span><span class=\"fl-display\">A(t)=A_0 e^{-\\gamma t}.</span><p>The solution keeps its initial sign and also gives the zero solution if <span class=\"fl-inline\">A_0=0</span>.</p><p><b>(c)</b> The exponent must be dimensionless, so <span class=\"fl-inline\">\\gamma</span> has units of inverse time. In one time constant <span class=\"fl-inline\">\\tau=1/\\gamma</span>, the amplitude magnitude falls by the factor <span class=\"fl-inline\">1/e</span>.</p><p><b>(d)</b> One decay rate describes only the time dependence of a mode. To reconstruct a field, specify the quantity being measured, the spatial shape that obeys the boundary conditions and the initial weights and evolution of every other excited mode.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Test positive amplitude, test negative amplitude and identify the stable equilibrium.</li><li><b>(b)</b> Separate variables, integrate and impose the initial condition.</li><li><b>(c)</b> Check the exponent, identify the time constant and interpret the decay factor.</li><li><b>(d)</b> Name the spatial mode, state the role of the boundary and account for the remaining modes.</li></ul><p><b>Alternative approach.</b> A phase-line argument is acceptable for part (a).</p><p><b>Common errors.</b> Confusing one mode with the whole field, missing the negative exponent or assigning time units to <span class=\"fl-inline\">\\gamma</span>.</p>"
 },
 "FRQ-02": {
  "page": 37,
  "why": "<p><b>(a)</b> The slopes along <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> are constant. Draw equal arrows at several points, each four units right and three down.</p><span class=\"fl-display\">\\nabla T=(4,-3)\\,\\mathrm{K/m},\\quad |\\nabla T|=5\\,\\mathrm{K/m}.</span><p><b>(b)</b> At fixed <span class=\"fl-inline\">T=T_c</span>, the level curves obey <span class=\"fl-inline\">4x-3y=T_c-300</span> in the stated units. Each has slope <span class=\"fl-inline\">4/3</span>. Its tangent <span class=\"fl-inline\">(3,4)</span> has zero dot product with <span class=\"fl-inline\">(4,-3)</span>.</p><p><b>(c)</b> Fourier's law reverses the gradient and multiplies by the conductivity. The flow points left and up, from hotter to cooler material.</p><span class=\"fl-display\">\\mathbf h=-\\kappa\\nabla T=(-8,6)\\,\\mathrm{W/m^2}.</span><p><b>(d)</b> Project onto the normal to get <span class=\"fl-inline\">\\mathbf h\\cdot\\hat{\\mathbf x}=-8\\,\\mathrm{W/m^2}</span>. The negative sign indicates crossing toward negative <span class=\"fl-inline\">x</span>. The upward component runs tangent to the patch.</p>",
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
  "why": "<p><b>(a)</b> ∇ <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=</i> ∇ <i>(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)-</i> ∇ <i><sup>2</sup></i> <b><i>A</i></b>.</p><p>A strong response makes the role of <b>the curl-curl vector identity</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p><p><b>(b)</b> The divergence term vanishes and the Laplacian relation gives ∇ <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=k<sup>2</sup></i> <b><i>A</i></b>.</p><p>A strong response makes the role of <b>the curl-curl vector identity</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p><p><b>(c)</b> The field is an eigenfunction of the curl-curl operator with eigenvalue (<i>k<sup>2</sup></i>) under the stated constraints.</p><p>A strong response makes the role of <b>the curl-curl vector identity</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p><p><b>(d)</b> For (k=0), the curl-curl is zero, though <b><i>A</i></b> need not vanish.</p><p>A strong response makes the role of <b>the curl-curl vector identity</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant definition, 1 point for a correct setup tied to the curl-curl vector identity, and 1 point for the stated interpretation or units.</li><li><b>Part (b), 3 points:</b> 1 point for the governing relation, 1 point for correct algebra or geometry, and 1 point for a justified sign or orientation.</li><li><b>Part (c), 3 points:</b> 1 point for consistent substitution or comparison, 1 point for the correct result, and 1 point for a physical check using output type and limiting (k=0) behavior.</li><li><b>Part (d), 3 points:</b> 1 point for the new-condition prediction, 1 point for linking it to the original result, and 1 point for a concise limitation or assumption.</li></ul><p><b>Acceptable alternatives.</b> A component proof is acceptable but not required. Component methods, symmetry arguments, or an equivalent integral/differential route receive full credit when every orientation and assumption is declared. Small rounding differences are harmless.</p><p><b>Common errors.</b> Losing the minus sign, treating divergence as vector, or concluding zero eigenvalue forces zero field. Other frequent losses are treating a vector magnitude as a signed component, omitting the differential element, using a closed-surface theorem on an open surface without adding the missing piece, or reporting a memorized conclusion without connecting it to the stated geometry.</p><p><b>Reflection.</b> The durable idea is the curl-curl vector identity. The quickest independent audit is output type and limiting (k=0) behavior. If those two sentences remain true, a different coordinate system or computational route must lead to the same observable prediction.</p>"
 },
 "FRQ-17": {
  "page": 54,
  "why": "<p><b>(a)</b> The radial unit vector changes from point to point. Multiplying it by the radius gives the position vector, so the field extends smoothly to zero at the origin.</p><span class=\"fl-display\">\\mathbf A=A_0 r\\,\\hat{\\mathbf r}=A_0(x\\hat{\\mathbf x}+y\\hat{\\mathbf y}+z\\hat{\\mathbf z})</span><p><b>(b)</b> Across a small box, the change in the normal component on each pair of faces equals <span class=\"fl-inline\">A_0</span> times the separation of the faces. The three pairs contribute equally to flux per volume.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf A=\\partial_x(A_0x)+\\partial_y(A_0y)+\\partial_z(A_0z)=3A_0</span><p><b>(c)</b> A sphere of radius <span class=\"fl-inline\">r</span> has outward flux <span class=\"fl-inline\">4\\pi r^2 A_r</span>. For a thin shell, take the difference of the outer and inner fluxes and divide by its volume <span class=\"fl-inline\">4\\pi r^2\\,dr</span>. At <span class=\"fl-inline\">r&gt;0</span> this gives</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf A=\\frac1{r^2}\\frac{d}{dr}(r^2 A_0 r)=3A_0</span><p>The Cartesian calculation supplies the same value at <span class=\"fl-inline\">r=0</span>.</p><p><b>(d)</b> Differentiating only <span class=\"fl-inline\">A_r</span> gives <span class=\"fl-inline\">A_0</span>. The outward area also increases. Applying the product rule adds <span class=\"fl-inline\">2A_r/r=2A_0</span>. As a check, dividing a sphere’s flux by its enclosed volume gives <span class=\"fl-inline\">3A_0</span> for every radius.</p>",
  "review": "<p><b>(a) 3 points.</b> Identify the position vector and give all three components.</p><p><b>(b) 3 points.</b> Take one matching component derivative per axis and sum them.</p><p><b>(c) 3 points.</b> Include the spherical area factor, differentiate <span class=\"fl-inline\">A_0r^3</span>, and compare with the Cartesian value. A flux balance on a shell is equivalent.</p><p><b>(d) 3 points.</b> Identify the missed term <span class=\"fl-inline\">2A_r/r</span>, evaluate it, and explain the change in area or direction of the radial basis.</p>"
 },
 "FRQ-18": {
  "page": 55,
  "why": "<p><b>(a)</b> ∇ <i>·</i> <b><i>A</i></b> <i>=r<sup>−2</sup>d(r<sup>2</sup>C/r<sup>2</sup>)/dr=0</i> for (r&gt;0).</p><p>A strong response makes the role of <b>distinguishing a regular-domain derivative from an enclosing integral</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p><p><b>(b)</b> Flux is <i>(C/r<sup>2</sup>)(4π r<sup>2</sup>)=4π C</i>.</p><p>A strong response makes the role of <b>distinguishing a regular-domain derivative from an enclosing integral</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p><p><b>(c)</b> The origin is singular and excluded from the pointwise calculation; the nonzero enclosing flux records a concentrated source there.</p><p>A strong response makes the role of <b>distinguishing a regular-domain derivative from an enclosing integral</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p><p><b>(d)</b> A sufficiently small sphere wholly away from the origin encloses no singularity and has zero net flux to leading exact theorem behavior.</p><p>A strong response makes the role of <b>distinguishing a regular-domain derivative from an enclosing integral</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant definition, 1 point for a correct setup tied to distinguishing a regular-domain derivative from an enclosing integral, and 1 point for the stated interpretation or units.</li><li><b>Part (b), 3 points:</b> 1 point for the governing relation, 1 point for correct algebra or geometry, and 1 point for a justified sign or orientation.</li><li><b>Part (c), 3 points:</b> 1 point for consistent substitution or comparison, 1 point for the correct result, and 1 point for a physical check using constant spherical flux and excluded origin.</li><li><b>Part (d), 3 points:</b> 1 point for the new-condition prediction, 1 point for linking it to the original result, and 1 point for a concise limitation or assumption.</li></ul><p><b>Acceptable alternatives.</b> A delta-function source may be mentioned but is not required. Component methods, symmetry arguments, or an equivalent integral/differential route receive full credit when every orientation and assumption is declared. Small rounding differences are harmless.</p><p><b>Common errors.</b> Calling the results contradictory, applying the derivative at the origin, or predicting radius-dependent centered flux. Other frequent losses are treating a vector magnitude as a signed component, omitting the differential element, using a closed-surface theorem on an open surface without adding the missing piece, or reporting a memorized conclusion without connecting it to the stated geometry.</p><p><b>Reflection.</b> The durable idea is distinguishing a regular-domain derivative from an enclosing integral. The quickest independent audit is constant spherical flux and excluded origin. If those two sentences remain true, a different coordinate system or computational route must lead to the same observable prediction.</p>"
 },
 "FRQ-19": {
  "page": 56,
  "why": "<p><b>(a)</b> ∇ <i>T</i> has <i>K m<sup>−1</sup></i>.</p><p>A strong response makes the role of <b>units as a check on spatial differential equations</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p><p><b>(b)</b> <i>κ</i> ∇ <i>T</i> gives <i>W m<sup>−1</sup>K<sup>−1</sup>K m<sup>−1</sup>=W m<sup>−2</sup></i>, matching <b><i>h</i></b>.</p><p>A strong response makes the role of <b>units as a check on spatial differential equations</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p><p><b>(c)</b> Divergence adds inverse length, giving <i>W m<sup>−3</sup></i>, a volumetric power density.</p><p>A strong response makes the role of <b>units as a check on spatial differential equations</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p><p><b>(d)</b> <i>D</i> ∇ <i><sup>2</sup>T</i> gives <i>m<sup>2</sup> s<sup>−1</sup>K m<sup>−2</sup>=K s<sup>−1</sup></i>, matching <i>∂<sub>t</sub>T</i>.</p><p>A strong response makes the role of <b>units as a check on spatial differential equations</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant definition, 1 point for a correct setup tied to units as a check on spatial differential equations, and 1 point for the stated interpretation or units.</li><li><b>Part (b), 3 points:</b> 1 point for the governing relation, 1 point for correct algebra or geometry, and 1 point for a justified sign or orientation.</li><li><b>Part (c), 3 points:</b> 1 point for consistent substitution or comparison, 1 point for the correct result, and 1 point for a physical check using matching every term to kelvins per second or power density.</li><li><b>Part (d), 3 points:</b> 1 point for the new-condition prediction, 1 point for linking it to the original result, and 1 point for a concise limitation or assumption.</li></ul><p><b>Acceptable alternatives.</b> Base SI-unit reduction is acceptable. Component methods, symmetry arguments, or an equivalent integral/differential route receive full credit when every orientation and assumption is declared. Small rounding differences are harmless.</p><p><b>Common errors.</b> Multiplying by length for a derivative, confusing areal and volumetric density, or assigning <i>D</i> inverse-time units. Other frequent losses are treating a vector magnitude as a signed component, omitting the differential element, using a closed-surface theorem on an open surface without adding the missing piece, or reporting a memorized conclusion without connecting it to the stated geometry.</p><p><b>Reflection.</b> The durable idea is units as a check on spatial differential equations. The quickest independent audit is matching every term to kelvins per second or power density. If those two sentences remain true, a different coordinate system or computational route must lead to the same observable prediction.</p>"
 },
 "FRQ-20": {
  "page": 57,
  "why": "<p><b>(a)</b> Steady conduction gives <b><i>h</i></b> <i>=-κ</i> ∇ <i>T</i> and ∇ <i>·</i> <b><i>h</i></b> <i>=0</i>, hence ∇ <i><sup>2</sup>T=0</i>.</p><p>A strong response makes the role of <b>using equations, boundaries, conservation, and qualitative checks together</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p><p><b>(b)</b> A nonconstant harmonic temperature cannot sustain a strict isolated interior maximum without a source or violated assumption; the prediction is suspicious.</p><p>A strong response makes the role of <b>using equations, boundaries, conservation, and qualitative checks together</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p><p><b>(c)</b> Insulation gives <b><i>h</i></b> <i>·n̂=0</i> on the boundary, so total outward heat flux is zero and total thermal energy is conserved in the time-dependent approach.</p><p>A strong response makes the role of <b>using equations, boundaries, conservation, and qualitative checks together</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p><p><b>(d)</b> Check mesh convergence, discrete energy balance, boundary-normal flux, Laplacian residual, units, and whether a hidden source or variable property entered.</p><p>A strong response makes the role of <b>using equations, boundaries, conservation, and qualitative checks together</b> visible here. It does not merely quote a formula: it identifies the path, surface, volume, source, or coordinate operation to which the formula applies. A sign is meaningful only after the positive direction or orientation has been named, and a numerical result is complete only with units and a scale check.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the relevant definition, 1 point for a correct setup tied to using equations, boundaries, conservation, and qualitative checks together, and 1 point for the stated interpretation or units.</li><li><b>Part (b), 3 points:</b> 1 point for the governing relation, 1 point for correct algebra or geometry, and 1 point for a justified sign or orientation.</li><li><b>Part (c), 3 points:</b> 1 point for consistent substitution or comparison, 1 point for the correct result, and 1 point for a physical check using maximum principle and total-energy balance.</li><li><b>Part (d), 3 points:</b> 1 point for the new-condition prediction, 1 point for linking it to the original result, and 1 point for a concise limitation or assumption.</li></ul><p><b>Acceptable alternatives.</b> Any two substantive checks earn full credit. Component methods, symmetry arguments, or an equivalent integral/differential route receive full credit when every orientation and assumption is declared. Small rounding differences are harmless.</p><p><b>Common errors.</b> Trusting a smooth-looking plot over conservation, equating insulated with fixed temperature, or omitting source/boundary assumptions. Other frequent losses are treating a vector magnitude as a signed component, omitting the differential element, using a closed-surface theorem on an open surface without adding the missing piece, or reporting a memorized conclusion without connecting it to the stated geometry.</p><p><b>Reflection.</b> The durable idea is using equations, boundaries, conservation, and qualitative checks together. The quickest independent audit is maximum principle and total-energy balance. If those two sentences remain true, a different coordinate system or computational route must lead to the same observable prediction.</p>"
 }
});
