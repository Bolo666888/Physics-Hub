Feynman.add('1-09', 'lessons', [
 {
  "id": "1",
  "title": "Momentum and force",
  "page": 4,
  "groups": [
   {
    "body": "<p>Galileo's principle of inertia separates undisturbed motion from forced motion. In an inertial frame, a particle on which the net external force vanishes maintains constant velocity. \"Constant velocity\" includes both constant speed and constant direction; rest is the special case <b><i>v</i></b><i>=</i><b><i>0</i></b>.</p><p>Real sliding blocks stop because they are not isolated. Friction, air resistance, and deformation transfer momentum and energy between the chosen object and its surroundings. The observation \"it stops\" therefore does not refute inertia. It warns us to identify the system and every significant external interaction.</p><p>Newton's second law supplies the quantitative bridge:</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=\\frac{d\\mathbf p}{dt}</span><p>with momentum</p><span class=\"fl-display\">\\mathbf p=m\\mathbf v</span><p>for a nonrelativistic particle of mass <i>m</i>. Momentum is a vector. Its SI unit is</p><span class=\"fl-display\">[\\mathbf p]=\\mathrm{kg\\,m\\,s^{-1}}</span><p>Force is the rate at which momentum changes, so</p><span class=\"fl-display\">[\\mathbf F]=\\mathrm{kg\\,m\\,s^{-2}}=\\mathrm N</span><p>The word <i>net</i> matters: <b><i>F</i></b><i><sub>net</sub></i> is the vector sum of all external forces on the chosen system, not one selected force.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-09T-05-17.webp\" alt=\"momentum · p = mv · force · rate of change of p · time derivative · Newton&#x27;s second law connects interaction to changing momentum\"></button><figcaption>Momentum connects motion to force: net force is the time rate of change of momentum.</figcaption></figure>",
    "heading": "From inertia to dynamics"
   },
   {
    "body": "<p>Differentiate <b><i>p</i></b><i>=m</i><b><i>v</i></b> with the product rule:</p><span class=\"fl-display\">\\frac{d\\mathbf p}{dt}=m\\frac{d\\mathbf v}{dt}+\\mathbf v\\frac{dm}{dt}</span><p>For a particle whose mass is constant in the chosen model, <i>dm/dt=0</i>, and</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=m\\mathbf a,\\quad \\mathbf a=\\frac{d\\mathbf v}{dt}</span><p>This is the form used throughout most of the chapter. The more general momentum statement should remain conceptually primary. In variable-mass systems such as rockets, material crosses a system boundary and carries momentum; merely inserting a time-dependent <i>m</i> into <i>d(m</i><b><i>v</i></b><i>)/dt</i> without accounting for momentum flux can give a wrong open-system equation. At relativistic speeds, momentum is also not <i>m</i><b><i>v</i></b>; the Newtonian chapter assumes speeds much less than the speed of light.</p>",
    "heading": "Constant mass and the familiar form"
   },
   {
    "body": "<p>Mass measures inertia in this model: for a given net force, a larger mass has a smaller acceleration. Weight is a gravitational force. Near a planet's surface,</p><span class=\"fl-display\">\\mathbf W=m\\mathbf g</span><p>A <i>5.00 kg</i> instrument has the same mass on Earth, Mars, or in deep space. Its weight changes because the local gravitational field <b><i>g</i></b> changes. This distinction is not verbal fussiness; kilograms and newtons have different dimensions.</p>",
    "heading": "Mass is not weight"
   },
   {
    "body": "<p>A <i>2.50 kg</i> cart initially moves east at <i>1.20 m s<sup>−1</sup></i>. A constant net force of <i>3.00 N</i> acts east for <i>0.800 s</i>. Find the final momentum and velocity.</p><p><b>Assumptions.</b> Treat the cart as a constant-mass particle, use an inertial laboratory frame, and take east as positive.</p><p><b>Step 1: initial momentum.</b></p><span class=\"fl-display\">p_i=mv_i=(2.50)(1.20)=3.00\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p><b>Step 2: integrate the force over the interval.</b></p><p>For constant force,</p><span class=\"fl-display\">\\Delta p=F_{\\mathrm{net}}\\Delta t=(3.00)(0.800)=2.40\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p><b>Step 3: final momentum and velocity.</b></p><span class=\"fl-display\">p_f=p_i+\\Delta p=5.40\\ \\mathrm{kg\\,m\\,s^{-1}}</span><span class=\"fl-display\">v_f=\\frac{p_f}m=\\frac{5.40}{2.50}=2.16\\ \\mathrm{m\\,s^{-1}}\\quad\\text{east}</span><p><b>Interpretation.</b> The force and velocity point the same way, so the momentum magnitude and speed increase.</p><p><b>Reasonableness check.</b> The acceleration is <i>F/m=1.20 m s<sup>−2</sup></i>, giving <i>Δ v=aΔ t=0.960 m s<sup>−1</sup></i>. Adding this to <i>1.20 m s<sup>−1</sup></i> reproduces <i>2.16 m s<sup>−1</sup></i>.</p>",
    "heading": "Worked Example 1 - Constant net force and momentum change",
    "kind": "example"
   },
   {
    "body": "<p>Two frictionless carts, <i>m<sub>A</sub>=1.00 kg</i> and <i>m<sub>B</sub>=4.00 kg</i>, each experience a <i>2.00 N</i> net force for <i>3.00 s</i>, starting from rest.</p><span class=\"fl-display\">a_A=\\frac{2.00}{1.00}=2.00\\ \\mathrm{m\\,s^{-2}},\\quad a_B=\\frac{2.00}{4.00}=0.500\\ \\mathrm{m\\,s^{-2}}</span><p>Thus</p><span class=\"fl-display\">v_A=6.00\\ \\mathrm{m\\,s^{-1}},\\quad v_B=1.50\\ \\mathrm{m\\,s^{-1}}</span><p>Both receive the same momentum change:</p><span class=\"fl-display\">\\Delta p=F\\Delta t=6.00\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p><b>Interpretation.</b> Equal force histories produce equal changes in momentum, but the lighter cart gains more velocity because <i>v=p/m</i>.</p><p><b>Dimensional check.</b></p><span class=\"fl-display\">\\frac{\\mathrm N}{\\mathrm{kg}}=\\frac{\\mathrm{kg\\,m\\,s^{-2}}}{\\mathrm{kg}}=\\mathrm{m\\,s^{-2}}</span><p>as acceleration must.</p>",
    "heading": "Worked Example 2 - Same push, different inertia",
    "kind": "example"
   },
   {
    "body": "<p>Acceleration is not synonymous with \"speeding up.\" Because velocity is a vector, it changes if its magnitude changes, its direction changes, or both. For uniform circular motion of radius <i>R</i> and speed <i>v</i>, the inward acceleration has magnitude</p><span class=\"fl-display\">a_\\perp=\\frac{v^2}R</span><p>The required inward net force is</p><span class=\"fl-display\">F_\\perp=m\\frac{v^2}R</span><p>The force is perpendicular to the instantaneous velocity. It turns the velocity without changing its magnitude in the ideal uniform case.</p>",
    "heading": "Direction changes are genuine acceleration"
   },
   {
    "body": "<p>A <i>1200 kg</i> car moves at <i>15.0 m s<sup>−1</sup></i> around a level circular curve of radius <i>60.0 m</i>. Find the inward acceleration and net horizontal force.</p><p><b>Assumptions.</b> Constant speed, circular path, and no vertical acceleration. Static friction provides the net horizontal force.</p><span class=\"fl-display\">a_r=\\frac{v^2}R=\\frac{(15.0)^2}{60.0}=3.75\\ \\mathrm{m\\,s^{-2}}</span><span class=\"fl-display\">F_r=ma_r=(1200)(3.75)=4.50\\times10^3\\ \\mathrm N</span><p>Both vectors point toward the circle's center.</p><p><b>Interpretation.</b> The speedometer can remain fixed while the velocity changes continuously.</p><p><b>Reasonableness check.</b> <i>3.75 m s<sup>−2</sup></i> is about <i>0.38g</i>, a substantial but plausible lateral acceleration. The units <i>m v<sup>2</sup>/R</i> reduce to <i>kg m s<sup>−2</sup></i>.</p>",
    "heading": "Worked Example 3 - Force needed to bend a path",
    "kind": "example"
   },
   {
    "body": "<p>A satellite moves at constant speed in a circular orbit. Is its momentum constant?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Its momentum magnitude <i>mv</i> is constant, but its momentum vector is not: the direction changes continuously. Therefore <i>d</i><b><i>p</i></b><i>/dt≠</i><b><i>0</i></b>, consistent with an inward gravitational force.</p>"
   },
   {
    "heading": "Self-check · Apply the same impulse at a different time",
    "kind": "check",
    "body": "<p>A <span class=\"fl-inline\">2.0\\,\\mathrm{kg}</span> cart starts at rest. In run A a <span class=\"fl-inline\">4.0\\,\\mathrm N</span> force acts east for the first second, then vanishes for the next second. In run B the same force acts only from <span class=\"fl-inline\">t=1.0</span> to <span class=\"fl-inline\">2.0\\,\\mathrm s</span>. Ignore friction. Compare the final momenta and displacements at <span class=\"fl-inline\">t=2.0\\,\\mathrm s</span>.</p>",
    "answer": "<p>Each force pulse supplies <span class=\"fl-inline\">4.0\\,\\mathrm{N\\,s}</span>, so both final momenta are <span class=\"fl-inline\">4.0\\,\\mathrm{kg\\,m/s}</span> east. During the pulse the acceleration is <span class=\"fl-inline\">2.0\\,\\mathrm{m/s^2}</span> and the cart covers <span class=\"fl-inline\">1.0\\,\\mathrm m</span>. The difference comes from the unforced second.</p><span class=\"fl-display\">x_A=1.0\\,\\mathrm m+(2.0\\,\\mathrm{m/s})(1.0\\,\\mathrm s)=3.0\\,\\mathrm m</span><span class=\"fl-display\">x_B=0+1.0\\,\\mathrm m=1.0\\,\\mathrm m</span><p>The force integral fixes final momentum. Finding displacement also requires knowing when the velocity changed.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Speed and velocity",
  "page": 8,
  "groups": [
   {
    "body": "<p>In Cartesian coordinates the position of a particle is</p><span class=\"fl-display\">\\mathbf r(t)=x(t)\\hat{\\mathbf i}+y(t)\\hat{\\mathbf j}+z(t)\\hat{\\mathbf k}</span><p>During a finite interval <i>Δ t</i>, its displacement is</p><span class=\"fl-display\">\\Delta \\mathbf r=\\Delta x\\hat{\\mathbf i}+\\Delta y\\hat{\\mathbf j}+\\Delta z\\hat{\\mathbf k}</span><p>Average velocity is <i>Δ</i><b><i>r</i></b><i>/Δ t</i>. Instantaneous velocity is the limit:</p><span class=\"fl-display\">\\mathbf v=\\frac{d\\mathbf r}{dt}=\\frac{dx}{dt}\\hat{\\mathbf i}+\\frac{dy}{dt}\\hat{\\mathbf j}+\\frac{dz}{dt}\\hat{\\mathbf k}</span><p>Thus</p><span class=\"fl-display\">v_x=\\frac{dx}{dt},\\quad v_y=\\frac{dy}{dt},\\quad v_z=\\frac{dz}{dt}</span><p>For a sufficiently small interval,</p><span class=\"fl-display\">\\Delta x\\approx v_x\\Delta t,\\quad \\Delta y\\approx v_y\\Delta t,\\quad \\Delta z\\approx v_z\\Delta t</span><p>The approximation becomes exact only in the limit <i>Δ t→0</i>, or over a finite interval when the relevant velocity component is constant.</p>",
    "heading": "Position, displacement, and the velocity vector"
   },
   {
    "body": "<p>Speed is a nonnegative scalar:</p><span class=\"fl-display\">v=|\\mathbf v|=\\sqrt{v_x^2+v_y^2+v_z^2}</span><p>If <i>s</i> denotes distance measured along the path, then</p><span class=\"fl-display\">\\frac{ds}{dt}=v</span><p>This is different from <i>d|</i><b><i>r</i></b><i>|/dt</i>. The latter is the rate at which distance from the chosen origin changes; it can vanish while an object moves rapidly around the origin.</p>",
    "heading": "Speed is the magnitude of velocity"
   },
   {
    "body": "<p>A radar at the origin measures range <span class=\"fl-inline\">r=|\\mathbf r|</span>. To see which component of the velocity it detects, differentiate the identity <span class=\"fl-inline\">r^2=\\mathbf r\\cdot\\mathbf r</span>. The product rule gives two identical terms.</p><span class=\"fl-display\">2r\\frac{dr}{dt}=2\\mathbf r\\cdot\\mathbf v.</span><span class=\"fl-display\">\\frac{dr}{dt}=\\hat{\\mathbf r}\\cdot\\mathbf v\\quad(r&gt;0).</span><p>A target moving at <span class=\"fl-inline\">20\\,\\mathrm{m/s}</span> at <span class=\"fl-inline\">60^\\circ</span> to the outward radial direction increases its range at just <span class=\"fl-inline\">10\\,\\mathrm{m/s}</span>. Turn the velocity until it is perpendicular to the line of sight and the range slope vanishes. To recover the full velocity from a single station you also need how fast the viewing direction changes.</p>",
    "heading": "What the slope of a range measurement tells you"
   },
   {
    "body": "<p>A drone has</p><span class=\"fl-display\">\\mathbf v=(6.00\\hat{\\mathbf i}-2.00\\hat{\\mathbf j}+3.00\\hat{\\mathbf k})\\ \\mathrm{m\\,s^{-1}}</span><p>Its speed is</p><span class=\"fl-display\">v=\\sqrt{6.00^2+(-2.00)^2+3.00^2}=\\sqrt{49.0}=7.00\\ \\mathrm{m\\,s^{-1}}</span><p>Over <i>0.500 s</i>, if the velocity is constant,</p><span class=\"fl-display\">\\Delta \\mathbf r=\\mathbf v\\Delta t=(3.00\\hat{\\mathbf i}-1.00\\hat{\\mathbf j}+1.50\\hat{\\mathbf k})\\ \\mathrm m</span><p>The distance traveled is</p><span class=\"fl-display\">\\Delta s=v\\Delta t=(7.00)(0.500)=3.50\\ \\mathrm m</span><p><b>Interpretation.</b> A negative component does not make speed negative. It indicates direction along that coordinate axis.</p><p><b>Reasonableness check.</b> The displacement magnitude is <i>√(3.00<sup>2</sup>+(-1.00)<sup>2</sup>+1.50<sup>2</sup>)=3.50 m</i>, matching the distance because the path segment is straight.</p>",
    "heading": "Worked Example 4 - Vector velocity versus speed",
    "kind": "example"
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">\\mathbf{r}(t)=R\\cos(\\omega t)\\hat{\\mathbf i}+R\\sin(\\omega t)\\hat{\\mathbf j}</span><p>Differentiate:</p><span class=\"fl-display\">\\mathbf v(t)=-R\\omega\\sin(\\omega t)\\hat{\\mathbf i}+R\\omega\\cos(\\omega t)\\hat{\\mathbf j}</span><p>Therefore</p><span class=\"fl-display\">v=\\sqrt{R^2\\omega^2\\sin^2(\\omega t)+R^2\\omega^2\\cos^2(\\omega t)}=R|\\omega|</span><p>Yet</p><span class=\"fl-display\">|\\mathbf r|=\\sqrt{R^2\\cos^2(\\omega t)+R^2\\sin^2(\\omega t)}=R</span><p>so <i>d|</i><b><i>r</i></b><i>|/dt=0</i>. The particle has nonzero speed while its distance from the origin is constant.</p><p><b>Assumptions.</b> <i>R</i> and <i>ω</i> are positive constants, and the basis vectors are fixed in an inertial Cartesian frame.</p><p><b>Units check.</b> Since an angle in radians is dimensionless, <i>[ω]=s<sup>−1</sup></i>, and <i>Rω</i> has units <i>m s<sup>−1</sup></i>.</p>",
    "heading": "Worked Example 5 - Moving around an origin without moving away from it",
    "kind": "example"
   },
   {
    "body": "<p>Can an object have zero velocity at one instant and nonzero acceleration at the same instant?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. A mass released from rest in gravity has <b><i>v</i></b><i>=</i><b><i>0</i></b> at the release instant but <b><i>a</i></b><i>=</i><b><i>g</i></b>. A spring oscillator at a turning point similarly has zero velocity and maximum-magnitude acceleration toward equilibrium.</p>"
   },
   {
    "heading": "Worked Example 5A · Interpret a zero range rate on a straight track",
    "kind": "example",
    "body": "<p>A cart passes a fixed sensor along a straight track at <span class=\"fl-inline\">4.0\\,\\mathrm{m/s}</span>. The closest point lies <span class=\"fl-inline\">3.0\\,\\mathrm m</span> from the sensor. Set <span class=\"fl-inline\">t=0</span> there. What range rate does the sensor report one second before, at, and one second after closest approach?</p><p><b>Solution.</b> Use the sensor as the origin and align <span class=\"fl-inline\">x</span> with the track. The position is <span class=\"fl-inline\">(vt,b)</span> where <span class=\"fl-inline\">b</span> is the perpendicular distance. The range and its derivative are</p><span class=\"fl-display\">r=\\sqrt{v^2t^2+b^2},\\qquad 2r\\dot r=2v^2t,\\qquad \\dot r=\\frac{v^2t}{r}.</span><p>At <span class=\"fl-inline\">t=\\pm1.0\\,\\mathrm s</span> the range is <span class=\"fl-inline\">5.0\\,\\mathrm m</span>. In time order the readings are <span class=\"fl-inline\">-3.2</span>, <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">+3.2\\,\\mathrm{m/s}</span>. The cart’s velocity vector stays constant throughout. Only the direction from the sensor to the cart changes.</p>"
   },
   {
    "heading": "Self-check · Recover the sideways speed",
    "kind": "check",
    "body": "<p>At the later reading the cart’s speed is <span class=\"fl-inline\">4.0\\,\\mathrm{m/s}</span> and its range rate is <span class=\"fl-inline\">+3.2\\,\\mathrm{m/s}</span>. How large is its velocity component perpendicular to the line of sight? Can a single range-rate reading reveal which side the cart is moving toward?</p>",
    "answer": "<p>The radial and transverse directions form perpendicular axes. Subtract the squared radial component.</p><span class=\"fl-display\">|v_\\perp|=\\sqrt{4.0^2-3.2^2}\\,\\mathrm{m/s}=2.4\\,\\mathrm{m/s}</span><p>The sign of the transverse component is missing. Reflecting the whole path across the instantaneous line of sight leaves the speed and range rate unchanged.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Components of velocity, acceleration, and force",
  "page": 11,
  "groups": [
   {
    "body": "<p>In a fixed Cartesian basis,</p><span class=\"fl-display\">\\mathbf a=\\frac{d\\mathbf v}{dt}=\\frac{d^2\\mathbf r}{dt^2}</span><p>so</p><span class=\"fl-display\">a_x=\\frac{dv_x}{dt}=\\frac{d^2x}{dt^2},\\quad a_y=\\frac{dv_y}{dt}=\\frac{d^2y}{dt^2},\\quad a_z=\\frac{dv_z}{dt}=\\frac{d^2z}{dt^2}</span><p>Newton's second law is one vector relation equivalent to three scalar relations:</p><span class=\"fl-display\">F_x=m\\frac{d^2x}{dt^2},\\quad F_y=m\\frac{d^2y}{dt^2},\\quad F_z=m\\frac{d^2z}{dt^2}</span><p>This equivalence is powerful because a complicated vector motion may become three simpler component problems.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-09T-12-18.webp\" alt=\"x · y · x component · y component\"></button><figcaption>A vector is reconstructed from perpendicular components; its magnitude is not a simple component sum.</figcaption></figure>",
    "heading": "Differentiate component by component"
   },
   {
    "body": "<p>If a force of magnitude <i>F</i> makes angles <i>α,β,γ</i> with the positive <i>x,y,z</i> axes, then</p><span class=\"fl-display\">F_x=F\\cos\\alpha,\\quad F_y=F\\cos\\beta,\\quad F_z=F\\cos\\gamma</span><p>The direction cosines obey</p><span class=\"fl-display\">\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1</span><p>In two dimensions, a force at angle <i>θ</i> counterclockwise from <i>+x</i> has</p><span class=\"fl-display\">F_x=F\\cos\\theta,\\quad F_y=F\\sin\\theta</span><p>Signs come from geometry, not from the magnitude <i>F</i>, which is nonnegative.</p>",
    "heading": "Components of a force"
   },
   {
    "body": "<p>A <i>4.00 kg</i> puck experiences a <i>10.0 N</i> net force <i>30.0°</i> above the <i>+x</i> axis.</p><span class=\"fl-display\">F_x=(10.0)\\cos30.0^\\circ\\approx8.66\\ \\mathrm N</span><span class=\"fl-display\">F_y=(10.0)\\sin30.0^\\circ=5.00\\ \\mathrm N</span><p>Therefore</p><span class=\"fl-display\">a_x=\\frac{8.66}{4.00}\\approx2.17\\ \\mathrm{m\\,s^{-2}},\\quad a_y=\\frac{5.00}{4.00}=1.25\\ \\mathrm{m\\,s^{-2}}</span><p>The acceleration magnitude is</p><span class=\"fl-display\">a=\\sqrt{2.17^2+1.25^2}\\approx2.50\\ \\mathrm{m\\,s^{-2}}</span><p>which also follows from <i>a=F/m=10.0/4.00</i>.</p><p><b>Interpretation.</b> Acceleration points with the net force, not necessarily with the velocity.</p><p><b>Reasonableness check.</b> Recombining the components gives <i>√(8.66<sup>2</sup>+5.00<sup>2</sup>)=10.0 N</i>, within rounding.</p>",
    "heading": "Worked Example 6 - Resolve a force and predict acceleration",
    "kind": "example"
   },
   {
    "body": "<p>If <i>F<sub>x</sub>=0</i>, then <i>a<sub>x</sub>=0</i> and <i>v<sub>x</sub></i> is constant, even while forces alter other components. This is why horizontal and vertical motions of an ideal projectile can be analyzed separately:</p><span class=\"fl-display\">x(t)=x_0+v_{0x}t</span><span class=\"fl-display\">y(t)=y_0+v_{0y}t-\\frac12gt^2</span><p>provided air resistance is negligible and <i>+y</i> is upward.</p><p>The components are mathematically independent only when the force components do not couple them. An inverse-square gravitational force does couple <i>x</i> and <i>y</i>, because <i>F<sub>x</sub></i> depends on both coordinates through <i>r=√(x<sup>2</sup>+y<sup>2</sup>)</i>.</p>",
    "heading": "Independent component motion"
   },
   {
    "body": "<p>A ball is launched from level ground at <i>20.0 m s<sup>−1</sup></i>, <i>30.0°</i> above horizontal. Ignore air resistance and use <i>g=9.80 m s<sup>−2</sup></i>. Find its velocity after <i>1.00 s</i>.</p><p><b>Initial components.</b></p><span class=\"fl-display\">v_{0x}=20.0\\cos30.0^\\circ\\approx17.3\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">v_{0y}=20.0\\sin30.0^\\circ=10.0\\ \\mathrm{m\\,s^{-1}}</span><p>Gravity has components <i>a<sub>x</sub>=0</i>, <i>a<sub>y</sub>=-9.80 m s<sup>−2</sup></i>. Hence</p><span class=\"fl-display\">v_x(1.00)=17.3\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">v_y(1.00)=10.0-(9.80)(1.00)=0.200\\ \\mathrm{m\\,s^{-1}}</span><p>The velocity is almost horizontal, and its speed is</p><span class=\"fl-display\">v=\\sqrt{17.3^2+0.200^2}\\approx17.3\\ \\mathrm{m\\,s^{-1}}</span><p><b>Interpretation.</b> Gravity changes the vertical velocity but leaves the horizontal velocity unchanged in this model.</p><p><b>Reasonableness check.</b> The apex occurs at <i>t=v<sub>0y</sub>/g≈1.02 s</i>, so a very small positive <i>v<sub>y</sub></i> at <i>1.00 s</i> is expected.</p>",
    "heading": "Worked Example 7 - Projectile components",
    "kind": "example"
   },
   {
    "body": "<p>A particle has <b><i>v</i></b><i>=(4,0) m s<sup>−1</sup></i> and <b><i>a</i></b><i>=(0,3) m s<sup>−2</sup></i>. Is it speeding up at that instant?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No to first order. The acceleration is perpendicular to velocity, so it initially changes direction rather than speed. Mathematically,</p><span class=\"fl-display\">\\frac{d}{dt}\\left(\\frac12v^2\\right)=\\mathbf v\\cdot\\mathbf a=0</span>"
   },
   {
    "body": "<p>Cartesian components depend on the axes, but the underlying vector does not. Rotate the axes and the numerical values of <i>v<sub>x</sub>,v<sub>y</sub></i> will generally change; the speed <i>|</i><b><i>v</i></b><i>|</i>, the angle between <b><i>F</i></b> and <b><i>v</i></b>, and the validity of <b><i>F</i></b><i>=m</i><b><i>a</i></b> in an inertial frame do not.</p><p>This distinction prevents a common error: calling a component \"the force.\" A force vector may have a zero <i>x</i>-component in one orientation and two nonzero components after the axes rotate. Nothing physical appeared or disappeared. Only the description changed.</p><p>The time derivatives written above also assume that the Cartesian basis vectors are fixed. If one uses a rotating coordinate system, differentiating vector components alone is insufficient because the basis directions change with time. Additional apparent terms arise. Chapter 9 implicitly works in inertial frames with fixed axes, which is the clean setting for Newton's laws in their elementary form.</p>",
    "heading": "Coordinate choice does not change the physics"
   },
   {
    "body": "<p>A force is <b><i>F</i></b><i>=(3.00</i> <span class=\"fl-inline\">\\hat{\\boldsymbol{\\imath}}</span><i>+4.00</i> <span class=\"fl-inline\">\\hat{\\boldsymbol{\\jmath}}</span><i>) N</i>. Its magnitude is</p><span class=\"fl-display\">F=\\sqrt{3.00^2+4.00^2}=5.00\\ \\mathrm N</span><p>Choose a new <i>x'</i>-axis along the force. Then</p><span class=\"fl-display\">F_{x'}=5.00\\ \\mathrm N,\\quad F_{y'}=0</span><p>For a <i>2.00 kg</i> particle, the acceleration magnitude is <i>2.50 m s<sup>−2</sup></i> in either coordinate system. In the original axes,</p><span class=\"fl-display\">(a_x,a_y)=(1.50,2.00)\\ \\mathrm{m\\,s^{-2}}</span><p>and in the rotated axes,</p><span class=\"fl-display\">(a_{x'},a_{y'})=(2.50,0)\\ \\mathrm{m\\,s^{-2}}</span><p><b>Interpretation.</b> Components change under rotation; vector magnitude and predicted geometric direction do not.</p><p><b>Reasonableness check.</b> <i>√(1.50<sup>2</sup>+2.00<sup>2</sup>)=2.50 m s<sup>−2</sup></i>.</p>",
    "heading": "Worked Example 7A - Same vector in rotated axes",
    "kind": "example"
   },
   {
    "heading": "Self-check · Look just beyond the projectile’s highest point",
    "kind": "check",
    "body": "<p>For the launch at <span class=\"fl-inline\">20.0\\,\\mathrm{m/s}</span> and <span class=\"fl-inline\">30.0^\\circ</span> above horizontal, compare the velocities <span class=\"fl-inline\">0.20\\,\\mathrm s</span> before and after the apex. Is the projectile accelerating at the apex? Use <span class=\"fl-inline\">g=9.80\\,\\mathrm{m/s^2}</span> and neglect drag.</p>",
    "answer": "<p>The horizontal component stays at <span class=\"fl-inline\">20.0\\cos30^\\circ\\simeq17.3\\,\\mathrm{m/s}</span>. Use time <span class=\"fl-inline\">u</span> measured from the apex, where <span class=\"fl-inline\">v_y=0</span>.</p><span class=\"fl-display\">v_y=-gu,\\qquad v_y(-0.20\\,\\mathrm s)=+1.96\\,\\mathrm{m/s},\\qquad v_y(+0.20\\,\\mathrm s)=-1.96\\,\\mathrm{m/s}</span><p>The velocities differ while their magnitudes agree. At the apex the acceleration still points downward. It is perpendicular to the velocity at that instant, so the speed has zero first derivative there.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "What is the force?",
  "page": 15,
  "groups": [
   {
    "body": "<p>The equation <b><i>F</i></b><i><sub>net</sub>=m</i><b><i>a</i></b> does not tell us the force on its own. It tells us what motion follows <i>after</i> the relevant interaction laws and system boundaries have been specified. Gravity, elastic forces, contact forces, electric forces, and drag require independent empirical models.</p><p>Common models used at this stage include:</p><span class=\"fl-display\">\\text{Near-Earth gravity}\\qquad \\mathbf F_g=m\\mathbf g</span><span class=\"fl-display\">\\text{Inverse-square gravity}\\qquad \\mathbf F_g=-\\frac{GMm}{r^2}\\hat{\\mathbf r}</span><span class=\"fl-display\">\\text{Ideal spring}\\qquad \\mathbf F_s=-k\\mathbf x</span><p>where <b><i>x</i></b> is displacement from equilibrium. The minus sign indicates a restoring force.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-09T-16-26.webp\" alt=\"gravity · mass + distance · electric · charge + field · contact · material response · drag · speed + medium · Dynamics predicts motion only after the interaction law and state are specified\"></button><figcaption>Choose a force law by interaction and scale, then add all external forces before applying Newton's law.</figcaption></figure>",
    "heading": "Newton's law is a framework, not a catalog of forces"
   },
   {
    "body": "<ul><li>1 <b>Choose the system.</b> State which object or collection of objects is being modeled.</li><li>2 <b>Choose an inertial frame and axes.</b> A convenient origin and orientation can simplify signs.</li><li>3 <b>List external interactions.</b> Include gravity, contacts, springs, and other stated agents. Do not put velocity or acceleration on a force list.</li><li>4 <b>Draw a free-body diagram.</b> Draw only forces acting <i>on</i> the system.</li><li>5 <b>Resolve the vector sum into components.</b></li><li>6 <b>Apply the force laws and Newton's second law.</b></li><li>7 <b>Check dimensions, limiting cases, and signs.</b></li></ul><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-09T-16-31.webp\" alt=\"normal N · weight mg · applied F · A free-body diagram includes forces on the chosen object only\"></button><figcaption>A free-body diagram contains only forces on the chosen object; velocity is not a force.</figcaption></figure>",
    "heading": "A disciplined force-model workflow"
   },
   {
    "body": "<p>For a body a height <i>h</i> above a spherical planet of radius <i>R</i>,</p><span class=\"fl-display\">g(h)=\\frac{GM}{(R+h)^2}</span><p>If <i>h≪ R</i>, then <i>g(h)</i> changes little and can be approximated as constant:</p><span class=\"fl-display\">g\\approx\\frac{GM}{R^2}</span><p>Because both gravitational force and inertia are proportional to the test mass,</p><span class=\"fl-display\">m\\mathbf a=m\\mathbf g\\quad\\Longrightarrow\\quad \\mathbf a=\\mathbf g</span><p>This cancellation explains why ideal test bodies have the same gravitational acceleration in the Newtonian model. It does not imply that air resistance is mass-independent.</p>",
    "heading": "Near-surface gravity"
   },
   {
    "body": "<p>A <i>7.50 kg</i> package is near Earth's surface. Use <i>g=9.81 m s<sup>−2</sup></i>.</p><p>Its weight magnitude is</p><span class=\"fl-display\">W=mg=(7.50)(9.81)\\approx73.6\\ \\mathrm N</span><p>If released in vacuum, its vertical equation with <i>+y</i> upward is</p><span class=\"fl-display\">-mg=m\\frac{d^2y}{dt^2}</span><p>so</p><span class=\"fl-display\">\\frac{d^2y}{dt^2}=-g</span><p>If <i>y(0)=20.0 m</i> and <i>v<sub>y</sub>(0)=0</i>,</p><span class=\"fl-display\">y(t)=20.0-\\frac12(9.81)t^2</span><p>The ideal time to reach <i>y=0</i> is</p><span class=\"fl-display\">t=\\sqrt{\\frac{2(20.0)}{9.81}}\\approx2.02\\ \\mathrm s</span><p><b>Interpretation.</b> The package's mass is <i>7.50 kg</i>; its weight is <i>73.6 N</i>. Mass cancels from the ideal fall equation.</p><p><b>Reasonableness check.</b> Falling for about <i>2 s</i> through about <span class=\"fl-inline\">\\tfrac12(10)(2^2)=20\\,\\mathrm m</span> is consistent.</p>",
    "heading": "Worked Example 8 - Mass, weight, and free fall",
    "kind": "example"
   },
   {
    "body": "<p>For one-dimensional motion measured from the spring's equilibrium position,</p><span class=\"fl-display\">F_x=-kx</span><p>Newton's law gives</p><span class=\"fl-display\">m\\frac{d^2x}{dt^2}=-kx</span><p>or</p><span class=\"fl-display\">\\frac{d^2x}{dt^2}=-\\omega^2x,\\quad \\omega=\\sqrt{\\frac km}</span><p>The acceleration is proportional to displacement and points toward equilibrium. At <i>x&gt;0</i>, <i>a<sub>x</sub>&lt;0</i>; at <i>x&lt;0</i>, <i>a<sub>x</sub>&gt;0</i>; at <i>x=0</i>, acceleration is zero even though speed can be maximal.</p>",
    "heading": "Spring force and equilibrium"
   },
   {
    "body": "<p>A <i>0.500 kg</i> cart is attached to an ideal spring with <i>k=8.00 N m<sup>−1</sup></i>. At an instant <i>x=+0.150 m</i>.</p><span class=\"fl-display\">F_x=-kx=-(8.00)(0.150)=-1.20\\ \\mathrm N</span><span class=\"fl-display\">a_x=\\frac{F_x}m=\\frac{-1.20}{0.500}=-2.40\\ \\mathrm{m\\,s^{-2}}</span><p>The angular frequency is</p><span class=\"fl-display\">\\omega=\\sqrt{\\frac{8.00}{0.500}}=4.00\\ \\mathrm s^{-1}</span><p>and the period is</p><span class=\"fl-display\">T=\\frac{2\\pi}\\omega\\approx1.57\\ \\mathrm s</span><p><b>Assumptions.</b> The spring remains in its linear range; friction and spring mass are negligible; <i>x=0</i> is the balanced equilibrium.</p><p><b>Interpretation.</b> The negative acceleration says \"toward equilibrium,\" not \"slowing down.\" Whether the cart slows or speeds depends on its velocity direction.</p><p><b>Dimensional check.</b></p><span class=\"fl-display\">\\left[\\frac km\\right]=\\frac{\\mathrm{N\\,m^{-1}}}{\\mathrm{kg}}=\\mathrm s^{-2}</span><p>so <i>√(k/m)</i> has units <i>s<sup>−1</sup></i>.</p>",
    "heading": "Worked Example 9 - Spring equation with units",
    "kind": "example"
   },
   {
    "body": "<p>An equation can be mathematically precise and physically inappropriate. A real spring becomes nonlinear or permanently deforms beyond some displacement. Constant <i>g</i> fails over heights comparable with Earth's radius. Treating celestial bodies as point masses omits shape, tides, and relativistic corrections. Good dynamics always pairs an equation with assumptions and a method for checking those assumptions.</p>",
    "heading": "Force laws are models with domains"
   },
   {
    "body": "<p>Dynamics can also be used in reverse. If mass is known and position is measured at many times, one can estimate velocity and acceleration, then infer the net force:</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}(t)=m\\mathbf a(t)</span><p>Plotting the inferred force against position, velocity, or time can test candidate laws. A straight graph of <i>F<sub>x</sub></i> versus <i>x</i> through the origin with negative slope supports a linear restoring model <i>F<sub>x</sub>=-kx</i>. A constant downward <i>a<sub>y</sub></i> over a limited height supports the uniform-<i>g</i> approximation. A radial acceleration magnitude proportional to <i>1/r<sup>2</sup></i> supports an inverse-square model.</p><p>This inverse task is harder than the formula suggests. Second derivatives amplify measurement noise. If positions <i>x<sub>n-1</sub>,x<sub>n</sub>,x<sub>n+1</sub></i> are separated by <i>Δ t</i>, a centered estimate is</p><span class=\"fl-display\">a(t_n)\\approx\\frac{x_{n+1}-2x_n+x_{n-1}}{(\\Delta t)^2}</span><p>An error of only <i>1 mm</i> in each position can become a large acceleration uncertainty when divided by a small <i>(Δ t)<sup>2</sup></i>. Repeated trials, calibrated sensors, uncertainty bars, and fitting a whole trajectory to a model are usually better than trusting isolated pointwise derivatives.</p><p>Net force is also not automatically one interaction. If a falling object experiences gravity and drag,</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=\\mathbf F_g+\\mathbf F_{\\mathrm{drag}}</span><p>Inferring the net force from acceleration does not by itself separate those contributions. Varying mass, shape, medium, or speed can help distinguish candidate laws.</p>",
    "heading": "Identifying a force law from motion"
   },
   {
    "body": "<p>A <i>0.800 kg</i> cart moves on a level low-friction track. At <i>x=+0.120 m</i>, its measured acceleration is <i>-1.80 m s<sup>−2</sup></i>. Assume the only unbalanced horizontal force is an ideal spring.</p><p>Newton's law and Hooke's law give</p><span class=\"fl-display\">-kx=ma</span><p>Thus</p><span class=\"fl-display\">k=-\\frac{ma}x=-\\frac{(0.800)(-1.80)}{0.120}=12.0\\ \\mathrm{N\\,m^{-1}}</span><p><b>Interpretation.</b> Positive <i>x</i> produces negative acceleration, as a restoring law requires.</p><p><b>Reasonableness check.</b> The inferred force magnitude is <i>ma=1.44 N</i>, and <i>kx=(12.0)(0.120)=1.44 N</i>. A single data point is consistent with but does not establish proportionality; measurements at several positive and negative displacements are needed.</p>",
    "heading": "Worked Example 9A - Infer a spring constant from acceleration data",
    "kind": "example"
   },
   {
    "body": "<p>A spring experiment gives <span class=\"fl-inline\">a_x=-(5.0\\,\\mathrm{s^{-2}})x</span>. Is the spring constant necessarily <span class=\"fl-inline\">5.0\\,\\mathrm{N/m}</span>?</p>",
    "heading": "Concept Check 4A",
    "kind": "check",
    "answer": "<p>No. Combine <span class=\"fl-inline\">F_x=-kx</span> with <span class=\"fl-inline\">F_x=ma_x</span>. The slope of the acceleration graph is <span class=\"fl-inline\">-k/m</span>. For a <span class=\"fl-inline\">2.0\\,\\mathrm{kg}</span> mass the measured slope gives</p><span class=\"fl-display\">k=m(5.0\\,\\mathrm{s^{-2}})=10\\,\\mathrm{N/m}.</span><p>A <span class=\"fl-inline\">1.0\\,\\mathrm{kg}</span> mass would give the same slope with half that spring constant.</p>"
   },
   {
    "body": "<p>At the equilibrium point of an undamped spring oscillator, the spring force is zero. Must the cart be at rest?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Force determines acceleration, not velocity. The cart can cross equilibrium with maximum speed while its instantaneous acceleration is zero.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Meaning of the dynamical equations",
  "page": 21,
  "groups": [
   {
    "body": "<p>Consider the oscillator</p><span class=\"fl-display\">\\frac{d^2x}{dt^2}=-\\omega^2x</span><p>It does not directly list <i>x</i> at every time. It tells how the curvature of <i>x(t)</i>, or equivalently the rate of change of velocity, depends on the current position. Rewrite it as two first-order equations:</p><span class=\"fl-display\">\\frac{dx}{dt}=v,\\quad \\frac{dv}{dt}=-\\omega^2x</span><p>The pair <i>(x,v)</i> is the state. Given the state at one time, the force law supplies <i>a</i>; kinematics then tells how both state variables begin to change.</p><p>For a small time step <i>Δ t</i>,</p><span class=\"fl-display\">x(t+\\Delta t)\\approx x(t)+v(t)\\Delta t</span><span class=\"fl-display\">v(t+\\Delta t)\\approx v(t)+a(t)\\Delta t</span><p>For the spring,</p><span class=\"fl-display\">v(t+\\Delta t)\\approx v(t)-\\omega^2x(t)\\Delta t</span><p>The first update is kinematics. The substitution <i>a=-ω<sup>2</sup>x</i> is dynamics.</p>",
    "heading": "A differential equation is a local rule"
   },
   {
    "body": "<p>The equation <i>x''=-ω<sup>2</sup>x</i> admits infinitely many motions. Specifying</p><span class=\"fl-display\">x(0)=x_0,\\quad v(0)=v_0</span><p>selects one. A second-order equation generally needs two independent initial data. Position alone is insufficient: at the same position, the oscillator could be moving left, moving right, or momentarily at rest.</p><p>The exact solution, useful for checking numerical work, is</p><span class=\"fl-display\">x(t)=x_0\\cos(\\omega t)+\\frac{v_0}\\omega\\sin(\\omega t)</span><span class=\"fl-display\">v(t)=-\\omega x_0\\sin(\\omega t)+v_0\\cos(\\omega t)</span><p>The lecture's scaled example sets <i>ω=1 s<sup>−1</sup></i>, <i>x<sub>0</sub>=1</i>, and <i>v<sub>0</sub>=0</i>, giving <i>x=cos t</i>.</p>",
    "heading": "Initial conditions select one motion"
   },
   {
    "body": "<p>For the oscillator <span class=\"fl-inline\">\\ddot x=-\\omega^2 x</span> use <span class=\"fl-inline\">\\omega=2.00\\,\\mathrm{s^{-1}}</span>, <span class=\"fl-inline\">x(0)=0.300\\,\\mathrm m</span>, <span class=\"fl-inline\">v(0)=-0.400\\,\\mathrm{m/s}</span> and <span class=\"fl-inline\">\\Delta t=0.0500\\,\\mathrm s</span>. Estimate the state one step later with the forward Euler rule.</p><p><b>Solution.</b> Evaluate the right side at the initial position. This gives the rate at which velocity is changing.</p><span class=\"fl-display\">a(0)=-\\omega^2x(0)=-(2.00)^2(0.300)=-1.20\\ \\mathrm{m\\,s^{-2}}</span><p>Use the initial velocity for the position update. Use the initial acceleration for the velocity update. Both increments start at the same instant.</p><span class=\"fl-display\">x(0.0500)\\approx0.300+(-0.400)(0.0500)=0.280\\ \\mathrm m</span><span class=\"fl-display\">v(0.0500)\\approx-0.400+(-1.20)(0.0500)=-0.460\\ \\mathrm{m\\,s^{-1}}</span><p>The negative acceleration initially increases the speed because the cart is already moving toward negative <span class=\"fl-inline\">x</span>. To check the position, use the exact solution <span class=\"fl-inline\">x(t)=x_0\\cos(\\omega t)+(v_0/\\omega)\\sin(\\omega t)</span>.</p><span class=\"fl-display\">x_{\\mathrm{exact}}(0.0500)=0.300\\cos(0.100)-\\frac{0.400}{2.00}\\sin(0.100)\\approx0.2785\\ \\mathrm m</span><p>The approximate position is high by about <span class=\"fl-inline\">0.0015\\,\\mathrm m</span>. The omitted bending of the path begins with <span class=\"fl-inline\">\\tfrac12a_0(\\Delta t)^2=-0.00150\\,\\mathrm m</span>, consistent with that error even for a step of only about one sixty-third of a period.</p>",
    "heading": "Worked Example 10 - Reading a local dynamical rule",
    "kind": "example"
   },
   {
    "body": "<p>The central predictive loop is:</p><span class=\"fl-display\">\\text{state}\\to\\text{force}\\to\\text{acceleration}\\to\\text{updated velocity and position}</span><p>Because a position-dependent force changes as the particle moves, the acceleration must be recomputed. Reusing the initial acceleration indefinitely would replace the spring by a constant-force problem.</p><p>There are two distinct approximation questions:</p><ul><li><b>Model error:</b> Does the force law adequately represent nature?</li><li><b>Numerical error:</b> Does the chosen update method and step size adequately solve that force law?</li></ul><p>Reducing the time step can reduce numerical error, but it cannot repair an omitted physical force or a wrong model.</p>",
    "heading": "Local information builds a global trajectory"
   },
   {
    "body": "<p>Taylor expansion makes the omitted information explicit:</p><span class=\"fl-display\">x(t+\\Delta t)=x(t)+v(t)\\Delta t+\\frac12a(t)(\\Delta t)^2+O((\\Delta t)^3)</span><span class=\"fl-display\">v(t+\\Delta t)=v(t)+a(t)\\Delta t+\\frac12\\dot a(t)(\\Delta t)^2+O((\\Delta t)^3)</span><p>Forward Euler drops the quadratic and higher terms. Its one-step position error is therefore usually proportional to <i>(Δ t)<sup>2</sup></i>. Over a fixed duration, halving <i>Δ t</i> doubles the number of steps; the accumulated or global error is typically proportional to <i>Δ t</i>. Distinguishing local from global error explains why a method can look accurate for one step but drift noticeably after many.</p><p>The derivative notation also encodes a limit, not a ratio of two finite changes:</p><span class=\"fl-display\">\\frac{dx}{dt}=\\lim_{\\Delta t\\to0}\\frac{x(t+\\Delta t)-x(t)}{\\Delta t}</span><p>Numerical integration reverses this logical direction approximately: it uses derivatives supplied by the model to reconstruct finite changes. The smaller the step, the better a smooth curve is represented locally, subject to stability, roundoff, and model limits.</p>",
    "heading": "Why the small-step formulas are approximations"
   },
   {
    "body": "<p>Two particles have the same position in the same force field but different velocities. When must their instantaneous accelerations agree? Would that guarantee the same future motion?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>For the same mass and a force depending only on position at that instant, both have <span class=\"fl-inline\">\\mathbf a=\\mathbf F(\\mathbf x)/m</span>. With different masses a common force need not give a common acceleration. If the acceleration law itself depends only on position, as in ideal free fall, equal positions suffice. A velocity-dependent force can also make the initial accelerations different.</p><p>Even if the accelerations agree, the next position depends on the velocity. To first order their separation after a short time is <span class=\"fl-inline\">(\\mathbf v_2-\\mathbf v_1)\\Delta t</span>.</p>"
   },
   {
    "heading": "Self-check · Keep the acceleration correction",
    "kind": "check",
    "body": "<p>In that oscillator step use <span class=\"fl-inline\">x_0+v_0 h+a_0h^2/2</span> instead of <span class=\"fl-inline\">x_0+v_0 h</span>, with <span class=\"fl-inline\">h=0.0500\\,\\mathrm s</span>. Does the new position agree exactly with the true motion? Why is the next term positive?</p>",
    "answer": "<p>The correction is <span class=\"fl-inline\">-0.00150\\,\\mathrm m</span>, giving <span class=\"fl-inline\">0.27850\\,\\mathrm m</span>. The exact position is about <span class=\"fl-inline\">0.278535\\,\\mathrm m</span>. Acceleration is already changing, with <span class=\"fl-inline\">\\dot a_0=-\\omega^2v_0=+1.60\\,\\mathrm{m/s^3}</span>. The next contribution is</p><span class=\"fl-display\">\\frac{\\dot a_0 h^3}{6}\\simeq3.33\\times10^{-5}\\,\\mathrm m.</span><p>It has the sign and size of the remaining difference. Keeping a constant acceleration throughout the step bends the path slightly too much.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Numerical solution of the equations",
  "page": 24,
  "groups": [
   {
    "body": "<p>For</p><span class=\"fl-display\">\\frac{dx}{dt}=v,\\quad \\frac{dv}{dt}=a(x,v,t)</span><p>the forward-Euler method is</p><span class=\"fl-display\">x_{n+1}=x_n+v_n\\Delta t</span><span class=\"fl-display\">v_{n+1}=v_n+a(x_n,v_n,t_n)\\Delta t</span><p>It uses the slope at the beginning of each interval. It is easy to understand and useful as a baseline, but it is only first-order accurate globally: for a fixed time span, typical accumulated error scales as <i>O(Δ t)</i>. For oscillatory or orbital problems it can introduce serious secular drift in invariants such as energy.</p>",
    "heading": "Forward Euler: the most direct update"
   },
   {
    "body": "<p>A better geometric choice stores positions at integer times and velocities at half-integer times:</p><span class=\"fl-display\">v_{n+1/2}=v_{n-1/2}+a(x_n,t_n)\\Delta t</span><span class=\"fl-display\">x_{n+1}=x_n+v_{n+1/2}\\Delta t</span><p>Initialize with</p><span class=\"fl-display\">v_{1/2}=v_0+\\frac12a(x_0,t_0)\\Delta t</span><p>For acceleration depending only on position, this is a staggered second-order method closely related to leapfrog/velocity-Verlet integration. Its global position error usually scales as <i>O(Δ t<sup>2</sup>)</i> under smooth conditions, and it generally handles long conservative motion much better than forward Euler. \"Second order\" describes asymptotic error, not perfection.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-09T-25-25.webp\" alt=\"state n · x_n, v_n · compute force · F(x_n,t_n) · update velocity · v_{n+1} · update position · x_{n+1} · repeat with a sufficiently small time step\"></button><figcaption>Staggered position and velocity updates turn a force law into a numerical trajectory.</figcaption></figure>",
    "heading": "The staggered half-step method used in the lecture"
   },
   {
    "body": "<p>Use the scaled oscillator <i>a=-x</i>, initial state <i>x<sub>0</sub>=1.000</i>, <i>v<sub>0</sub>=0</i>, and <i>Δ t=0.100</i>.</p><p>At <i>t<sub>0</sub>=0</i>,</p><span class=\"fl-display\">a_0=-x_0=-1.000</span><p>First step:</p><span class=\"fl-display\">x_1=x_0+v_0\\Delta t=1.000</span><span class=\"fl-display\">v_1=v_0+a_0\\Delta t=-0.100</span><p>Now <i>a<sub>1</sub>=-x<sub>1</sub>=-1.000</i>. Second step:</p><span class=\"fl-display\">x_2=x_1+v_1\\Delta t=1.000-0.010=0.990</span><span class=\"fl-display\">v_2=v_1+a_1\\Delta t=-0.100-0.100=-0.200</span><p>The exact values at <i>t=0.200</i> are</p><span class=\"fl-display\">x=\\cos(0.200)\\approx0.98007,\\quad v=-\\sin(0.200)\\approx-0.19867</span><p>The Euler position error is about <i>+0.00993</i>, already roughly one percent of the amplitude.</p><p><b>Energy diagnostic.</b> In scaled units let</p><span class=\"fl-display\">E_n=\\frac12(v_n^2+x_n^2)</span><p>Initially <i>E<sub>0</sub>=0.500</i>. After two steps,</p><span class=\"fl-display\">E_2=\\frac12(0.200^2+0.990^2)=0.51005</span><p>Forward Euler has created numerical energy.</p>",
    "heading": "Worked Example 11 - Oscillator by forward Euler",
    "kind": "example"
   },
   {
    "body": "<p>Again <i>a=-x</i>, <i>x<sub>0</sub>=1.000</i>, <i>v<sub>0</sub>=0</i>, and <i>Δ t=0.100</i>.</p><p>Initialization:</p><span class=\"fl-display\">v_{1/2}=v_0+\\frac12a_0\\Delta t=0+\\frac12(-1.000)(0.100)=-0.0500</span><p>First position:</p><span class=\"fl-display\">x_1=x_0+v_{1/2}\\Delta t=1.000+(-0.0500)(0.100)=0.9950</span><p>New acceleration:</p><span class=\"fl-display\">a_1=-x_1=-0.9950</span><p>Next half-step velocity:</p><span class=\"fl-display\">v_{3/2}=v_{1/2}+a_1\\Delta t=-0.0500-0.0995=-0.1495</span><p>Second position:</p><span class=\"fl-display\">x_2=x_1+v_{3/2}\\Delta t=0.9950-0.01495=0.98005</span><p>The exact <i>x(0.200)=0.9800666</i>, so the position error is about</p><span class=\"fl-display\">-1.66\\times10^{-5}</span><p>roughly six hundred times smaller in magnitude than the forward-Euler position error at this time.</p><p><b>Interpretation.</b> Centering velocity within the position interval captures curvature far better.</p><p><b>Reasonableness check.</b> The exact early-time expansion is <i>x≈1-t<sup>2</sup>/2</i>. At <i>t=0.2</i>, this gives <i>0.980</i>, consistent with the staggered result.</p>",
    "heading": "Worked Example 12 - The same oscillator with half-step velocities",
    "kind": "example"
   },
   {
    "body": "<p>A convincing numerical answer needs evidence:</p><ul><li>1 <b>Step refinement.</b> Repeat with <i>Δ t/2</i>. Values should approach a common limit. For a second-order method, the leading error should fall by approximately a factor of four.</li><li>2 <b>Invariant monitoring.</b> In a closed conservative model, inspect energy and angular momentum. Bounded small oscillations may be acceptable; systematic drift is a warning.</li><li>3 <b>Exact or limiting checks.</b> Compare with a known special solution, short-time Taylor expansion, circular orbit, or constant-force case.</li><li>4 <b>Dimensional checks.</b> Each update must add like quantities: <i>vΔ t</i> has units of position, <i>aΔ t</i> units of velocity.</li><li>5 <b>Qualitative checks.</b> A restoring acceleration points toward equilibrium; gravity points toward the attracting mass.</li></ul>",
    "heading": "How to judge a numerical trajectory"
   },
   {
    "body": "<p>For an undamped oscillator forward Euler adds numerical energy even for small steps. The staggered method has a different stability test. Subtract two successive position updates and use the half-step velocity equation with <span class=\"fl-inline\">a_n=-\\omega^2 x_n</span>. For step <span class=\"fl-inline\">h=\\Delta t</span>,</p><span class=\"fl-display\">x_{n+1}-2x_n+x_{n-1}=-(\\omega h)^2 x_n.</span><p>Try <span class=\"fl-inline\">x_n=z^n</span> and divide by <span class=\"fl-inline\">z^{n-1}</span>.</p><span class=\"fl-display\">z^2-[2-(\\omega h)^2]z+1=0</span><p>For positive <span class=\"fl-inline\">\\omega</span> and <span class=\"fl-inline\">h</span>, the roots are distinct complex conjugates of unit magnitude when the middle coefficient has magnitude less than two. This gives</p><span class=\"fl-display\">\\omega\\Delta t&lt;2</span><p>At <span class=\"fl-inline\">\\omega h=2</span> the repeated root <span class=\"fl-inline\">-1</span> permits a term <span class=\"fl-inline\">n(-1)^n</span>, so the endpoint can grow. Beyond it one real root has magnitude greater than one. Even inside the stable range, accuracy normally demands a much smaller step. In an orbit, close approaches require special care because the <span class=\"fl-inline\">1/r^2</span> acceleration changes rapidly.</p>",
    "heading": "Stability and step-size limitations"
   },
   {
    "body": "<p>For the ideal oscillator, forward Euler maps</p><span class=\"fl-display\">x_{n+1}=x_n+v_n\\Delta t,\\quad v_{n+1}=v_n-\\omega^2x_n\\Delta t</span><p>The determinant of this update matrix is</p><span class=\"fl-display\">1+\\omega^2(\\Delta t)^2&gt;1</span><p>Each step expands phase-space area, consistent with artificial growth of the oscillation. The staggered scheme has a time-centered structure that avoids this simple expansion and tends to keep conservative trajectories on a nearby bounded energy contour. It does not conserve the exact energy at every step, but its error is often bounded and oscillatory rather than steadily growing.</p><p>This geometric behavior matters more than matching one isolated point. A method that is slightly less accurate on one short interval can be far more trustworthy over thousands of orbital periods if it respects the qualitative structure of the equations.</p>",
    "heading": "Why staggered updates behave better"
   },
   {
    "body": "<p>Reducing <i>Δ t</i> reduces truncation error only until other effects matter. More steps mean more floating-point operations. Subtracting nearly equal numbers can discard significant digits. Parameters and initial measurements also have finite precision. Reporting fifteen digits from input known to three digits is not increased knowledge.</p><p>A practical report should therefore include:</p><ul><li>the integration method;</li><li>the time step or tolerance;</li><li>a refinement comparison;</li><li>conserved-quantity behavior where applicable;</li><li>parameter and initial-condition precision; and</li><li>the number of digits actually supported.</li></ul><p>For an orbit, one might report that halving the step changes periapsis distance by <i>0.02%</i> and that relative energy error stays below <i>3×10<sup>−5</sup></i>. Such evidence is more meaningful than saying only that \"a computer calculated it.\"</p>",
    "heading": "Roundoff, truncation, and false precision"
   },
   {
    "body": "<p>A second-order orbit calculation gives one coordinate at a chosen time:</p><span class=\"fl-display\">x_{\\Delta t=0.20}=1.0840,\\quad x_{\\Delta t=0.10}=1.0210</span><p>Assume the leading error is <i>C(Δ t)<sup>2</sup></i>. Let <span class=\"fl-inline\">x_*</span> be the limiting value:</p><span class=\"fl-display\">x_{0.20}=x_*+C(0.20)^2,\\quad x_{0.10}=x_*+C(0.10)^2</span><p>Subtract:</p><span class=\"fl-display\">0.0630=C(0.0400-0.0100)=0.0300C</span><p>so <i>C=2.10</i>. Therefore</p><span class=\"fl-display\">x_*=1.0210-(2.10)(0.0100)=1.0000</span><p>A prediction for <i>Δ t=0.050</i> is</p><span class=\"fl-display\">x_{0.050}\\approx1.0000+(2.10)(0.00250)=1.00525</span><p><b>Interpretation.</b> A smaller-step result is not automatically \"exact,\" but the expected error law lets us estimate the limit and test method order.</p><p><b>Reasonableness check.</b> Successive errors <i>0.0840,0.0210,0.00525</i> differ by factors of four, as second-order scaling predicts.</p>",
    "heading": "Worked Example 13 - Convergence estimate",
    "kind": "example"
   },
   {
    "body": "<p>If halving the time step barely changes a trajectory, has the physical prediction been proved correct?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It supports numerical convergence for the equations implemented. The force model, parameter values, reference frame, and initial data can still be wrong or incomplete.</p>"
   },
   {
    "heading": "Self-check · Predict the energy after a hundred Euler steps",
    "kind": "check",
    "body": "<p>For the scaled oscillator <span class=\"fl-inline\">a=-x</span>, let <span class=\"fl-inline\">E=(x^2+v^2)/2</span> and <span class=\"fl-inline\">h=0.10</span>. Use the forward Euler updates to find the factor by which <span class=\"fl-inline\">E</span> changes after 100 steps. Does choosing a smaller positive step eliminate the growth?</p>",
    "answer": "<p>Substitute both updates before expanding. Their mixed terms cancel.</p><span class=\"fl-display\">2E_{n+1}=(x_n+hv_n)^2+(v_n-hx_n)^2=(1+h^2)2E_n</span><p>After 100 steps the factor is <span class=\"fl-inline\">1.01^{100}\\simeq2.705</span>. A smaller step reduces the growth over a fixed duration, but <span class=\"fl-inline\">1+h^2</span> exceeds one for every positive step. The physical oscillator conserves its energy.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Planetary motions",
  "page": 30,
  "groups": [
   {
    "body": "<p>Place a fixed central mass <i>M</i> at the origin and a planet of mass <i>m</i> at</p><span class=\"fl-display\">\\mathbf r=x\\hat{\\mathbf i}+y\\hat{\\mathbf j}</span><p>Its distance from the origin is</p><span class=\"fl-display\">r=\\sqrt{x^2+y^2}</span><p>Newtonian gravity has magnitude <i>GMm/r<sup>2</sup></i> and points inward, opposite <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span><i>=</i><b><i>r</i></b><i>/r</i>:</p><span class=\"fl-display\">\\mathbf F=-\\frac{GMm}{r^2}\\hat{\\mathbf r}=-\\frac{GMm}{r^3}\\mathbf r</span><p>Therefore</p><span class=\"fl-display\">a_x=-\\frac{GMx}{r^3},\\quad a_y=-\\frac{GMy}{r^3}</span><p>The extra factor <i>1/r</i> compared with the magnitude formula comes from converting the radial unit vector into Cartesian components.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-09T-31-13.webp\" alt=\"Piecewise updates approximate a continuously curved orbit\"></button><figcaption>Each orbital step recomputes the inward gravitational acceleration before updating velocity and position.</figcaption></figure>",
    "heading": "The inverse-square vector field"
   },
   {
    "body": "<p>The force is central: <b><i>F</i></b> is parallel or antiparallel to <b><i>r</i></b>. If initially <i>z=0</i> and <i>v<sub>z</sub>=0</i>, then <i>F<sub>z</sub>=0</i>, so <i>a<sub>z</sub>=0</i>, <i>v<sub>z</sub></i> remains zero, and <i>z</i> remains zero. More generally, the angular momentum</p><span class=\"fl-display\">\\mathbf L=\\mathbf r\\times m\\mathbf v</span><p>is constant because</p><span class=\"fl-display\">\\frac{d\\mathbf L}{dt}=\\mathbf r\\times\\mathbf F=\\mathbf 0</span><p>The motion stays in the plane perpendicular to the constant <b><i>L</i></b>.</p>",
    "heading": "Why the orbit remains planar"
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">\\mu=GM</span><p>Its dimensions are</p><span class=\"fl-display\">[\\mu]=\\mathrm{m^3\\,s^{-2}}</span><p>If length is measured in a chosen scale <i>L<sub>0</sub></i> and time in</p><span class=\"fl-display\">T_0=\\sqrt{\\frac{L_0^3}\\mu}</span><p>then the dimensionless equation becomes</p><span class=\"fl-display\">\\frac{d^2\\mathbf r}{dt^2}=-\\frac{\\mathbf r}{r^3}</span><p>equivalent to choosing units in which <i>μ=1</i>. Suppressing constants is safe only when the scale transformation is stated; otherwise dimensions disappear without explanation.</p>",
    "heading": "Dimensionless scaling"
   },
   {
    "body": "<p>Use dimensionless <i>μ=1</i>, <i>Δ t=0.100</i>, and</p><span class=\"fl-display\">(x_0,y_0)=(0.500,0),\\quad (v_{x0},v_{y0})=(0,1.630)</span><p><b>Initial acceleration.</b></p><span class=\"fl-display\">r_0=0.500,\\quad \\frac1{r_0^3}=8.000</span><span class=\"fl-display\">a_{x0}=-x_0/r_0^3=-(0.500)(8.000)=-4.000</span><span class=\"fl-display\">a_{y0}=0</span><p><b>Initialize half-step velocities.</b></p><span class=\"fl-display\">v_{x,1/2}=0+\\frac12(-4.000)(0.100)=-0.200</span><span class=\"fl-display\">v_{y,1/2}=1.630+\\frac12(0)(0.100)=1.630</span><p><b>Advance to</b> <i>t=0.100</i><b>.</b></p><span class=\"fl-display\">x_1=0.500+(-0.200)(0.100)=0.480</span><span class=\"fl-display\">y_1=0+(1.630)(0.100)=0.163</span><p>Now</p><span class=\"fl-display\">r_1=\\sqrt{0.480^2+0.163^2}\\approx0.5069</span><span class=\"fl-display\">\\frac1{r_1^3}\\approx7.677</span><p>Thus</p><span class=\"fl-display\">a_{x1}\\approx-(0.480)(7.677)\\approx-3.685</span><span class=\"fl-display\">a_{y1}\\approx-(0.163)(7.677)\\approx-1.251</span><p><b>Advance half-step velocities and then position.</b></p><span class=\"fl-display\">v_{x,3/2}\\approx-0.200+(-3.685)(0.100)=-0.5685</span><span class=\"fl-display\">v_{y,3/2}\\approx1.630+(-1.251)(0.100)=1.5049</span><span class=\"fl-display\">x_2\\approx0.480+(-0.5685)(0.100)\\approx0.4232</span><span class=\"fl-display\">y_2\\approx0.163+(1.5049)(0.100)\\approx0.3135</span><p><b>Interpretation.</b> Gravity first bends the upward motion toward negative <i>x</i>. Once <i>y&gt;0</i>, the acceleration also acquires a negative <i>y</i>-component.</p><p><b>Reasonableness check.</b> Both acceleration components point from <i>(x,y)</i> toward the origin. The first-step displacement magnitude is about <i>0.164</i>, close to speed times time, <i>1.63(0.1)=0.163</i>, with a small inward correction.</p>",
    "heading": "Worked Example 14 - First two steps of the lecture's orbit",
    "kind": "example"
   },
   {
    "body": "<p>For a circular orbit of radius <i>r</i>, equate inward gravitational and centripetal accelerations:</p><span class=\"fl-display\">\\frac{v_c^2}r=\\frac\\mu{r^2}</span><p>Therefore</p><span class=\"fl-display\">v_c=\\sqrt{\\frac\\mu r}</span><p>The period is circumference divided by speed:</p><span class=\"fl-display\">T=\\frac{2\\pi r}{v_c}=2\\pi\\sqrt{\\frac{r^3}\\mu}</span><p>This is Newton's circular form of Kepler's third-law relation.</p>",
    "heading": "Circular-orbit benchmark"
   },
   {
    "body": "<p>Estimate the speed and period of a satellite in a circular orbit at altitude <span class=\"fl-inline\">400\\,\\mathrm{km}</span> above a spherical Earth of radius <span class=\"fl-inline\">6380\\,\\mathrm{km}</span>. Use <span class=\"fl-inline\">\\mu_E=3.986\\times10^{14}\\,\\mathrm{m^3/s^2}</span>.</p><p><b>Solution.</b> Add altitude to Earth’s radius before computing the acceleration. The distance from the center is <span class=\"fl-inline\">r=6780\\,\\mathrm{km}=6.78\\times10^6\\,\\mathrm m</span>. Equate inward gravitational and centripetal accelerations, <span class=\"fl-inline\">\\mu_E/r^2=v_c^2/r</span>.</p><span class=\"fl-display\">v_c=\\sqrt{\\frac{3.986\\times10^{14}}{6.78\\times10^6}}\\approx7.67\\times10^3\\ \\mathrm{m\\,s^{-1}}</span><p>Divide the circumference by the speed to obtain the period. Keep the unrounded value in seconds until dividing by sixty.</p><span class=\"fl-display\">T=2\\pi\\sqrt{\\frac{(6.78\\times10^6)^3}{3.986\\times10^{14}}}\\approx5555.9\\ \\mathrm s\\approx92.6\\ \\mathrm{min}</span><p><b>Assumptions.</b> Spherical Earth, circular orbit, negligible atmosphere, and spacecraft mass negligible compared with Earth.</p><p><b>Interpretation.</b> Orbit is continuous free fall with enough tangential velocity to keep missing Earth.</p><p><b>Reasonableness check.</b> A speed near <i>7.7 km s<sup>−1</sup></i> and period near <i>90</i> minutes are the expected low-Earth-orbit scales.</p>",
    "heading": "Worked Example 15 - Low Earth circular-orbit estimate",
    "kind": "example"
   },
   {
    "body": "<p>For the fixed-center Newtonian problem, specific mechanical energy is</p><span class=\"fl-display\">\\varepsilon=\\frac12v^2-\\frac\\mu r</span><p>If <i>ε&lt;0</i>, the ideal orbit is bound and elliptical; <i>ε=0</i> is the parabolic escape boundary; <i>ε&gt;0</i> gives a hyperbolic escape orbit. The specific angular momentum magnitude</p><span class=\"fl-display\">h=|\\mathbf r\\times\\mathbf v|</span><p>controls how strongly the trajectory avoids the center. A purely radial launch has <i>h=0</i>; a tangential launch has nonzero <i>h</i>.</p><p>For a bound Kepler ellipse,</p><span class=\"fl-display\">\\varepsilon=-\\frac\\mu{2a}</span><p>where <i>a</i> is the semimajor axis, and</p><span class=\"fl-display\">T=2\\pi\\sqrt{\\frac{a^3}\\mu}</span><p>These analytic facts are valuable diagnostics even when the orbit is generated numerically.</p><p>The constancy of angular momentum also gives Kepler's equal-area law. During a short interval,</p><span class=\"fl-display\">\\Delta A\\approx\\frac12|\\mathbf r\\times\\Delta \\mathbf r|\\approx\\frac12|\\mathbf r\\times\\mathbf v|\\Delta t=\\frac h2\\Delta t</span><p>Thus</p><span class=\"fl-display\">\\frac{dA}{dt}=\\frac h2</span><p>is constant. A planet therefore moves faster near periapsis and slower near apoapsis while sweeping equal areas in equal times. This is not an extra force law; it follows from zero torque about the force center.</p>",
    "heading": "Bound orbit reasoning"
   },
   {
    "body": "<p>For the initial data of Worked Example 14, <i>μ=1</i>, <i>r<sub>0</sub>=0.500</i>, and <i>v<sub>0</sub>=1.630</i>:</p><span class=\"fl-display\">\\varepsilon=\\frac12(1.630)^2-\\frac1{0.500}=1.32845-2=-0.67155</span><p>The energy is negative, so the ideal orbit is bound. Its semimajor axis is</p><span class=\"fl-display\">a=-\\frac\\mu{2\\varepsilon}=\\frac1{1.34310}\\approx0.7445</span><p>The corresponding Kepler period is</p><span class=\"fl-display\">T=2\\pi a^{3/2}\\approx2\\pi(0.7445)^{3/2}\\approx4.04</span><p>The coarse numerical calculation in the lecture gives a period near <i>4.20</i>; some difference is expected from the <i>0.100</i> step and rounded arithmetic.</p><p><b>Interpretation.</b> The initial point is nearer the attracting center than the semimajor axis, and its high tangential speed carries it outward toward the far side of an ellipse.</p><p><b>Reasonableness check.</b> At <i>r=0.500</i>, circular speed is <i>√(1/0.500)=√(2)≈1.414</i>. The given <i>1.630</i> is above circular but below escape speed <i>√(2/r)=2.00</i>, consistent with an eccentric bound orbit.</p>",
    "heading": "Worked Example 16 - Classify the dimensionless initial orbit",
    "kind": "example"
   },
   {
    "body": "<p>If every body is allowed to move, the acceleration of body <i>i</i> is</p><span class=\"fl-display\">\\frac{d^2\\mathbf r_i}{dt^2}=-G\\sum_{j=1,\\,j\\ne i}^N m_j\\frac{\\mathbf r_i-\\mathbf r_j}{|\\mathbf r_i-\\mathbf r_j|^3}</span><p>The mass <i>m<sub>i</sub></i> cancels from its acceleration, but <i>m<sub>i</sub></i> still affects the other bodies. Each acceleration must be evaluated from positions at a common time before advancing the system. Updating one planet and immediately using its new position while the others remain old introduces an order-dependent error.</p>",
    "heading": "Many interacting bodies"
   },
   {
    "body": "<p>Consider a star of mass <i>M</i> and one planet of mass <i>m</i> separated by distance <i>r</i>. Both accelerate:</p><span class=\"fl-display\">a_M=\\frac{Gm}{r^2},\\quad a_m=\\frac{GM}{r^2}</span><p>Their acceleration ratio is</p><span class=\"fl-display\">\\frac{a_M}{a_m}=\\frac mM</span><p>If <i>m/M=10<sup>−3</sup></i>, the star's acceleration is one thousandth of the planet's, so fixing the star may be useful for an introductory orbit. It is not exact. Both bodies orbit their common center of mass, whose distances satisfy</p><span class=\"fl-display\">Mr_M=mr_m,\\quad r_M+r_m=r</span><p>Therefore</p><span class=\"fl-display\">r_M=\\frac m{M+m}r,\\quad r_m=\\frac M{M+m}r</span><p><b>Interpretation.</b> The heavier body moves less, but momentum conservation forbids it from remaining exactly fixed in an isolated two-body system unless one takes the limiting approximation <i>M→∞</i>.</p><p><b>Reasonableness check.</b> When <i>m≪ M</i>, <i>r<sub>M</sub>≈(m/M)r</i> is small and <i>r<sub>m</sub>≈ r</i>, recovering the fixed-center picture.</p>",
    "heading": "Worked Example 16A - Why a \"fixed Sun\" is an approximation",
    "kind": "example"
   },
   {
    "body": "<p>The point-mass acceleration diverges as <i>r→0</i>. Physical bodies collide or have finite size before their centers coincide, while numerical solvers face rapidly changing accelerations. A close encounter can strongly magnify uncertainty in an initial state and force an adaptive solver to take much shorter steps. Softening the denominator may prevent a computation from failing, but it changes the physical force law and must not be introduced silently.</p><p>Long-term <i>N</i>-body prediction also has a sensitivity limit. Even deterministic equations can amplify small initial uncertainties. Numerical convergence for a particular initial state does not imply that observations determine that state with unlimited precision. A responsible prediction propagates both numerical error and state/parameter uncertainty.</p>",
    "heading": "Singularities, close encounters, and sensitivity"
   },
   {
    "body": "<p>Newton's framework transformed celestial motion from a geometric description into an initial-value prediction. Perturbations from other planets could, in principle, be calculated by summing forces and stepping the equations. The chapter's arithmetic tables make that conceptual revolution visible.</p><p>Modern ephemerides use the same broad chain-initial state, dynamical model, numerical integration, comparison with observation-but vastly refine every element. JPL explains that solar-system ephemerides use a defined reference frame and time scale, numerically integrate relativistic equations, include many perturbations, and fit trajectories to observations. The JPL description of orbits and ephemerides emphasizes that real <i>N</i>-body \"orbits\" evolve rather than repeating as fixed tracks. The DE440/DE441 documentation describes planetary and lunar ephemerides generated by fitting numerically integrated trajectories to ground- and space-based data.</p><p>Newtonian point-mass gravity remains extraordinarily useful, but high-precision solar-system work includes general relativity, finite-body effects, tides, radiation pressure where relevant, carefully defined reference frames and time scales, observational uncertainty, and sophisticated integration and estimation methods. A claim that an arbitrarily small time step makes a simple point-mass model \"as accurate as desired\" confuses numerical convergence with physical completeness and finite-precision arithmetic.</p>",
    "heading": "Historical achievement and modern nuance"
   },
   {
    "body": "<p>Why does the Cartesian gravitational acceleration contain <i>r<sup>3</sup></i> in the denominator even though gravity is inverse square?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The magnitude is <i>μ/r<sup>2</sup></i>. Multiplying by the inward unit vector <i>-</i><b><i>r</i></b><i>/r</i> adds one factor <i>1/r</i>, giving <i>-μ</i><b><i>r</i></b><i>/r<sup>3</sup></i>. Its magnitude remains <i>μ/r<sup>2</sup></i>.</p>"
   },
   {
    "body": "<p>A numerically generated orbit spirals slowly outward although the modeled force is perfectly central and conservative. What should you test first?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Reduce the step size and monitor energy and angular momentum. A systematic spiral is often a numerical artifact, especially with forward Euler. Only after establishing numerical convergence should you attribute the change to the physical model.</p>"
   },
   {
    "heading": "Worked Example 16B · Time the return between integration steps",
    "kind": "example",
    "body": "<p>Repeat the dimensionless orbit of Example 14 with <span class=\"fl-inline\">\\mu=1</span>, initial position <span class=\"fl-inline\">(0.500,0)</span> and velocity <span class=\"fl-inline\">(0,1.630)</span>. Use the staggered update with step <span class=\"fl-inline\">h=0.100</span> and retain unrounded values internally. Estimate the first return to the positive <span class=\"fl-inline\">x</span> axis from below. How does it compare with recording the first sample after the crossing?</p><p><b>Solution.</b> Start the velocity a half step ahead as in Example 14. After each position update compute the new acceleration <span class=\"fl-inline\">-\\mathbf r/|\\mathbf r|^3</span>. Continue until <span class=\"fl-inline\">y</span> changes from negative to nonnegative with <span class=\"fl-inline\">x&gt;0</span>. The two neighboring positions, rounded here, are</p><span class=\"fl-display\">\\mathbf r(4.1)\\simeq(0.49349,-0.08590),\\qquad \\mathbf r(4.2)\\simeq(0.49665,0.07870).</span><p>Approximating this short segment by a line, the fraction of the step needed to reach <span class=\"fl-inline\">y=0</span> is the initial distance below the axis divided by the full rise.</p><span class=\"fl-display\">f=\\frac{-y_{41}}{y_{42}-y_{41}}\\simeq\\frac{0.08590}{0.16460}\\simeq0.522</span><span class=\"fl-display\">t_{\\rm cross}\\simeq4.1+0.100f=4.1522</span><p>Recording the first sample after crossing gives <span class=\"fl-inline\">4.20</span>. Interpolation removes part of the discrepancy with the Kepler period <span class=\"fl-inline\">4.0366</span>. The remaining discrepancy is largely the effect of the finite integration step on the orbit itself.</p>"
   },
   {
    "heading": "Self-check · Test the convergence of the return time",
    "kind": "check",
    "body": "<p>Using the same crossing rule, step sizes <span class=\"fl-inline\">0.100</span>, <span class=\"fl-inline\">0.050</span> and <span class=\"fl-inline\">0.025</span> give return times <span class=\"fl-inline\">4.15219</span>, <span class=\"fl-inline\">4.06478</span> and <span class=\"fl-inline\">4.04361</span>. What do the successive changes suggest about the order of the error? Extrapolate from the last two values assuming a leading <span class=\"fl-inline\">Ch^2</span> error.</p>",
    "answer": "<p>The ratio of successive differences is</p><span class=\"fl-display\">\\frac{4.15219-4.06478}{4.06478-4.04361}\\simeq4.13.</span><p>An error proportional to <span class=\"fl-inline\">h^2</span> falls by a factor of four on halving the step. The difference between the last two estimates is then about three times the error in the finer estimate.</p><span class=\"fl-display\">T_*\\simeq4.04361-\\frac{4.06478-4.04361}{3}\\simeq4.03655</span><p>This is close to <span class=\"fl-inline\">4.03662</span> from the unrounded energy. The comparison tests both integration and the rule for locating the crossing.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 39,
  "groups": [
   {
    "body": "<p>The chapter's topics are best seen as one repeatable workflow rather than separate formulas.</p>",
    "heading": "A unified dynamics problem-solving protocol",
    "major": true
   },
   {
    "body": "<p>Write what must be predicted: a force, an acceleration, a complete trajectory, a period, or an inferred parameter. Name the system. If the system is \"the cart,\" the spring and Earth are external agents; if it is \"cart plus spring,\" the spring interaction is internal, though the table and Earth may still be external. A force diagram has no definite meaning until the boundary is fixed.</p>",
    "heading": "Stage 1: define the question and the system"
   },
   {
    "body": "<p>State an inertial frame or justify an approximation to one. Define the origin, positive axes, and symbols. For a one-dimensional spring, <i>x=0</i> at equilibrium makes the force simply <i>-kx</i>. For a planet, putting the central mass at the origin makes <b><i>r</i></b><i>=(x,y)</i> and gravity <i>-μ</i><b><i>r</i></b><i>/r<sup>3</sup></i>.</p>",
    "heading": "Stage 2: choose a frame and variables"
   },
   {
    "body": "<p>Kinematic identities are</p><span class=\"fl-display\">\\dot{\\mathbf r}=\\mathbf v,\\quad \\dot{\\mathbf v}=\\mathbf a</span><p>Dynamics supplies <b><i>a</i></b> by combining Newton's law with an interaction model:</p><span class=\"fl-display\">\\mathbf a=\\frac{\\mathbf F_{\\mathrm{net}}(\\mathbf r,\\mathbf v,t)}m</span><p>Keeping these roles separate prevents circular explanations such as \"the force is <i>ma</i> because the acceleration is <i>F/m</i>.\" The empirical content lies in the particular force function; Newton's second law converts it into motion.</p>",
    "heading": "Stage 3: separate kinematics from dynamics"
   },
   {
    "body": "<p>Resolve every vector using a single, consistent sign convention. Before inserting numbers, inspect dimensions. In</p><span class=\"fl-display\">a_x=-\\frac{\\mu x}{r^3}</span><p>the right side has units</p><span class=\"fl-display\">\\frac{(\\mathrm{m^3\\,s^{-2}})(\\mathrm m)}{\\mathrm m^3}=\\mathrm{m\\,s^{-2}}</span><p>If one mistakenly writes <i>-μ x/r<sup>2</sup></i>, the result has units <i>m<sup>2</sup> s<sup>−2</sup></i>, exposing the missing factor of distance even before a trajectory is computed.</p>",
    "heading": "Stage 4: use components and check dimensions"
   },
   {
    "body": "<p>For second-order particle motion, record <b><i>r</i></b><i>(t<sub>0</sub>)</i> and <b><i>v</i></b><i>(t<sub>0</sub>)</i>. A numerical table should also show the time convention for stored velocities. Mixing full-step and half-step values is a common silent error. Units or dimensionless scaling must accompany the initial data.</p>",
    "heading": "Stage 5: supply a complete state"
   },
   {
    "body": "<p>Use an analytic solution when available, but still test limiting cases and signs. For numerical work, run at least two step sizes and compare a physically important output, not just the first few coordinates. Monitor quantities that the model says should be constant. For the ideal spring these include</p><span class=\"fl-display\">E=\\frac12mv^2+\\frac12kx^2</span><p>for central gravity they include specific energy and angular momentum.</p>",
    "heading": "Stage 6: solve and verify"
   },
   {
    "body": "<p>Translate signs and vectors into motion. If a planet at <i>x&gt;0,y&gt;0</i> has <i>a<sub>x</sub>&lt;0,a<sub>y</sub>&lt;0</i>, gravity points toward the origin. If a spring cart has <i>x&gt;0,v&lt;0,a&lt;0</i>, it is moving toward equilibrium and speeding up. If <i>v</i> and <i>a</i> are perpendicular, direction changes instantaneously while speed does not.</p><p>Finally separate what the answer says about the model from what it says about nature. A converged point-mass orbit is a sound solution of its equations. Its agreement with an actual planet depends on omitted bodies, finite-size effects, relativity, measurement uncertainty, and the time span of interest.</p>",
    "heading": "Stage 7: interpret, do not merely calculate"
   },
   {
    "body": "<p>A student programs</p><span class=\"fl-display\">a_x=-\\frac{\\mu x}{r^2},\\quad a_y=-\\frac{\\mu y}{r^2}</span><p>At first glance the arrows point inward, but the model is wrong.</p><p><b>Dimensional diagnosis.</b> Since <i>[μ]=L<sup>3</sup>T<sup>−2</sup></i>,</p><span class=\"fl-display\">\\left[\\frac{\\mu x}{r^2}\\right]=\\mathrm{L^2T^{-2}}</span><p>not acceleration.</p><p><b>Magnitude diagnosis.</b> Recombining the components gives</p><span class=\"fl-display\">|\\mathbf a|=\\frac\\mu{r^2}\\sqrt{x^2+y^2}=\\frac\\mu r</span><p>so the programmed field is inverse first power, not inverse square.</p><p><b>Correction.</b> Use</p><span class=\"fl-display\">(a_x,a_y)=-\\frac\\mu{r^3}(x,y)</span><p>Then <i>|</i><b><i>a</i></b><i>|=μ/r<sup>2</sup></i>, and the units are correct.</p><p><b>Reasonableness check.</b> At <i>(x,y)=(3,4)</i> with <i>μ=1</i>, <i>r=5</i>. The corrected acceleration is <i>(-3/125,-4/125)</i> with magnitude <i>5/125=1/25</i>, exactly the required <i>1/r<sup>2</sup></i>.</p>",
    "heading": "Worked Example 17 - Diagnose an incorrect gravity program",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 42,
  "groups": [
   {
    "heading": "Deep connections and common misconceptions",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>In an inertial frame, net force is needed to change momentum, not to maintain constant velocity. Friction makes everyday experience misleading.</p>",
    "heading": "Misconception 1: \"Force is needed to keep an object moving.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Mass is measured in kilograms and characterizes inertia; weight is a gravitational force measured in newtons. The same object has unchanged mass but different weight in different gravitational fields.</p>",
    "heading": "Misconception 2: \"Mass and weight are interchangeable.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Only constant velocity guarantees zero acceleration. Uniform circular motion has constant speed and inward acceleration <i>v<sup>2</sup>/R</i>.</p>",
    "heading": "Misconception 3: \"Constant speed means zero acceleration.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Acceleration points in the direction of net force. It may be parallel, antiparallel, perpendicular, or oblique to velocity.</p>",
    "heading": "Misconception 4: \"Acceleration points in the direction of motion.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Vector magnitudes are nonnegative. A negative component indicates orientation relative to the chosen positive axis.</p>",
    "heading": "Misconception 5: \"A negative component means the vector's magnitude is negative.\"",
    "kind": "alert"
   },
   {
    "body": "<p>It relates net force to acceleration. An independent interaction model-gravity, elasticity, contact, and so on-is required.</p>",
    "heading": "Misconception 6: \"The equation F=ma identifies the force.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Zero net force means zero acceleration and therefore constant velocity, which need not be zero. At a spring's equilibrium crossing, the restoring force is zero while speed can be largest.</p>",
    "heading": "Misconception 7: \"At zero force, velocity is zero.\"",
    "kind": "alert"
   },
   {
    "body": "<p>A second-order equation needs position and velocity at one time. Different velocities at the same position lead to different trajectories.</p>",
    "heading": "Misconception 8: \"Position alone determines future motion.\"",
    "kind": "alert"
   },
   {
    "body": "<p>They may reduce discretization error. They do not correct wrong forces, wrong parameters, missing physics, inaccurate initial conditions, roundoff, or coding mistakes.</p>",
    "heading": "Misconception 9: \"Smaller numerical steps guarantee truth.\"",
    "kind": "alert"
   },
   {
    "body": "<p>No. The vector numerator has magnitude <i>r</i>, so <i>|-μ</i><b><i>r</i></b><i>/r<sup>3</sup>|=μ/r<sup>2</sup></i>.</p>",
    "heading": "Misconception 10: \"The r3 component denominator describes an inverse-cube force.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Fixing the Sun is a useful approximation when its response is neglected. In the full two- or many-body problem, all masses move about the system barycenter.</p>",
    "heading": "Misconception 11: \"The Sun must be fixed.\"",
    "kind": "alert"
   },
   {
    "body": "<p>The dots and connecting segments are numerical samples. The intended model has a smooth trajectory; the polygon approaches it as the method converges.</p>",
    "heading": "Misconception 12: \"A discrete orbit polygon is the physical path.\"",
    "kind": "alert"
   },
   {
    "body": "<ul><li>In an inertial frame, net external force equals the time derivative of momentum:</li></ul><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=\\frac{d\\mathbf p}{dt}</span><ul><li>For a constant-mass, nonrelativistic particle, <b><i>p</i></b><i>=m</i><b><i>v</i></b> and</li></ul><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=m\\mathbf a</span><ul><li>Speed is <i>|</i><b><i>v</i></b><i>|</i>; velocity includes direction.</li><li>Cartesian vector dynamics is equivalent to three component equations:</li></ul><span class=\"fl-display\">F_q=m\\frac{d^2q}{dt^2},\\quad q\\in\\{x,y,z\\}</span><ul><li>Force laws are empirical models with domains of validity. Newton's law alone does not catalog the forces.</li><li>A dynamical equation plus initial position and velocity defines an initial-value problem.</li><li>Forward Euler advances with beginning-of-step slopes. It is simple but often poor for conservative oscillations and orbits.</li><li>A staggered half-step velocity method better centers the updates and is second order for smooth position-dependent acceleration.</li><li>Inverse-square gravity becomes</li></ul><span class=\"fl-display\">\\mathbf a=-\\mu\\mathbf r/r^3,\\quad \\mu=GM</span><ul><li>Numerical trajectories require convergence tests, invariant checks, dimensional checks, and model validation.</li><li>The <i>N</i>-body equations sum the gravitational contribution of every other body, evaluated at synchronized times.</li><li>Modern ephemerides preserve Newton's predictive architecture but use richer dynamics, relativistic conventions, fitted observations, and advanced numerical methods.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf p=m\\mathbf v,\\quad \\mathbf F_{\\mathrm{net}}=\\frac{d\\mathbf p}{dt}</span><p>For constant mass:</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=m\\mathbf a</span>",
    "heading": "Momentum and force"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf v=\\frac{d\\mathbf r}{dt},\\quad \\mathbf a=\\frac{d\\mathbf v}{dt}=\\frac{d^2\\mathbf r}{dt^2}</span><span class=\"fl-display\">v=|\\mathbf v|=\\sqrt{v_x^2+v_y^2+v_z^2}</span><span class=\"fl-display\">\\Delta \\mathbf r\\approx\\mathbf v\\Delta t,\\quad \\Delta \\mathbf v\\approx\\mathbf a\\Delta t</span>",
    "heading": "Kinematics"
   },
   {
    "body": "<span class=\"fl-display\">F_x=ma_x,\\quad F_y=ma_y,\\quad F_z=ma_z</span><span class=\"fl-display\">F_x=F\\cos\\alpha,\\quad F_y=F\\cos\\beta,\\quad F_z=F\\cos\\gamma</span>",
    "heading": "Components"
   },
   {
    "body": "<span class=\"fl-display\">a_r=\\frac{v^2}R,\\quad F_r=m\\frac{v^2}R</span>",
    "heading": "Circular motion"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf W=m\\mathbf g</span><p>With <i>+y</i> upward:</p><span class=\"fl-display\">v_y=v_{0y}-gt,\\quad y=y_0+v_{0y}t-\\frac12gt^2</span>",
    "heading": "Constant gravity"
   },
   {
    "body": "<span class=\"fl-display\">F_x=-kx,\\quad x''=-\\omega^2x,\\quad \\omega=\\sqrt{k/m},\\quad T=2\\pi/\\omega</span><span class=\"fl-display\">x(t)=x_0\\cos\\omega t+\\frac{v_0}\\omega\\sin\\omega t</span>",
    "heading": "Ideal spring"
   },
   {
    "body": "<span class=\"fl-display\">x_{n+1}=x_n+v_n\\Delta t</span><span class=\"fl-display\">v_{n+1}=v_n+a_n\\Delta t</span>",
    "heading": "Forward Euler"
   },
   {
    "body": "<span class=\"fl-display\">v_{1/2}=v_0+\\frac12a_0\\Delta t</span><span class=\"fl-display\">x_{n+1}=x_n+v_{n+1/2}\\Delta t</span><span class=\"fl-display\">v_{n+1/2}=v_{n-1/2}+a_n\\Delta t</span>",
    "heading": "Staggered half-step method"
   },
   {
    "body": "<span class=\"fl-display\">\\mu=GM,\\quad r=\\sqrt{x^2+y^2+z^2}</span><span class=\"fl-display\">\\mathbf a=-\\frac\\mu{r^3}\\mathbf r</span><span class=\"fl-display\">a_x=-\\frac{\\mu x}{r^3},\\quad a_y=-\\frac{\\mu y}{r^3},\\quad a_z=-\\frac{\\mu z}{r^3}</span>",
    "heading": "Central gravity"
   },
   {
    "body": "<span class=\"fl-display\">v_c=\\sqrt{\\frac\\mu r},\\quad T=2\\pi\\sqrt{\\frac{r^3}\\mu}</span><span class=\"fl-display\">\\varepsilon=\\frac12v^2-\\frac\\mu r,\\quad \\varepsilon=-\\frac\\mu{2a}\\quad\\text{for a bound ellipse}</span>",
    "heading": "Circular orbit and energy"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf a_i=-G\\sum_{j\\ne i}m_j\\frac{\\mathbf r_i-\\mathbf r_j}{|\\mathbf r_i-\\mathbf r_j|^3}</span>",
    "heading": "N-body acceleration"
   },
   {
    "body": "<p><b>Acceleration:</b> Time derivative of velocity; a vector with SI unit <i>m s<sup>−2</sup></i>.</p><p><b>Adaptive step:</b> A numerical time step adjusted according to an error or dynamics estimate.</p><p><b>Angular momentum:</b> For a particle, <b><i>L</i></b><i>=</i><b><i>r</i></b><i>×</i><b><i>p</i></b>; conserved for a central force about the center.</p><p><b>Cartesian components:</b> Signed projections of a vector on mutually perpendicular coordinate axes.</p><p><b>Central force:</b> A force directed along the line joining a particle to a fixed center.</p><p><b>Centripetal acceleration:</b> Inward acceleration <i>v<sup>2</sup>/R</i> for instantaneous circular motion.</p><p><b>Component coupling:</b> Dependence of one component's acceleration on multiple position or velocity components.</p><p><b>Convergence:</b> Approach of numerical results to a stable limit as resolution is increased.</p><p><b>Direction cosine:</b> Cosine of the angle between a vector and a coordinate axis.</p><p><b>Displacement:</b> Vector change in position, <i>Δ</i><b><i>r</i></b>.</p><p><b>Dynamical equation:</b> Equation connecting a motion derivative to an interaction law.</p><p><b>Ephemeris:</b> A calculated table or data set of celestial positions and related quantities versus time.</p><p><b>Equilibrium:</b> State or position where the net force vanishes.</p><p><b>Force law:</b> Empirical or theoretical relation specifying an interaction's force from state variables and parameters.</p><p><b>Forward Euler method:</b> First-order update using derivatives at the beginning of each time step.</p><p><b>Free-body diagram:</b> Diagram isolating a system and showing external forces acting on it.</p><p><b>Global error:</b> Accumulated numerical error at a fixed final time after many steps.</p><p><b>Half-step velocity:</b> Velocity stored at a time midway between consecutive position times.</p><p><b>Inertial frame:</b> Reference frame in which an isolated particle moves at constant velocity.</p><p><b>Initial condition:</b> State data at a starting time used to select one solution of a differential equation.</p><p><b>Inverse-square law:</b> Interaction whose magnitude varies as <i>1/r<sup>2</sup></i>.</p><p><b>Kinematics:</b> Description of motion without specifying its physical cause.</p><p><b>Leapfrog method:</b> Staggered numerical integration scheme in which positions and velocities advance at interleaved times.</p><p><b>Local truncation error:</b> Error introduced in one numerical step when starting from the exact state.</p><p><b>Mass:</b> Inertial parameter relating net force and acceleration in Newtonian dynamics; SI unit kilogram.</p><p><b>Model error:</b> Difference caused by an inadequate physical model, distinct from numerical error.</p><p><b>Momentum:</b> Vector <b><i>p</i></b><i>=m</i><b><i>v</i></b> in nonrelativistic constant-mass particle mechanics.</p><p><b>Net force:</b> Vector sum of all external forces acting on the chosen system.</p><p><b>Newton:</b> SI unit of force; <i>1 N=1 kg m s<sup>−2</sup></i>.</p><p><b>Numerical invariant:</b> Quantity expected to remain constant in the modeled system and monitored as a diagnostic.</p><p><b>Orbit:</b> Trajectory under a central or multi-body force; in real perturbed systems it need not repeat exactly.</p><p><b>Path length:</b> Scalar distance accumulated along a trajectory.</p><p><b>Phase space:</b> Space of positions and momenta or velocities; one point represents a complete state.</p><p><b>Position vector:</b> Vector locating an object relative to an origin.</p><p><b>Restoring force:</b> Force directed toward equilibrium, such as <i>-kx</i>.</p><p><b>Semimajor axis:</b> Half the longest diameter of an ellipse; determines Keplerian orbital energy and period.</p><p><b>Speed:</b> Nonnegative magnitude of velocity.</p><p><b>Stability:</b> Property that numerical errors do not grow uncontrollably under specified conditions.</p><p><b>State:</b> Minimum variables needed to advance a model, commonly position and velocity.</p><p><b>Time step:</b> Finite interval <i>Δ t</i> used in numerical advancement.</p><p><b>Trajectory:</b> Position as a function of time.</p><p><b>Velocity:</b> Time derivative of position; a vector.</p><p><b>Weight:</b> Gravitational force on a body, not its mass.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
