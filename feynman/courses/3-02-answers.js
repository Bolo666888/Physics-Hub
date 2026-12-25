Feynman.add('3-02', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>A small detector volume <span class=\"fl-inline\">dV</span> samples probability <span class=\"fl-inline\">|\\psi(\\mathbf r)|^2dV</span> for a normalized state. The complex phase can affect a later interference experiment, but a hit transfers one electron’s charge. A pure plane wave of infinite extent is an idealization. Use a finite box or a broad packet for normalized counting predictions.</p>",
  "other": {
   "A": "<p>The extended quantity supplies a distribution of possible detections. A single localized electron event carries the full charge.</p>",
   "B": "<p>A definite result of a position measurement does not establish a sharp incoming position.</p>",
   "D": "<p>Relative phases of contributions to the same outcome can change the density after recombination.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>The phase advances by <span class=\"fl-inline\">2\\pi</span> in a period and changes by <span class=\"fl-inline\">2\\pi</span> in magnitude over one wavelength. With <span class=\"fl-inline\">\\omega=2\\pi f</span>, <span class=\"fl-inline\">|\\mathbf k|=2\\pi/\\lambda</span> and <span class=\"fl-inline\">\\hbar=h/(2\\pi)</span>,</p><span class=\"fl-display\">E=hf=\\hbar\\omega,\\qquad \\mathbf p=\\hbar\\mathbf k.</span><p>The chapter uses the phase <span class=\"fl-inline\">\\omega t-\\mathbf k\\cdot\\mathbf r</span> throughout this plane-wave calculation.</p>",
  "other": {
   "A": "<p>Angular frequency and wave number contain a factor of <span class=\"fl-inline\">2\\pi</span>, so their conversion uses <span class=\"fl-inline\">\\hbar</span>.</p>",
   "B": "<p>At fixed phase the wave advances along <span class=\"fl-inline\">\\mathbf k</span>. The stated convention identifies the momentum in that direction.</p>",
   "C": "<p>The dimensions are exchanged. Action divided by length gives momentum, and action divided by time gives energy.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 4,
  "why": "<p>A single plane wave has <span class=\"fl-inline\">|\\psi|^2=|A|^2</span> everywhere. For a normalizable packet, distribute amplitude over a range of wave numbers with phases aligned near the desired center. As the distance from that center grows, different spatial phase rates allow cancellation. A square-integrable spectrum gives finite norm.</p>",
  "other": {
   "A": "<p>Multiplying by a constant rescales the uniform density without localizing it.</p>",
   "B": "<p>A constant phase cancels in the squared magnitude at every position.</p>",
   "C": "<p>Two distinct sharp wave numbers give a repeating beat pattern that extends indefinitely.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 5,
  "why": "<p>With <span class=\"fl-inline\">\\psi'=e^{i\\chi}\\psi</span>, the conjugate multiplier is <span class=\"fl-inline\">e^{-i\\chi}</span>. Hence</p><span class=\"fl-display\">\\psi'^*\\psi'=e^{-i\\chi}e^{i\\chi}\\psi^*\\psi=|\\psi|^2.</span><p>A common phase changes neither the count rate nor the relative phase of any two parts of the wave. An added spatially varying phase could affect a subsequent momentum measurement.</p>",
  "other": {
   "A": "<p>The probability includes a conjugate, cancelling the phase.</p>",
   "C": "<p>The spatial derivative of a constant is zero. A momentum shift would require a phase gradient.</p>",
   "D": "<p>Changing one branch only would define a different operation from rotating the complete state.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 6,
  "why": "<p>The inequality <span class=\"fl-inline\">\\Delta p\\ge\\hbar/(2\\Delta x)</span> raises the minimum allowed momentum width when <span class=\"fl-inline\">\\Delta x</span> shrinks. Two arbitrary states can lie different distances above that bound. For two minimum-uncertainty Gaussians, however, the narrower one necessarily has a larger <span class=\"fl-inline\">\\Delta p</span>, even at the same mean momentum.</p>",
  "other": {
   "A": "<p>The inequality involves standard deviations. The means can stay fixed.</p>",
   "B": "<p>The minimum allowed spread grows as the position width decreases, and the inequality does not fix the actual ratio.</p>",
   "C": "<p>Matching one moment does not fix the variance or shape of a distribution.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 6,
  "why": "<p>In the chapter’s Fourier convention the negative spatial phase appears in the synthesis integral,</p><span class=\"fl-display\">\\psi(x)=\\frac1{\\sqrt{2\\pi}}\\int a(k)e^{-ikx}\\,dk.</span><p>The standard-deviation bound <span class=\"fl-inline\">\\Delta x\\,\\Delta k\\ge1/2</span> becomes <span class=\"fl-inline\">\\Delta x\\,\\Delta p\\ge\\hbar/2</span> on multiplying by <span class=\"fl-inline\">\\hbar</span>, because <span class=\"fl-inline\">p=\\hbar k</span>.</p>",
  "other": {
   "B": "<p>The spectral density omits relative phases. Two packets with the same wave-number probabilities can have different positions.</p>",
   "C": "<p>Squaring the transform gives a density. The proposed lower bound also exceeds the minimum product allowed by a Gaussian.</p>",
   "D": "<p>The inequality is saturated by special preparations. General packets can have a larger product.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 7,
  "why": "<p>Choose the phases so different components align at <span class=\"fl-inline\">x_0</span>. At a displacement <span class=\"fl-inline\">s</span> two components separated by <span class=\"fl-inline\">\\Delta k</span> slip by a phase of magnitude <span class=\"fl-inline\">|\\Delta k\\,s|</span>. To cancel appreciably within a small distance, that phase must change by order one over the same distance. A wider spectrum permits this rapid cancellation.</p>",
  "other": {
   "B": "<p>Even at high wave number one plane wave has constant absolute square.</p>",
   "C": "<p>If all phases stayed aligned everywhere the interference would not confine amplitude to one region.</p>",
   "D": "<p>Multiplying a packet by a plane phase shifts the mean wave number while preserving the envelope.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 8,
  "why": "<p>Use <span class=\"fl-inline\">p=\\hbar k</span> for every spectral component. The mean transforms as <span class=\"fl-inline\">\\bar p=\\hbar\\bar k</span> and the variance as <span class=\"fl-inline\">\\sigma_p^2=\\hbar^2\\sigma_k^2</span>. Thus</p><span class=\"fl-display\">\\sigma_x\\sigma_p=\\hbar\\sigma_x\\sigma_k=\\hbar/2.</span><p>The units are momentum times length. Halving <span class=\"fl-inline\">\\sigma_x</span> for this minimum-uncertainty family doubles <span class=\"fl-inline\">\\sigma_p</span>.</p>",
  "other": {
   "A": "<p>The angular wave number <span class=\"fl-inline\">k</span> is <span class=\"fl-inline\">2\\pi/\\lambda</span>, so the momentum conversion factor is <span class=\"fl-inline\">h/(2\\pi)</span>.</p>",
   "C": "<p>A packet can have mean momentum zero and still have substantial momentum spread.</p>",
   "D": "<p>The dimensionless wave-number product needs an action factor to become a position–momentum product.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 9,
  "why": "<p>Each neutron leaves one localized count. For elastic scattering that preserves no distinguishing record of the scattering plane, all the plane amplitudes for the same outgoing direction must be added. At a Bragg angle their phases agree. Even a sequence with only one neutron in flight can therefore build a sharply peaked angular histogram.</p>",
  "other": {
   "A": "<p>The histogram distributes the locations of many events. It does not require a single neutron to be divided among the detectors.</p>",
   "B": "<p>A crystal can diffract a beam dilute enough to exclude such collisions.</p>",
   "C": "<p>Independent intensities lack the relative phases responsible for narrow interference maxima.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 10,
  "why": "<p>The extra distance traveled between neighboring planes contributes phase <span class=\"fl-inline\">\\delta=(2\\pi/\\lambda)2d\\sin\\theta</span>. Constructive addition requires <span class=\"fl-inline\">\\delta=2\\pi n</span>, giving</p><span class=\"fl-display\">2d\\sin\\theta=n\\lambda.</span><p>For example, when <span class=\"fl-inline\">\\lambda=d</span> the first order occurs at <span class=\"fl-inline\">\\theta=30^\\circ</span> measured from the planes. A higher order is geometrically possible only if <span class=\"fl-inline\">n\\lambda\\le2d</span>.</p>",
  "other": {
   "B": "<p>The extra path includes contributions on both the incoming and outgoing sides of the reflection.</p>",
   "C": "<p>A cosine would apply to the complementary angle measured from the normal.</p>",
   "D": "<p>Half-integer path differences put adjacent plane contributions in opposite phase.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 10,
  "why": "<p>For identical plane contributions with phase step <span class=\"fl-inline\">\\delta</span>, the amplitude is a geometric sum. Relative to one plane its intensity is</p><span class=\"fl-display\">\\left|\\sum_{j=0}^{N-1}e^{ij\\delta}\\right|^2=\\frac{\\sin^2(N\\delta/2)}{\\sin^2(\\delta/2)}.</span><p>The peak has limiting height <span class=\"fl-inline\">N^2</span> and the first zeros lie <span class=\"fl-inline\">2\\pi/N</span> in phase to either side. Increasing <span class=\"fl-inline\">N</span> therefore narrows the peak in phase. This assumes coherent single scattering and fixed per-plane amplitude.</p>",
  "other": {
   "A": "<p>Independent intensities have no relative phase and cannot determine the interference width.</p>",
   "B": "<p>Replacing each phase by one common value forces reinforcement even away from the peak.</p>",
   "C": "<p>The <span class=\"fl-inline\">N^2</span> enhancement requires alignment. Away from that condition the phasors partially or completely cancel.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 11,
  "why": "<p>In the far field take <span class=\"fl-inline\">A(\\mathbf q)=\\sum_j f_j e^{-i\\mathbf q\\cdot\\mathbf r_j}</span>. Replacing every <span class=\"fl-inline\">\\mathbf r_j</span> by <span class=\"fl-inline\">\\mathbf r_j+\\mathbf r_0</span> gives</p><span class=\"fl-display\">A'(\\mathbf q)=e^{-i\\mathbf q\\cdot\\mathbf r_0}A(\\mathbf q).</span><p>The phase can matter against a reference beam. The crystal’s intensity alone and the directions of its Bragg peaks remain unchanged.</p>",
  "other": {
   "B": "<p>The translation cancels from every difference of site coordinates.</p>",
   "C": "<p>Peak angles depend on relative spacings and orientation, both unchanged.</p>",
   "D": "<p>The same phase is added to all sites for any one scattering vector, preserving their phase differences.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 12,
  "why": "<p>Confining an electron to size <span class=\"fl-inline\">a</span> costs kinetic energy proportional to <span class=\"fl-inline\">1/a^2</span>. The attraction lowers the energy in proportion to <span class=\"fl-inline\">1/a</span>. Halving <span class=\"fl-inline\">a</span> multiplies the first magnitude by four and the second by two. Kinetic cost therefore wins at small radius, while the energy approaches zero from below at large radius. A finite minimum lies between them.</p>",
  "other": {
   "B": "<p>At sufficiently small radius the positive inverse-square term dominates the attraction.</p>",
   "C": "<p>A finite radius follows from the energy balance without an assumed hard surface.</p>",
   "D": "<p>Finite large radii already give a negative total energy below the separated reference value.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 13,
  "why": "<p>Estimate <span class=\"fl-inline\">p\\sim\\hbar/a</span> and insert it in <span class=\"fl-inline\">p^2/(2m)</span>. With <span class=\"fl-inline\">K=e^2/(4\\pi\\epsilon_0)</span> the electrostatic energy is <span class=\"fl-inline\">-K/a</span>. Balancing the derivatives yields</p><span class=\"fl-display\">E(a)\\sim\\frac{\\hbar^2}{2ma^2}-\\frac{K}{a},\\qquad a_0=\\frac{\\hbar^2}{mK}.</span><p>For a fixed proton this is the Bohr radius scale. A general uncertainty estimate alone need not fix its numerical coefficient exactly.</p>",
  "other": {
   "A": "<p>A negative kinetic term would incorrectly reward arbitrarily tight confinement.</p>",
   "B": "<p>Both terms are positive and decrease as <span class=\"fl-inline\">a</span> grows. This describes no attractive binding.</p>",
   "D": "<p>This reverses the signs of both physical energies, giving a maximum where the physical model has a minimum.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 13,
  "why": "<p>For <span class=\"fl-inline\">E(a)=\\hbar^2/(2ma^2)-K/a</span>, stationarity requires</p><span class=\"fl-display\">E'(a)=-\\frac{\\hbar^2}{ma^3}+\\frac{K}{a^2}=0.</span><p>Thus <span class=\"fl-inline\">a_0=\\hbar^2/(mK)</span> and <span class=\"fl-inline\">E''(a_0)=K/a_0^3&gt;0</span>. The small-radius limit is positive infinity, consistent with a minimum away from collapse.</p>",
  "other": {
   "A": "<p>Zero total energy is the separation threshold in this model. The minimum lies at negative energy.</p>",
   "B": "<p>Equal and opposite energy terms sum to zero. At the minimum the potential magnitude is twice the kinetic energy.</p>",
   "D": "<p>The attractive term alone favors collapse and omits the kinetic penalty.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 14,
  "why": "<p>Under an increase of the length scale, <span class=\"fl-inline\">T</span> varies as <span class=\"fl-inline\">a^{-2}</span> and <span class=\"fl-inline\">V</span> as <span class=\"fl-inline\">-a^{-1}</span>. At the optimum,</p><span class=\"fl-display\">a\\frac{dE}{da}=-2T-V=0.</span><p>Hence <span class=\"fl-inline\">V=-2T</span> and the total <span class=\"fl-inline\">E=T+V=-T=V/2&lt;0</span>. The positive energy needed to unbind the electron is <span class=\"fl-inline\">-E</span>.</p>",
  "other": {
   "A": "<p>This would give zero total energy and fails the derivative test.</p>",
   "B": "<p>Here the kinetic energy would exceed the magnitude of the attraction, producing positive total energy.</p>",
   "C": "<p>The kinetic term is positive and the potential is negative with the separated reference energy set to zero.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 15,
  "why": "<p>An eigenstate of a time-independent Hamiltonian satisfies <span class=\"fl-inline\">H|n\\rangle=E_n|n\\rangle</span>. In the usual Schrödinger convention its evolution is</p><span class=\"fl-display\">|n,t\\rangle=e^{-iE_nt/\\hbar}|n\\rangle.</span><p>Every projection onto a fixed measurement basis acquires the same phase. Its absolute square is unchanged, even when <span class=\"fl-inline\">E_n</span> is nonzero.</p>",
  "other": {
   "A": "<p>Adding a constant to the Hamiltonian shifts the energy reference without changing the stationary probabilities.</p>",
   "C": "<p>The time-dependent unit phase cancels against its complex conjugate in the density.</p>",
   "D": "<p>The phase evolution is itself a solution of the time-dependent Schrödinger equation.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 16,
  "why": "<p>For emission, <span class=\"fl-inline\">E_i&gt;E_f</span>. With the stated ordering the signed level frequency is negative. Energy conservation, neglecting recoil, gives</p><span class=\"fl-display\">\\omega_{fi}=\\frac{E_f-E_i}{\\hbar}&lt;0,\\qquad \\omega_\\gamma=\\frac{E_i-E_f}{\\hbar}=-\\omega_{fi}.</span><p>The photon frequency is positive even though the atom’s energy change is negative.</p>",
  "other": {
   "B": "<p>This yields the right photon frequency but reverses the specified order of levels in the signed frequency.</p>",
   "C": "<p>This would assign a negative energy to the emitted photon.</p>",
   "D": "<p>A shift of the energy zero would change the sum of the levels and leave the observed transition untouched.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 16,
  "why": "<p>For a particle in a rigid box <span class=\"fl-inline\">0&lt;x&lt;L</span>, the first wall removes the cosine solution. The second requires <span class=\"fl-inline\">\\sin(kL)=0</span>, so <span class=\"fl-inline\">k_n=n\\pi/L</span> for positive integers <span class=\"fl-inline\">n</span>. This selects discrete energies <span class=\"fl-inline\">E_n=\\hbar^2k_n^2/(2m)</span>. The time phase multiplies the whole eigenfunction, leaving its density fixed.</p>",
  "other": {
   "A": "<p>A single standing-wave mode generally has probability spread over the well.</p>",
   "C": "<p>The phase can rotate continuously while retaining unit magnitude.</p>",
   "D": "<p>Different energies in a superposition usually generate time-dependent cross terms.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 17,
  "why": "<p>Subtract the initial energy from the final energy to obtain <span class=\"fl-inline\">2.0-5.0=-3.0\\,\\mathrm{eV}</span>. The atom loses this amount and a photon carries away its positive magnitude.</p><span class=\"fl-display\">\\omega_{fi}=\\frac{-3.0\\,\\mathrm{eV}}{\\hbar},\\qquad E_\\gamma=+3.0\\,\\mathrm{eV}.</span><p>The check <span class=\"fl-inline\">E_f+E_\\gamma=E_i</span> closes the energy balance with recoil neglected.</p>",
  "other": {
   "A": "<p>The signed energy change of the atom is negative because its final energy is lower.</p>",
   "C": "<p>Both the atom and the photon would lose energy in this accounting.</p>",
   "D": "<p>The photon carries the level difference, not the sum of the two level energies.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 18,
  "why": "<p>Fix the source and compare many trials under each detector arrangement. An unmarked apparatus can show a phase-sensitive cross term. A path marker with orthogonal records removes that term from unsorted data. Each apparatus yields reproducible statistics, and the two experiments need not have the same distribution.</p>",
  "other": {
   "A": "<p>Distinguishable records reduce the contribution from interference. Complete path marking can eliminate it.</p>",
   "B": "<p>Choosing which property to measure changes the predicted statistics and need not fix the event obtained on one trial.</p>",
   "C": "<p>Different detector arrangements can implement incompatible measurements on the same preparation.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 19,
  "why": "<p>A fixed preparation supplies <span class=\"fl-inline\">|\\psi\\rangle</span> and the projective measurement supplies an orthonormal basis <span class=\"fl-inline\">|a\\rangle</span>. Completeness ensures normalization,</p><span class=\"fl-display\">\\sum_a|\\langle a|\\psi\\rangle|^2=\\langle\\psi|\\left(\\sum_a|a\\rangle\\langle a|\\right)|\\psi\\rangle=1.</span><p>The resulting probabilities refer to that chosen detector and state. No intermediate classical route is required.</p>",
  "other": {
   "B": "<p>A complex amplitude cannot in general be identified with a real frequency.</p>",
   "C": "<p>A real part can have either sign and depends on the arbitrary global phase.</p>",
   "D": "<p>Amplitude magnitudes generally do not sum to one. Their squares do for an orthonormal exhaustive measurement.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 20,
  "why": "<p>The exclusive mixture assumes that the two unchanged route populations can be counted independently. A dark interference fringe can have <span class=\"fl-inline\">|\\phi_1+\\phi_2|^2=0</span> even when <span class=\"fl-inline\">|\\phi_1|^2+|\\phi_2|^2&gt;0</span>. This excludes that additive prediction under the stated controls. It does not choose a unique interpretation of all quantum experiments.</p>",
  "other": {
   "A": "<p>Many models can differ in interpretation while reproducing the same measured cross term. This comparison tests a specific mixture rule.</p>",
   "C": "<p>Recording the route can change the physical final states and remove interference.</p>",
   "D": "<p>Recorded outcomes in disjoint screen bins are exclusive and their probabilities still add.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 20,
  "why": "<p>Compare the predictions after specifying the model’s initial state more precisely. For a smooth deterministic pendulum equation, an exact phase-space point fixes the trajectory, although nearby trajectories may separate rapidly. For the pure state <span class=\"fl-inline\">(|0\\rangle+|1\\rangle)/\\sqrt2</span>, a measurement in that basis predicts <span class=\"fl-inline\">1/2</span> for each outcome even with an ideal preparation.</p>",
  "other": {
   "B": "<p>Classical and quantum probabilities both normalize. That test cannot separate the mechanisms.</p>",
   "C": "<p>Both systems can respond to changed apparatus settings.</p>",
   "D": "<p>Irregular records can arise from deterministic sensitivity, uncontrolled noise or quantum statistics.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 21,
  "why": "<p>The coefficients of <span class=\"fl-inline\">t</span> and <span class=\"fl-inline\">x</span> give the angular frequency <span class=\"fl-inline\">\\omega=6/\\tau</span> and wave number <span class=\"fl-inline\">k=2/\\ell</span> in the stated convention. Since <span class=\"fl-inline\">E=\\hbar\\omega</span> and <span class=\"fl-inline\">p=\\hbar k</span>, both are positive for this wave. A surface of fixed phase moves toward increasing <span class=\"fl-inline\">x</span>, consistent with the momentum sign.</p>",
  "other": {
   "B": "<p>The negative sign is already present in the phase convention. Matching <span class=\"fl-inline\">-kx</span> yields positive <span class=\"fl-inline\">k</span>.</p>",
   "C": "<p>The coefficients measure phase in radians. Using <span class=\"fl-inline\">h</span> here introduces an extra factor of <span class=\"fl-inline\">2\\pi</span>.</p>",
   "D": "<p>The coefficient of time fixes the energy and the coefficient of position fixes the momentum.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 22,
  "why": "<p>The nonrelativistic kinetic energy is the leading correction above the rest energy at small momentum. For a free massive particle the positive relativistic energy is</p><span class=\"fl-display\">E=\\sqrt{m^2c^4+p^2c^2}.</span><p>Expanding for <span class=\"fl-inline\">p\\ll mc</span> gives <span class=\"fl-inline\">E\\simeq mc^2+p^2/(2m)</span>. At high momentum the group velocity <span class=\"fl-inline\">dE/dp=pc^2/E</span> approaches <span class=\"fl-inline\">c</span> instead of growing without limit.</p>",
  "other": {
   "A": "<p>Relativistic free motion also admits a description using energy and momentum modes.</p>",
   "B": "<p>The factor <span class=\"fl-inline\">2\\pi</span> distinguishing <span class=\"fl-inline\">h</span> from <span class=\"fl-inline\">\\hbar</span> comes from using angular wave number, independent of speed.</p>",
   "D": "<p>A constant leaves the slope <span class=\"fl-inline\">p/m</span> unchanged, so the high-momentum group velocity would still be incorrect.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 23,
  "why": "<p>Replace <span class=\"fl-inline\">k</span> by <span class=\"fl-inline\">-k</span> in <span class=\"fl-inline\">Ae^{i(\\omega t-kx)}</span>. The slope of the spatial phase changes sign and <span class=\"fl-inline\">p</span> becomes <span class=\"fl-inline\">-\\hbar k</span>. The position density remains <span class=\"fl-inline\">|A|^2</span> because the exponential has unit modulus in either case. A momentum measurement distinguishes these two states.</p>",
  "other": {
   "A": "<p>A probability density cannot acquire a negative sign.</p>",
   "C": "<p>Density alone omits the spatial phase gradient that identifies the propagation direction.</p>",
   "D": "<p>A standing wave would require a superposition of the two directions. Here one wave replaces the other.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 23,
  "why": "<p>If the routes leave identical final spin and apparatus states, their amplitudes interfere at recombination. For equal contributions <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">Ae^{i\\delta}</span> the count density is <span class=\"fl-inline\">2|A|^2(1+\\cos\\delta)</span>. A phase change of <span class=\"fl-inline\">\\pi</span> exchanges the bright and dark outputs in a balanced interferometer.</p>",
  "other": {
   "A": "<p>That operation would miss the observed response to phase shifts.</p>",
   "B": "<p>A product describes successive stages along a path. A neutron can reach the output through either branch here.</p>",
   "C": "<p>Magnitudes alone force the constructive result even for opposite phases.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 24,
  "why": "<p>In a normalized state, <span class=\"fl-inline\">\\int_R |\\psi|^2\\,dV</span> predicts the probability of detecting a particle in region <span class=\"fl-inline\">R</span>. A value of <span class=\"fl-inline\">0.30</span> predicts about 30 percent of many trials there. It does not split one particle’s measured charge or mass into fractions. States with the same initial density can have different phases and later evolve differently.</p>",
  "other": {
   "B": "<p>A localized ideal detection registers the particle as one event. The fraction describes repeated measurements.</p>",
   "C": "<p>Taking an absolute square eliminates spatial phase information.</p>",
   "D": "<p>A continuous position density has units of inverse volume. A finite-region probability requires an integral.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 25,
  "why": "<p>If <span class=\"fl-inline\">p_{\\rm read}=p+\\epsilon</span> and the detector error is independent, the covariance vanishes. Thus <span class=\"fl-inline\">\\sigma_{\\rm read}^2=\\sigma_p^2+\\sigma_{\\rm det}^2</span>. Here</p><span class=\"fl-display\">\\sigma_p=\\sqrt{5^2-3^2}=4</span><p>in the given momentum units. A restrictive acceptance window would also distort the sample and needs a separate response model.</p>",
  "other": {
   "A": "<p>Direct subtraction treats the errors as aligned changes in width. Independent blur adds variances.</p>",
   "B": "<p>Adding the detector variance again would describe further blurring.</p>",
   "D": "<p>Ignoring the calibrated detector overestimates the state’s intrinsic spread.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 25,
  "why": "<p>Substitute <span class=\"fl-inline\">y=x-a</span> in the expectation of position. The translated packet has mean <span class=\"fl-inline\">\\bar x+a</span>. Multiplication by <span class=\"fl-inline\">e^{-ik_0x}</span> shifts each Fourier factor <span class=\"fl-inline\">e^{-ikx}</span> to <span class=\"fl-inline\">e^{-i(k+k_0)x}</span>, so <span class=\"fl-inline\">\\bar p</span> rises by <span class=\"fl-inline\">\\hbar k_0</span>. The two densities are simply translated, leaving their standard deviations unchanged.</p>",
  "other": {
   "A": "<p>The envelope is centered farther to the right for positive <span class=\"fl-inline\">a</span>, and the phase convention shifts its wave numbers upward by <span class=\"fl-inline\">k_0</span>.</p>",
   "C": "<p>A rigid translation leaves the shape and width unchanged. The linear phase also preserves the position density.</p>",
   "D": "<p>The added phase varies with position, so it changes the momentum distribution even though it has unit magnitude.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 26,
  "why": "<p>For an ideal uniformly illuminated slit of width <span class=\"fl-inline\">a</span>, the outgoing amplitude contains <span class=\"fl-inline\">\\sin u/u</span>, with <span class=\"fl-inline\">u=ap_x/(2\\hbar)</span>. The first zero has <span class=\"fl-inline\">u=\\pi</span>, so</p><span class=\"fl-display\">|p_x|_{\\rm first\\ zero}=\\frac{2\\pi\\hbar}{a}=\\frac ha.</span><p>Halving <span class=\"fl-inline\">a</span> doubles this characteristic width. A sharp-edged slit has long momentum tails, so the first zero is a more useful measure here than the standard deviation.</p>",
  "other": {
   "A": "<p>The real-space opening narrows while its Fourier pattern broadens.</p>",
   "B": "<p>Fixed wavelength keeps the total momentum fixed but permits a change in its transverse distribution. The minimum must still be accessible.</p>",
   "D": "<p>A factor of four would arise on squaring a doubled momentum. This question asks for momentum itself.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 27,
  "why": "<p>Prepare two identical ensembles. Measure position on the first and momentum on the second, so no particle has undergone the other measurement. The predicted widths still obey <span class=\"fl-inline\">\\Delta x\\,\\Delta p\\ge\\hbar/2</span> because their amplitudes are Fourier partners. Instrumental errors and sequential disturbance can contribute additional spread.</p>",
  "other": {
   "A": "<p>Momentum measurements on a fresh ensemble still exhibit the spectral distribution of its state.</p>",
   "C": "<p>Calibration can remove a bias or account for instrument response. It does not collapse a distribution of preparation outcomes to one value.</p>",
   "D": "<p>Avoiding a sequential disturbance does not change the mathematical relation between the two state distributions.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 28,
  "why": "<p>A finite train of <span class=\"fl-inline\">N</span> planes has a main peak of width proportional to <span class=\"fl-inline\">1/N</span> in phase. Thermal displacements also change the site phases. Their average can reduce the coherent peaks and add diffuse scattering. The two effects are distinct, and a reduction in peak height alone need not imply a smaller domain.</p>",
  "other": {
   "A": "<p>A shorter coherent sequence tolerates a wider range of phase errors and gives a broader peak.</p>",
   "B": "<p>Different thermal displacements introduce phase differences between scattered waves.</p>",
   "D": "<p>A common displacement contributes a common phase at fixed momentum transfer. It preserves the intensity of an isolated crystal.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 28,
  "why": "<p>First-order constructive diffraction requires <span class=\"fl-inline\">\\sin\\theta=\\lambda/(2d)</span>. If <span class=\"fl-inline\">\\lambda&gt;2d</span>, this would exceed the largest possible sine, so there is no real angle. Higher positive orders require an even larger path difference and cannot rescue the proposed peak.</p>",
  "other": {
   "A": "<p>The path difference <span class=\"fl-inline\">2d\\sin\\theta</span> approaches zero at grazing incidence measured from the planes.</p>",
   "B": "<p>Second order requires a path difference <span class=\"fl-inline\">2\\lambda</span> and makes the condition more restrictive.</p>",
   "D": "<p>At <span class=\"fl-inline\">90^\\circ</span> the first-order condition requires exactly <span class=\"fl-inline\">\\lambda=2d</span>.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 29,
  "why": "<p>Let <span class=\"fl-inline\">d_{\\max}</span> be the largest spacing with nonzero scattering strength. For any positive order <span class=\"fl-inline\">n</span>,</p><span class=\"fl-display\">\\lambda=\\frac{2d\\sin\\theta}{n}\\le 2d_{\\max}.</span><p>Numerous crystallite orientations can scatter shorter wavelengths out of the forward beam. Longer wavelengths avoid this Bragg loss, improving their relative transmission. Absorption and other scattering can still reduce the transmitted beam.</p>",
  "other": {
   "A": "<p>Rotation changes the angle between planes and beam. It preserves the spacings themselves.</p>",
   "B": "<p>Higher order lowers the longest allowed wavelength to <span class=\"fl-inline\">2d/n</span>.</p>",
   "C": "<p>The mechanism considered is diffraction into other directions. It requires no complete absorption below the threshold.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 30,
  "why": "<p>For indistinguishable scattering sites the amplitude at a specified momentum transfer is <span class=\"fl-inline\">\\sum_j f_j e^{-i\\mathbf q\\cdot\\mathbf r_j}</span>. A Bragg maximum reflects alignment of many terms. A complete record naming the scattering atom would remove interference between different recorded sites from the unsorted pattern.</p>",
  "other": {
   "A": "<p>Coherent lattice scattering does not assign a privileged route through the first site.</p>",
   "B": "<p>Many sites can contribute the same momentum transfer. The angle constrains the lattice geometry.</p>",
   "D": "<p>An incoherent sum lacks the cross terms that give the enhanced Bragg maximum.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 30,
  "why": "<p>For a one-electron ion with a fixed point nucleus, replacing <span class=\"fl-inline\">K=e^2/(4\\pi\\epsilon_0)</span> by <span class=\"fl-inline\">ZK</span> in the estimate gives <span class=\"fl-inline\">a\\sim a_0/Z</span>. In a many-electron atom, repulsion and screening change the potential. Finite nuclear mass calls for the reduced mass in a two-body model, and tightly bound electrons at large <span class=\"fl-inline\">Z</span> can require relativistic dynamics.</p>",
  "other": {
   "A": "<p>Larger charge can increase the inner electrons’ characteristic speeds, making the nonrelativistic approximation less reliable.</p>",
   "B": "<p>A common shift of energies cannot correct a predicted radius or change level separations.</p>",
   "C": "<p>Other electrons alter the effective force, and different shells generally have different spatial distributions.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 31,
  "why": "<p>Minimizing <span class=\"fl-inline\">\\hbar^2/(2ma^2)-K/a</span> gives <span class=\"fl-inline\">a_*=\\hbar^2/(mK)</span>. At fixed <span class=\"fl-inline\">K</span> the radius varies inversely with the orbiting mass. Doubling it halves <span class=\"fl-inline\">a_*</span>, because a heavier particle has a smaller kinetic cost for the same momentum spread.</p>",
  "other": {
   "B": "<p>The kinetic-energy coefficient is inversely proportional to mass. A heavier particle can be confined more tightly.</p>",
   "C": "<p>The square of momentum in the energy does not imply a square-root mass law for the minimizing radius.</p>",
   "D": "<p>The stationary condition contains the mass as well as the Coulomb coupling.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 32,
  "why": "<p>Confinement on a scale <span class=\"fl-inline\">L</span> gives a characteristic momentum <span class=\"fl-inline\">\\hbar/L</span> and kinetic scale <span class=\"fl-inline\">\\hbar^2/(2m^*L^2)</span>. In a fixed-shape infinite well every energy difference scales this way. Halving the dot size therefore increases the level spacing by a factor of four in this model.</p>",
  "other": {
   "A": "<p>Smaller dimensions force more rapid spatial variation of the confined state.</p>",
   "B": "<p>The material mass is unchanged, but the permitted wave numbers change.</p>",
   "C": "<p>Wave numbers double. Kinetic energy is quadratic in them, giving a larger factor.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 32,
  "why": "<p>Confinement over a scale <span class=\"fl-inline\">a</span> requires a momentum spread of order <span class=\"fl-inline\">\\hbar/a</span>. Even with zero mean momentum, <span class=\"fl-inline\">\\langle p^2\\rangle</span> is positive, so the kinetic energy rises roughly as <span class=\"fl-inline\">1/a^2</span>. The Hamiltonian’s existing kinetic term accounts for the competition with attraction.</p>",
  "other": {
   "B": "<p>The argument uses the electron and nuclear charges already present in the Coulomb potential.</p>",
   "C": "<p>Tighter localization increases the lower bound on momentum spread.</p>",
   "D": "<p>The attraction retains the same sign. Its inverse-radius growth is slower than the kinetic cost.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 33,
  "why": "<p>An ideal infinite-lived eigenstate of an isolated time-independent Hamiltonian has a sharp energy. For an excited state whose population decays as <span class=\"fl-inline\">e^{-t/\\tau}</span> into a stable lower state, the decaying amplitude has envelope <span class=\"fl-inline\">e^{-t/(2\\tau)}</span>. Its spectral intensity has a natural full width at half maximum <span class=\"fl-inline\">\\Delta\\omega=1/\\tau</span>. External fields and interactions can also move or split the line.</p>",
  "other": {
   "A": "<p>A decaying excitation has finite coherence time and can give a range of photon frequencies.</p>",
   "B": "<p>A shorter temporal envelope has a broader Fourier spectrum.</p>",
   "C": "<p>Different energy shifts of the upper and lower states change their separation.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 34,
  "why": "<p>If <span class=\"fl-inline\">E'_n=E_n+C</span>, the signed transition frequency becomes</p><span class=\"fl-display\">\\omega'_{fi}=\\frac{(E_f+C)-(E_i+C)}{\\hbar}=\\omega_{fi}.</span><p>The state acquires a common phase <span class=\"fl-inline\">e^{-iCt/\\hbar}</span> in the Schrödinger convention, but relative phases and spectral lines are unchanged.</p>",
  "other": {
   "A": "<p><span class=\"fl-inline\">C/\\hbar</span> shifts each energy phase rate equally and cancels from their difference.</p>",
   "B": "<p>The two levels enter a photon energy with opposite signs.</p>",
   "D": "<p>The ground level receives the same shift as all other levels.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 35,
  "why": "<p>With signed frequencies, add the two neighboring energy differences. The intermediate energy cancels.</p><span class=\"fl-display\">\\hbar(\\omega_{31}+\\omega_{10})=(E_3-E_1)+(E_1-E_0)=E_3-E_0.</span><p>Thus <span class=\"fl-inline\">\\omega_{30}=\\omega_{31}+\\omega_{10}</span>. For measured lines, compare the residual with the combined measurement uncertainty.</p>",
  "other": {
   "A": "<p>Subtraction makes the intermediate energy appear twice with the same sign.</p>",
   "C": "<p>A product of frequencies has units of inverse time squared.</p>",
   "D": "<p>The sum, before any averaging, already gives the full energy difference divided by <span class=\"fl-inline\">\\hbar</span>.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 35,
  "why": "<p>For energy <span class=\"fl-inline\">E</span> the state vector evolves as <span class=\"fl-inline\">|\\psi(t)\\rangle=e^{-iEt/\\hbar}|\\psi(0)\\rangle</span>. The projector <span class=\"fl-inline\">|\\psi(t)\\rangle\\langle\\psi(t)|</span> stays fixed because the two phases cancel. A superposition of distinct energies, by contrast, can acquire a measurable relative phase.</p>",
  "other": {
   "B": "<p>The derivative is <span class=\"fl-inline\">-iE|\\psi\\rangle/\\hbar</span> and is nonzero for <span class=\"fl-inline\">E\\ne0</span>.</p>",
   "C": "<p>The eigenvalue stays fixed. The phase is the time-dependent factor.</p>",
   "D": "<p>Different energy components accumulate different phases that can affect measurements outside the energy basis.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 36,
  "why": "<p>If two accounts give the same probability for every recorded outcome under every preparation and measurement in scope, any data set has the same predicted distribution under both. More trials can refine the frequencies. Distinguishing the accounts experimentally would require an arrangement for which their predictions differ.</p>",
  "other": {
   "A": "<p>More data distinguish different predicted distributions. Identical distributions stay identical at every sample size.</p>",
   "C": "<p>Many descriptions can assign normalized probabilities.</p>",
   "D": "<p>The premises specify agreement about observations. They do not specify how the accounts describe unobserved events.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 37,
  "why": "<p>A passive unitary basis change preserves overlaps when both states and measurement vectors are transformed. For a remote projective measurement with projectors <span class=\"fl-inline\">Q_b</span>, summing over the unreported outcomes gives</p><span class=\"fl-display\">\\sum_b P(a,b)=\\langle\\psi|P_a\\otimes I|\\psi\\rangle</span><p>because <span class=\"fl-inline\">\\sum_b Q_b=I</span>. Thus the local probability is independent of the remote choice of complete basis, even though selected correlations may depend on it.</p>",
  "other": {
   "A": "<p>A single component depends on basis. Completeness of the unreported measurement removes its influence on the local marginal.</p>",
   "C": "<p>Components transform under a change of basis while predictions for the same physical test remain invariant.</p>",
   "D": "<p>Sorting by a correlated outcome can reveal a different conditional distribution. This requires the outcome labels.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 37,
  "why": "<p>Measuring <span class=\"fl-inline\">|0\\rangle</span> in the <span class=\"fl-inline\">\\{|0\\rangle,|1\\rangle\\}</span> basis gives probabilities <span class=\"fl-inline\">(1,0)</span>. An apparatus measuring <span class=\"fl-inline\">(|0\\rangle\\pm|1\\rangle)/\\sqrt2</span> gives <span class=\"fl-inline\">(1/2,1/2)</span> for the same input. The physical measurement has changed. A passive rewriting of both state and apparatus would instead preserve the predictions.</p>",
  "other": {
   "A": "<p>A new detector basis can change the overlaps with an unchanged state.</p>",
   "B": "<p>Mixing results from different settings would describe a different protocol with randomized settings.</p>",
   "D": "<p>The state and projective measurement already specify the probabilities. An interpretation is experimentally relevant here only if it changes a prediction.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 38,
  "why": "<p>A path-dependent interaction can leave normalized record states with overlap <span class=\"fl-inline\">s</span>. The unsorted cross term is <span class=\"fl-inline\">2\\operatorname{Re}(\\phi_1^*\\phi_2s)</span>. Orthogonal records set <span class=\"fl-inline\">s=0</span> even if the data remain unread. To explain a statistical change, specify the coupling or a change to the event selection.</p>",
  "other": {
   "A": "<p>The joint-state calculation already contains orthogonal records before any person receives the data.</p>",
   "B": "<p>The measured contrast is calculable from the interactions and record overlap, with no attention variable required.</p>",
   "D": "<p>A common identical record carries no distinguishing information and leaves the interference term intact.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 39,
  "why": "<p>Conjugating the plane-wave expression reverses the sign in the exponent. Transform the accompanying dynamical and operator conventions consistently. The identities <span class=\"fl-inline\">|z^*|^2=|z|^2</span> and <span class=\"fl-inline\">\\cos(-\\delta)=\\cos\\delta</span> then preserve the predicted counts. Changing only one arm would be a different physical operation.</p>",
  "other": {
   "A": "<p>The labeling of the phase and the operator extracting momentum are changed together.</p>",
   "C": "<p>The squared magnitude is invariant under complex conjugation and cannot become negative.</p>",
   "D": "<p>Conjugating all contributions preserves the real part of their interference products.</p>"
  }
 },
 "FRQ-01": {
  "page": 40,
  "why": "<p><b>(a)</b> The derivatives of the phase are <span class=\"fl-inline\">+\\omega</span> in time and <span class=\"fl-inline\">-k</span> in space. With this exponential use the conjugate convention for the generators.</p><span class=\"fl-display\">-i\\hbar\\partial_t\\psi=\\hbar\\omega\\psi,\\qquad i\\hbar\\partial_x\\psi=\\hbar k\\psi.</span><p>Thus <span class=\"fl-inline\">E=\\hbar\\omega</span> and <span class=\"fl-inline\">p=\\hbar k</span>. The alternative wave <span class=\"fl-inline\">e^{i(kx-\\omega t)}</span> pairs with <span class=\"fl-inline\">i\\hbar\\partial_t</span> and <span class=\"fl-inline\">-i\\hbar\\partial_x</span>. Reversing only the exponential would give the wrong signs.</p><p><b>(b)</b> At fixed <span class=\"fl-inline\">x</span> the phase increases by <span class=\"fl-inline\">\\omega\\Delta t</span>. At fixed <span class=\"fl-inline\">t</span> a displacement gives <span class=\"fl-inline\">-k\\Delta x</span>. For simultaneous shifts the extra factor is <span class=\"fl-inline\">e^{i\\Delta\\phi}</span> with</p><span class=\"fl-display\">\\Delta\\phi=\\omega\\Delta t-k\\Delta x=\\frac{E\\Delta t-p\\Delta x}{\\hbar}.</span><p><b>(c)</b> Both <span class=\"fl-inline\">E\\Delta t</span> and <span class=\"fl-inline\">p\\Delta x</span> have units of action, so division by <span class=\"fl-inline\">\\hbar</span> gives a dimensionless number. An extra real phase <span class=\"fl-inline\">\\chi</span> multiplies the amplitude by <span class=\"fl-inline\">e^{i\\chi}</span> and the conjugate by <span class=\"fl-inline\">e^{-i\\chi}</span>. Their product remains <span class=\"fl-inline\">|\\psi|^2=|A|^2</span>.</p><p><b>(d)</b> Reversing <span class=\"fl-inline\">k</span> reverses <span class=\"fl-inline\">p</span> but leaves the uniform position density unchanged. In three dimensions use <span class=\"fl-inline\">\\psi=Ae^{i(\\omega t-\\mathbf k\\cdot\\mathbf r)}</span>. The vector generator <span class=\"fl-inline\">i\\hbar\\nabla</span> gives <span class=\"fl-inline\">\\mathbf p=\\hbar\\mathbf k</span>, so <span class=\"fl-inline\">\\mathbf k\\to-\\mathbf k</span> reverses the entire momentum. Neither choice localizes the ideal plane wave.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points:</b> 1 point for identifying the phase rates <i>+ω</i> and <i>-k</i>; 1 point for stating a translation-generator convention consistent with <i>e<sup>i(ω t-kx)</sup></i>; 1 point for obtaining <i>E=</i>ℏ<i>ω</i>, <i>p=</i>ℏ <i>k</i> and warning against mixing conjugate sign conventions.</li><li><b>Part (b), 3 points.</b> Calculate the time increment. Calculate the signed position increment. Write their sum using energy and momentum.</li><li><b>Part (c), 3 points.</b> Verify the units of both terms. Use the conjugate phase. Recover the unchanged density.</li><li><b>Part (d), 3 points.</b> Reverse the one-dimensional momentum. Generalize the phase and generator to three dimensions. Check the density and localization.</li></ul><h4>Acceptable alternatives</h4><p>An opposite exponential convention is acceptable if all signs are consistent.</p><h4>Common errors</h4><p>Do not identify phase itself with probability.</p>"
 },
 "FRQ-02": {
  "page": 41,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">\\bar\\omega=(\\omega_++\\omega_-)/2</span>, <span class=\"fl-inline\">\\Delta\\omega=\\omega_+-\\omega_-</span> and <span class=\"fl-inline\">k_\\pm=k_0\\pm\\Delta k/2</span>. For equal amplitudes <span class=\"fl-inline\">A</span>, factor out the mean phase.</p><span class=\"fl-display\">\\begin{aligned}\\psi&amp;=A[e^{i(\\omega_+t-k_+x)}+e^{i(\\omega_-t-k_-x)}]\\\\&amp;=2Ae^{i(\\bar\\omega t-k_0x)}\\cos\\frac{\\Delta\\omega t-\\Delta kx}{2}.\\end{aligned}</span><p>The signed cosine repeats after <span class=\"fl-inline\">4\\pi/|\\Delta k|</span>. Its square repeats after <span class=\"fl-inline\">2\\pi/|\\Delta k|</span> because a sign flip leaves the density unchanged.</p><p><b>(b)</b> The density averages to <span class=\"fl-inline\">2|A|^2</span> over each spatial period. Repeating these intervals to infinity gives an infinite integral for <span class=\"fl-inline\">A\\ne0</span> and <span class=\"fl-inline\">\\Delta k\\ne0</span>. An isolated packet on the infinite line instead needs a square-integrable spectrum whose phases create a decaying envelope. A large periodic box allows a discrete approximation to that spectrum.</p><p><b>(c)</b> Follow a particular modulation maximum at constant <span class=\"fl-inline\">\\Delta\\omega t-\\Delta kx</span>. Differentiation gives</p><span class=\"fl-display\">v_{\\rm beat}=\\frac{\\Delta\\omega}{\\Delta k}\\longrightarrow\\left.\\frac{d\\omega}{dk}\\right|_{k_0}</span><p>for a narrow separation on a differentiable branch. For <span class=\"fl-inline\">\\omega=\\hbar k^2/(2m)</span> the finite difference is already <span class=\"fl-inline\">\\hbar k_0/m</span>.</p><p><b>(d)</b> A smooth, initially aligned spectrum of width <span class=\"fl-inline\">\\sigma_k</span> gives a localization scale of order <span class=\"fl-inline\">1/\\sigma_k</span>. For an unchirped Gaussian <span class=\"fl-inline\">\\sigma_x=1/(2\\sigma_k)</span>. The linear term of <span class=\"fl-inline\">\\omega(k)</span> translates the packet. Curvature makes the velocities vary by order <span class=\"fl-inline\">|\\omega''(k_0)|\\sigma_k</span>, producing spreading over time.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Add the two components. Factor out the carrier. Distinguish the amplitude and density periods.</li><li><b>Part (b), 3 points.</b> Show why the repeated pattern is nondecaying. Test its normalization. Specify a spectrum capable of localization.</li><li><b>Part (c), 3 points.</b> Fix the modulation phase. Obtain the finite-difference speed. Identify the group-velocity limit.</li><li><b>Part (d), 3 points.</b> Invert the bandwidth to estimate size. Link translation to the linear term. Explain spreading from curvature.</li></ul><h4>Acceptable alternatives</h4><p>A sine-cosine factorization or the opposite exponential sign convention is fully acceptable if all phase signs and velocities are consistent.</p><h4>Common errors</h4><p>Do not call the infinite periodic beat a localized packet, confuse the amplitude period with the intensity period, or identify phase velocity with group velocity without examining the dispersion relation.</p>"
 },
 "FRQ-03": {
  "page": 43,
  "why": "<p><b>(a)</b> Choose the center <span class=\"fl-inline\">x_0</span>. With the chapter’s spatial convention a normalized amplitude is</p><span class=\"fl-display\">\\psi(x)=(2\\pi\\sigma_x^2)^{-1/4}e^{-(x-x_0)^2/(4\\sigma_x^2)}e^{-ik_0x}.</span><p>The modulus squared is a Gaussian of variance <span class=\"fl-inline\">\\sigma_x^2</span> and mean <span class=\"fl-inline\">x_0</span>. The linear phase sets the mean wave number <span class=\"fl-inline\">k_0</span>.</p><p><b>(b)</b> Use <span class=\"fl-inline\">a(k)=(2\\pi)^{-1/2}\\int\\psi(x)e^{ikx}\\,dx</span>. With <span class=\"fl-inline\">y=x-x_0</span> and <span class=\"fl-inline\">q=k-k_0</span>, complete the square in <span class=\"fl-inline\">-y^2/(4\\sigma_x^2)+iqy</span>. This yields</p><span class=\"fl-display\">a(k)=\\left(\\frac{2\\sigma_x^2}{\\pi}\\right)^{1/4}e^{-\\sigma_x^2q^2}e^{iqx_0}.</span><p>Since <span class=\"fl-inline\">|a(k)|^2\\propto e^{-2\\sigma_x^2 q^2}</span>, its width is <span class=\"fl-inline\">\\sigma_k=1/(2\\sigma_x)</span>. Thus <span class=\"fl-inline\">\\sigma_p=\\hbar/(2\\sigma_x)</span> and <span class=\"fl-inline\">\\sigma_x\\sigma_p=\\hbar/2</span>.</p><p><b>(c)</b> A linear phase translates the entire momentum distribution without stretching it. A quadratic phase rotates different parts of the packet at different spatial rates. It leaves <span class=\"fl-inline\">|\\psi(x)|^2</span> unchanged while correlating position and momentum. A Gaussian position density alone therefore cannot establish the minimum product.</p><p><b>(d)</b> For <span class=\"fl-inline\">\\psi'=e^{i\\beta x^2}\\psi</span> the generator <span class=\"fl-inline\">p=i\\hbar\\partial_x</span> gives <span class=\"fl-inline\">p\\psi'=e^{i\\beta x^2}(p-2\\hbar\\beta x)\\psi</span>. The mean momentum shifts by <span class=\"fl-inline\">-2\\hbar\\beta x_0</span>. The original symmetrized covariance vanishes, so</p><span class=\"fl-display\">\\sigma_{p'}^2=\\hbar^2\\left[\\frac{1}{4\\sigma_x^2}+4\\beta^2\\sigma_x^2\\right].</span><p>The product exceeds <span class=\"fl-inline\">\\hbar/2</span> for nonzero <span class=\"fl-inline\">\\beta</span>. A momentum histogram measures the broadening. Tracking the packet width during free flight also probes the sign of the covariance.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the normalized prefactor. Use the amplitude width that yields variance <span class=\"fl-inline\">\\sigma_x^2</span>. Identify the two means.</li><li><b>Part (b), 3 points.</b> Transform the amplitude with the stated convention. Read <span class=\"fl-inline\">\\sigma_k</span> from the spectral density. Derive <span class=\"fl-inline\">\\sigma_p</span> and the minimum product.</li><li><b>Part (c), 3 points.</b> Contrast linear and quadratic phase gradients. Keep the initial density fixed. Relate the new covariance to the momentum width.</li><li><b>Part (d), 3 points.</b> Differentiate the added phase. Derive the variance using the original zero covariance. Describe a chirp-sensitive measurement.</li></ul><h4>Acceptable alternatives</h4><p>Any normalized Gaussian convention earns full credit if the stated <i>σ<sub>x</sub></i> is the probability standard deviation and the Fourier factors are used consistently.</p><h4>Common errors</h4><p>Do not confuse the amplitude's exponential width with the density variance, omit the no-chirp condition, or infer minimum uncertainty from <i>|ψ|<sup>2</sup></i> alone.</p>"
 },
 "FRQ-04": {
  "page": 44,
  "why": "<p><b>(a)</b> Let the recorded coordinate be <span class=\"fl-inline\">Y=X+\\epsilon</span> with intrinsic position <span class=\"fl-inline\">X</span> and independent zero-mean Gaussian detector error <span class=\"fl-inline\">\\epsilon</span>. For each possible true position, weight the detector response <span class=\"fl-inline\">R(y-x)</span> by the intrinsic density <span class=\"fl-inline\">p_X(x)</span>. The result is the convolution</p><span class=\"fl-display\">p_Y(y)=\\int R(y-x)p_X(x)\\,dx.</span><p><b>(b)</b> The variance of a sum contains <span class=\"fl-inline\">2\\operatorname{Cov}(X,\\epsilon)</span>, which vanishes by independence. Hence</p><span class=\"fl-display\">\\sigma_{\\rm meas}^2=\\sigma_{\\rm state}^2+\\sigma_{\\rm det}^2,\\qquad \\sigma_{\\rm state}=\\sqrt{\\sigma_{\\rm meas}^2-\\sigma_{\\rm det}^2}.</span><p>The Gaussian assumption fixes the shape of the convolution. Independent additive errors with finite variance obey the same variance rule.</p><p><b>(c)</b> A real deconvolved width requires <span class=\"fl-inline\">D=\\sigma_{\\rm meas}^2-\\sigma_{\\rm det}^2\\ge0</span>. Equality leaves no resolved intrinsic width. Near zero, the derivative <span class=\"fl-inline\">1/(2\\sqrt D)</span> amplifies small calibration errors. If data are compatible with <span class=\"fl-inline\">D=0</span>, report the unresolved width or a suitable upper limit.</p><p><b>(d)</b> For an arbitrary calibrated response with parameters <span class=\"fl-inline\">\\lambda</span>, predict the data from a state model with parameters <span class=\"fl-inline\">\\theta</span> using</p><span class=\"fl-display\">p_Y(y\\mid\\theta,\\lambda)=\\int R(y\\mid x,\\lambda)p_X(x\\mid\\theta)\\,dx.</span><p>Fit this prediction to the measured histogram with calibration data constraining <span class=\"fl-inline\">\\lambda</span>. Profile over the response parameters or sample them jointly with the state parameters. Report the resulting width interval, retaining correlations and the nonnegative width constraint.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the two independent random variables. Define the detector response. Integrate over true positions.</li><li><b>Part (b), 3 points.</b> Expand the variance of a sum. Explain why the covariance vanishes. Solve for the intrinsic standard deviation.</li><li><b>Part (c), 3 points.</b> Derive the reality condition. Explain sensitivity near zero. Qualify a marginally resolved result.</li><li><b>Part (d), 3 points.</b> Define a full conditional response. Fit the forward prediction. Propagate calibration uncertainty through the fit.</li></ul><h4>Acceptable alternatives</h4><p>A covariance-based derivation is acceptable.</p><h4>Common errors</h4><p>Do not subtract standard deviations linearly.</p>"
 },
 "FRQ-05": {
  "page": 45,
  "why": "<p><b>(a)</b> Use a timed source, a collimated beam and a detector at a known distance <span class=\"fl-inline\">L</span>. For free motion the longitudinal velocity is constant. The measured interval <span class=\"fl-inline\">t</span> gives <span class=\"fl-inline\">v=L/t</span>, and the nonrelativistic momentum component is <span class=\"fl-inline\">mv</span>. A spread in directions would complicate the inference of total momentum.</p><p><b>(b)</b> For <span class=\"fl-inline\">t&gt;0</span> the inferred momentum decreases as the arrival time increases.</p><span class=\"fl-display\">p=\\frac{mL}{t},\\qquad \\frac{dp}{dt}=-\\frac{mL}{t^2}.</span><p>To first order, a small timing uncertainty <span class=\"fl-inline\">\\sigma_t</span> contributes a positive width</p><span class=\"fl-display\">\\sigma_{p,t}\\simeq\\left|\\frac{dp}{dt}\\right|\\sigma_t=p\\frac{\\sigma_t}{t}.</span><p><b>(c)</b> The earliest particles carry the greatest forward momentum. An extended source changes the actual path length, and a finite start pulse or a slow detector adds timing jitter. With independent small errors the fractional instrumental variance is approximately <span class=\"fl-inline\">(\\sigma_L/L)^2+(\\sigma_t/t)^2</span>. Model this response before inferring a beam width.</p><p><b>(d)</b> For <span class=\"fl-inline\">t&gt;L/c</span> put <span class=\"fl-inline\">\\beta=L/(ct)</span> and <span class=\"fl-inline\">\\gamma=(1-\\beta^2)^{-1/2}</span>. The chain rule gives <span class=\"fl-inline\">dp/dv=m\\gamma^3</span>, so</p><span class=\"fl-display\">p=\\frac{mL}{\\sqrt{t^2-L^2/c^2}},\\qquad \\frac{\\sigma_{p,t}}{p}\\simeq\\gamma^2\\frac{\\sigma_t}{t}.</span><p>At fixed speed, increasing <span class=\"fl-inline\">L</span> increases <span class=\"fl-inline\">t</span> and reduces this contribution. The packet spreads during flight, and a detector of fixed area subtends a smaller angle. Compare the predicted arrival distribution convolved with the timing response and the surviving counts when choosing <span class=\"fl-inline\">L</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define start and stop times. Connect free motion to <span class=\"fl-inline\">L/t</span>. Identify the measured momentum component.</li><li><b>Part (b), 3 points.</b> Obtain <span class=\"fl-inline\">p(t)</span>. Evaluate the absolute derivative. Propagate timing jitter to momentum.</li><li><b>Part (c), 3 points.</b> Rank arriving particles. Explain the effect of source size. Explain a timing contribution.</li><li><b>Part (d), 3 points.</b> Use relativistic momentum. Derive the <span class=\"fl-inline\">\\gamma^2</span> timing penalty. Weigh the longer delay against spreading and acceptance.</li></ul><h4>Acceptable alternatives</h4><p>An energy-based derivation is acceptable.</p><h4>Common errors</h4><p>Do not treat arrival-time spread as intrinsic momentum width without response corrections.</p>"
 },
 "FRQ-06": {
  "page": 47,
  "why": "<p><b>(a)</b> Draw two parallel incident rays meeting adjacent planes, then two parallel outgoing rays. Mark the glancing angle <span class=\"fl-inline\">\\theta</span> to each plane. Drop perpendiculars from the upper reflection point to both legs of the lower path. Each right triangle has hypotenuse <span class=\"fl-inline\">d</span> and contributes <span class=\"fl-inline\">d\\sin\\theta</span> along the ray. The excess distance is <span class=\"fl-inline\">2d\\sin\\theta</span>.</p><p><b>(b)</b> For equivalent planes, constructive addition requires a phase difference equal to a whole number of cycles.</p><span class=\"fl-display\">\\frac{2\\pi}{\\lambda}(2d\\sin\\theta)=2\\pi n,\\qquad 2d\\sin\\theta=n\\lambda.</span><p>Since <span class=\"fl-inline\">\\sin\\theta\\le1</span>, positive orders satisfy <span class=\"fl-inline\">1\\le n\\le\\lfloor2d/\\lambda\\rfloor</span>. This geometric condition alone cannot guarantee a nonzero intensity.</p><p><b>(c)</b> Each ray makes angle <span class=\"fl-inline\">\\theta</span> with the plane, so the outgoing direction is deflected by <span class=\"fl-inline\">2\\theta</span> from the incident direction. At fixed <span class=\"fl-inline\">d</span>, <span class=\"fl-inline\">\\theta=\\arcsin(n\\lambda/2d)</span> increases with either wavelength or order until the backscattering limit. If <span class=\"fl-inline\">\\lambda&gt;2d</span>, even the first order is unavailable.</p><p><b>(d)</b> At fixed <span class=\"fl-inline\">n</span> and <span class=\"fl-inline\">\\lambda</span>, a small spacing change obeys</p><span class=\"fl-display\">\\sin\\theta\\,\\delta d+d\\cos\\theta\\,\\delta\\theta=0.</span><span class=\"fl-display\">\\frac{\\delta d}{d}=-\\frac{\\delta(2\\theta)}{2\\tan\\theta}.</span><p>Compare the peak with an unstrained reference at the same wavelength, measuring the shift in radians. Expansion shifts a peak to smaller angle. Several reflections probe strain along different plane normals. Very close to backscattering, fit the exact Bragg equation.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the glancing angle. Construct the two projections. Sum the excess path lengths.</li><li><b>Part (b), 3 points.</b> Convert distance to phase. Obtain Bragg’s equation. Bound the positive integer orders.</li><li><b>Part (c), 3 points.</b> Relate the two angles. Determine both trends. Check the cutoff.</li><li><b>Part (d), 3 points.</b> Differentiate at fixed wavelength and order. Convert the detector shift to strain. Describe a calibrated comparison and the sign.</li></ul><h4>Acceptable alternatives</h4><p>A reciprocal-lattice derivation is acceptable.</p><h4>Common errors</h4><p>Do not confuse <i>θ</i> with the full deflection angle.</p>"
 },
 "FRQ-07": {
  "page": 48,
  "why": "<p><b>(a)</b> Define the particle’s wave-vector change as <span class=\"fl-inline\">\\mathbf q=\\mathbf k_f-\\mathbf k_i</span>. Sites related by a lattice translation <span class=\"fl-inline\">\\mathbf R</span> contribute a relative factor <span class=\"fl-inline\">e^{i\\mathbf q\\cdot\\mathbf R}</span> or its conjugate. All such factors equal one if</p><span class=\"fl-display\">\\mathbf q\\cdot\\mathbf R=2\\pi m_{\\mathbf R},\\qquad m_{\\mathbf R}\\in\\mathbb Z.</span><p>This is the definition of a reciprocal vector <span class=\"fl-inline\">\\mathbf G</span>. A basis within the cell can still suppress some peaks.</p><p><b>(b)</b> With <span class=\"fl-inline\">\\mathbf k_f=\\mathbf k_i+\\mathbf G</span>, square both sides and impose equal incident and final magnitudes.</p><span class=\"fl-display\">2\\mathbf k_i\\cdot\\mathbf G+|\\mathbf G|^2=0,\\qquad \\Delta\\mathbf p=\\hbar\\mathbf G.</span><p>The crystal takes the opposite momentum. Elastic diffraction changes the direction of motion while leaving the kinetic energy fixed.</p><p><b>(c)</b> Plot the reciprocal points in <span class=\"fl-inline\">\\mathbf q</span> space. Put the center at <span class=\"fl-inline\">-\\mathbf k_i</span> and draw a sphere of radius <span class=\"fl-inline\">|\\mathbf k_i|</span> through the origin. For any reciprocal point on it the vector from the center to that point is <span class=\"fl-inline\">\\mathbf k_f</span>. The origin represents the undeflected beam.</p><p><b>(d)</b> If the crystal gains <span class=\"fl-inline\">\\hbar\\Omega</span>, use the particle dispersion at <span class=\"fl-inline\">E_f=E_i-\\hbar\\Omega</span> to find the smaller radius <span class=\"fl-inline\">|\\mathbf k_f|</span>. For creation of a phonon of wave vector <span class=\"fl-inline\">\\mathbf K</span>, conservation of crystal momentum gives</p><span class=\"fl-display\">\\Delta\\mathbf p=\\hbar\\mathbf q,\\qquad \\mathbf q=\\mathbf G-\\mathbf K</span><p>with our particle-transfer sign. For a two-dimensional sketch plot dots <span class=\"fl-inline\">h\\mathbf b_1+l\\mathbf b_2</span> at integer <span class=\"fl-inline\">h,l</span>, translate them by <span class=\"fl-inline\">-\\mathbf K</span> for this mode, and draw the reduced circle about <span class=\"fl-inline\">-\\mathbf k_i</span>. Both the energy and the momentum of the excitation must match.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the transfer convention. Write the translation phase. Impose reinforcement for every translation.</li><li><b>Part (b), 3 points.</b> Use the elastic magnitudes. Derive the scalar constraint. Give the signed particle momentum change.</li><li><b>Part (c), 3 points.</b> Place the center. Set the radius. Identify the allowed vectors at intersections.</li><li><b>Part (d), 3 points.</b> Reduce the outgoing radius by energy conservation. Use a consistent sign for crystal momentum. Describe the reciprocal grid and shifted intersections.</li></ul><h4>Acceptable alternatives</h4><p>A lattice-plane Bragg construction is acceptable.</p><h4>Common errors</h4><p>Do not equate reciprocal vector directly with momentum without ℏ.</p>"
 },
 "FRQ-08": {
  "page": 49,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">a</span> be the spacing and <span class=\"fl-inline\">q</span> the wave-vector transfer along the chain. Choose the phase increment <span class=\"fl-inline\">-\\phi=-qa</span> and take the first site as the origin. For equal single-site amplitudes <span class=\"fl-inline\">f</span>,</p><span class=\"fl-display\">A=f\\sum_{j=0}^{N-1}e^{-ij\\phi}.</span><p><b>(b)</b> Multiplying the sum by <span class=\"fl-inline\">1-e^{-i\\phi}</span> cancels all the interior terms. Use <span class=\"fl-inline\">1-e^{-ix}=2ie^{-ix/2}\\sin(x/2)</span> in both factors.</p><span class=\"fl-display\">A=f\\frac{1-e^{-iN\\phi}}{1-e^{-i\\phi}}=f e^{-i(N-1)\\phi/2}\\frac{\\sin(N\\phi/2)}{\\sin(\\phi/2)}.</span><p>The overall phase would matter in interference with a separate reference.</p><p><b>(c)</b> At <span class=\"fl-inline\">\\phi=2\\pi m</span> every term equals one, so the height is <span class=\"fl-inline\">N^2|f|^2</span>. For <span class=\"fl-inline\">N&gt;1</span> the adjacent zeros are at offsets <span class=\"fl-inline\">\\pm2\\pi/N</span> in phase. The height grows as the width shrinks. For constant <span class=\"fl-inline\">f</span> the exact mean over a period follows by integrating the cross terms.</p><span class=\"fl-display\">\\frac1{2\\pi}\\int_0^{2\\pi}|A|^2\\,d\\phi=N|f|^2.</span><p>Only equal-index pairs survive. Angular width scales as <span class=\"fl-inline\">1/N</span> where the angle-to-phase slope is finite and nonzero.</p><p><b>(d)</b> For <span class=\"fl-inline\">x_j=ja+u_j</span> the random factor is <span class=\"fl-inline\">e^{-iqu_j}</span>. With independent identically distributed errors let <span class=\"fl-inline\">C=\\langle e^{-iqu}\\rangle</span>. Distinct-site pairs acquire <span class=\"fl-inline\">|C|^2</span> while diagonal terms stay unchanged.</p><span class=\"fl-display\">\\langle I\\rangle=|C|^2 I_{\\rm ideal}+N|f|^2(1-|C|^2).</span><p>Disorder transfers coherent weight into diffuse scattering. A coherent domain of <span class=\"fl-inline\">N_d</span> sites has a center-to-first-zero width <span class=\"fl-inline\">2\\pi/(N_d a)</span> in <span class=\"fl-inline\">q</span>. Account for instrumental resolution and strain before estimating the domain size.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the phase from spacing and transfer. Assign equal site amplitudes. Include exactly <span class=\"fl-inline\">N</span> sites.</li><li><b>Part (b), 3 points.</b> Sum the series. Factor the two half-angle sines. Retain the centered phase.</li><li><b>Part (c), 3 points.</b> Compute the peak limit. Locate the first zeros. Explain or compute the integrated scaling.</li><li><b>Part (d), 3 points.</b> Average the displaced-site phases. Separate coherent and diffuse terms. Relate reciprocal width to coherent length.</li></ul><h4>Acceptable alternatives</h4><p>A phasor-polygon derivation is acceptable.</p><h4>Common errors</h4><p>Do not claim every angle gains <i>N<sup>2</sup></i> intensity.</p>"
 },
 "FRQ-09": {
  "page": 51,
  "why": "<p><b>(a)</b> Localization sets a momentum scale <span class=\"fl-inline\">\\hbar/a</span>, giving positive kinetic energy <span class=\"fl-inline\">T=\\hbar^2/(2ma^2)</span>. The attraction contributes <span class=\"fl-inline\">V=-C/a</span>. Halving <span class=\"fl-inline\">a</span> quadruples <span class=\"fl-inline\">T</span> but only doubles <span class=\"fl-inline\">|V|</span>. Thus confinement dominates at small radius. At large radius the attraction falls off more slowly and <span class=\"fl-inline\">E</span> approaches zero from below.</p><p><b>(b)</b> Differentiate at fixed <span class=\"fl-inline\">m</span> and <span class=\"fl-inline\">C</span>. Multiplying the equation by <span class=\"fl-inline\">a^3</span> gives a linear equation for the radius.</p><span class=\"fl-display\">E'(a)=-\\frac{\\hbar^2}{ma^3}+\\frac C{a^2}=0,\\qquad a_0=\\frac{\\hbar^2}{mC}.</span><p>At that radius <span class=\"fl-inline\">T=C/(2a_0)</span> and <span class=\"fl-inline\">V=-C/a_0</span>, so</p><span class=\"fl-display\">E(a_0)=-\\frac{C}{2a_0}=-\\frac{mC^2}{2\\hbar^2}.</span><p><b>(c)</b> Substitute <span class=\"fl-inline\">C=\\hbar^2/(ma_0)</span> into the curvature.</p><span class=\"fl-display\">E''(a_0)=\\frac{3\\hbar^2}{ma_0^4}-\\frac{2C}{a_0^3}=\\frac{\\hbar^2}{ma_0^4}&gt;0.</span><p>This unique stationary point lies below the separated-particle threshold. The limits <span class=\"fl-inline\">+\\infty</span> at zero radius and <span class=\"fl-inline\">0^-</span> at infinity establish a global binding minimum in this model.</p><p><b>(d)</b> For a nucleus of mass <span class=\"fl-inline\">M</span> use <span class=\"fl-inline\">\\mu=mM/(m+M)</span> in place of <span class=\"fl-inline\">m</span>. For a screened electron–hole pair use <span class=\"fl-inline\">1/\\mu_*=1/m_e^*+1/m_h^*</span> and replace <span class=\"fl-inline\">C</span> by <span class=\"fl-inline\">C/\\epsilon_r</span>. Then</p><span class=\"fl-display\">a_*=\\frac{\\epsilon_r\\hbar^2}{\\mu_* C},\\qquad E_{\\rm bind}=\\frac{\\mu_* C^2}{2\\epsilon_r^2\\hbar^2}.</span><p>The binding energy here is the positive energy needed to separate the pair. Stronger screening enlarges the state and lowers that cost.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points:</b> 1 point for identifying <i>T ∝ a<sup>−2</sup></i> and <i>V ∝ -a<sup>−1</sup></i>; 1 point for showing that the kinetic term dominates as <i>a→0</i>; 1 point for explaining the approach to zero from below as <i>a→∞</i>.</li><li><b>Part (b), 3 points.</b> Differentiate both powers. Solve for the positive radius. Substitute to obtain the signed energy.</li><li><b>Part (c), 3 points:</b> 1 point for evaluating <i>E''(a<sub>0</sub>)&gt;0</i>; 1 point for the limits <i>E→+∞</i> at zero radius and <i>E→0<sup>−</sup></i> at infinity; 1 point for combining those checks with <i>E(a<sub>0</sub>)&lt;0</i> to establish a binding minimum.</li><li><b>Part (d), 3 points.</b> Introduce the reduced mass. Apply screening to the Coulomb coefficient. Obtain both exciton scales.</li></ul><h4>Acceptable alternatives</h4><p>Different order-one trial-wavefunction constants are acceptable if scaling and minimum are correct.</p><h4>Common errors</h4><p>Do not interpret uncertainty as a literal repulsive force.</p>"
 },
 "FRQ-10": {
  "page": 52,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">\\lambda&gt;0</span> set <span class=\"fl-inline\">\\psi_\\lambda(\\mathbf r)=\\lambda^{3/2}\\psi(\\lambda\\mathbf r)</span>. With <span class=\"fl-inline\">\\mathbf u=\\lambda\\mathbf r</span>, the Jacobian <span class=\"fl-inline\">\\lambda^{-3}</span> cancels the density factor <span class=\"fl-inline\">\\lambda^3</span>. The kinetic energy involves two derivatives, each supplying <span class=\"fl-inline\">\\lambda</span>. Homogeneity gives <span class=\"fl-inline\">V(\\mathbf u/\\lambda)=\\lambda^{-n}V(\\mathbf u)</span>. Thus</p><span class=\"fl-display\">\\langle T\\rangle_\\lambda=\\lambda^2\\langle T\\rangle,\\qquad \\langle V\\rangle_\\lambda=\\lambda^{-n}\\langle V\\rangle.</span><p><b>(b)</b> A normalized eigenstate is stationary under allowed variations. In fact the first variation is <span class=\"fl-inline\">2\\operatorname{Re}\\langle\\delta\\psi|(H-E)|\\psi\\rangle=0</span>. Differentiate the sum of the two scaled expectations at <span class=\"fl-inline\">\\lambda=1</span>.</p><span class=\"fl-display\">0=2\\langle T\\rangle-n\\langle V\\rangle.</span><p>Since <span class=\"fl-inline\">\\mathbf r\\cdot\\nabla V=nV</span>, this is the virial relation <span class=\"fl-inline\">2\\langle T\\rangle=\\langle\\mathbf r\\cdot\\nabla V\\rangle</span>.</p><p><b>(c)</b> Coulomb attraction has <span class=\"fl-inline\">n=-1</span>. Consequently <span class=\"fl-inline\">\\langle V\\rangle=-2\\langle T\\rangle</span>. Adding the two contributions yields</p><span class=\"fl-display\">E=-\\langle T\\rangle=\\tfrac12\\langle V\\rangle&lt;0.</span><p>The confining energy at the optimized atomic radius has precisely this ratio to the attraction.</p><p><b>(d)</b> For a harmonic potential <span class=\"fl-inline\">n=2</span>, so <span class=\"fl-inline\">\\langle T\\rangle=\\langle V\\rangle=E/2</span>. These ratios let us check the relative terms in a proposed bound state. They alone leave the length scale, detailed wavefunction, spectrum and degeneracy undetermined.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Verify normalization by substitution. Count both derivatives. Use homogeneity with the inverse scale.</li><li><b>Part (b), 3 points.</b> Invoke stationarity for the normalized family. Evaluate the scale derivative. State the virial relation.</li><li><b>Part (c), 3 points.</b> Choose the Coulomb exponent. Find the signed ratio. Express total energy in both ways.</li><li><b>Part (d), 3 points.</b> Use the quadratic degree. Obtain equal energy shares. Explain what the scaling check cannot determine.</li></ul><h4>Acceptable alternatives</h4><p>A commutator derivation using the dilation generator is acceptable if the boundary terms and stationarity assumption are stated.</p><h4>Common errors</h4><p>Do not merely quote the Coulomb result, reverse the scaling convention halfway through, or set kinetic and potential energies equal in sign for an attractive potential.</p>"
 },
 "FRQ-11": {
  "page": 53,
  "why": "<p><b>(a)</b> Use the sign convention in part (b), <span class=\"fl-inline\">i\\hbar\\partial_t|\\psi\\rangle=H|\\psi\\rangle</span>. Because <span class=\"fl-inline\">H|n\\rangle=E_n|n\\rangle</span>, acting with <span class=\"fl-inline\">H</span> keeps the evolving vector in the same one-dimensional span. Write <span class=\"fl-inline\">|\\psi(t)\\rangle=f(t)|n\\rangle</span> with <span class=\"fl-inline\">f(0)=1</span>. Then <span class=\"fl-inline\">i\\hbar\\dot f=E_n f</span>.</p><p><b>(b)</b> Integrating the constant-coefficient equation gives <span class=\"fl-inline\">f(t)=e^{-iE_nt/\\hbar}</span>. For a fixed measurement outcome represented by a projector <span class=\"fl-inline\">\\Pi</span>, the bra supplies the complex conjugate factor.</p><span class=\"fl-display\">P(t)=f^*(t)f(t)\\langle n|\\Pi|n\\rangle=\\langle n|\\Pi|n\\rangle.</span><p><b>(c)</b> A phase rotates the vector while all fixed-measurement distributions stay stationary. For example, a box eigenstate proportional to <span class=\"fl-inline\">\\sin(n\\pi x/L)</span> has fixed position density. Its spatial curvature gives kinetic energy <span class=\"fl-inline\">\\hbar^2n^2\\pi^2/(2mL^2)&gt;0</span> inside the well.</p><p><b>(d)</b> The identity commutes with <span class=\"fl-inline\">H</span>, so shifting every energy by <span class=\"fl-inline\">C</span> gives</p><span class=\"fl-display\">e^{-i(H+C I)t/\\hbar}=e^{-iCt/\\hbar}e^{-iHt/\\hbar}.</span><p>The common factor cancels even in a superposition. The ratio of components 2 and 1 still acquires <span class=\"fl-inline\">e^{-i(E_2-E_1)t/\\hbar}</span>. Changing only one level would change that ratio and the interference pattern.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the evolution equation. Use the eigenvalue equation. Obtain the scalar initial-value problem.</li><li><b>Part (b), 3 points.</b> Solve for the phase. Form a measurement probability. Cancel conjugate factors.</li><li><b>Part (c), 3 points.</b> Distinguish vector evolution from probability. Exhibit a stationary density. Demonstrate nonzero kinetic energy.</li><li><b>Part (d), 3 points.</b> Factor the shifted evolution. Show the common phase cancels. Identify a measurable relative phase.</li></ul><h4>Acceptable alternatives</h4><p>The opposite time-phase convention is acceptable if the evolution equation is correspondingly defined.</p><h4>Common errors</h4><p>Do not claim the ket is literally constant.</p>"
 },
 "FRQ-12": {
  "page": 55,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">|\\psi(0)\\rangle=c_1|1\\rangle+c_2|2\\rangle</span>, with <span class=\"fl-inline\">|c_1|^2+|c_2|^2=1</span>. Evolve the terms separately and factor the first phase. Writing <span class=\"fl-inline\">\\Delta E=E_2-E_1</span> gives</p><span class=\"fl-display\">|\\psi(t)\\rangle=e^{-iE_1t/\\hbar}\\left(c_1|1\\rangle+c_2e^{-i\\Delta E t/\\hbar}|2\\rangle\\right).</span><p>The common phase cancels in probabilities. The remaining relative factor can affect a measurement that mixes the levels.</p><p><b>(b)</b> The phase of component 2 relative to component 1 advances by <span class=\"fl-inline\">-\\Delta E t/\\hbar</span>. A complete cycle takes <span class=\"fl-inline\">2\\pi\\hbar/|\\Delta E|</span> for a nonzero splitting.</p><span class=\"fl-display\">\\dot\\phi_{21}=-\\Delta E/\\hbar,\\qquad \\omega_{\\rm beat}=|\\Delta E|/\\hbar.</span><p>Degenerate energies give no phase winding.</p><p><b>(c)</b> For a fixed Hermitian observable <span class=\"fl-inline\">O</span> the diagonal terms give <span class=\"fl-inline\">|c_1|^2O_{11}+|c_2|^2O_{22}</span>. The additional term is</p><span class=\"fl-display\">2\\operatorname{Re}\\!\\left[c_1^*c_2 O_{12}e^{-i\\Delta E t/\\hbar}\\right].</span><p>Beats require coherence, a nonzero splitting and a nonzero <span class=\"fl-inline\">O_{12}</span>. Each energy projector is diagonal, so its probability remains <span class=\"fl-inline\">|c_j|^2</span>.</p><p><b>(d)</b> For an initially equal superposition with zero relative phase, take coherence to decay as <span class=\"fl-inline\">e^{-T/T_2}</span>. A second balanced pulse projects onto a chosen superposition with phase <span class=\"fl-inline\">\\varphi</span>. One output has</p><span class=\"fl-display\">P_+(T)=\\tfrac12\\left[1+e^{-T/T_2}\\cos(\\Delta E\\,T/\\hbar+\\varphi)\\right].</span><p>The controlled phase sets the fringe offset. Dephasing reduces the contrast toward zero, leaving equal output populations. Unequal initial amplitudes scale the contrast by <span class=\"fl-inline\">2|c_1c_2|</span> and an initial phase shifts the offset.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points:</b> 1 point for a normalized initial superposition; 1 point for evolving both energy components with their separate phases; 1 point for isolating the relative factor <span class=\"fl-inline\">e^{-i(E_2 -E_1)t/\\hbar}</span> from the common phase.</li><li><b>Part (b), 3 points.</b> Determine the signed rate. Extract the positive angular frequency. Give the period or the degenerate limit.</li><li><b>Part (c), 3 points.</b> Separate the diagonal terms. Exhibit the interference term. Apply the result to energy outcomes.</li><li><b>Part (d), 3 points.</b> Specify a dephasing model. Convert coherence to a population with a mixing pulse. Interpret fringe phase and contrast.</li></ul><h4>Acceptable alternatives</h4><p>Any initial amplitudes are acceptable if normalized.</p><h4>Common errors</h4><p>Do not use the absolute energy zero for beat frequency.</p>"
 },
 "FRQ-13": {
  "page": 56,
  "why": "<p><b>(a)</b> Energy conservation and the photon relation give <i>E<sub>γ</sub>=</i>ℏ<i>ω=E<sub>i</sub>-E<sub>f</sub>&gt;0</i>. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> <i>ω=(E<sub>i</sub>-E<sub>f</sub>)/</i>ℏ, <i>ν=(E<sub>i</sub>-E<sub>f</sub>)/h</i>, and <i>λ=hc/(E<sub>i</sub>-E<sub>f</sub>)</i> in vacuum. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> Spectroscopy measures energy differences; a common energy offset cancels. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> Absorption requires <i>E<sub>f</sub>-E<sub>i</sub>=</i>ℏ<i>ω&gt;0</i> and a nonzero transition matrix element consistent with the relevant selection rules. For emission by an atom of mass <i>M</i>, conservation gives <i>Δ E=</i>ℏ<i>ω+(</i>ℏ<i>ω)<sup>2</sup>/(2Mc<sup>2</sup>)</i> to leading nonrelativistic recoil order. Hence the emitted photon energy is slightly less than the internal level difference; the recoil correction to ℏ<i>ω</i> is negative. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Photon transition wavelength starting principle; 1 point for explicitly establishing this item-specific element-Energy conservation and the photon relation give <i>E<sub>γ</sub>=</i>ℏ<i>ω=E<sub>i</sub>-E<sub>f</sub>&gt;0</i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Photon transition wavelength starting principle; 1 point for explicitly establishing this item-specific element-<i>ω=(E<sub>i</sub>-E<sub>f</sub>)/</i>ℏ, <i>ν=(E<sub>i</sub>-E<sub>f</sub>)/h</i>, and <i>λ=hc/(E<sub>i</sub>-E<sub>f</sub>)</i> in vacuum.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Photon transition wavelength starting principle; 1 point for explicitly establishing this item-specific element-Spectroscopy measures energy differences; a common energy offset cancels.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Photon transition wavelength starting principle; 1 point for explicitly establishing this item-specific element-Absorption requires <i>E<sub>f</sub>-E<sub>i</sub>=</i>ℏ<i>ω&gt;0</i> and a nonzero transition matrix element consistent with the relevant selection rules.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>Using frequency rather than angular frequency is acceptable with <i>h</i> rather than ℏ.</p><p>For Photon transition wavelength, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not confuse <i>hν</i> with ℏ<i>ν</i>.</p><p>For FRQ-13, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-14": {
  "page": 57,
  "why": "<p><b>(a)</b> Boundary and normalizability conditions discretize bound energies, while unbounded motion yields a continuum. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> Bound solutions decay outside the potential and exist only at selected eigenvalues; scattering solutions oscillate and are delta-normalized across continuous energies. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> Approaching the ionization threshold, level spacing can shrink and states extend farther. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> As the well becomes shallower, the highest bound energy approaches threshold, its decay length grows, and normalization spreads over a larger region. After crossing threshold it is no longer a square-integrable eigenstate. A barrier or rapid scattering phase variation can nevertheless leave a quasibound resonance: a finite-width enhancement with lifetime <i>τ~</i>ℏ<i>/Γ</i>, not a discrete stationary bound level. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Bound levels and continuum starting principle; 1 point for explicitly establishing this item-specific element-Boundary and normalizability conditions discretize bound energies, while unbounded motion yields a continuum.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Bound levels and continuum starting principle; 1 point for explicitly establishing this item-specific element-Bound solutions decay outside the potential and exist only at selected eigenvalues; scattering solutions oscillate and are delta-normalized across continuous energies.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Bound levels and continuum starting principle; 1 point for explicitly establishing this item-specific element-Approaching the ionization threshold, level spacing can shrink and states extend farther.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Bound levels and continuum starting principle; 1 point for explicitly establishing this item-specific element-As the well becomes shallower, the highest bound energy approaches threshold, its decay length grows, and normalization spreads over a larger region.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>A finite-square-well graphical solution is acceptable.</p><p>For Bound levels and continuum, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not claim every quantum energy is discrete.</p><p>For FRQ-14, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-15": {
  "page": 59,
  "why": "<p><b>(a)</b> A constant multiple of identity changes only global phase in closed nonrelativistic quantum mechanics. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> Evolution gains <span class=\"fl-inline\">e^{-iCt/\\hbar}</span>; energy differences, transition frequencies, forces, and probabilities are unchanged. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> The zero of energy is conventional for nongravitational closed-system predictions. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> A common shift is <i>C I</i> and contributes only one global phase. A Stark perturbation generally has different diagonal matrix elements in different states, so it changes energy gaps, relative phases, and spectral lines; it is not removable as one zero choice. Gravitational coupling requires extra care because absolute stress-energy can source spacetime, so the closed nongravitational argument cannot simply be exported without specifying the gravitational theory and reference system. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Absolute energy shift starting principle; 1 point for explicitly establishing this item-specific element-A constant multiple of identity changes only global phase in closed nonrelativistic quantum mechanics.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Absolute energy shift starting principle; 1 point for explicitly establishing this item-specific element-Evolution gains <span class=\"fl-inline\">e^{-iCt/\\hbar}</span>; energy differences, transition frequencies, forces, and probabilities are unchanged.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Absolute energy shift starting principle; 1 point for explicitly establishing this item-specific element-The zero of energy is conventional for nongravitational closed-system predictions.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Absolute energy shift starting principle; 1 point for explicitly establishing this item-specific element-A common shift is <i>C I</i> and contributes only one global phase.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>A Lagrangian total-derivative argument is acceptable.</p><p>For Absolute energy shift, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not claim an unequal level shift is unobservable.</p><p>For FRQ-15, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-16": {
  "page": 60,
  "why": "<p><b>(a)</b> Use the orthonormal path basis <i>|1</i>⟩<i>,|2</i>⟩ and the balanced recombination basis <i>|+</i>⟩<i>=(|1</i>⟩<i>+|2</i>⟩<i>)/√(2)</i>, <i>|-</i>⟩<i>=(|1</i>⟩<i>-|2</i>⟩<i>)/√(2)</i>. Detectors placed in the separate arms implement the path question; a phase-stable beam splitter or equivalent unitary followed by two output detectors implements the <i>+/-</i> question. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> For <i>|ψ</i>⟩<i>=(|1</i>⟩<i>+e<sup>iφ</sup>|2</i>⟩<i>)/√(2)</i>, path detection gives <i>P(1)=P(2)=1/2</i>. Recombination gives <i>P(+)=|1+e<sup>iφ</sup>|<sup>2</sup>/4=(1+cosφ)/2=cos<sup>2</sup>(φ/2)</i> and <i>P(-)=(1-cosφ)/2=sin<sup>2</sup>(φ/2)</i>. Each list normalizes, but it answers a different apparatus question. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> The outcomes are not one joint set of pre-existing classical values; they answer different experimental questions. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> Correlate the paths with normalized marker states to form <i>(|1</i>⟩<i>|D<sub>1</sub></i>⟩<i>+e<sup>iφ</sup>|2</i>⟩<i>|D<sub>2</sub></i>⟩<i>)/√(2)</i>, and let <i>γ=</i>⟨ <i>D<sub>1</sub>|D<sub>2</sub></i>⟩. The balanced fringe visibility is <i>V=|γ|</i>. For optimal discrimination of two pure marker states, <i>D=√(1-|γ|<sup>2</sup>)</i>, so <i>V<sup>2</sup>+D<sup>2</sup>=1</i>; mixedness, imbalance, or nonoptimal detection weakens this to an inequality. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for defining the path basis and normalized <i>+/-</i> recombination basis; 1 point for naming path detectors as the path apparatus; 1 point for naming a coherent recombiner and output detectors as the phase apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the balanced state with relative phase <i>φ</i>; 1 point for <i>P(1)=P(2)=1/2</i>; 1 point for <i>P(+)=(1+cosφ)/2</i>, <i>P(-)=(1-cosφ)/2</i> and normalization.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Complementary arrangements starting principle; 1 point for explicitly establishing this item-specific element-The outcomes are not one joint set of pre-existing classical values; they answer different experimental questions.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the path-marker joint state and <i>γ=</i>⟨ <i>D<sub>1</sub>|D<sub>2</sub></i>⟩; 1 point for <i>V=|γ|</i> and <i>D=√(1-|γ|<sup>2</sup>)</i>; 1 point for the balanced-pure equality <i>V<sup>2</sup>+D<sup>2</sup>=1</i> and the inequality caveat outside that limit.</li></ul><h4>Acceptable alternatives</h4><p>An explicit two-by-two unitary model is acceptable.</p><p>For Complementary arrangements, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not attribute basis dependence to subjective choice alone.</p><p>For FRQ-16, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-17": {
  "page": 61,
  "why": "<p><b>(a)</b> Empirical content consists of differing testable predictions; shared probabilities cannot distinguish interpretations experimentally. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> List preparation, evolution, measurement basis, and outcome frequencies as operational claims. Claims about collapse ontology or branching that add no distinct prediction are interpretive under this scope. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> One may compare clarity or explanatory virtues, but not claim an experiment selects between empirically identical formulations. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> If an interpretation adds a dynamical modification predicting different interference loss, that modification becomes testable. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Operational versus interpretive claims starting principle; 1 point for explicitly establishing this item-specific element-Empirical content consists of differing testable predictions; shared probabilities cannot distinguish interpretations experimentally.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Operational versus interpretive claims starting principle; 1 point for explicitly establishing this item-specific element-List preparation, evolution, measurement basis, and outcome frequencies as operational claims.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Operational versus interpretive claims starting principle; 1 point for explicitly establishing this item-specific element-One may compare clarity or explanatory virtues, but not claim an experiment selects between empirically identical formulations.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for the correct Operational versus interpretive claims starting principle; 1 point for explicitly establishing this item-specific element-If an interpretation adds a dynamical modification predicting different interference loss, that modification becomes testable.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li></ul><h4>Acceptable alternatives</h4><p>Any accurately characterized pair of interpretations is acceptable.</p><p>For Operational versus interpretive claims, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not present personal awareness as a term in the Hamiltonian without evidence.</p><p>For FRQ-17, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-18": {
  "page": 63,
  "why": "<p><b>(a)</b> Local basis choice cannot control subsystem A's reduced-state marginal under standard quantum mechanics. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> Summing over a complete orthonormal B outcome set leaves <i>ρ<sub>A</sub>=Tr<sub>B</sub>ρ<sub>AB</sub></i> unchanged; A probabilities are <i>Tr(M<sub>A</sub>ρ<sub>A</sub>)</i>. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> Conditional correlations can change when results are compared, but unconditional local frequencies cannot transmit a signal. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> Postselection can change a conditional subset once records from both wings are compared, but it cannot change the unconditional reduced state at A. With inefficiency, a selected coincidence sample represents the full ensemble only under a fair-sampling assumption: detection probability must not depend on the hidden outcome, setting, or variable in a way that biases the sample. A sound no-signalling test therefore reports all local trials and checks setting-dependent efficiencies rather than relying only on postselected coincidences. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct No-signalling marginal starting principle; 1 point for explicitly establishing this item-specific element-Local basis choice cannot control subsystem A's reduced-state marginal under standard quantum mechanics.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct No-signalling marginal starting principle; 1 point for explicitly establishing this item-specific element-Summing over a complete orthonormal B outcome set leaves <i>ρ<sub>A</sub>=Tr<sub>B</sub>ρ<sub>AB</sub></i> unchanged; A probabilities are <i>Tr(M<sub>A</sub>ρ<sub>A</sub>)</i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct No-signalling marginal starting principle; 1 point for explicitly establishing this item-specific element-Conditional correlations can change when results are compared, but unconditional local frequencies cannot transmit a signal.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for separating postselected conditional data from the unconditional local marginal; 1 point for stating that fair sampling requires efficiency independent of settings, outcomes, and hidden variables; 1 point for requiring all local trials and setting-dependent efficiency checks in a no-signalling test.</li></ul><h4>Acceptable alternatives</h4><p>A component-amplitude completeness proof is acceptable.</p><p>For No-signalling marginal, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not confuse correlation with controllable communication.</p><p>For FRQ-18, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-19": {
  "page": 64,
  "why": "<p><b>(a)</b> Expanding frequency to first order makes the envelope propagate at group velocity. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> <i>ω(k)≈ω<sub>0</sub>+(k-k<sub>0</sub>)ω'<sub>0</sub></i>, so the envelope moves with <i>v<sub>g</sub>=dω/dk</i>. For <i>E=p<sup>2</sup>/(2m)</i>, <i>v<sub>g</sub>=</i>ℏ <i>k<sub>0</sub>/m=p<sub>0</sub>/m</i>. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> Group velocity matches classical particle velocity for the nonrelativistic free packet; higher derivatives cause spreading. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> For an ideal vacuum photon <i>ω=ck</i>, so <i>v<sub>g</sub>=dω/dk=c</i> and <i>d<sup>2</sup>ω/dk<sup>2</sup>=0</i>; this model translates a narrow packet without dispersive broadening. If <i>ω''≠0</i>, a spectral width <i>σ<sub>k</sub></i> develops a group-velocity spread <i>|ω''|σ<sub>k</sub></i>. An initially unchirped Gaussian therefore has a width of the form <i>σ<sub>x</sub>(t)=√(σ<sub>x</sub>(0)<sup>2</sup>+(ω''tσ<sub>k</sub>)<sup>2</sup>)</i>, with convention-dependent width factors stated consistently. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Wave-packet group velocity starting principle; 1 point for explicitly establishing this item-specific element-Expanding frequency to first order makes the envelope propagate at group velocity.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Wave-packet group velocity starting principle; 1 point for explicitly establishing this item-specific element-<i>ω(k)≈ω<sub>0</sub>+(k-k<sub>0</sub>)ω'<sub>0</sub></i>, so the envelope moves with <i>v<sub>g</sub>=dω/dk</i>.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the correct Wave-packet group velocity starting principle; 1 point for explicitly establishing this item-specific element-Group velocity matches classical particle velocity for the nonrelativistic free packet; higher derivatives cause spreading.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (d), 3 points:</b> 1 point for <i>ω=ck</i>, <i>v<sub>g</sub>=c</i>, and zero vacuum dispersion; 1 point for the nonzero-<i>ω''</i> group-velocity spread <i>|ω''|σ<sub>k</sub></i>; 1 point for a consistent packet-width formula and its no-spreading limit.</li></ul><h4>Acceptable alternatives</h4><p>A stationary-phase derivation is acceptable.</p><p>For Wave-packet group velocity, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not confuse phase velocity with packet transport velocity.</p><p>For FRQ-19, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 },
 "FRQ-20": {
  "page": 65,
  "why": "<p><b>(a)</b> The lattice selects reciprocal vectors while the basis supplies a coherent structure factor. For this specific scenario, the preparation and complete measured event must be kept separate from any unobserved intermediate story. State which alternatives remain coherent and which physical record, if present, would distinguish them. This declaration fixes the addition rule used in the later algebra.</p><p><b>(b)</b> At reciprocal vector <b><i>G</i></b>, <i>F(</i> <b><i>G</i></b> <i>)=Σ<sub>s</sub> f<sub>s</sub> </i><span class=\"fl-inline\">e^{-i\\mathbf{G}\\cdot\\mathbf{r}_s}</span>, and ideal peak intensity is proportional to <i>|F|<sup>2</sup></i> times lattice factors. The calculation should be read in three steps: write the starting amplitude, state, or energy functional; carry the named control parameter through the algebra; and only then form the requested probability or observable. A dimensional and phase-convention check must leave the derived relation unchanged in physical content.</p><p><b>(c)</b> Take a one-dimensional cell with equal strengths <i>f</i> at <i>r<sub>1</sub>=0</i> and <i>r<sub>2</sub>=a/2</i>. At the lattice-allowed vector <i>G=2π m/a</i>, <i>F(G)=f[1+e<sup>−iGa/2</sup>]=f[1+(-1)<sup>m</sup>]</i>. Odd <i>m</i> gives <i>F=0</i> and an extinguished peak, whereas even <i>m</i> gives amplitude <i>2f</i> and basis intensity <i>4|f|<sup>2</sup></i>. The reciprocal-lattice condition is satisfied in both cases; only the unit-cell sum cancels for odd order. The result is tested by repeating the stated preparation and accumulating the relevant histogram, line frequency, width, diffraction peak, or coincidence rate. Check an extreme setting as well as the quoted operating point; a correct expression must remain normalized and physically interpretable in both.</p><p><b>(d)</b> Changing probe changes the basis strengths <i>f<sub>s</sub></i>, so in the convention already declared in part (b), <i>F(</i> <b><i>G</i></b> <i>)=Σ<sub>s</sub> f<sub>s</sub> </i><span class=\"fl-inline\">e^{-i\\mathbf{G}\\cdot\\mathbf{r}_s}</span>. The positions and lattice geometry stay fixed, but the contrast <i>|F|<sup>2</sup></i> changes. For two known strengths separated by <b><i>ρ</i></b>, an extinction or minimum constrains <b><i>G</i></b> <i>·</i> <b><i>ρ</i></b> through destructive phase. Measurements at several nonparallel reciprocal vectors can determine components of <b><i>ρ</i></b>, modulo lattice translations, inversion-related symmetries, and the usual phase ambiguity. The modified arrangement changes one declared assumption rather than the entire experiment. Preserve every valid earlier step, replace the one relation affected by the change, and compare the new detector signature with the original control run. The model should not be extrapolated beyond the boundary named in the scenario.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the correct Crystal structure factor starting principle; 1 point for explicitly establishing this item-specific element-The lattice selects reciprocal vectors while the basis supplies a coherent structure factor.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (b), 3 points:</b> 1 point for the correct Crystal structure factor starting principle; 1 point for explicitly establishing this item-specific element-At reciprocal vector <b><i>G</i></b>, <i>F(</i> <b><i>G</i></b> <i>)=Σ<sub>s</sub> f<sub>s</sub> </i><span class=\"fl-inline\">e^{-i\\mathbf{G}\\cdot\\mathbf{r}_s}</span>, and ideal peak intensity is proportional to <i>|F|<sup>2</sup></i> times lattice factors.; 1 point for a consistent consequence, check, or physical interpretation tied to the stated apparatus.</li><li><b>Part (c), 3 points:</b> 1 point for the two equal basis sites at <i>0</i> and <i>a/2</i>; 1 point for <i>F=f[1+(-1)<sup>m</sup>]</i>; 1 point for odd-order extinction, even-order amplitude <i>2f</i>, intensity <i>4|f|<sup>2</sup></i>, and the still-satisfied lattice condition.</li><li><b>Part (d), 3 points:</b> 1 point for changing the probe strengths while retaining fixed positions; 1 point for the same declared minus-sign structure-factor convention and changed <i>|F|<sup>2</sup></i>; 1 point for using several extinction constraints to infer separation modulo lattice symmetries and phase ambiguity.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent phase-origin convention is acceptable.</p><p>For Crystal structure factor, an alternative sign convention, normalized basis, diagram, Fourier convention, or derivation route earns full credit only when it is declared and used consistently through the observable prediction. Equivalent prose must make every amplitude relation and limiting check explicit.</p><h4>Common errors</h4><p>Do not add basis intensities before amplitudes.</p><p>For FRQ-20, also check whether a response changed the complete event halfway through, formed probabilities before deciding distinguishability, omitted a normalization factor, or reported an unobservable global phase. Those errors lose credit at the step where they first alter the physics, not repeatedly for the same consequence.</p>"
 }
});
