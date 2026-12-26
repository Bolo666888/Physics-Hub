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
    "body": "<p>Choose <span class=\"fl-inline\">+z</span> along the field and let <span class=\"fl-inline\">\\gamma=gq/(2m_p)</span> be the signed gyromagnetic ratio. The mass <span class=\"fl-inline\">m_p</span> here belongs to the modeled particle. The dimensionless label <span class=\"fl-inline\">m</span> denotes a projection, so <span class=\"fl-inline\">\\mu_z=\\gamma m\\hbar</span>.</p><span class=\"fl-display\">E_m=E_{\\rm zero}-\\gamma m\\hbar B,\\qquad E_{m+1}-E_m=-\\gamma\\hbar B</span><p>Each step in the label is one unit. Summing <span class=\"fl-inline\">m</span> from <span class=\"fl-inline\">-j</span> to <span class=\"fl-inline\">j</span> gives zero, so the mean of the shifts is zero. The ordering of the levels carries the sign of <span class=\"fl-inline\">\\gamma</span>. The positive resonance frequency uses the magnitude of the gap.</p><span class=\"fl-display\">\\omega_0=\\frac{|E_{m+1}-E_m|}{\\hbar}=|\\gamma|B</span><p>This equally spaced pattern requires a field weak enough to leave the underlying angular momentum coupling intact.</p>",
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
   },
   {
    "body": "<p>In a weak field a <span class=\"fl-inline\">j=3/2</span> system has shifts <span class=\"fl-inline\">E_m=mhf_*</span>, where <span class=\"fl-inline\">f_*=12\\,\\mathrm{MHz}</span>. A transverse drive can connect adjacent magnetic substates. How many distinct positive resonance frequencies does this ideal multiplet produce?</p><p>The four energies in units of <span class=\"fl-inline\">h</span> are <span class=\"fl-inline\">-18,-6,6,18</span> MHz. A detector responding to absorbed photons measures a difference between two energies. For any adjacent upward step,</p><span class=\"fl-display\">f_{\\rm abs}=\\frac{E_{m+1}-E_m}{h}=f_*.</span><p>There are three possible adjacent pairs and just one frequency, 12 MHz. Resolving the four projections spatially and resolving transitions spectroscopically answer different questions. The strength of the common line also depends on populations and transition matrix elements.</p>",
    "heading": "Worked example - Four energy levels and one transition frequency",
    "kind": "example"
   },
   {
    "body": "<p>A small extra energy <span class=\"fl-inline\">hm^2\\delta</span> shifts each level, with <span class=\"fl-inline\">\\delta=0.20\\,\\mathrm{MHz}</span>. What frequencies separate the three adjacent pairs now?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The additional contribution to a gap is <span class=\"fl-inline\">[(m+1)^2-m^2]\\delta=(2m+1)\\delta</span>. For starting labels <span class=\"fl-inline\">-3/2,-1/2,1/2</span> the shifts are <span class=\"fl-inline\">-0.40,0,+0.40</span> MHz. The three frequencies are 11.60, 12.00 and 12.40 MHz. Seeing them separately also requires sufficiently narrow lines.</p>"
   },
   {
    "heading": "Self-check · What sign can a spectral line reveal?",
    "kind": "check",
    "body": "<p>Two spin-half species have <span class=\"fl-inline\">\\gamma_1=+\\gamma</span> and <span class=\"fl-inline\">\\gamma_2=-\\gamma</span> with <span class=\"fl-inline\">\\gamma&gt;0</span>. Can the positive resonance frequency alone identify them? Compare the labels and moments of the lower states.</p>",
    "answer": "<p>For <span class=\"fl-inline\">B&gt;0</span> the level energy is <span class=\"fl-inline\">-\\gamma_i m\\hbar B</span>. Changing the sign of <span class=\"fl-inline\">\\gamma_i</span> exchanges the two energy labels, leaving the positive frequency</p><span class=\"fl-display\">f=\\frac{|\\Delta E|}{2\\pi\\hbar}=\\frac{|\\gamma_i|B}{2\\pi}</span><p>the same for both species. The lower state has <span class=\"fl-inline\">m=+1/2</span> for <span class=\"fl-inline\">\\gamma_1=+\\gamma</span> and <span class=\"fl-inline\">m=-1/2</span> for <span class=\"fl-inline\">\\gamma_2=-\\gamma</span>. Both have <span class=\"fl-inline\">\\mu_z=+\\gamma\\hbar/2</span>. A signed measurement, such as the direction of precession, could distinguish them.</p>"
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
    "body": "<p>Take the incident vertical velocity to be zero and assume small deflections. Over the magnet the force is approximately constant for a given state. Let <span class=\"fl-inline\">a=F_z/m_a</span>, <span class=\"fl-inline\">t_m=L/v</span> and <span class=\"fl-inline\">t_d=D/v</span>.</p><span class=\"fl-display\">v_z=a t_m,\\qquad z_{\\rm exit}=\\tfrac12 a t_m^2</span><p>The field-free drift contributes <span class=\"fl-inline\">v_z t_d</span>. The total displacement at the detector is</p><span class=\"fl-display\">\\Delta z=\\frac{F_z}{m_a}\\left(\\frac{L^2}{2v^2}+\\frac{LD}{v^2}\\right).</span><p>For equal opposite moments the spot separation is <span class=\"fl-inline\">2|\\Delta z|</span>. A continuous distribution of moment projections would smear out this pattern. Silver has two principal components because its relevant electronic angular momentum has <span class=\"fl-inline\">j=1/2</span>.</p>",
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
   },
   {
    "body": "<p>A collimated neutral atomic beam gives a Stern–Gerlach splitting of 2.0 mm at speed <span class=\"fl-inline\">v</span>. A slower part of the same beam travels at <span class=\"fl-inline\">0.80v</span>. With magnet and screen positions fixed, how far apart do those two spots land?</p><p>Inside a magnet of length <span class=\"fl-inline\">L</span> the transit time is <span class=\"fl-inline\">L/v</span>. With force <span class=\"fl-inline\">F_z</span> the exit deflection speed is <span class=\"fl-inline\">F_zL/(m_av)</span>. During the subsequent drift both that speed and the available time contribute a factor <span class=\"fl-inline\">1/v</span>. The deflection accumulated inside the magnet has the same dependence.</p><span class=\"fl-display\">\\frac{s(0.80v)}{s(v)}=\\frac{1}{0.80^2}=1.5625.</span><p>The slower group therefore gives about 3.1 mm separation. A spread in speed broadens each spot even for a perfectly definite magnetic moment projection.</p>",
    "heading": "Worked example - Separating a speed effect from a magnetic moment",
    "kind": "example"
   },
   {
    "body": "<p>A narrow velocity selector passes atoms within one percent of the nominal speed. Approximately what fractional spread in deflection does that produce?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>From <span class=\"fl-inline\">s=Cv^{-2}</span> a small change gives <span class=\"fl-inline\">\\Delta s/s\\simeq-2\\Delta v/v</span>. A one percent increase in speed produces about a two percent decrease in deflection. The corresponding slow edge lands about two percent farther out.</p>"
   },
   {
    "heading": "Worked Example · Cancel an impulse without undoing the displacement",
    "kind": "example",
    "body": "<p>Send one component through two consecutive identical lengths of magnet with opposite gradients. Assume a constant bias field keeps its moment projection fixed. Each transit takes <span class=\"fl-inline\">20\\,\\mu\\mathrm s</span>, with accelerations <span class=\"fl-inline\">+5.0\\times10^4</span> and <span class=\"fl-inline\">-5.0\\times10^4\\,\\mathrm{m/s^2}</span>. Find the outgoing velocity and offset.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">a</span> for the first acceleration and <span class=\"fl-inline\">t</span> for either transit time. The first region gives <span class=\"fl-inline\">v_1=at=1.0\\,\\mathrm{m/s}</span> and <span class=\"fl-inline\">z_1=at^2/2=10\\,\\mu\\mathrm m</span>. The second starts with this velocity.</p><span class=\"fl-display\">v_2=v_1-at=0,\\qquad z_2=z_1+v_1t-\\tfrac12 at^2=at^2</span><p>The beam exits parallel to its original direction, displaced by <span class=\"fl-inline\">20\\,\\mu\\mathrm m</span>. The vertical velocity remains positive until the end of the second magnet.</p>"
   },
   {
    "heading": "Self-check · Insert a drift",
    "kind": "check",
    "body": "<p>Separate these two magnets by a field-gradient-free flight lasting <span class=\"fl-inline\">10\\,\\mu\\mathrm s</span>. Does the final velocity change? What is the separation of components with opposite accelerations at the exit?</p>",
    "answer": "<p>The drift adds no impulse. The two magnets still give velocity changes of opposite sign and equal magnitude, leaving zero vertical velocity. During the gap each component travels an extra distance <span class=\"fl-inline\">|v_1|t_d=(1.0\\,\\mathrm{m/s})(10\\,\\mu\\mathrm s)=10\\,\\mu\\mathrm m</span>. The separation is</p><span class=\"fl-display\">\\Delta z=2(20+10)\\,\\mu\\mathrm m=60\\,\\mu\\mathrm m.</span><p>The exit positions are <span class=\"fl-inline\">\\pm30\\,\\mu\\mathrm m</span>. Further ideal drift preserves this separation because both exit velocities are parallel.</p>"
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
    "body": "<p>The static field sets <span class=\"fl-inline\">\\omega_0=|\\gamma|B_0</span>. Split a linearly oscillating transverse field into two counter-rotating components, each of half the peak amplitude. Near resonance only the component rotating with the precession accumulates appreciable torque over many cycles. Let <span class=\"fl-inline\">\\Omega_1</span> be the angular Rabi rate for that component.</p><p>In the rotating frame an effective two-state Hamiltonian, up to the choice of state order and drive phase, is</p><span class=\"fl-display\">H=\\frac{\\hbar}{2}\\begin{pmatrix}-\\Delta&amp;\\Omega_1\\\\ \\Omega_1&amp;\\Delta\\end{pmatrix},\\qquad \\Delta=\\omega-\\omega_0.</span><p>Squaring gives <span class=\"fl-inline\">H^2=\\hbar^2\\Omega^2 I/4</span> with <span class=\"fl-inline\">\\Omega=\\sqrt{\\Omega_1^2+\\Delta^2}</span>. In the exponential for an interaction time <span class=\"fl-inline\">\\tau</span>, the even powers are diagonal and the odd powers sum to a sine. The transition amplitude is</p><span class=\"fl-display\">\\langle 2|e^{-iH\\tau/\\hbar}|1\\rangle=-i\\frac{\\Omega_1}{\\Omega}\\sin(\\Omega\\tau/2).</span><p>Taking the squared magnitude gives the flip probability. The beam detector turns that probability into a loss of refocused atoms. Measuring the resonance frequency and static field determines <span class=\"fl-inline\">|\\gamma|</span> without resolving a tiny change of deflection.</p>",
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
   },
   {
    "body": "<p>In a two-state molecular-beam experiment the resonant Rabi angular frequency is <span class=\"fl-inline\">\\Omega_1</span>. The applied frequency misses resonance by an angular detuning <span class=\"fl-inline\">\\Delta=\\Omega_1</span>. Can changing the time in the field give a complete flip?</p><p>The generalized oscillation rate is <span class=\"fl-inline\">\\Omega_{\\rm eff}=\\sqrt{\\Omega_1^2+\\Delta^2}=\\sqrt2\\,\\Omega_1</span>. Substitute this into the transition law before optimizing the time.</p><span class=\"fl-display\">P_{\\rm flip}=\\tfrac12\\sin^2\\left(\\frac{\\sqrt2\\Omega_1\\tau}{2}\\right).</span><p>The first maximum occurs at <span class=\"fl-inline\">\\tau=\\pi/(\\sqrt2\\Omega_1)</span> and reaches only <span class=\"fl-inline\">1/2</span>. Detuning changes the oscillation rate and restricts the size of the transition. Slowing the beam can change the pulse duration but cannot remove this ceiling.</p>",
    "heading": "Worked example - Why waiting longer cannot fix a detuned drive",
    "kind": "example"
   },
   {
    "body": "<p>The driving field amplitude is doubled at the same detuning. What is the new maximum probability if the interaction time can be adjusted?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The Rabi frequency doubles to <span class=\"fl-inline\">2\\Omega_1</span>, while <span class=\"fl-inline\">\\Delta</span> remains equal to the original <span class=\"fl-inline\">\\Omega_1</span>. The prefactor is now <span class=\"fl-inline\">4/(4+1)=0.80</span>. Choose a duration that makes the sine squared one. A complete resonant flip still requires zero detuning in this ideal constant-drive model.</p>"
   },
   {
    "heading": "Self-check · Reuse the same pulse on a slower beam",
    "kind": "check",
    "body": "<p>At resonance the drive region gives a <span class=\"fl-inline\">\\pi</span> pulse for speed <span class=\"fl-inline\">v</span>. Predict the flip probability at speeds <span class=\"fl-inline\">v/2</span> and <span class=\"fl-inline\">2v</span> for the same region and drive. Assume coherent passage.</p>",
    "answer": "<p>Time varies inversely with speed, so the two pulse areas <span class=\"fl-inline\">\\Omega_1\\tau</span> are <span class=\"fl-inline\">2\\pi</span> and <span class=\"fl-inline\">\\pi/2</span>.</p><span class=\"fl-display\">P(v/2)=\\sin^2\\pi=0,\\qquad P(2v)=\\sin^2(\\pi/4)=\\tfrac12</span><p>The slower atoms make a full population cycle. A longer interaction can restore the detector signal even at exact resonance.</p>"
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
    "body": "<p>Magnetization <b><i>M</i></b> is magnetic dipole moment per unit volume. In thermal equilibrium, states of energy <i>E<sub>s</sub>=-μ<sub>z,s</sub>B</i> have probabilities proportional to <span class=\"fl-inline\">e^{-E_s /(k_B T)}</span>. For independent spin-<i>1/2</i> moments of magnitude <i>μ</i>, the two projections give an exact saturation curve. In SI materials notation one usually defines <b><i>M</i></b> <i>=χ<sub>m</sub></i> <b><i>H</i></b> and writes <b><i>B</i></b> <i>=μ<sub>0</sub>(</i> <b><i>H</i></b> <i>+</i> <b><i>M</i></b> <i>)</i>; the lecture's susceptibility expressed as <i>M/B</i> therefore differs by convention.</p><span class=\"fl-display\">M=N\\mu \\tanh\\left(\\frac{\\mu  B}{k_BT}\\right),\\quad M\\approx\\frac{N\\mu ^2B}{k_BT},\\quad\\chi _m\\approx\\frac{\\mu_0 N\\mu ^2}{k_BT}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Use <span class=\"fl-inline\">\\mu&gt;0</span> for the magnitude of either allowed projection. The two energies are <span class=\"fl-inline\">-\\mu B</span> and <span class=\"fl-inline\">+\\mu B</span>. Writing <span class=\"fl-inline\">x=\\mu B/(k_BT)</span>, normalize the weights and take their difference.</p><span class=\"fl-display\">Z=e^x+e^{-x},\\qquad p_\\pm=\\frac{e^{\\pm x}}{Z}</span><span class=\"fl-display\">M=N\\mu(p_+-p_-)=N\\mu\\tanh x</span><p>In a weak field, <span class=\"fl-inline\">\\tanh x=x+O(x^3)</span>. If <span class=\"fl-inline\">B\\simeq\\mu_0 H</span>, then <span class=\"fl-inline\">M/H\\simeq\\mu_0 N\\mu^2/(k_BT)</span>, giving Curie’s inverse temperature law. For <span class=\"fl-inline\">x\\gg1</span>, the opposed population becomes negligible and <span class=\"fl-inline\">M</span> tends to <span class=\"fl-inline\">N\\mu</span>.</p><p>A freely oriented classical dipole has a different weak-field coefficient. Its initial response is proportional to the zero-field mean of the squared projection. Averaging the projection factor over a sphere gives <span class=\"fl-inline\">\\tfrac12\\int_{-1}^1 u^2\\,du=1/3</span>, compared with one for the two allowed projections <span class=\"fl-inline\">\\pm\\mu</span>.</p>",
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
   },
   {
    "body": "<p>A collection of independent two-state moments has energies <span class=\"fl-inline\">-\\mu B</span> and <span class=\"fl-inline\">+\\mu B</span>. A measurement finds 75 percent aligned with the field and 25 percent opposed. What is the ratio <span class=\"fl-inline\">\\mu B/(k_BT)</span>, and how close is the material to saturation?</p><p>The ratio of the two populations is three. Since the gap is <span class=\"fl-inline\">2\\mu B</span>, the Boltzmann weights give</p><span class=\"fl-display\">3=e^{2\\mu B/(k_BT)},\\qquad \\frac{\\mu B}{k_BT}=\\tfrac12\\ln3\\simeq0.549.</span><p>Each aligned moment contributes <span class=\"fl-inline\">+\\mu</span> and each opposed moment contributes <span class=\"fl-inline\">-\\mu</span>. Relative to full alignment the magnetization is <span class=\"fl-inline\">0.75-0.25=0.50</span>. Substitution in the exact hyperbolic tangent gives the same answer. The linear weak-field formula would give 0.549, an appreciable overestimate.</p>",
    "heading": "Worked example - Inferring temperature from a population count",
    "kind": "example"
   },
   {
    "body": "<p>The field stays fixed while the absolute temperature halves. What fraction of saturation does the exact two-state model now predict?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The exponent in the population ratio doubles, so the ratio is now <span class=\"fl-inline\">3^2=9</span>. Nine aligned moments for every opposed one give <span class=\"fl-inline\">(9-1)/(9+1)=0.80</span> of saturation. The magnetization increase slows as the opposed population runs out.</p>"
   },
   {
    "heading": "Self-check · Small changes close to saturation",
    "kind": "check",
    "body": "<p>A sample is at <span class=\"fl-inline\">80</span> percent of saturation. At fixed temperature, how does its response to a tiny added field compare with its slope at zero field?</p>",
    "answer": "<p>Differentiate the magnetization with respect to <span class=\"fl-inline\">B</span> at fixed <span class=\"fl-inline\">T</span>.</p><span class=\"fl-display\">\\frac{\\partial M}{\\partial B}=\\frac{N\\mu^2}{k_BT}\\left[1-\\left(\\frac{M}{N\\mu}\\right)^2\\right]</span><p>At <span class=\"fl-inline\">M/(N\\mu)=0.80</span> the factor in brackets is <span class=\"fl-inline\">1-0.64=0.36</span>. The differential response has fallen to 36 percent of its zero-field value even though each moment still has the same two projections.</p>"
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
    "body": "<p>Magnetize a paramagnet while it is connected to a cold bath. The field favors the low-energy states and the bath removes the released heat. Next isolate the sample thermally and slowly reduce the field. Assume a common spin and lattice temperature and a reversible change, so the <b>total entropy</b> is fixed.</p><p>For independent moments with energy gaps proportional to <span class=\"fl-inline\">B</span>, the spin probabilities and spin entropy depend only on <span class=\"fl-inline\">B/T</span>. If the lattice and other heat capacities are negligible, the spins carry essentially all of the changing entropy. In this limit</p><span class=\"fl-display\">S_{\\rm spin}=S_{\\rm spin}(B/T),\\quad \\frac{B_i}{T_i}\\simeq\\frac{B_f}{T_f},\\quad T_f\\simeq T_i\\frac{B_f}{B_i} .</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For independent moments with projections <span class=\"fl-inline\">\\pm\\mu</span>, the ratio of upper to lower populations is <span class=\"fl-inline\">e^{-2\\mu B/(k_BT)}</span>. Holding <span class=\"fl-inline\">B/T</span> fixed leaves both populations unchanged. Reducing the energy gap while keeping this ratio fixed therefore reduces the spin temperature in proportion to the field.</p><p>Now allow the lattice to have appreciable heat capacity. Write <span class=\"fl-inline\">S=S_{\\rm spin}(B/T)+S_{\\rm lat}(T)</span>. Define <span class=\"fl-inline\">C_s=T(\\partial S_{\\rm spin}/\\partial T)_B</span> and <span class=\"fl-inline\">C_l=T\\,dS_{\\rm lat}/dT</span>. A fractional increase in <span class=\"fl-inline\">B</span> has the same effect on <span class=\"fl-inline\">B/T</span> as an equal fractional decrease in <span class=\"fl-inline\">T</span>. The chain rule gives</p><span class=\"fl-display\">dS_{\\rm spin}=C_s\\left(\\frac{dT}{T}-\\frac{dB}{B}\\right).</span><p>Require the entropy changes to sum to zero. Then</p><span class=\"fl-display\">\\begin{aligned}0&amp;=(C_s+C_l)\\frac{dT}{T}-C_s\\frac{dB}{B},\\\\\\frac{dT}{T}&amp;=\\frac{C_s}{C_s+C_l}\\frac{dB}{B}.\\end{aligned}</span><p>For <span class=\"fl-inline\">dB&lt;0</span> the sample cools. The lattice loses entropy and the spins gain the same amount. When the lattice heat capacity is significant the fractional cooling is smaller than the fractional field reduction. The heat capacities may vary along the path, so this is a local relation.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The isolated sample exchanges negligible heat with the environment, yet the field source can still exchange work with it. The sweep must allow enough time for the spins and lattice to reach a common temperature. A separate electronic-moment stage can precool the lattice before the much smaller nuclear energy splittings become useful for another stage.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>If <span class=\"fl-inline\">C_l/C_s</span> tends to zero, reducing the field tenfold reduces the temperature tenfold in the ideal model. If <span class=\"fl-inline\">C_l</span> greatly exceeds <span class=\"fl-inline\">C_s</span>, the same fractional field change gives very little cooling. In an isothermal demagnetization with the bath left connected, the temperature stays fixed and the increased spin entropy requires heat absorbed from the bath. Reversing the isothermal step releases heat.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Internal dipolar fields, spin-spin interactions, finite heat capacities, imperfect thermal contact between spins and lattice, irreversible field sweeps, and external heat leaks set a floor. As the applied field approaches zero, replacing the effective field by the applied field alone becomes invalid.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A sudden collinear field change can leave the two spin populations frozen. For an ideal two-level system whose gaps all scale with <span class=\"fl-inline\">B</span>, their ratio may still correspond to a lower spin temperature. That fact alone says nothing about whether the lattice has cooled. Equilibration and control of heat leaks matter for the measured sample temperature.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Adiabatic demagnetization reaches millikelvin temperatures with electronic moments and, in staged nuclear demagnetization, much lower spin temperatures for low-temperature physics.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-35T-12-16.webp\" alt=\"Adiabatic Demagnetization · temperature and field control alignment, susceptibility, entropy, and hysteresis\"></button><figcaption>Isothermal magnetization followed by isolated quasi-static demagnetization transfers entropy and cools a salt.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "heading": "Worked example - Sharing the cooling with the lattice",
    "kind": "example",
    "body": "<p>At <span class=\"fl-inline\">T=0.80\\,\\mathrm K</span> and <span class=\"fl-inline\">B=2.00\\,\\mathrm T</span>, the spin heat capacity is three times the lattice heat capacity. Reduce the field reversibly to <span class=\"fl-inline\">1.96\\,\\mathrm T</span>. Estimate the common temperature to first order.</p><p>The fractional field change is <span class=\"fl-inline\">-0.04/2.00=-0.020</span>. The spin fraction of the combined heat capacity is <span class=\"fl-inline\">3/(3+1)=3/4</span>. Apply the differential formula over this short step.</p><span class=\"fl-display\">\\Delta T\\simeq(0.80\\,\\mathrm K)\\frac34(-0.020)=-0.012\\,\\mathrm K</span><p>The sample reaches about <span class=\"fl-inline\">0.788\\,\\mathrm K</span>. With vanishing lattice heat capacity, the same spin system would reach <span class=\"fl-inline\">0.784\\,\\mathrm K</span>. The lattice load makes the final temperature slightly higher.</p>"
   },
   {
    "kind": "check",
    "heading": "Self-check",
    "body": "<p>During a small reversible isolated reduction of field, <span class=\"fl-inline\">C_l=C_s</span>. If the field decreases by two percent, by what percentage does the common temperature fall? Which subsystem gains entropy?</p>",
    "answer": "<p>The ratio <span class=\"fl-inline\">C_s/(C_s+C_l)</span> is <span class=\"fl-inline\">1/2</span>, so the temperature falls by about one percent. The lattice entropy change is <span class=\"fl-inline\">C_l\\Delta T/T\\simeq-0.01C_l</span>. The spin entropy increases by that amount, leaving the total fixed.</p>"
   },
   {
    "body": "<p>Model weak residual interactions in a paramagnet by an effective field <span class=\"fl-inline\">B_{\\rm eff}=\\sqrt{B^2+B_{\\rm int}^2}</span> with <span class=\"fl-inline\">B_{\\rm int}=0.030\\,\\mathrm T</span>. The salt starts at 1.20 K in 1.20 T. Estimate its final temperature after an ideal isolated, reversible sweep to zero applied field, using this model for the spin entropy.</p><p>Fixed spin entropy means fixed <span class=\"fl-inline\">B_{\\rm eff}/T</span>. The initial effective field is essentially 1.20 T and the final effective field is 0.030 T. Thus</p><span class=\"fl-display\">T_f=T_i\\frac{B_{\\rm int}}{\\sqrt{B_i^2+B_{\\rm int}^2}}\\simeq0.030\\,\\mathrm K.</span><p>Even a zero applied field leaves a scale for the energy splitting in this simplified estimate. Internal ordering, heat leaks and additional heat capacities can change the actual endpoint.</p>",
    "heading": "Worked example - Diagnosing a limit to magnetic cooling",
    "kind": "example"
   },
   {
    "body": "<p>As the applied field falls from 0.030 T to zero, by what factor does the temperature change in this model?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The effective field falls from <span class=\"fl-inline\">\\sqrt2 B_{\\rm int}</span> to <span class=\"fl-inline\">B_{\\rm int}</span>. The temperature becomes <span class=\"fl-inline\">1/\\sqrt2</span> of its previous value. The last reduction of the applied field has much less effect than the ideal noninteracting law using <span class=\"fl-inline\">B</span> alone would predict.</p>"
   },
   {
    "heading": "Self-check · Extend a small cooling step to a finite sweep",
    "kind": "check",
    "body": "<p>Suppose the ratio <span class=\"fl-inline\">C_s/(C_s+C_l)</span> stays equal to <span class=\"fl-inline\">1/2</span> along a reversible isolated sweep from <span class=\"fl-inline\">4.0</span> to <span class=\"fl-inline\">1.0\\,\\mathrm T</span>. If the initial temperature is <span class=\"fl-inline\">0.80\\,\\mathrm K</span>, what is the final temperature? Which assumption allows a single power law?</p>",
    "answer": "<p>The local equation relates logarithmic increments. The constant heat capacity ratio can be pulled outside the integral.</p><span class=\"fl-display\">\\ln\\frac{T_f}{T_i}=\\frac12\\ln\\frac{B_f}{B_i},\\qquad T_f=0.80\\sqrt{\\frac14}\\,\\mathrm K=0.40\\,\\mathrm K</span><p>Multiplying the finite 75 percent decrease of field by <span class=\"fl-inline\">1/2</span> would misuse a differential approximation. A varying heat capacity ratio would have to remain inside the integral along the path.</p>"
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
    "body": "<p>The static field produces a small population excess in the lower Zeeman level. A driven transition exchanges energy <span class=\"fl-inline\">\\hbar\\omega_0</span> with the circuit, where <span class=\"fl-inline\">\\omega_0=|\\gamma_n|B_0</span>. Modulating the field can carry the sample repeatedly through resonance for phase-sensitive detection.</p><p>Longitudinal relaxation restores the population difference over <span class=\"fl-inline\">T_1</span>. Transverse coherence determines the width of a weak-drive resonance. For exponential decay of that coherence, write <span class=\"fl-inline\">\\Delta=\\omega-\\omega_0</span>. The in-phase absorptive line shape, up to normalization, follows by summing a decaying signal in the rotating frame.</p><span class=\"fl-display\">L(\\Delta)=\\operatorname{Re}\\int_0^\\infty e^{-t/T_2}e^{i\\Delta t}\\,dt=\\frac{T_2}{1+\\Delta^2 T_2^2}</span><p>Half of the peak occurs at <span class=\"fl-inline\">|\\Delta|=1/T_2</span>. Thus the full width at half maximum is <span class=\"fl-inline\">2/T_2</span> in angular frequency or <span class=\"fl-inline\">1/(\\pi T_2)</span> in cycles per second. Static variations of local field can broaden the observed line further. A measured width then need not give the intrinsic <span class=\"fl-inline\">T_2</span>.</p>",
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
   },
   {
    "body": "<p>Two small samples containing the same kind of nucleus lie 5.0 cm apart along a magnet’s axis. Their resonance frequencies differ by 2.13 kHz. Use <span class=\"fl-inline\">|\\gamma_n|/(2\\pi)=42.6\\,\\mathrm{MHz/T}</span> and assume equal chemical environments. What mean field gradient do they sample?</p><p>Subtract the two frequency equations. A common offset in the reference frequency drops out.</p><span class=\"fl-display\">|\\Delta B|=\\frac{2.13\\times10^3\\,\\mathrm{Hz}}{42.6\\times10^6\\,\\mathrm{Hz/T}}=5.0\\times10^{-5}\\,\\mathrm T.</span><p>Dividing by <span class=\"fl-inline\">0.050\\,\\mathrm m</span> gives a mean gradient magnitude of <span class=\"fl-inline\">1.0\\,\\mathrm{mT/m}</span>. The given calibration already uses cycles per second, so no additional factor of <span class=\"fl-inline\">2\\pi</span> is needed.</p>",
    "heading": "Worked example - Using a split resonance to measure a field difference",
    "kind": "example"
   },
   {
    "body": "<p>Both samples are moved together by 1 cm along a region of exactly constant gradient. What happens to the splitting and to the center frequency?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The two sites experience equal changes of field because they move the same distance through a constant gradient. The separation in frequency stays at 2.13 kHz. The common field shift has magnitude <span class=\"fl-inline\">10\\,\\mu\\mathrm T</span>, so the center frequency shifts by 426 Hz with sign set by the motion relative to the gradient.</p>"
   },
   {
    "heading": "Worked Example · Match a frequency width to a field sweep",
    "kind": "example",
    "body": "<p>A weak-drive resonance has a full width at half maximum of <span class=\"fl-inline\">20\\,\\mathrm{Hz}</span>. Assume a homogeneous Lorentzian line and use <span class=\"fl-inline\">|\\gamma_n|/(2\\pi)=42.6\\,\\mathrm{MHz/T}</span>. Find <span class=\"fl-inline\">T_2</span> and the corresponding full width in a slow field sweep.</p><p><b>Solution.</b> Convert the measured width to the angular half-width. This requires dividing by two as well as multiplying by <span class=\"fl-inline\">2\\pi</span>.</p><span class=\"fl-display\">T_2^{-1}=2\\pi(10\\,\\mathrm{Hz}),\\qquad T_2\\simeq15.9\\,\\mathrm{ms}</span><p>For the field sweep use the full width in cycles per second with the gyromagnetic ratio in the same convention.</p><span class=\"fl-display\">\\Delta B_{\\rm full}=\\frac{20\\,\\mathrm{Hz}}{42.6\\times10^6\\,\\mathrm{Hz/T}}\\simeq0.469\\,\\mu\\mathrm T</span>"
   },
   {
    "heading": "Self-check · Two half-widths off resonance",
    "kind": "check",
    "body": "<p>For that same line, tune the frequency <span class=\"fl-inline\">20\\,\\mathrm{Hz}</span> above the center. What fraction of the peak absorption remains? Would the full width change if the intrinsic coherence time doubled?</p>",
    "answer": "<p>The <span class=\"fl-inline\">20\\,\\mathrm{Hz}</span> detuning is twice the <span class=\"fl-inline\">10\\,\\mathrm{Hz}</span> half-width. In angular units <span class=\"fl-inline\">|\\Delta|T_2=2</span>. The Lorentzian therefore gives</p><span class=\"fl-display\">\\frac{L(\\Delta)}{L(0)}=\\frac{1}{1+(\\Delta T_2)^2}=\\frac15.</span><p>The full width in hertz is <span class=\"fl-inline\">1/(\\pi T_2)</span>. Doubling <span class=\"fl-inline\">T_2</span> halves the full width to <span class=\"fl-inline\">10\\,\\mathrm{Hz}</span> if other sources of broadening remain negligible.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 14,
  "groups": [
   {
    "body": "<p><b>Problem.</b> An atom has <span class=\"fl-inline\">j=3/2</span>. Count the magnetic sublevels of a weak-field Zeeman multiplet and list their projections.</p><p><b>Solution.</b> Allowed <span class=\"fl-inline\">m</span> values are one unit apart and include both endpoints <span class=\"fl-inline\">-j</span> and <span class=\"fl-inline\">+j</span>. Thus</p><span class=\"fl-display\">J_z=m\\hbar,\\qquad m=-\\tfrac32,-\\tfrac12,\\tfrac12,\\tfrac32.</span><p>There are <span class=\"fl-inline\">2j+1=4</span> states. A nonzero linear Zeeman coefficient gives four different shifts. The signed projections sum to zero by pairing <span class=\"fl-inline\">m</span> with <span class=\"fl-inline\">-m</span>.</p><p><b>Check.</b> For <span class=\"fl-inline\">j=2</span> the list is <span class=\"fl-inline\">-2,-1,0,1,2</span>, giving five states. The number of distinct transition frequencies also depends on selection rules and level spacings.</p>",
    "heading": "Worked Example 1 - Counting Zeeman states",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A magnetic moment has <span class=\"fl-inline\">|\\gamma|=2\\pi(14\\,\\mathrm{GHz/T})</span>. Find the ordinary resonance frequency at <span class=\"fl-inline\">0.30\\,\\mathrm T</span>.</p><p><b>Solution.</b> The gyromagnetic ratio here gives angular frequency. Divide by <span class=\"fl-inline\">2\\pi</span> to convert radians per second to cycles per second.</p><span class=\"fl-display\">f_0=\\frac{|\\gamma|B}{2\\pi}=(14\\,\\mathrm{GHz/T})(0.30\\,\\mathrm T)=4.2\\,\\mathrm{GHz}.</span><p><b>Check.</b> Doubling the field gives <span class=\"fl-inline\">8.4\\,\\mathrm{GHz}</span>. Conversely, a plot of <span class=\"fl-inline\">f_0</span> against field has slope <span class=\"fl-inline\">|\\gamma|/(2\\pi)</span>, so the measured slope determines the ratio.</p>",
    "heading": "Worked Example 2 - Zeeman resonance frequency",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A state with fixed <span class=\"fl-inline\">\\mu_z=9.3\\times10^{-24}\\,\\mathrm{J/T}</span> crosses a gradient <span class=\"fl-inline\">\\partial_z B_z=800\\,\\mathrm{T/m}</span>. Find the force.</p><p><b>Solution.</b> Use the energy <span class=\"fl-inline\">U=-\\mu_z B_z</span> along the selected branch. The two minus signs in <span class=\"fl-inline\">F_z=-\\partial_z U</span> cancel.</p><span class=\"fl-display\">F_z=\\mu_z\\partial_zB_z=(9.3\\times10^{-24})(800)\\,\\mathrm N=7.44\\times10^{-21}\\,\\mathrm N.</span><p><b>Check.</b> The force points toward <span class=\"fl-inline\">+z</span> and has units <span class=\"fl-inline\">\\mathrm{J/m}=\\mathrm N</span>. Reversing the gradient at fixed moment reverses the force. A long drift can turn the small impulse into a detectable displacement.</p>",
    "heading": "Worked Example 3 - Stern-Gerlach force",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Atoms of mass <span class=\"fl-inline\">1.8\\times10^{-25}\\,\\mathrm{kg}</span> travel at <span class=\"fl-inline\">500\\,\\mathrm{m/s}</span> through a <span class=\"fl-inline\">0.10\\,\\mathrm m</span> magnet and then drift <span class=\"fl-inline\">0.50\\,\\mathrm m</span>. A transverse force <span class=\"fl-inline\">7.4\\times10^{-21}\\,\\mathrm N</span> acts inside the magnet. Find the displacement.</p><p><b>Solution.</b> The magnet time is <span class=\"fl-inline\">t_m=L/v=0.20\\,\\mathrm{ms}</span> and the drift time is <span class=\"fl-inline\">t_d=D/v=1.0\\,\\mathrm{ms}</span>. Inside the magnet <span class=\"fl-inline\">a_z=F/m\\simeq4.11\\times10^4\\,\\mathrm{m/s^2}</span>. In the drift the transverse velocity remains <span class=\"fl-inline\">a_zt_m</span>.</p><span class=\"fl-display\">\\begin{aligned}\\Delta z&amp;=\\tfrac12 a_z t_m^2+a_zt_mt_d\\\\&amp;\\simeq0.82\\,\\mathrm{mm}+8.22\\,\\mathrm{mm}=9.04\\,\\mathrm{mm}.\\end{aligned}</span><p><b>Check.</b> The drift contributes ten times the in-magnet displacement. Since <span class=\"fl-inline\">\\Delta z=FL(D+L/2)/(mv^2)</span>, halving the speed quadruples the deflection if the same small-angle trajectory model still applies.</p>",
    "heading": "Worked Example 4 - Beam displacement estimate",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A two-state beam selected in the upper branch enters an identical, aligned second analyzer. Predict the output and the effect of a resonant pulse between the analyzers.</p><p><b>Solution.</b> The transmitted state <span class=\"fl-inline\">|u\\rangle</span> is already an eigenstate of the second analyzer. With lower state <span class=\"fl-inline\">|l\\rangle</span> orthogonal to it,</p><span class=\"fl-display\">P(u\\mid u)=|\\langle u|u\\rangle|^2=1,\\qquad P(l\\mid u)=|\\langle l|u\\rangle|^2=0.</span><p>These probabilities apply to the selected atoms. Moving a detector alone cannot create a spin transition.</p><p><b>Extension.</b> An ideal transverse resonant <span class=\"fl-inline\">\\pi</span> pulse transfers the selected population to <span class=\"fl-inline\">|l\\rangle</span>. The second analyzer now sends that beam into the opposite branch.</p>",
    "heading": "Worked Example 5 - Analyzer sequence",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A resonantly driven two-level system has <span class=\"fl-inline\">\\Omega_1=2\\pi(10\\,\\mathrm{kHz})</span>. Find the shortest pulse giving complete inversion.</p><p><b>Solution.</b> At resonance <span class=\"fl-inline\">P_{\\rm flip}=\\sin^2(\\Omega_1\\tau/2)</span>. The first maximum has argument <span class=\"fl-inline\">\\pi/2</span>, so</p><span class=\"fl-display\">\\tau_\\pi=\\frac{\\pi}{\\Omega_1}=\\frac{1}{2(10^4\\,\\mathrm{s^{-1}})}=50\\,\\mu\\mathrm s.</span><p>At <span class=\"fl-inline\">100\\,\\mu\\mathrm s</span> the argument is <span class=\"fl-inline\">\\pi</span>, returning the population to its initial state.</p><p><b>Extension.</b> At detuning <span class=\"fl-inline\">\\Delta</span> the maximum possible flip probability becomes <span class=\"fl-inline\">\\Omega_1^2/(\\Omega_1^2+\\Delta^2)</span>. For <span class=\"fl-inline\">|\\Delta|=\\Omega_1</span> even an optimally timed pulse transfers only half the population.</p>",
    "heading": "Worked Example 6 - Rabi pulse area",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">x=\\mu B/(k_BT)=0.10</span>, compare the exact spin-half magnetization fraction with its weak-field approximation.</p><p><b>Solution.</b> The two thermal weights are <span class=\"fl-inline\">e^x</span> and <span class=\"fl-inline\">e^{-x}</span>. Divide their difference by their sum to find</p><span class=\"fl-display\">\\frac{M}{N\\mu}=\\frac{e^x-e^{-x}}{e^x+e^{-x}}=\\tanh(0.10)\\simeq0.09967.</span><p>The linear result is <span class=\"fl-inline\">0.100</span>. The first omitted term <span class=\"fl-inline\">-x^3/3</span> predicts the difference of about <span class=\"fl-inline\">0.00033</span>.</p><p><b>Check.</b> At <span class=\"fl-inline\">x=2</span> the linear result would be twice saturation. The exact fraction <span class=\"fl-inline\">\\tanh2\\simeq0.964</span> stays within the physical limit.</p>",
    "heading": "Worked Example 7 - Spin-half paramagnetic magnetization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A sample of independent moments has weak-field susceptibility <span class=\"fl-inline\">0.012</span> at <span class=\"fl-inline\">4\\,\\mathrm K</span>. Estimate its susceptibility at <span class=\"fl-inline\">12\\,\\mathrm K</span>.</p><p><b>Solution.</b> In the Curie regime <span class=\"fl-inline\">\\chi T=C</span> at fixed composition. Eliminate the constant between the two measurements.</p><span class=\"fl-display\">\\chi(12\\,\\mathrm K)=0.012\\,\\frac{4}{12}=0.0040.</span><p>Tripling the temperature divides the initial susceptibility by three.</p><p><b>Extension.</b> With Curie–Weiss behavior the ratio becomes <span class=\"fl-inline\">(4\\,\\mathrm K-\\Theta)/(12\\,\\mathrm K-\\Theta)</span>. If <span class=\"fl-inline\">\\Theta=2\\,\\mathrm K</span> and both points obey that law, the same starting value would give <span class=\"fl-inline\">0.0024</span>.</p>",
    "heading": "Worked Example 8 - Curie-law temperature ratio",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A solid contains <span class=\"fl-inline\">6.0\\times10^{27}</span> magnetic sites per cubic meter, each carrying <span class=\"fl-inline\">9.27\\times10^{-24}\\,\\mathrm{A\\,m^2}</span>. Find the saturation magnetization.</p><p><b>Solution.</b> At saturation every moment has its maximum projection along the field. Multiply the number density by the moment per site.</p><span class=\"fl-display\">M_{\\rm sat}=N\\mu=(6.0\\times10^{27})(9.27\\times10^{-24})\\,\\mathrm{A/m}\\simeq5.56\\times10^4\\,\\mathrm{A/m}.</span><p><b>Check.</b> Dipole moment divided by volume has units <span class=\"fl-inline\">\\mathrm{A/m}</span>. If only half of these sites carry a moment, the result drops to <span class=\"fl-inline\">2.78\\times10^4\\,\\mathrm{A/m}</span>.</p>",
    "heading": "Worked Example 9 - Saturation magnetization",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A salt at <span class=\"fl-inline\">1.2\\,\\mathrm K</span> in <span class=\"fl-inline\">3.0\\,\\mathrm T</span> is thermally isolated. Estimate its temperature after reversible demagnetization to <span class=\"fl-inline\">0.15\\,\\mathrm T</span>.</p><p><b>Solution.</b> In the ideal independent-spin limit with negligible other entropy changes, fixed entropy fixes <span class=\"fl-inline\">B/T</span>. Hence</p><span class=\"fl-display\">T_f=T_i\\frac{B_f}{B_i}=(1.2\\,\\mathrm K)\\frac{0.15}{3.0}=0.060\\,\\mathrm K.</span><p>A twentyfold decrease in field gives a twentyfold decrease in temperature. In a real sample, energy can pass from the lattice into the spin system during cooling.</p><p><b>Extension.</b> With a residual scale <span class=\"fl-inline\">B_{\\rm int}</span>, a simple model replaces <span class=\"fl-inline\">B</span> by <span class=\"fl-inline\">\\sqrt{B^2+B_{\\rm int}^2}</span>. Taking the applied field to zero then leaves <span class=\"fl-inline\">T_i B_{\\rm int}/\\sqrt{B_i^2+B_{\\rm int}^2}</span>, a finite temperature for nonzero <span class=\"fl-inline\">B_{\\rm int}</span>.</p>",
    "heading": "Worked Example 10 - Ideal demagnetization ratio",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Protons resonate at <span class=\"fl-inline\">42.58\\,\\mathrm{MHz}</span> in <span class=\"fl-inline\">1.00\\,\\mathrm T</span>. Find the resonance at <span class=\"fl-inline\">3.00\\,\\mathrm T</span> in the same environment.</p><p><b>Solution.</b> The given frequency is in cycles per second. Use the slope <span class=\"fl-inline\">|\\gamma|/(2\\pi)=42.58\\,\\mathrm{MHz/T}</span> directly.</p><span class=\"fl-display\">f_0=(42.58\\,\\mathrm{MHz/T})(3.00\\,\\mathrm T)=127.74\\,\\mathrm{MHz}.</span><p><b>Check.</b> The frequency triples with the field. At fixed drive frequency, a shift of magnitude <span class=\"fl-inline\">425.8\\,\\mathrm{Hz}</span> corresponds to a compensating field change of magnitude <span class=\"fl-inline\">425.8/(42.58\\times10^6)\\,\\mathrm T=10\\,\\mu\\mathrm T</span>.</p>",
    "heading": "Worked Example 11 - Proton NMR field scaling",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A weakly driven resonance has exponential transverse decay time <span class=\"fl-inline\">T_2=2.0\\,\\mathrm{ms}</span>. Estimate the angular half-width and the full frequency width at half maximum.</p><p><b>Solution.</b> The homogeneous Lorentzian absorption relative to its peak is <span class=\"fl-inline\">1/[1+(\\Delta\\omega T_2)^2]</span>. At half height the denominator is two.</p><span class=\"fl-display\">|\\Delta\\omega|=\\frac1{T_2}=500\\,\\mathrm{rad/s},\\qquad |\\Delta f|=\\frac{500}{2\\pi}\\,\\mathrm{Hz}\\simeq79.6\\,\\mathrm{Hz}.</span><p>The two half-height points lie on opposite sides. Their separation is <span class=\"fl-inline\">1/(\\pi T_2)\\simeq159\\,\\mathrm{Hz}</span>.</p><p><b>Check.</b> Doubling the coherence time halves both widths. Field inhomogeneity can broaden the measured line beyond this homogeneous prediction.</p>",
    "heading": "Worked Example 12 - Linewidth and coherence",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why can a weak field split a level of angular momentum <span class=\"fl-inline\">j</span> into <span class=\"fl-inline\">2j+1</span> magnetic sublevels?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> There are <span class=\"fl-inline\">2j+1</span> distinct projections in unit steps from <span class=\"fl-inline\">-j</span> to <span class=\"fl-inline\">+j</span>. A linear Zeeman shift with nonzero slope separates them. Spectral lines measure allowed energy differences, so several transitions can still share a frequency.</p>"
   },
   {
    "body": "<p><b>Question.</b> Can a perfectly uniform magnetic field separate a neutral Stern-Gerlach beam?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. For a definite projection <span class=\"fl-inline\">F_z=\\mu_z\\partial_z B_z</span> vanishes in a uniform field. Different magnetic energies and precession can occur there, but spatial separation requires a gradient.</p>"
   },
   {
    "body": "<p><b>Question.</b> What creates the detector dip in the Rabi method?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The magnets are arranged to refocus atoms of a chosen projection through the exit slit. A resonant transition changes that projection. More atoms then miss the slit, reducing the detected beam at resonance.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does Curie susceptibility increase on cooling?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Cooling increases <span class=\"fl-inline\">x=\\mu B/(k_BT)</span> at fixed field. In the weak-field range the population imbalance is approximately <span class=\"fl-inline\">x</span>, so the slope of magnetization versus field rises in proportion to <span class=\"fl-inline\">1/T</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can magnetization never exceed <span class=\"fl-inline\">N\\mu</span> in the two-state model?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Write <span class=\"fl-inline\">M=(N_+-N_-)\\mu</span> for the two number densities. Since <span class=\"fl-inline\">N_++N_-=N</span> and neither is negative, <span class=\"fl-inline\">|M|\\le N\\mu</span>. Equality requires every moment to have the same projection.</p>"
   },
   {
    "body": "<p><b>Question.</b> Is adiabatic demagnetization the same as removing the field at constant temperature?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. In a reversible isolated field reduction the entropy stays fixed and the temperature can fall. At fixed temperature the increasing spin entropy requires heat input from a reservoir.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why is nuclear resonance observable despite small nuclear moments?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A macroscopic sample contains many nuclei. Even a small thermal population imbalance can yield a measurable net response when a radiofrequency field drives transitions close to the common resonance.</p>"
   },
   {
    "body": "<p><b>Question.</b> What factor must be checked when converting an NMR gyromagnetic ratio to frequency?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Check the units on the given ratio. A value in <span class=\"fl-inline\">\\mathrm{rad\\,s^{-1}\\,T^{-1}}</span> gives <span class=\"fl-inline\">\\omega_0</span>, so divide by <span class=\"fl-inline\">2\\pi</span> for <span class=\"fl-inline\">f_0</span>. A value in <span class=\"fl-inline\">\\mathrm{Hz/T}</span> already gives cycles per second per tesla.</p>"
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
