Feynman.add('2-27', 'lessons', [
 {
  "id": "1",
  "title": "Local conservation",
  "page": 4,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-27T-04-12.webp\" alt=\"Local Conservation Volume · stored field energy · change inside + outward flux + work on matter = 0\"></button><figcaption>Original control-volume schematic for 27-1 Local conservation.</figcaption></figure>"
   },
   {
    "body": "<p>A locally conserved quantity can change inside a region only by crossing its boundary; global constancy alone is a weaker and relativity-troubled statement.</p><p>A global statement says that the total amount of a quantity is constant when summed over all space. That statement does not describe how a loss near one point is connected to a gain far away. In a hypothetical nonlocal model, charge could fade at location 1 and appear at location 2 with no current in between, while the worldwide total remained unchanged. Local conservation forbids that bookkeeping trick. It requires a density in space and a flux describing transport through intervening surfaces.</p><p>Charge supplies the prototype. With charge density <i>ρ</i> and current density <b><i>J</i></b>,</p><span class=\"fl-display\">\\frac{\\partial \\rho }{\\partial t}+\\nabla \\cdot \\mathbf J=0</span><p>A positive divergence means more charge leaves an infinitesimal volume than enters, so its density must decrease. Integrating over a fixed volume <i>V</i> and applying the divergence theorem gives</p><span class=\"fl-display\">\\frac d{dt}\\int_V \\rho \\,dV=-\\oint_{\\partial V}\\mathbf J\\cdot \\hat{\\mathbf n}\\,da</span><p>The sign follows the outward normal. Outward positive current lowers the enclosed charge; inward current raises it.</p><p>The differential and integral forms answer complementary questions. The differential form is pointwise and exposes local compatibility. The integral form connects measurable totals and boundary flows. Deriving the local equation from an integral equation requires that the relation hold for arbitrary sufficiently small volumes and that the fields be regular enough for the divergence theorem. Singular point sources are handled in a distributional or limiting sense.</p><p>Locality matters for relativity because distant simultaneity is frame-dependent. A rule saying that a loss here is matched \"simultaneously\" by a gain there may fail after a Lorentz boost. A local continuity equation organizes change and transport at neighboring events, allowing a covariant formulation. It does not assert that material carriers must move continuously in every microscopic description; it asserts that the conserved current has zero four-divergence.</p><p>The same structure applies to number, mass in a nonrelativistic continuum, probability in suitable quantum evolution, energy, and momentum when their correct densities and fluxes are identified. The flux of a scalar conserved quantity is a vector because it must be dotted with an oriented surface normal. Momentum has three conserved components, so its flux requires a rank-two object: each momentum component can cross surfaces in three directions.</p><p>A control-volume balance is always subsystem-specific. If matter can cross the boundary, its carried energy or momentum must be included. If only field quantities are counted, work exchanged with matter appears as a source or sink term. If matter and field are combined, internal exchange cancels. Many apparent paradoxes arise from changing the subsystem midway through a calculation.</p>",
    "heading": "Central model"
   },
   {
    "body": "<p><b>Local continuity.</b></p><span class=\"fl-display\">\\frac{\\partial \\rho }{\\partial t}+\\nabla \\cdot \\mathbf J=0</span><p>A loss of density is tied to outward flux at the same location.</p><p><b>Finite-volume balance.</b></p><span class=\"fl-display\">\\frac{dQ_V}{dt}=-\\oint_{\\partial V}\\mathbf J\\cdot \\hat{\\mathbf n}\\,da</span><p>The normal is outward and the volume is fixed.</p><p><b>Four-current form.</b></p><span class=\"fl-display\">\\partial _\\mu  J^\\mu =0</span><p>This contraction makes the relativistic structure explicit.</p>",
    "heading": "Derivation ladder"
   },
   {
    "body": "<p><b>Problem.</b> A fixed box initially contains charge <span class=\"fl-inline\">Q_0</span>. Across a patch of area <span class=\"fl-inline\">A</span> the outward component of current density is the constant <span class=\"fl-inline\">J_n</span>. The rest of the box has no current through it. Find the rate of change of enclosed charge.</p><p><b>Solution.</b> Choose the surface normal pointing out. In time <span class=\"fl-inline\">dt</span> a charge <span class=\"fl-inline\">J_n A\\,dt</span> crosses the patch. This charge leaves the box when <span class=\"fl-inline\">J_n&gt;0</span>, so the balance is</p><span class=\"fl-display\">\\frac{dQ}{dt}=-\\oint\\mathbf J\\cdot d\\mathbf a=-J_n A.</span><p>As long as the stated current persists, <span class=\"fl-inline\">Q(t)=Q_0-J_nAt</span>. The units are consistent because amperes per square metre times area gives coulombs per second. Reversing the current reverses the change of charge.</p>",
    "heading": "Worked Example 1: Charge leaving a box",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two distant sites have charge rates <span class=\"fl-inline\">dQ_1/dt=-\\alpha</span> and <span class=\"fl-inline\">dQ_2/dt=+\\alpha</span>, with <span class=\"fl-inline\">\\alpha&gt;0</span>. No current crosses a surface around either site. Is charge conserved locally?</p><p><b>Solution.</b> One surface enclosing both sites gives <span class=\"fl-inline\">d(Q_1+Q_2)/dt=0</span>. That single measurement misses where the changes occur. Draw a smaller closed surface <span class=\"fl-inline\">S_1</span> surrounding only the first site. Continuity requires</p><span class=\"fl-display\">\\oint_{S_1}\\mathbf J\\cdot d\\mathbf a=-\\frac{dQ_1}{dt}=\\alpha.</span><p>The stated zero current contradicts this requirement. A surface enclosing the second site needs outward flux <span class=\"fl-inline\">-\\alpha</span>. A connecting current of magnitude <span class=\"fl-inline\">\\alpha</span> from the first site to the second would satisfy both tests and preserve the unchanged total.</p>",
    "heading": "Worked Example 2: Local versus global",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can a globally constant total violate local conservation?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Equal distant loss and gain with no intervening flux preserves the total but violates the continuity equation.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does a positive outward flux lower the enclosed amount?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The outward normal makes <b><i>J</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>&gt;0</i>; the balance has a minus sign because the region loses what crosses outward.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Energy conservation and electromagnetism",
  "page": 8,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-27T-08-14.webp\" alt=\"Poynting Balance · stored field energy · change inside + outward flux + work on matter = 0\"></button><figcaption>Original control-volume schematic for 27-2 Energy conservation and electromagnetism.</figcaption></figure>"
   },
   {
    "body": "<p>Field energy can accumulate, cross a boundary, or be transferred to matter; the exchange rate per volume is <b><i>J</i></b> <i>·</i> <b><i>E</i></b>.</p><p>Let <i>u</i> denote electromagnetic field energy per volume and <b><i>S</i></b> its energy flux. If no matter exchanged energy with the field, a local balance would be <i>∂<sub>t</sub>u+</i> ∇ <i>·</i> <b><i>S</i></b> <i>=0</i>. Real charges complicate that subsystem. Switching on a lamp or heating a resistor creates or removes field energy through work exchanged with matter, so a coupling term is required.</p><p>The Lorentz force on a particle is <i>q(</i> <b><i>E</i></b> <i>+</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b> <i>)</i>. Its mechanical power is the dot product with velocity:</p><span class=\"fl-display\">q(\\mathbf E+\\mathbf v\\times\\mathbf B)\\cdot \\mathbf v=q\\mathbf E\\cdot \\mathbf v</span><p>Magnetic force does no instantaneous work because <i>(</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b> <i>)·</i> <b><i>v</i></b> <i>=0</i>. For many charges in a small volume, summing <i>q</i> <b><i>v</i></b> produces current density, so the power delivered by field to matter per volume is</p><span class=\"fl-display\">p_\\mathrm{matter}=\\mathbf J\\cdot \\mathbf E</span><p>The finite-volume field-energy balance is</p><span class=\"fl-display\">-\\frac d{dt}\\int_V u\\,dV=\\oint_{\\partial V}\\mathbf S\\cdot \\hat{\\mathbf n}\\,da+\\int_V \\mathbf J\\cdot \\mathbf E\\,dV</span><p>The left side is the rate at which field energy is lost from the volume. The first term on the right is outward field-energy flow; the second is energy delivered locally to matter. Rewriting with all terms on one side and using the divergence theorem gives</p><span class=\"fl-display\">\\frac{\\partial u}{\\partial t}+\\nabla \\cdot \\mathbf S=-\\mathbf J\\cdot \\mathbf E</span><p>Sign interpretation should come before algebra. In a resistor, <b><i>J</i></b> is broadly parallel to <b><i>E</i></b>, so <b><i>J</i></b> <i>·</i> <b><i>E</i></b> <i>&gt;0</i>: matter gains thermal energy and the field loses energy. In a generator region, mechanical forces may drive current against the electric field, giving <b><i>J</i></b> <i>·</i> <b><i>E</i></b> <i>&lt;0</i>: matter supplies energy to the field. The same equation handles both cases.</p><p>The local equation is not yet a derivation of <i>u</i> and <b><i>S</i></b>. It states the form they must satisfy. Maxwell's equations will identify a particularly simple pair. Several pairs can share the same divergence balance, so one must distinguish the conservation theorem from a unique microscopic claim about where every fragment of energy resides.</p><p>If matter energy is included in the subsystem, its local balance contains <i>+</i> <b><i>J</i></b> <i>·</i> <b><i>E</i></b>, which cancels the field sink. Adding matter and field equations yields total local conservation. Boundary terms must include material energy carried by particles crossing the surface as well as electromagnetic flux. Omitting either contribution produces false creation or destruction.</p>",
    "heading": "Central model"
   },
   {
    "body": "<p><b>Matter power density.</b></p><span class=\"fl-display\">p_\\mathrm{matter}=\\mathbf J\\cdot \\mathbf E</span><p>The magnetic part of Lorentz force contributes no power.</p><p><b>Integral field balance.</b></p><span class=\"fl-display\">\\frac d{dt}\\int_V u\\,dV+\\oint_{\\partial V}\\mathbf S\\cdot \\hat{\\mathbf n}\\,da=-\\int_V\\mathbf J\\cdot \\mathbf E\\,dV</span><p>Accumulation plus outward flow equals negative work on matter.</p><p><b>Local field balance.</b></p><span class=\"fl-display\">\\partial _t u+\\nabla \\cdot \\mathbf S=-\\mathbf J\\cdot \\mathbf E</span><p>This is Poynting's theorem before the field expressions are inserted.</p>",
    "heading": "Derivation ladder"
   },
   {
    "body": "<p><b>Problem.</b> In a resistor of volume <span class=\"fl-inline\">V</span>, the field does work at a uniform rate per volume <span class=\"fl-inline\">\\mathbf J\\cdot\\mathbf E=P_v&gt;0</span>. The stored field energy is steady. What is the net outward Poynting flux?</p><p><b>Solution.</b> The work rate is <span class=\"fl-inline\">P_vV</span> in watts. With <span class=\"fl-inline\">\\mathbf S</span> the energy flux density and <span class=\"fl-inline\">U</span> the field energy in the volume, Poynting's theorem gives</p><span class=\"fl-display\">\\frac{dU}{dt}+\\oint\\mathbf S\\cdot d\\mathbf a=-P_vV.</span><p>Because <span class=\"fl-inline\">dU/dt=0</span>, the outward flux is <span class=\"fl-inline\">-P_vV</span>. Energy enters the volume at rate <span class=\"fl-inline\">P_vV</span> and is converted to thermal energy. For example, a <span class=\"fl-inline\">6\\,\\mathrm W</span> steady resistor needs <span class=\"fl-inline\">6\\,\\mathrm W</span> of inward electromagnetic power even while its stored field energy stays constant.</p>",
    "heading": "Worked Example 3: Field energy in a resistor volume",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A driven medium has <span class=\"fl-inline\">\\mathbf J\\cdot\\mathbf E&lt;0</span>. Does its field energy necessarily increase?</p><p><b>Solution.</b> The electric force does negative work on the moving charges. An external drive can sustain their motion and feed energy into the electromagnetic field. Define the positive supply rate <span class=\"fl-inline\">P_{\\rm in}=-\\int\\mathbf J\\cdot\\mathbf E\\,dV</span>. The energy balance is</p><span class=\"fl-display\">\\frac{dU}{dt}=P_{\\rm in}-\\oint\\mathbf S\\cdot d\\mathbf a.</span><p>For a supply of <span class=\"fl-inline\">10\\,\\mathrm W</span> and an outward flux of <span class=\"fl-inline\">7\\,\\mathrm W</span>, stored energy increases by <span class=\"fl-inline\">3\\,\\mathrm J</span> per second. If <span class=\"fl-inline\">10\\,\\mathrm W</span> leaves, the stored energy is constant. The sign of the work term identifies the source. The flux determines how much of that energy stays.</p>",
    "heading": "Worked Example 4: Generator sign",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> What sign has <b><i>J</i></b> <i>·</i> <b><i>E</i></b> in an ordinary resistor?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It is positive, meaning the field loses energy while matter gains heat.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does magnetic force not appear in material power density?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Its cross-product force is perpendicular to particle velocity, so its dot product with velocity vanishes.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Energy density and energy flow in the electromagnetic field",
  "page": 11,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-27T-11-13.webp\" alt=\"Field Energy Density · electric magnetic · energy density is local; the Poynting vector carries it\"></button><figcaption>Original control-volume schematic for 27-3 Energy density and energy flow in the electromagnetic field.</figcaption></figure>"
   },
   {
    "body": "<p>Dotting Maxwell's curl equations with the fields and using a vector identity turns material power into a time derivative plus a divergence.</p><p>The derivation begins from the Ampere-Maxwell law,</p><span class=\"fl-display\">\\nabla \\times\\mathbf B=\\mu_0 \\mathbf J+\\mu_0 \\epsilon_0 \\frac{\\partial \\mathbf E}{\\partial t}</span><p>Solve for current and dot with <b><i>E</i></b>:</p><span class=\"fl-display\">\\mathbf J\\cdot \\mathbf E=\\frac1{\\mu_0 }\\mathbf E\\cdot (\\nabla \\times\\mathbf B)-\\epsilon_0 \\mathbf E\\cdot \\frac{\\partial \\mathbf E}{\\partial t}</span><p>The last term is already a time derivative, <i>-∂<sub>t</sub>(ε<sub>0</sub>E<sup>2</sup>/2)</i>. The curl term must be reorganized.</p><p>Use the identity</p><span class=\"fl-display\">\\nabla \\cdot (\\mathbf E\\times\\mathbf B)=\\mathbf B\\cdot (\\nabla \\times\\mathbf E)-\\mathbf E\\cdot (\\nabla \\times\\mathbf B)</span><p>Rearranging replaces <b><i>E</i></b> <i>·</i> ∇ <i>×</i> <b><i>B</i></b> with a divergence and a term involving ∇ <i>×</i> <b><i>E</i></b>. Faraday's law, ∇ <i>×</i> <b><i>E</i></b> <i>=-∂<sub>t</sub></i> <b><i>B</i></b>, turns the remaining dot product into <i>-∂<sub>t</sub>(B<sup>2</sup>/2)</i>. Collecting terms gives</p><span class=\"fl-display\">\\mathbf J\\cdot \\mathbf E=-\\frac{\\partial }{\\partial t}\\left(\\frac{\\epsilon_0 E^2}2+\\frac{B^2}{2\\mu_0 }\\right)-\\nabla \\cdot \\left(\\frac{\\mathbf E\\times\\mathbf B}{\\mu_0 }\\right)</span><p>Comparison with the local field-energy balance identifies</p><span class=\"fl-display\">u=\\frac{\\epsilon_0 E^2}2+\\frac{B^2}{2\\mu_0 },\\quad\\mathbf S=\\frac1{\\mu_0 }\\mathbf E\\times\\mathbf B=\\epsilon_0 c^2\\mathbf E\\times\\mathbf B</span><p>The two positive contributions to <i>u</i> match the static field-energy forms but remain valid in time-dependent vacuum fields. Poynting vector points perpendicular to both fields by the right-hand rule.</p><p>Dimensions are revealing. <i>ε<sub>0</sub>E<sup>2</sup></i> and <i>B<sup>2</sup>/μ<sub>0</sub></i> both have energy-density units. Multiplying energy density by a speed produces energy flux; in a plane wave <i>|</i> <b><i>S</i></b> <i>|=cu</i>. In a general near field, however, <b><i>S</i></b> <i>/u</i> need not represent a material parcel velocity and can have complicated spatial structure. The local conservation equation, not a particle-stream picture, gives the safe interpretation.</p><p>Poynting's theorem is an identity for fields satisfying Maxwell's equations and sufficiently smooth derivatives. It does not by itself specify boundary or initial conditions. A numerical field solver can use it as a stringent residual: the volume-integrated mismatch among accumulation, boundary flux, and material work should decrease with grid refinement. A nonzero residual may indicate discretization error, inconsistent sources, or energy leaking through an uncounted boundary.</p><p>The derivation's signs can be rebuilt instead of memorized. Choose a resistor with positive material power. Field energy must decrease or flow inward to replace what is dissipated. That physical test fixes the sign of <i>-</i> <b><i>J</i></b> <i>·</i> <b><i>E</i></b> in the field equation and the direction of <b><i>E</i></b> <i>×</i> <b><i>B</i></b> at the conductor surface.</p>",
    "heading": "Central model"
   },
   {
    "body": "<p><b>Vector identity.</b></p><span class=\"fl-display\">\\nabla \\cdot (\\mathbf E\\times\\mathbf B)=\\mathbf B\\cdot (\\nabla \\times\\mathbf E)-\\mathbf E\\cdot (\\nabla \\times\\mathbf B)</span><p>This identity supplies the divergence term.</p><p><b>Field energy density.</b></p><span class=\"fl-display\">u=\\frac{\\epsilon_0 E^2}2+\\frac{B^2}{2\\mu_0 }</span><p>Both contributions are nonnegative in vacuum.</p><p><b>Poynting vector.</b></p><span class=\"fl-display\">\\mathbf S=\\frac1{\\mu_0 }\\mathbf E\\times\\mathbf B=\\epsilon_0 c^2\\mathbf E\\times\\mathbf B</span><p>Its surface-normal component is power per area crossing the surface.</p>",
    "heading": "Derivation ladder"
   },
   {
    "body": "<p><b>Problem.</b> Rearrange the divergence of a cross product to isolate <span class=\"fl-inline\">\\mathbf E\\cdot(\\nabla\\times\\mathbf B)</span>. Check the sign of the magnetic energy term using Faraday's law.</p><p><b>Solution.</b> Write the divergence with the fields in the same order as in <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span>. The product rule gives</p><span class=\"fl-display\">\\begin{aligned}\\nabla\\cdot(\\mathbf E\\times\\mathbf B)={}&amp;\\mathbf B\\cdot(\\nabla\\times\\mathbf E)\\\\&amp;-\\mathbf E\\cdot(\\nabla\\times\\mathbf B).\\end{aligned}</span><p>Move the last term to the left and the divergence to the right. Faraday's law turns the remaining curl of <span class=\"fl-inline\">\\mathbf E</span> into <span class=\"fl-inline\">-\\partial_t\\mathbf B</span>. Since <span class=\"fl-inline\">\\mathbf B\\cdot\\partial_t\\mathbf B=\\partial_t(B^2/2)</span>, division by <span class=\"fl-inline\">\\mu_0</span> gives</p><span class=\"fl-display\">\\frac{\\mathbf E\\cdot(\\nabla\\times\\mathbf B)}{\\mu_0}=-\\partial_t\\!\\left(\\frac{B^2}{2\\mu_0}\\right)-\\nabla\\cdot\\mathbf S.</span><p>Both terms on the right are rates per volume. Reversing the field order in the cross product would reverse the flux sign.</p>",
    "heading": "Worked Example 5: Vector-identity sign check",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Uniform, static, nonzero <span class=\"fl-inline\">\\mathbf E</span> and <span class=\"fl-inline\">\\mathbf B</span> are parallel in a source-free vacuum region. Find the field energy density and energy flux.</p><p><b>Solution.</b> The energy depends on the magnitudes of the two fields. The flux also depends on their relative direction.</p><span class=\"fl-display\">u=\\tfrac12\\epsilon_0E^2+\\frac{B^2}{2\\mu_0},\\qquad\\mathbf S=\\frac{\\mathbf E\\times\\mathbf B}{\\mu_0}.</span><p>Each term in <span class=\"fl-inline\">u</span> is positive, while the cross product vanishes. Energy is present with zero net flow. This is consistent with local conservation because both <span class=\"fl-inline\">\\partial_tu</span> and <span class=\"fl-inline\">\\nabla\\cdot\\mathbf S</span> vanish.</p><p>If instead the same uniform fields are perpendicular, the energy density is unchanged and <span class=\"fl-inline\">|\\mathbf S|=EB/\\mu_0</span>. A uniform flux can enter one face of a box and leave another without changing the stored energy.</p>",
    "heading": "Worked Example 6: Parallel fields",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> If <b><i>E</i></b> and <b><i>B</i></b> are parallel, what is <b><i>S</i></b>?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It is zero because the cross product vanishes, even though the local field energy density can be nonzero.</p>"
   },
   {
    "body": "<p><b>Question.</b> Which Maxwell equations supply the two energy-density time derivatives?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Ampere-Maxwell supplies the electric term and Faraday's law converts the remaining curl term into the magnetic derivative.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The ambiguity of the field energy",
  "page": 15,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-27T-15-18.webp\" alt=\"Poynting Ambiguity · candidate density · local allocation · added divergence · local allocation · same total balance · local allocation · local bookkeeping can shift while observable totals stay fixed\"></button><figcaption>Original control-volume schematic for 27-4 The ambiguity of the field energy.</figcaption></figure>"
   },
   {
    "body": "<p>A conservation equation fixes accumulation plus divergence, not a mathematically unique local split between density and flux; the standard pair is simple, local, positive, and experimentally successful.</p><p>The derivation has found a pair <i>(u,</i> <b><i>S</i></b> <i>)</i> that satisfies the local balance, but the equation alone does not prove that this pair is the unique spatial assignment of energy. Let <b><i>C</i></b> <i>(</i> <b><i>x</i></b> <i>,t)</i> be a smooth vector field and define</p><span class=\"fl-display\">u'=u+\\nabla \\cdot \\mathbf C,\\quad\\mathbf S'=\\mathbf S-\\frac{\\partial \\mathbf C}{\\partial t}</span><p>Because time and space derivatives commute,</p><span class=\"fl-display\">\\partial _t u'+\\nabla \\cdot \\mathbf S'=\\partial _t u+\\nabla \\cdot \\mathbf S</span><p>The same local source equation is therefore satisfied.</p><p>This freedom is constrained, not arbitrary permission to assign any desired energy. Alternative expressions typically contain additional derivatives, must respect boundary conditions, symmetries, and covariance, and must reproduce the same measurable total transfers. If <b><i>C</i></b> vanishes suitably at infinity or its surface term is controlled, the integrated total energy is unchanged: <i>∫</i> ∇ <i>·</i> <b><i>C</i></b> <i>dV</i> becomes a boundary integral.</p><p>The standard vacuum density <i>ε<sub>0</sub>E<sup>2</sup>/2+B<sup>2</sup>/(2μ<sub>0</sub>)</i> is especially attractive because it is local in the fields, simple, positive, and works for dynamic fields. Poynting vector then follows as <b><i>E</i></b> <i>×</i> <b><i>B</i></b> <i>/μ<sub>0</sub></i>. No experiment discussed here distinguishes a more complicated rearrangement of local density and flux that preserves all total predictions.</p><p>Static electrostatics offers several globally equivalent formulas. Under suitable boundary conditions,</p><span class=\"fl-display\">U=\\frac12\\int \\rho \\phi \\,dV=\\frac{\\epsilon_0 }2\\int E^2\\,dV</span><p>The equality of integrals does not make <i>ρφ/2</i> a universally valid local density for time-dependent fields. Integration by parts and field equations move contributions between source regions, field regions, and boundaries. In dynamics, the <i>E<sup>2</sup>+B<sup>2</sup></i> expression participates directly in the local Poynting balance.</p><p>Ambiguity also explains why energy-flow pictures can look counterintuitive without threatening observed conservation. A different admissible local split may alter a detailed path while leaving source work, detector absorption, and net boundary transfer unchanged. The standard Poynting choice remains the conventional and most useful one, and no disagreement with experiment follows from using it consistently.</p><p>One must not confuse this limited density-flux freedom with gauge freedom of electromagnetic potentials. The standard <i>u</i> and <b><i>S</i></b> are already built from gauge-invariant fields. Nor does ambiguity mean energy conservation is uncertain. The total balance and measurable transfers are the stable content; the fine-grained localization can admit equivalent mathematical descriptions.</p>",
    "heading": "Central model"
   },
   {
    "body": "<p><b>Admissible redistribution.</b></p><span class=\"fl-display\">u'=u+\\nabla \\cdot \\mathbf C,\\quad\\mathbf S'=\\mathbf S-\\partial _t\\mathbf C</span><p>The added terms cancel in the continuity equation.</p><p><b>Electrostatic total identity.</b></p><span class=\"fl-display\">U=\\frac12\\int \\rho \\phi \\,dV=\\frac{\\epsilon_0 }2\\int E^2\\,dV</span><p>Boundary conditions are part of the equality.</p><p><b>Stable balance.</b></p><span class=\"fl-display\">\\partial _t u'+\\nabla \\cdot \\mathbf S'=\\partial _t u+\\nabla \\cdot \\mathbf S</span><p>Local rearrangement leaves the measured source term unchanged.</p>",
    "heading": "Derivation ladder"
   },
   {
    "body": "<p><b>Problem.</b> Let <span class=\"fl-inline\">\\mathbf C(\\mathbf x,t)</span> be a smooth vector field. Show that the modified quantities <span class=\"fl-inline\">u'=u+\\nabla\\cdot\\mathbf C</span> and <span class=\"fl-inline\">\\mathbf S'=\\mathbf S-\\partial_t\\mathbf C</span> give the same local energy balance. When are their integrated energies equal?</p><p><b>Solution.</b> Substitute both definitions into the left side of the balance before assigning any physical meaning to the separate terms.</p><span class=\"fl-display\">\\begin{aligned}\\partial_tu'+\\nabla\\cdot\\mathbf S'={}&amp;\\partial_tu+\\nabla\\cdot\\mathbf S\\\\&amp;+\\partial_t(\\nabla\\cdot\\mathbf C)\\\\&amp;-\\nabla\\cdot\\partial_t\\mathbf C.\\end{aligned}</span><p>The last two terms cancel since smooth spatial and time derivatives commute. Thus the local work on matter is unchanged. Integrating the density difference over a fixed volume and using the divergence theorem gives</p><span class=\"fl-display\">U'-U=\\oint_{\\partial V}\\mathbf C\\cdot d\\mathbf a.</span><p>The totals agree if this surface integral vanishes, for instance if <span class=\"fl-inline\">\\mathbf C</span> is zero at the boundary. Otherwise any change in this boundary energy is compensated by the corresponding change in the assigned flux.</p>",
    "heading": "Worked Example 7: Redistributing density and flux",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In electrostatics compare <span class=\"fl-inline\">\\tfrac12\\int_V\\rho\\phi\\,dV</span> with the field energy inside <span class=\"fl-inline\">V</span>. Which boundary term controls their equality? Assume smooth charge distributions.</p><p><b>Solution.</b> Gauss's law gives <span class=\"fl-inline\">\\rho=\\epsilon_0\\nabla\\cdot\\mathbf E</span>. Move the derivative using the product rule and substitute <span class=\"fl-inline\">\\nabla\\phi=-\\mathbf E</span>.</p><span class=\"fl-display\">\\begin{aligned}\\phi\\nabla\\cdot\\mathbf E&amp;=\\nabla\\cdot(\\phi\\mathbf E)-\\mathbf E\\cdot\\nabla\\phi\\\\&amp;=\\nabla\\cdot(\\phi\\mathbf E)+E^2.\\end{aligned}</span><p>Integrate and convert the divergence to a surface flux. Writing <span class=\"fl-inline\">U_\\rho=\\tfrac12\\int_V\\rho\\phi\\,dV</span> gives</p><span class=\"fl-display\">U_\\rho=\\frac{\\epsilon_0}2\\int_V E^2\\,dV+\\frac{\\epsilon_0}2\\oint_{\\partial V}\\phi\\mathbf E\\cdot d\\mathbf a.</span><p>For localized sources with zero potential at infinity, <span class=\"fl-inline\">\\phi</span> falls at least as fast as <span class=\"fl-inline\">1/r</span> and <span class=\"fl-inline\">E</span> as <span class=\"fl-inline\">1/r^2</span>. The growing area leaves a surface term of order <span class=\"fl-inline\">1/r</span> or smaller, so the all-space totals agree. Locally a charge-free region can still contain electric field energy.</p>",
    "heading": "Worked Example 8: Static energy identities",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Does ambiguity make total energy conservation optional?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It concerns equivalent local density-flux assignments; net work and boundary transfer remain constrained.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is <i>ρφ/2</i> not adopted as general dynamic field-energy density?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Its static integral equivalence uses field equations and boundaries; it does not supply the general local dynamic balance.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Examples of energy flow",
  "page": 19,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-27T-19-13.webp\" alt=\"Energy Flow Examples · energy can flow through the fields outside circuit elements\"></button><figcaption>Original control-volume schematic for 27-5 Examples of energy flow.</figcaption></figure>"
   },
   {
    "body": "<p>Poynting vector gives correct but sometimes surprising routes for wave energy, capacitor charging, conductor heating, and circulating static-field flow.</p><p>For a plane wave in vacuum, <b><i>E</i></b> <i>perpendicular to</i> <b><i>B</i></b> <i>perpendicular to</i> <span class=\"fl-inline\">\\hat{\\mathbf{k}}</span>, <i>B=E/c</i>, and <b><i>E</i></b> <i>×</i> <b><i>B</i></b> points along propagation. Therefore</p><span class=\"fl-display\">S=\\epsilon_0 cE^2,\\quad u=\\epsilon_0 E^2,\\quad S=cu</span><p>For <i>E=E<sub>0</sub>cos(kx-ω t)</i>, the time average is</p><span class=\"fl-display\">\\langle S\\rangle=\\frac12\\epsilon _0cE_0^2</span><p>This is the intensity. Equal instantaneous electric and magnetic contributions make the total wave energy density <i>ε<sub>0</sub>E<sup>2</sup></i>.</p><p>A slowly charging circular parallel-plate capacitor reveals a less obvious path. Between plates of radius <i>a</i> and separation <i>h</i>, take the approximately uniform axial field <i>E(t)</i>. Field energy is</p><span class=\"fl-display\">U=\\frac{\\epsilon_0 E^2}2\\pi a^2 h,\\quad\\frac{dU}{dt}=\\epsilon_0 \\pi a^2hE\\dot E</span><p>Displacement current creates an azimuthal magnetic field at the rim, <i>B(a)=a(d(E)/dt)/(2c<sup>2</sup>)</i>. The cross product points radially inward through the cylindrical side surface. Multiplying <i>S=ε<sub>0</sub>c<sup>2</sup>EB</i> by area <i>2π ah</i> gives exactly <i>dU/dt</i>. Energy enters the gap through its sides, not by traveling axially through the conducting plates.</p><p>Around a resistive wire, surface charges establish an electric field with a component along the wire, while current produces an azimuthal magnetic field. Their cross product points radially inward at the wire surface. The surface integral of Poynting flux equals the Joule heating <i>∫</i> <b><i>J</i></b> <i>·</i> <b><i>E</i></b> <i>dV</i>. Circuit language says a source delivers power through voltage and current; the field picture locates the energy transport in the surrounding space and into the conductor.</p><p>A coaxial cable provides a clean version. The electric field is radial between conductors and magnetic field azimuthal, so Poynting vector runs along the cable. Integrating over the annular cross-section gives <i>P=VI</i>. Where a load absorbs power, fields bend so the flux enters the load. The wire guides the field configuration; it need not contain all the electromagnetic energy flow inside its metal.</p><p>Static fields can have nonzero Poynting vector. Place a charge near a magnet: the electric and magnetic fields can cross so that <b><i>S</i></b> circulates in closed loops. Because the fields and energy density are time independent and no matter absorbs power in the region, ∇ <i>·</i> <b><i>S</i></b> <i>=0</i>. Energy can circulate without accumulating. This is analogous to a steady incompressible flow, not perpetual extraction of work.</p><p>These paths should be treated as predictions of a chosen local bookkeeping scheme, not material streamlines. The robust checks are total power into a device, local material work, and change of stored field energy. A complete boundary is essential: inspecting one surface patch can suggest a paradox that disappears when all faces are included.</p>",
    "heading": "Central model"
   },
   {
    "body": "<p><b>Wave intensity.</b></p><span class=\"fl-display\">\\langle S\\rangle=\\frac12\\epsilon_0 c E_0^2,\\quad\\langle S\\rangle=c\\langle u\\rangle</span><p>The factor one-half is the average of <i>cos<sup>2</sup></i>.</p><p><b>Charging capacitor.</b></p><span class=\"fl-display\">\\frac{dU}{dt}=\\epsilon_0 \\pi a^2hE\\dot E=\\oint_\\mathrm{side}(-\\mathbf S\\cdot \\hat{\\mathbf n})\\,da</span><p>Poynting flux points inward through the gap's cylindrical rim.</p><p><b>Circuit power.</b></p><span class=\"fl-display\">P=\\int\\mathbf S\\cdot  d\\mathbf a=VI</span><p>A coaxial geometry makes the surrounding-field transport explicit.</p>",
    "heading": "Derivation ladder"
   },
   {
    "body": "<p><b>Problem.</b> A plane sinusoidal electromagnetic wave in vacuum has peak electric field <span class=\"fl-inline\">E_0</span>. Find its cycle-averaged intensity, first using the peak field and then the root-mean-square field.</p><p><b>Solution.</b> The magnetic amplitude is <span class=\"fl-inline\">E_0/c</span>. Both fields have the same phase <span class=\"fl-inline\">\\psi</span> and are perpendicular. The magnitude of the Poynting vector along the propagation direction is</p><span class=\"fl-display\">S=\\frac{E_0^2}{\\mu_0c}\\cos^2\\psi=\\epsilon_0 cE_0^2\\cos^2\\psi.</span><p>Use <span class=\"fl-inline\">\\cos^2\\psi=(1+\\cos2\\psi)/2</span>. The oscillating part averages to zero over a cycle, giving <span class=\"fl-inline\">I=\\epsilon_0 cE_0^2/2</span>. Because <span class=\"fl-inline\">E_{\\rm rms}=E_0/\\sqrt2</span>, one can also write <span class=\"fl-inline\">I=\\epsilon_0 cE_{\\rm rms}^2</span>. Using the rms amplitude and dividing by two again would underestimate the intensity.</p>",
    "heading": "Worked Example 9: Plane-wave intensity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A circular parallel-plate capacitor has radius <span class=\"fl-inline\">a</span>, vacuum gap <span class=\"fl-inline\">h\\ll a</span> and nearly uniform field <span class=\"fl-inline\">E(t)\\hat{\\mathbf z}</span>. In the quasistatic approximation, show that power entering the cylindrical side equals the rate of increase of electric field energy. Neglect fringing.</p><p><b>Solution.</b> A circular path at the rim encloses electric flux <span class=\"fl-inline\">\\pi a^2E</span>. The displacement current in the gap supplies its magnetic circulation. In the positive azimuthal direction,</p><span class=\"fl-display\">2\\pi a B_\\theta=\\mu_0\\epsilon_0\\pi a^2\\dot E,\\qquad B_\\theta=\\frac{a\\dot E}{2c^2}.</span><p>Since <span class=\"fl-inline\">\\hat{\\mathbf z}\\times\\hat{\\boldsymbol\\theta}=-\\hat{\\mathbf r}</span>, the radial flux is <span class=\"fl-inline\">S_r=-\\epsilon_0 aE\\dot E/2</span>. The flat faces contribute no normal flux. Multiplying by the side area and changing sign to count inward power gives</p><span class=\"fl-display\">\\begin{aligned}P_{\\rm in}&amp;=-2\\pi ah S_r=\\epsilon_0\\pi a^2h E\\dot E\\\\&amp;=\\frac d{dt}\\left(\\frac{\\epsilon_0 E^2}2\\pi a^2h\\right).\\end{aligned}</span><p>The expression in parentheses is electric energy density times the gap volume. During charging the flux is inward, and during discharge the sign reverses. Magnetic energy corrections are beyond this quasistatic estimate.</p>",
    "heading": "Worked Example 10: Charging capacitor flux",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Can a time-independent field have nonzero Poynting vector?</p>",
    "heading": "Concept Check 9",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. It may form divergence-free closed loops, producing no local accumulation or material work.</p>"
   },
   {
    "body": "<p><b>Question.</b> Where does energy enter the idealized charging-capacitor gap?</p>",
    "heading": "Concept Check 10",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Through the cylindrical side surface, because axial electric and azimuthal magnetic fields give radially inward Poynting vector.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Field momentum",
  "page": 22,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-27T-22-12.webp\" alt=\"Field Momentum Pressure · field momentum changes when radiation is absorbed or reflected\"></button><figcaption>Original control-volume schematic for 27-6 Field momentum.</figcaption></figure>"
   },
   {
    "body": "<p>Energy flux carries momentum density <b><i>g</i></b> <i>=</i> <b><i>S</i></b> <i>/c<sup>2</sup></i>; momentum conservation also requires a tensorial flux that appears as electromagnetic stress and pressure.</p><p>Relativity joins energy and momentum, so energy flow should carry momentum. The general relation between energy flux and momentum density is</p><span class=\"fl-display\">\\mathbf g=\\frac{\\mathbf S}{c^2}=\\epsilon_0 \\mathbf E\\times\\mathbf B</span><p>Units confirm the statement: watts per square metre divided by speed squared equals momentum per volume. Direction follows Poynting vector.</p><p>A stream of particles supplies a mechanical check. If <i>N</i> particles per volume move with velocity <b><i>v</i></b>, energy flux is <i>N</i> <b><i>v</i></b> <i>E<sub>particle</sub></i>, while momentum density is <i>N</i> <b><i>p</i></b>. Relativistic relations give <b><i>p</i></b> <i>=</i> <b><i>v</i></b> <i>E<sub>particle</sub>/c<sup>2</sup></i>, hence the same <b><i>g</i></b> <i>=</i> <b><i>S</i></b> <i>/c<sup>2</sup></i>. For light, energy <i>U</i> carries momentum <i>U/c</i> along propagation; since it moves at <i>c</i>, momentum density is energy flux divided by <i>c<sup>2</sup></i>.</p><p>Einstein's boxcar argument supplies an independent check. Move energy <i>U</i> from one end of a freely rolling car of mass <i>M</i> to the other over distance <i>L</i>. Because energy has mass equivalent <i>U/c<sup>2</sup></i>, keeping the center of energy fixed requires the car to recoil a distance <i>x</i> such that</p><span class=\"fl-display\">Mx=\\frac{U}{c^2}L</span><p>If a light pulse carries the energy, the travel time is approximately <i>L/c</i>. A pulse momentum <i>p</i> gives the car speed <i>p/M</i> during that time, hence <i>x=(p/M)(L/c)</i>. Combining the two relations yields <i>p=U/c</i>. The same momentum is also required for angular-momentum conservation when energy is transported between separated points in a moving system. Thus the energy-flow/momentum relation is not peculiar to one field calculation.</p><p>Momentum has three components, and each component can flow across a surface in three directions. Its flux is therefore not a single vector but a rank-two stress tensor. The official section motivates momentum density rather than carrying out the full stress-tensor derivation. We include the following standard relation only as a clearly labeled bridge for closing momentum-balance exercises; it is not derived from the chapter's argument. In vacuum, one common Maxwell stress convention is</p><span class=\"fl-display\">T_{ij}=\\epsilon_0 \\left(E_i E_j-\\frac12\\delta _{ij}E^2\\right)+\\frac1{\\mu_0 }\\left(B_i B_j-\\frac12\\delta _{ij}B^2\\right)</span><p>With the displayed sign convention the precise local relation is</p><span class=\"fl-display\">\\mathbf f_\\mathrm{matter}=\\nabla \\cdot \\mathbf T-\\frac{\\partial \\mathbf g}{\\partial t}</span><p>Thus <b><i>T</i></b> <i>·</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> is the surface traction entering the integrated force formula, while the outward field-momentum flux tensor is <i>-</i> <b><i>T</i></b> in a continuity-equation convention. Stating that sign prevents the common mistake of adding stress and momentum-density terms with incompatible meanings.</p><p>A plane wave has momentum density <i>g=u/c</i> and delivers momentum when absorbed. If intensity is <i>I</i>, a perfectly absorbing normal surface receives pressure <i>I/c</i>. A perfect reflector reverses the normal momentum, ideally giving <i>2I/c</i>. Energy absorption and momentum transfer are therefore two components of one relativistic exchange.</p><p>Static crossed fields may possess field momentum even when no macroscopic object moves. A charge-magnet configuration can have both circulating Poynting flow and nonzero <i>ε<sub>0</sub></i> <b><i>E</i></b> <i>×</i> <b><i>B</i></b>. When the magnet or charge is changed, field momentum can be transferred to matter. Complete analyses may also require hidden mechanical momentum in stressed current-carrying material; counting field momentum alone is not always the whole closed-system ledger.</p><p>The momentum viewpoint resolves the unequal-force puzzle of moving charges. Equal-time forces on particles need not be equal and opposite because field momentum can change and momentum can cross the boundary between them. Local conservation applies to matter plus field. Newton's third-law pair is replaced by a density-and-flux balance compatible with finite propagation speed.</p><p>Energy density, energy flux, momentum density, and stress are components of the electromagnetic stress-energy tensor. This larger structure explains why a Lorentz boost mixes energy and momentum descriptions. The chapter's three-vector relations are not isolated rules: they are projections of a covariant local conservation law.</p>",
    "heading": "Central model"
   },
   {
    "body": "<p><b>Momentum density.</b></p><span class=\"fl-display\">\\mathbf g=\\frac{\\mathbf S}{c^2}=\\epsilon_0 \\mathbf E\\times\\mathbf B</span><p>Energy flow and momentum density point together.</p><p><b>Einstein boxcar check.</b></p><span class=\"fl-display\">Mx=\\frac U{c^2}L,\\quad x=\\frac pM\\frac Lc\\implies p=\\frac Uc</span><p>Center-of-energy and angular-momentum consistency require transported energy to carry momentum.</p><p><b>Contextual bridge: Maxwell stress (not derived in the official section).</b></p><span class=\"fl-display\">T_{ij}=\\epsilon_0 (E_i E_j-\\frac12\\delta _{ij}E^2)+\\mu_0 ^{-1}(B_i B_j-\\frac12\\delta _{ij}B^2)</span><p>For this sign convention, <b><i>f</i></b><i><sub>matter</sub>=</i> ∇ <i>·</i> <b><i>T</i></b> <i>-∂<sub>t</sub></i> <b><i>g</i></b>.</p>",
    "heading": "Derivation ladder"
   },
   {
    "body": "<p><b>Problem.</b> A normally incident vacuum light beam has intensity <span class=\"fl-inline\">I</span> and is fully absorbed. Find the momentum delivered per unit area per unit time, and compare with perfect reflection.</p><p><b>Solution.</b> In time <span class=\"fl-inline\">dt</span> an area <span class=\"fl-inline\">A</span> intercepts energy <span class=\"fl-inline\">dU=IA\\,dt</span>. The incident light carries momentum <span class=\"fl-inline\">dU/c</span> along the normal. Absorption transfers this full amount to the surface, so the pressure is</p><span class=\"fl-display\">p_{\\rm abs}=\\frac{dU/c}{A\\,dt}=\\frac Ic.</span><p>The units are <span class=\"fl-inline\">\\mathrm{(W/m^2)/(m/s)=N/m^2}</span>. For perfect reflection at a stationary mirror, the normal light momentum changes from <span class=\"fl-inline\">+dU/c</span> to <span class=\"fl-inline\">-dU/c</span>. The mirror receives the opposite change, giving pressure <span class=\"fl-inline\">2I/c</span>.</p>",
    "heading": "Worked Example 11: Absorbing light pressure",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A uniform stream of particles has number density <span class=\"fl-inline\">N</span>, energy <span class=\"fl-inline\">E</span> per particle including rest energy, momentum <span class=\"fl-inline\">\\mathbf p</span> per particle and velocity <span class=\"fl-inline\">\\mathbf v</span>, all measured in one frame. Relate the energy flux <span class=\"fl-inline\">\\mathbf S</span> to the momentum density <span class=\"fl-inline\">\\mathbf g</span>.</p><p><b>Solution.</b> In time <span class=\"fl-inline\">dt</span>, the particles crossing a normal area <span class=\"fl-inline\">A</span> occupy a volume <span class=\"fl-inline\">Av\\,dt</span>. Multiply their number by <span class=\"fl-inline\">E</span> and divide by <span class=\"fl-inline\">A\\,dt</span>. The energy flux points along the stream. The momentum per volume is the number density times the single-particle momentum.</p><span class=\"fl-display\">\\mathbf S=NE\\mathbf v,\\qquad\\mathbf g=N\\mathbf p.</span><p>For massive particles <span class=\"fl-inline\">\\mathbf p=\\gamma m\\mathbf v</span> and <span class=\"fl-inline\">E=\\gamma mc^2</span>, hence <span class=\"fl-inline\">\\mathbf p=E\\mathbf v/c^2</span>. Substitution gives <span class=\"fl-inline\">\\mathbf g=\\mathbf S/c^2</span>. Each stream obeys this relation, so adding independent streams preserves it.</p><p>For a single light beam <span class=\"fl-inline\">|\\mathbf S|=uc</span>, where <span class=\"fl-inline\">u</span> is energy density. Its momentum per volume is therefore <span class=\"fl-inline\">u/c</span>, consistent with <span class=\"fl-inline\">p=E/c</span> for each photon.</p>",
    "heading": "Worked Example 12: Particle-stream proof",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is momentum flux not represented by one vector?</p>",
    "heading": "Concept Check 11",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Momentum itself has three components, and each may cross surfaces in three directions, requiring two indices.</p>"
   },
   {
    "body": "<p><b>Question.</b> What pressure does a perfectly absorbing surface receive from normal intensity <i>I</i>?</p>",
    "heading": "Concept Check 12",
    "kind": "check",
    "answer": "<p><b>Answer.</b> <i>I/c</i>, because absorbed energy <i>U</i> delivers momentum <i>U/c</i>.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 27,
  "groups": [
   {
    "body": "<p><b>Global constancy automatically means local conservation.</b> Distant loss and gain can preserve a total without an intervening flux.</p><p><b>Positive divergence means accumulation.</b> With outward flux convention, positive divergence produces local loss unless a source replenishes it.</p><p><b>Magnetic force performs work because it changes motion.</b> It changes momentum direction, but its instantaneous power is zero.</p><p><b><i>J</i></b> <i>·</i> <b><i>E</i></b> <b>is field power gained.</b> Positive value is power gained by matter and lost by the field.</p><p><b>Field energy is only electric.</b> Dynamic electromagnetic energy contains both <i>ε<sub>0</sub>E<sup>2</sup>/2</i> and <i>B<sup>2</sup>/(2μ<sub>0</sub>)</i>.</p><p><b>Poynting vector always equals energy density times a material velocity.</b> The relation <i>S=cu</i> is special to a plane wave; near fields can circulate.</p><p><b>Zero Poynting vector means zero field energy.</b> Parallel nonzero fields have <b><i>S</i></b> <i>=0</i> but positive <i>u</i>.</p><p><b>A static configuration cannot have energy flow.</b> It may have divergence-free circulating Poynting vector.</p><p><b>Capacitor energy enters straight down the wire into the gap.</b> In the idealized quasistatic field picture it crosses the cylindrical side surface.</p><p><b>Energy-density ambiguity destroys conservation.</b> Equivalent local redistributions preserve complete balances and measured transfers.</p><p><b>Momentum density is</b> <b><i>S</i></b> <i>/c</i><b>.</b> It is <b><i>S</i></b> <i>/c<sup>2</sup></i>; pulse momentum becomes <i>U/c</i> only after integrating a flow moving at <i>c</i>.</p><p><b>Momentum flux is another vector.</b> It is a tensor because three momentum components can cross surfaces in three directions.</p>",
    "heading": "Misconceptions and repairs",
    "major": true
   },
   {
    "body": "<p>Relativity favors local conservation: changes in a density are connected to flux through nearby boundaries. Electromagnetic fields transfer power to matter at <b><i>J</i></b> <i>·</i> <b><i>E</i></b>. Maxwell's curl equations turn that power into the local balance <i>∂<sub>t</sub>u+</i> ∇ <i>·</i> <b><i>S</i></b> <i>=-</i> <b><i>J</i></b> <i>·</i> <b><i>E</i></b>, with <i>u=ε<sub>0</sub>E<sup>2</sup>/2+B<sup>2</sup>/(2μ<sub>0</sub>)</i> and <b><i>S</i></b> <i>=</i> <b><i>E</i></b> <i>×</i> <b><i>B</i></b> <i>/μ<sub>0</sub></i>. The local density-flux split admits limited equivalent rearrangements, while total predictions remain fixed. Poynting flow correctly accounts for waves, capacitors, circuits, and static circulation. Energy flux carries momentum density <b><i>g</i></b> <i>=</i> <b><i>S</i></b> <i>/c<sup>2</sup></i>, and stress describes momentum crossing surfaces.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\partial _t\\rho +\\nabla \\cdot \\mathbf J=0,\\quad\\frac d{dt}\\int_V \\rho \\,dV=-\\oint_{\\partial V}\\mathbf J\\cdot \\hat{\\mathbf n}\\,da</span><span class=\"fl-display\">\\partial _t u+\\nabla \\cdot \\mathbf S=-\\mathbf J\\cdot \\mathbf E</span><span class=\"fl-display\">u=\\frac{\\epsilon_0 E^2}2+\\frac{B^2}{2\\mu_0 },\\quad\\mathbf S=\\frac{\\mathbf E\\times\\mathbf B}{\\mu_0 }</span><span class=\"fl-display\">\\langle I\\rangle=\\frac12\\epsilon_0 c E_0^2,\\quad\\mathbf g=\\frac{\\mathbf S}{c^2}=\\epsilon_0 \\mathbf E\\times\\mathbf B</span><span class=\"fl-display\">p_\\mathrm{abs}=\\frac Ic,\\quad p_\\mathrm{refl}=\\frac{2I}c</span>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<p><b>Local conservation:</b> density change tied to flux through neighboring boundaries.</p><p><b>Control volume:</b> chosen spatial region for an integral balance.</p><p><b>Outward flux:</b> signed transfer through a boundary in the outward-normal direction.</p><p><b>Material power density:</b> <b><i>J</i></b> <i>·</i> <b><i>E</i></b>.</p><p><b>Field energy density:</b> standard vacuum value <i>ε<sub>0</sub>E<sup>2</sup>/2+B<sup>2</sup>/(2μ<sub>0</sub>)</i>.</p><p><b>Poynting vector:</b> standard electromagnetic energy flux <b><i>E</i></b> <i>×</i> <b><i>B</i></b> <i>/μ<sub>0</sub></i>.</p><p><b>Intensity:</b> time-averaged wave energy flux.</p><p><b>Density-flux ambiguity:</b> freedom to make linked local redistributions that leave the balance unchanged.</p><p><b>Field momentum density:</b> <b><i>S</i></b> <i>/c<sup>2</sup></i>.</p><p><b>Maxwell stress tensor:</b> momentum-flux tensor of the electromagnetic field.</p><p><b>Radiation pressure:</b> force per area produced by radiation momentum transfer.</p><p><b>Hidden momentum:</b> mechanical momentum that may reside in internally stressed steady-current matter and complete a static system ledger.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
