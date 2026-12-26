Feynman.add('2-01', 'lessons', [
 {
  "id": "1",
  "title": "Electrical forces",
  "page": 5,
  "groups": [
   {
    "body": "<p>A book rests on a table. At the contact, the electrons and nuclei in the two surfaces interact, and the surfaces deform slightly until the upward force balances the book’s weight. Move the book a few centimetres away and the support disappears. Why do electric forces that are powerful enough to support the book become so hard to notice at a distance?</p>"
   },
   {
    "heading": "A small difference between large contributions",
    "kind": "part",
    "body": "<p>A neutral object contains enormous amounts of positive and negative charge. At distances much greater than the separation of these charges, a probe sees nearly the same distance to each sign. Their leading contributions cancel. At an atomic separation, the distances to unlike charges can differ substantially and the distribution of charge matters.</p>"
   },
   {
    "body": "<p>For two small objects carrying charges <span class=\"fl-inline\">q_1,q_2</span> and masses <span class=\"fl-inline\">m_1,m_2</span>, compare the magnitudes of the electric and gravitational forces at the same separation. Both vary as <span class=\"fl-inline\">1/r^2</span>, so</p><span class=\"fl-display\">\\frac{|F_e|}{F_g}=\\frac{k|q_1q_2|}{Gm_1m_2}.</span><p>A tiny <b>net</b> charge can make this ratio larger than one. Electric forces can attract or repel according to charge sign. Gravitational attractions between ordinary positive masses add, so the near cancellation that hides electric forces has no counterpart in this mass comparison.</p>",
    "heading": "Why a slight imbalance matters"
   },
   {
    "body": "<p>A nearby charge can shift the positive and negative centers of an initially neutral atom slightly apart. The nearer induced charge of opposite sign then experiences a stronger attraction than the repulsion on the farther side. This gives a force even when the total induced charge is zero.</p><p>Chemistry, elasticity and contact forces also involve the quantum structure of electrons. Squeezing an electron into a smaller region raises its characteristic kinetic energy, a key part of atomic stability. At still shorter nuclear scales a short-range nuclear interaction is needed to account for binding against proton repulsion.</p>",
    "heading": "Why neutral matter can interact"
   },
   {
    "body": "<p>Add the electric fields of the sources as vectors, and do the same for the magnetic fields. A particle with charge <span class=\"fl-inline\">q</span> and velocity <span class=\"fl-inline\">\\mathbf v</span> responds to the combined fields at its own position and time according to the Lorentz force law.</p><span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B).</span><p>The electric term can accelerate a particle initially at rest. The magnetic term vanishes then. When the particle moves, the magnetic force is perpendicular to its velocity, so it changes the direction of the momentum without directly doing work.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"424\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii01-forces.svg\" alt=\"For velocity and electric field to the right and magnetic field out of the page, a positive charge feels the electric force to the right and the magnetic force down. The diagonal total and both components reverse for a negative charge.\"></button><figcaption>The diagonal is the total force. The orange electric force and the green magnetic force both reverse when the charge changes sign.</figcaption></figure>",
    "heading": "Combining fields at the position of a charge"
   },
   {
    "body": "<p>Exclude the probe’s own field in this elementary calculation. Find <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B</span> with the right hand, add the electric contribution per unit charge, and finally multiply the entire vector by the signed charge. A negative charge reverses the result. For perpendicular motion the terms have comparable magnitudes at <span class=\"fl-inline\">v=E/B</span>. Their directions decide whether they reinforce, cancel or combine at an angle. Use <span class=\"fl-inline\">d\\mathbf p/dt=\\mathbf F</span> to obtain the momentum change and <span class=\"fl-inline\">\\mathbf F=m\\mathbf a</span> in the nonrelativistic limit.</p>",
    "heading": "Reading the sign and size of a force",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two <span class=\"fl-inline\">1.0\\,\\mathrm{kg}</span> objects are <span class=\"fl-inline\">1.0\\,\\mathrm m</span> apart. Each carries <span class=\"fl-inline\">+1.0\\,\\mathrm{nC}</span>. Compare electric repulsion with gravitational attraction using <span class=\"fl-inline\">k=8.99\\times10^9\\,\\mathrm{N\\,m^2/C^2}</span> and <span class=\"fl-inline\">G=6.67\\times10^{-11}\\,\\mathrm{N\\,m^2/kg^2}</span>.</p><p><b>Solution.</b> Treat the objects as point sources. The residual charge on each is <span class=\"fl-inline\">10^{-9}\\,\\mathrm C</span>. Square this number when forming the product of the charges.</p><span class=\"fl-display\">F_e=\\frac{kq^2}{r^2}=8.99\\times10^{-9}\\,\\mathrm N,</span><span class=\"fl-display\">F_g=\\frac{Gm^2}{r^2}=6.67\\times10^{-11}\\,\\mathrm N.</span><p>The repulsion is about <span class=\"fl-inline\">135</span> times the attraction. The common factor <span class=\"fl-inline\">1/r^2</span> cancels in the ratio. Only the small residual charges enter the electric comparison, even though each object contains many positive and negative charges.</p>",
    "heading": "Worked Example 1 - How small an imbalance matters",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A proton moves along <span class=\"fl-inline\">+x</span> at <span class=\"fl-inline\">3.0\\times10^6\\,\\mathrm{m/s}</span> through a <span class=\"fl-inline\">0.20\\,\\mathrm T</span> magnetic field pointing along <span class=\"fl-inline\">+z</span>. The electric field is negligible. Find the initial force.</p><p><b>Solution.</b> The right-hand product is <span class=\"fl-inline\">\\hat{\\mathbf x}\\times\\hat{\\mathbf z}=-\\hat{\\mathbf y}</span>. The proton has positive charge, so there is no further reversal. The velocity is perpendicular to the field.</p><span class=\"fl-display\">|\\mathbf F|=evB=9.6\\times10^{-14}\\,\\mathrm N.</span><p>The initial deflection is toward <span class=\"fl-inline\">-y</span>. The instantaneous power is zero because <span class=\"fl-inline\">\\mathbf v\\cdot\\mathbf F=0</span>. The field bends the flight without changing the kinetic energy. A velocity parallel to the field would instead give no deflection.</p>",
    "heading": "Worked Example 2 - A magnetic deflection",
    "kind": "example"
   },
   {
    "body": "<p>An electron and a proton have the same velocity in a pure magnetic field. When are their forces opposite? Can the two forces be equal?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>The nonzero forces have equal magnitudes and opposite directions because the charges have opposite signs. If both particles are at rest or move along the field, the cross product vanishes and both forces are zero. For nonzero forces the electron’s smaller mass gives a much larger acceleration at low speeds.</p>"
   },
   {
    "body": "<p>A magnetic field does not push every nearby charge. The magnetic term requires motion relative to the chosen frame, and it remains perpendicular to the instantaneous velocity. Another error is to say the field depends on the test charge. In the test-particle idealization the sources determine the field; changing the test charge changes the sampled force in proportion to that charge without redefining the background field.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "heading": "Self-check · A force balance with gravity",
    "kind": "check",
    "body": "<p>Each <span class=\"fl-inline\">1.0\\,\\mathrm{kg}</span> object in Example 1 now carries the same unknown charge <span class=\"fl-inline\">q</span>. Treat them as point sources. What charge magnitude would let their electric repulsion just balance gravity? Would the balance restore their original separation after a small radial displacement?</p>",
    "answer": "<p>The forces have opposite directions for like charges. Equate their magnitudes and cancel the common inverse square of the separation.</p><span class=\"fl-display\">kq^2=Gm^2,\\qquad |q|=m\\sqrt{\\frac Gk}</span><span class=\"fl-display\">|q|\\simeq8.61\\times10^{-11}\\,\\mathrm C=86.1\\,\\mathrm{pC}.</span><p>The same balance holds at every separation in this point-source model. Moving the objects slightly apart produces no restoring force. Giving them a small relative velocity would let them drift apart. Opposite charge signs would make both forces attractive.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Electric and magnetic fields",
  "page": 7,
  "groups": [
   {
    "body": "<p>An observer can specify the temperature at each point in a room with one number per point. To describe moving air, each point needs an arrow. Electromagnetism assigns <b>two</b> vector fields to every position and time in a chosen frame.</p><span class=\"fl-display\">\\mathbf E=\\mathbf E(x,y,z,t),\\qquad \\mathbf B=\\mathbf B(x,y,z,t).</span><p>The assignment tells us what an ideal probe would measure there, even when no probe is present. Sources establish and change the fields. A charge responds to the fields at its own location.</p>"
   },
   {
    "heading": "Measuring the electric field",
    "kind": "part",
    "body": "<p>Imagine a probe momentarily at rest. Its magnetic force vanishes, leaving <span class=\"fl-inline\">\\mathbf F=q\\mathbf E</span>. Decrease the probe charge until its disturbance of the sources becomes negligible. The limiting force per charge defines the electric field.</p><span class=\"fl-display\">\\mathbf E=\\lim_{q\\to0}\\frac{\\mathbf F_{\\rm rest}}{q}.</span><p>A larger test charge usually increases the force, yet a good measurement should approach the same ratio as the probe is made less intrusive.</p>"
   },
   {
    "body": "<p>Now compare measurements with opposite velocities at the same event in repeated trials. The electric contribution is the same and the magnetic one reverses. Taking the difference isolates it.</p><span class=\"fl-display\">\\frac{\\mathbf F(\\mathbf v)-\\mathbf F(-\\mathbf v)}{2q}=\\mathbf v\\times\\mathbf B.</span><p>A single velocity cannot reveal the component of <span class=\"fl-inline\">\\mathbf B</span> parallel to that velocity. Another nonparallel trial supplies the missing information. This explains why magnets can be detected with moving probes even where a stationary charge experiences no force.</p>",
    "heading": "Separating a magnetic contribution"
   },
   {
    "body": "<p>An arrow drawn to scale records direction and magnitude at its tail. A field line is a curve whose tangent follows the field at each point. Drawing extra curves between existing ones changes the picture while leaving the field intact. Relative crowding can encode strength when a consistent convention is given.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"386\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii01-field.svg\" alt=\"In the left panel the vector at twice the radius has one quarter of the length. In the right panel radial field lines have outward tangents at every point.\"></button><figcaption>Two representations of the field of one positive point charge. The short arrows at twice the radius are a quarter as long. The continuous curves show direction.</figcaption></figure>",
    "heading": "Reading arrows and field lines"
   },
   {
    "body": "<p>When a source changes, distant measurements respond after a delay. Local field equations connect spatial changes in one field to changes in time of the other. They require sources, initial conditions and boundary data to select the physical solution. Even a field with nearly the same value throughout a small laboratory at a given instant can vary strongly over time.</p>",
    "heading": "Changes travel through space"
   },
   {
    "body": "<p>Locate the point and time of interest first. Read the two vectors there before introducing the sign or velocity of the particle. On a field-line drawing use the tangent for direction and look for a declared scale before inferring magnitudes. The field’s direction and the force on a negative charge can be opposite.</p>",
    "heading": "Reading a field map",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> At coordinates expressed in metres, an electric field has components <span class=\"fl-inline\">\\mathbf E=(2x,-y,3)</span> in newtons per coulomb. Find the electric force on <span class=\"fl-inline\">q=-2.0\\,\\mathrm{nC}</span> at <span class=\"fl-inline\">(1,-2,0)</span>.</p><p><b>Solution.</b> At this point <span class=\"fl-inline\">2x=2</span> and <span class=\"fl-inline\">-y=2</span>. The last component is 3 regardless of position. Multiply <b>all three</b> components by the signed charge.</p><span class=\"fl-display\">\\mathbf F=q\\mathbf E=(-4,-4,-6)\\times10^{-9}\\,\\mathrm N.</span><p>Every force component points opposite its corresponding field component. The magnitude check gives <span class=\"fl-inline\">|\\mathbf F|=2.0\\sqrt{17}\\,\\mathrm{nN}</span> by either taking the length of the force vector or multiplying the field magnitude by <span class=\"fl-inline\">|q|</span>.</p>",
    "heading": "Worked Example 3 - Sampling a vector field",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A small observation region has approximately uniform electric field <span class=\"fl-inline\">\\mathbf E(t)=E_0\\cos(\\omega t)\\hat{\\mathbf x}</span>. At a fixed point compare the readings at <span class=\"fl-inline\">t=0</span> and <span class=\"fl-inline\">t=\\pi/(2\\omega)</span>. What does a stationary test charge experience?</p><p><b>Solution.</b> The two times differ by a quarter of a cycle. At the initial instant the cosine is one. At the second instant its argument is <span class=\"fl-inline\">\\pi/2</span>, so it is zero.</p><span class=\"fl-display\">\\mathbf E(0)=E_0\\hat{\\mathbf x},\\qquad \\mathbf E\\left(\\frac{\\pi}{2\\omega}\\right)=\\mathbf0.</span><p>A charge held at the point therefore feels an electric force changing from <span class=\"fl-inline\">qE_0\\hat{\\mathbf x}</span> to zero. No change of position is needed. Within the uniform-field approximation, repeating the measurement elsewhere in that region gives the same time dependence.</p>",
    "heading": "Worked Example 4 - A time-varying local measurement",
    "kind": "example"
   },
   {
    "body": "<p>Can two different field-line drawings represent the same vector field?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. The selected starting lines and overall number of curves are conventional. Both drawings are faithful if their tangents match the vector direction and their relative density encodes strength consistently.</p>"
   },
   {
    "body": "<p>Field lines are not trajectories in general. A massive charged particle has inertia, and a magnetic force depends on velocity, so its path need not follow either electric or magnetic field lines. Lines also do not collide or exert forces on one another; those phrases are only visual shorthand for properties of the underlying vector function.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "heading": "Worked Example 4A · Measuring two fields by reversing the probe",
    "kind": "example",
    "body": "<p>A positive probe has charge <span class=\"fl-inline\">2.0\\,\\mathrm{nC}</span>. At the same point in steady fields its measured forces for opposite speeds <span class=\"fl-inline\">v=1000\\,\\mathrm{m/s}</span> along <span class=\"fl-inline\">x</span> are</p><span class=\"fl-display\">\\mathbf F_+=(6,-2,4)\\,\\mathrm{nN},\\qquad \\mathbf F_-=(6,10,4)\\,\\mathrm{nN}.</span><p>Find <span class=\"fl-inline\">\\mathbf E</span> and as much of <span class=\"fl-inline\">\\mathbf B</span> as these data determine.</p><p><b>Solution.</b> Adding the trials cancels the magnetic term. Subtracting them cancels the electric term. Since a nanonewton divided by a nanocoulomb is a newton per coulomb,</p><span class=\"fl-display\">\\mathbf E=\\frac{\\mathbf F_++\\mathbf F_-}{2q}=(3,2,2)\\,\\mathrm{N/C},</span><span class=\"fl-display\">v\\hat{\\mathbf x}\\times\\mathbf B=\\frac{\\mathbf F_+-\\mathbf F_-}{2q}</span><span class=\"fl-display\">=(0,-3,0)\\,\\mathrm{N/C}.</span><p>The components of <span class=\"fl-inline\">v\\hat{\\mathbf x}\\times\\mathbf B</span> are <span class=\"fl-inline\">(0,-vB_z,vB_y)</span>. Thus <span class=\"fl-inline\">B_z=3.0\\,\\mathrm{mT}</span> and <span class=\"fl-inline\">B_y=0</span>. Both trials are blind to <span class=\"fl-inline\">B_x</span> because that component is parallel to the velocity. The average force <span class=\"fl-inline\">(6,4,4)\\,\\mathrm{nN}</span> is what a stationary probe of this charge would feel.</p>"
   },
   {
    "heading": "Self-check · The missing component",
    "kind": "check",
    "body": "<p>Send the same positive probe through the same point at <span class=\"fl-inline\">1000\\,\\mathrm{m/s}</span> along <span class=\"fl-inline\">+y</span>. It now measures <span class=\"fl-inline\">(12,4,0)\\,\\mathrm{nN}</span>. What is <span class=\"fl-inline\">B_x</span>? Which force component checks the earlier value of <span class=\"fl-inline\">B_z</span>?</p>",
    "answer": "<p>Subtract the stationary force <span class=\"fl-inline\">(6,4,4)\\,\\mathrm{nN}</span> and divide by <span class=\"fl-inline\">q</span>. The residual per unit charge is</p><span class=\"fl-display\">(3,0,-2)\\,\\mathrm{N/C}=v(B_z,0,-B_x).</span><p>The negative <span class=\"fl-inline\">z</span> component gives <span class=\"fl-inline\">B_x=+2.0\\,\\mathrm{mT}</span>. The positive <span class=\"fl-inline\">x</span> component independently gives <span class=\"fl-inline\">B_z=3.0\\,\\mathrm{mT}</span> again. A different value from that component would call the assumption of unchanged fields into question.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Characteristics of vector fields",
  "page": 10,
  "groups": [
   {
    "body": "<p>Consider a hoop in a stream of water. How much water passes through the hoop? How strongly does the water move around the rim? An axial flow can cross the disk without following the rim. A vortex can follow the rim with no motion through the disk. Flux and circulation separate these two measurements for any vector field.</p>"
   },
   {
    "heading": "Choosing an orientation",
    "kind": "part",
    "body": "<p>A surface needs a positive side and a curve needs a positive direction. Draw a unit normal <span class=\"fl-inline\">\\hat{\\mathbf n}</span> to each surface patch and a unit tangent <span class=\"fl-inline\">\\hat{\\mathbf t}</span> to each path segment. Use <span class=\"fl-inline\">d\\mathbf a=\\hat{\\mathbf n}\\,da</span> and <span class=\"fl-inline\">d\\boldsymbol\\ell=\\hat{\\mathbf t}\\,ds</span> to retain those choices during the sum.</p>"
   },
   {
    "body": "<p>A nearly flat patch of area <span class=\"fl-inline\">\\Delta a</span> samples the normal component <span class=\"fl-inline\">A_n=\\mathbf A\\cdot\\hat{\\mathbf n}</span>. Its approximate contribution is <span class=\"fl-inline\">A_n\\Delta a</span>. Shrinking the patches and adding gives</p><span class=\"fl-display\">\\Phi_A=\\int_S\\mathbf A\\cdot d\\mathbf a.</span><p>The outward normal is conventional on a closed surface. A vector pointing inward contributes negatively. A tangent field contributes zero even if its magnitude is large.</p>",
    "heading": "Flux through a surface"
   },
   {
    "body": "<p>Follow a directed path <span class=\"fl-inline\">C</span>. On each small segment, only the component along the tangent contributes to the line integral. When the path closes, we call the result circulation.</p><span class=\"fl-display\">\\Gamma_A=\\oint_C\\mathbf A\\cdot d\\boldsymbol\\ell.</span><p>Reversing the walk changes every tangent sign. A uniform field gives zero circulation on a closed path because the directed displacements sum to zero. A field varying along the path can weight opposite displacements differently.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"361\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii01-projections.svg\" alt=\"A vector with components 3 tangent to a patch and 4 along its normal contributes only 4 to flux per unit area. Circulation around a square samples the component along each directed edge.\"></button><figcaption>Flux samples the component along the surface normal. Circulation follows the arrows on the rim. The dot inside a circle marks a normal pointing toward you.</figcaption></figure>",
    "heading": "Circulation around a loop"
   },
   {
    "body": "<p>Either integral compresses many measurements into a single number. Zero net flux can arise from equal inflow and outflow. Two regions with opposite swirl can produce zero circulation around their joint boundary. A smaller surface or a different loop can expose structure hidden by the original sum.</p>",
    "heading": "What can cancel?"
   },
   {
    "body": "<p>Mark the normal or traversal direction first. Divide the boundary into pieces where the field or geometry is simple. Project the field on the relevant unit vector before multiplying by length or area. For closed surfaces check each normal separately. For closed paths follow the arrows all the way back to the start.</p>",
    "heading": "Evaluating the signed contributions",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A uniform field <span class=\"fl-inline\">\\mathbf A=(3,0,4)</span> crosses a flat patch of area <span class=\"fl-inline\">2.0\\,\\mathrm{m^2}</span> with positive normal <span class=\"fl-inline\">\\hat{\\mathbf z}</span>. Find the signed flux and explain which component contributes.</p><p><b>Solution.</b> The normal is <span class=\"fl-inline\">(0,0,1)</span>, so the dot product picks out only the last component. Because that component is uniform over the patch, the surface integral is a single multiplication.</p><span class=\"fl-display\">\\Phi=(\\mathbf A\\cdot\\hat{\\mathbf z})\\,S=4(2.0)=8.0</span><p>in units of field times square metres. The <span class=\"fl-inline\">x</span> component is tangent to the patch. Using the full magnitude <span class=\"fl-inline\">5</span> would overestimate the flux. Reversing the normal gives <span class=\"fl-inline\">-8.0</span> in the same units.</p>",
    "heading": "Worked Example 5 - Flux through a tilted patch",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the counterclockwise circulation of <span class=\"fl-inline\">\\mathbf A=(-y,x,0)</span> around the square with corners <span class=\"fl-inline\">(\\pm a,\\pm a)</span> in the <span class=\"fl-inline\">xy</span> plane as seen from above.</p><p><b>Solution.</b> Start at the lower left. Along the bottom <span class=\"fl-inline\">y=-a</span>, so <span class=\"fl-inline\">\\int_{-a}^a(-y)\\,dx=2a^2</span>. On the right edge <span class=\"fl-inline\">x=a</span> and the upward leg contributes another <span class=\"fl-inline\">2a^2</span>. Along the top <span class=\"fl-inline\">-y=-a</span> while <span class=\"fl-inline\">dx</span> is negative. Both signs reverse on the left edge as well.</p><span class=\"fl-display\">\\Gamma=4(2a^2)=8a^2.</span><p>The result is positive because the field favors the chosen sense. As a check, the normal component of curl is <span class=\"fl-inline\">\\partial_x x-\\partial_y(-y)=2</span>. Multiplication by the square’s area <span class=\"fl-inline\">4a^2</span> gives the same circulation.</p>",
    "heading": "Worked Example 6 - Circulation around a square",
    "kind": "example"
   },
   {
    "body": "<p>A uniform vector field passes through a closed box. Is the total flux necessarily nonzero?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Whatever enters through one side leaves through the opposite side. The closed-surface flux cancels to zero even though the field and the flux through individual faces are nonzero.</p>"
   },
   {
    "body": "<p>Flux is not necessarily the flow of a substance. For a fluid velocity field it can represent volume flow rate, but for an electric field it is a mathematical surface integral with different units. Circulation also need not mean material circulating. Its value is defined by tangent projection and orientation for any vector field.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "heading": "Self-check · Circulation without net flux",
    "kind": "check",
    "body": "<p>Use the field <span class=\"fl-inline\">\\mathbf A=(-y,x,0)</span> from Example 6. Take a closed box over its square, <span class=\"fl-inline\">-a\\le x,y\\le a</span> and <span class=\"fl-inline\">0\\le z\\le h</span>. Can the outward flux vanish even though circulation around the upper rim is nonzero? Check by comparing opposite faces.</p>",
    "answer": "<p>Both horizontal faces have zero contribution because <span class=\"fl-inline\">A_z=0</span>. On the right and left faces the normal projections are <span class=\"fl-inline\">-y</span> and <span class=\"fl-inline\">+y</span> at corresponding points. On the other pair they are <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">-x</span>. Each pair cancels, so</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf A\\cdot d\\mathbf a=0.</span><p>On the upper rim the field still has the same tangential components as in Example 6. Counterclockwise circulation seen from above is <span class=\"fl-inline\">8a^2</span>. Surface flux and boundary circulation use different projections.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The laws of electromagnetism",
  "page": 12,
  "groups": [
   {
    "body": "<p>Maxwell’s four equations answer two questions about each field. What determines its total flux through a closed surface? What determines its circulation around a loop? Use a fixed loop and fixed spanning surface here, with positive circulation given by curling the right fingers around the chosen normal. The Lorentz law then gives the force these fields exert on a charge.</p>"
   },
   {
    "heading": "Two different boundaries",
    "kind": "part",
    "body": "<p>A closed surface encloses a volume. Its outward normal can point in many directions over that surface. An open surface has a rim. Choosing the positive normal of the surface also chooses the positive direction around the rim. This distinction separates the two Gauss laws from the two circulation laws.</p>"
   },
   {
    "body": "<p>For electric fields, sum the signed charge enclosed by the surface <span class=\"fl-inline\">S</span>. For magnetic fields, no isolated magnetic source appears in the classical equations.</p><span class=\"fl-display\">\\oint_S\\mathbf E\\cdot d\\mathbf a=\\frac{Q_{\\rm in}}{\\epsilon_0},\\qquad \\oint_S\\mathbf B\\cdot d\\mathbf a=0.</span><p>An external charge can change the field at a particular patch while adding zero net electric flux. The zero on the magnetic side means that the flux entering balances the flux leaving. A strong magnetic field can pass through the surface.</p>",
    "heading": "What leaves a closed surface"
   },
   {
    "body": "<p>Define <span class=\"fl-inline\">\\Phi_B</span> as the flux of <span class=\"fl-inline\">\\mathbf B</span> through a fixed surface with rim <span class=\"fl-inline\">C</span>. The circulation of the electric field is</p><span class=\"fl-display\">\\oint_C\\mathbf E\\cdot d\\boldsymbol\\ell=-\\frac{d\\Phi_B}{dt}.</span><p>A positive increase in magnetic flux produces a negative circulation with the assigned orientation. In a resistive wire this drives a current whose own field opposes the change. The circulating electric field exists even without a wire.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"453\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii01-induction.svg\" alt=\"For an outward normal, the positive loop direction is counterclockwise. A magnetic field growing out of the page induces a clockwise electric field.\"></button><figcaption>Dots mark magnetic field pointing out of the page. Its increasing flux produces electric circulation opposite the positive loop direction.</figcaption></figure>",
    "heading": "Faraday’s induction law"
   },
   {
    "body": "<p>The magnetic circulation counts current crossing the spanning surface and the rate of change of its electric flux <span class=\"fl-inline\">\\Phi_E</span>.</p><span class=\"fl-display\">\\oint_C\\mathbf B\\cdot d\\boldsymbol\\ell=\\mu_0 I_{\\rm through}+\\mu_0\\epsilon_0\\frac{d\\Phi_E}{dt}.</span><p>For a charging capacitor, a surface cutting the supply wire intercepts a current. A second surface with the same rim can pass between the plates, where no charge crosses the vacuum gap. The growing electric field supplies the missing contribution there. Both surfaces predict the same magnetic circulation. The combination <span class=\"fl-inline\">\\mu_0\\epsilon_0=1/c^2</span> also sets the speed of waves in vacuum.</p>",
    "heading": "The Ampère–Maxwell law"
   },
   {
    "body": "<p>Mark a closed surface if the measurement is net flux. Mark a loop and a spanning surface if it is circulation. Identify the enclosed charge, crossing current or changing flux that the chosen law counts. Only then use symmetry to turn a total flux or circulation into the field at one point. For a moving circuit, charge motion through the magnetic field also contributes to the emf.</p>",
    "heading": "Choosing the right relation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A stationary point charge <span class=\"fl-inline\">q</span> is alone in otherwise empty space. Use a sphere centered on it to find the field a distance <span class=\"fl-inline\">r</span> away.</p><p><b>Solution.</b> Any rotation around the charge leaves this source unchanged. The field must point radially and have the same signed radial component <span class=\"fl-inline\">E_r</span> everywhere on the sphere. Pull this component outside the flux integral.</p><span class=\"fl-display\">E_r\\,4\\pi r^2=\\frac{q}{\\epsilon_0},\\qquad \\mathbf E=\\frac{q}{4\\pi\\epsilon_0 r^2}\\hat{\\mathbf r}.</span><p>A negative charge gives a negative radial component and hence an inward field. Doubling the radius spreads the same flux over four times the area, reducing the magnitude by four.</p>",
    "heading": "Worked Example 7 - Inverse-square field from flux",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A stationary circular loop of radius <span class=\"fl-inline\">0.10\\,\\mathrm m</span> lies in a uniform magnetic field perpendicular to its plane. The field increases at <span class=\"fl-inline\">0.50\\,\\mathrm{T/s}</span>. Find the emf magnitude and determine its sense.</p><p><b>Solution.</b> Choose the positive surface normal along the growing field. The flux is <span class=\"fl-inline\">B\\pi r^2</span>. Faraday’s law and the fixed area give</p><span class=\"fl-display\">\\mathcal E=-\\pi r^2\\frac{dB}{dt}=-1.57\\times10^{-2}\\,\\mathrm V.</span><p>The magnitude is <span class=\"fl-inline\">15.7\\,\\mathrm{mV}</span> because a tesla square metre per second is a volt. The negative sign means clockwise circulation when viewed from the positive-normal side. A current in this sense produces a field opposing the increase. Once the field becomes steady the induced emf vanishes.</p>",
    "heading": "Worked Example 8 - Induction from changing flux",
    "kind": "example"
   },
   {
    "body": "<p>Why can a charge outside a closed surface affect the electric field on that surface but contribute zero to its net electric flux?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Its field enters some parts of the surface and leaves others. Those signed contributions cancel. Gauss's law relates only the net closed flux to enclosed charge, not the field at each surface point.</p>"
   },
   {
    "body": "<p>The equations are not four unrelated recipes. Their orientations and time derivatives make them mutually consistent, and their local versions imply charge conservation and electromagnetic waves. Also, a vanishing closed magnetic flux does not mean magnetic fields vanish; it means as much magnetic flux enters a closed surface as leaves it.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "heading": "Self-check · A loop outside the growing field",
    "kind": "check",
    "body": "<p>A magnetic field points out of the page and increases at <span class=\"fl-inline\">0.50\\,\\mathrm{T/s}</span> inside a circular region of radius <span class=\"fl-inline\">a=0.10\\,\\mathrm m</span>. Model it as zero outside. A concentric stationary circular path has radius <span class=\"fl-inline\">r=0.20\\,\\mathrm m</span>. Is the electric circulation zero because the magnetic field vanishes on the path? Find the mean tangential electric field, counting counterclockwise as positive.</p>",
    "answer": "<p>Faraday's law uses the magnetic flux through the area bounded by the path. Only the inner disk contributes, giving</p><span class=\"fl-display\">\\oint \\mathbf E\\cdot d\\boldsymbol\\ell=-\\pi a^2\\dot B.</span><p>The mean tangential field around the larger circle is the circulation divided by its circumference.</p><span class=\"fl-display\">\\overline{E_t}=-\\frac{a^2}{2r}\\dot B=-0.0125\\,\\mathrm{V/m}.</span><p>The circulation is clockwise. Any still larger concentric circle encloses the same changing flux, so its mean tangential field decreases as <span class=\"fl-inline\">1/r</span>. The result does not require a conducting wire.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "What are the fields?",
  "page": 15,
  "groups": [
   {
    "body": "<p>A transmitter emits a short pulse and switches off. A distant receiver responds later. Between those events the pulse has left the transmitter but has yet to arrive at the receiver. Where is the energy during that interval? Maxwell’s theory assigns energy and momentum to the fields in the intervening space.</p>"
   },
   {
    "heading": "A local experiment",
    "kind": "part",
    "body": "<p>Imagine a row of small detectors at increasing distances from the source. Each responds to the field at its own position and time. In vacuum a change launched at the source reaches a detector at distance <span class=\"fl-inline\">r</span> no sooner than <span class=\"fl-inline\">r/c</span> later. The ordered arrival times let us track a disturbance across a region containing no intervening charges.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"458\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii01-flight.svg\" alt=\"Across a vacuum distance of one light-second, a pulse travels from transmitter to receiver in one second. After half a second it carries energy halfway between the two.\"></button><figcaption>Three snapshots of a pulse crossing one light-second in vacuum. The pulse center reaches the receiver one second after passing the transmitter.</figcaption></figure>"
   },
   {
    "body": "<p>A parallel-plate capacitor with vacuum gap <span class=\"fl-inline\">d</span> and area <span class=\"fl-inline\">A</span> stores <span class=\"fl-inline\">U=CV^2/2</span>. Substitute <span class=\"fl-inline\">C=\\epsilon_0 A/d</span> and <span class=\"fl-inline\">V=Ed</span>. The result is proportional to the gap volume.</p><span class=\"fl-display\">U=\\frac12\\epsilon_0 E^2(Ad).</span><p>Dividing by volume suggests the electric part of the energy density. The general vacuum expression includes a magnetic contribution as well.</p><span class=\"fl-display\">u_{\\rm em}=\\frac{\\epsilon_0 E^2}{2}+\\frac{B^2}{2\\mu_0}.</span><p>Both terms are nonnegative. Either can be present at a point without a charged particle there. For a nonuniform field, integrate the density over the region of interest.</p>",
    "heading": "Energy stored in a field"
   },
   {
    "body": "<p>A wave carries energy across an area. In vacuum the Poynting vector <span class=\"fl-inline\">\\mathbf S=(\\mathbf E\\times\\mathbf B)/\\mu_0</span> specifies its energy flux in watts per square metre. Absorbing light also gives a surface a push. Reversing the light by reflection reverses its momentum and can double the push compared with complete absorption at normal incidence. A momentum balance must include what the radiation carries.</p>",
    "heading": "Energy and momentum in transit"
   },
   {
    "body": "<p>A drawing can change its arrow spacing, and different potentials can produce the same fields. The measured force on a specified charge, the energy received by a detector and the pressure on an absorber are reproducible. These observations give the field description its physical content without requiring a mechanical fluid or a stretched string in the vacuum.</p>",
    "heading": "What a picture represents"
   },
   {
    "body": "<p>To test a statement about fields, identify a measurable quantity. Timing two receivers tests propagation. Discharging a capacitor into a resistor tests stored energy. Suspending a light mirror tests momentum transfer. Then compare the measured effect with the prediction for that detector and geometry.</p>",
    "heading": "Connecting a claim to a test",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A vacuum region of volume <span class=\"fl-inline\">2.0\\times10^{-3}\\,\\mathrm{m^3}</span> contains an approximately uniform electric field <span class=\"fl-inline\">E=3.0\\times10^4\\,\\mathrm{V/m}</span> and negligible magnetic field. Estimate the field energy there.</p><p><b>Solution.</b> Square the field before multiplying by <span class=\"fl-inline\">\\epsilon_0/2</span>. This gives the energy per volume.</p><span class=\"fl-display\">u_E=\\frac{\\epsilon_0 E^2}{2}\\simeq3.98\\times10^{-3}\\,\\mathrm{J/m^3}.</span><p>Since the field is uniform, multiply by the volume. Retaining the unrounded density gives <span class=\"fl-inline\">U\\simeq7.97\\times10^{-6}\\,\\mathrm J</span>. The charge producing this energy can lie entirely outside the region. Doubling the field at fixed volume would quadruple the energy.</p>",
    "heading": "Worked Example 9 - Energy stored in a uniform electric field",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A transmitter and receiver are separated by <span class=\"fl-inline\">3.0\\times10^8\\,\\mathrm m</span> in vacuum. Estimate the earliest time the receiver can respond to a new change at the transmitter.</p><p><b>Solution.</b> The first information about the change must cross the gap. For a direct vacuum path the earliest arrival time is the distance divided by the speed of light.</p><span class=\"fl-display\">\\Delta t_{\\min}=\\frac{3.0\\times10^8\\,\\mathrm m}{3.0\\times10^8\\,\\mathrm{m/s}}\\simeq1.0\\,\\mathrm s.</span><p>The distance is approximately one light-second. Electronics at the receiver can add delay. A reply sent immediately after reception could reach the original transmitter no earlier than about two seconds after the first signal.</p>",
    "heading": "Worked Example 10 - Causal delay",
    "kind": "example"
   },
   {
    "body": "<p>Does the absence of a test charge at a point imply that the electric field there is zero?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The field is determined by sources and boundary conditions. A test charge is only a probe; electromagnetic waves and stored field energy can exist in a region without charged matter at that point.</p>"
   },
   {
    "body": "<p>Saying that fields are physical does not mean field lines are little ropes. Conversely, calling the field a mathematical function does not make it arbitrary: its values are constrained by Maxwell's laws, boundary conditions, energy-momentum conservation, and measurement. The productive view keeps mathematical representation and operational evidence connected.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "heading": "Worked Example 10A · Where a reflected pulse sends momentum",
    "kind": "example",
    "body": "<p>A light pulse in vacuum carries energy <span class=\"fl-inline\">U=3.0\\,\\mathrm{mJ}</span> and hits a stationary surface at normal incidence along <span class=\"fl-inline\">+x</span>. The surface reflects <span class=\"fl-inline\">60\\%</span> of the energy directly backward and absorbs the rest. Find the energy absorbed and the impulse delivered during the pulse. Neglect recoil energy and later thermal emission.</p><p><b>Solution.</b> The reflected energy is <span class=\"fl-inline\">0.60U</span>, leaving <span class=\"fl-inline\">0.40U=1.2\\,\\mathrm{mJ}</span> in the surface. For the impulse, keep the direction of the reflected momentum.</p><span class=\"fl-display\">p_{\\rm in}=\\frac Uc,\\qquad p_{\\rm out}=-\\frac{0.60U}{c}</span><p>The momentum gained by the surface is what the light loses.</p><span class=\"fl-display\">J_x=p_{\\rm in}-p_{\\rm out}=\\frac{1.60U}{c}</span><span class=\"fl-display\">=\\frac{1.60(3.0\\times10^{-3})}{3.0\\times10^8}\\,\\mathrm{N\\,s}</span><span class=\"fl-display\">=1.6\\times10^{-11}\\,\\mathrm{N\\,s}</span><p>Complete absorption would transfer <span class=\"fl-inline\">U/c</span> and perfect reflection <span class=\"fl-inline\">2U/c</span>. The calculated impulse lies between those limits even though the surface absorbed less than half the energy.</p>"
   },
   {
    "heading": "Self-check · Detecting the same light by heat and by force",
    "kind": "check",
    "body": "<p>The source sends <span class=\"fl-inline\">2.0\\times10^3</span> of those pulses per second at the same surface. What heating power and mean force would two independent detectors report, ignoring later emission and losses?</p>",
    "answer": "<p>Multiply the energy gained per pulse by the repetition rate for power. Multiply the impulse per pulse by the same rate for force.</p><span class=\"fl-display\">P_{\\rm abs}=(1.2\\times10^{-3})(2.0\\times10^3)\\,\\mathrm W=2.4\\,\\mathrm W</span><span class=\"fl-display\">\\bar F_x=(1.6\\times10^{-11})(2.0\\times10^3)\\,\\mathrm N</span><span class=\"fl-display\">=3.2\\times10^{-8}\\,\\mathrm N.</span><p>Using <span class=\"fl-inline\">P_{\\rm abs}/c</span> for the force would miss the recoil from reflected light. The force includes both the absorbed part and twice the reflected part of the incident momentum per second.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Electromagnetism in science and technology",
  "page": 18,
  "groups": [
   {
    "body": "<p>A loudspeaker moves air when a changing current passes through its coil. A moving-coil microphone takes motion of the air and produces an electrical signal. Looking at what enters and leaves each device reveals how the same field laws organize motors, generators, sensing and communication.</p>"
   },
   {
    "heading": "From charge motion to mechanical force",
    "kind": "part",
    "body": "<p>In a straight wire segment of length <span class=\"fl-inline\">L</span>, charge carriers drift through an external magnetic field. Each feels the magnetic part of the Lorentz force. Their interactions with the material transfer momentum to the wire. For a uniform field the net force is</p><span class=\"fl-display\">\\mathbf F=I\\mathbf L\\times\\mathbf B,</span><p>where <span class=\"fl-inline\">\\mathbf L</span> points with conventional current. In a motor, forces on opposite sides of a coil create a torque. The magnet and its support also experience a reaction, and the electrical source supplies energy as the shaft turns.</p>"
   },
   {
    "body": "<p>Move a conductor across a magnetic field. The magnetic force on the moving carriers separates charge along the conductor. If current flows through a load, the reaction force resists the motion. The mechanical driver supplies the electrical output. A transformer can instead couple two stationary coils. A changing common magnetic flux induces a voltage in each winding, proportional to its number of turns.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"456\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii01-ratio.svg\" alt=\"Time traces on common scales. With one fifth as many turns, the secondary sine wave has one fifth of the primary amplitude and the same period. The rms voltages are 120 and 24 volts.\"></button><figcaption>In this ideal step-down transformer, each turn links the same changing flux. The secondary voltage has one fifth the amplitude at the same frequency.</figcaption></figure>",
    "heading": "From motion to an electrical signal"
   },
   {
    "body": "<p>An oscillating antenna current generates changing electric and magnetic fields. Far from the antenna the radiated part carries energy outward. A receiving antenna converts the electric field along its length into a signal. Radio, microwave, infrared, visible and ultraviolet radiation obey the same vacuum field laws. Their wavelengths and interactions with matter determine the practical detector.</p>",
    "heading": "From a circuit to a wave"
   },
   {
    "body": "<p>In conductors mobile charges redistribute. In an insulator, bound charges can shift and polarize the material. Magnetic media respond through microscopic magnetic moments. These responses account for much of the behavior of circuits, optical systems and solids. Understanding the detailed response of atoms and bonds also requires quantum mechanics.</p>",
    "heading": "Choosing a material description"
   },
   {
    "body": "<p>Identify the source, the field that couples to matter, and the output force, voltage or power. For a device of length <span class=\"fl-inline\">L</span> compare its signal transit time <span class=\"fl-inline\">L/v</span> with the period of operation. If the transit time is small, a model with a single voltage or current for each component may work well. When the times become comparable, phase differences, reflection and radiation can matter. Also check whether the assumed material response stays linear over the operating range.</p>",
    "heading": "When a circuit model is enough",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A straight <span class=\"fl-inline\">0.20\\,\\mathrm m</span> wire carries <span class=\"fl-inline\">3.0\\,\\mathrm A</span> perpendicular to a uniform <span class=\"fl-inline\">0.50\\,\\mathrm T</span> field. Find the force magnitude.</p><p><b>Solution.</b> For carrier density <span class=\"fl-inline\">n</span>, cross-sectional area <span class=\"fl-inline\">A</span> and drift speed <span class=\"fl-inline\">v_d</span>, the wire contains <span class=\"fl-inline\">nAL</span> moving carriers of charge magnitude <span class=\"fl-inline\">|q|</span>. Their magnetic forces add. Use <span class=\"fl-inline\">I=nA|q|v_d</span> to replace the microscopic factors.</p><span class=\"fl-display\">F=(nAL)|q|v_dB=ILB=0.30\\,\\mathrm N.</span><p>The direction follows <span class=\"fl-inline\">\\mathbf L\\times\\mathbf B</span> with <span class=\"fl-inline\">\\mathbf L</span> along conventional current. Reversing the current reverses the force. In a motor, the forces on different sides of a coil act at different positions and can turn it.</p>",
    "heading": "Worked Example 11 - Force on a current-carrying wire",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An ideal transformer has 500 primary turns and 100 secondary turns. The primary rms voltage is <span class=\"fl-inline\">120\\,\\mathrm V</span>. Estimate the secondary rms voltage.</p><p><b>Solution.</b> Each turn links the same varying flux <span class=\"fl-inline\">\\Phi</span> in the ideal core. Faraday’s law gives an emf per turn of <span class=\"fl-inline\">-d\\Phi/dt</span>. The windings therefore have the same voltage waveform per turn, up to their reference polarities. Their rms magnitudes obey</p><span class=\"fl-display\">\\frac{V_s}{V_p}=\\frac{N_s}{N_p}=\\frac{100}{500}=0.20.</span><p>The secondary gives <span class=\"fl-inline\">0.20(120)=24\\,\\mathrm V</span>. The smaller number of turns gives the smaller voltage. A constant flux would induce no voltage in either winding.</p>",
    "heading": "Worked Example 12 - Transformer scaling",
    "kind": "example"
   },
   {
    "body": "<p>Why is visible light classified with radio waves even though the detectors and frequencies are very different?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Both are propagating solutions of the same coupled electric and magnetic field equations. Frequency changes interaction with matter and appropriate technology, not the fundamental type of field.</p>"
   },
   {
    "body": "<p>A device label is not an explanation. Saying 'a motor uses magnetism' omits current, local force direction, reaction force, torque, and energy flow. Equally, a successful lumped circuit model does not make fields disappear; it is a controlled approximation that packages the field solution into voltages, currents, capacitances, and inductances.</p>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "heading": "Self-check · Can the whole cable share one voltage?",
    "kind": "check",
    "body": "<p>A cable is <span class=\"fl-inline\">2.0\\,\\mathrm m</span> long and carries a sinusoidal traveling wave at <span class=\"fl-inline\">2.0\\times10^8\\,\\mathrm{m/s}</span>. Compare the phase delay between its ends at <span class=\"fl-inline\">1.0\\,\\mathrm{kHz}</span> and <span class=\"fl-inline\">25\\,\\mathrm{MHz}</span>. Ignore reflections. At which frequency is a single instantaneous voltage a poor model of the cable?</p>",
    "answer": "<p>The transit time is fixed by the cable length and propagation speed.</p><span class=\"fl-display\">\\Delta t=\\frac{2.0}{2.0\\times10^8}\\,\\mathrm s=10\\,\\mathrm{ns}</span><p>Each period is <span class=\"fl-inline\">360^\\circ</span>, so the phase lag is <span class=\"fl-inline\">360^\\circ f\\Delta t</span>. At <span class=\"fl-inline\">1.0\\,\\mathrm{kHz}</span> the lag is <span class=\"fl-inline\">0.0036^\\circ</span>. At <span class=\"fl-inline\">25\\,\\mathrm{MHz}</span> it is <span class=\"fl-inline\">90^\\circ</span>. In the second case one end can be at peak voltage while the other crosses zero. The variation along the cable must be included.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 29,
  "groups": [
   {
    "body": "<p>Electrical interaction is extremely strong and has two charge signs, so near-neutrality hides it at macroscopic distances while residual distributions create material forces. Electric and magnetic fields are spacetime vector functions sampled locally by charge. The Lorentz law combines electric and velocity-dependent magnetic force, and superposition adds source fields. Flux is a signed normal surface integral; circulation is a signed tangential line integral. Gauss's electric law links closed electric flux to enclosed charge; Gauss's magnetic law gives zero closed magnetic flux; Faraday's law links electric circulation to changing magnetic flux; and Ampere-Maxwell links magnetic circulation to current and changing electric flux. Fields possess energy, momentum, propagation, and local causal effects. The same laws support motors, generators, transformers, communication, optics, materials, and measurement.</p>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B)</span><p>Lorentz force on a charge; the cross-product term reverses with signed charge and vanishes for parallel velocity and magnetic field.</p><span class=\"fl-display\">\\mathbf E=\\sum_i\\mathbf E_i,\\quad \\mathbf B=\\sum_i\\mathbf B_i</span><p>Superposition: calculate source fields with a common coordinate system, then add components.</p><span class=\"fl-display\">\\Phi_{\\mathbf A}=\\int_S\\mathbf A\\cdot  d\\mathbf a</span><p>Oriented flux through an open surface; use an outward normal for a closed surface.</p><span class=\"fl-display\">\\Gamma_{\\mathbf A}=\\oint_C\\mathbf A\\cdot  d\\boldsymbol\\ell</span><p>Circulation around an oriented closed curve.</p><span class=\"fl-display\">\\oint_S\\mathbf E\\cdot  d\\mathbf a=\\frac{Q_{\\mathrm{in}}}{\\epsilon_0 }</span><p>Gauss's law for electric field.</p><span class=\"fl-display\">\\oint_S\\mathbf B\\cdot  d\\mathbf a=0</span><p>Gauss's law for magnetism.</p><span class=\"fl-display\">\\oint_C\\mathbf E\\cdot  d\\boldsymbol\\ell=-\\frac{d\\Phi_B}{dt}</span><p>Faraday's induction law.</p><span class=\"fl-display\">\\oint_C\\mathbf B\\cdot  d\\boldsymbol\\ell=\\mu_0 I_{\\mathrm{in}}+\\mu_0 \\epsilon_0 \\frac{d\\Phi_E}{dt}</span><p>Ampere-Maxwell law with conduction and displacement-current terms.</p><span class=\"fl-display\">u_{\\mathrm{em}}=\\frac12\\epsilon_0 E^2+\\frac{B^2}{2\\mu_0 }</span><p>Classical electromagnetic energy density in vacuum.</p>",
    "heading": "Formula sheet"
   },
   {
    "body": "<ul><li><b>charge:</b> Signed source property that determines electric interaction strength.</li><li><b>electric field:</b> Force per unit positive test charge in the non-disturbing limit.</li><li><b>magnetic field:</b> Vector field governing the velocity-dependent part of the Lorentz force.</li><li><b>superposition:</b> Linear addition of fields produced by sources considered separately.</li><li><b>flux:</b> Integral of a vector field's signed normal component over a surface.</li><li><b>circulation:</b> Integral of a vector field's signed tangential component around a path.</li><li><b>Gaussian surface:</b> Imaginary closed surface used to evaluate closed flux.</li><li><b>emf:</b> Work per unit charge around a circuit or along a specified path.</li><li><b>displacement current:</b> Changing electric-flux contribution to magnetic circulation.</li><li><b>field line:</b> Visualization curve tangent to a vector field, not a physical filament.</li></ul>",
    "heading": "Glossary"
   }
  ]
 }
]);
