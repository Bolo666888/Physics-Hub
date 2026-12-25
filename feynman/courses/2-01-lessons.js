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
    "body": "<p>Add the electric fields of the sources as vectors, and do the same for the magnetic fields. A particle with charge <span class=\"fl-inline\">q</span> and velocity <span class=\"fl-inline\">\\mathbf v</span> responds to the combined fields at its own position and time according to the Lorentz force law.</p><span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B).</span><p>The electric term can accelerate a particle initially at rest. The magnetic term vanishes then. When the particle moves, the magnetic force is perpendicular to its velocity, so it changes the direction of the momentum without directly doing work.</p>",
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
    "body": "<p>A magnetic field does not push every nearby charge. The magnetic term requires motion relative to the chosen frame, and it remains perpendicular to the instantaneous velocity. Another error is to say the field depends on the test charge. In the test-particle idealization the sources determine the field; changing the test charge changes the sampled force in proportion to that charge without redefining the background field.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-01T-07-16.webp\" alt=\"Lorentz Force Vectors · + · direction is tangent; density represents magnitude\"></button><figcaption>Electric and magnetic force components combine for positive and negative moving charges.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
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
    "body": "<p>An arrow drawn to scale records direction and magnitude at its tail. A field line is a curve whose tangent follows the field at each point. Drawing extra curves between existing ones changes the picture while leaving the field intact. Relative crowding can encode strength when a consistent convention is given.</p>",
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
    "body": "<p>Field lines are not trajectories in general. A massive charged particle has inertia, and a magnetic force depends on velocity, so its path need not follow either electric or magnetic field lines. Lines also do not collide or exert forces on one another; those phrases are only visual shorthand for properties of the underlying vector function.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-01T-10-12.webp\" alt=\"Field Arrows Lines · + · direction is tangent; density represents magnitude\"></button><figcaption>Arrow samples and tangent field lines encode one vector field in complementary ways.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "3",
  "title": "Characteristics of vector fields",
  "page": 10,
  "groups": [
   {
    "body": "<p>Two global questions reveal much of a vector field's local structure. Does the field point outward through a closed boundary, suggesting a source or sink within? Does it run consistently around a loop, suggesting local swirl? Flux and circulation answer these questions. They are signed integrals, not visual impressions. Flux pairs the field with an oriented area element; circulation pairs it with an oriented line element. A field can have large vectors and zero net flux or circulation because positive and negative contributions cancel.</p><p>The central claim is <b>flux probes the normal component through a surface, whereas circulation probes the tangential</b> <b>component around an oriented curve</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is <i>Φ</i> <b><i><sub>A</sub></i></b> <i>=∫<sub>S</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>a</i></b> <i>, Γ</i> <b><i><sub>A</sub></i></b> <i>=∮ <sub>C</sub></i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b>. Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>For a small planar patch, flux is <b><i>A</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i> Δ a</i>. Only the normal component crosses the patch; a tangent vector contributes zero. A closed surface uses the outward normal by convention.</p>",
    "heading": "Flux and normal projection"
   },
   {
    "body": "<p>For a small path segment, the contribution is <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b>. A chosen traversal direction fixes the sign. Components perpendicular to the path contribute nothing.</p>",
    "heading": "Circulation and tangent projection"
   },
   {
    "body": "<p>Zero net flux does not imply zero field everywhere, and zero circulation does not imply no local variation. Each integral compresses many local values into one signed number. Changing the boundary can expose structure hidden by cancellation.</p>",
    "heading": "Cancellation and diagnostic scope"
   },
   {
    "body": "<p>Draw the surface normal or loop arrow before any dot product. Parameterize if necessary. Break the boundary into pieces on which the field and geometry are simple, compute signed contributions, and add them. For a closed surface, verify that every patch uses the outward normal. For a closed path, keep one traversal sense all the way around.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A uniform field <b><i>A</i></b> <i>=(3</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+4</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span><i>)</i> crosses a planar patch of area <i>2.0 m<sup>2</sup></i> with unit normal <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>=</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>. Find the flux.</p><p><b>Plan.</b> Take the field-normal dot product and multiply by area.</p><p><b>Solution.</b> The normal component is <b><i>A</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>=4</i>. Therefore <i>Φ=4(2.0)=8.0</i> in field-times-area units. The <i>x</i>-component is tangent and contributes nothing.</p><p><b>Interpretation.</b> A large tangential component can be visually prominent yet irrelevant to flux through this patch.</p><p><b>Check.</b> Reversing the declared normal changes the answer to <i>-8.0</i>, as an oriented flux must.</p>",
    "heading": "Worked Example 5 - Flux through a tilted patch",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <b><i>A</i></b> <i>=(-y</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+x</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span><i>)</i>, evaluate the counterclockwise circulation around the square with corners <i>(± a,± a)</i>.</p><p><b>Plan.</b> Integrate the tangential component on each of four straight sides with a consistent counterclockwise orientation.</p><p><b>Solution.</b> On each side, <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>=a ds</i> with the appropriate coordinate and direction, giving <i>2a<sup>2</sup></i> per side. The total is <i>8a<sup>2</sup></i>.</p><p><b>Interpretation.</b> The positive value records counterclockwise swirl. The result scales with area because this field has uniform local curl.</p><p><b>Check.</b> The square area is <i>4a<sup>2</sup></i>; later Stokes' theorem gives curl <i>2</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span> times that area, also <i>8a<sup>2</sup></i>.</p>",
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
    "body": "<p>Flux is not necessarily the flow of a substance. For a fluid velocity field it can represent volume flow rate, but for an electric field it is a mathematical surface integral with different units. Circulation also need not mean material circulating. Its value is defined by tangent projection and orientation for any vector field.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-01T-12-18.webp\" alt=\"Flux Closed Surface · closed surface + · outward normal fixes the sign of flux\"></button><figcaption>Signed normal components add to electric flux through open and closed surfaces.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "4",
  "title": "The laws of electromagnetism",
  "page": 12,
  "groups": [
   {
    "body": "<p>Maxwell's laws are a compact network. Electric charge is associated with net electric flux. No isolated magnetic charge has been observed, so closed magnetic flux vanishes. A changing magnetic flux produces circulating electric field. Electric current and changing electric flux produce circulating magnetic field. The Lorentz law then states how those fields act on charge. These are boundary statements valid for arbitrary admissible surfaces and loops; symmetry makes some applications simple, but symmetry is not part of the laws themselves.</p><p>The central claim is <b>four integral field laws plus the Lorentz force connect charge, current, changing fluxes, and</b> <b>electromagnetic forces</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is <i>∮ <sub>S</sub></i> <b><i>E</i></b> <i>· d</i> <b><i>a</i></b> <i>=Q<sub>in</sub>/ε<sub>0</sub>, ∮ <sub>S</sub></i> <b><i>B</i></b> <i>· d</i> <b><i>a</i></b> <i>=0, ∮ <sub>C</sub></i> <b><i>E</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>=-dΦ<sub>B</sub>/dt, ∮ <sub>C</sub></i> <b><i>B</i></b> <i>· d</i> <b><i>ℓ</i></b> <i>=μ<sub>0</sub>I<sub>in</sub>+μ<sub>0</sub>ε<sub>0</sub> dΦ<sub>E</sub>/dt.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Electric closed flux counts enclosed net charge through <i>Q<sub>in</sub>/ε<sub>0</sub></i>. Magnetic closed flux is zero, expressing continuous magnetic field structure rather than isolated north or south sources.</p>",
    "heading": "Gauss's electric and magnetic laws"
   },
   {
    "body": "<p>The circulation of <b><i>E</i></b> around a closed loop equals minus the time derivative of magnetic flux through a spanning surface. The minus sign encodes opposition to the change when current response is included.</p>",
    "heading": "Faraday induction"
   },
   {
    "body": "<p>Magnetic circulation is sourced both by conduction current and by changing electric flux. With <i>μ<sub>0</sub>ε<sub>0</sub>=1/c<sup>2</sup></i>, the field equations contain the propagation speed of electromagnetic disturbances.</p>",
    "heading": "Ampere-Maxwell law"
   },
   {
    "body": "<p>Classify the requested quantity as closed flux or loop circulation. Mark the boundary and choose its orientation. Identify enclosed charge, conduction current, and any time-changing flux. Use symmetry only after stating the general law. For Faraday and Ampere-Maxwell problems, define the positive surface normal by the right-hand rule from the positive loop direction.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A point charge <i>q</i> sits at the center of a sphere of radius <i>r</i>. Use symmetry and Gauss's law to find <i>E(r)</i>.</p><p><b>Plan.</b> Argue that the field is radial and has equal magnitude everywhere on the sphere, then factor it out of the flux integral.</p><p><b>Solution.</b> The flux is <i>E(4π r<sup>2</sup>)</i>. Gauss's law gives <i>E(4π r<sup>2</sup>)=q/ε<sub>0</sub></i>, so <b><i>E</i></b> <i>=q</i> <span class=\"fl-inline\">\\hat{\\mathbf{r}}</span><i>/(4πε<sub>0</sub>r<sup>2</sup>)</i>.</p><p><b>Interpretation.</b> The inverse square is geometric: the same total flux is spread across spherical area proportional to <i>r<sup>2</sup></i>.</p><p><b>Check.</b> Doubling radius quadruples area and therefore reduces field magnitude by four.</p>",
    "heading": "Worked Example 7 - Inverse-square field from flux",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A circular loop of radius <i>0.10 m</i> lies in a uniform perpendicular magnetic field increasing at <i>0.50 T s<sup>−1</sup></i>. Find the emf magnitude.</p><p><b>Plan.</b> Use magnetic flux <i>BA</i> and Faraday's law; uniformity lets the field factor out.</p><p><b>Solution.</b> The area is <i>π(0.10)<sup>2</sup> m<sup>2</sup></i>. Thus <i>|E|=A|dB/dt|=π(0.10)<sup>2</sup>(0.50)=1.57×10<sup>−2</sup> V</i>.</p><p><b>Interpretation.</b> The direction is such that the loop's response opposes the increase in the declared positive flux.</p><p><b>Check.</b> Tesla square metres per second is a volt, and zero time variation would give zero emf.</p>",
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
    "body": "<p>The equations are not four unrelated recipes. Their orientations and time derivatives make them mutually consistent, and their local versions imply charge conservation and electromagnetic waves. Also, a vanishing closed magnetic flux does not mean magnetic fields vanish; it means as much magnetic flux enters a closed surface as leaves it.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-01T-15-13.webp\" alt=\"Circulation Loop · oriented path · reverse the path and the circulation changes sign\"></button><figcaption>Loop orientation and spanning-surface normal fix the sign of circulation and flux.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "5",
  "title": "What are the fields?",
  "page": 15,
  "groups": [
   {
    "body": "<p>A field begins as an efficient description of what a test charge would experience, but its physical role is deeper. Electromagnetic radiation crosses empty space, transports energy and momentum, and later acts on matter. A change at a source influences remote regions only after propagation. Energy can be localized in a field configuration and exchanged with particles. Calling a field 'real' is therefore shorthand for a web of operational facts, not a claim that it must resemble a mechanical fluid or elastic string.</p><p>The central claim is <b>fields are measurable local physical degrees of freedom that carry energy and momentum, not</b> <b>merely bookkeeping labels for distant forces</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is <i>u<sub>em</sub>=½ε<sub>0</sub>E<sup>2</sup>+(1)/(2μ<sub>0</sub>)B<sup>2</sup>.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The field at an event determines the immediate force there. Source changes reshape neighboring fields and the change propagates. This local chain replaces an unexplained instantaneous pull across empty space.</p>",
    "heading": "Local carriers of influence"
   },
   {
    "body": "<p>Electric and magnetic configurations possess energy density. Electromagnetic waves carry momentum and exert pressure. Particle energy alone is therefore not a complete conservation ledger.</p>",
    "heading": "Energy and momentum in fields"
   },
   {
    "body": "<p>Arrows, lines, potentials, and mathematical functions are representations. Their usefulness is judged by invariant predictions. No single mechanical analogy captures every field behavior, so operational definitions and field equations remain primary.</p>",
    "heading": "Models and ontology"
   },
   {
    "body": "<p>When a conceptual question asks whether a field is real, translate it into testable claims: Can it propagate independently of its source region? Does it store or transport conserved quantities? Does a local detector respond predictably? Keep representation separate from observable. An arrow on paper is not the field, yet the mathematical field earns physical status through reproducible local effects.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A region of volume <i>2.0×10<sup>−3</sup> m<sup>3</sup></i> contains an approximately uniform electric field <i>E=3.0×10<sup>4</sup> V m<sup>−1</sup></i> and negligible magnetic field. Estimate its field energy.</p><p><b>Plan.</b> Multiply the electric energy density by volume.</p><p><b>Solution.</b> The density is <i>u<sub>E</sub>=ε<sub>0</sub>E<sup>2</sup>/2≈(8.85×10<sup>−12</sup>)(9.0×10<sup>8</sup>)/2=3.98×10<sup>−3</sup> J m<sup>−3</sup></i>. The stored energy is <i>7.97×10<sup>−6</sup> J</i>.</p><p><b>Interpretation.</b> A field can carry a finite energy ledger even where no charge occupies the sampled volume.</p><p><b>Check.</b> Energy density is nonnegative and scales as the square of field magnitude.</p>",
    "heading": "Worked Example 9 - Energy stored in a uniform electric field",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A transmitter is <i>3.0×10<sup>8</sup> m</i> from a receiver. Estimate the earliest response time after the source changes.</p><p><b>Plan.</b> Use the electromagnetic propagation speed <i>c≈3.0×10<sup>8</sup> m s<sup>−1</sup></i>.</p><p><b>Solution.</b> The minimum delay is <i>t=d/c=(3.0×10<sup>8</sup>)/(3.0×10<sup>8</sup>)=1.0 s</i>.</p><p><b>Interpretation.</b> The intervening field evolution is essential; an instantaneous action-at-a-distance picture would predict no delay.</p><p><b>Check.</b> The distance is one light-second by construction, so the order of magnitude is exact.</p>",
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
    "body": "<p>Saying that fields are physical does not mean field lines are little ropes. Conversely, calling the field a mathematical function does not make it arbitrary: its values are constrained by Maxwell's laws, boundary conditions, energy-momentum conservation, and measurement. The productive view keeps mathematical representation and operational evidence connected.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-01T-17-26.webp\" alt=\"Maxwell Integral Map · Maxwell · input · Integral · relation · Map · prediction · define the system, apply the field law, then test a limit\"></button><figcaption>Maxwell's four integral laws connect sources, closed fluxes, and loop circulations.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "6",
  "title": "Electromagnetism in science and technology",
  "page": 18,
  "groups": [
   {
    "body": "<p>Electromagnetism is both a fundamental theory and an engineering language. Static electric fields organize charge in capacitors and materials. Currents and magnetic fields produce mechanical force in motors. Changing magnetic flux produces electric circulation in generators and transformers. Coupled time-varying fields propagate as radio, microwaves, infrared, visible light, ultraviolet, and beyond. Sensors convert field effects into voltages or forces. Chemistry, condensed matter, electronics, and optics rely on electromagnetic interactions modified by quantum mechanics and material structure.</p><p>The central claim is <b>the same small set of field laws underlies material strength, circuits, motors, generators, radio,</b> <b>light, sensing, and much of modern instrumentation</b>. This is more than a slogan. It specifies what must be measured, which mathematical object represents that measurement, and what may legitimately be inferred at a neighboring point. The equation to keep in view is <i>sources and boundaries→(</i> <b><i>E</i></b> <i>,</i> <b><i>B</i></b> <i>)→</i> <b><i>F</i></b> <i>, energy, signals.</i> Read it from left to right as an operation and from right to left as a reconstruction rule. The first reading predicts an observable from a known field; the second asks what field structure is required by an observed pattern.</p>"
   },
   {
    "heading": "Physical meaning before calculation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Motors and generators use the same coupling in opposite bookkeeping directions. A motor turns electrical input into mechanical output; a generator uses mechanical work to produce electromagnetic energy and current.</p>",
    "heading": "Energy conversion"
   },
   {
    "body": "<p>Changing electric and magnetic fields sustain one another and propagate. Frequency identifies a band, while antenna geometry and boundary conditions determine coupling and pattern.</p>",
    "heading": "Signals and waves"
   },
   {
    "body": "<p>Conductors, insulators, magnets, and optical media respond through charge motion and polarization. Effective material laws simplify microscopic complexity but have limited ranges of frequency, field strength, and scale.</p>",
    "heading": "Materials and approximation"
   },
   {
    "body": "<p>For a device, draw an energy-and-signal chain. Name the source, field, coupling mechanism, material response, and output. Link each arrow to Lorentz force or one Maxwell law. State the approximation-steady current, quasistatic field, linear material, or radiating regime-and test whether the device dimensions and timescales support it.</p>",
    "heading": "How to approach a problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A straight <i>0.20 m</i> wire carries <i>3.0 A</i> perpendicular to a uniform <i>0.50 T</i> field. Find the magnetic force magnitude.</p><p><b>Plan.</b> Sum the Lorentz forces on drifting charges, using the macroscopic relation <i>F=ILB</i> for a perpendicular wire.</p><p><b>Solution.</b> The magnitude is <i>F=(3.0)(0.20)(0.50)=0.30 N</i>. The direction follows <b><i>L</i></b> <i>×</i> <b><i>B</i></b>, where <b><i>L</i></b> points with conventional current.</p><p><b>Interpretation.</b> This is the motor principle: microscopic transverse forces add to a mechanical force on the conductor.</p><p><b>Check.</b> Ampere metres times teslas gives newtons, and reversing current reverses the force.</p>",
    "heading": "Worked Example 11 - Force on a current-carrying wire",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An ideal transformer has <i>N<sub>p</sub>=500</i> primary turns and <i>N<sub>s</sub>=100</i> secondary turns. If the primary rms voltage is <i>120 V</i>, estimate the secondary voltage.</p><p><b>Plan.</b> Both coils link the same changing core flux, so induced voltage is proportional to turn count.</p><p><b>Solution.</b> The ratio is <i>V<sub>s</sub>/V<sub>p</sub>=N<sub>s</sub>/N<sub>p</sub>=0.20</i>. Thus <i>V<sub>s</sub>=24 V</i>.</p><p><b>Interpretation.</b> Faraday induction connects changing magnetic flux to circuit voltage; the core and geometry improve shared flux linkage.</p><p><b>Check.</b> A step-down voltage ratio below one is consistent with fewer secondary turns.</p>",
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
    "body": "<p>A device label is not an explanation. Saying 'a motor uses magnetism' omits current, local force direction, reaction force, torque, and energy flow. Equally, a successful lumped circuit model does not make fields disappear; it is a controlled approximation that packages the field solution into voltages, currents, capacitances, and inductances.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-01T-20-18.webp\" alt=\"Electromagnetic Induction Chain · Electromagnetic · input · Induction · relation · Chain · prediction · define the system, apply the field law, then test a limit\"></button><figcaption>Motors, generators, transformers, and waves are linked by force and induction pathways.</figcaption></figure>",
    "heading": "Misconception clinic",
    "kind": "alert"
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
