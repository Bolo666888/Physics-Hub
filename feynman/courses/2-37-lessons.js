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
    "body": "<p>For two identical electrons, the symmetry of the spin state fixes the exchange symmetry required of the spatial state. The corresponding electrostatic energies can differ. A spin Hamiltonian encodes that difference in <span class=\"fl-inline\">J_{ij}</span>. Its sign and magnitude require a microscopic calculation or measurement.</p><p>For symmetric pair couplings and zero self-coupling, summing over neighbors from each site counts both ends of every bond.</p><span class=\"fl-display\">-\\sum_{i&lt;j}J_{ij}\\mathbf S_i\\cdot\\mathbf S_j=-\\frac12\\sum_i\\mathbf S_i\\cdot\\sum_j J_{ij}\\mathbf S_j</span><p>In the two-state mean-field model the neighbors act like a field <span class=\"fl-inline\">\\lambda M</span>. A spin samples the full field <span class=\"fl-inline\">H+\\lambda M</span>, while the total interaction energy needs the factor of one half. For <span class=\"fl-inline\">H=0</span>, set <span class=\"fl-inline\">m=M/M_s</span> and define</p><span class=\"fl-display\">T_C=\\frac{\\mu_0\\mu\\lambda M_s}{k_B},\\qquad m=\\tanh\\!\\left(\\frac{T_C}{T}m\\right).</span><p>The slope of the right side at zero is <span class=\"fl-inline\">T_C/T</span>. Below <span class=\"fl-inline\">T_C</span> the slope exceeds one and the curve must bend over to stay between <span class=\"fl-inline\">-1</span> and <span class=\"fl-inline\">+1</span>. Two nonzero solutions appear, related by reversal of the magnetization.</p>",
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
   },
   {
    "body": "<p>Take a row of identical classical unit spins with nearest-neighbor energy <span class=\"fl-inline\">-J\\cos\\theta</span> per bond, where <span class=\"fl-inline\">J&gt;0</span>. The left end points up and the right end points down. Compare one abrupt reversal with a smooth half-turn spread over 20 bonds.</p><p>An aligned bond has energy <span class=\"fl-inline\">-J</span>. Reversing just one bond raises its energy to <span class=\"fl-inline\">+J</span> and costs <span class=\"fl-inline\">2J</span>. If every bond instead turns through <span class=\"fl-inline\">\\pi/20</span>, the total cost relative to a perfectly aligned row becomes</p><span class=\"fl-display\">\\Delta E=20J[1-\\cos(\\pi/20)]\\simeq0.246J.</span><p>Even though more spins have moved, each small misalignment costs only about <span class=\"fl-inline\">J\\theta^2/2</span>. Exchange thus favors a broad domain wall. In a crystal, intermediate directions may be costly because of anisotropy. That competing effect can select a finite width.</p>",
    "heading": "Worked example - The cost of twisting a row of spins",
    "kind": "example"
   },
   {
    "body": "<p>If the twist is distributed over 40 bonds, roughly how does the exchange cost change? Why would a calculation that counted only the number of affected bonds fail?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>For <span class=\"fl-inline\">N</span> equal turns the cost is approximately <span class=\"fl-inline\">NJ(\\pi/N)^2/2=J\\pi^2/(2N)</span>. Doubling the width roughly halves the cost to <span class=\"fl-inline\">0.123J</span>. Counting affected bonds alone misses the quadratic decrease of the penalty at each bond.</p>"
   },
   {
    "heading": "Self-check · Why did an iteration return zero below the transition?",
    "kind": "check",
    "body": "<p>A calculation starts at <span class=\"fl-inline\">m=0</span> and repeatedly substitutes into <span class=\"fl-inline\">m_{\\rm new}=\\tanh(1.25m)</span>. It always returns zero. Does this show that the material has no ordered solution? Predict the first step for <span class=\"fl-inline\">m=\\pm0.001</span>.</p>",
    "answer": "<p>Zero is an exact fixed point, so an exactly symmetric start stays there. For a small disturbance,</p><span class=\"fl-display\">m_{\\rm new}=1.25m+O(m^3)\\simeq\\pm0.00125.</span><p>Its magnitude grows. Nonzero seeds of opposite signs approach opposite ordered branches. Finding one root by iteration does not establish that it is stable.</p>"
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
    "body": "<p>At zero applied field use <span class=\"fl-inline\">m=M/M_s</span> with constant saturation scale <span class=\"fl-inline\">M_s</span> and put <span class=\"fl-inline\">t=T/T_C</span>. Inverting the nonzero mean-field branch <span class=\"fl-inline\">m=\\tanh(m/t)</span> gives a useful expansion near <span class=\"fl-inline\">t=1</span>.</p><span class=\"fl-display\">\\frac{m}{t}=\\operatorname{artanh}m=m+\\frac{m^3}{3}+O(m^5)</span><span class=\"fl-display\">m^2\\simeq3(1/t-1)\\simeq3(1-t)</span><p>Thus <span class=\"fl-inline\">M</span> vanishes as <span class=\"fl-inline\">(T_C-T)^{1/2}</span> in this model. The interaction energy per volume and its temperature derivative just below the transition obey</p><span class=\"fl-display\">u_{\\rm int}\\simeq-\\tfrac32\\mu_0\\lambda M_s^2(1-T/T_C)</span><span class=\"fl-display\">C_m\\simeq\\frac{3\\mu_0\\lambda M_s^2}{2T_C}.</span><p>Above <span class=\"fl-inline\">T_C</span> the uniform zero-field mean-field solution gives zero for this interaction contribution. Actual neighbor correlations can survive without a net moment and change the heat-capacity anomaly.</p><p>Magnetization also carries electronic angular momentum. Reversing a suspended sample can transfer angular momentum to its body in the Einstein–de Haas effect. Conversely, rotation can magnetize a sample in the Barnett effect. Orbital and spin contributions affect the measured ratio of moment to angular momentum.</p>",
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
   },
   {
    "body": "<p>After subtracting the lattice background from a heat-capacity measurement, a sample gives a nearly constant magnetic contribution <span class=\"fl-inline\">C_m=4.0\\,\\mathrm{J/(mol\\,K)}</span> between 100 K and 150 K. Estimate the heat and entropy gained per mole on slow warming through this range at zero field.</p><p>For a reversible step the heat is <span class=\"fl-inline\">C_m\\,dT</span>, and the entropy change is that heat divided by the temperature at which it is supplied. Integrate each separately.</p><span class=\"fl-display\">\\begin{aligned}Q_m&amp;=4.0(150-100)=200\\,\\mathrm{J/mol},\\\\ \\Delta S_m&amp;=4.0\\int_{100}^{150}\\frac{dT}{T}\\\\&amp;=4.0\\ln(1.5)\\simeq1.62\\,\\mathrm{J/(mol\\,K)}.\\end{aligned}</span><p>For one two-state moment per particle, full disorder relative to a single ordered state would yield <span class=\"fl-inline\">R\\ln2\\simeq5.76\\,\\mathrm{J/(mol\\,K)}</span>. The measured interval accounts for about 28 percent of that benchmark. Other temperatures may account for the rest.</p>",
    "heading": "Worked example - Measuring the entropy lost to magnetic order",
    "kind": "example"
   },
   {
    "body": "<p>Another interval from 200 K to 250 K has the same constant magnetic heat capacity. Will the same heat input give the same entropy increase?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The temperature interval is still <span class=\"fl-inline\">50\\,\\mathrm K</span>, giving the same <span class=\"fl-inline\">200\\,\\mathrm{J/mol}</span> of heat. Each joule now enters at a higher temperature and contributes less entropy. For the constant molar heat capacity,</p><span class=\"fl-display\">\\Delta S_m=\\int_{200}^{250}\\frac{C_m}T\\,dT=4.0\\ln(250/200)\\,\\frac{\\mathrm J}{\\mathrm{mol\\,K}}.</span><p>This is about <span class=\"fl-inline\">0.893\\,\\mathrm{J/(mol\\,K)}</span>. The entropy change measures the area under <span class=\"fl-inline\">C_m/T</span>, while heat measures the area under <span class=\"fl-inline\">C_m</span> for this path.</p>"
   },
   {
    "heading": "Worked Example · Read a transition temperature from two measurements",
    "kind": "example",
    "body": "<p>Just below a continuous transition, the spontaneous magnetization is <span class=\"fl-inline\">120\\,\\mathrm{kA/m}</span> at <span class=\"fl-inline\">496\\,\\mathrm K</span> and <span class=\"fl-inline\">60\\,\\mathrm{kA/m}</span> at <span class=\"fl-inline\">499\\,\\mathrm K</span>. Use the leading mean-field law to estimate <span class=\"fl-inline\">T_C</span>. If <span class=\"fl-inline\">\\mu_0\\lambda M_s^2/2=1.50\\,\\mathrm{MJ/m^3}</span>, estimate the magnetic energy absorbed per volume over this interval.</p><p><b>Solution.</b> In this approximation <span class=\"fl-inline\">M^2</span> is linear in <span class=\"fl-inline\">T_C-T</span>. Take a ratio to cancel the unknown scale.</p><span class=\"fl-display\">\\frac{120^2}{60^2}=4=\\frac{T_C-496\\,\\mathrm K}{T_C-499\\,\\mathrm K}</span><p>Thus <span class=\"fl-inline\">T_C=500\\,\\mathrm K</span>. The magnetic heat capacity per volume just below the transition is approximately constant.</p><span class=\"fl-display\">C_m\\simeq\\frac{3(1.50\\times10^6)}{500}=9000\\,\\mathrm{J/(m^3\\,K)}</span><p>Warming through three kelvin raises the magnetic energy by about <span class=\"fl-inline\">27\\,\\mathrm{kJ/m^3}</span>. A straight-line fit of <span class=\"fl-inline\">M</span> itself would extrapolate to <span class=\"fl-inline\">502\\,\\mathrm K</span> and miss the square-root dependence.</p>"
   },
   {
    "heading": "Self-check · Extrapolate the approximation",
    "kind": "check",
    "body": "<p>What value of <span class=\"fl-inline\">m</span> would the leading square-root expression predict at <span class=\"fl-inline\">T=T_C/2</span>? Identify the precise step that has failed.</p>",
    "answer": "<p>It predicts <span class=\"fl-inline\">m\\simeq\\sqrt{3/2}\\simeq1.22</span>, exceeding saturation. Dividing the series for <span class=\"fl-inline\">\\operatorname{artanh}m</span> by <span class=\"fl-inline\">m</span> and retaining only the first correction requires <span class=\"fl-inline\">m^2\\ll1</span>. Replacing <span class=\"fl-inline\">1/t-1</span> by <span class=\"fl-inline\">1-t</span> also assumes <span class=\"fl-inline\">t</span> near one. The original hyperbolic tangent remains bounded at all temperatures.</p>"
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
    "body": "<p>At zero field there is a tradeoff between stray-field energy, elastic energy and the cost of walls. In an energy budget, count the exchange and anisotropy excess inside a wall either in the spatial integrals or as a separate wall energy, just once. Take <span class=\"fl-inline\">\\mathbf H</span> in the applied-field term to be the external field.</p><p>For two domains with moments parallel and antiparallel to the applied field, the field-dependent energy densities are <span class=\"fl-inline\">u_+=-\\mu_0HM_s</span> and <span class=\"fl-inline\">u_-=\\mu_0HM_s</span>. Shift a flat wall of area <span class=\"fl-inline\">A</span> by <span class=\"fl-inline\">dx</span> to increase the parallel volume.</p><span class=\"fl-display\">dU=(u_+-u_-)A\\,dx=-2\\mu_0HM_s A\\,dx</span><span class=\"fl-display\">\\frac{F}{A}=-\\frac1A\\frac{dU}{dx}=2\\mu_0HM_s</span><p>This is the field contribution to the driving pressure. Defects, inclusions, grain boundaries and stress can pin the wall until this drive is sufficient. On reversal the wall can follow another sequence of jumps, giving remanence, coercivity, minor loops and energy loss. Once favorable domains occupy most of the sample, rotation of the magnetization becomes increasingly important.</p>",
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
   },
   {
    "body": "<p>Two oppositely directed domains fill a bar of uniform cross section. A wall perpendicular to the bar separates the fraction <span class=\"fl-inline\">f</span> magnetized along the field from the remaining fraction magnetized against it. Each domain has local magnitude <span class=\"fl-inline\">M_s</span>. A field sweep raises the average from <span class=\"fl-inline\">-0.40M_s</span> to <span class=\"fl-inline\">+0.50M_s</span>. How far has the wall traveled in a 2.0 mm bar?</p><p>Add the signed moments and divide by the total volume.</p><span class=\"fl-display\">\\frac{M}{M_s}=f-(1-f)=2f-1.</span><p>The positive domain initially occupies <span class=\"fl-inline\">(1-0.40)/2=0.30</span> of the bar. It ends at <span class=\"fl-inline\">(1+0.50)/2=0.75</span>. The wall has moved by <span class=\"fl-inline\">0.45(2.0)=0.90</span> mm. Large changes of bulk magnetization are possible while the spins deep inside each domain keep their original directions.</p>",
    "heading": "Worked example - Following a moving domain wall",
    "kind": "example"
   },
   {
    "body": "<p>On removing the field the wall sticks at <span class=\"fl-inline\">f=0.65</span>. What remanence would be measured? Does the wall have to return to its original position to give zero magnetization?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The remanent magnetization is <span class=\"fl-inline\">(2\\times0.65-1)M_s=0.30M_s</span>. Zero magnetization requires equal volumes at <span class=\"fl-inline\">f=0.50</span>. The starting position had <span class=\"fl-inline\">f=0.30</span> and would restore a negative magnetization.</p>"
   },
   {
    "heading": "Self-check · A wall that will not move",
    "kind": "check",
    "body": "<p>Ignore other forces and take <span class=\"fl-inline\">\\mu_0 M_s=1.6\\,\\mathrm T</span>. A defect can oppose wall motion with pressure up to <span class=\"fl-inline\">96\\,\\mathrm{Pa}</span>. What field just reaches that threshold? Does a larger wall need a larger field if the pinning pressure stays the same?</p>",
    "answer": "<p>Divide the threshold by twice <span class=\"fl-inline\">\\mu_0 M_s</span>.</p><span class=\"fl-display\">H_*=\\frac{96\\,\\mathrm{Pa}}{2(1.6\\,\\mathrm T)}=30\\,\\mathrm{A/m}</span><p>Both forces scale with area, so the field threshold is unchanged at fixed pinning pressure. The factor of two reflects replacing an opposing moment by an aligned one.</p>"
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
    "body": "<p>In a cubic crystal, set <span class=\"fl-inline\">x_i=\\alpha_i^2</span> so each <span class=\"fl-inline\">x_i</span> is nonnegative and <span class=\"fl-inline\">\\sum_i x_i=1</span>. Squaring that sum rewrites the first anisotropy term as</p><span class=\"fl-display\">u_{\\rm anis}=\\frac{K_1}{2}\\left(1-\\sum_i x_i^2\\right).</span><p>The sum of squares ranges from <span class=\"fl-inline\">1/3</span> for equal components to one for an edge direction. With <span class=\"fl-inline\">K_1&gt;0</span>, weak fields can grow domains oriented along a favorable cube edge. Saturating the crystal along a body diagonal then requires rotation against the anisotropy.</p><p>In polycrystals the differently oriented grains and their boundaries impede walls. Mechanical working creates dislocations and residual stress. Annealing can restore mobility. Transformer steels use silicon to reduce circulating-current losses. Nickel–iron permalloys exploit low anisotropy and magnetostriction. Hard magnets such as Alnico use microstructure and particle shape to resist reversal.</p>",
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
   },
   {
    "body": "<p>For a cubic crystal keep only the first anisotropy constant <span class=\"fl-inline\">K_1=+48\\,\\mathrm{kJ/m^3}</span>. Compare a cube edge, a face diagonal and a body diagonal using direction cosines relative to the three edges.</p><p>The edge has cosines <span class=\"fl-inline\">(1,0,0)</span>, so every pairwise product of squares is zero. A face diagonal has squared cosines <span class=\"fl-inline\">(1/2,1/2,0)</span> and leaves just one product of <span class=\"fl-inline\">1/4</span>. The body diagonal gives three products of <span class=\"fl-inline\">1/9</span>.</p><span class=\"fl-display\">\\begin{aligned}u_{100}&amp;=0,\\\\u_{110}&amp;=K_1/4=12\\,\\mathrm{kJ/m^3},\\\\u_{111}&amp;=K_1/3=16\\,\\mathrm{kJ/m^3}.\\end{aligned}</span><p>The edge is easiest in this model. A uniformly magnetized cubic millimeter rotated from the edge to the body diagonal would store an extra <span class=\"fl-inline\">1.6\\times10^{-5}</span> J of anisotropy energy, neglecting changes in the field outside it.</p>",
    "heading": "Worked example - Which way does a cubic crystal prefer to point?",
    "kind": "example"
   },
   {
    "body": "<p>Suppose <span class=\"fl-inline\">K_1</span> changes sign with temperature while higher terms remain negligible. Which direction becomes easiest? Does this alone predict the coercive field?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The body diagonal now minimizes the energy because the coefficient multiplying <span class=\"fl-inline\">K_1</span> is largest there. Coercivity also depends on how reversal starts, how walls move and which defects pin them. A comparison of uniform orientations cannot determine it alone.</p>"
   },
   {
    "heading": "Self-check · Rotate just within a face",
    "kind": "check",
    "body": "<p>With positive <span class=\"fl-inline\">K_1</span> and no higher anisotropy terms, take the magnetization direction to be <span class=\"fl-inline\">(\\cos\\phi,\\sin\\phi,0)</span>. Where between two neighboring cube edges is the rotation barrier highest? Find the barrier for <span class=\"fl-inline\">K_1=48\\,\\mathrm{kJ/m^3}</span>.</p>",
    "answer": "<p>Only the product of the first two squared components remains.</p><span class=\"fl-display\">u_{\\rm anis}=K_1\\cos^2\\phi\\sin^2\\phi=\\tfrac14K_1\\sin^2(2\\phi)</span><p>The maximum on the quarter turn occurs at <span class=\"fl-inline\">\\phi=45^\\circ</span>, along a face diagonal. The height is <span class=\"fl-inline\">12\\,\\mathrm{kJ/m^3}</span> relative to either edge. A real grain may avoid this uniform rotation path by nucleating another domain.</p>"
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
    "body": "<p>With pair energy <span class=\"fl-inline\">-J\\cos\\theta</span>, a negative nearest-neighbor <span class=\"fl-inline\">J</span> favors alternating order. Equal opposing sublattices then cancel. In a ferrimagnet their contributions differ. In spinel ferrites, oxygen-mediated superexchange couples ions on distinct tetrahedral and octahedral sites.</p><p>A chain with competing couplings can favor a turn angle between zero and <span class=\"fl-inline\">\\pi</span>. For unit spins making the same turn <span class=\"fl-inline\">\\theta=qa</span> at every step, nearest and next-nearest bonds give, per site,</p><span class=\"fl-display\">E=-J_1\\cos\\theta-J_2\\cos(2\\theta).</span><span class=\"fl-display\">\\frac{dE}{d\\theta}=\\sin\\theta\\,(J_1+4J_2\\cos\\theta)</span><p>The two collinear possibilities remain stationary. When <span class=\"fl-inline\">|J_1|&lt;4|J_2|</span> there is also an intermediate solution. Check its energy or curvature before calling it the equilibrium helix. A field may cant the moments or add a uniform component along the helix axis to form a cone.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A magnetometer adds all the moments in its sample. Magnetic diffraction can distinguish the directions and positions of the ordered moments, so a crystal can show clear magnetic order even with zero net moment. Antiferromagnets can have sharp transitions, spin waves and anisotropy. Many ferrites combine a net moment with high electrical resistivity, which helps suppress induced circulating currents.</p><p><b>A correction to the historical garnet example.</b> In yttrium iron garnet, <span class=\"fl-inline\">\\mathrm{Y_3Fe_5O_{12}}</span>, the <span class=\"fl-inline\">\\mathrm{Y^{3+}}</span> ions are essentially nonmagnetic. The ordered moments are carried mainly by <span class=\"fl-inline\">\\mathrm{Fe^{3+}}</span> ions on two types of sites. Moments on tetrahedral sites point opposite to those on octahedral sites. The unequal numbers of these sites leave a net moment. The lecture's attribution of a large orbital moment to yttrium does not account for this observation.</p><p>For measurements of site occupation and magnetic response, see <a href=\"https://doi.org/10.1103/PhysRevMaterials.5.094403\" target=\"_blank\" rel=\"noopener noreferrer\">Physical Review Materials 5, 094403 (2021)</a>.</p>",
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
    "body": "<p>A small measured moment alone cannot classify a material. In a compensated ferrimagnet the two inequivalent sublattices can happen to cancel at one temperature even though they stay ordered. In a collinear antiferromagnet symmetry can force equal and opposite moments over a whole temperature range. A paramagnet lacks that static long-range order.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Ferrites and garnets serve microwave devices and transformer cores, antiferromagnets support spintronic functions, and spiral magnets illuminate frustration, multiferroicity, and emergent magnetic textures.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-37T-13-20.webp\" alt=\"Exotic Magnetic Order · exchange favors local order while domains and walls control macroscopic response\"></button><figcaption>Antiferromagnetic, ferrimagnetic, helical, and conical orders differ through sublattice cancellation and turn angle.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "heading": "Worked example - Counting moments in an iron garnet",
    "kind": "example",
    "body": "<p>In an ideal low-temperature model of yttrium iron garnet, each formula unit contains three tetrahedral and two octahedral iron ions. Give each iron ion a saturated spin moment of <span class=\"fl-inline\">5\\mu_B</span>, with the two sets antiparallel. Choose the tetrahedral direction as positive. What moment survives per formula unit?</p><p>Keep signs when summing the two groups. The three tetrahedral sites contribute <span class=\"fl-inline\">+15\\mu_B</span> and the two octahedral sites contribute <span class=\"fl-inline\">-10\\mu_B</span>.</p><span class=\"fl-display\">\\mu_{\\rm net}=(3-2)\\,5\\mu_B=5\\mu_B</span><p>The result is one fifth of the sum of the five moment magnitudes. A net moment does not require parallel alignment of every ion. Thermal fluctuations, site disorder and changes in the local moment can modify the measured value.</p>"
   },
   {
    "heading": "Self-check",
    "kind": "check",
    "body": "<p>In the same counting model, consider ten formula units. Replace one octahedral iron ion by a nonmagnetic ion, keeping the other moments fixed. Would the total moment rise or fall? What changes if the replacement is on a tetrahedral site instead?</p>",
    "answer": "<p>The initial net moment is <span class=\"fl-inline\">50\\mu_B</span>. Removing one negative contribution increases the net to <span class=\"fl-inline\">55\\mu_B</span>. Removing one positive contribution instead lowers it to <span class=\"fl-inline\">45\\mu_B</span>. Both replacements reduce the number of magnetic ions, yet their effects on the net moment have opposite signs. This test assumes the remaining moments retain their alignment.</p>"
   },
   {
    "body": "<p>Two antiparallel sublattices contribute 500 and 450 kA/m along opposite directions at 100 K. Over the next 100 K the first magnitude falls by 2.0 kA/m per kelvin and the second by 1.0 kA/m per kelvin. Locate the compensation temperature, taking the first sublattice as positive.</p><p>Write <span class=\"fl-inline\">t</span> for the number of kelvins above 100 K. Subtract the two positive magnitudes to get the signed total in kA/m.</p><span class=\"fl-display\">M_{\\rm net}=(500-2t)-(450-t)=50-t.</span><p>At <span class=\"fl-inline\">t=50</span> the two contributions are each 400 kA/m, so the net moment vanishes at 150 K. At 180 K it is <span class=\"fl-inline\">-30</span> kA/m. Magnetic order persists throughout this example, including the point where a bulk measurement reads zero.</p>",
    "heading": "Worked example - A magnet whose net moment reverses on warming",
    "kind": "example"
   },
   {
    "body": "<p>Could a single measurement of zero net moment at 150 K tell you whether the material had passed through its ordering temperature? What extra observation could distinguish the cases?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. Cancellation and loss of order both permit zero net moment. Magnetic diffraction can detect a periodic pattern of oppositely oriented moments. Persistence of peaks specific to long-range magnetic order at 150 K would support compensation between ordered sublattices.</p>"
   },
   {
    "heading": "Worked Example · Choose a six-site magnetic period",
    "kind": "example",
    "body": "<p>Let <span class=\"fl-inline\">J_1=2J</span> and <span class=\"fl-inline\">J_2=-J</span> with <span class=\"fl-inline\">J&gt;0</span>. Find the minimum-energy uniform turn and compare it with the parallel and alternating cases.</p><p><b>Solution.</b> Put <span class=\"fl-inline\">u=\\cos\\theta</span> and complete the square.</p><span class=\"fl-display\">\\frac{E}{J}=-2u+2u^2-1=2(u-\\tfrac12)^2-\\tfrac32</span><p>The vertex lies in <span class=\"fl-inline\">[-1,1]</span>, so the minimum occurs at <span class=\"fl-inline\">\\cos\\theta=1/2</span>. Either sign of <span class=\"fl-inline\">\\theta=\\pm\\pi/3</span> gives the same energy. Six lattice spacings complete one rotation. The energies per site are <span class=\"fl-inline\">-1.5J</span> for the helix, <span class=\"fl-inline\">-J</span> for parallel order and <span class=\"fl-inline\">3J</span> for alternating order.</p>"
   },
   {
    "heading": "Self-check · A stationary helix with the wrong curvature",
    "kind": "check",
    "body": "<p>Reverse both couplings in that example. Does the same six-site helix still minimize the energy? What order is now preferred?</p>",
    "answer": "<p>Reversing both couplings reverses every energy. With <span class=\"fl-inline\">u=\\cos\\theta</span> and the same positive energy scale <span class=\"fl-inline\">J</span>, the new energy per site is</p><span class=\"fl-display\">\\frac EJ=\\frac32-2\\left(u-\\tfrac12\\right)^2,\\qquad -1\\le u\\le1.</span><p>The six-site helix at <span class=\"fl-inline\">u=1/2</span> is still stationary but is now a maximum. The lowest energy occurs at the permitted endpoint farthest from <span class=\"fl-inline\">1/2</span>. This is <span class=\"fl-inline\">u=-1</span>, or alternating order, with energy <span class=\"fl-inline\">-3J</span> per site.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 13,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Two classical spin vectors of length <span class=\"fl-inline\">S</span> interact through <span class=\"fl-inline\">\\mathcal H=-J\\mathbf S_1\\cdot\\mathbf S_2</span>. Which alignment is favored for <span class=\"fl-inline\">J&gt;0</span>?</p><p><b>Solution.</b> If <span class=\"fl-inline\">\\theta</span> is the angle between the spins, the energy is <span class=\"fl-inline\">-JS^2\\cos\\theta</span>. Therefore</p><span class=\"fl-display\">E(0)=-JS^2,\\qquad E(\\pi)=JS^2,\\qquad E(\\pi)-E(0)=2JS^2.</span><p>Positive <span class=\"fl-inline\">J</span> in this convention favors parallel alignment. Negative <span class=\"fl-inline\">J</span> reverses the order.</p><p><b>Extension.</b> Competing couplings can favor an intermediate angle. Three equal spins with equal antiferromagnetic bonds minimize the sum of the three dot products when <span class=\"fl-inline\">|\\mathbf S_1+\\mathbf S_2+\\mathbf S_3|^2=0</span>. They can achieve this at mutual angles of <span class=\"fl-inline\">120^\\circ</span>.</p>",
    "heading": "Worked Example 1 - Exchange pair sign",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Why does the mean-field interaction energy contain a factor of one half while the local aligning field does not?</p><p><b>Solution.</b> A sum over all neighbors of all sites includes the same pair as <span class=\"fl-inline\">(i,j)</span> and <span class=\"fl-inline\">(j,i)</span>. For symmetric couplings,</p><span class=\"fl-display\">-\\frac12\\sum_i\\sum_{j\\ne i}J_{ij}\\mathbf S_i\\cdot\\mathbf S_j=-\\sum_{i&lt;j}J_{ij}\\mathbf S_i\\cdot\\mathbf S_j.</span><p>For two spins this gives exactly one pair energy. Varying one spin differentiates two equal terms in the double sum, canceling the half.</p><p><b>Check.</b> The external interaction <span class=\"fl-inline\">-\\sum_i\\boldsymbol\\mu_i\\cdot\\mathbf B_{\\rm ext}</span> has one term per moment. The external source is outside the site sum, so no pair correction is needed.</p>",
    "heading": "Worked Example 2 - Pair-counting correction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the ordering threshold in <span class=\"fl-inline\">m=\\tanh(am)</span> for zero applied field and positive <span class=\"fl-inline\">a</span>. Check one temperature on each side.</p><p><b>Solution.</b> Near <span class=\"fl-inline\">m=0</span> the feedback slope is <span class=\"fl-inline\">a=T_C/T</span>. For <span class=\"fl-inline\">a&lt;1</span> a small trial moment shrinks with each iteration. For <span class=\"fl-inline\">a&gt;1</span> it grows, while the hyperbolic tangent limits the magnitude to less than one.</p><span class=\"fl-display\">\\begin{aligned}T=2T_C &amp;: \\quad m=\\tanh(m/2),\\\\T=T_C/2 &amp;: \\quad m=\\tanh(2m).\\end{aligned}</span><p>The first equation has only <span class=\"fl-inline\">m=0</span>. In the second, iteration from a positive seed gives <span class=\"fl-inline\">m\\simeq0.958</span>, and a negative seed gives the opposite value.</p><p><b>Check.</b> Substitution gives <span class=\"fl-inline\">\\tanh(1.916)\\simeq0.958</span>. A small applied field breaks the symmetry and favors the branch aligned with it.</p>",
    "heading": "Worked Example 3 - Mean-field onset",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Below <span class=\"fl-inline\">T_C</span> take <span class=\"fl-inline\">u_m=-AM^2/2</span> and <span class=\"fl-inline\">M=M_0\\sqrt{1-T/T_C}</span> with <span class=\"fl-inline\">A&gt;0</span>. Find the interaction contribution to the heat capacity per volume.</p><p><b>Solution.</b> Square the order parameter first. The square root cancels and leaves an energy linear in <span class=\"fl-inline\">T</span>.</p><span class=\"fl-display\">u_m=-\\frac{AM_0^2}{2}\\left(1-\\frac{T}{T_C}\\right),\\qquad \\frac{du_m}{dT}=\\frac{AM_0^2}{2T_C}.</span><p>The derivative is positive because the interaction energy becomes less negative on warming.</p><p><b>Check.</b> Setting <span class=\"fl-inline\">M=0</span> above <span class=\"fl-inline\">T_C</span> would give zero for this term there. The simple model predicts a finite step. Fluctuations and other energy contributions change the observed shape near the transition.</p>",
    "heading": "Worked Example 4 - Interaction heat capacity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A suspended specimen’s magnetic moment reverses from <span class=\"fl-inline\">+\\mu_{\\rm tot}</span> to <span class=\"fl-inline\">-\\mu_{\\rm tot}</span>. With signed gyromagnetic ratio <span class=\"fl-inline\">\\gamma</span>, find the electronic and mechanical angular-momentum changes.</p><p><b>Solution.</b> Keep a fixed positive axis. Since <span class=\"fl-inline\">\\mu=\\gamma J</span>, the electronic change is</p><span class=\"fl-display\">\\Delta J_{\\rm el}=\\frac{-\\mu_{\\rm tot}-\\mu_{\\rm tot}}{\\gamma}=-\\frac{2\\mu_{\\rm tot}}{\\gamma}.</span><p>With negligible external angular impulse, the body gains <span class=\"fl-inline\">\\Delta J_{\\rm body}=2\\mu_{\\rm tot}/\\gamma</span>. For negative <span class=\"fl-inline\">\\gamma</span> the electronic change is positive and the body’s change is negative.</p><p><b>Check.</b> Reversing the process reverses both signs. If orbital and spin moments both contribute, the measured ratio depends on how much angular momentum each exchanges.</p>",
    "heading": "Worked Example 5 - Angular momentum transfer",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Why does subdividing a magnet into domains stop at a finite size? Estimate the preferred width in a simple stripe model.</p><p><b>Solution.</b> Smaller domains can reduce stray-field energy, while additional walls cost exchange and anisotropy energy. Illustrate the competition by an energy per exposed area <span class=\"fl-inline\">u(w)=Aw+C/w</span>, with <span class=\"fl-inline\">A,C&gt;0</span> and stripe width <span class=\"fl-inline\">w</span>.</p><span class=\"fl-display\">\\frac{du}{dw}=A-\\frac{C}{w^2}=0,\\qquad w_*=\\sqrt{C/A}.</span><p>Positive curvature <span class=\"fl-inline\">2C/w_*^3</span> confirms a minimum. Reducing wall cost <span class=\"fl-inline\">C</span> decreases the preferred width.</p><p><b>Check.</b> The model favors arbitrarily fine subdivision if walls cost nothing. In a small particle the cost of even one wall can exceed the stray-field saving, favoring a single domain. The actual geometry sets the relevant energy terms.</p>",
    "heading": "Worked Example 6 - Domain energy competition",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A cubic magnet has easy axes of type <span class=\"fl-inline\">[100]</span>. After favorable domains have grown, but before their moments rotate, what fraction of <span class=\"fl-inline\">M_s</span> projects onto a field along <span class=\"fl-inline\">[110]</span>?</p><p><b>Solution.</b> Normalize <span class=\"fl-inline\">[110]</span> to <span class=\"fl-inline\">\\hat{\\mathbf h}=(1,1,0)/\\sqrt2</span>. The two most favorable easy directions are <span class=\"fl-inline\">+x</span> and <span class=\"fl-inline\">+y</span>. If their fractions are <span class=\"fl-inline\">f</span> and <span class=\"fl-inline\">1-f</span>,</p><span class=\"fl-display\">\\frac{M_\\parallel}{M_s}=[f\\hat{\\mathbf x}+(1-f)\\hat{\\mathbf y}]\\cdot\\hat{\\mathbf h}=\\frac1{\\sqrt2}.</span><p>This value assumes that only these favored domains remain. Initially equal populations of all six signed axes would project to zero.</p><p><b>Check.</b> For a <span class=\"fl-inline\">[111]</span> field all three favorable axes project by <span class=\"fl-inline\">1/\\sqrt3</span>. Further increase toward saturation requires rotation away from the easy axes against the anisotropy energy.</p>",
    "heading": "Worked Example 7 - Projection along a hard direction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A core dissipates <span class=\"fl-inline\">120\\,\\mathrm{J/m^3}</span> per quasistatic cycle, has volume <span class=\"fl-inline\">5.0\\times10^{-5}\\,\\mathrm{m^3}</span> and runs at <span class=\"fl-inline\">400\\,\\mathrm{Hz}</span>. Estimate hysteresis power.</p><p><b>Solution.</b> Multiply the measured loop area by the volume to obtain the irreversible energy per traversal. Then multiply by the number of traversals per second.</p><span class=\"fl-display\">W_h=120(5.0\\times10^{-5})\\,\\mathrm J=6.0\\,\\mathrm{mJ},\\qquad P_h=fW_h=2.4\\,\\mathrm W.</span><p><b>Check.</b> One second contains 400 cycles and releases <span class=\"fl-inline\">2.4\\,\\mathrm J</span> from this contribution. Eddy-current and other rate-dependent losses may add to the estimate based on the quasistatic loop.</p>",
    "heading": "Worked Example 8 - Hysteresis heating",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two materials have similar remanence, but material A has a hysteresis loop ten times wider in <span class=\"fl-inline\">H</span> than B. Which is the stronger permanent-magnet candidate?</p><p><b>Solution.</b> Compare horizontal widths at <span class=\"fl-inline\">B=0</span> for centered loops measured under the same conditions. The width is <span class=\"fl-inline\">2H_c</span>, so</p><span class=\"fl-display\">\\frac{H_{c,A}}{H_{c,B}}=\\frac{2H_{c,A}}{2H_{c,B}}=10.</span><p>A resists a larger reverse field before its flux density goes through zero. Its full second-quadrant curve, including the usable energy product <span class=\"fl-inline\">|BH|</span>, determines performance at a particular working point.</p><p><b>Check.</b> Shape changes the internal demagnetizing field and hence the operating point. A transformer core usually benefits from an easily reversible, low-area loop such as B’s if the loops have otherwise similar shapes.</p>",
    "heading": "Worked Example 9 - Coercivity comparison",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two antiparallel sublattices have magnetization magnitudes <span class=\"fl-inline\">5.0\\times10^5</span> and <span class=\"fl-inline\">3.2\\times10^5\\,\\mathrm{A/m}</span>. Determine the net magnetization and the condition for compensation.</p><p><b>Solution.</b> Choose positive direction along A. The B contribution then enters with a minus sign.</p><span class=\"fl-display\">M_{\\rm net}=M_A-M_B=(5.0-3.2)\\times10^5\\,\\mathrm{A/m}=1.8\\times10^5\\,\\mathrm{A/m}.</span><p>The resultant points along A. Equal magnitudes would cancel even if both sublattices remained strongly ordered.</p><p><b>Extension.</b> If the magnitudes vary differently with temperature, a crossing <span class=\"fl-inline\">M_A(T_*)=M_B(T_*)\\ne0</span> gives a compensation point. The net direction reverses if B becomes the larger contribution.</p>",
    "heading": "Worked Example 10 - Two-sublattice ferrimagnet",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Successive magnetic layers a distance <span class=\"fl-inline\">a</span> apart turn by <span class=\"fl-inline\">30^\\circ</span>. Find the pitch and the wave number of the helix.</p><p><b>Solution.</b> The angle advance per layer is <span class=\"fl-inline\">qa=\\pi/6</span>. A full turn needs <span class=\"fl-inline\">2\\pi</span>.</p><span class=\"fl-display\">q=\\frac{\\pi}{6a},\\qquad \\Lambda=\\frac{2\\pi}{q}=12a.</span><p>The orientation at layer zero returns at layer twelve. The period spans twelve spacings and can exceed the chemical repeat.</p><p><b>Extension.</b> As the angle tends to zero the pitch diverges, leaving aligned layers. Adding a uniform axial component to the rotating transverse one puts the moment tips on a cone while retaining the same pitch if <span class=\"fl-inline\">q</span> stays fixed.</p>",
    "heading": "Worked Example 11 - Helical turn angle",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Equivalent sites a distance <span class=\"fl-inline\">a</span> apart have alternating moments. Where can magnetic diffraction peaks occur when the magnetic period is twice the chemical period?</p><p><b>Solution.</b> For an even number of sites, compare the magnetic amplitudes of successive layers. The sign alternation gives the ratio <span class=\"fl-inline\">-e^{iqa}</span>. Constructive interference requires this ratio to equal one.</p><span class=\"fl-display\">qa=(2m+1)\\pi,\\qquad q=\\left(m+\\frac12\\right)\\frac{2\\pi}{a}.</span><p>These half-order positions lie between chemical reciprocal-lattice points. At <span class=\"fl-inline\">q=0</span> the moments cancel. At <span class=\"fl-inline\">q=\\pi/a</span> the extra phase makes them add, provided their component perpendicular to the scattering vector is nonzero.</p><p><b>Check.</b> Losing long-range order removes the sharp magnetic peaks, though diffuse scattering can remain. Polarization analysis can help distinguish magnetic and nuclear scattering.</p>",
    "heading": "Worked Example 12 - Neutron magnetic peak",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why is the Weiss field not a literal classical magnetic field?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The Weiss field represents the local bias of exchange interactions. A real magnetostatic field generated by neighboring atomic dipoles would generally be much too weak to explain the observed ordering scale.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is there a factor one-half in interaction energy but not in the self-consistent bias?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Summing neighbor energies over all sites visits each pair twice. In the continuum expression <span class=\"fl-inline\">u=-\\mu_0\\lambda M^2/2</span>, differentiation gives <span class=\"fl-inline\">-du/dM=\\mu_0\\lambda M</span>. The local bias therefore has its full strength.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can specific heat detect a magnetic transition?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. The magnetic energy changes as spins develop correlations. Its temperature derivative contributes to the heat capacity, so ordering can appear as a step or peak on top of the lattice background.</p>"
   },
   {
    "body": "<p><b>Question.</b> How can an unmagnetized sample contain spontaneous magnetization?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In equal volumes of domains magnetized along <span class=\"fl-inline\">+x</span> and <span class=\"fl-inline\">-x</span>, the vector average vanishes. Each domain can still have magnitude <span class=\"fl-inline\">M_s</span> below the ordering temperature.</p>"
   },
   {
    "body": "<p><b>Question.</b> What are the two broad stages of magnetizing a multidomain crystal?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> First, moving walls increase the fraction of domains favorably aligned with the field. Once this route is exhausted, further magnetization requires the moments themselves to rotate away from their easy axes.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does annealing often improve a soft magnet?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A suitable anneal can reduce dislocation density and residual stresses that pin domain walls. With fewer barriers, walls move under smaller applied fields, raising low-field permeability and reducing coercivity.</p>"
   },
   {
    "body": "<p><b>Question.</b> How does ferrimagnetism differ from antiferromagnetism?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Both can have antiparallel sublattices. Equivalent opposing moments cancel in a simple antiferromagnet. A ferrimagnet has inequivalent opposing sublattices whose moments generally leave a net magnetization, except at possible compensation points.</p>"
   },
   {
    "body": "<p><b>Question.</b> What historical correction matters for yttrium iron garnet?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yttrium ions in yttrium iron garnet are essentially nonmagnetic. The iron moments on three tetrahedral sites oppose those on two octahedral sites per formula unit. In the ideal equal-moment model this leaves <span class=\"fl-inline\">(3-2)5\\mu_B=5\\mu_B</span> per formula unit, explaining the ferrimagnetic moment.</p>"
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
