Feynman.add('2-40', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>A stationary fluid cannot maintain a shear traction in its interior. If the normal stress differed along two principal axes, cutting an element on an inclined plane would produce a tangential component. The stress tensor must therefore be <span class=\"fl-inline\">-pI</span>.</p>"
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>Take a box of length <span class=\"fl-inline\">dx</span> and face area <span class=\"fl-inline\">A</span>. The pressure forces on its two ends yield <span class=\"fl-inline\">A[p(x)-p(x+dx)]</span>. Divide by <span class=\"fl-inline\">A\\,dx</span> to obtain <span class=\"fl-inline\">-\\partial_xp</span>. Combining all three directions gives the negative gradient.</p>"
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>At rest, upward pressure force balances downward weight. With <span class=\"fl-inline\">z</span> increasing upward the vertical equation is <span class=\"fl-inline\">dp/dz=-\\rho g</span>. For constant density its integral is <span class=\"fl-inline\">p+\\rho gz=\\mathrm{constant}</span> within a connected fluid.</p>"
 },
 "MCQ-04": {
  "answer": "A",
  "page": 4,
  "why": "<p>Hydrostatics requires <span class=\"fl-inline\">\\nabla p=-\\rho\\nabla\\phi</span>. Taking the curl makes the pressure term zero. The product rule then requires <span class=\"fl-inline\">\\nabla\\rho\\times\\nabla\\phi=0</span>. In uniform gravity this excludes sustained horizontal density differences in a freely communicating fluid at rest.</p>"
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>A fixed volume gains mass only through net inward flux when no mass is created. The outward flux per unit area is <span class=\"fl-inline\">\\rho\\mathbf v\\cdot\\mathbf n</span>. The divergence theorem turns that surface term into a volume integral, giving the local continuity equation.</p>"
 },
 "MCQ-06": {
  "answer": "C",
  "page": 5,
  "why": "<p>Along a particle path <span class=\"fl-inline\">\\mathbf x(t)</span>, evaluate <span class=\"fl-inline\">\\mathbf v(\\mathbf x(t),t)</span>. The chain rule differentiates both the explicit time dependence and the changing point of evaluation. Since <span class=\"fl-inline\">\\dot{\\mathbf x}=\\mathbf v</span>, the latter gives <span class=\"fl-inline\">(\\mathbf v\\cdot\\nabla)\\mathbf v</span>.</p>"
 },
 "MCQ-07": {
  "answer": "B",
  "page": 6,
  "why": "<p>Apply Newton's second law to a moving volume element. Pressure provides force density <span class=\"fl-inline\">-\\nabla p</span> and a potential per unit mass gives <span class=\"fl-inline\">-\\rho\\nabla\\phi</span>. With viscosity neglected these add to <span class=\"fl-inline\">\\rho D\\mathbf v/Dt</span>, the material acceleration times density.</p>"
 },
 "MCQ-08": {
  "answer": "C",
  "page": 6,
  "why": "<p>A small material volume changes at fractional rate <span class=\"fl-inline\">\\nabla\\cdot\\mathbf v</span>. A zero rate still permits extension in one direction balanced by contraction in others. It also permits a changing velocity direction and a varying speed.</p>"
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>Vorticity measures local circulation per oriented area. Stokes' theorem identifies it with the curl of velocity. The divergence instead measures the fractional rate of volume change.</p>"
 },
 "MCQ-10": {
  "answer": "A",
  "page": 7,
  "why": "<p>In components, <span class=\"fl-inline\">[\\mathbf v\\times\\boldsymbol\\omega]_i</span> equals <span class=\"fl-inline\">v_j\\partial_i v_j-v_j\\partial_j v_i</span>. Its first term is <span class=\"fl-inline\">\\partial_i(v^2/2)</span>. Moving the cross product to the other side reverses its sign, giving</p><span class=\"fl-display\">(\\mathbf v\\cdot\\nabla)\\mathbf v=\\nabla(v^2/2)+\\boldsymbol\\omega\\times\\mathbf v.</span>"
 },
 "MCQ-11": {
  "answer": "C",
  "page": 8,
  "why": "<p>A probe fixed at one location sees time-independent velocity, density and pressure. A parcel passing the probe can still encounter different conditions downstream. Steadiness sets local time derivatives to zero.</p>"
 },
 "MCQ-12": {
  "answer": "B",
  "page": 8,
  "why": "<p>Dot the steady Euler equation with the velocity. The vorticity cross product drops out, leaving <span class=\"fl-inline\">\\mathbf v\\cdot\\nabla B=0</span> for the Bernoulli function <span class=\"fl-inline\">B</span>. Its derivative along the flow vanishes. The same argument does not constrain derivatives between streamlines.</p>"
 },
 "MCQ-13": {
  "answer": "B",
  "page": 9,
  "why": "<p>Divide pressure by density to obtain energy per mass. Add kinetic energy per mass <span class=\"fl-inline\">v^2/2</span> and potential per mass <span class=\"fl-inline\">\\phi</span>. Each term has dimensions of speed squared. The sum is conserved along a streamline under the stated assumptions.</p>"
 },
 "MCQ-14": {
  "answer": "C",
  "page": 9,
  "why": "<p>The surface and jet are at the same ambient pressure. Neglecting free-surface speed, the available gravitational energy per mass <span class=\"fl-inline\">gh</span> becomes exit kinetic energy per mass <span class=\"fl-inline\">v^2/2</span>. Thus <span class=\"fl-inline\">v=\\sqrt{2gh}</span>.</p>"
 },
 "MCQ-15": {
  "answer": "B",
  "page": 10,
  "why": "<p>Conservation of mass requires <span class=\"fl-inline\">A\\bar v</span> to stay fixed. In a smaller section the mean speed increases. A decrease in pressure along the converging part supplies the net forward force. Bernoulli's equation quantifies that decrease in an ideal horizontal tube.</p>"
 },
 "MCQ-16": {
  "answer": "A",
  "page": 10,
  "why": "<p>Split an oriented closed curve into short segments. On each segment the tangential velocity contributes its component times the segment length. Summing in the limit gives the line integral of velocity and has units <span class=\"fl-inline\">\\mathrm{m^2/s}</span>.</p>"
 },
 "MCQ-17": {
  "answer": "A",
  "page": 11,
  "why": "<p>Stokes' theorem converts circulation to the vorticity flux through a spanning surface. For zero vorticity that flux vanishes if the whole surface lies in the region where the field is smooth. In a simply connected region, a smooth loop can be contracted without crossing a hole.</p>"
 },
 "MCQ-18": {
  "answer": "D",
  "page": 11,
  "why": "<p>On the circle of radius <span class=\"fl-inline\">r</span>, the velocity is tangent and constant in magnitude along the path. In the positive angular orientation the signed integral is <span class=\"fl-inline\">2\\pi r</span> times <span class=\"fl-inline\">v_\\theta</span>, giving <span class=\"fl-inline\">\\Gamma</span> at every positive radius.</p>"
 },
 "MCQ-19": {
  "answer": "B",
  "page": 12,
  "why": "<p>If each velocity is divergence-free and curl-free then a linear combination is as well. Equivalently the velocity potential obeys Laplace's equation. Boundary data must be combined consistently, and pressure must be recomputed from the final velocity.</p>"
 },
 "MCQ-20": {
  "answer": "B",
  "page": 12,
  "why": "<p>In symmetric, noncirculating potential flow the speed and hence pressure match at corresponding front and rear positions. Streamwise pressure forces cancel in pairs and there is no viscous shear. The resulting zero drag is d'Alembert's paradox.</p>"
 },
 "MCQ-21": {
  "answer": "A",
  "page": 13,
  "why": "<p>Follow a closed loop made of the same particles. The time rate of change of circulation is the closed integral of the material acceleration. For a barotropic fluid, the pressure force per mass is a gradient, as is the conservative body force. Their closed integrals vanish.</p>"
 },
 "MCQ-22": {
  "answer": "D",
  "page": 13,
  "why": "<p>Divergence of a smooth curl is identically zero. A closed surface therefore has zero net vorticity flux. If the sides of a tube follow vortex lines, no flux crosses them, so the incoming and outgoing sections must carry equal flux.</p>"
 },
 "MCQ-23": {
  "answer": "D",
  "page": 14,
  "why": "<p>Curl removes the pressure gradient divided by a constant density and the conservative body force. Expanding <span class=\"fl-inline\">\\nabla\\times(\\mathbf v\\times\\boldsymbol\\omega)</span> and using zero divergence of both fields leaves advection on the left and a velocity gradient along vorticity on the right.</p>"
 },
 "MCQ-24": {
  "answer": "A",
  "page": 14,
  "why": "<p>In a two-dimensional flow <span class=\"fl-inline\">\\mathbf v=(u,v,0)</span> independent of <span class=\"fl-inline\">z</span>, vorticity can have only a <span class=\"fl-inline\">z</span> component. Thus <span class=\"fl-inline\">(\\boldsymbol\\omega\\cdot\\nabla)\\mathbf v=\\omega_z\\partial_z\\mathbf v=0</span>. There is no velocity difference along a vortex segment normal to the plane.</p>"
 },
 "MCQ-25": {
  "answer": "C",
  "page": 15,
  "why": "<p>A no-slip wall supports large velocity gradients that diffuse through a viscous fluid. Separately, nonparallel density and pressure gradients give a nonzero curl of the pressure force per mass. Either mechanism can contribute vorticity even from an initially irrotational bulk.</p>"
 },
 "MCQ-26": {
  "answer": "B",
  "page": 15,
  "why": "<p>The force per area is <span class=\"fl-inline\">-p\\mathbf n</span> for an outward unit normal <span class=\"fl-inline\">\\mathbf n</span>. Rotating the plane changes the direction of this vector, but its magnitude remains the scalar pressure at the point.</p>"
 },
 "MCQ-27": {
  "answer": "D",
  "page": 16,
  "why": "<p>The higher pressure on the right end pushes left more strongly than the lower pressure on the left pushes right. Equivalently, <span class=\"fl-inline\">\\partial_xp&gt;0</span> makes the force density component <span class=\"fl-inline\">-\\partial_xp</span> negative.</p>"
 },
 "MCQ-28": {
  "answer": "C",
  "page": 16,
  "why": "<p>Integrate <span class=\"fl-inline\">dp=-\\rho g\\,dz</span> between the two heights. The difference is <span class=\"fl-inline\">-\\rho gh</span>. Moving down by the same distance would reverse the sign.</p>"
 },
 "MCQ-29": {
  "answer": "D",
  "page": 17,
  "why": "<p>The curl of the pressure acceleration <span class=\"fl-inline\">-\\nabla p/\\rho</span> contains <span class=\"fl-inline\">\\nabla\\rho\\times\\nabla p/\\rho^2</span>. It is nonzero in this case, while gravity has zero curl. The fluid can begin to rotate and rearrange. This is baroclinic generation of vorticity.</p>"
 },
 "MCQ-30": {
  "answer": "B",
  "page": 17,
  "why": "<p>The time derivative and spatial gradient of density vanish. The remaining equation is <span class=\"fl-inline\">\\rho\\nabla\\cdot\\mathbf v=0</span>. Divide by the nonzero density to get a divergence-free velocity.</p>"
 },
 "MCQ-31": {
  "answer": "C",
  "page": 18,
  "why": "<p>A particle can move through a sequence of locations with different velocities. For instance, in steady circular motion the direction turns continuously. The local time derivative is zero but the convective term supplies the inward acceleration.</p>"
 },
 "MCQ-32": {
  "answer": "A",
  "page": 19,
  "why": "<p>An inviscid model omits shear forces due to viscosity. Pressure, inertial acceleration and gravity remain possible. For a real incompressible Newtonian fluid of constant viscosity the extra force per volume would be <span class=\"fl-inline\">\\eta\\nabla^2\\mathbf v</span>.</p>"
 },
 "MCQ-33": {
  "answer": "A",
  "page": 19,
  "why": "<p>For a filled stream tube the flux <span class=\"fl-inline\">A\\bar v</span> is constant, with <span class=\"fl-inline\">\\bar v</span> the mean normal speed. When the area halves the mean speed doubles. Neighboring streamlines converge while parcels lengthen along the flow.</p>"
 },
 "MCQ-34": {
  "answer": "B",
  "page": 20,
  "why": "<p>For rotation about <span class=\"fl-inline\">z</span> with rate <span class=\"fl-inline\">\\Omega</span>, the components are <span class=\"fl-inline\">v_x=-\\Omega y</span> and <span class=\"fl-inline\">v_y=\\Omega x</span>. The curl has <span class=\"fl-inline\">z</span> component <span class=\"fl-inline\">\\Omega-(-\\Omega)=2\\Omega</span>. The marker therefore spins at half the vorticity.</p>"
 },
 "MCQ-35": {
  "answer": "C",
  "page": 20,
  "why": "<p>Zero vorticity eliminates the cross product. A spatial change in speed still gives the gradient of kinetic energy per mass, <span class=\"fl-inline\">\\nabla(v^2/2)</span>. Irrotational flow can accelerate through a constriction.</p>"
 },
 "MCQ-36": {
  "answer": "A",
  "page": 21,
  "why": "<p>A streamline is tangent everywhere to the instantaneous velocity field. A particle moving with that field has just this tangent. Since the field stays fixed, the particle follows the streamline passing through its initial position.</p>"
 },
 "MCQ-37": {
  "answer": "D",
  "page": 22,
  "why": "<p>Euler's equation gives <span class=\"fl-inline\">\\nabla B=\\mathbf v\\times\\boldsymbol\\omega</span>. If <span class=\"fl-inline\">\\boldsymbol\\omega=0</span>, all components of this gradient vanish. Irrotationality is sufficient, although special vortical flows can also have uniform <span class=\"fl-inline\">B</span>.</p>"
 },
 "MCQ-38": {
  "answer": "D",
  "page": 22,
  "why": "<p>The potential term cancels in the difference. Bernoulli's equation gives <span class=\"fl-inline\">p_2-p_1=\\rho(v_1^2-v_2^2)/2</span>. The right side is negative for a speed increase, so the downstream pressure is smaller.</p>"
 },
 "MCQ-39": {
  "answer": "C",
  "page": 23,
  "why": "<p>The stream converges near the edge so the narrowest jet can have area below the geometric hole area. Viscous dissipation can also reduce speed. Both effects enter a discharge coefficient <span class=\"fl-inline\">C_d</span> in <span class=\"fl-inline\">Q=C_d A\\sqrt{2gh}</span>.</p>"
 },
 "MCQ-40": {
  "answer": "B",
  "page": 23,
  "why": "<p>The kinetic and gravitational terms are equal at the two stations. A positive loss per mass <span class=\"fl-inline\">h_{\\rm loss}</span> therefore gives <span class=\"fl-inline\">p_{\\rm out}=p_{\\rm in}-\\rho h_{\\rm loss}</span>. Both static and stagnation pressures are lower downstream.</p>"
 },
 "MCQ-41": {
  "answer": "D",
  "page": 24,
  "why": "<p>Each oriented line element changes sign, while the velocity sampled at each point is the same. The integrand therefore changes sign with the reversed traversal, giving <span class=\"fl-inline\">-\\Gamma</span>.</p>"
 },
 "MCQ-42": {
  "answer": "B",
  "page": 25,
  "why": "<p>A spanning disk would cross the excluded core, so one cannot set the integral of vorticity over that disk to zero using exterior data. For example, speed proportional to <span class=\"fl-inline\">1/r</span> around the core gives a finite radius-independent circulation.</p>"
 },
 "MCQ-43": {
  "answer": "D",
  "page": 25,
  "why": "<p>The axial curl is <span class=\"fl-inline\">(1/r)\\,d(rv_\\theta)/dr</span>. Here <span class=\"fl-inline\">rv_\\theta=\\Gamma/(2\\pi)</span> is constant, so its derivative is zero. The other curl components vanish by symmetry. This calculation excludes the singular axis.</p>"
 },
 "MCQ-44": {
  "answer": "A",
  "page": 26,
  "why": "<p>Expanding the convective acceleration for <span class=\"fl-inline\">\\mathbf v_1+\\mathbf v_2</span> gives two extra terms such as <span class=\"fl-inline\">(\\mathbf v_1\\cdot\\nabla)\\mathbf v_2</span>. The original equations impose no general cancellation of those terms. The sum of the two pressures supplies no new force to balance them.</p>"
 },
 "MCQ-45": {
  "answer": "D",
  "page": 26,
  "why": "<p>Even small viscosity matters near a solid surface. There can be a direct shear force, and the boundary layer can separate. A wake with incomplete pressure recovery then produces additional pressure drag. A lossless symmetric velocity field misses these effects.</p>"
 },
 "MCQ-46": {
  "answer": "A",
  "page": 27,
  "why": "<p>Viscous force per mass need not be a potential gradient. Shear near a boundary can generate vorticity and diffuse it into the bulk. Circulation may change, even though some special loops still have a constant value.</p>"
 },
 "MCQ-47": {
  "answer": "C",
  "page": 28,
  "why": "<p>A tube can turn back on itself or pass through the boundary of the region, including toward infinity in an unbounded flow. The key restriction concerns the flux. A single integral curve can approach a zero of the field without making a source or sink.</p>"
 },
 "MCQ-48": {
  "answer": "A",
  "page": 28,
  "why": "<p>Compare velocities at the ends of a short segment aligned with vorticity. Their difference can pull the ends apart or turn the segment. The parallel component changes vorticity magnitude and the perpendicular component changes its direction.</p>"
 },
 "MCQ-49": {
  "answer": "D",
  "page": 29,
  "why": "<p>With stretching absent, the material equation is <span class=\"fl-inline\">D\\omega_z/Dt=0</span>. A moving parcel carries its original vorticity. At a fixed station the measured value can vary as parcels with different vorticities pass.</p>"
 },
 "MCQ-50": {
  "answer": "B",
  "page": 29,
  "why": "<p>The theorem concerns the circulation of a material loop subject to particular force laws. Startup near a solid surface develops a viscous layer whose vorticity can be shed into the wake. Also, observing a fixed loop is different from following the same particles.</p>"
 },
 "FRQ-01": {
  "page": 30,
  "why": "<p><b>(a)</b> For a slice of area <span class=\"fl-inline\">A</span> and thickness <span class=\"fl-inline\">dz</span>, the upward pressure force is <span class=\"fl-inline\">[p(z)-p(z+dz)]A</span>. Its weight is <span class=\"fl-inline\">\\rho gA\\,dz</span>. Setting these equal and taking the thin-slice limit gives <span class=\"fl-inline\">dp/dz=-\\rho g</span>.</p><p><b>(b)</b> The point at depth <span class=\"fl-inline\">h</span> has <span class=\"fl-inline\">z=-h</span>. Hence</p><span class=\"fl-display\">p(-h)-p_0=\\int_0^{-h}(-\\rho g)\\,dz=\\rho gh.</span><p><b>(c)</b> Absolute pressure there is <span class=\"fl-inline\">p_0+\\rho gh</span> if <span class=\"fl-inline\">p_0</span> is absolute. A gauge referenced to the surface reads only <span class=\"fl-inline\">\\rho gh</span>. The differential equation fixes pressure differences. The value at the surface fixes the additive constant.</p><p><b>(d)</b> When density varies, separate the variables as <span class=\"fl-inline\">dp/\\rho(p)=-g\\,dz</span>. The depth now determines pressure implicitly through</p><span class=\"fl-display\">\\int_{p_0}^{p(-h)}\\frac{dp'}{\\rho(p')}=gh.</span><p>For constant density the integral is the pressure difference divided by <span class=\"fl-inline\">\\rho</span>, recovering the first result.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 31,
  "why": "<p><b>(a)</b> Pressure and weight must cancel on each volume element. Therefore <span class=\"fl-inline\">\\nabla p=\\rho\\mathbf g</span>. In Cartesian components both horizontal pressure derivatives vanish and <span class=\"fl-inline\">\\partial_zp=-\\rho g</span>.</p><p><b>(b)</b> A gradient has zero curl. Since <span class=\"fl-inline\">\\mathbf g</span> is constant, taking the curl gives <span class=\"fl-inline\">\\nabla\\rho\\times\\mathbf g=0</span>. Thus density may vary with height, but a smooth horizontal variation in the connected column is incompatible with static equilibrium.</p><p><b>(c)</b> The pressure force per mass is <span class=\"fl-inline\">-\\nabla p/\\rho</span>. Its curl is <span class=\"fl-inline\">\\nabla\\rho\\times\\nabla p/\\rho^2</span>. Misalignment supplies a rotational acceleration that gravity cannot cancel. Fluid may rearrange until the fields admit balance. Even an admissible profile needs a separate stability test.</p><p><b>(d)</b> Choose <span class=\"fl-inline\">p=c^2\\rho</span> with constant <span class=\"fl-inline\">c&gt;0</span>. Then <span class=\"fl-inline\">dp/dz=-gp/c^2</span>. With <span class=\"fl-inline\">p(0)=p_0</span>, separation gives <span class=\"fl-inline\">p(z)=p_0 e^{-gz/c^2}</span> and <span class=\"fl-inline\">\\rho(z)=p(z)/c^2</span>. Both gradients are vertical and the pressure stays positive.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> The frame exerts a fictitious force per mass <span class=\"fl-inline\">-a\\hat{\\mathbf x}</span>. With gravity the effective field is <span class=\"fl-inline\">\\mathbf g_{\\rm eff}=-a\\hat{\\mathbf x}-g\\hat{\\mathbf z}</span>. It points down and toward the rear.</p><p><b>(b)</b> Static balance gives <span class=\"fl-inline\">\\nabla p=\\rho\\mathbf g_{\\rm eff}</span>. Therefore <span class=\"fl-inline\">dp=-\\rho(a\\,dx+g\\,dz)</span>. On the surface atmospheric pressure is uniform, so this differential vanishes along a tangent.</p><p><b>(c)</b> Setting <span class=\"fl-inline\">dp=0</span> yields <span class=\"fl-inline\">dz/dx=-a/g</span>. The liquid rises at the rear. A surface normal is parallel to effective gravity, with the outward normal pointing opposite to it.</p><p><b>(d)</b> Replace <span class=\"fl-inline\">g</span> in the slope by <span class=\"fl-inline\">g+a_z</span> when this is nonzero. If <span class=\"fl-inline\">a_z=-g</span> but <span class=\"fl-inline\">a\\ne0</span>, the effective field is horizontal and the constant-pressure surfaces are vertical. The entire apparent weight vanishes only if both <span class=\"fl-inline\">a=0</span> and <span class=\"fl-inline\">a_z=-g</span>. Then gravity supplies no relative leveling force.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> At a given time the mass is <span class=\"fl-inline\">\\int_V\\rho\\,dV</span>. The outward velocity component is <span class=\"fl-inline\">\\mathbf v\\cdot\\mathbf n</span>. Multiplying by density and area gives the signed outward mass rate through each element of the surface.</p><p><b>(b)</b> A positive net outward rate reduces stored mass. For the fixed volume,</p><span class=\"fl-display\">\\frac{d}{dt}\\int_V\\rho\\,dV=-\\oint_{\\partial V}\\rho\\mathbf v\\cdot\\mathbf n\\,dA.</span><p>The time derivative acts inside the volume integral and the surface flux becomes the integral of <span class=\"fl-inline\">\\nabla\\cdot(\\rho\\mathbf v)</span>.</p><p><b>(c)</b> Since the balance holds for every small fixed volume, the integrand vanishes wherever the fields are smooth. The product rule gives two equivalent forms.</p><span class=\"fl-display\">\\begin{aligned}\\partial_t\\rho+\\nabla\\cdot(\\rho\\mathbf v)&amp;=0,\\\\D\\rho/Dt+\\rho\\nabla\\cdot\\mathbf v&amp;=0.\\end{aligned}</span><p><b>(d)</b> Each incompressible parcel keeps its density, so <span class=\"fl-inline\">D\\rho/Dt=0</span>. At positive density this gives <span class=\"fl-inline\">\\nabla\\cdot\\mathbf v=0</span>. A material element can change shape while retaining its volume.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> The parcel moves with the local velocity, so <span class=\"fl-inline\">\\dot{\\mathbf x}(t)=\\mathbf v(\\mathbf x(t),t)</span>. Its initial position selects the path to follow.</p><p><b>(b)</b> For component <span class=\"fl-inline\">i</span>, differentiate both the explicit time dependence and each position argument. Substitution of <span class=\"fl-inline\">\\dot x_j=v_j</span> yields</p><span class=\"fl-display\">\\frac{Dv_i}{Dt}=\\partial_t v_i+\\sum_j v_j\\partial_j v_i.</span><p>The second term is the convective acceleration.</p><p><b>(c)</b> On the straight centerline only the axial velocity is nonzero. Although <span class=\"fl-inline\">\\partial_t u=0</span>, the gradient is <span class=\"fl-inline\">du/dx=U/L</span>. At <span class=\"fl-inline\">x=0</span> the product <span class=\"fl-inline\">u\\,du/dx</span> is <span class=\"fl-inline\">U^2/L</span> along the axis. Its units are acceleration.</p><p><b>(d)</b> A scalar follows the same chain rule. At the specified point <span class=\"fl-inline\">DT/Dt=\\partial_tT+u\\partial_xT=c+Ub</span>. A fixed thermometer there reads a rate <span class=\"fl-inline\">c</span>, while the moving parcel also samples the spatial gradient.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 34,
  "why": "<p><b>(a)</b> Pressure traction on an outward-facing element is <span class=\"fl-inline\">-p\\mathbf n</span>. Integrating it and applying the divergence theorem component by component gives <span class=\"fl-inline\">-\\int_V\\nabla p\\,dV</span>. Thus the local pressure force per volume is <span class=\"fl-inline\">-\\nabla p</span>.</p><p><b>(b)</b> A small volume <span class=\"fl-inline\">dV</span> has mass <span class=\"fl-inline\">\\rho\\,dV</span> and experiences body force <span class=\"fl-inline\">-\\rho\\nabla\\phi\\,dV</span>. Add pressure force and divide Newton's equation by the volume.</p><span class=\"fl-display\">\\rho\\frac{D\\mathbf v}{Dt}=-\\nabla p-\\rho\\nabla\\phi.</span><p>The derivative follows the moving fluid.</p><p><b>(c)</b> For constant density, <span class=\"fl-inline\">\\nabla\\cdot\\mathbf v=0</span> must remain true as the fluid accelerates. Taking the divergence of the velocity equation therefore constrains the pressure field, together with its boundary conditions. Pressure gradients supply the forces needed for that motion.</p><p><b>(d)</b> A general viscous force density adds <span class=\"fl-inline\">+\\mathbf f_{\\rm visc}</span> to the right side. In the stated Newtonian case it is <span class=\"fl-inline\">\\eta\\nabla^2\\mathbf v</span> for dynamic viscosity <span class=\"fl-inline\">\\eta</span>. This relaxes the inviscid assumption and permits momentum transfer through shear.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 35,
  "why": "<p><b>(a)</b> Combine continuity with streamwise Euler balance.</p><p><b>(b)</b> Use <i>Av=constant</i> and <i>v dv/ds=-(1/ρ)dp/ds</i> at constant height.</p><p><b>(c)</b> Speed rises and static pressure falls through the contraction.</p><p><b>(d)</b> Add a loss term and explain incomplete pressure recovery downstream.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 36,
  "why": "<p><b>(a)</b> Dot Euler's equation with velocity and follow a streamline.</p><p><b>(b)</b> Use the convective identity and <b><i>v</i></b> <i>·(</i> <b><i>ω</i></b> <i>×</i> <b><i>v</i></b> <i>)=0</i>.</p><p><b>(c)</b> Obtain <i>p/ρ+v<sup>2</sup>/2+φ=B</i> along a streamline.</p><p><b>(d)</b> If vorticity is zero in a connected region, show why <i>B</i> is common throughout.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 37,
  "why": "<p><b>(a)</b> Include pressure work at both ends along with kinetic and potential energies.</p><p><b>(b)</b> Use equal mass flow and divide the pressure work <i>pAv dt</i> by transported mass.</p><p><b>(c)</b> The same Bernoulli relation follows; pressure is flow work per volume.</p><p><b>(d)</b> For variable density, identify the enthalpy-like integral <i>∫ dp/ρ</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 38,
  "why": "<p><b>(a)</b> Apply Bernoulli between the free surface and the jet, then separate speed from flow rate.</p><p><b>(b)</b> Equal atmospheric pressure and negligible upper speed give <i>v=√(2gh)</i>.</p><p><b>(c)</b> Actual volume flow is smaller than geometric area times speed because the jet contracts and loses energy.</p><p><b>(d)</b> Introduce a discharge coefficient and predict its role.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Use Bernoulli along the streamline ending at the stagnation point.</p><p><b>(b)</b> Set final speed to zero to obtain <i>p<sub>0</sub>-p=ρ v<sup>2</sup>/2</i>.</p><p><b>(c)</b> Pressure difference measures dynamic pressure and therefore speed.</p><p><b>(d)</b> At appreciable Mach number, explain why a compressible relation is required.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> Distinguish local curl from global loop topology.</p><p><b>(b)</b> Compute <i>ω<sub>z</sub>=(1/r)d(rv<sub>θ</sub>)/dr=0</i> outside and <i>Γ=2π C</i> around the core.</p><p><b>(c)</b> The flow is locally irrotational but globally circulating because the domain is multiply connected.</p><p><b>(d)</b> Choose a loop not enclosing the core and show its circulation is zero.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 40,
  "why": "<p><b>(a)</b> Use a velocity potential satisfying Laplace's equation and impermeability.</p><p><b>(b)</b> Superpose uniform flow with a suitable dipole potential and inspect fore-aft symmetry.</p><p><b>(c)</b> Ideal pressure integrates to zero drag when no circulation is present.</p><p><b>(d)</b> Explain why a real viscous separated wake resolves the paradox.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 41,
  "why": "<p><b>(a)</b> Use superposition for the irrotational incompressible velocity and Bernoulli for pressure.</p><p><b>(b)</b> Compare surface speeds above and below and integrate the pressure asymmetry.</p><p><b>(c)</b> The ideal lift per span has magnitude <i>ρ U|Γ|</i>, with direction fixed by orientation.</p><p><b>(d)</b> Reverse circulation and predict the stagnation-point and lift changes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 42,
  "why": "<p><b>(a)</b> Use <b><i>v</i></b> <i>=</i> <b><i>Ω</i></b> <i>×</i> <b><i>r</i></b> and radial pressure balance.</p><p><b>(b)</b> Take curl to get <b><i>ω</i></b> <i>=2</i> <b><i>Ω</i></b>, and use <i>dp/dr=ρΩ<sup>2</sup>r</i>.</p><p><b>(c)</b> The free surface is parabolic when gravity is included.</p><p><b>(d)</b> Contrast circulation scaling with an irrotational free vortex.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> Differentiate a line integral whose path moves with the fluid.</p><p><b>(b)</b> Combine the material acceleration with the changing line element and reduce pressure and body forces to closed-loop gradients.</p><p><b>(c)</b> Under the assumptions, <i>DΓ/Dt=0</i>.</p><p><b>(d)</b> Add viscosity and identify why the proof no longer closes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 44,
  "why": "<p><b>(a)</b> Take curl of Euler and expand ∇ <i>×(</i> <b><i>v</i></b> <i>×</i> <b><i>ω</i></b> <i>)</i>.</p><p><b>(b)</b> Use zero divergences to obtain <i>D</i> <b><i>ω</i></b> <i>/Dt=(</i> <b><i>ω</i></b> <i>·</i> ∇ <i>)</i> <b><i>v</i></b>.</p><p><b>(c)</b> The left side advects vorticity and the right side stretches or tilts it.</p><p><b>(d)</b> Specialize to two-dimensional flow and show the stretching term vanishes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 45,
  "why": "<p><b>(a)</b> Conserve tube volume and frozen vorticity flux.</p><p><b>(b)</b> Relate length increase to area decrease, then keep <i>ω A</i> constant.</p><p><b>(c)</b> Vorticity magnitude grows as area shrinks, consistent with angular-momentum intuition.</p><p><b>(d)</b> Add viscosity and discuss diffusion across the tube boundary.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 46,
  "why": "<p><b>(a)</b> Do not apply the barotropic Kelvin theorem outside its assumptions.</p><p><b>(b)</b> Taking curl of <i>-</i> ∇ <i>p/ρ</i> yields a source proportional to ∇ <i>ρ×</i> ∇ <i>p/ρ<sup>2</sup></i>.</p><p><b>(c)</b> Misaligned thermodynamic surfaces can generate vorticity from an initially irrotational state.</p><p><b>(d)</b> Give an atmospheric or combustion setting where this mechanism matters.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 46,
  "why": "<p><b>(a)</b> Separate the outer inviscid region from no-slip boundary layers and wakes.</p><p><b>(b)</b> List impermeability, circulation, topology, and energy predictions, then identify where viscous gradients become large.</p><p><b>(c)</b> Potential flow may approximate outer pressure while failing for drag, separation, and circulation selection.</p><p><b>(d)</b> Specify a measurement that tests both the useful outer solution and its boundary-layer failure.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of a velocity potential, streamfunction, control-volume energy balance, or index notation is acceptable when orientation, streamline choice, and the body-force potential are declared. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include replacing the material derivative by a partial derivative, applying Bernoulli between unrelated rotational streamlines, confusing zero vorticity with zero circulation in a multiply connected region, or omitting pressure work from a flow-energy balance. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
