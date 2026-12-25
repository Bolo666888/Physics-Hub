Feynman.add('2-22', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>The inductor law is <span class=\"fl-inline\">v=L\\,di/dt</span>. Differentiating <span class=\"fl-inline\">Ie^{i\\omega t}</span> brings down <span class=\"fl-inline\">i\\omega</span>, so the phasors satisfy <span class=\"fl-inline\">V=i\\omega LI</span>. Dividing by <span class=\"fl-inline\">I</span> gives <span class=\"fl-inline\">Z_L=i\\omega L</span>. Voltage leads current by a quarter cycle.</p>"
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>Charge on the capacitor is <span class=\"fl-inline\">q=Cv</span>. Therefore <span class=\"fl-inline\">I=i\\omega CV</span>. Impedance is voltage divided by current, giving <span class=\"fl-inline\">Z_C=1/(i\\omega C)</span>. The negative imaginary sign means voltage lags current.</p>"
 },
 "MCQ-03": {
  "answer": "C",
  "page": 4,
  "why": "<p>All branches share a voltage <span class=\"fl-inline\">V</span>. Each draws current <span class=\"fl-inline\">I_j=Y_jV</span>. Summing gives <span class=\"fl-inline\">I=(\\sum_jY_j)V</span>, so the equivalent admittance is the sum of the individual complex admittances.</p>"
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>In series, <span class=\"fl-inline\">Z=R+i(\\omega L-1/\\omega C)</span>. At resonance <span class=\"fl-inline\">\\omega L=1/(\\omega C)</span>. The two reactive voltage drops have opposite phases and equal magnitudes. Current and source voltage are then in phase.</p>"
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>As <span class=\"fl-inline\">\\omega</span> approaches zero, <span class=\"fl-inline\">|Z_L|=\\omega L</span> goes to zero and <span class=\"fl-inline\">|Z_C|=1/(\\omega C)</span> grows without bound. This describes steady behavior after transients have died away.</p>"
 },
 "MCQ-06": {
  "answer": "B",
  "page": 5,
  "why": "<p>The same current flows through the source impedance <span class=\"fl-inline\">Z_s</span> and load <span class=\"fl-inline\">Z_L</span>. The source supplies <span class=\"fl-inline\">I=V_s/(Z_s+Z_L)</span>. Its terminals show <span class=\"fl-inline\">V_s-IZ_s</span>, which equals the voltage across the load. The internal drop depends on the load.</p>"
 },
 "MCQ-07": {
  "answer": "B",
  "page": 6,
  "why": "<p>Write <span class=\"fl-inline\">Z_s=R_s+iX_s</span> with <span class=\"fl-inline\">R_s&gt;0</span>. The load power is greatest when <span class=\"fl-inline\">X_L=-X_s</span>, so the total reactance vanishes. The remaining factor <span class=\"fl-inline\">R_L/(R_s+R_L)^2</span> peaks at <span class=\"fl-inline\">R_L=R_s</span>. These conditions give <span class=\"fl-inline\">Z_L=Z_s^*</span>.</p>"
 },
 "MCQ-08": {
  "answer": "A",
  "page": 6,
  "why": "<p>Charge conservation gives <span class=\"fl-inline\">\\sum I_{\\rm in}-\\sum I_{\\rm out}=dQ/dt</span>. A lumped node has negligible unmodeled charge accumulation. The incoming and outgoing currents then balance at every instant.</p>"
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>A sinusoid has two independent components, one proportional to <span class=\"fl-inline\">\\cos\\omega t</span> and one to <span class=\"fl-inline\">\\sin\\omega t</span>. A complex phasor stores both. Balancing complex currents or voltages balances each component separately.</p>"
 },
 "MCQ-10": {
  "answer": "A",
  "page": 7,
  "why": "<p>Write the source’s terminal law as <span class=\"fl-inline\">V=V_{\\rm Th}-IZ_{\\rm Th}</span>, with <span class=\"fl-inline\">I</span> directed toward the load. In an open circuit <span class=\"fl-inline\">I=0</span>, so the measured port voltage is <span class=\"fl-inline\">V_{\\rm Th}</span>.</p>"
 },
 "MCQ-11": {
  "answer": "B",
  "page": 8,
  "why": "<p>To find a linear network’s impedance, set independent sources to zero. An ideal voltage source at zero volts constrains its terminals to equal potential while allowing current. That is the defining behavior of a short.</p>"
 },
 "MCQ-12": {
  "answer": "C",
  "page": 8,
  "why": "<p>A port model reproduces the relation between terminal voltage and current for allowed loads. Different internal networks can have the same relation. For example, equal resistors in parallel share current differently from their single equivalent resistor.</p>"
 },
 "MCQ-13": {
  "answer": "A",
  "page": 9,
  "why": "<p>Let the rms phasors have phases <span class=\"fl-inline\">\\phi_V</span> and <span class=\"fl-inline\">\\phi_I</span>. The conjugate in <span class=\"fl-inline\">S=\\tilde V\\tilde I^*</span> subtracts these phases. Its real part is the average power and its imaginary part is reactive power under the passive sign convention.</p>"
 },
 "MCQ-14": {
  "answer": "C",
  "page": 9,
  "why": "<p>An ideal inductor or capacitor stores energy for part of the cycle and returns it later. Its current is in quadrature with its voltage, so the average of their product over a cycle is zero.</p>"
 },
 "MCQ-15": {
  "answer": "B",
  "page": 10,
  "why": "<p>Average power is <span class=\"fl-inline\">P=V_{\\rm rms}I_{\\rm rms}\\cos\\phi</span>. Dividing by apparent power <span class=\"fl-inline\">V_{\\rm rms}I_{\\rm rms}</span> gives the power factor. The phase angle <span class=\"fl-inline\">\\phi</span> measures how much of the current is in phase with the voltage.</p>"
 },
 "MCQ-16": {
  "answer": "D",
  "page": 10,
  "why": "<p>Call the impedance of the entire ladder <span class=\"fl-inline\">Z</span>. The remainder beyond its first cell has exactly the same construction, so it too has input impedance <span class=\"fl-inline\">Z</span>. Adding the first cell therefore produces an equation of the form <span class=\"fl-inline\">Z=F(Z)</span>.</p>"
 },
 "MCQ-17": {
  "answer": "D",
  "page": 11,
  "why": "<p>A quadratic may offer two algebraic values. A passive input cannot supply steady power, so its real part must be nonnegative. When that test alone is inconclusive, track the solution from a known limit, such as a ladder with small positive losses.</p>"
 },
 "MCQ-18": {
  "answer": "A",
  "page": 11,
  "why": "<p>With the output across the capacitor, the voltage divider gives <span class=\"fl-inline\">H=Z_C/(R+Z_C)</span>. Substitute <span class=\"fl-inline\">Z_C=1/(i\\omega C)</span> and multiply top and bottom by <span class=\"fl-inline\">i\\omega C</span> to obtain <span class=\"fl-inline\">H=1/(1+i\\omega RC)</span>.</p>"
 },
 "MCQ-19": {
  "answer": "A",
  "page": 12,
  "why": "<p>For the normalized RC low-pass response, <span class=\"fl-inline\">|H|^2=1/(1+\\omega^2R^2C^2)</span>. At <span class=\"fl-inline\">\\omega RC=1</span> this is <span class=\"fl-inline\">1/2</span>. Taking the positive square root gives a voltage ratio of <span class=\"fl-inline\">1/\\sqrt2</span>.</p>"
 },
 "MCQ-20": {
  "answer": "B",
  "page": 12,
  "why": "<p>A simple high-pass divider has a series capacitor and a resistor across the output. Slow variations see a large capacitive impedance, so the current through the resistor and the output voltage are both small.</p>"
 },
 "MCQ-21": {
  "answer": "C",
  "page": 13,
  "why": "<p>In a first-order filter the gain varies smoothly. One common reference is where the magnitude falls to <span class=\"fl-inline\">1/\\sqrt2</span> of its passband value. The source, load and chosen reference all matter when quoting a cutoff.</p>"
 },
 "MCQ-22": {
  "answer": "A",
  "page": 14,
  "why": "<p>For equal resistances, power varies as voltage squared. A voltage ratio of <span class=\"fl-inline\">0.1</span> gives a power ratio of <span class=\"fl-inline\">0.01</span>. Hence the level change is <span class=\"fl-inline\">10\\log_{10}(0.01)=-20\\,\\mathrm{dB}</span>. The attenuation magnitude is <span class=\"fl-inline\">20\\,\\mathrm{dB}</span>.</p>"
 },
 "MCQ-23": {
  "answer": "C",
  "page": 14,
  "why": "<p>If <span class=\"fl-inline\">n=N_p/N_s</span>, the primary voltage is <span class=\"fl-inline\">n</span> times the secondary voltage. For currents directed into the primary and out of the secondary, <span class=\"fl-inline\">I_p=I_s/n</span>. Dividing gives <span class=\"fl-inline\">Z_{\\rm in}=n^2 Z_L</span>.</p>"
 },
 "MCQ-24": {
  "answer": "A",
  "page": 15,
  "why": "<p>With the reference arrows held fixed, reversing one winding’s dot changes the sign of the induced voltage due to the other winding. Both mutual terms change sign. The self-inductances depend on each coil’s own flux linkage and stay positive.</p>"
 },
 "MCQ-25": {
  "answer": "D",
  "page": 15,
  "why": "<p>A lumped node is assigned one instantaneous voltage. If the propagation time across the structure is a significant fraction of a period, different locations see different phases. Then the distributed electric and magnetic fields matter.</p>"
 },
 "MCQ-26": {
  "answer": "D",
  "page": 16,
  "why": "<p>The magnitude is <span class=\"fl-inline\">|X_L|=2\\pi f L</span>. Each cycle takes half as long at <span class=\"fl-inline\">2f</span>, so a sinusoidal current of the same amplitude changes twice as fast. The required voltage also doubles.</p>"
 },
 "MCQ-27": {
  "answer": "B",
  "page": 16,
  "why": "<p>At fixed voltage amplitude a capacitor draws twice as much current at twice the frequency. Thus <span class=\"fl-inline\">|Z_C|=1/(2\\pi f C)</span> falls to half its original value.</p>"
 },
 "MCQ-28": {
  "answer": "B",
  "page": 17,
  "why": "<p>A disconnected branch draws zero current at any applied voltage. Its new admittance is zero, so subtract its original complex admittance from the sum. The other branches retain their individual admittances.</p>"
 },
 "MCQ-29": {
  "answer": "C",
  "page": 17,
  "why": "<p>At resonance the total impedance is just <span class=\"fl-inline\">R</span>, so <span class=\"fl-inline\">I_{\\max}=|V|/R</span>. Increasing <span class=\"fl-inline\">R</span> lowers the peak. Doubling <span class=\"fl-inline\">R</span>, for example, halves it while leaving the ideal series resonance frequency unchanged.</p>"
 },
 "MCQ-30": {
  "answer": "B",
  "page": 18,
  "why": "<p>At high frequency the inductor needs a large voltage to change its current rapidly. Meanwhile a small alternating voltage drives a large capacitor current. Thus <span class=\"fl-inline\">|Z_L|\\to\\infty</span> and <span class=\"fl-inline\">|Z_C|\\to0</span> in the ideal model.</p>"
 },
 "MCQ-31": {
  "answer": "A",
  "page": 19,
  "why": "<p>In the open-load limit the current tends to zero. The internal voltage drop <span class=\"fl-inline\">IZ_s</span> disappears, leaving the full open-circuit voltage across the terminals.</p>"
 },
 "MCQ-32": {
  "answer": "C",
  "page": 19,
  "why": "<p>With rms voltage <span class=\"fl-inline\">V_s</span>, the load receives <span class=\"fl-inline\">V_s^2R_L/(R_s+R_L)^2</span>. Both a short and an open receive zero power. The derivative has the sign of <span class=\"fl-inline\">R_s-R_L</span>, so the maximum occurs at equal resistances.</p>"
 },
 "MCQ-33": {
  "answer": "C",
  "page": 20,
  "why": "<p>A single node voltage assumes negligible delay across the junction. If different parts have different phases, charge can accumulate between them. A distributed model enforces local conservation while tracking voltage and current along the structure.</p>"
 },
 "MCQ-34": {
  "answer": "A",
  "page": 20,
  "why": "<p>Yes. Each source can be written as a fixed complex amplitude times the same <span class=\"fl-inline\">e^{i\\omega t}</span>. Its phase is in that amplitude, so all sources can enter the same linear system.</p>"
 },
 "MCQ-35": {
  "answer": "B",
  "page": 21,
  "why": "<p>In the Norton model the current source sits in parallel with the internal impedance. A short across the output makes the port voltage zero. For a finite nonzero shunt impedance all the source current then goes through the short.</p>"
 },
 "MCQ-36": {
  "answer": "D",
  "page": 22,
  "why": "<p>Setting the prescribed current to zero prevents current through that branch at any voltage. An open circuit imposes exactly that constraint. Any separate parallel resistance stays in the circuit.</p>"
 },
 "MCQ-37": {
  "answer": "D",
  "page": 22,
  "why": "<p>The impedance of each inductor or capacitor depends on frequency. A terminal equivalent at one frequency matches the original network there. At another frequency the same network may present a different magnitude and phase.</p>"
 },
 "MCQ-38": {
  "answer": "B",
  "page": 23,
  "why": "<p>Reactive power is <span class=\"fl-inline\">Q=V_{\\rm rms}I_{\\rm rms}\\sin(\\phi_V-\\phi_I)</span>. Equal phases make the sine zero. The circuit can still absorb positive average power because the cosine is then one.</p>"
 },
 "MCQ-39": {
  "answer": "D",
  "page": 23,
  "why": "<p>The reactive part still returns all the energy it stores each cycle. The added resistor converts energy into heat at rate <span class=\"fl-inline\">I_{\\rm rms}^2R</span>, which is positive for any nonzero rms current.</p>"
 },
 "MCQ-40": {
  "answer": "D",
  "page": 24,
  "why": "<p>At fixed real power and rms voltage, <span class=\"fl-inline\">I_{\\rm rms}=P/(V_{\\rm rms}\\cos\\phi)</span>. Increasing the power factor reduces the current needed for the same useful power. The minimum is <span class=\"fl-inline\">P/V_{\\rm rms}</span>.</p>"
 },
 "MCQ-41": {
  "answer": "A",
  "page": 25,
  "why": "<p>The last cell sees the same impedance that another infinite stretch of ladder would present. A wave reaches the termination without seeing an impedance mismatch, so the backward wave is suppressed.</p>"
 },
 "MCQ-42": {
  "answer": "D",
  "page": 25,
  "why": "<p>Start with positive loss and choose the root that absorbs power and gives a decaying response into the ladder. Follow it continuously as loss decreases. This fixes the direction in which a propagating mode carries energy in the limit.</p>"
 },
 "MCQ-43": {
  "answer": "C",
  "page": 26,
  "why": "<p>At low frequency almost no current flows. The voltage drop across <span class=\"fl-inline\">R</span> tends to zero, so nearly the whole input appears across <span class=\"fl-inline\">C</span>. Equivalently, <span class=\"fl-inline\">1/|1+i\\omega RC|</span> approaches one.</p>"
 },
 "MCQ-44": {
  "answer": "C",
  "page": 26,
  "why": "<p>At the break frequency <span class=\"fl-inline\">\\omega RC=1</span>, so <span class=\"fl-inline\">H=1/(1+i)</span>. The denominator has phase <span class=\"fl-inline\">+45^\\circ</span>. Its reciprocal has phase <span class=\"fl-inline\">-45^\\circ</span>, a lag of <span class=\"fl-inline\">45/360=1/8</span> cycle.</p>"
 },
 "MCQ-45": {
  "answer": "A",
  "page": 27,
  "why": "<p>The series capacitor’s impedance tends to zero. The resistor then receives almost the full source voltage. The transfer function <span class=\"fl-inline\">i\\omega RC/(1+i\\omega RC)</span> tends to one.</p>"
 },
 "MCQ-46": {
  "answer": "B",
  "page": 28,
  "why": "<p>A probe capacitance <span class=\"fl-inline\">C_p</span> changes the time constant to <span class=\"fl-inline\">R(C+C_p)</span>. The new cutoff <span class=\"fl-inline\">1/[2\\pi R(C+C_p)]</span> is lower. The phase also changes at a fixed nonzero frequency, even if the probe resistance is very large.</p>"
 },
 "MCQ-47": {
  "answer": "A",
  "page": 28,
  "why": "<p>The ratio is already a power ratio. Use <span class=\"fl-inline\">10\\log_{10}(P_{\\rm out}/P_{\\rm in})</span>. Since <span class=\"fl-inline\">\\log_{10}(0.1)=-1</span>, the change is <span class=\"fl-inline\">-10\\,\\mathrm{dB}</span>. Another squaring would count the voltage-to-power conversion twice.</p>"
 },
 "MCQ-48": {
  "answer": "C",
  "page": 29,
  "why": "<p>The reflected impedance contains the square of the turns ratio. Replacing <span class=\"fl-inline\">n</span> by <span class=\"fl-inline\">2n</span> gives <span class=\"fl-inline\">(2n)^2 Z_L=4n^2 Z_L</span>. The load’s impedance angle stays the same.</p>"
 },
 "MCQ-49": {
  "answer": "A",
  "page": 29,
  "why": "<p>Reversing reference arrows replaces the signed current coordinates by their negatives. It leaves the actual charge motion, induced voltage between fixed terminals and stored magnetic energy unchanged. A prediction that changes under relabeling signals a sign error.</p>"
 },
 "MCQ-50": {
  "answer": "B",
  "page": 30,
  "why": "<p>The phase accumulated along a length <span class=\"fl-inline\">\\ell</span> is <span class=\"fl-inline\">2\\pi\\ell/\\lambda</span>. Halving <span class=\"fl-inline\">\\ell</span> at fixed wavelength halves that phase. The single-voltage description becomes more accurate when the resulting phase differences are small.</p>"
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
  "why": "<p><b>(a)</b> Form the complex divider with the resistor in the numerator.</p><p><b>(b)</b> The transfer function is <i>H=iω RC/(1+iω RC)</i>.</p><p><b>(c)</b> Low frequencies are suppressed and high frequencies approach unit gain.</p><p><b>(d)</b> A step response initially transmits the rapid change and then decays on the product time scale.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 42,
  "why": "<p><b>(a)</b> Relate output to current and identify reactance cancellation.</p><p><b>(b)</b> Divide resistor impedance by total series impedance and inspect magnitude about resonance.</p><p><b>(c)</b> The response peaks near the cancellation frequency; resistance sets damping and bandwidth.</p><p><b>(d)</b> Lower resistance sharpens the ideal peak but increases sensitivity to loss and source impedance.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 43,
  "why": "<p><b>(a)</b> Evaluate the complex denominator rather than only its magnitude.</p><p><b>(b)</b> At <i>ω RC=1</i>, <i>H=1/(1+i)</i>.</p><p><b>(c)</b> Output lags input by one eighth cycle as its magnitude falls by square root of two.</p><p><b>(d)</b> Cascading two identical unloaded sections doubles phase lag but loading can alter both breaks.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 44,
  "why": "<p><b>(a)</b> Use voltage and current ratios together with power conservation.</p><p><b>(b)</b> With <i>n=N<sub>1</sub>/N<sub>2</sub></i>, eliminate secondary variables to obtain <i>Z<sub>in</sub>=n<sup>2</sup>Z<sub>L</sub></i>.</p><p><b>(c)</b> The load impedance is reflected by the square of turns ratio.</p><p><b>(d)</b> Doubling turns ratio multiplies reflected impedance by four while secondary voltage ratio changes by two.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 45,
  "why": "<p><b>(a)</b> Use Faraday induction and the dot convention before assigning mutual signs.</p><p><b>(b)</b> Write <i>V<sub>1</sub>=iω L<sub>1</sub>I<sub>1</sub>± iω MI<sub>2</sub></i> and the reciprocal second equation.</p><p><b>(c)</b> Entering both dotted terminals produces mutual voltages of the same referenced polarity.</p><p><b>(d)</b> Reversing one winding flips both mutual terms but leaves self terms unchanged.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 45,
  "why": "<p><b>(a)</b> Distinguish amplitude ratio from power ratio.</p><p><b>(b)</b> Use twenty times the base-ten logarithm for voltage ratio and ten times it for power ratio.</p><p><b>(c)</b> The voltage attenuation is minus twenty decibels and power ratio is one hundredth.</p><p><b>(d)</b> If input and output resistances differ, voltage ratio alone no longer determines power ratio.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 46,
  "why": "<p><b>(a)</b> Include the instrument impedance as part of the load divider.</p><p><b>(b)</b> Combine probe resistance and capacitance, then calculate terminal voltage from source impedance.</p><p><b>(c)</b> Finite input impedance can reduce amplitude and shift phase, especially at high frequency.</p><p><b>(d)</b> A compensated probe trades attenuation for lower capacitive loading over its calibrated band.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 47,
  "why": "<p><b>(a)</b> Compare propagation time with signal period and identify distributed electric and magnetic storage.</p><p><b>(b)</b> When phase varies significantly along a conductor, one node voltage and one branch current are insufficient.</p><p><b>(c)</b> Transmission-line or full-field analysis replaces ordinary lumped Kirchhoff modeling.</p><p><b>(d)</b> Shortening the structure or lowering frequency can restore the lumped approximation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
