Feynman.add('1-10', 'lessons', [
 {
  "id": "1",
  "title": "Newton's Third Law",
  "page": 6,
  "groups": [
   {
    "body": "<p>Newton's second law can generate motion point by point when every relevant force is known. Numerical stepping is powerful, but it does not replace analytic structure. Constant acceleration, an ideal harmonic oscillator, and a two-body gravitational orbit admit compact analytic descriptions. More complicated systems may require computation, and extremely complicated systems-molecular gases, deforming automobiles, large star clusters-cannot be tracked in microscopic detail for practical purposes.</p><p>Conservation laws answer a different kind of question. They identify combinations that interactions cannot change. A complicated collision can therefore be constrained without reconstructing its millisecond-by-millisecond force history. This is why momentum is not merely another calculated quantity; it is a tool for ignoring irrelevant detail safely.</p><p>The source also emphasizes recurring patterns. Collisions of carts, atoms, balls, and spacecraft share momentum structure even though their forces differ. The value of a general theorem is precisely that it survives a change of mechanism.</p>",
    "heading": "Why conservation principles matter",
    "major": true
   },
   {
    "body": "<p>Newton's third law for a direct mechanical interaction is written</p><span class=\"fl-display\">\\mathbf F_{1\\to2}=-\\mathbf F_{2\\to1}</span><p>The subscripts matter. <b><i>F</i></b><i><sub>1→2</sub></i> is the force exerted by body <i>1</i> on body <i>2</i>; its partner is exerted by body <i>2</i> on body <i>1</i>. The forces are simultaneous in the Newtonian idealization, equal in magnitude, and opposite in direction.</p><p>The source lecture also states the strong point-particle form: the two forces act along the same line, the line joining the interacting particles. Equal-and-opposite vectors are enough to cancel internal force in the linear-momentum sum. Collinearity additionally makes the pair's net internal torque vanish. For extended bodies or modern field-mediated interactions, torque and field momentum require their own complete inventories, so the same-line clause should not be generalized beyond its stated particle model.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-10T-07-16.webp\" alt=\"force on B by A · force on A by B · The pair is equal and opposite but acts on different bodies\"></button><figcaption>Two interacting bodies show equal-and-opposite force arrows attached to different bodies.</figcaption></figure><p>A third-law pair never consists of \"weight and normal force on the same book.\" The Earth's gravitational force on the book pairs with the book's gravitational force on Earth. The table's normal force on the book pairs with the book's contact force on the table. Weight and normal may balance numerically for a resting book, but they arise from different interactions and can fail to balance when the book accelerates.</p>",
    "heading": "Ordered force pairs",
    "major": true
   },
   {
    "body": "<p>Skater A has mass <i>50 kg</i>; skater B has mass <i>75 kg</i>. During a <i>0.40 s</i> push, A exerts an average force of <i>120 N</i> east on B. Assume horizontal external impulse is negligible.</p><p>By the third law, B exerts <i>120 N</i> west on A. The impulses are</p><span class=\"fl-display\">J_B=(120)(0.40)=48\\ \\mathrm{N\\,s}</span><p>east and</p><span class=\"fl-display\">J_A=-48\\ \\mathrm{N\\,s}</span><p>Starting from rest,</p><span class=\"fl-display\">v_B=\\frac{48}{75}=0.64\\ \\mathrm{m\\,s^{-1}}</span><p>east, while</p><span class=\"fl-display\">v_A=\\frac{-48}{50}=-0.96\\ \\mathrm{m\\,s^{-1}}</span><p><b>Interpretation:</b> Equal forces and equal impulse magnitudes do not produce equal acceleration or equal speed when masses differ.</p><p><b>Reasonableness check:</b> The momenta <i>75(0.64)=48 kg m/s</i> and <i>50(-0.96)=-48 kg m/s</i> cancel.</p>",
    "heading": "Worked example 1 - Two skaters push apart",
    "kind": "example"
   },
   {
    "body": "<p>For body <i>1</i>, Newton's second law includes all forces on body <i>1</i>:</p><span class=\"fl-display\">m_1\\mathbf a_1=\\mathbf F_{2\\to1}+\\mathbf F_{3\\to1}+\\cdots</span><p>The partner <b><i>F</i></b><i><sub>1→2</sub></i> is absent because it acts on body <i>2</i>. When equations for bodies <i>1</i> and <i>2</i> are added, the internal pair cancels. That cancellation is a system-level operation, not a free-body-diagram shortcut.</p><p>This distinction resolves a common puzzle: a horse can accelerate a cart even though the cart pulls backward on the horse. For the horse alone, the ground's forward friction can exceed the cart's backward pull. For the horse-cart system, the mutual harness forces cancel internally, leaving the ground's external force to change total momentum.</p>",
    "heading": "Why internal pairs cancel only in a system sum",
    "major": true
   },
   {
    "body": "<p>A <span class=\"fl-inline\">2.0\\,\\mathrm{kg}</span> book is freely falling close to Earth. How large is the acceleration of Earth due to the book’s gravity alone? Neglect all other bodies for this comparison.</p><p><b>Solution.</b> First find the magnitude of the downward gravitational force on the book.</p><span class=\"fl-display\">F_{\\mathrm{Earth}\\to\\mathrm{book}}=mg=(2.0)(9.81)\\approx19.6\\ \\mathrm N</span><p>By Newton’s third law the book exerts an equally large gravitational force on Earth toward the book. To find the acceleration of Earth’s center of mass from this interaction, divide by Earth’s mass, <span class=\"fl-inline\">M_E\\simeq5.97\\times10^{24}\\,\\mathrm{kg}</span>.</p><span class=\"fl-display\">a_E=\\frac{19.6}{5.97\\times10^{24}}\\approx3.28\\times10^{-24}\\ \\mathrm{m\\,s^{-2}}</span><p>The acceleration ratio is <span class=\"fl-inline\">a_E/g=m/M_E</span>. The two force magnitudes agree even though the accelerations differ enormously. If the book is supported, contact forces also enter the net force calculation.</p>",
    "heading": "Worked example 2 - Book and Earth",
    "kind": "example"
   },
   {
    "body": "<p>The strong particle-pair form works extremely well for many contact, gravitational, and quasistatic interactions. It is not the deepest universal statement. Electromagnetic influences propagate at finite speed, and the force on charge <i>1</i> need not be the instantaneous negative of the force on charge <i>2</i>. The electromagnetic field can temporarily store and transport momentum.</p><p>The robust statement is conservation of total momentum for matter plus fields in an isolated system. In continuum mechanics, stresses transfer momentum through surfaces. In modern fundamental physics, translational symmetry is associated with momentum conservation; simple central pair forces are one Newtonian mechanism that realizes the conservation law, not its only foundation.</p>",
    "heading": "Scope and modern limitation",
    "major": true
   },
   {
    "body": "<p>During a collision, the force-time functions on the two interacting bodies are negatives of one another in the Newtonian contact model:</p><span class=\"fl-display\">\\mathbf F_{1\\to2}(t)=-\\mathbf F_{2\\to1}(t)</span><p>Integrating over the same contact interval gives opposite impulses,</p><span class=\"fl-display\">\\Delta \\mathbf p_2=-\\Delta \\mathbf p_1</span><p>The velocity changes need not be opposite in equal magnitudes because</p><span class=\"fl-display\">\\Delta \\mathbf v_2=\\frac{\\Delta \\mathbf p_2}{m_2},\\quad \\Delta \\mathbf v_1=\\frac{\\Delta \\mathbf p_1}{m_1}</span><p>Nor does equal force imply equal deformation, stress, heating, or biological injury. Those outcomes depend on geometry, material response, duration, internal structure, and how the load is distributed. The third law compares the net interaction forces across one interface; it does not say that the consequences for unlike bodies are identical.</p><p>Average force also depends on stopping time. For a fixed momentum change,</p><span class=\"fl-display\">F_{\\mathrm{avg}}=\\frac{\\Delta p}{\\Delta t}</span><p>Airbags, helmets, crumple zones, and padded mats reduce a typical average force by increasing the time over which momentum changes. The impulse required to bring a passenger to rest is set by the passenger's initial momentum, but the force profile can be engineered. Peak force may still differ from average force, so precise safety analysis uses the full time history rather than only <i>Δ p/Δ t</i>.</p>",
    "heading": "Force equality does not mean equal motion or equal damage",
    "major": true
   },
   {
    "body": "<p>A <i>70 kg</i> passenger initially moves at <i>12 m/s</i> and is brought to rest. The passenger's momentum change is</p><span class=\"fl-display\">\\Delta p=70(0-12)=-840\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p>If a rigid interior stops the passenger in <i>0.030 s</i>, the average force is</p><span class=\"fl-display\">F_{\\mathrm{avg}}=\\frac{-840}{0.030}=-2.8\\times10^4\\ \\mathrm N</span><p>If a restraint system lengthens the stopping time to <i>0.150 s</i>,</p><span class=\"fl-display\">F_{\\mathrm{avg}}=\\frac{-840}{0.150}=-5.6\\times10^3\\ \\mathrm N</span><p>The momentum change is identical, but the magnitude of average force is reduced by a factor of five.</p><p><b>Interpretation:</b> Impulse determines the total momentum transfer; force depends on how rapidly that transfer occurs.</p><p><b>Reasonableness check:</b> A five-times-longer stopping interval produces a five-times-smaller average force for the same impulse. The negative sign indicates force opposite the initial motion.</p>",
    "heading": "Worked example 2A - Same impulse, different average force",
    "kind": "example"
   },
   {
    "body": "<p>Suppose a hand pushes a box across a floor. For the box, the horizontal forces may include the hand's forward contact force and the floor's backward friction. The reaction to the hand's force is the box's force on the hand; the reaction to the floor's friction is the box's frictional force on the floor. Neither partner belongs on the box's free-body diagram. If the forward force exceeds friction, the box accelerates even though each individual interaction still has an equal-and-opposite partner elsewhere.</p><p>This accounting habit scales to complicated systems. Name every force as \"agent on receiver.\" Then two forces are a third-law pair only if their agent and receiver labels reverse. To decide whether the pair cancels, ask whether both receivers lie inside the chosen system. This verbal test prevents the most common misuse of the third law.</p>",
    "heading": "Contact forces and free-body accounting",
    "major": true
   },
   {
    "body": "<p>A mug rests on a table. Are the table's upward normal force and Earth's downward gravitational force a third-law pair?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Both act on the mug. Their partners act on the table and Earth, respectively. The two forces can balance, but balance is not what defines a third-law pair.</p>"
   },
   {
    "heading": "Self-check · Do the skaters share kinetic energy equally?",
    "kind": "check",
    "body": "<p>The skaters have masses <span class=\"fl-inline\">50</span> and <span class=\"fl-inline\">75\\,\\mathrm{kg}</span> and leave the push with opposite momenta of magnitude <span class=\"fl-inline\">48\\,\\mathrm{kg\\,m/s}</span>. What fraction of their total translational kinetic energy belongs to the lighter skater? How can that energy increase while total momentum stays zero?</p>",
    "answer": "<p>Express the energy in terms of momentum. The common numerator makes energy inversely proportional to mass.</p><span class=\"fl-display\">K_A=\\frac{48^2}{2(50)}\\,\\mathrm J=23.04\\,\\mathrm J,\\qquad K_B=\\frac{48^2}{2(75)}\\,\\mathrm J=15.36\\,\\mathrm J</span><p>The lighter skater carries <span class=\"fl-inline\">23.04/38.40=0.60</span> of the kinetic energy. Energy stored internally by the skaters supplies the increase. Opposite impulses cancel in the momentum sum, while both skaters gain kinetic energy.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Conservation of Momentum",
  "page": 11,
  "groups": [
   {
    "body": "<p>For two particles interacting with each other,</p><span class=\"fl-display\">\\frac{d\\mathbf p_1}{dt}=\\mathbf F_{2\\to1},\\quad \\frac{d\\mathbf p_2}{dt}=\\mathbf F_{1\\to2}</span><p>If the forces form an equal-and-opposite pair,</p><span class=\"fl-display\">\\frac{d}{dt}(\\mathbf p_1+\\mathbf p_2)=0</span><p>Therefore</p><span class=\"fl-display\">\\mathbf p_1+\\mathbf p_2=\\text{constant}</span><p>For many particles, every internal pair cancels when all individual momentum equations are added. External forces remain:</p><span class=\"fl-display\">\\frac{d\\mathbf P}{dt}=\\mathbf F_{\\mathrm{ext,net}}</span><p>Integrating over time gives the system impulse-momentum theorem:</p><span class=\"fl-display\">\\Delta \\mathbf P=\\int\\mathbf F_{\\mathrm{ext,net}}\\,dt=\\mathbf J_{\\mathrm{ext}}</span><p>If net external impulse is zero or negligible,</p><span class=\"fl-display\">\\mathbf P_f=\\mathbf P_i</span><p>\"Isolated\" is therefore an approximation tied to a timescale and direction. During a short collision on a level track, gravity and the normal force cancel vertically and friction may deliver negligible horizontal impulse. Horizontal momentum can be treated as conserved even though external forces exist.</p>",
    "heading": "From pair forces to a conserved sum",
    "major": true
   },
   {
    "body": "<p>If the system is one cart, the other cart's contact force is external. If the system contains both carts, that contact pair is internal. Conservation is not triggered by the word \"collision\"; it follows from the external impulse for the chosen system.</p><p>For a falling ball alone, Earth's gravity is external and the ball's momentum changes. For the ball-Earth system, gravity is internal and total momentum is conserved to excellent approximation. The boundary does not change reality; it changes which transfers appear explicitly in the balance.</p>",
    "heading": "System boundaries decide what is internal",
    "major": true
   },
   {
    "body": "<p>Two carts together have initial horizontal momentum <i>6.0 kg m/s</i>. During their <i>0.050 s</i> collision, track friction averages <i>8.0 N</i> opposite the motion.</p><p>The external impulse is</p><span class=\"fl-display\">J_{\\mathrm{ext}}=(-8.0)(0.050)=-0.40\\ \\mathrm{N\\,s}</span><p>Thus</p><span class=\"fl-display\">P_f=P_i+J_{\\mathrm{ext}}=6.0-0.40=5.6\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p><b>Interpretation:</b> Internal collision forces may be thousands of newtons, yet only the much smaller external impulse changes the two-cart total.</p><p><b>Reasonableness check:</b> Momentum change and impulse share the unit <i>N s</i>.</p>",
    "heading": "Worked example 3 - External impulse during a collision",
    "kind": "example"
   },
   {
    "body": "<p>Momentum conservation is three scalar equations:</p><span class=\"fl-display\">\\sum p_{x,i}=\\sum p_{x,f},\\quad \\sum p_{y,i}=\\sum p_{y,f},\\quad \\sum p_{z,i}=\\sum p_{z,f}</span><p>An external impulse in one direction does not automatically spoil conservation in a perpendicular direction. A puck striking a wall receives horizontal impulse, while vertical momentum may remain unchanged if vertical impulse is negligible.</p>",
    "heading": "Vector components",
    "major": true
   },
   {
    "body": "<p>A <i>3.0 kg</i> object initially at rest breaks into a <i>1.0 kg</i> piece moving <i>6.0 m/s</i> east and a <i>2.0 kg</i> piece. With negligible external impulse,</p><span class=\"fl-display\">\\mathbf p_2=-\\mathbf p_1=-(1.0)(6.0)\\hat{\\mathbf i}=-6.0\\hat{\\mathbf i}\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p>Therefore</p><span class=\"fl-display\">\\mathbf v_2=\\frac{\\mathbf p_2}{2.0}=-3.0\\hat{\\mathbf i}\\ \\mathrm{m\\,s^{-1}}</span><p>If the first piece instead moves with components <i>(3.0,4.0) m/s</i>, the second must have</p><span class=\"fl-display\">\\mathbf v_2=-\\frac{1.0}{2.0}(3.0,4.0)=(-1.5,-2.0)\\ \\mathrm{m\\,s^{-1}}</span><p><b>Interpretation:</b> Momentum balances as a vector; matching only magnitudes can give a wrong direction.</p><p><b>Reasonableness check:</b> Component sums are zero.</p>",
    "heading": "Worked example 4 - Two-dimensional fragmentation",
    "kind": "example"
   },
   {
    "body": "<p>For fixed total mass <i>M=Σ<sub>i</sub> m<sub>i</sub></i>, define</p><span class=\"fl-display\">\\mathbf R_{\\mathrm{cm}}=\\frac1M\\sum_i m_i\\mathbf r_i</span><p>Differentiating,</p><span class=\"fl-display\">\\mathbf V_{\\mathrm{cm}}=\\frac1M\\sum_i m_i\\mathbf v_i=\\frac{\\mathbf P}M</span><p>Hence</p><span class=\"fl-display\">M\\mathbf A_{\\mathrm{cm}}=\\mathbf F_{\\mathrm{ext,net}}</span><p>Internal forces can rearrange particles but cannot accelerate the center of mass of an isolated fixed-mass system. The inertial frame where <b><i>P</i></b><i>=0</i> is the center-of-momentum frame; in Newtonian fixed-mass mechanics it is also the center-of-mass frame.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-10T-14-17.webp\" alt=\"m1 m2 · center of mass · system motion\"></button><figcaption>A moving two-body system is transformed to the frame where total momentum is zero.</figcaption></figure>",
    "heading": "Center of mass and center of momentum",
    "major": true
   },
   {
    "body": "<p>A <i>2.0 kg</i> cart moves right at <i>5.0 m/s</i>, and a <i>3.0 kg</i> cart moves left at <i>1.0 m/s</i>. Then</p><span class=\"fl-display\">P=(2.0)(5.0)+(3.0)(-1.0)=7.0\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p>The center-of-mass velocity is</p><span class=\"fl-display\">V_{\\mathrm{cm}}=\\frac{7.0}{5.0}=1.4\\ \\mathrm{m\\,s^{-1}}</span><p>rightward.</p><p>In the center-of-momentum frame, velocities are</p><span class=\"fl-display\">v'_1=5.0-1.4=3.6\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">v'_2=-1.0-1.4=-2.4\\ \\mathrm{m\\,s^{-1}}</span><p>The transformed momenta <i>2.0(3.6)=7.2</i> and <i>3.0(-2.4)=-7.2 kg m/s</i> cancel.</p><p><b>Reasonableness check:</b> The center velocity lies between the two object velocities and closer to the heavier cart's velocity.</p>",
    "heading": "Worked example 5 - Center-of-mass velocity",
    "kind": "example"
   },
   {
    "body": "<p>In Newtonian mechanics, observers moving at constant relative velocity <b><i>u</i></b> relate velocities by</p><span class=\"fl-display\">\\mathbf v'=\\mathbf v-\\mathbf u</span><p>Accelerations are unchanged, and the laws of mechanics take the same form in every inertial frame. The source uses this principle to build collision rules from symmetry rather than starting from Newton's force laws.</p><p>It also explores an operational idea: adjust amounts of two materials until a symmetric release gives equal-and-opposite speeds; call those amounts equal masses. But this is not \"just a definition.\" It assumes experimental laws:</p><ul><li>equality is transitive across materials;</li><li>the comparison is independent of release strength;</li><li>orientation and time do not change the result;</li><li>composition can be combined additively.</li></ul><p>A definition supplies a procedure; experiments establish that the procedure produces a consistent physical quantity.</p>",
    "heading": "Galilean relativity and operational mass comparison",
    "major": true
   },
   {
    "body": "<p>It is worth seeing exactly what cancels. Label the force on particle <i>i</i> due to particle <i>j</i> as <b><i>F</i></b><i><sub>j→ i</sub></i>, and let <b><i>F</i></b><i><sub>i</sub><sup>e</sup>xt</i> denote all forces on particle <i>i</i> from outside the boundary. Newton's second law for each constituent is</p><span class=\"fl-display\">\\frac{d\\mathbf p_i}{dt}=\\mathbf F_i^{\\mathrm{ext}}+\\sum_{j\\ne i}\\mathbf F_{j\\to i}</span><p>Add the equations for all <i>N</i> constituents:</p><span class=\"fl-display\">\\frac{d}{dt}\\sum_{i=1}^N\\mathbf p_i=\\sum_{i=1}^N\\mathbf F_i^{\\mathrm{ext}}+\\sum_{i=1}^N\\sum_{j\\ne i}\\mathbf F_{j\\to i}</span><p>The double sum contains every internal interaction twice: once as <b><i>F</i></b><i><sub>j→ i</sub></i> and once as <b><i>F</i></b><i><sub>i→ j</sub></i>. If each internal pair obeys the Newtonian third law, their sum is zero. What remains is</p><span class=\"fl-display\">\\frac{d\\mathbf P}{dt}=\\sum_i \\mathbf F_i^{\\mathrm{ext}}=\\mathbf F_{\\mathrm{ext,net}}</span><p>This proof makes three assumptions visible. First, the inventory must include every constituent whose momentum is supposed to be part of <b><i>P</i></b>. Second, pair cancellation must be valid for the interaction model. Third, the ordinary particle momenta must be the complete momentum inventory. In electrodynamics the last two statements may fail for the particles alone, but adding field momentum repairs the balance.</p><p>The equation is a balance law, not merely a slogan about constancy. It says exactly how conservation fails when the system is not isolated. If a time-dependent external force acts, integrate its vector components:</p><span class=\"fl-display\">P_{x,f}-P_{x,i}=\\int_{t_i}^{t_f}F_{\\mathrm{ext},x}(t)\\,dt</span><p>and similarly for <i>y</i> and <i>z</i>. The area under a force-versus-time graph is impulse. A narrow, high collision-force pulse and a broad, weak friction force can have comparable impulses even though their peak forces differ dramatically.</p>",
    "heading": "The many-particle derivation, written without shortcuts",
    "major": true
   },
   {
    "body": "<p>A two-cart system has initial horizontal momentum <i>2.40 kg m/s</i>. During a short interval, an external bumper force on the system rises linearly from zero to <i>60 N</i> over <i>0.020 s</i>, then falls linearly to zero over the next <i>0.030 s</i>. The force points left; take right as positive.</p><p>The force-time graph is a triangle of base <i>0.050 s</i> and height <i>-60 N</i>. Thus</p><span class=\"fl-display\">J_x=\\frac12(0.050)(-60)=-1.50\\ \\mathrm{N\\,s}</span><p>The final total momentum is</p><span class=\"fl-display\">P_{x,f}=P_{x,i}+J_x=2.40-1.50=0.90\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p><b>Interpretation:</b> The detailed triangular shape matters only through its signed area when our goal is the before-and-after total momentum.</p><p><b>Reasonableness check:</b> The leftward impulse is smaller in magnitude than the initial rightward momentum, so the system should keep moving right but more slowly. The positive result agrees.</p>",
    "heading": "Worked example 5A - Reading impulse from a force pulse",
    "kind": "example"
   },
   {
    "body": "<p>A system need not be isolated in every direction. A projectile that explodes in flight receives a vertical external impulse from gravity if the time interval is long, while horizontal air resistance might be negligible. Horizontal momentum can then be conserved even though vertical momentum is not. Conversely, during a very brief explosion, the gravitational impulse <i>MgΔ t</i> may be tiny compared with fragment momenta, so both components may be approximately conserved.</p><p>Approximation should be quantified. If a <i>5.0 kg</i> system experiences weight for <i>2.0 ms</i>, the downward gravitational impulse is only</p><span class=\"fl-display\">J_g=(5.0)(9.81)(2.0\\times10^{-3})\\approx0.098\\ \\mathrm{N\\,s}</span><p>Compared with a characteristic collision momentum of <i>20 kg m/s</i>, this is about <i>0.49%</i>. Neglecting it is reasonable for a percent-level model but not for a <i>0.1%</i> precision measurement.</p>",
    "heading": "Conservation in selected directions",
    "major": true
   },
   {
    "body": "<p>The lecture hints that relativity and symmetry can guide us toward momentum conservation. Modern analytical mechanics makes that link exact through Noether's theorem: if the laws and constraints of a closed system are unchanged when the entire experiment is translated by the same displacement, total momentum is conserved. Translational symmetry means that an isolated experiment has no privileged absolute location.</p><p>This does not replace the elementary derivation for beginners. Rather, it explains why momentum conservation persists in theories whose force language differs from Newtonian particle mechanics. Newton's third law provides a convenient local cancellation mechanism; spatial-translation symmetry identifies the deeper common structure. The two viewpoints agree in their shared domain.</p>",
    "heading": "Translation symmetry: the modern structural view",
    "major": true
   },
   {
    "body": "<p>Two skaters push apart from rest on ice with negligible external horizontal impulse. One has twice the speed of the other. What mass relation follows in Newtonian mechanics?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p>Initial horizontal momentum is zero. Their final momenta must be equal in magnitude and opposite in direction. If the slower skater has speed <span class=\"fl-inline\">v</span>, then</p><span class=\"fl-display\">m_{\\rm fast}(2v)=m_{\\rm slow}v.</span><p>The faster skater has half the mass. Each receives the same magnitude of impulse from the other.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Momentum Is Conserved",
  "page": 18,
  "groups": [
   {
    "body": "<p>The source tests symmetry using nearly frictionless gliders supported by air. Equal gliders released from rest by an internal spring or small explosion depart with equal speeds in opposite directions. If they reflect with nearly reversed velocities and then stick, they return to rest near the starting point.</p><p>The experimental design matters. Low friction reduces external impulse. Simultaneous arrival at equal distances tests equal speed. A sticky collision tests the inverse process. No apparatus removes uncertainty entirely, so predicted ratios should be compared with measured timing and position uncertainties.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-10T-18-12.webp\" alt=\"object 1 object 2 · Internal separation creates opposite momenta while total momentum stays fixed\"></button><figcaption>Two masses initially together recoil with momenta whose vector sum remains zero.</figcaption></figure>",
    "heading": "The air-track logic",
    "major": true
   },
   {
    "body": "<p>Suppose equal masses move with velocities <i>v<sub>1</sub></i> and <i>v<sub>2</sub></i> and stick. Momentum conservation gives</p><span class=\"fl-display\">mv_1+mv_2=(2m)v_f</span><p>so</p><span class=\"fl-display\">v_f=\\frac{v_1+v_2}2</span><p>The same result follows from Galilean relativity. Move to a frame traveling with one mass, use the symmetric case, then transform back. This illustrates an important test: a valid conservation rule must retain its form under a change of inertial frame in the regime where Galilean transformations apply.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-10T-19-17.webp\" alt=\"before · after · Compare total momentum of the isolated system before and after\"></button><figcaption>Before-and-after velocity and momentum bars depict two carts sticking together.</figcaption></figure>",
    "heading": "Equal masses that stick",
    "major": true
   },
   {
    "body": "<p>A <i>0.50 kg</i> cart moves right at <i>4.0 m/s</i>, while an equal cart moves left at <i>2.0 m/s</i>. They stick.</p><span class=\"fl-display\">v_f=\\frac{4.0+(-2.0)}2=1.0\\ \\mathrm{m\\,s^{-1}}</span><p>Initial momentum is</p><span class=\"fl-display\">P_i=(0.50)(4.0)+(0.50)(-2.0)=1.0\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p>Final momentum is</p><span class=\"fl-display\">P_f=(1.00)(1.0)=1.0\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p><b>Interpretation:</b> The pair moves right because the rightward initial momentum was larger.</p><p><b>Reasonableness check:</b> The final velocity lies between the initial velocities, as a weighted average must.</p>",
    "heading": "Worked example 6 - Equal carts stick",
    "kind": "example"
   },
   {
    "body": "<p>For two objects that stick,</p><span class=\"fl-display\">m_1\\mathbf v_{1i}+m_2\\mathbf v_{2i}=(m_1+m_2)\\mathbf v_f</span><p>so</p><span class=\"fl-display\">\\mathbf v_f=\\frac{m_1\\mathbf v_{1i}+m_2\\mathbf v_{2i}}{m_1+m_2}</span><p>The final velocity equals the initial center-of-mass velocity. Internal sticking forces change relative motion but not center-of-mass motion.</p>",
    "heading": "Unequal masses and perfectly inelastic collision",
    "major": true
   },
   {
    "body": "<p>A <i>1.0 kg</i> cart moving at <i>6.0 m/s</i> right sticks to a stationary <i>2.0 kg</i> cart.</p><span class=\"fl-display\">v_f=\\frac{(1.0)(6.0)+(2.0)(0)}{3.0}=2.0\\ \\mathrm{m\\,s^{-1}}</span><p>This is one-third the incident speed, matching the source's one-against-two argument.</p><p><b>Reasonableness check:</b> Initial momentum <i>6.0</i> equals final momentum <i>3.0(2.0)=6.0 kg m/s</i>. The final velocity lies between <i>0</i> and <i>6.0 m/s</i>.</p>",
    "heading": "Worked example 7 - One mass strikes twice its mass",
    "kind": "example"
   },
   {
    "body": "<p>If a single mass <i>m</i> continues at speed <i>v</i> while two stuck masses <i>2m</i> move at <i>v/2</i>, then in the same time the single mass travels twice the distance:</p><span class=\"fl-display\">\\frac{d_m}{d_{2m}}=\\frac v{v/2}=2</span><p>Placing track endpoints in a <i>2:1</i> distance ratio makes simultaneous arrival an observable test of the speed relation. This converts an abstract momentum prediction into timing evidence.</p>",
    "heading": "The distance-ratio experiment",
    "major": true
   },
   {
    "body": "<p>A single cart travels at <i>0.80 m/s</i>; a stuck pair is predicted to travel at <i>0.40 m/s</i>. If the pair's endpoint is <i>1.20 m</i> away, the required single-cart endpoint is</p><span class=\"fl-display\">d_m=2(1.20)=2.40\\ \\mathrm m</span><p>Both arrival times are</p><span class=\"fl-display\">t_m=\\frac{2.40}{0.80}=3.0\\ \\mathrm s,\\quad t_{2m}=\\frac{1.20}{0.40}=3.0\\ \\mathrm s</span><p><b>Assumptions:</b> negligible drag, prompt sticking, and distances measured from positions after the short initiating interaction.</p><p><b>Reasonableness check:</b> The faster object is assigned the longer path by the same factor.</p>",
    "heading": "Worked example 8 - Designing the endpoint test",
    "kind": "example"
   },
   {
    "body": "<p>By assembling equal units, one can test mass ratios such as <i>1:2</i>, <i>2:3</i>, and <i>3:5</i>. Rational ratios approximate any measured positive ratio as closely as desired. The source's construction builds confidence in the general weighted-sum rule from symmetry, composition, relativity, and experiment.</p><p>Modern analysis usually starts from <b><i>F</i></b><i><sub>ext</sub>=d</i><b><i>P</i></b><i>/dt</i>, but the alternative route teaches an important methodological lesson: definitions, symmetry, transformations, and experimental consistency can reveal a conserved quantity even before the microscopic force law is known.</p>",
    "heading": "From rational mass ratios to a general rule",
    "major": true
   },
   {
    "body": "<p>An experiment does not observe \"conservation\" directly. It records positions or photogate times, estimates velocities, multiplies by calibrated masses, and compares an initial momentum sum with a final one. A useful dimensionless discrepancy is</p><span class=\"fl-display\">\\varepsilon_P=\\frac{|P_f-P_i|}{\\max(|P_i|,P_{\\mathrm{scale}})}</span><p>where <i>P<sub>scale</sub></i> is a representative nonzero momentum when <i>P<sub>i</sub></i> is near zero. The discrepancy must be compared with propagated measurement uncertainty and estimated external impulse. A nonzero difference smaller than the uncertainty is not evidence against conservation; a repeatable difference far larger than uncertainty signals unmodeled impulse, calibration error, or an incomplete system.</p><p>Photogate speed measurements average motion over a flag of finite width. Track tilt creates a persistent external force. Air drag and imperfect leveling matter more during long coasting intervals than during a brief collision. A sticky fastener may release heat and sound, which spoils kinetic-energy conservation but not the momentum test. Magnetic bumpers store and release energy, providing a better elastic approximation, but fringe fields can interact with nearby metal. Good experimental reasoning identifies which imperfection affects which conservation statement.</p>",
    "heading": "What an air-track test really measures",
    "major": true
   },
   {
    "body": "<p>Two equal <i>0.2500 kg</i> carts recoil from rest. Measured velocities are <i>v<sub>1</sub>=0.842±0.004 m/s</i> and <i>v<sub>2</sub>=-0.834±0.004 m/s</i>. Treat mass uncertainty as negligible.</p><p>The measured final momentum is</p><span class=\"fl-display\">P_f=(0.2500)(0.842-0.834)=0.0020\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p>For independent velocity uncertainties, the uncertainty of the sum is approximately</p><span class=\"fl-display\">\\sigma_P=0.2500\\sqrt{(0.004)^2+(0.004)^2}\\approx0.0014\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p>The residual is about <i>1.4σ<sub>P</sub></i>, small enough to be compatible with measurement scatter and modest unmodeled impulse. It would be unjustified to announce a violation from one trial. Repeated trials, randomized launch directions, and a measured coast-down acceleration would help separate bias from noise.</p><p><b>Interpretation:</b> Conservation is tested by a quantitative uncertainty budget, not by demanding that rounded numbers cancel exactly.</p><p><b>Reasonableness check:</b> Each cart momentum is about <i>0.21 kg m/s</i>, so the <i>0.0020 kg m/s</i> residual is roughly one percent of either contribution.</p>",
    "heading": "Worked example 8A - Comparing a momentum discrepancy with uncertainty",
    "kind": "example"
   },
   {
    "body": "<p>Under <b><i>v</i></b><i><sub>i</sub>'=</i><b><i>v</i></b><i><sub>i</sub>−</i><b><i>u</i></b>, total Newtonian momentum becomes</p><span class=\"fl-display\">\\mathbf P'=\\sum_i m_i(\\mathbf v_i-\\mathbf u)=\\mathbf P-M\\mathbf u</span><p>The numerical value of total momentum is frame dependent, but its conservation is frame independent for a fixed-mass isolated system. If <b><i>P</i></b><i><sub>f</sub>=</i><b><i>P</i></b><i><sub>i</sub></i>, then</p><span class=\"fl-display\">\\mathbf P'_f=\\mathbf P_f-M\\mathbf u=\\mathbf P_i-M\\mathbf u=\\mathbf P'_i</span><p>Choosing <b><i>u</i></b><i>=</i><b><i>P</i></b><i>/M</i> produces the center-of-momentum frame. This often turns a lopsided laboratory collision into a symmetric approach-and-separation problem. After solving there, add <b><i>u</i></b> to every final velocity to return to the laboratory frame. The same change of frame alters kinetic energy, but whether a collision is elastic remains unchanged: the change in total kinetic energy is the same because the frame-dependent center-of-mass contribution is unchanged between initial and final states.</p>",
    "heading": "Galilean transformation of total momentum",
    "major": true
   },
   {
    "body": "<p>For a given initial total momentum, infinitely many final states can have the same vector sum. If a stationary object explodes into three fragments in a plane, momentum provides two component equations, but the three final velocity vectors contain six scalar components. Masses, directions, released energy, or other constraints are needed to determine a unique outcome. Conservation narrows possibilities; it does not always select one.</p><p>This observation is a useful guard against \"equation hunting.\" Count unknown scalar quantities and independent equations before solving. A one-dimensional perfectly inelastic collision has one unknown shared final velocity, so one momentum equation is enough. A one-dimensional elastic collision has two unknown final velocities, so momentum and kinetic-energy conservation together can determine them. A two-dimensional elastic collision of two particles generally needs geometric information in addition to three-momentum and energy balances.</p><p>Momentum also should not be confused with angular momentum. A force can deliver zero net linear impulse to a system while a separated force pair produces a torque and changes rotation. Conversely, a force through the center of mass may change linear momentum without changing angular momentum about that center. Collision problems involving off-center impacts can therefore require both conservation laws and rotational kinetic energy. Chapter 10's central linear-momentum methods remain valid, but they may be only one part of the inventory.</p><p>Finally, a conserved total can conceal large internal changes. Two fragments may acquire huge opposite momenta while their sum stays zero. Momentum conservation limits the sum, not each term. This is exactly why explosions, recoil, and particle production can be dynamically dramatic without violating the conservation law.</p>",
    "heading": "Momentum conservation is necessary, not sufficient",
    "major": true
   },
   {
    "body": "<p>Two objects stick in an isolated one-dimensional collision. Can their final velocity exceed both initial velocities?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p><b>Answer:</b> With positive masses, the final velocity is a weighted average of the two initial velocities, so it lies between them. If extra internal energy drives an explosion rather than simple sticking, the objects need not share one final velocity and this conclusion does not apply.</p>"
   },
   {
    "heading": "Worked Example 8B · Remove a common velocity offset",
    "kind": "example",
    "body": "<p>Use the recoil measurements <span class=\"fl-inline\">+0.842</span> and <span class=\"fl-inline\">-0.834\\,\\mathrm{m/s}</span> for equal <span class=\"fl-inline\">0.2500\\,\\mathrm{kg}</span> carts. A stationary marker processed by the same tracking program appears to move at <span class=\"fl-inline\">+0.004\\,\\mathrm{m/s}</span>. Suppose the same additive offset affects all three readings. What are the corrected total momentum and the speed of separation?</p><p><b>Solution.</b> Subtract the marker reading from both signed velocities.</p><span class=\"fl-display\">v_1=0.842-0.004=0.838\\,\\mathrm{m/s}</span><span class=\"fl-display\">v_2=-0.834-0.004=-0.838\\,\\mathrm{m/s}</span><p>The corrected total momentum vanishes to the displayed precision. The original excess was <span class=\"fl-inline\">2m(0.004\\,\\mathrm{m/s})=0.0020\\,\\mathrm{kg\\,m/s}</span>. The separation speed is unchanged.</p><span class=\"fl-display\">v_1-v_2=0.838-(-0.838)=1.676\\,\\mathrm{m/s}</span><p>A common translation of the tracking frame affects the sum of velocities and cancels from their difference.</p>"
   },
   {
    "heading": "Self-check · A single calibration used twice",
    "kind": "check",
    "body": "<p>Suppose each original cart velocity has independent standard uncertainty <span class=\"fl-inline\">0.004\\,\\mathrm{m/s}</span>, and the marker correction has independent standard uncertainty <span class=\"fl-inline\">0.003\\,\\mathrm{m/s}</span>. What is the standard uncertainty of the corrected momentum? Does the marker contribute to the uncertainty of separation speed?</p>",
    "answer": "<p>Write the measured cart velocities as <span class=\"fl-inline\">u_1,u_2</span> and the marker velocity as <span class=\"fl-inline\">b</span>. The corrected momentum is <span class=\"fl-inline\">m(u_1+u_2-2b)</span>. The same marker enters twice, so multiply its uncertainty by two before squaring.</p><span class=\"fl-display\">\\sigma_P=0.2500\\sqrt{2(0.004)^2+4(0.003)^2}\\,\\mathrm{kg\\,m/s}</span><span class=\"fl-display\">\\simeq0.00206\\,\\mathrm{kg\\,m/s}</span><p>In <span class=\"fl-inline\">(u_1-b)-(u_2-b)</span> the correction cancels exactly. Only the two original velocity uncertainties contribute to this difference, giving <span class=\"fl-inline\">\\sqrt2(0.004)\\simeq0.00566\\,\\mathrm{m/s}</span>.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Momentum and Energy",
  "page": 23,
  "groups": [
   {
    "body": "<p>Momentum is conserved for an isolated system in elastic, inelastic, perfectly inelastic, and explosive interactions. Kinetic energy behaves differently.</p><ul><li><b>Elastic:</b> total kinetic energy before and after is the same.</li><li><b>Inelastic:</b> final kinetic energy is smaller; energy appears as deformation, heat, sound, rotation, vibration, or excitation.</li><li><b>Perfectly inelastic:</b> objects stick; kinetic-energy loss is maximal for fixed initial momenta and masses.</li><li><b>Superelastic or explosive:</b> stored internal energy is converted to kinetic energy, so final kinetic energy is larger.</li></ul><p>Total energy remains conserved when all forms are included. Saying \"kinetic energy is lost\" means it leaves the macroscopic translational kinetic-energy account, not that energy ceases to exist.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-10T-24-17.webp\" alt=\"momentum · vector; conserved in isolation · kinetic energy · scalar; collision-dependent · use both · to constrain outcomes\"></button><figcaption>Parallel ledgers show momentum conserved while kinetic energy changes into internal energy.</figcaption></figure>",
    "heading": "Momentum conservation does not classify a collision",
    "major": true
   },
   {
    "body": "<p>For a perfectly inelastic one-dimensional collision,</p><span class=\"fl-display\">v_f=\\frac{m_1v_1+m_2v_2}{m_1+m_2}</span><p>The change in translational kinetic energy can be simplified to</p><span class=\"fl-display\">K_f-K_i=-\\frac12\\mu(v_1-v_2)^2</span><p>where</p><span class=\"fl-display\">\\mu=\\frac{m_1m_2}{m_1+m_2}</span><p>is the reduced mass. The expression is never positive. It depends on relative speed, not on the motion shared by both objects. In the center-of-momentum frame, it is exactly the kinetic energy of relative motion that disappears into internal forms.</p><p>The center-of-mass decomposition makes that claim precise. Let</p><span class=\"fl-display\">\\mathbf v_1=\\mathbf V_{\\mathrm{cm}}+\\mathbf u_1,\\quad \\mathbf v_2=\\mathbf V_{\\mathrm{cm}}+\\mathbf u_2</span><p>where <i>m<sub>1</sub></i><b><i>u</i></b><i><sub>1</sub>+m<sub>2</sub></i><b><i>u</i></b><i><sub>2</sub>=0</i>. Expanding the kinetic energy gives</p><span class=\"fl-display\">K=\\frac12(m_1+m_2)V_{\\mathrm{cm}}^2+\\frac12m_1u_1^2+\\frac12m_2u_2^2</span><p>The cross terms vanish because the relative momenta sum to zero. For two bodies, the relative part simplifies to</p><span class=\"fl-display\">K_{\\mathrm{rel}}=\\frac12\\mu|\\mathbf v_1-\\mathbf v_2|^2</span><p>Thus the total kinetic energy separates into motion of the system as a whole and motion inside the system:</p><span class=\"fl-display\">K=\\frac{P^2}{2M}+\\frac12\\mu v_{\\mathrm{rel}}^2</span><p>External impulse is negligible in an isolated collision, so <i>P</i> and therefore <i>P<sup>2</sup>/(2M)</i> cannot change. Collision type is determined by what happens to the relative-motion term. Sticking sets final relative speed to zero and removes all of that term from translational kinetic energy. An elastic impact preserves its magnitude. An explosion increases it by drawing on internal energy.</p>",
    "heading": "Energy loss when objects stick",
    "major": true
   },
   {
    "body": "<p>Let two <i>1.0 kg</i> carts move at <i>5.0 m/s</i> and <i>1.0 m/s</i> to the right, then stick. Their center-of-mass speed is</p><span class=\"fl-display\">V_{\\mathrm{cm}}=\\frac{5.0+1.0}2=3.0\\ \\mathrm{m\\,s^{-1}}</span><p>In the laboratory, the initial and final kinetic energies are</p><span class=\"fl-display\">K_i=\\frac12(1.0)(5.0)^2+\\frac12(1.0)(1.0)^2=13.0\\ \\mathrm J</span><span class=\"fl-display\">K_f=\\frac12(2.0)(3.0)^2=9.0\\ \\mathrm J</span><p>The loss is <i>4.0 J</i>. In the center-of-momentum frame, the velocities are <i>+2.0 m/s</i> and <i>-2.0 m/s</i>, so</p><span class=\"fl-display\">K'_i=2\\left[\\frac12(1.0)(2.0)^2\\right]=4.0\\ \\mathrm J,\\quad K'_f=0</span><p>The kinetic energies differ between frames, but the decrease is <i>4.0 J</i> in both. The <i>9.0 J</i> center-of-mass kinetic energy is an unchanged common-motion contribution.</p><p><b>Reasonableness check:</b> With <i>μ=0.50 kg</i> and relative speed <i>4.0 m/s</i>, <span class=\"fl-inline\">\\tfrac12\\mu v_{\\rm rel}^2=4.0\\,\\mathrm J</span>, matching both calculations.</p>",
    "heading": "Worked example 9A - The same collision in two frames",
    "kind": "example"
   },
   {
    "body": "<p>Return to the <i>1.0 kg</i> cart at <i>6.0 m/s</i> sticking to <i>2.0 kg</i> at rest.</p><span class=\"fl-display\">K_i=\\frac12(1.0)(6.0)^2=18\\ \\mathrm J</span><p>The final speed is <i>2.0 m/s</i>, so</p><span class=\"fl-display\">K_f=\\frac12(3.0)(2.0)^2=6.0\\ \\mathrm J</span><p>Thus</p><span class=\"fl-display\">\\Delta K=6.0-18=-12\\ \\mathrm J</span><p>Using the reduced-mass formula,</p><span class=\"fl-display\">\\mu=\\frac{(1.0)(2.0)}{3.0}=\\frac23\\ \\mathrm{kg}</span><span class=\"fl-display\">\\Delta K=-\\frac12\\left(\\frac23\\right)(6.0)^2=-12\\ \\mathrm J</span><p><b>Interpretation:</b> The missing translational kinetic energy becomes internal energy.</p><p><b>Reasonableness check:</b> Momentum is still <i>6.0 kg m/s</i>; energy and momentum have different units and different conservation conditions.</p>",
    "heading": "Worked example 9 - Momentum survives; kinetic energy changes",
    "kind": "example"
   },
   {
    "body": "<p>Consider two bodies moving on the same line with negligible external impulse. Take all velocities as signed components on one axis. Momentum is conserved,</p><span class=\"fl-display\">m_1v_{1i}+m_2v_{2i}=m_1v_{1f}+m_2v_{2f}</span><p>An elastic collision also conserves the sum of the two translational kinetic energies,</p><span class=\"fl-display\">\\frac12m_1v_{1i}^2+\\frac12m_2v_{2i}^2=\\frac12m_1v_{1f}^2+\\frac12m_2v_{2f}^2</span><p><b>Factor before solving.</b> Move the terms for body 1 to the left and those for body 2 to the right in each balance. Momentum gives the common impulse magnitude for an approaching pair with body 1 on the left,</p><span class=\"fl-display\">I=m_1(v_{1i}-v_{1f})=m_2(v_{2f}-v_{2i}).</span><p>Factor each difference of squares in the energy equation. The factors of mass times velocity change are precisely the two expressions for <span class=\"fl-inline\">I</span>,</p><span class=\"fl-display\">I(v_{1i}+v_{1f})=I(v_{2f}+v_{2i}).</span><p>If <span class=\"fl-inline\">I=0</span>, both velocities are unchanged. For the collision with nonzero impulse, cancel <span class=\"fl-inline\">I</span> and rearrange,</p><span class=\"fl-display\">v_{2f}-v_{1f}=v_{1i}-v_{2i}.</span><p>The separation speed equals the approach speed. Substitute <span class=\"fl-inline\">v_{2f}=v_{1f}+v_{1i}-v_{2i}</span> into momentum conservation, solve for <span class=\"fl-inline\">v_{1f}</span>, and then recover <span class=\"fl-inline\">v_{2f}</span>,</p><span class=\"fl-display\">v_{1f}=\\frac{m_1-m_2}{m_1+m_2}v_{1i}+\\frac{2m_2}{m_1+m_2}v_{2i}</span><span class=\"fl-display\">v_{2f}=\\frac{2m_1}{m_1+m_2}v_{1i}+\\frac{m_2-m_1}{m_1+m_2}v_{2i}</span><p>For equal masses the velocities exchange. A moving cart striking an equal stationary cart stops while the target departs at the incident velocity. Repelling magnets on low-friction gliders can approximate this exchange without contact.</p>",
    "heading": "Elastic collisions",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">1.0\\,\\mathrm{kg}</span> cart moving right at <span class=\"fl-inline\">6.0\\,\\mathrm{m/s}</span> strikes a stationary <span class=\"fl-inline\">2.0\\,\\mathrm{kg}</span> cart elastically. Find the final velocities.</p><p><b>Solution.</b> Take rightward as positive. The target starts at rest, so the terms containing <span class=\"fl-inline\">v_{2i}</span> vanish. The first cart keeps the fraction <span class=\"fl-inline\">(m_1-m_2)/(m_1+m_2)</span> of its signed velocity,</p><span class=\"fl-display\">v_{1f}=\\frac{1.0-2.0}{3.0}(6.0)=-2.0\\ \\mathrm{m\\,s^{-1}}</span><p>The target acquires the fraction <span class=\"fl-inline\">2m_1/(m_1+m_2)</span> of the incident velocity,</p><span class=\"fl-display\">v_{2f}=\\frac{2(1.0)}{3.0}(6.0)=4.0\\ \\mathrm{m\\,s^{-1}}</span><p>The first cart rebounds. The carts separate at <span class=\"fl-inline\">4.0-(-2.0)=6.0\\,\\mathrm{m/s}</span>, equal to their approach speed.</p><p><b>Independent checks.</b> Retain the sign of the rebound velocity when adding momenta,</p><span class=\"fl-display\">P_f=(1.0)(-2.0)+(2.0)(4.0)=6.0\\ \\mathrm{kg\\,m\\,s^{-1}}=P_i</span><p>When computing energy, squaring that velocity gives a positive term,</p><span class=\"fl-display\">K_f=\\frac12(1.0)(2.0)^2+\\frac12(2.0)(4.0)^2=2.0+16=18\\ \\mathrm J=K_i</span>",
    "heading": "Worked example 10 - Elastic collision with unequal masses",
    "kind": "example"
   },
   {
    "body": "<p>Write the initial approach speed as <span class=\"fl-inline\">u=v_{1i}-v_{2i}&gt;0</span> for body 1 approaching from the left. The coefficient of restitution compares the outgoing separation speed with <span class=\"fl-inline\">u</span>,</p><span class=\"fl-display\">e=\\frac{\\text{relative separation speed}}{\\text{relative approach speed}}=\\frac{v_{2f}-v_{1f}}{v_{1i}-v_{2i}}</span><p>A passive head-on collision usually has <span class=\"fl-inline\">0\\le e\\le1</span>. Sticking gives <span class=\"fl-inline\">e=0</span> and an elastic collision gives <span class=\"fl-inline\">e=1</span>. Release of stored energy can give <span class=\"fl-inline\">e&gt;1</span>. The chosen value is an empirical description of an impact at the specified speed.</p><p><b>Solve for the two velocities.</b> Let <span class=\"fl-inline\">P=m_1v_{1i}+m_2v_{2i}</span>. Inserting <span class=\"fl-inline\">v_{2f}=v_{1f}+eu</span> in the momentum balance gives</p><span class=\"fl-display\">P=(m_1+m_2)v_{1f}+m_2eu.</span><p>Isolate <span class=\"fl-inline\">v_{1f}</span>, then add <span class=\"fl-inline\">eu</span> to obtain <span class=\"fl-inline\">v_{2f}</span>,</p><span class=\"fl-display\">v_{1f}=\\frac{m_1v_{1i}+m_2v_{2i}-m_2e(v_{1i}-v_{2i})}{m_1+m_2}</span><span class=\"fl-display\">v_{2f}=\\frac{m_1v_{1i}+m_2v_{2i}+m_1e(v_{1i}-v_{2i})}{m_1+m_2}</span><p><b>Check the energy loss.</b> The center-of-mass speed stays fixed. In the center-of-mass frame the kinetic energy is <span class=\"fl-inline\">\\mu u^2/2</span> before and <span class=\"fl-inline\">\\mu(eu)^2/2</span> after, where <span class=\"fl-inline\">\\mu=m_1m_2/(m_1+m_2)</span>. Thus</p><span class=\"fl-display\">K_i-K_f=\\tfrac12\\mu(1-e^2)u^2.</span><p>For an oblique impact the restitution rule concerns relative motion along the normal. Friction and rotation may affect the tangential motion.</p>",
    "heading": "Coefficient of restitution",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">0.40\\,\\mathrm{kg}</span> cart moving right at <span class=\"fl-inline\">3.0\\,\\mathrm{m/s}</span> strikes a stationary <span class=\"fl-inline\">0.60\\,\\mathrm{kg}</span> cart. Find the outgoing velocities and kinetic energy loss for <span class=\"fl-inline\">e=0.50</span>.</p><p><b>Solution.</b> Take rightward as positive. Negligible external impulse gives the momentum equation in SI units,</p><span class=\"fl-display\">0.40(3.0)=0.40v_{1f}+0.60v_{2f}</span><p>The separation speed is half the approach speed,</p><span class=\"fl-display\">v_{2f}-v_{1f}=0.50(3.0-0)=1.50\\ \\mathrm{m\\,s^{-1}}</span><p>Use the second equation to eliminate <span class=\"fl-inline\">v_{2f}</span> from the first,</p><span class=\"fl-display\">1.20=0.40v_{1f}+0.60(v_{1f}+1.50)</span><p>This leaves <span class=\"fl-inline\">v_{1f}=0.30\\,\\mathrm{m/s}</span> and <span class=\"fl-inline\">v_{2f}=1.80\\,\\mathrm{m/s}</span>, both rightward. The initial kinetic energy is <span class=\"fl-inline\">1.80\\,\\mathrm J</span>. The final value is</p><span class=\"fl-display\">K_f=\\frac12(0.40)(0.30)^2+\\frac12(0.60)(1.80)^2=0.990\\ \\mathrm J</span><p>The loss is <span class=\"fl-inline\">0.810\\,\\mathrm J</span>. For a second calculation, the reduced mass is <span class=\"fl-inline\">0.24\\,\\mathrm{kg}</span> and the initial relative speed is <span class=\"fl-inline\">3.0\\,\\mathrm{m/s}</span>,</p><span class=\"fl-display\">K_i-K_f=\\tfrac12(0.24)(1-0.50^2)(3.0)^2\\,\\mathrm J=0.810\\,\\mathrm J.</span>",
    "heading": "Worked example 10A - A partially elastic impact",
    "kind": "example"
   },
   {
    "body": "<p>A gun and projectile initially at rest have zero total momentum. After firing,</p><span class=\"fl-display\">m_b\\mathbf v_b+M_g\\mathbf v_g=0</span><p>so</p><span class=\"fl-display\">\\mathbf v_g=-\\frac{m_b}{M_g}\\mathbf v_b</span><p>The gun's speed is small because its mass is large, but its momentum magnitude equals the projectile's.</p>",
    "heading": "Recoil and propulsion",
    "major": true
   },
   {
    "body": "<p>A <i>0.010 kg</i> bullet leaves a <i>4.0 kg</i> gun at <i>400 m/s</i>. Treat the quoted velocities in the ground frame and neglect external impulse during firing.</p><span class=\"fl-display\">v_g=-\\frac{0.010}{4.0}(400)=-1.0\\ \\mathrm{m\\,s^{-1}}</span><p>Bullet kinetic energy:</p><span class=\"fl-display\">K_b=\\frac12(0.010)(400)^2=800\\ \\mathrm J</span><p>Gun kinetic energy:</p><span class=\"fl-display\">K_g=\\frac12(4.0)(1.0)^2=2.0\\ \\mathrm J</span><p><b>Interpretation:</b> Equal momentum magnitudes do not mean equal kinetic energies; for fixed momentum, <i>K=p<sup>2</sup>/(2m)</i>, so the lighter object carries more kinetic energy.</p>",
    "heading": "Worked example 11 - Gun recoil energy",
    "kind": "example"
   },
   {
    "body": "<p>A rocket gains forward momentum by sending exhaust backward relative to its own motion. The exchange works even in vacuum. Choose a fixed inertial frame, neglect external impulse, and take the forward direction as positive.</p><p><b>Follow one small parcel.</b> Just before ejection the rocket has mass <span class=\"fl-inline\">M</span> and speed <span class=\"fl-inline\">v</span>. If the expelled mass is <span class=\"fl-inline\">dm_{\\rm out}&gt;0</span>, the remaining rocket has mass <span class=\"fl-inline\">M-dm_{\\rm out}</span> and velocity <span class=\"fl-inline\">v+dv</span>. The exhaust leaves with backward speed <span class=\"fl-inline\">v_e</span> relative to the rocket, so its velocity in the fixed frame is <span class=\"fl-inline\">v-v_e</span> to the required order. Conservation for the rocket and parcel together gives</p><span class=\"fl-display\">Mv=(M-dm_{\\mathrm{out}})(v+dv)+dm_{\\mathrm{out}}(v-v_e)</span><p>Expand the product. The terms <span class=\"fl-inline\">Mv</span> cancel, as do <span class=\"fl-inline\">-v\\,dm_{\\rm out}</span> and <span class=\"fl-inline\">+v\\,dm_{\\rm out}</span>. Dropping the second-order term <span class=\"fl-inline\">dv\\,dm_{\\rm out}</span> leaves</p><span class=\"fl-display\">M\\,dv=v_e\\,dm_{\\mathrm{out}}</span><p>The rocket’s own mass change is <span class=\"fl-inline\">dM=-dm_{\\rm out}</span>. In terms of that signed quantity,</p><span class=\"fl-display\">M\\,dv=-v_e\\,dM</span><p>The signs agree with forward acceleration while mass decreases. Each parcel gives a larger speed change as the remaining mass decreases.</p><p><b>Add the changes.</b> With constant exhaust speed, integrate using the instantaneous mass in the denominator,</p><span class=\"fl-display\">\\int_{v_i}^{v_f}dv=-v_e\\int_{M_i}^{M_f}\\frac{dM}{M}.</span><p>The limits give the ideal rocket equation,</p><span class=\"fl-display\">\\Delta v=v_e\\ln\\left(\\frac{M_i}{M_f}\\right)</span><p>For a small expelled mass <span class=\"fl-inline\">m\\ll M_i</span>, the factor <span class=\"fl-inline\">-\\ln(1-m/M_i)</span> is approximately <span class=\"fl-inline\">m/M_i</span>. This recovers the single small-parcel estimate <span class=\"fl-inline\">\\Delta v\\simeq v_e m/M_i</span>.</p><p>The rocket alone is an open system, so its momentum balance includes flux through its boundary. The rocket and all exhaust form a closed collection if external forces are negligible. For a real flight, gravity, drag, steering, changes in exhaust performance and staging must be included in the velocity budget.</p>",
    "heading": "Rockets and changing mass",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A rocket has constant effective exhaust speed <span class=\"fl-inline\">v_e=3.0\\,\\mathrm{km/s}</span> and mass ratio <span class=\"fl-inline\">M_i/M_f=4.0</span>. Find the ideal speed change in a straight burn with negligible external forces.</p><p><b>Solution.</b> The final mass is one quarter of the initial mass. Use the logarithm of the dimensionless ratio,</p><span class=\"fl-display\">\\Delta v=(3.0\\ \\mathrm{km/s})\\ln4\\approx(3.0)(1.386)\\ \\mathrm{km/s}\\approx4.16\\ \\mathrm{km/s}</span><p><b>Check by splitting the burn.</b> Break the process into two successive halvings of the mass. Each contributes <span class=\"fl-inline\">(3.0\\,\\mathrm{km/s})\\ln2\\simeq2.08\\,\\mathrm{km/s}</span>. Adding the two changes gives <span class=\"fl-inline\">4.16\\,\\mathrm{km/s}</span>, or about <span class=\"fl-inline\">4.2\\,\\mathrm{km/s}</span> to two significant figures.</p><p>Equal mass ratios give equal increments of speed. The second interval expels only half as much mass as the first, since it begins with a lighter rocket.</p>",
    "heading": "Worked example 12 - Ideal rocket delta-v",
    "kind": "example"
   },
   {
    "body": "<p>An isolated lump explodes into pieces. Can total kinetic energy increase while total momentum remains zero?</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Yes. Internal chemical or elastic energy can become kinetic energy. Vector momenta can sum to zero while the positive scalar kinetic energies add.</p>"
   },
   {
    "heading": "Self-check · Which energy is reduced by a factor of four?",
    "kind": "check",
    "body": "<p>In the <span class=\"fl-inline\">e=0.50</span> collision the outgoing relative speed is half the incoming one. Why is the final kinetic energy <span class=\"fl-inline\">0.990\\,\\mathrm J</span> instead of one quarter of <span class=\"fl-inline\">1.80\\,\\mathrm J</span>?</p>",
    "answer": "<p>The center of mass still travels at <span class=\"fl-inline\">1.20\\,\\mathrm{m/s}</span>, so its kinetic energy stays at <span class=\"fl-inline\">\\tfrac12(1.00)(1.20)^2=0.720\\,\\mathrm J</span>. Subtract this part before applying the restitution factor <span class=\"fl-inline\">e^2</span> to the energy of relative motion.</p><span class=\"fl-display\">K_f=K_{\\rm cm}+e^2(K_i-K_{\\rm cm})</span><span class=\"fl-display\">=0.720\\,\\mathrm J+0.25(1.80-0.720)\\,\\mathrm J=0.990\\,\\mathrm J.</span><p>Only the initial <span class=\"fl-inline\">1.08\\,\\mathrm J</span> of relative kinetic energy falls to one quarter. An elastic collision with <span class=\"fl-inline\">e=1</span> would preserve both contributions.</p>"
   },
   {
    "heading": "Self-check · Equal masses expelled at different times",
    "kind": "check",
    "body": "<p>Suppose a rocket starts with mass <span class=\"fl-inline\">3m</span> and expels mass <span class=\"fl-inline\">m</span> twice in successive continuous burns, ending with mass <span class=\"fl-inline\">m</span>. With the same exhaust speed and negligible external forces, which burn produces the larger speed change?</p>",
    "answer": "<p>The first contributes <span class=\"fl-inline\">v_e\\ln(3/2)</span> and the second <span class=\"fl-inline\">v_e\\ln2</span>. The second is larger because the same expelled mass represents a larger fraction of what remains. Their sum is <span class=\"fl-inline\">v_e\\ln3</span>, exactly the result for a single uninterrupted burn.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Relativistic Momentum",
  "page": 31,
  "groups": [
   {
    "body": "<p>The source uses the historical language of velocity-dependent mass. Modern particle physics normally keeps a particle's rest or invariant mass <i>m</i> constant and writes</p><span class=\"fl-display\">\\mathbf p=\\gamma m\\mathbf v</span><p>where</p><span class=\"fl-display\">\\gamma=\\frac1{\\sqrt{1-v^2/c^2}}</span><p>Total energy is</p><span class=\"fl-display\">E=\\gamma mc^2</span><p>and kinetic energy is</p><span class=\"fl-display\">K=(\\gamma-1)mc^2</span><p>At low speed, <span class=\"fl-inline\">\\gamma\\simeq1+\\tfrac12 v^2/c^2</span>, so</p><span class=\"fl-display\">\\mathbf p\\approx m\\mathbf v,\\quad K\\approx\\frac12mv^2</span><p>Calling <i>γ m</i> \"relativistic mass\" can reproduce some formulas, but invariant mass makes the energy-momentum four-vector and multi-particle systems clearer.</p>",
    "heading": "Modern invariant-mass convention",
    "major": true
   },
   {
    "body": "<p>The fractional correction to Newtonian momentum is <i>γ-1</i>. At <i>0.10c</i>, <i>γ≈1.005</i>, so <i>mv</i> is low by about half a percent. At <i>0.30c</i>, <i>γ≈1.048</i>, a nearly five-percent correction. At <i>0.60c</i>, <i>γ=1.25</i>, and at <i>0.90c</i>, <i>γ≈2.294</i>. There is no universal speed at which relativity suddenly \"turns on\"; the acceptable threshold depends on required accuracy.</p><p>The low-speed expansion follows from the binomial series:</p><span class=\"fl-display\">\\gamma=(1-\\beta^2)^{-1/2}\\approx1+\\frac12\\beta^2+\\frac38\\beta^4+\\cdots,\\quad \\beta=\\frac vc</span><p>Therefore</p><span class=\"fl-display\">p=mv\\left(1+\\frac12\\frac{v^2}{c^2}+\\cdots\\right)</span><p>and</p><span class=\"fl-display\">K=(\\gamma-1)mc^2\\approx\\frac12mv^2+\\frac38\\frac{mv^4}{c^2}+\\cdots</span><p>The first terms recover Newtonian mechanics. This limiting agreement is essential: a new theory must reproduce the accurately tested older theory in the regime where the older approximation works.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-10T-33-18.webp\" alt=\"The red momentum curve follows the straight Newtonian line at first, then bends upward near the speed of light.\"></button><figcaption>Both curves start with slope <span class=\"fl-inline\">m</span>. As <span class=\"fl-inline\">v</span> approaches <span class=\"fl-inline\">c</span>, the graph clips the red curve at its top edge. The momentum <span class=\"fl-inline\">p=\\gamma mv</span> keeps increasing without bound.</figcaption></figure>",
    "heading": "A When does the Newtonian approximation become inaccurate?",
    "major": true
   },
   {
    "body": "<p>A proton moves at <i>v=0.80c</i>. Then</p><span class=\"fl-display\">\\gamma=\\frac1{\\sqrt{1-0.80^2}}=\\frac1{0.60}\\approx1.667</span><p>Its relativistic momentum is</p><span class=\"fl-display\">p=\\gamma mv\\approx1.667\\,m(0.80c)\\approx1.333\\,mc</span><p>The Newtonian estimate would be <i>0.80mc</i>, only <i>60%</i> of the relativistic value.</p><p><b>Reasonableness check:</b> <i>γ&gt;1</i>, so relativistic momentum must exceed <i>mv</i>, and it diverges as <i>v→ c</i>.</p>",
    "heading": "Worked example 13 - Relativistic momentum at 0.80c",
    "kind": "example"
   },
   {
    "body": "<p>For a particle of invariant mass <i>m</i>,</p><span class=\"fl-display\">E^2=(pc)^2+(mc^2)^2</span><p>For a massless photon, <i>m=0</i>, so</p><span class=\"fl-display\">E=pc,\\quad p=\\frac Ec</span><p>For a massive particle, the relation lets us find one of <i>E</i>, <i>p</i>, or <i>m</i> from the other two. Energy and momentum are conserved together as components of total four-momentum.</p>",
    "heading": "Energy and momentum form one relativistic object",
    "major": true
   },
   {
    "body": "<p>A particle has momentum <i>p=3.0 GeV/c</i> and invariant mass energy <i>mc<sup>2</sup>=4.0 GeV</i>. Then</p><span class=\"fl-display\">E=\\sqrt{(pc)^2+(mc^2)^2}=\\sqrt{(3.0\\ \\mathrm{GeV})^2+(4.0\\ \\mathrm{GeV})^2}=5.0\\ \\mathrm{GeV}</span><p>Its kinetic energy is</p><span class=\"fl-display\">K=E-mc^2=1.0\\ \\mathrm{GeV}</span><p><b>Reasonableness check:</b> Total energy exceeds rest energy, and the <i>3</i>-<i>4</i>-<i>5</i> relation makes the arithmetic transparent.</p>",
    "heading": "Worked example 14 - Energy from momentum",
    "kind": "example"
   },
   {
    "body": "<p>The frame in which total three-momentum is zero remains central, but \"center of mass\" language becomes subtler because energy, including internal energy, contributes to inertia. For an isolated system, the invariant mass <i>M<sub>sys</sub></i> is defined by</p><span class=\"fl-display\">M_{\\mathrm{sys}}^2c^4=E_{\\mathrm{tot}}^2-P_{\\mathrm{tot}}^2c^2</span><p>In the center-of-momentum frame, <i>P<sub>tot</sub>=0</i>, so</p><span class=\"fl-display\">E_{\\mathrm{CM}}=M_{\\mathrm{sys}}c^2</span><p>Two photons traveling in opposite directions can have zero total momentum but positive system invariant mass because their total energy is positive. System mass is not generally the sum of constituent rest masses; binding and internal kinetic energy matter.</p>",
    "heading": "Center-of-momentum frame in relativity",
    "major": true
   },
   {
    "body": "<p>Two photons each have energy <i>2.0 MeV</i>. First suppose they travel in exactly opposite directions. Their momenta have equal magnitudes <i>p=E/c</i> and cancel, so</p><span class=\"fl-display\">P_{\\mathrm{tot}}=0,\\quad E_{\\mathrm{tot}}=4.0\\ \\mathrm{MeV}</span><p>The system invariant mass energy is therefore</p><span class=\"fl-display\">M_{\\mathrm{sys}}c^2=\\sqrt{E_{\\mathrm{tot}}^2-P_{\\mathrm{tot}}^2c^2}=4.0\\ \\mathrm{MeV}</span><p>Thus <i>M<sub>sys</sub>=4.0 MeV/c<sup>2</sup></i>, even though each photon individually has zero invariant mass.</p><p>If instead the two photons travel in the same direction, their energies and momenta add with <span class=\"fl-inline\">P_{\\rm tot}c=E_{\\rm tot}</span>, giving</p><span class=\"fl-display\">M_{\\mathrm{sys}}^2c^4=E_{\\mathrm{tot}}^2-P_{\\mathrm{tot}}^2c^2=0</span><p><b>Interpretation:</b> System invariant mass depends on the geometry of constituent momenta as well as their energies. It is not obtained by adding individual invariant masses.</p><p><b>Reasonableness check:</b> The opposite-photon system has a center-of-momentum frame-the stated frame-where all its energy is center-of-momentum energy. The co-propagating pair moves together at <i>c</i> and has no rest frame, consistent with zero invariant mass.</p>",
    "heading": "Worked example 14A - Invariant mass of a two-photon system",
    "kind": "example"
   },
   {
    "body": "<p>Electromagnetic fields carry momentum. During delayed interactions between charges, particle momentum alone may not be conserved at each instant, while</p><span class=\"fl-display\">\\mathbf P_{\\mathrm{particles}}+\\mathbf P_{\\mathrm{field}}</span><p>is conserved for an isolated system. This resolves the failure of instantaneous pairwise third-law reasoning in electrodynamics.</p><p>Light carries momentum. A beam of power <i>P</i> incident normally on a perfectly absorbing surface transfers momentum per time</p><span class=\"fl-display\">F=\\frac{\\mathcal P}c</span><p>For perfect reflection back along the incident direction, momentum reversal doubles the force:</p><span class=\"fl-display\">F=\\frac{2\\mathcal P}c</span><p>Modern radiation-pressure power meters use this force, and solar sails use the same momentum transfer for propulsion.</p>",
    "heading": "Field momentum and radiation pressure",
    "major": true
   },
   {
    "body": "<p>A <i>2.0 kW</i> laser strikes a perfectly reflecting mirror normally. The ideal force is</p><span class=\"fl-display\">F=\\frac{2\\mathcal P}c=\\frac{2(2.0\\times10^3)}{2.998\\times10^8}\\approx1.33\\times10^{-5}\\ \\mathrm N</span><p>That is <i>13.3 μN</i>.</p><p><b>Interpretation:</b> The force is tiny but measurable with precision balances.</p><p><b>Reasonableness check:</b> Reflection gives twice the absorbing-surface value, and watts divided by meters per second reduce to newtons.</p>",
    "heading": "Worked example 15 - Laser radiation pressure",
    "kind": "example"
   },
   {
    "body": "<p>For a photon,</p><span class=\"fl-display\">p=\\frac h\\lambda=\\hbar k</span><p>Matter waves use the same de Broglie relation. In quantum mechanics, a state can have a momentum distribution rather than one definite momentum, but translational symmetry and the momentum operator preserve a rigorous conservation law for closed systems.</p><p>The source's claim that momentum survives beyond the failure of <i>F=ma</i> is one of the chapter's deepest lessons. A conservation law may be more durable than the classical derivation that first revealed it. Definitions and mathematical representations change; the conserved structure remains.</p>",
    "heading": "Quantum momentum",
    "major": true
   },
   {
    "body": "<p>A photon has wavelength <i>500 nm</i>. Its momentum is</p><span class=\"fl-display\">p=\\frac{6.626\\times10^{-34}\\ \\mathrm{J\\,s}}{500\\times10^{-9}\\ \\mathrm m}=1.3252\\times10^{-27}\\ \\mathrm{kg\\,m\\,s^{-1}}\\approx1.33\\times10^{-27}\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p>Its energy is</p><span class=\"fl-display\">E=pc=(1.3252\\times10^{-27})(2.998\\times10^8)\\ \\mathrm J\\approx3.97\\times10^{-19}\\ \\mathrm J</span><p>consistent with <i>E=hc/λ</i>.</p>",
    "heading": "Worked example 16 - Photon momentum",
    "kind": "example"
   },
   {
    "body": "<p>Does a photon's zero invariant mass imply zero momentum?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p>The energy–momentum relation includes a rest-energy term. Setting the invariant mass to zero leaves</p><span class=\"fl-display\">E^2=p^2c^2+m^2c^4\\quad\\Longrightarrow\\quad |\\mathbf p|=E/c.</span><p>A photon of positive energy therefore carries momentum. Absorption delivers this momentum to the surface. Normal reflection with unchanged energy reverses it and delivers twice as much normal impulse.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 37,
  "groups": [
   {
    "body": "<p><b>Misconception 1: Equal-and-opposite forces cancel, so nothing accelerates.</b> They act on different bodies. They cancel only when equations are summed for a system containing both bodies.</p><p><b>Misconception 2: Momentum is conserved in every collision no matter what system is chosen.</b> Total momentum changes by external impulse. Choose a system and interaction interval before declaring conservation.</p><p><b>Misconception 3: A stationary object has no forces on it.</b> Zero acceleration means net force is zero, not that every force vanishes.</p><p><b>Misconception 4: Momentum conservation implies kinetic-energy conservation.</b> Momentum is conserved for isolated systems across all collision types. Translational kinetic energy is conserved only in elastic interactions.</p><p><b>Misconception 5: Kinetic energy \"lost\" in an inelastic collision is destroyed.</b> It becomes internal energy, deformation, sound, heat, rotation, radiation, or other forms.</p><p><b>Misconception 6: A rocket needs atmosphere to push against.</b> The rocket accelerates exhaust backward and receives equal forward momentum. Rockets work in vacuum.</p><p><b>Misconception 7: The heavier object exerts the larger force in a collision.</b> The interaction forces have equal magnitude. The lighter object generally has the larger acceleration.</p><p><b>Misconception 8: Relativistic momentum means a particle's intrinsic mass grows.</b> Modern convention keeps invariant mass fixed and uses <b><i>p</i></b><i>=γ m</i><b><i>v</i></b>.</p><p><b>Misconception 9: Particle momentum must always be conserved by itself.</b> Fields and radiation can store and transport momentum. Conservation applies to the complete isolated system.</p><p><b>Misconception 10: Zero total momentum means zero total kinetic energy.</b> Opposite momenta can cancel as vectors while kinetic energies add as positive scalars.</p>",
    "heading": "Common misconceptions and repairs"
   },
   {
    "body": "<ul><li>Conservation laws reveal system-level constraints without requiring detailed force histories.</li><li>A third-law pair consists of forces from one interaction acting on two different bodies.</li><li>Internal force pairs cancel when all momentum equations for the chosen system are summed.</li><li>The general balance is <i>d</i><b><i>P</i></b><i>/dt=</i><b><i>F</i></b><i><sub>ext,net</sub></i>.</li><li>Total momentum changes by external impulse.</li><li>Momentum is conserved independently in each direction with negligible external impulse in that direction.</li><li>Total momentum equals <i>M</i><b><i>V</i></b><i><sub>cm</sub></i> for a fixed-mass Newtonian system.</li><li>Operational definitions of mass rely on empirical consistency laws, not logic alone.</li><li>Galilean transformations preserve Newtonian collision rules between inertial frames.</li><li>Objects that stick move with the mass-weighted average initial velocity.</li><li>In a perfectly inelastic collision, translational kinetic energy decreases by <span class=\"fl-inline\">\\tfrac12\\mu(v_1-v_2)^2</span>.</li><li>Elastic collisions conserve both momentum and kinetic energy.</li><li>Equal masses exchange velocities in a one-dimensional elastic collision.</li><li>Recoil and rocket motion follow from momentum transferred to expelled matter.</li><li>Continuous mass loss leads to <span class=\"fl-inline\">\\Delta v=v_e\\ln(M_i/M_f)</span>.</li><li>Modern relativistic momentum is <b><i>p</i></b><i>=γ m</i><b><i>v</i></b> with invariant mass <i>m</i>.</li><li>Relativistic energy and momentum satisfy <i>E<sup>2</sup>=(pc)<sup>2</sup>+(mc<sup>2</sup>)<sup>2</sup></i>.</li><li>Electromagnetic fields and light carry momentum.</li><li>Photon momentum is <i>p=h/λ=E/c</i>.</li><li>Momentum conservation remains valid in relativity and quantum mechanics when the complete system is described.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf p=m\\mathbf v,\\quad \\mathbf P=\\sum_i\\mathbf p_i</span><span class=\"fl-display\">\\frac{d\\mathbf P}{dt}=\\mathbf F_{\\mathrm{ext,net}}</span><span class=\"fl-display\">\\Delta \\mathbf P=\\mathbf J_{\\mathrm{ext}}=\\int\\mathbf F_{\\mathrm{ext,net}}\\,dt</span>",
    "heading": "Newtonian momentum and impulse",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf R_{\\mathrm{cm}}=\\frac{\\sum_i m_i\\mathbf r_i}M</span><span class=\"fl-display\">\\mathbf V_{\\mathrm{cm}}=\\frac{\\mathbf P}M</span>",
    "heading": "Center of mass",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf v_f=\\frac{m_1\\mathbf v_{1i}+m_2\\mathbf v_{2i}}{m_1+m_2}</span><span class=\"fl-display\">K_f-K_i=-\\frac12\\frac{m_1m_2}{m_1+m_2}(v_{1i}-v_{2i})^2</span>",
    "heading": "Perfectly inelastic collision",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">v_{1f}=\\frac{m_1-m_2}{m_1+m_2}v_{1i}+\\frac{2m_2}{m_1+m_2}v_{2i}</span><span class=\"fl-display\">v_{2f}=\\frac{2m_1}{m_1+m_2}v_{1i}+\\frac{m_2-m_1}{m_1+m_2}v_{2i}</span>",
    "heading": "One-dimensional elastic collision",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">e=\\frac{v_{2f}-v_{1f}}{v_{1i}-v_{2i}}</span>",
    "heading": "Restitution",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\Delta v=v_e\\ln\\left(\\frac{M_i}{M_f}\\right)</span>",
    "heading": "Rocket equation",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\gamma=\\frac1{\\sqrt{1-v^2/c^2}}</span><span class=\"fl-display\">\\mathbf p=\\gamma m\\mathbf v,\\quad E=\\gamma mc^2,\\quad K=(\\gamma-1)mc^2</span><span class=\"fl-display\">E^2=(pc)^2+(mc^2)^2</span>",
    "heading": "Relativity",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">p=\\frac Ec=\\frac h\\lambda</span><span class=\"fl-display\">F_{\\mathrm{absorb}}=\\frac{\\mathcal P}c,\\quad F_{\\mathrm{reflect}}=\\frac{2\\mathcal P}c</span>",
    "heading": "Light",
    "major": true
   },
   {
    "body": "<p><b>Center of mass:</b> Mass-weighted average position of a Newtonian system.</p><p><b>Center-of-momentum frame:</b> Inertial frame in which total three-momentum is zero.</p><p><b>Coefficient of restitution:</b> Ratio of relative separation speed to relative approach speed in a one-dimensional impact model.</p><p><b>Elastic collision:</b> Collision conserving total kinetic energy as well as momentum.</p><p><b>External force:</b> Force exerted on a system constituent by something outside the declared boundary.</p><p><b>External impulse:</b> Time integral of net external force; equals total system momentum change.</p><p><b>Field momentum:</b> Momentum stored and transported by a physical field, such as the electromagnetic field.</p><p><b>Four-momentum:</b> Relativistic object combining energy and three-momentum.</p><p><b>Galilean relativity:</b> Principle that Newtonian mechanical laws have the same form in inertial frames related by constant-velocity motion.</p><p><b>Impulse:</b> Vector change in momentum produced by force acting over time.</p><p><b>Inelastic collision:</b> Collision in which final translational kinetic energy is less than initial translational kinetic energy.</p><p><b>Internal force:</b> Interaction force between constituents inside the chosen system.</p><p><b>Invariant mass:</b> Frame-independent mass appearing in the relativistic energy-momentum relation.</p><p><b>Isolated system:</b> Model system receiving negligible net external impulse over the interval of interest.</p><p><b>Momentum:</b> Vector measure of motion; <i>m</i><b><i>v</i></b> Newtonianly and <i>γ m</i><b><i>v</i></b> relativistically.</p><p><b>Perfectly inelastic collision:</b> Collision in which objects stick and share one final velocity.</p><p><b>Radiation pressure:</b> Force per area produced by electromagnetic momentum transfer.</p><p><b>Recoil:</b> Motion of one part of a system opposite expelled or launched momentum.</p><p><b>Reduced mass:</b> <span class=\"fl-inline\">\\mu=m_1m_2/(m_1+m_2)</span>, the effective mass for relative two-body motion.</p><p><b>Superelastic collision:</b> Interaction in which internal energy increases translational kinetic energy.</p><p><b>System boundary:</b> Conceptual division determining which forces and momentum transfers count as internal or external.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
