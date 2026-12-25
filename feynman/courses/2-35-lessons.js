Feynman.add('2-35', 'lessons', [
 {
  "id": "1",
  "title": "Quantized magnetic states",
  "page": 3,
  "groups": [
   {
    "body": "<p>How does a magnetic field reveal the discrete projections of angular momentum, and what is meant operationally by the magnetic moment of an atom or nucleus?</p>"
   },
   {
    "body": "<p>A system with angular-momentum quantum number <i>j</i> has <i>2j+1</i> possible projections <i>J<sub>z</sub>=m</i>ℏ, where <i>m=-j,-j+1,...,j</i>. In a sufficiently weak static field, the interaction is linear: the state energy changes by <i>-μ<sub>z</sub>B</i>. The signed proportionality between moment and angular momentum contains the charge and the <i>g</i>-factor. For an electron contribution the magnetic moment is opposite to the angular momentum because the electron charge is negative.</p><span class=\"fl-display\">J_z=m\\hbar ,\\quad m=-j,-j+1,\\ldots,j,\\quad\\Delta E_m=-\\mu _zB,\\quad\\boldsymbol\\mu=g\\frac q{2m_p}\\mathbf J</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Choose the applied field as the measurement axis. Adjacent allowed values of <i>m</i> differ by one, so a moment proportional to <i>J<sub>z</sub></i> gives equally spaced Zeeman shifts while the arithmetic mean of the shifts remains unchanged. The adjacent energy spacing may be written ℏ<i>ω<sub>0</sub></i>, with <i>|ω<sub>0</sub>|=|γ|B</i> and <i>γ=gq/(2m<sub>p</sub>)</i>. Here <i>m<sub>p</sub></i> denotes the mass of the particle whose moment is being modeled, not necessarily the proton mass and not the projection label. Linearity requires that the field perturb the level without substantially rearranging the atom's internal state.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Quantization does not mean that a pre-existing classical arrow is secretly confined to a few literal orientations. It means that a measurement of one component can return only the allowed values. A different measurement axis has the same spectrum of possible projections, even though components along different axes cannot generally be assigned simultaneous sharp values.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The number of Zeeman components must be <i>2j+1</i>. Setting <i>B=0</i> restores the degeneracy. Reversing <i>B</i> reverses the ordering of signed projections but not the magnitude of an adjacent spacing. The interaction energy has joules because a magnetic moment times tesla is energy.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The simple linear Zeeman formula fails when the field is strong enough to change internal coupling schemes or mix nearby levels. Hyperfine structure, crystal fields, and spin-orbit coupling can modify the effective <i>g</i>-factor. The chapter introduces quantum facts phenomenologically rather than deriving them from a full state-vector theory.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The symbol <i>m</i> for a magnetic quantum number must not be confused with particle mass. Also, electron spin up in angular momentum need not mean magnetic moment up because of the negative electron charge.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Counting and measuring Zeeman components identifies angular momentum, magnetic moments, <i>g</i>-factors, and microscopic state structure in atomic, molecular, solid-state, and nuclear systems.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-35T-05-15.webp\" alt=\"Quantized States · a magnetic field splits allowed energy levels according to moment projection\"></button><figcaption>A spin-j system has 2j+1 equally spaced magnetic projections and weak-field Zeeman levels.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "2",
  "title": "The Stern-Gerlach experiment",
  "page": 5,
  "groups": [
   {
    "body": "<p>How can an inhomogeneous magnetic field convert a quantized moment component into spatially separated atomic beams?</p>"
   },
   {
    "body": "<p>A collimated beam of neutral atoms crosses a field directed mainly along <i>z</i> with a strong gradient. Each allowed internal state has a definite magnetic-energy slope. The force is the negative spatial derivative of that energy, so different values of <i>μ<sub>z</sub></i> acquire different vertical impulses. Neutral atoms are used so ordinary electric and magnetic Lorentz forces on a net charge do not dominate the signal.</p><span class=\"fl-display\">U=-\\mu _zB_z,\\quad F_z=-\\frac{\\partial U}{\\partial z}=\\mu _z\\frac{\\partial B_z}{\\partial z},\\quad\\Delta z\\approx\\frac{F_z L}{m_a v^2}\\left(D+\\frac L2\\right)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Within a magnet of length <i>L</i>, an atom of speed <i>v</i> spends time <i>L/v</i> under the approximate force. It gains vertical velocity <i>F<sub>z</sub>L/(m<sub>a</sub> v)</i>, and it is also displaced while inside the magnet. A following drift distance <i>D</i> converts the acquired velocity into a larger spot separation, producing the displayed paraxial estimate. A classical ensemble of continuously oriented dipoles would form a smear; discrete values of <i>μ<sub>z</sub></i> form a finite set of beams. Silver yields two principal components because its relevant total angular momentum behaves as <i>j=1/2</i>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The apparatus is a state analyzer: path and internal magnetic projection become correlated. Selecting one outgoing beam prepares a subensemble for a subsequent experiment. The observed split measures component values, not a photographic picture of continuously rotating magnetic arrows.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>A uniform field gives torque and precession but no translational force on a fixed moment because the gradient vanishes. Reversing the field gradient reverses which component bends upward. Doubling the flight distance approximately doubles the post-magnet separation when other quantities are unchanged.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real spots are broadened by velocity spread, finite slit width, field nonuniformity, collisions, and imperfect collimation. Spin dynamics can become nonadiabatic near field zeros. The elementary trajectory estimate treats the moment projection and gradient as constant through the magnet.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The field magnitude alone does not split the paths; spatial variation supplies the force. A homogeneous field can split energy levels without separating a freely moving neutral beam.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The method measures atomic moments, prepares spin-polarized beams, illustrates quantum measurement, and supplies the state-selection stages of molecular-beam resonance.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-35T-07-14.webp\" alt=\"Stern Gerlach · an inhomogeneous field converts quantized magnetic projection into beam paths\"></button><figcaption>An inhomogeneous field maps discrete moment projections to separated neutral-atom trajectories.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "3",
  "title": "The Rabi molecular-beam method",
  "page": 7,
  "groups": [
   {
    "body": "<p>How does a resonant transverse field turn a small spatial deflection into a precise frequency measurement of a magnetic moment?</p>"
   },
   {
    "body": "<p>Two oppositely arranged inhomogeneous magnets focus unflipped atoms through a detector slit. Between them, atoms traverse a nearly uniform bias field <i>B<sub>0</sub></i> and a weak transverse oscillating field. When the drive angular frequency matches the Zeeman spacing divided by ℏ, allowed transitions change the magnetic projection. The second analyzer then deflects flipped atoms away from the detector, producing a dip in beam intensity.</p><span class=\"fl-display\">\\Delta E=\\hbar \\omega_0 ,\\quad\\omega_0 =|\\gamma |B_0,\\quad P_\\mathrm{flip}=\\frac{\\Omega _1^2}{\\Omega _1^2+\\Delta^2}\\sin ^2\\left(\\frac{\\sqrt{\\Omega _1^2+\\Delta^2}\\,\\tau }2\\right)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The static field sets the transition frequency. The transverse component of a linearly oscillating field contains a component rotating with the precession; near resonance its torque accumulates rather than alternating away. In a two-state rotating-wave description, detuning is <i>Δ=ω-ω<sub>0</sub></i>, interaction time is <i>τ</i>, and <i>Ω<sub>1</sub></i> is proportional to the transverse field amplitude. On resonance a suitable pulse area produces a large flip probability. Since frequency can be measured much more precisely than a tiny beam displacement, the method yields precise gyromagnetic ratios.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The entrance and exit magnets do not create the resonance; they convert an internal transition into a count-rate change. The uniform central field determines the level spacing, and the transverse radiofrequency field supplies angular momentum and energy. For the simplest magnetic-dipole drive, the principal selection rule connects adjacent projections rather than jumping two steps at once.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At large detuning the flip probability is small. On resonance it grows with interaction time and drive strength until coherent overrotation occurs. Removing the transverse field restores the focused detector signal. Reversing both analyzer gradients preserves focusing for unflipped atoms.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The displayed Rabi formula is a modern two-level idealization. Beam velocity spread, bias-field inhomogeneity, multilevel structure, fringe fields, transit-time broadening, and power broadening shape an actual resonance. Strong driving can invalidate the rotating-wave approximation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Resonance is not merely classical absorption by a continuous dipole orientation; it is a transition between discrete states. Conversely, the agreement of the classical precession frequency with the quantum spacing is a useful correspondence, not a derivation of quantization.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Molecular-beam resonance measures moments and hyperfine constants, underlies atomic clocks and magnetic resonance methods, and provides a clean example of preparation, coherent manipulation, and state-selective detection.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-35T-09-14.webp\" alt=\"Rabi Beam · an inhomogeneous field converts quantized magnetic projection into beam paths\"></button><figcaption>State-selecting magnets, a uniform bias region, transverse drive, and an exit analyzer produce a resonance dip.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "4",
  "title": "The paramagnetism of bulk materials",
  "page": 9,
  "groups": [
   {
    "body": "<p>How do Boltzmann populations of permanent microscopic moments create a temperature-dependent macroscopic magnetization?</p>"
   },
   {
    "body": "<p>Magnetization <b><i>M</i></b> is magnetic dipole moment per unit volume. In thermal equilibrium, states of energy <i>E<sub>s</sub>=-μ<sub>z,s</sub>B</i> have probabilities proportional to <i>e<sup>−E</sup><sub>s</sub><sup>/(k</sup><sub>B</sub><sup>T)</sup></i>. For independent spin-<i>1/2</i> moments of magnitude <i>μ</i>, the two projections give an exact saturation curve. In SI materials notation one usually defines <b><i>M</i></b> <i>=χ<sub>m</sub></i> <b><i>H</i></b> and writes <b><i>B</i></b> <i>=μ<sub>0</sub>(</i> <b><i>H</i></b> <i>+</i> <b><i>M</i></b> <i>)</i>; the lecture's susceptibility expressed as <i>M/B</i> therefore differs by convention.</p><span class=\"fl-display\">M=N\\mu \\tanh\\left(\\frac{\\mu  B}{k_BT}\\right),\\quad M\\approx\\frac{N\\mu ^2B}{k_BT},\\quad\\chi _m\\approx\\frac{\\mu_0 N\\mu ^2}{k_BT}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Let <i>x=μ B/(k<sub>B</sub>T)</i>. The partition function for energies <i>-μ B</i> and <i>+μ B</i> is <i>Z=2cosh x</i>. The mean moment along the field is <i>μ(e<sup>x</sup>-e<sup>−x</sup>)/Z=μtanh x</i>; multiplying by number density gives <i>M</i>. When <i>x&lt;&lt;1</i>, <i>tanh x≈ x</i>, producing the Curie <i>1/T</i> behavior. When <i>x&gt;&gt;1</i>, nearly every moment occupies the lower state and <i>M</i> approaches <i>Nμ</i>. A classical freely oriented fixed moment instead gives the small-field factor <i>1/3</i>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Paramagnetism is a competition between energy bias and entropy. The field favors aligned moments; thermal agitation populates higher-energy projections. Saturation is a finite-state counting effect, while the weak-field susceptibility measures the initial statistical imbalance rather than a change in the size of each permanent moment.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At <i>B=0</i>, the two populations are equal and <i>M=0</i>. Magnetization is odd in <i>B</i>, bounded by <i>Nμ</i>, and decreases in initial slope as temperature rises. The SI susceptibility is dimensionless only after the field convention is declared.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The independent-moment model neglects exchange interactions, crystal-field splitting, orbital quenching, demagnetizing fields, and temperature-independent diamagnetism. General angular momentum requires a Brillouin function. Curie-Weiss behavior signals appreciable interactions.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A paramagnet does not generally have every moment literally aligned at ordinary fields. A small positive <i>M</i> is the difference between two large populations, and it vanishes after the field is removed when interactions do not preserve order.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Susceptibility versus temperature reveals moment density and effective moment, separates paramagnetic from ordered phases, and supplies the entropy reservoir used in magnetic refrigeration.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-35T-10-14.webp\" alt=\"Curie Paramagnetism · temperature and field control alignment, susceptibility, entropy, and hysteresis\"></button><figcaption>Boltzmann population imbalance gives Curie response at small B/T and saturation at large B/T.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "5",
  "title": "Cooling by adiabatic demagnetization",
  "page": 11,
  "groups": [
   {
    "body": "<p>Why can slowly reducing a magnetic field cool an insulated paramagnetic salt, and what prevents the temperature from falling without limit?</p>"
   },
   {
    "body": "<p>A paramagnetic spin system is first magnetized while thermally connected to a cold bath, allowing heat of magnetization to escape. It is then thermally isolated and the external field is reduced slowly enough for internal equilibrium. For ideal noninteracting moments, the spin-state probabilities and entropy depend chiefly on the ratio <i>B/T</i>, so approximately isentropic demagnetization preserves that ratio.</p><span class=\"fl-display\">S=S\\left(\\frac BT\\right),\\quad\\frac{B_i}{T_i}\\approx\\frac{B_f}{T_f},\\quad T_f\\approx T_i\\frac{B_f}{B_i}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The initial strong field biases moments toward low-energy states and lowers magnetic entropy while the bath removes released heat. After isolation, reducing the level spacing would increase spin entropy at fixed temperature. Because the total entropy cannot increase in an ideal reversible adiabatic step, energy is drawn from lattice vibrations as moments repopulate excited states, reducing the common temperature. Electron moments provide a first cooling stage; much smaller nuclear moments can serve as a second stage after the lattice is already very cold.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Adiabatic here means negligible heat exchange with the environment, not constant temperature. Slow reduction is needed for the spin system to remain near equilibrium, yet environmental heat leaks must remain small. The cooling is an entropy-transfer process rather than magnetic work simply disappearing.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>If the field is reduced by a factor of ten in the ideal regime, temperature also falls by a factor of ten. An isothermal demagnetization instead absorbs heat from a bath rather than lowering the sample temperature. Reversing the cycle produces magnetic heating or refrigeration work requirements.</p><p>Estimate an order of magnitude whenever a numerical scale is available. Agreement among these independent checks is stronger evidence than repeating the same algebra.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Internal dipolar fields, spin-spin interactions, finite heat capacities, imperfect thermal contact between spins and lattice, irreversible field sweeps, and external heat leaks set a floor. As the applied field approaches zero, replacing the effective field by the applied field alone becomes invalid.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Switching the field off arbitrarily fast is not the ideal procedure: a sudden isolated change can leave state populations frozen rather than establishing the lower equilibrium temperature predicted by an isentropic path.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Adiabatic demagnetization reaches millikelvin temperatures with electronic moments and, in staged nuclear demagnetization, much lower spin temperatures for low-temperature physics.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-35T-12-16.webp\" alt=\"Adiabatic Demagnetization · temperature and field control alignment, susceptibility, entropy, and hysteresis\"></button><figcaption>Isothermal magnetization followed by isolated quasi-static demagnetization transfers entropy and cools a salt.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "6",
  "title": "Nuclear magnetic resonance",
  "page": 12,
  "groups": [
   {
    "body": "<p>How can the very small magnetic moments of nuclei produce a measurable resonant absorption signal and an accurate field measurement?</p>"
   },
   {
    "body": "<p>Nuclei with nonzero spin have magnetic moments and Zeeman levels in a static field <i>B<sub>0</sub></i>. A transverse radiofrequency field drives adjacent-state transitions when its angular frequency matches the nuclear Larmor frequency. A pickup or oscillator circuit detects the change in absorbed power. Sweeping the field through resonance at fixed frequency is equivalent to sweeping frequency at fixed field.</p><span class=\"fl-display\">\\omega_0 =|\\gamma _n|B_0,\\quad hf_0=\\Delta E,\\quad\\Delta\\omega \\sim\\frac1{T_2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The static field creates a small population excess in the lower Zeeman state. At resonance, the transverse field transfers energy ℏ<i>ω<sub>0</sub></i> per transition and changes the circuit loading. Field modulation can repeatedly carry the sample through resonance so a phase-sensitive trace is recorded. The line has finite width because nuclei experience a distribution of local fields and lose transverse phase coherence. In modern language, longitudinal relaxation restores the population difference over <i>T<sub>1</sub></i>, while transverse relaxation and inhomogeneity determine the observed coherence time and linewidth.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>NMR detects a collective response from an enormous number of tiny nuclear moments. The signal is weak per nucleus but selective in frequency. Once a gyromagnetic ratio is calibrated, the resonance becomes a magnetometer; conversely, in a known field it reveals nuclear and chemical environments.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Doubling <i>B<sub>0</sub></i> doubles the resonance frequency for the same nucleus. A nucleus with zero spin has no ordinary magnetic-dipole NMR signal. The relation between angular frequency and cycles per second is <i>ω=2π f</i>, a frequent source of numerical error.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The elementary treatment neglects chemical shifts, spin-spin couplings, quadrupole interactions, pulse sequences, saturation, and detailed Bloch dynamics. Linewidth can reflect both irreversible dephasing and reversible static inhomogeneity, so it is not always simply <i>1/T<sub>2</sub></i>.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The main static field sets the splitting but does not by itself drive transitions. The radiofrequency field must have an appropriate transverse component, and a detected peak is not evidence that all nuclei flip permanently.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>NMR provides field calibration, molecular spectroscopy, materials characterization, and the physical basis of magnetic-resonance imaging, while the chapter's apparatus illustrates direct resonant power absorption.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-35T-14-22.webp\" alt=\"Nmr Resonance · B · torque makes the moment precess; resonance occurs when drive matches Larmor rate\"></button><figcaption>A transverse radiofrequency field drives nuclear transitions and changes absorbed power at the Larmor condition.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 14,
  "groups": [
   {
    "body": "<p><b>Problem.</b> An atom has <i>j=3/2</i>. List the allowed projections and count the field-split components.</p><p><b>Plan.</b> Use unit-spaced magnetic quantum numbers from minus to plus the angular-momentum quantum number.</p><p><b>Solution.</b> The allowed values are <i>m=-3/2,-1/2,1/2,3/2</i>, so <i>J<sub>z</sub>=m</i>ℏ and there are <i>2j+1=4</i> components.</p><p><b>Interpretation.</b> A weak field resolves a four-level ladder if no other degeneracy masks it.</p><p><b>Verification.</b> Adjacent projections differ by one quantum and the signed projections sum to zero.</p><p><b>Extension.</b> For <i>j=2</i>, repeat the count and obtain five projections.</p>",
    "heading": "Worked Example 1 - Counting Zeeman states",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A moment has <i>|γ|=2π(14 GHz/T)</i> in a field <i>0.30 T</i>. Find the ordinary resonance frequency.</p><p><b>Plan.</b> Use angular-frequency relation and cancel the stated factor of <i>2π</i>.</p><p><b>Solution.</b> Since <i>ω<sub>0</sub>=|γ|B</i>, <i>f<sub>0</sub>=ω<sub>0</sub>/(2π)=(14 GHz/T)(0.30 T)=4.2 GHz</i>.</p><p><b>Interpretation.</b> Frequency measurement directly determines the gyromagnetic ratio if the field is known.</p><p><b>Verification.</b> The tesla units cancel and the answer scales linearly with field.</p><p><b>Extension.</b> Doubling the field gives <i>8.4 GHz</i>.</p>",
    "heading": "Worked Example 2 - Zeeman resonance frequency",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A state has <i>μ<sub>z</sub>=9.3×10<sup>−24</sup> J/T</i> in a gradient <i>800 T/m</i>. Find <i>F<sub>z</sub></i>.</p><p><b>Plan.</b> Apply the energy-gradient force with the signed moment component.</p><p><b>Solution.</b> The magnitude is <i>F<sub>z</sub>=μ<sub>z</sub> ∂ B/∂ z=7.44×10<sup>−21</sup> N</i>, upward for the stated positive signs.</p><p><b>Interpretation.</b> The force is tiny, so collimation and a long drift path matter.</p><p><b>Verification.</b> Joules per tesla times tesla per meter gives joules per meter, or newtons.</p><p><b>Extension.</b> Reversing the gradient reverses the deflection.</p>",
    "heading": "Worked Example 3 - Stern-Gerlach force",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Atoms of mass <i>1.8×10<sup>−25</sup> kg</i> move at <i>500 m/s</i> through a <i>0.10 m</i> magnet and drift <i>0.50 m</i> under force <i>7.4×10<sup>−21</sup></i></p><p><i>N</i>. Estimate the displacement.</p><p><b>Plan.</b> Use constant acceleration inside the magnet and constant acquired vertical speed in the drift.</p><p><b>Solution.</b> With <i>a<sub>z</sub>=F/m<sub>a</sub></i>, <i>t<sub>m</sub>=L/v</i>, and <i>t<sub>d</sub>=D/v</i>, <i>z=½a<sub>z</sub>t<sub>m</sub><sup>2</sup>+a<sub>z</sub>t<sub>m</sub>t<sub>d</sub>≈9.0×10<sup>−3</sup> m</i>.</p><p><b>Interpretation.</b> Millimeter-scale separation is readily resolvable if the ideal constant-force and monoenergetic-beam assumptions are approximately realized.</p><p><b>Verification.</b> The drift contribution exceeds the within-magnet contribution here.</p><p><b>Extension.</b> A slower beam has a displacement proportional approximately to <i>1/v<sup>2</sup></i>.</p>",
    "heading": "Worked Example 4 - Beam displacement estimate",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A selected upper beam enters an identical second analyzer aligned with the first. Predict the output.</p><p><b>Plan.</b> Treat the first analyzer as preparation of a definite projection along its axis.</p><p><b>Solution.</b> With no intervening perturbation, the selected state follows the corresponding branch of the second analyzer rather than splitting into both outcomes again.</p><p><b>Interpretation.</b> Repeated measurement along the same axis is repeatable in the ideal state-preparation model.</p><p><b>Verification.</b> Changing only the detector position cannot create a transition.</p><p><b>Extension.</b> A transverse resonant field between analyzers can repopulate the other branch.</p>",
    "heading": "Worked Example 5 - Analyzer sequence",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A resonant two-level system has <i>Ω<sub>1</sub>=2π(10 kHz)</i>. Find the duration of a first complete inversion.</p><p><b>Plan.</b> Set the resonant sine-squared argument to <i>π/2</i>.</p><p><b>Solution.</b> A pi pulse satisfies <i>Ω<sub>1</sub>τ=π</i>, giving <i>τ=π/Ω<sub>1</sub>=50 μ s</i>.</p><p><b>Interpretation.</b> Coherent control depends on both field amplitude and interaction time.</p><p><b>Verification.</b> Twice this duration returns the population in the ideal model.</p><p><b>Extension.</b> At nonzero detuning, the maximum inversion is reduced.</p>",
    "heading": "Worked Example 6 - Rabi pulse area",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <i>x=μ B/(k<sub>B</sub>T)=0.10</i>, express <i>M/(Nμ)</i> exactly and approximately.</p><p><b>Plan.</b> Use the hyperbolic tangent and its weak-field expansion.</p><p><b>Solution.</b> Exactly <i>M/(Nμ)=tanh(0.10)≈0.0997</i>; the linear approximation gives <i>0.100</i>.</p><p><b>Interpretation.</b> Only about ten percent of saturation appears even though every particle has a full moment.</p><p><b>Verification.</b> The result lies between zero and one.</p><p><b>Extension.</b> At <i>x=2</i>, the linear approximation would be impossible because it exceeds saturation.</p>",
    "heading": "Worked Example 7 - Spin-half paramagnetic magnetization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A weak-field independent-moment sample has susceptibility <i>0.012</i> at <i>4 K</i>. Estimate it at <i>12 K</i>.</p><p><b>Plan.</b> Use the inverse-temperature Curie scaling while holding field convention and composition fixed.</p><p><b>Solution.</b> The susceptibility becomes <i>0.012(4/12)=0.0040</i>.</p><p><b>Interpretation.</b> Thermal disorder weakens the response.</p><p><b>Verification.</b> Tripling temperature divides the slope by three.</p><p><b>Extension.</b> A nonzero Weiss temperature would change the denominator to <i>T-Θ</i>.</p>",
    "heading": "Worked Example 8 - Curie-law temperature ratio",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A solid contains <i>6.0×10<sup>27</sup> m<sup>−3</sup></i> moments of <i>9.27×10<sup>−24</sup> A m<sup>2</sup></i>. Find <i>M<sub>sat</sub></i>.</p><p><b>Plan.</b> Multiply moment per particle by number density.</p><p><b>Solution.</b> The saturation magnetization is <i>M<sub>sat</sub>=Nμ=5.56×10<sup>4</sup> A/m</i>.</p><p><b>Interpretation.</b> This is a density of dipole moment, not a magnetic flux density.</p><p><b>Verification.</b> Ampere square meters per cubic meter gives amperes per meter.</p><p><b>Extension.</b> If only half the sites carry a moment, halve the result.</p>",
    "heading": "Worked Example 9 - Saturation magnetization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A salt begins at <i>1.2 K</i> and <i>3.0 T</i>. Estimate its temperature after reversible isolation and reduction to <i>0.15 T</i>.</p><p><b>Plan.</b> Preserve <i>B/T</i> in the ideal noninteracting regime.</p><p><b>Solution.</b> The estimate is <i>T<sub>f</sub>=1.2(0.15/3.0)=0.060 K</i>.</p><p><b>Interpretation.</b> Magnetic entropy absorbs lattice energy during the field reduction.</p><p><b>Verification.</b> A factor-of-twenty field reduction gives a factor-of-twenty temperature reduction.</p><p><b>Extension.</b> An internal field prevents continuing this linear rule to zero applied field.</p>",
    "heading": "Worked Example 10 - Ideal demagnetization ratio",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Protons resonate at <i>42.58 MHz</i> in <i>1.00 T</i>. Find the frequency at <i>3.00 T</i>.</p><p><b>Plan.</b> Use linear Larmor scaling for the same nucleus.</p><p><b>Solution.</b> The frequency is <i>127.74 MHz</i>.</p><p><b>Interpretation.</b> The precisely known proportionality can calibrate the magnet.</p><p><b>Verification.</b> The ratio of frequencies equals the ratio of fields.</p><p><b>Extension.</b> At fixed frequency, a chemical shift appears as a small field offset.</p>",
    "heading": "Worked Example 11 - Proton NMR field scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A homogeneously broadened resonance has <i>T<sub>2</sub>=2.0 ms</i>. Estimate its angular-frequency scale.</p><p><b>Plan.</b> Use the order-of-magnitude inverse coherence time.</p><p><b>Solution.</b> The width scale is <i>Δω~1/T<sub>2</sub>=500 s<sup>−1</sup></i>, corresponding to about <i>80 Hz</i> after division by <i>2π</i>.</p><p><b>Interpretation.</b> Longer phase memory produces a narrower spectral line.</p><p><b>Verification.</b> Inverse seconds are radians per second for angular-frequency scale.</p><p><b>Extension.</b> Static field inhomogeneity can broaden the observed line beyond this value.</p>",
    "heading": "Worked Example 12 - Linewidth and coherence",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why does a weak field create <i>2j+1</i> lines rather than continuously many?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A component measurement has only the allowed <i>m</i> values; linear Zeeman energy maps those discrete projections to discrete energies.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can a perfectly uniform magnetic field separate a neutral Stern-Gerlach beam?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It can split energies and exert torque, but translational separation requires a field gradient.</p>"
   },
   {
    "body": "<p><b>Question.</b> What creates the detector dip in the Rabi method?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A resonant transition reverses or changes the analyzed projection, so the second inhomogeneous magnet no longer refocuses those atoms through the exit slit.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does Curie susceptibility increase on cooling?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The same Zeeman energy bias becomes larger relative to <i>k<sub>B</sub>T</i>, so the lower-energy projection gains a larger population excess.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can magnetization not exceed <i>Nμ</i> in the two-state model?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Each of the <i>N</i> particles contributes at most the field-directed component <i>μ</i>; once every one is in that state there is no further population imbalance available.</p>"
   },
   {
    "body": "<p><b>Question.</b> Is adiabatic demagnetization the same as removing the field at constant temperature?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. In the isolated reversible step entropy is nearly fixed and the sample cools; an isothermal step exchanges heat with a reservoir.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is nuclear resonance observable despite small nuclear moments?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> An enormous ensemble contributes collectively to a sharply frequency-selective change in absorbed radiofrequency power.</p>"
   },
   {
    "body": "<p><b>Question.</b> What factor must be checked when converting an NMR gyromagnetic ratio to frequency?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Determine whether it is stated for angular frequency or cycles per second; the conversion is <i>ω=2π f</i>.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<p>Quantized projection is not a classical arrow restricted to a few hidden orientations. A uniform magnetic field splits internal energies but a gradient is required for Stern-Gerlach translation. The sign of an electron's magnetic moment is opposite its spin angular momentum because of negative charge. In molecular-beam resonance, the central oscillating field drives the transition while the outer magnets select and analyze states. Magnetization is a moment density, and a small paramagnetic response is a population imbalance rather than a field-created growth of each moment. Curie's law is a weak-field, high-temperature limit and must not be extrapolated beyond saturation. Susceptibility depends on whether it is defined with <i>B</i> or <i>H</i>. Adiabatic demagnetization is an entropy-conserving cooling step, not an instantaneous switch-off or an isothermal process. NMR requires a transverse drive and careful conversion between <i>f</i> and <i>ω</i>.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>A weak magnetic field converts quantized angular-momentum projections into a finite Zeeman ladder. A field gradient then converts each state's energy slope into a Stern-Gerlach force. Rabi's apparatus adds state-selective focusing and a transverse resonant field, replacing imprecise deflection measurement with precise frequency measurement. For independent bulk moments, normalized Boltzmann weights yield a hyperbolic-tangent magnetization, Curie's inverse-temperature law in the weak-field limit, and a finite saturation moment. Magnetic entropy makes refrigeration possible: isothermal magnetization exports heat, and isolated quasi-static demagnetization cools the spin-lattice system. Nuclear moments obey the same resonance principle at smaller energy scales; collective radiofrequency absorption makes them detectable and provides accurate magnetometry. Throughout, field conventions, signs, selection rules, relaxation, interactions, and heat leaks define what the ideal formulas mean and where they stop applying.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">J_z=m\\hbar ,\\quad m=-j,-j+1,\\ldots,j,\\quad\\Delta E_m=-\\mu _zB,\\quad\\boldsymbol\\mu=g\\frac q{2m_p}\\mathbf J</span>",
    "heading": "35-1 Quantized magnetic states"
   },
   {
    "body": "<span class=\"fl-display\">U=-\\mu _zB_z,\\quad F_z=-\\frac{\\partial U}{\\partial z}=\\mu _z\\frac{\\partial B_z}{\\partial z},\\quad\\Delta z\\approx\\frac{F_z L}{m_a v^2}\\left(D+\\frac L2\\right)</span>",
    "heading": "35-2 The Stern-Gerlach experiment"
   },
   {
    "body": "<span class=\"fl-display\">\\Delta E=\\hbar \\omega_0 ,\\quad\\omega_0 =|\\gamma |B_0,\\quad P_\\mathrm{flip}=\\frac{\\Omega _1^2}{\\Omega _1^2+\\Delta^2}\\sin ^2\\left(\\frac{\\sqrt{\\Omega _1^2+\\Delta^2}\\,\\tau }2\\right)</span>",
    "heading": "35-3 The Rabi molecular-beam method"
   },
   {
    "body": "<span class=\"fl-display\">M=N\\mu \\tanh\\left(\\frac{\\mu  B}{k_BT}\\right),\\quad M\\approx\\frac{N\\mu ^2B}{k_BT},\\quad\\chi _m\\approx\\frac{\\mu_0 N\\mu ^2}{k_BT}</span>",
    "heading": "35-4 The paramagnetism of bulk materials"
   },
   {
    "body": "<span class=\"fl-display\">S=S\\left(\\frac BT\\right),\\quad\\frac{B_i}{T_i}\\approx\\frac{B_f}{T_f},\\quad T_f\\approx T_i\\frac{B_f}{B_i}</span>",
    "heading": "35-5 Cooling by adiabatic demagnetization"
   },
   {
    "body": "<span class=\"fl-display\">\\omega_0 =|\\gamma _n|B_0,\\quad hf_0=\\Delta E,\\quad\\Delta\\omega \\sim\\frac1{T_2}</span>",
    "heading": "35-6 Nuclear magnetic resonance"
   },
   {
    "body": "<ul><li><b>Magnetic quantum number.</b> Label <i>m</i> for an allowed angular-momentum projection <i>J<sub>z</sub>=m</i>ℏ.</li><li><b>Zeeman effect.</b> Field-dependent splitting of magnetic energy levels.</li><li><b>Gyromagnetic ratio.</b> Signed ratio between magnetic moment and angular momentum.</li><li><b>Stern-Gerlach analyzer.</b> Inhomogeneous-field device correlating projection with beam path.</li><li><b>State preparation.</b> Selection of a subensemble with a specified measurement outcome.</li><li><b>Larmor frequency.</b> Precession or adjacent Zeeman transition frequency in a static field.</li><li><b>Rabi frequency.</b> Drive-dependent coherent rotation rate in a resonantly driven transition.</li><li><b>Detuning.</b> Difference between drive and resonance angular frequencies.</li><li><b>Magnetization.</b> Magnetic dipole moment per unit volume.</li><li><b>Paramagnetism.</b> Positive equilibrium response of permanent moments to an applied field.</li><li><b>Curie law.</b> Weak-field susceptibility proportional to inverse absolute temperature.</li><li><b>Saturation.</b> Limit reached when the field-favored projections are almost fully populated.</li><li><b>Partition function.</b> Normalization sum of Boltzmann weights over accessible states.</li><li><b>Adiabatic demagnetization.</b> Cooling by reducing field on an approximately isolated spin system.</li><li><b>Spin temperature.</b> Temperature parameter describing near-equilibrium spin populations.</li><li><b>Nuclear magnetic resonance.</b> Resonant magnetic-dipole transitions between nuclear Zeeman states.</li><li><b>Longitudinal relaxation.</b> Recovery of the field-directed population imbalance over <i>T<sub>1</sub></i>.</li><li><b>Transverse relaxation.</b> Loss of phase coherence characterized intrinsically by <i>T<sub>2</sub></i>.</li><li><b>Linewidth.</b> Frequency range over which a resonance has appreciable response.</li><li><b>Magnetometer.</b> Instrument that infers field magnitude from a calibrated resonance.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
