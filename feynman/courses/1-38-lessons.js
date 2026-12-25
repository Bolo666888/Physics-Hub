Feynman.add('1-38', 'lessons', [
 {
  "id": "1",
  "title": "Probability wave amplitudes",
  "page": 3,
  "groups": [
   {
    "body": "<p>A quantum description assigns a complex probability amplitude to each alternative event. For a position measurement the amplitude may be written as a function <i>ψ(</i> <b><i>r</i></b> <i>,t)</i>. The experimentally testable position density is not the amplitude itself but its absolute square, <i>|ψ|<sup>2</sup></i>. Complex phase therefore matters indirectly: two alternatives may have equal individual probabilities yet interfere constructively or destructively when their amplitudes are added before squaring. This is the precise conceptual bridge between the wave-like pattern and particle-like localized detections.</p><p>A spatially and temporally sinusoidal amplitude has the form <i>A </i><span class=\"fl-inline\">e^{i(\\mathbf{k}\\cdot\\mathbf{r}-\\omega t)}</span>. Its squared magnitude is constant, so this ideal state has perfectly specified wave vector but no preferred position. Quantum theory identifies its energy and momentum through</p><span class=\"fl-display\">E=\\hbar \\omega ,\\quad \\mathbf p=\\hbar \\mathbf k</span><p>These relations do not say that an electron is literally a classical water wave. They say that the phase variation of the amplitude encodes the momentum that a detector may reveal. A localized state must be assembled from many wave numbers. Fourier synthesis then makes the tradeoff unavoidable: a packet narrow in position has a broad spectrum of <i>k</i>, whereas an almost monochromatic packet extends over a long region. Normalization, <i>∫ |ψ|<sup>2</sup>d<sup>3</sup>r=1</i>, expresses certainty that the particle will be found somewhere in the domain.</p><p>The wave and particle vocabularies are therefore limiting descriptions of one predictive framework. The wave language is useful while alternatives remain coherent; the particle language is useful for individual source and detector records. Confusing either picture with a hidden classical mechanism creates contradictions that the amplitude rules avoid.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-38T-04-22.webp\" alt=\"Complex path amplitudes add and can reinforce or cancel · amplitude 1 · amplitude 2 · probability · |sum| squared\"></button><figcaption>Complex amplitudes add before their squared magnitude becomes a detection probability.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> Find the momentum of a photon of wavelength <span class=\"fl-inline\">500\\,\\mathrm{nm}</span> in vacuum.</p><p><b>Solution.</b> A photon has energy <span class=\"fl-inline\">hf</span> and momentum magnitude <span class=\"fl-inline\">E/c</span>. Use <span class=\"fl-inline\">f=c/\\lambda</span> to eliminate frequency, then convert the wavelength to meters.</p><span class=\"fl-display\">p=\\frac{hf}{c}=\\frac{h}{\\lambda}</span><span class=\"fl-display\">p=\\frac{6.626\\times10^{-34}\\,\\mathrm{J\\,s}}{5.00\\times10^{-7}\\,\\mathrm{m}}</span><span class=\"fl-display\">=1.33\\times10^{-27}\\,\\mathrm{kg\\,m/s}.</span><p>As a check, <span class=\"fl-inline\">pc</span> is about <span class=\"fl-inline\">3.98\\times10^{-19}\\,\\mathrm J</span> using <span class=\"fl-inline\">c\\simeq 3.00\\times10^8\\,\\mathrm{m/s}</span>. The momentum per photon is tiny. A surface absorbing <span class=\"fl-inline\">N</span> such photons per second at normal incidence feels a steady average force <span class=\"fl-inline\">Np</span>.</p>",
    "heading": "Worked Example 1 - Photon momentum from wavelength",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the wave-number spread and momentum spread of a packet localized to <span class=\"fl-inline\">2.0\\,\\mathrm{nm}</span>. Use <span class=\"fl-inline\">\\Delta k\\sim 1/\\Delta x</span>.</p><p><b>Solution.</b> Across the packet, two plane waves separated by <span class=\"fl-inline\">\\Delta k</span> pick up a relative phase <span class=\"fl-inline\">\\Delta k\\,\\Delta x</span>. A phase change of order one radian lets the waves add near the center and begin to cancel elsewhere.</p><span class=\"fl-display\">\\Delta k\\sim\\frac{1}{2.0\\times10^{-9}\\,\\mathrm m}</span><span class=\"fl-display\">=5.0\\times10^8\\,\\mathrm{m^{-1}}.</span><p>Since each component has momentum <span class=\"fl-inline\">\\hbar k</span>, multiplying the width by <span class=\"fl-inline\">\\hbar</span> gives</p><span class=\"fl-display\">\\Delta p\\sim\\hbar\\Delta k\\sim 5.3\\times10^{-26}\\,\\mathrm{kg\\,m/s}.</span><p>Halving the spatial width doubles both spreads for packets of the same shape. The numerical coefficient depends on the shape and the definition of width.</p>",
    "heading": "Worked Example 2 - Wave-packet scale",
    "kind": "example"
   },
   {
    "body": "<p>Two alternatives each have probability one quarter when isolated. May their combined probability be zero?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>Yes. For indistinguishable alternatives with a stable phase difference of <span class=\"fl-inline\">\\pi</span>, the amplitudes can be <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">-1/2</span>. Each alone gives <span class=\"fl-inline\">1/4</span>, but together they give</p><span class=\"fl-display\">P=\\left|\\tfrac12-\\tfrac12\\right|^2=0.</span><p>Randomizing the relative phase removes the interference on average. Then the same two contributions give an average probability of <span class=\"fl-inline\">1/2</span>.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Measurement of position and momentum",
  "page": 5,
  "groups": [
   {
    "body": "<p>Send a beam with nearly horizontal momentum through a slit of width <i>B</i>. Passage through the slit prepares the transverse position within a region of order <i>B</i>. The transmitted amplitude diffracts through an angular width of order <i>θ~λ/B</i>. For a narrow diffraction angle, the transverse momentum spread is <i>Δ p<sub>y</sub>~ pθ</i>. Combining this with de Broglie's relation <i>p=h/λ</i> gives an order-of-magnitude product <i>Δ yΔ p<sub>y</sub>~ h</i>. With standard deviations and a careful Fourier proof, the rigorous inequality is</p><span class=\"fl-display\">\\Delta y\\Delta p_y\\ge\\frac{\\hbar }2</span><p>The slit is not merely a clumsy instrument that kicks an otherwise perfectly known trajectory. It defines a new preparation. Narrowing the aperture sharpens the position distribution while necessarily widening the coherent range of transverse wave numbers. A recoil analysis of the apparatus can be consistent with the same limit, but uncertainty is already present in the state; it is not explained solely by uncontrolled mechanical disturbance.</p><p>Finite wave trains give the same lesson. A train of length <i>L</i> cannot have a unique wave number; a useful resolution estimate is <i>Δ k~2π/L</i>. A signal lasting time <i>T</i> similarly has <i>Δω~2π/T</i>. The numerical constants depend on the chosen definition of width and packet shape, so one must not mix a first-zero estimate with a standard-deviation inequality. The invariant message is that localization requires bandwidth.</p><p>Feynman's diffraction-grating argument makes the spatial statement operational. A grating with <i>N</i> illuminated lines observed in order <i>m</i> has resolving power</p><span class=\"fl-display\">\\frac{\\Delta\\lambda }{\\lambda }\\sim\\frac1{Nm}</span><p>The path difference sampled across the grating is <i>L=Nmλ</i>, so</p><span class=\"fl-display\">\\frac{\\Delta\\lambda }{\\lambda ^2}\\sim\\frac1L,\\quad \\Delta k=2\\pi\\Delta\\left(\\frac1{\\lambda }\\right)\\sim\\frac{2\\pi}L</span><p>A packet shorter than <i>L</i> cannot illuminate the full resolving aperture coherently at one time, so the observed line broadens. This is first a wave-resolution fact; quantum mechanics turns it into a momentum statement through <i>p=</i>ℏ <i>k</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-38T-07-23.webp\" alt=\"Resolving position with a probe disturbs transverse momentum · probe photon · momentum recoil · detector · position clue\"></button><figcaption>A narrow slit localizes a particle while diffraction broadens its transverse momentum.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> Electrons of wavelength <span class=\"fl-inline\">0.050\\,\\mathrm{nm}</span> pass through a uniformly illuminated slit of width <span class=\"fl-inline\">B=10\\,\\mathrm{nm}</span>. Estimate the first far-field minimum angle.</p><p><b>Solution.</b> Pair each point in the top half with a point <span class=\"fl-inline\">B/2</span> lower. The waves from a pair cancel when their paths to the detector differ by half a wavelength.</p><span class=\"fl-display\">\\frac B2\\sin\\theta=\\frac{\\lambda}{2}</span><span class=\"fl-display\">\\sin\\theta=\\frac{0.050}{10}=0.0050.</span><p>The aperture spans 200 wavelengths, so <span class=\"fl-inline\">\\theta\\simeq 5.0\\times10^{-3}\\,\\mathrm{rad}</span> is small. The two minima lie on opposite sides of the central beam. The spot between them spans a range of transverse momenta <span class=\"fl-inline\">p\\sin\\theta</span> even for well-collimated incident electrons.</p>",
    "heading": "Worked Example 3 - Electron slit diffraction",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A particle has transverse position standard deviation <span class=\"fl-inline\">0.20\\,\\mathrm{nm}</span>. Find the least allowed transverse momentum standard deviation.</p><p><b>Solution.</b> For standard deviations the uncertainty relation is <span class=\"fl-inline\">\\Delta y\\,\\Delta p_y\\ge\\hbar/2</span>. Divide by the positive position spread and convert to SI units.</p><span class=\"fl-display\">\\Delta p_y\\ge\\frac{\\hbar}{2\\Delta y}</span><span class=\"fl-display\">=\\frac{1.055\\times10^{-34}\\,\\mathrm{J\\,s}}{4.0\\times10^{-10}\\,\\mathrm m}</span><span class=\"fl-display\">\\simeq 2.6\\times10^{-25}\\,\\mathrm{kg\\,m/s}.</span><p>A minimum-uncertainty Gaussian can attain this value. Other states with the same position width can have larger momentum spreads. Halving <span class=\"fl-inline\">\\Delta y</span> doubles the lower bound.</p>",
    "heading": "Worked Example 4 - Uncertainty lower bound",
    "kind": "example"
   },
   {
    "body": "<p>Does a narrow slit prove that the apparatus gave each electron one definite random kick?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. A recoil account can be consistent, but the diffraction pattern follows from the transmitted amplitude's wave-number spread and does not require a hidden definite kick.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Crystal diffraction",
  "page": 8,
  "groups": [
   {
    "body": "<p>A crystal provides a three-dimensional periodic array of scatterers. Consider a family of parallel planes separated by perpendicular distance <i>d</i>. A wave reflected from the deeper plane travels an extra distance <i>2dsinθ</i>, where <i>θ</i> is measured from the plane. Coherent reinforcement occurs when</p><span class=\"fl-display\">2d\\sin \\theta =n\\lambda ,\\quad  n=1,2,3,\\ldots</span><p>This Bragg condition applies to x rays, electrons, neutrons, or any coherent beam with a wavelength comparable to lattice spacing. It is evidence for wave-like propagation of material particles, not evidence that detections cease to be localized.</p><p>Geometry predicts where reflections may occur; the contents of the repeating unit cell determine their intensities. Scattering amplitudes from atoms inside a cell can cancel, producing systematic absences even when a simple plane-spacing equation seems to allow a reflection. Therefore the locations and symmetries of spots reveal the lattice, while the measured intensities contain information about the internal arrangement and species. One may not select arbitrary nonadjacent planes and call their separation <i>d</i> without accounting for intervening scatterers.</p><p>If <i>λ&gt;2d</i>, then no nonzero Bragg order is possible because <i>sinθ≤1</i>. This helps explain why long-wavelength radiation can pass without being Bragg-reflected by very fine planes. Slow neutrons can be filtered by propagation through an appropriate crystal: wavelengths that cannot satisfy a scattering condition are preferentially transmitted, whereas shorter components are redirected. Real diffraction also depends on finite crystal size, defects, temperature motion, absorption, and the instrumental resolution.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-38T-09-19.webp\" alt=\"Neighboring crystal planes reinforce at the Bragg angles · path difference\"></button><figcaption>Waves scattered from adjacent crystal planes reinforce when their path difference is integral.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> X rays of wavelength <span class=\"fl-inline\">\\lambda=0.154\\,\\mathrm{nm}</span> scatter from planes spaced <span class=\"fl-inline\">d=0.200\\,\\mathrm{nm}</span> apart. Find the first-order glancing angle.</p><p><b>Solution.</b> The ray scattered by the next plane travels an extra <span class=\"fl-inline\">d\\sin\\theta</span> on the way in and the same on the way out. For the first maximum, that total must equal one wavelength.</p><span class=\"fl-display\">2d\\sin\\theta=\\lambda</span><span class=\"fl-display\">\\sin\\theta=\\frac{0.154}{2(0.200)}=0.385.</span><p>The ratio is less than one, so the angle exists. Taking the inverse sine gives <span class=\"fl-inline\">\\theta\\simeq22.6^\\circ</span> measured from the planes. A detector measuring the deflection of the beam would read <span class=\"fl-inline\">2\\theta\\simeq45.3^\\circ</span> using the unrounded angle.</p>",
    "heading": "Worked Example 5 - Bragg angle",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Can second order occur for <span class=\"fl-inline\">\\lambda=0.30\\,\\mathrm{nm}</span> and <span class=\"fl-inline\">d=0.25\\,\\mathrm{nm}</span>?</p><p><b>Solution.</b> Rotating the planes can only vary the path difference up to <span class=\"fl-inline\">2d=0.50\\,\\mathrm{nm}</span>. The second order requires <span class=\"fl-inline\">2\\lambda=0.60\\,\\mathrm{nm}</span>. Equivalently, Bragg's law would require</p><span class=\"fl-display\">\\sin\\theta=\\frac{2\\lambda}{2d}=1.20.</span><p>No real angle works. The first order requires <span class=\"fl-inline\">\\sin\\theta=0.60</span>, so it is geometrically possible. Whether it is bright depends on how the atoms in each unit cell scatter.</p>",
    "heading": "Worked Example 6 - Missing Bragg order",
    "kind": "example"
   },
   {
    "body": "<p>If Bragg geometry allows a spot, must a real crystal show it?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. Scattering amplitudes inside the unit cell may cancel, and finite resolution, absorption, or disorder can also suppress a reflection.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The size of an atom",
  "page": 10,
  "groups": [
   {
    "body": "<p>Classical electrodynamics alone does not provide a stable size for an atom: a radiating orbiting electron would lose energy, while opposite charges lower their electrostatic energy by approaching. Quantum localization supplies the missing competing trend. If an electron is confined to a region of radius <i>a</i>, its characteristic momentum is of order ℏ<i>/a</i>, so its kinetic energy scale is ℏ<i><sup>2</sup>/(2ma<sup>2</sup>)</i>. For hydrogen the attractive Coulomb energy scale is <i>-e<sup>2</sup>/(4πε<sub>0</sub>a)</i>. The estimate</p><span class=\"fl-display\">E(a)=\\frac{\\hbar ^2}{2ma^2}-\\frac{e^2}{4\\pi\\epsilon _0a}</span><p>has a minimum. Differentiation yields the characteristic radius</p><span class=\"fl-display\">a_0=\\frac{4\\pi\\epsilon _0\\hbar ^2}{me^2}=5.29\\times10^{-11}\\ \\mathrm m</span><p>and substitution gives <i>E<sub>0</sub>=-13.6 eV</i>. The negative sign means the atom is bound relative to the convention that a separated proton and electron at rest have zero energy. Supplying <i>13.6 eV</i> ionizes ground-state hydrogen.</p><p>This argument is a variational scale estimate, not a complete solution of the Schrödinger equation. Its success in hydrogen partly reflects a fortunate choice of coefficients and the exact Coulomb ground-state scale. It nevertheless exposes a general stability mechanism: squeezing electronic matter increases momentum spread and kinetic energy. In many-electron matter, the exclusion principle adds another resistance: at most two electrons of opposite spin can occupy the same spatial orbital, so further electrons must enter other states. Atomic solidity must not be attributed to uncertainty alone or to electrostatic repulsion alone.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-38T-11-19.webp\" alt=\"Atomic confinement links position scale to momentum scale · wide slit narrow slit\"></button><figcaption>Confinement energy rises at small radius while Coulomb attraction favors smaller radius.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> Find the speed of a neutron with wavelength <span class=\"fl-inline\">0.40\\,\\mathrm{nm}</span>. Use <span class=\"fl-inline\">m_n=1.675\\times10^{-27}\\,\\mathrm{kg}</span>.</p><p><b>Solution.</b> The wavelength determines the momentum <span class=\"fl-inline\">p=h/\\lambda</span>. Try the low-speed relation <span class=\"fl-inline\">p=m_nv</span> and check it afterward.</p><span class=\"fl-display\">p=\\frac{6.626\\times10^{-34}\\,\\mathrm{J\\,s}}{4.0\\times10^{-10}\\,\\mathrm m}</span><span class=\"fl-display\">\\simeq 1.66\\times10^{-24}\\,\\mathrm{kg\\,m/s}.</span><p>Dividing by the neutron mass gives <span class=\"fl-inline\">v\\simeq9.9\\times10^2\\,\\mathrm{m/s}</span>. This is only about <span class=\"fl-inline\">3.3\\times10^{-6}</span> times the speed of light, which justifies the approximation. Doubling the wavelength would halve the speed.</p>",
    "heading": "Worked Example 7 - Neutron de Broglie speed",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Minimize <span class=\"fl-inline\">E(a)=A/a^2-B/a</span> for positive constants <span class=\"fl-inline\">A,B</span> and radius <span class=\"fl-inline\">a&gt;0</span>.</p><p><b>Solution.</b> A smaller radius raises the localization cost and makes the attraction stronger. Collect the two terms in the slope over a common denominator.</p><span class=\"fl-display\">\\frac{dE}{da}=\\frac{Ba-2A}{a^3}.</span><p>The denominator is positive, so the slope changes from negative to positive at <span class=\"fl-inline\">a_*=2A/B</span>. At this point <span class=\"fl-inline\">E''(a_*)=B/a_*^3&gt;0</span>. Substitution gives the binding energy scale.</p><span class=\"fl-display\">E(a_*)=\\frac{B^2}{4A}-\\frac{B^2}{2A}</span><span class=\"fl-display\">=-\\frac{B^2}{4A}.</span><p>The energy tends to positive infinity as <span class=\"fl-inline\">a\\to0</span> and to zero from below as <span class=\"fl-inline\">a\\to\\infty</span>. The stationary point is the global minimum.</p>",
    "heading": "Worked Example 8 - Minimizing an atomic scale",
    "kind": "example"
   },
   {
    "body": "<p>Why does the electron not lower its energy indefinitely by approaching the proton?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>Halve the radius of the localized state. The uncertainty in momentum roughly doubles, so the kinetic energy grows by a factor of four. The magnitude of the attractive energy only doubles. At sufficiently small radii the kinetic cost wins, and squeezing the state further raises its energy.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Energy levels",
  "page": 12,
  "groups": [
   {
    "body": "<p>Confined quantum amplitudes have discrete stationary modes, much as a finite resonator supports selected normal frequencies. Because <i>E=</i>ℏ<i>ω</i>, discrete temporal frequencies correspond to discrete bound-state energies. The continuum begins when the electron is unbound; positive energies need not belong to the same discrete ladder.</p><p>An atom initially in an excited level <i>E<sub>i</sub></i> may emit light while reaching a lower level <i>E<sub>f</sub></i>. Energy conservation fixes the photon angular frequency:</p><span class=\"fl-display\">\\hbar \\omega _{if}=E_i-E_f</span><p>Absorption reverses the bookkeeping: a photon can promote the system when its energy matches an allowed difference and other selection conditions are satisfied. The energy levels are properties of the system; observed line frequencies are differences between pairs of levels. A spectrum therefore need not be an evenly spaced list.</p><p>If three levels obey <i>E<sub>3</sub>&gt;E<sub>1</sub>&gt;E<sub>0</sub></i>, then</p><span class=\"fl-display\">\\omega _{30}=\\omega _{31}+\\omega _{10}</span><p>This frequency arithmetic is the Ritz combination principle. It follows from a shared set of energy levels and offers a powerful consistency test for line assignments. It does not claim that every algebraic difference must appear strongly: transition probabilities, angular momentum, parity, population, and detector sensitivity can suppress a line. Finite lifetimes and environmental interactions also broaden ideal spectral frequencies.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-38T-13-23.webp\" alt=\"A bound system admits discrete stationary energy levels · E1 · E2 · E3 · E4 · allowed transition\"></button><figcaption>Discrete bound levels produce spectral lines whose frequencies are energy differences.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> How much energy in joules is needed to ionize ground-state hydrogen?</p><p><b>Solution.</b> Choose the energy of a widely separated proton and electron at rest as zero. The least energy leaves them with no relative kinetic energy at that threshold.</p><span class=\"fl-display\">\\Delta E=0-(-13.6\\,\\mathrm{eV})=13.6\\,\\mathrm{eV}.</span><p>Multiply by <span class=\"fl-inline\">1.602\\times10^{-19}\\,\\mathrm{J/eV}</span> to cancel the electronvolt unit.</p><span class=\"fl-display\">\\Delta E=2.18\\times10^{-18}\\,\\mathrm J.</span><p>The initial energy is negative. The energy supplied must be positive because the final state lies higher.</p>",
    "heading": "Worked Example 9 - Hydrogen ionization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A hydrogen atom drops from <span class=\"fl-inline\">-3.40\\,\\mathrm{eV}</span> to <span class=\"fl-inline\">-13.6\\,\\mathrm{eV}</span>. Find the photon wavelength, neglecting recoil.</p><p><b>Solution.</b> Conservation of energy gives <span class=\"fl-inline\">E_i=E_f+E_\\gamma</span>. Subtract the final atomic energy to find the positive energy carried away.</p><span class=\"fl-display\">E_\\gamma=(-3.40+13.6)\\,\\mathrm{eV}=10.2\\,\\mathrm{eV}.</span><p>Use <span class=\"fl-inline\">E_\\gamma=hc/\\lambda</span> with <span class=\"fl-inline\">hc\\simeq1240\\,\\mathrm{eV\\,nm}</span>.</p><span class=\"fl-display\">\\lambda=\\frac{1240}{10.2}\\,\\mathrm{nm}\\simeq121.6\\,\\mathrm{nm}.</span><p>This is the ultraviolet Lyman-alpha line. The reverse transition would absorb a photon with the same energy in this approximation.</p>",
    "heading": "Worked Example 10 - Spectral transition",
    "kind": "example"
   },
   {
    "body": "<p>If two transition frequencies add to a third, are all three lines guaranteed to be intense?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>No. The frequency sums follow from energy differences. Brightness also depends on how often the upper level is occupied and how strongly the two states couple to light. A weakly populated level can give a faint line even when the transition is allowed.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Philosophical implications",
  "page": 14,
  "groups": [
   {
    "body": "<p>Quantum mechanics changes which classical questions can be assigned simultaneous sharp answers, but it does not replace careful prediction with mysticism. A theory may contain useful constructs, such as a complex wave function or potential, that are not read directly from one meter. Their scientific standing comes from a coherent rule connecting preparation to probabilities for new experiments. Requiring every intermediate concept to be directly observable would prohibit much of predictive physics; allowing concepts with no empirical consequences would be equally empty.</p><p>Measurement interaction matters because no quantum observation can be made without a physical coupling. Yet the uncertainty principle is not simply a slogan that a large observer kick ruins a pre-existing classical trajectory. A state can possess an intrinsic spread before a chosen measurement, and different preparations expose incompatible distributions. The apparatus, system, and recorded alternative must be specified together.</p><p>Individual quantum outcomes are generally not predicted with certainty, while probability distributions can be tested with extraordinary precision over repeated preparations. That statement concerns physical experiments; it does not justify exporting quantum randomness as an explanation for psychology, ethics, or ordinary ignorance. Nor does it imply that all quantities are vague: an energy eigenstate can have a sharply defined energy while being delocalized in other variables.</p><p>Fundamental quantum indeterminacy should also be distinguished from practical unpredictability in classical mechanics. Classical equations may be deterministic, yet a tiny uncertainty in initial conditions can be amplified by successive interactions until long-range prediction fails. Increasing the initial precision extends the useful prediction time only slowly in a strongly sensitive system. A splashing stream or a colliding gas can therefore look random for practical reasons even under classical laws. Quantum theory adds a different limitation: even an identically prepared state generally specifies probabilities rather than one certain future event.</p><p>The practical philosophical rule is disciplined extrapolation. Retain a concept where it makes successful predictions, identify its operational domain, and replace it when experiments require a different framework. Classical trajectories remain excellent approximations when actions greatly exceed ℏ, environmental decoherence suppresses observable phase relations, and the requested resolution is coarse. Their success at large scales does not make them exact descriptions of atomic events.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-38T-15-21.webp\" alt=\"Unresolved alternatives and decoherence suppress visible fringes · coherent · alternatives add · environment · path record · classical limit · probabilities add\"></button><figcaption>Preparation, amplitude evolution, detection, and statistical prediction form one quantum experiment.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> Two lines at <span class=\"fl-inline\">4.0\\times10^{14}\\,\\mathrm{Hz}</span> and <span class=\"fl-inline\">2.5\\times10^{14}\\,\\mathrm{Hz}</span> correspond to adjacent gaps in a three-level chain. Predict the outer transition frequency.</p><p><b>Solution.</b> Write the outer gap as a sum. The intermediate energy appears once with each sign and cancels.</p><span class=\"fl-display\">E_2-E_0=(E_2-E_1)+(E_1-E_0).</span><p>Each gap is <span class=\"fl-inline\">hf</span>. Dividing through by <span class=\"fl-inline\">h</span> gives</p><span class=\"fl-display\">f_{20}=f_{21}+f_{10}=6.5\\times10^{14}\\,\\mathrm{Hz}.</span><p>The outer frequency exceeds either component. A measured line at this frequency would support the assignment. The same addition rule would fail for wavelengths, which are inversely proportional to the gaps.</p>",
    "heading": "Worked Example 11 - Ritz consistency",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the lower bound on the velocity spread of a <span class=\"fl-inline\">1.0\\,\\mathrm g</span> bead with center-of-mass position spread <span class=\"fl-inline\">1.0\\,\\mathrm{nm}</span> along one axis.</p><p><b>Solution.</b> For a bead moving slowly, <span class=\"fl-inline\">\\Delta p_x=m\\Delta v_x</span>. Insert this in the position–momentum uncertainty relation and express the mass in kilograms.</p><span class=\"fl-display\">\\Delta v_x\\ge\\frac{\\hbar}{2m\\Delta x}</span><span class=\"fl-display\">=\\frac{1.055\\times10^{-34}}{2(10^{-3})(10^{-9})}\\,\\mathrm{m/s}</span><span class=\"fl-display\">\\simeq5.3\\times10^{-23}\\,\\mathrm{m/s}.</span><p>This bound is far below ordinary mechanical resolution. At fixed position spread, doubling the mass halves the minimum velocity spread. The bound on momentum stays the same.</p>",
    "heading": "Worked Example 12 - Macroscopic localization",
    "kind": "example"
   },
   {
    "body": "<p>Does probabilistic prediction make a theory unfalsifiable?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p>No. Suppose a theory predicts a hit in one region with probability <span class=\"fl-inline\">p=1/4</span> on each independent trial. For <span class=\"fl-inline\">N=400</span> identically prepared trials it predicts a mean count <span class=\"fl-inline\">Np=100</span> and a standard deviation</p><span class=\"fl-display\">\\sqrt{Np(1-p)}=\\sqrt{75}\\simeq8.7.</span><p>A count near 100 is ordinary. Repeated counts near 160 would give strong reason to check the preparation, detector and theory. Interference visibility and correlations are also testable across trials.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 17,
  "groups": [
   {
    "heading": "Misconception repair workshop",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p><b>Repair.</b> The amplitude is complex; its absolute square after coherent addition produces probability. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 1: The amplitude is a directly measured probability.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Localization requires wave-number bandwidth, and the rigorous spreads obey the uncertainty bound. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 2: A sharply localized particle can also have one exact momentum.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Apparatus coupling matters, but an isolated prepared state itself can have unavoidable statistical spread. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 3: Uncertainty is entirely detector damage.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> At fixed wavelength, narrower spatial confinement produces a wider angular pattern. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 4: A wider slit produces more diffraction.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The common formula uses the glancing angle to the planes; many instruments report twice that angle. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 5: Bragg's angle is always the full angle between rays.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Unit-cell amplitudes can cancel and make systematic absences. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 6: Every geometric Bragg order must be bright.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Neutral neutrons also have de Broglie wavelength and scatter coherently from crystals. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 7: Only charged particles diffract.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It means total energy lies below a chosen separated-particle reference. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 8: Negative atomic energy means negative kinetic energy.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Many-electron exclusion, bonding, and collective electrostatics are also essential. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 9: Uncertainty alone fully explains all solidity.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Transition amplitudes and selection rules control strength. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 10: Every energy difference produces an equally intense line.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It predicts precise, falsifiable ensemble distributions and correlations. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 11: Quantum probability means physics predicts nothing.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It becomes extraordinarily accurate at relevant resolution but remains an approximation. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 12: Classical motion becomes exact for large objects.",
    "kind": "alert"
   },
   {
    "body": "<ul><li>Mastery includes the ability to interpret a complex amplitude and obtain a probability density from its squared magnitude.</li><li>Mastery includes the ability to use the de Broglie and Planck relations to connect wave number and frequency with momentum and energy.</li><li>Mastery includes the ability to explain localization as superposition of wave numbers rather than as a hidden classical trajectory.</li><li>Mastery includes the ability to derive the position--momentum uncertainty scale from slit diffraction and distinguish width conventions.</li><li>Mastery includes the ability to relate finite spatial or temporal wave trains and grating resolving power to wave-number or frequency bandwidth.</li><li>Mastery includes the ability to apply Bragg's law with a clearly defined glancing angle, plane spacing, and diffraction order.</li><li>Mastery includes the ability to separate lattice selection of spot positions from unit-cell control of spot intensities.</li><li>Mastery includes the ability to estimate atomic size and binding by minimizing kinetic plus Coulomb energy.</li><li>Mastery includes the ability to interpret negative bound energy, ionization energy, discrete levels, and continuum states.</li><li>Mastery includes the ability to use transition energies and the Ritz combination principle to audit a line spectrum.</li><li>Mastery includes the ability to explain what measurement disturbance does and does not mean in quantum mechanics.</li><li>Mastery includes the ability to state when classical particle or wave pictures are useful approximations, and distinguish practical classical unpredictability from quantum indeterminacy.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<p><b>Born probability density</b></p><span class=\"fl-display\">P(\\mathbf r)\\,d^3r=|\\psi(\\mathbf r,t)|^2\\,d^3r</span><p><b>Planck and de Broglie</b></p><span class=\"fl-display\">E=\\hbar \\omega ,\\quad \\mathbf p=\\hbar \\mathbf k,\\quad \\lambda =h/p</span><p><b>Normalization</b></p><span class=\"fl-display\">\\int|\\psi|^2\\,d^3r=1</span><p><b>Position--momentum bound</b></p><span class=\"fl-display\">\\Delta x\\Delta p_x\\ge\\hbar /2</span><p><b>Packet bandwidth scales</b></p><span class=\"fl-display\">\\Delta k\\sim1/\\Delta x,\\quad \\Delta\\omega \\sim1/\\Delta t</span><p><b>Finite-train and grating resolution convention used by Feynman's estimate</b></p><span class=\"fl-display\">\\frac{\\Delta\\lambda }{\\lambda }\\sim\\frac1{Nm},\\quad  L=Nm\\lambda ,\\quad \\Delta k\\sim\\frac{2\\pi}L,\\quad \\Delta\\omega \\sim\\frac{2\\pi}T</span><p><b>Bragg condition</b></p><span class=\"fl-display\">2d\\sin\\theta=n\\lambda</span><p><b>Hydrogen scale energy</b></p><span class=\"fl-display\">E(a)=\\hbar ^2/(2ma^2)-e^2/(4\\pi\\epsilon _0a)</span><p><b>Bohr radius</b></p><span class=\"fl-display\">a_0=4\\pi\\epsilon _0\\hbar ^2/(me^2)</span><p><b>Transition frequency</b></p><span class=\"fl-display\">\\omega _{if}=(E_i-E_f)/\\hbar</span><p><b>Ritz combination</b></p><span class=\"fl-display\">\\omega _{30}=\\omega _{31}+\\omega _{10}</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<ul><li><b>amplitude:</b> A complex number assigned to an alternative; coherent alternatives add at this level.</li><li><b>Born rule:</b> The rule that a probability density is the absolute square of a normalized amplitude.</li><li><b>wave packet:</b> A localized superposition of waves with a range of wave numbers and usually frequencies.</li><li><b>resolving power:</b> The ability of a finite grating or wave train to distinguish neighboring wavelengths; it improves as the coherently sampled path span grows.</li><li><b>wave vector:</b> A vector whose direction gives phase propagation and whose magnitude is <i>2π/λ</i>.</li><li><b>de Broglie wavelength:</b> The matter-wave wavelength <i>h/p</i> associated with momentum magnitude.</li><li><b>uncertainty:</b> A statistical spread of outcomes in a specified state, normally stated with a precise width definition.</li><li><b>Bragg reflection:</b> Coherent reinforcement from periodic planes satisfying the path-difference condition.</li><li><b>lattice:</b> The periodic translation structure of a crystal.</li><li><b>unit cell:</b> The repeated structural motif whose scattering amplitudes control reflection intensities.</li><li><b>bound state:</b> A state below the continuum threshold, normally with discrete energy.</li><li><b>ionization:</b> Supplying enough energy to take a bound electron into an unbound continuum state.</li><li><b>Ritz combination principle:</b> The frequency sum-and-difference structure produced by shared energy levels.</li><li><b>decoherence:</b> Loss of accessible phase coherence when alternatives correlate with uncontrolled environmental records.</li></ul>",
    "heading": "Glossary"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 18,
  "groups": [
   {
    "heading": "Cumulative mastery workshop",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Start from the relation <i>P(</i> <b><i>r</i></b> <i>) d<sup>3</sup>r=|ψ(</i> <b><i>r</i></b> <i>,t)|<sup>2</sup>d<sup>3</sup>r</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 1 - Born probability density"
   },
   {
    "body": "<p>Start from the relation <i>E=</i>ℏ<i>ω,</i> <b><i>p</i></b> <i>=</i>ℏ <b><i>k</i></b> <i>, λ=h/p</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 2 - Planck and de Broglie"
   },
   {
    "body": "<p>Start from the relation <i>∫ |ψ|<sup>2</sup>d<sup>3</sup>r=1</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 3 - Normalization"
   },
   {
    "body": "<p>Start from the relation <i>Δ xΔ p<sub>x</sub>≥</i>ℏ<i>/2</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 4 - Position--momentum bound"
   },
   {
    "body": "<p>Start from the relation <i>Δ k~1/Δ x, Δω~1/Δ t</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 5 - Packet bandwidth scales"
   },
   {
    "body": "<p>Start from the relation <i>2dsinθ=nλ</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 6 - Bragg condition"
   },
   {
    "body": "<p>Start from the relation <i>E(a)=</i>ℏ<i><sup>2</sup>/(2ma<sup>2</sup>)-e<sup>2</sup>/(4πε<sub>0</sub>a)</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 7 - Hydrogen scale energy"
   },
   {
    "body": "<p>Start from the relation <i>a<sub>0</sub>=4πε<sub>0</sub></i>ℏ<i><sup>2</sup>/(me<sup>2</sup>)</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 8 - Bohr radius"
   },
   {
    "body": "<p>Start from the relation <i>ω<sub>if</sub>=(E<sub>i</sub>-E<sub>f</sub>)/</i>ℏ. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 9 - Transition frequency"
   },
   {
    "body": "<p>Start from the relation <i>ω<sub>30</sub>=ω<sub>31</sub>+ω<sub>10</sub></i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 10 - Ritz combination"
   },
   {
    "body": "<p>The official sections form one argument rather than a set of independent facts. The cases below deliberately cross section boundaries. For each case, begin with a ledger of system, preparation, energy or momentum transfer, measured distribution, and approximation. Draw arrows only when a causal or mathematical link has been justified.</p><p>A strong synthesis response must do three things. First, it derives at least one relation rather than quoting every formula. Second, it checks the result by units, normalization, or a limiting case. Third, it distinguishes an equilibrium statement from a rate, an ensemble mean from an individual event, and an ideal law from an uncontrolled real system. Those distinctions are where advanced problems usually hide their difficulty.</p>",
    "heading": "Integrated reasoning laboratory"
   },
   {
    "body": "<p>A neutron source produces finite packets, a collimator selects direction, and a crystal produces Bragg spots.</p><p><b>Connection task.</b> Connect packet bandwidth to angular and wavelength resolution, then separate source coherence from the crystal structure factor. Start with <b>relative phase</b> and finish with <b>agreement over repeated preparation</b>. Write the intermediate link in words before placing equations beside it. The purpose is to expose whether the conclusion follows from dynamics, geometry, probability normalization, or an equilibrium assumption.</p><p><b>Evidence plan.</b> Identify an observable associated with interference visibility and a second observable associated with the quantum-to-classical approximation. Predict how both respond when one controlled scale is doubled. A useful experiment changes only that scale, records repeated trials, and includes a calibration or background control. If the observables move in incompatible directions, reassess the model rather than averaging the disagreement away.</p><p><b>Error audit.</b> A tempting failure is confusing phase with probability; another is turning technical uncertainty into metaphor. Explain why each error can produce a plausible-looking answer, then apply a decisive test: dimensions, sign, probability sum, high- or low-temperature behavior, zero-width or infinite-width limit, or conservation of energy and momentum. State which test is strongest for this case and why.</p><p><b>Boundary statement.</b> Conclude with one sentence describing the domain where the calculation is reliable and one sentence naming the first omitted effect likely to matter outside that domain. This is not a ritual disclaimer. The omitted effect should be tied to an observable deviation, such as peak broadening, altered heat capacity, loss of interference visibility, nonideal pressure, or a changed population ratio.</p>",
    "heading": "Integration case 1 - From packet to crystal spot",
    "major": true
   },
   {
    "body": "<p>An electron is confined by an attractive potential and later emits a photon.</p><p><b>Connection task.</b> Connect localization energy, discrete bound modes, and an emitted frequency that depends on the difference between two levels. Start with <b>Fourier bandwidth</b> and finish with <b>combination frequencies</b>. Write the intermediate link in words before placing equations beside it. The purpose is to expose whether the conclusion follows from dynamics, geometry, probability normalization, or an equilibrium assumption.</p><p><b>Evidence plan.</b> Identify an observable associated with slit-width scaling and a second observable associated with spectroscopic level reconstruction. Predict how both respond when one controlled scale is doubled. A useful experiment changes only that scale, records repeated trials, and includes a calibration or background control. If the observables move in incompatible directions, reassess the model rather than averaging the disagreement away.</p><p><b>Error audit.</b> A tempting failure is mixing first-zero width with standard deviation; another is assuming every possible line is strong. Explain why each error can produce a plausible-looking answer, then apply a decisive test: dimensions, sign, probability sum, high- or low-temperature behavior, zero-width or infinite-width limit, or conservation of energy and momentum. State which test is strongest for this case and why.</p><p><b>Boundary statement.</b> Conclude with one sentence describing the domain where the calculation is reliable and one sentence naming the first omitted effect likely to matter outside that domain. This is not a ritual disclaimer. The omitted effect should be tied to an observable deviation, such as peak broadening, altered heat capacity, loss of interference visibility, nonideal pressure, or a changed population ratio.</p>",
    "heading": "Integration case 2 - From confinement to spectrum",
    "major": true
   },
   {
    "body": "<p>An electron detector records one point per trial while a fringe pattern accumulates.</p><p><b>Connection task.</b> Connect complex amplitudes, relative phase, Born probabilities, and the statistical meaning of repeated preparation. Start with <b>coherent addition of alternatives</b> and finish with <b>a normalized frequency distribution of</b> <b>detector hits</b>. Write the intermediate link in words before placing equations beside it. The purpose is to show why one localized event and a wave-like ensemble pattern are compatible.</p><p><b>Evidence plan.</b> Use fringe visibility as the phase-sensitive observable and the normalized pixel-count histogram as the probability observable. Predict how both change when a controlled path phase is scanned and when route information is deliberately recorded. Include blocked-path measurements to determine individual envelopes and detector background.</p><p><b>Error audit.</b> A tempting failure is adding probabilities before amplitudes when the routes remain indistinguishable; another is demanding that the probability law predict the location of each individual hit. Test the first by expanding <i>|a<sub>1</sub>+a<sub>2</sub>|<sup>2</sup></i> and the second by comparing many independent runs with the normalized Born distribution.</p><p><b>Boundary statement.</b> State when the two-route coherent model is reliable, then name the first omitted effect-unequal paths, background, detector blur, or environmental decoherence-and the observable change it would cause.</p>",
    "heading": "Integration case 3 - From one hit to a probability law",
    "major": true
   },
   {
    "body": "<p>A microscopic particle and a gram-scale support are both localized by the same absolute distance.</p><p><b>Connection task.</b> Compare momentum and speed uncertainty scales, then discuss decoherence and instrumental resolution without setting uncertainty to zero. Start with <b>the position--momentum bound</b> and finish with <b>the</b> <b>scale-dependent validity of a trajectory description</b>. Write the intermediate link in words before placing equations beside it.</p><p><b>Evidence plan.</b> At fixed localization width, compare <i>Δ p<sub>min</sub>=</i>ℏ<i>/(2Δ x)</i> for both systems and divide by mass to compare speed scales. Then compare those scales with instrumental resolution and with any coherent fringe spacing. Doubling the mass halves the minimum speed spread but does not change the momentum lower bound.</p><p><b>Error audit.</b> A tempting failure is setting uncertainty exactly to zero because it is too small to resolve; another is treating the lower bound as the actual spread of every preparation. Separate mathematical nonzero scale, experimental resolution, and state-dependent width explicitly.</p><p><b>Boundary statement.</b> Conclude with one sentence giving the resolution and coherence regime where a classical trajectory is adequate, and one sentence naming an experiment-such as interferometry-that would expose the approximation's failure.</p>",
    "heading": "Integration case 4 - From quantum scale to classical apparatus",
    "major": true
   },
   {
    "body": "<p>Choose one case and solve it without looking back at the chapter. Award yourself one point each for: an explicit system boundary; a correct governing relation; a derivation or justification; consistent variables; correct units; a limiting check; an observable prediction; a control measurement; a stated approximation; and a defensible boundary of validity. A score below eight identifies a reasoning step to practice, not a reason to reread passively.</p><p>Now reverse the problem. Begin with a measurement, not a theory, and list at least two mechanisms that could produce it. Design one additional observation that discriminates between them. This habit guards against confirmation bias and prepares the learner for the FRQs, where explanation and experimental design carry the same weight as numerical calculation.</p>",
    "heading": "Integration self-assessment",
    "major": true
   }
  ]
 }
]);
