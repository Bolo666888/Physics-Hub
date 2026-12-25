Feynman.add('3-01', 'lessons', [
 {
  "id": "1",
  "title": "Atomic mechanics",
  "page": 3,
  "groups": [
   {
    "body": "<p>Why does a faithful mechanics of atoms require probability amplitudes rather than smaller, faster versions of classical trajectories?</p>"
   },
   {
    "body": "<p>An atomic experiment has a reproducible preparation, a controlled interaction, and a detector outcome. Quantum mechanics predicts the statistics of repeated outcomes. The individual event may be localized and discrete even when the probability distribution is built from a wave-like complex amplitude. The state description is not assumed to assign simultaneous classical values to every conceivable observable.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">P(a\\mid\\mathcal P,\\mathcal M)=|\\psi _a|^2,\\quad\\sum_a P(a)=1</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Begin with an operational fact: similarly prepared atoms do not always yield the same result for every measurement, yet their long-run frequencies are stable. Assign a complex amplitude <i>ψ<sub>a</sub></i> to each outcome <i>a</i> allowed by the chosen measurement <i>M</i>. The probability rule takes the absolute square, so phases can influence later interference while each final probability is real and nonnegative. Normalization expresses certainty that one exhaustive outcome occurs. Classical mechanics may emerge for coarse variables when many rapidly varying phases average out, but imposing an unseen precise orbit is an additional hypothesis rather than a consequence of the observed statistics.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Atomic mechanics joins event-like detections and wave-like combination rules. A fluorescent screen shows a spot, not a fraction of an electron spread across the screen; many spots reveal a structured distribution. The word \"wave\" refers to the amplitude law, not to a classical material density whose energy is divided among detectors.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Repeated trials with the same preparation should approach stable relative frequencies. Probabilities for exhaustive outcomes sum to one. Multiplying every amplitude by the same phase leaves all predictions invariant. In a regime where phase differences become inaccessible, the remaining distribution should approach the appropriate classical mixture.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The abstract probability assignment does not by itself specify the Hamiltonian, the apparatus response, or the environmental couplings. Atomic mechanics can be nonrelativistic only when speeds and energies make pair creation and relativistic corrections negligible.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>Quantum randomness is not established merely by ignorance of an ordinary trajectory; what is distinctive is that coherent alternatives combine before probabilities are formed and violate the classical additivity expected for exclusive hidden paths.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>This framework organizes atomic spectra, electron diffraction, spin filters, tunneling, and every later chapter in which a preparation is mapped to probabilities for a chosen measurement.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-01T-05-15.webp\" alt=\"Classical Quantum Comparison · Classical alternatives · probabilities add · Quantum alternatives · amplitudes add first · a1 · a2 · sum\"></button><figcaption>A comparison grid separates classical trajectories, classical fields, quantum amplitudes, and localized detector events.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>An apparatus gives an electron two possible final records. The amplitude for the upper detector is <span class=\"fl-inline\">i/\\sqrt5</span> and that for the lower detector is <span class=\"fl-inline\">2/\\sqrt5</span>. If the source prepares ten independent electrons in exactly the same state, must the upper detector click twice?</p><p>Taking squared magnitudes gives probabilities <span class=\"fl-inline\">1/5</span> and <span class=\"fl-inline\">4/5</span>. They sum to one. The average upper count in a run of ten is therefore two. To get exactly two upper clicks, specify the two positions in the sequence and then sum over all distinct records.</p><span class=\"fl-display\">P(N_{\\rm up}=2)=\\binom{10}{2}(0.2)^2(0.8)^8\\simeq0.302.</span><p>Only about 30 percent of runs give exactly the average count. The amplitude law predicts repeatable statistics even though a single short run can look quite different.</p>",
    "heading": "Worked example - What ten identical preparations can tell us",
    "kind": "example"
   },
   {
    "body": "<p>What is the probability of no upper clicks in ten trials? Would one such run contradict the predicted probabilities?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>All ten independent trials must give the lower result, so the probability is <span class=\"fl-inline\">0.8^{10}\\simeq0.107</span>. That happens about once in nine or ten runs. A test of the model should examine many runs and their distribution of counts.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "An experiment with bullets",
  "page": 7,
  "groups": [
   {
    "body": "<p>What probability pattern is predicted when classical localized projectiles pass through two openings and each projectile follows one exclusive route?</p>"
   },
   {
    "body": "<p>A source fires bullets one at a time toward a wall with two slits. Bullets are assumed indivisible, approximately classical, and unable to interfere with one another. Each impact is localized. With both slits open, let <i>w<sub>j</sub></i> be the probability of route <i>j</i>, and let <i>q<sub>j</sub>(x)</i> be the normalized conditional impact density for that route. The subnormalized joint contribution is <i>P<sub>j</sub>(x)=w<sub>j</sub>q<sub>j</sub>(x)</i>. The two routes are mutually exclusive classical events.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">P_{12}(x)=P_1(x)+P_2(x)=w_1q_1(x)+w_2q_2(x),\\quad w_1+w_2=1</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Partition the event \"a bullet arrives near <i>x</i>\" into the disjoint events \"it passed slit 1\" and \"it passed slit 2.\" For disjoint classical alternatives the ordinary probability sum rule applies. Since each <i>q<sub>j</sub></i> integrates to one and the source weights satisfy <i>w<sub>1</sub>+w<sub>2</sub>=1</i>, the both-open density is normalized. Separately measured one-slit curves are conditional densities and must be multiplied by the appropriate source weights before being inserted into this sum. The resulting curves can overlap, but they cannot produce a phase-dependent cross term.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The impacts are discrete lumps and the accumulated histogram is a sum of two broad humps. Localization of individual events alone therefore does not distinguish classical bullets from electrons. The decisive question is whether the both-open distribution equals the sum of separately measured alternatives.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Every bin count is nonnegative and <i>∫ P<sub>12</sub>(x) dx=w<sub>1</sub>+w<sub>2</sub>=1</i>. Conditioning on route 1 recovers <i>q<sub>1</sub></i>, while blocking slit 2 requires the source normalization to be updated for the new apparatus. If the two humps overlap, their weighted values still add without alternating excesses and deficits.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real macroscopic projectiles can scatter, deform, or interact with the aperture. The additive model assumes such effects do not depend on whether the other slit is open and that bullets do not interact across trials.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>Two overlapping classical probability distributions do not create interference. Overlap is not enough; a cross term requires coherent amplitude addition.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The bullet baseline is a control model used to diagnose what is genuinely nonclassical in electron and photon experiments.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>The symbols in the classical bullet sum need one careful normalization convention. Let <i>w<sub>1</sub></i> and <i>w<sub>2</sub></i> be the probabilities that a detected bullet uses slit 1 or slit 2 when both slits are open, with <i>w<sub>1</sub>+w<sub>2</sub>=1</i>. Let <i>q<sub>j</sub>(x)</i> be the conditional impact density given route <i>j</i>, so each <i>q<sub>j</sub></i> integrates to one. The joint, subnormalized contributions are <i>P<sub>j</sub>(x)=w<sub>j</sub>q<sub>j</sub>(x)</i>. Therefore <i>P<sub>12</sub>=P<sub>1</sub>+P<sub>2</sub></i> integrates to one. If one instead calls the separately normalized one-slit curves <i>P<sub>1</sub></i> and <i>P<sub>2</sub></i>, weights must be written explicitly. This distinction repairs the apparent contradiction between two unit-normalized one-slit curves and one unit-normalized sum.</p><p>Quantum mechanics assigns a de Broglie wavelength even to a macroscopic bullet, but that does not make ordinary bullets a practical interference source. Their enormous momentum makes <i>λ=h/p</i> extraordinarily small, so the predicted fringe spacing <i>λ L/d</i> is far below any realistic control of slit edges, source coherence, vibration, or detector pixels. Environmental collisions also record path information almost immediately. The classical bullet curve is thus an excellent coarse-grained limit, not a claim that matter waves abruptly cease above an arbitrary size.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-01T-08-10.webp\" alt=\"Bullets Two Slit · S · localized impacts form the sum of two single-slit distributions\"></button><figcaption>Exclusive bullet paths generate an additive two-hump probability distribution.</figcaption></figure>",
    "heading": "Working through the argument"
   },
   {
    "body": "<p>Of the projectiles that reach a screen, 60 percent came through opening 1. A narrow strip catches 10 percent of those and 30 percent of the projectiles from opening 2. If a projectile hits the strip, how likely is it to have used opening 1?</p><p>Imagine 1000 arrivals. Opening 1 accounts for 600, of which about 60 hit the strip. Opening 2 supplies 400, of which about 120 hit it. These are disjoint sets of events, so their expected counts add.</p><span class=\"fl-display\">P(1\\mid\\mathrm{strip})=\\frac{0.60(0.10)}{0.60(0.10)+0.40(0.30)}=\\frac13.</span><p>A route used by most of the projectiles accounts for only a third of the hits in this strip. A route label is meaningful in the classical model before anyone sorts the records.</p>",
    "heading": "Worked example - Inferring the route of a classical hit",
    "kind": "example"
   },
   {
    "body": "<p>Move the strip to a place where each opening sends the same positive fraction of its arrivals. What information about the route does a hit then supply?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The common fraction cancels between numerator and denominator. The probability for opening 1 given the hit returns to 0.60. Hitting this particular strip provides no new evidence favoring one opening over the other.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "An experiment with waves",
  "page": 10,
  "groups": [
   {
    "body": "<p>How can a two-opening wave experiment produce locations where opening an additional path decreases the measured intensity?</p>"
   },
   {
    "body": "<p>A monochromatic classical wave reaches the observation point through two openings. Let the complex or signed field contributions be <i>h<sub>1</sub>(x)</i> and <i>h<sub>2</sub>(x)</i>. Linear propagation adds fields. The time-averaged intensity is proportional to the squared magnitude of the total field, and the relative phase varies with path difference.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">h_{12}=h_1+h_2,\\quad I_{12}=|h_1+h_2|^2=I_1+I_2+2\\operatorname{Re}(h_1^*h_2)</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Superposition gives the total field before any intensity is calculated. Expanding the absolute square produces the interference term. For equal magnitudes <i>A</i> and phase difference <i>δ</i>, the intensity is <i>2A<sup>2</sup>(1+cosδ)=4A<sup>2</sup>cos<sup>2</sup>(δ/2)</i>. At <i>δ=0</i> the fields reinforce; at <i>δ=π</i> they cancel. Energy conservation is global: dark regions are balanced by brighter regions rather than energy being destroyed.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A wave detector can register a continuous intensity, and the both-open pattern is not the sum of the separate intensities. The ability of an added path to reduce intensity is the unmistakable algebraic signature of adding amplitudes before squaring.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Equal in-phase contributions give four times either one-slit intensity, while opposite-phase contributions give zero. Averaging uniformly over an uncontrolled relative phase makes the cosine term vanish, recovering <i>I<sub>1</sub>+I<sub>2</sub></i>. Integrating over the full pattern respects the incident power after diffraction geometry is included.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple expression assumes linear propagation, stable relative phase, and a detector response proportional to intensity. Broadband sources, finite coherence, polarization mismatch, or nonlinear media reduce or reshape interference.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>Destructive interference does not mean the waves disappear everywhere or violate energy conservation; it redistributes intensity according to phase.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The classical wave calculation supplies the mathematical template for quantum amplitude interference while leaving open the quantum fact of discrete detections.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-01T-11-10.webp\" alt=\"Waves Interference · I phase differences create alternating constructive and destructive bands\"></button><figcaption>Two coherent fields produce phase-dependent constructive and destructive intensity.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>Two water-wave sources run at the same frequency. At one probe, source 1 alone gives intensity 9 units and source 2 alone gives 4. Together they give 7. Find the relative phase, assuming the waves superpose linearly and the probe averages over many cycles.</p><p>The amplitude magnitudes are 3 and 2 in the corresponding units. The measured intensity contains a cross term set by their relative phase <span class=\"fl-inline\">\\delta</span>.</p><span class=\"fl-display\">\\begin{aligned}7&amp;=9+4+2(3)(2)\\cos\\delta,\\\\ \\cos\\delta&amp;=-\\tfrac12.\\end{aligned}</span><p>The phase can be <span class=\"fl-inline\">120^\\circ</span> or <span class=\"fl-inline\">240^\\circ</span> modulo a full turn. Both produce the measured partial cancellation. One intensity reading cannot tell which oscillation leads because changing the sign of the phase leaves the cosine unchanged.</p>",
    "heading": "Worked example - Measuring phase from three intensity readings",
    "kind": "example"
   },
   {
    "body": "<p>Advance the relative phase by a known <span class=\"fl-inline\">90^\\circ</span>. What readings would distinguish the two candidate phases?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Starting at <span class=\"fl-inline\">120^\\circ</span> gives <span class=\"fl-inline\">13+12\\cos210^\\circ\\simeq2.61</span>. Starting at <span class=\"fl-inline\">240^\\circ</span> gives <span class=\"fl-inline\">13+12\\cos330^\\circ\\simeq23.39</span>. A controlled phase change turns the missing sign information into a measurable intensity difference.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "An experiment with electrons",
  "page": 13,
  "groups": [
   {
    "body": "<p>What happens when electrons are sent one at a time through two slits, so that no pair of electrons can collide or classically coordinate?</p>"
   },
   {
    "body": "<p>Prepare electrons with a narrow energy spread and send them sparsely enough that only one is in the apparatus at a time. A downstream detector resolves individual localized arrivals. Repeat the identical preparation many times with slit 1 open, slit 2 open, and both slits open. Denote the corresponding position probabilities by <i>P<sub>1</sub>(x)</i>, <i>P<sub>2</sub>(x)</i>, and <i>P<sub>12</sub>(x)</i>.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">P_{12}(x)=|\\phi _1(x)+\\phi _2(x)|^2\\ne P_1(x)+P_2(x),\\quad P_j=|\\phi _j|^2</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Each arrival contributes one count to one detector bin, so the events are particle-like. Yet the accumulated both-open histogram contains alternating maxima and minima not obtained by adding the one-slit histograms. Assigning amplitudes <i>φ<sub>1</sub></i> and <i>φ<sub>2</sub></i> to the alternatives gives the observed cross term. Sending electrons farther apart rules out ordinary inter-electron collisions as the source of the pattern. The probability law concerns an ensemble of repeated preparations, while the interference occurs in the alternatives contributing to each event.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The experiment refuses the classical choice between \"localized particle\" and \"extended wave.\" Detection is localized, but the probability for where detection occurs obeys a wave-like amplitude rule. Saying that each electron interferes with itself is shorthand for this alternative-amplitude structure, not a filmed classical object splitting and colliding with itself.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Closing either slit must recover the corresponding one-slit distribution. The both-open probability stays nonnegative and normalized despite its cross term. Reducing source intensity changes the time required to build the histogram, not the normalized fringe locations or visibility when coherence is maintained.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Fringes require coherent preparation, stable geometry, adequate detector resolution, and negligible uncontrolled path records. Real electron beams have finite wavelength spread, aperture thickness, fields, vibrations, and environmental scattering.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>One cannot infer that a detected electron had a definite unobserved slit merely because its final impact was localized. A definite-path model must also reproduce the interference cross term, which ordinary exclusive probabilities cannot do.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Single-electron interference underlies electron microscopy, matter-wave interferometry, quantum sensing, and tests of decoherence with increasingly massive particles.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-01T-14-15.webp\" alt=\"Electron Two Slit · e · each electron arrives as one event; many events reveal an interference law\"></button><figcaption>Single electron clicks accumulate into a nonclassical two-slit interference histogram.</figcaption></figure>",
    "heading": "Application"
   },
   {
    "body": "<p>An ideal two-output electron interferometer has two routes. At detector A each route contributes amplitude <span class=\"fl-inline\">1/2</span>. At B the two contributions are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">-1/2</span>. Where do 4000 individually launched electrons arrive if the paths remain coherent and no electron is lost?</p><p>At each detector there is one final record for both alternatives. Add their amplitudes before squaring.</p><span class=\"fl-display\">P_A=|1/2+1/2|^2=1,\\qquad P_B=|1/2-1/2|^2=0.</span><p>All 4000 clicks occur at A in the ideal model. Had the two routes been recorded separately, the two contributions of <span class=\"fl-inline\">1/4</span> to each detector would have added to <span class=\"fl-inline\">1/2</span>. The missing counts at B have been redistributed to A. Each arrival remains a localized event.</p>",
    "heading": "Worked example - A dark bin and a bright bin in the same run",
    "kind": "example"
   },
   {
    "body": "<p>Insert a device that multiplies the second route's amplitude by <span class=\"fl-inline\">i</span> without recording the path. What are the new probabilities? Does finding equal counts prove that the routes have been measured?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The output amplitudes become <span class=\"fl-inline\">(1+i)/2</span> and <span class=\"fl-inline\">(1-i)/2</span>. Both have probability <span class=\"fl-inline\">1/2</span>. The phase is still controlled, and changing it again can restore a dark output. Equal counts at one setting are insufficient evidence of a path record.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The interference of electron waves",
  "page": 16,
  "groups": [
   {
    "body": "<p>How do complex probability amplitudes encode path length, electron wavelength, fringe spacing, and visibility?</p>"
   },
   {
    "body": "<p>Represent the contribution from path <i>j</i> by <i>φ<sub>j</sub>=a<sub>j</sub> </i><span class=\"fl-inline\">e^{i\\theta_j}</span>. The relative phase, not the global phase, controls the cross term. In the far field a path difference <i>Δ ℓ</i> produces approximately <i>δ=2πΔℓ/λ</i>, with electron de Broglie wavelength <i>λ=h/p</i>.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">P=|a_1e^{i\\theta _1}+a_2e^{i\\theta _2}|^2=a_1^2+a_2^2+2a_1a_2\\cos \\delta ,\\quad\\delta =\\theta _2-\\theta _1</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Multiply the total amplitude by its complex conjugate. The self-products give the one-path probabilities; the mixed products form <i>2a<sub>1</sub>a<sub>2</sub>cosδ</i>. For slit separation <i>d</i>, screen distance <i>L</i>, and small transverse coordinate <i>x</i>, the far-field path difference is approximately <i>dx/L</i>. Adjacent maxima differ in phase by <i>2π</i>, so the fringe spacing is <i>Δ x≈λ L/d</i>. Unequal amplitudes prevent complete cancellation and give visibility <i>V=2a<sub>1</sub>a<sub>2</sub>/(a<sub>1</sub><sup>2</sup>+a<sub>2</sub><sup>2</sup>)</i>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The phasor picture separates what a detector can observe from phase convention. Rotating both phasors together changes no probability; changing their angle changes the distribution. The electron wavelength is inferred through this phase variation even though each registered electron arrives at one place.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>For equal amplitudes the predicted minima can reach zero and <i>V=1</i>. If either amplitude vanishes, <i>V=0</i> and the formula becomes a one-path probability. Increasing momentum shortens <i>λ</i> and therefore reduces fringe spacing at fixed geometry.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The far-field spacing formula assumes paraxial geometry, narrow slits relative to the diffraction envelope, and a sufficiently monochromatic beam. A full calculation integrates amplitudes over each finite aperture.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>A probability amplitude is not itself a probability: it may be complex, and only the absolute square of the total amplitude for the specified event is a probability.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Phase engineering controls electron interferometers, crystallographic diffraction, coherent transport, and precision measurements of fields and inertial effects.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>An electron interference pattern has fringes separated by 0.80 mm. Near the center the geometric phase difference increases with screen coordinate as <span class=\"fl-inline\">2\\pi x/\\Delta x</span>. A thin film in the second path adds a phase of <span class=\"fl-inline\">\\pi/2</span> without appreciable attenuation. Where is the bright fringe that began at the origin?</p><p>Follow the same order as the phase is increased gradually. Its total phase difference must remain zero, so the geometric contribution has to decrease.</p><span class=\"fl-display\">\\frac{2\\pi x}{0.80\\,\\mathrm{mm}}+\\frac\\pi2=0.</span><p>The bright fringe moves to <span class=\"fl-inline\">x=-0.20</span> mm. Neighboring orders shift by the same amount because the added phase is independent of <span class=\"fl-inline\">x</span>. Their spacing remains fixed, as does their contrast for an ideal phase-only film.</p>",
    "heading": "Worked example - Shifting the fringes with a thin film",
    "kind": "example"
   },
   {
    "body": "<p>If the added phase is increased from zero to <span class=\"fl-inline\">2\\pi</span>, what happens to a tracked fringe and to the final pattern?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The tracked fringe moves one full spacing toward decreasing <span class=\"fl-inline\">x</span>. In a periodic pattern each maximum then occupies the previous position of a neighbor. The final intensities at every point are the same as at the start because <span class=\"fl-inline\">e^{2\\pi i}=1</span>.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Watching the electrons",
  "page": 19,
  "groups": [
   {
    "body": "<p>Why does obtaining reliable which-slit information remove the two-slit interference pattern, even when the electrons are still detected one at a time?</p>"
   },
   {
    "body": "<p>Let the electron alternative through slit 1 correlate with apparatus state <i>|D<sub>1</sub></i>⟩, and the alternative through slit 2 with <i>|D<sub>2</sub></i>⟩. The joint amplitude state is entangled. If the path records are orthogonal, an observer who ignores the apparatus must add probabilities for the distinguishable joint alternatives. If the records overlap, partial interference remains.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">|\\Psi\\rangle =\\phi _1|x\\rangle |D_1\\rangle +\\phi _2|x\\rangle |D_2\\rangle ,\\quad P(x)=|\\phi _1|^2+|\\phi _2|^2+2\\operatorname{Re}(\\phi _1^*\\phi _2\\langle  D_1|D_2\\rangle )</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Square the norm of the joint state at screen position <i>x</i>. The cross term contains the overlap of the two detector records. When <i>|D<sub>1</sub></i>⟩<i>=|D<sub>2</sub></i>⟩, the apparatus contains no path information and the original interference survives. When ⟨ <i>D<sub>1</sub>|D<sub>2</sub></i>⟩<i>=0</i>, the records are perfectly distinguishable and the cross term vanishes. Scattering light is one physical way to create such records: spatial resolution requires photon momentum, and the outgoing photon states become path-correlated. The loss of fringes is therefore an interaction and correlation effect, not a mystical consequence of human eyesight.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Which-path knowledge and interference visibility are complementary operational resources. Even an unread record can suppress interference if the alternatives have become distinguishable in principle because orthogonal environmental states carry the information. Erasing or projecting the record in a suitable basis can reveal conditional interference without restoring an unconditional signal faster than light.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Identical record states give full coherence; orthogonal record states give an incoherent sum. Intermediate overlap gives reduced visibility bounded by the available path distinguishability. Summing probabilities over all screen positions remains normalized because the joint evolution preserves norm.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The two-record model idealizes a vast measuring device and environment. Real decoherence may involve many degrees of freedom, imperfect efficiency, recoil, and phase noise. The overlap formula describes coherence loss but does not by itself select one philosophical interpretation of measurement.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>Interference is not destroyed because a conscious observer learns the path. It is suppressed when a physical interaction makes the alternatives distinguishable by correlating them with different states.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The same overlap principle governs quantum erasers, interferometric sensors, environmental decoherence, and the design of experiments that protect coherent superpositions.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>The dim-light version of the which-slit experiment is a particularly sharp sequence of observations. With sufficiently short-wavelength light, a scattered photon flash near slit 1 or slit 2 can locate the electron's passage. Turning down the lamp does not shrink the energy, color, or spatial size of each photon flash; it reduces the rate at which photons arrive. The electron records can therefore be sorted into three physical subsets: a flash identifying slit 1, a flash identifying slit 2, and no detected flash. The two identified subsets separately lack two-slit interference. The no-flash subset can retain interference because no path-correlated photon state was produced or retained in that trial. Mixing the subsets gives a visibility determined by their weights and record-state overlaps.</p><p>Changing wavelength produces a different tradeoff. To resolve openings separated by <i>d</i>, the illuminating photon needs a wavelength no larger than the relevant separation scale. Such a photon carries transverse momentum uncertainty of order <i>h/λ</i>, so scattering can change the electron momentum enough to wash out its phase relation. Longer-wavelength photons impart less resolving recoil, but then their outgoing states overlap too strongly to say which slit was used. The loss of fringes is therefore linked to a physical information-and-momentum compromise; lowering intensity and lengthening wavelength are not the same operation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-01T-20-14.webp\" alt=\"Which Path Detection · e · D · D · path information correlates the electron with a detector and removes cross terms\"></button><figcaption>Path-correlated record states control the interference cross term through their overlap.</figcaption></figure>",
    "heading": "Working through the argument"
   },
   {
    "body": "<p>Two routes carry orthogonal detector labels <span class=\"fl-inline\">|L\\rangle</span> and <span class=\"fl-inline\">|R\\rangle</span>. At a chosen screen bin their amplitudes are both <span class=\"fl-inline\">a</span>. Instead of reading left or right, sort the records into the states <span class=\"fl-inline\">|\\pm\\rangle=(|L\\rangle\\pm|R\\rangle)/\\sqrt2</span>. How many counts belong to each class?</p><p>Project the detector part <span class=\"fl-inline\">a|L\\rangle+a|R\\rangle</span> onto the two new labels. The joint probabilities of this bin and each label are</p><span class=\"fl-display\">P(x,+)=\\left|\\frac{a+a}{\\sqrt2}\\right|^2=2|a|^2,\\qquad P(x,-)=0.</span><p>All the counts here belong to the positive class. Other bins where the two amplitudes have opposite signs favor the negative class. Adding the two classes at any bin removes their opposite interference terms. Choosing how to sort the records leaves the unsorted screen pattern unchanged.</p>",
    "heading": "Worked example - Sorting a path record in a different basis",
    "kind": "example"
   },
   {
    "body": "<p>At a bin where the amplitudes are <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">ia</span>, what are the two joint probabilities? Can the screen alone reveal which detector basis was used?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The projections are <span class=\"fl-inline\">a(1+i)/\\sqrt2</span> and <span class=\"fl-inline\">a(1-i)/\\sqrt2</span>. Each contributes <span class=\"fl-inline\">|a|^2</span>, giving <span class=\"fl-inline\">2|a|^2</span> in total. Reading the original left and right labels gives the same total. Only a comparison with the detector records can reveal the correlations.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "First principles of quantum mechanics",
  "page": 22,
  "groups": [
   {
    "body": "<p>What minimal operational rules reproduce the bullet, wave, electron, and which-path results without assigning an unobserved classical story?</p>"
   },
   {
    "body": "<p>For a specified preparation and final event, quantum mechanics assigns a complex amplitude. The probability is its absolute square. Amplitudes for indistinguishable alternatives leading to the same event are added. Probabilities are added when the alternatives are distinguishable and the record is retained or ignored. Sequential stages use products of transition amplitudes, with a sum over unobserved intermediate alternatives.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">P(f)=|\\mathcal A_f|^2,\\quad\\mathcal A_f=\\sum_j\\mathcal A(f\\leftarrow j)\\mathcal A(j\\leftarrow i)</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Decompose a process at an intermediate stage into a complete set of alternatives <i>j</i>. The amplitude for a particular chain is the product of amplitudes for its successive stages. If no measurement distinguishes the intermediate alternatives, add the chain amplitudes and then square. If a record identifies <i>j</i>, the final event is actually one of several distinct joint events and their probabilities add. These rules reproduce interference, normalization under unitary evolution, and the dependence of a probability question on the entire experimental arrangement.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The laws predict relations among preparations and outcomes, not a hidden movie between them. They are compact but not vague: changing what is measured changes which events count as the same alternative. The apparatus belongs in the physical description because it defines the basis and record, not because macroscopic equipment lies outside physics.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>A single available alternative reduces to its absolute-square probability. Two identical phases reinforce, opposite phases cancel, and orthogonal records remove the cross term. Rephasing every amplitude by the same angle changes no probability. For exhaustive outcomes, unitary evolution preserves total probability.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>These rules are a chapter-level statement rather than a complete dynamical theory. A concrete problem also needs the state space, Hamiltonian or transition amplitudes, boundary conditions, and a model of the measurement coupling.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>The phrase \"all paths occur\" is not a substitute for the rules. The calculation sums amplitudes for alternatives defined by a specified experiment; it does not license assigning simultaneous classical reality to every imagined trajectory.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The sum-and-product rules lead directly to path integrals, scattering theory, quantum circuits, perturbation expansions, and multi-stage interferometers.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>The first-principles lesson includes genuine probability, not merely a temporary lack of information about a classical path. A hidden definite-slit story is allowed as a proposed model only if it supplies quantitative rules that reproduce every observed distribution. Ordinary exclusive-path probabilities predict <i>P<sub>12</sub>=P<sub>1</sub>+P<sub>2</sub></i>; the observed cross term contradicts that prediction. Merely declaring an inaccessible trajectory does no explanatory work unless the added variables also reproduce phase-sensitive interference, the effects of path records, and the uncertainty tradeoff. Quantum mechanics instead treats the amplitude assignment for the complete experimental arrangement as the predictive object and accepts that repeated identically prepared trials need not have predetermined registered outcomes.</p><p>This is a methodological statement rather than a ban on imagination. Physics can introduce unobserved constructs when they sharpen and unify predictions. The test is whether the construct enters a coherent quantitative theory with consequences beyond the data used to invent it. In the two-slit experiment, the minimal amplitude rules already predict when interference appears and when a record removes it; an extra classical slit label cannot simply be presumed while retaining classical probability addition.</p>",
    "heading": "Working through the argument"
   },
   {
    "body": "<p>Three histories can lead to one screen bin. Their amplitudes are <span class=\"fl-inline\">0.30</span>, <span class=\"fl-inline\">-0.20</span> and <span class=\"fl-inline\">0.40i</span>. The first two leave the apparatus in the same state. The third leaves a distinguishable mark. What is the probability of a hit if the apparatus is never read?</p><p>Group the histories by their final physical records. In the unmarked group the amplitudes add to <span class=\"fl-inline\">0.10</span>. The marked group has amplitude <span class=\"fl-inline\">0.40i</span>. These groups are orthogonal, so the detector probability is</p><span class=\"fl-display\">P=|0.30-0.20|^2+|0.40i|^2=0.17.</span><p>Assigning a distinct record to every history would instead predict <span class=\"fl-inline\">0.09+0.04+0.16=0.29</span>. The difference measures interference retained within the first group. An unread mark still matters if the alternatives leave different physical states.</p>",
    "heading": "Worked example - Grouping histories by what survives in the apparatus",
    "kind": "example"
   },
   {
    "body": "<p>The third amplitude is changed from <span class=\"fl-inline\">0.40i</span> to <span class=\"fl-inline\">0.40</span>. Compare the marked case with a redesigned apparatus that leaves all three histories in the same final state.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>With the third history marked its phase still drops out, so <span class=\"fl-inline\">P=0.17</span>. With identical final records all three amplitudes can interfere, giving <span class=\"fl-inline\">|0.30-0.20+0.40|^2=0.25</span>. A relative phase can matter only where a coherent alternative exists.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "The uncertainty principle",
  "page": 25,
  "groups": [
   {
    "body": "<p>Why does sharper preparation or measurement of position require a broader range of momentum, and why is this not merely poor craftsmanship?</p>"
   },
   {
    "body": "<p>For one Cartesian direction, position and momentum are represented by noncommuting observables. A state localized to spatial width <i>Δ x</i> is a superposition of many wave numbers, giving momentum spread <i>Δ p=</i>ℏ<i>Δ k</i>. For standard deviations the Robertson bound is <i>Δ xΔ p≥</i>ℏ<i>/2</i>. A slit of width <i>a</i> illustrates the same tradeoff through diffraction.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">\\Delta x\\Delta p_x\\ge\\frac\\hbar 2,\\quad[x,p_x]=i\\hbar ,\\quad p_x=\\hbar  k_x</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Fourier localization requires a range of spatial frequencies: a single wave number extends indefinitely, whereas combining many wave numbers can form a narrow packet. The mathematical inequality follows from the Cauchy-Schwarz inequality applied to the centered state vectors <i>(x-</i>⟨ <i>x</i>⟩<i>)|ψ</i>⟩ and <i>(p<sub>x</sub>-</i>⟨ <i>p<sub>x</sub></i>⟩<i>)|ψ</i>⟩, together with their commutator. In the slit picture, localization to <i>a</i> produces angular diffraction of order <i>λ/a</i>; multiplying <i>Δ x~ a</i> by transverse momentum spread <i>Δ p<sub>x</sub>~ pλ/a</i> gives a scale of order <i>h</i>. Numerical factors depend on the definitions and aperture shape, while the standard-deviation bound is exact.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Uncertainty concerns the statistical spreads of outcomes for an identically prepared state. It does not say the experimenter is confused, nor does it always describe disturbance by a first measurement, although measurement back-action can create related tradeoffs. A state may have sharply predictable position or momentum, but not arbitrarily small standard deviations for both simultaneously.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The product has units of action. A Gaussian minimum-uncertainty packet can attain equality. Narrowing a slit broadens the far-field momentum distribution. The inequality constrains spreads, not mean values; both means can be precisely known for a prepared wave packet.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The displayed form applies to standard deviations for canonical position and momentum on suitable quantum states. Other uncertainty relations use entropies or concern measurement error and disturbance; angular variables and finite-dimensional observables require careful definitions.</p>",
    "heading": "Where the approximation holds"
   },
   {
    "body": "<p>The principle is not the claim that every single measurement is inaccurate by <i>Δ x</i> and <i>Δ p</i>. Those symbols describe ensemble distributions of specified observables in a prepared state.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Uncertainty estimates explain atomic stability scales, diffraction limits, zero-point motion, wave-packet spreading, and the design limits of quantum sensors.</p>",
    "heading": "Application"
   },
   {
    "body": "<p>A movable two-slit wall makes the uncertainty argument dynamical. Mount the slit plate on nearly frictionless rollers. If an electron changes direction at the plate, conservation of transverse momentum gives the wall an opposite recoil. In principle, an accurately known initial wall momentum followed by an accurately measured final momentum could reveal which opening supplied the transverse impulse. That path information removes the coherent cross term.</p><p>The wall cannot simultaneously have the sharply known transverse position needed to preserve a stable fringe phase. Preparing its initial momentum within a narrow spread forces a position spread satisfying <i>Δ X Δ P≥</i>ℏ<i>/2</i>. If <i>Δ P</i> is small enough to discriminate the two recoil alternatives, the wall's uncertain position changes the two path lengths by enough to randomize the relative phase. Conversely, clamping or localizing the wall tightly enough to define the phase creates a recoil-momentum spread too broad to infer the path. The roller experiment therefore reaches the same complementarity as photon illumination without relying on a defective detector or on a human observer.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-01T-26-14.webp\" alt=\"Uncertainty Tradeoff · narrower position preparation produces a wider momentum spread\"></button><figcaption>Narrow position localization broadens transverse momentum through Fourier diffraction.</figcaption></figure>",
    "heading": "Working through the argument"
   },
   {
    "body": "<p>An electron is prepared with position standard deviation <span class=\"fl-inline\">\\Delta x=0.10</span> nm and zero mean momentum along <span class=\"fl-inline\">x</span>. How small can the mean kinetic energy in that direction be? Use <span class=\"fl-inline\">\\hbar c\\simeq197\\,\\mathrm{eV\\,nm}</span> and <span class=\"fl-inline\">mc^2\\simeq511000</span> eV.</p><p>The uncertainty bound gives <span class=\"fl-inline\">\\Delta p_x c\\ge\\hbar c/(2\\Delta x)=985</span> eV. Because the mean momentum vanishes, the mean square momentum equals the variance. Using the nonrelativistic energy for this low-momentum estimate,</p><span class=\"fl-display\">\\langle K_x\\rangle\\ge\\frac{(985\\,\\mathrm{eV})^2}{2(511000\\,\\mathrm{eV})}\\simeq0.95\\,\\mathrm{eV}.</span><p>A minimum-uncertainty Gaussian with zero mean momentum reaches this lower bound in the nonrelativistic model. The energy comes from the unavoidable spread even though the average momentum is zero.</p>",
    "heading": "Worked example - A lower bound on kinetic energy from localization",
    "kind": "example"
   },
   {
    "body": "<p>Add a common momentum <span class=\"fl-inline\">p_0</span> to every component of this wave packet. How do its position spread, momentum spread and mean kinetic energy change at that instant?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>A uniform momentum translation changes the wave function by a position-dependent phase, leaving its position density fixed. The momentum distribution shifts without changing its width. Starting from zero mean momentum, the mean nonrelativistic kinetic energy rises by <span class=\"fl-inline\">p_0^2/(2m)</span>.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 28,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A classical source sends 40 percent of its bullets through slit 1 with conditional density <i>q<sub>1</sub>(x)</i> and 60 percent through slit 2 with density <i>q<sub>2</sub>(x)</i>. Find the total density.</p><p><b>Representation choice.</b> The slit labels are exclusive classical events, so use the law of total probability.</p><p><b>Worked solution.</b> The weighted distributions are <i>P<sub>1</sub>(x)=0.40q<sub>1</sub>(x)</i> and <i>P<sub>2</sub>(x)=0.60q<sub>2</sub>(x)</i>. Thus <i>P<sub>12</sub>(x)=0.40q<sub>1</sub>(x)+0.60q<sub>2</sub>(x)</i>. If each <i>q<sub>j</sub></i> integrates to one, the result integrates to <i>0.40+0.60=1</i>.</p><p><b>Interpretation.</b> Overlap of the two curves does not generate a cross term because every bullet has an exclusive slit label in the model.</p><p><b>Independent verification.</b> Blocking slit 2 and conditioning on transmitted bullets recovers <i>q<sub>1</sub></i>; retaining source normalization gives <i>0.40q<sub>1</sub></i>.</p><p><b>Extension.</b> If opening slit 2 physically changes the airflow or aperture near slit 1, additivity can fail for an ordinary contextual reason; that would violate an assumption of the control model, not demonstrate quantum interference.</p><p><b>Blank-page replay.</b> For Example 1, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-The slit labels are exclusive classical events, so use the law of total probability.-and obtain the result with units or normalization visible. Next explain why the interpretation, Overlap of the two curves does not generate a cross term because every bullet has an exclusive slit label in the model., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 1 - Classical two-slit counting",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two openings contribute equal field amplitudes <i>A</i><span class=\"fl-inline\">e^{i\\theta_1}</span> and <i>A</i><span class=\"fl-inline\">e^{i\\theta_2}</span>. Determine the intensity relative to one opening.</p><p><b>Representation choice.</b> Factor out the unobservable common phase and retain the relative phase <i>δ=θ<sub>2</sub>-θ<sub>1</sub></i>.</p><p><b>Worked solution.</b> The total intensity is <i>I<sub>12</sub>=|A|<sup>2</sup>|1+e<sup>iδ</sup>|<sup>2</sup>=2A<sup>2</sup>(1+cosδ)=4A<sup>2</sup>cos<sup>2</sup>(δ/2)</i>. Relative to <i>I<sub>1</sub>=A<sup>2</sup></i>, the ratio is <i>4cos<sup>2</sup>(δ/2)</i>.</p><p><b>Interpretation.</b> At a bright fringe the intensity is four times one-slit intensity locally; at a dark fringe it is zero. Redistribution elsewhere preserves total energy.</p><p><b>Independent verification.</b> The expression is nonnegative, periodic under <i>δ→δ+2π</i>, and invariant under adding the same phase to both paths.</p><p><b>Extension.</b> If the relative phase fluctuates uniformly during integration, the average ratio becomes two, the incoherent sum.</p><p><b>Blank-page replay.</b> For Example 2, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Factor out the unobservable common phase and retain the relative phase <i>δ=θ<sub>2</sub>-θ<sub>1</sub></i>.-and obtain the result with units or normalization visible. Next explain why the interpretation, At a bright fringe the intensity is four times one-slit intensity locally; at a dark fringe it is zero., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 2 - Equal wave amplitudes",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At a screen region the two electron amplitudes have magnitudes in the ratio <i>a<sub>2</sub>/a<sub>1</sub>=1/2</i>. Find the ideal fringe visibility.</p><p><b>Representation choice.</b> Use the maximum and minimum obtained when the relative phase is zero and <i>π</i>.</p><p><b>Worked solution.</b> The extremes are <i>P<sub>max</sub>=(a<sub>1</sub>+a<sub>2</sub>)<sup>2</sup></i> and <i>P<sub>min</sub>=(a<sub>1</sub>-a<sub>2</sub>)<sup>2</sup></i>. Therefore <i>V=(P<sub>max</sub>-P<sub>min</sub>)/(P<sub>max</sub>+P<sub>min</sub>)=2a<sub>1</sub>a<sub>2</sub>/(a<sub>1</sub><sup>2</sup>+a<sub>2</sub><sup>2</sup>)=0.80</i>.</p><p><b>Interpretation.</b> Unequal path weights leave nonzero minima because the smaller phasor cannot cancel the larger one completely.</p><p><b>Independent verification.</b> The result lies between zero and one and is unchanged if both amplitudes are scaled by the same factor.</p><p><b>Extension.</b> A measured visibility below 0.80 could indicate partial distinguishability, phase averaging, detector blur, or background, so path imbalance is not the only possible cause.</p><p><b>Blank-page replay.</b> For Example 3, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Use the maximum and minimum obtained when the relative phase is zero and <i>π</i>.-and obtain the result with units or normalization visible. Next explain why the interpretation, Unequal path weights leave nonzero minima because the smaller phasor cannot cancel the larger one completely., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 3 - Unequal electron paths and visibility",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Electrons of wavelength <i>50 pm</i> pass through slits separated by <i>2.0 μ m</i>, with a screen <i>1.5 m</i> away. Estimate the small-angle fringe spacing.</p><p><b>Representation choice.</b> Use <i>Δ x≈λ L/d</i> and keep SI units consistent.</p><p><b>Worked solution.</b> Substitution gives <i>Δ x=(50×10<sup>−12</sup>)(1.5)/(2.0×10<sup>−6</sup>) m=3.75×10<sup>−5</sup> m</i>, or about <i>38 μ m</i>.</p><p><b>Interpretation.</b> The localized hits accumulate into fringes separated by a resolvable distance.</p><p><b>Independent verification.</b> The scale grows with wavelength and distance and decreases with slit separation, as path-difference geometry requires.</p><p><b>Extension.</b> Doubling electron momentum halves the wavelength and approximately halves the fringe spacing when coherence is maintained.</p><p><b>Blank-page replay.</b> For Example 4, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Use <i>Δ x≈λ L/d</i> and keep SI units consistent.-and obtain the result with units or normalization visible. Next explain why the interpretation, The localized hits accumulate into fringes separated by a resolvable distance., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 4 - Fringe spacing for electrons",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Equal path amplitudes correlate with normalized detector states whose real overlap is ⟨ <i>D<sub>1</sub>|D<sub>2</sub></i>⟩<i>=0.30</i>. Find ideal visibility.</p><p><b>Representation choice.</b> Insert the record overlap into the interference cross term.</p><p><b>Worked solution.</b> The balanced distribution is proportional to <i>1+0.30cosδ</i>. Its extrema are proportional to 1.30 and 0.70, so <i>V=(1.30-0.70)/(1.30+0.70)=0.30</i>.</p><p><b>Interpretation.</b> The overlap quantifies coherence left after the path becomes partially recorded. Orthogonal records would give zero visibility.</p><p><b>Independent verification.</b> The result reaches one for identical record states and zero for orthogonal record states.</p><p><b>Extension.</b> If the overlap is complex, its magnitude controls maximal visibility while its phase shifts the pattern.</p><p><b>Blank-page replay.</b> For Example 5, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Insert the record overlap into the interference cross term.-and obtain the result with units or normalization visible. Next explain why the interpretation, The overlap quantifies coherence left after the path becomes partially recorded., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 5 - Partial which-path record",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A detector records 12,000 electrons with a source so weak that two electrons are almost never in the apparatus together. The histogram shows fringes. What account is ruled out?</p><p><b>Representation choice.</b> Compare an inter-particle collision account with amplitude alternatives available to each trial.</p><p><b>Worked solution.</b> Sparse operation rules out explanations requiring simultaneous electron-electron collisions or coordination of many electrons in the apparatus. It does not assign a classical path to an individual electron. Both slit amplitudes remain in the single-trial probability calculation.</p><p><b>Interpretation.</b> The distribution is stable even though each event is a localized count and the events are temporally separated.</p><p><b>Independent verification.</b> Reducing intensity should lengthen acquisition without changing the normalized ideal pattern.</p><p><b>Extension.</b> At very low rates, drift during a longer acquisition can wash out fringes, so geometry must be stabilized.</p><p><b>Blank-page replay.</b> For Example 6, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Compare an inter-particle collision account with amplitude alternatives available to each trial.-and obtain the result with units or normalization visible. Next explain why the interpretation, The distribution is stable even though each event is a localized count and the events are temporally separated., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 6 - Why one electron at a time is decisive",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A path state has amplitudes <i>(1,i)/√(2)</i>. Compare a common phase multiplication with multiplying only the second component by <i>e<sup>iπ/3</sup></i>.</p><p><b>Representation choice.</b> Separate a common phase from a change in relative phase.</p><p><b>Worked solution.</b> A common factor leaves every absolute square and inner-product probability unchanged. Multiplying only the second component changes the relative phase from <i>π/2</i> to <i>5π/6</i>, so a later recombination measurement changes although direct path probabilities remain one half each.</p><p><b>Interpretation.</b> Relative phase is observable only through an experiment that mixes alternatives; global phase is not observable.</p><p><b>Independent verification.</b> Both states remain normalized because phase factors have unit magnitude.</p><p><b>Extension.</b> A random relative phase converts the coherent preparation into an effective mixture for interference measurements.</p><p><b>Blank-page replay.</b> For Example 7, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Separate a common phase from a change in relative phase.-and obtain the result with units or normalization visible. Next explain why the interpretation, Relative phase is observable only through an experiment that mixes alternatives; global phase is not observable., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 7 - Global phase versus relative phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Unnormalized amplitudes <i>1</i> and <i>2i</i> correspond to two exhaustive orthogonal outcomes. Normalize and find probabilities.</p><p><b>Representation choice.</b> Find a common normalization factor from the squared norm.</p><p><b>Worked solution.</b> The squared norm is <i>1+4=5</i>. Normalized amplitudes are <i>1/√(5)</i> and <i>2i/√(5)</i>, giving probabilities <i>1/5</i> and <i>4/5</i>.</p><p><b>Interpretation.</b> The second phase does not affect this direct-basis measurement but can matter after coherent recombination.</p><p><b>Independent verification.</b> The probabilities are nonnegative and sum to one.</p><p><b>Extension.</b> For nonorthogonal alternatives an overlap contributes to the norm, so the simple component-square sum is not generally valid.</p><p><b>Blank-page replay.</b> For Example 8, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Find a common normalization factor from the squared norm.-and obtain the result with units or normalization visible. Next explain why the interpretation, The second phase does not affect this direct-basis measurement but can matter after coherent recombination., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 8 - Normalize two amplitudes",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An electron is localized transversely to <i>Δ x=20 nm</i>. Estimate the minimum momentum spread.</p><p><b>Representation choice.</b> Use <i>Δ p<sub>x</sub>≥</i>ℏ<i>/(2Δ x)</i>.</p><p><b>Worked solution.</b> The estimate is <i>Δ p<sub>x</sub>≥1.055×10<sup>−34</sup>/(40×10<sup>−9</sup>)≈2.6×10<sup>−27</sup> kg m s<sup>−1</sup></i>.</p><p><b>Interpretation.</b> Tighter localization broadens transverse momentum outcomes and the far-field distribution.</p><p><b>Independent verification.</b> Units reduce to momentum, and halving width doubles the lower-bound scale.</p><p><b>Extension.</b> A hard aperture need not create an exact Gaussian minimum-uncertainty state; this is a scale estimate.</p><p><b>Blank-page replay.</b> For Example 9, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Use <i>Δ p<sub>x</sub>≥</i>ℏ<i>/(2Δ x)</i>.-and obtain the result with units or normalization visible. Next explain why the interpretation, Tighter localization broadens transverse momentum outcomes and the far-field distribution., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 9 - Uncertainty estimate through a slit",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two paths have screen amplitudes <i>φ<sub>1</sub></i> and <i>φ<sub>2</sub></i>, but a path detector writes orthogonal records. Derive the screen probability when the record is ignored.</p><p><b>Representation choice.</b> Keep apparatus states in the joint state until the norm is taken.</p><p><b>Worked solution.</b> The norm squared is <i>|φ<sub>1</sub>|<sup>2</sup>+|φ<sub>2</sub>|<sup>2</sup>+2Re(φ<sub>1</sub><sup>*</sup>φ<sub>2</sub></i>⟨ <i>D<sub>1</sub>|D<sub>2</sub></i>⟩<i>)</i>. Orthogonality makes the overlap zero, leaving a probability sum.</p><p><b>Interpretation.</b> The alternatives are different complete final events because the apparatus states differ, even if the screen coordinate is the same.</p><p><b>Independent verification.</b> Identical detector states restore the coherent absolute square; orthogonal states recover the incoherent mixture.</p><p><b>Extension.</b> Measuring records in a superposition basis can sort data into conditional fringes whose unsorted sum remains fringe-free.</p><p><b>Blank-page replay.</b> For Example 10, hide the solution and write the event being predicted before choosing an equation. Reconstruct the plan-Keep apparatus states in the joint state until the norm is taken.-and obtain the result with units or normalization visible. Next explain why the interpretation, The alternatives are different complete final events because the apparatus states differ, even if the screen coordinate is the same., follows from the calculation rather than from a slogan. Finish by attempting the extension and naming precisely which assumption of the original problem it changes. This replay turns the example into a transferable method instead of a formula-recognition exercise.</p>",
    "heading": "Worked Example 10 - Distinguishable alternatives add probabilities",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why do localized electron clicks not prove classical paths?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Localization describes the detector event. The both-open probability still contains an interference cross term that exclusive classical paths cannot produce.</p>"
   },
   {
    "body": "<p><b>Question.</b> When may probabilities be added instead of amplitudes?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Add probabilities when alternatives are distinguishable complete outcomes, including outcomes with different retained or environmental records.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can opening a second coherent path reduce probability at a screen point?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. A relative phase near <i>π</i> makes amplitudes cancel locally, while probability is redistributed elsewhere.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is observable about phase?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Relative phase can affect an interference experiment; multiplying the entire state by one common phase changes no probability.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does an unread which-path record matter?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Orthogonal record states make alternatives distinguishable and remove the unconditional cross term.</p>"
   },
   {
    "body": "<p><b>Question.</b> What do <i>Δ x</i> and <i>Δ p</i> describe?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> They are ensemble standard deviations for specified observables in one prepared state, not ordinary instrument tick marks.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does lower source intensity not remove single-electron fringes?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Intensity controls how quickly events accumulate; it does not change the normalized amplitude for each coherently prepared electron.</p>"
   },
   {
    "body": "<p><b>Question.</b> How is a classical-looking limit obtained here?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Interference terms become unresolved or average away through phase variation, coarse graining, or environmental path records.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 35,
  "groups": [
   {
    "body": "<p>The central error is classifying an electron as either a tiny classical bullet or a divisible classical wave. The experiment combines localized outcomes with amplitude interference. Another error is adding one-slit probabilities while alternatives remain coherent, or adding path amplitudes after a record makes complete outcomes distinguishable. Consciousness does not remove interference; physical path-record correlation suffices. An amplitude is not a probability, and global phase is not observable. Finally, the uncertainty relation constrains ensemble spreads for noncommuting observables, not a known error on every event.</p>",
    "heading": "Misconception repair across the chapter",
    "kind": "alert"
   },
   {
    "body": "<p>Quantum behavior combines discrete detection with complex-amplitude probability laws. Indistinguishable alternatives add before the absolute square, allowing constructive and destructive interference; distinguishable complete outcomes add as probabilities. Relative phase matters, global phase does not. Path markers suppress interference through the overlap of correlated record states. Sequential amplitudes multiply along chains and add across unobserved alternatives. Position localization requires momentum spread through Fourier structure and noncommutation. These operational rules predict experimental distributions without requiring an unobserved classical trajectory.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<ul><li><b>1-1 Atomic mechanics:</b> <i>P(a|P,M)=|ψ<sub>a</sub>|<sup>2</sup>, Σ<sub>a</sub> P(a)=1</i></li><li><b>1-2 An experiment with bullets:</b> <i>P<sub>12</sub>(x)=P<sub>1</sub>(x)+P<sub>2</sub>(x)=w<sub>1</sub>q<sub>1</sub>(x)+w<sub>2</sub>q<sub>2</sub>(x), w<sub>1</sub>+w<sub>2</sub>=1</i></li><li><b>1-3 An experiment with waves:</b> <i>h<sub>12</sub>=h<sub>1</sub>+h<sub>2</sub>, I<sub>12</sub>=|h<sub>1</sub>+h<sub>2</sub>|<sup>2</sup>=I<sub>1</sub>+I<sub>2</sub>+2Re(h<sub>1</sub><sup>*</sup>h<sub>2</sub>)</i></li><li><b>1-4 An experiment with electrons:</b> <i>P<sub>12</sub>(x)=|φ<sub>1</sub>(x)+φ<sub>2</sub>(x)|<sup>2</sup>≠ P<sub>1</sub>(x)+P<sub>2</sub>(x), P<sub>j</sub>=|φ<sub>j</sub>|<sup>2</sup></i></li><li><b>1-5 The interference of electron waves:</b> <i>P=|a<sub>1</sub></i><span class=\"fl-inline\">e^{i\\theta_1}</span><i>+a<sub>2</sub></i><span class=\"fl-inline\">e^{i\\theta_2}</span><i>|<sup>2</sup>=a<sub>1</sub><sup>2</sup>+a<sub>2</sub><sup>2</sup>+2a<sub>1</sub>a<sub>2</sub>cosδ, δ=θ<sub>2</sub>-θ<sub>1</sub></i></li><li><b>1-6 Watching the electrons:</b> <i>|Ψ</i>⟩<i>=φ<sub>1</sub>|x</i>⟩<i>|D<sub>1</sub></i>⟩<i>+φ<sub>2</sub>|x</i>⟩<i>|D<sub>2</sub></i>⟩<i>, P(x)=|φ<sub>1</sub>|<sup>2</sup>+|φ<sub>2</sub>|<sup>2</sup>+2Re(φ<sub>1</sub><sup>*</sup>φ<sub>2</sub></i>⟨ <i>D<sub>1</sub>|D<sub>2</sub></i>⟩<i>)</i></li><li><b>1-7 First principles of quantum mechanics:</b> <span class=\"fl-inline\">P(f)=|A_f|^2</span>, <span class=\"fl-inline\">A_f=\\sum_j A(f\\leftarrow j)A(j\\leftarrow i)</span></li><li><b>1-8 The uncertainty principle:</b> <i>Δ x Δ p<sub>x</sub>≥(</i>ℏ<i>)/(2), [x,p<sub>x</sub>]=i</i>ℏ<i>, p<sub>x</sub>=</i>ℏ <i>k<sub>x</sub></i></li></ul>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<ul><li><b>Amplitude.</b> A complex number assigned to a specified alternative or transition; its combination and absolute square produce probability.</li><li><b>Born rule.</b> The rule <i>P=|A|<sup>2</sup></i> connecting total event amplitude with probability.</li><li><b>Coherent alternatives.</b> Alternatives retaining relative phase and sharing one complete final outcome.</li><li><b>Distinguishable alternatives.</b> Alternatives correlated with different physical records, whose complete-outcome probabilities add.</li><li><b>Cross term.</b> The phase-sensitive mixed term in the absolute square of an amplitude sum.</li><li><b>Relative phase.</b> The component-phase difference that can affect interference.</li><li><b>Global phase.</b> A common unit phase multiplying a whole state, with no observable effect.</li><li><b>Visibility.</b> Normalized contrast <i>(P<sub>max</sub>-P<sub>min</sub>)/(P<sub>max</sub>+P<sub>min</sub>)</i>.</li><li><b>Which-path record.</b> A degree of freedom correlated differently with alternative paths.</li><li><b>Decoherence.</b> Suppression of subsystem interference through entanglement with ignored degrees of freedom.</li><li><b>de Broglie wavelength.</b> Matter-wave wavelength <i>λ=h/p</i>.</li><li><b>Uncertainty.</b> The statistical spread of outcomes in a specified state.</li><li><b>Commutator.</b> The difference <i>[A,B]=AB-BA</i>, governing canonical uncertainty bounds.</li><li><b>Ensemble.</b> Repeated systems prepared by the same procedure.</li><li><b>Measurement basis.</b> The mutually exclusive outcome alternatives defined by an apparatus.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
