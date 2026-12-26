Feynman.add('1-37', 'lessons', [
 {
  "id": "1",
  "title": "Atomic mechanics",
  "page": 5,
  "groups": [
   {
    "body": "<p>Classical mechanics pictures localized particles with trajectories. Classical wave theory pictures distributed fields whose amplitudes can superpose. Atomic objects fit neither picture as a complete description. Electrons are detected in localized, equal-charge events, yet their distributions show interference. Light propagates and interferes as an electromagnetic field, yet exchanges energy and momentum in photon events. Neutrons, atoms, and larger molecules can also interfere when coherent alternatives are maintained.</p><p>The phrase wave-particle duality is useful only if unpacked. It does not mean an electron is secretly a tiny ball on Monday and a water wave on Tuesday. The durable formulation is:</p><ul><li>detection outcomes are discrete events in the relevant apparatus;</li><li>the theory assigns complex amplitudes to alternatives;</li><li>probabilities are absolute squares of total amplitudes; and</li><li>experimental records determine which alternatives are distinguishable.</li></ul><p>Quantum mechanics therefore predicts probability distributions, not generally the exact outcome of a single repetition. Repeating the same preparation reveals stable frequencies. The unpredictability is not repaired by calling the object a classical wave packet or a classical particle with an unknown bounce.</p>",
    "heading": "Why classical categories fail",
    "major": true
   },
   {
    "body": "<p>An event must be specified by preparation and outcome: electron emitted in a defined beam, apparatus set in a defined configuration, detector bin <i>x</i> fires, and any path marker ends in a declared state. Changing what the apparatus can record changes the event. Statements such as the electron went through slit 1 are meaningful predictions only when the experimental context contains a corresponding record or when a theory supplies a carefully defined unmeasured property.</p>",
    "heading": "An operational attitude",
    "major": true
   },
   {
    "body": "<p>In four equal runs a detector bin records 98, 105, 101 and 96 electrons out of <i>1000</i> each. Individual arrivals were irregular, but the combined relative frequency is</p><span class=\"fl-display\">\\hat P=\\frac{98+105+101+96}{4000}=0.100</span><p>Quantum mechanics aims to predict that repeatable probability while accepting that the next individual click is not determined by the basic state description.</p>",
    "heading": "Worked Example 1 - Stable probability from unpredictable events",
    "kind": "example"
   },
   {
    "body": "<p>For each electron assign a variable <span class=\"fl-inline\">X</span> equal to one when it lands in the bin and zero otherwise. With bin probability <span class=\"fl-inline\">p</span>, both the average of <span class=\"fl-inline\">X</span> and the average of <span class=\"fl-inline\">X^2</span> are <span class=\"fl-inline\">p</span>. The variance of a single trial is therefore <span class=\"fl-inline\">p-p^2</span>.</p><p>For <span class=\"fl-inline\">N</span> independent trials the count variances add. Dividing the count by <span class=\"fl-inline\">N</span> to form the observed fraction divides its variance by <span class=\"fl-inline\">N^2</span>.</p><span class=\"fl-display\">\\sigma_{\\hat p}=\\sqrt{\\frac{p(1-p)}{N}}.</span><p>Using <span class=\"fl-inline\">p=0.10</span> as an estimate gives about <span class=\"fl-inline\">0.0095</span> for one run and <span class=\"fl-inline\">0.0047</span> for four combined. Four times as much data halves this sampling uncertainty. A persistent change much larger than that deserves an apparatus check.</p>",
    "heading": "How stable should the frequency be?"
   },
   {
    "body": "<p>A model predicts that each of <span class=\"fl-inline\">1000</span> independent electrons lands in one detector bin with probability <span class=\"fl-inline\">0.10</span>. A run gives <span class=\"fl-inline\">105</span> counts. Does the departure from <span class=\"fl-inline\">100</span> imply a poorly built apparatus?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>The binomial count has mean <span class=\"fl-inline\">Np=100</span> and standard deviation</p><span class=\"fl-display\">\\sigma=\\sqrt{Np(1-p)}=\\sqrt{90}\\approx9.49.</span><p>A count of <span class=\"fl-inline\">105</span> is only <span class=\"fl-inline\">5/9.49\\approx0.53</span> standard deviations above the mean. Such a fluctuation is quite compatible with the model. Test calibration by repeating the preparation and comparing the distribution over many runs and settings. Even ideal measurements can have uncertain individual outcomes.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "An experiment with bullets",
  "page": 6,
  "groups": [
   {
    "body": "<p>Imagine a source spraying indestructible bullets toward a barrier with two openings and a movable collecting box at a backstop. A bullet arrives whole. At sufficiently low firing rate the detector records zero or one bullet at a time, and changing source rate changes the frequency of arrivals, not the size of a bullet.</p><p>Let <i>P<sub>1</sub>(x)</i> be the probability density with only opening 1 available and <i>P<sub>2</sub>(x)</i> with only opening 2. With both openings available, every detected bullet can in principle be classified by a mutually exclusive route. Under the idealization that opening the other hole does not change the conditional distribution for a route, the law of total probability gives</p><span class=\"fl-display\">P_{12}(x)=P_1(x)+P_2(x)</span><p>If <i>P<sub>1</sub></i> and <i>P<sub>2</sub></i> are defined conditional on passage and separately normalized to one, weighting by route probabilities is required. The lecture's curves absorb source and route weights into their definitions. Always inspect normalization before adding curves.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-37T-06-15.webp\" alt=\"Independent bullets make two bands, not interference fringes · two slits screen · two broad bands\"></button><figcaption>Whole bullets take exclusive routes; the both-open histogram is the pointwise sum of weighted one-hole histograms.</figcaption></figure>",
    "heading": "Lumps and exclusive routes",
    "major": true
   },
   {
    "body": "<p>If <span class=\"fl-inline\">N_i</span> of the <span class=\"fl-inline\">N_{\\rm tot}</span> accepted events fall in bin <span class=\"fl-inline\">i</span>, its estimated probability is <span class=\"fl-inline\">N_i/N_{\\rm tot}</span>. Divide by the bin width <span class=\"fl-inline\">\\Delta x</span> for a density estimate,</p><span class=\"fl-display\">\\hat p(x_i)=\\frac{N_i}{N_{\\mathrm{tot}}\\Delta x}</span><p>For bins that partition all accepted events, <span class=\"fl-inline\">\\sum_i\\hat p(x_i)\\Delta x=1</span> exactly. The histogram still fluctuates from run to run. For independent rare arrivals the standard deviation of a large count is about <span class=\"fl-inline\">\\sqrt{N_i}</span>, so the estimated relative counting uncertainty is <span class=\"fl-inline\">1/\\sqrt{N_i}</span>.</p>",
    "heading": "Counting and normalization",
    "major": true
   },
   {
    "body": "<p>Suppose <span class=\"fl-inline\">60\\%</span> of transmitted bullets use hole 1 and <span class=\"fl-inline\">40\\%</span> use hole 2. In one detector bin the conditional probabilities are <span class=\"fl-inline\">p(x|1)=0.08</span> and <span class=\"fl-inline\">p(x|2)=0.03</span>. For a sample of <span class=\"fl-inline\">1000</span> transmitted bullets, expect <span class=\"fl-inline\">600</span> in route 1 and <span class=\"fl-inline\">400</span> in route 2. Their expected contributions to the chosen bin are <span class=\"fl-inline\">48</span> and <span class=\"fl-inline\">12</span>.</p><span class=\"fl-display\">p(x)=0.60(0.08)+0.40(0.03)=0.060</span><p>The total is <span class=\"fl-inline\">60</span> out of <span class=\"fl-inline\">1000</span>. The two conditional distributions would each integrate to one over the detector, so adding them without their route weights would give a total probability of two.</p>",
    "heading": "Worked Example 2 - Weighted routes",
    "kind": "example"
   },
   {
    "body": "<p>A model predicts a mean of <span class=\"fl-inline\">400</span> independent Poisson counts in a detector bin chosen in advance. How unusual are readings of <span class=\"fl-inline\">410</span> or <span class=\"fl-inline\">500</span>?</p><p><b>Solution.</b> The Poisson variance equals the mean, so the standard deviation is <span class=\"fl-inline\">\\sqrt{400}=20</span>. Measure each excess relative to this scale.</p><span class=\"fl-display\">\\frac{410-400}{20}=0.50,\\qquad \\frac{500-400}{20}=5.00.</span><p>The second reading is five counting standard deviations above the mean. To obtain its upper-tail probability, sum the Poisson probabilities rather than assuming a perfectly symmetric distribution.</p><span class=\"fl-display\">\\Pr(N\\ge500)=\\sum_{j=500}^\\infty e^{-400}\\frac{400^j}{j!}</span><span class=\"fl-display\">\\approx8.11\\times10^{-7}.</span><p>The result depends on the specified model and the preselected bin. Searching many bins for the largest excess changes this probability. Establishing interference would also require a reproducible pattern inconsistent with the measured single-hole contributions.</p>",
    "heading": "Worked Example 3 - Statistical significance",
    "kind": "example"
   },
   {
    "body": "<p>Why is the bullet sum called no interference?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>Because the probability at each position is accounted for by an ordinary mixture of exclusive route probabilities; there is no phase-dependent cross term.</p>"
   },
   {
    "heading": "Self-check · Inferring the route after a hit",
    "kind": "check",
    "body": "<p>A bullet is known to have landed in the bin of Worked Example 2. What fraction of the bullets in this bin came through hole 1? Was that fraction fixed by the original <span class=\"fl-inline\">60\\%</span> split?</p>",
    "answer": "<p>The expected bin counts are <span class=\"fl-inline\">48</span> from hole 1 and <span class=\"fl-inline\">12</span> from hole 2. Condition on the bin by dividing by their sum.</p><span class=\"fl-display\">p(1|x)=\\frac{0.60(0.08)}{0.060}=0.80.</span><p>The bin captures a larger fraction of route 1 than of route 2. Its route distribution therefore differs from the distribution among all transmitted bullets.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "An experiment with waves",
  "page": 7,
  "groups": [
   {
    "body": "<p>Replace bullets by periodic water waves. A detector now measures a continuous oscillation. Let the complex amplitudes at position <i>x</i> from holes 1 and 2 be <i>h<sub>1</sub>(x)</i> and <i>h<sub>2</sub>(x)</i>. With both open, linear wave motion gives</p><span class=\"fl-display\">h_{12}=h_1+h_2</span><p>Time-averaged intensity is proportional to absolute square:</p><span class=\"fl-display\">I_1=|h_1|^2,\\quad  I_2=|h_2|^2,\\quad  I_{12}=|h_1+h_2|^2</span><p>Write <i>h<sub>1</sub>=a<sub>1</sub></i><span class=\"fl-inline\">e^{i\\phi_1}</span> and <i>h<sub>2</sub>=a<sub>2</sub></i><span class=\"fl-inline\">e^{i\\phi_2}</span>, with phase difference <i>δ=φ<sub>2</sub>-φ<sub>1</sub></i>. Expanding gives</p><span class=\"fl-display\">I_{12}=I_1+I_2+2\\sqrt{I_1I_2}\\cos \\delta</span><p>The last term is interference. At <i>δ=0</i>, amplitudes reinforce; at <i>δ=π</i>, they oppose.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-37T-08-16.webp\" alt=\"Two coherent wave paths create bright and dark fringes · two slits screen · interference fringes\"></button><figcaption>Two continuous wave amplitudes add; their relative phase produces bright and dark intensity fringes.</figcaption></figure>",
    "heading": "Amplitudes add",
    "major": true
   },
   {
    "body": "<p>Let the actual displacements be <span class=\"fl-inline\">a\\cos\\omega t</span> and <span class=\"fl-inline\">b\\cos(\\omega t+\\delta)</span>. A square-law detector averages the square of their sum over many cycles. Each separate square averages to half the squared amplitude. The mixed term follows from the product identity</p><span class=\"fl-display\">2\\cos u\\cos(u+\\delta)=\\cos\\delta+\\cos(2u+\\delta).</span><p>Only the second cosine averages to zero over a cycle. The remaining contribution is <span class=\"fl-inline\">ab\\cos\\delta</span>, positive for crests arriving together and negative for a crest arriving with a trough. If the relative phase drifts uniformly through a full turn during the exposure, this contribution also averages away. Long exposure alone does not erase interference when the phase stays fixed.</p>",
    "heading": "Following one crest through a cycle"
   },
   {
    "body": "<p>At a fixed point the extrema are</p><span class=\"fl-display\">I_{\\max}=(\\sqrt{I_1}+\\sqrt{I_2})^2,\\quad  I_{\\min}=(\\sqrt{I_1}-\\sqrt{I_2})^2</span><p>For equal intensities <i>I<sub>1</sub>=I<sub>2</sub>=I<sub>0</sub></i>, the range is <i>0</i> to <i>4I<sub>0</sub></i>. The maximum is twice the incoherent sum <i>2I<sub>0</sub></i>, while destructive interference reaches zero. Energy is not destroyed; redistribution sends energy to other positions.</p><p>Fringe visibility is</p><span class=\"fl-display\">\\mathcal V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}=\\frac{2\\sqrt{I_1I_2}}{I_1+I_2}</span><p>for perfect coherence. Equal amplitudes give <i>V=1</i>; a very weak second path gives low contrast.</p>",
    "heading": "Bounds and visibility",
    "major": true
   },
   {
    "body": "<p>Let <i>I<sub>1</sub>=9</i> and <i>I<sub>2</sub>=4</i> in common units. Then</p><span class=\"fl-display\">I_{\\max}=(3+2)^2=25,\\quad  I_{\\min}=(3-2)^2=1</span><p>and</p><span class=\"fl-display\">\\mathcal V=\\frac{24}{26}=0.923</span><p>At <i>δ=π/2</i>, the cross term vanishes at that point and <i>I<sub>12</sub>=13</i>, but coherence has not vanished; a different phase would reveal it.</p>",
    "heading": "Worked Example 4 - Unequal waves",
    "kind": "example"
   },
   {
    "body": "<p>Two coherent, in-phase sources of the same wavelength produce equal field amplitudes <span class=\"fl-inline\">A</span> at a detector. What happens when the path difference is <span class=\"fl-inline\">\\Delta r=3\\lambda/2</span>? A path change of one wavelength adds a full turn of phase, so</p><span class=\"fl-display\">\\delta =\\frac{2\\pi\\Delta r}{\\lambda }</span><p>Substituting gives <span class=\"fl-inline\">\\delta=3\\pi</span>, equivalent to <span class=\"fl-inline\">\\pi</span> modulo <span class=\"fl-inline\">2\\pi</span>. The resultant is <span class=\"fl-inline\">A(1+e^{3\\pi i})=0</span>. If the second amplitude were instead <span class=\"fl-inline\">0.8A</span>, the residual amplitude would be <span class=\"fl-inline\">0.2A</span> and its intensity <span class=\"fl-inline\">0.04</span> times that of the first source alone. Exact cancellation needs both the phase difference and the amplitude match.</p>",
    "heading": "Worked Example 5 - Path difference",
    "kind": "example"
   },
   {
    "body": "<p>Why can the intensity of two coherent waves differ from the sum of their individual intensities?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>For waves in the same polarization, add their complex field amplitudes before squaring. In common intensity units,</p><span class=\"fl-display\">|a+b|^2=|a|^2+|b|^2+2\\operatorname{Re}(a^*b).</span><p>The last term depends on the relative phase. It vanishes for a quarter-cycle phase difference, is positive in phase and is negative for opposite phases.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "An experiment with electrons",
  "page": 9,
  "groups": [
   {
    "body": "<p>An electron source sends nearly equal-energy electrons toward two narrow openings and a position-sensitive detector. The detector records individual equal-sized events. Reducing source intensity lowers the event rate; it does not produce fractional electron clicks. Two separated detectors do not each record half of the same electron.</p><p>Move the detector and accumulate many events. With both slits open, the histogram shows alternating high and low probability. Sending electrons one at a time does not remove the pattern. Each run contributes one localized dot; the interference distribution appears only after many repetitions. The pattern cannot be explained by simultaneous classical electron traffic interacting across the beam.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-37T-09-16.webp\" alt=\"Electron detections accumulate into an interference pattern · two slits screen · interference fringes\"></button><figcaption>Single localized electron events accumulate gradually into a fringe probability distribution when paths remain coherent.</figcaption></figure>",
    "heading": "Discrete detection, distributed probability",
    "major": true
   },
   {
    "body": "<p>For a nonrelativistic electron of momentum <i>p</i>,</p><span class=\"fl-display\">\\lambda =\\frac hp</span><p>If accelerated from rest through voltage <i>V</i>, then <i>eV=p<sup>2</sup>/(2m<sub>e</sub>)</i>, so</p><span class=\"fl-display\">\\lambda =\\frac h{\\sqrt{2m_eeV}}</span><p>At higher voltage relativistic correction is needed. In a far-field two-slit geometry with slit separation <i>d</i> and screen distance <i>L</i>, small-angle fringe spacing is approximately</p><span class=\"fl-display\">\\Delta x=\\frac{\\lambda  L}d</span>",
    "heading": "De Broglie scale",
    "major": true
   },
   {
    "body": "<p>For <i>V=150 V</i>, the convenient nonrelativistic relation <i>λ [nm]≈1.227/√(V [V])</i> gives</p><span class=\"fl-display\">\\lambda \\approx \\frac{1.227}{\\sqrt{150}}\\ \\mathrm{nm}=0.100\\ \\mathrm{nm}</span><p>This atomic-scale wavelength explains why a literal macroscopic two-hole apparatus is impractical for low-energy electron fringes unless dimensions and coherence are carefully engineered.</p>",
    "heading": "Worked Example 6 - Electron wavelength",
    "kind": "example"
   },
   {
    "body": "<p>Let <i>λ=0.100 nm</i>, <i>L=1.00 m</i>, and <i>d=1.00 μ m</i>. Then</p><span class=\"fl-display\">\\Delta x=\\frac{1.00\\times10^{-10}(1.00)}{1.00\\times10^{-6}}=1.00\\times10^{-4}\\ \\mathrm m=0.100\\ \\mathrm{mm}</span><p>A detector must resolve substantially below this scale and the apparatus must remain stable relative to it.</p>",
    "heading": "Worked Example 7 - Fringe spacing",
    "kind": "example"
   },
   {
    "body": "<p>The accumulated fringe does not mean each electron's charge density is divided and deposited at several positions. Detection is localized. Nor does one dot reveal the amplitude pattern. A probability density predicts ensemble frequencies, and a finite histogram includes noise. Finally, blocking a slit changes the boundary conditions and therefore the entire amplitude, so the one-slit distributions are not hidden subpopulations of the unchanged two-slit experiment.</p>",
    "heading": "What the distribution does not say",
    "major": true
   },
   {
    "body": "<p>Only one electron is in the apparatus at a time. Two indistinguishable alternatives contribute amplitudes <span class=\"fl-inline\">0.20</span> and <span class=\"fl-inline\">0.20i</span> to one bin. What interferes? How does the bin probability change if the second contribution gains an additional phase <span class=\"fl-inline\">\\pi/2</span>?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>The two amplitudes describe ways for the same electron to reach this detector. Initially</p><span class=\"fl-display\">P=|0.20+0.20i|^2=0.080.</span><p>The phase change multiplies the second term by <span class=\"fl-inline\">i</span>, giving <span class=\"fl-inline\">P'=|0.20-0.20|^2=0</span>. Neither one-path probability has changed. Individual events are localized, and their accumulated distribution reveals the interference. A distinguishing path record would remove this phase dependence in the unsorted counts.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The interference of electron waves",
  "page": 11,
  "groups": [
   {
    "body": "<p>Assign complex amplitudes <i>φ<sub>1</sub>(x)</i> and <i>φ<sub>2</sub>(x)</i> to arrival at <i>x</i> through alternatives associated with the two openings. With only one opening available,</p><span class=\"fl-display\">P_1=|\\phi _1|^2,\\quad  P_2=|\\phi _2|^2</span><p>When the alternatives are coherent and no record distinguishes them,</p><span class=\"fl-display\">\\phi _{12}=\\phi _1+\\phi _2</span><span class=\"fl-display\">P_{12}=|\\phi _1+\\phi _2|^2</span><p>Thus <i>P<sub>12</sub>≠ P<sub>1</sub>+P<sub>2</sub></i> in general. The amplitudes use the same complex algebra as classical phasors, but their squared magnitude is a probability for discrete events, not a continuous water height or deposited charge fraction.</p>",
    "heading": "Probability amplitudes",
    "major": true
   },
   {
    "body": "<p>Suppose the two arms of a balanced interferometer carry amplitudes <span class=\"fl-inline\">a=1/\\sqrt2</span> and <span class=\"fl-inline\">b=e^{i\\delta}/\\sqrt2</span>. A path measurement gives equal probabilities for every phase <span class=\"fl-inline\">\\delta</span>. A second balanced splitter sends amplitudes <span class=\"fl-inline\">(a+b)/\\sqrt2</span> and <span class=\"fl-inline\">(a-b)/\\sqrt2</span> to the two outputs. For the first output,</p><span class=\"fl-display\">P_+=\\left|\\frac{1+e^{i\\delta}}2\\right|^2=\\frac{1+\\cos\\delta}{2}.</span><p>The other output has <span class=\"fl-inline\">P_-=1-P_+</span>. At <span class=\"fl-inline\">\\delta=0</span> every particle exits at the first port. At <span class=\"fl-inline\">\\delta=\\pi/2</span> the two ports share the flux equally. The extra factor from the splitter is essential. Squaring the unscaled sums would give weights of <span class=\"fl-inline\">2</span> and <span class=\"fl-inline\">1</span> for the first port in the two experiments, before normalization.</p>",
    "heading": "Why phase matters",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two indistinguishable alternatives contribute the following amplitudes to one detector bin. Find its probability and compare with an incoherent sum.</p><span class=\"fl-display\">\\phi _1=0.30,\\quad \\phi _2=0.40e^{i\\pi/3}</span><p><b>Solution.</b> Add the two complex numbers before taking the squared magnitude. In the expansion of <span class=\"fl-inline\">|\\phi_1+\\phi_2|^2</span> the two mixed terms are complex conjugates. Together they give <span class=\"fl-inline\">2|\\phi_1||\\phi_2|\\cos(\\pi/3)</span>.</p><span class=\"fl-display\">P=0.30^2+0.40^2+2(0.30)(0.40)\\cos \\frac\\pi3=0.09+0.16+0.12=0.37</span><p>The incoherent sum would give <span class=\"fl-inline\">0.25</span>. Here the relative phase of <span class=\"fl-inline\">60^\\circ</span> gives constructive interference and adds <span class=\"fl-inline\">0.12</span> to that bin. A relative phase of <span class=\"fl-inline\">180^\\circ</span> would instead give <span class=\"fl-inline\">(0.40-0.30)^2=0.01</span>.</p>",
    "heading": "Worked Example 8 - Two amplitudes at one detector",
    "kind": "example"
   },
   {
    "body": "<p>Two openings contribute amplitudes <span class=\"fl-inline\">\\phi_1=0.25</span> and <span class=\"fl-inline\">\\phi_2=-0.25</span> to a particular bin. Which opening should we close to increase the count there?</p><p><b>Solution.</b> With both open and no path record, the two contributions have opposite signs.</p><span class=\"fl-display\">P_{12}=|0.25-0.25|^2=0.</span><p>With either alone the probability is <span class=\"fl-inline\">|0.25|^2=0.0625</span> per incident particle, assuming the remaining contribution is unchanged. Closing either opening increases arrivals at this bin. Adding independent path probabilities would predict <span class=\"fl-inline\">0.125</span> with both open and miss the dark fringe completely.</p>",
    "heading": "Worked Example 9 - Destructive amplitude",
    "kind": "example"
   },
   {
    "body": "<p>Without a path record, treating the two-slit ensemble as a mixture of electrons that really used slit 1 and electrons that really used slit 2 leads to the wrong distribution. With a path record, the events can be sorted and probabilities add. The safest operational language is not to attach a definite classical path when the experiment provides none.</p><p>This result rules out a simple model in which each electron carries a context-independent preassigned slit and landing point that is unaffected by whether the other slit is open. It does not, by itself, settle every interpretation of quantum mechanics. Some interpretations use trajectories with contextual guiding structures; others do not. All successful interpretations must reproduce amplitude interference and the experimental dependence on available records.</p>",
    "heading": "Alternative statements and contextual logic",
    "major": true
   },
   {
    "body": "<p>Can <span class=\"fl-inline\">P_{12}</span> exceed <span class=\"fl-inline\">P_1+P_2</span> at one detector location without violating probability conservation? Check two outputs where path 1 contributes amplitudes <span class=\"fl-inline\">(1/2,1/2)</span> and path 2 contributes <span class=\"fl-inline\">(1/2,-1/2)</span>.</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>The separate contributions give <span class=\"fl-inline\">1/4+1/4=1/2</span> at either output before including interference. Add the indistinguishable amplitudes within each output,</p><span class=\"fl-display\">P_A=|1/2+1/2|^2=1,\\qquad P_B=|1/2-1/2|^2=0.</span><p>The gain at A equals the loss at B. The probabilities of the exclusive outputs sum to one. In a setup with losses, include absorption and missed detections among the outcomes for the same preparation.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Watching the electrons",
  "page": 13,
  "groups": [
   {
    "body": "<p>Place a light source near the slits so an electron scatters a photon as it passes. A photon detected near slit 1 or slit 2 supplies a which-path record. Electron detections can now be sorted by that record, and the combined screen distribution becomes the sum of the path-tagged probabilities. The interference vanishes.</p><p>No conscious watching is required. A photon that escapes into the environment with path information can be enough, even if nobody later reads it. What matters is that the complete physical states correlated with the alternatives are distinguishable.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-37T-13-17.webp\" alt=\"Path information removes the cross-term that makes fringes · two slits screen · path · detector · no stable fringes\"></button><figcaption>Path-dependent photon states become distinguishable, converting coherent alternatives into a record-bearing probability mixture.</figcaption></figure>",
    "heading": "A physical path detector",
    "major": true
   },
   {
    "body": "<p>Reducing light intensity at fixed wavelength reduces the number of photons, not the energy and momentum of each photon:</p><span class=\"fl-display\">E_\\gamma =\\frac{hc}{\\lambda },\\quad  p_\\gamma =\\frac h{\\lambda }</span><p>Some electrons scatter a full photon and are path tagged; others scatter none and remain untagged. If the analysis postselects untagged electrons, residual interference can appear, while the tagged subset lacks it. Averaging both subsets reduces visibility according to their weights.</p>",
    "heading": "Why dimmer light does not make gentler photons",
    "major": true
   },
   {
    "body": "<p>Suppose <span class=\"fl-inline\">70\\%</span> of electrons scatter a resolving photon and give a no-fringe distribution <span class=\"fl-inline\">P_N(x)</span>. The other <span class=\"fl-inline\">30\\%</span> give the untagged distribution <span class=\"fl-inline\">P_I(x)</span>. These are distinguishable event classes, so the unconditioned histogram is</p><span class=\"fl-display\">P(x)=0.70P_N(x)+0.30P_I(x)</span><p>Over one small region assume a flat tagged background <span class=\"fl-inline\">P_N=B</span> and untagged fringes <span class=\"fl-inline\">P_I=A(1+\\cos\\delta)</span>. Their local means need not agree. At constructive and destructive phases the mixed count densities are</p><span class=\"fl-display\">P_{\\max}=0.70B+0.60A,\\qquad P_{\\min}=0.70B.</span><p>Using the difference divided by the sum gives</p><span class=\"fl-display\">\\mathcal V=\\frac{0.30A}{0.70B+0.30A}.</span><p>Only when <span class=\"fl-inline\">A=B</span> does the visibility equal the untagged fraction <span class=\"fl-inline\">0.30</span> in this model. Dimming the illumination can change the fraction of tagged events while the momentum scale of each photon remains set by its wavelength.</p>",
    "heading": "Worked Example 10 - Tagged and untagged mixture",
    "kind": "example"
   },
   {
    "body": "<p>Increasing wavelength reduces photon momentum and therefore the recoil disturbance. But resolving two slits separated by <i>d</i> requires an optical wavelength of order <i>d</i> or smaller. Once <i>λ</i> is too long, the scattered field states from the two locations overlap so strongly that the apparatus cannot determine the path. The same change that softens recoil erases the record.</p><p>The historical explanation emphasizes disturbance. Modern quantum theory makes the statement more general: path information and interference visibility are complementary, whether or not a classical kick is the most useful description. A sufficiently precise path marker becomes entangled with the electron and suppresses the cross term.</p>",
    "heading": "Why longer wavelength also fails to beat the tradeoff",
    "major": true
   },
   {
    "body": "<p>Let the complete state be schematically</p><span class=\"fl-display\">|\\Psi\\rangle=\\phi _1|1\\rangle|D_1\\rangle+\\phi _2|2\\rangle|D_2\\rangle</span><p>where <i>D<sub>1</sub></i> and <i>D<sub>2</sub></i> label detector or environment states. If only the electron position is measured, the interference term is multiplied by their state overlap</p><span class=\"fl-display\">\\langle D_1|D_2\\rangle</span><p>Identical marker states have overlap one and preserve full interference. Orthogonal marker states have overlap zero and remove it. Partial overlap gives partial visibility. This is an introductory statement of decoherence and distinguishability, not a complete measurement theory.</p>",
    "heading": "Marker-state calculation",
    "major": true
   },
   {
    "body": "<p>Two equally strong paths acquire normalized marker states with overlap <span class=\"fl-inline\">\\langle D_1|D_2\\rangle=0.60e^{i\\chi}</span>. How much contrast remains when the marker is ignored?</p><p><b>Solution.</b> Give each path alone intensity <span class=\"fl-inline\">I_0</span> at the observation point. Multiply the cross term by the overlap before taking its real part.</p><span class=\"fl-display\">I(\\delta)=2I_0[1+0.60\\cos(\\delta+\\chi)].</span><p>The maximum is <span class=\"fl-inline\">3.20I_0</span> and the minimum is <span class=\"fl-inline\">0.80I_0</span>, so</p><span class=\"fl-display\">\\mathcal V=\\frac{3.20-0.80}{3.20+0.80}=0.60.</span><p>The phase <span class=\"fl-inline\">\\chi</span> shifts the pattern, while the overlap magnitude sets its contrast. A marker need not distinguish the paths perfectly to reduce interference.</p>",
    "heading": "Worked Example 11 - Partial path marking",
    "kind": "example"
   },
   {
    "body": "<p>If path data are recorded on a device and erased from a computer unread, was interference preserved?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p>Ordinary deletion after an irreversible distinguishable record does not restore the lost coherence. Recovery requires coherent erasure of the physical path distinction before it becomes uncontrolled environmental information.</p>"
   },
   {
    "heading": "Self-check · Changing the background at one part of the screen",
    "kind": "check",
    "body": "<p>Keep the same <span class=\"fl-inline\">70\\%</span> tagged fraction as in Worked Example 10. In one region the tagged background is <span class=\"fl-inline\">B=A/2</span>. Can the local visibility exceed <span class=\"fl-inline\">0.30</span> without any tagged electron contributing to a fringe?</p>",
    "answer": "<p>In that region the tagged contribution is only <span class=\"fl-inline\">0.70A/2=0.35A</span>. The untagged component ranges from zero to <span class=\"fl-inline\">0.60A</span>, so the combined extrema are <span class=\"fl-inline\">0.35A</span> and <span class=\"fl-inline\">0.95A</span>.</p><span class=\"fl-display\">\\mathcal V=\\frac{0.95-0.35}{0.95+0.35}=\\frac6{13}\\approx0.462.</span><p>Yes. Local visibility depends on the relative counts in that region. The stated fractions describe all detected electrons.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "First principles of quantum mechanics",
  "page": 15,
  "groups": [
   {
    "body": "<p>For an idealized experiment with specified initial and final conditions:</p><ul><li>An event is assigned a complex probability amplitude <i>φ</i>, and</li></ul><span class=\"fl-display\">P=|\\phi |^2</span><ul><li>If an event can occur through several alternatives that remain indistinguishable in the complete physical setup, add amplitudes:</li></ul><span class=\"fl-display\">\\phi =\\sum_j\\phi _j,\\quad  P=\\left|\\sum_j\\phi _j\\right|^2</span><ul><li>If the setup contains a record capable of distinguishing exclusive alternatives, add probabilities for those recorded alternatives:</li></ul><span class=\"fl-display\">P=\\sum_j P_j</span><p>The word capable refers to physical distinguishability, not a human decision to inspect data. Conversely, merely imagining a path does not create a record.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-37T-15-18.webp\" alt=\"Alternative amplitudes add before their magnitude is squared · amplitude 1 · amplitude 2 · probability · |sum| squared\"></button><figcaption>A decision map asks whether alternatives are physically distinguishable, then directs the learner to add amplitudes or probabilities.</figcaption></figure>",
    "heading": "Three operational rules",
    "major": true
   },
   {
    "body": "<p>For a complete list of mutually exclusive final outcomes, including a missed detection if appropriate, the probabilities obey</p><span class=\"fl-display\">\\sum_iP_i=1</span><p>Given raw amplitudes <span class=\"fl-inline\">\\phi_i</span>, compute the weights <span class=\"fl-inline\">w_i=|\\phi_i|^2</span> separately. Normalize by their sum.</p><span class=\"fl-display\">P_i=\\frac{w_i}{\\sum_jw_j}</span><p>Selecting one marker result <span class=\"fl-inline\">m</span> changes the sample space. To recover the original probability of a bin <span class=\"fl-inline\">x</span>, average its conditional probability <span class=\"fl-inline\">P(x\\mid m)</span> over all marker results with the frequencies at which they occur.</p><span class=\"fl-display\">P(x)=\\sum_mP(m)P(x\\mid m)</span><p>Complementary fringes can cancel in this average even when each selected sample has high visibility.</p>",
    "heading": "Normalization and conditional probability",
    "major": true
   },
   {
    "body": "<p>Three distinct detector outcomes have raw amplitudes <span class=\"fl-inline\">1</span>, <span class=\"fl-inline\">i</span> and <span class=\"fl-inline\">1+i</span>. Find the normalized amplitudes and the outcome probabilities.</p><p><b>Solution.</b> Square the magnitude of each entry. In particular <span class=\"fl-inline\">|1+i|^2=(1+i)(1-i)=2</span>. The sum of the three weights is <span class=\"fl-inline\">1+1+2=4</span>, so divide the amplitudes by <span class=\"fl-inline\">\\sqrt4</span>.</p><span class=\"fl-display\">\\boldsymbol\\phi=\\tfrac12(1,i,1+i),\\qquad \\mathbf P=\\left(\\tfrac14,\\tfrac14,\\tfrac12\\right).</span><p>The probabilities sum to one. Adding the three complex entries first would incorrectly allow interference between distinct detector records.</p>",
    "heading": "Worked Example 12 - Normalizing amplitudes",
    "kind": "example"
   },
   {
    "body": "<p>Two atomic routes give the same photon frequency, polarization and direction. Suppose the amplitudes for a particular photon bin are <span class=\"fl-inline\">a=0.20</span> and <span class=\"fl-inline\">b=0.30</span>. Is that enough information to predict the detection probability?</p><p><b>Solution.</b> Check what the atom and its environment retain. If both routes end in the same complete state, sum the amplitudes. If the atom ends in orthogonal states, the combined outcomes are distinct and the unobserved atomic result is summed over.</p><span class=\"fl-display\">P_{\\rm same}=|a+b|^2=0.25,</span><span class=\"fl-display\">P_{\\rm orthogonal}=|a|^2+|b|^2=0.13.</span><p>The difference <span class=\"fl-inline\">0.12</span> is the interference term. Distinct atomic states with partial overlap can retain part of this term, so the photon data alone are insufficient.</p>",
    "heading": "Worked Example 13 - Which rule applies?",
    "kind": "example"
   },
   {
    "body": "<p>Quantum theory makes extraordinarily precise probability predictions while generally withholding a definite prediction for a single outcome. This is not an invitation to abandon causal experimental reasoning. Preparation, symmetry, conservation laws, dynamics, and apparatus design determine the amplitude. Randomness enters in the selection of a particular allowed outcome according to the calculated distribution.</p><p>The double-slit alone does not establish every philosophical claim sometimes attached to quantum mechanics. It establishes that ordinary context-independent classical probability over the two unobserved routes cannot reproduce the experiment. Broader no-go results, such as Bell inequalities, address more specific classes of hidden-variable theories and require additional experiments beyond this chapter.</p>",
    "heading": "Probability as a fundamental prediction",
    "major": true
   },
   {
    "body": "<p>If two alternatives have equal probabilities, can their coherent sum be predicted without phases?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p>Equal one-path probabilities determine the magnitude <span class=\"fl-inline\">a</span> of each amplitude. Choose the first as phase reference and call the relative phase <span class=\"fl-inline\">\\delta</span>. Then</p><span class=\"fl-display\">|a+ae^{i\\delta}|^2=2a^2(1+\\cos\\delta).</span><p>For example, <span class=\"fl-inline\">a=1/2</span> gives probabilities <span class=\"fl-inline\">1</span>, <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">0</span> at <span class=\"fl-inline\">\\delta=0,\\pi/2,\\pi</span>. The separate probabilities are <span class=\"fl-inline\">1/4</span> in all three cases. The possible output range depends on phase and must also be consistent with normalization across the full experiment.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "The uncertainty principle",
  "page": 17,
  "groups": [
   {
    "body": "<p>For position and momentum along one direction,</p><span class=\"fl-display\">\\Delta x\\Delta p_x\\ge\\frac{\\hbar }2</span><p>Here <span class=\"fl-inline\">\\Delta x</span> and <span class=\"fl-inline\">\\Delta p_x</span> are standard deviations of outcomes for repeated preparations of the same state. One can measure position on one set of copies and momentum on another. The bound applies even before an apparatus imparts a kick.</p><p>The wave description connects momentum to wave number through <span class=\"fl-inline\">p_x=\\hbar k_x</span>. Localizing a packet limits how narrowly its wave numbers can be concentrated. The exact inequality follows from the Fourier transform or the position–momentum commutator. Special Gaussian states attain equality. For any other state the product can exceed the lower bound, so a change in the bound need not track a change in the measured spread.</p>",
    "heading": "Statistical statement",
    "major": true
   },
   {
    "body": "<p>Imagine mounting the two-slit plate so its transverse recoil can be measured. Momentum conservation suggests that different electron deflections impart different plate momenta, potentially revealing which slit was used. To resolve a small recoil difference, the plate's initial momentum distribution must be narrow. The uncertainty relation then requires a broad plate-position distribution. Uncertain slit position randomizes the phase or location of the electron fringe pattern across trials, washing out interference.</p><p>Conversely, clamping the plate at a well-known position requires a sufficiently broad momentum uncertainty that the path-dependent recoil cannot be distinguished. The uncertainty relation protects consistency between path knowledge and interference. It is not an extra repair attached after quantum theory; both follow from the same amplitude structure.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-37T-18-14.webp\" alt=\"Narrower localization produces a wider momentum spread · wide slit narrow slit\"></button><figcaption>A movable two-slit plate trades path-resolving recoil precision against position stability needed for a sharp fringe phase.</figcaption></figure>",
    "heading": "Movable aperture and recoil",
    "major": true
   },
   {
    "heading": "Numerical scales",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>If an electron is localized with standard deviation <i>Δ x=0.20 nm</i>, then</p><span class=\"fl-display\">\\Delta p_x\\ge\\frac{1.055\\times10^{-34}}{2(2.0\\times10^{-10})}=2.64\\times10^{-25}\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p>For comparison, an electron moving at <i>1.0×10<sup>6</sup> m s<sup>−1</sup></i> has nonrelativistic momentum <i>9.11×10<sup>−25</sup> kg m s<sup>−1</sup></i>, so the minimum spread is a substantial fraction.</p>",
    "heading": "Worked Example 14 - Minimum momentum uncertainty",
    "kind": "example"
   },
   {
    "body": "<p>Suppose path discrimination would require a plate momentum spread no larger than <i>Δ p=5.0×10<sup>−29</sup> kg m s<sup>−1</sup></i>. Then</p><span class=\"fl-display\">\\Delta X\\ge\\frac{\\hbar }{2\\Delta p}=\\frac{1.055\\times10^{-34}}{1.0\\times10^{-28}}=1.06\\times10^{-6}\\ \\mathrm m</span><p>A micrometer-scale uncertainty can be enormous compared with an electron fringe spacing. Exact comparison requires the geometry, but the estimate shows why a massive-looking plate can still be quantum-mechanically unsuitable as both a phase reference and an exquisite recoil meter.</p>",
    "heading": "Worked Example 15 - Position uncertainty of a recoil plate",
    "kind": "example"
   },
   {
    "body": "<p>Macroscopic objects also have de Broglie wavelengths, but their momenta make those wavelengths fantastically small. Detectors average over many fine fringes, environmental interactions rapidly store path information, and preparing coherent alternatives is difficult. The observed smooth classical distribution is a coarse-grained, decohered limit-not evidence that quantum rules switch off above an arbitrary size.</p>",
    "heading": "Classical limit",
    "major": true
   },
   {
    "body": "<p>A <i>1.0 g</i> object moving at <i>1.0 m s<sup>−1</sup></i> has</p><span class=\"fl-display\">\\lambda =\\frac{6.626\\times10^{-34}}{1.0\\times10^{-3}}=6.63\\times10^{-31}\\ \\mathrm m</span><p>Any ordinary slit roughness, thermal motion, or detector averaging exceeds this scale by enormous factors.</p>",
    "heading": "Worked Example 16 - A macroscopic wavelength",
    "kind": "example"
   },
   {
    "body": "<p>Does <span class=\"fl-inline\">\\Delta x\\,\\Delta p\\ge\\hbar/2</span> imply that the two spreads must come from the errors of one simultaneous measurement?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p>No. Prepare many copies of the same state. Measure position on one set and momentum on another. The standard deviations of these two distributions obey the inequality even in the ideal limit of negligible instrumental error.</p>"
   },
   {
    "heading": "Worked example 16A - A packet spreads while its momentum width stays fixed",
    "kind": "example",
    "body": "<p>A free particle starts in a minimum-uncertainty Gaussian packet of position width <span class=\"fl-inline\">\\sigma</span> and momentum width <span class=\"fl-inline\">\\hbar/(2\\sigma)</span>. Initially the position and momentum fluctuations have zero symmetrized covariance, meaning their mixed term in the variance vanishes. How wide is the packet after <span class=\"fl-inline\">t_0=2m\\sigma^2/\\hbar</span>?</p><p><b>Solution.</b> Without a force each momentum component keeps its weight. The position evolves as <span class=\"fl-inline\">x(t)=x(0)+p_x(0)t/m</span>, so the two uncorrelated contributions add in variance.</p><span class=\"fl-display\">(\\Delta x(t))^2=\\sigma^2+\\frac{t^2}{m^2}(\\Delta p_x)^2</span><span class=\"fl-display\">=\\sigma^2\\left[1+\\left(\\frac{t}{t_0}\\right)^2\\right].</span><p>At <span class=\"fl-inline\">t=t_0</span> the width is <span class=\"fl-inline\">\\sqrt2\\,\\sigma</span> and the momentum spread is still <span class=\"fl-inline\">\\hbar/(2\\sigma)</span>. Their product has increased to <span class=\"fl-inline\">\\hbar/\\sqrt2</span>. The later state obeys the same inequality even though it no longer attains equality.</p>"
   },
   {
    "heading": "Self-check - Same position width, different momentum widths",
    "kind": "check",
    "body": "<p>Prepare a second minimum-uncertainty packet of width <span class=\"fl-inline\">\\sqrt2\\,\\sigma</span>. How does its momentum spread compare with that of the freely expanded packet at <span class=\"fl-inline\">t_0</span>?</p>",
    "answer": "<p>The newly prepared packet attains the lower bound for that width.</p><span class=\"fl-display\">\\Delta p_{\\rm new}=\\frac{\\hbar}{2\\sqrt2\\,\\sigma}</span><span class=\"fl-display\">=\\frac{\\Delta p_{\\rm expanded}}{\\sqrt2}.</span><p>The expanded packet retains the original, larger momentum width. A position histogram by itself cannot tell us that the state is a minimum-uncertainty packet.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 19,
  "groups": [
   {
    "heading": "Integrating the chapter",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p><b>Classical bullets:</b> localized arrivals; each route can be classified; weighted probabilities add; no phase.</p><p><b>Classical waves:</b> continuous disturbance; amplitudes add; intensity is squared amplitude; phase creates interference.</p><p><b>Electrons:</b> localized equal events; complex probability amplitudes add when alternatives are indistinguishable; squared total amplitude predicts event frequency; a path record changes the combination rule.</p><p>This table is more accurate than saying electrons are half waves and half particles. Quantum mechanics borrows mathematical features from wave theory and event features from particle detection while obeying its own rules.</p>",
    "heading": "The comparison table",
    "major": true
   },
   {
    "body": "<ul><li>Define the complete event, including detector, path marker, and final environment record.</li><li>List alternatives leading to exactly that event.</li><li>Decide whether any physical record distinguishes them.</li><li>If indistinguishable, assign and add complex amplitudes.</li><li>Take the absolute square only after amplitude addition.</li><li>If distinguishable, calculate each exclusive probability and add probabilities.</li><li>Normalize across mutually exclusive final outcomes.</li><li>Check zero-path, equal-phase, opposite-phase, and complete-marking limits.</li></ul><p>For numerical interference, keep amplitude and intensity units separate. Square roots of probabilities behave like amplitude magnitudes, but a global normalization may be needed. For uncertainty, specify whether the given widths are standard deviations; a slit width or full range is not automatically <i>Δ x</i>.</p>",
    "heading": "A solution protocol",
    "major": true
   },
   {
    "heading": "Four deeper connections",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Complex amplitudes are two-dimensional real vectors. Their squared resultant depends on angle, which is phase. Probabilities forget that angle, so they cannot predict later interference. More general quantum states live in complex vector spaces for the same reason.</p>",
    "heading": "Connection 1 - Quantum alternatives use vector geometry"
   },
   {
    "body": "<p>Interference disappears when path alternatives become correlated with distinguishable states elsewhere. The environment need not push the electron in a classically readable way; it need only carry a record. Decoherence is therefore about both dynamics and information.</p>",
    "heading": "Connection 2 - Which-path loss is an information transfer"
   },
   {
    "body": "<p>A narrow aperture produces a broad momentum-angle distribution. A narrow spatial wave packet contains many spatial frequencies. <i>p=</i>ℏ <i>k</i> turns the Fourier width relation into position-momentum uncertainty.</p>",
    "heading": "Connection 3 - Uncertainty and diffraction share Fourier mathematics"
   },
   {
    "body": "<p>Fine quantum phases can vary faster than detector resolution or become correlated with uncontrolled environments. Averaging then removes cross terms, leaving an effective sum of probabilities. Classical behavior is an approximation with identifiable physical conditions.</p>",
    "heading": "Connection 4 - Classical probability emerges after coarse graining"
   },
   {
    "body": "<p>Classical matter-wave pictures fail at detection. The quantum amplitude is distributed; the registered electron event is localized.</p>",
    "heading": "Misconception 1: \"An electron is literally a classical wave spread through both slits\"",
    "kind": "alert"
   },
   {
    "body": "<p>Each run yields one whole electron detection. Alternative amplitudes, not deposited charge fractions, add.</p>",
    "heading": "Misconception 2: \"One electron must split into two half-charge detections\"",
    "kind": "alert"
   },
   {
    "body": "<p>It separates events in time. If coherence is maintained, the same distribution accumulates more slowly.</p>",
    "heading": "Misconception 3: \"Low source intensity removes interference\"",
    "kind": "alert"
   },
   {
    "body": "<p>They add for distinguishable exclusive alternatives. Coherent indistinguishable alternatives require amplitude addition first.</p>",
    "heading": "Misconception 4: \"Probabilities always add\"",
    "kind": "alert"
   },
   {
    "body": "<p>Phase is relational information. Absolute square produces probability.</p>",
    "heading": "Misconception 5: \"The phase of an amplitude is directly a probability\"",
    "kind": "alert"
   },
   {
    "body": "<p>A physical path record or entanglement with the environment is sufficient to alter interference.</p>",
    "heading": "Misconception 6: \"Observation requires a human mind\"",
    "kind": "alert"
   },
   {
    "body": "<p>At fixed wavelength, each photon has fixed energy and momentum; dimming reduces photon number.</p>",
    "heading": "Misconception 7: \"Dim light gives smaller photon kicks\"",
    "kind": "alert"
   },
   {
    "body": "<p>Long wavelength reduces momentum but also destroys spatial resolving power.</p>",
    "heading": "Misconception 8: \"Long-wavelength path light reveals the slit gently and precisely\"",
    "kind": "alert"
   },
   {
    "body": "<p>It is a state-level statistical constraint. Better instruments cannot prepare a state violating it.</p>",
    "heading": "Misconception 9: \"Uncertainty is ordinary experimental carelessness\"",
    "kind": "alert"
   },
   {
    "body": "<p>It rejects a simple context-independent classical mixture. More general interpretive and no-go questions require carefully specified assumptions.</p>",
    "heading": "Misconception 10: \"The double slit alone disproves every hidden-variable interpretation\"",
    "kind": "alert"
   },
   {
    "body": "<p>Probability is redistributed; the full detection distribution remains normalized.</p>",
    "heading": "Misconception 11: \"Destructive interference destroys probability\"",
    "kind": "alert"
   },
   {
    "body": "<p>Its wavelength, coherence, and environmental isolation make quantum fringes effectively unresolvable.</p>",
    "heading": "Misconception 12: \"A macroscopic object is exempt from quantum mechanics\"",
    "kind": "alert"
   },
   {
    "heading": "Extended learning laboratory",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Write an amplitude as <i>φ=re<sup>iθ</sup></i>. The magnitude <i>r</i> is the arrow length and <i>θ</i> is its direction in a complex plane. Adding alternatives means placing arrows head to tail. A common rotation <i>e<sup>iα</sup></i> turns every arrow but leaves all absolute squares unchanged; this is a global phase. Relative phase, the angle between arrows, changes their resultant and is observable through interference.</p><p>With two equal paths of magnitude <i>a</i>, the resultant magnitude is <i>2a|cos(δ/2)|</i>. Squaring gives</p><span class=\"fl-display\">P=4a^2\\cos ^2\\left(\\frac{\\delta }2\\right)</span><p>At <i>δ=0</i>, the arrows align; at <i>π</i>, they cancel. This geometry is safer than adding probability numbers because it makes phase visible before the Born rule.</p>",
    "heading": "Laboratory 1 - Complex amplitudes as arrows",
    "major": true
   },
   {
    "body": "<p>Two paths contribute amplitudes in the ratio <span class=\"fl-inline\">1:i</span> to a detector. Compare rotating both arrows by <span class=\"fl-inline\">\\pi/4</span> with rotating just the second by <span class=\"fl-inline\">-\\pi/2</span>.</p><p><b>Solution.</b> Specify the normalization before calling a squared length a probability. For a balanced splitter followed by a balanced recombiner, choose phases so that the two output amplitudes are <span class=\"fl-inline\">(1+i)/2</span> and <span class=\"fl-inline\">(1-i)/2</span>. Both outputs initially have probability <span class=\"fl-inline\">1/2</span>.</p><p>A common rotation changes the relative-amplitude pair from <span class=\"fl-inline\">(1,i)</span> to <span class=\"fl-inline\">(e^{i\\pi/4},ie^{i\\pi/4})</span>. It factors out of either output.</p><span class=\"fl-display\">P_+=\\left|e^{i\\pi/4}\\frac{1+i}{2}\\right|^2=\\frac12.</span><p>Starting again from <span class=\"fl-inline\">(1,i)</span>, rotate only the second arrow. Its new value is <span class=\"fl-inline\">ie^{-i\\pi/2}=1</span>, so the two outputs now give</p><span class=\"fl-display\">P_+=\\left|\\frac{1+1}{2}\\right|^2=1,\\qquad P_-=\\left|\\frac{1-1}{2}\\right|^2=0.</span><p>The sum is one in both experiments. Changing a relative phase redistributes the counts between the two detectors.</p>",
    "heading": "Worked Example 17 - Global versus relative phase",
    "kind": "example"
   },
   {
    "body": "<p>A probability density <span class=\"fl-inline\">p(x)</span> has units of inverse length. Its numerical value can exceed one in <span class=\"fl-inline\">\\mathrm{mm}^{-1}</span>. The dimensionless probability of a hit in the pixel from <span class=\"fl-inline\">x_a</span> to <span class=\"fl-inline\">x_b</span> is</p><span class=\"fl-display\">P_{\\mathrm{pixel}}=\\int_{x_a}^{x_b}p(x)\\,dx</span><p>A pixel covering several fringes records nearly the local mean times its width. Fine structure can disappear from the data even with fully coherent illumination.</p><p>With detection efficiency <span class=\"fl-inline\">\\eta(x)</span>, the observed density before renormalization is <span class=\"fl-inline\">\\eta(x)p(x)</span>. A periodic efficiency variation could mimic a fringe. Calibrate with uniform illumination and change the phase in one path. A genuine interference pattern moves with the phase, while a fixed efficiency variation stays in place.</p>",
    "heading": "Laboratory 2 - Continuous densities and finite detector pixels",
    "major": true
   },
   {
    "body": "<p>A fringe pattern has local density <span class=\"fl-inline\">p(x)=p_0[1+\\cos(2\\pi x/d)]</span>. How does a pixel of width <span class=\"fl-inline\">w</span> centered at <span class=\"fl-inline\">x_0</span> change the observed modulation?</p><p><b>Solution.</b> Integrate the constant part over the pixel to get <span class=\"fl-inline\">p_0w</span>. For the cosine, subtract the sines at the two edges. With <span class=\"fl-inline\">q=\\pi w/d</span> the result is</p><span class=\"fl-display\">P_{\\rm pixel}=p_0w\\left[1+\\frac{\\sin q}{q}\\cos\\frac{2\\pi x_0}{d}\\right].</span><p>At <span class=\"fl-inline\">w=d</span> the modulation vanishes and the probability is <span class=\"fl-inline\">p_0d</span> at every center. At <span class=\"fl-inline\">w=d/2</span> the visibility in a scan of the pixel center is <span class=\"fl-inline\">2/\\pi\\approx0.637</span>. The underlying density still has unit visibility.</p>",
    "heading": "Worked Example 18 - Pixel averaging",
    "kind": "example"
   },
   {
    "body": "<p>Suppose relative phase changes randomly from trial to trial. Averaging gives</p><span class=\"fl-display\">\\langle P\\rangle=P_1+P_2+2\\sqrt{P_1P_2}\\langle\\cos \\delta \\rangle</span><p>A uniform phase distribution has zero mean value of <i>cosδ</i>, leaving an incoherent sum. A narrow phase distribution retains contrast. Loss of visibility can therefore arise from uncontrolled classical phase noise, entanglement with an environment, path-amplitude imbalance, detector blur, or background. These mechanisms have similar histograms but different diagnostic controls.</p><p>Temporal coherence requires path delay shorter than the wave packet's coherence time. Spatial coherence requires the source preparation to maintain a phase relation across both openings. Narrowing an energy distribution can increase coherence length but reduces flux; source collimation can improve transverse coherence but also reduces rate.</p>",
    "heading": "Laboratory 3 - Coherence as phase stability",
    "major": true
   },
   {
    "body": "<p>Two equally strong paths acquire a random relative phase error <span class=\"fl-inline\">\\phi</span> with a zero-mean Gaussian distribution and variance <span class=\"fl-inline\">\\sigma_\\phi^2</span>. What contrast remains after many trials?</p><p><b>Solution.</b> Let <span class=\"fl-inline\">G(t)=\\langle e^{it\\phi}\\rangle</span>. For the Gaussian density <span class=\"fl-inline\">p</span>, differentiation gives <span class=\"fl-inline\">\\phi p=-\\sigma_\\phi^2p'</span>. Differentiate <span class=\"fl-inline\">G</span> under the integral and integrate by parts. The Gaussian vanishes at both endpoints.</p><span class=\"fl-display\">G'(t)=i\\int\\phi p(\\phi)e^{it\\phi}\\,d\\phi</span><span class=\"fl-display\">=-\\sigma_\\phi^2tG(t).</span><p>Since <span class=\"fl-inline\">G(0)=1</span>, we have <span class=\"fl-inline\">G(t)=e^{-\\sigma_\\phi^2t^2/2}</span>. The interference term is multiplied by <span class=\"fl-inline\">G(1)</span>, so for unit initial visibility</p><span class=\"fl-display\">\\mathcal V=e^{-\\sigma_\\phi^2/2}.</span><p>An rms phase fluctuation of one radian leaves about <span class=\"fl-inline\">0.607</span> visibility. Doubling the rms fluctuation gives <span class=\"fl-inline\">e^{-2}\\approx0.135</span>, since the variance grows fourfold.</p>",
    "heading": "Worked Example 19 - Gaussian phase noise",
    "kind": "example"
   },
   {
    "body": "<p>An electron starting at rest gains kinetic energy <span class=\"fl-inline\">K=eV</span> across an accelerating voltage of magnitude <span class=\"fl-inline\">V</span>. The approximation <span class=\"fl-inline\">K=p^2/(2m_e)</span> assumes this energy is small compared with <span class=\"fl-inline\">m_ec^2\\simeq511\\,\\mathrm{keV}</span>. The exact relation uses the total energy,</p><span class=\"fl-display\">(m_ec^2+eV)^2=p^2c^2+m_e^2c^4</span><p>Subtract the rest-energy term on both sides and factor the remaining terms.</p><span class=\"fl-display\">p^2=2m_eK\\left(1+\\frac{K}{2m_ec^2}\\right).</span><p>The de Broglie relation <span class=\"fl-inline\">\\lambda=h/p</span> applies in both calculations. A shorter wavelength can improve resolution, but energy spread, lens aberrations, coherence, sample scattering and radiation damage can all limit an image.</p>",
    "heading": "Laboratory 4 - Momentum, voltage, and relativistic correction",
    "major": true
   },
   {
    "body": "<p>How much does the nonrelativistic approximation overestimate the electron wavelength at <span class=\"fl-inline\">150\\,\\mathrm V</span> and <span class=\"fl-inline\">100\\,\\mathrm{kV}</span>?</p><p><b>Solution.</b> Compare each kinetic energy with the rest energy. The ratios <span class=\"fl-inline\">K/(m_ec^2)</span> are <span class=\"fl-inline\">150/511000\\approx2.94\\times10^{-4}</span> and <span class=\"fl-inline\">100/511\\approx0.196</span>. Momentum is inversely proportional to wavelength, so</p><span class=\"fl-display\">\\frac{\\lambda_{\\rm nr}}{\\lambda_{\\rm rel}}-1=\\sqrt{1+\\frac{K}{2m_ec^2}}-1.</span><p>This gives fractional errors of about <span class=\"fl-inline\">0.00734\\%</span> and <span class=\"fl-inline\">4.78\\%</span>, respectively. A one-percent accuracy target allows the first approximation and rules out the second.</p>",
    "heading": "Worked Example 20 - Nonrelativistic validity check",
    "kind": "example"
   },
   {
    "body": "<p>Inserting a controlled phase <span class=\"fl-inline\">\\alpha</span> in one arm changes the bin probability to</p><span class=\"fl-display\">P(x)=P_1(x)+P_2(x)+2\\sqrt{P_1(x)P_2(x)}\\cos [\\delta (x)+\\alpha ]</span><p>Scanning <span class=\"fl-inline\">\\alpha</span> moves maxima into minima while the detector's fixed sensitivity pattern remains in place. In an electron apparatus an electrostatic potential, magnetic flux, path length or biprism geometry can set this phase. Each requires its own relation between the experimental control and <span class=\"fl-inline\">\\alpha</span>.</p>",
    "heading": "Laboratory 5 - Phase shifters and moving fringes",
    "major": true
   },
   {
    "body": "<p>At one bin both paths have the same magnitude and initial phase. Each opening alone gives <span class=\"fl-inline\">100</span> expected counts in a fixed exposure. How many counts should we expect with both open at <span class=\"fl-inline\">\\alpha=0,\\pi/2,\\pi</span>?</p><p><b>Solution.</b> With the same incident flux throughout, the two individual contributions give a baseline of <span class=\"fl-inline\">200</span>. The interference term has amplitude <span class=\"fl-inline\">2\\sqrt{100(100)}=200</span>.</p><span class=\"fl-display\">N(\\alpha)=200(1+\\cos\\alpha).</span><p>The scan gives <span class=\"fl-inline\">400</span>, <span class=\"fl-inline\">200</span> and <span class=\"fl-inline\">0</span> expected counts. Interleave the settings and repeat the one-path measurements. A pure phase change leaves each one-path mean at <span class=\"fl-inline\">100</span>, whereas a change of flux would also affect these controls.</p>",
    "heading": "Worked Example 21 - Half-cycle scan",
    "kind": "example"
   },
   {
    "body": "<p>For equally likely paths, define the path distinguishability by <span class=\"fl-inline\">\\mathcal D=2P_{\\rm guess}-1</span>, using the optimal probability of a correct guess from the marker. A random guess gives zero distinguishability. Let the fringe visibility <span class=\"fl-inline\">\\mathcal V</span> be the difference of the intensity extrema divided by their sum in a phase scan. For the same two-path ensemble,</p><span class=\"fl-display\">\\mathcal D^2+\\mathcal V^2\\le1</span><p>For pure normalized marker states in an ideal balanced interferometer, put <span class=\"fl-inline\">s=|\\langle D_1|D_2\\rangle|</span>. Then <span class=\"fl-inline\">\\mathcal V=s</span> and optimal marker discrimination gives <span class=\"fl-inline\">\\mathcal D=\\sqrt{1-s^2}</span>. These values saturate the bound. Background counts, phase fluctuations and imperfect preparation can reduce the measured contrast further. Comparing a selected subset for one measurement with the full ensemble for the other can make a reported pair misleading.</p>",
    "heading": "Laboratory 6 - Partial distinguishability and a quantitative tradeoff",
    "major": true
   },
   {
    "body": "<p>An experiment reports <span class=\"fl-inline\">\\mathcal V=0.80</span>. How well could a path measurement identify the route for the same equally populated ensemble?</p><p><b>Solution.</b> Solve the bound for the nonnegative distinguishability.</p><span class=\"fl-display\">\\mathcal D\\le\\sqrt{1-0.80^2}=0.60.</span><p>The guessing probability then satisfies <span class=\"fl-inline\">P_{\\rm guess}\\le(1+0.60)/2=0.80</span>. A claimed <b>distinguishability</b> of <span class=\"fl-inline\">0.90</span> would instead imply <span class=\"fl-inline\">0.80^2+0.90^2=1.45</span>, above the bound. Check the definitions, selection of events and calibration before comparing such a pair.</p>",
    "heading": "Worked Example 22 - Tradeoff check",
    "kind": "example"
   },
   {
    "body": "<p>Orthogonal path markers remove interference when the marker is ignored. If the marker is measured in a superposition basis, conditional subensembles can show complementary fringe and antifringe patterns. Adding those subensembles returns the no-fringe total. This is sometimes called quantum erasure because the selected marker basis does not reveal the original path.</p><p>Nothing changes a previously recorded distant event or sends information backward in time. Sorting requires classical comparison of records. The unconditional screen distribution never develops a signal controllable by a later remote choice. The phenomenon is an application of conditional probability and amplitude basis choice, not retrocausality.</p>",
    "heading": "Laboratory 7 - Conditional fringes and quantum erasure",
    "major": true
   },
   {
    "body": "<p>Two equally frequent marker results select complementary fringe patterns. Suppose the conditional densities are <span class=\"fl-inline\">p(x\\mid\\pm)=p_0[1\\pm\\cos\\delta(x)]</span> in a region of nearly constant envelope. What does the unsorted screen show?</p><p><b>Solution.</b> Each conditional density refers to its own subset of trials. Weight it by the probability <span class=\"fl-inline\">1/2</span> of that subset before adding.</p><span class=\"fl-display\">p(x)=\\tfrac12p_0(1+\\cos\\delta)+\\tfrac12p_0(1-\\cos\\delta)=p_0.</span><p>At <span class=\"fl-inline\">\\delta=0</span> the two conditional values are <span class=\"fl-inline\">2p_0</span> and zero. At <span class=\"fl-inline\">\\delta=\\pi</span> they exchange roles. The unweighted sum <span class=\"fl-inline\">2p_0</span> would count two full exposures. The unsorted density has no fringes.</p>",
    "heading": "Worked Example 23 - Fringe plus antifringe",
    "kind": "example"
   },
   {
    "body": "<p>For a two-path pure state the density operator is</p><span class=\"fl-display\">|\\psi\\rangle=a|1\\rangle+b|2\\rangle,\\quad \\rho=|\\psi\\rangle\\langle\\psi|</span><p>The diagonal terms <span class=\"fl-inline\">|a|^2</span> and <span class=\"fl-inline\">|b|^2</span> are the path populations. The off-diagonal terms <span class=\"fl-inline\">ab^*</span> and <span class=\"fl-inline\">a^*b</span> carry the relative phase.</p><p>If path <span class=\"fl-inline\">j</span> leaves a normalized marker state <span class=\"fl-inline\">|m_j\\rangle</span>, the joint state is <span class=\"fl-inline\">a|1\\rangle|m_1\\rangle+b|2\\rangle|m_2\\rangle</span>. Summing over an orthonormal basis of unobserved marker outcomes leaves the path populations unchanged. The upper off-diagonal entry acquires the factor</p><span class=\"fl-display\">\\sum_r\\langle r|m_1\\rangle\\langle m_2|r\\rangle=\\langle m_2|m_1\\rangle.</span><p>The overlap vanishes for orthogonal records. The total probability is preserved.</p>",
    "heading": "Laboratory 8 - Density matrices as a bookkeeping extension",
    "major": true
   },
   {
    "body": "<p>An equal superposition of two paths leaves marker states with real overlap <span class=\"fl-inline\">\\mu=\\langle m_2|m_1\\rangle=0.60</span>. How visible are the fringes at a balanced output?</p><p><b>Solution.</b> Tracing out the marker multiplies <span class=\"fl-inline\">ab^*</span> by <span class=\"fl-inline\">\\mu</span>. For <span class=\"fl-inline\">a=b=1/\\sqrt2</span>, the off-diagonal entry falls from <span class=\"fl-inline\">0.50</span> to <span class=\"fl-inline\">0.30</span>. A phase scan gives</p><span class=\"fl-display\">P_+(\\alpha)=\\tfrac12(1+0.60\\cos\\alpha).</span><p>The extrema are <span class=\"fl-inline\">0.80</span> and <span class=\"fl-inline\">0.20</span>. Their difference divided by their sum is <span class=\"fl-inline\">0.60</span>. For complex overlap the fringe position shifts with the phase of <span class=\"fl-inline\">\\mu</span>, and the visibility is <span class=\"fl-inline\">|\\mu|</span>. Identical markers give unit visibility and orthogonal markers give zero.</p>",
    "heading": "Worked Example 24 - Coherence factor",
    "kind": "example"
   },
   {
    "body": "<p>The uncertainty bound uses standard deviations. A Gaussian packet with a linear phase can attain equality,</p><span class=\"fl-display\">\\Delta x\\Delta p_x=\\frac{\\hbar }2</span><p>A quadratic phase can broaden the momentum distribution without changing the position density. Gaussian shape in position alone does not guarantee equality.</p><p>For an ideal rectangular aperture the abrupt edges give a momentum density with inverse-square tails modulated by oscillations. Its second moment diverges. A diffraction angle measured to the first zero can still be finite. Keep that operational width separate from an RMS momentum spread.</p>",
    "heading": "Laboratory 9 - Gaussian minimum-uncertainty states",
    "major": true
   },
   {
    "body": "<p>A minimum-uncertainty Gaussian has <span class=\"fl-inline\">\\Delta x=s</span>. Prepare another with twice this width. Must the momentum spread halve?</p><p><b>Solution.</b> If both preparations attain the bound, the momentum spreads are</p><span class=\"fl-display\">\\Delta p_x=\\frac{\\hbar}{2s},\\qquad \\Delta p_x'=\\frac{\\hbar}{4s}.</span><p>But a freely expanding packet can double its position width while keeping the original momentum distribution. Its product then becomes <span class=\"fl-inline\">(2s)\\hbar/(2s)=\\hbar</span>, which is allowed. Doubling <span class=\"fl-inline\">\\Delta x</span> halves the lower bound on <span class=\"fl-inline\">\\Delta p_x</span>. Equality requires a separate condition.</p>",
    "heading": "Worked Example 25 - Doubling localization width",
    "kind": "example"
   },
   {
    "body": "<p>The movable plate plays two roles: it can be a momentum meter for path recoil or a position reference defining slit geometry. Quantum uncertainty prevents it from being arbitrarily good at both roles. Precise initial momentum is required to notice a tiny change, while precise position is required to maintain a stable phase reference.</p><p>Mass alone does not evade the logic. For a free massive plate, a given velocity uncertainty corresponds to larger momentum uncertainty, but experimental path kicks and required spatial stability scale with the complete geometry. Cooling, isolation, and squeezing can redistribute uncertainties, yet no state violates the product bound.</p>",
    "heading": "Laboratory 10 - Recoil measurement as a reference-frame problem",
    "major": true
   },
   {
    "body": "<p>A movable plate receives one of two momentum kicks separated by <span class=\"fl-inline\">q&gt;0</span>. In a simple translation model a plate offset <span class=\"fl-inline\">X</span> adds relative phase <span class=\"fl-inline\">qX/\\hbar</span>. Can a narrow momentum distribution resolve the kicks while keeping a stable phase reference?</p><p><b>Solution.</b> The initial plate spreads obey <span class=\"fl-inline\">\\Delta X\\,\\Delta P\\ge\\hbar/2</span>. The RMS spread of the unwrapped phase is therefore bounded by</p><span class=\"fl-display\">\\Delta\\phi=\\frac{q\\Delta X}{\\hbar}\\ge\\frac{q}{2\\Delta P}.</span><p>For a minimum-uncertainty Gaussian prepared with <span class=\"fl-inline\">\\Delta P=q/10</span>, the kicks are ten standard deviations apart but the phase spread is <span class=\"fl-inline\">5</span> radians. To keep that spread at <span class=\"fl-inline\">0.10</span> radian requires <span class=\"fl-inline\">\\Delta P\\ge5q</span>. The two kicked Gaussian momentum distributions then overlap strongly.</p>",
    "heading": "Worked Example 26 - Forward and reverse design choices",
    "kind": "example"
   },
   {
    "body": "<p>Classical ignorance means a definite phase exists but the experimenter does not know it; in principle, monitoring the noise source can sort data and recover fringes. Quantum decoherence means the phase becomes correlated with environmental states. If those states remain coherently accessible, a global measurement could in principle reveal correlations; in practice macroscopic environments disperse information into enormous uncontrolled degrees of freedom.</p><p>Both mechanisms can produce the same reduced density pattern. Diagnose them by controlling environment, monitoring phase noise, changing interaction strength, and testing reversibility. Calling every low-visibility result decoherence without these controls hides ordinary vibration or bandwidth problems.</p>",
    "heading": "Laboratory 11 - Decoherence is not ordinary ignorance alone",
    "major": true
   },
   {
    "body": "<p>A vibration gives each trial a phase offset of <span class=\"fl-inline\">+\\pi/2</span> or <span class=\"fl-inline\">-\\pi/2</span> with equal probability. Can the fringes be recovered if the displacement is logged?</p><p><b>Solution.</b> Without the log, the modulation at phase <span class=\"fl-inline\">\\delta</span> averages to</p><span class=\"fl-display\">\\tfrac12[\\cos(\\delta+\\pi/2)+\\cos(\\delta-\\pi/2)]=0.</span><p>Sort by the logged sign. Each group has a full fringe pattern shifted by a known amount, so the two patterns can be aligned. This requires a reliable phase calibration and enough data in each group.</p><p>If scattered photons also carry orthogonal path records, the interference term within each group is already zero after those photons are ignored. Correcting the mirror motion alone cannot restore it.</p>",
    "heading": "Worked Example 27 - Two averaging mechanisms",
    "kind": "example"
   },
   {
    "body": "<p>Draw a tree from preparation to final records. Branches are alternatives, but whether they interfere depends on whether they rejoin at exactly the same complete final state. Alternatives ending at different detector ports never interfere with each other as one event. Alternatives ending at the same port but different unobserved orthogonal marker states also fail to interfere in port-only statistics. Alternatives identical in every recorded degree can.</p><p>This method prevents slogans from replacing analysis. The question is not whether you personally know the route; it is whether physical states contain the information. Nor is every apparatus component automatically a measurement: a symmetric phase plate can interact without distinguishing paths and preserve coherence.</p>",
    "heading": "Laboratory 12 - Building a rigorous alternative tree",
    "major": true
   },
   {
    "body": "<p>Paths A and B reach detector 1 with identical environment states; path C reaches detector 1 with an orthogonal emitted photon. Add amplitudes for A and B, square their sum, then add the probability for C:</p><span class=\"fl-display\">P_1=|\\phi _A+\\phi _B|^2+|\\phi _C|^2</span><p>Adding all three amplitudes or all three probabilities would each be wrong.</p>",
    "heading": "Worked Example 28 - Three alternatives",
    "kind": "example"
   },
   {
    "body": "<p>An apparatus component interacts strongly with both paths in exactly the same way. Must interference vanish?</p>",
    "heading": "Concept Check 9",
    "kind": "check",
    "answer": "<p>No. If both paths leave the apparatus in the same normalized state <span class=\"fl-inline\">|D\\rangle</span>, their amplitudes factor at a given detector.</p><span class=\"fl-display\">A_1|D\\rangle+A_2|D\\rangle=(A_1+A_2)|D\\rangle.</span><p>The probability is <span class=\"fl-inline\">|A_1+A_2|^2</span>, including the interference term. Even a strong common interaction leaves no path record. Orthogonal final apparatus states would instead remove that term from the detector probability.</p>"
   },
   {
    "body": "<p>Do not confuse alternatives with steps that all occur. If an electron is prepared, passes a lens, and reaches a detector, those are sequential stages; their amplitudes compose through dynamics. If it can reach the same detector through path A or path B, those are alternatives; their amplitudes add when indistinguishable. If it can finish at detector 1 or detector 2, those are exclusive outcomes; their probabilities sum to one.</p><p>Tree diagrams help, but labels must include the complete final state. Two branches that look geometrically separate can interfere after recombination. Two branches at the same position can fail to interfere if polarization, spin, or environment distinguishes them.</p>",
    "heading": "Workshop 13 - Sequential events versus alternative events",
    "major": true
   },
   {
    "body": "<p>An amplitude <i>a<sub>j</sub></i> reaches slit <i>j</i>, and <i>b<sub>j</sub>(x)</i> propagates from that slit to <i>x</i>. The path amplitude is <i>a<sub>j</sub>b<sub>j</sub>(x)</i>, a product across sequential stages. The total is</p><span class=\"fl-display\">\\phi (x)=a_1b_1(x)+a_2b_2(x)</span><p>a sum across alternatives.</p>",
    "heading": "Worked Example 29 - Two stages, two alternatives",
    "kind": "example"
   },
   {
    "body": "<p>Quantum randomness does not suspend energy, momentum, charge, or angular momentum conservation. These laws restrict which final events receive nonzero amplitude and correlate different outcomes. A screen absorbs an electron's charge and energy in each event even though landing position is probabilistic. A which-path photon exchanges momentum with the electron and apparatus, and the complete momentum ledger includes all components.</p><p>Symmetry also shapes amplitudes. Identical paths with mirror symmetry have equal magnitudes at the center. Translating a phase plate changes relative phase while leaving one-path flux approximately fixed. Conservation and symmetry are therefore powerful error checks before interpreting probability.</p>",
    "heading": "Workshop 14 - Conservation laws constrain amplitudes",
    "major": true
   },
   {
    "body": "<p>After observing data, a researcher may update a classical probability for competing hypotheses using Bayes' rule. That change reflects information about a fixed model. Quantum amplitude addition occurs before an outcome and contains phase-dependent cross terms. The two kinds of probability reasoning coexist but should not be conflated.</p><p>For example, counts update belief about whether a phase shifter is miscalibrated. Within each candidate calibration, quantum amplitudes still predict the count distribution. Bayesian uncertainty over phase can average fringes, but it does not turn probabilities themselves into complex amplitudes.</p>",
    "heading": "Workshop 15 - Bayesian updating is not quantum interference",
    "major": true
   },
   {
    "body": "<p>A phase shifter is equally likely to be at <span class=\"fl-inline\">0</span> or <span class=\"fl-inline\">\\pi</span>. At one output of an ideal balanced interferometer the click probabilities are then <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">0</span>. What will an imperfect phase monitor tell us?</p><p><b>Solution.</b> Before reading the monitor the click probability is <span class=\"fl-inline\">\\tfrac12(1)+\\tfrac12(0)=1/2</span>. Suppose the monitor labels either setting correctly with probability <span class=\"fl-inline\">0.90</span>. Bayes' rule gives</p><span class=\"fl-display\">P(0\\mid\\text{label }0)=\\frac{0.90(0.50)}{0.90(0.50)+0.10(0.50)}=0.90.</span><p>The predicted click probabilities are now <span class=\"fl-inline\">0.90</span> and <span class=\"fl-inline\">0.10</span> in the two labeled subsets. A perfect monitor recovers the full complementary patterns. Sorting the trials never changes the unsorted count.</p>",
    "heading": "Worked Example 30 - Unknown phase",
    "kind": "example"
   },
   {
    "body": "<p>Conditional quantum-erasure patterns can be striking, but the remote or unconditioned marginal must remain unchanged by a choice whose result is unavailable locally. This no-signaling check prevents claims of controllable faster-than-light communication. A local observer sees the sum over remote marker outcomes; complementary fringes cancel.</p><p>To verify experimentally, compare local count distributions before receiving marker labels under every remote basis setting. They should agree within uncertainty. Only after classical labels arrive can the local data be partitioned into structured subsets.</p>",
    "heading": "Workshop 16 - No-signaling check for conditional experiments",
    "major": true
   },
   {
    "body": "<p>False visibility can arise from detector gain stripes, source drift synchronized with scanning, nonlinear dead time, background subtraction, mechanical hysteresis, or selecting favorable bins. Lost visibility can arise from vibration, spectral bandwidth, path imbalance, polarization mismatch, finite pixels, multiple scattering, or imperfect collimation.</p><p>A credible experiment interleaves phase settings instead of measuring them in time blocks, masks analysis choices, publishes one-slit controls, and fits count statistics with detector calibration. Replication should move fringes under a physical phase change. A visually wavy plot alone is not evidence.</p>",
    "heading": "Workshop 17 - Sources of systematic error in an interference lab",
    "major": true
   },
   {
    "body": "<p>After each accepted event a detector is blind for <span class=\"fl-inline\">\\tau=1\\,\\mathrm{ms}</span>. Events arriving in that interval do not prolong it. Poisson arrival rates at bright and dark positions are <span class=\"fl-inline\">1000</span> and <span class=\"fl-inline\">200\\,\\mathrm{s^{-1}}</span>. What visibility does the instrument report?</p><p><b>Solution.</b> At true rate <span class=\"fl-inline\">r</span> the mean time between accepted events is the blind interval plus a mean wait <span class=\"fl-inline\">1/r</span> for the next arrival.</p><span class=\"fl-display\">r_{\\rm obs}=\\frac1{\\tau+1/r}=\\frac r{1+r\\tau}.</span><p>The observed rates are <span class=\"fl-inline\">500</span> and about <span class=\"fl-inline\">167\\,\\mathrm{s^{-1}}</span>. Their difference divided by their sum gives visibility <span class=\"fl-inline\">0.50</span>, down from <span class=\"fl-inline\">2/3</span>.</p><p>Halving the incident rates gives about <span class=\"fl-inline\">333</span> and <span class=\"fl-inline\">91\\,\\mathrm{s^{-1}}</span>, so the apparent visibility rises to <span class=\"fl-inline\">4/7</span>. Inverting the rate formula below saturation should recover the same true visibility in both runs.</p>",
    "heading": "Worked Example 31 - Dead-time bias",
    "kind": "example"
   },
   {
    "body": "<p>When a wave packet remains narrow relative to the scale on which forces vary and decoherence continually localizes relevant variables, its center can approximately follow Newtonian motion. This is why cloud-chamber tracks and macroscopic trajectories are useful. The approximation does not assign a path to an unmeasured coherent two-slit alternative where interference is essential.</p><p>The correct question is not whether trajectories are forbidden words. It is which experiment and theory make a trajectory-like variable predictive. A localized monitored packet supports one; a coherent superposition may not support a context-independent classical route.</p>",
    "heading": "Workshop 18 - Classical paths as approximations",
    "major": true
   },
   {
    "body": "<p>Before finalizing any solution, ask seven questions. What is the complete event? Are alternatives distinguishable? Did I add amplitudes before squaring? Are probabilities normalized over exclusive outcomes? Did I keep relative phase? Could finite resolution average the pattern? Does an uncertainty use standard deviations with compatible units?</p><p>Then test limits: remove one path, set phases equal, set them opposite, make marker states identical, make them orthogonal, and let ℏ become negligible compared with action scales. A correct expression should turn smoothly into the corresponding one-path, bright, dark, coherent, incoherent, and classical approximations.</p>",
    "heading": "Workshop 19 - Final reasoning audit",
    "major": true
   },
   {
    "body": "<p>A calculation gives negative probability at a dark fringe. What failed?</p>",
    "heading": "Concept Check 10",
    "kind": "check",
    "answer": "<p>Interference can make a cross term negative, but the complete absolute square cannot be negative. The amplitude expansion, normalization, or approximation was mishandled.</p>"
   },
   {
    "body": "<p>Quantum effects become prominent when alternative actions differ by amounts comparable with ℏ. A path contribution carries phase proportional to action divided by ℏ. When many nearby paths have rapidly varying phases, most cancel and stationary-action regions dominate, helping classical motion emerge. This broader viewpoint connects the two-slit phase difference to mechanics without claiming that the introductory chapter derives path integrals.</p><p>A tiny geometric displacement can matter for electrons because their wavelength is tiny and phase accumulates rapidly. Conversely, a mechanically large motion can be irrelevant if it adds the same phase to both paths. Only relative phase enters interference.</p>",
    "heading": "Workshop 20 - Phase-space scale and action",
    "major": true
   },
   {
    "body": "<p>One path lengthens by <span class=\"fl-inline\">\\lambda/20</span> at a nominally bright bin. How much signal is lost? Does such a shift always reduce fringe visibility?</p><p><b>Solution.</b> The extra phase is <span class=\"fl-inline\">\\epsilon=2\\pi/20\\approx0.314</span> radian. With equal amplitudes of magnitude <span class=\"fl-inline\">a</span>, divide the new intensity by the initial peak <span class=\"fl-inline\">4a^2</span>.</p><span class=\"fl-display\">\\frac{|a+ae^{i\\epsilon}|^2}{4a^2}=\\cos^2\\frac{\\epsilon}{2}\\approx0.976.</span><p>This bin loses about <span class=\"fl-inline\">2.45\\%</span>. A fixed shift moves the fringes and leaves their visibility unchanged. Randomly alternating between equal positive and negative shifts instead multiplies the modulation by <span class=\"fl-inline\">\\cos\\epsilon\\approx0.951</span>.</p>",
    "heading": "Worked Example 32 - Phase sensitivity",
    "kind": "example"
   },
   {
    "body": "<p>A source may emit several energies or transverse directions. Each coherent component produces its own fringe phase and spacing; if source labels are unobserved and mutually incoherent, observed probability is a weighted sum of component probabilities. Broad energy spread can wash out fringes because different wavelengths place maxima at different positions.</p><p>This is distinct from path incoherence within one component, although both reduce the final cross term. Energy filtering or heralding narrows the preparation at the cost of rate. State preparation belongs in the complete-event definition.</p>",
    "heading": "Workshop 21 - Mixed preparations",
    "major": true
   },
   {
    "body": "<p>An incoherent mixture contains equal contributions of wavelengths <span class=\"fl-inline\">\\lambda</span> and <span class=\"fl-inline\">1.05\\lambda</span>, each producing unit-visibility fringes with the same mean. At what path difference <span class=\"fl-inline\">L</span> does the modulation first disappear?</p><p><b>Solution.</b> Write the two phases as <span class=\"fl-inline\">u=2\\pi L/\\lambda</span> and <span class=\"fl-inline\">v=2\\pi L/(1.05\\lambda)</span>. Averaging the two cosines gives</p><span class=\"fl-display\">\\tfrac12(\\cos u+\\cos v)=\\cos\\frac{u+v}{2}\\cos\\frac{u-v}{2}.</span><p>Since <span class=\"fl-inline\">1-1/1.05=1/21</span>, the envelope is <span class=\"fl-inline\">|\\cos(\\pi L/(21\\lambda))|</span>. It first vanishes at <span class=\"fl-inline\">L=10.5\\lambda</span> and returns to unity at <span class=\"fl-inline\">21\\lambda</span>. Two discrete wavelengths can give revivals. A broad continuous spectrum need not show this periodic return.</p>",
    "heading": "Worked Example 33 - Two wavelengths",
    "kind": "example"
   },
   {
    "body": "<p>Quantum mechanics is mysterious in the sense that its rules resist classical visualization, not in the sense that predictions are vague. Use precise verbs: amplitudes superpose, events are detected, records distinguish, states become entangled, probabilities normalize, and distributions are measured. Avoid saying an electron knows, decides, senses observation, or changes because a person looked.</p><p>Interpretive curiosity is legitimate, but empirical statements should remain shared. Different interpretations must agree on detector probabilities, marker correlations, and uncertainty tests within their common domain. A learner who can calculate those results, design controls, and state assumptions has understood the chapter even without adopting one preferred picture.</p>",
    "heading": "Workshop 22 - Scientific language for the mystery",
    "major": true
   },
   {
    "body": "<p>Take an interference proposal and write its event tree. Check position, polarization, spin, vibration, emitted radiation, timing and detector state for path records. Mark identical and orthogonal final states. Predict the distribution by grouping coherent branches, then propose a controlled change that varies one marker overlap continuously.</p>",
    "heading": "Final transfer exercise",
    "major": true,
    "kind": "check",
    "answer": "<p><b>One proposal.</b> Split a horizontally polarized photon into two equal paths. Rotate its polarization by an angle <span class=\"fl-inline\">\\theta</span> in the second arm. Recombine with a balanced splitter and scan the relative phase <span class=\"fl-inline\">\\delta</span>. Match position, arrival time and spectrum, and assume no other path record in the apparatus or environment.</p><p><b>Branches.</b> At the plus port the horizontal component receives both path amplitudes. The vertical component receives only a contribution from the rotated arm.</p><span class=\"fl-display\">A_H=\\frac{1+e^{i\\delta}\\cos\\theta}{2},\\qquad A_V=\\frac{e^{i\\delta}\\sin\\theta}{2}.</span><p>A detector that ignores polarization still sums probabilities for the orthogonal <span class=\"fl-inline\">H</span> and <span class=\"fl-inline\">V</span> states. Expanding the two squares gives</p><span class=\"fl-display\">P_+=|A_H|^2+|A_V|^2=\\frac{1+\\cos\\theta\\cos\\delta}{2}.</span><p>Changing the relative sign at the other port gives <span class=\"fl-inline\">P_-=1-P_+</span>. The marker overlap is <span class=\"fl-inline\">\\cos\\theta</span>. Turn the rotator from <span class=\"fl-inline\">0</span> to <span class=\"fl-inline\">90^\\circ</span> to reduce visibility continuously from one to zero. At <span class=\"fl-inline\">60^\\circ</span>, a phase scan should range from <span class=\"fl-inline\">1/4</span> to <span class=\"fl-inline\">3/4</span> at either port.</p>"
   },
   {
    "body": "<p>Interference data should not be collected until a visually pleasing pattern appears and then stopped. Set exposure, binning, excluded intervals, phase points, and fit model before examining the final result. Otherwise optional stopping and flexible analysis inflate apparent evidence. Monitor source flux and apparatus drift in independent channels, and preserve raw time tags so alternative systematic models can be tested.</p><p>Report both statistical and systematic uncertainty. More events shrink counting noise but do not repair an uncalibrated phase shifter, nonlinear detector, or unstable slit spacing. A robust result survives reasonable bin changes, separate-day replication, and blinded analysis choices.</p>",
    "heading": "Workshop 23 - Reproducibility and stopping rules",
    "major": true
   },
   {
    "body": "<p>How many accepted events are needed to estimate a bin probability <span class=\"fl-inline\">p=0.10</span> with about <span class=\"fl-inline\">2\\%</span> relative counting uncertainty?</p><p><b>Solution.</b> Estimate a count's relative Poisson error as <span class=\"fl-inline\">1/\\sqrt{N_i}</span>. Setting this to <span class=\"fl-inline\">0.02</span> requires about <span class=\"fl-inline\">2500</span> bin events, so the planned total is <span class=\"fl-inline\">2500/0.10=25{,}000</span>.</p><p>If the total <span class=\"fl-inline\">N</span> is fixed and each event independently hits the bin with probability <span class=\"fl-inline\">p</span>, use the binomial variance instead.</p><span class=\"fl-display\">\\frac{\\sigma_{\\hat p}}{p}=\\sqrt{\\frac{1-p}{Np}},\\qquad N=\\frac{0.90}{0.10(0.02)^2}=22{,}500.</span><p>The Poisson plan is slightly conservative for a fixed sample. Both estimates describe one standard deviation and leave out extra uncertainty from background subtraction and fitted parameters.</p>",
    "heading": "Worked Example 34 - Exposure planning",
    "kind": "example"
   },
   {
    "body": "<p>Why can ten times more data leave a wrong conclusion unchanged?</p>",
    "heading": "Concept Check 11",
    "kind": "check",
    "answer": "<p>Random uncertainty shrinks only by about <i>√(10)</i>, while a shared systematic bias remains. Precision is not accuracy.</p><p>At mastery, you should be able to explain the same experiment three ways: with complex-arrow geometry, with complete-event alternatives, and with a physical marker-state description. Agreement among those views is a powerful check. When they disagree, inspect whether you changed the event definition, ignored a record, or squared before the coherent sum was complete.</p><p>Always finish by checking normalization, units, phase limits, and physical distinguishability.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 30,
  "groups": [
   {
    "body": "<ul><li>Classical bullet routes form an ordinary probability mixture.</li><li>Classical wave amplitudes superpose, and their squared magnitude contains a phase-dependent cross term.</li><li>Electrons arrive as whole localized events yet build an interference probability distribution.</li><li>One-at-a-time operation does not remove electron interference.</li><li>Quantum theory assigns complex amplitudes and uses the Born rule <i>P=|φ|<sup>2</sup></i>.</li><li>Indistinguishable alternatives require amplitude addition; recorded alternatives require probability addition.</li><li>Closing a slit changes the complete amplitude, not merely a hidden subpopulation.</li><li>A which-path photon creates a physical record and removes or reduces interference.</li><li>Dimming fixed-wavelength light reduces the tagged fraction, not photon momentum.</li><li>Increasing wavelength softens recoil but degrades path resolution.</li><li>Marker-state overlap controls partial interference in a modern description.</li><li>Quantum mechanics predicts stable event probabilities without generally predicting an individual outcome.</li><li>Position and momentum standard deviations obey <i>Δ xΔ p<sub>x</sub>≥</i>ℏ<i>/2</i>.</li><li>A recoil-based path measurement makes the slit plate's position too uncertain to preserve fringe phase.</li><li>Macroscopic classical behavior follows from tiny wavelengths, coarse resolution, and decoherence.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">P_{12}=P_1+P_2</span><p>for consistently weighted exclusive routes.</p>",
    "heading": "Classical mixture"
   },
   {
    "body": "<span class=\"fl-display\">P=|\\phi _1+\\phi _2|^2=P_1+P_2+2\\sqrt{P_1P_2}\\cos \\delta</span>",
    "heading": "Amplitude interference"
   },
   {
    "body": "<span class=\"fl-display\">P_{\\max,\\min}=(\\sqrt{P_1}\\pm\\sqrt{P_2})^2</span><span class=\"fl-display\">\\mathcal V=\\frac{P_{\\max}-P_{\\min}}{P_{\\max}+P_{\\min}}</span>",
    "heading": "Extrema and visibility"
   },
   {
    "body": "<span class=\"fl-display\">\\delta =\\frac{2\\pi\\Delta r}{\\lambda }</span>",
    "heading": "Phase from path difference"
   },
   {
    "body": "<span class=\"fl-display\">\\lambda =\\frac hp,\\quad \\Delta x\\approx \\frac{\\lambda  L}d</span>",
    "heading": "Matter wavelength and fringe spacing"
   },
   {
    "body": "<span class=\"fl-display\">E_\\gamma =\\frac{hc}{\\lambda },\\quad  p_\\gamma =\\frac h{\\lambda }</span>",
    "heading": "Photon energy and momentum"
   },
   {
    "body": "<span class=\"fl-display\">P=|\\phi |^2</span><span class=\"fl-display\">\\phi =\\sum_j\\phi _j\\quad \\text{for indistinguishable alternatives}</span><span class=\"fl-display\">P=\\sum_j P_j\\quad \\text{for recorded exclusive alternatives}</span>",
    "heading": "Born rule and alternative rules"
   },
   {
    "body": "<span class=\"fl-display\">\\Delta x\\Delta p_x\\ge\\frac{\\hbar }2</span>",
    "heading": "Uncertainty"
   },
   {
    "body": "<p><b>Amplitude:</b> Complex number whose absolute square contributes a probability.</p><p><b>Born rule:</b> Rule <i>P=|φ|<sup>2</sup></i> connecting amplitude to probability.</p><p><b>Coherence:</b> Preservation of a stable phase relation between alternatives.</p><p><b>Complementarity:</b> Mutual limitation on displaying interference and obtaining distinguishing alternative records in one setup.</p><p><b>Decoherence:</b> Suppression of interference when alternatives become correlated with uncontrolled or ignored degrees of freedom.</p><p><b>de Broglie wavelength:</b> Matter wavelength <i>h/p</i>.</p><p><b>Distinguishable alternatives:</b> Alternatives correlated with physically separable records or final states.</p><p><b>Event:</b> Specified preparation-to-outcome occurrence for which quantum theory assigns a probability.</p><p><b>Fringe visibility:</b> Normalized contrast between interference maximum and minimum.</p><p><b>Ideal experiment:</b> Idealization in which relevant initial and final conditions are specified.</p><p><b>Interference term:</b> Phase-dependent cross term produced by squaring a sum of amplitudes.</p><p><b>Marker state:</b> Detector or environmental state correlated with an alternative.</p><p><b>Probability density:</b> Probability per unit continuous coordinate, integrated over a region to obtain probability.</p><p><b>Which-path information:</b> Physical information capable of distinguishing alternatives.</p><p><b>Uncertainty relation:</b> Lower bound on the product of statistical spreads for noncommuting observables.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
