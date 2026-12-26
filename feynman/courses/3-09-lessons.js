Feynman.add('3-09', 'lessons', [
 {
  "id": "1",
  "title": "The states of an ammonia molecule",
  "page": 4,
  "groups": [
   {
    "body": "<p>Which two molecular states form the inversion doublet, how are they related to localized configurations, and what observables distinguish the two descriptions?</p>"
   },
   {
    "body": "<p>Hold fixed translation, rotation, ordinary vibrations, electronic excitation, and nuclear-spin details. Use localized configurations <i>|1</i>⟩ and <i>|2</i>⟩, whose electric dipoles point oppositely along the molecular axis. With equal localized energies <i>E<sub>0</sub></i> and tunneling coupling <i>-A</i>, reflection parity produces two stationary states. We label the upper antisymmetric state <i>|I</i>⟩ and lower symmetric state <i>|II</i>⟩.</p><span class=\"fl-display\">|I\\rangle =\\frac{|1\\rangle -|2\\rangle }{\\sqrt2},\\quad E_I=E_0+A,\\quad|II\\rangle =\\frac{|1\\rangle +|2\\rangle }{\\sqrt2},\\quad E_{II}=E_0-A,\\quad 2A\\approx10^{-4}\\ \\mathrm{eV}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Acting on opposite and equal localized components gives energies <span class=\"fl-inline\">E_0+A</span> and <span class=\"fl-inline\">E_0-A</span>. For arbitrary localized amplitudes, the initial energy components are</p><span class=\"fl-display\">a_{\\rm I}=\\frac{C_1(0)-C_2(0)}{\\sqrt2},\\qquad a_{\\rm II}=\\frac{C_1(0)+C_2(0)}{\\sqrt2}.</span><p>Multiply each by its energy phase, then reverse the change of basis. Write <span class=\"fl-inline\">u=At/\\hbar</span> and <span class=\"fl-inline\">g=e^{-iE_0t/\\hbar}</span>. Adding and subtracting the two phases gives the full localized propagator.</p><span class=\"fl-display\">\\binom{C_1(t)}{C_2(t)}=g\\begin{pmatrix}\\cos u&amp;i\\sin u\\\\i\\sin u&amp;\\cos u\\end{pmatrix}\\binom{C_1(0)}{C_2(0)}.</span><p>The dipole is diagonal with opposite signs in the localized basis. Use <span class=\"fl-inline\">H_{\\rm field}=\\mu\\mathcal E D=-\\hat p\\mathcal E</span> with <span class=\"fl-inline\">D=|1\\rangle\\langle1|-|2\\rangle\\langle2|</span>. In this labeling the signed dipole operator is <span class=\"fl-inline\">\\hat p=-\\mu D</span>. Acting on the parity states exchanges them.</p><span class=\"fl-display\">D|II\\rangle=|I\\rangle,\\qquad D|I\\rangle=|II\\rangle.</span><p>Consequently <span class=\"fl-inline\">\\langle II|D|II\\rangle=0</span> while <span class=\"fl-inline\">\\langle I|D|II\\rangle=1</span>. A field can drive the transition even though each stationary state has zero average orientation.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The names localized and stationary answer different questions. Localized states display a definite dipole orientation in this approximation but are not energy eigenstates. Parity states have sharp inversion energy and no oriented permanent dipole expectation in zero field. The off-diagonal dipole matrix element allows an electric field to connect the two energy levels.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>At <span class=\"fl-inline\">t=0</span> the propagator is the identity. The two columns stay orthogonal and each has squared norm <span class=\"fl-inline\">\\cos^2u+\\sin^2u=1</span>, so <span class=\"fl-inline\">P_1+P_2=1</span>. Rephasing a localized ket can change matrix signs but preserves the inversion frequency and probabilities. Reflection forces the diagonal dipole expectations to vanish.</p><p>For the approximate line frequency <span class=\"fl-inline\">\\nu=24\\,\\mathrm{GHz}</span>, the photon energy and wavelength are</p><span class=\"fl-display\">h\\nu\\simeq9.9\\times10^{-5}\\,\\mathrm{eV},\\qquad \\lambda=c/\\nu\\simeq1.25\\,\\mathrm{cm}.</span>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real ammonia has rotational substructure, hyperfine structure, collisions, Doppler shifts, and other vibrations. The isolated doublet model is valid only when preparation, drive bandwidth, and field strength keep other states negligible.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A zero permanent dipole expectation in a parity eigenstate does not mean ammonia has no electric-dipole coupling. The relevant transition dipole is an off-diagonal matrix element.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The inversion doublet provides a clean microwave transition, state-dependent Stark forces, coherent population transfer, and the active medium of the ammonia maser.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-09T-05-23.webp\" alt=\"Ammonia Inversion States · H · H · H · N · N above · H · H · H N · N below · the nitrogen tunnels between two classically equivalent pyramid configurations\"></button><figcaption>Localized dipole configurations combine into upper antisymmetric and lower symmetric inversion states.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>In the field-free inversion model the lower state <span class=\"fl-inline\">|II\\rangle=(|1\\rangle+|2\\rangle)/\\sqrt2</span> has equal probabilities for the two orientations. An ensemble chosen half in <span class=\"fl-inline\">|1\\rangle</span> and half in <span class=\"fl-inline\">|2\\rangle</span> has the same orientation counts. How would their measured energies differ?</p><p>Project each preparation on <span class=\"fl-inline\">|I\\rangle</span> and <span class=\"fl-inline\">|II\\rangle</span>. The coherent symmetric state has no overlap with the antisymmetric state, so every energy measurement returns <span class=\"fl-inline\">E_0-A</span>. For each localized preparation both parity overlaps have magnitude <span class=\"fl-inline\">1/\\sqrt2</span>.</p><span class=\"fl-display\">\\langle E\\rangle_{\\rm mix}=\\tfrac12(E_0+A)+\\tfrac12(E_0-A)=E_0.</span><p>The mixture has equal populations in the two energy levels. An orientation detector cannot see the coherence that makes the symmetric preparation stationary at the lower energy, while an energy measurement reveals its effect.</p>",
    "heading": "Worked example - Telling a parity eigenstate from a random orientation",
    "kind": "example"
   },
   {
    "body": "<p>What is the energy standard deviation in the mixed ensemble? Compare it with the spread for a beam prepared entirely in the upper parity state.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The mixture has energies <span class=\"fl-inline\">A</span> above and below its mean, so the variance is <span class=\"fl-inline\">A^2</span> and the standard deviation is <span class=\"fl-inline\">A</span> for <span class=\"fl-inline\">A&gt;0</span>. The upper eigenstate gives the same energy <span class=\"fl-inline\">E_0+A</span> on every ideal measurement, hence zero spread.</p>"
   },
   {
    "body": "<p>For <span class=\"fl-inline\">|\\psi\\rangle=(|II\\rangle+e^{i\\phi}|I\\rangle)/\\sqrt2</span>, compare the probabilities for the two localized orientations at <span class=\"fl-inline\">\\phi=0</span> and <span class=\"fl-inline\">\\phi=\\pi/2</span>. Do the energy populations change?</p>",
    "heading": "Self-check - A transition with zero mean dipole",
    "kind": "check",
    "answer": "<p>In the orientation basis the coefficients are <span class=\"fl-inline\">(1+e^{i\\phi})/2</span> and <span class=\"fl-inline\">(1-e^{i\\phi})/2</span>. Squaring their magnitudes keeps the interference term.</p><span class=\"fl-display\">P_1=\\frac{1+\\cos\\phi}{2},\\qquad P_2=\\frac{1-\\cos\\phi}{2}.</span><p>The pair changes from <span class=\"fl-inline\">(1,0)</span> at <span class=\"fl-inline\">\\phi=0</span> to <span class=\"fl-inline\">(1/2,1/2)</span> at <span class=\"fl-inline\">\\phi=\\pi/2</span>. In the energy basis the phase multiplies just one coefficient of fixed magnitude. Both energy populations remain <span class=\"fl-inline\">1/2</span>.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The molecule in a static electric field",
  "page": 5,
  "groups": [
   {
    "body": "<p>How does a static electric field mix the inversion states, shift their energies, and create forces that can separate a molecular beam?</p>"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">\\mathcal E</span> denote the signed field component along the molecular axis and reserve <span class=\"fl-inline\">E</span> for energy. Choose localized potential energies <span class=\"fl-inline\">+\\mu\\mathcal E</span> and <span class=\"fl-inline\">-\\mu\\mathcal E</span> with <span class=\"fl-inline\">\\mu&gt;0</span> and retain the coupling <span class=\"fl-inline\">-A</span>. A uniform field changes the internal spectrum. A gradient turns the resulting energy variation into a force. For a constant Hermitian two-level matrix the energies and the amplitude ratio for <span class=\"fl-inline\">H_{12}\\ne0</span> are</p><span class=\"fl-display\">E_\\pm=\\frac{H_{11}+H_{22}}2\\pm\\sqrt{\\left(\\frac{H_{11}-H_{22}}2\\right)^2+|H_{12}|^2},\\quad\\frac{C_2}{C_1}=\\frac{E-H_{11}}{H_{12}}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The two rows of the eigenvalue equation are</p><span class=\"fl-display\">\\begin{aligned}(H_{11}-E)C_1+H_{12}C_2&amp;=0,\\\\H_{12}^* C_1+(H_{22}-E)C_2&amp;=0.\\end{aligned}</span><p>Eliminating the amplitudes gives <span class=\"fl-inline\">(H_{11}-E)(H_{22}-E)=|H_{12}|^2</span>. The quadratic formula yields the two real roots above. For <span class=\"fl-inline\">r=(E-H_{11})/H_{12}</span> the normalized column is <span class=\"fl-inline\">(1,r)^T/\\sqrt{1+|r|^2}</span> up to a phase. If <span class=\"fl-inline\">H_{12}=0</span> the two basis kets already diagonalize the matrix.</p><p>Use <span class=\"fl-inline\">H_{11}=E_0+\\mu\\mathcal E</span>, <span class=\"fl-inline\">H_{22}=E_0-\\mu\\mathcal E</span> and <span class=\"fl-inline\">H_{12}=-A</span>. The average of the diagonal energies is <span class=\"fl-inline\">E_0</span> and their half-difference is <span class=\"fl-inline\">\\mu\\mathcal E</span>, so</p><span class=\"fl-display\">E_\\pm=E_0\\pm\\sqrt{A^2+\\mu^2\\mathcal E^2}.</span><p>For a molecule that follows one branch adiabatically, differentiate the local energy with respect to position.</p><span class=\"fl-display\">F_{\\pm,x}=-\\partial_x E_\\pm=\\mp\\frac{\\mu^2\\mathcal E\\,\\partial_x\\mathcal E}{\\sqrt{A^2+\\mu^2\\mathcal E^2}}.</span><p>Thus the lower state moves toward larger field magnitude, while the upper state moves toward smaller magnitude.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Spectroscopy fixes <span class=\"fl-inline\">A</span> from the zero-field gap <span class=\"fl-inline\">2A</span>. The strong-field slope or an independent dipole measurement fixes <span class=\"fl-inline\">\\mu</span>. The two-state theory uses these as inputs.</p><p>For <span class=\"fl-inline\">|\\mu\\mathcal E|\\ll A</span>, expand the lower branch and differentiate it to find the induced dipole.</p><span class=\"fl-display\">E_-\\simeq E_0-A-\\frac{\\mu^2\\mathcal E^2}{2A},</span><span class=\"fl-display\">p_-=-\\frac{dE_-}{d\\mathcal E}\\simeq\\frac{\\mu^2}{A}\\mathcal E,\\qquad\\alpha=\\frac{\\mu^2}{A}.</span><p>The small inversion gap gives a large polarizability <span class=\"fl-inline\">\\alpha</span>, contributing to ammonia's dielectric response. At strong fields the two configurations become nearly oriented and the dipole magnitude tends to <span class=\"fl-inline\">\\mu</span>.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Direct substitution of the normalized column verifies both rows. At zero field the energies are <span class=\"fl-inline\">E_0\\pm A</span>. Reversal leaves the gap fixed and the trace stays <span class=\"fl-inline\">2E_0</span>. At large <span class=\"fl-inline\">|\\mu\\mathcal E|/A</span> the gap tends to <span class=\"fl-inline\">2|\\mu\\mathcal E|</span>.</p><p>The dipole <span class=\"fl-inline\">p_-</span> has units of energy divided by electric field, or <span class=\"fl-inline\">\\mathrm{C\\,m}</span> in SI. The polarizability <span class=\"fl-inline\">\\alpha</span> has one more inverse power of field. A uniform field gives no translational force.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The formula assumes a fixed molecular orientation and one inversion doublet. Rotational averaging, avoided crossings with other states, excessive gradients, and nonadiabatic passage can require a larger molecular Hamiltonian.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A uniform electric field can shift and mix internal states without accelerating the center of mass. Translational separation requires a spatial gradient of the state energy.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Static Stark shifts enable molecular beam focusing, state selection before a maser cavity, electric trapping, and precision measurement of dipole properties.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-09T-07-22.webp\" alt=\"Static Field Levels · low · high · field off · low · high · field on · a static electric field biases configurations and changes the energy splitting\"></button><figcaption>A static electric bias produces an avoided-crossing spectrum and state-dependent gradient forces.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>For a fixed orientation of the molecular axis, the two localized energies shift by <span class=\"fl-inline\">\\pm\\mu\\mathcal E</span> and their coupling is <span class=\"fl-inline\">-A</span>. The zero-field energy gap is <span class=\"fl-inline\">2A</span>. At a certain electric field the observed gap is 1.25 times as large. Find the ratio <span class=\"fl-inline\">\\mu|\\mathcal E|/A</span>, taking <span class=\"fl-inline\">\\mu&gt;0</span>.</p><p>The mean energy stays at <span class=\"fl-inline\">E_0</span>. The half-gap is the quadrature sum of the coupling and the shift of a localized state.</p><span class=\"fl-display\">\\frac{\\Delta E}{2A}=\\sqrt{1+(\\mu\\mathcal E/A)^2}=1.25.</span><p>Squaring gives <span class=\"fl-inline\">(\\mu\\mathcal E/A)^2=0.5625</span>, so <span class=\"fl-inline\">\\mu|\\mathcal E|=0.75A</span>. A known field and measured zero-field splitting therefore give the coupling scale <span class=\"fl-inline\">\\mu</span> without measuring the instantaneous orientation.</p>",
    "heading": "Worked example - Inferring a permanent dipole scale from an avoided crossing",
    "kind": "example"
   },
   {
    "body": "<p>At that field, what fraction of <span class=\"fl-inline\">\\mu</span> is the magnitude of the effective dipole of the lower state? Use the energy slope.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Differentiate <span class=\"fl-inline\">E_-=E_0-\\sqrt{A^2+\\mu^2\\mathcal E^2}</span> and take the magnitude of <span class=\"fl-inline\">-\\partial E_-/\\partial\\mathcal E</span>. Dividing by <span class=\"fl-inline\">\\mu</span> gives <span class=\"fl-inline\">0.75/1.25=0.60</span>. Mixing still reduces the response relative to a fully oriented molecule.</p>"
   },
   {
    "body": "<p>A weak field with a fixed spatial profile is doubled everywhere. How do the two forces change? Would reversing the entire field switch the deflections?</p>",
    "heading": "Self-check - Which branch seeks a stronger field",
    "kind": "check",
    "answer": "<p>When <span class=\"fl-inline\">\\mu|\\mathcal E|\\ll A</span>, the denominator is approximately <span class=\"fl-inline\">A</span>. Both the field and its derivative double, multiplying each force by four. Reversing the profile flips both factors together and leaves each deflection unchanged.</p>"
   },
   {
    "heading": "Self-check - Dipole or polarizability?",
    "kind": "check",
    "body": "<p>The weak-field lower level has energy shift <span class=\"fl-inline\">-b\\mathcal E^2</span> with <span class=\"fl-inline\">b&gt;0</span>. If the applied field doubles within this regime, what happens to the shift, induced dipole and polarizability?</p>",
    "answer": "<p>The shift becomes four times as large in magnitude. Differentiating once gives the dipole and differentiating again gives the polarizability.</p><span class=\"fl-display\">p_- = 2b\\mathcal E,\\qquad \\alpha=\\frac{dp_-}{d\\mathcal E}=2b.</span><p>The dipole doubles, while the polarizability stays fixed. The different field dependence distinguishes the two quantities.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Transitions in a time-dependent field",
  "page": 7,
  "groups": [
   {
    "body": "<p>How does an oscillating electric field transfer amplitude between the two stationary ammonia levels?</p>"
   },
   {
    "body": "<p>Use the zero-field energy basis <i>|I</i>⟩<i>,|II</i>⟩. Apply a classical field <i>E(t)=2E<sub>d</sub>cosω t</i> along the relevant dipole direction. In this basis the dipole interaction is off-diagonal. Factor out the rapid unperturbed energy phases so slowly varying coefficients expose resonant terms.</p><span class=\"fl-display\">i\\hbar \\dot C_1=(E_0+\\mu \\mathcal E)C_1-AC_2,\\quad i\\hbar \\dot C_2=-AC_1+(E_0-\\mu \\mathcal E)C_2,\\quad\\mathcal E(t)=2\\mathcal E_d\\cos \\omega  t</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The preceding equations describe the two localized amplitudes. In the parity basis, the dipole interaction exchanges the components. Factor out the rapid free phases by writing <span class=\"fl-inline\">a_j=\\gamma_j e^{-iE_jt/\\hbar}</span>, with <span class=\"fl-inline\">\\hbar\\omega_0=E_{\\rm I}-E_{\\rm II}</span>. The remaining equations are</p><span class=\"fl-display\">\\begin{aligned}i\\hbar\\dot\\gamma_{\\rm I}&amp;=\\mu\\mathcal E(t)e^{i\\omega_0t}\\gamma_{\\rm II},\\\\i\\hbar\\dot\\gamma_{\\rm II}&amp;=\\mu\\mathcal E(t)e^{-i\\omega_0t}\\gamma_{\\rm I}.\\end{aligned}</span><p>With <span class=\"fl-inline\">\\mathcal E(t)=2\\mathcal E_d\\cos\\omega t</span>, the two exponential components of the cosine each carry half the peak amplitude.</p><span class=\"fl-display\">\\mathcal E(t)e^{i\\omega_0t}=\\mathcal E_d\\left[e^{-i\\Delta t}+e^{i(\\omega_0+\\omega)t}\\right],\\qquad \\Delta=\\omega-\\omega_0.</span><p>The lower equation contains the conjugate pair. When <span class=\"fl-inline\">|\\Delta|,|\\Omega|\\ll\\omega_0</span>, average over many carrier cycles but a small fraction of a population oscillation or detuning period. The sum-frequency term nearly cancels and the slow term remains. Its coupling is <span class=\"fl-inline\">\\mu\\mathcal E_d=\\hbar\\Omega/2</span>, so <span class=\"fl-inline\">\\Omega=2\\mu\\mathcal E_d/\\hbar</span>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Transitions are coherent amplitude exchange, not instantaneous probabilistic jumps imposed by the field. Resonance occurs when the drive phase remains aligned with the molecular transition amplitude long enough for contributions from successive cycles to add. Far from resonance their phases wind around and mostly cancel.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Transforming the localized equations with the parity basis reproduces the energy-basis system. The <i>γ</i> equations conserve <i>|γ<sub>I</sub>|<sup>2</sup>+|γ<sub>II</sub>|<sup>2</sup></i>. The slow exponent becomes constant at <i>ω=ω<sub>0</sub></i>; the fast one still rotates near <i>2ω<sub>0</sub></i>. Turning off the field freezes the energy-basis populations, and a common energy shift leaves <i>ω<sub>0</sub></i> unchanged.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The rotating-wave approximation needs <i>|Δ|,Ω&lt;&lt;ω<sub>0</sub></i> and a reasonably smooth drive. Strong or ultrashort fields create counter-rotating effects, Bloch-Siegert shifts, and leakage to other rotational or vibrational states.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The factor <i>2</i> in <i>E(t)=2E<sub>d</sub>cosω t</i> is a convention. Forgetting it changes the definition of <i>Ω</i>, not the physics; every pulse formula must use one declared convention consistently.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Time-dependent coupling explains microwave spectroscopy, coherent pulses, molecular clocks, qubit control, and stimulated transitions in a maser cavity.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-09T-09-16.webp\" alt=\"Driven Two State · ground · excited oscillating electric field · the drive supplies a time-dependent off-diagonal coupling between two states\"></button><figcaption>An oscillatory dipole coupling contains slow resonant and fast counter-rotating phase terms.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Two identical short resonant pulses each contribute a small transition amplitude <span class=\"fl-inline\">a</span> from the lower parity state to the upper one. The microwave phase of the second pulse is changed by <span class=\"fl-inline\">\\phi</span> relative to the first in the rotating frame. Find the total excitation probability to leading order.</p><p>In the weak-drive approximation the lower state is barely depleted. The two excitation histories finish in the same upper state, so add their amplitudes including the controlled relative phase.</p><span class=\"fl-display\">P\\simeq|a+ae^{i\\phi}|^2=4|a|^2\\cos^2(\\phi/2).</span><p>If one pulse gives probability 0.010, two in phase give about 0.040. A phase reversal gives zero at this order. There is no record of which pulse supplied the energy in this ideal coherent experiment.</p>",
    "heading": "Worked example - Why two weak microwave pulses can cancel",
    "kind": "example"
   },
   {
    "body": "<p>If the relative phase is uniformly random between runs, what mean excitation probability remains? Why can the result resemble incoherent addition?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The average of <span class=\"fl-inline\">\\cos\\phi</span> over a full turn vanishes. Averaging <span class=\"fl-inline\">2|a|^2(1+\\cos\\phi)</span> gives <span class=\"fl-inline\">2|a|^2=0.020</span>. Each individual run can still have a definite phase. Pooling runs removes the cross term.</p>"
   },
   {
    "body": "<p>A generator reports the peak field <span class=\"fl-inline\">\\mathcal E_{\\rm pk}</span> of a cosine wave. Express the resonant Rabi angular frequency in terms of that reading. What happens to the duration of a fixed-area pulse if the reading doubles?</p>",
    "heading": "Self-check - Which field amplitude enters the drive",
    "kind": "check",
    "answer": "<p>The cosine has two complex exponential terms. The resonant term carries half the peak field, so <span class=\"fl-inline\">\\mathcal E_d=\\mathcal E_{\\rm pk}/2</span>.</p><span class=\"fl-display\">\\Omega=\\frac{2\\mu\\mathcal E_d}{\\hbar}=\\frac{\\mu\\mathcal E_{\\rm pk}}{\\hbar}.</span><p>For positive <span class=\"fl-inline\">\\mu</span> in the rotating-wave approximation, a rectangular pulse of area <span class=\"fl-inline\">\\theta</span> lasts <span class=\"fl-inline\">t=\\theta/\\Omega</span>. Doubling the peak field halves the duration, provided the same approximation holds.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Transitions at resonance",
  "page": 9,
  "groups": [
   {
    "body": "<p>What happens when the drive frequency matches the inversion gap, and how do pulse area and interaction time determine complete population transfer?</p>"
   },
   {
    "body": "<p>Begin in one energy eigenstate and set <span class=\"fl-inline\">\\Delta=0</span> in the rotating-wave model. For the lower state in a uniform field the two probabilities are</p><span class=\"fl-display\">P_{II\\to I}(t)=\\sin ^2\\left(\\frac{\\Omega  t}2\\right)=\\sin ^2\\left(\\frac{\\mu \\mathcal E_d t}\\hbar \\right),\\quad P_{II\\to II}(t)=\\cos ^2\\left(\\frac{\\Omega  t}2\\right)</span><p>In a beam moving at constant speed <span class=\"fl-inline\">v</span> through a length <span class=\"fl-inline\">L</span>, <span class=\"fl-inline\">T=L/v</span>. For a spatially varying mode of fixed phase, set <span class=\"fl-inline\">dt=dz/v</span> in the pulse-area integral.</p><span class=\"fl-display\">\\Theta=\\frac{2\\mu}{\\hbar v}\\int_0^L\\mathcal E_d(z)\\,dz.</span><p>A distribution of speeds or paths therefore produces a spread of pulse areas. A state selector or a pump can prepare more molecules in the upper state for amplification.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>With the upper state first and a real drive coupling, the resonant rotating-frame generator is <span class=\"fl-inline\">\\hbar\\Omega\\sigma_x/2</span>. Separate even and odd powers of the matrix in the exponential using <span class=\"fl-inline\">\\sigma_x^2=I</span>. Starting in the lower state gives</p><span class=\"fl-display\">\\binom{c_{\\rm I}}{c_{\\rm II}}=\\binom{-i\\sin(\\Omega t/2)}{\\cos(\\Omega t/2)}.</span><p>Area <span class=\"fl-inline\">\\pi</span> transfers the entire population. Area <span class=\"fl-inline\">\\pi/2</span> prepares an equal coherent superposition with a definite relative phase.</p><p>For a resonant drive with constant phase the Hamiltonian at every time is proportional to the same matrix. Its rotations commute, so even a shaped pulse can be described by its signed area.</p><span class=\"fl-display\">\\Theta=\\int_0^T\\Omega(t)\\,dt,\\qquad P_{II\\to I}=\\sin^2(\\Theta/2).</span><p>Changing the microwave phase by <span class=\"fl-inline\">\\pi</span> reverses the sign of the coupling along that axis.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The population cycles because the same coherent field can stimulate absorption and emission. A longer transit does not monotonically increase excitation: pulse area controls the result. In the ammonia beam maser, an inhomogeneous static field selects upper inversion-state molecules before they enter the cavity. In a generic three-level pump, population is raised to <i>|3</i>⟩, relaxes rapidly into a relatively long-lived upper lasing state <i>|I</i>⟩, and the resonant transition to <i>|II</i>⟩ supplies gain while the lower state is emptied. This is the structural laser analogy: pumping, inversion, resonant feedback, stimulated emission, saturation, and loss balance.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Probabilities sum to one. For uniform field, <i>Θ=Ω L/v</i>; doubling speed halves pulse area, while doubling field restores it. At a <i>π</i> pulse transition probability is one; at <i>2π</i> it returns to zero. Integrating a standing-wave field tests whether nodes and antinodes average to the intended area.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Decoherence, spontaneous emission, velocity spread, cavity inhomogeneity, and detuning reduce ideal contrast. Semiclassical driving treats the field as prescribed; a quantized cavity field adds photon-number-dependent coupling and back action.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Resonance does not mean energy conservation is suspended. The field supplies or receives quanta matched to the molecular energy difference, and the combined molecule-field energy is conserved.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Rabi flopping, <i>π</i> pulses, Ramsey sequences, inversion control, and coherent microwave amplification all follow from resonant two-state dynamics.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-09T-11-18.webp\" alt=\"Resonance Rabi · time · population · upper · lower · at resonance, probability oscillates coherently between the two states\"></button><figcaption>On resonance, pulse area drives complete and partial coherent population rotations.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A beam of molecules with speed 600 m/s crosses a uniform resonant microwave region. In this lesson's convention <span class=\"fl-inline\">\\Omega=2\\mu\\mathcal E_d/\\hbar</span> and <span class=\"fl-inline\">\\Omega/(2\\pi)=5.0</span> kHz. How long should the region be to transfer a molecule from the lower state to an equal-population superposition for the first time?</p><p>The transition probability is <span class=\"fl-inline\">\\sin^2(\\Omega t/2)</span>. The first value of one half requires <span class=\"fl-inline\">\\Omega t/2=\\pi/4</span>, giving</p><span class=\"fl-display\">t=\\frac{\\pi}{2\\Omega}=\\frac{1}{4(5000)}\\,\\mathrm s=50\\,\\mu\\mathrm s.</span><p>The required length is <span class=\"fl-inline\">vt=0.030</span> m. A region twice as long would give complete transfer at the selected velocity. The coherent equal populations after a quarter cycle have a definite relative phase set by the drive.</p>",
    "heading": "Worked example - Choosing the length of a resonant cavity",
    "kind": "example"
   },
   {
    "body": "<p>What transfer probability does the same 3.0 cm region give for molecules moving at 300 m/s? How should the field amplitude change to recover the original result?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>At the lower speed the transit takes twice as long. Use the same resonant drive with <span class=\"fl-inline\">\\Omega/(2\\pi)=5.0\\,\\mathrm{kHz}</span>.</p><span class=\"fl-display\">t=\\frac{0.030\\,\\mathrm m}{300\\,\\mathrm{m/s}}=100\\,\\mu\\mathrm s,\\qquad \\Omega t=\\pi.</span><p>Thus <span class=\"fl-inline\">P=\\sin^2(\\Omega t/2)=1</span>. Halving the field amplitude halves <span class=\"fl-inline\">\\Omega</span> and restores the original area <span class=\"fl-inline\">\\pi/2</span>, giving <span class=\"fl-inline\">P=\\sin^2(\\pi/4)=1/2</span>.</p>"
   },
   {
    "body": "<p>An initially lower-state molecule receives two resonant <span class=\"fl-inline\">\\pi/2</span> pulses, with negligible evolution between them. Compare equal microwave phases with a phase reversal of the second pulse.</p>",
    "heading": "Self-check - Two resonant pulses",
    "kind": "check",
    "answer": "<p>Equal phases give total area <span class=\"fl-inline\">\\pi</span> and complete inversion. Opposite phases give total signed area zero and return the molecule to the lower state. Each pulse by itself would have produced a transition probability of <span class=\"fl-inline\">1/2</span>.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Transitions off resonance",
  "page": 11,
  "groups": [
   {
    "body": "<p>How do detuning and finite interaction time limit transition probability and set the frequency width of a spectroscopic response?</p>"
   },
   {
    "body": "<p>Take a rectangular pulse of duration <span class=\"fl-inline\">T</span> with constant <span class=\"fl-inline\">\\Omega&gt;0</span> and detuning <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span>. In the ordered basis <span class=\"fl-inline\">(I,II)</span>, upper state first, write <span class=\"fl-inline\">\\gamma_{\\rm I}=b_{\\rm I}e^{-i\\Delta t/2}</span> and <span class=\"fl-inline\">\\gamma_{\\rm II}=b_{\\rm II}e^{i\\Delta t/2}</span> in the rotating-wave equations. Differentiating the phase factors gives</p><span class=\"fl-display\">i\\hbar\\dot b=\\frac{\\hbar}{2}\\begin{pmatrix}-\\Delta&amp;\\Omega\\\\\\Omega&amp;\\Delta\\end{pmatrix}b.</span><p>The effective axis is proportional to <span class=\"fl-inline\">(\\Omega,0,-\\Delta)</span>. Its longitudinal sign depends on the basis order. The transition probability depends on <span class=\"fl-inline\">\\Delta^2</span>.</p><span class=\"fl-display\">\\Omega _\\mathrm{eff}=\\sqrt{\\Omega ^2+\\Delta^2},\\quad P_{II\\to I}(T)=\\frac{\\Omega ^2}{\\Omega ^2+\\Delta^2}\\sin ^2\\left(\\frac T2\\sqrt{\\Omega ^2+\\Delta^2}\\right)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The square of <span class=\"fl-inline\">\\Omega\\sigma_x-\\Delta\\sigma_z</span> is <span class=\"fl-inline\">(\\Omega^2+\\Delta^2)I</span>. Expanding the exponential therefore gives the transition amplitude</p><span class=\"fl-display\">b_{\\rm I}(T)=-i\\frac{\\Omega}{\\Omega_{\\rm eff}}\\sin(\\Omega_{\\rm eff}T/2)</span><p>for a lower-state input. In the weak pulse limit <span class=\"fl-inline\">|\\Omega|T\\ll1</span>, hold the lower interaction-picture amplitude near one and integrate the drive.</p><span class=\"fl-display\">P\\simeq\\left(\\frac{\\mu \\mathcal E_d T}{\\hbar}\\right)^2 S_T(\\Delta),\\qquad S_T=\\left[\\frac{\\sin(\\Delta T/2)}{\\Delta T/2}\\right]^2.</span><p>The normalized peak has <span class=\"fl-inline\">S_T(0)=1</span> by continuity. Its first zeros are at <span class=\"fl-inline\">\\Delta=\\pm2\\pi/T</span>. Substituting <span class=\"fl-inline\">x=\\Delta T/2</span> into the area integral gives</p><span class=\"fl-display\">\\int_{-\\infty}^{\\infty}S_T(\\Delta)\\,d\\Delta=\\frac2T\\int_{-\\infty}^{\\infty}\\frac{\\sin^2x}{x^2}\\,dx=\\frac{2\\pi}T.</span><p>The central response is concentrated within a detuning of order <span class=\"fl-inline\">\\pi/T</span>. Longer coherent observation narrows the selector.</p><p>The off-resonance probability contains a bound independent of how long the field acts. The sine squared can reach one, but the factor in front limits the transfer.</p><span class=\"fl-display\">P_{\\max}=\\frac{1}{1+(\\Delta/\\Omega)^2},\\qquad T_{\\rm first\\ max}=\\frac{\\pi}{\\sqrt{\\Omega^2+\\Delta^2}}.</span><p>The peak occurs earlier as the detuning grows, while its height falls.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Off-resonance contributions do not vanish because of an arbitrary prohibition; they partially cancel through accumulated phase. Longer coherent observation sharpens frequency discrimination but also makes decoherence and field stability more important. Strong driving broadens the response through the coupling itself and can invalidate the weak sinc-squared picture.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>On resonance the exact result becomes <span class=\"fl-inline\">\\sin^2(\\Omega T/2)</span>. The probability is even in detuning. For <span class=\"fl-inline\">T=1\\,\\mathrm{ms}</span>, the first zero lies <span class=\"fl-inline\">1/T=1\\,\\mathrm{kHz}</span> from the center in ordinary frequency. Relative to <span class=\"fl-inline\">24\\,\\mathrm{GHz}</span> this is about <span class=\"fl-inline\">4.2\\times10^{-8}</span>. The full width between the two zeros is twice this offset. Use the weak kernel only while <span class=\"fl-inline\">|\\Omega|T\\ll1</span> and depletion is negligible.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A rectangular pulse produces the stated sinc structure; smooth pulse envelopes have different Fourier sidelobes. Inhomogeneous broadening, Doppler distributions, collisions, finite lifetime, power broadening, and multilevel structure alter observed line shapes.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The width of a finite-time resonance is not evidence that each ideal molecule has a randomly changing gap. It can arise solely from the finite coherent interrogation window.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Detuned Rabi response supports spectral resolution, selective control, velocity measurement, line-shape analysis, and optimization of maser cavity length.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-09T-13-17.webp\" alt=\"Off Resonance · time · excited population · resonant · detuned · detuning speeds the effective rotation while reducing maximum transfer\"></button><figcaption>Detuning tilts the effective rotation axis and finite duration produces a narrow response.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A rectangular pulse has duration <span class=\"fl-inline\">T=\\pi/\\Omega</span>, chosen to invert a resonant molecule. At what smallest positive detuning <span class=\"fl-inline\">\\Delta</span> does that same pulse give zero excitation after the interaction, assuming constant drive and the rotating-wave approximation?</p><p>Off resonance the oscillation angular frequency grows to <span class=\"fl-inline\">\\sqrt{\\Omega^2+\\Delta^2}</span> and the maximum transfer decreases. The first zero beyond the resonant setting occurs when the sine argument reaches <span class=\"fl-inline\">\\pi</span>.</p><span class=\"fl-display\">\\frac{\\pi}{2\\Omega}\\sqrt{\\Omega^2+\\Delta^2}=\\pi.</span><p>The effective frequency must be <span class=\"fl-inline\">2\\Omega</span>, so <span class=\"fl-inline\">\\Delta=\\sqrt3\\,\\Omega</span>. The molecule can have a nonzero excited-state population during the pulse even though the final population is zero.</p>",
    "heading": "Worked example - A detuned pulse that returns every molecule",
    "kind": "example"
   },
   {
    "body": "<p>Stop this detuned pulse halfway through. What fraction is then excited? What would the halfway fraction be on resonance?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>At the selected detuning the halfway sine argument is <span class=\"fl-inline\">\\pi/2</span> and the prefactor is <span class=\"fl-inline\">\\Omega^2/(4\\Omega^2)=1/4</span>. The detuned molecule reaches 25 percent excitation. At resonance the argument is <span class=\"fl-inline\">\\pi/4</span> and the prefactor is one, giving 50 percent.</p>"
   },
   {
    "body": "<p>If <span class=\"fl-inline\">\\Omega/(2\\pi)=3\\,\\mathrm{kHz}</span> and the drive is offset from resonance by <span class=\"fl-inline\">4\\,\\mathrm{kHz}</span>, what is the earliest maximum and what fraction can be transferred?</p>",
    "heading": "Self-check - A frequency offset in hertz",
    "kind": "check",
    "answer": "<p>Let <span class=\"fl-inline\">\\Delta</span> be the angular detuning. The oscillation rate is set by both the drive and the offset.</p><span class=\"fl-display\">\\frac{\\Omega_{\\rm eff}}{2\\pi}=\\frac{\\sqrt{\\Omega^2+\\Delta^2}}{2\\pi}=\\sqrt{3^2+4^2}\\,\\mathrm{kHz}=5\\,\\mathrm{kHz}.</span><p>The first maximum occurs when <span class=\"fl-inline\">\\Omega_{\\rm eff}t/2=\\pi/2</span>.</p><span class=\"fl-display\">t_{\\rm peak}=\\frac{\\pi}{\\Omega_{\\rm eff}}=100\\,\\mu\\mathrm s,\\qquad P_{\\max}=\\frac{\\Omega^2}{\\Omega_{\\rm eff}^2}=\\frac9{25}=0.36.</span><p>The sign of the detuning drops out of both results.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The absorption of light",
  "page": 13,
  "groups": [
   {
    "body": "<p>How does a continuum or noisy radiation field produce an absorption rate, and how are absorption, stimulated emission, and amplification distinguished?</p>"
   },
   {
    "body": "<p>Treat weak broadband radiation as a superposition of frequency components with random relative phases. For an initially lower-state ensemble, each narrow spectral component contributes a small transition probability. Averaging long compared with field correlation times converts coherent growth into a rate proportional to spectral intensity at the transition frequency and to the squared dipole matrix element.</p><span class=\"fl-display\">\\mathcal I=2\\epsilon_0 c\\mathcal E_d^2,\\quad P_\\omega (T)=\\frac{\\mu ^2\\mathcal E_d^2 T^2}{\\hbar ^2}S_T(\\omega -\\omega_0 ),\\quad R_\\mathrm{abs-net}\\propto(N_{II}-N_I)\\mathcal I_\\omega (\\omega_0 )</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A traveling wave with peak field <span class=\"fl-inline\">2\\mathcal E_d</span> has cycle-averaged intensity <span class=\"fl-inline\">\\mathcal I=\\epsilon_0 c(2\\mathcal E_d)^2/2</span>. For a single weak tone with detuning <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span>, integrate the transition amplitude before taking its squared magnitude.</p><span class=\"fl-display\">a_{\\rm I}\\simeq-\\frac{i\\mu\\mathcal E_d}{\\hbar}\\int_0^T e^{-i\\Delta t}\\,dt,\\qquad K_T(\\Delta)=\\frac{4\\sin^2(\\Delta T/2)}{\\Delta^2}.</span><p>Here <span class=\"fl-inline\">K_T=T^2 S_T</span> is the squared magnitude of the integral. Its peak is <span class=\"fl-inline\">T^2</span> and the area is <span class=\"fl-inline\">2\\pi T</span>. For independent random phases, cross terms average out. Sum the probabilities using the spectral intensity per angular frequency <span class=\"fl-inline\">\\mathcal I_\\omega</span>.</p><span class=\"fl-display\">P(T)\\simeq\\frac{\\mu^2}{2\\epsilon_0 c\\hbar^2}\\int \\mathcal I_\\omega(\\omega)K_T(\\omega-\\omega_0)\\,d\\omega.</span><p>For a spectrum smooth over the molecular response, replace <span class=\"fl-inline\">\\mathcal I_\\omega</span> by its value at <span class=\"fl-inline\">\\omega_0</span>. The area of the kernel gives a rate for one aligned polarization.</p><span class=\"fl-display\">R_{\\rm abs}=\\frac{P(T)}{T}\\simeq\\frac{\\pi\\mu^2\\mathcal I_\\omega(\\omega_0)}{\\epsilon_0 c\\hbar^2}.</span><p>Equivalently, writing the rate as <span class=\"fl-inline\">B_{12}u_\\omega(\\omega_0)</span> defines the Einstein coefficient for a chosen spectral energy density. To switch to intensity per hertz use <span class=\"fl-inline\">\\mathcal I_\\nu=2\\pi\\mathcal I_\\omega</span> at corresponding frequencies. Isotropic orientation averaging gives <span class=\"fl-inline\">\\langle\\cos^2\\theta\\rangle=1/3</span> for a fixed linear polarization.</p><p>For a deterministic weak pulse, a different but related calculation uses the Fourier convention <span class=\"fl-inline\">\\mathcal E(t)=\\int \\tilde{\\mathcal E}(\\omega)e^{-i\\omega t}\\,d\\omega</span>. Integrating over the entire pulse gives</p><span class=\"fl-display\">\\int \\mathcal E(t)e^{i\\omega_0t}\\,dt=2\\pi\\tilde{\\mathcal E}(\\omega_0).</span><p>The corresponding squared amplitude contains <span class=\"fl-inline\">4\\pi^2</span>. This factor belongs to that Fourier convention. It must not be inserted again in the spectral-intensity rate.</p><p>For two nondegenerate states let <span class=\"fl-inline\">W</span> be the stimulated transition rate per molecule in either direction. Each upward transition takes energy <span class=\"fl-inline\">\\hbar\\omega_0</span> from the field, while each stimulated downward transition returns it.</p><span class=\"fl-display\">P_{\\rm matter}=\\hbar\\omega_0 W(N_{II}-N_I).</span><p>This counts only the field-induced contribution. Spontaneous decay is a separate term.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Intensity determines squared field amplitude, while transition probability depends on squared dipole matrix element. The displayed <i>R<sub>abs-net</sub>&gt;0</i> means net absorption when the lower population <i>N<sub>II</sub></i> exceeds upper <i>N<sub>I</sub></i>. Net gain is its negative and requires <i>N<sub>I</sub>&gt;N<sub>II</sub></i>, followed by gain exceeding cavity loss. A maser therefore needs preparation, resonance, feedback, and saturation control.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>The resonance condition uses energy difference, not absolute energy. Doubling weak-field intensity doubles the rate, whereas doubling field amplitude quadruples intensity. Equal upper and lower populations give zero net stimulated gain though transitions continue both ways. The line shape area and peak-width tradeoff are consistent with finite-time Fourier response.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>At strong intensity, populations saturate and rate equations derived from first-order perturbation fail. A complete theory can require field quantization, spontaneous emission, cavity mode structure, thermal statistics, Doppler shifts, and collisional relaxation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Absorption and stimulated emission are not different coupling mechanisms; they are opposite population changes driven by the same matrix element. Net amplification depends on populations and cavity loss.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The reasoning connects the ammonia maser to lasers, absorption spectroscopy, Einstein coefficients, cavity quantum electrodynamics, and frequency standards.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-09T-15-22.webp\" alt=\"Absorption Lineshape · drive frequency · absorption · a finite interaction time and decoherence give the resonance a measurable width\"></button><figcaption>A finite-time line kernel samples spectral intensity and connects absorption to maser gain.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Two weak noise sources deliver the same integrated intensity to an ammonia sample. Each has a nearly flat spectrum centered on the inversion line. Their bandwidths are 2 MHz and 10 MHz, both much wider than the molecular response. Which gives the larger absorption rate if the level populations are held fixed?</p><p>Only frequencies within the response contribute appreciably. Approximate the local spectral density by total intensity divided by bandwidth, using the same frequency units for both sources. The common molecular response integral cancels in the ratio.</p><span class=\"fl-display\">\\frac{R_{2}}{R_{10}}\\simeq\\frac{\\mathcal I/(2\\,\\mathrm{MHz})}{\\mathcal I/(10\\,\\mathrm{MHz})}=5.</span><p>For a population concentrated in the lower state, the narrower source drives about five times as much absorption. This comparison assumes unsaturated transitions and exposure long enough for a rate description.</p>",
    "heading": "Worked example - Spreading the same microwave power over more frequencies",
    "kind": "example"
   },
   {
    "body": "<p>Keep the two spectra unchanged but make the upper and lower populations equal for a nondegenerate doublet. What happens to net stimulated absorption and to individual transitions?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The upward and downward stimulated rates balance, so their net energy transfer vanishes for either source. Molecules still make transitions in both directions. Spontaneous emission is an additional downward process and can change the populations unless an external preparation maintains them.</p>"
   },
   {
    "body": "<p>Of 100 molecules, 70 start in the upper level and 30 in the lower. During a short interval each has a 2% stimulated transition probability. How many transitions are expected, and what is the net change in the field’s photon count?</p>",
    "heading": "Self-check - Net energy transfer from a population imbalance",
    "kind": "check",
    "answer": "<p>Expect <span class=\"fl-inline\">70(0.02)=1.4</span> emissions and <span class=\"fl-inline\">30(0.02)=0.6</span> absorptions. The total expected number of events is two. The field gains <span class=\"fl-inline\">1.4-0.6=0.8</span> photons on average, with integer photon changes in each actual run.</p>"
   },
   {
    "heading": "Self-check - The same spectrum in two units",
    "kind": "check",
    "body": "<p>A source is flat across a narrow band of width <span class=\"fl-inline\">B</span> hertz. The spectrometer switches its horizontal axis from <span class=\"fl-inline\">\\nu</span> to <span class=\"fl-inline\">\\omega</span>. What happens to the bandwidth, the plotted intensity per unit frequency and the predicted absorption rate?</p>",
    "answer": "<p>The band now spans <span class=\"fl-inline\">2\\pi B</span> radians per second. The same intensity is spread over a numerical interval larger by <span class=\"fl-inline\">2\\pi</span>, so the density is smaller by that factor.</p><span class=\"fl-display\">\\mathcal I_\\omega\\,d\\omega=\\mathcal I_\\nu\\,d\\nu,\\qquad\\mathcal I_\\omega=\\frac{\\mathcal I_\\nu}{2\\pi}.</span><p>Converting the coefficient as well as the density leaves the predicted absorption rate unchanged.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 15,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Two localized ammonia configurations have equal diagonal energy <span class=\"fl-inline\">E_0</span> and coupling <span class=\"fl-inline\">-A</span> with <span class=\"fl-inline\">A&gt;0</span>. Find the transition angular frequency and ordinary frequency between the inversion states.</p><p><b>Solution.</b> The antisymmetric state <span class=\"fl-inline\">|I\\rangle</span> has energy <span class=\"fl-inline\">E_0+A</span> and the symmetric state <span class=\"fl-inline\">|II\\rangle</span> has energy <span class=\"fl-inline\">E_0-A</span>. Their relative phase changes in magnitude by <span class=\"fl-inline\">2At/\\hbar</span>. Matching that phase rate to a resonant drive gives</p><span class=\"fl-display\">\\hbar\\omega_0=(E_0+A)-(E_0-A)=2A,</span><span class=\"fl-display\">\\omega_0=\\frac{2A}{\\hbar},\\qquad \\nu_0=\\frac{\\omega_0}{2\\pi}=\\frac{2A}{h}.</span><p><b>Check.</b> The common molecular energy cancels. Dividing an energy by <span class=\"fl-inline\">h</span> yields cycles per second, while dividing by <span class=\"fl-inline\">\\hbar</span> gives the angular rate. One full cycle takes time <span class=\"fl-inline\">h/(2A)</span>.</p>",
    "heading": "Worked Example 1 - Inversion gap",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> The localized configurations have opposite dipoles. Choose <span class=\"fl-inline\">d_1=-\\mu</span> and <span class=\"fl-inline\">d_2=+\\mu</span>, consistent with energy shifts <span class=\"fl-inline\">+\\mu\\mathcal E</span> and <span class=\"fl-inline\">-\\mu\\mathcal E</span> in a static field. Find the dipole matrix in the parity basis.</p><p><b>Solution.</b> Let <span class=\"fl-inline\">|I\\rangle=(|1\\rangle-|2\\rangle)/\\sqrt2</span> and <span class=\"fl-inline\">|II\\rangle=(|1\\rangle+|2\\rangle)/\\sqrt2</span>. The dipole operator acts diagonally in the localized basis. Acting on either parity ket changes its relative sign.</p><span class=\"fl-display\">\\hat d|I\\rangle=-\\mu|II\\rangle,\\qquad</span><span class=\"fl-display\">\\hat d|II\\rangle=-\\mu|I\\rangle.</span><p>Orthogonality now gives both diagonal expectations zero, while the transition element <span class=\"fl-inline\">\\langle I|\\hat d|II\\rangle</span> is <span class=\"fl-inline\">-\\mu</span>. Its magnitude is independent of the phase assigned to either ket.</p><p><b>Field check.</b> The interaction <span class=\"fl-inline\">-\\hat d\\mathcal E</span> has off-diagonal entries <span class=\"fl-inline\">+\\mu\\mathcal E</span> in the parity basis. Thus a static field can mix the two states, and an oscillating field can drive transitions even though both zero-field expectations vanish.</p>",
    "heading": "Worked Example 2 - Dipole matrix in parity basis",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A static field shifts the localized diagonal energies to <span class=\"fl-inline\">E_0\\pm\\mu\\mathcal E</span> and leaves the coupling <span class=\"fl-inline\">-A</span> unchanged. Find the eigenenergies and identify the dominant scale at large field.</p><p><b>Solution.</b> Subtract <span class=\"fl-inline\">E_0 I</span> and call the remaining eigenvalue <span class=\"fl-inline\">u=E-E_0</span>. The determinant of the shifted eigenvalue equation gives</p><span class=\"fl-display\">(\\mu\\mathcal E-u)(-\\mu\\mathcal E-u)-A^2=0,</span><span class=\"fl-display\">u^2=A^2+\\mu^2\\mathcal E^2.</span><p>Thus <span class=\"fl-inline\">E_\\pm=E_0\\pm\\sqrt{A^2+\\mu^2\\mathcal E^2}</span>. At zero field the upper and lower branches give <span class=\"fl-inline\">E_0+A</span> and <span class=\"fl-inline\">E_0-A</span>.</p><p><b>Strong-field check.</b> For <span class=\"fl-inline\">|\\mu\\mathcal E|\\gg A</span>, factor out <span class=\"fl-inline\">|\\mu\\mathcal E|</span> from the square root. The positive energy offset becomes approximately <span class=\"fl-inline\">|\\mu\\mathcal E|+A^2/(2|\\mu\\mathcal E|)</span>. The two eigenstates approach localized configurations. Reversing the field interchanges which configuration is lower.</p>",
    "heading": "Worked Example 3 - Static-field eigenenergies",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the leading weak-field energy shift and the induced dipole of each inversion branch when <span class=\"fl-inline\">|\\mu\\mathcal E|\\ll A</span>.</p><p><b>Solution.</b> Factor <span class=\"fl-inline\">A</span> from the positive square root and use <span class=\"fl-inline\">\\sqrt{1+x}\\simeq1+x/2</span> with <span class=\"fl-inline\">x=(\\mu\\mathcal E/A)^2</span>. The two branches become</p><span class=\"fl-display\">E_\\pm\\simeq E_0\\pm A\\pm\\frac{\\mu^2\\mathcal E^2}{2A}.</span><p>The same sign is taken in both terms. Each leading energy shift is even in the field, in accord with the vanishing dipole expectation of an unperturbed parity state.</p><p><b>Dipole check.</b> Differentiate each energy at fixed branch. The effective dipole along the field axis is</p><span class=\"fl-display\">d_\\pm=-\\frac{\\partial E_\\pm}{\\partial\\mathcal E}</span><span class=\"fl-display\">\\simeq\\mp\\frac{\\mu^2\\mathcal E}{A}.</span><p>The lower state develops a dipole along a positive field and the upper one develops the opposite sign. Both induced dipoles vanish linearly as the field is removed.</p>",
    "heading": "Worked Example 4 - Weak Stark shift",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> The magnitude <span class=\"fl-inline\">\\mathcal E(x)</span> of a weak electric field increases along <span class=\"fl-inline\">+x</span>. Find the force on molecules following the upper and lower inversion branches adiabatically. What happens in an idealized ensemble with uniformly distributed, fixed molecular orientations?</p><p><b>Solution.</b> The position-dependent part of each weak-field energy is <span class=\"fl-inline\">\\pm\\mu^2\\mathcal E(x)^2/(2A)</span> for a dipole axis parallel to the field. Take the negative spatial derivative.</p><span class=\"fl-display\">F_\\pm=-\\frac{dE_\\pm}{dx}</span><span class=\"fl-display\">\\simeq\\mp\\frac{\\mu^2}{A}\\mathcal E\\frac{d\\mathcal E}{dx}.</span><p>The lower branch moves toward stronger field and the upper branch toward weaker field. In a uniform field the two energies can be shifted with no force on either branch.</p><p><b>Orientation check.</b> If the direction of the field is fixed, each molecular axis at angle <span class=\"fl-inline\">\\theta</span> contributes a projection <span class=\"fl-inline\">\\mu\\cos\\theta</span>. The force scales with <span class=\"fl-inline\">\\cos^2\\theta</span>. For isotropic frozen orientations the average factor is <span class=\"fl-inline\">\\frac12\\int_{-1}^1 u^2\\,du=1/3</span>. A beam selected into definite rotational states would require the corresponding rotational matrix elements.</p>",
    "heading": "Worked Example 5 - State-selector force",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> The applied field is <span class=\"fl-inline\">\\mathcal E(t)=2\\mathcal E_d\\cos\\omega t</span>. Identify the resonant Rabi angular frequency <span class=\"fl-inline\">\\Omega</span> for transition dipole magnitude <span class=\"fl-inline\">\\mu</span>. How does the expression look in terms of peak field?</p><p><b>Solution.</b> Write the real field as two rotating terms,</p><span class=\"fl-display\">\\mathcal E(t)=\\mathcal E_d(e^{i\\omega t}+e^{-i\\omega t}).</span><p>On resonance one term cancels the transition phase in the interaction picture. In the rotating-wave approximation discard the term oscillating at twice the transition frequency. The remaining off-diagonal energy magnitude is <span class=\"fl-inline\">\\mu\\mathcal E_d</span>. Matching it to <span class=\"fl-inline\">\\hbar\\Omega/2</span> gives</p><span class=\"fl-display\">\\Omega=\\frac{2\\mu\\mathcal E_d}{\\hbar}</span><span class=\"fl-display\">=\\frac{\\mu\\mathcal E_{\\rm peak}}{\\hbar}.</span><p><b>Check.</b> The peak field is <span class=\"fl-inline\">2\\mathcal E_d</span>. Both expressions have inverse-time units and describe the same drive. Treating <span class=\"fl-inline\">\\mathcal E_d</span> as the peak value would introduce a factor-of-two error.</p>",
    "heading": "Worked Example 6 - Declared Rabi convention",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A resonant square pulse drives a molecule initially in the lower state <span class=\"fl-inline\">|II\\rangle</span>. Find the first complete-transfer time and the time needed for an equal superposition.</p><p><b>Solution.</b> Choose a positive real resonant coupling <span class=\"fl-inline\">\\hbar\\Omega/2</span> in the rotating frame. With no loss the state after pulse area <span class=\"fl-inline\">\\Theta=\\Omega t</span> is</p><span class=\"fl-display\">|\\psi\\rangle=\\cos(\\Theta/2)|II\\rangle</span><span class=\"fl-display\">\\qquad-i\\sin(\\Theta/2)|I\\rangle.</span><p>The first complete transfer occurs when the cosine first vanishes. Thus</p><span class=\"fl-display\">t_\\pi=\\frac{\\pi}{\\Omega}=\\frac{\\pi\\hbar}{2\\mu\\mathcal E_d}.</span><p>At <span class=\"fl-inline\">t_\\pi/2</span> the pulse area is <span class=\"fl-inline\">\\pi/2</span> and the state is <span class=\"fl-inline\">(|II\\rangle-i|I\\rangle)/\\sqrt2</span> in this phase convention. Each energy outcome has probability <span class=\"fl-inline\">1/2</span>.</p><p><b>Check.</b> Doubling the field doubles <span class=\"fl-inline\">\\Omega</span> and halves both times. For an on-resonance pulse with fixed phase and varying amplitude, replace <span class=\"fl-inline\">\\Omega t</span> by the integral of <span class=\"fl-inline\">\\Omega(t)</span> over the pulse.</p>",
    "heading": "Worked Example 7 - Resonant pi pulse",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Continue an ideal resonant drive from initial <span class=\"fl-inline\">|II\\rangle</span> to total pulse area <span class=\"fl-inline\">2\\pi</span>. What is the final state? Does instantaneous pure dephasing exactly halfway through change the final populations?</p><p><b>Solution.</b> On resonance the pulse area <span class=\"fl-inline\">\\Theta</span> fixes both populations. Starting in <span class=\"fl-inline\">|II\\rangle</span>, the probability of reaching <span class=\"fl-inline\">|I\\rangle</span> is</p><span class=\"fl-display\">P_I(\\Theta)=\\sin^2\\left(\\frac{\\Theta}{2}\\right),\\qquad P_I(\\pi)=1,\\quad P_I(2\\pi)=0.</span><p>At the end, the amplitude of <span class=\"fl-inline\">|II\\rangle</span> is <span class=\"fl-inline\">\\cos\\pi=-1</span>. In the rotating frame the ket is <span class=\"fl-inline\">-|II\\rangle</span>, with the same isolated probabilities as the initial state.</p><p><b>Dephasing check.</b> At <span class=\"fl-inline\">\\Theta=\\pi</span> only <span class=\"fl-inline\">|I\\rangle</span> is occupied. There is no off-diagonal coherence in the energy basis for a dephasing event to remove. The remaining <span class=\"fl-inline\">\\pi</span> pulse transfers the population back.</p><p>At <span class=\"fl-inline\">\\Theta=\\pi/2</span> complete dephasing instead produces the equal mixture <span class=\"fl-inline\">\\rho=I_2/2</span>. Any remaining unitary drive <span class=\"fl-inline\">U</span> leaves it unchanged because <span class=\"fl-inline\">U\\rho U^\\dagger=UU^\\dagger/2=I_2/2</span>. Both final probabilities are then <span class=\"fl-inline\">1/2</span>.</p>",
    "heading": "Worked Example 8 - Two-pi return",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A square pulse drives a lower-state molecule with Rabi angular frequency <span class=\"fl-inline\">\\Omega&gt;0</span> and detuning <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span>. How large can the upper-state probability become? Compare <span class=\"fl-inline\">\\Omega=|\\Delta|</span> with twice that drive strength.</p><p><b>Solution.</b> In the lossless rotating-wave model the effective angular frequency is <span class=\"fl-inline\">W=\\sqrt{\\Omega^2+\\Delta^2}</span>. The probability is</p><span class=\"fl-display\">P(t)=\\frac{\\Omega^2}{W^2}\\sin^2(Wt/2).</span><p>The first maximum occurs at <span class=\"fl-inline\">t=\\pi/W</span>. The sine squared can reach one, leaving</p><span class=\"fl-display\">P_{\\max}=\\frac{\\Omega^2}{\\Omega^2+\\Delta^2}.</span><p>At fixed nonzero detuning the two stated drives give maxima <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">4/5</span>. The optimal pulse duration also changes.</p><p><b>Check.</b> Resonance gives unit transfer. For <span class=\"fl-inline\">|\\Delta|\\gg\\Omega</span> the maximum falls as <span class=\"fl-inline\">(\\Omega/\\Delta)^2</span>. Detuning tilts the rotation axis, restricting how close the state can come to complete inversion.</p>",
    "heading": "Worked Example 9 - Detuned maximum",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A weak rectangular pulse acts for time <span class=\"fl-inline\">T</span>. Find the first zeros of its transition probability as a function of angular detuning <span class=\"fl-inline\">\\Delta</span>. How would a Gaussian envelope change the spectral shape?</p><p><b>Solution.</b> With negligible depletion the contributions at successive times add with relative phase <span class=\"fl-inline\">\\Delta t</span>. Divide their integral by the resonant amplitude factor <span class=\"fl-inline\">T</span>.</p><span class=\"fl-display\">\\frac1T\\int_0^T e^{i\\Delta t}\\,dt</span><span class=\"fl-display\">=e^{i\\Delta T/2}\\frac{\\sin(\\Delta T/2)}{\\Delta T/2}.</span><p>The probability relative to its peak is the squared magnitude of the last fraction. Its first zeros occur at <span class=\"fl-inline\">\\Delta=\\pm2\\pi/T</span>. In ordinary frequency the distance from the peak to either zero is <span class=\"fl-inline\">1/T</span> and the full zero-to-zero width is <span class=\"fl-inline\">2/T</span>.</p><p><b>Shape check.</b> A field envelope <span class=\"fl-inline\">e^{-t^2/(2\\sigma_t^2)}</span> over the whole time axis transforms to an amplitude proportional to <span class=\"fl-inline\">e^{-\\Delta^2\\sigma_t^2/2}</span>. The probability profile is Gaussian with no side zeros. Its characteristic width still scales inversely with the pulse duration.</p>",
    "heading": "Worked Example 10 - Finite-pulse width",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> The spectral intensity of weak broadband radiation at the transition frequency doubles. What happens to the absorption rate? Why can extrapolating the result to a very strong field fail?</p><p><b>Solution.</b> In first-order perturbation theory the transition amplitude is proportional to the field amplitude. With the spectral shape fixed, doubling the intensity multiplies the field scale by <span class=\"fl-inline\">\\sqrt2</span>. Squaring the amplitude multiplies the transition probability by two. For the same number of lower-state molecules and the same dipole matrix element,</p><span class=\"fl-display\">R_{\\rm abs}\\propto N_{II}|\\mu|^2\\mathcal I_\\omega(\\omega_0).</span><p>The absorption rate therefore doubles while the lower population remains effectively fixed.</p><p><b>Saturation check.</b> A stronger drive can deplete the lower state and populate the upper one. Stimulated emission then competes with absorption. For equal transition strengths the net absorption contains <span class=\"fl-inline\">N_{II}-N_I</span>, which decreases as the populations equalize. Net absorption need no longer scale linearly with intensity.</p>",
    "heading": "Worked Example 11 - Absorption-rate scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A resonant cavity contains <span class=\"fl-inline\">N_I</span> molecules in the upper state and <span class=\"fl-inline\">N_{II}</span> in the lower state. Each molecule has the same stimulated transition coefficient <span class=\"fl-inline\">g</span> per photon. Photons leak out at fractional rate <span class=\"fl-inline\">\\gamma</span>. Find the condition for a weak signal to grow.</p><p><b>Solution.</b> With photon number <span class=\"fl-inline\">n</span> the upper state contributes <span class=\"fl-inline\">gN_I n</span> by stimulated emission and the lower state removes <span class=\"fl-inline\">gN_{II}n</span> by absorption. Subtract the cavity loss <span class=\"fl-inline\">\\gamma n</span>.</p><span class=\"fl-display\">\\dot n=[g(N_I-N_{II})-\\gamma]n.</span><p>In this small-signal model the populations are held fixed. Exponential amplification requires <span class=\"fl-inline\">N_I-N_{II}&gt;\\gamma/g</span>. Equal populations cancel the stimulated terms, leaving cavity decay.</p><p><b>Extension.</b> A spontaneous contribution <span class=\"fl-inline\">sN_I</span> into this mode supplies photons even at <span class=\"fl-inline\">n=0</span>. It can seed the signal but does not change the coefficient of <span class=\"fl-inline\">n</span> at fixed populations. Pumping or a stream of excited molecules maintains the inversion as stimulated emission drains it.</p>",
    "heading": "Worked Example 12 - Net maser gain",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Use an inversion frequency of <span class=\"fl-inline\">24\\,\\mathrm{GHz}</span> to estimate the photon energy, wavelength and angular frequency. How many cycles occur during a <span class=\"fl-inline\">1\\,\\mathrm{ms}</span> interaction?</p><p><b>Solution.</b> Convert the ordinary frequency to <span class=\"fl-inline\">2.4\\times10^{10}\\,\\mathrm{s^{-1}}</span>. Using <span class=\"fl-inline\">h\\simeq4.136\\times10^{-15}\\,\\mathrm{eV\\,s}</span> and <span class=\"fl-inline\">c\\simeq3.00\\times10^8\\,\\mathrm{m/s}</span> gives</p><span class=\"fl-display\">h\\nu\\simeq9.93\\times10^{-5}\\,\\mathrm{eV},</span><span class=\"fl-display\">\\lambda=\\frac c\\nu\\simeq1.25\\times10^{-2}\\,\\mathrm m.</span><p>The photon energy equals the inversion gap <span class=\"fl-inline\">2A</span>. The wavelength is <span class=\"fl-inline\">1.25\\,\\mathrm{cm}</span>, in the microwave range.</p><p><b>Time check.</b> The angular frequency is <span class=\"fl-inline\">2\\pi\\nu\\simeq1.51\\times10^{11}\\,\\mathrm{rad/s}</span>. Multiplying the ordinary frequency by <span class=\"fl-inline\">10^{-3}\\,\\mathrm s</span> gives <span class=\"fl-inline\">2.4\\times10^7</span> cycles. Using <span class=\"fl-inline\">\\omega</span> instead gives the accumulated phase in radians.</p>",
    "heading": "Worked Example 13 - Ammonia line scales",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find both localized ammonia amplitudes at time <span class=\"fl-inline\">t</span> for arbitrary initial amplitudes <span class=\"fl-inline\">c_1,c_2</span> and off-diagonal coupling <span class=\"fl-inline\">-A</span>. What does a static bias do to transfer from state 1?</p><p><b>Solution.</b> The initial upper and lower parity amplitudes are <span class=\"fl-inline\">(c_1-c_2)/\\sqrt2</span> and <span class=\"fl-inline\">(c_1+c_2)/\\sqrt2</span>. Give them phases for energies <span class=\"fl-inline\">E_0+A</span> and <span class=\"fl-inline\">E_0-A</span>, respectively. Adding and subtracting the resulting amplitudes recovers the localized basis. Write <span class=\"fl-inline\">u=At/\\hbar</span> and <span class=\"fl-inline\">g=e^{-iE_0t/\\hbar}</span>. Then</p><span class=\"fl-display\">C_1(t)=g(c_1\\cos u+i c_2\\sin u),</span><span class=\"fl-display\">C_2(t)=g(c_2\\cos u+i c_1\\sin u).</span><p>At zero time these return <span class=\"fl-inline\">c_1,c_2</span>. The two columns have norm one and zero overlap, so every initial norm is preserved.</p><p><b>Bias check.</b> With diagonal shifts <span class=\"fl-inline\">\\pm\\delta</span>, the Hamiltonian after removing <span class=\"fl-inline\">E_0 I</span> is <span class=\"fl-inline\">K=\\delta\\sigma_z-A\\sigma_x</span>. Since <span class=\"fl-inline\">K^2=(A^2+\\delta^2)I</span>, the sine part of the evolution is <span class=\"fl-inline\">-i(K/B)\\sin(Bt/\\hbar)</span> with <span class=\"fl-inline\">B=\\sqrt{A^2+\\delta^2}</span>. Starting in state 1 gives</p><span class=\"fl-display\">P_2(t)=\\frac{A^2}{B^2}\\sin^2(Bt/\\hbar).</span><p>A nonzero bias reduces the maximum below one.</p>",
    "heading": "Worked Example 14 - General localized evolution",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the fractional Fourier resolution of a <span class=\"fl-inline\">1\\,\\mathrm{ms}</span> interaction on a <span class=\"fl-inline\">24\\,\\mathrm{GHz}</span> line. Use the peak-to-first-zero distance for a weak rectangular pulse. What changes if the molecular transit times vary?</p><p><b>Solution.</b> The normalized probability profile is <span class=\"fl-inline\">S_T(\\Delta)=[\\sin(\\Delta T/2)/(\\Delta T/2)]^2</span> for angular detuning <span class=\"fl-inline\">\\Delta</span>. The first zero has <span class=\"fl-inline\">|\\Delta|=2\\pi/T</span>. Dividing by <span class=\"fl-inline\">2\\pi</span> gives</p><span class=\"fl-display\">\\delta f=1/T=10^3\\,\\mathrm{Hz},</span><span class=\"fl-display\">\\frac{\\delta f}{f_0}=\\frac{10^3}{24\\times10^9}</span><span class=\"fl-display\">\\simeq4.17\\times10^{-8}.</span><p>Equivalently, the fractional scale is the reciprocal of the number of coherent cycles. Integrating the unit-height profile over angular detuning gives <span class=\"fl-inline\">2\\pi/T</span>, also inversely proportional to duration.</p><p><b>Transit check.</b> For path length <span class=\"fl-inline\">L</span> and speed <span class=\"fl-inline\">v</span>, <span class=\"fl-inline\">T=L/v</span> and the first-zero offset is <span class=\"fl-inline\">v/L</span>. Faster molecules give broader profiles. Averaging the measured probabilities over different speeds tends to fill the individual zeros.</p>",
    "heading": "Worked Example 15 - One-millisecond resolution",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A plane wave has electric field <span class=\"fl-inline\">2\\mathcal E_d\\cos\\omega t</span> parallel to the transition dipole. Find the intensity and weak resonant transition probability after time <span class=\"fl-inline\">T</span>. Explain how random broadband radiation gives a constant rate.</p><p><b>Solution.</b> Average the traveling-wave flux <span class=\"fl-inline\">\\epsilon_0 c\\mathcal E(t)^2</span> over a cycle. The average of cosine squared is <span class=\"fl-inline\">1/2</span>, giving <span class=\"fl-inline\">\\mathcal I=2\\epsilon_0 c\\mathcal E_d^2</span>. In the rotating-wave approximation the resonant term contributes amplitude <span class=\"fl-inline\">-i\\mu\\mathcal E_d T/\\hbar</span>. Hence</p><span class=\"fl-display\">P\\simeq\\frac{\\mu^2\\mathcal E_d^2 T^2}{\\hbar^2}</span><span class=\"fl-display\">=\\frac{\\mu^2\\mathcal I T^2}{2\\epsilon_0 c\\hbar^2}.</span><p>This is the small-area limit <span class=\"fl-inline\">\\Omega T\\ll1</span> of the resonant sine-squared law.</p><p><b>Broadband check.</b> Let <span class=\"fl-inline\">\\mathcal I_\\omega</span> be intensity per angular frequency. Independent spectral phases remove the cross terms on averaging. Each component contributes the weak probability weighted by <span class=\"fl-inline\">S_T(\\omega-\\omega_0)</span>. If the spectral intensity is nearly constant over the peak, the factor <span class=\"fl-inline\">T^2</span> times the profile area <span class=\"fl-inline\">2\\pi/T</span> becomes <span class=\"fl-inline\">2\\pi T</span>. Thus before depletion,</p><span class=\"fl-display\">\\frac{P}{T}\\simeq\\frac{\\pi\\mu^2\\mathcal I_\\omega(\\omega_0)}{\\epsilon_0 c\\hbar^2}.</span><p>The probability grows linearly with duration in this regime. The quadratic law above applies to one coherent resonant component.</p>",
    "heading": "Worked Example 16 - Intensity convention and weak probability",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why do unperturbed parity states have zero permanent dipole expectation?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Each inversion eigenket places equal probability in the two localized configurations. The diagonal dipoles <span class=\"fl-inline\">-\\mu</span> and <span class=\"fl-inline\">+\\mu</span> therefore cancel. Equivalently, reflection leaves the probability distribution unchanged but reverses the dipole operator.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can those same states absorb microwaves?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A drive couples two different energy states through the transition element <span class=\"fl-inline\">\\langle I|\\hat d|II\\rangle</span>. Its magnitude is <span class=\"fl-inline\">\\mu</span> because the dipole operator changes one parity combination into the other. The two diagonal expectations can both vanish while this coupling remains finite.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is the weak static Stark shift quadratic?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> For nondegenerate parity levels the linear energy shift would be the applied field times the negative unperturbed dipole expectation. That expectation vanishes. Mixing with the opposite parity level then gives the first nonzero shift, proportional to <span class=\"fl-inline\">\\mathcal E^2</span> for <span class=\"fl-inline\">|\\mu\\mathcal E|\\ll A</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does a field gradient add beyond a uniform field?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A uniform field can change an internal energy without exerting a translational force. A gradient makes that energy depend on position. The force is its negative spatial derivative, so branches with opposite energy slopes can separate in the same apparatus.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is resonance in amplitude language?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In the rotating frame the transition phase and one component of the drive cancel at resonance. Successive small amplitudes then add with the same phase. Away from resonance their phases drift and contributions from different times can cancel.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does a pi pulse do?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> An ideal resonant pulse of area <span class=\"fl-inline\">\\int\\Omega(t)\\,dt=\\pi</span> exchanges the populations of the two energy states. Starting in the lower state gives unit upper-state probability. A pulse of half that area creates equal populations with a definite relative phase.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does a finite pulse have linewidth?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A finite drive sums amplitudes over only a finite time. For a rectangular pulse the off-resonant phases cancel fully for the first time when <span class=\"fl-inline\">|\\Delta|T=2\\pi</span>. This puts the first zero <span class=\"fl-inline\">1/T</span> cycles per second from resonance. A longer pulse narrows the central peak.</p>"
   },
   {
    "body": "<p><b>Question.</b> What distinguishes maser gain from absorption?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> For equal transition strengths an inverted population makes stimulated emission exceed absorption. For a cavity field to grow, that difference must also overcome photon loss. A weak inversion can therefore give positive material gain while the stored field still decays.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 29,
  "groups": [
   {
    "body": "<p>Localized configurations and energy eigenstates are not interchangeable labels. Zero diagonal dipole in a parity state does not eliminate its off-diagonal transition dipole. The weak Stark effect is quadratic, and beam separation needs a field gradient. A Rabi frequency depends on the declared field-amplitude convention; with <i>E(t)=2E<sub>d</sub>cosω t</i>, <i>Ω=2μE<sub>d</sub>/</i>ℏ. Resonant driving is coherent and oscillatory, not irreversible monotonic absorption. Off-resonant suppression comes from phase cancellation. Finite interaction time alone creates a width of order <i>1/T</i>, while strong coupling can power-broaden. Absorption and stimulated emission share a matrix element; net maser gain additionally requires inversion and gain exceeding cavity loss. Spontaneous emission belongs to a quantized-field description.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Ammonia's localized dipole configurations combine into symmetric and antisymmetric parity states with energies <i>E<sub>0</sub>-A</i> and <i>E<sub>0</sub>+A</i>, gap <i>2A</i>, zero diagonal parity dipoles, and a nonzero transition dipole. A static field gives <i>E<sub>±</sub>=E<sub>0</sub>±√(A<sup>2</sup>+μ<sup>2</sup>E<sup>2</sup>)</i>; its weak shift is quadratic, and a gradient supplies opposite state-dependent forces. For <i>E(t)=2E<sub>d</sub>cosω t</i>, define <i>Ω=2μE<sub>d</sub>/</i>ℏ and <i>Δ=ω-ω<sub>0</sub></i>. Resonance yields <i>P=sin<sup>2</sup>(Ω t/2)</i>; detuning yields <i>P=Ω<sup>2</sup>sin<sup>2</sup>[T√(Ω<sup>2</sup>+Δ<sup>2</sup>)/2]/(Ω<sup>2</sup>+Δ<sup>2</sup>)</i>. Weak finite pulses produce a sinc-squared line of width about <i>1/T</i>. Broadband absorption samples intensity at resonance; inversion changes net absorption into stimulated gain when cavity losses are overcome.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">|I\\rangle =\\frac{|1\\rangle -|2\\rangle }{\\sqrt2},\\quad E_I=E_0+A,\\quad|II\\rangle =\\frac{|1\\rangle +|2\\rangle }{\\sqrt2},\\quad E_{II}=E_0-A,\\quad 2A\\approx10^{-4}\\ \\mathrm{eV}</span>",
    "heading": "9-1 The states of an ammonia molecule"
   },
   {
    "body": "<span class=\"fl-display\">E_\\pm=\\frac{H_{11}+H_{22}}2\\pm\\sqrt{\\left(\\frac{H_{11}-H_{22}}2\\right)^2+|H_{12}|^2},\\quad\\frac{C_2}{C_1}=\\frac{E-H_{11}}{H_{12}}</span>",
    "heading": "9-2 The molecule in a static electric field"
   },
   {
    "body": "<span class=\"fl-display\">i\\hbar \\dot C_1=(E_0+\\mu \\mathcal E)C_1-AC_2,\\quad i\\hbar \\dot C_2=-AC_1+(E_0-\\mu \\mathcal E)C_2,\\quad\\mathcal E(t)=2\\mathcal E_d\\cos \\omega  t</span>",
    "heading": "9-3 Transitions in a time-dependent field"
   },
   {
    "body": "<span class=\"fl-display\">P_{II\\to I}(t)=\\sin ^2\\left(\\frac{\\Omega  t}2\\right)=\\sin ^2\\left(\\frac{\\mu \\mathcal E_d t}\\hbar \\right),\\quad P_{II\\to II}(t)=\\cos ^2\\left(\\frac{\\Omega  t}2\\right)</span>",
    "heading": "9-4 Transitions at resonance"
   },
   {
    "body": "<span class=\"fl-display\">\\Omega _\\mathrm{eff}=\\sqrt{\\Omega ^2+\\Delta^2},\\quad P_{II\\to I}(T)=\\frac{\\Omega ^2}{\\Omega ^2+\\Delta^2}\\sin ^2\\left(\\frac T2\\sqrt{\\Omega ^2+\\Delta^2}\\right)</span>",
    "heading": "9-5 Transitions off resonance"
   },
   {
    "body": "<span class=\"fl-display\">\\mathcal I=2\\epsilon_0 c\\mathcal E_d^2,\\quad P_\\omega (T)=\\frac{\\mu ^2\\mathcal E_d^2 T^2}{\\hbar ^2}S_T(\\omega -\\omega_0 ),\\quad R_\\mathrm{abs-net}\\propto(N_{II}-N_I)\\mathcal I_\\omega (\\omega_0 )</span>",
    "heading": "9-6 The absorption of light"
   },
   {
    "body": "<ul><li><b>Inversion doublet.</b> Two parity energy states split by nitrogen tunneling.</li><li><b>Localized state.</b> Approximate configuration with one dipole orientation.</li><li><b>Parity state.</b> Reflection eigenstate with symmetric or antisymmetric inversion amplitude.</li><li><b>Transition dipole.</b> Off-diagonal dipole matrix element connecting energy states.</li><li><b>Stark effect.</b> Electric-field-dependent shift and mixing of molecular levels.</li><li><b>Induced dipole.</b> Negative field derivative of an energy branch.</li><li><b>State selector.</b> Gradient apparatus that spatially separates internal states.</li><li><b>Drive amplitude.</b> Declared electric-field scale used to define coupling.</li><li><b>Detuning.</b> Drive angular frequency minus molecular transition angular frequency.</li><li><b>Rabi frequency.</b> Coupling-set angular rate of resonant state rotation.</li><li><b>Rotating-wave approximation.</b> Near-resonance omission of rapidly counter-rotating terms.</li><li><b>Pulse area.</b> Time integral of the resonant Rabi rate.</li><li><b>Pi pulse.</b> Pulse area producing ideal complete transfer.</li><li><b>Generalized Rabi frequency.</b> Detuned rotation rate <i>√(Ω<sup>2</sup>+Δ<sup>2</sup>)</i>.</li><li><b>Sinc-squared line.</b> Rectangular-pulse frequency response from finite-time phase addition.</li><li><b>Transit-time broadening.</b> Width set by finite interaction duration.</li><li><b>Power broadening.</b> Coupling-induced widening at stronger drive.</li><li><b>Stimulated emission.</b> Field-driven transition that adds energy coherently to the field.</li><li><b>Population inversion.</b> Upper-state population exceeding lower-state population.</li><li><b>Maser threshold.</b> Condition that microwave gain exceed total cavity loss.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
