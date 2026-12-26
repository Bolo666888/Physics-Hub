Feynman.add('1-31', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>The refracted wave is a collective electromagnetic field. The external source drives bound charges; their coherent radiation is added as an amplitude to the source field. In the forward direction this added field produces an accumulated phase difference that is summarized by <i>n</i>. Individual electromagnetic influences do not need to propagate at <i>c/n</i>.</p><p>Coherent superposition of source and material-radiated fields is precisely the mechanism developed in the chapter.</p>",
  "other": {
   "A": "<p>Random delayed reemission would generally destroy the stable phase and directional coherence needed for ordinary transparent refraction.</p>",
   "B": "<p>Between microscopic charges, retarded electromagnetic fields obey Maxwell propagation; it is the collective solution that has the material wave number.</p>",
   "C": "<p>A sinusoidal wave is not sorted into fast and slow pieces by atoms. Its frequency components each receive a complex response.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 3,
  "why": "<p>The phase over <i>L</i> is <i>nk<sub>0</sub>L=nω L/c</i> in material and <i>k<sub>0</sub>L=ω L/c</i> in vacuum. Their difference has magnitude</p><span class=\"fl-display\">\\Delta\\phi=(n-1)\\frac{\\omega  L}c.</span><p>The subtraction matters because the question asks for phase added relative to vacuum, not total material phase.</p><p>It subtracts the vacuum phase from the material phase and is dimensionless.</p>",
  "other": {
   "A": "<p>This is the total material phase magnitude, not the excess over an equal vacuum path.</p>",
   "B": "<p>Index multiplies the wave number; it does not divide both <i>c</i> and the total phase in this way.</p>",
   "D": "<p>It has the wrong dependence: a medium approaching <i>n=1</i> should give zero extra phase, not a divergence.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>A stationary boundary is driven with one temporal periodicity. Boundary conditions must hold at every time, so incident and transmitted steady waves share <i>ω</i> and <i>f</i>. The spatial phase adjusts through <i>k=nω/c</i>, changing both wavelength and phase velocity.</p><p>The frequency remains locked to the time dependence imposed at the stationary interface.</p>",
  "other": {
   "B": "<p>Wavelength changes from <i>λ<sub>0</sub></i> to <i>λ<sub>0</sub>/n</i> for entry from vacuum.</p>",
   "C": "<p>The phase velocity becomes <i>c/n</i>, so it changes when real index differs from one.</p>",
   "D": "<p>The wave-number magnitude becomes <i>nk<sub>0</sub></i>, even though its tangential component is constrained by phase matching.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Frequency is unchanged, and phase speed is <i>c/n</i>. Therefore</p><span class=\"fl-display\">\\lambda =\\frac{v_{\\mathrm p}}f=\\frac{c/n}{c/\\lambda _0}=\\frac{\\lambda _0}n.</span><p>It follows from either <i>v=fλ</i> or <i>k=nk<sub>0</sub></i>.</p>",
  "other": {
   "A": "<p>Multiplying by <i>n</i> would lengthen the wavelength in a usual <i>n&gt;1</i> medium despite its smaller phase velocity.</p>",
   "C": "<p>The factor <i>n-1</i> applies to excess phase or optical path, not the total material wavelength.</p>",
   "D": "<p>This would diverge as the material approaches vacuum, whereas the wavelength should smoothly approach <i>λ<sub>0</sub></i>.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>The component of wave vector parallel to a translationally uniform stationary interface is shared by the incident and transmitted fields. Since <i>k<sub>j</sub>=n<sub>j</sub>ω/c</i>,</p><span class=\"fl-display\">\\frac{n_1\\omega }c\\sin \\theta _1=\\frac{n_2\\omega }c\\sin \\theta _2.</span><p>Canceling <i>ω/c</i> yields Snell's law.</p><p>It is the tangential phase-matching relation for angles measured from the normal.</p>",
  "other": {
   "A": "<p>Cosines describe normal components for angles measured from the normal; those components generally change.</p>",
   "C": "<p>It rearranges the indices incorrectly and does not reproduce bending toward the normal on entering higher index.</p>",
   "D": "<p>Angles do not enter linearly except in limited small-angle approximations, and even then this sign is unjustified.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 5,
  "why": "<p>The transmitted field differs from the vacuum field by</p><span class=\"fl-display\">E_s(e^{-i\\Delta\\phi}-1)\\simeq E_s[(1-i\\Delta\\phi)-1]=-i\\Delta\\phi E_s.</span><p>This small quadrature component rotates the resultant phasor to first order.</p><p>It is the first-order term in the exponential expansion for the stated propagation convention.</p>",
  "other": {
   "B": "<p>A real positive correction mainly changes amplitude, not the required small phase lag.</p>",
   "C": "<p>The correction must vanish, not diverge, when the layer's phase tends to zero.</p>",
   "D": "<p>Its inverse dependence likewise becomes infinite for a vanishingly weak layer and has the wrong scale.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 5,
  "why": "<p>Let the sheet-radiated amplitude be proportional to a small parameter <i>ε</i>, such as areal density. A reflected intensity scales as <i>|E<sub>r</sub>|<sup>2</sup></i>, hence <i>ε<sup>2</sup></i>. The forward intensity contains <span class=\"fl-inline\">2\\operatorname{Re}(E_s^*E_a)</span>, which scales as <i>ε</i> because <i>E<sub>s</sub></i> is order one.</p><p>It states the perturbation-order distinction that justifies the first-order derivation.</p>",
  "other": {
   "A": "<p>Real dielectric boundaries generally reflect; only special matching or angle and polarization conditions can suppress reflection.</p>",
   "B": "<p>A reflected wave transports energy away from the interface and does not have zero average propagation speed.</p>",
   "C": "<p>The forward-radiated amplitude is proportional to sheet response and therefore to density in the dilute approximation.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 6,
  "why": "<p>Insert <i>x=x<sub>0</sub>e<sup>iω t</sup></i>, so <span class=\"fl-inline\">\\ddot x=-\\omega^2 x</span>. The equation becomes</p><span class=\"fl-display\">m(\\omega_0 ^2-\\omega ^2)x_0=q_eE_0</span><p>and solving for <i>x<sub>0</sub></i> gives option A. The sign changes when the drive crosses resonance.</p><p>It has the squared-frequency difference, correct numerator, and correct dimensions of displacement.</p>",
  "other": {
   "B": "<p>The acceleration produces <i>ω<sup>2</sup></i>, so a simple first-power frequency difference is not the oscillator denominator.</p>",
   "C": "<p>It reverses charge and mass factors and uses a sum inconsistent with substitution into the equation.</p>",
   "D": "<p>The restoring denominator should divide the drive; multiplying by it gives incorrect units and limiting behavior.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 6,
  "why": "<p>For a simple nonmagnetic local dielectric, <i>n<sup>2</sup>=1+χ<sub>e</sub></i>. Expanding the square root at small susceptibility gives</p><span class=\"fl-display\">n=(1+\\chi_e)^{1/2}\\simeq1+\\frac12 \\chi_e.</span><p>Consequently <i>n-1≈χ<sub>e</sub>/2</i>.</p><p>The binomial expansion directly produces the required factor one half.</p>",
  "other": {
   "A": "<p>It omits the square-root relation and therefore makes <i>n-1</i> twice the dilute leading result.</p>",
   "C": "<p>It would diverge as susceptibility vanishes, rather than approach the vacuum index.</p>",
   "D": "<p>The proper relation is <i>n<sup>2</sup>=1+χ<sub>e</sub></i>, not <i>n<sup>2</sup>=χ<sub>e</sub></i>; the vacuum contribution matters.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 6,
  "why": "<p>The dilute one-resonance expression is</p><span class=\"fl-display\">n-1=\\frac{Nq_e^2}{2\\epsilon_0 m(\\omega_0^2-\\omega ^2)}.</span><p>With every denominator and microscopic parameter held fixed, the correction is directly proportional to <i>N</i>. This is only a leading dilute result; dense-media interactions can spoil exact linearity.</p><p>Doubling the independent oscillator count per volume doubles polarization and the leading index correction.</p>",
  "other": {
   "A": "<p>Halving would correspond to inverse density dependence, opposite to the number of responding charges.</p>",
   "C": "<p>No <i>N<sup>2</sup></i> factor occurs in the linear susceptibility; coherent amplitude addition is already encoded in macroscopic polarization.</p>",
   "D": "<p>Index cannot remain unchanged when the weak polarization density is doubled under the stated approximation.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 7,
  "why": "<p>Below resonance, <i>ω<sub>0</sub><sup>2</sup>-ω<sup>2</sup>&gt;0</i>. Every other factor in</p><span class=\"fl-display\">n-1=\\frac{Nq_e^2}{2\\epsilon_0 m(\\omega_0^2-\\omega ^2)}</span><p>is positive, so the correction is positive. This is the familiar transparent-region situation in which phase index exceeds one.</p><p>The denominator and squared charge are positive below the single resonance.</p>",
  "other": {
   "A": "<p>The correction vanishes only with zero density, zero effective strength, or an appropriate cancellation among multiple responses.</p>",
   "C": "<p>A negative correction occurs in the ideal one-resonance expression above, not below, resonance.</p>",
   "D": "<p>The undamped denominator is real away from resonance; an imaginary component enters with damping or loss.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 7,
  "why": "<p>At resonance, a continuously driven oscillator without loss accumulates energy and has no finite steady-state amplitude of the assumed form. A real material has damping, finite linewidth, finite illumination time, nonlinear limits, and quantum transition structure. The infinity warns that the approximation has left its domain.</p><p>Damping and omitted physics regularize the response and determine the resonance line.</p>",
  "other": {
   "A": "<p>An infinite response would violate energy accounting and is not observed; the mathematical singularity is not a physical prediction.</p>",
   "B": "<p>Electron mass remains finite. The denominator vanishes because drive and natural frequencies coincide.</p>",
   "D": "<p>Maxwell's equations remain applicable; the failure lies in the oversimplified constitutive oscillator model.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 8,
  "why": "<p>For a drive well below a nearby resonance, increasing <i>ω</i> makes the positive denominator <i>ω<sub>0</sub><sup>2</sup>-ω<sup>2</sup></i> smaller. The positive response and index correction therefore increase. This is normal dispersion, common in a transparent band below an electronic resonance.</p><p>It states the positive slope characteristic of normal dispersion in the specified region.</p>",
  "other": {
   "A": "<p>A decreasing index with increasing frequency is anomalous dispersion, often occurring over part of a resonance region.</p>",
   "B": "<p>A constant index is a useful narrowband approximation, not the resonant model's general prediction.</p>",
   "D": "<p>A transparent region can have a nearly real index; dispersion does not require the index to be purely imaginary.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 8,
  "why": "<p>Since <i>k=n(ω)ω/c</i>,</p><span class=\"fl-display\">\\frac{dk}{d\\omega }=\\frac1c\\left(n+\\omega \\frac{dn}{d\\omega }\\right).</span><p>The group velocity is the reciprocal derivative, so the expression in parentheses is the group index.</p><p>It follows directly by differentiating the material wave number with respect to frequency.</p>",
  "other": {
   "A": "<p>The product rule gives a plus sign; a minus sign would predict the wrong effect for ordinary normal dispersion.</p>",
   "B": "<p><i>1/n</i> is the phase-speed fraction <i>v<sub>p</sub>/c</i>, not the group index.</p>",
   "D": "<p><i>ω/n</i> has units of inverse time, so it cannot be a dimensionless index.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 8,
  "why": "<p>For a monochromatic phase, <i>v<sub>p</sub>=c/n</i>. With <i>n=0.98</i>, that is about <i>1.020c</i>. A phase crest is not uniquely identifiable information. A signal needs a spectrum, and causality depends on the full dispersive response and the front of a new disturbance.</p><p>It states the direct phase result while preserving the required distinction from information transport.</p>",
  "other": {
   "A": "<p>It replaces phase velocity with causal signal velocity, which is the central conceptual mistake.</p>",
   "B": "<p>The exact SI value of vacuum <i>c</i> is not revised by a material phase index.</p>",
   "C": "<p>An index below one commonly arises precisely from frequency-dependent response, such as above a resonance or in a plasma.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 9,
  "why": "<p>Substitute <i>n=n'-in''</i> into the exponent:</p><span class=\"fl-display\">-i\\omega  nz/c=-i\\omega  n'z/c-\\omega  n''z/c.</span><p>For <i>n''&gt;0</i>, the second term is a negative real exponent, so amplitude decays with <i>z</i>.</p><p>It makes the real exponential factor <i>e<sup>−ω n''z/c</sup></i>.</p>",
  "other": {
   "A": "<p>In this particular <i>e<sup>iω t</sup></i> convention, <i>+in''</i> produces exponential growth rather than passive decay.</p>",
   "B": "<p>A purely real negative index may change phase direction but supplies no attenuation by itself.</p>",
   "D": "<p>It discards the phase part and chooses a sign that does not express the stated passive convention.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 9,
  "why": "<p>The full field separates into an attenuating real factor and an oscillatory factor:</p><span class=\"fl-display\">E=E_0e^{-\\omega  n''z/c}e^{i\\omega (t-n'z/c)}.</span><p>Taking magnitude removes the unit-magnitude phase factor but retains one attenuation exponent.</p><p>This is the field-amplitude decay obtained directly from the complex exponential.</p>",
  "other": {
   "B": "<p>The factor two belongs to intensity because intensity is proportional to <i>|E|<sup>2</sup></i>.</p>",
   "C": "<p>It describes gain with distance, inconsistent with a passive sample and the stated sign convention.</p>",
   "D": "<p>A complex index produces exponential attenuation, not periodic zero crossings of the amplitude envelope.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 9,
  "why": "<p>Intensity is proportional to the squared magnitude of the field. Therefore</p><span class=\"fl-display\">\\frac I{I_0}=\\left|\\frac E{E_0}\\right|^2=(e^{-\\beta  z})^2=e^{-2\\beta  z}.</span><p>Squaring the amplitude doubles the exponent.</p>",
  "other": {
   "A": "<p>Halving the exponent would make intensity decay more slowly than amplitude despite being its square.</p>",
   "C": "<p>The exponent must remain dimensionless; <i>β<sup>2</sup>z</i> generally has units of inverse length.</p>",
   "D": "<p>A factor four would result from squaring the exponent itself, not squaring the exponential amplitude.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 10,
  "why": "<p>Set <span class=\"fl-inline\">I/I_0=1/2=e^{-\\alpha_{\\rm abs}z}</span>. Taking the natural logarithm yields</p><span class=\"fl-display\">-\\ln 2=-\\alpha _{\\mathrm{abs}}z,\\quad  z=\\frac{\\ln 2}{\\alpha _{\\mathrm{abs}}}.</span><p>The units are length because <i>α<sub>abs</sub></i> has units of inverse length.</p><p>It solves the exponential attenuation equation and has the right dimensions.</p>",
  "other": {
   "B": "<p>It corresponds to optical depth two, giving <i>e<sup>−2</sup></i>, not one half.</p>",
   "C": "<p>Multiplying by <i>α<sub>abs</sub></i> has units of inverse length, not depth.</p>",
   "D": "<p>Optical depth <i>1/2</i> gives <i>e<sup>−1/2</sup></i>, which is about <i>0.607</i>, not <i>0.500</i>.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 10,
  "why": "<p>Damping creates a component of velocity that allows the drive to perform positive net work over a cycle. In a microscopic material this transferred energy can enter collisions, lattice motion, internal excitations, or other reservoirs. The macroscopic signature is an imaginary response and attenuation.</p><p>It identifies the energy-transfer mechanism represented phenomenologically by the damping term.</p>",
  "other": {
   "A": "<p>A stationary interface preserves drive frequency; damping affects amplitude and phase, not temporal matching.</p>",
   "B": "<p>Damping changes phase response but does not remove it. Indeed, phase varies rapidly near resonance.</p>",
   "C": "<p>Loss and reflection are distinct; damping can absorb energy without forcing complete reflection.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 10,
  "why": "<p>A photon of frequency <span class=\"fl-inline\">\\nu</span> supplies energy <span class=\"fl-inline\">h\\nu</span>. A dip at one frequency can have several explanations. A series of dips matching the allowed level spacings of one species, <span class=\"fl-inline\">h\\nu_j=E_j-E_i</span>, gives much stronger evidence for its presence. Populations and path length also affect the depths.</p>",
  "other": {
   "B": "<p>Uniform absorption would produce no line fingerprint and is contrary to resonant response.</p>",
   "C": "<p>Source temperature shapes the continuum and populations, but the absorber's energy levels determine line frequencies.</p>",
   "D": "<p>Accurate spectral lines require quantum mechanics; the classical oscillator provides only a valuable qualitative analogy.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 11,
  "why": "<p>The instantaneous vacuum plane-wave flux is <span class=\"fl-inline\">\\epsilon_0 c E^2</span>. Use <span class=\"fl-inline\">E=E_0\\cos\\omega t</span> and average the square. The mean of the cosine is zero but <span class=\"fl-inline\">\\langle\\cos^2\\omega t\\rangle=1/2</span>, giving</p><span class=\"fl-display\">\\langle S\\rangle=\\epsilon_0 c\\langle E^2\\rangle=\\frac12 \\epsilon_0 c E_0^2.</span><p>The factor <span class=\"fl-inline\">1/2</span> converts the squared peak field into the mean square field. For a stated rms field it is already included.</p>",
  "other": {
   "B": "<p>This would be valid if <i>E<sub>0</sub></i> were an rms rather than peak field.</p>",
   "C": "<p>It inverts <i>ε<sub>0</sub>c</i>, giving the wrong electromagnetic impedance dependence and dimensions.</p>",
   "D": "<p>Intensity is quadratic, not linear, in field amplitude.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 11,
  "why": "<p>Since <i>E<sub>rms</sub>=E<sub>0</sub>/√(2)</i>,</p><span class=\"fl-display\">\\frac12 \\epsilon_0 c E_0^2=\\epsilon_0 c E_{\\mathrm{rms}}^2.</span><p>The rms definition has already absorbed the time-average factor.</p><p>It is the vacuum plane-wave flux expressed with rms electric field.</p>",
  "other": {
   "A": "<p>It applies the one-half factor twice and underestimates intensity by two.</p>",
   "C": "<p>It is linear in field and has inconsistent dimensions.</p>",
   "D": "<p>Dividing by <i>ε<sub>0</sub></i> reverses the correct impedance dependence and is also linear in field.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 12,
  "why": "<p>Write <i>E=E<sub>s</sub>+E<sub>a</sub></i> with <i>E<sub>a</sub>/E<sub>s</sub>=O(ε)</i>. Then</p><span class=\"fl-display\">|E|^2=|E_s|^2+2\\operatorname{Re}(E_s^*E_a)+|E_a|^2.</span><p>The ratio of the cross term to <i>|E<sub>s</sub>|<sup>2</sup></i> is <i>O(ε)</i>, whereas the last term is <i>O(ε<sup>2</sup>)</i>.</p><p>One factor is large and one is small, giving a first-order product.</p>",
  "other": {
   "A": "<p>The background intensity is order one, but the question asks specifically about its cross term with the small field.</p>",
   "B": "<p>Order <i>ε<sup>0</sup></i> is another way of saying order one, not the perturbative correction.</p>",
   "C": "<p>This is the order of the small field's isolated intensity.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 12,
  "why": "<p>The incident field drives currents and polarization in the opaque material. Their radiation, together with absorption and redirection of energy, creates a total field nearly zero behind a thick screen. This active cancellation viewpoint is what makes the complementary plug construction possible.</p><p>It describes the microscopic material response and the resulting cancellation behind an opaque screen.</p>",
  "other": {
   "A": "<p>The external source continues emitting; inserting a screen changes the boundary-value solution, not the source's existence.</p>",
   "B": "<p>Energy reaches and interacts with the front region, where it may be reflected, absorbed, or redistributed.</p>",
   "C": "<p>Solutions do not simply terminate; fields remain continuous subject to electromagnetic boundary conditions and induced sources.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 12,
  "why": "<p>For the fully plugged screen,</p><span class=\"fl-display\">0=E_s+E'_{\\mathrm{wall}}+E'_{\\mathrm{plug}}</span><p>For the open screen, <i>E<sub>holes</sub>=E<sub>s</sub>+E<sub>wall</sub></i>. With <i>E<sub>wall</sub>≈ E<sub>wall</sub>'</i>, substitution gives <i>E<sub>holes</sub>≈-E<sub>plug</sub>'</i>.</p><p>It follows by subtracting the complementary boundary-value problems.</p>",
  "other": {
   "A": "<p>The global sign is opposite because removing a plug removes the field that helped cancel the source.</p>",
   "B": "<p>The remaining wall still radiates and changes the field.</p>",
   "D": "<p>Holes transmit and diffract a nonzero field; only the complete opaque screen has near-zero field behind it.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 13,
  "why": "<p>For a deeply subwavelength aperture, every point is near an edge. Finite conductivity, polarization, evanescent fields, screen thickness, and waveguide-like cutoff can dominate. Removing a plug can substantially reorganize currents in the surrounding wall, violating the elementary subtraction assumption.</p><p>It combines the small scale and realistic boundary features that most strongly challenge the approximation.</p>",
  "other": {
   "A": "<p>A broad opening offers a central region less dominated by edge fields and is more compatible with scalar aperture reasoning.</p>",
   "C": "<p>A gas cell is a refractive slab, not the opaque complementary-screen geometry in question.</p>",
   "D": "<p>A weak unbounded phase plate does not create the severe aperture edge problem described.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 13,
  "why": "<p>The correction is <i>E<sub>a</sub>=-iΔφ E<sub>s</sub></i>. The first-order intensity change is proportional to</p><span class=\"fl-display\">2\\operatorname{Re}(E_s^*E_a)=2\\operatorname{Re}(-i\\Delta\\phi|E_s|^2)=0.</span><p>The phase changes at first order; the magnitude change begins at second order for a lossless quadrature response.</p><p>Pure quadrature makes the first-order cross term vanish.</p>",
  "other": {
   "A": "<p>This mistakes phase rotation magnitude for fractional intensity change.</p>",
   "B": "<p>Doubling the phase does not create a real cross term.</p>",
   "D": "<p><i>0.020<sup>2</sup></i> is a second-order scale, not the requested first-order change; the exact exponential preserves magnitude altogether.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 13,
  "why": "<p>The number of extra cycles is</p><span class=\"fl-display\">N_{\\mathrm{cycles}}=\\frac{(n-1)L}{\\lambda _0}=\\frac{(0.50)(1.00\\times10^{-3})}{500\\times10^{-9}}=1000.</span><p>The optical-path difference is <i>0.500 mm</i>, which contains one thousand <i>500 nm</i> wavelengths.</p>",
  "other": {
   "B": "<p>It effectively omits the conversion between millimetres and nanometres by a factor two.</p>",
   "C": "<p>It uses <i>nL/λ<sub>0</sub></i>, the total material cycles, instead of excess cycles relative to vacuum.</p>",
   "D": "<p>This resembles multiplying dimensionless quantities without dividing by the wavelength and is many orders too small.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 14,
  "why": "<p>An extra phase of <span class=\"fl-inline\">0.10</span> rad represents <span class=\"fl-inline\">0.10/(2\\pi)</span> cycles. Each cycle requires one extra vacuum wavelength of optical path, so <span class=\"fl-inline\">(n-1)L=\\lambda_0\\Delta\\phi/(2\\pi)</span>.</p><span class=\"fl-display\">L=\\frac{(0.10)(600\\times10^{-9}\\,\\mathrm{m})}{2\\pi (2.0\\times10^{-4})}=4.77\\times10^{-5}\\,\\mathrm{m}=47.7\\,\\mu\\mathrm m.</span><p>As a scale check, the full cycle would require <span class=\"fl-inline\">3.0\\,\\mathrm{mm}</span>. Only about <span class=\"fl-inline\">1.6\\%</span> of that length is needed here.</p>",
  "other": {
   "A": "<p>It is smaller by a factor one hundred and would add only <i>0.001 rad</i>.</p>",
   "B": "<p>It is smaller by a factor ten and would add <i>0.010 rad</i>.</p>",
   "C": "<p>It is larger by a factor ten and would add <i>1.0 rad</i>.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 14,
  "why": "<p>Apply</p><span class=\"fl-display\">n-1=\\frac{Ne^2}{2\\epsilon_0 m(\\omega_0^2-\\omega ^2)}.</span><p>The numerator is <i>2.57×10<sup>−13</sup></i> in the corresponding SI combination. The denominator is <i>3.23×10<sup>−9</sup></i>, giving</p><span class=\"fl-display\">n-1=7.96\\times10^{-5}.</span><p>Direct substitution with <i>e=1.602×10<sup>−19</sup> C</i> gives this dimensionless value.</p>",
  "other": {
   "A": "<p>It is larger by three orders of magnitude and would violate the intended weak gas-response scale.</p>",
   "B": "<p>It is smaller by a factor ten, usually from a power-of-ten error in the squared charge or frequency term.</p>",
   "D": "<p>It is twice the result and corresponds to forgetting the factor two from <i>n≈1+χ<sub>e</sub>/2</i>.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 15,
  "why": "<p>Phase velocity for real index is</p><span class=\"fl-display\">v_{\\mathrm p}=\\frac cn=\\frac c{1.25}=0.800c.</span><p>The calculation concerns a monochromatic phase, not automatically a pulse or information velocity.</p><p>Dividing by <i>1.25</i> gives exactly <i>0.800</i>.</p>",
  "other": {
   "B": "<p>Multiplying by index reverses the phase-velocity relation for a usual dielectric.</p>",
   "C": "<p>Subtracting one from the index does not produce the speed fraction.</p>",
   "D": "<p>The phase speed equals <i>c</i> only when <i>n=1</i> under this definition.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 15,
  "why": "<p>The group index is</p><span class=\"fl-display\">n_g=n+\\omega \\frac{dn}{d\\omega }=1.40+0.10=1.50.</span><p>Therefore</p><span class=\"fl-display\">v_g=\\frac c{1.50}=0.667c.</span><p>It uses the derivative contribution and then takes the reciprocal index.</p>",
  "other": {
   "A": "<p><i>0.714c=c/1.40</i> is the phase velocity and ignores dispersion.</p>",
   "B": "<p>It mistakes the dimensionless group index for a speed multiple.</p>",
   "D": "<p>This corresponds to an unrelated effective index near <i>1.30</i> and has no basis in the given data.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 15,
  "why": "<p>Substitution gives</p><span class=\"fl-display\">\\alpha _{\\mathrm{abs}}=\\frac{4\\pi (1.0\\times10^{-5})}{500\\times10^{-9}\\,\\mathrm{m}}=2.51\\times10^2\\,\\mathrm m^{-1}.</span><p>The coefficient is for intensity; the amplitude coefficient would be half this value.</p><p>It is <i>251 m<sup>−1</sup></i> to three significant figures.</p>",
  "other": {
   "A": "<p>It is smaller by a factor ten, arising from a nanometre-to-metre exponent error.</p>",
   "C": "<p>It is larger by a factor ten, another decimal-power error.</p>",
   "D": "<p>It is smaller by three orders and would imply a metre-scale transparency inconsistent with the given <i>n''</i>.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 16,
  "why": "<p>Beer-type attenuation gives</p><span class=\"fl-display\">T=\\frac I{I_0}=e^{-1.20}=0.301.</span><p>Optical depth is dimensionless. Reflection is excluded, so the remaining <i>69.9%</i> is absorbed in this simplified accounting.</p><p>It is the direct exponential of negative optical depth.</p>",
  "other": {
   "A": "<p><i>0.699</i> is the absorbed fraction <i>1-e<sup>−1.20</sup></i>, not the transmitted fraction.</p>",
   "B": "<p>It is approximately <i>e<sup>−0.60</sup></i>, as though the intensity exponent had been halved.</p>",
   "D": "<p>Optical depth itself is not a transmission fraction; attenuation is exponential, not linear.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 16,
  "why": "<p>For rms electric field,</p><span class=\"fl-display\">\\begin{aligned}\\langle S\\rangle&amp;=\\epsilon_0 cE_{\\mathrm{rms}}^2\\\\&amp;=(8.85\\times10^{-12})(3.00\\times10^8)(100)^2\\\\&amp;=26.6\\,\\mathrm{W/m^2}.\\end{aligned}</span><p>It uses the rms formula and produces the proper power-per-area units.</p>",
  "other": {
   "A": "<p>It is larger by a factor one hundred, as if <i>100<sup>2</sup></i> had been mishandled with the coefficient.</p>",
   "B": "<p>This resembles division by the vacuum impedance using the wrong field scaling.</p>",
   "C": "<p>It is smaller by a factor one thousand and results from an exponent error in <i>ε<sub>0</sub>c</i>.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 17,
  "why": "<p>A weak sheet's radiated field amplitude is proportional to its areal density, so it is first order in the small parameter. Multiplying this field by the order-one source amplitude in the intensity expansion preserves first order. Products involving two weak radiated amplitudes are second order.</p><p>The source-forward-field interference is the leading measurable correction.</p>",
  "other": {
   "B": "<p>Reflected intensity is the squared magnitude of a first-order reflected amplitude and is second order.</p>",
   "C": "<p>Squaring any first-order sheet field gives a second-order quantity.</p>",
   "D": "<p>A product of two independently first-order sheet amplitudes is likewise second order.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 17,
  "why": "<p>Polarization density is dipole moment per volume. With <i>N</i> identical independent constituents in each unit volume and <i>p=α<sub>p</sub>E</i>,</p><span class=\"fl-display\">P=Np=N\\alpha _p E.</span><p>The relation assumes an appropriate field and linear response.</p><p>It sums the dipole moment of <i>N</i> constituents per unit volume.</p>",
  "other": {
   "A": "<p>Dividing by number density would make polarization shrink when more dipoles are added.</p>",
   "C": "<p>This is unrelated to the constituent polarizability and has the wrong density dependence.</p>",
   "D": "<p>Besides ambiguous grouping, inverse polarizability does not describe summed induced dipoles.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 17,
  "why": "<p>The real part of a resonant response has long frequency tails. Visible light below an ultraviolet transition samples a denominator <i>ω<sub>0</sub><sup>2</sup>-ω<sup>2</sup></i> that still changes with visible <i>ω</i>. Absorption can be weak there while the real phase response remains dispersive.</p><p>It captures how off-resonant transitions influence transparent-window index and its slope.</p>",
  "other": {
   "A": "<p>Visible and ultraviolet ranges are distinguished precisely by different frequencies.</p>",
   "B": "<p>Dispersion can coexist with low absorption; exact zero loss is neither necessary nor generally attainable.</p>",
   "C": "<p>No invented visible resonance is required; remote resonances already affect the real response.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 17,
  "why": "<p>An isolated dipole obeys <span class=\"fl-inline\">p=\\alpha_p E_{\\rm local}</span>. In a dense material each neighbor radiates a field at that dipole, so <span class=\"fl-inline\">P=N\\alpha_p E_{\\rm local}</span> cannot generally be evaluated by inserting the macroscopic field. Neighboring atoms can also change the resonance frequencies themselves.</p>",
  "other": {
   "A": "<p>Solids contain bound and often mobile charges whose response creates their optical properties.</p>",
   "B": "<p>Maxwell's equations apply to solids as well as gases, with appropriate constitutive relations.</p>",
   "C": "<p>Frequency remains a well-defined property of steady fields and material excitations in solids.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 18,
  "why": "<p>With no restoring force and negligible damping, <span class=\"fl-inline\">\\chi_e=-\\omega_p^2/\\omega^2</span>, where <span class=\"fl-inline\">\\omega_p^2=Nq_e^2/(\\epsilon_0 m)</span>. Expand <span class=\"fl-inline\">n=\\sqrt{1+\\chi_e}</span> only when <span class=\"fl-inline\">\\omega\\gg\\omega_p</span>.</p><span class=\"fl-display\">n-1\\simeq-\\frac{Nq_e^2}{2\\epsilon_0 m\\omega ^2}=-\\frac{\\omega _p^2}{2\\omega ^2}.</span><p>As a check, at <span class=\"fl-inline\">\\omega=5\\omega_p</span> the estimate <span class=\"fl-inline\">n=0.980</span> agrees with <span class=\"fl-inline\">\\sqrt{0.96}</span> to three significant figures.</p>",
  "other": {
   "B": "<p>A free electron's acceleration response above the plasma scale gives a negative, not positive, index correction.</p>",
   "C": "<p>The ideal relation is <i>n<sup>2</sup>=1-ω<sub>p</sub><sup>2</sup>/ω<sup>2</sup></i>, not a simple ratio.</p>",
   "D": "<p>Response scales with inverse squared frequency, not inverse first power, because acceleration supplies <i>ω<sup>2</sup></i>.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 18,
  "why": "<p>Fourier conventions relocate algebraic minus signs. Physical passivity means the magnitude decreases along the direction of propagation. The reliable procedure is to substitute the defined complex <i>n</i> into that book's complete <i>t,z</i> exponential and inspect the real part of the exponent.</p><p>Direct substitution tests the convention-independent physical condition of decay.</p>",
  "other": {
   "A": "<p>Opposite signs can encode identical decay under opposite <i>e<sup>± iω t</sup></i> conventions.</p>",
   "B": "<p>The spatial exponential is exactly where attenuation appears and therefore cannot be ignored.</p>",
   "D": "<p>Real parts alone describe phase but cannot determine whether the field attenuates or grows.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 18,
  "why": "<p>In scalar diffraction, the opening and its complementary obstacle together reproduce the unobstructed incident field by linearity.</p><span class=\"fl-display\">E_{\\mathrm{disk}}+E_{\\mathrm{hole}}=E_{\\mathrm{free}}.</span><p>Away from the direct beam in the far field, <span class=\"fl-inline\">E_{\\mathrm{free}}</span> is negligible, leaving</p><span class=\"fl-display\">E_{\\mathrm{disk}}\\simeq-E_{\\mathrm{hole}}.</span><p>The minus sign changes the relative phase by <span class=\"fl-inline\">\\pi</span>. Taking the squared magnitude gives approximately equal intensities there. Near the forward beam one must retain the unobstructed contribution.</p>",
  "other": {
   "A": "<p>A small disk and a hole have drastically different total forward transmission, so equal total power is not the basis.</p>",
   "B": "<p>Induced currents on the disk are exactly what produce its scattered field.</p>",
   "C": "<p>The fields are opposite in phase under the scalar complementary relation, not identical in phase.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 19,
  "why": "<p>Frequency continuity relies on time-translation invariance of the interface. If material properties or the boundary position vary with time, the boundary can exchange energy with the wave and generate shifted frequencies. A moving boundary, modulation, or nonlinear time-dependent process needs a different analysis.</p><p>Explicit time dependence removes the symmetry that enforces frequency conservation.</p>",
  "other": {
   "A": "<p>Additional stationary thickness adds phase and attenuation but does not change the steady drive frequency.</p>",
   "C": "<p>A larger stationary real index changes wave number and refraction angle, not temporal frequency.</p>",
   "D": "<p>Normal incidence simplifies geometry but does not create or remove temporal frequency conversion.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 19,
  "why": "<p>In a lossless off-resonant oscillator, the field alternately stores energy in kinetic and restoring forms and then receives it back. Over one complete steady cycle the net work averages to zero. The response is reactive and can shift phase without dissipating energy.</p><p>Reversible exchange is the lossless mechanism behind phase response without net absorption.</p>",
  "other": {
   "A": "<p>Away from resonance the bounded steady response does not grow indefinitely.</p>",
   "C": "<p>Permanent conversion to heat requires a damping or irreversible channel absent from the premise.</p>",
   "D": "<p>Material energy exchange does not make the externally imposed source frequency disappear.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 19,
  "why": "<p>Compare two radiators a distance <span class=\"fl-inline\">d</span> apart along a uniform interface. The incident wave drives them with a relative phase <span class=\"fl-inline\">k_{1\\parallel}d</span>. Propagation to a distant observer contributes <span class=\"fl-inline\">-k_{2\\parallel}d</span>. The two phases cancel for every separation when</p><span class=\"fl-display\">k_{1\\parallel}=k_{2\\parallel}.</span><p>Adding over the whole plane then reinforces the refracted beam. A mismatch makes successive strips cancel.</p>",
  "other": {
   "A": "<p>Random phases would eliminate the well-defined refracted beam rather than produce Snell's law.</p>",
   "B": "<p>Many charges across the interface contribute coherently; restricting the model to one atom loses directional selection.</p>",
   "D": "<p>Intensity discontinuity alone contains no directional phase information and cannot determine the refracted angle.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 20,
  "why": "<p>Several finite-width lines require multiple transition frequencies and nonzero linewidth mechanisms. An undamped one-resonance model has only one singular natural frequency and no finite absorption width. Quantum levels, oscillator strengths, damping, collisions, and environmental broadening are needed.</p><p>Multiple finite spectral features directly expose both the one-resonance and zero-damping limitations.</p>",
  "other": {
   "A": "<p>A small positive off-resonant correction is exactly what the elementary model can represent.</p>",
   "C": "<p>A shorter material wavelength follows immediately from real <i>n&gt;1</i> and does not by itself challenge the model.</p>",
   "D": "<p>Phase continuity is a boundary principle independent of how many microscopic resonances the material has.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 20,
  "why": "<p>A positive slope of real index with angular frequency is the definition of normal dispersion in the interval. The slope can be produced by the tails of transitions outside that transparent window. It supplies information about response, but not enough to claim zero loss or a complete resonance map.</p><p>It labels the observation and gives the physically appropriate off-resonant interpretation.</p>",
  "other": {
   "A": "<p>Without resonant material response there would be no ordinary dispersive polarizability; resonances may simply lie elsewhere.</p>",
   "B": "<p><i>v<sub>g</sub>=c/[n+ω dn/dω]</i> differs from <i>v<sub>p</sub>=c/n</i> when the derivative is nonzero.</p>",
   "C": "<p>Positive dispersion does not imply gain; a passive transparent window is entirely compatible with it.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 20,
  "why": "<p>A causal medium responds to earlier fields. For instance, a damped resonance leaves a decaying oscillation after a short drive. Its Fourier transform supplies both the in-phase and the out-of-phase response. The Kramers–Kronig relations connect those parts across the spectrum, so loss outside a transparent window can influence its index.</p>",
  "other": {
   "B": "<p>Energy conservation permits and causal matter generally requires frequency-dependent index.</p>",
   "C": "<p>Snell's law relates angles and phase indices; it does not prescribe spectral line spacing.</p>",
   "D": "<p>Babinet's principle concerns complementary diffraction geometries and does not eliminate material loss.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 21,
  "why": "<p>A complete narrowband description must keep the real part for carrier phase, the imaginary part for attenuation, and the derivative of the real response for group delay. It must also verify that bandwidth is narrow and absorption weak enough for a recognizable envelope rather than severe reshaping.</p><p>It separates the three relevant roles and explicitly checks the approximation conditions.</p>",
  "other": {
   "B": "<p>It mistakes phase speed for all signal behavior and discards the loss information in <i>n''</i>.</p>",
   "C": "<p>Conserved frequency does not make material wave number, phase, attenuation, or group delay equal to vacuum values.</p>",
   "D": "<p>Random absorption and reemission does not describe coherent ordinary refraction and would generally destroy phase information.</p>"
  }
 },
 "FRQ-01": {
  "page": 22,
  "why": "<p><b>(a)</b> The extra phase is</p><span class=\"fl-display\">\\Delta\\phi=\\frac{2\\pi (n-1)L}{\\lambda _0}.</span><p>Here</p><span class=\"fl-display\">\\frac{\\Delta\\phi}{2\\pi }=\\frac{(3.00\\times10^{-4})(2.00\\times10^{-3}\\,\\mathrm{m})}{600\\times10^{-9}\\,\\mathrm{m}}=1.00.</span><p>Thus the cell adds exactly one cycle, or <i>Δφ=2π=6.28 rad</i>.</p><p><b>(b)</b> The phase-delay time is</p><span class=\"fl-display\">\\Delta t=\\frac{(n-1)L}c=\\frac{(3.00\\times10^{-4})(2.00\\times10^{-3}\\,\\mathrm{m})}{3.00\\times10^8\\,\\mathrm{m/s}}=2.00\\times10^{-15}\\,\\mathrm{s}.</span><p><b>(c)</b> For the convention <i>E ∝ e<sup>iω(t-nz/c)</sup></i>,</p><span class=\"fl-display\">E_a\\simeq-i(0.030)E_s.</span><p>The material phasor is <i>90°</i> clockwise from <i>E<sub>s</sub></i>; its magnitude is <i>3.0%</i> of the source phasor.</p><p><b>(d)</b> Expanding intensity gives</p><span class=\"fl-display\">|E_s+E_a|^2=|E_s|^2+2\\operatorname{Re}(E_s^*E_a)+|E_a|^2</span><p>The cross term vanishes because <i>E<sub>a</sub>/E<sub>s</sub></i> is purely imaginary. The remaining magnitude term is second order. The exact lossless exponential changes phase but not magnitude.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for the extra-phase formula, one for one cycle, one for <i>2π rad</i> with units or interpretation.</li><li><b>(b), 3 points:</b> one for the phase-delay relation, one for correct substitution, one for <i>2.00×10<sup>−15</sup> s</i>.</li><li><b>(c), 3 points:</b> one for <i>-i0.030E<sub>s</sub></i>, one for relative magnitude, one for quadrature direction with convention.</li><li><b>(d), 3 points:</b> one for expanding intensity, one for the zero real cross term, one for identifying second-order magnitude change.</li></ul><p><b>Acceptable alternatives:</b> A phasor drawing earns the direction point. An opposite Fourier convention earns full credit if the sign is reversed consistently.</p><p><b>Common errors:</b> Using <i>nL/λ<sub>0</sub></i> counts total rather than extra cycles; omitting <i>2π</i> confuses cycles with radians; treating <i>0.030</i> as a first-order fractional intensity loss ignores quadrature.</p>"
 },
 "FRQ-02": {
  "page": 23,
  "why": "<p><b>(a)</b> Along the interface, equal phase for every position requires <i>k<sub>1, ∥</sub> =k<sub>2, ∥</sub></i> . With angles from the normal,</p><span class=\"fl-display\">\\frac{n_1\\omega }c\\sin \\theta _1=\\frac{n_2\\omega }c\\sin \\theta _2,</span><p>so</p><span class=\"fl-display\">n_1\\sin \\theta _1=n_2\\sin \\theta _2</span><p><b>(b)</b> Angles are measured from the normal. Divide the conserved tangential component by <span class=\"fl-inline\">n_2\\omega/c</span> and take the transmitted ray in the forward half-space.</p><span class=\"fl-display\">\\sin \\theta _2=\\frac{1.20}{1.60}\\sin 35.0^\\circ=0.430,\\quad \\theta _2=25.5^\\circ.</span><p>The ray bends toward the normal.</p><p><b>(c)</b> The interface is stationary. Matching the phase there at all times requires a single frequency on both sides, set by the source. Use the given vacuum wavelength to find it.</p><span class=\"fl-display\">f=\\frac c{\\lambda _0}=\\frac{3.00\\times10^8}{520\\times10^{-9}}=5.77\\times10^{14}\\ \\mathrm{Hz}</span><p>The phase speed in each medium is <span class=\"fl-inline\">c/n_j</span>. Dividing that speed by the common frequency gives <span class=\"fl-inline\">\\lambda_j=\\lambda_0/n_j</span>, so the wavelength decreases in the higher-index medium.</p><span class=\"fl-display\">\\lambda _1=\\frac{520\\,\\mathrm{nm}}{1.20}=433\\,\\mathrm{nm},\\quad \\lambda _2=\\frac{520\\,\\mathrm{nm}}{1.60}=325\\,\\mathrm{nm}.</span><p><b>(d)</b> Driven charges across the interface inherit the incident phase progression. Their radiation adds coherently only in the direction for which outgoing tangential phase cancels that progression. A stationary linear interface cannot introduce a new temporal periodicity, so it preserves frequency while changing spatial wave number.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for tangential wave-number equality, one for <i>k=nω/c</i>, one for Snell's law.</li><li><b>(b), 3 points:</b> one for ratio setup, one for sine value, one for <i>25.5°</i> and direction.</li><li><b>(c), 3 points:</b> one for frequency, one for <i>λ<sub>1</sub></i>, one for <i>λ<sub>2</sub></i>, all with units.</li><li><b>(d), 3 points:</b> one for inherited atomic phase, one for coherent directional addition, one for stationary-boundary frequency continuity.</li></ul><p><b>Acceptable alternatives:</b> A wavefront geometry derivation is acceptable if it explicitly enforces equal phase along the interface.</p><p><b>Common errors:</b> Using cosines for angles measured from the normal; changing frequency instead of wavelength; reversing <i>n<sub>1</sub>/n<sub>2</sub></i>; reporting an impossible sine greater than one without recognizing total internal reflection conditions.</p>"
 },
 "FRQ-03": {
  "page": 24,
  "why": "<p><b>(a)</b> Try <i>x=x<sub>0</sub>e<sup>iω t</sup></i>. Then <span class=\"fl-inline\">\\ddot x=-\\omega^2 x</span>, so</p><span class=\"fl-display\">m(\\omega_0^2-\\omega ^2)x_0=q_e E_0,\\quad  x_0=\\frac{q_e E_0}{m(\\omega_0^2-\\omega ^2)}.</span><p><b>(b)</b> The induced dipole is <i>p=q<sub>e</sub>x</i>. Therefore</p><span class=\"fl-display\">\\alpha _p=\\frac{p_0}{E_0}=\\frac{q_e^2}{m(\\omega_0^2-\\omega ^2)}.</span><p>The charge sign disappears because it is squared.</p><p><b>(c)</b> Below resonance the denominator is positive, so induced dipole and field have the same algebraic phase in this representation. Above resonance the denominator is negative, producing a phase reversal. That reversal changes the sign of the real susceptibility and can make the weak index correction negative.</p><p><b>(d)</b> A damped model is</p><span class=\"fl-display\">m(\\ddot x+\\gamma \\dot x+\\omega_0^2x)=q_e E_0e^{i\\omega  t},</span><p>with</p><span class=\"fl-display\">x_0=\\frac{q_e E_0}{m(\\omega_0^2-\\omega ^2+i\\gamma \\omega )}.</span><p>At resonance the imaginary damping term keeps the steady amplitude finite. Real materials also have finite duration, nonlinear limits, and quantum transitions, so the undamped infinity is a breakdown signal.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for harmonic trial, one for <span class=\"fl-inline\">\\ddot x=-\\omega^2 x</span>, one for the solved amplitude.</li><li><b>(b), 3 points:</b> one for <i>p=q<sub>e</sub>x</i>, one for dividing by <i>E</i>, one for the squared-charge formula.</li><li><b>(c), 3 points:</b> one for below-resonance sign, one for above-resonance reversal, one for physical index or phase interpretation.</li><li><b>(d), 3 points:</b> one for the damped equation, one for the complex denominator, one for explaining finite physical response.</li></ul><p><b>Acceptable alternatives:</b> With <i>e<sup>−iω t</sup></i>, the damping term appears with the conjugate sign. Full credit requires consistent convention.</p><p><b>Common errors:</b> Replacing <i>ω<sub>0</sub><sup>2</sup>-ω<sup>2</sup></i> by <i>ω<sub>0</sub>-ω</i>; retaining an unsquared charge in polarizability; calling the mathematical divergence a physical infinite amplitude.</p>"
 },
 "FRQ-04": {
  "page": 25,
  "why": "<p><b>(a)</b> One oscillator has</p><span class=\"fl-display\">p=\\frac{e^2}{m(\\omega_0^2-\\omega ^2)}E.</span><p>With <i>N</i> independent oscillators per volume,</p><span class=\"fl-display\">P=Np=\\epsilon_0\\chi_e E,\\quad \\chi_e=\\frac{Ne^2}{\\epsilon_0 m(\\omega_0^2-\\omega ^2)}.</span><p><b>(b)</b> For a simple nonmagnetic medium, <i>n<sup>2</sup>=1+χ<sub>e</sub></i>. If <i>|χ<sub>e</sub>|&lt;&lt;1</i>,</p><span class=\"fl-display\">n=\\sqrt{1+\\chi_e}\\simeq1+\\frac{\\chi_e}2,</span><p>so</p><span class=\"fl-display\">n-1\\simeq\\frac{Ne^2}{2\\epsilon_0 m(\\omega_0^2-\\omega ^2)}.</span><p><b>(c)</b> The frequency denominator is</p><span class=\"fl-display\">\\omega_0^2-\\omega ^2=2.25\\times10^{32}-9.00\\times10^{30}=2.16\\times10^{32}\\,\\mathrm s^{-2}.</span><p>Substitution gives</p><span class=\"fl-display\">\\begin{aligned}\\frac{Ne^2}{2\\epsilon_0 m}&amp;=3.182\\times10^{28}\\,\\mathrm{s}^{-2},\\\\n-1&amp;=\\frac{3.182\\times10^{28}}{2.16\\times10^{32}}\\\\&amp;=1.47\\times10^{-4}.\\end{aligned}</span><p>Thus <i>n≈1.000147</i> and <i>χ<sub>e</sub>≈2.95×10<sup>−4</sup></i>.</p><p><b>(d)</b> Since <i>|χ<sub>e</sub>|&lt;&lt;1</i>, the square-root expansion is self-consistent. A dense solid can require local-field corrections, multiple resonances, interactions, band structure, anisotropy, or multiple scattering; any two suffice.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for oscillator dipole, one for <i>P=Np</i>, one for the susceptibility.</li><li><b>(b), 3 points:</b> one for <i>n<sup>2</sup>=1+χ<sub>e</sub></i>, one for expansion, one for the final factor-one-half formula.</li><li><b>(c), 3 points:</b> one for frequency difference, one for correct substitution, one for <i>1.47×10<sup>−4</sup></i>.</li><li><b>(d), 3 points:</b> one for numerical smallness check and one point for each of two valid dense-medium limitations.</li></ul><p><b>Acceptable alternatives:</b> A coherent thin-sheet derivation of the same result earns full credit if the areal-density step and factor one half are clear.</p><p><b>Common errors:</b> Omitting the vacuum one in <i>n<sup>2</sup>=1+χ<sub>e</sub></i>; losing the factor two; using <i>ω<sub>0</sub>-ω</i>; claiming the tiny result proves the formula works for dense matter.</p>"
 },
 "FRQ-05": {
  "page": 27,
  "why": "<p><b>(a)</b> Take the chapter convention <span class=\"fl-inline\">n=n'-in''</span> with time factor <span class=\"fl-inline\">e^{i\\omega t}</span>. For one dilute oscillator, define <span class=\"fl-inline\">u=\\omega/\\omega_0</span>, damping ratio <span class=\"fl-inline\">g=\\gamma/\\omega_0&gt;0</span> and strength <span class=\"fl-inline\">B&gt;0</span>. Rationalize the response to separate its two parts.</p><span class=\"fl-display\">n-1=\\frac{B}{1-u^2+igu},\\qquad D=(1-u^2)^2+g^2u^2.</span><span class=\"fl-display\">n'-1=\\frac{B(1-u^2)}D,\\qquad n''=\\frac{Bgu}D.</span><p>For weak damping the real part rises slowly below the line. It bends downward through the background value at <span class=\"fl-inline\">u=1</span>, then approaches the background from below at high frequency.</p><p><b>(b)</b> The loss index is small far from resonance. The intensity attenuation coefficient contains an extra factor of frequency.</p><span class=\"fl-display\">\\alpha_{\\rm abs}=\\frac{2\\omega n''}{c}\\propto\\frac{g}{(1/u-u)^2+g^2}\\quad(u&gt;0).</span><p>The denominator is smallest at <span class=\"fl-inline\">u=1</span>. Absorption in this model peaks there, while <span class=\"fl-inline\">n''</span> itself peaks slightly below that frequency.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-31-05.svg\" width=\"720\" height=\"520\" alt=\"The real index correction rises above zero, drops through zero at the resonance and approaches zero from below. The positive loss index has a peak just below the resonance.\"></button><figcaption>An illustrative dilute oscillator with <span class=\"fl-inline\">u=\\omega/\\omega_0</span> and <span class=\"fl-inline\">n=1+0.02/(1-u^2+0.2iu)</span>. The solid line is <span class=\"fl-inline\">n^\\prime-1</span>. The dashed line shows <span class=\"fl-inline\">n^{\\prime\\prime}=-\\,\\mathrm{Im}\\,n</span>.</figcaption></figure><p><b>(c)</b> A positive slope <span class=\"fl-inline\">dn'/d\\omega</span> indicates normal dispersion. The negative slope across part of the absorption feature indicates anomalous dispersion. At the center of the line the numerator of <span class=\"fl-inline\">n'-1</span> vanishes, so differentiating gives</p><span class=\"fl-display\">\\left.\\frac{dn'}{du}\\right|_{u=1}=-\\frac{2B}{g^2}&lt;0.</span><p><b>(d)</b> A causal response depends only on the present and past drive. Its frequency components obey dispersion relations connecting the real and imaginary parts, so the phase shift and loss cannot be specified independently. The damping term leaves a denominator <span class=\"fl-inline\">ig</span> at resonance. The resulting finite loss index <span class=\"fl-inline\">B/g</span> replaces the undamped divergence.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for below-resonance trend, one for rapid finite resonant bend, one for above-resonance behavior.</li><li><b>(b), 3 points:</b> one for small off-resonant loss, one for a resonant peak, one for linking it to absorption.</li><li><b>(c), 3 points:</b> one for positive-slope definition, one for negative-slope definition, one for locating the latter near resonance.</li><li><b>(d), 3 points:</b> one for causality, one for real-imaginary connection, one for damping regularization.</li></ul><p><b>Acceptable alternatives:</b> A correctly labeled sketch may replace prose. The imaginary part may be plotted with the opposite sign if the time convention is stated.</p><p><b>Common errors:</b> Drawing an infinite physical response after damping; assuming dispersion exists only where light is strongly absorbed; treating real and imaginary parts as unrelated adjustable curves.</p>"
 },
 "FRQ-06": {
  "page": 27,
  "why": "<p><b>(a)</b> The carrier phase velocity is</p><span class=\"fl-display\">v_{\\mathrm p}=\\frac cn=\\frac{3.00\\times10^8}{1.55}=1.94\\times10^8\\,\\mathrm{m/s}=0.645c.</span><p><b>(b)</b> From <i>k=n(ω)ω/c</i>,</p><span class=\"fl-display\">v_{\\mathrm g}=\\left(\\frac{dk}{d\\omega }\\right)^{-1}=\\frac c{n+\\omega \\,dn/d\\omega }</span><p>Here <i>n<sub>g</sub>=1.55+0.075=1.625</i>, so</p><span class=\"fl-display\">v_g=1.85\\times10^8\\,\\mathrm{m/s}=0.615c.</span><p><b>(c)</b> Extra phase delay is</p><span class=\"fl-display\">\\Delta t_p=\\frac{(n-1)L}c=\\frac{(0.55)(0.0400)}{3.00\\times10^8}=7.33\\times10^{-11}\\,\\mathrm{s}=73.3\\,\\mathrm{ps}.</span><p>Extra group delay uses <i>n<sub>g</sub></i>:</p><span class=\"fl-display\">\\Delta t_g=\\frac{(n_g-1)L}c=8.33\\times10^{-11}\\,\\mathrm{s}=83.3\\,\\mathrm{ps}.</span><p><b>(d)</b> Phase velocity follows one sinusoidal crest and carries no unique new information. Group velocity describes a narrowband envelope only when loss and distortion are modest. In anomalous or absorbing regions the envelope can reshape. A causal front requires the full frequency response and does not outrun the relativistic vacuum limit.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for <i>c/n</i>, one for substitution, one for the numerical speed with units.</li><li><b>(b), 3 points:</b> one for differentiating <i>k</i>, one for <i>n<sub>g</sub>=1.625</i>, one for the numerical group speed.</li><li><b>(c), 3 points:</b> one for phase delay, one for group-delay setup, one for both correct numerical delays.</li><li><b>(d), 3 points:</b> one for phase distinction, one for group-velocity limitations, one for causal-front conclusion.</li></ul><p><b>Acceptable alternatives:</b> Total transit times may be reported if the vacuum time is then subtracted correctly. Using <i>c=299 792 458 m s<sup>−1</sup></i> changes only rounding.</p><p><b>Common errors:</b> Using <i>n-ω dn/dω</i>; calling <i>73.3 ps</i> the group delay; interpreting any fitted envelope speed as an unrestricted signal speed.</p>"
 },
 "FRQ-07": {
  "page": 28,
  "why": "<p><b>(a)</b> With <i>n=n'-in''</i>,</p><span class=\"fl-display\">E(z,t)=E_0e^{-\\omega  n''z/c}e^{i\\omega (t-n'z/c)}</span><p>For this sample <i>n'=1.45</i> controls phase and <i>n''=3.00×10<sup>−6</sup></i> controls positive attenuation.</p><p><b>(b)</b> The field decays by <span class=\"fl-inline\">e^{-2\\pi n''z/\\lambda_0}</span>. Squaring its magnitude doubles the decay constant in the intensity law.</p><span class=\"fl-display\">\\alpha _{\\mathrm{abs}}=\\frac{4\\pi  n''}{\\lambda _0}=\\frac{4\\pi (3.00\\times10^{-6})}{650\\times10^{-9}\\,\\mathrm{m}}=58.0\\,\\mathrm m^{-1}.</span><p><b>(c)</b> The optical depth is <i>α<sub>abs</sub>L=(58.0)(0.00500)=0.290</i>. Thus</p><span class=\"fl-display\">T=e^{-0.290}=0.748,\\quad  A=1-T=0.252.</span><p>The amplitude ratio is <i>√(T)=0.865</i>, a useful check.</p><p><b>(d)</b> Under a convention such as <i>e<sup>−iω t</sup></i>, a passive index is commonly written with the conjugate imaginary sign. There is no contradiction: substitute the defined <i>n</i> into the complete time-and-space exponential and demand a negative real spatial exponent along propagation.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for substitution, one for the amplitude factor, one for the phase factor and roles.</li><li><b>(b), 3 points:</b> one for the coefficient formula, one for SI conversion, one for <i>58.0 m<sup>−1</sup></i>.</li><li><b>(c), 3 points:</b> one for optical depth, one for <i>T=0.748</i>, one for absorbed fraction <i>0.252</i>.</li><li><b>(d), 3 points:</b> one for convention dependence, one for possible sign reversal, one for the direct physical decay test.</li></ul><p><b>Acceptable alternatives:</b> A solution using amplitude coefficient <i>β=ω n''/c=29.0 m<sup>−1</sup></i> earns full credit if intensity uses <i>2β</i>.</p><p><b>Common errors:</b> Applying <i>58.0 m<sup>−1</sup></i> to amplitude instead of intensity; using nanometres without conversion; declaring the alternate sign active gain without checking its Fourier convention.</p>"
 },
 "FRQ-08": {
  "page": 29,
  "why": "<p><b>(a)</b> The cooler gas has allowed transitions near particular angular frequencies. At those frequencies the driven microscopic response is large and has a dissipative component. The field performs net work on the gas, reducing transmitted intensity, so dark lines appear against the smoother source continuum.</p><p><b>(b)</b> Line positions reveal energy-level differences and therefore species identity. Relative strengths can provide transition probabilities, populations, abundance, temperature, and ionization information, although extracting abundance requires a radiative-transfer and line-formation model rather than a simple darkness ranking.</p><p><b>(c)</b> Increased damping broadens the resonance in frequency and lowers or smooths its peak for a fixed ideal oscillator strength. It also changes the rapid real-index bend. Integrated-area details depend on the precise model, so \"broader and finite\" is the robust prediction.</p><p><b>(d)</b> A classical one-oscillator model has only one natural frequency and lacks discrete quantum levels, selection rules, oscillator strengths, ionization states, and population statistics. Stellar lines are additionally broadened or shifted by thermal motion, pressure, magnetic fields, bulk velocity, and instrument response. Any two well-explained limitations suffice.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for transitions, one for dissipative work, one for reduced transmitted intensity.</li><li><b>(b), 3 points:</b> one for species from position, one for physical information from strength, one for a qualification about populations or transfer.</li><li><b>(c), 3 points:</b> one for increased width, one for finite/lower peak, one for associated dispersion change.</li><li><b>(d), 3 points:</b> one each for two substantive missing effects and one for explaining why they matter.</li></ul><p><b>Acceptable alternatives:</b> Emission-line discussion earns credit if it clearly distinguishes the geometry and population conditions from absorption against a continuum.</p><p><b>Common errors:</b> Saying atoms absorb all nearby colors equally; assigning line position only to temperature; claiming darkness directly equals abundance with no saturation or transfer qualification.</p>"
 },
 "FRQ-09": {
  "page": 30,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">I=\\alpha_E\\langle E^2\\rangle</span> and let <span class=\"fl-inline\">E_s</span> and <span class=\"fl-inline\">E_a</span> be the incident and sheet fields. For a thin sheet <span class=\"fl-inline\">E_t=E_s+E_a</span>. If <i>E<sub>a</sub></i> is first order in sheet density,</p><span class=\"fl-display\">I_t-I_s\\simeq2\\alpha _E\\langle E_sE_a\\rangle,</span><p>while <i>E<sub>a</sub><sup>2</sup></i> and reflected intensity are second order. With surface current <span class=\"fl-inline\">K=N\\Delta z\\,q_e v</span> the sheet radiates <span class=\"fl-inline\">E_a=-K/(2\\epsilon_0 c)</span>. Thus the lost forward flux is <span class=\"fl-inline\">\\alpha_E\\langle E_sK\\rangle/(\\epsilon_0 c)</span>. It must equal the work per unit area per second <span class=\"fl-inline\">\\langle E_sK\\rangle</span>. Choose a weakly absorbing sheet so this factor is nonzero and cancel it. This fixes <span class=\"fl-inline\">\\alpha_E=\\epsilon_0 c</span> and gives <span class=\"fl-inline\">\\langle S\\rangle=\\epsilon_0c\\langle E^2\\rangle</span>.</p><p><b>(b)</b> The cycle average of <span class=\"fl-inline\">\\cos^2\\omega t</span> is <span class=\"fl-inline\">1/2</span>. Take the square root of the mean square for the rms field and multiply the mean square itself by <span class=\"fl-inline\">\\epsilon_0 c</span> for the flux.</p><span class=\"fl-display\">E_{\\mathrm{rms}}=\\frac{750}{\\sqrt2}=530\\,\\mathrm{V/m},</span><span class=\"fl-display\">\\begin{aligned}\\langle S\\rangle&amp;=\\frac12 \\epsilon_0 c E_0^2\\\\&amp;=\\frac12 (8.854\\times10^{-12})\\\\&amp;\\quad{}\\times(2.998\\times10^8)(750)^2\\\\&amp;=747\\,\\mathrm{W/m^2}.\\end{aligned}</span><p><b>(c)</b> <i>A=3.00×10<sup>−4</sup> m<sup>2</sup></i>, so</p><span class=\"fl-display\">P=IA=(747)(3.00\\times10^{-4})=0.224\\,\\mathrm{W}.</span><p><b>(d)</b> <i>ε<sub>0</sub>cE<sup>2</sup></i> reduces to <i>W m<sup>−2</sup></i>. In general media, impedance and the relation among <b><i>E</i></b><i>,</i><b><i>H</i></b><i>,</i><b><i>k</i></b>, and energy storage depend on magnetic response, anisotropy, dispersion, and loss. The vacuum formula is not universal.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for field expansion/order, one for material work, one for energy matching and <i>ε<sub>0</sub>c</i>.</li><li><b>(b), 3 points:</b> one for rms field, one for peak-field intensity formula, one for <i>747 W m<sup>−2</sup></i>.</li><li><b>(c), 3 points:</b> one for area conversion, one for <i>P=IA</i>, one for <i>0.224 W</i>.</li><li><b>(d), 3 points:</b> one for unit check and two for valid medium qualifications.</li></ul><p><b>Acceptable alternatives:</b> A Poynting-vector derivation is acceptable if it reaches the same vacuum result and still explains the chapter's cross-term insight.</p><p><b>Common errors:</b> Treating peak field as rms; converting square centimetres incorrectly; assuming electric energy density alone equals the full flux; dropping the first-order interference term.</p>"
 },
 "FRQ-10": {
  "page": 31,
  "why": "<p><b>(a)</b> Factor out <i>E<sub>s</sub></i>:</p><span class=\"fl-display\">\\frac{E_t}{E_s}=1+\\varepsilon(a+ib).</span><p>Therefore</p><span class=\"fl-display\">\\frac{|E_t|^2}{|E_s|^2}=[1+\\varepsilon a]^2+[\\varepsilon b]^2=1+2\\varepsilon a+\\varepsilon^2(a^2+b^2).</span><p><b>(b)</b> The real component <i>a</i> changes amplitude and intensity by <i>2ε a</i> to first order. The imaginary component <i>b</i> changes phase by approximately <i>ε b</i> but does not alter intensity to first order.</p><p><b>(c)</b> A reflected field amplitude and <i>E<sub>a</sub></i> are each first order in weak sheet response. Their isolated intensities are squares and therefore second order. The forward source-material cross term has one order-one factor and one first-order factor, so it must be retained.</p><p><b>(d)</b> If <i>a&lt;0</i>, the cross term reduces forward intensity: extinction. With damping, the incident field performs positive average work on charges. Energy missing from forward propagation is transferred to matter, with any reflected or other scattered energy included at the appropriate higher order.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for normalized complex field, one for modulus square, one for the complete expansion.</li><li><b>(b), 3 points:</b> one for real-part intensity role, one for imaginary-part phase role, one for correct first-order statements.</li><li><b>(c), 3 points:</b> one for amplitude order, one for quadratic reflected or scattered intensity, one for linear cross term.</li><li><b>(d), 3 points:</b> one for negative-<i>a</i> extinction, one for material work, one for energy-conservation connection.</li></ul><p><b>Acceptable alternatives:</b> Writing <i>ε</i> into <i>a</i> and <i>b</i> is fine if orders remain explicit. A phasor argument can replace the small-angle phase statement.</p><p><b>Common errors:</b> Dropping the cross term because the scattered field is small; claiming <i>b</i> causes first-order loss; omitting the <i>ε<sup>2</sup>b<sup>2</sup></i> term when asked through second order.</p>"
 },
 "FRQ-11": {
  "page": 32,
  "why": "<p><b>(a)</b> For the fully plugged opaque screen,</p><span class=\"fl-display\">0=E_s+E'_{\\mathrm{wall}}+E'_{\\mathrm{plug}}</span><p>at a point behind it. For the perforated screen,</p><span class=\"fl-display\">E_{\\mathrm{holes}}=E_s+E_{\\mathrm{wall}}</span><p>Primes distinguish the currents in the plugged configuration.</p><p><b>(b)</b> Assume removing plugs leaves the remaining wall response approximately unchanged: <i>E<sub>wall</sub>≈ E<sub>wall</sub>'</i>. The plugged equation gives <i>E<sub>s</sub>+E<sub>wall</sub>'=-E<sub>plug</sub>'</i>. Substitution into the open equation yields</p><span class=\"fl-display\">E_{\\mathrm{holes}}\\simeq-E'_{\\mathrm{plug}}</span><p><b>(c)</b> Isolated diffraction intensity is proportional to <i>|E|<sup>2</sup></i>, so a global factor <i>-1</i> has no effect. If this field is combined with a reference amplitude, the cross term depends on relative phase, and the <i>π</i> shift can change bright fringes to dark ones.</p><p><b>(d)</b> Inaccuracy grows for apertures much smaller than a wavelength, finite-thickness screens with waveguide effects, strong polarization-dependent edge currents, imperfect conductivity or opacity, apertures close enough to couple, and observation in a near-field regime not captured by a scalar model. Three are enough.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for the plugged equation, one for the open equation, one for clear field definitions.</li><li><b>(b), 3 points:</b> one for the unchanged-wall assumption, one for substitution, one for the negative plug result.</li><li><b>(c), 3 points:</b> one for magnitude-square invariance, one for relative phase, one for interference consequence.</li><li><b>(d), 3 points:</b> one for each of three well-explained failure conditions.</li></ul><p><b>Acceptable alternatives:</b> A complementary-field equation <i>E<sub>hole</sub>+E<sub>obstacle</sub>=E<sub>unobstructed</sub></i> is acceptable if mapped correctly to the screen construction.</p><p><b>Common errors:</b> Claiming equal total transmitted power; forgetting that the wall field may change; treating the equivalent plug as matter that physically remains in the opening.</p>"
 },
 "FRQ-12": {
  "page": 33,
  "why": "<p><b>(a)</b> One fringe corresponds to <i>2π</i> relative phase, or one extra optical cycle. For a single pass through the cell,</p><span class=\"fl-display\">m=\\frac{(n-1)L}{\\lambda _0}.</span><p>A return trip through the same gas would double the fringe shift at fixed <span class=\"fl-inline\">n</span>. For a given count it would halve the inferred <span class=\"fl-inline\">n-1</span>.</p><p><b>(b)</b> Each fringe represents one extra vacuum wavelength of optical path. Divide the total excess path by the length of gas traversed to get the dimensionless index increment.</p><span class=\"fl-display\">n-1=\\frac{m\\lambda _0}L=\\frac{(42.0)(632.8\\times10^{-9}\\,\\mathrm{m})}{0.100\\,\\mathrm{m}}=2.66\\times10^{-4}.</span><p><b>(c)</b> Holding <i>L</i> and wavelength exact for this estimate,</p><span class=\"fl-display\">\\delta(n-1)=\\frac{\\lambda _0}L\\delta m=\\frac{632.8\\times10^{-9}}{0.100}(0.20)=1.27\\times10^{-6}.</span><p>Thus <i>n-1=(2.66×10<sup>−4</sup>)±1.27×10<sup>−6</sup></i> from counting alone.</p><p><b>(d)</b> Temperature or pressure drift changes density and hence index during filling. Cell-window motion or thermal expansion changes geometric path and can mimic phase. Interface reflections can distort fringe phase; wavelength calibration and double-pass geometry can scale the inference. Stabilization, an evacuated reference, calibrated sensors, and reversal measurements reduce these effects.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for fringe-cycle equivalence, one for optical-path difference, one for the single-pass equation.</li><li><b>(b), 3 points:</b> one for rearrangement, one for units, one for <i>2.66×10<sup>−4</sup></i>.</li><li><b>(c), 3 points:</b> one for propagation relation, one for substitution, one for <i>1.27×10<sup>−6</sup></i>.</li><li><b>(d), 3 points:</b> one each for two valid systematics and one for explaining bias or mitigation.</li></ul><p><b>Acceptable alternatives:</b> If a clearly justified double-pass interferometer is assumed, the factor two may be included; the answer must state that changed geometry.</p><p><b>Common errors:</b> Treating 42 fringes as 42 radians; using total <i>nL</i> rather than <i>(n-1)L</i>; omitting the path multiplicity; reporting uncertainty without units or scale.</p>"
 },
 "FRQ-13": {
  "page": 34,
  "why": "<p><b>(a)</b> Exponential attenuation predicts <i>T(2L)=[T(L)]<sup>2</sup></i> when surface factors are absent. Here</p><span class=\"fl-display\">(0.800)^2=0.640=T_2,</span><p>so the data fit perfectly.</p><p><b>(b)</b> From <span class=\"fl-inline\">T_1=e^{-\\alpha_{\\rm abs}L_1}</span>,</p><span class=\"fl-display\">\\alpha _{\\mathrm{abs}}=-\\frac{\\ln 0.800}{1.00\\times10^{-3}\\,\\mathrm{m}}=223\\,\\mathrm m^{-1}.</span><p>The second point gives the same value.</p><p><b>(c)</b> Solve the intensity law <span class=\"fl-inline\">\\alpha_{\\rm abs}=2(\\omega/c)n''</span> for the loss parameter. Keep extra digits from the logarithm in part (b) until the last step.</p><span class=\"fl-display\">n''=\\frac{\\alpha _{\\mathrm{abs}}\\lambda _0}{4\\pi }=\\frac{(223.14\\,\\mathrm m^{-1})(500\\times10^{-9}\\,\\mathrm{m})}{4\\pi }=8.88\\times10^{-6}.</span><p>This is positive in <i>n=n'-in''</i> for the chapter convention.</p><p><b>(d)</b> Measure several thicknesses made from the same material and fit</p><span class=\"fl-display\">\\ln T=\\ln T_{\\mathrm{surface}}-\\alpha _{\\mathrm{abs}}L.</span><p>The slope gives bulk absorption; the intercept captures approximately thickness-independent interface transmission. An index-matched reference, integrating sphere, or independent reflectance measurement can improve the separation.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for the exponential test, one for squaring <i>T<sub>1</sub></i>, one for the consistency conclusion.</li><li><b>(b), 3 points:</b> one for logarithmic formula, one for SI thickness, one for <i>223 m<sup>−1</sup></i>.</li><li><b>(c), 3 points:</b> one for rearrangement, one for substitution, one for <i>8.88×10<sup>−6</sup></i> and convention.</li><li><b>(d), 3 points:</b> one for multiple thicknesses, one for slope-intercept separation, one for a valid reflection control.</li></ul><p><b>Acceptable alternatives:</b> A paired polished-sample method or independent Fresnel-reflectance correction is acceptable if it genuinely isolates bulk loss.</p><p><b>Common errors:</b> Using <i>1-T</i> as <i>α L</i> despite appreciable attenuation; using amplitude rather than intensity exponent; interpreting surface loss as thickness-dependent absorption.</p>"
 },
 "FRQ-14": {
  "page": 35,
  "why": "<p><b>(a)</b> At fixed temperature, ideal-gas number density is proportional to pressure. In the dilute response <i>n-1 ∝ N</i>. Therefore</p><span class=\"fl-display\">(n-1)_{0.40P_0}=(0.40)(2.50\\times10^{-4})=1.00\\times10^{-4}.</span><p><b>(b)</b> One extra cycle requires</p><span class=\"fl-display\">\\frac{(n-1)L}{\\lambda _0}=1,</span><p>so</p><span class=\"fl-display\">L=\\frac{550\\times10^{-9}\\,\\mathrm{m}}{1.00\\times10^{-4}}=5.50\\times10^{-3}\\,\\mathrm{m}=5.50\\,\\mathrm{mm}.</span><p><b>(c)</b> At high pressure, the gas may cease to be ideal, constituent correlations and collisions grow, resonances broaden, and each molecule's local field differs from the macroscopic applied field. Index correction need not remain exactly linear in pressure.</p><p><b>(d)</b> Plot measured <i>n-1</i> vertically against pressure horizontally at fixed temperature and frequency. The dilute model predicts a straight line through the origin. The slope is <i>(n-1)/P</i>, equal here to <i>2.50×10<sup>−4</sup>/P<sub>0</sub></i> if pressure is expressed in units of <i>P<sub>0</sub></i>. A nonzero intercept suggests calibration or residual gas.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for <i>N ∝ P</i>, one for <i>n-1 ∝ N</i>, one for <i>1.00×10<sup>−4</sup></i>.</li><li><b>(b), 3 points:</b> one for full-cycle condition, one for substitution, one for <i>5.50 mm</i>.</li><li><b>(c), 3 points:</b> one each for two limitations and one for explaining nonlinearity.</li><li><b>(d), 3 points:</b> one for axes and controls, one for linear prediction, one for slope and intercept.</li></ul><p><b>Acceptable alternatives:</b> Plotting fringe shift per fixed length versus pressure is equivalent because fringe shift is proportional to <i>n-1</i>.</p><p><b>Common errors:</b> Scaling total <i>n</i> by pressure; using <i>2πλ</i> for one cycle; expecting a nonzero physical intercept at zero density.</p>"
 },
 "FRQ-15": {
  "page": 36,
  "why": "<p><b>(a)</b> A schematic <i>e<sup>iω t</sup></i> susceptibility is</p><span class=\"fl-display\">\\chi_e(\\omega )=\\frac{e^2}{\\epsilon_0 m}\\sum_k\\frac{N_k f_k}{\\omega _k^2-\\omega ^2+i\\gamma _k\\omega }.</span><p>The <i>f<sub>k</sub></i> values weight allowed transitions and <i>γ<sub>k</sub></i> values give linewidths.</p><p><b>(b)</b> In the visible window, neither resonance denominator is constant. The infrared resonance contributes from its above-resonance side, while the ultraviolet resonance contributes from below. Their real parts add, with signs and strengths determined by detuning and oscillator strengths. Thus both can shape visible <i>n'</i> despite weak visible loss.</p><p><b>(c)</b> Approaching the ultraviolet resonance from below generally increases its positive real contribution, producing normal dispersion initially. Closer to resonance, absorption grows, the real curve bends rapidly, and an anomalous-slope interval can occur. A finite damped model replaces any divergence with a broadened feature.</p><p><b>(d)</b> Measure both phase index and attenuation over a broad frequency range, ideally spanning curvature on both sides of the window. A one-resonance fit can be challenged by residual curvature, multiple absorption peaks, inconsistent real and imaginary fits, or independent spectroscopy locating both transitions.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for a sum, one for resonant complex denominators, one for oscillator strengths and damping.</li><li><b>(b), 3 points:</b> one for infrared contribution, one for ultraviolet contribution, one for additive off-resonant effect.</li><li><b>(c), 3 points:</b> one for rising response, one for growing absorption, one for finite/anomalous resonant behavior.</li><li><b>(d), 3 points:</b> one for phase data, one for attenuation or spectral data, one for a clear model-discrimination criterion.</li></ul><p><b>Acceptable alternatives:</b> A quantum sum over transitions with stated matrix-element weights is fully acceptable and more modern.</p><p><b>Common errors:</b> Assuming only the nearest resonance contributes; omitting damping while discussing absorption; fitting <i>n'</i> alone and claiming a unique microscopic model.</p>"
 },
 "FRQ-16": {
  "page": 37,
  "why": "<p><b>(a)</b> Set <i>ω<sub>0</sub>=0</i>. The dipole susceptibility becomes</p><span class=\"fl-display\">\\chi_e=-\\frac{Ne^2}{\\epsilon_0 m\\omega ^2}=-\\frac{\\omega _p^2}{\\omega ^2}.</span><p>For an ideal nonmagnetic plasma,</p><span class=\"fl-display\">n^2=1+\\chi_e=1-\\frac{\\omega _p^2}{\\omega ^2}.</span><p><b>(b)</b> The ratio is <i>ω<sub>p</sub>/ω=0.400</i>, so</p><span class=\"fl-display\">n=\\sqrt{1-0.400^2}=\\sqrt{0.840}=0.917.</span><p>Then</p><span class=\"fl-display\">v_{\\mathrm p}=\\frac cn=1.09c=3.27\\times10^8\\,\\mathrm{m/s}.</span><p><b>(c)</b> The weak expansion gives</p><span class=\"fl-display\">n\\simeq1-\\frac{\\omega _p^2}{2\\omega ^2}=1-\\frac{0.160}2=0.920.</span><p>It differs from <i>0.9165</i> by about <i>0.0035</i>, or <i>0.38%</i> relative, so it is useful but not exact.</p><p><b>(d)</b> For <i>ω&lt;ω<sub>p</sub></i>, <i>n<sup>2</sup>&lt;0</i>, so the wave number is imaginary in the ideal model and a bulk propagating wave is replaced by evanescent decay or reflection. The superluminal phase velocity for <i>ω&gt;ω<sub>p</sub></i> is not signal velocity; a causal modulation depends on the complete dispersive response.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for free-electron susceptibility, one for defining <i>ω<sub>p</sub></i>, one for the exact index relation.</li><li><b>(b), 3 points:</b> one for ratio, one for <i>n=0.917</i>, one for <i>v<sub>p</sub>=1.09c</i> with interpretation reserved.</li><li><b>(c), 3 points:</b> one for expansion, one for <i>0.920</i>, one for quantitative comparison.</li><li><b>(d), 3 points:</b> one for imaginary wave number below cutoff, one for evanescence or reflection, one for causal-velocity distinction.</li></ul><p><b>Acceptable alternatives:</b> Reporting phase speed as <i>3.27×10<sup>8</sup> m s<sup>−1</sup></i> or <i>1.09c</i> is equivalent. More precise constants are acceptable.</p><p><b>Common errors:</b> Using a positive susceptibility for free electrons; claiming an imaginary index means ordinary transparent propagation; identifying superluminal phase with information.</p>"
 },
 "FRQ-17": {
  "page": 38,
  "why": "<p><b>(a)</b> Random absorption and later emission would usually lose a stable phase relation and directional memory, whereas ordinary refraction is coherent and produces a sharply directed transmitted beam. A universal fixed wait per atom also predicts delay mainly from a count of encounters, not the observed smooth frequency-dependent resonant polarizability and density response.</p><p><b>(b)</b> The incident electric field drives bound charges continuously. Their accelerated motion radiates. In the forward direction, fields from many charges add coherently to the source field. A small quadrature component per thin layer accumulates into the phase represented by <i>n</i>; a dissipative component creates attenuation.</p><p><b>(c)</b> Phase delay can be measured interferometrically by counting carrier fringe shift and dividing added phase by <i>ω</i>. Group delay can be measured from a narrow pulse-envelope or modulation arrival and uses <i>n<sub>g</sub>=n+ω dn/dω</i>. They differ whenever dispersion is nonzero.</p><p><b>(d)</b> A resonant atom may genuinely absorb a photon and later emit spontaneously or collisionally. The emitted direction, time, polarization, or phase can be stochastic, and population changes matter. That process is distinguishable from coherent forward elastic response in a transparent window.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for coherence conflict, one for direction or phase loss, one for frequency/density conflict.</li><li><b>(b), 3 points:</b> one for driven charges, one for coherent radiation superposition, one for phase versus loss components.</li><li><b>(c), 3 points:</b> one for phase measurement, one for group measurement/formula, one for dispersion distinction.</li><li><b>(d), 3 points:</b> one for a genuine absorption example, one for later emission features, one for contrast with transparent coherence.</li></ul><p><b>Acceptable alternatives:</b> A quantum forward-scattering account is acceptable and may avoid classical trajectories, provided it retains coherent amplitudes and distinguishes inelastic processes.</p><p><b>Common errors:</b> Denying that any absorption-reemission process exists; calling all scattering incoherent; asserting phase and group delay must always be equal.</p>"
 },
 "FRQ-18": {
  "page": 39,
  "why": "<p><b>(a)</b> A half-cycle means <i>Δφ=π</i>, or</p><span class=\"fl-display\">\\frac{(n'-1)L}{\\lambda _0}=\\frac12.</span><p>The smallest positive thickness is</p><span class=\"fl-display\">L=\\frac{\\lambda _0}{2(n'-1)}=\\frac{800\\,\\mathrm{nm}}{2(0.60)}=667\\,\\mathrm{nm}.</span><p><b>(b)</b> The intensity coefficient is</p><span class=\"fl-display\">\\alpha _{\\mathrm{abs}}=\\frac{4\\pi  n''}{\\lambda _0}=\\frac{4\\pi (1.00\\times10^{-5})}{800\\times10^{-9}}=157\\,\\mathrm m^{-1}.</span><p>Thus</p><span class=\"fl-display\">T=e^{-\\alpha  L}=e^{-(157)(6.67\\times10^{-7})}=e^{-1.05\\times10^{-4}}=0.999895.</span><p><b>(c)</b> For the incident vacuum wave the specified field is a peak value. Average the square of the sinusoid before multiplying by <span class=\"fl-inline\">\\epsilon_0 c</span>. The plate transmission would enter a calculation of the outgoing intensity.</p><span class=\"fl-display\">\\begin{aligned}I&amp;=\\frac12 \\epsilon_0 c E_0^2\\\\&amp;=\\frac12 (8.854\\times10^{-12})\\\\&amp;\\quad{}\\times(2.998\\times10^8)(400)^2\\\\&amp;=212\\,\\mathrm{W/m^2}.\\end{aligned}</span><p><b>(d)</b> Fresnel reflections reduce transmission and can create multiple-beam interference, so antireflection coatings or a transfer-matrix design may be needed. Dispersion makes both the half-wave phase and absorption wavelength dependent, limiting bandwidth and potentially adding group-delay variation.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for half-cycle equation, one for rearrangement, one for <i>667 nm</i>.</li><li><b>(b), 3 points:</b> one for <i>α</i>, one for exponential setup, one for <i>T=0.999895</i>.</li><li><b>(c), 3 points:</b> one for peak-field formula, one for substitution, one for <i>212 W m<sup>−2</sup></i>.</li><li><b>(d), 3 points:</b> one for reflection, one for multiple-beam or mitigation, one for dispersion/bandwidth effect.</li></ul><p><b>Acceptable alternatives:</b> Thicknesses equal to an odd multiple of <i>667 nm</i> also produce a half-cycle modulo full cycles, but the prompt asks for the smallest.</p><p><b>Common errors:</b> Using <i>n'L</i> instead of <i>(n'-1)L</i>; applying amplitude rather than intensity attenuation; treating <i>400 V m<sup>−1</sup></i> as rms.</p>"
 },
 "FRQ-19": {
  "page": 40,
  "why": "<p><b>(a)</b> The dilute gas far from resonance is the best quantitative setting for independent undamped oscillators if absorption is negligible and <i>n-1&lt;&lt;1</i>. The dense crystal near resonance is not quantitatively credible under that model because interactions, local fields, damping, multiple transitions, and quantum band structure are leading. The metal screen aperture is primarily a boundary and conduction problem; a simple bound undamped oscillator is not a quantitative aperture model.</p><p><b>(b)</b> In the dense crystal, include quantum transitions or bands, oscillator strengths, finite linewidths, anisotropy, local-field corrections, and collective lattice or electronic response. Near resonance, complex response and damping are indispensable.</p><p><b>(c)</b> For a <i>0.05λ</i> hole, edge and near fields fill the aperture. Finite conductivity, skin depth, polarization, screen thickness, evanescent waveguide modes, and nonlocal current distribution can control transmission.</p><p><b>(d)</b> A model can isolate a mechanism and give correct limiting structure even outside precise numerical validity. The oscillator shows how resonances create dispersion and absorption; the plug subtraction shows why missing material can act like aperture sources. Recognizing assumptions prevents conceptual insight from being mistaken for precision.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for each sample's credible/not-credible classification with a reason.</li><li><b>(b), 3 points:</b> one each for three relevant dense-resonant effects.</li><li><b>(c), 3 points:</b> one each for three relevant subwavelength-screen effects.</li><li><b>(d), 3 points:</b> one for mechanism insight, one for limiting behavior, one for explicit domain awareness.</li></ul><p><b>Acceptable alternatives:</b> A Drude response for the metal or a quantum dielectric function for the crystal is acceptable if the reason for replacing the elementary model is stated.</p><p><b>Common errors:</b> Calling the dilute model exact; applying a gas polarizability sum to a dense crystal without local fields; assuming all holes transmit according only to geometric area.</p>"
 },
 "FRQ-20": {
  "page": 41,
  "why": "<p><b>(a)</b> Send a tunable narrowband source through a vapor cell of measured length <i>L</i>. In one branch, compare transmitted phase with an evacuated reference interferometer; in another, measure incident and transmitted powers. Scan frequency across and beyond the line, record pressure and temperature, subtract window backgrounds, monitor laser frequency, and remain in the linear unsaturated regime.</p><p><b>(b)</b> If fringe phase relative to vacuum is <i>Δφ(ω)</i>,</p><span class=\"fl-display\">n'(\\omega )-1=\\frac{c\\,\\Delta\\phi(\\omega )}{\\omega  L}.</span><p>After correcting reflection and background, <i>T(ω)=I/I<sub>0</sub></i> gives</p><span class=\"fl-display\">\\alpha (\\omega )=-\\frac{\\ln T(\\omega )}L,\\quad  n''(\\omega )=\\frac{c\\alpha (\\omega )}{2\\omega }</span><p>for <i>n=n'-in''</i> in the chapter convention.</p><p><b>(c)</b> Expect a peaked <i>n''</i> and a rapid dispersive bend in <i>n'</i>, with normal and possibly anomalous slopes around the resonance. Fit both simultaneously to a causal damped-response model or test whether the measured absorption predicts the real-part change through a dispersion relation.</p><p><b>(d)</b> Important uncertainties include phase unwrapping and fringe-count ambiguity, laser-frequency calibration, detector nonlinearity, window reflection or etalon fringes, pressure and temperature drift, collision broadening, finite source linewidth, stray light, and saturation. Reduce them with reference scans, calibrated frequency markers, multiple cell lengths or pressures, wedged or antireflection windows, stabilized thermometry, linearity tests, and repeated bidirectional scans.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one for phase observable, one for attenuation observable, one for scan plus essential controls.</li><li><b>(b), 3 points:</b> one for phase-to-<i>n'</i>, one for logarithmic absorption, one for absorption-to-<i>n''</i> with convention.</li><li><b>(c), 3 points:</b> one for loss peak, one for real-part bend, one for a causal joint test.</li><li><b>(d), 3 points:</b> one for four or more substantive uncertainties, one for matching mitigations, one for recognizing saturation or bandwidth limits.</li></ul><p><b>Acceptable alternatives:</b> Cavity ring-down may replace direct transmission, and heterodyne phase may replace fringe counting. The conversion equations must match the chosen observable.</p><p><b>Common errors:</b> Inferring <i>n'</i> from attenuation alone without a causal model; failing to correct windows; scanning only one point; fitting data taken in a saturated nonlinear regime with a linear oscillator.</p>"
 }
});
