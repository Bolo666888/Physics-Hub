Feynman.add('2-13', 'lessons', [
 {
  "id": "1",
  "title": "The magnetic field",
  "page": 5,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-13T-05-13.webp\" alt=\"Fields Charge Motion · + · direction is tangent; density represents magnitude\"></button><figcaption>The Lorentz force separates velocity-independent electric action from transverse magnetic action.</figcaption></figure>"
   },
   {
    "body": "<p>Compare the forces on identical weak probes passing the same event at different velocities in one inertial frame. A probe instantaneously at rest measures <span class=\"fl-inline\">\\mathbf F(\\mathbf0)=q\\mathbf E</span>. Subtract this contribution from the force on a moving probe. The remainder is linear in the velocity and perpendicular to it.</p><span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B)</span><p>If the probe travels at <span class=\"fl-inline\">v\\hat{\\mathbf x}</span>, its velocity-dependent force has components <span class=\"fl-inline\">qv(0,-B_z,B_y)</span>. A second direction of motion is needed to determine <span class=\"fl-inline\">B_x</span>. Reversing velocity reverses the magnetic contribution only, while reversing the sign of the charge reverses both contributions.</p><p>The magnitude of the magnetic term is <span class=\"fl-inline\">|q|vB\\sin\\theta</span>, where <span class=\"fl-inline\">\\theta</span> is the angle between the motion and field. A parallel probe cannot reveal a magnetic field by deflection. This point-particle model neglects the probe's own field, radiation reaction and spin forces.</p>",
    "heading": "Inferring fields from test-particle forces"
   },
   {
    "body": "<p><b>Problem.</b> A proton moves at <span class=\"fl-inline\">3.0\\times10^6\\,\\mathrm{m/s}</span> perpendicular to a <span class=\"fl-inline\">0.20\\,\\mathrm T</span> magnetic field. Find the magnetic force magnitude and explain how to determine its direction.</p><p><b>Solution.</b> The perpendicular component of the velocity is the entire speed. The cross product <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B</span> therefore has magnitude <span class=\"fl-inline\">vB=6.0\\times10^5\\,\\mathrm{N/C}</span>. Multiply by the proton charge.</p><span class=\"fl-display\">F_B=evB=9.61\\times10^{-14}\\,\\mathrm N.</span><p>For example, if the proton moves along <span class=\"fl-inline\">+x</span> and the field points along <span class=\"fl-inline\">+y</span>, the force is along <span class=\"fl-inline\">+z</span>. An electron with the same velocity would feel the same magnitude directed along <span class=\"fl-inline\">-z</span>.</p>",
    "heading": "Worked Example 1 - Lorentz-force geometry",
    "kind": "example"
   },
   {
    "body": "<p>Take the scalar product of the magnetic force with the instantaneous velocity. The cross product is perpendicular to that velocity at every instant.</p><span class=\"fl-display\">P_B=\\mathbf F_B\\cdot \\mathbf v=q(\\mathbf v\\times\\mathbf B)\\cdot \\mathbf v=0</span><p>Thus for the complete Lorentz force <span class=\"fl-inline\">dK/dt=q\\mathbf E\\cdot\\mathbf v</span>. A magnetic field can bend a track without changing its speed. Even when a magnetic field varies with time, any associated change in kinetic energy from the electromagnetic force is due to the electric term.</p><p>For a uniform static magnetic field with <span class=\"fl-inline\">\\mathbf E=0</span>, resolve the velocity into perpendicular and parallel parts. The parallel component remains constant. The perpendicular momentum turns at angular speed <span class=\"fl-inline\">v_\\perp/r</span>, so its rate of change has magnitude <span class=\"fl-inline\">p_\\perp v_\\perp/r</span>. Equating this to <span class=\"fl-inline\">|q|v_\\perp B</span> for <span class=\"fl-inline\">v_\\perp&gt;0</span> gives</p><span class=\"fl-display\">r=\\frac{p_\\perp}{|q|B}=\\frac{\\gamma m v_\\perp}{|q|B}.</span><p>For slow motion <span class=\"fl-inline\">\\gamma\\simeq1</span>. With both components present the track is a helix. A measured radius fixes the transverse momentum per unit charge magnitude, leaving the parallel momentum undetermined.</p>",
    "heading": "Geometry, work and the curvature of a track"
   },
   {
    "body": "<p><b>Problem.</b> A charged particle moves exactly along the magnetic field. What magnetic force and magnetic power result?</p><p><b>Solution.</b> Separate the velocity into components parallel and perpendicular to the field. Here the perpendicular part vanishes, so the cross product is zero for either charge sign.</p><span class=\"fl-display\">\\mathbf F_B=q\\mathbf v\\times\\mathbf B=0,\\qquad P_B=\\mathbf F_B\\cdot\\mathbf v=0.</span><p>The second result is more general. Tilting the velocity makes the force nonzero, yet the force is still perpendicular to the instantaneous velocity. The magnetic field alone can bend the path while leaving the speed unchanged.</p>",
    "heading": "Worked Example 2 - Velocity parallel to field",
    "kind": "example"
   },
   {
    "body": "<p>For motion perpendicular to the field solve <span class=\"fl-inline\">F=|q|vB</span> for <span class=\"fl-inline\">B</span>. The unit is a force per unit charge divided by a speed. Since one newton per coulomb is one volt per metre, this gives</p><span class=\"fl-display\">1\\ \\mathrm T=1\\,\\frac{\\mathrm{N\\,s}}{\\mathrm{C\\,m}}=1\\,\\frac{\\mathrm{V\\,s}}{\\mathrm{m^2}}=1\\,\\frac{\\mathrm{Wb}}{\\mathrm{m^2}}</span><p>A hypothetical charge of <span class=\"fl-inline\">1\\,\\mathrm C</span> moving transversely at <span class=\"fl-inline\">1\\,\\mathrm{m/s}</span> in <span class=\"fl-inline\">1\\,\\mathrm T</span> experiences <span class=\"fl-inline\">1\\,\\mathrm N</span> magnetically. For a particle beam it is often more useful to multiply <span class=\"fl-inline\">B</span> by the speed. At <span class=\"fl-inline\">10^6\\,\\mathrm{m/s}</span> a field of <span class=\"fl-inline\">1\\,\\mathrm{mT}</span> produces the same transverse force magnitude as an electric field of <span class=\"fl-inline\">10^3\\,\\mathrm{V/m}</span>.</p>",
    "heading": "Units and scale of magnetic field"
   },
   {
    "body": "<p><b>Question.</b> Can a nonzero magnetic force transfer kinetic energy to a point charge?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>A magnetic field can turn a charged particle's momentum. Its instantaneous power is the projection of the magnetic force along the velocity multiplied by the speed,</p><span class=\"fl-display\">\\left.\\frac{dK}{dt}\\right|_B=q\\,\\mathbf v\\cdot(\\mathbf v\\times\\mathbf B)=0.</span><p>The magnetic force therefore changes no kinetic energy, even during a fraction of an orbit. If a changing magnetic field induces an electric field, the latter can transfer energy through <span class=\"fl-inline\">q\\mathbf E\\cdot\\mathbf v</span>.</p>"
   },
   {
    "heading": "Worked example 2A - Reading a helix from two projections",
    "kind": "example",
    "body": "<p>A slow positive ion moves in a uniform field <span class=\"fl-inline\">B=0.20\\,\\mathrm T</span> along <span class=\"fl-inline\">+z</span>. Its charge-to-mass ratio is <span class=\"fl-inline\">q/m=5.0\\times10^7\\,\\mathrm{C/kg}</span>. Its circular projection on the <span class=\"fl-inline\">xy</span> plane has radius <span class=\"fl-inline\">3.0\\,\\mathrm{cm}</span>, and the track advances <span class=\"fl-inline\">8.0\\,\\mathrm{cm}</span> along <span class=\"fl-inline\">+z</span> per turn. Find the velocity components.</p><p><b>Solution.</b> For slow motion the angular frequency follows from the transverse force balance.</p><span class=\"fl-display\">\\omega_c=\\frac{qB}{m}=1.0\\times10^7\\,\\mathrm{s^{-1}},\\qquad T=\\frac{2\\pi}{\\omega_c}.</span><p>The circle radius measures <span class=\"fl-inline\">v_\\perp=\\omega_c r=3.0\\times10^5\\,\\mathrm{m/s}</span>. The pitch <span class=\"fl-inline\">h</span> is the distance traveled parallel to the field in time <span class=\"fl-inline\">T</span>.</p><span class=\"fl-display\">v_\\parallel=\\frac hT=\\frac{0.080\\,\\mathrm m}{6.28\\times10^{-7}\\,\\mathrm s}\\simeq1.3\\times10^5\\,\\mathrm{m/s}.</span><p>The speed is about <span class=\"fl-inline\">3.3\\times10^5\\,\\mathrm{m/s}</span>, consistent with neglecting relativistic corrections.</p>"
   },
   {
    "heading": "Self-check · Reverse only the charge",
    "kind": "check",
    "body": "<p>A negative ion with the same mass, charge magnitude and initial velocity enters the same field. What happens to the radius, rotation sense and signed advance along <span class=\"fl-inline\">z</span> per turn?</p>",
    "answer": "<p>The radius and period depend on <span class=\"fl-inline\">|q|</span>, so their magnitudes stay fixed. The transverse force changes sign, reversing the rotation and shifting the center to the other side of the initial tangent. The parallel velocity is unchanged. In one positive elapsed period the advance remains <span class=\"fl-inline\">+8.0\\,\\mathrm{cm}</span>.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Electric current; the conservation of charge",
  "page": 8,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-13T-08-16.webp\" alt=\"Current Continuity · + · direction is tangent; density represents magnitude\"></button><figcaption>Current density flux through a boundary is balanced by the change of charge stored inside.</figcaption></figure>"
   },
   {
    "body": "<p>Take a small stationary patch of area <span class=\"fl-inline\">dS</span> with unit normal <span class=\"fl-inline\">\\mathbf n</span>. A species of number density <span class=\"fl-inline\">N</span>, charge <span class=\"fl-inline\">q</span> and velocity <span class=\"fl-inline\">\\mathbf v</span> sweeps through a signed volume <span class=\"fl-inline\">(\\mathbf v\\cdot\\mathbf n)\\,dt\\,dS</span> in time <span class=\"fl-inline\">dt</span>. Multiplication by <span class=\"fl-inline\">Nq</span> gives the signed charge crossing it.</p><span class=\"fl-display\">dQ=Nq(\\mathbf v\\cdot\\mathbf n)\\,dS\\,dt.</span><p>For a spread of velocities the same count adds their contributions. The average velocity is the drift velocity. Random velocities with zero mean make no net contribution. For one species <span class=\"fl-inline\">\\rho=Nq</span>, and for multiple species the signed currents add.</p><span class=\"fl-display\">\\mathbf j=\\rho \\mathbf v=Nq\\mathbf v\\quad\\text{and}\\quad \\mathbf j=\\sum_s n_s q_s \\mathbf v_s</span><p>Negative charges drifting left give a rightward current. A neutral medium can carry current when its positive and negative charges move differently. Multiplying its net density by a single bulk velocity would miss this relative motion.</p>",
    "heading": "Counting the charges crossing a patch"
   },
   {
    "body": "<p><b>Problem.</b> Electrons of number density <span class=\"fl-inline\">8.0\\times10^{28}\\,\\mathrm{m^{-3}}</span> drift toward negative <span class=\"fl-inline\">x</span> at <span class=\"fl-inline\">2.0\\times10^{-4}\\,\\mathrm{m/s}</span>. Find the conventional current density <span class=\"fl-inline\">j_x</span>.</p><p><b>Solution.</b> Each second the signed number crossing a unit area with normal <span class=\"fl-inline\">+x</span> is <span class=\"fl-inline\">nv_x=-1.6\\times10^{25}\\,\\mathrm{m^{-2}s^{-1}}</span>. Each carrier has charge <span class=\"fl-inline\">-1.602\\times10^{-19}\\,\\mathrm C</span>. The two negative signs give</p><span class=\"fl-display\">j_x=n(-e)v_x=+2.56\\times10^6\\,\\mathrm{A/m^2}.</span><p>This is positive conventional current. For a uniform flow through <span class=\"fl-inline\">1.0\\,\\mathrm{mm^2}</span> of wire it corresponds to <span class=\"fl-inline\">2.56\\,\\mathrm A</span>, despite the slow drift of each electron.</p>",
    "heading": "Worked Example 3 - Current from carrier drift",
    "kind": "example"
   },
   {
    "body": "<p>Divide a fixed surface <span class=\"fl-inline\">S</span> into patches with their normals pointing in a consistent direction. Sum the signed charge crossing each patch per unit time.</p><span class=\"fl-display\">I=\\int_S \\mathbf j\\cdot \\mathbf n\\,dS</span><p>Only the normal component enters. A uniform field at angle <span class=\"fl-inline\">\\theta</span> to the normal gives <span class=\"fl-inline\">I=jA\\cos\\theta</span>. Reversing the normal reverses the sign assigned to the same physical flow.</p><p>A tilted plane cutting a straight tube of parallel flow illustrates both factors. If the perpendicular cross section has area <span class=\"fl-inline\">A_0</span>, an oblique cut through the same tube has area <span class=\"fl-inline\">A_0/\\cos\\theta</span> for <span class=\"fl-inline\">0\\le\\theta&lt;\\pi/2</span>. Multiplying by <span class=\"fl-inline\">j\\cos\\theta</span> gives the same <span class=\"fl-inline\">jA_0</span>. For nonuniform flow use the local value of <span class=\"fl-inline\">\\mathbf j</span> in each patch.</p>",
    "heading": "Current as flux through a surface"
   },
   {
    "body": "<p>Enclose a fixed region <span class=\"fl-inline\">V</span> and orient the area vectors outward. During <span class=\"fl-inline\">dt</span> the conventional charge crossing a surface element is <span class=\"fl-inline\">\\mathbf j\\cdot d\\mathbf a\\,dt</span>. A positive outward transfer reduces the signed charge inside, which is <span class=\"fl-inline\">Q_V=\\int_V\\rho\\,dV</span>. Summing the transfers and dividing by <span class=\"fl-inline\">dt</span> gives</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf j\\cdot  d\\mathbf a=-\\frac d{dt}\\int_V \\rho \\,dV</span><p>For two open surfaces spanning the same rim, choose their normals to give the same positive orientation of that rim. Together the first surface and the reversed second surface enclose a volume. If that combination points outward, the current difference is</p><span class=\"fl-display\">I_1-I_2=-\\frac{dQ_V}{dt}.</span><p>The two currents agree when the enclosed charge stays constant. At a charging capacitor a surface cutting the lead and another crossing the gap need not have equal material currents. Their difference accounts for the charge accumulating on a plate.</p>",
    "heading": "Integral conservation of charge"
   },
   {
    "body": "<p><b>Problem.</b> A closed region has a steady net outward current of <span class=\"fl-inline\">0.30\\,\\mathrm A</span> for <span class=\"fl-inline\">4.0\\,\\mathrm s</span>. Find its change in charge.</p><p><b>Solution.</b> An outward conventional current removes positive charge from the inventory. With the surface normal pointing out, charge conservation gives <span class=\"fl-inline\">dQ/dt=-I_{\\rm out}</span>. Integrate over the stated interval.</p><span class=\"fl-display\">\\Delta Q=-\\int_0^{4.0\\,\\mathrm s}I_{\\rm out}\\,dt=-1.2\\,\\mathrm C.</span><p>Only the change is determined. A region initially containing <span class=\"fl-inline\">2.0\\,\\mathrm C</span> would end with <span class=\"fl-inline\">0.8\\,\\mathrm C</span>. An initially neutral one would end with <span class=\"fl-inline\">-1.2\\,\\mathrm C</span>.</p>",
    "heading": "Worked Example 4 - Charge inventory",
    "kind": "example"
   },
   {
    "body": "<p>Use the divergence theorem on the current flux and bring the time derivative inside the fixed integration region.</p><span class=\"fl-display\">\\int_V\\left(\\nabla\\cdot\\mathbf j+\\partial_t\\rho\\right)dV=0.</span><p>If the integrand were positive throughout even one small region, enclosing just that region would contradict conservation. The same argument rules out a negative value for smooth fields. Since the volume was arbitrary,</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf j=-\\frac{\\partial \\rho }{\\partial t}</span><p>In steady flow each junction receives as much conventional current as it sends out. The condition <span class=\"fl-inline\">\\nabla\\cdot\\mathbf j=0</span> allows a spatially varying current density and does not by itself require a time-independent current. For instance <span class=\"fl-inline\">\\mathbf j=J(t)\\hat{\\mathbf z}</span> has zero divergence wherever it is spatially uniform.</p>",
    "heading": "Differential continuity and steady flow"
   },
   {
    "body": "<p><b>Question.</b> If electron drift points left, which way does conventional current point?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> To the right. Take rightward as positive and write the electron drift as <span class=\"fl-inline\">v_x=-u</span> with <span class=\"fl-inline\">u&gt;0</span>. For number density <span class=\"fl-inline\">n</span> and charge <span class=\"fl-inline\">-e</span>,</p><span class=\"fl-display\">j_x=n(-e)(-u)=neu&gt;0.</span><p>The two negative signs cancel. Positive carriers drifting to the right would contribute conventional current in the same direction.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does <span class=\"fl-inline\">\\nabla\\cdot\\mathbf j=0</span> imply that every charge carrier is motionless?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Charge continuity gives <span class=\"fl-inline\">\\partial\\rho/\\partial t=-\\nabla\\cdot\\mathbf j</span>. Zero divergence means the local charge density is constant in time. A straight wire can carry a steady current because the charge flowing into any short section in one second matches the charge flowing out.</p>"
   },
   {
    "heading": "Worked example 4A - A current concentrated near the axis",
    "kind": "example",
    "body": "<p>A long circular wire of radius <span class=\"fl-inline\">a</span> carries a prescribed axial current density <span class=\"fl-inline\">j_z(r)=j_0(1-r^2/a^2)</span> inside the wire, where <span class=\"fl-inline\">r</span> is distance from the axis. What is the total current, and how much passes within <span class=\"fl-inline\">a/2</span>?</p><p><b>Solution.</b> Each ring of radius <span class=\"fl-inline\">s</span> and width <span class=\"fl-inline\">ds</span> has area <span class=\"fl-inline\">2\\pi s\\,ds</span>. Integrate over the rings up to radius <span class=\"fl-inline\">r\\le a</span>.</p><span class=\"fl-display\">I(r)=2\\pi j_0\\int_0^r\\left(1-\\frac{s^2}{a^2}\\right)s\\,ds</span><span class=\"fl-display\">=\\pi j_0\\left(r^2-\\frac{r^4}{2a^2}\\right).</span><p>The full wire carries <span class=\"fl-inline\">\\pi j_0a^2/2</span>, so its <b>mean</b> current density is <span class=\"fl-inline\">j_0/2</span>. At half the radius,</p><span class=\"fl-display\">\\frac{I(a/2)}{I(a)}=2\\left(\\frac12\\right)^2-\\left(\\frac12\\right)^4=\\frac7{16}.</span><p>The inner quarter of the area carries nearly half the current because the density peaks on the axis.</p>"
   },
   {
    "heading": "Self-check · Does a radial profile accumulate charge?",
    "kind": "check",
    "body": "<p>Does this axial current density have nonzero divergence because <span class=\"fl-inline\">\\partial_r j_z</span> is nonzero? Suppose instead that its overall amplitude increases with <span class=\"fl-inline\">z</span>. What sign of local charge change would that give?</p>",
    "answer": "<p>For a purely axial current <span class=\"fl-inline\">\\nabla\\cdot\\mathbf j=\\partial_z j_z</span>. The radial variation of the axial component never enters this derivative. With the original profile, the divergence is zero. If the amplitude grows along <span class=\"fl-inline\">+z</span>, more current leaves the upper face than enters below, and <span class=\"fl-inline\">\\partial_t\\rho=-\\partial_z j_z&lt;0</span> inside the wire.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The magnetic force on a current",
  "page": 11,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-13T-11-16.webp\" alt=\"Wire Force · moment · current direction fixes the loop moment and field geometry\"></button><figcaption>Microscopic forces on drifting carriers add to the macroscopic force on a current element.</figcaption></figure>"
   },
   {
    "body": "<p>Consider a small volume <span class=\"fl-inline\">dV</span> containing carrier species <span class=\"fl-inline\">s</span> with densities <span class=\"fl-inline\">n_s</span>, charges <span class=\"fl-inline\">q_s</span> and mean velocities <span class=\"fl-inline\">\\mathbf v_s</span>. Assume the imposed magnetic field varies negligibly over that volume. Sum the microscopic magnetic forces before taking the continuum limit.</p><span class=\"fl-display\">d\\mathbf F_B=\\sum_s n_s q_s(\\mathbf v_s\\times\\mathbf B)\\,dV.</span><p>The signed sum <span class=\"fl-inline\">\\sum_s n_sq_s\\mathbf v_s</span> is the current density. Factoring out the common field therefore gives the magnetic force and force per unit volume,</p><span class=\"fl-display\">d\\mathbf F=(\\mathbf j\\times\\mathbf B)\\,dV\\quad\\text{and}\\quad \\mathbf f=\\mathbf j\\times\\mathbf B</span><p>Current density already includes each charge sign. Multiplying by an extra electron charge would count that sign twice and spoil the units. Including the electric term gives the complete electromagnetic force density <span class=\"fl-inline\">\\rho\\mathbf E+\\mathbf j\\times\\mathbf B</span>. In a neutral conductor the magnetic contribution is transmitted to the material through interaction of the carriers with it.</p>",
    "heading": "Force density on a distributed current"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">\\hat{\\mathbf t}</span> point along the conventional current in a narrow wire. For a slice of length <span class=\"fl-inline\">d\\ell</span> assume that the current is longitudinal and the <b>external</b> field is nearly uniform across the cross section. Write <span class=\"fl-inline\">\\mathbf j=j_\\parallel\\hat{\\mathbf t}</span> and integrate over that section.</p><span class=\"fl-display\">d\\mathbf F_B=d\\ell\\,(\\hat{\\mathbf t}\\times\\mathbf B)\\int_A j_\\parallel\\,dA.</span><p>The integral is the total current <span class=\"fl-inline\">I</span>. With <span class=\"fl-inline\">d\\boldsymbol\\ell=\\hat{\\mathbf t}\\,d\\ell</span> we obtain</p><span class=\"fl-display\">d\\mathbf F=I\\,d\\boldsymbol\\ell\\times\\mathbf B</span><p>The current density need not be uniform for this step. A current concentrated around the axis gives the same force as a uniform distribution carrying the same <span class=\"fl-inline\">I</span> if the field is uniform across both. If the field varies appreciably across the wire, keep it inside the area integral.</p>",
    "heading": "Force on a thin wire element"
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">0.40\\,\\mathrm m</span> straight wire segment carries <span class=\"fl-inline\">5.0\\,\\mathrm A</span> perpendicular to a uniform <span class=\"fl-inline\">0.30\\,\\mathrm T</span> magnetic field. Find the force magnitude.</p><p><b>Solution.</b> All elements of the straight wire have the same current direction. The local forces <span class=\"fl-inline\">I\\,d\\boldsymbol\\ell\\times\\mathbf B</span> therefore add along one direction. Since the angle is <span class=\"fl-inline\">90^\\circ</span>,</p><span class=\"fl-display\">F=ILB=(5.0)(0.40)(0.30)\\,\\mathrm N=0.60\\,\\mathrm N.</span><p>The force lies perpendicular to both the conventional current and the field. Reversing either reverses the force. Reversing both leaves it unchanged.</p>",
    "heading": "Worked Example 5 - Wire force",
    "kind": "example"
   },
   {
    "body": "<p>Follow one continuous conventional-current orientation along the conductor. Each element has its own tangent and possibly a different external field, so sum the forces as vectors.</p><span class=\"fl-display\">\\mathbf F_\\mathrm{wire}=I\\int d\\boldsymbol\\ell\\times\\mathbf B</span><p>For a steady closed loop in uniform <span class=\"fl-inline\">\\mathbf B</span>, the field is common to the whole path and <span class=\"fl-inline\">\\oint d\\boldsymbol\\ell=\\mathbf0</span>. The total force is therefore zero. But the moment of each force depends on its position.</p><span class=\"fl-display\">\\boldsymbol\\tau=I\\oint\\mathbf r\\times(d\\boldsymbol\\ell\\times\\mathbf B).</span><p>Equal and opposite forces on separated sides of a rectangle can give torques in the same direction. In a nonuniform field, the two sides can also feel different force magnitudes and the loop can translate.</p>",
    "heading": "Force direction and complete circuits"
   },
   {
    "body": "<p><b>Problem.</b> Show that the net magnetic force on a closed wire carrying steady current in a uniform external magnetic field is zero.</p><p><b>Solution.</b> The current has one value throughout the unbranched loop. Each directed length contributes <span class=\"fl-inline\">I\\,d\\boldsymbol\\ell\\times\\mathbf B</span>. The uniform field is common to every element, so by linearity</p><span class=\"fl-display\">\\mathbf F=I\\left(\\oint d\\boldsymbol\\ell\\right)\\times\\mathbf B=0.</span><p>The directed lengths sum to the displacement from start to finish, which vanishes on a closed path. Forces at different positions can still form a couple and rotate the loop. If the field varies appreciably over the loop, the step of factoring it out fails.</p>",
    "heading": "Worked Example 6 - Uniform-field closed loop",
    "kind": "example"
   },
   {
    "body": "<p>A bent wire connects fixed endpoints A and B and carries steady current <span class=\"fl-inline\">I</span> through a uniform magnetic field. Will replacing the bend with a straight segment change the net force on this portion of the wire?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Integrate the force on directed current elements. A uniform field can be taken outside the integral.</p><span class=\"fl-display\">\\mathbf F=I\\left(\\int_A^B d\\boldsymbol\\ell\\right)\\times\\mathbf B=I(\\mathbf r_B-\\mathbf r_A)\\times\\mathbf B.</span><p>The net force is unchanged. Local forces and the torque can still differ because the force acts at different positions. In a nonuniform field the same simplification generally fails.</p>"
   },
   {
    "heading": "Worked example 6A - A loop with zero force and a turning effect",
    "kind": "example",
    "body": "<p>A rectangular loop in the <span class=\"fl-inline\">xy</span> plane has horizontal length <span class=\"fl-inline\">a=0.20\\,\\mathrm m</span> and vertical width <span class=\"fl-inline\">b=0.10\\,\\mathrm m</span>. Its current is <span class=\"fl-inline\">3.0\\,\\mathrm A</span> along <span class=\"fl-inline\">+x</span> on the lower edge. A uniform external field <span class=\"fl-inline\">0.40\\,\\mathrm T</span> points along <span class=\"fl-inline\">+y</span>. Find the force and torque about the center.</p><p><b>Solution.</b> The vertical sides are parallel or antiparallel to the field, so they carry no magnetic force. The lower edge is pushed along <span class=\"fl-inline\">+z</span> and the upper edge along <span class=\"fl-inline\">-z</span>. Each force has magnitude <span class=\"fl-inline\">F=IaB=0.24\\,\\mathrm N</span>. Their sum vanishes.</p><p>The lower force acts at <span class=\"fl-inline\">y=-b/2</span> and the upper force at <span class=\"fl-inline\">y=b/2</span>. Each contributes a <b>negative</b> <span class=\"fl-inline\">x</span> component of torque.</p><span class=\"fl-display\">\\tau_x=(-b/2)F+(b/2)(-F)=-bF=-0.024\\,\\mathrm{N\\,m}.</span><p>The result also follows from <span class=\"fl-inline\">\\boldsymbol\\mu=Iab\\,\\hat{\\mathbf z}</span> and <span class=\"fl-inline\">\\boldsymbol\\tau=\\boldsymbol\\mu\\times\\mathbf B</span>.</p>"
   },
   {
    "heading": "Self-check · Moving the torque origin",
    "kind": "check",
    "body": "<p>Compute the torque again about the midpoint of the lower edge. Does losing the lower force's moment halve the torque?</p>",
    "answer": "<p>The lower force now has zero lever arm, but the upper force has lever arm <span class=\"fl-inline\">b</span> instead of <span class=\"fl-inline\">b/2</span>. It gives the entire <span class=\"fl-inline\">-bF\\,\\hat{\\mathbf x}</span>. More generally, shifting the origin by <span class=\"fl-inline\">\\mathbf d</span> changes the torque by <span class=\"fl-inline\">-\\mathbf d\\times\\mathbf F_{\\rm net}</span>, zero for this force pair.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The magnetic field of steady currents; Ampere's law",
  "page": 14,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-13T-14-15.webp\" alt=\"Ampere Loop · I · right-hand circulation; magnitude falls with radius\"></button><figcaption>An oriented Amperian loop links circulation to the steady current piercing any spanning surface.</figcaption></figure>"
   },
   {
    "body": "<p>Steady currents can contain moving carriers. The assumption of magnetostatics is that the charge and current densities and the fields are time independent in the frame being used. Then <span class=\"fl-inline\">\\epsilon_0\\partial_t\\mathbf E=0</span> and the magnetic field equations in SI units reduce to</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf B=0,\\quad\\nabla \\times\\mathbf B=\\mu_0 \\mathbf j,\\quad\\mu_0 =\\frac1{\\epsilon_0 c^2}</span><p>Taking the divergence of the curl law gives <span class=\"fl-inline\">0=\\mu_0\\nabla\\cdot\\mathbf j</span>. This is exactly what charge continuity requires when <span class=\"fl-inline\">\\partial_t\\rho=0</span>. In a capacitor being charged, the electric field changes and a surface can cut an accumulating plate. The displacement term must then be included.</p>",
    "heading": "The magnetostatic field equations"
   },
   {
    "body": "<p>Integrate <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span> over a volume <span class=\"fl-inline\">V</span>. The divergence theorem gives</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf B\\cdot  d\\mathbf a=0</span><p>A uniform nonzero field through a rectangular box makes the cancellation visible. Opposite faces have equal areas and opposite normals, so their fluxes cancel in pairs. The equation constrains the <b>net</b> outward flux, even when each of several face fluxes is large.</p><p>A field-line drawing around a magnet often stops at its poles. Inside the magnet the field continues, and cutting the magnet produces two smaller dipoles. The zero-flux law permits field lines passing through a plotting window without closing anywhere in that window.</p>",
    "heading": "Zero net magnetic flux"
   },
   {
    "body": "<p>Choose a loop <span class=\"fl-inline\">\\Gamma</span> and a surface <span class=\"fl-inline\">S</span> that it bounds. Set the normal by the right-hand rule for the chosen traversal. Stokes' theorem turns the line integral into a surface integral.</p><span class=\"fl-display\">\\oint_\\Gamma\\mathbf B\\cdot d\\boldsymbol\\ell=\\int_S(\\nabla\\times\\mathbf B)\\cdot d\\mathbf a=\\mu_0\\int_S\\mathbf j\\cdot d\\mathbf a.</span><p>The last integral counts conventional current through the surface with its sign.</p><span class=\"fl-display\">\\oint_\\Gamma\\mathbf B\\cdot  d\\boldsymbol\\ell=\\mu_0 I_\\mathrm{through}</span><p>Two wires piercing <span class=\"fl-inline\">S</span> in opposite directions contribute a difference of currents. A wire carrying a return current outside the loop can affect <span class=\"fl-inline\">\\mathbf B</span> locally without contributing to the circulation. In magnetostatics two spanning surfaces give the same current because their difference forms a closed surface and <span class=\"fl-inline\">\\nabla\\cdot\\mathbf j=0</span>.</p>",
    "heading": "Ampère's circulation law"
   },
   {
    "body": "<p>For a loop of length <span class=\"fl-inline\">L</span>, Ampère's law fixes the mean tangential component. Write <span class=\"fl-inline\">\\hat{\\mathbf t}</span> for the local unit tangent.</p><span class=\"fl-display\">\\overline B_t=\\frac1L\\oint\\mathbf B\\cdot\\hat{\\mathbf t}\\,d\\ell=\\frac{\\mu_0 I_{\\rm through}}{L}.</span><p>When the field is tangent and has constant magnitude along the traversal, the magnitude of the mean equals that local magnitude. Check these conditions before replacing the integral by a single field value times the length. One can also split the path into pieces with known constant projections, including zero.</p><p>For a long straight wire the circular symmetry is about the <b>wire</b>. A circle shifted off that axis can still surround the same current, yet the field varies in strength and direction relative to the path. The circulation stays fixed while the shortcut fails.</p>",
    "heading": "What symmetry adds"
   },
   {
    "body": "<p><b>Problem.</b> Find the field in vacuum <span class=\"fl-inline\">5.0\\,\\mathrm{cm}</span> from a long straight wire carrying <span class=\"fl-inline\">8.0\\,\\mathrm A</span>.</p><p><b>Solution.</b> Take a circular path centered on the wire, well away from its ends and its return current. The field is tangent to the path and has constant magnitude there, so Ampère’s law gives</p><span class=\"fl-display\">B(2\\pi r)=\\mu_0 I,\\qquad B=\\frac{\\mu_0 I}{2\\pi r}.</span><p>With <span class=\"fl-inline\">r=0.050\\,\\mathrm m</span> and <span class=\"fl-inline\">\\mu_0/(2\\pi)\\simeq2.0\\times10^{-7}\\,\\mathrm{T\\,m/A}</span>, the answer is <span class=\"fl-inline\">3.2\\times10^{-5}\\,\\mathrm T</span>. At twice the radius the same circulation is distributed around twice the circumference and the field halves.</p>",
    "heading": "Worked Example 7 - Ampere path around a wire",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> May Ampere's law be simplified to <i>B</i> times loop length for any loop?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>For steady currents, divide Ampère's law by the loop length <span class=\"fl-inline\">L</span>. This determines an average,</p><span class=\"fl-display\">\\frac1L\\oint B_{\\rm tangent}\\,d\\ell=\\frac{\\mu_0 I_{\\rm enc}}{L}.</span><p>The result equals a local field magnitude only with extra information. On a centered circle around an ideal straight wire, symmetry gives a constant tangential field in the positive direction for positive enclosed current. A displaced loop around the same wire can have the same circulation with a varying tangential component.</p>"
   },
   {
    "heading": "Worked example 7A - A circle displaced from the wire",
    "kind": "example",
    "body": "<p>A long straight wire crosses the plane perpendicular to it. A circle of radius <span class=\"fl-inline\">a</span> has its center a distance <span class=\"fl-inline\">a/2</span> from the wire. The wire is thin enough that the entire circle lies outside it. Compare the field magnitudes at the nearest and farthest points with the mean tangential field around the circle.</p><p><b>Solution.</b> For current <span class=\"fl-inline\">I&gt;0</span> out of the page, traverse counterclockwise. The current is enclosed, so the mean tangential component is</p><span class=\"fl-display\">\\overline B_t=\\frac{\\mu_0 I}{2\\pi a}.</span><p>At a distance <span class=\"fl-inline\">s</span> from the wire use a <b>different</b>, concentric circle to get <span class=\"fl-inline\">B(s)=\\mu_0 I/(2\\pi s)</span>. The extreme distances are <span class=\"fl-inline\">a/2</span> and <span class=\"fl-inline\">3a/2</span>, giving</p><span class=\"fl-display\">B_{\\rm near}=2\\overline B_t,\\qquad B_{\\rm far}=\\frac23\\overline B_t.</span><p>At these two points the field is tangent to the displaced circle. Elsewhere both the magnitude and the projection factor can change. The mean follows from the linked current alone.</p>"
   },
   {
    "heading": "Self-check · Moving the circle past the wire",
    "kind": "check",
    "body": "<p>Move the center to a distance <span class=\"fl-inline\">2a</span> from the same wire. What is the circulation now? Is there any point on the new circle where the field of the wire vanishes?</p>",
    "answer": "<p>The wire now lies outside the circle, so the enclosed current and the circulation are zero. Distances to the wire lie between <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">3a</span>. The field magnitude <span class=\"fl-inline\">\\mu_0 I/(2\\pi s)</span> remains positive throughout that interval. Its tangential projection has both signs, giving zero integral.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The magnetic field of a straight wire and of a solenoid; atomic currents",
  "page": 17,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-13T-17-14.webp\" alt=\"Wire Solenoid Atomic · linked current establishes axial flux and circulating potential\"></button><figcaption>Circular wire fields, an axial solenoid field, and aligned atomic moments share one current-based description.</figcaption></figure>"
   },
   {
    "body": "<p>Take the current along <span class=\"fl-inline\">+z</span>. Translations along the wire and rotations about it make each cylindrical field component a function of radius alone. Reflection in a plane containing the wire leaves the source unchanged. Since <span class=\"fl-inline\">\\mathbf B</span> is axial, the field at a point in that plane can have only a component perpendicular to the plane. This is the azimuthal direction.</p><p>On a concentric circle the field is tangent with constant magnitude. For a circle surrounding the whole wire, <span class=\"fl-inline\">2\\pi r B=\\mu_0 I</span>, giving</p><span class=\"fl-display\">B(r)=\\frac{\\mu_0I}{2\\pi r},\\quad\\mathbf B=\\frac{\\mu_0I}{2\\pi r}\\hat{\\boldsymbol\\phi}</span><p>At <span class=\"fl-inline\">1\\,\\mathrm m</span> from a <span class=\"fl-inline\">1\\,\\mathrm A</span> current the ideal field is approximately <span class=\"fl-inline\">2\\times10^{-7}\\,\\mathrm T</span>. The inverse-radius result assumes a long wire with distant return path. Inside a wire of finite radius, use the current within the chosen circle.</p>",
    "heading": "Field of a long straight wire"
   },
   {
    "body": "<p>Put wire 1 on the <span class=\"fl-inline\">z</span> axis and wire 2 at <span class=\"fl-inline\">x=d&gt;0</span>. For positive current along <span class=\"fl-inline\">+z</span> in wire 1, the field at wire 2 is along <span class=\"fl-inline\">+y</span>. If the second current also runs along <span class=\"fl-inline\">+z</span>, the force direction is <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\mathbf y}=-\\hat{\\mathbf x}</span>, toward wire 1.</p><p>Use the exterior field of the first wire and multiply by the current in the second. With <span class=\"fl-inline\">I_1</span> and <span class=\"fl-inline\">I_2</span> denoting magnitudes,</p><span class=\"fl-display\">\\frac FL=\\frac{\\mu_0 I_1I_2}{2\\pi d}</span><p>The same calculation at wire 1 gives the opposite force. Reversing one current changes attraction to repulsion. Reversing both restores the original force. The estimate neglects return conductors, supports and the detailed fields near the ends.</p>",
    "heading": "Forces between parallel currents"
   },
   {
    "body": "<p><b>Problem.</b> Parallel wires <i>0.10 m</i> apart carry <i>3.0 A</i> and <i>5.0 A</i> in the same direction. Find force per length.</p><p><b>Solution.</b> Compute the field of the first wire at the location of the second. A circular Amperian path gives <span class=\"fl-inline\">B_1=\\mu_0 I_1/(2\\pi d)</span>. That field is perpendicular to the current in wire 2, so</p><span class=\"fl-display\">\\frac{F}{L}=I_2B_1=\\frac{\\mu_0I_1I_2}{2\\pi d}=3.0\\times10^{-5}\\,\\mathrm{N/m}.</span><p>For currents along <span class=\"fl-inline\">+z</span> and the second wire to the right of the first, <span class=\"fl-inline\">\\mathbf B_1</span> points along <span class=\"fl-inline\">+y</span> there. The force points along <span class=\"fl-inline\">-x</span>, toward wire 1. Reversing either current alone changes attraction to repulsion.</p>",
    "heading": "Worked Example 8 - Two-wire force",
    "kind": "example"
   },
   {
    "body": "<p>A tightly wound coil has <span class=\"fl-inline\">n</span> turns per unit axial length. Use a rectangular loop with one long side of length <span class=\"fl-inline\">\\ell</span> inside, parallel to the axis, and the return side outside. Far from the ends, the short sides are nearly perpendicular to the field. The spanning surface cuts <span class=\"fl-inline\">n\\ell</span> turns, carrying a total signed current <span class=\"fl-inline\">n\\ell I</span>.</p><span class=\"fl-display\">(B_{\\rm inside}-B_{\\rm outside})\\ell\\simeq\\mu_0 n\\ell I.</span><p>In the long-solenoid approximation the exterior field near the middle is small. Canceling the path length then gives</p><span class=\"fl-display\">B_\\mathrm{inside}\\approx\\mu_0 nI</span><p>Doubling the coil length at fixed turn count halves <span class=\"fl-inline\">n</span> and approximately halves the interior field, provided both coils remain long. A finite coil has return flux and fringing near its ends.</p>",
    "heading": "Field inside a long solenoid"
   },
   {
    "body": "<p><b>Problem.</b> A long, tightly wound solenoid in vacuum has <span class=\"fl-inline\">1200</span> turns per metre and carries <span class=\"fl-inline\">0.80\\,\\mathrm A</span>. Estimate its interior field near the middle.</p><p><b>Solution.</b> Along a long interior segment of length <span class=\"fl-inline\">\\ell</span>, the axial field is nearly constant. A rectangular loop with its return path well outside encloses current <span class=\"fl-inline\">n\\ell I</span>. The two short ends contribute negligible circulation, so <span class=\"fl-inline\">B\\ell\\simeq\\mu_0 n\\ell I</span>.</p><span class=\"fl-display\">B\\simeq\\mu_0 nI=(4\\pi\\times10^{-7})(1200)(0.80)\\,\\mathrm T\\simeq1.21\\times10^{-3}\\,\\mathrm T.</span><p>Near the ends the return field and the change of field along the path become appreciable. The long-solenoid estimate is most useful near the middle of a closely wound coil.</p>",
    "heading": "Worked Example 9 - Long solenoid",
    "kind": "example"
   },
   {
    "body": "<p>The magnetic field of a small current loop at large distance is described by its dipole moment. A material with aligned magnetic moments has a net moment per unit volume <span class=\"fl-inline\">\\mathbf M</span>. A useful way to calculate the field is to replace that magnetization by equivalent bound currents.</p><span class=\"fl-display\">\\text{aligned microscopic moments}\\implies\\text{effective macroscopic bound current}</span><p>Adjacent idealized loops carry opposite currents on their shared edges. For uniform magnetization the interior edges cancel, leaving circulation on the outside. The equivalent surface current per unit width is</p><span class=\"fl-display\">\\mathbf K_{\\rm b}=\\mathbf M\\times\\hat{\\mathbf n}.</span><p>For a cylinder magnetized along <span class=\"fl-inline\">+z</span>, the outward normal on its side is radial. The current there runs in the azimuthal direction, like a solenoid winding. On the end faces <span class=\"fl-inline\">\\mathbf M</span> is normal to the surface, so <span class=\"fl-inline\">\\mathbf K_{\\rm b}=0</span>. If the magnetization varies, a volume current <span class=\"fl-inline\">\\nabla\\times\\mathbf M</span> may also be present.</p><p>This construction predicts the macroscopic field of aligned moments. Electron spin is intrinsically quantum mechanical. The equivalent loops do not specify microscopic orbits or a material surface rotating with the electron.</p>",
    "heading": "Atomic currents and permanent magnets"
   },
   {
    "body": "<p><b>Question.</b> Why does a long straight wire produce an exterior field proportional to <span class=\"fl-inline\">1/r</span>?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>A circle surrounding the full current has circulation <span class=\"fl-inline\">\\mu_0 I</span>, independent of its radius. Doubling the radius doubles the circumference over which the same circulation is distributed. Since the field is tangent and constant in magnitude along each concentric circle, its magnitude halves.</p>"
   },
   {
    "heading": "Worked example 9A - Where is the field strongest inside a wire?",
    "kind": "example",
    "body": "<p>Return to the long round wire with <span class=\"fl-inline\">j_z(r)=j_0(1-r^2/a^2)</span> for <span class=\"fl-inline\">r\\le a</span> and no current outside. With <span class=\"fl-inline\">j_0&gt;0</span>, compare the magnetic field at <span class=\"fl-inline\">r=a/2</span> with that at the surface. Does the field reach its maximum at the surface?</p><p><b>Solution.</b> Put <span class=\"fl-inline\">s=r/a</span>. The current through the inner disk is the fraction <span class=\"fl-inline\">2s^2-s^4</span> of the full current. Divide the two Ampère equations for the inner circle and the surface.</p><span class=\"fl-display\">\\frac{B(r)}{B(a)}=\\frac{I(r)}{I(a)}\\frac{a}{r}=2s-s^3.</span><p>At half radius the enclosed fraction is <span class=\"fl-inline\">7/16</span> and the circumference is halved. Thus <span class=\"fl-inline\">B(a/2)/B(a)=7/8</span>. Differentiating the field ratio gives <span class=\"fl-inline\">2-3s^2</span>, which changes sign at <span class=\"fl-inline\">s=\\sqrt{2/3}</span>.</p><span class=\"fl-display\">\\frac{B_{\\max}}{B(a)}=\\frac43\\sqrt{\\frac23}\\simeq1.089.</span><p>The field peaks inside. Near the edge the additional current is too small to compensate for the increasing circumference, and outside the field decreases as <span class=\"fl-inline\">1/r</span>.</p>"
   },
   {
    "heading": "Self-check · Redistribute the same current",
    "kind": "check",
    "body": "<p>Keep the radius <span class=\"fl-inline\">a</span> and total current fixed but redistribute the current uniformly over the cross section. What happens to <span class=\"fl-inline\">B(a/2)</span>, <span class=\"fl-inline\">B(a)</span> and the field outside?</p>",
    "answer": "<p>With uniform current density the fraction of total current inside radius <span class=\"fl-inline\">r</span> is <span class=\"fl-inline\">(r/a)^2</span>. For each Amperian circle divide the enclosed current by its circumference to compare the fields,</p><span class=\"fl-display\">\\frac{B(r)}{B(a)}=\\frac{r^2}{a^2}\\frac ar=\\frac ra,\\qquad 0&lt;r\\le a.</span><p>The half-radius value falls from <span class=\"fl-inline\">7B(a)/8</span> to <span class=\"fl-inline\">B(a)/2</span>. At the surface and outside it, both current distributions enclose the same total current and produce identical fields.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The relativity of magnetic and electric fields",
  "page": 20,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-13T-20-12.webp\" alt=\"Relativity Superposition Rhr · + - · direction is tangent; density represents magnitude\"></button><figcaption>A wire has different charge-current mixtures in different frames while paired handed rules preserve observations.</figcaption></figure>"
   },
   {
    "body": "<p>Take a long, straight, ideal wire along <span class=\"fl-inline\">x</span>. In the lattice frame it is neutral, the positive ions are stationary and the electrons drift at <span class=\"fl-inline\">+v\\hat{\\mathbf x}</span>. The conventional current therefore points along <span class=\"fl-inline\">-x</span>. Assume no applied exterior electric field. A positive probe moves parallel to the electrons at their drift speed, at a point on the positive <span class=\"fl-inline\">y</span> side of the wire.</p><span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B)\\quad\\text{uses fields and velocity from one frame}</span><p>In the lattice frame the magnetic field there points along <span class=\"fl-inline\">-z</span>. The force <span class=\"fl-inline\">qv\\hat{\\mathbf x}\\times(-B\\hat{\\mathbf z})</span> points along <span class=\"fl-inline\">+y</span>, away from the wire. In the instantaneous rest frame of the probe its velocity is zero, so the magnetic part of the force vanishes. The wire's transformed charge density must account for an outward electric force. We can find it by transforming the two carrier populations separately.</p>",
    "heading": "One interaction in two frames"
   },
   {
    "body": "<p>Tag a fixed population of charges. In its own rest frame the tagged section has length <span class=\"fl-inline\">L_0</span>, transverse area <span class=\"fl-inline\">A</span> and signed charge density <span class=\"fl-inline\">\\rho_0</span>. Its charge is <span class=\"fl-inline\">Q=\\rho_0 L_0 A</span>. In a frame where this population moves along the length, simultaneous measurements give <span class=\"fl-inline\">L=L_0/\\gamma</span> and the same transverse area. Thus</p><span class=\"fl-display\">\\rho=\\frac{Q}{AL}=\\frac{\\rho_0L_0}{L}.</span><span class=\"fl-display\">\\rho =\\gamma \\rho _0,\\quad\\gamma =\\frac1{\\sqrt{1-v^2/c^2}}</span><p>The sign is preserved for this <b>single</b> population. The charge of each particle is unchanged. A conducting wire has at least two populations with different rest frames, so a common length-contraction factor cannot generally be applied to the sum of their densities.</p>",
    "heading": "Charge invariance and density change"
   },
   {
    "body": "<p><b>Problem.</b> A carrier population has rest density magnitude <i>2.0 C m<sup>−3</sup></i> and moves with <i>γ=1.25</i>. Find its density magnitude in the laboratory.</p><p><b>Solution.</b> Tag a section of the carrier stream with rest length <span class=\"fl-inline\">L_0</span> and cross section <span class=\"fl-inline\">A</span>. At a common lab time its length is <span class=\"fl-inline\">L_0/\\gamma</span>, while its transverse area is still <span class=\"fl-inline\">A</span>. The charge of the tagged population is unchanged.</p><span class=\"fl-display\">|\\rho|=\\frac{|\\rho_0|AL_0}{AL_0/\\gamma}=\\gamma|\\rho_0|=2.5\\,\\mathrm{C/m^3}.</span><p>A wire generally contains more than one population. Apply the transformation to each signed density and its current before drawing conclusions about neutrality.</p>",
    "heading": "Worked Example 10 - Moving density",
    "kind": "example"
   },
   {
    "body": "<p>Write the lattice-frame densities as <span class=\"fl-inline\">\\rho_+&gt;0</span> for the positive lattice and <span class=\"fl-inline\">\\rho_-=-\\rho_+</span> for the electrons. In the primed frame moving with the electrons, the lattice moves at <span class=\"fl-inline\">-v</span>. Its density magnitude increases. The electrons are now at rest, so their density magnitude decreases.</p><span class=\"fl-display\">\\rho'_+=\\gamma\\rho_+,\\qquad \\rho'_-=\\frac{\\rho_-}{\\gamma}=-\\frac{\\rho_+}{\\gamma}.</span><p>Adding and using <span class=\"fl-inline\">1/\\gamma^2=1-v^2/c^2</span> gives</p><span class=\"fl-display\">\\rho '=\\rho _+\\left(\\gamma -\\frac1\\gamma \\right)=\\gamma \\rho _+\\frac{v^2}{c^2}</span><p>The wire is positive in this frame. At small drift speed the residual density is only about <span class=\"fl-inline\">\\rho_+v^2/c^2</span>, because the two large signed contributions nearly cancel. The same calculation applies to line density since the transverse area is unchanged. An arbitrary boost along the wire can be handled using the four-current.</p>",
    "heading": "The charge imbalance in the electron frame"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">\\lambda_+</span> be the positive lattice charge per length in the lattice frame and <span class=\"fl-inline\">r</span> the probe distance. The current magnitude is <span class=\"fl-inline\">\\lambda_+v</span>. The lattice-frame magnetic force on the positive probe is</p><span class=\"fl-display\">F_y=qv\\frac{\\mu_0\\lambda_+ v}{2\\pi r}.</span><p>The electron frame sees <span class=\"fl-inline\">\\lambda'=\\gamma\\lambda_+v^2/c^2</span>. The electric field of this long line gives</p><span class=\"fl-display\">F_y'=\\frac{q\\lambda'}{2\\pi\\epsilon_0r}=\\gamma F_y,</span><p>using <span class=\"fl-inline\">1/(\\epsilon_0 c^2)=\\mu_0</span>. The forces differ numerically because their rates refer to different coordinate times. Along the instantaneously comoving probe worldline, <span class=\"fl-inline\">dx=v\\,dt</span>, so <span class=\"fl-inline\">dt'=\\gamma(dt-v\\,dx/c^2)=dt/\\gamma</span>. Over a short interval for which the rates can be treated as constant,</p><span class=\"fl-display\">F_y'=\\gamma  F_y,\\quad\\Delta t'=\\frac{\\Delta t}{\\gamma }\\implies\\Delta p_y'=\\Delta p_y</span><p>A boost along <span class=\"fl-inline\">x</span> leaves the transverse momentum component unchanged. This checks the common impulse. For finite deflections, transform the events along the actual path instead of extrapolating the instantaneous time ratio.</p>",
    "heading": "Comparing transverse forces at the same event"
   },
   {
    "body": "<p>At one instant draw curves tangent to the field in a specified frame. Their directions use values of the functions</p><span class=\"fl-display\">\\mathbf E=\\mathbf E(\\mathbf x,t),\\quad\\mathbf B=\\mathbf B(\\mathbf x,t)</span><p>Changing frame changes both the field components and which events have the same time coordinate. In the ideal wire example one observer draws no external electric lines. The comoving observer draws a radial electric field. Assigning one velocity to a permanent collection of field lines would miss this change.</p><p>A pulse can still propagate at a well-defined speed. Follow a recognizable peak past two detectors and compare their arrival times. This tracks a feature of the solution without assuming that any single line in a static picture is a material object.</p>",
    "heading": "What a field-line drawing represents"
   },
   {
    "body": "<p><b>Question.</b> Can a wire neutral in its rest frame have nonzero charge density in another frame?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. If a frame moves with speed <span class=\"fl-inline\">u</span> along the wire in the <span class=\"fl-inline\">+x</span> direction, the charge and current densities transform together.</p><span class=\"fl-display\">\\rho'=\\gamma_u\\left(\\rho-\\frac{u j_x}{c^2}\\right).</span><p>For <span class=\"fl-inline\">\\rho=0</span> and <span class=\"fl-inline\">j_x\\ne0</span>, a nonzero boost gives <span class=\"fl-inline\">\\rho'=-\\gamma_u u j_x/c^2</span>. The two carrier populations have different velocities, so their densities change differently. Reversing the boost reverses the sign of the new charge density.</p>"
   },
   {
    "heading": "Self-check · A numerical impulse comparison",
    "kind": "check",
    "body": "<p>For a model beam with <span class=\"fl-inline\">v=0.60c</span>, suppose the lattice-frame transverse force at the specified event is <span class=\"fl-inline\">8.0\\,\\mathrm{nN}</span>. Compare the comoving force and the impulses over a short interval of <span class=\"fl-inline\">5.0\\,\\mathrm{ns}</span> in the lattice frame, neglecting changes of speed and force.</p>",
    "answer": "<p>Here <span class=\"fl-inline\">\\gamma=1.25</span>, so the comoving force is <span class=\"fl-inline\">10\\,\\mathrm{nN}</span> and the elapsed time in that frame is <span class=\"fl-inline\">4.0\\,\\mathrm{ns}</span>. The products agree.</p><span class=\"fl-display\">\\Delta p_y=(8.0\\,\\mathrm{nN})(5.0\\,\\mathrm{ns})=4.0\\times10^{-17}\\,\\mathrm{N\\,s}=\\Delta p'_y.</span><p>The high speed makes the frame factors easy to see. It would be unrealistic as a drift speed in a metal wire.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "The transformation of currents and charges",
  "page": 23,
  "groups": [
   {
    "body": "<p>For one carrier population with signed rest density <span class=\"fl-inline\">\\rho_0</span>, a frame in which it moves at velocity <span class=\"fl-inline\">\\mathbf v</span> measures <span class=\"fl-inline\">\\rho=\\gamma_v\\rho_0</span> and <span class=\"fl-inline\">\\mathbf j=\\rho\\mathbf v</span>. Multiply the four-velocity by <span class=\"fl-inline\">\\rho_0</span> to obtain the four-current.</p><span class=\"fl-display\">\\rho_0\\gamma_v(c,\\mathbf v)=(c\\rho,\\rho\\mathbf v).</span><span class=\"fl-display\">J^\\mu =(c\\rho ,\\mathbf j)</span><p>All four components have units of current per area. The difference of the squared time and space components is invariant. For this population,</p><span class=\"fl-display\">c^2\\rho^2-|\\mathbf j|^2=\\gamma_v^2\\rho_0^2(c^2-v^2)=c^2\\rho_0^2.</span><p>For many species add their four-currents before evaluating this expression. A neutral wire carrying nonzero current has <span class=\"fl-inline\">c^2\\rho^2-|\\mathbf j|^2&lt;0</span>. It cannot be brought to a frame of zero current, because in that frame the same invariant would have to be nonnegative.</p>",
    "heading": "Charge and current as a four-current"
   },
   {
    "body": "<p>Take a frame moving at <span class=\"fl-inline\">u\\hat{\\mathbf x}</span> relative to the original one, so <span class=\"fl-inline\">x'=\\gamma_u(x-ut)</span>. Mix the two components <span class=\"fl-inline\">c\\rho</span> and <span class=\"fl-inline\">j_x</span> just as a spacetime boost mixes <span class=\"fl-inline\">ct</span> and <span class=\"fl-inline\">x</span>.</p><span class=\"fl-display\">c\\rho'=\\gamma_u\\left(c\\rho-\\frac{u}{c}j_x\\right),\\qquad j_x'=\\gamma_u\\left(j_x-\\frac{u}{c}(c\\rho)\\right).</span><p>Divide the first relation by <span class=\"fl-inline\">c</span> and leave the transverse components alone.</p><span class=\"fl-display\">\\rho '=\\gamma _u\\left(\\rho -\\frac{uj_x}{c^2}\\right),\\quad j_x'=\\gamma _u(j_x-u\\rho ),\\quad j_y'=j_y,\\quad j_z'=j_z</span><p>The factor <span class=\"fl-inline\">1/c^2</span> makes <span class=\"fl-inline\">u j_x/c^2</span> a charge density. For <span class=\"fl-inline\">j_x=0</span> and <span class=\"fl-inline\">\\rho\\ne0</span> the boosted source carries current <span class=\"fl-inline\">-\\gamma_u u\\rho</span>. For <span class=\"fl-inline\">\\rho=0</span> and <span class=\"fl-inline\">j_x\\ne0</span> the new charge density is <span class=\"fl-inline\">-\\gamma_u u j_x/c^2</span>. These are source transformations. Predicting a force also requires the fields and probe velocity in the same frame.</p>",
    "heading": "Lorentz transformation of density and current"
   },
   {
    "body": "<p><b>Problem.</b> In one frame, <i>ρ=0</i> and <i>j<sub>x</sub>=4.0 A m<sup>−2</sup></i>. For a low-speed boost <i>u</i>, determine the sign of <i>ρ'</i> when <i>u&gt;0</i>.</p><p><b>Solution.</b> For a frame moving at speed <span class=\"fl-inline\">u</span> in the positive <span class=\"fl-inline\">x</span> direction, charge density and longitudinal current density mix.</p><span class=\"fl-display\">\\rho'=\\gamma_u\\left(\\rho-\\frac{u j_x}{c^2}\\right)=-\\gamma_u\\frac{u j_x}{c^2}.</span><p>Both <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">j_x</span> are positive, so the density is negative. At low speed one may replace <span class=\"fl-inline\">\\gamma_u</span> by one. At <span class=\"fl-inline\">u=1000\\,\\mathrm{m/s}</span> the given current density produces about <span class=\"fl-inline\">-4.4\\times10^{-14}\\,\\mathrm{C/m^3}</span>. Its small size explains why the density change is easy to overlook.</p>",
    "heading": "Worked Example 11 - Neutral current under a boost",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A single carrier population has charge density <span class=\"fl-inline\">\\rho</span> and current density <span class=\"fl-inline\">j_x=\\rho v</span> in a laboratory. Boost along <span class=\"fl-inline\">x</span> at speed <span class=\"fl-inline\">u=v</span>. What current and charge density does the new observer measure?</p><p><b>Solution.</b> Use the transformation of the parallel current. In the new frame the observer moves with the carriers, so the two terms cancel.</p><span class=\"fl-display\">j'_x=\\gamma_v(j_x-v\\rho)=0.</span><p>The density changes too. Substitute the same laboratory current in the time component of the four-current.</p><span class=\"fl-display\">\\rho'=\\gamma_v(\\rho-vj_x/c^2)=\\rho/\\gamma_v.</span><p>This recovers the proper charge density. A wire may have two populations moving differently. A boost that stops the electrons also sets the lattice in motion, so the single-population conclusion cannot be applied to the entire wire.</p>",
    "heading": "Worked Example 12 - Four-current rest check",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Is electric charge itself changed by motion?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Each carrier retains its charge under a boost. Counting a specified set of carriers gives the same total. A density measurement uses a volume at one time in the chosen frame, and a different frame takes a different simultaneous slice of the moving population. Thus the charge per unit volume can change.</p>"
   },
   {
    "heading": "Self-check · Can a boost remove this current?",
    "kind": "check",
    "body": "<p>In units of <span class=\"fl-inline\">\\mathrm{A/m^2}</span> a source has <span class=\"fl-inline\">(c\\rho,j_x)=(3,5)</span> with no transverse current. Is there a frame where the charge density vanishes? Can you find a frame where the current vanishes?</p>",
    "answer": "<p>To set <span class=\"fl-inline\">c\\rho'=0</span>, use <span class=\"fl-inline\">u/c=3/5</span> and <span class=\"fl-inline\">\\gamma_u=5/4</span>. The other component becomes</p><span class=\"fl-display\">j_x'=\\frac54\\left(5-\\frac35\\,3\\right)\\,\\mathrm{A/m^2}=4\\,\\mathrm{A/m^2}.</span><p>The invariant is <span class=\"fl-inline\">3^2-5^2=-16</span> in the squared units. Zero current would give a nonnegative value, so it is impossible. Formally the longitudinal boost needed would be <span class=\"fl-inline\">u/c=5/3</span>.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Superposition; the right-hand rule",
  "page": 24,
  "groups": [
   {
    "body": "<p>Let <span class=\"fl-inline\">\\mathbf B_1</span> and <span class=\"fl-inline\">\\mathbf B_2</span> be fields of two steady, prescribed currents in vacuum with compatible boundary data. Taking the curl and divergence of their sum gives</p><span class=\"fl-display\">\\nabla\\times(\\mathbf B_1+\\mathbf B_2)=\\mu_0(\\mathbf j_1+\\mathbf j_2),\\qquad \\nabla\\cdot(\\mathbf B_1+\\mathbf B_2)=0.</span><p>The sum therefore satisfies the field equations for the combined current. Repeating the argument gives</p><span class=\"fl-display\">\\mathbf B_\\mathrm{total}=\\sum_k\\mathbf B_k</span><p>Field components add with their signs. For two equal parallel currents along <span class=\"fl-inline\">z</span> at <span class=\"fl-inline\">x=\\pm a,\\ y=0</span>, the fields cancel along <span class=\"fl-inline\">x=y=0</span>. Away from that line the two vectors need not be opposite, even at equal distances from the wires. A nonlinear magnetic material can also change the induced currents when a second applied source is introduced, so the separate responses may no longer add.</p>",
    "heading": "Linear superposition of magnetic fields"
   },
   {
    "body": "<p>Reflect a spatial arrangement by an orthogonal matrix <span class=\"fl-inline\">R</span> with <span class=\"fl-inline\">\\det R=-1</span>. A polar vector <span class=\"fl-inline\">\\mathbf v</span> transforms to <span class=\"fl-inline\">R\\mathbf v</span>. The cross product of two polar vectors has an additional sign because the reflection reverses orientation.</p><span class=\"fl-display\">(R\\mathbf a)\\times(R\\mathbf b)=(\\det R)R(\\mathbf a\\times\\mathbf b).</span><p>The magnetic field generated by a current transforms like such a cross product.</p><span class=\"fl-display\">\\mathbf B\\text{ is axial},\\quad\\mathbf E,\\mathbf v,\\mathbf F\\text{ are polar}</span><p>For inversion <span class=\"fl-inline\">R=-I</span>, all polar components reverse while the magnetic field is unchanged. For reflection of just <span class=\"fl-inline\">x</span>, a polar vector changes its <span class=\"fl-inline\">x</span> component only, while an axial vector changes its <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span> components. The magnetic force <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B</span> transforms as a polar vector because the two orientation factors multiply to one. These are statements about spatial reflection in classical electromagnetism.</p>",
    "heading": "Polar and axial vectors"
   },
   {
    "body": "<p>A handed convention enters twice when predicting the force of one current on a second.</p><span class=\"fl-display\">\\mathbf j_1\\xrightarrow{\\text{handed rule}}\\mathbf B_1\\xrightarrow{\\text{same convention}}\\mathbf f_2</span><p>Changing how the cross product is defined reverses the magnetic vector assigned to a given source current. The product used to compute force reverses too. The two changes cancel for the measured force, so parallel currents still attract. This convention change leaves the apparatus alone. Physically reversing just one current does change the experiment and reverses the force.</p>",
    "heading": "Why a consistent handedness gives the same force"
   },
   {
    "body": "<p><b>Problem.</b> Two parallel long wires carry equal currents in the same direction. What is the field exactly midway between them? Can they still attract?</p><p><b>Solution.</b> Let both currents point along <span class=\"fl-inline\">+z</span>, with the wires at <span class=\"fl-inline\">x=\\pm a</span>. At the origin each contributes a field of magnitude <span class=\"fl-inline\">\\mu_0 I/(2\\pi a)</span>. The left wire gives <span class=\"fl-inline\">+\\hat{\\mathbf y}</span> and the right wire gives <span class=\"fl-inline\">-\\hat{\\mathbf y}</span>, so the vector sum is zero.</p><p>At the right wire the field due to the left one points along <span class=\"fl-inline\">+y</span> and comes from a distance <span class=\"fl-inline\">2a</span>. The magnetic force on the right wire per unit length is</p><span class=\"fl-display\">\\frac{\\mathbf F}{L}=-\\frac{\\mu_0 I^2}{4\\pi a}\\hat{\\mathbf x}.</span><p>That force is toward the other wire. Cancellation at the midpoint applies only to the field evaluated there.</p>",
    "heading": "Worked Example 13 - Magnetic superposition",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Redefine every cross product using the opposite handed convention while keeping the physical currents, velocities and charges fixed. Does any observed force change?</p><p><b>Solution.</b> Call the new product <span class=\"fl-inline\">\\times'</span> so that <span class=\"fl-inline\">\\mathbf a\\times'\\mathbf b=-\\mathbf a\\times\\mathbf b</span>. The field assigned to a given source current by Biot–Savart changes sign because that formula uses one cross product. Thus <span class=\"fl-inline\">\\mathbf B'=-\\mathbf B</span>.</p><span class=\"fl-display\">q\\mathbf v\\times'\\mathbf B'=-q\\mathbf v\\times(-\\mathbf B)=q\\mathbf v\\times\\mathbf B.</span><p>Both conventions predict the same acceleration. A spurious sign change appears if the field is assigned with one rule and the force evaluated with the other.</p>",
    "heading": "Worked Example 14 - Handedness audit",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Would switching every right-hand convention to a left-hand convention reverse observed wire attraction?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The magnetic field is an axial vector. Reversing the cross-product convention changes the sign assigned to the magnetic field of a current. The cross product in the force law changes sign too. If <span class=\"fl-inline\">\\times_L</span> denotes the reversed convention,</p><span class=\"fl-display\">\\mathbf v\\times_L(-\\mathbf B)=\\mathbf v\\times\\mathbf B.</span><p>The measured force between the wires is unchanged. Changing only one of the two rules would give an inconsistent prediction.</p>"
   },
   {
    "heading": "Worked example 14A - Equidistant from two wires",
    "kind": "example",
    "body": "<p>Long wires at <span class=\"fl-inline\">(x,y)=(-a,0)</span> and <span class=\"fl-inline\">(a,0)</span> carry equal currents <span class=\"fl-inline\">I</span> along <span class=\"fl-inline\">+z</span>. Find the field at <span class=\"fl-inline\">(0,y)</span>, then evaluate it at <span class=\"fl-inline\">y=a</span>. Why does equal distance fail to guarantee cancellation?</p><p><b>Solution.</b> The transverse displacement vectors from the two wires are <span class=\"fl-inline\">(a,y,0)</span> and <span class=\"fl-inline\">(-a,y,0)</span>. For one wire use <span class=\"fl-inline\">\\mathbf B=\\mu_0 I(\\hat{\\mathbf z}\\times\\mathbf s)/(2\\pi s^2)</span>. Both denominators contain <span class=\"fl-inline\">a^2+y^2</span>. The two numerators are proportional to <span class=\"fl-inline\">(-y,a,0)</span> and <span class=\"fl-inline\">(-y,-a,0)</span>.</p><span class=\"fl-display\">\\mathbf B(0,y)=-\\frac{\\mu_0 I y}{\\pi(a^2+y^2)}\\,\\hat{\\mathbf x}.</span><p>The <span class=\"fl-inline\">y</span> components cancel, while the <span class=\"fl-inline\">x</span> components add. At <span class=\"fl-inline\">y=0</span> both components vanish. At <span class=\"fl-inline\">y=a</span> the field is <span class=\"fl-inline\">-\\mu_0 I\\hat{\\mathbf x}/(2\\pi a)</span>, despite equal distances to the wires.</p>"
   },
   {
    "heading": "Self-check · Far from the pair",
    "kind": "check",
    "body": "<p>For <span class=\"fl-inline\">y\\gg a</span> compare the combined field with that of a single wire on the central axis. What current should that wire carry? What happens to the leading term if one original current reverses?</p>",
    "answer": "<p>The equal-current result becomes <span class=\"fl-inline\">-\\mu_0 I\\hat{\\mathbf x}/(\\pi y)</span>, as for one wire carrying <span class=\"fl-inline\">2I</span> along <span class=\"fl-inline\">+z</span>. Reversing the right-hand wire cancels the <span class=\"fl-inline\">x</span> components and reinforces the <span class=\"fl-inline\">y</span> components.</p><span class=\"fl-display\">\\mathbf B_{\\rm opposite}(0,y)=\\frac{\\mu_0 I a}{\\pi(a^2+y^2)}\\hat{\\mathbf y}.</span><p>This decays as <span class=\"fl-inline\">1/y^2</span>. The net current is zero, removing the leading <span class=\"fl-inline\">1/y</span> term.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 28,
  "groups": [
   {
    "body": "<ul><li>The Lorentz force is <i>q(</i> <b><i>E</i></b> <i>+</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b> <i>)</i>; its magnetic part is transverse and performs no work on an ideal point charge.</li><li>A single carrier population has <b><i>j</i></b> <i>=ρ</i> <b><i>v</i></b> <i>=nq</i> <b><i>v</i></b>, and current is the oriented flux of <b><i>j</i></b>.</li><li>Charge conservation is <i>∮</i> <b><i>j</i></b> <i>· d</i> <b><i>a</i></b> <i>=-dQ/dt</i>, locally ∇ <i>·</i> <b><i>j</i></b> <i>=-∂ρ/∂ t</i>.</li><li>Magnetic force density is <b><i>j</i></b> <i>×</i> <b><i>B</i></b>, reducing to <i>I d</i> <b><i>ℓ</i></b> <i>×</i> <b><i>B</i></b> for a thin wire.</li><li>Magnetostatics uses ∇ <i>·</i> <b><i>B</i></b> <i>=0</i> and ∇ <i>×</i> <b><i>B</i></b> <i>=μ<sub>0</sub></i> <b><i>j</i></b>, with steady, divergence-free current.</li><li>Ampere's law relates field circulation to current through an oriented loop; symmetry is required to extract local field easily.</li><li>A long wire gives <i>B=μ<sub>0</sub>I/(2π r)</i>; a long ideal solenoid gives <i>B≈μ<sub>0</sub>nI</i>.</li><li>Parallel currents attract and opposite currents repel under the long-wire approximation.</li><li>Permanent magnets arise from aligned microscopic magnetic moments, described macroscopically as bound currents.</li><li>Electric and magnetic fields are frame-dependent parts of one interaction; charge density and current form a four-current.</li><li>Magnetostatic fields superpose linearly for prescribed currents.</li><li>Magnetic field is axial, but complete electromagnetic observations are independent of a consistent handed convention.</li></ul><p><b>Checking a magnetic-force calculation.</b> Specify the observation frame and the local current or particle velocity. Use symmetry to decide which components can survive before integrating. In a fixed field, reversing the charge or the velocity reverses the magnetic force <span class=\"fl-inline\">q\\mathbf v\\times\\mathbf B</span>. Changing an integration normal instead reverses the signs used to report flux and circulation without reversing a physical force. For a steady-current argument, check that no charge is building up at a junction.</p>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B),\\quad P_B=0</span><span class=\"fl-display\">\\mathbf j=\\rho \\mathbf v=nq\\mathbf v,\\quad I=\\int_S\\mathbf j\\cdot  d\\mathbf a</span><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf j\\cdot  d\\mathbf a=-\\frac d{dt}\\int_V\\rho \\,dV,\\quad\\nabla \\cdot \\mathbf j=-\\frac{\\partial \\rho }{\\partial t}</span><span class=\"fl-display\">\\mathbf f=\\mathbf j\\times\\mathbf B,\\quad d\\mathbf F=I\\,d\\boldsymbol\\ell\\times\\mathbf B</span><span class=\"fl-display\">\\nabla \\cdot \\mathbf B=0,\\quad\\nabla \\times\\mathbf B=\\mu_0 \\mathbf j,\\quad\\oint\\mathbf B\\cdot  d\\boldsymbol\\ell=\\mu_0 I_\\mathrm{through}</span><span class=\"fl-display\">B_\\mathrm{wire}=\\frac{\\mu_0I}{2\\pi r},\\quad\\frac FL=\\frac{\\mu_0 I_1I_2}{2\\pi d},\\quad B_\\mathrm{solenoid}\\approx\\mu_0 nI</span><span class=\"fl-display\">\\rho =\\gamma \\rho _0,\\quad\\gamma =\\frac1{\\sqrt{1-v^2/c^2}},\\quad J^\\mu =(c\\rho ,\\mathbf j)</span><span class=\"fl-display\">\\rho '=\\gamma _u\\left(\\rho -\\frac{uj_x}{c^2}\\right),\\quad j_x'=\\gamma _u(j_x-u\\rho ),\\quad j_y'=j_y,\\quad j_z'=j_z</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Amperian loop:</b> An oriented closed path chosen to evaluate magnetic circulation. <b>Ampere's law:</b> The steady-current relation between magnetic circulation and linked current. <b>Axial vector:</b> A quantity such as magnetic field that gains an extra sign relative to polar vectors under spatial reflection. <b>Charge conservation:</b> The local statement that charge inventory changes only through current flow. <b>Continuity equation:</b> ∇ <i>·</i> <b><i>j</i></b> <i>=-∂ρ/∂ t</i>. <b>Conventional current:</b> Direction of positive-charge transport. <b>Current density:</b> Signed charge flow per normal area per time. <b>Drift velocity:</b> Mean directed carrier velocity superposed on random motion. <b>Four-current:</b> Relativistic source vector <i>J<sup>μ</sup>=(cρ,</i> <b><i>j</i></b> <i>)</i>. <b>Handed convention:</b> An orientation choice defining cross products and curls. <b>Lorentz force:</b> Combined electric and magnetic force on a charge. <b>Magnetostatics:</b> Approximation involving time-independent current densities and magnetic fields. <b>Magnetic</b> <b>flux:</b> Surface integral of the normal magnetic field. <b>Solenoid:</b> A closely wound helical coil approximating many circular current loops. <b>Superposition:</b> Vector addition of fields from separately prescribed sources in a linear theory. <b>Tesla:</b> SI magnetic-field unit. <b>Vector current element:</b> <i>I d</i> <b><i>ℓ</i></b>, oriented with conventional current.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
