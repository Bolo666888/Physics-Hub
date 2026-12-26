Feynman.add('1-32', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 5,
  "why": "<p>Surround the antenna with a large sphere. The average outward energy flux integrated over that sphere is the radiated power. A resistor drawing the same power at the stated feed current would have value</p><span class=\"fl-display\">R_{\\rm rad}=\\frac{P_{\\rm rad}}{I_{\\rm rms}^2}.</span><p>Feed heating is accounted for separately. Even a perfectly conducting antenna can carry power out to the sphere.</p>",
  "other": {
   "A": "<p>Metal heating is represented by ohmic loss resistance. Radiation resistance remains possible even when conductor heating is negligible.</p>",
   "B": "<p>Reactive energy is stored and returned during a cycle, producing reactance rather than a net real-power resistance.</p>",
   "C": "<p>Radiation resistance is an equivalent terminal quantity, not necessarily a discrete physical component inside the antenna.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 5,
  "why": "<p>The feed current is sinusoidal, so the mean of its square is half the square of the peak. Using the resistance referred to this feed point gives</p><span class=\"fl-display\">P_{\\rm rad}=\\frac{I_0^2}{2}R_{\\rm rad}</span><span class=\"fl-display\">=\\frac{(2.00\\,\\mathrm A)^2}{2}(50.0\\,\\Omega)</span><span class=\"fl-display\">=100\\,\\mathrm W.</span>",
  "other": {
   "B": "<p>This inserts peak current into an rms power formula and therefore doubles the correct average power.</p>",
   "C": "<p>Fifty watts would require rms current <i>1.00 A</i>, whereas the stated peak corresponds to <i>1.414 A</i> rms.</p>",
   "D": "<p>Twenty-five watts loses an additional factor of four and is inconsistent with both peak-to-rms conversion and resistance.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 5,
  "why": "<p>Both resistances carry the same rms current. Divide the radiated power by the total real power accepted at the feed and cancel that common current squared.</p><span class=\"fl-display\">\\eta=\\frac{R_{\\rm rad}}{R_{\\rm rad}+R_{\\rm loss}}</span><span class=\"fl-display\">=\\frac{30}{30+10}=0.75.</span><p>Of every four joules accepted, three go into radiation and one is dissipated.</p>",
  "other": {
   "A": "<p>Twenty-five percent is the loss fraction <i>10/(30+10)</i>, not the fraction delivered to radiation.</p>",
   "B": "<p>One third is <i>R<sub>loss</sub>/R<sub>rad</sub></i>, which is not the efficiency definition in this series model.</p>",
   "C": "<p>Sixty-seven percent would result from dividing <i>R<sub>rad</sub></i> by <i>R<sub>rad</sub>+15</i>, not the stated total.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 5,
  "why": "<p>The voltage across a pure reactance leads or lags the current by a quarter cycle. With rms values the mean power is <span class=\"fl-inline\">VI\\cos\\phi</span>, and <span class=\"fl-inline\">\\cos(\\pm\\pi/2)=0</span>. Energy stored in the field during one part of the cycle is returned later.</p>",
  "other": {
   "A": "<p>Radiation resistance consumes average feed power by transferring it into outward fields, so it is not purely energy-storing.</p>",
   "C": "<p>Ohmic resistance transfers electrical energy into heat and therefore has positive average dissipation.</p>",
   "D": "<p>Dielectric loss is a real energy-conversion channel, not an ideal reversible storage component.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 6,
  "why": "<p>In a vacuum plane wave <span class=\"fl-inline\">B=E/c</span> and the two fields reach their maxima together. Use <span class=\"fl-inline\">\\mu_0\\epsilon_0 c^2=1</span> in the Poynting flux.</p><span class=\"fl-display\">\\langle S\\rangle=\\frac{\\langle E^2\\rangle}{\\mu_0 c}</span><span class=\"fl-display\">=\\epsilon_0 c E_{\\rm rms}^2=\\frac{E_{\\rm rms}^2}{Z_0}.</span><p>The rms field already includes the cycle average.</p>",
  "other": {
   "B": "<p>Dividing by <i>c</i> produces the wrong dimensions and scale for power per area.</p>",
   "C": "<p>Irradiance is quadratic rather than linear in field. The extra coefficient does not repair that error.</p>",
   "D": "<p>Vacuum permittivity belongs in the numerator as <i>cε<sub>0</sub></i>, not inverted.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 6,
  "why": "<p>The circle at polar angle <span class=\"fl-inline\">\\theta</span> has radius <span class=\"fl-inline\">r\\sin\\theta</span>. Multiply its circumference by the meridional arc length <span class=\"fl-inline\">r\\,d\\theta</span> across the band.</p><span class=\"fl-display\">dA=2\\pi r^2\\sin\\theta\\,d\\theta.</span><p>Integrating from pole to pole recovers <span class=\"fl-inline\">4\\pi r^2</span>.</p>",
  "other": {
   "A": "<p>This expression has only one power of radius and omits the band's width <i>r dθ</i>.</p>",
   "B": "<p><i>4π r<sup>2</sup></i> is the whole sphere area; multiplying by <i>dθ</i> does not create equal-area polar bands.</p>",
   "D": "<p>The band vanishes at the poles through <i>sinθ</i>, not <i>cosθ</i>, and azimuth contributes <i>2π</i>.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 6,
  "why": "<p>The dipole pattern weights each unit area by <span class=\"fl-inline\">\\sin^2\\theta</span>. The band at that angle supplies one more factor of <span class=\"fl-inline\">\\sin\\theta</span> through its circumference. The resulting polar integral is</p><span class=\"fl-display\">\\int_0^\\pi\\sin^3\\theta\\,d\\theta</span><span class=\"fl-display\">=\\int_{-1}^{1}(1-u^2)\\,du=\\frac43,</span><p>where <span class=\"fl-inline\">u=\\cos\\theta</span>. The azimuthal integral supplies a separate factor of <span class=\"fl-inline\">2\\pi</span>.</p>",
  "other": {
   "A": "<p>This includes only the spherical area factor and omits the radiation pattern's <i>sin<sup>2</sup>θ</i>.</p>",
   "C": "<p>Dipole radiation is maximal rather than minimal at <i>θ=90°</i>, so <i>cos<sup>2</sup>θ</i> has the wrong pattern.</p>",
   "D": "<p>A fourth sine factor would require one more angular amplitude or area term that is not present.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 6,
  "why": "<p>For a fixed charge in the nonrelativistic regime, the Larmor formula gives <span class=\"fl-inline\">P\\propto a^2</span>. Doubling the acceleration magnitude multiplies the field amplitude by two and the radiated power by <span class=\"fl-inline\">P(2a)/P(a)=(2a)^2/a^2=4</span>.</p>",
  "other": {
   "A": "<p>Field amplitude doubles with acceleration, but power is quadratic in that field and therefore changes more strongly.</p>",
   "B": "<p>A factor of eight would be cubic in acceleration, whereas the Larmor formula contains <i>a<sup>2</sup></i>.</p>",
   "D": "<p>Sixteen would arise if acceleration itself changed by a factor of four.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>For <span class=\"fl-inline\">x=x_0\\cos\\omega t</span> the acceleration is <span class=\"fl-inline\">-\\omega^2 x</span>. The Larmor power is proportional to its square, so</p><span class=\"fl-display\">\\langle P\\rangle\\propto\\frac{\\omega^4 x_0^2}{2}.</span><p>Doubling frequency at fixed displacement multiplies the acceleration amplitude by four and the mean radiated power by sixteen.</p>",
  "other": {
   "A": "<p>Four is the field-amplitude factor because acceleration amplitude scales as <i>ω<sup>2</sup></i>, not the power factor.</p>",
   "C": "<p>This assumes linear frequency dependence and ignores both differentiation and field squaring.</p>",
   "D": "<p>Eight is a cubic dependence and does not match the fourth-power law at fixed displacement amplitude.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 7,
  "why": "<p>Compare the Coulomb energy of two like charges a distance <span class=\"fl-inline\">r</span> apart in the two notations.</p><span class=\"fl-display\">\\frac{e_{\\rm hist}^2}{r}=\\frac{q_e^2}{4\\pi\\epsilon_0 r}.</span><p>Thus <span class=\"fl-inline\">e_{\\rm hist}^2</span> contains the electrostatic constant. Its SI dimensions are energy times length, which also makes the combination <span class=\"fl-inline\">e_{\\rm hist}^2/(m_ec^2)</span> a length.</p>",
  "other": {
   "A": "<p>Multiplication by <i>ε<sub>0</sub></i> has the wrong historical conversion and dimensions.</p>",
   "B": "<p>The abbreviation contains charge squared, not charge, and therefore cannot be this expression.</p>",
   "C": "<p>This reverses the placement of <i>4πε<sub>0</sub></i> and gives a different numerical quantity.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 7,
  "why": "<p>One radian of oscillation takes <span class=\"fl-inline\">1/\\omega</span> seconds. In that time the mean loss is <span class=\"fl-inline\">P_{\\rm loss}/\\omega</span> in energy units. Comparing the stored energy with this loss gives the dimensionless ratio</p><span class=\"fl-display\">Q=\\frac{W}{P_{\\rm loss}/\\omega}.</span><p>At fixed frequency and energy a smaller loss therefore means a larger <span class=\"fl-inline\">Q</span>.</p>",
  "other": {
   "A": "<p>This is <i>1/Q</i>, the fractional energy loss per radian, rather than <i>Q</i>.</p>",
   "B": "<p>The expression has incorrect dimensions and would make larger loss increase quality factor.</p>",
   "C": "<p>Dividing energy by <i>ω P</i> yields time squared rather than a dimensionless quality factor.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 7,
  "why": "<p>For a freely decaying mode the power lost is <span class=\"fl-inline\">-dW/dt</span>. Use <span class=\"fl-inline\">P_{\\rm loss}=\\omega W/Q</span> and integrate the fractional rate from the initial energy <span class=\"fl-inline\">W_0</span>.</p><span class=\"fl-display\">\\int_{W_0}^{W(t)}\\frac{dW'}{W'}=-\\frac{\\omega t}{Q},</span><span class=\"fl-display\">W(t)=W_0e^{-\\omega t/Q}.</span><p>The energy remains positive and falls by the same fraction in each period.</p>",
  "other": {
   "B": "<p><i>Qt/ω</i> does not form the correct dimensionless exponent and predicts faster loss for larger <i>Q</i>.</p>",
   "C": "<p>A linear approximation is valid only for very short time and eventually predicts negative energy.</p>",
   "D": "<p>This gives a rate proportional to <i>Q</i>, reversing the physical meaning of high quality factor.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 7,
  "why": "<p>For a harmonic mode the energy at a turning point is <span class=\"fl-inline\">kA^2/2</span>. Take the square root of the energy ratio to find the amplitude envelope.</p><span class=\"fl-display\">\\frac{A(t)}{A_0}=\\sqrt{\\frac{W(t)}{W_0}}=e^{-t/(2\\tau_W)}.</span><p>The amplitude falls to <span class=\"fl-inline\">1/e</span> when the energy has fallen to <span class=\"fl-inline\">1/e^2</span>, at <span class=\"fl-inline\">t=2\\tau_W</span>.</p>",
  "other": {
   "A": "<p>This would make amplitude decay four times faster in exponent than energy, contrary to <i>W ∝ A<sup>2</sup></i>.</p>",
   "B": "<p>Equal time constants would imply energy and amplitude share the same exponential, which violates their square relationship.</p>",
   "C": "<p>The factor follows from exponent doubling and is exactly two, not <i>√(2)</i>.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 8,
  "why": "<p>Each loss channel drains the same stored energy <span class=\"fl-inline\">W</span>, so <span class=\"fl-inline\">P_j=\\omega W/Q_j</span>. Divide the combined power by <span class=\"fl-inline\">\\omega W</span>.</p><span class=\"fl-display\">\\frac1{Q_{\\rm total}}=\\frac{P_1+P_2}{\\omega W}</span><span class=\"fl-display\">=\\frac1{Q_1}+\\frac1{Q_2}.</span><p>For two equal channels the energy disappears twice as fast and the combined quality factor is halved.</p>",
  "other": {
   "B": "<p>Adding <i>Q</i> values would make another loss mechanism increase lifetime, the opposite physical effect.</p>",
   "C": "<p>A product is dimensionless but has no basis in the sum of decay rates.</p>",
   "D": "<p>An arithmetic mean cannot represent two simultaneous independent loss powers.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 8,
  "why": "<p>Ask what separation gives two elementary charges a Coulomb energy equal in magnitude to the electron rest energy. Solving <span class=\"fl-inline\">q_e^2/(4\\pi\\epsilon_0 r_e)=m_e c^2</span> gives</p><span class=\"fl-display\">r_e=\\frac{q_e^2}{4\\pi\\epsilon_0 m_e c^2}\\simeq2.82\\,\\mathrm{fm}.</span><p>This construction uses a comparison of energies. It makes no measurement of an electron surface.</p>",
  "other": {
   "B": "<p>Classical extended-electron models motivated the name, but modern electron physics does not identify a hard sphere of that radius.</p>",
   "C": "<p>The Bohr radius involves <i>ℏ</i> and is about <i>5.29×10<sup>−11</sup> m</i>, much larger.</p>",
   "D": "<p>The Compton wavelength also involves <i>ℏ</i> and is a distinct quantum length scale.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 8,
  "why": "<p>In <span class=\"fl-inline\">Q=3\\lambda/(4\\pi r_e)</span> the electron length scale is fixed. Forming the ratio cancels it, giving <span class=\"fl-inline\">Q(2\\lambda)/Q(\\lambda)=2</span>. Since the angular frequency also halves, the energy lifetime <span class=\"fl-inline\">Q/\\omega</span> grows by a factor of four.</p>",
  "other": {
   "A": "<p>This reverses the direct proportionality between <i>Q</i> and wavelength in the stated radiation-limited model.</p>",
   "B": "<p>Wavelength appears linearly in the numerator, so it cannot leave <i>Q</i> unchanged.</p>",
   "D": "<p>Quadrupling would require a <i>λ<sup>2</sup></i> dependence, which the formula does not contain.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 8,
  "why": "<p>The exponential energy law reaches <span class=\"fl-inline\">W_0/e</span> when <span class=\"fl-inline\">\\omega t/Q=1</span>. Divide that time by a full period, taking care to convert radians to cycles.</p><span class=\"fl-display\">N=\\frac{Q/\\omega}{2\\pi/\\omega}=\\frac{Q}{2\\pi}.</span><p>For example, when <span class=\"fl-inline\">Q=100</span> it takes nearly sixteen cycles for the energy to fall to <span class=\"fl-inline\">1/e</span> of its starting value.</p>",
  "other": {
   "A": "<p>This multiplies rather than divides by the radians per cycle and overcounts cycles by <i>4π<sup>2</sup></i>.</p>",
   "C": "<p><i>Q</i> measures radians of evolution to the energy decay scale, not cycles directly.</p>",
   "D": "<p>High <i>Q</i> produces many cycles, whereas <i>1/Q</i> becomes smaller.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 9,
  "why": "<p>For a weakly damped isolated resonance the full width at half maximum in power is <span class=\"fl-inline\">\\Delta\\omega\\simeq\\omega/Q</span>. Divide both frequencies by <span class=\"fl-inline\">2\\pi</span> to convert to hertz.</p><span class=\"fl-display\">\\Delta\\nu=\\frac{\\Delta\\omega}{2\\pi}\\simeq\\frac{\\nu}{Q}.</span><p>A line centered at <span class=\"fl-inline\">100\\,\\mathrm{MHz}</span> with <span class=\"fl-inline\">Q=1000</span> would have a width near <span class=\"fl-inline\">100\\,\\mathrm{kHz}</span>.</p>",
  "other": {
   "A": "<p>Multiplying by <i>Q</i> makes a higher-quality resonance broader, contrary to its longer coherence.</p>",
   "B": "<p><i>Q/ν</i> has units of time, not frequency.</p>",
   "D": "<p>This has time units and is not a spectral width.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 9,
  "why": "<p>Emitters with different velocities along the line of sight contribute Doppler shifts of order <span class=\"fl-inline\">\\nu v_\\parallel/c</span>. Collisions can also interrupt the phase of an emitting dipole, shortening the coherent train. Either effect produces a spread of observed frequencies even when the radiative lifetime is fixed.</p>",
  "other": {
   "A": "<p>Vacuum propagation alone does not supply the velocity distribution or collision rate that broadens a gas ensemble.</p>",
   "B": "<p>Removing collisions reduces one broadening channel rather than creating an extra one.</p>",
   "D": "<p>Increasing <i>Q</i> narrows a line and lengthens decay, so it cannot explain added width.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 9,
  "why": "<p>In the weakly damped regime define the energy decay rate <span class=\"fl-inline\">\\Gamma=\\omega_0/Q</span>. The energy lifetime is <span class=\"fl-inline\">1/\\Gamma</span> and the angular frequency width is about <span class=\"fl-inline\">\\Gamma</span>. Doubling the damping therefore halves the lifetime and doubles the width for an isolated line.</p>",
  "other": {
   "A": "<p>Narrow and long-lived behavior corresponds to weaker, not stronger, damping.</p>",
   "B": "<p>Damping is a principal parameter controlling resonance width.</p>",
   "C": "<p>Shorter lifetime implies broader Fourier spectrum, not a narrower line.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 9,
  "why": "<p>For parallel polarizations write the two field phasors as <span class=\"fl-inline\">z_j=A_j e^{i\\phi_j}</span> in units where <span class=\"fl-inline\">I_j=A_j^2</span>. Expanding <span class=\"fl-inline\">|z_1+z_2|^2</span> leaves the two single-source terms and</p><span class=\"fl-display\">2\\operatorname{Re}(z_1z_2^*)=2A_1A_2\\cos(\\phi_1-\\phi_2).</span><p>Shifting one phase by <span class=\"fl-inline\">\\pi</span> reverses the sign of this extra term.</p>",
  "other": {
   "A": "<p>A linear amplitude difference describes only one opposite-phase special case, not the general intensity correction.</p>",
   "B": "<p>Difference of self terms is not the interference term produced by squaring a phasor sum.</p>",
   "D": "<p>This lacks phase dependence and has the wrong coefficient.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 10,
  "why": "<p>For each sampled relative phase <span class=\"fl-inline\">\\delta</span>, the equally likely phase <span class=\"fl-inline\">\\delta+\\pi</span> contributes the opposite cosine. With fixed amplitudes the mean cross term therefore contains the factor</p><span class=\"fl-display\">\\frac1{2\\pi}\\int_0^{2\\pi}\\cos\\delta\\,d\\delta=0.</span><p>The separate intensities survive this average.</p>",
  "other": {
   "A": "<p>A mean cosine of one requires stable zero phase, not uniform sampling.</p>",
   "B": "<p>Negative one requires stable opposition rather than all phases.</p>",
   "C": "<p>Averaging cannot double a normalized cosine bounded between negative and positive one.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 10,
  "why": "<p>Suppose the local cross term varies as <span class=\"fl-inline\">\\cos(2\\pi x/p)</span> across the detector, with fringe spacing <span class=\"fl-inline\">p</span>. Each bright half-period contributes as much excess signal as the next dark half-period removes. Uniform collection across a whole number of periods cancels the modulation exactly.</p>",
  "other": {
   "A": "<p>Detector aperture does not alter the vacuum wavelength of the arriving field.</p>",
   "C": "<p>Sources continue radiating; only the detector's spatial resolution changes.</p>",
   "D": "<p>A large aperture does not necessarily rotate polarization, though polarization averaging can be a separate visibility loss.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 10,
  "why": "<p>The relative phase advances at <span class=\"fl-inline\">2\\pi|\\nu_1-\\nu_2|</span> radians per second. Two successive intensity maxima require one full turn, so</p><span class=\"fl-display\">T_b=\\frac{2\\pi}{2\\pi(500\\,\\mathrm{Hz})}</span><span class=\"fl-display\">=0.00200\\,\\mathrm s=2.00\\,\\mathrm{ms}.</span>",
  "other": {
   "A": "<p>Half a second corresponds to a <i>2 Hz</i> difference.</p>",
   "B": "<p>Five hundred seconds is the reciprocal relation reversed by many orders of magnitude.</p>",
   "C": "<p>Five milliseconds corresponds to <i>200 Hz</i>.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 10,
  "why": "<p>For equal intensities <span class=\"fl-inline\">I_0</span> and parallel polarizations the beat signal is <span class=\"fl-inline\">2I_0[1+\\cos(2\\pi\\Delta\\nu\\,t+\\phi)]</span>. A long average removes the oscillating term and leaves <span class=\"fl-inline\">2I_0</span>. In particular, the maxima at <span class=\"fl-inline\">4I_0</span> are balanced by minima at zero.</p>",
  "other": {
   "A": "<p>The self-intensity terms remain positive even when the cross term averages away.</p>",
   "B": "<p>Four times one-source intensity requires stable in-phase fields, not averaging over many relative phases.</p>",
   "D": "<p>Average physical intensity is nonnegative; negative cross terms can reduce but not make the total squared field negative.</p>"
  }
 },
 "MCQ-26": {
  "answer": "C",
  "page": 11,
  "why": "<p>Expand the squared magnitude of the sum of <span class=\"fl-inline\">N</span> phasors. Each of the <span class=\"fl-inline\">N</span> diagonal terms contributes <span class=\"fl-inline\">A^2</span>. For <span class=\"fl-inline\">j\\ne k</span>, independent uniform phases give <span class=\"fl-inline\">\\langle e^{i(\\phi_j-\\phi_k)}\\rangle=0</span>, so only <span class=\"fl-inline\">NA^2</span> remains in the ensemble mean.</p>",
  "other": {
   "A": "<p><i>N<sup>2</sup></i> is the aligned coherent directional scaling, not the random-phase ensemble average.</p>",
   "B": "<p><i>√(N)</i> characterizes typical random resultant amplitude, not intensity.</p>",
   "D": "<p>Adding more independent emitters increases rather than decreases average intensity.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 11,
  "why": "<p>In the specified direction each phasor points the same way and has the same polarization. Add amplitudes first, then square.</p><span class=\"fl-display\">I_N/I_1=|NA|^2/|A|^2=N^2.</span><p>This is a directional enhancement. The intensity pattern can be very different at other angles where the phases fail to align.</p>",
  "other": {
   "B": "<p>Linear <i>N</i> scaling applies when pairwise cross terms average away.</p>",
   "C": "<p><i>√(N)</i> is a random-walk amplitude scale, not coherent intensity.</p>",
   "D": "<p>There is no general one-half factor in the ratio to one-source intensity.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 11,
  "why": "<p>A random phasor sum <span class=\"fl-inline\">Z</span> can point in any direction, giving <span class=\"fl-inline\">\\langle Z\\rangle=0</span>. Its squared length retains the <span class=\"fl-inline\">N</span> self-terms even when the cross terms cancel. Taking the square root gives the rms field scale</p><span class=\"fl-display\">\\sqrt{\\langle|Z|^2\\rangle}=\\sqrt{N}\\,A.</span>",
  "other": {
   "A": "<p><i>NA</i> requires all phases aligned, not random.</p>",
   "C": "<p>The result does not shrink inversely with source number.</p>",
   "D": "<p>The ensemble mean vector may vanish, but individual realizations generally have nonzero resultant.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 11,
  "why": "<p>Two copies of a vacuum signal separated by a path difference <span class=\"fl-inline\">\\Delta L</span> reach a detector with delay <span class=\"fl-inline\">\\Delta L/c</span>. Setting that delay equal to <span class=\"fl-inline\">\\tau_c</span> gives <span class=\"fl-inline\">L_c\\sim c\\tau_c</span>. A coherence time of <span class=\"fl-inline\">1\\,\\mathrm{ns}</span> corresponds to about <span class=\"fl-inline\">0.30\\,\\mathrm m</span>.</p>",
  "other": {
   "A": "<p>Dividing time by speed has units incompatible with length.</p>",
   "C": "<p>Dividing speed by a squared time gives <span class=\"fl-inline\">\\mathrm{m/s^3}</span>. The length sought is the distance traveled in one coherence time.</p>",
   "D": "<p>The product <span class=\"fl-inline\">c\\tau_c</span> already has length units. Taking its square root would leave <span class=\"fl-inline\">\\mathrm{m}^{1/2}</span>.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 11,
  "why": "<p>A detector combines the fields before time or ensemble averaging. In the same polarization its interference contribution is <span class=\"fl-inline\">2\\operatorname{Re}\\langle E_1 E_2^*\\rangle</span>. For independent radiators with uncorrelated uniform phases this term vanishes. Averaging just a few samples can leave a fluctuating residual.</p>",
  "other": {
   "A": "<p>Maxwell's linear equations still require fields from all sources to superpose.</p>",
   "B": "<p>Sources can share polarization and still be independent in temporal phase.</p>",
   "D": "<p>Absolute zero phase is neither required nor meaningful for all times; relative phase stability is what matters.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 12,
  "why": "<p>By definition <span class=\"fl-inline\">P_{\\rm sc}=\\sigma I_{\\rm inc}</span>. Divide the scattered power by the incident irradiance to find the units.</p><span class=\"fl-display\">[\\sigma]=\\frac{\\mathrm W}{\\mathrm{W\\,m^{-2}}}=\\mathrm{m^2}.</span><p>It is the area of incident beam carrying as much power as the particle scatters. Its value can differ from the geometric area.</p>",
  "other": {
   "A": "<p>Watts measure scattered power, the numerator of the cross-section definition.</p>",
   "B": "<p>Inverse area can describe number density per area but not a scattering cross section.</p>",
   "C": "<p>Watts per square metre measure incident irradiance, the denominator.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 12,
  "why": "<p>In sinusoidal motion <span class=\"fl-inline\">x=x_0\\cos\\omega t</span>, differentiation twice gives the acceleration amplitude <span class=\"fl-inline\">a_0=\\omega^2 x_0</span>. The nonrelativistic radiated power is proportional to <span class=\"fl-inline\">\\langle a^2\\rangle=a_0^2/2</span>. A static displacement contributes nothing to this average.</p>",
  "other": {
   "A": "<p>Reversing displacement sign changes phase but does not alone set radiated power.</p>",
   "C": "<p>A static offset has no oscillatory acceleration and therefore does not produce this radiation.</p>",
   "D": "<p>Integration time affects measured averaging but does not generate the scatterer's emitted field.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 12,
  "why": "<p>For a damping force <span class=\"fl-inline\">-m\\gamma\\dot x</span>, the squared response has denominator</p><span class=\"fl-display\">D=(\\omega_0^2-\\omega^2)^2+\\gamma^2\\omega^2.</span><p>At resonance the first term vanishes. A positive <span class=\"fl-inline\">\\gamma</span> leaves <span class=\"fl-inline\">\\gamma^2\\omega_0^2</span>, balancing the drive with loss and giving a finite steady amplitude. An undamped resonant drive would continually add energy.</p>",
  "other": {
   "A": "<p>Damping makes the resonant response finite, not identically zero.</p>",
   "B": "<p>The denominator remains a frequency-response factor; area units come from the prefactor.</p>",
   "C": "<p>The incident drive remains present and supplies scattered energy.</p>"
  }
 },
 "MCQ-34": {
  "answer": "B",
  "page": 12,
  "why": "<p>For a free electron with negligible drag, <span class=\"fl-inline\">ma=q_e E</span>. At fixed incident intensity the acceleration amplitude is independent of frequency, so the radiated power per unit incident intensity is constant. In the classical low-energy limit this gives</p><span class=\"fl-display\">\\sigma_T=\\frac{8\\pi}{3}r_e^2.</span>",
  "other": {
   "A": "<p>A bound oscillator far below resonance gives Rayleigh's fourth-power dependence.</p>",
   "C": "<p>A large droplet requires finite-size scattering, often Mie theory.</p>",
   "D": "<p>Zero damping at exact resonance creates an unphysical divergence rather than a constant Thomson limit.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 13,
  "why": "<p>Far below resonance the displacement amplitude is approximately <span class=\"fl-inline\">|q_e|E_0/(m\\omega_0^2)</span>. It barely changes with frequency at fixed incident field. The radiation depends on acceleration, giving</p><span class=\"fl-display\">\\sigma\\propto\\frac{\\omega^4 x_0^2}{E_0^2}\\propto\\omega^4.</span><p>The two powers of frequency from differentiating twice are squared in the power.</p>",
  "other": {
   "B": "<p>This would predict more scattering at longer wavelength, opposite the Rayleigh trend.</p>",
   "C": "<p>Frequency squared is the acceleration-amplitude dependence before radiated power is squared.</p>",
   "D": "<p>Frequency independence describes the Thomson free-electron limit, not a bound below-resonance oscillator.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 13,
  "why": "<p>Use <span class=\"fl-inline\">\\omega=2\\pi c/\\lambda</span> for vacuum wavelengths. The Rayleigh dependence <span class=\"fl-inline\">\\omega^4</span> puts the longer wavelength in the numerator when the shorter wavelength is on top of the cross-section ratio.</p><span class=\"fl-display\">\\frac{\\sigma_{400}}{\\sigma_{800}}=\\left(\\frac{800}{400}\\right)^4=16.</span>",
  "other": {
   "A": "<p>Two is the wavelength ratio, not its fourth power.</p>",
   "B": "<p>Four squares the wavelength ratio only once.</p>",
   "C": "<p>A factor of eight would follow from three powers of the frequency ratio. Rayleigh scattering requires a fourth factor of two.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 13,
  "why": "<p>Away from the solar disk the observer receives sunlight that air molecules have redirected. For equal incident irradiance a molecule scatters <span class=\"fl-inline\">450\\,\\mathrm{nm}</span> light about <span class=\"fl-inline\">(650/450)^4\\simeq4.35</span> times as strongly as <span class=\"fl-inline\">650\\,\\mathrm{nm}</span> light. This favors blue in the scattered spectrum.</p>",
  "other": {
   "A": "<p>Small dispersion of phase speed does not generate the diffuse blue radiance.</p>",
   "B": "<p>Atmospheric molecules reradiate energy supplied by sunlight; they are not unilluminated blue emitters in this model.</p>",
   "D": "<p>Red light enters and traverses the atmosphere; it is simply scattered less strongly in the elementary regime.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 13,
  "why": "<p>Let <span class=\"fl-inline\">\\mathcal N</span> be the number of molecules per unit area along the path. In the scattering model the fraction remaining in the direct beam is</p><span class=\"fl-display\">T(\\lambda)=e^{-\\mathcal N\\sigma(\\lambda)}.</span><p>Near sunset <span class=\"fl-inline\">\\mathcal N</span> grows. The larger blue cross section then makes the blue transmission fall faster than the red transmission.</p>",
  "other": {
   "B": "<p>Solar surface temperature does not undergo a daily cooling tied to an observer's horizon.</p>",
   "C": "<p>The reddening occurs in the long atmospheric path, not because vacuum changes at sunset.</p>",
   "D": "<p>Photon travel-time differences are far too small and do not explain steady spectral filtering.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 14,
  "why": "<p>For a molecule at <span class=\"fl-inline\">\\mathbf r</span>, the incident and outgoing path phases combine to give a position-dependent phase <span class=\"fl-inline\">(\\mathbf k_i-\\mathbf k_s)\\cdot\\mathbf r</span>. In the exact forward direction for elastic scattering the two wave vectors agree. Contributions from many molecules can then add with a common phase and shift the phase of the incident beam.</p>",
  "other": {
   "B": "<p>Random positions cancel many off-axis cross terms, so all directions are not equivalent.</p>",
   "C": "<p>Exact backscatter is not the direction that builds the transmitted refracted wave.</p>",
   "D": "<p>A dipole does not radiate along its oscillation axis, so that direction cannot be the general coherent refractive contribution.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 14,
  "why": "<p>Off axis the phase difference of a pair contains <span class=\"fl-inline\">(\\mathbf k_i-\\mathbf k_s)\\cdot(\\mathbf r_1-\\mathbf r_2)</span>. Motion and random positions sample many values of this phase in a sufficiently large gas sample. When the detector averages over them, the cross terms wash out and the individual intensities remain.</p>",
  "other": {
   "A": "<p>Molecules remain charged systems; phase statistics, not loss of charge, justify intensity addition.</p>",
   "C": "<p>Incident electric fields accelerate bound charges, which is the origin of scattering.</p>",
   "D": "<p>A perfect crystal has organized positions and coherent diffraction, unlike the stated dilute moving gas.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 14,
  "why": "<p>If a single scatterer supplies field <span class=\"fl-inline\">E_1</span>, then <span class=\"fl-inline\">N</span> equally driven scatterers in phase supply <span class=\"fl-inline\">NE_1</span> in that direction. Squaring gives <span class=\"fl-inline\">N^2 I_1</span>. For two particles this quadruples the signal, provided the particles do not appreciably modify one another’s response.</p>",
  "other": {
   "A": "<p>Linear <i>N</i> is the random-phase intensity sum.</p>",
   "B": "<p><i>√(N)</i> is a typical random field-amplitude scale.</p>",
   "D": "<p>More aligned scatterers do not reduce intensity inversely.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 14,
  "why": "<p>Points separated by <span class=\"fl-inline\">\\mathbf d</span> acquire a relative phase <span class=\"fl-inline\">(\\mathbf k_i-\\mathbf k_s)\\cdot\\mathbf d</span>. A larger droplet can span enough phase for cancellation at some angles. The field driving each dipole also depends on the other dipoles and the surface of the droplet. The common amplitude and phase assumptions can both fail.</p>",
  "other": {
   "B": "<p>Light speed remains finite and nonzero; the approximation fails through phase structure.</p>",
   "C": "<p>Particle growth does not remove elementary charge.</p>",
   "D": "<p>Large particles can both scatter and absorb; scattering does not automatically convert entirely to absorption.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 15,
  "why": "<p>For a droplet of radius <span class=\"fl-inline\">a=5\\,\\mu\\mathrm m</span> illuminated at <span class=\"fl-inline\">\\lambda=0.5\\,\\mu\\mathrm m</span>, the size parameter <span class=\"fl-inline\">2\\pi a/\\lambda</span> is about <span class=\"fl-inline\">63</span>. This is far outside the small-particle limit. Many visible wavelengths scatter efficiently, and repeated scattering can make the illuminated top appear white while less light reaches the underside.</p>",
  "other": {
   "A": "<p>Water molecules contain electrons and interact strongly with electromagnetic fields.</p>",
   "C": "<p>Clouds scatter visible sunlight; their thermal infrared emission is a different phenomenon.</p>",
   "D": "<p>Droplets contain vast numbers of molecules and are much larger, not smaller, than one molecule.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 15,
  "why": "<p>Take the incident beam along <span class=\"fl-inline\">z</span> and look along <span class=\"fl-inline\">x</span>. The incident field drives both <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span> dipoles. A dipole radiates zero power along its own axis, so only the <span class=\"fl-inline\">y</span> dipole contributes to that observer. The ideal signal is linearly polarized perpendicular to the scattering plane.</p>",
  "other": {
   "A": "<p>The viewing geometry suppresses one driven dipole component and therefore selects a polarization.</p>",
   "B": "<p>Ideal dipole scattering of unpolarized light at <i>90°</i> produces linear, not necessarily circular, polarization.</p>",
   "C": "<p>A transverse driven component radiates toward the observer, so intensity is not zero.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 15,
  "why": "<p>The analyzer projects the field onto its axis, giving <span class=\"fl-inline\">E_{\\rm out}=E_{\\rm in}\\cos\\beta</span>. Squaring the amplitude gives</p><span class=\"fl-display\">I=I_{\\max}\\cos^2\\beta.</span><p>At <span class=\"fl-inline\">45^\\circ</span> half the incident intensity passes, and at <span class=\"fl-inline\">90^\\circ</span> the transmitted intensity vanishes.</p>",
  "other": {
   "B": "<p>A single cosine applies to field amplitude, not transmitted intensity.</p>",
   "C": "<p>This product does not yield the correct maximum at aligned axes.</p>",
   "D": "<p>Analyzer response is periodic in angle, not an unbounded quadratic.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 15,
  "why": "<p>In a thin slice <span class=\"fl-inline\">dz</span> the fraction removed from a direct beam by scattering is <span class=\"fl-inline\">n\\sigma\\,dz</span>. Summing optical depth through a uniform sample gives</p><span class=\"fl-display\">\\tau_{\\rm sc}=\\int_0^L n\\sigma\\,dz=n\\sigma L.</span><p>The units cancel as <span class=\"fl-inline\">\\mathrm{m^{-3}\\,m^2\\,m}=1</span>. For scattering alone, the unscattered fraction is <span class=\"fl-inline\">e^{-\\tau_{\\rm sc}}</span>.</p>",
  "other": {
   "A": "<p>This reverses the product and has incorrect dimensions.</p>",
   "B": "<p>Dividing density by area and length does not produce a dimensionless optical depth.</p>",
   "D": "<p>Quantities with different units cannot be added.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 16,
  "why": "<p>Start with <span class=\"fl-inline\">100\\,\\mathrm W</span>. The surviving direct beam accounts for <span class=\"fl-inline\">75\\,\\mathrm W</span> and the detected scattered light for another <span class=\"fl-inline\">20\\,\\mathrm W</span>. The remaining <span class=\"fl-inline\">5\\,\\mathrm W</span> is an upper bound on absorption if collection losses or reflection can also contribute.</p>",
  "other": {
   "B": "<p>This labels known scattered energy as absorbed and violates the measurement.</p>",
   "C": "<p>The integrating detector directly reports a nonzero scattered fraction.</p>",
   "D": "<p>The percentages can satisfy conservation when the residual is assigned and uncertainties are included.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 16,
  "why": "<p>For light with wavelength <span class=\"fl-inline\">\\lambda</span> in the surrounding medium, the phase changes by <span class=\"fl-inline\">k=2\\pi/\\lambda</span> radians per unit length. Across a radius <span class=\"fl-inline\">a</span> the phase scale is <span class=\"fl-inline\">x=ka</span>. The Rayleigh size criterion is <span class=\"fl-inline\">x\\ll1</span>, with internal phase variation also small.</p>",
  "other": {
   "A": "<p>A product of two lengths is dimensional and does not compare them.</p>",
   "B": "<p>Radius divided by speed has units of time.</p>",
   "D": "<p>This expression has units involving inverse speed and cannot classify electromagnetic size.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 16,
  "why": "<p>For a free charge, the field directly sets the acceleration <span class=\"fl-inline\">a=q_e E/m</span>, giving a constant Thomson cross section at low energy. A bound charge far below resonance has nearly fixed displacement per unit field. Its acceleration then supplies a factor <span class=\"fl-inline\">\\omega^2</span> and its Rayleigh cross section a factor <span class=\"fl-inline\">\\omega^4</span>.</p>",
  "other": {
   "B": "<p>This reverses the two physical limits.</p>",
   "C": "<p>Large-droplet scattering is a finite-size boundary problem, and vacuum itself is not a Rayleigh particle.</p>",
   "D": "<p>Resonant atomic scattering is strongly frequency dependent and requires damping and quantum structure.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 16,
  "why": "<p>For a dilute sample illuminated uniformly, each independent particle scatters <span class=\"fl-inline\">I_{\\rm inc}\\sigma</span>. Sum over the illuminated particles and solve for the area per particle.</p><span class=\"fl-display\">\\sigma=\\frac{P_{\\rm sc}}{N I_{\\rm inc}},\\qquad N=nV.</span><p>Without <span class=\"fl-inline\">N</span>, the measurement gives only the combined effective area of the sample.</p>",
  "other": {
   "A": "<p>A subjective color label cannot convert a sample's total cross section into a per-particle value.</p>",
   "C": "<p>Antenna feed current is unrelated to an optical sample's particle number.</p>",
   "D": "<p><i>r<sub>e</sub></i> supplies a classical scale but does not reveal how many molecules contributed or their bound-electron response.</p>"
  }
 },
 "FRQ-01": {
  "page": 22,
  "why": "<p><b>(a)</b> With rms current,</p><span class=\"fl-display\">R_{\\mathrm{rad}}=\\frac{45.0}{(0.750)^2}=80.0\\,\\Omega.</span><p><b>(b)</b> If <i>0.750 A</i> is peak, its rms value is <i>0.750/√(2)</i>. Using the same equivalent resistance,</p><span class=\"fl-display\">P_{\\mathrm{rad}}=\\frac12 (0.750)^2(80.0)=22.5\\,\\mathrm{W}.</span><p><b>(c)</b> Charges driven in the conductor launch fields that carry positive average energy flux to infinity. The generator must replace that energy. At the feed, the in-phase voltage-current component therefore appears as a real resistance even when no appreciable conductor heat is generated.</p><p><b>(d)</b> Total terminal resistance can include conductor skin loss, dielectric loss, ground absorption, cable or matching-network loss, and radiation from unintended structures. A reactive mismatch changes accepted power but is not itself a real resistance; measurement error can also bias inference.</p>",
  "review": "<ul><li><b>3 points:</b> Correct <i>80.0 Ω</i> with rms convention and units.</li><li><b>3 points:</b> Correct peak-to-rms conversion and <i>22.5 W</i>.</li><li><b>3 points:</b> Explains outward field energy and generator work as the real input component.</li><li><b>3 points:</b> States and explains two valid nonradiative or measurement contributions.</li></ul><h4>Acceptable alternatives</h4><p>Part (b) may be solved with <i>I<sub>rms</sub>=0.530 A</i>. An equivalent Poynting-flux or conservation argument is valid for part (c). Ground and structural radiation should be classified explicitly if counted as intended or unintended radiation.</p><h4>Common errors</h4><p>Using peak current directly in <i>I<sub>rms</sub><sup>2</sup>R</i> gives <i>45.0 W</i> again. Calling reactance heat loss confuses stored and dissipated energy. Radiation resistance is not a physical resistor that must become hot.</p>"
 },
 "FRQ-02": {
  "page": 23,
  "why": "<p><b>(a)</b> In the simple series model,</p><span class=\"fl-display\">\\eta=\\frac{48.0}{48.0+12.0}=0.800.</span><p><b>(b)</b> Since <i>I<sub>rms</sub><sup>2</sup>=1.44 A<sup>2</sup></i>,</p><span class=\"fl-display\">P_{\\mathrm{rad}}=1.44(48.0)=69.1\\,\\mathrm{W},</span><span class=\"fl-display\">P_{\\mathrm{heat}}=1.44(12.0)=17.3\\,\\mathrm{W},\\quad  P_{\\mathrm{accepted}}=86.4\\,\\mathrm{W}.</span><p>The two destinations sum to accepted power.</p><p><b>(c)</b> Matching governs how much available generator power reaches the antenna terminals. Efficiency governs what fraction of accepted real power becomes intended radiation. A perfectly matched load can be mostly heat, and a highly efficient radiator can reflect much of the incident line power if mismatched.</p><p><b>(d)</b> Far-field: measure calibrated co- and cross-polarized intensity over solid angle and integrate to obtain radiated power. Terminal: measure accepted power and rms feed current at a defined reference plane, and separately estimate material heat. Agreement should be tested within propagated uncertainties.</p>",
  "review": "<ul><li><b>3 points:</b> Correct efficiency <i>0.800</i>.</li><li><b>3 points:</b> Correct three power values and conservation check.</li><li><b>3 points:</b> Distinguishes matching from accepted-power partition.</li><li><b>3 points:</b> Gives viable angular-field and terminal checks with calibration concepts.</li></ul><h4>Acceptable alternatives</h4><p>A reverberation chamber or comparison-gain method can replace direct angular integration. Calorimetry or validated electromagnetic loss simulation can estimate heat. Values rounded to <i>69.12</i>, <i>17.28</i>, and <i>86.40 W</i> are equivalent.</p><h4>Common errors</h4><p>Dividing loss resistance by total gives the loss fraction, not efficiency. Adding reactance to real-power resistance is wrong at steady average. Measuring forward line power without subtracting reflected power overstates accepted power.</p>"
 },
 "FRQ-03": {
  "page": 24,
  "why": "<p><b>(a)</b> A ring at polar angle <i>θ</i> has circumference <i>2π rsinθ</i> and width <i>r dθ</i>, so</p><span class=\"fl-display\">dA=2\\pi r^2\\sin \\theta \\,d\\theta</span><p><b>(b)</b> Multiply the local flux by the surface area of a thin ring at polar angle <span class=\"fl-inline\">\\theta</span>. The flux is constant around the ring, so summing the rings from pole to pole gives</p><span class=\"fl-display\">P=\\int_0^\\pi\\frac{q^2a^2\\sin^2\\theta }{16\\pi ^2\\epsilon_0 c^3r^2}(2\\pi  r^2\\sin \\theta )\\,d\\theta .</span><p>Two powers of <span class=\"fl-inline\">\\sin\\theta</span> come from the angular radiation pattern. The ring circumference <span class=\"fl-inline\">2\\pi r\\sin\\theta</span> supplies the third. The factors <span class=\"fl-inline\">r^2</span> from area and <span class=\"fl-inline\">r^{-2}</span> from flux cancel.</p><p><b>(c)</b> Since <i>∫<sub>0</sub><sup>π</sup>sin<sup>3</sup>θ dθ=4/3</i>,</p><span class=\"fl-display\">P=\\frac{q^2a^2}{8\\pi \\epsilon_0 c^3}\\frac43=\\frac{q^2a^2}{6\\pi \\epsilon_0 c^3}.</span><p><b>(d)</b> The <i>r<sup>−2</sup></i> flux cancels the <i>r<sup>2</sup></i> area. Limitations include nonrelativistic motion, point or compact source, vacuum propagation, far-zone observation, and classical rather than quantum dynamics. For arbitrary motion, the relativistic angular distribution differs.</p>",
  "review": "<ul><li><b>3 points:</b> Correct band geometry and area.</li><li><b>3 points:</b> Correct integral setup and origin of <i>sin<sup>3</sup>θ</i>.</li><li><b>3 points:</b> Correct <i>4/3</i> integral and SI Larmor formula.</li><li><b>3 points:</b> Explains radius cancellation and names two valid model limits.</li></ul><h4>Acceptable alternatives</h4><p>Using <i>dA=r<sup>2</sup>sinθ dθ dφ</i> and integrating <i>φ</i> separately is equivalent. A substitution <i>u=cosθ</i> may show the integral. Historical notation earns credit only with its SI conversion.</p><h4>Common errors</h4><p>Using equal polar-angle strips as equal area omits <i>sinθ</i>. Leaving an <i>r</i> dependence signals failed cancellation. The formula is not valid for arbitrarily relativistic acceleration.</p>"
 },
 "FRQ-04": {
  "page": 25,
  "why": "<p><b>(a)</b> A proton has charge magnitude <i>q<sub>e</sub></i>. Therefore</p><span class=\"fl-display\">P=\\frac{q_e^2a^2}{6\\pi \\epsilon_0 c^3}\\approx5.14\\times10^{-19}\\,\\mathrm{W}.</span><p>Its mass does not enter when acceleration is already specified.</p><p><b>(b)</b> Flux ratio is</p><span class=\"fl-display\">\\frac{S_{90}}{S_{30}}=\\frac{\\sin^2 90^\\circ}{\\sin^2 30^\\circ}=4.</span><p><b>(c)</b> The band integral is <i>11/12</i>, while the whole integral is <i>4/3</i>. Thus the fraction is</p><span class=\"fl-display\">f=\\frac{11/12}{4/3}=\\frac{11}{16}=0.6875</span><p><b>(d)</b> The field crossing a distant sphere samples retarded acceleration, but electromagnetic energy can also be stored temporarily in near fields and returned. Total energy over a complete acceleration episode or cycle is unambiguous; attributing every far-zone increment to one exact source instant can depend on boundary terms.</p>",
  "review": "<ul><li><b>3 points:</b> Correct Larmor substitution and value near <i>5.1×10<sup>−19</sup> W</i>.</li><li><b>3 points:</b> Correct angular ratio <i>4</i>.</li><li><b>3 points:</b> Correct band fraction <i>11/16</i> with an integral basis.</li><li><b>3 points:</b> Explains retardation and near-field energy-accounting caution.</li></ul><h4>Acceptable alternatives</h4><p>Using <i>c=3.00×10<sup>8</sup> m s<sup>−1</sup></i> and rounded constants is acceptable. A symmetry argument can simplify the band integral. A modern Poynting-theorem boundary-term discussion is welcome.</p><h4>Common errors</h4><p>Inserting proton mass despite specified acceleration confuses force with radiation. Applying <i>sinθ</i> rather than <i>sin<sup>2</sup>θ</i> to flux gives ratio two. The band is not half of total merely because it is centered on broadside.</p>"
 },
 "FRQ-05": {
  "page": 26,
  "why": "<p><b>(a)</b> Differentiate twice. The acceleration reverses sign relative to the displacement, and squaring it gives a factor <span class=\"fl-inline\">\\cos^2\\omega t</span> whose average over a cycle is <span class=\"fl-inline\">1/2</span>.</p><span class=\"fl-display\">a=-\\omega ^2 x_0\\cos \\omega  t,\\quad \\langle a^2\\rangle=\\frac12 \\omega ^4 x_0^2.</span><p>Insert this average into the SI Larmor formula <span class=\"fl-inline\">P=q^2a^2/(6\\pi\\epsilon_0c^3)</span>.</p><span class=\"fl-display\">\\langle P\\rangle=\\frac{q^2\\omega ^4x_0^2}{12\\pi\\epsilon _0c^3}</span><p><b>(b)</b> The frequency enters to the fourth power and the displacement amplitude to the second. Both changes must be included.</p><span class=\"fl-display\">\\frac{P_2}{P_1}=3^4\\left(\\frac12 \\right)^2=\\frac{81}4=20.25.</span><p><b>(c)</b> The historical symbol <span class=\"fl-inline\">e_{\\rm hist}^2</span> includes the Coulomb constant. Substitute <span class=\"fl-inline\">q_e^2/(4\\pi\\epsilon_0)</span>, where <span class=\"fl-inline\">q_e</span> is the electron charge in coulombs.</p><span class=\"fl-display\">P=\\frac2{3c^3}\\frac{q_e^2}{4\\pi \\epsilon_0}a^2=\\frac{q_e^2a^2}{6\\pi \\epsilon_0 c^3}.</span><p><b>(d)</b> An antenna driven at fixed input power generally changes its current distribution, matching and losses as frequency varies. The radiated power is bounded by the accepted power in steady operation. Prescribing the motion fixes the acceleration, while specifying input power leaves the motion to be determined.</p>",
  "review": "<ul><li><b>3 points:</b> Correct acceleration average and harmonic power.</li><li><b>3 points:</b> Correct scaling ratio <i>20.25</i>.</li><li><b>3 points:</b> Correct historical-to-SI conversion.</li><li><b>3 points:</b> Gives at least two concrete reasons fixed-power behavior differs.</li></ul><h4>Acceptable alternatives</h4><p>Students may write average power directly from peak acceleration. A complex-amplitude derivation is acceptable if the real-field one-half factor is handled. Any declared unit system used consistently can earn credit.</p><h4>Common errors</h4><p>Averaging acceleration before squaring gives zero power. The frequency change is fourth power and amplitude change is squared. Treating historical <i>e<sup>2</sup></i> as coulomb squared omits <i>4πε<sub>0</sub></i>.</p>"
 },
 "FRQ-06": {
  "page": 27,
  "why": "<p><b>(a)</b> With slow energy loss, <span class=\"fl-inline\">Q</span> is <span class=\"fl-inline\">2\\pi</span> times the stored energy divided by the loss in one period. Equivalently <span class=\"fl-inline\">1/Q=\\langle P\\rangle/(\\omega_0W)</span>. The common factor <span class=\"fl-inline\">x_0^2</span> cancels.</p><span class=\"fl-display\">\\frac1Q=\\frac{q^2\\omega_0^4 x_0^2}{12\\pi \\epsilon_0 c^3}\\left[\\omega_0\\frac12  m\\omega_0^2 x_0^2\\right]^{-1}=\\frac{q^2\\omega_0}{6\\pi \\epsilon_0 m c^3}.</span><p><b>(b)</b> The classical electron radius packages the ratio of the electromagnetic coupling to the rest energy into a length.</p><span class=\"fl-display\">r_e=\\frac{q_e^2}{4\\pi\\epsilon _0m_ec^2}</span><p>Substituting <span class=\"fl-inline\">q_e^2=4\\pi\\epsilon_0m_ec^2r_e</span> and using <span class=\"fl-inline\">\\omega_0=2\\pi c/\\lambda</span> gives</p><span class=\"fl-display\">\\frac{1}{Q}=\\frac{2r_e\\omega_0}{3c}=\\frac{4\\pi r_e}{3\\lambda},</span><span class=\"fl-display\">Q=\\frac{3\\lambda}{4\\pi r_e}.</span><p><b>(c)</b> Put <span class=\"fl-inline\">\\lambda=5.00\\times10^{-7}\\,\\mathrm m</span> and <span class=\"fl-inline\">r_e=2.818\\times10^{-15}\\,\\mathrm m</span> in the ratio. The two lengths cancel in the units, leaving</p><span class=\"fl-display\">Q=4.24\\times10^7.</span><p><b>(d)</b> The definition gives the length at which the Coulomb energy scale <span class=\"fl-inline\">q_e^2/(4\\pi\\epsilon_0 r_e)</span> equals <span class=\"fl-inline\">m_ec^2</span>. No measurement of a surface or spatial charge boundary enters this definition.</p>",
  "review": "<ul><li><b>3 points:</b> Correct substitution, cancellation, and <i>1/Q</i>.</li><li><b>3 points:</b> Correct <i>r<sub>e</sub></i> definition and wavelength derivation.</li><li><b>3 points:</b> Correct <i>Q≈4.24×10<sup>7</sup></i>.</li><li><b>3 points:</b> Accurate modern interpretation of the classical length scale.</li></ul><h4>Acceptable alternatives</h4><p>Using <i>2.82 fm</i> gives the same result. Algebra may begin with the damping rate. A discussion of scattering scale is a valid addition to part (d).</p><h4>Common errors</h4><p>Using only average kinetic energy halves stored energy and changes <i>Q</i>. Replacing angular frequency by ordinary frequency without <i>2π</i> corrupts the result. The radius name is historical, not geometric evidence.</p>"
 },
 "FRQ-07": {
  "page": 28,
  "why": "<p><b>(a)</b> The cycle-averaged loss obeys <span class=\"fl-inline\">dW/dt=-\\omega_0W/Q</span> for constant <span class=\"fl-inline\">Q</span>. Integrating gives <span class=\"fl-inline\">W(t)=W(0)e^{-t/\\tau_W}</span> with</p><span class=\"fl-display\">\\tau_W=\\frac Q{\\omega_0}=\\frac{4.00\\times10^7}{2.00\\times10^{15}}=2.00\\times10^{-8}\\,\\mathrm{s}.</span><p>Because energy is proportional to squared amplitude, the amplitude envelope has half the decay rate. Its lifetime is <span class=\"fl-inline\">\\tau_A=2\\tau_W=4.00\\times10^{-8}\\,\\mathrm s</span>.</p><p><b>(b)</b> Divide the energy lifetime by the period <span class=\"fl-inline\">2\\pi/\\omega_0</span>. The factors of <span class=\"fl-inline\">\\omega_0</span> cancel.</p><span class=\"fl-display\">N=\\frac Q{2\\pi }=6.37\\times10^6.</span><p><b>(c)</b> Near a narrow resonance the power relative to its peak is approximately <span class=\"fl-inline\">[1+4\\tau_W^2(\\omega-\\omega_0)^2]^{-1}</span>. The two half-power points lie at offsets <span class=\"fl-inline\">\\pm1/(2\\tau_W)</span>. Subtracting them gives the full width</p><span class=\"fl-display\">\\Delta\\omega \\approx\\frac{\\omega_0}Q=5.00\\times10^7\\,\\mathrm{rad/s}.</span><p>Ordinary frequency counts cycles per second, so</p><span class=\"fl-display\">\\Delta\\nu=\\frac{\\Delta\\omega}{2\\pi}\\simeq7.96\\times10^6\\,\\mathrm{Hz}.</span><p><b>(d)</b> A half-width would be half this interval. A half-power point corresponds to an amplitude fraction of <span class=\"fl-inline\">1/\\sqrt2</span>. Doppler shifts, collisions, finite transit time and instrumental resolution can all broaden an observed line beyond the lifetime prediction.</p>",
  "review": "<ul><li><b>3 points:</b> Correct two lifetimes with factor two.</li><li><b>3 points:</b> Correct <i>Q/(2π)</i> and numerical cycles.</li><li><b>3 points:</b> Correct two linewidth scales and units.</li><li><b>3 points:</b> Gives one convention issue and one real-system qualification.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent significant figures are accepted. If a different oscillator convention defines <i>γ</i> as half width, full credit requires an explicit conversion. A wavelength-width estimate can supplement part (c).</p><h4>Common errors</h4><p>Calling <i>Q</i> the number of cycles loses <i>2π</i>. Giving equal energy and amplitude lifetimes loses the square relation. Radians per second and hertz are not numerically identical.</p>"
 },
 "FRQ-08": {
  "page": 29,
  "why": "<p><b>(a)</b> Inverse quality factors add:</p><span class=\"fl-display\">\\frac1{Q_{\\mathrm{tot}}}=\\frac1{6.0\\times10^7}+\\frac1{3.0\\times10^7}+\\frac1{1.2\\times10^8}=5.833\\times10^{-8}.</span><p>Thus <i>Q<sub>tot</sub>=1.71×10<sup>7</sup></i>.</p><p><b>(b)</b> Loss power is proportional to <i>1/Q</i>. The radiative fraction is</p><span class=\"fl-display\">f_{\\mathrm{rad}}=\\frac{1/(6.0\\times10^7)}{5.833\\times10^{-8}}=0.286.</span><p><b>(c)</b> Removing collisions eliminates the largest rate term, increasing total <i>Q</i>, lengthening lifetime, and narrowing the homogeneous line. The new inverse <i>Q</i> would be <i>2.50×10<sup>−8</sup></i>, or <i>Q=4.0×10<sup>7</sup></i>.</p><p><b>(d)</b> Collision broadening interrupts or perturbs each emitter and is homogeneous under an ideal common rate. Doppler broadening arises from a distribution of velocity-dependent center frequencies and is inhomogeneous.</p>",
  "review": "<ul><li><b>3 points:</b> Correct inverse-rate sum and <i>1.71×10<sup>7</sup></i>.</li><li><b>3 points:</b> Correct radiative loss fraction <i>0.286</i>.</li><li><b>3 points:</b> Correct direction of change and new <i>Q</i> after removing collisions.</li><li><b>3 points:</b> Meaningful homogeneous-versus-inhomogeneous distinction.</li></ul><h4>Acceptable alternatives</h4><p>The fraction <i>2/7</i> is exact for the rounded inputs. A Voigt-profile explanation is acceptable. If other-channel terminology differs, rate arithmetic must remain clear.</p><h4>Common errors</h4><p>Adding <i>Q</i> values makes more loss appear beneficial. Radiative fraction is a fraction of rates, not <i>Q<sub>rad</sub>/Q<sub>total</sub></i>. Doppler width does not require collisions.</p>"
 },
 "FRQ-09": {
  "page": 30,
  "why": "<p><b>(a)</b> Calibrate complex voltage and current or accepted power at a defined antenna feed plane. Subtract reflected line power, state peak or rms current, tune or record reactance, and estimate conductor, dielectric, matching, cable, and ground losses. Terminal inference uses <i>R<sub>rad</sub>=P<sub>rad</sub>/I<sub>rms</sub><sup>2</sup></i>, not total resistance blindly.</p><p><b>(b)</b> In a far-field range or chamber, measure both polarization components of irradiance over a sufficiently dense angular grid. Convert samples to power per solid angle, integrate over <i>4π</i>, and correct for unavailable angles or use symmetry only when verified.</p><p><b>(c)</b> Multipath: absorbers, time gating, or range changes. Probe calibration: comparison source and traceable gain. Cable/support radiation: balun, shielding, and current probes. Near-field error: increase range or near-to-far transform. Detector nonlinearity: calibrated attenuation sweep.</p><p><b>(d)</b> Compare integrated far-field <i>P<sub>rad</sub></i> with accepted terminal power minus independently measured heat and other losses. Report residual and propagated uncertainty, including correlated calibration terms; agreement means the residual is statistically consistent with zero, not exactly zero by definition.</p>",
  "review": "<ul><li><b>3 points:</b> Defines feed plane, accepted power, current convention, and loss separation.</li><li><b>3 points:</b> Describes calibrated vector angular integration over solid angle.</li><li><b>3 points:</b> Gives three systematics with matched controls.</li><li><b>3 points:</b> States a numerical closure test and uncertainty treatment.</li></ul><h4>Acceptable alternatives</h4><p>Reverberation-chamber, Wheeler-cap, or validated full-wave methods may supplement one route. Calorimetry is valid for loss. A normalized gain comparison can replace absolute scanning if traceability is maintained.</p><h4>Common errors</h4><p>Forward line power is not accepted power when reflection exists. One E-plane cut is not a full-sphere integration without proven symmetry. Declaring conservation does not eliminate measurement residuals.</p>"
 },
 "FRQ-10": {
  "page": 30,
  "why": "<p><b>(a)</b> The squared resultant is</p><span class=\"fl-display\">A_R^2=4.00^2+3.00^2+2(4.00)(3.00)\\cos \\Delta\\phi=25+24\\cos \\Delta\\phi.</span><p><b>(b)</b> At <i>Δφ=0</i>, maximum is <i>(4+3)<sup>2</sup>=49</i>. At <i>π</i>, minimum is <i>(4-3)<sup>2</sup>=1</i>.</p><p><b>(c)</b> Equality to the self-term sum <i>25</i> requires <i>cosΔφ=0</i>, so</p><span class=\"fl-display\">\\Delta\\phi=\\frac{\\pi }2+m\\pi .</span><p>Within one cycle the phases are <i>π/2</i> and <i>3π/2</i>.</p><p><b>(d)</b> A zero averaged cross term can result from stable quarter-cycle phase or from positive and negative values canceling in time, area, or ensemble. The instantaneous fields still add, and the positive self terms remain.</p>",
  "review": "<ul><li><b>3 points:</b> Correct phasor-square expression.</li><li><b>3 points:</b> Correct extrema <i>49</i> and <i>1</i>.</li><li><b>3 points:</b> Correct phase family for zero cross term.</li><li><b>3 points:</b> Distinguishes field superposition from averaged cross-term loss.</li></ul><h4>Acceptable alternatives</h4><p>Rectangular phasor components or a cosine-law triangle are equivalent. Phase may be given modulo <i>2π</i>. \"Intensity units proportional to amplitude squared\" is sufficient.</p><h4>Common errors</h4><p>Adding separate intensities gives <i>25</i> for all phases and misses extrema. Unequal amplitudes cannot cancel to zero. A zero cross term does not eliminate self intensities.</p>"
 },
 "FRQ-11": {
  "page": 31,
  "why": "<p><b>(a)</b> Center the detector at <i>x<sub>0</sub></i>. Averaging the cosine from <i>x<sub>0</sub>-L/2</i> to <i>x<sub>0</sub>+L/2</i> gives</p><span class=\"fl-display\">\\overline{\\cos}=\\cos \\left(\\frac{2\\pi  x_0}p\\right)\\frac{\\sin (\\pi  L/p)}{\\pi  L/p}.</span><p>Thus the visibility multiplier is <i>F(L)=|sin(π L/p)/(π L/p)|</i>.</p><p><b>(b)</b> For <i>L=p/2</i>,</p><span class=\"fl-display\">F=\\frac{\\sin (\\pi /2)}{\\pi /2}=\\frac2{\\pi }=0.637.</span><p>For <i>L=p</i>, <i>F=sinπ/π=0</i>.</p><p><b>(c)</b> If <i>L&lt;&lt; p</i>, the sinc tends to one and the detector approximates a point. If <i>L&gt;&gt; p</i>, many fringe signs are averaged and the envelope tends toward zero, aside from oscillatory sidelobes.</p><p><b>(d)</b> Repeat the measurement with progressively smaller apertures or image the pattern onto a spatially resolved array. If visibility returns with improved resolution while source settings remain unchanged, aperture averaging rather than source incoherence caused the loss.</p>",
  "review": "<ul><li><b>3 points:</b> Correct integral and sinc modulation factor.</li><li><b>3 points:</b> Correct factors <i>2/π</i> and zero.</li><li><b>3 points:</b> Correct small- and large-aperture limits.</li><li><b>3 points:</b> Proposes a controlled resolution test with a clear inference.</li></ul><h4>Acceptable alternatives</h4><p>A Fourier-transform window derivation is equivalent. A detector array with numerical binning can vary effective aperture after acquisition. Signed sinc is acceptable if visibility uses its magnitude.</p><h4>Common errors</h4><p>Averaging field rather than detector intensity changes the problem. Omitting centering phase loses pattern position. One-period integration exactly removes the cosine only for uniform weighting.</p>"
 },
 "FRQ-12": {
  "page": 32,
  "why": "<p><b>(a)</b> The beat period is</p><span class=\"fl-display\">T_b=\\frac1{250}\\,\\mathrm{s}=4.00\\,\\mathrm{ms}.</span><p><b>(b)</b> A rectangular average multiplies modulation by</p><span class=\"fl-display\">F=\\left|\\frac{\\sin (\\pi \\Delta\\nu T_m)}{\\pi \\Delta\\nu T_m}\\right|.</span><p>For <i>T<sub>m</sub>=2.00 ms</i>, <i>Δν T<sub>m</sub>=0.500</i>, so <i>F=2/π=0.637</i>.</p><p><b>(c)</b> Forty milliseconds spans ten beat periods. The numerator is <i>sin(10π)=0</i>, so an ideal uniform average removes the cross term and reports summed source intensities.</p><p><b>(d)</b> Finite coherence time corresponds to finite spectral width through Fourier correlation, but numerical factors depend on line shape and width definition. Detector integration applies another temporal filter. Observed visibility is set by both source correlation and detector response.</p>",
  "review": "<ul><li><b>3 points:</b> Correct <i>4.00 ms</i> beat period.</li><li><b>3 points:</b> Correct averaging formula and <i>0.637</i>.</li><li><b>3 points:</b> Correct ten-period zero and summed-intensity interpretation.</li><li><b>3 points:</b> Relates time, spectrum, and detector without asserting a universal factor.</li></ul><h4>Acceptable alternatives</h4><p>Angular beat frequency <i>Δω=2πΔν</i> can be used consistently. Real filters may replace the rectangular sinc with their transfer function. A time trace explanation earns credit.</p><h4>Common errors</h4><p>Using <i>1/(2πΔν)</i> as the ordinary beat period loses a convention. Zero cross term does not imply zero intensity. Nonuniform exposure need not give an exact zero at ten periods.</p>"
 },
 "FRQ-13": {
  "page": 33,
  "why": "<p><b>(a)</b> Perfect alignment gives field <i>A<sub>R</sub>=100A</i> and directional intensity <i>A<sub>R</sub><sup>2</sup>=10,000A<sup>2</sup></i>.</p><p><b>(b)</b> Random pair cross terms average to zero, so</p><span class=\"fl-display\">\\langle I\\rangle=100A^2.</span><p>A typical resultant amplitude is of order <i>√(100)A=10A</i>.</p><p><b>(c)</b> Vector phasors point in random directions, so their signed complex ensemble mean can cancel. Intensity squares magnitude before averaging and contains one positive <i>A<sup>2</sup></i> self term per source. Therefore mean intensity remains positive.</p><p><b>(d)</b> The <i>N<sup>2</sup></i> value applies to a direction or mode of phase alignment. Its angular width can shrink, destructive regions occur elsewhere, and total power must respect incident or feed energy and source interactions. Prescribed amplitudes may not remain unchanged when coupling is strong.</p>",
  "review": "<ul><li><b>3 points:</b> Correct coherent amplitude and intensity.</li><li><b>3 points:</b> Correct random mean intensity and typical amplitude.</li><li><b>3 points:</b> Distinguishes mean vector from mean squared magnitude.</li><li><b>3 points:</b> States a valid directional, energy, or coupling qualification.</li></ul><h4>Acceptable alternatives</h4><p>A two-dimensional random-walk or variance derivation is valid. \"Root-mean-square amplitude <i>10A</i>\" is acceptable with ensemble meaning. An aperture narrowing argument is a strong qualification.</p><h4>Common errors</h4><p>Reporting zero random intensity confuses average field with average square. Reporting <i>100A</i> typical random amplitude assumes coherence. Directional <i>N<sup>2</sup></i> does not automatically integrate to <i>N<sup>2</sup></i> total power.</p>"
 },
 "FRQ-14": {
  "page": 34,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">x(t)=\\operatorname{Re}(\\widetilde x e^{i\\omega t})</span> with the same convention for the field. Each time derivative supplies a factor <span class=\"fl-inline\">i\\omega</span>, giving</p><span class=\"fl-display\">m(\\omega_0^2-\\omega ^2+i\\gamma \\omega )\\widetilde x=q\\widetilde E_0,</span><p>Divide by the full complex coefficient so that the phase of the response is retained.</p><span class=\"fl-display\">\\tilde x=\\frac{(q/m)\\widetilde E_0}{\\omega_0 ^2-\\omega ^2+i\\gamma \\omega }</span><p><b>(b)</b> The acceleration phasor is <span class=\"fl-inline\">-\\omega^2\\widetilde x</span>. Its magnitude uses the sum of squares of the two parts of the denominator.</p><span class=\"fl-display\">a_0=\\omega ^2|\\widetilde x|=\\frac{|q|E_0\\omega ^2/m}{\\sqrt{(\\omega_0^2-\\omega ^2)^2+\\gamma ^2\\omega ^2}}.</span><p><b>(c)</b> Compare with the driving force <span class=\"fl-inline\">\\widetilde F=q\\widetilde E_0</span>, so the statements also hold for a negative charge. With weak damping and <span class=\"fl-inline\">\\omega\\ll\\omega_0</span>, the displacement approaches <span class=\"fl-inline\">\\widetilde F/(m\\omega_0^2)</span> in phase with the force, and the acceleration goes to zero as <span class=\"fl-inline\">\\omega^2</span>. At <span class=\"fl-inline\">\\omega=\\omega_0</span>,</p><span class=\"fl-display\">\\widetilde x=\\frac{-i\\widetilde F}{m\\gamma\\omega_0}.</span><p>The displacement lags the force by a quarter cycle and damping limits its amplitude. Far above resonance <span class=\"fl-inline\">\\widetilde x\\simeq-\\widetilde F/(m\\omega^2)</span>, so the acceleration tends to <span class=\"fl-inline\">\\widetilde F/m</span> while the displacement shrinks.</p><p><b>(d)</b> Real atoms have discrete quantum levels, multiple allowed transitions, selection rules, populations, saturation, and quantum radiative damping. An undamped single oscillator also fails near resonance and ignores collisions and environmental shifts.</p>",
  "review": "<ul><li><b>3 points:</b> Correct complex substitution and displacement.</li><li><b>3 points:</b> Correct acceleration magnitude and denominator.</li><li><b>3 points:</b> Meaningful magnitude and phase behavior in three regimes.</li><li><b>3 points:</b> Gives at least two specific classical-model limitations.</li></ul><h4>Acceptable alternatives</h4><p>Using <i>e<sup>−iω t</sup></i> changes the sign of the imaginary term but not magnitude; full credit requires consistency. A phase plot or tangent expression can support part (c).</p><h4>Common errors</h4><p>Omitting <i>ω<sup>2</sup></i> from acceleration loses Rayleigh scaling. Dropping damping at resonance creates divergence. A complex amplitude is not the physical field until its real part is taken.</p>"
 },
 "FRQ-15": {
  "page": 35,
  "why": "<p><b>(a)</b> The frequency fraction is dimensionless. The prefactor <i>r<sub>e</sub><sup>2</sup></i> has area units, so <i>σ<sub>s</sub></i> is area. Operationally, <i>P<sub>scat</sub>=I<sub>inc</sub>σ<sub>s</sub></i>; it is an effective area, not necessarily a geometric target.</p><p><b>(b)</b> For a free electron, <i>ω<sub>0</sub>=0</i>. Neglecting <i>γ</i> in the appropriate low-energy classical regime,</p><span class=\"fl-display\">\\sigma_s=\\frac{8\\pi  r_e^2}3\\frac{\\omega ^4}{\\omega ^4}=\\sigma_T.</span><p><b>(c)</b> If <i>ω&lt;&lt;ω<sub>0</sub></i>, denominator is approximately <i>ω<sub>0</sub><sup>4</sup></i>:</p><span class=\"fl-display\">\\sigma_R\\approx\\sigma_T\\left(\\frac{\\omega }{\\omega_0}\\right)^4\\propto\\lambda ^{-4}.</span><p><b>(d)</b> Near resonance, damping and real transition structure control the finite response; the low-frequency approximation fails. At high photon energy, recoil and relativistic quantum effects require Klein-Nishina or more complete atomic scattering physics rather than Thomson.</p>",
  "review": "<ul><li><b>3 points:</b> Correct unit analysis and operational definition.</li><li><b>3 points:</b> Correct Thomson derivation and domain.</li><li><b>3 points:</b> Correct Rayleigh derivation and wavelength scaling.</li><li><b>3 points:</b> Correct resonance and high-energy limitations.</li></ul><h4>Acceptable alternatives</h4><p>Numerically quoting <i>σ<sub>T</sub>≈6.65×10<sup>−29</sup> m<sup>2</sup></i> is welcome. A polarizability-based Rayleigh derivation is equivalent. Real-molecule qualifications can supplement part (d).</p><h4>Common errors</h4><p>Calling cross section a literal electron area misreads its definition. Setting <i>ω<sub>0</sub>=0</i> but retaining a Rayleigh <i>ω<sup>4</sup></i> result misses cancellation. The undamped resonant denominator cannot be trusted.</p>"
 },
 "FRQ-16": {
  "page": 36,
  "why": "<p><b>(a)</b> The cross section varies inversely with the fourth power of wavelength. Dividing cancels the common proportionality constant and puts the longer wavelength in the numerator.</p><span class=\"fl-display\">\\frac{\\sigma _{450}}{\\sigma _{650}}=\\left(\\frac{650}{450}\\right)^4=4.35</span><p><b>(b)</b> For the same column of scatterers, the optical depth is the column number density times the cross section. Scale the given depth at <span class=\"fl-inline\">600\\,\\mathrm{nm}</span> to <span class=\"fl-inline\">450\\,\\mathrm{nm}</span> using that pair of wavelengths.</p><span class=\"fl-display\">\\tau_{450}=0.0800\\left(\\frac{600}{450}\\right)^4=0.253.</span><p><b>(c)</b> The direct fraction that survives is <span class=\"fl-inline\">T=e^{-\\tau}</span>. Evaluate each wavelength separately before comparing them.</p><span class=\"fl-display\">T_{600}=e^{-0.0800}\\simeq0.923,\\qquad T_{450}\\simeq e^{-0.253}\\simeq0.777.</span><p>About <span class=\"fl-inline\">22.3\\%</span> of the incident <span class=\"fl-inline\">450\\,\\mathrm{nm}</span> light leaves the direct beam, compared with <span class=\"fl-inline\">7.7\\%</span> at <span class=\"fl-inline\">600\\,\\mathrm{nm}</span>.</p><p><b>(d)</b> Perceived sky color also weights the solar spectrum, molecular composition, ozone absorption, eye sensitivity, aerosols, path geometry, and multiple scattering. The ratio compares ideal single-particle cross sections under equal incident spectral irradiance, not human color sensation.</p>",
  "review": "<ul><li><b>3 points:</b> Correct ratio <i>4.35</i>.</li><li><b>3 points:</b> Correct blue optical depth near <i>0.253</i>.</li><li><b>3 points:</b> Correct two transmissions and interpretation.</li><li><b>3 points:</b> Gives at least three relevant perception or atmosphere qualifications.</li></ul><h4>Acceptable alternatives</h4><p>Values <i>0.2528</i>, <i>0.9231</i>, and <i>0.7767</i> are equivalent. A spectral-radiance explanation can replace eye terminology. Mentioning violet specifically is welcome if handled carefully.</p><h4>Common errors</h4><p>Inverting the wavelength ratio predicts weaker blue scattering. Replacing <i>e<sup>−τ</sup></i> with <i>1-τ</i> is only approximate; it is close here but should be labeled. Cross-section ratio is not perceived brightness ratio.</p>"
 },
 "FRQ-17": {
  "page": 37,
  "why": "<p><b>(a)</b> Scattering optical depth is</p><span class=\"fl-display\">\\tau_s=n\\sigma_s L=(5.00\\times10^{21})(2.00\\times10^{-25})(0.200)=2.00\\times10^{-4}.</span><p>Direct transmission from scattering alone is <span class=\"fl-inline\">e^{-\\tau_s}</span><i>=0.999800</i>.</p><p><b>(b)</b> A <i>0.0300%</i> loss is <i>3.00×10<sup>−4</sup></i>. In the weak-loss limit, total optical depth is approximately that fraction. Therefore</p><span class=\"fl-display\">\\tau_a\\approx3.00\\times10^{-4}-2.00\\times10^{-4}=1.00\\times10^{-4}.</span><p><b>(c)</b> Both processes remove photons from the direct detector cone. A transmission meter measures extinction, the sum of scattering and absorption contributions under the simple model.</p><p><b>(d)</b> Use an integrating sphere to collect scattered light over angle while separately measuring direct transmission and reflection. Correct for port loss, sphere wall response, cell blank, detector spectral sensitivity, and incomplete forward collection.</p>",
  "review": "<ul><li><b>3 points:</b> Correct <i>2.00×10<sup>−4</sup></i> and transmission.</li><li><b>3 points:</b> Correct weak-loss absorption estimate <i>1.00×10<sup>−4</sup></i>.</li><li><b>3 points:</b> Explains why direct loss measures extinction.</li><li><b>3 points:</b> Describes an integrating measurement and at least one specific calibration.</li></ul><h4>Acceptable alternatives</h4><p>An exact logarithmic total optical depth from <i>T=0.999700</i> changes only tiny higher-order terms and is valid. Angular goniometry can replace a sphere if integrated carefully.</p><h4>Common errors</h4><p>Optical depth is dimensionless, not a percentage until converted. Assigning all direct loss to absorption ignores measured scattering. A sphere without blank and port calibration is not absolute.</p>"
 },
 "FRQ-18": {
  "page": 37,
  "why": "<p><b>(a)</b> Aligned fields add to <span class=\"fl-inline\">N</span> times the single-molecule amplitude. Thus <span class=\"fl-inline\">I_{\\rm coh}/I_1=N^2=40{,}000</span>. For independent uniform phases, each off-diagonal factor <span class=\"fl-inline\">e^{i(\\phi_j-\\phi_k)}</span> averages to zero. The <span class=\"fl-inline\">N</span> diagonal terms remain, giving <span class=\"fl-inline\">\\langle I\\rangle/I_1=N=200</span>. The ideal directional enhancement over the random average is therefore a factor of <span class=\"fl-inline\">200</span>.</p><p><b>(b)</b> The size parameter is</p><span class=\"fl-display\">x=\\frac{2\\pi  a}{\\lambda }=\\frac{2\\pi (40.0)}{500}=0.503.</span><p><b>(c)</b> A strict Rayleigh approximation requires <i>x&lt;&lt;1</i>. A value near <i>0.5</i> is below one but not clearly much smaller; Rayleigh may give qualitative trends but finite-size corrections can be significant.</p><p><b>(d)</b> Condensation puts many molecules within correlated volumes, strongly increasing scattering. As droplets approach and exceed visible wavelengths, internal phase and boundary effects flatten simple <i>λ<sup>−4</sup></i> selectivity; broad sizes and multiple scattering make clouds bright and nearly white or gray.</p>",
  "review": "<ul><li><b>3 points:</b> Correct <i>40,000</i>, <i>200</i>, and enhancement comparison.</li><li><b>3 points:</b> Correct size parameter <i>0.503</i>.</li><li><b>3 points:</b> Appropriate cautious regime assessment.</li><li><b>3 points:</b> Connects clustering, finite size, color, and multiple scattering.</li></ul><h4>Acceptable alternatives</h4><p>Calling <i>x=0.5</i> \"marginal Rayleigh\" is appropriate. A Mie-theory or structure-factor discussion is valid. Directional versus total-power qualification can supplement part (a).</p><h4>Common errors</h4><p>Using <i>N<sup>2</sup></i> for random phases ignores averaged cross terms. Omitting <i>2π</i> understates size parameter. Rayleigh is an asymptotic limit, not a hard boundary at <i>x=1</i>.</p>"
 },
 "FRQ-19": {
  "page": 38,
  "why": "<p><b>(a)</b> A driven dipole radiates no field along its oscillation axis. At a <i>90°</i> viewing direction, the incident polarization component that drives motion along the observer's line of sight is invisible. The perpendicular driven component radiates toward the observer, selecting a linear polarization.</p><p><b>(b)</b> An ideal analyzer transmits</p><span class=\"fl-display\">I(\\beta )=I_{\\max}\\cos^2\\beta ,</span><p>where <i>β</i> is relative to the selected polarization.</p><p><b>(c)</b> With <i>I<sub>min</sub>=0.20I<sub>max</sub></i>,</p><span class=\"fl-display\">\\mathcal P=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}=\\frac{0.80}{1.20}=0.667.</span><p><b>(d)</b> Multiple scattering, aerosol scattering, background light, finite angular acceptance, and imperfect analyzers can reduce polarization. Test by changing viewing angle, using narrow fields of view, comparing clear and hazy conditions, or rotating a calibrated analyzer through a full cycle.</p>",
  "review": "<ul><li><b>3 points:</b> Correct dipole-null polarization argument.</li><li><b>3 points:</b> Correct analyzer law and angle definition.</li><li><b>3 points:</b> Correct degree <i>0.667</i>.</li><li><b>3 points:</b> Gives two physical causes and one controlled test.</li></ul><h4>Acceptable alternatives</h4><p>A vector projection diagram or Stokes-parameter explanation is equivalent. The minimum-to-maximum ratio may be used directly. Instrument extinction is valid if distinguished from atmospheric physics.</p><h4>Common errors</h4><p>Unpolarized incident light does not imply unpolarized scattered light at every angle. Analyzer field follows cosine, but intensity follows cosine squared. Degree of polarization is not simply <i>1-I<sub>min</sub>/I<sub>max</sub></i>.</p>"
 },
 "FRQ-20": {
  "page": 39,
  "why": "<p><b>(a)</b> Thomson scattering is the classical low-energy free-electron limit with nearly constant cross section. Rayleigh scattering describes bound, off-resonant particles much smaller than wavelength and gives approximate <i>λ<sup>−4</sup></i> scaling. Mie theory treats finite particles, especially spheres, with size comparable to wavelength and structured angular and spectral behavior.</p><p><b>(b)</b> In the forward direction, driven molecular fields retain organized phase with the incident wave and help form the refracted transmitted field. Off axis, random positions and molecular motion vary pair phases, so cross terms often average away and molecular intensities add.</p><p><b>(c)</b> With high Sun, a sideward sightline receives preferentially short-wavelength Rayleigh-scattered light, producing blue sky. Near sunset, direct sunlight traverses a longer atmospheric column; more blue is scattered out, leaving red-orange transmission. Aerosols and multiple scattering modify both.</p><p><b>(d)</b> Measure angular spectral radiance at several wavelengths and solar elevations, plus linear polarization versus viewing angle. Compare clear, hazy, and cloudy conditions and record direct-beam transmission. Rayleigh behavior predicts strong short-wavelength and near-<i>90°</i> polarization; weak color dependence, forward peaks, and depolarization reveal larger particles or multiple scattering.</p>",
  "review": "<ul><li><b>3 points:</b> Correctly distinguishes three regimes and domains.</li><li><b>3 points:</b> Explains forward coherence and off-axis averaging.</li><li><b>3 points:</b> Gives distinct high-Sun side-scatter and sunset transmission geometries.</li><li><b>3 points:</b> Designs wavelength-angle-polarization observations with falsifiable limitations.</li></ul><h4>Acceptable alternatives</h4><p>An optical-depth radiative-transfer framing is valid. Real aerosol absorption, ozone, ground reflection, and cloud microphysics may be added. A lidar or sun-photometer design can earn full credit if it tests the same variables.</p><h4>Common errors</h4><p>Applying Thomson to molecules or Rayleigh to large droplets ignores response and size. Blue sky and red sunset are not the same ray path viewed backward. Polarization provides an independent diagnostic and should not be omitted.</p>"
 }
});
