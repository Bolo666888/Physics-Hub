Feynman.add('2-22', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>The inductor law is <span class=\"fl-inline\">v=L\\,di/dt</span>. Differentiating <span class=\"fl-inline\">Ie^{i\\omega t}</span> brings down <span class=\"fl-inline\">i\\omega</span>, so the phasors satisfy <span class=\"fl-inline\">V=i\\omega LI</span>. Dividing by <span class=\"fl-inline\">I</span> gives <span class=\"fl-inline\">Z_L=i\\omega L</span>. Voltage leads current by a quarter cycle.</p>",
  "other": {
   "A": "<p>This is the admittance <span class=\"fl-inline\">I/V</span>. The question asks for the ratio <span class=\"fl-inline\">V/I</span>.</p>",
   "B": "<p>An ideal inductor has no series resistance. With the specified exponential, differentiation also gives a positive imaginary factor.</p>",
   "C": "<p>The product of frequency and inductance has units of ohms. Division by inductance gives the wrong dimensions and loses the phase.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>Charge on the capacitor is <span class=\"fl-inline\">q=Cv</span>. Therefore <span class=\"fl-inline\">I=i\\omega CV</span>. Impedance is voltage divided by current, giving <span class=\"fl-inline\">Z_C=1/(i\\omega C)</span>. The negative imaginary sign means voltage lags current.</p>",
  "other": {
   "A": "<p>This is the current per unit voltage. Invert it to obtain the impedance.</p>",
   "B": "<p>At fixed frequency a larger capacitance carries more current for the same applied voltage. Its impedance magnitude must decrease.</p>",
   "C": "<p>The positive imaginary sign would put voltage ahead of current. Capacitor current leads voltage with this convention.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 4,
  "why": "<p>All branches share a voltage <span class=\"fl-inline\">V</span>. Each draws current <span class=\"fl-inline\">I_j=Y_jV</span>. Summing gives <span class=\"fl-inline\">I=(\\sum_jY_j)V</span>, so the equivalent admittance is the sum of the individual complex admittances.</p>",
  "other": {
   "A": "<p>Even two equal resistors in parallel give half a single resistance. Adding their impedance magnitudes gives twice that resistance.</p>",
   "B": "<p>The sign omits the size of each reactive current. Opposite signs alone do not ensure cancellation.</p>",
   "D": "<p>The phase of the sum depends on the magnitudes of the branch currents as well as their individual phases.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>In series, <span class=\"fl-inline\">Z=R+i(\\omega L-1/\\omega C)</span>. At resonance <span class=\"fl-inline\">\\omega L=1/(\\omega C)</span>. The two reactive voltage drops have opposite phases and equal magnitudes. Current and source voltage are then in phase.</p>",
  "other": {
   "A": "<p>Resistance and current have different dimensions. At series resonance the resistance still limits the current.</p>",
   "B": "<p>Electric and magnetic energies can exchange during the cycle. Both are nonnegative, so they cannot cancel each other.</p>",
   "C": "<p>Voltage balance around the complete circuit holds at every frequency. Resonance specifically removes the reactive part of the series voltage.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>As <span class=\"fl-inline\">\\omega</span> approaches zero, <span class=\"fl-inline\">|Z_L|=\\omega L</span> goes to zero and <span class=\"fl-inline\">|Z_C|=1/(\\omega C)</span> grows without bound. This describes steady behavior after transients have died away.</p>",
  "other": {
   "A": "<p>With slow voltage variations <span class=\"fl-inline\">C\\,dv/dt</span> becomes small. A capacitor then draws little current.</p>",
   "B": "<p>The inductor voltage <span class=\"fl-inline\">L\\,di/dt</span> becomes small for a fixed current amplitude at low frequency.</p>",
   "D": "<p>This is the high-frequency limit of the two ideal components. Decreasing frequency reverses both trends.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 5,
  "why": "<p>The same current flows through the source impedance <span class=\"fl-inline\">Z_s</span> and load <span class=\"fl-inline\">Z_L</span>. The source supplies <span class=\"fl-inline\">I=V_s/(Z_s+Z_L)</span>. Its terminals show <span class=\"fl-inline\">V_s-IZ_s</span>, which equals the voltage across the load. The internal drop depends on the load.</p>",
  "other": {
   "A": "<p>Open-circuit voltage is measured at zero load current. A connected load can produce a drop across the source impedance.</p>",
   "C": "<p>The same load gives different terminal voltages with different source voltages or internal impedances.</p>",
   "D": "<p>Average power alone contains no terminal phase information and does not specify the division of voltage.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 6,
  "why": "<p>Write <span class=\"fl-inline\">Z_s=R_s+iX_s</span> with <span class=\"fl-inline\">R_s&gt;0</span>. The load power is greatest when <span class=\"fl-inline\">X_L=-X_s</span>, so the total reactance vanishes. The remaining factor <span class=\"fl-inline\">R_L/(R_s+R_L)^2</span> peaks at <span class=\"fl-inline\">R_L=R_s</span>. These conditions give <span class=\"fl-inline\">Z_L=Z_s^*</span>.</p>",
  "other": {
   "A": "<p>A short circuit gives zero load voltage and therefore zero useful power in the load.</p>",
   "C": "<p>An open circuit draws no current. Its nonzero voltage alone cannot deliver average power.</p>",
   "D": "<p>A negative resistance can supply power. The passive maximum requires a positive resistance equal to the source resistance.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 6,
  "why": "<p>Charge conservation gives <span class=\"fl-inline\">\\sum I_{\\rm in}-\\sum I_{\\rm out}=dQ/dt</span>. A lumped node has negligible unmodeled charge accumulation. The incoming and outgoing currents then balance at every instant.</p>",
  "other": {
   "B": "<p>Reactive elements store energy and can move charge between terminals. They do not create electric charge.</p>",
   "C": "<p>Parallel branches share a voltage because they connect to the same pair of nodes. The current rule applies even when their other endpoints differ.</p>",
   "D": "<p>Current balance holds for any permitted load, including one far from a power match.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>A sinusoid has two independent components, one proportional to <span class=\"fl-inline\">\\cos\\omega t</span> and one to <span class=\"fl-inline\">\\sin\\omega t</span>. A complex phasor stores both. Balancing complex currents or voltages balances each component separately.</p>",
  "other": {
   "A": "<p>The measured voltage is real. Taking the real part of the rotating phasor recovers the time-dependent waveform.</p>",
   "C": "<p>Charge conservation holds at every instant. Its two sinusoidal coefficients must each balance separately.</p>",
   "D": "<p>Phasors are especially useful for sinusoidal alternating currents, where a phase difference matters.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 7,
  "why": "<p>Write the source’s terminal law as <span class=\"fl-inline\">V=V_{\\rm Th}-IZ_{\\rm Th}</span>, with <span class=\"fl-inline\">I</span> directed toward the load. In an open circuit <span class=\"fl-inline\">I=0</span>, so the measured port voltage is <span class=\"fl-inline\">V_{\\rm Th}</span>.</p>",
  "other": {
   "B": "<p>This current defines the Norton source. To obtain a Thévenin voltage from it one also needs the output impedance.</p>",
   "C": "<p>The voltage must be measured at the two output terminals with the internal sources operating. Deleting a source changes that voltage.</p>",
   "D": "<p>A rating describes the load. The open-circuit voltage is a property of the source network alone.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 8,
  "why": "<p>To find a linear network’s impedance, set independent sources to zero. An ideal voltage source at zero volts constrains its terminals to equal potential while allowing current. That is the defining behavior of a short.</p>",
  "other": {
   "A": "<p>Opening the branch imposes zero current. That is how an independent ideal current source is set to zero.</p>",
   "C": "<p>Doubling the voltage changes the operating point without isolating the response to a test excitation.</p>",
   "D": "<p>A retained nonzero source would contribute its own terminal voltage to the response measured with the test source.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 8,
  "why": "<p>A port model reproduces the relation between terminal voltage and current for allowed loads. Different internal networks can have the same relation. For example, equal resistors in parallel share current differently from their single equivalent resistor.</p>",
  "other": {
   "A": "<p>With the same load and a unique operating point, the same terminal relation gives the same voltage.</p>",
   "B": "<p>The current drawn by a given load is determined by its intersection with the port's voltage-current relation.</p>",
   "D": "<p>For a linear source the slope of the terminal voltage-current relation fixes the port impedance, which the equivalent preserves.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 9,
  "why": "<p>Let the rms phasors have phases <span class=\"fl-inline\">\\phi_V</span> and <span class=\"fl-inline\">\\phi_I</span>. The conjugate in <span class=\"fl-inline\">S=\\tilde V\\tilde I^*</span> subtracts these phases. Its real part is the average power and its imaginary part is reactive power under the passive sign convention.</p>",
  "other": {
   "B": "<p>The unconjugated product adds phases. Even a change of time origin would then alter the calculated power.</p>",
   "C": "<p>The voltage-to-current ratio gives impedance in ohms. Power requires a product with units of volt-amperes.</p>",
   "D": "<p>Current per voltage gives admittance in siemens. This ratio alone does not specify the excitation level or power.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 9,
  "why": "<p>An ideal inductor or capacitor stores energy for part of the cycle and returns it later. Its current is in quadrature with its voltage, so the average of their product over a cycle is zero.</p>",
  "other": {
   "A": "<p>Maximum positive power for given rms values requires voltage and current in phase. An ideal reactance puts them a quarter cycle apart.</p>",
   "B": "<p>The element returns energy for part of each cycle, but it took in the same amount during another part.</p>",
   "D": "<p>Apparent power can be nonzero even when all the power exchange is reactive and the net energy per cycle vanishes.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 10,
  "why": "<p>Average power is <span class=\"fl-inline\">P=V_{\\rm rms}I_{\\rm rms}\\cos\\phi</span>. Dividing by apparent power <span class=\"fl-inline\">V_{\\rm rms}I_{\\rm rms}</span> gives the power factor. The phase angle <span class=\"fl-inline\">\\phi</span> measures how much of the current is in phase with the voltage.</p>",
  "other": {
   "A": "<p>Frequency has dimensions of inverse time. The relevant trigonometric argument is a phase difference, measured in radians.</p>",
   "C": "<p>Impedance magnitude fixes the current magnitude for a given voltage. Power factor also depends on the phase of the impedance.</p>",
   "D": "<p>Energy per volt has units of charge. A ratio of average power to apparent power is dimensionless.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 10,
  "why": "<p>Call the impedance of the entire ladder <span class=\"fl-inline\">Z</span>. The remainder beyond its first cell has exactly the same construction, so it too has input impedance <span class=\"fl-inline\">Z</span>. Adding the first cell therefore produces an equation of the form <span class=\"fl-inline\">Z=F(Z)</span>.</p>",
  "other": {
   "A": "<p>Each cell retains its component impedances. The unchanged load seen beyond a cell is what allows a recursive equation.</p>",
   "B": "<p>Ordinary current and voltage balance at the first cell supplies the relation between its input and its load.</p>",
   "C": "<p>An infinite repeating ladder has no last cell where a short is required. A finite truncation can instead be tested with different loads.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 11,
  "why": "<p>A quadratic may offer two algebraic values. A passive input cannot supply steady power, so its real part must be nonnegative. When that test alone is inconclusive, track the solution from a known limit, such as a ladder with small positive losses.</p>",
  "other": {
   "A": "<p>Size alone says nothing about whether the branch absorbs power or is approached as the loss decreases.</p>",
   "B": "<p>Capacitors and inductors generally give a complex input impedance. Its imaginary part describes energy exchange with the ladder.</p>",
   "C": "<p>A reactive part of either sign is possible. The allowed sign can change with frequency even in a passive network.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 11,
  "why": "<p>With the output across the capacitor, the voltage divider gives <span class=\"fl-inline\">H=Z_C/(R+Z_C)</span>. Substitute <span class=\"fl-inline\">Z_C=1/(i\\omega C)</span> and multiply top and bottom by <span class=\"fl-inline\">i\\omega C</span> to obtain <span class=\"fl-inline\">H=1/(1+i\\omega RC)</span>.</p>",
  "other": {
   "B": "<p>This is the complementary high-pass response obtained by measuring the voltage across the resistor.</p>",
   "C": "<p>This inverts the requested voltage ratio. It predicts gain growing without limit as the capacitor's impedance falls.</p>",
   "D": "<p>Resistance, capacitance and angular frequency have different dimensions. A voltage ratio must be dimensionless.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 12,
  "why": "<p>For the normalized RC low-pass response, <span class=\"fl-inline\">|H|^2=1/(1+\\omega^2R^2C^2)</span>. At <span class=\"fl-inline\">\\omega RC=1</span> this is <span class=\"fl-inline\">1/2</span>. Taking the positive square root gives a voltage ratio of <span class=\"fl-inline\">1/\\sqrt2</span>.</p>",
  "other": {
   "B": "<p>The ideal first-order response tends to zero only in the high-frequency limit. At the corner its magnitude is finite.</p>",
   "C": "<p>This would be a gain above unity. A passive unloaded RC low-pass divider has its largest magnitude at zero frequency.</p>",
   "D": "<p>Halving the voltage ratio would reduce its square to one quarter. The corner is defined by halving the squared ratio.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 12,
  "why": "<p>A simple high-pass divider has a series capacitor and a resistor across the output. Slow variations see a large capacitive impedance, so the current through the resistor and the output voltage are both small.</p>",
  "other": {
   "A": "<p>At small <span class=\"fl-inline\">\\omega RC</span> the high-pass voltage ratio has magnitude close to <span class=\"fl-inline\">\\omega RC</span>, which is much less than one.</p>",
   "C": "<p>A series capacitor blocks dc once its charging transient is over. The output resistor then has zero voltage across it.</p>",
   "D": "<p>For small positive frequencies the high-pass ratio approaches <span class=\"fl-inline\">i\\omega RC</span>. Its phase approaches a quarter-cycle lead for <span class=\"fl-inline\">e^{i\\omega t}</span>.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 13,
  "why": "<p>In a first-order filter the gain varies smoothly. One common reference is where the magnitude falls to <span class=\"fl-inline\">1/\\sqrt2</span> of its passband value. The source, load and chosen reference all matter when quoting a cutoff.</p>",
  "other": {
   "A": "<p>At twice the corner frequency a first-order low-pass still has a voltage ratio of <span class=\"fl-inline\">1/\\sqrt5</span>.</p>",
   "B": "<p>The resistor can dissipate power at the corner. The reference concerns the transfer function, not a lossless state.</p>",
   "D": "<p>Source and load impedances can change the effective resistance seen by a capacitor, moving the corner frequency.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 14,
  "why": "<p>For equal resistances, power varies as voltage squared. A voltage ratio of <span class=\"fl-inline\">0.1</span> gives a power ratio of <span class=\"fl-inline\">0.01</span>. Hence the level change is <span class=\"fl-inline\">10\\log_{10}(0.01)=-20\\,\\mathrm{dB}</span>. The attenuation magnitude is <span class=\"fl-inline\">20\\,\\mathrm{dB}</span>.</p>",
  "other": {
   "B": "<p>This applies <span class=\"fl-inline\">10\\log_{10}</span> directly to a voltage ratio. First square that ratio to get the power ratio.</p>",
   "C": "<p>A positive change would mean a larger output. The stated voltage reduction gives a negative change.</p>",
   "D": "<p>Decibels use a logarithmic scale. A tenfold voltage reduction at equal resistance is a hundredfold power reduction.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 14,
  "why": "<p>If <span class=\"fl-inline\">n=N_p/N_s</span>, the primary voltage is <span class=\"fl-inline\">n</span> times the secondary voltage. For currents directed into the primary and out of the secondary, <span class=\"fl-inline\">I_p=I_s/n</span>. Dividing gives <span class=\"fl-inline\">Z_{\\rm in}=n^2 Z_L</span>.</p>",
  "other": {
   "A": "<p>This counts the voltage transformation alone. The inverse current transformation supplies a second factor of the turns ratio.</p>",
   "B": "<p>The factor <span class=\"fl-inline\">1/n^2</span> converts a primary load to the impedance seen at the secondary. Here the load is on the secondary.</p>",
   "D": "<p>With a two-to-one primary-to-secondary ratio the same load appears four times larger at the primary.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 15,
  "why": "<p>With the reference arrows held fixed, reversing one winding’s dot changes the sign of the induced voltage due to the other winding. Both mutual terms change sign. The self-inductances depend on each coil’s own flux linkage and stay positive.</p>",
  "other": {
   "B": "<p>Reversing a coil changes the sign of its coupling to the other winding. Its own stored energy remains <span class=\"fl-inline\">Li^2/2</span>.</p>",
   "C": "<p>A winding reversal alters induced voltage polarity without changing the period of the driving signal.</p>",
   "D": "<p>For passive coils <span class=\"fl-inline\">|M|\\leq\\sqrt{L_1L_2}</span>. Changing the winding sense leaves this magnitude bound intact.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 15,
  "why": "<p>A lumped node is assigned one instantaneous voltage. If the propagation time across the structure is a significant fraction of a period, different locations see different phases. Then the distributed electric and magnetic fields matter.</p>",
  "other": {
   "A": "<p>A compact resistor can be modeled by a single voltage and current when the delay across it is negligible.</p>",
   "B": "<p>Propagation phase is <span class=\"fl-inline\">\\omega\\tau</span> for delay <span class=\"fl-inline\">\\tau</span>. It vanishes at zero frequency and increases as frequency rises.</p>",
   "C": "<p>Complex numbers represent sinusoidal phase in both lumped and distributed models. Physical size relative to wavelength is the relevant test.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 16,
  "why": "<p>The magnitude is <span class=\"fl-inline\">|X_L|=2\\pi f L</span>. Each cycle takes half as long at <span class=\"fl-inline\">2f</span>, so a sinusoidal current of the same amplitude changes twice as fast. The required voltage also doubles.</p>",
  "other": {
   "A": "<p>The inductance stays fixed, but the voltage needed for the same current amplitude rises as the period shortens.</p>",
   "B": "<p>This inverse-frequency scaling belongs to a capacitor. An inductor's reactance is proportional to frequency.</p>",
   "C": "<p>A factor of four would require two powers of frequency. The inductor law contains only one time derivative.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 16,
  "why": "<p>At fixed voltage amplitude a capacitor draws twice as much current at twice the frequency. Thus <span class=\"fl-inline\">|Z_C|=1/(2\\pi f C)</span> falls to half its original value.</p>",
  "other": {
   "A": "<p>At fixed voltage the <b>current</b> doubles. Since impedance is voltage divided by current, its magnitude falls.</p>",
   "C": "<p>The capacitance stays fixed. Its impedance also depends on how rapidly the voltage changes.</p>",
   "D": "<p>Only one factor of frequency occurs in <span class=\"fl-inline\">I=i\\omega CV</span>. The current grows by two and the impedance drops by the same factor.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 17,
  "why": "<p>A disconnected branch draws zero current at any applied voltage. Its new admittance is zero, so subtract its original complex admittance from the sum. The other branches retain their individual admittances.</p>",
  "other": {
   "A": "<p>Impedance in ohms cannot be subtracted from admittance in siemens. The branch contributes its reciprocal impedance.</p>",
   "C": "<p>The remaining branches can still carry current at the applied voltage. Only the removed branch is guaranteed to have zero current.</p>",
   "D": "<p>Adding the admittance again would describe connecting an identical second branch in parallel.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 17,
  "why": "<p>At resonance the total impedance is just <span class=\"fl-inline\">R</span>, so <span class=\"fl-inline\">I_{\\max}=|V|/R</span>. Increasing <span class=\"fl-inline\">R</span> lowers the peak. Doubling <span class=\"fl-inline\">R</span>, for example, halves it while leaving the ideal series resonance frequency unchanged.</p>",
  "other": {
   "A": "<p>The peak occurs when only the resistance limits the current. Increasing that resistance reduces the ratio of voltage to impedance.</p>",
   "B": "<p>Cancellation of the two reactances fixes the peak frequency. The remaining resistance sets the peak height.</p>",
   "D": "<p>For any finite positive resistance and nonzero drive the resonant current is finite and nonzero, even if the peak becomes broad.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 18,
  "why": "<p>At high frequency the inductor needs a large voltage to change its current rapidly. Meanwhile a small alternating voltage drives a large capacitor current. Thus <span class=\"fl-inline\">|Z_L|\\to\\infty</span> and <span class=\"fl-inline\">|Z_C|\\to0</span> in the ideal model.</p>",
  "other": {
   "A": "<p>A capacitor draws more current at a given voltage as frequency rises. Its impedance tends toward zero.</p>",
   "C": "<p>This describes the low-frequency limit. Rapid changes are opposed by the inductor and readily drive capacitor current.</p>",
   "D": "<p>The inductor requires increasing voltage to maintain the same current amplitude. Its high-frequency impedance grows without bound.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 19,
  "why": "<p>In the open-load limit the current tends to zero. The internal voltage drop <span class=\"fl-inline\">IZ_s</span> disappears, leaving the full open-circuit voltage across the terminals.</p>",
  "other": {
   "B": "<p>Vanishing current makes the drop across the internal impedance vanish. The voltage across the open port can still be finite.</p>",
   "C": "<p>A half-voltage divider results from equal finite source and load impedances. Here <span class=\"fl-inline\">|Z_s/Z_L|</span> tends to zero.</p>",
   "D": "<p>The current decreases as the impedance grows. Their product tends to the finite source voltage.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 19,
  "why": "<p>With rms voltage <span class=\"fl-inline\">V_s</span>, the load receives <span class=\"fl-inline\">V_s^2R_L/(R_s+R_L)^2</span>. Both a short and an open receive zero power. The derivative has the sign of <span class=\"fl-inline\">R_s-R_L</span>, so the maximum occurs at equal resistances.</p>",
  "other": {
   "A": "<p>A short maximizes current but has zero voltage across it, leaving no power in the load.</p>",
   "B": "<p>At <span class=\"fl-inline\">R_L=2R_s</span> the power is <span class=\"fl-inline\">2V_s^2/(9R_s)</span>, below the matched value <span class=\"fl-inline\">V_s^2/(4R_s)</span>.</p>",
   "D": "<p>Halving the matched resistance increases the current, but the load voltage falls to <span class=\"fl-inline\">V_s/3</span>. The power is only <span class=\"fl-inline\">8/9</span> of the maximum.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 20,
  "why": "<p>A single node voltage assumes negligible delay across the junction. If different parts have different phases, charge can accumulate between them. A distributed model enforces local conservation while tracking voltage and current along the structure.</p>",
  "other": {
   "A": "<p>A single node assigns the same voltage to every connection at one instant. Appreciable delay permits different phases along the junction.</p>",
   "B": "<p>Conservation constrains a signed sum of currents and any charge accumulation. Branch impedances determine how the current divides.</p>",
   "D": "<p>Both conservation laws still apply. Charge storage supplies the extra term in the local current balance.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 20,
  "why": "<p>Yes. Each source can be written as a fixed complex amplitude times the same <span class=\"fl-inline\">e^{i\\omega t}</span>. Its phase is in that amplitude, so all sources can enter the same linear system.</p>",
  "other": {
   "B": "<p>A quarter-cycle phase difference simply places one source along the imaginary axis when the other is chosen real. Both fit in the same equations.</p>",
   "C": "<p>Phase sets the position within a cycle. Frequency sets the number of cycles per second, which is common to all sources here.</p>",
   "D": "<p>Two equal sources in opposite phase can cancel. Summing unsigned amplitudes would predict twice the amplitude instead.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 21,
  "why": "<p>In the Norton model the current source sits in parallel with the internal impedance. A short across the output makes the port voltage zero. For a finite nonzero shunt impedance all the source current then goes through the short.</p>",
  "other": {
   "A": "<p>A matched load still allows a voltage across the shunt impedance. Some of the Norton current then flows through that shunt.</p>",
   "C": "<p>An open load draws zero current regardless of the Norton current. The source current then flows through its internal branch.</p>",
   "D": "<p>An internal branch can carry a different current in another network with exactly the same terminal behavior.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 22,
  "why": "<p>Setting the prescribed current to zero prevents current through that branch at any voltage. An open circuit imposes exactly that constraint. Any separate parallel resistance stays in the circuit.</p>",
  "other": {
   "A": "<p>A short enforces zero voltage while permitting current. A deactivated current source must instead enforce zero branch current.</p>",
   "B": "<p>Reversing a nonzero current leaves an independent excitation in the network.</p>",
   "C": "<p>The test-source response must be measured with all independent sources set to zero. Dependent sources retain their controlling relations.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 22,
  "why": "<p>The impedance of each inductor or capacitor depends on frequency. A terminal equivalent at one frequency matches the original network there. At another frequency the same network may present a different magnitude and phase.</p>",
  "other": {
   "A": "<p>Linearity relates the response to the excitation amplitude. A linear capacitor still has impedance proportional to <span class=\"fl-inline\">1/\\omega</span>.</p>",
   "B": "<p>With the same voltage amplitude, an ideal inductor draws less current at higher frequency. The ratio can change.</p>",
   "C": "<p>A capacitor's impedance magnitude decreases as frequency rises. A purely resistive network can also remain unchanged.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 23,
  "why": "<p>Reactive power is <span class=\"fl-inline\">Q=V_{\\rm rms}I_{\\rm rms}\\sin(\\phi_V-\\phi_I)</span>. Equal phases make the sine zero. The circuit can still absorb positive average power because the cosine is then one.</p>",
  "other": {
   "A": "<p>The reactive power reaches the full positive apparent power when current lags voltage by a quarter cycle.</p>",
   "C": "<p>For nonzero voltage and current, <span class=\"fl-inline\">Q=-P</span> with positive real power corresponds to current leading by <span class=\"fl-inline\">45^\\circ</span>.</p>",
   "D": "<p>This requires <span class=\"fl-inline\">\\sin(\\phi_V-\\phi_I)=1/2</span>. In phase the argument is zero.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 23,
  "why": "<p>The reactive part still returns all the energy it stores each cycle. The added resistor converts energy into heat at rate <span class=\"fl-inline\">I_{\\rm rms}^2R</span>, which is positive for any nonzero rms current.</p>",
  "other": {
   "A": "<p>A nonzero current always dissipates energy in a positive resistance, even if the voltage is mostly reactive.</p>",
   "B": "<p>Neither an ideal reactance in steady state nor a positive resistor is a net energy source over a cycle.</p>",
   "C": "<p>The resistor converts electrical energy to heat. The reactance accounts for the energy returned later in each cycle.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 24,
  "why": "<p>At fixed real power and rms voltage, <span class=\"fl-inline\">I_{\\rm rms}=P/(V_{\\rm rms}\\cos\\phi)</span>. Increasing the power factor reduces the current needed for the same useful power. The minimum is <span class=\"fl-inline\">P/V_{\\rm rms}</span>.</p>",
  "other": {
   "A": "<p>The denominator of <span class=\"fl-inline\">P/(V_{\\rm rms}\\cos\\phi)</span> grows as the power factor improves. A divergence would require power factor approaching zero.</p>",
   "B": "<p>A nonzero real power at a finite voltage requires at least <span class=\"fl-inline\">P/V_{\\rm rms}</span> of current.</p>",
   "C": "<p>Fixed power and voltage determine the in-phase current. The quadrature component can still shrink.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 25,
  "why": "<p>The last cell sees the same impedance that another infinite stretch of ladder would present. A wave reaches the termination without seeing an impedance mismatch, so the backward wave is suppressed.</p>",
  "other": {
   "B": "<p>Transit time is set by the propagation properties of the cells. Matching the last one alters the return wave.</p>",
   "C": "<p>The termination changes only the end condition. It leaves the construction of every repeating cell intact.</p>",
   "D": "<p>A stationary linear termination acts on a wave at its incident frequency. It can change the reflected amplitude and phase.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 25,
  "why": "<p>Start with positive loss and choose the root that absorbs power and gives a decaying response into the ladder. Follow it continuously as loss decreases. This fixes the direction in which a propagating mode carries energy in the limit.</p>",
  "other": {
   "A": "<p>A continuous impedance can cross the real axis. A change in reactance sign alone gives no reason to jump to another solution.</p>",
   "B": "<p>Ordering roots by magnitude ignores which solution decays into the lossy ladder and which grows.</p>",
   "C": "<p>A lossless infinite ladder can carry energy away from the input without dissipating it locally. Its input resistance can therefore be positive.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 26,
  "why": "<p>At low frequency almost no current flows. The voltage drop across <span class=\"fl-inline\">R</span> tends to zero, so nearly the whole input appears across <span class=\"fl-inline\">C</span>. Equivalently, <span class=\"fl-inline\">1/|1+i\\omega RC|</span> approaches one.</p>",
  "other": {
   "A": "<p>It is the <b>resistor</b> voltage that tends to zero as the capacitor current falls.</p>",
   "B": "<p>A half-amplitude output requires a finite frequency with <span class=\"fl-inline\">\\omega RC=\\sqrt3</span>. The low-frequency denominator tends to one.</p>",
   "D": "<p>Voltage gain is a ratio of voltages and has no units. The resistance sets a time scale when multiplied by <span class=\"fl-inline\">C</span>.</p>"
  }
 },
 "MCQ-44": {
  "answer": "C",
  "page": 26,
  "why": "<p>At the break frequency <span class=\"fl-inline\">\\omega RC=1</span>, so <span class=\"fl-inline\">H=1/(1+i)</span>. The denominator has phase <span class=\"fl-inline\">+45^\\circ</span>. Its reciprocal has phase <span class=\"fl-inline\">-45^\\circ</span>, a lag of <span class=\"fl-inline\">45/360=1/8</span> cycle.</p>",
  "other": {
   "A": "<p>A lead of <span class=\"fl-inline\">45^\\circ</span> occurs for the complementary output across the resistor. The capacitor output lags.</p>",
   "B": "<p>A lag of <span class=\"fl-inline\">90^\\circ</span> is approached far above the break frequency. At the break the real and imaginary parts of the denominator are equal.</p>",
   "D": "<p>Negligible phase lag occurs well below the break. Here <span class=\"fl-inline\">1/(1+i)=(1-i)/2</span> has a nonzero imaginary part.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 27,
  "why": "<p>The series capacitor’s impedance tends to zero. The resistor then receives almost the full source voltage. The transfer function <span class=\"fl-inline\">i\\omega RC/(1+i\\omega RC)</span> tends to one.</p>",
  "other": {
   "B": "<p>A vanishing high-frequency output would occur across the capacitor. The requested voltage is across the resistor.</p>",
   "C": "<p>As frequency increases the capacitor's impedance becomes small compared with <span class=\"fl-inline\">R</span>, leaving nearly all the input across the resistor.</p>",
   "D": "<p>Linear growth approximates the low-frequency response when <span class=\"fl-inline\">\\omega RC\\ll1</span>. At high frequency the denominator grows as rapidly as the numerator.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 28,
  "why": "<p>A probe capacitance <span class=\"fl-inline\">C_p</span> changes the time constant to <span class=\"fl-inline\">R(C+C_p)</span>. The new cutoff <span class=\"fl-inline\">1/[2\\pi R(C+C_p)]</span> is lower. The phase also changes at a fixed nonzero frequency, even if the probe resistance is very large.</p>",
  "other": {
   "A": "<p>The added ideal capacitor is open at dc. It changes the response where the capacitor draws alternating current.</p>",
   "C": "<p>The added capacitance increases the time constant, reducing its reciprocal and moving the corner down.</p>",
   "D": "<p>Infinite resistance prevents a resistive load. A capacitive current <span class=\"fl-inline\">i\\omega C_p V</span> can still flow.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 28,
  "why": "<p>The ratio is already a power ratio. Use <span class=\"fl-inline\">10\\log_{10}(P_{\\rm out}/P_{\\rm in})</span>. Since <span class=\"fl-inline\">\\log_{10}(0.1)=-1</span>, the change is <span class=\"fl-inline\">-10\\,\\mathrm{dB}</span>. Another squaring would count the voltage-to-power conversion twice.</p>",
  "other": {
   "B": "<p>A loss of twenty decibels means a factor of one hundred in power. The given reduction is only tenfold.</p>",
   "C": "<p>The output is smaller than the input. The logarithm of the stated ratio must be negative.</p>",
   "D": "<p>The base-ten logarithm gives <span class=\"fl-inline\">-1</span> before conversion to decibels. A power level in decibels includes a factor of ten.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 29,
  "why": "<p>The reflected impedance contains the square of the turns ratio. Replacing <span class=\"fl-inline\">n</span> by <span class=\"fl-inline\">2n</span> gives <span class=\"fl-inline\">(2n)^2 Z_L=4n^2 Z_L</span>. The load’s impedance angle stays the same.</p>",
  "other": {
   "A": "<p>The voltage ratio doubles and the primary-to-secondary current ratio halves. Both factors enter the input impedance.</p>",
   "B": "<p>This would follow from halving the primary-to-secondary ratio. The specified change is in the opposite direction.</p>",
   "D": "<p>The load stays fixed at the secondary, but the primary voltage and current associated with that load transform differently.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 29,
  "why": "<p>Reversing reference arrows replaces the signed current coordinates by their negatives. It leaves the actual charge motion, induced voltage between fixed terminals and stored magnetic energy unchanged. A prediction that changes under relabeling signals a sign error.</p>",
  "other": {
   "B": "<p>Reversing the reference direction reverses the numerical sign for any nonzero current. The physical flow of charge is unchanged.</p>",
   "C": "<p>Reversing an arrow on a drawing cannot reverse the transfer of energy. The power calculation must use the new sign convention.</p>",
   "D": "<p>The coefficient in the stored energy <span class=\"fl-inline\">Li^2/2</span> is unchanged by <span class=\"fl-inline\">i\\mapsto-i</span>.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 30,
  "why": "<p>The phase accumulated along a length <span class=\"fl-inline\">\\ell</span> is <span class=\"fl-inline\">2\\pi\\ell/\\lambda</span>. Halving <span class=\"fl-inline\">\\ell</span> at fixed wavelength halves that phase. The single-voltage description becomes more accurate when the resulting phase differences are small.</p>",
  "other": {
   "A": "<p>Wave speed and frequency are fixed, so the propagation wavelength stays constant as the circuit shrinks.</p>",
   "C": "<p>The phase difference is proportional to distance at fixed frequency. A path half as long produces half the phase difference.</p>",
   "D": "<p>The relevant ratio is length divided by wavelength. Reducing length can make that ratio smaller even at fixed frequency.</p>"
  }
 },
 "FRQ-01": {
  "page": 31,
  "why": "<p><b>(a)</b> Use rms phasors with time factor <span class=\"fl-inline\">e^{i\\omega t}</span>. Point the current reference arrow from the source through both components and count each voltage drop in that direction.</p><p><b>(b)</b> The resistor drop is <span class=\"fl-inline\">IR</span>. From <span class=\"fl-inline\">i=C\\,dv_C/dt</span> the capacitor drop is <span class=\"fl-inline\">I/(i\\omega C)</span>. They carry the same current, so their phasor drops add.</p><span class=\"fl-display\">Z=\\frac VI=R-\\frac{i}{\\omega C}</span><p><b>(c)</b> At the given frequency, <span class=\"fl-inline\">Z=R(1-i)</span> has magnitude <span class=\"fl-inline\">\\sqrt2 R</span> and phase <span class=\"fl-inline\">-45^\\circ</span>. Dividing the source voltage by <span class=\"fl-inline\">Z</span> gives current magnitude <span class=\"fl-inline\">|V|/(\\sqrt2 R)</span> with a <span class=\"fl-inline\">45^\\circ</span> lead.</p><p><b>(d)</b> At twice the frequency the capacitive reactance magnitude falls to <span class=\"fl-inline\">R/2</span>. The current now leads by <span class=\"fl-inline\">\\arctan(1/2)\\simeq26.6^\\circ</span>. This moves toward the in-phase limit as the capacitor impedance falls.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 32,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">e^{i\\omega t}</span> and measure the rms current through the three elements. Each carries the same phasor <span class=\"fl-inline\">I</span>.</p><p><b>(b)</b> The resistor voltage is in phase with <span class=\"fl-inline\">I</span>, the inductor voltage leads it and the capacitor voltage lags it. Their sum gives</p><span class=\"fl-display\">Z=R+i\\left(\\omega L-\\frac1{\\omega C}\\right)</span><p>At fixed source voltage <span class=\"fl-inline\">|I|=|V|/|Z|</span> is largest when the squared reactance term in <span class=\"fl-inline\">|Z|^2</span> vanishes.</p><p><b>(c)</b> Equating <span class=\"fl-inline\">\\omega L=1/(\\omega C)</span> gives <span class=\"fl-inline\">\\omega_0=1/\\sqrt{LC}</span> and <span class=\"fl-inline\">|I|_{\\max}=|V|/R</span>. At this frequency the source sees a purely resistive load.</p><p><b>(d)</b> The half-power points satisfy <span class=\"fl-inline\">|\\omega L-1/(\\omega C)|=R</span>. Solving for the two positive frequencies gives a separation <span class=\"fl-inline\">R/L</span>. Larger <span class=\"fl-inline\">R</span> broadens the response and lowers the peak without moving the cancellation frequency.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 33,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">V</span> real and positive, with <span class=\"fl-inline\">e^{i\\omega t}</span> understood. Direct both branch currents from the driven node to the common return.</p><p><b>(b)</b> The resistor takes <span class=\"fl-inline\">V/R</span> while the capacitor takes <span class=\"fl-inline\">i\\omega CV</span>. Kirchhoff’s current rule at the driven node gives</p><span class=\"fl-display\">I=V\\left(\\frac1R+i\\omega C\\right),\\quad Y=I/V</span><p><b>(c)</b> The components are perpendicular in the complex plane. The total current has magnitude <span class=\"fl-inline\">V\\sqrt{R^{-2}+(\\omega C)^2}</span> and leads the voltage by <span class=\"fl-inline\">\\arctan(\\omega RC)</span>. Only the resistor absorbs net energy each cycle.</p><p><b>(d)</b> The in-phase component stays fixed while the leading component grows in proportion to frequency. At <span class=\"fl-inline\">\\omega RC=1</span> the currents have equal amplitudes, so the total lead is <span class=\"fl-inline\">45^\\circ</span>. At high frequency it approaches <span class=\"fl-inline\">90^\\circ</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> Use an ideal source <span class=\"fl-inline\">V_s</span> in series with its internal resistance. Define current positive as it leaves the positive terminal and enters the load.</p><p><b>(b)</b> The two resistor drops add to the source voltage. From <span class=\"fl-inline\">V_s=I(R_s+R_L)</span>,</p><span class=\"fl-display\">I=\\frac{V_s}{R_s+R_L},\\quad V_L=\\frac{V_s R_L}{R_s+R_L}</span><p><b>(c)</b> Equal resistances split the voltage equally. Half appears at the terminals and half across the source resistance. This is a loaded measurement.</p><p><b>(d)</b> As <span class=\"fl-inline\">R_L</span> grows, <span class=\"fl-inline\">V_L</span> approaches <span class=\"fl-inline\">V_s</span>. But current vanishes, so <span class=\"fl-inline\">P_L=V_L^2/R_L</span> tends to zero. The terminal voltage can approach its largest value while the generator transfers almost no power.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> A passive load absorbs <span class=\"fl-inline\">|I|^2 R_L</span>. With <span class=\"fl-inline\">I=V_s/(Z_s+Z_L)</span>, this gives</p><span class=\"fl-display\">P_L=\\frac{|V_s|^2R_L}{(R_s+R_L)^2+(X_s+X_L)^2}</span><p><b>(b)</b> Choose <span class=\"fl-inline\">X_L=-X_s</span> to minimize the denominator at any fixed <span class=\"fl-inline\">R_L</span>. The derivative of <span class=\"fl-inline\">R_L/(R_s+R_L)^2</span> is <span class=\"fl-inline\">(R_s-R_L)/(R_s+R_L)^3</span>. It changes from positive to negative at <span class=\"fl-inline\">R_L=R_s</span>.</p><p><b>(c)</b> The load is capacitive and <span class=\"fl-inline\">Z_L=Z_s^*</span>. Substitution gives <span class=\"fl-inline\">P_{\\max}=|V_s|^2/(4R_s)</span>. The internal resistance dissipates the same power at the match.</p><p><b>(d)</b> Efficiency is <span class=\"fl-inline\">R_L/(R_L+R_s)</span> because only the two resistances consume average power. At the match it is <span class=\"fl-inline\">50\\%</span>. Increasing <span class=\"fl-inline\">R_L</span> improves efficiency while reducing the power delivered.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> Use a source phasor <span class=\"fl-inline\">E</span> in series with <span class=\"fl-inline\">Z_s</span>. Currents directed into the loads are <span class=\"fl-inline\">I_1=V_1/Z_1</span> and <span class=\"fl-inline\">I_2=V_2/Z_2</span>. Both measurements obey <span class=\"fl-inline\">E=V_j+Z_s I_j</span>.</p><p><b>(b)</b> Subtract the two equations so <span class=\"fl-inline\">E</span> cancels. If <span class=\"fl-inline\">I_1\\ne I_2</span>,</p><span class=\"fl-display\">Z_s=\\frac{V_1-V_2}{I_2-I_1},\\quad E=V_1+Z_s I_1</span><p><b>(c)</b> For the third load, <span class=\"fl-inline\">V_3=EZ_3/(Z_s+Z_3)</span>. Compare its predicted amplitude and phase with a separate measurement. In the open-load limit it must approach <span class=\"fl-inline\">E</span>.</p><p><b>(d)</b> A small current difference amplifies measurement errors in the ratio. Choose distinct loads within the linear operating range. Repeating at several frequencies gives <span class=\"fl-inline\">Z_s(\\omega)</span> because reactive elements respond differently at different frequencies.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> Take the return as zero and use phasors relative to <span class=\"fl-inline\">V_s</span>. Current from <span class=\"fl-inline\">j</span> toward <span class=\"fl-inline\">k</span> is <span class=\"fl-inline\">Y_{jk}(V_j-V_k)</span>. Let <span class=\"fl-inline\">A=Y_{as}+Y_{a0}</span> and <span class=\"fl-inline\">B=Y_{bs}+Y_{b0}</span>.</p><p><b>(b)</b> Sum the currents leaving each internal node. The connecting branch has equal and opposite currents at its ends.</p><span class=\"fl-display\">(A+Y)V_a-YV_b=Y_{as}V_s</span><span class=\"fl-display\">-YV_a+(B+Y)V_b=Y_{bs}V_s</span><p><b>(c)</b> The determinant is <span class=\"fl-inline\">D=AB+Y(A+B)</span>. Eliminating one node at a time and subtracting the solutions gives, for <span class=\"fl-inline\">D\\ne0</span>,</p><span class=\"fl-display\">V_a-V_b=\\frac{B Y_{as}-A Y_{bs}}{D}V_s</span><p>For nonzero drive the bridge balances when <span class=\"fl-inline\">Y_{as}Y_{b0}=Y_{bs}Y_{a0}</span>. The two output phasors then agree in both magnitude and phase.</p><p><b>(d)</b> With <span class=\"fl-inline\">Y=0</span> the equations separate. The two voltages are <span class=\"fl-inline\">V_a=Y_{as}V_s/A</span> and <span class=\"fl-inline\">V_b=Y_{bs}V_s/B</span>. Subtract them to recover the formula with <span class=\"fl-inline\">D=AB</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> Choose <span class=\"fl-inline\">I</span> positive out of the box and into the load. With its independent sources fixed, the linear circuit has terminal law <span class=\"fl-inline\">V=V_{\\rm oc}-Z_{\\rm Th}I</span>. The minus sign accounts for the internal voltage drop.</p><p><b>(b)</b> Subtract the measured voltage from the open-circuit value and divide by the nonzero load current. All three measurements must share a phase reference.</p><span class=\"fl-display\">Z_{\\rm Th}=\\frac{V_{\\rm oc}-V}{I}</span><p><b>(c)</b> Substitute <span class=\"fl-inline\">V=IZ_L</span> into the terminal law. This gives <span class=\"fl-inline\">I=V_{\\rm oc}/(Z_{\\rm Th}+Z_L)</span>. A second load can test both phase and magnitude of that prediction.</p><p><b>(d)</b> An inductor or capacitor in the box changes its impedance with frequency. Repeat both measurements at the new frequency, including the open-circuit reading. Terminal equivalence gives no unique information about currents inside the box.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> Measure current into the positive voltage terminal. With <span class=\"fl-inline\">v=\\sqrt2 V\\cos\\omega t</span> and <span class=\"fl-inline\">i=\\sqrt2 I\\cos(\\omega t-\\phi)</span>, the factors of <span class=\"fl-inline\">\\sqrt2</span> convert rms values to peaks.</p><p><b>(b)</b> Use the product-to-sum identity.</p><span class=\"fl-display\">p(t)=VI[\\cos\\phi+\\cos(2\\omega t-\\phi)]</span><p>The second term integrates to zero over a complete cycle, so <span class=\"fl-inline\">P=VI\\cos\\phi</span>. This is also <span class=\"fl-inline\">\\operatorname{Re}(\\tilde V\\tilde I^*)</span>.</p><p><b>(c)</b> When <span class=\"fl-inline\">\\phi=0</span>, all current contributes to average power. At <span class=\"fl-inline\">\\pi/2</span> energy travels both ways during the cycle and the average vanishes. A nonzero meter reading for rms current alone cannot establish real power consumption.</p><p><b>(d)</b> For <span class=\"fl-inline\">P&gt;0</span> the source supplies <span class=\"fl-inline\">I=P/(V\\cos\\phi)</span>. Bringing the current into phase reduces the current required for the same delivered power and reduces losses in the supply resistance.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 39,
  "why": "<p><b>(a)</b> Current enters the terminal used as the positive voltage reference. The inductor law gives <span class=\"fl-inline\">v=L\\,di/dt=-\\omega LI_0\\sin\\omega t</span>. The voltage leads current by a quarter period.</p><p><b>(b)</b> Multiplying by current gives</p><span class=\"fl-display\">p=Li\\frac{di}{dt}=\\frac{d}{dt}\\left(\\frac12Li^2\\right)</span><p>Starting with zero energy at zero current fixes the integration constant. The peak magnetic energy is <span class=\"fl-inline\">LI_0^2/2</span>.</p><p><b>(c)</b> Whenever <span class=\"fl-inline\">|i|</span> falls, the stored energy decreases and <span class=\"fl-inline\">p&lt;0</span>. Over one period the initial and final stored energies agree, so <span class=\"fl-inline\">\\langle p\\rangle=0</span>.</p><p><b>(d)</b> The terminal voltage acquires a term <span class=\"fl-inline\">Ri</span>. The resistor dissipates <span class=\"fl-inline\">Ri^2</span> and the average input power becomes <span class=\"fl-inline\">RI_0^2/2</span>. At fixed current waveform, magnetic storage is unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Call the input impedance <span class=\"fl-inline\">Z</span>. Every cell sees an identical semi-infinite ladder beyond it, so the first shunt is in parallel with another impedance <span class=\"fl-inline\">Z</span>.</p><p><b>(b)</b> Series and parallel addition give</p><span class=\"fl-display\">Z=Z_s+\\frac{Z_pZ}{Z_p+Z}</span><p>Multiplying through by <span class=\"fl-inline\">Z_p+Z</span> cancels the terms <span class=\"fl-inline\">ZZ_p</span> on the two sides.</p><span class=\"fl-display\">Z^2-Z_sZ-Z_sZ_p=0</span><p><b>(c)</b> For positive real <span class=\"fl-inline\">Z_s,Z_p</span>, the negative root would supply power. The passive root is</p><span class=\"fl-display\">Z=\\tfrac12\\left(Z_s+\\sqrt{Z_s^2+4Z_sZ_p}\\right)</span><p>For <span class=\"fl-inline\">Z_s=Z_p=R</span> this gives <span class=\"fl-inline\">Z=(1+\\sqrt5)R/2</span>, between <span class=\"fl-inline\">R</span> and <span class=\"fl-inline\">2R</span> as expected from the first cell.</p><p><b>(d)</b> Adding a cell in front of this load returns exactly the same impedance by the recurrence. Repeating the argument proves independence of length. In a propagating band the matched termination suppresses the far-end reflection. For a reactive ladder select the continuous passive branch as small losses decrease.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> Take the ratio <span class=\"fl-inline\">H=V_{\\rm out}/V_{\\rm in}</span> using <span class=\"fl-inline\">e^{i\\omega t}</span> phasors and an ideal voltage source. First assume the measuring instrument draws negligible current.</p><p><b>(b)</b> The capacitor impedance is <span class=\"fl-inline\">1/(i\\omega C)</span>. Using the common current in the series divider gives</p><span class=\"fl-display\">H=\\frac1{1+i\\omega RC},\\quad |H|^2=\\frac1{1+(\\omega RC)^2}</span><p><b>(c)</b> At zero frequency the gain is one. Setting <span class=\"fl-inline\">|H|^2=1/2</span> gives <span class=\"fl-inline\">\\omega_c=1/(RC)</span> and <span class=\"fl-inline\">f_c=1/(2\\pi RC)</span>. Half power here refers to a squared voltage ratio under the same measurement conditions.</p><p><b>(d)</b> The shunt admittance becomes <span class=\"fl-inline\">1/R_L+i\\omega C</span>. Thus <span class=\"fl-inline\">H=1/(1+R/R_L+i\\omega RC)</span>. Its DC gain is <span class=\"fl-inline\">R_L/(R+R_L)</span>, and its pole moves to <span class=\"fl-inline\">1/[(R\\parallel R_L)C]</span>. Both return to the unloaded values as <span class=\"fl-inline\">R_L\\to\\infty</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 41,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">e^{i\\omega t}</span> and reference the voltage drops in the direction of the common current. The resistor provides the output, so it supplies the numerator of the divider.</p><p><b>(b)</b> Dividing its impedance by the total gives</p><span class=\"fl-display\">H=\\frac{R}{R+1/(i\\omega C)}=\\frac{i\\omega RC}{1+i\\omega RC}</span><p><b>(c)</b> At low frequency the gain magnitude approaches <span class=\"fl-inline\">\\omega RC</span>, which goes to zero. At high frequency it tends to one. At <span class=\"fl-inline\">\\omega RC=1</span> the magnitude is <span class=\"fl-inline\">1/\\sqrt2</span> and the phase is <span class=\"fl-inline\">+45^\\circ</span>.</p><p><b>(d)</b> The capacitor voltage starts at zero, so the resistor initially takes the whole step. As charge accumulates, <span class=\"fl-inline\">V_R=V_0-V_C</span> and <span class=\"fl-inline\">V_R=RC\\,dV_C/dt</span>. Hence <span class=\"fl-inline\">dV_R/dt=-V_R/(RC)</span> and</p><span class=\"fl-display\">V_R(t)=V_0e^{-t/(RC)},\\quad t\\ge0</span><p>The final voltage across the resistor vanishes, consistent with the zero DC gain.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 42,
  "why": "<p><b>(a)</b> Assume the output instrument draws negligible current. The same current flows through all components and <span class=\"fl-inline\">V_{\\rm out}=IR</span>. Use the <span class=\"fl-inline\">e^{i\\omega t}</span> convention.</p><p><b>(b)</b> The complex voltage ratio is</p><span class=\"fl-display\">H=\\frac{R}{R+i(\\omega L-1/\\omega C)}</span><p>Its magnitude cannot exceed one. It reaches one at <span class=\"fl-inline\">\\omega_0=1/\\sqrt{LC}</span>, where the two reactances cancel.</p><p><b>(c)</b> Half power relative to the peak requires <span class=\"fl-inline\">(\\omega L-1/\\omega C)^2=R^2</span>. The positive roots are</p><span class=\"fl-display\">\\omega_\\pm=\\frac{\\sqrt{R^2+4L/C}\\pm R}{2L}</span><p>Their difference is <span class=\"fl-inline\">R/L</span>. The ideal quality factor is <span class=\"fl-inline\">Q=\\omega_0L/R</span>.</p><p><b>(d)</b> Less resistance means a narrower band. In a real circuit winding and source resistances add to the denominator. If their sum is <span class=\"fl-inline\">r</span>, the peak across the measured resistor becomes <span class=\"fl-inline\">R/(R+r)</span> and the width becomes <span class=\"fl-inline\">(R+r)/L</span>. Decreasing <span class=\"fl-inline\">R</span> alone cannot eliminate this residual width.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 43,
  "why": "<p><b>(a)</b> Use the voltage across the capacitor as output. Choose the input phasor real and positive and use <span class=\"fl-inline\">e^{i\\omega t}</span>. The break occurs at <span class=\"fl-inline\">\\omega RC=1</span>.</p><p><b>(b)</b> The divider gives <span class=\"fl-inline\">H=1/(1+i)</span>. Multiplying numerator and denominator by <span class=\"fl-inline\">1-i</span> gives <span class=\"fl-inline\">H=(1-i)/2</span>. The two components are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">-1/2</span>.</p><p><b>(c)</b> The magnitude is <span class=\"fl-inline\">\\sqrt{(1/2)^2+(1/2)^2}=1/\\sqrt2</span>. The phase is <span class=\"fl-inline\">-45^\\circ</span>, so the output maximum follows the input maximum by <span class=\"fl-inline\">T/8</span>.</p><p><b>(d)</b> With a unity-gain buffer, multiplication of the two gains gives <span class=\"fl-inline\">H^2=-i/2</span> at the original break. The output lags by <span class=\"fl-inline\">90^\\circ</span> and has half the input amplitude. Directly connecting the stages makes the second draw current from the first. In that case, setting <span class=\"fl-inline\">x=i\\omega RC</span> and applying current balance at the intermediate node gives</p><span class=\"fl-display\">H_{\\rm pair}=\\frac1{1+3x+x^2}</span><p>At <span class=\"fl-inline\">x=i</span> this is <span class=\"fl-inline\">-i/3</span>. The phase at this particular frequency agrees, but the amplitude and the overall cutoff differ.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 44,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">n=N_1/N_2</span>. Measure both voltages from dotted to undotted terminals. Take <span class=\"fl-inline\">I_1</span> entering the primary dot and <span class=\"fl-inline\">I_2</span> leaving the secondary dot toward the load.</p><p><b>(b)</b> The coils share the same changing flux, so <span class=\"fl-inline\">V_1=nV_2</span>. Ideal ampere-turn balance gives <span class=\"fl-inline\">I_1=I_2/n</span>. The input and output complex powers are equal with these references. Dividing yields</p><span class=\"fl-display\">Z_{\\rm in}=\\frac{V_1}{I_1}=n^2\\frac{V_2}{I_2}=n^2 Z_L</span><p><b>(c)</b> For <span class=\"fl-inline\">n=2</span> the source sees <span class=\"fl-inline\">4(8\\,\\Omega)=32\\,\\Omega</span>. The secondary has half the primary voltage and twice its current.</p><p><b>(d)</b> At <span class=\"fl-inline\">n=4</span> the input impedance becomes <span class=\"fl-inline\">128\\,\\Omega</span>, four times the previous value. At the same primary voltage, <span class=\"fl-inline\">V_2</span> falls from <span class=\"fl-inline\">V_1/2</span> to <span class=\"fl-inline\">V_1/4</span>. The secondary power falls by four, agreeing with the primary resistance increase.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 45,
  "why": "<p><b>(a)</b> Measure each voltage drop from dot to undotted end. Choose each positive flux linkage to be that created by the winding’s own positive current. Currents entering both dots make the two contributions reinforce.</p><p><b>(b)</b> For example, <span class=\"fl-inline\">\\lambda_1=L_1i_1+Mi_2</span>. Differentiate each flux linkage using the passive voltage convention and time factor <span class=\"fl-inline\">e^{i\\omega t}</span>.</p><span class=\"fl-display\">V_1=i\\omega(L_1 I_1+MI_2)</span><span class=\"fl-display\">V_2=i\\omega(MI_1+L_2I_2)</span><p><b>(c)</b> With <span class=\"fl-inline\">I_2=0</span>, <span class=\"fl-inline\">V_2=i\\omega M I_1</span>. The open winding has a voltage that leads the primary current by <span class=\"fl-inline\">90^\\circ</span> while carrying no current.</p><p><b>(d)</b> Reversing one winding reverses the relative orientation of the fluxes. Both mutual terms change sign, preserving reciprocity. Each self term keeps its sign. At zero coupling, reversing a winding has no effect on the equations.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 45,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">g=V_{\\rm out}/V_{\\rm in}=0.1</span>. The two powers are <span class=\"fl-inline\">V^2/R</span> for the respective rms voltages. Equal resistances give <span class=\"fl-inline\">P_{\\rm out}/P_{\\rm in}=g^2</span>.</p><p><b>(b)</b> The signed power gain in decibels is <span class=\"fl-inline\">10\\log_{10}(g^2)=20\\log_{10}g</span>. The factor two comes from squaring the voltage ratio.</p><p><b>(c)</b> The power ratio is <span class=\"fl-inline\">0.01</span>, so the gain is <span class=\"fl-inline\">-20\\,\\mathrm{dB}</span>. Expressed as the magnitude of the loss, the attenuation is <span class=\"fl-inline\">20\\,\\mathrm{dB}</span>.</p><p><b>(d)</b> The general power ratio is <span class=\"fl-inline\">g^2R_{\\rm in}/R_{\\rm out}</span>. With twice the output resistance it is <span class=\"fl-inline\">0.005</span>, giving approximately <span class=\"fl-inline\">-23.0\\,\\mathrm{dB}</span>. The extra factor of two in power accounts for the additional <span class=\"fl-inline\">3\\,\\mathrm{dB}</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 46,
  "why": "<p><b>(a)</b> The two elements share the measured voltage <span class=\"fl-inline\">V_m</span>. Their currents add, so <span class=\"fl-inline\">Y_p=1/R_p+i\\omega C_p</span> for the <span class=\"fl-inline\">e^{i\\omega t}</span> convention.</p><p><b>(b)</b> The current <span class=\"fl-inline\">Y_pV_m</span> also flows through <span class=\"fl-inline\">R_s</span>. The source voltage is <span class=\"fl-inline\">V_m+R_sY_pV_m</span>, giving</p><span class=\"fl-display\">\\frac{V_m}{V_s}=\\frac{1}{1+R_s/R_p+i\\omega R_s C_p}</span><p><b>(c)</b> At DC this is <span class=\"fl-inline\">R_p/(R_s+R_p)</span>. At high frequency the magnitude falls roughly as <span class=\"fl-inline\">1/(\\omega R_s C_p)</span> and the phase approaches <span class=\"fl-inline\">-90^\\circ</span>. A large input resistance alone cannot prevent this loading.</p><p><b>(d)</b> Put <span class=\"fl-inline\">R_1</span> in parallel with <span class=\"fl-inline\">C_1</span> in the upper arm of the probe divider. Each arm has impedance <span class=\"fl-inline\">R/(1+i\\omega RC)</span>. Equal time constants <span class=\"fl-inline\">R_1 C_1=R_p C_p</span> cancel the frequency factors in the divider ratio. Its output is then <span class=\"fl-inline\">R_p/(R_1+R_p)</span> times its own input. The equivalent series capacitance is smaller, so the source sees less capacitive loading.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 47,
  "why": "<p><b>(a)</b> The travel time is <span class=\"fl-inline\">\\ell/v</span> and the signal period is <span class=\"fl-inline\">1/f</span>. Their ratio <span class=\"fl-inline\">f\\ell/v=\\ell/\\lambda</span> measures how large the path is electrically.</p><p><b>(b)</b> The far-end signal is delayed by <span class=\"fl-inline\">\\ell/v</span>. A traveling sinusoid therefore accumulates a phase lag</p><span class=\"fl-display\">\\Delta\\phi=\\omega \\ell/v=2\\pi\\ell/\\lambda</span><p><b>(c)</b> A quarter wavelength gives a quarter-cycle lag. The two terminal voltage phasors can differ substantially. A transmission line describes electric and magnetic energy distributed along the conductors and allows for returning waves at a mismatch.</p><p><b>(d)</b> At fixed speed, halving either frequency or length reduces the phase lag by half. Starting from <span class=\"fl-inline\">90^\\circ</span> this still leaves <span class=\"fl-inline\">45^\\circ</span>. Compare the measured amplitude and phase at several locations with the accuracy required. A lumped model is reasonable only if the spatial variation is negligible at that accuracy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
