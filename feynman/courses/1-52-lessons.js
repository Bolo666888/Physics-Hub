Feynman.add('1-52', 'lessons', [
 {
  "id": "1",
  "title": "Symmetry operations",
  "page": 6,
  "groups": [
   {
    "body": "<p>Let a state be represented by <i>S</i>, a law by an evolution or prediction rule <i>L</i>, and a transformation by <i>G</i>. The compact symmetry condition is</p><span class=\"fl-display\">L(GS)=G(L(S))</span><p>The two routes around this relation must agree: transform the state and then apply the law, or apply the law and then transform the prediction. This is more precise than saying that the transformed picture \"looks the same.\" A rotated scalene triangle does not occupy the same points, but a rotationally invariant law predicts the correspondingly rotated motion.</p><p>An <i>active</i> transformation changes the represented physical system relative to a fixed coordinate grid. A <i>passive</i> transformation relabels the same physical system with a new grid. For rotations and translations, the algebra of the two descriptions is closely related, but their verbal meanings differ. Many sign errors arise from sliding between them without warning.</p>",
    "heading": "What invariance means",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A free particle satisfies</p><span class=\"fl-display\">m\\frac{d^2\\mathbf r}{dt^2}=\\mathbf0</span><p>Test an active spatial translation <span class=\"fl-inline\">\\mathbf r'(t)=\\mathbf r(t)+\\mathbf a</span> for constant <span class=\"fl-inline\">\\mathbf a</span>.</p><p><b>Solution.</b> The constant shift has no time dependence. Differentiating twice gives</p><span class=\"fl-display\">\\frac{d^2\\mathbf r'}{dt^2}=\\frac{d^2\\mathbf r}{dt^2}+\\frac{d^2\\mathbf a}{dt^2}=\\frac{d^2\\mathbf r}{dt^2}</span><p>Consequently <span class=\"fl-inline\">m\\ddot{\\mathbf r}'=\\mathbf0</span> whenever the original trajectory obeys the free-particle law. The translated path has the same velocity and acceleration even though the particle occupies a different position at each instant.</p><p><b>Check.</b> The actual condition for preserving this equation is <span class=\"fl-inline\">\\ddot{\\mathbf a}=\\mathbf0</span>. A uniform drift <span class=\"fl-inline\">\\mathbf a(t)=\\mathbf a_0+\\mathbf u t</span> passes this test too. It changes the velocity by <span class=\"fl-inline\">\\mathbf u</span>, so it is a Galilean boost combined with a translation. Accelerated displacements fail the test.</p>",
    "heading": "Worked Example 1 - Translating a free trajectory",
    "kind": "example"
   },
   {
    "body": "<p>The chapter's list reaches far beyond geometric prettiness:</p><ul><li><b>Spatial translation:</b> <b><i>r</i></b> <i>maps to</i> <b><i>r</i></b> <i>+</i> <b><i>a</i></b>.</li><li><b>Time translation:</b> <i>t maps to t+τ</i>.</li><li><b>Proper rotation:</b> <b><i>r</i></b> <i>maps to R</i> <b><i>r</i></b>, with <i>R<sup>T</sup>R=I</i> and <i>det R=+1</i>.</li><li><b>Uniform-velocity change of frame:</b> Galilean in Newtonian mechanics and Lorentzian in relativity.</li><li><b>Time reversal:</b> ideally <i>t maps to -t</i>, accompanied by sign changes of velocities, momenta, and other time-odd quantities.</li><li><b>Spatial reflection or parity:</b> commonly <b><i>r</i></b> <i>maps to -</i> <b><i>r</i></b>, or an equivalent mirror reflection followed by a rotation.</li><li><b>Exchange of identical particles:</b> label <i>1→2</i> without changing observable predictions.</li><li><b>Global quantum phase:</b> <i>ψ maps to e<sup>iα</sup>ψ</i> for constant <i>α</i>.</li><li><b>Charge conjugation:</b> exchange particles with corresponding antiparticles and transform charged fields consistently.</li></ul><p>These operations do not all have the same mathematical character. Translations and rotations can be varied continuously from the identity. Reflection and particle-antiparticle interchange are discrete. Identical-particle exchange acts in label or configuration space. Quantum phase acts on complex state amplitudes rather than ordinary position. Calling all of them symmetries is useful precisely because the invariant-law test is broad enough to include them.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-52T-08-18.webp\" alt=\"Uniform shifts of space and time leave isolated experiments unchanged · experiment · here, now · same experiment · elsewhere, later · isolated laws do not depend on origin labels\"></button><figcaption>Translations, rotations, boosts, reflections, and time reversal act differently on a spacetime history while preserving selected laws.</figcaption></figure>",
    "heading": "A catalogue of operations",
    "major": true
   },
   {
    "body": "<p>If two operations are symmetries, their composition is also a symmetry. Each operation has an inverse, and doing nothing is the identity. These facts form the basic structure of a mathematical group. Order may matter: two rotations about different axes generally do not commute. Spatial translations commute with one another, while a rotation followed by a translation is not generally the same active operation as the translation followed by the rotation.</p><p>Group language prevents vague arguments. Instead of listing isolated coincidences, it asks how operations combine and how physical quantities transform as representations of the group. At this level, the practical message is simple: a transformation rule must remain consistent under repeated operations.</p>",
    "heading": "Composition, inverses, and group structure",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Reflect a vector first across one line in a plane and then across a second line through the same point. The second line is turned counterclockwise through <span class=\"fl-inline\">\\theta</span> from the first. Find the resulting transformation.</p><p><b>Solution.</b> Measure the starting angle <span class=\"fl-inline\">\\alpha</span> from the first line. Reflection in a line at angle <span class=\"fl-inline\">\\gamma</span> reverses the angle relative to that line, taking <span class=\"fl-inline\">\\alpha</span> to <span class=\"fl-inline\">\\gamma-(\\alpha-\\gamma)=2\\gamma-\\alpha</span>. Applying the two reflections gives</p><span class=\"fl-display\">\\alpha\\longmapsto-\\alpha\\longmapsto2\\theta+\\alpha.</span><p>The net rotation is <span class=\"fl-inline\">2\\theta</span> and the length is unchanged. Each reflection has determinant <span class=\"fl-inline\">-1</span> and the product has determinant <span class=\"fl-inline\">+1</span>, as expected for a proper rotation.</p><p><b>Check.</b> When the two lines coincide, <span class=\"fl-inline\">\\theta=0</span> and the vector returns to itself. Reversing the order for distinct axes gives an angle change of <span class=\"fl-inline\">-2\\theta</span>.</p>",
    "heading": "Worked Example 2 - Two reflections make a rotation",
    "kind": "example"
   },
   {
    "body": "<p>A circular orbit around a central mass is rotated through <i>37<sup>°</sup></i>. Does rotational invariance say the rotated orbit occupies the same points as the original?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>Rotational symmetry guarantees an allowed orbit when the initial data are rotated. For a circle of radius <span class=\"fl-inline\">R</span> in the plane <span class=\"fl-inline\">z=0</span> centered at the origin, a rotation about <span class=\"fl-inline\">z</span> shifts the starting phase by <span class=\"fl-inline\">37^\\circ</span> and preserves the circle. Now rotate about the diameter along <span class=\"fl-inline\">x</span>. One point on the circle transforms as</p><span class=\"fl-display\">(0,R,0)\\ \\longmapsto\\ (0,R\\cos37^\\circ,R\\sin37^\\circ).</span><p>Its distance from the center is unchanged, but it has left the original plane.</p><span class=\"fl-display\">|\\mathbf r'|=R,\\qquad z'=R\\sin37^\\circ\\simeq0.602R.</span><p>The central-force law permits both orbits even though the tilted circle covers a different set of positions.</p>"
   },
   {
    "body": "<p>An <b>exact symmetry</b> leaves the relevant fundamental description unchanged within its domain. An <b>approximate</b> <b>symmetry</b> becomes exact after small terms are neglected. A symmetry is <b>explicitly broken</b> when the law contains a term that fails the invariance test. It is <b>spontaneously broken</b> when the law is invariant but the realized low-energy state is not.</p><p>This classification is essential. A vertical laboratory is not rotationally symmetric because the local gravitational environment selects a direction, even though an isolated law of gravitation is rotationally invariant. A bar magnet selects a magnetization direction although the underlying material Hamiltonian may be rotationally invariant before a domain forms. Weak interactions explicitly violate parity. Strong proton-neutron interchange is approximate because electromagnetic effects and quark-mass differences distinguish the two.</p>",
    "heading": "Exact, approximate, and broken symmetry",
    "major": true
   }
  ]
 },
 {
  "id": "2",
  "title": "Symmetry in space and time",
  "page": 9,
  "groups": [
   {
    "body": "<p>Spatial-translation invariance expresses <i>homogeneity</i>: the same isolated experiment gives the same result after every part of it is moved by the same displacement. It does not claim that New York and empty interstellar space contain the same matter. The environmental state differs. The claim is that, after recreating the same local conditions, no absolute position appears in the law.</p><p>Time-translation invariance similarly says that the laws contain no privileged absolute date. A pendulum may slow tomorrow because its support changes, and radioactive material may contain fewer undecayed nuclei tomorrow because its state evolved. Those are not failures of the law. Repeat the same prepared state under the same external conditions and the rule is the same.</p><p>For a point-particle Lagrangian</p><span class=\"fl-display\">\\mathcal L(\\mathbf r,\\dot{\\mathbf r},t)=\\frac12 m\\dot{\\mathbf r}^2-V(\\mathbf r,t)</span><p>spatial homogeneity of an isolated free system means there is no dependence on absolute <b><i>r</i></b>. Time homogeneity means no explicit dependence on <i>t</i>. These absences later become momentum and energy conservation.</p>",
    "heading": "Homogeneity of space and time",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A torsion oscillator has period <i>T=2π√(I/κ)</i>. It is moved to another room, where the temperature changes the torsion constant from <i>κ</i> to <i>0.96κ</i>. Has spatial-translation symmetry failed?</p><p><b>Solution.</b> The new period is</p><span class=\"fl-display\">T'=2\\pi\\sqrt{\\frac I{0.96\\kappa}}=\\frac T{\\sqrt{0.96}}\\approx 1.021T</span><p>The oscillator's physical environment was not translated as an identical whole; its material parameter changed. Translation invariance predicts equality only for correspondingly translated preparations with the same local conditions.</p><p><b>Interpretation.</b> A change tied to temperature, fields, or boundaries is evidence about the state, not automatically about an absolute spatial coordinate.</p><p><b>Check.</b> Restoring the original <i>κ</i> restores the original prediction without modifying the dynamical law.</p>",
    "heading": "Worked Example 3 - Law versus environment",
    "kind": "example"
   },
   {
    "body": "<p>Rotational invariance expresses isotropy of isolated space. Under a proper rotation <i>R</i>, polar vectors transform as <b><i>v</i></b> <i>'=R</i> <b><i>v</i></b>. Dot products are unchanged because</p><span class=\"fl-display\">\\mathbf a'\\cdot \\mathbf b'=\\mathbf a^TR^TR\\mathbf b=\\mathbf a\\cdot \\mathbf b</span><p>Therefore a central potential <i>V(|</i> <b><i>r</i></b> <i>|)</i> is rotationally invariant. A term such as <i>V=λ z</i> is not invariant under arbitrary rotations, but that does not show a fundamental anisotropy if <i>z</i> is shorthand for coupling to an external vector, such as <i>λ</i> <span class=\"fl-inline\">\\hat{\\mathbf{g}}</span><i>·</i> <b><i>r</i></b>. Rotating only the apparatus relative to the unrotated environment is physically different from rotating the entire closed system.</p>",
    "heading": "Rotations and isotropy",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two spinless particles interact through a scalar potential of their separation <span class=\"fl-inline\">\\mathbf r=\\mathbf r_1-\\mathbf r_2</span>. What dependence does rotational invariance allow in the absence of external fields?</p><p><b>Solution.</b> A candidate must satisfy <span class=\"fl-inline\">V(R\\mathbf r)=V(\\mathbf r)</span> for every proper rotation <span class=\"fl-inline\">R</span>. Orthogonality gives</p><span class=\"fl-display\">|R\\mathbf r|^2=\\mathbf r^{\\mathsf T}R^{\\mathsf T}R\\mathbf r=r^2.</span><p>Every vector with this length is reachable by a rotation. Thus the potential is constant over each sphere and may be written</p><span class=\"fl-display\">V(\\mathbf r)=F(r)</span><p><b>Interpretation.</b> Symmetry leaves <span class=\"fl-inline\">F</span> undetermined. For a differentiable potential at <span class=\"fl-inline\">r&gt;0</span> the force on the first particle is <span class=\"fl-inline\">-F'(r)\\hat{\\mathbf r}</span>. Its line of action passes through the second particle.</p><p><b>Check.</b> A term proportional to <span class=\"fl-inline\">x</span> changes sign under a half-turn around the <span class=\"fl-inline\">z</span>-axis. It would require extra directional information absent from the stated system.</p>",
    "heading": "Worked Example 4 - Constraining a scalar interaction",
    "kind": "example"
   },
   {
    "body": "<p>The equivalence of inertial frames is a spacetime symmetry. Newtonian mechanics uses Galilean transformations,</p><span class=\"fl-display\">\\mathbf r'=\\mathbf r-\\mathbf u t,\\quad  t'=t</span><p>while special relativity uses Lorentz transformations that mix space and time and preserve</p><span class=\"fl-display\">c^2\\Delta t^2-|\\Delta\\mathbf r|^2</span><p>The structural lesson matters more here than the coordinate formulas: a boost changes measured energies, momenta, electric fields, and magnetic fields, but invariant laws connect the transformed quantities in a consistent way. \"Same law\" does not mean \"same components.\"</p>",
    "heading": "Uniform motion and Lorentz symmetry",
    "major": true
   },
   {
    "body": "<p>Changing every length by the same factor is not a general symmetry of familiar physics. A geometrically similar animal enlarged by factor <i>λ</i> has mass scaling approximately as <i>λ<sup>3</sup></i>, while the cross-sectional area supporting its weight scales as <i>λ<sup>2</sup></i>. Stress therefore scales as <i>λ</i>. This square-cube mismatch is why one cannot enlarge a living organism or building without changing its structural design.</p><p>Uniform rotation of a frame is also not equivalent to uniform translation. A rotating frame detects centrifugal and Coriolis effects. Unlike a constant-velocity inertial frame, it has measurable angular velocity and centripetal acceleration relative to inertial structure.</p>",
    "heading": "Transformations that are not symmetries",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A model column is enlarged in all dimensions by a factor of <i>5</i> without changing material or shape. How do its weight and load-bearing area scale, and how does compressive stress change?</p><p><b>Solution.</b> Volume and weight scale as <i>5<sup>3</sup>=125</i>. Cross-sectional area scales as <i>5<sup>2</sup>=25</i>. Thus</p><span class=\"fl-display\">\\frac{\\sigma '}{\\sigma }=\\frac{125}{25}=5</span><p><b>Interpretation.</b> The enlarged copy experiences five times the stress. Geometric similarity is not dynamical equivalence under gravity.</p><p><b>Check.</b> The result is dimensionless and agrees with the general <i>σ ∝ λ</i> scaling.</p>",
    "heading": "Worked Example 5 - Scale is physically detectable",
    "kind": "example"
   },
   {
    "body": "<p>Under ideal time reversal, positions are even and velocities are odd:</p><span class=\"fl-display\">\\mathbf r(t)\\mapsto\\mathbf r'(t)=\\mathbf r(-t),\\quad \\mathbf v'(t)=-\\mathbf v(-t)</span><p>Accelerations are even. Newton's equation in a conservative potential is therefore time-reversal invariant. Friction written phenomenologically as <b><i>F</i></b> <i>=-b</i> <b><i>v</i></b> is not invariant if the environment is omitted. At a microscopic level, the lost mechanical energy entered enormous numbers of environmental degrees of freedom. Reversing the complete microstate would require reversing those motions and correlations too.</p><p>Electromagnetic time reversal needs field rules: the electric field is time-even while the magnetic field is time-odd in the standard transformation. One cannot test time reversal by replacing <i>t</i> with <i>-t</i> in only one symbol while leaving velocities, currents, spins, and magnetic fields untouched.</p><p>These examples must not be promoted into a claim that every fundamental interaction is time-reversal invariant. Weak-interaction experiments exhibit genuine <i>T</i> violation. Under the standard assumptions for which CPT symmetry holds, observed CP violation also requires compensating <i>T</i> violation. Ordinary macroscopic irreversibility from uncontrolled environmental degrees of freedom and fundamental <i>T</i> violation are therefore distinct phenomena and require different experimental tests.</p>",
    "heading": "Time reversal: a careful transformation",
    "major": true
   },
   {
    "body": "<p>A movie of two ideal billiard balls undergoing an elastic collision is run backward and still obeys mechanics. A movie of a cup shattering looks implausible backward. Does the second observation prove that microscopic laws lack time-reversal symmetry?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Not by itself. The backward shattering movie would require an extraordinarily coordinated initial state of fragments, air, sound, and thermal motions. Time-reversal invariance of microscopic equations does not make high-entropy boundary conditions as common as low-entropy ones.</p>"
   },
   {
    "heading": "Self-check · Can a directional term be a scalar?",
    "kind": "check",
    "body": "<p>A particle has potential <span class=\"fl-inline\">V=-\\mathbf f\\cdot\\mathbf r</span> in a constant nonzero force field. Does a rotation of the particle preserve the potential? What if the field source is rotated as well?</p>",
    "answer": "<p>Start with <span class=\"fl-inline\">\\mathbf r</span> parallel to <span class=\"fl-inline\">\\mathbf f</span>. Rotating the particle through <span class=\"fl-inline\">90^\\circ</span> so it lies perpendicular to the fixed field changes <span class=\"fl-inline\">V</span> from <span class=\"fl-inline\">-fr</span> to zero. Rotate the full apparatus and the potential is unchanged since</p><span class=\"fl-display\">-(R\\mathbf f)\\cdot(R\\mathbf r)=-\\mathbf f\\cdot\\mathbf r.</span><p>A scalar dependence on two vectors allows the environment to distinguish directions for one subsystem.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Symmetry and conservation laws",
  "page": 12,
  "groups": [
   {
    "body": "<p>A continuous symmetry has a parameter that can be made arbitrarily small: translation by <i>ε</i>, rotation by a small angle <i>ε</i>, or phase multiplication by <i>e<sup>iε</sup></i>. Noether's theorem states, broadly, that each differentiable continuous symmetry of the action supplies a conserved current or quantity. The theorem is deeper and more general than the following mechanical derivation, but a cyclic coordinate shows the logic.</p><p>For generalized coordinates <i>q<sub>i</sub></i>, the Euler-Lagrange equation is</p><span class=\"fl-display\">\\frac d{dt}\\left(\\frac{\\partial \\mathcal L}{\\partial \\dot q_i}\\right)-\\frac{\\partial \\mathcal L}{\\partial  q_i}=0</span><p>If the Lagrangian is unchanged by shifts of <i>q<sub>j</sub></i>, then <i>∂L/∂ q<sub>j</sub>=0</i>. Consequently,</p><span class=\"fl-display\">\\frac d{dt}\\left(\\frac{\\partial \\mathcal L}{\\partial \\dot q_j}\\right)=0</span><p>The conjugate momentum <span class=\"fl-inline\">p_j=\\partial L/\\partial\\dot q_j</span> is conserved. Symmetry makes a coordinate absent; the associated momentum cannot change.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-52T-13-25.webp\" alt=\"Continuous symmetries are paired with conserved quantities · time shifts · symmetry · energy · conserved · space shifts · symmetry · momentum · conserved · rotations · symmetry · angular momentum · conserved\"></button><figcaption>Space, time, and rotational symmetries correspond to momentum, energy, and angular momentum.</figcaption></figure>",
    "heading": "The continuous-symmetry idea",
    "major": true
   },
   {
    "body": "<p>For <i>N</i> particles with an interaction depending only on separations,</p><span class=\"fl-display\">\\mathcal L=\\sum_i\\frac12 m_i\\dot{\\mathbf r}_i^2-V(\\{\\mathbf r_i-\\mathbf r_j\\})</span><p>a common translation <b><i>r</i></b><i><sub>i</sub> maps to</i> <b><i>r</i></b><i><sub>i</sub>+</i> <b><i>ε</i></b> leaves all separations unchanged. The conserved Noether quantity is total momentum,</p><span class=\"fl-display\">\\mathbf P=\\sum_i m_i\\dot{\\mathbf r}_i</span><p>This reframes Newton's third-law ledger. Pairwise force cancellation is one route in simple particle models; translation symmetry remains meaningful in field theories where momentum can reside in fields.</p>",
    "heading": "Space translations and momentum",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two masses on a line interact through <span class=\"fl-inline\">V(x_1-x_2)</span>. Define</p><span class=\"fl-display\">X=\\frac{m_1x_1+m_2x_2}{m_1+m_2},\\quad  r=x_1-x_2</span><p>Why is the momentum conjugate to <span class=\"fl-inline\">X</span> conserved?</p><p><b>Solution.</b> Write <span class=\"fl-inline\">M=m_1+m_2</span>. Solving for the two original coordinates gives</p><span class=\"fl-display\">x_1=X+\\frac{m_2}{M}r,\\qquad x_2=X-\\frac{m_1}{M}r.</span><p>Substitute their velocities into <span class=\"fl-inline\">T=\\tfrac12m_1\\dot x_1^2+\\tfrac12m_2\\dot x_2^2</span>. The mixed terms cancel since both have coefficient <span class=\"fl-inline\">m_1m_2/M</span> with opposite signs. The coefficient of <span class=\"fl-inline\">\\dot r^2/2</span> reduces to the reduced mass <span class=\"fl-inline\">\\mu=m_1m_2/M</span>. Thus</p><span class=\"fl-display\">\\mathcal L=\\frac12 M\\dot X^2+\\frac12\\mu \\dot r^2-V(r)</span><p>A common translation changes <span class=\"fl-inline\">X</span> but leaves <span class=\"fl-inline\">r</span> fixed. The coordinate <span class=\"fl-inline\">X</span> is absent from <span class=\"fl-inline\">\\mathcal L</span>, so <span class=\"fl-inline\">\\dot p_X=\\partial\\mathcal L/\\partial X=0</span> with</p><span class=\"fl-display\">p_X=\\frac{\\partial \\mathcal L}{\\partial \\dot X}=M\\dot X</span><p><b>Check.</b> Differentiating the definition of <span class=\"fl-inline\">X</span> gives <span class=\"fl-inline\">M\\dot X=m_1\\dot x_1+m_2\\dot x_2</span>. The conserved quantity is precisely the total momentum.</p>",
    "heading": "Worked Example 6 - A cyclic center coordinate",
    "kind": "example"
   },
   {
    "body": "<p>If the Lagrangian has no explicit time dependence, the conserved quantity is</p><span class=\"fl-display\">E=\\sum_i\\dot q_i\\frac{\\partial \\mathcal L}{\\partial \\dot q_i}-\\mathcal L</span><p>For ordinary particles in a time-independent potential, this becomes kinetic plus potential energy. Explicitly driving a system with a time-dependent external parameter can change its energy; the larger system including the drive still has an energy ledger if its laws are time-translation invariant.</p>",
    "heading": "Time translations and energy",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For</p><span class=\"fl-display\">\\mathcal L=\\frac12 m\\dot x^2-\\frac12 kx^2</span><p>construct the conserved energy.</p><p><b>Solution.</b> The conjugate momentum is <span class=\"fl-inline\">p=m\\dot x</span>. Therefore</p><span class=\"fl-display\">E=\\dot x p-\\mathcal L=m\\dot x^2-\\left(\\frac12 m\\dot x^2-\\frac12 kx^2\\right)=\\frac12 m\\dot x^2+\\frac12 kx^2</span><p>There is no explicit <i>t</i> in <i>L</i>, so <i>dE/dt=0</i> along the motion.</p><p><b>Check.</b> Direct differentiation gives <span class=\"fl-inline\">dE/dt=\\dot x(m\\ddot x+kx)=0</span> by the equation of motion.</p>",
    "heading": "Worked Example 7 - Energy from time homogeneity",
    "kind": "example"
   },
   {
    "body": "<p>An infinitesimal rotation by vector angle <b><i>ε</i></b> changes position by</p><span class=\"fl-display\">\\delta \\mathbf r_i=\\boldsymbol\\varepsilon\\times\\mathbf r_i</span><p>Rotational invariance of the action yields conservation of total angular momentum,</p><span class=\"fl-display\">\\mathbf J=\\sum_i\\mathbf r_i\\times\\mathbf p_i</span><p>for spinless particles, with intrinsic spin and field contributions added in more complete theories. If only rotations about one axis are symmetries, only the corresponding component is guaranteed conserved.</p>",
    "heading": "Rotations and angular momentum",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A particle moves in an axisymmetric potential <span class=\"fl-inline\">V(\\rho,z)</span>, where <span class=\"fl-inline\">\\rho=\\sqrt{x^2+y^2}</span>. Which component of angular momentum is conserved?</p><p><b>Solution.</b> In cylindrical coordinates,</p><span class=\"fl-display\">T=\\tfrac12m(\\dot\\rho^2+\\rho^2\\dot\\phi^2+\\dot z^2).</span><p>Neither <span class=\"fl-inline\">T</span> nor <span class=\"fl-inline\">V</span> depends explicitly on <span class=\"fl-inline\">\\phi</span>. Differentiating with respect to <span class=\"fl-inline\">\\dot\\phi</span> gives</p><span class=\"fl-display\">p_\\phi =m\\rho ^2\\dot\\phi=L_z</span><p>Since <span class=\"fl-inline\">\\dot p_\\phi=\\partial\\mathcal L/\\partial\\phi=0</span>, <span class=\"fl-inline\">L_z</span> stays constant. A rotation that tilts the axis can change the potential, so the symmetry alone puts no corresponding restriction on <span class=\"fl-inline\">L_x</span> or <span class=\"fl-inline\">L_y</span>.</p><p><b>Check.</b> Full spherical symmetry <span class=\"fl-inline\">V=V(\\sqrt{\\rho^2+z^2})</span> would allow the same argument about every axis.</p>",
    "heading": "Worked Example 8 - Partial rotational symmetry",
    "kind": "example"
   },
   {
    "body": "<p>In quantum field descriptions, a global phase transformation can be continuous:</p><span class=\"fl-display\">\\psi(x)\\mapsto e^{i\\alpha }\\psi(x)</span><p>where <i>α</i> is constant throughout spacetime. If the action is invariant, Noether's theorem supplies a conserved charge. A <i>local</i> phase change <i>α(x)</i> is a stronger demand; maintaining it leads to gauge fields and interactions. Global-phase invariance and local gauge redundancy should not be treated as interchangeable slogans, but the chapter's insight that phase symmetry connects to charge is foundational.</p>",
    "heading": "Global phase and charge",
    "major": true
   },
   {
    "body": "<p>The familiar map is</p><div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Continuous symmetry</b></th><th><b>Conserved quantity</b></th></tr><tr><th>Spatial translation</th><td>Linear momentum</td></tr><tr><th>Time translation</th><td>Energy</td></tr><tr><th>Rotation</th><td>Angular momentum</td></tr><tr><th>Global internal phase</th><td>Associated charge</td></tr></table></div><p>Conservation does not mean that each subsystem keeps its own quantity. Momentum can flow between matter and fields; energy can cross a boundary; angular momentum can enter radiation. The statement applies to a sufficiently closed system and includes every carrier.</p><p>Discrete symmetries such as parity do not generate an infinitesimal parameter in the same way. They can still produce selection rules and quantum numbers, but one should not casually attach an ordinary Noether current to a two-valued operation.</p>",
    "heading": "What the correspondence does and does not say",
    "major": true
   },
   {
    "body": "<p>A satellite experiences torque from Earth's nonspherical mass distribution, so its orbital angular momentum changes. Does this contradict rotational symmetry?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The satellite alone is not closed, and the external gravitational environment is not spherically symmetric. Total angular momentum of the enlarged isolated system, including Earth and relevant fields, is the appropriate conserved quantity under overall rotational invariance.</p>"
   },
   {
    "heading": "Self-check · A potential with a preferred axis",
    "kind": "check",
    "body": "<p>Let <span class=\"fl-inline\">V=mgz</span> and at one instant let the particle lie at <span class=\"fl-inline\">(a,0,0)</span>. Which components of <span class=\"fl-inline\">\\dot{\\mathbf L}</span> vanish at that instant? Which component must vanish at every position?</p>",
    "answer": "<p>The force is <span class=\"fl-inline\">(0,0,-mg)</span>. At <span class=\"fl-inline\">(a,0,0)</span> the torque is <span class=\"fl-inline\">(0,amg,0)</span>, so <span class=\"fl-inline\">\\dot L_x</span> and <span class=\"fl-inline\">\\dot L_z</span> vanish at that instant. At a general point,</p><span class=\"fl-display\">\\dot{\\mathbf L}=\\mathbf r\\times\\mathbf F=(-mgy,mgx,0).</span><p>Only <span class=\"fl-inline\">\\dot L_z</span> is identically zero. The vanishing of <span class=\"fl-inline\">\\dot L_x</span> at <span class=\"fl-inline\">y=0</span> was a property of the chosen point.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Mirror reflections",
  "page": 17,
  "groups": [
   {
    "body": "<p>A mirror operation reverses orientation. Full spatial inversion is conveniently written</p><span class=\"fl-display\">P\\colon\\mathbf r\\mapsto-\\mathbf r</span><p>A single-plane mirror reflection differs from full inversion by a proper rotation, so a rotationally invariant law treats the two as equivalent tests of handedness. The crucial procedure is to transform the complete physical arrangement, including currents, velocities, spins, detector locations, and initial conditions. Merely reading an equation in a mirror or negating one coordinate is not enough.</p><p>A mirror-asymmetric <i>state</i> does not imply mirror-asymmetric <i>laws</i>. A spiral galaxy, a right-handed screw, a human heart, and the geography of a continent all have handed structure. Their mirror images may not occur nearby because of historical formation, boundary conditions, or biological inheritance. The symmetry question is whether a correspondingly mirrored preparation would be allowed and would follow the correspondingly mirrored history.</p>",
    "heading": "Reflecting a law is not reflecting a photograph",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A solute obeys</p><span class=\"fl-display\">\\frac{\\partial  n}{\\partial  t}=D\\nabla^2n</span><p>Initially all the solute is in the right half of a symmetric box. Does the asymmetric concentration imply a failure of reflection symmetry in the law?</p><p><b>Solution.</b> Define <span class=\"fl-inline\">n'(\\mathbf r,t)=n(-\\mathbf r,t)</span>. The first derivative in <span class=\"fl-inline\">x</span> carries a minus sign from the chain rule, but the second brings in another minus sign. The same holds for <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span>, so</p><span class=\"fl-display\">\\nabla^2n'(\\mathbf r,t)=(\\nabla^2n)(-\\mathbf r,t)</span><p>The time derivative only changes its point of evaluation. Hence <span class=\"fl-inline\">\\partial_t n'=D\\nabla^2n'</span>. The initial profile is now in the left half. The reflected solution satisfies the same law with the reflected boundary data.</p><p><b>Check.</b> If a fixed fan also drives the fluid along <span class=\"fl-inline\">+x</span>, the transport equation contains a term <span class=\"fl-inline\">u\\partial_x n</span>. This term changes sign when the profile alone is inverted. The full reflected experiment must also reverse the fan velocity, restoring the sign of their product.</p>",
    "heading": "Worked Example 9 - Asymmetric initial data under a symmetric law",
    "kind": "example"
   },
   {
    "body": "<p>An object is <i>chiral</i> if it cannot be superposed on its mirror image by proper rotations and translations. Left and right hands are the familiar example. Many molecules occur as enantiomers, mirror-related structures with the same ordinary electromagnetic energy in an ideal parity-symmetric approximation but different interactions with other chiral matter. A solution of one enantiomer can rotate the plane of polarized light in the opposite sense from the other.</p><p>Optical activity does not by itself provide an absolute definition of right and left. Saying that a sample rotates polarization clockwise presupposes a viewing direction and a convention. If all of the apparatus and material were mirrored, parity-conserving electromagnetism would produce the mirrored result. A local collection of biological molecules may strongly favor one handedness because life descended from a particular history; that is evidence of a chiral state, not on its own a demonstration that the underlying electromagnetic law distinguishes left from right.</p>",
    "heading": "Chirality and optical activity",
    "major": true
   },
   {
    "body": "<p>Every screw in a laboratory is right-handed. Can a distant civilization infer which handedness the laboratory calls “right” by voice instructions alone, without a shared handed object or a parity-violating experiment? Test whether the signed volume of three ordered directions removes the ambiguity.</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>Write the signed volume as <span class=\"fl-inline\">V=\\mathbf a\\cdot(\\mathbf b\\times\\mathbf c)</span>. Under a mirror transformation <span class=\"fl-inline\">M</span>, the three polar vectors transform together. The signed volume becomes</p><span class=\"fl-display\">V'=\\det(M)V=-V.</span><p>All lengths and angles remain unchanged. Assigning a sign to the volume already requires an orientation convention, just as choosing which way to wind a screw does. With parity-even instructions alone, the distant builders can construct the mirror image of the whole experiment and satisfy the same instructions. A shared handed sample or a parity-violating experiment can distinguish the two choices.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Polar and axial vectors",
  "page": 18,
  "groups": [
   {
    "body": "<p>Under any orthogonal transformation <i>R</i>, a polar vector transforms as</p><span class=\"fl-display\">\\mathbf v'=R\\mathbf v</span><p>For a proper rotation, <i>det R=+1</i>. For a reflection or inversion, <i>det R=-1</i>. An axial vector, also called a pseudovector, transforms as</p><span class=\"fl-display\">\\mathbf a'=(\\det R)R\\mathbf a</span><p>Therefore polar and axial vectors behave identically under proper rotations but differently under orientation reversal. Under full inversion <i>R=-I</i>, a polar vector changes sign, while an axial vector does not:</p><span class=\"fl-display\">\\mathbf v\\mapsto-\\mathbf v,\\quad \\mathbf a\\mapsto\\mathbf a</span><p>Position, displacement, velocity, momentum, electric field, and ordinary force are polar vectors. Angular velocity, orbital angular momentum, spin, torque, and magnetic field are axial vectors. The labels do not state whether a quantity is \"real\"; they state its transformation law.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-52T-19-14.webp\" alt=\"Polar and axial vectors transform differently under reflection · polar reverses axial does not\"></button><figcaption>A mirror reverses a polar displacement but gives an axial rotation vector the extra orientation sign associated with a cross product.</figcaption></figure>",
    "heading": "Transformation rules",
    "major": true
   },
   {
    "body": "<p>Angular momentum is</p><span class=\"fl-display\">\\mathbf L=\\mathbf r\\times\\mathbf p</span><p>Under an orthogonal transformation,</p><span class=\"fl-display\">(R\\mathbf r)\\times(R\\mathbf p)=(\\det R)R(\\mathbf r\\times\\mathbf p)</span><p>The determinant factor is the signature of an axial vector. Geometrically, a cross product represents an oriented plane. In three dimensions we encode that plane with a normal direction chosen by a handed coordinate convention. The extra sign remembers orientation.</p><p>The Lorentz magnetic force illustrates the bookkeeping:</p><span class=\"fl-display\">\\mathbf F=q\\mathbf v\\times\\mathbf B</span><p>Because <b><i>F</i></b> and <b><i>v</i></b> are polar, <b><i>B</i></b> must be axial for the equation to remain valid under reflection. A mirror apparatus has reversed current geometry and correspondingly transformed magnetic field; holding the original field fixed while mirroring only the particle trajectory is not the parity operation on the full experiment.</p>",
    "heading": "Why cross products are axial",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Classify <span class=\"fl-inline\">\\mathbf r\\cdot\\mathbf p</span>, <span class=\"fl-inline\">\\mathbf L\\cdot\\mathbf S</span>, <span class=\"fl-inline\">\\mathbf S\\cdot\\mathbf p</span> and <span class=\"fl-inline\">\\mathbf r\\cdot(\\mathbf p\\times\\mathbf q)</span> under full spatial inversion. Take <span class=\"fl-inline\">\\mathbf r,\\mathbf p,\\mathbf q</span> to be polar vectors and <span class=\"fl-inline\">\\mathbf L,\\mathbf S</span> to be axial vectors.</p><p><b>Solution.</b> Invert the individual vectors before taking products. The two polar vectors in the first dot product change sign together. Neither axial vector in the second changes sign. Thus both products are even.</p><span class=\"fl-display\">(-\\mathbf r)\\cdot(-\\mathbf p)=\\mathbf r\\cdot\\mathbf p,</span><span class=\"fl-display\">\\mathbf L'\\cdot\\mathbf S'=\\mathbf L\\cdot\\mathbf S.</span><p>The spin–momentum product contains just one polar vector. It is a pseudoscalar, meaning that it changes sign under inversion while remaining invariant under proper rotations.</p><span class=\"fl-display\">\\mathbf S'\\cdot\\mathbf p'=-\\mathbf S\\cdot\\mathbf p.</span><p>For the triple product, the two signs inside the cross product cancel. The remaining polar vector contributes one minus sign.</p><span class=\"fl-display\">(-\\mathbf r)\\cdot[(-\\mathbf p)\\times(-\\mathbf q)]</span><span class=\"fl-display\">=-\\mathbf r\\cdot(\\mathbf p\\times\\mathbf q).</span><p>The triple product measures a signed volume. Inversion reverses its orientation while preserving its magnitude. All four expressions are invariant under proper rotations. Rotational symmetry alone cannot require the two odd products to average to zero.</p><p><b>Experimental check.</b> In a parity-symmetric sample with symmetric detection, mirrored events have equal weights and opposite pseudoscalars. A nonzero mean calls for a check of the prepared state and detector acceptance before attributing the asymmetry to the interaction.</p>",
    "heading": "Worked Example 10 - Classifying products by parity",
    "kind": "example"
   },
   {
    "body": "<p>Assign parity signs <i>s<sub>P</sub>=-1</i> to polar vectors and <i>s<sub>A</sub>=+1</i> to axial vectors under full inversion. Products multiply their signs. This yields:</p><div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Combination</b></th><th><b>Type under inversion</b></th></tr><tr><th>polar <i>·</i> polar</th><td>even scalar</td></tr><tr><th>axial <i>·</i> axial</th><td>even scalar</td></tr><tr><th>polar <i>·</i> axial</th><td>odd pseudoscalar</td></tr><tr><th>polar <i>×</i> polar</th><td>axial vector</td></tr><tr><th>polar <i>×</i> axial</th><td>polar vector</td></tr><tr><th>axial <i>×</i> axial</th><td>axial vector</td></tr></table></div><p>The last row can surprise. The general determinant rule, not memorized hand gestures, is the safe guide. In equations with the Levi-Civita symbol <i>ε<sub>ijk</sub></i>, remember that the symbol itself encodes orientation and changes sign under an improper coordinate transformation when treated consistently.</p>",
    "heading": "A compact parity algebra",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Consider the proposed force law</p><span class=\"fl-display\">\\mathbf F=\\alpha \\mathbf r+\\beta \\mathbf L</span><p>Let <span class=\"fl-inline\">\\alpha</span> and <span class=\"fl-inline\">\\beta</span> be ordinary parity-even scalars. Can both terms occur in a parity-invariant law for a polar force?</p><p><b>Solution.</b> Invert the physical configuration. Position reverses but angular momentum keeps its sign. Applying the proposed law to the inverted configuration gives</p><span class=\"fl-display\">\\mathbf F'=-\\alpha\\mathbf r+\\beta\\mathbf L.</span><p>A polar force must instead satisfy <span class=\"fl-inline\">\\mathbf F'=-\\mathbf F</span>. Subtracting the required value from the prediction gives</p><span class=\"fl-display\">\\mathbf F'+\\mathbf F=2\\beta\\mathbf L.</span><p>For arbitrary angular momentum, this vanishes only if <span class=\"fl-inline\">\\beta=0</span>. A configuration with <span class=\"fl-inline\">\\mathbf L=\\mathbf0</span> would miss the problem. If the coefficient were itself a pseudoscalar, its extra sign would allow the second term. Proper rotations alone would permit both terms even with ordinary scalar coefficients.</p>",
    "heading": "Worked Example 11 - Testing a proposed force law",
    "kind": "example"
   },
   {
    "body": "<p>A mirror flips <span class=\"fl-inline\">x</span> and leaves <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> unchanged. A particle at <span class=\"fl-inline\">(a,0,0)</span> carries momentum <span class=\"fl-inline\">(0,p,0)</span>. Predict the reflected angular momentum by reflecting the particle first. Would treating angular momentum like an ordinary displacement give the same answer?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The reflected position is <span class=\"fl-inline\">(-a,0,0)</span> and the momentum is unchanged. Their cross product points along negative <span class=\"fl-inline\">z</span>, with <span class=\"fl-inline\">L'_z=-ap</span>. A displacement along <span class=\"fl-inline\">z</span> would have kept its sign. This extra sign is the determinant of the reflection in the transformation rule for an axial vector.</p><span class=\"fl-display\">\\mathbf L'=(\\det R)R\\mathbf L=-R\\mathbf L.</span>"
   },
   {
    "heading": "Self-check · A false handedness signal",
    "kind": "check",
    "body": "<p>In a parity-symmetric sample the triple product takes values <span class=\"fl-inline\">+V</span> and <span class=\"fl-inline\">-V</span> equally often, with <span class=\"fl-inline\">V&gt;0</span>. A detector records <span class=\"fl-inline\">90\\%</span> of the positive events and <span class=\"fl-inline\">60\\%</span> of the negative events. Find the observed mean. What mean do you get after correcting the two counts for efficiency?</p>",
    "answer": "<p>For every <span class=\"fl-inline\">100</span> events of each sign, expect <span class=\"fl-inline\">90</span> positive and <span class=\"fl-inline\">60</span> negative detections. Normalize by the number actually recorded.</p><span class=\"fl-display\">\\langle T\\rangle_{\\rm obs}=\\frac{90V-60V}{90+60}=0.20V.</span><p>Dividing by the efficiencies recovers <span class=\"fl-inline\">90/0.90=100</span> and <span class=\"fl-inline\">60/0.60=100</span>. The corrected mean is zero. An asymmetry in event selection can generate a nonzero observed mean for a parity-odd quantity.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Which hand is right?",
  "page": 21,
  "groups": [
   {
    "body": "<p>Physics definitions should be operational: they should specify a procedure whose outcome can be checked. A distant observer can be told an absolute scale by reference to a reproducible physical wavelength or atomic transition, because scale transformations are not exact symmetries of nature. Handedness is different. If every communicated construction relies only on parity-even laws, the observer may mirror the construction and obtain equally valid results.</p><p>Imagine giving instructions by a channel that cannot transmit a physical object, polarized beam, or image. Geometry can define perpendicularity, angles, and cyclic order, but the two possible orientations remain related by reflection. A right-hand rule simply chooses one. Magnetism does not solve the problem by itself: the naming of north and south can also be mirrored, and parity-even electromagnetic experiments contain the needed orientation signs in pairs.</p><p>The logical statement is strong: if all usable laws and prepared standards are parity symmetric, no finite verbal algorithm can distinguish the two members of a mirror pair. A parity-violating interaction changes that conclusion because it supplies a reproducible pseudoscalar correlation.</p>",
    "heading": "Operational definitions and the distant-observer problem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A proposed instruction says to wind a coil in a right-handed sense relative to its current, then label the end from which field lines emerge as north. Can this teach a distant laboratory which hand is right?</p><p><b>Solution.</b> The instruction already requires a choice of handedness. One can see why the magnetic force supplies no extra test by following a complete spatial inversion. The velocity is a polar vector, the magnetic field is axial and electric charge is unchanged. Thus</p><span class=\"fl-display\">\\mathbf v\\to-\\mathbf v,\\qquad \\mathbf B\\to\\mathbf B,</span><span class=\"fl-display\">q\\mathbf v\\times\\mathbf B\\to-q\\mathbf v\\times\\mathbf B.</span><p>The force reverses exactly as a polar force should. The inverted apparatus follows the same law. A geographical pole can supply a shared direction to observers on Earth, but naming a direction alone cannot define a universal orientation. A shared chiral sample or a specified parity-violating experiment supplies the missing physical reference.</p>",
    "heading": "Worked Example 12 - Why a magnetic recipe is insufficient",
    "kind": "example"
   },
   {
    "body": "<p>If a right-handed glove is physically transported, the ambiguity disappears because the glove is a shared chiral standard. Circularly polarized light can also carry handedness when its propagation direction and polarization rotation are specified as a physical signal. The thought experiment removes such samples to isolate a question about the laws themselves. Once weak parity violation is known, even a purely verbal protocol can instruct the distant observer to reproduce a particular decay correlation and attach the words left and right to it.</p>",
    "heading": "The distinction between sending a sample and describing one",
    "major": true
   },
   {
    "body": "<p>Two distant laboratories agree on a vertical direction and on a direction toward a particular star away from the vertical. Can they define the same third direction by requiring it to be perpendicular to both? What information is still missing?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>There are two unit normals to the plane of the agreed directions. Reflection in that plane leaves both instructions unchanged and swaps the normals. Writing a cross product assumes that the laboratories already agree on its handedness. They could settle the choice by sharing a physical chiral standard or a reproducible parity-violating experiment with the same particle species.</p>"
   },
   {
    "heading": "Self-check · One mirror instead of full inversion",
    "kind": "check",
    "body": "<p>A positive charge moves along <span class=\"fl-inline\">+y</span> in a magnetic field along <span class=\"fl-inline\">+z</span>. Reflect the entire apparatus in the <span class=\"fl-inline\">yz</span> plane. Which way do the velocity, the magnetic field and the magnetic force point in the reflected apparatus?</p>",
    "answer": "<p>The mirror reverses <span class=\"fl-inline\">x</span> only. The polar velocity remains along <span class=\"fl-inline\">+y</span>. The axial field gains the extra determinant sign of the reflection, so it points along <span class=\"fl-inline\">-z</span>. Consequently</p><span class=\"fl-display\">\\hat{\\mathbf y}\\times(-\\hat{\\mathbf z})=-\\hat{\\mathbf x}.</span><p>The original force pointed along <span class=\"fl-inline\">+x</span>. The reflected force is its mirror image, as required. Treating the field as a polar arrow would have predicted the wrong force.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Parity is not conserved!",
  "page": 22,
  "groups": [
   {
    "body": "<p>In the 1950s, two charged meson decay patterns were labeled <i>θ</i> and <i>τ</i>. Their measured masses and lifetimes were so similar that they appeared to be the same particle, now recognized as the charged kaon. Yet one channel produced two pions and the other three. Because pions have negative intrinsic parity and orbital factors also contribute, the two final states were assigned opposite parity under the then-assumed conservation rule. One parent could not have both parities if parity were conserved in the decay.</p><p>The key scientific move was to question the assumption. Lee and Yang reviewed the evidence and emphasized that parity had been tested well in strong and electromagnetic processes but not adequately in weak decays. A universal-looking principle had been extrapolated beyond its experimental domain.</p>",
    "heading": "The theta-tau puzzle",
    "major": true
   },
   {
    "body": "<p>Wu and collaborators cooled cobalt-60 nuclei in a strong magnetic environment so that their spins were preferentially aligned. The nuclei underwent beta decay, emitting electrons. If parity were conserved, the distribution of electron momenta relative to the axial nuclear spin could not contain a term proportional to</p><span class=\"fl-display\">\\mathbf J\\cdot \\mathbf p_e</span><p>Here <b><i>J</i></b> is axial and <b><i>p</i></b><i><sub>e</sub></i> is polar, so their dot product changes sign under parity. The experiment observed an asymmetry: electrons were emitted preferentially opposite the nuclear-spin direction. The mirror-transformed process was not equally probable. This was direct evidence of parity violation in the weak interaction.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-52T-23-17.webp\" alt=\"Weak decay distinguishes a process from its mirror image · cobalt nuclei · spin upward · mirror process · reversed handedness · weak decay rates do not match the mirror prediction\"></button><figcaption>In cobalt <span class=\"fl-inline\">\\beta</span> decay, electrons favor one direction relative to the nuclear spin. Parity reverses their momentum and preserves the spin, so <span class=\"fl-inline\">\\mathbf J\\cdot\\mathbf p_e</span> changes sign.</figcaption></figure>",
    "heading": "The Wu experiment as a correlation test",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Suppose a polarized decay has angular distribution</p><span class=\"fl-display\">W(\\theta)=W_0(1+A\\cos\\theta)</span><p>where <span class=\"fl-inline\">\\theta</span> is the angle between axial spin <span class=\"fl-inline\">\\mathbf J</span> and polar momentum <span class=\"fl-inline\">\\mathbf p</span>. What would parity invariance require? For <span class=\"fl-inline\">A=-0.40</span>, find <span class=\"fl-inline\">W(0)/W(\\pi)</span>.</p><p><b>Solution.</b> Invert space. Spin is unchanged, while <span class=\"fl-inline\">\\mathbf p</span> reverses and <span class=\"fl-inline\">\\cos\\theta</span> changes sign. The two predictions therefore differ by</p><span class=\"fl-display\">W(\\theta)-W(\\pi-\\theta)=2W_0A\\cos\\theta.</span><p>If <span class=\"fl-inline\">W_0&gt;0</span> and there is no other parity-odd factor, equality at every angle requires <span class=\"fl-inline\">A=0</span>. For the stated nonzero asymmetry the endpoint cosines are <span class=\"fl-inline\">+1</span> and <span class=\"fl-inline\">-1</span>, so</p><span class=\"fl-display\">\\frac{W(0)}{W(\\pi)}=\\frac{1+A}{1-A}=\\frac{0.60}{1.40}=0.429</span><p><b>Interpretation.</b> Electrons go along the spin less often than against it. Rotating the whole experiment keeps the angle fixed. Inversion interchanges the two directions relative to spin.</p><p><b>Check.</b> Setting <span class=\"fl-inline\">A=0</span> gives equal endpoint rates. Requiring both rates to be nonnegative gives <span class=\"fl-inline\">|A|\\le1</span>, which suffices for every angle in this model.</p>",
    "heading": "Worked Example 13 - A parity-violating angular distribution",
    "kind": "example"
   },
   {
    "body": "<p>Helicity is the spin projection along the direction of momentum,</p><span class=\"fl-display\">h=\\frac{\\mathbf S\\cdot \\mathbf p}{|\\mathbf p|}</span><p>The axial spin is unchanged by inversion. The polar momentum reverses, so <span class=\"fl-inline\">h</span> changes sign. An observer moving fast enough along the flight direction of a <b>massive</b> particle can also see the momentum reverse. For this collinear boost there is no rotation of the spin axis. The observer moving at exactly the particle velocity sees zero momentum, at which point the helicity formula is undefined.</p><p>A massless particle cannot be overtaken. Its helicity is invariant under proper, time-orientation-preserving Lorentz transformations. A spatial reflection is a different operation.</p><p><b>Chirality</b> describes how components of a field transform. For a Dirac field the left and right parts are obtained with <span class=\"fl-inline\">(1-\\gamma^5)/2</span> and <span class=\"fl-inline\">(1+\\gamma^5)/2</span>. A massive helicity eigenstate generally contains both. The ordinary weak charged current couples to the left-chiral fermion field. In the massless limit this field annihilates negative-helicity particles and creates positive-helicity antiparticles. This explains the helicities favored at energies much larger than the rest energy.</p>",
    "heading": "Helicity, chirality, and modern weak-interaction language",
    "major": true
   },
   {
    "body": "<p>Why is the scalar <b><i>J</i></b> <i>·</i> <b><i>p</i></b><i><sub>e</sub></i> especially useful in a parity test?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It is rotationally invariant, so the result does not depend on how the laboratory axes are labeled, but it is parity-odd because an axial vector is dotted with a polar vector. A nonzero coefficient multiplying it directly distinguishes mirror-related decay distributions.</p>"
   },
   {
    "body": "<p>Parity violation does not mean that every interaction ignores reflection symmetry. Strong and electromagnetic phenomena remain extraordinarily well described by parity-invariant laws in their ordinary domains. The weak interaction provides the handed reference. A careful statement always names the interaction and observable.</p>",
    "heading": "Scope of the result",
    "major": true
   },
   {
    "heading": "Worked example 13A - Removing a fixed detector imbalance",
    "kind": "example",
    "body": "<p>Two opposed detectors record electrons. With the spin aimed at detector 1, counts are <span class=\"fl-inline\">N_1^+=6000</span> and <span class=\"fl-inline\">N_2^+=12000</span>. With the spin reversed, <span class=\"fl-inline\">N_1^-=5625</span> and <span class=\"fl-inline\">N_2^-=5000</span>. Estimate the coefficient <span class=\"fl-inline\">A</span> in the angular distribution above. Allow the total exposure to differ between runs. Assume fixed efficiencies, negligible background and narrow angular acceptance.</p><p><b>Solution.</b> Detector 1 sees the factor <span class=\"fl-inline\">1+A</span> in the first run and <span class=\"fl-inline\">1-A</span> in the second. Detector 2 sees the opposite sequence. Let <span class=\"fl-inline\">\\epsilon_i</span> denote the two efficiencies and <span class=\"fl-inline\">L_\\pm</span> the exposures. The first pair is</p><span class=\"fl-display\">N_1^+=L_+\\epsilon_1(1+A),\\qquad N_2^+=L_+\\epsilon_2(1-A).</span><p>For the second pair replace <span class=\"fl-inline\">L_+</span> by <span class=\"fl-inline\">L_-</span> and <span class=\"fl-inline\">A</span> by <span class=\"fl-inline\">-A</span>. Form the square root of the following ratio to cancel both exposures and both efficiencies,</p><span class=\"fl-display\">R=\\sqrt{\\frac{N_1^+N_2^-}{N_2^+N_1^-}}=\\frac{1+A}{1-A}</span><span class=\"fl-display\">=\\sqrt{\\frac{6000(5000)}{12000(5625)}}=\\frac23.</span><p>Solving gives <span class=\"fl-inline\">A=(R-1)/(R+1)=-0.200</span>. The first run alone would have given a raw asymmetry of <span class=\"fl-inline\">-1/3</span>. The difference shows the value of reversing the spin.</p>"
   },
   {
    "heading": "Self-check · When does the cancellation fail?",
    "kind": "check",
    "body": "<p>Suppose the decay is actually isotropic, but detector 1 loses <span class=\"fl-inline\">19\\%</span> of its efficiency in the reversed run. Detector 2 is stable. What spurious asymmetry would the same ratio give?</p>",
    "answer": "<p>The factor <span class=\"fl-inline\">0.81</span> enters <span class=\"fl-inline\">N_1^-</span> in the denominator. The exposure factors still cancel. Thus</p><span class=\"fl-display\">R=\\sqrt{1/0.81}=10/9,\\qquad A_{\\rm apparent}=\\frac{1}{19}.</span><p>This gives about <span class=\"fl-inline\">+5.3\\%</span> even with isotropic emission. A reference source measured during both settings could reveal the efficiency change.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Antimatter",
  "page": 24,
  "groups": [
   {
    "body": "<p>An antiparticle has the same mass and spin magnitude as its particle partner, with additive internal quantum numbers reversed as required. The positron has charge opposite the electron. A proton and antiproton can annihilate into other allowed particles while conserving total energy, momentum, angular momentum, and charges. Opposite electric charge is not the entire definition: the neutron is electrically neutral, yet an antineutron is distinct because its baryon number and internal quark content are reversed. A neutron and antineutron may annihilate, whereas two neutrons are not a particle-antiparticle pair.</p><p>Antiatoms combine antiparticles into bound states. Modern experiments have produced and studied antihydrogen, so the historical lecture's statement that antiatoms had not yet been made is now outdated. Equality tests of matter and antimatter properties probe deep symmetries, but one must avoid saying that antimatter has negative mass or \"moves backward in ordinary time.\" Its energy and inertial mass are positive in standard physics.</p>",
    "heading": "What \"anti\" means",
    "major": true
   },
   {
    "body": "<p>Charge conjugation <i>C</i> replaces particles with antiparticles and transforms internal charges and fields accordingly. Parity <i>P</i> reverses spatial orientation. A theory may violate <i>C</i> and <i>P</i> separately yet approximately preserve their combination <i>CP</i>. Historically, after parity violation was discovered, the combined transformation offered a way to relate a left-handed matter process to the mirror process involving antimatter.</p><p>The historical rescue is not exact. In 1964, neutral-kaon decays revealed CP violation; later experiments established CP violation in other systems. The modern exact structural theorem under broad assumptions of local Lorentz-invariant quantum field theory is CPT invariance: the combined operation of charge conjugation, parity, and time reversal is preserved. CPT implies, among other consequences, equality of particle and antiparticle masses and lifetimes. This modern statement is not a license to assume <i>C</i>, <i>P</i>, <i>T</i>, or <i>CP</i> separately.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-52T-25-18.webp\" alt=\"Matter-antimatter comparisons expose exact and broken symmetries · matter · process · symmetry test · C, P, T · antimatter · conjugate process · rate A rate B\"></button><figcaption>Matter-antimatter replacement and mirror reversal distinguish C, P, CP, and broken-symmetry tests.</figcaption></figure>",
    "heading": "Charge conjugation and combined operations",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Evaluate four claims about discrete symmetries and antiparticles.</p><p><b>(i) Does violation of parity imply violation of CPT?</b> No. Testing the reversed spatial arrangement alone tests <span class=\"fl-inline\">P</span>. A combined <span class=\"fl-inline\">CPT</span> comparison also exchanges particles and antiparticles and reverses time. A law can fail the first test and satisfy the combined one.</p><p><b>(ii) Are equal particle and antiparticle masses consistent with CPT?</b> Yes. Under the standard assumptions of the CPT theorem, <span class=\"fl-inline\">m_{\\bar a}=m_a</span>. Observing equal masses checks one consequence of the theorem.</p><p><b>(iii) Is CP known to be exact?</b> No. The preceding discussion gives the neutral-kaon example, where the combined charge and parity symmetry fails.</p><p><b>(iv) Does electrical neutrality make the antineutron identical to the neutron?</b> No. Both have <span class=\"fl-inline\">Q=0</span>, yet <span class=\"fl-inline\">B(n)=+1</span> and <span class=\"fl-inline\">B(\\bar n)=-1</span> for baryon number. Charge conjugation changes the internal particle content as well.</p>",
    "heading": "Worked Example 14 - Sorting C, P, CP, and CPT claims",
    "kind": "example"
   },
   {
    "body": "<div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Operation</b></th><th scope=\"col\"><b>Schematic action</b></th><th scope=\"col\"><b>Important caution</b></th></tr><tr><th scope=\"row\"><i>C</i></th><td>Particle → antiparticle</td><td>not merely electric-charge reversal</td></tr><tr><th scope=\"row\"><i>P</i></th><td><span class=\"fl-inline\">\\mathbf r\\to-\\mathbf r</span></td><td>axial and polar quantities transform differently</td></tr><tr><th scope=\"row\"><i>T</i></th><td><span class=\"fl-inline\">t\\to -t</span> with time-odd quantities reversed</td><td>not simply running one subsystem's clock backward</td></tr><tr><th scope=\"row\"><i>CP</i></th><td>antimatter replacement plus spatial reflection</td><td>violated in nature</td></tr><tr><th scope=\"row\"><i>CPT</i></th><td>combined <i>C</i>, <i>P</i>, and <i>T</i></td><td>exact under standard quantum-field assumptions</td></tr></table></div><p>The relation between CP violation and observed matter-antimatter imbalance in the universe is an active subject. CP violation is one ingredient needed by broad baryogenesis arguments, but the measured Standard Model effects do not by themselves constitute a complete explanation of the cosmic asymmetry.</p>",
    "heading": "A useful transformation table",
    "major": true
   },
   {
    "body": "<p>An electron and a positron approach one another with equal and opposite momenta. Can they annihilate into a single real photon in empty space? How does adding a nearby recoiling body change the argument?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The initial momentum is zero and the energy is positive. A single real photon with energy <span class=\"fl-inline\">E</span> must carry momentum of magnitude <span class=\"fl-inline\">E/c</span>. It cannot satisfy both conservation laws. Two back-to-back photons of equal energy can do so. A nearby body that participates in the process can absorb recoil momentum and some energy, removing the single-photon kinematic obstruction. Its final state must be included in the balance.</p>"
   },
   {
    "heading": "Worked Example 14A · Total lifetime and individual channels",
    "kind": "example",
    "body": "<p>A hypothetical unstable particle has exactly two decay channels with partial rates <span class=\"fl-inline\">6.0</span> and <span class=\"fl-inline\">4.0\\ \\mathrm{s^{-1}}</span>. Its antiparticle has corresponding rates <span class=\"fl-inline\">5.5</span> and <span class=\"fl-inline\">4.5\\ \\mathrm{s^{-1}}</span>. Compare the lifetimes and the branching fractions into the first pair of channels. Does the difference contradict equal lifetimes?</p><p><b>Solution.</b> Either channel removes the particle, so add the rates before taking a reciprocal.</p><span class=\"fl-display\">\\lambda_a=6.0+4.0=10.0\\ \\mathrm{s^{-1}},</span><span class=\"fl-display\">\\lambda_{\\bar a}=5.5+4.5=10.0\\ \\mathrm{s^{-1}}.</span><p>Both mean lifetimes are <span class=\"fl-inline\">0.100\\ \\mathrm s</span>. The first branching fractions are <span class=\"fl-inline\">6.0/10.0=0.60</span> and <span class=\"fl-inline\">5.5/10.0=0.55</span>. The difference in the first pair is compensated by the second pair. Equality of total lifetimes alone leaves room for different distributions among channels.</p>"
   },
   {
    "heading": "Self-check · A missing decay channel",
    "kind": "check",
    "body": "<p>In the same hypothetical model, an experiment measures an antiparticle lifetime of <span class=\"fl-inline\">0.100\\ \\mathrm s</span> but sees only a channel with partial rate <span class=\"fl-inline\">5.5\\ \\mathrm{s^{-1}}</span>. If the two-channel assumption holds, what rate is missing? Would the reciprocal of the observed partial rate give the lifetime?</p>",
    "answer": "<p>For two competing exponential decay channels, the rates add. The measured lifetime fixes their sum at <span class=\"fl-inline\">1/\\tau=10.0\\,\\mathrm{s^{-1}}</span>. Therefore</p><span class=\"fl-display\">\\lambda_{\\rm missing}=\\frac1\\tau-\\lambda_{\\rm seen}=(10.0-5.5)\\,\\mathrm{s^{-1}}=4.5\\,\\mathrm{s^{-1}}.</span><p>The reciprocal of the observed partial rate is about <span class=\"fl-inline\">0.182\\,\\mathrm s</span>. It overestimates the lifetime because the other channel can also end the particle's life.</p>"
   }
  ]
 },
 {
  "id": "9",
  "title": "Broken symmetries",
  "page": 26,
  "groups": [
   {
    "body": "<p>The strong nuclear interaction treats protons and neutrons very similarly. If electromagnetic effects and up-down quark-mass differences are neglected, they can be regarded as two states of an isospin doublet. This approximate symmetry organizes nuclear levels and reactions. It is not a general identity: protons carry electric charge, neutrons do not, and their masses differ slightly.</p><p>Suppose a Hamiltonian is written</p><span class=\"fl-display\">H=H_0+\\varepsilon H_1</span><p>where <i>H<sub>0</sub></i> has an exact symmetry and <i>H<sub>1</sub></i> breaks it. If <i>ε</i> is small for the observables of interest, states and selection rules of <i>H<sub>0</sub></i> remain a useful starting point, with splittings and forbidden-process leakage controlled by the perturbation. \"Almost symmetric\" is quantitatively valuable, not a decorative apology.</p>",
    "heading": "Approximate proton-neutron interchange",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A symmetric model predicts three states at energy <i>E<sub>0</sub>=12.000 MeV</i>. A small breaking interaction shifts them to <i>11.982</i>, <i>12.006</i>, and <i>12.012 MeV</i>. Estimate the total fractional spread relative to <i>E<sub>0</sub></i>.</p><p><b>Solution.</b> The spread is</p><span class=\"fl-display\">\\Delta E=12.012-11.982=0.030\\ \\mathrm{MeV}</span><p>Thus</p><span class=\"fl-display\">\\frac{\\Delta E}{E_0}=\\frac{0.030}{12.000}=2.5\\times10^{-3}</span><p><b>Interpretation.</b> The symmetry organizes the dominant <i>12 MeV</i> scale, while a roughly <i>0.25%</i> effect resolves the multiplet.</p><p><b>Check.</b> The ratio is dimensionless and small, supporting perturbative language for this observable.</p>",
    "heading": "Worked Example 15 - Measuring an approximate multiplet splitting",
    "kind": "example"
   },
   {
    "body": "<p>In <b>explicit breaking</b>, the law itself contains a nonsymmetric term. A uniform external field adds <i>-</i> <b><i>h</i></b> <i>·</i> <b><i>M</i></b> to a magnetic energy and selects a direction directly. Weak-interaction parity violation is also explicit: the interaction law distinguishes handed structures.</p><p>In <b>spontaneous breaking</b>, the equations or energy are symmetric, but the realized stable state chooses one among symmetry-related possibilities. Consider</p><span class=\"fl-display\">V(\\phi )=\\lambda (\\phi ^2-v^2)^2,\\quad \\lambda &gt;0</span><p>The potential is invariant under <i>φ maps to -φ</i>, but its minima lie at <i>φ=+v</i> and <i>φ=-v</i>. A system settling into one minimum is not invariant, although the alternative mirror state has equal energy. The law retains the symmetry; the ground state hides it.</p>",
    "heading": "Explicit and spontaneous breaking",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find the stationary points of <span class=\"fl-inline\">V(\\phi)=\\lambda(\\phi^2-v^2)^2</span> with <span class=\"fl-inline\">\\lambda&gt;0</span> and <span class=\"fl-inline\">v&gt;0</span>. Classify the points and the symmetry of each minimum.</p><p><b>Solution.</b> Differentiate once and factor,</p><span class=\"fl-display\">\\frac{dV}{d\\phi }=4\\lambda \\phi (\\phi ^2-v^2)</span><p>The stationary points are <span class=\"fl-inline\">\\phi=0</span> and <span class=\"fl-inline\">\\phi=\\pm v</span>. Differentiating again gives</p><span class=\"fl-display\">\\frac{d^2V}{d\\phi ^2}=4\\lambda (3\\phi ^2-v^2)</span><p>The curvature at the origin is <span class=\"fl-inline\">-4\\lambda v^2&lt;0</span>, so the origin is a maximum. At either <span class=\"fl-inline\">\\pm v</span> the curvature is <span class=\"fl-inline\">8\\lambda v^2&gt;0</span>, giving two minima with the same local stiffness.</p><p><b>Interpretation.</b> The potential is unchanged by <span class=\"fl-inline\">\\phi\\mapsto-\\phi</span>, yet each selected classical minimum has a nonzero signed order parameter and is exchanged with the other. This is the classical picture of spontaneous symmetry breaking.</p><p><b>Check.</b> Both minima have energy zero and the barrier has height <span class=\"fl-inline\">\\lambda v^4</span>. An applied bias <span class=\"fl-inline\">-h\\phi</span> for fixed <span class=\"fl-inline\">h&gt;0</span> would lower the positive side, breaking the symmetry explicitly.</p>",
    "heading": "Worked Example 16 - Symmetric law, asymmetric ground state",
    "kind": "example"
   },
   {
    "body": "<p>Perfect symmetry is mathematically economical, but nature often displays structures that are only nearly symmetric. The deviations carry information about otherwise hidden interactions. Planetary orbits that are nearly circular require a dynamical history, not a declaration that circles are aesthetically preferred. Nuclear isospin multiplets that are nearly degenerate invite measurement of electromagnetic and quark-mass corrections. A crystal's nearly symmetric shape can expose strain, defects, or external fields.</p><p>The disciplined question is not \"Why did nature spoil perfection?\" It is: which term, state, boundary, or history sets the breaking scale? Symmetry supplies a reference theory; deviations identify the perturbation.</p>",
    "heading": "Why near-symmetry demands explanation",
    "major": true
   },
   {
    "body": "<p>A ferromagnet below its ordering temperature points north even with no applied field. Is rotational symmetry necessarily absent from its microscopic law?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The law may be rotationally invariant while the material chooses one magnetization direction spontaneously. Other directions correspond to symmetry-related states. Crystal anisotropy or a residual field can add explicit breaking, so the real apparatus may contain both effects.</p>"
   },
   {
    "heading": "Worked example 16A - Splitting a degenerate pair",
    "kind": "example",
    "body": "<p>Two states <span class=\"fl-inline\">|1\\rangle</span> and <span class=\"fl-inline\">|2\\rangle</span> have energy <span class=\"fl-inline\">E_0</span> in a symmetric model. A weak interaction has zero diagonal entries and a real off-diagonal matrix element <span class=\"fl-inline\">\\delta=3.0\\,\\mathrm{keV}</span> in this basis. Does either energy move?</p><p><b>Solution.</b> Because the original states are degenerate, every normalized superposition is also an eigenstate of the unperturbed Hamiltonian. Find the combinations that diagonalize the new Hamiltonian,</p><span class=\"fl-display\">H=\\begin{pmatrix}E_0&amp;\\delta\\\\\\delta&amp;E_0\\end{pmatrix}.</span><p>Adding or subtracting the two columns gives</p><span class=\"fl-display\">H\\binom{1}{\\pm1}=(E_0\\pm\\delta)\\binom{1}{\\pm1}.</span><p>The normalized eigenstates are <span class=\"fl-inline\">(|1\\rangle\\pm|2\\rangle)/\\sqrt2</span>. The two shifts are <span class=\"fl-inline\">+3.0</span> and <span class=\"fl-inline\">-3.0\\,\\mathrm{keV}</span>, with a <span class=\"fl-inline\">6.0\\,\\mathrm{keV}</span> separation. Reading the diagonal entries before finding the preferred basis would miss the splitting entirely.</p><p><b>Check.</b> The eigenvalues sum to <span class=\"fl-inline\">2E_0</span>, the trace of the original matrix. Their mean has stayed fixed while the degeneracy has been lifted.</p>"
   },
   {
    "heading": "Self-check · Is the sign of a splitting measurable?",
    "kind": "check",
    "body": "<p>Replace <span class=\"fl-inline\">\\delta</span> by <span class=\"fl-inline\">-\\delta</span> in the two-state Hamiltonian. Does the measured pair of energies change? What happens to the eigenvectors if the original basis is kept fixed?</p>",
    "answer": "<p>The normalized symmetric and antisymmetric states keep their forms. Apply the matrix to each in the fixed basis to keep track of which energy belongs to which state,</p><span class=\"fl-display\">E_{\\rm sym}=E_0+\\delta,\\qquad E_{\\rm antisym}=E_0-\\delta.</span><p>Changing the sign of <span class=\"fl-inline\">\\delta</span> interchanges these assignments. The symmetric state is higher for positive <span class=\"fl-inline\">\\delta</span>, and the antisymmetric state is higher for negative <span class=\"fl-inline\">\\delta</span>. The unordered spectrum <span class=\"fl-inline\">E_0\\pm|\\delta|</span> is unchanged. The spacing alone cannot distinguish the two cases. An exchange-symmetry measurement could, with the exchange operation fixed.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 28,
  "groups": [
   {
    "heading": "Integrated problem-solving clinic",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>When a claim says \"rotation changes the experiment,\" list what was held fixed. Rotating a compass relative to Earth changes its relation to an external magnetic field. Rotating the entire closed Earth-compass system does not. Similarly, reflecting an electron path while leaving the coil current unchanged is not a mirror transformation of the whole apparatus. Many apparent violations disappear when the transformed object is defined consistently.</p>",
    "heading": "Clinic A - Identify the object before testing the operation"
   },
   {
    "body": "<p>To decide whether a term is allowed, classify every factor. Proper rotational invariance permits dot products and fully contracted tensors. Parity adds a sign test: an energy term must be parity-even if the law respects parity. A term <b><i>S</i></b> <i>·</i> <b><i>p</i></b> is rotationally scalar but parity-odd, so its coefficient must vanish in a parity-conserving interaction unless another pseudoscalar makes the total even.</p>",
    "heading": "Clinic B - Build invariants from transformation types"
   },
   {
    "body": "<p>For a continuous parameter, try an infinitesimal change and identify a conserved generator. For a discrete operation, compare transformed amplitudes or probabilities and look for selection rules; do not invent a differential parameter where none exists. Energy conservation comes from time translation, not directly from time reversal. Parity conservation, when valid, labels states by even or odd transformation, but it is not the energy associated with a mirror displacement.</p>",
    "heading": "Clinic C - Separate continuous and discrete reasoning"
   },
   {
    "body": "<p>Use four tests:</p><ul><li>Does the equation contain an explicitly nonsymmetric term?</li><li>Are external fields or boundaries transformed with the system?</li><li>Does the symmetric equation possess several equivalent stable states?</li><li>Is the symmetry only an approximation obtained by neglecting a small interaction?</li></ul><p>This decision tree separates explicit violation, environmental asymmetry, spontaneous breaking, and approximate symmetry.</p>",
    "heading": "Clinic D - Diagnose the source of breaking"
   },
   {
    "heading": "Further deductions and deep reasoning",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>If a Hamiltonian commutes with parity, stationary states can be chosen with parity eigenvalue <i>π=±1</i>. For an operator <i>O</i> with parity sign <i>π<sub>O</sub></i>, a matrix element transforms as</p><span class=\"fl-display\">\\langle f|O|i\\rangle\\mapsto\\pi_f\\pi_O\\pi_i\\langle f|O|i\\rangle</span><p>If the product <i>π<sub>f</sub>π<sub>O</sub>π<sub>i</sub>=-1</i> while the interaction is parity invariant, the matrix element must equal its negative and therefore vanish. This is a symmetry selection rule. Weak interactions can evade parity-based rules because their Hamiltonian does not commute with parity.</p>",
    "heading": "Extension 1 - Selection rules from parity"
   },
   {
    "body": "<p>In field theory, Noether's theorem gives a local continuity equation</p><span class=\"fl-display\">\\frac{\\partial \\rho }{\\partial  t}+\\nabla\\cdot \\mathbf j=0</span><p>Integrating over a fixed volume <i>V</i> yields</p><span class=\"fl-display\">\\frac d{dt}\\int_V\\rho \\,dV=-\\oint_{\\partial  V}\\mathbf j\\cdot  d\\mathbf A</span><p>The quantity inside changes only through flux across the boundary. This makes conservation more informative than a constant total: it identifies how energy, momentum, or charge moves from place to place.</p>",
    "heading": "Extension 2 - Local conservation from spacetime symmetry"
   },
   {
    "body": "<p>Symmetry-related states often share an energy. A central potential has energy levels organized by rotational quantum numbers; a square membrane can have degenerate modes related by exchanging coordinate directions. Breaking the symmetry generally splits the degeneracy. Spectral splitting is therefore a sensitive probe of small anisotropies or external fields.</p>",
    "heading": "Extension 3 - Degeneracy as a symmetry clue"
   },
   {
    "body": "<p>A response cannot generally contain less symmetry than the combined dynamical law and causes unless a spontaneous choice or instability intervenes. If a parity-even apparatus reports a persistent parity-odd average, search for an unnoticed chiral field, asymmetric selection, detector bias, or genuinely parity-violating interaction. This is not a replacement for calculation; it is a disciplined way to find missing structure.</p>",
    "heading": "Extension 4 - Curie's principle as a diagnostic"
   },
   {
    "body": "<p>Symmetry knowledge evolved by progressively narrowing universal claims. Parity went from presumed universal to violated by weak interactions. CP went from a proposed replacement to an approximate symmetry also violated in particular weak processes. Isospin remains a highly useful approximate strong-interaction symmetry. CPT occupies a different status, grounded in broad structural assumptions of quantum field theory and subjected to stringent experimental tests. Good scientific writing states the date, domain, and assumptions behind each claim.</p>",
    "heading": "Extension 5 - Historical statements need domain labels"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 30,
  "groups": [
   {
    "body": "<p><b>Misconception 1: A symmetric law produces only symmetric objects.</b></p><p><b>Repair.</b> Initial conditions and spontaneous choices can be asymmetric. The law requires a correspondingly transformed solution to exist, not every solution to remain fixed.</p><p><b>Misconception 2: Coordinate invariance means components never change.</b></p><p><b>Repair.</b> Components transform. The invariant content is the relation among transformed quantities and observables.</p><p><b>Misconception 3: Every geometric rescaling is a symmetry.</b></p><p><b>Repair.</b> Material strength, gravity, quantum scales, and masses introduce dimensional structure. The square-cube law makes ordinary enlargements dynamically inequivalent.</p><p><b>Misconception 4: Time reversal causes energy conservation.</b></p><p><b>Repair.</b> Continuous time translation leads to energy conservation. Time reversal is a separate discrete test.</p><p><b>Misconception 5: Angular momentum is an ordinary polar vector.</b></p><p><b>Repair.</b> It is axial because it is a cross product of two polar vectors and gains an extra determinant sign under reflection.</p><p><b>Misconception 6: A magnet alone defines absolute handedness.</b></p><p><b>Repair.</b> Magnetic field is axial and parity-even electromagnetic relations contain compensating orientation changes. A weak-decay correlation or shared chiral sample is needed.</p><p><b>Misconception 7: Parity violation makes all mirror experiments different.</b></p><p><b>Repair.</b> The effect belongs to interactions and observables with weak contributions. Strong and electromagnetic processes remain parity symmetric to excellent accuracy in their usual domains.</p><p><b>Misconception 8: Helicity and chirality are always synonyms.</b></p><p><b>Repair.</b> Helicity is a spin projection and can be frame dependent for massive particles. Chirality is a field-representation property.</p><p><b>Misconception 9: An antiparticle is defined only by opposite electric charge.</b></p><p><b>Repair.</b> Neutral particles can have distinct antiparticles. The full set of internal quantum numbers and annihilation relations matters.</p><p><b>Misconception 10: CP is exact because it repaired parity.</b></p><p><b>Repair.</b> CP violation is experimentally established. CPT is the broader combined symmetry expected under standard quantum-field assumptions.</p><p><b>Misconception 11: Broken symmetry always means an asymmetric equation.</b></p><p><b>Repair.</b> Spontaneous breaking occurs when a symmetric law has asymmetric stable states and one is selected.</p><p><b>Misconception 12: Approximate symmetry is scientifically weak.</b></p><p><b>Repair.</b> It organizes dominant behavior and turns small deviations into precise measures of weaker interactions.</p>",
    "heading": "Misconceptions and repairs",
    "major": true
   },
   {
    "body": "<ul><li>A symmetry is a transformation under which the physical law and its predictions remain consistently related.</li><li>Active system transformations and passive coordinate relabelings must be distinguished.</li><li>Laws can be symmetric even when individual states, histories, boundaries, or environments are not.</li><li>Homogeneity of space and time supports translation invariance; isotropy supports rotation invariance.</li><li>Scale change and uniform rotation of a frame are not general symmetries of ordinary physics.</li><li>Continuous space translation corresponds to momentum conservation.</li><li>Continuous time translation corresponds to energy conservation.</li><li>Continuous rotation corresponds to angular-momentum conservation.</li><li>Global internal phase symmetry corresponds to an associated conserved charge.</li><li>Discrete symmetries can generate selection rules but do not use the ordinary one-parameter Noether argument.</li><li>Polar vectors and axial vectors transform differently under reflection.</li><li>A polar-axial dot product is a parity-odd pseudoscalar.</li><li>Parity-even geometry, mechanics, and electromagnetism cannot alone define absolute handedness by verbal instructions.</li><li>The Wu experiment detected a parity-odd correlation in weak beta decay.</li><li>Helicity changes under parity, while chirality is a distinct quantum-field property.</li><li>Antiparticles have equal masses and corresponding reversed internal quantum numbers, not necessarily nonzero opposite electric charge.</li><li>17 <i>C</i>, <i>P</i>, <i>T</i>, <i>CP</i>, and <i>CPT</i> are separate symmetry propositions.</li><li>CP is violated; CPT is expected to remain exact under broad standard assumptions.</li><li>Isospin is a powerful approximate proton-neutron symmetry of the strong interaction.</li><li>Explicit breaking modifies the law; spontaneous breaking selects an asymmetric state of a symmetric law.</li><li>Small departures from symmetry reveal weak interactions, fields, boundary effects, and formation history.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<p>Symmetry covariance test:</p><span class=\"fl-display\">L(GS)=G(L(S))</span><p>Orthogonal transformation:</p><span class=\"fl-display\">R^TR=I,\\quad \\det R=\\pm1</span><p>Polar and axial transformation rules:</p><span class=\"fl-display\">\\mathbf v'=R\\mathbf v,\\quad \\mathbf a'=(\\det R)R\\mathbf a</span><p>Full parity inversion:</p><span class=\"fl-display\">P\\colon \\mathbf r\\mapsto-\\mathbf r,\\quad \\mathbf p\\mapsto-\\mathbf p,\\quad \\mathbf L\\mapsto\\mathbf L</span><p>Euler-Lagrange equation and cyclic-coordinate result:</p><span class=\"fl-display\">\\frac d{dt}\\left(\\frac{\\partial \\mathcal L}{\\partial \\dot q}\\right)-\\frac{\\partial \\mathcal L}{\\partial  q}=0,\\quad \\frac{\\partial \\mathcal L}{\\partial  q}=0\\Rightarrow\\frac{dp_q}{dt}=0</span><p>Noether correspondences:</p><span class=\"fl-display\">\\text{space translation}\\leftrightarrow\\mathbf P,\\quad \\text{time translation}\\leftrightarrow E,\\quad \\text{rotation}\\leftrightarrow\\mathbf J</span><p>Energy from a time-independent Lagrangian:</p><span class=\"fl-display\">E=\\sum_i\\dot q_i\\frac{\\partial \\mathcal L}{\\partial \\dot q_i}-\\mathcal L</span><p>Parity-sensitive correlation:</p><span class=\"fl-display\">W(\\theta )=W_0(1+A\\cos \\theta ),\\quad \\cos \\theta =\\frac{\\mathbf J\\cdot \\mathbf p}{|\\mathbf J||\\mathbf p|}</span><p>Helicity:</p><span class=\"fl-display\">h=\\frac{\\mathbf S\\cdot \\mathbf p}{|\\mathbf p|}</span><p>Local continuity equation:</p><span class=\"fl-display\">\\frac{\\partial \\rho }{\\partial  t}+\\nabla\\cdot \\mathbf j=0</span><p>Symmetric plus small breaking term:</p><span class=\"fl-display\">H=H_0+\\varepsilon H_1</span><p>Spontaneous-breaking example:</p><span class=\"fl-display\">V(\\phi )=\\lambda (\\phi ^2-v^2)^2</span>",
    "heading": "Formula sheet and transformation rules",
    "major": true
   },
   {
    "body": "<p><b>Active transformation:</b> A change applied to the physical state relative to fixed coordinates.</p><p><b>Antiparticle:</b> A particle partner with equal mass and spin magnitude and correspondingly reversed additive internal quantum numbers.</p><p><b>Axial vector:</b> A pseudovector transforming as <i>(det R)R</i> <b><i>a</i></b> under an orthogonal operation.</p><p><b>Charge conjugation</b> <i>C</i><b>:</b> Transformation replacing particles by antiparticles and transforming charged fields consistently.</p><p><b>Chirality:</b> Handed representation property of quantum fields; distinct from helicity for massive states.</p><p><b>Continuous symmetry:</b> A symmetry connected smoothly to the identity by one or more parameters.</p><p><b>CPT:</b> Combined charge conjugation, parity, and time reversal, exact under broad standard quantum-field assumptions.</p><p><b>Cyclic coordinate:</b> A generalized coordinate absent from the Lagrangian, whose conjugate momentum is conserved.</p><p><b>Degeneracy:</b> Equality of eigenvalues or energies for distinct states, often organized by symmetry.</p><p><b>Explicit symmetry breaking:</b> Failure of the law itself to remain invariant because of a nonsymmetric term.</p><p><b>Global phase symmetry:</b> Invariance under multiplication of a quantum field by a spacetime-independent phase.</p><p><b>Helicity:</b> Projection of spin along the direction of momentum.</p><p><b>Improper transformation:</b> An orthogonal operation with determinant <i>-1</i>, such as reflection.</p><p><b>Invariance:</b> Preservation of specified physical content under a transformation.</p><p><b>Isospin:</b> Approximate internal symmetry treating proton and neutron as related strong-interaction states.</p><p><b>Noether's theorem:</b> Correspondence between differentiable continuous symmetries of an action and conserved currents.</p><p><b>Parity</b> <i>P</i><b>:</b> Spatial orientation reversal, conveniently represented by full inversion.</p><p><b>Passive transformation:</b> A relabeling of coordinates used to describe the same physical state.</p><p><b>Polar vector:</b> An ordinary vector transforming as <i>R</i> <b><i>v</i></b> under every orthogonal operation.</p><p><b>Pseudoscalar:</b> A rotational scalar that changes sign under parity, such as a polar-axial dot product.</p><p><b>Proper rotation:</b> An orthogonal transformation with determinant <i>+1</i>.</p><p><b>Spontaneous symmetry breaking:</b> Selection of a nonsymmetric state when the governing law remains symmetric.</p><p><b>Symmetry operation:</b> A transformation whose action is compatible with an invariant physical law.</p><p><b>Time reversal</b> <i>T</i><b>:</b> Discrete reversal of temporal orientation with all time-odd quantities transformed.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
