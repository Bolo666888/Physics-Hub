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
    "body": "<p>Prepare the system by the same procedure <span class=\"fl-inline\">\\mathcal P</span> and use the same measurement <span class=\"fl-inline\">\\mathcal M</span> each time. A particular trial gives a definite record <span class=\"fl-inline\">a</span>. Over many independent trials the relative frequencies approach stable probabilities. The rule <span class=\"fl-inline\">P(a)=|\\psi_a|^2</span> assigns these probabilities from a complex amplitude for each final record.</p><p>If the outcomes are exclusive and exhaustive, the sum of the probabilities is one. For unnormalized amplitudes <span class=\"fl-inline\">z_a</span> with at least one nonzero entry, a common normalization factor gives</p><span class=\"fl-display\">\\psi_a=\\frac{z_a}{\\sqrt{\\sum_b|z_b|^2}},\\qquad P(a)=\\frac{|z_a|^2}{\\sum_b |z_b|^2}.</span><p>A common phase <span class=\"fl-inline\">e^{i\\theta}</span> multiplies all the amplitudes without changing any probability. A relative phase can matter when a later measurement combines components. Rapidly varying phases can average out in coarse measurements, producing some familiar classical statistics. A precise unseen orbit would be an additional hypothesis.</p>",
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
   },
   {
    "heading": "Self-check · Normalize a source with losses",
    "kind": "check",
    "body": "<p>An apparatus predicts three distinct records with relative amplitudes <span class=\"fl-inline\">1+i</span>, <span class=\"fl-inline\">-2i</span> and <span class=\"fl-inline\">2</span> for upper, lower and lost. What fraction of launches click in the upper detector? What fraction of the detected events are upper clicks?</p>",
    "answer": "<p>Squared magnitudes give weights <span class=\"fl-inline\">2,4,4</span>, for a total of ten. The upper probability per launch is <span class=\"fl-inline\">2/10=1/5</span>. Only six of the ten weight units correspond to detection.</p><span class=\"fl-display\">P(\\text{upper}\\mid\\text{detected})=\\frac{2/10}{(2+4)/10}=\\frac13</span><p>The two answers describe the same source with different denominators. Removing the loss channel changes the probability question.</p>"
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
    "body": "<p>A source fires bullets one at a time toward two openings. Each detected bullet makes one localized impact and uses one definite route in this classical model. With both slits open, let <span class=\"fl-inline\">w_j</span> be the fraction of arrivals that took route <span class=\"fl-inline\">j</span>. Among these, let <span class=\"fl-inline\">q_j(x)</span> be the conditional density of the impact coordinate.</p><p>A narrow interval of width <span class=\"fl-inline\">dx</span> near <span class=\"fl-inline\">x</span> receives the fraction <span class=\"fl-inline\">q_j(x)\\,dx</span> of the bullets from route <span class=\"fl-inline\">j</span>. As a fraction of <b>all</b> arrivals the same contribution is <span class=\"fl-inline\">P_j(x)\\,dx=w_j q_j(x)\\,dx</span>.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">P_{12}(x)=P_1(x)+P_2(x)=w_1q_1(x)+w_2q_2(x),\\quad w_1+w_2=1</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Partition the event “a bullet arrives in interval <span class=\"fl-inline\">B</span>” according to the route. Even where both routes can send bullets to the same interval, the two sets of impacts are disjoint. Their probabilities add.</p><span class=\"fl-display\">\\Pr(B)=\\sum_{j=1}^2w_j\\int_B q_j(x)\\,dx.</span><p>A histogram measured with the other opening closed can stand in for <span class=\"fl-inline\">q_j</span> only if closing it leaves the distribution for route <span class=\"fl-inline\">j</span> unchanged. Normalize that histogram within the route, then multiply it by the route fraction for both openings together.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The impacts are discrete lumps and the accumulated histogram is a sum of two broad humps. Localization of individual events alone therefore does not distinguish classical bullets from electrons. The decisive question is whether the both-open distribution equals the sum of separately measured alternatives.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Every bin count is nonnegative. Integrating a single contribution over the whole screen gives <span class=\"fl-inline\">\\int P_j(x)\\,dx=w_j</span>, so the total integral is <span class=\"fl-inline\">w_1+w_2=1</span>. Conditioning on route 1 divides <span class=\"fl-inline\">P_1</span> by <span class=\"fl-inline\">w_1</span> and recovers <span class=\"fl-inline\">q_1</span>. If an opening is blocked, update the weights before predicting the new distribution.</p>",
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
    "body": "<p>Suppose the two one-slit histograms have each been divided by their own number of impacts. Adding them directly gives area two. The histogram of all arrivals, normalized once, must have area one. For <span class=\"fl-inline\">N</span> arrivals with both openings available the count near <span class=\"fl-inline\">x</span> is approximately</p><span class=\"fl-display\">Nw_1q_1(x)\\,dx+Nw_2q_2(x)\\,dx.</span><p>Dividing by <span class=\"fl-inline\">N</span> recovers the weighted sum. It can have two broad humps or a single merged peak, but changing a relative wave phase cannot alter this classical count.</p><p>Macroscopic projectiles also have a de Broglie wavelength <span class=\"fl-inline\">\\lambda=h/p</span>. Their large momenta make the angular spacing <span class=\"fl-inline\">\\lambda/d</span> for coherent alternatives separated by <span class=\"fl-inline\">d</span> extraordinarily small. Source coherence, slit tolerances, vibration and detector resolution all matter. Environmental collisions can also record the route. These effects explain the success of the classical calculation without requiring a sharp mass cutoff for wave behavior.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-01T-08-10.webp\" alt=\"Bullets Two Slit · S · localized impacts form the sum of two single-slit distributions\"></button><figcaption>Exclusive bullet paths generate an additive two-hump probability distribution.</figcaption></figure>",
    "heading": "Why the two curves add"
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
   },
   {
    "heading": "Self-check · Normalization after selection",
    "kind": "check",
    "body": "<p>A screen records 800 impacts, 200 via route 1 and 600 via route 2. A strip catches 40 impacts from each route. What are the two conditional fractions and the strip's share of the total? How would an equal average of the conditional fractions go wrong?</p>",
    "answer": "<p>The conditional fractions are <span class=\"fl-inline\">40/200=1/5</span> and <span class=\"fl-inline\">40/600=1/15</span>. Route 1 supplied one quarter of the arrivals, so</p><span class=\"fl-display\">\\Pr(\\text{strip})=\\frac14\\frac15+\\frac34\\frac1{15}=\\frac1{10}.</span><p>This agrees with <span class=\"fl-inline\">80/800</span>. An equal average gives <span class=\"fl-inline\">2/15</span> because it gives the less frequent route too much weight.</p>"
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
    "body": "<p>Write the contributions as <span class=\"fl-inline\">h_j=A_j e^{i\\theta_j}</span> with <span class=\"fl-inline\">A_j\\ge0</span>, and put <span class=\"fl-inline\">\\delta=\\theta_2-\\theta_1</span>. Multiply the total field by its complex conjugate. The two mixed products are conjugates, so they combine to give a real cosine term.</p><span class=\"fl-display\">I_{12}=A_1^2+A_2^2+2A_1A_2\\cos\\delta</span><p>The largest and smallest readings are <span class=\"fl-inline\">(A_1+A_2)^2</span> and <span class=\"fl-inline\">(A_1-A_2)^2</span>. For equal magnitudes <span class=\"fl-inline\">A</span> the half-angle identity gives</p><span class=\"fl-display\">I_{12}=2A^2(1+\\cos\\delta)=4A^2\\cos^2(\\delta/2).</span><p>A phase difference of <span class=\"fl-inline\">\\pi</span> gives a true zero only if the magnitudes match. In a lossless interferometer with fixed incident power, cancellation at one output is balanced by reinforcement elsewhere.</p>",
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
   },
   {
    "heading": "Self-check · Unequal waves or lost coherence?",
    "kind": "check",
    "body": "<p>For the same two contributions of amplitudes 3 and 2, scan the phase through a complete turn. What maximum, minimum and visibility <span class=\"fl-inline\">\\mathcal V=(I_{\\max}-I_{\\min})/(I_{\\max}+I_{\\min})</span> would perfect phase control give? Does a nonzero minimum prove that the waves have lost coherence?</p>",
    "answer": "<p>The two extrema are <span class=\"fl-inline\">(3+2)^2=25</span> and <span class=\"fl-inline\">(3-2)^2=1</span>. Therefore</p><span class=\"fl-display\">\\mathcal V=\\frac{25-1}{25+1}=\\frac{12}{13}.</span><p>The smaller wave cannot completely cancel the larger one. Unequal amplitudes alone account for this residual intensity, even with a fixed phase relation at each setting.</p>"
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
    "body": "<p>The inequality denotes the general failure of the sum rule across a pattern. Individual bins can still show equality when the cross term vanishes.</p><span class=\"fl-display\">P_{12}(x)=|\\phi _1(x)+\\phi _2(x)|^2\\ne P_1(x)+P_2(x),\\quad P_j=|\\phi _j|^2</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Compare counts per launched electron in the same detector bin. If closing one route leaves the other amplitude unchanged, its squared magnitude can be calibrated with that route alone. With both paths open and no distinguishing record,</p><span class=\"fl-display\">P_{12}=P_1+P_2+2\\sqrt{P_1P_2}\\cos\\delta,</span><p>where <span class=\"fl-inline\">\\delta</span> is the phase of the second contribution relative to the first. If the histograms have instead been normalized separately to unit total detected counts, restore their transmission fractions before this comparison.</p><p>Each electron gives a localized event. The cross term enters the probability for that event, so it persists when successive electrons pass through the apparatus far apart in time. This rules out collisions between successive electrons as the explanation for the fringes in the sparse-beam experiment.</p>",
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
   },
   {
    "heading": "Worked Example · Compare histograms on the same scale",
    "kind": "example",
    "body": "<p>Each of two runs launches 10,000 electrons. With slit 1 alone, 4,000 hit the screen and 10 percent of those land in a chosen bin. With slit 2 alone, 2,500 hit the screen and 4 percent of those land there. If the route amplitudes are unchanged on opening both slits, what range of bin counts is expected for 10,000 launches as the phase is varied?</p><p><b>Solution.</b> Restore the probability per launch before taking square roots.</p><span class=\"fl-display\">P_1=0.40(0.10)=0.040,\\qquad P_2=0.25(0.04)=0.010</span><span class=\"fl-display\">P_{12}=(0.20)^2+(0.10)^2+2(0.20)(0.10)\\cos\\delta</span><p>The extremes are <span class=\"fl-inline\">0.010</span> and <span class=\"fl-inline\">0.090</span>. The expected counts run from 100 to 900. These are means over repeated runs. A single observed count can fluctuate.</p>"
   },
   {
    "heading": "Self-check · A bin with 500 counts",
    "kind": "check",
    "body": "<p>In the same setup, suppose many runs give an average of 500 clicks per 10,000 launches at one setting. Can this result distinguish a stable phase of <span class=\"fl-inline\">\\pi/2</span> from a uniformly random phase?</p>",
    "answer": "<p>The one-path amplitudes have magnitudes <span class=\"fl-inline\">0.20</span> and <span class=\"fl-inline\">0.10</span>. With an added phase <span class=\"fl-inline\">\\alpha</span>, the bin probability averaged over many trials is</p><span class=\"fl-display\">\\langle P\\rangle=0.050+0.040\\langle\\cos(\\delta+\\alpha)\\rangle.</span><p>At <span class=\"fl-inline\">\\alpha=0</span> both preparations give <span class=\"fl-inline\">500</span> expected clicks per <span class=\"fl-inline\">10{,}000</span> launches. Add <span class=\"fl-inline\">\\alpha=\\pi/2</span>. A fixed initial phase of <span class=\"fl-inline\">\\pi/2</span> becomes <span class=\"fl-inline\">\\pi</span>, giving <span class=\"fl-inline\">0.010</span> or <span class=\"fl-inline\">100</span> expected clicks. A uniform phase distribution remains uniform and still predicts <span class=\"fl-inline\">500</span>. The second setting distinguishes the models.</p>"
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
    "body": "<p>Let <span class=\"fl-inline\">\\phi_j=a_j e^{i\\theta_j}</span> with <span class=\"fl-inline\">a_j\\ge0</span> be the electron amplitude for reaching one point via path <span class=\"fl-inline\">j</span>. A common phase cancels when the total amplitude is squared. The relative phase <span class=\"fl-inline\">\\delta=\\theta_2-\\theta_1</span> remains. In the far field, a path difference <span class=\"fl-inline\">\\Delta\\ell</span> contributes <span class=\"fl-inline\">2\\pi\\Delta\\ell/\\lambda</span>, with <span class=\"fl-inline\">\\lambda=h/p</span>.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">P=|a_1e^{i\\theta _1}+a_2e^{i\\theta _2}|^2=a_1^2+a_2^2+2a_1a_2\\cos \\delta ,\\quad\\delta =\\theta _2-\\theta _1</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>Multiply <span class=\"fl-inline\">\\phi_1+\\phi_2</span> by its complex conjugate. The two mixed terms are conjugates.</p><span class=\"fl-display\">\\phi_1^*\\phi_2+\\phi_2^*\\phi_1=2a_1a_2\\cos\\delta.</span><p>At fixed amplitudes the maximum and minimum are <span class=\"fl-inline\">(a_1+a_2)^2</span> and <span class=\"fl-inline\">(a_1-a_2)^2</span>. Their difference divided by their sum gives the visibility</p><span class=\"fl-display\">V=\\frac{P_{\\max}-P_{\\min}}{P_{\\max}+P_{\\min}}</span><span class=\"fl-display\">=\\frac{2a_1a_2}{a_1^2+a_2^2}.</span><p>For slit separation <span class=\"fl-inline\">d</span>, screen distance <span class=\"fl-inline\">L</span> and small transverse offset <span class=\"fl-inline\">x</span>, choose the sign of <span class=\"fl-inline\">x</span> so that <span class=\"fl-inline\">\\Delta\\ell\\simeq dx/L</span>. A change of one wavelength takes the relative phase through <span class=\"fl-inline\">2\\pi</span>. The fringe spacing is therefore <span class=\"fl-inline\">\\Delta x\\simeq\\lambda L/d</span> if the envelope changes slowly.</p>",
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
   },
   {
    "heading": "Worked example - Unequal beams at a dark fringe",
    "kind": "example",
    "body": "<p>Two paths in a coherent electron interferometer contribute single-path count rates of <span class=\"fl-inline\">900</span> and <span class=\"fl-inline\">100</span> per minute to one detector. Vary their relative phase without changing either transmission. What range of rates and what visibility should the detector show?</p><p><b>Solution.</b> The amplitudes scale as the square roots of the rates, giving magnitudes <span class=\"fl-inline\">30</span> and <span class=\"fl-inline\">10</span> in common units. At the two phase extremes,</p><span class=\"fl-display\">R_{\\max}=(30+10)^2=1600\\ \\mathrm{min}^{-1},</span><span class=\"fl-display\">R_{\\min}=(30-10)^2=400\\ \\mathrm{min}^{-1}.</span><p>The visibility is <span class=\"fl-inline\">1200/2000=0.60</span>. The minimum stays positive even with perfect coherence. Averaging over a complete phase cycle gives <span class=\"fl-inline\">1000</span> per minute, the sum of the single-path rates.</p>"
   },
   {
    "heading": "Self-check · Balancing the arms",
    "kind": "check",
    "body": "<p>A filter cuts the stronger path's count rate to one ninth of its previous value without disturbing phase coherence. What happens to the maximum rate and visibility?</p>",
    "answer": "<p>A rate transmission of <span class=\"fl-inline\">1/9</span> multiplies the amplitude by <span class=\"fl-inline\">1/3</span>. The stronger amplitude falls from <span class=\"fl-inline\">30</span> to <span class=\"fl-inline\">10</span> in the same units as the weaker one. In counts per minute the new extremes are</p><span class=\"fl-display\">R_{\\max}=(10+10)^2=400,\\qquad R_{\\min}=(10-10)^2=0.</span><p>The visibility is <span class=\"fl-inline\">(400-0)/(400+0)=1</span>. Balancing the beams makes a completely dark fringe possible even though the maximum rate is now one quarter of its original value.</p>"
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
    "body": "<p>At a fixed screen bin <span class=\"fl-inline\">x</span>, the two path contributions are vectors in the space of detector records. The detector states are normalized, and the screen probability is the squared length of the sum.</p><span class=\"fl-display\">P(x)=\\left\\|\\phi_1|D_1\\rangle+\\phi_2|D_2\\rangle\\right\\|^2</span><p>Put <span class=\"fl-inline\">\\langle D_1|D_2\\rangle=s e^{i\\alpha}</span> with <span class=\"fl-inline\">0\\le s\\le1</span>. If <span class=\"fl-inline\">\\delta</span> is the phase of <span class=\"fl-inline\">\\phi_2</span> relative to <span class=\"fl-inline\">\\phi_1</span>, the two mixed products combine to give</p><span class=\"fl-display\">P(x)=|\\phi_1|^2+|\\phi_2|^2+2s|\\phi_1||\\phi_2|\\cos(\\delta+\\alpha).</span><p>Equal detector states give the original pattern. A complex overlap can shift the phase as well as reduce the contrast. For equal path magnitudes the visibility is <span class=\"fl-inline\">s</span>. Orthogonal records have <span class=\"fl-inline\">s=0</span>, so their cross term vanishes even if no one reads them.</p>",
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
    "body": "<p>With sufficiently short-wavelength illumination a scattered photon can identify the electron’s slit. Dimming the lamp at fixed wavelength reduces the arrival rate of photons while leaving the energy <span class=\"fl-inline\">hc/\\lambda</span> of each photon unchanged.</p><p>Sort the electrons by a flash at slit 1, a flash at slit 2 or no detected flash. The first two subsets have distinguishable records. The third can contain both electrons that scattered no photon and electrons whose scattered photons were missed. An escaping photon can carry a path record even when the counter fails. Visibility in the retained sample depends on which physical alternatives remain coherent.</p><p>Changing wavelength has another effect. To resolve slits separated by <span class=\"fl-inline\">d</span>, the optical resolution must be at least that fine. For a wide collection angle this calls for a wavelength of order <span class=\"fl-inline\">d</span> or less. A photon momentum <span class=\"fl-inline\">h/\\lambda</span> can then give a transverse recoil comparable to a fringe spacing in momentum. Longer wavelengths reduce the resolving power, and the outgoing photon states from the two slits can overlap strongly.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-01T-20-14.webp\" alt=\"Which Path Detection · e · D · D · path information correlates the electron with a detector and removes cross terms\"></button><figcaption>Path-correlated record states control the interference cross term through their overlap.</figcaption></figure>",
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
    "answer": "<p>The projections on the two detector labels are <span class=\"fl-inline\">a(1+i)/\\sqrt2</span> and <span class=\"fl-inline\">a(1-i)/\\sqrt2</span>. Both factors <span class=\"fl-inline\">1\\pm i</span> have squared magnitude two, so</p><span class=\"fl-display\">P(x,+)=P(x,-)=\\frac{2|a|^2}{2}=|a|^2.</span><p>Ignoring the detector gives <span class=\"fl-inline\">2|a|^2</span>. Reading the original path labels gives the same sum <span class=\"fl-inline\">|a|^2+|ia|^2</span>. The screen alone cannot identify the detector basis. Comparing the records across bins can reveal their correlations.</p>"
   },
   {
    "heading": "Worked Example · What is hidden among the missing flashes?",
    "kind": "example",
    "body": "<p>Of 1000 electrons in a balanced interferometer, suppose 400 scatter photons that perfectly identify a path. The photon counter sees 75 percent of those records. Assume the other 600 electrons retain perfect coherence and both subsets have the same mean intensity envelope. What fringe visibility should the no-flash sample have?</p><p><b>Solution.</b> There are 300 counted flashes and 100 missed photons. Sorting leaves 700 electrons, 600 coherent and 100 marked. In units of the common mean intensity per electron,</p><span class=\"fl-display\">I_{\\rm no\\ flash}(\\delta)=600(1+\\cos\\delta)+100.</span><span class=\"fl-display\">\\mathcal V=\\frac{1300-100}{1300+100}=\\frac67\\simeq0.857</span><p>With all electrons retained the visibility would be <span class=\"fl-inline\">600/1000=0.60</span>. Selection improves contrast here because it removes some of the marked events. The missed photons still suppress interference.</p>"
   },
   {
    "heading": "Self-check · Turn off the photon counter",
    "kind": "check",
    "body": "<p>If the counter efficiency falls to zero with the lamp unchanged, what is the visibility in the no-flash subset? Compare with turning off the lamp and removing the path-marking interaction altogether.</p>",
    "answer": "<p>At zero efficiency every electron goes into the no-flash subset. The 400 scattered photons still distinguish the two routes, so the visibility is <span class=\"fl-inline\">0.60</span>. With the lamp off, no path-marking photon is produced and visibility reaches one under the other ideal assumptions. The electronic log is blank in both cases.</p>"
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
    "body": "<p>Insert a complete set of intermediate states <span class=\"fl-inline\">|j\\rangle</span> between preparation <span class=\"fl-inline\">|i\\rangle</span> and the final outcome <span class=\"fl-inline\">|f\\rangle</span>. If <span class=\"fl-inline\">U_1</span> and <span class=\"fl-inline\">U_2</span> describe two stages of propagation, the amplitude for one chain is</p><span class=\"fl-display\">a_j=\\langle f|U_2|j\\rangle\\langle j|U_1|i\\rangle.</span><p>When all paths leave the apparatus in the same state, the identity <span class=\"fl-inline\">\\sum_j|j\\rangle\\langle j|=I</span> gives <span class=\"fl-inline\">\\sum_j a_j=\\langle f|U_2U_1|i\\rangle</span>. Square this sum for the probability.</p><p>Suppose instead that each history belongs to a group <span class=\"fl-inline\">G_r</span> leaving a common record <span class=\"fl-inline\">|r\\rangle</span>, with different records mutually orthogonal. Taking the squared norm and using <span class=\"fl-inline\">\\langle r|s\\rangle=0</span> for <span class=\"fl-inline\">r\\ne s</span> gives</p><span class=\"fl-display\">P(f)=\\sum_r\\left|\\sum_{j\\in G_r} a_j\\right|^2.</span><p>One group gives fully coherent addition. A separate record for every path gives <span class=\"fl-inline\">\\sum_j|a_j|^2</span>. When records are neither identical nor orthogonal, keep their actual overlaps.</p>",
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
   },
   {
    "heading": "Self-check · Move just one history to a new group",
    "kind": "check",
    "body": "<p>In a redesigned version of the three-history example the amplitudes are <span class=\"fl-inline\">0.30</span>, <span class=\"fl-inline\">-0.20</span> and <span class=\"fl-inline\">0.40</span>, all real. The first and third leave the same record, while the second leaves an orthogonal one. Find the probability and compare it with the case where all records coincide.</p>",
    "answer": "<p>Combine the first and third amplitudes before squaring. The second contributes a probability on its own.</p><span class=\"fl-display\">P=|0.30+0.40|^2+|-0.20|^2=0.53</span><p>With one common record the result is <span class=\"fl-inline\">|0.30-0.20+0.40|^2=0.25</span>. Distinguishing the second history removes a destructive cross term of <span class=\"fl-inline\">-0.28</span>. Distinguishable records can therefore increase the count in a particular bin.</p>"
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
    "body": "<p>In one Cartesian direction a packet combines many spatial frequencies. Its momentum spread is <span class=\"fl-inline\">\\Delta p_x=\\hbar\\Delta k_x</span>. Here <span class=\"fl-inline\">\\Delta</span> denotes a standard deviation. To connect the Fourier description with the uncertainty bound, consider a normalized state with finite position and momentum variances.</p>",
    "heading": "Preparation, assumptions, and notation"
   },
   {
    "body": "<span class=\"fl-display\">\\Delta x\\Delta p_x\\ge\\frac\\hbar 2,\\quad[x,p_x]=i\\hbar ,\\quad p_x=\\hbar  k_x</span>",
    "heading": "Central relation"
   },
   {
    "body": "<p>A single wave number extends over all space. Localizing a packet requires a spread of wave numbers. To find the exact bound, subtract the mean from each operator and apply it to the state.</p><span class=\"fl-display\">|u\\rangle=(x-\\langle x\\rangle)|\\psi\\rangle,</span><span class=\"fl-display\">|v\\rangle=(p_x-\\langle p_x\\rangle)|\\psi\\rangle.</span><p>The lengths of these two vectors are <span class=\"fl-inline\">\\Delta x</span> and <span class=\"fl-inline\">\\Delta p_x</span>. In the difference <span class=\"fl-inline\">\\langle u|v\\rangle-\\langle v|u\\rangle</span>, the mean terms cancel. The remainder is the expectation of the commutator.</p><span class=\"fl-display\">2i\\,\\operatorname{Im}\\langle u|v\\rangle=i\\hbar.</span><p>By Cauchy–Schwarz the product of the lengths bounds the magnitude of the inner product, which in turn bounds its imaginary part.</p><span class=\"fl-display\">\\Delta x\\,\\Delta p_x\\ge|\\langle u|v\\rangle|</span><span class=\"fl-display\">\\ge|\\operatorname{Im}\\langle u|v\\rangle|=\\hbar/2.</span><p>A slit of width <span class=\"fl-inline\">a</span> gives a related scale estimate. Its first diffraction minimum occurs at <span class=\"fl-inline\">\\sin\\theta\\simeq\\lambda/a</span>, so the transverse momentum scale is <span class=\"fl-inline\">p\\lambda/a=h/a</span>. This is the width scale of the central peak. The long tails of the ideal sharp slit actually give an infinite momentum variance.</p>",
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
    "body": "<p>Mount the slit plate on rollers so it can move transversely. An electron deflected by a slit imparts the opposite momentum change to the plate. Distinguishing two possible impulses requires an initial plate momentum distribution narrow enough to resolve their separation <span class=\"fl-inline\">\\delta P</span>. The plate itself obeys <span class=\"fl-inline\">\\Delta X\\,\\Delta P\\ge\\hbar/2</span>.</p><p>To see how the electron pattern responds, let <span class=\"fl-inline\">\\chi(X)</span> be the initial wave function of the plate. A kick <span class=\"fl-inline\">P_j</span> multiplies it by <span class=\"fl-inline\">e^{iP_jX/\\hbar}</span>. The interference term in the electron distribution contains the overlap of the two possible final plate states.</p><span class=\"fl-display\">\\langle\\chi_1|\\chi_2\\rangle</span><span class=\"fl-display\">=\\int |\\chi(X)|^2 e^{i\\delta P X/\\hbar}\\,dX,</span><p>where <span class=\"fl-inline\">\\delta P=P_2-P_1</span>. A plate localized on a scale small compared with <span class=\"fl-inline\">\\hbar/|\\delta P|</span> gives nearly the same phase throughout the integral. Its recoil momentum is then too uncertain to resolve the two paths. If the final momentum distributions are disjoint, the overlap vanishes. This happens whether or not anyone reads the plate momentum.</p><p>For intermediate preparations it is the overlap that determines the surviving interference. Position spread alone need not specify the whole distribution.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-01T-26-14.webp\" alt=\"Uncertainty Tradeoff · narrower position preparation produces a wider momentum spread\"></button><figcaption>Narrow position localization broadens transverse momentum through Fourier diffraction.</figcaption></figure>",
    "heading": "Recoil of a movable slit plate"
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
   },
   {
    "heading": "Self-check · Partial path information",
    "kind": "check",
    "body": "<p>For two equally strong paths, a Gaussian plate position distribution of standard deviation <span class=\"fl-inline\">\\sigma</span> gives visibility <span class=\"fl-inline\">V=\\exp[-(\\delta P\\,\\sigma/\\hbar)^2/2]</span>. If one preparation has <span class=\"fl-inline\">V=1/2</span>, what is the visibility after doubling <span class=\"fl-inline\">\\sigma</span> at fixed kick separation?</p>",
    "answer": "<p>The Gaussian exponent contains <span class=\"fl-inline\">\\sigma^2</span>. At fixed kick separation, doubling the width multiplies the exponent by four. Hence</p><span class=\"fl-display\">V(2\\sigma)=\\big[V(\\sigma)\\big]^4=\\left(\\tfrac12\\right)^4=\\frac1{16}.</span><p>The same kick difference now produces a wider spread of relative phases. For a minimum-uncertainty packet the initial momentum spread also halves, making the two kicks easier to distinguish.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 28,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Of the bullets transmitted by two openings, 40% pass through slit 1 and 60% through slit 2. Their conditional landing densities are <span class=\"fl-inline\">q_1(x)</span> and <span class=\"fl-inline\">q_2(x)</span>. Find the total density.</p><p><b>Solution.</b> A hit in a strip of width <span class=\"fl-inline\">dx</span> must arrive by exactly one slit. Multiply each conditional strip probability by its slit fraction, then add the two disjoint events.</p><span class=\"fl-display\">P_{12}(x)\\,dx=0.40q_1(x)\\,dx+0.60q_2(x)\\,dx.</span><p>Each conditional density integrates to one, so <span class=\"fl-inline\">\\int P_{12}(x)\\,dx=0.40+0.60=1</span>. Even where the curves overlap, each bullet contributes to just one term.</p><p><b>Check.</b> Block slit 2 without disturbing slit 1. Per original shot the surviving density is <span class=\"fl-inline\">0.40q_1</span>. Among survivors alone it is <span class=\"fl-inline\">q_1</span>. A change in airflow that alters <span class=\"fl-inline\">q_1</span> would spoil the comparison of one-slit and two-slit runs even for classical bullets.</p>",
    "heading": "Worked Example 1 - Classical two-slit counting",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two openings contribute equal field amplitudes <span class=\"fl-inline\">Ae^{i\\theta_1}</span> and <span class=\"fl-inline\">Ae^{i\\theta_2}</span>. Find the intensity relative to one opening.</p><p><b>Solution.</b> Set <span class=\"fl-inline\">\\delta=\\theta_2-\\theta_1</span> and factor <span class=\"fl-inline\">Ae^{i\\theta_1}</span> out of the sum. Its squared modulus is the one-slit intensity <span class=\"fl-inline\">I_1=|A|^2</span>.</p><span class=\"fl-display\">\\begin{aligned}\\frac{I_{12}}{I_1}&amp;=|1+e^{i\\delta}|^2\\\\&amp;=(1+e^{i\\delta})(1+e^{-i\\delta})\\\\&amp;=2+2\\cos\\delta=4\\cos^2(\\delta/2).\\end{aligned}</span><p><b>Check.</b> The ratio runs from zero at <span class=\"fl-inline\">\\delta=\\pi</span> to four at <span class=\"fl-inline\">\\delta=0</span>. The extra intensity in bright fringes comes at the expense of dark regions. Adding a common phase to both waves leaves <span class=\"fl-inline\">\\delta</span> unchanged.</p><p><b>Extension.</b> If the relative phase samples a full cycle uniformly during one exposure, <span class=\"fl-inline\">\\langle\\cos\\delta\\rangle=0</span>. The average ratio is two, the sum of the two one-slit intensities in units of <span class=\"fl-inline\">I_1</span>.</p>",
    "heading": "Worked Example 2 - Equal wave amplitudes",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At a screen region the electron amplitude magnitudes obey <span class=\"fl-inline\">a_2/a_1=1/2</span>. Find the ideal fringe visibility.</p><p><b>Solution.</b> Vary only the relative phase. At zero and <span class=\"fl-inline\">\\pi</span> the amplitudes line up and oppose each other, respectively. In units of <span class=\"fl-inline\">a_1^2</span> the extrema are</p><span class=\"fl-display\">P_{\\max}/a_1^2=(1+1/2)^2=9/4,\\qquad P_{\\min}/a_1^2=(1-1/2)^2=1/4.</span><span class=\"fl-display\">V=\\frac{P_{\\max}-P_{\\min}}{P_{\\max}+P_{\\min}}=\\frac{9-1}{9+1}=0.80.</span><p>The weaker amplitude cannot cancel the stronger one completely. Scaling both by the same factor cancels from the ratio.</p><p><b>Check.</b> In general <span class=\"fl-inline\">V=2r/(1+r^2)</span> with <span class=\"fl-inline\">r=a_2/a_1</span>. It reaches one at balance and vanishes when either path is lost. Background counts, phase averaging, path records or blur can lower the observed value below 0.80.</p>",
    "heading": "Worked Example 3 - Unequal electron paths and visibility",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Electrons of wavelength <span class=\"fl-inline\">50\\,\\mathrm{pm}</span> pass through slits <span class=\"fl-inline\">2.0\\,\\mu\\mathrm m</span> apart. Estimate the fringe spacing on a screen <span class=\"fl-inline\">1.5\\,\\mathrm m</span> away.</p><p><b>Solution.</b> Near the axis the path difference is <span class=\"fl-inline\">d\\sin\\theta\\simeq dx/L</span>. From one bright fringe to the next this increases by <span class=\"fl-inline\">\\lambda</span>, so</p><span class=\"fl-display\">\\Delta x\\simeq\\frac{\\lambda L}{d}=\\frac{(50\\times10^{-12})(1.5)}{2.0\\times10^{-6}}\\,\\mathrm m=37.5\\,\\mu\\mathrm m.</span><p><b>Check.</b> The angular spacing is just <span class=\"fl-inline\">2.5\\times10^{-5}</span> radians, consistent with the small-angle step. The accumulated hits will resolve the <span class=\"fl-inline\">38\\,\\mu\\mathrm m</span> spacing only if the detector has sufficient spatial resolution.</p><p><b>Extension.</b> Since <span class=\"fl-inline\">\\lambda=h/p</span>, doubling the momentum halves the spacing to about <span class=\"fl-inline\">19\\,\\mu\\mathrm m</span> at fixed geometry.</p>",
    "heading": "Worked Example 4 - Fringe spacing for electrons",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Equal path amplitudes correlate with normalized detector states of real overlap <span class=\"fl-inline\">\\langle D_1|D_2\\rangle=0.30</span>. Find the ideal visibility.</p><p><b>Solution.</b> At one position write the detector vector as <span class=\"fl-inline\">a(|D_1\\rangle+e^{i\\delta}|D_2\\rangle)</span>. Its squared norm gives the count density when the record is ignored.</p><span class=\"fl-display\">P=2|a|^2\\left[1+\\operatorname{Re}\\big(e^{i\\delta}\\langle D_1|D_2\\rangle\\big)\\right].</span><p>In units of <span class=\"fl-inline\">2|a|^2</span> the extrema are <span class=\"fl-inline\">1+0.30</span> and <span class=\"fl-inline\">1-0.30</span>, so</p><span class=\"fl-display\">V=\\frac{1.30-0.70}{1.30+0.70}=0.30.</span><p><b>Extension.</b> For overlap <span class=\"fl-inline\">re^{i\\alpha}</span> the oscillating part is <span class=\"fl-inline\">r\\cos(\\delta+\\alpha)</span>. Its phase shifts the pattern and <span class=\"fl-inline\">V=r</span>. Orthogonal records erase the modulation, while identical records give unit visibility.</p>",
    "heading": "Worked Example 5 - Partial which-path record",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A detector records 12,000 electrons. The beam is so sparse that two electrons are almost never present together, yet the histogram shows fringes. What does the low rate rule out?</p><p><b>Solution.</b> A pattern that persists at negligible simultaneous occupancy cannot require frequent collisions between electrons in flight. Each trial has both slit amplitudes available. For a screen bin <span class=\"fl-inline\">B</span> the expected count is</p><span class=\"fl-display\">\\langle N_B\\rangle=12000\\int_B|\\phi_1(x)+\\phi_2(x)|^2\\,dx,</span><p>where the density is normalized over detected events. A bin carrying 1% of the probability therefore gets about 120 localized hits. The histogram gives no unique slit label for any one of them.</p><p><b>Check.</b> Halving the rate doubles the time needed to reach 12,000 hits. The expected fractions stay fixed if the preparation and geometry remain stable. Slow phase drift over the longer exposure can reduce the contrast.</p>",
    "heading": "Worked Example 6 - Why one electron at a time is decisive",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A path state has amplitudes <span class=\"fl-inline\">(1,i)/\\sqrt2</span>. Compare a common phase with a factor <span class=\"fl-inline\">e^{i\\pi/3}</span> applied only to the second path.</p><p><b>Solution.</b> A common factor <span class=\"fl-inline\">e^{i\\chi}</span> multiplies every output amplitude by the same unit complex number. To detect the relative phase <span class=\"fl-inline\">\\delta</span>, use a balanced recombiner whose plus port projects onto <span class=\"fl-inline\">(1,1)/\\sqrt2</span>.</p><span class=\"fl-display\">P_+=\\left|\\frac{1+e^{i\\delta}}{2}\\right|^2=\\frac{1+\\cos\\delta}{2}.</span><p>Initially <span class=\"fl-inline\">\\delta=\\pi/2</span>, giving <span class=\"fl-inline\">P_+=1/2</span>. The second-path plate changes it to <span class=\"fl-inline\">5\\pi/6</span>, giving <span class=\"fl-inline\">P_+=(2-\\sqrt3)/4\\simeq0.067</span>. The other port takes the remaining probability.</p><p><b>Check.</b> Direct path probabilities stay at <span class=\"fl-inline\">1/2</span> in both cases. A relative phase uniformly randomized between trials makes <span class=\"fl-inline\">\\langle P_+\\rangle=1/2</span> for every fixed plate setting.</p>",
    "heading": "Worked Example 7 - Global phase versus relative phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> The amplitudes <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">2i</span> correspond to two exhaustive orthogonal outcomes. Normalize the state and find the probabilities.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">|\\psi\\rangle=C(|1\\rangle+2i|2\\rangle)</span>. Orthogonality kills both mixed inner products, so</p><span class=\"fl-display\">1=|C|^2(1+|2i|^2)=5|C|^2.</span><p>Choose <span class=\"fl-inline\">C=1/\\sqrt5</span>. Squaring the normalized components gives <span class=\"fl-inline\">P_1=1/5</span> and <span class=\"fl-inline\">P_2=4/5</span>, which sum to one.</p><p><b>Extension.</b> For normalized but overlapping vectors with <span class=\"fl-inline\">s=\\langle1|2\\rangle</span>, the unscaled norm squared would be <span class=\"fl-inline\">5+2\\operatorname{Re}(2is)</span>. The relative phase can then affect normalization. Those vectors cannot serve as distinct outcomes of an orthogonal projection measurement.</p>",
    "heading": "Worked Example 8 - Normalize two amplitudes",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An electron has a transverse position spread <span class=\"fl-inline\">\\Delta x=20\\,\\mathrm{nm}</span>. Find the least possible momentum spread.</p><p><b>Solution.</b> The position and momentum standard deviations obey <span class=\"fl-inline\">\\Delta x\\,\\Delta p_x\\ge\\hbar/2</span>. Converting nanometers to meters gives</p><span class=\"fl-display\">\\Delta p_x\\ge\\frac{1.055\\times10^{-34}\\,\\mathrm{J\\,s}}{2(20\\times10^{-9}\\,\\mathrm m)}\\simeq2.6\\times10^{-27}\\,\\mathrm{kg\\,m/s}.</span><p><b>Check.</b> Dividing action by length gives momentum. Halving the spatial spread doubles the lower bound, broadening the minimum far-field spread at fixed longitudinal momentum. A suitable Gaussian attains equality. A hard slit width alone specifies neither the standard deviation nor saturation of this bound.</p>",
    "heading": "Worked Example 9 - Uncertainty estimate through a slit",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two paths have screen amplitudes <span class=\"fl-inline\">\\phi_1,\\phi_2</span> and write orthogonal detector records. Derive the probability at <span class=\"fl-inline\">x</span> if the record is ignored.</p><p><b>Solution.</b> Keep both normalized record states in the amplitude at <span class=\"fl-inline\">x</span>. Expand the squared norm before tracing out the record.</p><span class=\"fl-display\">\\begin{aligned}P(x)&amp;=\\|\\phi_1|D_1\\rangle+\\phi_2|D_2\\rangle\\|^2\\\\&amp;=|\\phi_1|^2+|\\phi_2|^2+2\\operatorname{Re}(\\phi_1^*\\phi_2\\langle D_1|D_2\\rangle).\\end{aligned}</span><p>Orthogonality makes the last term vanish. Identical records would instead give <span class=\"fl-inline\">|\\phi_1+\\phi_2|^2</span>.</p><p><b>Extension.</b> Sort the orthogonal records in the basis <span class=\"fl-inline\">(|D_1\\rangle\\pm|D_2\\rangle)/\\sqrt2</span>. The joint count densities are</p><span class=\"fl-display\">P(x,\\pm)=\\tfrac12|\\phi_1\\pm\\phi_2|^2.</span><p>The two subsets can show complementary fringes. Adding them cancels the cross terms and recovers the unsorted result.</p>",
    "heading": "Worked Example 10 - Distinguishable alternatives add probabilities",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why do localized electron clicks not prove classical paths?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Each detection is local, but a path claim concerns the whole distribution. At a dark fringe two nonzero amplitudes <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">-a</span> give <span class=\"fl-inline\">|a-a|^2=0</span>. An unchanged mixture of exclusive paths would give <span class=\"fl-inline\">2|a|^2</span> there.</p>"
   },
   {
    "body": "<p><b>Question.</b> When may probabilities be added instead of amplitudes?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Sum probabilities for mutually exclusive recorded outcomes. If the complete alternatives end in orthogonal states <span class=\"fl-inline\">|D_1\\rangle</span> and <span class=\"fl-inline\">|D_2\\rangle</span>, their cross term contains <span class=\"fl-inline\">\\langle D_1|D_2\\rangle=0</span>. Paths that lead coherently to the same complete outcome must first be added as amplitudes.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can opening a second coherent path reduce probability at a screen point?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. A second amplitude <span class=\"fl-inline\">-a/2</span> reduces the local probability from <span class=\"fl-inline\">|a|^2</span> to <span class=\"fl-inline\">|a-a/2|^2=|a|^2/4</span>. The missing probability appears at other outputs in a lossless setup.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is observable about phase?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Only phase differences can shift the fringes. Multiplying both amplitudes by <span class=\"fl-inline\">e^{i\\chi}</span> leaves <span class=\"fl-inline\">|e^{i\\chi}(a+b)|^2=|a+b|^2</span>. Multiplying just one can turn a maximum into a minimum.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does an unread which-path record matter?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. The unobserved detector is still part of the final state. Orthogonal records give <span class=\"fl-inline\">\\langle D_1|D_2\\rangle=0</span> and hence zero interference in the unsorted screen data, even if no one reads them.</p>"
   },
   {
    "body": "<p><b>Question.</b> What do <span class=\"fl-inline\">\\Delta x</span> and <span class=\"fl-inline\">\\Delta p_x</span> describe?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> They are standard deviations for repeated preparations of the same state. For example, <span class=\"fl-inline\">\\Delta x=\\sqrt{\\langle x^2\\rangle-\\langle x\\rangle^2}</span>. Even a perfectly calibrated instrument can record different results from trial to trial.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does lower source intensity not remove single-electron fringes?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Lowering the flux changes the waiting time between clicks. With unchanged preparation, the fraction of trials reaching a bin still approaches the same probability. At fixed exposure time fewer counts make that fraction noisier.</p>"
   },
   {
    "body": "<p><b>Question.</b> How is a classical-looking limit obtained here?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Average the term <span class=\"fl-inline\">2|a_1a_2|\\cos\\delta</span> over many fringe periods in a broad pixel, or over a uniformly fluctuating phase. The average vanishes and the two intensities add. Orthogonal environmental records give the same sum even with a fine detector.</p>"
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
    "body": "<ul><li><b>1-1 Atomic mechanics:</b> <span class=\"fl-inline\">P(a\\mid P,M)=|\\psi_a|^2</span>, <span class=\"fl-inline\">\\sum_aP(a\\mid P,M)=1</span>.</li><li><b>1-2 An experiment with bullets:</b> <span class=\"fl-inline\">P_{12}(x)=P_1(x)+P_2(x)</span>, <span class=\"fl-inline\">P_j(x)=w_jq_j(x)</span>, <span class=\"fl-inline\">w_1+w_2=1</span>.</li><li><b>1-3 An experiment with waves:</b> <span class=\"fl-inline\">h_{12}=h_1+h_2</span>, <span class=\"fl-inline\">I_{12}=|h_{12}|^2</span>, <span class=\"fl-inline\">I_{12}=I_1+I_2+2\\operatorname{Re}(h_1^*h_2)</span>.</li><li><b>1-4 An experiment with electrons:</b> <span class=\"fl-inline\">P_{12}(x)=|\\phi_1(x)+\\phi_2(x)|^2</span>, <span class=\"fl-inline\">P_j(x)=|\\phi_j(x)|^2</span>. The cross term can make <span class=\"fl-inline\">P_{12}</span> differ from <span class=\"fl-inline\">P_1+P_2</span>.</li><li><b>1-5 The interference of electron waves:</b> <span class=\"fl-inline\">P=|a_1e^{i\\theta_1}+a_2e^{i\\theta_2}|^2</span>, <span class=\"fl-inline\">P=a_1^2+a_2^2+2a_1a_2\\cos\\delta</span> with <span class=\"fl-inline\">a_j\\ge0</span> and <span class=\"fl-inline\">\\delta=\\theta_2-\\theta_1</span>.</li><li><b>1-6 Watching the electrons:</b> At <span class=\"fl-inline\">x</span> the detector amplitude is <span class=\"fl-inline\">\\langle x|\\Psi\\rangle=\\phi_1|D_1\\rangle+\\phi_2|D_2\\rangle</span>. For normalized records <span class=\"fl-inline\">P(x)=|\\phi_1|^2+|\\phi_2|^2</span> plus <span class=\"fl-inline\">2\\operatorname{Re}(\\phi_1^*\\phi_2\\langle D_1|D_2\\rangle)</span>.</li><li><b>1-7 First principles of quantum mechanics:</b> <span class=\"fl-inline\">P(f)=|A_f|^2</span>, <span class=\"fl-inline\">A_f=\\sum_j A(f\\leftarrow j)A(j\\leftarrow i)</span>.</li><li><b>1-8 The uncertainty principle:</b> <span class=\"fl-inline\">\\Delta x\\,\\Delta p_x\\ge\\hbar/2</span>, <span class=\"fl-inline\">[x,p_x]=i\\hbar</span>, <span class=\"fl-inline\">p_x=\\hbar k_x</span>.</li></ul>",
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
