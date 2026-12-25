Feynman.add('2-02', 'lessons', [
 {
  "id": "1",
  "title": "Understanding physics",
  "page": 5,
  "groups": [
   {
    "body": "<p>Two metal rods start out warm. Cold clamps keep the ends of the first rod at room temperature. The ends of the second rod are insulated. The same heat equation governs both rods, yet one can lose energy through the ends and the other cannot. Predicting the outcome starts with knowing what is free to change and what is held fixed.</p>"
   },
   {
    "heading": "What a field equation can tell you",
    "kind": "part",
    "body": "<p>At any interior point the equation relates rates of change to nearby values of the field. The heat equation for a uniform rod without sources is</p><span class=\"fl-display\">\\frac{\\partial T}{\\partial t}=D\\frac{\\partial^2T}{\\partial x^2},\\qquad D&gt;0.</span><p>Near a smooth, sharply curved temperature maximum the curvature is negative, so that part cools. At a minimum with positive curvature the temperature rises. This sign test predicts smoothing before any initial profile has been specified.</p>"
   },
   {
    "body": "<p>The local law alone permits every temperature profile linear in <span class=\"fl-inline\">x</span> as a steady solution. To pick one, specify the end conditions. Equal cold clamps give a constant final temperature equal to the clamp temperature. Insulated ends impose zero slope instead. The final constant in that case follows from the initial energy because no heat escapes.</p><p>For an evolving field also give the initial distribution and any sources. Ask which quantities can be conserved, which disturbances decay or spread, and whether the law can produce oscillations. A first-order relaxation law and a second-order oscillator lead to very different predictions even when both have the same equilibrium.</p>",
    "heading": "Selecting the physical solution"
   },
   {
    "body": "<p>A contour plot shows where a scalar changes rapidly. A field-line sketch shows the direction of a vector. A circuit analogy can expose a conserved current and a small box can expose a local imbalance. Each picture leaves something out. Two drawings can use very different numbers of field lines for exactly the same field. A calibration is needed before line spacing gives numerical values.</p>",
    "heading": "Testing a physical picture"
   },
   {
    "body": "<p>List the unknown field, sources, material constants and imposed data. Mark a characteristic length and time. Use symmetry to predict a zero component or the sign of a change. After solving, test one limit. For the insulated rod, any proposed solution whose mean temperature drifts must be checked for a missing source, a boundary error or a faulty approximation.</p>",
    "heading": "A prediction to make before calculating",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An amplitude satisfies <span class=\"fl-inline\">dA/dt=-A/\\tau</span> with <span class=\"fl-inline\">\\tau&gt;0</span>. Predict the direction of change, equilibrium and time scale before solving. Take <span class=\"fl-inline\">A(0)=A_0</span>.</p><p><b>Solution.</b> A positive amplitude has negative slope, while a negative amplitude has positive slope. Both approach the stable equilibrium <span class=\"fl-inline\">A=0</span>. The ratio of <span class=\"fl-inline\">|A|</span> to the magnitude of its slope is <span class=\"fl-inline\">\\tau</span>, so this constant must have units of time.</p><p>For <span class=\"fl-inline\">A_0\\ne0</span>, divide by <span class=\"fl-inline\">A</span> and integrate. The sign stays fixed.</p><span class=\"fl-display\">\\ln\\left|\\frac{A(t)}{A_0}\\right|=-\\frac{t}{\\tau},\\qquad A(t)=A_0e^{-t/\\tau}.</span><p>At <span class=\"fl-inline\">t=\\tau</span> the amplitude is <span class=\"fl-inline\">A_0/e</span>. The formula includes the special solution <span class=\"fl-inline\">A_0=0</span> even though dividing by <span class=\"fl-inline\">A</span> excluded it from the integration.</p>",
    "heading": "Worked Example 1 - Reading a decay equation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A temperature feature of width <span class=\"fl-inline\">L</span> evolves with thermal diffusivity <span class=\"fl-inline\">D</span> measured in <span class=\"fl-inline\">\\mathrm{m^2/s}</span>. Estimate the time required for appreciable spreading.</p><p><b>Solution.</b> Over an interval of size <span class=\"fl-inline\">L</span>, a variation <span class=\"fl-inline\">\\Delta T</span> gives a typical second spatial derivative of order <span class=\"fl-inline\">\\Delta T/L^2</span>. If it changes appreciably in time <span class=\"fl-inline\">t_d</span>, the time derivative is of order <span class=\"fl-inline\">\\Delta T/t_d</span>. The heat equation balances these scales.</p><span class=\"fl-display\">\\frac{\\Delta T}{t_d}\\sim D\\frac{\\Delta T}{L^2},\\qquad t_d\\sim\\frac{L^2}{D}.</span><p>The units reduce to seconds. A feature twice as wide evolves on a time scale about four times as long. This sets a useful scale for choosing observation times. The numerical coefficient depends on the shape and boundary conditions.</p>",
    "heading": "Worked Example 2 - Scaling before solving diffusion",
    "kind": "example"
   },
   {
    "body": "<p>If two different boundary conditions are applied to the same differential equation, must the solutions be the same?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The law fixes local relations, while boundary and initial data select a particular solution. Ignoring those data confuses an equation with a fully posed physical problem.</p>"
   },
   {
    "body": "<p>A sign or scale prediction is useful because an experiment can contradict it. When a calculation disagrees with the prediction, test the algebra, the assumed boundary conditions and the physical picture separately. An exact solution for a clamped rod still describes the wrong experiment if the ends are insulated.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-02T-07-12.webp\" alt=\"Scalar Vector Fields · + · direction is tangent; density represents magnitude\"></button><figcaption>Scalar contours and vector arrows show complementary field information and physical questions.</figcaption></figure>",
    "heading": "Checking an approximation",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "2",
  "title": "Scalar and vector fields-T and h",
  "page": 7,
  "groups": [
   {
    "body": "<p>Place a thermometer at a point in a solid. It gives one number <span class=\"fl-inline\">T</span>, independent of how you orient your coordinate axes. Now ask how rapidly heat crosses a small plane through the same point. Rotating the plane can change the answer even if the temperature field stays the same. Predicting that reading requires a vector, the heat flux <span class=\"fl-inline\">\\mathbf h</span>.</p>"
   },
   {
    "heading": "A number and an arrow at each point",
    "kind": "part",
    "body": "<p>Temperature is a scalar field <span class=\"fl-inline\">T(x,y,z)</span>. Rotating the coordinate axes changes the labels of a point and the formula used to locate it, yet the thermometer reading there stays fixed. Heat flux is measured in watts per square metre. Its arrow points along energy transport and its components change under a rotation of the axes.</p>"
   },
   {
    "body": "<p>An isothermal surface joins points with the same temperature. On a flat map it appears as a contour. Walking along a smooth contour changes no temperature to first order. Crossing the contours at right angles gives the quickest change. For equally spaced temperature values, closely packed contours indicate a steeper slope.</p>",
    "heading": "Reading a temperature map"
   },
   {
    "body": "<p>Choose a normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span> to define the positive side. Imagine a small area <span class=\"fl-inline\">\\Delta a</span> tilted at angle <span class=\"fl-inline\">\\theta</span> between its normal and the heat-flow direction. Only its projected area <span class=\"fl-inline\">\\Delta a\\cos\\theta</span> faces the flow. For a uniform field on the patch,</p><span class=\"fl-display\">\\frac{1}{\\Delta a}\\frac{dQ}{dt}=\\mathbf h\\cdot\\hat{\\mathbf n}=|\\mathbf h|\\cos\\theta.</span><p>A perpendicular face collects the full rate per area. A plane parallel to the flow collects zero. Flipping the normal changes the sign assigned to the same physical transfer.</p>",
    "heading": "How much heat passes through a patch?"
   },
   {
    "body": "<p>Draw the arrow and the chosen normal at each point. The component <span class=\"fl-inline\">h_x</span> measures the signed flow density for a face pointing in the positive <span class=\"fl-inline\">x</span> direction. A curved surface generally has different normals from patch to patch. Add the local contributions to obtain</p><span class=\"fl-display\">\\frac{dQ}{dt}=\\int_S\\mathbf h\\cdot\\hat{\\mathbf n}\\,da.</span><p>The units are watts. A uniform normal component can be taken outside this integral, leaving the area as a multiplier.</p>",
    "heading": "From one face to a curved surface",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A uniform heat flux <span class=\"fl-inline\">\\mathbf h=600\\hat{\\mathbf x}\\,\\mathrm{W/m^2}</span> crosses a patch of area <span class=\"fl-inline\">0.020\\,\\mathrm{m^2}</span> with unit normal <span class=\"fl-inline\">(\\hat{\\mathbf x}+\\hat{\\mathbf y})/\\sqrt2</span>. Find the signed power.</p><p><b>Solution.</b> Only the <span class=\"fl-inline\">x</span> component of the normal contributes to the dot product. It is positive and equal to <span class=\"fl-inline\">1/\\sqrt2</span>, so the normal heat flux is <span class=\"fl-inline\">600/\\sqrt2</span> watts per square metre.</p><span class=\"fl-display\">\\frac{dQ}{dt}=(\\mathbf h\\cdot\\hat{\\mathbf n})\\,\\Delta a=\\frac{600}{\\sqrt2}(0.020)\\,\\mathrm W\\simeq8.49\\,\\mathrm W.</span><p>Turning the patch to face the flow directly would raise this to <span class=\"fl-inline\">12\\,\\mathrm W</span>. Reversing the normal on the original patch gives <span class=\"fl-inline\">-8.49\\,\\mathrm W</span> without changing the physical transfer.</p>",
    "heading": "Worked Example 3 - Oblique heat-flow measurement",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two temperature maps have contour intervals of <span class=\"fl-inline\">5\\,\\mathrm K</span>. In region A the contours are <span class=\"fl-inline\">1\\,\\mathrm{cm}</span> apart and in B they are <span class=\"fl-inline\">4\\,\\mathrm{cm}</span> apart, measured across the contours. Compare their gradient magnitudes.</p><p><b>Solution.</b> Estimate the rate of change in the direction perpendicular to the contours, using metres for both distances.</p><span class=\"fl-display\">|\\nabla T|_A\\simeq\\frac{5}{0.01}\\,\\mathrm{K/m}=500\\,\\mathrm{K/m},</span><span class=\"fl-display\">|\\nabla T|_B\\simeq\\frac{5}{0.04}\\,\\mathrm{K/m}=125\\,\\mathrm{K/m}.</span><p>Region A is about four times as steep. The distance ratio works because both maps use the same temperature interval. For different intervals you would need to compare both differences per unit distance.</p>",
    "heading": "Worked Example 4 - Reading contour spacing",
    "kind": "example"
   },
   {
    "body": "<p>Is heat-flow density a velocity?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It has units of power per area and represents energy transport rate density. A material may be stationary while conducting heat.</p>"
   },
   {
    "body": "<p>A negative <span class=\"fl-inline\">h_x</span> tells you the direction of energy transport through a face whose positive normal is <span class=\"fl-inline\">+\\hat{\\mathbf x}</span>. A plane with a different orientation can have a positive or zero reading in the very same field. The normal belongs to the measurement you choose.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-02T-09-14.webp\" alt=\"Gradient Contours · steepest increase · position\"></button><figcaption>Gradient arrows cross scalar contours normally and point toward fastest increase.</figcaption></figure>",
    "heading": "Interpreting a component",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "3",
  "title": "Derivatives of fields-the gradient",
  "page": 9,
  "groups": [
   {
    "body": "<p>Suppose you know how fast temperature increases to the east, north and straight up. Can you predict the change along a tilted direction? For a short step in a smooth field, add the effects of its three coordinate displacements. The vector that makes this possible is the <b>gradient</b>.</p>"
   },
   {
    "heading": "Combining the three partial derivatives",
    "kind": "part",
    "body": "<p>Hold <span class=\"fl-inline\">y,z</span> fixed while varying <span class=\"fl-inline\">x</span> to measure <span class=\"fl-inline\">\\partial_x T</span>. Repeat for the other axes. A small displacement produces the first-order change</p><span class=\"fl-display\">dT=\\partial_x T\\,dx+\\partial_y T\\,dy+\\partial_z T\\,dz.</span><p>This is a dot product <span class=\"fl-inline\">dT=\\nabla T\\cdot d\\mathbf r</span> if we assemble the slopes into the vector</p><span class=\"fl-display\">\\nabla T=\\hat{\\mathbf x}\\,\\partial_x T+\\hat{\\mathbf y}\\,\\partial_y T+\\hat{\\mathbf z}\\,\\partial_z T.</span><p>The omitted terms in a finite-step estimate are second order or smaller for a twice continuously differentiable field. Halving the step then typically reduces the leading absolute error by a factor of four.</p>"
   },
   {
    "body": "<p>Travel a distance <span class=\"fl-inline\">ds</span> along a unit vector <span class=\"fl-inline\">\\hat{\\mathbf s}</span>. Substitution of <span class=\"fl-inline\">d\\mathbf r=\\hat{\\mathbf s}\\,ds</span> gives the slope per unit distance.</p><span class=\"fl-display\">\\frac{dT}{ds}=\\nabla T\\cdot\\hat{\\mathbf s}=|\\nabla T|\\cos\\theta.</span><p>The largest slope occurs when the direction agrees with the gradient. Walking in the opposite direction gives the steepest descent. If the gradient vanishes, every first-order directional slope is zero. Second derivatives may then distinguish a maximum, minimum or saddle.</p>",
    "heading": "Slopes in a chosen direction"
   },
   {
    "body": "<p>A small tangent step along a level surface leaves <span class=\"fl-inline\">T</span> unchanged. Its dot product with <span class=\"fl-inline\">\\nabla T</span> must vanish. A nonzero gradient is therefore normal to every tangent direction at a regular point. It points toward rising temperature. In an isotropic conductor with positive thermal conductivity <span class=\"fl-inline\">\\kappa</span>, Fourier’s law <span class=\"fl-inline\">\\mathbf h=-\\kappa\\nabla T</span> gives heat flow in the opposite direction.</p>",
    "heading": "Why the gradient crosses a contour at right angles"
   },
   {
    "body": "<p>Differentiate before substituting coordinates. At the requested point, assemble the gradient and normalize the direction vector before taking the dot product. The answer is in kelvins per metre. Its absolute value cannot exceed the gradient magnitude. If it does, check the normalization and units first.</p>",
    "heading": "Computing a measured slope",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">T=x^2+2xy+3z</span>, find the gradient at <span class=\"fl-inline\">(1,-1,2)</span> and predict the first-order change during a small displacement.</p><p><b>Solution.</b> Differentiate one coordinate at a time. The cross term <span class=\"fl-inline\">2xy</span> contributes <span class=\"fl-inline\">2y</span> to the <span class=\"fl-inline\">x</span> derivative and <span class=\"fl-inline\">2x</span> to the <span class=\"fl-inline\">y</span> derivative. The linear term has constant <span class=\"fl-inline\">z</span> derivative.</p><span class=\"fl-display\">\\nabla T=(2x+2y,2x,3).</span><p>At the specified point the <span class=\"fl-inline\">x</span> terms cancel, giving <span class=\"fl-inline\">(0,2,3)</span>. A small displacement changes the value by <span class=\"fl-inline\">dT=2\\,dy+3\\,dz</span> to first order. A step of size <span class=\"fl-inline\">h</span> purely along <span class=\"fl-inline\">x</span> produces only the second-order change <span class=\"fl-inline\">h^2</span> there.</p>",
    "heading": "Worked Example 5 - Polynomial gradient",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At a point <span class=\"fl-inline\">\\nabla T=(6,-2)\\,\\mathrm{K/m}</span>. Find the rate of change per metre along the direction <span class=\"fl-inline\">(3,4)</span>.</p><p><b>Solution.</b> The direction vector has length five. Divide by this length to obtain the unit vector <span class=\"fl-inline\">(3/5,4/5)</span>. Project the gradient onto it.</p><span class=\"fl-display\">\\frac{dT}{ds}=\\left(6\\frac35-2\\frac45\\right)\\mathrm{K/m}=2.0\\,\\mathrm{K/m}.</span><p>The positive <span class=\"fl-inline\">y</span> step takes us toward lower temperature in that component, partly offsetting the <span class=\"fl-inline\">x</span> gain. The result is smaller than <span class=\"fl-inline\">|\\nabla T|=\\sqrt{40}\\,\\mathrm{K/m}</span> as every projection must be.</p>",
    "heading": "Worked Example 6 - Directional slope",
    "kind": "example"
   },
   {
    "body": "<p>Could a nonzero gradient be tangent to a contour of the same scalar field?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No, not at a smooth regular point. Motion tangent to a contour produces zero first-order scalar change, so the tangent is perpendicular to the gradient.</p>"
   },
   {
    "body": "<p>The gradient belongs to the temperature map and points toward larger <span class=\"fl-inline\">T</span>. The conductivity is a positive material property. The minus sign in Fourier’s law describes the observed transfer of heat toward lower temperatures. It comes from the material law, independently of how the gradient was calculated.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-02T-11-20.webp\" alt=\"Nabla Operations Tree · Nabla · input · Operations · relation · Tree · prediction · define the system, apply the field law, then test a limit\"></button><figcaption>The nabla operator produces gradient, divergence, curl, and Laplacian with different outputs.</figcaption></figure>",
    "heading": "What the minus sign means",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "4",
  "title": "The operator ∇",
  "page": 11,
  "groups": [
   {
    "body": "<p>The same three spatial derivatives appear repeatedly in expressions for fields. In a fixed Cartesian basis it is convenient to group them in the differential operator called nabla, or del.</p><span class=\"fl-display\">\\nabla=\\hat{\\mathbf x}\\,\\partial_x+\\hat{\\mathbf y}\\,\\partial_y+\\hat{\\mathbf z}\\,\\partial_z.</span><p>Applying it to a scalar gives a gradient. Taking its dot or cross product with a vector field gives a divergence or a curl. In every case identify the field on which the derivatives act.</p>"
   },
   {
    "heading": "Distinguishing an operator from its result",
    "kind": "part",
    "body": "<p>At a point, <span class=\"fl-inline\">\\nabla T</span> gives three numbers once the temperature is known. In <span class=\"fl-inline\">T\\nabla</span>, multiplication by <span class=\"fl-inline\">T</span> waits for the derivatives of a following field. Apply both possible orderings to a test function <span class=\"fl-inline\">f</span> and the difference becomes measurable.</p>"
   },
   {
    "body": "<p>In the <span class=\"fl-inline\">x</span> direction, changing position can change either factor. To first order the total change in <span class=\"fl-inline\">Tf</span> is <span class=\"fl-inline\">T\\,df+f\\,dT</span>. The same reasoning holds in all three directions.</p><span class=\"fl-display\">\\nabla(Tf)=T\\nabla f+f\\nabla T.</span><p>If <span class=\"fl-inline\">T</span> is spatially uniform, its gradient vanishes and <span class=\"fl-inline\">T</span> can pass through the derivative. For a varying <span class=\"fl-inline\">T</span>, doing this silently discards the second term.</p>",
    "heading": "Differentiating a product"
   },
   {
    "body": "<p>The physical change <span class=\"fl-inline\">dT</span> for a given small displacement is independent of how the axes are rotated. The components of <span class=\"fl-inline\">\\nabla T</span> must rotate together with those of <span class=\"fl-inline\">d\\mathbf r</span> to keep their dot product fixed. In fact, the derivative along any new axis is the projection onto that axis. This also explains why divergence is a scalar and curl transforms as a vector under proper rotations.</p>",
    "heading": "Rotating the axes"
   },
   {
    "body": "<p>Put parentheses around the operand. Expand one component before moving a factor across a derivative. Apply the product rule, then evaluate the resulting fields at the desired point. In cylindrical or spherical coordinates even the unit vectors can vary with position. For example, the distance swept by a small azimuthal change is <span class=\"fl-inline\">r\\,d\\phi</span> at cylindrical radius <span class=\"fl-inline\">r</span>, so the slope per length is <span class=\"fl-inline\">(1/r)\\partial_\\phi T</span>.</p>",
    "heading": "Using the notation safely",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> In one dimension let <span class=\"fl-inline\">T=x^2</span> and <span class=\"fl-inline\">f=x^3</span>. Compare <span class=\"fl-inline\">T(df/dx)</span> with <span class=\"fl-inline\">d(Tf)/dx</span>.</p><p><b>Solution.</b> Taking the derivative of <span class=\"fl-inline\">f</span> first gives <span class=\"fl-inline\">3x^2</span> and multiplying by <span class=\"fl-inline\">T</span> gives <span class=\"fl-inline\">3x^4</span>. Forming the product first gives <span class=\"fl-inline\">Tf=x^5</span>, whose derivative is <span class=\"fl-inline\">5x^4</span>. The difference has a definite origin.</p><span class=\"fl-display\">\\frac{d(Tf)}{dx}-T\\frac{df}{dx}=f\\frac{dT}{dx}=2x^4.</span><p>The extra term measures the spatial change of the coefficient. If <span class=\"fl-inline\">T</span> were constant the two orderings would agree for every <span class=\"fl-inline\">f</span>.</p>",
    "heading": "Worked Example 7 - Order matters",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A field has <span class=\"fl-inline\">\\nabla T=5\\hat{\\mathbf x}\\,\\mathrm{K/m}</span>. The rotated axis is <span class=\"fl-inline\">\\hat{\\mathbf x}'=(\\hat{\\mathbf x}+\\hat{\\mathbf y})/\\sqrt2</span>. Find the derivative along <span class=\"fl-inline\">x'</span>.</p><p><b>Solution.</b> A unit step along the new axis advances <span class=\"fl-inline\">1/\\sqrt2</span> units along the old <span class=\"fl-inline\">x</span> direction. Only this component contributes to the change of temperature.</p><span class=\"fl-display\">\\frac{\\partial T}{\\partial x'}=\\nabla T\\cdot\\hat{\\mathbf x}'=\\frac5{\\sqrt2}\\,\\mathrm{K/m}.</span><p>Choose <span class=\"fl-inline\">\\hat{\\mathbf y}'=(-\\hat{\\mathbf x}+\\hat{\\mathbf y})/\\sqrt2</span>. The other slope is <span class=\"fl-inline\">-5/\\sqrt2</span> in the same units. The squared components sum to <span class=\"fl-inline\">25\\,\\mathrm{K^2/m^2}</span>, confirming that the gradient length is unchanged.</p>",
    "heading": "Worked Example 8 - Rotated directional derivative",
    "kind": "example"
   },
   {
    "body": "<p>Why does <i>T</i> ∇ not mean the same thing as ∇ <i>T</i>?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The first is a scalar times an unsatisfied differential operator; the second is the result of differentiating (T). If another field follows, product rules make the ordering difference observable.</p>"
   },
   {
    "body": "<p>The resemblance of ∇ to a vector licenses useful notation, not every step of ordinary vector algebra. It cannot be canceled like a number, and its placement relative to variable coefficients cannot be changed without tracking what it differentiates.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "5",
  "title": "Operations with ∇",
  "page": 13,
  "groups": [
   {
    "body": "<p>Release a tiny marked blob in a flowing liquid. Does its volume grow? Does it spin? Even if the two motions occur together, they can be measured independently. The <b>divergence</b> of the velocity field gives the fractional volume growth rate. Half its <b>curl</b> gives the local angular velocity of the rigid rotation part of the motion.</p>"
   },
   {
    "heading": "What the dot and cross operations measure",
    "kind": "part",
    "body": "<p>For a general smooth vector field <span class=\"fl-inline\">\\mathbf A</span>, the dot operation <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A</span> yields one scalar. The cross operation <span class=\"fl-inline\">\\nabla\\times\\mathbf A</span> yields an axial vector. Both have units of field divided by distance. They sample different entries in the array of component derivatives.</p>"
   },
   {
    "body": "<p>Through faces perpendicular to <span class=\"fl-inline\">x</span>, the leading difference in outward and inward flux is the change in <span class=\"fl-inline\">A_x</span> across the box multiplied by the face area. Divide by volume and shrink the box. The result is <span class=\"fl-inline\">\\partial_x A_x</span>. The other two face pairs give</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf A=\\partial_x A_x+\\partial_y A_y+\\partial_z A_z.</span><p>A positive result means net local outflow and a negative one means net inflow. In an incompressible flow the volume of each moving fluid element is constant, so the velocity divergence vanishes.</p>",
    "heading": "Divergence from a small box"
   },
   {
    "body": "<p>Walk around a small rectangle in the <span class=\"fl-inline\">xy</span> plane counterclockwise as viewed from <span class=\"fl-inline\">+z</span>. The right and left edges sample the change of <span class=\"fl-inline\">A_y</span> with <span class=\"fl-inline\">x</span>. The bottom and top edges sample the opposite of the change of <span class=\"fl-inline\">A_x</span> with <span class=\"fl-inline\">y</span>. Dividing the circulation by area and taking the small-loop limit gives the <span class=\"fl-inline\">z</span> component of curl. Arrange the other two planes in cyclic order.</p><span class=\"fl-display\">\\begin{aligned}(\\nabla\\times\\mathbf A)_x&amp;=\\partial_y A_z-\\partial_z A_y,\\\\(\\nabla\\times\\mathbf A)_y&amp;=\\partial_z A_x-\\partial_x A_z,\\\\(\\nabla\\times\\mathbf A)_z&amp;=\\partial_x A_y-\\partial_y A_x.\\end{aligned}</span><p>The right-hand convention relates the direction around each loop to its positive normal. For fluid velocity, a small freely rotating paddle wheel probes the rotational part of this local motion.</p>",
    "heading": "Curl from a small loop"
   },
   {
    "body": "<p>Begin with the requested output. Net outflow calls for derivatives of each component along its own axis. Rotation about <span class=\"fl-inline\">z</span> calls for the two cross derivatives in the <span class=\"fl-inline\">xy</span> plane. Include the minus sign, then repeat in cyclic order. For a spatially uniform field every derivative gives zero, even if the field itself is large.</p>",
    "heading": "A component check",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find the divergence and curl of the linear field <span class=\"fl-inline\">\\mathbf A=(2x,-y,4z)</span>.</p><p><b>Solution.</b> Differentiate each component along its own axis to obtain the signed flux imbalance. The <span class=\"fl-inline\">y</span> direction contributes a contraction and the other two directions contribute expansion.</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf A=2-1+4=5.</span><p>For the curl, every derivative is taken along a different axis from its component. Here those derivatives are all zero, so <span class=\"fl-inline\">\\nabla\\times\\mathbf A=\\mathbf0</span>. The field has uniform net source strength with no local circulation density.</p>",
    "heading": "Worked Example 9 - Source-like linear field",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Let <span class=\"fl-inline\">\\mathbf v=\\boldsymbol\\Omega\\times\\mathbf r</span> with constant <span class=\"fl-inline\">\\boldsymbol\\Omega=\\Omega\\hat{\\mathbf z}</span>. Find the divergence and curl of this rigid rotation.</p><p><b>Solution.</b> Expand the cross product to obtain <span class=\"fl-inline\">\\mathbf v=(-\\Omega y,\\Omega x,0)</span>. Neither horizontal component varies along its own axis, so <span class=\"fl-inline\">\\nabla\\cdot\\mathbf v=0</span>. The two cross derivatives add in the curl.</p><span class=\"fl-display\">(\\nabla\\times\\mathbf v)_z=\\Omega-(-\\Omega)=2\\Omega.</span><p>The other components vanish. A small paddle wheel rotates with angular velocity <span class=\"fl-inline\">\\Omega\\hat{\\mathbf z}</span>, half the curl. A circle of radius <span class=\"fl-inline\">r</span> gives the same check. Its circulation is <span class=\"fl-inline\">2\\pi r(\\Omega r)</span>, and dividing by <span class=\"fl-inline\">\\pi r^2</span> gives <span class=\"fl-inline\">2\\Omega</span> with units of inverse time.</p>",
    "heading": "Worked Example 10 - Rigid rotation",
    "kind": "example"
   },
   {
    "body": "<p>Can a field have zero divergence and nonzero curl at the same point?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Rigid rotation is the standard example: no net flow leaves a tiny volume, but there is definite local circulation.</p>"
   },
   {
    "body": "<p>A circular flow with speed proportional to <span class=\"fl-inline\">1/r</span> has zero local curl away from its central axis, even though its streamlines are circles. A rigid rotation has circular streamlines too, but its speed grows with <span class=\"fl-inline\">r</span> and its curl is nonzero. The velocity differences across a small patch decide whether it spins. Similarly, a radial inverse-square field has zero divergence away from its singular source despite changing magnitude with radius.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-02T-15-13.webp\" alt=\"Divergence Source Sink · + · direction is tangent; density represents magnitude\"></button><figcaption>Tiny boxes distinguish positive divergence, negative divergence, and balanced through-flow.</figcaption></figure>",
    "heading": "Curved streamlines can have zero curl",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "6",
  "title": "The differential equation of heat flow",
  "page": 15,
  "groups": [
   {
    "body": "<p>A rod can carry a steady heat current for hours while a thermometer halfway along it never changes. The thermometer responds to the difference between energy arriving and energy leaving. One spatial derivative gives the heat flux, and a second determines how the flux changes across a small region.</p>"
   },
   {
    "heading": "How a temperature difference drives heat",
    "kind": "part",
    "body": "<p>In an isotropic conductor with positive conductivity <span class=\"fl-inline\">\\kappa</span>, Fourier’s law is</p><span class=\"fl-display\">\\mathbf h=-\\kappa\\nabla T.</span><p>The gradient points toward warmer material. The minus sign makes heat flow toward cooler material. The conductivity converts a temperature slope in kelvins per metre to a flux in watts per square metre. This is an experimentally determined material law.</p>"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">c_V</span> be the heat capacity per unit volume. In a region with no heat sources, a net outward heat flux lowers stored energy. The local balance is</p><span class=\"fl-display\">c_V\\partial_tT=-\\nabla\\cdot\\mathbf h=\\nabla\\cdot(\\kappa\\nabla T).</span><p>For constant conductivity divide by <span class=\"fl-inline\">c_V</span> and use <span class=\"fl-inline\">\\nabla\\cdot\\nabla T=\\nabla^2T</span>. The result is the heat equation.</p><span class=\"fl-display\">\\partial_tT=D\\nabla^2T,\\qquad D=\\frac{\\kappa}{c_V}.</span><p>The diffusivity <span class=\"fl-inline\">D</span> has units of area per time. If conductivity varies, the divergence must act on that variation as well.</p>",
    "heading": "How a flux difference changes temperature"
   },
   {
    "body": "<p>In one dimension a straight temperature profile has constant slope and zero second derivative. Heat passes through with no local storage. At a rounded maximum the slope vanishes at the center, yet heat leaves on both sides and the peak cools. At a rounded minimum the opposite happens. A perfectly flat maximum can have zero second derivative at the peak, so its instantaneous cooling rate there can be zero.</p>",
    "heading": "Curvature and temperature change"
   },
   {
    "body": "<p>Differentiate in time once and in space twice. Check that the two sides agree for all points and times, including locations where the slope vanishes. Then apply the boundaries and the initial condition. In an insulated region without sources the total thermal energy must stay fixed even when the profile changes shape.</p>",
    "heading": "Testing a proposed temperature history",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> In one dimension a rod initially has <span class=\"fl-inline\">T(x,0)=T_0-Ax^2</span> near <span class=\"fl-inline\">x=0</span>, with <span class=\"fl-inline\">A&gt;0</span>. Find the initial rate of change at the center for diffusivity <span class=\"fl-inline\">D</span> and no sources.</p><p><b>Solution.</b> The initial slope is <span class=\"fl-inline\">-2Ax</span>. It vanishes at the center, so the flux at the very top of the peak is zero. To find the temperature change we need the second derivative, which is <span class=\"fl-inline\">-2A</span>.</p><span class=\"fl-display\">\\partial_t T(0,0)=D\\,\\partial_x^2T(0,0)=-2DA.</span><p>The peak cools because heat flows outward on either side. Replacing the minus sign by a plus gives an initial minimum with warming rate <span class=\"fl-inline\">+2DA</span>. A flat peak <span class=\"fl-inline\">T_0-Ax^4</span> instead has zero instantaneous rate at its center.</p>",
    "heading": "Worked Example 11 - Cooling at a local maximum",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Let <span class=\"fl-inline\">T(x,t)=T_b+A(t)\\cos(kx)</span> in a rod of constant diffusivity <span class=\"fl-inline\">D</span>. Find the evolution of the amplitude under source-free diffusion.</p><p><b>Solution.</b> The time derivative is <span class=\"fl-inline\">A'(t)\\cos(kx)</span>. Differentiating twice with respect to position multiplies the cosine term by <span class=\"fl-inline\">-k^2</span> and removes the constant background. Match the coefficients of the same spatial pattern in the heat equation.</p><span class=\"fl-display\">\\frac{dA}{dt}=-Dk^2 A,\\qquad A(t)=A_0e^{-Dk^2t}.</span><p>The decay time is <span class=\"fl-inline\">1/(Dk^2)</span> for nonzero <span class=\"fl-inline\">k</span>. Halving the wavelength doubles <span class=\"fl-inline\">k</span> and cuts the decay time to a quarter. This is why fine temperature variations disappear first. A spatially constant offset has <span class=\"fl-inline\">k=0</span> and remains unchanged.</p>",
    "heading": "Worked Example 12 - Sinusoidal smoothing",
    "kind": "example"
   },
   {
    "body": "<p>Can heat flow be nonzero while temperature at a point is not changing?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. In a steady linear temperature profile, heat flows through at a constant rate, but equal inflow and outflow give zero flux divergence and therefore zero local storage change.</p>"
   },
   {
    "body": "<p>The gradient controls flux; the Laplacian controls the local rate of temperature change. Confusing them predicts that every sloped temperature profile evolves, even when the same heat current simply passes through each small volume.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-02T-17-19.webp\" alt=\"Curl Paddlewheel · oriented path · reverse the path and the circulation changes sign\"></button><figcaption>A tiny paddle wheel reveals curl direction and twice the local rigid-rotation rate.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "7",
  "title": "Second derivatives of vector fields",
  "page": 17,
  "groups": [
   {
    "body": "<p>Applying spatial derivatives twice generates several apparent possibilities, but output type and smoothness restrict them. The divergence of a gradient is the scalar Laplacian. The curl of a gradient vanishes for a smooth single-valued scalar because mixed partial derivatives cancel. The divergence of a curl likewise vanishes. Curl of curl remains meaningful and can be rewritten as gradient of divergence minus the vector Laplacian. These identities are local statements and must be treated cautiously at singularities or across discontinuities.</p><p>The central claim is <b>successive nabla operations produce the Laplacian and constrained vector combinations, with</b> <b>identities set by smooth mixed derivatives</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is ∇ <i><sup>2</sup>ψ=</i> ∇ <i>·</i> ∇ <i>ψ,</i> ∇ <i>×</i> ∇ <i>ψ=</i> <b><i>0</i></b> <i>,</i> ∇ <i>·(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=0.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>For a scalar, ∇ <i><sup>2</sup>ψ</i> measures summed curvature. In Cartesian coordinates the vector Laplacian applies the scalar Laplacian to each component, but that component shortcut changes in curvilinear bases.</p>",
    "heading": "Scalar and vector Laplacians"
   },
   {
    "body": "<p>Equality of continuous mixed partial derivatives makes ∇ <i>×</i> ∇ <i>ψ=0</i> and ∇ <i>·</i> ∇ <i>×</i> <b><i>A</i></b> <i>=0</i>. The identity ∇ <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=</i> ∇ <i>(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)-</i> ∇ <i><sup>2</sup></i> <b><i>A</i></b> reorganizes field equations.</p>",
    "heading": "Derivative identities"
   },
   {
    "body": "<p>Track the output after each operator: scalar to gradient vector, vector to divergence scalar or curl vector. Parenthesize the inner operation. Expand components to verify signs. Before invoking mixed-derivative cancellation, check that the field is smooth and single-valued throughout the domain under discussion.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <i>ψ=x<sup>2</sup>+2y<sup>2</sup>-3z<sup>2</sup></i>, compute ∇ <i><sup>2</sup>ψ</i>.</p><p><b>Plan.</b> Take the second derivative with respect to each coordinate and add.</p><p><b>Solution.</b> The three contributions are <i>2</i>, <i>4</i>, and <i>-6</i>, so ∇ <i><sup>2</sup>ψ=0</i>.</p><p><b>Interpretation.</b> Zero Laplacian means positive and negative curvatures balance; it does not mean the scalar is constant.</p><p><b>Check.</b> The gradient <i>2xx̂+4yŷ-6zẑ</i> has zero divergence, confirming the result.</p>",
    "heading": "Worked Example 13 - A scalar Laplacian",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Let <i>ψ=xyz</i>. Compute ∇ <i>×(</i> ∇ <i>ψ)</i>.</p><p><b>Plan.</b> Find the gradient, then cross-differentiate.</p><p><b>Solution.</b> ∇ <i>ψ=yzx̂+xzŷ+xyẑ</i>. Every curl component is a difference of equal mixed derivatives, so the result is <b><i>0</i></b>.</p><p><b>Interpretation.</b> The cancellation reflects path-independent scalar differences.</p><p><b>Check.</b> The polynomial is smooth everywhere, so the mixed-derivative identity applies without exception.</p>",
    "heading": "Worked Example 14 - Curl of a gradient",
    "kind": "example"
   },
   {
    "body": "<p>Does ∇ <i><sup>2</sup>ψ=0</i> imply ∇ <i>ψ=0</i>?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. A linear scalar and many nontrivial harmonic functions have zero Laplacian but nonzero gradient. The Laplacian measures summed curvature, not slope.</p>"
   },
   {
    "body": "<p>The notation ∇ <i><sup>2</sup></i> does not mean ∇ <i>·</i> ∇ can be manipulated as an ordinary squared number in every expression. The operator must act on a specified field, and vector Laplacians require attention to coordinate bases.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-02T-19-21.webp\" alt=\"Heat Diffusion Curvature · steepest increase · position\"></button><figcaption>Temperature curvature controls local heating or cooling while linear profiles carry steady heat.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "8",
  "title": "Pitfalls",
  "page": 20,
  "groups": [
   {
    "body": "<p>Compact notation invites compact mistakes. Nabla looks like a vector but differentiates everything in its declared scope. Cartesian formulas are not automatically valid in cylindrical or spherical coordinates because basis vectors vary. Mixed derivatives may fail at singularities or discontinuities. A zero divergence or curl is a local statement and does not by itself settle global topology. Units and output type remain strong defenses against invalid algebra.</p><p>The central claim is <b>vector-operator identities are reliable only when operand order, coordinate basis,</b> <b>differentiability, domain, and units are explicit</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is ∇ <i>(f</i> <b><i>A</i></b> <i>)=product-rule terms, not merely f</i> ∇ <b><i>A</i></b> <i>.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Every varying factor inside an operator contributes. For example, ∇ <i>·(f</i> <b><i>A</i></b> <i>)=</i> ∇ <i>f·</i> <b><i>A</i></b> <i>+f</i> ∇ <i>·</i> <b><i>A</i></b>. Parentheses define scope.</p>",
    "heading": "Scope and product rules"
   },
   {
    "body": "<p>Identities assume sufficient smoothness on the domain. Coordinate formulas carry scale factors. A field may look regular away from an excluded point yet possess a concentrated source there.</p>",
    "heading": "Domains, coordinates, and singularities"
   },
   {
    "body": "<p>Box the operand; note the coordinate system; list excluded points and interfaces; check smoothness; then expand. Confirm output type and units. Test with a constant field, a linear field, and one singular example. If two routes disagree, locate whether a boundary, product-rule term, or coordinate scale factor was omitted.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <i>f=x</i> and <b><i>A</i></b> <i>=x</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+y</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span>, compute ∇ <i>·(f</i> <b><i>A</i></b> <i>)</i> directly and by product rule.</p><p><b>Plan.</b> Use both routes as a consistency check.</p><p><b>Solution.</b> Directly, <i>f</i> <b><i>A</i></b> <i>=x<sup>2</sup>x̂+xyŷ</i>, so divergence is (2x+x=3x). The product rule gives ∇ <i>f·</i> <b><i>A</i></b> <i>+f</i> ∇ <i>·</i> <b><i>A</i></b> <i>=x+x(2)=3x</i>.</p><p><b>Interpretation.</b> The omitted gradient-of-(f) term would lose one third of the result.</p><p><b>Check.</b> Both independent routes agree and preserve field-per-length units.</p>",
    "heading": "Worked Example 15 - Product-rule rescue",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <b><i>A</i></b> <i>=</i> <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span><i>/r<sup>2</sup></i>, the divergence is zero for <i>r&gt;0</i>. Explain why this does not imply zero flux through a sphere centered at the origin.</p><p><b>Plan.</b> Separate the regular domain from the excluded source point.</p><p><b>Solution.</b> On a sphere, <b><i>A</i></b> <i>· d</i> <b><i>a</i></b> <i>=(1/r<sup>2</sup>)r<sup>2</sup>dΩ=dΩ</i>, so flux is <i>4π</i>. The origin is singular and not part of the region where the pointwise zero-divergence calculation applied.</p><p><b>Interpretation.</b> A concentrated source can be encoded at a singularity even when ordinary divergence vanishes everywhere else.</p><p><b>Check.</b> A sphere not enclosing the origin has zero net flux, consistent with the domain-sensitive statement.</p>",
    "heading": "Worked Example 16 - A singular radial field",
    "kind": "example"
   },
   {
    "body": "<p>May one use the Cartesian divergence formula on spherical components without modification?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Spherical basis vectors and coordinate scale factors vary with position. One must use the correct spherical-coordinate operator or transform the full field to Cartesian components first.</p>"
   },
   {
    "body": "<p>Memorized identities are not magic erasers for singularities, boundaries, or topology. Always state where the field is smooth and which region is included. A local derivative result and a global integral can appear contradictory only when their domains or hypotheses have been mismatched.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 31,
  "groups": [
   {
    "body": "<p>Scalar fields assign numbers; vector fields assign geometric vectors. The gradient is the vector of steepest scalar increase and generates directional derivatives by projection. Nabla is an ordered vector differential operator. Divergence is local outward flux density, curl is local circulation density, and the Laplacian is divergence of a gradient. Fourier conduction <b><i>h</i></b> <i>=-κ</i> ∇ <i>T</i> plus energy conservation yields <i>∂<sub>t</sub>T=D</i> ∇ <i><sup>2</sup>T</i>. Smooth mixed derivatives imply curl of a gradient and divergence of a curl vanish. Operator order, product rules, coordinate basis, units, differentiability, singularities, and domain topology must be checked before using compact identities.</p>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">dT=\\nabla  T\\cdot  d\\mathbf r</span><p>First-order scalar change under a small displacement.</p><span class=\"fl-display\">\\nabla  T=\\partial _xT\\hat{\\mathbf x}+\\partial _yT\\hat{\\mathbf y}+\\partial _zT\\hat{\\mathbf z}</span><p>Cartesian gradient.</p><span class=\"fl-display\">D_{\\hat{\\mathbf s}}T=\\nabla  T\\cdot \\hat{\\mathbf s}</span><p>Directional derivative along a unit direction.</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf A=\\partial _xA_x+\\partial _yA_y+\\partial _zA_z</span><p>Divergence in Cartesian coordinates.</p><span class=\"fl-display\">\\nabla \\times\\mathbf A=(\\partial _yA_z-\\partial _zA_y)\\hat{\\mathbf x}+(\\partial _zA_x-\\partial _xA_z)\\hat{\\mathbf y}+(\\partial _xA_y-\\partial _yA_x)\\hat{\\mathbf z}</span><p>Curl in Cartesian coordinates.</p><span class=\"fl-display\">\\nabla ^2T=\\partial _x^2T+\\partial _y^2T+\\partial _z^2T</span><p>Scalar Laplacian in Cartesian coordinates.</p><span class=\"fl-display\">\\mathbf h=-\\kappa\\nabla  T</span><p>Fourier heat-conduction law for an isotropic material.</p><span class=\"fl-display\">\\frac{\\partial  T}{\\partial  t}=D\\nabla ^2T</span><p>Heat or diffusion equation for constant properties and no internal source.</p><span class=\"fl-display\">\\nabla \\times\\nabla \\psi=\\mathbf 0,\\quad \\nabla \\cdot (\\nabla \\times\\mathbf A)=0</span><p>Smooth-field vector identities.</p>",
    "heading": "Formula sheet"
   },
   {
    "body": "<ul><li><b>scalar field:</b> One coordinate-independent number assigned to every point.</li><li><b>vector field:</b> A geometric vector assigned to every point.</li><li><b>level surface:</b> Set of points with one scalar-field value.</li><li><b>gradient:</b> Vector of steepest scalar increase.</li><li><b>directional derivative:</b> Rate of scalar change along a specified unit direction.</li><li><b>nabla:</b> Vector differential operator whose operand and order matter.</li><li><b>divergence:</b> Scalar local net outward flux per volume.</li><li><b>curl:</b> Vector local circulation per area, directed by right-hand orientation.</li><li><b>Laplacian:</b> Sum of same-coordinate second derivatives; divergence of a gradient.</li><li><b>thermal conductivity:</b> Material coefficient connecting temperature gradient to heat-flow density.</li><li><b>diffusivity:</b> Coefficient setting the rate at which spatial variations smooth.</li><li><b>singularity:</b> Point or set where a field or its ordinary derivatives are not defined.</li></ul>",
    "heading": "Glossary"
   }
  ]
 }
]);
