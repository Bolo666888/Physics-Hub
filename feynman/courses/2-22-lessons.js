Feynman.add('2-22', 'lessons', [
 {
  "id": "1",
  "title": "Impedances",
  "page": 3,
  "groups": [
   {
    "body": "<p>How can a sinusoidally driven resistor, capacitor, and inductor be treated with one algebraic law while preserving their different phase relations? The answer is a complex ratio between voltage and current phasors. It compresses the time derivative or time integral into multiplication by a frequency-dependent number, but it does not erase the physical distinction between dissipation and reversible energy storage.</p>"
   },
   {
    "body": "<p>Take physical signals to be the real parts of complex sinusoids with time factor <span class=\"fl-inline\">e^{i\\omega t}</span>. Choose the positive voltage drop where the reference current enters each element. In a linear circuit at one frequency, after any decaying transient has died away, the element laws reduce to phasor ratios.</p><span class=\"fl-display\">\\widetilde V=Z\\widetilde I,\\quad Z_R=R,\\quad Z_L=i\\omega  L,\\quad Z_C=\\frac1{i\\omega  C}</span><p>Use peak phasors for both voltage and current or rms phasors for both. The common scale factor cancels from the impedance. The ideal expressions assume amplitude-independent element values and negligible impedance in the connecting wires.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For the resistor, <span class=\"fl-inline\">v(t)=Ri(t)</span> already gives <span class=\"fl-inline\">\\widetilde V=R\\widetilde I</span>. For the other elements the key step is differentiating the complex sinusoid.</p><span class=\"fl-display\">\\frac{d}{dt}\\left(\\widetilde I e^{i\\omega t}\\right)=i\\omega\\widetilde I e^{i\\omega t}</span><p>In <span class=\"fl-inline\">v_L=L\\,di/dt</span> this produces <span class=\"fl-inline\">\\widetilde V_L=i\\omega L\\widetilde I</span>. For a capacitor start from <span class=\"fl-inline\">q=Cv_C</span> and differentiate to find the current.</p><span class=\"fl-display\">\\widetilde I=i\\omega C\\widetilde V_C,\\qquad \\widetilde V_C=-\\frac{i}{\\omega C}\\widetilde I</span><p>Multiplying by <span class=\"fl-inline\">i</span> advances phase by a quarter cycle with the stated convention. Inductor voltage leads the current, while capacitor voltage lags it. The inductive and capacitive drops can therefore cancel in a series circuit even if both have large magnitudes.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The real part of impedance is associated with average conversion of electrical energy to heat or another irreversible channel. The imaginary part represents alternating storage and return of energy. Series impedances add because the same current crosses each element and voltages add. Parallel admittances add because the same voltage appears across each branch and currents add. A negative reactance is not negative resistance; it encodes a direction of phase rotation.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At zero frequency an ideal inductor approaches a short circuit and an ideal capacitor approaches an open circuit. The product of inductance and angular frequency has units of ohms, and the reciprocal of capacitance times angular frequency has the same units. Setting reactances equal in magnitude gives the familiar resonant scale and provides a sign-sensitive check.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A physical component has resistance, inductance, capacitance, radiation, and geometry. The ideal one-parameter descriptions apply only over a frequency band where unwanted effects are small and the component dimensions are much shorter than the wavelength. Complex amplitudes describe linear steady state; they do not directly describe switching transients or nonlinear distortion.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Impedance is not a force that consumes current. It is a complex ratio under a stated sinusoidal convention. Adding absolute values destroys cancellation between inductive and capacitive reactance, and interpreting the imaginary part as lost energy contradicts the fact that ideal reactive elements return their stored energy each cycle.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Impedance methods turn differential equations into simultaneous algebraic equations for audio networks, sensors, resonators, power systems, and matching circuits. A useful workflow is to choose one frequency, label reference directions, convert every element to impedance or admittance, solve the network, and only then recover amplitudes and phases of real time signals.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-22T-05-15.webp\" alt=\"Impedance Phasor · real · reactive · complex-plane geometry keeps amplitude and phase together\"></button><figcaption>Voltage-current phasors for resistance, inductance, and capacitance under one convention.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>At <span class=\"fl-inline\">\\omega=1000\\,\\mathrm{rad/s}</span> a coil draws <span class=\"fl-inline\">2.00\\,\\mathrm A</span> rms from a <span class=\"fl-inline\">10.0\\,\\mathrm V</span> rms supply. Current lags voltage by <span class=\"fl-inline\">36.9^\\circ</span>. Can a series resistor and inductor describe this measurement?</p><p>Choose the voltage as the phase reference. The current phasor has a negative angle, so dividing voltage by current gives a positive impedance angle. Resolve the measured impedance into components.</p><span class=\"fl-display\">|Z|=\\frac{10.0}{2.00}\\,\\Omega=5.00\\,\\Omega,</span><span class=\"fl-display\">Z=5.00(\\cos36.9^\\circ+i\\sin36.9^\\circ)\\,\\Omega\\simeq(4.00+3.00i)\\,\\Omega.</span><p>Matching <span class=\"fl-inline\">Z=R+i\\omega L</span> gives <span class=\"fl-inline\">R=4.00\\,\\Omega</span> and <span class=\"fl-inline\">L=3.00\\,\\mathrm{mH}</span>. A resistance of 5 ohms alone would give the measured current magnitude but zero lag. The phase reading lets us separate storage from dissipation.</p>",
    "heading": "Worked example - Identifying a coil from the phase lag",
    "kind": "example"
   },
   {
    "body": "<p>Repeat the measurement at twice the angular frequency with the same rms voltage. Assuming the same series model, what current magnitude and phase do you predict?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The resistance remains 4 ohms and the inductive reactance doubles to 6 ohms. The impedance magnitude is <span class=\"fl-inline\">\\sqrt{4^2+6^2}\\,\\Omega=7.21\\,\\Omega</span>. The current is <span class=\"fl-inline\">10/7.21=1.39\\,\\mathrm A</span> rms and lags by <span class=\"fl-inline\">\\tan^{-1}(6/4)=56.3^\\circ</span>. The increased lag is a second test of the inductive model.</p>"
   },
   {
    "heading": "Self-check · Change the phasor convention",
    "kind": "check",
    "body": "<p>A second observer uses <span class=\"fl-inline\">e^{-i\\omega t}</span> for the coil measurement in the example. What complex impedance does that observer assign to the coil? Has the measured current lag changed?</p>",
    "answer": "<p>Keeping the same real waveform requires conjugating the phasors. Differentiation now multiplies the complex amplitude by <span class=\"fl-inline\">-i\\omega</span>. Thus</p><span class=\"fl-display\">Z'=R-i\\omega L=(4.00-3.00i)\\,\\Omega.</span><p>With zero phase chosen for voltage, the current phasor now has angle <span class=\"fl-inline\">+36.9^\\circ</span>. Its time signal is proportional to <span class=\"fl-inline\">\\cos(-\\omega t+36.9^\\circ)=\\cos(\\omega t-36.9^\\circ)</span>. The current still lags the voltage.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Generators",
  "page": 5,
  "groups": [
   {
    "body": "<p>What voltage reaches a load when a real source has its own impedance, and how should source amplitude and phase be represented? A generator is modeled by an ideal sinusoidal electromotive force together with an internal series impedance. Loading then becomes a voltage-divider problem in the complex plane rather than a statement that the source voltage is fixed under all conditions.</p>"
   },
   {
    "body": "<p>Represent the source by an open-circuit phasor <span class=\"fl-inline\">\\tilde{V}_{s}</span> in series with internal impedance <i>Z<sub>s</sub></i>, driving load <i>Z<sub>L</sub></i>. Reference current flows from the source into the load. Both impedances are linear at the selected frequency, and the wires do not add appreciable delay. Peak or rms amplitudes may be used, but one convention must be retained throughout.</p><span class=\"fl-display\">\\widetilde I=\\frac{\\widetilde V_s}{Z_s+Z_L},\\quad\\widetilde V_L=\\widetilde V_s\\frac{Z_L}{Z_s+Z_L}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Choose the current from the ideal internal source through the source and load impedances. The sum of the two drops equals the open-circuit source voltage.</p><span class=\"fl-display\">\\widetilde V_s=\\widetilde I Z_s+\\widetilde I Z_L=\\widetilde I(Z_s+Z_L)</span><p>Divide by the sum to find the current, then multiply by <span class=\"fl-inline\">Z_L</span> to find the terminal voltage. When the load is easier to describe by its admittance <span class=\"fl-inline\">Y_L=1/Z_L</span>, divide the voltage ratio by <span class=\"fl-inline\">Z_L</span>.</p><span class=\"fl-display\">\\frac{\\widetilde V_L}{\\widetilde V_s}=\\frac{1}{1+Z_sY_L}</span><p>An open circuit has <span class=\"fl-inline\">Y_L=0</span>, so the terminal voltage approaches the source voltage. A short circuit has <span class=\"fl-inline\">Z_L=0</span>, giving short-circuit current <span class=\"fl-inline\">\\widetilde V_s/Z_s</span> for nonzero <span class=\"fl-inline\">Z_s</span>. A reactive load can shift the phase as well as the measured magnitude.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A source specification is incomplete unless the load or the open-circuit condition is known. High input impedance makes a measuring instrument disturb the source less, while deliberate impedance matching trades voltage, current, bandwidth, reflection, and available power. The internal impedance may itself be complex, so the greatest load voltage and the greatest average load power are different optimization questions.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Let the load magnitude become very large: current approaches zero and terminal voltage approaches the open-circuit source. Let the load approach zero: terminal voltage approaches zero while current approaches source voltage divided by internal impedance. These limits reveal whether the divider was inverted. Power computed from the load voltage and current must be nonnegative for a passive load.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The Thevenin source model is local to a pair of terminals, a frequency, and a linear operating range. Actual generators can saturate, clip, heat, change output impedance with frequency, or include feedback. Maximum-power results assume the source can safely supply the corresponding current and that efficiency is not the only goal.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>An ideal voltage label on a schematic is not automatically the voltage measured after a load is attached. Nor does matching mean making two complex impedances simply equal in every context; for maximum average power from a fixed Thevenin source, the load is the complex conjugate of the source impedance.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The model explains oscilloscope loading, signal-generator amplitude settings, sensor readout, amplifier interconnection, and power transfer. Measure open-circuit voltage and short-circuit current only when safe; their ratio gives an effective source impedance. A safer alternative uses two known loads and solves the divider equations.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-22T-07-18.webp\" alt=\"Generator Load · AC · network · equivalent seen here · terminal behavior can replace internal complexity\"></button><figcaption>A Thevenin generator drives a complex load, exposing internal voltage drop and phase.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A generator has a <span class=\"fl-inline\">50\\,\\Omega</span> series resistance and its dial promises <span class=\"fl-inline\">2.0\\,\\mathrm V</span> rms into a matched <span class=\"fl-inline\">50\\,\\Omega</span> load. A meter with a <span class=\"fl-inline\">1.0\\,\\mathrm{M\\Omega}</span> input reads almost 4 V when connected alone. Is the generator miscalibrated?</p><p>First recover the internal source voltage from the condition printed on the dial. With equal source and load resistances each carries half the voltage, so the open-circuit value is <span class=\"fl-inline\">4.0\\,\\mathrm V</span>. Now put the meter in place of the matched load.</p><span class=\"fl-display\">V_m=(4.0\\,\\mathrm V)\\frac{10^6}{10^6+50}\\simeq3.9998\\,\\mathrm V.</span><p>The meter draws too little current to produce an appreciable drop inside the generator. Both the dial and the reading agree with the same source model, provided the meter’s capacitance is negligible at the test frequency.</p>",
    "heading": "Worked example - Why the generator display and meter disagree",
    "kind": "example"
   },
   {
    "body": "<p>Leave the matched load in place and connect a second <span class=\"fl-inline\">50\\,\\Omega</span> input in parallel with it. What voltage do the two inputs share?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The two parallel inputs present <span class=\"fl-inline\">25\\,\\Omega</span> to the generator. The internal resistance is still <span class=\"fl-inline\">50\\,\\Omega</span>, so the loaded voltage is <span class=\"fl-inline\">4.0(25/75)=1.33\\,\\mathrm V</span> rms. Both inputs see that voltage. Each draws half the total load current.</p>"
   },
   {
    "heading": "Worked Example · A meter that loads a source at high frequency",
    "kind": "example",
    "body": "<p>Use a <span class=\"fl-inline\">4.0\\,\\mathrm V</span> rms source with <span class=\"fl-inline\">50\\,\\Omega</span> series resistance. A probe and cable contribute a total <span class=\"fl-inline\">100\\,\\mathrm{pF}</span> in parallel with a very large input resistance. Ignore the resistive loading and propagation delay. At what frequency does the measured rms voltage fall to <span class=\"fl-inline\">1/\\sqrt2</span> of the open-circuit value?</p><p><b>Solution.</b> The input admittance is approximately <span class=\"fl-inline\">i\\omega C</span>. The voltage divider gives</p><span class=\"fl-display\">\\frac{\\widetilde V_m}{\\widetilde V_s}=\\frac1{1+i\\omega R_sC},\\qquad \\left|\\frac{\\widetilde V_m}{\\widetilde V_s}\\right|=\\frac1{\\sqrt{1+(\\omega R_sC)^2}}.</span><p>The target magnitude requires <span class=\"fl-inline\">\\omega R_s C=1</span>. Convert the angular frequency to cycles per second.</p><span class=\"fl-display\">f=\\frac{1}{2\\pi(50\\,\\Omega)(100\\,\\mathrm{pF})}\\simeq31.8\\,\\mathrm{MHz}</span><p>The reading is then about <span class=\"fl-inline\">2.83\\,\\mathrm V</span> rms and lags by <span class=\"fl-inline\">45^\\circ</span>. A large dc resistance alone cannot guarantee a small ac measurement error.</p>"
   },
   {
    "heading": "Self-check · Add a second identical probe",
    "kind": "check",
    "body": "<p>At the original <span class=\"fl-inline\">31.8\\,\\mathrm{MHz}</span> test frequency, attach a second identical capacitive probe in parallel. What shared rms voltage do you expect? Use the same lumped approximation.</p>",
    "answer": "<p>The capacitances add. At the original cutoff the new <span class=\"fl-inline\">\\omega R_s C_{\\rm total}</span> is approximately <span class=\"fl-inline\">2</span>, so</p><span class=\"fl-display\">|V_m|=\\frac{4.0}{\\sqrt{1+2^2}}\\,\\mathrm V\\approx1.79\\,\\mathrm V.</span><p>The phase lag rises to <span class=\"fl-inline\">\\arctan 2\\approx63.4^\\circ</span>. The new cutoff is half the previous frequency because the product <span class=\"fl-inline\">R_sC_{\\rm total}</span> doubled.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Networks of ideal elements; Kirchhoff's rules",
  "page": 7,
  "groups": [
   {
    "body": "<p>How do the ordinary node and loop rules survive when currents and voltages are out of phase? Charge conservation still gives zero net phasor current at a node, and the electroquasistatic loop rule still gives zero net phasor voltage around a lumped circuit. Complex numbers change the arithmetic, not the conservation statements from which the rules arise.</p>"
   },
   {
    "body": "<p>Treat the network as lumped: each element has a well-defined terminal voltage, each connecting node is effectively equipotential, and propagation time across the circuit is negligible compared with <i>2π/ω</i>. Replace each ideal element by its impedance and choose current directions before writing equations. Dependent or independent sources may be included linearly.</p><span class=\"fl-display\">\\sum_k\\widetilde I_k=0\\quad\\text{at a node},\\quad\\sum_k\\widetilde V_k=0\\quad\\text{around a loop}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Enclose a junction in a small fixed surface and take currents into the node as positive. Charge conservation gives <span class=\"fl-inline\">\\sum_k I_k=dQ_{\\rm node}/dt</span>. In a lumped model any important charge storage is assigned to a capacitor. The remaining junction stores negligible charge, so its phasor currents sum to zero.</p><p>At a node of unknown potential <span class=\"fl-inline\">\\widetilde V</span>, let branch <span class=\"fl-inline\">k</span> have admittance <span class=\"fl-inline\">Y_k</span> and far-end potential <span class=\"fl-inline\">\\widetilde V_k</span>. Balance an injected current <span class=\"fl-inline\">\\widetilde I_s</span> against the <b>outgoing</b> branch currents.</p><span class=\"fl-display\">\\sum_k Y_k(\\widetilde V-\\widetilde V_k)=\\widetilde I_s</span><span class=\"fl-display\">\\widetilde V=\\frac{\\widetilde I_s+\\sum_kY_k\\widetilde V_k}{\\sum_kY_k}</span><p>The division assumes nonzero total admittance. A second node of unknown voltage supplies a second equation. In mesh analysis the unknowns are loop currents, and the sum of rises and drops around a loop is zero once all significant induced emfs are included. A changing external flux through the wiring needs an explicit source term if it is appreciable.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Every phasor equation is two real equations, one for in-phase and one for quadrature components. A network can therefore redistribute both magnitude and phase while satisfying conservation at every instant. Kirchhoff equations do not say branch current magnitudes add; the complex amplitudes add vectorially, and two large out-of-phase branch currents can produce a small source current.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Count independent unknowns and equations before solving. Verify each term in a node equation has current units and every loop term has voltage units. After solving, substitute into an unused equation or reconstruct a node balance. At very low frequency, capacitor and inductor limits should reduce the topology to a familiar direct-current circuit.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>At frequencies high enough that wire length is not negligible compared with wavelength, nodes cease to be equipotential and loops can enclose significant changing flux. Then distributed transmission-line or field descriptions replace the simple Kirchhoff model. Parasitic coupling can cause this failure earlier than a naive wavelength estimate.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Kirchhoff's rules are not purely mathematical axioms valid for every drawn schematic. They are controlled approximations derived from Maxwell's equations. A crossing of lines is not necessarily a node, and a current direction chosen for analysis need not match the final physical direction; a negative solution simply reverses the initial reference.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Complex nodal analysis handles multi-branch filters, bridge circuits, sensor interfaces, and feedback networks efficiently. The reliable sequence is topology first, reference directions second, constitutive laws third, equations fourth, and numerical calculation last. Computer algebra can solve the linear system, but it cannot repair a missing branch or an invalid lumped approximation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-22T-09-14.webp\" alt=\"Kirchhoff Phasor Network · real · reactive · complex-plane geometry keeps amplitude and phase together\"></button><figcaption>Complex node currents and loop voltages satisfy conservation in a lumped network.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>At one frequency the rms current entering a node is <span class=\"fl-inline\">5+0i</span> amperes. Two outgoing branch currents are <span class=\"fl-inline\">2+3i</span> and <span class=\"fl-inline\">1-i</span> amperes. Find the third outgoing current and interpret its phase.</p><p>All signals use the same time factor <span class=\"fl-inline\">e^{i\\omega t}</span>. Charge conservation must hold at every instant. At this frequency that requires separate balance of the cosine and sine coefficients, exactly what complex addition enforces.</p><span class=\"fl-display\">\\widetilde I_3=5-(2+3i)-(1-i)=2-2i\\ \\mathrm A.</span><p>The third branch carries <span class=\"fl-inline\">2\\sqrt2\\,\\mathrm A</span> rms at <span class=\"fl-inline\">-45^\\circ</span>. Adding the three outgoing phasors returns 5 A with zero imaginary part. Their magnitudes alone sum to more than 5 A because the peaks occur at different times.</p>",
    "heading": "Worked example - Finding a missing branch current",
    "kind": "example"
   },
   {
    "body": "<p>Two branches in parallel carry rms currents <span class=\"fl-inline\">+4i</span> A and <span class=\"fl-inline\">-4i</span> A. What would an ideal ammeter in the common feed read? Can either branch still store energy?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The feed current vanishes at every instant because the two phasors are opposite. At ideal parallel resonance an inductor and capacitor can carry those currents while exchanging energy through the common nodes. Real losses require a small in-phase feed current to maintain the oscillation.</p>"
   },
   {
    "heading": "Self-check · Average two phasors at a node",
    "kind": "check",
    "body": "<p>A floating node connects through equal resistors to ideal source nodes at <span class=\"fl-inline\">6\\,\\mathrm V</span> and <span class=\"fl-inline\">8i\\,\\mathrm V</span> rms relative to ground. A meter draws negligible current. What phasor does it measure, and how can you verify the current balance?</p>",
    "answer": "<p>Equal conductances give equal weights. The complex average is</p><span class=\"fl-display\">\\widetilde V=\\frac{6+8i}{2}\\,\\mathrm V=(3+4i)\\,\\mathrm V.</span><p>The meter reads <span class=\"fl-inline\">5.0\\,\\mathrm V</span> rms, with phase <span class=\"fl-inline\">53.1^\\circ</span> relative to the real reference. The two outward voltage drops are <span class=\"fl-inline\">(-3+4i)\\,\\mathrm V</span> and <span class=\"fl-inline\">(3-4i)\\,\\mathrm V</span>. Dividing by the common resistance gives equal and opposite currents. Averaging the two magnitudes would give the wrong result of <span class=\"fl-inline\">7\\,\\mathrm V</span>.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Equivalent circuits",
  "page": 9,
  "groups": [
   {
    "body": "<p>Can a complicated linear network be replaced, at two accessible terminals, by a simpler source and impedance without changing the load's experience? Yes. Its open-circuit voltage and driving-point impedance determine a Thevenin equivalent; an equivalent current source in parallel with the same impedance gives the Norton form.</p>"
   },
   {
    "body": "<p>Consider a linear two-terminal network at one angular frequency. Independent sources, dependent linear sources, and impedances may appear internally. The load sees only terminal voltage and current. Define <span class=\"fl-inline\">\\tilde{V}_{\\rm th}</span> as open-circuit voltage and <i>Z<sub>th</sub></i> as the terminal impedance found with independent sources deactivated or by a test source when dependent sources remain.</p><span class=\"fl-display\">\\widetilde V=\\widetilde V_\\mathrm{th}-Z_\\mathrm{th}\\widetilde I,\\quad\\widetilde I_N=\\frac{\\widetilde V_\\mathrm{th}}{Z_\\mathrm{th}}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Define positive load current as flowing <b>out</b> of the network. At zero current the port voltage equals <span class=\"fl-inline\">\\widetilde V_{\\rm th}</span>. Superposition separates that source contribution from the change in voltage caused by the load current. With a fixed linear network the slope is <span class=\"fl-inline\">-Z_{\\rm th}</span>.</p><span class=\"fl-display\">\\widetilde V=\\widetilde V_{\\rm th}-Z_{\\rm th}\\widetilde I</span><p>For finite, nonzero <span class=\"fl-inline\">Z_{\\rm th}</span>, solve for the current.</p><span class=\"fl-display\">\\widetilde I=\\frac{\\widetilde V_{\\rm th}}{Z_{\\rm th}}-\\frac{\\widetilde V}{Z_{\\rm th}}</span><p>The first term is the Norton source current. The second is the current diverted into its parallel impedance. Both descriptions give the same terminal law.</p><p>To find <span class=\"fl-inline\">Z_{\\rm th}</span> by a test, set independent sources to zero and leave dependent sources operating. A test current entering the positive port terminal has the opposite reference direction to the load current. Thus <span class=\"fl-inline\">Z_{\\rm th}=\\widetilde V_{\\rm test}/\\widetilde I_{\\rm test}</span> with a positive sign.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Equivalence is a statement about terminal behavior, not internal fields, currents, heat, or stored energy. Two networks may look and behave very differently inside yet give identical voltage-current pairs at the chosen port. The equivalent also depends on frequency: a single resistor generally cannot replace a reactive network over an entire band.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Open the port and confirm the equivalent returns the measured open-circuit voltage. Short the port when safe and verify the predicted current. Attach a test load and compare both terminal voltage and current. The dimensions of the slope are ohms, and passive networks should not acquire negative dissipation through an algebra mistake.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Nonlinear components do not have a global Thevenin equivalent, though a small-signal linearization can have a local one. Time-varying networks can mix frequencies, so independent single-frequency equivalents fail. Multiport networks require matrices rather than one impedance number.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Equivalent does not mean identical everywhere. Deactivating an ideal voltage source means replacing it with a short circuit, while deactivating an ideal current source means an open circuit; deleting both without regard to type changes the topology. Dependent sources must remain active during a test-source calculation.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Equivalent circuits simplify repeated load studies, measurement loading estimates, matching, fault analysis, and sensor calibration. They also expose which parameter is actually measurable at the port and keep a large schematic from obscuring the physical relation between source, internal impedance, and load.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-22T-11-16.webp\" alt=\"Thevenin Equivalent · AC · network · equivalent seen here · terminal behavior can replace internal complexity\"></button><figcaption>A complicated linear two-terminal network and its terminally equivalent source model.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A linear one-port has an open-circuit voltage of 6 V. With independent sources set to zero, its port contains a <span class=\"fl-inline\">1.0\\,\\mathrm{k\\Omega}</span> resistor in parallel with a controlled current sink drawing <span class=\"fl-inline\">(0.50\\,\\mathrm{mS})V</span> for port voltage <span class=\"fl-inline\">V</span>. Find the equivalent resistance and the output into <span class=\"fl-inline\">2.0\\,\\mathrm{k\\Omega}</span>.</p><p>Keep the controlled source active and impose a 1 V test voltage. The resistor draws 1.0 mA and the controlled branch draws 0.50 mA. The port resistance is</p><span class=\"fl-display\">R_{\\rm th}=\\frac{1.0\\,\\mathrm V}{1.50\\,\\mathrm{mA}}\\simeq667\\,\\Omega.</span><p>Restore the independent sources. The equivalent 6 V source drives the new load through that resistance.</p><span class=\"fl-display\">V_L=6\\,\\mathrm V\\frac{2000}{2000+667}\\simeq4.50\\,\\mathrm V.</span><p>Opening the controlled branch during the test would erase part of the response to the test voltage.</p>",
    "heading": "Worked example - Testing the port of a circuit with a controlled source",
    "kind": "example"
   },
   {
    "body": "<p>If the controlled source delivers <span class=\"fl-inline\">0.50\\,\\mathrm{mA}</span> into the positive port terminal at a 1 V test voltage, what input resistance does the test now give?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The controlled source supplies half of the resistor’s 1 mA demand. The external test source supplies only 0.50 mA, giving <span class=\"fl-inline\">R_{\\rm in}=1\\,\\mathrm V/(0.50\\,\\mathrm{mA})=2.0\\,\\mathrm{k\\Omega}</span>. Reversing the current arrow changed an addition of conductances into a subtraction.</p>"
   },
   {
    "heading": "Worked Example · Measure a complex source with two resistors",
    "kind": "example",
    "body": "<p>At one frequency the terminal rms voltage is <span class=\"fl-inline\">(6-2i)\\,\\mathrm V</span> across <span class=\"fl-inline\">10\\,\\Omega</span> and <span class=\"fl-inline\">(8-2i)\\,\\mathrm V</span> across <span class=\"fl-inline\">20\\,\\Omega</span>. Both phasors use the same phase reference. Recover the open-circuit voltage and source impedance.</p><p><b>Solution.</b> Divide each voltage by its load to find the outgoing current. The results are <span class=\"fl-inline\">(0.6-0.2i)\\,\\mathrm A</span> and <span class=\"fl-inline\">(0.4-0.1i)\\,\\mathrm A</span>. Subtract the terminal laws to eliminate the unknown internal voltage.</p><span class=\"fl-display\">Z_{\\rm th}=\\frac{\\widetilde V_2-\\widetilde V_1}{\\widetilde I_1-\\widetilde I_2}=\\frac{2}{0.2-0.1i}\\,\\Omega</span><span class=\"fl-display\">=(8+4i)\\,\\Omega.</span><p>Recover the intercept using either reading.</p><span class=\"fl-display\">\\widetilde V_{\\rm th}=\\widetilde V_1+Z_{\\rm th}\\widetilde I_1=(11.6-1.2i)\\,\\mathrm V</span><p>Using a separate phase reference for each measurement would invalidate the complex subtraction.</p>"
   },
   {
    "heading": "Self-check · Predict a third load without reopening the source",
    "kind": "check",
    "body": "<p>For this measured source, find the current when <span class=\"fl-inline\">Z_L=(12-4i)\\,\\Omega</span>. Does cancellation of the series reactances imply that the current phasor has zero angle relative to the original reference?</p>",
    "answer": "<p>The sum is <span class=\"fl-inline\">(8+4i)+(12-4i)=20</span> ohms. Thus</p><span class=\"fl-display\">\\widetilde I=\\frac{11.6-1.2i}{20}\\,\\mathrm A=(0.58-0.06i)\\,\\mathrm A.</span><p>The current is in phase with the internal source voltage. That voltage already has a negative angle relative to the chosen reference, so the current does too.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Energy",
  "page": 11,
  "groups": [
   {
    "body": "<p>How is energy transfer represented when voltage and current are not in phase? Instantaneous power is still their product. Cycle averaging separates the in-phase component, which transfers net energy, from the quadrature component, which represents energy borrowed and returned by electric or magnetic storage.</p>"
   },
   {
    "body": "<p>Use rms phasors for sinusoidal steady state, with load voltage <span class=\"fl-inline\">\\tilde{V}</span>, current <span class=\"fl-inline\">\\tilde{I}</span>, and impedance <i>Z=R+iX</i>. Passive reference directions are assumed. The conjugate appears because average power must depend on the phase difference rather than the sum of phases. Reactive power is a signed bookkeeping quantity, not additional conserved energy.</p><span class=\"fl-display\">\\widetilde S=\\widetilde V\\widetilde I^*=P+iQ,\\quad P=V_{\\mathrm{rms}}I_{\\mathrm{rms}}\\cos \\phi =I_{\\mathrm{rms}}^2R</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">V,I</span> be rms magnitudes. Use <span class=\"fl-inline\">v(t)=\\sqrt2V\\cos(\\omega t+\\alpha)</span> and <span class=\"fl-inline\">i(t)=\\sqrt2I\\cos(\\omega t+\\beta)</span>. Apply the product-to-sum identity before averaging the instantaneous power.</p><span class=\"fl-display\">v(t)i(t)=VI[\\cos(\\alpha-\\beta)+\\cos(2\\omega t+\\alpha+\\beta)]</span><p>The second term averages to zero over a full period. The first gives <span class=\"fl-inline\">P=VI\\cos(\\alpha-\\beta)</span>. Complex conjugation of the current phasor produces this phase <b>difference</b>.</p><span class=\"fl-display\">\\widetilde V\\widetilde I^*=VI e^{i(\\alpha-\\beta)}=|\\widetilde I|^2(R+iX)</span><p>The imaginary part <span class=\"fl-inline\">Q=I^2X</span> gives the signed reactive power. A purely reactive element has zero mean power even though its instantaneous power can be large. With peak phasors the complex product needs an extra factor of one half.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A resistor has positive average power because voltage and current are in phase. An ideal inductor or capacitor has zero average power, even though instantaneous power alternates in sign and stored energy changes. The magnitude of complex power combines real and reactive components, while power factor measures how effectively current amplitude contributes to average transfer.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For a pure resistor, phase is zero and the familiar direct-current power formula returns. For an ideal reactance, phase is plus or minus one quarter cycle and the cosine vanishes. The average power delivered by the source must equal the sum dissipated in passive resistances. Never mix peak voltage with rms current in the same formula.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The compact formulas assume single-frequency sinusoids. Nonsinusoidal signals require a Fourier sum and careful treatment of harmonics. Reactive power terminology is useful for periodic power systems but does not replace a time-domain energy balance or account automatically for nonlinear devices.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Current can be large while average power is zero in a purely reactive element; this does not mean no energy moves. Energy flows into storage during part of the cycle and returns later. Conversely, using the magnitude of complex power as heat overestimates dissipation whenever power factor is below one.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Power-factor correction adds reactance that cancels unwanted source-current quadrature at a chosen frequency. Wattmeters measure the in-phase energy transfer, while voltage and current meters alone cannot determine it without phase information. Energy reasoning also checks whether a proposed equivalent circuit is passive and physically plausible.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-22T-13-16.webp\" alt=\"Ac Power Triangle · real · reactive · complex-plane geometry keeps amplitude and phase together\"></button><figcaption>Real, reactive, and apparent power form a phase-sensitive right triangle.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A load draws <span class=\"fl-inline\">5.0\\,\\mathrm A</span> rms from <span class=\"fl-inline\">120\\,\\mathrm V</span> rms at a lagging power factor of 0.80. An ideal capacitor is connected in parallel. How much source current can it save at this frequency?</p><p>Take voltage as the real axis. The current’s in-phase component is <span class=\"fl-inline\">5(0.80)=4.0\\,\\mathrm A</span>. Its perpendicular component has magnitude <span class=\"fl-inline\">\\sqrt{5^2-4^2}=3.0\\,\\mathrm A</span>. Lag puts this component below the real axis.</p><span class=\"fl-display\">\\widetilde I_L=(4-3i)\\,\\mathrm A,\\qquad P=(120)(4)\\,\\mathrm W=480\\,\\mathrm W.</span><p>A capacitor supplying <span class=\"fl-inline\">+3i</span> amperes cancels the quadrature current at the source. The source now supplies 4 A, while the load still draws 5 A and receives 480 W. At 60 Hz the required capacitance is <span class=\"fl-inline\">3/(2\\pi\\cdot60\\cdot120)\\,\\mathrm F</span>, about <span class=\"fl-inline\">66\\,\\mu\\mathrm F</span>.</p>",
    "heading": "Worked example - Reducing the current without reducing useful power",
    "kind": "example"
   },
   {
    "body": "<p>With the same feeder resistance, what fraction of the original feeder heating remains after that correction? Assume the load voltage stays fixed.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The feeder carries the source current. Its Joule loss changes from <span class=\"fl-inline\">5^2R</span> to <span class=\"fl-inline\">4^2R</span>, so <span class=\"fl-inline\">16/25=0.64</span> remains. The 36 percent saving applies to the feeder loss. The load’s own real power is unchanged.</p>"
   },
   {
    "heading": "Self-check · Move the zero of time",
    "kind": "check",
    "body": "<p>The rms voltage phasor is <span class=\"fl-inline\">120\\,\\mathrm V</span> and the current is <span class=\"fl-inline\">(4-3i)\\,\\mathrm A</span>. Both phasors are rotated by <span class=\"fl-inline\">60^\\circ</span> when the time reference changes. What happens to the real and reactive powers? What would go wrong without the conjugate?</p>",
    "answer": "<p>Before the shift the complex power is</p><span class=\"fl-display\">\\widetilde S=120(4+3i)\\,\\mathrm{VA}=(480+360i)\\,\\mathrm{VA}.</span><p>After the shift the voltage contributes a factor <span class=\"fl-inline\">e^{i\\pi/3}</span> and the conjugated current contributes <span class=\"fl-inline\">e^{-i\\pi/3}</span>. They cancel. The load still absorbs <span class=\"fl-inline\">480\\,\\mathrm W</span> with <span class=\"fl-inline\">360\\,\\mathrm{var}</span> of reactive power. Without conjugation the product would rotate by <span class=\"fl-inline\">120^\\circ</span> merely because the clock was reset.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "A ladder network",
  "page": 13,
  "groups": [
   {
    "body": "<p>What happens when a repeating series-shunt cell is extended many times? A ladder network is a bridge between a small lumped circuit and a distributed line. Its input impedance can approach a fixed value because removing the first cell leaves a network identical to the original infinite remainder.</p>"
   },
   {
    "body": "<p>Form a cell from a series impedance <span class=\"fl-inline\">Z_1</span> followed by a shunt <span class=\"fl-inline\">Z_2</span>. Attach an identical infinite sequence of cells to its output. Assume linear lumped elements and denote the impedance looking into this repeated structure by <span class=\"fl-inline\">Z_{\\rm in}</span>. After the first series element the shunt is in parallel with the entire remaining ladder. Its input must therefore satisfy</p><span class=\"fl-display\">Z_\\mathrm{in}=Z_1+\\frac{Z_2Z_\\mathrm{in}}{Z_2+Z_\\mathrm{in}}</span><p>An infinite ladder also needs a physical condition at the distant end. In a propagating band choose the solution carrying energy away from the source. A useful way of selecting the response is to include small positive losses and then take the lossless limit.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Put <span class=\"fl-inline\">Z=Z_{\\rm in}</span> and multiply the recurrence by <span class=\"fl-inline\">Z_2+Z</span>, assumed nonzero. Expanding <span class=\"fl-inline\">(Z-Z_1)(Z_2+Z)=Z_2Z</span> cancels the equal cross terms and leaves</p><span class=\"fl-display\">Z^2-Z_1 Z-Z_1Z_2=0.</span><p>The two algebraic candidates are</p><span class=\"fl-display\">Z=\\frac{Z_1\\pm\\sqrt{Z_1^2+4Z_1Z_2}}{2}.</span><p>For two positive resistances the positive root is the only passive choice. For purely imaginary elements the real parts of both candidates may vanish. Then passivity alone at that frequency need not distinguish the two. Check the spatial behavior of the chosen wave or continue from a weakly lossy model. In every case verify the original recurrence, especially near a singular denominator.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>An infinite lossless ladder can present a real part of impedance to the source. In a propagating band each cell passes energy onward. With no incoming wave from infinity the input supplies real power even though no element dissipates it.</p><p>A finite ladder can return power by reflection from its termination. If the termination equals the fixed-point impedance, adding a complete cell leaves the input exactly unchanged in the model. A mismatched, lossless finite ladder need not approach the infinite input at a single frequency as cells are added.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Substitute a proposed input back into the original series-parallel recurrence. For example, when the shunt is shorted, the only input impedance is <span class=\"fl-inline\">Z_1</span>. The quadratic alone would also produce a zero root, which can make the original denominator vanish.</p><p>For positive resistance values, iterate the recurrence from an open end and from a shorted end and compare their approach to the passive solution. Terminating the ideal finite chain in its exact fixed-point impedance makes the input independent of the number of complete cells at that frequency.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>An actually finite ladder depends on its termination and can show resonances. At frequencies where a cell is no longer electrically small, the assumed lumped element model fails. Component loss and tolerance change the fixed point and smooth ideal pass-stop transitions.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A real input impedance does not prove that resistors are present locally. It can represent irreversible escape of energy to infinity or, in practice, to a matched termination. Selecting a quadratic root only because it is positive numerically can be wrong when impedance is complex; passivity and limiting cases decide.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Iterated networks model artificial transmission lines, delay structures, filters, and impedance transformers. The self-consistency method is also a general tool for recursive physical systems: identify the repeated remainder, write a fixed-point equation, and use physics to choose among algebraic solutions.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-22T-14-14.webp\" alt=\"Ladder Filter · repeated cells become a distributed wave medium\"></button><figcaption>A repeated ladder links self-consistent input impedance with frequency filtering.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Each cell consists of a <span class=\"fl-inline\">1\\,\\mathrm{k\\Omega}</span> resistor in series followed by another <span class=\"fl-inline\">1\\,\\mathrm{k\\Omega}</span> resistor to ground. Find a terminating resistor that makes adding another cell invisible at the input.</p><p>Measure all resistances in kilohms and call the termination <span class=\"fl-inline\">x</span>. The shunt leg is in parallel with <span class=\"fl-inline\">x</span>, so one more cell changes the input to <span class=\"fl-inline\">1+x/(1+x)</span>. Demand that it equal <span class=\"fl-inline\">x</span>.</p><span class=\"fl-display\">x=1+\\frac{x}{1+x},\\qquad x^2-x-1=0.</span><p>The passive solution is <span class=\"fl-inline\">x=(1+\\sqrt5)/2\\simeq1.618</span>. With this termination, the last cell and its load look like <span class=\"fl-inline\">1.618\\,\\mathrm{k\\Omega}</span>, so the argument repeats toward the input. The negative root would require an active termination.</p>",
    "heading": "Worked example - Adding a section without changing the input",
    "kind": "example"
   },
   {
    "body": "<p>Start with an open end instead. What input resistances do one and two cells give? Do they move toward the fixed value?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The first cell ends in just its own shunt, giving <span class=\"fl-inline\">1+1=2\\,\\mathrm{k\\Omega}</span>. The next sees that value in parallel with its shunt, giving <span class=\"fl-inline\">1+2/3=1.667\\,\\mathrm{k\\Omega}</span>. A third gives <span class=\"fl-inline\">1.625\\,\\mathrm{k\\Omega}</span>. The distant open end has progressively less influence on the input.</p>"
   },
   {
    "heading": "Worked Example · A lossless ladder with real input power",
    "kind": "example",
    "body": "<p>Each cell has a series inductor <span class=\"fl-inline\">L</span> followed by a shunt capacitor <span class=\"fl-inline\">C</span>. With <span class=\"fl-inline\">e^{i\\omega t}</span> phasors and no wave incident from infinity, find the input impedance at <span class=\"fl-inline\">\\omega=1/\\sqrt{LC}</span>.</p><p><b>Solution.</b> Here <span class=\"fl-inline\">Z_1=i\\omega L</span>, <span class=\"fl-inline\">Z_2=1/(i\\omega C)</span> and <span class=\"fl-inline\">Z_1Z_2=L/C</span>. Below the frequency <span class=\"fl-inline\">2/\\sqrt{LC}</span> the root with positive real part is</p><span class=\"fl-display\">Z=\\sqrt{\\frac LC-\\frac{\\omega^2L^2}{4}}+\\frac{i\\omega L}{2}.</span><p>At the specified frequency <span class=\"fl-inline\">\\omega L=\\sqrt{L/C}</span>. Therefore</p><span class=\"fl-display\">Z=\\frac{\\sqrt3+i}{2}\\sqrt{\\frac LC}.</span><p>For <span class=\"fl-inline\">L=1.0\\,\\mathrm{mH}</span> and <span class=\"fl-inline\">C=0.10\\,\\mu\\mathrm F</span>, this is about <span class=\"fl-inline\">(86.6+50.0i)\\,\\Omega</span>. A <span class=\"fl-inline\">0.10\\,\\mathrm A</span> rms input carries <span class=\"fl-inline\">0.866\\,\\mathrm W</span> along the ladder. The positive real part measures the transport of energy down the chain.</p>"
   },
   {
    "heading": "Self-check · Follow the wave by one cell",
    "kind": "check",
    "body": "<p>At <span class=\"fl-inline\">\\omega=1/\\sqrt{LC}</span> in this ladder, what is the voltage ratio from one cell entrance to the next? Does the amplitude decrease?</p>",
    "answer": "<p>The series inductor drops <span class=\"fl-inline\">i\\omega L\\widetilde I</span>, where <span class=\"fl-inline\">\\widetilde I=\\widetilde V_{\\rm in}/Z</span>. Hence</p><span class=\"fl-display\">\\frac{\\widetilde V_{\\rm next}}{\\widetilde V_{\\rm in}}=1-\\frac{i\\omega L}{Z}=\\frac12-i\\frac{\\sqrt3}{2}.</span><p>Its magnitude is one and its phase is <span class=\"fl-inline\">-60^\\circ</span>. In this ideal traveling wave each cell has the same voltage amplitude with an additional phase delay. An absorbing termination at the far end of a finite chain can receive the power.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Filters",
  "page": 15,
  "groups": [
   {
    "body": "<p>How can a circuit pass selected frequency ranges while suppressing others? Frequency-dependent impedances redistribute voltage and current. Poles, zeros, and asymptotic limits reveal low-pass, high-pass, band-pass, or stop-band behavior without requiring a separate time-domain solution for every sinusoid.</p>"
   },
   {
    "body": "<p>Define transfer function <i>H(iω)=</i><span class=\"fl-inline\">\\tilde{V}_{\\rm out}</span><i>/</i><span class=\"fl-inline\">\\tilde{V}_{\\rm in}</span> for a linear time-invariant network with specified source and load impedances. Begin with ideal components, then include loading and loss. A frequency response includes both magnitude and phase; cutoff conventions must be stated.</p><span class=\"fl-display\">H_{RC}(i\\omega )=\\frac1{1+i\\omega  RC},\\quad |H_{RC}|=\\frac1{\\sqrt{1+(\\omega  RC)^2}}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Put the output across the capacitor of a series <span class=\"fl-inline\">RC</span> circuit. For an ideal voltage source and negligible load current the voltage divider gives</p><span class=\"fl-display\">H=\\frac{1/(i\\omega C)}{R+1/(i\\omega C)}=\\frac1{1+i\\omega RC}.</span><p>With <span class=\"fl-inline\">x=\\omega RC</span>, multiply numerator and denominator by <span class=\"fl-inline\">1-ix</span>. The result <span class=\"fl-inline\">H=(1-ix)/(1+x^2)</span> has phase <span class=\"fl-inline\">-\\arctan x</span> and magnitude <span class=\"fl-inline\">1/\\sqrt{1+x^2}</span>. At <span class=\"fl-inline\">x=1</span>, <span class=\"fl-inline\">H=(1-i)/2</span>, so the output magnitude is <span class=\"fl-inline\">1/\\sqrt2</span> of its low-frequency value and the phase lag is <span class=\"fl-inline\">45^\\circ</span>.</p><p>A finite resistance <span class=\"fl-inline\">R_L</span> connected across the capacitor takes current from the same node. The total shunt admittance is <span class=\"fl-inline\">1/R_L+i\\omega C</span>. Its loaded transfer function can be written</p><span class=\"fl-display\">H_L=\\frac{1}{1+R/R_L+i\\omega RC}</span><span class=\"fl-display\">=\\frac{R_L}{R+R_L}\\frac{1}{1+i\\omega(R\\parallel R_L)C}.</span><p>The first factor sets the passband gain. The pole depends on the resistance seen by the capacitor with the input source set to zero.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A filter does not label a frequency as absolutely present or absent; it gives a continuous amplitude and phase response under specified loading. First-order circuits roll off gradually. Resonant networks can produce sharper selection because inductive and capacitive effects cancel near a central frequency, while loss sets bandwidth and peak height.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>At zero frequency the low-pass capacitor is open and output approaches input. At very high frequency it approaches a short and output tends to zero. The combination angular frequency times resistance times capacitance is dimensionless. At cutoff the squared magnitude equals one half, matching the half-power definition only for unchanged load resistance.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Ideal transfer functions omit source resistance, load impedance, parasitics, saturation, noise, and component tolerances. A sharp transition requires greater order or an active process and generally brings phase delay. Causality constrains magnitude and phase together; one cannot specify them independently over all frequencies.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Cutoff does not mean output suddenly becomes zero. The minus-three-decibel point is a convention for a simple response, and decibels for voltage ratios use a different logarithmic factor from power ratios. A filter's behavior can change substantially when a measuring instrument loads its output.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Plotting response on logarithmic axes exposes break frequencies and slopes. Filters isolate signals, suppress noise, shape feedback, and define measurement bandwidth. A disciplined design includes source and load impedances and checks time-domain consequences such as settling, overshoot, and pulse distortion.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>A low-pass filter uses a <span class=\"fl-inline\">10\\,\\mathrm{k\\Omega}</span> series resistor and a <span class=\"fl-inline\">10\\,\\mathrm{nF}</span> shunt capacitor. A sensor with <span class=\"fl-inline\">10\\,\\mathrm{k\\Omega}</span> input resistance is connected across the capacitor. Find the low-frequency gain and the new corner frequency.</p><p>At zero frequency the capacitor draws no current. The two resistors divide the source voltage equally, giving gain <span class=\"fl-inline\">1/2</span>. To find the decay time, set the ideal source voltage to zero. Looking out from the capacitor, the two resistors are now in parallel.</p><span class=\"fl-display\">R_{\\rm eff}=5.0\\,\\mathrm{k\\Omega},\\qquad \\tau=R_{\\rm eff}C=50\\,\\mu\\mathrm s.</span><span class=\"fl-display\">H(i\\omega)=\\frac{1/2}{1+i\\omega\\tau},\\qquad f_c=\\frac1{2\\pi\\tau}\\simeq3.18\\,\\mathrm{kHz}.</span><p>Loading halves the low-frequency output and doubles the corner frequency. The corner is defined relative to the new passband gain.</p>",
    "heading": "Worked example - How a measuring instrument moves a filter’s corner",
    "kind": "example"
   },
   {
    "body": "<p>For a 2.0 V rms input, what does the sensor read at the new corner? What is the output phase relative to the source?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The passband output is 1.0 V rms. At <span class=\"fl-inline\">\\omega\\tau=1</span> the denominator <span class=\"fl-inline\">1+i</span> has magnitude <span class=\"fl-inline\">\\sqrt2</span> and angle <span class=\"fl-inline\">45^\\circ</span>. Division gives <span class=\"fl-inline\">0.707\\,\\mathrm V</span> rms at <span class=\"fl-inline\">-45^\\circ</span>. Using the input voltage as the passband output would miss the resistive divider.</p>"
   },
   {
    "heading": "Self-check · Two buffered low-pass stages",
    "kind": "check",
    "body": "<p>Two identical unloaded <span class=\"fl-inline\">RC</span> stages are separated by an ideal voltage buffer with unity gain. Each has corner frequency <span class=\"fl-inline\">f_c</span>. At what fraction of <span class=\"fl-inline\">f_c</span> does the complete filter first fall to <span class=\"fl-inline\">1/\\sqrt2</span> of its zero-frequency magnitude?</p>",
    "answer": "<p>The buffer prevents the second stage from loading the first. The complex gains multiply. Put <span class=\"fl-inline\">x=f/f_c</span>.</p><span class=\"fl-display\">|H_{\\rm pair}|=\\frac1{1+x^2}=\\frac1{\\sqrt2}</span><span class=\"fl-display\">x=\\sqrt{\\sqrt2-1}\\approx0.644</span><p>At the original single-stage corner the combined magnitude is already <span class=\"fl-inline\">1/2</span>, and the phase lag is <span class=\"fl-inline\">90^\\circ</span>. Directly connecting the stages without a buffer would change the voltage divider.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Other circuit elements",
  "page": 16,
  "groups": [
   {
    "body": "<p>How can transformers, mutual inductors, controlled sources, and practical devices enter the same complex-network language? Each linear element contributes terminal relations that may couple more than one branch. Impedance then becomes a matrix or a transformed load rather than a single isolated number.</p>"
   },
   {
    "body": "<p>For two magnetically coupled coils, use self-inductances <i>L<sub>1</sub>,L<sub>2</sub></i>, mutual inductance <i>M</i>, dot conventions, and linear magnetic response. An ideal transformer has turns ratio <i>n=N<sub>1</sub>/N<sub>2</sub></i>, no leakage, no loss, and perfect coupling. Real devices require winding resistance, leakage inductance, magnetizing inductance, and core loss.</p><span class=\"fl-display\">\\widetilde V_1=i\\omega  L_1\\widetilde I_1+i\\omega  M\\widetilde I_2,\\quad Z_\\mathrm{seen}=n^2Z_L</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For a pair of coupled inductors, choose the two currents into the dotted terminals and measure voltages from dot to undotted end. In addition to the first winding relation above, the second obeys</p><span class=\"fl-display\">\\widetilde V_2=i\\omega M\\widetilde I_1+i\\omega L_2\\widetilde I_2.</span><p>The common sign of the cross terms is tied to these references. For the ideal transformer limit, assume negligible magnetizing current and no loss or leakage. Let <span class=\"fl-inline\">n=N_1/N_2</span> and take the secondary <b>load</b> current <span class=\"fl-inline\">\\widetilde I_L</span> out of the dot, so <span class=\"fl-inline\">\\widetilde I_L=-\\widetilde I_2</span>. The voltage ratio and ampere-turn balance give</p><span class=\"fl-display\">\\widetilde V_1=n\\widetilde V_2,\\qquad \\widetilde I_1=\\widetilde I_L/n.</span><p>Divide the equations to get <span class=\"fl-inline\">\\widetilde V_1/\\widetilde I_1=n^2Z_L</span>. Multiply the voltage by the conjugate current instead to verify <span class=\"fl-inline\">\\widetilde V_1\\widetilde I_1^*=\\widetilde V_2\\widetilde I_L^*</span>. The ideal transformer changes impedance without changing complex power.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Coupled elements transfer energy without direct conductive connection and can transform impedance as well as voltage. Matrix terminal laws are the natural extension of scalar impedance. Real transformers demonstrate why an element symbol is a model: different imperfections dominate at low frequency, midband, high frequency, and large amplitude.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Reflected impedance has units of ohms and scales with the square, not the first power, of turns ratio. In the ideal model input power equals output power. Mutual inductance magnitude cannot exceed the geometric mean of self-inductances for a passive pair. Reversing one dot reverses the mutual sign but not the self terms.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Core nonlinearity, hysteresis, eddy currents, leakage flux, interwinding capacitance, insulation, and finite bandwidth limit the ideal transformer. Controlled sources and active elements require an external energy supply and can present negative incremental resistance without violating global energy conservation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A transformer does not create power when it raises voltage; current falls correspondingly in the ideal case. Impedance reflection uses the square of turns ratio. A negative small-signal resistance is not an ordinary passive resistor with a forbidden sign but a terminal behavior powered by another source.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Transformers match loads, isolate circuits, reject common-mode signals, and move voltage-current levels. Coupled-inductor models also describe sensors and communication links. Always declare dots, current directions, and the frequency band before applying a two-port relation.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>An ideal transformer connects a resistive <span class=\"fl-inline\">8\\,\\Omega</span> load to a source that should see <span class=\"fl-inline\">200\\,\\Omega</span>. Which winding needs more turns?</p><p>Let <span class=\"fl-inline\">n=N_p/N_s</span>. Equal flux per turn gives <span class=\"fl-inline\">V_p=nV_s</span>. For an ideal transformer input and output power agree, so the current magnitudes obey <span class=\"fl-inline\">I_p=I_s/n</span>. Divide voltage by current at the primary.</p><span class=\"fl-display\">Z_{\\rm in}=\\frac{V_p}{I_p}=n^2\\frac{V_s}{I_s}=n^2 Z_L.</span><p>Hence <span class=\"fl-inline\">n=\\sqrt{200/8}=5</span>, with more turns on the primary. A 10 V rms primary voltage gives 2 V on the secondary and a load current of 0.25 A. The primary draws 0.050 A. Both sides transfer 0.50 W.</p>",
    "heading": "Worked example - Making an eight-ohm load look like two hundred ohms",
    "kind": "example"
   },
   {
    "body": "<p>Keep the same transformer and replace the load with <span class=\"fl-inline\">(8+6i)\\,\\Omega</span>. Does the turns ratio remove the phase angle?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>At a fixed frequency the same voltage and current ratios apply to phasors with consistent terminal references. Multiplying the entire impedance by 25 gives <span class=\"fl-inline\">(200+150i)\\,\\Omega</span>. Its argument is unchanged because the multiplier is real and positive. Additional reactive compensation would be needed to present a purely real input.</p>"
   },
   {
    "heading": "Self-check · Does perfect coupling guarantee the ideal input current?",
    "kind": "check",
    "body": "<p>A transformer with <span class=\"fl-inline\">n=5</span> has an <span class=\"fl-inline\">8\\,\\Omega</span> secondary load. Model its primary by the reflected load in parallel with a lossless magnetizing reactance <span class=\"fl-inline\">i\\,200\\,\\Omega</span>. At <span class=\"fl-inline\">10\\,\\mathrm V</span> rms on the primary, what current flows even if the windings have no leakage? What happens when the load is disconnected?</p>",
    "answer": "<p>The reflected load is <span class=\"fl-inline\">200\\,\\Omega</span>. With voltage taken as real, the resistive current and magnetizing current add as phasors.</p><span class=\"fl-display\">\\widetilde I_1=\\frac{10}{200}+\\frac{10}{200i}=(0.050-0.050i)\\,\\mathrm A</span><p>Its magnitude is <span class=\"fl-inline\">70.7\\,\\mathrm{mA}</span> and the input real power is still <span class=\"fl-inline\">0.50\\,\\mathrm W</span>. Disconnecting the secondary leaves <span class=\"fl-inline\">-0.050i\\,\\mathrm A</span> of magnetizing current. Neglecting that branch is an additional approximation even for perfect magnetic coupling.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 17,
  "groups": [
   {
    "body": "<p><b>Problem.</b> An rms source voltage <span class=\"fl-inline\">V</span> drives a series resistor <span class=\"fl-inline\">R</span> and capacitor <span class=\"fl-inline\">C</span> at <span class=\"fl-inline\">\\omega=1/(RC)</span>. How large is the current and which waveform leads? What changes if the frequency doubles?</p><p><b>Solution.</b> Use phasors with time dependence <span class=\"fl-inline\">e^{i\\omega t}</span> and choose the current as the phase reference. The resistor voltage is in phase with the current. The capacitor voltage lags by <span class=\"fl-inline\">90^\\circ</span>. Adding the voltages and dividing by the common current gives</p><span class=\"fl-display\">Z=R-\\frac{i}{\\omega C}=R(1-i).</span><p>At this frequency <span class=\"fl-inline\">|Z|=\\sqrt2 R</span> and the impedance angle is <span class=\"fl-inline\">-45^\\circ</span>. The current has rms magnitude <span class=\"fl-inline\">V/(\\sqrt2 R)</span> and leads the source voltage by <span class=\"fl-inline\">45^\\circ</span>, or one eighth of a cycle.</p><p><b>Check.</b> Doubling <span class=\"fl-inline\">\\omega</span> halves the capacitive reactance magnitude. The current lead becomes <span class=\"fl-inline\">\\arctan(1/2)\\approx26.6^\\circ</span> and the rms current rises to <span class=\"fl-inline\">2V/(\\sqrt5 R)</span>, approaching the resistive limit <span class=\"fl-inline\">V/R</span>.</p>",
    "heading": "Worked Example 1 - Series RC phasor",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A series circuit has resistance <span class=\"fl-inline\">R&gt;0</span>, inductance <span class=\"fl-inline\">L</span> and capacitance <span class=\"fl-inline\">C</span>. As the frequency of a fixed rms drive <span class=\"fl-inline\">V</span> varies, find the current peak and the two conditions for half the peak resistor power.</p><p><b>Solution.</b> The same current traverses all three elements. Add the complex voltage drops before taking a magnitude.</p><span class=\"fl-display\">Z=R+iX,\\quad X=\\omega L-\\frac1{\\omega C},</span><span class=\"fl-display\">I_{\\rm rms}=\\frac{V}{\\sqrt{R^2+X^2}}.</span><p>The current is largest at <span class=\"fl-inline\">X=0</span>, so <span class=\"fl-inline\">\\omega_0=1/\\sqrt{LC}</span> and <span class=\"fl-inline\">I_{\\max}=V/R</span>. At resonance the two reactive voltages cancel in the sum even though each can be large.</p><p><b>Check.</b> Since the resistor power is <span class=\"fl-inline\">I_{\\rm rms}^2R</span>, half power requires <span class=\"fl-inline\">X=\\pm R</span>. Solving the two quadratics for positive frequency gives</p><span class=\"fl-display\">\\omega_\\pm=\\frac{\\sqrt{R^2+4L/C}\\ \\pm R}{2L}.</span><p>The width <span class=\"fl-inline\">\\omega_+-\\omega_-=R/L</span> grows with series resistance. The peak current decreases, while the cancellation frequency remains fixed.</p>",
    "heading": "Worked Example 2 - Series RLC resonance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">1.0\\,\\mathrm{k\\Omega}</span> resistor and a <span class=\"fl-inline\">1.0\\,\\mathrm{\\mu F}</span> capacitor in parallel share a <span class=\"fl-inline\">10\\,\\mathrm V</span> rms source at <span class=\"fl-inline\">\\omega=1000\\,\\mathrm{rad/s}</span>. Find the source current and its phase.</p><p><b>Solution.</b> Use the voltage as the real reference with <span class=\"fl-inline\">e^{i\\omega t}</span>. The resistor draws <span class=\"fl-inline\">V/R=10\\,\\mathrm{mA}</span> in phase with it. The capacitor draws <span class=\"fl-inline\">i\\omega CV=i\\,10\\,\\mathrm{mA}</span>. Currents add at the junction, so</p><span class=\"fl-display\">\\tilde I=V\\left(\\frac1R+i\\omega C\\right)</span><span class=\"fl-display\">=(10+10i)\\,\\mathrm{mA}.</span><p>The rms magnitude is <span class=\"fl-inline\">10\\sqrt2\\,\\mathrm{mA}</span> and the current leads the voltage by <span class=\"fl-inline\">45^\\circ</span>. Adding unsigned magnitudes would incorrectly predict <span class=\"fl-inline\">20\\,\\mathrm{mA}</span>.</p><p><b>Check.</b> With increasing frequency the in-phase current stays fixed, while the quadrature current increases. The lead <span class=\"fl-inline\">\\arctan(\\omega RC)</span> approaches <span class=\"fl-inline\">90^\\circ</span>. The resistor still absorbs <span class=\"fl-inline\">V^2/R=0.10\\,\\mathrm W</span>.</p>",
    "heading": "Worked Example 3 - Parallel branch current",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A generator has open-circuit rms voltage <span class=\"fl-inline\">V_s=12\\,\\mathrm V</span> and internal resistance <span class=\"fl-inline\">R_s=4\\,\\Omega</span>. A load <span class=\"fl-inline\">R_L=8\\,\\Omega</span> is attached. Find the terminal voltage and delivered power. Can increasing the load resistance raise the voltage but lower the power?</p><p><b>Solution.</b> The source resistance carries the same current as the load. The loop equation gives</p><span class=\"fl-display\">I=\\frac{V_s}{R_s+R_L}=1\\,\\mathrm A,</span><span class=\"fl-display\">V_L=IR_L=8\\,\\mathrm V,\\quad P_L=I^2R_L=8\\,\\mathrm W.</span><p>The missing <span class=\"fl-inline\">4\\,\\mathrm V</span> is the internal drop. The source supplies <span class=\"fl-inline\">12\\,\\mathrm W</span>, of which <span class=\"fl-inline\">4\\,\\mathrm W</span> is dissipated internally.</p><p><b>Check.</b> Double <span class=\"fl-inline\">R_L</span> to <span class=\"fl-inline\">16\\,\\Omega</span>. The current falls to <span class=\"fl-inline\">0.60\\,\\mathrm A</span> and the terminal voltage rises to <span class=\"fl-inline\">9.6\\,\\mathrm V</span>, yet the load receives only <span class=\"fl-inline\">5.76\\,\\mathrm W</span>. In the open-circuit limit the terminal voltage reaches <span class=\"fl-inline\">V_s</span> while the current and delivered power vanish.</p>",
    "heading": "Worked Example 4 - Loaded generator",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A source has rms voltage <span class=\"fl-inline\">V_s</span> and internal impedance <span class=\"fl-inline\">Z_s=R_s+iX_s</span> with <span class=\"fl-inline\">R_s&gt;0</span> and <span class=\"fl-inline\">X_s&gt;0</span>. Which passive load <span class=\"fl-inline\">Z_L=R_L+iX_L</span> receives the most average power at this frequency? How efficient is that setting?</p><p><b>Solution.</b> The circuit current is set by the sum of the two impedances. Only the real part of the load absorbs average power, so</p><span class=\"fl-display\">P_L=\\frac{|V_s|^2 R_L}{(R_s+R_L)^2+(X_s+X_L)^2}.</span><p>For any positive <span class=\"fl-inline\">R_L</span> the denominator is smallest when <span class=\"fl-inline\">X_L=-X_s</span>. With that choice,</p><span class=\"fl-display\">\\frac{dP_L}{dR_L}=|V_s|^2\\frac{R_s-R_L}{(R_s+R_L)^3}.</span><p>The slope changes from positive to negative at <span class=\"fl-inline\">R_L=R_s</span>. Hence <span class=\"fl-inline\">Z_L=Z_s^*</span> and <span class=\"fl-inline\">P_{\\max}=|V_s|^2/(4R_s)</span>.</p><p><b>Check.</b> At the maximum the source resistance and load dissipate equal power. Efficiency is <span class=\"fl-inline\">R_L/(R_s+R_L)=1/2</span>. Increasing <span class=\"fl-inline\">R_L</span> above the match improves that ratio but reduces delivered power.</p>",
    "heading": "Worked Example 5 - Conjugate matching",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At a fixed frequency a linear source drives <span class=\"fl-inline\">Z_1=(4-2i)\\,\\Omega</span> and then <span class=\"fl-inline\">Z_2=(10-2i)\\,\\Omega</span>. The terminal voltage phasors are <span class=\"fl-inline\">(8-4i)\\,\\mathrm V</span> and <span class=\"fl-inline\">(10-2i)\\,\\mathrm V</span>, measured with a common phase reference. Predict the voltage across a <span class=\"fl-inline\">4\\,\\Omega</span> resistor.</p><p><b>Solution.</b> Each load current leaves the source. Dividing the measured voltages by their respective impedances gives <span class=\"fl-inline\">I_1=2\\,\\mathrm A</span> and <span class=\"fl-inline\">I_2=1\\,\\mathrm A</span>. The same open-circuit voltage <span class=\"fl-inline\">V_s</span> and source impedance <span class=\"fl-inline\">Z_s</span> must satisfy <span class=\"fl-inline\">V_j=V_s-Z_s I_j</span> in both trials. Subtracting eliminates <span class=\"fl-inline\">V_s</span>.</p><span class=\"fl-display\">Z_s=\\frac{V_2-V_1}{I_1-I_2}=(2+2i)\\,\\Omega,</span><span class=\"fl-display\">V_s=V_1+Z_s I_1=12\\,\\mathrm V.</span><p>The third load is a voltage divider with the inferred source impedance.</p><span class=\"fl-display\">V_3=12\\frac{4}{6+2i}\\,\\mathrm V</span><span class=\"fl-display\">=(7.2-2.4i)\\,\\mathrm V.</span><p><b>Check.</b> Substitution into the second trial gives <span class=\"fl-inline\">12-(2+2i)=10-2i</span> in volts. The inference requires distinct currents. Repeating the two trials at other frequencies measures how <span class=\"fl-inline\">Z_s</span> varies with frequency.</p>",
    "heading": "Worked Example 6 - Two-load source measurement",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A source node at phasor voltage <span class=\"fl-inline\">V_s</span> feeds two internal nodes <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">B</span> through conductances <span class=\"fl-inline\">G</span> each. The conductances to ground are <span class=\"fl-inline\">2G</span> from <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">G</span> from <span class=\"fl-inline\">B</span>. A capacitor with admittance <span class=\"fl-inline\">iG</span> bridges the two. Find the bridge current from <span class=\"fl-inline\">A</span> to <span class=\"fl-inline\">B</span>.</p><p><b>Solution.</b> A branch of admittance <span class=\"fl-inline\">Y</span> carries <span class=\"fl-inline\">Y(V_j-V_k)</span> from node <span class=\"fl-inline\">j</span> to node <span class=\"fl-inline\">k</span>. Sum outgoing currents at each internal node and divide by <span class=\"fl-inline\">G</span>.</p><span class=\"fl-display\">(3+i)V_A-iV_B=V_s,</span><span class=\"fl-display\">-iV_A+(2+i)V_B=V_s.</span><p>The determinant is <span class=\"fl-inline\">(3+i)(2+i)-(-i)^2=6+5i</span>. Solving the two equations gives</p><span class=\"fl-display\">V_A=\\frac{2+2i}{6+5i}V_s,\\qquad</span><span class=\"fl-display\">V_B=\\frac{3+2i}{6+5i}V_s.</span><p>Subtracting these phasors gives <span class=\"fl-inline\">I_{AB}=iG(V_A-V_B)=-iGV_s/(6+5i)</span>. Both magnitude and phase follow from that one complex current.</p><p><b>Check.</b> Remove the bridge by setting its admittance to zero. All terms containing <span class=\"fl-inline\">i</span> disappear from the original node equations. The independent dividers give <span class=\"fl-inline\">V_A=V_s/3</span> and <span class=\"fl-inline\">V_B=V_s/2</span>, with no current between them.</p>",
    "heading": "Worked Example 7 - Nodal AC bridge",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At one frequency a linear two-terminal device has open-circuit phasor voltage <span class=\"fl-inline\">10\\,\\mathrm V</span>. When it delivers <span class=\"fl-inline\">I=1\\,\\mathrm A</span>, its terminal voltage is <span class=\"fl-inline\">(8-i)\\,\\mathrm V</span>. Find a Thévenin equivalent and predict the current into <span class=\"fl-inline\">Z_L=(3-i)\\,\\Omega</span>.</p><p><b>Solution.</b> Define <span class=\"fl-inline\">I</span> positive out of the device into the load. The terminal relation is <span class=\"fl-inline\">V=V_{\\rm oc}-Z_{\\rm th}I</span>. The open circuit sets the intercept and the second measurement fixes the slope.</p><span class=\"fl-display\">Z_{\\rm th}=\\frac{V_{\\rm oc}-V}{I}=(2+i)\\,\\Omega.</span><p>For the given load, <span class=\"fl-inline\">V=Z_L I</span>. The sum of the impedances is real because the reactances cancel.</p><span class=\"fl-display\">I=\\frac{V_{\\rm oc}}{Z_{\\rm th}+Z_L}=2\\,\\mathrm A.</span><p><b>Check.</b> The voltage calculated from the load is <span class=\"fl-inline\">(6-2i)\\,\\mathrm V</span>. The source law gives the same voltage. Every linear load with a unique operating point must satisfy this terminal relation at the test frequency. Repeat the measurements if the frequency changes.</p>",
    "heading": "Worked Example 8 - Equivalent-port test",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A load takes <span class=\"fl-inline\">5.0\\,\\mathrm A</span> rms from a <span class=\"fl-inline\">120\\,\\mathrm V</span> rms source. Current lags voltage by <span class=\"fl-inline\">60^\\circ</span>. Find the average power and the source current needed after ideal power-factor correction at unchanged real power and voltage.</p><p><b>Solution.</b> Choose voltage as the real reference. With rms phasors the complex power delivered to the load is <span class=\"fl-inline\">\\tilde V\\tilde I^*</span>. Its real part comes from the component of current in phase with voltage.</p><span class=\"fl-display\">P=V_{\\rm rms}I_{\\rm rms}\\cos\\phi</span><span class=\"fl-display\">=(120)(5.0)\\cos60^\\circ\\,\\mathrm W=300\\,\\mathrm W.</span><p>The apparent power is <span class=\"fl-inline\">600\\,\\mathrm{VA}</span>. An ideal shunt capacitor can supply the load's quadrature current locally. With zero phase difference at the source the required current becomes <span class=\"fl-inline\">P/V_{\\rm rms}=2.5\\,\\mathrm A</span>.</p><p><b>Check.</b> The original in-phase current was already <span class=\"fl-inline\">5.0\\cos60^\\circ=2.5</span> amperes. Correction leaves it unchanged and halves the source current magnitude, reducing resistive loss in the same supply leads by a factor of four.</p>",
    "heading": "Worked Example 9 - Average AC power",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An ideal inductor of inductance <span class=\"fl-inline\">L</span> carries <span class=\"fl-inline\">i(t)=I_0\\cos\\omega t</span>. Find its instantaneous power, the largest stored energy and the energy absorbed over a full period. Then include a winding resistance <span class=\"fl-inline\">r</span> at the same current.</p><p><b>Solution.</b> Use the sign convention in which current enters the positive voltage terminal. With <span class=\"fl-inline\">v=L\\,di/dt</span>,</p><span class=\"fl-display\">p=Li\\frac{di}{dt}=\\frac{d}{dt}\\left(\\frac12Li^2\\right)</span><span class=\"fl-display\">=-\\frac{\\omega L I_0^2}{2}\\sin(2\\omega t).</span><p>The maximum magnetic energy is <span class=\"fl-inline\">LI_0^2/2</span>. During the first quarter cycle the current falls from its peak to zero and the inductor returns that energy. The next quarter restores it with the opposite current sign.</p><p><b>Check.</b> At the end of the period the stored energy equals its initial value. The integral of <span class=\"fl-inline\">p</span> is zero. A winding resistance adds <span class=\"fl-inline\">ri^2</span>, with positive mean <span class=\"fl-inline\">rI_0^2/2</span>, while the magnetic contribution still averages to zero.</p>",
    "heading": "Worked Example 10 - Reactive energy exchange",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Each cell of an infinite ladder has series impedance <span class=\"fl-inline\">Z_s</span> followed by a shunt <span class=\"fl-inline\">Z_p</span> to ground. Find the equation for the input impedance <span class=\"fl-inline\">Z</span> and select the physical root when both elements are resistors of resistance <span class=\"fl-inline\">R</span>.</p><p><b>Solution.</b> The part beyond the first cell is another copy of the infinite ladder. At the node after <span class=\"fl-inline\">Z_s</span> this copy is in parallel with <span class=\"fl-inline\">Z_p</span>. Thus</p><span class=\"fl-display\">Z=Z_s+\\frac{Z_pZ}{Z_p+Z},</span><span class=\"fl-display\">Z^2-Z_sZ-Z_sZ_p=0.</span><p>For <span class=\"fl-inline\">Z_s=Z_p=R&gt;0</span> the roots are <span class=\"fl-inline\">R(1\\pm\\sqrt5)/2</span>. A passive network of positive resistors cannot supply power. The negative root is excluded and the input resistance is about <span class=\"fl-inline\">1.618R</span>.</p><p><b>Check.</b> Terminate a finite ladder with the positive root. Adding one more cell leaves the input unchanged by the first equation, so any number of cells gives that same input. For a lossless propagating ladder the corresponding termination absorbs an outgoing wave and prevents reflection from the far end.</p>",
    "heading": "Worked Example 11 - Infinite ladder fixed point",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An ideal source drives a series resistor <span class=\"fl-inline\">R</span> followed by a capacitor <span class=\"fl-inline\">C</span> to ground. Find the cutoff of the voltage measured across the capacitor. What changes if a resistance <span class=\"fl-inline\">R_L</span> is connected across the output?</p><p><b>Solution.</b> Without a load the capacitor impedance is <span class=\"fl-inline\">1/(i\\omega C)</span>. Divide it by the total impedance to find the voltage gain.</p><span class=\"fl-display\">H=\\frac1{1+i\\omega RC},\\quad |H|^2=\\frac1{1+(\\omega RC)^2}.</span><p>At zero frequency the gain is one. Setting the squared gain to half its low-frequency value gives <span class=\"fl-inline\">\\omega_c=1/(RC)</span>, with magnitude <span class=\"fl-inline\">1/\\sqrt2</span> and phase <span class=\"fl-inline\">-45^\\circ</span>.</p><p><b>Loaded output.</b> The shunt admittance becomes <span class=\"fl-inline\">1/R_L+i\\omega C</span>. Current balance gives the loaded gain</p><span class=\"fl-display\">H_L=\\frac{1}{1+R/R_L+i\\omega RC}.</span><p>Its low-frequency value is <span class=\"fl-inline\">R_L/(R+R_L)</span>. Factoring out that gain leaves a time constant <span class=\"fl-inline\">(R\\parallel R_L)C</span>, where <span class=\"fl-inline\">R\\parallel R_L=RR_L/(R+R_L)</span>. For <span class=\"fl-inline\">R_L=R</span> the passband gain halves and the cutoff relative to that new gain doubles.</p>",
    "heading": "Worked Example 12 - RC low-pass cutoff",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In a series capacitor-resistor circuit the voltage is measured across the resistor. Find its frequency response and predict the output when the input jumps from zero to <span class=\"fl-inline\">V_0</span> with the capacitor initially uncharged.</p><p><b>Solution.</b> Use the resistor in the numerator of the voltage divider.</p><span class=\"fl-display\">H=\\frac{R}{R+1/(i\\omega C)}</span><span class=\"fl-display\">=\\frac{i\\omega RC}{1+i\\omega RC}.</span><p>For <span class=\"fl-inline\">\\omega RC\\ll1</span> the magnitude is approximately <span class=\"fl-inline\">\\omega RC</span>. At <span class=\"fl-inline\">\\omega RC=1</span> it is <span class=\"fl-inline\">1/\\sqrt2</span>. At high frequency the capacitor impedance becomes small and the gain approaches one.</p><p><b>Step check.</b> The capacitor voltage cannot jump under a finite current, so the initial output is <span class=\"fl-inline\">V_0</span>. The capacitor then charges through <span class=\"fl-inline\">R</span> and the current decays. Solving <span class=\"fl-inline\">RC\\,dV_C/dt=V_0-V_C</span> gives</p><span class=\"fl-display\">V_R(t)=V_0-V_C(t)=V_0e^{-t/(RC)}.</span><p>The transmitted change decays to zero, consistent with rejection of steady input.</p>",
    "heading": "Worked Example 13 - CR high-pass",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> In a series RLC circuit take the output across <span class=\"fl-inline\">R=20\\,\\Omega</span>. Let <span class=\"fl-inline\">L=10\\,\\mathrm{mH}</span> and <span class=\"fl-inline\">C=1.0\\,\\mathrm{\\mu F}</span>. Find the peak gain and half-power bandwidth. How does an extra <span class=\"fl-inline\">5\\,\\Omega</span> of series loss affect the measurement?</p><p><b>Solution.</b> The current is the source voltage divided by the total impedance. Multiplying it by the measured resistance gives the gain</p><span class=\"fl-display\">H=\\frac{R}{R+i(\\omega L-1/(\\omega C))}.</span><p>The reactances cancel at <span class=\"fl-inline\">\\omega_0=1/\\sqrt{LC}=10^4\\,\\mathrm{rad/s}</span>. There <span class=\"fl-inline\">H=1</span>. At either half-power point the magnitude of the net reactance equals <span class=\"fl-inline\">R</span>. Subtracting the two positive-frequency roots gives</p><span class=\"fl-display\">\\Delta\\omega=R/L=2000\\,\\mathrm{rad/s}.</span><p>The quality factor is <span class=\"fl-inline\">\\omega_0/\\Delta\\omega=5</span>.</p><p><b>Loss check.</b> An additional series resistance enters only the denominator because the output is still taken across <span class=\"fl-inline\">20\\,\\Omega</span>. Peak gain becomes <span class=\"fl-inline\">20/25=0.80</span> and bandwidth becomes <span class=\"fl-inline\">2500\\,\\mathrm{rad/s}</span>. Lowering the measured resistance sharpens the ideal response but makes any extra series loss more important.</p>",
    "heading": "Worked Example 14 - Band-pass RLC",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why may impedances add in series even when voltages are out of phase?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The current is common to all the elements. For two in series, <span class=\"fl-inline\">\\tilde V=Z_1\\tilde I+Z_2\\tilde I=(Z_1+Z_2)\\tilde I</span>. The complex sum includes the relative phases. For example, equal and opposite reactive drops cancel even though their individual magnitudes are nonzero.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can an ideal capacitor dissipate positive average power?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. With the passive sign convention <span class=\"fl-inline\">p=vi=Cv\\,dv/dt</span> is the derivative of <span class=\"fl-inline\">Cv^2/2</span>. After a full steady-state cycle the energy is back at its starting value. The capacitor returns as much energy as it took in.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is open-circuit source voltage not always the loaded terminal voltage?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> With the port open, no current flows through the internal impedance <span class=\"fl-inline\">Z_s</span>. A load drawing phasor current <span class=\"fl-inline\">I</span> changes the terminal voltage to <span class=\"fl-inline\">V_{\\rm oc}-IZ_s</span>. The drop has a phase as well as a magnitude, so subtract the complex voltages before taking magnitudes.</p>"
   },
   {
    "body": "<p><b>Question.</b> What must a Thévenin equivalent reproduce, and what can differ inside the box?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> At the chosen port, frequency and linear operating point the equivalent must give the same terminal law <span class=\"fl-inline\">V=V_{\\rm oc}-Z_{\\rm th}I</span>. This fixes the voltage and current for each attached load. It does not determine the internal branch currents or how losses are distributed inside the device.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does an infinite lossless ladder sometimes have a real input impedance?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In a propagating frequency band the source launches energy down the ladder. A genuinely infinite ladder has no far end to send that energy back. An input with a positive real part can describe this net energy flow even though each individual element is lossless. A finite, unterminated ladder can return a reflected wave.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does a negative capacitor reactance mean?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> With the <span class=\"fl-inline\">e^{i\\omega t}</span> convention, <span class=\"fl-inline\">Z_C=-i/(\\omega C)</span>. Its negative imaginary part means capacitor voltage lags current by a quarter cycle. Its real part is zero, so the ideal capacitor dissipates no average power.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does cutoff not mean complete rejection?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Cutoff specifies a reference level on the response curve. A first-order RC low-pass still has <span class=\"fl-inline\">1/\\sqrt2</span> of its passband voltage gain at cutoff. At twice that frequency the fraction is <span class=\"fl-inline\">1/\\sqrt5</span>, so the output declines continuously.</p>"
   },
   {
    "body": "<p><b>Question.</b> When do ordinary Kirchhoff equations become unreliable?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Compare the travel time <span class=\"fl-inline\">\\ell/v</span> along a connection with the shortest signal timescale. When <span class=\"fl-inline\">\\omega\\ell/v</span> becomes appreciable, two points on the same nominal node can have different phases. Distributed flux, coupling and radiation can also matter. A transmission-line or field model can then account for the missing spatial variation.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 33,
  "groups": [
   {
    "body": "<p>Impedance is a frequency-dependent complex ratio, not resistance with decorative symbols. Current is not used up at a load. Complex amplitudes add, while their magnitudes generally do not. An open-circuit source rating need not survive loading. A Thevenin equivalent reproduces port behavior, not internal state. Ideal reactances exchange energy without net cycle loss. Filter cutoff is a convention on a continuous response. The infinite ladder's real input can represent outward energy transport. Finally, Kirchhoff's lumped rules are controlled consequences of Maxwell's equations, not universally valid at arbitrary frequency or size.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Sinusoidal steady state converts derivatives into multiplication and gives every linear element a complex terminal law. Source impedance and load form a complex divider. Kirchhoff's node and loop rules remain conservation statements when phasors replace instantaneous amplitudes. Linearity makes a two-terminal network equivalent to a source plus one impedance at the selected frequency. Average power is the in-phase part of voltage times conjugate current; ideal reactive energy returns. A periodic ladder reveals characteristic impedance and propagation, while voltage-divider algebra yields filter magnitude and phase. Coupled elements extend scalar impedance to multiport relations. Each result is trustworthy only within its linear, lumped, single-frequency domain.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\widetilde V=Z\\widetilde I,\\quad Z_R=R,\\quad Z_L=i\\omega  L,\\quad Z_C=\\frac1{i\\omega  C}</span>",
    "heading": "22-1 Impedances"
   },
   {
    "body": "<span class=\"fl-display\">\\widetilde I=\\frac{\\widetilde V_s}{Z_s+Z_L},\\quad\\widetilde V_L=\\widetilde V_s\\frac{Z_L}{Z_s+Z_L}</span>",
    "heading": "22-2 Generators"
   },
   {
    "body": "<span class=\"fl-display\">\\sum_k\\widetilde I_k=0\\quad\\text{at a node},\\quad\\sum_k\\widetilde V_k=0\\quad\\text{around a loop}</span>",
    "heading": "22-3 Networks of ideal elements; Kirchhoff's rules"
   },
   {
    "body": "<span class=\"fl-display\">\\widetilde V=\\widetilde V_\\mathrm{th}-Z_\\mathrm{th}\\widetilde I,\\quad\\widetilde I_N=\\frac{\\widetilde V_\\mathrm{th}}{Z_\\mathrm{th}}</span>",
    "heading": "22-4 Equivalent circuits"
   },
   {
    "body": "<span class=\"fl-display\">\\widetilde S=\\widetilde V\\widetilde I^*=P+iQ,\\quad P=V_{\\mathrm{rms}}I_{\\mathrm{rms}}\\cos \\phi =I_{\\mathrm{rms}}^2R</span>",
    "heading": "22-5 Energy"
   },
   {
    "body": "<span class=\"fl-display\">Z_\\mathrm{in}=Z_1+\\frac{Z_2Z_\\mathrm{in}}{Z_2+Z_\\mathrm{in}}</span>",
    "heading": "22-6 A ladder network"
   },
   {
    "body": "<span class=\"fl-display\">H_{RC}(i\\omega )=\\frac1{1+i\\omega  RC},\\quad |H_{RC}|=\\frac1{\\sqrt{1+(\\omega  RC)^2}}</span>",
    "heading": "22-7 Filters"
   },
   {
    "body": "<span class=\"fl-display\">\\widetilde V_1=i\\omega  L_1\\widetilde I_1+i\\omega  M\\widetilde I_2,\\quad Z_\\mathrm{seen}=n^2Z_L</span>",
    "heading": "22-8 Other circuit elements"
   },
   {
    "body": "<ul><li><b>phasor.</b> A complex amplitude encoding the magnitude and phase of a sinusoid at one frequency.</li><li><b>impedance.</b> The complex voltage-to-current ratio at a specified frequency and port.</li><li><b>admittance.</b> The reciprocal of impedance; parallel admittances add directly.</li><li><b>reactance.</b> The imaginary part of impedance, associated ideally with reversible storage.</li><li><b>passive sign convention.</b> Reference directions for which positive power means energy enters an element.</li><li><b>rms amplitude.</b> The sinusoidal amplitude convention that gives direct average-power formulas.</li><li><b>Thevenin equivalent.</b> An ideal voltage source in series with a port impedance.</li><li><b>Norton equivalent.</b> An ideal current source in parallel with the corresponding port impedance.</li><li><b>complex power.</b> Voltage phasor times conjugate current phasor, whose real part is average power.</li><li><b>power factor.</b> The ratio of real power to apparent power for a sinusoidal load.</li><li><b>ladder network.</b> A circuit made by repeating a series-shunt cell.</li><li><b>fixed-point impedance.</b> An input impedance unchanged when one repeated cell is removed.</li><li><b>transfer function.</b> The complex output-to-input ratio under specified source and load conditions.</li><li><b>cutoff frequency.</b> A declared response reference, often the half-power point for a simple filter.</li><li><b>mutual inductance.</b> The proportionality connecting changing current in one coil to voltage in another.</li><li><b>reflected impedance.</b> A load transformed to another transformer port by the squared turns ratio.</li><li><b>lumped model.</b> An approximation that assigns localized voltages and currents while neglecting propagation delay.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
