Feynman.add('1-41', 'lessons', [
 {
  "id": "1",
  "title": "Equipartition of energy",
  "page": 5,
  "groups": [
   {
    "body": "<p>Robert Brown's observation was not evidence that pollen grains were alive. Small nonliving fragments also wandered irregularly. The qualitative picture is a large object pushed by many agents too small and fast to resolve. At any instant the impulses do not cancel exactly; their imbalance changes rapidly, so the visible particle jitters. The mean force can be zero while the mean-square force is not zero. This distinction between a vanishing average and nonvanishing fluctuations runs through the whole chapter.</p><p>At equilibrium, a suspended particle is part of the same thermal system as the liquid. If one translational velocity component <i>v<sub>x</sub></i> appears quadratically in the energy, classical equipartition gives</p><span class=\"fl-display\">\\frac12 m\\langle v_x^2\\rangle=\\frac12 kT</span><p>For three independent Cartesian components,</p><span class=\"fl-display\">\\left\\langle\\frac12 mv^2\\right\\rangle=\\frac32 kT</span><p>The mass can be enormous compared with a water molecule's mass. The particle then has a smaller root-mean-square speed, not a smaller average translational energy. A macroscopic particle often reverses direction so frequently that its instantaneous thermal speed is difficult to infer from ordinary video frames. Long-time displacement is much easier to measure and is developed in Section 41-4.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-41T-05-22.webp\" alt=\"Classical quadratic degrees of freedom share thermal energy equally · x motion · same mean share · 1/2 kT y motion · same mean share · 1/2 kT z motion · same mean share · 1/2 kT rotation · same mean share · 1/2 kT\"></button><figcaption>Different quadratic modes share thermal energy even though their coordinates, masses, and observed amplitudes differ.</figcaption></figure>",
    "heading": "Brownian motion as molecular evidence",
    "major": true
   },
   {
    "body": "<p>A bead of effective mass <i>2.0×10<sup>−15</sup> kg</i> is in water at <i>300 K</i>. For one coordinate,</p><span class=\"fl-display\">v_{x,\\mathrm{rms}}=\\sqrt{\\frac{kT}m}=\\sqrt{\\frac{(1.380649\\times10^{-23})(300)}{2.0\\times10^{-15}}}=1.44\\times10^{-3}\\ \\mathrm{m\\,s^{-1}}</span><p>The millimeter-per-second scale is not a persistent drift. It is an instantaneous component whose sign is rapidly randomized. Averaging velocity over a video exposure can therefore give a much smaller number.</p>",
    "heading": "Worked Example 1 -- Thermal speed of a bead",
    "kind": "example"
   },
   {
    "body": "<p>The lecture uses a powerful equilibrium argument. Imagine coupling the bead simultaneously to complicated water and to an ideal gas of auxiliary pellets at the same temperature. The pellet gas has a familiar Maxwell distribution. If the bead's kinetic energy were systematically too large, it would warm the pellets; if too small, the pellets would warm it. A stationary equilibrium therefore requires the bead to have the equipartition value. Removing the auxiliary gas cannot change the equilibrium imposed by water at the same temperature.</p><p>This argument assumes ergodic enough dynamics, weak coupling that does not redefine the coordinate beyond recognition, and a classical regime. It is not a proof that every coordinate receives energy instantly. Very high-frequency modes can equilibrate slowly or be quantum mechanically frozen. The strength of the argument is universality: equilibrium results should not depend on the particular thermometer or imagined coupling used to infer them.</p>",
    "heading": "Why equilibrium transfers the result",
    "major": true
   },
   {
    "body": "<p>A bead has zero mean velocity. Does that mean it has zero mean kinetic energy?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. Opposite velocities cancel in <i>mean(v<sub>x</sub>)</i>, but both signs contribute positively to <i>mean(v<sub>x</sub><sup>2</sup>)</i>. Thermal equilibrium normally gives <i>mean(v<sub>x</sub>)=0</i> and <i>mean(v<sub>x</sub><sup>2</sup>)=kT/m</i>.</p>"
   },
   {
    "body": "<p>Let a mirror suspended on a fiber rotate through a small angle <i>θ</i>. If its moment of inertia is <i>I</i> and torsional angular frequency is <i>ω<sub>0</sub></i>, the harmonic energies are</p><span class=\"fl-display\">K=\\frac12 I\\dot\\theta^2,\\quad  U=\\frac12 I\\omega_0 ^2\\theta ^2</span><p>Each quadratic term contributes <i>½ kT</i>. Therefore</p><span class=\"fl-display\">\\langle\\theta ^2\\rangle=\\frac{kT}{I\\omega_0 ^2}</span><p>Cooling reduces the fluctuation amplitude. Increasing <i>I</i> or the restoring stiffness <i>Iω<sub>0</sub><sup>2</sup></i> also reduces angular variance, although such design changes affect sensitivity and bandwidth. A measurement instrument is itself a thermal system; an ideal readout cannot make the mechanical coordinate perfectly still.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-41T-07-12.webp\" alt=\"Molecular impacts drive an irregular suspended-particle trajectory\"></button><figcaption>A tracked particle has no preferred direction, but the cloud of positions widens predictably with elapsed time.</figcaption></figure>",
    "heading": "A torsional mirror and its noise floor",
    "major": true
   },
   {
    "body": "<p>Take <i>I=3.0×10<sup>−12</sup> kg m<sup>2</sup></i>, <i>f<sub>0</sub>=5.0 Hz</i>, and <i>T=300 K</i>. Since <i>ω<sub>0</sub>=2π f<sub>0</sub>=31.4 s<sup>−1</sup></i>,</p><span class=\"fl-display\">\\theta _{\\mathrm{rms}}=\\sqrt{\\frac{kT}{I\\omega_0 ^2}}=1.18\\times10^{-6}\\ \\mathrm{rad}</span><p>Doubling <i>f<sub>0</sub></i> would halve the root-mean-square angle because the variance scales as <i>1/ω<sub>0</sub><sup>2</sup></i>. Cooling from <i>300 K</i> to <i>75 K</i> would also halve the root-mean-square angle because amplitude scales as <i>√(T)</i>.</p>",
    "heading": "Worked Example 2 -- Mirror angular noise",
    "kind": "example"
   },
   {
    "body": "<p>An ideal <i>LC</i> oscillator stores energy alternately in an inductor and capacitor:</p><span class=\"fl-display\">U_L=\\frac12 LI^2,\\quad  U_C=\\frac{Q^2}{2C}</span><p>At classical equilibrium each quadratic storage term has mean <i>½ kT</i>, so</p><span class=\"fl-display\">\\langle I^2\\rangle=\\frac{kT}L</span><p>At resonance the inductive voltage amplitude is related to current by <i>V<sub>L</sub>=ω<sub>0</sub>LI</i>. In the chapter's narrow-band idealization,</p><span class=\"fl-display\">\\langle V_L^2\\rangle=L\\omega_0 ^2kT</span><p>A real circuit requires resistance to reach equilibrium and to dissipate energy. That same physical resistance supplies random electrical fluctuations. Engineers may replace the noisy resistor by an ideal noiseless resistance plus an equivalent random-voltage source. The representation is a model, not an extra device hidden in the resistor.</p><p>The numerical constant in a noise spectrum depends on whether one uses ordinary frequency or angular frequency, one-sided or two-sided spectra, voltage or available-power spectra, and peak or root-mean-square amplitudes. The lecture's convention gives an available-power element proportional to <i>kT dω</i>. Modern expressions such as <i>S<sub>V</sub>(f)=4kTR</i> use a particular one-sided ordinary-frequency convention. One must convert conventions before comparing factors of <i>2</i>, <i>2π</i>, or <i>R</i>.</p>",
    "heading": "Resonant circuits and Johnson noise",
    "major": true
   },
   {
    "body": "<p>It is tempting to imagine a resistor that removes energy deterministically but produces no noise. Such an element could cool a coupled oscillator below the resistor's own temperature without compensation, violating equilibrium. At thermal equilibrium, the microscopic degrees of freedom responsible for damping also generate fluctuations. This is an early form of the fluctuation-dissipation principle.</p>",
    "heading": "Misconception repair 1 -- Dissipation without fluctuation",
    "kind": "alert"
   },
   {
    "body": "<p>For <i>L=10.0 mH</i> at <i>300 K</i>,</p><span class=\"fl-display\">I_{\\mathrm{rms}}=\\sqrt{\\frac{kT}L}=6.44\\times10^{-10}\\ \\mathrm A</span><p>This is the current variance of one idealized resonant mode, not the total wideband noise of an arbitrary circuit. Bandwidth and transfer function determine what a real meter records.</p>",
    "heading": "Worked Example 3 -- Inductor current variance",
    "kind": "example"
   }
  ]
 },
 {
  "id": "2",
  "title": "Thermal equilibrium of radiation",
  "page": 8,
  "groups": [
   {
    "body": "<p>A charged oscillator that moves radiates. If it sat in empty space while collisions maintained a classical mean energy <i>kT</i>, radiation would carry energy away and the matter would cool. Enclose matter in a reflecting cavity instead. Radiation emitted by the oscillator remains in the cavity and later drives oscillators. At equilibrium the rate at which an oscillator loses energy by radiation must match the rate at which it absorbs or scatters energy from the cavity field.</p><p>For a lightly damped oscillator with energy <i>W</i>, quality factor <i>Q</i>, and damping rate <i>γ=ω<sub>0</sub>/Q</i>, the average radiated power is</p><span class=\"fl-display\">P_{\\mathrm{emit}}=\\gamma  W</span><p>A one-dimensional classical oscillator has total mean energy <i>kT</i>, half kinetic and half potential, so its average emission rate is <i>γ kT</i>. A three-direction model has mean energy <i>3kT</i> and corresponding factor three. Bookkeeping must use the same polarization and directional conventions in emission and absorption.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-41T-09-13.webp\" alt=\"A cavity supports many standing electromagnetic modes · only standing-wave patterns fit the walls\"></button><figcaption>A narrow resonant oscillator emits into and absorbs from cavity modes until opposing energy rates balance.</figcaption></figure>",
    "heading": "Why matter alone cannot be the whole equilibrium system",
    "major": true
   },
   {
    "body": "<p>The oscillator's scattering cross section is strongly peaked at its natural angular frequency. In the classical charged-oscillator model,</p><span class=\"fl-display\">\\sigma _s(\\omega )=\\frac{8\\pi r_0^2}3\\frac{\\omega ^4}{(\\omega ^2-\\omega_0 ^2)^2+\\gamma ^2\\omega ^2}</span><p>where <i>r<sub>0</sub></i> is the classical electron radius in the unit convention used for the radiation calculation. Near a high-quality resonance, write</p><span class=\"fl-display\">\\omega ^2-\\omega_0 ^2\\approx 2\\omega_0 (\\omega -\\omega_0 )</span><p>The result is a Lorentzian in <i>ω-ω<sub>0</sub></i>. If the unknown cavity spectrum <i>I(ω)</i> changes negligibly across the narrow width <i>γ</i>, it can be replaced by <i>I(ω<sub>0</sub>)</i> inside the scattering integral. The remaining standard area is</p><span class=\"fl-display\">\\int_{-\\infty}^\\infty\\frac{d\\omega }{(\\omega -\\omega_0 )^2+(\\gamma /2)^2}=\\frac{2\\pi}{\\gamma }</span><p>This is a general measurement idea: a narrow resonance samples a broad smooth spectrum locally. The extension of the lower limit from zero to negative infinity is harmless only when <i>ω<sub>0</sub>&gt;&gt;γ</i>, so the omitted Lorentzian tail is negligible.</p>",
    "heading": "Resonant scattering as a spectral probe",
    "major": true
   },
   {
    "body": "<p>An oscillator has <i>f<sub>0</sub>=1.00 GHz</i> and <i>Q=10<sup>6</sup></i>. Its angular linewidth is <i>γ=ω<sub>0</sub>/Q</i>, while its ordinary-frequency linewidth is approximately</p><span class=\"fl-display\">\\Delta f=\\frac{f_0}Q=1.00\\ \\mathrm{kHz}</span><p>A thermal spectrum varying only over megahertz or gigahertz scales is effectively constant across this window. Pulling it outside the integral is therefore justified.</p>",
    "heading": "Worked Example 4 -- Resonance width",
    "kind": "example"
   },
   {
    "body": "<p>Balancing emitted and absorbed power removes the oscillator-specific charge and mass. In the chapter's angular-frequency intensity convention the classical result is</p><span class=\"fl-display\">I_{\\mathrm{RJ}}(\\omega )=\\frac{\\omega ^2kT}{\\pi^2c^2}</span><p>This is the Rayleigh-Jeans law in the convention used in the lecture. Its structure is easy to understand: the number of electromagnetic modes per angular-frequency interval grows as <i>ω<sup>2</sup></i>, and classical equipartition assigns energy <i>kT</i> to each mode. The low-frequency prediction is correct. The high-frequency prediction is disastrous:</p><span class=\"fl-display\">\\int_0^\\infty I_{\\mathrm{RJ}}(\\omega )\\,d\\omega \\quad \\text{diverges}</span><p>The problem is not a small error in a scattering cross section. Any classical counting of infinitely many modes, with <i>kT</i> in every mode, yields the same ultraviolet catastrophe. A successful theory must suppress the mean energy of modes for which the energy quantum is large compared with <i>kT</i>.</p>",
    "heading": "Classical cavity spectrum and ultraviolet catastrophe",
    "major": true
   },
   {
    "body": "<p>Why does changing the electron's charge not cure the ultraviolet catastrophe?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> Equilibrium is universal. A weaker charge reduces both emission and absorption coupling; the coupling cancels from the balance. The divergence comes from mode counting multiplied by classical energy per mode, not from the chosen test oscillator.</p>"
   },
   {
    "body": "<p>A blackbody is an ideal absorber and equilibrium emitter. Its spectrum depends on temperature, not on the visible color of a painted surface. A cavity with a small hole approximates a blackbody because incoming radiation is unlikely to escape without many absorptions, and radiation leaving the hole samples the cavity field.</p>",
    "heading": "Misconception repair 2 -- Blackbody means black-colored radiation",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "3",
  "title": "Equipartition and the quantum oscillator",
  "page": 11,
  "groups": [
   {
    "body": "<p>Planck's decisive step was to treat oscillator energies as separated by ℏ<i>ω</i>. For the thermal energy above the ground state, write</p><span class=\"fl-display\">E_n=n\\hbar \\omega ,\\quad  n=0,1,2,\\ldots</span><p>Modern quantum mechanics gives a zero-point term <i>½</i>ℏ<i>ω</i>, but a temperature-independent offset does not enter the thermal exchange argument used here. The probability of level <i>n</i> is proportional to its Boltzmann factor:</p><span class=\"fl-display\">p_n\\propto e^{-n\\hbar \\omega /kT}</span><p>Let <i>x=</i><span class=\"fl-inline\">e^{-\\hbar\\omega/(kT)}</span>. Normalization uses the geometric sum</p><span class=\"fl-display\">\\sum_{n=0}^\\infty x^n=\\frac1{1-x},\\quad 0&lt;x&lt;1</span><p>Differentiate the sum with respect to <i>x</i>, multiply by <i>x</i>, and obtain</p><span class=\"fl-display\">\\sum_{n=0}^\\infty nx^n=\\frac x{(1-x)^2}</span><p>The mean thermal excitation energy is therefore</p><span class=\"fl-display\">\\langle E\\rangle=\\hbar \\omega \\frac{\\sum nx^n}{\\sum x^n}=\\frac{\\hbar \\omega }{e^{\\hbar \\omega /kT}-1}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-41T-12-19.webp\" alt=\"Oscillator energy is exchanged in discrete quanta · n=0 · n=1 · n=2 · n=3 · n=4 · one quantum\"></button><figcaption>Equally spaced oscillator levels have geometrically decreasing thermal populations as energy rises.</figcaption></figure>",
    "heading": "Discrete energies and Boltzmann weights",
    "major": true
   },
   {
    "body": "<p>For a mode with ℏ<i>ω/kT=2.00</i>, adjacent level populations satisfy</p><span class=\"fl-display\">\\frac{p_{n+1}}{p_n}=e^{-2}=0.1353</span><p>The mean excitation energy is</p><span class=\"fl-display\">\\langle E\\rangle=\\frac{\\hbar \\omega }{e^2-1}=0.1565\\hbar \\omega =0.313\\,kT</span><p>Classical equipartition would assign <i>kT</i>, so the mode is substantially frozen out.</p>",
    "heading": "Worked Example 5 -- Occupation ratio",
    "kind": "example"
   },
   {
    "body": "<p>Define <i>y=</i>ℏ<i>ω/kT</i>. For <i>y&lt;&lt;1</i>, <i>e<sup>y</sup>-1≈ y</i>, giving</p><span class=\"fl-display\">\\langle E\\rangle\\approx \\frac{\\hbar \\omega }y=kT</span><p>Thus quantization does not discard classical physics; it contains it as the low-frequency or high-temperature limit. For <i>y&gt;&gt;1</i>,</p><span class=\"fl-display\">\\langle E\\rangle\\approx \\hbar \\omega  e^{-y}</span><p>so high-frequency excitations are exponentially rare. The crossover is controlled by the dimensionless ratio ℏ<i>ω/kT</i>, not by frequency or temperature separately.</p>",
    "heading": "Classical and quantum limits",
    "major": true
   },
   {
    "body": "<p>If temperature doubles while frequency also doubles, does the degree of quantum freeze-out change?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. The ratio ℏ<i>ω/kT</i> stays constant, so adjacent population ratios and the mean energy measured in units of ℏ<i>ω</i> stay the same.</p>"
   },
   {
    "body": "<p>Replace the classical energy per cavity mode <i>kT</i> by the quantized mean excitation energy. In the chapter's convention,</p><span class=\"fl-display\">I(\\omega )=\\frac{\\hbar \\omega ^3}{\\pi^2c^2(e^{\\hbar \\omega /kT}-1)}</span><p>At low frequency it reduces to the Rayleigh-Jeans expression because the denominator contributes ℏ<i>ω/kT</i>. At high frequency the exponential dominates the polynomial <i>ω<sup>3</sup></i>, so the spectrum falls and has finite total energy. The distribution has a peak whose location scales linearly with temperature when expressed in frequency; the wavelength peak obeys a different numerical displacement constant because spectral density changes under a change of variable.</p>",
    "heading": "Planck spectrum",
    "major": true
   },
   {
    "body": "<p>Let <i>y=0.10</i>. The exact mean energy relative to <i>kT</i> is</p><span class=\"fl-display\">\\frac{\\langle E\\rangle}{kT}=\\frac y{e^y-1}=0.9508</span><p>Classical equipartition is high by about <i>5.2%</i>. At <i>y=1</i>, the ratio is <i>1/(e-1)=0.582</i>, so the classical approximation is no longer accurate.</p>",
    "heading": "Worked Example 6 -- Classical-limit error",
    "kind": "example"
   },
   {
    "body": "<p>The same replacement that repairs blackbody radiation modifies the high-frequency thermal noise available from a resistor. In the lecture's available-power convention, the factor <i>kT</i> is replaced by</p><span class=\"fl-display\">\\frac{\\hbar \\omega }{e^{\\hbar \\omega /kT}-1}</span><p>At radio frequency and room temperature, ℏ<i>ω/kT</i> is usually small, so classical Johnson noise works well. At cryogenic temperatures or microwave and optical frequencies, quantum suppression matters. Modern symmetrized quantum noise formulas may include a zero-point contribution; a detector's ability to extract or register that contribution depends on operator ordering and measurement scheme. The lecture's thermal exchange argument concerns energy that can be exchanged thermally, so the mean excitation term is the relevant replacement.</p>",
    "heading": "Quantum correction to thermal noise",
    "major": true
   },
   {
    "body": "<p>Planck's law does not forbid high-frequency modes. It makes their thermal occupation exponentially unlikely. A sufficiently energetic nonthermal process can still create high-frequency photons. The cutoff is a statistical suppression, not a hard wall in frequency.</p>",
    "heading": "Misconception repair 3 -- Quantization simply imposes a maximum frequency",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "4",
  "title": "The random walk",
  "page": 14,
  "groups": [
   {
    "body": "<p>Divide a long Brownian track into intervals longer than the microscopic memory time. Let each coarse-grained displacement be a random vector <b><i>L</i></b><i><sub>j</sub></i> with fixed squared length <i>L<sup>2</sup></i> for the simplest model and no preferred direction. After <i>N</i> steps,</p><span class=\"fl-display\">\\mathbf R_N=\\sum_{j=1}^N\\mathbf L_j</span><p>Squaring and averaging gives</p><span class=\"fl-display\">\\langle R_N^2\\rangle=\\sum_j\\langle L_j^2\\rangle+2\\sum_{i&lt;j}\\langle\\mathbf L_i\\cdot \\mathbf L_j\\rangle</span><p>Independent isotropic steps have zero cross-term average, so</p><span class=\"fl-display\">\\langle R_N^2\\rangle=NL^2</span><p>The mean displacement vector is zero, while the mean-square distance is positive. A typical distance scales as <i>L√(N)</i>, not <i>LN</i>. Because the number of statistically independent steps is proportional to time, mean-square displacement is proportional to time.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-41T-15-12.webp\" alt=\"Independent microscopic steps create a jagged macroscopic path\"></button><figcaption>Independent step vectors cancel in the mean but add in quadrature, producing distance proportional to the square root of step count.</figcaption></figure>",
    "heading": "Independent steps and mean-square distance",
    "major": true
   },
   {
    "body": "<p>For <i>N=36</i> isotropic steps of length <i>L=2.0 μ m</i>,</p><span class=\"fl-display\">R_{\\mathrm{rms}}=L\\sqrt N=12\\ \\mu\\mathrm m</span><p>The total path length is <i>72 μ m</i>, six times larger than the root-mean-square displacement. Path length and displacement measure different things.</p>",
    "heading": "Worked Example 7 -- Thirty-six steps",
    "kind": "example"
   },
   {
    "body": "<p>Model one coordinate of the particle by</p><span class=\"fl-display\">m\\ddot x+\\zeta\\dot x=F_{\\mathrm{ext}}+F_{\\mathrm{random}}(t)</span><p>The lecture denotes the drag coefficient by <i>μ</i>; this text uses <i>ζ</i> here to avoid collision with the mobility notation common in later chapters. Under a steady force and after inertial transients decay, the terminal drift speed is</p><span class=\"fl-display\">v_{\\mathrm{drift}}=\\frac{F_{\\mathrm{ext}}}{\\zeta}</span><p>Thus mechanical mobility, defined as speed per force, is <i>b=1/ζ</i>. For a sphere of radius <i>a</i> moving slowly in a Newtonian fluid of viscosity <i>η</i>, the modern Stokes result is <i>ζ=6πη a</i>, provided the continuum, no-slip, and low-Reynolds-number assumptions hold.</p>",
    "heading": "Drag response",
    "major": true
   },
   {
    "body": "<p>Multiply the one-dimensional equation by <i>x</i> and average. The random force has no systematic correlation with the already accumulated position in the simplified long-time argument, so <i>mean(xF<sub>random</sub>)=0</i>. Use the identity</p><span class=\"fl-display\">x\\ddot x=\\frac d{dt}(x\\dot x)-\\dot x^2</span><p>In a stationary velocity distribution, the average total derivative does not grow secularly. Equipartition gives <span class=\"fl-inline\">m\\langle\\dot x^2\\rangle=kT</span>. Since <span class=\"fl-inline\">x\\dot x=\\tfrac12\\,d(x^2)/dt</span>, the remaining balance yields</p><span class=\"fl-display\">\\frac d{dt}\\langle x^2\\rangle=\\frac{2kT}{\\zeta}</span><p>Define the diffusion coefficient</p><span class=\"fl-display\">D=\\frac{kT}{\\zeta}=bkT</span><p>Then in one dimension <i>mean(x<sup>2</sup>)=2Dt</i>, while isotropy gives in three dimensions</p><span class=\"fl-display\">\\langle R^2\\rangle=6Dt=\\frac{6kT}{\\zeta}t</span><p>This is the Einstein relation between diffusion and mobility together with the Brownian mean-square displacement law.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-41T-17-15.webp\" alt=\"Mean-square displacement grows linearly with elapsed time · time · mean-square displacement · slope = 2D per dimension\"></button><figcaption>Mean-square displacement is linear in time; its slope reveals diffusion even though individual paths remain unpredictable.</figcaption></figure>",
    "heading": "Deriving the Brownian growth rate",
    "major": true
   },
   {
    "body": "<p>A bead has <i>ζ=1.0×10<sup>−8</sup> kg s<sup>−1</sup></i> at <i>T=300 K</i>. Then</p><span class=\"fl-display\">D=\\frac{kT}{\\zeta}=4.14\\times10^{-13}\\ \\mathrm{m^2\\,s^{-1}}</span><p>After <i>t=10.0 s</i>,</p><span class=\"fl-display\">R_{\\mathrm{rms}}=\\sqrt{6Dt}=4.99\\ \\mu\\mathrm m</span><p>Doubling the observation time increases this distance only by <i>√(2)</i>.</p>",
    "heading": "Worked Example 8 -- Diffusion from drag",
    "kind": "example"
   },
   {
    "body": "<p>Suppose tracking gives a three-dimensional mean-square slope <i>dmean(R<sup>2</sup>)/dt=3.00×10<sup>−12</sup> m<sup>2</sup> s<sup>−1</sup></i>, the drag is <i>2.00×10<sup>−8</sup> kg s<sup>−1</sup></i>, and <i>T=290 K</i>. Rearranging gives</p><span class=\"fl-display\">k_{\\mathrm{est}}=\\frac{\\zeta}{6T}\\frac{d\\langle R^2\\rangle}{dt}=3.45\\times10^{-23}\\ \\mathrm{J\\,K^{-1}}</span><p>Compare the estimate with the SI value of 1.380649 × 10<sup>−23</sup> J K<sup>−1</sup>. The estimate is about 2.5 times too high. A length calibration too large by a factor of √2.5 alone could explain it because displacements are squared. Check the pixel scale with a known length and measure the drag independently. A camera recording only two coordinates would require 4Dt in place of 6Dt. Using the three-dimensional divisor on two-dimensional data would lower the estimate, so that mistake alone cannot explain this excess.</p>",
    "heading": "Worked Example 9 -- Estimating Boltzmann's constant",
    "kind": "example"
   },
   {
    "body": "<p>The diffusive law is a long-time result. At times much shorter than the momentum-relaxation time <i>m/ζ</i>, inertia matters and the particle moves approximately ballistically, giving mean-square displacement proportional to <i>t<sup>2</sup></i>. At long times, many randomizing impacts produce the linear law. At very long times in a finite container, boundaries cause saturation or modified behavior. Hydrodynamic memory, walls, non-Newtonian fluids, active particles, and measurement blur can all change the naive model.</p>",
    "heading": "Time regimes and assumptions",
    "major": true
   },
   {
    "body": "<p>Can one prove diffusion by showing a single wandering trajectory?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> A single path demonstrates irregular motion but not the quantitative law. One needs an ensemble of particles, many time origins, or a sufficiently long stationary record to estimate the mean-square displacement and its uncertainty.</p>"
   },
   {
    "body": "<p>Because <i>R<sub>rms</sub>/t</i> decreases as <i>1/√(t)</i>, one might say the particle slows down. The instantaneous thermal speed does not systematically fall. The ratio is displacement divided by time, not path speed; increasingly many reversals cancel directed progress.</p>",
    "heading": "Misconception repair 4 -- The particle moves more slowly as time passes",
    "kind": "alert"
   },
   {
    "body": "<p>For <i>m=2.0×10<sup>−15</sup> kg</i> and <i>ζ=1.0×10<sup>−8</sup> kg s<sup>−1</sup></i>, the relaxation time is</p><span class=\"fl-display\">t_m=\\frac m{\\zeta}=2.0\\times10^{-7}\\ \\mathrm s</span><p>A camera sampling every millisecond cannot resolve the ballistic regime; it observes only coarse-grained diffusion. This explains why visible tracks have jagged steps rather than smooth inertial arcs.</p>",
    "heading": "Worked Example 10 -- Ballistic-to-diffusive crossover",
    "kind": "example"
   },
   {
    "body": "<p>A practical Brownian experiment records bead centers at fixed frame intervals, removes whole-sample drift, calibrates pixel size, and estimates localization noise. In two-dimensional imaging, the long-time law is <i>mean(Δ r<sub>2D</sub><sup>2</sup>)=4DΔ t</i>. The intercept can be nonzero because two independently noisy position measurements contribute localization variance. Correlated camera blur can depress the short-lag slope. Fit only a range where the motion is diffusive, the track has not encountered boundaries, and enough statistically independent displacements remain.</p><p>Historical determinations combined measured diffusion or displacement with a drag response. Since the gas constant <i>R</i> was known macroscopically and <i>R=N<sub>A</sub>k</i>, a microscopic estimate of <i>k</i> supplied Avogadro's number. The argument converted visible random motion into evidence for molecular discreteness.</p>",
    "heading": "Experimental design",
    "major": true
   },
   {
    "body": "<p>Why measure drag with a steady force instead of trying to model every molecular collision?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> The steady response determines the effective dissipation directly. Equilibrium then links that measurable dissipation to fluctuation strength. The approach remains useful even when microscopic fluid forces are too complicated to calculate exactly.</p>"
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
    "body": "<p>The chapter can be read as one sequence. Equipartition predicts fluctuations in any classical quadratic coordinate. A damped coordinate must be driven by its environment to remain at temperature <i>T</i>. A radiating oscillator is a damped coordinate, so equilibrium with cavity radiation fixes the field spectrum. Classical equipartition applied to every field mode fails at high frequency, revealing quantization. Returning to a massive particle, the same balance between random drive and drag fixes the Brownian diffusion rate.</p><p>The recurring method is detailed balance plus a calibrated response. One rarely calculates every kick. Instead, one measures or derives how the system dissipates energy under a controlled perturbation, then uses equilibrium to infer the size of spontaneous fluctuations. This strategy is more general than any one mechanical or electrical example.</p>",
    "heading": "One architecture behind four topics",
    "major": true
   },
   {
    "body": "<ul><li>1 <b>Zero mean implies no motion.</b> It does not; variance carries the fluctuation information.</li><li>2 <b>A heavy particle has less translational energy.</b> It has smaller speed at the same classical mean energy.</li><li>3 <b>Noise is merely defective instrumentation.</b> Thermal noise remains in an ideal equilibrium instrument.</li><li>4 <b>A damping element can be noiseless at finite temperature.</b> That would contradict equilibrium for a coupled degree of freedom.</li><li>5 <b>Rayleigh-Jeans fails only because of an incorrect prefactor.</b> Its divergent high-frequency dependence is the fundamental failure.</li><li>6 <b>Planck's law deletes high-frequency modes.</b> It suppresses their thermal occupation.</li><li>7 <b>Mean displacement measures diffusion.</b> For an unbiased walk it is zero; mean-square displacement is the useful statistic.</li><li>8 <b>Root-mean-square displacement is total path length.</b> Reversals make path length grow much faster.</li><li>9 <b>The diffusive law applies at arbitrarily short times.</b> Inertia produces a ballistic regime first.</li><li>10 <b>One tracked path determines an exact diffusion constant.</b> Finite data require uncertainty analysis and controls.</li></ul>",
    "heading": "Misconception inventory",
    "kind": "alert"
   },
   {
    "heading": "Mastery workshops",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p><b>Problem.</b> A bead spends equal fractions of the observed time at four measured positions <span class=\"fl-inline\">-3,-1,1,3</span> in micrometers. Find the mean, mean square and standard deviation. Can the mean alone establish that the bead is at rest?</p><p><b>Solution.</b> Opposite readings cancel in the signed average, so <span class=\"fl-inline\">\\langle x\\rangle=0</span>. Squaring first gives four positive contributions,</p><span class=\"fl-display\">\\langle x^2\\rangle=\\frac{9+1+1+9}{4}\\,\\mathrm{\\mu m^2}</span><span class=\"fl-display\">=5\\,\\mathrm{\\mu m^2}.</span><p>The standard deviation is <span class=\"fl-inline\">\\sqrt{\\langle x^2\\rangle-\\langle x\\rangle^2}=\\sqrt5\\,\\mathrm{\\mu m}</span>. The bead samples a range of positions even with a zero mean. A drifting center would require a separate estimate of the motion of that center.</p>",
    "heading": "Worked example 1 - Mean versus variance",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Moving the origin",
    "kind": "check",
    "body": "<p>The same readings are reported as <span class=\"fl-inline\">x'=x+2\\,\\mathrm{\\mu m}</span>. Which of the three statistics change?</p>",
    "answer": "<p>The mean becomes <span class=\"fl-inline\">2\\,\\mathrm{\\mu m}</span> and the mean square becomes <span class=\"fl-inline\">9\\,\\mathrm{\\mu m^2}</span>. Subtracting the squared mean restores the variance <span class=\"fl-inline\">9-4=5</span> in square micrometers, so the standard deviation stays fixed.</p>"
   },
   {
    "body": "<p><b>Problem.</b> Two freely translating tracers equilibrate with the same classical bath. One has mass <span class=\"fl-inline\">m</span> and one has mass <span class=\"fl-inline\">4m</span>. A detector reports an rms speed of <span class=\"fl-inline\">60\\,\\mathrm{\\mu m/s}</span> along one axis for the lighter tracer. What should it report for the heavier one?</p><p><b>Solution.</b> Each independent velocity component has a mean kinetic energy <span class=\"fl-inline\">kT/2</span>. Comparing the same component in the two tracers,</p><span class=\"fl-display\">m\\langle v_1^2\\rangle=4m\\langle v_2^2\\rangle=kT.</span><p>The heavier particle has a quarter of the velocity variance, hence half the rms speed, <span class=\"fl-inline\">30\\,\\mathrm{\\mu m/s}</span>. A detector must resolve velocity fluctuations on the relaxation time scale to test this prediction directly.</p>",
    "heading": "Worked example 2 - Mass scaling under equipartition",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Making a tracer heavier",
    "kind": "check",
    "body": "<p>Replace the original tracer by one of mass <span class=\"fl-inline\">9m</span>. What should the same fast detector measure, and how does the mean energy change?</p>",
    "answer": "<p>The rms speed scales as <span class=\"fl-inline\">m^{-1/2}</span>, so the detector should read <span class=\"fl-inline\">60/3=20\\,\\mathrm{\\mu m/s}</span>. Squaring that speed cancels the ninefold mass increase in the kinetic energy.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A mirror in a classical thermal bath has rms angular fluctuations of <span class=\"fl-inline\">8.0\\,\\mathrm{\\mu rad}</span>. The suspension is changed, raising its natural angular frequency by a factor of <span class=\"fl-inline\">1.5</span> at unchanged moment of inertia and temperature. Predict the new width of the angle histogram.</p><p><b>Solution.</b> The restoring potential near equilibrium is <span class=\"fl-inline\">I\\omega_0^2\\theta^2/2</span>. Its thermal average fixes the angular variance,</p><span class=\"fl-display\">\\langle\\theta^2\\rangle=\\frac{kT}{I\\omega_0^2}.</span><p>The new stiffness is <span class=\"fl-inline\">1.5^2</span> times the old value, so the rms angle is <span class=\"fl-inline\">8.0/1.5\\simeq5.3\\,\\mathrm{\\mu rad}</span>. Changing only the damping can redistribute noise across frequencies while preserving this full equilibrium variance. Large nonlinear deflections would require a different potential.</p>",
    "heading": "Worked example 3 - Torsional stiffness",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Stiffness or damping",
    "kind": "check",
    "body": "<p>Starting again at <span class=\"fl-inline\">8.0\\,\\mathrm{\\mu rad}</span>, double the torsional stiffness itself. What happens to the variance and rms angle?</p>",
    "answer": "<p>The variance halves from <span class=\"fl-inline\">64</span> to <span class=\"fl-inline\">32\\,\\mathrm{(\\mu rad)^2}</span>. The rms angle falls by <span class=\"fl-inline\">1/\\sqrt2</span>, reaching about <span class=\"fl-inline\">5.7\\,\\mathrm{\\mu rad}</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A source has one-sided voltage noise of <span class=\"fl-inline\">3\\,\\mathrm{nV}/\\sqrt{\\mathrm{Hz}}</span> in amplitude. A filter has voltage gain two over a <span class=\"fl-inline\">400\\,\\mathrm{Hz}</span> band and zero elsewhere. Find the output variance and rms voltage.</p><p><b>Solution.</b> Square the amplitude density to get <span class=\"fl-inline\">S_V=9\\,\\mathrm{nV^2/Hz}</span>. The filter multiplies voltage by two and the variance density by four. Integrate over the admitted band,</p><span class=\"fl-display\">\\sigma_V^2=\\int_0^\\infty S_V(f)|H(f)|^2\\,df</span><span class=\"fl-display\">=9\\times4\\times400\\,\\mathrm{nV^2}</span><span class=\"fl-display\">=14{,}400\\,\\mathrm{nV^2}.</span><p>The rms voltage is <span class=\"fl-inline\">120\\,\\mathrm{nV}</span>. For colored noise or changing impedance, use the frequency-dependent spectrum and gain in the integral.</p>",
    "heading": "Worked example 4 - Noise bandwidth",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Halving the passband",
    "kind": "check",
    "body": "<p>With the same gain, narrow the passband to <span class=\"fl-inline\">200\\,\\mathrm{Hz}</span>. What does an rms meter read if the input remains white and aliasing is negligible?</p>",
    "answer": "<p>The output variance halves to <span class=\"fl-inline\">7200\\,\\mathrm{nV^2}</span>. The rms reading is <span class=\"fl-inline\">120/\\sqrt2\\simeq84.9\\,\\mathrm{nV}</span>, since independent frequency intervals contribute additively to the variance.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A weakly damped probe resonates at <span class=\"fl-inline\">f_0=20\\,\\mathrm{kHz}</span> with quality factor <span class=\"fl-inline\">Q=1000</span>. Find its full width at half maximum in hertz and the time for stored energy to fall by a factor <span class=\"fl-inline\">e</span> after the drive stops.</p><p><b>Solution.</b> The fractional energy loss per radian is <span class=\"fl-inline\">1/Q</span>. The energy decay rate is therefore <span class=\"fl-inline\">\\gamma=\\omega_0/Q</span>. In the narrow-line approximation this is also the angular-frequency width.</p><span class=\"fl-display\">\\Delta f=\\frac{\\gamma}{2\\pi}=\\frac{f_0}{Q}=20\\,\\mathrm{Hz},</span><span class=\"fl-display\">\\tau_E=\\frac1\\gamma=\\frac{1}{2\\pi\\Delta f}\\simeq7.96\\,\\mathrm{ms}.</span><p>The amplitude decays on twice this time scale because energy is proportional to squared amplitude.</p>",
    "heading": "Worked example 5 - Quality factor and linewidth",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Resolving a spectral feature",
    "kind": "check",
    "body": "<p>The incident intensity changes appreciably on a <span class=\"fl-inline\">5\\,\\mathrm{Hz}</span> scale. Can the probe sample the value at its center directly? What if that scale is <span class=\"fl-inline\">2\\,\\mathrm{kHz}</span>?</p>",
    "answer": "<p>A <span class=\"fl-inline\">20\\,\\mathrm{Hz}</span> line spans several of the narrow features. Integrate the spectrum against the response. For the broader variation the width ratio is <span class=\"fl-inline\">0.01</span>, so using the center value is reasonable if distant wings contribute negligibly.</p>"
   },
   {
    "body": "<p><b>Central claim.</b> A resonance grows taller as it narrows while its integrated response has a controlled damping dependence. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>∫ dx/(x<sup>2</sup>+a<sup>2</sup>)=π/a</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Shift frequency to the resonance center and use the standard inverse-tangent integral. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Scale the half-width by two and verify the area scales inversely when the numerator is unchanged. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> A frequency-dependent numerator or overlapping resonances prevents treating the line as an isolated Lorentzian. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 6 -- Lorentzian area",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> The classical ultraviolet failure combines growing electromagnetic mode density with constant energy per mode. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>I<sub>RJ</sub></i> grows as <i>ω<sup>2</sup>kT</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Count wave-vector states in a spherical shell and multiply by the equipartition energy. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Integrate the high-frequency power law to a cutoff and show the result grows without bound as the cutoff is raised. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> The argument is classical; quantum occupation changes the energy assigned to high-frequency modes. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 7 -- Mode counting",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Equally spaced quantum levels with Boltzmann weights form a geometric distribution. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>Z=1/(1-</i><span class=\"fl-inline\">e^{-\\hbar\\omega/(kT)}</span><i>)</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Factor each level weight into a power of a number between zero and one and normalize the infinite series. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Differentiate the sum to recover the weighted sum of level number. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Unequal spacing, degeneracy, or interactions require a different partition sum. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 8 -- Geometric partition sum",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Planck's oscillator energy approaches equipartition when the level spacing is small compared with thermal energy. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>e<sup>y</sup>-1 ≈ y</i> for <i>y&lt;&lt;1</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Expand the exponential and cancel the energy spacing in numerator and denominator. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Evaluate the exact ratio at <i>y=0.01</i> and confirm it is close to one. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> At <i>y</i> near or above unity, higher expansion terms matter and the classical approximation overestimates energy. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 9 -- Classical limit",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> High-frequency oscillator excitations are exponentially suppressed in equilibrium. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>mean(E) ≈</i> ℏ<i>ω </i><span class=\"fl-inline\">e^{-\\hbar\\omega/(kT)}</span>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> When the exponential is large, subtracting one is negligible. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Raise frequency by an amount that increases the exponent by one and verify an approximate factor <i>e<sup>−1</sup></i> suppression apart from the prefactor. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> A pumped or otherwise nonthermal mode need not follow the Boltzmann distribution. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 10 -- Quantum freeze-out",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> A peak location depends on whether spectral density is plotted per unit frequency, angular frequency, or wavelength. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>I<sub>λ</sub> dλ=I<sub>ω</sub> |dω|</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Probability or energy in a bin is invariant, but density acquires the Jacobian of the variable change. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Transform <i>ω=2π c/λ</i> and retain the absolute derivative. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Comparing peak positions without converting the density convention produces a false contradiction. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 11 -- Spectral-variable conversion",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Independent isotropic steps add in mean square because cross terms average to zero. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>mean(</i><b><i>L</i></b><i><sub>i</sub>·</i> <b><i>L</i></b><i><sub>j</sub>)=0</i> for <i>i≠ j</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Condition on the earlier step; the later step has zero conditional mean direction. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Introduce directional persistence and observe that positive cross correlations increase displacement. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Correlated steps, drift, or confinement change the simple linear coefficient. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 12 -- Random-walk cross terms",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Typical displacement of an unbiased walk grows as the square root of elapsed time. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>R<sub>rms</sub>~√(2dDt)</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Take the square root only after ensemble-averaging the squared displacement. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Increase time by a factor of four and predict a factor of two in root-mean-square distance. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Ballistic motion, directed drift, and anomalous diffusion can produce different powers of time. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 13 -- Square-root progress",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> A steady-force experiment measures the effective mechanical drag without resolving molecular impacts. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>ζ=F/v<sub>drift</sub></i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Wait until acceleration has decayed, then balance applied force with velocity-proportional drag. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Repeat at two small forces and verify a linear force-speed graph through the origin. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Nonlinear drag, wall effects, heating, or fluid memory make the coefficient condition dependent. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 14 -- Drag calibration",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> At equilibrium, diffusion strength is fixed by mobility and temperature. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>D=bkT=kT/ζ</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Balance the density flux produced by a weak force with diffusion in the Boltzmann equilibrium profile. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Check units: speed per force times energy gives area per time. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> The simple scalar form assumes isothermal equilibrium and linear response; tensors or nonequilibrium baths require care. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 15 -- Einstein relation",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Each independent Cartesian coordinate contributes <i>2Dt</i> to mean-square displacement. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>mean(R<sup>2</sup>)=2dDt</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Add the coordinate variances because cross-coordinate averages vanish by isotropy. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Use slopes two, four, and six times <i>D</i> in one, two, and three dimensions. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Anisotropic media replace one scalar coefficient by direction-dependent diffusion coefficients. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 16 -- Dimensionality of displacement",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> At very short times a particle remembers velocity and mean-square displacement grows quadratically. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>mean(x<sup>2</sup>) ≈ mean(v<sub>x</sub><sup>2</sup>) t<sup>2</sup></i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Before drag randomizes velocity, approximate displacement by initial velocity times time. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Compare the sampling interval with the momentum relaxation time <i>m/ζ</i>. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> The crossover form changes with hydrodynamic memory, but the purely diffusive formula still cannot be extrapolated to zero time. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 17 -- Ballistic crossover",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Noisy position measurements can add a nonzero intercept to a mean-square displacement plot. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>MSD<sub>meas</sub> ≈ 2dDt+2dσ<sub>x</sub><sup>2</sup></i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> A displacement subtracts two independently noisy positions, so their variances add. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Track an immobilized bead to estimate the measurement contribution. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Motion blur and correlated localization errors alter both intercept and short-lag slope. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 18 -- Localization-error intercept",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 19,
  "groups": [
   {
    "body": "<ul><li>Classical equipartition assigns <i>½ kT</i> to each independent quadratic energy term.</li><li>A torsional oscillator has <i>mean(θ<sup>2</sup>)=kT/(Iω<sub>0</sub><sup>2</sup>)</i>.</li><li>A resonant electrical mode has thermal current and voltage fluctuations fixed by stored energy.</li><li>Dissipation and equilibrium fluctuations arise from the same environmental coupling.</li><li>Balancing a charged oscillator's radiation loss and resonant absorption gives the classical Rayleigh-Jeans spectrum.</li><li>The classical spectrum diverges because mode density grows while every mode is assigned <i>kT</i>.</li><li>Quantized oscillator levels with Boltzmann weights give <i>mean(E)=</i>ℏ<i>ω/(</i><span class=\"fl-inline\">e^{\\hbar\\omega/(kT)}</span><i>-1)</i>.</li><li>Substituting that mean energy produces Planck's finite blackbody spectrum.</li><li>Independent random steps give <i>mean(R<sub>N</sub><sup>2</sup>)=NL<sup>2</sup></i>.</li><li>Brownian diffusion obeys <i>D=kT/ζ</i>, <i>mean(x<sup>2</sup>)=2Dt</i>, and <i>mean(R<sup>2</sup>)=6Dt</i>.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">\\frac12 m\\langle v_x^2\\rangle=\\frac12 kT,\\quad \\langle\\theta ^2\\rangle=\\frac{kT}{I\\omega_0 ^2}</span><span class=\"fl-display\">\\gamma =\\frac{\\omega_0 }Q,\\quad  P_{\\mathrm{emit}}=\\gamma  W</span><span class=\"fl-display\">I_{\\mathrm{RJ}}(\\omega )=\\frac{\\omega ^2kT}{\\pi^2c^2}</span><span class=\"fl-display\">\\langle E\\rangle=\\frac{\\hbar \\omega }{e^{\\hbar \\omega /kT}-1}</span><span class=\"fl-display\">I(\\omega )=\\frac{\\hbar \\omega ^3}{\\pi^2c^2(e^{\\hbar \\omega /kT}-1)}</span><span class=\"fl-display\">\\langle R_N^2\\rangle=NL^2,\\quad  D=\\frac{kT}{\\zeta},\\quad \\langle R^2\\rangle=6Dt</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<ul><li><b>Brownian motion:</b> Irregular motion of a mesoscopic particle caused by thermal molecular impacts.</li><li><b>Equipartition:</b> Classical allocation of mean energy <i>½ kT</i> to each independent quadratic term.</li><li><b>Variance:</b> Mean squared deviation; it can be positive even when the mean is zero.</li><li><b>Quality factor</b> <i>Q</i><b>:</b> Ratio measuring energy stored relative to energy lost per radian of oscillation.</li><li><b>Damping rate</b> <i>γ</i><b>:</b> Rate at which oscillator energy decays in the weak-damping model.</li><li><b>Johnson noise:</b> Thermal electrical fluctuations associated with resistance.</li><li><b>Spectral density:</b> Distribution of variance, energy, or power over frequency under a declared convention.</li><li><b>Blackbody:</b> Ideal equilibrium absorber and emitter.</li><li><b>Rayleigh-Jeans law:</b> Classical low-frequency blackbody spectrum obtained from equipartition.</li><li><b>Ultraviolet catastrophe:</b> Divergent high-frequency energy predicted by classical equipartition.</li><li><b>Quantum:</b> Discrete energy amount; for an oscillator the spacing is ℏ<i>ω</i>.</li><li><b>Boltzmann factor:</b> Relative equilibrium weight <i>e<sup>−E/kT</sup></i>.</li><li><b>Planck spectrum:</b> Quantum blackbody distribution with exponential high-frequency suppression.</li><li><b>Random walk:</b> Sum of successive random displacements.</li><li><b>Mean-square displacement:</b> Ensemble average of squared displacement from a reference time.</li><li><b>Drag coefficient</b> <i>ζ</i><b>:</b> Proportionality between slow velocity and opposing drag force.</li><li><b>Mobility (b):</b> Steady drift speed per applied force, equal to <i>1/ζ</i> here.</li><li><b>Diffusion coefficient</b> <i>D</i><b>:</b> Proportionality relating mean-square growth or concentration flux to gradients.</li><li><b>Ballistic regime:</b> Short-time interval in which velocity memory makes displacement grow approximately linearly with time.</li><li><b>Diffusive regime:</b> Long-time interval in which mean-square displacement grows linearly with time.</li></ul>",
    "heading": "Glossary"
   }
  ]
 }
]);
