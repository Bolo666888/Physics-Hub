Feynman.add('2-37', 'lessons', [
 {
  "id": "1",
  "title": "Understanding ferromagnetism",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can quantum exchange favor parallel spin order strongly enough to explain ferromagnetism, and what can a phenomenological molecular field explain without becoming a literal magnetic field?</p>"
   },
   {
    "body": "<p>Magnetization is a continuum average over many atoms. Its equivalent current is useful macroscopically but does not resolve microscopic spin density. The strong alignment energy comes from quantum mechanics: antisymmetry of many-electron states and Coulomb interactions create exchange energies whose sign and magnitude depend on orbitals, separation, and electronic structure. A simple localized-spin model writes a pair interaction <i>-J<sub>ij</sub></i> <b><i>S</i></b><i><sub>i</sub>·</i> <b><i>S</i></b><i><sub>j</sub></i>; positive <i>J<sub>ij</sub></i> favors parallel spins under this sign convention. Mean field replaces neighbors by an effective field proportional to <i>M</i>.</p><span class=\"fl-display\">\\mathcal H_\\mathrm{ex}=-\\sum_{i&lt;j}J_{ij}\\mathbf S_i\\cdot \\mathbf S_j,\\quad M=M_s\\tanh\\left(\\frac{\\mu_0 \\mu (H+\\lambda  M)}{k_BT}\\right)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Parallel and antiparallel spin arrangements require different spatial wavefunctions, so their electrostatic expectation energies differ even though the force is not a classical magnetic torque. Averaging neighbor spins produces a self-consistent bias proportional to <i>M</i>. The pair energy must count each pair once; using the full effective field in every single-spin energy without a factor one-half double-counts interaction energy. The model predicts a Curie temperature and spontaneous solutions, but the exchange constants must come from a microscopic electronic calculation or experiment.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The molecular field is a compact way to encode collective feedback, not a hidden field that a compass could directly measure. Ferromagnetism can be itinerant as well as localized, so one cartoon does not fit every metal. The lecture's discussion of conduction-electron mediation anticipates indirect exchange, but modern band theory and many-body methods refine the picture.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Turning off exchange must return independent paramagnetism. Changing the sign of <i>J</i> reverses whether a parallel or antiparallel pair is favored. The interaction scale inferred from ordinary magnetic dipoles is far below typical Curie temperatures, confirming that magnetostatics is not enough.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The nearest-neighbor isotropic model omits band structure, orbital moments, spin-orbit coupling, anisotropy, long-range exchange, disorder, and quantum or thermal fluctuations. Mean field overestimates order and gives incorrect critical exponents near the transition.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Exchange is not caused by two bar-magnet dipoles pulling into alignment. It arises from quantum state symmetry and Coulomb energy; calling it an effective field is bookkeeping, not a classical mechanism.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Exchange sign and magnitude determine Curie temperatures, spin-wave stiffness, domain-wall scales, and whether a material becomes ferro-, antiferro-, ferri-, or noncollinearly magnetic.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-37T-05-15.webp\" alt=\"Exchange Alignment · exchange favors local order while domains and walls control macroscopic response\"></button><figcaption>Quantum exchange and mean-field feedback favor ordered alignment without a literal enormous dipole field.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "2",
  "title": "Thermodynamic properties",
  "page": 5,
  "groups": [
   {
    "body": "<p>How do spontaneous order and spin correlations reveal themselves through internal energy, heat capacity, angular momentum transfer, and critical behavior?</p>"
   },
   {
    "body": "<p>At zero applied field, a mean-field interaction energy density is proportional to <i>-M<sup>2</sup>/2</i>; the factor one-half prevents pair double counting. As temperature rises, spontaneous <i>M</i> falls and the magnetic contribution to internal energy changes. The temperature derivative contributes to heat capacity. Real materials show a broadened or singular anomaly shaped by fluctuations and short-range correlations that survive above the mean-field Curie point.</p><span class=\"fl-display\">u_\\mathrm{int}\\approx-\\frac12 \\mu_0  \\lambda  M^2,\\quad C_m\\approx\\frac{du_\\mathrm{int}}{dT}\\ \\text{at }H=0,\\quad M(T)\\propto(T_C-T)^\\beta</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Use the self-consistent <i>M(T)</i> in the interaction energy and differentiate. Elementary mean field predicts a sharp change at <i>T<sub>C</sub></i>, whereas correlated clusters above the transition retain exchange energy and smear or reshape the heat-capacity curve. Magnetization also carries electronic angular momentum. Reversing a suspended specimen transfers compensating mechanical angular momentum to the body, the Einstein-de Haas effect; the inverse Barnett effect magnetizes a rotating body. Spin and orbital contributions modify the gyromagnetic ratio.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A phase transition is visible without measuring a magnetic field: calorimetry, thermal expansion, and scattering all sense reorganized microscopic degrees of freedom. The heat-capacity anomaly is not simply heat required to weaken isolated moments; it records collective correlations. Conservation of angular momentum confirms that magnetization is tied to microscopic angular momentum while also exposing orbital corrections.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The interaction energy becomes more negative as order grows. Differentiating energy with respect to temperature gives heat capacity units. A full magnetization reversal changes angular momentum sign, so the lattice or environment must receive the difference.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Mean field is qualitative near <i>T<sub>C</sub></i>. Critical exponent <i>β=1/2</i> is not universal for real three-dimensional magnets. Demagnetizing fields, domains, sample stress, and nonmagnetic lattice heat capacity complicate experimental curves.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The heat capacity need not fall abruptly to a featureless background immediately above <i>T<sub>C</sub></i>; short-range spin correlations persist even when the average magnetization is zero.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Calorimetry locates phase transitions, gyromagnetic experiments separate spin and orbital contributions, and critical measurements test universality and many-body theory.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-37T-07-14.webp\" alt=\"Curie Thermodynamics · temperature and field control alignment, susceptibility, entropy, and hysteresis\"></button><figcaption>Spontaneous magnetization, interaction energy, heat-capacity anomaly, and fluctuations evolve through the transition.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "3",
  "title": "The hysteresis curve",
  "page": 7,
  "groups": [
   {
    "body": "<p>Why can a ferromagnet contain strong local spontaneous magnetization yet little net moment, and how do domains, anisotropy, walls, stress, and pinning generate hysteresis?</p>"
   },
   {
    "body": "<p>A uniformly magnetized specimen can carry costly external stray-field energy. Dividing into domains reduces that energy, but each domain wall costs exchange and anisotropy energy because magnetization must rotate across it. Closure domains reduce external flux further, while magnetostriction and elastic compatibility add mechanical energy. An applied field first favors growth of well-oriented domains through wall motion and then rotates magnetization away from crystalline easy axes toward the field.</p><span class=\"fl-display\">E_\\mathrm{total}=E_\\mathrm{exchange}+E_\\mathrm{anis}+E_\\mathrm{wall}+E_\\mathrm{stray}+E_\\mathrm{elastic}-\\mu_0 \\int\\mathbf H\\cdot \\mathbf M\\,dV</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>At zero field, domain geometry balances wall area against stray and elastic energies. A small field changes the energy density of oppositely oriented domains by an amount proportional to <i>-μ<sub>0</sub></i> <b><i>H</i></b> <i>·</i> <b><i>M</i></b>, driving walls so favorable domains grow. Defects, grain boundaries, inclusions, and stress pin walls. When the drive is reversed, barriers delay the return path, producing remanence, coercivity, minor loops, Barkhausen jumps, and energy loss. At larger field, wall motion is exhausted and coherent or nonuniform rotation toward the field dominates.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Hysteresis is metastable path dependence, not a violation of equilibrium laws. A macroscopic loop averages many irreversible microscopic events. The easy direction is determined by spin-orbit-coupled crystal anisotropy; in iron, domain-growth projections along crystallographic directions explain characteristic intercepts such as <i>1/√(2)</i> and <i>1/√(3)</i>.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>A defect-free reversible idealization would have far less coercivity. Loop area has energy-density units. Increasing pinning generally raises the field needed for wall motion, while annealing can reduce dislocations and narrow a soft material's loop.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Domain patterns are shape-, size-, stress-, temperature-, and rate-dependent. Nanoparticles can become single-domain or superparamagnetic. A scalar loop cannot represent anisotropic vector reversal or dynamic eddy-current effects.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>An unmagnetized iron bar is not necessarily microscopically disordered below <i>T<sub>C</sub></i>; it can be a carefully cancelling collection of ordered domains.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Domain and hysteresis physics governs transformers, permanent magnets, magnetic recording, sensors, motors, nondestructive testing, and noise from Barkhausen jumps.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-37T-09-12.webp\" alt=\"Hysteresis Loop · temperature and field control alignment, susceptibility, entropy, and hysteresis\"></button><figcaption>Domain-wall motion, rotation, pinning, remanence, and coercivity build a history-dependent loop.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-37T-09-13.webp\" alt=\"Domains Wall Motion · exchange favors local order while domains and walls control macroscopic response\"></button><figcaption>Wall energy competes with stray-field and magnetoelastic energy as domains grow and close flux.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "4",
  "title": "Ferromagnetic materials",
  "page": 9,
  "groups": [
   {
    "body": "<p>How do composition, crystal orientation, grain structure, stress, heat treatment, and defects turn the same basic ferromagnetic order into soft transformer alloys or hard permanent magnets?</p>"
   },
   {
    "body": "<p>Soft magnets require easy reversible wall motion, low coercivity, high initial or differential permeability, small anisotropy, low magnetostriction, and low loss. Hard magnets require stable remanence and large coercivity, obtained through strong anisotropy, elongated or aligned grains, fine precipitates, and domain-wall or nucleation barriers. Crystal directions such as <i>[100]</i>, <i>[110]</i>, and <i>[111]</i> have different anisotropy energies and saturation paths.</p><span class=\"fl-display\">u_\\mathrm{anis}\\approx K_1(\\alpha _1^2\\alpha _2^2+\\alpha _2^2\\alpha _3^2+\\alpha _3^2\\alpha _1^2),\\quad W_h=V\\left|\\oint H\\,dB\\right|</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>In a single crystal, weak fields grow domains already pointing near an easy axis. Saturating along a hard direction then requires rotational work against anisotropy. In polycrystals, differently oriented grains and their boundaries impede walls. Mechanical working introduces dislocations and residual stress; annealing can restore mobility. Silicon steel reduces loss for transformers. Nickel-iron permalloys exploit compositions with small anisotropy and magnetostriction. Alnico and later hard-magnet families use microstructure and shape anisotropy to resist reversal.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Soft and hard describe reversal difficulty, not mechanical hardness. High remanence alone does not guarantee a good permanent magnet; resistance to demagnetizing fields matters. High permeability alone does not guarantee low high-frequency loss; conductivity, lamination, and dynamic behavior matter too.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>A narrow loop yields low hysteresis loss; a wide loop yields large coercivity. Stress can change permeability through magnetostriction. The best material depends on operating frequency, flux swing, bias, temperature, and geometry rather than one catalog number.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Historical alloy examples remain instructive but modern rare-earth magnets, amorphous alloys, nanocrystalline cores, ferrites, and computational materials design extend the landscape. Static loop data do not predict all dynamic losses.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A perfect crystal is not automatically a good permanent magnet: easy wall motion can make it magnetically soft. Conversely, adding controlled obstacles can harden magnetic reversal even though uncontrolled damage may worsen other properties.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Processing and alloy design tailor motors, generators, transformers, inductors, shielding, recording media, field sensors, and permanent-magnet energy products.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-37T-11-12.webp\" alt=\"Soft Hard Magnets · exchange favors local order while domains and walls control macroscopic response\"></button><figcaption>Soft and hard magnetic microstructures occupy different reversal and application design spaces.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "5",
  "title": "Extraordinary magnetic materials",
  "page": 11,
  "groups": [
   {
    "body": "<p>How can the same exchange physics produce antiferromagnets, ferrimagnets, garnets, helices, cones, and other orders with very different net moments?</p>"
   },
   {
    "body": "<p>Antiferromagnets have oppositely ordered sublattices whose moments cancel in the ideal collinear case. Ferrimagnets also have antiparallel sublattices, but unequal moments or populations leave a net magnetization. Competing exchange interactions can favor a nonzero turn angle between neighboring layers, producing helical or conical order. Neutron diffraction is especially powerful because the neutron magnetic moment couples to ordered moments and reveals magnetic periodicity.</p><span class=\"fl-display\">\\mathbf M_\\mathrm{net}=\\mathbf M_A+\\mathbf M_B,\\quad\\mathbf M_A\\approx-\\mathbf M_B,\\quad E(q)=-\\sum_nJ_n\\cos (nqa)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>With negative effective nearest-neighbor exchange under the chosen convention, alternating order lowers energy. Equal sublattices cancel; unequal ferrimagnetic sublattices do not. In spinel ferrites, ions occupy distinct tetrahedral and octahedral sites, and superexchange through oxygen couples sublattices. Competing <i>J<sub>n</sub></i> values can minimize energy at an intermediate wave vector <i>q</i>, creating a helix. A field may cant the spins or add a uniform component, producing a cone.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Zero net moment does not mean no magnetic order. Antiferromagnetic order can have a sharp transition, spin waves, anisotropy, and characteristic scattering. Ferrites combine net magnetization with high electrical resistivity, reducing eddy-current loss. Modern correction: in yttrium iron garnet, yttrium ions are essentially nonmagnetic; the net moment comes from unequal antiparallel iron sublattices, so older qualitative spin-orbit language should not be read literally.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Equal opposite sublattices give zero net <i>M</i>, while unequal ones give ferrimagnetism. Magnetic diffraction peaks can appear where the chemical unit cell alone predicts none. A helix becomes ferromagnetic only in the zero-turn-angle limit.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real orders may be noncollinear, frustrated, itinerant, multi-<i>q</i>, or strongly spin-orbit coupled. The lecture's terminology and microscopic descriptions reflect its era; modern crystallography, neutron methods, and electronic-structure calculations refine several examples.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Ferrimagnetism is not weak ferromagnetism and antiferromagnetism is not ordinary paramagnetism. Both involve long-range order; the distinction is whether antiparallel sublattices cancel.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Ferrites and garnets serve microwave devices and transformer cores, antiferromagnets support spintronic functions, and spiral magnets illuminate frustration, multiferroicity, and emergent magnetic textures.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-37T-13-20.webp\" alt=\"Exotic Magnetic Order · exchange favors local order while domains and walls control macroscopic response\"></button><figcaption>Antiferromagnetic, ferrimagnetic, helical, and conical orders differ through sublattice cancellation and turn angle.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 13,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Two equal classical spin vectors interact through <i>H=-J</i> <b><i>S</i></b><i><sub>1</sub>·</i> <b><i>S</i></b><i><sub>2</sub></i>. Compare parallel and antiparallel energies for <i>J&gt;0</i>.</p><p><b>Plan.</b> Evaluate the dot product for angles zero and pi.</p><p><b>Solution.</b> Parallel spins give <i>-JS<sup>2</sup></i>; antiparallel spins give <i>+JS<sup>2</sup></i>. Parallel alignment is lower by <i>2JS<sup>2</sup></i>.</p><p><b>Interpretation.</b> The sign convention must accompany every claim about positive exchange.</p><p><b>Verification.</b> Changing <i>J</i> to negative reverses the preferred order.</p><p><b>Extension.</b> A nonzero intermediate angle can be favored when several competing exchanges are present.</p>",
    "heading": "Worked Example 1 - Exchange pair sign",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A mean field assigns every spin an interaction with the average magnetization. Why is the total interaction energy multiplied by one-half?</p><p><b>Plan.</b> Count an interaction once from each endpoint.</p><p><b>Solution.</b> Summing the effective interaction over all sites counts pair <i>i,j</i> once from <i>i</i> and once from <i>j</i>; multiplying by one-half restores one count per physical pair.</p><p><b>Interpretation.</b> The factor is required even though the self-consistency equation uses the full local bias.</p><p><b>Verification.</b> For two spins the uncorrected sum would be twice the known pair energy.</p><p><b>Extension.</b> External-field energy is not halved because the external source is not another counted site.</p>",
    "heading": "Worked Example 2 - Pair-counting correction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At zero field a normalized magnet obeys <i>m=tanh(am)</i>. Determine the threshold for nonzero solutions.</p><p><b>Plan.</b> Compare slopes at the origin.</p><p><b>Solution.</b> The right side has slope <i>a</i>; symmetry-related nonzero solutions appear for <i>a&gt;1</i>.</p><p><b>Interpretation.</b> Cooling raises the feedback parameter through unity.</p><p><b>Verification.</b> For <i>a&lt;1</i>, only <i>m=0</i> is stable.</p><p><b>Extension.</b> A small applied field selects one sign.</p>",
    "heading": "Worked Example 3 - Mean-field onset",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Suppose <i>u<sub>m</sub>=-AM<sup>2</sup>/2</i> and <i>M=M<sub>0</sub>(1-T/T<sub>C</sub>)<sup>1/2</sup></i> below <i>T<sub>C</sub></i>. Find <i>du<sub>m</sub>/dT</i>.</p><p><b>Plan.</b> Square the order parameter before differentiating.</p><p><b>Solution.</b> <i>u<sub>m</sub>=-AM<sub>0</sub><sup>2</sup>(1-T/T<sub>C</sub>)/2</i>, so <i>du<sub>m</sub>/dT=AM<sub>0</sub><sup>2</sup>/(2T<sub>C</sub>)</i> in this elementary model.</p><p><b>Interpretation.</b> Mean field predicts a finite magnetic heat-capacity contribution below the transition.</p><p><b>Verification.</b> The derivative is positive because the energy becomes less negative on heating.</p><p><b>Extension.</b> Critical fluctuations change the shape near <i>T<sub>C</sub></i>.</p>",
    "heading": "Worked Example 4 - Interaction heat capacity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A suspended specimen's magnetic moment reverses from <i>+μ<sub>tot</sub></i> to <i>-μ<sub>tot</sub></i> with gyromagnetic ratio <i>γ</i>. Find the electronic angular-momentum change.</p><p><b>Plan.</b> Use <i>μ=γ J</i> with signed quantities.</p><p><b>Solution.</b> <i>Δ J=(-μ<sub>tot</sub>-μ<sub>tot</sub>)/γ=-2μ<sub>tot</sub>/γ</i>. The body receives the opposite change.</p><p><b>Interpretation.</b> Magnetization reversal must conserve total angular momentum.</p><p><b>Verification.</b> The answer reverses sign if the reversal direction is reversed.</p><p><b>Extension.</b> Orbital contributions change the measured effective gyromagnetic ratio.</p>",
    "heading": "Worked Example 5 - Angular momentum transfer",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Why does splitting a uniformly magnetized block into two domains not continue without limit?</p><p><b>Plan.</b> Compare stray-field reduction with growing wall area and wall energy.</p><p><b>Solution.</b> Smaller domains can reduce magnetostatic energy, but each additional wall costs exchange and anisotropy energy. A finite optimum follows from their competition plus elastic and geometric terms.</p><p><b>Interpretation.</b> Domain scale is an energy compromise.</p><p><b>Verification.</b> If wall energy were zero, the continuum model would favor unrealistically fine domains.</p><p><b>Extension.</b> At nanometer dimensions a particle may become single-domain.</p>",
    "heading": "Worked Example 6 - Domain energy competition",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Domains initially lie along cubic <i>[100]</i>-type easy axes. What fraction of <i>M<sub>s</sub></i> projects on a <i>[110]</i> field before rotation?</p><p><b>Plan.</b> Take the cosine of the 45-degree angle.</p><p><b>Solution.</b> The projection is <i>M<sub>s</sub>cos45<sup>°</sup>=M<sub>s</sub>/√(2)</i>.</p><p><b>Interpretation.</b> The extrapolated intercept distinguishes domain growth from later rotation.</p><p><b>Verification.</b> For a <i>[111]</i> field the comparable easy-axis projection is <i>M<sub>s</sub>/√(3)</i>.</p><p><b>Extension.</b> Anisotropy constants determine the field needed for rotation.</p>",
    "heading": "Worked Example 7 - Projection along a hard direction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A core encloses <i>120 J/m<sup>3</sup></i> per cycle, has volume <i>5.0×10<sup>−5</sup> m<sup>3</sup></i>, and runs at <i>400 Hz</i>. Find hysteresis power.</p><p><b>Plan.</b> Multiply loop energy density by volume and frequency.</p><p><b>Solution.</b> <i>P=(120)(5.0×10<sup>−5</sup>)(400)=2.4 W</i>.</p><p><b>Interpretation.</b> Domain irreversibility becomes heat.</p><p><b>Verification.</b> Joules per cycle times cycles per second gives watts.</p><p><b>Extension.</b> Eddy-current and dynamic excess loss must be added.</p>",
    "heading": "Worked Example 8 - Hysteresis heating",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Material A has a loop ten times wider in <i>H</i> than material B with similar remanence. Which is better for a permanent magnet?</p><p><b>Plan.</b> Relate loop width to resistance against reversal.</p><p><b>Solution.</b> Material A generally resists demagnetizing fields more strongly and is the better hard-magnet candidate, subject to its full second-quadrant curve and energy product.</p><p><b>Interpretation.</b> Remanence alone is insufficient.</p><p><b>Verification.</b> A transformer would usually prefer the narrower loop.</p><p><b>Extension.</b> Geometry shifts the operating point through the demagnetizing field.</p>",
    "heading": "Worked Example 9 - Coercivity comparison",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Sublattice moments are <i>M<sub>A</sub>=5.0×10<sup>5</sup> A/m</i> and <i>M<sub>B</sub>=3.2×10<sup>5</sup> A/m</i> antiparallel. Find net <i>M</i>.</p><p><b>Plan.</b> Add the signed sublattice vectors.</p><p><b>Solution.</b> The net magnitude is <i>1.8×10<sup>5</sup> A/m</i>, directed with sublattice A.</p><p><b>Interpretation.</b> Antiparallel order need not cancel.</p><p><b>Verification.</b> Equal magnitudes would give ideal antiferromagnetic cancellation.</p><p><b>Extension.</b> Different temperature dependences can produce a compensation point.</p>",
    "heading": "Worked Example 10 - Two-sublattice ferrimagnet",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Successive magnetic layers rotate by <i>30<sup>°</sup></i>. How many layers complete one turn?</p><p><b>Plan.</b> Divide 360 degrees by the turn angle.</p><p><b>Solution.</b> Twelve layer spacings complete the magnetic period.</p><p><b>Interpretation.</b> Magnetic periodicity can exceed the chemical lattice period.</p><p><b>Verification.</b> A zero turn angle would have infinite pitch and ferromagnetic alignment.</p><p><b>Extension.</b> A field can add a uniform component and make the structure conical.</p>",
    "heading": "Worked Example 11 - Helical turn angle",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An alternating spin order doubles the real-space magnetic period. What happens to reciprocal-space magnetic peaks?</p><p><b>Plan.</b> Use reciprocal period and interference.</p><p><b>Solution.</b> Magnetic scattering gains peaks at wave vectors corresponding to the doubled period, including positions absent from the chemical structure alone.</p><p><b>Interpretation.</b> Neutrons reveal order even when net moment is zero.</p><p><b>Verification.</b> Above the ordering temperature long-range magnetic peaks disappear or broaden.</p><p><b>Extension.</b> Polarized neutrons separate nuclear and magnetic contributions.</p>",
    "heading": "Worked Example 12 - Neutron magnetic peak",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is the Weiss field not a literal classical magnetic field?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Its required scale is far too large for dipole magnetostatics; it is an effective representation of quantum exchange feedback.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is there a factor one-half in interaction energy but not in the self-consistent bias?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Total energy counts each pair once, whereas the local equation uses the full influence of all neighbors on one chosen spin.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can specific heat detect a magnetic transition?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Exchange energy and correlations change with temperature, producing an anomaly near the ordering temperature.</p>"
   },
   {
    "body": "<p><b>Question.</b> How can an unmagnetized sample contain spontaneous magnetization?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It can contain domains with strong local order whose vector moments cancel over the specimen.</p>"
   },
   {
    "body": "<p><b>Question.</b> What are the two broad stages of magnetizing a multidomain crystal?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Favorable domains first grow by wall motion; at higher fields magnetization rotates toward the applied direction.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does annealing often improve a soft magnet?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It reduces dislocations and residual stress that pin domain walls, restoring high mobility and permeability.</p>"
   },
   {
    "body": "<p><b>Question.</b> How does ferrimagnetism differ from antiferromagnetism?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Both have antiparallel sublattices, but ferrimagnetic sublattice moments do not cancel.</p>"
   },
   {
    "body": "<p><b>Question.</b> What historical correction matters for yttrium iron garnet?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yttrium is essentially nonmagnetic; the net moment comes from unequal antiparallel iron sublattices.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 23,
  "groups": [
   {
    "body": "<p>Exchange is quantum-mechanical and must not be reified as an ordinary giant magnetic field. The effective single-spin bias and the total pair energy use different counting, so the latter needs a factor one-half. Mean-field heat-capacity and critical curves are qualitative near the transition because correlated regions persist above <i>T<sub>C</sub></i>. Zero specimen magnetization does not imply zero local order: domains or antiferromagnetic sublattices can cancel. Wall motion and magnetization rotation are distinct stages. Soft and hard refer to ease of magnetic reversal, not mechanical hardness. Ferrimagnetic sublattices are antiparallel but unequal. Historical descriptions of garnets need modern correction; in YIG, yttrium is essentially nonmagnetic and unequal iron sublattices provide the net moment.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Quantum exchange, rooted in wavefunction symmetry and Coulomb energy, supplies the strong interaction missing from classical dipole models. Mean field turns exchange into a self-consistent bias and predicts spontaneous order, but pair energy must not be double-counted and critical fluctuations limit the approximation. Magnetic energy changes create calorimetric anomalies, while gyromagnetic effects transfer angular momentum between electrons and a body. Macroscopic specimens divide into domains to trade stray-field energy against wall, anisotropy, and elastic costs. Wall motion, pinning, rotation, and stress generate hysteresis. Composition and processing exploit these mechanisms to make soft transformer alloys or hard permanent magnets. Opposite sublattices can cancel in antiferromagnets or leave a net ferrimagnetic moment; competing interactions can create helices and cones. Neutron scattering and modern crystallography reveal the order and correct simplified historical pictures.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathcal H_\\mathrm{ex}=-\\sum_{i&lt;j}J_{ij}\\mathbf S_i\\cdot \\mathbf S_j,\\quad M=M_s\\tanh\\left(\\frac{\\mu_0 \\mu (H+\\lambda  M)}{k_BT}\\right)</span>",
    "heading": "37-1 Understanding ferromagnetism"
   },
   {
    "body": "<span class=\"fl-display\">u_\\mathrm{int}\\approx-\\frac12 \\mu_0  \\lambda  M^2,\\quad C_m\\approx\\frac{du_\\mathrm{int}}{dT}\\ \\text{at }H=0,\\quad M(T)\\propto(T_C-T)^\\beta</span>",
    "heading": "37-2 Thermodynamic properties"
   },
   {
    "body": "<span class=\"fl-display\">E_\\mathrm{total}=E_\\mathrm{exchange}+E_\\mathrm{anis}+E_\\mathrm{wall}+E_\\mathrm{stray}+E_\\mathrm{elastic}-\\mu_0 \\int\\mathbf H\\cdot \\mathbf M\\,dV</span>",
    "heading": "37-3 The hysteresis curve"
   },
   {
    "body": "<span class=\"fl-display\">u_\\mathrm{anis}\\approx K_1(\\alpha _1^2\\alpha _2^2+\\alpha _2^2\\alpha _3^2+\\alpha _3^2\\alpha _1^2),\\quad W_h=V\\left|\\oint H\\,dB\\right|</span>",
    "heading": "37-4 Ferromagnetic materials"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf M_\\mathrm{net}=\\mathbf M_A+\\mathbf M_B,\\quad\\mathbf M_A\\approx-\\mathbf M_B,\\quad E(q)=-\\sum_nJ_n\\cos (nqa)</span>",
    "heading": "37-5 Extraordinary magnetic materials"
   },
   {
    "body": "<ul><li><b>Exchange interaction.</b> Quantum energy difference associated with spin-dependent many-electron states.</li><li><b>Mean field.</b> Average self-consistent interaction replacing detailed neighbors by an effective bias.</li><li><b>Curie temperature.</b> Temperature at which ferromagnetic long-range order disappears in zero field.</li><li><b>Critical fluctuation.</b> Large correlated order-parameter variation near a continuous transition.</li><li><b>Einstein-de Haas effect.</b> Mechanical rotation caused by changing magnetic angular momentum.</li><li><b>Barnett effect.</b> Magnetization induced by mechanical rotation.</li><li><b>Domain.</b> Region with approximately uniform spontaneous magnetization.</li><li><b>Domain wall.</b> Transition region between differently oriented domains.</li><li><b>Magnetostriction.</b> Strain coupled to magnetic order or magnetization direction.</li><li><b>Magnetic anisotropy.</b> Dependence of magnetic energy on crystallographic direction.</li><li><b>Easy axis.</b> Direction of relatively low anisotropy energy.</li><li><b>Barkhausen jump.</b> Abrupt flux change from a discrete reversal event.</li><li><b>Magnetically soft.</b> Easy to reverse, usually with low coercivity.</li><li><b>Magnetically hard.</b> Resistant to reversal, usually with high coercivity.</li><li><b>Antiferromagnet.</b> Ordered opposite sublattices with ideal net cancellation.</li><li><b>Ferrimagnet.</b> Ordered opposite unequal sublattices with nonzero net moment.</li><li><b>Compensation temperature.</b> Temperature where ferrimagnetic sublattice moments temporarily cancel.</li><li><b>Superexchange.</b> Exchange coupling mediated through a nonmagnetic ion such as oxygen.</li><li><b>Helimagnet.</b> Magnet whose preferred direction rotates periodically through space.</li><li><b>Magnetic neutron diffraction.</b> Scattering probe of ordered moment periodicity.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
