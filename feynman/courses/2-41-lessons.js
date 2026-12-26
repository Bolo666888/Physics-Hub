Feynman.add('2-41', 'lessons', [
 {
  "id": "1",
  "title": "Viscosity",
  "page": 3,
  "groups": [
   {
    "body": "<p>How does a moving Newtonian fluid transmit shear, and why must the stress depend on deformation rate rather than accumulated shear strain?</p>"
   },
   {
    "body": "<p>Experiments show that an ordinary fluid adheres to a solid boundary: its velocity equals the wall velocity at the interface. In planar shear, neighboring layers with a velocity difference exert tangential stress. For a Newtonian fluid the proportionality coefficient is dynamic viscosity <i>η</i>. A rigid-body rotation must create no viscous shear, so the symmetric velocity gradient, not the full gradient, enters the constitutive law.</p><span class=\"fl-display\">\\tau _{xy}=\\eta \\left(\\frac{\\partial v_x}{\\partial y}+\\frac{\\partial v_y}{\\partial x}\\right),\\quad[\\eta ]=\\mathrm{Pa\\,s},\\quad\\nu=\\frac\\eta \\rho</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Between parallel plates with no pressure gradient, steady unidirectional flow has constant shear stress. For a Newtonian liquid of constant viscosity, <span class=\"fl-inline\">d v_x/dy</span> is therefore constant. No slip fixes the two integration constants from <span class=\"fl-inline\">v_x(0)=0</span> and <span class=\"fl-inline\">v_x(h)=U</span>.</p><span class=\"fl-display\">v_x=Uy/h,\\qquad F/A=\\tau_{xy}=\\eta U/h</span><p>More generally, resolve the velocity gradient into symmetric and antisymmetric parts. The symmetric rate of deformation <span class=\"fl-inline\">D</span> changes separations between neighboring parcels. The antisymmetric part describes local rotation.</p><span class=\"fl-display\">D_{ij}=\\tfrac12(\\partial_i v_j+\\partial_j v_i),\\qquad \\tau_{ij}=2\\eta D_{ij}</span><p>For incompressible Newtonian flow, the rate of dissipation per volume is</p><span class=\"fl-display\">\\Phi=\\sum_{i,j}\\tau_{ij}\\partial_j v_i=2\\eta\\sum_{i,j}D_{ij}^2\\ge0.</span><p>The antisymmetric part cancels in the sum because the two off-diagonal entries have opposite signs. Dividing the viscous force density by the mass density gives the momentum diffusivity <span class=\"fl-inline\">\\nu=\\eta/\\rho</span> in the constant-property equations.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Dynamic viscosity compares shear stress with shear rate and has units of pressure times time. Kinematic viscosity divides out inertia and has diffusion units, area per time. Liquids and gases have different temperature trends, so viscosity values require a stated temperature. Newtonian means linear instantaneous dependence on rate, not zero viscosity or incompressibility.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Uniform translation and rigid rotation give no viscous shear in an unbounded Newtonian fluid. Reversing the velocity gradient reverses shear stress. The dissipation density <i>2η D<sub>ij</sub>D<sub>ij</sub></i> is nonnegative for <i>η&gt;0</i>. The no-slip profile meets both wall velocities.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Some polymer solutions, suspensions, pastes, blood models, and granular mixtures are non-Newtonian and may shear-thin, shear-thicken, yield, or remember history. At rarefied-gas scales the continuum no-slip condition can be replaced by velocity slip. Interfaces may support Marangoni stresses.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Viscosity is not simply resistance to speed; it resists relative motion of neighboring layers. A uniformly translating fluid can move fast with zero shear. The symbol <i>ν</i> is not the same quantity or unit as dynamic viscosity <i>η</i>.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Viscometers, lubrication, coating, blood flow, microfluidics, polymer processing, and momentum-diffusion estimates all begin with the measured relation between stress and rate of strain.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-41T-05-15.webp\" alt=\"Viscosity Layers · viscosity transfers tangential momentum across layers and builds a velocity gradient\"></button><figcaption>No-slip layers transmit shear according to the symmetric velocity gradient.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A plate of area <span class=\"fl-inline\">0.020\\,\\mathrm{m^2}</span> slides at 0.50 m/s over a fixed plate. The 1.0 mm space between them contains oil of dynamic viscosity <span class=\"fl-inline\">0.20\\,\\mathrm{Pa\\,s}</span>. Assume steady parallel flow, no slip and negligible edge effects. How much power becomes heat?</p><p>The velocity changes linearly across the film. The shear rate is <span class=\"fl-inline\">0.50/0.0010=500\\,\\mathrm{s^{-1}}</span>. Multiplying by viscosity gives a shear stress of 100 Pa. The applied force is therefore <span class=\"fl-inline\">100(0.020)=2.0</span> N.</p><span class=\"fl-display\">P=FU=2.0(0.50)=1.0\\,\\mathrm W.</span><p>The same result follows locally. The dissipated power per volume is the shear stress times the shear rate, or <span class=\"fl-inline\">50000\\,\\mathrm{W/m^3}</span>. The film occupies <span class=\"fl-inline\">2.0\\times10^{-5}\\,\\mathrm{m^3}</span>. In steady motion there is no growing store of kinetic energy, so this power must be removed to keep the temperature fixed.</p>",
    "heading": "Worked example - Where the work of sliding a plate goes",
    "kind": "example"
   },
   {
    "body": "<p>Double the speed and halve the gap while holding viscosity and area fixed. By what factors do the force and the total dissipation increase?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The shear rate <span class=\"fl-inline\">U/h</span> becomes four times larger. The stress and force do too. Since the plate moves twice as fast, <span class=\"fl-inline\">FU</span> increases by a factor of eight to 8 W.</p>"
   },
   {
    "heading": "Self-check · Can a curl-free flow dissipate energy?",
    "kind": "check",
    "body": "<p>Consider the planar extension <span class=\"fl-inline\">\\mathbf v=(sx,-sy,0)</span> with <span class=\"fl-inline\">s=4\\,\\mathrm{s^{-1}}</span> and <span class=\"fl-inline\">\\eta=0.25\\,\\mathrm{Pa\\,s}</span>. Calculate its divergence, curl and viscous heating per unit volume.</p>",
    "answer": "<p>The diagonal derivatives are <span class=\"fl-inline\">s,-s,0</span>, so the divergence is zero. Every cross derivative vanishes, giving zero curl. The diagonal strain rates nevertheless give</p><span class=\"fl-display\">\\Phi=2\\eta(s^2+s^2)=16\\,\\mathrm{W/m^3}.</span><p>Extension along one axis and contraction along another deform a fluid element even with no local rotation. Maintaining that motion requires boundary work.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Viscous flow",
  "page": 5,
  "groups": [
   {
    "body": "<p>How does the divergence of viscous stress modify Euler's equation, and what exact laminar profiles follow when symmetry removes most terms?</p>"
   },
   {
    "body": "<p>Assume a Newtonian fluid with constant <i>η</i> and, for the simplest equation, constant density and zero divergence. The viscous force per volume is the divergence of viscous stress. Adding it to pressure and body force gives Navier-Stokes. In fully developed planar or pipe flow, velocity has one component depending on one transverse coordinate, so the nonlinear convective term can vanish exactly.</p><span class=\"fl-display\">\\rho \\left[\\frac{\\partial \\mathbf v}{\\partial t}+(\\mathbf v\\cdot \\nabla )\\mathbf v\\right]=-\\nabla  p-\\rho \\nabla \\phi +\\eta \\nabla ^2\\mathbf v,\\quad\\nabla \\cdot \\mathbf v=0</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Take the divergence of the Newtonian viscous stress at constant viscosity. Commuting spatial derivatives and using incompressibility gives</p><span class=\"fl-display\">\\partial_j(2\\eta D_{ij})=\\eta\\nabla^2v_i+\\eta\\partial_i(\\nabla\\cdot\\mathbf v)=\\eta\\nabla^2v_i.</span><p>For steady, fully developed axial flow <span class=\"fl-inline\">v_z=v(r)</span> in a horizontal circular pipe, each parcel stays at fixed radius. With pressure drop <span class=\"fl-inline\">\\Delta p&gt;0</span> over length <span class=\"fl-inline\">L</span>, the axial equation becomes</p><span class=\"fl-display\">\\frac{d}{dr}\\left(r\\frac{dv}{dr}\\right)=-\\frac{\\Delta p}{\\eta L}r.</span><p>The integration constant in <span class=\"fl-inline\">r\\,dv/dr</span> must vanish or the velocity would diverge logarithmically at the axis. Set <span class=\"fl-inline\">v(R)=0</span> for no slip.</p><span class=\"fl-display\">v(r)=\\frac{\\Delta p}{4\\eta L}(R^2-r^2)</span><span class=\"fl-display\">Q=\\int_0^R 2\\pi r\\,v(r)\\,dr=\\frac{\\pi R^4\\Delta p}{8\\eta L}</span><p>The mean speed is half the center speed. In planar flow a moving wall can supply an additional linear term, even when pressure drives flow the other way.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Viscosity diffuses momentum from fast layers to slow layers and irreversibly converts mechanical energy into heat. The fourth-power pipe-radius dependence makes narrow passages extremely resistive. Pressure-driven and wall-driven flows can be superposed in the linear fully developed regime even though general Navier-Stokes dynamics is nonlinear.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The pipe profile is maximal at the center, zero at the wall, and symmetric with zero slope at the axis. Reversing <i>Δ p</i> reverses flow. Integrating the parabola gives average speed half the centerline speed. The viscous term has force-per-volume units and opposes sharp velocity gradients.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Poiseuille flow requires laminar, fully developed, Newtonian, incompressible motion in a straight uniform tube with no slip. Entrance regions, roughness, turbulence, compliance, and non-Newtonian rheology change the relation. Compressible flow also needs bulk-viscosity and thermodynamic terms.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The nonlinear convective term can vanish for a unidirectional profile even when speed is not small. Conversely, small viscosity does not make the viscous term negligible wherever second derivatives become very large, especially near walls.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Capillary viscometry, intravenous flow, porous-media analogies, lubrication films, and microchannels exploit exact viscous profiles and their strong geometric scaling.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-41T-07-14.webp\" alt=\"Poiseuille Profile · no-slip walls and viscous balance create a parabolic pressure-driven profile\"></button><figcaption>Pressure gradient, viscous diffusion, and wall no-slip create a parabolic pipe profile.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A viscous liquid fills the space <span class=\"fl-inline\">0&lt;y&lt;h</span>. The lower plate is fixed and the upper one moves to the right at speed <span class=\"fl-inline\">U</span>. A constant pressure gradient <span class=\"fl-inline\">G=dp/dx&gt;0</span> pushes liquid left. What value of <span class=\"fl-inline\">G</span> gives zero net flow?</p><p>For a steady fully developed profile the equation is <span class=\"fl-inline\">\\eta u''=G</span>. Integrating twice and imposing <span class=\"fl-inline\">u(0)=0</span> and <span class=\"fl-inline\">u(h)=U</span> gives a straight profile plus a pressure-driven parabola.</p><span class=\"fl-display\">u(y)=\\frac{Uy}{h}-\\frac{G}{2\\eta}y(h-y).</span><p>The volume rate per unit width is</p><span class=\"fl-display\">\\int_0^h u\\,dy=\\frac{Uh}{2}-\\frac{Gh^3}{12\\eta}.</span><p>Setting this to zero gives <span class=\"fl-inline\">G=6\\eta U/h^2</span>. Liquid still travels right near the moving wall and left near the fixed one. The two signed volume rates exactly cancel.</p>",
    "heading": "Worked example - Pressure flow opposed by a moving wall",
    "kind": "example"
   },
   {
    "body": "<p>At that pressure gradient, where inside the gap is the fluid stationary? Which fraction of the gap contains reverse flow?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>With <span class=\"fl-inline\">s=y/h</span> the profile becomes <span class=\"fl-inline\">u/U=s-3s(1-s)=s(3s-2)</span>. The interior zero lies at <span class=\"fl-inline\">s=2/3</span>. The lower two thirds carry leftward flow while the thinner upper layer carries the faster rightward flow.</p>"
   },
   {
    "heading": "Worked Example · Locate the flow and the heating in a pipe",
    "kind": "example",
    "body": "<p>For the parabolic profile, what fractions of the volume flow and of the viscous heating lie inside radius <span class=\"fl-inline\">R/2</span>?</p><p><b>Solution.</b> Let <span class=\"fl-inline\">x=r/R</span>. The flow through a ring is proportional to <span class=\"fl-inline\">x(1-x^2)\\,dx</span>. The heating per volume is <span class=\"fl-inline\">\\eta(dv/dr)^2</span>, proportional to <span class=\"fl-inline\">x^2</span>. Include the ring area in both integrals.</p><span class=\"fl-display\">\\frac{Q(r)}{Q(R)}=\\frac{\\int_0^x u(1-u^2)\\,du}{\\int_0^1 u(1-u^2)\\,du}=2x^2-x^4</span><span class=\"fl-display\">\\frac{\\dot W(r)}{\\dot W(R)}=\\frac{\\int_0^x u^3\\,du}{\\int_0^1 u^3\\,du}=x^4</span><p>At half radius the fractions are <span class=\"fl-inline\">7/16</span> and <span class=\"fl-inline\">1/16</span>. The fast center carries substantial flow while the steep velocity gradient near the wall accounts for most of the heating.</p>"
   },
   {
    "heading": "Self-check · Integrate the heat over the whole pipe",
    "kind": "check",
    "body": "<p>Using that velocity profile, show that the total dissipation over length <span class=\"fl-inline\">L</span> equals the power supplied by the pressure difference.</p>",
    "answer": "<p>Differentiate before squaring, then include the cylindrical volume element.</p><span class=\"fl-display\">\\dot W=2\\pi L\\eta\\int_0^R\\left(\\frac{\\Delta p\\,r}{2\\eta L}\\right)^2r\\,dr</span><span class=\"fl-display\">=\\frac{\\pi R^4(\\Delta p)^2}{8\\eta L}=Q\\Delta p</span><p>The inlet and outlet have equal velocity profiles and heights. Their kinetic and gravitational energy fluxes cancel, leaving the net pressure work to become heat.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The Reynolds number",
  "page": 7,
  "groups": [
   {
    "body": "<p>Which dimensionless ratio predicts whether inertia or viscosity organizes a flow, and how can scale-model results be transferred responsibly?</p>"
   },
   {
    "body": "<p>Choose characteristic speed <i>V</i>, length <i>L</i>, density <i>ρ</i>, and dynamic viscosity <i>η</i>. Scale the incompressible Navier-Stokes equation using <b><i>x</i></b> <i>=L</i> <b><i>x</i></b> <i><sup>*</sup></i>, <b><i>v</i></b> <i>=V</i> <b><i>v</i></b> <i><sup>*</sup></i>, and <i>t=(L/V)t<sup>*</sup></i>. The ratio of inertial to viscous terms is the Reynolds number.</p><span class=\"fl-display\">\\mathrm{Re}=\\frac{\\rho  VL}\\eta =\\frac{VL}\\nu,\\quad\\frac{\\partial \\mathbf v^*}{\\partial t^*}+(\\mathbf v^*\\cdot \\nabla ^*)\\mathbf v^*=-\\nabla ^*p^*+\\frac1{\\mathrm{Re}}\\nabla ^{*2}\\mathbf v^*</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a constant-density fluid, absorb the conservative body force into <span class=\"fl-inline\">p+\\rho\\phi</span>. Measure this modified pressure relative to a reference value in units of <span class=\"fl-inline\">\\rho V^2</span>. Use length <span class=\"fl-inline\">L</span>, speed <span class=\"fl-inline\">V</span> and time <span class=\"fl-inline\">L/V</span> to scale the derivatives.</p><span class=\"fl-display\">\\partial_t=\\frac{V}{L}\\partial_{t^*},\\qquad \\nabla=\\frac{1}{L}\\nabla^*</span><p>The local and convective inertia terms both carry the scale <span class=\"fl-inline\">\\rho V^2/L</span>. The viscous term carries <span class=\"fl-inline\">\\eta V/L^2</span>. Divide the equation by the inertia scale.</p><span class=\"fl-display\">\\frac{\\eta V/L^2}{\\rho V^2/L}=\\frac{\\nu}{VL}=\\frac1{\\mathrm{Re}}</span><p>Geometrically similar incompressible flows have the same dimensionless equations when this ratio agrees. Initial and boundary data must also match in scaled coordinates, including any imposed time scale.</p><p>At very small Reynolds number with slow boundary changes, inertia can be negligible. In the steady Stokes equations reversing all imposed velocities and pressure differences reverses the velocity field. At high Reynolds number viscous effects can still dominate in thin regions with large gradients.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Reynolds number is a similarity parameter, not a universal transition switch independent of geometry and disturbances. Pipe transition, cylinder shedding, boundary-layer transition, and rotating-cylinder instability have different critical values. A wind-tunnel model must also match Mach number when compressibility matters, and free-surface models may need Froude or Weber similarity.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The ratio is dimensionless. Increasing speed, size, or density raises it; increasing dynamic viscosity lowers it. Two geometrically similar incompressible flows with matched Reynolds number have matched dimensionless velocity and pressure patterns, not necessarily the same dimensional forces or times.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>One length and one speed may not characterize a multiscale flow. Non-Newtonian rheology, compressibility, stratification, rotation, surface tension, and heat transfer introduce additional nondimensional groups. Transition also depends on roughness and perturbation amplitude.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Large Reynolds number does not mean viscosity is zero everywhere, and small Reynolds number does not mean the fluid moves slowly in absolute terms. The ratio compares terms for a chosen scale and geometry.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Wind tunnels, ship basins, microfluidics, sedimentation, biological locomotion, and industrial scale-up use Reynolds matching together with any other relevant similarity parameters.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-41T-08-15.webp\" alt=\"Reynolds Regimes · wake / boundary layer · Reynolds number compares inertia with viscosity and organizes flow regimes\"></button><figcaption>Nondimensional inertia-to-viscosity balance organizes dynamically similar regimes.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A geometrically similar model one fifth as long as a submerged body is towed in the same liquid. Both flows have the same Reynolds number. If the model drag is 18 N, what drag should the full body experience? Neglect free surfaces, compressibility and other independent scales.</p><p>Keeping <span class=\"fl-inline\">VL/\\nu</span> fixed requires the model speed to be five times the full-scale speed. Its projected area is one twenty-fifth as large. Matching the geometry and Reynolds number gives the same drag coefficient under these assumptions.</p><span class=\"fl-display\">\\frac{F_m}{F_f}=\\frac{\\rho V_m^2 A_m}{\\rho V_f^2 A_f}=5^2\\frac1{25}=1.</span><p>The predicted full-scale drag is also 18 N. The increased speed exactly compensates for the model's smaller area. This argument would need revision if surface waves introduced gravity as another controlling influence.</p>",
    "heading": "Worked example - Inferring a full-scale force from a model",
    "kind": "example"
   },
   {
    "body": "<p>How does the required towing power compare at the matched operating points? Does equal force imply equal energy use per meter?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Power is force times speed. The model therefore requires five times the towing power in this ideal comparison. Work per distance is just force, so either body requires 18 joules of towing work per meter.</p>"
   },
   {
    "heading": "Self-check · Match an oscillating boundary",
    "kind": "check",
    "body": "<p>The one-fifth-scale model runs five times faster in the same liquid. If a flap on the full-scale body oscillates at <span class=\"fl-inline\">2\\,\\mathrm{Hz}</span>, what frequency gives the same dimensionless boundary motion on the model with the same angular amplitude?</p>",
    "answer": "<p>The dimensionless frequency is <span class=\"fl-inline\">fL/V</span>. The model’s characteristic time <span class=\"fl-inline\">L/V</span> is <span class=\"fl-inline\">1/25</span> of the full-scale time. Therefore</p><span class=\"fl-display\">f_m=f_f\\frac{V_m}{V_f}\\frac{L_f}{L_m}=2(5)(5)\\,\\mathrm{Hz}=50\\,\\mathrm{Hz}.</span><p>Using the same physical frequency would match Reynolds number but would make the flap oscillate too slowly relative to the fluid transit time.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Flow past a circular cylinder",
  "page": 9,
  "groups": [
   {
    "body": "<p>Why does cylinder flow pass through steady attached, separated, periodic, turbulent, and drag-crisis regimes as Reynolds number rises?</p>"
   },
   {
    "body": "<p>A long cylinder of diameter <span class=\"fl-inline\">D</span> and exposed length <span class=\"fl-inline\">l</span> presents projected area <span class=\"fl-inline\">Dl</span> to a stream of speed <span class=\"fl-inline\">V</span>. Use this area in its drag coefficient and <span class=\"fl-inline\">D</span> in its Reynolds number. No slip creates wall vorticity. Pressure gradients and momentum diffusion help determine separation. Transition thresholds depend on disturbances and geometry.</p><p>The last expression below is a comparison for a <b>sphere</b> of radius <span class=\"fl-inline\">a</span> in creeping flow. The cylindrical drag has its own dependence on geometry and Reynolds number.</p><span class=\"fl-display\">C_D=\\frac{F_D}{\\frac12\\rho  V^2 D l},\\quad\\mathrm{Re}_D=\\frac{\\rho  VD}\\eta ,\\quad F_\\mathrm{Stokes}=6\\pi\\eta  aV</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a cylinder, compare two operating points at fixed geometry and fluid density by solving the definition of <span class=\"fl-inline\">C_D</span> for force.</p><span class=\"fl-display\">\\frac{F_{D,2}}{F_{D,1}}=\\frac{C_{D,2}}{C_{D,1}}\\left(\\frac{V_2}{V_1}\\right)^2</span><p>The coefficient can change because the wake changes. As speed rises, a symmetric recirculating wake may develop. At Reynolds numbers of order tens the wake can begin to shed alternating vortices, producing oscillating forces. At higher values the wake becomes three-dimensional and can become turbulent. A turbulent boundary layer may resist an adverse pressure gradient longer, delay separation and reduce the pressure drag coefficient sharply.</p><p>For comparison, the low-speed sphere result uses projected area <span class=\"fl-inline\">\\pi a^2</span> and diameter <span class=\"fl-inline\">2a</span>. With <span class=\"fl-inline\">\\mathrm{Re}_{2a}=2\\rho aV/\\eta</span>,</p><span class=\"fl-display\">C_{D,\\rm sphere}=\\frac{6\\pi\\eta aV}{\\tfrac12\\rho V^2\\pi a^2}=\\frac{24}{\\mathrm{Re}_{2a}}.</span><p>This inverse scaling follows from the sphere’s linear Stokes drag and its chosen area.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>One differential equation supports qualitatively different stable and unstable solutions as one parameter changes. Drag coefficient is not constant over all regimes. Vorticity is produced at the no-slip surface, convected into the wake, and diffused by viscosity. The unsteady lift from alternating shedding can excite structures and audible tones.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For <span class=\"fl-inline\">D=0.040\\,\\mathrm m</span>, <span class=\"fl-inline\">l=1.0\\,\\mathrm m</span>, <span class=\"fl-inline\">V=8.0\\,\\mathrm{m/s}</span> and <span class=\"fl-inline\">\\rho=1.2\\,\\mathrm{kg/m^3}</span>, the dynamic pressure is <span class=\"fl-inline\">38.4\\,\\mathrm{Pa}</span>. The cylinder’s projected area is <span class=\"fl-inline\">0.040\\,\\mathrm{m^2}</span>, giving a drag scale of <span class=\"fl-inline\">1.536\\,\\mathrm N</span> before multiplication by the measured coefficient.</p><p>An alternating wake reverses the side force every half cycle in the symmetric idealization. Delayed separation can narrow the wake. To compare transition thresholds, record the roughness and disturbance conditions as well as the Reynolds number.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The long-cylinder approximation neglects end effects. Surface roughness, free-stream turbulence, blockage, compressibility, and cylinder motion shift transitions. Stokes' sphere formula is not a general cylinder drag law, and two-dimensional simulations miss three-dimensional wake instabilities.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Turbulence does not always increase drag coefficient; a turbulent boundary layer can delay separation and sharply lower pressure drag over a transition range. Nor does potential-flow symmetry describe the real wake.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Chimneys, cables, heat exchangers, bridge members, offshore risers, flow meters, sports balls, and biological appendages all face cylinder-like wakes and vortex-induced vibration.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-41T-10-17.webp\" alt=\"Cylinder Wake · wake / boundary layer · Reynolds number compares inertia with viscosity and organizes flow regimes\"></button><figcaption>Cylinder wakes evolve from attached flow through recirculation, shedding, turbulence, and drag crisis.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>At one operating point, vortices shed alternately from the two sides of a cylinder. A probe observes one full cycle of the repeating wake every 25 ms. The diameter is 0.040 m and the stream speed is 8.0 m/s. What dimensionless frequency describes the wake?</p><p>The repetition frequency is <span class=\"fl-inline\">f=1/0.025=40</span> Hz. The time for the stream to move by one diameter is <span class=\"fl-inline\">D/V=0.0050</span> s. Multiplying gives the Strouhal number</p><span class=\"fl-display\">\\mathrm{St}=\\frac{fD}{V}=0.20.</span><p>The fluid moves about five diameters at the free-stream speed during one cycle. If the wake has the usual symmetry under reflection combined with a half-period time shift, the side force changes sign after half a period while the drag repeats.</p>",
    "heading": "Worked example - A frequency in the wake of a cylinder",
    "kind": "example"
   },
   {
    "body": "<p>Under that symmetry, at what frequency would you expect the leading oscillatory part of the drag? Why might a probe counting individual vortices give twice the cycle frequency?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>A drag pattern repeating every half-period has a leading oscillation at <span class=\"fl-inline\">2f=80</span> Hz. An alternating pair contains one vortex from each side in a complete cycle. Counting both individual releases also gives 80 events per second, while the pattern returns to the same side 40 times per second.</p>"
   },
   {
    "heading": "Self-check · Does a falling coefficient mean less drag?",
    "kind": "check",
    "body": "<p>Across two measurements the speed rises by 20 percent while the drag coefficient falls from <span class=\"fl-inline\">1.2</span> to <span class=\"fl-inline\">0.90</span>. With the same fluid and cylinder, does the measured drag decrease? How far would the coefficient have to fall for unchanged drag?</p>",
    "answer": "<p>The squared speed factor matters as well as the coefficient.</p><span class=\"fl-display\">\\frac{F_{D,2}}{F_{D,1}}=\\frac{0.90}{1.2}(1.20)^2=1.08</span><p>The drag increases by 8 percent. Keeping it unchanged would require <span class=\"fl-inline\">C_{D,2}=1.2/1.20^2\\simeq0.833</span>.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The limit of zero viscosity",
  "page": 10,
  "groups": [
   {
    "body": "<p>Why does taking viscosity exactly to zero before solving give a different answer from solving viscous flow and then letting viscosity become small?</p>"
   },
   {
    "body": "<p>Navier-Stokes contains the highest spatial derivative multiplied by <i>ν</i>. A no-slip wall requires velocity to change from wall speed to outer speed across a thin layer. If its thickness is <i>δ</i>, second derivatives scale as <i>V/δ<sup>2</sup></i>, so a small coefficient can multiply a large gradient. This is a singular perturbation rather than an ordinary small correction.</p><span class=\"fl-display\">\\nu\\nabla ^2 v\\sim\\frac{\\nu V}{\\delta ^2},\\quad\\frac{V^2}L\\sim\\frac{\\nu V}{\\delta ^2},\\quad\\frac\\delta  L\\sim\\mathrm{Re}^{-1/2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A parcel moving along a wall over length <span class=\"fl-inline\">L</span> at speed of order <span class=\"fl-inline\">V</span> has about <span class=\"fl-inline\">L/V</span> for momentum to diffuse across the layer. Diffusion over distance <span class=\"fl-inline\">\\delta</span> takes time of order <span class=\"fl-inline\">\\delta^2/\\nu</span>. Equating the times gives</p><span class=\"fl-display\">\\frac{\\delta^2}{\\nu}\\sim\\frac{L}{V},\\qquad \\frac{\\delta}{L}\\sim\\sqrt{\\frac{\\nu}{VL}}=\\mathrm{Re}^{-1/2}.</span><p>The same estimate follows by balancing streamwise inertia with transverse viscous diffusion in an attached laminar layer. In that balance</p><span class=\"fl-display\">\\nu\\frac{V}{\\delta^2}\\sim\\frac{V^2}{L},\\qquad |\\tau_w|\\sim\\rho\\nu\\frac{V}{\\delta}\\sim\\frac{\\rho V^2}{\\sqrt{\\mathrm{Re}}}.</span><p>At fixed <span class=\"fl-inline\">V,L,\\rho</span> the wall stress in this scaling decreases with viscosity even while the velocity gradient grows. The viscous acceleration in the layer stays comparable with inertia. This attached-layer estimate cannot determine the drag in a separated or turbulent wake.</p><p>Setting <span class=\"fl-inline\">\\nu=0</span> at the start loses the highest spatial derivative and generally leaves too few boundary conditions to impose no slip. The outer flow may be close to potential flow while the wall and wake still require viscous physics.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The limit is nonuniform in space. Ideal flow can be the correct outer approximation while remaining globally wrong about drag and wake topology. Vortex stretching can transfer motion to ever smaller scales until viscosity becomes effective, so high Reynolds number can support turbulence rather than a smooth inviscid solution.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The estimate makes the boundary layer thinner at larger Reynolds number. The product <i>ν/δ<sup>2</sup></i> remains comparable with inertia under the balance. No-slip and outer velocity are both satisfied only by a layered solution. Energy dissipation can remain finite as gradients intensify.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The square-root scaling is a laminar order estimate for an attached layer, not a universal turbulent thickness law. Separation invalidates simple parallel-layer assumptions. Mathematical zero-viscosity convergence depends on boundaries, smoothness, and time interval.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Setting <i>η=0</i> in the equation is not automatically the same as the physical limit <i>η→0<sup>+</sup></i>. The order of solving and taking the limit matters because the highest derivative and wall boundary conditions disappear.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Airfoil outer flow, drag reduction, separation control, turbulence theory, numerical wall models, and asymptotic matching all depend on the singular zero-viscosity limit.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-41T-12-15.webp\" alt=\"Boundary Layer Limit · wake / boundary layer · Reynolds number compares inertia with viscosity and organizes flow regimes\"></button><figcaption>A shrinking wall layer keeps the viscous highest derivative finite as viscosity becomes small.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An infinite wall begins sliding parallel to itself through initially stationary fluid. With no pressure gradient the tangential speed obeys <span class=\"fl-inline\">\\partial_t u=\\nu\\partial_y^2 u</span>. Estimate how far the wall's motion has penetrated by 0.10 s if <span class=\"fl-inline\">\\nu=10^{-6}\\,\\mathrm{m^2/s}</span>.</p><p>Let <span class=\"fl-inline\">\\delta</span> be the distance over which the tangential speed changes appreciably. Comparing the time derivative with diffusion gives</p><span class=\"fl-display\">\\frac{U}{t}\\sim\\frac{\\nu U}{\\delta^2},\\qquad\\delta\\sim\\sqrt{\\nu t}.</span><p>Here <span class=\"fl-inline\">\\delta\\sim3.2\\times10^{-4}</span> m, about 0.32 mm. This is a scale for a smooth profile. Different thresholds for measurable motion give different numerical factors. The velocity gradient close to the wall grows as this distance shrinks.</p>",
    "heading": "Worked example - How far the influence of a suddenly moving wall reaches",
    "kind": "example"
   },
   {
    "body": "<p>At a fixed elapsed time and wall speed, reduce <span class=\"fl-inline\">\\nu</span> by a factor of 100 at fixed density. What happens to the velocity gradient, wall shear and viscous acceleration within the layer?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The layer becomes ten times thinner and its gradient increases tenfold. Since <span class=\"fl-inline\">\\eta=\\rho\\nu</span>, shear of order <span class=\"fl-inline\">\\eta U/\\delta</span> falls by a factor of ten. The acceleration scale <span class=\"fl-inline\">\\nu U/\\delta^2</span> remains of order <span class=\"fl-inline\">U/t</span>. A small coefficient can still multiply a large second derivative.</p>"
   },
   {
    "heading": "Worked Example · Give the diffusion thickness a precise meaning",
    "kind": "example",
    "body": "<p>The suddenly moving wall problem has <span class=\"fl-inline\">u(0,t)=U</span> and <span class=\"fl-inline\">u(\\infty,t)=0</span> for <span class=\"fl-inline\">t&gt;0</span>, with the fluid initially at rest. Find the speed at twice the length scale <span class=\"fl-inline\">\\sqrt{\\nu t}</span>.</p><p><b>Solution.</b> Try <span class=\"fl-inline\">u=U f(\\xi)</span> with <span class=\"fl-inline\">\\xi=y/(2\\sqrt{\\nu t})</span>. The diffusion equation gives</p><span class=\"fl-display\">-\\frac{\\xi}{2t}f'=\\frac{1}{4t}f'',\\qquad f''+2\\xi f'=0.</span><p>Integrating once gives <span class=\"fl-inline\">f'\\propto e^{-\\xi^2}</span>. Set <span class=\"fl-inline\">f(0)=1</span> and <span class=\"fl-inline\">f(\\infty)=0</span> to obtain</p><span class=\"fl-display\">\\frac{u}{U}=\\frac{2}{\\sqrt\\pi}\\int_\\xi^\\infty e^{-s^2}\\,ds=\\operatorname{erfc}(\\xi).</span><p>At <span class=\"fl-inline\">y=2\\sqrt{\\nu t}</span> the speed is <span class=\"fl-inline\">0.1573\\,U</span>. For <span class=\"fl-inline\">\\nu=10^{-6}\\,\\mathrm{m^2/s}</span> at <span class=\"fl-inline\">t=0.10\\,\\mathrm s</span>, that point is <span class=\"fl-inline\">0.632\\,\\mathrm{mm}</span> from the wall. The layer has a smooth tail.</p>"
   },
   {
    "heading": "Self-check · Can the starting impulse be finite?",
    "kind": "check",
    "body": "<p>Differentiate the error-function profile at the wall. What impulse per area has the wall delivered to the fluid by time <span class=\"fl-inline\">T</span>? The idealized wall starts instantaneously with <span class=\"fl-inline\">U&gt;0</span>.</p>",
    "answer": "<p>The outward normal of the fluid at its lower wall is <span class=\"fl-inline\">-\\hat{\\mathbf y}</span>. The wall exerts positive shear on the fluid.</p><span class=\"fl-display\">-\\eta\\left.\\frac{\\partial u}{\\partial y}\\right|_{0}=\\frac{\\eta U}{\\sqrt{\\pi\\nu t}}</span><p>Integrating this stress gives <span class=\"fl-inline\">2\\eta U\\sqrt{T/(\\pi\\nu)}</span> per unit area. Although the starting stress diverges as <span class=\"fl-inline\">t^{-1/2}</span>, its integral is finite and tends to zero with <span class=\"fl-inline\">\\sqrt T</span>.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Couette flow",
  "page": 12,
  "groups": [
   {
    "body": "<p>How can concentric-cylinder flow be exactly laminar at low rotation yet become cellular, wavy, and turbulent as rotation increases?</p>"
   },
   {
    "body": "<p>Fluid fills the annulus between coaxial cylinders of radii <i>a&lt;b</i>, angular velocities <i>Ω<sub>a</sub>,Ω<sub>b</sub></i>, and length <i>l</i>. For steady axisymmetric azimuthal base flow, <i>v<sub>θ</sub>=v<sub>θ</sub>(r)</i>. No-slip fixes both boundary speeds. Constant torque across cylindrical surfaces determines the radial profile. Stability depends on the distribution of angular momentum, not only on relative angular speed.</p><span class=\"fl-display\">v_\\theta (r)=Ar+\\frac Br,\\quad|\\mathcal T|=4\\pi\\eta  l|B|,\\quad\\omega (r)=\\frac{v_\\theta }r=A+\\frac B{r^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a steady, axisymmetric azimuthal flow, rigid rotation must have zero shear. The combination that measures differential rotation is</p><span class=\"fl-display\">\\tau_{r\\theta}=\\eta\\left(\\frac{dv_\\theta}{dr}-\\frac{v_\\theta}{r}\\right)=\\eta r\\frac{d\\omega}{dr}.</span><p>The torque on a cylindrical cut with outward radial normal is <span class=\"fl-inline\">2\\pi l r^2\\tau_{r\\theta}</span>. Without angular acceleration or end effects this is independent of radius. Thus <span class=\"fl-inline\">r^3d\\omega/dr</span> is constant. Integrate and impose no slip.</p><span class=\"fl-display\">\\omega=A+\\frac{B}{r^2},\\qquad B=\\frac{\\Omega_a-\\Omega_b}{a^{-2}-b^{-2}},\\qquad A=\\Omega_b-\\frac B{b^2}</span><p>Hence <span class=\"fl-inline\">v_\\theta=Ar+B/r</span> and <span class=\"fl-inline\">\\tau_{r\\theta}=-2\\eta B/r^2</span>. The signed torque across the cut is <span class=\"fl-inline\">-4\\pi\\eta lB</span>. The actual inner boundary of the fluid has the opposite normal.</p><p>The specific angular momentum is <span class=\"fl-inline\">r^2\\omega=Ar^2+B</span>. Its radial distribution matters for centrifugal stability. At sufficient inner drive the laminar profile may give way to Taylor vortices, then wavy vortices and more complex flow.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The laminar profile may depend only on boundary angular velocities, but its stability distinguishes inner-driven from outer-driven configurations because angular momentum changes differently with radius. A simple apparatus therefore displays bifurcations from steady base flow to organized secondary cells, time-dependent waves, and chaotic motion.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Rigid co-rotation has <i>B=0</i>, <i>v<sub>θ</sub>=Ω r</i>, and zero viscous shear. The profile meets both no-slip boundaries. Torque magnitude is proportional to viscosity, length, and the magnitude of the angular-velocity difference with a geometry factor; its sign depends on which body's torque and which surface normal are chosen. Swapping which cylinder rotates need not preserve stability.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>End plates drive secondary circulation unless aspect ratio is large or corrections are made. Exact thresholds depend on radius ratio, axial periodicity, imperfections, and definitions of rotation Reynolds or Taylor number. The displayed base solution assumes Newtonian incompressible laminar motion.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Equal relative angular speed does not guarantee equal stability. Centrifugal effects depend on the absolute radial angular-momentum profile. Also, Couette flow can mean planar wall-driven shear, whereas this section's striking transitions concern cylindrical Taylor-Couette flow.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Rotational viscometers, bearing clearances, mixers, astrophysical shear analogs, and laboratory studies of hydrodynamic instability use Couette geometry.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-41T-14-22.webp\" alt=\"Couette Flow · viscosity transfers tangential momentum across layers and builds a velocity gradient\"></button><figcaption>Concentric-cylinder base shear destabilizes into Taylor cells, waves, and turbulence.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A long inner cylinder of radius <span class=\"fl-inline\">a=0.020</span> m turns at <span class=\"fl-inline\">\\Omega=2.0\\,\\mathrm{rad/s}</span> inside a fixed cylinder of radius <span class=\"fl-inline\">b=0.030</span> m. Over a length <span class=\"fl-inline\">l=0.10</span> m the measured torque is <span class=\"fl-inline\">1.81\\times10^{-4}</span> N m. Infer the viscosity assuming laminar flow and negligible end effects.</p><p>With <span class=\"fl-inline\">\\omega(r)=A+B/r^2</span>, subtract the outer boundary condition from the inner one. The constant <span class=\"fl-inline\">A</span> disappears.</p><span class=\"fl-display\">B=\\frac{\\Omega}{1/a^2-1/b^2}=1.44\\times10^{-3}\\,\\mathrm{m^2/s}.</span><p>The shear stress is <span class=\"fl-inline\">\\eta r\\,d\\omega/dr=-2\\eta B/r^2</span>. Multiplying its magnitude by the cylindrical area and moment arm makes the radius cancel.</p><span class=\"fl-display\">\\eta=\\frac{|\\mathcal T|}{4\\pi l|B|}\\simeq0.100\\,\\mathrm{Pa\\,s}.</span><p>Repeating at smaller speeds checks whether torque remains proportional to rotation rate as the laminar model predicts.</p>",
    "heading": "Worked example - Measuring viscosity with a rotating cylinder",
    "kind": "example"
   },
   {
    "body": "<p>Both cylinders are now given the same additional angular velocity. What does the laminar formula predict for the torque? Could the stability change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The angular velocity difference stays fixed, so <span class=\"fl-inline\">B</span> and the viscous torque remain unchanged. The added solid-body rotation changes <span class=\"fl-inline\">A</span> and hence the radial distribution of specific angular momentum <span class=\"fl-inline\">r^2\\omega</span>. That distribution matters for centrifugal stability, so the available laminar operating range can change.</p>"
   },
   {
    "heading": "Self-check · Do two rotating walls dissipate more?",
    "kind": "check",
    "body": "<p>Use the measured torque magnitude <span class=\"fl-inline\">1.81\\times10^{-4}\\,\\mathrm{N\\,m}</span> from the example. The inner and outer angular velocities are now <span class=\"fl-inline\">5</span> and <span class=\"fl-inline\">3\\,\\mathrm{rad/s}</span> in the same direction. Assuming laminar flow, find the power supplied by each wall to the liquid and the net heating rate.</p>",
    "answer": "<p>The relative rate is still <span class=\"fl-inline\">2\\,\\mathrm{rad/s}</span>, so the torque magnitude is unchanged. The inner wall drives the fluid. The outer wall takes power back.</p><span class=\"fl-display\">P_a=0.905\\,\\mathrm{mW},\\qquad P_b=-0.543\\,\\mathrm{mW}</span><span class=\"fl-display\">P_{\\rm heat}=|\\mathcal T|(\\Omega_a-\\Omega_b)=0.362\\,\\mathrm{mW}</span><p>The common added rotation changes the individual powers by equal and opposite amounts. The net heating equals that with the outer wall fixed.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 14,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Two broad parallel plates of area <span class=\"fl-inline\">A</span> are separated by a Newtonian fluid of thickness <span class=\"fl-inline\">h</span>. The lower plate is fixed and the upper moves at <span class=\"fl-inline\">U</span>. Find the steady driving force with no pressure gradient.</p><p><b>Solution.</b> The steady equation is <span class=\"fl-inline\">\\eta v_x''=0</span>. No slip at <span class=\"fl-inline\">y=0,h</span> gives <span class=\"fl-inline\">v_x=Uy/h</span>. Its slope is constant, so</p><span class=\"fl-display\">\\tau_{xy}=\\eta\\frac Uh,\\qquad F_{\\rm drive}=\\frac{\\eta AU}{h}.</span><p>The fluid exerts an equal opposing force on the moving plate. Measuring <span class=\"fl-inline\">F_{\\rm drive}</span> determines <span class=\"fl-inline\">\\eta</span> if the geometry and speed are known.</p><p><b>Check.</b> Doubling the gap halves the force. Reversing the motion reverses the force, and translating both plates together gives zero shear because only their relative speed enters.</p>",
    "heading": "Worked Example 1 - Planar viscosity measurement",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A fluid has <span class=\"fl-inline\">\\eta=0.90\\,\\mathrm{Pa\\,s}</span> and <span class=\"fl-inline\">\\rho=900\\,\\mathrm{kg/m^3}</span>. Find its kinematic viscosity.</p><p><b>Solution.</b> Divide the dynamic viscosity by density to obtain the coefficient of momentum diffusion.</p><span class=\"fl-display\">\\nu=\\frac{\\eta}{\\rho}=\\frac{0.90}{900}\\,\\mathrm{m^2/s}=1.0\\times10^{-3}\\,\\mathrm{m^2/s}.</span><p>With <span class=\"fl-inline\">\\mathrm{Pa\\,s}=\\mathrm{kg/(m\\,s)}</span>, the remaining units are area per time. This diffusivity is a thousand times the water value <span class=\"fl-inline\">10^{-6}\\,\\mathrm{m^2/s}</span> used later.</p><p><b>Check.</b> At fixed <span class=\"fl-inline\">\\eta</span>, halving the density doubles <span class=\"fl-inline\">\\nu</span> to <span class=\"fl-inline\">2.0\\times10^{-3}\\,\\mathrm{m^2/s}</span>.</p>",
    "heading": "Worked Example 2 - Dynamic to kinematic viscosity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate the rate of deformation for rigid rotation <span class=\"fl-inline\">\\mathbf v=\\boldsymbol\\Omega\\times\\mathbf r</span>. What changes if angular speed varies with radius?</p><p><b>Solution.</b> Choose the axis along <span class=\"fl-inline\">z</span>. Since <span class=\"fl-inline\">v_x=-\\Omega y</span> and <span class=\"fl-inline\">v_y=\\Omega x</span>, the two nonzero derivatives have opposite signs.</p><span class=\"fl-display\">D_{xy}=\\tfrac12(\\partial_yv_x+\\partial_xv_y)=\\tfrac12(-\\Omega+\\Omega)=0.</span><p>Every other independent component vanishes as well. Neighboring elements rotate without changing their separation, so the viscous shear is zero.</p><p><b>Extension.</b> For <span class=\"fl-inline\">v_\\theta=r\\Omega(r)</span>, the cylindrical shear stress is <span class=\"fl-inline\">\\eta(\\partial_rv_\\theta-v_\\theta/r)=\\eta r\\,d\\Omega/dr</span>. A radial gradient of angular speed can therefore produce shear.</p>",
    "heading": "Worked Example 3 - Rigid rotation stress test",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A pressure drop <span class=\"fl-inline\">\\Delta p&gt;0</span> acts over length <span class=\"fl-inline\">L</span> in a straight pipe of radius <span class=\"fl-inline\">R</span>. Derive the fully developed steady laminar profile of a Newtonian fluid.</p><p><b>Solution.</b> With axial velocity <span class=\"fl-inline\">u(r)</span> and <span class=\"fl-inline\">dp/dz=-\\Delta p/L</span>, the axial momentum equation gives</p><span class=\"fl-display\">\\frac1r\\frac{d}{dr}\\left(r\\frac{du}{dr}\\right)=-\\frac{\\Delta p}{\\eta L}.</span><p>Integrating once and excluding a singularity at the center gives <span class=\"fl-inline\">u'=-\\Delta p\\,r/(2\\eta L)</span>. Integrate again and impose <span class=\"fl-inline\">u(R)=0</span> to obtain</p><span class=\"fl-display\">u(r)=\\frac{\\Delta p}{4\\eta L}(R^2-r^2).</span><p><b>Check.</b> The derivative vanishes at the center, where the speed is largest, <span class=\"fl-inline\">u_{\\max}=\\Delta p R^2/(4\\eta L)</span>.</p>",
    "heading": "Worked Example 4 - Poiseuille profile",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Integrate the parabolic pipe profile to find the volume flow rate. What does doubling the radius do at fixed pressure gradient?</p><p><b>Solution.</b> The area of an annulus is <span class=\"fl-inline\">2\\pi r\\,dr</span>. Each annulus contributes its area times the local speed.</p><span class=\"fl-display\">\\begin{aligned}Q&amp;=\\frac{2\\pi\\Delta p}{4\\eta L}\\int_0^R(R^2-r^2)r\\,dr\\\\&amp;=\\frac{\\pi R^4\\Delta p}{8\\eta L}.\\end{aligned}</span><p><b>Check.</b> Dividing by <span class=\"fl-inline\">\\pi R^2</span> gives half the centerline speed. Doubling the radius multiplies both the area and the mean speed by four, giving sixteen times the flow if the laminar model remains valid.</p>",
    "heading": "Worked Example 5 - Pipe flow rate",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Water with <span class=\"fl-inline\">\\nu=10^{-6}\\,\\mathrm{m^2/s}</span> flows at <span class=\"fl-inline\">0.5\\,\\mathrm{m/s}</span> past a cylinder of diameter <span class=\"fl-inline\">2\\,\\mathrm{cm}</span>. Find the Reynolds number and the speed giving <span class=\"fl-inline\">\\mathrm{Re}_D=1</span>.</p><p><b>Solution.</b> Use diameter <span class=\"fl-inline\">D=0.020\\,\\mathrm m</span> as the characteristic length. Then</p><span class=\"fl-display\">\\mathrm{Re}_D=\\frac{VD}{\\nu}=\\frac{0.5(0.020)}{10^{-6}}=10^4.</span><p>Inertia dominates on the outer scale. The thin region near the wall still has large velocity gradients.</p><p><b>Check.</b> At <span class=\"fl-inline\">\\mathrm{Re}_D=1</span> the speed would be <span class=\"fl-inline\">V=\\nu/D=5.0\\times10^{-5}\\,\\mathrm{m/s}</span>, a factor of ten thousand smaller.</p>",
    "heading": "Worked Example 6 - Reynolds estimate",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Match the Reynolds number of an incompressible flow using a geometrically similar one-tenth-scale model. What changes if the model speed is held to the full-scale speed?</p><p><b>Solution.</b> Equate the two inertia-to-viscosity ratios and solve for the speed ratio.</p><span class=\"fl-display\">\\frac{V_mL_m}{\\nu_m}=\\frac{V_fL_f}{\\nu_f},\\qquad \\frac{V_m}{V_f}=10\\frac{\\nu_m}{\\nu_f}.</span><p>In the same fluid, the model needs ten times the speed. This can make the assumed incompressible regime harder to maintain.</p><p><b>Extension.</b> To keep <span class=\"fl-inline\">V_m=V_f</span>, choose a fluid with <span class=\"fl-inline\">\\nu_m=\\nu_f/10</span>. It is the kinematic viscosity that appears in this comparison.</p>",
    "heading": "Worked Example 7 - Similarity scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A small sphere of radius <span class=\"fl-inline\">a</span> settles under effective downward force <span class=\"fl-inline\">F</span>. Find its terminal speed in an unbounded Newtonian fluid at low Reynolds number.</p><p><b>Solution.</b> At terminal speed the acceleration vanishes and Stokes drag balances the effective force.</p><span class=\"fl-display\">6\\pi\\eta aV_t=F,\\qquad V_t=\\frac{F}{6\\pi\\eta a}.</span><p>If the sphere density is <span class=\"fl-inline\">\\rho_s&gt;\\rho</span>, subtract buoyancy from its weight. The resulting force is <span class=\"fl-inline\">4\\pi a^3(\\rho_s-\\rho)g/3</span>, so</p><span class=\"fl-display\">V_t=\\frac{2a^2(\\rho_s-\\rho)g}{9\\eta}.</span><p><b>Check.</b> The speed vanishes at neutral buoyancy and halves when viscosity doubles. Check <span class=\"fl-inline\">2aV_t/\\nu\\ll1</span> before using the creeping-flow estimate.</p>",
    "heading": "Worked Example 8 - Stokes settling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A cylinder of diameter <span class=\"fl-inline\">D</span> and span <span class=\"fl-inline\">l</span> experiences cross-flow drag <span class=\"fl-inline\">F_D</span>. Form a dimensionless drag coefficient and explain when two results can be compared.</p><p><b>Solution.</b> Multiply dynamic pressure by the projected area <span class=\"fl-inline\">Dl</span> to obtain a force scale. Dividing the drag by it gives</p><span class=\"fl-display\">C_D=\\frac{F_D}{\\tfrac12\\rho V^2Dl}.</span><p>The denominator has units of pressure times area, so the ratio is dimensionless.</p><p><b>Check.</b> At fixed <span class=\"fl-inline\">C_D</span> and geometry, doubling speed quadruples drag. In the same fluid it also doubles <span class=\"fl-inline\">\\mathrm{Re}_D</span>. Changes in separation and wake pressure can change <span class=\"fl-inline\">C_D</span>, so this simple speed scaling requires comparable flow regimes.</p>",
    "heading": "Worked Example 9 - Cylinder drag coefficient",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the thickness of a developing laminar boundary layer a distance <span class=\"fl-inline\">L</span> from the leading edge. How does its wall shear scale?</p><p><b>Solution.</b> Along the plate the convective acceleration is of order <span class=\"fl-inline\">V^2/L</span>. Across a layer of thickness <span class=\"fl-inline\">\\delta</span> momentum diffuses at a rate of order <span class=\"fl-inline\">\\nu V/\\delta^2</span>. Equating the scales gives</p><span class=\"fl-display\">\\delta\\sim\\sqrt{\\frac{\\nu L}{V}}=\\frac{L}{\\sqrt{\\mathrm{Re}_L}}.</span><p><b>Extension.</b> The near-wall velocity gradient scales as <span class=\"fl-inline\">V/\\delta</span>, so <span class=\"fl-inline\">|\\tau_w|\\sim\\eta V\\sqrt{V/(\\nu L)}</span>. At fixed <span class=\"fl-inline\">L</span> and fluid properties, quadrupling the speed halves the thickness and increases this shear scale eightfold.</p>",
    "heading": "Worked Example 10 - Boundary-layer thickness",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> If a boundary layer thins as <span class=\"fl-inline\">\\sqrt\\nu</span>, what happens to the viscous acceleration <span class=\"fl-inline\">\\nu\\partial_y^2v</span> in the layer?</p><p><b>Solution.</b> The velocity changes by order <span class=\"fl-inline\">V</span> over thickness <span class=\"fl-inline\">\\delta</span>. Use <span class=\"fl-inline\">\\delta^2\\sim\\nu L/V</span> to estimate</p><span class=\"fl-display\">\\nu|\\partial_y^2v|\\sim\\frac{\\nu V}{\\delta^2}\\sim\\frac{\\nu V}{\\nu L/V}=\\frac{V^2}{L}.</span><p>This stays comparable to the outer inertial scale even as viscosity decreases.</p><p><b>Check.</b> At fixed outer distance from the wall the large gradient can disappear as the layer shrinks. Setting <span class=\"fl-inline\">\\nu=0</span> before resolving it removes the highest spatial derivative, so the inviscid outer solution generally cannot satisfy both no penetration and no slip.</p>",
    "heading": "Worked Example 11 - Singular viscous term",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A Newtonian fluid fills the gap <span class=\"fl-inline\">a&lt;r&lt;b</span> between cylinders rotating at <span class=\"fl-inline\">\\Omega_a,\\Omega_b</span>. Find the steady purely azimuthal base flow and the transmitted torque for length <span class=\"fl-inline\">l</span>.</p><p><b>Solution.</b> For angular speed <span class=\"fl-inline\">\\Omega=v_\\theta/r</span>, the shear stress is <span class=\"fl-inline\">\\tau_{r\\theta}=\\eta r\\,d\\Omega/dr</span>. Torque balance requires <span class=\"fl-inline\">2\\pi l r^2\\tau_{r\\theta}</span> constant. Thus <span class=\"fl-inline\">\\Omega'</span> is proportional to <span class=\"fl-inline\">r^{-3}</span>, giving <span class=\"fl-inline\">\\Omega=A+B/r^2</span>.</p><span class=\"fl-display\">v_\\theta=Ar+B/r,\\qquad B=\\frac{\\Omega_a-\\Omega_b}{a^{-2}-b^{-2}},\\qquad A=\\Omega_a-\\frac{B}{a^2}.</span><p><b>Check.</b> Substitution gives <span class=\"fl-inline\">\\tau_{r\\theta}=-2\\eta B/r^2</span> and torque magnitude <span class=\"fl-inline\">4\\pi\\eta l|B|</span>, independent of radius. Co-rotation gives <span class=\"fl-inline\">B=0</span> and zero torque.</p>",
    "heading": "Worked Example 12 - Cylindrical Couette profile",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare centrifugal stability when only the inner cylinder rotates and when only the outer cylinder rotates. Take the driven angular velocity positive.</p><p><b>Solution.</b> The specific angular momentum of the base flow is <span class=\"fl-inline\">j=rv_\\theta=Ar^2+B</span>. An outward-displaced ring approximately conserves <span class=\"fl-inline\">j</span>. If <span class=\"fl-inline\">j^2</span> decreases outward, it has excess centrifugal acceleration relative to its new surroundings and can move farther out.</p><span class=\"fl-display\">\\frac{d(j^2)}{dr}=4Arj.</span><p>For inner drive <span class=\"fl-inline\">j</span> falls from <span class=\"fl-inline\">a^2\\Omega_a</span> to zero, so <span class=\"fl-inline\">A&lt;0</span>. For outer drive it increases from zero to <span class=\"fl-inline\">b^2\\Omega_b</span>, so <span class=\"fl-inline\">A&gt;0</span>.</p><p><b>Check.</b> This inviscid sign test explains the contrast. Viscosity sets a finite onset threshold in the inner-driven case. With increasing speed, steady Taylor vortices can develop waves and then more irregular motion.</p>",
    "heading": "Worked Example 13 - Taylor instability intuition",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why does the viscous shear stress vanish in rigid rotation even in a fluid with nonzero viscosity?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The symmetric velocity gradient measures deformation. For rigid rotation its off-diagonal derivatives cancel. Equivalently, <span class=\"fl-inline\">v_\\theta/r</span> is constant, so <span class=\"fl-inline\">\\eta r\\,d(v_\\theta/r)/dr=0</span> even for nonzero viscosity.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is the difference between <span class=\"fl-inline\">\\eta</span> and <span class=\"fl-inline\">\\nu</span>?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Dynamic viscosity <span class=\"fl-inline\">\\eta</span> converts shear rate to stress and has units <span class=\"fl-inline\">\\mathrm{Pa\\,s}</span>. Kinematic viscosity <span class=\"fl-inline\">\\nu=\\eta/\\rho</span> measures momentum diffusion and has units <span class=\"fl-inline\">\\mathrm{m^2/s}</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is pipe conductance so sensitive to radius?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> For fully developed laminar flow at fixed pressure gradient, both the mean speed and the cross-sectional area grow as <span class=\"fl-inline\">R^2</span>. Their product gives the <span class=\"fl-inline\">R^4</span> dependence of the volume rate.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does high Reynolds number permit viscosity to be erased everywhere?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. A large Reynolds number makes viscosity relatively small over the outer length <span class=\"fl-inline\">L</span>. Near a wall the relevant length can be a much thinner layer <span class=\"fl-inline\">\\delta</span>, making <span class=\"fl-inline\">\\nu V/\\delta^2</span> comparable to the inertial term.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a turbulent boundary layer reduce cylinder pressure drag?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Turbulent mixing transports higher-momentum fluid toward the wall. The layer can then better resist an adverse pressure gradient and separate farther downstream. A narrower wake and higher rear pressure can lower pressure drag even if skin friction rises.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is the zero-viscosity limit singular?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The viscosity multiplies the highest spatial derivative. Dropping it reduces the order of the equation and changes which wall conditions can be imposed. Thin layers can keep <span class=\"fl-inline\">\\nu\\partial_y^2v</span> finite even for very small <span class=\"fl-inline\">\\nu</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why do inner-driven and outer-driven Couette flow have different stability?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Compare <span class=\"fl-inline\">j^2=(rv_\\theta)^2</span> at neighboring radii. An outward decrease favors radial interchange of fluid rings. Pure inner drive has this tendency, while pure outer drive gives an outward increase. Equal speed differences alone cannot distinguish them.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<p>Viscosity responds to rate of deformation, not absolute speed or rigid rotation. Dynamic viscosity and kinematic viscosity differ by density and have different units. No-slip is stronger than the inviscid no-penetration condition. The nonlinear Navier-Stokes term can vanish exactly for some unidirectional profiles; this does not make the general theory linear. Reynolds number is geometry- and scale-dependent, and other physics requires other dimensionless numbers. High Reynolds number leaves thin viscous regions rather than erasing viscosity globally. Turbulent transition can sometimes lower pressure drag by delaying separation. Exact zero viscosity and the limit of small positive viscosity are different boundary-value problems. Couette stability depends on absolute angular-momentum distribution, not relative wall speed alone.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Newtonian viscous stress is proportional to the symmetric velocity gradient, with <i>η</i> measuring dynamic resistance and <i>ν=η/ρ</i> momentum diffusion. Its divergence adds <i>η</i> ∇ <i><sup>2</sup></i> <b><i>v</i></b> to incompressible Navier-Stokes. Symmetry yields linear wall-driven Couette flow and parabolic pressure-driven Poiseuille flow with <i>Q ∝ R<sup>4</sup></i>. Nondimensionalization produces Reynolds number, a conditional similarity parameter. Cylinder flow changes through recirculation, periodic vortex shedding, three-dimensional turbulence, boundary-layer transition, and drag crisis. The limit <i>η→0<sup>+</sup></i> is singular because wall gradients grow while layers shrink, leaving finite vorticity and stress effects. Annular Couette flow has base form <i>Ar+B/r</i>; centrifugal instability of inner-driven profiles produces Taylor vortices, waves, and turbulence without changing the governing equations.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\tau _{xy}=\\eta \\left(\\frac{\\partial v_x}{\\partial y}+\\frac{\\partial v_y}{\\partial x}\\right),\\quad[\\eta ]=\\mathrm{Pa\\,s},\\quad\\nu=\\frac\\eta \\rho</span>",
    "heading": "41-1 Viscosity"
   },
   {
    "body": "<span class=\"fl-display\">\\rho \\left[\\frac{\\partial \\mathbf v}{\\partial t}+(\\mathbf v\\cdot \\nabla )\\mathbf v\\right]=-\\nabla  p-\\rho \\nabla \\phi +\\eta \\nabla ^2\\mathbf v,\\quad\\nabla \\cdot \\mathbf v=0</span>",
    "heading": "41-2 Viscous flow"
   },
   {
    "body": "<span class=\"fl-display\">\\mathrm{Re}=\\frac{\\rho  VL}\\eta =\\frac{VL}\\nu,\\quad\\frac{\\partial \\mathbf v^*}{\\partial t^*}+(\\mathbf v^*\\cdot \\nabla ^*)\\mathbf v^*=-\\nabla ^*p^*+\\frac1{\\mathrm{Re}}\\nabla ^{*2}\\mathbf v^*</span>",
    "heading": "41-3 The Reynolds number"
   },
   {
    "body": "<span class=\"fl-display\">C_D=\\frac{F_D}{\\frac12\\rho  V^2 D l},\\quad\\mathrm{Re}_D=\\frac{\\rho  VD}\\eta ,\\quad F_\\mathrm{Stokes}=6\\pi\\eta  aV</span>",
    "heading": "41-4 Flow past a circular cylinder"
   },
   {
    "body": "<span class=\"fl-display\">\\nu\\nabla ^2 v\\sim\\frac{\\nu V}{\\delta ^2},\\quad\\frac{V^2}L\\sim\\frac{\\nu V}{\\delta ^2},\\quad\\frac\\delta  L\\sim\\mathrm{Re}^{-1/2}</span>",
    "heading": "41-5 The limit of zero viscosity"
   },
   {
    "body": "<span class=\"fl-display\">v_\\theta (r)=Ar+\\frac Br,\\quad|\\mathcal T|=4\\pi\\eta  l|B|,\\quad\\omega (r)=\\frac{v_\\theta }r=A+\\frac B{r^2}</span>",
    "heading": "41-6 Couette flow"
   },
   {
    "body": "<ul><li><b>No-slip.</b> Equality of fluid and solid velocity at their interface.</li><li><b>Dynamic viscosity.</b> Coefficient relating Newtonian shear stress to shear rate.</li><li><b>Kinematic viscosity.</b> Dynamic viscosity divided by density; momentum diffusivity.</li><li><b>Rate-of-deformation tensor.</b> Symmetric part of velocity gradient.</li><li><b>Navier-Stokes equation.</b> Newtonian momentum balance including viscous stress.</li><li><b>Poiseuille flow.</b> Fully developed pressure-driven laminar flow in a tube or channel.</li><li><b>Reynolds number.</b> Dimensionless ratio of inertial to viscous effects.</li><li><b>Dynamic similarity.</b> Matching nondimensional equations, geometry, and boundaries.</li><li><b>Creeping flow.</b> Very-low-Reynolds flow dominated by viscosity.</li><li><b>Drag coefficient.</b> Drag normalized by dynamic pressure and reference area.</li><li><b>Kármán street.</b> Alternating vortex train shed from a bluff body.</li><li><b>Drag crisis.</b> Sharp drag-coefficient change associated with boundary-layer transition and delayed separation.</li><li><b>Boundary layer.</b> Thin region of strong velocity gradient next to a surface.</li><li><b>Singular perturbation.</b> Small-parameter problem whose limiting equation loses order or boundary conditions.</li><li><b>Couette flow.</b> Shear flow driven by relative wall motion.</li><li><b>Taylor vortex.</b> Toroidal secondary cell arising from centrifugal instability in annular flow.</li><li><b>Bifurcation.</b> Qualitative change in solution or stability as a parameter crosses a threshold.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
