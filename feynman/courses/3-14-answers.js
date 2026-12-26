Feynman.add('3-14', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>In a band with <span class=\"fl-inline\">E(\\mathbf k)=E(-\\mathbf k)</span>, velocities are opposite at opposite wave vectors. The two occupied states contribute <span class=\"fl-inline\">-e[\\mathbf v(\\mathbf k)+\\mathbf v(-\\mathbf k)]/\\mathcal V=0</span>. A filled band contains every partner, leaving no vacant states for a small shift of the distribution.</p>",
  "other": {
   "A": "<p>Band electrons are extended Bloch states and can have nonzero individual velocities; cancellation, not immobility, removes the total current.</p>",
   "C": "<p>A filled band contains its maximum allowed electron occupancy, not zero electrons.</p>",
   "D": "<p>The paired states have opposite velocities and the same electron charge, so their currents cancel.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>Promoting an electron across the gap occupies a state of the nearly empty upper band. A weak field can change that electron’s motion because neighboring states are available. The vacancy left in the lower band is counted separately.</p>",
  "other": {
   "A": "<p>A missing valence state is the definition of a hole, not a conduction electron.</p>",
   "C": "<p>An ionized donor core is fixed in the lattice and is not the mobile band state.</p>",
   "D": "<p>Deep electrons in a completely filled core band do not define the sparse conduction carrier.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 3,
  "why": "<p>Take <span class=\"fl-inline\">e&gt;0</span> and positive mobilities. Electrons drift opposite to the field, so their negative charge makes their current parallel to it. Holes drift along the field.</p><span class=\"fl-display\">j=(-e)n(-\\mu_n E)+ep\\mu_p E.</span><p>Dividing by <span class=\"fl-inline\">E</span> gives <span class=\"fl-inline\">\\sigma=e(n\\mu_n+p\\mu_p)</span>. Both contributions are nonnegative.</p>",
  "other": {
   "B": "<p>Electron and hole conventional currents add; subtracting them could make the passive conductivity negative.</p>",
   "C": "<p>A density sum omits the elementary charge and mobility factors and has the wrong units.</p>",
   "D": "<p>The proposed ratio decreases when either carrier density increases. With fixed mobilities, the conductivity must increase with the number of carriers.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>In steady drift the electric force balances the momentum lost to scattering per unit time, <span class=\"fl-inline\">qE=m^*v_d/\\tau</span>. Mobility is the magnitude of the response per unit field.</p><span class=\"fl-display\">\\mu=\\frac{|v_d|}{|E|}=\\frac{|q|\\tau}{m^*}.</span><p>The absolute value keeps <span class=\"fl-inline\">\\mu</span> positive for either carrier sign.</p>",
  "other": {
   "A": "<p>This is proportional to the inverse mobility and has the wrong response to a longer relaxation time.</p>",
   "C": "<p>Multiplying by mass predicts heavier carriers move more easily, opposite the acceleration relation.</p>",
   "D": "<p>Tau divided by charge omits effective mass and has incompatible units.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 4,
  "why": "<p>Each promotion across the gap adds one conduction electron and one valence hole. Recombination removes one of each. In a neutral intrinsic crystal there is no net ionized dopant charge, so <span class=\"fl-inline\">n=p</span>. Combining this with <span class=\"fl-inline\">np=n_i^2</span> gives <span class=\"fl-inline\">n=p=n_i</span>.</p>",
  "other": {
   "A": "<p>The mobile electron density is not automatically the atomic density; only thermally promoted electrons occupy the conduction band.</p>",
   "B": "<p>Carrier density is nonnegative; charge sign does not make n or p negative.</p>",
   "C": "<p>Thermal pair creation links n and p instead of leaving them unrelated.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 4,
  "why": "<p>In thermal equilibrium the dilute electron and hole densities contain opposite factors involving the Fermi level <span class=\"fl-inline\">E_F</span>.</p><span class=\"fl-display\">n=N_c e^{(E_F-E_c)/(kT)},\\qquad p=N_v e^{(E_v-E_F)/(kT)}.</span><p>Multiplication cancels <span class=\"fl-inline\">E_F</span> and gives <span class=\"fl-inline\">np=N_cN_v e^{-E_g/(kT)}=n_i^2</span>. Both sides have units of density squared.</p>",
  "other": {
   "A": "<p>The sum has density units whereas <i>n<sub>i</sub><sup>2</sup></i> has density-squared units.</p>",
   "B": "<p>An equilibrium density ratio is not forced to zero when both carrier types exist.</p>",
   "C": "<p>The product of two densities cannot equal an energy gap without additional dimensional factors.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 5,
  "why": "<p>A neutral donor can release a weakly bound electron to the conduction band. The electron carries charge <span class=\"fl-inline\">-e</span> and the donor left in the lattice carries <span class=\"fl-inline\">+e</span>. Their sum is zero although the mobile electron can now carry current.</p>",
  "other": {
   "B": "<p>A mobile hole plus a negative fixed ion is acceptor ionization, the opposite dopant process.</p>",
   "C": "<p>Donor ionization transfers one electron; it does not create positrons.</p>",
   "D": "<p>An ionized donor necessarily changes both mobile and fixed charge populations.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 5,
  "why": "<p>Positive charge comes from holes and ionized donors. Electrons and ionized acceptors supply negative charge. The net charge density is</p><span class=\"fl-display\">\\rho=e(p+N_D^+-n-N_A^-).</span><p>Setting <span class=\"fl-inline\">\\rho=0</span> puts <span class=\"fl-inline\">n+N_A^-</span> on one side and <span class=\"fl-inline\">p+N_D^+</span> on the other. With no dopants the relation reduces to <span class=\"fl-inline\">n=p</span>.</p>",
  "other": {
   "A": "<p>Adding all populations ignores their charge signs; negative electrons and acceptors belong on the same side of neutrality.</p>",
   "B": "<p>This sign arrangement does not balance positive and negative charge for arbitrary doping.</p>",
   "D": "<p>Equal mobile densities are possible when the net ionized dopant charge is zero, including exact compensation. They need not be equal in a doped crystal.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 5,
  "why": "<p>For donor-only material, <span class=\"fl-inline\">n-p=N_D^+</span> in a neutral bulk region. Thus the mobile charge density <span class=\"fl-inline\">e(p-n)=-eN_D^+</span> cancels the positive donor charge. An excess of electrons over holes identifies the majority carrier without implying a net sample charge.</p>",
  "other": {
   "A": "<p>Every extra mobile electron is accompanied by a positive ionized donor, so the bulk is not left negatively charged.</p>",
   "C": "<p>An n-type semiconductor contains abundant electrons rather than none.</p>",
   "D": "<p>Bulk neutrality is required independently of whether a Hall field is present.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 6,
  "why": "<p>With a single carrier type, sideways deflection builds up charge at the edges. At steady state with the side contacts open the transverse drift vanishes, so</p><span class=\"fl-display\">q(\\mathbf E_H+\\mathbf v_d\\times\\mathbf B)=0.</span><p>The electric force from the accumulated charge balances the magnetic force while the longitudinal current continues.</p>",
  "other": {
   "A": "<p>A second longitudinal current cannot cancel a transverse magnetic force component.</p>",
   "B": "<p>Changing the band gap does not supply the transverse electrostatic force balance.</p>",
   "C": "<p>A global quantum phase creates no transverse electric field.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 6,
  "why": "<p>With current along <span class=\"fl-inline\">x</span> and magnetic field along <span class=\"fl-inline\">z</span>, transverse balance gives <span class=\"fl-inline\">E_y=v_xB_z</span>. Use <span class=\"fl-inline\">j_x=Nqv_x</span> to eliminate the drift velocity.</p><span class=\"fl-display\">R_H=\\frac{E_y}{j_x B_z}=\\frac{1}{Nq}.</span><p>The units are <span class=\"fl-inline\">\\mathrm{m^3/C}</span>. Doubling the density halves the Hall field needed for the same current density.</p>",
  "other": {
   "A": "<p>Charge times mobility has mobility-weighted charge units, not inverse charge density.</p>",
   "B": "<p>qN is the denominator of the Hall coefficient, not the coefficient itself.</p>",
   "C": "<p>N times B has neither the correct dimensions nor the carrier-sign dependence.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 7,
  "why": "<p>In the one-carrier model <span class=\"fl-inline\">\\sigma=eN\\mu</span>. A sample with twice the mobile density and half the mobility has the same conductivity. With two carrier types the measurement constrains only the sum <span class=\"fl-inline\">e(n\\mu_n+p\\mu_p)</span>, leaving even more possibilities.</p>",
  "other": {
   "A": "<p>Conductivity plainly changes with density and mobility, so it is not carrier-independent.</p>",
   "B": "<p>Conductivity is not numerically or dimensionally equal to signed carrier density.</p>",
   "D": "<p>Mobility depends on band curvature and scattering and is not universal.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 7,
  "why": "<p>At contact the electron density is larger on the n side and the hole density larger on the p side. Diffusion sends electrons toward p and holes toward n. The resulting charge separation builds an opposing field even with no external voltage.</p>",
  "other": {
   "A": "<p>No battery is needed for the initial concentration-driven diffusion after contact.</p>",
   "B": "<p>Without a magnetic field there is no Hall deflection driving the junction redistribution.</p>",
   "D": "<p>Neutral-atom attraction does not explain the directed majority-carrier concentration flow.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 7,
  "why": "<p>An ionized acceptor has taken an electron, so its charge is <span class=\"fl-inline\">-e</span>. An ionized donor has given one away, leaving <span class=\"fl-inline\">+e</span>. When the mobile carriers are depleted, these immobile ions give <span class=\"fl-inline\">\\rho_p\\simeq-eN_A</span> and <span class=\"fl-inline\">\\rho_n\\simeq+eN_D</span>.</p>",
  "other": {
   "B": "<p>This reverses both ionization signs: acceptors are negative and donors positive after ionization.</p>",
   "C": "<p>The depletion approximation specifically removes most mobile carriers from the space-charge layer.</p>",
   "D": "<p>Fixed uncovered dopant charge is what creates the junction field.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 8,
  "why": "<p>A difference in electrochemical potential would drive net transport. At thermal equilibrium the Fermi level is constant across the junction. The electrostatic potential can still vary because the band energies bend, allowing the two neutral regions to have different carrier densities.</p>",
  "other": {
   "A": "<p>At equilibrium drift and diffusion generally remain nonzero separately and cancel only in total.</p>",
   "B": "<p>Doping deliberately makes electron and hole densities unequal on the two sides.</p>",
   "D": "<p>Electrochemical potential is constant at equilibrium rather than increasing continuously.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 8,
  "why": "<p>The exposed acceptors carry charge <span class=\"fl-inline\">-eN_Ax_p</span> per unit area and the donors carry <span class=\"fl-inline\">+eN_Dx_n</span>. A neutral depletion layer has zero total charge, so</p><span class=\"fl-display\">-eN_Ax_p+eN_Dx_n=0\\quad\\Rightarrow\\quad N_Ax_p=N_Dx_n.</span><p>Each product counts exposed ions per unit area.</p>",
  "other": {
   "B": "<p>Equal widths follow only for equal dopant densities; unequal densities require unequal widths.</p>",
   "C": "<p>Adding densities to lengths is dimensionally invalid and does not express charge balance.</p>",
   "D": "<p>Nonzero dopants and a finite barrier cannot give both depletion charges zero.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 8,
  "why": "<p>Take the forward voltage <span class=\"fl-inline\">V</span> positive. The energy barrier falls from <span class=\"fl-inline\">eV_{\\rm bi}</span> to <span class=\"fl-inline\">e(V_{\\rm bi}-V)</span>. The ratio of the Boltzmann factors after and before the change is <span class=\"fl-inline\">\\exp(eV/kT)&gt;1</span>. Both electron and hole injection increase.</p>",
  "other": {
   "B": "<p>Raising the barrier and suppressing injection describes reverse bias, not forward bias.</p>",
   "C": "<p>Applied voltage redistributes mobile carriers but does not permanently remove fixed dopant ions.</p>",
   "D": "<p>Forward bias tilts band energies; it does not reverse the material band-gap sign.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 9,
  "why": "<p>The injected current acquires the factor <span class=\"fl-inline\">\\exp(eV/kT)</span> when forward voltage reduces the barrier. In the dark the opposing equilibrium current has magnitude <span class=\"fl-inline\">I_s</span>. Subtract that current to obtain</p><span class=\"fl-display\">I=I_s\\big[\\exp(eV/kT)-1\\big].</span><p>At <span class=\"fl-inline\">V=0</span> the two contributions cancel. At positive voltage the bracket is positive.</p>",
  "other": {
   "A": "<p>The junction is nonlinear; <i>V/I<sub>s</sub></i> is also dimensionally a resistance-like quantity.</p>",
   "C": "<p>This expression has the wrong voltage dependence and lacks subtraction of equilibrium flow.</p>",
   "D": "<p>The linear form is only the first small-voltage expansion, not the all-bias law.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 9,
  "why": "<p>Set <span class=\"fl-inline\">V=-5kT/e</span> as a test. Then <span class=\"fl-inline\">I/I_s=e^{-5}-1\\simeq-0.993</span>. Increasing the reverse voltage magnitude further suppresses the exponential, leaving a negative current near <span class=\"fl-inline\">-I_s</span> as long as breakdown is absent.</p>",
  "other": {
   "A": "<p>A large positive exponential is the forward-bias behavior, not moderate reverse response.</p>",
   "B": "<p>Thermal minority carriers produce a small nonzero reverse current.</p>",
   "C": "<p>As the reverse voltage magnitude grows, the ideal current approaches a finite negative value and its slope tends to zero.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 10,
  "why": "<p>The exponent <span class=\"fl-inline\">eV/(kT)</span> is the ratio of electrical energy to thermal energy. Write it as <span class=\"fl-inline\">V/V_T</span>. Then <span class=\"fl-inline\">V_T=kT/e</span> with units of joules per coulomb. At <span class=\"fl-inline\">300\\,\\mathrm K</span> this is about <span class=\"fl-inline\">25.9\\,\\mathrm{mV}</span>.</p>",
  "other": {
   "A": "<p>Charge divided by thermal energy has inverse-voltage units, not voltage units.</p>",
   "B": "<p><i>E<sub>g</sub>/e</i> is a band-gap voltage, not the thermal exponential scale.</p>",
   "C": "<p><i>kT</i> alone is energy and must be divided by charge to become voltage.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 10,
  "why": "<p>In a pnp transistor the emitter is p-type and its majority carriers are holes. Forward bias lowers the emitter–base barrier. Holes entering the n-type base become minority carriers, and most can cross a thin base to the collector.</p>",
  "other": {
   "A": "<p>Electron injection from an n emitter describes the complementary npn transistor.</p>",
   "C": "<p>Ionized acceptor cores remain fixed and do not traverse the base.</p>",
   "D": "<p>Photons are not the majority carriers injected in ordinary pnp active operation.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 10,
  "why": "<p>In a diffusion model the transit time scales as <span class=\"fl-inline\">W_B^2/D</span>. Halving the neutral base width <span class=\"fl-inline\">W_B</span> cuts this time by about four. When <span class=\"fl-inline\">W_B\\ll\\sqrt{D\\tau}</span>, the transit is short compared with the recombination lifetime <span class=\"fl-inline\">\\tau</span>, favoring collection.</p>",
  "other": {
   "A": "<p>Recombining every injected carrier would maximize base current but leave almost none for the collector.</p>",
   "C": "<p>A finite base potential is essential to the junction biases; thinness concerns transit and recombination.</p>",
   "D": "<p>Increasing base thickness raises recombination and lowers <i>α</i> rather than making it one.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 11,
  "why": "<p>In steady operation the charge stored in the device is constant. For a pnp transistor conventional current enters at the emitter and leaves through the collector and base. Therefore</p><span class=\"fl-display\">\\frac{dQ}{dt}=I_E-I_C-I_B=0.</span><p>Reversing all current directions for an npn transistor gives the same identity for the magnitudes.</p>",
  "other": {
   "A": "<p>This assigns the collector more current than the emitter provides, although part of the emitter current goes through the base terminal.</p>",
   "B": "<p>This permutation assigns the largest through-current to the small recombination terminal.</p>",
   "C": "<p>Multiplying two currents has squared-current units and cannot equal one current.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 11,
  "why": "<p>From <span class=\"fl-inline\">\\alpha=I_C/I_E</span>, the collector current is <span class=\"fl-inline\">\\alpha I_E</span> and the base current is <span class=\"fl-inline\">I_E-I_C=(1-\\alpha)I_E</span>. Their ratio is</p><span class=\"fl-display\">\\beta=\\frac{I_C}{I_B}=\\frac{\\alpha I_E}{(1-\\alpha)I_E}=\\frac{\\alpha}{1-\\alpha}.</span><p>The small base fraction appears in the denominator.</p>",
  "other": {
   "A": "<p><i>1-α</i> is the base fraction of emitter current, not <i>β</i>.</p>",
   "C": "<p>Adding one misses the division by the small base-current fraction.</p>",
   "D": "<p>The reciprocal <span class=\"fl-inline\">1/\\alpha</span> compares the emitter and collector. Common-emitter current gain compares the collector and base.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 11,
  "why": "<p>A change in base bias changes emitter injection and hence the current drawn from the collector supply. At a fixed supply voltage <span class=\"fl-inline\">V_S</span>, the supply delivers power <span class=\"fl-inline\">V_S I_C</span> to the collector circuit. The load and transistor share this power.</p>",
  "other": {
   "A": "<p>Creating energy from each base carrier would violate energy conservation.</p>",
   "C": "<p>The band gap is not an unlimited internal power source.</p>",
   "D": "<p>Amplifier operation still obeys terminal-current and energy conservation.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 12,
  "why": "<p>The filled band starts with zero current. Removing the contribution <span class=\"fl-inline\">-e\\mathbf v/\\mathcal V</span> leaves <span class=\"fl-inline\">+e\\mathbf v/\\mathcal V</span> from the remaining states. This is precisely the current associated with a positive hole moving at velocity <span class=\"fl-inline\">\\mathbf v</span>.</p>",
  "other": {
   "A": "<p>Removing an electron does not create its antiparticle; it changes occupancy relative to the filled band.</p>",
   "B": "<p>The remaining electrons still respond collectively; their missing partner contribution is what the hole represents.</p>",
   "D": "<p>Removing one valence electron does not fill the separate conduction band.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 12,
  "why": "<p>Take a filled valence band as the reference. Removing one electron leaves an available state that another valence electron can fill. Each such transfer moves the vacancy, accounting for a mobile positive charge even though the ions remain fixed.</p>",
  "other": {
   "B": "<p>A hole has positive response but is not a free elementary positron.</p>",
   "C": "<p>An additional conduction electron occupies the upper band rather than creating a valence vacancy.</p>",
   "D": "<p>The vacancy is in band-state occupancy, not an empty geometric cavity.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 12,
  "why": "<p>Setting <span class=\"fl-inline\">p=0</span> removes only the term <span class=\"fl-inline\">ep\\mu_p</span>. The electron current remains <span class=\"fl-inline\">j_n=en\\mu_n E</span>, so <span class=\"fl-inline\">\\sigma=en\\mu_n</span>. For example, doubling the electron density at fixed mobility now doubles the entire conductivity.</p>",
  "other": {
   "A": "<p>When p vanishes, its term drops out rather than replacing the surviving electron term.</p>",
   "B": "<p>A nonzero n and mobility still produce electron conductivity.</p>",
   "D": "<p>Density divided by charge lacks the required mobility and conductivity units.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 13,
  "why": "<p>Compare two samples with equal carrier charge and mass. The relaxation-time law gives <span class=\"fl-inline\">\\mu_2/\\mu_1=\\tau_2/\\tau_1</span>. If momentum takes twice as long to relax, the same weak field produces twice the drift speed.</p>",
  "other": {
   "A": "<p>A longer time between momentum-relaxing collisions permits a larger drift velocity.</p>",
   "B": "<p>Mobility is defined as a positive magnitude; carrier sign is handled in drift direction or current.</p>",
   "C": "<p>The formula explicitly contains tau, so mobility depends on scattering.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 13,
  "why": "<p>For constant positive gap and effective masses, <span class=\"fl-inline\">n_i\\propto T^{3/2}e^{-E_g/(2kT)}</span>. Increasing <span class=\"fl-inline\">T</span> both raises the prefactor and makes the exponent less negative. Equivalently,</p><span class=\"fl-display\">\\frac{d\\ln n_i}{dT}=\\frac{3}{2T}+\\frac{E_g}{2kT^2}&gt;0.</span><p>This concerns the carrier population. The mobility may change in the opposite direction.</p>",
  "other": {
   "A": "<p>Higher temperature makes gap excitation more probable, so intrinsic density rises.</p>",
   "B": "<p>The Boltzmann factor changes strongly with temperature.</p>",
   "D": "<p>Carrier density has inverse-volume units and cannot become a voltage.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 13,
  "why": "<p>At fixed temperature mass action gives <span class=\"fl-inline\">p=n_i^2/n</span>. Raising <span class=\"fl-inline\">n</span> by a factor of ten therefore divides the hole density by ten. The minority population stays nonzero for finite <span class=\"fl-inline\">n</span> and positive <span class=\"fl-inline\">n_i</span>.</p>",
  "other": {
   "B": "<p>Increasing <i>n</i> and <i>p</i> together by the same factor would increase their product and violate mass action at fixed temperature.</p>",
   "C": "<p>The minority population is small but finite at nonzero equilibrium temperature.</p>",
   "D": "<p>Minority holes are mobile band carriers, not a fixed-ion density.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 14,
  "why": "<p>An acceptor takes a valence electron. The fixed acceptor therefore gains charge <span class=\"fl-inline\">-e</span>, while the empty valence state contributes a mobile hole of charge <span class=\"fl-inline\">+e</span>. The two changes preserve the total charge.</p>",
  "other": {
   "A": "<p>A mobile electron and positive core describe a donor, not an acceptor.</p>",
   "C": "<p>An acceptor that remains neutral has not produced the stated mobile hole.</p>",
   "D": "<p>One accepted valence electron does not fill the entire conduction band.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 14,
  "why": "<p>For donors alone, neutrality gives <span class=\"fl-inline\">n=p+N_D</span>. In the extrinsic regime <span class=\"fl-inline\">p=n_i^2/n\\ll N_D</span>, so <span class=\"fl-inline\">n\\simeq N_D</span>. With <span class=\"fl-inline\">N_D=100n_i</span> the minority correction is only about one part in ten thousand of the donor density.</p>",
  "other": {
   "B": "<p>No acceptors are present, so their concentration cannot set the majority electrons.</p>",
   "C": "<p>A band-gap energy is not a carrier density.</p>",
   "D": "<p>Ionized donors supply approximately one mobile electron each in the strong extrinsic limit.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 14,
  "why": "<p>Write <span class=\"fl-inline\">D=N_D^+-N_A^-</span>. Neutrality requires <span class=\"fl-inline\">n-p=D</span>. For instance, nine ionized donors and seven ionized acceptors per unit volume require only two excess electrons per unit volume. At exact compensation <span class=\"fl-inline\">n=p=n_i</span> in dilute equilibrium.</p>",
  "other": {
   "A": "<p>The two dopant populations enter neutrality with opposite signs. Their presence does not require two new filled bands.</p>",
   "B": "<p>Charge neutrality remains the governing bulk constraint in compensated material.</p>",
   "D": "<p>Thermal intrinsic carriers remain possible even at exact dopant compensation.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 15,
  "why": "<p>For the usual transverse contact convention <span class=\"fl-inline\">V_H=R_H IB/t</span>, where <span class=\"fl-inline\">t</span> is the thickness along the field. Replacing <span class=\"fl-inline\">B</span> by <span class=\"fl-inline\">-B</span> reverses <span class=\"fl-inline\">V_H</span> at fixed current. Taking half the difference of the two readings removes any common voltage offset.</p>",
  "other": {
   "B": "<p>The Hall contribution is odd in the magnetic field: with current fixed, reversing the field reverses the cross product and the voltage polarity.</p>",
   "C": "<p>A sign reversal changes polarity, not magnitude by a factor of two.</p>",
   "D": "<p>Materials with mobile carriers can have a nonzero Hall voltage.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 15,
  "why": "<p>Insert <span class=\"fl-inline\">q=-e</span> into <span class=\"fl-inline\">R_H=1/(Nq)</span>. Since <span class=\"fl-inline\">e</span> and <span class=\"fl-inline\">N</span> are positive, <span class=\"fl-inline\">R_H=-1/(Ne)&lt;0</span>. With both species present the weak-field sign instead follows <span class=\"fl-inline\">p\\mu_p^2-n\\mu_n^2</span>, so the electron contribution can dominate even for <span class=\"fl-inline\">n&lt;p</span>.</p>",
  "other": {
   "B": "<p>Electron charge is negative, making the one-carrier coefficient negative.</p>",
   "C": "<p>With electrons alone at finite density, <span class=\"fl-inline\">R_H=-1/(ne)</span> cannot be zero. Cancellation can occur when both mobile species contribute.</p>",
   "D": "<p>Reversing the sign of <span class=\"fl-inline\">q</span> at fixed <span class=\"fl-inline\">N</span> reverses <span class=\"fl-inline\">R_H</span>, as the drift direction at fixed current reverses.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 15,
  "why": "<p>The magnitude <span class=\"fl-inline\">|R_H|=1/(eN)</span> removes the unknown density from the conductivity. Multiplying the two measurements gives</p><span class=\"fl-display\">\\mu=\\sigma |R_H|.</span><p>For example, <span class=\"fl-inline\">500\\,\\mathrm{S/m}</span> and <span class=\"fl-inline\">2.0\\times10^{-4}\\,\\mathrm{m^3/C}</span> yield <span class=\"fl-inline\">0.10\\,\\mathrm{m^2/(V\\,s)}</span> in this model.</p>",
  "other": {
   "A": "<p>Sample color does not supply a quantitative transport mobility.</p>",
   "B": "<p>A gap alone gives neither the actual carrier density nor the relaxation time.</p>",
   "C": "<p>Adding a constant to all electric potentials changes no field or voltage difference. It supplies no information on the longitudinal drift response.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 16,
  "why": "<p>As majority carriers leave the junction, negative acceptor ions and positive donor ions become exposed. Their field drives electrons back toward the n side and holes back toward the p side. At equilibrium these drift currents balance diffusion.</p>",
  "other": {
   "A": "<p>Depletion is confined near the junction. The distant neutral regions retain their majority carriers.</p>",
   "B": "<p>The opposing force comes from charge separation. No change of the lattice spacing is needed to establish the field.</p>",
   "C": "<p>At equilibrium the opposing field is self-generated rather than supplied by an external wire.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 16,
  "why": "<p>The positive donor charge on the n side is the source of electric field lines, and the negative acceptor charge on the p side is their sink. The field points from n to p. A negatively charged electron feels the opposite force, toward n.</p>",
  "other": {
   "B": "<p>Electric field points from positive donor charge toward negative acceptor charge.</p>",
   "C": "<p>A field confined along the junction plane would not oppose cross-junction diffusion.</p>",
   "D": "<p>A nonzero separated space charge necessarily defines a field direction.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 17,
  "why": "<p>Take <span class=\"fl-inline\">x</span> from p to n. The electron density rises with <span class=\"fl-inline\">x</span> while <span class=\"fl-inline\">E_x</span> is negative. The electron current is</p><span class=\"fl-display\">j_n=en\\mu_n E_x+eD_n\\frac{dn}{dx}.</span><p>The drift term is negative and the diffusion term positive. At equilibrium their magnitudes agree. The hole drift and diffusion currents also cancel separately for that species.</p>",
  "other": {
   "A": "<p>Thermal microscopic motion persists even when net current is zero.</p>",
   "B": "<p>Nonzero cancelling component currents do not violate charge conservation.</p>",
   "D": "<p>The drift-diffusion cancellation needs no magnetic field.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 17,
  "why": "<p>A smaller ion density needs a larger width to expose the same charge per area. Solving the balance equation gives <span class=\"fl-inline\">x_p/x_n=N_D/N_A</span>. If <span class=\"fl-inline\">N_D=4N_A</span>, the p side occupies four fifths of the total width.</p>",
  "other": {
   "A": "<p>The heavily doped side needs less width to expose the balancing charge.</p>",
   "C": "<p>Equal widths occur only when the two ionized densities are equal.</p>",
   "D": "<p>The depletion region contains the built-in electric field by construction.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 17,
  "why": "<p>A reverse voltage of magnitude <span class=\"fl-inline\">V_R</span> raises the barrier by <span class=\"fl-inline\">eV_R</span>. For <span class=\"fl-inline\">V_R</span> several thermal voltages, injection across the barrier is strongly suppressed, while the depletion field still collects the small supply of minority carriers.</p>",
  "other": {
   "A": "<p>The large positive exponential current belongs to forward bias.</p>",
   "B": "<p>Moderate reverse current approaches a finite saturation scale, not infinity.</p>",
   "C": "<p>Reverse bias does not fill both valence and conduction bands.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 18,
  "why": "<p>At zero bias the exponential is <span class=\"fl-inline\">\\exp(0)=1</span>, so the net current is <span class=\"fl-inline\">I_s(1-1)=0</span>. The two opposed microscopic flows still occur. Their equal magnitudes are what make the terminal current vanish.</p>",
  "other": {
   "A": "<p>At zero voltage the exponential equals one and the bracket equals zero, not one.</p>",
   "B": "<p>The current tends toward <span class=\"fl-inline\">-I_s</span> only when reverse bias makes the exponential very small.</p>",
   "D": "<p>All quantities in the ideal law are defined at zero voltage.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 18,
  "why": "<p>The ideal law keeps <span class=\"fl-inline\">|I|</span> below <span class=\"fl-inline\">I_s</span> for finite negative <span class=\"fl-inline\">V</span>. Avalanche multiplication creates additional carriers through impact ionization in a strong field. A rapidly increasing reverse current therefore needs physics beyond the ideal diffusion law.</p>",
  "other": {
   "A": "<p><i>-I<sub>s</sub></i> is finite and therefore is not avalanche breakdown.</p>",
   "B": "<p>Breakdown requires a sufficiently large field, not every negative voltage.</p>",
   "D": "<p>Reverse current is permitted through minority carriers.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 18,
  "why": "<p>When the forward current greatly exceeds <span class=\"fl-inline\">I_s</span>, the subtraction of one is negligible. With <span class=\"fl-inline\">V_T=kT/e</span>,</p><span class=\"fl-display\">\\frac{I(V+V_T)}{I(V)}\\simeq\\frac{\\exp(V/V_T+1)}{\\exp(V/V_T)}=\\exp(1)\\simeq2.718.</span><p>Here the numerical factor is Euler’s number. The charge <span class=\"fl-inline\">e</span> enters only through the thermal voltage.</p>",
  "other": {
   "A": "<p>No general factor of two follows from one thermal-voltage increment; the ideal exponential factor is Euler's number.</p>",
   "B": "<p>The forward current is exponentially voltage dependent, so it does not remain unchanged.</p>",
   "C": "<p>A small positive voltage increment does not reverse the current sign.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 19,
  "why": "<p>In an npn transistor the heavily doped n emitter supplies electrons. Forward bias injects them into the p base, where they are minority carriers. The reverse-biased collector junction sweeps surviving electrons into the n collector.</p>",
  "other": {
   "B": "<p>Hole injection belongs to pnp polarity, not npn.</p>",
   "C": "<p>Ionized donor cores are fixed lattice charges.</p>",
   "D": "<p>An npn transistor operates by injected minority electrons, so carriers are present.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 19,
  "why": "<p>Compare the same emitter current before and after extra recombination in the base. Less reaches the collector, so <span class=\"fl-inline\">I_C/I_E</span> falls. The base must supply a larger fraction <span class=\"fl-inline\">I_B=I_E-I_C</span>, making <span class=\"fl-inline\">I_C/I_B</span> fall as well.</p>",
  "other": {
   "A": "<p>More recombination diverts current into the base and reduces collector transport.</p>",
   "C": "<p>A passive collected fraction cannot exceed one.</p>",
   "D": "<p>Terminal current conservation remains true while the current partition changes.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 19,
  "why": "<p>Divide <span class=\"fl-inline\">I_E=I_C+I_B</span> by <span class=\"fl-inline\">I_C</span>. The relative difference is <span class=\"fl-inline\">I_B/I_C</span>. For <span class=\"fl-inline\">I_B=10\\,\\mu\\mathrm A</span> and <span class=\"fl-inline\">I_C=1.00\\,\\mathrm{mA}</span> the emitter current is <span class=\"fl-inline\">1.01\\,\\mathrm{mA}</span>, only one percent larger.</p>",
  "other": {
   "A": "<p>Emitter current supplies both collector and base currents and therefore is not nearly zero, even when base current is small.</p>",
   "B": "<p>Collector current cannot exceed emitter plus base under the declared directions.</p>",
   "D": "<p>The three currents are linked exactly by charge conservation, so their magnitudes are not unrelated.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 20,
  "why": "<p>Write <span class=\"fl-inline\">\\alpha=1-\\delta</span> with <span class=\"fl-inline\">\\delta&gt;0</span>. Then <span class=\"fl-inline\">\\beta=(1-\\delta)/\\delta=1/\\delta-1</span>. As the uncollected fraction shrinks from <span class=\"fl-inline\">0.02</span> to <span class=\"fl-inline\">0.01</span>, the gain rises from <span class=\"fl-inline\">49</span> to <span class=\"fl-inline\">99</span>. The ideal ratio grows without bound as <span class=\"fl-inline\">\\delta\\to0^+</span>.</p>",
  "other": {
   "B": "<p><i>β</i> cannot approach zero while almost all emitter current is collected; the small denominator makes it large.</p>",
   "C": "<p>The gain stays positive for <i>0&lt;α&lt;1</i>, so it cannot approach <i>-1</i>.</p>",
   "D": "<p><i>β</i> and <i>α</i> are different ratios and are not generally equal.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 20,
  "why": "<p>With <span class=\"fl-inline\">\\beta=99</span> and <span class=\"fl-inline\">I_B=1\\,\\mu\\mathrm A</span> the collector carries <span class=\"fl-inline\">99\\,\\mu\\mathrm A</span> and the emitter carries <span class=\"fl-inline\">100\\,\\mu\\mathrm A</span>. These are charge flows through three different terminals. Every unit of current is accounted for without creating new charge.</p>",
  "other": {
   "A": "<p><i>β</i> is a steady ratio of conserved terminal currents, not a particle-creation count.</p>",
   "C": "<p>Dopant ions stay in the lattice. The emitter supplies the injected mobile carriers.</p>",
   "D": "<p>A ratio below one only means <span class=\"fl-inline\">I_C&lt;I_B</span>. Charge conservation holds on either side of unity.</p>"
  }
 },
 "FRQ-01": {
  "page": 21,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">e&gt;0</span> and let <span class=\"fl-inline\">\\mathcal V</span> be the sample volume. For an even dispersion, <span class=\"fl-inline\">\\mathbf v(\\mathbf k)=\\nabla_{\\mathbf k}E/\\hbar</span> is odd. A pair of electrons contributes</p><span class=\"fl-display\">\\mathbf j_{\\rm pair}=-\\frac{e}{\\mathcal V}[\\mathbf v(\\mathbf k)+\\mathbf v(-\\mathbf k)]=0.</span><p>Self-inverse points have zero velocity. The filled band carries no ordinary group-velocity current.</p><p><b>(b)</b> Each available one-particle state in the band is occupied. A transition into another occupied state is Pauli blocked. Equivalently, shifting the whole occupation <span class=\"fl-inline\">f(\\mathbf k)=1</span> through the periodic zone leaves it unchanged. There is no occupation imbalance for longitudinal drift when interband excitation is neglected.</p><p><b>(c)</b> Removing the electron at <span class=\"fl-inline\">\\mathbf k_0</span> subtracts its negative current contribution. The changes are</p><span class=\"fl-display\">\\Delta Q=+e,\\quad \\Delta\\mathbf j=+\\frac{e}{\\mathcal V}\\mathbf v(\\mathbf k_0).</span><p>For a uniform bar the change in current through a cross section <span class=\"fl-inline\">S</span> is <span class=\"fl-inline\">S</span> times the normal component of this density.</p><p><b>(d)</b> With hole density <span class=\"fl-inline\">p</span> and finite mobility <span class=\"fl-inline\">\\mu_p</span>, the valence band contributes <span class=\"fl-inline\">\\sigma_p=ep\\mu_p</span>. It rises from zero as mobile holes appear. Its subsequent temperature dependence also depends on mobility, and the excited conduction electrons contribute separately.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Relate velocity to the dispersion. Use inversion to pair the velocities. Sum equal-charge contributions.</li><li><b>Part (b), 3 points.</b> State the occupancy constraint. Explain invariance of the filled distribution. Exclude interband excitation for the drift argument.</li><li><b>Part (c), 3 points.</b> Subtract the missing contribution. Give the charge change. Give the signed current with a geometry convention.</li><li><b>Part (d), 3 points.</b> Identify the newly available states. Express the hole conductivity. Distinguish the valence response from the electron contribution.</li></ul><h4>Alternative approach</h4><p>Integrate the gradient of the periodic energy over a complete zone. Opposite faces cancel. Excluding one occupied mode then gives the same hole current.</p><h4>Common errors</h4><p>A partially filled distribution can also have zero equilibrium current. The difference is its ability to develop an imbalance in response to the field.</p>"
 },
 "FRQ-02": {
  "page": 22,
  "why": "<p><b>(a)</b> With positive mobilities, <span class=\"fl-inline\">v_n=-\\mu_n E</span> and <span class=\"fl-inline\">v_p=\\mu_p E</span>. Multiplying by the signed charge densities gives</p><span class=\"fl-display\">j_n=(-en)v_n=en\\mu_n E,</span><span class=\"fl-display\">j_p=(ep)v_p=ep\\mu_p E.</span><p>The carriers drift oppositely, and the two conventional currents point in the same direction.</p><p><b>(b)</b> Add the current densities to obtain <span class=\"fl-inline\">j=\\sigma E</span> with <span class=\"fl-inline\">\\sigma=e(n\\mu_n+p\\mu_p)</span>. For a uniform bar <span class=\"fl-inline\">I=jS</span> and <span class=\"fl-inline\">V=EL</span>, so</p><span class=\"fl-display\">R=\\frac{V}{I}=\\frac{L}{eS(n\\mu_n+p\\mu_p)}.</span><p><b>(c)</b> For nonzero total current, the fraction carried by holes is</p><span class=\"fl-display\">\\frac{j_p}{j}=\\frac{p\\mu_p}{n\\mu_n+p\\mu_p}.</span><p>It runs from zero at <span class=\"fl-inline\">p=0</span> to one at <span class=\"fl-inline\">n=0</span>. Conductivity has units <span class=\"fl-inline\">\\mathrm{C\\,m^{-3}\\,m^2/(V\\,s)}=\\mathrm{S/m}</span>, giving ohms for <span class=\"fl-inline\">R</span>.</p><p><b>(d)</b> The new product is <span class=\"fl-inline\">(2n)(\\mu_n/2)=n\\mu_n</span>. Since the hole term stays fixed, <span class=\"fl-inline\">\\sigma'=\\sigma</span>. The resistance and the hole current fraction are also unchanged for the same geometry in this linear model.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Assign the drift signs. Compute electron current. Compute hole current.</li><li><b>Part (b), 3 points.</b> Add both densities. Identify the conductivity. Use the bar geometry to obtain resistance.</li><li><b>Part (c), 3 points.</b> Obtain the hole fraction. Verify the dimensions. Check both single-carrier limits.</li><li><b>Part (d), 3 points.</b> Substitute both electron changes. Keep the hole term fixed. Conclude that the conductivity is unchanged.</li></ul><h4>Alternative approach</h4><p>Add the electron and hole conductances as parallel contributions. Their ratio also gives the current partition under a common voltage.</p><h4>Common errors</h4><p>Adding the two resistivities directly would treat the carrier channels as if each had to pass the same current in sequence.</p>"
 },
 "FRQ-03": {
  "page": 22,
  "why": "<p><b>(a)</b> Each intrinsic excitation creates a conduction electron and a hole. In nondegenerate equilibrium with fixed effective masses,</p><span class=\"fl-display\">n=p=n_i=CT^{3/2}e^{-E_g/(2kT)}.</span><p>Here <span class=\"fl-inline\">k</span> is the Boltzmann constant and <span class=\"fl-inline\">T</span> is absolute temperature.</p><p><b>(b)</b> Divide the two densities at positive temperatures. The constant <span class=\"fl-inline\">C</span> cancels, giving</p><span class=\"fl-display\">\\frac{n_i(T_2)}{n_i(T_1)}=\\left(\\frac{T_2}{T_1}\\right)^{3/2}</span><span class=\"fl-display\">\\quad{}\\times\\exp\\!\\left[\\frac{E_g}{2k}\\left(\\frac1{T_1}-\\frac1{T_2}\\right)\\right].</span><p>For <span class=\"fl-inline\">T_2&gt;T_1</span> and positive gap both factors exceed one.</p><p><b>(c)</b> Using fixed reference units, plot <span class=\"fl-inline\">\\ln n_i-\\tfrac32\\ln T</span> against <span class=\"fl-inline\">1/T</span>. The slope is <span class=\"fl-inline\">-E_g/(2k)</span> and the intercept is <span class=\"fl-inline\">\\ln C</span>. Thus the gap is minus twice the slope times <span class=\"fl-inline\">k</span>.</p><p><b>(d)</b> For a changing gap the logarithm of the ratio is</p><span class=\"fl-display\">\\ln\\frac{n_i(T_2)}{n_i(T_1)}=\\frac32\\ln\\frac{T_2}{T_1}</span><span class=\"fl-display\">\\quad{}+\\frac1{2k}\\left[\\frac{E_g(T_1)}{T_1}-\\frac{E_g(T_2)}{T_2}\\right].</span><p>The local corrected slope measures <span class=\"fl-inline\">-[E_g(T)-TE_g'(T)]/(2k)</span>. It generally varies with temperature. A linear gap is a special case where the slope remains constant but measures the extrapolated intercept of the gap.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use pair creation. Set the two densities equal. Include the thermal prefactor and half-gap exponent.</li><li><b>Part (b), 3 points.</b> Cancel the common prefactor. Obtain the power of the temperature ratio. Subtract the exponents in the correct order.</li><li><b>Part (c), 3 points.</b> Remove the temperature power. Choose the reciprocal-temperature axis. Convert the slope to the gap.</li><li><b>Part (d), 3 points.</b> Evaluate the gap at each temperature. Keep the corrected prefactor. Explain how a varying gap affects slope interpretation.</li></ul><h4>Alternative approach</h4><p>Take the logarithm before forming a difference. Dividing by the change in reciprocal temperature gives the same constant-gap estimate.</p><h4>Common errors</h4><p>Plotting the uncorrected logarithm leaves a temperature-dependent prefactor. A straight fitted segment also requires a suitable intrinsic, nondegenerate interval.</p>"
 },
 "FRQ-04": {
  "page": 23,
  "why": "<p><b>(a)</b> In the nondegenerate equilibrium model a positive ionized donor contributes one unit of charge. Neutrality and mass action are</p><span class=\"fl-display\">n-p=N_D,\\qquad np=n_i^2.</span><p><b>(b)</b> Eliminate <span class=\"fl-inline\">p</span> to obtain <span class=\"fl-inline\">n^2-N_D n-n_i^2=0</span>. The negative root is unphysical for <span class=\"fl-inline\">n_i&gt;0</span>, so</p><span class=\"fl-display\">n=\\frac{N_D+\\sqrt{N_D^2+4n_i^2}}2,\\qquad p=\\frac{n_i^2}{n}.</span><p>This expression for the minority density avoids subtracting nearly equal large numbers.</p><p><b>(c)</b> For <span class=\"fl-inline\">N_D\\gg n_i</span>, <span class=\"fl-inline\">n\\simeq N_D+n_i^2/N_D</span> and <span class=\"fl-inline\">p\\simeq n_i^2/N_D</span>. For <span class=\"fl-inline\">N_D\\to0</span>, both tend to <span class=\"fl-inline\">n_i</span>. Exactly, <span class=\"fl-inline\">n-p=(n^2-n_i^2)/n=N_D</span> and the product equals <span class=\"fl-inline\">n_i^2</span> by construction.</p><p><b>(d)</b> With fully ionized acceptors define <span class=\"fl-inline\">D=N_D-N_A</span>. Replace <span class=\"fl-inline\">N_D</span> by <span class=\"fl-inline\">D</span> in the quadratic. For <span class=\"fl-inline\">D\\gg n_i</span>, <span class=\"fl-inline\">n\\simeq D</span> and <span class=\"fl-inline\">p\\simeq n_i^2/D</span>. For <span class=\"fl-inline\">-D\\gg n_i</span>, <span class=\"fl-inline\">p\\simeq-D</span> and <span class=\"fl-inline\">n\\simeq n_i^2/(-D)</span>. Near compensation use the full root.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Count donor charge with its sign. Balance mobile and fixed charges. Apply the equilibrium product law.</li><li><b>Part (b), 3 points.</b> Derive the quadratic. Choose its positive root. Find the corresponding hole density.</li><li><b>Part (c), 3 points.</b> Expand the donor-dominated limit. Check the intrinsic limit. Verify both exact constraints.</li><li><b>Part (d), 3 points.</b> Subtract ionized acceptors. Treat donor and acceptor dominance. State the validity boundary near compensation.</li></ul><h4>Alternative approach</h4><p>Solve first for the majority density using <span class=\"fl-inline\">|D|</span>, then obtain the minority density by mass action. This treats either doping sign without subtractive cancellation.</p><h4>Common errors</h4><p>Incomplete ionization changes the fixed charge entering neutrality. Neither compensation nor partial ionization alone invalidates the nondegenerate equilibrium product law.</p>"
 },
 "FRQ-05": {
  "page": 24,
  "why": "<p><b>(a)</b> The positive charges are holes and ionized donors. Electrons and ionized acceptors carry negative charge. Put <span class=\"fl-inline\">D=N_A-N_D&gt;0</span>. Neutrality and nondegenerate equilibrium give</p><span class=\"fl-display\">p+N_D=n+N_A,\\qquad np=n_i^2,</span><p>so <span class=\"fl-inline\">p-n=D</span>.</p><p><b>(b)</b> Substitute <span class=\"fl-inline\">n=n_i^2/p</span> to obtain <span class=\"fl-inline\">p^2-Dp-n_i^2=0</span>. Only the positive root represents a density,</p><span class=\"fl-display\">p=\\frac{D+\\sqrt{D^2+4n_i^2}}2,\\qquad n=\\frac{n_i^2}{p}.</span><p><b>(c)</b> If <span class=\"fl-inline\">D\\gg n_i</span>, expand <span class=\"fl-inline\">\\sqrt{D^2+4n_i^2}\\simeq D+2n_i^2/D</span>. Then <span class=\"fl-inline\">p\\simeq D+n_i^2/D</span> and <span class=\"fl-inline\">n\\simeq n_i^2/D</span>. Thus <span class=\"fl-inline\">p\\simeq N_A-N_D</span> to leading order. The small correction accounts for the remaining electrons.</p><p><b>(d)</b> Increasing donors moves the sample from hole dominance toward electron dominance. At exact compensation <span class=\"fl-inline\">n=p=n_i</span>. In the weak-field two-carrier model the Hall sign follows</p><span class=\"fl-display\">p\\mu_p^2-n\\mu_n^2.</span><p>It crosses zero at <span class=\"fl-inline\">p/n=(\\mu_n/\\mu_p)^2</span>, generally away from exact compensation. Use both carriers whenever their conductivity or Hall contributions are comparable.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Assign fixed charge signs. Balance holes and electrons with dopants. Use the equilibrium product.</li><li><b>Part (b), 3 points.</b> Eliminate the minority density. Choose the positive hole root. Recover the electron density.</li><li><b>Part (c), 3 points.</b> State the condition on net doping. Expand the radical. Give both majority and minority limits.</li><li><b>Part (d), 3 points.</b> Locate density compensation. Use squared-mobility weighting for the sign. Explain where the single-carrier inference fails.</li></ul><h4>Alternative approach</h4><p>Set <span class=\"fl-inline\">p=n_i e^u</span> and <span class=\"fl-inline\">n=n_i e^{-u}</span>. Then <span class=\"fl-inline\">2n_i\\sinh u=D</span> and both densities stay positive through compensation.</p><h4>Common errors</h4><p>The mass-action equation does not set the Hall sign. Incomplete ionization would also require using the actual ionized donor and acceptor densities in neutrality.</p>"
 },
 "FRQ-06": {
  "page": 25,
  "why": "<p><b>(a)</b> On cooling a lightly donor-doped sample, thermal electron–hole pairs dominate first. In the intermediate extrinsic range the donors are nearly ionized and <span class=\"fl-inline\">n\\simeq N_D</span> for negligible compensation. In freeze-out electrons remain bound to donors and the mobile density drops sharply.</p><p><b>(b)</b> The conductivity depends on density and mobility separately. On warming into the intrinsic range, the mobile density can grow rapidly while phonon scattering lowers mobility. At lower temperatures ionized impurity scattering can instead make mobility increase with warming. No single mobility law covers the entire sweep.</p><p><b>(c)</b> With one dominant electron band and unit Hall factor,</p><span class=\"fl-display\">\\sigma\\simeq en\\mu_n,\\qquad n_H=\\frac1{e|R_H|}\\simeq n.</span><p>Freeze-out generally lowers both conductivity and Hall density. On the donor plateau <span class=\"fl-inline\">n_H</span> is nearly constant while conductivity tracks mobility. Intrinsic excitation adds both carrier signs. Conductivity then rises rapidly in the usual activation regime, but <span class=\"fl-inline\">n_H</span> may cease to measure either density.</p><p><b>(d)</b> In a degenerate band integrate the density of states against the Fermi–Dirac distribution. Solve neutrality together with donor occupancy wherever localized donor levels are meaningful. Heavy doping can broaden these levels into an impurity band, so an isolated fully ionized donor model or a simple freeze-out law may fail.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify intrinsic pair generation. Identify the extrinsic donor plateau. Explain low-temperature freeze-out.</li><li><b>Part (b), 3 points.</b> Distinguish the two transport factors. Relate phonon scattering to mobility. Give a contrasting regime or mechanism.</li><li><b>Part (c), 3 points.</b> Predict the freeze-out signatures. Separate density and mobility in the plateau. Explain why intrinsic Hall inversion is unreliable.</li><li><b>Part (d), 3 points.</b> Replace dilute Boltzmann statistics. Determine fixed charge consistently. Address the limits of isolated donor states.</li></ul><h4>Alternative approach</h4><p>Combine Hall and resistance sweeps. In a single-carrier interval <span class=\"fl-inline\">|R_H|\\sigma</span> estimates the mobility and exposes its independent temperature dependence.</p><h4>Common errors</h4><p>A change in the Hall sign alone cannot identify a change in which carrier is more numerous. Two mobilities enter the crossover.</p>"
 },
 "FRQ-07": {
  "page": 26,
  "why": "<p><b>(a)</b> For conventional current toward <span class=\"fl-inline\">+x</span> and field toward <span class=\"fl-inline\">+z</span>, holes drift toward <span class=\"fl-inline\">+x</span> and electrons toward <span class=\"fl-inline\">-x</span>. Transverse force balance gives <span class=\"fl-inline\">\\mathbf E_H=-\\mathbf v_d\\times\\mathbf B</span>. Since <span class=\"fl-inline\">\\hat x\\times\\hat z=-\\hat y</span>, the Hall field points toward <span class=\"fl-inline\">+y</span> for holes and <span class=\"fl-inline\">-y</span> for electrons.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-3-14-07.svg\" width=\"720\" height=\"504\" alt=\"For positive x current and a magnetic field out of the page, holes drift right and the Hall field points up. Electrons drift left and the Hall field points down. The lower contact is positive for holes and negative for electrons.\"></button><figcaption>The upper edge is at <span class=\"fl-inline\">y=w</span> and the lower edge at <span class=\"fl-inline\">y=0</span>. The sign shown is for the lower contact minus the upper contact. The conventional current points right in both cases.</figcaption></figure><p><b>(b)</b> The transverse component of the magnetic force is <span class=\"fl-inline\">-qv_xB_z</span>. Zero transverse acceleration requires <span class=\"fl-inline\">q(E_y-v_xB_z)=0</span>, giving <span class=\"fl-inline\">E_y=v_xB_z</span>. Using <span class=\"fl-inline\">v_x=j_x/(Nq)</span> yields</p><span class=\"fl-display\">R_H=\\frac{E_y}{j_xB_z}=\\frac1{Nq}.</span><p>For width <span class=\"fl-inline\">w</span> use <span class=\"fl-inline\">V_H=\\phi(0)-\\phi(w)=wE_y</span>. With thickness <span class=\"fl-inline\">t</span> along <span class=\"fl-inline\">z</span> this gives <span class=\"fl-inline\">V_H=R_H I B_z/t</span>.</p><p><b>(c)</b> At fixed contacts, reversing either current or field negates the Hall voltage. Reversing both restores it. With <span class=\"fl-inline\">V_{ab}</span> the reading at signs <span class=\"fl-inline\">a,b</span> for current and field, the component odd in each is</p><span class=\"fl-display\">V_H=\\frac{V_{++}-V_{+-}-V_{-+}+V_{--}}4.</span><p>This signed average rejects constant offsets and longitudinal pickup even in field.</p><p><b>(d)</b> Let <span class=\"fl-inline\">p,n</span> be the hole and electron densities, with positive mobilities <span class=\"fl-inline\">\\mu_p,\\mu_n</span>. In weak field their leading longitudinal velocities are <span class=\"fl-inline\">\\mu_p E_x</span> and <span class=\"fl-inline\">-\\mu_n E_x</span>. Each transverse current is proportional to the driving field <span class=\"fl-inline\">E_y-v_xB_z</span> for that species.</p><p>The open transverse circuit requires zero <b>total</b> current. Dividing by the positive elementary charge gives</p><span class=\"fl-display\">0=p\\mu_p(E_y-\\mu_p E_x B_z)</span><span class=\"fl-display\">\\quad+n\\mu_n(E_y+\\mu_n E_x B_z).</span><p>Using <span class=\"fl-inline\">j_x\\simeq e(p\\mu_p+n\\mu_n)E_x</span> now gives the weak-field coefficient</p><span class=\"fl-display\">R_H=\\frac{p\\mu_p^2-n\\mu_n^2}{e(p\\mu_p+n\\mu_n)^2}.</span><p>Thus <span class=\"fl-inline\">p=4n</span> and <span class=\"fl-inline\">\\mu_n=3\\mu_p</span> give a negative sign despite a larger hole population.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Assign both drift directions. Write the force balance. Give both transverse field directions.</li><li><b>Part (b), 3 points.</b> Take the correct cross-product component. Substitute the signed drift relation. Derive the Hall coefficient.</li><li><b>Part (c), 3 points.</b> Reverse current alone. Reverse field alone. Predict the double reversal.</li><li><b>Part (d), 3 points.</b> Account for mobility weighting. Give the signed competing terms. Demonstrate why number alone can misidentify the sign.</li></ul><h4>Alternative approach</h4><p>Derive the voltage directly by balancing electric and magnetic forces and substituting <span class=\"fl-inline\">j_x=I/(wt)</span> with a declared voltage polarity.</p><h4>Common errors</h4><p>An unsigned average of all four readings removes the Hall voltage itself. Reverse the signs of the singly reversed measurements before combining them.</p>"
 },
 "FRQ-08": {
  "page": 27,
  "why": "<p><b>(a)</b> For one species with charge magnitude <span class=\"fl-inline\">e</span>, unit Hall factor and the convention <span class=\"fl-inline\">R_H=E_y/(j_x B_z)</span>, <span class=\"fl-inline\">R_H&lt;0</span> indicates electrons and <span class=\"fl-inline\">R_H&gt;0</span> indicates holes. From <span class=\"fl-inline\">R_H=1/(qN)</span>,</p><span class=\"fl-display\">q=e\\,\\operatorname{sgn}(R_H),\\quad N=\\frac{1}{e|R_H|}.</span><p><b>(b)</b> Use <span class=\"fl-inline\">\\sigma=eN\\mu</span> and eliminate <span class=\"fl-inline\">N</span>. Then</p><span class=\"fl-display\">\\mu=\\frac{\\sigma}{eN}=\\sigma|R_H|.</span><p>The units are <span class=\"fl-inline\">(\\mathrm{S/m})(\\mathrm{m^3/C})=\\mathrm{m^2/(V\\,s)}</span>.</p><p><b>(c)</b> Inserting these inferred quantities gives</p><span class=\"fl-display\">\\frac1{qN}=\\operatorname{sgn}(R_H)|R_H|=R_H,</span><span class=\"fl-display\">eN\\mu=e\\frac{\\sigma|R_H|}{e|R_H|}=\\sigma.</span><p>These identities check the algebra and the sign. A separate density measurement is needed to test the model independently.</p><p><b>(d)</b> Electrons and holes in parallel weight the Hall signal differently from conductivity. Anisotropic transport or a nonunity Hall factor can bias the inferred density. Wrong thickness, misaligned contacts or current crowding can bias the measured coefficient even in a single band. Test field reversal and geometry before assigning a discrepancy to extra carriers.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the sign convention. Identify the charge sign. Recover a positive volume density.</li><li><b>Part (b), 3 points.</b> State the drift conductivity. Eliminate density. Reduce the mobility units.</li><li><b>Part (c), 3 points.</b> Reconstruct the signed Hall response. Reconstruct the conductivity. State the scope of the consistency test.</li><li><b>Part (d), 3 points.</b> Identify a multicarrier mechanism. Name a geometric error. Explain how to investigate the discrepancy.</li></ul><h4>Alternative approach</h4><p>Infer mobility from the weak-field Hall angle using <span class=\"fl-inline\">|\\tan\\theta_H|\\simeq\\mu|B|</span> under the same assumptions, then use conductivity for density.</p><h4>Common errors</h4><p>A vanishing Hall coefficient in a conducting sample can reflect cancellation between carrier types. The one-carrier inversion is then singular.</p>"
 },
 "FRQ-09": {
  "page": 27,
  "why": "<p><b>(a)</b> Put the p side on the left and the n side on the right. Holes diffuse right and electrons diffuse left down their density gradients. Near the junction this leaves uncovered negative acceptors on the p side and positive donors on the n side.</p><p><b>(b)</b> The electric field points left, from positive donors to negative acceptors. Holes drift left and electrons right. Both drifts oppose their respective diffusion. As the exposed charge builds, the opposing drift grows until detailed balance is reached.</p><p><b>(c)</b> At equilibrium the electrochemical potential is constant throughout. With conventional current signs, each species satisfies</p><span class=\"fl-display\">J_n=en\\mu_n E+eD_n\\frac{dn}{dx}=0,</span><span class=\"fl-display\">J_p=ep\\mu_p E-eD_p\\frac{dp}{dx}=0.</span><p>The two terms in a given row can be individually nonzero near the junction. The total terminal current is zero.</p><p><b>(d)</b> Illumination makes electron–hole pairs. The field collects electrons on the n side and holes on the p side. A short circuit holds the terminal voltage near zero while a photocurrent flows. An open circuit enforces zero terminal current, so the p side becomes positive until the opposing diode current balances the photocurrent.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the hole diffusion direction. Give the electron diffusion direction. Assign both fixed ion signs.</li><li><b>Part (b), 3 points.</b> Deduce the field from the ions. Give both drift directions. Explain how the restoring field builds.</li><li><b>Part (c), 3 points.</b> State the uniform electrochemical potential. Cancel drift and diffusion for each species. Give the net current.</li><li><b>Part (d), 3 points.</b> Assign the separated charges. Give the short-circuit response. Give the open-circuit balance and polarity.</li></ul><h4>Alternative approach</h4><p>Use the energy-band slopes to identify the field and carrier motion. A single flat equilibrium Fermi level gives the same contact condition.</p><h4>Common errors</h4><p>Zero terminal current does not imply a vanishing internal field. An illuminated open circuit can also have zero current with a nonzero terminal voltage.</p>"
 },
 "FRQ-10": {
  "page": 28,
  "why": "<p><b>(a)</b> Assume a uniform material with <span class=\"fl-inline\">N_A,N_D\\gg n_i</span> in the neutral regions. Then <span class=\"fl-inline\">n_n\\simeq N_D</span>, <span class=\"fl-inline\">p_p\\simeq N_A</span>, <span class=\"fl-inline\">n_p\\simeq n_i^2/N_A</span> and <span class=\"fl-inline\">p_n\\simeq n_i^2/N_D</span>. Thus</p><span class=\"fl-display\">\\frac{n_n}{n_p}=\\frac{p_p}{p_n}\\simeq\\frac{N_A N_D}{n_i^2}.</span><p><b>(b)</b> Define <span class=\"fl-inline\">V_{\\rm bi}=\\phi_n-\\phi_p&gt;0</span>. With a uniform equilibrium Fermi level the electron density is proportional to <span class=\"fl-inline\">\\exp(e\\phi/kT)</span>. Taking the logarithm of the bulk ratio gives</p><span class=\"fl-display\">V_{\\rm bi}\\simeq\\frac{kT}{e}\\ln\\frac{N_A N_D}{n_i^2}.</span><p>The two density products have the same units, and <span class=\"fl-inline\">kT/e</span> is a voltage.</p><p><b>(c)</b> At fixed <span class=\"fl-inline\">T</span>, multiplying either doping by <span class=\"fl-inline\">f</span> adds <span class=\"fl-inline\">(kT/e)\\ln f</span>. Multiplying <span class=\"fl-inline\">n_i</span> by <span class=\"fl-inline\">f</span> subtracts twice that amount. Since <span class=\"fl-inline\">n_i^2=N_cN_v e^{-E_g/(kT)}</span>,</p><span class=\"fl-display\">eV_{\\rm bi}\\simeq E_g+kT\\ln\\frac{N_A N_D}{N_cN_v}.</span><p>The correction is negative in the nondegenerate regime where the majority densities lie well below their effective densities of states.</p><p><b>(d)</b> A voltmeter compares the terminal electrochemical potentials. At thermal equilibrium the contact potentials compensate the internal junction drop around the measurement loop. There is no net electromotive force available to drive a load.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the majority densities. Obtain the minority densities. Form consistent electron and hole ratios.</li><li><b>Part (b), 3 points.</b> Use the Boltzmann dependence with the correct sign. Insert the density ratio. Check dimensions inside and outside the logarithm.</li><li><b>Part (c), 3 points.</b> Test the doping dependence. Test the intrinsic-density dependence. Compare the barrier with the gap and state the regime.</li><li><b>Part (d), 3 points.</b> Identify what the meter measures. Include the equilibrium contacts. Explain the absence of usable terminal voltage.</li></ul><h4>Alternative approach</h4><p>Integrate the electron zero-current drift–diffusion equation using <span class=\"fl-inline\">D_n/\\mu_n=kT/e</span>. The bulk endpoints give the same logarithm.</p><h4>Common errors</h4><p>The built-in voltage is an internal potential difference. Treating it as the open-circuit output of an unilluminated equilibrium diode omits the contacts.</p>"
 },
 "FRQ-11": {
  "page": 29,
  "why": "<p><b>(a)</b> Per unit area, the uncovered charges are <span class=\"fl-inline\">Q_p/S=-eN_Ax_p</span> and <span class=\"fl-inline\">Q_n/S=eN_Dx_n</span>. Vanishing field outside the two slabs requires their signed sum to be zero, so</p><span class=\"fl-display\">N_Ax_p=N_Dx_n.</span><p><b>(b)</b> Substitute <span class=\"fl-inline\">x_n=(N_A/N_D)x_p</span> into <span class=\"fl-inline\">W=x_p+x_n</span> to obtain</p><span class=\"fl-display\">x_p=W\\frac{N_D}{N_A+N_D},\\qquad x_n=W\\frac{N_A}{N_A+N_D}.</span><p>The two fractions sum to one.</p><p><b>(c)</b> Equal dopings give <span class=\"fl-inline\">x_p=x_n=W/2</span>. The ratio <span class=\"fl-inline\">x_p/x_n=N_D/N_A</span> exceeds one when <span class=\"fl-inline\">N_A&lt;N_D</span>. The lower charge density needs more distance to supply the same sheet charge. The argument reverses on interchanging the dopings.</p><p><b>(d)</b> For an abrupt junction with common permittivity <span class=\"fl-inline\">\\epsilon</span> and reverse voltage <span class=\"fl-inline\">V_R\\ge0</span>, integrating the triangular field gives</p><span class=\"fl-display\">W^2=\\frac{2\\epsilon}{e}\\left(\\frac1{N_A}+\\frac1{N_D}\\right)(V_{\\rm bi}+V_R).</span><p>Increasing reverse voltage widens the depletion zone. The differential capacitance <span class=\"fl-inline\">C_j=\\epsilon S/W</span> therefore falls. A plot of <span class=\"fl-inline\">1/C_j^2</span> against <span class=\"fl-inline\">V_R</span> should be linear in this approximation.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Integrate each signed density. Require zero net sheet charge. Relate the two widths.</li><li><b>Part (b), 3 points.</b> Use the total width. Solve for the p-side width. Solve for the n-side width.</li><li><b>Part (c), 3 points.</b> Verify the symmetric limit. Compute the width ratio. Interpret the larger width.</li><li><b>Part (d), 3 points.</b> Add reverse voltage to the barrier. Predict widening. Predict decreasing capacitance.</li></ul><h4>Alternative approach</h4><p>Locate the field maximum at the junction and equate the peak magnitudes obtained from either edge. Their ratio gives the width partition.</p><h4>Common errors</h4><p>Each width is inversely proportional to its own dopant density for a given sheet charge. The opposite side's density therefore appears in its fraction of the total width.</p>"
 },
 "FRQ-12": {
  "page": 30,
  "why": "<p><b>(a)</b> Place the junction at zero with the p slab <span class=\"fl-inline\">-x_p&lt;x&lt;0</span> and n slab <span class=\"fl-inline\">0&lt;x&lt;x_n</span>. With common permittivity <span class=\"fl-inline\">\\epsilon</span> and <span class=\"fl-inline\">E=-d\\phi/dx</span>, Poisson's equation <span class=\"fl-inline\">\\phi''=-\\rho/\\epsilon</span> gives</p><span class=\"fl-display\">\\phi_p''=eN_A/\\epsilon,\\quad \\phi_n''=-eN_D/\\epsilon.</span><p><b>(b)</b> Integrate <span class=\"fl-inline\">dE/dx=\\rho/\\epsilon</span> from each outer edge, setting the field there to zero. In the respective slabs,</p><span class=\"fl-display\">E_p(x)=-\\frac{eN_A}{\\epsilon}(x+x_p),</span><span class=\"fl-display\">E_n(x)=\\frac{eN_D}{\\epsilon}(x-x_n).</span><p>Both fields point toward the p side. Without a sheet charge at zero, continuity requires <span class=\"fl-inline\">N_Ax_p=N_Dx_n</span>.</p><p><b>(c)</b> Integrating the negative field gives a positive potential rise from p to n. The two triangular areas give</p><span class=\"fl-display\">V=\\frac{e}{2\\epsilon}(N_Ax_p^2+N_Dx_n^2)</span><span class=\"fl-display\">=\\tfrac12|E(0)|(x_p+x_n).</span><p>The integrated charge vanishes by the width relation. Multiplying field by length gives volts. At equilibrium <span class=\"fl-inline\">V=V_{\\rm bi}</span> and under reverse bias <span class=\"fl-inline\">V=V_{\\rm bi}+V_R</span>.</p><p><b>(d)</b> With graded charge the local slope is <span class=\"fl-inline\">\\rho(x)/\\epsilon</span>. For example, if <span class=\"fl-inline\">\\rho(x)=ax</span> on <span class=\"fl-inline\">[-d,d]</span>, integration with zero edge fields gives <span class=\"fl-inline\">E(x)=a(x^2-d^2)/(2\\epsilon)</span>. The field is parabolic and the potential cubic instead of piecewise quadratic.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Declare the coordinate regions. Give the potential equation. Assign the two charge signs.</li><li><b>Part (b), 3 points.</b> Set the outer boundary values. Derive both linear fields. Check the interface value.</li><li><b>Part (c), 3 points.</b> Integrate with the potential sign. Verify the area using the shared peak. Check charge balance and voltage.</li><li><b>Part (d), 3 points.</b> Relate field slope to local charge. Describe the loss of straight sides. Give a consistent graded profile or integral.</li></ul><h4>Alternative approach</h4><p>Integrate Poisson's equation twice on each side, requiring continuous potential and field at the interface. An arbitrary overall potential constant cancels in the drop.</p><h4>Common errors</h4><p>The field is negative in this orientation while the potential rises from left to right. Omitting the minus sign in the voltage integral reverses that rise.</p>"
 },
 "FRQ-13": {
  "page": 31,
  "why": "<p><b>(a)</b> Define <span class=\"fl-inline\">V</span> as the p-terminal voltage relative to the n terminal, positive in forward bias. The barrier energy decreases by <span class=\"fl-inline\">eV</span>. With <span class=\"fl-inline\">V_T=kT/e</span> and ideal low injection, the minority edge densities become</p><span class=\"fl-display\">n_p(0)=n_{p0}e^{V/V_T},\\quad p_n(0)=p_{n0}e^{V/V_T},</span><p>where each zero denotes the appropriate neutral-region edge.</p><p><b>(b)</b> Excess edge densities are proportional to <span class=\"fl-inline\">e^{V/V_T}-1</span>. For long neutral regions the diffusion currents add, giving</p><span class=\"fl-display\">I_s=eS\\left(\\frac{D_n n_{p0}}{L_n}+\\frac{D_p p_{n0}}{L_p}\\right),</span><span class=\"fl-display\">I=I_s(e^{V/V_T}-1).</span><p>Here <span class=\"fl-inline\">S</span> is area and <span class=\"fl-inline\">L_n,L_p</span> are minority diffusion lengths. The subtraction accounts for equilibrium counterflow.</p><p><b>(c)</b> At <span class=\"fl-inline\">V=0</span> the current vanishes. For <span class=\"fl-inline\">V\\gg V_T</span>, <span class=\"fl-inline\">I\\simeq I_s e^{V/V_T}</span> while the model remains valid. Differentiating gives <span class=\"fl-inline\">dI/dV=(I_s/V_T)e^{V/V_T}&gt;0</span>.</p><p><b>(d)</b> In the diffusion regime the slope of <span class=\"fl-inline\">\\ln I</span> versus <span class=\"fl-inline\">V</span> approaches <span class=\"fl-inline\">1/V_T</span>. Depletion-region recombination at low bias or high-level injection at large bias can give a slope near <span class=\"fl-inline\">1/(2V_T)</span>. Series resistance consumes <span class=\"fl-inline\">IR_s</span> of terminal voltage and bends the high-current trace toward a smaller slope.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Set the terminal convention. Lower the energy barrier. Give both minority concentration factors.</li><li><b>Part (b), 3 points.</b> Subtract the equilibrium densities. Combine the two diffusion terms. Obtain the full diode law.</li><li><b>Part (c), 3 points.</b> Test zero bias. Take the exponential regime. Check the conductance sign.</li><li><b>Part (d), 3 points.</b> State the ideal semilog slope. Describe a recombination or injection effect. Explain the series resistance effect.</li></ul><h4>Alternative approach</h4><p>Obtain the exponential factor from the ratio of forward and reverse carrier fluxes. Their equality at zero bias fixes the subtraction.</p><h4>Common errors</h4><p>Dropping the equilibrium term before checking zero bias produces a spurious forward current. A logarithmic plot cannot include the origin itself.</p>"
 },
 "FRQ-14": {
  "page": 32,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">V=V_p-V_n&lt;0</span>, <span class=\"fl-inline\">V_T=kT/e</span> and <span class=\"fl-inline\">u=-V/V_T\\gg1</span>. Below breakdown the ideal law becomes</p><span class=\"fl-display\">I=I_s(e^{-u}-1).</span><p>Only the first term is exponentially suppressed by a larger barrier.</p><p><b>(b)</b> Dropping the small <span class=\"fl-inline\">I_s e^{-u}</span> gives <span class=\"fl-inline\">I\\simeq-I_s</span>. Thermally supplied minority electrons from the p side and minority holes from the n side diffuse to the depletion edges and are swept across. Their supply limits the reverse current.</p><p><b>(c)</b> Near zero bias retain the exponential and expand it. Then <span class=\"fl-inline\">I\\simeq I_s V/V_T\\to0</span> continuously. At <span class=\"fl-inline\">V=-5V_T</span> the exact current is about <span class=\"fl-inline\">-0.9933I_s</span>. Reverse saturation means small voltage dependence at finite current.</p><p><b>(d)</b> In avalanche, energetic carriers create additional pairs by impact ionization. In tunneling breakdown a narrow barrier permits interband tunneling. Both add field-dependent carrier transfer beyond the fixed thermal supply, so the ideal saturation law no longer applies.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Declare the voltage sign. Express the magnitude in thermal units. Substitute into the ideal law.</li><li><b>Part (b), 3 points.</b> Derive the signed limit. Identify both minority populations. Explain why supply controls the magnitude.</li><li><b>Part (c), 3 points.</b> Recover the near-zero behavior. Check continuity. Distinguish saturation from zero current.</li><li><b>Part (d), 3 points.</b> Explain avalanche multiplication. Explain tunneling. Identify the violated current-supply assumption.</li></ul><h4>Alternative approach</h4><p>Compare the deviation from saturation directly through <span class=\"fl-inline\">(I+I_s)/I_s=e^{V/V_T}</span>. It falls by a factor of <span class=\"fl-inline\">e</span> per additional thermal voltage of reverse bias.</p><h4>Common errors</h4><p>Extending the constant reverse approximation to <span class=\"fl-inline\">V=0</span> gives a discontinuity. Extending it into breakdown misses the new conduction mechanism.</p>"
 },
 "FRQ-15": {
  "page": 33,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">V_T=kT/e</span>, differentiate <span class=\"fl-inline\">I=I_s(e^{V/V_T}-1)</span> at the chosen operating point,</p><span class=\"fl-display\">g_d=\\frac{I_s}{V_T}e^{V_Q/V_T}=\\frac{I_Q+I_s}{V_T}.</span><p>This is the slope of the current curve with units of siemens.</p><p><b>(b)</b> The incremental resistance is the reciprocal slope,</p><span class=\"fl-display\">r_d=\\frac{V_T}{I_Q+I_s}\\simeq\\frac{kT}{eI_Q}</span><p>when <span class=\"fl-inline\">I_Q\\gg I_s</span>. Doubling the large forward current approximately halves this resistance at fixed temperature.</p><p><b>(c)</b> The secant <span class=\"fl-inline\">V_Q/I_Q</span> connects the origin to the operating point. The tangent predicts <span class=\"fl-inline\">\\delta I\\simeq g_d\\delta V</span>. Expanding the exponential, the quadratic correction relative to the linear change has magnitude <span class=\"fl-inline\">|\\delta V|/(2V_T)</span>, so require <span class=\"fl-inline\">|\\delta V|\\ll V_T</span>.</p><p><b>(d)</b> At low frequency the measured resistance tends to <span class=\"fl-inline\">R_s+r_d</span>. A simple model with total incremental junction capacitance <span class=\"fl-inline\">C</span> gives</p><span class=\"fl-display\">Z(\\omega)=R_s+\\frac{r_d}{1+i\\omega r_d C}.</span><p>The capacitive response matters near <span class=\"fl-inline\">\\omega r_d C\\sim1</span>. If a transit time <span class=\"fl-inline\">\\tau</span> gives <span class=\"fl-inline\">\\omega\\tau\\sim1</span>, charge transport itself can lag and this simple model can fail.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Differentiate the exponential. Evaluate at the bias. Express conductance in terms of bias current.</li><li><b>Part (b), 3 points.</b> Invert the conductance. State the strong-forward condition. Obtain the inverse-current law.</li><li><b>Part (c), 3 points.</b> Distinguish secant and tangent. Use the linearized current. Set the scale for small perturbations.</li><li><b>Part (d), 3 points.</b> Add the series term. Identify a capacitive timescale. Identify the transit-time limitation.</li></ul><h4>Alternative approach</h4><p>Apply a small sinusoidal voltage and measure the in-phase current. A bias sweep separates a nearly constant series resistance from the falling junction resistance.</p><h4>Common errors</h4><p>The perturbation must be small on the thermal voltage scale. Comparing it only with the dc bias can admit a strongly nonlinear response.</p>"
 },
 "FRQ-16": {
  "page": 33,
  "why": "<p><b>(a)</b> Count forward diode current as positive into the p terminal. In an ideal illuminated junction at fixed temperature the generated current opposes it,</p><span class=\"fl-display\">I=I_s(e^{V/V_T}-1)-I_{\\rm ph},</span><p>where <span class=\"fl-inline\">V_T=kT/e</span> and <span class=\"fl-inline\">I_{\\rm ph}\\ge0</span>.</p><p><b>(b)</b> A short circuit enforces <span class=\"fl-inline\">V=0</span> and gives <span class=\"fl-inline\">I_{\\rm sc}=-I_{\\rm ph}</span>. An open circuit enforces <span class=\"fl-inline\">I=0</span>, so <span class=\"fl-inline\">e^{V_{\\rm oc}/V_T}=1+I_{\\rm ph}/I_s</span> and</p><span class=\"fl-display\">V_{\\rm oc}=V_T\\ln(1+I_{\\rm ph}/I_s).</span><p><b>(c)</b> At fixed spectrum and collection efficiency <span class=\"fl-inline\">I_{\\rm ph}</span> scales with optical power. Thus <span class=\"fl-inline\">|I_{\\rm sc}|</span> is linear in power, while <span class=\"fl-inline\">V_{\\rm oc}</span> grows logarithmically for <span class=\"fl-inline\">I_{\\rm ph}\\gg I_s</span>. The absorbed photons supply energy. In the generating region <span class=\"fl-inline\">V&gt;0</span> and <span class=\"fl-inline\">I&lt;0</span>, so delivered power is <span class=\"fl-inline\">-VI</span>.</p><p><b>(d)</b> Set <span class=\"fl-inline\">V_j=V-IR_s</span> with the stated inward current sign. A shunt adds <span class=\"fl-inline\">V_j/R_{\\rm sh}</span> to the diode current. During generation, series resistance lowers terminal voltage at finite output, while a low shunt resistance diverts photocurrent. Both reduce the available maximum power and generally the fill factor <span class=\"fl-inline\">P_{\\max}/(|I_{\\rm sc}|V_{\\rm oc})</span>. Extra recombination can increase the dark current and lower <span class=\"fl-inline\">V_{\\rm oc}</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Set the current convention. Include the dark diode law. Subtract the light-generated current.</li><li><b>Part (b), 3 points.</b> Apply the short-circuit condition. Set the two currents equal at open circuit. Solve for the voltage.</li><li><b>Part (c), 3 points.</b> Give the short-circuit scaling. Identify the logarithmic voltage regime. Identify the source of delivered energy.</li><li><b>Part (d), 3 points.</b> Explain series voltage loss. Explain the shunt path. Connect recombination to the terminal curve.</li></ul><h4>Alternative approach</h4><p>Plot the dark curve shifted downward by the photocurrent. Its two intercepts give the ideal short-circuit current and open-circuit voltage.</p><h4>Common errors</h4><p>Switching to an outward load-current convention changes the reported current signs. At either intercept the delivered power is zero.</p>"
 },
 "FRQ-17": {
  "page": 34,
  "why": "<p><b>(a)</b> For a pnp device the p emitter and p collector have majority holes, and the thin n base has majority electrons. In forward-active operation <span class=\"fl-inline\">V_E&gt;V_B&gt;V_C</span>. Thus the emitter–base junction is forward biased and the collector–base junction is reverse biased.</p><p><b>(b)</b> Holes injected from the emitter become minority carriers in the base. They diffuse toward the collector. Some recombine with base electrons, which the base contact replenishes. The collector depletion field sweeps the surviving holes into the p collector. With negligible back injection the collected fraction is close to one for a thin base and long lifetime.</p><p><b>(c)</b> Let <span class=\"fl-inline\">I_E</span> enter the pnp emitter and take <span class=\"fl-inline\">I_C,I_B</span> as outward current magnitudes. With leakage neglected define <span class=\"fl-inline\">\\alpha</span> as the collected fraction of emitter current. Steady charge balance gives</p><span class=\"fl-display\">I_C=\\alpha I_E,\\quad I_E=I_C+I_B,</span><span class=\"fl-display\">I_B=(1-\\alpha)I_E.</span><p>Thus <span class=\"fl-inline\">1-\\alpha</span> measures the base fraction, including any emitter injection inefficiency as well as recombination.</p><p><b>(d)</b> In an npn device the emitter and collector are n type, the base p type, and <span class=\"fl-inline\">V_C&gt;V_B&gt;V_E</span>. Electrons travel from emitter through base to collector. The conventional terminal currents reverse compared with pnp operation, and the magnitude relation stays the same.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Label the three regions. Assign their majority carriers. Give both bias directions.</li><li><b>Part (b), 3 points.</b> Follow minority-hole diffusion. Account for base recombination. Explain field-assisted collection.</li><li><b>Part (c), 3 points.</b> Define the collector fraction. Enforce current balance. Interpret the base fraction.</li><li><b>Part (d), 3 points.</b> Reverse the dopings and voltages. Trace the injected electrons. Reverse conventional currents consistently.</li></ul><h4>Alternative approach</h4><p>Start from the flux of injected holes and multiply by the survival probability and the carrier charge. Include the fraction of emitter current due to hole injection if it differs from unity.</p><h4>Common errors</h4><p>The emitter injects majority carriers that become minority carriers in the base. The reverse-biased collector field collects them after diffusion through the neutral base.</p>"
 },
 "FRQ-18": {
  "page": 35,
  "why": "<p><b>(a)</b> Since <span class=\"fl-inline\">I_C=\\alpha I_E</span> and <span class=\"fl-inline\">I_B=I_E-I_C</span>, the base current is <span class=\"fl-inline\">(1-\\alpha)I_E</span>. Divide both currents by <span class=\"fl-inline\">I_E</span> to obtain</p><span class=\"fl-display\">\\beta=\\frac{I_C}{I_B}=\\frac{\\alpha}{1-\\alpha}.</span><p><b>(b)</b> Rearranging gives <span class=\"fl-inline\">\\beta(1-\\alpha)=\\alpha</span>, hence</p><span class=\"fl-display\">\\alpha=\\frac{\\beta}{1+\\beta}=\\frac{99}{100}=0.99.</span><p>For every 100 units of emitter current, 99 reach the collector and one leaves through the base in the magnitude convention.</p><p><b>(c)</b> For positive emitter current in the ideal model, <span class=\"fl-inline\">0\\le\\alpha&lt;1</span> gives <span class=\"fl-inline\">0\\le\\beta&lt;\\infty</span>. The derivative <span class=\"fl-inline\">d\\beta/d\\alpha=1/(1-\\alpha)^2</span> grows rapidly. Decreasing <span class=\"fl-inline\">\\alpha</span> from <span class=\"fl-inline\">0.99</span> to <span class=\"fl-inline\">0.98</span> drops <span class=\"fl-inline\">\\beta</span> from <span class=\"fl-inline\">99</span> to <span class=\"fl-inline\">49</span>, a reduction of about half.</p><p><b>(d)</b> If <span class=\"fl-inline\">I_C=\\alpha_0 I_E+I_L</span>, the transport coefficient <span class=\"fl-inline\">\\alpha_0</span> differs from the measured ratio <span class=\"fl-inline\">\\alpha_m=I_C/I_E=\\alpha_0+I_L/I_E</span>. The simultaneous readings still obey <span class=\"fl-inline\">\\beta_m=\\alpha_m/(1-\\alpha_m)</span> by current balance wherever the ratios exist. Mixing a leakage-corrected coefficient with a raw ratio or reversing one meter sign can create an apparent discrepancy.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write current conservation. Express the base current. Form the ratio.</li><li><b>Part (b), 3 points.</b> Rearrange the gain equation. Solve for <span class=\"fl-inline\">\\alpha</span>. Evaluate the supplied gain.</li><li><b>Part (c), 3 points.</b> Give the allowed ranges. Quantify sensitivity near one. Show the effect with a finite change.</li><li><b>Part (d), 3 points.</b> Add a leakage term or reverse a reference. Separate transport gain from terminal ratio. Preserve the identity for consistently defined readings.</li></ul><h4>Alternative approach</h4><p>Set the base current to one convenient unit. Then the collector current is <span class=\"fl-inline\">\\beta</span> units and the emitter current is <span class=\"fl-inline\">1+\\beta</span> units.</p><h4>Common errors</h4><p>Leakage can alter the measured gain. It does not invalidate an algebraic identity obtained from the same three steady terminal currents.</p>"
 },
 "FRQ-19": {
  "page": 36,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">W</span> be the neutral-base width and <span class=\"fl-inline\">L=\\sqrt{D\\tau}</span> the minority diffusion length. In a uniform field-free base with efficient collection, the excess density <span class=\"fl-inline\">u</span> satisfies <span class=\"fl-inline\">u''=u/L^2</span> and <span class=\"fl-inline\">u(W)=0</span>, giving</p><span class=\"fl-display\">u(x)=u(0)\\frac{\\sinh[(W-x)/L]}{\\sinh(W/L)}.</span><p>The ratio of outgoing to incoming diffusion flux is <span class=\"fl-inline\">u'(W)/u'(0)=1/\\cosh(W/L)</span>. It tends to one for a thin base.</p><p><b>(b)</b> Increasing <span class=\"fl-inline\">W/L</span> lowers the transport fraction. At fixed emitter current and injection efficiency the collector receives less current. More carriers recombine and the base supplies more current, consistent with <span class=\"fl-inline\">I_B=I_E-I_C</span>.</p><p><b>(c)</b> For constant injection efficiency the gain <span class=\"fl-inline\">\\alpha</span> falls with the transport fraction. Since <span class=\"fl-inline\">\\beta=\\alpha/(1-\\alpha)</span>, a small change obeys</p><span class=\"fl-display\">\\frac{\\delta\\beta}{\\beta}\\simeq\\frac{1}{1-\\alpha}\\frac{\\delta\\alpha}{\\alpha}.</span><p>At <span class=\"fl-inline\">\\alpha=0.98</span> the fractional sensitivity factor is 50 for sufficiently small changes.</p><p><b>(d)</b> A very thin base is sensitive to collector voltage because depletion encroachment changes its neutral width. If the two depletion regions meet, punch-through undermines base control. At high frequency carrier transit, junction capacitance and stored charge also limit performance even when recombination is small.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Compare width and diffusion length. Explain survival using diffusion and recombination. Connect survival to the collected fraction.</li><li><b>Part (b), 3 points.</b> Predict the change in collector fraction. Relate it to recombination. Account for base current.</li><li><b>Part (c), 3 points.</b> Connect transport to <span class=\"fl-inline\">\\alpha</span>. Relate the changes in the two gains. Show amplification near unity.</li><li><b>Part (d), 3 points.</b> Identify base-width modulation. Describe punch-through. Explain a dynamic limit.</li></ul><h4>Alternative approach</h4><p>For <span class=\"fl-inline\">W\\ll L</span> expand the transport fraction as <span class=\"fl-inline\">1-W^2/(2L^2)</span>. The leading lost fraction is of the order of diffusion time divided by lifetime.</p><h4>Common errors</h4><p>The survival calculation gives the base transport factor. Multiplying by emitter injection efficiency is necessary to predict the full common-base gain when back injection matters.</p>"
 },
 "FRQ-20": {
  "page": 37,
  "why": "<p><b>(a)</b> In each pair list emitter–base bias first and collector–base bias second. Cutoff has reverse or negligible injection bias at both junctions. Forward active has forward then reverse. Saturation has forward then forward. Reverse active has reverse then forward.</p><p><b>(b)</b> Forward bias injects minority carriers into the base. Reverse bias at the collector sweeps surviving carriers out while keeping its own injection small. With a stable collected fraction and negligible leakage, <span class=\"fl-inline\">I_C\\simeq\\alpha I_E</span> yields <span class=\"fl-inline\">I_C\\simeq\\beta I_B</span> over the active range.</p><p><b>(c)</b> Both forward-biased junctions inject into the base. In a typical saturated switch the external supply and load limit collector current. Increasing base current then mainly increases stored minority charge and lowers <span class=\"fl-inline\">I_C/I_B</span>. The emitter current still balances the collector and base currents with a consistent terminal convention.</p><p><b>(d)</b> Compare turn-off after two drive pulses at the same load, one just active and one overdriven. Excess saturation charge can sustain collector current for a storage interval after the drive reverses. Reverse-active operation uses the original collector as the emitter. Its different doping and geometry generally make injection less efficient.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify cutoff and saturation. Identify forward active. Identify reverse active in the same order.</li><li><b>Part (b), 3 points.</b> Identify the injecting junction. Explain efficient collection. State the assumptions for approximately fixed gain.</li><li><b>Part (c), 3 points.</b> Identify injection at both ends. Explain the load-limited collector current. Predict stored charge and reduced gain.</li><li><b>Part (d), 3 points.</b> Design a turn-off comparison. Identify the storage delay. Relate reverse gain to structural asymmetry.</li></ul><h4>Alternative approach</h4><p>Measure both junction voltages while stepping the drive. Compare the onset of forward collector–base bias with changes in collector response and turn-off delay.</p><h4>Common errors</h4><p>A reverse-biased emitter junction alone does not establish cutoff. A forward-biased collector junction can put the device in reverse-active operation.</p>"
 }
});
