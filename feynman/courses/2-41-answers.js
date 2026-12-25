Feynman.add('2-41', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>For a macroscopic fluid adhering to a solid, the tangential velocity at contact matches the wall. An impermeable wall also prevents normal relative motion. Together these conditions fix the whole fluid velocity at the surface.</p>"
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>In a parallel shear flow <span class=\"fl-inline\">v_x=u(y)</span> the tangential force per unit area on a plane normal to <span class=\"fl-inline\">y</span> is <span class=\"fl-inline\">\\tau_{xy}=\\eta\\,du/dy</span>. Equal translation of all layers leaves the derivative and hence the stress unchanged.</p>"
 },
 "MCQ-03": {
  "answer": "C",
  "page": 4,
  "why": "<p>Shear stress is measured in pascals. The derivative of speed with respect to distance has units of inverse seconds. Dividing stress by this rate gives <span class=\"fl-inline\">\\mathrm{Pa\\,s}</span>, equivalently <span class=\"fl-inline\">\\mathrm{kg/(m\\,s)}</span>.</p>"
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>Divide the viscous force per volume <span class=\"fl-inline\">\\eta\\nabla^2\\mathbf v</span> by density to get acceleration. The multiplier of the velocity Laplacian becomes <span class=\"fl-inline\">\\eta/\\rho</span>. This kinematic viscosity controls momentum diffusion.</p>"
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>A Newtonian fluid resists the rate at which neighboring elements deform. The symmetric velocity gradient measures that deformation. The antisymmetric part describes local rigid rotation. For incompressible flow the symmetric part is traceless and its viscous stress is <span class=\"fl-inline\">2\\eta D</span>.</p>"
 },
 "MCQ-06": {
  "answer": "A",
  "page": 5,
  "why": "<p>The viscous stress is <span class=\"fl-inline\">\\tau_{ij}=\\eta(\\partial_jv_i+\\partial_iv_j)</span>. Taking its divergence gives a Laplacian and a gradient of divergence. Constant <span class=\"fl-inline\">\\eta</span> permits it to be taken outside the derivatives and incompressibility removes the second term.</p>"
 },
 "MCQ-07": {
  "answer": "D",
  "page": 6,
  "why": "<p>The force balance includes pressure, body force and the divergence of viscous stress. The acceleration on the left is <span class=\"fl-inline\">\\partial_t\\mathbf v+(\\mathbf v\\cdot\\nabla)\\mathbf v</span>. With constant viscosity and zero divergence the full momentum equation is</p><span class=\"fl-display\">\\rho\\frac{D\\mathbf v}{Dt}=-\\nabla p-\\rho\\nabla\\phi+\\eta\\nabla^2\\mathbf v.</span>"
 },
 "MCQ-08": {
  "answer": "A",
  "page": 6,
  "why": "<p>In a straight pipe, a uniform axial pressure gradient drives the flow. Viscous stress balances this force and the shear rate grows linearly with radius. Integrating and imposing no slip gives <span class=\"fl-inline\">u(r)=u_{\\max}(1-r^2/R^2)</span>.</p>"
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>At fixed pressure drop, length and viscosity the center speed is proportional to <span class=\"fl-inline\">R^2</span>. Integrating over a cross section supplies a second factor of <span class=\"fl-inline\">R^2</span>. Poiseuille's law is</p><span class=\"fl-display\">Q=\\frac{\\pi R^4\\Delta p}{8\\eta L}.</span>"
 },
 "MCQ-10": {
  "answer": "B",
  "page": 7,
  "why": "<p>Weight the speed by the area <span class=\"fl-inline\">2\\pi r\\,dr</span> of each annulus. The mean of the parabolic profile is</p><span class=\"fl-display\">\\frac{\\bar u}{u_{\\max}}=\\frac2{R^2}\\int_0^R(1-r^2/R^2)r\\,dr.</span><p>The integral equals <span class=\"fl-inline\">R^2/2-R^2/4=R^2/4</span>, giving a ratio of one half. A uniform average over radii would give too much weight to the fast central region.</p>"
 },
 "MCQ-11": {
  "answer": "D",
  "page": 7,
  "why": "<p>Scale a typical advective acceleration by <span class=\"fl-inline\">V^2/L</span>. The inertial force density has order <span class=\"fl-inline\">\\rho V^2/L</span> while the viscous term has order <span class=\"fl-inline\">\\eta V/L^2</span>. Dividing the first scale by the second yields <span class=\"fl-inline\">\\mathrm{Re}=\\rho VL/\\eta</span>.</p>"
 },
 "MCQ-12": {
  "answer": "C",
  "page": 8,
  "why": "<p>The Reynolds number is proportional to <span class=\"fl-inline\">\\rho</span>, <span class=\"fl-inline\">V</span> and <span class=\"fl-inline\">L</span> and inversely proportional to <span class=\"fl-inline\">\\eta</span>. For the same fluid at fixed conditions, either a greater characteristic speed or a larger body raises this ratio of inertial to viscous scales.</p>"
 },
 "MCQ-13": {
  "answer": "A",
  "page": 8,
  "why": "<p>Use <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">V</span> to scale distance and velocity and <span class=\"fl-inline\">\\rho V^2</span> to scale pressure differences. In the absence of additional force scales, viscosity enters through <span class=\"fl-inline\">1/\\mathrm{Re}</span>. Matching the equations and data supports dynamic similarity. Forces in physical units still depend on density, speed and size.</p>"
 },
 "MCQ-14": {
  "answer": "A",
  "page": 9,
  "why": "<p>For steady flow, scaling the momentum equation by <span class=\"fl-inline\">\\eta V/L^2</span> leaves the advective term multiplied by <span class=\"fl-inline\">\\mathrm{Re}</span>. When this is small the leading balance is between pressure, viscous forces and any body forces. Rapidly oscillating flow needs a separate check of local inertia.</p>"
 },
 "MCQ-15": {
  "answer": "C",
  "page": 9,
  "why": "<p>In creeping flow the stress scale is <span class=\"fl-inline\">\\eta V/a</span>. Multiplying by an area of order <span class=\"fl-inline\">a^2</span> gives the scale <span class=\"fl-inline\">\\eta a V</span>. The no-slip sphere solution fixes the factor <span class=\"fl-inline\">6\\pi</span>. The force points opposite to the relative motion.</p>"
 },
 "MCQ-16": {
  "answer": "B",
  "page": 10,
  "why": "<p>The reference force is dynamic pressure <span class=\"fl-inline\">\\rho V^2/2</span> times the projected frontal area. A cylinder broadside to the flow projects a rectangle of width <span class=\"fl-inline\">D</span> and span <span class=\"fl-inline\">\\ell</span>. Dividing the measured drag by that force gives a dimensionless coefficient.</p>"
 },
 "MCQ-17": {
  "answer": "C",
  "page": 10,
  "why": "<p>No slip fixes the surface velocity to that of the cylinder. Away from the surface the outer fluid moves. A large derivative of tangential speed in the normal direction contributes to the curl, giving intense vorticity in the near-wall layer.</p>"
 },
 "MCQ-18": {
  "answer": "D",
  "page": 11,
  "why": "<p>Shear layers from opposite sides of a bluff body can roll up and detach alternately. The vortices have opposite senses of rotation, forming two staggered rows carried downstream. This recurring arrangement is a Kármán street.</p>"
 },
 "MCQ-19": {
  "answer": "D",
  "page": 11,
  "why": "<p>Turbulent mixing can carry momentum from the faster outer stream toward the wall. The near-wall flow can then withstand an adverse pressure gradient longer before separating. A narrower wake improves rear pressure recovery, sometimes more than compensating for higher skin friction.</p>"
 },
 "MCQ-20": {
  "answer": "C",
  "page": 12,
  "why": "<p>The viscous term involves a second spatial derivative. In a layer of thickness <span class=\"fl-inline\">\\delta</span>, it can be of order <span class=\"fl-inline\">\\eta V/\\delta^2</span>. Even as <span class=\"fl-inline\">\\eta</span> becomes small, the layer may thin enough to keep the term comparable with inertia.</p>"
 },
 "MCQ-21": {
  "answer": "B",
  "page": 12,
  "why": "<p>For a laminar layer over a flat plate, compare <span class=\"fl-inline\">V^2/L</span> with <span class=\"fl-inline\">\\nu V/\\delta^2</span>. Balancing these accelerations gives <span class=\"fl-inline\">\\delta^2\\sim\\nu L/V</span>. Dividing by <span class=\"fl-inline\">L^2</span> and taking a square root gives the inverse square root of Reynolds number.</p>"
 },
 "MCQ-22": {
  "answer": "A",
  "page": 13,
  "why": "<p>In a steady purely azimuthal flow depending only on <span class=\"fl-inline\">r</span>, the tangential viscous equation is <span class=\"fl-inline\">v_\\theta''+v_\\theta'/r-v_\\theta/r^2=0</span>. Trying <span class=\"fl-inline\">r^n</span> gives <span class=\"fl-inline\">n^2=1</span>. The two independent radial powers yield <span class=\"fl-inline\">Ar+B/r</span>, with constants set by the walls.</p>"
 },
 "MCQ-23": {
  "answer": "D",
  "page": 13,
  "why": "<p>Neighboring rings deform when their angular speeds differ. For an azimuthal velocity, the shear rate is <span class=\"fl-inline\">r\\,d(v_\\theta/r)/dr</span>, which expands to <span class=\"fl-inline\">dv_\\theta/dr-v_\\theta/r</span>. The geometric term removes rigid rotation.</p>"
 },
 "MCQ-24": {
  "answer": "C",
  "page": 14,
  "why": "<p>An outwardly displaced ring tends to retain its specific angular momentum <span class=\"fl-inline\">r v_\\theta</span>. If its squared value decreases outward, the ring has excess centrifugal acceleration at its new radius and can move farther out. Viscosity can suppress this tendency at low speeds.</p>"
 },
 "MCQ-25": {
  "answer": "D",
  "page": 15,
  "why": "<p>The Navier–Stokes equations support different solutions under different driving conditions. As rotation increases, a steady state can become unstable to perturbations. The new solution can have additional spatial structure or time dependence even with steady motor speeds.</p>"
 },
 "MCQ-26": {
  "answer": "A",
  "page": 15,
  "why": "<p>In the wall frame the solid has zero velocity. Impermeability sets the normal component to zero, and no slip sets both tangential components to zero. Fluid even a short distance away can move and sustain a shear stress.</p>"
 },
 "MCQ-27": {
  "answer": "B",
  "page": 16,
  "why": "<p>The relation <span class=\"fl-inline\">\\tau=\\eta\\,du/dy</span> is linear at fixed viscosity. Replacing the gradient by twice its value produces twice the stress. The local heating rate per volume, which contains another factor of the gradient, would quadruple.</p>"
 },
 "MCQ-28": {
  "answer": "A",
  "page": 16,
  "why": "<p>Kinematic viscosity is <span class=\"fl-inline\">\\eta/\\rho</span>. Dividing <span class=\"fl-inline\">\\mathrm{kg/(m\\,s)}</span> by <span class=\"fl-inline\">\\mathrm{kg/m^3}</span> gives <span class=\"fl-inline\">\\mathrm{m^2/s}</span>. These are the units of a diffusivity, consistent with the spread of velocity changes by viscosity.</p>"
 },
 "MCQ-29": {
  "answer": "B",
  "page": 17,
  "why": "<p>Substitute <span class=\"fl-inline\">2\\rho</span> into <span class=\"fl-inline\">\\nu=\\eta/\\rho</span> without changing the numerator. The ratio is <span class=\"fl-inline\">1/2</span>. The same viscous force per volume now accelerates twice as much mass per volume.</p>"
 },
 "MCQ-30": {
  "answer": "B",
  "page": 17,
  "why": "<p>For rotation about <span class=\"fl-inline\">z</span>, <span class=\"fl-inline\">v_x=-\\Omega y</span> and <span class=\"fl-inline\">v_y=\\Omega x</span>. The two cross derivatives cancel in the symmetric gradient and the diagonal derivatives vanish. The vorticity is nonzero, but neighboring particles retain their separation.</p>"
 },
 "MCQ-31": {
  "answer": "A",
  "page": 18,
  "why": "<p>If velocity changes by order <span class=\"fl-inline\">U</span> over a distance <span class=\"fl-inline\">\\delta</span>, the second derivative can be of order <span class=\"fl-inline\">U/\\delta^2</span>. The small thickness of a boundary layer can compensate the small factor <span class=\"fl-inline\">\\eta</span>. A uniform gradient alone would produce constant stress with zero divergence.</p>"
 },
 "MCQ-32": {
  "answer": "D",
  "page": 19,
  "why": "<p>Dropping the viscous stress leaves <span class=\"fl-inline\">\\rho D\\mathbf v/Dt=-\\nabla p-\\rho\\nabla\\phi</span>. This is Euler's equation. The convective acceleration remains, and incompressibility must still be imposed.</p>"
 },
 "MCQ-33": {
  "answer": "B",
  "page": 19,
  "why": "<p>Symmetry gives zero slope at <span class=\"fl-inline\">r=0</span> and no slip gives zero speed at <span class=\"fl-inline\">r=R</span>. Between them the speed decreases quadratically with distance from the axis. The centerline therefore has the greatest speed.</p>"
 },
 "MCQ-34": {
  "answer": "D",
  "page": 20,
  "why": "<p>The speed profile at a given fraction of the radius scales up by four, and the cross-sectional area also increases by four. The product is <span class=\"fl-inline\">2^4=16</span> times the initial rate.</p>"
 },
 "MCQ-35": {
  "answer": "A",
  "page": 20,
  "why": "<p>For this profile the mean is half the maximum. The maximum is the centerline value, so the area-weighted mean is <span class=\"fl-inline\">4/2=2\\,\\mathrm{m/s}</span>. Multiplying this mean by pipe area gives the volume rate.</p>"
 },
 "MCQ-36": {
  "answer": "D",
  "page": 21,
  "why": "<p>Start with <span class=\"fl-inline\">\\mathrm{Re}=\\rho VL/\\eta</span>. Substitute <span class=\"fl-inline\">\\eta=\\rho\\nu</span> and cancel density. The product of speed and length has the same units as kinematic viscosity, so their ratio is dimensionless.</p>"
 },
 "MCQ-37": {
  "answer": "C",
  "page": 22,
  "why": "<p>Dividing <span class=\"fl-inline\">\\rho VL</span> by <span class=\"fl-inline\">2\\eta</span> instead of <span class=\"fl-inline\">\\eta</span> cuts the Reynolds number in half. The viscous term becomes relatively more important at the specified scale.</p>"
 },
 "MCQ-38": {
  "answer": "B",
  "page": 22,
  "why": "<p>The Mach number is <span class=\"fl-inline\">M=V/c</span>. A pressure change of order <span class=\"fl-inline\">\\rho V^2</span> can produce a fractional density change of order <span class=\"fl-inline\">V^2/c^2</span>. Equal Reynolds numbers alone leave this compressibility effect unconstrained.</p>"
 },
 "MCQ-39": {
  "answer": "A",
  "page": 23,
  "why": "<p>The creeping-flow equations and their no-slip velocity data scale linearly with the imposed speed. Doubling the speed doubles velocity gradients, pressure differences and hence the drag. This holds while the flow remains in the same regime.</p>"
 },
 "MCQ-40": {
  "answer": "B",
  "page": 23,
  "why": "<p>The force magnitude <span class=\"fl-inline\">6\\pi\\eta aV</span> is proportional to dynamic viscosity. With the same radius and speed, the ratio of the two drags is the viscosity ratio, or two.</p>"
 },
 "MCQ-41": {
  "answer": "C",
  "page": 24,
  "why": "<p>Nondimensionalizing the force removes its reference units. It does not eliminate the dependence of separation, wall shear and the wake on the ratio of inertia to viscosity. For example, separation can shift abruptly as a boundary layer changes state.</p>"
 },
 "MCQ-42": {
  "answer": "A",
  "page": 25,
  "why": "<p>Viscosity diffuses momentum away from the surface. Advection also transports vorticity along the cylinder, and separated layers can carry it into the wake. The two sides of the body typically supply opposite signs.</p>"
 },
 "MCQ-43": {
  "answer": "C",
  "page": 25,
  "why": "<p>Each side takes a turn at low pressure, producing an alternating transverse force. Drag can also fluctuate. In idealized symmetric shedding the lift changes sign every half cycle while drag repeats, giving a prominent drag frequency twice the lift frequency.</p>"
 },
 "MCQ-44": {
  "answer": "D",
  "page": 26,
  "why": "<p>Transition before separation can shift the separation point downstream. The rapid change in pressure drag over a narrow range of Reynolds numbers is called the drag crisis. Its location depends on surface roughness and incoming disturbances.</p>"
 },
 "MCQ-45": {
  "answer": "B",
  "page": 26,
  "why": "<p>Removing the Laplacian lowers the spatial differential order. For the ideal outer problem the normal velocity is fixed by impermeability. Imposing a prescribed tangential velocity as well can overconstrain that problem. A thin viscous layer can supply the missing adjustment in a real fluid.</p>"
 },
 "MCQ-46": {
  "answer": "C",
  "page": 27,
  "why": "<p>The ratio of new to old relative thickness is <span class=\"fl-inline\">4^{-1/2}=1/2</span>. If the length used to form Reynolds number changes, the dimensional thickness can change differently.</p>"
 },
 "MCQ-47": {
  "answer": "C",
  "page": 28,
  "why": "<p>Rigid rotation requires one angular speed <span class=\"fl-inline\">v_\\theta/r</span> everywhere. In the general solution that speed is <span class=\"fl-inline\">A+B/r^2</span>. Therefore <span class=\"fl-inline\">B=0</span> and <span class=\"fl-inline\">A=\\Omega</span> satisfy both walls when their angular speeds are equal.</p>"
 },
 "MCQ-48": {
  "answer": "D",
  "page": 28,
  "why": "<p>The radial slope is <span class=\"fl-inline\">\\Omega</span> and <span class=\"fl-inline\">v_\\theta/r=\\Omega</span>. The difference is zero. Distances between particles do not change in this motion, even though linear speed grows with radius.</p>"
 },
 "MCQ-49": {
  "answer": "A",
  "page": 29,
  "why": "<p>Radial and axial motion can develop into stacked, counter-rotating toroidal cells around the inner cylinder. Each axisymmetric cell transports angular momentum between radii. These are Taylor vortices.</p>"
 },
 "MCQ-50": {
  "answer": "B",
  "page": 29,
  "why": "<p>Further instabilities can make the cells wavy, then introduce additional time scales and irregular fluctuations. Turbulence is possible. The precise sequence depends on both rotation rates, the gap and the end conditions.</p>"
 },
 "FRQ-01": {
  "page": 30,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\mathbf v=u(y)\\hat{\\mathbf x}</span>, a particle sees no change along its path. Only the transverse viscous derivative remains in the axial equation, giving <span class=\"fl-inline\">\\eta u''=0</span>. No slip sets <span class=\"fl-inline\">u(0)=0</span> and <span class=\"fl-inline\">u(h)=U</span>.</p><p><b>(b)</b> Two integrations give <span class=\"fl-inline\">u=c_1y+c_2</span>. The lower plate sets <span class=\"fl-inline\">c_2=0</span> and the upper gives <span class=\"fl-inline\">c_1=U/h</span>. Hence <span class=\"fl-inline\">u(y)=Uy/h</span> and the shear stress is uniform, <span class=\"fl-inline\">\\tau_{xy}=\\eta U/h</span>.</p><p><b>(c)</b> The liquid resists the motion of the top plate. An equal forward force <span class=\"fl-inline\">F=\\eta AU/h</span> maintains its speed. Solving for viscosity gives <span class=\"fl-inline\">\\eta=Fh/(AU)</span>, assuming edge forces and bearing friction have been removed from the reading.</p><p><b>(d)</b> With <span class=\"fl-inline\">u(0)=u(h)=U</span> the linear solution is constant. Its derivative and the fluid shear both vanish. The stress measures differential motion between neighboring layers.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 31,
  "why": "<p><b>(a)</b> In the plane the only nonzero gradient entries are <span class=\"fl-inline\">A_{xy}=s-\\Omega</span> and <span class=\"fl-inline\">A_{yx}=\\Omega</span>. The symmetric part has <span class=\"fl-inline\">D_{xy}=D_{yx}=s/2</span>. The antisymmetric part has <span class=\"fl-inline\">W_{xy}=-W_{yx}=s/2-\\Omega</span>.</p><p><b>(b)</b> Incompressibility gives zero trace. The deviatoric stress is <span class=\"fl-inline\">\\tau=2\\eta D</span>. Its shear entries are <span class=\"fl-inline\">\\tau_{xy}=\\tau_{yx}=\\eta s</span> and its normal components vanish.</p><p><b>(c)</b> The power dissipated per unit volume is <span class=\"fl-inline\">\\tau_{ij}\\partial_jv_i</span>. A symmetric stress contracted with an antisymmetric gradient gives zero, so only the symmetric part contributes.</p><span class=\"fl-display\">2\\eta D_{ij}D_{ij}=2\\eta[2(s/2)^2]=\\eta s^2.</span><p>This is nonnegative for positive viscosity.</p><p><b>(d)</b> The vorticity <span class=\"fl-inline\">2\\Omega-s</span> along <span class=\"fl-inline\">z</span> changes with <span class=\"fl-inline\">\\Omega</span>. The strain rate, viscous stress and heating remain unchanged because rigid rotation preserves separations. A pressure field required to maintain the motion can still change.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> Dynamic viscosity <span class=\"fl-inline\">\\eta</span> is the ratio of shear stress to shear rate in simple Newtonian shear. Kinematic viscosity <span class=\"fl-inline\">\\nu=\\eta/\\rho</span> measures momentum diffusion relative to the fluid's inertia.</p><p><b>(b)</b> Dividing the stress by the rate gives <span class=\"fl-inline\">\\eta=0.60/30=0.020\\,\\mathrm{Pa\\,s}</span>. Dividing this by <span class=\"fl-inline\">800\\,\\mathrm{kg/m^3}</span> gives <span class=\"fl-inline\">\\nu=2.5\\times10^{-5}\\,\\mathrm{m^2/s}</span>.</p><p><b>(c)</b> A pascal is <span class=\"fl-inline\">\\mathrm{kg/(m\\,s^2)}</span>. Dividing by <span class=\"fl-inline\">\\mathrm{s^{-1}}</span> leaves <span class=\"fl-inline\">\\mathrm{kg/(m\\,s)}</span> for dynamic viscosity. Dividing once more by density cancels the mass and gives area per time, as expected for a diffusivity.</p><p><b>(d)</b> Temperature can change both the stress at a given shear rate and the density. Measure the new stress–rate slope and density at the new temperature, or use calibrated temperature-dependent values. Then recompute their ratio.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> The viscous stress is <span class=\"fl-inline\">\\tau_{ij}=2\\eta D_{ij}</span>. Opposing tractions on a small box combine to give the force per volume <span class=\"fl-inline\">f_i=\\partial_j\\tau_{ij}</span>. This leaves the pressure term separate.</p><p><b>(b)</b> Take <span class=\"fl-inline\">\\eta</span> outside the derivatives and commute mixed derivatives for smooth fields. With repeated <span class=\"fl-inline\">j</span> summed,</p><span class=\"fl-display\">\\begin{aligned}f_i&amp;=\\eta\\,\\partial_j(\\partial_jv_i+\\partial_i v_j)\\\\&amp;=\\eta\\nabla^2v_i+\\eta\\,\\partial_i(\\partial_jv_j).\\end{aligned}</span><p><b>(c)</b> The last term vanishes because <span class=\"fl-inline\">\\partial_jv_j=0</span>. Hence <span class=\"fl-inline\">\\mathbf f=\\eta\\nabla^2\\mathbf v</span>. Multiplying <span class=\"fl-inline\">\\mathrm{Pa\\,s}</span> by the units of a velocity curvature gives <span class=\"fl-inline\">\\mathrm{Pa/m}=\\mathrm{N/m^3}</span>.</p><p><b>(d)</b> A compressible Newtonian law can distinguish the traceless part <span class=\"fl-inline\">D'</span> from the expansion rate <span class=\"fl-inline\">\\theta=\\nabla\\cdot\\mathbf v</span>. Its viscous stress may be written <span class=\"fl-inline\">2\\eta D'+\\zeta\\theta I</span>. The bulk viscosity <span class=\"fl-inline\">\\zeta</span> controls resistance to dilation. Uniform dilation can produce this stress even when its divergence is zero.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> With only axial velocity independent of <span class=\"fl-inline\">z</span>, the convective term is zero. The axial pressure gradient is <span class=\"fl-inline\">-\\Delta p/L</span>. The remaining equation and boundary conditions are</p><span class=\"fl-display\">\\frac{\\eta}{r}\\frac{d}{dr}(ru')=-\\frac{\\Delta p}{L},\\qquad u(R)=0.</span><p>The velocity must be finite and smooth at <span class=\"fl-inline\">r=0</span>.</p><p><b>(b)</b> Multiply by <span class=\"fl-inline\">r/\\eta</span> and integrate to find <span class=\"fl-inline\">ru'=-\\Delta p\\,r^2/(2\\eta L)+C</span>. A nonzero <span class=\"fl-inline\">C</span> gives a singular <span class=\"fl-inline\">C/r</span> contribution to the derivative. Thus <span class=\"fl-inline\">C=0</span> and <span class=\"fl-inline\">u'=-\\Delta p\\,r/(2\\eta L)</span>.</p><p><b>(c)</b> Integrate once more, choosing the constant to set the wall velocity to zero.</p><span class=\"fl-display\">u(r)=\\frac{\\Delta p}{4\\eta L}(R^2-r^2).</span><p>The center is the maximum and the slope at the axis vanishes.</p><p><b>(d)</b> The pressure drop still fixes the slope. Slip adds the constant <span class=\"fl-inline\">b\\Delta p R/(2\\eta L)</span> to every velocity. Multiplying that offset by <span class=\"fl-inline\">\\pi R^2</span> gives the extra flow. The rate is <span class=\"fl-inline\">1+4b/R</span> times the no-slip value.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 34,
  "why": "<p><b>(a)</b> A ring of radius <span class=\"fl-inline\">r</span> and width <span class=\"fl-inline\">dr</span> has area <span class=\"fl-inline\">2\\pi r\\,dr</span>. Its volume contribution per time is <span class=\"fl-inline\">u(r)2\\pi r\\,dr</span>. Add these contributions from <span class=\"fl-inline\">0</span> to <span class=\"fl-inline\">R</span>.</p><p><b>(b)</b> Pull out the constant factor and integrate the two powers separately.</p><span class=\"fl-display\">\\begin{aligned}Q&amp;=\\frac{\\pi\\Delta p}{2\\eta L}\\int_0^R(R^2r-r^3)\\,dr\\\\&amp;=\\frac{\\pi\\Delta p}{2\\eta L}\\left(\\frac{R^4}2-\\frac{R^4}4\\right)\\\\&amp;=\\frac{\\pi R^4\\Delta p}{8\\eta L}.\\end{aligned}</span><p><b>(c)</b> Dividing by <span class=\"fl-inline\">\\pi R^2</span> gives <span class=\"fl-inline\">\\bar u=\\Delta p R^2/(8\\eta L)</span>, half the center speed. At fixed pressure drop a factor <span class=\"fl-inline\">R^2</span> comes from the area and another from the velocity scale.</p><p><b>(d)</b> Solve for <span class=\"fl-inline\">\\Delta p=8\\eta LQ/(\\pi R^4)</span>. Substituting <span class=\"fl-inline\">R/2</span> multiplies the required pressure difference by <span class=\"fl-inline\">2^4=16</span>. The mean speed also increases fourfold at fixed <span class=\"fl-inline\">Q</span>, so the laminar assumption needs checking.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 35,
  "why": "<p><b>(a)</b> The reduced steady differential equation is linear.</p><p><b>(b)</b> Superpose a linear Couette profile and a parabolic pressure-driven profile satisfying both walls.</p><p><b>(c)</b> Depending on signs, backflow can occur near one wall even when net flow is forward.</p><p><b>(d)</b> Find the pressure gradient that makes total volume flow zero.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 36,
  "why": "<p><b>(a)</b> Compare characteristic inertial and viscous force densities.</p><p><b>(b)</b> Form <i>(ρ V<sup>2</sup>/L)/(η V/L<sup>2</sup>)=ρ VL/η</i>.</p><p><b>(c)</b> This dimensionless Reynolds number multiplies the relative importance of the terms.</p><p><b>(d)</b> Choose a different characteristic length and explain why the numerical value and interpretation change.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 37,
  "why": "<p><b>(a)</b> Match Reynolds number and corresponding dimensionless boundaries.</p><p><b>(b)</b> Set <i>ρ<sub>m</sub>V<sub>m</sub>L<sub>m</sub>/η<sub>m</sub>=ρ<sub>p</sub>V<sub>p</sub>L<sub>p</sub>/η<sub>p</sub></i> and solve for the unknown.</p><p><b>(c)</b> Dimensionless pressure and velocity fields match under incompressible assumptions.</p><p><b>(d)</b> If Mach or free-surface effects matter, name another number that must be matched.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 38,
  "why": "<p><b>(a)</b> Balance buoyancy-corrected weight with Stokes drag at terminal speed.</p><p><b>(b)</b> Use <i>(4π a<sup>3</sup>/3)(ρ<sub>s</sub>-ρ<sub>f</sub>)g=6πη aV<sub>t</sub></i>.</p><p><b>(c)</b> Obtain <i>V<sub>t</sub>=2a<sup>2</sup>(ρ<sub>s</sub>-ρ<sub>f</sub>)g/(9η)</i>.</p><p><b>(d)</b> Double radius and discuss both predicted speed and whether the low-Reynolds assumption remains valid.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Use no-slip vorticity generation, separation, shedding, transition, and wake structure.</p><p><b>(b)</b> Organize steady creeping, recirculating, periodic shedding, turbulent boundary-layer, and drag-crisis regimes.</p><p><b>(c)</b> Relate each regime to qualitative changes in <i>C<sub>D</sub></i> and force unsteadiness.</p><p><b>(d)</b> Explain why critical values depend on roughness, blockage, and disturbances.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> Alternating vorticity produces periodic transverse force.</p><p><b>(b)</b> Relate shedding frequency to a dimensionless frequency based on <i>D</i> and <i>V</i>, without assuming it is universal.</p><p><b>(c)</b> Resonance can produce large vortex-induced vibration when shedding approaches a structural frequency.</p><p><b>(d)</b> Change tension or add a helical strake and predict the diagnostic effect.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 40,
  "why": "<p><b>(a)</b> Boundary-layer transition can alter separation before the entire wake becomes simple.</p><p><b>(b)</b> Explain how stronger cross-stream momentum transport lets near-wall flow resist adverse pressure gradient longer.</p><p><b>(c)</b> Delayed separation narrows the wake and raises base pressure, reducing pressure drag.</p><p><b>(d)</b> Add surface roughness and discuss why transition location and crisis Reynolds number shift.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 41,
  "why": "<p><b>(a)</b> Balance streamwise convection with transverse momentum diffusion.</p><p><b>(b)</b> Set <i>V<sup>2</sup>/L~ν V/δ<sup>2</sup></i> and solve.</p><p><b>(c)</b> <i>δ/L~Re<sub>L</sub><sup>−1/2</sup></i>, with wall shear scaling as <i>η V/δ</i>.</p><p><b>(d)</b> State why this estimate is not a turbulent or separated-flow law.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 42,
  "why": "<p><b>(a)</b> Viscosity multiplies the highest spatial derivative and supplies extra boundary conditions.</p><p><b>(b)</b> Show that if <i>δ<sup>2</sup>~ν L/V</i>, then <i>ν V/δ<sup>2</sup>~ V<sup>2</sup>/L</i> remains finite.</p><p><b>(c)</b> The physical small-viscosity solution contains a thin layer absent from exact Euler flow.</p><p><b>(d)</b> Describe an outer-inner matched test of the result.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> Taking curl of Navier-Stokes adds <i>ν</i> ∇ <i><sup>2</sup></i> <b><i>ω</i></b> to ideal transport.</p><p><b>(b)</b> Compare diffusion distance <i>ℓ<sub>d</sub>~√(ν t)</i> with advective distance <i>Vt</i>.</p><p><b>(c)</b> Viscosity smooths and spreads vorticity even when its coefficient is small.</p><p><b>(d)</b> Estimate the time for wall-generated vorticity to diffuse across a gap.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 44,
  "why": "<p><b>(a)</b> Assume steady axisymmetric azimuthal flow and enforce no-slip at both radii.</p><p><b>(b)</b> Integrate constant torque to obtain <i>v<sub>θ</sub>=Ar+B/r</i>, then solve two linear boundary equations.</p><p><b>(c)</b> The result includes rigid rotation and differential shear; torque is proportional to <i>B</i>.</p><p><b>(d)</b> Take the narrow-gap limit and recover approximately planar Couette flow.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 45,
  "why": "<p><b>(a)</b> Use <i>τ<sub>rθ</sub>=η r d(v<sub>θ</sub>/r)/dr</i> and cylindrical area and lever arm.</p><p><b>(b)</b> Express constant torque in terms of <i>η</i>, length, radii, and angular-velocity difference.</p><p><b>(c)</b> Measured torque yields dynamic viscosity when end effects and geometry are calibrated.</p><p><b>(d)</b> Explain how end plates bias the inferred viscosity.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 46,
  "why": "<p><b>(a)</b> Centrifugal stability depends on angular momentum versus radius.</p><p><b>(b)</b> Follow a displaced ring while conserving angular momentum and compare centrifugal demand with surrounding pressure support.</p><p><b>(c)</b> Beyond a geometry-dependent threshold, axisymmetric toroidal Taylor cells appear.</p><p><b>(d)</b> Increase rotation further and describe wavy, modulated, and turbulent transitions.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 46,
  "why": "<p><b>(a)</b> Do not infer equal stability from the base shear difference alone.</p><p><b>(b)</b> Compare absolute angular-momentum profiles and radial centrifugal response.</p><p><b>(c)</b> Outer-driven flow can remain stable where inner-driven flow develops Taylor vortices.</p><p><b>(d)</b> Counter-rotate both cylinders and explain why a separate parameter pair is needed.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent use of kinematic viscosity <i>ν=η/ρ</i>, stress-divergence notation, a nondimensional equation, or a control-volume momentum balance is acceptable when the velocity and stress signs are consistent. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include confusing dynamic and kinematic viscosity, applying no-penetration instead of no-slip, dropping viscosity before satisfying wall conditions, reversing a pressure-gradient sign, or assuming equal Reynolds number guarantees similarity when compressibility or free surfaces add another dimensionless group. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
