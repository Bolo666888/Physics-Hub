Feynman.add('2-02', 'practice', {
 "questions": [
  {
   "id": "MCQ-01",
   "page": 5,
   "prompt": "<p>You know an exact field equation but the boundary data are unfamiliar. Which step best connects the equation to the physical field it should predict?</p>",
   "choices": [
    "Use a constant solution because it satisfies the equation locally.",
    "Impose every symmetry of the equation regardless of the boundary.",
    "Pick the solution with the simplest coordinate dependence.",
    "Use the boundary data to predict a scale, symmetry and limiting behavior."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-02",
   "page": 5,
   "prompt": "<p>A simulated temperature profile looks plausible. A student argues that knowing the equation's symbols is enough to trust the graph. Which test would give independent evidence?</p>",
   "choices": [
    "Compare with a solvable limit and check the prescribed boundary values.",
    "Replot the result with smoother interpolation on the same data.",
    "Rename the coordinate axes to match the textbook variables.",
    "Rescale each curve separately until the plotted shapes agree."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-03",
   "page": 5,
   "prompt": "<p>A solid has a nonuniform temperature. If you rotate the coordinate axes while leaving a thermometer at the same point, what makes the temperature a scalar field?</p>",
   "choices": [
    "The temperature is uniform across all positions.",
    "Its value rotates along with the thermometer axes.",
    "Its value at that point is independent of the axes.",
    "Its value is the length of a vector along the hottest direction."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-04",
   "page": 5,
   "prompt": "<p>A student says that electric potential must be constant because it is a scalar. What can a potential map around electrodes actually show?</p>",
   "choices": [
    "A separate potential component along each axis at a point.",
    "One common potential for every point between the electrodes.",
    "One number at each point, with different numbers at other points.",
    "A potential that changes when the same point is viewed from another side."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-05",
   "page": 6,
   "prompt": "<p>A heat-flow density <span class=\"fl-inline\">\\mathbf h</span> crosses a small patch whose chosen unit normal is <span class=\"fl-inline\">\\hat{\\mathbf n}</span>. What gives the signed power per unit area crossing that patch?</p>",
   "choices": [
    "<span class=\"fl-inline\">|\\mathbf h|</span>",
    "<span class=\"fl-inline\">|\\mathbf h\\times\\hat{\\mathbf n}|</span>",
    "<span class=\"fl-inline\">|\\mathbf h\\cdot\\hat{\\mathbf n}|</span>",
    "<span class=\"fl-inline\">\\mathbf h\\cdot\\hat{\\mathbf n}</span>"
   ],
   "section": "2"
  },
  {
   "id": "MCQ-06",
   "page": 6,
   "prompt": "<p>A student uses only fluid speed to find flux in a channel. A small flat area is turned until the velocity lies in its plane. What is the resulting volume flow through it?</p>",
   "choices": [
    "Zero, since the flow is tangent.",
    "<span class=\"fl-inline\">Av</span>, since the speed is unchanged.",
    "<span class=\"fl-inline\">-Av</span>, since the area was turned.",
    "<span class=\"fl-inline\">Av/2</span>, since both sides touch the fluid."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-07",
   "page": 6,
   "prompt": "<p>At a regular point of an isothermal surface with nonzero temperature gradient, which way does <span class=\"fl-inline\">\\nabla T</span> point?</p>",
   "choices": [
    "Normal to the surface, toward higher temperature.",
    "Tangent to the surface, toward the closest contour.",
    "Normal to the surface, toward lower temperature.",
    "Along any direction contained in the surface."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-08",
   "page": 6,
   "prompt": "<p>A student draws a nonzero potential gradient tangent to a spherical equipotential around a point charge. Which observation rules this out?</p>",
   "choices": [
    "Every tangent displacement has zero directional derivative of potential.",
    "The electric force must be parallel to the spherical surface.",
    "The potential on any sphere must have the numerical value zero.",
    "All directions through one point have the same potential derivative."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-09",
   "page": 7,
   "prompt": "<p>A temperature field has numerical value <span class=\"fl-inline\">T=x^2+3xy</span> in kelvin for coordinates in meters. Which Cartesian components give its gradient in <span class=\"fl-inline\">\\mathrm{K/m}</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">(2x,3y,0)</span>",
    "<span class=\"fl-inline\">(2x+3y,3x,0)</span>",
    "<span class=\"fl-inline\">(2x+3x,3y,0)</span>",
    "<span class=\"fl-inline\">(x^2,3xy,0)</span>"
   ],
   "section": "3"
  },
  {
   "id": "MCQ-10",
   "page": 7,
   "prompt": "<p>A student adds the three concentration slopes from a Cartesian measurement grid to get one number. How should those slopes be used to preserve local directional information?</p>",
   "choices": [
    "Add their absolute values to remove orientation dependence.",
    "Keep only the largest slope and its corresponding axis.",
    "Keep each slope as a component along its own axis.",
    "Average the three slopes to get a scalar rate in every direction."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-11",
   "page": 7,
   "prompt": "<p>Which statement most accurately applies <b>directional derivative</b> to temperature change along an oblique tunnel?</p>",
   "choices": [
    "Use a cross product with the direction.",
    "Project the gradient onto a unit direction to obtain change per distance along that direction.",
    "A nonunit direction automatically gives change per metre.",
    "Every direction has derivative equal to the gradient magnitude."
   ]
  },
  {
   "id": "MCQ-12",
   "page": 7,
   "prompt": "<p>A student analyzes height gain along a hiking direction and proposes: \"Use a cross product with the direction.\" Which response gives the best correction?</p>",
   "choices": [
    "Use Project the gradient onto a unit direction to obtain change per distance along that direction. Therefore, Normalizing is essential; otherwise the dot product scales with an arbitrary direction-vector length.",
    "Accept the proposal because A nonunit direction automatically gives change per metre.",
    "Replace it with Every direction has derivative equal to the gradient magnitude.",
    "No conclusion is possible even after using <span class=\"fl-inline\">D_{\\hat{\\mathbf s}}T=\\nabla T\\cdot\\hat{\\mathbf s}.</span>"
   ]
  },
  {
   "id": "MCQ-13",
   "page": 8,
   "prompt": "<p>Which statement most accurately applies <b>steepest ascent</b> to a hill represented by height contours?</p>",
   "choices": [
    "Steepest ascent is perpendicular to the gradient.",
    "The gradient direction maximizes the directional derivative, and its magnitude is that maximum rate.",
    "The maximum derivative is <i>|</i> ∇ <i>T|<sup>2</sup></i>.",
    "Contour value, rather than contour spacing, alone sets steepness."
   ]
  },
  {
   "id": "MCQ-14",
   "page": 8,
   "prompt": "<p>A student analyzes a chemical concentration landscape and proposes: \"Steepest ascent is perpendicular to the gradient.\" Which response gives the best correction?</p>",
   "choices": [
    "Use The gradient direction maximizes the directional derivative, and its magnitude is that maximum rate. Therefore, The dot-product bound is saturated when the direction aligns with the gradient.",
    "Accept the proposal because The maximum derivative is <i>|</i> ∇ <i>T|<sup>2</sup></i>.",
    "Replace it with Contour value, rather than contour spacing, alone sets steepness.",
    "No conclusion is possible even after using <span class=\"fl-inline\">\\max_{|\\hat{\\mathbf s}|=1}\\nabla T\\cdot\\hat{\\mathbf s}=|\\nabla T|.</span>"
   ]
  },
  {
   "id": "MCQ-15",
   "page": 8,
   "prompt": "<p>Which statement most accurately applies <b>nabla as operator</b> to a variable coefficient placed beside ∇?</p>",
   "choices": [
    "<i>f</i> ∇ and ∇ <i>f</i> are always identical.",
    "Nabla differentiates its declared right-hand operand; it is not an ordinary vector value that freely commutes with fields.",
    "Nabla has a measurable magnitude before acting.",
    "Differential operators obey ordinary commutative multiplication in every context."
   ]
  },
  {
   "id": "MCQ-16",
   "page": 8,
   "prompt": "<p>A student analyzes a product of density and velocity and proposes: \"<i>f</i> ∇ and ∇ <i>f</i> are always identical.\" Which response gives the best correction?</p>",
   "choices": [
    "Accept the proposal because Nabla has a measurable magnitude before acting.",
    "Replace it with Differential operators obey ordinary commutative multiplication in every context.",
    "Use Nabla differentiates its declared right-hand operand; it is not an ordinary vector value that freely commutes with fields. Therefore, Moving a varying factor through the operator loses a product-rule term.",
    "No conclusion is possible even after using ∇ <i>(fg)=f</i> ∇ <i>g+g</i> ∇ <i>f.</i>"
   ]
  },
  {
   "id": "MCQ-17",
   "page": 9,
   "prompt": "<p>Which statement most accurately applies <b>operator scope</b> to nested divergence and gradient expressions?</p>",
   "choices": [
    "Parentheses determine which fields a differential operator acts on, so scope must be fixed before algebraic rearrangement.",
    "Only <b><i>A</i></b> is differentiated because divergence is a vector operation.",
    "Parentheses never matter for ∇.",
    "The extra term is <i>f</i> <b><i>A</i></b> <i>·</i> ∇ with no operand."
   ]
  },
  {
   "id": "MCQ-18",
   "page": 9,
   "prompt": "<p>A student analyzes a derivative applied to a product and proposes: \"Only <b><i>A</i></b> is differentiated because divergence is a vector operation.\" Which response gives the best correction?</p>",
   "choices": [
    "Accept the proposal because Parentheses never matter for ∇.",
    "Use Parentheses determine which fields a differential operator acts on, so scope must be fixed before algebraic rearrangement. Therefore, Both varying factors contribute to the local outflow of their product.",
    "Replace it with The extra term is <i>f</i> <b><i>A</i></b> <i>·</i> ∇ with no operand.",
    "No conclusion is possible even after using ∇ <i>·(f</i> <b><i>A</i></b> <i>)=</i> ∇ <i>f·</i> <b><i>A</i></b> <i>+f</i> ∇ <i>·</i> <b><i>A</i></b> <i>.</i>"
   ]
  },
  {
   "id": "MCQ-19",
   "page": 9,
   "prompt": "<p>Which statement most accurately applies <b>divergence</b> to a flow field near a source?</p>",
   "choices": [
    "Divergence is the gradient of vector magnitude.",
    "Positive field components guarantee positive divergence.",
    "Divergence is a vector pointing outward.",
    "Divergence is the limiting net outward flux per volume and is computed from matching component derivatives."
   ]
  },
  {
   "id": "MCQ-20",
   "page": 9,
   "prompt": "<p>A student analyzes heat flux through a tiny box and proposes: \"Divergence is the gradient of vector magnitude.\" Which response gives the best correction?</p>",
   "choices": [
    "Accept the proposal because Positive field components guarantee positive divergence.",
    "Use Divergence is the limiting net outward flux per volume and is computed from matching component derivatives. Therefore, Positive divergence is local source-like expansion, negative divergence sink-like convergence.",
    "Replace it with Divergence is a vector pointing outward.",
    "No conclusion is possible even after using ∇ <i>·</i> <b><i>A</i></b> <i>=∂<sub>x</sub>A<sub>x</sub>+∂<sub>y</sub>A<sub>y</sub>+∂<sub>z</sub>A<sub>z</sub>.</i>"
   ]
  },
  {
   "id": "MCQ-21",
   "page": 10,
   "prompt": "<p>Which statement most accurately applies <b>zero divergence</b> to uniform through-flow across a tiny box?</p>",
   "choices": [
    "Zero divergence forces every component to vanish.",
    "Zero divergence forbids flux through any open surface.",
    "Zero divergence means balanced local inflow and outflow, not zero field and not necessarily zero curl.",
    "Zero divergence implies the field is a gradient."
   ]
  },
  {
   "id": "MCQ-22",
   "page": 10,
   "prompt": "<p>A student analyzes rigid rotation of an incompressible fluid and proposes: \"Zero divergence forces every component to vanish.\" Which response gives the best correction?</p>",
   "choices": [
    "Accept the proposal because Zero divergence forbids flux through any open surface.",
    "Replace it with Zero divergence implies the field is a gradient.",
    "No conclusion is possible even after using ∇ <i>·</i> <b><i>A</i></b> <i>=0.</i>",
    "Use Zero divergence means balanced local inflow and outflow, not zero field and not necessarily zero curl. Therefore, A field may carry material or energy steadily through a volume with no local accumulation."
   ]
  },
  {
   "id": "MCQ-23",
   "page": 10,
   "prompt": "<p>Which statement most accurately applies <b>curl</b> to a tiny paddle wheel in a velocity field?</p>",
   "choices": [
    "Curl is a scalar source strength.",
    "Any curved field line guarantees nonzero curl.",
    "Curl uses normal components through a surface.",
    "Curl is the limiting circulation per area vector, with direction set by the right-hand rule."
   ]
  },
  {
   "id": "MCQ-24",
   "page": 10,
   "prompt": "<p>A student analyzes circulation around shrinking loops and proposes: \"Curl is a scalar source strength.\" Which response gives the best correction?</p>",
   "choices": [
    "Accept the proposal because Any curved field line guarantees nonzero curl.",
    "Replace it with Curl uses normal components through a surface.",
    "No conclusion is possible even after using <i>(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)·n̂=∮</i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>/Δ a for a shrinking loop.</i>",
    "Use Curl is the limiting circulation per area vector, with direction set by the right-hand rule. Therefore, It measures local rotational tendency through cross derivatives, not merely curved-looking lines."
   ]
  },
  {
   "id": "MCQ-25",
   "page": 11,
   "prompt": "<p>Which statement most accurately applies <b>curl orientation</b> to counterclockwise circulation in the (xy)-plane?</p>",
   "choices": [
    "Counterclockwise is positive from every viewpoint.",
    "Curl direction lies tangent to the circulation plane.",
    "Positive circulation and curl direction are linked by the right-hand rule, so reversing the normal reverses the signed circulation convention.",
    "Reversing orientation changes curl as a physical field property."
   ]
  },
  {
   "id": "MCQ-26",
   "page": 11,
   "prompt": "<p>A student analyzes the same loop viewed from the opposite side and proposes: \"Counterclockwise is positive from every viewpoint.\" Which response gives the best correction?</p>",
   "choices": [
    "Accept the proposal because Curl direction lies tangent to the circulation plane.",
    "Replace it with Reversing orientation changes curl as a physical field property.",
    "No conclusion is possible even after using <i>n̂→positive loop orientation.</i>",
    "Use Positive circulation and curl direction are linked by the right-hand rule, so reversing the normal reverses the signed circulation convention. Therefore, Orientation is part of the definition rather than an afterthought."
   ]
  },
  {
   "id": "MCQ-27",
   "page": 11,
   "prompt": "<p>Which statement most accurately applies <b>rigid rotation</b> to velocity <b><i>v</i></b> <i>=</i> <b><i>Ω</i></b> <i>×</i> <b><i>r</i></b>?</p>",
   "choices": [
    "Rigid rotation has positive divergence because points move.",
    "Its curl equals <b><i>Ω</i></b> <i>/2</i>.",
    "Rigid rotation has zero divergence and curl <i>2</i> <b><i>Ω</i></b>, separating expansion from rotation.",
    "Zero divergence forbids any motion."
   ]
  },
  {
   "id": "MCQ-28",
   "page": 11,
   "prompt": "<p>A student analyzes a rotating disk sampled with a tiny paddle wheel and proposes: \"Rigid rotation has positive divergence because points move.\" Which response gives the best correction?</p>",
   "choices": [
    "Use Rigid rotation has zero divergence and curl <i>2</i> <b><i>Ω</i></b>, separating expansion from rotation. Therefore, Material moves around without local volume expansion; the factor two follows the circulation-per-area definition.",
    "Accept the proposal because Its curl equals <b><i>Ω</i></b> <i>/2</i>.",
    "Replace it with Zero divergence forbids any motion.",
    "No conclusion is possible even after using ∇ <i>·</i> <b><i>v</i></b> <i>=0,</i> ∇ <i>×</i> <b><i>v</i></b> <i>=2</i> <b><i>Ω</i></b> <i>.</i>"
   ]
  },
  {
   "id": "MCQ-29",
   "page": 12,
   "prompt": "<p>Which statement most accurately applies <b>Fourier conduction</b> to heat flowing through an isotropic solid?</p>",
   "choices": [
    "Heat flows in the direction of increasing temperature.",
    "Heat-flow density points down the temperature gradient with magnitude proportional to conductivity.",
    "Conductivity is a vector equal to the gradient.",
    "A nonzero temperature gradient always means local temperature is changing."
   ]
  },
  {
   "id": "MCQ-30",
   "page": 12,
   "prompt": "<p>A student analyzes temperature varying linearly along a rod and proposes: \"Heat flows in the direction of increasing temperature.\" Which response gives the best correction?</p>",
   "choices": [
    "Accept the proposal because Conductivity is a vector equal to the gradient.",
    "Replace it with A nonzero temperature gradient always means local temperature is changing.",
    "Use Heat-flow density points down the temperature gradient with magnitude proportional to conductivity. Therefore, Positive <i>κ</i> and the minus sign encode spontaneous hot-to-cold transport.",
    "No conclusion is possible even after using <b><i>h</i></b> <i>=-κ</i> ∇ <i>T.</i>"
   ]
  },
  {
   "id": "MCQ-31",
   "page": 12,
   "prompt": "<p>Which statement most accurately applies <b>local energy conservation</b> to a tiny heated control volume?</p>",
   "choices": [
    "Positive outward flux divergence heats the volume.",
    "Conservation uses curl of heat flux.",
    "Storage depends on temperature gradient rather than flux imbalance.",
    "Storage rate equals minus outward flux divergence, plus any internal source if present."
   ]
  },
  {
   "id": "MCQ-32",
   "page": 12,
   "prompt": "<p>A student analyzes a region with inward and outward heat flux and proposes: \"Positive outward flux divergence heats the volume.\" Which response gives the best correction?</p>",
   "choices": [
    "Accept the proposal because Conservation uses curl of heat flux.",
    "Replace it with Storage depends on temperature gradient rather than flux imbalance.",
    "No conclusion is possible even after using <i>c<sub>V</sub>∂<sub>t</sub>T=-</i> ∇ <i>·</i> <b><i>h</i></b> <i>+s.</i>",
    "Use Storage rate equals minus outward flux divergence, plus any internal source if present. Therefore, Positive outward divergence removes energy and lowers temperature when source (s) is absent."
   ]
  },
  {
   "id": "MCQ-33",
   "page": 13,
   "prompt": "<p>Which statement most accurately applies <b>diffusion equation</b> to a nonuniform temperature profile with constant properties?</p>",
   "choices": [
    "Diffusion preserves sharp discontinuities indefinitely.",
    "Its natural timescale is (D/<i>L<sup>2</sup></i>).",
    "Diffusion evolves a scalar according to its Laplacian, smoothing spatial variations on time (<i>L<sup>2</sup></i>/D).",
    "A nonzero gradient alone fixes the local time derivative."
   ]
  },
  {
   "id": "MCQ-34",
   "page": 13,
   "prompt": "<p>A student analyzes a concentration profile spreading without flow and proposes: \"Diffusion preserves sharp discontinuities indefinitely.\" Which response gives the best correction?</p>",
   "choices": [
    "Accept the proposal because Its natural timescale is (D/<i>L<sup>2</sup></i>).",
    "Replace it with A nonzero gradient alone fixes the local time derivative.",
    "No conclusion is possible even after using <i>∂<sub>t</sub>T=D</i> ∇ <i><sup>2</sup>T.</i>",
    "Use Diffusion evolves a scalar according to its Laplacian, smoothing spatial variations on time (<i>L<sup>2</sup></i>/D). Therefore, Local maxima have negative Laplacian and decay; minima rise; total quantity is conserved under no-flux boundaries."
   ]
  },
  {
   "id": "MCQ-35",
   "page": 13,
   "prompt": "<p>Which statement most accurately applies <b>Laplacian</b> to a scalar field with opposing curvatures?</p>",
   "choices": [
    "The Laplacian equals <i>|</i> ∇ <i>ψ|<sup>2</sup></i>.",
    "The Laplacian is summed same-coordinate curvature, not gradient magnitude and not necessarily positive.",
    "Zero Laplacian forces a constant scalar.",
    "Laplacian output is a vector for a scalar input."
   ]
  },
  {
   "id": "MCQ-36",
   "page": 13,
   "prompt": "<p>A student analyzes a harmonic potential region and proposes: \"The Laplacian equals <i>|</i> ∇ <i>ψ|<sup>2</sup></i>.\" Which response gives the best correction?</p>",
   "choices": [
    "Accept the proposal because Zero Laplacian forces a constant scalar.",
    "Use The Laplacian is summed same-coordinate curvature, not gradient magnitude and not necessarily positive. Therefore, Positive and negative directional curvatures can cancel even while slope is nonzero.",
    "Replace it with Laplacian output is a vector for a scalar input.",
    "No conclusion is possible even after using ∇ <i><sup>2</sup>ψ=∂<sub>x</sub><sup>2</sup>ψ+∂<sub>y</sub><sup>2</sup>ψ+∂<sub>z</sub><sup>2</sup>ψ.</i>"
   ]
  },
  {
   "id": "MCQ-37",
   "page": 14,
   "prompt": "<p>Which statement most accurately applies <b>curl of a gradient</b> to a smooth single-valued potential field?</p>",
   "choices": [
    "Every curl-free field is globally a gradient even across holes.",
    "The identity says the gradient itself is zero.",
    "A smooth gradient field has zero curl because continuous mixed partial derivatives cancel.",
    "It follows from equal first derivatives rather than mixed derivatives."
   ]
  },
  {
   "id": "MCQ-38",
   "page": 14,
   "prompt": "<p>A student analyzes two paths between the same endpoints and proposes: \"Every curl-free field is globally a gradient even across holes.\" Which response gives the best correction?</p>",
   "choices": [
    "Accept the proposal because The identity says the gradient itself is zero.",
    "Replace it with It follows from equal first derivatives rather than mixed derivatives.",
    "No conclusion is possible even after using ∇ <i>×</i> ∇ <i>ψ=</i> <b><i>0</i></b> <i>.</i>",
    "Use A smooth gradient field has zero curl because continuous mixed partial derivatives cancel. Therefore, Locally there is no circulation density, and later the line integral depends only on endpoints on a suitable domain."
   ]
  },
  {
   "id": "MCQ-39",
   "page": 14,
   "prompt": "<p>Which statement most accurately applies <b>divergence of a curl</b> to a smooth vector field?</p>",
   "choices": [
    "A curl always has zero magnitude.",
    "The divergence of any smooth curl is zero because mixed derivative terms cancel pairwise.",
    "The divergence of a curl equals the Laplacian.",
    "Singularities can be ignored because identities have no hypotheses."
   ]
  },
  {
   "id": "MCQ-40",
   "page": 14,
   "prompt": "<p>A student analyzes magnetic-field structure with no monopole source and proposes: \"A curl always has zero magnitude.\" Which response gives the best correction?</p>",
   "choices": [
    "Accept the proposal because The divergence of a curl equals the Laplacian.",
    "Replace it with Singularities can be ignored because identities have no hypotheses.",
    "Use The divergence of any smooth curl is zero because mixed derivative terms cancel pairwise. Therefore, A field written as a curl is automatically locally source-free.",
    "No conclusion is possible even after using ∇ <i>·(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=0.</i>"
   ]
  },
  {
   "id": "MCQ-41",
   "page": 15,
   "prompt": "<p>Which statement most accurately applies <b>curl-curl identity</b> to a vector wave-equation derivation?</p>",
   "choices": [
    "Curl of curl always vanishes.",
    "The Laplacian term has a positive sign in this convention.",
    "Gradient of divergence is a scalar.",
    "Curl of curl can be reorganized into gradient of divergence minus vector Laplacian."
   ]
  },
  {
   "id": "MCQ-42",
   "page": 15,
   "prompt": "<p>A student analyzes a divergence-free vector field and proposes: \"Curl of curl always vanishes.\" Which response gives the best correction?</p>",
   "choices": [
    "Use Curl of curl can be reorganized into gradient of divergence minus vector Laplacian. Therefore, For divergence-free fields the expression reduces to <i>-</i> ∇ <i><sup>2</sup></i> <b><i>A</i></b>.",
    "Accept the proposal because The Laplacian term has a positive sign in this convention.",
    "Replace it with Gradient of divergence is a scalar.",
    "No conclusion is possible even after using ∇ <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=</i> ∇ <i>(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)-</i> ∇ <i><sup>2</sup></i> <b><i>A</i></b> <i>.</i>"
   ]
  },
  {
   "id": "MCQ-43",
   "page": 15,
   "prompt": "<p>Which statement most accurately applies <b>product rule for divergence</b> to density-weighted flow <i>ρ</i> <b><i>v</i></b>?</p>",
   "choices": [
    "Only <i>f</i> is differentiated.",
    "Both scalar variation and vector spreading contribute to the divergence of a product.",
    "The correct operation is ∇ <i>f×</i> <b><i>A</i></b>.",
    "The rule is valid only when (f) is constant."
   ]
  },
  {
   "id": "MCQ-44",
   "page": 15,
   "prompt": "<p>A student analyzes a spatially varying conductivity times gradient and proposes: \"Only <i>f</i> is differentiated.\" Which response gives the best correction?</p>",
   "choices": [
    "Use Both scalar variation and vector spreading contribute to the divergence of a product. Therefore, Dropping either term changes conservation whenever (f) varies.",
    "Accept the proposal because The correct operation is ∇ <i>f×</i> <b><i>A</i></b>.",
    "Replace it with The rule is valid only when (f) is constant.",
    "No conclusion is possible even after using ∇ <i>·(f</i> <b><i>A</i></b> <i>)=</i> ∇ <i>f·</i> <b><i>A</i></b> <i>+f</i> ∇ <i>·</i> <b><i>A</i></b> <i>.</i>"
   ]
  },
  {
   "id": "MCQ-45",
   "page": 16,
   "prompt": "<p>Which statement most accurately applies <b>coordinate rotation</b> to gradient components reported in two rotated frames?</p>",
   "choices": [
    "Every component remains numerically identical under rotation.",
    "The geometric gradient is invariant while its components transform by projection onto the new basis.",
    "A scalar field becomes a vector field in rotated axes.",
    "Partial derivatives cannot form a vector because they depend on axes."
   ]
  },
  {
   "id": "MCQ-46",
   "page": 16,
   "prompt": "<p>A student analyzes a scalar derivative along a new axis and proposes: \"Every component remains numerically identical under rotation.\" Which response gives the best correction?</p>",
   "choices": [
    "Use The geometric gradient is invariant while its components transform by projection onto the new basis. Therefore, Observers agree on directional changes when vectors and axes are transformed consistently.",
    "Accept the proposal because A scalar field becomes a vector field in rotated axes.",
    "Replace it with Partial derivatives cannot form a vector because they depend on axes.",
    "No conclusion is possible even after using <i>∂ T/∂ x'=</i> ∇ <i>T·</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>'.</i>"
   ]
  },
  {
   "id": "MCQ-47",
   "page": 16,
   "prompt": "<p>Which statement most accurately applies <b>curvilinear warning</b> to a radial field written in spherical components?</p>",
   "choices": [
    "Use <i>∂<sub>r</sub>A<sub>r</sub></i> alone for spherical divergence.",
    "Basis vectors are constant in spherical coordinates.",
    "The Cartesian-looking component formulas need scale-factor and basis-variation corrections in curvilinear coordinates.",
    "Coordinate corrections change physical predictions between observers."
   ]
  },
  {
   "id": "MCQ-48",
   "page": 16,
   "prompt": "<p>A student analyzes a velocity field in cylindrical coordinates and proposes: \"Use <i>∂<sub>r</sub>A<sub>r</sub></i> alone for spherical divergence.\" Which response gives the best correction?</p>",
   "choices": [
    "Use The Cartesian-looking component formulas need scale-factor and basis-variation corrections in curvilinear coordinates. Therefore, Transforming the full field to Cartesian or using the correct coordinate operator gives the same geometry.",
    "Accept the proposal because Basis vectors are constant in spherical coordinates.",
    "Replace it with Coordinate corrections change physical predictions between observers.",
    "No conclusion is possible even after using ∇ <i>·(A<sub>r</sub>r̂)=r<sup>−2</sup>∂<sub>r</sub>(r<sup>2</sup>A<sub>r</sub>).</i>"
   ]
  },
  {
   "id": "MCQ-49",
   "page": 17,
   "prompt": "<p>Which statement most accurately applies <b>singularity and domain</b> to the radial field <i>r̂/r<sup>2</sup></i>?</p>",
   "choices": [
    "Zero divergence away from the origin proves zero flux through every sphere.",
    "A pointwise derivative result away from a singularity cannot decide an integral enclosing the excluded source or hole.",
    "The field is smooth at (r=0).",
    "Integral and differential statements contradict each other."
   ]
  },
  {
   "id": "MCQ-50",
   "page": 17,
   "prompt": "<p>A student analyzes a vortex field around an excluded axis and proposes: \"Zero divergence away from the origin proves zero flux through every sphere.\" Which response gives the best correction?</p>",
   "choices": [
    "Use A pointwise derivative result away from a singularity cannot decide an integral enclosing the excluded source or hole. Therefore, The origin lies outside the domain of the ordinary derivative calculation and carries concentrated source information.",
    "Accept the proposal because The field is smooth at (r=0).",
    "Replace it with Integral and differential statements contradict each other.",
    "No conclusion is possible even after using ∇ <i>·(r̂/r<sup>2</sup>)=0 for r&gt;0, ∮ r̂/r<sup>2</sup>· d</i> <b><i>a</i></b> <i>=4π.</i>"
   ]
  },
  {
   "id": "FRQ-01",
   "page": 17,
   "title": "From equation to understanding",
   "prompt": "<p>A field mode satisfies <i>dA/dt=-γ A</i> with <i>γ&gt;0</i>.</p><p><b>(a) (3 points)</b> Predict the evolution without solving.</p><p><b>(b) (3 points)</b> Solve for (A(t)) from (A(0)=<i>A<sub>0</sub></i>).</p><p><b>(c) (3 points)</b> Identify the characteristic time and its units.</p><p><b>(d) (3 points)</b> Explain what additional information would be needed if this mode were one part of a spatial field.</p>"
  },
  {
   "id": "FRQ-02",
   "page": 18,
   "title": "Scalar contours and heat flow",
   "prompt": "<p>A plate has <i>T(x,y)=300+4x-3y K</i>, with coordinates in metres and conductivity <i>κ=2.0 W m<sup>−1</sup>K<sup>−1</sup></i>.</p><p><b>(a) (3 points)</b> Find and sketch the gradient.</p><p><b>(b) (3 points)</b> Write the level-curve family.</p><p><b>(c) (3 points)</b> Find heat-flow density.</p><p><b>(d) (3 points)</b> Find heat power per area across a patch with normal <i>x̂</i>.</p>"
  },
  {
   "id": "FRQ-03",
   "page": 18,
   "title": "Flux through an oblique patch",
   "prompt": "<p>A uniform heat-flow field is <b><i>h</i></b> <i>=(120x̂-50ŷ+40ẑ) W m<sup>−2</sup></i>. A patch has area <i>0.030 m<sup>2</sup></i> and normal <i>(2x̂+ŷ+2ẑ)/3</i>.</p><p><b>(a) (3 points)</b> Verify the normal is a unit vector.</p><p><b>(b) (3 points)</b> Calculate signed heat power through the patch.</p><p><b>(c) (3 points)</b> State the result for the opposite normal.</p><p><b>(d) (3 points)</b> Find the maximum possible magnitude through any patch of this area.</p>"
  },
  {
   "id": "FRQ-04",
   "page": 18,
   "title": "Gradient and directional change",
   "prompt": "<p>For <i>ψ=x<sup>2</sup>y+yz<sup>2</sup></i>, consider the point <i>(1,2,-1)</i>.</p><p><b>(a) (3 points)</b> Compute ∇ <i>ψ</i>.</p><p><b>(b) (3 points)</b> Evaluate it at the point.</p><p><b>(c) (3 points)</b> Find the directional derivative toward vector <span class=\"fl-inline\">2\\hat{\\mathbf x}-\\hat{\\mathbf y}+2\\hat{\\mathbf z}</span>.</p><p><b>(d) (3 points)</b> Find the unit direction of steepest decrease.</p>"
  },
  {
   "id": "FRQ-05",
   "page": 18,
   "title": "Gradient under rotation",
   "prompt": "<p>At a point ∇ <i>T=3x̂+4ŷ</i>. The rotated axes are <i>x̂'=(x̂+ŷ)/√(2)</i> and <i>ŷ'=(-x̂+ŷ)/√(2)</i>.</p><p><b>(a) (3 points)</b> Find the (x') component.</p><p><b>(b) (3 points)</b> Find the (y') component.</p><p><b>(c) (3 points)</b> Verify magnitude invariance.</p><p><b>(d) (3 points)</b> Explain why (T) remains a scalar although its formula in coordinates changes.</p>"
  },
  {
   "id": "FRQ-06",
   "page": 18,
   "title": "Nabla product rule",
   "prompt": "<p>Let (f=xz) and <b><i>A</i></b> <i>=xx̂+yŷ+zẑ</i>.</p><p><b>(a) (3 points)</b> Compute ∇ <i>f</i> and ∇ <i>·</i> <b><i>A</i></b>.</p><p><b>(b) (3 points)</b> Use the product rule to find ∇ <i>·(f</i> <b><i>A</i></b> <i>)</i>.</p><p><b>(c) (3 points)</b> Verify by expanding <i>f</i> <b><i>A</i></b> first.</p><p><b>(d) (3 points)</b> State when ∇ <i>·(f</i> <b><i>A</i></b> <i>)=f</i> ∇ <i>·</i> <b><i>A</i></b> would hold.</p>"
  },
  {
   "id": "FRQ-07",
   "page": 19,
   "title": "Divergence source map",
   "prompt": "<p>A field is <b><i>A</i></b> <i>=axx̂+byŷ+czẑ</i>.</p><p><b>(a) (3 points)</b> Find the divergence.</p><p><b>(b) (3 points)</b> Classify source-like, sink-like, or balanced behavior from (a+b+c).</p><p><b>(c) (3 points)</b> Find closed flux through a tiny box of volume (V) to first order.</p><p><b>(d) (3 points)</b> Give coefficients with nonzero field, zero divergence, and nonzero directional stretching.</p>"
  },
  {
   "id": "FRQ-08",
   "page": 19,
   "title": "Curl of a shear field",
   "prompt": "<p>A velocity field is <b><i>v</i></b> <i>=γ yx̂</i>, where <i>γ</i> is constant.</p><p><b>(a) (3 points)</b> Compute divergence.</p><p><b>(b) (3 points)</b> Compute curl.</p><p><b>(c) (3 points)</b> Predict the rotation direction of a tiny paddle wheel in the (xy)-plane.</p><p><b>(d) (3 points)</b> Compare with rigid rotation having the same curl.</p>"
  },
  {
   "id": "FRQ-09",
   "page": 19,
   "title": "Rigid-body rotation",
   "prompt": "<p>A disk rotates with <b><i>Ω</i></b> <i>=5ẑ rad s<sup>−1</sup></i>, so <b><i>v</i></b> <i>=</i> <b><i>Ω</i></b> <i>×</i> <b><i>r</i></b>.</p><p><b>(a) (3 points)</b> Write Cartesian velocity components.</p><p><b>(b) (3 points)</b> Compute divergence.</p><p><b>(c) (3 points)</b> Compute curl.</p><p><b>(d) (3 points)</b> Find circulation around a circle of radius <i>0.20 m</i>.</p>"
  },
  {
   "id": "FRQ-10",
   "page": 19,
   "title": "Heat equation from conservation",
   "prompt": "<p>An isotropic solid has conductivity <i>κ</i>, volumetric heat capacity (<i>c<sub>V</sub></i>), and no internal heat source.</p><p><b>(a) (3 points)</b> Write Fourier's law.</p><p><b>(b) (3 points)</b> Write local energy conservation using heat-flux divergence.</p><p><b>(c) (3 points)</b> Combine them for constant properties.</p><p><b>(d) (3 points)</b> Interpret the sign at a smooth local temperature maximum.</p>"
  },
  {
   "id": "FRQ-11",
   "page": 20,
   "title": "Steady heat through a slab",
   "prompt": "<p>A slab occupies (0&lt;x&lt;L), has boundary temperatures (T(0)=<i>T<sub>h</sub></i>) and (T(L)=<i>T<sub>c</sub></i>&lt;<i>T<sub>h</sub></i>), constant conductivity, and steady one-dimensional conduction.</p><p><b>(a) (3 points)</b> Write the steady differential equation.</p><p><b>(b) (3 points)</b> Solve for (T(x)).</p><p><b>(c) (3 points)</b> Find heat-flow density.</p><p><b>(d) (3 points)</b> Explain how flux can be nonzero while local temperature is steady.</p>"
  },
  {
   "id": "FRQ-12",
   "page": 20,
   "title": "Sinusoidal diffusion mode",
   "prompt": "<p>A periodic one-dimensional temperature perturbation is <i>T-T<sub>0</sub>=A<sub>0</sub>cos(kx)</i> at (t=0).</p><p><b>(a) (3 points)</b> Propose a separated form.</p><p><b>(b) (3 points)</b> Derive the amplitude equation.</p><p><b>(c) (3 points)</b> Solve for amplitude.</p><p><b>(d) (3 points)</b> Compare decay rates for wavelengths <i>λ</i> and <i>λ/2</i>.</p>"
  },
  {
   "id": "FRQ-13",
   "page": 20,
   "title": "Laplacian versus gradient",
   "prompt": "<p>Let <i>ψ=x<sup>2</sup>-y<sup>2</sup>+3x</i>.</p><p><b>(a) (3 points)</b> Find ∇ <i>ψ</i>.</p><p><b>(b) (3 points)</b> Find ∇ <i><sup>2</sup>ψ</i>.</p><p><b>(c) (3 points)</b> Explain how a nonzero gradient coexists with zero Laplacian.</p><p><b>(d) (3 points)</b> Determine whether a diffusion field with this instantaneous profile changes locally.</p>"
  },
  {
   "id": "FRQ-14",
   "page": 20,
   "title": "Curl of gradient identity",
   "prompt": "<p>For <i>ψ=x<sup>2</sup>y+yz<sup>2</sup></i>, define <b><i>A</i></b> <i>=</i> ∇ <i>ψ</i>.</p><p><b>(a) (3 points)</b> Find <b><i>A</i></b>.</p><p><b>(b) (3 points)</b> Compute its curl.</p><p><b>(c) (3 points)</b> Explain the cancellation using mixed derivatives.</p><p><b>(d) (3 points)</b> State one circumstance requiring care before applying the identity globally.</p>"
  },
  {
   "id": "FRQ-15",
   "page": 20,
   "title": "Divergence of curl identity",
   "prompt": "<p>Let <b><i>A</i></b> <i>=(yz)x̂+(xz)ŷ+(xy)ẑ</i>.</p><p><b>(a) (3 points)</b> Compute ∇ <i>×</i> <b><i>A</i></b>.</p><p><b>(b) (3 points)</b> Compute divergence of that result.</p><p><b>(c) (3 points)</b> Explain why the identity holds generally for smooth fields.</p><p><b>(d) (3 points)</b> Describe why a singular field demands separate domain analysis.</p>"
  },
  {
   "id": "FRQ-16",
   "page": 21,
   "title": "Curl-curl decomposition",
   "prompt": "<p>A smooth vector field satisfies ∇ <i>·</i> <b><i>A</i></b> <i>=0</i> and ∇ <i><sup>2</sup></i> <b><i>A</i></b> <i>=-k<sup>2</sup></i> <b><i>A</i></b>.</p><p><b>(a) (3 points)</b> State the curl-curl identity.</p><p><b>(b) (3 points)</b> Simplify it for the given field.</p><p><b>(c) (3 points)</b> Interpret the result as an eigenvalue relation.</p><p><b>(d) (3 points)</b> State the result when (k=0).</p>"
  },
  {
   "id": "FRQ-17",
   "page": 21,
   "title": "Spherical divergence warning",
   "prompt": "<p>A radial vector field is <span class=\"fl-inline\">\\mathbf A=A_0r\\,\\hat{\\mathbf r}</span> with constant <span class=\"fl-inline\">A_0</span>.</p><p><b>(a) (3 points)</b> Rewrite the field in Cartesian components.</p><p><b>(b) (3 points)</b> Compute its divergence in Cartesian form.</p><p><b>(c) (3 points)</b> Verify the result using the spherical divergence.</p><p><b>(d) (3 points)</b> Explain why differentiating <span class=\"fl-inline\">A_r</span> with respect to <span class=\"fl-inline\">r</span> alone fails.</p>",
   "section": "5"
  },
  {
   "id": "FRQ-18",
   "page": 21,
   "title": "Singular inverse-square field",
   "prompt": "<p>For (r&gt;0), <b><i>A</i></b> <i>=Cr̂/r<sup>2</sup></i>.</p><p><b>(a) (3 points)</b> Compute spherical divergence for (r&gt;0).</p><p><b>(b) (3 points)</b> Compute flux through a sphere centered at the origin.</p><p><b>(c) (3 points)</b> Reconcile the two results.</p><p><b>(d) (3 points)</b> Find flux through a small sphere not enclosing the origin in a smooth region.</p>"
  },
  {
   "id": "FRQ-19",
   "page": 21,
   "title": "Dimensional operator audit",
   "prompt": "<p>Temperature <i>T</i> is in kelvins, heat-flow density <b><i>h</i></b> in <i>W m<sup>−2</sup></i>, conductivity <i>κ</i> in <i>W m<sup>−1</sup>K<sup>−1</sup></i>, and diffusivity <i>D</i> in <i>m<sup>2</sup> s<sup>−1</sup></i>.</p><p><b>(a) (3 points)</b> Find units of ∇ <i>T</i>.</p><p><b>(b) (3 points)</b> Verify Fourier's law dimensionally.</p><p><b>(c) (3 points)</b> Find units of ∇ <i>·</i> <b><i>h</i></b>.</p><p><b>(d) (3 points)</b> Verify the diffusion equation dimensionally.</p>"
  },
  {
   "id": "FRQ-20",
   "page": 22,
   "title": "Complete field-analysis workflow",
   "prompt": "<p>A numerical model predicts a stationary heat-flow field with a sharp interior temperature maximum, no internal sources, insulated outer boundary, and constant positive conductivity.</p><p><b>(a) (3 points)</b> Write the governing steady equations.</p><p><b>(b) (3 points)</b> Assess whether an isolated strict interior maximum is plausible.</p><p><b>(c) (3 points)</b> Use the insulated boundary to discuss total heat flux.</p><p><b>(d) (3 points)</b> List two diagnostic checks for the numerical model.</p>"
  }
 ]
});
