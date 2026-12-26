Feynman.add('1-18', 'lessons', [
 {
  "id": "1",
  "title": "The center of mass",
  "page": 5,
  "groups": [
   {
    "body": "<p>Throw an irregular object through the air. Corners wobble, spokes rotate, and flexible parts may vibrate, yet one mass-weighted point follows the same parabolic motion that a projectile particle would follow under uniform gravity. That point need not contain material. A hoop's center of mass lies in empty space.</p><p>For discrete masses,</p><span class=\"fl-display\">\\mathbf R=\\frac1M\\sum_i m_i\\mathbf r_i,\\quad M=\\sum_i m_i</span><p>In Cartesian components,</p><span class=\"fl-display\">X=\\frac{\\sum_i m_ix_i}M,\\quad Y=\\frac{\\sum_i m_iy_i}M</span><p>The expression is a weighted average. It must lie between the smallest and largest coordinate values along each axis, though the point can lie outside the material. For a continuous distribution,</p><span class=\"fl-display\">\\mathbf R=\\frac1M\\int\\mathbf r\\,dm</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-18T-06-17.webp\" alt=\"m=9 · m=15 · m=11 · m=18 · center of mass · The center of mass is the mass-weighted average position\"></button><figcaption>An irregular thrown body rotates around a center-of-mass point whose trajectory remains a smooth parabola.</figcaption></figure>",
    "heading": "Why one point can represent translational motion",
    "major": true
   },
   {
    "body": "<p>A <i>2.0 kg</i> mass is at <i>x=0</i> and a <i>6.0 kg</i> mass is at <i>x=1.20 m</i>. The bar's mass is negligible. Then</p><span class=\"fl-display\">X=\\frac{(2.0)(0)+(6.0)(1.20)}{8.0}=0.900\\ \\mathrm m</span><p>The point lies closer to the heavier mass, as a weighted average should. If the origin shifts right by <i>0.40 m</i>, both particle coordinates and <i>X</i> decrease by <i>0.40 m</i>; physical separations do not change.</p>",
    "heading": "Worked example 1 - Two masses on a light bar",
    "kind": "example"
   },
   {
    "body": "<p>Apply Newton's second law to every particle:</p><span class=\"fl-display\">m_i\\mathbf a_i=\\mathbf F_i^{\\mathrm{ext}}+\\sum_{j\\ne i}\\mathbf F_{ij}</span><p>Summing over <i>i</i>, ordinary internal forces cancel in equal-and-opposite pairs. For the classical point-particle model used here, the paired forces are also along the same line, so they create no net internal force or torque. Thus</p><span class=\"fl-display\">\\sum_i m_i\\mathbf a_i=\\mathbf F_{\\mathrm{ext}}</span><p>Because masses are constant,</p><span class=\"fl-display\">\\sum_i m_i\\mathbf a_i=\\frac{d^2}{dt^2}\\sum_i m_i\\mathbf r_i=M\\mathbf a_{\\mathrm{CM}}</span><p>Therefore</p><span class=\"fl-display\">M\\mathbf a_{\\mathrm{CM}}=\\mathbf F_{\\mathrm{ext}}</span><p>Internal forces can dramatically change the arrangement and rotation of parts, but their sum cannot change the total momentum of a closed constant-mass system. If <b><i>F</i></b><i><sub>ext</sub>=0</i>, then <b><i>V</i></b><i><sub>CM</sub></i> is constant.</p>",
    "heading": "Deriving the center-of-mass equation",
    "major": true
   },
   {
    "body": "<p>A <span class=\"fl-inline\">600\\ \\mathrm{kg}</span> spacecraft and an <span class=\"fl-inline\">80.0\\ \\mathrm{kg}</span> astronaut start at rest. The astronaut moves <span class=\"fl-inline\">5.00\\ \\mathrm m</span> toward the nose relative to the craft, along a line through their common center of mass. Let the inertial displacements be <span class=\"fl-inline\">x_s</span> and <span class=\"fl-inline\">x_a</span>. The measured difference is <span class=\"fl-inline\">x_a-x_s=5.00\\ \\mathrm m</span>.</p><p>In the absence of an external horizontal force, the mass-weighted displacement vanishes. Substitute for <span class=\"fl-inline\">x_a</span>, using meters and kilograms.</p><span class=\"fl-display\">(600)x_s+(80.0)(x_s+5.00)=0</span><p>Solving for the craft gives</p><span class=\"fl-display\">x_s=-\\frac{400}{680}\\approx-0.588\\ \\mathrm m</span><p>The astronaut advances only <span class=\"fl-inline\">5.00-0.588=4.41\\ \\mathrm m</span> in the inertial frame. The two displacements point in opposite directions and their magnitudes are inversely proportional to the masses. This calculation keeps both masses inside the system. With expelled material the exhaust must also be included in a closed-system momentum balance.</p>",
    "heading": "Worked example 2 - An astronaut crosses a free spacecraft",
    "kind": "example"
   },
   {
    "body": "<p>Write each position as</p><span class=\"fl-display\">\\mathbf r_i=\\mathbf R+\\boldsymbol\\rho_i</span><p>where <b><i>ρ</i></b><i><sub>i</sub></i> is measured from the center of mass. The definition implies</p><span class=\"fl-display\">\\sum_i m_i\\boldsymbol\\rho_i=\\mathbf 0</span><p>Differentiating gives <span class=\"fl-inline\">\\sum_i m_i\\dot{\\boldsymbol\\rho}_i=\\mathbf 0</span>. These identities eliminate cross terms in momentum and energy decompositions. Total momentum is</p><span class=\"fl-display\">\\mathbf P=\\sum_i m_i\\mathbf v_i=M\\mathbf V_{\\mathrm{CM}}</span><p>Total kinetic energy separates into</p><span class=\"fl-display\">K=\\frac12MV_{\\mathrm{CM}}^2+\\sum_i\\frac12m_i|\\dot{\\boldsymbol\\rho}_i|^2</span><p>The first term is translation of the whole system; the second contains rotation, vibration, and other internal motion. This separation is one reason the center of mass is more than a convenient average.</p>",
    "heading": "Translation plus internal motion",
    "major": true
   },
   {
    "body": "<p>A <span class=\"fl-inline\">4.0\\ \\mathrm{kg}</span> tool is thrown from the origin with center-of-mass velocity</p><span class=\"fl-display\">\\mathbf V_0=(8.0\\hat{\\mathbf i}+6.0\\hat{\\mathbf j})\\ \\mathrm{m\\,s^{-1}}</span><p>Uniform gravity exerts zero horizontal force and a vertical force <span class=\"fl-inline\">-Mg</span>. Divide by <span class=\"fl-inline\">M</span> and integrate twice with <span class=\"fl-inline\">g=9.80\\ \\mathrm{m/s^2}</span>, using seconds and meters.</p><span class=\"fl-display\">X(t)=8.0t,\\quad Y(t)=6.0t-4.90t^2</span><p>The nonzero root of <span class=\"fl-inline\">t(6.0-4.90t)=0</span> gives the time to return to launch height. Keep unrounded values for the range.</p><span class=\"fl-display\">T=\\frac{12.0}{9.80}\\ \\mathrm s\\approx1.22\\ \\mathrm s,</span><span class=\"fl-display\">X(T)=\\frac{8.0(12.0)}{9.80}\\ \\mathrm m\\approx9.80\\ \\mathrm m.</span><p>A mark away from the center can pass through launch height at a different time as the tool tumbles. Air drag would also allow the orientation to influence the center's motion.</p>",
    "heading": "Worked example 3 - A tumbling projectile",
    "kind": "example"
   },
   {
    "body": "<p>The compact equation <i>M</i><b><i>a</i></b><i><sub>CM</sub>=</i><b><i>F</i></b><i><sub>ext</sub></i> is safest for a fixed set of particles with constant total mass. Rockets require a momentum-flux analysis because material crosses the chosen system boundary. One can still conserve momentum for rocket plus exhaust, but applying a closed-system formula to the remaining rocket alone omits the outgoing momentum.</p><p>Likewise, \"internal\" and \"external\" are not inherent labels on a force. They depend on system choice. The force between astronaut and spacecraft is internal if both are included, external if only the astronaut is the system. A correct diagram states the boundary before summing.</p>",
    "heading": "Systems with changing membership",
    "major": true
   },
   {
    "body": "<p>Can passengers make a sealed railcar's center of mass accelerate horizontally by walking inside it when no external horizontal force acts?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. They can move the car relative to the ground temporarily while moving oppositely inside, but the center of mass of passengers plus car keeps constant velocity.</p>"
   },
   {
    "heading": "Self-check · A point that keeps moving upward",
    "kind": "check",
    "body": "<p>At the top of the tool's flight, a spot lies <span class=\"fl-inline\">0.20\\ \\mathrm m</span> to the right of the center of mass. The tool spins counterclockwise in the plane of motion at <span class=\"fl-inline\">15\\ \\mathrm{rad/s}</span>. What velocity does the spot have then? Could the opposite spot already be falling?</p>",
    "answer": "<p>At the apex the center moves horizontally at <span class=\"fl-inline\">8.0\\ \\mathrm{m/s}</span>. The spot also has velocity <span class=\"fl-inline\">\\boldsymbol\\omega\\times\\boldsymbol\\rho</span> relative to the center, directed upward on the right.</p><span class=\"fl-display\">\\mathbf v_{\\rm spot}=(8.0\\,\\hat{\\mathbf i}+3.0\\,\\hat{\\mathbf j})\\ \\mathrm{m/s}.</span><p>At the diametrically opposite point the rotational term reverses. That point is already falling at <span class=\"fl-inline\">3.0\\ \\mathrm{m/s}</span> while the center has zero vertical speed.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Rotation of a rigid body",
  "page": 9,
  "groups": [
   {
    "body": "<p>A rigid body maintains all distances between its particles. Real solids deform and transmit forces at finite speed, so perfect rigidity is an approximation. It is excellent when deformations are tiny relative to the dimensions and when rotational rates are far below elastic-response frequencies.</p><p>For rotation about a fixed axis, one angle <span class=\"fl-inline\">\\theta(t)</span> specifies orientation relative to the starting position. Every point shares the same change in angle, angular velocity and angular acceleration.</p><span class=\"fl-display\">\\omega=\\frac{d\\theta}{dt},\\quad \\alpha=\\frac{d\\omega}{dt}=\\frac{d^2\\theta}{dt^2}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-18T-10-11.webp\" alt=\"Every point shares one angular displacement in rigid rotation\"></button><figcaption>A rigid plate rotates about a fixed axis; all marked points share angular change while their arc lengths scale with radius.</figcaption></figure><p>Choose the sense of positive rotation with the right-hand rule. The thumb points along the positive axis and the fingers curl in the direction of increasing <span class=\"fl-inline\">\\theta</span>. A point at distance <span class=\"fl-inline\">r</span> from this axis moves a signed distance <span class=\"fl-inline\">s=r\\theta</span> around its circle when <span class=\"fl-inline\">\\theta</span> is measured in radians. Differentiating twice along the arc gives</p><span class=\"fl-display\">v_t=r\\omega,\\quad a_t=r\\alpha</span><p>The tangent itself turns with angular speed <span class=\"fl-inline\">|\\omega|</span>, giving an inward acceleration of magnitude</p><span class=\"fl-display\">a_r=\\omega^2r=\\frac{v_t^2}r</span><p>At the axis the linear velocity is zero. Away from it the tangent arrow reverses if <span class=\"fl-inline\">\\omega</span> reverses, while the inward acceleration at the same position is unchanged for equal <span class=\"fl-inline\">|\\omega|</span>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-18T-10-12.webp\" alt=\"tangential v · Velocity is tangent to the circle and proportional to radius\"></button><figcaption>A radius and tangent velocity show positive rotation and how linear speed and acceleration scale with radius.</figcaption></figure>",
    "heading": "The rigid-body idealization",
    "major": true
   },
   {
    "body": "<p>A rotor starts from rest with constant <span class=\"fl-inline\">\\alpha=3.00\\,\\mathrm{rad\\,s^{-2}}</span> for <span class=\"fl-inline\">4.00\\,\\mathrm s</span>. How many turns does it make? Find the final acceleration of a point <span class=\"fl-inline\">0.250\\,\\mathrm m</span> from the axis.</p><p><b>Solution.</b> Integrate the angular acceleration to obtain the angular velocity. The area of the triangle under the graph of angular velocity gives the angle swept.</p><span class=\"fl-display\">\\omega=\\omega_0+\\alpha t=12.0\\ \\mathrm{rad\\,s^{-1}}</span><span class=\"fl-display\">\\Delta\\theta=\\omega_0t+\\frac12\\alpha t^2=24.0\\ \\mathrm{rad}</span><p>Dividing by <span class=\"fl-inline\">2\\pi</span> gives <span class=\"fl-inline\">3.82</span> turns. At the marked point the final speed is <span class=\"fl-inline\">r\\omega=3.00\\,\\mathrm{m\\,s^{-1}}</span>. Resolve the acceleration into perpendicular components before finding its magnitude.</p><span class=\"fl-display\">a_t=(0.250)(3.00)=0.750\\,\\mathrm{m\\,s^{-2}}</span><span class=\"fl-display\">a_r=(0.250)(12.0)^2=36.0\\,\\mathrm{m\\,s^{-2}}</span><span class=\"fl-display\">|\\mathbf a|=\\sqrt{a_r^2+a_t^2}\\approx36.0\\,\\mathrm{m\\,s^{-2}}</span><p>The direction is <span class=\"fl-inline\">\\tan^{-1}(0.750/36.0)\\approx1.19^\\circ</span> from inward toward the forward tangent. The tangential component controls the speed increase even though the inward component dominates the magnitude.</p>",
    "heading": "Worked example 4 - Starting a laboratory rotor",
    "kind": "example"
   },
   {
    "body": "<p>For a point <i>P=(x,y)</i> on a body, an infinitesimal positive rotation gives</p><span class=\"fl-display\">dx=-y\\,d\\theta,\\quad dy=x\\,d\\theta</span><p>Dividing by <i>dt</i>,</p><span class=\"fl-display\">v_x=-\\omega y,\\quad v_y=\\omega x</span><p>Thus</p><span class=\"fl-display\">v=\\sqrt{v_x^2+v_y^2}=|\\omega|r</span><p>The velocity is tangent to the circle. Differentiating once more gives</p><span class=\"fl-display\">a_x=-\\alpha y-\\omega^2x,\\quad a_y=\\alpha x-\\omega^2y</span><p>The terms proportional to <i>α</i> are tangential; those proportional to <i>-ω<sup>2</sup>(x,y)</i> are inward.</p>",
    "heading": "Component derivation of point velocity",
    "major": true
   },
   {
    "body": "<p>A plate turns counterclockwise at <span class=\"fl-inline\">5.00\\,\\mathrm{rad\\,s^{-1}}</span>. Where does the velocity of a bolt at <span class=\"fl-inline\">(0.300,0.400)\\,\\mathrm m</span> point, and how fast is it moving?</p><p><b>Solution.</b> A positive quarter turn of the radius gives <span class=\"fl-inline\">(-y,x)</span>. Multiplying by the angular speed gives the two signed components.</p><span class=\"fl-display\">v_x=-(5.00)(0.400)=-2.00\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">v_y=(5.00)(0.300)=1.50\\ \\mathrm{m\\,s^{-1}}</span><p>The bolt moves up and to the left. The speed from the components agrees with the arc-length calculation.</p><span class=\"fl-display\">\\sqrt{(-2.00)^2+(1.50)^2}=2.50\\,\\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">|\\omega|r=(5.00)(0.500)\\,\\mathrm{m\\,s^{-1}}</span><p>Finally, <span class=\"fl-inline\">\\mathbf r\\cdot\\mathbf v=(0.300)(-2.00)+(0.400)(1.50)=0</span> confirms that the distance to the axis stays fixed at this instant.</p>",
    "heading": "Worked example 5 - Velocity from coordinates",
    "kind": "example"
   },
   {
    "body": "<p>Apply a force <span class=\"fl-inline\">\\mathbf F=(F_x,F_y)</span> at <span class=\"fl-inline\">(x,y)</span>. Imagine an infinitesimal counterclockwise turn <span class=\"fl-inline\">d\\theta</span> about the origin. The displacement is tangent to the circle, with <span class=\"fl-inline\">dx=-y\\,d\\theta</span> and <span class=\"fl-inline\">dy=x\\,d\\theta</span>. The work is therefore</p><span class=\"fl-display\">dW=F_x\\,dx+F_y\\,dy=(xF_y-yF_x)d\\theta</span><p>The coefficient of <span class=\"fl-inline\">d\\theta</span> is the signed torque about the axis.</p><span class=\"fl-display\">\\tau=xF_y-yF_x</span><p>Project the force onto the tangent or measure the shortest distance <span class=\"fl-inline\">\\ell</span> from the axis to the line of action of the force. Both constructions give the torque magnitude.</p><span class=\"fl-display\">|\\tau|=rF_\\perp=rF\\sin\\phi=F\\ell</span><p>Here <span class=\"fl-inline\">\\phi</span> is the angle between radius and force, with <span class=\"fl-inline\">0\\le\\phi\\le\\pi</span>. In the diagram, extend the force arrow along its line of action. If this line passed through the axis, <span class=\"fl-inline\">\\ell</span> would vanish. A radial force then does no work in a small turn.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-18T-12-19.webp\" alt=\"lever arm · Only the perpendicular force component produces torque\"></button><figcaption>A force at a point shows radius, tangential component, line of action, lever arm, and signed planar torque.</figcaption></figure>",
    "heading": "Torque from virtual work",
    "major": true
   },
   {
    "body": "<p>A horizontal <span class=\"fl-inline\">30.0\\,\\mathrm N</span> force acts on a door <span class=\"fl-inline\">0.800\\,\\mathrm m</span> from its vertical hinge, at <span class=\"fl-inline\">40.0^\\circ</span> to the radial line. Find the torque magnitude.</p><p><b>Solution.</b> The tangential component is <span class=\"fl-inline\">30.0\\sin40.0^\\circ=19.3\\,\\mathrm N</span>. Multiplying by the radius gives</p><span class=\"fl-display\">\\tau=(0.800)(30.0)\\sin40.0^\\circ\\approx15.4\\ \\mathrm{N\\,m}</span><p>The alternative construction gives the same answer with the full force and a shorter lever arm.</p><span class=\"fl-display\">\\ell=(0.800\\,\\mathrm m)\\sin40.0^\\circ\\approx0.514\\,\\mathrm m</span><span class=\"fl-display\">F\\ell\\approx(30.0)(0.514)\\,\\mathrm{N\\,m}\\approx15.4\\,\\mathrm{N\\,m}</span><p>A force perpendicular to the radial line gives the maximum <span class=\"fl-inline\">24.0\\,\\mathrm{N\\,m}</span>. A push straight toward the hinge gives zero. To assign a sign, specify which side of the radial line the force points toward.</p>",
    "heading": "Worked example 6 - Opening a door",
    "kind": "example"
   },
   {
    "body": "<p>For a body to remain at rest in an inertial frame,</p><span class=\"fl-display\">\\sum\\mathbf F=0,\\quad \\sum\\tau=0</span><p>Zero force prevents translational acceleration; zero torque prevents angular-momentum change. Either condition alone is insufficient. A force couple can have zero net force but nonzero torque. Two equal collinear opposite forces can have both zero net force and zero torque.</p><p>If net force is zero, torque is independent of origin: shifting the origin by <b><i>a</i></b> changes torque by a term equivalent in three-dimensional notation to <i>-</i><b><i>a</i></b><i>×</i><b><i>F</i></b><i><sub>net</sub></i>, which vanishes. In plane problems, this means one convenient axis is enough after force balance is established.</p>",
    "heading": "Equilibrium requires two balances",
    "major": true
   },
   {
    "body": "<p>A uniform <i>4.00 m</i>, <i>200 N</i> beam is supported at both ends. A <i>600 N</i> load stands <i>1.00 m</i> from the left end. Let reactions be <i>R<sub>L</sub></i> and <i>R<sub>R</sub></i>. Vertical force balance gives</p><span class=\"fl-display\">R_L+R_R=800\\ \\mathrm N</span><p>Taking torques about the left end,</p><span class=\"fl-display\">(4.00)R_R-(2.00)(200)-(1.00)(600)=0</span><p>so <i>R<sub>R</sub>=250 N</i> and <i>R<sub>L</sub>=550 N</i>. Checking torque about the right end gives <i>-(4)(550)+(2)(200)+(3)(600)=0</i>. Agreement verifies signs and forces.</p>",
    "heading": "Worked example 7 - A supported beam",
    "kind": "example"
   },
   {
    "body": "<p>For a torque acting through an angle,</p><span class=\"fl-display\">W=\\int_{\\theta_1}^{\\theta_2}\\tau\\,d\\theta,\\quad P=\\frac{dW}{dt}=\\tau\\omega</span><p>For a rigid body about a fixed axis, define</p><span class=\"fl-display\">I=\\sum_i m_ir_i^2</span><p>The angular momentum is <i>L=Iω</i>. If <i>I</i> is constant,</p><span class=\"fl-display\">\\tau_{\\mathrm{ext}}=I\\alpha</span><p>This looks like <i>F=ma</i>, but <i>I</i> depends on both mass distribution and chosen axis. Chapter 19 develops how to calculate it.</p>",
    "heading": "Work, power, and fixed-axis dynamics",
    "major": true
   },
   {
    "body": "<p>A flywheel has <i>I=0.500 kg·m<sup>2</sup></i>. A motor supplies <i>4.00 N·m</i>, while bearing friction supplies <i>-0.600 N·m</i>. Net torque is <i>3.40 N·m</i>, so</p><span class=\"fl-display\">\\alpha=\\frac{3.40}{0.500}=6.80\\ \\mathrm{rad\\,s^{-2}}</span><p>Starting from rest, after <i>3.00 s</i>, <i>ω=20.4 rad·s<sup>−1</sup></i>. At that instant motor power is <i>P<sub>m</sub>=(4.00)(20.4)=81.6 W</i>, whereas friction removes <i>12.2 W</i>. Net power <i>69.4 W</i> equals the rate of change of rotational kinetic energy.</p>",
    "heading": "Worked example 8 - Constant motor torque",
    "kind": "example"
   },
   {
    "body": "<p>Two points lie on the same rigid rotating disk, one twice as far from the axis. Which angular and linear quantities are equal?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p><b>Answer:</b> They share <i>θ</i>, <i>ω</i>, and <i>α</i>. The outer point has twice the tangential speed and tangential acceleration and twice the inward acceleration for the same <i>ω</i>.</p>"
   },
   {
    "body": "<p>Can an object have zero net force and still begin rotating?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Yes. A force couple has equal opposite forces at different lines of action, so net force is zero while net torque is not.</p>"
   },
   {
    "heading": "Self-check · Moving the point of application",
    "kind": "check",
    "body": "<p>The bolt in Example 5 is at <span class=\"fl-inline\">(0.300,0.400)\\,\\mathrm m</span>. A force <span class=\"fl-inline\">(4.00,2.00)\\,\\mathrm N</span> acts there. What torque does it exert? Does that torque change if the force acts at <span class=\"fl-inline\">(0.500,0.500)\\,\\mathrm m</span> instead?</p>",
    "answer": "<p>Take counterclockwise as positive. The original torque is</p><span class=\"fl-display\">\\tau=(0.300)(2.00)-(0.400)(4.00)=-1.00\\,\\mathrm{N\\,m}.</span><p>The displacement of the application point is parallel to the force. Its contribution to torque is</p><span class=\"fl-display\">\\Delta\\tau=(0.200)(2.00)-(0.100)(4.00)=0.</span><p>Both forces have the same line of action and the same clockwise moment. For a rigid plate turning about the fixed hinge at <span class=\"fl-inline\">5.00\\,\\mathrm{rad\\,s^{-1}}</span>, either force draws <span class=\"fl-inline\">5.00\\,\\mathrm W</span> from the rotation.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Angular momentum",
  "page": 15,
  "groups": [
   {
    "body": "<p>For a particle in the plane, define angular momentum about the chosen origin by</p><span class=\"fl-display\">L=xp_y-yp_x</span><p>Equivalent forms are</p><span class=\"fl-display\">L=rp_\\perp=mv_\\perp r=p\\ell_p</span><p>where <i>v<sub>⊥</sub></i> is the tangential velocity component and <i>ℓ<sub>p</sub></i> is the perpendicular distance from the origin to the momentum line. Radial motion contributes no angular momentum about that origin.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-18T-15-19.webp\" alt=\"r · p · L = r x p · out of plane · Planar motion has angular momentum perpendicular to the plane\"></button><figcaption>A particle trajectory shows position, momentum, tangential momentum component, momentum lever arm, and signed angular momentum.</figcaption></figure>",
    "heading": "A particle's angular momentum",
    "major": true
   },
   {
    "body": "<p>A <i>0.200 kg</i> puck moves with <b><i>v</i></b><i>=(3.00,4.00) m s<sup>−1</sup></i> at <b><i>r</i></b><i>=(2.00,-1.00) m</i>. Its momentum is <i>(0.600,0.800) kg·m s<sup>−1</sup></i>, so</p><span class=\"fl-display\">L=xp_y-yp_x=(2.00)(0.800)-(-1.00)(0.600)=2.20\\ \\mathrm{kg\\,m^2\\,s^{-1}}</span><p>The positive sign means counterclockwise angular momentum. The particle need not follow a circle; angular momentum describes instantaneous going-around tendency about the chosen origin.</p>",
    "heading": "Worked example 9 - A particle passing an origin",
    "kind": "example"
   },
   {
    "body": "<p>Differentiate:</p><span class=\"fl-display\">\\frac{dL}{dt}=\\frac d{dt}(xp_y-yp_x)</span><p>The product rule gives</p><span class=\"fl-display\">\\frac{dL}{dt}=v_xp_y+xF_y-v_yp_x-yF_x</span><p>Since <b><i>p</i></b><i>=m</i><b><i>v</i></b>, the velocity-momentum cross terms cancel:</p><span class=\"fl-display\">v_xp_y-v_yp_x=m(v_xv_y-v_yv_x)=0</span><p>Therefore</p><span class=\"fl-display\">\\frac{dL}{dt}=xF_y-yF_x=\\tau</span><p>The statement is about the same origin for both quantities. A zero torque at one origin need not be zero at another.</p>",
    "heading": "Deriving torque as the rate of change of angular momentum",
    "major": true
   },
   {
    "body": "<p>A central force points along the position vector from a fixed center. Its tangential component and torque about that center vanish. Thus <i>L</i> is constant even if the particle's speed and distance change.</p><p>During a short interval <i>dt</i>, the position vector sweeps approximate area</p><span class=\"fl-display\">dA=\\frac12rv_\\perp\\,dt</span><p>Since <i>L=mrv<sub>⊥</sub></i>,</p><span class=\"fl-display\">\\frac{dA}{dt}=\\frac L{2m}</span><p>Constant angular momentum therefore means equal areas in equal times. This is Kepler's second law for planetary motion under the Sun's central gravitational force. It does not require a circular orbit.</p>",
    "heading": "Central forces and swept area",
    "major": true
   },
   {
    "body": "<p>At one point a satellite is <i>r<sub>1</sub>=7.00×10<sup>6</sup> m</i> from Earth's center with purely tangential speed <i>v<sub>1</sub>=8.00 km s<sup>−1</sup></i>. At a farther turning point <i>r<sub>2</sub>=1.40×10<sup>7</sup> m</i>, velocity is again tangential. With zero gravitational torque about Earth's center,</p><span class=\"fl-display\">mr_1v_1=mr_2v_2</span><p>so</p><span class=\"fl-display\">v_2=v_1\\frac{r_1}{r_2}=4.00\\ \\mathrm{km\\,s^{-1}}</span><p>The farther speed is lower, consistent with equal area swept per time. Energy conservation supplies additional orbital constraints, but angular momentum alone gives this turning-point relation.</p>",
    "heading": "Worked example 10 - Speed change in an elliptical orbit",
    "kind": "example"
   },
   {
    "body": "<p>For a particle, shift the origin by fixed vector <b><i>a</i></b>. In vector notation introduced later,</p><span class=\"fl-display\">\\mathbf L'=\\mathbf L-\\mathbf a\\times\\mathbf p</span><p>The planar analog says the numerical <i>L</i> generally changes. Angular momentum is therefore incomplete without \"about which point or axis?\" If total linear momentum is zero, the total angular momentum of a system is independent of translations of the origin. If not, it changes predictably.</p>",
    "heading": "Origin dependence",
    "major": true
   },
   {
    "body": "<p>A <i>1.00 kg</i> particle at <i>(0,2.00) m</i> moves right at <i>5.00 m s<sup>−1</sup></i>. About the coordinate origin,</p><span class=\"fl-display\">L=0-(2.00)(5.00)=-10.0\\ \\mathrm{kg\\,m^2\\,s^{-1}}</span><p>About a new origin at <i>(0,1.00) m</i>, its relative <i>y</i> is <i>1.00 m</i>, so <i>L'=-5.00 kg·m<sup>2</sup>·s<sup>−1</sup></i>. Neither is \"the\" angular momentum without the origin label.</p>",
    "heading": "Worked example 11 - Same particle, two origins",
    "kind": "example"
   },
   {
    "body": "<p>A comet is moving directly toward the Sun. Does it have angular momentum about the Sun? At the same distance <span class=\"fl-inline\">r</span> and speed <span class=\"fl-inline\">v</span>, what fraction of the largest possible angular momentum would it have if it instead moved <span class=\"fl-inline\">5^\\circ</span> away from the inward radial direction?</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p>The magnitude is <span class=\"fl-inline\">L=|\\mathbf r\\times m\\mathbf v|=mrv\\sin\\theta</span>, with the angle measured from the outward radius. For inward radial motion <span class=\"fl-inline\">\\theta=180^\\circ</span>, so <span class=\"fl-inline\">L=0</span> even with nonzero momentum and kinetic energy.</p><p>At <span class=\"fl-inline\">5^\\circ</span> from radial the tangential component gives</p><span class=\"fl-display\">\\frac{L}{L_{\\max}}=\\sin175^\\circ=\\sin5^\\circ\\approx0.087.</span><p>The maximum <span class=\"fl-inline\">mrv</span> occurs for purely transverse motion.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Conservation of angular momentum",
  "page": 18,
  "groups": [
   {
    "body": "<p>For a collection,</p><span class=\"fl-display\">L=\\sum_i L_i,\\quad \\frac{dL}{dt}=\\sum_i\\tau_i</span><p>Internal central force pairs give equal and opposite torques about any origin, so only external torque remains:</p><span class=\"fl-display\">\\tau_{\\mathrm{ext}}=\\frac{dL}{dt}</span><p>Integrating over time gives angular impulse:</p><span class=\"fl-display\">\\Delta L=\\int_{t_1}^{t_2}\\tau_{\\mathrm{ext}}\\,dt</span><p>If external torque is zero over an interval, total angular momentum about the selected inertial origin is constant. Internal torques may redistribute angular momentum among subsystems without changing the total.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-18T-19-13.webp\" alt=\"arms out arms in · Reducing moment of inertia raises spin rate when external torque is zero\"></button><figcaption>An isolated rotating system changes shape; radius shrinks, angular speed rises, and total angular momentum remains fixed.</figcaption></figure>",
    "heading": "Many particles and external torque",
    "major": true
   },
   {
    "body": "<p>For a rigid body rotating about its fixed symmetry axis,</p><span class=\"fl-display\">L=I\\omega</span><p>If the system changes configuration, <i>I</i> can change. With negligible external torque,</p><span class=\"fl-display\">I_1\\omega_1=I_2\\omega_2</span><p>This does not imply rotational kinetic energy conservation. Since</p><span class=\"fl-display\">K=\\frac12I\\omega^2=\\frac{L^2}{2I}</span><p>reducing <i>I</i> at fixed <i>L</i> increases <i>K</i>. Internal biochemical or elastic energy supplies the increase.</p>",
    "heading": "Rigid rotation and changing moment of inertia",
    "major": true
   },
   {
    "body": "<p>A skater's moment of inertia changes from <span class=\"fl-inline\">3.20</span> to <span class=\"fl-inline\">1.20\\,\\mathrm{kg\\,m^2}</span> while external torque is negligible. The initial angular speed is <span class=\"fl-inline\">2.00\\,\\mathrm{rad/s}</span>. What are the new speed and change of rotational energy?</p><p><b>Solution.</b> The external angular impulse is negligible, so the product <span class=\"fl-inline\">I\\omega</span> remains fixed. Equating its initial and final values gives</p><span class=\"fl-display\">\\omega_2=\\frac{I_1}{I_2}\\omega_1=\\frac{3.20}{1.20}(2.00)\\approx5.33\\ \\mathrm{rad\\,s^{-1}}</span><p>The smaller moment of inertia raises the rotational kinetic energy. Compute each value using the corresponding inertia and angular speed.</p><span class=\"fl-display\">K_1=\\tfrac12(3.20)(2.00)^2\\,\\mathrm J=6.40\\,\\mathrm J</span><span class=\"fl-display\">K_2=\\frac12(1.20)(16/3)^2\\approx17.1\\ \\mathrm J</span><p>The skater does about <span class=\"fl-inline\">10.7\\,\\mathrm J</span> of work pulling inward. As a check, at fixed angular momentum <span class=\"fl-inline\">K=L^2/(2I)</span>, so the energy and the angular speed both increase by the factor <span class=\"fl-inline\">3.20/1.20</span>.</p>",
    "heading": "Worked example 12 - A skater pulls in her arms",
    "kind": "example"
   },
   {
    "body": "<p>When an object sticks to a turntable, angular momentum may be conserved during the brief collision if bearing torque is negligible, but mechanical energy is generally lost to deformation, sound, and heat. Choose a system including both objects and take moments about the bearing axis so the bearing force has zero lever arm.</p>",
    "heading": "Rotational capture and inelastic processes",
    "major": true
   },
   {
    "body": "<p>A uniform disk of moment of inertia <span class=\"fl-inline\">I_d=0.400\\,\\mathrm{kg\\,m^2}</span> rotates at <span class=\"fl-inline\">6.00\\,\\mathrm{rad/s}</span>. A <span class=\"fl-inline\">0.200\\,\\mathrm{kg}</span> piece of putty moving tangentially at <span class=\"fl-inline\">5.00\\,\\mathrm{m/s}</span> strikes and sticks at <span class=\"fl-inline\">r=0.500\\,\\mathrm m</span>. It moves in the same direction as the rim at contact. Find the final angular speed and the loss of kinetic energy.</p><p><b>Solution.</b> Take the disk and the putty together. The bearing exerts negligible angular impulse about the axis during impact. The incoming putty adds positive angular momentum.</p><span class=\"fl-display\">L_i=I_d\\omega_i+mrv=(0.400)(6.00)+(0.200)(0.500)(5.00)=2.90\\ \\mathrm{kg\\,m^2\\,s^{-1}}</span><p>After capture, include the putty as a point mass at the specified radius.</p><span class=\"fl-display\">I_f=0.400+(0.200)(0.500)^2=0.450\\ \\mathrm{kg\\,m^2}</span><p>Use <span class=\"fl-inline\">I_f\\omega_f=L_i</span> to find the common rotation rate.</p><span class=\"fl-display\">\\omega_f=\\frac{2.90}{0.450}\\approx6.44\\ \\mathrm{rad\\,s^{-1}}</span><p>The initial kinetic energy includes rotation of the disk and translation of the putty.</p><span class=\"fl-display\">K_i=\\frac12(0.400)(6.00)^2+\\frac12(0.200)(5.00)^2=9.70\\ \\mathrm J</span><p>Use the unrounded angular momentum to find the final energy.</p><span class=\"fl-display\">K_f=\\frac{L_i^2}{2I_f}=\\frac{(2.90)^2}{2(0.450)}\\,\\mathrm J</span><span class=\"fl-display\">\\simeq9.34\\,\\mathrm J.</span><p>About <span class=\"fl-inline\">0.36\\,\\mathrm J</span> goes into deformation and heating. The disk speeds up even as the combined system loses kinetic energy.</p>",
    "heading": "Worked example 13 - Putty sticks to a disk",
    "kind": "example"
   },
   {
    "body": "<p>Conservation is the zero-torque special case of the more general impulse relation. A short large torque and a long small torque can produce the same change in <i>L</i>. If torque varies, use signed area under a torque-time graph rather than multiplying an arbitrary instantaneous value by time.</p>",
    "heading": "Angular impulse and average torque",
    "major": true
   },
   {
    "body": "<p>A wheel initially has <i>L=18.0 kg·m<sup>2</sup>·s<sup>−1</sup></i>. A brake produces constant torque <i>-3.00 N·m</i>. The stopping time follows from</p><span class=\"fl-display\">0-18.0=(-3.00)t</span><p>so <i>t=6.00 s</i>. If <i>I=2.00 kg·m<sup>2</sup></i>, then <i>ω<sub>0</sub>=9.00 rad·s<sup>−1</sup></i>, <i>α=-1.50 rad·s<sup>−2</sup></i>, and the wheel turns <i>27.0 rad</i> before stopping. Brake work is <i>(-3.00)(27.0)=-81.0 J</i>, equal to the change from <i>K<sub>i</sub>=81.0 J</i> to zero.</p>",
    "heading": "Worked example 14 - Braking a wheel",
    "kind": "example"
   },
   {
    "body": "<p>Angular-momentum conservation is not a phrase to invoke before analysis. Use this routine:</p><ul><li>Define the system and time interval.</li><li>Select an inertial origin or a center-of-mass axis for which external torque is simple.</li><li>Inventory external forces and their lever arms.</li><li>Decide whether their angular impulse is negligible, exactly zero, or calculable.</li><li>Write all initial and final angular-momentum contributions with signs.</li><li>Conserve <i>L</i> only if the external angular impulse vanishes.</li><li>Treat energy separately.</li></ul><p>A pivot force can be large yet exert zero torque about the pivot. Gravity may or may not exert zero torque, depending on the chosen axis. Friction can be external for a wheel alone but internal for wheel plus ground; however, including Earth may make the energy bookkeeping impractical. Choose the smallest system that makes the desired conservation law transparent.</p>",
    "heading": "Choosing the system and origin strategically",
    "major": true
   },
   {
    "body": "<p>A turntable-person system initially has <i>I<sub>0</sub>=5.00 kg·m<sup>2</sup></i> and <i>ω<sub>0</sub>=1.50 rad·s<sup>−1</sup></i>. A second person of mass <i>60.0 kg</i>, initially at rest relative to the ground, steps radially onto the edge at <i>r=1.00 m</i>. Treat the person as a point mass and neglect external bearing torque. Initial <i>L=7.50 kg·m<sup>2</sup>·s<sup>−1</sup></i>; final inertia is <i>65.0 kg·m<sup>2</sup></i>, so</p><span class=\"fl-display\">\\omega_f=\\frac{7.50}{65.0}\\approx0.115\\ \\mathrm{rad\\,s^{-1}}</span><p>Check the rotational energy using the conserved <span class=\"fl-inline\">L</span>. Initially <span class=\"fl-inline\">L^2/(2I_0)=5.63\\,\\mathrm J</span> to three significant figures. After the landing, <span class=\"fl-inline\">L^2/(2I_f)=0.433\\,\\mathrm J</span>. The tangential contact forces transfer angular momentum between person and turntable. The decrease in kinetic energy can go into body deformation and, if the foot slips, frictional heating. Once the person co-rotates, static friction can provide the inward force without dissipating energy at the contact.</p>",
    "heading": "Worked example 15 - Person steps onto a turntable",
    "kind": "example"
   },
   {
    "body": "<p>A student says, \"No external torque means angular speed is constant.\" Is that always true?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. It means total angular momentum is constant. Angular speed can change if the mass distribution and moment of inertia change.</p>"
   },
   {
    "body": "<p>During a perfectly inelastic rotational collision with negligible external torque, which quantities are guaranteed conserved?</p>",
    "heading": "Concept check 6",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Total angular momentum is conserved. Total energy is conserved in the broad thermodynamic sense, but rotational mechanical energy generally is not.</p>"
   },
   {
    "heading": "Self-check - Putty moving against the rim",
    "kind": "check",
    "body": "<p>Reverse the incoming putty in the worked example while keeping its speed, impact radius and the disk's spin unchanged. Does the disk reverse? Find the energy converted out of kinetic energy.</p>",
    "answer": "<p><b>Answer.</b> The putty now subtracts <span class=\"fl-inline\">0.500\\,\\mathrm{kg\\,m^2/s}</span> from the disk's <span class=\"fl-inline\">2.40\\,\\mathrm{kg\\,m^2/s}</span>. Their net angular momentum remains positive. The final inertia and the initial kinetic energy are unchanged.</p><span class=\"fl-display\">\\omega_f=\\frac{1.90}{0.450}\\,\\mathrm{rad/s}</span><span class=\"fl-display\">\\simeq4.22\\,\\mathrm{rad/s}</span><span class=\"fl-display\">K_f=\\frac{1.90^2}{2(0.450)}\\,\\mathrm J\\simeq4.01\\,\\mathrm J.</span><p>The disk keeps turning in the original direction. The energy converted is about <span class=\"fl-inline\">9.70-4.01=5.69\\,\\mathrm J</span>. The larger relative speed at impact accounts for the larger loss.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 22,
  "groups": [
   {
    "body": "<p>These studies revisit the four official ideas from different angles. They are not optional decorations. Their purpose is to make the formulas reconstructible when memory fails and to show how several apparently different problems share one small set of principles.</p>",
    "heading": "Deepening studies: derivations, transfer, and diagnosis"
   },
   {
    "body": "<p>The quantity <i>M</i><b><i>R</i></b><i>=Σ<sub>i</sub> m<sub>i</sub></i><b><i>r</i></b><i><sub>i</sub></i> is called the first moment of mass about the origin. It changes predictably when the origin moves. If a new origin is displaced by constant vector <b><i>a</i></b>, then every coordinate becomes <b><i>r</i></b><i><sub>i</sub>'=</i><b><i>r</i></b><i><sub>i</sub>-</i><b><i>a</i></b>, so</p><span class=\"fl-display\">M\\mathbf R'=\\sum_i m_i(\\mathbf r_i-\\mathbf a)=M\\mathbf R-M\\mathbf a</span><p>Therefore <b><i>R</i></b><i>'=</i><b><i>R</i></b><i>-</i><b><i>a</i></b>. The numerical coordinate changes, but its geometric location in the body does not. This covariance is a useful error test: if a proposed center-of-mass formula does not shift by exactly the origin displacement, it is not a valid weighted position.</p><p>Differentiating the first moment once gives total momentum. Differentiating twice gives the external-force theorem. The same chain can be read in integral form:</p><span class=\"fl-display\">\\mathbf P(t_2)-\\mathbf P(t_1)=\\int_{t_1}^{t_2}\\mathbf F_{\\mathrm{ext}}\\,dt</span><span class=\"fl-display\">\\mathbf V_{\\mathrm{CM}}(t_2)-\\mathbf V_{\\mathrm{CM}}(t_1)=\\frac1M\\int_{t_1}^{t_2}\\mathbf F_{\\mathrm{ext}}\\,dt</span><p>This version is often more useful than acceleration during a collision. A force may fluctuate too quickly to resolve, yet its impulse and the center-of-mass velocity change can be measured. Internal collision forces do not enter the total impulse, although they determine damage and rebound.</p>",
    "heading": "Center of mass as a first moment and as a dynamical point",
    "major": true
   },
   {
    "body": "<p>A <i>6.0 kg</i> shell reaches the top of a projectile path moving horizontally at <i>20 m s<sup>−1</sup></i> and explodes into <i>2.0 kg</i> and <i>4.0 kg</i> fragments. Immediately afterward the smaller fragment moves at <i>(5,30) m s<sup>−1</sup></i>. The explosion interval is so short that gravitational impulse is negligible.</p><p>Before the explosion, total momentum is <i>(120,0) kg m s<sup>−1</sup></i>. Conservation of total momentum gives</p><span class=\"fl-display\">(120,0)=2(5,30)+4\\mathbf v_2</span><p>so</p><span class=\"fl-display\">\\mathbf v_2=(27.5,-15.0)\\ \\mathrm{m\\,s^{-1}}</span><p>The fragments separate violently, but their center-of-mass velocity remains <i>(20,0) m s<sup>−1</sup></i> at that instant. Over later times gravity accelerates the combined center of mass downward exactly as it would have accelerated the intact shell. The explosion changes relative kinetic energy because stored internal energy is released; it does not create net momentum.</p><p>For a variable-mass device, the phrase \"internal forces cancel\" is not enough until the system boundary is specified. A rocket alone is an open subsystem: exhaust crosses its boundary carrying momentum. Rocket plus all expelled material is closed, but usually inconvenient. The safe habit is to draw the system boundary before selecting <i>M</i><b><i>a</i></b><i><sub>CM</sub>=</i><b><i>F</i></b><i><sub>ext</sub></i>.</p>",
    "heading": "Worked example 16 - Explosion at the top of a trajectory",
    "kind": "example"
   },
   {
    "body": "<p>Angular position, velocity, and acceleration have the same derivative hierarchy as position, velocity, and acceleration:</p><span class=\"fl-display\">\\omega=\\frac{d\\theta}{dt},\\quad \\alpha=\\frac{d\\omega}{dt}</span><p>Therefore the slope of a <i>θ</i>-versus-<i>t</i> graph is <i>ω</i>, the slope of an <i>ω</i>-versus-<i>t</i> graph is <i>α</i>, and signed area under an <i>ω</i>-versus-<i>t</i> graph is angular displacement. Signed area under an <i>α</i>-versus-<i>t</i> graph is change in angular velocity. These facts remain true when acceleration is not constant; the familiar polynomial kinematic formulas do not.</p><p>A negative angular velocity means clockwise motion under the adopted convention. A positive angular acceleration means that <i>ω</i> moves in the positive direction on the number line. Thus a body can rotate clockwise while slowing if <i>ω&lt;0</i> and <i>α&gt;0</i>. It can rotate counterclockwise while slowing if <i>ω&gt;0</i> and <i>α&lt;0</i>. \"Positive acceleration\" does not universally mean \"speeding up.\" Angle unwrapping matters in measurements. A sensor reporting only orientations from <i>0</i> to <i>2π</i> jumps from nearly <i>2π</i> back to zero once per revolution. Differentiating the wrapped record produces false velocity spikes. Add or subtract <i>2π</i> at each crossing to construct a continuous <i>θ(t)</i> before fitting slopes.</p>",
    "heading": "Reading angular-motion graphs without memorized equations",
    "major": true
   },
   {
    "body": "<p>A wheel has <i>ω=-3.0 rad s<sup>−1</sup></i> at <i>t=0</i>. From <i>0</i> to <i>2.0 s</i>, <i>α=+2.0 rad s<sup>−2</sup></i>; from <i>2.0</i> to <i>5.0 s</i>, <i>α=0</i>.</p><p>At <i>2.0 s</i>, <i>ω=+1.0 rad s<sup>−1</sup></i>. The wheel first slows clockwise, stops at <i>1.5 s</i>, then reverses. Its displacement in the first interval is the trapezoidal area</p><span class=\"fl-display\">\\Delta\\theta_1=\\frac{-3.0+1.0}2(2.0)=-2.0\\ \\mathrm{rad}</span><p>During the next <i>3.0 s</i>, displacement is <i>+3.0 rad</i>, so total displacement is <i>+1.0 rad</i>. Total distance turned is larger: the wheel travels <i>2.25 rad</i> clockwise before stopping, then <i>0.25+3.0=3.25 rad</i> counterclockwise, for <i>5.50 rad</i>. Displacement and angular distance should not be conflated.</p>",
    "heading": "Worked example 17 - A piecewise angular-velocity graph",
    "kind": "example"
   },
   {
    "body": "<p>For a set of forces, planar torque about origin <i>O</i> is</p><span class=\"fl-display\">\\tau_O=\\sum_i(x_i F_{iy}-y_i F_{ix})</span><p>Let a new origin <i>O'</i> have coordinates <b><i>a</i></b><i>=(a<sub>x</sub>,a<sub>y</sub>)</i> relative to <i>O</i>. Then <i>x<sub>i</sub>'=x<sub>i</sub>-a<sub>x</sub></i> and <i>y<sub>i</sub>'=y<sub>i</sub>-a<sub>y</sub></i>, giving</p><span class=\"fl-display\">\\tau_{O'}=\\tau_O-a_x\\sum_i F_{iy}+a_y\\sum_i F_{ix}</span><p>The last two terms depend only on net force. If <i>Σ</i><b><i>F</i></b><i>=0</i>, torque is the same about every translated origin. This explains why a pure couple has an origin-independent torque. If net force is nonzero, torque normally changes, and reporting torque without an origin is incomplete.</p><p>The line-of-action method makes the same geometry visible. Slide a force vector anywhere along its own line and its torque about a fixed origin remains unchanged because the perpendicular distance is unchanged. Moving it sideways to a parallel line changes its torque. In a rigid-body free-body diagram, a force may be relocated along its line of action for external-equilibrium calculations, but not to an arbitrary parallel line unless an added couple accounts for the change.</p>",
    "heading": "Why torque changes when the origin changes",
    "major": true
   },
   {
    "body": "<p>A horizontal <i>40 N</i> force acts to the right along a line <i>0.30 m</i> above a chosen point. Its torque is clockwise,</p><span class=\"fl-display\">\\tau=-F\\ell=-(40)(0.30)=-12\\ \\mathrm{N\\,m}</span><p>If an engineer wishes to draw the <i>40 N</i> force through the point instead, that relocated force has zero torque there. It must be supplemented by a <i>-12 N m</i> couple to remain mechanically equivalent. Omitting the couple preserves net force but changes rotational effect. This force-couple representation is widely used in statics and machine design.</p>",
    "heading": "Worked example 18 - Equivalent force-couple replacement",
    "kind": "example"
   },
   {
    "body": "<p>For particle <i>i</i> in a rigid body rotating about a fixed axis, the perpendicular speed is <i>v<sub>i</sub>=ω r<sub>i</sub></i>. Its angular momentum component about that axis is</p><span class=\"fl-display\">L_i=r_i(m_iv_i)=m_ir_i^2\\omega</span><p>Adding particles gives</p><span class=\"fl-display\">L=\\left(\\sum_i m_ir_i^2\\right)\\omega=I\\omega</span><p>The scalar moment of inertia <i>I</i> is a mass-weighted sum of squared perpendicular distances. This derivation explains both the units and the strong importance of radius. Doubling one particle's distance while keeping its mass fixed quadruples that particle's inertia contribution.</p><p>Similarly, total rotational kinetic energy is</p><span class=\"fl-display\">K=\\sum_i\\frac12m_iv_i^2=\\frac12\\left(\\sum_i m_ir_i^2\\right)\\omega^2=\\frac12I\\omega^2</span><p>If the body and axis are fixed so <i>I</i> is constant, differentiating <i>L=Iω</i> and applying <i>τ<sub>ext</sub>=dL/dt</i> gives <i>τ<sub>ext</sub>=Iα</i>. The familiar law is therefore a restricted consequence, not the fundamental definition of torque. When <i>I</i> changes,</p><span class=\"fl-display\">\\tau_{\\mathrm{ext}}=\\frac d{dt}(I\\omega)=I\\alpha+\\dot I\\omega</span><p>Writing only <i>Iα</i> would miss angular-momentum change associated with redistribution.</p><p>The work relation is consistent. For each small angle <i>dθ</i>, <i>dW=τ dθ</i>. Dividing by time gives <i>P=τω</i>. For constant <i>I</i>, net work integrates to</p><span class=\"fl-display\">W_{\\mathrm{net}}=\\int I\\omega\\,d\\omega=\\frac12I\\omega_f^2-\\frac12I\\omega_i^2</span><p>Thus torque-impulse and torque-work ledgers contain different integrals: <i>∫τ dt</i> changes angular momentum, while <i>∫τ dθ</i> changes rotational kinetic energy.</p>",
    "heading": "Building fixed-axis rigid-body laws from particles",
    "major": true
   },
   {
    "body": "<p>The expression <i>L=xp<sub>y</sub>-yp<sub>x</sub></i> ignores radial momentum automatically. To see this, split momentum into radial and perpendicular pieces:</p><span class=\"fl-display\">\\mathbf p=p_r\\hat{\\mathbf r}+p_\\perp\\hat{\\boldsymbol\\theta}</span><p>The radial piece has a line of action through the origin and zero moment. The perpendicular piece gives signed magnitude <i>L=rp<sub>⊥</sub></i>. A fast particle far away may have large angular momentum; an equally fast particle heading directly at the origin has zero angular momentum about that origin.</p><p>For straight-line force-free motion, angular momentum about any fixed origin is constant even though <i>r</i> and <i>p<sub>⊥</sub></i> separately change. Geometrically, the perpendicular distance <i>b</i> from the origin to the motion line is constant, so <i>L=bp</i>. At closest approach the entire momentum is perpendicular to the radius, making this representation easiest.</p>",
    "heading": "Angular momentum as \"going-around\" motion",
    "major": true
   },
   {
    "body": "<p>A <i>0.50 kg</i> particle moves at constant <i>12 m s<sup>−1</sup></i> along the line <i>y=2.0 m</i> in the <i>+x</i> direction. About the origin, its momentum line has lever arm <i>2.0 m</i>, and the rotation tendency is clockwise:</p><span class=\"fl-display\">L=-\\ell p=-(2.0)(0.50)(12)=-12\\ \\mathrm{kg\\,m^2\\,s^{-1}}</span><p>At <i>x=5.0 m</i>, the radius is <i>√(29) m</i>, but only a fraction of momentum is perpendicular. At closest approach <i>x=0</i>, radius and momentum are perpendicular and <i>rp=12</i> in magnitude. The same constant emerges at every point because zero force implies zero torque.</p><p>Central force is a broader case. The momentum magnitude need not remain constant, but force remains radial and torque remains zero. Hence equal swept areas arise from angular-momentum conservation, not from uniform speed or constant radius. Near periapsis, smaller <i>r</i> requires larger tangential speed; near apoapsis, larger <i>r</i> accompanies smaller tangential speed.</p>",
    "heading": "Worked example 19 - Closest approach of a free particle",
    "kind": "example"
   },
   {
    "body": "<p>Rotational problems often become confusing because several conservation laws are invoked without checking their separate conditions. Use three questions:</p><ul><li>Is external linear impulse negligible? If yes, total linear momentum is conserved.</li><li>Is external angular impulse about the selected origin negligible? If yes, angular momentum about that origin is conserved.</li><li>Are all relevant energy transfers included, and are dissipative conversions absent from the chosen mechanical-energy ledger? If yes, mechanical energy is conserved.</li></ul><p>The answers need not match. A projectile fragmenting in midair during a very short interval may conserve linear momentum and angular momentum while mechanical energy increases from stored explosive energy. Putty sticking to a turntable may conserve angular momentum while mechanical kinetic energy decreases. A ball swinging on an ideal string conserves mechanical energy over the swing even though its linear momentum continually changes because the string exerts external impulse.</p><p>During a collision at a fixed pivot, the pivot force can deliver substantial linear impulse but zero angular impulse about the pivot. This is why angular momentum about the pivot can be conserved even though system linear momentum is not. About another origin, the same pivot force has a lever arm and conservation may fail.</p>",
    "heading": "A conservation-law decision matrix",
    "major": true
   },
   {
    "body": "<p>A particle of mass <i>m</i>, speed <i>v</i>, and perpendicular impact parameter <i>b</i> sticks to a stationary body with inertia <i>I<sub>0</sub></i> about a low-friction pivot. During the short impact,</p><span class=\"fl-display\">L_i=mvb,\\quad I_f=I_0+mr^2</span><p>where <i>r</i> is the particle's final distance from the pivot. Thus</p><span class=\"fl-display\">\\omega_f=\\frac{mvb}{I_0+mr^2}</span><p>Only <i>b</i>, not the full distance to an arbitrary point on the incoming path, determines initial angular momentum. If the trajectory points directly through the pivot, <i>b=0</i> and this ideal model predicts no post-impact rotation despite large linear momentum. Mechanical energy before and after will generally differ because sticking is inelastic.</p>",
    "heading": "Worked example 20 - Ballistic rotational capture with an off-center pivot",
    "kind": "example"
   },
   {
    "body": "<p>For each particle, write <b><i>v</i></b><i><sub>i</sub>=</i><b><i>V</i></b><i><sub>CM</sub>+</i><b><i>v</i></b><i><sub>i</sub>'</i>, where primed velocity is relative to the center of mass. Then</p><span class=\"fl-display\">K=\\frac12MV_{\\mathrm{CM}}^2+\\frac12\\sum_i m_i|\\mathbf v'_i|^2</span><p>For planar rigid rotation about the center of mass, <i>|</i><b><i>v</i></b><i><sub>i</sub>'|=ωρ<sub>i</sub></i>, so</p><span class=\"fl-display\">K=\\frac12MV_{\\mathrm{CM}}^2+\\frac12I_{\\mathrm{CM}}\\omega^2</span><p>This decomposition clarifies a rolling wheel. The contact point can be instantaneously at rest while the center moves and the wheel rotates. The wheel's energy is not zero: it contains center-of-mass translation plus rotation about the center. Rolling constraints and detailed inertia calculations are developed later, but the separation already prevents a common mistake-using motion of one special point to infer the motion or energy of the whole body.</p><p>External force governs center-of-mass acceleration; external torque about the center of mass governs spin angular momentum. A single applied force generally affects both. A pure couple has zero net force and changes only rotation. A force directed through the center of mass has zero torque about the center of mass and changes only translation in the ideal rigid-body model. These are limiting designs; real contact forces and structural deformation may distribute the response.</p>",
    "heading": "Separating translation and rotation of a rigid body",
    "major": true
   },
   {
    "body": "<p>Suppose an encoder fit gives <i>α=(3.20±0.05) rad s<sup>−2</sup></i>. A tangent string has <i>T=(2.00±0.02) N</i> and pulley radius <i>r=(0.1000±0.0005) m</i>. A separate spin-down trial estimates friction torque <i>(0.020±0.005) N m</i> opposing motion. Applied torque is <i>0.200 N m</i>, and net torque is <i>0.180 N m</i>, so</p><span class=\"fl-display\">I=\\frac{\\tau_{\\mathrm{net}}}\\alpha\\approx0.0563\\ \\mathrm{kg\\,m^2}</span><p>The tension and radius uncertainties make the applied-torque uncertainty approximately</p><span class=\"fl-display\">u_{\\tau,\\mathrm{app}}\\approx\\tau_{\\mathrm{app}}\\sqrt{\\left(\\frac{0.02}{2.00}\\right)^2+\\left(\\frac{0.0005}{0.1000}\\right)^2}\\approx0.00224\\ \\mathrm{N\\,m}</span><p>Combining this with friction uncertainty gives about <i>0.0055 N m</i> on net torque. The fractional uncertainty in <i>I</i> is then approximately</p><span class=\"fl-display\">\\sqrt{\\left(\\frac{0.0055}{0.180}\\right)^2+\\left(\\frac{0.05}{3.20}\\right)^2}\\approx0.034</span><p>or <i>I=(0.0563±0.0019) kg m<sup>2</sup></i>. This calculation is meaningful only if the model is adequate. If residuals grow systematically with angular speed, air drag may not be represented by constant friction. Statistical precision cannot repair a biased model.</p>",
    "heading": "A quantitative uncertainty example",
    "major": true
   },
   {
    "body": "<p>Every rotational calculation should survive three independent checks. First is the sign check. Before substituting numbers, imagine the force's turning tendency or the particle's going-around sense. Write \"counterclockwise positive\" and predict whether the result should be positive, negative, or zero. A determinant calculation that disagrees with this prediction signals a swapped component or an inconsistent origin.</p><p>Second is the dimensional check. Common dimensions are</p><span class=\"fl-display\">[\\omega]=\\mathrm s^{-1},\\quad [\\alpha]=\\mathrm s^{-2},\\quad [\\tau]=\\mathrm{kg\\,m^2\\,s^{-2}}</span><span class=\"fl-display\">[L]=\\mathrm{kg\\,m^2\\,s^{-1}},\\quad [I]=\\mathrm{kg\\,m^2}</span><p>Thus torque times time has angular-momentum dimensions, torque times angle has energy dimensions, and torque times angular speed has power dimensions. The radian may be written for clarity but does not change dimensional algebra. If an answer for angular acceleration contains joules or an answer for angular impulse contains watts, the chosen equation cannot be right.</p><p>Third is the limiting-case check. In <i>τ=rFsinφ</i>, a radial force must give zero and a perpendicular force must give <i>rF</i>. In <i>X=(m<sub>1</sub>x<sub>1</sub>+m<sub>2</sub>x<sub>2</sub>)/(m<sub>1</sub>+m<sub>2</sub>)</i>, taking <i>m<sub>2</sub>&gt;&gt; m<sub>1</sub></i> must place <i>X</i> near <i>x<sub>2</sub></i>. In <i>I<sub>1</sub>ω<sub>1</sub>=I<sub>2</sub>ω<sub>2</sub></i>, taking <i>I<sub>2</sub></i> extremely large must make <i>ω<sub>2</sub></i> small. Limits reveal missing factors even when units happen to work.</p><p>The same discipline catches false universal statements. \"Zero torque means no rotation\" fails because the limiting state can have constant nonzero angular momentum. \"Zero net force means no motion\" fails because constant nonzero center-of-mass velocity is allowed. Conservation laws control change, not necessarily value.</p>",
    "heading": "Signs, dimensions, and limiting cases as a three-layer check",
    "major": true
   },
   {
    "body": "<p>When the particle torque equations are summed, internal torques cancel under the ordinary Newtonian model in which the force between a pair is equal, opposite, and directed along the line joining the pair. For particles <i>i</i> and <i>j</i>, the pair torque is</p><span class=\"fl-display\">\\boldsymbol\\tau_{ij}+\\boldsymbol\\tau_{ji}=\\mathbf r_i\\times\\mathbf F_{ij}+\\mathbf r_j\\times\\mathbf F_{ji}=(\\mathbf r_i-\\mathbf r_j)\\times\\mathbf F_{ij}=0</span><p>The final equality uses the central direction of <b><i>F</i></b><i><sub>ij</sub></i>. Equal and opposite forces alone guarantee zero net internal force, but if they are not collinear they form a couple and do not by themselves guarantee zero particle-mechanical torque. In more complete electromagnetic descriptions, fields can carry momentum and angular momentum; including the field restores the conservation ledger. This modern qualification does not weaken the chapter's classical conclusions-it clarifies what the system must contain.</p><p>For a macroscopic rigid object, contact forces between neighboring material elements transmit stress. If a motor twists one end of a shaft, internal stresses redistribute angular momentum along it. Treating the shaft as perfectly rigid assumes that redistribution is effectively instantaneous on the timescale of interest. Real disturbances propagate at finite elastic-wave speed. At very short times or high frequencies, different cross sections can have different angular states and the single-<i>θ</i> model fails.</p><p>This distinction also explains why internal forces can change the rotation of parts while conserving total angular momentum. Two people on a free turntable can push one another and acquire opposite angular momenta. Each person's angular momentum changes because the other exerts an external torque on that person considered alone. For the combined two-person-turntable system those torques are internal and cancel in the total.</p>",
    "heading": "Internal torque cancellation and the model behind it",
    "major": true
   },
   {
    "body": "<p>One problem may require different useful origins for different questions. During a short collision at a pivot, the pivot is usually best because the unknown pivot impulse has zero lever arm. During subsequent free flight, a fixed inertial origin may be simplest. For decomposing a body's motion, the center of mass is natural because cross terms in momentum and kinetic energy vanish. The origin is a strategic choice, not a physical object to which angular momentum permanently belongs.</p><p>Changing origins mid-solution is legitimate only if quantities are recomputed or transformed. If <i>O'</i> is displaced from <i>O</i> by <b><i>a</i></b>, then for total system momentum <b><i>P</i></b>,</p><span class=\"fl-display\">\\mathbf L_{O'}=\\mathbf L_O-\\mathbf a\\times\\mathbf P</span><p>One may not conserve <i>L</i> about <i>O</i> before an event and equate it directly to <i>L</i> about <i>O'</i> afterward unless the transformation term vanishes. This hidden origin switch is a common source of apparently plausible wrong answers.</p><p>The time interval matters just as much. In a pellet-and-pendulum event, angular momentum may be conserved through the millisecond collision while mechanical energy is not. During the seconds-long rise, mechanical energy may be conserved while angular momentum about the pivot changes because gravity exerts torque. Writing one equation across both intervals combines incompatible assumptions. Mark \"before impact,\" \"just after,\" and \"maximum rise\" as three distinct states.</p>",
    "heading": "Selecting the best origin over different time intervals",
    "major": true
   },
   {
    "body": "<p>A clay lump strikes and sticks to the rim of a freely turning disk; a weak bearing friction then slows the combined system. During impact, use</p><span class=\"fl-display\">L_-=L_+</span><p>if the bearing angular impulse is negligible. Do not set <i>K<sub>-</sub>=K<sub>+</sub></i>. During the later slowdown, use</p><span class=\"fl-display\">L(t)-L_+=\\int_0^t\\tau_f\\,dt</span><p>and</p><span class=\"fl-display\">K(t)-K_+=\\int_{\\theta_+}^{\\theta(t)}\\tau_f\\,d\\theta</span><p>The first later equation predicts speed change from angular impulse; the second predicts energy converted by friction. If friction torque is constant, these descriptions are consistent with constant angular acceleration, but they answer different experimental questions. Separating states, intervals, systems, and origins is the transferable problem-solving skill beneath the formulas.</p>",
    "heading": "Worked example 21 - Two ledgers across two intervals",
    "kind": "example"
   },
   {
    "body": "<p>A body has zero net external force but nonzero net external torque. What can change?</p>",
    "heading": "Concept check 7",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Center-of-mass velocity remains constant, while angular momentum about the center of mass changes. A force couple is the standard example.</p>"
   },
   {
    "body": "<p>A particle moves in a straight line at constant speed past an origin. Its distance from the origin changes. Must its angular momentum change?</p>",
    "heading": "Concept check 8",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Its momentum line and perpendicular distance from the origin remain fixed, so <i>L=ℓ p</i> is constant even while <i>r</i> changes.</p>"
   },
   {
    "body": "<p>Close the chapter and reconstruct four chains from memory: mass-weighted position to center-of-mass motion; angle to point velocity and acceleration; virtual work to torque; and particle angular momentum to the external-torque theorem. For each chain, annotate the fixed system, origin, and assumptions. Next, solve one problem three ways where possible: torque by components, tangential force, and lever arm; angular-momentum change by endpoint values and torque-time area; energy change by work and kinetic-energy endpoints. Finally, invent a limiting case that makes the answer zero. Retrieval and cross-checking expose fragile understanding far more effectively than rereading equations.</p>",
    "heading": "Retrieval practice protocol"
   },
   {
    "heading": "Experimental reasoning and model limits",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>A practical rotational experiment may use an optical encoder, video tracking, or a marked disk and photogate. Record angular position versus calibrated time, unwrap angles across <i>2π</i>, fit a smooth model, and differentiate the fit to estimate <i>ω</i> and <i>α</i>. Differentiating raw noisy angles twice can amplify pixel and timing noise. Report the axis definition, sign convention, sampling rate, and uncertainty.</p><p>Tangential speed can be checked independently from a point's arc displacement or a rim photogate. If <i>v/r</i> differs systematically across radii, the body may slip, deform, or the axis may wander. If <i>α</i> depends strongly on marker position, the assumption of rigid common angular acceleration has failed.</p>",
    "heading": "Measuring angular kinematics",
    "major": true
   },
   {
    "body": "<p>Calibrate torque from force and perpendicular lever arm, not merely from force magnitude. A load cell attached by a string to a known pulley radius gives <i>τ=rT</i> only when the string is tangent. Bearing friction can be estimated from spin-down data. Plotting measured net torque against <i>α</i> tests the fixed-<i>I</i> relation; slope gives <i>I</i>, while a nonzero intercept can reveal friction.</p><p>Angular momentum can be reconstructed from <i>Iω</i> only when the body and axis make that scalar relation valid. For a point projectile, use <i>mrv<sub>⊥</sub></i>. During a capture, compare before and after <i>L</i> about the bearing axis and separately compare kinetic energy. The residual in <i>L</i> estimates unmodeled external angular impulse; energy loss estimates dissipative conversion.</p>",
    "heading": "Measuring torque and angular momentum",
    "major": true
   },
   {
    "body": "<p>Rapidly spinning structures can stretch. A rotating fluid changes shape, and different layers may rotate at different angular speeds. A tire may roll while deforming at the contact patch. A precessing wheel does not have a fixed direction of axis and requires the vector treatment of Chapter 20. The scalar equations here remain useful for one component about a fixed axis, but they do not capture general spatial rotation.</p><p>Internal force cancellation also deserves precision. Newtonian contact and gravitational forces between particles are central in the ideal model, so internal torques cancel pairwise. Electromagnetic systems can store momentum and angular momentum in fields; a particles-only bookkeeping may then appear to violate conservation. The conservation law survives when every relevant material and field contribution is included.</p>",
    "heading": "Rigid-body and fixed-axis limits",
    "major": true
   },
   {
    "body": "<p>For geometrically similar bodies of density <i>ρ</i> and size <i>R</i>, mass scales as <i>R<sup>3</sup></i>, while moment of inertia scales as <i>MR<sup>2</sup>~ R<sup>5</sup></i>. A torque from a force scaling with area may scale differently from rotational inertia, so large and small machines do not respond as simple visual copies.</p><p>At fixed rim speed, <i>ω=v/R</i>, so a smaller rotor turns faster. At fixed angular speed, inward acceleration grows with radius. At fixed angular momentum, rotational energy <i>L<sup>2</sup>/(2I)</i> becomes large when <i>I</i> is small. Scaling analysis catches impossible proposals before detailed calculation.</p>",
    "heading": "Scaling insights",
    "major": true
   },
   {
    "body": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\">Translation</th><th scope=\"col\">Fixed-axis rotation</th></tr><tr><th scope=\"row\">Position <span class=\"fl-inline\">x</span></th><td>Angle <span class=\"fl-inline\">\\theta</span></td></tr><tr><th scope=\"row\">Velocity <span class=\"fl-inline\">v</span></th><td>Angular velocity <span class=\"fl-inline\">\\omega</span></td></tr><tr><th scope=\"row\">Acceleration <span class=\"fl-inline\">a</span></th><td>Angular acceleration <span class=\"fl-inline\">\\alpha</span></td></tr><tr><th scope=\"row\">Mass <span class=\"fl-inline\">m</span></th><td>Moment of inertia <span class=\"fl-inline\">I</span></td></tr><tr><th scope=\"row\">Force <span class=\"fl-inline\">F</span></th><td>Torque <span class=\"fl-inline\">\\tau</span></td></tr><tr><th scope=\"row\">Momentum <span class=\"fl-inline\">p=mv</span></th><td>Axial angular momentum <span class=\"fl-inline\">L=I\\omega</span></td></tr><tr><th scope=\"row\">Impulse <span class=\"fl-inline\">\\int F\\,dt</span></th><td>Angular impulse <span class=\"fl-inline\">\\int \\tau\\,dt</span></td></tr><tr><th scope=\"row\">Work <span class=\"fl-inline\">\\int F\\,dx</span></th><td>Work <span class=\"fl-inline\">\\int \\tau\\,d\\theta</span></td></tr><tr><th scope=\"row\">Kinetic energy <span class=\"fl-inline\">mv^2/2</span></th><td>Rotational energy <span class=\"fl-inline\">I\\omega^2/2</span></td></tr></table></div><p>The analogy is powerful but conditional. Mass is intrinsic to an object in this theory; <i>I</i> depends on axis. Linear momentum of a closed system is origin-independent; angular momentum generally is not. Three-dimensional rotations do not commute and require vector and tensor structure. Use the analogy as a map, not a proof.</p>",
    "heading": "The linear-rotational analogy-and where it stops",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 33,
  "groups": [
   {
    "body": "<p><b>1. The center of mass must be inside material.</b> A ring and a boomerang can have center of mass in empty space.</p><p><b>2. Internal forces do nothing.</b> They can change shape, rotation, and energy distribution; they cannot change total momentum of a closed fixed-particle system.</p><p><b>3. If the center of mass is at rest, every part is at rest.</b> Parts can rotate or vibrate around a stationary center of mass.</p><p><b>4. Every point on a rigid disk has the same speed.</b> Every point has the same angular speed; linear speed is <i>r|ω|</i>.</p><p><b>5. Centripetal acceleration means angular speed is increasing.</b> Inward acceleration exists even for constant <i>ω</i>; tangential acceleration indicates changing <i>ω</i>.</p><p><b>6. Torque is force times radius.</b> It is force times perpendicular lever arm, or <i>rFsinφ</i>.</p><p><b>7. A large force always makes a large torque.</b> A force through the axis has zero torque about that axis.</p><p><b>8. Zero net force guarantees equilibrium.</b> Rotational equilibrium also requires zero net torque.</p><p><b>9. Torque and energy are the same because both use newton-meters.</b> Their mathematical roles differ; radians and path dependence distinguish work from torque.</p><p><b>10. Angular momentum means circular motion.</b> Any particle with momentum whose line misses the origin has angular momentum about that origin.</p><p><b>11. Angular momentum belongs to an object without an origin.</b> Its value generally depends on the selected point or axis.</p><p><b>12. A central force does no work.</b> It has zero torque about the force center, but it may do work when radial distance changes.</p><p><b>13. Zero torque implies zero angular momentum.</b> It implies constant angular momentum, which may be nonzero.</p><p><b>14. Conserved angular momentum means conserved rotational energy.</b> Shape changes and inelastic capture can change mechanical energy while preserving <i>L</i>.</p><p><b>15. Pulling inward creates angular momentum.</b> It redistributes mass and raises <i>ω</i>; no new total <i>L</i> is created when external torque is negligible.</p><p><b>16. A pivot force can be ignored completely.</b> It may matter for force balance even when its torque about the pivot is zero.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "body": "<ul><li>The center of mass is the mass-weighted position <b><i>R</i></b><i>=Σ m<sub>i</sub></i><b><i>r</i></b><i><sub>i</sub>/M</i>.</li><li>For a fixed set of constant masses, external force governs center-of-mass acceleration: <i>M</i><b><i>a</i></b><i><sub>CM</sub>=</i><b><i>F</i></b><i><sub>ext</sub></i>.</li><li>Total motion separates into center-of-mass translation and internal motion relative to it.</li><li>A rigid body preserves all internal distances; fixed-axis orientation is specified by one angle.</li><li>Angular velocity and acceleration are derivatives of angle.</li><li>A point at radius <i>r</i> has tangential speed <i>r|ω|</i>, tangential acceleration <i>rα</i>, and inward acceleration <i>rω<sup>2</sup></i>.</li><li>Planar torque is <i>τ=xF<sub>y</sub>-yF<sub>x</sub>=rF<sub>⊥</sub>=Fℓ</i>, about a specified axis.</li><li>Static equilibrium requires both zero net force and zero net torque.</li><li>Particle angular momentum is <i>L=xp<sub>y</sub>-yp<sub>x</sub>=rp<sub>⊥</sub></i>.</li><li>Torque is the time derivative of angular momentum about the same origin.</li><li>A central force has zero torque about its center, giving constant angular momentum and equal swept areas in equal times.</li><li>Total angular momentum is the sum over particles; internal central torques cancel.</li><li>Zero external torque gives angular-momentum conservation, not necessarily constant angular speed or mechanical energy.</li><li>Angular impulse is signed area under a torque-time graph.</li><li>System boundary, origin, and model assumptions are part of every conservation statement.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf R=\\frac{\\sum_i m_i\\mathbf r_i}M,\\quad \\mathbf R=\\frac1M\\int\\mathbf r\\,dm</span><span class=\"fl-display\">\\mathbf P=M\\mathbf V_{\\mathrm{CM}},\\quad M\\mathbf a_{\\mathrm{CM}}=\\mathbf F_{\\mathrm{ext}}</span>",
    "heading": "Center of mass",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\omega=\\frac{d\\theta}{dt},\\quad \\alpha=\\frac{d\\omega}{dt}</span><span class=\"fl-display\">s=r\\theta,\\quad v_t=r\\omega,\\quad a_t=r\\alpha,\\quad a_r=r\\omega^2</span><p>For constant <i>α</i>,</p><span class=\"fl-display\">\\omega=\\omega_0+\\alpha t,\\quad \\theta-\\theta_0=\\omega_0t+\\frac12\\alpha t^2,\\quad \\omega^2=\\omega_0^2+2\\alpha(\\theta-\\theta_0)</span>",
    "heading": "Angular kinematics",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\tau=xF_y-yF_x=rF\\sin\\phi=F\\ell</span><span class=\"fl-display\">W=\\int\\tau\\,d\\theta,\\quad P=\\tau\\omega</span>",
    "heading": "Torque and work",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">L=xp_y-yp_x=rp_\\perp</span><span class=\"fl-display\">\\tau_{\\mathrm{ext}}=\\frac{dL}{dt},\\quad \\Delta L=\\int\\tau_{\\mathrm{ext}}\\,dt</span><p>For fixed-axis rigid rotation,</p><span class=\"fl-display\">I=\\sum_i m_ir_i^2,\\quad L=I\\omega,\\quad \\tau=I\\alpha,\\quad K=\\frac12I\\omega^2</span>",
    "heading": "Angular momentum",
    "major": true
   },
   {
    "body": "<p><b>Angular acceleration</b> - time rate of change of angular velocity.</p><p><b>Angular displacement</b> - signed change in rotational orientation.</p><p><b>Angular impulse</b> - time integral of external torque; equals change in angular momentum.</p><p><b>Angular momentum</b> - moment of linear momentum about a chosen origin or axis.</p><p><b>Angular velocity</b> - signed rate of angular change in plane rotation.</p><p><b>Center of mass</b> - mass-weighted average position of a system.</p><p><b>Central force</b> - force directed along the line joining a particle to a fixed force center.</p><p><b>External force</b> - interaction crossing the chosen system boundary.</p><p><b>Fixed axis</b> - line whose position and direction remain constant in the reference frame.</p><p><b>Force couple</b> - equal opposite forces on separated lines of action, producing torque without net force.</p><p><b>Internal force</b> - force exchanged between parts included in the chosen system.</p><p><b>Lever arm</b> - perpendicular distance from an axis to a force or momentum line of action.</p><p><b>Moment of inertia</b> - mass-weighted squared distance from a rotation axis.</p><p><b>Planar rotation</b> - motion confined to rotations about an axis perpendicular to one plane.</p><p><b>Rigid body</b> - ideal object whose internal point separations remain fixed.</p><p><b>Torque</b> - moment of force; rate of change of angular momentum about a specified origin.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
