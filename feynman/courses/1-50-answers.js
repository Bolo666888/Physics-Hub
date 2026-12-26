Feynman.add('1-50', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 4,
  "why": "<p>For an ideal periodic tone, every part of the trace repeats after the shortest positive interval <span class=\"fl-inline\">T</span>. Its fundamental frequency is <span class=\"fl-inline\">1/T</span>. A repeating trace can have several peaks within one period, so compare the whole pattern. An irregular noise trace generally has no single interval that makes successive copies coincide.</p>",
  "other": {
   "A": "<p>Periodic nonsinusoidal tones contain many harmonics.</p>",
   "B": "<p>Amplitude concerns level, not tonal organization.</p>",
   "C": "<p>A tone necessarily has spectral components.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 4,
  "why": "<p>Convert the shortest period from milliseconds to seconds before taking its reciprocal,</p><span class=\"fl-display\">T=2.50\\times10^{-3}\\,\\mathrm s,\\qquad</span><span class=\"fl-display\">f_0=\\frac1T=400\\,\\mathrm{Hz}.</span><p>Multiplying <span class=\"fl-inline\">400\\,\\mathrm{s^{-1}}</span> by <span class=\"fl-inline\">0.00250\\,\\mathrm s</span> gives one cycle, as required.</p>",
  "other": {
   "A": "<p>This treats milliseconds as seconds and does not invert.</p>",
   "B": "<p>At <span class=\"fl-inline\">250\\,\\mathrm{Hz}</span> one cycle takes <span class=\"fl-inline\">4.00\\,\\mathrm{ms}</span>.</p>",
   "D": "<p>At <span class=\"fl-inline\">2500\\,\\mathrm{Hz}</span> the period would be only <span class=\"fl-inline\">0.400\\,\\mathrm{ms}</span>.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 4,
  "why": "<p>At a fixed fundamental, changing the relative amplitudes of the harmonics changes the waveform within each period. For example, moving some mean square from the fundamental to the third harmonic can change tone quality while keeping the total rms level and period fixed.</p>",
  "other": {
   "A": "<p>The same fundamental means the same basic period.</p>",
   "C": "<p>The RMS levels were specified as equal.</p>",
   "D": "<p>Wave speed in the same medium is not set by instrument spectrum.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 4,
  "why": "<p>Both fixed endpoints are displacement nodes. In the fundamental they are consecutive nodes, so <span class=\"fl-inline\">L=\\lambda_1/2</span>. Therefore</p><span class=\"fl-display\">f_1=\\frac{c}{\\lambda_1}=\\frac{c}{2L}.</span><p>This is also the inverse of the time <span class=\"fl-inline\">2L/c</span> needed for a pulse to make a round trip along the string.</p>",
  "other": {
   "B": "<p>This misses the factor of two from the fixed-end half wavelength.</p>",
   "C": "<p>This is four times the correct fundamental.</p>",
   "D": "<p>This has units of time, not frequency.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 5,
  "why": "<p>With fixed wave speed, the round-trip time is proportional to the length. Halving the length halves that time, giving</p><span class=\"fl-display\">\\frac{f'_1}{f_1}=\\frac{c/[2(L/2)]}{c/(2L)}=2.</span><p>A fundamental at <span class=\"fl-inline\">220\\,\\mathrm{Hz}</span> would rise to <span class=\"fl-inline\">440\\,\\mathrm{Hz}</span> under this change.</p>",
  "other": {
   "B": "<p>To halve the frequency at constant speed one would have to double the vibrating length. The string here is shortened.</p>",
   "C": "<p>The period is a single round-trip distance divided by speed. Halving that distance doubles the frequency. A fourfold increase would require two successive halvings.</p>",
   "D": "<p>The fundamental must still fit half a wavelength between the endpoints. Bringing them closer reduces that wavelength.</p>"
  }
 },
 "MCQ-06": {
  "answer": "D",
  "page": 5,
  "why": "<p>An octave upward doubles the frequency. For example, <span class=\"fl-inline\">440/220=2</span>. The higher-to-lower frequency ratio is <span class=\"fl-inline\">2:1</span>, and the higher tone completes two cycles during one cycle of the lower tone.</p>",
  "other": {
   "A": "<p>This is the just perfect fifth.</p>",
   "B": "<p>This is the just perfect fourth.</p>",
   "C": "<p>This is a just major third.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 5,
  "why": "<p>An ascending just fifth has the higher-to-lower ratio <span class=\"fl-inline\">3/2</span>, giving</p><span class=\"fl-display\">f_{\\rm high}=\\tfrac32(440\\,\\mathrm{Hz})=660\\,\\mathrm{Hz}.</span><p>This lies between a just fourth at about <span class=\"fl-inline\">586.7\\,\\mathrm{Hz}</span> and the octave at <span class=\"fl-inline\">880\\,\\mathrm{Hz}</span>. The two tones complete three and two cycles in the same interval.</p>",
  "other": {
   "A": "<p>This uses the <i>5/4</i> major-third ratio.</p>",
   "B": "<p>This approximately uses <i>4/3</i>, a fourth.</p>",
   "D": "<p>The ratio <span class=\"fl-inline\">880/440=2</span> is an octave. A just fifth uses the smaller ratio <span class=\"fl-inline\">3/2</span>.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 5,
  "why": "<p>A periodic square wave is a concrete case. A symmetric unit square wave has a fundamental and successively weaker odd harmonics at <span class=\"fl-inline\">3f_0,5f_0,\\ldots</span>. Their sum can describe the flat parts of the trace. At an ideal jump the Fourier series approaches the midpoint of the two limiting values.</p>",
  "other": {
   "A": "<p>Nonsinusoidal shape does not prevent exact repetition.</p>",
   "C": "<p>A deterministic repeating waveform is not random.</p>",
   "D": "<p>Waveform shape does not imply point-dependent speed.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 6,
  "why": "<p>A constant multiplier passes through averaging, and the square acts on the multiplier as well as on the signal,</p><span class=\"fl-display\">\\langle(Kf)^2\\rangle=K^2\\langle f^2\\rangle.</span><p>Setting <span class=\"fl-inline\">K=3</span> gives a factor of nine. Taking a square root afterward gives a factor of three in rms amplitude.</p>",
  "other": {
   "A": "<p>This is the amplitude scaling, not mean-square scaling.</p>",
   "B": "<p>No square root applies to mean square.</p>",
   "D": "<p>A factor of <span class=\"fl-inline\">27</span> comes from cubing the scale factor. The time average here acts on <span class=\"fl-inline\">[3v(t)]^2=9v(t)^2</span>.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 6,
  "why": "<p>The common fundamental must divide all three frequencies and therefore also the difference <span class=\"fl-inline\">800-600=200</span> hertz. Test that upper limit,</p><span class=\"fl-display\">(600,800,1000)=200(3,4,5).</span><p>The indices share no factor above one. The shortest shared period is <span class=\"fl-inline\">1/200\\,\\mathrm s=5\\,\\mathrm{ms}</span> even when there is no spectral line at <span class=\"fl-inline\">200\\,\\mathrm{Hz}</span>.</p>",
  "other": {
   "A": "<p>The higher components are not integer multiples of 600.</p>",
   "B": "<p>This is a common divisor, but it is not the greatest one and therefore does not give the shortest common period.</p>",
   "C": "<p>The proposed fundamental exceeds every listed frequency. It is a multiple of <span class=\"fl-inline\">600</span> and <span class=\"fl-inline\">800</span> hertz, but <span class=\"fl-inline\">2400/1000=2.4</span> is not an integer.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 6,
  "why": "<p>Integrate the series over one period. Every nonconstant sine and cosine completes an integer number of cycles and integrates to zero. The constant term contributes <span class=\"fl-inline\">Ta_0</span>, giving</p><span class=\"fl-display\">a_0=\\frac1T\\int_0^T f(t)\\,dt.</span><p>In the alternative convention with constant term <span class=\"fl-inline\">a_0/2</span>, the symbol <span class=\"fl-inline\">a_0</span> would be twice the mean.</p>",
  "other": {
   "B": "<p>That belongs to a different constant-term convention.</p>",
   "C": "<p>A waveform may have a nonzero offset.</p>",
   "D": "<p>The fundamental has frequency <span class=\"fl-inline\">\\omega_0</span> and amplitude <span class=\"fl-inline\">\\sqrt{a_1^2+b_1^2}</span>. The constant coefficient has zero frequency.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 7,
  "why": "<p>The fundamental phase advances by one full turn in one period, so <span class=\"fl-inline\">\\omega_0T=2\\pi</span>. Divide by <span class=\"fl-inline\">T</span>,</p><span class=\"fl-display\">\\omega_0=\\frac{2\\pi}{T}=2\\pi f_0.</span><p>The ordinary frequency <span class=\"fl-inline\">f_0</span> counts cycles per second, while <span class=\"fl-inline\">\\omega_0</span> measures radians per second.</p>",
  "other": {
   "A": "<p>Dividing a period by <span class=\"fl-inline\">2\\pi</span> gives the time per radian. Angular frequency measures radians per unit time.</p>",
   "C": "<p>This has incorrect units and lacks <i>2π</i>.</p>",
   "D": "<p>This has time rather than inverse-time units.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 7,
  "why": "<p>The fifth harmonic completes five cycles while the fundamental completes one. Its period is <span class=\"fl-inline\">T/5</span>, giving <span class=\"fl-inline\">f_5=5/T=5f_0</span>. For example, the fifth harmonic of a <span class=\"fl-inline\">200\\,\\mathrm{Hz}</span> tone lies at <span class=\"fl-inline\">1000\\,\\mathrm{Hz}</span>.</p>",
  "other": {
   "B": "<p>This is a subharmonic, not the fifth harmonic.</p>",
   "C": "<p>Harmonic indexing is multiplicative, not an additive hertz offset.</p>",
   "D": "<p>The fifth harmonic completes five cycles in one fundamental period. A frequency <span class=\"fl-inline\">25f_0</span> would describe the twenty-fifth harmonic.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 7,
  "why": "<p>Expand the shifted cosine with <span class=\"fl-inline\">\\theta=n\\omega_0t</span>. Matching coefficients in <span class=\"fl-inline\">A_n\\cos(\\theta-\\phi_n)</span> gives</p><span class=\"fl-display\">a_n=A_n\\cos\\phi_n,\\qquad b_n=A_n\\sin\\phi_n.</span><p>Squaring and adding eliminates the phase. The nonnegative amplitude is <span class=\"fl-inline\">A_n=\\sqrt{a_n^2+b_n^2}</span>. A pair <span class=\"fl-inline\">(3,4)</span> therefore gives amplitude five.</p>",
  "other": {
   "A": "<p>A simple sum is not invariant under changing time origin.</p>",
   "B": "<p>This is amplitude squared, not amplitude.</p>",
   "D": "<p>Subtraction does not give the vector length.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 7,
  "why": "<p>Take a delay <span class=\"fl-inline\">g(t)=f(t-t_0)</span>. At harmonic <span class=\"fl-inline\">n</span> put <span class=\"fl-inline\">\\theta=n\\omega_0t_0</span> and expand the shifted sine and cosine,</p><span class=\"fl-display\">a'_n=a_n\\cos\\theta-b_n\\sin\\theta,</span><span class=\"fl-display\">b'_n=a_n\\sin\\theta+b_n\\cos\\theta.</span><p>This is a rotation. Squaring and adding cancels the mixed terms, leaving <span class=\"fl-inline\">(a'_n)^2+(b'_n)^2=a_n^2+b_n^2</span>. Reversing the shift reverses the rotation.</p>",
  "other": {
   "A": "<p>Translation in time does not change spectral frequencies.</p>",
   "B": "<p>One origin rarely makes all harmonic phases cosine-only.</p>",
   "C": "<p>Time averaging over a full period is translation invariant.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 8,
  "why": "<p>On the symmetric interval <span class=\"fl-inline\">[-T/2,T/2]</span>, an even <span class=\"fl-inline\">f(t)</span> times the odd function <span class=\"fl-inline\">\\sin(n\\omega_0t)</span> is odd. Contributions at <span class=\"fl-inline\">t</span> and <span class=\"fl-inline\">-t</span> cancel, so</p><span class=\"fl-display\">b_n=\\frac2T\\int_{-T/2}^{T/2}f(t)\\sin(n\\omega_0t)\\,dt=0.</span><p>The cosine at the first harmonic is itself even, so this symmetry still allows odd harmonic indices.</p>",
  "other": {
   "A": "<p>Cosines have even parity and can project onto an even waveform.</p>",
   "C": "<p>Even time symmetry and even harmonic index are different ideas.</p>",
   "D": "<p>An even function can have nonzero average.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 8,
  "why": "<p>Oddness gives <span class=\"fl-inline\">f(-t)=-f(t)</span>, so the integral of <span class=\"fl-inline\">f</span> over a symmetric period vanishes. Multiplying by an even cosine preserves oddness and gives <span class=\"fl-inline\">a_n=0</span> as well. An odd function can contain both <span class=\"fl-inline\">\\sin(\\omega_0t)</span> and <span class=\"fl-inline\">\\sin(2\\omega_0t)</span>, so its sine indices need not all be odd.</p>",
  "other": {
   "A": "<p>Odd functions are naturally represented by sines.</p>",
   "B": "<p>The constant projection is zero for an odd waveform.</p>",
   "C": "<p>Parity does not determine coefficient magnitudes.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 8,
  "why": "<p>Pair each point in the first half-period with its partner at <span class=\"fl-inline\">t+T/2</span>. The signal gains a factor <span class=\"fl-inline\">-1</span>. A sine or cosine of index <span class=\"fl-inline\">n</span> gains <span class=\"fl-inline\">(-1)^n</span>, so the paired projection has the multiplier</p><span class=\"fl-display\">1-(-1)^n.</span><p>This is zero for even <span class=\"fl-inline\">n</span>, including the constant at <span class=\"fl-inline\">n=0</span>. Odd-index terms can survive regardless of their phase.</p>",
  "other": {
   "B": "<p>Odd indices are compatible with the sign reversal.</p>",
   "C": "<p>The symmetry selects indices, not one universal phase.</p>",
   "D": "<p>Square and triangle waves satisfy the symmetry but contain many harmonics.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 8,
  "why": "<p>Compare <span class=\"fl-inline\">f=\\cos\\theta+\\tfrac12\\cos(2\\theta)</span> and <span class=\"fl-inline\">g=\\cos\\theta-\\tfrac12\\cos(2\\theta)</span>. The second harmonic has shifted by <span class=\"fl-inline\">\\pi</span>. At <span class=\"fl-inline\">\\theta=0</span> the values are <span class=\"fl-inline\">1.5</span> and <span class=\"fl-inline\">0.5</span>, while both mean squares are <span class=\"fl-inline\">(1+1/4)/2=5/8</span>. The harmonic magnitudes fix the mean square for a given mean, but relative phases affect the shape.</p>",
  "other": {
   "A": "<p>Amplitude spectrum alone does not determine the waveform.</p>",
   "B": "<p>Parseval depends on magnitudes, not phases.</p>",
   "D": "<p>Phase changes do not move spectral lines.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 9,
  "why": "<p>A delay means evaluating the old waveform at an earlier time. With <span class=\"fl-inline\">\\omega_0T=2\\pi</span>,</p><span class=\"fl-display\">\\cos[\\omega_0(t-T/4)]</span><span class=\"fl-display\">=\\cos(\\omega_0t-\\pi/2)=\\sin(\\omega_0t).</span><p>At the same delay the second harmonic shifts by <span class=\"fl-inline\">\\pi</span>, so it reverses sign. The phase shift scales with the harmonic index.</p>",
  "other": {
   "A": "<p>A sign reversal of the cosine requires a phase delay of <span class=\"fl-inline\">\\pi</span>, which takes <span class=\"fl-inline\">T/2</span>. A delay of <span class=\"fl-inline\">T/4</span> changes the phase by only <span class=\"fl-inline\">\\pi/2</span>.</p>",
   "C": "<p>That corresponds to the opposite quarter shift.</p>",
   "D": "<p>A time shift does not double frequency.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 9,
  "why": "<p>Match the fundamental and rms level before comparing the tones. At a fixed pitch, the relative strengths of the harmonics affect the tone's quality. Their phases also determine how the waveform is shaped within a period. A spectrum rich in upper harmonics can sound different from one dominated by its fundamental.</p>",
  "other": {
   "A": "<p>Temperature affects propagation but does not uniquely specify source quality.</p>",
   "C": "<p>The fundamental largely sets the perceived pitch of a harmonic tone. Relative strengths of overtones can change while that pitch stays the same.</p>",
   "D": "<p>One sample cannot describe tone quality.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 9,
  "why": "<p>The vocal folds provide a sequence of harmonics. The vocal tract filters them, with enhanced output near its resonance frequencies. These emphasized spectral regions are formants. Moving the tongue can shift them without requiring the vocal folds to change their fundamental.</p>",
  "other": {
   "A": "<p>Pitch source and tract resonance are distinct.</p>",
   "B": "<p>A formant is organized resonant emphasis.</p>",
   "D": "<p>Room sound speed is not the formant definition.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 9,
  "why": "<p>Let the lower fundamental be <span class=\"fl-inline\">f</span> and the upper <span class=\"fl-inline\">3f/2</span>. For equal partial frequencies the harmonic indices must satisfy <span class=\"fl-inline\">nf=m(3f/2)</span>, or <span class=\"fl-inline\">2n=3m</span>. The smallest positive pair is <span class=\"fl-inline\">n=3,m=2</span>. For instance, the third harmonic of <span class=\"fl-inline\">200\\,\\mathrm{Hz}</span> and second of <span class=\"fl-inline\">300\\,\\mathrm{Hz}</span> coincide at <span class=\"fl-inline\">600\\,\\mathrm{Hz}</span>.</p>",
  "other": {
   "B": "<p>The second harmonics remain in ratio <i>3:2</i>.</p>",
   "C": "<p>If the lower fundamental is <span class=\"fl-inline\">f</span>, the third harmonic of the upper is <span class=\"fl-inline\">3(3f/2)=9f/2</span>. This cannot coincide with <span class=\"fl-inline\">f</span>.</p>",
   "D": "<p>A rational ratio produces repeated common multiples.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 10,
  "why": "<p>The relative phase changes by <span class=\"fl-inline\">2\\pi(443-440)</span> radians each second, so alignment recurs every <span class=\"fl-inline\">1/3</span> second. For equal amplitudes the sum is proportional to</p><span class=\"fl-display\">\\cos(2\\pi\\,1.5t)\\cos(2\\pi\\,441.5t)</span><p>with <span class=\"fl-inline\">t</span> in seconds. Each sign of the slow cosine gives a loudness maximum, so the beat frequency is <span class=\"fl-inline\">3\\,\\mathrm{Hz}</span>.</p>",
  "other": {
   "A": "<p>This is the sum frequency, not the beat rate.</p>",
   "B": "<p>The arithmetic mean <span class=\"fl-inline\">441.5\\ \\mathrm{Hz}</span> sets the fast oscillation in the sum identity. Beat maxima recur when the two phases gain one full turn on each other.</p>",
   "C": "<p>This doubles the ordinary envelope-peak rate.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 10,
  "why": "<p>The lowest frequency occupies four equal units in the ratio. One unit is <span class=\"fl-inline\">200/4=50</span> hertz. The three frequencies are</p><span class=\"fl-display\">50(4,5,6)\\,\\mathrm{Hz}=(200,250,300)\\,\\mathrm{Hz}.</span><p>Relative to the lowest they have factors <span class=\"fl-inline\">1</span>, <span class=\"fl-inline\">5/4</span> and <span class=\"fl-inline\">3/2</span>.</p>",
  "other": {
   "A": "<p>These values do not follow 4:5:6.</p>",
   "B": "<p>Dividing by <span class=\"fl-inline\">50\\ \\mathrm{Hz}</span> gives the pattern <span class=\"fl-inline\">4,6,8</span>. It skips the required fifth multiple and adds an eighth.</p>",
   "D": "<p>The integers are ratios, not hertz increments.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 10,
  "why": "<p>Let <span class=\"fl-inline\">r</span> be the multiplier for one ascending semitone. Twelve identical steps double the frequency, so</p><span class=\"fl-display\">r^{12}=2,\\qquad r=2^{1/12}\\simeq1.05946.</span><p>Thus each step raises frequency by about <span class=\"fl-inline\">5.95\\%</span> of the current value.</p>",
  "other": {
   "A": "<p>Equal pitch steps are logarithmic, not equal additive fractions.</p>",
   "C": "<p>This does not yield an octave after twelve steps.</p>",
   "D": "<p>This is a just fifth, not a semitone.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 10,
  "why": "<p>Multiply seven successive semitone ratios to find the pitch ratio,</p><span class=\"fl-display\">(2^{1/12})^7=2^{7/12}\\simeq1.49831.</span><p>This is slightly below the just ratio <span class=\"fl-inline\">1.5</span>. Starting at <span class=\"fl-inline\">440\\,\\mathrm{Hz}</span> gives about <span class=\"fl-inline\">659.26\\,\\mathrm{Hz}</span> instead of exactly <span class=\"fl-inline\">660\\,\\mathrm{Hz}</span>.</p>",
  "other": {
   "A": "<p>Frequency ratios do not add linearly this way.</p>",
   "B": "<p>Successive intervals multiply rather than add.</p>",
   "C": "<p>The value is close to but not exactly the just fifth.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 11,
  "why": "<p>A vibrating source transmits a periodic force through a coupling path such as the air or a common support. If a component lies near a natural frequency and acts on the corresponding mode, successive cycles can build up a large response. Damping limits that response.</p>",
  "other": {
   "B": "<p>Mass equality alone does not ensure resonance.</p>",
   "C": "<p>Large damping dissipates the transferred energy quickly. A strong resonant response requires energy to accumulate over successive cycles.</p>",
   "D": "<p>Resonance selects rather than necessarily removes components.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 11,
  "why": "<p>With fundamentals in the ratio <span class=\"fl-inline\">3:2</span>, the lower tone's third harmonic coincides with the higher tone's second. Small detuning can produce beats between those partials. The effect depends on how strong the partials are, and a listener's judgment also depends on context and experience.</p>",
  "other": {
   "B": "<p>Physics does not establish a universal aesthetic command.</p>",
   "C": "<p>The mechanism does involve spectral relationships.</p>",
   "D": "<p>Frequency ratios determine where harmonic components coincide. They alone do not determine how each listener evaluates that sound.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 11,
  "why": "<p>Suppose two sources share a <span class=\"fl-inline\">100\\,\\mathrm{Hz}</span> fundamental. One resonant envelope emphasizes components near <span class=\"fl-inline\">500\\,\\mathrm{Hz}</span> and the other near <span class=\"fl-inline\">800\\,\\mathrm{Hz}</span>. This favors the fifth harmonic in one case and the eighth in the other, allowing different tone qualities with the same pitch.</p>",
  "other": {
   "A": "<p>Changing the formant envelope changes which harmonics stand out. That spectral difference can distinguish sounds with identical fundamental frequency.</p>",
   "C": "<p>Linear sound speed is set mainly by the medium.</p>",
   "D": "<p>Formant envelopes operate on spectral components.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 12,
  "why": "<p>Multiply the series by <span class=\"fl-inline\">\\cos(n\\omega_0t)</span> and integrate over one period. For <span class=\"fl-inline\">n&gt;0</span> only the matching cosine survives. Its squared norm is <span class=\"fl-inline\">T/2</span>, so</p><span class=\"fl-display\">\\int_0^T f(t)\\cos(n\\omega_0t)\\,dt=\\frac T2a_n.</span><p>Solving gives the factor <span class=\"fl-inline\">2/T</span>. A test input <span class=\"fl-inline\">f(t)=\\cos(n\\omega_0t)</span> then returns <span class=\"fl-inline\">a_n=1</span>.</p>",
  "other": {
   "A": "<p>This is too small by a factor of two for nonzero real harmonics.</p>",
   "B": "<p>This gives the mean times <i>T</i>, not a harmonic coefficient.</p>",
   "D": "<p>This computes a scaled mean square and omits the basis function.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 12,
  "why": "<p>Put <span class=\"fl-inline\">\\theta=\\omega_0t</span>. The product formula gives</p><span class=\"fl-display\">2\\cos(m\\theta)\\cos(n\\theta)</span><span class=\"fl-display\">=\\cos[(m-n)\\theta]+\\cos[(m+n)\\theta].</span><p>For distinct positive indices both terms complete nonzero integer numbers of cycles in <span class=\"fl-inline\">T</span>. Each integrates to zero, so the original product does too.</p>",
  "other": {
   "A": "<p>That is the norm of the constant basis.</p>",
   "B": "<p>This applies when the two cosine indices are equal.</p>",
   "C": "<p>Orthogonality does not grow with index product.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 12,
  "why": "<p>The square splits into a constant and a double-frequency part,</p><span class=\"fl-display\">\\cos^2(n\\omega_0t)=\\frac{1+\\cos(2n\\omega_0t)}{2}.</span><p>The constant integrates to <span class=\"fl-inline\">T/2</span>. The cosine completes <span class=\"fl-inline\">2n</span> cycles and contributes zero. This explains the factor of two in the nonzero harmonic coefficient formulas.</p>",
  "other": {
   "A": "<p>A squared real function is nonnegative and not identically zero.</p>",
   "B": "<p>This is twice the correct harmonic norm.</p>",
   "C": "<p>This is four times the correct value.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 12,
  "why": "<p>Conjugate the coefficient integral. The real input stays fixed while the exponential changes sign in its phase,</p><span class=\"fl-display\">c_n^*=\\frac1T\\int_0^T f(t)e^{in\\omega_0t}\\,dt=c_{-n}.</span><p>Thus terms with opposite indices add to <span class=\"fl-inline\">2\\operatorname{Re}(c_ne^{in\\omega_0t})</span>, a real number. The zero-index coefficient is real on its own.</p>",
  "other": {
   "A": "<p>Negative frequencies supply the conjugate partners.</p>",
   "B": "<p>That special relation is not the general reality condition.</p>",
   "D": "<p>Real signals can have nonzero harmonic phases.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 13,
  "why": "<p>With the positive exponential in synthesis the positive-index coefficient is</p><span class=\"fl-display\">c_n=\\frac{a_n-ib_n}{2}=\\frac{6+8i}{2}=3+4i.</span><p>The conjugate is <span class=\"fl-inline\">c_{-n}=3-4i</span>. To check the sine sign, put <span class=\"fl-inline\">\\theta=n\\omega_0t</span> and reconstruct the pair,</p><span class=\"fl-display\">2\\operatorname{Re}[(3+4i)e^{i\\theta}]=6\\cos\\theta-8\\sin\\theta.</span>",
  "other": {
   "A": "<p>This omits the factor one half and uses the real coefficients directly.</p>",
   "C": "<p>This would follow from the opposite exponential-sign convention, not the convention stated in the stem.</p>",
   "D": "<p>This is the real harmonic amplitude, not the complex coefficient.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 13,
  "why": "<p>At an ordinary jump, the symmetric Fourier partial sums approach the midpoint of the two one-sided limits,</p><span class=\"fl-display\">\\frac{f(t_0^-)+f(t_0^+)}2=\\frac{2+8}{2}=5.</span><p>The value assigned at the jump itself does not enter the coefficient integrals.</p>",
  "other": {
   "B": "<p>The series does not generally choose only the left limit.</p>",
   "C": "<p>The series does not generally choose only the right limit.</p>",
   "D": "<p>The theorem uses the average, not the sum.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 13,
  "why": "<p>Each coefficient integrates the function against a bounded sine, cosine or constant. Changing a finite value at one point per period contributes zero area in all of these integrals. This includes the mean. A pulse of finite duration would generally affect the coefficients.</p>",
  "other": {
   "A": "<p>An isolated point contributes no finite area.</p>",
   "B": "<p>The mean is also an integral and is unchanged.</p>",
   "D": "<p>The new value repeats at the same point of every cycle, so <span class=\"fl-inline\">T</span> is still a period.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 13,
  "why": "<p>Odd symmetry eliminates the mean and all cosines. With <span class=\"fl-inline\">+1</span> on the positive half-period, the sine projection is</p><span class=\"fl-display\">b_n=\\frac4T\\int_0^{T/2}\\sin(n\\omega_0t)\\,dt</span><span class=\"fl-display\">=\\frac{2}{n\\pi}[1-(-1)^n].</span><p>Thus even indices vanish as half-wave antisymmetry predicts. The odd coefficients are <span class=\"fl-inline\">4/(n\\pi)</span> and decrease as <span class=\"fl-inline\">1/n</span>.</p>",
  "other": {
   "A": "<p>This conflicts with both parity and half-wave symmetry.</p>",
   "B": "<p>Coefficients decay as <i>1/n</i> and even ones vanish.</p>",
   "C": "<p>The waveform has zero mean and substantial oscillation.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 14,
  "why": "<p>Near a jump the largest peak moves closer to the discontinuity as higher harmonics are added. Its height above the upper plateau approaches about <span class=\"fl-inline\">8.95\\%</span> of the jump. For a jump from <span class=\"fl-inline\">-1</span> to <span class=\"fl-inline\">+1</span> the limiting peak is about <span class=\"fl-inline\">1.179</span>. The shrinking width allows the integrated squared error to fall even as that peak persists.</p>",
  "other": {
   "A": "<p>The overshoot approaches a finite fraction of jump height.</p>",
   "C": "<p>No finite continuous sum reproduces an exact jump.</p>",
   "D": "<p>The partial sums use harmonics of the same base frequency. Adding terms changes the resolution near the jump.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 14,
  "why": "<p>A centered pulse of height <span class=\"fl-inline\">A</span> occupies <span class=\"fl-inline\">-DT/2&lt;t&lt;DT/2</span>. For <span class=\"fl-inline\">n&gt;0</span>, integrating the cosine over the pulse gives</p><span class=\"fl-display\">a_n=\\frac{2A}{n\\pi}\\sin(n\\pi D).</span><p>This vanishes when <span class=\"fl-inline\">nD</span> is an integer. For <span class=\"fl-inline\">D=1/3</span> the missing indices are <span class=\"fl-inline\">3,6,9,\\ldots</span>. The mean <span class=\"fl-inline\">AD</span> is separate, and the sines vanish by even symmetry.</p>",
  "other": {
   "B": "<p>Positive index and duty cycle do not satisfy this and it does not follow from the sine.</p>",
   "C": "<p>Zeros recur at all integer values of <i>nD</i>.</p>",
   "D": "<p>Irrationality is not the sine-zero condition.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 14,
  "why": "<p>Compute the mean square over a whole period. Products of distinct harmonics average to zero. The constant contributes its full square, while the squared sine and cosine each average to <span class=\"fl-inline\">1/2</span>,</p><span class=\"fl-display\">\\langle f^2\\rangle=a_0^2+\\tfrac12\\sum_{n\\ge1}(a_n^2+b_n^2).</span><p>For <span class=\"fl-inline\">f=3+4\\cos(\\omega_0t)</span> this gives <span class=\"fl-inline\">9+8=17</span>, which also follows by expanding the square directly.</p>",
  "other": {
   "A": "<p>Energy bookkeeping is quadratic, not a signed coefficient sum.</p>",
   "B": "<p>Both the DC and nonzero-harmonic normalizations are reversed.</p>",
   "C": "<p>A nonzero waveform has positive mean square.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 14,
  "why": "<p>The two terms are in quadrature at the same frequency. The resultant amplitude is <span class=\"fl-inline\">\\sqrt{6^2+8^2}=10</span>. Squaring the waveform and averaging removes the cross term and gives</p><span class=\"fl-display\">\\langle f^2\\rangle=\\frac{6^2+8^2}{2}=50.</span><p>The rms value is <span class=\"fl-inline\">\\sqrt{50}=10/\\sqrt2</span>, about <span class=\"fl-inline\">7.07</span>.</p>",
  "other": {
   "A": "<p>This adds coefficients rather than combining quadratically.</p>",
   "C": "<p>This is peak harmonic amplitude, not RMS.</p>",
   "D": "<p>This has no basis in the coefficient squares.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 15,
  "why": "<p>A harmonic of amplitude <span class=\"fl-inline\">A_n</span> has coefficients <span class=\"fl-inline\">A_n\\cos\\phi_n</span> and <span class=\"fl-inline\">A_n\\sin\\phi_n</span>. Their squares sum to <span class=\"fl-inline\">A_n^2</span> for any phase. Its contribution to the mean square is always <span class=\"fl-inline\">A_n^2/2</span>. The mean term also stays fixed, so the waveform can change shape while retaining the same total mean square.</p>",
  "other": {
   "A": "<p>Phase rotation does not add energy.</p>",
   "B": "<p>Nonzero harmonic magnitudes retain positive mean square.</p>",
   "D": "<p>A periodic phase-shifted sum still has a defined mean square.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 15,
  "why": "<p>For the alternating unit square wave <span class=\"fl-inline\">f^2=1</span> except at the jumps. The nonzero sine coefficients have magnitude <span class=\"fl-inline\">4/(n\\pi)</span> for positive odd <span class=\"fl-inline\">n</span>. Parseval gives</p><span class=\"fl-display\">1=\\frac12\\sum_{n\\ {\\rm odd}}\\left(\\frac4{n\\pi}\\right)^2</span><span class=\"fl-display\">=\\frac8{\\pi^2}\\sum_{n\\ {\\rm odd}}\\frac1{n^2}.</span><p>Multiplying by <span class=\"fl-inline\">\\pi^2/8</span> yields the dimensionless odd reciprocal-square sum.</p>",
  "other": {
   "B": "<p>The harmonic series over odd reciprocals diverges and is not the energy sum.</p>",
   "C": "<p>This reverses and changes the convergent quantity.</p>",
   "D": "<p>Higher odd reciprocal squares add a positive amount beyond one.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 15,
  "why": "<p>Integrate <span class=\"fl-inline\">g</span> and <span class=\"fl-inline\">g^2</span> over <span class=\"fl-inline\">[0,T]</span> and divide by <span class=\"fl-inline\">T</span>. The mean is <span class=\"fl-inline\">a_0=T^2/12</span> and <span class=\"fl-inline\">\\langle g^2\\rangle=T^4/80</span>. Reflection about <span class=\"fl-inline\">T/2</span> eliminates the sine coefficients. With <span class=\"fl-inline\">q=2\\pi n/T</span>, integrating by parts twice gives</p><span class=\"fl-display\">a_n=\\frac2T\\int_0^T g(t)\\cos(qt)\\,dt</span><span class=\"fl-display\">=\\frac4{q^2}=\\frac{T^2}{\\pi^2n^2}.</span><p>The boundary contribution comes from <span class=\"fl-inline\">g'(T)-g'(0)=2T</span>. Subtract the squared mean in Parseval and divide by <span class=\"fl-inline\">T^4</span>,</p><span class=\"fl-display\">\\frac1{80}-\\frac1{144}=\\frac1{2\\pi^4}\\sum_{n=1}^\\infty\\frac1{n^4}.</span><p>The left side is <span class=\"fl-inline\">1/180</span>, so the sum is <span class=\"fl-inline\">\\pi^4/90</span>.</p>",
  "other": {
   "A": "<p>This is the separate identity obtained from the odd square wave.</p>",
   "B": "<p>Each coefficient scales as <span class=\"fl-inline\">1/n^2</span>. Its square gives a fourth-power sum, whereas <span class=\"fl-inline\">\\pi^2/6</span> is the reciprocal-square sum.</p>",
   "D": "<p>This mismatches the power in the summand with the value of the series.</p>"
  }
 },
 "MCQ-46": {
  "answer": "B",
  "page": 15,
  "why": "<p>For a pure resistance, <span class=\"fl-inline\">i(t)=v(t)/R</span>. Multiply voltage and current first, then average,</p><span class=\"fl-display\">P_{\\rm av}=\\langle vi\\rangle=\\frac{\\langle v^2\\rangle}{R}=\\frac{V_{\\rm rms}^2}{R}.</span><p>Volts squared divided by ohms gives watts. A zero-mean alternating voltage still heats the resistor.</p>",
  "other": {
   "A": "<p>Mean voltage is not enough for AC power.</p>",
   "C": "<p>This is the current-form relation applied to voltage.</p>",
   "D": "<p>Divide the rms voltage by <span class=\"fl-inline\">R</span> once to get rms current. A second division gives amperes per ohm, while the power requires multiplying rms voltage by rms current.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 16,
  "why": "<p>The linear term averages to zero, while the square of the input has both a constant and a second harmonic,</p><span class=\"fl-display\">y=K\\cos(\\omega t)+\\frac{K\\epsilon}{2}[1+\\cos(2\\omega t)].</span><p>The nonzero mean <span class=\"fl-inline\">K\\epsilon/2</span> generated from an alternating input is the rectified component.</p>",
  "other": {
   "A": "<p>Dispersion is frequency-dependent propagation, not production of a mean value.</p>",
   "B": "<p>Resonance concerns enhanced response near a natural frequency.</p>",
   "C": "<p>Diffraction is wave spreading and does not name this nonlinear DC shift.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 16,
  "why": "<p>Apply the product identity with <span class=\"fl-inline\">\\omega_\\pm=\\omega_c\\pm\\omega_m</span>,</p><span class=\"fl-display\">\\cos(\\omega_ct)\\cos(\\omega_mt)</span><span class=\"fl-display\">=\\tfrac12[\\cos(\\omega_-t)+\\cos(\\omega_+t)].</span><p>The two lines are equally spaced about the carrier. The pure product contains no separate line at <span class=\"fl-inline\">\\omega_c</span>.</p>",
  "other": {
   "A": "<p>The product of two nonzero-frequency cosines has no DC term unless their frequencies coincide.</p>",
   "B": "<p>That frequency comes from squaring the carrier, not multiplying it by the modulation tone.</p>",
   "D": "<p>The modulation frequency controls the envelope but the product spectrum lies around the carrier.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 16,
  "why": "<p>A mixer multiplies two inputs. For instance, a <span class=\"fl-inline\">1\\,\\mathrm{kHz}</span> tone and a <span class=\"fl-inline\">100\\,\\mathrm{kHz}</span> carrier produce <span class=\"fl-inline\">99</span> and <span class=\"fl-inline\">101</span> kilohertz. At the receiver, mixing either sideband with the <span class=\"fl-inline\">100\\,\\mathrm{kHz}</span> reference gives a <span class=\"fl-inline\">1\\,\\mathrm{kHz}</span> difference component. Low-pass filtering keeps the recovered message and rejects the high-frequency sums.</p>",
  "other": {
   "B": "<p>A time-invariant linear resistor cannot mix frequencies or translate the carrier to baseband.</p>",
   "C": "<p>The wanted audio is obtained precisely from an appropriate difference or envelope component.</p>",
   "D": "<p>Electrical nonlinear circuits routinely generate and detect modulated signals.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 17,
  "why": "<p>A quadratic response contains <span class=\"fl-inline\">A^2\\cos^2(\\omega t)</span>, which produces a line at <span class=\"fl-inline\">2\\omega</span>. With two inputs the cross term produces their sum and difference frequencies. Audio distortion and optical second-harmonic generation both illustrate these new components. In the weak quadratic regime doubling the drive amplitude quadruples the second-harmonic amplitude, an experimental check on the mechanism.</p>",
  "other": {
   "A": "<p>A perfectly linear device does not create new spectral lines, and nonlinear optics can raise frequency through harmonic generation.</p>",
   "C": "<p>Nonlinearity generally creates organized combination frequencies rather than erasing the spectrum.</p>",
   "D": "<p>Strict proportionality is the linear case; these effects arise from higher powers of the input.</p>"
  }
 },
 "FRQ-01": {
  "page": 20,
  "why": "<p><b>(a)</b> The shortest period is <span class=\"fl-inline\">4.00\\times10^{-3}\\,\\mathrm s</span>. The fundamental and harmonic frequencies follow from</p><span class=\"fl-display\">f_0=\\frac1T=250\\,\\mathrm{Hz},\\qquad f_n=n f_0.</span><p>Indices <span class=\"fl-inline\">1,2,4</span> therefore correspond to <span class=\"fl-inline\">250</span>, <span class=\"fl-inline\">500</span> and <span class=\"fl-inline\">1000</span> hertz. Their angular frequencies are <span class=\"fl-inline\">2\\pi</span> times these values in radians per second.</p><p><b>(b)</b> Each term repeats after <span class=\"fl-inline\">T</span> because its phase advances by <span class=\"fl-inline\">2\\pi n</span>. The nonzero first harmonic rules out a smaller common period. A missing third harmonic simply gives zero projection onto the <span class=\"fl-inline\">750\\,\\mathrm{Hz}</span> sine and cosine.</p><p><b>(c)</b> Write the scaled waveform as <span class=\"fl-inline\">p'=3p</span>. The ratios <span class=\"fl-inline\">A_2/A_1=0.40</span> and <span class=\"fl-inline\">A_4/A_1=0.20</span> are unchanged, as are the frequencies, phases and normalized steady waveform. The levels obey</p><span class=\"fl-display\">p'_{\\rm rms}=3p_{\\rm rms},\\qquad \\langle p'^2\\rangle=9\\langle p^2\\rangle.</span><p>Any intensity proportional to the mean square at fixed impedance increases ninefold.</p><p><b>(d)</b> A real note contains a transient attack and decay, slow modulation, noise, and possible pitch drift, so one exact Fourier series is most accurate for a selected sustained interval. A time-frequency or short-window analysis is needed for evolution. The idealization remains useful because it separates stable harmonic organization from the transient details.</p>",
  "review": "<ul><li><b>(a), 3:</b> Converts <i>4.00 ms</i> to seconds and obtains <i>f<sub>0</sub>=250 Hz</i> (1); identifies indices <i>1,2,4</i> (1); lists <i>250,500,1000 Hz</i> with units (1).</li><li><b>(b), 3:</b> States that zero coefficients are allowed (1); notes that index one fixes the shortest period <i>T</i> (1); distinguishes a missing harmonic from loss of periodicity or randomness (1).</li><li><b>(c), 3:</b> States that frequencies and normalized amplitude ratios are unchanged (1); states RMS is multiplied by three (1); states mean square or proportional intensity is multiplied by nine (1).</li><li><b>(d), 3:</b> Names attack/decay or another transient feature (1); names noise, modulation, or drift (1); explains why a sustained-window Fourier model remains useful or why time-frequency analysis is needed (1).</li></ul><p><b>Acceptable alternatives.</b> Ordinary or angular frequencies earn full credit if the conversion is explicit. A careful statement that hearing can change with level despite unchanged normalized source spectrum is welcome.</p><p><b>Common errors.</b> Common errors are reading milliseconds as seconds, adding rather than multiplying harmonic indices, claiming one missing harmonic makes noise, or scaling energy linearly with amplitude.</p>"
 },
 "FRQ-02": {
  "page": 21,
  "why": "<p><b>(a)</b> A traveling disturbance covers <span class=\"fl-inline\">L</span> in a time <span class=\"fl-inline\">L/c</span>. At a fixed end its displacement inverts. After two reflections it has traveled <span class=\"fl-inline\">2L</span> and its original sign is restored. The fundamental period is</p><span class=\"fl-display\">T_1=\\frac{2L}{c}=\\frac{1.300\\,\\mathrm m}{260\\,\\mathrm{m/s}}</span><span class=\"fl-display\">=5.00\\times10^{-3}\\,\\mathrm s.</span><p><b>(b)</b> A standing wave contains <span class=\"fl-inline\">n</span> half-wavelengths over the length, so</p><span class=\"fl-display\">\\lambda_n=\\frac{2L}{n},\\qquad f_n=\\frac{nc}{2L}.</span><p>For <span class=\"fl-inline\">n=1</span> the results are <span class=\"fl-inline\">1.30\\,\\mathrm m</span> and <span class=\"fl-inline\">200\\,\\mathrm{Hz}</span>. For <span class=\"fl-inline\">n=5</span> they are <span class=\"fl-inline\">0.260\\,\\mathrm m</span> and <span class=\"fl-inline\">1000\\,\\mathrm{Hz}</span>. Both products give <span class=\"fl-inline\">260\\,\\mathrm{m/s}</span>.</p><p><b>(c)</b> Halving the vibrating length halves every allowed wavelength. If tension and mass per length stay fixed, so does the wave speed. Therefore <span class=\"fl-inline\">f'_n/f_n=L/(L/2)=2</span>. The new fundamental and fifth harmonic are <span class=\"fl-inline\">400</span> and <span class=\"fl-inline\">2000</span> hertz.</p><p><b>(d)</b> The result assumes small displacement, uniform tension and density, ideal fixed ends, negligible damping, and nondispersive wave speed. Real bending stiffness makes phase speed depend on frequency and commonly sharpens upper partials, so their frequencies can lie above exact integer multiples even though confined modes still exist.</p>",
  "review": "<ul><li><b>(a), 3:</b> Identifies round-trip distance <i>2L</i> (1); writes <i>T<sub>1</sub>=2L/c</i> (1); obtains <i>5.00 ms</i> (1).</li><li><b>(b), 3:</b> Obtains <i>f<sub>1</sub>=200 Hz</i> and <i>f<sub>5</sub>=1000 Hz</i> (1); obtains <i>λ<sub>1</sub>=1.30 m</i> (1); obtains <i>λ<sub>5</sub>=0.260 m</i> and checks <i>fλ=c</i> (1).</li><li><b>(c), 3:</b> Uses <i>f<sub>n</sub>=nc/(2L)</i> or an equivalent inverse-length argument (1); states every modal frequency doubles (1); gives new values <i>400</i> and <i>2000 Hz</i> or states wavelengths halve (1).</li><li><b>(d), 3:</b> States at least two ideal assumptions such as small displacement, uniform tension/density, fixed ends, or weak damping (1); identifies stiffness as dispersive (1); explains that upper partials can be sharper than exact integer multiples (1).</li></ul><p><b>Acceptable alternatives.</b> A half-wavelength standing-wave derivation is equivalent to the round-trip derivation. Any three relevant assumptions earn full credit.</p><p><b>Common errors.</b> Common errors are missing the round-trip factor two, confusing wavelength with length, dividing the fifth frequency by five, or claiming length changes wave speed under the stated condition.</p>"
 },
 "FRQ-03": {
  "page": 21,
  "why": "<p><b>(a)</b> Multiply the lower frequency <span class=\"fl-inline\">f=264\\,\\mathrm{Hz}</span> by each interval ratio. In ascending order the results are</p><span class=\"fl-display\">f_{\\rm third}=\\tfrac54 f=330\\,\\mathrm{Hz},</span><span class=\"fl-display\">f_{\\rm fifth}=\\tfrac32 f=396\\,\\mathrm{Hz},</span><span class=\"fl-display\">f_{\\rm octave}=2f=528\\,\\mathrm{Hz}.</span><p>A different starting frequency rescales all the values while preserving the ratios.</p><p><b>(b)</b> For the fifth, solve <span class=\"fl-inline\">nf=m(3f/2)</span> for the smallest positive integers. This gives <span class=\"fl-inline\">n=3</span>, <span class=\"fl-inline\">m=2</span>, so</p><span class=\"fl-display\">3(264)=2(396)=792</span><p>in hertz. Further coincidences occur at multiples of <span class=\"fl-inline\">792\\,\\mathrm{Hz}</span>.</p><p><b>(c)</b> For the major third the matching equation is <span class=\"fl-inline\">4n=5m</span>, giving <span class=\"fl-inline\">n=5</span>, <span class=\"fl-inline\">m=4</span>. Thus <span class=\"fl-inline\">5(264)=4(330)=1320</span> in hertz. The coincidence now involves higher partials, so their presence and strength matter.</p><p><b>(d)</b> Coincident partials can promote spectral fusion, while nearby unresolved partials can beat or feel rough. This is a testable physical mechanism, not a universal aesthetic proof. Spectral envelope, level, auditory filtering, musical context, experience, and culture all influence reported consonance.</p>",
  "review": "<ul><li><b>(a), 3:</b> Obtains octave <i>528 Hz</i> (1); fifth <i>396 Hz</i> (1); major third <i>330 Hz</i> with multiplicative-ratio reasoning (1).</li><li><b>(b), 3:</b> Computes the lower note's third harmonic <i>792 Hz</i> (1); computes the upper note's second harmonic <i>792 Hz</i> (1); identifies their equality as the low-order coincidence (1).</li><li><b>(c), 3:</b> Computes the lower note's fifth harmonic <i>1320 Hz</i> (1); computes the upper note's fourth harmonic <i>1320 Hz</i> (1); identifies that this coincidence occurs at higher order than the fifth's (1).</li><li><b>(d), 3:</b> Connects exact coincidences or near coincidences to fusion, beating, or roughness (1); notes dependence on actual partial amplitudes or auditory filtering (1); rejects a universal aesthetic conclusion and names context, experience, or culture (1).</li></ul><p><b>Acceptable alternatives.</b> Any correct higher common multiple may replace the listed coincidence if harmonic orders are identified. Reduced-ratio reasoning earns full credit.</p><p><b>Common errors.</b> Common errors are adding ratio numbers in hertz, swapping upper and lower harmonic orders, assuming every source contains equally strong harmonics, or presenting a physical correlation as a mandatory musical judgment.</p>"
 },
 "FRQ-04": {
  "page": 22,
  "why": "<p><b>(a)</b> Each nonconstant harmonic averages to zero over a full period. The mean is <span class=\"fl-inline\">a_0=1</span>. The remaining nonzero coefficients are <span class=\"fl-inline\">a_1=3</span>, <span class=\"fl-inline\">b_1=-4</span> and <span class=\"fl-inline\">a_2=2</span>. The sign of <span class=\"fl-inline\">b_1</span> records phase information.</p><p><b>(b)</b> With <span class=\"fl-inline\">A_1\\cos(\\omega_0t-\\phi_1)</span>, expansion gives <span class=\"fl-inline\">a_1=A_1\\cos\\phi_1</span> and <span class=\"fl-inline\">b_1=A_1\\sin\\phi_1</span>. Hence</p><span class=\"fl-display\">A_1=\\sqrt{3^2+(-4)^2}=5,</span><span class=\"fl-display\">\\phi_1=\\operatorname{atan2}(-4,3)\\simeq-0.9273\\,\\mathrm{rad}.</span><p>The fourth quadrant gives the required positive cosine and negative sine coefficients.</p><p><b>(c)</b> The mean contributes its full square. Each harmonic pair contributes half its squared amplitude,</p><span class=\"fl-display\">\\langle f^2\\rangle=1^2+\\tfrac12[3^2+(-4)^2+2^2]</span><span class=\"fl-display\">=15.5,\\qquad f_{\\rm rms}=\\sqrt{15.5}\\simeq3.94.</span><p><b>(d)</b> A delay <span class=\"fl-inline\">t_0</span> adds <span class=\"fl-inline\">n\\omega_0t_0</span> to <span class=\"fl-inline\">\\phi_n</span> in this convention. It rotates each coefficient pair and shifts peak times, preserving the mean, all frequencies, the harmonic magnitudes and the total mean square.</p>",
  "review": "<ul><li><b>(a), 3:</b> States <i>a<sub>0</sub>=1</i> (1); states <i>a<sub>1</sub>=3,b<sub>1</sub>=-4,a<sub>2</sub>=2</i> (1); correctly treats the remaining displayed coefficients as zero (1).</li><li><b>(b), 3:</b> Computes <i>A<sub>1</sub>=5</i> (1); uses a quadrant-aware phase relation (1); gives <i>φ<sub>1</sub>=atan2(-4,3)≈-0.9273 rad</i> or an equivalent angle under a stated convention (1).</li><li><b>(c), 3:</b> Writes the correctly normalized Parseval sum (1); obtains <span class=\"fl-inline\">\\langle f^2\\rangle=15.5</span> (1); obtains <i>f<sub>rms</sub>=√(15.5)≈3.94</i> (1).</li><li><b>(d), 3:</b> States that harmonic phases or coefficient signs can change (1); states that each <i>A<sub>n</sub></i> and every frequency is preserved (1); states that the mean and total mean square are preserved (1).</li></ul><p><b>Acceptable alternatives.</b> An amplitude-phase form using <i>Acos(ω t+δ)</i> earns full credit if its phase sign is consistent. Direct time integration is an acceptable check on Parseval.</p><p><b>Common errors.</b> Common errors are halving the mean term, adding <i>3</i> and <i>-4</i> for amplitude, omitting the one-half harmonic factor in Parseval, or claiming a time shift changes frequency.</p>"
 },
 "FRQ-05": {
  "page": 23,
  "why": "<p><b>(a)</b> Oddness makes the mean vanish. Every cosine is even, so <span class=\"fl-inline\">f(t)\\cos(n\\omega_0t)</span> is odd and integrates to zero on <span class=\"fl-inline\">[-T/2,T/2]</span>. Thus <span class=\"fl-inline\">a_0=0</span> and all <span class=\"fl-inline\">a_n=0</span>. A product of two odd functions is even, so sine projections can survive.</p><p><b>(b)</b> Pair the two half-periods of the sine projection. Shifting by <span class=\"fl-inline\">T/2</span> changes the signal's sign and multiplies the sine by <span class=\"fl-inline\">(-1)^n</span>. Hence</p><span class=\"fl-display\">b_n=\\frac{2[1-(-1)^n]}T</span><span class=\"fl-display\">\\quad\\times\\int_0^{T/2}f(t)\\sin(n\\omega_0t)\\,dt.</span><p>All even <span class=\"fl-inline\">n</span> give zero, whereas odd <span class=\"fl-inline\">n</span> double the first half-period integral.</p><p><b>(c)</b> The surviving expansion uses only odd sine terms,</p><span class=\"fl-display\">f(t)\\sim\\sum_{j=0}^{\\infty}b_{2j+1}\\sin[(2j+1)\\omega_0t].</span><p>At an ordinary jump the series approaches the midpoint of the one-sided limits.</p><p><b>(d)</b> Both <span class=\"fl-inline\">\\sin(\\omega_0t)</span> and <span class=\"fl-inline\">\\sin(\\omega_0t)-0.2\\sin(3\\omega_0t)</span> obey both symmetries. Their third coefficients differ. The selection rules identify forbidden terms, while projections of the actual waveform determine all allowed amplitudes and signs.</p>",
  "review": "<ul><li><b>(a), 3:</b> Uses odd parity on a symmetric period (1); concludes <i>a<sub>0</sub>=0</i> (1); concludes every <i>a<sub>n</sub>=0</i> while allowing sine coefficients (1).</li><li><b>(b), 3:</b> Pairs the two half-period contributions or uses the shift factor <i>(-1)<sup>n</sup></i> (1); concludes even indices vanish (1); correctly allows odd sine indices (1).</li><li><b>(c), 3:</b> Writes a sine-only series (1); restricts it to indices <i>2j+1</i> (1); excludes the constant, all cosines, and all even-index terms (1).</li><li><b>(d), 3:</b> States that symmetry only forces certain projections to zero (1); states that allowed magnitudes/signs depend on waveform details (1); gives or explains two shapes with the same selection rules but different coefficients (1).</li></ul><p><b>Acceptable alternatives.</b> A proof using substitutions in the integrals or paired half-period areas is acceptable. Complex-exponential selection rules may replace the real-series derivation.</p><p><b>Common errors.</b> Common errors are confusing even time parity with even index, retaining a mean for an odd function, declaring all allowed coefficients equal, or claiming the waveform must be square.</p>"
 },
 "FRQ-06": {
  "page": 23,
  "why": "<p><b>(a)</b> A quarter-period delay shifts the fundamental by <span class=\"fl-inline\">\\pi/2</span> and the second harmonic by <span class=\"fl-inline\">\\pi</span>. Write <span class=\"fl-inline\">\\theta=\\omega_0t</span>,</p><span class=\"fl-display\">g=4\\cos(\\theta-\\pi/2)+3\\sin(2\\theta-\\pi)</span><span class=\"fl-display\">=4\\sin\\theta-3\\sin(2\\theta).</span><p><b>(b)</b> The only nonzero coefficients are <span class=\"fl-inline\">b'_1=4</span> and <span class=\"fl-inline\">b'_2=-3</span>. The original pair of nonzero entries was <span class=\"fl-inline\">a_1=4</span>, <span class=\"fl-inline\">b_2=3</span>. Both signals have zero mean.</p><p><b>(c)</b> The harmonic amplitudes are still <span class=\"fl-inline\">4</span> and <span class=\"fl-inline\">3</span>. Parseval gives</p><span class=\"fl-display\">\\langle f^2\\rangle=\\langle g^2\\rangle=\\tfrac12(4^2+3^2)=12.5.</span><p>Both have rms value <span class=\"fl-inline\">\\sqrt{12.5}\\simeq3.54</span>. Translation through a whole-period average cannot change the result.</p><p><b>(d)</b> For a general delay <span class=\"fl-inline\">t_0</span>, the <span class=\"fl-inline\">n</span>th exponential acquires a phase <span class=\"fl-inline\">-n\\omega_0t_0</span>. Its coefficient becomes</p><span class=\"fl-display\">c'_n=c_ne^{-in\\omega_0t_0}.</span><p>The multiplier has unit magnitude. In the real basis the pair <span class=\"fl-inline\">(a_n,b_n)</span> rotates through <span class=\"fl-inline\">+n\\omega_0t_0</span>, preserving its length.</p>",
  "review": "<ul><li><b>(a), 3:</b> Uses <i>ω<sub>0</sub>T/4=π/2</i> for the fundamental (1); uses <i>2ω<sub>0</sub>T/4=π</i> for the second harmonic (1); obtains <i>g=4sinω<sub>0</sub>t-3sin2ω<sub>0</sub>t</i> (1).</li><li><b>(b), 3:</b> States <i>b<sub>1</sub>'=4</i> (1); states <i>b<sub>2</sub>'=-3</i> (1); states all other displayed coefficients, including the mean, are zero (1).</li><li><b>(c), 3:</b> Identifies unchanged amplitudes <i>4</i> and <i>3</i> (1); computes <span class=\"fl-inline\">\\langle f^2\\rangle=\\langle g^2\\rangle=12.5</span> (1); explains invariance as a time translation or coefficient rotation (1).</li><li><b>(d), 3:</b> States the delay phase <i>nω<sub>0</sub>t<sub>0</sub></i> (1); gives <i>c<sub>n</sub>'=c<sub>n</sub></i><span class=\"fl-inline\">e^{-in\\omega_0 t_0}</span> or a consistent real rotation (1); notes that the unit-magnitude factor preserves coefficient length (1).</li></ul><p><b>Acceptable alternatives.</b> Any algebraically equivalent sine-cosine representation earns credit. A rotation matrix is acceptable if its sign convention matches <i>g(t)=f(t-t<sub>0</sub>)</i>.</p><p><b>Common errors.</b> Common errors are applying the fundamental's quarter-cycle shift to every index, changing harmonic amplitudes, changing mean square, or reversing delay and advance without stating a convention.</p>"
 },
 "FRQ-07": {
  "page": 24,
  "why": "<p><b>(a)</b> Multiply the common fundamental by indices one through four. Both sources have spectral lines at</p><span class=\"fl-display\">(1,2,3,4)\\times220\\,\\mathrm{Hz}</span><span class=\"fl-display\">=(220,440,660,880)\\,\\mathrm{Hz}.</span><p><b>(b)</b> Common repetition at <i>220 Hz</i> organizes the same nominal pitch. Instrument A emphasizes the second harmonic more, while B emphasizes the third relative to the fundamental, so their waveform shapes and spectral envelopes differ. Those differences contribute to distinct timbre.</p><p><b>(c)</b> Equal calibrated rms means equal total mean square. To see why individual lines can differ, suppose only the four given harmonics are present and the mean is zero. Let <span class=\"fl-inline\">P_A,P_B</span> be their actual fundamental amplitudes. The sums of squared normalized amplitudes are <span class=\"fl-inline\">1.46</span> and <span class=\"fl-inline\">1.315</span>, so</p><span class=\"fl-display\">\\tfrac12P_A^2(1.46)=\\tfrac12P_B^2(1.315),</span><span class=\"fl-display\">P_B/P_A=\\sqrt{1.46/1.315}\\simeq1.054.</span><p>Even the fundamental amplitudes can differ. Equal rms also leaves phases, peak values, perceived loudness and attack or decay unconstrained.</p><p><b>(d)</b> Use the same microphone, position, gain, room, note duration, and comparable calibrated level. Record unclipped sustained segments, analyze equal-length windows containing many cycles, and repeat trials. Normalize spectra by the fundamental for timbre comparison while separately retaining calibrated RMS and documenting window leakage.</p>",
  "review": "<ul><li><b>(a), 3:</b> Lists <i>220,440,660,880 Hz</i> for instrument A (1); lists the same four frequencies for B (1); identifies harmonic indices one through four (1).</li><li><b>(b), 3:</b> Connects the common fundamental to common nominal pitch (1); compares at least one differing normalized harmonic (1); connects the differing spectral envelopes to timbre (1).</li><li><b>(c), 3:</b> States equal calibrated RMS means equal total mean square (1); states it does not imply equal individual harmonic energies or waveform peaks (1); states it does not imply equal phase, transients, or perceived loudness (1).</li><li><b>(d), 3:</b> Controls microphone/position/gain/room (1); uses comparable unclipped sustained windows and repeats trials (1); normalizes spectra while preserving a separate calibrated level comparison and checks leakage (1).</li></ul><p><b>Acceptable alternatives.</b> A synthesis experiment using matched playback level is acceptable. Additional controls such as performer, articulation, or background-noise measurement earn credit.</p><p><b>Common errors.</b> Common errors are assigning different harmonic frequencies to the two sources, equating RMS with identical waveform, ignoring phases and transients, or comparing recordings made with different gain.</p>"
 },
 "FRQ-08": {
  "page": 25,
  "why": "<p><b>(a)</b> The ratio <span class=\"fl-inline\">450/300=3/2</span> first aligns harmonic three of the lower tone with harmonic two of the upper,</p><span class=\"fl-display\">3(300\\,\\mathrm{Hz})=2(450\\,\\mathrm{Hz})=900\\,\\mathrm{Hz}.</span><p><b>(b)</b> The lower partial stays at <span class=\"fl-inline\">900\\,\\mathrm{Hz}</span>. The second harmonic of the detuned tone moves to <span class=\"fl-inline\">904\\,\\mathrm{Hz}</span>, giving</p><span class=\"fl-display\">f_b=|904-900|\\,\\mathrm{Hz}=4\\,\\mathrm{Hz}.</span><p>The <span class=\"fl-inline\">2\\,\\mathrm{Hz}</span> change at the upper fundamental is doubled at its second harmonic. If the two partials reach the same detection channel, the modulation repeats every <span class=\"fl-inline\">0.25\\,\\mathrm s</span>.</p><p><b>(c)</b> For partial amplitudes <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">B</span> the interference term is proportional to <span class=\"fl-inline\">2AB\\cos(2\\pi f_bt+\\phi)</span>. It vanishes if either partial is absent. A weak or heavily filtered partial reduces the contrast even when both fundamentals are strong.</p><p><b>(d)</b> Valid qualifications include finite auditory-filter bandwidth, dependence on level and duration, possible use of nearly pure tones, spectral-envelope differences, masking, musical context, training, and cultural experience. Ratio calculations predict physical alignments but do not dictate a universal preference.</p>",
  "review": "<ul><li><b>(a), 3:</b> Computes <i>3(300)=900 Hz</i> (1); computes <i>2(450)=900 Hz</i> (1); identifies the exact coincidence (1).</li><li><b>(b), 3:</b> Computes the detuned upper second harmonic <i>904 Hz</i> (1); compares it with <i>900 Hz</i> (1); obtains a <i>4 Hz</i> beat rate (1).</li><li><b>(c), 3:</b> Identifies the lower third and upper second as the interacting partials (1); explains that weak or filtered partials reduce the effect (1); names a relevant spectral, room, masking, or hearing factor (1).</li><li><b>(d), 3:</b> Gives one valid auditory or measurement qualification (1); gives a second distinct qualification (1); states that ratio calculations predict physical alignment rather than universal preference (1).</li></ul><p><b>Acceptable alternatives.</b> A time-domain product-to-sum explanation of the four-hertz envelope earns full credit. Careful auditory-filter language may replace the simplified resolved-together wording.</p><p><b>Common errors.</b> Common errors are comparing fundamentals only, using <i>452-450=2 Hz</i> instead of the interacting partials, assuming all harmonics have equal level, or overclaiming an aesthetic law.</p>"
 },
 "FRQ-09": {
  "page": 25,
  "why": "<p><b>(a)</b> Seven equally tempered semitones multiply frequency by seven factors of <span class=\"fl-inline\">2^{1/12}</span>. The two upper frequencies are</p><span class=\"fl-display\">f_{\\rm ET}=440(2^{7/12})\\,\\mathrm{Hz}\\simeq659.255\\,\\mathrm{Hz},</span><span class=\"fl-display\">f_{\\rm just}=440(3/2)\\,\\mathrm{Hz}=660.000\\,\\mathrm{Hz}.</span><p><b>(b)</b> The just value exceeds the equal-tempered value by <span class=\"fl-inline\">\\Delta f\\simeq0.745\\,\\mathrm{Hz}</span>. An octave higher both frequencies double, so this difference in hertz doubles as well.</p><p><b>(c)</b> An octave spans <span class=\"fl-inline\">1200</span> cents. Take the base-two logarithm of the frequency ratio to measure the interval independently of register,</p><span class=\"fl-display\">\\Delta C=1200\\log_2\\!\\left(\\frac{3/2}{2^{7/12}}\\right)</span><span class=\"fl-display\">=1200\\log_2(3/2)-700\\simeq1.955</span><p>in cents. The positive sign means the just fifth is wider.</p><p><b>(d)</b> Twelve identical frequency multipliers close exactly at the octave because <span class=\"fl-inline\">(2^{1/12})^{12}=2</span>. Intervals can be transposed without changing their frequency ratios. This consistency comes at the cost of small deviations from simple integer ratios.</p>",
  "review": "<ul><li><b>(a), 3:</b> Writes <i>440 2<sup>7/12</sup></i> and obtains <i>659.255 Hz</i> (1); writes <i>440(3/2)</i> and obtains <i>660.000 Hz</i> (1); labels equal-tempered and just values correctly (1).</li><li><b>(b), 3:</b> Subtracts the two values consistently (1); obtains <i>0.745 Hz</i> within rounding tolerance (1); states that the just fifth is higher or gives an explicitly signed result (1).</li><li><b>(c), 3:</b> Uses <i>1200log<sub>2</sub>(r<sub>2</sub>/r<sub>1</sub>)</i> (1); obtains <i>1.955</i> cents within rounding tolerance (1); states that the just fifth is wider or explains the sign convention (1).</li><li><b>(d), 3:</b> States that equal temperament uses equal multiplicative semitone steps (1); explains exact octave closure after twelve steps or key-independent transposition (1); identifies tempered intervals as the tradeoff (1).</li></ul><p><b>Acceptable alternatives.</b> Values within normal rounding tolerance earn full credit. Either signed cents convention is acceptable when the direction is stated.</p><p><b>Common errors.</b> Common errors are using base-ten logarithm without conversion, adding <i>2<sup>1/12</sup></i> seven times, reporting a hertz difference as constant in every register, or claiming the two ratios are exactly equal.</p>"
 },
 "FRQ-10": {
  "page": 26,
  "why": "<p><b>(a)</b> A <span class=\"fl-inline\">500\\,\\mathrm{Hz}</span> component matches B's second mode. Provided the force has nonzero overlap with this mode, successive cycles can build a large response. The expected shape has two loops and a midpoint node. Loss limits the steady amplitude.</p><p><b>(b)</b> A <span class=\"fl-inline\">530\\,\\mathrm{Hz}</span> drive is <span class=\"fl-inline\">30\\,\\mathrm{Hz}</span> above that mode. At equal applied force a narrow resonance gives a smaller response if its width is well below this detuning. Its precise amplitude needs a damping estimate and the spatial coupling.</p><p><b>(c)</b> For one mode with natural angular frequency <span class=\"fl-inline\">\\omega_B</span>, damping rate <span class=\"fl-inline\">\\beta</span> and force per modal mass <span class=\"fl-inline\">F</span>, the steady amplitude is</p><span class=\"fl-display\">|q|=\\frac{|F|}{\\sqrt{(\\omega_B^2-\\omega^2)^2+4\\beta^2\\omega^2}}.</span><p>No coupling gives <span class=\"fl-inline\">F=0</span>. At <span class=\"fl-inline\">\\omega=\\omega_B</span> the amplitude is <span class=\"fl-inline\">|F|/(2\\beta\\omega_B)</span>. More damping lowers the resonant response, broadens the peak and shortens the free decay.</p><p><b>(d)</b> Measure B with A present and absent, mute B to estimate microphone pickup, physically isolate supports to compare acoustic and structural paths, vary drive frequency through the resonance, and observe B's ring-down after A stops. A spatial measurement of B's mode shape provides additional evidence.</p>",
  "review": "<ul><li><b>(a), 3:</b> Matches the <i>500 Hz</i> drive to B's second natural frequency (1); predicts a relatively large driven response (1); mentions modal shape, buildup, or damping-limited amplitude (1).</li><li><b>(b), 3:</b> Identifies a <i>30 Hz</i> detuning from the listed resonance (1); predicts a smaller response for a narrow resonance (1); qualifies the prediction using linewidth, damping, or other modes (1).</li><li><b>(c), 3:</b> Explains that nonzero coupling transfers energy (1); explains that damping limits amplitude or controls buildup/ring-down (1); connects lower damping with a sharper, longer-lived response (1).</li><li><b>(d), 3:</b> Includes an A-present/A-absent or B-muted control (1); distinguishes acoustic from structural coupling (1); includes a frequency sweep, ring-down, or spatial mode-shape measurement (1).</li></ul><p><b>Acceptable alternatives.</b> A driven-oscillator response formula may be used. Any coherent set of at least three controls and a frequency sweep earns full credit.</p><p><b>Common errors.</b> Common errors are predicting resonance from equal mass alone, ignoring the need for coupling, claiming zero damping gives no response, or mistaking sound from A in the microphone for motion of B.</p>"
 },
 "FRQ-11": {
  "page": 27,
  "why": "<p><b>(a)</b> Use product-to-sum to separate the difference and sum,</p><span class=\"fl-display\">2C_nC_m=C_{n-m}+C_{n+m}.</span><p>Every nonzero integer frequency integrates to zero over <span class=\"fl-inline\">T</span>. If <span class=\"fl-inline\">m=n</span>, the first cosine is unity. Therefore</p><span class=\"fl-display\">\\int_0^T C_nC_m\\,dt=\\tfrac T2\\delta_{nm},</span><p>where <span class=\"fl-inline\">\\delta_{nm}=1</span> for equal indices and is zero otherwise.</p><p><b>(b)</b> For <span class=\"fl-inline\">2S_nS_m</span> the sum-frequency cosine enters with a minus sign and still integrates to zero. Products <span class=\"fl-inline\">S_nC_m</span> give sines, including the identically zero sine when the difference vanishes. Hence</p><span class=\"fl-display\">\\int_0^T S_nS_m\\,dt=\\tfrac T2\\delta_{nm},</span><span class=\"fl-display\">\\int_0^T S_nC_m\\,dt=0.</span><p><b>(c)</b> Multiply the series <span class=\"fl-inline\">f=a_0+\\sum_{n\\ge1}(a_nC_n+b_nS_n)</span> by <span class=\"fl-inline\">C_m</span>. The constant term, all sine terms and every other cosine give zero on integration. Thus <span class=\"fl-inline\">\\int_0^T fC_m\\,dt=a_mT/2</span>, so</p><span class=\"fl-display\">a_m=\\frac2T\\int_0^T f(t)\\cos(m\\omega_0t)\\,dt.</span><p><b>(d)</b> The constant basis function has squared norm <span class=\"fl-inline\">\\int_0^T1^2\\,dt=T</span>, twice the nonconstant squared norm. Divide its projection by <span class=\"fl-inline\">T</span> to obtain</p><span class=\"fl-display\">a_0=\\frac1T\\int_0^T f(t)\\,dt.</span><p>The factor of two in the cosine formula therefore applies only to positive indices.</p>",
  "review": "<ul><li><b>(a), 3:</b> Uses the correct cosine product-to-sum identity (1); shows unequal-index terms integrate to zero (1); treats <i>m=n</i> and obtains <i>T/2</i> (1).</li><li><b>(b), 3:</b> States the sine-sine result <i>Tδ<sub>mn</sub>/2</i> for positive indices (1); states every full-period sine-cosine integral is zero (1); supplies a product-to-sum or cancellation justification (1).</li><li><b>(c), 3:</b> Multiplies the series by <i>cos mω<sub>0</sub>t</i> and integrates (1); eliminates all orthogonal terms (1); obtains <i>a<sub>m</sub>=(2/T)∫<sub>0</sub><sup>T</sup></i> <i>fcos(mω<sub>0</sub>t) dt</i> (1).</li><li><b>(d), 3:</b> Computes the constant norm <i>T</i> (1); compares it with nonzero-harmonic norm <i>T/2</i> (1); obtains <i>a<sub>0</sub>=(1/T)∫<sub>0</sub><sup>T</sup> f dt</i> and explains the factor-of-two difference (1).</li></ul><p><b>Acceptable alternatives.</b> A complex-exponential proof earns full credit if it is translated back to the real coefficient normalizations.</p><p><b>Common errors.</b> Common errors are applying the <i>T/2</i> norm to the constant, forgetting the equal-index case, integrating over an arbitrary nonperiodic window, or assuming sine-cosine products are always positive.</p>"
 },
 "FRQ-12": {
  "page": 27,
  "why": "<p><b>(a)</b> The pulse width is <span class=\"fl-inline\">2(T/6)=T/3</span>. Its duty cycle is <span class=\"fl-inline\">1/3</span> and its area per period is <span class=\"fl-inline\">AT/3</span>. Thus <span class=\"fl-inline\">a_0=A/3</span>. All <span class=\"fl-inline\">b_n</span> vanish because the product of the pulse and each sine is odd.</p><p><b>(b)</b> Only the active part contributes. Use symmetry and <span class=\"fl-inline\">\\omega_0=2\\pi/T</span>,</p><span class=\"fl-display\">a_n=\\frac{2A}{T}\\int_{-T/6}^{T/6}\\cos(n\\omega_0t)\\,dt</span><span class=\"fl-display\">=\\frac{4A}{Tn\\omega_0}\\sin(n\\omega_0 T/6)</span><span class=\"fl-display\">=\\frac{2A}{n\\pi}\\sin(n\\pi/3).</span><p><b>(c)</b> The sine vanishes when <span class=\"fl-inline\">n\\pi/3</span> is an integer multiple of <span class=\"fl-inline\">\\pi</span>. The first three positive zero indices are <span class=\"fl-inline\">3,6,9</span>. The first two coefficients are positive, while the fourth and fifth are negative.</p><p><b>(d)</b> At each edge the one-sided limits are <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">A</span>. The symmetric partial sums converge there to their midpoint <span class=\"fl-inline\">A/2</span>. The jumps leave a coefficient envelope of order <span class=\"fl-inline\">1/n</span>. Changing only the finite values assigned at the edges changes no integral or coefficient.</p>",
  "review": "<ul><li><b>(a), 3:</b> Finds pulse width <i>T/3</i> and duty cycle <i>1/3</i> (1); obtains mean <i>A/3</i> (1); uses even symmetry to set every <i>b<sub>n</sub>=0</i> (1).</li><li><b>(b), 3:</b> Writes the projection over <i>[-T/6,T/6]</i> (1); evaluates it using <i>ω<sub>0</sub>=2π/T</i> (1); obtains <i>a<sub>n</sub>=(2A/(nπ))sin(nπ/3)</i> (1).</li><li><b>(c), 3:</b> Sets <i>sin(nπ/3)=0</i> (1); concludes <i>n</i> is a multiple of three (1); lists <i>3,6,9</i> (1).</li><li><b>(d), 3:</b> Uses one-sided limits <i>0,A</i> to obtain <i>A/2</i> at each edge (1); connects jumps with a <i>1/n</i> envelope (1); notes that changing isolated edge values changes no coefficient (1).</li></ul><p><b>Acceptable alternatives.</b> An uncentered interval is acceptable if its nonzero sine coefficients and phases are calculated consistently. The centered choice should exploit even symmetry.</p><p><b>Common errors.</b> Common errors are using duty cycle <i>1/6</i>, doubling the mean, missing the projection factor two, listing every even harmonic as zero, or claiming the series equals an arbitrarily assigned edge value.</p>"
 },
 "FRQ-13": {
  "page": 28,
  "why": "<p><b>(a)</b> With positive exponentials in the synthesis sum, the cosine splits equally between both signs. The sine contributes <span class=\"fl-inline\">b_n/(2i)</span> at positive index. Thus <span class=\"fl-inline\">c_0=a_0=2</span> and <span class=\"fl-inline\">c_n=(a_n-ib_n)/2</span> for <span class=\"fl-inline\">n&gt;0</span>, giving</p><span class=\"fl-display\">c_1=2+3i,\\qquad c_{-1}=2-3i,</span><span class=\"fl-display\">c_2=-4i,\\qquad c_{-2}=4i.</span><p><b>(b)</b> Each negative coefficient is the conjugate of its positive partner. The mean is real. As a sign check, the second pair combines to</p><span class=\"fl-display\">-4ie^{2i\\theta}+4ie^{-2i\\theta}=8\\sin(2\\theta),</span><p>with <span class=\"fl-inline\">\\theta=\\omega_0t</span>. This recovers the given positive sine term.</p><p><b>(c)</b> Complex Parseval counts both signs and the single zero-frequency coefficient,</p><span class=\"fl-display\">\\langle f^2\\rangle=|2|^2+2|2+3i|^2+2|-4i|^2</span><span class=\"fl-display\">=4+2(13)+2(16)=62.</span><p>The real series gives <span class=\"fl-inline\">2^2+(4^2+(-6)^2+8^2)/2=62</span>, confirming the normalization.</p><p><b>(d)</b> The sign of frequency indicates the sense of rotation of a complex exponential. For this real signal the two partners are constrained by <span class=\"fl-inline\">c_{-n}=c_n^*</span>. They combine into a single real harmonic, and each contributes a nonnegative squared magnitude to the mean square.</p>",
  "review": "<ul><li><b>(a), 3:</b> States <i>c<sub>0</sub>=2</i> and <i>c<sub>n</sub>=(a<sub>n</sub>-ib<sub>n</sub>)/2</i> for the stated convention (1); obtains <i>c<sub>±1</sub>=2±3i</i> with correct pairing (1); obtains <i>c<sub>2</sub>=-4i,c<sub>-2</sub>=4i</i> (1).</li><li><b>(b), 3:</b> Checks <i>c<sub>-1</sub>=c<sub>1</sub><sup>*</sup></i> (1); checks <i>c<sub>-2</sub>=c<sub>2</sub><sup>*</sup></i> and the real <i>c<sub>0</sub></i> (1); connects conjugate pairing to a real reconstruction (1).</li><li><b>(c), 3:</b> Includes both positive and negative indices in complex Parseval (1); evaluates <i>4+2(13)+2(16)</i> (1); obtains mean square <i>62</i> and/or checks it with the real form (1).</li><li><b>(d), 3:</b> Describes negative frequencies as exponential rotation partners (1); states they are fixed by positive-frequency coefficients for a real signal (1); rejects negative energy or independent extra oscillators (1).</li></ul><p><b>Acceptable alternatives.</b> A convention using <span class=\"fl-inline\">e^{-in\\omega_0 t}</span> is acceptable if coefficient signs are consistently conjugated and reconstruction or Parseval is correct.</p><p><b>Common errors.</b> Common errors are halving <i>c<sub>0</sub></i>, forgetting conjugate symmetry, counting only positive indices in complex Parseval, or interpreting negative frequency as negative physical energy.</p>"
 },
 "FRQ-14": {
  "page": 29,
  "why": "<p><b>(a)</b> Odd symmetry about zero makes the mean and all cosine projections vanish. The sign change after half a period further eliminates even sine indices. Only odd sine terms can survive.</p><p><b>(b)</b> The product of <span class=\"fl-inline\">f</span> and the sine is even, so double the positive half-period integral,</p><span class=\"fl-display\">b_n=\\frac4T\\int_0^{T/2}\\sin(n\\omega_0t)\\,dt</span><span class=\"fl-display\">=\\frac{4[1-\\cos(n\\pi)]}{Tn\\omega_0}.</span><p>For even <span class=\"fl-inline\">n</span> the numerator vanishes. For odd <span class=\"fl-inline\">n</span> it is eight, giving <span class=\"fl-inline\">b_n=4/(n\\pi)</span>.</p><p><b>(c)</b> Write <span class=\"fl-inline\">\\theta=\\omega_0t</span>. The partial sum through index five contains three terms,</p><span class=\"fl-display\">S_5(t)=\\frac4\\pi\\left(\\sin\\theta+\\frac{\\sin3\\theta}{3}+\\frac{\\sin5\\theta}{5}\\right).</span><p>The denominators increase with harmonic index. More terms make the transition narrower.</p><p><b>(d)</b> At <span class=\"fl-inline\">t=T/4</span> the infinite series converges to the plateau value <span class=\"fl-inline\">+1</span>, giving <span class=\"fl-inline\">(4/\\pi)(1-1/3+1/5-\\cdots)=1</span>. At <span class=\"fl-inline\">t=0</span> all sine terms vanish. The result zero is the midpoint of the two one-sided limits, independent of any finite value assigned at the jump.</p>",
  "review": "<ul><li><b>(a), 3:</b> Uses oddness to eliminate <i>a<sub>0</sub></i> and every <i>a<sub>n</sub></i> (1); identifies half-wave antisymmetry independently (1); concludes only odd sine indices can survive (1).</li><li><b>(b), 3:</b> Writes the reduced sine projection (1); evaluates <i>b<sub>n</sub>=(2/(nπ))[1-cos(nπ)]</i> or an equivalent expression (1); states <i>4/(nπ)</i> for odd <i>n</i> and zero for even <i>n</i> (1).</li><li><b>(c), 3:</b> Includes the overall factor <i>4/π</i> (1); includes <i>sinω<sub>0</sub>t+(1/3)sin3ω<sub>0</sub>t</i> (1); includes <i>+(1/5)sin5ω<sub>0</sub>t</i> and labels it a partial sum (1).</li><li><b>(d), 3:</b> Chooses a continuity point and obtains the appropriate side value (1); chooses a jump and obtains the midpoint zero (1); notes independence from the assigned isolated point value (1).</li></ul><p><b>Acceptable alternatives.</b> Integration over <i>0&lt;t&lt;T</i> or complex coefficients is acceptable. A correct global phase-shifted square-wave series earns credit if its definition is shifted consistently.</p><p><b>Common errors.</b> Common errors are retaining a mean, assigning even harmonics, omitting the <i>1/n</i> factor, confusing a finite partial sum with exact equality, or selecting one side value at the jump.</p>"
 },
 "FRQ-15": {
  "page": 29,
  "why": "<p><b>(a)</b> At the jump the limiting sum is the midpoint,</p><span class=\"fl-display\">S_\\infty(t_0)=\\frac{-2+4}{2}=1.</span><p>Changing the assigned value at <span class=\"fl-inline\">t_0</span> alone changes no projection.</p><p><b>(b)</b> Each finite sum is continuous. Adding harmonics compresses the ringing toward the jump. The first peak approaches an excess of about <span class=\"fl-inline\">8.95\\%</span> of the full jump height. Here the height is six, giving a limiting peak near <span class=\"fl-inline\">4+0.0895(6)\\simeq4.54</span>. The peak moves as the cutoff changes.</p><p><b>(c)</b> Suppose the absolute error is bounded by <span class=\"fl-inline\">M</span> on a ringing region of width <span class=\"fl-inline\">w</span>. Its contribution to the mean square is bounded by</p><span class=\"fl-display\">\\frac1T\\int_{\\rm region}|f-S_N|^2\\,dt\\le\\frac{M^2w}{T}.</span><p>This can shrink with <span class=\"fl-inline\">w</span> even if the largest error stays finite. At a fixed continuity point away from the jump the partial sums converge to the function.</p><p><b>(d)</b> A sharp cutoff leaves the retained coefficients intact but produces prominent sidelobes near the jump. A triangular taper, for example, weights index <span class=\"fl-inline\">n</span> by <span class=\"fl-inline\">1-|n|/(N+1)</span> for <span class=\"fl-inline\">|n|\\le N</span>. It suppresses high-frequency ringing at the cost of broadening the transition. Neither finite sum reproduces a discontinuity exactly.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-50-15.svg\" width=\"720\" height=\"487\" alt=\"A square wave rises from minus two to four. The sharp cutoff at harmonic 31 overshoots to 4.54 and rings. A triangular taper gives a wider smooth transition. Both approximations pass through one at the jump.\"></button><figcaption>Both sums approximate a square wave with levels <span class=\"fl-inline\">-2</span> and <span class=\"fl-inline\">4</span> using indices through <span class=\"fl-inline\">31</span>. The tapered sum weights index <span class=\"fl-inline\">n</span> by <span class=\"fl-inline\">1-n/32</span>. The white dot marks the common midpoint.</figcaption></figure>",
  "review": "<ul><li><b>(a), 3:</b> Uses the one-sided values <i>-2,4</i> (1); averages them (1); obtains limiting value <i>1</i> and notes the usual convergence conditions (1).</li><li><b>(b), 3:</b> States that the ringing region narrows (1); states that oscillations crowd nearer the jump (1); states that the limiting fractional overshoot does not vanish (1).</li><li><b>(c), 3:</b> Defines mean-square error as an integrated quantity (1); notes that the high-error region shrinks (1); explains how the integral can decrease despite finite local peak error (1).</li><li><b>(d), 3:</b> Identifies sharp truncation as a source of ringing (1); explains that tapering suppresses sidelobes or overshoot (1); states the cost in transition width, resolution, or amplitude response (1).</li></ul><p><b>Acceptable alternatives.</b> A quantitative mention of roughly nine percent limiting overshoot is welcome but not required. A kernel or convolution explanation earns full credit.</p><p><b>Common errors.</b> Common errors are claiming divergence everywhere, claiming overshoot vanishes after finitely many terms, choosing either side value at the jump, or presenting windowing as improvement without a resolution tradeoff.</p>"
 },
 "FRQ-16": {
  "page": 30,
  "why": "<p><b>(a)</b> First square a finite partial sum <span class=\"fl-inline\">S_N</span>. Terms linear in a nonzero harmonic average to zero. Different harmonics are orthogonal over a period, as are sines and cosines at the same frequency. Thus every mixed product drops out of the average.</p><p><b>(b)</b> The constant term contributes <span class=\"fl-inline\">a_0^2</span>. Each squared sine and cosine contributes an average factor <span class=\"fl-inline\">1/2</span>. Passing from finite sums to the mean-square limit gives</p><span class=\"fl-display\">\\langle f^2\\rangle=a_0^2+\\tfrac12\\sum_{n=1}^\\infty(a_n^2+b_n^2).</span><p>Here <span class=\"fl-inline\">a_0</span> itself is the mean.</p><p><b>(c)</b> With <span class=\"fl-inline\">a_n=A_n\\cos\\phi_n</span> and <span class=\"fl-inline\">b_n=A_n\\sin\\phi_n</span>, the squared pair has length <span class=\"fl-inline\">A_n^2</span>. Its contribution <span class=\"fl-inline\">A_n^2/2</span> is independent of <span class=\"fl-inline\">\\phi_n</span>, even though the phase affects when peaks occur.</p><p><b>(d)</b> If the mean and indices through <span class=\"fl-inline\">N</span> are retained, the residual <span class=\"fl-inline\">R_N=f-S_N</span> is orthogonal to every retained term. Parseval gives</p><span class=\"fl-display\">\\langle R_N^2\\rangle=\\tfrac12\\sum_{n&gt;N}(a_n^2+b_n^2).</span><p>For any other sum <span class=\"fl-inline\">P_N</span> in the same subspace,</p><span class=\"fl-display\">\\langle(f-P_N)^2\\rangle=\\langle R_N^2\\rangle+\\langle(S_N-P_N)^2\\rangle.</span><p>The last contribution cannot be negative, so the Fourier projection minimizes mean-square error.</p>",
  "review": "<ul><li><b>(a), 3:</b> Eliminates constant-harmonic and unequal-harmonic cross terms (1); eliminates sine-cosine cross terms (1); identifies the surviving constant and equal-index squares (1).</li><li><b>(b), 3:</b> Uses full constant contribution <i>a<sub>0</sub><sup>2</sup></i> (1); uses one-half for every nonzero sine/cosine square (1); obtains the complete Parseval identity in the stated convention (1).</li><li><b>(c), 3:</b> Writes <i>a<sub>n</sub>=A<sub>n</sub>cosφ<sub>n</sub>,b<sub>n</sub>=A<sub>n</sub>sinφ<sub>n</sub></i> or an equivalent rotation (1); obtains <i>a<sub>n</sub><sup>2</sup>+b<sub>n</sub><sup>2</sup>=A<sub>n</sub><sup>2</sup></i> (1); distinguishes phase-independent mean square from phase-dependent waveform shape (1).</li><li><b>(d), 3:</b> Defines <i>R<sub>N</sub>=f-S<sub>N</sub></i> (1); gives the omitted-tail mean square with correct one-half factor (1); interprets the orthogonal projection as the best retained-harmonic mean-square approximation (1).</li></ul><p><b>Acceptable alternatives.</b> A complex-coefficient derivation is acceptable if converted to <i>Σ|c<sub>n</sub>|<sup>2</sup></i> and then to the real convention.</p><p><b>Common errors.</b> Common errors are retaining cross terms after full-period averaging, halving the DC square, omitting the half on nonzero harmonics, or claiming phase never affects any property of a waveform.</p>"
 },
 "FRQ-17": {
  "page": 31,
  "why": "<p><b>(a)</b> Squaring either plateau gives one. The isolated jump values contribute no area, so <span class=\"fl-inline\">\\langle f^2\\rangle=1</span> and <span class=\"fl-inline\">f_{\\rm rms}=\\sqrt1=1</span>.</p><p><b>(b)</b> Insert the nonzero sine amplitudes into Parseval,</p><span class=\"fl-display\">1=\\tfrac12\\sum_{n\\ {\\rm odd}}\\left(\\frac4{n\\pi}\\right)^2</span><span class=\"fl-display\">=\\frac8{\\pi^2}\\sum_{n\\ {\\rm odd}}\\frac1{n^2}.</span><p>Multiplying both sides by <span class=\"fl-inline\">\\pi^2/8</span> gives <span class=\"fl-inline\">\\sum_{n\\ {\\rm odd}}n^{-2}=\\pi^2/8</span>, over positive odd indices.</p><p><b>(c)</b> Since the total mean square is one, the fundamental alone accounts for <span class=\"fl-inline\">8/\\pi^2\\simeq0.8106</span>. The first three nonzero terms, at <span class=\"fl-inline\">n=1,3,5</span>, account for</p><span class=\"fl-display\">F=\\frac8{\\pi^2}\\left(1+\\frac19+\\frac1{25}\\right)\\simeq0.9331.</span><p>The omitted fractions are about <span class=\"fl-inline\">0.1894</span> for the fundamental alone and <span class=\"fl-inline\">0.0669</span> for the three terms.</p><p><b>(d)</b> A sharp edge depends on the combined action of many high harmonics. The integrated mean-square error can be small when the ringing is concentrated near each jump. That still leaves a conspicuous local error. For instance, every sine term is zero at <span class=\"fl-inline\">t=0</span>, even as the right-hand plateau begins at one.</p>",
  "review": "<ul><li><b>(a), 3:</b> Uses <i>f<sup>2</sup>=1</i> except at isolated jumps (1); obtains mean square <i>1</i> (1); obtains RMS <i>1</i> (1).</li><li><b>(b), 3:</b> Substitutes <i>b<sub>n</sub>=4/(nπ)</i> into Parseval with the one-half factor (1); isolates the odd reciprocal-square sum (1); obtains <i>π<sup>2</sup>/8</i> (1).</li><li><b>(c), 3:</b> Obtains fundamental fraction <i>8/π<sup>2</sup>≈0.8106</i> (1); writes the <i>1,3,5</i> fraction correctly (1); obtains approximately <i>0.9331</i> or corresponding percentages (1).</li><li><b>(d), 3:</b> Notes that sharp edges require many slowly decaying harmonics (1); distinguishes integrated mean-square error from pointwise error (1); connects persistent local ringing with a narrow region (1).</li></ul><p><b>Acceptable alternatives.</b> Equivalent percentage values or a symbolic fraction earn full credit. The word energy may be read as normalized mean-square energy in this problem.</p><p><b>Common errors.</b> Common errors are using peak amplitude as mean square, omitting the one-half sinusoid factor, summing all integers rather than odd ones, or equating small integrated error with uniform pointwise accuracy.</p>"
 },
 "FRQ-18": {
  "page": 31,
  "why": "<p><b>(a)</b> The mean voltage is <span class=\"fl-inline\">12\\,\\mathrm V</span>. The two harmonics are orthogonal over the fundamental period at any fixed <span class=\"fl-inline\">\\delta</span>, and their squared cosines each average to one half. Thus</p><span class=\"fl-display\">\\langle v^2\\rangle=\\left[12^2+\\tfrac12(10^2+4^2)\\right]\\mathrm V^2</span><span class=\"fl-display\">=202\\,\\mathrm V^2.</span><p><b>(b)</b> Take the square root for rms voltage and divide the mean square by resistance for average power,</p><span class=\"fl-display\">V_{\\rm rms}=\\sqrt{202}\\,\\mathrm V\\simeq14.21\\,\\mathrm V,</span><span class=\"fl-display\">P_{\\rm av}=\\frac{202\\,\\mathrm V^2}{8.0\\,\\Omega}=25.25\\,\\mathrm W.</span><p><b>(c)</b> The three contributions are</p><span class=\"fl-display\">P_0=\\frac{12^2}{8}\\,\\mathrm W=18.00\\,\\mathrm W,</span><span class=\"fl-display\">P_1=\\frac{10^2}{16}\\,\\mathrm W=6.25\\,\\mathrm W,\\qquad</span><span class=\"fl-display\">P_3=\\frac{4^2}{16}\\,\\mathrm W=1.00\\,\\mathrm W.</span><p>Their sum recovers <span class=\"fl-inline\">25.25\\,\\mathrm W</span>. Only the nonconstant components need the sinusoidal mean-square factor.</p><p><b>(d)</b> At <span class=\"fl-inline\">t=0</span> the voltage is <span class=\"fl-inline\">(22+4\\cos\\delta)\\,\\mathrm V</span>. It is <span class=\"fl-inline\">26\\,\\mathrm V</span> for <span class=\"fl-inline\">\\delta=0</span> and <span class=\"fl-inline\">18\\,\\mathrm V</span> for <span class=\"fl-inline\">\\delta=\\pi</span>. Instantaneous voltage, peak timing, peak size and crest factor can change. The rms voltage and mean power remain fixed. A different load requires its own voltage-current relation.</p>",
  "review": "<ul><li><b>(a), 3:</b> Uses orthogonality and the full DC square (1); applies one-half to both harmonics (1); obtains <span class=\"fl-inline\">\\langle v^2\\rangle=202\\,\\mathrm{V^2}</span> independent of <i>δ</i> (1).</li><li><b>(b), 3:</b> Obtains <i>v<sub>rms</sub>=√(202)=14.21 V</i> (1); uses <span class=\"fl-inline\">P=\\langle v^2\\rangle/R</span> (1); obtains <i>25.25 W</i> (1).</li><li><b>(c), 3:</b> Obtains DC power <i>18.00 W</i> (1); fundamental power <i>6.25 W</i> (1); third-harmonic power <i>1.00 W</i> and checks the sum (1).</li><li><b>(d), 3:</b> Names a phase-dependent quantity such as peak, crest factor, or timing (1); states RMS and average linear-resistor power are phase-independent (1); qualifies the result for nonlinear or frequency-dependent loads (1).</li></ul><p><b>Acceptable alternatives.</b> Direct time averaging earns full credit. Any phase convention is acceptable because the invariant is correctly identified.</p><p><b>Common errors.</b> Common errors are halving the DC power, omitting the harmonic one-half factors, multiplying by resistance instead of dividing for voltage, or claiming equal RMS means equal peak.</p>"
 },
 "FRQ-19": {
  "page": 32,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">\\theta=\\omega t</span>. Use <span class=\"fl-inline\">2\\cos^2\\theta=1+\\cos(2\\theta)</span> and <span class=\"fl-inline\">4\\cos^3\\theta=3\\cos\\theta+\\cos(3\\theta)</span>. Collecting like frequencies gives</p><span class=\"fl-display\">y=\\frac{\\beta A^2}{2}+\\left(\\alpha A+\\frac{3\\gamma A^3}{4}\\right)\\cos\\theta</span><span class=\"fl-display\">\\quad+\\frac{\\beta A^2}{2}\\cos(2\\theta)+\\frac{\\gamma A^3}{4}\\cos(3\\theta).</span><p>The mean <span class=\"fl-inline\">\\beta A^2/2</span> produced from an alternating input is the rectified component.</p><p><b>(b)</b> The linear contribution grows as <span class=\"fl-inline\">A</span>. Doubling the drive multiplies the constant and second harmonic by four. It multiplies the cubic contribution to the fundamental and the third harmonic by eight. A calibrated amplitude sweep can separate these orders. The observed fundamental contains both linear and cubic terms.</p><p><b>(c)</b> For <span class=\"fl-inline\">x=A\\cos(\\omega_ct)+B\\cos(\\omega_mt)</span> with <span class=\"fl-inline\">\\omega_c&gt;\\omega_m&gt;0</span>, the cross term of <span class=\"fl-inline\">\\beta x^2</span> is</p><span class=\"fl-display\">2\\beta AB\\cos(\\omega_ct)\\cos(\\omega_mt)</span><span class=\"fl-display\">=\\beta AB[\\cos(\\omega_-t)+\\cos(\\omega_+t)],</span><p>where <span class=\"fl-inline\">\\omega_\\pm=\\omega_c\\pm\\omega_m</span>. These sidebands are equivalent to a carrier multiplied by a varying signed amplitude.</p><p><b>(d)</b> An overloaded amplifier can generate harmonics or combination tones absent from the input. In AM transmission, mixing places message components on either side of the carrier. Envelope detection or mixing with a local reference recovers the message. An optical medium with a suitable quadratic response can generate <span class=\"fl-inline\">2\\omega</span> light with half the input vacuum wavelength.</p>",
  "review": "<ul><li><b>(a), 3:</b> Uses the square and cube identities (1); gives the correct DC, fundamental, second-, and third-harmonic coefficients (1); names the generated DC process rectification (1).</li><li><b>(b), 3:</b> States linear fundamental scaling as <i>A</i> (1); quadratic DC/second-harmonic scaling as <i>A<sup>2</sup></i> (1); cubic correction/third-harmonic scaling as <i>A<sup>3</sup></i> and connects this to a level test (1).</li><li><b>(c), 3:</b> Derives sidebands <i>ω<sub>c</sub>-ω<sub>m</sub></i> and <i>ω<sub>c</sub>+ω<sub>m</sub></i> with their <i>AB</i> scaling (1); identifies them as lower and upper sidebands (1); explains the equivalent carrier-with-varying-amplitude view (1).</li><li><b>(d), 3:</b> Explains a nonlinear hearing or audio-equipment distortion product (1); explains AM sideband generation and receiver recovery by envelope/difference (1); explains optical second-harmonic generation at <i>2ω</i> (1).</li></ul><p><b>Acceptable alternatives.</b> A phasor or complex-exponential expansion is acceptable. A mixer or envelope-detector description earns full credit for radio if it identifies the carrier, message, and recovered difference or envelope. Frequency doubling in a nonlinear crystal is equivalent optical language.</p><p><b>Common errors.</b> Common errors are attributing new frequencies to a linear system, omitting or failing to name rectification, confusing modulation frequency with sideband frequency, or claiming audio, radio, and optical conversion remain strictly proportional to input.</p>"
 },
 "FRQ-20": {
  "page": 33,
  "why": "<p><b>(a)</b> Inverting the period gives <span class=\"fl-inline\">f_0=500\\,\\mathrm{Hz}</span> and <span class=\"fl-inline\">2f_0=1000\\,\\mathrm{Hz}</span>. In the convention <span class=\"fl-inline\">A_n\\cos(n\\omega_0t-\\phi_n)</span>, take <span class=\"fl-inline\">A_n=\\sqrt{a_n^2+b_n^2}</span> and <span class=\"fl-inline\">\\phi_n=\\operatorname{atan2}(b_n,a_n)</span>. This gives</p><span class=\"fl-display\">A_1=5.0\\,\\mathrm V,\\qquad\\phi_1\\simeq0.9273\\,\\mathrm{rad},</span><span class=\"fl-display\">A_2=2.0\\,\\mathrm V,\\qquad\\phi_2=\\pi\\pmod{2\\pi}.</span><p><b>(b)</b> The captured mean square is</p><span class=\"fl-display\">\\langle v_2^2\\rangle=\\left[1^2+\\tfrac12(5^2+2^2)\\right]\\mathrm V^2</span><span class=\"fl-display\">=15.5\\,\\mathrm V^2.</span><p>The direct result is <span class=\"fl-inline\">(4.00\\,\\mathrm V)^2=16.0\\,\\mathrm V^2</span>. The measured components account for most of the total.</p><p><b>(c)</b> For orthogonal projections from the same record, the unresolved mean square is <span class=\"fl-inline\">0.50\\,\\mathrm V^2</span>, or <span class=\"fl-inline\">3.125\\%</span> of the total. Its rms value is <span class=\"fl-inline\">\\sqrt{0.50}\\,\\mathrm V\\simeq0.707\\,\\mathrm V</span>. One extra harmonic of peak amplitude <span class=\"fl-inline\">1.0\\,\\mathrm V</span> could explain it, as could several weaker ones. Noise, drift, window leakage or calibration differences must also be tested.</p><p><b>(d)</b> Confirm the shortest period and use the same calibrated interval and mean convention in both measurements. Inspect sampling, symmetry and record endpoints. With <span class=\"fl-inline\">\\theta=2\\pi f_0t</span>, reconstruct the measured part in volts,</p><span class=\"fl-display\">v_2=1+3\\cos\\theta+4\\sin\\theta-2\\cos(2\\theta).</span><p>Subtract it sample by sample. Compare the residual mean square with the prediction and inspect its spectrum for higher harmonics or a noise floor. Check complex conjugate pairs and repeat at varied sampling rates, record lengths and levels to test aliasing, leakage and clipping. Report the gap with its uncertainty.</p>",
  "review": "<ul><li><b>(a), 3:</b> Obtains <i>f<sub>0</sub>=500 Hz</i> and <i>f<sub>2</sub>=1000 Hz</i> (1); obtains amplitudes <i>A<sub>1</sub>=5.0 V,A<sub>2</sub>=2.0 V</i> (1); gives phases <i>0.9273 rad</i> and <i>π</i> under a consistent convention (1).</li><li><b>(b), 3:</b> Writes the correctly normalized measured-coefficient Parseval sum (1); obtains <i>15.5 V<sup>2</sup></i> (1); compares it correctly with direct mean square <i>16.0 V<sup>2</sup></i> (1).</li><li><b>(c), 3:</b> Subtracts to obtain <i>0.50 V<sup>2</sup></i> (1); obtains <i>3.125%</i> of total or an equivalent fraction (1); names at least two plausible unresolved physical or measurement sources (1).</li><li><b>(d), 3:</b> Checks period, units, mean, symmetry, and windowing (1); reconstructs and compares waveform/RMS/residual spectrum (1); includes repeat-record or level tests for leakage, aliasing, clipping, nonlinearity, and uncertainty (1).</li></ul><p><b>Acceptable alternatives.</b> A phase convention with plus signs earns full credit when angles are adjusted. A statistically justified uncertainty interval for the residual is an acceptable refinement.</p><p><b>Common errors.</b> Common errors are using <i>2 ms</i> as <i>2 s</i>, adding coefficient magnitudes for amplitude, letting a partial Parseval sum exceed the direct total, or assuming all unexplained energy is one new harmonic.</p>"
 }
});
