Feynman.add('1-48', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>In one second the higher tone gains <span class=\"fl-inline\">260-256=4</span> cycles on the lower. Alignment recurs whenever the relative phase advances by <span class=\"fl-inline\">2\\pi</span>, so</p><span class=\"fl-display\">f_b=|260-256|\\,\\mathrm{Hz}=4\\,\\mathrm{Hz}.</span><p>A quarter second later, the tones have completed 65 and 64 cycles respectively, returning to their initial relative phase.</p>",
  "other": {
   "A": "<p>The signed envelope oscillates at <span class=\"fl-inline\">2\\,\\mathrm{Hz}</span>. Its positive and negative peaks both give loudness maxima.</p>",
   "B": "<p>This is the mean tone frequency, not the beat frequency.</p>",
   "D": "<p>This adds the frequencies and has no role in the slow envelope.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 3,
  "why": "<p>With equal amplitudes, define <span class=\"fl-inline\">\\Delta\\omega=\\omega_1-\\omega_2</span> and <span class=\"fl-inline\">\\bar\\omega=(\\omega_1+\\omega_2)/2</span>. The sum of the two cosines is</p><span class=\"fl-display\">2\\cos(\\Delta\\omega\\,t/2)\\cos(\\bar\\omega t).</span><p>The second factor oscillates rapidly when the frequencies are close. If both input frequencies coincide, this factor keeps their common rate.</p>",
  "other": {
   "B": "<p>This controls intensity recurrence, not the rapid factor.</p>",
   "C": "<p>This is the angular frequency of the signed envelope cosine.</p>",
   "D": "<p>The identity includes one half of the sum, not the full sum.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 3,
  "why": "<p>At a fixed observer, <span class=\"fl-inline\">\\Delta\\phi(t)=\\Delta\\phi_0+(\\omega_1-\\omega_2)t</span>. Equal frequencies leave only the fixed phase difference. For constant amplitudes the squared resultant amplitude is</p><span class=\"fl-display\">R^2=A_1^2+A_2^2+2A_1A_2\\cos\\Delta\\phi_0.</span><p>It can be large or small depending on the phase, but it stays constant in time.</p>",
  "other": {
   "A": "<p>Beats require a changing relative phase from unequal frequencies.</p>",
   "B": "<p>Coherent amplitudes add first and generally produce a cross term.</p>",
   "C": "<p>Complete cancellation occurs only for equal amplitudes in opposition.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>With an initial phase difference of <span class=\"fl-inline\">\\pi</span>, the interference term is proportional to</p><span class=\"fl-display\">\\cos(2\\pi\\Delta f\\,t+\\pi)=-\\cos(2\\pi\\Delta f\\,t).</span><p>The first maximum now occurs half a beat period later. Successive maxima remain <span class=\"fl-inline\">1/|\\Delta f|</span> apart.</p>",
  "other": {
   "A": "<p>Beat rate depends on frequency difference, not starting phase.</p>",
   "C": "<p>The relative phase still drifts and passes repeatedly through alignment.</p>",
   "D": "<p>Starting phase cannot change either component frequency.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 4,
  "why": "<p>The pressure disturbance from two small acoustic waves is <span class=\"fl-inline\">p=p_1+p_2</span>. A detector sensitive to mean square pressure then measures</p><span class=\"fl-display\">\\langle p^2\\rangle=\\langle p_1^2\\rangle+\\langle p_2^2\\rangle+2\\langle p_1p_2\\rangle.</span><p>The last term accounts for interference. Two equal and opposite pressure signals can cancel at a sensor even though each separately gives a reading.</p>",
  "other": {
   "A": "<p>Energies contain cross terms and are not the primitive linear variable.</p>",
   "C": "<p>Decibels are a logarithmic reporting scale, not a wave field.</p>",
   "D": "<p>A beat period is inferred from the sum, not superposed.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 4,
  "why": "<p>Represent the inputs by vectors of lengths <span class=\"fl-inline\">5A</span> and <span class=\"fl-inline\">2A</span>. Their sum is shortest when they point in opposite directions,</p><span class=\"fl-display\">R_{\\min}=|5A-2A|=3A.</span><p>At alignment their sum reaches <span class=\"fl-inline\">7A</span>. The unequal lengths prevent complete cancellation at any angle.</p>",
  "other": {
   "A": "<p>Even directly opposing the two contributions leaves the excess <span class=\"fl-inline\">5A-2A</span>. Only equal magnitudes could give a null.</p>",
   "B": "<p>Adding the two lengths describes a phase difference of zero. To minimize the sum, the arrows must point in opposite directions.</p>",
   "D": "<p>The square root of <span class=\"fl-inline\">25A^2+4A^2</span> applies to a quarter-cycle phase difference. Antiparallel amplitudes give a smaller resultant.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 4,
  "why": "<p>At alignment the two phasors point along one line in the same direction, giving length <span class=\"fl-inline\">A_1+A_2</span>. For a common wave impedance the corresponding intensity is proportional to</p><span class=\"fl-display\">(A_1+A_2)^2=A_1^2+2A_1A_2+A_2^2.</span><p>With equal inputs the peak is four times either individual intensity.</p>",
  "other": {
   "B": "<p>This omits the constructive cross term.</p>",
   "C": "<p>This is a minimum amplitude, not maximum intensity.</p>",
   "D": "<p>This is an amplitude and must be squared for intensity.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 5,
  "why": "<p>Insert the maximum and minimum intensities, proportional to <span class=\"fl-inline\">(A_1+A_2)^2</span> and <span class=\"fl-inline\">(A_1-A_2)^2</span>, into the visibility,</p><span class=\"fl-display\">V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}=\\frac{2A_1A_2}{A_1^2+A_2^2}.</span><p>For <span class=\"fl-inline\">V=1</span> the minimum must vanish, which gives <span class=\"fl-inline\">A_1=A_2</span>. Both must be nonzero for a defined visibility.</p>",
  "other": {
   "A": "<p>With one source absent there is no modulation and visibility is zero.</p>",
   "B": "<p>Frequency difference controls rate, not ideal contrast.</p>",
   "C": "<p>Rapid phase randomness washes out the cross term.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 5,
  "why": "<p>The slowly varying interference term is proportional to <span class=\"fl-inline\">\\cos(\\Delta\\omega t+\\phi_0)</span>. For two distinct frequencies, a full beat period is <span class=\"fl-inline\">T_b=2\\pi/|\\Delta\\omega|</span>, so</p><span class=\"fl-display\">\\int_0^{T_b}\\cos(\\Delta\\omega t+\\phi_0)\\,dt=0.</span><p>Averaging over complete periods leaves the two positive contributions <span class=\"fl-inline\">I_1+I_2</span>, regardless of the starting phase.</p>",
  "other": {
   "B": "<p>Destructive phases alternate with constructive phases. Only the interference term averages to zero, leaving both positive single-wave intensities.</p>",
   "C": "<p>That is the instantaneous aligned maximum.</p>",
   "D": "<p>The difference of the two intensities would cancel equal sources completely. Equal beating sources still produce positive intensity during most of the cycle.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 5,
  "why": "<p>The beat count measures the magnitude of the difference. Solving</p><span class=\"fl-display\">|f-440\\,\\mathrm{Hz}|=3\\,\\mathrm{Hz}</span><p>gives both <span class=\"fl-inline\">437\\,\\mathrm{Hz}</span> and <span class=\"fl-inline\">443\\,\\mathrm{Hz}</span>. A small increase of string frequency would slow the beats for the lower candidate and speed them up for the higher one.</p>",
  "other": {
   "A": "<p>This candidate gives three beats per second, but so does a frequency three hertz below the reference.</p>",
   "B": "<p>This candidate would give slower beats after a slight tightening. No such tuning observation is given.</p>",
   "D": "<p>Halving the reference is unrelated to a three-hertz difference.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 5,
  "why": "<p>View the pair from axes rotating with the first phasor. It stays fixed while the second advances at <span class=\"fl-inline\">\\omega_2-\\omega_1</span>. The sum has maximum length at alignment and minimum length at opposition. Neither phasor needs to change length.</p>",
  "other": {
   "A": "<p>Each source continues oscillating through minima.</p>",
   "C": "<p>The individual amplitudes can remain constant.</p>",
   "D": "<p>Coordinate choice does not create the physical relative phase.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 6,
  "why": "<p>Two frequencies determine a beat rate, but visibility depends on what reaches the detector. Orthogonal polarizations give no interference on a polarization-insensitive square-law detector. Even with matched polarizations and overlapping beams, a slow detector can average the beat away. High contrast also requires comparable amplitudes and phase stability over the observation.</p>",
  "other": {
   "A": "<p>Nearby unequal frequencies do define a difference.</p>",
   "B": "<p>Each frequency supplies a phase rate.</p>",
   "C": "<p>The arithmetic mean is defined regardless of detection.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 6,
  "why": "<p>The slowly varying multiplier ranges from <span class=\"fl-inline\">1-m</span> to <span class=\"fl-inline\">1+m</span> because the message cosine spans <span class=\"fl-inline\">[-1,1]</span>. At these depths the multiplier stays nonnegative, so</p><span class=\"fl-display\">E_{\\max}=A_c(1+m),\\qquad E_{\\min}=A_c(1-m).</span><p>At <span class=\"fl-inline\">m=0</span> both give the unmodulated carrier amplitude. At <span class=\"fl-inline\">m=1</span> the envelope just reaches zero.</p>",
  "other": {
   "A": "<p>The carrier baseline one was omitted.</p>",
   "C": "<p>Envelope amplitude depends linearly on <i>m</i>, not on its square.</p>",
   "D": "<p>Frequencies do not set amplitude extrema this way.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 6,
  "why": "<p>Add the extrema to recover twice the carrier amplitude. Subtract them to recover twice the amplitude variation,</p><span class=\"fl-display\">A_c=\\frac{10+2}{2}\\,\\mathrm V=6\\,\\mathrm V,\\qquad</span><span class=\"fl-display\">mA_c=\\frac{10-2}{2}\\,\\mathrm V=4\\,\\mathrm V.</span><p>The dimensionless modulation index is <span class=\"fl-inline\">m=4/6=2/3</span>. Substituting into <span class=\"fl-inline\">6(1\\pm m)</span> returns <span class=\"fl-inline\">10</span> and <span class=\"fl-inline\">2</span> volts.</p>",
  "other": {
   "B": "<p>This uses minimum divided by maximum, not modulation depth.</p>",
   "C": "<p>This is half the peak-to-peak difference in volts, not a dimensionless index.</p>",
   "D": "<p>This is the carrier amplitude in volts, not the index.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 6,
  "why": "<p>At a message trough the carrier multiplier reaches <span class=\"fl-inline\">1-m</span>. With <span class=\"fl-inline\">m=1</span> it only touches zero. When <span class=\"fl-inline\">m&gt;1</span> the multiplier becomes negative over a finite interval, shifting the carrier phase by <span class=\"fl-inline\">\\pi</span>. A simple envelope detector follows the absolute value and folds that interval upward.</p>",
  "other": {
   "A": "<p>At zero modulation depth the multiplier stays at one. A flat envelope cannot cross through zero.</p>",
   "B": "<p>In this interval the minimum multiplier <span class=\"fl-inline\">1-m</span> remains positive, so taking its absolute value does not fold the waveform.</p>",
   "D": "<p>Overmodulation is an amplitude-depth condition, not this frequency ratio.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 7,
  "why": "<p>Multiplication by the tone produces sum and difference frequencies. Express the offset in the same units as the carrier, <span class=\"fl-inline\">5.0\\,\\mathrm{kHz}=0.0050\\,\\mathrm{MHz}</span>. The two lines lie at</p><span class=\"fl-display\">f_c\\pm f_m=(2.000\\pm0.005)\\,\\mathrm{MHz}.</span><p>Their midpoint is <span class=\"fl-inline\">2.000\\,\\mathrm{MHz}</span> and the spacing between them is <span class=\"fl-inline\">10.0\\,\\mathrm{kHz}</span>.</p>",
  "other": {
   "A": "<p>These are simple fractions and multiples, not modulation offsets.</p>",
   "B": "<p>The baseband tone is translated around the carrier.</p>",
   "C": "<p>The center line represents the carrier. Multiplication by the tone also produces two shifted lines, one <span class=\"fl-inline\">5\\,\\mathrm{kHz}</span> above and one below it.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 7,
  "why": "<p>Write <span class=\"fl-inline\">\\omega_\\pm=\\omega_c\\pm\\omega_m</span>. The varying part of the amplitude-modulated signal is</p><span class=\"fl-display\">mA_c\\cos(\\omega_mt)\\cos(\\omega_ct)</span><span class=\"fl-display\">=\\frac{mA_c}{2}[\\cos(\\omega_+t)+\\cos(\\omega_-t)].</span><p>Both sidebands therefore have amplitude <span class=\"fl-inline\">mA_c/2</span>. Dividing by the carrier amplitude <span class=\"fl-inline\">A_c</span> gives <span class=\"fl-inline\">m/2</span> per sideband.</p>",
  "other": {
   "A": "<p>Substituting <span class=\"fl-inline\">m=1</span> into the product-to-sum identity gives two sidebands each half as large as the carrier. This choice would give each the full carrier amplitude.</p>",
   "B": "<p>For equal load impedance, each sideband power relative to carrier power is <span class=\"fl-inline\">(m/2)^2</span>. Adding both powers gives <span class=\"fl-inline\">m^2/2</span>, a different quantity from the requested amplitude ratio.</p>",
   "D": "<p>At <span class=\"fl-inline\">t=0</span> the two cosine sidebands of a zero-phase modulation must add to <span class=\"fl-inline\">mA_c</span>. Giving each a coefficient <span class=\"fl-inline\">2mA_c</span> would make their sum four times too large.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 7,
  "why": "<p>The mean power for a sinusoidal voltage of peak amplitude <span class=\"fl-inline\">A</span> across a resistance <span class=\"fl-inline\">R</span> is <span class=\"fl-inline\">A^2/(2R)</span>. The common denominator cancels,</p><span class=\"fl-display\">\\frac{P_{\\rm side}}{P_c}=\\left(\\frac{0.25A_c}{A_c}\\right)^2=0.0625.</span><p>Each sideband carries <span class=\"fl-inline\">6.25\\%</span> of the carrier power. Together the pair carries <span class=\"fl-inline\">12.5\\%</span> of that power.</p>",
  "other": {
   "A": "<p>This treats power as linear in amplitude.</p>",
   "C": "<p>A sideband amplitude ratio of <span class=\"fl-inline\">0.25</span> implies a modulation index of <span class=\"fl-inline\">0.50</span>, a different quantity from the power ratio.</p>",
   "D": "<p>This incorrectly doubles one sideband's power ratio.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 8,
  "why": "<p>Frequencies up to the message limit <span class=\"fl-inline\">B</span> appear on both sides of the carrier. The upper and lower edges are <span class=\"fl-inline\">f_c+B</span> and <span class=\"fl-inline\">f_c-B</span>, so</p><span class=\"fl-display\">\\Delta f=(f_c+B)-(f_c-B)=2B.</span><p>With <span class=\"fl-inline\">B=8\\,\\mathrm{kHz}</span> the ideal channel needs <span class=\"fl-inline\">16\\,\\mathrm{kHz}</span> before allowing any guard interval.</p>",
  "other": {
   "B": "<p>This counts only one side of the carrier.</p>",
   "C": "<p>No halving occurs in occupied baseband offset.</p>",
   "D": "<p>Bandwidth is a span, not the center frequency.</p>"
  }
 },
 "MCQ-20": {
  "answer": "D",
  "page": 8,
  "why": "<p>A varying real message contributes components at nonzero offsets from the carrier. Suppressing all those sidebands leaves only a sinusoid at <span class=\"fl-inline\">f_c</span>. Its envelope is constant, so the receiver has no time-varying message left to recover.</p>",
  "other": {
   "A": "<p>Rejecting sidebands removes rather than amplifies the modulation.</p>",
   "B": "<p>Frequency translation requires mixing, not carrier-only filtering.</p>",
   "C": "<p>A linear filter cannot generate missing components.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 8,
  "why": "<p>A real message has Fourier components related by <span class=\"fl-inline\">M(-f)=M(f)^*</span>. After modulation, offsets <span class=\"fl-inline\">+f</span> and <span class=\"fl-inline\">-f</span> around a positive carrier encode this related pair. Keeping one sideband and using a suitable local reference allows reconstruction. A message spanning <span class=\"fl-inline\">0</span> to <span class=\"fl-inline\">B</span> then needs an ideal width <span class=\"fl-inline\">B</span> instead of <span class=\"fl-inline\">2B</span>.</p>",
  "other": {
   "A": "<p>The carrier need not become zero and this is not the bandwidth reason.</p>",
   "B": "<p>Real messages may be positive or negative deviations.</p>",
   "C": "<p>Reconstruction uses the retained sideband and reference, not noise.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 8,
  "why": "<p>The cosine consists of two rotating factors,</p><span class=\"fl-display\">\\cos(2\\pi f_ct)=\\tfrac12(e^{2\\pi i f_ct}+e^{-2\\pi i f_ct}).</span><p>Multiplying a message by it shifts each Fourier component both ways. For a message spectrum <span class=\"fl-inline\">M(f)</span>, the product has spectrum</p><span class=\"fl-display\">Y(f)=\\tfrac12[M(f-f_c)+M(f+f_c)].</span><p>A single message tone gives a pair of lines around the positive carrier when <span class=\"fl-inline\">0&lt;f_m&lt;f_c</span>.</p>",
  "other": {
   "B": "<p>No general time reversal follows from multiplication by a cosine.</p>",
   "C": "<p>A derivative weights frequency; it does not simply translate a band.</p>",
   "D": "<p>Mixers exchange energy with their drive while obeying conservation.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 9,
  "why": "<p>For a linear time-invariant filter in steady state, the output spectrum is</p><span class=\"fl-display\">Y(f)=H(f)X(f).</span><p>The magnitude of <span class=\"fl-inline\">H</span> sets the gain and its argument sets the phase shift at each frequency. If <span class=\"fl-inline\">X(f)</span> vanishes at a sideband, a finite filter response leaves it zero.</p>",
  "other": {
   "A": "<p>New frequencies require nonlinearity or time variation.</p>",
   "C": "<p>Removing components changes a general waveform and loses information.</p>",
   "D": "<p>This is not a meaningful filter operation.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 9,
  "why": "<p>Track a particular crest by keeping <span class=\"fl-inline\">kx-\\omega t</span> equal to a fixed phase <span class=\"fl-inline\">\\phi_0</span>. Its trajectory and velocity are</p><span class=\"fl-display\">x(t)=\\frac{\\omega t+\\phi_0}{k},\\qquad v_p=\\frac{dx}{dt}=\\frac{\\omega}{k}.</span><p>Advancing by one period moves the crest by one wavelength, so this also equals <span class=\"fl-inline\">f\\lambda</span>.</p>",
  "other": {
   "A": "<p>This has units of inverse speed.</p>",
   "B": "<p>This is inverse group velocity in one dimension.</p>",
   "D": "<p>This has incorrect dimensions for speed.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 9,
  "why": "<p>The sum of two equal-amplitude waves contains the slow factor <span class=\"fl-inline\">\\cos[(\\Delta k\\,x-\\Delta\\omega\\,t)/2]</span>. Along any particular envelope maximum,</p><span class=\"fl-display\">\\Delta k\\,dx-\\Delta\\omega\\,dt=0.</span><p>The common half cancels and the speed with sign is <span class=\"fl-inline\">\\Delta\\omega/\\Delta k</span>. Reversing the component labels changes both signs, leaving this ratio fixed.</p>",
  "other": {
   "B": "<p>This is the reciprocal and has inverse-speed units.</p>",
   "C": "<p>This ratio describes a crest of the fast carrier. A crest of the slow modulation instead keeps the phase difference <span class=\"fl-inline\">\\Delta k\\,x-\\Delta\\omega\\,t</span> fixed.</p>",
   "D": "<p>Multiplying a frequency by a wave number gives inverse length per time. An envelope speed must have length per time units.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 9,
  "why": "<p>Two nearby components have envelope velocity <span class=\"fl-inline\">\\Delta\\omega/\\Delta k</span>. Bring them together at <span class=\"fl-inline\">k_0</span> on a differentiable dispersion curve,</p><span class=\"fl-display\">v_g=\\lim_{\\Delta k\\to0}\\frac{\\omega(k_0+\\Delta k)-\\omega(k_0)}{\\Delta k}</span><span class=\"fl-display\">=\\omega'(k_0).</span><p>For a narrow band this slope sets the translation speed to first order in bandwidth.</p>",
  "other": {
   "A": "<p>When the slope is finite and nonzero, <span class=\"fl-inline\">dk/d\\omega</span> measures travel time per unit length. Its reciprocal is a speed.</p>",
   "B": "<p>The ratio <span class=\"fl-inline\">\\omega/k</span> follows one crest. In a dispersive medium the packet envelope can advance more slowly or more quickly than a crest.</p>",
   "C": "<p>Curvature governs leading packet distortion, not center speed.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 10,
  "why": "<p>A straight line <span class=\"fl-inline\">\\omega=ck</span> through the origin has the same slope from the origin and along its tangent,</p><span class=\"fl-display\">\\frac{\\omega}{k}=c,\\qquad \\frac{d\\omega}{dk}=c.</span><p>Every phase is <span class=\"fl-inline\">k(x-ct)</span>. A superposition on this branch translates unchanged because every component shares the same speed.</p>",
  "other": {
   "A": "<p>For every positive wave number on this branch the frequency is positive. The fixed quantity is the ratio <span class=\"fl-inline\">\\omega/k</span>.</p>",
   "B": "<p>The derivative is finite and equals <i>c</i>.</p>",
   "D": "<p>The relation supports a continuum of wave numbers.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 10,
  "why": "<p>Divide by <span class=\"fl-inline\">k</span> to follow one phase. Differentiate with respect to <span class=\"fl-inline\">k</span> to follow a narrow group,</p><span class=\"fl-display\">v_p=\\frac{ak^2}{k}=ak,\\qquad v_g=2ak.</span><p>For positive <span class=\"fl-inline\">k</span> a crest travels at half the speed of the envelope. Doubling <span class=\"fl-inline\">k</span> doubles both velocities.</p>",
  "other": {
   "A": "<p>This reverses the ratio and derivative.</p>",
   "C": "<p>The dimensions and <i>k</i>-dependence are wrong.</p>",
   "D": "<p>That is angular frequency, not speed.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 10,
  "why": "<p>Square the dispersion law to get <span class=\"fl-inline\">\\omega^2=gk</span>. Differentiating gives <span class=\"fl-inline\">2\\omega v_g=g</span>. Substitute <span class=\"fl-inline\">g=\\omega^2/k</span> to obtain</p><span class=\"fl-display\">v_g=\\frac{g}{2\\omega}=\\frac{\\omega}{2k}=\\frac{v_p}{2}.</span><p>The crests advance through a narrow group in this model.</p>",
  "other": {
   "A": "<p>A square-root dispersion law has a shallower tangent than the line joining the origin to the selected point. The crests move twice as fast as the group.</p>",
   "C": "<p>A square-root curve has a smaller tangent slope than its slope from the origin at every positive <span class=\"fl-inline\">k</span>.</p>",
   "D": "<p>The dispersion curve has a positive slope.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 10,
  "why": "<p>A single nonzero Fourier component oscillates for all time at a fixed receiver. To make the signal turn on and off, components with different frequencies must add during the pulse and largely cancel outside it. Shortening a given pulse shape broadens its frequency spectrum.</p>",
  "other": {
   "A": "<p>They can have any amplitude but extend indefinitely in the idealization.</p>",
   "B": "<p>Frequency is well defined for monochromatic waves.</p>",
   "C": "<p>Group velocity describes packet motion; it does not forbid packets.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 11,
  "why": "<p>The linear term in the expansion of <span class=\"fl-inline\">\\omega(k)</span> around <span class=\"fl-inline\">k_0</span> translates the envelope. The next term makes the group velocity vary,</p><span class=\"fl-display\">v_g(k)\\simeq v_g(k_0)+\\omega''(k_0)(k-k_0).</span><p>Across a bandwidth <span class=\"fl-inline\">\\Delta k</span>, this gives a velocity range of order <span class=\"fl-inline\">|\\omega''|\\Delta k</span>. Over time, different parts of the spectrum can separate appreciably.</p>",
  "other": {
   "B": "<p>A common phase cannot alter shape.</p>",
   "C": "<p>The mean sets carrier behavior, not differential spreading.</p>",
   "D": "<p>Unit convention does not create physical distortion.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 11,
  "why": "<p>With horizontal coordinate <span class=\"fl-inline\">k</span> and vertical coordinate <span class=\"fl-inline\">\\omega</span>, draw a straight line from <span class=\"fl-inline\">(0,0)</span> to the chosen point. Its rise over run is</p><span class=\"fl-display\">\\frac{\\omega-0}{k-0}=\\frac{\\omega}{k}=v_p.</span><p>For example, <span class=\"fl-inline\">(k,\\omega)=(5\\,\\mathrm{m^{-1}},20\\,\\mathrm{s^{-1}})</span> gives <span class=\"fl-inline\">4\\,\\mathrm{m/s}</span> regardless of the local curvature.</p>",
  "other": {
   "A": "<p>The tangent is a local derivative. For <span class=\"fl-inline\">\\omega=ak^2</span> it gives <span class=\"fl-inline\">2ak</span>, twice the phase speed <span class=\"fl-inline\">ak</span>.</p>",
   "B": "<p>A vertical line has undefined slope and no velocity meaning here.</p>",
   "D": "<p>Its slope is zero regardless of the wave.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 11,
  "why": "<p>The envelope velocity for two nearby points is the slope joining them. As their separation shrinks, this line approaches the tangent,</p><span class=\"fl-display\">v_g=\\lim_{\\Delta k\\to0}\\frac{\\Delta\\omega}{\\Delta k}=\\frac{d\\omega}{dk}.</span><p>For <span class=\"fl-inline\">\\omega=ak^2</span> the tangent slope is <span class=\"fl-inline\">2ak</span>, while the slope from the origin is <span class=\"fl-inline\">ak</span>.</p>",
  "other": {
   "A": "<p>The origin-to-point line has slope <span class=\"fl-inline\">\\omega/k</span>. It can match the local slope for a straight branch through the origin, but fails in general.</p>",
   "B": "<p>Interchanging the axes would invert a nonzero slope. An intercept on either graph cannot supply the required change in frequency per change in wave number.</p>",
   "D": "<p>An integral of the curve does not give the local packet speed.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 11,
  "why": "<p>Apply the product rule to <span class=\"fl-inline\">k=n(\\omega)\\omega/c</span>. Both the explicit frequency and the index may vary,</p><span class=\"fl-display\">\\frac{dk}{d\\omega}=\\frac{n+\\omega\\,dn/d\\omega}{c}.</span><p>Where this slope is finite and nonzero, invert it to get</p><span class=\"fl-display\">v_g=\\frac{c}{n+\\omega\\,dn/d\\omega}.</span><p>A constant index gives <span class=\"fl-inline\">v_g=c/n</span>, the same as the phase speed.</p>",
  "other": {
   "B": "<p>That is phase velocity and ignores material dispersion.</p>",
   "C": "<p>This has the wrong dependence even for constant index.</p>",
   "D": "<p>This term alone has incorrect dimensions for the full speed.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 12,
  "why": "<p>The equation <span class=\"fl-inline\">kx-\\omega t=\\mathrm{constant}</span> tracks one crest of an indefinitely repeating wave. A later crest is indistinguishable from an earlier one without a marker. Sending a new message requires changing the wave. Its earliest causal disturbance is constrained by <span class=\"fl-inline\">c</span>, even if the phase speed <span class=\"fl-inline\">\\omega/k</span> exceeds <span class=\"fl-inline\">c</span>.</p>",
  "other": {
   "A": "<p>Relativity also constrains causal electromagnetic signals.</p>",
   "B": "<p>Phase is measurable; its speed has a different interpretation.</p>",
   "C": "<p>Vacuum light speed is an invariant causal constant, not a statistical average.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 12,
  "why": "<p>A narrow packet samples a small range of slopes on the dispersion curve. If attenuation and reshaping are weak, the first-order approximation</p><span class=\"fl-display\">\\omega(k)\\simeq\\omega_0+v_g(k-k_0)</span><p>moves the envelope nearly intact by <span class=\"fl-inline\">v_gt</span>. One can then time its peak between receivers. A strongly reshaped peak can move without tracking the arrival of new information.</p>",
  "other": {
   "A": "<p>Spectral loss and strongly varying slopes can shift the observed peak by reshaping the pulse.</p>",
   "C": "<p>An exact monochromatic wave has no localized message envelope.</p>",
   "D": "<p>A spatial intensity profile at one instant can locate a pulse. Finding its travel time requires a second timing reference, such as the emission time or arrival at another detector.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 12,
  "why": "<p>The phase difference between the two components changes as <span class=\"fl-inline\">\\Delta k\\,x-\\Delta\\omega\\,t</span>. Keeping it fixed gives</p><span class=\"fl-display\">v_{\\rm env}=\\frac{30-20}{7-5}\\,\\mathrm{m/s}=5\\,\\mathrm{m/s}.</span><p>In one second, a five-metre advance supplies the ten radians needed to keep that difference constant.</p>",
  "other": {
   "B": "<p>This uses only the first point's phase-speed ratio.</p>",
   "C": "<p>This is the second component's phase speed.</p>",
   "D": "<p>Over <span class=\"fl-inline\">50\\,\\mathrm m</span> the relative spatial phase changes by <span class=\"fl-inline\">100</span> radians, ten times the phase accumulated in one second.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 12,
  "why": "<p>If <span class=\"fl-inline\">\\omega''(k)=0</span> throughout the band, write <span class=\"fl-inline\">\\omega(k)=a+bk</span> there. Each component then contains</p><span class=\"fl-display\">e^{i(kx-\\omega t)}=e^{-iat}e^{ik(x-bt)}.</span><p>The common phase factor leaves the envelope magnitude unchanged. The whole envelope translates at speed <span class=\"fl-inline\">b</span> without curvature-induced spreading.</p>",
  "other": {
   "A": "<p>The first derivative can be nonzero even when curvature is zero.</p>",
   "B": "<p>A linear dispersion relation can still give a nonzero phase <span class=\"fl-inline\">kx-(a+bk)t</span>. Zero curvature only removes the quadratic phase variation with wave number.</p>",
   "D": "<p>A band can lie on a linear segment.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 13,
  "why": "<p>A finite burst multiplies the carrier by a time window. Its spectrum consists of shifted copies of the window spectrum. For a rectangular burst of duration <span class=\"fl-inline\">T</span>, the first zeros around the carrier are at offsets <span class=\"fl-inline\">\\pm1/T</span>. For <span class=\"fl-inline\">T=1\\,\\mathrm s</span> these are one hertz away. A smoother switch changes the shape of the spectrum but still gives nonzero width.</p>",
  "other": {
   "A": "<p>A finite burst carries finite energy.</p>",
   "B": "<p>It can have a well-defined center despite finite width.</p>",
   "C": "<p>Duration does not determine propagation direction.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 13,
  "why": "<p>Write the time of the <span class=\"fl-inline\">n</span>th maximum as <span class=\"fl-inline\">t_n=t_1+(n-1)T_b</span>. Subtract the first time from the tenth,</p><span class=\"fl-display\">t_{10}-t_1=9T_b.</span><p>If those ten maxima span <span class=\"fl-inline\">3\\,\\mathrm s</span>, the measured beat rate is <span class=\"fl-inline\">9/3=3\\,\\mathrm{Hz}</span>.</p>",
  "other": {
   "A": "<p>This common endpoint error counts maxima rather than gaps.</p>",
   "C": "<p>Label the maxima <span class=\"fl-inline\">1</span> through <span class=\"fl-inline\">10</span>. Starting at the first leaves one interval to the second and only eight more to the tenth.</p>",
   "D": "<p>Count each pair of consecutive maxima once. The minima between them mark phase opposition and do not combine adjacent beat intervals into pairs.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 13,
  "why": "<p>Equal frequencies keep the relative phase fixed at a stationary microphone. Different path lengths add a position-dependent phase difference <span class=\"fl-inline\">k\\Delta r</span>. A path difference change of half a wavelength adds <span class=\"fl-inline\">\\pi</span>, enough to turn a maximum into a minimum. Reflections can therefore produce large changes from one position to another in a steady sound field.</p>",
  "other": {
   "A": "<p>Equal source frequencies give no relative phase drift at a fixed point.</p>",
   "B": "<p>Spatial interference is an application of superposition.</p>",
   "D": "<p>The detector samples the field; it need not generate the variation.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 14,
  "why": "<p>Shift each tone above and below <span class=\"fl-inline\">100\\,\\mathrm{kHz}</span>. The first produces <span class=\"fl-inline\">100\\pm1</span>, giving <span class=\"fl-inline\">99</span> and <span class=\"fl-inline\">101</span> kilohertz. The second produces <span class=\"fl-inline\">100\\pm3</span>, giving <span class=\"fl-inline\">97</span> and <span class=\"fl-inline\">103</span> kilohertz. Each pair is centered on the same carrier. A transmitted carrier adds a center line separate from these four sidebands.</p>",
  "other": {
   "A": "<p>The message tones are translated in the modulated radio spectrum.</p>",
   "B": "<p>These lines are offset by <span class=\"fl-inline\">2</span> and <span class=\"fl-inline\">4\\,\\mathrm{kHz}</span>. Linear amplitude modulation uses each input tone directly, without adding or subtracting the two tones first.</p>",
   "C": "<p>A carrier alone has constant amplitude. The variation due to the two message tones generates an upper and a lower sideband for each.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 14,
  "why": "<p>A free-particle amplitude can be written as <span class=\"fl-inline\">\\psi=Ae^{i(px-Et)/\\hbar}</span>. Matching coefficients with the phase <span class=\"fl-inline\">kx-\\omega t</span> gives</p><span class=\"fl-display\">p=\\hbar k,\\qquad E=\\hbar\\omega.</span><p>Since <span class=\"fl-inline\">\\hbar</span> has units of action, dividing it by length gives momentum and dividing by time gives energy.</p>",
  "other": {
   "B": "<p>This swaps quantities with incompatible dimensions.</p>",
   "C": "<p>These are not the quantum phase relations.</p>",
   "D": "<p>These are velocity-like combinations, not energy and momentum.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 14,
  "why": "<p>Multiplying the plane wave by its complex conjugate cancels the phase,</p><span class=\"fl-display\">|\\psi|^2=|A|^2e^{-i(kx-\\omega t)}e^{i(kx-\\omega t)}=|A|^2.</span><p>The momentum <span class=\"fl-inline\">p=\\hbar k</span> is definite. A periodic box of length <span class=\"fl-inline\">L</span> gives uniform normalized density <span class=\"fl-inline\">1/L</span>. On an infinite line such a plane wave is an idealization, since a nonzero constant density has infinite integral.</p>",
  "other": {
   "A": "<p>Phase crests are not probability maxima because the magnitude is uniform.</p>",
   "C": "<p>A nonzero wave number gives momentum, and the state is delocalized.</p>",
   "D": "<p>Probability density is the absolute square, not the amplitude itself.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 14,
  "why": "<p>Differentiate the positive-energy relation <span class=\"fl-inline\">E^2=p^2c^2+m^2c^4</span> to get <span class=\"fl-inline\">2E\\,dE=2pc^2\\,dp</span>. With <span class=\"fl-inline\">E=\\hbar\\omega</span> and <span class=\"fl-inline\">p=\\hbar k</span>,</p><span class=\"fl-display\">v_g=\\frac{d\\omega}{dk}=\\frac{dE}{dp}=\\frac{pc^2}{E}.</span><p>Equivalently <span class=\"fl-inline\">v_g=c^2k/\\omega</span>. Using <span class=\"fl-inline\">p=\\gamma mv</span> and <span class=\"fl-inline\">E=\\gamma mc^2</span> gives the particle velocity <span class=\"fl-inline\">v</span>.</p>",
  "other": {
   "B": "<p>This is the phase velocity for the associated plane wave.</p>",
   "C": "<p>The ratio <span class=\"fl-inline\">p/m</span> already has speed units. Multiplying by <span class=\"fl-inline\">c^2</span> gives the wrong dimensions.</p>",
   "D": "<p>Massive particles have subluminal group velocity depending on momentum.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 15,
  "why": "<p>With total relativistic energy, the monochromatic phase velocity is <span class=\"fl-inline\">\\omega/k=E/p</span>. The packet travels at <span class=\"fl-inline\">dE/dp=pc^2/E</span>. Multiplication gives</p><span class=\"fl-display\">v_pv_g=\\frac Ep\\,\\frac{pc^2}{E}=c^2.</span><p>For a massive particle <span class=\"fl-inline\">|v_g|&lt;c</span>, so <span class=\"fl-inline\">|v_p|&gt;c</span> at nonzero momentum. The crest alone carries no localized message.</p>",
  "other": {
   "A": "<p>Massive-particle dispersion is nonlinear, so the two generally differ.</p>",
   "B": "<p>For a particle with <span class=\"fl-inline\">v_g=0.5c</span>, the phase speed is <span class=\"fl-inline\">2c</span> using total energy. The sum is then <span class=\"fl-inline\">2.5c</span>, and the product is <span class=\"fl-inline\">c^2</span>.</p>",
   "C": "<p>The group velocity equals the subluminal particle speed.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 15,
  "why": "<p>For a plane wave <span class=\"fl-inline\">\\psi=Ae^{i(\\mathbf k\\cdot\\mathbf r-\\omega t)}</span>, each spatial second derivative contributes <span class=\"fl-inline\">-k_j^2\\psi</span>. The time derivative taken twice gives <span class=\"fl-inline\">-\\omega^2\\psi</span>. Substituting into <span class=\"fl-inline\">\\psi_{tt}=c^2\\nabla^2\\psi</span> gives</p><span class=\"fl-display\">\\omega^2=c^2(k_x^2+k_y^2+k_z^2).</span><p>A wave directed along <span class=\"fl-inline\">x</span> reduces to the one-dimensional relation when <span class=\"fl-inline\">k_y=k_z=0</span>.</p>",
  "other": {
   "A": "<p>This introduces cross terms and wrong dimensions.</p>",
   "B": "<p>The Laplacian produces a sum of squares, not a product.</p>",
   "D": "<p>Propagation can lie in a coordinate plane with nonzero frequency.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 15,
  "why": "<p>Take the gradient of a scalar field and then its divergence. In Cartesian coordinates,</p><span class=\"fl-display\">\\nabla^2\\psi=\\partial_x^2\\psi+\\partial_y^2\\psi+\\partial_z^2\\psi.</span><p>For <span class=\"fl-inline\">\\psi=x^2+y^2+z^2</span> the three contributions are each two, so the result is six.</p>",
  "other": {
   "B": "<p>Temporal curvature appears separately on the other side.</p>",
   "C": "<p>The operator applies to classical and quantum wave fields, not only probabilities.</p>",
   "D": "<p>It is a differential operator, not position multiplication.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 15,
  "why": "<p>For identical pendulums coupled by a light spring, its extension to first order is proportional to <span class=\"fl-inline\">x_2-x_1</span>. The in-phase mode has <span class=\"fl-inline\">x_2=x_1</span>, giving no additional restoring force. In the opposite mode <span class=\"fl-inline\">x_2=-x_1</span>, the spring increases the restoring force and raises the frequency.</p>",
  "other": {
   "A": "<p>That is the higher-frequency antisymmetric mode.</p>",
   "C": "<p>A single normal mode has both coordinates in a fixed amplitude ratio.</p>",
   "D": "<p>Ideal normal modes retain constant energy and amplitude.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 16,
  "why": "<p>With the first oscillator displaced and both released from rest, the in-phase and opposite modes start with equal amplitudes. Their relative phase grows as <span class=\"fl-inline\">2\\pi\\Delta f\\,t</span>. The first envelope exchange occurs at a phase difference of <span class=\"fl-inline\">\\pi</span>, giving</p><span class=\"fl-display\">t_{\\rm transfer}=\\frac{1}{2\\Delta f}</span><span class=\"fl-display\">=\\frac{1}{2(10.2-10.0)}\\,\\mathrm s=2.5\\,\\mathrm s.</span><p>The initial envelope returns after the full beat period of <span class=\"fl-inline\">5.0\\,\\mathrm s</span>.</p>",
  "other": {
   "A": "<p>This is the full beat-return period rather than first transfer.</p>",
   "B": "<p>This uses the carrier period instead of the small splitting.</p>",
   "C": "<p>This follows the rapid oscillation scale and halves it without cause.</p>"
  }
 },
 "FRQ-01": {
  "page": 18,
  "why": "<p><b>(a)</b> Define <span class=\"fl-inline\">\\bar\\omega=(\\omega_1+\\omega_2)/2</span> and <span class=\"fl-inline\">\\delta=(\\omega_1-\\omega_2)/2</span>. Then the two arguments are <span class=\"fl-inline\">(\\bar\\omega\\pm\\delta)t</span>. On expanding the two cosines, the terms <span class=\"fl-inline\">\\pm\\sin(\\bar\\omega t)\\sin(\\delta t)</span> cancel. What remains is</p><span class=\"fl-display\">y_1+y_2=2A\\cos(\\delta t)\\cos(\\bar\\omega t).</span><p><b>(b)</b> The rapid oscillation has angular frequency <span class=\"fl-inline\">\\bar\\omega</span>. Its signed coefficient varies at <span class=\"fl-inline\">|\\delta|=|\\omega_1-\\omega_2|/2</span>. When that coefficient changes sign, the rapid oscillation acquires a phase change of <span class=\"fl-inline\">\\pi</span>.</p><p><b>(c)</b> The envelope magnitude reaches its peak at both signs of the cosine. These events are separated by <span class=\"fl-inline\">\\pi/|\\delta|</span> for distinct frequencies. Thus</p><span class=\"fl-display\">f_b=\\frac{|\\delta|}{\\pi}=\\frac{|\\omega_1-\\omega_2|}{2\\pi}</span><span class=\"fl-display\">=|f_1-f_2|.</span><p>The squared envelope gives the same recurrence since <span class=\"fl-inline\">2\\cos^2(\\delta t)=1+\\cos(2\\delta t)</span>.</p><p><b>(d)</b> With equal frequencies <span class=\"fl-inline\">\\delta=0</span> and the sum reduces to <span class=\"fl-inline\">2A\\cos(\\bar\\omega t)</span>. A different constant initial phase difference <span class=\"fl-inline\">\\phi_0</span> would give fixed amplitude <span class=\"fl-inline\">2A|\\cos(\\phi_0/2)|</span>. There is no recurring change in strength.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for applying the cosine sum identity with the two phases, 1 point for obtaining <i>2Acos[(ω<sub>1</sub>-ω<sub>2</sub>)t/2]cos[(ω<sub>1</sub>+ω<sub>2</sub>)t/2]</i>, and 1 point for a consistent sign or phase convention.</li><li><b>(b), 3:</b> 1 point for <i>ω̄=(ω<sub>1</sub>+ω<sub>2</sub>)/2</i>, 1 point for signed-envelope rate <i>|Δω|/2</i>, and 1 point for identifying which factor is rapid and what an envelope sign reversal means.</li><li><b>(c), 3:</b> 1 point for converting angular-frequency difference with <i>2π</i>, 1 point for <i>f<sub>b</sub>=|f<sub>1</sub>-f<sub>2</sub>|</i>, and 1 point for explaining that magnitude or intensity has two maxima per signed-envelope cycle.</li><li><b>(d), 3:</b> 1 point for setting <i>ω<sub>1</sub>=ω<sub>2</sub></i>, 1 point for obtaining a constant resultant amplitude such as <i>2A</i> for the stated in-phase start, and 1 point for concluding that temporal beats disappear while a fixed phase offset can change the constant amplitude.</li></ul><p><b>Acceptable alternatives.</b> A complex-phasor derivation earns full credit if the real physical signal and the recurrence of positive strength are stated. A fixed initial phase may be included and should shift the pattern without changing its period.</p><p><b>Common errors.</b> Common errors are calling the mean the beat frequency, reporting <i>|Δω|/2</i> in hertz, omitting the absolute value, or saying a negative signed envelope means negative intensity.</p>"
 },
 "FRQ-02": {
  "page": 19,
  "why": "<p><b>(a)</b> For string frequency <span class=\"fl-inline\">f_s</span>, the observation gives</p><span class=\"fl-display\">|f_s-512.0\\,\\mathrm{Hz}|=6.0\\,\\mathrm{Hz}.</span><p>The candidates are <span class=\"fl-inline\">506.0\\,\\mathrm{Hz}</span> and <span class=\"fl-inline\">518.0\\,\\mathrm{Hz}</span>. Counting beats gives the magnitude of the detuning and loses its sign.</p><p><b>(b)</b> At fixed length and linear density <span class=\"fl-inline\">f_s\\propto\\sqrt{T}</span> for tension <span class=\"fl-inline\">T</span>. Raising the frequency closes the gap only for the lower candidate. Passing through zero beats then moving away selects an initial frequency of <span class=\"fl-inline\">506.0\\,\\mathrm{Hz}</span>.</p><p><b>(c)</b> The count already gives intervals, so use all 24,</p><span class=\"fl-display\">f_b=\\frac{24}{4.10\\,\\mathrm s}\\simeq5.85\\,\\mathrm{Hz}.</span><p>Compared with <span class=\"fl-inline\">6.0\\,\\mathrm{Hz}</span> the fractional shortfall is about <span class=\"fl-inline\">2.44\\%</span> using the unrounded quotient. At exactly <span class=\"fl-inline\">6.0\\,\\mathrm{Hz}</span> those intervals take <span class=\"fl-inline\">4.00\\,\\mathrm s</span>. Rounding the timed rate to tenths gives <span class=\"fl-inline\">5.9\\,\\mathrm{Hz}</span>. Assess the <span class=\"fl-inline\">0.10\\,\\mathrm s</span> difference against timing uncertainty and possible source drift before claiming agreement.</p><p><b>(d)</b> At fixed microphone position, record both sources together and then individually with gain held fixed. The time-varying interference should disappear when one source is muted. Next tune to equal frequencies and compare steady readings at different stationary positions. Room nodes can persist even with no temporal beats.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for writing <i>|f<sub>s</sub>-512.0|=6.0 Hz</i>, 1 point for the candidates <i>506.0</i> and <i>518.0 Hz</i>, and 1 point for stating why beat data alone does not choose the sign.</li><li><b>(b), 3:</b> 1 point for noting that increased tension raises string frequency, 1 point for using the initially falling beat rate to infer approach from below, and 1 point for selecting <i>506.0 Hz</i>.</li><li><b>(c), 3:</b> 1 point for treating 24 as intervals, 1 point for <i>24/4.10=5.85 Hz</i>, and 1 point for quantifying the roughly <span class=\"fl-inline\">2.4\\%</span> shortfall or discussing whether timing uncertainty could explain it.</li><li><b>(d), 3:</b> 1 point for holding microphone position fixed while recording temporal amplitude, 1 point for a spatial scan or equal-frequency control that maps room nodes, and 1 point for controlling source frequencies, gain, or separate-source responses so the two effects can be distinguished.</li></ul><p><b>Acceptable alternatives.</b> The wording specifies 24 intervals. A stopwatch procedure can use maxima 1 through 25 to span those intervals. Any controlled adjustment with a known frequency direction can select the sign.</p><p><b>Common errors.</b> Common errors are choosing one candidate without the tension evidence, assuming louder means higher frequency, counting endpoints as intervals, or moving the detector while claiming to measure only temporal beating.</p>"
 },
 "FRQ-03": {
  "page": 19,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">z=A_1e^{i\\Phi_1}+A_2e^{i\\Phi_2}</span> and <span class=\"fl-inline\">\\Delta\\Phi=\\Phi_1-\\Phi_2</span>. Multiplying by the complex conjugate adds the two cross terms into a cosine,</p><span class=\"fl-display\">I=C(A_1^2+A_2^2+2A_1A_2\\cos\\Delta\\Phi)</span><span class=\"fl-display\">=CA^2(25+24\\cos\\Delta\\Phi).</span><p><b>(b)</b> At alignment the resultant amplitude is <span class=\"fl-inline\">7A</span>. At opposition it is <span class=\"fl-inline\">A</span>, since the longer phasor cannot be cancelled completely. Thus</p><span class=\"fl-display\">I_{\\max}=49CA^2,\\qquad I_{\\min}=CA^2.</span><p>The ratio of peak to trough is 49.</p><p><b>(c)</b> The common factor <span class=\"fl-inline\">CA^2</span> cancels in the visibility,</p><span class=\"fl-display\">V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}=\\frac{48}{50}=0.960.</span><p>Equivalently <span class=\"fl-inline\">V=2A_1A_2/(A_1^2+A_2^2)=24/25</span>.</p><p><b>(d)</b> If the relative phase samples all angles uniformly during one integration, <span class=\"fl-inline\">\\langle\\cos\\Delta\\Phi\\rangle=0</span>. The detector retains the two separate mean intensities, <span class=\"fl-inline\">\\langle I\\rangle=25CA^2</span>. The fringe contrast drops even though neither source has lost amplitude.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for forming <i>|z|<sup>2</sup></i> with a cross term, 1 point for <i>I=C[A<sub>1</sub><sup>2</sup>+A<sub>2</sub><sup>2</sup>+2A<sub>1</sub>A<sub>2</sub>cosΔΦ]</i>, and 1 point for the specialized result <i>CA<sup>2</sup>(25+24cosΔΦ)</i>.</li><li><b>(b), 3:</b> 1 point for aligned amplitude <i>7A</i> and <i>I<sub>max</sub>=49CA<sup>2</sup></i>, 1 point for opposed amplitude <i>A</i> and <i>I<sub>min</sub>=CA<sup>2</sup></i>, and 1 point for ratio 49 with incomplete-cancellation interpretation.</li><li><b>(c), 3:</b> 1 point for the visibility definition, 1 point for <i>(49-1)/(49+1)=0.960</i>, and 1 point for an equivalent check using <i>2A<sub>1</sub>A<sub>2</sub>/(A<sub>1</sub> <sup>2</sup>+A<sub>2</sub><sup>2</sup>)=24/25</i>.</li><li><b>(d), 3:</b> 1 point for recognizing that rapid phase randomization averages the cosine cross term to zero, 1 point for the mean <i>25CA<sup>2</sup></i>, and 1 point for explaining that the two self-intensity terms remain.</li></ul><p><b>Acceptable alternatives.</b> Equivalent use of square roots of extrema or a phasor triangle is acceptable. Visibility may be written as a fraction or decimal.</p><p><b>Common errors.</b> Common errors are adding intensities before amplitudes, using <i>A<sub>1</sub>-A<sub>2</sub></i> without squaring, obtaining visibility above one, or claiming phase averaging removes the self-intensity terms.</p>"
 },
 "FRQ-04": {
  "page": 20,
  "why": "<p><b>(a)</b> The carrier period is <span class=\"fl-inline\">1/(30\\,000\\,\\mathrm{Hz})\\simeq33.3\\,\\mu\\mathrm s</span>. One beat takes <span class=\"fl-inline\">1/(15\\,\\mathrm{Hz})\\simeq66.7\\,\\mathrm{ms}</span>. Average over many rapid cycles and only a small fraction of the slow cycle,</p><span class=\"fl-display\">33.3\\,\\mu\\mathrm s\\ll\\tau\\ll66.7\\,\\mathrm{ms}.</span><p><b>(b)</b> A <span class=\"fl-inline\">1.0\\,\\mathrm{ms}</span> window covers 30 carrier cycles and <span class=\"fl-inline\">0.015</span> of a beat. Averaging a cosine over a centered window multiplies its amplitude by</p><span class=\"fl-display\">G(f)=\\frac{\\sin(\\pi f\\tau)}{\\pi f\\tau}.</span><p>Here <span class=\"fl-inline\">G(15\\,\\mathrm{Hz})\\simeq0.99963</span>. The beat is almost intact while the rapid ripple is strongly suppressed.</p><p><b>(c)</b> A one-second window includes 15 complete beat periods. The beat cosine integrates to zero, so the measured mean approaches <span class=\"fl-inline\">I_1+I_2</span>. Energy still reaches the detector even though its output no longer follows the beat.</p><p><b>(d)</b> The sources need predictable relative phase over multiple beats so the cross term survives averaging. Their fields must overlap in a common detected mode so they can interfere. Comparable strengths allow the smaller field to nearly cancel the larger at each minimum. The electronics must also pass the beat variation.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for carrier period <i>33.3 μ s</i>, 1 point for beat period <i>66.7 ms</i>, and 1 point for the scale choice <i>33.3 μ s&lt;&lt;τ&lt;&lt;66.7 ms</i>.</li><li><b>(b), 3:</b> 1 point for a defensible value such as <i>τ=1.0 ms</i>, 1 point for 30 carrier cycles, and 1 point for only <i>0.015</i> beat period plus the correct smoothing interpretation.</li><li><b>(c), 3:</b> 1 point for recognizing 15 beat periods in one second, 1 point for averaging the cross term to approximately zero, and 1 point for predicting the sum of separate mean intensities with no resolved beat trace.</li><li><b>(d), 3:</b> 1 point each for three explained requirements chosen from coherence time, spatial overlap, compatible polarization or mode, comparable amplitudes, and adequate detector bandwidth.</li></ul><p><b>Acceptable alternatives.</b> Other averaging choices within the two time scales are acceptable when their consequences are quantified. A filter-bandwidth argument may replace direct time-window language.</p><p><b>Common errors.</b> Common errors are reversing the inequalities, setting the window equal to the carrier period, asserting that averaging destroys physical energy, or assuming frequency proximity guarantees coherence and overlap.</p>"
 },
 "FRQ-05": {
  "page": 21,
  "why": "<p><b>(a)</b> The high and low envelope readings are <span class=\"fl-inline\">A_c(1+m)</span> and <span class=\"fl-inline\">A_c(1-m)</span>. Taking their half-sum and normalized difference gives</p><span class=\"fl-display\">A_c=\\frac{12.0+4.0}{2}\\,\\mathrm V=8.0\\,\\mathrm V,</span><span class=\"fl-display\">m=\\frac{12.0-4.0}{12.0+4.0}=0.500.</span><p>Indeed <span class=\"fl-inline\">8.0(1\\pm0.500)</span> gives the observed <span class=\"fl-inline\">12.0</span> and <span class=\"fl-inline\">4.0</span> volts.</p><p><b>(b)</b> Choose both cosines at a maximum at <span class=\"fl-inline\">t=0</span>. With <span class=\"fl-inline\">t</span> in seconds the envelope and signal are</p><span class=\"fl-display\">E(t)=8[1+0.5\\cos(2\\pi\\,2000t)]\\,\\mathrm V,</span><span class=\"fl-display\">s(t)=E(t)\\cos(2\\pi\\,400000t).</span><p><b>(c)</b> Expanding the product leaves the <span class=\"fl-inline\">8.0\\,\\mathrm V</span> carrier at <span class=\"fl-inline\">400\\,\\mathrm{kHz}</span>. Each mixed term has half the voltage amplitude of the varying envelope component,</p><span class=\"fl-display\">f_\\pm=(400\\pm2)\\,\\mathrm{kHz},\\qquad A_\\pm=\\frac{mA_c}{2}.</span><p>The two tones are at <span class=\"fl-inline\">398</span> and <span class=\"fl-inline\">402</span> kilohertz, each with peak voltage <span class=\"fl-inline\">2.0\\,\\mathrm V</span>.</p><p><b>(d)</b> The minimum is positive because <span class=\"fl-inline\">m=0.500&lt;1</span>. An ideal envelope detector follows the multiplier without a sign reversal. Its response time must smooth carrier cycles yet follow the message. Limited bandwidth and nonlinearity can still distort a real measurement.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for <i>A<sub>c</sub>=(12.0+4.0)/2=8.0 V</i>, 1 point for <i>m=(12.0-4.0)/(12.0+4.0)=0.500</i>, and 1 point for reconstructing both stated extrema from these values.</li><li><b>(b), 3:</b> 1 point for the carrier factor <i>cos(2π 400000t)</i>, 1 point for the envelope <i>8.0[1+0.500cos(2π 2000t)]</i>, and 1 point for units and phases consistent with maxima at <i>t=0</i>.</li><li><b>(c), 3:</b> 1 point for the <i>400 kHz</i> carrier with amplitude <i>8.0 V</i>, 1 point for sidebands at <i>398</i> and <i>402 kHz</i>, and 1 point for amplitude <i>mA<sub>c</sub>/2=2.0 V</i> for each sideband.</li><li><b>(d), 3:</b> 1 point for testing <i>m&lt;1</i>, 1 point for noting the envelope stays positive and does not cross zero, and 1 point for predicting no ideal overmodulation distortion while acknowledging real detector bandwidth or nonlinearity.</li></ul><p><b>Acceptable alternatives.</b> A sine rather than cosine convention earns full credit if the stated phases reproduce the same extrema and frequencies. Peak versus RMS amplitudes must be used consistently.</p><p><b>Common errors.</b> Common errors are taking <i>m=A<sub>min</sub>/A<sub>max</sub></i>, assigning sideband amplitude <i>mA<sub>c</sub></i>, placing sidebands at half the offset, or calling every nonzero modulation overmodulation.</p>"
 },
 "FRQ-06": {
  "page": 21,
  "why": "<p><b>(a)</b> The varying voltage term is <span class=\"fl-inline\">mA_c\\cos(\\omega_mt)\\cos(\\omega_ct)</span>. The cosine product gives two sinusoids of peak amplitude <span class=\"fl-inline\">mA_c/2</span>. Across the same resistance <span class=\"fl-inline\">R</span>, each has power</p><span class=\"fl-display\">P_{\\pm}=\\frac{(mA_c/2)^2}{2R}=\\frac{m^2}{4}P_c.</span><p><b>(b)</b> At <span class=\"fl-inline\">m=0.60</span> each sideband receives <span class=\"fl-inline\">0.09</span> times the carrier power, or <span class=\"fl-inline\">1.80\\,\\mathrm{kW}</span>. Summing powers of the three distinct lines gives</p><span class=\"fl-display\">P_{\\rm tot}=[20.0+2(1.80)]\\,\\mathrm{kW}</span><span class=\"fl-display\">=23.6\\,\\mathrm{kW}.</span><p><b>(c)</b> The two sidebands together carry <span class=\"fl-inline\">3.60\\,\\mathrm{kW}</span>. Their fraction of total transmitted power is</p><span class=\"fl-display\">\\frac{2P_\\pm}{P_{\\rm tot}}=\\frac{m^2}{2+m^2}</span><span class=\"fl-display\">=\\frac{3.60}{23.6}\\simeq0.1525.</span><p>This is about <span class=\"fl-inline\">15.3\\%</span> of total power. Dividing by the carrier power alone would give <span class=\"fl-inline\">18\\%</span>.</p><p><b>(d)</b> At <span class=\"fl-inline\">m=1</span> the pair carries <span class=\"fl-inline\">P_c/2</span> out of a total <span class=\"fl-inline\">3P_c/2</span>, a fraction <span class=\"fl-inline\">1/3</span>. The other two thirds sustain the unchanging carrier. A receiver that supplies its own coherent reference can recover the message from a transmission with the carrier suppressed.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for sideband amplitude <i>mA<sub>c</sub>/2</i>, 1 point for squaring the amplitude ratio in a common load, and 1 point for <i>P<sub>SB</sub>=m<sup>2</sup>P<sub>c</sub>/4</i> for each sideband.</li><li><b>(b), 3:</b> 1 point for <i>m<sup>2</sup>/4=0.09</i>, 1 point for <i>1.80 kW</i> in each sideband, and 1 point for total power <i>20.0+2(1.80)=23.6 kW</i>.</li><li><b>(c), 3:</b> 1 point for adding both sidebands to <i>3.60 kW</i>, 1 point for dividing by total rather than carrier power, and 1 point for <i>3.60/23.6=0.1525</i>, or <i>15.3%</i>.</li><li><b>(d), 3:</b> 1 point for total sideband power <i>0.5P<sub>c</sub></i> at <i>m=1</i>, 1 point for the fraction <i>0.5/1.5=1/3</i>, and 1 point for explaining that suppressing a non-information-bearing carrier can redirect transmitted power when coherent reception is available.</li></ul><p><b>Acceptable alternatives.</b> Any normalization that begins from a stated sinusoid power formula is acceptable. Small rounding differences earn full credit.</p><p><b>Common errors.</b> Common errors are using amplitude ratios directly as power ratios, counting only one sideband, dividing by carrier power when total-power fraction is requested, or claiming the carrier violates energy conservation.</p>"
 },
 "FRQ-07": {
  "page": 22,
  "why": "<p><b>(a)</b> Work in kilohertz. Translate the message band <span class=\"fl-inline\">[0.30,6.0]</span> down and up from <span class=\"fl-inline\">1000</span>,</p><span class=\"fl-display\">\\text{Lower band}\\quad [994.0,999.7],</span><span class=\"fl-display\">\\text{Upper band}\\quad [1000.3,1006.0].</span><p>The carrier is at <span class=\"fl-inline\">1000\\,\\mathrm{kHz}</span>. The outer limits are <span class=\"fl-inline\">0.994</span> and <span class=\"fl-inline\">1.006</span> megahertz, with gaps beside the carrier due to the lower cutoff.</p><p><b>(b)</b> The outer span is <span class=\"fl-inline\">1006-994=12\\,\\mathrm{kHz}</span>. Each sideband occupies <span class=\"fl-inline\">6.0-0.30=5.70\\,\\mathrm{kHz}</span>. Thus the two bands occupy <span class=\"fl-inline\">11.4\\,\\mathrm{kHz}</span> within the <span class=\"fl-inline\">12\\,\\mathrm{kHz}</span> span, ignoring the ideal carrier line's zero width. Practical filters can require extra guard space.</p><p><b>(c)</b> Carrier separation is only <span class=\"fl-inline\">9\\,\\mathrm{kHz}</span>. The second station's lower sideband runs from <span class=\"fl-inline\">1003.0</span> to <span class=\"fl-inline\">1008.7</span> kilohertz. Its intersection with the first upper band is</p><span class=\"fl-display\">[1003,1006]\\,\\mathrm{kHz},</span><p>which gives a <span class=\"fl-inline\">3\\,\\mathrm{kHz}</span> overlap.</p><p><b>(d)</b> If both stations send only their upper sidebands, the first ends at <span class=\"fl-inline\">1006\\,\\mathrm{kHz}</span> and the next starts at <span class=\"fl-inline\">1009.3\\,\\mathrm{kHz}</span>. Their ideal bands are separated by <span class=\"fl-inline\">3.3\\,\\mathrm{kHz}</span>. Each takes only <span class=\"fl-inline\">5.7\\,\\mathrm{kHz}</span> of sideband width. With suppressed carriers the receiver supplies a frequency and phase reference to translate the selected band back to baseband.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for translating the <i>6.0 kHz</i> upper message edge below the carrier, 1 point for the upper translated edge, and 1 point for the outer occupied span <i>0.994</i> to <i>1.006 MHz</i> while recognizing the <i>0.30 kHz</i> inner cutoff.</li><li><b>(b), 3:</b> 1 point for using both sides of the carrier, 1 point for <i>2(6.0)=12.0 kHz</i> outer bandwidth, and 1 point for distinguishing this allocation span from the separate <i>5.7 kHz</i> occupied widths when the lower cutoff is honored.</li><li><b>(c), 3:</b> 1 point for comparing the <i>9 kHz</i> carrier separation with the two <i>6 kHz</i> half-bandwidths, 1 point for concluding that the double-sideband spectra overlap, and 1 point for the approximately <i>3 kHz</i> overlap.</li><li><b>(d), 3:</b> 1 point for reducing one station to roughly one message-band width, 1 point for concluding that ideal nine-kilohertz spacing can then avoid overlap with an appropriate sideband choice, and 1 point for requiring a receiver reference or coherent demodulator.</li></ul><p><b>Acceptable alternatives.</b> A careful answer may quote occupied width as <i>5.7 kHz</i> per side when honoring the nonzero lower message cutoff, provided outer-edge and allocation reasoning is explicit.</p><p><b>Common errors.</b> Common errors are placing baseband components near zero instead of around the carrier, calling the center frequency a bandwidth, forgetting the lower sideband, or claiming single-sideband works without a compatible receiver.</p>"
 },
 "FRQ-08": {
  "page": 23,
  "why": "<p><b>(a)</b> Define <span class=\"fl-inline\">\\omega_\\pm=\\omega_c\\pm\\omega_m</span>. Product-to-sum gives</p><span class=\"fl-display\">s(t)=\\tfrac M2[\\cos(\\omega_+t)+\\cos(\\omega_-t)].</span><p>There are two sidebands and no separate line at the carrier.</p><p><b>(b)</b> Multiply by the receiver's local reference and use <span class=\"fl-inline\">2\\cos^2\\theta=1+\\cos(2\\theta)</span>,</p><span class=\"fl-display\">y(t)=2M\\cos(\\omega_mt)\\cos^2(\\omega_ct)</span><span class=\"fl-display\">=M\\cos(\\omega_mt)[1+\\cos(2\\omega_ct)].</span><p><b>(c)</b> A low-pass filter passing <span class=\"fl-inline\">\\omega_m</span> and rejecting <span class=\"fl-inline\">2\\omega_c\\pm\\omega_m</span> retains just <span class=\"fl-inline\">M\\cos(\\omega_mt)</span>. The factor of two in the local reference restores the original amplitude.</p><p><b>(d)</b> If the receiver uses <span class=\"fl-inline\">\\omega_c+\\delta</span> instead, the phase error grows as <span class=\"fl-inline\">\\delta t</span>. Assuming both difference components pass the filter, the output becomes</p><span class=\"fl-display\">y_{\\rm low}=M\\cos(\\omega_mt)\\cos(\\delta t).</span><p>A small offset creates slow fading and sign reversals, or equivalently two tones at <span class=\"fl-inline\">\\omega_m\\pm\\delta</span>. This is why a stable coherent reference matters. With a single transmitted sideband a reference offset shifts the recovered tone.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for applying product-to-sum, 1 point for lines at <i>ω<sub>c</sub>±ω<sub>m</sub></i>, and 1 point for amplitude <i>M/2</i> per sideband with no separate carrier line.</li><li><b>(b), 3:</b> 1 point for multiplying by the stated <i>2cosω<sub>c</sub>t</i>, 1 point for using <i>2cos<sup>2</sup>ω<sub>c</sub>t=1+cos2ω<sub>c</sub>t</i>, and 1 point for <i>Mcosω<sub>m</sub>t[1+cos2ω<sub>c</sub>t]</i>.</li><li><b>(c), 3:</b> 1 point for identifying the term near <i>2ω<sub>c</sub></i>, 1 point for rejecting it with the low-pass filter, and 1 point for retaining exactly <i>Mcosω<sub>m</sub>t</i> under ideal phase alignment.</li><li><b>(d), 3:</b> 1 point for recognizing a steadily drifting reference phase from frequency error, 1 point for predicting recovered amplitude, phase, or pitch error, and 1 point for explaining why coherent synchronization is required.</li></ul><p><b>Acceptable alternatives.</b> Complex-exponential mixing is fully acceptable. A constant phase error may be discussed separately; it scales or rotates the recovered quadrature rather than causing continuing drift.</p><p><b>Common errors.</b> Common errors are adding rather than multiplying in the receiver, filtering out the baseband instead of the doubled carrier, inventing a transmitted carrier line, or saying oscillator error has no effect.</p>"
 },
 "FRQ-09": {
  "page": 23,
  "why": "<p><b>(a)</b> Use <span class=\"fl-inline\">\\Delta k=k_2-k_1</span>, <span class=\"fl-inline\">\\bar k=(k_1+k_2)/2</span> and the same order for the frequencies. In the cosine sum the half-difference gives the envelope and the mean gives the carrier,</p><span class=\"fl-display\">y=2\\cos\\!\\left(\\frac{\\Delta k\\,x-\\Delta\\omega\\,t}{2}\\right)</span><span class=\"fl-display\">\\phantom{y={}}\\times\\cos(\\bar kx-\\bar\\omega t).</span><p><b>(b)</b> A fixed feature of the envelope has constant <span class=\"fl-inline\">\\Delta k\\,x-\\Delta\\omega\\,t</span>. Differentiating along its path gives</p><span class=\"fl-display\">\\Delta k\\,\\frac{dx}{dt}-\\Delta\\omega=0,\\qquad v_{\\rm env}=\\frac{\\Delta\\omega}{\\Delta k}.</span><p>The units are metres per second. The sign is positive for an increasing dispersion curve.</p><p><b>(c)</b> For the rapid factor, keep <span class=\"fl-inline\">\\bar kx-\\bar\\omega t</span> fixed. This gives <span class=\"fl-inline\">v_{\\rm carrier}=\\bar\\omega/\\bar k</span> exactly for the pair. On a smooth dispersion curve this is close to the phase speed <span class=\"fl-inline\">\\omega(\\bar k)/\\bar k</span> at the central wave number. The envelope instead uses differences.</p><p><b>(d)</b> In a linear medium, take two points on one smooth dispersion branch and let <span class=\"fl-inline\">\\Delta k\\to0</span>. The quotient tends to <span class=\"fl-inline\">v_g=d\\omega/dk</span>. A single slope describes the motion of a finite packet when the occupied band is narrow enough that differing slopes and frequency-dependent attenuation cause little distortion over the travel distance.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for defining consistent means and differences, 1 point for the envelope <i>cos[(Δ kx-Δω t)/2]</i>, and 1 point for the carrier <i>cos(k̄x-ω̄ t)</i> with the overall factor two.</li><li><b>(b), 3:</b> 1 point for holding envelope phase constant, 1 point for differentiating <i>Δ kx-Δω t=constant</i>, and 1 point for <i>v<sub>env</sub>=Δω/Δ k</i> with correct direction and units.</li><li><b>(c), 3:</b> 1 point for holding the rapid phase constant, 1 point for <i>v<sub>p</sub>≈ω̄/k̄</i>, and 1 point for distinguishing this ratio from the envelope difference quotient.</li><li><b>(d), 3:</b> 1 point for requiring nearby components or narrow bandwidth, 1 point for taking the limit to <i>dω/dk</i>, and 1 point for stating linear-medium and weak-distortion assumptions that allow a single local slope to represent the packet.</li></ul><p><b>Acceptable alternatives.</b> Opposite sign conventions for traveling phase are acceptable if every velocity direction follows consistently. A graph-based derivation earns full credit.</p><p><b>Common errors.</b> Common errors are inverting the difference quotient, pairing inconsistent delta signs, identifying mean ratio as group speed, or applying a derivative interpretation to widely separated components without qualification.</p>"
 },
 "FRQ-10": {
  "page": 24,
  "why": "<p><b>(a)</b> The speed of constant phase uses a ratio, while the envelope velocity uses a derivative. Evaluating both at <span class=\"fl-inline\">k_0</span> gives</p><span class=\"fl-display\">v_p=\\frac{\\omega(k_0)}{k_0}=c+\\alpha k_0,</span><span class=\"fl-display\">v_g=\\omega'(k_0)=c+2\\alpha k_0.</span><p><b>(b)</b> The common term <span class=\"fl-inline\">c</span> cancels. The difference <span class=\"fl-inline\">v_g-v_p=\\alpha k_0</span> is positive for <span class=\"fl-inline\">\\alpha&gt;0</span>. An observer moving with the envelope then sees the carrier crests drift backward through it.</p><p><b>(c)</b> Differentiate again to find <span class=\"fl-inline\">\\omega''=2\\alpha</span>. For a wave number span <span class=\"fl-inline\">\\Delta k</span> the range of group velocities is</p><span class=\"fl-display\">\\Delta v_g=2|\\alpha|\\Delta k.</span><p>An initially unchirped packet spreads as different spectral regions separate. An initially chirped packet can first narrow if its faster components begin behind the slower ones.</p><p><b>(d)</b> As <span class=\"fl-inline\">\\alpha\\to0</span>, both speeds approach <span class=\"fl-inline\">c</span> and the curvature vanishes. Matching <span class=\"fl-inline\">\\alpha k^2</span> to angular frequency requires <span class=\"fl-inline\">[\\alpha]=\\mathrm{m^2/s}</span>, so the correction <span class=\"fl-inline\">\\alpha k_0</span> indeed has velocity units.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for <i>v<sub>p</sub>=ω/k</i>, 1 point for <i>v<sub>p</sub>(k<sub>0</sub>)=c+α k<sub>0</sub></i>, and 1 point for differentiating to <i>v<sub>g</sub>(k<sub>0</sub>)=c+2α k<sub>0</sub></i>.</li><li><b>(b), 3:</b> 1 point for subtracting the two speeds, 1 point for <i>v<sub>g</sub>-v<sub>p</sub>=α k<sub>0</sub></i>, and 1 point for interpreting its positive sign as the envelope advancing faster than crests when <i>α,k<sub>0</sub>&gt;0</i>.</li><li><b>(c), 3:</b> 1 point for <i>ω''=2α</i>, 1 point for connecting nonzero curvature to a spread of group velocities, and 1 point for predicting spreading or chirp whose scale grows with <i>|α|</i> and spectral width.</li><li><b>(d), 3:</b> 1 point for recovering <i>v<sub>p</sub>=v<sub>g</sub>=c</i> as <i>α→0</i>, 1 point for zero curvature in that limit, and 1 point for deriving <i>[α]=m<sup>2</sup> s<sup>−1</sup></i> from <i>α k<sup>2</sup></i>.</li></ul><p><b>Acceptable alternatives.</b> A Taylor-expansion description of packet evolution is acceptable. Directional signs may differ for negative central wave number if interpreted consistently.</p><p><b>Common errors.</b> Common errors are differentiating <i>k<sup>2</sup></i> without the factor two, assigning curvature as group speed, claiming nonzero curvature leaves the packet unchanged, or giving speed units to <i>α</i>.</p>"
 },
 "FRQ-11": {
  "page": 24,
  "why": "<p><b>(a)</b> Factor the wave number and divide,</p><span class=\"fl-display\">k=\\frac{\\omega}{c}\\left(1-\\frac{a}{\\omega^2}\\right),\\qquad</span><span class=\"fl-display\">v_p=\\frac{\\omega}{k}=\\frac{c}{1-a/\\omega^2}.</span><p>For the given positive small ratio the denominator is less than one, so the phase velocity exceeds <span class=\"fl-inline\">c</span>.</p><p><b>(b)</b> Differentiating the negative inverse-frequency term gives a positive contribution,</p><span class=\"fl-display\">\\frac{dk}{d\\omega}=\\frac1c\\left(1+\\frac{a}{\\omega^2}\\right).</span><p>Take the reciprocal to find <span class=\"fl-inline\">v_g=c/(1+a/\\omega^2)</span>, below <span class=\"fl-inline\">c</span>.</p><p><b>(c)</b> The numerical ratios in this model are</p><span class=\"fl-display\">\\frac{v_p}{c}=\\frac1{0.980}\\simeq1.0204,\\qquad</span><span class=\"fl-display\">\\frac{v_g}{c}=\\frac1{1.020}\\simeq0.9804.</span><p>To first order the shifts have opposite signs and equal magnitude <span class=\"fl-inline\">a/\\omega^2</span>.</p><p><b>(d)</b> An infinite sinusoid supplies repeating phase crests. To send a message one must introduce a change. The narrow envelope here travels below <span class=\"fl-inline\">c</span>. Inferring a sharp front's speed would require information outside the model's narrow range of validity. Absorption and the full frequency dependence near resonances are omitted.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for factoring <i>k=(ω/c)(1-a/ω<sup>2</sup>)</i>, 1 point for <i>v<sub>p</sub>=ω/k=c/(1-a/ω<sup>2</sup>)</i>, and 1 point for recognizing that the stated positive ratio makes this phase speed exceed <i>c</i>.</li><li><b>(b), 3:</b> 1 point for differentiating the inverse-frequency term with the correct sign, 1 point for <i>dk/dω=(1/c)(1+a/ω<sup>2</sup>)</i>, and 1 point for inverting to <i>v<sub>g</sub>=c/(1+a/ω<sup>2</sup>)</i>.</li><li><b>(c), 3:</b> 1 point for <i>v<sub>p</sub>/c=1/0.98=1.0204</i>, 1 point for <i>v<sub>g</sub>/c=1/1.02=0.9804</i>, and 1 point for the correct above/below-<i>c</i> comparison or first-order check.</li><li><b>(d), 3:</b> 1 point for distinguishing an extended phase crest from a localized signal, 1 point for identifying the subluminal group result in this approximation, and 1 point for a valid limitation such as absorption, resonances, finite bandwidth, or breakdown of the simplified model.</li></ul><p><b>Acceptable alternatives.</b> A first-order approximation <i>v<sub>p</sub>/c≈1+0.020</i>, <i>v<sub>g</sub>/c≈1-0.020</i> earns credit when identified as approximate.</p><p><b>Common errors.</b> Common errors are failing to differentiate the inverse-frequency term's sign, using <i>dk/dω</i> as a speed without inversion, or declaring any superluminal phase velocity a causal violation.</p>"
 },
 "FRQ-12": {
  "page": 25,
  "why": "<p><b>(a)</b> Spectral components separated by <span class=\"fl-inline\">\\Delta k</span> acquire a relative phase of order one over a distance <span class=\"fl-inline\">\\Delta x</span> satisfying <span class=\"fl-inline\">\\Delta k\\,\\Delta x\\sim1</span>. Thus</p><span class=\"fl-display\">\\Delta x\\sim\\frac{1}{0.50\\,\\mathrm{m^{-1}}}=2.0\\,\\mathrm m.</span><p>This is a scale estimate. The precise numerical coefficient depends on which widths are measured.</p><p><b>(b)</b> Halving <span class=\"fl-inline\">\\Delta k</span> to <span class=\"fl-inline\">0.25\\,\\mathrm{m^{-1}}</span> doubles the estimate to <span class=\"fl-inline\">4.0\\,\\mathrm m</span>. Nearby wave numbers take more distance to get out of step, even if the central wave number is unchanged.</p><p><b>(c)</b> Differentiate twice. The group velocity is <span class=\"fl-inline\">c+2\\alpha k</span> and <span class=\"fl-inline\">\\omega''=2\\alpha</span>, giving</p><span class=\"fl-display\">\\Delta v_g\\sim 2|\\alpha|(0.50\\,\\mathrm{m^{-1}})</span><span class=\"fl-display\">=|\\alpha|\\,(1.0\\,\\mathrm{m^{-1}}).</span><p>Since <span class=\"fl-inline\">\\alpha</span> has units <span class=\"fl-inline\">\\mathrm{m^2/s}</span> this is a speed. The separation scale after time <span class=\"fl-inline\">t</span> is <span class=\"fl-inline\">\\Delta v_g\\,t</span>. It need not equal the increase in the packet's total width at short times.</p><p><b>(d)</b> With <span class=\"fl-inline\">\\Delta k=0</span> the packet reduces to a plane wave of constant magnitude. Its phase oscillates, but no other components are present to cancel it outside a chosen region. Finite localization requires a nonzero wave number spread.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use a reciprocal-width argument. Estimate the extent. State the width convention or its effect.</li><li><b>Part (b), 3 points.</b> Find the new spread. Obtain the doubled extent. Explain the inverse dependence.</li><li><b>Part (c), 3 points.</b> Determine the curvature. Keep the inverse-length factor in the velocity spread. Relate separation to the elapsed time.</li><li><b>Part (d), 3 points.</b> Set the spread to zero. Identify the spatial extent of one mode. Link localization to cancellation among modes.</li></ul><h4>Alternative approach</h4><p>For a minimum-width Gaussian with standard deviations defined from the squared magnitudes in <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">k</span>, <span class=\"fl-inline\">\\sigma_x\\sigma_k=1/2</span>. This convention gives <span class=\"fl-inline\">1.0\\,\\mathrm m</span> and <span class=\"fl-inline\">2.0\\,\\mathrm m</span> and the same factor of two between them.</p><h4>Common errors</h4><p>The central wave number sets the carrier wavelength. Using <span class=\"fl-inline\">1/k_0</span> for the packet size discards the bandwidth. The curvature alone has units of area per time.</p>"
 },
 "FRQ-13": {
  "page": 26,
  "why": "<p><b>(a)</b> Divide the energy relation by <span class=\"fl-inline\">E^2</span> and take the positive square root,</p><span class=\"fl-display\">\\frac{pc}{E}=\\sqrt{1-\\left(\\frac{mc^2}{E}\\right)^2}</span><span class=\"fl-display\">=\\sqrt{1-\\frac9{25}}=\\frac45.</span><p>Since <span class=\"fl-inline\">p=\\gamma mv</span> and <span class=\"fl-inline\">E=\\gamma mc^2</span>, this is also <span class=\"fl-inline\">v/c=0.800</span>.</p><p><b>(b)</b> Substitute the phase relations and cancel <span class=\"fl-inline\">\\hbar^2</span> to get</p><span class=\"fl-display\">\\omega^2=c^2k^2+\\frac{m^2c^4}{\\hbar^2}.</span><p>With fixed mass, <span class=\"fl-inline\">2\\omega\\,d\\omega/dk=2c^2k</span>. Thus</p><span class=\"fl-display\">v_g=\\frac{c^2k}{\\omega}=\\frac{c^2p}{E}=0.800c.</span><p><b>(c)</b> The phase velocity uses the ratio of the two phase rates,</p><span class=\"fl-display\">\\frac{v_p}{c}=\\frac{\\omega}{kc}=\\frac{E}{pc}=\\frac54.</span><p>The product is <span class=\"fl-inline\">(1.25c)(0.800c)=c^2</span>. This uses the full energy including the rest term.</p><p><b>(d)</b> The factor <span class=\"fl-inline\">e^{i(kx-\\omega t)}</span> has unit magnitude everywhere. A plane wave has spatially constant <span class=\"fl-inline\">|\\psi|^2</span>, so its advancing phase singles out no probable position. A localized packet uses a range of momenta that reinforce inside a region and cancel outside it.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for using <i>pc/E=√(1-(mc<sup>2</sup>/E)<sup>2</sup>)</i>, 1 point for obtaining <i>4/5</i>, and 1 point for identifying <i>v/c=0.800</i> or <i>γ=5/3</i>.</li><li><b>(b), 3:</b> 1 point for the quantum dispersion <i>ω<sup>2</sup>=c<sup>2</sup>k<sup>2</sup>+m<sup>2</sup>c<sup>4</sup>/</i>ℏ<i><sup>2</sup></i>, 1 point for differentiating it, and 1 point for <i>v<sub>g</sub>=c<sup>2</sup>k/ω=c<sup>2</sup>p/E=0.800c</i>.</li><li><b>(c), 3:</b> 1 point for <i>v<sub>p</sub>=ω/k=E/p</i>, 1 point for <i>v<sub>p</sub>/c=1.25</i>, and 1 point for explicitly verifying <i>(1.25c)(0.800c)=c<sup>2</sup></i>.</li><li><b>(d), 3:</b> 1 point for calculating or stating constant <i>|ψ|<sup>2</sup></i> for one plane wave, 1 point for rejecting phase crests as probability maxima, and 1 point for requiring a momentum superposition to localize probability.</li></ul><p><b>Acceptable alternatives.</b> Equivalent work through <i>γ</i> and relativistic momentum is acceptable. The positive-frequency branch is assumed; sign conventions for plane-wave phase do not change speed magnitudes.</p><p><b>Common errors.</b> Common errors are using kinetic instead of total energy, identifying phase speed with particle speed, taking <i>|ψ|</i> rather than <i>|ψ|<sup>2</sup></i> as probability density, or treating a phase crest as a particle trajectory.</p>"
 },
 "FRQ-14": {
  "page": 26,
  "why": "<p><b>(a)</b> Factor the rest energy and put <span class=\"fl-inline\">\\epsilon=p^2/(m^2c^2)</span>. For <span class=\"fl-inline\">\\epsilon\\ll1</span>,</p><span class=\"fl-display\">E=mc^2\\sqrt{1+\\epsilon}</span><span class=\"fl-display\">\\simeq mc^2(1+\\epsilon/2)=mc^2+\\frac{p^2}{2m}.</span><p>The first neglected energy term is <span class=\"fl-inline\">-p^4/(8m^3c^2)</span>.</p><p><b>(b)</b> Every component contains the same factor <span class=\"fl-inline\">e^{-imc^2t/\\hbar}</span>. Removing it leaves relative phases and the probability density unchanged. With <span class=\"fl-inline\">p=\\hbar k</span>,</p><span class=\"fl-display\">\\omega_{\\rm kin}=\\frac{p^2}{2m\\hbar}=\\frac{\\hbar k^2}{2m}.</span><p><b>(c)</b> One derivative gives the group velocity and a second gives the curvature,</p><span class=\"fl-display\">v_g=\\frac{\\hbar k}{m}=\\frac pm,\\qquad \\omega''=\\frac{\\hbar}{m}.</span><p>The constant rest-energy term would disappear upon differentiation as well.</p><p><b>(d)</b> A momentum width <span class=\"fl-inline\">\\sigma_p</span> gives a velocity width <span class=\"fl-inline\">\\sigma_p/m</span>. For an initially uncorrelated free packet,</p><span class=\"fl-display\">\\sigma_x^2(t)=\\sigma_x^2(0)+t^2\\frac{\\sigma_p^2}{m^2}.</span><p>Narrowing the initial position distribution raises the lower bound <span class=\"fl-inline\">\\hbar/(2\\sigma_x)</span> on <span class=\"fl-inline\">\\sigma_p</span>. For minimum-uncertainty packets, this produces faster long-time spreading. Initial position-momentum correlations can change the short-time behavior.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for writing <i>E=mc<sup>2</sup>√(1+p<sup>2</sup>/(m<sup>2</sup>c<sup>2</sup>))</i>, 1 point for a valid binomial expansion, and 1 point for <i>E≈ mc<sup>2</sup>+p<sup>2</sup>/(2m)</i>.</li><li><b>(b), 3:</b> 1 point for identifying the removable common rest-energy phase, 1 point for substituting <i>p=</i>ℏ <i>k</i>, and 1 point for <i>ω<sub>kin</sub>=</i>ℏ <i>k<sup>2</sup>/(2m)</i>.</li><li><b>(c), 3:</b> 1 point for <i>v<sub>g</sub>=dω/dk=</i>ℏ <i>k/m=p/m</i>, 1 point for <i>ω''=</i>ℏ<i>/m</i>, and 1 point for noting the nonzero positive curvature.</li><li><b>(d), 3:</b> 1 point for connecting curvature to differing component velocities, 1 point for predicting free-packet spreading, and 1 point for explaining that narrower position requires broader <i>k</i> or momentum and therefore a wider velocity range.</li></ul><p><b>Acceptable alternatives.</b> A derivation using the binomial series or direct expansion of the energy-momentum relation is acceptable. Global rest-energy phase may be retained if its lack of effect on probability is explained.</p><p><b>Common errors.</b> Common errors are dropping rest energy before expanding without explanation, finding group velocity ℏ<i>/m</i> instead of ℏ <i>k/m</i>, claiming nonzero curvature leaves shape fixed, or treating width tradeoff as detector malfunction.</p>"
 },
 "FRQ-15": {
  "page": 27,
  "why": "<p><b>(a)</b> For a homogeneous isotropic medium of wave speed <span class=\"fl-inline\">c</span>, use</p><span class=\"fl-display\">\\nabla^2u=\\frac{1}{c^2}\\partial_t^2u,\\qquad</span><span class=\"fl-display\">\\nabla^2=\\partial_x^2+\\partial_y^2+\\partial_z^2.</span><p><b>(b)</b> Each spatial derivative brings down <span class=\"fl-inline\">ik_j</span> and each time derivative <span class=\"fl-inline\">-i\\omega</span>. Therefore</p><span class=\"fl-display\">-|\\mathbf k|^2u=-\\frac{\\omega^2}{c^2}u.</span><p>For a nonzero plane wave the coefficients must agree, giving <span class=\"fl-inline\">\\omega^2=c^2|\\mathbf k|^2</span>.</p><p><b>(c)</b> The negative component contributes a positive square. Thus <span class=\"fl-inline\">|\\mathbf k|=\\sqrt{4+4+1}\\,\\mathrm{m^{-1}}=3\\,\\mathrm{m^{-1}}</span>, giving</p><span class=\"fl-display\">\\lambda=\\frac{2\\pi}{|\\mathbf k|}\\simeq2.094\\,\\mathrm m,</span><span class=\"fl-display\">\\omega=c|\\mathbf k|=900\\,\\mathrm{rad/s},</span><span class=\"fl-display\">f=\\frac{\\omega}{2\\pi}\\simeq143.2\\,\\mathrm{Hz}.</span><p><b>(d)</b> At any fixed time, points of a given phase lie in a plane normal to <span class=\"fl-inline\">\\mathbf k</span>. To follow it in time, require <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf v=\\omega</span>. The normal velocity is</p><span class=\"fl-display\">\\mathbf v=c\\frac{\\mathbf k}{|\\mathbf k|}</span><span class=\"fl-display\">=(200,-200,100)\\,\\mathrm{m/s}.</span><p>Its magnitude is <span class=\"fl-inline\">300\\,\\mathrm{m/s}</span>.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for ∇ <i><sup>2</sup>u=c<sup>−2</sup>u<sub>tt</sub></i>, 1 point for expanding the Laplacian into three second spatial derivatives, and 1 point for using the stated uniform scalar wave speed consistently.</li><li><b>(b), 3:</b> 1 point for ∇ <i><sup>2</sup>u=-|</i> <b><i>k</i></b> <i>|<sup>2</sup>u</i>, 1 point for <i>u<sub>tt</sub>=-ω<sup>2</sup>u</i>, and 1 point for <i>ω<sup>2</sup>=c<sup>2</sup>|</i> <b><i>k</i></b> <i>|<sup>2</sup></i>.</li><li><b>(c), 3:</b> 1 point for <i>|</i> <b><i>k</i></b> <i>|=√(2<sup>2</sup>+(-2)<sup>2</sup>+1<sup>2</sup>)=3.00 m<sup>−1</sup></i>, 1 point for <i>λ=2π/3=2.094 m</i>, and 1 point for <i>ω=900 rad s<sup>−1</sup></i> and <i>f=143.2 Hz</i>.</li><li><b>(d), 3:</b> 1 point for constant-phase planes perpendicular to <b><i>k</i></b>, 1 point for propagation along <i>(2,-2,1)</i> under the stated phase convention, and 1 point for speed <i>300 m s<sup>−1</sup></i> or the corresponding unit-vector description.</li></ul><p><b>Acceptable alternatives.</b> The opposite global phase convention is acceptable if the stated propagation direction follows from it. Rounded numerical values with correct units earn full credit.</p><p><b>Common errors.</b> Common errors are summing wave-vector components before squaring, omitting the square root, treating <i>k</i> as cycles per metre rather than radians per metre, or saying wavefronts are parallel to <b><i>k</i></b>.</p>"
 },
 "FRQ-16": {
  "page": 28,
  "why": "<p><b>(a)</b> Substitute <span class=\"fl-inline\">\\phi=Ae^{i(\\mathbf k\\cdot\\mathbf r-\\omega t)}</span>. The spatial and temporal curvatures are <span class=\"fl-inline\">-k^2\\phi</span> and <span class=\"fl-inline\">-\\omega^2\\phi</span>. Divide out the common nonzero wave,</p><span class=\"fl-display\">-k^2+\\frac{\\omega^2}{c^2}=\\frac{m^2c^2}{\\hbar^2},</span><span class=\"fl-display\">\\omega^2=c^2k^2+\\frac{m^2c^4}{\\hbar^2}.</span><p><b>(b)</b> Setting <span class=\"fl-inline\">m=0</span> removes the constant term. The positive-frequency branch becomes <span class=\"fl-inline\">\\omega=ck</span>, so all positive wave numbers propagate with the same phase speed <span class=\"fl-inline\">c</span>.</p><p><b>(c)</b> For <span class=\"fl-inline\">k&gt;0</span>, the phase speed is <span class=\"fl-inline\">v_p=\\omega/k</span>. A derivative along the wave vector gives</p><span class=\"fl-display\">v_g=\\frac{d\\omega}{dk}=\\frac{c^2k}{\\omega},\\qquad v_pv_g=c^2.</span><p>The group velocity vector is <span class=\"fl-inline\">c^2\\mathbf k/\\omega</span>. At <span class=\"fl-inline\">k=0</span> for positive mass it vanishes while <span class=\"fl-inline\">v_p</span> is undefined.</p><p><b>(d)</b> The mass term multiplies the field by a constant. Moving it to the left gives a linear homogeneous equation, so any constant linear combination of solutions also solves it. One can build packets this way. For the Klein–Gordon field the conserved charge density can have either sign. It cannot generally be read as a positive single-particle position probability density.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for substituting the plane wave into both differential terms, 1 point for <i>-k<sup>2</sup>+ω<sup>2</sup>/c<sup>2</sup>=m<sup>2</sup>c<sup>2</sup>/</i>ℏ<i><sup>2</sup></i>, and 1 point for the rearranged dispersion <i>ω<sup>2</sup>=c<sup>2</sup>k<sup>2</sup>+m<sup>2</sup>c<sup>4</sup>/</i>ℏ<i><sup>2</sup></i>.</li><li><b>(b), 3:</b> 1 point for setting <i>m=0</i>, 1 point for selecting the positive branch <i>ω=c|</i> <b><i>k</i></b> <i>|</i>, and 1 point for identifying the ordinary nondispersive wave limit.</li><li><b>(c), 3:</b> 1 point for <i>v<sub>p</sub>=ω/k</i>, 1 point for differentiating the positive branch to <i>v<sub>g</sub>=c<sup>2</sup>k/ω</i>, and 1 point for checking <i>v<sub>p</sub>v<sub>g</sub>=c<sup>2</sup></i> for nonzero <i>k</i>.</li><li><b>(d), 3:</b> 1 point for noting that the equation is linear in <i>φ</i>, 1 point for stating that constant linear combinations remain solutions and allow packets, and 1 point for a valid qualification involving scalar-field interpretation, negative-frequency branches, spin, probability, or interactions.</li></ul><p><b>Acceptable alternatives.</b> Sign-rearranged forms of the equation and dispersion relation earn full credit when internally consistent. Only one accurate modern qualification is required.</p><p><b>Common errors.</b> Common errors are losing the mass term's dimensions, taking a square root without choosing a branch, calling the equation nonlinear because it contains second derivatives, or claiming it fully describes every particle.</p>"
 },
 "FRQ-17": {
  "page": 28,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">x=y</span> in both equations. The relative displacement vanishes, so the spring terms drop out and</p><span class=\"fl-display\">\\ddot x=-\\omega_0^2x,\\qquad \\ddot y=-\\omega_0^2y.</span><p>The symmetric mode has angular frequency <span class=\"fl-inline\">\\omega_-=\\omega_0</span>.</p><p><b>(b)</b> For <span class=\"fl-inline\">y=-x</span> the relative displacement is <span class=\"fl-inline\">x-y=2x</span>. Each oscillator now has an extra restoring term,</p><span class=\"fl-display\">\\ddot x=-(\\omega_0^2+2\\kappa)x,\\qquad</span><span class=\"fl-display\">\\omega_+=\\sqrt{\\omega_0^2+2\\kappa}.</span><p>The second equation gives the same frequency for the opposite displacement.</p><p><b>(c)</b> The spring changes length when the pendulums move oppositely. Its restoring force then adds to gravity. With unchanged inertia and <span class=\"fl-inline\">\\kappa&gt;0</span> this raises the frequency. In-phase motion leaves the spring length unchanged to first order.</p><p><b>(d)</b> Label the coordinates by the lower and higher frequencies. Add the equations for the first and subtract them for the second,</p><span class=\"fl-display\">q_-=\\frac{x+y}{\\sqrt2},\\qquad q_+=\\frac{x-y}{\\sqrt2},</span><span class=\"fl-display\">\\ddot q_-+\\omega_-^2q_-=0,\\qquad</span><span class=\"fl-display\">\\ddot q_++\\omega_+^2q_+=0.</span><p>Each coordinate evolves independently. Recover the physical displacements by taking their normalized sum and difference.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for substituting <i>x=y</i>, 1 point for showing both coupling terms vanish, and 1 point for <i>ω<sub>-</sub>=ω<sub>0</sub></i> with the in-phase mode identified.</li><li><b>(b), 3:</b> 1 point for substituting <i>y=-x</i>, 1 point for obtaining the doubled relative displacement, and 1 point for <i>ω<sub>+</sub>=√(ω<sub>0</sub><sup>2</sup>+2κ)</i> with the antisymmetric mode identified.</li><li><b>(c), 3:</b> 1 point for noting that in-phase motion leaves the spring unstretched, 1 point for explaining that opposite motion adds spring restoring force, and 1 point for connecting greater effective stiffness to the higher antisymmetric frequency.</li><li><b>(d), 3:</b> 1 point for a sum coordinate such as <i>(x+y)/√(2)</i>, 1 point for a difference coordinate such as <i>(x-y)/√(2)</i>, and 1 point for stating that they obey independent equations at the two modal frequencies.</li></ul><p><b>Acceptable alternatives.</b> Unnormalized coordinates <i>x+y</i> and <i>x-y</i> are acceptable. Swapped plus/minus labels earn credit when mode shapes and frequencies remain clear.</p><p><b>Common errors.</b> Common errors are assuming coupling raises both frequencies equally, setting one coordinate to zero as a normal mode, missing the factor two in relative spring extension, or confusing coordinate labels with physical signs.</p>"
 },
 "FRQ-18": {
  "page": 29,
  "why": "<p><b>(a)</b> Choose the same contribution <span class=\"fl-inline\">A</span> from each mode at oscillator 1. The higher mode changes sign at oscillator 2,</p><span class=\"fl-display\">x_1=A\\cos(2\\pi f_-t)+A\\cos(2\\pi f_+t),</span><span class=\"fl-display\">x_2=A\\cos(2\\pi f_-t)-A\\cos(2\\pi f_+t).</span><p>At release <span class=\"fl-inline\">x_1=2A</span>, <span class=\"fl-inline\">x_2=0</span> and both derivatives vanish.</p><p><b>(b)</b> The frequency difference is <span class=\"fl-inline\">\\Delta f=0.08\\,\\mathrm{Hz}</span>. The first envelope exchange requires a phase slip <span class=\"fl-inline\">\\pi</span>, so</p><span class=\"fl-display\">t_{\\rm swap}=\\frac{1}{2\\Delta f}=6.25\\,\\mathrm s.</span><p>The two modes have then completed <span class=\"fl-inline\">12.5</span> and <span class=\"fl-inline\">13</span> cycles. Thus <span class=\"fl-inline\">x_1=0</span>, <span class=\"fl-inline\">x_2=-2A</span> and both velocities vanish. The coupling spring can still store energy.</p><p><b>(c)</b> The relative phase returns to <span class=\"fl-inline\">2\\pi</span> at <span class=\"fl-inline\">1/\\Delta f=12.5\\,\\mathrm s</span>. These particular frequencies also complete 25 and 26 full cycles then, so the actual displacements and velocities recur, as well as the envelopes.</p><p><b>(d)</b> The independent modes conserve their energies. Their contributions cancel in one coordinate while reinforcing in the other, reversing later. The decline of the first amplitude occurs without irreversible loss. Weak damping drains total energy, so repeated returns have smaller peaks.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for superposing the <i>2.00</i> and <i>2.08 Hz</i> modes with equal amplitudes, 1 point for opposite modal signs in the second coordinate, and 1 point for verifying that the chosen phases initially excite only oscillator 1.</li><li><b>(b), 3:</b> 1 point for the splitting <i>Δ f=0.08 Hz</i>, 1 point for requiring relative phase <i>π</i>, and 1 point for <i>t=1/(2Δ f)=6.25 s</i>.</li><li><b>(c), 3:</b> 1 point for requiring a full <i>2π</i> relative-phase return, 1 point for <i>t=1/Δ f</i>, and 1 point for <i>12.5 s</i> with correct distinction from first transfer.</li><li><b>(d), 3:</b> 1 point for conservation of total ideal modal energy, 1 point for explaining coordinate cancellation and reinforcement as reversible transfer, and 1 point for predicting a decaying overall envelope and imperfect recurrences with weak damping.</li></ul><p><b>Acceptable alternatives.</b> Sine/cosine phase choices and interchange of oscillator labels are acceptable. Energy-transfer reasoning without explicit coordinate formulas can earn partial credit if timing is correct.</p><p><b>Common errors.</b> Common errors are using the average-frequency period, confusing first transfer with full recurrence, calling coherent transfer irreversible heat loss, or claiming damping changes only the beat rate while leaving total amplitude fixed.</p>"
 },
 "FRQ-19": {
  "page": 30,
  "why": "<p><b>(a)</b> Use two low-volume tone generators, speakers and a calibrated microphone with fixed position and gain. Begin with <span class=\"fl-inline\">440</span> and <span class=\"fl-inline\">444</span> hertz. Record each alone to calibrate its amplitude at the microphone and check its spectrum. Then record both. Vary detuning at fixed amplitude ratio, then vary amplitude ratio at fixed detuning. Measure envelope timing and extrema.</p><p><b>(b)</b> A squared analytic envelope measures a quantity proportional to intensity. For the initial pair expect</p><span class=\"fl-display\">f_b=|444-440|\\,\\mathrm{Hz}=4\\,\\mathrm{Hz}.</span><p>Time 20 peak intervals, expected to take <span class=\"fl-inline\">5\\,\\mathrm s</span>. Repeat and compare <span class=\"fl-inline\">20/T</span> with the generator difference. Timing alone contributes fractional uncertainty <span class=\"fl-inline\">\\sigma_T/T</span>. For measured amplitudes <span class=\"fl-inline\">2A</span> and <span class=\"fl-inline\">A</span> the predicted extreme intensities have ratio <span class=\"fl-inline\">(3A)^2/A^2=9</span>. Check multiple amplitude settings and include calibration errors.</p><p><b>(c)</b> Generate the signal digitally,</p><span class=\"fl-display\">s(t)=[1+m\\cos(2\\pi f_mt)]\\cos(2\\pi f_ct).</span><p>Use <span class=\"fl-inline\">f_c=1000\\,\\mathrm{Hz}</span>, <span class=\"fl-inline\">f_m=20\\,\\mathrm{Hz}</span>, <span class=\"fl-inline\">m=0.60</span> and a one-second record sampled at <span class=\"fl-inline\">8\\,\\mathrm{kHz}</span>. The Fourier spectrum should show lines at <span class=\"fl-inline\">980</span>, <span class=\"fl-inline\">1000</span> and <span class=\"fl-inline\">1020</span> hertz, with each outer amplitude <span class=\"fl-inline\">0.30</span> of the center. Double the record length to check for leakage and set <span class=\"fl-inline\">m=0</span> to remove the sidebands.</p><p><b>(d)</b> In SI units choose <span class=\"fl-inline\">\\omega=3k+0.1k^2</span> and a narrow Gaussian spectrum around <span class=\"fl-inline\">k_0=5\\,\\mathrm{m^{-1}}</span>. Evolve each Fourier amplitude with <span class=\"fl-inline\">e^{-i\\omega t}</span> and transform back. The predicted slope is</p><span class=\"fl-display\">v_g=3+0.2(5)=4\\,\\mathrm{m/s}.</span><p>Track the envelope peak and intensity centroid before reaching the domain edges. Fit each displacement versus time, refine the grid, narrow the spectrum and compare slopes and fit errors. With the quadratic term removed both should give <span class=\"fl-inline\">3\\,\\mathrm{m/s}</span>. Require convergence and little reshaping before using one velocity to describe the pulse.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for two safe low-volume sources plus a fixed calibrated receiver, 1 point for independently varying frequency difference and amplitude ratio, and 1 point for recording envelope timing, waveform amplitude, and separate-source spectra while controlling position and gain.</li><li><b>(b), 3:</b> 1 point for testing recurrence against <i>|f<sub>1</sub>-f<sub>2</sub>|</i>, 1 point for testing extrema against <i>(A<sub>1</sub>± A<sub>2</sub>)<sup>2</sup></i>, and 1 point for repeated multi-interval timing with calibration or uncertainty treatment.</li><li><b>(c), 3:</b> 1 point for constructing <i>[1+mcos2π f<sub>m</sub>t]cos2π f<sub>c</sub>t</i>, 1 point for predicting lines at <i>f<sub>c</sub></i> and <i>f<sub>c</sub>± f<sub>m</sub></i> with sideband ratio <i>m/2</i>, and 1 point for a Fourier-analysis control that distinguishes leakage or windowing from physical sidebands.</li><li><b>(d), 3:</b> 1 point for evolving a narrow Gaussian spectrum under a stated <i>ω(k)</i>, 1 point for comparing a converged envelope or centroid speed with <i>dω/dk</i>, and 1 point for bandwidth, sampling, uncertainty, and weak-distortion checks needed before calling the result group velocity.</li></ul><p><b>Acceptable alternatives.</b> Equivalent hardware wave-tank, transmission-line, or optical simulations are acceptable with safety, calibration, and comparable controls. Analysis may use time-domain fitting or spectral methods.</p><p><b>Common errors.</b> Common errors are changing frequency and amplitude together without controls, treating microphone voltage as calibrated intensity without qualification, mistaking spectral leakage for sidebands, or measuring a reshaped peak and calling it causal velocity automatically.</p>"
 },
 "FRQ-20": {
  "page": 30,
  "why": "<p><b>(a)</b> The signed envelope varies as <span class=\"fl-inline\">\\cos(\\pi\\Delta f\\,t)</span> with <span class=\"fl-inline\">\\Delta f=f_1-f_2</span>. The intensity depends on</p><span class=\"fl-display\">\\cos^2(\\pi\\Delta f\\,t)=\\tfrac12[1+\\cos(2\\pi\\Delta f\\,t)].</span><p>Both signs of peak amplitude give a maximum, so the beat rate is <span class=\"fl-inline\">|\\Delta f|</span>.</p><p><b>(b)</b> For one message tone, put <span class=\"fl-inline\">\\omega_\\pm=\\omega_c\\pm\\omega_m</span>. An AM signal has the expansion</p><span class=\"fl-display\">s=A_c\\cos(\\omega_ct)</span><span class=\"fl-display\">\\quad+\\tfrac{mA_c}{2}[\\cos(\\omega_+t)+\\cos(\\omega_-t)].</span><p>Each voice component contributes offsets carrying its amplitude and phase. Passing only the first term leaves a constant envelope and no varying voice signal.</p><p><b>(c)</b> Phase velocity <span class=\"fl-inline\">\\omega/k</span> follows a crest. Group velocity <span class=\"fl-inline\">d\\omega/dk</span> describes a narrow envelope when distortion is small. Strongly frequency-dependent attenuation can reshape a peak. Energy transport is measured by flux, and the causal front marks the earliest response to a new disturbance. These need separate tests.</p><p><b>(d)</b> In the symmetric coupled pair, one displaced pendulum requires both normal modes,</p><span class=\"fl-display\">(1,0)=\\tfrac12(1,1)+\\tfrac12(1,-1).</span><p>Their phases advance at different rates, producing reversible exchange. All four cases require adding wave or mode amplitudes and then identifying the quantity being measured, such as intensity, an envelope or a physical coordinate.</p>",
  "review": "<ul><li><b>(a), 3:</b> 1 point for identifying the signed envelope's half angular-difference rate, 1 point for explaining the twice-per-cycle magnitude or intensity recurrence, and 1 point for the repaired result <i>f<sub>b</sub>=|f<sub>1</sub>-f<sub>2</sub>|</i>.</li><li><b>(b), 3:</b> 1 point for expanding AM into carrier plus two sidebands, 1 point for locating changing message information in sideband amplitudes and phases relative to the reference, and 1 point for concluding that a carrier-only filter loses the voice variation.</li><li><b>(c), 3:</b> 1 point for defining group velocity as <i>dω/dk</i>, 1 point for restricting its envelope or signal interpretation to narrow weakly distorted packets, and 1 point for distinguishing phase, group, reshaped-peak, energy, and causal-front velocities when loss or dispersion is strong.</li><li><b>(d), 3:</b> 1 point for decomposing one displaced pendulum into symmetric and antisymmetric modes, 1 point for connecting their splitting to physical-coordinate beating or energy transfer, and 1 point for stating the unifying principle of linear superposition with independently advancing modal phases.</li></ul><p><b>Acceptable alternatives.</b> A well-labeled diagram or phasor construction may replace part of the prose. Modern causal language beyond the chapter earns credit when it does not obscure the narrow-band result.</p><p><b>Common errors.</b> Common errors are merely marking claims false without repairing them, using angular-frequency difference as though it were hertz, saying sidebands are optional distortion, or defining any visibly simple initial condition as a normal mode.</p>"
 }
});
