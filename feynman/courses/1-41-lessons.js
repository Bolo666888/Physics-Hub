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
    "body": "<p><b>Problem.</b> A bead of effective mass <span class=\"fl-inline\">2.0\\times10^{-15}\\,\\mathrm{kg}</span> is in equilibrium with water at <span class=\"fl-inline\">300\\,\\mathrm K</span>. Estimate its instantaneous rms velocity along a single axis.</p><p><b>Solution.</b> The liquid has no mean flow, so the signed velocity has mean zero. The kinetic energy in this component has average <span class=\"fl-inline\">kT/2</span>. Equating it to <span class=\"fl-inline\">m\\langle v_x^2\\rangle/2</span> and taking a square root gives</p><span class=\"fl-display\">v_{x,\\mathrm{rms}}=\\sqrt{\\frac{kT}m}=\\sqrt{\\frac{(1.380649\\times10^{-23})(300)}{2.0\\times10^{-15}}}=1.44\\times10^{-3}\\ \\mathrm{m\\,s^{-1}}</span><p>This millimeter-per-second scale describes instantaneous motion. Rapid reversals can cancel over a camera exposure, giving a much smaller apparent speed.</p>",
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
    "answer": "<p>No. Consider a particle equally likely to have velocity <span class=\"fl-inline\">+u</span> or <span class=\"fl-inline\">-u</span> along the axis. Then <span class=\"fl-inline\">\\langle v_x\\rangle=0</span> and <span class=\"fl-inline\">\\langle v_x^2\\rangle=u^2</span>. In classical thermal equilibrium the same distinction gives</p><span class=\"fl-display\">\\tfrac12 m\\langle v_x^2\\rangle=\\tfrac12 kT</span><p>even in the absence of directed motion.</p>"
   },
   {
    "body": "<p>A suspended bead can wander far from its starting point under many random impacts. A mirror suspended by a fiber also feels fluctuating torques. What changes when its suspension pulls it back toward a preferred angle?</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-41T-07-12.webp\" alt=\"Molecular impacts drive an irregular suspended-particle trajectory\"></button><figcaption>A tracked particle has no preferred direction, but the cloud of positions widens predictably with elapsed time.</figcaption></figure><p>Let <span class=\"fl-inline\">I</span> be the mirror’s moment of inertia and <span class=\"fl-inline\">\\kappa</span> the restoring torque per radian. At small angles <span class=\"fl-inline\">\\omega_0^2=\\kappa/I</span>, so the kinetic and potential energies are</p><span class=\"fl-display\">K=\\frac12 I\\dot\\theta^2,\\quad  U=\\frac12 I\\omega_0 ^2\\theta ^2</span><p>At classical equilibrium each quadratic term contributes <span class=\"fl-inline\">kT/2</span> on average. The restoring term sets a finite spread of angles about equilibrium,</p><span class=\"fl-display\">\\langle\\theta ^2\\rangle=\\frac{kT}{I\\omega_0 ^2}</span><p>Equivalently, <span class=\"fl-inline\">\\langle\\theta^2\\rangle=kT/\\kappa</span>. Cooling or increasing the stiffness narrows the distribution. Increasing inertia at fixed stiffness lowers the natural frequency and leaves the equilibrium angular variance unchanged. The angular velocity variance <span class=\"fl-inline\">kT/I</span> does decrease.</p><p>An ideal readout can remove measurement error while the mechanical coordinate still fluctuates. Sensitivity to an applied torque and the response bandwidth also depend on the suspension.</p>",
    "heading": "A torsional mirror and its noise floor",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find the rms angular noise for <span class=\"fl-inline\">I=3.0\\times10^{-12}\\,\\mathrm{kg\\,m^2}</span>, <span class=\"fl-inline\">f_0=5.0\\,\\mathrm{Hz}</span> and <span class=\"fl-inline\">T=300\\,\\mathrm K</span>. Compare doubling <span class=\"fl-inline\">f_0</span> at fixed inertia with cooling to <span class=\"fl-inline\">75\\,\\mathrm K</span> at fixed stiffness.</p><p><b>Solution.</b> Convert cycles per second to angular frequency, <span class=\"fl-inline\">\\omega_0=2\\pi f_0\\simeq31.4\\,\\mathrm{rad/s}</span>. The angular spring constant is <span class=\"fl-inline\">I\\omega_0^2\\simeq2.96\\times10^{-9}\\,\\mathrm{N\\,m/rad}</span>. Equipartition gives</p><span class=\"fl-display\">\\theta _{\\mathrm{rms}}=\\sqrt{\\frac{kT}{I\\omega_0 ^2}}=1.18\\times10^{-6}\\ \\mathrm{rad}</span><p>With inertia fixed, doubling frequency quadruples the stiffness. Cooling to <span class=\"fl-inline\">75\\,\\mathrm K</span> quarters the thermal energy. Either change alone divides the angular variance by four and reduces the rms angle to about <span class=\"fl-inline\">5.9\\times10^{-7}\\,\\mathrm{rad}</span>.</p>",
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
    "body": "<p><b>Problem.</b> An idealized resonant mode has inductance <span class=\"fl-inline\">L=10.0\\,\\mathrm{mH}</span> and temperature <span class=\"fl-inline\">300\\,\\mathrm K</span>. Find the equilibrium current variance and the rms current.</p><p><b>Solution.</b> The mean current vanishes. The average inductive energy is <span class=\"fl-inline\">kT/2</span>, so with <span class=\"fl-inline\">L=0.0100\\,\\mathrm H</span> the variance is</p><span class=\"fl-display\">\\langle I^2\\rangle=\\frac{kT}{L}\\simeq4.14\\times10^{-19}\\,\\mathrm{A^2}.</span><p>Taking its square root converts a result in amperes squared to an rms current in amperes.</p><span class=\"fl-display\">I_{\\mathrm{rms}}=\\sqrt{\\frac{kT}L}=6.44\\times10^{-10}\\ \\mathrm A</span><p>This describes one equilibrated mode. A meter with a finite bandwidth measures the part of its noise transmitted by the circuit and can also pick up other modes.</p>",
    "heading": "Worked Example 3 -- Inductor current variance",
    "kind": "example"
   },
   {
    "heading": "Self-check · A heavier mirror on the same fiber",
    "kind": "check",
    "body": "<p>A mirror’s moment of inertia is multiplied by four. Its fiber and temperature are unchanged. How do the natural frequency, rms angle and rms angular velocity change?</p>",
    "answer": "<p>With <span class=\"fl-inline\">\\kappa</span> fixed, <span class=\"fl-inline\">\\omega_0=\\sqrt{\\kappa/I}</span> halves. The rms angle <span class=\"fl-inline\">\\sqrt{kT/\\kappa}</span> stays fixed, while the rms angular velocity <span class=\"fl-inline\">\\sqrt{kT/I}</span> halves. The mirror moves more slowly through the same range of typical angles.</p>"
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
    "body": "<p>A wave of angular frequency <span class=\"fl-inline\">\\omega</span> scatters most strongly near the oscillator’s natural frequency <span class=\"fl-inline\">\\omega_0</span>. In the classical charged-oscillator model the cross section is</p><span class=\"fl-display\">\\sigma _s(\\omega )=\\frac{8\\pi r_0^2}3\\frac{\\omega ^4}{(\\omega ^2-\\omega_0 ^2)^2+\\gamma ^2\\omega ^2}</span><p>Here <span class=\"fl-inline\">r_0=q^2/(4\\pi\\epsilon_0mc^2)</span> in SI units. For the electron this is the classical electron radius introduced in Chapter 32. At a narrow resonance, write <span class=\"fl-inline\">\\delta=\\omega-\\omega_0</span> and factor the difference of squares.</p><span class=\"fl-display\">\\omega ^2-\\omega_0 ^2\\approx 2\\omega_0 (\\omega -\\omega_0 )</span><p>Keep <span class=\"fl-inline\">\\delta</span> in the rapidly varying term and put <span class=\"fl-inline\">\\omega=\\omega_0</span> in the other factors. Dividing numerator and denominator by <span class=\"fl-inline\">4\\omega_0^2</span> yields</p><span class=\"fl-display\">\\sigma_s(\\omega)\\simeq\\frac{2\\pi r_0^2}{3}\\frac{\\omega_0^2}{\\delta^2+(\\gamma/2)^2}.</span><p>The half-height points have <span class=\"fl-inline\">|\\delta|=\\gamma/2</span>. If the incident spectrum changes little across the line and the nonresonant background is negligible, replace <span class=\"fl-inline\">I(\\omega)</span> by <span class=\"fl-inline\">I(\\omega_0)</span> in the resonant contribution. The remaining Lorentzian integral is</p><span class=\"fl-display\">\\int_{-\\infty}^\\infty\\frac{d\\omega }{(\\omega -\\omega_0 )^2+(\\gamma /2)^2}=\\frac{2\\pi}{\\gamma }</span><p>Extending the lower limit is justified for this narrow profile when <span class=\"fl-inline\">\\omega_0\\gg\\gamma</span>. Multiplying by the numerator gives the line area</p><span class=\"fl-display\">\\mathcal A\\simeq\\frac{4\\pi^2 r_0^2\\omega_0^2}{3\\gamma}.</span><p>The received resonant power is then <span class=\"fl-inline\">I(\\omega_0)\\mathcal A</span>. This local approximation says nothing about the spectrum far from the line.</p>",
    "heading": "Resonant scattering as a spectral probe",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An oscillator has <span class=\"fl-inline\">f_0=1.00\\,\\mathrm{GHz}</span> and <span class=\"fl-inline\">Q=10^6</span>. Find its linewidth in hertz. Can it sample a thermal spectrum varying over megahertz scales?</p><p><b>Solution.</b> The angular linewidth is <span class=\"fl-inline\">\\gamma=\\omega_0/Q</span>. Divide both sides by <span class=\"fl-inline\">2\\pi</span> to convert the two angular frequencies to cycles per second,</p><span class=\"fl-display\">\\Delta f=\\frac{f_0}Q=1.00\\ \\mathrm{kHz}</span><p>Across a single linewidth, the frequency changes by only one thousandth of a megahertz. A smooth spectrum on that larger scale is nearly constant across the resonance, provided no sharp feature lies within the band.</p>",
    "heading": "Worked Example 4 -- Resonance width",
    "kind": "example"
   },
   {
    "body": "<p><b>Where the probe constants go.</b> For a weakly damped oscillator losing energy only to radiation, Chapter 32 gives <span class=\"fl-inline\">Q=3\\lambda_0/(4\\pi r_0)</span>. Use <span class=\"fl-inline\">\\lambda_0=2\\pi c/\\omega_0</span> to obtain</p><span class=\"fl-display\">\\gamma=\\frac{\\omega_0}{Q}=\\frac{2r_0\\omega_0^2}{3c}.</span><p>Use a charge free to oscillate along three axes. It emits mean power <span class=\"fl-inline\">3\\gamma kT</span>. Equate this to the power received from all directions in the lecture’s intensity convention, <span class=\"fl-inline\">I(\\omega_0)\\mathcal A</span>. The resonant area from above gives</p><span class=\"fl-display\">I(\\omega_0)=\\frac{3\\gamma kT}{\\mathcal A}</span><span class=\"fl-display\">\\simeq\\frac{9\\gamma^2 kT}{4\\pi^2r_0^2\\omega_0^2}.</span><p>Inserting the radiative rate cancels <span class=\"fl-inline\">r_0^2</span>. Varying the resonance frequency then samples the classical Rayleigh–Jeans spectrum,</p><span class=\"fl-display\">I_{\\mathrm{RJ}}(\\omega )=\\frac{\\omega ^2kT}{\\pi^2c^2}</span><p>The factor <span class=\"fl-inline\">\\omega^2</span> counts electromagnetic modes in a frequency interval. Each classical mode contributes <span class=\"fl-inline\">kT</span>. Integrating to an upper limit <span class=\"fl-inline\">\\Omega</span> gives <span class=\"fl-inline\">kT\\Omega^3/(3\\pi^2c^2)</span>, so</p><span class=\"fl-display\">\\int_0^\\infty I_{\\mathrm{RJ}}(\\omega )\\,d\\omega \\quad \\text{diverges}</span><p>This divergence is the ultraviolet catastrophe. The next section changes the thermal energy per high-frequency mode to account for the cost of exciting it.</p>",
    "heading": "Classical cavity spectrum and ultraviolet catastrophe",
    "major": true
   },
   {
    "body": "<p>Why does changing the electron's charge not cure the ultraviolet catastrophe?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>At fixed mass and resonance frequency, the classical radius <span class=\"fl-inline\">r_0</span> and the radiative damping rate <span class=\"fl-inline\">\\gamma</span> both scale as <span class=\"fl-inline\">q^2</span>. The emitted power and the integrated resonance area therefore scale together,</p><span class=\"fl-display\">P_{\\rm emit}\\propto\\gamma\\propto q^2,\\qquad \\mathcal A\\propto\\frac{r_0^2}{\\gamma}\\propto q^2.</span><p>Halving a nonzero charge divides both by four. Their ratio, which determines the equilibrium intensity in this model, still grows as <span class=\"fl-inline\">\\omega_0^2 kT</span>. Weaker coupling slows equilibration and leaves the high-frequency divergence intact.</p>"
   },
   {
    "body": "<p>A blackbody is an ideal absorber and equilibrium emitter. Its spectrum depends on temperature, not on the visible color of a painted surface. A cavity with a small hole approximates a blackbody because incoming radiation is unlikely to escape without many absorptions, and radiation leaving the hole samples the cavity field.</p>",
    "heading": "Misconception repair 2 -- Blackbody means black-colored radiation",
    "kind": "alert"
   },
   {
    "heading": "Self-check · Using a single oscillator axis",
    "kind": "check",
    "body": "<p>An oscillator is constrained to one axis in isotropic, unpolarized cavity radiation. How should the received power be changed if the mean emitted power falls from <span class=\"fl-inline\">3\\gamma kT</span> to <span class=\"fl-inline\">\\gamma kT</span>?</p>",
    "answer": "<p>Only the field component along that axis drives the oscillator. Isotropy gives each axis one third of the mean squared field, so the received power is <span class=\"fl-inline\">I(\\omega_0)\\mathcal A/3</span>. Both sides of the balance shrink by three and the inferred spectrum stays the same.</p>"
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
    "body": "<p><b>Problem.</b> A mode has <span class=\"fl-inline\">\\hbar\\omega/(kT)=2.00</span>. Find the ratio of neighboring populations and the mean energy above the ground state. How close is the mode to classical equipartition?</p><p><b>Solution.</b> The levels are equally spaced, so dividing successive Boltzmann weights cancels their common normalization and retains just the energy gap.</p><span class=\"fl-display\">\\frac{p_{n+1}}{p_n}=e^{-2}=0.1353</span><p>There are many possible excitations. Summing their weights gives a mean occupation <span class=\"fl-inline\">x/(1-x)</span> with <span class=\"fl-inline\">x=e^{-2}</span>. Multiply by the energy per quantum,</p><span class=\"fl-display\">\\langle E\\rangle=\\frac{\\hbar \\omega }{e^2-1}=0.1565\\hbar \\omega =0.313\\,kT</span><p>Only about 31 percent of the classical <span class=\"fl-inline\">kT</span> is stored as thermal energy. The mean occupation exceeds the adjacent-level ratio because some systems carry more than one quantum.</p>",
    "heading": "Worked Example 5 -- Occupation ratio",
    "kind": "example"
   },
   {
    "body": "<p>Use the ratio <span class=\"fl-inline\">y=\\hbar\\omega/(kT)</span> to compare the cost of one excitation with the thermal energy. At <span class=\"fl-inline\">y\\ll1</span>, expand <span class=\"fl-inline\">e^y-1=y+y^2/2+\\cdots</span>. Retaining the first term gives</p><span class=\"fl-display\">\\langle E\\rangle\\approx \\frac{\\hbar \\omega }y=kT</span><p>The small spacing allows many excited levels to contribute. At the other extreme, <span class=\"fl-inline\">y\\gg1</span>, the term one is negligible compared with <span class=\"fl-inline\">e^y</span>, so</p><span class=\"fl-display\">\\langle E\\rangle\\approx \\hbar \\omega  e^{-y}</span><p>This is the energy of one quantum times the approximate probability of that first excitation. Reaching a second level above the ground state costs another factor <span class=\"fl-inline\">e^{-y}</span>.</p>",
    "heading": "Classical and quantum limits",
    "major": true
   },
   {
    "body": "<p>If temperature doubles while frequency also doubles, does the degree of quantum freeze-out change?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>No. The ratio <span class=\"fl-inline\">\\hbar\\omega/(kT)</span> is unchanged. All the normalized populations remain the same, as does the mean number of quanta. Each quantum carries twice the energy, so the mean excitation energy in joules doubles.</p>"
   },
   {
    "body": "<p>The mode count in the Rayleigh–Jeans spectrum is unchanged. Multiply it by the thermal oscillator energy in place of <span class=\"fl-inline\">kT</span> to obtain Planck’s law in the lecture’s convention,</p><span class=\"fl-display\">I(\\omega )=\\frac{\\hbar \\omega ^3}{\\pi^2c^2(e^{\\hbar \\omega /kT}-1)}</span><p>At low frequency the denominator contributes a factor <span class=\"fl-inline\">\\hbar\\omega/(kT)</span> and restores the classical <span class=\"fl-inline\">\\omega^2</span> dependence. At high frequency the exponential suppresses the cubic numerator, making the integrated intensity finite.</p><p><b>Rescaling temperature.</b> Substitute <span class=\"fl-inline\">y=\\hbar\\omega/(kT)</span>. The spectrum per angular frequency is proportional to <span class=\"fl-inline\">T^3 y^3/(e^y-1)</span>. Its peak therefore occurs at a fixed value of <span class=\"fl-inline\">y</span>, which means <span class=\"fl-inline\">\\omega_{\\rm peak}</span> scales with <span class=\"fl-inline\">T</span>. In the integrated spectrum the interval <span class=\"fl-inline\">d\\omega=(kT/\\hbar)\\,dy</span> supplies one more power of temperature,</p><span class=\"fl-display\">\\int_0^\\infty I(\\omega)\\,d\\omega\\ \\propto\\ T^4.</span><p>A wavelength plot has different bin widths. Multiplication by <span class=\"fl-inline\">|d\\omega/d\\lambda|=2\\pi c/\\lambda^2</span> changes the location of the peak in that plot.</p>",
    "heading": "Planck spectrum",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> At <span class=\"fl-inline\">y=\\hbar\\omega/(kT)=0.10</span>, how large is the classical overestimate as a percentage of the quantum mean? Compare with <span class=\"fl-inline\">y=1</span>.</p><p><b>Solution.</b> Divide the mean thermal excitation energy by <span class=\"fl-inline\">kT</span>. The dimensionless ratio is</p><span class=\"fl-display\">\\frac{\\langle E\\rangle}{kT}=\\frac y{e^y-1}=0.9508</span><p>Use the quantum mean as the reference for the fractional error. Keeping the unrounded ratio <span class=\"fl-inline\">r=y/(e^y-1)</span> gives</p><span class=\"fl-display\">\\frac{kT-\\langle E\\rangle}{\\langle E\\rangle}=\\frac1r-1\\simeq5.17\\%.</span><p>At <span class=\"fl-inline\">y=1</span> the ratio falls to <span class=\"fl-inline\">1/(e-1)\\simeq0.582</span>. The classical overestimate then rises to about 72 percent of the quantum value.</p>",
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
   },
   {
    "heading": "Self-check · Heating the cavity",
    "kind": "check",
    "body": "<p>Double the absolute temperature of a large cavity. For the Planck spectrum per angular frequency, by what factors do the peak frequency, peak intensity and integrated intensity change?</p>",
    "answer": "<p>At the peak the dimensionless argument <span class=\"fl-inline\">\\hbar\\omega/(kT)</span> is fixed, so doubling <span class=\"fl-inline\">T</span> doubles <span class=\"fl-inline\">\\omega_{\\rm peak}</span>. At corresponding frequencies the Planck denominator is unchanged. The cubic numerator gives</p><span class=\"fl-display\">I_{2T}(2\\omega)=2^3 I_T(\\omega).</span><p>The peak height increases eightfold. The frequency element also scales, <span class=\"fl-inline\">d(2\\omega)=2\\,d\\omega</span>, so the area under the curve grows by <span class=\"fl-inline\">8\\times2=16</span>.</p>"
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
    "body": "<p><b>Problem.</b> A walker makes <span class=\"fl-inline\">N=36</span> independent isotropic steps of length <span class=\"fl-inline\">L=2.0\\,\\mathrm{\\mu m}</span>. Compare the rms displacement with the total distance walked.</p><p><b>Solution.</b> The mean squared displacement is <span class=\"fl-inline\">NL^2=144\\,\\mathrm{\\mu m^2}</span> because the cross terms have zero mean. Taking the square root gives</p><span class=\"fl-display\">R_{\\mathrm{rms}}=L\\sqrt N=12\\ \\mu\\mathrm m</span><p>Adding all segment lengths gives <span class=\"fl-inline\">NL=72\\,\\mathrm{\\mu m}</span>, six times the rms displacement. For instance, a pair of nearly opposing steps adds almost nothing to the endpoint vector but adds <span class=\"fl-inline\">4.0\\,\\mathrm{\\mu m}</span> to the path.</p>",
    "heading": "Worked Example 7 -- Thirty-six steps",
    "kind": "example"
   },
   {
    "body": "<p>Model one coordinate of the particle by</p><span class=\"fl-display\">m\\ddot x+\\zeta\\dot x=F_{\\mathrm{ext}}+F_{\\mathrm{random}}(t)</span><p>The lecture denotes the drag coefficient by <i>μ</i>; this text uses <i>ζ</i> here to avoid collision with the mobility notation common in later chapters. Under a steady force and after inertial transients decay, the terminal drift speed is</p><span class=\"fl-display\">v_{\\mathrm{drift}}=\\frac{F_{\\mathrm{ext}}}{\\zeta}</span><p>Thus mechanical mobility, defined as speed per force, is <i>b=1/ζ</i>. For a sphere of radius <i>a</i> moving slowly in a Newtonian fluid of viscosity <i>η</i>, the modern Stokes result is <i>ζ=6πη a</i>, provided the continuum, no-slip, and low-Reynolds-number assumptions hold.</p>",
    "heading": "Drag response",
    "major": true
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">x(t)</span> denote the displacement from <span class=\"fl-inline\">x(0)=0</span> for an unforced particle. Assume an equilibrium initial velocity and a random force with negligible memory, so a new impulse has zero mean when conditioned on the position reached so far. Multiply the equation of motion by <span class=\"fl-inline\">x</span> and use</p><span class=\"fl-display\">x\\ddot x=\\frac d{dt}(x\\dot x)-\\dot x^2</span><p>Define <span class=\"fl-inline\">C(t)=\\langle x\\dot x\\rangle</span>. The random-force term averages to zero in this idealization. With <span class=\"fl-inline\">m\\langle\\dot x^2\\rangle=kT</span> the equation becomes</p><span class=\"fl-display\">m\\frac{dC}{dt}+\\zeta C=kT,\\qquad C(0)=0.</span><p>The velocity distribution is stationary, but <span class=\"fl-inline\">C(t)</span> builds up from zero. Solve the first-order equation with <span class=\"fl-inline\">t_m=m/\\zeta</span>,</p><span class=\"fl-display\">C(t)=\\frac{kT}{\\zeta}(1-e^{-t/t_m}).</span><p>Since <span class=\"fl-inline\">d\\langle x^2\\rangle/dt=2C(t)</span>, at times long compared with <span class=\"fl-inline\">t_m</span> the limiting slope is</p><span class=\"fl-display\">\\frac d{dt}\\langle x^2\\rangle=\\frac{2kT}{\\zeta}</span><p>This identifies the diffusion coefficient and relates it to the independently measurable mechanical mobility <span class=\"fl-inline\">b</span>,</p><span class=\"fl-display\">D=\\frac{kT}{\\zeta}=bkT</span><p>The leading long-time growth is <span class=\"fl-inline\">2Dt</span> in one coordinate. Three isotropic coordinates give</p><span class=\"fl-display\">\\langle R^2\\rangle=6Dt=\\frac{6kT}{\\zeta}t</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-41T-17-15.webp\" alt=\"Mean-square displacement grows linearly with elapsed time · time · mean-square displacement · slope = 2D per dimension\"></button><figcaption>Mean-square displacement is linear in time; its slope reveals diffusion even though individual paths remain unpredictable.</figcaption></figure><p><b>What happens during the first few collisions?</b> Integrating <span class=\"fl-inline\">2C(t)</span> before taking the long-time limit gives the exact crossover in the linear model with white noise,</p><span class=\"fl-display\">\\langle x^2\\rangle=2D[t-t_m(1-e^{-t/t_m})].</span><p>At short times the linear terms cancel. Expanding the exponential through second order leaves <span class=\"fl-inline\">Dt^2/t_m=(kT/m)t^2</span>, the ballistic result.</p>",
    "heading": "Deriving the Brownian growth rate",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A bead has drag coefficient <span class=\"fl-inline\">\\zeta=1.0\\times10^{-8}\\,\\mathrm{kg/s}</span> at <span class=\"fl-inline\">T=300\\,\\mathrm K</span>. Find the diffusion coefficient and the rms distance traveled from the start after <span class=\"fl-inline\">10.0\\,\\mathrm s</span> in three dimensions.</p><p><b>Solution.</b> For free diffusion in thermal equilibrium use the mobility <span class=\"fl-inline\">1/\\zeta</span>. Dividing the thermal energy by the drag coefficient gives</p><span class=\"fl-display\">D=\\frac{kT}{\\zeta}=4.14\\times10^{-13}\\ \\mathrm{m^2\\,s^{-1}}</span><p>Over this time each Cartesian coordinate contributes <span class=\"fl-inline\">2Dt</span>. Adding the three variances and using the unrounded diffusion coefficient gives</p><span class=\"fl-display\">R_{\\mathrm{rms}}=\\sqrt{6Dt}=4.99\\ \\mu\\mathrm m</span><p>Doubling the observation time multiplies this distance by <span class=\"fl-inline\">\\sqrt2</span>. A camera recording two coordinates would instead measure an rms projected distance of <span class=\"fl-inline\">\\sqrt{4Dt}\\simeq4.07\\,\\mathrm{\\mu m}</span> at the original lag.</p>",
    "heading": "Worked Example 8 -- Diffusion from drag",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A three-dimensional track gives a mean square displacement slope <span class=\"fl-inline\">s=3.00\\times10^{-12}\\,\\mathrm{m^2/s}</span>. The drag coefficient is <span class=\"fl-inline\">2.00\\times10^{-8}\\,\\mathrm{kg/s}</span> and <span class=\"fl-inline\">T=290\\,\\mathrm K</span>. Infer Boltzmann’s constant and diagnose any discrepancy.</p><p><b>Solution.</b> The three-dimensional slope is <span class=\"fl-inline\">6D</span>, so the measured <span class=\"fl-inline\">D</span> is <span class=\"fl-inline\">5.00\\times10^{-13}\\,\\mathrm{m^2/s}</span>. Substituting into <span class=\"fl-inline\">k=D\\zeta/T</span> gives</p><span class=\"fl-display\">k_{\\mathrm{est}}=\\frac{\\zeta}{6T}\\frac{d\\langle R^2\\rangle}{dt}=3.45\\times10^{-23}\\ \\mathrm{J\\,K^{-1}}</span><p>Compared with <span class=\"fl-inline\">1.380649\\times10^{-23}\\,\\mathrm{J/K}</span> this estimate is high by a factor of about <span class=\"fl-inline\">2.5</span>. A length calibration too large by <span class=\"fl-inline\">\\sqrt{2.5}\\simeq1.58</span> could explain the discrepancy because displacement is squared. Check the pixel scale against a known length and measure the drag independently.</p><p>A planar camera measures <span class=\"fl-inline\">4D</span> as the slope. Dividing a planar slope by six would bias the estimate downward, so that mistake alone cannot explain this excess.</p>",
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
    "body": "<p><b>Problem.</b> A camera samples a bead every millisecond. Can it resolve the inertial regime if <span class=\"fl-inline\">m=2.0\\times10^{-15}\\,\\mathrm{kg}</span> and <span class=\"fl-inline\">\\zeta=1.0\\times10^{-8}\\,\\mathrm{kg/s}</span>?</p><p><b>Solution.</b> The initial velocity relaxes exponentially under linear drag. Its characteristic time is</p><span class=\"fl-display\">t_m=\\frac m{\\zeta}=2.0\\times10^{-7}\\ \\mathrm s</span><p>The interval between frames is <span class=\"fl-inline\">5000t_m</span>. In the crossover formula the fractional correction to <span class=\"fl-inline\">2Dt</span> is <span class=\"fl-inline\">(t_m/t)(1-e^{-t/t_m})</span>, about <span class=\"fl-inline\">0.0002</span> at this lag. A video with this sampling interval misses the initial ballistic motion.</p>",
    "heading": "Worked Example 10 -- Ballistic-to-diffusive crossover",
    "kind": "example"
   },
   {
    "body": "<p>Record bead centers at fixed frame intervals, calibrate the pixel size and remove common drift. For a planar camera and free isotropic diffusion, the ideal long-time law for a lag <span class=\"fl-inline\">\\Delta t</span> is</p><span class=\"fl-display\">\\langle|\\Delta\\mathbf r_{\\parallel}|^2\\rangle=4D\\Delta t.</span><p>If each fitted coordinate has independent errors of variance <span class=\"fl-inline\">\\sigma^2</span> in distinct frames, subtracting two positions adds <span class=\"fl-inline\">2\\sigma^2</span> per axis. The planar plot then has an extrapolated intercept <span class=\"fl-inline\">4\\sigma^2</span>. Estimate it using an immobilized bead with the same brightness and exposure.</p><p>Exposure blur can change the short-lag slope. Fit a range after inertial motion and blur have become negligible, before confinement matters and with enough independent increments to estimate uncertainty.</p><p>A drag measurement gives <span class=\"fl-inline\">k=D\\zeta/T</span>. Combining this microscopic estimate with the molar gas constant <span class=\"fl-inline\">R</span> gives <span class=\"fl-inline\">N_{\\rm A}=R/k</span>. Historically this linked a visible track to the number of molecules in a mole.</p>",
    "heading": "Experimental design",
    "major": true
   },
   {
    "body": "<p>Why measure drag with a steady force instead of trying to model every molecular collision?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> The steady response determines the effective dissipation directly. Equilibrium then links that measurable dissipation to fluctuation strength. The approach remains useful even when microscopic fluid forces are too complicated to calculate exactly.</p>"
   },
   {
    "heading": "Self-check · When is the long-time slope reliable?",
    "kind": "check",
    "body": "<p>In the simple model, at what multiple of <span class=\"fl-inline\">t_m</span> does the instantaneous slope of <span class=\"fl-inline\">\\langle x^2\\rangle</span> reach 99 percent of <span class=\"fl-inline\">2D</span>? Is the mean square itself then 99 percent of <span class=\"fl-inline\">2Dt</span>?</p>",
    "answer": "<p>The slope fraction is <span class=\"fl-inline\">1-e^{-t/t_m}</span>. Setting it to <span class=\"fl-inline\">0.99</span> gives <span class=\"fl-inline\">t=t_m\\ln100\\simeq4.61t_m</span>. At that time the mean square as a fraction of <span class=\"fl-inline\">2Dt</span> is</p><span class=\"fl-display\">1-\\frac{0.99}{\\ln100}\\simeq0.785.</span><p>The slope has nearly settled, but the accumulated displacement still reflects the smaller early slopes.</p>"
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
    "body": "<p><b>Problem.</b> A narrow line has response <span class=\"fl-inline\">g(\\omega)=C/[(\\omega-\\omega_0)^2+a^2]</span>. What fraction of its full-line area lies within one half-width <span class=\"fl-inline\">a</span> on either side of the center?</p><p><b>Solution.</b> Shift the origin to the peak by setting <span class=\"fl-inline\">x=\\omega-\\omega_0</span>. The full area is <span class=\"fl-inline\">C\\pi/a</span>. Between the half-height points the area is</p><span class=\"fl-display\">\\frac{C}{a}\\left[\\arctan(x/a)\\right]_{-a}^{a}</span><span class=\"fl-display\">=\\frac{\\pi C}{2a}.</span><p>Thus the central interval contains only half the area. The wings carry the other half. This calculation assumes an isolated line with a constant numerator.</p>",
    "heading": "Worked example 6 - Lorentzian area",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Broader line, smaller area",
    "kind": "check",
    "body": "<p>If <span class=\"fl-inline\">a</span> doubles at fixed <span class=\"fl-inline\">C</span>, what happens to the peak height, full area and fraction between the new half-height points?</p>",
    "answer": "<p>The central height <span class=\"fl-inline\">C/a^2</span> falls to a quarter and the full area <span class=\"fl-inline\">\\pi C/a</span> halves. The rescaled fraction between the half-height points remains <span class=\"fl-inline\">1/2</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> Two narrow cavity bands have equal width <span class=\"fl-inline\">d\\omega</span> and are centered at <span class=\"fl-inline\">\\omega</span> and <span class=\"fl-inline\">3\\omega</span>. Compare the classical radiation they contain at the same temperature. Why does the comparison change when <span class=\"fl-inline\">3\\hbar\\omega</span> exceeds <span class=\"fl-inline\">kT</span>?</p><p><b>Solution.</b> Equal intervals of wave number have shell volumes proportional to the squared radius. With <span class=\"fl-inline\">\\omega=c|\\mathbf k|</span>, the same rule applies to equal frequency intervals. Each field mode carries the same classical energy <span class=\"fl-inline\">kT</span>, so</p><span class=\"fl-display\">\\frac{I_{\\rm RJ}(3\\omega)}{I_{\\rm RJ}(\\omega)}=\\frac{(3\\omega)^2}{\\omega^2}=9.</span><p>At higher frequencies the spacing between allowed energies grows. A quantum oscillator is then less likely to be excited, so the mode count alone overestimates the thermal energy.</p>",
    "heading": "Worked example 7 - Mode counting",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Raising the upper limit",
    "kind": "check",
    "body": "<p>Suppose the upper limit of the classical spectrum is raised from <span class=\"fl-inline\">\\Omega</span> to <span class=\"fl-inline\">3\\Omega</span>. How much intensity is added compared with all the original intensity?</p>",
    "answer": "<p>Integrating <span class=\"fl-inline\">\\omega^2</span> from zero to the cutoff gives a cubic dependence. The new total is <span class=\"fl-inline\">3^3=27</span> times the original, so the added band contains 26 times the original. No finite total survives as the cutoff tends to infinity.</p>"
   },
   {
    "body": "<p><b>Problem.</b> An oscillator has excitation energies <span class=\"fl-inline\">n\\hbar\\omega</span> with one state for each <span class=\"fl-inline\">n=0,1,\\ldots</span>. Each successive state has one third the population of its predecessor. What is the probability of finding at least two excitations?</p><p><b>Solution.</b> Write <span class=\"fl-inline\">x=e^{-\\hbar\\omega/(kT)}=1/3</span>. The ground weight is one and the partition sum is</p><span class=\"fl-display\">Z=1+x+x^2+\\cdots=\\frac1{1-x}=\\frac32.</span><p>Starting the sum at two instead of zero multiplies it by <span class=\"fl-inline\">x^2</span>. Dividing by <span class=\"fl-inline\">Z</span> gives <span class=\"fl-inline\">P(n\\ge2)=x^2=1/9</span>. Unequal spacings or varying degeneracies would generally change the ratios between successive terms.</p>",
    "heading": "Worked example 8 - Geometric partition sum",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Counting quanta",
    "kind": "check",
    "body": "<p>Use a derivative of <span class=\"fl-inline\">Z</span> to find the mean occupation. How does it compare with the probability of any excitation?</p>",
    "answer": "<p>The derivative counts each level with its occupation number,</p><span class=\"fl-display\">\\langle n\\rangle=\\frac{x}{Z}\\frac{dZ}{dx}=\\frac{x}{1-x}=\\frac12.</span><p>The probability of at least one excitation is only <span class=\"fl-inline\">1/3</span>. A state containing several quanta counts once in this probability and several times in the mean.</p>"
   },
   {
    "body": "<p><b>Problem.</b> At a given temperature a mode has <span class=\"fl-inline\">y=\\hbar\\omega/(kT)=0.10</span>. Estimate its thermal excitation energy as a fraction of the classical result, retaining the first correction to equipartition.</p><p><b>Solution.</b> Divide the oscillator energy by <span class=\"fl-inline\">kT</span>. The exponential starts as <span class=\"fl-inline\">1+y+y^2/2+\\cdots</span>. Canceling a factor of <span class=\"fl-inline\">y</span> gives</p><span class=\"fl-display\">\\frac{\\langle E\\rangle}{kT}=\\frac{y}{e^y-1}</span><span class=\"fl-display\">\\simeq\\frac1{1+y/2}\\simeq1-\\frac y2.</span><p>This predicts <span class=\"fl-inline\">0.950</span> compared with the exact <span class=\"fl-inline\">0.95083</span>. The leading correction is negative. The truncated expansion loses accuracy when <span class=\"fl-inline\">y</span> approaches one.</p>",
    "heading": "Worked example 9 - Classical limit",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Testing the expansion",
    "kind": "check",
    "body": "<p>Evaluate the exact ratio at <span class=\"fl-inline\">y=0.01</span>. To within what fraction of <span class=\"fl-inline\">kT</span> does classical equipartition hold there?</p>",
    "answer": "<p>The ratio <span class=\"fl-inline\">0.01/(e^{0.01}-1)</span> is about <span class=\"fl-inline\">0.995008</span>. The difference from one is <span class=\"fl-inline\">0.004992</span>, just under half a percent of <span class=\"fl-inline\">kT</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A mode has excitation gap <span class=\"fl-inline\">\\hbar\\omega=8kT</span>. Estimate the mean energy above the ground state and check whether the next higher excitations matter.</p><p><b>Solution.</b> Write the exact thermal energy in a form that exhibits the small factor,</p><span class=\"fl-display\">\\frac{\\langle E\\rangle}{kT}=\\frac{8e^{-8}}{1-e^{-8}}.</span><p>Dropping <span class=\"fl-inline\">e^{-8}</span> in the denominator gives <span class=\"fl-inline\">8e^{-8}\\simeq0.002684</span>. The fractional shortfall from the exact result is only <span class=\"fl-inline\">e^{-8}\\simeq0.000335</span>. This estimate requires thermal populations. An externally pumped mode can contain far more energy.</p>",
    "heading": "Worked example 10 - Quantum freeze-out",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · One more unit in the exponent",
    "kind": "check",
    "body": "<p>Increase the frequency at fixed temperature until <span class=\"fl-inline\">\\hbar\\omega'=9kT</span>. By what factors do the approximate mean occupation and the mean excitation energy change?</p>",
    "answer": "<p>The mean occupation changes by <span class=\"fl-inline\">e^{-1}\\simeq0.368</span>. Each quantum now carries <span class=\"fl-inline\">9/8</span> as much energy, so the energy ratio is about <span class=\"fl-inline\">(9/8)e^{-1}\\simeq0.414</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A spectrum is flat per unit angular frequency over a finite band in vacuum. Compare the light in two very narrow bins of the same wavelength width centered at <span class=\"fl-inline\">\\lambda</span> and <span class=\"fl-inline\">2\\lambda</span>, both inside the band.</p><p><b>Solution.</b> Equal wavelength intervals correspond to unequal angular-frequency intervals. Use <span class=\"fl-inline\">\\omega=2\\pi c/\\lambda</span> and preserve the energy in each bin,</p><span class=\"fl-display\">I_\\lambda\\,d\\lambda=I_\\omega\\,|d\\omega|,</span><span class=\"fl-display\">I_\\lambda(\\lambda)=I_\\omega(2\\pi c/\\lambda)\\frac{2\\pi c}{\\lambda^2}.</span><p>Since <span class=\"fl-inline\">I_\\omega</span> is constant here, the bin at <span class=\"fl-inline\">\\lambda</span> receives four times the energy of the one at <span class=\"fl-inline\">2\\lambda</span>. The absolute value accounts for decreasing frequency as wavelength increases.</p>",
    "heading": "Worked example 11 - Spectral-variable conversion",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Equal wavelength bins",
    "kind": "check",
    "body": "<p>Would changing a spectrum from ordinary frequency <span class=\"fl-inline\">f</span> to angular frequency <span class=\"fl-inline\">\\omega</span> move a peak to a different physical wave? Why can using wavelength do so?</p>",
    "answer": "<p>The density per radian per second is <span class=\"fl-inline\">I_\\omega=I_f/(2\\pi)</span> at <span class=\"fl-inline\">\\omega=2\\pi f</span>. This constant rescaling preserves the physical peak. The wavelength conversion multiplies by a varying factor, which can change the maximizing wave.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A walker takes two steps of length <span class=\"fl-inline\">L</span>. The first direction is uniform. With probability <span class=\"fl-inline\">p</span> the second step repeats it, otherwise the second direction is drawn independently and uniformly. Find the mean squared endpoint distance.</p><p><b>Solution.</b> Expanding the square gives two self-products and one pair of cross terms,</p><span class=\"fl-display\">R^2=2L^2+2\\mathbf L_1\\cdot\\mathbf L_2.</span><p>Condition on the first step. A repeated step gives dot product <span class=\"fl-inline\">L^2</span>. An independent isotropic step gives mean dot product zero. Averaging over the two cases yields</p><span class=\"fl-display\">\\langle R^2\\rangle=2L^2(1+p).</span><p>The mean displacement vector still vanishes because the initial direction was uniform. A zero mean alone therefore does not guarantee independent increments.</p>",
    "heading": "Worked example 12 - Random-walk cross terms",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · A walker with memory",
    "kind": "check",
    "body": "<p>Compare <span class=\"fl-inline\">p=0</span> with <span class=\"fl-inline\">p=1/2</span>. How much does the rms distance change? Does the total path grow?</p>",
    "answer": "<p>The mean square rises from <span class=\"fl-inline\">2L^2</span> to <span class=\"fl-inline\">3L^2</span>. The rms distance increases by a factor <span class=\"fl-inline\">\\sqrt{3/2}\\simeq1.225</span>, while the path is <span class=\"fl-inline\">2L</span> in both cases.</p>"
   },
   {
    "body": "<p><b>Problem.</b> Beads diffuse freely in a plane with <span class=\"fl-inline\">D=0.80\\,\\mathrm{\\mu m^2/s}</span>. A camera records displacements over <span class=\"fl-inline\">5.0\\,\\mathrm s</span>. Predict their root-mean-square length.</p><p><b>Solution.</b> The two observed coordinates contribute equally. Average the squares of increments first, before taking the root,</p><span class=\"fl-display\">\\langle R^2\\rangle=4Dt=16\\,\\mathrm{\\mu m^2},</span><span class=\"fl-display\">R_{\\rm rms}=4.0\\,\\mathrm{\\mu m}.</span><p>The rate at which the rms separation grows decreases with time because displacements partly cancel. This prediction requires free diffusion after velocity memory has decayed and before any confining walls limit the spread.</p>",
    "heading": "Worked example 13 - Square-root progress",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Changing the observation time",
    "kind": "check",
    "body": "<p>What would the camera find at <span class=\"fl-inline\">20\\,\\mathrm s</span>? How would the prediction differ for a steadily drifting bead that covered <span class=\"fl-inline\">4.0\\,\\mathrm{\\mu m}</span> in the first five seconds?</p>",
    "answer": "<p>Quadrupling the lag doubles the diffusive rms distance to <span class=\"fl-inline\">8.0\\,\\mathrm{\\mu m}</span>. Uniform drift would cover four times the distance, <span class=\"fl-inline\">16\\,\\mathrm{\\mu m}</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> After transients decay, a steady force of <span class=\"fl-inline\">0.030\\,\\mathrm{pN}</span> drives a bead at <span class=\"fl-inline\">1.5\\,\\mathrm{\\mu m/s}</span>. Doubling the force gives <span class=\"fl-inline\">3.0\\,\\mathrm{\\mu m/s}</span>. What drag coefficient do these data support?</p><p><b>Solution.</b> The mean acceleration has fallen to zero, so <span class=\"fl-inline\">F=\\zeta v_{\\rm d}</span>. Converting both measurements to SI units gives</p><span class=\"fl-display\">\\zeta=\\frac{3.0\\times10^{-14}\\,\\mathrm N}{1.5\\times10^{-6}\\,\\mathrm{m/s}}</span><span class=\"fl-display\">=2.0\\times10^{-8}\\,\\mathrm{kg/s}.</span><p>The second ratio is the same. The two points lie on a line through the origin. Repeat the calibration at the working wall distance and temperature since both affect the response.</p>",
    "heading": "Worked example 14 - Drag calibration",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Testing a drag measurement",
    "kind": "check",
    "body": "<p>A third force of <span class=\"fl-inline\">0.090\\,\\mathrm{pN}</span> produces only <span class=\"fl-inline\">3.6\\,\\mathrm{\\mu m/s}</span>. Compare the apparent drag with the first estimate. What would you check?</p>",
    "answer": "<p>Linear response predicts <span class=\"fl-inline\">4.5\\,\\mathrm{\\mu m/s}</span>. The new ratio is <span class=\"fl-inline\">2.5\\times10^{-8}\\,\\mathrm{kg/s}</span>, 25 percent higher. Check for incomplete settling, drift, wall proximity and a force-dependent response before fitting one drag coefficient.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A dilute suspension in equilibrium at <span class=\"fl-inline\">300\\,\\mathrm K</span> has mobility <span class=\"fl-inline\">b=5.0\\times10^7\\,\\mathrm{m/(N\\,s)}</span>. Find its free diffusion coefficient from the balance of drift and diffusion. Use <span class=\"fl-inline\">k=1.38\\times10^{-23}\\,\\mathrm{J/K}</span>.</p><p><b>Solution.</b> A weak external force <span class=\"fl-inline\">F</span> drives current <span class=\"fl-inline\">nbF</span>. If it derives from a potential, the Boltzmann profile has <span class=\"fl-inline\">dn/dx=nF/(kT)</span>. At equilibrium the opposing diffusive current must cancel the drift,</p><span class=\"fl-display\">0=nbF-D\\frac{nF}{kT}.</span><p>At nonzero density and weak nonzero force, division by <span class=\"fl-inline\">nF</span> gives</p><span class=\"fl-display\">D=bkT=2.07\\times10^{-13}\\,\\mathrm{m^2/s}.</span><p>This argument assumes one temperature and a linear response. A driven suspension may require a separate measurement of its fluctuations.</p>",
    "heading": "Worked example 15 - Einstein relation",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · From mobility to diffusion",
    "kind": "check",
    "body": "<p>Verify the units and convert the answer to square micrometers per second. Then predict the increase of the one-coordinate variance in one second.</p>",
    "answer": "<p>Multiplying <span class=\"fl-inline\">\\mathrm{m/(N\\,s)}</span> by <span class=\"fl-inline\">\\mathrm{N\\,m}</span> gives <span class=\"fl-inline\">\\mathrm{m^2/s}</span>. Since one square meter contains <span class=\"fl-inline\">10^{12}</span> square micrometers, <span class=\"fl-inline\">D=0.207\\,\\mathrm{\\mu m^2/s}</span> and <span class=\"fl-inline\">2Dt=0.414\\,\\mathrm{\\mu m^2}</span> in one second.</p>"
   },
   {
    "body": "<p><b>Problem.</b> For a freely diffusing bead, the measured planar mean square displacement has slope <span class=\"fl-inline\">1.20\\,\\mathrm{\\mu m^2/s}</span>. Find the slopes predicted for one and three coordinates if the surrounding fluid is isotropic.</p><p><b>Solution.</b> The squared length in <span class=\"fl-inline\">d</span> dimensions is the sum of <span class=\"fl-inline\">d</span> coordinate squares. Each coordinate contributes <span class=\"fl-inline\">2Dt</span> at lag <span class=\"fl-inline\">t</span>, so</p><span class=\"fl-display\">\\frac{d\\langle R^2\\rangle}{dt}=2dD.</span><p>The measured slope is <span class=\"fl-inline\">4D</span>, giving <span class=\"fl-inline\">D=0.30\\,\\mathrm{\\mu m^2/s}</span>. The one-axis slope is <span class=\"fl-inline\">0.60\\,\\mathrm{\\mu m^2/s}</span> and the three-axis slope is <span class=\"fl-inline\">1.80\\,\\mathrm{\\mu m^2/s}</span>. A change of camera view does not alter the molecular motion.</p>",
    "heading": "Worked example 16 - Dimensionality of displacement",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Projecting a track",
    "kind": "check",
    "body": "<p>In another sample the separate planar slopes are <span class=\"fl-inline\">0.40</span> and <span class=\"fl-inline\">0.80\\,\\mathrm{\\mu m^2/s}</span>. Can the same planar sum establish the same three-dimensional prediction?</p>",
    "answer": "<p>No. The observed directions now give <span class=\"fl-inline\">D_x=0.20</span> and <span class=\"fl-inline\">D_y=0.40\\,\\mathrm{\\mu m^2/s}</span>. The third coefficient must be measured or inferred from additional symmetry.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A bead has mass <span class=\"fl-inline\">4.0\\times10^{-15}\\,\\mathrm{kg}</span> and linear drag coefficient <span class=\"fl-inline\">2.0\\times10^{-8}\\,\\mathrm{kg/s}</span>. Compare the early displacement law with the long-time law. Which applies at a lag of <span class=\"fl-inline\">10\\,\\mathrm{ns}</span>?</p><p><b>Solution.</b> Dividing mass by drag gives the time for velocity memory to decay,</p><span class=\"fl-display\">\\tau_m=\\frac{m}{\\zeta}=2.0\\times10^{-7}\\,\\mathrm s.</span><p>The lag is <span class=\"fl-inline\">0.05\\tau_m</span>. In this simple model the velocity changes little over that time. The early displacement is <span class=\"fl-inline\">v_x(0)t</span>, so</p><span class=\"fl-display\">\\langle(\\Delta x)^2\\rangle\\simeq\\frac{kT}{m}t^2.</span><p>At <span class=\"fl-inline\">t\\gg\\tau_m</span> the leading law becomes <span class=\"fl-inline\">2(kT/\\zeta)t</span>. Fluid memory can change the detailed transition between the limits.</p>",
    "heading": "Worked example 17 - Ballistic crossover",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Sampling the crossover",
    "kind": "check",
    "body": "<p>A camera samples every <span class=\"fl-inline\">1\\,\\mathrm{ms}</span>. How many relaxation times elapse between frames, and can the measured slope be extrapolated down to arbitrarily small lags?</p>",
    "answer": "<p>The interval is <span class=\"fl-inline\">5000\\tau_m</span>, well inside the diffusive range for a free bead. Extrapolation misses the initial quadratic growth and overestimates short-lag motion.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A planar tracking experiment gives <span class=\"fl-inline\">M(t)=0.032\\,\\mathrm{\\mu m^2}+(0.80\\,\\mathrm{\\mu m^2/s})t</span> for the measured mean square displacement at positive lags. Infer the diffusion coefficient and the position uncertainty per coordinate, assuming independent errors of equal variance in each frame.</p><p><b>Solution.</b> Subtracting two fitted positions adds the two error variances. In two coordinates the error term is therefore <span class=\"fl-inline\">4\\sigma^2</span>. The true diffusive part has slope <span class=\"fl-inline\">4D</span>, giving</p><span class=\"fl-display\">M(t)=4Dt+4\\sigma^2.</span><p>Divide the slope by four to find <span class=\"fl-inline\">D=0.20\\,\\mathrm{\\mu m^2/s}</span>. The uncertainty per coordinate is <span class=\"fl-inline\">\\sqrt{0.032/4}\\,\\mathrm{\\mu m}\\simeq89\\,\\mathrm{nm}</span>. The fitted intercept uses distinct frames. Subtracting any one frame from itself gives zero.</p>",
    "heading": "Worked example 18 - Localization-error intercept",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Testing a positive intercept",
    "kind": "check",
    "body": "<p>What should an immobilized bead show at positive lags? What would a lag-dependent offset tell you?</p>",
    "answer": "<p>With independent errors and no drift it should give a flat <span class=\"fl-inline\">0.032\\,\\mathrm{\\mu m^2}</span>. A changing value calls for checks of stage motion and correlated tracking errors. Motion blur in moving beads can further alter the short-lag fit.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 19,
  "groups": [
   {
    "body": "<ul><li>Classical equipartition assigns <i>½ kT</i> to each independent quadratic energy term.</li><li>A torsional oscillator has <span class=\"fl-inline\">\\langle\\theta^2\\rangle=kT/(I\\omega_0^2)</span> for small rotations about equilibrium.</li><li>A resonant electrical mode has thermal current and voltage fluctuations fixed by stored energy.</li><li>Dissipation and equilibrium fluctuations arise from the same environmental coupling.</li><li>Balancing a charged oscillator's radiation loss and resonant absorption gives the classical Rayleigh-Jeans spectrum.</li><li>The classical spectrum diverges because mode density grows while every mode is assigned <i>kT</i>.</li><li>Boltzmann weighting of equally spaced oscillator levels gives mean excitation energy <span class=\"fl-inline\">\\langle E\\rangle=\\hbar\\omega/(e^{\\hbar\\omega/(kT)}-1)</span> above the ground state.</li><li>Substituting that mean energy produces Planck's finite blackbody spectrum.</li><li>For independent, unbiased steps of length <span class=\"fl-inline\">L</span>, <span class=\"fl-inline\">\\langle R_N^2\\rangle=NL^2</span>.</li><li>Free isotropic diffusion with linear drag <span class=\"fl-inline\">\\zeta</span> obeys <span class=\"fl-inline\">D=kT/\\zeta</span>. In the diffusive regime the mean square displacement is <span class=\"fl-inline\">2Dt</span> in one coordinate and <span class=\"fl-inline\">6Dt</span> in three dimensions.</li></ul>",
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
