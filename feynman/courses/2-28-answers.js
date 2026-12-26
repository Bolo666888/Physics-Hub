Feynman.add('2-28', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 3,
  "why": "<p>A Coulomb field scales as <span class=\"fl-inline\">1/r^2</span>. Its energy density scales as <span class=\"fl-inline\">1/r^4</span>, while a spherical layer has volume <span class=\"fl-inline\">4\\pi r^2dr</span>. Thus the energy integral contains <span class=\"fl-inline\">dr/r^2</span>. It converges at infinity and diverges as the inner radius approaches zero.</p>",
  "other": {
   "B": "<p>The energy outside radius <span class=\"fl-inline\">R</span> is proportional to <span class=\"fl-inline\">1/R</span>, which tends to zero as <span class=\"fl-inline\">R</span> grows.</p>",
   "C": "<p>Between two strictly positive finite radii the energy integral is proportional to <span class=\"fl-inline\">1/r_1-1/r_2</span> and stays finite.</p>",
   "D": "<p>The divergence exists for a stationary charge in a static field. It requires no propagating wavefront.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>To assemble the shell, bring in charge <span class=\"fl-inline\">dq'</span> against the potential <span class=\"fl-inline\">q'/(4\\pi\\epsilon_0a)</span> created by charge already present. Integrating from zero to <span class=\"fl-inline\">q</span> gives <span class=\"fl-inline\">U=q^2/(8\\pi\\epsilon_0a)</span>. The radius appears in the denominator.</p>",
  "other": {
   "A": "<p>For a larger shell the charge is assembled at a lower surface potential. Less work is required at fixed charge.</p>",
   "B": "<p>The same total charge gives the same exterior field at a fixed exterior point, but changing the shell radius changes the inner limit of the energy integral.</p>",
   "C": "<p>The field-energy density scales as <span class=\"fl-inline\">r^{-4}</span>. Each spherical layer contributes an extra factor <span class=\"fl-inline\">r^2</span> before radial integration.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 4,
  "why": "<p>To lowest order <span class=\"fl-inline\">\\mathbf B=\\mathbf v\\times\\mathbf E/c^2</span>. The field momentum density <span class=\"fl-inline\">\\epsilon_0\\mathbf E\\times\\mathbf B</span> has a nonnegative projection along <span class=\"fl-inline\">\\mathbf v</span>. Transverse contributions cancel by spherical symmetry, leaving net momentum along the motion.</p>",
  "other": {
   "A": "<p>Reversing the charge reverses both <span class=\"fl-inline\">\\mathbf E</span> and <span class=\"fl-inline\">\\mathbf B</span>. Their cross product keeps its sign.</p>",
   "C": "<p>A radial electric field does not imply radial momentum. The cross product of the local fields is perpendicular to the electric field.</p>",
   "D": "<p>The magnetic field circulates around the velocity axis. Momentum density is perpendicular to that magnetic field.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>Take the velocity along <span class=\"fl-inline\">z</span>. The momentum density along <span class=\"fl-inline\">z</span> is <span class=\"fl-inline\">\\epsilon_0v E^2\\sin^2\\theta/c^2</span>. The spherical average of <span class=\"fl-inline\">\\sin^2\\theta</span> is <span class=\"fl-inline\">2/3</span>. Since <span class=\"fl-inline\">U_{\\rm em}=\\int\\epsilon_0 E^2\\,dV/2</span>, integration gives the factor <span class=\"fl-inline\">4/3</span>.</p>",
  "other": {
   "A": "<p>Symmetry cancels the integrated transverse components. The component along the motion has a positive contribution from both hemispheres.</p>",
   "B": "<p>The angular average of <span class=\"fl-inline\">\\sin^2\\theta</span> is <span class=\"fl-inline\">2/3</span>. Comparing the momentum integral with the energy integral introduces another factor of two.</p>",
   "C": "<p>Energy times <span class=\"fl-inline\">c</span> times velocity has the wrong dimensions for momentum. The coefficient of velocity must have units of mass.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>At low speed a momentum proportional to velocity has a coefficient with units of mass. Writing <span class=\"fl-inline\">\\mathbf P_{\\rm em}=m_{\\rm em}\\mathbf v</span> defines the electromagnetic contribution in this model. The measured inertia involves every part of the supported system.</p>",
  "other": {
   "A": "<p>The field momentum scales with charge squared. The inferred mass contribution therefore has the same sign for either charge sign.</p>",
   "B": "<p>The electromagnetic contribution has dimensions of momentum divided by speed. A volume cannot serve as this coefficient.</p>",
   "D": "<p>A uniformly moving shell can carry field momentum without radiating. Energy lost per cycle measures a different process.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 5,
  "why": "<p>The electric pressure would drive the shell apart without a binding mechanism. The field subsystem therefore exchanges momentum with the supports. Relativity constrains the integrated energy and momentum of the entire isolated system, including the stresses that hold it together.</p>",
  "other": {
   "B": "<p>For a complete stationary isolated system, the low-speed total momentum is fixed by its rest energy and velocity. The coefficient is constrained.</p>",
   "C": "<p>Field energy contributes to the inertia of the full system. One must also include momentum associated with the stresses holding the charge together.</p>",
   "D": "<p>Momentum transferred between field and supports is internal to the closed system. Including both restores the complete balance.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 6,
  "why": "<p>Combining the electrostatic scale <span class=\"fl-inline\">e^2/(4\\pi\\epsilon_0)</span> with the rest energy <span class=\"fl-inline\">m_ec^2</span> gives <span class=\"fl-inline\">r_e=e^2/(4\\pi\\epsilon_0m_ec^2)</span>. The units are length. A measured size would require separate experimental evidence about spatial structure.</p>",
  "other": {
   "B": "<p>Equating an electrostatic energy scale to rest energy sets a length by definition. That procedure does not locate a physical surface.</p>",
   "C": "<p>A de Broglie wavelength varies with momentum. The classical radius is formed from constants and has no dependence on the electron's state of motion.</p>",
   "D": "<p>An orbital radius depends on the applied fields and initial motion. The classical radius can be defined without specifying an orbit.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 6,
  "why": "<p>The field outside the shell exerts an outward pressure <span class=\"fl-inline\">\\epsilon_0 E_{\\rm out}^2/2</span>. A static shell requires an equal inward mechanical traction. Specifying that stabilizing stress is part of building a consistent extended-charge model.</p>",
  "other": {
   "A": "<p>The Coulomb repulsion produces the very pressure that needs balancing. Its direction is outward on a uniformly charged shell.</p>",
   "C": "<p>The shell also has a rest frame. Changing its constant velocity cannot supply a missing inward force in that frame.</p>",
   "D": "<p>A gauge change preserves the electric and magnetic fields and hence the physical stress on the shell.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>The signal from one part of an extended charge takes time to reach another. During acceleration the source velocity changes during that travel time. Simultaneous forces on the matter need not balance in pairs because electromagnetic fields also carry momentum.</p>",
  "other": {
   "A": "<p>The continuity equation for charge remains valid. Pairwise balance of simultaneous mechanical forces is a separate question about momentum.</p>",
   "C": "<p>Infinite propagation speed would remove the difference between the emission and reception times. The delay is essential here.</p>",
   "D": "<p>Changing the time at which a field samples a source does not require a reversal of the electrostatic force between like charges.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 7,
  "why": "<p>For a small charged shell the force contains <span class=\"fl-inline\">-m_{\\rm em}\\mathbf a</span> with <span class=\"fl-inline\">m_{\\rm em}=q^2/(6\\pi\\epsilon_0ac^2)</span> when <span class=\"fl-inline\">a</span> denotes the radius. This inertia grows as <span class=\"fl-inline\">1/a</span> at fixed charge. The coefficient of the next derivative stays finite.</p>",
  "other": {
   "A": "<p>The coefficient of <span class=\"fl-inline\">\\dot{\\mathbf a}</span> is <span class=\"fl-inline\">q^2/(6\\pi\\epsilon_0 c^3)</span>, independent of the shell radius in this approximation.</p>",
   "B": "<p>The total charge is held fixed. Its density increases when the sphere shrinks, but the total charge does not.</p>",
   "D": "<p>The crossing time of the shell is proportional to its radius. It tends to zero as the shell shrinks.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 8,
  "why": "<p>The leading finite nonrelativistic reaction force is <span class=\"fl-inline\">\\mathbf F_r=K\\dot{\\mathbf a}</span>, with <span class=\"fl-inline\">K=q^2/(6\\pi\\epsilon_0c^3)</span>. Changes in acceleration matter. For sinusoidal motion, <span class=\"fl-inline\">\\dot{\\mathbf a}=-\\omega^2\\mathbf v</span>, so the force opposes the velocity.</p>",
  "other": {
   "A": "<p>In harmonic motion the force can be written as a term proportional to velocity, but its coefficient depends on the frequency of that motion.</p>",
   "B": "<p>A force proportional to displacement is a restoring force in a harmonic oscillator. It has zero cycle-average work.</p>",
   "C": "<p>The time integral gives a velocity change and depends on the endpoint data. The local reaction term involves another differentiation.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 8,
  "why": "<p>The charge can exchange energy with the nearby field as well as send energy outward. The instantaneous mechanical reaction power includes <span class=\"fl-inline\">K\\,d(\\mathbf a\\cdot\\mathbf v)/dt</span> in addition to <span class=\"fl-inline\">-P_{\\rm rad}</span>. The extra term accounts for reversible near-field storage.</p>",
  "other": {
   "A": "<p>The full energy balance includes the change of energy in the field near the charge as well as flux to large distances.</p>",
   "C": "<p>The radiation field has a nonzero Poynting flux. Its contribution to the mechanical energy budget survives averaging over a cycle.</p>",
   "D": "<p>Comparing corresponding retarded times accounts for travel delay, but the near-field energy can still change during that interval.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 9,
  "why": "<p>In the absence of an external force the point equation becomes <span class=\"fl-inline\">\\mathbf a=\\tau\\dot{\\mathbf a}</span> with <span class=\"fl-inline\">\\tau&gt;0</span>. This admits a growing exponential even in free motion. Removing it by a future boundary condition can make acceleration depend on a later applied force.</p>",
  "other": {
   "B": "<p>The free equation admits a constant <b>velocity</b> solution. A nonzero constant acceleration would violate <span class=\"fl-inline\">\\mathbf a=\\tau\\dot{\\mathbf a}</span> in the absence of a force.</p>",
   "C": "<p>With <span class=\"fl-inline\">\\tau&gt;0</span> the free acceleration equation has a positive growth rate <span class=\"fl-inline\">1/\\tau</span>. An ordinary damping transient would require a negative rate.</p>",
   "D": "<p>A nonzero initial acceleration supplies the coefficient of a growing exponential. Position and velocity alone do not specify it.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 9,
  "why": "<p>Accelerated charges produce outward electromagnetic power. In periodic motion the near field returns to its initial state each cycle. The external agent must supply the radiated energy. Deleting every self-interaction would remove the mechanism accounting for this mechanical work.</p>",
  "other": {
   "A": "<p>Discarding the force on the source does not by itself change the Coulomb integral that produces the divergent energy.</p>",
   "B": "<p>A finite jerk coefficient survives the shrinking-shell limit. The divergent inertia is only one part of the expansion.</p>",
   "C": "<p>During a complete period the near field returns to its initial state. It cannot provide the net energy radiated on every cycle.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 10,
  "why": "<p>Ordinary Maxwell theory in vacuum has a linear constitutive relation and admits superposition. Born–Infeld theory changes the strong-field constitutive response so that field contributions no longer superpose linearly. This can alter the near-source energy integral.</p>",
  "other": {
   "A": "<p>A finite charge distribution modifies the source. The strong-field strategy here modifies how the vacuum fields respond even for a specified source.</p>",
   "B": "<p>The change is in the local field law. Choosing propagation conditions in time is a separate issue.</p>",
   "C": "<p>A mass adjustment changes how mechanical inertia is assigned. It cannot by itself change superposition of electromagnetic fields.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 10,
  "why": "<p>For separation <span class=\"fl-inline\">R</span>, a retarded field samples the source at <span class=\"fl-inline\">t-R/c</span>, while an advanced field samples it at <span class=\"fl-inline\">t+R/c</span>. Both solve the local wave equation. The boundary and initial data determine which solution describes the physical situation.</p>",
  "other": {
   "A": "<p>The same source strength appears in either solution. Changing the sign of a charge reverses its field without exchanging the two time conditions.</p>",
   "C": "<p>Both Green functions can be defined in the same space. They differ in whether they sample earlier or later source times.</p>",
   "D": "<p>Inward and outward waves can both have positive energy density. The direction of energy flux is distinct from the sign of the stored energy.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 11,
  "why": "<p>The small shell contributes an inertial term proportional to <span class=\"fl-inline\">1/a</span>. In the equation of motion it can be combined with the mechanical mass so that <span class=\"fl-inline\">m_{\\rm obs}=m_{\\rm bare}(a)+m_{\\rm em}(a)</span> is fixed. This bookkeeping alone does not solve the dynamics of the point limit.</p>",
  "other": {
   "A": "<p>The finite radiation-reaction term depends on the time derivative of acceleration. Combining two coefficients of acceleration leaves it in place.</p>",
   "B": "<p>The field energy of the point source still diverges. The prescription holds a measured mass fixed as the shell radius changes.</p>",
   "D": "<p>A neutral limit would remove the Coulomb field. Mass renormalization keeps the physical charge fixed while adjusting a mass parameter.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 11,
  "why": "<p>In SI units the nonrelativistic power is <span class=\"fl-inline\">P=q^2|\\mathbf a|^2/(6\\pi\\epsilon_0c^3)</span>. The radiation field is linear in transverse acceleration. The energy flux is quadratic in that field, giving the squared acceleration dependence.</p>",
  "other": {
   "B": "<p>Uniform motion can have nonzero speed and zero acceleration. It gives no radiation in the free-space Larmor model.</p>",
   "C": "<p>The radiation should vanish as acceleration tends to zero. An inverse law would diverge instead.</p>",
   "D": "<p>The Larmor formula for a point charge contains no source volume. A source size matters only when the point approximation fails.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 12,
  "why": "<p>Net charge is an integral over the charge distribution. Opposite contributions can cancel that integral while leaving electric fields inside the object. Internal currents can also support magnetic fields. Both kinds of field contribute to the energy.</p>",
  "other": {
   "A": "<p>A neutral pair of separated opposite charges has a dipole field. Total charge alone fixes only the leading monopole contribution.</p>",
   "C": "<p>A massive neutral object can contain separated charges. The rest mass is not a condition for cancellation of local fields.</p>",
   "D": "<p>The self-energy refers to fields sourced by the object. It can be present with or without an applied field.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 12,
  "why": "<p>Outside a localized source let <span class=\"fl-inline\">u=r\\phi</span>. The static massive-field equation reduces to <span class=\"fl-inline\">u''=\\mu^2u</span>. The growing exponential is excluded at large radius. Dividing the remaining solution by <span class=\"fl-inline\">r</span> gives the Yukawa factor.</p>",
  "other": {
   "A": "<p>An unscreened <span class=\"fl-inline\">1/r</span> profile gives a constant <span class=\"fl-inline\">u=r\\phi</span>. For <span class=\"fl-inline\">\\mu&gt;0</span> this fails <span class=\"fl-inline\">u''=\\mu^2u</span> unless the solution vanishes.</p>",
   "B": "<p>A pure exponential omits the radial factor required by the three-dimensional Laplacian. It would solve the reduced equation for <span class=\"fl-inline\">u</span>.</p>",
   "D": "<p>The growing exponential solves the local radial equation but violates the condition at large distance.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 13,
  "why": "<p>The exponential falls to <span class=\"fl-inline\">1/e</span> of its original factor at <span class=\"fl-inline\">\\mu r=1</span>. With <span class=\"fl-inline\">\\mu=mc/\\hbar</span>, this length is <span class=\"fl-inline\">\\ell=\\hbar/(mc)</span>. A larger mass shortens the range.</p>",
  "other": {
   "A": "<p>A larger mass increases the coefficient of <span class=\"fl-inline\">r</span> in the exponential. The same attenuation then occurs at a shorter distance.</p>",
   "C": "<p>The decay scale contains the mediator mass explicitly through <span class=\"fl-inline\">\\mu=mc/\\hbar</span>.</p>",
   "D": "<p>The field equation contains a mass squared, but solving for the exponential decay constant takes a square root. The length is its reciprocal.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 13,
  "why": "<p>Among exchanged hadrons, a light pion has a relatively long range <span class=\"fl-inline\">\\hbar/(m_\\pi c)</span>. Its exchange captures a long-distance contribution to the force between nucleons. Short-distance structure and many-body effects require additional terms.</p>",
  "other": {
   "A": "<p>A model built from nucleons and exchanged pions describes an effective interaction. It does not account for every scale or all the internal dynamics of the constituents.</p>",
   "C": "<p>A Yukawa tail has a finite decay length set by the mediator mass. A vacuum Coulomb potential falls as <span class=\"fl-inline\">1/r</span> without that exponential.</p>",
   "D": "<p>The light mediator gives the longest spatial tail among the exchanged hadrons considered here. Short-distance structure needs more information.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 14,
  "why": "<p>The static operator is <span class=\"fl-inline\">\\nabla^2-\\mu^2</span>. Taking <span class=\"fl-inline\">\\mu\\to0</span> returns the Poisson operator. For a point source with a fixed coupling, the corresponding solution has the same <span class=\"fl-inline\">1/r</span> dependence as an electrostatic potential.</p>",
  "other": {
   "B": "<p>Increasing <span class=\"fl-inline\">\\mu</span> suppresses the interaction at any fixed positive distance. The unscreened limit requires an increasing range.</p>",
   "C": "<p>Turning off the source makes both fields vanish and gives no test of the radial dependence.</p>",
   "D": "<p>Sending <span class=\"fl-inline\">r</span> to zero tests a small region near the source. It does not remove the mass term from the field equation.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 14,
  "why": "<p>A stable extended particle needs internal forces to hold its charge distribution together. Those forces contribute to the energy and momentum measured in different frames. The field calculation alone leaves out the mechanism that makes the model stable.</p>",
  "other": {
   "A": "<p>The calculation identifies one contribution to inertia. It leaves the energy and stress of the binding mechanism undetermined.</p>",
   "C": "<p>The divergent field energy and the problematic free solutions of the reaction equation remain issues for the ideal classical point model.</p>",
   "D": "<p>Conservation of the full energy and momentum is exactly what reveals the omitted degrees of freedom.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 15,
  "why": "<p>Energy has units <span class=\"fl-inline\">\\mathrm{kg\\,m^2/s^2}</span>. Dividing by <span class=\"fl-inline\">c^2</span> removes the two powers of speed and leaves kilograms. A formula lacking that factor fails the units test before any numerical substitution.</p>",
  "other": {
   "A": "<p>A change of charge sign preserves an energy proportional to <span class=\"fl-inline\">q^2</span> whether or not the conversion factor is correct.</p>",
   "B": "<p>A dimensionless geometric factor can alter the numerical coefficient. It cannot supply the missing units of squared speed.</p>",
   "D": "<p>Gauge changes preserve the fields and their energy. They cannot convert joules to kilograms.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 15,
  "why": "<p>The shell’s electric field vanishes inside and matches the point-charge field outside. The integral starts at the physical radius <span class=\"fl-inline\">a&gt;0</span>, giving <span class=\"fl-inline\">\\int_a^\\infty dr/r^2=1/a</span>. The divergence returns if this radius is sent to zero at fixed charge.</p>",
  "other": {
   "B": "<p>The energy integral already converges at its upper limit. The unbounded contribution comes from the region nearest the point charge.</p>",
   "C": "<p>A voltage reference shift leaves the local energy density <span class=\"fl-inline\">\\epsilon_0 E^2/2</span> unchanged.</p>",
   "D": "<p>The shell energy contains a factor <span class=\"fl-inline\">1/a</span>. Taking the radius back to zero restores the divergence.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 16,
  "why": "<p>At fixed charge the energy varies as <span class=\"fl-inline\">1/a</span>. Replacing <span class=\"fl-inline\">a</span> by <span class=\"fl-inline\">2a</span> therefore gives <span class=\"fl-inline\">U(2a)=U(a)/2</span>. During a slow expansion the repelling charges can do work as the field energy falls.</p>",
  "other": {
   "A": "<p>At the larger radius the same charge produces a lower surface voltage. The assembly work <span class=\"fl-inline\">qV/2</span> decreases.</p>",
   "C": "<p>The surface potential is proportional to <span class=\"fl-inline\">1/a</span>, while the surface field goes as <span class=\"fl-inline\">1/a^2</span>. Energy at fixed charge follows the potential.</p>",
   "D": "<p>A shell can do work on its surroundings as it expands without losing charge. The field energy depends on size too.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 16,
  "why": "<p>Replacing <span class=\"fl-inline\">q</span> by <span class=\"fl-inline\">-q</span> reverses both <span class=\"fl-inline\">\\mathbf E</span> and <span class=\"fl-inline\">\\mathbf B</span>. Their cross product stays the same at every point. Thus the total field momentum, which is proportional to <span class=\"fl-inline\">q^2</span>, has unchanged direction and magnitude.</p>",
  "other": {
   "B": "<p>Changing the sign of just one factor would reverse <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B</span>. Both factors change sign here.</p>",
   "C": "<p>The two signs describe separate experiments. There is no superposition of opposite fields that could cancel within either one.</p>",
   "D": "<p>Reversing the charge introduces no new preferred transverse direction. Each shell remains spherically symmetric in its rest frame.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 17,
  "why": "<p>The field exerts outward stress on the shell. Its energy and momentum alone need not transform as a closed particle’s four-momentum. Direct integration gives <span class=\"fl-inline\">\\mathbf P_{\\rm em}=\\tfrac43(U_{\\rm em}/c^2)\\mathbf v</span>. A complete model also accounts for the stabilizing matter.</p>",
  "other": {
   "A": "<p>A moving observer sees a magnetic field as well as an electric field. Their cross product gives a nonzero momentum density.</p>",
   "B": "<p>The field energy and momentum both contain two powers of charge, so the sign of <span class=\"fl-inline\">q</span> cannot change the coefficient.</p>",
   "C": "<p>The quantity <span class=\"fl-inline\">U_{\\rm em}</span> is already a volume integral. Multiplying it by a volume would give the wrong units for the proposed momentum.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 18,
  "why": "<p>Deliver a known external impulse and measure the small change in the velocity of the complete system. The coefficient <span class=\"fl-inline\">\\Delta P_{\\rm total}/\\Delta v</span> includes field, material and binding contributions. Isolating the field momentum would omit some of them.</p>",
  "other": {
   "B": "<p>This neglects the rest energies of the material and binding system. The full rest energy is required for a closed-system mass.</p>",
   "C": "<p>That slope measures just the field contribution. The stresses holding the shell together also carry momentum in the moving frame.</p>",
   "D": "<p>Equal surface charges can be supported on shells of different radii and different material masses. Charge alone cannot determine the total inertia.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 18,
  "why": "<p>The supporting material has rest energy, and its stresses contribute to momentum density in a moving frame. For a static isolated system the integrated supporting stresses balance the field stresses. Keeping both restores the closed-system transformation law.</p>",
  "other": {
   "A": "<p>The central potential depends on the charge and radius. It supplies no information about the stress or mass of the supports.</p>",
   "B": "<p>Duplicating an energy term does not account for the momentum contributed by stresses after a boost.</p>",
   "C": "<p>A charge distribution translating uniformly in free space produces no acceleration radiation. Its supporting matter still has energy and momentum.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 19,
  "why": "<p>The definition fixes a length scale. It contains no measurement of how the charge is distributed. A hollow shell and a solid sphere can have the same charge and mass yet different electrostatic energies at the same geometric radius.</p>",
  "other": {
   "A": "<p>The defining relation <span class=\"fl-inline\">r_e=e^2/(4\\pi\\epsilon_0m_e c^2)</span> puts the mass in the denominator, so this scaling does follow.</p>",
   "C": "<p>Both quantities have dimensions of length. Their ratio is dimensionless regardless of the particle's internal structure.</p>",
   "D": "<p>Dividing the Coulomb coefficient <span class=\"fl-inline\">e^2/(4\\pi\\epsilon_0)</span> by a length does give an energy. At <span class=\"fl-inline\">r_e</span> it equals <span class=\"fl-inline\">m_ec^2</span>.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 20,
  "why": "<p>Energy density, momentum density and stress are components of a single energy–momentum tensor. Changing frames mixes these components. A stress present in the rest frame can contribute to momentum in a moving frame, even for steady translation.</p>",
  "other": {
   "A": "<p>The stabilizing stresses balance the shell's outward pressure. They make no change to the vacuum wave speed.</p>",
   "B": "<p>The aim is precisely to account for all contributions required by total momentum conservation.</p>",
   "C": "<p>Mechanical support need not cancel the magnetic field due to the moving charge. It supplies inward traction in the rest frame.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 20,
  "why": "<p>With constant velocity the acceleration and all its derivatives vanish. The shell’s inertial and radiation-reaction terms both vanish. This allows a nonzero local outward electrostatic pressure whose vector sum over the sphere is zero.</p>",
  "other": {
   "B": "<p>Constant speed on a circle requires a changing velocity vector. Both acceleration and the time derivative of acceleration are nonzero.</p>",
   "C": "<p>The derivative term vanishes for constant acceleration, but a finite charged shell still has the inertial term <span class=\"fl-inline\">-m_{\\rm em}\\mathbf a</span>.</p>",
   "D": "<p>Oscillation produces nonzero self-force terms during the cycle. A zero average of a component does not make it zero at each instant.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 21,
  "why": "<p>In addition to the divergent acceleration term, the expansion contains <span class=\"fl-inline\">q^2\\dot{\\mathbf a}/(6\\pi\\epsilon_0c^3)</span>. Its coefficient is independent of the shell radius. Higher finite-size corrections vanish in the smooth-motion limit.</p>",
  "other": {
   "A": "<p>For fixed charge the field inertia grows as the inverse radius and has no finite point limit.</p>",
   "C": "<p>With smooth prescribed motion this correction vanishes in proportion to the radius.</p>",
   "D": "<p>A drag force on a freely translating shell would pick out a preferred inertial frame. The expansion starts with acceleration.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 21,
  "why": "<p>By the product rule, <span class=\"fl-inline\">\\dot{\\mathbf a}\\cdot\\mathbf v</span> equals the derivative of <span class=\"fl-inline\">\\mathbf a\\cdot\\mathbf v</span> minus <span class=\"fl-inline\">|\\mathbf a|^2</span>. The derivative integrates to zero over a period. The mechanical power therefore has the opposite sign to the outward radiation flux.</p><span class=\"fl-display\">\\langle\\mathbf F_r\\cdot\\mathbf v\\rangle=-K\\langle|\\mathbf a|^2\\rangle=-\\langle P_{\\rm rad}\\rangle</span>",
  "other": {
   "A": "<p>The Larmor power counts energy leaving the system. The mechanical reaction removes that energy over a full cycle, so its average work is negative.</p>",
   "B": "<p>Averaging the acceleration first erases the oscillation. The radiated power depends on the average <b>square</b>, which remains positive.</p>",
   "C": "<p>Integrating the product rule leaves exactly one negative copy of the mean acceleration squared. Both power expressions have the same coefficient.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 22,
  "why": "<p>Its integral is the final value of <span class=\"fl-inline\">\\mathbf a\\cdot\\mathbf v</span> minus its initial value. Both velocity and acceleration recur after a full period, so the endpoint contribution vanishes. The average reaction power then balances the radiated power with the opposite sign.</p>",
  "other": {
   "A": "<p>A growing speed can give different initial and final values of <span class=\"fl-inline\">\\mathbf a\\cdot\\mathbf v</span>. For constant acceleration from rest the final value is <span class=\"fl-inline\">|\\mathbf a|^2 t</span>.</p>",
   "B": "<p>Starting at rest makes the first endpoint zero. The later endpoint can have a nonzero projection of acceleration on velocity.</p>",
   "D": "<p>The boundary term contains velocity and acceleration. A trajectory can revisit a position with different values of both.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 23,
  "why": "<p>Use the leading equation <span class=\"fl-inline\">m\\mathbf a=\\mathbf F_{\\rm ext}</span> inside the small derivative correction. To first order, <span class=\"fl-inline\">m\\mathbf a\\simeq\\mathbf F_{\\rm ext}+\\tau\\dot{\\mathbf F}_{\\rm ext}</span>. This reduces the derivative order and keeps only terms controlled by the slow-variation approximation.</p>",
  "other": {
   "A": "<p>Retaining the growing homogeneous part gives a nonzero acceleration even after the force has ended. This is the runaway motion to be excluded.</p>",
   "B": "<p>Increasing a positive <span class=\"fl-inline\">\\tau</span> changes the time scale of <span class=\"fl-inline\">e^{t/\\tau}</span> but leaves the growing solution in the equation.</p>",
   "D": "<p>Reversing the applied force changes the driven motion. The force-free homogeneous equation still admits the same runaway.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 23,
  "why": "<p>In a driven periodic experiment, measure the energy supplied by the drive and compare it with the energy radiated over a cycle. Once the mechanical and near-field energies repeat, the extra input work must account for the outgoing radiation.</p>",
  "other": {
   "A": "<p>A uniformly translating charge in vacuum has no acceleration radiation. An extra drag in that case would introduce a new problem.</p>",
   "B": "<p>Radiation carries energy and momentum away while the source's electric charge is conserved.</p>",
   "C": "<p>A stationary and an accelerating charge can occupy the same position. Their radiation powers need not agree.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 24,
  "why": "<p>When the fields are small compared with the nonlinear scale, expanding the field energy leaves the ordinary quadratic Maxwell term at leading order. The familiar linear field equations and superposition must then be recovered to that accuracy.</p>",
  "other": {
   "A": "<p>In the weak static field of a localized charge, the leading Maxwell field still has its inverse-square dependence on distance.</p>",
   "B": "<p>Weak sources give a weak response proportional to the source strength at leading order. An identically vanishing response would miss that term.</p>",
   "D": "<p>Mixing comes from nonlinear corrections. Those corrections become small relative to the linear term as the amplitudes decrease.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 24,
  "why": "<p>Treating future source values as inputs to an earlier measurement raises a causality problem. An advanced Green function can be used mathematically with final boundary conditions. A physical model must explain how its global conditions reproduce observed causal responses.</p>",
  "other": {
   "A": "<p>Both advanced and retarded Green functions solve the same local differential equation. Their support in time is different.</p>",
   "B": "<p>Vacuum electromagnetic energy is a sum of squares with positive coefficients. A reversal of energy flow need not change the sign of stored energy.</p>",
   "C": "<p>An advanced solution depends on a later source state even for a source whose entire motion remains slower than light.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 25,
  "why": "<p>The coefficient of <span class=\"fl-inline\">\\dot{\\mathbf a}</span> remains finite as the radius decreases. The equation still requires a prescription for choosing its physical solutions. Fixing inertial mass therefore leaves the radiation and stability questions to be addressed separately.</p>",
  "other": {
   "A": "<p>The mass redefinition combines terms proportional to acceleration. It leaves the derivative of acceleration and the need to select the physical solution.</p>",
   "B": "<p>A finite self-force remains for time-dependent motion. A static force alone cannot account for radiation in periodic motion.</p>",
   "D": "<p>The adjustment is made to keep a specified measured mass finite. Its value need not be zero.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 26,
  "why": "<p>At each time replacing <span class=\"fl-inline\">\\mathbf a(t)</span> by <span class=\"fl-inline\">2\\mathbf a(t)</span> multiplies <span class=\"fl-inline\">|\\mathbf a|^2</span> by four. Averaging over the same period leaves this factor unchanged. The radiated energy per period also quadruples.</p>",
  "other": {
   "B": "<p>The radiation field amplitude doubles, but the energy flux depends on the square of that amplitude.</p>",
   "C": "<p>A sinusoid has zero mean and a nonzero mean square. Larmor power depends on the latter.</p>",
   "D": "<p>An eightfold increase would require cubic scaling. Only two factors of acceleration appear in the power.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 26,
  "why": "<p>Scattering at different momentum transfers samples a form factor, which can reveal spatial structure even when the zero-momentum charge sum vanishes. A magnetic moment also probes the response of internal currents or spins to a magnetic field.</p>",
  "other": {
   "B": "<p>A distant Gaussian surface measures total charge. Every neutral distribution gives zero net flux through it, whatever its internal pattern.</p>",
   "C": "<p>The absence of a leading Coulomb term confirms the zero net charge. It cannot resolve a distribution of compensating charges.</p>",
   "D": "<p>A change of observer can change the measured velocity without altering any internal structure of the particle.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 27,
  "why": "<p>The inverse range is <span class=\"fl-inline\">\\mu=mc/\\hbar</span>. At fixed <span class=\"fl-inline\">r</span>, letting <span class=\"fl-inline\">m</span> vanish sends <span class=\"fl-inline\">e^{-\\mu r}</span> to one, leaving the inverse-distance law. This limit concerns spatial dependence. The coupling determines sign and strength.</p>",
  "other": {
   "A": "<p>The exponential tends to a constant while the geometric factor <span class=\"fl-inline\">1/r</span> remains.</p>",
   "B": "<p>The source coupling stays fixed. Removing the mediator mass removes the exponential suppression.</p>",
   "D": "<p>In the massless limit the exterior equation is Laplace's equation. In three dimensions <span class=\"fl-inline\">\\nabla^2 r^2=6</span> away from the origin.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 27,
  "why": "<p>At fixed <span class=\"fl-inline\">\\hbar</span> and <span class=\"fl-inline\">c</span>, the product <span class=\"fl-inline\">m\\ell=\\hbar/c</span> is constant. A mediator of twice the mass has half the range. The exponential now decays twice as quickly with distance.</p>",
  "other": {
   "B": "<p>A heavier mediator increases the inverse range. The distance to the same exponential attenuation must shrink.</p>",
   "C": "<p>Mass appears squared in the field equation. The exponential decay constant depends on its square root and is linear in mass.</p>",
   "D": "<p>The coupling sets the strength of the source. The mass in the exponential sets the range.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 28,
  "why": "<p>At short distances the simple long-range contribution no longer dominates. Multi-pion processes, short-range interactions and the quark and gluon structure of nucleons all matter for a fuller description. Their effects can be represented by extra terms in a low-energy model.</p>",
  "other": {
   "A": "<p>The single-pion term already includes finite range through the mediator mass. Shorter separations can bring in new processes.</p>",
   "B": "<p>Angular dependence of a one-pion contribution can already appear in a spin-dependent exchange model. It cannot represent every additional channel.</p>",
   "D": "<p>The single massive exchange already includes radial decay. Restoring only the geometric <span class=\"fl-inline\">1/r</span> factor cannot supply the omitted short-distance dynamics.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 29,
  "why": "<p>At fixed <span class=\"fl-inline\">r</span>, the expansion <span class=\"fl-inline\">e^{-\\mu r}=1-\\mu r+\\cdots</span> makes the limit explicit. The leading term is one. A limit in which <span class=\"fl-inline\">r</span> increases along with the range needs separate analysis.</p>",
  "other": {
   "A": "<p>Exponential suppression to zero requires <span class=\"fl-inline\">\\mu r</span> to grow large and positive. Here the product tends to zero.</p>",
   "B": "<p>For nonnegative <span class=\"fl-inline\">\\mu</span> and distance <span class=\"fl-inline\">r</span>, this factor is bounded above by one.</p>",
   "C": "<p>The inverse distance is a separate multiplier in the full potential. The exponential factor by itself is dimensionless.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 29,
  "why": "<p>Set a boundary enclosing the complete isolated system and sum all field, matter and binding contributions. Check local conservation and the transformation of their total. An unaccounted stress or external support can exchange momentum with the chosen subsystem.</p>",
  "other": {
   "A": "<p>A term that contributes little or no rest-frame momentum can matter after a boost. Size in one frame is an unreliable selection rule.</p>",
   "B": "<p>A supported shell at rest can have nonzero local stress while its total momentum is zero.</p>",
   "D": "<p>Fields can exchange energy and momentum with the material sources. Their separate integral need not transform as the complete particle's four-momentum.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 30,
  "why": "<p>Since <span class=\"fl-inline\">v/c</span> is dimensionless, <span class=\"fl-inline\">Uv/c</span> still has energy units. Momentum has units of energy divided by speed. A linear low-speed expression must scale as <span class=\"fl-inline\">U\\mathbf v/c^2</span> times a dimensionless coefficient. Units alone cannot fix that coefficient.</p>",
  "other": {
   "A": "<p>The proposed expression changes sign under velocity reversal even though it has incorrect dimensions.</p>",
   "C": "<p>Both the proposed expression and the corrected one are proportional to <span class=\"fl-inline\">\\mathbf v</span>, so both vanish at rest.</p>",
   "D": "<p>Both scale linearly with <span class=\"fl-inline\">U</span>. This test cannot reveal a missing inverse power of speed.</p>"
  }
 },
 "FRQ-01": {
  "page": 31,
  "why": "<p><b>(a)</b> By Gauss’s law and spherical symmetry, <span class=\"fl-inline\">E=0</span> inside. Outside, the radial field is <span class=\"fl-inline\">E_r=q/(4\\pi\\epsilon_0r^2)</span>. Consider the static field alone. A prescribed support holds the shell fixed.</p><p><b>(b)</b> The electric energy density is <span class=\"fl-inline\">\\epsilon_0 E^2/2</span>. A spherical layer has volume <span class=\"fl-inline\">4\\pi r^2dr</span>, so</p><span class=\"fl-display\">U=\\frac{q^2}{8\\pi\\epsilon_0}\\int_a^\\infty\\frac{dr}{r^2}=\\frac{q^2}{8\\pi\\epsilon_0a}</span><p><b>(c)</b> The antiderivative is <span class=\"fl-inline\">-1/r</span>. The outer endpoint contributes zero. All the divergence comes from letting the inner radius approach zero, where the Coulomb field is strongest.</p><p><b>(d)</b> Doubling the radius halves the energy. As a check, when the accumulated charge is <span class=\"fl-inline\">q'</span> the surface potential is <span class=\"fl-inline\">q'/(4\\pi\\epsilon_0a)</span>. Bringing in <span class=\"fl-inline\">dq'</span> costs this potential times <span class=\"fl-inline\">dq'</span>. Integrating from zero to <span class=\"fl-inline\">q</span> gives the same factor <span class=\"fl-inline\">q^2/2</span> divided by <span class=\"fl-inline\">4\\pi\\epsilon_0a</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 32,
  "why": "<p><b>(a)</b> The Coulomb field falls as <span class=\"fl-inline\">1/r^2</span>. Its energy density falls as <span class=\"fl-inline\">1/r^4</span>, while the layer volume grows as <span class=\"fl-inline\">r^2dr</span>. Define <span class=\"fl-inline\">K=q^2/(8\\pi\\epsilon_0)</span> so that <span class=\"fl-inline\">dU=K\\,dr/r^2</span>.</p><p><b>(b)</b> Integrating over disjoint radial layers gives</p><span class=\"fl-display\">U(a,b)=K\\left(\\frac1a-\\frac1b\\right)</span><p><b>(c)</b> The total exterior energy is <span class=\"fl-inline\">K/a</span>. Putting <span class=\"fl-inline\">b=2a</span> gives <span class=\"fl-inline\">K/(2a)</span>, exactly half. The first shell of thickness <span class=\"fl-inline\">a</span> holds as much energy as all the remaining space.</p><p><b>(d)</b> For <span class=\"fl-inline\">b=na</span>, the fraction inside is <span class=\"fl-inline\">1-1/n</span>. Equating this to <span class=\"fl-inline\">0.90</span> gives <span class=\"fl-inline\">n=10</span>, so <span class=\"fl-inline\">90\\%</span> lies between <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">10a</span>. This region shrinks with the cutoff radius.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> To first order in <span class=\"fl-inline\">v/c</span>, take the electric field to be radial and <span class=\"fl-inline\">\\mathbf B=\\mathbf v\\times\\mathbf E/c^2</span>. The momentum density is <span class=\"fl-inline\">\\mathbf g=\\epsilon_0\\mathbf E\\times\\mathbf B</span>.</p><p><b>(b)</b> Choose the <span class=\"fl-inline\">z</span> axis along <span class=\"fl-inline\">\\mathbf v</span>. Expanding the triple product gives <span class=\"fl-inline\">g_z=\\epsilon_0v(E^2-E_z^2)/c^2</span>. The angular factor is <span class=\"fl-inline\">\\sin^2\\theta</span>, with mean</p><span class=\"fl-display\">\\frac12\\int_{-1}^1(1-u^2)\\,du=\\frac23</span><p><b>(c)</b> Transverse components cancel in opposite directions. Using <span class=\"fl-inline\">U_{\\rm em}=\\epsilon_0\\int E^2\\,dV/2</span> gives</p><span class=\"fl-display\">\\mathbf P_{\\rm em}=\\frac{2\\epsilon_0\\mathbf v}{3c^2}\\int E^2\\,dV=\\frac{4U_{\\rm em}}{3c^2}\\mathbf v</span><p><b>(d)</b> Reversing charge flips both fields and leaves their cross product unchanged. Reversing velocity alone flips the magnetic field and the momentum. These checks fix the expected sign and direction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> Apply a small impulse and measure the velocity change after internal transients settle. For a closed supported body the slope <span class=\"fl-inline\">dP_{\\rm total}/dv</span> near rest measures its total inertial mass.</p><p><b>(b)</b> The field part is linear in <span class=\"fl-inline\">v</span> to this order. Its coefficient is</p><span class=\"fl-display\">m_{\\rm em}=\\frac{dP_{\\rm em}}{dv}\\bigg|_{v=0}=\\frac{4U_{\\rm em}}{3c^2}</span><p><b>(c)</b> This exceeds <span class=\"fl-inline\">U_{\\rm em}/c^2</span> by one third of that value. The field exchanges momentum with the material supporting the charge. Applying a closed-particle transformation to the field alone misses that exchange.</p><p><b>(d)</b> Include all matter and binding stresses in the energy–momentum tensor. The complete isolated system should satisfy <span class=\"fl-inline\">E^2-c^2|\\mathbf P|^2=M^2c^4</span> in every inertial frame. Its low-speed slope is then <span class=\"fl-inline\">M=E_{\\rm rest}/c^2</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> Use the electrostatic scale <span class=\"fl-inline\">e^2/(4\\pi\\epsilon_0r)</span> for a separation <span class=\"fl-inline\">r</span>. Equating this scale to <span class=\"fl-inline\">m_ec^2</span> defines a comparison length. So far we have specified no shape for the electron.</p><p><b>(b)</b> Solving for <span class=\"fl-inline\">r</span> gives</p><span class=\"fl-display\">r_e=\\frac{e^2}{4\\pi\\epsilon_0m_ec^2}</span><p>The numerator after division by <span class=\"fl-inline\">4\\pi\\epsilon_0</span> has units of energy times length. Dividing by energy leaves a length.</p><p><b>(c)</b> The ratio is <span class=\"fl-inline\">1.440/0.511\\simeq2.82</span> in femtometers. An actual thin shell’s electrostatic self-energy contains an extra factor <span class=\"fl-inline\">1/2</span>. Equating that energy to <span class=\"fl-inline\">m_ec^2</span> would give <span class=\"fl-inline\">r_e/2</span>. This dependence on the model rules out inferring a geometric boundary from the definition.</p><p><b>(d)</b> The reduced Compton length is <span class=\"fl-inline\">\\hbar c/(m_ec^2)\\simeq386\\,\\mathrm{fm}</span>. Its ratio to <span class=\"fl-inline\">r_e</span> is about <span class=\"fl-inline\">137</span>. It compares quantum localization with rest energy, while <span class=\"fl-inline\">r_e</span> compares an electromagnetic energy with the same rest energy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> The electric field exerts outward pressure. For a conducting surface with vacuum outside it is <span class=\"fl-inline\">\\epsilon_0E_{\\rm out}^2/2</span>. Static equilibrium requires inward traction of equal magnitude, supplied by binding forces.</p><p><b>(b)</b> Write <span class=\"fl-inline\">T^{\\mu\\nu}=T_{\\rm em}^{\\mu\\nu}+T_{\\rm matter}^{\\mu\\nu}</span>, including the binding stresses in the material term. The field loses momentum to matter at the same local rate that matter gains it. For an isolated system,</p><span class=\"fl-display\">\\partial_\\mu T^{\\mu\\nu}=0</span><p><b>(c)</b> A change of frame mixes stress components with energy and momentum density. Including only the field gives the familiar four-thirds coefficient for a slowly moving sphere. The supporting stresses also contribute in motion, so they must enter any comparison with the total rest energy.</p><p><b>(d)</b> When the support is removed the charge distribution expands. The original static shell is no longer a stationary particle model. Total energy and momentum of all matter and fields, including escaping radiation and any energy released by the support, remain conserved in a closed accounting.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> The field at one element depends on how other elements moved at earlier times. During acceleration, a pair of elements sample different retarded states, so the matter forces at the same instant need not cancel. Momentum can reside in the field.</p><p><b>(b)</b> For delay <span class=\"fl-inline\">\\Delta</span> of order <span class=\"fl-inline\">R/c</span>, Taylor expansion about the observation time gives</p><span class=\"fl-display\">\\mathbf v(t-\\Delta)=\\mathbf v(t)-\\Delta\\mathbf a(t)+\\tfrac12\\Delta^2\\dot{\\mathbf a}(t)+\\cdots</span><p>The expansion shows the derivative hierarchy. Its numerical coefficients in the force also require integration over the charge distribution.</p><p><b>(c)</b> For a slowly moving thin shell, write <span class=\"fl-inline\">K=q^2/(6\\pi\\epsilon_0c^3)</span>. The leading terms are</p><span class=\"fl-display\">\\mathbf F_{\\rm self}\\simeq-\\frac{Kc}{R}\\mathbf a+K\\dot{\\mathbf a}</span><p>The first term opposes acceleration and acts as inertia. The second has a finite coefficient and accounts for radiative work together with the change in nearby field energy.</p><p><b>(d)</b> All derivatives vanish in uniform translation. If <span class=\"fl-inline\">T</span> becomes comparable with <span class=\"fl-inline\">R/c</span>, successive Taylor terms are no longer small. One must retain the extended distribution and its actual delays.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> The finite force is <span class=\"fl-inline\">K\\dot a</span>, so its mechanical power on the charge is <span class=\"fl-inline\">K\\dot a\\,v</span>. Integrate in time between <span class=\"fl-inline\">t_1</span> and <span class=\"fl-inline\">t_2</span>.</p><p><b>(b)</b> The product rule gives <span class=\"fl-inline\">\\dot a v=d(av)/dt-a^2</span>, hence</p><span class=\"fl-display\">W_r=K[av]_{t_1}^{t_2}-K\\int_{t_1}^{t_2}a^2\\,dt</span><p>The endpoint term tracks reversible near-field energy. The integral with the minus sign is the energy removed by radiation.</p><p><b>(c)</b> Over a full period <span class=\"fl-inline\">av</span> returns to its initial value. Since <span class=\"fl-inline\">a=-A\\omega^2\\cos\\omega t</span>, the average mechanical power is <span class=\"fl-inline\">-KA^2\\omega^4/2</span>. The outgoing Larmor power averages <span class=\"fl-inline\">+KA^2\\omega^4/2</span>. A drive maintaining the motion supplies that energy.</p><p><b>(d)</b> For a general pulse, keep the difference <span class=\"fl-inline\">K(a_2v_2-a_1v_1)</span>. If acceleration has vanished at both endpoints, the difference is zero even for nonperiodic motion.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 37,
  "why": "<p><b>(a)</b> Since <span class=\"fl-inline\">\\dot a</span> is the third derivative of position, specifying initial position and velocity alone leaves a free initial acceleration. That extra freedom permits a new homogeneous solution.</p><p><b>(b)</b> With <span class=\"fl-inline\">F_{\\rm ext}=0</span>, <span class=\"fl-inline\">\\dot a=a/\\tau</span>. Integrating gives</p><span class=\"fl-display\">a(t)=a(0)e^{t/\\tau}</span><p>Any nonzero initial acceleration grows without external work. Choosing zero initial acceleration removes this mode for force-free motion.</p><p><b>(c)</b> For a force of finite duration, multiply the equation by the integrating factor <span class=\"fl-inline\">e^{-t/\\tau}</span> and set the growing mode to zero at late times. This selects</p><span class=\"fl-display\">a(t)=\\frac1{m\\tau}\\int_t^\\infty e^{-(s-t)/\\tau}F_{\\rm ext}(s)\\,ds</span><p>The solution samples later force values and may start accelerating just before the force switches on. This is the preacceleration difficulty.</p><p><b>(d)</b> Inside the correction already proportional to <span class=\"fl-inline\">\\tau</span>, use <span class=\"fl-inline\">\\dot a\\simeq\\dot F_{\\rm ext}/m</span>. Then <span class=\"fl-inline\">m a\\simeq F_{\\rm ext}+\\tau\\dot F_{\\rm ext}</span>. This second-order approximation is controlled when the force varies on a scale much longer than <span class=\"fl-inline\">\\tau</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 38,
  "why": "<p><b>(a)</b> Consider a complete period after transients disappear. The particle and its nearby reversible field return to their initial states. Any net energy flowing outward through a large sphere must be supplied by external work.</p><p><b>(b)</b> For a shell of radius <span class=\"fl-inline\">R</span> the leading self-force is <span class=\"fl-inline\">-m_{\\rm em}\\mathbf a+K\\dot{\\mathbf a}</span>, with <span class=\"fl-inline\">m_{\\rm em}\\propto1/R</span> and <span class=\"fl-inline\">K=q^2/(6\\pi\\epsilon_0c^3)</span>. Deletion removes both the divergent coefficient of inertia and the finite reaction term.</p><p><b>(c)</b> The inertia term does zero net work over a cycle. The other term does work <span class=\"fl-inline\">-K\\int |\\mathbf a|^2dt</span>. Removing it leaves the outgoing Larmor energy without a corresponding mechanical loss. The proposal also requires separating the total local field into contributions labeled by source.</p><p><b>(d)</b> A replacement must reproduce the energy supplied by the drive, the observed outgoing radiation and a causal, stable response. One check is to compare the cycle-averaged input work with the flux for motions of several amplitudes and frequencies.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">|E|\\ll E_*</span> with <span class=\"fl-inline\">\\alpha(E/E_*)^2\\ll1</span>, the leading response is the Maxwell law <span class=\"fl-inline\">D\\simeq\\epsilon_0E</span>. The first correction in <span class=\"fl-inline\">D</span> is cubic in the field.</p><p><b>(b)</b> Let <span class=\"fl-inline\">E_M=D/\\epsilon_0</span>. Substitute <span class=\"fl-inline\">E=E_M+\\delta E</span> and keep the leading small term. This gives <span class=\"fl-inline\">\\delta E\\simeq-\\alpha E_M^3/E_*^2</span>. At the same displacement the electric field is smaller.</p><p><b>(c)</b> For a point charge <span class=\"fl-inline\">D\\propto r^{-2}</span>. If the model holds even when the cubic term dominates, <span class=\"fl-inline\">E\\propto D^{1/3}\\propto r^{-2/3}</span>. The energy density <span class=\"fl-inline\">\\int_0^D E(D')\\,dD'</span> scales as <span class=\"fl-inline\">r^{-8/3}</span>. Multiplying by <span class=\"fl-inline\">r^2dr</span> gives an integrable <span class=\"fl-inline\">r^{-2/3}dr</span> near zero. This is a scaling test of the stipulated model.</p><p><b>(d)</b> A calibrated measurement of <span class=\"fl-inline\">D/E</span> versus <span class=\"fl-inline\">E^2</span> would show a constant intercept and a slope <span class=\"fl-inline\">\\epsilon_0\\alpha/E_*^2</span>. A bound on that slope constrains the model. Ordinary material response and instrument nonlinearity must be separated from any proposed vacuum effect.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> Both fields obey <span class=\"fl-inline\">\\mathcal L F=S</span> with the same linear operator and source. The weighted field therefore gives <span class=\"fl-inline\">wS+(1-w)S=S</span>. Equivalently, the difference of the advanced and retarded solutions obeys the homogeneous equation.</p><p><b>(b)</b> At wave speed <span class=\"fl-inline\">c</span>, a source change takes <span class=\"fl-inline\">r/c</span> to reach the observation point. Retarded dependence uses <span class=\"fl-inline\">t-r/c</span>. Advanced dependence uses <span class=\"fl-inline\">t+r/c</span>, the corresponding point on the future light cone.</p><p><b>(c)</b> Outgoing retarded radiation is determined by past source motion with appropriate initial data. Advanced fields require future boundary information. The differential equation alone leaves the relative weight undetermined.</p><p><b>(d)</b> An absorber proposal must specify the response of the other charges and its global boundary assumptions. It must show how any observable dependence on freely chosen future sources cancels and recover the correct radiative loss. The algebraic choice <span class=\"fl-inline\">w=1/2</span> alone establishes neither property.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 41,
  "why": "<p><b>(a)</b> The observed mass is inferred from the response of the whole model. The bare mass is the mechanical coefficient used before adding the field contribution. Its value depends on how the short-distance model is defined.</p><p><b>(b)</b> Move the electromagnetic term proportional to acceleration to the inertial side of the equation. Requiring <span class=\"fl-inline\">m_{\\rm obs}=m_{\\rm bare}(R)+m_{\\rm em}(R)</span> gives</p><span class=\"fl-display\">m_{\\rm bare}(R)=m_{\\rm obs}-\\frac{q^2}{6\\pi\\epsilon_0Rc^2}</span><p><b>(c)</b> The bare term becomes large and negative as <span class=\"fl-inline\">R</span> decreases. It cancels the positive divergence in this parameterization. For smooth motion the finite piece <span class=\"fl-inline\">q^2\\dot{\\mathbf a}/(6\\pi\\epsilon_0c^3)</span> survives and higher powers of <span class=\"fl-inline\">R</span> are suppressed.</p><p><b>(d)</b> Absorbing the divergence fixes one measured coefficient. It does not establish stable binding or resolve the boundary conditions for radiation reaction. It also supplies no quantum dynamics, spin or explanation of scattering beyond the classical model.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 42,
  "why": "<p><b>(a)</b> Compare the self-fields in separate experiments without an external field. Energy density is <span class=\"fl-inline\">(\\epsilon_0 E^2+B^2/\\mu_0)/2</span> and momentum density is <span class=\"fl-inline\">\\epsilon_0\\mathbf E\\times\\mathbf B</span>.</p><p><b>(b)</b> The electric field reverses under charge reversal. At low speed <span class=\"fl-inline\">\\mathbf B=\\mathbf v\\times\\mathbf E/c^2</span>, so the magnetic field reverses too. Their cross product obeys</p><span class=\"fl-display\">(-\\mathbf E)\\times(-\\mathbf B)=\\mathbf E\\times\\mathbf B</span><p><b>(c)</b> The squares and cross product are unchanged pointwise, so the integrated field energy and momentum agree. At a given velocity both shells have the same electromagnetic coefficient <span class=\"fl-inline\">4U_{\\rm em}/(3c^2)</span>.</p><p><b>(d)</b> Reversing velocity leaves the leading electric field unchanged and reverses only the magnetic field. The total field momentum reverses. The energy remains the same because its magnetic contribution is quadratic.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 43,
  "why": "<p><b>(a)</b> The field takes a time of order <span class=\"fl-inline\">R/c</span> to cross the distribution. During that delay the motion changes by a small fraction if <span class=\"fl-inline\">\\eta=R/(cT)\\ll1</span>.</p><p><b>(b)</b> Up to shape-dependent constants and a common factor of order <span class=\"fl-inline\">q^2/(4\\pi\\epsilon_0c^2)</span>, the successive force magnitudes scale as</p><span class=\"fl-display\">\\frac{|\\mathbf a|}{R},\\quad \\frac{|\\dot{\\mathbf a}|}{c},\\quad \\frac{R|\\ddot{\\mathbf a}|}{c^2}</span><p>With each time derivative introducing a factor of order <span class=\"fl-inline\">1/T</span>, their relative sizes are <span class=\"fl-inline\">1,\\eta,\\eta^2</span>.</p><p><b>(c)</b> The first term diverges like <span class=\"fl-inline\">1/R</span> and belongs to the inertial coefficient. The second stays finite. The third decreases linearly with <span class=\"fl-inline\">R</span> for a fixed acceleration history.</p><p><b>(d)</b> Here <span class=\"fl-inline\">\\eta=0.01</span>. The next finite-size term is of order one percent of the reaction term and <span class=\"fl-inline\">10^{-4}</span> of the inertial term before mass adjustment. If <span class=\"fl-inline\">T</span> approaches the light-crossing time, no such hierarchy remains and a truncated local expansion loses predictive control.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> A point source at the origin and no preferred direction give <span class=\"fl-inline\">\\phi=\\phi(r)</span>. Require decay at infinity. The origin can be singular because the equation includes a delta function.</p><p><b>(b)</b> For <span class=\"fl-inline\">r&gt;0</span>, <span class=\"fl-inline\">\\nabla^2\\phi=u''/r</span>. The radial equation becomes <span class=\"fl-inline\">u''-\\mu^2u=0</span>. The growing solution is excluded at infinity, leaving <span class=\"fl-inline\">\\phi=Ae^{-\\mu r}/r</span>.</p><p><b>(c)</b> Integrate over a ball of radius <span class=\"fl-inline\">b</span>. The mass term has integral of order <span class=\"fl-inline\">b^2</span> and vanishes as <span class=\"fl-inline\">b\\to0</span>. The surface term <span class=\"fl-inline\">4\\pi b^2\\phi'(b)</span> tends to <span class=\"fl-inline\">-4\\pi A</span>. Matching it to <span class=\"fl-inline\">-g</span> gives</p><span class=\"fl-display\">\\phi(r)=\\frac{g}{4\\pi r}e^{-\\mu r},\\quad \\ell=\\frac1\\mu</span><p><b>(d)</b> At fixed distance the exponential tends to one and the inverse-distance solution remains. Its normalization also agrees with the flux of a massless point source.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 44,
  "why": "<p><b>(a)</b> The distance dependence is proportional to <span class=\"fl-inline\">e^{-r/\\ell}/r</span>. The range <span class=\"fl-inline\">\\ell</span> is the distance over which the exponential factor alone drops to <span class=\"fl-inline\">1/e</span>. For a massive field the inverse length is <span class=\"fl-inline\">mc/\\hbar</span>.</p><p><b>(b)</b> Take the reciprocal and multiply numerator and denominator by <span class=\"fl-inline\">c</span>.</p><span class=\"fl-display\">\\ell=\\frac{\\hbar}{mc}=\\frac{\\hbar c}{mc^2}</span><p>An energy times a length divided by an energy leaves a length. This uses the reduced Compton wavelength.</p><p><b>(c)</b> At <span class=\"fl-inline\">140\\,\\mathrm{MeV}</span> the ratio is <span class=\"fl-inline\">197/140\\simeq1.41\\,\\mathrm{fm}</span>. The exponential changes substantially over nuclear length scales. There is no abrupt boundary at that distance.</p><p><b>(d)</b> At <span class=\"fl-inline\">700\\,\\mathrm{MeV}</span> the result is <span class=\"fl-inline\">197/700\\simeq0.281\\,\\mathrm{fm}</span>. The rest energy is five times larger, so the range is five times shorter.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 45,
  "why": "<p><b>(a)</b> The integral <span class=\"fl-inline\">\\int\\rho\\,dV</span> vanishes. This cancels the electric monopole term. Gauss’s law constrains total flux through a surrounding surface but does not force every local field to vanish.</p><p><b>(b)</b> Place <span class=\"fl-inline\">+q</span> on a sphere of radius <span class=\"fl-inline\">a</span> and <span class=\"fl-inline\">-q</span> on one of radius <span class=\"fl-inline\">b&gt;a</span>. The field is zero outside both and inside the inner sphere. Between them it has Coulomb magnitude. Integrating the energy density gives</p><span class=\"fl-display\">U=\\frac{q^2}{8\\pi\\epsilon_0}\\left(\\frac1a-\\frac1b\\right)&gt;0</span><p><b>(c)</b> A static pair of shells has no current. With circulating charge or internal spin moments, a neutral composite can have a magnetic moment if the contributions fail to cancel. Neutrality alone leaves this question open.</p><p><b>(d)</b> At zero momentum transfer a charge form factor measures the net charge. At finite momentum transfer the probe weights different positions with different phases. The contributions can then fail to cancel, revealing a spatial distribution.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 46,
  "why": "<p><b>(a)</b> At low energies one can organize the interaction in terms of nucleons and exchanged pions. This describes a long-range contribution to the residual interaction of composite particles. It leaves their internal quark and gluon dynamics implicit.</p><p><b>(b)</b> The massive propagator produces a radial factor with characteristic range</p><span class=\"fl-display\">\\frac{e^{-r/\\ell_\\pi}}{r},\\quad \\ell_\\pi=\\frac{\\hbar}{m_\\pi c}</span><p>With <span class=\"fl-inline\">m_\\pi c^2</span> near <span class=\"fl-inline\">140\\,\\mathrm{MeV}</span> the range is about <span class=\"fl-inline\">1.4\\,\\mathrm{fm}</span>. Heavier exchanges fall off faster.</p><p><b>(c)</b> A scalar function of separation alone gives the same result for every spin orientation. Actual pion exchange has spin and isospin dependence, including a tensor interaction. A radial scale by itself cannot determine those channels.</p><p><b>(d)</b> At shorter distances multi-pion contributions and short-range interactions matter. Effective models can represent unresolved dynamics by local terms. At higher resolution the underlying degrees of freedom are quarks and gluons. The mass–range relation still explains why the light pion is important far out.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 47,
  "why": "<p><b>(a)</b> The model must hold itself together, have a stable causal response, and assign energy and momentum consistently in all inertial frames. A finite rest energy gives only one of these checks.</p><p><b>(b)</b> Include the fields, material, binding forces and any constraints in the total stress–energy tensor. In isolation <span class=\"fl-inline\">\\partial_\\mu T^{\\mu\\nu}=0</span>. The energy part for a fixed volume reads</p><span class=\"fl-display\">\\frac{d}{dt}\\int_Vu\\,dV=-\\oint_{\\partial V}\\mathbf S\\cdot d\\mathbf A</span><p>Here <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">\\mathbf S</span> include every form of energy and energy flow. The spatial components similarly balance momentum against boundary stresses.</p><p><b>(c)</b> Even with a convergent electrostatic integral, an unsupported charge can fly apart. Missing stresses can also give a wrong momentum under a boost. Omitting radiation can spoil the energy balance in acceleration.</p><p><b>(d)</b> First check radial force balance and small perturbations. Then compare a uniformly moving state with the Lorentz transform of the whole rest system. For periodic acceleration compare drive work and outgoing flux, checking the absence of runaways. Finally, reduce the fields and recover the observed weak-field Maxwell response.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent SI notation using <i>k<sub>e</sub>=1/(4πε<sub>0</sub>)</i>, or a covariant energy-momentum argument with the same assumptions, is acceptable. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>A common error is to mix the shell radius with a point-particle limit, to equate field energy divided by <i>c<sup>2</sup></i> with field momentum divided by velocity before including stresses, or to discard a divergent term while retaining consequences that depend on it. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
