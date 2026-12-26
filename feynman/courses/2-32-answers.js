Feynman.add('2-32', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>In <span class=\"fl-inline\">\\ddot x+\\gamma\\dot x+\\omega_0^2x=qE_{\\rm loc}/m</span>, a time derivative of <span class=\"fl-inline\">e^{-i\\omega t}</span> brings down <span class=\"fl-inline\">-i\\omega</span>. Damping therefore contributes <span class=\"fl-inline\">-i\\gamma\\omega</span> alongside the real part <span class=\"fl-inline\">\\omega_0^2-\\omega^2</span>.</p>",
  "other": {
   "A": "<p>The positive imaginary sign comes from differentiating <span class=\"fl-inline\">e^{+i\\omega t}</span>. Here the exponent has the opposite sign.</p>",
   "C": "<p>The ratio <span class=\"fl-inline\">\\gamma/\\omega</span> is dimensionless. Each term in the unscaled oscillator denominator must have units of frequency squared.</p>",
   "D": "<p>The drag force remains proportional to the velocity during steady oscillations. It contributes at every nonzero driving frequency for <span class=\"fl-inline\">\\gamma&gt;0</span>.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>The field exerts force <span class=\"fl-inline\">q\\mathbf E_{\\rm loc}</span> and the dipole is <span class=\"fl-inline\">\\mathbf p=q\\mathbf x</span>. The first relation supplies a charge factor in the displacement. The second supplies another factor in the dipole. For example, at zero frequency a spring of stiffness <span class=\"fl-inline\">k</span> gives</p><span class=\"fl-display\">x=\\frac{qE_{\\rm loc}}{k},\\qquad p=\\frac{q^2 E_{\\rm loc}}{k}.</span><p>At nonzero frequency the spring stiffness is replaced by a complex dynamic stiffness. The same two charge factors remain.</p>",
  "other": {
   "A": "<p>An electron has negative charge. Reversing the charge reverses the driving force, and the dipole definition supplies a second sign reversal.</p>",
   "B": "<p>The same squared charge occurs for a lossless oscillator. Linear drag changes the denominator of the response.</p>",
   "C": "<p>The displacement and induced dipole are each linear in the applied field. Squaring the field would predict no reversal when the drive reverses.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>A complex response separates the dipole component in phase with the field from the component in quadrature. With <span class=\"fl-inline\">e^{-i\\omega t}</span> the cycle-averaged work rate on one dipole is <span class=\"fl-inline\">\\omega\\epsilon_0\\,\\operatorname{Im}\\alpha\\,|E_{\\rm loc}|^2/2</span>. This is positive for passive absorption.</p>",
  "other": {
   "B": "<p>The charge is real. Complex amplitudes describe the relative timing of two real oscillations.</p>",
   "C": "<p>An isotropic sample can absorb energy even when its polarizability is the same in every direction.</p>",
   "D": "<p>The work done on the oscillator supplies the dissipated heat. Including that energy restores the full balance.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>A dipole distribution that points outward through a closed surface exposes more positive ends outside the enclosed region. The bound charge inside is <span class=\"fl-inline\">-\\oint\\mathbf P\\cdot d\\mathbf A</span>. The divergence theorem yields <span class=\"fl-inline\">\\rho_b=-\\nabla\\cdot\\mathbf P</span> in the bulk.</p>",
  "other": {
   "A": "<p>Curl measures circulation and produces a vector. Enclosed bound charge comes from the outward flux of polarization.</p>",
   "B": "<p>A time derivative of polarization gives a current per area. Bound charge density is a scalar per volume.</p>",
   "D": "<p>Squaring the polarization would make opposite polarization patterns carry the same charge. Their bound charges have opposite signs.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 5,
  "why": "<p>A change of bound charge in any small volume must match the net outgoing polarization current. Their local sum is</p><span class=\"fl-display\">\\partial_t\\rho_b+\\nabla\\cdot\\mathbf J_b=-\\partial_t\\nabla\\cdot\\mathbf P+\\nabla\\cdot\\partial_t\\mathbf P=0 .</span>",
  "other": {
   "A": "<p>A nonuniform polarization can leave unequal amounts of positive and negative bound charge in a small volume.</p>",
   "C": "<p>A varying divergence of polarization implies a nonzero divergence of polarization current. This exactly balances the changing charge density.</p>",
   "D": "<p>Binding charges restricts how they move. The net charge in a volume still changes by current crossing its boundary.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 5,
  "why": "<p>In SI, Gauss's law for the electric field reads <span class=\"fl-inline\">\\epsilon_0\\nabla\\cdot\\mathbf E=\\rho_f-\\nabla\\cdot\\mathbf P</span>. Moving the polarization term to the left combines the two fields under one divergence. The vector is <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P</span>.</p>",
  "other": {
   "A": "<p>The two terms have different SI units before multiplying <span class=\"fl-inline\">\\mathbf E</span> by <span class=\"fl-inline\">\\epsilon_0</span>. The sign follows from moving the bound charge to the field side.</p>",
   "B": "<p>This has magnetic field strength units. The displacement field collects the electric and polarization terms in Gauss's law.</p>",
   "D": "<p>The force on a single charge uses its local electric field and charge. Displacement describes a macroscopic field with charge per area units.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 6,
  "why": "<p>A uniformly polarized sphere contributes an internal field <span class=\"fl-inline\">-\\mathbf P/(3\\epsilon_0)</span>. Carving out a spherical cavity removes this contribution. With the near-neighbor sum cancelling by symmetry, the field at the center is <span class=\"fl-inline\">\\mathbf E+\\mathbf P/(3\\epsilon_0)</span>.</p>",
  "other": {
   "A": "<p>Removing a uniformly polarized sphere removes its opposing field, so the correction adds to the bulk field. Converting polarization to field also requires division by <span class=\"fl-inline\">\\epsilon_0</span>.</p>",
   "B": "<p>Cubic symmetry can cancel the discrete contribution inside the sphere. The applied and cavity fields can both remain.</p>",
   "C": "<p>The local force on a stationary charge depends on an electric field. Magnetic induction has different units and a different force law.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 6,
  "why": "<p>Let <span class=\"fl-inline\">\\mathbf p=\\epsilon_0\\alpha\\mathbf E_{\\rm loc}</span>, so <span class=\"fl-inline\">\\alpha</span> is a volume. Substitution into <span class=\"fl-inline\">\\mathbf P=N\\mathbf p</span> puts a term <span class=\"fl-inline\">N\\alpha\\mathbf P/3</span> on the right. Move it to the left and divide by the macroscopic field.</p><span class=\"fl-display\">\\chi=\\frac{N\\alpha}{1-N\\alpha/3}</span>",
  "other": {
   "A": "<p>The unknown polarization occurs on both sides. After collecting terms the coefficient <span class=\"fl-inline\">1-N\\alpha/3</span> divides the driving term.</p>",
   "B": "<p>In the dilute limit this expression diverges even as the number of dipoles tends to zero. The susceptibility must vanish in that limit.</p>",
   "C": "<p>The density is an inverse volume and the stated polarizability is a volume. Their product can be a dimensionless susceptibility, their sum cannot.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>The transverse wave equation gives <span class=\"fl-inline\">k^2=\\omega^2\\mu_0\\epsilon_0\\epsilon_r</span> in a uniform nonmagnetic material. With <span class=\"fl-inline\">k=\\widetilde n\\omega/c</span> and <span class=\"fl-inline\">c^{-2}=\\mu_0\\epsilon_0</span>, this becomes <span class=\"fl-inline\">\\widetilde n^2=\\epsilon_r</span>. Loss can make both sides complex.</p>",
  "other": {
   "A": "<p>The wave equation is quadratic in the wave number and linear in permittivity. For <span class=\"fl-inline\">\\epsilon_r=4</span> the usual positive index is 2.</p>",
   "C": "<p>An inverse relation would predict an index below one for every transparent dielectric with <span class=\"fl-inline\">\\epsilon_r&gt;1</span>. Substitution in the wave equation rules that out.</p>",
   "D": "<p>Both quantities enter the same plane-wave dispersion relation. Loss makes their values complex without removing the relation.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 7,
  "why": "<p>Put <span class=\"fl-inline\">x=N\\alpha/3</span>. Lorentz self-consistency gives <span class=\"fl-inline\">\\chi=3x/(1-x)</span> and <span class=\"fl-inline\">\\widetilde n^2=1+\\chi</span>. Solving for <span class=\"fl-inline\">x</span> gives</p><span class=\"fl-display\">\\frac{\\widetilde n^2-1}{\\widetilde n^2+2}=\\frac{N\\alpha}{3}.</span>",
  "other": {
   "A": "<p>At zero density the propagating vacuum branch has index one. A term proportional to density alone would give zero.</p>",
   "C": "<p>A ratio linear in the index resembles a normal-incidence reflection coefficient. Here the local field couples to susceptibility, which depends on the squared index.</p>",
   "D": "<p>Near zero density the squared index approaches one with a first correction <span class=\"fl-inline\">+N\\alpha</span>. A purely negative density term misses both contributions.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 8,
  "why": "<p>Substitute <span class=\"fl-inline\">k=(n+i\\kappa)\\omega/c</span> into the spatial factor. Multiplication of <span class=\"fl-inline\">i</span> by <span class=\"fl-inline\">i\\kappa</span> gives <span class=\"fl-inline\">-\\kappa</span>. Thus a nonnegative imaginary part gives a non-growing field into <span class=\"fl-inline\">+z</span>, with strictly positive <span class=\"fl-inline\">\\kappa</span> required for decay.</p>",
  "other": {
   "B": "<p>With positive <span class=\"fl-inline\">\\kappa</span> the spatial exponential would include <span class=\"fl-inline\">e^{+\\kappa\\omega z/c}</span>, giving growth into the passive material.</p>",
   "C": "<p>A purely imaginary index leaves out the propagating phase of an ordinary transparent wave and does not represent a general complex index.</p>",
   "D": "<p>The real part sets phase advance. Decay follows from the imaginary part in the exponential and can occur for positive real index.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 8,
  "why": "<p>At fixed frequency in a uniform medium the mean flux carried by one traveling wave scales as the squared field amplitude. The amplitude decays as <span class=\"fl-inline\">e^{-\\kappa\\omega z/c}</span>, so intensity has twice that exponent. The coefficient has units of inverse length.</p>",
  "other": {
   "A": "<p>The ratio <span class=\"fl-inline\">c/\\omega</span> has dimensions of length. An exponential decay coefficient multiplying <span class=\"fl-inline\">z</span> must have inverse length units.</p>",
   "B": "<p>Squaring the field magnitude doubles the exponent. Halving the amplitude decay rate goes in the wrong direction.</p>",
   "D": "<p>The real index is dimensionless and can be nonzero in a transparent medium. The loss coefficient vanishes there.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 9,
  "why": "<p>Expanding the complex square gives <span class=\"fl-inline\">(n+i\\kappa)^2=n^2-\\kappa^2+2in\\kappa</span>. The imaginary part is the real coefficient of <span class=\"fl-inline\">i</span>, namely <span class=\"fl-inline\">2n\\kappa</span>. The two equal cross terms account for the factor of two.</p>",
  "other": {
   "A": "<p>This is the real part of the square. The imaginary part comes entirely from the cross terms.</p>",
   "B": "<p>Squaring the index forms products of its components. This sum would give nonzero absorption even with <span class=\"fl-inline\">\\kappa=0</span> and real positive <span class=\"fl-inline\">n</span>.</p>",
   "C": "<p>This is the negative of the real part. The two terms quadratic in a single component contain no factor of <span class=\"fl-inline\">i</span> after simplification.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 9,
  "why": "<p>In the simple model the species see a common local field and retain their individual molecular responses. Adding their dipoles per volume gives <span class=\"fl-inline\">\\mathbf P=\\epsilon_0(\\sum_sN_s\\alpha_s)\\mathbf E_{\\rm loc}</span>. Self-consistency with the macroscopic field is applied after this sum.</p>",
  "other": {
   "A": "<p>An index includes the vacuum contribution and a nonlinear dependence on polarization. Adding two pure indices would even count the vacuum term twice.</p>",
   "B": "<p>Phase velocity is obtained from the wave number of the combined medium. Individual dipoles contribute polarization at a common field.</p>",
   "D": "<p>A penetration length is the reciprocal of a decay rate. It can become infinite in a transparent constituent without making the mixture transparent.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 10,
  "why": "<p>The mixture law assumes that each component retains a definite molecular polarizability and shares the same local-field prescription. Reactions can form different species. Solvation or alignment can also change the response of molecules that retain their chemical identities.</p>",
  "other": {
   "B": "<p>Maxwell's equations accommodate a total polarization from many species. A separate constitutive model is needed to predict its value.</p>",
   "C": "<p>The number of molecules of each species per volume is well defined. The difficulty is determining which species and responses survive mixing.</p>",
   "D": "<p>Polarizable molecules continue to respond to the local field after mixing. The size and phase of their response can change.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 10,
  "why": "<p>In steady field the Drude drag <span class=\"fl-inline\">m\\mathbf v_d/\\tau</span> balances <span class=\"fl-inline\">q\\mathbf E</span>. Then <span class=\"fl-inline\">\\mathbf J=Nq\\mathbf v_d=(Nq^2\\tau/m)\\mathbf E</span>. For electrons <span class=\"fl-inline\">q^2=e^2</span>. Longer momentum relaxation times permit larger drift.</p>",
  "other": {
   "B": "<p>This is the reciprocal of conductivity, the Drude resistivity. Longer relaxation times should increase the current at fixed field.</p>",
   "C": "<p>The drift response to force requires division by the carrier mass. Another charge factor enters when converting velocity to current.</p>",
   "D": "<p>In the Drude model a finite density of mobile carriers with positive relaxation time supports a finite direct current under an applied field.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 11,
  "why": "<p>In a harmonic field the velocity equation becomes <span class=\"fl-inline\">m(1/\\tau-i\\omega)\\mathbf v=q\\mathbf E</span>. Multiply by <span class=\"fl-inline\">Nq</span> and divide by the coefficient of velocity. Factoring out <span class=\"fl-inline\">1/\\tau</span> gives <span class=\"fl-inline\">\\sigma(\\omega)=\\sigma_0/(1-i\\omega\\tau)</span>.</p>",
  "other": {
   "A": "<p>Multiplication would predict a current that grows without bound at high frequency. Carrier inertia instead limits the motion during each half cycle.</p>",
   "B": "<p>The reciprocal of the dc conductivity has the units of resistivity and gives no account of the response time.</p>",
   "D": "<p>A carrier with inertia needs time to change its drift velocity. The phase lag gives a quadrature component at finite frequency.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 11,
  "why": "<p>The current in Ampère's law includes <span class=\"fl-inline\">\\sigma\\mathbf E-i\\omega\\epsilon_0\\mathbf E</span>. To represent this by <span class=\"fl-inline\">-i\\omega\\epsilon_0\\epsilon_r\\mathbf E</span>, divide the coefficient by <span class=\"fl-inline\">-i\\omega\\epsilon_0</span>. The result is <span class=\"fl-inline\">\\epsilon_r=1+i\\sigma/(\\epsilon_0\\omega)</span>.</p>",
  "other": {
   "A": "<p>The correction must vanish when the conductivity vanishes. This inverse dependence would diverge in that limit.</p>",
   "B": "<p>Conductivity and angular frequency have different dimensions. The ratio <span class=\"fl-inline\">\\sigma/(\\epsilon_0\\omega)</span> makes the correction dimensionless.</p>",
   "C": "<p>A zero effective permittivity would require exact cancellation of both currents. Ordinary resistive current and vacuum displacement current are in quadrature.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 12,
  "why": "<p>Displacing an electron cloud relative to a fixed positive background creates a restoring electric field proportional to <span class=\"fl-inline\">Ne x/\\epsilon_0</span>. The force per electron is <span class=\"fl-inline\">-Ne^2x/\\epsilon_0</span>. Comparing its acceleration with <span class=\"fl-inline\">-\\omega_p^2x</span> gives <span class=\"fl-inline\">\\omega_p^2=Ne^2/(m\\epsilon_0)</span>.</p>",
  "other": {
   "A": "<p>One charge enters the field from the separated charges and a second enters the force. The resulting restoring coefficient divided by mass is a squared frequency.</p>",
   "C": "<p>This is the inverse plasma angular frequency. Increasing the electron density strengthens the restoring force and makes the oscillation faster.</p>",
   "D": "<p>The collision rate sets the damping. Collective restoring forces persist even when the mean time between collisions tends to infinity.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 12,
  "why": "<p>For a nonmagnetic good conductor with nearly real conductivity, neglect displacement current. With <span class=\"fl-inline\">e^{i(kz-\\omega t)}</span> this gives <span class=\"fl-inline\">k^2\\simeq i\\mu_0\\sigma\\omega</span>. The decaying root is <span class=\"fl-inline\">(1+i)\\sqrt{\\mu_0\\sigma\\omega/2}</span>. Its imaginary part is <span class=\"fl-inline\">1/\\delta</span>.</p>",
  "other": {
   "B": "<p>This product has inverse square length units. The wave equation gives a squared wave number before taking a root.</p>",
   "C": "<p>This quantity is the attenuation coefficient. To find the depth for a factor <span class=\"fl-inline\">e^{-1}</span> in amplitude, take its reciprocal.</p>",
   "D": "<p>The length <span class=\"fl-inline\">c/\\omega_p</span> is a limiting scale for collisionless evanescence far below the plasma edge. The resistive regime depends on collisions and frequency.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 13,
  "why": "<p>A wave with <span class=\"fl-inline\">k=(1+i)/\\delta</span> has spatial factor <span class=\"fl-inline\">e^{iz/\\delta}e^{-z/\\delta}</span>. The first factor has magnitude one. At one skin depth the field magnitude falls to <span class=\"fl-inline\">1/e</span> of its value just inside the conductor.</p>",
  "other": {
   "B": "<p>The growing root would give an unbounded field deep in a passive half-space with excitation only from the surface.</p>",
   "C": "<p>At <span class=\"fl-inline\">z=0</span> this factor would be zero. The amplitude relative to its surface value must begin at one.</p>",
   "D": "<p>A finite resistive current absorbs energy. The field decreases over a finite penetration distance into the material.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 13,
  "why": "<p>For <span class=\"fl-inline\">\\omega\\tau\\ll1</span> the Drude current is nearly in phase with the field and <span class=\"fl-inline\">\\sigma\\simeq\\sigma_0</span>. For <span class=\"fl-inline\">\\sigma\\gg\\epsilon_0\\omega</span> this current greatly exceeds vacuum displacement current. Both assumptions enter the simple nonmagnetic skin-depth formula.</p>",
  "other": {
   "A": "<p>In this limit the carriers respond largely out of phase. A real dc conductivity no longer describes the wave.</p>",
   "C": "<p>Without conduction current the balance underlying this approximation disappears. Displacement current then matters.</p>",
   "D": "<p>The plasma edge is a region of strong dispersion. The resistive skin-depth formula needs two scale separations instead.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 14,
  "why": "<p>For <span class=\"fl-inline\">\\omega\\tau\\gg1</span> the Drude conductivity approaches <span class=\"fl-inline\">iNe^2/(m\\omega)</span>. Substitution into <span class=\"fl-inline\">\\epsilon_r=1+i\\sigma/(\\epsilon_0\\omega)</span> gives two factors of <span class=\"fl-inline\">i</span>. The free carriers contribute <span class=\"fl-inline\">-\\omega_p^2/\\omega^2</span> to the relative permittivity.</p>",
  "other": {
   "B": "<p>In the collisionless regime the conductivity is positive imaginary in this convention. Multiplication by the additional <span class=\"fl-inline\">i</span> in the permittivity makes the correction negative.</p>",
   "C": "<p>Relative permittivity is dimensionless. A product of conductivity and angular frequency has the wrong units and misses the vacuum term.</p>",
   "D": "<p>This value occurs at <span class=\"fl-inline\">\\omega_p/\\sqrt2</span> in the ideal model. The high-frequency limit is one.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 14,
  "why": "<p>Below the plasma frequency, <span class=\"fl-inline\">1-\\omega_p^2/\\omega^2&lt;0</span>. The transverse dispersion <span class=\"fl-inline\">k^2=(\\omega^2-\\omega_p^2)/c^2</span> then gives imaginary <span class=\"fl-inline\">k</span>. The physical solution in the half-space decays away from the surface despite the absence of dissipative heating.</p>",
  "other": {
   "A": "<p>A vacuum wave has real wave number. Here the free-electron polarization makes the squared wave number negative.</p>",
   "B": "<p>An evanescent field is compatible with lossless reflection. Its decay into the medium does not require the creation of energy.</p>",
   "C": "<p>The penetration length <span class=\"fl-inline\">c/\\sqrt{\\omega_p^2-\\omega^2}</span> is finite at every frequency strictly inside the specified range.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 15,
  "why": "<p>In the ideal collisionless model the permittivity switches sign at a well-defined frequency. Collisions introduce an imaginary part, and bound-electron transitions contribute additional dispersion and loss. The measured reflectance then need not change abruptly at the bare plasma frequency.</p>",
  "other": {
   "A": "<p>For a uniform ideal plasma, varying the density shifts the zero of the permittivity. It need not introduce loss or a finite transition width.</p>",
   "B": "<p>A real frequency-independent background changes the location of the zero but adds no dissipative part to the response.</p>",
   "C": "<p>Even the lossless model has a finite penetration length below the edge. A purely imaginary wave number there can coexist with unit reflectance.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 15,
  "why": "<p>Complex conjugating every phasor leaves its physical real part unchanged. Differentiation now contributes <span class=\"fl-inline\">+i\\omega</span>. The sign of the imaginary response and the spatial phase convention must change together, so the measured decay and dissipated power are unchanged.</p>",
  "other": {
   "A": "<p>The drag coefficient is a property of the medium. Only the algebraic sign contributed by the time derivative changes.</p>",
   "C": "<p>Complex conjugation preserves the real part. The sign of the quadrature component changes with the time convention.</p>",
   "D": "<p>Both time conventions have unit modulus. Dissipation appears in the phase lag and the positive average work on the material.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 16,
  "why": "<p>Hold the damping and all mechanical parameters fixed. At a frequency with a finite steady response, define <span class=\"fl-inline\">D=m(\\omega_0^2-\\omega^2-i\\gamma\\omega)</span>. For equal and opposite charges the displacements and dipoles obey</p><span class=\"fl-display\">x_\\pm=\\frac{\\pm |q|E}{D},\\qquad p_\\pm=\\frac{|q|^2E}{D}.</span><p>The two displacements are opposite to each other even when neither is in phase with the field. Their dipoles have the same amplitude and phase.</p>",
  "other": {
   "A": "<p>The force reverses, but the sign of the charge multiplying the displacement in the dipole also reverses.</p>",
   "B": "<p>The natural frequency follows from mass and restoring stiffness. Neither changes in this comparison.</p>",
   "D": "<p>The charge squared multiplies the entire complex response. Its in-phase and quadrature parts both retain their values.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 17,
  "why": "<p>The imaginary term in <span class=\"fl-inline\">\\omega_0^2-\\omega^2-i\\gamma\\omega</span> tends to zero. The remaining real denominator is finite by the off-resonance assumption. Exactly at the pole this limiting argument fails.</p>",
  "other": {
   "A": "<p>At fixed detuning the imaginary contribution vanishes with the friction term. A purely imaginary response is characteristic of the damped resonance.</p>",
   "C": "<p>A divergence requires a vanishing denominator. The specified frequency leaves a finite difference between squared natural and driving frequencies.</p>",
   "D": "<p>Away from resonance, removing damping removes the quadrature term. The finite real response can have either sign depending on detuning.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 17,
  "why": "<p>Shifting the charges changes the dipole moment per volume. Its rate of change is charge transported per area per time, so <span class=\"fl-inline\">\\mathbf J_P=\\partial_t\\mathbf P</span>. A magnetized medium may also contribute a curl of magnetization.</p>",
  "other": {
   "A": "<p>A positive charge moving toward increasing <span class=\"fl-inline\">x</span> increases the dipole component <span class=\"fl-inline\">P_x</span> and gives a positive current. This sign predicts the opposite.</p>",
   "B": "<p>The divergence is a scalar with charge density units. A current density must also specify a direction and a rate.</p>",
   "D": "<p>This is the vacuum displacement current. It can persist in the absence of molecular polarization.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 18,
  "why": "<p>Differentiate the charge density in time and take the divergence of the current. Smoothness lets the time and spatial derivatives commute. The same mixed derivatives occur once with each sign.</p>",
  "other": {
   "A": "<p>Curl measures circulation. Continuity relates the change in charge to the current crossing the boundary of a small volume.</p>",
   "C": "<p>A time-dependent polarization can produce nonzero charge and nonzero current simultaneously. Continuity requires the two derivative terms to cancel.</p>",
   "D": "<p>Those derivatives have different dimensions and leave different tensor ranks. The continuity equation contains first derivatives of each source.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 18,
  "why": "<p>The divergence of <span class=\"fl-inline\">\\mathbf P</span> cancels the bound volume charge in the electric-field equation. The same bookkeeping works for surface charges in integral form. Thus <span class=\"fl-inline\">\\nabla\\cdot\\mathbf D=\\rho_f</span>.</p>",
  "other": {
   "A": "<p>The polarization term includes exactly the contribution needed to cancel the bound charge on taking the divergence.</p>",
   "B": "<p>Both kinds of charge source <span class=\"fl-inline\">\\epsilon_0\\nabla\\cdot\\mathbf E</span>. Adding the divergence of polarization removes the bound part.</p>",
   "D": "<p>This is the divergence of polarization alone. The displacement field also includes the vacuum contribution <span class=\"fl-inline\">\\epsilon_0\\mathbf E</span>.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 19,
  "why": "<p>A wavelength much larger than the molecular spacing lets the distant material be treated as smoothly polarized. Cubic symmetry or an isotropic average can cancel the remaining discrete near-neighbor contribution. A strongly anisotropic environment needs a separate calculation.</p>",
  "other": {
   "B": "<p>When the field varies substantially over the spacing of molecules, one smooth polarization cannot describe the neighborhood of the selected site.</p>",
   "C": "<p>A surface distinguishes the two sides of the molecule. The discrete contributions from neighboring dipoles can then have a nonzero sum.</p>",
   "D": "<p>Freely drifting carriers need a transport model. Their mobility does not establish the conditions for a spherical cavity around a bound molecule.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 20,
  "why": "<p>Expand <span class=\"fl-inline\">(1-N\\alpha/3)^{-1}=1+N\\alpha/3+\\cdots</span>. The local-field correction first appears at order <span class=\"fl-inline\">(N\\alpha)^2</span> in <span class=\"fl-inline\">\\chi</span>. The leading term is dimensionless and vanishes as the density goes to zero.</p>",
  "other": {
   "A": "<p>The extra one belongs to relative permittivity. Susceptibility vanishes as polarizable particles are removed.</p>",
   "B": "<p>This is the first correction to the leading term from the local field. It omits the dipole response linear in density.</p>",
   "D": "<p>The reciprocal would grow without limit as the gas becomes dilute. The total induced dipole per volume must instead decrease.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 20,
  "why": "<p>In the wave equation the product <span class=\"fl-inline\">\\mu\\epsilon</span> replaces <span class=\"fl-inline\">\\mu_0\\epsilon_0</span>. Dividing by the vacuum product gives <span class=\"fl-inline\">\\widetilde n^2=\\mu_r\\epsilon_r</span>. The quotient of these responses enters the wave impedance.</p>",
  "other": {
   "A": "<p>This ratio is related to the square of the relative wave admittance. Wave number depends on both constitutive factors multiplying together.</p>",
   "C": "<p>In vacuum each factor is one. Adding them predicts a squared vacuum index of two.</p>",
   "D": "<p>The product occurs in the expression for <span class=\"fl-inline\">k^2</span>. The index itself is proportional to <span class=\"fl-inline\">k</span>, so a square root with the physical sign is needed.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 21,
  "why": "<p>To first order <span class=\"fl-inline\">\\chi\\simeq N\\alpha</span>. The index is the positive square root of <span class=\"fl-inline\">1+\\chi</span>. Expanding the square root gives <span class=\"fl-inline\">n\\simeq1+N\\alpha/2</span>, which approaches the vacuum value at zero density.</p>",
  "other": {
   "B": "<p>This is the leading susceptibility. The refractive index must approach one when the gas is removed.</p>",
   "C": "<p>This gives the leading squared index. Taking the positive square root halves its small departure from unity.</p>",
   "D": "<p>The expression resembles the denominator of the local-field correction. That correction first changes the susceptibility at second order.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 21,
  "why": "<p>Factor the wave into <span class=\"fl-inline\">e^{-\\kappa\\omega z/c}</span> times an oscillatory term of unit modulus. The real part <span class=\"fl-inline\">n</span> determines phase accumulation. Squaring this amplitude factor would give an intensity ratio.</p>",
  "other": {
   "A": "<p>With a positive extinction coefficient this factor predicts growth. The two factors of <span class=\"fl-inline\">i</span> in the exponent give a negative real part.</p>",
   "C": "<p>This is the ratio of intensities for one traveling wave. The field magnitude contains only one factor of the exponential.</p>",
   "D": "<p>The real part of the index multiplies <span class=\"fl-inline\">i</span> in the exponent and changes phase. Transparent glass has a real index without this decay.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 22,
  "why": "<p>Set <span class=\"fl-inline\">2\\kappa\\omega z/c=1</span> in the intensity exponent. This distance is half the field-amplitude decay length. It diverges as absorption goes to zero.</p>",
  "other": {
   "B": "<p>At this depth the amplitude falls to <span class=\"fl-inline\">1/e</span>. Squaring gives an intensity ratio <span class=\"fl-inline\">1/e^2</span>, already below the target.</p>",
   "C": "<p>This is the coefficient of distance in the intensity exponent. Its units are inverse length.</p>",
   "D": "<p>Even when extinction vanishes, the real refractive index may remain finite. This expression misses the infinite transparent limit.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 23,
  "why": "<p>The pure imaginary term contributes a real negative square because <span class=\"fl-inline\">i^2=-1</span>. Hence <span class=\"fl-inline\">\\operatorname{Re}\\epsilon_r=n^2-\\kappa^2</span>. The sum <span class=\"fl-inline\">n^2+\\kappa^2</span> would result from multiplying by the complex conjugate.</p>",
  "other": {
   "A": "<p>Multiplying by the complex conjugate yields the squared modulus. The dispersion relation uses an ordinary complex square.</p>",
   "B": "<p>The cross terms contain one factor of <span class=\"fl-inline\">i</span> each and give the imaginary part of permittivity.</p>",
   "C": "<p>The real part has no mixed term. In addition, the pure extinction term has a minus sign because <span class=\"fl-inline\">i^2=-1</span>.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 23,
  "why": "<p>Write <span class=\"fl-inline\">A=\\sum_sN_s\\alpha_s</span>. The local-field equation gives <span class=\"fl-inline\">\\chi=A/(1-A/3)</span>. Insert <span class=\"fl-inline\">\\chi=\\widetilde n^2-1</span> and solve for <span class=\"fl-inline\">A/3</span>. The additive index function follows even when the individual indices do not add.</p>",
  "other": {
   "A": "<p>The index tends to one when the species densities vanish. The density-weighted sum tends to zero.</p>",
   "B": "<p>This is the reciprocal of the additive function. It diverges as the mixture becomes arbitrarily dilute.</p>",
   "D": "<p>At zero density this would approach two. Subtracting the vacuum contribution and including the cavity denominator are both necessary.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 24,
  "why": "<p>Use the measured index to infer <span class=\"fl-inline\">3(\\widetilde n^2-1)/(\\widetilde n^2+2)</span> at several compositions. After subtracting the known component's contribution and dividing by the other density, a significant systematic trend in the inferred polarizability contradicts the model.</p>",
  "other": {
   "B": "<p>Any nonzero net polarization can shift the index away from one. The test concerns how the inferred response changes with composition.</p>",
   "C": "<p>Agreement within measurement uncertainty supports using constant molecular contributions over the tested range.</p>",
   "D": "<p>Inverting the Lorentz–Lorenz function is nonlinear. A curved plot of index against concentration is compatible with a linear sum of polarizabilities.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 24,
  "why": "<p>The field accelerates carriers for a longer average time before their directed momentum relaxes. Since <span class=\"fl-inline\">\\sigma_0=Ne^2\\tau/m</span>, doubling <span class=\"fl-inline\">\\tau</span> doubles the dc conductivity and halves the resistivity.</p>",
  "other": {
   "A": "<p>Resistivity has the inverse dependence on relaxation time. Conductivity measures current produced by a given field.</p>",
   "B": "<p>Drift also depends on how long acceleration persists between momentum-relaxing events. Charge and mass alone do not specify it.</p>",
   "C": "<p>Collisions impede the buildup of drift. Making them rarer allows the same electric field to produce a larger dc current.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 25,
  "why": "<p>The expansion is <span class=\"fl-inline\">\\sigma_0(1+i\\omega\\tau+\\cdots)</span>. Collisions relax momentum on a time short compared with the field cycle. The current therefore follows the field closely and the leading conductivity is real.</p>",
  "other": {
   "A": "<p>This follows by dropping the one in the denominator and requires large <span class=\"fl-inline\">\\omega\\tau</span>. The opposite ordering applies here.</p>",
   "B": "<p>The response retains the real dc term. In this convention the first imaginary correction is positive for positive frequency.</p>",
   "D": "<p>The zero-frequency limit describes conduction in a steady field. Mobile carriers still acquire a nonzero drift in that limit.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 26,
  "why": "<p>The phasors are conjugated. Both <span class=\"fl-inline\">\\sigma</span> and <span class=\"fl-inline\">\\epsilon_r</span> change the sign of their imaginary parts, and the explicit factor <span class=\"fl-inline\">+i</span> in the conversion formula becomes <span class=\"fl-inline\">-i</span>. The cycle-averaged heat production is unchanged.</p>",
  "other": {
   "B": "<p>Average power involves the real part of conductivity, which conjugation preserves. Changing the phasor convention leaves measured heat production unchanged.</p>",
   "C": "<p>A consistent convention change conjugates every complex response entering the real fields, including the electric response of the metal.</p>",
   "D": "<p>Charge and relaxation time are real material parameters. Changing the representation of a sinusoid leaves both untouched.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 26,
  "why": "<p>The restoring force per electron at a given displacement scales with <span class=\"fl-inline\">N</span>, hence the square of the frequency scales with <span class=\"fl-inline\">N</span>. Taking the square root of four gives a factor of two.</p>",
  "other": {
   "A": "<p>Quadrupling the density quadruples the restoring coefficient and the squared angular frequency. Take a square root to get the frequency.</p>",
   "B": "<p>A shorter period follows from the stronger restoring field. The frequency therefore increases as density rises.</p>",
   "C": "<p>The mass fixes the inertia per electron. The restoring field still depends on how much charge each displacement exposes.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 27,
  "why": "<p>Skin depth varies as <span class=\"fl-inline\">\\omega^{-1/2}</span>. Multiplying ordinary frequency by four also multiplies angular frequency by four, so the field falls to <span class=\"fl-inline\">1/e</span> in half the original distance.</p>",
  "other": {
   "A": "<p>This would follow from an inverse first power. The wave equation relates frequency to the square of the attenuation coefficient.</p>",
   "C": "<p>The attenuation coefficient doubles. Its reciprocal, the field penetration depth, must decrease.</p>",
   "D": "<p>Conductivity controls the size of the conduction current. Faraday induction also depends explicitly on how rapidly the field changes.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 27,
  "why": "<p>Electric and magnetic field amplitudes both acquire the same decay factor. Their product in the time-averaged Poynting flux falls as <span class=\"fl-inline\">e^{-2z/\\delta}</span>. At <span class=\"fl-inline\">z=\\delta</span> the intensity fraction is about <span class=\"fl-inline\">0.135</span>.</p>",
  "other": {
   "A": "<p>This is the decay of either field alone. Both factors in the Poynting vector decay with depth.</p>",
   "C": "<p>Halving the exponent would make intensity decay more slowly than amplitude. Multiplying the two fields adds their decay exponents.</p>",
   "D": "<p>Even a near-surface expansion of intensity starts with <span class=\"fl-inline\">1-2z/\\delta</span>. Extrapolating a straight line would eventually give negative intensity.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 28,
  "why": "<p>The conduction amplitude is <span class=\"fl-inline\">\\sigma|E|</span> and the displacement amplitude is <span class=\"fl-inline\">\\omega\\epsilon_0|E|</span>. Their ratio is <span class=\"fl-inline\">\\sigma/(\\epsilon_0\\omega)\\gg1</span>. This is a relative estimate, so displacement current need not vanish exactly.</p>",
  "other": {
   "A": "<p>The displacement amplitude is proportional to frequency. With the specified scales it is much smaller than the conduction amplitude.</p>",
   "B": "<p>Equal magnitudes would require <span class=\"fl-inline\">\\sigma=\\epsilon_0\\omega</span> at nonzero field. The stated inequality puts the conductor well away from this crossover.</p>",
   "C": "<p>A varying magnetic field can accompany a nonzero total current. The two contributions also differ in phase in this regime.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 29,
  "why": "<p>The field changes so rapidly that the displacement of a free carrier at fixed field shrinks as <span class=\"fl-inline\">\\omega^{-2}</span>. The correction <span class=\"fl-inline\">-\\omega_p^2/\\omega^2</span> becomes small. Thus <span class=\"fl-inline\">\\epsilon_r</span> approaches one from below.</p>",
  "other": {
   "A": "<p>The ideal response crosses zero at <span class=\"fl-inline\">\\omega_p</span>. At much higher frequency the correction becomes small compared with the vacuum term.</p>",
   "B": "<p>Large negative values occur below the plasma edge in the collisionless model. Increasing frequency reduces the magnitude of the carrier term.</p>",
   "C": "<p>Setting the ideal permittivity to <span class=\"fl-inline\">-1</span> gives a frequency below the plasma edge, <span class=\"fl-inline\">\\omega_p/\\sqrt2</span>.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 29,
  "why": "<p>For <span class=\"fl-inline\">\\omega&gt;\\omega_p</span>, <span class=\"fl-inline\">k^2</span> is positive, so the bulk supports traveling waves. Far above the edge the index approaches one, which also reduces reflection at a vacuum interface. Real materials can have additional absorption bands.</p>",
  "other": {
   "A": "<p>Beyond the plasma edge the squared transverse wave number is positive, so the bulk admits an oscillating wave with real wave number.</p>",
   "B": "<p>The negative carrier contribution falls as the inverse frequency squared. Once above the edge it is smaller than the positive vacuum term.</p>",
   "D": "<p>The ideal model has no dissipative channel. At a boundary the incoming power is shared between reflection and transmission.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 30,
  "why": "<p>Use the complex <span class=\"fl-inline\">\\epsilon_r(\\omega)</span> including damping and relevant bound transitions. Choose the passive root for <span class=\"fl-inline\">\\widetilde n</span> and apply the boundary conditions. At normal incidence from vacuum for a nonmagnetic half-space this gives</p><span class=\"fl-display\">\\mathcal R=\\left|\\frac{1-\\widetilde n}{1+\\widetilde n}\\right|^2.</span>",
  "other": {
   "B": "<p>The dc value samples only slow driving. At optical frequencies the carrier inertia affects the phase and magnitude of the current.</p>",
   "C": "<p>The extinction coefficient also enters the magnitude of the reflected field through the complex boundary conditions.</p>",
   "D": "<p>The skin-depth approximation assumes a nearly real conductivity and dominant conduction current. These assumptions generally fail near the plasma edge.</p>"
  }
 },
 "FRQ-01": {
  "page": 31,
  "why": "<p><b>(a)</b> Divide Newton's equation by <span class=\"fl-inline\">m</span>. The restoring and damping terms move to the left. A first time derivative gives <span class=\"fl-inline\">-i\\omega</span> and a second gives <span class=\"fl-inline\">-\\omega^2</span>.</p><span class=\"fl-display\">\\begin{aligned}\\ddot x+\\gamma\\dot x+\\omega_0^2x&amp;=qE_{\\rm loc}/m\\\\(\\omega_0^2-\\omega^2-i\\gamma\\omega)x_\\omega&amp;=qE_{\\rm loc,\\omega}/m\\end{aligned}</span><p><b>(b)</b> The dipole amplitude is <span class=\"fl-inline\">q x_\\omega</span>. A second factor of charge therefore appears, so the sign of <span class=\"fl-inline\">q</span> drops out.</p><span class=\"fl-display\">\\alpha(\\omega)=\\frac{q^2}{\\epsilon_0m(\\omega_0^2-\\omega^2-i\\gamma\\omega)}</span><p><b>(c)</b> Put <span class=\"fl-inline\">D=\\omega_0^2-\\omega^2</span> and <span class=\"fl-inline\">G=\\gamma\\omega</span>. The inverse denominator is <span class=\"fl-inline\">(D+iG)/(D^2+G^2)</span>. The real part changes from positive to negative across resonance. The imaginary part is positive, giving positive mean absorbed power <span class=\"fl-inline\">\\omega\\epsilon_0\\operatorname{Im}\\alpha\\,|E_{\\rm loc}|^2/2</span>.</p><p><b>(d)</b> Conjugate the field and dipole phasors. Time derivatives now give <span class=\"fl-inline\">+i\\omega</span>, so the denominator becomes <span class=\"fl-inline\">D+iG</span> and the imaginary part of <span class=\"fl-inline\">\\alpha</span> reverses. The expression for mean power acquires the corresponding minus sign, leaving the measured absorption unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 32,
  "why": "<p><b>(a)</b> The local field drives each mode at the same frequency. The induced dipole amplitudes add as complex quantities, preserving their relative phase. Adding the intensities would discard interference in the combined response.</p><p><b>(b)</b> For mode <span class=\"fl-inline\">s</span>, the restoring, inertial and damping terms supply the denominator <span class=\"fl-inline\">\\omega_{0s}^2-\\omega^2-i\\gamma_s\\omega</span>. Weight its dipole response by <span class=\"fl-inline\">f_s</span> and sum before dividing by the common field.</p><span class=\"fl-display\">\\alpha=\\frac{q^2}{\\epsilon_0m}\\sum_s\\frac{f_s}{\\omega_{0s}^2-\\omega^2-i\\gamma_s\\omega}</span><p><b>(c)</b> Around a weakly damped isolated transition the imaginary part has an absorption peak and the real contribution reverses sign. Other modes supply a background. Far above all finite resonances each denominator is dominated by <span class=\"fl-inline\">-\\omega^2</span>, giving <span class=\"fl-inline\">\\alpha\\simeq-q^2\\sum_s f_s/(\\epsilon_0m\\omega^2)</span>.</p><p><b>(d)</b> Transition frequencies and strengths can encode quantum energy differences and matrix elements. The classical denominators are a representation of the weak-field response. They do not establish that individual electrons follow classical spring trajectories or predict saturation under strong driving.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> The divergence measures the net separation of dipole ends in a small volume. The time derivative measures the flow due to changes in that separation.</p><span class=\"fl-display\">\\begin{aligned}\\rho_b&amp;=-\\nabla\\cdot\\mathbf P=-P_0\\cos\\omega t\\\\\\mathbf J_b&amp;=\\partial_t\\mathbf P=-\\omega P_0x\\sin\\omega t\\,\\hat{\\mathbf x}\\end{aligned}</span><p><b>(b)</b> Differentiate the charge in time to get <span class=\"fl-inline\">+\\omega P_0\\sin\\omega t</span>. The divergence of the current is <span class=\"fl-inline\">-\\omega P_0\\sin\\omega t</span>. Their sum vanishes even when either term separately is nonzero.</p><p><b>(c)</b> For smooth fields, spatial and time derivatives commute. Thus <span class=\"fl-inline\">\\partial_t\\rho_b=-\\partial_t\\nabla\\cdot\\mathbf P</span> cancels <span class=\"fl-inline\">\\nabla\\cdot\\partial_t\\mathbf P</span>. The two source prescriptions describe one conserved distribution.</p><p><b>(d)</b> Use a pillbox straddling the interface. The top face samples <span class=\"fl-inline\">\\mathbf P_2\\cdot\\mathbf n</span> and the bottom face <span class=\"fl-inline\">-\\mathbf P_1\\cdot\\mathbf n</span>. Negate the outward polarization flux and divide by the area.</p><span class=\"fl-display\">\\sigma_b=(\\mathbf P_1-\\mathbf P_2)\\cdot\\mathbf n</span><p>For vacuum on side 2 this reduces to the outward normal polarization in medium 1.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> Total charge is <span class=\"fl-inline\">\\rho_f-\\nabla\\cdot\\mathbf P</span> and the material current is <span class=\"fl-inline\">\\mathbf J_f+\\partial_t\\mathbf P</span>. Insert them in the equations for the physical fields.</p><span class=\"fl-display\">\\begin{aligned}\\epsilon_0\\nabla\\cdot\\mathbf E&amp;=\\rho_f-\\nabla\\cdot\\mathbf P\\\\\\frac{\\nabla\\times\\mathbf B}{\\mu_0}&amp;=\\mathbf J_f+\\partial_t\\mathbf P+\\epsilon_0\\partial_t\\mathbf E\\end{aligned}</span><p><b>(b)</b> Combine the terms containing <span class=\"fl-inline\">\\mathbf P</span> with the electric field by defining <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P</span>. With zero magnetization, <span class=\"fl-inline\">\\mathbf H=\\mathbf B/\\mu_0</span>. This gives</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf D=\\rho_f,\\quad \\nabla\\times\\mathbf H=\\mathbf J_f+\\partial_t\\mathbf D .</span><p><b>(c)</b> Faraday's law <span class=\"fl-inline\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B</span> and <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span> are unchanged. Polarization charge is included in the constitutive relation used to recover <span class=\"fl-inline\">\\mathbf E</span> from <span class=\"fl-inline\">\\mathbf D</span>. It can still produce a field even when free charge vanishes.</p><p><b>(d)</b> Expand <span class=\"fl-inline\">\\nabla\\cdot\\mathbf D</span> and subtract <span class=\"fl-inline\">\\nabla\\cdot\\mathbf P</span> from both sides. Expand <span class=\"fl-inline\">\\partial_t\\mathbf D</span> and use <span class=\"fl-inline\">\\nabla\\times\\mathbf H=(\\nabla\\times\\mathbf B)/\\mu_0</span>. These two substitutions recover precisely the volume charge and polarization current in part (a).</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> Constant permeability and zero free current give <span class=\"fl-inline\">\\nabla\\times\\mathbf B=\\mu_0\\partial_t\\mathbf D</span>. Taking the curl of Faraday's law gives</p><span class=\"fl-display\">\\nabla\\times(\\nabla\\times\\mathbf E)=-\\mu_0\\partial_t^2\\mathbf D .</span><p>Transversality sets <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=0</span>, so the left side is <span class=\"fl-inline\">-\\nabla^2\\mathbf E</span>.</p><p><b>(b)</b> For one frequency <span class=\"fl-inline\">\\mathbf D=\\epsilon_0(1+\\chi)\\mathbf E</span>. Insert <span class=\"fl-inline\">\\nabla^2\\to-k^2</span> and <span class=\"fl-inline\">\\partial_t^2\\to-\\omega^2</span>. Since <span class=\"fl-inline\">\\mu_0\\epsilon_0=1/c^2</span>,</p><span class=\"fl-display\">k^2=\\frac{\\omega^2}{c^2}(1+\\chi),\\quad \\widetilde n^2=1+\\chi</span><p>Here <span class=\"fl-inline\">\\widetilde n=ck/\\omega</span> is dimensionless.</p><p><b>(c)</b> Write <span class=\"fl-inline\">k=k'+ik''</span>. The factor <span class=\"fl-inline\">e^{ik'z}</span> advances the phase, with wavelength <span class=\"fl-inline\">2\\pi/|k'|</span> for nonzero <span class=\"fl-inline\">k'</span>. The factor <span class=\"fl-inline\">e^{-k''z}</span> attenuates the amplitude for <span class=\"fl-inline\">k''&gt;0</span>. Both depend on the frequency-dependent material response.</p><p><b>(d)</b> At a given frequency use <span class=\"fl-inline\">\\mathbf B=\\mu_0\\mu_r\\mathbf H</span>. In the homogeneous wave equation <span class=\"fl-inline\">\\mu_0</span> becomes <span class=\"fl-inline\">\\mu_0\\mu_r</span>. With <span class=\"fl-inline\">\\epsilon_r=1+\\chi</span>, the result is <span class=\"fl-inline\">\\widetilde n^2=\\epsilon_r\\mu_r</span>. Setting <span class=\"fl-inline\">\\mu_r=1</span> recovers the original limit.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> A uniformly polarized sphere contributes <span class=\"fl-inline\">-\\mathbf P/(3\\epsilon_0)</span> to its own interior field. Subtracting this material from the smooth continuum leaves a cavity field <span class=\"fl-inline\">\\mathbf E+\\mathbf P/(3\\epsilon_0)</span>. In the Lorentz estimate the remaining discrete neighbor field averages to zero by symmetry.</p><p><b>(b)</b> Every dipole responds to that same estimated local field. Multiplying by number density and collecting the polarization terms gives</p><span class=\"fl-display\">\\begin{aligned}\\mathbf P&amp;=\\epsilon_0N\\alpha\\mathbf E+\\frac{N\\alpha}{3}\\mathbf P\\\\\\chi&amp;=\\frac{N\\alpha}{1-N\\alpha/3}\\end{aligned}</span><p>The macroscopic susceptibility is defined by <span class=\"fl-inline\">\\mathbf P=\\epsilon_0\\chi\\mathbf E</span>.</p><p><b>(c)</b> For the given product, <span class=\"fl-inline\">\\chi=0.30/0.90=1/3</span>. The dilute result <span class=\"fl-inline\">0.30</span> is ten percent below the self-consistent value. The positive cavity correction strengthens the field driving each bound dipole.</p><p><b>(d)</b> In a low-symmetry lattice the discrete neighbors may favor particular directions. Their fields need not cancel. The local correction may require a lattice sum or a tensor acting on <span class=\"fl-inline\">\\mathbf P</span>, and a single scalar cavity factor need not suffice.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> The local-field expression gives <span class=\"fl-inline\">\\chi=A/(1-A/3)</span>. The transverse dispersion relation in a nonmagnetic medium gives <span class=\"fl-inline\">n^2=1+\\chi</span>, so</p><span class=\"fl-display\">n^2=\\frac{1+2A/3}{1-A/3}.</span><p><b>(b)</b> Multiply by the denominator, group the terms containing <span class=\"fl-inline\">A</span> and divide by <span class=\"fl-inline\">n^2+2</span>. For the ordinary transparent branch continuous with vacuum, take the positive square root.</p><span class=\"fl-display\">\\frac{n^2-1}{n^2+2}=\\frac A3,\\quad n=\\sqrt{\\frac{1+2A/3}{1-A/3}}</span><p><b>(c)</b> To first order <span class=\"fl-inline\">n^2=1+A+O(A^2)</span>. If <span class=\"fl-inline\">n=1+bA+\\cdots</span>, squaring gives <span class=\"fl-inline\">2b=1</span>. Thus <span class=\"fl-inline\">n\\simeq1+A/2</span>.</p><p><b>(d)</b> Expanding the denominator gives <span class=\"fl-inline\">n^2=1+A+A^2/3+O(A^3)</span>. The squared linear term contributes <span class=\"fl-inline\">A^2/4</span>, so the quadratic coefficient in <span class=\"fl-inline\">n</span> is <span class=\"fl-inline\">(1/3-1/4)/2=1/24</span>.</p><span class=\"fl-display\">n=1+\\frac A2+\\frac{A^2}{24}+O(A^3)</span><p>The first-order estimate is <span class=\"fl-inline\">1.0600</span> and the second-order one <span class=\"fl-inline\">1.0606</span>. The exact model gives <span class=\"fl-inline\">1.060660\\ldots</span>, so first order misses the requested tolerance. The first omitted term is a useful warning when precision matters.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> For positive <span class=\"fl-inline\">\\omega</span>, the passive half-space requires <span class=\"fl-inline\">\\operatorname{Im} k\\ge0</span>. Put <span class=\"fl-inline\">k_0=\\omega/c=2\\pi/\\lambda_0</span>. The wave factor separates as</p><span class=\"fl-display\">e^{i(kz-\\omega t)}=e^{-\\kappa k_0 z}e^{i(nk_0z-\\omega t)} .</span><p><b>(b)</b> At fixed frequency the intensity of a single traveling mode is proportional to the squared field amplitude. Therefore <span class=\"fl-inline\">I/I_0=e^{-2\\kappa k_0z}</span>. The coefficient in <span class=\"fl-inline\">e^{-\\beta z}</span> is <span class=\"fl-inline\">\\beta=2\\kappa\\omega/c=4\\pi\\kappa/\\lambda_0</span>.</p><p><b>(c)</b> An intensity exponent of <span class=\"fl-inline\">-1</span> occurs at</p><span class=\"fl-display\">L_I=\\frac{\\lambda_0}{4\\pi\\kappa}\\simeq1.99\\,\\mu\\mathrm m .</span><p>The field-amplitude decay length is <span class=\"fl-inline\">L_E=2L_I\\simeq3.98\\,\\mu\\mathrm m</span>. The real part <span class=\"fl-inline\">n</span> sets the phase and does not enter either length at fixed <span class=\"fl-inline\">\\kappa</span>.</p><p><b>(d)</b> Conjugate the whole expression including its initial complex amplitude. With <span class=\"fl-inline\">e^{i(\\omega t-k'z)}</span> one has <span class=\"fl-inline\">k'=(n-i\\kappa)k_0</span>. The spatial amplitude factor is still <span class=\"fl-inline\">e^{-\\kappa k_0z}</span>. The negative imaginary index is consistent with the new exponential.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> For a local isotropic medium the dispersion relation gives <span class=\"fl-inline\">\\widetilde n^2=\\mu_r\\epsilon_r</span>. With <span class=\"fl-inline\">\\mu_r=1</span>, use <span class=\"fl-inline\">\\epsilon_r=(n+i\\kappa)^2</span>.</p><p><b>(b)</b> Expanding rather than taking the absolute square gives</p><span class=\"fl-display\">\\begin{aligned}\\epsilon'_r&amp;=1.50^2-0.10^2=2.24\\\\\\epsilon''_r&amp;=2(1.50)(0.10)=0.30\\end{aligned}</span><p>Both parts are dimensionless. The positive imaginary part agrees with passive loss in the given convention.</p><p><b>(c)</b> Phase accumulation determines <span class=\"fl-inline\">n</span> but does not determine <span class=\"fl-inline\">\\kappa</span> at this single frequency. Both components enter <span class=\"fl-inline\">\\epsilon'_r</span> and <span class=\"fl-inline\">\\epsilon''_r</span>. A second observable, such as the intensity decay through a known distance, removes that ambiguity.</p><p><b>(d)</b> The modulus obeys <span class=\"fl-inline\">|\\epsilon_r|=n^2+\\kappa^2=2.26</span>. Add and subtract the real part to find</p><span class=\"fl-display\">n^2=\\frac{2.26+2.24}{2},\\quad \\kappa^2=\\frac{2.26-2.24}{2}.</span><p>The passive root has <span class=\"fl-inline\">\\kappa&gt;0</span> and <span class=\"fl-inline\">2n\\kappa=0.30</span>, so <span class=\"fl-inline\">n&gt;0</span>. This yields <span class=\"fl-inline\">1.50+0.10i</span>. Its negative would produce growth in the specified direction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 39,
  "why": "<p><b>(a)</b> For each species <span class=\"fl-inline\">\\mathbf p_s=\\epsilon_0\\alpha_s\\mathbf E_{\\rm loc}</span>. Sum <span class=\"fl-inline\">N_s\\mathbf p_s</span> over both to get <span class=\"fl-inline\">\\mathbf P=\\epsilon_0 A\\mathbf E_{\\rm loc}</span> with <span class=\"fl-inline\">A=N_1\\alpha_1+N_2\\alpha_2=0.42</span>.</p><p><b>(b)</b> Insert <span class=\"fl-inline\">\\mathbf E_{\\rm loc}=\\mathbf E+\\mathbf P/(3\\epsilon_0)</span>. This gives <span class=\"fl-inline\">\\chi=A/(1-A/3)</span>. Substitution of <span class=\"fl-inline\">n^2=1+\\chi</span> and rearrangement gives</p><span class=\"fl-display\">\\frac{n^2-1}{n^2+2}=\\frac{A}{3}=0.14 .</span><p><b>(c)</b> Call the last number <span class=\"fl-inline\">L</span>. Solving the rational equation gives <span class=\"fl-inline\">n^2=(1+2L)/(1-L)=1.28/0.86</span>. Thus <span class=\"fl-inline\">n\\simeq1.220</span>. The nonlinear conversion from additive molecular response to index generally prevents direct averaging of the two indices.</p><p><b>(d)</b> Use the measured mass density <span class=\"fl-inline\">\\rho</span> of the mixture, molar masses <span class=\"fl-inline\">M_s</span> and Avogadro constant <span class=\"fl-inline\">N_A</span>. A volume <span class=\"fl-inline\">V</span> contains mass <span class=\"fl-inline\">w_s\\rho V</span> of species <span class=\"fl-inline\">s</span>, so <span class=\"fl-inline\">N_s=w_s\\rho N_A/M_s</span>. This accommodates changes of volume on mixing.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 40,
  "why": "<p><b>(a)</b> If molecular polarizabilities stay fixed in the same Lorentz local field, the measured index should satisfy <span class=\"fl-inline\">3L=N_1\\alpha_1+N_2\\alpha_2</span>. Subtract the solvent contribution at each composition using its actual number density.</p><p><b>(b)</b> The residual is <span class=\"fl-inline\">3(0.120)-0.300=0.060</span>. It is dimensionless. Dividing by the number of solute molecules per volume gives</p><span class=\"fl-display\">\\alpha_2=\\frac{0.060}{2.0\\times10^{27}\\,\\mathrm{m^{-3}}}=3.0\\times10^{-29}\\,\\mathrm{m^3}.</span><p><b>(c)</b> Doubling <span class=\"fl-inline\">N_2</span> should double the residual to <span class=\"fl-inline\">0.120</span> while leaving <span class=\"fl-inline\">\\alpha_2</span> unchanged. The solvent density may also change, so a prediction for <span class=\"fl-inline\">n</span> itself would require the new solvent contribution.</p><p><b>(d)</b> Plot the residual against <span class=\"fl-inline\">N_2</span>. The model predicts a line through zero of slope <span class=\"fl-inline\">\\alpha_2</span>. Propagate index errors using <span class=\"fl-inline\">d(3L)/dn=18n/(n^2+2)^2</span> and include density and calibration uncertainties. Reproducible curvature beyond those errors suggests changed molecular response, interactions or chemistry. This plot avoids dividing noisy residuals by very small concentrations.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 41,
  "why": "<p><b>(a)</b> The average directed velocity loses momentum at rate <span class=\"fl-inline\">\\mathbf v/\\tau</span>. Newton's equation and its harmonic solution are</p><span class=\"fl-display\">\\begin{aligned}\\dot{\\mathbf v}+\\mathbf v/\\tau&amp;=-e\\mathbf E/m\\\\\\mathbf v_\\omega&amp;=\\frac{-e\\mathbf E_\\omega}{m(1/\\tau-i\\omega)} .\\end{aligned}</span><p><b>(b)</b> Current is charge per volume times velocity, <span class=\"fl-inline\">\\mathbf J=-Ne\\mathbf v</span>. The negative signs cancel. Factor out <span class=\"fl-inline\">1/\\tau</span> from the denominator to obtain</p><span class=\"fl-display\">\\sigma(\\omega)=\\frac{\\sigma_0}{1-i\\omega\\tau},\\quad \\sigma_0=\\frac{Ne^2\\tau}{m}.</span><p><b>(c)</b> The magnitude is <span class=\"fl-inline\">\\sigma_0/\\sqrt{1+\\omega^2\\tau^2}</span>. With this time convention a positive phasor angle <span class=\"fl-inline\">\\tan^{-1}(\\omega\\tau)</span> corresponds to a lag in real time. At low frequency current tracks the field. At high frequency its magnitude falls as <span class=\"fl-inline\">Ne^2/(m\\omega)</span> and its lag approaches a quarter cycle.</p><p><b>(d)</b> The collision rate is <span class=\"fl-inline\">1/\\tau</span>, so doubling it halves <span class=\"fl-inline\">\\tau</span>. The dc conductivity halves, while the crossover <span class=\"fl-inline\">\\omega\\tau=1</span> moves to twice the original angular frequency. At the crossover the magnitude is <span class=\"fl-inline\">1/\\sqrt2</span> times the new dc value.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 42,
  "why": "<p><b>(a)</b> The source term in <span class=\"fl-inline\">\\nabla\\times\\mathbf H</span> is <span class=\"fl-inline\">(\\sigma-i\\omega\\epsilon_0)\\mathbf E</span>. Write this as <span class=\"fl-inline\">-i\\omega\\epsilon_0\\epsilon_r\\mathbf E</span> to include electron motion in the constitutive response.</p><p><b>(b)</b> Divide by <span class=\"fl-inline\">-i\\omega\\epsilon_0</span> and use <span class=\"fl-inline\">\\gamma-i\\omega=-i(\\omega+i\\gamma)</span>.</p><span class=\"fl-display\">\\epsilon_r=1+\\frac{i\\sigma}{\\epsilon_0\\omega}=1-\\frac{\\omega_p^2}{\\omega(\\omega+i\\gamma)}</span><p><b>(c)</b> Multiply the last denominator and numerator of the fraction by <span class=\"fl-inline\">\\omega-i\\gamma</span>. This gives</p><span class=\"fl-display\">\\begin{aligned}\\epsilon'_r&amp;=1-\\frac{\\omega_p^2}{\\omega^2+\\gamma^2}\\\\\\epsilon''_r&amp;=\\frac{\\omega_p^2\\gamma}{\\omega(\\omega^2+\\gamma^2)} .\\end{aligned}</span><p>For positive <span class=\"fl-inline\">\\omega,\\gamma</span>, the imaginary part is positive. The mean power per volume is <span class=\"fl-inline\">\\omega\\epsilon_0\\epsilon''_r|E|^2/2=\\operatorname{Re}\\sigma\\,|E|^2/2</span>. The same carriers that screen the field conduct and dissipate energy.</p><p><b>(d)</b> Replace the leading <span class=\"fl-inline\">1</span> by <span class=\"fl-inline\">\\epsilon_b(\\omega)</span>. At low frequency a finite background leaves the divergent <span class=\"fl-inline\">i\\sigma_0/(\\epsilon_0\\omega)</span> term dominant. Near an optical edge a slowly varying positive real background shifts the weak-loss zero to approximately <span class=\"fl-inline\">\\omega_p/\\sqrt{\\epsilon_b}</span>. Near a bound resonance use its full complex variation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 43,
  "why": "<p><b>(a)</b> The first condition permits replacement of <span class=\"fl-inline\">\\sigma(\\omega)</span> by a nearly real dc value. The second makes the conduction current much larger than the vacuum displacement current, since their magnitude ratio is <span class=\"fl-inline\">\\sigma/(\\epsilon_0\\omega)</span>.</p><p><b>(b)</b> Use <span class=\"fl-inline\">\\epsilon_r=1+i\\sigma/(\\epsilon_0\\omega)</span> in <span class=\"fl-inline\">k^2=\\epsilon_r\\omega^2/c^2</span>. Dropping the small vacuum term gives</p><span class=\"fl-display\">k^2\\simeq i\\mu_0\\sigma\\omega,\\quad k=(1+i)\\sqrt{\\frac{\\mu_0\\sigma\\omega}{2}} .</span><p>The positive imaginary part makes <span class=\"fl-inline\">e^{ikz}</span> decay for increasing <span class=\"fl-inline\">z</span>. Squaring <span class=\"fl-inline\">1+i</span> gives <span class=\"fl-inline\">2i</span> as required.</p><p><b>(c)</b> The real and imaginary parts of <span class=\"fl-inline\">k</span> coincide. Writing <span class=\"fl-inline\">k=(1+i)/\\delta</span> gives</p><span class=\"fl-display\">\\delta=\\sqrt{\\frac{2}{\\mu_0\\sigma\\omega}} .</span><p>At <span class=\"fl-inline\">z=\\delta</span> the amplitude is <span class=\"fl-inline\">1/e</span> of its initial value and the phase has advanced by one radian. The wavelength is <span class=\"fl-inline\">2\\pi\\delta</span>.</p><p><b>(d)</b> For a wave entering <span class=\"fl-inline\">z&lt;0</span>, choose <span class=\"fl-inline\">k=-(1+i)/\\delta</span>. The amplitude factor is then <span class=\"fl-inline\">e^{z/\\delta}</span> and tends to zero as <span class=\"fl-inline\">z</span> becomes large and negative. The branch change follows the direction of penetration.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 44,
  "why": "<p><b>(a)</b> For the decaying wave, <span class=\"fl-inline\">|E(d)|/|E(0)|=e^{-d/\\delta}</span>. Set this equal to <span class=\"fl-inline\">0&lt;r&lt;1</span> and take logarithms. The model requires <span class=\"fl-inline\">d=\\delta\\ln(1/r)</span>.</p><p><b>(b)</b> Use angular frequency <span class=\"fl-inline\">\\omega=2\\pi f</span>, with <span class=\"fl-inline\">f</span> in hertz. This gives</p><span class=\"fl-display\">\\delta=\\frac{1}{\\sqrt{\\pi f\\mu_0\\sigma}}\\simeq66.1\\,\\mu\\mathrm m .</span><p>Since <span class=\"fl-inline\">\\ln1000\\simeq6.908</span>, the bulk attenuation alone corresponds to <span class=\"fl-inline\">d\\simeq457\\,\\mu\\mathrm m</span>, about <span class=\"fl-inline\">0.46\\,\\mathrm{mm}</span>.</p><p><b>(c)</b> At fixed target the thickness varies as <span class=\"fl-inline\">(\\sigma f)^{-1/2}</span> in this regime. Quadrupling <span class=\"fl-inline\">f</span> halves it if <span class=\"fl-inline\">\\sigma</span> remains constant. Tightening the target by another factor of ten adds <span class=\"fl-inline\">\\delta\\ln10</span> to the original thickness.</p><p><b>(d)</b> This calculation starts at the inner edge of the incident interface and follows a single traveling mode. Entrance and exit reflections, coupling through seams or openings, and the spatial character of the incident field affect actual enclosure transmission. The bulk estimate alone cannot establish enclosure performance.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 45,
  "why": "<p><b>(a)</b> The field magnitude is <span class=\"fl-inline\">|E(z)|=|E_0|e^{-z/\\delta}</span>. The magnetic field has the same decay length. Their phase difference stays constant in the one-way mode, so the averaged Poynting flux scales as their product.</p><span class=\"fl-display\">I(z)=I_0 e^{-2z/\\delta}</span><p><b>(b)</b> At three skin depths the field ratio is <span class=\"fl-inline\">e^{-3}\\simeq0.0498</span>. The intensity ratio is <span class=\"fl-inline\">e^{-6}\\simeq0.00248</span>. That is about <span class=\"fl-inline\">4.98\\%</span> of the field and <span class=\"fl-inline\">0.248\\%</span> of the inward power per area.</p><p><b>(c)</b> Set <span class=\"fl-inline\">2z/\\delta=1</span>, giving <span class=\"fl-inline\">z=\\delta/2</span>. At this point the field itself has fallen only to <span class=\"fl-inline\">e^{-1/2}</span> of its entrance value. Confusing the two lengths gives a factor-of-two error.</p><p><b>(d)</b> For a peak phasor the cycle mean of <span class=\"fl-inline\">\\mathbf J\\cdot\\mathbf E</span> is <span class=\"fl-inline\">\\sigma|E_0|^2e^{-2z/\\delta}/2</span>. Integrating the exponential from zero to <span class=\"fl-inline\">3\\delta</span> and dividing by its integral over the whole half-space gives</p><span class=\"fl-display\">\\frac{Q_{0\\ \\mathrm{to}\\ 3\\delta}}{Q_{\\rm total}}=1-e^{-6}\\simeq0.99752 .</span><p>The missing fraction agrees with the transmitted inward flux at that depth.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 46,
  "why": "<p><b>(a)</b> The ratio of the damping term to the real frequency term is <span class=\"fl-inline\">1/(\\omega\\tau)</span>. Neglect it when <span class=\"fl-inline\">\\omega\\tau\\gg1</span>. Near a zero of the real permittivity even a small imaginary term can matter for the square root.</p><p><b>(b)</b> Define <span class=\"fl-inline\">\\omega_p^2=Ne^2/(m\\epsilon_0)</span>. Dropping damping from the Drude permittivity gives <span class=\"fl-inline\">\\epsilon_r\\simeq1-\\omega_p^2/\\omega^2</span>. Then</p><span class=\"fl-display\">k^2=\\frac{\\omega^2\\epsilon_r}{c^2}\\simeq\\frac{\\omega^2-\\omega_p^2}{c^2}.</span><p><b>(c)</b> At half the plasma frequency <span class=\"fl-inline\">\\epsilon_r=-3</span> and the wave decays into <span class=\"fl-inline\">+z</span> with <span class=\"fl-inline\">k=i\\sqrt3\\,\\omega/c</span>. At twice the plasma frequency <span class=\"fl-inline\">\\epsilon_r=3/4</span> and there is a traveling mode with <span class=\"fl-inline\">n=\\sqrt3/2</span>. Far above the edge the index tends to one in this model.</p><p><b>(d)</b> The squared frequency scales linearly with <span class=\"fl-inline\">N</span>, so quadrupling <span class=\"fl-inline\">N</span> doubles <span class=\"fl-inline\">\\omega_p</span>. The wave at twice the old plasma frequency now sits at the new ideal cutoff <span class=\"fl-inline\">k=0</span>. Residual loss is especially important there.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 47,
  "why": "<p><b>(a)</b> The collision rate is <span class=\"fl-inline\">\\gamma=1/\\tau=10^{14}\\,\\mathrm{s^{-1}}</span>. The scale <span class=\"fl-inline\">\\sigma_0/\\epsilon_0</span> compares dc conduction with vacuum displacement current while the dc approximation holds. The plasma frequency sets the ideal collisionless propagation threshold. The three numbers are consistent with <span class=\"fl-inline\">\\sigma_0/\\epsilon_0=\\omega_p^2\\tau</span>.</p><p><b>(b)</b> At <span class=\"fl-inline\">10^{10}\\,\\mathrm{s^{-1}}</span>, <span class=\"fl-inline\">\\omega\\tau=10^{-4}</span> and <span class=\"fl-inline\">\\epsilon_0\\omega/\\sigma_0=10^{-8}</span>. Both are small, so using real dc conductivity and neglecting displacement current is consistent.</p><p><b>(c)</b> At <span class=\"fl-inline\">10^{15}\\,\\mathrm{s^{-1}}</span>, <span class=\"fl-inline\">\\omega\\tau=10</span> but <span class=\"fl-inline\">\\omega/\\omega_p=0.1</span>. The collisionless estimate <span class=\"fl-inline\">\\epsilon_r\\simeq-99</span> indicates strong evanescence with some damping in the full model. At <span class=\"fl-inline\">10^{17}\\,\\mathrm{s^{-1}}</span> the ratios are <span class=\"fl-inline\">1000</span> and <span class=\"fl-inline\">10</span>, giving <span class=\"fl-inline\">\\epsilon_r\\simeq0.99</span> and propagation.</p><p><b>(d)</b> From low to high frequency the regimes are ordinary skin penetration, a crossover near <span class=\"fl-inline\">\\gamma</span>, mostly evanescent response above <span class=\"fl-inline\">\\gamma</span> but below <span class=\"fl-inline\">\\omega_p</span>, an edge near <span class=\"fl-inline\">\\omega_p</span>, then high-frequency propagation. Use the full complex formula near both crossovers. Extending the dc comparison scale alone past <span class=\"fl-inline\">\\gamma</span> would misclassify the optical regime.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 48,
  "why": "<p><b>(a)</b> Write the index as <span class=\"fl-inline\">a+ib</span>. Its square gives <span class=\"fl-inline\">a^2-b^2=-3</span> and <span class=\"fl-inline\">2ab=4</span>. The modulus gives <span class=\"fl-inline\">a^2+b^2=5</span>. Thus <span class=\"fl-inline\">a^2=1</span>, <span class=\"fl-inline\">b^2=4</span> and <span class=\"fl-inline\">a,b</span> have the same sign. The roots are <span class=\"fl-inline\">1+2i</span> and <span class=\"fl-inline\">-1-2i</span>.</p><p><b>(b)</b> The spatial amplitude is <span class=\"fl-inline\">e^{-\\operatorname{Im}k\\,z}</span>. A passive semi-infinite material with no incident wave from its interior needs the solution decaying for increasing <span class=\"fl-inline\">z</span>. Choose <span class=\"fl-inline\">\\widetilde n=1+2i</span>, so <span class=\"fl-inline\">\\operatorname{Im}k=2\\omega/c</span>.</p><p><b>(c)</b> The amplitude falls to <span class=\"fl-inline\">1/e</span> after <span class=\"fl-inline\">c/(2\\omega)</span>. The other root would give <span class=\"fl-inline\">e^{+2\\omega z/c}</span>, unbounded at large positive depth. In a finite slab the opposite-going term can instead be needed to satisfy a second boundary.</p><p><b>(d)</b> Conjugate the material response to get <span class=\"fl-inline\">\\epsilon_r'=-3-4i</span>. The matching index is <span class=\"fl-inline\">1-2i</span>, so <span class=\"fl-inline\">\\operatorname{Im}k'=-2\\omega/c</span>. Because the spatial exponential now contains <span class=\"fl-inline\">-ik'z</span>, the field has exactly the original decay length.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 49,
  "why": "<p><b>(a)</b> In a local, isotropic, nonmagnetic medium Maxwell's equations imply <span class=\"fl-inline\">k^2=\\epsilon_r(\\omega)\\omega^2/c^2</span>. A bare Drude model supplies one particular function <span class=\"fl-inline\">\\epsilon_r(\\omega)</span>. A poor fit can result from that material function even if the wave and boundary equations are accurate.</p><p><b>(b)</b> The simple model uses one effective mobile carrier population, constant mass and relaxation rate, linear response and a current determined by the field at the same point. It omits resonant transitions between bound or band states and any frequency variation of the relaxation mechanism.</p><p><b>(c)</b> Let <span class=\"fl-inline\">\\epsilon_b</span> describe a smooth background, <span class=\"fl-inline\">\\gamma</span> the carrier rate and <span class=\"fl-inline\">F,\\Gamma&gt;0</span> the bound strength and damping. One extension is</p><span class=\"fl-display\">\\begin{aligned}\\epsilon_r(\\omega)={}&amp;\\epsilon_b-\\frac{\\omega_p^2}{\\omega(\\omega+i\\gamma)}\\\\&amp;+\\frac{F}{\\omega_0^2-\\omega^2-i\\Gamma\\omega}.\\end{aligned}</span><p>The added term contributes a loss peak and associated dispersion around <span class=\"fl-inline\">\\omega_0</span>. It can change the measured reflectance on both sides of the peak.</p><p><b>(d)</b> Constrain <span class=\"fl-inline\">\\sigma_0</span> with a dc measurement and determine the relaxation scale from low-frequency complex conductivity. Measure both optical amplitude and phase over a range spanning the feature. Test whether the same carrier parameters and one bound resonance reproduce the real and imaginary optical response together.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>The lecture's <i>e<sup>iω t</sup></i> convention or this companion's <i>e<sup>−iω t</sup></i> convention earns full credit when the sign of every imaginary response term changes consistently. Equivalent formulations using <b><i>D</i></b>, bound sources, complex conductivity, or complex permittivity are acceptable when they predict the same attenuation and absorbed power. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include driving a dense-material atom with the macroscopic field instead of the local field, averaging indexes linearly, confusing amplitude and intensity attenuation, choosing the growing square root in a passive medium, omitting angular frequency in skin depth, or applying the collisionless plasma limit when damping matters. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
