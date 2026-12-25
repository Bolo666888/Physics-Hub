Feynman.add('2-14', 'lessons', [
 {
  "id": "1",
  "title": "The vector potential",
  "page": 5,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-14T-05-16.webp\" alt=\"Vector Potential Streamlines · + · direction is tangent; density represents magnitude\"></button><figcaption>Different vector-potential patterns can have the same curl and therefore the same magnetic field.</figcaption></figure>"
   },
   {
    "body": "<p>Start with the field identity before choosing coordinates. What potential representation automatically satisfies zero magnetic divergence? Because the divergence of every curl vanishes, a divergence-free magnetic field can be represented locally as the curl of a vector field called the vector potential.</p><p><b>Derivation route.</b> Start from the magnetostatic constraint ∇ <i>·</i> <b><i>B</i></b> <i>=0</i>. Use the vector-calculus identity ∇ <i>·(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=0</i> and define <b><i>A</i></b> so that its curl equals the observed field. The central relation is</p><span class=\"fl-display\">\\mathbf B=\\nabla \\times\\mathbf A</span><p><b>Physical meaning.</b> Vector potential is one derivative upstream from magnetic field. Its components are not magnetic-force components, and its units are tesla-meter or weber per meter.</p><p><b>Evidence and verification.</b> Taking the divergence of the defining equation reproduces the magnetic-flux law identically. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> Global existence can depend on topology and boundary conditions; this chapter treats ordinary magnetostatic regions and standard gauges. <b>Reasoning hazard:</b> Trying to write a general magnetic field as the gradient of one scalar would force its curl to vanish, contradicting current-carrying regions. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Why magnetism needs a vector potential"
   },
   {
    "body": "<p><b>Problem.</b> Verify that <b><i>A</i></b><i><sub>1</sub>=xB<sub>0</sub></i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span> and <b><i>A</i></b><i><sub>2</sub>=-yB<sub>0</sub></i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span> produce <b><i>B</i></b> <i>=B<sub>0</sub></i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>.</p><p><b>Solution.</b> For <b><i>A</i></b><i><sub>1</sub></i>, <i>B<sub>z</sub>=∂ A<sub>y</sub>/∂ x=B<sub>0</sub></i>. For <b><i>A</i></b><i><sub>2</sub></i>, <i>B<sub>z</sub>=-∂ A<sub>x</sub>/∂ y=B<sub>0</sub></i>. Their difference is a gradient and their curls agree.</p><p><b>Interpretation and check.</b> Different component patterns can represent identical magnetism.</p>",
    "heading": "Worked Example 1 - Two gauges for one uniform field",
    "kind": "example"
   },
   {
    "body": "<p>Separate gauge choice from gauge-invariant content. Why is vector potential not unique? Adding the gradient of any sufficiently smooth scalar field changes neither the curl nor the magnetic field. This freedom is called a gauge transformation.</p><p><b>Derivation route.</b> Let <b><i>A</i></b> <i>'=</i> <b><i>A</i></b> <i>+</i> ∇ <i>ψ</i>. Take the curl and use ∇ <i>×</i> ∇ <i>ψ=0</i>. The central relation is</p><span class=\"fl-display\">\\mathbf A'=\\mathbf A+\\nabla \\psi\\implies\\nabla \\times\\mathbf A'=\\mathbf B</span><p><b>Physical meaning.</b> Two visibly different vector fields can encode the same magnetism. A gauge choice selects a convenient representative, not a different physical field.</p><p><b>Evidence and verification.</b> For uniform <b><i>B</i></b> <i>=B<sub>0</sub></i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>, both <b><i>A</i></b> <i>=xB<sub>0</sub></i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span> and <b><i>A</i></b> <i>=-yB<sub>0</sub></i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span> have the same curl. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> A gauge condition alone may still need boundary behavior for uniqueness; singular or multiply connected regions require additional care. <b>Reasoning hazard:</b> Assuming every component of <b><i>A</i></b> is directly measurable in the same gauge-independent way as <b><i>B</i></b> ignores gauge freedom. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Gauge freedom"
   },
   {
    "body": "<p><b>Problem.</b> A circular path of radius <i>0.20 m</i> lies perpendicular to uniform <i>0.50 T</i>. Find <i>∮</i> <b><i>A</i></b> <i>· d</i> <b><i>ℓ</i></b>.</p><p><b>Solution.</b> The circulation equals flux: <i>Φ<sub>B</sub>=Bπ r<sup>2</sup>=(0.50)π(0.20)<sup>2</sup>=6.28×10<sup>−2</sup> Wb</i>.</p><p><b>Interpretation and check.</b> The result is gauge invariant for a smooth single-valued transformation.</p>",
    "heading": "Worked Example 2 - Flux from vector-potential circulation",
    "kind": "example"
   },
   {
    "body": "<p>Let source geometry determine the simplest representation. How can gauge freedom simplify the source equation? The scalar function in a gauge transformation changes the divergence of vector potential by a Laplacian, allowing a convenient magnetostatic choice ∇ <i>·</i> <b><i>A</i></b> <i>=0</i>.</p><p><b>Derivation route.</b> Take the divergence of <b><i>A</i></b> <i>'=</i> <b><i>A</i></b> <i>+</i> ∇ <i>ψ</i>. Choose <i>ψ</i> to solve a Poisson equation that cancels the original divergence. The central relation is</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf A=0\\quad\\text{(magnetostatic gauge choice)}</span><p><b>Physical meaning.</b> This choice removes the gradient-of-divergence term from the double curl and makes each Cartesian component obey a scalar Poisson equation.</p><p><b>Evidence and verification.</b> The source integral for a steady divergence-free current is compatible with this gauge under suitable boundary conditions. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> Electrodynamics often uses a different condition because scalar and vector potentials become coupled in time. <b>Reasoning hazard:</b> Calling the gauge condition a new law of nature mistakes mathematical convenience for an observable constraint. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "The divergence-free gauge for magnetostatics"
   },
   {
    "body": "<p>A derivative and limit audit makes the result reliable. What vector-potential pattern represents a uniform axial magnetic field? A symmetric choice circulates about the field axis with magnitude increasing linearly with cylindrical radius.</p><p><b>Derivation route.</b> Choose <b><i>A</i></b> <i>=½</i> <b><i>B</i></b><i><sub>0</sub>×</i> <b><i>r</i></b>, compute its curl, and check its divergence. The central relation is</p><span class=\"fl-display\">\\mathbf A=\\frac12\\mathbf B_0\\times\\mathbf r,\\quad|\\mathbf A|=\\frac12 B_0r_\\perp</span><p><b>Physical meaning.</b> The pattern is rotationally symmetric and circulates in the same sense as the current that would make the axial field. Other gauges are equally valid.</p><p><b>Evidence and verification.</b> On a circle, <i>A(2π r)=B<sub>0</sub>π r<sup>2</sup></i>, so circulation equals enclosed magnetic flux. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> The potential grows without bound with radius because an exactly uniform field filling all space is an idealization. <b>Reasoning hazard:</b> Comparing magnitudes of two gauges point by point and selecting the smaller as more physical has no gauge-independent basis. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Uniform field and symmetric gauge"
   },
   {
    "body": "<p>Start with the field identity before choosing coordinates. What integral meaning follows immediately from <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b>? Stokes' theorem says the circulation of vector potential around a closed path equals magnetic flux through any oriented spanning surface.</p><p><b>Derivation route.</b> Integrate the curl over a surface and apply Stokes' theorem, pairing boundary direction with surface normal. The central relation is</p><span class=\"fl-display\">\\oint_\\Gamma\\mathbf A\\cdot  d\\boldsymbol\\ell=\\int_S\\mathbf B\\cdot  d\\mathbf a=\\Phi_B</span><p><b>Physical meaning.</b> A nonzero circulation of <b><i>A</i></b> can surround a region where local <b><i>B</i></b> is zero if magnetic flux lies in an excluded interior, as with an ideal long solenoid.</p><p><b>Evidence and verification.</b> For a circular loop in uniform axial field, the relation gives <i>A<sub>φ</sub>=Br/2</i>. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> Gauge changes alter the integrand but not the closed-loop integral when <i>ψ</i> is single-valued and smooth on the loop. <b>Reasoning hazard:</b> Confusing the circulation of <b><i>A</i></b> with Ampere's circulation of <b><i>B</i></b> swaps magnetic flux and electric current. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Circulation of vector potential and magnetic flux"
   },
   {
    "body": "<p><b>Question.</b> If <b><i>A</i></b> changes under a gauge transformation, must <b><i>B</i></b> change?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Adding ∇ <i>ψ</i> leaves the curl unchanged because the curl of a gradient vanishes.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The vector potential of known currents",
  "page": 9,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-14T-09-16.webp\" alt=\"Current Integral · moment · current direction fixes the loop moment and field geometry\"></button><figcaption>Each steady-current volume element contributes to the vector potential at the observation point.</figcaption></figure>"
   },
   {
    "body": "<p>Separate gauge choice from gauge-invariant content. How does current density become a source for vector potential? Substituting <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b> into the magnetostatic curl law and using the divergence-free gauge produces a vector Poisson equation.</p><p><b>Derivation route.</b> Use ∇ <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=</i> ∇ <i>(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)-</i> ∇ <i><sup>2</sup></i> <b><i>A</i></b>, impose ∇ <i>·</i> <b><i>A</i></b> <i>=0</i>, and set the result equal to <i>μ<sub>0</sub></i> <b><i>j</i></b>. The central relation is</p><span class=\"fl-display\">\\nabla ^2\\mathbf A=-\\mu_0 \\mathbf j</span><p><b>Physical meaning.</b> Each fixed Cartesian component of <b><i>A</i></b> obeys the same mathematics as electrostatic scalar potential with effective source <i>j<sub>i</sub>/c<sup>2</sup></i>.</p><p><b>Evidence and verification.</b> The sign and Green-function kernel match ∇ <i><sup>2</sup>φ=-ρ/ε<sub>0</sub></i> after replacing <i>ρ/ε<sub>0</sub></i> with <i>μ<sub>0</sub>j<sub>i</sub></i>. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> The simple equation depends on the gauge and on steady currents; it is not the complete time-dependent potential equation. <b>Reasoning hazard:</b> Expanding the double curl as only <i>-</i> ∇ <i><sup>2</sup></i> <b><i>A</i></b> before declaring the divergence condition silently assumes a gauge. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "From Ampere's equation to a Poisson equation"
   },
   {
    "body": "<p>Let source geometry determine the simplest representation. What general integral solves the magnetostatic vector-potential equation? The Coulomb Green function applied component by component gives a weighted integral of current density divided by source-observer distance.</p><p><b>Derivation route.</b> Borrow the electrostatic Poisson solution for each Cartesian component and recombine the three results into a vector. The central relation is</p><span class=\"fl-display\">\\mathbf A(\\mathbf r)=\\frac{\\mu_0}{4\\pi}\\int\\frac{\\mathbf j(\\mathbf r')}{|\\mathbf r-\\mathbf r'|}\\,dV'</span><p><b>Physical meaning.</b> The current vector stays in its source direction while the scalar distance kernel weights its influence. Magnetic field is obtained afterward by taking the curl with respect to observation coordinates.</p><p><b>Evidence and verification.</b> Doubling every prescribed current doubles <b><i>A</i></b> and <b><i>B</i></b>, consistent with linear magnetostatics. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> The integral assumes localized or otherwise properly regularized steady current and a gauge/boundary choice compatible with the Green function. <b>Reasoning hazard:</b> Taking derivatives with respect to source coordinates when computing the observation-point curl can reverse signs or omit terms. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Source integral for known volume currents"
   },
   {
    "body": "<p><b>Problem.</b> Show that <i>(μ<sub>0</sub>/4π)∫</i> <b><i>j</i></b> <i>dV/R</i> has vector-potential units.</p><p><b>Solution.</b> <i>μ<sub>0</sub></i> has units <i>T m A<sup>−1</sup></i>, while <i>j dV/R</i> has amperes, so the product is <i>T m</i>.</p><p><b>Interpretation and check.</b> Curl contributes an inverse length and returns tesla.</p>",
    "heading": "Worked Example 3 - Dimensional check on the source integral",
    "kind": "example"
   },
   {
    "body": "<p>A derivative and limit audit makes the result reliable. How can known electrostatic solutions accelerate a magnetic calculation? In fixed Cartesian axes, <i>A<sub>x</sub></i>, <i>A<sub>y</sub></i>, and <i>A<sub>z</sub></i> can be solved like three scalar potentials sourced by <i>j<sub>x</sub>/c<sup>2</sup></i>, <i>j<sub>y</sub>/c<sup>2</sup></i>, and <i>j<sub>z</sub>/c<sup>2</sup></i>.</p><p><b>Derivation route.</b> Resolve current density into fixed components, map each component to a fictitious charge density, solve the scalar Poisson problem, and then take the curl of the assembled <b><i>A</i></b>. The central relation is</p><span class=\"fl-display\">\\nabla ^2A_i=-\\mu_0 j_i\\quad(i=x,y,z)</span><p><b>Physical meaning.</b> The analogy is mathematical, not a claim that current components are electric charge. Fixed directions are crucial because cylindrical basis vectors change with position.</p><p><b>Evidence and verification.</b> A straight <i>z</i>-directed current requires only <i>A<sub>z</sub></i>, reproducing the logarithmic potential of an infinite charged cylinder. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> Mapping a 'radial component' directly to radial fictitious charge is unsafe without accounting for the changing basis. <b>Reasoning hazard:</b> Treating curvilinear components as independent Cartesian scalar fields loses derivatives of the basis vectors. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Three electrostatic analog problems"
   },
   {
    "body": "<p>Start with the field identity before choosing coordinates. Why does the source integral respect the chosen zero-divergence gauge? For localized steady currents with ∇ <i>'·</i> <b><i>j</i></b> <i>=0</i>, integration by parts converts the divergence of the source integral into a boundary term that vanishes under suitable falloff.</p><p><b>Derivation route.</b> Differentiate the kernel with respect to observation coordinates, replace it by the negative source gradient, integrate by parts, and use current continuity. The central relation is</p><span class=\"fl-display\">\\nabla \\cdot \\mathbf A=0\\quad\\text{when}\\quad\\nabla '\\cdot \\mathbf j=0\\text{ and boundary terms vanish}</span><p><b>Physical meaning.</b> Charge conservation, gauge convenience, and the Green-function solution fit together rather than being independent assumptions.</p><p><b>Evidence and verification.</b> A closed circuit has no endpoints where steady current would accumulate charge, satisfying the continuity requirement. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> Open current segments used as approximations require return paths or explicit boundaries in a complete steady-current system. <b>Reasoning hazard:</b> Ignoring the remote return conductor while demanding an exact globally divergence-free current model mixes a local approximation with a global claim. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Consistency with steady-current continuity"
   },
   {
    "body": "<p>Two identical current distributions are superposed with every current reversed in the second. What does the magnetostatic source integral predict for the total vector potential? Could a different gauge give a nonzero potential in the same situation?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The integral is linear in current density, so the two contributions cancel in the source-integral gauge with the usual decay condition. Adding a smooth gradient <span class=\"fl-inline\">\\nabla\\chi</span> can give a nonzero potential in another gauge. Its curl is still zero, so both descriptions agree on the vanishing magnetic field.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "A straight wire",
  "page": 12,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-14T-12-15.webp\" alt=\"Straight Wire A B · I · right-hand circulation; magnitude falls with radius\"></button><figcaption>A longitudinal logarithmic vector potential curls into the circular magnetic field of a straight wire.</figcaption></figure>"
   },
   {
    "body": "<p>Separate gauge choice from gauge-invariant content. What source components are present for a long straight wire? For a uniform steady current along the <i>z</i>-axis through radius <i>a</i>, current density is <i>I/(π a<sup>2</sup>)</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span> inside and zero outside, so only <i>A<sub>z</sub></i> is needed in a symmetry-adapted gauge.</p><p><b>Derivation route.</b> Use current divided by cross-sectional area and the fixed Cartesian component analogy. The central relation is</p><span class=\"fl-display\">j_z=\\frac I{\\pi a^2}\\quad(r&lt;a),\\quad j_z=0\\quad(r&gt;a)</span><p><b>Physical meaning.</b> The ideal uniform distribution is a model for direct current in a homogeneous wire; it differs from electrostatic conductor charge, which resides on a surface at equilibrium.</p><p><b>Evidence and verification.</b> Integrating <i>j<sub>z</sub></i> over the cross-section returns total current <i>I</i>. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> Skin effect, inhomogeneous conductivity, and nearby conductors can make current density nonuniform. <b>Reasoning hazard:</b> Moving all steady current to the surface merely because electrostatic charge lies on a conductor surface confuses two distinct equilibrium conditions. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Current distribution in a cylindrical wire"
   },
   {
    "body": "<p>Let source geometry determine the simplest representation. Why does an infinite straight wire produce a logarithmic <i>A<sub>z</sub></i>? The two-dimensional Green function for an infinite line source is logarithmic. Differentiating it produces the inverse-radius magnetic field.</p><p><b>Derivation route.</b> Borrow the potential of an infinite charged cylinder or integrate the Poisson equation radially, introducing a reference radius because only derivatives matter. The central relation is</p><span class=\"fl-display\">A_z(r)=-\\frac{\\mu_0 I}{2\\pi}\\ln\\left(\\frac r{r_0}\\right)</span><p><b>Physical meaning.</b> The arbitrary reference <i>r<sub>0</sub></i> changes <i>A<sub>z</sub></i> by a constant and leaves <b><i>B</i></b> unchanged. The infinite source prevents choosing zero at spatial infinity.</p><p><b>Evidence and verification.</b> Differentiating gives <i>B<sub>φ</sub>=-∂ A<sub>z</sub>/∂ r=μ<sub>0</sub>I/(2π r)</i>. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> The logarithm is for an infinitely long wire. A finite closed circuit has a vector potential that can fall to zero far away. <b>Reasoning hazard:</b> Calling the logarithmic divergence an infinite magnetic field is wrong; the measurable curl falls as <i>1/r</i>. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Logarithmic vector potential outside a wire"
   },
   {
    "body": "<p><b>Problem.</b> For a long wire, find <i>A<sub>z</sub>(r<sub>2</sub>)-A<sub>z</sub>(r<sub>1</sub>)</i>.</p><p><b>Solution.</b> Using the logarithmic form gives <i>-(μ<sub>0</sub>I/2π)ln(r<sub>2</sub>/r<sub>1</sub>)</i>; the arbitrary reference radius cancels.</p><p><b>Interpretation and check.</b> Potential differences and curls remain finite even when the infinite-wire absolute reference is unsuitable.</p>",
    "heading": "Worked Example 4 - Straight-wire vector potential difference",
    "kind": "example"
   },
   {
    "body": "<p>A derivative and limit audit makes the result reliable. How do Cartesian derivatives of <i>A<sub>z</sub></i> create an azimuthal field? A longitudinal potential that depends only on transverse radius has curl components tangent to circles centered on the wire.</p><p><b>Derivation route.</b> Use <i>B<sub>x</sub>=∂ A<sub>z</sub>/∂ y</i> and <i>B<sub>y</sub>=-∂ A<sub>z</sub>/∂ x</i> with the adopted curl convention, or use cylindrical curl directly and verify sign against current orientation. The central relation is</p><span class=\"fl-display\">\\mathbf B=\\frac{\\mu_0I}{2\\pi r}\\hat{\\boldsymbol\\phi}</span><p><b>Physical meaning.</b> The vector-potential method reproduces Ampere's-law result without guessing the field magnitude, though symmetry still informs the source representation.</p><p><b>Evidence and verification.</b> The result has correct tesla units and reverses when current reverses. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> At the wire axis, the exterior formula is invalid; the interior field rises linearly for uniform current density. <b>Reasoning hazard:</b> A sign error in Cartesian curl components can predict a field circulating opposite the declared current direction. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Recovering the circular field from the curl"
   },
   {
    "body": "<p><b>Problem.</b> Differentiate <i>A<sub>z</sub>=-(μ<sub>0</sub>I/2π)ln r</i> to find the exterior field magnitude.</p><p><b>Solution.</b> The cylindrical curl gives <i>B<sub>φ</sub>=-dA<sub>z</sub>/dr=μ<sub>0</sub>I/(2π r)</i>.</p><p><b>Interpretation and check.</b> The sign matches circulation around conventional current.</p>",
    "heading": "Worked Example 5 - Recover wire field",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why may an infinite-wire <i>A<sub>z</sub></i> contain an arbitrary reference radius?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The logarithmic potential cannot be set to zero at infinity; changing the reference adds a constant and leaves its curl unchanged.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "A long solenoid",
  "page": 14,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-14T-14-15.webp\" alt=\"Solenoid A B · linked current establishes axial flux and circulating potential\"></button><figcaption>A long solenoid has axial magnetic field inside and a circulating vector potential both inside and outside.</figcaption></figure>"
   },
   {
    "body": "<p>Start with the field identity before choosing coordinates. How is a tightly wound solenoid represented as a continuous current sheet? A long solenoid of <i>n</i> turns per length carrying current <i>I</i> is modeled by azimuthal surface-current density <i>K<sub>s</sub>=nI</i>. Its Cartesian components vary sinusoidally around the cylinder.</p><p><b>Derivation route.</b> Resolve <span class=\"fl-inline\">\\hat{\\boldsymbol{\\phi}}</span> into fixed axes: <i>-sinφ</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span><i>+cosφ</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span>. The central relation is</p><span class=\"fl-display\">\\mathbf K_s=nI\\hat{\\boldsymbol\\phi}=nI(-\\sin \\phi \\hat{\\mathbf x}+\\cos \\phi \\hat{\\mathbf y})</span><p><b>Physical meaning.</b> The changing components can be treated by the fixed-component electrostatic analogy; the slight helical pitch is neglected.</p><p><b>Evidence and verification.</b> A surface strip of axial width <i>dz</i> crosses <i>n dz</i> turns and therefore carries total linked current <i>nI dz</i>. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> Finite winding pitch produces a small axial current component and finite length creates end fields. <b>Reasoning hazard:</b> Treating <i>nI</i> as amperes instead of amperes per meter gives the wrong source dimensions. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Solenoid surface current and its components"
   },
   {
    "body": "<p>Separate gauge choice from gauge-invariant content. How can <b><i>A</i></b> be nonzero where <b><i>B</i></b> is zero? Outside a long ideal solenoid, a circulating potential proportional to <i>1/r</i> has zero local curl yet a nonzero circulation around the excluded flux.</p><p><b>Derivation route.</b> Use symmetry to set <b><i>A</i></b> <i>=A<sub>φ</sub>(r)</i> <span class=\"fl-inline\">\\hat{\\boldsymbol{\\phi}}</span>. Requiring zero curl outside gives <i>rA<sub>φ</sub>=</i> constant. The central relation is</p><span class=\"fl-display\">A_\\phi (r)=\\frac{\\Phi_B}{2\\pi r}\\quad(r&gt;a)</span><p><b>Physical meaning.</b> Local zero magnetic field does not require zero vector potential. The loop integral remembers the magnetic flux threaded through the solenoid.</p><p><b>Evidence and verification.</b> Every exterior circle has circulation <i>2π rA<sub>φ</sub>=Φ<sub>B</sub></i>, independent of radius. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> The ideal result assumes an infinitely long solenoid and a multiply connected exterior that excludes the flux-carrying interior. <b>Reasoning hazard:</b> Gauging <b><i>A</i></b> to zero everywhere outside with a single-valued smooth scalar would contradict its nonzero closed-loop circulation. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Nonzero vector potential outside an ideal solenoid"
   },
   {
    "body": "<p>Let source geometry determine the simplest representation. How are the two radial forms joined at the solenoid surface? Inside the uniform field, symmetric gauge gives <i>A<sub>φ</sub>=Br/2</i>; outside, constant enclosed flux gives <i>A<sub>φ</sub>=Ba<sup>2</sup>/(2r)</i>. They meet continuously at radius <i>a</i>.</p><p><b>Derivation route.</b> Apply the flux-circulation relation to a circle of radius <i>r</i>, using flux <i>Bπ r<sup>2</sup></i> inside and <i>Bπ a<sup>2</sup></i> outside. The central relation is</p><span class=\"fl-display\">A_\\phi (r)=\\begin{cases}Br/2,&amp;r&lt;a\\\\Ba^2/(2r),&amp;r&gt;a\\end{cases}</span><p><b>Physical meaning.</b> The curl is uniform inside and zero outside, while vector potential itself remains continuous in this convenient gauge.</p><p><b>Evidence and verification.</b> Both branches give <i>Ba/2</i> at the boundary, and exterior circulation equals the fixed interior flux. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> An ideal surface-current sheet permits derivative changes at the boundary; a real winding smooths them over finite thickness. <b>Reasoning hazard:</b> Using the inside <i>Br/2</i> form outside would imply magnetic flux growing with the area even though no additional field is enclosed. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Inside and outside solenoid potentials"
   },
   {
    "body": "<p><b>Problem.</b> An ideal solenoid contains flux <i>Φ<sub>B</sub>=3.0×10<sup>−4</sup> Wb</i>. Find <i>A<sub>φ</sub></i> at <i>r=0.10 m</i> outside.</p><p><b>Solution.</b> Use <i>A<sub>φ</sub>=Φ<sub>B</sub>/(2π r)=4.77×10<sup>−4</sup> T m</i>.</p><p><b>Interpretation and check.</b> The exterior magnetic field can vanish while this potential circulation remains.</p>",
    "heading": "Worked Example 6 - Solenoid exterior potential",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can <b><i>A</i></b> <i>≠0</i> where <b><i>B</i></b> <i>=0</i>?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Outside an ideal long solenoid, <i>A<sub>φ</sub>=Φ<sub>B</sub>/(2π r)</i> has zero local curl but nonzero circulation around enclosed flux.</p>"
   },
   {
    "body": "<p>A derivative and limit audit makes the result reliable. What magnetic field is produced by a uniformly charged rotating cylindrical shell? Surface charge density <i>σ</i> moving at speed <i>aω</i> forms surface current <i>K<sub>s</sub>=σ aω</i>, equivalent to a solenoid and producing an axial interior field.</p><p><b>Derivation route.</b> Multiply surface charge per area by tangential speed to get current per axial length, then use the ideal solenoid result. The central relation is</p><span class=\"fl-display\">B_\\mathrm{inside}=\\mu_0 \\sigma  a\\omega</span><p><b>Physical meaning.</b> A radial wire co-rotating through the magnetic field develops charge separation until electric force balances <b><i>v</i></b> <i>×</i> <b><i>B</i></b>. The effect can act as a rotation indicator in principle.</p><p><b>Evidence and verification.</b> Reversing charge sign or rotation direction reverses the surface current and axial field. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> A rotating coordinate system is noninertial; one cannot invoke inertial relativity to claim the rotating apparatus is equivalent to a stationary charged shell with no additional inertial effects. <b>Reasoning hazard:</b> Treating rotation as an ordinary Lorentz boost at every point ignores that no single inertial frame is comoving with the whole rotating body. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Rotating charged cylinder and noninertial caution"
   },
   {
    "body": "<p><b>Problem.</b> A shell has <i>σ=2.0×10<sup>−6</sup> C m<sup>−2</sup></i>, <i>a=0.10 m</i>, and <i>ω=50 s<sup>−1</sup></i>. Estimate interior <i>B</i>.</p><p><b>Solution.</b> Use <i>B=μ<sub>0</sub>σ aω</i>, giving <i>1.26×10<sup>−11</sup> T</i>.</p><p><b>Interpretation and check.</b> The tiny scale explains why this is difficult as a practical rotation sensor.</p>",
    "heading": "Worked Example 7 - Rotating charged cylinder",
    "kind": "example"
   }
  ]
 },
 {
  "id": "5",
  "title": "The field of a small loop; the magnetic dipole",
  "page": 17,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-14T-17-13.webp\" alt=\"Dipole Loop · moment · current direction fixes the loop moment and field geometry\"></button><figcaption>Far from a small loop, current times area defines a magnetic moment and a dipole field.</figcaption></figure>"
   },
   {
    "body": "<p>Start with the field identity before choosing coordinates. Why is a small closed loop dipolar rather than monopolar at large distance? The leading <i>1/R</i> term in the circuit vector-potential integral is proportional to the closed vector sum <i>∮ d</i> <b><i>ℓ</i></b> <i>=0</i>, so it cancels. The next term depends on oriented loop area.</p><p><b>Derivation route.</b> Expand <i>1/|</i> <b><i>R</i></b> <i>-</i> <b><i>r</i></b> <i>'|</i> for source size much smaller than observation distance and use closure of the circuit. The central relation is</p><span class=\"fl-display\">\\mathbf A_\\mathrm{far}\\propto\\frac{\\boldsymbol\\mu\\times\\hat{\\mathbf R}}{R^2}</span><p><b>Physical meaning.</b> The vector potential falls as <i>1/R<sup>2</sup></i>, and its curl-the magnetic field-falls as <i>1/R<sup>3</sup></i>. Shape details enter only at higher multipole order.</p><p><b>Evidence and verification.</b> A rectangular loop, circular loop, and irregular planar loop with the same current and oriented area have the same leading far field. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> The approximation requires <i>R</i> much larger than every loop dimension and observation outside the source. <b>Reasoning hazard:</b> Keeping a fictitious <i>1/R</i> term for a closed loop violates <i>∮ d</i> <b><i>ℓ</i></b> <i>=0</i>. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Far-field expansion of a small loop"
   },
   {
    "body": "<p>Separate gauge choice from gauge-invariant content. What source property controls the leading far field of a planar current loop? Magnetic moment equals current times oriented area. Its direction is normal to the loop under the declared handed convention.</p><p><b>Derivation route.</b> Define the area vector from the loop orientation and multiply by current. The central relation is</p><span class=\"fl-display\">\\boldsymbol\\mu=I\\mathbf S,\\quad|\\boldsymbol\\mu|=I(\\text{loop area})</span><p><b>Physical meaning.</b> Moment has units ampere-square-meter and summarizes both strength and orientation. Reversing current reverses the moment.</p><p><b>Evidence and verification.</b> For a rectangle, <i>μ=Iab</i>; for a circle, <i>μ=Iπ a<sup>2</sup></i>. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> For nonplanar or distributed steady currents, a more general volume integral defines the moment. <b>Reasoning hazard:</b> Using perimeter instead of area gives incorrect scaling and units. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Magnetic dipole moment"
   },
   {
    "body": "<p><b>Problem.</b> A <i>2.0 A</i> current flows around a circular loop of radius <i>0.050 m</i>. Find its magnetic moment.</p><p><b>Solution.</b> <i>μ=Iπ a<sup>2</sup>=(2.0)π(0.050)<sup>2</sup>=1.57×10<sup>−2</sup> A m<sup>2</sup></i>.</p><p><b>Interpretation and check.</b> Direction is normal to the loop from its oriented current.</p>",
    "heading": "Worked Example 8 - Loop magnetic moment",
    "kind": "example"
   },
   {
    "body": "<p>Let source geometry determine the simplest representation. What vector field represents the far potential of a loop moment? The dipole vector potential is tangent around the moment axis and proportional to the cross product of moment with the radial direction.</p><p><b>Derivation route.</b> Replace the loop by its leading area term or use the rectangular-loop component analogy, then combine components into vector form. The central relation is</p><span class=\"fl-display\">\\mathbf A(\\mathbf R)=\\frac{\\mu_0}{4\\pi}\\frac{\\boldsymbol\\mu\\times\\mathbf R}{R^3}</span><p><b>Physical meaning.</b> Magnitude is <i>μ<sub>0</sub>μsinθ/(4π R<sup>2</sup>)</i>. It vanishes on the dipole axis in this gauge even though the magnetic field there is nonzero.</p><p><b>Evidence and verification.</b> The cross product supplies an azimuthal direction and the required reversal when current reverses. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> This expression is the exterior far field; it does not describe the singular source region or finite-loop corrections. <b>Reasoning hazard:</b> Concluding <b><i>B</i></b> <i>=0</i> on the axis because <b><i>A</i></b> <i>=0</i> there ignores spatial derivatives in the curl. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Vector potential of a magnetic dipole"
   },
   {
    "body": "<p>A derivative and limit audit makes the result reliable. What field follows by curling the dipole potential? Away from the loop, the magnetic dipole field has the same angular form as an electric dipole field, even though the source physics differs.</p><p><b>Derivation route.</b> Take the curl of <i>(μ<sub>0</sub>/4π)(</i> <b><i>μ</i></b> <i>×</i> <b><i>R</i></b> <i>/R<sup>3</sup>)</i> for <i>R≠0</i>. The central relation is</p><span class=\"fl-display\">\\mathbf B(\\mathbf R)=\\frac{\\mu_0 }{4\\pi R^3}[3(\\boldsymbol\\mu\\cdot \\hat{\\mathbf R})\\hat{\\mathbf R}-\\boldsymbol\\mu]</span><p><b>Physical meaning.</b> On the axis <i>B=μ<sub>0</sub>μ/(2π R<sup>3</sup>)</i> along the moment; on the equatorial plane <i>B=μ<sub>0</sub>μ/(4π R<sup>3</sup>)</i> opposite the moment.</p><p><b>Evidence and verification.</b> Far from sources, both electric and magnetic dipole fields satisfy zero divergence and zero curl, allowing the same spatial family. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> An electric dipole is separated positive and negative charge; a magnetic loop dipole is circulating current, not two observed magnetic charges. <b>Reasoning hazard:</b> Calling the two fields mathematically similar does not license assigning magnetic monopoles to the loop. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Magnetic dipole field and electric analogy"
   },
   {
    "body": "<p><b>Problem.</b> A small loop has moment <span class=\"fl-inline\">\\boldsymbol\\mu=\\mu\\hat{\\mathbf z}</span>. Find the far field on the axis at distance <span class=\"fl-inline\">R</span>.</p><p><b>Solution.</b> On the positive axis, <span class=\"fl-inline\">\\boldsymbol\\mu\\cdot\\hat{\\mathbf R}=\\mu</span>. Substitution into the dipole field law leaves <span class=\"fl-inline\">3\\boldsymbol\\mu-\\boldsymbol\\mu</span>.</p><span class=\"fl-display\">\\mathbf B_{\\rm axis}=\\frac{\\mu_0}{4\\pi R^3}(2\\boldsymbol\\mu)=\\frac{\\mu_0\\boldsymbol\\mu}{2\\pi R^3}.</span><p>On the negative axis the scalar projection and unit vector both reverse. The product is unchanged, so the field at both ends points along the moment.</p>",
    "heading": "Worked Example 9 - Dipole axis field",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At that same large radius, find the field in the plane perpendicular to <span class=\"fl-inline\">\\boldsymbol\\mu</span> through the loop center.</p><p><b>Solution.</b> On this plane the projection <span class=\"fl-inline\">\\boldsymbol\\mu\\cdot\\hat{\\mathbf R}</span> is zero. Only the second vector in the dipole law survives.</p><span class=\"fl-display\">\\mathbf B_{\\rm eq}=-\\frac{\\mu_0\\boldsymbol\\mu}{4\\pi R^3}.</span><p>Relative to the axial field its magnitude is half as large and its direction is reversed. This return field is consistent with magnetic flux lines closing around the current loop.</p>",
    "heading": "Worked Example 10 - Dipole equatorial field",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> If distance from a small loop doubles, how do far <i>A</i> and <i>B</i> change?</p><p><b>Solution.</b> Dipole <i>A</i> falls as <i>1/R<sup>2</sup></i>, becoming one quarter; dipole <i>B</i> falls as <i>1/R<sup>3</sup></i>, becoming one eighth.</p><p><b>Interpretation and check.</b> The extra derivative from curl supplies an additional inverse length.</p>",
    "heading": "Worked Example 11 - Far-field scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> What makes a small loop a dipole rather than a monopole far away?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The leading closed-circuit term is proportional to <i>∮ d</i> <b><i>ℓ</i></b> <i>=0</i>; the next term is controlled by current times oriented area.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does <b><i>A</i></b> <i>=0</i> on a magnetic-dipole axis imply <b><i>B</i></b> <i>=0</i> there?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Magnetic field depends on spatial derivatives of vector potential, and the axial dipole field is nonzero.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The vector potential of a circuit",
  "page": 20,
  "groups": [
   {
    "body": "<p>Start with the field identity before choosing coordinates. How does the volume-current integral reduce for a fine wire? Across a narrow wire, <b><i>j</i></b> <i>dV</i> integrates to current times a directed line element, converting a three-dimensional source integral into a circuit line integral.</p><p><b>Derivation route.</b> Write <i>dV=S dℓ</i>, take <b><i>j</i></b> tangent and approximately uniform across the section, and use <i>I=jS</i>. The central relation is</p><span class=\"fl-display\">\\mathbf A(\\mathbf r)=\\frac{\\mu_0I}{4\\pi}\\oint_C\\frac{d\\boldsymbol\\ell'}{|\\mathbf r-\\mathbf r'|}</span><p><b>Physical meaning.</b> Every element contributes in the current direction, weighted by inverse distance. Closed-circuit geometry automatically enforces a steady return path.</p><p><b>Evidence and verification.</b> For multiple branches, sum line integrals with each branch's signed current; current continuity holds at junctions. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> Wire radius must be small compared with geometric length scales and the observation point must not require resolving the cross-section. <b>Reasoning hazard:</b> Replacing <b><i>j</i></b> <i>dV</i> by <i>I dℓ</i> without the directed vector loses cancellation between differently oriented segments. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Thin-wire circuit reduction"
   },
   {
    "body": "<p>Separate gauge choice from gauge-invariant content. When is the vector-potential circuit integral especially useful? It is often simpler than a direct field integral because it lacks a cross product and reuses known scalar-potential integrals. Symmetry or known electrostatic analogs can reduce work before differentiating.</p><p><b>Derivation route.</b> Inspect source geometry, select components that vanish by symmetry, evaluate <b><i>A</i></b>, and then curl only the nonzero components. The central relation is</p><span class=\"fl-display\">\\text{current geometry}\\longrightarrow\\mathbf A\\longrightarrow\\mathbf B=\\nabla \\times\\mathbf A</span><p><b>Physical meaning.</b> Potential-first and field-first routes are equivalent; the best route is the one with the simplest integrand and cleanest checks.</p><p><b>Evidence and verification.</b> The straight-wire logarithm and small-loop dipole follow naturally from familiar electrostatic potentials. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> Near singular thin wires, both representations need a finite-radius interpretation for local self-fields. <b>Reasoning hazard:</b> Assuming potential-first is always shorter can obscure cases where Biot-Savart symmetry gives the field immediately. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Choosing between direct integration and analogy"
   },
   {
    "body": "<p>A thin circuit contains a straight section from <span class=\"fl-inline\">z=-L</span> to <span class=\"fl-inline\">z=L</span> carrying current <span class=\"fl-inline\">I</span> toward positive <span class=\"fl-inline\">z</span>. Find its contribution to the source-integral vector potential at <span class=\"fl-inline\">(s,0,0)</span>, where <span class=\"fl-inline\">s&gt;0</span>. Leave the return path for a separate sum.</p><p>Every directed element points along <span class=\"fl-inline\">z</span>, and an element at height <span class=\"fl-inline\">z</span> lies a distance <span class=\"fl-inline\">\\sqrt{s^2+z^2}</span> away. Symmetry doubles the upper half of the integral.</p><span class=\"fl-display\">A_z^{\\rm segment}=\\frac{\\mu_0 I}{2\\pi}\\int_0^L\\frac{dz}{\\sqrt{s^2+z^2}}.</span><p>Set <span class=\"fl-inline\">z=s\\sinh u</span>. The factor <span class=\"fl-inline\">s\\cosh u</span> in the differential cancels the square root, so the integral equals its upper limit.</p><span class=\"fl-display\">A_z^{\\rm segment}=\\frac{\\mu_0I}{2\\pi}\\operatorname{arsinh}(L/s).</span><p>For <span class=\"fl-inline\">s\\gg L</span>, this approaches <span class=\"fl-inline\">\\mu_0I(2L)/(4\\pi s)</span>. That leading contribution cancels when all parts of the closed loop are added, because the directed lengths around a loop sum to zero.</p>",
    "heading": "Worked example - A straight part of a closed circuit",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can a short isolated current element exist as an exact magnetostatic source?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Steady current must form a complete circuit or include a return path; an isolated element is only a contribution within that full source.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "The law of Biot and Savart",
  "page": 21,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-14T-21-13.webp\" alt=\"Biot Savart Geometry · moment · current direction fixes the loop moment and field geometry\"></button><figcaption>Biot-Savart geometry uses a directed current element crossed with the source-to-field displacement.</figcaption></figure>"
   },
   {
    "body": "<p>Let source geometry determine the simplest representation. How is magnetic field obtained directly from known steady current? Take the observation-coordinate curl of the vector-potential integral. Only the inverse-distance kernel varies with observation position, producing a cross product with the source-to-observer unit vector.</p><p><b>Derivation route.</b> Move the curl inside the integral, use ∇ <i>(1/R)=-</i> <span class=\"fl-inline\">\\hat{\\mathbf{R}}</span><i>/R<sup>2</sup></i>, and preserve cross-product order. The central relation is</p><span class=\"fl-display\">\\mathbf B(\\mathbf r)=\\frac{\\mu_0}{4\\pi}\\int\\frac{\\mathbf j(\\mathbf r')\\times\\hat{\\mathbf R}}{R^2}\\,dV'</span><p><b>Physical meaning.</b> A current element contributes perpendicular to both current direction and displacement toward the observation point, with inverse-square kernel before integration.</p><p><b>Evidence and verification.</b> For a thin circuit, replace <b><i>j</i></b> <i>dV</i> by <i>I d</i> <b><i>ℓ</i></b> <i>'</i>, recovering standard Biot-Savart form. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> This instantaneous-looking form is magnetostatic; time-dependent sources require retardation and additional terms. <b>Reasoning hazard:</b> Using <span class=\"fl-inline\">\\hat{\\mathbf{R}}</span><i>×</i> <b><i>j</i></b> instead of <b><i>j</i></b> <i>×</i> <span class=\"fl-inline\">\\hat{\\mathbf{R}}</span> reverses the field. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Deriving the Biot-Savart law"
   },
   {
    "body": "<p>A derivative and limit audit makes the result reliable. What contribution comes from one directed circuit element? For a fine wire, field contribution is proportional to <i>I d</i> <b><i>ℓ</i></b> <i>'×</i> <span class=\"fl-inline\">\\hat{\\mathbf{R}}</span><i>/R<sup>2</sup></i>, so only the element component perpendicular to the source-observer line contributes.</p><p><b>Derivation route.</b> Define <b><i>R</i></b> <i>=</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'</i> from source to observation point and apply the cross product. The central relation is</p><span class=\"fl-display\">d\\mathbf B=\\frac{\\mu_0I}{4\\pi}\\frac{d\\boldsymbol\\ell'\\times\\hat{\\mathbf R}}{R^2}</span><p><b>Physical meaning.</b> The magnitude is <i>μ<sub>0</sub>I dℓ'sinθ/(4π R<sup>2</sup>)</i>. Collinear elements contribute zero at that observation point.</p><p><b>Evidence and verification.</b> At the center of a circular loop, all contributions point along the same axis and add to <i>B=μ<sub>0</sub>I/(2a)</i>. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> The differential element is not an isolated physical steady current; the integral must include the complete circuit or an explicitly justified local approximation. <b>Reasoning hazard:</b> Reversing the displacement direction without also tracking the cross-product sign produces an incorrect field orientation. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Thin-wire Biot-Savart geometry"
   },
   {
    "body": "<p><b>Problem.</b> A current element points along <span class=\"fl-inline\">+x</span>. The observation point lies along <span class=\"fl-inline\">+y</span> from it. Find the direction of its contribution to <span class=\"fl-inline\">\\mathbf B</span>.</p><p><b>Solution.</b> First draw the arrow from the element to the observation point. The law uses the current direction as the first factor and the unit displacement as the second.</p><span class=\"fl-display\">d\\boldsymbol\\ell\\times\\hat{\\mathbf R}=d\\ell\\,\\hat{\\mathbf x}\\times\\hat{\\mathbf y}=d\\ell\\,\\hat{\\mathbf z}.</span><p>The contribution points along <span class=\"fl-inline\">+z</span>. Reversing the current or reflecting the observation point to the opposite side reverses the field. Reversing both restores it.</p>",
    "heading": "Worked Example 12 - Circuit contribution direction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Derive the field at the center of a circular loop of radius <i>a</i>.</p><p><b>Solution.</b> Every element of the circular wire is the same distance <span class=\"fl-inline\">a</span> from the center. The tangent is perpendicular to the inward radius. Moving around the loop rotates both vectors together, leaving their cross product along one fixed normal.</p><span class=\"fl-display\">B=\\frac{\\mu_0 I}{4\\pi a^2}\\oint d\\ell=\\frac{\\mu_0 I}{4\\pi a^2}(2\\pi a)=\\frac{\\mu_0 I}{2a}.</span><p>Seen from positive <span class=\"fl-inline\">z</span>, counterclockwise current gives a field along positive <span class=\"fl-inline\">z</span>. Doubling the radius doubles the contributing length but quarters the field per unit length, so the net field halves.</p>",
    "heading": "Worked Example 13 - Circular-loop center",
    "kind": "example"
   },
   {
    "body": "<p>Start with the field identity before choosing coordinates. Why keep vector potential if Biot-Savart gives magnetic field directly? The vector-potential integral has no cross product, often maps to familiar scalar integrals, and connects naturally to advanced mechanics, relativity, and quantum phase. Biot-Savart can be faster when field-direction symmetry is strong.</p><p><b>Derivation route.</b> Compare the algebraic structure of the two integrals and the derivatives required after integration. The central relation is</p><span class=\"fl-display\">\\mathbf A\\colon\\frac{\\mathbf j}R\\quad\\text{versus}\\quad\\mathbf B\\colon\\frac{\\mathbf j\\times\\hat{\\mathbf R}}{R^2}</span><p><b>Physical meaning.</b> These are complementary representations, not competing physical theories. Agreement of both routes is a valuable verification.</p><p><b>Evidence and verification.</b> For a long wire, <i>A<sub>z</sub></i> is a simple logarithm; for a circular loop center, Biot-Savart adds aligned contributions immediately. Check units, source reversal, distance scaling, and either a curl or a closed-loop integral.</p><p><b>Model boundary.</b> Gauge freedom affects <b><i>A</i></b>, while measurable magnetic field is gauge invariant; later quantum phenomena make potential integrals operationally significant. <b>Reasoning hazard:</b> Dismissing vector potential as merely redundant misses both its computational advantages and its role in broader physical formulations. A complete solution distinguishes an arbitrary gauge feature from a magnetic flux, field, or force that survives the allowed transformation.</p>",
    "heading": "Potential-first versus field-first methods"
   },
   {
    "body": "<p><b>Problem.</b> A long wire and a circular-loop center must both be solved. Choose the shorter route for each.</p><p><b>Solution.</b> Use logarithmic vector potential or Ampere symmetry for the long wire; use Biot-Savart for the loop center because every element contributes equally along the axis.</p><p><b>Interpretation and check.</b> A good method choice minimizes vector algebra while preserving independent checks.</p>",
    "heading": "Worked Example 14 - Method selection",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Which way does the Biot-Savart displacement point?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Use <b><i>R</i></b> <i>=</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'</i>, from source element to observation point, with <i>d</i> <b><i>ℓ</i></b> <i>'×</i> <span class=\"fl-inline\">\\hat{\\mathbf{R}}</span>.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<ul><li>A divergence-free magnetic field can be written as <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b>.</li><li>Gauge-related potentials <b><i>A</i></b> <i>+</i> ∇ <i>ψ</i> produce the same magnetic field.</li><li>The magnetostatic divergence-free gauge reduces the source equation to ∇ <i><sup>2</sup></i> <b><i>A</i></b> <i>=-μ<sub>0</sub></i> <b><i>j</i></b>.</li><li>Known currents generate <b><i>A</i></b> <i>=(μ<sub>0</sub>/4π)∫</i> <b><i>j</i></b> <i>/R dV'</i>.</li><li>Vector-potential circulation equals enclosed magnetic flux.</li><li>A uniform field admits the symmetric gauge <b><i>A</i></b> <i>=½</i> <b><i>B</i></b> <i>×</i> <b><i>r</i></b>.</li><li>A long straight wire has logarithmic <i>A<sub>z</sub></i> and circular <i>B=μ<sub>0</sub>I/(2π r)</i>.</li><li>An ideal solenoid has <i>A<sub>φ</sub>=Br/2</i> inside and <i>A<sub>φ</sub>=Ba<sup>2</sup>/(2r)</i> outside.</li><li>A rotating charged cylinder is a solenoidal surface current, but its rotating frame is noninertial.</li><li>A small loop has moment <b><i>μ</i></b> <i>=I</i> <b><i>S</i></b>, dipole potential proportional to <i>1/R<sup>2</sup></i>, and dipole field proportional to <i>1/R<sup>3</sup></i>.</li><li>A thin circuit has <b><i>A</i></b> <i>=(μ<sub>0</sub>I/4π)∮ d</i> <b><i>ℓ</i></b> <i>'/R</i>.</li><li>Curling the potential integral yields Biot-Savart with <i>d</i> <b><i>ℓ</i></b> <i>'×</i> <span class=\"fl-inline\">\\hat{\\mathbf{R}}</span>.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf B=\\nabla \\times\\mathbf A,\\quad\\mathbf A'=\\mathbf A+\\nabla \\psi,\\quad\\nabla \\cdot \\mathbf A=0</span><span class=\"fl-display\">\\oint_\\Gamma\\mathbf A\\cdot  d\\boldsymbol\\ell=\\Phi_B,\\quad\\mathbf A_\\mathrm{uniform}=\\frac12\\mathbf B_0\\times\\mathbf r</span><span class=\"fl-display\">\\nabla ^2\\mathbf A=-\\mu_0 \\mathbf j,\\quad\\mathbf A(\\mathbf r)=\\frac{\\mu_0}{4\\pi}\\int\\frac{\\mathbf j(\\mathbf r')}R\\,dV'</span><span class=\"fl-display\">A_{z,\\mathrm{wire}}=-\\frac{\\mu_0 I}{2\\pi}\\ln\\left(\\frac r{r_0}\\right),\\quad B_\\mathrm{wire}=\\frac{\\mu_0I}{2\\pi r}</span><span class=\"fl-display\">A_{\\phi ,\\mathrm{solenoid}}=\\begin{cases}Br/2,&amp;r&lt;a\\\\Ba^2/(2r),&amp;r&gt;a\\end{cases}</span><span class=\"fl-display\">\\boldsymbol\\mu=I\\mathbf S,\\quad\\mathbf A_\\mathrm{dip}=\\frac{\\mu_0}{4\\pi}\\frac{\\boldsymbol\\mu\\times\\mathbf R}{R^3}</span><span class=\"fl-display\">\\mathbf B_\\mathrm{dip}=\\frac{\\mu_0 }{4\\pi R^3}[3(\\boldsymbol\\mu\\cdot \\hat{\\mathbf R})\\hat{\\mathbf R}-\\boldsymbol\\mu]</span><span class=\"fl-display\">\\mathbf A_\\mathrm{circuit}=\\frac{\\mu_0I}{4\\pi}\\oint\\frac{d\\boldsymbol\\ell'}{R},\\quad\\mathbf B=\\frac{\\mu_0I}{4\\pi}\\oint\\frac{d\\boldsymbol\\ell'\\times\\hat{\\mathbf R}}{R^2}</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Biot-Savart law:</b> Direct magnetostatic integral from current to magnetic field. <b>Circuit integral:</b> A line integral over a complete thin-wire current path. <b>Coulomb Green function:</b> The inverse-distance kernel solving three-dimensional Poisson equations. <b>Dipole approximation:</b> Leading far-field term of a localized source after lower moments cancel. <b>Gauge condition:</b> A convention selecting one vector potential from gauge-equivalent representatives. <b>Gauge</b> <b>transformation:</b> Addition of a scalar gradient to vector potential without changing magnetic field. <b>Magnetic dipole</b> <b>moment:</b> Current times oriented loop area. <b>Magnetic flux:</b> Surface integral of normal magnetic field. <b>Source-observer</b> <b>vector:</b> Displacement from source element to field point. <b>Surface-current density:</b> Current per transverse length flowing on a sheet. <b>Vector potential:</b> Field whose curl is magnetic field. <b>Vector Poisson equation:</b> Componentwise equation ∇ <i><sup>2</sup></i></p><p><b><i>A</i></b> <i>=-μ<sub>0</sub></i> <b><i>j</i></b>.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
