Feynman.add('2-40', 'lessons', [
 {
  "id": "1",
  "title": "Hydrostatics",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can a fluid at rest support normal pressure forces, and when can pressure balance a conservative body force everywhere?</p>"
   },
   {
    "body": "<p>A static ordinary fluid has no sustained shear stress. On every small plane the stress is normal and, by torque and force balance, its magnitude is independent of plane orientation at a point; call it pressure <i>p</i>. A pressure gradient exerts force density <i>-</i> ∇ <i>p</i>. Let the body force per unit mass be <i>-</i> ∇ <i>φ</i>, where <i>φ=gz</i> near Earth's surface with <i>z</i> upward.</p><span class=\"fl-display\">-\\nabla  p-\\rho \\nabla \\phi =\\mathbf 0,\\quad p+\\rho \\phi =C</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>In a rectangular fluid element of length <span class=\"fl-inline\">dx</span> and face area <span class=\"fl-inline\">A</span>, the pressure pushes inward at both ends. Expand the pressure at the second face through first order.</p><span class=\"fl-display\">F_x=[p(x)-p(x+dx)]A\\simeq-\\partial_xp\\,A\\,dx</span><p>Divide by the volume and add the body force per volume. Static balance in all three directions gives</p><span class=\"fl-display\">\\nabla p=-\\rho\\nabla\\phi.</span><p>For constant density this makes <span class=\"fl-inline\">p+\\rho\\phi</span> constant throughout a connected region. With <span class=\"fl-inline\">\\phi=gz</span> and <span class=\"fl-inline\">z</span> upward, <span class=\"fl-inline\">dp/dz=-\\rho g</span>. If the density is a function of pressure alone, divide by <span class=\"fl-inline\">\\rho(p)</span> before integrating.</p><span class=\"fl-display\">\\int_{p_1}^{p_2}\\frac{dp}{\\rho(p)}=-(\\phi_2-\\phi_1)</span><p>Pressure is continuous across an ordinary static interface with negligible surface tension. Its gradient can change when the density changes.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Pressure is a scalar field but its gradient is a vector force density. Equal pressure in all directions does not mean equal pressure at all positions. Static equilibrium imposes an integrability condition: an arbitrary density pattern cannot usually balance a conservative body force with one scalar pressure. Misaligned density and pressure surfaces can drive convection. Interfaces and free surfaces add their own pressure conditions.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Pressure increases downward in positive density under gravity. The units of <i>p/ρ</i> and <i>φ</i> are energy per mass. At the same height in a connected constant-density static fluid, pressure is equal. Setting <i>g=0</i> makes pressure uniform unless other body forces or boundaries intervene.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The relation neglects flow, viscous normal stresses, capillarity, rapidly varying acceleration, and nonconservative body forces. Surface tension creates pressure jumps across curved interfaces. In a rotating frame, centrifugal potential can be included only after stating the frame.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A fluid at rest can support pressure but not a persistent shear stress. Pressure is not caused only by weight; boundary loads also determine its reference value. The formula <i>p=p<sub>0</sub>+ρ gh</i> assumes nearly constant density and a chosen vertical sign.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Manometers, dams, buoyancy, atmospheres, hydraulic systems, and rotating free surfaces all begin with local pressure balance and carefully declared boundary values.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-40T-05-14.webp\" alt=\"Hydrostatic Pressure · pressure is isotropic at rest and increases with depth to balance weight\"></button><figcaption>Opposing pressure faces and a conservative body force produce the hydrostatic gradient.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Water in a cylindrical bucket has settled into uniform rotation at <span class=\"fl-inline\">\\Omega=4.0\\,\\mathrm{rad/s}</span>. The bucket radius is 0.20 m. How high is the free surface at the rim relative to the center?</p><p>In the rotating frame the fluid is at rest. Pressure increases radially outward to balance the centrifugal force and decreases upward to balance gravity. Along the atmospheric surface these changes must cancel.</p><span class=\"fl-display\">dp=\\rho\\Omega^2 r\\,dr-\\rho g\\,dz=0.</span><p>Integrate from the center to radius <span class=\"fl-inline\">r</span>.</p><span class=\"fl-display\">z(r)-z(0)=\\frac{\\Omega^2r^2}{2g}.</span><p>With <span class=\"fl-inline\">g=9.8\\,\\mathrm{m/s^2}</span> this gives a 0.0327 m rise, or about 3.3 cm. The density cancels because the two body forces on the same volume are both proportional to its mass.</p>",
    "heading": "Worked example - The surface of a spinning bucket",
    "kind": "example"
   },
   {
    "body": "<p>If no water spills and the center stays covered, has the rim risen 3.3 cm above the original flat level? Use conservation of volume.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The center has fallen too. Averaging <span class=\"fl-inline\">r^2</span> over the circular area gives <span class=\"fl-inline\">\\int_0^R r^2(2\\pi r)\\,dr/(\\pi R^2)=R^2/2</span>. The original level lies halfway between the new center and rim heights. The rim rises by about 1.6 cm.</p>"
   },
   {
    "heading": "Self-check · Compare two equal climbs",
    "kind": "check",
    "body": "<p>In an isothermal model atmosphere let <span class=\"fl-inline\">p=c_T^2\\rho</span> with constant <span class=\"fl-inline\">c_T</span> and take <span class=\"fl-inline\">g</span> constant. If the pressure falls by 20 percent in the first kilometer, what fraction of its starting value remains after two kilometers?</p>",
    "answer": "<p>Substitute <span class=\"fl-inline\">\\rho=p/c_T^2</span> into the vertical balance and integrate.</p><span class=\"fl-display\">\\frac{dp}{p}=-\\frac{g}{c_T^2}\\,dz,\\qquad \\frac{p(z)}{p(0)}=e^{-gz/c_T^2}</span><p>Each equal climb multiplies pressure by the same factor. The fraction left is <span class=\"fl-inline\">0.80^2=0.64</span>. The second kilometer has a smaller absolute drop because the fluid is less dense.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The equations of motion",
  "page": 5,
  "groups": [
   {
    "body": "<p>How does one follow a moving fluid parcel while describing fields at fixed positions, and which local equations govern ideal incompressible flow?</p>"
   },
   {
    "body": "<p>Use an Eulerian velocity field <b><i>v</i></b> <i>(</i> <b><i>x</i></b> <i>,t)</i>, density <i>ρ(</i> <b><i>x</i></b> <i>,t)</i>, and pressure <i>p(</i> <b><i>x</i></b> <i>,t)</i>. A parcel moves through spatial gradients, so its acceleration is the material derivative. Mass conservation supplies continuity. In dry-water theory viscosity is neglected, and a conservative body force is written through <i>φ</i>.</p><span class=\"fl-display\">\\frac{\\partial \\rho }{\\partial t}+\\nabla \\cdot (\\rho \\mathbf v)=0,\\quad\\frac{D\\mathbf v}{Dt}=\\frac{\\partial \\mathbf v}{\\partial t}+(\\mathbf v\\cdot \\nabla )\\mathbf v=-\\frac{\\nabla  p}\\rho -\\nabla \\phi</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p><b>Mass.</b> Enclose a fixed region <span class=\"fl-inline\">V</span> and take <span class=\"fl-inline\">d\\mathbf S</span> to point outward. The mass inside decreases by the outward mass flux.</p><span class=\"fl-display\">\\frac{d}{dt}\\int_V\\rho\\,dV=-\\oint_{\\partial V}\\rho\\mathbf v\\cdot d\\mathbf S.</span><p>The divergence theorem turns the surface flux into a volume integral. Since the region was arbitrary, the integrands obey continuity. Apply the product rule to expose the rate of density change along the path.</p><span class=\"fl-display\">\\partial_t\\rho+\\nabla\\cdot(\\rho\\mathbf v)=0,</span><span class=\"fl-display\">\\frac{D\\rho}{Dt}=-\\rho\\,\\nabla\\cdot\\mathbf v.</span><p>A parcel of fixed nonzero density therefore moves in a divergence-free velocity field.</p><p><b>Acceleration.</b> A marked parcel is at <span class=\"fl-inline\">\\mathbf x(t)</span>, with <span class=\"fl-inline\">\\dot{\\mathbf x}=\\mathbf v(\\mathbf x(t),t)</span>. Differentiate each component of the measured velocity using the chain rule.</p><span class=\"fl-display\">\\frac{d}{dt}v_i(\\mathbf x(t),t)=\\partial_t v_i+\\sum_j v_j\\partial_j v_i.</span><p>The gradient term records how the parcel samples different places. The pressure force on a small volume is <span class=\"fl-inline\">-\\nabla p\\,dV</span>, since the high-pressure side pushes harder. Include a body force <span class=\"fl-inline\">-\\nabla\\phi</span> per unit mass and divide by the mass <span class=\"fl-inline\">\\rho\\,dV</span>.</p><span class=\"fl-display\">\\partial_t\\mathbf v+(\\mathbf v\\cdot\\nabla)\\mathbf v=-\\frac{\\nabla p}{\\rho}-\\nabla\\phi.</span><p><b>Rotation.</b> With <span class=\"fl-inline\">\\boldsymbol\\omega=\\nabla\\times\\mathbf v</span>, rewrite the convective term as</p><span class=\"fl-display\">(\\mathbf v\\cdot\\nabla)\\mathbf v=\\nabla\\left(\\frac{v^2}{2}\\right)+\\boldsymbol\\omega\\times\\mathbf v.</span><p>The cross product is perpendicular to the flow. In a steady flow of uniform density, projecting along a streamline now gives a constant <span class=\"fl-inline\">p/\\rho+\\phi+v^2/2</span> along that streamline.</p>",
    "heading": "Following a parcel through a velocity field"
   },
   {
    "body": "<p>A steady field can accelerate parcels because velocity may vary along their paths. Incompressible means a parcel's density does not change and the velocity divergence is zero; it does not require uniform speed. Pressure is not a separate equation of state in the incompressible model; it adjusts as a constraint enforcing divergence-free motion and boundary conditions.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Each term of Euler's equation has acceleration units. Uniform, time-independent translation makes both parts of the material acceleration vanish. In a steady nozzle with changing area only the local time derivative vanishes.</p><p>For uniform density, taking the curl eliminates the pressure term and any conservative body force. If the density varies in space, the pressure term can instead supply vorticity through</p><span class=\"fl-display\">\\nabla\\times\\left(-\\frac{\\nabla p}{\\rho}\\right)=\\frac{\\nabla\\rho\\times\\nabla p}{\\rho^2}.</span><p>An incompressible parcel can carry its density unchanged while neighboring parcels have different densities. The distinction matters when using the curl test.</p>",
    "heading": "Checks on the equation of motion"
   },
   {
    "body": "<p>Euler flow omits viscosity, no-slip layers, heat transfer, shocks, and dissipative turbulence. Constant density is accurate when pressure changes weakly affect density, often at speeds well below sound speed. A free boundary, solid impermeability, inlet data, and initial vorticity remain necessary.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The parcel acceleration is not generally <i>∂</i> <b><i>v</i></b> <i>/∂ t</i>. Nor does zero divergence imply zero vorticity. The two operators measure local expansion and local rotation, respectively, and a flow may possess either independently.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Euler and continuity equations provide the starting model for nozzles, waves, potential flow, atmospheric approximations, vortex dynamics, and the outer flow beyond thin viscous layers.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-40T-06-14.webp\" alt=\"Euler Flow · continuity accelerates a constricted stream while Bernoulli tracks energy\"></button><figcaption>A parcel samples local time change and spatial velocity gradients through the material derivative.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Near a stagnation point let <span class=\"fl-inline\">v_x=ax</span> and <span class=\"fl-inline\">v_y=-ay</span>, with <span class=\"fl-inline\">a=2.0\\,\\mathrm{s^{-1}}</span>. A droplet marking the fluid starts at <span class=\"fl-inline\">(0.010,0.040)</span> m. What happens during its first 0.35 s?</p><p>The divergence is <span class=\"fl-inline\">a-a=0</span>, consistent with constant density. Following the droplet requires the local velocity at its changing position. Separate the two differential equations and integrate.</p><span class=\"fl-display\">x=x_0 e^{at},\\qquad y=y_0 e^{-at}.</span><p>At 0.35 s its coordinates are about <span class=\"fl-inline\">(0.0201,0.0199)</span> m. Its path turns because it moves through a field that varies with position. A second time derivative gives <span class=\"fl-inline\">\\mathbf a_{\\rm parcel}=a^2(x,y)</span> even though each fixed point has time-independent velocity.</p>",
    "heading": "Worked example - A parcel in a steady stagnation flow",
    "kind": "example"
   },
   {
    "body": "<p>What simple product of the two coordinates stays fixed? Can a droplet that starts at positive <span class=\"fl-inline\">x</span> and positive <span class=\"fl-inline\">y</span> ever reach the stagnation point in this model?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Multiplying the two solutions cancels their exponential factors, so <span class=\"fl-inline\">xy=x_0y_0</span> is a positive constant. The path is a hyperbola. It cannot pass through the origin, where the product would have to vanish.</p>"
   },
   {
    "heading": "Worked example - A changing velocity field with zero horizontal acceleration",
    "kind": "example",
    "body": "<p>Modify the steady stagnation flow by taking <span class=\"fl-inline\">v_x=a(t)x</span> and <span class=\"fl-inline\">v_y=-a(t)y</span>, where <span class=\"fl-inline\">a=1/(t+t_0)</span> and <span class=\"fl-inline\">t_0&gt;0</span>. Can a probe at fixed positive <span class=\"fl-inline\">x</span> register a decreasing horizontal velocity while a marked parcel maintains its horizontal velocity?</p><p><b>Solution.</b> The divergence still vanishes. At a fixed point, <span class=\"fl-inline\">\\partial_t v_x=\\dot a x=-a^2x</span>. A parcel moving in the positive <span class=\"fl-inline\">x</span> direction samples a larger <span class=\"fl-inline\">x</span> as time passes. Its convective contribution is <span class=\"fl-inline\">v_x\\partial_xv_x=a^2x</span>. The terms cancel horizontally and add vertically.</p><span class=\"fl-display\">\\frac{Dv_x}{Dt}=0,\\qquad \\frac{Dv_y}{Dt}=2a^2y.</span><p>A direct trajectory check follows from integrating the two velocity components from <span class=\"fl-inline\">t=0</span>.</p><span class=\"fl-display\">x=x_0\\frac{t+t_0}{t_0},\\qquad y=y_0\\frac{t_0}{t+t_0}.</span><p>The first coordinate is linear in time. A stationary instrument sees different parcels go by, so its reading need not be the velocity history of any one parcel.</p>"
   },
   {
    "heading": "Self-check · Which way does the pressure rise?",
    "kind": "check",
    "body": "<p>For this time-dependent flow with uniform density and no body force, find <span class=\"fl-inline\">p(x,y,t)-p(0,0,t)</span>. Where is the pressure highest at fixed time?</p>",
    "answer": "<p>The horizontal acceleration vanishes, so <span class=\"fl-inline\">\\partial_x p=0</span>. The vertical acceleration requires <span class=\"fl-inline\">\\partial_y p=-2\\rho a^2y</span>. Integrating at fixed time gives</p><span class=\"fl-display\">p(x,y,t)-p(0,0,t)=-\\rho a(t)^2y^2.</span><p>The pressure is greatest along the entire line <span class=\"fl-inline\">y=0</span>. On either side the pressure force pushes the parcel away from that line, even when the parcel is still moving toward it.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Steady flow-Bernoulli's theorem",
  "page": 7,
  "groups": [
   {
    "body": "<p>Under exactly what conditions can pressure, kinetic energy, and potential energy be exchanged along a streamline?</p>"
   },
   {
    "body": "<p>Assume steady, inviscid flow with a conservative body force. For the displayed simple form also assume constant density. A streamline is tangent to the instantaneous velocity field; only in steady flow does it coincide with the repeated path traced by parcels. Dot Euler's equation with <b><i>v</i></b>.</p><span class=\"fl-display\">B=\\frac p\\rho +\\frac{v^2}2+\\phi ,\\quad\\mathbf v\\cdot \\nabla  B=0,\\quad\\boldsymbol\\omega=\\mathbf 0\\Rightarrow\\nabla  B=\\mathbf 0</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>In a steady inviscid flow the velocity at a fixed point is time independent, but a moving parcel can accelerate. Use <span class=\"fl-inline\">\\boldsymbol\\omega=\\nabla\\times\\mathbf v</span> to separate its convective acceleration.</p><span class=\"fl-display\">(\\mathbf v\\cdot\\nabla)\\mathbf v=\\nabla(v^2/2)+\\boldsymbol\\omega\\times\\mathbf v</span><p>Euler’s equation with constant density and a conservative body force therefore gives</p><span class=\"fl-display\">\\nabla B=\\mathbf v\\times\\boldsymbol\\omega,\\qquad B=\\frac p\\rho+\\frac{v^2}{2}+\\phi.</span><p>The right side is perpendicular to <span class=\"fl-inline\">\\mathbf v</span>. It follows that <span class=\"fl-inline\">\\mathbf v\\cdot\\nabla B=0</span> along a streamline. If the flow is irrotational, the full gradient vanishes throughout each connected region.</p><p>For a stream tube carrying a mass <span class=\"fl-inline\">dm</span>, the net pressure work is <span class=\"fl-inline\">(p_1-p_2)dm/\\rho</span>. It supplies the increase in kinetic and potential energies of that mass. In a barotropic compressible flow the corresponding pressure contribution to <span class=\"fl-inline\">B</span> is <span class=\"fl-inline\">\\int dp/\\rho(p)</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The Bernoulli constant can differ between streamlines when vorticity is present. In a connected steady irrotational region the gradient of <i>B</i> vanishes, so one constant applies throughout. Faster flow often correlates with lower pressure at equal height along the applicable streamline, but the theorem does not say that speed causes low pressure in every experiment. Both result from momentum and boundary conditions.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At zero speed Bernoulli reduces to hydrostatics. Tank efflux between a broad free surface and a small opening gives <i>v≈√(2gh)</i> when both points share atmospheric pressure. In a horizontal constriction, continuity raises speed and Bernoulli lowers static pressure. Every term has units of energy per mass.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Viscous losses, pumps, turbines, unsteady flow, heat addition, compressibility, and separated regions require modified energy equations. Applying one constant across unrelated streamlines in rotational flow is unjustified. A real sharp-edged jet contracts, so theoretical exit speed does not by itself determine discharge from the geometric hole area.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Bernoulli is not a universal formula to compare any two points. Steady is not static, and streamlines in unsteady flow are not parcel histories. A pressure recovery predicted by ideal theory can be incomplete in a real pipe because mechanical energy is dissipated.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Venturi meters, pitot tubes, tank discharge, siphons, aerodynamic outer flow, and pressure-speed diagnostics use Bernoulli only after its streamline and loss assumptions are audited.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-40T-08-13.webp\" alt=\"Bernoulli Streamline · continuity accelerates a constricted stream while Bernoulli tracks energy\"></button><figcaption>Pressure, kinetic, and potential energy per mass exchange along a steady streamline.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-40T-08-14.webp\" alt=\"Flow Energy Map · continuity accelerates a constricted stream while Bernoulli tracks energy\"></button><figcaption>A stream-tube energy map separates pressure work, kinetic energy, potential energy, and real losses.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An ideal steady siphon draws water from a broad open reservoir. Its open outlet is 2.0 m below the reservoir surface and its crest is 3.0 m above it. The tube has constant area. Find the gauge pressure at the crest, neglecting losses.</p><p>The pressure is atmospheric at both the still reservoir surface and the free jet. Bernoulli along a connecting streamline gives <span class=\"fl-inline\">v^2/(2g)=2.0</span> m. Continuity gives the same speed at the crest. Refer height to the reservoir surface.</p><span class=\"fl-display\">\\frac{p_{\\rm crest}-p_{\\rm atm}}{\\rho g}=-3.0\\,\\mathrm m-\\frac{v^2}{2g}=-5.0\\,\\mathrm m.</span><p>Thus the crest gauge pressure is about <span class=\"fl-inline\">-49</span> kPa, corresponding to roughly 52 kPa absolute at an atmospheric pressure of 101 kPa. The liquid must remain continuous for this argument to apply.</p>",
    "heading": "Worked example - The low pressure at a siphon crest",
    "kind": "example"
   },
   {
    "body": "<p>Raise the crest by 1.0 m with inlet and outlet levels unchanged. What happens to the ideal speed and the absolute crest pressure? Why is there a limit to this procedure?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The outlet drop still fixes the speed, so it remains about 6.3 m/s. The extra meter lowers the crest pressure by another 9.8 kPa to about 42 kPa absolute. Vapor formation can interrupt the liquid column if the pressure approaches the vapor pressure.</p>"
   },
   {
    "heading": "Worked Example · Compare two streamlines of a rotating bucket",
    "kind": "example",
    "body": "<p>View the spinning water from the laboratory. Its velocity is <span class=\"fl-inline\">v_\\theta=\\Omega r</span>. At a common height inside the water, is <span class=\"fl-inline\">B</span> the same on circles of radii <span class=\"fl-inline\">0.10</span> and <span class=\"fl-inline\">0.20\\,\\mathrm m</span>? Take <span class=\"fl-inline\">\\Omega=4.0\\,\\mathrm{rad/s}</span> and neglect viscous stresses in the established rotation.</p><p><b>Solution.</b> Inward centripetal acceleration requires a pressure increasing outward, <span class=\"fl-inline\">dp/dr=\\rho\\Omega^2r</span>. Integrate between the two circles. The kinetic term changes by the same amount.</p><span class=\"fl-display\">\\frac{p_2-p_1}{\\rho}=\\frac{\\Omega^2}{2}(r_2^2-r_1^2)=0.24\\,\\mathrm{J/kg}</span><span class=\"fl-display\">B_2-B_1=\\Omega^2(r_2^2-r_1^2)=0.48\\,\\mathrm{J/kg}</span><p>Each circle has constant <span class=\"fl-inline\">B</span> along it. The radial difference is allowed because solid rotation has vorticity <span class=\"fl-inline\">2\\Omega\\hat{\\mathbf z}</span>.</p>"
   },
   {
    "heading": "Self-check · Replace solid rotation by a free vortex",
    "kind": "check",
    "body": "<p>In an annulus at the same height let <span class=\"fl-inline\">v_\\theta=C/r</span> with constant <span class=\"fl-inline\">C</span>. The pressure still rises outward. What now happens to <span class=\"fl-inline\">B</span> between circles?</p>",
    "answer": "<p>Radial balance gives <span class=\"fl-inline\">dp/dr=\\rho v_\\theta^2/r=\\rho C^2/r^3</span>. This time the kinetic term decreases outward.</p><span class=\"fl-display\">\\frac{dB}{dr}=\\frac{C^2}{r^3}+\\frac{d}{dr}\\left(\\frac{C^2}{2r^2}\\right)=0</span><p>The free vortex is irrotational away from its core, so the Bernoulli constant is shared by these streamlines despite their different speeds.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Circulation",
  "page": 9,
  "groups": [
   {
    "body": "<p>How can a flow be locally irrotational yet possess nonzero circulation, and how does circulation alter pressure and lift around an obstacle?</p>"
   },
   {
    "body": "<p>Define circulation around an oriented closed contour by <i>Γ=∮ <sub>C</sub></i> <b><i>v</i></b> <i>· d</i> <b><i>ℓ</i></b>. Stokes' theorem connects it to vorticity flux through a spanning surface when that surface lies entirely in the fluid domain. A velocity potential exists locally where vorticity vanishes, but it can be multivalued around a hole or excluded vortex core.</p><span class=\"fl-display\">\\Gamma=\\oint_C\\mathbf v\\cdot  d\\boldsymbol\\ell=\\int_S\\boldsymbol\\omega\\cdot  d\\mathbf A,\\quad v_\\theta =\\frac\\Gamma{2\\pi r}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Take counterclockwise circulation as positive when seen from <span class=\"fl-inline\">+z</span>. On a circular streamline with speed component <span class=\"fl-inline\">v_\\theta(r)</span>, every element contributes <span class=\"fl-inline\">v_\\theta r\\,d\\theta</span>. For an irrotational annulus, Stokes’ theorem applied between two radii gives</p><span class=\"fl-display\">\\Gamma(r_2)-\\Gamma(r_1)=\\int_{r_1&lt;r&lt;r_2}\\omega_z\\,dA=0.</span><p>Thus <span class=\"fl-inline\">\\Gamma=2\\pi r v_\\theta</span> is constant and <span class=\"fl-inline\">v_\\theta=\\Gamma/(2\\pi r)</span>. A contour enclosing the excluded core has no spanning disk entirely within that annulus.</p><p>For uniform flow <span class=\"fl-inline\">U\\hat{\\mathbf x}</span> past a cylinder of radius <span class=\"fl-inline\">a</span>, add this circulation to the surface velocity. Bernoulli gives the surface pressure.</p><span class=\"fl-display\">v_\\theta(a)=-2U\\sin\\theta+\\frac{\\Gamma}{2\\pi a},\\qquad p=p_\\infty+\\tfrac12\\rho(U^2-v_\\theta^2)</span><p>The vertical pressure force per span is <span class=\"fl-inline\">-a\\int_0^{2\\pi}p\\sin\\theta\\,d\\theta</span>. Only the cross term in <span class=\"fl-inline\">v_\\theta^2</span> survives the integration.</p><span class=\"fl-display\">F_y'=-\\frac{\\rho U\\Gamma}{\\pi}\\int_0^{2\\pi}\\sin^2\\theta\\,d\\theta=-\\rho U\\Gamma</span><p>Positive circulation slows the flow over the top, so the ideal force is downward with this convention.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Local differential information and global topology are distinct. Zero curl guarantees zero circulation only for loops contractible through a simply connected curl-free region. Potential-flow superposition works because the incompressibility and irrotationality equations are linear, even though the full Euler equation is nonlinear. Without circulation, ideal symmetric body flow predicts zero net drag, the d'Alembert paradox.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For <span class=\"fl-inline\">\\Gamma=0.40\\,\\mathrm{m^2/s}</span>, circular speeds at <span class=\"fl-inline\">r=0.10</span> and <span class=\"fl-inline\">0.20\\,\\mathrm m</span> are <span class=\"fl-inline\">0.637</span> and <span class=\"fl-inline\">0.318\\,\\mathrm{m/s}</span>. The second contour is twice as long, giving the same circulation. Reversing either contour reverses its line integral. A loop in the curl-free region that does not wind around the core has zero circulation.</p><p>As a separate force check, with <span class=\"fl-inline\">\\rho=1.2\\,\\mathrm{kg/m^3}</span> and <span class=\"fl-inline\">U=10\\,\\mathrm{m/s}</span> this circulation gives <span class=\"fl-inline\">F_y'=-4.8\\,\\mathrm{N/m}</span>. Reversing the circulation swaps the side with lower pressure and reverses the force.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real bodies acquire circulation through viscous boundary layers, starting flow, separation, and sharp-edge conditions. Potential flow alone does not select the physically realized circulation. It also misses form drag and skin friction. The point-vortex core requires a finite or excluded short-distance model.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Irrotational does not always mean zero circulation, and zero circulation does not mean every parcel is motionless. A nonzero line integral around a hole is compatible with zero local curl outside the hole because Stokes' spanning surface cannot avoid the excluded region.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Vortices, drains, lifting airfoils, rotating cylinders, superfluid circulation, and electromagnetic analogies all depend on separating local curl from global circulation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-40T-10-16.webp\" alt=\"Circulation Loop · circulation measures loop-integrated velocity; vorticity forms oriented lines\"></button><figcaption>Contractible and core-enclosing loops distinguish zero local curl from global circulation.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A fluid moves along <span class=\"fl-inline\">x</span> with <span class=\"fl-inline\">v_x=Sy</span> and <span class=\"fl-inline\">v_y=0</span>. A counterclockwise rectangular path spans <span class=\"fl-inline\">0\\le x\\le L</span> and <span class=\"fl-inline\">0\\le y\\le h</span>. Calculate the circulation directly and compare it with the vorticity flux.</p><p>The vertical legs have no velocity component along the path. The bottom has zero velocity, and along the top the path runs toward decreasing <span class=\"fl-inline\">x</span>. Only that last contribution survives.</p><span class=\"fl-display\">\\Gamma=\\int_L^0 Sh\\,dx=-SLh.</span><p>The curl has <span class=\"fl-inline\">z</span> component <span class=\"fl-inline\">\\partial_x v_y-\\partial_y v_x=-S</span>. Its flux through the upward-oriented area is again <span class=\"fl-inline\">-SLh</span>. For <span class=\"fl-inline\">S=3\\,\\mathrm{s^{-1}}</span>, <span class=\"fl-inline\">L=2</span> m and <span class=\"fl-inline\">h=0.50</span> m the result is <span class=\"fl-inline\">-3\\,\\mathrm{m^2/s}</span>. The negative sign records a clockwise tendency.</p>",
    "heading": "Worked example - Circulation around a rectangular strip of shear flow",
    "kind": "example"
   },
   {
    "body": "<p>Add a uniform velocity <span class=\"fl-inline\">U</span> in the positive <span class=\"fl-inline\">x</span> direction. How do the top and bottom contributions change, and does the circulation change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The bottom now contributes <span class=\"fl-inline\">UL</span> and the top gives <span class=\"fl-inline\">-(U+Sh)L</span>. The uniform contributions cancel on the closed path. The circulation stays at <span class=\"fl-inline\">-SLh</span>, consistent with the zero curl of a constant velocity field.</p>"
   },
   {
    "heading": "Self-check · Resolve a finite vortex core",
    "kind": "check",
    "body": "<p>A circular vortex rotates rigidly at <span class=\"fl-inline\">\\Omega</span> for <span class=\"fl-inline\">r\\le a</span>, and the velocity outside is <span class=\"fl-inline\">v_\\theta=\\Omega a^2/r</span>. What fraction of the circulation at <span class=\"fl-inline\">2a</span> is measured at <span class=\"fl-inline\">a/2</span>? Why does Stokes’ theorem work on the entire disk now?</p>",
    "answer": "<p>Inside the core <span class=\"fl-inline\">\\Gamma(r)=2\\pi\\Omega r^2</span>. Outside, it is <span class=\"fl-inline\">2\\pi\\Omega a^2</span>. The ratio is <span class=\"fl-inline\">1/4</span>. The inner vorticity is <span class=\"fl-inline\">2\\Omega</span>, so the flux inside the whole core is</p><span class=\"fl-display\">\\int_0^a 2\\Omega\\,2\\pi r\\,dr=2\\pi\\Omega a^2.</span><p>Velocity is continuous at the join. The idealized derivative changes there, but applying Stokes’ theorem on each region cancels the common boundary contributions. There is no missing singular axis.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Vortex lines",
  "page": 10,
  "groups": [
   {
    "body": "<p>How are vorticity lines transported and stretched in an ideal fluid, and which assumptions make circulation around a material loop constant?</p>"
   },
   {
    "body": "<p>Vortex lines are tangent to <b><i>ω</i></b> <i>=</i> ∇ <i>×</i> <b><i>v</i></b>. For an inviscid barotropic fluid with conservative body force, Kelvin's theorem conserves circulation around a closed contour made of the same fluid particles. In an incompressible constant-density fluid, taking the curl of Euler gives the frozen-vorticity equation.</p><span class=\"fl-display\">\\frac{\\partial \\boldsymbol\\omega}{\\partial t}=\\nabla \\times(\\mathbf v\\times\\boldsymbol\\omega),\\quad\\frac{D\\boldsymbol\\omega}{Dt}=(\\boldsymbol\\omega\\cdot \\nabla )\\mathbf v,\\quad\\frac{D\\Gamma}{Dt}=0</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For an inviscid barotropic fluid, write the pressure term as a gradient with <span class=\"fl-inline\">dh=dp/\\rho</span>. With a conservative body force, Euler’s equation can be written</p><span class=\"fl-display\">\\partial_t\\mathbf v=\\mathbf v\\times\\boldsymbol\\omega-\\nabla(h+\\phi+v^2/2).</span><p>Taking the curl removes the gradient. Expand the remaining curl, using <span class=\"fl-inline\">\\nabla\\cdot\\boldsymbol\\omega=0</span> and, for incompressible flow, <span class=\"fl-inline\">\\nabla\\cdot\\mathbf v=0</span>.</p><span class=\"fl-display\">\\partial_t\\boldsymbol\\omega=(\\boldsymbol\\omega\\cdot\\nabla)\\mathbf v-(\\mathbf v\\cdot\\nabla)\\boldsymbol\\omega</span><p>Moving the last term to the left gives the material derivative. A velocity change along a vortex line can stretch or turn its vorticity.</p><p>For a material loop, both the velocity and the line element move. Neighboring parcel positions obey <span class=\"fl-inline\">D(d\\boldsymbol\\ell)/Dt=d\\mathbf v</span>. Thus</p><span class=\"fl-display\">\\frac{d\\Gamma}{dt}=\\oint\\frac{D\\mathbf v}{Dt}\\cdot d\\boldsymbol\\ell+\\oint\\mathbf v\\cdot d\\mathbf v</span><span class=\"fl-display\">=-\\oint d(h+\\phi)+\\oint d(v^2/2)=0.</span><p>This circulation argument also holds for compressible barotropic flow. With a spanning surface in the fluid, Stokes’ theorem equates the conserved circulation to vorticity flux.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Vortex lines cannot begin or end inside the fluid because divergence of a curl is zero; they close, reach a boundary, or extend away. Stretching a vortex tube narrows its cross-section under incompressibility and can increase vorticity magnitude, analogous to angular-momentum conservation. Two-dimensional flow lacks ordinary vortex stretching because vorticity is perpendicular to the plane and fields do not vary along it.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Initially zero vorticity remains zero in the ideal barotropic conservative model. Solid-body rotation has uniform vorticity twice the angular velocity. A stretched material vortex tube conserves vorticity flux. If viscosity, a nonbarotropic pressure-density arrangement, or a nonconservative force is added, new source terms can change circulation.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real viscosity diffuses vorticity and creates it at no-slip boundaries. Baroclinic torque arises when pressure and density gradients are not parallel. Shocks, free surfaces, magnetic forces, and unresolved turbulence can also modify the theorem. Frozen-in language follows material lines only while a smooth solution exists.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Kelvin's theorem is conditional, not a declaration that circulation can never be created. Everyday vortices begin because real fluids have boundaries, viscosity, density gradients, or external torques that violate the ideal assumptions.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Wake vortices, tornado intensification, vortex rings, propeller tips, geophysical rotation, and ideal-fluid numerical methods use vortex-line transport as their organizing picture.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-40T-12-21.webp\" alt=\"Vortex Lines · circulation measures loop-integrated velocity; vorticity forms oriented lines\"></button><figcaption>Material vortex tubes advect, tilt, stretch, and conserve flux in ideal flow.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Suppose a smooth inviscid incompressible flow locally has <span class=\"fl-inline\">\\mathbf v=(Sz,0,\\Omega y)</span> at one instant. Find the direction in which a short material line initially parallel to <span class=\"fl-inline\">z</span> begins to tilt. Then calculate the rate of change of the actual vorticity carried by the fluid.</p><p>The upper end of a line of length <span class=\"fl-inline\">\\ell</span> has an extra <span class=\"fl-inline\">x</span> velocity <span class=\"fl-inline\">S\\ell</span>. Its initial angular rate toward <span class=\"fl-inline\">x</span> is <span class=\"fl-inline\">S</span>. For a vortex line the initial direction must first be obtained from the curl.</p><span class=\"fl-display\">\\boldsymbol\\omega=\\nabla\\times\\mathbf v=(\\Omega,S,0).</span><p>The material vorticity rate follows from the derivative of velocity along this direction.</p><span class=\"fl-display\">\\frac{D\\boldsymbol\\omega}{Dt}=(\\Omega\\partial_x+S\\partial_y)\\mathbf v=(0,0,S\\Omega).</span><p>A new out-of-plane component develops. Because this change is perpendicular to the starting vorticity, the magnitude is stationary at that instant even though the direction changes.</p>",
    "heading": "Worked example - Tilting a vortex without changing its initial length",
    "kind": "example"
   },
   {
    "body": "<p>If <span class=\"fl-inline\">S=3\\,\\mathrm{s^{-1}}</span> and <span class=\"fl-inline\">\\Omega=4\\,\\mathrm{s^{-1}}</span>, what are the initial magnitude and the instantaneous angular rate of turning of the vorticity vector?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The initial magnitude is <span class=\"fl-inline\">\\sqrt{4^2+3^2}=5\\,\\mathrm{s^{-1}}</span>. Its perpendicular rate of change has magnitude <span class=\"fl-inline\">12\\,\\mathrm{s^{-2}}</span>. Dividing by the vector length gives a turning rate of <span class=\"fl-inline\">12/5=2.4\\,\\mathrm{rad/s}</span>. These are instantaneous values for the specified velocity field.</p>"
   },
   {
    "heading": "Self-check · Double the stretching time",
    "kind": "check",
    "body": "<p>A slender material vortex tube in an incompressible flow experiences a constant axial stretching rate <span class=\"fl-inline\">s=2\\,\\mathrm{s^{-1}}</span>. Its vorticity is initially parallel to the stretching direction. How long does its magnitude take to double? What happens to its cross-sectional area after twice that time?</p>",
    "answer": "<p>With no tilting, the equation for the magnitude along a parcel path is <span class=\"fl-inline\">D\\omega/Dt=s\\omega</span>, so <span class=\"fl-inline\">\\omega=\\omega_0e^{st}</span>. Doubling takes <span class=\"fl-inline\">t_d=\\ln2/s\\simeq0.347\\,\\mathrm s</span>. After <span class=\"fl-inline\">2t_d</span> the magnitude is four times its initial value. For a thin tube of nearly uniform vorticity,</p><span class=\"fl-display\">\\omega A=\\omega_0 A_0,\\qquad A(2t_d)=A_0/4.</span><p>This agrees with volume conservation because a material length has also grown by a factor of four.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 12,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Water of density <span class=\"fl-inline\">1000\\,\\mathrm{kg/m^3}</span> is at rest. Find the gauge pressure <span class=\"fl-inline\">5\\,\\mathrm m</span> below an open free surface.</p><p><b>Solution.</b> Take <span class=\"fl-inline\">z</span> positive upward with surface at zero. The static equation <span class=\"fl-inline\">dp/dz=-\\rho g</span> gives</p><span class=\"fl-display\">p(-h)-p(0)=\\int_0^{-h}(-\\rho g)\\,dz=\\rho gh.</span><p>At <span class=\"fl-inline\">h=5\\,\\mathrm m</span> the gauge pressure is <span class=\"fl-inline\">1000(9.81)(5)\\,\\mathrm{Pa}=49.05\\,\\mathrm{kPa}</span>. The surface pressure has already been subtracted.</p><p><b>Check.</b> Pressure rises downward. A liquid half as dense gives half the gauge pressure, about <span class=\"fl-inline\">24.5\\,\\mathrm{kPa}</span> at the same depth.</p>",
    "heading": "Worked Example 1 - Pressure with depth",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A vessel accelerates along <span class=\"fl-inline\">+x</span> at constant <span class=\"fl-inline\">a</span>. Its liquid is at rest in the vessel. Which way does the free surface tilt?</p><p><b>Solution.</b> The effective gravity in the translating frame is <span class=\"fl-inline\">-a\\hat{\\mathbf x}-g\\hat{\\mathbf z}</span>. Along the free surface the pressure is constant, so</p><span class=\"fl-display\">0=dp=-\\rho a\\,dx-\\rho g\\,dz,\\qquad \\frac{dz}{dx}=-\\frac ag.</span><p>The liquid rises at the rear. With zero acceleration the surface is level.</p><p><b>Extension.</b> For steady rotation at <span class=\"fl-inline\">\\Omega</span> about the vertical axis the centrifugal term adds <span class=\"fl-inline\">\\rho\\Omega^2r\\,dr</span> to <span class=\"fl-inline\">dp</span>. If the horizontal effective acceleration is also steady in the rotating frame, the surface is</p><span class=\"fl-display\">z=z_0-\\frac{ax}{g}+\\frac{\\Omega^2r^2}{2g}.</span>",
    "heading": "Worked Example 2 - Accelerating container",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In a steady one-dimensional velocity field <span class=\"fl-inline\">v_x=ax</span> with constant <span class=\"fl-inline\">a</span>, find the acceleration and trajectory of a parcel starting at <span class=\"fl-inline\">x_0</span>.</p><p><b>Solution.</b> At a fixed point <span class=\"fl-inline\">\\partial_t v_x=0</span>. Along the moving parcel the spatial derivative contributes</p><span class=\"fl-display\">\\frac{Dv_x}{Dt}=v_x\\partial_xv_x=(ax)a=a^2x.</span><p>Separate variables in <span class=\"fl-inline\">\\dot x=ax</span> to obtain <span class=\"fl-inline\">x(t)=x_0e^{at}</span>. Twice differentiating returns <span class=\"fl-inline\">\\ddot x=a^2x</span>.</p><p><b>Check.</b> A parcel starting at zero stays there. For <span class=\"fl-inline\">a\\ne0</span> this field alone has nonzero divergence. Incompressible flow would need compensating transverse motion or a varying stream-tube area in a one-dimensional description.</p>",
    "heading": "Worked Example 3 - Material acceleration",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An incompressible steady stream tube narrows from area <span class=\"fl-inline\">A_1</span> to <span class=\"fl-inline\">A_2=A_1/3</span>. What happens to the mean speed?</p><p><b>Solution.</b> No fluid crosses the sides. Equal volume rates at the ends require</p><span class=\"fl-display\">A_1v_1=A_2v_2,\\qquad v_2=\\frac{A_1}{A_2}v_1=3v_1.</span><p><b>Extension.</b> With uniform but different densities at each section, conserve mass instead. Then <span class=\"fl-inline\">\\rho_1A_1v_1=\\rho_2A_2v_2</span>, so <span class=\"fl-inline\">v_2=3(\\rho_1/\\rho_2)v_1</span>. Doubling the density at the outlet would reduce the speed ratio to <span class=\"fl-inline\">1.5</span>.</p>",
    "heading": "Worked Example 4 - Continuity in a nozzle",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A small hole in a broad open tank is a height <span class=\"fl-inline\">h</span> below the free surface. Estimate the outgoing jet speed and the volume rate.</p><p><b>Solution.</b> Apply Bernoulli along a streamline from the surface to the jet. The pressures are both atmospheric, and the surface speed is negligible because the tank is broad.</p><span class=\"fl-display\">gh=\\frac{v_{\\rm out}^2}{2},\\qquad v_{\\rm out}=\\sqrt{2gh}.</span><p>The speed matches that of a freely falling particle after descending through <span class=\"fl-inline\">h</span>.</p><p><b>Extension.</b> For opening area <span class=\"fl-inline\">A</span> the ideal estimate is <span class=\"fl-inline\">A\\sqrt{2gh}</span>. A real jet can contract after leaving the opening and lose mechanical energy. A measured discharge coefficient includes both effects in <span class=\"fl-inline\">Q=C_dA\\sqrt{2gh}</span>.</p>",
    "heading": "Worked Example 5 - Tank efflux",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A steady incompressible flow changes speed from <span class=\"fl-inline\">v_1</span> to <span class=\"fl-inline\">v_2</span> in a horizontal pipe. Find the pressure difference along a streamline.</p><p><b>Solution.</b> For inviscid flow the gravitational terms cancel at equal heights. Rearranging <span class=\"fl-inline\">p_1/\\rho+v_1^2/2=p_2/\\rho+v_2^2/2</span> gives</p><span class=\"fl-display\">p_1-p_2=\\tfrac12\\rho(v_2^2-v_1^2).</span><p>An increase of speed requires a pressure drop under these assumptions.</p><p><b>Extension.</b> If the mechanical energy lost per mass is <span class=\"fl-inline\">gh_L</span> between the two sections, add <span class=\"fl-inline\">\\rho gh_L</span> to the right side. Even equal speeds then require a pressure drop when <span class=\"fl-inline\">h_L&gt;0</span> and no pump supplies work.</p>",
    "heading": "Worked Example 6 - Venturi pressure drop",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A probe brings a streamline to rest. How do its stagnation and static pressure readings determine the incident speed?</p><p><b>Solution.</b> Compare the undisturbed streamline at speed <span class=\"fl-inline\">v</span> with the stagnation point at the same elevation. For steady inviscid incompressible flow,</p><span class=\"fl-display\">\\frac p\\rho+\\frac{v^2}{2}=\\frac{p_0}{\\rho},\\qquad v=\\sqrt{\\frac{2(p_0-p)}{\\rho}}.</span><p><b>Check.</b> Zero speed gives equal pressures. In a compressible gas at high Mach number the density changes during deceleration. Then one must account for <span class=\"fl-inline\">\\int_p^{p_0}dp/\\rho</span> along a reversible path and for any additional losses if shocks occur.</p>",
    "heading": "Worked Example 7 - Pitot measurement",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A free vortex has <span class=\"fl-inline\">v_\\theta=\\Gamma/(2\\pi r)</span>. Evaluate circulation on circles centered on the core and on a small loop away from the core.</p><p><b>Solution.</b> Take a counterclockwise circle viewed from <span class=\"fl-inline\">+z</span>. The velocity is tangential, with constant signed component along the circle.</p><span class=\"fl-display\">\\oint\\mathbf v\\cdot d\\boldsymbol\\ell=\\int_0^{2\\pi}\\frac{\\Gamma}{2\\pi r}\\,r\\,d\\theta=\\Gamma.</span><p>The radius cancels. Reversing traversal gives <span class=\"fl-inline\">-\\Gamma</span>.</p><p><b>Check.</b> A small loop that bounds a disk entirely away from the core encloses zero vorticity and has zero circulation. A loop winding once around the excluded axis cannot be spanned by such a disk.</p>",
    "heading": "Worked Example 8 - Circular circulation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the vorticity for <span class=\"fl-inline\">v_\\theta=\\Gamma/(2\\pi r)</span> outside the axis. Replace the singular center by a rigidly rotating core of radius <span class=\"fl-inline\">a</span>.</p><p><b>Solution.</b> In the exterior, the axial curl is</p><span class=\"fl-display\">\\omega_z=\\frac1r\\frac{d(rv_\\theta)}{dr}=\\frac1r\\frac{d}{dr}\\left(\\frac{\\Gamma}{2\\pi}\\right)=0.</span><p>For <span class=\"fl-inline\">r&lt;a</span> use <span class=\"fl-inline\">v_\\theta=\\Omega r</span>. Matching at <span class=\"fl-inline\">a</span> gives <span class=\"fl-inline\">\\Omega=\\Gamma/(2\\pi a^2)</span> and therefore <span class=\"fl-inline\">\\omega_z=2\\Omega=\\Gamma/(\\pi a^2)</span> in the core.</p><p><b>Check.</b> Its vorticity flux is <span class=\"fl-inline\">(\\pi a^2)\\Gamma/(\\pi a^2)=\\Gamma</span>. A spanning disk now includes the core, and Stokes’ theorem returns the exterior circulation.</p>",
    "heading": "Worked Example 9 - Curl-free but circulating",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Uniform flow at speed <span class=\"fl-inline\">U</span> along <span class=\"fl-inline\">+x</span> passes a circular cylinder of radius <span class=\"fl-inline\">a</span>. Find the lift per span when positive circulation <span class=\"fl-inline\">\\Gamma</span> is counterclockwise.</p><p><b>Solution.</b> On the ideal cylinder surface <span class=\"fl-inline\">v_\\theta=-2U\\sin\\theta+\\Gamma/(2\\pi a)</span>, with <span class=\"fl-inline\">\\theta</span> measured from <span class=\"fl-inline\">+x</span>. Positive circulation reinforces the flow underneath, making the pressure lower there.</p><p>Use <span class=\"fl-inline\">p=p_\\infty+\\rho(U^2-v_\\theta^2)/2</span> to integrate the vertical pressure force. Only the cross term in <span class=\"fl-inline\">v_\\theta^2</span> survives the angular integral.</p><span class=\"fl-display\">F_y'=-a\\int_0^{2\\pi}p\\sin\\theta\\,d\\theta=-\\frac{\\rho U\\Gamma}{\\pi}\\int_0^{2\\pi}\\sin^2\\theta\\,d\\theta=-\\rho U\\Gamma.</span><p><b>Check.</b> Reversing circulation reverses the force. A tangential vortex term never violates the no-penetration boundary condition, so that condition alone leaves <span class=\"fl-inline\">\\Gamma</span> undetermined.</p>",
    "heading": "Worked Example 10 - Cylinder lift sign",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the vorticity of rigid rotation <span class=\"fl-inline\">\\mathbf v=\\boldsymbol\\Omega\\times\\mathbf r</span>. Compare it with the free vortex.</p><p><b>Solution.</b> Choose the <span class=\"fl-inline\">z</span> axis along <span class=\"fl-inline\">\\boldsymbol\\Omega</span>. Then <span class=\"fl-inline\">\\mathbf v=(-\\Omega y,\\Omega x,0)</span>, giving</p><span class=\"fl-display\">\\omega_z=\\partial_xv_y-\\partial_yv_x=\\Omega-(-\\Omega)=2\\Omega.</span><p>A small marker rotates at <span class=\"fl-inline\">\\boldsymbol\\omega/2=\\boldsymbol\\Omega</span>. The vorticity is uniform.</p><p><b>Check.</b> In a free vortex <span class=\"fl-inline\">rv_\\theta</span> is constant away from the core, so the curl vanishes there even though particles follow circles. Orbital travel around the axis and local rigid spin are different measurements.</p>",
    "heading": "Worked Example 11 - Solid-body vorticity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A thin material vortex tube doubles in length at constant volume. What happens to its mean axial vorticity in smooth incompressible inviscid flow with conservative forces?</p><p><b>Solution.</b> A uniform tube has volume <span class=\"fl-inline\">AL</span>, so <span class=\"fl-inline\">L'=2L</span> requires <span class=\"fl-inline\">A'=A/2</span>. Kelvin’s theorem preserves the circulation around a material cross section. By Stokes’ theorem this equals the vorticity flux.</p><span class=\"fl-display\">\\overline\\omega'A'=\\overline\\omega A,\\qquad \\overline\\omega'=2\\overline\\omega.</span><p><b>Check.</b> For strictly two-dimensional flow independent of <span class=\"fl-inline\">z</span>, vorticity points along <span class=\"fl-inline\">z</span> and <span class=\"fl-inline\">(\\boldsymbol\\omega\\cdot\\nabla)\\mathbf v=\\omega_z\\partial_z\\mathbf v=0</span>. This stretching mechanism is absent.</p>",
    "heading": "Worked Example 12 - Vortex stretching",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two points lie on different streamlines of a steady rotational inviscid flow. Can their pressures be compared using one Bernoulli constant?</p><p><b>Solution.</b> For constant density and a conservative body force, <span class=\"fl-inline\">B=p/\\rho+v^2/2+\\phi</span> stays fixed along each streamline in steady, inviscid flow. Across streamlines the steady Euler equation gives <span class=\"fl-inline\">\\nabla B=\\mathbf v\\times\\boldsymbol\\omega</span>, which need not vanish.</p><p><b>Counterexample.</b> In rigid rotation at fixed height, <span class=\"fl-inline\">v=\\Omega r</span> and <span class=\"fl-inline\">dp/dr=\\rho\\Omega^2r</span>. Integrating from the axis gives a pressure contribution equal to the increase in kinetic energy per unit mass.</p><span class=\"fl-display\">B(r)-B(0)=\\frac{p(r)-p(0)}{\\rho}+\\frac{v(r)^2}{2}=\\frac{\\Omega^2r^2}{2}+\\frac{\\Omega^2r^2}{2}.</span><p>The difference is <span class=\"fl-inline\">\\Omega^2r^2</span>, so the circular streamlines have different constants. The radial derivative <span class=\"fl-inline\">2\\Omega^2r</span> agrees with the cross product because the vorticity is twice the rotation vector.</p><p><b>Extension.</b> For a separate comparison along one flow path, a pump adding head <span class=\"fl-inline\">h_p</span> and losses consuming head <span class=\"fl-inline\">h_L</span> give <span class=\"fl-inline\">B_2=B_1+g(h_p-h_L)</span>. Those terms require information about that specific path.</p>",
    "heading": "Worked Example 13 - Bernoulli applicability audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is static pressure the same in every direction at one point?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In a fluid at rest every traction is normal to its plane. If the normal stress differed between two axes, an oblique cut would carry a tangential traction. With no static shear, the stress tensor must be <span class=\"fl-inline\">-pI</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can steady flow accelerate a parcel?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. A steady field has <span class=\"fl-inline\">\\partial_t\\mathbf v=0</span>, but a moving parcel samples different positions. In a converging stream tube its speed can increase through the term <span class=\"fl-inline\">(\\mathbf v\\cdot\\nabla)\\mathbf v</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> When does one Bernoulli constant apply throughout a region?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Steady inviscid flow of constant density under conservative forces has <span class=\"fl-inline\">\\nabla B=\\mathbf v\\times\\boldsymbol\\omega</span>. Irrotationality makes this zero throughout a connected region, so one value applies across streamlines. More generally the same conclusion holds wherever the cross product vanishes throughout the region.</p>"
   },
   {
    "body": "<p><b>Question.</b> How can zero curl coexist with nonzero circulation?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A loop winding around an excluded core has no spanning surface wholly in the curl-free region. The inverse-radius vortex gives <span class=\"fl-inline\">\\Gamma</span> on that loop while giving zero on a small loop away from the core.</p>"
   },
   {
    "body": "<p><b>Question.</b> Which loop must you follow to apply Kelvin's circulation theorem?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Follow the same fluid particles as their loop moves and deforms. Kelvin’s theorem conserves this circulation in smooth inviscid barotropic flow with conservative body forces. A fixed contour can instead gain or lose vorticity flux as fluid crosses it.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can vortex stretching increase vorticity?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Incompressibility keeps a material tube’s volume fixed, so stretching reduces its area. Conserved circulation keeps the integral of normal vorticity through the section fixed. The mean normal vorticity must therefore increase.</p>"
   },
   {
    "body": "<p><b>Question.</b> What breaks the dry-water model near a real wall?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Viscosity enforces the real fluid’s response to the no-slip wall. The velocity changes rapidly across a boundary layer, creating vorticity that can enter the outer flow if the layer separates.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 22,
  "groups": [
   {
    "body": "<p>Static pressure is isotropic at a point but can vary strongly with position. Incompressible flow need not have uniform speed or zero vorticity. Steady fields can accelerate parcels through convection. Bernoulli's constant is generally streamline-specific and cannot be pasted across a rotational flow. Faster flow and lower pressure are joint consequences of momentum and boundary conditions, not a universal one-way causal slogan. Zero local curl does not force zero circulation around a hole. Kelvin's theorem follows a material loop only under inviscid barotropic conservative conditions. Potential flow predicts useful outer fields yet cannot select real circulation or reproduce viscous drag and separation by itself.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Hydrostatics balances <i>-</i> ∇ <i>p</i> against body-force density. In motion, mass conservation and Newton's law yield continuity and Euler's equation, where the material derivative includes convective acceleration. For steady inviscid flow under conservative forces, <i>p/ρ+v<sup>2</sup>/2+φ</i> is constant along a streamline and throughout a connected irrotational region. Circulation is a global loop quantity; a punctured curl-free domain can carry nonzero circulation. Superposed potential and circulation flow around a cylinder produces ideal lift, while zero-circulation symmetry produces the zero-drag paradox. Taking curl of Euler gives ideal vorticity transport. Under Kelvin's assumptions, material circulation and vortex flux are conserved, while stretching can amplify vorticity. Real boundaries and viscosity supply the crucial physics postponed to the next chapter.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">-\\nabla  p-\\rho \\nabla \\phi =\\mathbf 0,\\quad p+\\rho \\phi =C</span>",
    "heading": "40-1 Hydrostatics"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{\\partial \\rho }{\\partial t}+\\nabla \\cdot (\\rho \\mathbf v)=0,\\quad\\frac{D\\mathbf v}{Dt}=\\frac{\\partial \\mathbf v}{\\partial t}+(\\mathbf v\\cdot \\nabla )\\mathbf v=-\\frac{\\nabla  p}\\rho -\\nabla \\phi</span>",
    "heading": "40-2 The equations of motion"
   },
   {
    "body": "<span class=\"fl-display\">B=\\frac p\\rho +\\frac{v^2}2+\\phi ,\\quad\\mathbf v\\cdot \\nabla  B=0,\\quad\\boldsymbol\\omega=\\mathbf 0\\Rightarrow\\nabla  B=\\mathbf 0</span>",
    "heading": "40-3 Steady flow-Bernoulli's theorem"
   },
   {
    "body": "<span class=\"fl-display\">\\Gamma=\\oint_C\\mathbf v\\cdot  d\\boldsymbol\\ell=\\int_S\\boldsymbol\\omega\\cdot  d\\mathbf A,\\quad v_\\theta =\\frac\\Gamma{2\\pi r}</span>",
    "heading": "40-4 Circulation"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{\\partial \\boldsymbol\\omega}{\\partial t}=\\nabla \\times(\\mathbf v\\times\\boldsymbol\\omega),\\quad\\frac{D\\boldsymbol\\omega}{Dt}=(\\boldsymbol\\omega\\cdot \\nabla )\\mathbf v,\\quad\\frac{D\\Gamma}{Dt}=0</span>",
    "heading": "40-5 Vortex lines"
   },
   {
    "body": "<ul><li><b>Pressure.</b> Isotropic normal compressive stress in a static ordinary fluid.</li><li><b>Hydrostatics.</b> Force balance in a fluid at rest.</li><li><b>Barotropic fluid.</b> Fluid whose density is a function of pressure alone for the process considered.</li><li><b>Eulerian field.</b> Quantity specified at fixed spatial positions and times.</li><li><b>Material derivative.</b> Rate of change following a moving parcel.</li><li><b>Continuity equation.</b> Local conservation of mass.</li><li><b>Incompressible flow.</b> Flow with constant parcel density, giving zero velocity divergence.</li><li><b>Euler equation.</b> Momentum equation for an inviscid fluid.</li><li><b>Streamline.</b> Curve tangent to instantaneous velocity.</li><li><b>Bernoulli constant.</b> Steady streamline invariant of pressure, kinetic, and potential energy per mass.</li><li><b>Vorticity.</b> Curl of velocity and local circulation density.</li><li><b>Circulation.</b> Oriented velocity line integral around a closed loop.</li><li><b>Velocity potential.</b> Scalar whose gradient gives a locally irrotational velocity.</li><li><b>Multiply connected.</b> Domain containing holes that prevent some loops from contracting.</li><li><b>Vortex line.</b> Curve tangent to the vorticity field.</li><li><b>Kelvin theorem.</b> Conditional conservation of circulation around a material loop.</li><li><b>Vortex stretching.</b> Amplification or reorientation of vorticity by velocity gradients.</li><li><b>D'Alembert paradox.</b> Zero ideal drag predicted for steady inviscid potential flow around a body.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
