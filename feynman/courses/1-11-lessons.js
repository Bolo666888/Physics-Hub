Feynman.add('1-11', 'lessons', [
 {
  "id": "1",
  "title": "Symmetry in physics",
  "page": 6,
  "groups": [
   {
    "body": "<p>The useful definition is operational: an object, arrangement, or law has a symmetry if a specified transformation can be performed and the relevant result remains unchanged. The operation must be named. A square is unchanged by a <i>90°</i> rotation about its center, but not by an arbitrary translation on the page. A uniform law of mechanics may be invariant under translating an entire suitable experiment even though a single experimental photograph is not.</p><p>This definition contains three questions:</p><ul><li>What is transformed?</li><li>What is held fixed?</li><li>Which observable result counts as \"the same\"?</li></ul><p>Without those questions, \"symmetrical\" becomes a visual impression rather than a testable claim.</p><p>The source imagines an intricate machine copied at another location. If both copies begin in corresponding states, will their motions match? The immediate answer may be no: one copy could collide with a wall, experience a different gravitational field, or receive a signal that the other does not. Such a failure does not instantly disprove translational symmetry. It first tells us that a relevant influence was excluded from the proposed system.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-11T-06-15.webp\" alt=\"original translated rotated · A symmetry leaves the tested physical relation unchanged\"></button><figcaption>A lab before and after translation, rotation, and reflection; transformed apparatus and external conditions are labeled.</figcaption></figure>",
    "heading": "Symmetry requires an operation",
    "major": true
   },
   {
    "body": "<p>A meaningful symmetry experiment moves or reproduces everything that causally matters to the phenomenon under study. For a spring-and-cart device in an otherwise uniform room, that may mean the cart, track, spring, timing equipment, and initial conditions. If the device depends on a fixed magnet under the table, moving only the visible apparatus changes the physical system. The mismatch reveals the omitted magnet rather than a new law at the second location.</p><p>At the opposite extreme, moving literally the entire universe would be trivial: every relation would be unchanged because nothing relative to anything else had changed. The scientific test lies between these extremes. We isolate a system well enough that remaining environmental influences can be named, reproduced, or shown negligible.</p>",
    "heading": "Move the relevant physical conditions",
    "major": true
   },
   {
    "body": "<p>Two nominally identical charged-particle tubes use the same internal voltages. With tube A at <span class=\"fl-inline\">x=0</span> and tube B <span class=\"fl-inline\">3.0\\,\\mathrm m</span> east, their beams bend by different amounts. Does this violate translation symmetry?</p><p><b>Solution.</b> Translation symmetry predicts the same result when the entire experiment and all relevant conditions are translated. A nearby cable, steel cabinet or magnet can create a different external field at the two sites.</p><p>Exchange the tubes without changing their orientations. Suppose the deflection has an additive tube offset and a site effect. Let <span class=\"fl-inline\">D_1</span> be the east-minus-west reading before the swap and <span class=\"fl-inline\">D_2</span> the same difference afterward. Then</p><span class=\"fl-display\">D_1=S+(b_B-b_A),\\qquad D_2=S-(b_B-b_A),</span><p>where <span class=\"fl-inline\">S</span> is the site difference. If the two readings are <span class=\"fl-inline\">5</span> and <span class=\"fl-inline\">3\\,\\mathrm{mm}</span>, then</p><span class=\"fl-display\">S=\\frac{5+3}{2}=4\\,\\mathrm{mm},\\qquad b_B-b_A=\\frac{5-3}{2}=1\\,\\mathrm{mm}.</span><p>The difference contains both effects. Map the ambient field and repeat with shielding or with the suspected source moved. A changing field or a tube whose sensitivity depends on the site would require a more detailed model.</p>",
    "heading": "Worked example 1: diagnose an apparent failure of translation symmetry",
    "kind": "example"
   },
   {
    "body": "<p>A law can possess a symmetry even when a particular solution does not. Newtonian gravitation is rotationally symmetric: its force depends on separation and points along the line joining two masses. Yet the current arrangement of planets is not a perfectly spherical state. Rotating the entire planetary configuration produces another allowed solution, not necessarily the same photograph.</p><p>This distinction is central:</p><ul><li><b>Symmetry of the law:</b> transformed inputs satisfy equations of the same form.</li><li><b>Symmetry of a state:</b> the particular physical configuration maps onto itself.</li><li><b>Symmetry-related solution:</b> the transformed configuration differs but is governed by the same law.</li></ul><p>The chapter focuses mainly on the first category.</p>",
    "heading": "Laws, states, and solutions",
    "major": true
   },
   {
    "body": "<p>Two descriptions are often mixed:</p><ul><li>In an <b>active transformation</b>, the physical apparatus or vectors are moved while the reference axes remain fixed.</li><li>In a <b>passive transformation</b>, the same physical event is described with a shifted or rotated coordinate system.</li></ul><p>These viewpoints use closely related mathematics but opposite-looking signs can occur. If the axes rotate counterclockwise by <i>θ</i>, the components of a fixed vector transform as though the vector rotated clockwise by <i>θ</i> relative to the new axes. Always draw the axes and state which object changes.</p>",
    "heading": "Active and passive language",
    "major": true
   },
   {
    "body": "<p>Let a vector of magnitude <i>5.00</i> initially point along the positive <i>x</i>-axis.</p><p><b>Active rotation:</b> Rotate the arrow counterclockwise by <i>30.0°</i> while keeping the axes fixed:</p><span class=\"fl-display\">\\mathbf A_{\\mathrm{active}}=5.00\\cos30^\\circ\\hat{\\mathbf i}+5.00\\sin30^\\circ\\hat{\\mathbf j}\\approx4.33\\hat{\\mathbf i}+2.50\\hat{\\mathbf j}</span><p><b>Passive rotation:</b> Keep the arrow fixed but rotate the axes counterclockwise by <i>30.0°</i>. Its new components are</p><span class=\"fl-display\">A_{x'}=5.00\\cos30^\\circ\\approx4.33,\\quad A_{y'}=-5.00\\sin30^\\circ=-2.50</span><p>The different sign is not a contradiction. In the active story the arrow lies above the old <i>x</i>-axis; in the passive story the unchanged arrow lies below the new <i>x'</i>-axis. Both preserve magnitude:</p><span class=\"fl-display\">\\sqrt{4.33^2+2.50^2}\\approx5.00</span>",
    "heading": "Worked example 2: one arrow, two transformation stories",
    "kind": "example"
   },
   {
    "body": "<p>A pendulum clock is tilted while Earth is left unchanged, and it stops. Does this disprove rotational symmetry of mechanical law?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. The clock's orientation relative to the external gravitational field changed. A valid comparison must rotate the full relevant arrangement or transform the gravitational field with the apparatus.</p>"
   },
   {
    "heading": "Self-check · Separate a site effect from an instrument offset",
    "kind": "check",
    "body": "<p>Before swapping the tubes, A at the west site shows <span class=\"fl-inline\">5.0\\,\\mathrm{mm}</span> deflection and B at the east site shows <span class=\"fl-inline\">8.0\\,\\mathrm{mm}</span>. After swapping, A at the east site shows <span class=\"fl-inline\">7.0\\,\\mathrm{mm}</span> and B at the west site shows <span class=\"fl-inline\">6.0\\,\\mathrm{mm}</span>. Assume the site and tube offsets add and remain stable. How much of the original difference follows each?</p>",
    "answer": "<p>Compare one tube at both sites to cancel its calibration offset. Then compare the two tubes at one site to cancel the local field contribution.</p><span class=\"fl-display\">\\Delta_{\\rm site}=7.0-5.0=8.0-6.0=2.0\\,\\mathrm{mm}</span><span class=\"fl-display\">\\Delta_{\\rm tube}=6.0-5.0=8.0-7.0=1.0\\,\\mathrm{mm}</span><p>The east site adds two millimeters and B reads one millimeter higher. Together these account for the original three-millimeter difference. Neither comparison requires knowing the absolute deflection of an ideal tube.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Translations",
  "page": 8,
  "groups": [
   {
    "body": "<p>Let observer J use coordinates <i>(x,y,z)</i>. Observer M uses parallel axes whose origin is displaced by a constant amount <i>a</i> along J's positive <i>x</i>-direction. The same point then has coordinates</p><span class=\"fl-display\">x'=x-a,\\quad y'=y,\\quad z'=z</span><p>In vector form, for a general fixed displacement <b><i>d</i></b> of the new origin,</p><span class=\"fl-display\">\\mathbf r'=\\mathbf r-\\mathbf d</span><p>The minus sign follows from a simple check: the point at M's origin has J-coordinate <b><i>d</i></b> but M-coordinate zero, so <b><i>r</i></b><i>'=</i><b><i>d</i></b><i>-</i><b><i>d</i></b><i>=</i><b><i>0</i></b>.</p><p>For parallel axes, the components of a free physical vector such as force do not change under a shift of origin:</p><span class=\"fl-display\">F_{x'}=F_x,\\quad F_{y'}=F_y,\\quad F_{z'}=F_z</span><p>Position is special because it refers to an origin. A displacement between two events is origin-independent:</p><span class=\"fl-display\">\\Delta \\mathbf r'=(\\mathbf r_2-\\mathbf d)-(\\mathbf r_1-\\mathbf d)=\\mathbf r_2-\\mathbf r_1=\\Delta \\mathbf r</span>",
    "heading": "Parallel axes with shifted origins",
    "major": true
   },
   {
    "body": "<p>If <b><i>d</i></b> is constant in time,</p><span class=\"fl-display\">\\mathbf v'=\\frac{d\\mathbf r'}{dt}=\\frac d{dt}(\\mathbf r-\\mathbf d)=\\mathbf v</span><span class=\"fl-display\">\\mathbf a'=\\frac{d\\mathbf v'}{dt}=\\mathbf a</span><p>Mass and the components of force are also unchanged for these parallel, stationary axes. Therefore</p><span class=\"fl-display\">m\\mathbf a=\\mathbf F</span><p>implies</p><span class=\"fl-display\">m\\mathbf a'=\\mathbf F'</span><p>Newton's law has the same form for either origin. No experiment governed only by these relations can locate an absolute spatial center.</p>",
    "heading": "Why acceleration survives a fixed translation",
    "major": true
   },
   {
    "body": "<p>In laboratory coordinates a particle moves as</p><span class=\"fl-display\">x(t)=(2.0+3.0t-0.50t^2)\\ \\mathrm m</span><p>A second origin is fixed at <i>a=10.0 m</i>, with axes parallel. Then</p><span class=\"fl-display\">x'(t)=x(t)-10.0\\ \\mathrm m=(-8.0+3.0t-0.50t^2)\\ \\mathrm m</span><p>Differentiate:</p><span class=\"fl-display\">v_x=(3.0-1.0t)\\ \\mathrm{m\\,s^{-1}},\\quad v_{x'}=(3.0-1.0t)\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">a_x=a_{x'}=-1.0\\ \\mathrm{m\\,s^{-2}}</span><p>At <i>t=2.0 s</i>, the two observers report positions <i>6.0 m</i> and <i>-4.0 m</i>, but both report velocity <i>1.0 m s<sup>−1</sup></i> and acceleration <i>-1.0 m s<sup>−2</sup></i>. The position difference is exactly the <i>10.0 m</i> origin shift, a useful check.</p>",
    "heading": "Worked example 3: shift the origin of a trajectory",
    "kind": "example"
   },
   {
    "body": "<p>Translational invariance expresses the homogeneity of empty space: the fundamental form of a local law does not single out one absolute place. It does not say measured conditions are identical everywhere. Temperature, gravitational field, density, or wall locations can vary with position because the physical state and sources vary.</p><p>For example, writing <b><i>F</i></b><i>(</i><b><i>r</i></b><i>)</i> does not automatically violate translational symmetry. A force due to a source at <b><i>R</i></b> may depend on the relative vector <b><i>r</i></b><i>-</i><b><i>R</i></b>. If the particle and source are translated together,</p><span class=\"fl-display\">(\\mathbf r+\\mathbf d)-(\\mathbf R+\\mathbf d)=\\mathbf r-\\mathbf R</span><p>so the relation is unchanged. A coordinate formula appears location-dependent because a source has a location, not because the law recognizes an absolute origin.</p>",
    "heading": "Homogeneity of space",
    "major": true
   },
   {
    "body": "<p>Suppose particle 2 exerts the following force on particle 1 with <span class=\"fl-inline\">k&gt;0</span>.</p><span class=\"fl-display\">\\mathbf F_{12}=-k(\\mathbf r_1-\\mathbf r_2)</span><p>Does it matter which point we use as the origin?</p><p><b>Solution.</b> Move the coordinate origin by <span class=\"fl-inline\">+\\mathbf d</span> while leaving the particles in place and the axes parallel. Subtract the position of the new origin from each old position vector.</p><span class=\"fl-display\">\\mathbf r'_1=\\mathbf r_1-\\mathbf d,\\quad \\mathbf r'_2=\\mathbf r_2-\\mathbf d</span><p>The two copies of the translation cancel in the relative position.</p><span class=\"fl-display\">\\mathbf r'_1-\\mathbf r'_2=(\\mathbf r_1-\\mathbf d)-(\\mathbf r_2-\\mathbf d)=\\mathbf r_1-\\mathbf r_2</span><p>Substituting in the force law gives</p><span class=\"fl-display\">\\mathbf F'_{12}=-k(\\mathbf r'_1-\\mathbf r'_2)=\\mathbf F_{12}</span><p>A physical displacement of both particles by <span class=\"fl-inline\">+\\mathbf d</span> at fixed origin would instead <b>add</b> <span class=\"fl-inline\">\\mathbf d</span> to each position. The same cancellation occurs in their difference. In either description <span class=\"fl-inline\">k</span> has units <span class=\"fl-inline\">\\mathrm{N/m}</span>, so multiplying by separation gives a force.</p>",
    "heading": "Worked example 4: translate a two-particle force law",
    "kind": "example"
   },
   {
    "body": "<p>The source's translation proof assumes a fixed offset. A useful modern extension is a time-dependent origin <b><i>d</i></b><i>(t)</i>:</p><span class=\"fl-display\">\\mathbf r'=\\mathbf r-\\mathbf d(t)</span><span class=\"fl-display\">\\mathbf v'=\\mathbf v-\\dot{\\mathbf d},\\quad \\mathbf a'=\\mathbf a-\\ddot{\\mathbf d}</span><p>If <b><i>d</i></b><i>̈=0</i>, the new frame moves at constant velocity and classical acceleration remains unchanged. If <b><i>d</i></b><i>̈≠0</i>, writing <i>m</i><b><i>a</i></b><i>'=</i><b><i>F</i></b> without an additional inertial term fails. This is not a failure of translation symmetry; it is the distinction between inertial and accelerating frames.</p>",
    "heading": "A moving origin is a different question",
    "major": true
   },
   {
    "body": "<p>Two observers use parallel axes separated by a fixed vector. Must they agree on the position vector of a particle?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p>On its displacement between two events?</p><p><b>Answer:</b> They generally disagree on position because each position is measured from a different origin. They agree on displacement because the constant origin offset cancels.</p>"
   },
   {
    "heading": "Self-check · Translate only one end of a spring",
    "kind": "check",
    "body": "<p>For <span class=\"fl-inline\">F_1=-k(x_1-x_2)</span> take <span class=\"fl-inline\">k=3\\,\\mathrm{N/m}</span>, <span class=\"fl-inline\">x_1=5\\,\\mathrm m</span> and <span class=\"fl-inline\">x_2=2\\,\\mathrm m</span>. Compare moving the origin <span class=\"fl-inline\">1\\,\\mathrm m</span> to the right with moving only particle 1 that far to the right.</p>",
    "answer": "<p>Initially <span class=\"fl-inline\">F_1=-3(5-2)=-9\\,\\mathrm N</span>. Moving the origin right subtracts one metre from both coordinates. Moving only the first particle right adds one metre to its coordinate and leaves the second fixed. The two new forces are</p><span class=\"fl-display\">F_{\\rm origin}=-3(4-1)\\,\\mathrm N=-9\\,\\mathrm N,</span><span class=\"fl-display\">F_{\\rm particle}=-3(6-2)\\,\\mathrm N=-12\\,\\mathrm N.</span><p>Only the second operation changes the separation. The force change is <span class=\"fl-inline\">-3\\,\\mathrm N</span>, as expected from extending the spring by <span class=\"fl-inline\">1\\,\\mathrm m</span>.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Rotations",
  "page": 12,
  "groups": [
   {
    "body": "<p>Keep the point and the origin fixed. Turn the axes counterclockwise through a fixed angle <span class=\"fl-inline\">\\theta</span> in the <span class=\"fl-inline\">xy</span> plane. To read the new coordinates, project the same vector onto each new unit axis. In the original basis these axes are</p><span class=\"fl-display\">\\hat{\\mathbf x}'=\\cos\\theta\\,\\hat{\\mathbf x}+\\sin\\theta\\,\\hat{\\mathbf y},</span><span class=\"fl-display\">\\hat{\\mathbf y}'=-\\sin\\theta\\,\\hat{\\mathbf x}+\\cos\\theta\\,\\hat{\\mathbf y}.</span><p>The second axis is a quarter turn ahead of the first. Its negative <span class=\"fl-inline\">x</span> component determines the sign in <span class=\"fl-inline\">y'</span>. Taking the dot products gives</p><span class=\"fl-display\">x'=x\\cos\\theta+y\\sin\\theta</span><span class=\"fl-display\">y'=y\\cos\\theta-x\\sin\\theta</span><span class=\"fl-display\">z'=z</span><p>Collect the two in-plane projections into a matrix <span class=\"fl-inline\">Q</span> acting on the column <span class=\"fl-inline\">(x,y)^{\\mathrm T}</span>. The coefficients in each row are the components of the corresponding new axis.</p><span class=\"fl-display\">\\operatorname{row}_1(Q)=(\\cos\\theta,\\sin\\theta),\\quad \\operatorname{row}_2(Q)=(-\\sin\\theta,\\cos\\theta)</span><p>Follow the same vector in the diagram as the axes turn. Its angle measured from the first axis decreases by <span class=\"fl-inline\">\\theta</span>. Physically rotating the vector counterclockwise with axes held still increases that angle and uses <span class=\"fl-inline\">Q(-\\theta)</span> instead.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-11T-13-16.webp\" alt=\"x · y · Components change under rotation; the geometric vector does not\"></button><figcaption>A fixed vector on original and counterclockwise-rotated axes, with projections and the passive sign convention.</figcaption></figure>",
    "heading": "Reorienting fixed coordinate axes",
    "major": true
   },
   {
    "body": "<p>A point has coordinates <span class=\"fl-inline\">(4.00,3.00)\\,\\mathrm m</span>. What coordinates will an observer read on axes turned counterclockwise by <span class=\"fl-inline\">30.0^\\circ</span>?</p><p><b>Solution.</b> The point was about <span class=\"fl-inline\">36.9^\\circ</span> above the old <span class=\"fl-inline\">x</span> axis. We expect a small positive <span class=\"fl-inline\">y'</span> because the new <span class=\"fl-inline\">x'</span> axis points only <span class=\"fl-inline\">6.9^\\circ</span> below the point. The two projections give</p><span class=\"fl-display\">x'=4.00\\cos30^\\circ+3.00\\sin30^\\circ\\approx4.96\\ \\mathrm m</span><span class=\"fl-display\">y'=3.00\\cos30^\\circ-4.00\\sin30^\\circ\\approx0.598\\ \\mathrm m</span><p>A second check uses the squared distance from the common origin.</p><span class=\"fl-display\">x^2+y^2=4^2+3^2=25.0\\ \\mathrm m^2</span><span class=\"fl-display\">x'^2+y'^2\\approx4.96^2+0.598^2\\approx25.0\\ \\mathrm m^2</span><p>Keep the projections unrounded and the two squared distances agree exactly. Length alone cannot catch a reversal of the rotation angle, so the angular estimate is useful too.</p>",
    "heading": "Worked example 5: rotate the description of a point",
    "kind": "example"
   },
   {
    "body": "<p>Substitute the rotation formulas:</p><span class=\"fl-display\">x'^2+y'^2=(x\\cos \\theta +y\\sin \\theta )^2+(y\\cos \\theta -x\\sin \\theta )^2</span><p>The cross terms cancel, and <i>sin<sup>2</sup>θ+cos<sup>2</sup>θ=1</i>, so</p><span class=\"fl-display\">x'^2+y'^2=x^2+y^2</span><p>In modern notation the rotation matrix <i>Q</i> satisfies</p><span class=\"fl-display\">Q^{\\mathrm T}Q=I</span><p>Such a matrix is orthogonal. Its inverse is its transpose, which is why a rotation can be undone without stretching. This matrix language is a modern compression of the chapter's component calculation, not a new physical assumption.</p>",
    "heading": "Orthogonal rotations preserve length",
    "major": true
   },
   {
    "body": "<p>Force components transform by the same formulas:</p><span class=\"fl-display\">F_{x'}=F_x\\cos \\theta +F_y\\sin \\theta</span><span class=\"fl-display\">F_{y'}=F_y\\cos \\theta -F_x\\sin \\theta</span><p>Because <i>θ</i> is constant, differentiating the position formulas twice gives</p><span class=\"fl-display\">a_{x'}=a_x\\cos \\theta +a_y\\sin \\theta</span><span class=\"fl-display\">a_{y'}=a_y\\cos \\theta -a_x\\sin \\theta</span><p>If <i>ma<sub>x</sub>=F<sub>x</sub></i> and <i>ma<sub>y</sub>=F<sub>y</sub></i>, then</p><span class=\"fl-display\">ma_{x'}=ma_x\\cos \\theta +ma_y\\sin \\theta =F_x\\cos \\theta +F_y\\sin \\theta =F_{x'}</span><p>with the same result for <i>y'</i> and <i>z'</i>. Newton's equation retains its form.</p>",
    "heading": "Force and acceleration transform alike",
    "major": true
   },
   {
    "body": "<p>A <i>2.00 kg</i> particle has acceleration</p><span class=\"fl-display\">\\mathbf a=(3.00\\hat{\\mathbf i}+4.00\\hat{\\mathbf j})\\ \\mathrm{m\\,s^{-2}}</span><p>Multiplying each component by the mass gives the applied net force.</p><span class=\"fl-display\">\\mathbf F=(6.00\\hat{\\mathbf i}+8.00\\hat{\\mathbf j})\\ \\mathrm N</span><p><b>Solution.</b> To check Newton's law after a <span class=\"fl-inline\">30.0^\\circ</span> counterclockwise turn of the axes, first project the acceleration.</p><span class=\"fl-display\">a_{x'}=3\\cos30^\\circ+4\\sin30^\\circ\\approx4.60\\ \\mathrm{m\\,s^{-2}}</span><span class=\"fl-display\">a_{y'}=4\\cos30^\\circ-3\\sin30^\\circ\\approx1.96\\ \\mathrm{m\\,s^{-2}}</span><p>Now project the force directly, without using the rounded acceleration components.</p><span class=\"fl-display\">F_{x'}=6\\cos30^\\circ+8\\sin30^\\circ\\approx9.20\\ \\mathrm N</span><span class=\"fl-display\">F_{y'}=8\\cos30^\\circ-6\\sin30^\\circ\\approx3.93\\ \\mathrm N</span><p>Using full precision, each ratio <span class=\"fl-inline\">F_{i'}/a_{i'}</span> equals <span class=\"fl-inline\">2.00\\,\\mathrm{kg}</span> for <span class=\"fl-inline\">i'=x',y'</span>. For instance <span class=\"fl-inline\">2(1.96410\\ldots)=3.92820\\ldots</span>, which rounds to <span class=\"fl-inline\">3.93</span>. Doubling the rounded value <span class=\"fl-inline\">1.96</span> would lose the last digit. The original magnitudes <span class=\"fl-inline\">5.00\\,\\mathrm{m\\,s^{-2}}</span> and <span class=\"fl-inline\">10.0\\,\\mathrm N</span> also survive the rotation.</p>",
    "heading": "Worked example 6: check Newton's law on rotated axes",
    "kind": "example"
   },
   {
    "body": "<p>The source uses a pendulum clock to expose an important caveat. Tilt the clock case while leaving Earth's gravitational field fixed, and the pendulum may strike the case or oscillate differently. The internal device was rotated, but a relevant external vector was not. When the complete configuration-including the relation between clock and gravitational field-is rotated, the same law predicts corresponding behavior.</p><p>This is another law-versus-state distinction. Rotationally invariant laws permit a gravitational field pointing in any direction. A particular nearby Earth selects a local downward direction in the state.</p>",
    "heading": "A tilted apparatus and an external field",
    "major": true
   },
   {
    "body": "<p>A set of axes held at a new constant orientation is covered by the preceding proof. Axes whose angle changes with time are different. If <i>θ=θ(t)</i>, differentiating a component transformation also differentiates <i>sinθ</i> and <i>cosθ</i>. Extra terms appear. In a rotating frame they are associated with centrifugal, Coriolis, and Euler effects.</p><p>The source's conceptual distinction is sharp: an isolated experiment cannot identify an absolute angular orientation, but sufficiently sensitive experiments can detect ongoing rotation relative to inertial motion.</p>",
    "heading": "Having rotated is not the same as rotating",
    "major": true
   },
   {
    "body": "<p>A point is fixed at <span class=\"fl-inline\">(R,0)</span> in an inertial frame. A second observer turns the axes at constant angular velocity <span class=\"fl-inline\">\\omega</span>. What motion does this observer assign to the point?</p><p><b>Solution.</b> Set <span class=\"fl-inline\">\\theta=\\omega t</span> in the projection formulas.</p><span class=\"fl-display\">x'=R\\cos\\omega t,\\quad y'=-R\\sin\\omega t</span><p>Differentiate both projections. The changing basis contributes even though <span class=\"fl-inline\">R</span> is constant.</p><span class=\"fl-display\">v_{x'}=-R\\omega\\sin\\omega t,\\quad v_{y'}=-R\\omega\\cos\\omega t</span><p>At <span class=\"fl-inline\">t=0</span> the point moves along <span class=\"fl-inline\">-y'</span> for <span class=\"fl-inline\">\\omega&gt;0</span>. A second differentiation gives</p><span class=\"fl-display\">a_{x'}=-R\\omega^2\\cos\\omega t,\\quad a_{y'}=R\\omega^2\\sin\\omega t</span><p>Hence <span class=\"fl-inline\">\\mathbf a'=-\\omega^2\\mathbf r'</span>. Its magnitude <span class=\"fl-inline\">R\\omega^2</span> is just the centripetal acceleration for an apparent circle traversed backward at speed <span class=\"fl-inline\">R|\\omega|</span>. The constant-angle proof would have dropped both derivatives of the basis.</p>",
    "heading": "Worked example 7: why a time-dependent rotation adds terms",
    "kind": "example"
   },
   {
    "body": "<p>If a vector has components <i>(5,0)</i> on one pair of axes, must it have components <i>(5,0)</i> after the axes rotate?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Its geometric magnitude remains 5, but its components generally mix. It has components <i>(5,0)</i> only when the new first axis remains aligned with the vector.</p>"
   },
   {
    "heading": "Self-check · Which way did the axes turn?",
    "kind": "check",
    "body": "<p>A vector has components <span class=\"fl-inline\">(3,4)</span>. A student finds <span class=\"fl-inline\">(-4,3)</span> after turning the axes a quarter turn counterclockwise. Does checking the length settle whether that is correct? Explain what the student actually rotated.</p>",
    "answer": "<p>Both pairs have length <span class=\"fl-inline\">5</span>. For this turn the new first axis points along the old <span class=\"fl-inline\">+y</span> axis and the new second axis along the old <span class=\"fl-inline\">-x</span> axis. The projections should be</p><span class=\"fl-display\">(x',y')=(y,-x)=(4,-3).</span><p>The student's answer describes an active quarter turn of the vector with axes fixed. Equivalently, it describes the original vector on axes turned clockwise. Inverting the passive transformation recovers <span class=\"fl-inline\">(3,4)</span>.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Vectors",
  "page": 16,
  "groups": [
   {
    "body": "<p>The source begins with scalars and directed quantities. A scalar is represented by one number that is unchanged under a rotation of axes. Temperature, mass, and the number of objects are examples. A vector is represented by components that transform exactly as the components of a spatial displacement transform.</p><p>It is tempting to define a vector as \"anything with magnitude and direction.\" That phrase is useful intuition but not a complete test. A list of three numbers is not automatically a vector. The numbers must be linked to axes and must mix under rotations according to the vector transformation law.</p><p>Examples include displacement, velocity, acceleration, momentum, and force. Speed and kinetic energy are scalars. The distinction is not typographical: it predicts which equations remain valid after coordinates change.</p>",
    "heading": "A vector is defined by transformation behavior",
    "major": true
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">\\mathbf A=A_x\\hat{\\mathbf i}+A_y\\hat{\\mathbf j}+A_z\\hat{\\mathbf k}</span><p>After rotating axes, the same vector is written</p><span class=\"fl-display\">\\mathbf A=A_{x'}\\hat{\\mathbf i}'+A_{y'}\\hat{\\mathbf j}'+A_{z'}\\hat{\\mathbf k}'</span><p>Both the components and basis vectors change, while the geometric vector does not. The primes label descriptions, not a second physical arrow.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-11T-17-19.webp\" alt=\"x · y · Three perpendicular components reconstruct a spatial vector\"></button><figcaption>One 3D vector on two orthonormal bases; components change while the vector and magnitude remain fixed.</figcaption></figure><p><b>z</b></p>",
    "heading": "One object, different component triples",
    "major": true
   },
   {
    "body": "<p>Suppose</p><span class=\"fl-display\">\\mathbf A=2.00\\hat{\\mathbf i}-3.00\\hat{\\mathbf j}+6.00\\hat{\\mathbf k}</span><p>Its magnitude is</p><span class=\"fl-display\">|\\mathbf A|=\\sqrt{2.00^2+(-3.00)^2+6.00^2}=\\sqrt{49.0}=7.00</span><p>The unit vector in its direction is</p><span class=\"fl-display\">\\hat{\\mathbf A}=\\frac{\\mathbf A}{|\\mathbf A|}=\\frac27\\hat{\\mathbf i}-\\frac37\\hat{\\mathbf j}+\\frac67\\hat{\\mathbf k}</span><p>Check:</p><span class=\"fl-display\">|\\hat{\\mathbf A}|^2=\\frac{4+9+36}{49}=1</span><p>If <b><i>A</i></b> represents force, its components carry newtons; the unit vector is dimensionless.</p>",
    "heading": "Worked example 8: reconstruct a three-dimensional vector",
    "kind": "example"
   },
   {
    "body": "<p>An arrow represents direction by its orientation and magnitude by a chosen scale. Translating a free arrow parallel to itself does not change the represented vector. This freedom lets us place vectors head-to-tail for addition or give two velocity vectors a common tail for subtraction.</p><p>Not every geometric arrow is a position vector. A position arrow is anchored conceptually at an origin. Moving the origin changes the position vector. A displacement arrow between two points is independent of a common origin shift. Modern geometry distinguishes points in an affine space from free vectors; introductory mechanics usually handles the distinction through careful language.</p>",
    "heading": "Arrows are models of vectors",
    "major": true
   },
   {
    "body": "<p>The equation</p><span class=\"fl-display\">\\mathbf A=\\mathbf B</span><p>means</p><span class=\"fl-display\">A_x=B_x,\\quad A_y=B_y,\\quad A_z=B_z</span><p>on any chosen Cartesian axes. If two quantities both transform as vectors and their components agree in one coordinate system, the geometric vectors are equal, so their components agree in every rotated coordinate system.</p><p>This is why vector notation protects symmetry. A relationship written only as <i>A<sub>x</sub>=B<sub>x</sub></i> may be a single projected statement. The vector equation asserts all three components at once and does not privilege an axis.</p>",
    "heading": "Vector equations compress coordinate equations",
    "major": true
   },
   {
    "body": "<p>Let <b><i>A</i></b> be a two-dimensional vector, and define a proposed object by</p><span class=\"fl-display\">C_x=A_x,\\quad C_y=0</span><p>in whatever coordinate system happens to be used. Is <b><i>C</i></b> a vector defined independently of the axes?</p><p>Take <b><i>A</i></b><i>=(1,0)</i> in the original axes, so the rule gives <b><i>C</i></b><i>=(1,0)</i>. Rotate the axes by <i>90°</i>. The same <b><i>A</i></b> has components <i>(0,-1)</i>, so the rule gives <b><i>C</i></b><i>'=(0,0)</i>. But a genuine rotation of the earlier <b><i>C</i></b><i>=(1,0)</i> would give <i>(0,-1)</i>, not zero.</p><p>Therefore the rule \"discard the second component in every coordinate system\" does not define a vector. It secretly depends on the selected axes.</p>",
    "heading": "Worked example 9: test whether a proposed component rule is vectorial",
    "kind": "example"
   },
   {
    "body": "<p>A vector's magnitude is a scalar:</p><span class=\"fl-display\">A=\\sqrt{A_x^2+A_y^2+A_z^2}</span><p>It is unchanged by rotations. A component is also an ordinary number, but it is not generally invariant: <i>A<sub>x</sub></i> changes when the <i>x</i>-axis changes. Calling both quantities \"scalars\" without qualification can confuse a scalar physical quantity with a coordinate component. In this chapter, scalar means a physical quantity invariant under the rotations under discussion.</p>",
    "heading": "Scalars built from vectors",
    "major": true
   },
   {
    "body": "<p>A car travels east at <span class=\"fl-inline\">20\\,\\mathrm{m/s}</span> in air at <span class=\"fl-inline\">295\\,\\mathrm K</span>. A force on it has eastward component <span class=\"fl-inline\">4\\,\\mathrm N</span>. Which numbers must stay fixed when we rotate the coordinate axes?</p><p><b>Solution.</b> Speed and temperature are scalars under spatial rotations. Velocity and force are vectors. Resolve the velocity along axes turned <span class=\"fl-inline\">60^\\circ</span> counterclockwise from east and north.</p><span class=\"fl-display\">(v_{x'},v_{y'})=(20\\cos60^\\circ,-20\\sin60^\\circ)\\,\\mathrm{m/s}.</span><p>The components are <span class=\"fl-inline\">10</span> and <span class=\"fl-inline\">-10\\sqrt3\\,\\mathrm{m/s}</span>. Their squared sum is <span class=\"fl-inline\">400\\,\\mathrm{m^2/s^2}</span>, so the speed stays <span class=\"fl-inline\">20\\,\\mathrm{m/s}</span>.</p><p>The <span class=\"fl-inline\">4\\,\\mathrm N</span> is one component. If the force points due east, its new <span class=\"fl-inline\">x'</span> component is <span class=\"fl-inline\">2\\,\\mathrm N</span>. If it also has a northward part, that part contributes to the new projection too. The original component alone cannot determine the new one.</p>",
    "heading": "Worked example 10: classify physical quantities",
    "kind": "example"
   },
   {
    "body": "<p>Why is \"three numbers\" insufficient as a definition of a vector?</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p><b>Answer:</b> The three numbers must be components tied to axes and must transform under rotations exactly as displacement components do. An arbitrary triple or an axis-dependent recipe need not satisfy that law.</p>"
   },
   {
    "heading": "Self-check · Give a projection a physical direction",
    "kind": "check",
    "body": "<p>Let <span class=\"fl-inline\">\\mathbf A=(3,4)</span> and let a fixed rail point along <span class=\"fl-inline\">\\mathbf n=(1,0)</span> in the original axes. Project by <span class=\"fl-inline\">\\mathbf C=(\\mathbf A\\cdot\\mathbf n)\\mathbf n</span>. Rotate the coordinate axes counterclockwise through <span class=\"fl-inline\">90^\\circ</span> and repeat. Why does this rule pass the vector test while simply setting the second component to zero in every frame fails?</p>",
    "answer": "<p>The original projection is <span class=\"fl-inline\">(3,0)</span>. In the new axes the components are <span class=\"fl-inline\">\\mathbf A'=(4,-3)</span> and <span class=\"fl-inline\">\\mathbf n'=(0,-1)</span>. Therefore</p><span class=\"fl-display\">\\mathbf C'=[4(0)+(-3)(-1)](0,-1)=(0,-3).</span><p>This is the same physical projection viewed from the new axes. Blindly dropping the second component would give <span class=\"fl-inline\">(4,0)</span> and would project along the new coordinate axis instead of the rail.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Vector algebra",
  "page": 20,
  "groups": [
   {
    "body": "<p>For</p><span class=\"fl-display\">\\mathbf A=(A_x,A_y,A_z),\\quad \\mathbf B=(B_x,B_y,B_z)</span><p>define</p><span class=\"fl-display\">\\mathbf A+\\mathbf B=(A_x+B_x,A_y+B_y,A_z+B_z)</span><p>Because rotations act linearly on components, the sum transforms as a vector. Geometrically, place the tail of <b><i>B</i></b> at the head of <b><i>A</i></b>. The arrow from the original tail to the final head is <b><i>A</i></b><i>+</i><b><i>B</i></b>. Completing the parallelogram shows that</p><span class=\"fl-display\">\\mathbf A+\\mathbf B=\\mathbf B+\\mathbf A</span><p>Vector addition is also associative:</p><span class=\"fl-display\">\\mathbf A+(\\mathbf B+\\mathbf C)=(\\mathbf A+\\mathbf B)+\\mathbf C</span><p>The grouping and order may change without changing the resultant, although the physical interpretation of intermediate sums can still matter.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-11T-21-14.webp\" alt=\"A B · A + B\"></button><figcaption>Head-to-tail and parallelogram addition give the same resultant; a second triangle shows subtraction.</figcaption></figure>",
    "heading": "Addition",
    "major": true
   },
   {
    "body": "<p>A hiker walks <i>3.00 km</i> east and then <i>4.00 km</i> north. With east as <i>+</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\imath}}</span> and north as <i>+</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\jmath}}</span>,</p><span class=\"fl-display\">\\Delta \\mathbf r_1=3.00\\hat{\\mathbf i}\\ \\mathrm{km},\\quad \\Delta \\mathbf r_2=4.00\\hat{\\mathbf j}\\ \\mathrm{km}</span><p>The net displacement is</p><span class=\"fl-display\">\\Delta \\mathbf r=(3.00\\hat{\\mathbf i}+4.00\\hat{\\mathbf j})\\ \\mathrm{km}</span><p>Its magnitude and direction are</p><span class=\"fl-display\">|\\Delta \\mathbf r|=\\sqrt{3.00^2+4.00^2}=5.00\\ \\mathrm{km}</span><span class=\"fl-display\">\\theta=\\tan^{-1}\\left(\\frac{4.00}{3.00}\\right)\\approx53.1^\\circ</span><p>north of east. The path length is <i>7.00 km</i>, not <i>5.00 km</i>. The triangle inequality provides a check: the resultant magnitude cannot exceed <i>3+4=7 km</i>.</p>",
    "heading": "Worked example 11: add two displacements",
    "kind": "example"
   },
   {
    "body": "<p>Multiplying a vector by a scalar <i>α</i> multiplies every component:</p><span class=\"fl-display\">\\alpha\\mathbf A=(\\alpha A_x,\\alpha A_y,\\alpha A_z)</span><p>For <i>α&gt;0</i>, direction is unchanged and magnitude scales by <i>α</i>. For <i>α&lt;0</i>, direction reverses and magnitude scales by <i>|α|</i>. The zero scalar produces the zero vector, whose direction is undefined.</p><p>Define</p><span class=\"fl-display\">-\\mathbf B=(-B_x,-B_y,-B_z)</span><p>and</p><span class=\"fl-display\">\\mathbf A-\\mathbf B=\\mathbf A+(-\\mathbf B)</span><p>If <b><i>A</i></b> and <b><i>B</i></b> are drawn with a common tail, <b><i>A</i></b><i>-</i><b><i>B</i></b> points from the head of <b><i>B</i></b> to the head of <b><i>A</i></b>. This orientation is easily reversed by mistake; verify it from</p><span class=\"fl-display\">\\mathbf B+(\\mathbf A-\\mathbf B)=\\mathbf A</span>",
    "heading": "Scalar multiplication, negatives, and subtraction",
    "major": true
   },
   {
    "body": "<p>At one instant, drone A is at</p><span class=\"fl-display\">\\mathbf r_A=(120\\hat{\\mathbf i}+40\\hat{\\mathbf j}+30\\hat{\\mathbf k})\\ \\mathrm m</span><p>and drone B is at</p><span class=\"fl-display\">\\mathbf r_B=(50\\hat{\\mathbf i}+70\\hat{\\mathbf j}+10\\hat{\\mathbf k})\\ \\mathrm m</span><p>The position of A relative to B is</p><span class=\"fl-display\">\\mathbf r_{A/B}=\\mathbf r_A-\\mathbf r_B=(70\\hat{\\mathbf i}-30\\hat{\\mathbf j}+20\\hat{\\mathbf k})\\ \\mathrm m</span><p>Its separation is</p><span class=\"fl-display\">|\\mathbf r_{A/B}|=\\sqrt{70^2+(-30)^2+20^2}=\\sqrt{6200}\\approx78.7\\ \\mathrm m</span><p>Reversing the requested order gives <b><i>r</i></b><i><sub>B/A</sub>=-</i><b><i>r</i></b><i><sub>A/B</sub></i>, with the same magnitude. Adding the answer to <b><i>r</i></b><i><sub>B</sub></i> returns <b><i>r</i></b><i><sub>A</sub></i>, confirming orientation.</p>",
    "heading": "Worked example 12: relative position by subtraction",
    "kind": "example"
   },
   {
    "body": "<p>Vector algebra obeys distributive laws:</p><span class=\"fl-display\">\\alpha(\\mathbf A+\\mathbf B)=\\alpha\\mathbf A+\\alpha\\mathbf B</span><span class=\"fl-display\">(\\alpha+\\beta)\\mathbf A=\\alpha\\mathbf A+\\beta\\mathbf A</span><p>The Cartesian form</p><span class=\"fl-display\">\\mathbf A=A_x\\hat{\\mathbf i}+A_y\\hat{\\mathbf j}+A_z\\hat{\\mathbf k}</span><p>is a linear combination of basis vectors. In an orthonormal basis, each basis vector has unit magnitude and each pair is perpendicular.</p><p>A basis is a coordinate tool, not part of the physical vector. Rotating the basis changes the coefficients. The same idea works with non-Cartesian or nonorthogonal bases, but component extraction and distance formulas then require additional care. The source stays with perpendicular Cartesian axes.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-11T-23-19.webp\" alt=\"head-to-tail addition · scalar multiplication · A · 3A\"></button><figcaption>A map connects component addition, scaling, negation, subtraction, basis expansion, and geometric arrows.</figcaption></figure>",
    "heading": "Linear combinations and basis vectors",
    "major": true
   },
   {
    "body": "<p>Find <b><i>X</i></b> if</p><span class=\"fl-display\">2\\mathbf X-3\\mathbf A=\\mathbf B</span><p>where</p><span class=\"fl-display\">\\mathbf A=(1,-2,4),\\quad \\mathbf B=(5,6,-2)</span><p>Rearrange using the same algebraic operations on whole vectors:</p><span class=\"fl-display\">2\\mathbf X=\\mathbf B+3\\mathbf A</span><p>Then</p><span class=\"fl-display\">\\mathbf B+3\\mathbf A=(5,6,-2)+(3,-6,12)=(8,0,10)</span><p>so</p><span class=\"fl-display\">\\mathbf X=(4,0,5)</span><p>Check:</p><span class=\"fl-display\">2(4,0,5)-3(1,-2,4)=(8,0,10)-(3,-6,12)=(5,6,-2)=\\mathbf B</span>",
    "heading": "Worked example 13: solve a vector equation componentwise",
    "kind": "example"
   },
   {
    "body": "<p>For two positions,</p><span class=\"fl-display\">\\Delta \\mathbf r=\\mathbf r(t+\\Delta t)-\\mathbf r(t)</span><p>Average velocity is</p><span class=\"fl-display\">\\bar{\\mathbf v}=\\frac{\\Delta \\mathbf r}{\\Delta t}</span><p>and instantaneous velocity is</p><span class=\"fl-display\">\\mathbf v(t)=\\lim_{\\Delta t\\to0}\\frac{\\mathbf r(t+\\Delta t)-\\mathbf r(t)}{\\Delta t}=\\frac{d\\mathbf r}{dt}</span><p>A constant scalar multiple of a vector and a sum or difference of vectors are vectors. For axes whose orientation is constant in time, differentiating the rotation law shows that the derivative of a vector is also a vector. Thus velocity has the required transformation behavior.</p>",
    "heading": "Velocity from vector subtraction",
    "major": true
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">\\mathbf r(t)=[(2.0t^2)\\hat{\\mathbf i}+(3.0t-1.0)\\hat{\\mathbf j}+(\\sin t)\\hat{\\mathbf k}]\\ \\mathrm m</span><p>with <i>t</i> in seconds and coefficients understood to carry consistent units. Then</p><span class=\"fl-display\">\\mathbf v(t)=[(4.0t)\\hat{\\mathbf i}+3.0\\hat{\\mathbf j}+(\\cos t)\\hat{\\mathbf k}]\\ \\mathrm{m\\,s^{-1}}</span><p>At <i>t=0</i>,</p><span class=\"fl-display\">\\mathbf v(0)=(3.0\\hat{\\mathbf j}+1.0\\hat{\\mathbf k})\\ \\mathrm{m\\,s^{-1}}</span><p>and</p><span class=\"fl-display\">v(0)=\\sqrt{3.0^2+1.0^2}\\approx3.16\\ \\mathrm{m\\,s^{-1}}</span><p>The derivative of the vector is obtained componentwise because the Cartesian basis vectors are fixed. In a rotating basis, derivatives of the basis vectors would add terms.</p>",
    "heading": "Worked example 14: differentiate a vector trajectory",
    "kind": "example"
   },
   {
    "body": "<p>Distinct vectors <span class=\"fl-inline\">\\mathbf A</span> and <span class=\"fl-inline\">\\mathbf B</span> have a common tail. Which way does <span class=\"fl-inline\">\\mathbf A-\\mathbf B</span> point?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p>Draw an arrow <span class=\"fl-inline\">\\mathbf D</span> from the head of <span class=\"fl-inline\">\\mathbf B</span> to the head of <span class=\"fl-inline\">\\mathbf A</span>. Traveling along <span class=\"fl-inline\">\\mathbf B</span> and then along this arrow must reach the endpoint of <span class=\"fl-inline\">\\mathbf A</span>. Thus</p><span class=\"fl-display\">\\mathbf B+\\mathbf D=\\mathbf A\\quad\\Longrightarrow\\quad \\mathbf D=\\mathbf A-\\mathbf B.</span><p>For <span class=\"fl-inline\">\\mathbf A=(4,1)</span> and <span class=\"fl-inline\">\\mathbf B=(1,3)</span>, the arrow moves three units right and two down. Reversing it gives <span class=\"fl-inline\">(-3,2)</span>, the opposite difference.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Newton's laws in vector notation",
  "page": 26,
  "groups": [
   {
    "body": "<p>Acceleration is</p><span class=\"fl-display\">\\mathbf a=\\frac{d\\mathbf v}{dt}=\\frac{d^2\\mathbf r}{dt^2}</span><p>In fixed Cartesian coordinates,</p><span class=\"fl-display\">\\mathbf a=a_x\\hat{\\mathbf i}+a_y\\hat{\\mathbf j}+a_z\\hat{\\mathbf k}</span><p>with</p><span class=\"fl-display\">a_x=\\frac{d^2x}{dt^2},\\quad a_y=\\frac{d^2y}{dt^2},\\quad a_z=\\frac{d^2z}{dt^2}</span><p>Newton's second law becomes</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=m\\mathbf a=m\\frac{d^2\\mathbf r}{dt^2}</span><p>This single vector equation contains three component equations. It does not reduce the amount of physics; it organizes it so that rotational invariance is visible.</p>",
    "heading": "Acceleration as a vector derivative",
    "major": true
   },
   {
    "body": "<p>The net force is the vector sum of individual forces:</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=\\sum_i\\mathbf F_i</span><p>After drawing a physical force diagram, choose axes for convenience. On an incline, axes parallel and perpendicular to the surface often reduce algebra. The law does not require those axes; a rotated set produces equivalent component equations.</p>",
    "heading": "Force addition and component choice",
    "major": true
   },
   {
    "body": "<p>A <i>4.00 kg</i> object experiences</p><span class=\"fl-display\">\\mathbf F_1=(8,-4,12)\\ \\mathrm N,\\quad \\mathbf F_2=(-2,10,-4)\\ \\mathrm N</span><span class=\"fl-display\">\\mathbf F_3=(6,-2,0)\\ \\mathrm N</span><p>The net force is</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=(12,4,8)\\ \\mathrm N</span><p>Therefore</p><span class=\"fl-display\">\\mathbf a=\\frac{\\mathbf F_{\\mathrm{net}}}m=(3,1,2)\\ \\mathrm{m\\,s^{-2}}</span><p>The magnitudes are</p><span class=\"fl-display\">|\\mathbf F_{\\mathrm{net}}|=\\sqrt{12^2+4^2+8^2}=\\sqrt{224}\\approx15.0\\ \\mathrm N</span><span class=\"fl-display\">|\\mathbf a|=\\sqrt{3^2+1^2+2^2}=\\sqrt{14}\\approx3.74\\ \\mathrm{m\\,s^{-2}}</span><p>The check <i>|</i><b><i>F</i></b><i><sub>net</sub>|=m|</i><b><i>a</i></b><i>|</i> holds to rounding.</p>",
    "heading": "Worked example 15: a three-dimensional net force",
    "kind": "example"
   },
   {
    "body": "<p>A <i>5.00 kg</i> block slides without friction down a plane inclined <i>25.0°</i> above horizontal. Choose <span class=\"fl-inline\">\\hat{\\mathbf{e}}_{\\parallel}</span> down the plane and <span class=\"fl-inline\">\\hat{\\mathbf{e}}_{\\perp}</span> outward normal to it. Gravity decomposes as</p><span class=\"fl-display\">\\mathbf W=mg\\sin25^\\circ\\,\\hat{\\mathbf e}_\\parallel-mg\\cos25^\\circ\\,\\hat{\\mathbf e}_\\perp</span><p>The normal force is</p><span class=\"fl-display\">\\mathbf N=mg\\cos25^\\circ\\,\\hat{\\mathbf e}_\\perp</span><p>Thus</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=mg\\sin25^\\circ\\,\\hat{\\mathbf e}_\\parallel</span><p>and</p><span class=\"fl-display\">\\mathbf a=g\\sin25^\\circ\\,\\hat{\\mathbf e}_\\parallel\\approx4.14\\hat{\\mathbf e}_\\parallel\\ \\mathrm{m\\,s^{-2}}</span><p>The mass cancels. In horizontal and vertical components the same result would require more equations, but the physical acceleration vector would be identical.</p>",
    "heading": "Worked example 16: choose axes along an incline",
    "kind": "example"
   },
   {
    "body": "<p>Average acceleration over an interval is</p><span class=\"fl-display\">\\bar{\\mathbf a}=\\frac{\\mathbf v_2-\\mathbf v_1}{t_2-t_1}</span><p>To construct <i>Δ</i><b><i>v</i></b><i>=</i><b><i>v</i></b><i><sub>2</sub>−</i><b><i>v</i></b><i><sub>1</sub></i> geometrically, first translate the free velocity arrows so their tails coincide. Then draw from the head of <b><i>v</i></b><i><sub>1</sub></i> to the head of <b><i>v</i></b><i><sub>2</sub></i>. Drawing a connector between velocity arrows attached at different points on a trajectory can give the wrong direction because their spatial placement is not part of the velocity vectors.</p>",
    "heading": "Subtract velocity vectors correctly",
    "major": true
   },
   {
    "body": "<p>A car’s initial and final velocities, measured <span class=\"fl-inline\">2.00\\,\\mathrm s</span> apart, are</p><span class=\"fl-display\">\\mathbf v_1=20.0\\hat{\\mathbf i}\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">\\mathbf v_2=20.0\\hat{\\mathbf j}\\ \\mathrm{m\\,s^{-1}}</span><p>Find the average acceleration. Do these two readings establish that the speed stayed constant throughout the turn?</p><p><b>Solution.</b> Each endpoint speed is <span class=\"fl-inline\">20.0\\,\\mathrm{m/s}</span>. Subtract the initial <b>vector</b> from the final one, component by component.</p><span class=\"fl-display\">\\Delta \\mathbf v=\\mathbf v_2-\\mathbf v_1=(-20.0\\hat{\\mathbf i}+20.0\\hat{\\mathbf j})\\ \\mathrm{m\\,s^{-1}}</span><p>Divide both components by the elapsed time.</p><span class=\"fl-display\">\\bar{\\mathbf a}=(-10.0\\hat{\\mathbf i}+10.0\\hat{\\mathbf j})\\ \\mathrm{m\\,s^{-2}}</span><p>These components lie along perpendicular axes, so the magnitude is</p><span class=\"fl-display\">|\\bar{\\mathbf a}|=\\sqrt{10.0^2+10.0^2}\\approx14.1\\ \\mathrm{m\\,s^{-2}}</span><p>The average acceleration points northwest if the axes point east and north. The endpoint readings alone leave the speed during the turn undetermined. Constant speed is one possible history.</p>",
    "heading": "Worked example 17: average acceleration during a turn",
    "kind": "example"
   },
   {
    "body": "<p>For motion on a smooth curve, acceleration can be resolved along the instantaneous unit tangent <span class=\"fl-inline\">\\hat{\\mathbf{t}}</span> and inward unit normal <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span>:</p><span class=\"fl-display\">\\mathbf a=a_\\parallel\\hat{\\mathbf t}+a_\\perp\\hat{\\mathbf n}</span><p>The tangential component changes speed:</p><span class=\"fl-display\">a_\\parallel=\\frac{dv}{dt}</span><p>The normal component changes direction. Over a short time, the velocity direction turns through <i>Δθ</i>, so</p><span class=\"fl-display\">\\Delta v_\\perp\\approx v\\Delta\\theta</span><p>If the path is locally circular with radius <i>R</i>, the distance traveled is</p><span class=\"fl-display\">\\Delta s\\approx v\\Delta t\\approx R\\Delta\\theta</span><p>Therefore</p><span class=\"fl-display\">\\frac{\\Delta\\theta}{\\Delta t}\\approx\\frac vR</span><p>and in the limit,</p><span class=\"fl-display\">a_\\perp=\\frac{v^2}R</span>",
    "heading": "Tangential and normal acceleration",
    "major": true
   },
   {
    "body": "<p>A vehicle follows a curve of radius <i>R=80.0 m</i> at speed <i>v=16.0 m s<sup>−1</sup></i>, while its speed increases at <i>1.50 m s<sup>−2</sup></i>. Then</p><span class=\"fl-display\">a_\\parallel=1.50\\ \\mathrm{m\\,s^{-2}}</span><span class=\"fl-display\">a_\\perp=\\frac{16.0^2}{80.0}=3.20\\ \\mathrm{m\\,s^{-2}}</span><p>Since these components are perpendicular,</p><span class=\"fl-display\">|\\mathbf a|=\\sqrt{1.50^2+3.20^2}\\approx3.53\\ \\mathrm{m\\,s^{-2}}</span><p>The direction measured inward from the forward tangent is</p><span class=\"fl-display\">\\phi=\\tan^{-1}\\left(\\frac{3.20}{1.50}\\right)\\approx64.9^\\circ</span><p>The magnitude lies between the larger component <i>3.20</i> and their sum <i>4.70</i>, as required.</p>",
    "heading": "Worked example 18: combined speed and direction change",
    "kind": "example"
   },
   {
    "body": "<p>A particle moves around a circle at constant speed. Which part of its acceleration is zero, and which is not?</p>",
    "heading": "Concept check 6",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Tangential acceleration is zero because speed is constant. Normal acceleration <i>v<sup>2</sup>/R</i> is nonzero and points inward because velocity direction changes.</p>"
   },
   {
    "heading": "Self-check · Average the magnitude or take the magnitude of the average?",
    "kind": "check",
    "body": "<p>Suppose the same car turns uniformly through <span class=\"fl-inline\">90^\\circ</span> in <span class=\"fl-inline\">2.00\\,\\mathrm s</span> at a steady <span class=\"fl-inline\">20.0\\,\\mathrm{m/s}</span>. Find the magnitude of its instantaneous acceleration. Why is that also its mean magnitude but larger than <span class=\"fl-inline\">|\\bar{\\mathbf a}|</span>?</p>",
    "answer": "<p>The velocity vector rotates at <span class=\"fl-inline\">\\omega=(\\pi/2)/2.00=\\pi/4\\,\\mathrm{rad/s}</span>. Its rate of change has constant magnitude</p><span class=\"fl-display\">|\\mathbf a|=v\\omega=5\\pi\\,\\mathrm{m/s^2}\\simeq15.7\\,\\mathrm{m/s^2}.</span><p>Averaging this constant magnitude gives <span class=\"fl-inline\">15.7\\,\\mathrm{m/s^2}</span> again. Averaging the rotating vector cancels part of its components, giving magnitude <span class=\"fl-inline\">10\\sqrt2\\,\\mathrm{m/s^2}\\simeq14.1\\,\\mathrm{m/s^2}</span>.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Scalar product of vectors",
  "page": 31,
  "groups": [
   {
    "body": "<p>For two vectors,</p><span class=\"fl-display\">\\mathbf A=(A_x,A_y,A_z),\\quad \\mathbf B=(B_x,B_y,B_z)</span><p>their scalar or dot product is</p><span class=\"fl-display\">\\mathbf A\\cdot \\mathbf B=A_xB_x+A_yB_y+A_zB_z</span><p>The result is a scalar. In particular,</p><span class=\"fl-display\">\\mathbf A\\cdot \\mathbf A=A_x^2+A_y^2+A_z^2=|\\mathbf A|^2</span><p>Because rotations preserve vector lengths, <b><i>A</i></b><i>·</i><b><i>A</i></b> is invariant.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-11T-32-16.webp\" alt=\"A points right and B points up and right. A perpendicular from the tip of B marks its positive component along A.\"></button><figcaption>The gold segment is the projection <span class=\"fl-inline\">B\\cos\\theta</span> along <span class=\"fl-inline\">\\mathbf A</span>. Multiplying that signed length by <span class=\"fl-inline\">A</span> gives <span class=\"fl-inline\">\\mathbf A\\cdot\\mathbf B</span>.</figcaption></figure>",
    "heading": "From vector components to an invariant scalar",
    "major": true
   },
   {
    "body": "<p>One proof uses</p><span class=\"fl-display\">|\\mathbf A+\\mathbf B|^2=(\\mathbf A+\\mathbf B)\\cdot (\\mathbf A+\\mathbf B)</span><p>Expand by components:</p><span class=\"fl-display\">|\\mathbf A+\\mathbf B|^2=|\\mathbf A|^2+|\\mathbf B|^2+2\\mathbf A\\cdot \\mathbf B</span><p>The three squared magnitudes are invariant under rotation, so</p><span class=\"fl-display\">\\mathbf A\\cdot \\mathbf B=\\frac12(|\\mathbf A+\\mathbf B|^2-|\\mathbf A|^2-|\\mathbf B|^2)</span><p>is invariant as well. This proof shows how a scalar can be built from two vectors without privileging an axis.</p>",
    "heading": "Why the mixed product is invariant",
    "major": true
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">A=|\\mathbf A|</span> and <span class=\"fl-inline\">B=|\\mathbf B|</span>. For two nonzero vectors, point a temporary <span class=\"fl-inline\">x</span>-axis along <span class=\"fl-inline\">\\mathbf A</span>. Now <span class=\"fl-inline\">\\mathbf A=(A,0,0)</span>, so only the signed projection <span class=\"fl-inline\">B_x=B\\cos\\theta</span> contributes to the component sum.</p><span class=\"fl-display\">\\mathbf A\\cdot \\mathbf B=AB\\cos\\theta</span><p>An acute angle gives a positive projection. For perpendicular vectors it vanishes. At an obtuse angle it is negative and at <span class=\"fl-inline\">\\theta=\\pi</span> it reaches <span class=\"fl-inline\">-B</span>, making the product <span class=\"fl-inline\">-AB</span>.</p><p>To recover the angle, divide by the two lengths.</p><span class=\"fl-display\">\\cos\\theta=\\frac{\\mathbf A\\cdot \\mathbf B}{|\\mathbf A||\\mathbf B|}</span><p>If either vector is zero, the component sum is still zero but this division is undefined. A zero dot product identifies a right angle only when both directions exist.</p>",
    "heading": "Geometric form and angle",
    "major": true
   },
   {
    "body": "<p>Find the angle between the vectors</p><span class=\"fl-display\">\\mathbf A=(2,-1,2),\\quad \\mathbf B=(1,3,-2)</span><p><b>Solution.</b> The first pair of components points the same way. The last two pairs oppose each other, so keep their signs when adding.</p><span class=\"fl-display\">\\mathbf A\\cdot \\mathbf B=(2)(1)+(-1)(3)+(2)(-2)=-5</span><p>Normalize by the two lengths. Compute each from its own sum of squares.</p><span class=\"fl-display\">|\\mathbf A|=\\sqrt{4+1+4}=3</span><span class=\"fl-display\">|\\mathbf B|=\\sqrt{1+9+4}=\\sqrt{14}</span><p>The result is a cosine in the physical range <span class=\"fl-inline\">[-1,1]</span>.</p><span class=\"fl-display\">\\cos\\theta=\\frac{-5}{3\\sqrt{14}}</span><p>The angle between vectors lies between <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">\\pi</span>, so take the principal inverse cosine.</p><span class=\"fl-display\">\\theta=\\cos^{-1}\\left(\\frac{-5}{3\\sqrt{14}}\\right)\\approx116^\\circ</span><p>This is the angle to three significant figures. Its position in the second quadrant agrees with the negative dot product.</p>",
    "heading": "Worked example 19 · Find the angle between vectors",
    "kind": "example"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> be a unit vector. The scalar component of <b><i>A</i></b> along <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> is</p><span class=\"fl-display\">A_\\parallel=\\mathbf A\\cdot \\hat{\\mathbf n}</span><p>The vector projection is</p><span class=\"fl-display\">\\operatorname{proj}_{\\hat{\\mathbf n}}\\mathbf A=(\\mathbf A\\cdot \\hat{\\mathbf n})\\hat{\\mathbf n}</span><p>If the direction is supplied by a nonunit vector <b><i>B</i></b>,</p><span class=\"fl-display\">\\operatorname{proj}_{\\mathbf B}\\mathbf A=\\frac{\\mathbf A\\cdot \\mathbf B}{\\mathbf B\\cdot \\mathbf B}\\mathbf B</span><p>Dividing only by <i>|</i><b><i>B</i></b><i>|</i> gives the scalar projection, not the vector projection.</p>",
    "heading": "Projections and unit vectors",
    "major": true
   },
   {
    "body": "<p>Find the uphill component and vector projection of the force</p><span class=\"fl-display\">\\mathbf F=(12\\hat{\\mathbf i}+5\\hat{\\mathbf j})\\ \\mathrm N</span><p>on a ramp with unit tangent</p><span class=\"fl-display\">\\hat{\\mathbf e}=\\cos30^\\circ\\hat{\\mathbf i}+\\sin30^\\circ\\hat{\\mathbf j}</span><p><b>Solution.</b> Multiply corresponding components and add. Since the tangent has length one, the dot product gives the signed uphill component directly.</p><span class=\"fl-display\">F_\\parallel=\\mathbf F\\cdot \\hat{\\mathbf e}=12\\cos30^\\circ+5\\sin30^\\circ\\approx12.9\\ \\mathrm N</span><p>To recover the vector along the ramp, multiply this number by the tangent.</p><span class=\"fl-display\">\\mathbf F_\\parallel\\approx(12.9\\ \\mathrm N)\\hat{\\mathbf e}</span><p>The remaining perpendicular part has signed component <span class=\"fl-inline\">-12\\sin30^\\circ+5\\cos30^\\circ\\simeq-1.67</span> newtons along the upward normal. The two components in quadrature recover the original <span class=\"fl-inline\">13\\,\\mathrm N</span> magnitude.</p>",
    "heading": "Worked example 20 · Resolve a force along a ramp",
    "kind": "example"
   },
   {
    "body": "<p>The dot product is commutative and distributive:</p><span class=\"fl-display\">\\mathbf A\\cdot \\mathbf B=\\mathbf B\\cdot \\mathbf A</span><span class=\"fl-display\">\\mathbf A\\cdot (\\mathbf B+\\mathbf C)=\\mathbf A\\cdot \\mathbf B+\\mathbf A\\cdot \\mathbf C</span><span class=\"fl-display\">(\\alpha\\mathbf A)\\cdot \\mathbf B=\\alpha(\\mathbf A\\cdot \\mathbf B)</span><p>It is not generally associative because <b><i>A</i></b><i>·</i><b><i>B</i></b> is a scalar, so an expression such as <i>(</i><b><i>A</i></b><i>·</i><b><i>B</i></b><i>)·</i><b><i>C</i></b> is not a dot product of two vectors.</p><p>For Cartesian unit vectors,</p><span class=\"fl-display\">\\hat{\\mathbf i}\\cdot \\hat{\\mathbf i}=\\hat{\\mathbf j}\\cdot \\hat{\\mathbf j}=\\hat{\\mathbf k}\\cdot \\hat{\\mathbf k}=1</span><span class=\"fl-display\">\\hat{\\mathbf i}\\cdot \\hat{\\mathbf j}=\\hat{\\mathbf i}\\cdot \\hat{\\mathbf k}=\\hat{\\mathbf j}\\cdot \\hat{\\mathbf k}=0</span><p>Therefore dotting</p><span class=\"fl-display\">\\mathbf A=A_x\\hat{\\mathbf i}+A_y\\hat{\\mathbf j}+A_z\\hat{\\mathbf k}</span><p>with <span class=\"fl-inline\">\\hat{\\boldsymbol{\\imath}}</span>, <span class=\"fl-inline\">\\hat{\\boldsymbol{\\jmath}}</span>, or <span class=\"fl-inline\">\\hat{\\mathbf{k}}</span> extracts the corresponding component.</p>",
    "heading": "Algebraic properties",
    "major": true
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">\\mathbf A=(1,2,-1),\\quad \\mathbf B=(3,0,4),\\quad \\mathbf C=(-2,5,1)</span><p>First,</p><span class=\"fl-display\">\\mathbf B+\\mathbf C=(1,5,5)</span><p>so</p><span class=\"fl-display\">\\mathbf A\\cdot (\\mathbf B+\\mathbf C)=(1)(1)+(2)(5)+(-1)(5)=6</span><p>Separately,</p><span class=\"fl-display\">\\mathbf A\\cdot \\mathbf B=3+0-4=-1</span><span class=\"fl-display\">\\mathbf A\\cdot \\mathbf C=-2+10-1=7</span><p>Their sum is <i>-1+7=6</i>, confirming distributivity in this case.</p>",
    "heading": "Worked example 21: verify distributivity numerically",
    "kind": "example"
   },
   {
    "body": "<p>Speed squared is</p><span class=\"fl-display\">v^2=\\mathbf v\\cdot \\mathbf v</span><p>so kinetic energy is</p><span class=\"fl-display\">K=\\frac12m\\mathbf v\\cdot \\mathbf v</span><p>This scalar does not depend on how spatial axes are rotated within the same frame.</p><p>For a constant force through displacement <i>Δ</i><b><i>r</i></b>, work is</p><span class=\"fl-display\">W=\\mathbf F\\cdot \\Delta \\mathbf r=F\\Delta r\\cos\\theta</span><p>Only the force component parallel to displacement contributes. A perpendicular force can change direction without doing work at that instant, consistent with uniform circular motion.</p>",
    "heading": "Kinetic energy and work",
    "major": true
   },
   {
    "body": "<p>A constant force</p><span class=\"fl-display\">\\mathbf F=(6\\hat{\\mathbf i}-2\\hat{\\mathbf j})\\ \\mathrm N</span><p>acts through displacement</p><span class=\"fl-display\">\\Delta \\mathbf r=(3\\hat{\\mathbf i}+4\\hat{\\mathbf j})\\ \\mathrm m</span><p>Calculate its work and verify the result using an axis along the displacement.</p><p><b>Solution.</b> Add the two component products. The negative <span class=\"fl-inline\">y</span> force acts against the positive <span class=\"fl-inline\">y</span> displacement.</p><span class=\"fl-display\">W=\\mathbf F\\cdot \\Delta \\mathbf r=(6)(3)+(-2)(4)=10\\ \\mathrm J</span><p>The force has magnitude <span class=\"fl-inline\">\\sqrt{40}\\,\\mathrm N</span> and the displacement has length <span class=\"fl-inline\">5\\,\\mathrm m</span>, so their angle obeys</p><span class=\"fl-display\">\\cos\\theta=\\frac{10}{5\\sqrt{40}}\\approx0.316</span><p>Now choose unit axes <span class=\"fl-inline\">\\mathbf e_1=(3,4)/5</span> and <span class=\"fl-inline\">\\mathbf e_2=(-4,3)/5</span>. The displacement is entirely along the first one. The signed force components are</p><span class=\"fl-display\">F_1=\\frac{18-8}{5}\\,\\mathrm N=2\\,\\mathrm N,\\qquad F_2=\\frac{-24-6}{5}\\,\\mathrm N=-6\\,\\mathrm N.</span><p>The work in the rotated frame is <span class=\"fl-inline\">2(5)+(-6)(0)=10\\,\\mathrm J</span>. The larger perpendicular force component contributes zero work.</p>",
    "heading": "Worked example 22: work and coordinate independence",
    "kind": "example"
   },
   {
    "body": "<p>If <b><i>A</i></b><i>·</i><b><i>B</i></b><i>=0</i>, must one vector be the zero vector?</p>",
    "heading": "Concept check 7",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Two nonzero perpendicular vectors also have zero dot product. The zero vector is an additional possibility, so the conclusion \"perpendicular\" requires both vectors to be nonzero.</p>"
   },
   {
    "heading": "Self-check · Change the force without changing its work",
    "kind": "check",
    "body": "<p>For that displacement, add the force <span class=\"fl-inline\">(4,-3)\\,\\mathrm N</span> in the original axes. Find the new total force and its work. Does the magnitude of the force change?</p>",
    "answer": "<p>The added force has dot product <span class=\"fl-inline\">4(3)-3(4)=0</span> with the displacement. The new force and work are</p><span class=\"fl-display\">\\mathbf F'=(10,-5)\\,\\mathrm N,\\qquad W'=[10(3)-5(4)]\\,\\mathrm J=10\\,\\mathrm J.</span><p>The magnitude increases from <span class=\"fl-inline\">\\sqrt{40}</span> to <span class=\"fl-inline\">\\sqrt{125}</span> newtons. A work measurement over one displacement fixes only the projection of a constant force along that displacement.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 38,
  "groups": [
   {
    "heading": "Coordinate and measurement judgment",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>When two solutions written on different axes appear to disagree, use this audit before deciding that the physics differs:</p><ul><li>Identify whether the transformation is active or passive.</li><li>Draw both positive axes and state the rotation sign convention.</li><li>Confirm whether the origins coincide or are translated.</li><li>Ask whether the relative orientation is constant in time.</li><li>Transform every vector quantity, not just position.</li><li>Leave scalar physical quantities unchanged under a pure rotation.</li><li>Compare invariant checks such as magnitude, dot product, energy, or separation.</li><li>Translate the final answer back to a common frame before comparing components.</li></ul><p>Comparing <i>F<sub>x</sub></i> from one coordinate system directly with <i>F<sub>x'</sub></i> from another is usually meaningless. They are projections on different directions. Compare the geometric force, its magnitude, or components expressed on the same axes.</p>",
    "heading": "A coordinate-change audit",
    "major": true
   },
   {
    "body": "<p>Measured components carry uncertainty. If independent component estimates are <i>A<sub>x</sub></i>, <i>A<sub>y</sub></i>, and <i>A<sub>z</sub></i>, then for</p><span class=\"fl-display\">A=\\sqrt{A_x^2+A_y^2+A_z^2}</span><p>a first-order uncertainty estimate is</p><span class=\"fl-display\">u_A^2\\approx\\left(\\frac{A_x}A\\right)^2u_{A_x}^2+\\left(\\frac{A_y}A\\right)^2u_{A_y}^2+\\left(\\frac{A_z}A\\right)^2u_{A_z}^2</span><p>when the component errors are independent. Correlated calibration errors require covariance terms. Rotating the reported vector cannot create information; it merely redistributes components and their correlations.</p>",
    "heading": "Uncertainty in vector components",
    "major": true
   },
   {
    "body": "<p>A sensor reports</p><span class=\"fl-display\">\\mathbf A=(3.00\\pm0.04,\\,4.00\\pm0.03)\\ \\mathrm{m\\,s^{-2}}</span><p>with independent component uncertainties. The magnitude is</p><span class=\"fl-display\">A=5.00\\ \\mathrm{m\\,s^{-2}}</span><p>Propagate uncertainty:</p><span class=\"fl-display\">u_A\\approx\\sqrt{\\left(\\frac35\\right)^2(0.04)^2+\\left(\\frac45\\right)^2(0.03)^2}</span><p>Both terms equal <i>0.000576</i>, so</p><span class=\"fl-display\">u_A=\\sqrt{0.001152}\\approx0.034\\ \\mathrm{m\\,s^{-2}}</span><p>A defensible report is <i>5.00±0.03 m s<sup>−2</sup></i>, subject to the independence and linearization assumptions. Simply adding component uncertainties would be overly conservative for independent random errors.</p>",
    "heading": "Worked example 23: magnitude with component uncertainty",
    "kind": "example"
   },
   {
    "body": "<p>Computer graphics, robotics, and data analysis often use measured rotation matrices. A purported rotation matrix should satisfy</p><span class=\"fl-display\">Q^{\\mathrm T}Q\\approx I</span><p>Its columns should be mutually perpendicular unit vectors. For a proper rotation in three dimensions, <i>det Q=+1</i>. A matrix with determinant <i>-1</i> includes a reflection. These are modern diagnostic tools that express the same length- and dot-product preservation developed in the source.</p><p>Repeated numerical operations can cause roundoff drift, so a computed matrix may gradually stop being exactly orthogonal. Re-orthogonalization can repair the coordinate representation, but it cannot fix a wrong physical model or miscalibrated sensor.</p>",
    "heading": "Numerical rotation checks",
    "major": true
   },
   {
    "body": "<p>Consider a transformation (Q) whose two rows are</p><span class=\"fl-display\">\\operatorname{row}_1(Q)=(0.80,0.60),\\quad \\operatorname{row}_2(Q)=(-0.60,0.80)</span><p>The first column has squared length</p><span class=\"fl-display\">0.80^2+(-0.60)^2=1</span><p>and the second also has squared length 1. Their dot product is</p><span class=\"fl-display\">(0.80)(0.60)+(-0.60)(0.80)=0</span><p>Thus <i>Q<sup>T</sup>Q=I</i>. Its determinant is</p><span class=\"fl-display\">(0.80)(0.80)-(0.60)(-0.60)=1</span><p>so it is a proper rotation. The corresponding passive-axis angle satisfies <i>cosθ=0.80</i>, <i>sinθ=0.60</i>, or <i>θ=36.9°</i>.</p>",
    "heading": "Worked example 24: audit a two-dimensional transformation",
    "kind": "example"
   },
   {
    "body": "<p>Symmetry does not merely simplify finished equations. It can expose missing variables or incorrect terms. A proposed scalar law that changes when axes rotate is suspect unless the physical environment includes a direction that was not transformed. A proposed vector law whose two sides transform differently cannot be generally valid.</p><p>Dimensional consistency and symmetry are complementary. Units can reject adding a force to a velocity, but they cannot reject adding one component from one frame to another-frame component with the same units. Transformation behavior catches that second error.</p><p>Suppose a proposed force is</p><span class=\"fl-display\">\\mathbf F=kx\\hat{\\mathbf i}</span><p>This could be a valid description of a spring tied to the <i>y z</i>-plane of a particular apparatus. The unit vector and coordinate refer to physical structure. It would not describe isotropic attraction to a point, because it privileges the selected <i>x</i>-direction. Context determines whether the directional structure is a real source or an accidental coordinate choice.</p>",
    "heading": "Symmetry as a model-testing tool",
    "major": true
   },
   {
    "body": "<p>Modern physics uses broader transformation ideas-Lorentz transformations, tensors, spinors, gauge symmetries, and discrete transformations-but the chapter's core lesson survives: mathematical objects are characterized partly by how their descriptions change when representation changes. The present chapter treats ordinary polar vectors under translations and rotations of Euclidean Cartesian coordinates.</p><p>Position deserves care under translations, rotating frames require extra derivative terms, and not every directed-looking object is an ordinary polar vector. Angular momentum, for example, has different behavior under reflection and is often called an axial vector. Those extensions are intentionally not used in the required calculations here.</p><p>There is also a profound later connection between continuous symmetries and conservation laws. That connection should not be used as a substitute for the concrete transformation proofs in this chapter. First learn to show directly why Newton's equation and the dot product retain their form.</p>",
    "heading": "Modern scope note",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 41,
  "groups": [
   {
    "heading": "Misconception clinic",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p><b>Misconception 1: A symmetry means every physical arrangement looks the same.</b> A law can be symmetric while a particular state is not. Rotating an irregular orbit gives a different allowed state governed by the same rotationally invariant law.</p><p><b>Misconception 2: If an experiment changes after being moved, translational symmetry is disproved.</b> First check whether all relevant sources and environmental conditions were reproduced. A wall, field source, or temperature gradient may remain tied to the original location.</p><p><b>Misconception 3: Changing coordinates physically moves the object.</b> A passive transformation relabels the same event. An active transformation moves the physical configuration. The component formulas are related, but the stories differ.</p><p><b>Misconception 4: A fixed rotation and a rotating frame are equivalent.</b> A constant rotation angle only mixes components. A time-dependent angle produces derivative terms and detectable inertial effects.</p><p><b>Misconception 5: Translational symmetry means fields and measured values are uniform everywhere.</b> Physical states can vary because sources occupy particular locations. The law depends on relative positions in the same form after the complete relevant arrangement is translated.</p>",
    "heading": "Symmetry and coordinate changes",
    "major": true
   },
   {
    "body": "<p><b>Misconception 6: Any three numbers form a vector.</b> They must transform as displacement components under rotations. Three unrelated readings or an axis-dependent deletion rule need not define a vector.</p><p><b>Misconception 7: A vector is identical to its component list.</b> The list is a coordinate representation. Rotated axes give another list for the same vector.</p><p><b>Misconception 8: If a component changes, the physical vector changed.</b> A component is a projection on a chosen axis. Changing the axis can change the projection with no physical change.</p><p><b>Misconception 9: Magnitude is the sum of component magnitudes.</b> For orthogonal Cartesian components, magnitude is the square root of the sum of squares.</p><p><b>Misconception 10: The zero vector has a definite direction.</b> It has zero magnitude and no unique direction. Every component is zero on every basis.</p>",
    "heading": "Vectors and components",
    "major": true
   },
   {
    "body": "<p><b>Misconception 11: Vector subtraction points from the first vector to the second.</b> With common tails, <b><i>A</i></b><i>-</i><b><i>B</i></b> points from the head of <b><i>B</i></b> to the head of <b><i>A</i></b>.</p><p><b>Misconception 12: Two vectors may be added only if their arrows touch in the original drawing.</b> Free vectors may be translated parallel to themselves. Head-to-tail placement is a construction, not a new physical motion.</p><p><b>Misconception 13: Equal speed means equal velocity.</b> Velocity includes direction. A turn can leave speed unchanged while producing nonzero acceleration.</p><p><b>Misconception 14: The time derivative of components is always the complete vector derivative.</b> That is true for fixed Cartesian basis vectors. In a rotating basis, the basis vectors themselves have time derivatives.</p><p><b>Misconception 15: The vector equation</b> <i>m</i><b><i>a</i></b><i>=</i><b><i>F</i></b> <b>is only one equation.</b> It is a compact statement of three simultaneous component equations on any selected Cartesian axes.</p>",
    "heading": "Algebra and motion",
    "major": true
   },
   {
    "body": "<p><b>Misconception 16: A dot product produces another vector.</b> It produces a scalar. Directional information enters through the cosine of the angle.</p><p><b>Misconception 17: A zero dot product proves two vectors are perpendicular in every case.</b> That conclusion requires both vectors to be nonzero. The zero vector has zero dot product with every vector.</p><p><b>Misconception 18: Work equals force magnitude times path length in every motion.</b> For constant force and a displacement, work is the dot product. Only the component parallel to displacement contributes; for a varying force, a line integral is needed.</p><p><b>Misconception 19: Dot products are associative.</b> <b><i>A</i></b><i>·</i><b><i>B</i></b> is a scalar, so it cannot be dotted with <b><i>C</i></b> as though it were a vector.</p><p><b>Misconception 20: Projection on</b> <b><i>B</i></b> <b>is</b> <i>(</i><b><i>A</i></b><i>·</i><b><i>B</i></b><i>)</i><b><i>B</i>.</b> That expression depends on the length of <b><i>B</i></b> twice. Divide by <b><i>B</i></b><i>·</i><b><i>B</i></b>, or use a unit vector.</p>",
    "heading": "Scalar products",
    "major": true
   },
   {
    "body": "<ul><li>A symmetry is invariance under a specified operation.</li><li>A symmetry test must say what is transformed, what is held fixed, and which outcome is compared.</li><li>Physical laws can be symmetric even when particular states are not.</li><li>Translating a complete relevant apparatus tests whether laws privilege an absolute location.</li><li>For fixed parallel origins separated by <b><i>d</i></b>, <b><i>r</i></b><i>'=</i><b><i>r</i></b><i>-</i><b><i>d</i></b>.</li><li>Fixed translations leave displacement, velocity, acceleration, and parallel-axis force components unchanged.</li><li>A time-dependent origin changes velocity, and an accelerating origin changes acceleration.</li><li>For axes rotated counterclockwise by fixed <i>θ</i>, passive components obey <i>x'=xcosθ+ysinθ</i> and <i>y'=ycosθ-xsinθ</i>.</li><li>Rotations preserve lengths and dot products.</li><li>Force and acceleration transform in the same way, so <i>m</i><b><i>a</i></b><i>=</i><b><i>F</i></b> has the same form on rotated axes.</li><li>A continuously rotating frame is not equivalent to axes held at a new orientation.</li><li>A vector is characterized by the transformation law of its components.</li><li>Components depend on axes; the geometric vector does not.</li><li>Scalars such as mass, temperature, speed, kinetic energy, and work are invariant under spatial rotations.</li><li>Vectors add componentwise and geometrically head-to-tail.</li><li>Scalar multiplication changes vector magnitude and may reverse direction.</li><li>Subtraction is addition of the negative vector.</li><li>Velocity is <i>d</i><b><i>r</i></b><i>/dt</i>, and acceleration is <i>d</i><b><i>v</i></b><i>/dt</i>.</li><li>Newton's vector law represents three component equations and displays rotational invariance.</li><li>Acceleration can change speed, direction, or both.</li><li>Tangential acceleration is <i>dv/dt</i>; local normal acceleration is <i>v<sup>2</sup>/R</i>.</li><li>The dot product is both a component sum and <i>ABcosθ</i>.</li><li>A dot product extracts projections, tests orthogonality, and expresses work and kinetic energy.</li><li>Magnitudes, dot products, and separations provide coordinate-independent checks.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf r'=\\mathbf r-\\mathbf d</span><span class=\"fl-display\">\\Delta \\mathbf r'=\\Delta \\mathbf r,\\quad \\mathbf v'=\\mathbf v,\\quad \\mathbf a'=\\mathbf a</span><p>For a time-dependent origin:</p><span class=\"fl-display\">\\mathbf v'=\\mathbf v-\\dot{\\mathbf d},\\quad \\mathbf a'=\\mathbf a-\\ddot{\\mathbf d}</span>",
    "heading": "Fixed translation",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">x'=x\\cos\\theta+y\\sin\\theta</span><span class=\"fl-display\">y'=y\\cos\\theta-x\\sin\\theta</span><span class=\"fl-display\">Q(x,y)=(x',y'),\\quad Q^{\\mathrm T}Q=I</span>",
    "heading": "Passive rotation of axes in two dimensions",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf A=A_x\\hat{\\mathbf i}+A_y\\hat{\\mathbf j}+A_z\\hat{\\mathbf k}</span><span class=\"fl-display\">|\\mathbf A|=\\sqrt{A_x^2+A_y^2+A_z^2}</span><span class=\"fl-display\">\\mathbf A+\\mathbf B=(A_x+B_x,A_y+B_y,A_z+B_z)</span><span class=\"fl-display\">\\mathbf A-\\mathbf B=(A_x-B_x,A_y-B_y,A_z-B_z)</span><span class=\"fl-display\">\\alpha\\mathbf A=(\\alpha A_x,\\alpha A_y,\\alpha A_z)</span>",
    "heading": "Vector representation and algebra",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf v=\\frac{d\\mathbf r}{dt}</span><span class=\"fl-display\">\\mathbf a=\\frac{d\\mathbf v}{dt}=\\frac{d^2\\mathbf r}{dt^2}</span><span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=m\\mathbf a</span><span class=\"fl-display\">a_\\parallel=\\frac{dv}{dt},\\quad a_\\perp=\\frac{v^2}R</span>",
    "heading": "Motion and force",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf A\\cdot \\mathbf B=A_xB_x+A_yB_y+A_zB_z</span><span class=\"fl-display\">\\mathbf A\\cdot \\mathbf B=AB\\cos\\theta</span><span class=\"fl-display\">\\cos\\theta=\\frac{\\mathbf A\\cdot \\mathbf B}{AB}</span><span class=\"fl-display\">\\operatorname{proj}_{\\mathbf B}\\mathbf A=\\frac{\\mathbf A\\cdot \\mathbf B}{\\mathbf B\\cdot \\mathbf B}\\mathbf B</span><span class=\"fl-display\">K=\\frac12m\\mathbf v\\cdot \\mathbf v</span><span class=\"fl-display\">W=\\mathbf F\\cdot \\Delta \\mathbf r</span>",
    "heading": "Scalar product",
    "major": true
   },
   {
    "body": "<p><b>Acceleration vector</b> - time derivative of velocity, including changes in speed and direction.</p><p><b>Active transformation</b> - operation that changes the physical object or configuration while the reference axes remain fixed.</p><p><b>Associative law</b> - rule stating that grouping does not affect a vector sum.</p><p><b>Axial vector</b> - modern extension: a directed quantity with different reflection behavior from an ordinary polar vector.</p><p><b>Basis</b> - independent set of vectors used to represent components.</p><p><b>Component</b> - signed projection-like coefficient of a vector relative to a selected basis.</p><p><b>Commutative law</b> - rule stating that <b><i>A</i></b><i>+</i><b><i>B</i></b><i>=</i><b><i>B</i></b><i>+</i><b><i>A</i></b>, or that <b><i>A</i></b><i>·</i><b><i>B</i></b><i>=</i><b><i>B</i></b><i>·</i><b><i>A</i></b>.</p><p><b>Coordinate transformation</b> - mathematical rule relating component descriptions on different coordinate systems.</p><p><b>Displacement vector</b> - difference between final and initial position vectors.</p><p><b>Distributive law</b> - compatibility of addition and multiplication, such as <b><i>A</i></b><i>·(</i><b><i>B</i></b><i>+</i><b><i>C</i></b><i>)=</i><b><i>A</i></b><i>·</i><b><i>B</i></b><i>+</i><b><i>A</i></b><i>·</i><b><i>C</i></b>.</p><p><b>Dot product</b> - scalar product <b><i>A</i></b><i>·</i><b><i>B</i></b><i>=ABcosθ</i>.</p><p><b>Free vector</b> - vector whose arrow may be translated parallel to itself without changing the represented quantity.</p><p><b>Homogeneity of space</b> - absence of a preferred absolute location in the form of physical laws.</p><p><b>Inertial frame</b> - frame in which Newton's laws take their standard form without added inertial forces.</p><p><b>Invariant</b> - quantity or relation unchanged by the transformation being considered.</p><p><b>Magnitude</b> - nonnegative length of a vector.</p><p><b>Normal acceleration</b> - acceleration component perpendicular to velocity that changes its direction.</p><p><b>Orthogonal matrix</b> - matrix satisfying <i>Q<sup>T</sup>Q=I</i>, so it preserves lengths and dot products.</p><p><b>Passive transformation</b> - change in coordinate description of the same physical object or event.</p><p><b>Polar vector</b> - ordinary vector that transforms like spatial displacement.</p><p><b>Projection</b> - component or vector part of one vector along a specified direction.</p><p><b>Proper rotation</b> - orientation-preserving orthogonal transformation with determinant <i>+1</i>.</p><p><b>Relative position</b> - vector difference between two position vectors.</p><p><b>Rotation</b> - transformation changing orientation while preserving lengths and angles.</p><p><b>Scalar</b> - physical quantity unchanged under the spatial rotations being considered.</p><p><b>Scalar multiplication</b> - multiplication of every component of a vector by the same number.</p><p><b>State</b> - particular physical configuration and initial conditions to which laws apply.</p><p><b>Symmetry</b> - invariance under a stated transformation.</p><p><b>Tangential acceleration</b> - acceleration component along velocity, equal to the rate of change of speed.</p><p><b>Translation</b> - shift of position or origin by a displacement without changing orientation.</p><p><b>Unit vector</b> - dimensionless vector of magnitude one used to specify direction.</p><p><b>Vector</b> - physical or mathematical object whose components transform like displacement components under rotations.</p><p><b>Vector equation</b> - equality of vectors, equivalent to equality of all components on any basis.</p><p><b>Velocity vector</b> - time derivative of position.</p><p><b>Work</b> - for constant force and displacement, the scalar product <b><i>F</i></b><i>·Δ</i><b><i>r</i></b>.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
