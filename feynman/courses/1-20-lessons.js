Feynman.add('1-20', 'lessons', [
 {
  "id": "1",
  "title": "Torques in three dimensions",
  "page": 5,
  "groups": [
   {
    "body": "<p>Let force <b><i>F</i></b><i>=(F<sub>x</sub>,F<sub>y</sub>,F<sub>z</sub>)</i> act at position <b><i>r</i></b><i>=(x,y,z)</i> relative to origin <i>O</i>. Looking along the <i>+z</i>-axis, the familiar signed planar torque is</p><span class=\"fl-display\">\\tau_z=xF_y-yF_x</span><p>Looking along <i>+x</i>, the relevant plane is <i>yz</i>:</p><span class=\"fl-display\">\\tau_x=yF_z-zF_y</span><p>Looking along <i>+y</i>, a right-handed cyclic ordering gives</p><span class=\"fl-display\">\\tau_y=zF_x-xF_z</span><p>Together,</p><span class=\"fl-display\">\\boldsymbol\\tau=(yF_z-zF_y,zF_x-xF_z,xF_y-yF_x)</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-20T-06-14.webp\" alt=\"r · F tau Torque r x F is perpendicular to the plane of r and F\"></button><figcaption>A force and lever arm project into three coordinate planes; show all right-handed torque components and signs.</figcaption></figure><p>The middle sign is a common source of error. The cyclic sequence <i>x→ y→ z→ x</i> is positive:</p><span class=\"fl-display\">\\tau_x=yF_z-zF_y,\\quad \\tau_y=zF_x-xF_z,\\quad \\tau_z=xF_y-yF_x</span>",
    "heading": "Three planar moments become one object",
    "major": true
   },
   {
    "body": "<p>It is not enough to place three numbers in a column and call them a vector. Their components must transform appropriately when the coordinate axes are rotated.</p><p>Consider a rotation of the coordinate axes through angle <i>φ</i> about <i>z</i>:</p><span class=\"fl-display\">x'=x\\cos\\phi+y\\sin\\phi,\\quad y'=-x\\sin\\phi+y\\cos\\phi</span><p>and the same relations for force components. Compute</p><span class=\"fl-display\">\\tau'_z=x'F'_y-y'F'_x</span><p>After substitution, terms proportional to <i>sinφcosφ</i> cancel and <i>cos<sup>2</sup>φ+sin<sup>2</sup>φ=1</i>, leaving</p><span class=\"fl-display\">\\tau'_z=\\tau_z</span><p>This is correct because the rotation leaves the <i>z</i>-axis itself unchanged. The other two components mix:</p><span class=\"fl-display\">\\tau'_x=\\tau_x\\cos\\phi+\\tau_y\\sin\\phi</span><span class=\"fl-display\">\\tau'_y=-\\tau_x\\sin\\phi+\\tau_y\\cos\\phi</span><p>They transform exactly like the components of a vector under this proper rotation. Similar checks about other axes establish the full result.</p><p>The construction is right-handed. Reverse the handedness of the coordinate system and the sign relationships change. This is why torque direction is tied to an oriented axis, not merely a line.</p>",
    "heading": "Why the components transform like a vector",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A force <span class=\"fl-inline\">\\mathbf F=(4,-2,5)\\,\\mathrm N</span> acts at <span class=\"fl-inline\">\\mathbf r=(3,1,-2)\\,\\mathrm m</span> relative to the origin. Find the torque, including its direction and magnitude.</p><p><b>Solution.</b> The <span class=\"fl-inline\">x</span> component is the signed moment in the <span class=\"fl-inline\">yz</span> plane. Use <span class=\"fl-inline\">yF_z-zF_y</span> and keep the two negative factors in the second product,</p><span class=\"fl-display\">\\tau_x=(1)(5)-(-2)(-2)=1\\ \\mathrm{N\\,m}</span><p>For the <span class=\"fl-inline\">y</span> component use the cyclic pair <span class=\"fl-inline\">(z,x)</span>, which puts <span class=\"fl-inline\">zF_x</span> first,</p><span class=\"fl-display\">\\tau_y=(-2)(4)-(3)(5)=-23\\ \\mathrm{N\\,m}</span><p>Finally take the moment in the <span class=\"fl-inline\">xy</span> plane,</p><span class=\"fl-display\">\\tau_z=(3)(-2)-(1)(4)=-10\\ \\mathrm{N\\,m}</span><p>The result is <span class=\"fl-inline\">\\boldsymbol\\tau=(1,-23,-10)\\,\\mathrm{N\\,m}</span>, with magnitude <span class=\"fl-inline\">\\sqrt{1+529+100}\\,\\mathrm{N\\,m}\\simeq25.1\\,\\mathrm{N\\,m}</span>. The component sums <span class=\"fl-inline\">3-23+20=0</span> and <span class=\"fl-inline\">4+46-50=0</span> verify perpendicularity to <span class=\"fl-inline\">\\mathbf r</span> and <span class=\"fl-inline\">\\mathbf F</span>. The negative <span class=\"fl-inline\">z</span> moment also follows from the two clockwise contributions as seen from <span class=\"fl-inline\">+z</span>.</p>",
    "heading": "Worked example 1 - Torque components",
    "kind": "example"
   },
   {
    "body": "<p>Position, velocity, momentum, and force are polar vectors: under spatial inversion <b><i>r</i></b><i>→-</i><b><i>r</i></b>, their components reverse. Torque and angular momentum are cross products of two polar vectors. Under inversion both factors reverse:</p><span class=\"fl-display\">(-\\mathbf r)\\times(-\\mathbf F)=\\mathbf r\\times\\mathbf F</span><p>Torque therefore does not reverse under inversion. It is an <b>axial vector</b> or <b>pseudovector</b>. Under proper rotations it transforms like an ordinary vector, which is all most mechanics calculations require. Under reflections, its behavior differs from a polar vector.</p><p>The right-hand rule encodes orientation: curl fingers from <b><i>r</i></b> toward the tangential component of <b><i>F</i></b>; thumb gives <b><i>τ</i></b>. The rule is not an additional force law. It is a mnemonic for the orientation convention embedded in the cross product.</p>",
    "heading": "Axial vectors and reflections",
    "major": true
   },
   {
    "body": "<p>If both <b><i>r</i></b> and <b><i>F</i></b> reverse under inversion, why does torque not reverse?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p><b>Answer:</b> The cross product is bilinear. Two minus signs cancel, so an axial vector is unchanged by inversion even though each polar input reverses.</p>"
   },
   {
    "body": "<p>Shift the origin by <span class=\"fl-inline\">\\mathbf a</span> without moving any forces. Each application point now has lever arm <span class=\"fl-inline\">\\mathbf r_i'=\\mathbf r_i-\\mathbf a</span>. Summing and collecting the terms independent of the force positions gives</p><span class=\"fl-display\">\\boldsymbol\\tau'=\\sum_i(\\mathbf r_i-\\mathbf a)\\times\\mathbf F_i=\\boldsymbol\\tau-\\mathbf a\\times\\mathbf F_{\\mathrm{net}}</span><p><b>One shift versus all shifts.</b> Moving the origin parallel to the resultant leaves the moment unchanged. If the resultant is nonzero, a perpendicular shift changes the moment. Only a zero resultant makes the moment independent of every translation.</p><p>A couple consists of equal opposite forces <span class=\"fl-inline\">\\mathbf F</span> and <span class=\"fl-inline\">-\\mathbf F</span> acting on distinct parallel lines. Their moment is</p><span class=\"fl-display\">\\boldsymbol\\tau=(\\mathbf r_1-\\mathbf r_2)\\times\\mathbf F.</span><p>It depends on the separation of the lines and points normal to their plane. This torque can be specified without choosing a particular origin.</p>",
    "heading": "Origin dependence and couples in space",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A force <span class=\"fl-inline\">\\mathbf F=(0,10,0)\\,\\mathrm N</span> acts at <span class=\"fl-inline\">(0,0,0.20)\\,\\mathrm m</span>. The opposite force acts at the origin. Find the torque about the origin and then about the midpoint between the application points.</p><p><b>Solution.</b> At the origin the second force has zero lever arm. The first gives</p><span class=\"fl-display\">\\boldsymbol\\tau=(0,0,0.20)\\times(0,10,0)=(-2.0,0,0)\\ \\mathrm{N\\,m}</span><p>At the midpoint the upper arm is <span class=\"fl-inline\">+0.10\\hat{\\mathbf z}\\,\\mathrm m</span> and the lower arm is <span class=\"fl-inline\">-0.10\\hat{\\mathbf z}\\,\\mathrm m</span>. The lower force also reverses, so both torques point along <span class=\"fl-inline\">-x</span>,</p><span class=\"fl-display\">\\tau_x=-(0.10)(10)-(0.10)(10)=-2.0\\,\\mathrm{N\\,m}.</span><p>The same total results from two different splits between the individual moments. This is the origin independence expected for a pure couple.</p>",
    "heading": "Worked example 2 - A spatial force couple",
    "kind": "example"
   },
   {
    "body": "<p>For a rigid body at rest in an inertial frame,</p><span class=\"fl-display\">\\sum\\mathbf F=\\mathbf0,\\quad \\sum\\boldsymbol\\tau_O=\\mathbf0</span><p>These are six scalar conditions: three force components and three torque components. If force balance holds, torque balance is origin-independent. In constrained structures, some reaction components may be eliminated by taking torque about points or axes through their lines of action.</p><p>Spatial equilibrium requires a complete force model. A ball-and-socket joint can exert three force components but ideally no couple. A fixed support can exert force and torque components. Replacing one support model by another changes the unknowns and potentially the solvability.</p>",
    "heading": "Three-dimensional equilibrium",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A cable pulls along a line through the origin with <span class=\"fl-inline\">\\mathbf F=(12,5,-4)\\,\\mathrm N</span>. Find its moment about the origin and about a second point <span class=\"fl-inline\">0.50\\,\\mathrm m</span> along <span class=\"fl-inline\">+z</span>.</p><p><b>Solution.</b> About the origin the force and lever arm are collinear, so <span class=\"fl-inline\">\\boldsymbol\\tau_O=\\mathbf0</span>. About the second point the new lever arm to the old origin is <span class=\"fl-inline\">-\\mathbf a=(0,0,-0.50)\\,\\mathrm m</span>. The force has the same line of action, so evaluate the moment using this convenient point,</p><span class=\"fl-display\">\\begin{aligned}\\boldsymbol\\tau_{O'}&amp;=-\\mathbf a\\times\\mathbf F\\\\&amp;=(2.5,-6.0,0)\\,\\mathrm{N\\,m}.\\end{aligned}</span><p>The force component along <span class=\"fl-inline\">z</span> makes no contribution here. The horizontal force magnitude is <span class=\"fl-inline\">13\\,\\mathrm N</span>, and <span class=\"fl-inline\">0.50(13)=6.5\\,\\mathrm{N\\,m}</span> agrees with the magnitude of the cross product.</p>",
    "heading": "Worked example 3 - Force through the origin",
    "kind": "example"
   },
   {
    "heading": "Worked example - Can the entire torque be removed by moving the origin?",
    "kind": "example",
    "body": "<p><b>Problem.</b> A distributed load has net force <span class=\"fl-inline\">(0,0,10)\\,\\mathrm N</span> and torque <span class=\"fl-inline\">(0,-20,6)\\,\\mathrm{N\\,m}</span> about <span class=\"fl-inline\">O</span>. Find a shift that minimizes the torque magnitude. Can any shift make the torque vanish?</p><p><b>Solution.</b> For a shift <span class=\"fl-inline\">\\mathbf a=(a_x,a_y,a_z)</span> in meters, <span class=\"fl-inline\">\\mathbf a\\times\\mathbf F=(10a_y,-10a_x,0)</span> in newton meters. The shifted moment is</p><span class=\"fl-display\">\\boldsymbol\\tau'=(-10a_y,-20+10a_x,6)\\,\\mathrm{N\\,m}.</span><p>Set <span class=\"fl-inline\">a_y=0</span> and <span class=\"fl-inline\">a_x=2.0</span> to remove both horizontal entries. Any <span class=\"fl-inline\">a_z</span> works. The smallest possible magnitude is <b>6 N m</b>, a couple along the force direction.</p><p>The reason is geometric. The correction <span class=\"fl-inline\">\\mathbf a\\times\\mathbf F</span> is perpendicular to <span class=\"fl-inline\">\\mathbf F</span>, so it cannot alter the component of torque along <span class=\"fl-inline\">\\mathbf F</span>.</p>"
   },
   {
    "heading": "Self-check · Representing the load by one force",
    "kind": "check",
    "body": "<p>Change the torque about <span class=\"fl-inline\">O</span> to <span class=\"fl-inline\">(0,-20,0)\\,\\mathrm{N\\,m}</span> without changing the net force. Can a single force now reproduce the given force and torque? Where would its line of action be?</p>",
    "answer": "<p>Yes. A <span class=\"fl-inline\">10\\,\\mathrm N</span> force parallel to <span class=\"fl-inline\">+z</span> through <span class=\"fl-inline\">(2,0,0)\\,\\mathrm m</span> gives <span class=\"fl-inline\">(2,0,0)\\times(0,0,10)=(0,-20,0)</span> in newton meters. Every point on the line <span class=\"fl-inline\">x=2\\,\\mathrm m</span>, <span class=\"fl-inline\">y=0</span> gives the same moment.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The rotation equations using cross products",
  "page": 9,
  "groups": [
   {
    "body": "<p>The magnitude of a cross product is</p><span class=\"fl-display\">|\\mathbf A\\times\\mathbf B|=AB\\sin\\phi</span><p>where <i>φ</i> is the smaller angle from <b><i>A</i></b> to <b><i>B</i></b>. Its direction is perpendicular to their plane by the right-hand rule. It is anticommutative:</p><span class=\"fl-display\">\\mathbf A\\times\\mathbf B=-\\mathbf B\\times\\mathbf A</span><p>It distributes over addition and is bilinear in scalar multiplication. Parallel vectors have zero cross product. Perpendicular vectors maximize its magnitude.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-20T-10-16.webp\" alt=\"A · B · A x B · The right-hand rule fixes cross-product direction\"></button><figcaption>Two vectors form a parallelogram; show its right-hand normal, component projections, and reversal when order is swapped.</figcaption></figure>",
    "heading": "Cross-product geometry",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">\\mathbf A=(2,-1,3)</span> and <span class=\"fl-inline\">\\mathbf B=(1,4,-2)</span>, find <span class=\"fl-inline\">\\mathbf A\\times\\mathbf B</span>, check its direction and reverse the order.</p><p><b>Solution.</b> Start with the <span class=\"fl-inline\">x</span> component <span class=\"fl-inline\">A_yB_z-A_zB_y</span>. Advance the indices cyclically to get the other components. In particular the <span class=\"fl-inline\">y</span> component begins with <span class=\"fl-inline\">A_zB_x</span>, so its sign depends on keeping this order.</p><span class=\"fl-display\">\\mathbf A\\times\\mathbf B=((-1)(-2)-3(4),\\,3(1)-2(-2),\\,2(4)-(-1)(1))=(-10,7,9)</span><p>Check perpendicularity by taking two dot products.</p><span class=\"fl-display\">\\begin{aligned}(-10,7,9)\\cdot\\mathbf A&amp;=-20-7+27=0,\\\\(-10,7,9)\\cdot\\mathbf B&amp;=-10+28-18=0.\\end{aligned}</span><p>These tests alone cannot distinguish the two opposite normals. The order fixes the sign. Interchanging the vectors reverses every difference of products, giving <span class=\"fl-inline\">(10,-7,-9)</span>.</p>",
    "heading": "Worked example 4 - Cross product by components and geometry",
    "kind": "example"
   },
   {
    "body": "<p>The component formulas are compressed by</p><span class=\"fl-display\">\\boldsymbol\\tau=\\mathbf r\\times\\mathbf F</span><span class=\"fl-display\">\\mathbf L=\\mathbf r\\times\\mathbf p</span><p>Both require a specified origin. Magnitudes are <i>rF<sub>⊥</sub>=Fℓ</i> and <i>rp<sub>⊥</sub>=pℓ<sub>p</sub></i>, respectively.</p><p>For many particles,</p><span class=\"fl-display\">\\mathbf L_O=\\sum_i\\mathbf r_i\\times\\mathbf p_i,\\quad \\boldsymbol\\tau_O^{\\mathrm{ext}}=\\sum_i\\mathbf r_i\\times\\mathbf F_i^{\\mathrm{ext}}</span><p>Internal central force pairs cancel in total torque. In more complete field theories, fields may carry angular momentum, so the system boundary must include all relevant carriers.</p>",
    "heading": "Torque and angular momentum",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">2.0\\,\\mathrm{kg}</span> particle at <span class=\"fl-inline\">\\mathbf r=(1,2,-1)\\,\\mathrm m</span> has velocity <span class=\"fl-inline\">\\mathbf v=(3,-1,4)\\,\\mathrm{m/s}</span>. Find its angular momentum about the origin.</p><p><b>Solution.</b> Multiply by the mass first to get <span class=\"fl-inline\">\\mathbf p=(6,-2,8)\\,\\mathrm{kg\\,m/s}</span>. In the <span class=\"fl-inline\">yz</span> projection, <span class=\"fl-inline\">L_x=2(8)-(-1)(-2)=14</span> in SI units. Cycling the indices gives <span class=\"fl-inline\">L_y=(-1)(6)-1(8)=-14</span> and <span class=\"fl-inline\">L_z=1(-2)-2(6)=-14</span>. Thus</p><span class=\"fl-display\">\\mathbf L=\\mathbf r\\times\\mathbf p=(14,-14,-14)\\ \\mathrm{kg\\,m^2\\,s^{-1}}</span><p>The result passes both perpendicularity checks. In the dot product with <span class=\"fl-inline\">\\mathbf r</span> the terms are <span class=\"fl-inline\">14-28+14=0</span>. With <span class=\"fl-inline\">\\mathbf p</span> they are <span class=\"fl-inline\">84+28-112=0</span>. Shifting the origin would change the lever arm and generally the angular momentum.</p>",
    "heading": "Worked example 5 - Angular momentum of a particle",
    "kind": "example"
   },
   {
    "body": "<p>About a fixed inertial origin, both the lever arm and the momentum can change. Apply the product rule without changing the order of the cross products,</p><span class=\"fl-display\">\\frac{d\\mathbf L}{dt}=\\frac d{dt}(\\mathbf r\\times\\mathbf p)=\\mathbf v\\times\\mathbf p+\\mathbf r\\times\\frac{d\\mathbf p}{dt}</span><p>For a Newtonian particle <span class=\"fl-inline\">\\mathbf p=m\\mathbf v</span>, so the first term vanishes. Newton’s second law replaces <span class=\"fl-inline\">d\\mathbf p/dt</span> by the net force in the remaining term,</p><span class=\"fl-display\">\\frac{d\\mathbf L}{dt}=\\mathbf r\\times\\mathbf F=\\boldsymbol\\tau</span><p>To extend this to particles with central pair forces, let <span class=\"fl-inline\">\\mathbf F_{ij}</span> be the force on <span class=\"fl-inline\">i</span> from <span class=\"fl-inline\">j</span>. Equal and opposite pair forces contribute a combined moment</p><span class=\"fl-display\">(\\mathbf r_i-\\mathbf r_j)\\times\\mathbf F_{ij}=\\mathbf0,</span><p>since the separation and the central force are collinear. The total then obeys</p><span class=\"fl-display\">\\frac{d\\mathbf L_O}{dt}=\\boldsymbol\\tau_O^{\\mathrm{ext}}</span><p>For interactions that store angular momentum in fields, include those fields in the balance. A perpendicular torque can turn the total angular momentum with no instantaneous change of length, while a parallel component changes the length.</p>",
    "heading": "Deriving the torque law",
    "major": true
   },
   {
    "body": "<p>If <span class=\"fl-inline\">\\boldsymbol\\tau\\cdot\\mathbf L=0</span>, can a nonzero angular momentum vector still change?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p>Yes. Use <span class=\"fl-inline\">\\boldsymbol\\tau=d\\mathbf L/dt</span> to differentiate the squared magnitude.</p><span class=\"fl-display\">\\frac{d}{dt}|\\mathbf L|^2=2\\mathbf L\\cdot\\boldsymbol\\tau=0.</span><p>A perpendicular torque can turn <span class=\"fl-inline\">\\mathbf L</span> without changing its length. If the condition holds only at one instant, the conclusion about its length is also instantaneous.</p>"
   },
   {
    "body": "<p>In time <span class=\"fl-inline\">dt</span> a rigid body turns through the small rotation <span class=\"fl-inline\">d\\boldsymbol\\theta=\\boldsymbol\\omega\\,dt</span>. For a point measured from a fixed pivot, <span class=\"fl-inline\">d\\mathbf r=d\\boldsymbol\\theta\\times\\mathbf r</span>. Dividing by <span class=\"fl-inline\">dt</span> gives</p><span class=\"fl-display\">\\mathbf v=\\boldsymbol\\omega\\times\\mathbf r</span><p>Only the component <span class=\"fl-inline\">\\mathbf r_\\perp</span> perpendicular to the rotation axis contributes. The speed is <span class=\"fl-inline\">\\omega r_\\perp</span> and the velocity is tangent to the instantaneous circle.</p><p><b>Constant angular velocity.</b> Differentiate once more, holding <span class=\"fl-inline\">\\boldsymbol\\omega</span> fixed in the inertial frame, and substitute the velocity again,</p><span class=\"fl-display\">\\mathbf a=\\boldsymbol\\omega\\times(\\boldsymbol\\omega\\times\\mathbf r)</span><p>Expanding the triple product cancels the part along the axis,</p><span class=\"fl-display\">\\boldsymbol\\omega(\\boldsymbol\\omega\\cdot\\mathbf r)-\\omega^2\\mathbf r=-\\omega^2\\mathbf r_\\perp.</span><p>This inward acceleration vanishes on the axis. If <span class=\"fl-inline\">\\boldsymbol\\omega</span> changes, the product rule adds a term from the changing rate or direction of rotation,</p><span class=\"fl-display\">\\mathbf a=\\dot{\\boldsymbol\\omega}\\times\\mathbf r+\\boldsymbol\\omega\\times(\\boldsymbol\\omega\\times\\mathbf r)</span><p>For an origin that translates with the body, these are the relative velocities and accelerations. Add the origin’s own velocity or acceleration to obtain the laboratory values.</p>",
    "heading": "Angular velocity as a vector",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A body rotates about a fixed <span class=\"fl-inline\">z</span> axis with <span class=\"fl-inline\">\\boldsymbol\\omega=(0,0,5)\\,\\mathrm{rad/s}</span>. A point is at <span class=\"fl-inline\">\\mathbf r=(0.30,0.40,0.20)\\,\\mathrm m</span>. Find its velocity and, if the rotation rate stays constant, its acceleration.</p><p><b>Solution.</b> The only nonzero angular-velocity component is <span class=\"fl-inline\">\\omega_z</span>. The cross product reduces to <span class=\"fl-inline\">v_x=-5y</span>, <span class=\"fl-inline\">v_y=5x</span> and <span class=\"fl-inline\">v_z=0</span> in SI units,</p><span class=\"fl-display\">\\mathbf v=\\boldsymbol\\omega\\times\\mathbf r=(-2.0,1.5,0)\\ \\mathrm{m\\,s^{-1}}</span><p>The axis distance is <span class=\"fl-inline\">\\sqrt{0.30^2+0.40^2}\\,\\mathrm m=0.50\\,\\mathrm m</span>, so the speed is <span class=\"fl-inline\">5(0.50)=2.5\\,\\mathrm{m/s}</span>. The <span class=\"fl-inline\">0.20\\,\\mathrm m</span> axial offset has no effect. Cross the velocity once more with <span class=\"fl-inline\">\\boldsymbol\\omega</span>,</p><span class=\"fl-display\">\\mathbf a=(-7.5,-10.0,0)\\,\\mathrm{m/s^2}.</span><p>The magnitude <span class=\"fl-inline\">12.5\\,\\mathrm{m/s^2}</span> agrees with <span class=\"fl-inline\">v^2/r_\\perp</span> and the direction is opposite the horizontal radius.</p>",
    "heading": "Worked example 6 - Velocity from a spatial angular velocity",
    "kind": "example"
   },
   {
    "body": "<p>A force at <span class=\"fl-inline\">\\mathbf r</span> acts through the small displacement <span class=\"fl-inline\">d\\boldsymbol\\theta\\times\\mathbf r</span> during rotation about a fixed point. A cyclic permutation of the scalar triple product gives</p><span class=\"fl-display\">\\mathbf F\\cdot(d\\boldsymbol\\theta\\times\\mathbf r)=(\\mathbf r\\times\\mathbf F)\\cdot d\\boldsymbol\\theta.</span><p>Summing this work over all forces replaces the individual moments by the total torque,</p><span class=\"fl-display\">dW=\\boldsymbol\\tau\\cdot d\\boldsymbol\\theta</span><p>Divide by time and use <span class=\"fl-inline\">\\boldsymbol\\omega=d\\boldsymbol\\theta/dt</span>,</p><span class=\"fl-display\">P=\\boldsymbol\\tau\\cdot \\boldsymbol\\omega</span><p>The component along the rotation supplies power. An opposing torque removes kinetic energy. A perpendicular torque can change angular momentum with zero instantaneous rotational power.</p>",
    "heading": "Work and power in vector form",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A fixed-point rotor has <span class=\"fl-inline\">\\boldsymbol\\omega=(0,0,100)\\,\\mathrm{rad/s}</span> and an applied torque <span class=\"fl-inline\">(3,4,2)\\,\\mathrm{N\\,m}</span>. Find its instantaneous power and the size of the torque component that supplies none.</p><p><b>Solution.</b> The dot product selects only the <span class=\"fl-inline\">z</span> term. The first two angular-velocity components vanish, giving <span class=\"fl-inline\">3(0)+4(0)+2(100)</span> in watts,</p><span class=\"fl-display\">P=\\boldsymbol\\tau\\cdot \\boldsymbol\\omega=200\\ \\mathrm W</span><p>The unused transverse torque has magnitude <span class=\"fl-inline\">\\sqrt{3^2+4^2}=5\\,\\mathrm{N\\,m}</span>. Although larger than the axial torque, this part contributes no power at that instant. It can still alter the direction of angular momentum.</p>",
    "heading": "Worked example 7 - Power from a tilted torque",
    "kind": "example"
   },
   {
    "body": "<p>A vector <b><i>A</i></b> of constant magnitude rotating with angular velocity <b><i>Ω</i></b> satisfies</p><span class=\"fl-display\">\\left(\\frac{d\\mathbf A}{dt}\\right)_{\\mathrm{inertial}}=\\boldsymbol\\Omega\\times\\mathbf A</span><p>when its change is solely due to rotation. This relation follows from the infinitesimal displacement <i>d</i><b><i>A</i></b><i>=d</i><b><i>θ</i></b><i>×</i><b><i>A</i></b>, with <i>d</i><b><i>θ</i></b><i>=</i><b><i>Ω</i></b> <i>dt</i>.</p><p>It is the bridge to gyroscopes. If <b><i>L</i></b> rotates around a vertical axis with angular velocity <b><i>Ω</i></b>, then</p><span class=\"fl-display\">\\boldsymbol\\tau=\\frac{d\\mathbf L}{dt}=\\boldsymbol\\Omega\\times\\mathbf L</span><p>The equation specifies directions as well as magnitudes.</p>",
    "heading": "Time-dependent rotating directions",
    "major": true
   },
   {
    "body": "<p>Let a coordinate frame rotate with angular velocity <b><i>ω</i></b><i><sub>f</sub></i> relative to an inertial frame, and let <b><i>v</i></b><i><sub>R</sub></i> be a particle's velocity measured in that rotating frame. The Coriolis contribution to the particle's <b>inertial acceleration</b> is</p><span class=\"fl-display\">\\mathbf a_{\\mathrm{Cor},I}=2\\boldsymbol\\omega_f\\times\\mathbf v_R</span><p>When Newton's second law is instead written entirely in rotating-frame variables, that acceleration term moves to the force side. The resulting Coriolis pseudo force is therefore</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{Cor}}=-2m\\boldsymbol\\omega_f\\times\\mathbf v_R=2m\\mathbf v_R\\times\\boldsymbol\\omega_f</span><p>Thus the form <i>2m</i><b><i>v</i></b><i><sub>R</sub>×</i><b><i>ω</i></b><i><sub>f</sub></i> names the <b>pseudo force in the rotating-frame equation</b>, not an additional physical interaction. The sign looks opposite when one instead names the corresponding term in inertial acceleration; stating the frame, the measured velocity, and the side of the equation removes the ambiguity.</p>",
    "heading": "Coriolis force and its sign convention"
   },
   {
    "body": "<p>Can a torque do zero instantaneous work and still have an observable effect?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Yes. If it is perpendicular to <b><i>ω</i></b>, its dot-product power is zero, yet it can change the direction of angular momentum and produce precession.</p>"
   },
   {
    "heading": "Self-check · Does a larger axial offset change the answer?",
    "kind": "check",
    "body": "<p>Move the material point in Example 6 from <span class=\"fl-inline\">z=0.20\\,\\mathrm m</span> to <span class=\"fl-inline\">z=0.80\\,\\mathrm m</span> with <span class=\"fl-inline\">x,y</span> unchanged. At the same constant rotation rate, how do the velocity and acceleration compare?</p>",
    "answer": "<p>The change in position is <span class=\"fl-inline\">0.60\\hat{\\mathbf z}\\,\\mathrm m</span>, parallel to <span class=\"fl-inline\">\\boldsymbol\\omega</span>. Its cross product with <span class=\"fl-inline\">\\boldsymbol\\omega</span> is zero, so the velocity is unchanged. Since <span class=\"fl-inline\">\\mathbf a=\\boldsymbol\\omega\\times\\mathbf v</span>, the acceleration is unchanged too. Both points trace circles of radius <span class=\"fl-inline\">0.50\\,\\mathrm m</span> at different heights.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The gyroscope",
  "page": 14,
  "groups": [
   {
    "body": "<p>A rider sits on a freely turning chair and holds a spinning wheel with its center on the swivel axis. At first the chair is still and the wheel’s angular momentum is horizontal. The total component along the vertical axis <span class=\"fl-inline\">z</span> is therefore zero.</p><p>Choose the wheel, chair and rider together. The hand torques are internal. When the bearing exerts negligible external torque about the vertical, the conserved quantity is</p><span class=\"fl-display\">L_{z,\\text{chair}+\\text{person}}+L_{z,\\text{wheel}}=\\text{constant}</span><p>Tilting the wheel’s angular momentum upward gives it a positive vertical component. The rider and chair acquire the opposite component. Returning the wheel to horizontal removes its vertical component and, in this ideal experiment, brings the chair back to zero angular velocity. The chair can finish facing a different direction.</p>",
    "heading": "The wheel-and-chair demonstration",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A wheel’s angular momentum has magnitude <span class=\"fl-inline\">12\\,\\mathrm{kg\\,m^2/s}</span> at the start and end of a turn from horizontal to vertically upward. The chair and rider start at rest and have vertical moment of inertia <span class=\"fl-inline\">I_c=4.0\\,\\mathrm{kg\\,m^2}</span> excluding the wheel. Find their final angular velocity.</p><p><b>Solution.</b> Take upward as positive. The wheel’s vertical component grows from zero to <span class=\"fl-inline\">+12\\,\\mathrm{kg\\,m^2/s}</span>. With negligible external torque about the swivel axis, the final vertical momentum balance in SI units is</p><span class=\"fl-display\">I_c\\Omega_c+12=0</span><p>Solve for the chair’s angular velocity by dividing <span class=\"fl-inline\">-12\\,\\mathrm{kg\\,m^2/s}</span> by <span class=\"fl-inline\">I_c</span>,</p><span class=\"fl-display\">\\Omega_c=-3.0\\ \\mathrm{rad\\,s^{-1}}</span><p>An observer above the chair sees it turn clockwise. The chair gains <span class=\"fl-inline\">\\tfrac12 I_c\\Omega_c^2=18\\,\\mathrm J</span> of rotational energy. The rider does internal work while turning the wheel.</p>",
    "heading": "Worked example 8 - Chair recoil",
    "kind": "example"
   },
   {
    "body": "<p>A wheel spins rapidly with one end of its axle supported at a point pivot. Draw <span class=\"fl-inline\">\\mathbf r_{\\rm CM}</span> from the pivot to the center of mass, a distance <span class=\"fl-inline\">d</span> away. The pivot force has no lever arm about that pivot, so gravity supplies the moment</p><span class=\"fl-display\">\\boldsymbol\\tau=\\mathbf r_{\\mathrm{CM}}\\times M\\mathbf g</span><p>With the axle horizontal, the torque is perpendicular to the axle. During a short time interval,</p><span class=\"fl-display\">d\\mathbf L=\\boldsymbol\\tau\\,dt</span><p>The endpoint of <span class=\"fl-inline\">\\mathbf L</span> moves sideways. If the spin dominates and the wheel is already in steady <b>precession</b>, the axle follows this turning angular momentum around the vertical.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-20T-15-16.webp\" alt=\"weight · Gravity changes angular-momentum direction, producing precession\"></button><figcaption>A supported wheel shows spin angular momentum, weight, gravitational torque, sideways change in L, and vertical-axis precession.</figcaption></figure><p>To predict motion immediately after release, also ask how the axle was moving when support was removed. A horizontal axle released with zero precession can initially dip and nutate, even while <span class=\"fl-inline\">d\\mathbf L</span> points sideways. The center of mass responds to the vector sum of the weight and the pivot force.</p>",
    "heading": "A supported spinning wheel under gravity",
    "major": true
   },
   {
    "body": "<p>Suppose <span class=\"fl-inline\">\\mathbf L</span> has fixed length and inclination and rotates around the vertical with angular velocity <span class=\"fl-inline\">\\boldsymbol\\Omega</span>. Its torque is determined by</p><span class=\"fl-display\">\\boldsymbol\\tau=\\frac{d\\mathbf L}{dt}=\\boldsymbol\\Omega\\times\\mathbf L</span><p>Let <span class=\"fl-inline\">\\theta</span> be the axle angle from the vertical. For slow precession of a rapidly spinning symmetric wheel, take <span class=\"fl-inline\">\\mathbf L</span> along the axle to leading order. Its tip then travels around a circle of radius <span class=\"fl-inline\">L\\sin\\theta</span> in angular-momentum space. The required torque magnitude in that approximation is</p><span class=\"fl-display\">\\tau=\\Omega L\\sin\\theta</span><p>The weight acts on a horizontal lever arm <span class=\"fl-inline\">d\\sin\\theta</span>, giving</p><span class=\"fl-display\">\\tau=Mgd\\sin\\theta</span><p>For a nonvertical axle, divide out the two equal sine factors. The estimated precession speed is</p><span class=\"fl-display\">\\Omega=\\frac{Mgd}L</span><p>Using the dominant spin contribution <span class=\"fl-inline\">L\\simeq I_s|\\omega_s|</span> and writing <span class=\"fl-inline\">\\omega_s</span> for the positive spin speed gives</p><span class=\"fl-display\">\\Omega\\approx\\frac{Mgd}{I_s\\omega_s}</span><p>Increasing the spin slows the precession. This result requires a small transverse contribution to angular momentum and negligible variation of tilt. For a vertical axle the original moment vanishes. Canceling <span class=\"fl-inline\">\\sin\\theta</span> at that point would divide by zero.</p>",
    "heading": "Steady precession",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A symmetric wheel of mass <span class=\"fl-inline\">2.0\\,\\mathrm{kg}</span> has its center <span class=\"fl-inline\">0.30\\,\\mathrm m</span> from the pivot along the horizontal axle. Its spin inertia is <span class=\"fl-inline\">0.080\\,\\mathrm{kg\\,m^2}</span> and its spin speed is <span class=\"fl-inline\">150\\,\\mathrm{rad/s}</span>. Estimate the steady precession rate and period using <span class=\"fl-inline\">g=9.80\\,\\mathrm{m/s^2}</span>.</p><p><b>Solution.</b> Multiply the spin moment by the spin speed to estimate the angular momentum,</p><span class=\"fl-display\">L\\approx(0.080)(150)=12.0\\ \\mathrm{kg\\,m^2\\,s^{-1}}</span><p>The horizontal lever arm gives a gravitational moment of <span class=\"fl-inline\">5.88\\,\\mathrm{N\\,m}</span>. Divide the moment by the angular momentum,</p><span class=\"fl-display\">\\Omega\\approx\\frac{(2.0)(9.80)(0.30)}{12.0}=0.490\\ \\mathrm{rad\\,s^{-1}}</span><p>A full revolution takes <span class=\"fl-inline\">T=2\\pi/\\Omega\\simeq12.8\\,\\mathrm s</span>. The rate ratio <span class=\"fl-inline\">\\Omega/\\omega_s\\simeq0.00327</span> supports the separation of time scales. Reversing the spin would reverse the sense of precession at the same estimated speed.</p>",
    "heading": "Worked example 9 - Precession rate",
    "kind": "example"
   },
   {
    "body": "<p><b>First find the torque.</b> Draw the vector <span class=\"fl-inline\">\\mathbf r_{\\rm CM}</span> from pivot to center and the weight <span class=\"fl-inline\">M\\mathbf g</span> vertically downward. Their ordered cross product gives the direction in which the tip of <span class=\"fl-inline\">\\mathbf L</span> moves.</p><p><b>Then find the axis of rotation.</b> Use the wheel’s spin sense to orient <span class=\"fl-inline\">\\mathbf L</span>. For steady precession about the vertical, try <span class=\"fl-inline\">\\boldsymbol\\Omega=\\Omega_z\\hat{\\mathbf z}</span> and solve</p><span class=\"fl-display\">\\Omega_z(\\hat{\\mathbf z}\\times\\mathbf L)=\\mathbf r_{\\rm CM}\\times M\\mathbf g.</span><p>The sign of <span class=\"fl-inline\">\\Omega_z</span> tells you which way to turn as seen from above. If you reverse the spin, the left cross product reverses, requiring the opposite sign of <span class=\"fl-inline\">\\Omega_z</span> for the same weight and lever arm.</p>",
    "heading": "Finding the direction of precession",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> The pivot is at the origin. The center lies on <span class=\"fl-inline\">+x</span>, gravity acts along <span class=\"fl-inline\">-z</span> and the dominant angular momentum points along <span class=\"fl-inline\">+x</span>. Determine the precession sense.</p><p><b>Solution.</b> The sign follows from <span class=\"fl-inline\">\\hat{\\mathbf x}\\times(-\\hat{\\mathbf z})=\\hat{\\mathbf y}</span>. In components,</p><span class=\"fl-display\">\\boldsymbol\\tau=(d,0,0)\\times(0,0,-Mg)=(0,Mgd,0)</span><p>To move the tip of <span class=\"fl-inline\">\\mathbf L</span> in <span class=\"fl-inline\">+y</span>, test a vertical angular velocity of signed magnitude <span class=\"fl-inline\">\\Omega</span>,</p><span class=\"fl-display\">(0,0,\\Omega)\\times(L,0,0)=(0,\\Omega L,0)</span><p>Matching <span class=\"fl-inline\">y</span> components gives <span class=\"fl-inline\">\\Omega L=Mgd&gt;0</span>. The wheel precesses counterclockwise as seen from <span class=\"fl-inline\">+z</span>. If the angular momentum instead points along <span class=\"fl-inline\">-x</span>, the vertical angular velocity must be negative.</p>",
    "heading": "Worked example 10 - Direction at one instant",
    "kind": "example"
   },
   {
    "body": "<p>The wheel center traces a horizontal circle during steady precession, so it has inward acceleration. The pivot force is not merely an upward force equal to weight; it generally has horizontal components that supply center-of-mass acceleration. A complete analysis must satisfy both</p><span class=\"fl-display\">M\\mathbf a_{\\mathrm{CM}}=\\mathbf F_{\\mathrm{pivot}}+M\\mathbf g</span><p>and</p><span class=\"fl-display\">\\frac{d\\mathbf L_O}{dt}=\\boldsymbol\\tau_O^{\\mathrm{ext}}</span><p>Taking moments about the pivot removes the pivot force from the torque equation, but it remains essential in translation. This illustrates a general strategy: a force can have zero torque about a chosen point while still determining center-of-mass motion and structural load.</p><p>The axle and bearings transmit internal forces and torques that maintain approximate rigid rotation. Real gyroscopes experience bearing friction, air drag, shaft bending, and spin decay. As <i>L</i> decreases, the slow-precession formula predicts increasing <i>Ω</i>, but eventual motion may depart strongly from steady precession.</p>",
    "heading": "Forces during precession",
    "major": true
   },
   {
    "body": "<p>Steady precession is a special motion, not the generic immediate response to arbitrary release. If a supported gyroscope is held with no precession and then released, gravity initially creates angular-momentum change inconsistent with the steady-precession state. The axle typically dips and rises while precessing. This oscillation of the tilt angle is <b>nutation</b>.</p><p>In the idealized fast-gyroscope picture, the first downward motion generates sideways precession; that sideways motion overshoots the steady value, and the axle rises again. Combining this repeated dip-and-rise with the sideways drift makes the end of the axle trace a cycloidal path, like a point on the rim of a rolling wheel. The precise curve is an approximation for this release regime, not a universal trajectory for every top.</p><p>A clean steady state requires initial conditions that already contain the appropriate precession. Otherwise the motion is a superposition of spin, precession, and nutation. Friction can damp nutation, converting mechanical energy into heat and leaving motion closer to steady precession. The common classroom observation that a gyroscope \"settles\" is therefore dissipative; an ideal frictionless gyroscope would retain its nutational oscillation.</p><p>After damping, the steady axle can sit slightly lower than its initially horizontal direction. Precession gives the body a small angular-momentum component about the vertical axis. If the pivot supplies no external torque about vertical, total vertical angular momentum must retain its initial value, so the lowered spin axis supplies an opposing vertical component of spin angular momentum. The small drop is therefore part of the angular-momentum balance required for the steady precessing state.</p><p>There is a rapid small nutation often superposed on slow precession for a fast top. Exact motion requires the full rigid-body equations and conserved energy/angular momentum where appropriate. The simple <i>Ω=Mgd/L</i> formula captures the slow steady component, not every transient.</p>",
    "heading": "Nutation and release transients",
    "major": true
   },
   {
    "body": "<p>Suppose the wheel in Worked example 9 loses spin angular momentum slowly from <i>12.0</i> to <i>8.0 kg m<sup>2</sup> s<sup>−1</sup></i> while <i>Mgd=5.88 N m</i>. The slow-precession estimate increases from <i>0.490</i> to</p><span class=\"fl-display\">\\Omega=\\frac{5.88}{8.0}=0.735\\ \\mathrm{rad\\,s^{-1}}</span><p>This trend does not imply energy conservation. Drag removes spin energy, and the changing precession and nutation can exchange energy with gravitational potential.</p>",
    "heading": "Worked example 11 - Spin decay and precession",
    "kind": "example"
   },
   {
    "body": "<p>Why is a gyroscope released from rest in precession not guaranteed to enter perfectly steady precession immediately?</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Its initial conditions lack the sideways angular-momentum change required by steady precession. The mismatch excites nutation; damping can later reduce it.</p>"
   },
   {
    "body": "<p>In the ideal slow-precession picture, gravitational torque can be perpendicular to the dominant spin angular velocity, so its instantaneous power on the fast spin is approximately zero. The center-of-mass height and spin energy remain nearly constant in steady motion. But the body also has angular velocity associated with precession, and a complete energy calculation includes all components through the inertia tensor.</p><p>If the center dips during nutation, gravitational potential energy changes and exchanges with rotational kinetic energy. Frictional settling reduces mechanical energy while total angular momentum changes according to whatever external friction torque acts. One cannot infer the entire energy ledger solely from <b><i>τ</i></b><i>⊥</i><b><i>L</i></b>, because <b><i>L</i></b> and <b><i>ω</i></b> need not be parallel in general.</p>",
    "heading": "Energy during ideal steady precession",
    "major": true
   },
   {
    "body": "<p>At one instant, let <b><i>τ</i></b><i>=(0,6,0) N m</i> and dominant spin <b><i>ω</i></b><i>=(100,0,0) rad s<sup>−1</sup></i>. Then</p><span class=\"fl-display\">P=\\boldsymbol\\tau\\cdot \\boldsymbol\\omega=0</span><p>Yet <i>d</i><b><i>L</i></b><i>/dt=(0,6,0)</i> is nonzero, so angular-momentum direction changes. Zero power does not mean zero dynamics.</p>",
    "heading": "Worked example 12 - Zero power from a perpendicular idealized torque",
    "kind": "example"
   },
   {
    "body": "<p>Spinning wheels contribute to bicycle stability and steering response, but they are not the sole reason a bicycle can balance. Steering geometry, trail, mass distribution, rider control, and contact forces matter; specially designed bicycles can remain partly self-stable even with wheel gyroscopic effects canceled. The gyroscope model explains a real torque response but should not be inflated into a complete bicycle theory.</p>",
    "heading": "Gyroscopes and bicycles: a qualification",
    "major": true
   },
   {
    "body": "<p>If a wheel's spin direction reverses while gravity torque is unchanged, what happens to slow precession direction?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p>The slow precession reverses. The wheel’s spin angular momentum changes sign. To keep the same gravitational torque in <span class=\"fl-inline\">\\boldsymbol\\tau=\\boldsymbol\\Omega\\times\\mathbf L</span>, the precession vector must reverse too. The two minus signs cancel in the cross product.</p>"
   },
   {
    "heading": "Self-check · Return the wheel to horizontal",
    "kind": "check",
    "body": "<p>The rider holds the wheel upright for <span class=\"fl-inline\">0.80\\,\\mathrm s</span> while the chair turns at <span class=\"fl-inline\">-3.0\\,\\mathrm{rad/s}</span>, then brings the wheel axis back to horizontal. Neglect the durations of the two tilting maneuvers. What are the final chair speed and change of orientation?</p>",
    "answer": "<p>The wheel finishes with zero vertical angular momentum. The chair therefore stops. Its angle changed while it was turning,</p><span class=\"fl-display\">\\Delta\\phi=(-3.0\\,\\mathrm{rad/s})(0.80\\,\\mathrm s)=-2.4\\,\\mathrm{rad}.</span><p>This is about <span class=\"fl-inline\">138^\\circ</span> clockwise as seen from above. Conservation of angular momentum fixes the final rate, while the angle comes from integrating the rate over time.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Angular momentum of a solid body",
  "page": 20,
  "groups": [
   {
    "body": "<p>Choose a fixed point of the rigid body as the origin. Each particle has the same angular velocity, but its linear velocity depends on its own position,</p><span class=\"fl-display\">\\mathbf v_i=\\boldsymbol\\omega\\times\\mathbf r_i</span><p>Take the moment of each particle’s momentum about that origin and add,</p><span class=\"fl-display\">\\mathbf L=\\sum_i\\mathbf r_i\\times m_i\\mathbf v_i=\\sum_i m_i\\mathbf r_i\\times(\\boldsymbol\\omega\\times\\mathbf r_i)</span><p>The nested cross product can be expanded before the sum,</p><span class=\"fl-display\">\\mathbf r\\times(\\boldsymbol\\omega\\times\\mathbf r)=r^2\\boldsymbol\\omega-(\\mathbf r\\cdot \\boldsymbol\\omega)\\mathbf r</span><p>A mass element on the rotation axis contributes zero because its two terms cancel. For the whole body,</p><span class=\"fl-display\">\\mathbf L=\\sum_i m_i[r_i^2\\boldsymbol\\omega-(\\mathbf r_i\\cdot \\boldsymbol\\omega)\\mathbf r_i]</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-20T-21-09.webp\" alt=\"A free rigid body can change orientation while conserving angular momentum\"></button><figcaption>An asymmetric body rotates about a fixed point; show particle velocity omega cross r and particle angular-momentum contributions.</figcaption></figure><p>Every term is linear in <span class=\"fl-inline\">\\boldsymbol\\omega</span>. The coefficients depend on where the mass sits relative to the chosen point. Collecting them gives a matrix, the inertia tensor.</p>",
    "heading": "Summing particle angular momenta",
    "major": true
   },
   {
    "body": "<p>Write the linear map from angular velocity to angular momentum as</p><span class=\"fl-display\">\\mathbf L=\\mathbf I\\boldsymbol\\omega</span><p>To obtain the first row, expand the <span class=\"fl-inline\">x</span> component of the particle sum. The term <span class=\"fl-inline\">r^2\\omega_x</span> includes <span class=\"fl-inline\">x^2\\omega_x</span>, which cancels the same term in <span class=\"fl-inline\">x(\\mathbf r\\cdot\\boldsymbol\\omega)</span>. Replacing the sum by an integral gives</p><span class=\"fl-display\">L_x=\\int[(y^2+z^2)\\omega_x-xy\\omega_y-xz\\omega_z]\\,dm.</span><p>Cycle the coordinate labels to obtain the remaining rows,</p><span class=\"fl-display\">\\mathbf I=\\int\\begin{pmatrix}y^2+z^2&amp;-xy&amp;-xz\\\\-xy&amp;x^2+z^2&amp;-yz\\\\-xz&amp;-yz&amp;x^2+y^2\\end{pmatrix}\\,dm</span><p>The diagonal entries are moments of inertia about the three coordinate axes. The mixed products couple components. For example, two equal masses at <span class=\"fl-inline\">(x,y,z)</span> and <span class=\"fl-inline\">(-x,y,z)</span> give opposite contributions to <span class=\"fl-inline\">I_{xy}</span> and equal contributions to <span class=\"fl-inline\">I_{xx}</span>.</p><p>This real symmetric matrix has an orthonormal eigenbasis. Its directions, labeled <span class=\"fl-inline\">1,2,3</span> in the diagram, are the <b>principal axes</b>. The corresponding eigenvalues <span class=\"fl-inline\">A,B,C</span> are the <b>principal moments</b>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-20T-22-16.webp\" alt=\"1 · 3 · Principal axes diagonalize the inertia tensor\"></button><figcaption>At an asymmetric body's center, contrast arbitrary coordinates with orthogonal principal axes and moments A, B, and C.</figcaption></figure><p>For a spherically symmetric mass distribution, every diameter is a principal axis. For an axially symmetric distribution about axis 3, any perpendicular pair in the equatorial plane can serve as axes 1 and 2.</p>",
    "heading": "The inertia tensor",
    "major": true
   },
   {
    "body": "<p>In body-fixed principal axes each component is scaled by the moment for its own direction,</p><span class=\"fl-display\">L_1=A\\omega_1,\\quad L_2=B\\omega_2,\\quad L_3=C\\omega_3</span><p>A spin along any principal axis of positive moment has <span class=\"fl-inline\">\\mathbf L</span> parallel to <span class=\"fl-inline\">\\boldsymbol\\omega</span>. For a spin with several nonzero components, the two vectors are parallel only if the occupied directions have a common moment. Otherwise their component ratios change.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-20T-22-19.webp\" alt=\"omega · L · For a nonsymmetric body, angular velocity and angular momentum need not align\"></button><figcaption>In principal axes, omega and L point differently because unequal principal moments rescale their components.</figcaption></figure>",
    "heading": "Principal-axis components",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find the angle between <span class=\"fl-inline\">\\boldsymbol\\omega</span> and <span class=\"fl-inline\">\\mathbf L</span> for principal moments</p><span class=\"fl-display\">A=2\\ \\mathrm{kg\\,m^2},\\quad B=3\\ \\mathrm{kg\\,m^2},\\quad C=5\\ \\mathrm{kg\\,m^2}</span><p>and angular velocity</p><span class=\"fl-display\">\\boldsymbol\\omega=(1,2,0)\\ \\mathrm{rad\\,s^{-1}}</span><p><b>Solution.</b> The first two entries of <span class=\"fl-inline\">\\mathbf L</span> are <span class=\"fl-inline\">2(1)</span> and <span class=\"fl-inline\">3(2)</span> in SI units. The third vanishes,</p><span class=\"fl-display\">\\mathbf L=(2,6,0)\\ \\mathrm{kg\\,m^2\\,s^{-1}}</span><p>The two nonzero components were multiplied by different moments. To find the angle, the dot product gives <span class=\"fl-inline\">14</span> in SI units and the magnitudes are <span class=\"fl-inline\">\\sqrt5</span> and <span class=\"fl-inline\">\\sqrt{40}</span>,</p><span class=\"fl-display\">\\cos\\gamma=\\frac{14}{\\sqrt5\\sqrt{40}}=\\frac{14}{\\sqrt{200}}\\approx0.990</span><p>Hence <span class=\"fl-inline\">\\gamma\\simeq8.13^\\circ</span>. As a separate directional check, <span class=\"fl-inline\">\\boldsymbol\\omega</span> makes angle <span class=\"fl-inline\">\\arctan2\\simeq63.43^\\circ</span> from the first axis and <span class=\"fl-inline\">\\mathbf L</span> makes angle <span class=\"fl-inline\">\\arctan3\\simeq71.57^\\circ</span>. Their difference before rounding is the same <span class=\"fl-inline\">8.13^\\circ</span>.</p>",
    "heading": "Worked example 13 - Misalignment in a principal frame",
    "kind": "example"
   },
   {
    "body": "<p>If a body spins exactly about a principal axis with positive moment of inertia, must <span class=\"fl-inline\">\\mathbf L</span> point along <span class=\"fl-inline\">\\boldsymbol\\omega</span>?</p>",
    "heading": "Concept check 6",
    "kind": "check",
    "answer": "<p>Yes. In principal axes the inertia tensor is diagonal. For rotation about the third axis, <span class=\"fl-inline\">\\boldsymbol\\omega=(0,0,\\omega_3)</span> gives <span class=\"fl-inline\">\\mathbf L=(0,0,I_3\\omega_3)</span>. A positive <span class=\"fl-inline\">I_3</span> changes the magnitude and keeps the direction. With two components and unequal moments, the direction can change.</p>"
   },
   {
    "body": "<p>When the external torque about the center of mass vanishes, the angular momentum about that center obeys</p><span class=\"fl-display\">\\left(\\frac{d\\mathbf L}{dt}\\right)_{\\mathrm{inertial}}=\\mathbf0</span><p>The axes attached to the body rotate under this fixed vector. Write a vector as <span class=\"fl-inline\">\\mathbf A=\\sum_i A_i\\hat{\\mathbf e}_i</span>. Differentiating its coefficients gives the body derivative, while differentiating the basis vectors uses <span class=\"fl-inline\">\\dot{\\hat{\\mathbf e}}_i=\\boldsymbol\\omega\\times\\hat{\\mathbf e}_i</span>. Together these give</p><span class=\"fl-display\">\\left(\\frac{d\\mathbf A}{dt}\\right)_{\\mathrm{inertial}}=\\left(\\frac{d\\mathbf A}{dt}\\right)_{\\mathrm{body}}+\\boldsymbol\\omega\\times\\mathbf A</span><p>For the angular momentum, the inertial derivative equals the net external torque,</p><span class=\"fl-display\">\\boldsymbol\\tau=\\left(\\frac{d\\mathbf L}{dt}\\right)_{\\mathrm{body}}+\\boldsymbol\\omega\\times\\mathbf L</span><p>In principal coordinates the first component of the body derivative is <span class=\"fl-inline\">A\\dot\\omega_1</span>. The first component of the cross product is <span class=\"fl-inline\">\\omega_2(C\\omega_3)-\\omega_3(B\\omega_2)</span>. Adding the two terms and cycling indices gives Euler’s equations,</p><span class=\"fl-display\">\\tau_1=A\\dot\\omega_1+(C-B)\\omega_2\\omega_3</span><span class=\"fl-display\">\\tau_2=B\\dot\\omega_2+(A-C)\\omega_3\\omega_1</span><span class=\"fl-display\">\\tau_3=C\\dot\\omega_3+(B-A)\\omega_1\\omega_2</span><p>If all three moments are equal the mixed terms vanish. With unequal moments they can change the spin components even when every torque component is zero.</p>",
    "heading": "How a fixed angular momentum changes components",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> In principal axes take <span class=\"fl-inline\">(A,B,C)=(2,3,5)\\,\\mathrm{kg\\,m^2}</span> and <span class=\"fl-inline\">\\boldsymbol\\omega=(1,2,3)\\,\\mathrm{rad/s}</span>. With zero external torque, find the instantaneous rates of the three body components.</p><p><b>Solution.</b> Set <span class=\"fl-inline\">\\tau_i=0</span> in each Euler equation. Move the product of the other two spin components to the right and divide by the moment for axis <span class=\"fl-inline\">i</span>,</p><span class=\"fl-display\">\\dot\\omega_1=-\\frac{C-B}A\\omega_2\\omega_3=-\\frac22(2)(3)=-6\\ \\mathrm{rad\\,s^{-2}}</span><p>For the middle axis the factor <span class=\"fl-inline\">A-C</span> is negative, reversing the sign of the result,</p><span class=\"fl-display\">\\dot\\omega_2=-\\frac{A-C}B\\omega_3\\omega_1=-\\frac{-3}3(3)(1)=3\\ \\mathrm{rad\\,s^{-2}}</span><p>The final rate uses the difference of the first two moments,</p><span class=\"fl-display\">\\dot\\omega_3=-\\frac{B-A}C\\omega_1\\omega_2=-\\frac15(1)(2)=-0.4\\ \\mathrm{rad\\,s^{-2}}</span><p><b>Check the inertial derivative.</b> Multiplying these three rates by their moments gives <span class=\"fl-inline\">(d\\mathbf L/dt)_{\\rm body}=(-12,9,-2)\\,\\mathrm{N\\,m}</span>. At this instant <span class=\"fl-inline\">\\mathbf L=(2,6,15)\\,\\mathrm{kg\\,m^2/s}</span>, so</p><span class=\"fl-display\">\\boldsymbol\\omega\\times\\mathbf L=(12,-9,2)\\,\\mathrm{N\\,m}.</span><p>The sum is zero, exactly as the torque law requires.</p>",
    "heading": "Worked example 14 - Instantaneous torque-free component change",
    "kind": "example"
   },
   {
    "body": "<p>For rotation about a fixed point, sum the kinetic energy of each moving mass element,</p><span class=\"fl-display\">K=\\frac12\\sum_i m_i|\\boldsymbol\\omega\\times\\mathbf r_i|^2</span><p>In each term use <span class=\"fl-inline\">|\\boldsymbol\\omega\\times\\mathbf r|^2=\\boldsymbol\\omega\\cdot[\\mathbf r\\times(\\boldsymbol\\omega\\times\\mathbf r)]</span>. Pull the common angular velocity outside the sum and recognize the remaining sum as <span class=\"fl-inline\">\\mathbf L</span>,</p><span class=\"fl-display\">K=\\frac12\\boldsymbol\\omega\\cdot \\mathbf L=\\frac12\\boldsymbol\\omega\\cdot \\mathbf I\\boldsymbol\\omega</span><p>In principal axes the tensor is diagonal, giving</p><span class=\"fl-display\">K=\\frac12(A\\omega_1^2+B\\omega_2^2+C\\omega_3^2)</span><p>For rotation about any specified unit axis <span class=\"fl-inline\">\\hat{\\mathbf n}</span> the energy can be written <span class=\"fl-inline\">\\tfrac12 I_{\\hat{\\mathbf n}}\\omega^2</span> with <span class=\"fl-inline\">I_{\\hat{\\mathbf n}}=\\hat{\\mathbf n}\\cdot\\mathbf I\\hat{\\mathbf n}</span>. This scalar is sufficient for the energy even when <span class=\"fl-inline\">\\mathbf L</span> also has a transverse component.</p>",
    "heading": "Rotational kinetic energy in space",
    "major": true
   },
   {
    "body": "<p>Use Example 13 to calculate the rotational energy in two ways. Does the small angle between the angular momentum and the angular velocity matter?</p><p><b>Solution.</b> Insert <span class=\"fl-inline\">\\boldsymbol\\omega=(1,2,0)\\,\\mathrm{rad\\,s^{-1}}</span> and the moments <span class=\"fl-inline\">(2,3,5)\\,\\mathrm{kg\\,m^2}</span> in the sum over principal axes.</p><span class=\"fl-display\">K=\\frac12[2(1)^2+3(2)^2]=7.0\\ \\mathrm J</span><p>We can also use <span class=\"fl-inline\">\\mathbf L=(2,6,0)\\,\\mathrm{kg\\,m^2\\,s^{-1}}</span> from the earlier calculation.</p><span class=\"fl-display\">\\frac12\\boldsymbol\\omega\\cdot \\mathbf L=\\frac12[(1)(2)+(2)(6)]=7.0\\ \\mathrm J</span><p>The product <span class=\"fl-inline\">\\tfrac12|\\mathbf L||\\boldsymbol\\omega|=\\sqrt{50}\\,\\mathrm J</span> would give <span class=\"fl-inline\">7.07\\,\\mathrm J</span>. It drops the projection factor <span class=\"fl-inline\">\\cos\\gamma=14/\\sqrt{200}</span>. Multiplying by that factor recovers <span class=\"fl-inline\">7.0\\,\\mathrm J</span>.</p>",
    "heading": "Worked example 15 - Energy with misaligned vectors",
    "kind": "example"
   },
   {
    "body": "<p>Plot the three body components of <span class=\"fl-inline\">\\boldsymbol\\omega</span> as coordinates of one point. With no applied torque on a free rigid body, conservation of kinetic energy confines this point to an ellipsoid.</p><span class=\"fl-display\">A\\omega_1^2+B\\omega_2^2+C\\omega_3^2=2K</span><p>The magnitude of the angular momentum is also constant. Squaring the components <span class=\"fl-inline\">L_i=I_i\\omega_i</span> gives a second ellipsoid.</p><span class=\"fl-display\">A^2\\omega_1^2+B^2\\omega_2^2+C^2\\omega_3^2=L^2</span><p>The point must travel along their intersection, called a polhode, or remain stationary at a steady rotation. The plot uses axes attached to the body. In inertial space the vector <span class=\"fl-inline\">\\mathbf L</span> stays fixed, even as its three body components change.</p>",
    "heading": "Geometric interpretation in angular-velocity space",
    "major": true
   },
   {
    "body": "<p>Order the moments as <span class=\"fl-inline\">A&lt;B&lt;C</span>. At fixed angular momentum magnitude <span class=\"fl-inline\">L</span>, pure rotation around an axis with moment <span class=\"fl-inline\">I</span> has energy</p><span class=\"fl-display\">K=\\frac{L^2}{2I}</span><p>To test a tilt away from the middle axis, substitute <span class=\"fl-inline\">L_2^2=L^2-L_1^2-L_3^2</span> into the energy.</p><span class=\"fl-display\">K-\\frac{L^2}{2B}=\\frac{L_1^2}{2}\\left(\\frac1A-\\frac1B\\right)</span><span class=\"fl-display\">\\qquad+\\frac{L_3^2}{2}\\left(\\frac1C-\\frac1B\\right)</span><p>The first coefficient is positive and the second negative. The middle axis is a saddle. At either extreme axis the two changes have the same sign, so conservation of energy confines a sufficiently small perturbation to a neighborhood of that axis.</p><p>For a direct test of the middle axis set <span class=\"fl-inline\">\\boldsymbol\\omega=(u,\\Omega,w)</span> with <span class=\"fl-inline\">|u|,|w|\\ll|\\Omega|</span>. Euler's middle equation changes <span class=\"fl-inline\">\\Omega</span> only through the product <span class=\"fl-inline\">uw</span>. Keeping first-order terms gives</p><span class=\"fl-display\">A\\dot u=-(C-B)\\Omega w,\\qquad C\\dot w=-(B-A)\\Omega u.</span><p>Differentiate the first equation and use the second to eliminate <span class=\"fl-inline\">\\dot w</span>.</p><span class=\"fl-display\">\\ddot u=\\frac{(C-B)(B-A)}{AC}\\Omega^2u</span><p>A positive coefficient allows an exponentially growing disturbance. Exactly aligned rotation persists, but a generic small error grows until this linear approximation fails. This is why a freely tossed book can flip about its intermediate axis.</p>",
    "heading": "Stability of principal-axis rotation",
    "major": true
   },
   {
    "body": "<p>A rectangular block has <span class=\"fl-inline\">A&lt;B&lt;C</span>. Rank its three pure rotations at equal angular momentum magnitude and decide which axes give stable rotation.</p><p><b>Solution.</b> Each spin rate is <span class=\"fl-inline\">L/I</span>. Substituting that rate in <span class=\"fl-inline\">\\tfrac12 I\\omega^2</span> gives</p><span class=\"fl-display\">K_A=\\frac{L^2}{2A},\\quad K_B=\\frac{L^2}{2B},\\quad K_C=\\frac{L^2}{2C}</span><p>Thus <span class=\"fl-inline\">K_A&gt;K_B&gt;K_C</span>. An initial tilt near <span class=\"fl-inline\">A</span> can only lower the energy from its maximum at fixed <span class=\"fl-inline\">L</span>. Near <span class=\"fl-inline\">C</span> it can only raise it from the minimum. Both rotations are stable. At <span class=\"fl-inline\">B</span> the two tilt contributions can cancel even as they grow, allowing instability.</p><p>At equal angular speed the ranking of energies would reverse because <span class=\"fl-inline\">K</span> then grows with <span class=\"fl-inline\">I</span>. That comparison changes <span class=\"fl-inline\">L</span>, so it cannot decide the stability of a freely spinning block.</p>",
    "heading": "Worked example 16 - Principal-axis ranking",
    "kind": "example"
   },
   {
    "body": "<p>For a body symmetric around body axis <i>3</i>,</p><span class=\"fl-display\">A=B\\ne C</span><p>Then</p><span class=\"fl-display\">L_1=A\\omega_1,\\quad L_2=A\\omega_2,\\quad L_3=C\\omega_3</span><p>If <b><i>ω</i></b> is not exactly along the symmetry axis, <b><i>L</i></b> is generally misaligned. In torque-free motion, the symmetry axis precesses around fixed <b><i>L</i></b>. With a fixed point and gravity, spin, precession, and nutation interact as in the gyroscope section.</p><p>For rapid spin with <i>|Cω<sub>3</sub>|</i> dominant, <b><i>L</i></b> is nearly along the symmetry axis. This is the approximation used in the elementary slow-precession formula. The approximation becomes poorer when transverse rotation is not small.</p>",
    "heading": "Symmetric top as an instructive special case",
    "major": true
   },
   {
    "body": "<p>Let <i>A=B=1.0</i>, <i>C=2.0 kg m<sup>2</sup></i>, and <b><i>ω</i></b><i>=(0.20,0,10.0) rad s<sup>−1</sup></i>. Then</p><span class=\"fl-display\">\\mathbf L=(0.20,0,20.0)\\ \\mathrm{kg\\,m^2\\,s^{-1}}</span><p>Both vectors are close to the symmetry axis, but not exactly parallel: transverse-to-axial ratios are <i>0.020</i> for <b><i>ω</i></b> and <i>0.010</i> for <b><i>L</i></b>. Faster dominant spin makes the approximation visually compelling but does not turn it into an identity.</p>",
    "heading": "Worked example 17 - Symmetric-top misalignment",
    "kind": "example"
   },
   {
    "body": "<p>For a free rigid body,</p><span class=\"fl-display\">K=\\frac12MV_{\\mathrm{CM}}^2+\\frac12\\boldsymbol\\omega\\cdot \\mathbf I_{\\mathrm{CM}}\\boldsymbol\\omega</span><p>Total angular momentum about an inertial origin separates into</p><span class=\"fl-display\">\\mathbf L_O=\\mathbf R_{\\mathrm{CM}}\\times M\\mathbf V_{\\mathrm{CM}}+\\mathbf L_{\\mathrm{CM}}</span><p>The first term is orbital angular momentum of the center of mass; the second is spin about it. This separation depends on the chosen origin for the orbital term, while the spin term uses center-relative coordinates.</p>",
    "heading": "Center-of-mass translation plus spatial rotation",
    "major": true
   },
   {
    "body": "<p>A <i>4.0 kg</i> satellite has center position <i>(10,0,0) m</i> and velocity <i>(0,3,0) m s<sup>−1</sup></i>. Its spin angular momentum about its center is <i>(0,0,5) kg m<sup>2</sup> s<sup>−1</sup></i>. Orbital contribution is</p><span class=\"fl-display\">\\mathbf R\\times M\\mathbf V=(10,0,0)\\times(0,12,0)=(0,0,120)</span><p>Thus total about the origin is <i>(0,0,125) kg m<sup>2</sup> s<sup>−1</sup></i>.</p>",
    "heading": "Worked example 18 - Orbital plus spin angular momentum",
    "kind": "example"
   },
   {
    "body": "<p>Does zero external torque imply <b><i>ω</i></b> is constant for every rigid body?</p>",
    "heading": "Concept check 7",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. It makes inertial <b><i>L</i></b> constant. For an asymmetric body, body-frame <b><i>ω</i></b> components can evolve while <b><i>L</i></b> stays fixed.</p>"
   },
   {
    "heading": "Self-check - Constant angular momentum magnitude, changing energy",
    "kind": "check",
    "body": "<p>A rigid rotor about a fixed point has principal moments <span class=\"fl-inline\">(2,3,4)\\ \\mathrm{kg\\,m^2}</span>. In those axes, at one instant <span class=\"fl-inline\">\\boldsymbol\\omega=(1,1,0)\\ \\mathrm{rad/s}</span> and <span class=\"fl-inline\">\\boldsymbol\\tau=(3,-2,0)\\ \\mathrm{N\\,m}</span>. Does the torque change <span class=\"fl-inline\">|\\mathbf L|</span> at that instant? Does it change the rotational kinetic energy?</p>",
    "answer": "<p>Apply the inertia tensor component by component to get <span class=\"fl-inline\">\\mathbf L=(2,3,0)\\ \\mathrm{kg\\,m^2/s}</span>. The two dot products answer different questions.</p><span class=\"fl-display\">\\mathbf L\\cdot\\boldsymbol\\tau=2(3)+3(-2)=0,</span><span class=\"fl-display\">\\dot K=\\boldsymbol\\omega\\cdot\\boldsymbol\\tau=(3-2)\\,\\mathrm W=1\\ \\mathrm W.</span><p>The first result makes <span class=\"fl-inline\">d|\\mathbf L|^2/dt=0</span>. The second shows that the rotor is gaining energy. Unequal principal moments have tilted <span class=\"fl-inline\">\\mathbf L</span> away from <span class=\"fl-inline\">\\boldsymbol\\omega</span>, so a torque perpendicular to one can have a component along the other.</p>"
   },
   {
    "heading": "Worked example · Timing the growth of a wobble",
    "kind": "example",
    "body": "<p>A thin rigid plate has <span class=\"fl-inline\">(A,B,C)=(2,3,5)\\,\\mathrm{kg\\,m^2}</span>. It spins freely near its middle axis with <span class=\"fl-inline\">\\Omega=10\\,\\mathrm{rad\\,s^{-1}}</span>. A small disturbance is prepared in the growing mode. How long does the transverse component <span class=\"fl-inline\">u</span> take to double?</p><p><b>Solution.</b> The two linear equations reduce to <span class=\"fl-inline\">\\dot u=-10w</span> and <span class=\"fl-inline\">\\dot w=-2u</span> with time in seconds. A growing solution <span class=\"fl-inline\">u=u_0e^{\\lambda t}</span> has</p><span class=\"fl-display\">\\lambda^2=(-10)(-2)\\,\\mathrm{s^{-2}}=20\\,\\mathrm{s^{-2}},</span><span class=\"fl-display\">\\lambda=\\sqrt{20}\\,\\mathrm{s^{-1}}\\approx4.47\\,\\mathrm{s^{-1}}.</span><p>The first equation requires <span class=\"fl-inline\">w_0=-u_0/\\sqrt5</span>. With these initial signs the transverse components drive one another farther from zero.</p><span class=\"fl-display\">e^{\\lambda t_2}=2,\\qquad t_2=\\frac{\\ln 2}{\\lambda}\\approx0.155\\,\\mathrm s</span><p>The estimate applies while the wobble stays small. Conserved energy bounds the speed, so this exponential cannot describe the entire flip.</p>"
   },
   {
    "heading": "Self-check · A disturbance with the other sign",
    "kind": "check",
    "body": "<p>Keep the same plate and spin. Start with <span class=\"fl-inline\">u_0&gt;0</span> and <span class=\"fl-inline\">w_0=+u_0/\\sqrt5</span>. Does the transverse component double in <span class=\"fl-inline\">0.155\\,\\mathrm s</span>? Does this initial condition make the intermediate axis stable?</p>",
    "answer": "<p>Both derivatives point toward zero. In the linear equations <span class=\"fl-inline\">\\dot u(0)=-\\sqrt{20}\\,u_0</span> when time is in seconds. This selects the decaying solution</p><span class=\"fl-display\">u(t)=u_0 e^{-\\sqrt{20}\\,t},\\qquad w(t)=u(t)/\\sqrt5.</span><p>The component halves in the stated time. This finely chosen ratio removes the growing solution. A small error in the ratio can restore it, so the rotation is still unstable.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 28,
  "groups": [
   {
    "heading": "Deepening studies: vector structure and experimental reasoning",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The cross product can be written with the Levi-Civita symbol:</p><span class=\"fl-display\">(\\mathbf A\\times\\mathbf B)_i=\\sum_{j,k}\\varepsilon_{ijk}A_jB_k</span><p>The symbol is <i>+1</i> for even cyclic permutations of <i>xyz</i>, <i>-1</i> for odd permutations, and zero when any index repeats. This compact form encodes the right-handed sign pattern. Under a proper rotation with matrix <b><i>Q</i></b>, both polar vectors transform as <b><i>A</i></b><i>'=</i><b><i>QA</i></b>, <b><i>B</i></b><i>'=</i><b><i>QB</i></b>, and the cross product transforms as <b><i>A</i></b><i>'×</i><b><i>B</i></b><i>'=</i><b><i>Q</i></b><i>(</i><b><i>A</i></b><i>×</i><b><i>B</i></b><i>)</i>.</p><p>Under an improper transformation such as reflection, an additional determinant sign appears. That is the algebraic origin of axial-vector behavior. In ordinary mechanics using one right-handed laboratory frame, the distinction is easy to overlook; it matters in parity arguments and when comparing mirrored coordinate conventions.</p>",
    "heading": "Component tests beyond memorizing a determinant",
    "major": true
   },
   {
    "body": "<p>Suppose <b><i>τ</i></b><i>=(3,4,5) N m</i>. Rotate coordinate axes by <i>90°</i> counterclockwise about <i>z</i>, using</p><span class=\"fl-display\">\\tau'_x=\\tau_y,\\quad \\tau'_y=-\\tau_x,\\quad \\tau'_z=\\tau_z</span><p>Then</p><span class=\"fl-display\">\\boldsymbol\\tau'=(4,-3,5)\\ \\mathrm{N\\,m}</span><p>Magnitude remains <i>√(50) N m</i>. The components change, but the physical torque does not. If a component rule changed the magnitude under a mere coordinate rotation, it could not describe a vector.</p>",
    "heading": "Worked example 19 - Rotation of torque components",
    "kind": "example"
   },
   {
    "body": "<p>Let a rotating basis have angular velocity <b><i>Ω</i></b>. A vector expanded in that basis changes in an inertial frame for two reasons: its components may change and the basis vectors rotate. The transport theorem is</p><span class=\"fl-display\">\\left(\\frac{d\\mathbf A}{dt}\\right)_I=\\left(\\frac{d\\mathbf A}{dt}\\right)_R+\\boldsymbol\\Omega\\times\\mathbf A</span><p>For a vector fixed in the rotating frame, the first term on the right vanishes, leaving <i>d</i><b><i>A</i></b><i>/dt=</i><b><i>Ω</i></b><i>×</i><b><i>A</i></b>. For rigid-body angular momentum, the rotating frame is the body frame and <b><i>Ω</i></b><i>=</i><b><i>ω</i></b>. This yields Euler's equations.</p><p>Applying the transport theorem twice to position produces the Coriolis, centrifugal, and angular-acceleration terms of rotating-frame kinematics. They are not needed for every gyroscope calculation, but they show that cross products are the natural language of spatial rotation.</p><p>The distinction between precession angular velocity <b><i>Ω</i></b> and body angular velocity <b><i>ω</i></b> is important. A spinning top's instantaneous <b><i>ω</i></b> can contain fast spin about its symmetry axis plus slower precession about vertical and nutation-related components. The vector sum determines particle velocities.</p>",
    "heading": "Differentiation in a rotating frame",
    "major": true
   },
   {
    "body": "<p>The slow-precession formula</p><span class=\"fl-display\">\\Omega=\\frac{Mgd}{I_s\\omega_s}</span><p>is strongest when <i>ω<sub>s</sub></i> is large, precession is slow compared with spin, the wheel is nearly symmetric, the pivot is effectively fixed, and the tilt is nearly constant. It predicts trends:</p><ul><li>doubling spin speed halves slow precession rate;</li><li>doubling mass or lever arm doubles rate if <i>I<sub>s</sub></i> and spin are fixed;</li><li>reversing spin reverses precession direction;</li><li>letting spin decay tends to accelerate precession.</li></ul><p>Yet some scalings are coupled. If wheel mass doubles without changing geometry, <i>I<sub>s</sub></i> also doubles, so <i>M/I<sub>s</sub></i> may stay constant. One cannot vary a parameter physically while pretending related parameters remain fixed unless the change is specified.</p>",
    "heading": "Precession estimates and their boundaries",
    "major": true
   },
   {
    "body": "<p>Two geometrically identical wheels have the same material density but linear sizes <i>R</i> and <i>2R</i>, and both spin with the same angular speed. Mass scales as <i>R<sup>3</sup></i>, lever arm as <i>R</i>, and spin inertia as <i>MR<sup>2</sup>∝ R<sup>5</sup></i>. Therefore</p><span class=\"fl-display\">\\Omega\\sim\\frac{Mgd}{I\\omega}\\propto\\frac{R^3R}{R^5\\omega}\\propto\\frac1{R\\omega}</span><p>The doubled wheel precesses at half the rate under geometrically similar support and equal spin angular speed. Treating <i>M</i> and <i>I</i> as independent would miss this scaling.</p><p>For a top released without the correct precession, gravitational potential, spin, transverse rotation, and nutation exchange energy. A measured <i>Ω</i> that oscillates should not be compared with the steady formula at one arbitrary instant. Average over the slow motion after separating nutation frequency, or fit a full model.</p>",
    "heading": "Worked example 20 - Similar wheels",
    "kind": "example"
   },
   {
    "body": "<p>For point masses,</p><span class=\"fl-display\">I_{xx}=\\sum m(y^2+z^2),\\quad I_{yy}=\\sum m(x^2+z^2),\\quad I_{zz}=\\sum m(x^2+y^2)</span><span class=\"fl-display\">I_{xy}=I_{yx}=-\\sum mxy</span><p>with analogous <i>xz</i> and <i>yz</i> terms. The origin is usually the center of mass for rotational dynamics. Symmetry can force products of inertia to zero: if every mass at <i>+x</i> has an equal partner at <i>-x</i> with the same <i>y,z</i>, then <i>Σ mxy</i> and <i>Σ mxz</i> cancel.</p>",
    "heading": "Computing an inertia tensor from point masses",
    "major": true
   },
   {
    "body": "<p>Two equal masses <i>m</i> are at <i>(a,b,0)</i> and <i>(-a,-b,0)</i>, so the center is the origin. The tensor is</p><span class=\"fl-display\">\\mathbf I=2m\\begin{pmatrix}b^2&amp;-ab&amp;0\\\\-ab&amp;a^2&amp;0\\\\0&amp;0&amp;a^2+b^2\\end{pmatrix}</span><p>The line through the two masses is a principal axis with zero moment in the ideal point-mass connector model. An in-plane perpendicular axis has moment <i>2m(a<sup>2</sup>+b<sup>2</sup>)</i>, and the normal axis has the same moment. The nonzero <i>xy</i> term appears only because the chosen <i>x,y</i> axes are not aligned with the mass line.</p><p>Diagonalizing the tensor does not change the body. It selects axes in which the angular-momentum response has no cross-component coupling. The eigenvectors are orthogonal because the tensor is symmetric.</p>",
    "heading": "Worked example 21 - A two-mass tensor",
    "kind": "example"
   },
   {
    "body": "<p>Imagine forcing an asymmetric rotor to maintain constant <b><i>ω</i></b> about a nonprincipal body-fixed axis. In the body frame, <b><i>L</i></b> is constant relative to the body but misaligned with <b><i>ω</i></b>. In the inertial frame, that <b><i>L</i></b> rotates with the body:</p><span class=\"fl-display\">\\frac{d\\mathbf L}{dt}=\\boldsymbol\\omega\\times\\mathbf L</span><p>An external torque must therefore be supplied by bearings or constraints. Even though angular speed is constant, the bearing experiences a rotating torque and vibration. Dynamic balancing aligns a rotation axis with a principal axis through the center of mass to reduce such loads.</p>",
    "heading": "Why L∦ω creates bearing loads",
    "major": true
   },
   {
    "body": "<p>Use <i>A=2</i>, <i>B=3</i>, <i>C=5 kg m<sup>2</sup></i> and fixed body-frame <b><i>ω</i></b><i>=(1,2,0) rad s<sup>−1</sup></i>, so <b><i>L</i></b><i>=(2,6,0)</i>. The torque required to keep these body components constant is</p><span class=\"fl-display\">\\boldsymbol\\tau=\\boldsymbol\\omega\\times\\mathbf L=(1,2,0)\\times(2,6,0)=(0,0,2)\\ \\mathrm{N\\,m}</span><p>Because <b><i>τ</i></b><i>·</i><b><i>ω</i></b><i>=0</i>, this ideal constraint torque does no instantaneous work but continually redirects <b><i>L</i></b>.</p>",
    "heading": "Worked example 22 - Torque required for constrained rotation",
    "kind": "example"
   },
   {
    "body": "<p>With zero external torque, inertial <b><i>L</i></b> and rotational energy are constant:</p><span class=\"fl-display\">L^2=A^2\\omega_1^2+B^2\\omega_2^2+C^2\\omega_3^2</span><span class=\"fl-display\">2K=A\\omega_1^2+B\\omega_2^2+C\\omega_3^2</span><p>To see stability, let <i>A&lt;B&lt;C</i> and consider mostly rotation about axis <i>2</i>: <i>ω<sub>2</sub>≈Ω<sub>0</sub></i>, with small <i>ω<sub>1</sub>,ω<sub>3</sub></i>. Linearized torque-free Euler equations give</p><span class=\"fl-display\">A\\dot\\omega_1+(C-B)\\Omega_0\\omega_3=0</span><span class=\"fl-display\">C\\dot\\omega_3+(B-A)\\Omega_0\\omega_1=0</span><p>Differentiating the first and substituting the second produces</p><span class=\"fl-display\">\\ddot\\omega_1=\\frac{(C-B)(B-A)}{AC}\\Omega_0^2\\omega_1</span><p>The coefficient is positive, so perturbations grow exponentially rather than oscillate: intermediate-axis rotation is unstable. Performing the same analysis about the smallest or largest axis gives a negative coefficient and bounded oscillations.</p><p>The instability does not violate energy or angular-momentum conservation. The body changes orientation and redistributes angular-velocity components while staying on both invariant surfaces.</p>",
    "heading": "Torque-free invariants and intermediate-axis instability",
    "major": true
   },
   {
    "body": "<p>A modern experiment may combine:</p><ul><li>motion capture or inertial sensors for body orientation and <b><i>ω</i></b><i>(t)</i>;</li><li>force sensors and measured lever arms for external torque;</li><li>a spin encoder for a gyroscope wheel;</li><li>mass and geometry data for an inertia tensor;</li><li>synchronized video for precession and nutation angles.</li></ul><p>Orientation should be represented without singular coordinate artifacts when possible, using rotation matrices or quaternions in computation. Euler angles are intuitive for spin, precession, and nutation but can have coordinate singularities. Regardless of representation, calibrate handedness and axis conventions; a swapped sensor axis can imitate a physics sign reversal.</p><p>To test <b><i>τ</i></b><i>=d</i><b><i>L</i></b><i>/dt</i>, compute <b><i>L</i></b><i>(t)=</i><b><i>I</i></b><i>(t)</i><b><i>ω</i></b><i>(t)</i> in a consistent frame and compare its inertial derivative with measured external torque. Differentiating noisy orientation twice is unstable, so fit smooth trajectories and propagate sensor uncertainty.</p>",
    "heading": "Measuring spatial rotation",
    "major": true
   },
   {
    "body": "<p>A wheel has predicted slow precession <i>0.50 rad s<sup>−1</sup></i>. Measured azimuth rate oscillates between <i>0.42</i> and <i>0.62 rad s<sup>−1</sup></i> while tilt oscillates at the same frequency. The mean may agree with slow precession, while correlated oscillations indicate nutation rather than random noise. If oscillation amplitude decays and bearing temperature rises, damping and mechanical-energy conversion provide a coherent explanation.</p>",
    "heading": "Worked example 23 - Precession-data diagnosis",
    "kind": "example"
   },
   {
    "body": "<p>Use the simplest model whose assumptions match the question:</p><ul><li>1 <b>Particle model:</b> <b><i>L</i></b><i>=</i><b><i>r</i></b><i>×</i><b><i>p</i></b>.</li><li>2 <b>Planar fixed-axis rigid body:</b> <i>L=Iω</i> as a signed scalar.</li><li>3 <b>Spatial rotation about a principal axis:</b> <b><i>L</i></b><i>=I</i><b><i>ω</i></b> with parallel vectors.</li><li>4 <b>General rigid body:</b> <b><i>L</i></b><i>=</i><b><i>Iω</i></b>.</li><li>5 <b>Deformable or fluid body:</b> time-dependent distribution and internal modes require more variables.</li></ul><p>Moving upward in the hierarchy adds complexity only when observations demand it. Applying a scalar <i>Iω</i> to a tumbling asymmetric body is under-modeling; using a full tensor for a thin disk spinning exactly about symmetry can hide simple physics without improving accuracy.</p>",
    "heading": "Model hierarchy",
    "major": true
   },
   {
    "body": "<p>Integrating the torque law gives</p><span class=\"fl-display\">\\mathbf L(t_2)-\\mathbf L(t_1)=\\int_{t_1}^{t_2}\\boldsymbol\\tau_{\\mathrm{ext}}\\,dt</span><p>Unlike a scalar impulse, contributions in different directions must be added vectorially. If torque direction changes, integrating its magnitude alone overestimates or misdirects the result. The tip of <b><i>L</i></b> traces a path in angular-momentum space whose tangent is <b><i>τ</i></b>.</p><p>For constant torque perpendicular to initial <b><i>L</i></b>, the exact finite-time result is <b><i>L</i></b><i>=</i><b><i>L</i></b><i><sub>0</sub>+</i><b><i>τ</i></b> <i>t</i>. Its magnitude grows as <i>√(L<sub>0</sub><sup>2</sup>+τ<sup>2</sup>t<sup>2</sup>)</i>, so torque is not perpendicular to the new <b><i>L</i></b> forever. Perfect constant-magnitude precession instead requires the torque direction to rotate continuously so it stays tangential to the <b><i>L</i></b>-tip circle.</p>",
    "heading": "Angular impulse as a vector path",
    "major": true
   },
   {
    "body": "<p>A rotor begins with <b><i>L</i></b><i><sub>0</sub>=(0,0,10) kg m<sup>2</sup> s<sup>−1</sup></i>. Torque <i>(2,0,0) N m</i> acts for <i>3.0 s</i>, followed by <i>(0,-1,0) N m</i> for <i>4.0 s</i>. The angular impulses are <i>(6,0,0)</i> and <i>(0,-4,0)</i>, so</p><span class=\"fl-display\">\\mathbf L_f=(6,-4,10)\\ \\mathrm{kg\\,m^2\\,s^{-1}}</span><p>Its magnitude is <i>√(152)=12.3 kg m<sup>2</sup> s<sup>−1</sup></i>. Adding impulse magnitudes <i>6+4</i> to the initial magnitude would be physically wrong.</p><p>This viewpoint also distinguishes a torque couple from a force impulse. A couple can change <b><i>L</i></b> while giving no linear impulse. A force through the center can change linear momentum without spin angular impulse about the center. General forces can change both.</p>",
    "heading": "Worked example 24 - Two-stage angular impulse",
    "kind": "example"
   },
   {
    "body": "<p>For a symmetric top with one fixed point, three coordinates are often described as spin angle, precession azimuth, and nutation tilt. Gravity potential is</p><span class=\"fl-display\">U=Mgd\\cos\\theta</span><p>up to sign and reference convention. The exact kinetic energy contains spin, tilt-rate, and precession terms. Two angular-momentum components associated with symmetries can remain conserved even while <i>θ</i> oscillates.</p><p>The elementary steady solution selects constant <i>θ</i> and constant rates. A gyroscope held stationary in azimuth and released generally does not possess the angular velocities required for that solution. Gravity first produces a sideways <i>d</i><b><i>L</i></b>; the axle begins moving, overshoots the steady relation, and nutates. Damping removes the oscillatory energy. Because damping also reduces spin, the \"settled\" precession rate can drift.</p>",
    "heading": "A closer look at gyroscope energy and release",
    "major": true
   },
   {
    "body": "<p>A gyroscope spins at <i>ω<sub>s</sub>=200 rad s<sup>−1</sup></i> and is predicted to precess at <i>Ω=0.40 rad s<sup>−1</sup></i>. The ratio</p><span class=\"fl-display\">\\frac\\Omega{\\omega_s}=0.002</span><p>is small, supporting separation of fast spin and slow precession. If spin falls to <i>10 rad s<sup>−1</sup></i> while other quantities stay comparable, the predicted precession might approach <i>8 rad s<sup>−1</sup></i>, no longer slow compared with spin. Using the same approximation would then be self-inconsistent even before comparing with data.</p><p>Direction and energy are complementary. The cross-product equation predicts the direction of precession; energy constrains allowable tilt and rates. Neither alone gives the entire time dependence for arbitrary release.</p>",
    "heading": "Worked example 25 - Testing a slow-precession approximation",
    "kind": "example"
   },
   {
    "body": "<p>The scalar parallel-axis theorem generalizes to tensors. Let <b><i>I</i></b><i><sub>CM</sub></i> be about parallel axes through the center of mass, and let the new origin be displaced by vector <b><i>d</i></b>. Then</p><span class=\"fl-display\">\\mathbf I_O=\\mathbf I_{\\mathrm{CM}}+M[(\\mathbf d\\cdot \\mathbf d)\\mathbf1-\\mathbf d\\mathbf d^{\\mathrm T}]</span><p>Here <b><i>1</i></b> is the identity matrix and <b><i>dd</i></b><i><sup>T</sup></i> is an outer product. For an axis with unit direction <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span>, the added scalar moment is</p><span class=\"fl-display\">\\hat{\\mathbf n}\\cdot  M[d^2\\mathbf1-\\mathbf d\\mathbf d^{\\mathrm T}]\\hat{\\mathbf n}=M[d^2-(\\mathbf d\\cdot \\hat{\\mathbf n})^2]=Md_\\perp^2</span><p>recovering the familiar theorem.</p>",
    "heading": "Shifting a three-dimensional inertia tensor",
    "major": true
   },
   {
    "body": "<p>Suppose a body's center tensor is diagonal:</p><span class=\"fl-display\">\\mathbf I_{\\mathrm{CM}}=\\begin{pmatrix}2&amp;0&amp;0\\\\0&amp;3&amp;0\\\\0&amp;0&amp;4\\end{pmatrix}\\ \\mathrm{kg\\,m^2}</span><p>with mass <i>M=5 kg</i>. Shift origin by <b><i>d</i></b><i>=(0.20,0,0) m</i>. The added tensor is</p><span class=\"fl-display\">M\\begin{pmatrix}0&amp;0&amp;0\\\\0&amp;0.04&amp;0\\\\0&amp;0&amp;0.04\\end{pmatrix}=\\begin{pmatrix}0&amp;0&amp;0\\\\0&amp;0.20&amp;0\\\\0&amp;0&amp;0.20\\end{pmatrix}</span><p>Thus <b><i>I</i></b><i><sub>O</sub>=diag(2,3.2,4.2) kg m<sup>2</sup></i>. Shifting along the <i>x</i>-axis does not change inertia about the same <i>x</i>-directed axis, because its perpendicular distance is zero; it increases moments about <i>y</i> and <i>z</i>.</p><p>The principal axes of a center-of-mass tensor need not remain principal after an arbitrary off-axis shift. Products of inertia can appear. This is why spacecraft attitude models specify both reference point and body axes carefully.</p>",
    "heading": "Worked example 26 - Tensor shift along x",
    "kind": "example"
   },
   {
    "body": "<p>For every spatial-rotation problem:</p><ul><li>Define a right-handed frame and origin.</li><li>Draw <b><i>r</i></b>, force, torque, <b><i>ω</i></b>, and <b><i>L</i></b> separately.</li><li>Decide whether a particle, scalar principal-axis body, symmetric top, or full tensor model is required.</li><li>Compute directions before magnitudes.</li><li>Use <b><i>τ</i></b><i>=d</i><b><i>L</i></b><i>/dt</i> in one consistent frame.</li><li>Test power independently with <b><i>τ</i></b><i>·</i><b><i>ω</i></b>.</li><li>State whether motion is steady, slowly precessing, nutating, torque-free, or constrained.</li><li>Check conservation of vector <b><i>L</i></b> and scalar energy separately.</li></ul>",
    "heading": "A structured solution protocol",
    "major": true
   },
   {
    "body": "<p>A constrained asymmetric rotor turns at constant body-frame <b><i>ω</i></b> about a nonprincipal axis. Does constant angular speed imply zero torque?</p>",
    "heading": "Concept check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. With constant body-frame <span class=\"fl-inline\">\\boldsymbol\\omega</span> and a rigid body, the body-frame components of <span class=\"fl-inline\">\\mathbf L</span> stay fixed. The rotating axes still carry <span class=\"fl-inline\">\\mathbf L</span> around in inertial space.</p><span class=\"fl-display\">\\boldsymbol\\tau=\\left(\\frac{d\\mathbf L}{dt}\\right)_{\\rm body}+\\boldsymbol\\omega\\times\\mathbf L=\\boldsymbol\\omega\\times\\mathbf L.</span><p>A nonprincipal axis makes the cross product nonzero. The constraint supplies that torque with zero power because <span class=\"fl-inline\">\\boldsymbol\\tau\\cdot\\boldsymbol\\omega=0</span>.</p>"
   },
   {
    "body": "<p>Without looking, reconstruct the torque component cycle, cross-product torque law, rotating-vector derivative, steady-precession relation, tensor mapping, and spatial energy formula. For each, state whether the output is polar, axial, or scalar and identify the frame. Then analyze a tossed asymmetric book: predict which axis is unstable, which inertial vector stays fixed, and why the visible body axes tumble. Finally, design a sensor test that could distinguish nutation from random angular noise. If you can move between components, geometry, dynamics, energy, and measurement, the chapter has become usable knowledge.</p>",
    "heading": "Retrieval practice protocol"
   },
   {
    "body": "<p>Angular-velocity vectors add cleanly because they describe infinitesimal change at one instant. Finite rotations in space do not generally commute. Rotate a book <i>90°</i> about the laboratory <i>x</i>-axis and then <i>90°</i> about <i>y</i>; reversing the order produces a different final orientation. Therefore one cannot represent arbitrary finite orientation by simply adding three rotation vectors without specifying convention and order.</p><p>For a small rotation <i>d</i><b><i>θ</i></b>, a vector changes by</p><span class=\"fl-display\">d\\mathbf r=d\\boldsymbol\\theta\\times\\mathbf r</span><p>Products of two infinitesimal angles are second order and can be neglected, so infinitesimal rotations commute to first order. Dividing by <i>dt</i> yields <b><i>v</i></b><i>=</i><b><i>ω</i></b><i>×</i><b><i>r</i></b>. This is why angular velocity behaves as a vector even though finite rotations require rotation matrices, quaternions, or ordered angles.</p>",
    "heading": "Infinitesimal rotations versus finite rotations",
    "major": true
   },
   {
    "body": "<p>Begin with a body-fixed unit vector along <i>+</i><span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>. First rotate the body <i>90°</i> about laboratory <i>x</i>; the vector moves to <i>-</i><span class=\"fl-inline\">\\hat{\\mathbf{y}}</span>. Then rotate <i>90°</i> about laboratory <i>y</i>; <i>-</i><span class=\"fl-inline\">\\hat{\\mathbf{y}}</span> remains unchanged.</p><p>Reverse the order. First rotating <i>+</i><span class=\"fl-inline\">\\hat{\\mathbf{z}}</span> by <i>90°</i> about laboratory <i>y</i> moves it to <i>+</i><span class=\"fl-inline\">\\hat{\\mathbf{x}}</span>. Rotating that by <i>90°</i> about laboratory <i>x</i> leaves <i>+</i><span class=\"fl-inline\">\\hat{\\mathbf{x}}</span> unchanged. The final vectors <i>-</i><span class=\"fl-inline\">\\hat{\\mathbf{y}}</span> and <i>+</i><span class=\"fl-inline\">\\hat{\\mathbf{x}}</span> differ.</p><p>The example also warns about frame labels. Rotations about laboratory-fixed axes and rotations about body-fixed axes follow different composition conventions. In experiments, orientation software must document which convention is used. A mathematically correct sequence in the wrong convention can look like a sign or torque error.</p><p>Noncommutativity does not invalidate vector torque or angular velocity. Those equations concern instantaneous rates and vector angular momentum in a specified inertial frame. It does explain why three-dimensional attitude cannot be reduced to three independent copies of planar angle. Spatial rotation is one coupled geometric structure.</p><p>This distinction is practical in gyroscope data. A sensor may report three body-axis rate components, but integrating each as an independent angle accumulates error because the axes themselves turn. The correct update composes small rotations in time order and regularly enforces an orthogonal rotation representation. Bias in one rate component can leak into all reported orientation coordinates. For textbook calculations over a short interval, <i>d</i><b><i>L</i></b><i>=</i><b><i>τ</i></b> <i>dt</i> is sufficient; for long numerical trajectories, ordered attitude integration is essential.</p><p>As a final consistency test, distinguish three statements: <b><i>ω</i></b> is an instantaneous axial vector; <b><i>θ</i></b> is a convenient infinitesimal rotation vector; a finite orientation is not generally a single globally additive vector. Confusing them leads to false componentwise kinematics and incorrect precession composition. Keeping them separate preserves the simplicity of cross-product rates without erasing the genuine geometry of spatial rotation.</p><p>When checking a proposed solution, rotate the coordinate axes mentally and ask whether its prediction describes the same physical motion. Scalar energy should remain unchanged, vector components should mix while magnitude and geometry remain consistent, and axial directions should follow the right-handed convention. Then reflect the setup conceptually to see whether polar and axial quantities have been distinguished. These covariance checks reach deeper than memorized signs: they test whether the equations describe physical objects rather than accidental coordinates. Practice them until every sign has a geometric reason. Reliable spatial mechanics depends on this disciplined frame awareness at every analytical step.</p>",
    "heading": "Worked example 27 - Noncommuting finite rotations",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 37,
  "groups": [
   {
    "body": "<p><b>1. Three component formulas automatically form a vector.</b> Transformation under proper rotations must be verified; torque passes that test.</p><p><b>2. Torque is a polar vector like force.</b> It is an axial vector, unchanged under full spatial inversion.</p><p><b>3.</b> <b><i>A</i></b><i>×</i><b><i>B</i></b><i>=</i><b><i>B</i></b><i>×</i><b><i>A</i>.</b> Cross products reverse sign when order is exchanged.</p><p><b>4. Cross-product direction is in the plane of its inputs.</b> It is perpendicular to their plane.</p><p><b>5. Torque and angular momentum are origin-independent.</b> They generally depend on origin; torque becomes translation-invariant when net force is zero.</p><p><b>6. Zero torque means zero angular momentum.</b> It means constant angular momentum.</p><p><b>7. Torque must be parallel to angular momentum.</b> A perpendicular torque changes direction, producing precession.</p><p><b>8. Zero rotational power means no effect.</b> A perpendicular torque can redirect <b><i>L</i></b> without changing energy instantaneously.</p><p><b>9. A gyroscope experiences no force of gravity.</b> Gravity supplies the torque; pivot forces supply translational acceleration and support.</p><p><b>10. Every released gyroscope precesses steadily at once.</b> Generic initial conditions excite nutation.</p><p><b>11. Friction creates precession.</b> Gravity can cause precession; friction often damps nutation and spin.</p><p><b>12. Faster spin makes faster slow precession.</b> For fixed <i>Mgd</i> and <i>I<sub>s</sub></i>, <i>Ω∝1/ω<sub>s</sub></i>.</p><p><b>13.</b> <b><i>L</i></b> <b>is always parallel to</b> <b><i>ω</i>.</b> This is true for a principal-axis rotation, not a general asymmetric-body rotation.</p><p><b>14. Zero external torque makes</b> <b><i>ω</i></b> <b>constant.</b> It fixes inertial <b><i>L</i></b>; body-frame <b><i>ω</i></b> can vary.</p><p><b>15. The inertia tensor is three unrelated moments.</b> Off-diagonal products couple components; principal axes diagonalize one coherent linear map.</p><p><b>16.</b> <i>K=Lω/2</i> <b>using magnitudes is always valid.</b> The general formula is <i>K=</i><b><i>ω</i></b><i>·</i><b><i>L</i></b><i>/2</i>.</p><p><b>17. All principal-axis rotations are equally stable.</b> The intermediate-moment axis is unstable to perturbations.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "body": "<ul><li>Spatial torque components are</li></ul><span class=\"fl-display\">\\boldsymbol\\tau=(yF_z-zF_y,zF_x-xF_z,xF_y-yF_x)</span><ul><li>They transform as a right-handed axial vector under coordinate rotations.</li><li>Cross products encode oriented area:</li></ul><span class=\"fl-display\">|\\mathbf A\\times\\mathbf B|=AB\\sin\\phi</span><ul><li>Torque and particle angular momentum are</li></ul><span class=\"fl-display\">\\boldsymbol\\tau=\\mathbf r\\times\\mathbf F,\\quad \\mathbf L=\\mathbf r\\times\\mathbf p</span><ul><li>About a fixed inertial origin,</li></ul><span class=\"fl-display\">\\boldsymbol\\tau_{\\mathrm{ext}}=\\frac{d\\mathbf L}{dt}</span><ul><li>Rigid-point velocity is <b><i>v</i></b><i>=</i><b><i>ω</i></b><i>×</i><b><i>r</i></b>; in a frame rotating with <b><i>ω</i></b><i><sub>f</sub></i>, the Coriolis pseudo force is <b><i>F</i></b><i><sub>Cor</sub>=2m</i><b><i>v</i></b><i><sub>R</sub>×</i><b><i>ω</i></b><i><sub>f</sub></i>.</li><li>Rotational power is <i>P=</i><b><i>τ</i></b><i>·</i><b><i>ω</i></b>.</li><li>For a vector precessing with constant magnitude,</li></ul><span class=\"fl-display\">\\frac{d\\mathbf L}{dt}=\\boldsymbol\\Omega\\times\\mathbf L</span><ul><li>A rapidly spinning supported symmetric wheel has slow precession</li></ul><span class=\"fl-display\">\\Omega\\approx\\frac{Mgd}{I_s\\omega_s}</span><ul><li>Generic release can excite nutation and a cycloidal axis-tip path; after damping, a small lowering can supply the spin angular-momentum component that balances vertical precession angular momentum.</li><li>A solid body's general relation is</li></ul><span class=\"fl-display\">\\mathbf L=\\mathbf I\\boldsymbol\\omega</span><ul><li>Principal axes diagonalize the inertia tensor:</li></ul><span class=\"fl-display\">L_1=A\\omega_1,\\quad L_2=B\\omega_2,\\quad L_3=C\\omega_3</span><ul><li>Unequal principal moments make <b><i>L</i></b> and <b><i>ω</i></b> nonparallel for mixed-axis rotation.</li><li>Spatial rotational energy is</li></ul><span class=\"fl-display\">K=\\frac12\\boldsymbol\\omega\\cdot \\mathbf L</span><ul><li>Torque-free inertial <b><i>L</i></b> can coexist with changing body-frame angular-velocity components.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf A\\times\\mathbf B=(A_yB_z-A_zB_y,\\,A_zB_x-A_xB_z,\\,A_xB_y-A_yB_x)</span><span class=\"fl-display\">\\boldsymbol\\tau=\\mathbf r\\times\\mathbf F,\\quad \\mathbf L=\\mathbf r\\times\\mathbf p</span><span class=\"fl-display\">\\boldsymbol\\tau'=\\boldsymbol\\tau-\\mathbf a\\times\\mathbf F_{\\mathrm{net}}</span>",
    "heading": "Cross products and spatial torque",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf v=\\boldsymbol\\omega\\times\\mathbf r</span><span class=\"fl-display\">\\mathbf a=\\dot{\\boldsymbol\\omega}\\times\\mathbf r+\\boldsymbol\\omega\\times(\\boldsymbol\\omega\\times\\mathbf r)</span><span class=\"fl-display\">\\left(\\frac{d\\mathbf A}{dt}\\right)_I=\\left(\\frac{d\\mathbf A}{dt}\\right)_R+\\boldsymbol\\Omega\\times\\mathbf A</span><span class=\"fl-display\">\\mathbf F_{\\mathrm{Cor}}=-2m\\boldsymbol\\omega_f\\times\\mathbf v_R=2m\\mathbf v_R\\times\\boldsymbol\\omega_f\\quad\\text{(rotating-frame pseudoforce)}</span><span class=\"fl-display\">P=\\boldsymbol\\tau\\cdot \\boldsymbol\\omega</span>",
    "heading": "Rigid rotation and derivatives",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\boldsymbol\\tau=\\boldsymbol\\Omega\\times\\mathbf L</span><span class=\"fl-display\">\\Omega\\approx\\frac{Mgd}L\\approx\\frac{Mgd}{I_s\\omega_s}</span>",
    "heading": "Gyroscope",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf L=\\mathbf I\\boldsymbol\\omega</span><span class=\"fl-display\">L_1=A\\omega_1,\\quad L_2=B\\omega_2,\\quad L_3=C\\omega_3</span><span class=\"fl-display\">K=\\frac12\\boldsymbol\\omega\\cdot \\mathbf L=\\frac12(A\\omega_1^2+B\\omega_2^2+C\\omega_3^2)</span>",
    "heading": "Solid body",
    "major": true
   },
   {
    "body": "<p><b>Angular velocity vector:</b> Axial vector specifying instantaneous rotation axis and rate.</p><p><b>Axial vector:</b> Quantity transforming like a vector under proper rotations but differently under reflection; torque and angular momentum are examples.</p><p><b>Cross product:</b> Anticommutative vector product perpendicular to its two inputs.</p><p><b>Coriolis force:</b> Rotating-frame pseudo force <b><i>F</i></b><i><sub>Cor</sub>=2m</i><b><i>v</i></b><i><sub>R</sub>×</i><b><i>ω</i></b><i><sub>f</sub></i>, where <b><i>v</i></b><i><sub>R</sub></i> is measured in the frame rotating with <b><i>ω</i></b><i><sub>f</sub></i>.</p><p><b>Euler's equations:</b> Component equations for rigid-body rotation in a body-fixed principal frame.</p><p><b>Inertia tensor:</b> Symmetric linear map relating angular velocity to angular momentum.</p><p><b>Intermediate-axis theorem:</b> Instability of torque-free rotation about the principal axis with intermediate moment.</p><p><b>Nutation:</b> Oscillation of a spinning body's tilt superposed on precession; after release, its dip-and-rise plus drift can produce a cycloidal axis-tip path.</p><p><b>Polar vector:</b> Ordinary directed quantity such as position, velocity, force, or momentum.</p><p><b>Precession:</b> Rotation of a spin or symmetry axis about another direction.</p><p><b>Principal axes:</b> Orthogonal directions that diagonalize the inertia tensor.</p><p><b>Principal moments:</b> Inertia-tensor eigenvalues <i>A,B,C</i>.</p><p><b>Pseudovector:</b> Another name for axial vector.</p><p><b>Right-handed basis:</b> Oriented coordinates satisfying <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>×</i><span class=\"fl-inline\">\\hat{\\mathbf{y}}</span><i>=</i><span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>.</p><p><b>Steady precession:</b> Precession at constant tilt and approximately constant rates.</p><p><b>Transport theorem:</b> Relation between inertial and rotating-frame derivatives.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
