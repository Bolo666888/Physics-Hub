Feynman.add('2-23', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>A lumped component has just a few terminal variables. As its size becomes comparable to a wavelength, the fields at different parts acquire appreciably different phases. Energy stored along leads or radiated away can then alter the measured impedance.</p>",
  "other": {
   "A": "<p>Local Ohmic behavior can persist even while the voltage and current vary appreciably along a lead.</p>",
   "B": "<p>A short wavelength can produce substantial differences in phase across a single component even if its material properties remain fixed.</p>",
   "D": "<p>A lossless pair of conductors can store energy and introduce delay. Dissipation is only one possible departure from an ideal terminal model.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>In the good-conductor regime, <span class=\"fl-inline\">\\delta=\\sqrt{2/(\\omega\\mu\\sigma)}</span>. With permeability and conductivity fixed, replacing <span class=\"fl-inline\">\\omega</span> by <span class=\"fl-inline\">4\\omega</span> multiplies the depth by <span class=\"fl-inline\">1/\\sqrt4=1/2</span>. Current crowds into a thinner surface layer.</p>",
  "other": {
   "B": "<p>Greater frequency gives less penetration. The frequency is in the denominator under a square root.</p>",
   "C": "<p>Conductivity and permeability remain fixed, but the balance between induction and conduction still depends on frequency.</p>",
   "D": "<p>An inverse first power would give a quarter. The skin depth varies as the inverse <b>square root</b> of angular frequency.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>In the model <span class=\"fl-inline\">Z=R+i\\omega L_s</span> the imaginary part grows while the resistance is fixed. The ratio <span class=\"fl-inline\">\\omega L_s/R</span> measures the error in treating this component as purely resistive.</p>",
  "other": {
   "B": "<p>A capacitive response would require a negative reactance for <span class=\"fl-inline\">e^{i\\omega t}</span>. The modeled series term has positive reactance.</p>",
   "C": "<p>The real part of <span class=\"fl-inline\">R+i\\omega L_s</span> stays positive and equal to <span class=\"fl-inline\">R</span> at every frequency in this model.</p>",
   "D": "<p>The resistance stays constant, but the ratio of inductive voltage to resistive voltage increases with frequency.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>Adjacent turns are conductors separated by insulation. Their capacitance provides a path in parallel with the winding. Near <span class=\"fl-inline\">1/\\sqrt{LC_p}</span> the opposing susceptances cancel. At still higher frequencies the capacitive branch can dominate.</p>",
  "other": {
   "A": "<p>The extra current through the capacitance changes with frequency, so the terminal ratio no longer follows <span class=\"fl-inline\">i\\omega L</span> alone.</p>",
   "B": "<p>Adjacent turns can have different potentials. Their electric field stores energy just as in a small capacitor.</p>",
   "C": "<p>Both ideal capacitance and inductance are passive. They can exchange energy without providing a net source of power.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 5,
  "why": "<p>With <span class=\"fl-inline\">e^{i\\omega t}</span>, the capacitor contributes <span class=\"fl-inline\">1/(i\\omega C)</span>. The leads contribute <span class=\"fl-inline\">i\\omega L_s</span> and the effective series loss contributes <span class=\"fl-inline\">R_s</span>. The same current passes through all three parts, so these impedances add.</p>",
  "other": {
   "A": "<p>The two reactances oppose one another and are imaginary in this convention. A purely real sum cannot describe their frequency dependence.</p>",
   "C": "<p>This omits series loss and adds inductance directly to a term that also lacks impedance units.</p>",
   "D": "<p>The last two terms are admittances of ideal components. They cannot be added directly to a resistance.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 5,
  "why": "<p>The series impedance has imaginary part <span class=\"fl-inline\">\\omega L_s-1/(\\omega C)</span>. Set it to zero and multiply by <span class=\"fl-inline\">\\omega C</span> to get <span class=\"fl-inline\">\\omega^2L_s C=1</span>. The positive solution is <span class=\"fl-inline\">\\omega_{\\rm sr}=1/\\sqrt{L_s C}</span>.</p>",
  "other": {
   "A": "<p>The product <span class=\"fl-inline\">L_sC</span> has units of time squared. Taking its inverse square root gives an angular frequency.</p>",
   "B": "<p>The ratio <span class=\"fl-inline\">C/L_s</span> has units of inverse resistance squared and does not equate the two reactance magnitudes.</p>",
   "D": "<p><span class=\"fl-inline\">R_sC</span> is a time constant. A constant series resistance affects the peak current but leaves the reactance zero unchanged.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 6,
  "why": "<p>At resonance the inductor and capacitor voltage phasors cancel at the terminals. Each can be large individually. Energy alternates between <span class=\"fl-inline\">\\tfrac12 Li^2</span> and <span class=\"fl-inline\">\\tfrac12 Cv_C^2</span> even though the combined reactance is zero.</p>",
  "other": {
   "A": "<p>Cancellation of two voltage drops at the terminals allows each element to have a large local field.</p>",
   "B": "<p>At fixed nonzero drive and finite series resistance the current reaches its maximum at series resonance.</p>",
   "D": "<p>The inductor carries the series current, so its magnetic energy reaches a maximum whenever the current magnitude peaks.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 7,
  "why": "<p>A single plate voltage assumes that field changes reach every part almost simultaneously. Over a length <span class=\"fl-inline\">\\ell</span> the propagation phase is <span class=\"fl-inline\">\\omega\\ell/v</span>. Once it is appreciable, voltage and current must be described as functions of position.</p>",
  "other": {
   "A": "<p>A small resistance suppresses the resistive drop. It does not establish how long an electromagnetic signal takes to cross the plate.</p>",
   "B": "<p>A large voltage can be nearly uniform over an electrically small plate. Propagation phase depends on transit time and frequency.</p>",
   "C": "<p>A finite capacitance is expected in a lumped model. The issue is whether distant points on a plate respond with the same phase.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 7,
  "why": "<p>A perfect conductor supports no tangential electric field in its interior. Apply Faraday’s law to a narrow rectangular loop straddling the surface. The flux term vanishes as the loop becomes thin, so the tangential field on the cavity side must also vanish.</p>",
  "other": {
   "A": "<p>Surface charge on a conducting wall supports a normal electric field on the cavity side.</p>",
   "B": "<p>The electric field can have nodes and antinodes in the interior. The wall condition constrains its tangential components only at the surface.</p>",
   "C": "<p>A tangential magnetic field at the wall can be supported by a surface current.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 8,
  "why": "<p>A wave must return to the same phase after a round trip including reflections. For two parallel conducting walls the allowed transverse patterns fit a whole number of half wavelengths. The remaining walls impose further restrictions on the wave vector.</p>",
  "other": {
   "B": "<p>The same wave speed applies to all the modes of an empty cavity. Their wavelengths differ because each pattern must fit the walls.</p>",
   "C": "<p>In free space waves of continuously varying frequency conserve energy. The restrictions arise when the field must satisfy enclosing boundaries.</p>",
   "D": "<p>Reflection changes phase in a definite way. The phase on return is essential to the standing-wave condition.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 8,
  "why": "<p>Maxwell’s curl equations give wave equations for the electric and magnetic fields. In empty space Gauss’s laws also impose <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=0</span> and <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span>. A trial field must satisfy these conditions as well as the walls.</p>",
  "other": {
   "A": "<p>A static scalar potential alone cannot describe the electric field induced by a time-varying magnetic field.</p>",
   "C": "<p>A scalar wave equation for each component by itself also admits fields with nonzero divergence. Vacuum modes must satisfy the Gauss constraints.</p>",
   "D": "<p>The divergence equations alone allow many time dependences. Maxwell's curl equations tie the electric and magnetic oscillations together.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 9,
  "why": "<p>Scaling the cavity by two lets the same mode pattern fit with twice the wavelength. In an unchanged nondispersive medium, <span class=\"fl-inline\">f=v/\\lambda</span> then gives half the original frequency for each mode.</p>",
  "other": {
   "B": "<p>Doubling the frequency would halve the wavelength. The same pattern in a larger cavity requires longer waves.</p>",
   "C": "<p>The propagation speed stays fixed. The length of a round trip doubles, so the time for that trip doubles too.</p>",
   "D": "<p>Although the mode equation contains squared wave numbers, frequency is proportional to the magnitude of the wave vector.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 10,
  "why": "<p>A complete mode label identifies a solution of the vector field equations and boundary conditions, including its polarization when needed. Its spatial shape and frequency are fixed. The drive determines how strongly that pattern is excited.</p>",
  "other": {
   "A": "<p>Energy depends on the amplitude. The same mode can hold different amounts of energy as the drive changes.</p>",
   "B": "<p>Different modes share the same cavity walls. Their numbers and positions of nodes distinguish them.</p>",
   "C": "<p>A drive can couple to several modes, and each mode still has a natural frequency when the drive is removed.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 10,
  "why": "<p>In a rectangular cavity the squared wave number contains <span class=\"fl-inline\">(m\\pi/a)^2+(n\\pi/b)^2</span>. When <span class=\"fl-inline\">a=b</span>, exchanging two different allowed indices leaves the sum unchanged. The patterns can differ while the frequencies agree.</p>",
  "other": {
   "A": "<p>A degenerate frequency supports multiple independent nonzero patterns. The zero field has no defined mode frequency.</p>",
   "B": "<p>Loss broadens resonance lines. Two lines can overlap without their underlying lossless eigenfrequencies being equal.</p>",
   "D": "<p>Degeneracy requires at least two independent modes at the same frequency. A single mode cannot supply that pair.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 11,
  "why": "<p>An allowed set of indices must produce a nonzero field satisfying the wall and divergence conditions. In a rectangular cavity, for example, a TM mode relative to <span class=\"fl-inline\">z</span> has a longitudinal electric field with sine factors in both transverse directions. A zero transverse index makes it vanish.</p>",
  "other": {
   "A": "<p>The all-zero field solves the homogeneous equations at any frequency. It cannot represent an oscillating mode with finite energy.</p>",
   "C": "<p>Nonnegative indices count standing-wave variations. A negative sign in a sine factor can be absorbed into the amplitude.</p>",
   "D": "<p>A nonzero triple can still make a required sine factor vanish everywhere. The relevant restrictions depend on the polarization family.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 11,
  "why": "<p>Orthogonality lets a field be projected onto one ideal mode while the contributions of other orthogonal modes integrate to zero. Each expansion coefficient can then be evolved using its own oscillator equation.</p>",
  "other": {
   "A": "<p>Orthogonality concerns an integral over the whole cavity. At one position the two field vectors can even point in the same direction.</p>",
   "B": "<p>The mode functions already satisfy the boundary conditions. Those conditions are used to derive the orthogonality relation.</p>",
   "C": "<p>Even modes at the same frequency can be chosen orthogonal. The projection uses their different spatial patterns.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 12,
  "why": "<p>In a single standing mode the electric and magnetic fields are a quarter period apart. Their integrated energies vary as <span class=\"fl-inline\">\\cos^2\\omega t</span> and <span class=\"fl-inline\">\\sin^2\\omega t</span> with the same scale. Their sum stays constant in a closed lossless cavity.</p>",
  "other": {
   "A": "<p>If both energies vanished, the field would be zero. A nontrivial undriven mode starts with stored energy.</p>",
   "B": "<p>A time-varying electric field is accompanied by a magnetic field. A quarter period after peak electric energy the energy is magnetic.</p>",
   "D": "<p>With no input through the walls or internal sources, the integrated energy balance has no term that can increase the total.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 12,
  "why": "<p>In a period <span class=\"fl-inline\">T=2\\pi/\\omega_0</span>, the mode loses approximately <span class=\"fl-inline\">P_{\\rm loss}T</span>. The quality factor is <span class=\"fl-inline\">2\\pi</span> times the ratio of stored energy to that loss. Substitution gives <span class=\"fl-inline\">Q=\\omega_0 U/P_{\\rm loss}</span>, a dimensionless number.</p>",
  "other": {
   "A": "<p>This is the fractional loss rate per radian. It becomes smaller as the quality of the resonator improves.</p>",
   "C": "<p><span class=\"fl-inline\">U/P_{\\rm loss}</span> has units of time. Multiplication by angular frequency makes the quality factor dimensionless.</p>",
   "D": "<p>Using ordinary frequency instead of angular frequency misses a factor of <span class=\"fl-inline\">2\\pi</span> in the energy definition.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 13,
  "why": "<p>Near an isolated high-<span class=\"fl-inline\">Q</span> resonance the normalized power response is approximately <span class=\"fl-inline\">1/[1+(2Q\\delta\\omega/\\omega_0)^2]</span>. Half power occurs at <span class=\"fl-inline\">|\\delta\\omega|=\\omega_0/(2Q)</span>. The full width spans both sides, giving <span class=\"fl-inline\">\\omega_0/Q</span>.</p>",
  "other": {
   "B": "<p>Greater <span class=\"fl-inline\">Q</span> means a narrower resonance relative to its center frequency. This expression predicts a broader one.</p>",
   "C": "<p>This is the detuning of <b>one</b> half-power point from the peak. The full width includes both sides.</p>",
   "D": "<p><span class=\"fl-inline\">Q/\\omega_0</span> has units of time. It gives the energy decay time, whose reciprocal is the angular linewidth in this limit.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 14,
  "why": "<p>After removing the drive, <span class=\"fl-inline\">dU/dt=-P_{\\rm loss}=-\\omega_0U/Q</span>. With a constant loss fraction per cycle, integration gives <span class=\"fl-inline\">\\ln(U/U_0)=-\\omega_0 t/Q</span>. The energy decay time is <span class=\"fl-inline\">Q/\\omega_0</span>.</p>",
  "other": {
   "A": "<p>A positive exponent would increase stored energy in an undriven lossy cavity.</p>",
   "B": "<p>This is a first-order approximation near <span class=\"fl-inline\">t=0</span>. Extended to longer times it would predict negative energy.</p>",
   "D": "<p>This exponent describes the <b>field amplitude</b> envelope. The energy depends on its square and decays twice as rapidly in the exponent.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 14,
  "why": "<p>Wall loss and outgoing power at the port drain the same stored energy. Adding the powers and dividing by <span class=\"fl-inline\">\\omega_0U</span> gives <span class=\"fl-inline\">1/Q_L=1/Q_0+1/Q_e</span>. The loaded quality factor is smaller than either separate value.</p>",
  "other": {
   "A": "<p>Adding a port provides an extra way to lose energy. The loaded quality factor must fall below the internal value.</p>",
   "C": "<p>A very weak port coupling makes <span class=\"fl-inline\">Q_e</span> large. This product would then predict increasing loss instead of the internal loss alone.</p>",
   "D": "<p>Equal internal and external losses would give zero in this formula. They actually double the loss rate and halve the quality factor.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 15,
  "why": "<p>The signal from a small electric probe depends on the component of the local field along its axis. At a node that component vanishes. A perpendicular probe can also read zero in a strong field.</p>",
  "other": {
   "A": "<p>A local zero of one field component can coexist with large stored energy elsewhere in the cavity.</p>",
   "B": "<p>Two probes with different orientations measure different projections of the same local field.</p>",
   "C": "<p>Frequency tuning selects a mode. It does not remove the spatial nodes and polarization of that mode.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 15,
  "why": "<p>A single isolated mode exchanges energy between electric and magnetic fields. A capacitor and inductor can reproduce that exchange and the relation between modal amplitude and terminal response near one resonance. The circuit parameters depend on how the port is defined.</p>",
  "other": {
   "A": "<p>The circuit elements stand for integrated electric and magnetic energy. They do not locate separate physical components inside the walls.</p>",
   "C": "<p>One ideal LC pair has one natural frequency. Multiple distinct resonances generally need multiple degrees of freedom.</p>",
   "D": "<p>The inductive part of the equivalent circuit represents energy stored in the cavity's magnetic field.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 16,
  "why": "<p>The peak seen at a port depends on how efficiently the source excites the mode and how efficiently the detector samples it. Moving the detector changes the peak height even at the same internal loss. Width or decay time provides a complementary measurement.</p>",
  "other": {
   "A": "<p>Increasing the drive can increase a measured output voltage without changing the linear cavity's quality factor.</p>",
   "C": "<p>Loss affects the steady amplitude reached when the injected power balances the lost power.</p>",
   "D": "<p>A large local peak can occur at an antinode even if the field is zero elsewhere in the same mode.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 16,
  "why": "<p>A small increase in permittivity at an electric antinode increases electric energy storage for a given field. This acts like a positive change in modal capacitance. In the weak-perturbation limit the resonant frequency falls.</p>",
  "other": {
   "A": "<p>The extra electric storage acts like a larger capacitance at fixed inductance. The resonance varies as <span class=\"fl-inline\">1/\\sqrt{LC}</span>, so the shift is downward.</p>",
   "B": "<p>The magnetic permeability stays fixed, but the electric energy changes. Both enter the mode frequency.</p>",
   "C": "<p>The shift depends on the overlap of the sample with the electric field. A sample at a node has much less effect than one at an antinode.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 17,
  "why": "<p>Compare length with wavelength using <span class=\"fl-inline\">\\Delta\\phi=2\\pi\\ell/\\lambda</span>. At fixed frequency and wave speed, reducing the size reduces the propagation phase. Treating the terminals as a single lumped element usually becomes more accurate.</p>",
  "other": {
   "B": "<p>Wavelength is fixed by the wave speed and frequency. Changing the size of the part changes how many wavelengths it spans.</p>",
   "C": "<p>With a fixed wave speed, a shorter propagation path takes less time.</p>",
   "D": "<p>Phase accumulated in transit is frequency times transit time times <span class=\"fl-inline\">2\\pi</span>. The shorter transit still reduces the phase.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 18,
  "why": "<p>Skin depth is inversely proportional to <span class=\"fl-inline\">\\sqrt{\\sigma}</span>. At four times the conductivity the fields fall to <span class=\"fl-inline\">1/e</span> of their surface value at half the original depth.</p>",
  "other": {
   "A": "<p>A better conductor supports greater induced current at a given field. The field then penetrates a shorter distance.</p>",
   "B": "<p>The conductivity enters under a square root. A fourfold increase gives a factor of two in the denominator.</p>",
   "C": "<p>The square root factor belongs in the denominator. Doubling the depth would require dividing the conductivity by four.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 18,
  "why": "<p>Inductive effects become comparable with the resistance at <span class=\"fl-inline\">\\omega L_s\\sim R</span>. A smaller <span class=\"fl-inline\">L_s</span> moves this crossover to higher frequency. At the original frequency the impedance phase is closer to zero.</p>",
  "other": {
   "B": "<p>At any given frequency shorter leads give a smaller inductive drop. It takes a higher frequency to restore that drop.</p>",
   "C": "<p>The crossover involves the ratio <span class=\"fl-inline\">R/L_s</span>. Keeping its numerator fixed does not fix the ratio when the denominator changes.</p>",
   "D": "<p>A smaller positive inductance still has positive reactance under the <span class=\"fl-inline\">e^{i\\omega t}</span> convention. Changing its size cannot supply a capacitive term.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 19,
  "why": "<p>The first resonance in the parallel model has <span class=\"fl-inline\">f_{\\rm sr}=1/(2\\pi\\sqrt{LC_p})</span>. Increasing <span class=\"fl-inline\">C_p</span> lowers the frequency. Four times the capacitance, for example, halves it.</p>",
  "other": {
   "A": "<p>At the old resonant frequency the new capacitance carries more current. The inductive and capacitive currents rebalance at a lower frequency.</p>",
   "B": "<p>The square root multiplies the period. The frequency is proportional to its reciprocal.</p>",
   "D": "<p>Both <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">C_p</span> set the oscillation period. Changing either one moves the resonance.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 19,
  "why": "<p>The ratio of inductive to capacitive reactance magnitudes is <span class=\"fl-inline\">\\omega^2 L_s C=(\\omega/\\omega_{\\rm sr})^2</span>. Far below resonance it is small. The net reactance is therefore negative.</p>",
  "other": {
   "A": "<p>The inductive term grows with frequency. At one tenth the resonant frequency it is just one hundredth of the capacitive reactance magnitude.</p>",
   "B": "<p>Exact cancellation requires <span class=\"fl-inline\">\\omega^2 L_s C=1</span>. Below that frequency the ratio is smaller than one.</p>",
   "D": "<p>A constant series resistance contributes to the real part of impedance. It contributes no reactance.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 20,
  "why": "<p>Since <span class=\"fl-inline\">\\omega_{\\rm sr}</span> varies as <span class=\"fl-inline\">L_s^{-1/2}</span>, replacing <span class=\"fl-inline\">L_s</span> by <span class=\"fl-inline\">L_s/4</span> gives twice the original angular frequency. Dividing by <span class=\"fl-inline\">2\\pi</span> gives the same factor in hertz.</p>",
  "other": {
   "A": "<p>A fourfold increase would require a sixteenfold reduction of inductance because of the square root.</p>",
   "C": "<p>Reducing <span class=\"fl-inline\">L_s</span> makes its voltage drop smaller at the old frequency. Balance is restored by raising the frequency.</p>",
   "D": "<p>Both the direction and the scale follow from <span class=\"fl-inline\">\\omega_{\\rm sr}^2=1/(L_s C)</span>. It is the squared frequency that quadruples.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 21,
  "why": "<p>At resonance <span class=\"fl-inline\">I=V/R_s</span>. Decreasing loss lets the drive build up a larger current, hence larger reactive voltages and fields. In the ideal zero-loss limit a finite steady resonant response would no longer exist.</p>",
  "other": {
   "A": "<p>With fixed resonant drive the current is inversely proportional to the series resistance. Reducing the resistance increases that current.</p>",
   "C": "<p>The applied voltage fixes the sum of the drops. The inductor and capacitor drops can each be much larger than that sum.</p>",
   "D": "<p>Opposite reactive drops can cancel even while the electric and magnetic fields are large inside the components.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 21,
  "why": "<p>The transit time <span class=\"fl-inline\">\\ell/v</span> stays fixed while the period doubles. The transit uses half the previous fraction of a cycle, so the phase variation in radians is halved.</p>",
  "other": {
   "A": "<p>Halving frequency doubles the wavelength. A fixed plate then spans half as many wavelengths.</p>",
   "B": "<p>The period of the drive doubles. The signal transit time depends on plate dimensions and propagation speed, both fixed.</p>",
   "D": "<p>A finite nonzero propagation delay still produces a phase difference at the lower frequency. It may be small enough to neglect.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 22,
  "why": "<p>The boundary condition <span class=\"fl-inline\">\\hat{\\mathbf n}\\times\\mathbf E=0</span> holds at every point on every conducting wall. One local violation invalidates the proposed mode. A normal electric field can be supported by surface charge.</p>",
  "other": {
   "B": "<p>An oscillating tangential field can average to zero while driving surface charges during each half cycle. The perfect-conductor condition holds at every instant.</p>",
   "C": "<p>Boundary data are local. Satisfying the condition on five faces cannot compensate for its violation on the sixth.</p>",
   "D": "<p>The normal field may be nonzero because of surface charge. Setting it to zero leaves the forbidden tangential component unchanged.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 22,
  "why": "<p>The wave-number component along a side of length <span class=\"fl-inline\">a</span> is <span class=\"fl-inline\">m\\pi/a</span>. With <span class=\"fl-inline\">m\\ne0</span> fixed, increasing <span class=\"fl-inline\">a</span> lowers this component’s square. The total wave number and the corresponding resonant frequency fall.</p>",
  "other": {
   "A": "<p>For the same number of half wavelengths a longer side requires a smaller wave-number component.</p>",
   "C": "<p>Constant wave speed relates frequency to the magnitude of the wave vector. The allowed wave vector changes when the wall moves.</p>",
   "D": "<p>A mode whose wave vector lies mostly along the enlarged dimension shifts more than one dominated by its transverse components.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 23,
  "why": "<p>Gauss’s law there requires <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=\\rho/\\epsilon_0=0</span>. The trial electric field would require volume charge. Adjusting its overall normalization cannot repair a nonzero divergence without removing the field.</p>",
  "other": {
   "A": "<p>Eigenfrequency alone cannot certify a mode. The corresponding vector field must also satisfy Gauss's law at every interior point.</p>",
   "B": "<p>Wall charge affects the normal field at the boundary. A small Gaussian surface in empty space encloses none of that charge.</p>",
   "D": "<p>Multiplication by a constant phase factor also multiplies the divergence by that factor. It leaves a nonzero magnitude nonzero.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 24,
  "why": "<p>With fixed mode indices each wave-number component is proportional to the reciprocal of a length. Each triples, so <span class=\"fl-inline\">|\\mathbf k|</span> and <span class=\"fl-inline\">\\omega=c|\\mathbf k|</span> triple as well.</p>",
  "other": {
   "A": "<p>Dividing the frequency by three would require a wavelength three times longer. The shorter cavity requires a shorter wavelength.</p>",
   "B": "<p>The <b>squared</b> wave number increases ninefold. Frequency depends on its square root.</p>",
   "C": "<p>Similar shape preserves the dimensionless mode pattern. The physical travel time across the cavity falls to one third.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 24,
  "why": "<p>Degeneracy means two linearly independent field patterns have the same eigenfrequency. A probe at one point can couple strongly to one and barely at all to the other because their local fields can differ.</p>",
  "other": {
   "B": "<p>Identical fields would give the same spatial solution twice, contradicting independence of the two modes.</p>",
   "C": "<p>The amplitudes depend on excitation and initial conditions. A drive may populate one mode while leaving the other unexcited.</p>",
   "D": "<p>Equal frequency does not fix local field components. A probe aligned with one polarization may be perpendicular to the other.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 25,
  "why": "<p>The two patterns generally overlap the changed region differently. For example, lengthening just one of two equal sides gives different wave-number corrections to modes with exchanged indices. The common resonance usually separates into two.</p>",
  "other": {
   "A": "<p>Equal shifts would preserve degeneracy. The two patterns can sample a displaced wall very differently.</p>",
   "B": "<p>A small shape change generally produces a small correction to a finite resonance frequency. It does not turn an oscillating mode into a static field.</p>",
   "C": "<p>Even a slight difference in two formerly equal side lengths changes the two exchanged-index frequency formulas by different amounts.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 25,
  "why": "<p>All spatial wave-number components would vanish, so the frequency from <span class=\"fl-inline\">\\omega=c|\\mathbf k|</span> would be zero. The all-zero choice supplies no nontrivial oscillating mode. Possible static fields are a different boundary-value problem.</p>",
  "other": {
   "A": "<p>A finite TE resonance requires nonzero wave number. With all three indices zero, no oscillating standing-wave pattern remains.</p>",
   "C": "<p>A nonzero uniform electric field would be tangential to some walls of a closed rectangular box. It cannot satisfy all six boundary conditions.</p>",
   "D": "<p>Degeneracy requires independent solutions at a common frequency. The zero triple supplies no finite-frequency solution.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 26,
  "why": "<p>In the ideal basis the loss term can have nonzero overlap between different modes. Their coefficients then satisfy coupled equations. Eigenmodes of the lossy problem may require a different projection rule from the lossless one.</p>",
  "other": {
   "B": "<p>Different modes sample lossy regions differently. Their decay rates can differ and the loss can mix their amplitudes.</p>",
   "C": "<p>A new spatially varying loss term changes the mode equations. Unchanged frequencies and patterns would require additional conditions.</p>",
   "D": "<p>Rescaling a basis vector cannot generally eliminate cross terms connecting its amplitude to the amplitudes of other modes.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 27,
  "why": "<p>The fields continue exchanging energy each cycle while wall currents dissipate a small fraction as heat. With no input, <span class=\"fl-inline\">dU/dt=-P_{\\rm loss}</span>. Weak dissipation makes the total energy decrease slowly over many cycles.</p>",
  "other": {
   "A": "<p>Conservation still holds when wall heating is included. The energy stored in the electromagnetic mode alone decreases.</p>",
   "B": "<p>Weak loss removes only a small fraction of the mode energy per period. A residual field survives for many cycles.</p>",
   "D": "<p>Heating is an energy transfer out of the field. It enters the field-energy balance with a negative sign.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 27,
  "why": "<p>For the same energy <span class=\"fl-inline\">U</span> and frequency <span class=\"fl-inline\">\\omega_0</span>, the numerator in <span class=\"fl-inline\">Q=\\omega_0U/P_{\\rm loss}</span> is fixed. Twice the lost power removes twice the fraction of energy per cycle and halves <span class=\"fl-inline\">Q</span>.</p>",
  "other": {
   "A": "<p>Doubling dissipation increases the fractional energy lost per cycle. A larger quality factor would indicate a smaller fraction lost.</p>",
   "B": "<p>The same stored energy can drain at different rates. The loss power is also needed to determine <span class=\"fl-inline\">Q</span>.</p>",
   "D": "<p>The given factor of two applies directly to power. Squaring it again would treat it as a field-amplitude ratio.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 28,
  "why": "<p>The full half-power width is <span class=\"fl-inline\">\\Delta\\omega\\simeq\\omega_0/Q</span>. A doubled quality factor at fixed <span class=\"fl-inline\">\\omega_0</span> narrows the interval by two. The energy also takes twice as long to decay by a given factor.</p>",
  "other": {
   "A": "<p>A longer-lived oscillation has a narrower frequency response. Doubling <span class=\"fl-inline\">Q</span> reduces the width.</p>",
   "C": "<p>The center fixes where the resonance occurs. Its width depends on damping, which changes here.</p>",
   "D": "<p>The width contains one inverse power of <span class=\"fl-inline\">Q</span>. The squared detuning in the power response is removed when solving for the two half-power frequencies.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 28,
  "why": "<p>For a fixed mode shape the stored energy is proportional to the square of the field amplitude. Taking the square root of <span class=\"fl-inline\">U/U_0</span> gives <span class=\"fl-inline\">A/A_0=e^{-\\omega_0t/(2Q)}</span>. Amplitude takes twice as long to fall by a factor <span class=\"fl-inline\">e</span>.</p>",
  "other": {
   "A": "<p>A field proportional to <span class=\"fl-inline\">e^{-\\gamma t}</span> stores energy proportional to <span class=\"fl-inline\">e^{-2\\gamma t}</span>. The larger decay rate belongs to energy.</p>",
   "B": "<p>Equal rates would make energy linear in the field amplitude. The energy density is quadratic.</p>",
   "C": "<p>The factor of two in the exponent comes from squaring the amplitude once. A factor of four would require a fourth power.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 29,
  "why": "<p>Stronger coupling lets more power escape for a given stored energy. Thus <span class=\"fl-inline\">Q_e</span> decreases, <span class=\"fl-inline\">1/Q_L</span> increases and the loaded resonance broadens. In the weak-coupling limit <span class=\"fl-inline\">Q_L</span> approaches <span class=\"fl-inline\">Q_0</span>.</p>",
  "other": {
   "B": "<p>The port adds a positive loss rate. The loaded quality factor is bounded above by the internal value.</p>",
   "C": "<p>The unloaded result is approached when the port leaks negligible energy. Increasing the coupling moves away from that limit.</p>",
   "D": "<p>Altering a coupling aperture can change the outgoing power and linewidth without appreciably changing the mode volume.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 30,
  "why": "<p>An electrically short probe samples a voltage proportional to <span class=\"fl-inline\">\\mathbf E\\cdot\\boldsymbol\\ell</span>. Both the larger field and better alignment increase the overlap. If the coupling becomes strong, the probe can also change the measured linewidth.</p>",
  "other": {
   "A": "<p>Zero overlap at one position is a property of the old placement. The new placement samples a nonzero field component.</p>",
   "B": "<p>At an electric antinode the available electric field is largest. Aligning the probe there gives a strong induced voltage.</p>",
   "C": "<p>Probe position and orientation set the overlap even at a fixed eigenfrequency.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 30,
  "why": "<p>Each resonance contributes its own frequency, damping and coupling to the measured port. Two nearby resonances generally require at least two modal amplitudes, with coupling terms if energy transfers between the modes.</p>",
  "other": {
   "B": "<p>Removing resistance eliminates damping of one resonance. It cannot supply a second independent frequency.</p>",
   "C": "<p>A gain change rescales all amplitudes together. It cannot create another resonance or reproduce its separate phase variation.</p>",
   "D": "<p>A pure resistance stores no energy. It cannot reproduce the frequency-dependent exchange of electric and magnetic energy in either mode.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 31,
  "why": "<p>With unchanged loading, the time-domain result is <span class=\"fl-inline\">Q=\\omega_0\\tau_U</span> while the spectral estimate is <span class=\"fl-inline\">Q\\simeq\\omega_0/\\Delta\\omega</span>. Agreement supports a common energy-loss rate in both measurements. It does not separate wall loss from coupling loss.</p>",
  "other": {
   "A": "<p>The two estimates can agree even if all the loss comes from finite wall resistance.</p>",
   "C": "<p>Both experiments can measure the same loaded <span class=\"fl-inline\">Q</span> while a port continuously carries energy away.</p>",
   "D": "<p>The height also depends on local probe overlap. The common decay rate alone does not specify the measured voltage.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 31,
  "why": "<p>The shift is weighted by the electric-field intensity integrated over the sample. At a node the unperturbed field vanishes at the center, so the shift is much smaller. A finite sample can still overlap nearby nonzero field.</p>",
  "other": {
   "B": "<p>Less electric-field energy overlaps the sample at a node. This weakens the dielectric perturbation.</p>",
   "C": "<p>The amount of dielectric is unchanged, but its weight in the perturbation integral depends on the local field intensity.</p>",
   "D": "<p>The integrand contains <span class=\"fl-inline\">|\\mathbf E|^2</span>, so a reversal of field direction across a node cannot reverse the sign of the shift.</p>"
  }
 },
 "FRQ-01": {
  "page": 32,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">e^{i\\omega t}</span> phasors and measure the complex terminal ratio <span class=\"fl-inline\">Z=V/I</span>. Current divides between the series branch and the shunt capacitance.</p><p><b>(b)</b> The voltage is common, so add the branch admittances before inverting.</p><span class=\"fl-display\">Z=\\left(\\frac1{R+i\\omega L_s}+i\\omega C_p\\right)^{-1}</span><p>At low frequency the capacitor current vanishes and the series inductive drop tends to zero. Thus <span class=\"fl-inline\">Z\\to R</span>.</p><p><b>(c)</b> When the shunt current is negligible, <span class=\"fl-inline\">\\omega L_s=R</span> gives <span class=\"fl-inline\">|Z|=\\sqrt2 R</span> and phase <span class=\"fl-inline\">+45^\\circ</span>. A shunt capacitance large enough to draw comparable current can change this trend.</p><p><b>(d)</b> Shorter leads usually reduce <span class=\"fl-inline\">L_s</span>, increasing the crossover <span class=\"fl-inline\">R/L_s</span>. Sweep the impedance phase for two lead lengths with the same resistor and comparable shunt geometry. An inductive departure should move to higher frequency.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 33,
  "why": "<p><b>(a)</b> In a good conductor conduction current dominates displacement current. Faraday induction and the magnetic field of that current give a diffusion equation <span class=\"fl-inline\">\\nabla^2\\mathbf E=\\mu\\sigma\\,\\partial_t\\mathbf E</span>. An oscillation penetrates a finite distance in each period.</p><p><b>(b)</b> For a uniform surface take <span class=\"fl-inline\">E\\propto e^{i\\omega t-\\gamma z}</span>. Then <span class=\"fl-inline\">\\gamma^2=i\\omega\\mu\\sigma</span>. Choose the root with positive real part so the field decays into the metal.</p><span class=\"fl-display\">\\gamma=\\frac{1+i}{\\delta},\\quad \\delta=\\sqrt{\\frac{2}{\\omega\\mu\\sigma}}</span><p><b>(c)</b> At four times the frequency the penetration depth halves. In the thick-conductor limit the surface resistance <span class=\"fl-inline\">R_s=1/(\\sigma\\delta)</span> therefore doubles.</p><p><b>(d)</b> Lowering <span class=\"fl-inline\">\\sigma</span> increases <span class=\"fl-inline\">\\delta</span>, yet <span class=\"fl-inline\">R_s=\\sqrt{\\omega\\mu/(2\\sigma)}</span> also increases. The larger conducting depth only partly compensates for reduced conductivity. With the same rms surface current, more power is dissipated per unit area.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 34,
  "why": "<p><b>(a)</b> The winding and capacitance see the same terminal voltage. With <span class=\"fl-inline\">e^{i\\omega t}</span>,</p><span class=\"fl-display\">Y=\\frac{R-i\\omega L}{R^2+\\omega^2L^2}+i\\omega C_p</span><p><b>(b)</b> For <span class=\"fl-inline\">\\omega&gt;0</span>, setting the imaginary part to zero gives <span class=\"fl-inline\">C_p=L/(R^2+\\omega^2L^2)</span>. Solving gives</p><span class=\"fl-display\">\\omega_{\\rm sr}^2=\\frac1{LC_p}-\\frac{R^2}{L^2}</span><p>This crossing requires a positive right side. It approaches the ideal LC result for small <span class=\"fl-inline\">R</span>.</p><p><b>(c)</b> Below the crossing <span class=\"fl-inline\">\\operatorname{Im}Y&lt;0</span>, so <span class=\"fl-inline\">Z=1/Y</span> is inductive. Above it the capacitive current dominates and <span class=\"fl-inline\">\\operatorname{Im}Z&lt;0</span>. A low-loss parallel resonance gives a large impedance near the crossing.</p><p><b>(d)</b> Extra turns can raise both <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">C_p</span>. The larger product lowers the ideal self-resonance and can narrow the band over which the coil behaves as an inductor. A sweep of the terminal phase tests this prediction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 35,
  "why": "<p><b>(a)</b> The same current produces a resistive drop, a leading inductive drop and a lagging capacitive drop. Their sum divided by the current is</p><span class=\"fl-display\">Z=R_s+i\\left(\\omega L_s-\\frac1{\\omega C}\\right)</span><p><b>(b)</b> Self-resonance occurs when the imaginary part is zero. Thus <span class=\"fl-inline\">\\omega_{\\rm sr}^2 L_s C=1</span> and <span class=\"fl-inline\">f_{\\rm sr}=1/(2\\pi\\sqrt{L_sC})</span>.</p><p><b>(c)</b> Here <span class=\"fl-inline\">L_s C=10^{-15}\\,\\mathrm{s^2}</span>. The result is <span class=\"fl-inline\">5.03\\,\\mathrm{MHz}</span>. Below it the impedance is capacitive. At resonance it is <span class=\"fl-inline\">R_s</span>, and above it the inductive term dominates until the simple model breaks down.</p><p><b>(d)</b> The new inductance is a quarter of the old one. The square root in the denominator halves, so the resonance rises to about <span class=\"fl-inline\">10.1\\,\\mathrm{MHz}</span>. Reducing the loop area is one way to reduce this inductance.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 36,
  "why": "<p><b>(a)</b> Assume a linear fixture that fits the stated two-element model at each frequency. The instrument measures at its own port, while the open, short and device are applied at the far end. The goal is to infer the impedance there.</p><p><b>(b)</b> An ideal short bypasses the shunt, so <span class=\"fl-inline\">Z_s=Z_b</span>. An open leaves only the shunt beyond the series element. Thus <span class=\"fl-inline\">Z_o-Z_b=1/Y_p</span>.</p><p><b>(c)</b> With the device attached, subtract the series impedance first. Invert to get the combined admittance, then subtract the shunt contribution.</p><span class=\"fl-display\">\\frac1{Z_D}=\\frac1{Z_m-Z_b}-\\frac1{Z_o-Z_b}</span><p>Taking the reciprocal gives the corrected impedance. In the limit of negligible shunt admittance it reduces to <span class=\"fl-inline\">Z_m-Z_b</span>.</p><p><b>(d)</b> Calibrate the second fixture separately. A device resonance should be reproducible after correction even if the raw peaks move. Persistent motion can indicate extra coupling or a fixture too long for the assumed model.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 37,
  "why": "<p><b>(a)</b> The travel time <span class=\"fl-inline\">\\tau=\\ell/v</span> is <span class=\"fl-inline\">0.75\\,\\mathrm{ns}</span>. The drive period <span class=\"fl-inline\">T=1/f</span> is <span class=\"fl-inline\">10\\,\\mathrm{ns}</span>. A signal crosses the plate in <span class=\"fl-inline\">0.075</span> of one cycle.</p><p><b>(b)</b> For a traveling sinusoid the field at the far edge has a delay <span class=\"fl-inline\">\\tau</span>. Its phase lag is</p><span class=\"fl-display\">\\Delta\\phi=\\omega\\tau=2\\pi f\\ell/v</span><p><b>(c)</b> The lag is <span class=\"fl-inline\">0.15\\pi</span> radians, or <span class=\"fl-inline\">27^\\circ</span>. This is already large for a measurement requiring a few degrees of phase accuracy. The plate can support spatially varying current and voltage.</p><p><b>(d)</b> Either change alone gives <span class=\"fl-inline\">13.5^\\circ</span>. Making both changes gives <span class=\"fl-inline\">6.75^\\circ</span>. The relevant test is whether the remaining phase spread matters at the required accuracy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 37,
  "why": "<p><b>(a)</b> The electric field is normal to the large plates, so it can end on their surface charges. It is tangential to the connecting end walls and must vanish there. These end conditions matter. Open edges would require a different treatment.</p><p><b>(b)</b> The node at <span class=\"fl-inline\">x=0</span> selects <span class=\"fl-inline\">E(x)\\propto\\sin kx</span>. The other end requires <span class=\"fl-inline\">\\sin ka=0</span>. The smallest positive wave number is <span class=\"fl-inline\">\\pi/a</span>.</p><span class=\"fl-display\">\\lambda_1=2a,\\quad f_1=\\frac{v}{2a}</span><p><b>(c)</b> The field is strongest halfway along the plates and zero at the ends. A single voltage across the entire structure cannot represent this pattern. Energy alternates between the gap field and the magnetic field associated with plate currents.</p><p><b>(d)</b> With <span class=\"fl-inline\">\\epsilon_r=4</span>, the speed changes from <span class=\"fl-inline\">c</span> to <span class=\"fl-inline\">c/\\sqrt4=c/2</span> for an initially empty gap. Geometry fixes the wavelength, so the frequency halves. This assumes negligible loss and dispersion.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 38,
  "why": "<p><b>(a)</b> For polarization along <span class=\"fl-inline\">y</span> and propagation along <span class=\"fl-inline\">x</span>, the difference of equal waves traveling in opposite directions is proportional to</p><span class=\"fl-display\">\\cos(kx-\\omega t)-\\cos(kx+\\omega t)=2\\sin(kx)\\sin(\\omega t)</span><p>At <span class=\"fl-inline\">x=0</span> the waves cancel at every time, as required by the conductor.</p><p><b>(b)</b> At <span class=\"fl-inline\">x=d</span>, the field must vanish for every <span class=\"fl-inline\">t</span>, so <span class=\"fl-inline\">\\sin(kd)=0</span>. Thus <span class=\"fl-inline\">kd=m\\pi</span> for an integer <span class=\"fl-inline\">m</span>. Zero produces no oscillating field in this construction.</p><p><b>(c)</b> In vacuum <span class=\"fl-inline\">\\omega=ck</span>, giving <span class=\"fl-inline\">\\omega_m=m\\pi c/d</span> for <span class=\"fl-inline\">m=1,2,\\ldots</span>. The fundamental contains one half-wave across the gap. Its electric field has an antinode at <span class=\"fl-inline\">d/2</span>.</p><p><b>(d)</b> The number of half-waves stays fixed. Doubling the separation doubles their wavelength, so each corresponding frequency is halved. This also follows from the doubled round-trip time.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 39,
  "why": "<p><b>(a)</b> The components are <span class=\"fl-inline\">k_x=m\\pi/a</span>, <span class=\"fl-inline\">k_y=n\\pi/b</span> and <span class=\"fl-inline\">k_z=p\\pi/d</span>. The selected electric and magnetic components must also satisfy the conductor boundary conditions. These restrict which indices may be zero.</p><p><b>(b)</b> Separation of the wave equation gives <span class=\"fl-inline\">\\omega^2=c^2(k_x^2+k_y^2+k_z^2)</span>. Dividing the positive angular frequency by <span class=\"fl-inline\">2\\pi</span> gives</p><span class=\"fl-display\">f=\\frac c2\\sqrt{\\frac{m^2}{a^2}+\\frac{n^2}{b^2}+\\frac{p^2}{d^2}}</span><p><b>(c)</b> The stated field can vary as <span class=\"fl-inline\">\\sin(\\pi x/a)\\sin(\\pi y/b)</span> independently of <span class=\"fl-inline\">z</span>. The square root is <span class=\"fl-inline\">4.1667\\,\\mathrm{m^{-1}}</span>, so <span class=\"fl-inline\">f=6.25\\times10^8\\,\\mathrm{Hz}</span>, or <span class=\"fl-inline\">625\\,\\mathrm{MHz}</span>.</p><p><b>(d)</b> Every reciprocal length drops by three and the frequency falls to about <span class=\"fl-inline\">208\\,\\mathrm{MHz}</span>. The mode with <span class=\"fl-inline\">p=0</span> is insensitive to a change in <span class=\"fl-inline\">d</span> alone in this ideal model.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 40,
  "why": "<p><b>(a)</b> The tangential field must vanish, <span class=\"fl-inline\">\\hat{\\mathbf n}\\times\\mathbf E=0</span>. Here <span class=\"fl-inline\">y</span> is parallel to the wall, so <span class=\"fl-inline\">E_y</span> is one of the constrained components.</p><p><b>(b)</b> At <span class=\"fl-inline\">x=0</span>, <span class=\"fl-inline\">\\cos(kx)=1</span>. This leaves <span class=\"fl-inline\">E_y=E_0\\cos\\omega t</span>, which is nonzero for most times if <span class=\"fl-inline\">E_0\\ne0</span>. A time average of zero cannot satisfy an instantaneous boundary condition.</p><p><b>(c)</b> The proposed field solves the interior wave equation but fails at the conductor. Replacing the spatial cosine with <span class=\"fl-inline\">\\sin(kx)</span> gives a node at this wall. The other walls, divergence and associated magnetic field still need checking.</p><p><b>(d)</b> A normal electric component can terminate on surface charge. With the normal pointing out of the metal, <span class=\"fl-inline\">E_n=\\sigma_s/\\epsilon_0</span> just outside in vacuum. The distinction follows from Gauss’s law across the surface.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 41,
  "why": "<p><b>(a)</b> On the <span class=\"fl-inline\">x</span> walls the field is normal. On the other walls a sine factor vanishes, so the tangential electric condition holds. The scalar Helmholtz equation holds for <span class=\"fl-inline\">k^2=k_x^2+k_y^2+k_z^2</span>.</p><p><b>(b)</b> Only the <span class=\"fl-inline\">x</span> derivative contributes. Let <span class=\"fl-inline\">S=\\sin(k_xx)\\sin(k_yy)\\sin(k_zz)</span>. Then</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf E=-A k_x S</span><p><b>(c)</b> This is generally nonzero inside. Gauss’s law would require charge density <span class=\"fl-inline\">\\epsilon_0\\nabla\\cdot\\mathbf E</span>, contradicting the empty interior. Passing a scalar wave test alone cannot establish a vector mode.</p><p><b>(d)</b> The companion adds <span class=\"fl-inline\">-B k_y S</span> while still satisfying the walls. Choose <span class=\"fl-inline\">B=-A k_x/k_y</span>. The resulting field has zero divergence. With <span class=\"fl-inline\">e^{i\\omega t}</span>, use <span class=\"fl-inline\">\\mathbf B=-\\nabla\\times\\mathbf E/(i\\omega)</span> to get its magnetic partner.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 42,
  "why": "<p><b>(a)</b> The first field varies as <span class=\"fl-inline\">\\sin(2\\pi x/a)\\sin(\\pi y/a)</span> and the second as <span class=\"fl-inline\">\\sin(\\pi x/a)\\sin(2\\pi y/a)</span>. Neither depends on <span class=\"fl-inline\">z</span>. Interchanging the two equal sides maps one pattern to the other.</p><p><b>(b)</b> Both have squared wave number <span class=\"fl-inline\">5\\pi^2/a^2</span>, so their ideal frequency is <span class=\"fl-inline\">c\\sqrt5/(2a)</span>. This equality of frequencies for independent patterns is degeneracy.</p><p><b>(c)</b> At <span class=\"fl-inline\">x=a/2,y=a/4</span> the first pattern has a node and the second has an antinode. A weak <span class=\"fl-inline\">z</span>-directed probe there distinguishes the fields even if a frequency measurement alone cannot.</p><p><b>(d)</b> With <span class=\"fl-inline\">a_x&gt;a</span>, the first squared wave number becomes <span class=\"fl-inline\">\\pi^2(4/a_x^2+1/a^2)</span> and the second becomes <span class=\"fl-inline\">\\pi^2(1/a_x^2+4/a^2)</span>. Their difference is negative. The first frequency falls farther because its variation along <span class=\"fl-inline\">x</span> is stronger.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 43,
  "why": "<p><b>(a)</b> For each mode use the source-free Maxwell equations to eliminate the magnetic field. Define the curl operator combination</p><span class=\"fl-display\">\\mathcal L\\mathbf E=\\nabla\\times(\\mu^{-1}\\nabla\\times\\mathbf E)</span><p>Then <span class=\"fl-inline\">\\mathcal L\\mathbf E_j=\\omega_j^2\\epsilon\\mathbf E_j</span> with <span class=\"fl-inline\">\\hat{\\mathbf n}\\times\\mathbf E_j=0</span> at the metal walls.</p><p><b>(b)</b> Multiply the second mode equation by <span class=\"fl-inline\">\\mathbf E_1^*</span> and integrate. Integration by parts puts a curl on each field. The surface contribution vanishes because the tangential electric field is zero. Reversing the roles of the two modes and conjugating gives the same curl integral. Subtract to obtain</p><span class=\"fl-display\">(\\omega_2^2-\\omega_1^2)\\int_V\\epsilon\\mathbf E_1^*\\cdot\\mathbf E_2\\,dV=0</span><p>The frequencies differ, so the integral must vanish.</p><p><b>(c)</b> The cross term in the volume integral of electric energy is proportional to this overlap. The magnetic overlap vanishes by the corresponding curl relation. The integrated energies therefore add even though local intensities can show interference.</p><p><b>(d)</b> An open port allows flux through the boundary. The surface term used in the proof can survive, and the mode frequencies can become complex. A coupled description may be necessary. For weak loading the ideal closed-cavity basis is often a useful approximation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 43,
  "why": "<p><b>(a)</b> Take the electric field proportional to <span class=\"fl-inline\">\\cos\\omega_0 t</span>. Faraday’s law gives a magnetic field proportional to <span class=\"fl-inline\">\\sin\\omega_0 t</span> because its time derivative is driven by the curl of the electric field. The initial magnetic field is zero.</p><p><b>(b)</b> The energies depend on squared fields. With zero power through the walls, the sum remains <span class=\"fl-inline\">U_0</span>. Hence</p><span class=\"fl-display\">U_E=U_0\\cos^2\\omega_0t,\\quad U_B=U_0\\sin^2\\omega_0t</span><p><b>(c)</b> At <span class=\"fl-inline\">T/8</span> the two energies are equal. At <span class=\"fl-inline\">T/4</span> all energy is magnetic. At <span class=\"fl-inline\">T/2</span> it is electric again with the electric field reversed. Each energy repeats twice per field cycle.</p><p><b>(d)</b> With weak loss, induced currents heat the walls. The electric and magnetic energies continue exchanging on the fast time scale. Their sum has a slowly falling envelope because each cycle loses a small fraction of the remaining energy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 44,
  "why": "<p><b>(a)</b> For a weakly damped mode, <span class=\"fl-inline\">Q</span> is <span class=\"fl-inline\">2\\pi</span> times the energy stored divided by the energy dissipated per cycle. Both energies are evaluated at the same mode amplitude.</p><p><b>(b)</b> The period is <span class=\"fl-inline\">T=1/f_0</span>. Thus <span class=\"fl-inline\">\\Delta U_{\\rm loss}=P/f_0</span> and</p><span class=\"fl-display\">Q=2\\pi f_0 U/P=\\omega_0 U/P</span><p><b>(c)</b> Each cycle loses <span class=\"fl-inline\">1.00\\,\\mathrm{nJ}</span>. The ratio of stored energy to this loss is <span class=\"fl-inline\">2000</span>, so <span class=\"fl-inline\">Q=4000\\pi\\simeq1.26\\times10^4</span>. The fraction lost is only <span class=\"fl-inline\">0.0005</span> per cycle, consistent with weak damping.</p><p><b>(d)</b> At a fixed magnetic field the dissipated wall power is proportional to surface resistance. Doubling it doubles the dominant loss, so the quality factor drops to about <span class=\"fl-inline\">6.28\\times10^3</span>. Other significant loss channels would reduce the fractional change.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 45,
  "why": "<p><b>(a)</b> Use the full separation of the two points where power is half its peak. For a voltage response at fixed resistance, these correspond to amplitude <span class=\"fl-inline\">1/\\sqrt2</span> times the peak.</p><p><b>(b)</b> Near an isolated resonance the normalized power has the form</p><span class=\"fl-display\">\\frac{P(f)}{P_{\\max}}\\simeq\\frac{1}{1+[2Q(f-f_0)/f_0]^2}</span><p>At half power the squared term equals one. The two offsets are <span class=\"fl-inline\">\\pm f_0/(2Q)</span>, so <span class=\"fl-inline\">\\Delta f=f_0/Q</span>.</p><p><b>(c)</b> The full width is <span class=\"fl-inline\">0.0012\\,\\mathrm{GHz}=1.2\\,\\mathrm{MHz}</span>. Therefore <span class=\"fl-inline\">Q=2400/1.2=2000</span>. A narrow fractional width means the mode retains energy over many cycles.</p><p><b>(d)</b> Multiplying both frequencies by <span class=\"fl-inline\">2\\pi</span> gives <span class=\"fl-inline\">\\omega_0=2\\pi f_0</span> and <span class=\"fl-inline\">\\Delta\\omega=2\\pi\\Delta f</span>. Their ratio remains <span class=\"fl-inline\">2000</span>. Mixing hertz and radians per second would introduce a spurious factor <span class=\"fl-inline\">2\\pi</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 46,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">U</span> denote energy averaged over the rapid exchange between electric and magnetic fields. For a linear weakly damped mode <span class=\"fl-inline\">Q=\\omega_0U/P_{\\rm loss}</span>. Once the drive is off, the only change is the escaping or dissipated power.</p><p><b>(b)</b> Separate the averaged rate equation and integrate from <span class=\"fl-inline\">U_0</span> to <span class=\"fl-inline\">U(t)</span>.</p><span class=\"fl-display\">\\frac{dU}{U}=-\\frac{\\omega_0}{Q}\\,dt</span><span class=\"fl-display\">U(t)=U_0e^{-\\omega_0t/Q}</span><p><b>(c)</b> The energy falls to <span class=\"fl-inline\">1/e</span> of its initial value in <span class=\"fl-inline\">\\tau_U=Q/\\omega_0</span>. Dividing by <span class=\"fl-inline\">2\\pi/\\omega_0</span> gives <span class=\"fl-inline\">Q/(2\\pi)</span> cycles. Doubling <span class=\"fl-inline\">Q</span> doubles the lifetime at fixed frequency.</p><p><b>(d)</b> Energy is proportional to squared field amplitude, so <span class=\"fl-inline\">A(t)=A_0e^{-\\omega_0t/(2Q)}</span>. The amplitude envelope has time constant <span class=\"fl-inline\">2Q/\\omega_0</span>. Fitting it as energy would overestimate <span class=\"fl-inline\">Q</span> by two.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 47,
  "why": "<p><b>(a)</b> At a given field amplitude let <span class=\"fl-inline\">U</span> be the stored energy. Define <span class=\"fl-inline\">Q_0=\\omega_0U/P_0</span> for internal loss and <span class=\"fl-inline\">Q_e=\\omega_0U/P_e</span> for power delivered to the external line.</p><p><b>(b)</b> The powers add for independent loss channels. Divide <span class=\"fl-inline\">P_0+P_e</span> by <span class=\"fl-inline\">\\omega_0U</span> to get</p><span class=\"fl-display\">\\frac1{Q_L}=\\frac1{Q_0}+\\frac1{Q_e}</span><p><b>(c)</b> Here <span class=\"fl-inline\">1/Q_L=3/12000</span>, so <span class=\"fl-inline\">Q_L=4000</span>. The external loss is twice the internal loss and carries <span class=\"fl-inline\">2/3</span> of the total power.</p><p><b>(d)</b> At the same energy, doubling <span class=\"fl-inline\">P_e</span> changes <span class=\"fl-inline\">Q_e</span> to <span class=\"fl-inline\">3000</span> and gives <span class=\"fl-inline\">Q_L=2400</span>. With fixed <span class=\"fl-inline\">\\omega_0</span> the width grows by <span class=\"fl-inline\">4000/2400=5/3</span>. The energy lifetime falls to <span class=\"fl-inline\">3/5</span> of its original value.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 48,
  "why": "<p><b>(a)</b> For a probe much shorter than the spatial variation scale, the induced voltage is proportional to <span class=\"fl-inline\">\\mathbf E\\cdot\\boldsymbol\\ell</span>. Align the probe along <span class=\"fl-inline\">y</span> to maximize its sensitivity to the given fields.</p><p><b>(b)</b> At <span class=\"fl-inline\">a/2</span>, the desired mode contributes <span class=\"fl-inline\">E_0\\sin\\pi=0</span>. The competing mode contributes <span class=\"fl-inline\">E_1\\sin(\\pi/2)=E_1</span>. A missing peak can be a consequence of where the probe sits.</p><p><b>(c)</b> At <span class=\"fl-inline\">a/4</span> the desired field equals <span class=\"fl-inline\">E_0</span> and the competing field is <span class=\"fl-inline\">E_1/\\sqrt2</span>. At <span class=\"fl-inline\">3a/4</span> the desired field reverses while the other stays the same. Subtracting phase-referenced measurements at these two positions isolates the desired pattern.</p><p><b>(d)</b> Compare the measured peak position and width for progressively smaller insertion depths. Strong coupling can draw power and change the local fields. Stabilization at weak coupling supports interpreting the signal as the unperturbed mode.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 49,
  "why": "<p><b>(a)</b> Assume the perturbation is weak enough to leave the normalized mode shape nearly unchanged, with negligible mixing of neighboring modes. Call its electric field <span class=\"fl-inline\">\\mathbf E</span>.</p><p><b>(b)</b> The squared frequency is the ratio of the integrated curl term to the permittivity-weighted electric integral. To first order the unperturbed mode makes that ratio stationary against changes in the field shape. The dielectric changes its denominator by a fraction</p><span class=\"fl-display\">\\eta=\\frac{\\int_{\\rm sample}\\Delta\\epsilon|\\mathbf E|^2\\,dV}{\\int_{\\rm cavity}\\epsilon|\\mathbf E|^2\\,dV}</span><p>Then <span class=\"fl-inline\">f'/f\\simeq(1+\\eta)^{-1/2}\\simeq1-\\eta/2</span>. Positive overlap lowers the frequency.</p><p><b>(c)</b> Here <span class=\"fl-inline\">\\Delta f/f\\simeq-0.0010</span>. Multiplying by <span class=\"fl-inline\">2.00\\,\\mathrm{GHz}</span> gives <span class=\"fl-inline\">\\Delta f\\simeq-2.0\\,\\mathrm{MHz}</span>. The new frequency is about <span class=\"fl-inline\">1.998\\,\\mathrm{GHz}</span>.</p><p><b>(d)</b> The shift is largest in magnitude near electric antinodes and small near nodes. For a tiny sample the map follows <span class=\"fl-inline\">|\\mathbf E|^2</span> averaged over its volume. It cannot distinguish opposite field signs with equal magnitudes.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent derivation using standing-wave superposition, separation of variables, Poynting's theorem, an energy-equivalent LC model, or complex frequency is acceptable when the same boundary conditions and loss convention are explicit. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include applying an ideal capacitor formula above self-resonance, allowing tangential electric field on a perfect conductor, assuming every integer triple is an allowed electromagnetic mode, confusing amplitude decay time with energy decay time, or omitting whether bandwidth is measured in angular or ordinary frequency. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
