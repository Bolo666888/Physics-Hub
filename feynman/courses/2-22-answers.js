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
  "why": "<p><b>(a)</b> Use complex series impedance and a fixed current reference.</p><p><b>(b)</b> Write <i>Z=R+1/(iω C)</i> and evaluate its real and imaginary parts before taking magnitude.</p><p><b>(c)</b> At the stated frequency the resistance and capacitive-reactance magnitudes are equal, so current leads source voltage by one eighth cycle.</p><p><b>(d)</b> Doubling frequency reduces capacitive reactance by one half and moves current phase closer to the voltage.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 32,
  "why": "<p><b>(a)</b> Add complex impedances before taking a magnitude.</p><p><b>(b)</b> Use <i>Z=R+i(ω L-1/(ω C))</i> and set the imaginary part to zero.</p><p><b>(c)</b> Resonance occurs at <i>ω<sub>0</sub>=1/√(LC)</i>, where current is limited by resistance.</p><p><b>(d)</b> Added series resistance lowers the peak and broadens the response without shifting the ideal cancellation frequency.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 33,
  "why": "<p><b>(a)</b> Add admittances because branch voltage is common.</p><p><b>(b)</b> Use <i>Y=1/R+iω C</i> and <span class=\"fl-inline\">\\tilde{I}</span><i>=Y</i><span class=\"fl-inline\">\\tilde{V}</span>.</p><p><b>(c)</b> The source current is the vector sum of an in-phase resistive current and a leading capacitive current.</p><p><b>(d)</b> Increasing frequency rotates total current toward the capacitive direction and increases its magnitude.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> Use the complete source-load voltage divider.</p><p><b>(b)</b> Solve <i>I=V<sub>s</sub>/(R<sub>s</sub>+R<sub>L</sub>)</i>, then <i>V<sub>L</sub>=IR<sub>L</sub></i>.</p><p><b>(c)</b> The load voltage is below open-circuit voltage whenever current creates an internal drop.</p><p><b>(d)</b> As load resistance increases, terminal voltage rises but delivered power eventually falls.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> Maximize average load power by canceling total reactance and matching real parts.</p><p><b>(b)</b> Set <i>Z<sub>L</sub>=Z<sub>s</sub><sup>*</sup></i> so the series reactances cancel and differentiate power with respect to load resistance.</p><p><b>(c)</b> The load resistance equals source resistance and load reactance has the opposite sign.</p><p><b>(d)</b> If efficiency rather than available power is the priority, a larger load resistance can be preferable.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> Apply the Thevenin divider twice to the same unknown source parameters.</p><p><b>(b)</b> Write one complex divider equation for each load and solve the simultaneous equations.</p><p><b>(c)</b> The inferred source voltage and impedance predict any third linear load at that frequency.</p><p><b>(d)</b> Repeating at several frequencies produces a source-impedance spectrum rather than one universal number.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> Assign node phasors and write admittance-weighted current balance.</p><p><b>(b)</b> Each branch current is <i>(</i><span class=\"fl-inline\">\\tilde{V}_{j}</span><i>-</i><span class=\"fl-inline\">\\tilde{V}_{k}</span><i>)Y<sub>jk</sub></i>; their sum at an internal node is zero.</p><p><b>(c)</b> The complex linear system determines every magnitude and phase without separate differential equations.</p><p><b>(d)</b> If a branch is removed, its admittance is zero and the corresponding matrix term disappears.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> Open-circuit voltage and a test-source slope determine the terminal affine law.</p><p><b>(b)</b> Use <i>Z<sub>th</sub>=(V<sub>oc</sub>-V)/I</i> with declared current direction.</p><p><b>(c)</b> The resulting Thevenin model reproduces terminal voltage and current for every linear load.</p><p><b>(d)</b> A different frequency generally requires a different equivalent impedance.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> Use the real part of complex power, not the product of magnitudes alone.</p><p><b>(b)</b> Compute <i>P=V<sub>rms</sub>I<sub>rms</sub>cosφ</i>.</p><p><b>(c)</b> Only the in-phase current component transfers net energy to the passive load.</p><p><b>(d)</b> Correcting the phase toward zero reduces source current for fixed real power and voltage.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 39,
  "why": "<p><b>(a)</b> Compare instantaneous power with stored magnetic energy.</p><p><b>(b)</b> Use <i>p=vi=L(di/dt)i=d(Li<sup>2</sup>/2)/dt</i>.</p><p><b>(c)</b> Positive and negative power intervals alternately store and return energy, so the cycle average is zero.</p><p><b>(d)</b> Adding winding resistance makes the average positive while the reversible exchange remains.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Replace the remainder after the first cell by the original input impedance.</p><p><b>(b)</b> Combine the first series impedance with the parallel combination of the shunt and repeated remainder.</p><p><b>(c)</b> A quadratic fixed-point equation results, and passivity plus limits select the physical root.</p><p><b>(d)</b> Terminating a finite ladder in that root suppresses reflections at the input.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>An equivalent sine-reference phasor convention, admittance method, nodal analysis, mesh analysis, or Thevenin-Norton route is acceptable when every sign and phase is transformed consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors are adding impedance magnitudes instead of complex impedances, mixing peak and rms values in a power formula, assigning the wrong sign to capacitor reactance, or silently treating a loaded source as ideal. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> Use the capacitor voltage divider and define cutoff by half power.</p><p><b>(b)</b> From <i>H=1/(1+iω RC)</i>, set <i>|H|<sup>2</sup>=1/2</i>.</p><p><b>(c)</b> The cutoff is <i>ω<sub>c</sub>=1/(RC)</i>, with magnitude reduced by square root of two.</p><p><b>(d)</b> Adding a finite load changes the effective resistance and therefore shifts the observed cutoff.</p>",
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
