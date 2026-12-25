Feynman.add('2-17', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 5,
  "why": "<p>Along an oriented circuit, add the tangential driving force per unit charge times each line element.</p><span class=\"fl-display\">\\mathcal E=\\oint_C\\frac{\\mathbf F_{\\rm drive}}{q}\\cdot d\\boldsymbol\\ell.</span><p>The result measures work per charge in volts. In electromagnetic induction the electric and motional contributions are supplied by the Lorentz force law.</p>",
  "other": {
   "A": "<p>Flux has weber units, not volts.</p>",
   "C": "<p>Emf is energy per charge, not net force.</p>",
   "D": "<p>Ohm's law would give voltage as current times resistance, not this ratio.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 5,
  "why": "<p>The charge velocity is the sum of wire velocity and drift along the thin wire. The drift cross field contribution is perpendicular to that wire and drops out of the tangential projection. Thus the electromagnetic emf is</p><span class=\"fl-display\">\\mathcal E=\\oint_C(\\mathbf E+\\mathbf v_{\\rm wire}\\times\\mathbf B)\\cdot d\\boldsymbol\\ell.</span>",
  "other": {
   "A": "<p>This is a scalar and cannot represent force per charge.</p>",
   "B": "<p>Fields and cross product are interchanged.</p>",
   "C": "<p>A magnetic gradient is not the Lorentz velocity force.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 6,
  "why": "<p>The moving rod sweeps area <span class=\"fl-inline\">wv\\,dt</span> in time <span class=\"fl-inline\">dt</span>. Multiplying by the uniform normal field gives the flux change in magnitude. Equivalently, integrate the motional force per charge <span class=\"fl-inline\">vB</span> along the rod.</p><span class=\"fl-display\">|\\mathcal E|=B\\frac{dA}{dt}=Bwv</span><p>Here <span class=\"fl-inline\">dA/dt</span> denotes the positive swept area per second.</p>",
  "other": {
   "B": "<p>Only one bar length enters the line integral.</p>",
   "C": "<p>Faster motion increases emf.</p>",
   "D": "<p>Length scaling and units are wrong.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 6,
  "why": "<p>The contour follows the stationary rails and the moving crossbar. The contacts change which rail points belong to the contour, but the added rail lengths are along the rails. A tangential contour motion contributes nothing to <span class=\"fl-inline\">(\\mathbf v\\times\\mathbf B)\\cdot d\\boldsymbol\\ell</span>. The moving bar supplies the entire swept area rate <span class=\"fl-inline\">wv</span> and the same signed emf as the flux calculation.</p>",
  "other": {
   "A": "<p>External mechanical work supplies energy; magnetic force redirects charge motion.</p>",
   "C": "<p>A conservative electric field has zero circulation around the circuit. It cannot account for the nonzero motional emf by itself.</p>",
   "D": "<p>Flux has units of volt seconds, so its rate of change has the units of emf.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 7,
  "why": "<p>Apply Stokes' theorem to the electric circulation around a fixed contour. The result for arbitrary small surfaces is</p><span class=\"fl-display\">\\nabla\\times\\mathbf E=-\\frac{\\partial\\mathbf B}{\\partial t}.</span><p>This Maxwell–Faraday equation connects local circulation to the field change at fixed position.</p>",
  "other": {
   "A": "<p>Divergence and vector types do not match the induction law.</p>",
   "B": "<p>That is not Maxwell-Faraday and omits current and constants.</p>",
   "D": "<p>Changing magnetic field can create nonzero circulating electric field.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 8,
  "why": "<p>Maxwell–Faraday induction applies to any fixed imaginary contour, including one in vacuum. If the flux through the contour changes, <span class=\"fl-inline\">\\oint\\mathbf E\\cdot d\\boldsymbol\\ell</span> is nonzero. Inserting a wire gives mobile charges a path along which to respond.</p>",
  "other": {
   "B": "<p>Emf can be defined around an imaginary curve with no current.</p>",
   "C": "<p>Net charge is unrelated to existence of induced circulation.</p>",
   "D": "<p>Fields exist in vacuum.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 8,
  "why": "<p>The circulation of a static potential field <span class=\"fl-inline\">-\\nabla\\phi</span> is zero because the potential returns to its starting value. For a fixed loop with changing magnetic flux, <span class=\"fl-inline\">\\oint\\mathbf E\\cdot d\\boldsymbol\\ell=-d\\Phi_B/dt</span> can be nonzero. An induced field therefore need not have a single-valued scalar potential.</p>",
  "other": {
   "B": "<p>Its geometry depends on the changing magnetic field and is often azimuthal.</p>",
   "C": "<p>It accelerates charges.</p>",
   "D": "<p>Both electric fields have volts-per-meter units.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 9,
  "why": "<p>A changing field through a stationary loop produces electric circulation. A wire moving through a steady field can instead have a motional contribution. For a thin material loop these combine as</p><span class=\"fl-display\">\\oint_C(\\mathbf E+\\mathbf v\\times\\mathbf B)\\cdot d\\boldsymbol\\ell=-\\frac{d\\Phi_B}{dt}.</span><p>The compact right-hand side gives the total without separately displaying the two mechanisms.</p>",
  "other": {
   "A": "<p>Charge definition is unchanged.</p>",
   "C": "<p>Lorentz force remains fundamental.</p>",
   "D": "<p>No monopole is involved.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 9,
  "why": "<p>On a thin closed material loop, the velocity used to transport the boundary is the velocity of the conductor itself. The flux derivative then includes both motion and field change. With sliding contacts one must check that the chosen contour accounts for the actual motional contributions.</p>",
  "other": {
   "A": "<p>Resistance affects current, not the emf identity.</p>",
   "B": "<p>A magnetic field can be present. Its strength and the area projected onto it can both vary as the loop evolves.</p>",
   "C": "<p>An arbitrary spatial outline need not follow current-carrying material.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 10,
  "why": "<p>Although stationary brushes define a fixed circuit outline, the disk material passing through that outline is moving. At radius <span class=\"fl-inline\">r</span> its speed is <span class=\"fl-inline\">\\omega r</span>. In an axial field the magnetic force per charge has radial component <span class=\"fl-inline\">\\omega rB</span>, whose integral along the disk can be nonzero despite constant flux through the fixed outline.</p>",
  "other": {
   "A": "<p>Maxwell and Lorentz laws correctly predict the effect.</p>",
   "B": "<p>Ordinary positive resistance can be present.</p>",
   "C": "<p>No monopoles are needed.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 10,
  "why": "<p>For parallel angular velocity and magnetic field, <span class=\"fl-inline\">\\mathbf v=\\omega r\\hat{\\boldsymbol\\varphi}</span> and <span class=\"fl-inline\">\\mathbf v\\times\\mathbf B=\\omega rB\\hat{\\mathbf r}</span>. The rim moves fastest. Integrating all radial contributions gives</p><span class=\"fl-display\">\\mathcal E_{\\rm center\\to rim}=\\int_0^a B\\omega r\\,dr=\\tfrac12 B\\omega a^2.</span><p>Reversing either the rotation or the field reverses this polarity.</p>",
  "other": {
   "A": "<p>The radial integral produces one half, not two.</p>",
   "B": "<p>This has electric-field rather than voltage scaling.</p>",
   "C": "<p>Voltage grows with speed rather than falling.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 11,
  "why": "<p>A rocking contact can transfer the electrical path from one part of a plate to another. The geometric area assigned to a circuit can then change greatly while the plate elements move only slightly. In a steady field the small actual material velocities keep the motional emf small.</p>",
  "other": {
   "B": "<p>Resistance is not the conceptual reason.</p>",
   "C": "<p>A changing magnetic field through a fixed loop does give electric circulation. The difficulty here concerns a change of circuit membership in a steady field.</p>",
   "D": "<p>It is uniform and directed; that is not the issue.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 12,
  "why": "<p>Divide the actual current path into stationary and moving portions. Use the material velocity appropriate to each portion before adding the contributions.</p><span class=\"fl-display\">\\mathcal E=\\sum_j\\int_{C_j}(\\mathbf E+\\mathbf v_j\\times\\mathbf B)\\cdot d\\boldsymbol\\ell.</span><p>For a stationary return lead <span class=\"fl-inline\">\\mathbf v_j=0</span> even when the conducting disk or bar at its contact moves.</p>",
  "other": {
   "B": "<p>Ohm's law needs an emf or field input.</p>",
   "C": "<p>Charge conservation does not determine the driving emf.</p>",
   "D": "<p>That repeats the invalid step.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 12,
  "why": "<p>Orient a fixed circular path positively about the axis. By symmetry the tangential electric field is the same at every point on the circle. Faraday's law gives</p><span class=\"fl-display\">2\\pi rE_\\theta=-\\frac{d}{dt}(\\pi r^2B_{\\rm av}),</span><span class=\"fl-display\">E_\\theta=-\\frac r2\\frac{dB_{\\rm av}}{dt}.</span><p>Here <span class=\"fl-inline\">B_{\\rm av}</span> is the signed area average over the whole enclosed disk.</p>",
  "other": {
   "B": "<p>Dividing the enclosed area by the circumference gives <span class=\"fl-inline\">\\pi r^2/(2\\pi r)=r/2</span>.</p>",
   "C": "<p>Changing enclosed flux produces nonzero circulation.</p>",
   "D": "<p>The time derivative is essential.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 13,
  "why": "<p>The particle's energy changes at the rate <span class=\"fl-inline\">q\\mathbf E\\cdot\\mathbf v</span> because the magnetic force is perpendicular to its velocity. In a betatron the induced <span class=\"fl-inline\">E_\\theta</span> supplies a tangential force, while the local axial magnetic field bends the orbit.</p>",
  "other": {
   "A": "<p>Gravity is negligible and not the accelerator mechanism.</p>",
   "B": "<p>Magnetic force is perpendicular to velocity and does no work.</p>",
   "D": "<p>A single-valued electrostatic potential gives zero loop work.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 13,
  "why": "<p>For a circular orbit of fixed radius, write <span class=\"fl-inline\">p_\\theta</span> for the signed kinetic momentum component along increasing angle. Its rate of change is <span class=\"fl-inline\">qE_\\theta</span>. Integrate the induced field over time.</p><span class=\"fl-display\">\\Delta p_\\theta=q\\int E_\\theta\\,dt=-\\frac{qr}{2}\\Delta B_{\\rm av}.</span><p>Using a signed component keeps the charge and field orientations explicit.</p>",
  "other": {
   "B": "<p>Radius belongs in the numerator and a factor one half is missing.</p>",
   "C": "<p>The induced electric field changes momentum magnitude.</p>",
   "D": "<p>This lacks time or field change and has wrong dimensions.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 14,
  "why": "<p>The momentum direction turns at rate <span class=\"fl-inline\">v/r</span>. Its transverse rate of change is therefore <span class=\"fl-inline\">pv/r</span>, even when the momentum magnitude is relativistic. Equating it to the magnetic bending force gives</p><span class=\"fl-display\">\\frac{pv}{r}=|q|vB_{\\rm orbit},\\qquad p=|q|rB_{\\rm orbit}.</span><p>Here <span class=\"fl-inline\">p=\\gamma mv</span> and <span class=\"fl-inline\">B_{\\rm orbit}</span> is the local field magnitude.</p>",
  "other": {
   "A": "<p>Relativistic momentum is permitted and preferred at high energy.</p>",
   "B": "<p>An extra radius gives wrong dimensions.</p>",
   "C": "<p>Radius scaling is inverted.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 14,
  "why": "<p>In a fixed-radius betatron with negligible losses, the increasing momentum magnitude must satisfy both the bending and accelerating conditions. For an increasing field in the accelerating orientation,</p><span class=\"fl-display\">|q|r\\,\\Delta B_{\\rm orbit}=\\frac{|q|r}{2}\\Delta B_{\\rm av}.</span><p>Canceling the common factors gives <span class=\"fl-inline\">\\Delta B_{\\rm av}=2\\Delta B_{\\rm orbit}</span>. The condition concerns changes, allowing an initial offset.</p>",
  "other": {
   "A": "<p>The accelerating field depends on half the rate of change of the enclosed average. That average must change twice as fast as the orbit field.</p>",
   "B": "<p>A shaped radial profile is required.</p>",
   "C": "<p>Zero fields cannot bend and accelerate a moving charge on the prescribed orbit.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 15,
  "why": "<p>Even at constant speed the electron changes direction, so it accelerates and radiates. At fixed bending radius the radiated power rises rapidly with energy. When radiation losses per turn approach the electrical work supplied per turn, the net energy gain approaches zero.</p>",
  "other": {
   "A": "<p>Their charge remains.</p>",
   "C": "<p>The law remains; radiation adds another energy channel.</p>",
   "D": "<p>Magnetic force remains perpendicular to velocity.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 16,
  "why": "<p>Initially stationary matter can coexist with nonzero electromagnetic momentum density <span class=\"fl-inline\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B</span>. In the charged-disk geometry this density can circulate around the axis. Its moment gives</p><span class=\"fl-display\">\\mathbf L_{\\rm field}=\\int\\mathbf r\\times\\mathbf g\\,dV.</span><p>Ignoring that initial contribution leaves the subsequent mechanical rotation unexplained.</p>",
  "other": {
   "B": "<p>Charge is already included.</p>",
   "C": "<p>Mass affects final speed but not the missing inventory.</p>",
   "D": "<p>No such object is needed.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 16,
  "why": "<p>In vacuum the field momentum per volume is the Poynting vector divided by <span class=\"fl-inline\">c^2</span>. Using <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span> and <span class=\"fl-inline\">\\mu_0\\epsilon_0 c^2=1</span> gives</p><span class=\"fl-display\">\\mathbf g=\\frac{\\mathbf S}{c^2}=\\epsilon_0\\mathbf E\\times\\mathbf B.</span><p>The vector points in the direction of energy flow.</p>",
  "other": {
   "A": "<p>The dot product is scalar and not momentum density.</p>",
   "C": "<p>This vanishes without monopoles and is not momentum.</p>",
   "D": "<p>The fields have different units and cannot simply be added.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 17,
  "why": "<p>A falling flux drives a tangential electric field. For charge <span class=\"fl-inline\">Q</span> carried around a circle of radius <span class=\"fl-inline\">R</span> linking the flux, the torque is</p><span class=\"fl-display\">\\tau_z=QR E_\\varphi=-\\frac{Q}{2\\pi}\\frac{d\\Phi_B}{dt}.</span><p>The mechanical angular momentum gained by matter is balanced by changes in field angular momentum and any transfer to sources or supports.</p>",
  "other": {
   "A": "<p>Resistance dissipates energy but does not create total angular momentum.</p>",
   "B": "<p>There is no exception.</p>",
   "C": "<p>The induced field is tangent to the charge orbit, so each tangential electric force has a lever arm about the rotation axis.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 17,
  "why": "<p>If the decay time approaches the time for light to traverse the apparatus, the field cannot adjust everywhere instantaneously. For a volume with no external torque the accounting becomes</p><span class=\"fl-display\">\\Delta\\mathbf L_{\\rm matter}+\\Delta\\mathbf L_{\\rm field}+\\mathbf L_{\\rm out}=0.</span><p>Outgoing radiation can carry part of the original angular momentum across the boundary.</p>",
  "other": {
   "A": "<p>Faster flux change generally increases its magnitude.</p>",
   "B": "<p>Conservation still includes radiation.</p>",
   "D": "<p>Initial static fields are unchanged by later decay rate.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 18,
  "why": "<p>In uniform rotation with sinusoidal linkage <span class=\"fl-inline\">\\lambda=\\lambda_0\\cos\\omega t</span>, the induced emf is <span class=\"fl-inline\">\\mathcal E=\\omega\\lambda_0\\sin\\omega t</span>. Flux crosses zero where the magnitude of its slope is largest, so those are the instants of peak emf.</p>",
  "other": {
   "A": "<p>Its derivative is zero there.</p>",
   "B": "<p>Open circuit can have nonzero emf.</p>",
   "C": "<p>Stopping removes flux change.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 18,
  "why": "<p>Use the projected area of one turn, <span class=\"fl-inline\">S\\cos\\omega t</span>, for a coil starting with its normal along the field. With <span class=\"fl-inline\">N</span> linked turns,</p><span class=\"fl-display\">\\mathcal E=-\\frac d{dt}(NBS\\cos\\omega t)</span><span class=\"fl-display\">=NBS\\omega\\sin\\omega t.</span><p>The peak magnitude is <span class=\"fl-inline\">NBS\\omega</span> and does not depend on a load current.</p>",
  "other": {
   "A": "<p>That is a torque-related factor containing current, not open-circuit emf.</p>",
   "B": "<p>Faster rotation increases emf.</p>",
   "D": "<p>Area scaling and units are wrong.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 19,
  "why": "<p>In the rotating conductor the magnetic force on moving charges separates them. Surface charges on the stationary leads establish the electric field and terminal potentials sensed by a high-impedance meter. This explanation assumes a compact quasistatic circuit and leads that link negligible additional changing flux.</p>",
  "other": {
   "A": "<p>The meter may sit where the magnetic field is negligible.</p>",
   "B": "<p>It responds to electrical potential difference, not flux itself.</p>",
   "D": "<p>Stationary leads and slip contacts can carry the terminal potential.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 19,
  "why": "<p>In periodic steady operation there is no net change in stored energy over one cycle. For an ideal lossless generator,</p><span class=\"fl-display\">\\langle P_{\\rm shaft}\\rangle=\\frac1T\\int_0^T\\mathcal E(t)I(t)\\,dt.</span><p>Average the product. A sinusoidal voltage and current can each have zero mean while their product has positive mean.</p>",
  "other": {
   "A": "<p>The prime mover works on the conductors while magnetic forces mediate transfer.</p>",
   "C": "<p>This has resistance units, not power units.</p>",
   "D": "<p>Load power is part of the electrical output.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 20,
  "why": "<p>At fixed angular speed the required mean shaft torque is <span class=\"fl-inline\">\\langle P_{\\rm mech}\\rangle/\\omega</span>. When a resistive load draws more current at the same voltage it receives more real power. The increased electromagnetic reaction torque must be balanced by the drive to maintain speed.</p>",
  "other": {
   "A": "<p>Its material inertia need not change.</p>",
   "B": "<p>A passive load consumes rather than supplies power.</p>",
   "D": "<p>The field-current interaction creates the reaction torque.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 21,
  "why": "<p>For instantaneous conversion choose positive input shaft torque to balance the electromagnetic reaction. In the sinusoidal coil model this gives</p><span class=\"fl-display\">\\tau_{\\rm drive}\\omega=NI BS\\omega\\sin\\theta=\\mathcal E I.</span><p>The equality describes conversion between mechanical and electrical power. Energy storage or losses would require additional terms in a terminal power balance.</p>",
  "other": {
   "B": "<p>A loaded generator has both.</p>",
   "C": "<p>Magnetic flux scale alone is not power.</p>",
   "D": "<p>Voltage divided by current is resistance.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 21,
  "why": "<p>In the resistive limit the induced emf is <span class=\"fl-inline\">Bwv</span>, so the current is proportional to the signed velocity. The reaction force satisfies <span class=\"fl-inline\">Fv=-I^2R</span>. Reversing the motion reverses the current and force, while the mechanical energy loss remains positive for nonzero speed.</p>",
  "other": {
   "A": "<p>That would create energy rather than dissipate it.</p>",
   "B": "<p>That would diverge at rest despite zero motional emf.</p>",
   "C": "<p>Both determine current and force.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 22,
  "why": "<p>The current magnitude is <span class=\"fl-inline\">I=Bwv/R</span>. In the perpendicular geometry, integrate the magnetic force along the bar to obtain</p><span class=\"fl-display\">|F|=BIw=\\frac{B^2w^2v}{R}.</span><p>One field factor sets the induced current. The second converts that current into force. The power check gives <span class=\"fl-inline\">|F|v=I^2R</span>.</p>",
  "other": {
   "A": "<p>The speed and resistance dependences are reversed.</p>",
   "C": "<p>This is current rather than force.</p>",
   "D": "<p>Only one factor of speed enters the linear resistive regime.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 22,
  "why": "<p>In a calibrated induction meter the cycle-averaged driving torque tracks real power. A speed-dependent braking torque balances it, so disk speed tracks power under steady conditions. The revolution count accumulates that speed and therefore measures</p><span class=\"fl-display\">W=\\int_{t_1}^{t_2}P(t)\\,dt.</span><p>A constant load of <span class=\"fl-inline\">500\\,\\mathrm W</span> for two hours registers <span class=\"fl-inline\">1\\,\\mathrm{kWh}</span>.</p>",
  "other": {
   "A": "<p>A voltmeter measures voltage; the meter combines voltage and current over time.</p>",
   "B": "<p>That has neither energy units nor the intended meaning.</p>",
   "D": "<p>Flux is part of the mechanism, not the billed quantity.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 23,
  "why": "<p>The first long solenoid gives an approximately uniform interior field <span class=\"fl-inline\">B_1=\\mu_0 n_1I_1</span>. Each of the <span class=\"fl-inline\">n_2\\ell</span> overlapping turns of the second links flux <span class=\"fl-inline\">B_1A</span>. Divide the total linkage by <span class=\"fl-inline\">I_1</span>.</p><span class=\"fl-display\">|M|=\\frac{n_2\\ell B_1A}{I_1}=\\mu_0 n_1n_2A\\ell.</span><p>Interchanging the two windings leaves the magnitude unchanged.</p>",
  "other": {
   "A": "<p>All winding and length dependences are inverted.</p>",
   "C": "<p>This lacks inductance units and field geometry.</p>",
   "D": "<p>Mutual linkage grows, not shrinks, with secondary turns.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 23,
  "why": "<p>Inductance is flux linkage per current. Equivalently, <span class=\"fl-inline\">|\\mathcal E|=L|dI/dt|</span> shows that a change of one ampere per second through one henry induces one volt in magnitude.</p><span class=\"fl-display\">1\\,\\mathrm H=1\\,\\mathrm{Wb/A}=1\\,\\mathrm{V\\,s/A}.</span>",
  "other": {
   "A": "<p>Tesla measures magnetic field.</p>",
   "B": "<p>That is a volt, not an inductance.</p>",
   "C": "<p>Coulomb measures charge.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 24,
  "why": "<p>In vacuum, let <span class=\"fl-inline\">r_{12}=|\\mathbf r_1-\\mathbf r_2|</span> be the separation of two oriented wire elements. For distinct loops the mutual coefficient is</p><span class=\"fl-display\">M=\\frac{\\mu_0}{4\\pi}\\oint_{C_1}\\oint_{C_2}\\frac{d\\boldsymbol\\ell_1\\cdot d\\boldsymbol\\ell_2}{r_{12}}.</span><p>The distance and the dot product are symmetric when the loop labels are exchanged. Hence <span class=\"fl-inline\">M_{12}=M_{21}</span> for consistent orientations.</p>",
  "other": {
   "A": "<p>Separated circuits can have nonzero reciprocal coupling.</p>",
   "C": "<p>Mutual coupling is not generally the sum of self-inductances.</p>",
   "D": "<p>A consistent dot or orientation convention permits a common signed mutual inductance.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 25,
  "why": "<p>In a lossless linear system at fixed geometry, magnetic coenergy <span class=\"fl-inline\">W'</span> equals stored magnetic energy. Its current derivatives give the flux linkages <span class=\"fl-inline\">\\lambda_i=\\partial W'/\\partial I_i</span>. Equality of mixed derivatives therefore implies</p><span class=\"fl-display\">\\frac{\\partial\\lambda_1}{\\partial I_2}=\\frac{\\partial\\lambda_2}{\\partial I_1}.</span><p>These derivatives are the mutual coefficients.</p>",
  "other": {
   "A": "<p>Magnetic fields extend through space.</p>",
   "B": "<p>Reciprocity does not require equal resistance.</p>",
   "D": "<p>Inductance relates linkage to current and emf to current rate.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 25,
  "why": "<p>Isolate the linkage produced by the winding's own current. For fixed geometry and a linear magnetic response it is proportional to that current.</p><span class=\"fl-display\">\\lambda_{\\rm self}=LI,\\qquad L=\\frac{d\\lambda_{\\rm self}}{dI}.</span><p>The derivative gives the same constant even at <span class=\"fl-inline\">I=0</span>, where the ratio would be undefined.</p>",
  "other": {
   "A": "<p>This has voltage units, not henries.</p>",
   "B": "<p>Current rate is not a geometric circuit property.</p>",
   "D": "<p>That is resistive power.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 26,
  "why": "<p>Write the two flux linkages as <span class=\"fl-inline\">\\Lambda_1=L_1I_1+MI_2</span> and <span class=\"fl-inline\">\\Lambda_2=MI_1+L_2I_2</span>. For fixed coils the coefficients stay constant. Faraday’s law gives <span class=\"fl-inline\">\\mathcal E_i=-d\\Lambda_i/dt</span>, so each coil responds to its own current change and the other coil’s current change.</p><span class=\"fl-display\">\\mathcal E_1=-L_1\\dot I_1-M\\dot I_2,\\qquad\\mathcal E_2=-M\\dot I_1-L_2\\dot I_2.</span><p>For example, if only the first current ramps up, the second coil develops <span class=\"fl-inline\">-M\\dot I_1</span> even when its own current stays fixed.</p>",
  "other": {
   "A": "<p>The other winding changes the linkage too. These formulas work for uncoupled coils or when the omitted derivatives vanish.</p>",
   "B": "<p>A fixed current in the other winding can produce a voltage drop across its own resistance, but it produces no changing flux in this winding.</p>",
   "D": "<p>These sums are flux linkages in weber turns. An induced emf in volts requires the negative time derivative of that linkage.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 26,
  "why": "<p>Compare the ideal inductor relation with Newton's law for a constant mass,</p><span class=\"fl-display\">V=L\\,\\frac{dI}{dt},\\qquad F=m\\,\\frac{dv}{dt}.</span><p>With voltage corresponding to force, current corresponds to velocity. The integrated current, charge, then plays the role of position.</p>",
  "other": {
   "A": "<p>Resistance corresponds to damping.</p>",
   "C": "<p>Current is the evolving rate-like state variable here.</p>",
   "D": "<p>Capacitor charge is the closer positional analogue.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 27,
  "why": "<p>In the force–voltage analogy the same applied voltage produces a smaller current slope when <span class=\"fl-inline\">L</span> is larger, just as the same force produces smaller acceleration for larger mass. The energy comparison confirms the mapping,</p><span class=\"fl-display\">\\tfrac12 LI^2\\ \\longleftrightarrow\\ \\tfrac12 mv^2.</span>",
  "other": {
   "A": "<p>Resistance maps to viscous damping.</p>",
   "B": "<p>Current maps to velocity.</p>",
   "D": "<p>Charge is an integrated electrical coordinate, not inertia parameter.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 27,
  "why": "<p>Integrating the voltage law for constant inductance gives <span class=\"fl-inline\">\\Delta(LI)=\\int V\\,dt</span>. It resembles the impulse relation <span class=\"fl-inline\">\\Delta(mv)=\\int F\\,dt</span>. The units distinguish the quantities,</p><span class=\"fl-display\">[LI]=\\mathrm{V\\,s}=\\mathrm{Wb},\\qquad [mv]=\\mathrm{kg\\,m/s}.</span><p>Flux linkage is a useful circuit analog of momentum.</p>",
  "other": {
   "B": "<p>Inductance has henry units.</p>",
   "C": "<p>Analogies are useful when their limits are stated.</p>",
   "D": "<p>It is generally nonzero when current flows.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 28,
  "why": "<p>The passive input power is <span class=\"fl-inline\">P=iV=iL\\,di/dt</span> for an ideal linear inductor. Integrate from zero to the final current.</p><span class=\"fl-display\">U=\\int_0^I Li\\,di=\\tfrac12 LI^2.</span><p>The factor of one half accounts for building up the current from zero. Reversing the final current leaves the stored energy unchanged.</p>",
  "other": {
   "A": "<p>This has neither correct scaling nor units.</p>",
   "B": "<p>This is flux linkage and has the wrong units for energy.</p>",
   "C": "<p>The dependence on inductance is reversed.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 29,
  "why": "<p>For a localized steady current distribution in vacuum, the circuit energy equals the integral of magnetic field energy,</p><span class=\"fl-display\">\\tfrac12 LI^2=\\int_{\\rm space}\\frac{B^2}{2\\mu_0}\\,dV.</span><p>In a long air-core solenoid most of this energy occupies the bore, even though charge flows mainly in the winding.</p>",
  "other": {
   "A": "<p>The field extends beyond the conductor.</p>",
   "B": "<p>Sources do work while building the field.</p>",
   "C": "<p>An isolated ideal current can retain field energy.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 29,
  "why": "<p>Each linkage includes the current in the other loop. Substitute <span class=\"fl-inline\">\\lambda_1=L_1I_1+MI_2</span> and <span class=\"fl-inline\">\\lambda_2=MI_1+L_2I_2</span> into the linear energy formula.</p><span class=\"fl-display\">U=\\tfrac12(I_1\\lambda_1+I_2\\lambda_2)</span><span class=\"fl-display\">=\\tfrac12L_1I_1^2+\\tfrac12L_2I_2^2+MI_1I_2.</span><p>The two half-weighted mutual contributions combine into one signed cross term.</p>",
  "other": {
   "A": "<p>Stored energy must vanish when both currents vanish.</p>",
   "B": "<p>This is not symmetric and has incorrect scaling.</p>",
   "D": "<p>These are linkage-like terms and lack energy dimensions.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 30,
  "why": "<p>The overlap term is proportional to <span class=\"fl-inline\">\\int\\mathbf B_1\\cdot\\mathbf B_2\\,dV</span> in vacuum. Opposing fields reduce the sum of the self-energies. For two identical perfectly coupled windings with equal opposing currents, the cross term can cancel both self terms exactly, giving zero total energy.</p>",
  "other": {
   "B": "<p>Passive self-inductances are positive.</p>",
   "C": "<p>Reciprocity concerns equality of mutual coefficients, not their orientation sign.</p>",
   "D": "<p>Passivity forbids an unbounded negative quadratic.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 30,
  "why": "<p>For fixed currents the appropriate force follows from the positive coordinate derivative of magnetic coenergy. With both self-inductances constant, only the interaction term depends on <span class=\"fl-inline\">x</span>.</p><span class=\"fl-display\">F_x=\\left(\\frac{\\partial W'}{\\partial x}\\right)_{I_1,I_2}=I_1I_2\\frac{dM}{dx}.</span><p>The force reverses if just one current reverses.</p>",
  "other": {
   "B": "<p>Changing coupling is what produces position-dependent interaction.</p>",
   "C": "<p>This lacks any geometry derivative and has wrong units.</p>",
   "D": "<p>This has incorrect dependence and units.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 31,
  "why": "<p>For a single linear winding with current held constant, <span class=\"fl-inline\">d\\lambda=I\\,dL</span>. The source delivers <span class=\"fl-inline\">I\\,d\\lambda=I^2dL</span> and the field stores only <span class=\"fl-inline\">\\tfrac12 I^2dL</span>. The difference is mechanical work,</p><span class=\"fl-display\">F_x\\,dx=I\\,d\\lambda-dU_B=\\tfrac12 I^2dL.</span><p>Taking the negative derivative of stored field energy alone would give the wrong sign.</p>",
  "other": {
   "A": "<p>Force is an energy derivative and has different units.</p>",
   "C": "<p>Inductance and mutual inductance can depend on position.</p>",
   "D": "<p>Idealized or feedback-controlled current sources are common models.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 31,
  "why": "<p>Nonnegative energy is required for every current pair. With <span class=\"fl-inline\">L_1&gt;0</span>, choose <span class=\"fl-inline\">I_1=-MI_2/L_1</span> to minimize the energy for fixed <span class=\"fl-inline\">I_2</span>. Then</p><span class=\"fl-display\">U_{\\min}=\\tfrac12\\left(L_2-\\frac{M^2}{L_1}\\right)I_2^2.</span><p>The coefficient must be nonnegative, giving <span class=\"fl-inline\">M^2\\le L_1L_2</span>. This is the determinant condition on the inductance matrix.</p>",
  "other": {
   "A": "<p>Geometry does not impose this equality and it often violates the bound.</p>",
   "C": "<p>That permits a current combination with negative unbounded quadratic energy.</p>",
   "D": "<p>Ordinary linked coils have nonzero mutual inductance.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 32,
  "why": "<p>Divide <span class=\"fl-inline\">M^2\\le L_1L_2</span> by the positive product of self-inductances. This gives <span class=\"fl-inline\">k^2\\le1</span>, hence <span class=\"fl-inline\">|k|\\le1</span>. Both signs of <span class=\"fl-inline\">k</span> are possible and ideal complete coupling reaches unit magnitude.</p>",
  "other": {
   "B": "<p>Any larger magnitude would allow negative total magnetic energy for a suitable combination of currents.</p>",
   "C": "<p>That expression generally has units, whereas <i>k</i> is dimensionless.</p>",
   "D": "<p>This violates nonnegative energy.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 33,
  "why": "<p>Begin with the actual path and material velocity at each contact. Compare the integral of <span class=\"fl-inline\">\\mathbf E+\\mathbf v_{\\rm material}\\times\\mathbf B</span> with a flux derivative only after checking the moving boundary. Then account for source work, field energy, reaction forces and any angular momentum carried by the fields.</p>",
  "other": {
   "A": "<p>External drives and electric fields must be included.</p>",
   "B": "<p>That fails in classic contact-changing exceptions.</p>",
   "C": "<p>Field energy and angular momentum can be essential system variables.</p>"
  }
 },
 "FRQ-01": {
  "page": 33,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">+x</span> point right, <span class=\"fl-inline\">+y</span> up the page and <span class=\"fl-inline\">+z</span> out of it. The moving bar is the right side of the circuit. A counterclockwise traversal goes upward along it, and <span class=\"fl-inline\">\\mathbf B=-B\\hat{\\mathbf z}</span> gives</p><span class=\"fl-display\">\\mathbf v\\times\\mathbf B=vB\\hat{\\mathbf y}.</span><p>Only the bar moves and the steady applied field produces no transformer circulation. Neglect self-induction, so the emf is</p><span class=\"fl-display\">\\mathcal E=\\int_{\\rm bar}vB\\,dy=Bwv.</span><p><b>(b)</b> With the out-of-page normal and a fixed return wire at <span class=\"fl-inline\">x=0</span>, the flux through the rectangle is</p><span class=\"fl-display\">\\Phi_B=-Bwx,\\qquad-\\dot\\Phi_B=Bw\\dot x=Bwv.</span><p>The moving contacts change which points of the rails belong to the loop. That change is tangential to the rails and adds no swept area or motional emf. The bar accounts for the whole flux change, agreeing with part (a).</p><p><b>(c)</b> The conventional current <span class=\"fl-inline\">I=Bwv/R</span> travels upward through the bar. The magnetic force is</p><span class=\"fl-display\">\\mathbf F=Iw\\hat{\\mathbf y}\\times(-B\\hat{\\mathbf z})</span><span class=\"fl-display\">=-\\frac{B^2w^2}{R}v\\hat{\\mathbf x}.</span><p>The drag points to the left. Reversing the field alone reverses the current as well, preserving the physical drag. Reversing the motion reverses the drag.</p><p><b>(d)</b> At constant speed the pull cancels the drag. Its mechanical power becomes heat,</p><span class=\"fl-display\">P_{\\rm pull}=\\frac{B^2w^2v^2}{R}=\\left(\\frac{Bwv}{R}\\right)^2R=I^2R.</span><p>For a carrier with full velocity <span class=\"fl-inline\">\\mathbf u</span>, the magnetic power <span class=\"fl-inline\">q\\mathbf u\\cdot(\\mathbf u\\times\\mathbf B)</span> vanishes. The external agent does work on the moving lattice, and the constraints and electric fields couple that motion to the current.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose a traversal and normal. Find the force per unit charge along the bar. Integrate over the moving length.</li><li><b>Part (b), 3 points.</b> Use the signed flux. Differentiate the changing area. Reconcile the two results with the sliding contacts.</li><li><b>Part (c), 3 points.</b> Determine the current. Compute the force magnitude. Establish its direction.</li><li><b>Part (d), 3 points.</b> Compute pull power. Match it to resistive heating. Explain the point-charge identity and source of energy.</li></ul><h4>Alternative approach</h4><p>A clockwise traversal reverses the chosen normal, signed flux, emf and current coordinate. It also reverses the directed length used in the force calculation, so the predicted physical current and drag are unchanged. A field-energy treatment can give the same result.</p><h4>Common errors</h4><p>A flux sign requires an orientation. Treating the rails as a permanently fixed set of circuit elements misses how the sliding contacts change the path. A force must be multiplied by speed before comparison with power.</p>"
 },
 "FRQ-02": {
  "page": 35,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">B(t)</span> be positive along the chosen normal and use its right-hand circulation direction. On a stationary circle inside the field region, symmetry makes <span class=\"fl-inline\">E_\\theta</span> constant along the path. Thus</p><span class=\"fl-display\">2\\pi r E_\\theta=-\\frac d{dt}[\\pi r^2B(t)],</span><span class=\"fl-display\">E_\\theta(r)=-\\frac r2\\frac{dB}{dt}\\qquad(r&lt;a).</span><p>The field goes smoothly to zero on the axis.</p><p><b>(b)</b> For an exterior circle only the disk of radius <span class=\"fl-inline\">a</span> contributes changing flux. The circumference still grows with <span class=\"fl-inline\">r</span>, giving</p><span class=\"fl-display\">2\\pi r E_\\theta=-\\pi a^2\\frac{dB}{dt},\\qquad</span><span class=\"fl-display\">E_\\theta(r)=-\\frac{a^2}{2r}\\frac{dB}{dt}\\qquad(r&gt;a).</span><p>Both expressions meet at <span class=\"fl-inline\">r=a</span>. The exterior field can be nonzero even when the local time derivative of <span class=\"fl-inline\">\\mathbf B</span> vanishes there.</p><p><b>(c)</b> Maxwell–Faraday's law applies to a fixed curve in empty space. A wire supplies charges that respond to the field. During a flux ramp the circulation is nonzero, whereas any single-valued electrostatic potential gives</p><span class=\"fl-display\">\\oint_C(-\\nabla\\phi)\\cdot d\\boldsymbol\\ell=0.</span><p>Thus a single such potential cannot describe the complete induced field.</p><p><b>(d)</b> An exterior wire loop of resistance <span class=\"fl-inline\">R</span> has induced emf and, in the resistive limit, current</p><span class=\"fl-display\">\\mathcal E=-\\pi a^2\\dot B,\\qquad I=\\frac{\\mathcal E}{R}.</span><p>The emf is independent of the outer radius, though the wire resistance need not be. Joule heat <span class=\"fl-inline\">I^2R</span> is supplied by the driving apparatus or released field energy. If loop inductance matters, solve <span class=\"fl-inline\">L\\dot I+RI=\\mathcal E</span> instead.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose a positive normal and traversal. Evaluate the interior flux derivative. Find the signed azimuthal field.</li><li><b>Part (b), 3 points.</b> Use the correct flux area. Divide by the actual circumference. Explain the inverse-radius or matching check.</li><li><b>Part (c), 3 points.</b> Explain why no conductor is required. State the nonzero circulation condition. Compare with a single-valued potential.</li><li><b>Part (d), 3 points.</b> Calculate the emf. Use a stated circuit approximation. Account for the heat through external work or stored energy.</li></ul><h4>Alternative approach</h4><p>Integrating the actual field over the disk works for a nonuniform profile as well. Cylindrical symmetry still permits <span class=\"fl-inline\">2\\pi r E_\\theta</span> on the circulation side.</p><h4>Common errors</h4><p>Using the field at the outer wire to estimate the enclosed flux can predict zero even when the inner flux is changing. A closed circulation uses the whole spanning surface.</p>"
 },
 "FRQ-03": {
  "page": 36,
  "why": "<p><b>(a)</b> For a thin conducting path choose its instantaneous positive orientation. In the wire model carrier drift is tangential to the conductor, so its magnetic force has zero projection along the wire. The electromagnetic emf is</p><span class=\"fl-display\">\\mathcal E=\\oint_C(\\mathbf E+\\mathbf v_{\\rm mat}\\times\\mathbf B)\\cdot d\\boldsymbol\\ell.</span><p>The electric part can include induction from a changing field. The other term uses the actual material velocity of the conductor.</p><p><b>(b)</b> For a closed curve moving with velocity <span class=\"fl-inline\">\\mathbf u</span>, the flux change contains the explicit field change and a strip swept by the boundary. With compatible orientations and <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span>,</p><span class=\"fl-display\">\\frac{d\\Phi_B}{dt}=\\int_{S(t)}\\partial_t\\mathbf B\\cdot d\\mathbf a</span><span class=\"fl-display\">{}-\\oint_{C(t)}(\\mathbf u\\times\\mathbf B)\\cdot d\\boldsymbol\\ell.</span><p>Maxwell–Faraday turns the first integral into <span class=\"fl-inline\">-\\oint\\mathbf E\\cdot d\\boldsymbol\\ell</span>. For a material loop <span class=\"fl-inline\">\\mathbf u=\\mathbf v_{\\rm mat}</span>, so <span class=\"fl-inline\">\\mathcal E=-d\\Phi_B/dt</span>.</p><p><b>(c)</b> Contacts can move the drawn path between different pieces of metal. The correction left by using a geometrically chosen <span class=\"fl-inline\">\\mathbf u</span> is</p><span class=\"fl-display\">\\mathcal E+\\dot\\Phi_B</span><span class=\"fl-display\">=\\oint[(\\mathbf v_{\\rm mat}-\\mathbf u)\\times\\mathbf B]\\cdot d\\boldsymbol\\ell.</span><p>A purely tangential difference contributes zero on a rail. A rotating disk can move across a fixed radial path, giving a finite correction even with constant geometric flux. A rocking contact can instead cause a large geometric change for little material motion.</p><p><b>(d)</b> Draw the conductors, contacts and actual current path. Label local material velocity and choose the traversal and normal. Compute electric circulation and each motional contribution. Use a flux derivative for the total only after checking the boundary motion. Solve the circuit for current, then compare mechanical and source work with heating and changes of stored energy. Check forces, angular momentum and a limiting case where relevant.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the oriented integral. Interpret the electric part. Distinguish conductor motion from carrier drift.</li><li><b>Part (b), 3 points.</b> Identify the explicit field change. Include the oriented boundary motion. Use material motion and Maxwell–Faraday to recover the rule.</li><li><b>Part (c), 3 points.</b> Identify the two velocities. Explain why the mismatch can affect emf. Give a concrete example.</li><li><b>Part (d), 3 points.</b> Trace and orient the conducting path. Determine the emf and circuit response. Apply an independent conservation check.</li></ul><h4>Alternative approach</h4><p>A direct calculation piece by piece is equivalent to evaluating the transport correction. One can also derive the surface change using a moving-surface transport theorem.</p><h4>Common errors</h4><p>An arbitrary fixed contour gives the electric circulation by Maxwell–Faraday. It need not give the physical emf of a moving conductor that passes through the contour.</p>"
 },
 "FRQ-04": {
  "page": 37,
  "why": "<p><b>(a)</b> At radius <span class=\"fl-inline\">r</span>, the disk material moves at <span class=\"fl-inline\">\\omega r\\hat{\\boldsymbol\\varphi}</span>. For a field <span class=\"fl-inline\">B\\hat{\\mathbf z}</span> the magnetic force per unit charge is <span class=\"fl-inline\">B\\omega r\\hat{\\mathbf r}</span>. Its radial component grows with distance from the axis.</p><span class=\"fl-display\">\\mathcal E_{\\rm center\\to rim}=\\int_0^a B\\omega r\\,dr</span><span class=\"fl-display\">=\\frac12 B\\omega a^2.</span><p>The average tangential speed along a radius is half the rim speed.</p><p><b>(b)</b> With both axial vectors upward, positive charge is driven outward. At open circuit the induced charge separation creates an inward electric field that balances this force per charge. Thus</p><span class=\"fl-display\">V_{\\rm rim}-V_{\\rm axle}=-\\int_0^a E_r\\,dr</span><span class=\"fl-display\">=\\tfrac12 B\\omega a^2&gt;0.</span><p>Electrons shift inward. Reversing one of field or rotation interchanges the polarity. Reversing both leaves it unchanged.</p><p><b>(c)</b> The spatial outline through the stationary brushes and a radial line can remain fixed. Maxwell–Faraday correctly gives <span class=\"fl-inline\">\\oint\\mathbf E\\cdot d\\boldsymbol\\ell=0</span> for this steady flux. The disk material moves across the radius, so the magnetic part <span class=\"fl-inline\">\\mathbf v_{\\rm mat}\\times\\mathbf B</span> still drives current. The fixed-contour electric circulation omits that contribution.</p><p><b>(d)</b> With negligible disk and contact resistance the load draws <span class=\"fl-inline\">I=B\\omega a^2/(2R)</span>. A radial current element has tangential magnetic force of magnitude <span class=\"fl-inline\">IB\\,dr</span>. Taking its moment about the axis gives the total opposing torque magnitude</p><span class=\"fl-display\">|\\tau|=\\int_0^a rIB\\,dr=\\frac{IBa^2}{2}</span><span class=\"fl-display\">=\\frac{B^2\\omega a^4}{4R}.</span><p>The drive must supply <span class=\"fl-inline\">|\\tau|\\omega=I\\mathcal E=I^2R</span> to maintain speed.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Obtain the local rotation velocity. Find the radial force per charge. Integrate over the radius.</li><li><b>Part (b), 3 points.</b> Determine the radial magnetic force direction. Relate charge separation to the opposing electric field. Identify the higher-potential terminal.</li><li><b>Part (c), 3 points.</b> State what the fixed flux measures. Identify the motion through the contact path. Recover the missing term without changing Maxwell–Faraday.</li><li><b>Part (d), 3 points.</b> Determine the load current. Obtain the braking torque and direction. Check mechanical power against electrical heating.</li></ul><h4>Alternative approach</h4><p>A direct radial force integration for the torque is acceptable. Sign conventions based on a downward common direction also earn full credit if the stated polarity follows the cross product.</p><h4>Common errors</h4><p>Using the rim speed at every radius doubles the emf. In a steady loaded disk the radial current and induced magnetic force exert a reaction torque even though the fixed geometric flux stays constant.</p>"
 },
 "FRQ-05": {
  "page": 39,
  "why": "<p><b>(a)</b> As the plates rock, the points where they touch can migrate across the surfaces. The electrical path can transfer between parts of the plates separated by a large distance. The area enclosed by an outline through successive contacts can therefore change substantially while any given point of metal moves only a short distance.</p><p><b>(b)</b> In a steady applied field the electric circulation around a fixed instantaneous contour vanishes if induced self-fields and contact sources are negligible. Let <span class=\"fl-inline\">v_{\\max}</span> bound the actual material speeds and <span class=\"fl-inline\">\\ell</span> bound the length of the moving path. Then</p><span class=\"fl-display\">|\\mathcal E_{\\rm mot}|\\le\\int|\\mathbf v_{\\rm mat}\\times\\mathbf B|\\,d\\ell</span><span class=\"fl-display\">\\le Bv_{\\max}\\ell.</span><p>The motional emf must approach zero with the material speed. A large change of geometric area alone does not determine its rate.</p><p><b>(c)</b> Using a geometric flux derivative for the total emf assumes that its boundary motion gives the same motional integral as the material motion. A persistent thin circuit satisfies this automatically. Here the contact path uses different metal at successive instants. The velocity of the drawn line can have a transverse component unrelated to that of the conductor, so equality must be checked.</p><p><b>(d)</b> Track material markers and contact locations separately over the same stroke at several rocking speeds. Compare the voltage measured with a high-impedance meter and controlled stationary leads against two predictions, <span class=\"fl-inline\">-B\\,dA_{\\rm drawn}/dt</span> with signed normal field and the material-velocity integral. Check both magnitude and polarity. Both estimates might shrink as rocking slows, so compare their coefficients at matched positions or integrate over a stroke. Reverse the field and measure zero-motion contact offsets to isolate the magnetic signal.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Describe migration of the contact. Distinguish the locus of contact from the metal. Explain the apparent area change.</li><li><b>Part (b), 3 points.</b> Exclude explicit magnetic-field change. Estimate the actual motional integral. Take the small-speed limit with bounded geometry.</li><li><b>Part (c), 3 points.</b> State the condition for equality. Identify the failed assumption at the contact. Explain which local laws still apply.</li><li><b>Part (d), 3 points.</b> Measure contact motion and material motion independently. Compare quantitative predictions with voltage. Include field reversal or offset controls.</li></ul><h4>Alternative approach</h4><p>Any contact-switching apparatus with a documented material-path analysis is acceptable. A finite-element or piecewise line-integral proposal can replace the laboratory design.</p><h4>Common errors</h4><p>A large change of area need not be rapid. Merely observing the voltage vanish in the slow limit may not distinguish the two predictions. Compare them for the same time history.</p>"
 },
 "FRQ-06": {
  "page": 40,
  "why": "<p><b>(a)</b> Choose <span class=\"fl-inline\">+\\hat{\\mathbf z}</span> for the magnetic axis and positive circulation by the right-hand rule. For a fixed circular orbit let <span class=\"fl-inline\">B_{\\rm av}</span> be the signed average axial field over the enclosed disk. Axial symmetry and Faraday's law give</p><span class=\"fl-display\">2\\pi r E_\\theta=-\\frac d{dt}(\\pi r^2B_{\\rm av}),</span><span class=\"fl-display\">E_\\theta=-\\frac r2\\dot B_{\\rm av}.</span><p>The electron charge enters when the field acts on the particle.</p><p><b>(b)</b> For an electron moving in the positive azimuthal direction while <span class=\"fl-inline\">B_{\\rm av}</span> grows along <span class=\"fl-inline\">+z</span>, the tangential electric force is forward because <span class=\"fl-inline\">q=-e</span>. At fixed radius with negligible radiation losses,</p><span class=\"fl-display\">\\dot p_\\theta=qE_\\theta,\\qquad</span><span class=\"fl-display\">\\Delta p_\\theta=-\\frac{qr}{2}\\Delta B_{\\rm av}</span><span class=\"fl-display\">=\\frac{er}{2}\\Delta B_{\\rm av}.</span><p>The electric force increases kinetic energy. The magnetic force acts perpendicular to the trajectory.</p><p><b>(c)</b> The momentum direction turns at angular rate <span class=\"fl-inline\">v/r</span>. The magnetic force on an electron moving along <span class=\"fl-inline\">+\\hat{\\boldsymbol\\theta}</span> in a positive axial field points inward. With <span class=\"fl-inline\">p</span> the momentum magnitude,</p><span class=\"fl-display\">\\frac{pv}{r}=evB_{\\rm orbit},\\qquad p=erB_{\\rm orbit}.</span><p>This uses the field at the orbit and remains valid for <span class=\"fl-inline\">p=\\gamma m_ev</span>.</p><p><b>(d)</b> For fixed radius the change of bending momentum is <span class=\"fl-inline\">er\\,\\Delta B_{\\rm orbit}</span>. Equating it to the tangential gain and canceling <span class=\"fl-inline\">er</span> yields</p><span class=\"fl-display\">\\Delta B_{\\rm av}=2\\Delta B_{\\rm orbit}.</span><p>The induced electric circulation samples the entire enclosed flux. Bending samples the field at the electron. A radially shaped field can satisfy the condition during a ramp, while a spatially uniform nonzero change cannot. The initial orbit must separately satisfy the bending relation.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the average field through flux. Use symmetry and oriented circulation. Derive the tangential field.</li><li><b>Part (b), 3 points.</b> Use the signed charge. Integrate at fixed radius. Identify which force changes the energy.</li><li><b>Part (c), 3 points.</b> Calculate the transverse momentum rate. Use the local magnetic force. Obtain the relativistically valid momentum relation.</li><li><b>Part (d), 3 points.</b> Equate the two changes. Obtain the two-to-one condition. Explain why the two magnetic-field measures differ.</li></ul><h4>Alternative approach</h4><p>A fully signed derivation for electrons or positrons is acceptable when the direction conventions are explicit. Using flux rather than average field throughout also earns full credit.</p><h4>Common errors</h4><p>The condition constrains changes in the fields. An arbitrary initial offset cannot be inferred from this equality, and the magnetic part of the Lorentz force supplies no longitudinal work.</p>"
 },
 "FRQ-07": {
  "page": 41,
  "why": "<p><b>(a)</b> Divide the rate of flux change through the orbit by its circumference. With an increasing positive axial field,</p><span class=\"fl-display\">E_\\theta=-\\frac r2\\dot B_{\\rm av},</span><span class=\"fl-display\">|E_\\theta|=\\frac{0.40\\,\\mathrm m}{2}(24\\,\\mathrm{T/s})</span><span class=\"fl-display\">=4.8\\,\\mathrm{V/m}.</span><p>The electric field points opposite to positive circulation. The electron charge reverses the force direction.</p><p><b>(b)</b> Over one turn the induced electric field is tangential. For the stated constant ramp,</p><span class=\"fl-display\">|\\mathcal E|=2\\pi r|E_\\theta|=2\\pi(0.40)(4.8)\\,\\mathrm V</span><span class=\"fl-display\">\\simeq12.1\\,\\mathrm V.</span><p>One electron traveling in the accelerating sense gains <span class=\"fl-inline\">e|\\mathcal E|\\simeq12.1\\,\\mathrm{eV}</span>. The orbit closes in space, but the changing flux makes the field nonconservative.</p><p><b>(c)</b> The fixed-radius condition is <span class=\"fl-inline\">\\dot B_{\\rm av}=2\\dot B_{\\rm orbit}</span>. The required local field ramp at <span class=\"fl-inline\">r=0.40\\,\\mathrm m</span> is</p><span class=\"fl-display\">\\dot B_{\\rm orbit}=\\tfrac12(24\\,\\mathrm{T/s})=12\\,\\mathrm{T/s}.</span><p>Using the full <span class=\"fl-inline\">24\\,\\mathrm{T/s}</span> at the orbit would increase bending too rapidly for the momentum gain.</p><p><b>(d)</b> Synchrotron radiation removes energy from the accelerated charge. The ideal gain becomes <span class=\"fl-inline\">e|\\mathcal E|-W_{\\rm rad}</span> per turn and can fall to zero. A distorted radial field profile changes focusing or the ratio of the average to the orbit field. The particle may then leave the intended aperture. Collisions, space charge, ramp limits and hysteresis can also modify the orbit or energy gain.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Apply the area-to-circumference ratio. Substitute the orbit radius and ramp rate. Give the magnitude with field units.</li><li><b>Part (b), 3 points.</b> Integrate around the orbit. Evaluate the emf in volts. Convert to electron energy per turn.</li><li><b>Part (c), 3 points.</b> Use the two-to-one relation. Obtain the local rate. Explain the role of the local field.</li><li><b>Part (d), 3 points.</b> Identify a loss and its effect on net gain. Give a second independent limitation. Explain its effect on the orbit or drive.</li></ul><h4>Alternative approach</h4><p>Equivalent significant figures are acceptable. A direction diagram can replace verbal direction if charge sign, field ramp, and orbit direction are clearly marked.</p><h4>Common errors</h4><p>A field in volts per meter must be integrated over distance to obtain volts. Multiplying that emf by the magnitude of the electron charge gives energy.</p>"
 },
 "FRQ-08": {
  "page": 43,
  "why": "<p><b>(a)</b> Initially the charged disc and solenoid may be mechanically at rest. When solenoid current and magnetic flux decay, Faraday induction creates an azimuthal electric field. That field exerts tangential force on the disc charge, and the disc begins to rotate. A matter-only inventory seems to create angular momentum from nothing. The mistaken premise is that initially resting matter implies zero total angular momentum.</p><p><b>(b)</b> In vacuum the field momentum per volume and its angular momentum about the chosen origin are</p><span class=\"fl-display\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B,\\qquad</span><span class=\"fl-display\">\\mathbf L_{\\rm field}=\\int_V\\mathbf r\\times\\mathbf g\\,dV.</span><p>The initial charge field and the solenoid field can overlap. Their momentum density can circulate about the axis even for time-independent sources. Its moment about the axis need not vanish.</p><p><b>(c)</b> Take an annulus of charge <span class=\"fl-inline\">dQ</span> at radius <span class=\"fl-inline\">r</span>, with positive azimuth defined by the chosen flux normal. Faraday's law gives <span class=\"fl-inline\">2\\pi rE_\\varphi=-\\dot\\Phi_B(r,t)</span>. The torque and angular impulse on that annulus are</p><span class=\"fl-display\">d\\tau_z=rE_\\varphi\\,dQ,</span><span class=\"fl-display\">d(\\Delta L_z)=-\\frac{\\Delta\\Phi_B(r)}{2\\pi}\\,dQ.</span><p>Sum over the charge distribution. A decaying positive flux gives positive angular impulse to a positive charge. Field angular momentum and any reaction on the solenoid and supports complete the balance.</p><p><b>(d)</b> Include the disk, solenoid, power source, leads, supports and fields inside a fixed boundary. With no external torque,</p><span class=\"fl-display\">\\Delta\\mathbf L_{\\rm matter}+\\Delta\\mathbf L_{\\rm field}+\\mathbf L_{\\rm out}=0.</span><p>A rapid decay can radiate angular momentum through the boundary. A moving mount can take part of the mechanical impulse. If the mount is outside the boundary, include its torque as an external exchange.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the initial mechanical state. Connect flux decay to disk rotation. Identify the missing contribution to initial angular momentum.</li><li><b>Part (b), 3 points.</b> Give the vector momentum density. Form and integrate its moment. Explain why a static configuration can contribute.</li><li><b>Part (c), 3 points.</b> Derive the tangential drive. Relate it to signed torque or angular impulse. Explain the compensating field and matter changes.</li><li><b>Part (d), 3 points.</b> Specify the system and boundary. Account for outgoing angular momentum. Include the possible mechanical reaction.</li></ul><h4>Alternative approach</h4><p>A derivation using the Maxwell stress tensor or angular-momentum flux is acceptable. The qualitative solution earns full credit if it explicitly includes the initial crossed-field reservoir and transfer torque.</p><h4>Common errors</h4><p>Different radii need not enclose the same flux. Replacing every annular flux by the full solenoid flux requires that the relevant charge lie outside the flux region.</p>"
 },
 "FRQ-09": {
  "page": 44,
  "why": "<p><b>(a)</b> Choose <span class=\"fl-inline\">t=0</span> when the area normal points along <span class=\"fl-inline\">\\mathbf B</span> and assume rotation about an in-plane axis perpendicular to the field. Each turn presents projected area <span class=\"fl-inline\">S\\cos\\omega t</span>. For <span class=\"fl-inline\">N</span> turns,</p><span class=\"fl-display\">\\lambda=NBS\\cos\\omega t,\\qquad</span><span class=\"fl-display\">\\mathcal E=-\\frac{d\\lambda}{dt}=NBS\\omega\\sin\\omega t.</span><p>Slip rings preserve this alternating output at stationary terminals.</p><p><b>(b)</b> At <span class=\"fl-inline\">\\omega t=0,\\pi</span> the flux has its positive and negative extrema respectively, and the emf vanishes. At <span class=\"fl-inline\">\\pi/2,3\\pi/2</span> the flux crosses zero and the emf reaches its positive and negative extrema. The positive emf peak follows the positive flux peak by one quarter period in this convention.</p><p><b>(c)</b> The mean square of a sinusoid is half its squared peak. Use <span class=\"fl-inline\">\\omega=2\\pi f</span> and <span class=\"fl-inline\">S=3.0\\times10^{-3}\\,\\mathrm{m^2}</span>.</p><span class=\"fl-display\">\\mathcal E_0=NBS(2\\pi f)</span><span class=\"fl-display\">=(200)(0.50)(0.0030)(2\\pi\\cdot60)\\,\\mathrm V</span><span class=\"fl-display\">\\simeq113.1\\,\\mathrm V,\\qquad \\mathcal E_{\\rm rms}=\\frac{\\mathcal E_0}{\\sqrt2}</span><span class=\"fl-display\">\\simeq80.0\\,\\mathrm V.</span><p>The units are webers per second, equivalent to volts.</p><p><b>(d)</b> For an ideal resistive load <span class=\"fl-inline\">I(t)=\\mathcal E(t)/R</span> is in phase with the emf. At constant speed the extra driving torque opposes the generator's magnetic reaction. The ideal conversion obeys</p><span class=\"fl-display\">\\tau_{\\rm drive}\\omega=\\mathcal E I,\\qquad</span><span class=\"fl-display\">\\langle P_{\\rm load}\\rangle=\\frac{\\mathcal E_{\\rm rms}^2}{R}.</span><p>The prime mover must supply this average power plus winding, bearing, core and aerodynamic losses in a real machine.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the time reference and geometry. Calculate total linkage. Differentiate with the correct sign.</li><li><b>Part (b), 3 points.</b> Locate the flux extrema and emf zeros. Locate the flux zeros and emf extrema. Explain their relative phase.</li><li><b>Part (c), 3 points.</b> Convert frequency to angular speed. Calculate the peak. Use the rms factor and give the voltage.</li><li><b>Part (d), 3 points.</b> Relate load current to emf. Explain the opposing torque. Express average power and account for losses.</li></ul><h4>Alternative approach</h4><p>A phase-shifted but equivalent sinusoidal expression earns full credit. Numerical answers within reasonable rounding are accepted.</p><h4>Common errors</h4><p>Peak emf requires the factor <span class=\"fl-inline\">\\omega</span>. Using its peak value directly in <span class=\"fl-inline\">P=V^2/R</span> would overestimate the average heating by a factor of two.</p>"
 },
 "FRQ-10": {
  "page": 45,
  "why": "<p><b>(a)</b> A purely resistive load draws current in phase with the ideal generated emf. Ohm's law and instantaneous power give</p><span class=\"fl-display\">I(t)=\\frac{\\mathcal E_0}{R}\\sin\\omega t,\\qquad</span><span class=\"fl-display\">P(t)=\\mathcal E(t)I(t)=\\frac{\\mathcal E_0^2}{R}\\sin^2\\omega t.</span><p>The power is nonnegative and pulses twice per electrical cycle because <span class=\"fl-inline\">\\sin^2\\omega t=(1-\\cos2\\omega t)/2</span>.</p><p><b>(b)</b> The cycle average of <span class=\"fl-inline\">\\sin^2</span> is <span class=\"fl-inline\">1/2</span>. With one pole pair the mechanical and electrical angular speeds coincide. At constant speed in the ideal lossless generator,</p><span class=\"fl-display\">\\bar P=\\frac{\\mathcal E_0^2}{2R}=\\frac{\\mathcal E_{\\rm rms}^2}{R},</span><span class=\"fl-display\">\\bar\\tau_{\\rm drive}=\\frac{\\bar P}{\\omega}=\\frac{\\mathcal E_0^2}{2R\\omega}.</span><p>The magnetic reaction torque has the same magnitude and opposite sign.</p><p><b>(c)</b> With series resistance <span class=\"fl-inline\">r</span>, the rms current is <span class=\"fl-inline\">\\mathcal E_{\\rm rms}/(R+r)</span>. The heat in each element is the mean square current times its resistance.</p><span class=\"fl-display\">P_R=\\frac{\\mathcal E_{\\rm rms}^2R}{(R+r)^2},\\qquad</span><span class=\"fl-display\">P_r=\\frac{\\mathcal E_{\\rm rms}^2r}{(R+r)^2}.</span><p>The sum is <span class=\"fl-inline\">\\mathcal E_{\\rm rms}^2/(R+r)</span>, the electromagnetic conversion power for this resistive circuit.</p><p><b>(d)</b> At open circuit the current is negligible. Terminal voltage approaches the generated emf and there is no substantial load torque. Under load the terminal rms voltage is <span class=\"fl-inline\">\\mathcal E_{\\rm rms}R/(R+r)</span>, smaller for <span class=\"fl-inline\">r&gt;0</span>. Magnetic forces on the current oppose the shaft drive. The prime mover supplies both electrical terms above and any additional mechanical or core losses.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Determine the signed current. Form the instantaneous power. Interpret its sign or frequency.</li><li><b>Part (b), 3 points.</b> Average over a cycle. Obtain the mean power. Calculate and orient the mean driving torque.</li><li><b>Part (c), 3 points.</b> Use the total series resistance. Find the load power. Find the winding loss.</li><li><b>Part (d), 3 points.</b> Compare terminal voltage with and without current. Explain the opposing torque. Balance the shaft power against useful output and losses.</li></ul><h4>Alternative approach</h4><p>One may average <span class=\"fl-inline\">\\mathcal E(t)I(t)</span> by integration or use the rms values after finding the waveforms. Armature reactance would require the appropriate impedance and phase.</p><h4>Common errors</h4><p>Averaging the sine gives zero, while averaging its square gives one half. A generator with several pole pairs requires the actual mechanical angular speed in the torque calculation.</p>"
 },
 "FRQ-11": {
  "page": 46,
  "why": "<p><b>(a)</b> In the resistive limit, motional emf <span class=\"fl-inline\">Bwv</span> drives current <span class=\"fl-inline\">I=Bwv/R</span>. The bar experiences a magnetic force of magnitude <span class=\"fl-inline\">Bw|I|</span> opposite its motion.</p><span class=\"fl-display\">F_B=-\\frac{B^2w^2}{R}v=-\\gamma v,\\qquad</span><span class=\"fl-display\">\\gamma=\\frac{B^2w^2}{R}.</span><p>Both induction and magnetic force supply a factor of <span class=\"fl-inline\">Bw</span>. Increasing resistance reduces the current and hence the drag.</p><p><b>(b)</b> With no applied force or friction, <span class=\"fl-inline\">m\\dot v=-\\gamma v</span>. Integrating at fixed positive <span class=\"fl-inline\">\\gamma</span> gives</p><span class=\"fl-display\">v(t)=v_0 e^{-t/\\tau},\\qquad\\tau=\\frac m\\gamma=\\frac{mR}{B^2w^2}.</span><p>The velocity keeps its initial sign and tends asymptotically to zero.</p><p><b>(c)</b> Integrate the speed to obtain the total distance. For <span class=\"fl-inline\">v_0&gt;0</span> this is also the signed displacement.</p><span class=\"fl-display\">d=\\int_0^\\infty |v(t)|\\,dt=|v_0|\\tau.</span><p>The heating rate is <span class=\"fl-inline\">I^2R=\\gamma v^2</span>, so</p><span class=\"fl-display\">Q=\\gamma v_0^2\\int_0^\\infty e^{-2t/\\tau}dt</span><span class=\"fl-display\">=\\frac{\\gamma\\tau v_0^2}{2}=\\frac{mv_0^2}{2}.</span><p>All initial kinetic energy becomes heat in this ideal rail model.</p><p><b>(d)</b> With a constant drive <span class=\"fl-inline\">m\\dot v=F_0-\\gamma v</span>. The steady velocity is <span class=\"fl-inline\">v_\\infty=F_0/\\gamma</span>. Subtract that solution to recover the original decay equation for the difference.</p><span class=\"fl-display\">v(t)=v_\\infty+(v_0-v_\\infty)e^{-t/\\tau}.</span><p>Starting from rest, the speed rises with time constant <span class=\"fl-inline\">\\tau</span>. Initially some drive work increases kinetic energy. At terminal speed <span class=\"fl-inline\">F_0v_\\infty=\\gamma v_\\infty^2</span> balances the heating rate.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the motional emf to calculate current. Determine the reaction force sign. Identify the drag coefficient.</li><li><b>Part (b), 3 points.</b> Write Newton's law. Solve with the initial condition. Determine the decay time.</li><li><b>Part (c), 3 points.</b> Integrate the speed. Express Joule power in terms of velocity. Evaluate total heat and compare with initial energy.</li><li><b>Part (d), 3 points.</b> Write the driven equation. Find terminal speed. Describe the transient and steady work balance.</li></ul><h4>Alternative approach</h4><p>A solution using a signed coordinate in the opposite direction receives full credit. Including rail inductance produces a higher-order transient and is a valid extension.</p><h4>Common errors</h4><p>A finite travel distance can coexist with an infinite time to reach exact rest. Doubling the speed doubles the force but quadruples instantaneous heating.</p>"
 },
 "FRQ-12": {
  "page": 48,
  "why": "<p><b>(a)</b> Arrange the current-coil flux approximately in phase with load current and the voltage-coil flux approximately a quarter cycle behind voltage. If the current lags voltage by <span class=\"fl-inline\">\\varphi</span>, the two fluxes differ in phase by <span class=\"fl-inline\">\\pi/2-\\varphi</span>. Interaction with the disk's induced currents gives a mean torque proportional to the sine of that phase difference. In the calibrated sinusoidal regime,</p><span class=\"fl-display\">\\tau_{\\rm drive}=kVI\\cos\\varphi=kP,</span><p>where <span class=\"fl-inline\">V,I</span> are rms values. This selects real power.</p><p><b>(b)</b> A braking magnet induces further eddy currents as the disk rotates. At low speed the opposing torque is <span class=\"fl-inline\">-c\\omega_d</span>. For steady rotation,</p><span class=\"fl-display\">kP-c\\omega_d=0,\\qquad\\omega_d=\\frac kc P.</span><p>The brake sets a stable rotation rate rather than allowing indefinite acceleration.</p><p><b>(c)</b> There are <span class=\"fl-inline\">2\\pi</span> radians per revolution. When the disk tracks the changing load adequately,</p><span class=\"fl-display\">\\frac{dN}{dt}=\\frac{k}{2\\pi c}P(t),\\qquad</span><span class=\"fl-display\">\\Delta N=\\frac{k}{2\\pi c}\\int_{t_1}^{t_2}P(t)\\,dt.</span><p>The integral is electrical energy. Half the power for twice the time produces the same count.</p><p><b>(d)</b> Bearing friction creates a starting threshold. Phase error in the voltage coil biases readings under reactive loads. Magnet drift or disk heating can change the braking coefficient. Compare the revolution count with a reference energy <span class=\"fl-inline\">VI\\Delta t</span> under resistive loads at several powers. A no-load test detects creep, and controlled power factors test phase calibration. Supply harmonics and stray fields can also affect accuracy.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the two flux drives. Explain how their phase and eddy currents produce torque. Connect the result to real power.</li><li><b>Part (b), 3 points.</b> Give the speed-dependent brake law. Balance torque. Obtain speed proportional to power.</li><li><b>Part (c), 3 points.</b> Convert angular speed to revolutions per time. Integrate for a varying load. Interpret the register reading.</li><li><b>Part (d), 3 points.</b> Name three distinct nonideal effects. Propose a controlled calibration test. Specify what the measurement should be compared against.</li></ul><h4>Alternative approach</h4><p>A modern electronic energy-meter comparison is acceptable if the answer still explains the electromechanical induction principle requested. Any three plausible nonidealities with causal effects receive credit.</p><h4>Common errors</h4><p>Angular speed measures the rate of registering energy. The accumulated revolutions measure energy over the full interval.</p>"
 },
 "FRQ-13": {
  "page": 49,
  "why": "<p><b>(a)</b> Choose winding orientations for positive coupling. Neglect end fields and leakage in the common region. A long air-core primary gives <span class=\"fl-inline\">B_1\\simeq\\mu_0 n_1I_1</span>. Each linked secondary turn encloses flux <span class=\"fl-inline\">B_1A</span> and the overlap contains <span class=\"fl-inline\">n_2\\ell</span> such turns. Therefore</p><span class=\"fl-display\">\\lambda_{21}\\simeq(n_2\\ell)B_1A</span><span class=\"fl-display\">=\\mu_0n_1n_2 A\\ell I_1.</span><p><b>(b)</b> Divide the primary contribution to the linkage by <span class=\"fl-inline\">I_1</span> and apply Faraday's law for fixed geometry.</p><span class=\"fl-display\">M\\simeq\\mu_0 n_1n_2 A\\ell,\\qquad</span><span class=\"fl-display\">\\mathcal E_2=-\\dot\\lambda_{21}=-M\\dot I_1.</span><p>The unit of <span class=\"fl-inline\">M</span> is a weber per ampere, or henry. Reversing one winding reference reverses the signed mutual coefficient.</p><p><b>(c)</b> If coil 2 supplies current instead, its field is <span class=\"fl-inline\">B_2\\simeq\\mu_0 n_2I_2</span> and <span class=\"fl-inline\">n_1\\ell</span> turns now receive the flux.</p><span class=\"fl-display\">\\lambda_{12}\\simeq(n_1\\ell)A\\mu_0n_2I_2.</span><p>Dividing by <span class=\"fl-inline\">I_2</span> recovers the same product, so <span class=\"fl-inline\">M_{12}=M_{21}</span>. More generally the coupling integral of two fixed loops in vacuum is symmetric under exchanging source and receiver.</p><p><b>(d)</b> Less overlap reduces the linked length. Leakage means some primary flux misses the secondary and limits the coupling coefficient. A linear core can enhance the field through its permeability, subject to gaps and geometry. With nonlinear material, incremental coupling <span class=\"fl-inline\">\\partial\\lambda_{21}/\\partial I_1</span> depends on operating point. With hysteresis it can also depend on history.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Compute the primary field. Count the linked secondary turns. Form the total oriented linkage.</li><li><b>Part (b), 3 points.</b> Extract the mutual inductance. Differentiate the flux linkage. State the polarity convention and units.</li><li><b>Part (c), 3 points.</b> Reverse the source and receiver. Recover the same geometric product. Explain reciprocity with consistent orientations.</li><li><b>Part (d), 3 points.</b> Describe the overlap and leakage effects. Explain what a linear core changes. Identify a limitation of constant mutual inductance.</li></ul><h4>Alternative approach</h4><p>A derivation in terms of total turns rather than turn densities is equivalent. A magnetic-circuit approximation is acceptable if its leakage and long-solenoid assumptions are declared.</p><h4>Common errors</h4><p>Counting the secondary flux only once misses the factor <span class=\"fl-inline\">n_2\\ell</span>. Using the full length of a partially overlapping winding can overestimate its linked flux.</p>"
 },
 "FRQ-14": {
  "page": 50,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">C_1,C_2</span> be distinct oriented thin loops and let <span class=\"fl-inline\">r_{12}=|\\mathbf r_1-\\mathbf r_2|</span> be the separation of two elements. The vacuum Neumann expression is</p><span class=\"fl-display\">M=\\frac{\\mu_0}{4\\pi}\\oint_{C_1}\\oint_{C_2}\\frac{d\\boldsymbol\\ell_1\\cdot d\\boldsymbol\\ell_2}{r_{12}}.</span><p>It weights each pair by alignment and inverse distance. For fixed loops the shapes, separation and winding orientations determine the coefficient independently of current magnitude.</p><p><b>(b)</b> Exchanging the labels leaves <span class=\"fl-inline\">r_{12}=r_{21}</span> unchanged. The dot product satisfies <span class=\"fl-inline\">d\\boldsymbol\\ell_1\\cdot d\\boldsymbol\\ell_2=d\\boldsymbol\\ell_2\\cdot d\\boldsymbol\\ell_1</span>. Interchanging the order of integration over separated loops therefore yields <span class=\"fl-inline\">M_{12}=M_{21}</span>. Reversing one traversal is a different operation and changes both signed coefficients.</p><p><b>(c)</b> At fixed geometry a conservative linear system has a smooth magnetic coenergy <span class=\"fl-inline\">W'</span> equal in value to its stored energy. Its differential is <span class=\"fl-inline\">dW'=\\lambda_1dI_1+\\lambda_2dI_2</span>. The two current derivatives commute, giving</p><span class=\"fl-display\">\\frac{\\partial\\lambda_1}{\\partial I_2}</span><span class=\"fl-display\">=\\frac{\\partial^2W'}{\\partial I_2\\partial I_1}</span><span class=\"fl-display\">=\\frac{\\partial\\lambda_2}{\\partial I_1}.</span><p>These are the mutual coefficients. A mismatch would give a nonzero coenergy change around a closed rectangle in current space.</p><p><b>(d)</b> The elementary statement assumes fixed geometry, quasistatic fields, linear response, consistent definitions, and reciprocal media. Motion introduces motional terms and mechanical work. Hysteresis prevents a single-valued energy function. Nonlinear media require differential coefficients at an operating point. Deliberately nonreciprocal biased media, active circuits, radiation, or distributed retardation can require a more general network description. Ordinary resistance does not by itself make the magnetic geometric coefficient asymmetric.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write the double contour integral. Include its normalization and distance. Explain its geometric and orientation dependence.</li><li><b>Part (b), 3 points.</b> Use symmetry of the distance. Use the dot product and integration domains. Distinguish exchanging labels from reversing a winding.</li><li><b>Part (c), 3 points.</b> Identify a suitable state function. Relate current derivatives to linkages. Apply equality of mixed derivatives.</li><li><b>Part (d), 3 points.</b> Give the standard regime. Explain a modification due to motion or time dependence. Identify a material or network limitation.</li></ul><h4>Alternative approach</h4><p>A vector-potential derivation is equivalent. Students may state the geometric formula up to a consistent orientation sign and still receive full credit for the symmetry argument.</p><h4>Common errors</h4><p>Geometric reciprocity does not require equal self-inductances, wire resistances or turn counts. The orientations used for currents and their linked fluxes must agree.</p>"
 },
 "FRQ-15": {
  "page": 52,
  "why": "<p><b>(a)</b> For a fixed linear winding the total signed self-linkage is <span class=\"fl-inline\">\\lambda=LI</span>. It counts the flux through all turns. The induced emf and passive terminal voltage of the ideal inductor have opposite signs,</p><span class=\"fl-display\">\\mathcal E_{\\rm ind}=-L\\frac{dI}{dt},\\qquad v_L=L\\frac{dI}{dt}.</span><p>The induced emf opposes the change. The applied voltage sustains it.</p><p><b>(b)</b> With <span class=\"fl-inline\">v_L=V</span> constant, integrate <span class=\"fl-inline\">dI/dt=V/L</span> from zero current.</p><span class=\"fl-display\">I(t)=\\frac{Vt}{L},\\qquad I(T)=\\frac{VT}{L},</span><span class=\"fl-display\">\\lambda(T)=LI(T)=VT.</span><p>A volt second is a weber. A real winding's resistance, saturation and source limits can restrict the ideal ramp.</p><p><b>(c)</b> Use the current at each instant to evaluate source work.</p><span class=\"fl-display\">W=\\int_0^T V I(t)\\,dt=\\frac{V^2T^2}{2L}</span><span class=\"fl-display\">=\\frac12 L[I(T)]^2.</span><p>The average current in this linear ramp is <span class=\"fl-inline\">I(T)/2</span>. Using the final current for the whole time would overestimate the work by a factor of two. The ideal winding stores that work in its magnetic field.</p><p><b>(d)</b> With series resistance, <span class=\"fl-inline\">L\\dot I+RI=V</span>. The deviation from <span class=\"fl-inline\">V/R</span> decays exponentially, giving</p><span class=\"fl-display\">I(t)=\\frac VR(1-e^{-t/\\tau}),\\qquad \\tau=\\frac LR.</span><p>At long times <span class=\"fl-inline\">v_L\\to0</span> and the field energy tends to <span class=\"fl-inline\">L(V/R)^2/2</span>. The continuing source power <span class=\"fl-inline\">V^2/R</span> is then dissipated as heat.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define self-linkage. Apply the induction sign. Distinguish passive terminal voltage.</li><li><b>Part (b), 3 points.</b> Obtain the slope. Use the initial condition. Calculate the final linkage.</li><li><b>Part (c), 3 points.</b> Integrate instantaneous power. Express the result using the final current. Explain the one-half factor.</li><li><b>Part (d), 3 points.</b> Solve the resistive rise. Identify the time constant. Explain steady heating and stored energy.</li></ul><h4>Alternative approach</h4><p>A solution using induced-emf sign rather than passive terminal sign is acceptable if clearly distinguished. An explicit integration in time instead of current earns equal credit.</p><h4>Common errors</h4><p>Linkage has units of volt seconds. The induced voltage tracks its rate of change. A constant final current can retain field energy without consuming power in an ideal inductance.</p>"
 },
 "FRQ-16": {
  "page": 53,
  "why": "<p><b>(a)</b> With reference currents entering corresponding dotted terminals, write <i>λ<sub>1</sub>=L<sub>1</sub>I<sub>1</sub>+MI<sub>2</sub></i> and <i>λ<sub>2</sub>=MI<sub>1</sub>+L<sub>2</sub>I<sub>2</sub></i>. If one reference direction is reversed, the signed mutual terms reverse. Self terms remain positive under passive definitions. These relations assume fixed geometry and linear response, so all three coefficients are constant.</p><p><b>(b)</b> Faraday's rule gives <span class=\"fl-inline\">\\mathcal E_1=-L_1\\dot I_1-M\\dot I_2</span> and <span class=\"fl-inline\">\\mathcal E_2=-M\\dot I_1-L_2\\dot I_2</span> for emfs around the chosen positive traversals. The dots do not alter physics; they record which terminal becomes positive for a positive current increase in the other coil. A consistent reversal changes both the variable definition and the mutual-term sign.</p><p><b>(c)</b> With <span class=\"fl-inline\">\\dot I_1=\\alpha</span> and <i>I<sub>2</sub>=0</i> held so <span class=\"fl-inline\">\\dot I_2=0</span>, <i>E<sub>1</sub>=-L<sub>1</sub>α</i> and <i>E<sub>2</sub>=-Mα</i>. The first is self back emf and the second mutual emf. Their terminal-voltage signs depend on passive versus induced-emf convention, but magnitudes are <i>L<sub>1</sub>|α|</i> and <i>|Mα|</i>. No sustained emf remains after the ramp ends.</p><p><b>(d)</b> The secondary emf drives a current whose magnetic field opposes the primary linkage change. Its reflected effect requires additional primary source voltage or reduces the primary current rise. Source work builds some field energy and becomes secondary Joule heat. The mutual term transfers energy but does not create it. Including leakage, winding resistance, and self-inductance of coil 2 determines the transient magnitude and phase.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: With reference currents entering corresponding dotted terminals, write <i>λ<sub>1</sub>=L<sub>1</sub>I<sub>1</sub>+MI<sub>2</sub></i> and <i>λ<sub>2</sub>=MI<sub>1</sub>+L<sub>2</sub>I<sub>2</sub></i>. If one reference direction is reversed, the signed mutual terms reverse. Self terms remain positive under passive definitions. These relations assume fixed geometry and linear response, so all three coefficients are constant.</li><li><b>Part (b), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: Faraday's rule gives <span class=\"fl-inline\">\\mathcal E_1=-L_1\\dot I_1-M\\dot I_2</span> and <span class=\"fl-inline\">\\mathcal E_2=-M\\dot I_1-L_2\\dot I_2</span> for emfs around the chosen positive traversals. The dots do not alter physics; they record which terminal becomes positive for a positive current increase in the other coil. A consistent reversal changes both the variable definition and the mutual-term sign.</li><li><b>Part (c), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: With <span class=\"fl-inline\">\\dot I_1=\\alpha</span> and <i>I<sub>2</sub>=0</i> held so <span class=\"fl-inline\">\\dot I_2=0</span>, <i>E<sub>1</sub>=-L<sub>1</sub>α</i> and <i>E<sub>2</sub>=-Mα</i>. The first is self back emf and the second mutual emf. Their terminal-voltage signs depend on passive versus induced-emf convention, but magnitudes are <i>L<sub>1</sub>|α|</i> and <i>|Mα|</i>. No sustained emf remains after the ramp ends.</li><li><b>Part (d), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: The secondary emf drives a current whose magnetic field opposes the primary linkage change. Its reflected effect requires additional primary source voltage or reduces the primary current rise. Source work builds some field energy and becomes secondary Joule heat. The mutual term transfers energy but does not create it. Including leakage, winding resistance, and self-inductance of coil 2 determines the transient magnitude and phase.</li></ul><p><b>Acceptable alternatives.</b> Any standard dot convention is accepted if every sign is internally consistent. A transformer-equivalent-circuit description is valid for part (d). An opposite traversal, surface normal, axis, winding orientation, or current reference is acceptable only when all dependent flux, emf, force, and energy signs remain consistent. Algebraically equivalent exact expressions and sensible rounding also receive full credit.</p><p><b>Common errors.</b> Using <i>MI</i> as voltage without differentiation, assuming mutual coefficients differ by direction, changing a dot sign without changing variable references, or claiming the passive secondary supplies net energy. A bare final formula earns limited credit if the response never identifies the actual material path, field source, controlled variable, or conservation boundary. A direction guessed from a slogan without a declared orientation does not demonstrate the required reasoning.</p>"
 },
 "FRQ-17": {
  "page": 54,
  "why": "<p><b>(a)</b> The ideal electrical equation is <i>V=L dI/dt</i>; the translational mechanical equation is <i>F=m dv/dt</i>. Thus voltage maps to force, current maps to velocity, and inductance maps to mass. Both inertia-like elements resist change of their rate variable and can return stored energy. The correspondence is structural, and initial current plays the role of initial velocity.</p><p><b>(b)</b> With resistance, <i>V=L dI/dt+RI</i>. With viscous drag <i>b</i>, <i>F=m dv/dt+bv</i>. Therefore <i>R</i> maps to <i>b</i>. The electrical current under constant voltage approaches <i>V/R</i> with time constant <i>L/R</i>; mechanical velocity under constant force approaches <i>F/b</i> with time constant <i>m/b</i>. Both dissipative terms turn organized energy into heat.</p><p><b>(c)</b> Magnetic energy <i>U<sub>B</sub>=LI<sup>2</sup>/2</i> maps to kinetic energy <i>K=mv<sup>2</sup>/2</i>. Flux linkage <i>λ=LI</i> has a generalized momentum-like role corresponding formally to <i>p=mv</i>. This helps predict continuity: abrupt current change needs large voltage just as abrupt velocity change needs impulse. The mapping also clarifies why inductance is an inertia coefficient in circuit dynamics.</p><p><b>(d)</b> The dimensions and physical carriers differ: <i>LI</i> is weber-turn linkage, not kilogram-meter-per-second momentum of matter. The electromagnetic circuit may radiate, couple to other circuits, and have distributed fields, whereas a single lumped mass is spatially simpler. Inductance can depend on current and geometry, and induced electric fields are not mechanical contact forces. The analogy guides equations but does not identify physical substances or guarantee every mechanical intuition transfers.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: The ideal electrical equation is <i>V=L dI/dt</i>; the translational mechanical equation is <i>F=m dv/dt</i>. Thus voltage maps to force, current maps to velocity, and inductance maps to mass. Both inertia-like elements resist change of their rate variable and can return stored energy. The correspondence is structural, and initial current plays the role of initial velocity.</li><li><b>Part (b), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: With resistance, <i>V=L dI/dt+RI</i>. With viscous drag <i>b</i>, <i>F=m dv/dt+bv</i>. Therefore <i>R</i> maps to <i>b</i>. The electrical current under constant voltage approaches <i>V/R</i> with time constant <i>L/R</i>; mechanical velocity under constant force approaches <i>F/b</i> with time constant <i>m/b</i>. Both dissipative terms turn organized energy into heat.</li><li><b>Part (c), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: Magnetic energy <i>U<sub>B</sub>=LI<sup>2</sup>/2</i> maps to kinetic energy <i>K=mv<sup>2</sup>/2</i>. Flux linkage <i>λ=LI</i> has a generalized momentum-like role corresponding formally to <i>p=mv</i>. This helps predict continuity: abrupt current change needs large voltage just as abrupt velocity change needs impulse. The mapping also clarifies why inductance is an inertia coefficient in circuit dynamics.</li><li><b>Part (d), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: The dimensions and physical carriers differ: <i>LI</i> is weber-turn linkage, not kilogram-meter-per-second momentum of matter. The electromagnetic circuit may radiate, couple to other circuits, and have distributed fields, whereas a single lumped mass is spatially simpler. Inductance can depend on current and geometry, and induced electric fields are not mechanical contact forces. The analogy guides equations but does not identify physical substances or guarantee every mechanical intuition transfers.</li></ul><p><b>Acceptable alternatives.</b> A rotational analogy using torque, angular speed, moment of inertia, and rotational damping is equally acceptable. A generalized-coordinate formulation also earns full credit. An opposite traversal, surface normal, axis, winding orientation, or current reference is acceptable only when all dependent flux, emf, force, and energy signs remain consistent. Algebraically equivalent exact expressions and sensible rounding also receive full credit.</p><p><b>Common errors.</b> Mapping current to position, mapping resistance to mass, calling flux linkage literal momentum, or quoting similar energies without connecting the differential equations. A bare final formula earns limited credit if the response never identifies the actual material path, field source, controlled variable, or conservation boundary. A direction guessed from a slogan without a declared orientation does not demonstrate the required reasoning.</p>"
 },
 "FRQ-18": {
  "page": 55,
  "why": "<p><b>(a)</b> Build <i>I<sub>1</sub></i> first with <i>I<sub>2</sub>=0</i>, requiring <i>L<sub>1</sub>I<sub>1</sub><sup>2</sup>/2</i>. Then raise <i>I<sub>2</sub></i> while holding <i>I<sub>1</sub></i>: incremental work integrates to <i>L<sub>2</sub>I<sub>2</sub><sup>2</sup>/2+MI<sub>1</sub>I<sub>2</sub></i>. Thus <i>U=½L<sub>1</sub>I<sub>1</sub><sup>2</sup>+½L<sub>2</sub>I<sub>2</sub><sup>2</sup>+MI<sub>1</sub>I<sub>2</sub></i>. Reciprocity ensures the same result if the order is reversed. The cross-term sign follows current orientation.</p><p><b>(b)</b> If <i>MI<sub>1</sub>I<sub>2</sub>&lt;0</i>, the two field patterns partially cancel in their overlap, reducing energy relative to the sum of isolated self energies. That is allowed. Physical passivity requires the entire quadratic to remain nonnegative for all independent currents, not each algebraic term separately. Completing the square shows the positive self term can dominate the negative cross term when the coupling bound is satisfied.</p><p><b>(c)</b> Complete the square: <i>2U=L<sub>1</sub>[I<sub>1</sub>+(M/L<sub>1</sub>)I<sub>2</sub>]<sup>2</sup>+[L<sub>2</sub>-M<sup>2</sup>/L<sub>1</sub>]I<sub>2</sub><sup>2</sup></i>, assuming <i>L<sub>1</sub>&gt;0</i>. The first term is nonnegative. For the second to be nonnegative for every <i>I<sub>2</sub></i>, require <i>L<sub>2</sub>-M<sup>2</sup>/L<sub>1</sub>≥0</i>, hence <i>M<sup>2</sup>≤ L<sub>1</sub>L<sub>2</sub></i>. Equivalently, the inductance matrix must have nonnegative determinant.</p><p><b>(d)</b> The dimensionless <i>k</i> satisfies <i>|k|≤1</i>; magnitude measures how completely the two self-flux patterns link, while sign records chosen orientations. For the proposed values, <i>√(L<sub>1</sub>L<sub>2</sub>)=√(36)=6 H</i>, but <i>|M|=7 H</i>. Thus <i>|k|=7/6&gt;1</i>, violating passivity. At least one measured value, linear assumption, or model is wrong.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: Build <i>I<sub>1</sub></i> first with <i>I<sub>2</sub>=0</i>, requiring <i>L<sub>1</sub>I<sub>1</sub><sup>2</sup>/2</i>. Then raise <i>I<sub>2</sub></i> while holding <i>I<sub>1</sub></i>: incremental work integrates to <i>L<sub>2</sub>I<sub>2</sub><sup>2</sup>/2+MI<sub>1</sub>I<sub>2</sub></i>. Thus <i>U=½L<sub>1</sub>I<sub>1</sub><sup>2</sup>+½L<sub>2</sub>I<sub>2</sub><sup>2</sup>+MI<sub>1</sub>I<sub>2</sub></i>. Reciprocity ensures the same result if the order is reversed. The cross-term sign follows current orientation.</li><li><b>Part (b), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: If <i>MI<sub>1</sub>I<sub>2</sub>&lt;0</i>, the two field patterns partially cancel in their overlap, reducing energy relative to the sum of isolated self energies. That is allowed. Physical passivity requires the entire quadratic to remain nonnegative for all independent currents, not each algebraic term separately. Completing the square shows the positive self term can dominate the negative cross term when the coupling bound is satisfied.</li><li><b>Part (c), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: Complete the square: <i>2U=L<sub>1</sub>[I<sub>1</sub>+(M/L<sub>1</sub>)I<sub>2</sub>]<sup>2</sup>+[L<sub>2</sub>-M<sup>2</sup>/L<sub>1</sub>]I<sub>2</sub><sup>2</sup></i>, assuming <i>L<sub>1</sub>&gt;0</i>. The first term is nonnegative. For the second to be nonnegative for every <i>I<sub>2</sub></i>, require <i>L<sub>2</sub>-M<sup>2</sup>/L<sub>1</sub>≥0</i>, hence <i>M<sup>2</sup>≤ L<sub>1</sub>L<sub>2</sub></i>. Equivalently, the inductance matrix must have nonnegative determinant.</li><li><b>Part (d), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: The dimensionless <i>k</i> satisfies <i>|k|≤1</i>; magnitude measures how completely the two self-flux patterns link, while sign records chosen orientations. For the proposed values, <i>√(L<sub>1</sub>L<sub>2</sub>)=√(36)=6 H</i>, but <i>|M|=7 H</i>. Thus <i>|k|=7/6&gt;1</i>, violating passivity. At least one measured value, linear assumption, or model is wrong.</li></ul><p><b>Acceptable alternatives.</b> A matrix-eigenvalue, discriminant, or Cauchy-Schwarz proof is acceptable. Building both currents simultaneously also earns full credit if the cross term and one-half factors are correct. An opposite traversal, surface normal, axis, winding orientation, or current reference is acceptable only when all dependent flux, emf, force, and energy signs remain consistent. Algebraically equivalent exact expressions and sensible rounding also receive full credit.</p><p><b>Common errors.</b> Demanding every mutual term be positive, omitting reciprocity in path independence, deriving <i>|M|≤ L<sub>1</sub>+L<sub>2</sub></i> instead, or accepting a dimensionful coupling coefficient. A bare final formula earns limited credit if the response never identifies the actual material path, field source, controlled variable, or conservation boundary. A direction guessed from a slogan without a declared orientation does not demonstrate the required reasoning.</p>"
 },
 "FRQ-19": {
  "page": 57,
  "why": "<p><b>(a)</b> For fixed geometry the energy is <i>U=½L<sub>1</sub>(x)I<sub>1</sub><sup>2</sup>+½L<sub>2</sub>(x)I<sub>2</sub><sup>2</sup>+M(x)I<sub>1</sub>I<sub>2</sub></i>. If self-inductances are approximately position independent, the interaction position term is <i>M(x)I<sub>1</sub>I<sub>2</sub></i>. If geometry changes self-inductances too, their derivatives also contribute to force and cannot be discarded.</p><p><b>(b)</b> In a linear magnetic system, co-energy equals the same quadratic function numerically, but its natural independent variables are currents and position. The generalized force at fixed currents is <span class=\"fl-inline\">F_x=(\\partial W'/\\partial x)_{I_1,I_2}</span>. Therefore <i>F<sub>x</sub>=I<sub>1</sub>I<sub>2</sub> dM/dx</i> when self terms are constant, or add <i>I<sub>1</sub><sup>2</sup>dL<sub>1</sub>/dx/2+I<sub>2</sub><sup>2</sup>dL<sub>2</sub>/dx/2</i> in the general case.</p><p><b>(c)</b> When a coil moves while an ideal source holds its current fixed, flux linkage changes. The source must deliver or absorb electrical work <i>I dλ</i>. Differentiating stored field energy alone while pretending the source is absent applies the wrong constraint and can reverse the inferred mechanical work. Co-energy subtracts or Legendre-transforms the source accounting so differentiation at fixed current returns the correct force. One must always state controlled currents, fluxes, or charges.</p><p><b>(d)</b> If <i>I<sub>1</sub>I<sub>2</sub>&gt;0</i> and <i>dM/dx&lt;0</i>, then <i>F<sub>x</sub>&lt;0</i>: force points toward smaller separation, so the coils attract under the stated coordinate. Suspend one coil on a force sensor, drive both with regulated dc currents, vary separation slowly, and measure <i>F<sub>x</sub></i>. Independently measure <i>M(x)</i> with small ac excitation, numerically differentiate it, and compare <i>F<sub>x</sub></i> with <i>I<sub>1</sub>I<sub>2</sub>dM/dx</i>, including lead forces and source stability as controls.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: For fixed geometry the energy is <i>U=½L<sub>1</sub>(x)I<sub>1</sub><sup>2</sup>+½L<sub>2</sub>(x)I<sub>2</sub><sup>2</sup>+M(x)I<sub>1</sub>I<sub>2</sub></i>. If self-inductances are approximately position independent, the interaction position term is <i>M(x)I<sub>1</sub>I<sub>2</sub></i>. If geometry changes self-inductances too, their derivatives also contribute to force and cannot be discarded.</li><li><b>Part (b), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: In a linear magnetic system, co-energy equals the same quadratic function numerically, but its natural independent variables are currents and position. The generalized force at fixed currents is <span class=\"fl-inline\">F_x=(\\partial W'/\\partial x)_{I_1,I_2}</span>. Therefore <i>F<sub>x</sub>=I<sub>1</sub>I<sub>2</sub> dM/dx</i> when self terms are constant, or add <i>I<sub>1</sub><sup>2</sup>dL<sub>1</sub>/dx/2+I<sub>2</sub><sup>2</sup>dL<sub>2</sub>/dx/2</i> in the general case.</li><li><b>Part (c), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: When a coil moves while an ideal source holds its current fixed, flux linkage changes. The source must deliver or absorb electrical work <i>I dλ</i>. Differentiating stored field energy alone while pretending the source is absent applies the wrong constraint and can reverse the inferred mechanical work. Co-energy subtracts or Legendre-transforms the source accounting so differentiation at fixed current returns the correct force. One must always state controlled currents, fluxes, or charges.</li><li><b>Part (d), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: If <i>I<sub>1</sub>I<sub>2</sub>&gt;0</i> and <i>dM/dx&lt;0</i>, then <i>F<sub>x</sub>&lt;0</i>: force points toward smaller separation, so the coils attract under the stated coordinate. Suspend one coil on a force sensor, drive both with regulated dc currents, vary separation slowly, and measure <i>F<sub>x</sub></i>. Independently measure <i>M(x)</i> with small ac excitation, numerically differentiate it, and compare <i>F<sub>x</sub></i> with <i>I<sub>1</sub>I<sub>2</sub>dM/dx</i>, including lead forces and source stability as controls.</li></ul><p><b>Acceptable alternatives.</b> An energy balance explicitly including source work is equivalent to the co-energy method. Opposite current or coordinate conventions earn full credit if stated consistently. An opposite traversal, surface normal, axis, winding orientation, or current reference is acceptable only when all dependent flux, emf, force, and energy signs remain consistent. Algebraically equivalent exact expressions and sensible rounding also receive full credit.</p><p><b>Common errors.</b> Using <i>-dU/dx</i> at fixed current without source work, omitting changing self-inductances, deciding attraction from a memorized rule rather than the sign of <i>I<sub>1</sub>I<sub>2</sub>dM/dx</i>, or differentiating noisy data without uncertainty analysis. A bare final formula earns limited credit if the response never identifies the actual material path, field source, controlled variable, or conservation boundary. A direction guessed from a slogan without a declared orientation does not demonstrate the required reasoning.</p>"
 },
 "FRQ-20": {
  "page": 58,
  "why": "<p><b>(a)</b> Draw every conductor, contact, winding, load, mechanical shaft, and field region. Mark the velocity of each material segment separately from carrier drift. Choose an orientation for every closed path and define <i>I<sub>1</sub>,I<sub>2</sub>,L<sub>1</sub>,L<sub>2</sub>,M</i>. Start from Lorentz force <i>q(</i> <b><i>E</i></b> <i>+</i> <b><i>u</i></b> <i>×</i> <b><i>B</i></b> <i>)</i>, Maxwell-Faraday ∇ <i>×</i> <b><i>E</i></b> <i>=-∂</i> <b><i>B</i></b> <i>/∂ t</i>, circuit constitutive laws, and mechanical equations. Record which source controls current, voltage, speed, or torque.</p><p><b>(b)</b> For each loop, ask whether the boundary is fixed in space or is made from the same material elements as time evolves. A fixed contour uses the transformer circulation from partial field change. A persistent thin material loop may use the total derivative of linked flux, combining transformer and motional terms. Sliding or switching contacts that change material identity require piecewise integration of <b><i>E</i></b> <i>+</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b>. Cross-check every shortcut against at least one direct segment calculation.</p><p><b>(c)</b> Write electrical input powers, shaft power <i>τω</i>, Joule and friction losses, and time rates of self and mutual field energy. Include reaction forces and torques. Where crossed electric and magnetic fields occur, include field momentum <i>ε<sub>0</sub></i> <b><i>E</i></b> <i>×</i> <b><i>B</i></b> and its angular moment; for rapid changes allow Poynting, momentum, and angular-momentum flux through the boundary. Verify that changes in matter plus field storage and exports equal source inputs.</p><p><b>(d)</b> First measure open-circuit emf versus rotation with field held steady to isolate motional effects. Second hold conductors fixed and ramp field to isolate transformer circulation. Third measure both mutual directions to test reciprocity and obtain <i>M</i>. Fourth load the device and record torque, speed, voltage, current, phase, and heat to close power balance. Repeat at zero speed, zero ramp, reversed field, reversed winding, and slowly moving contacts. Compare measured scaling with <i>v</i>, <i>dB/dt</i>, current product, and <i>dM/dx</i>, with uncertainties.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: Draw every conductor, contact, winding, load, mechanical shaft, and field region. Mark the velocity of each material segment separately from carrier drift. Choose an orientation for every closed path and define <i>I<sub>1</sub>,I<sub>2</sub>,L<sub>1</sub>,L<sub>2</sub>,M</i>. Start from Lorentz force <i>q(</i> <b><i>E</i></b> <i>+</i> <b><i>u</i></b> <i>×</i> <b><i>B</i></b> <i>)</i>, Maxwell-Faraday ∇ <i>×</i> <b><i>E</i></b> <i>=-∂</i> <b><i>B</i></b> <i>/∂ t</i>, circuit constitutive laws, and mechanical equations. Record which source controls current, voltage, speed, or torque.</li><li><b>Part (b), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: For each loop, ask whether the boundary is fixed in space or is made from the same material elements as time evolves. A fixed contour uses the transformer circulation from partial field change. A persistent thin material loop may use the total derivative of linked flux, combining transformer and motional terms. Sliding or switching contacts that change material identity require piecewise integration of <b><i>E</i></b> <i>+</i> <b><i>v</i></b> <i>×</i> <b><i>B</i></b>. Cross-check every shortcut against at least one direct segment calculation.</li><li><b>Part (c), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: Write electrical input powers, shaft power <i>τω</i>, Joule and friction losses, and time rates of self and mutual field energy. Include reaction forces and torques. Where crossed electric and magnetic fields occur, include field momentum <i>ε<sub>0</sub></i> <b><i>E</i></b> <i>×</i> <b><i>B</i></b> and its angular moment; for rapid changes allow Poynting, momentum, and angular-momentum flux through the boundary. Verify that changes in matter plus field storage and exports equal source inputs.</li><li><b>Part (d), 3 points:</b> Award 1 point for selecting and stating the controlling principle, 1 point for a correct derivation, calculation, or causal chain, and 1 point for the final result with sign, units, limiting case, or interpretation. Expected substance: First measure open-circuit emf versus rotation with field held steady to isolate motional effects. Second hold conductors fixed and ramp field to isolate transformer circulation. Third measure both mutual directions to test reciprocity and obtain <i>M</i>. Fourth load the device and record torque, speed, voltage, current, phase, and heat to close power balance. Repeat at zero speed, zero ramp, reversed field, reversed winding, and slowly moving contacts. Compare measured scaling with <i>v</i>, <i>dB/dt</i>, current product, and <i>dM/dx</i>, with uncertainties.</li></ul><p><b>Acceptable alternatives.</b> A block-diagram audit or a table of system boundaries is acceptable. Any validation plan receives full credit if it independently separates motional, transformer, mutual, and mechanical effects. An opposite traversal, surface normal, axis, winding orientation, or current reference is acceptable only when all dependent flux, emf, force, and energy signs remain consistent. Algebraically equivalent exact expressions and sensible rounding also receive full credit.</p><p><b>Common errors.</b> Applying one flux loop to the entire changing-contact apparatus, omitting controlled-source work, treating field momentum as optional in the paradox regime, or proposing only a single aggregate voltage measurement. A bare final formula earns limited credit if the response never identifies the actual material path, field source, controlled variable, or conservation boundary. A direction guessed from a slogan without a declared orientation does not demonstrate the required reasoning.</p>"
 }
});
