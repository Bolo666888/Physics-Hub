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
    "body": "<p>If the width <span class=\"fl-inline\">B</span> of a uniformly illuminated slit is halved at fixed wavelength, what happens to the transverse momentum at the first diffraction minimum? Does the pattern require one definite random kick per electron?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>From <span class=\"fl-inline\">\\sin\\theta=\\lambda/B</span> and <span class=\"fl-inline\">p=h/\\lambda</span>, the first minimum has transverse momentum magnitude</p><span class=\"fl-display\">|p_x|=p\\sin\\theta=\\frac{h}{B}.</span><p>It doubles if the slit width halves, provided the minimum still exists. This scale describes the first zero of the diffraction pattern. It is not an RMS spread. The transmitted amplitude already has a distribution of wave numbers. A recoil description can be consistent with the result without assigning each electron a hidden definite kick.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Crystal diffraction",
  "page": 8,
  "groups": [
   {
    "body": "<p>A crystal provides a three-dimensional periodic array of scatterers. Consider a family of parallel planes separated by perpendicular distance <i>d</i>. A wave reflected from the deeper plane travels an extra distance <i>2dsinθ</i>, where <i>θ</i> is measured from the plane. Coherent reinforcement occurs when</p><span class=\"fl-display\">2d\\sin \\theta =n\\lambda ,\\quad  n=1,2,3,\\ldots</span><p>This Bragg condition applies to x rays, electrons, neutrons, or any coherent beam with a wavelength comparable to lattice spacing. It is evidence for wave-like propagation of material particles, not evidence that detections cease to be localized.</p><p>The lattice specifies the allowed translations. A unit cell is a region repeated by translations to fill space, and the basis is the atomic pattern attached to each lattice point. Cell geometry predicts candidate reflection angles. To find the strength of a peak, add the amplitudes from the atoms within a cell and square their combined magnitude. Scattering amplitudes from atoms inside a cell can cancel, producing systematic absences even when a simple plane-spacing equation seems to allow a reflection. Therefore the locations and symmetries of spots reveal the lattice, while the measured intensities contain information about the internal arrangement and species. One may not select arbitrary nonadjacent planes and call their separation <i>d</i> without accounting for intervening scatterers.</p><p>If <span class=\"fl-inline\">\\lambda&gt;2d</span>, this family of planes cannot give any nonzero Bragg order because <span class=\"fl-inline\">\\sin\\theta\\le1</span>. This helps explain why long-wavelength radiation can pass without being Bragg-reflected by very fine planes. Slow neutrons can be filtered by propagation through an appropriate crystal: wavelengths too long to satisfy any allowed Bragg condition are preferentially transmitted, while shorter components meeting a Bragg condition can be redirected. Real diffraction also depends on finite crystal size, defects, temperature motion, absorption, and the instrumental resolution.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-38T-09-19.webp\" alt=\"Neighboring crystal planes reinforce at the Bragg angles · path difference\"></button><figcaption>Waves scattered from adjacent crystal planes reinforce when their path difference is integral.</figcaption></figure>"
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
   },
   {
    "heading": "Worked example 6A - Reading a weak peak in a two-site chain",
    "kind": "example",
    "body": "<p>A one-dimensional crystal repeats every <span class=\"fl-inline\">a</span>. Each cell has two sites, at <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">a/2</span>, with real scattering amplitudes <span class=\"fl-inline\">3f</span> and <span class=\"fl-inline\">2f</span>. In the single-scattering model take these amplitudes to be independent of angle. How bright is the first reflection compared with the second, after correcting for experimental geometry?</p><p><b>Solution.</b> At order <span class=\"fl-inline\">n</span> the wave-vector transfer is <span class=\"fl-inline\">q_n=2\\pi n/a</span>. Neighboring cells differ in phase by <span class=\"fl-inline\">2\\pi n</span>, so <span class=\"fl-inline\">N</span> cells give an amplitude factor <span class=\"fl-inline\">N</span> in either peak. Within a cell the phase difference is only <span class=\"fl-inline\">q_n a/2=n\\pi</span>.</p><span class=\"fl-display\">F_n=3f+2f e^{in\\pi}.</span><p>At the first peak the two contributions subtract, giving <span class=\"fl-inline\">F_1=f</span>. At the second they add, giving <span class=\"fl-inline\">F_2=5f</span>. The common factor <span class=\"fl-inline\">N^2</span> cancels from the peak intensity ratio.</p><span class=\"fl-display\">\\frac{I_1}{I_2}=\\frac{|F_1|^2}{|F_2|^2}=\\frac1{25}.</span><p>The first reflection is weak even though every cell contributes in phase with the next one.</p>"
   },
   {
    "heading": "Self-check - When a smaller repeat becomes possible",
    "kind": "check",
    "body": "<p>Replace the second site by an identical copy of the first, with no other changes to the chain. Which orders disappear if they are still labeled using the original length <span class=\"fl-inline\">a</span>? How would you relabel the remaining peaks?</p>",
    "answer": "<p>Now <span class=\"fl-inline\">F_n=3f[1+(-1)^n]</span>, so all odd orders vanish. The chain repeats after a translation of <span class=\"fl-inline\">a/2</span>. Writing <span class=\"fl-inline\">n=2m</span> for the surviving orders gives</p><span class=\"fl-display\">q_{2m}=\\frac{4\\pi m}{a}=\\frac{2\\pi m}{a/2}.</span><p>The old second peak is the new first peak. Extinction of the odd orders reflects the extra translation symmetry of this particular chain.</p>"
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
    "body": "<p>In the energy model <span class=\"fl-inline\">E(a)=A/a^2-B/a</span> the minimum is at <span class=\"fl-inline\">a_*=2A/B</span>. How much energy does it cost to halve that radius? Why does the electron fail to collapse into the proton?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>The localization energy grows fourfold, while the magnitude of the attraction only doubles. At <span class=\"fl-inline\">a_*/2=A/B</span> the terms cancel,</p><span class=\"fl-display\">E(a_*/2)=\\frac{B^2}{A}-\\frac{B^2}{A}=0.</span><p>The starting energy is <span class=\"fl-inline\">-B^2/(4A)</span>, so the required increase is <span class=\"fl-inline\">B^2/(4A)</span>. At still smaller radii the positive inverse-square term dominates. This rules out collapse within the model.</p>"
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
    "body": "<p>Three levels have energies <span class=\"fl-inline\">0</span>, <span class=\"fl-inline\">2</span> and <span class=\"fl-inline\">5\\,\\mathrm{eV}</span>. Ignoring recoil, how are the possible one-photon transition frequencies related? Does this relation guarantee three intense lines?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>Label the levels from low to high. The two steps release <span class=\"fl-inline\">3\\,\\mathrm{eV}</span> and <span class=\"fl-inline\">2\\,\\mathrm{eV}</span>. A direct drop releases <span class=\"fl-inline\">5\\,\\mathrm{eV}</span>. Dividing by Planck's constant gives</p><span class=\"fl-display\">\\nu_{32}+\\nu_{21}=\\frac{(3+2)\\,\\mathrm{eV}}{h}=\\nu_{31}.</span><p>This arithmetic fixes the frequencies for allowed transitions. A weakly populated upper level or a vanishing transition amplitude can leave a line faint or absent.</p>"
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
    "body": "<p>A path to a particular outcome has amplitude <span class=\"fl-inline\">0.3+0.4i</span>. A student reports this complex number as the probability. What fraction of trials should give that outcome if this is the only path?</p>",
    "heading": "What a detector measures",
    "kind": "check",
    "answer": "<p>Square the magnitude to get a real, nonnegative probability.</p><span class=\"fl-display\">|0.3+0.4i|^2=0.3^2+0.4^2=0.25.</span><p>About one trial in four should produce the outcome. If another coherent path leads to the same outcome, add its amplitude before squaring.</p>"
   },
   {
    "body": "<p>A student proposes building a localized pulse using just one exact value of momentum along <span class=\"fl-inline\">x</span>. What spatial probability density would that momentum give for a free particle?</p>",
    "heading": "One exact momentum",
    "kind": "check",
    "answer": "<p>A single momentum <span class=\"fl-inline\">p_x=\\hbar k</span> gives a plane wave proportional to <span class=\"fl-inline\">e^{ikx}</span> at a fixed time. The magnitude is the same everywhere. An ideal plane wave on the whole line cannot be normalized as a localized pulse. Localization requires a spread of wave numbers, consistent with <span class=\"fl-inline\">\\Delta x\\,\\Delta p_x\\ge\\hbar/2</span>.</p>"
   },
   {
    "body": "<p>One laboratory measures only positions of identically prepared particles. A second laboratory measures only momenta of fresh particles in the same state. Does avoiding successive measurements remove the uncertainty bound?</p>",
    "heading": "Separating preparation from disturbance",
    "kind": "check",
    "answer": "<p>No. Each laboratory samples a distribution belonging to the prepared state. Their standard deviations still satisfy the bound even though no momentum reading follows a position measurement on the same particle. Detector disturbance and resolution can add experimental complications, but the bound already applies to the state.</p>"
   },
   {
    "body": "<p>A slit admits more electrons after its width doubles. At fixed wavelength, what happens to the width of the central diffraction peak on a distant screen?</p>",
    "heading": "The width of a diffraction pattern",
    "kind": "check",
    "answer": "<p>For uniform illumination, each first minimum satisfies <span class=\"fl-inline\">B\\sin\\theta=\\lambda</span>. At small angles and screen distance <span class=\"fl-inline\">L</span>, the full width is about <span class=\"fl-inline\">2L\\lambda/B</span>. Doubling <span class=\"fl-inline\">B</span> halves the width. The number of transmitted electrons and the angular spread describe different features of the pattern.</p>"
   },
   {
    "body": "<p>A detector reports that a beam was deflected through <span class=\"fl-inline\">60^\\circ</span> by reflection from crystal planes. Which angle belongs in <span class=\"fl-inline\">2d\\sin\\theta=n\\lambda</span>?</p>",
    "heading": "Reading a diffraction instrument",
    "kind": "check",
    "answer": "<p>Use <span class=\"fl-inline\">30^\\circ</span>. The incoming and outgoing rays make equal glancing angles with the planes, and the deflection is <span class=\"fl-inline\">2\\theta</span>. Here the path difference is <span class=\"fl-inline\">2d\\sin30^\\circ=d</span>. Inserting the detector reading directly would give <span class=\"fl-inline\">\\sqrt3\\,d</span>.</p>"
   },
   {
    "body": "<p>The Bragg condition holds, but the two identical scatterers in each unit cell contribute amplitudes <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">ae^{i\\pi}</span> in the selected direction. What intensity should be expected in the ideal model?</p>",
    "heading": "A missing reflection",
    "kind": "check",
    "answer": "<p>The cell amplitude is <span class=\"fl-inline\">a(1+e^{i\\pi})=0</span>. Repeating that cell adds many copies of zero. The Bragg condition aligns the phases of contributions from successive cells, while interference within a cell can still eliminate the reflection.</p>"
   },
   {
    "body": "<p>A neutron and an electron have the same momentum magnitude. A student expects only the electron to diffract because the neutron has zero net charge. How would the Bragg angles compare for the same crystal planes?</p>",
    "heading": "Diffraction without electric charge",
    "kind": "check",
    "answer": "<p>Both have wavelength <span class=\"fl-inline\">h/p</span>. If both scatter coherently, a given order has the same Bragg angle for each. A neutron can interact with nuclei even though it is electrically neutral. The intensity of a reflection depends on the scattering amplitudes, so the two patterns can differ in brightness.</p>"
   },
   {
    "body": "<p>A bound electron has total energy <span class=\"fl-inline\">-13.6\\,\\mathrm{eV}</span> and mean potential energy <span class=\"fl-inline\">-27.2\\,\\mathrm{eV}</span>. Does the negative total require a negative kinetic energy?</p>",
    "heading": "The sign of a bound-state energy",
    "kind": "check",
    "answer": "<p>Use <span class=\"fl-inline\">E=\\langle K\\rangle+\\langle U\\rangle</span>.</p><span class=\"fl-display\">\\langle K\\rangle=-13.6\\,\\mathrm{eV}+27.2\\,\\mathrm{eV}</span><span class=\"fl-display\">=+13.6\\,\\mathrm{eV}.</span><p>The chosen zero is a separated electron and proton at rest. Negative total energy means that energy must be supplied to reach that reference.</p>"
   },
   {
    "body": "<p>The kinetic energy of an electron grows when it is localized more tightly. Is that observation alone enough to predict the spacing of atoms in a solid?</p>",
    "heading": "What keeps a solid from collapsing?",
    "kind": "check",
    "answer": "<p>It explains one cost of confinement. A prediction also needs the attractions and repulsions of charges, the available electronic states and Pauli exclusion. Bonding can lower the energy at some separations. The equilibrium spacing minimizes the combined energy, so different materials can have different spacings despite obeying the same uncertainty relation.</p>"
   },
   {
    "body": "<p>An excited state can decay to two lower levels. A student says that both lines must be equally bright because both gaps are positive. Which additional information would you need?</p>",
    "heading": "Two lines from the same upper state",
    "kind": "check",
    "answer": "<p>The gaps set the photon energies. To find the relative numbers of photons, compare the transition rates into the two lower states. Different coupling amplitudes or a symmetry selection rule can make one rate much smaller. To predict the power detected in each line, also include the photon energy and the instrument response.</p>"
   },
   {
    "body": "<p>A model predicts probability <span class=\"fl-inline\">0.40</span> for a chosen outcome on each of <span class=\"fl-inline\">10\\,000</span> independent trials. If the model cannot predict the next individual hit, what numerical prediction can the experiment still test?</p>",
    "heading": "A prediction about many hits",
    "kind": "check",
    "answer": "<p>The mean count is <span class=\"fl-inline\">10\\,000(0.40)=4000</span>. The expected standard deviation is</p><span class=\"fl-display\">\\sqrt{10\\,000(0.40)(0.60)}\\simeq49.</span><p>A result 500 counts above the mean would be over ten standard deviations away. Check independence, detector bias and preparation before drawing conclusions about the probability law. Correlations between outcomes can also be predicted and tested.</p>"
   },
   {
    "body": "<p>Increase the mass of a slowly moving object by a factor of a thousand while keeping its position spread fixed. What changes in the uncertainty bounds, and when could the classical description be adequate?</p>",
    "heading": "How accurate is a classical trajectory?",
    "kind": "check",
    "answer": "<p>The momentum bound <span class=\"fl-inline\">\\hbar/(2\\Delta x)</span> stays fixed. The minimum velocity spread falls to one thousandth of its old value because <span class=\"fl-inline\">\\Delta v_x=\\Delta p_x/m</span>. At finite mass the bound is still positive. A trajectory can be accurate enough when the actual spread over the observation time is small compared with the experimental resolution.</p>"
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
    "body": "<ul><li><b>amplitude:</b> A complex number assigned to an alternative; coherent alternatives add at this level.</li><li><b>Born rule:</b> The rule that a probability density is the absolute square of a normalized amplitude.</li><li><b>wave packet:</b> A localized superposition of waves with a range of wave numbers and usually frequencies.</li><li><b>resolving power:</b> The ability of a finite grating or wave train to distinguish neighboring wavelengths; it improves as the coherently sampled path span grows.</li><li><b>wave vector:</b> A vector whose direction gives phase propagation and whose magnitude is <i>2π/λ</i>.</li><li><b>de Broglie wavelength:</b> The matter-wave wavelength <i>h/p</i> associated with momentum magnitude.</li><li><b>uncertainty:</b> A statistical spread of outcomes in a specified state, normally stated with a precise width definition.</li><li><b>Bragg reflection:</b> Coherent reinforcement from periodic planes satisfying the path-difference condition.</li><li><b>lattice:</b> The periodic translation structure of a crystal.</li><li><b>unit cell:</b> A region whose translations fill space without gaps or overlapping interiors. A primitive cell contains one lattice point after boundary sharing.</li><li><b>basis:</b> The arrangement of atoms repeated at each lattice point. Their relative scattering phases help determine which reflections are strong.</li><li><b>bound state:</b> A state below the continuum threshold, normally with discrete energy.</li><li><b>ionization:</b> Supplying enough energy to take a bound electron into an unbound continuum state.</li><li><b>Ritz combination principle:</b> The frequency sum-and-difference structure produced by shared energy levels.</li><li><b>decoherence:</b> Loss of accessible phase coherence when alternatives correlate with uncontrolled environmental records.</li></ul>",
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
    "body": "<p>Imagine a position detector divided into small cells. For a normalized single-particle wavefunction <span class=\"fl-inline\">\\psi(\\mathbf r,t)</span> the probability of finding the particle in cell <span class=\"fl-inline\">C</span> at time <span class=\"fl-inline\">t</span> is</p><span class=\"fl-display\">P(C)=\\int_C|\\psi(\\mathbf r,t)|^2\\,d^3r.</span><p>If the density barely varies inside the cell, this is approximately <span class=\"fl-inline\">|\\psi(\\mathbf r_C,t)|^2\\Delta V</span> at its center. Doubling the cell volume then doubles its expected count at fixed trial number and efficiency. A sharp node can spoil the approximation, since the center value may vanish while the integral is positive.</p><p>Density has units of inverse volume. The dimensionless cell probability must lie between zero and one. The numerical value of the density has no such upper bound.</p>",
    "heading": "From the wavefunction to detector counts"
   },
   {
    "body": "<p>Follow the phase <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf r-\\omega t</span> of one plane-wave component. At fixed position it changes by <span class=\"fl-inline\">2\\pi</span> in one period. At fixed time it changes by <span class=\"fl-inline\">2\\pi</span> over a distance <span class=\"fl-inline\">\\lambda</span> along <span class=\"fl-inline\">\\mathbf k</span>. Thus <span class=\"fl-inline\">\\omega=2\\pi f</span> and <span class=\"fl-inline\">|\\mathbf k|=2\\pi/\\lambda</span>.</p><span class=\"fl-display\">E=\\hbar\\omega=hf,\\quad \\mathbf p=\\hbar\\mathbf k.</span><p>With <span class=\"fl-inline\">\\hbar=h/(2\\pi)</span> the factors cancel to give <span class=\"fl-inline\">\\lambda=h/|\\mathbf p|</span>. Halving the wavelength doubles momentum magnitude. For a photon in vacuum this doubles the energy. For a slow free massive particle the kinetic energy <span class=\"fl-inline\">p^2/(2m)</span> quadruples.</p>",
    "heading": "How a wave encodes energy and momentum"
   },
   {
    "body": "<p>Suppose a particle is twice as likely to land in the left half of a box as in the right half. Each half has volume <span class=\"fl-inline\">V/2</span>. Use a piecewise constant density model with amplitudes <span class=\"fl-inline\">A_L</span> and <span class=\"fl-inline\">A_R</span>.</p><span class=\"fl-display\">\\int |\\psi|^2\\,d^3r=\\frac V2(|A_L|^2+|A_R|^2)=1.</span><p>The count ratio gives <span class=\"fl-inline\">|A_L|^2=2|A_R|^2</span>. Substitution yields <span class=\"fl-inline\">|A_R|^2=2/(3V)</span> and <span class=\"fl-inline\">|A_L|^2=4/(3V)</span>. Multiplying by the half-volumes recovers probabilities <span class=\"fl-inline\">1/3</span> and <span class=\"fl-inline\">2/3</span>.</p><p>The amplitude magnitude ratio is <span class=\"fl-inline\">\\sqrt2</span>. A ratio of two in amplitude would have predicted four in counts. These measurements alone leave the relative phase unknown.</p>",
    "heading": "Fixing the scale of a probability amplitude"
   },
   {
    "body": "<p>Prepare the same state many times. Use one ensemble to measure position along <span class=\"fl-inline\">x</span> and a second to measure the matching momentum component. With standard deviations about the respective means,</p><span class=\"fl-display\">\\Delta x\\,\\Delta p_x\\ge\\frac{\\hbar}{2}.</span><p>If the reported widths are <span class=\"fl-inline\">1.0\\,\\mathrm{nm}</span> and <span class=\"fl-inline\">3.0\\times10^{-26}\\,\\mathrm{kg\\,m/s}</span>, their product is <span class=\"fl-inline\">3.0\\times10^{-35}\\,\\mathrm{J\\,s}</span>, below <span class=\"fl-inline\">\\hbar/2\\simeq5.27\\times10^{-35}\\,\\mathrm{J\\,s}</span>. Check whether both samples really had the same preparation and whether the quoted widths were standard deviations. A slit width and an angle to the first minimum use different width conventions.</p>",
    "heading": "Testing an uncertainty claim"
   },
   {
    "body": "<p>To make a pulse short, add frequencies that agree in phase near its center and dephase away from it. If the angular frequencies span <span class=\"fl-inline\">\\Delta\\omega</span>, their relative phase changes by about <span class=\"fl-inline\">\\Delta\\omega\\,\\Delta t</span> across a pulse of duration <span class=\"fl-inline\">\\Delta t</span>. A change of order one radian gives the estimates</p><span class=\"fl-display\">\\Delta\\omega\\sim\\frac1{\\Delta t},\\qquad \\Delta k\\sim\\frac1{\\Delta x}.</span><p>The second estimate uses the same argument in space. For a fixed pulse shape stretched to twice its duration, its spectral width in angular frequency halves. To quote that width in hertz, divide by <span class=\"fl-inline\">2\\pi</span>. Extra phase variation between components can broaden a pulse at fixed spectral width, so a duration alone need not determine a unique spectrum.</p>",
    "heading": "Estimating spatial and temporal bandwidth"
   },
   {
    "body": "<p>At glancing angle <span class=\"fl-inline\">\\theta</span>, rays from adjacent crystal planes differ in path by <span class=\"fl-inline\">2d\\sin\\theta</span>. Their relative phase is <span class=\"fl-inline\">2\\pi</span> times that path difference divided by <span class=\"fl-inline\">\\lambda</span>. Constructive addition between planes requires an integer number <span class=\"fl-inline\">n</span> of cycles.</p><span class=\"fl-display\">2d\\sin\\theta=n\\lambda.</span><p>Because <span class=\"fl-inline\">\\sin\\theta\\le1</span>, the largest positive order allowed by geometry is <span class=\"fl-inline\">\\lfloor 2d/\\lambda\\rfloor</span>. If <span class=\"fl-inline\">d=0.30\\,\\mathrm{nm}</span> and <span class=\"fl-inline\">\\lambda=0.24\\,\\mathrm{nm}</span>, the ratio is <span class=\"fl-inline\">2.5</span>. Orders 1 and 2 are possible, and 3 is excluded. An absent second order would require another explanation, such as cancellation within each unit cell or limited detector coverage.</p>",
    "heading": "Predicting which diffraction orders can exist"
   },
   {
    "body": "<p>Consider an electron of mass <span class=\"fl-inline\">m</span> confined to a scale <span class=\"fl-inline\">a</span> near a fixed proton. A wave packet this size needs momenta of order <span class=\"fl-inline\">\\hbar/a</span>. Write <span class=\"fl-inline\">C=e^2/(4\\pi\\epsilon_0)</span> for the Coulomb coefficient. The nonrelativistic energy estimate becomes</p><span class=\"fl-display\">E(a)\\simeq\\frac{\\hbar^2}{2ma^2}-\\frac{C}{a}.</span><p>Both terms have energy units. At a stationary point the two slopes cancel, giving <span class=\"fl-inline\">\\hbar^2/(ma^3)=C/a^2</span>. Multiply by <span class=\"fl-inline\">a</span> to see the energy balance. The magnitude of the attractive term is twice the kinetic term, so the total is negative.</p><p>The packet argument gives the scale. Precise coefficients depend on the shape chosen for the state.</p>",
    "heading": "Why localization sets an atomic length"
   },
   {
    "body": "<p>Solve the energy balance above for the radius of hydrogen in the fixed-proton approximation.</p><span class=\"fl-display\">a_0=\\frac{\\hbar^2}{mC}=\\frac{4\\pi\\epsilon_0\\hbar^2}{me^2}.</span><p>Now keep one electron and replace the nucleus by charge <span class=\"fl-inline\">+Ze</span>. The attractive coefficient becomes <span class=\"fl-inline\">ZC</span>, so the minimizing radius is <span class=\"fl-inline\">a_0/Z</span>. At that smaller radius the kinetic and potential terms both scale as <span class=\"fl-inline\">Z^2</span>.</p><p>For a helium ion with one electron, <span class=\"fl-inline\">Z=2</span>. This model predicts half the radius and four times the binding energy of hydrogen. A neutral helium atom adds another electron and a repulsion energy, so the same substitution no longer describes the whole system.</p>",
    "heading": "Comparing hydrogen with a heavier one-electron ion"
   },
   {
    "body": "<p>During emission the atomic energy drops from <span class=\"fl-inline\">E_i</span> to <span class=\"fl-inline\">E_f</span>. Neglect recoil so that the photon carries the entire difference. Equate that energy to <span class=\"fl-inline\">\\hbar\\omega</span>.</p><span class=\"fl-display\">\\omega_{if}=\\frac{E_i-E_f}{\\hbar},\\qquad f_{if}=\\frac{\\omega_{if}}{2\\pi}.</span><p>A spectrometer calibrated in hertz reads <span class=\"fl-inline\">f_{if}</span>. Using the numerical value of <span class=\"fl-inline\">\\omega_{if}</span> would overstate the frequency by <span class=\"fl-inline\">2\\pi</span>. Changing the zero of the diagram by adding the same energy to every level leaves the measured frequency unchanged.</p>",
    "heading": "Reading an energy diagram in angular frequency"
   },
   {
    "body": "<p>Suppose three lines are assigned to <span class=\"fl-inline\">3\\to0</span>, <span class=\"fl-inline\">3\\to1</span> and <span class=\"fl-inline\">1\\to0</span>. The two short gaps join end to end.</p><span class=\"fl-display\">\\hbar\\omega_{31}+\\hbar\\omega_{10}</span><span class=\"fl-display\">=(E_3-E_1)+(E_1-E_0)=E_3-E_0.</span><p>Thus <span class=\"fl-inline\">\\omega_{30}=\\omega_{31}+\\omega_{10}</span>. If two lines instead share the same upper state, subtract their frequencies to infer the spacing of the lower states. In vacuum, measured wavelengths enter through reciprocals because <span class=\"fl-inline\">\\omega=2\\pi c/\\lambda</span>.</p><p>A frequency match tests the proposed level scheme. To predict a visible line one also needs a populated upper state and a transition that couples to the radiation field.</p>",
    "heading": "Identifying the shared level in a spectral pattern"
   },
   {
    "body": "<p>For each of the four cases below, identify what is prepared and what the detector actually measures. Write down one relation you can derive and mark any step that gives only an estimate or a bound. Predict the effect of a controlled change before revealing the answer.</p>",
    "heading": "Testing quantum predictions"
   },
   {
    "body": "<p>A collimated neutron beam illuminates a crystal. At a fixed mean wavelength and fixed angular divergence, the source prepares packets twice as long along the beam, with the same envelope shape. What happens to the angular width of a Bragg peak? Could this make an exactly forbidden reflection appear?</p>",
    "heading": "From a neutron packet to a crystal spot",
    "major": true,
    "kind": "check",
    "answer": "<p>A longer packet needs a smaller spread of wave numbers. Since <span class=\"fl-inline\">k=2\\pi/\\lambda</span>, the fractional wavelength spread <span class=\"fl-inline\">\\Delta\\lambda/\\lambda\\simeq\\Delta k/k</span> halves for a narrow band. At fixed order and plane spacing, differentiate <span class=\"fl-inline\">2d\\sin\\theta=n\\lambda</span>.</p><span class=\"fl-display\">2d\\cos\\theta\\,\\delta\\theta=n\\,\\delta\\lambda</span><span class=\"fl-display\">\\delta\\theta=\\tan\\theta\\,\\frac{\\delta\\lambda}{\\lambda}.</span><p>Away from grazing or backscattering limits, the wavelength contribution to the angular width halves. Collimation, finite crystal size and detector resolution can keep the observed width from halving. Measure a strong nearby reflection to check the experimental width.</p><p>Destructive interference among atoms within the unit cell can make the amplitude exactly zero at the selected reflection. Increasing the longitudinal coherence length cannot remove that cancellation. A residual count could be background or a neighboring reflection leaking into the detector window.</p>"
   },
   {
    "body": "<p>An attractive potential holds an electron in discrete bound states. The confinement scale is <span class=\"fl-inline\">a</span>. Explain why a tighter state can cost more kinetic energy. A cascade emits photons of <span class=\"fl-inline\">2\\,\\mathrm{eV}</span> and <span class=\"fl-inline\">3\\,\\mathrm{eV}</span>. What single photon could connect the same endpoints, and why might it be hard to detect?</p>",
    "heading": "From confinement to a spectral line",
    "major": true,
    "kind": "check",
    "answer": "<p>A packet of width <span class=\"fl-inline\">a</span> needs a range of wave numbers of order <span class=\"fl-inline\">1/a</span>. The kinetic energy scale is then <span class=\"fl-inline\">\\hbar^2/(2ma^2)</span>, which quadruples if the packet is compressed to half its width. The total bound-state energies also include the attractive potential. Only states satisfying the wave equation and boundary conditions are allowed.</p><p>For a cascade through one intermediate level, the level differences telescope. Neglecting recoil, a direct photon would have</p><span class=\"fl-display\">E_\\gamma=2\\,\\mathrm{eV}+3\\,\\mathrm{eV}=5\\,\\mathrm{eV},</span><span class=\"fl-display\">\\lambda=\\frac{1240\\,\\mathrm{eV\\,nm}}{5\\,\\mathrm{eV}}\\simeq248\\,\\mathrm{nm}.</span><p>The frequency is the sum of the two cascade frequencies. The direct transition can be weak or forbidden by symmetry. Check the detector response near <span class=\"fl-inline\">248\\,\\mathrm{nm}</span> before interpreting a missing line.</p>"
   },
   {
    "body": "<p>A detector records one hit per trial in a two-path experiment. At one selected pixel the path amplitudes are <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">ae^{i\\phi}</span>. Predict the count probabilities for <span class=\"fl-inline\">\\phi=0</span> and <span class=\"fl-inline\">\\phi=\\pi</span>. How would you test the prediction if the phase drifts?</p>",
    "heading": "From one hit to a probability law",
    "major": true,
    "kind": "check",
    "answer": "<p>With coherent, indistinguishable paths, first add the amplitudes. The cross term carries the phase dependence.</p><span class=\"fl-display\">P=|a|^2|1+e^{i\\phi}|^2</span><span class=\"fl-display\">=2|a|^2(1+\\cos\\phi).</span><p>The probabilities are <span class=\"fl-inline\">4|a|^2</span> and zero, respectively. Across a complete detector the probabilities sum to one for each setting. Counts lost from a dark pixel reappear elsewhere. A uniform phase drift washes out the cross term and leaves <span class=\"fl-inline\">2|a|^2</span> on average.</p><p>Divide the pixel count by the total number of trials in each narrow phase interval. Compare with data taken one path at a time and correct for background. More trials sharpen the relative frequencies while each hit still has one location.</p>"
   },
   {
    "body": "<p>An electron and a <span class=\"fl-inline\">1.0\\,\\mathrm g</span> support have the same position standard deviation along <span class=\"fl-inline\">x</span>. Compare their lower bounds on momentum and velocity spread. Does failure to resolve motion of the support establish a perfectly sharp trajectory?</p>",
    "heading": "From a quantum particle to a laboratory support",
    "major": true,
    "kind": "check",
    "answer": "<p>The two momentum bounds are identical. For slow motion the velocity bound is inversely proportional to mass.</p><span class=\"fl-display\">\\Delta p_x\\ge\\frac{\\hbar}{2\\Delta x},\\qquad</span><span class=\"fl-display\">\\Delta v_x\\ge\\frac{\\hbar}{2m\\Delta x}.</span><p>With <span class=\"fl-inline\">m_e\\simeq9.11\\times10^{-31}\\,\\mathrm{kg}</span>, the electron's velocity bound is roughly <span class=\"fl-inline\">1.1\\times10^{27}</span> times the support's bound. Either preparation could have more spread than the minimum.</p><p>Compare the measured spread to the resolution of the instrument and check for vibration and thermal motion. Coupling to the environment also suppresses observable interference between distinct support positions. These effects help explain why a trajectory description can work at laboratory resolution even with a nonzero quantum bound.</p>"
   },
   {
    "body": "<p>Choose a case and cover the solution. Give yourself one point for each of ten items. State the system, the preparation and the observable. Give a governing relation, justify it and check the units. Name one approximation and a limit where it fails. Predict a measurable change and identify a control measurement.</p><p>If you score below eight, repeat the missing steps with a different case. Then work backward from a faint diffraction spot. Propose two explanations and a measurement that would distinguish them.</p>",
    "heading": "Review your experimental reasoning",
    "major": true
   }
  ]
 }
]);
