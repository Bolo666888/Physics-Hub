Feynman.add('1-50', 'lessons', [
 {
  "id": "1",
  "title": "Musical tones",
  "page": 6,
  "groups": [
   {
    "body": "<p>An irregular pressure-time trace is commonly called noise; a sustained musical note has a waveform that repeats approximately. Real sounds are finite, fluctuate, and contain onset noise, so the distinction is not absolute. The useful idealization is that a tone has a recognizable period <i>T</i>, whereas noise lacks one short exact period.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-50T-06-20.webp\" alt=\"Different harmonic mixtures give different periodic waveforms · sine · saw · square\"></button><figcaption>An irregular noise trace contrasts with a repeating musical waveform whose period determines its fundamental pitch.</figcaption></figure><p>Musicians distinguish loudness, pitch, and quality. In elementary wave physics:</p><ul><li>greater pressure amplitude generally means greater intensity and often greater perceived loudness;</li><li>shorter period means higher fundamental frequency and generally higher pitch;</li><li>different repeating shapes at the same period and amplitude can sound different, a property called quality or timbre.</li></ul><p>Perception adds nuance. Loudness is nonlinear and frequency dependent. Pitch can be perceived even when the fundamental spectral line is weak or absent. Timbre depends on temporal envelope, spectral evolution, and phase in addition to steady harmonic amplitudes. The chapter's simple assignments are foundations, not complete psychoacoustics.</p>",
    "heading": "Periodicity, noise, and idealization",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A periodic pressure trace has shortest repeat time <span class=\"fl-inline\">2.50\\,\\mathrm{ms}</span>. Find its fundamental frequency and angular frequency.</p><p><b>Solution.</b> Convert the period to seconds. The number of complete repetitions per second is its reciprocal.</p><span class=\"fl-display\">f_0=\\frac1{2.50\\times10^{-3}\\ \\mathrm s}=400\\ \\mathrm{Hz}</span><p>The phase advances by <span class=\"fl-inline\">2\\pi</span> radians in one repetition. Multiply the cycle rate by this angle.</p><span class=\"fl-display\">\\omega_0 =2\\pi f_0=2.513\\times10^3\\ \\mathrm{rad\\,s^{-1}}</span><p>To check the conversion, multiply the angular frequency by <span class=\"fl-inline\">2.50\\,\\mathrm{ms}</span> in seconds. The result is about <span class=\"fl-inline\">6.28</span> radians, one full cycle.</p>",
    "heading": "Worked Example 1 - Period and pitch",
    "kind": "example"
   },
   {
    "body": "<p>A disturbance on an ideal fixed string travels to an end, reflects, travels to the other end, and returns to its original position and propagation direction after distance <i>2L</i>. The repetition time is</p><span class=\"fl-display\">T=\\frac{2L}c</span><p>so</p><span class=\"fl-display\">f_0=\\frac c{2L}</span><p>Any initial shape built from the string's natural modes repeats because the modal frequencies are <i>nf<sub>0</sub></i>. During one fundamental period, harmonic <i>n</i> completes exactly <i>n</i> cycles.</p>",
    "heading": "Why a plucked string repeats",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An ideal string of length <span class=\"fl-inline\">0.650\\,\\mathrm m</span> is fixed at both ends. Its wave speed is <span class=\"fl-inline\">260\\,\\mathrm{m/s}</span>. Find the round-trip time and fundamental frequency.</p><p><b>Solution.</b> A pulse travels a distance <span class=\"fl-inline\">2L</span> to return to its starting position and direction. The two fixed-end reflections each reverse its sign, so the two reversals restore the original sign. Divide the round-trip distance by the wave speed, then invert the time.</p><span class=\"fl-display\">T=\\frac{2(0.650)}{260}=5.00\\ \\mathrm{ms},\\quad  f_0=200\\ \\mathrm{Hz}</span><p>The same result follows from the longest allowed wavelength, <span class=\"fl-inline\">\\lambda_1=2L=1.30\\,\\mathrm m</span>. A motion containing only higher modes can have a shorter repeat time.</p>",
    "heading": "Worked Example 2 - String repetition",
    "kind": "example"
   },
   {
    "body": "<p>Does every periodic waveform have to be sinusoidal?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>A single shift <span class=\"fl-inline\">T&gt;0</span> must reproduce a periodic signal at all times. For example, take <span class=\"fl-inline\">f(t)=\\cos\\omega t+0.4\\cos 3\\omega t</span> with <span class=\"fl-inline\">\\omega=2\\pi/T</span>. After a shift of <span class=\"fl-inline\">T</span>,</p><span class=\"fl-display\">f(t+T)=\\cos(\\omega t+2\\pi)+0.4\\cos(3\\omega t+6\\pi)=f(t).</span><p>Both terms repeat, but the sum has two frequencies. Even a rectangular pulse train with flat portions and jumps is periodic. Its Fourier representation uses many such harmonics.</p>"
   },
   {
    "body": "<p>For equal strings under equal tension and density, frequency is inversely proportional to length. Length ratio <i>2:1</i> gives frequency ratio <i>1:2</i>, an octave. Length ratio <i>3:2</i> gives frequency ratio <i>2:3</i>, corresponding inversely to a musical fifth when ordered from lower to higher as <i>3:2</i>.</p><p>Pythagoras' discovery connected experiment, numerical relationship, and aesthetic response. Physics explains the vibrations and frequency coincidences; it does not deduce a universal theory of beauty from them.</p>",
    "heading": "Simple frequency ratios",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two otherwise identical strings have lengths <i>0.60 m</i> and <i>0.40 m</i>. Find the higher-to-lower fundamental-frequency ratio.</p><p><b>Solution.</b> At the same tension and mass per length, both strings have the same wave speed. Each fundamental is <span class=\"fl-inline\">c/(2L)</span>, so the shorter string has the higher frequency. Divide the formulas and cancel <span class=\"fl-inline\">c/2</span>.</p><span class=\"fl-display\">\\frac{f_{\\mathrm{short}}}{f_{\\mathrm{long}}}=\\frac{L_{\\mathrm{long}}}{L_{\\mathrm{short}}}=\\frac{0.60}{0.40}=\\frac32</span><p>The shorter string completes three cycles while the longer one completes two. This frequency ratio is a just perfect fifth.</p>",
    "heading": "Worked Example 3 - String-length interval",
    "kind": "example"
   }
  ]
 },
 {
  "id": "2",
  "title": "The Fourier series",
  "page": 8,
  "groups": [
   {
    "body": "<p>The fixed string has mode frequencies <i>ω<sub>0</sub>,2ω<sub>0</sub>,3ω<sub>0</sub>,..</i> A general pluck excites them in different amounts. Since harmonic <i>n</i> completes an integer number of cycles during <i>T=2π/ω<sub>0</sub></i>, their sum repeats after <i>T</i>.</p><p>For a general physical periodic function,</p><span class=\"fl-display\">f(t)=a_0+\\sum_{n=1}^\\infty a_n\\cos (n\\omega_0  t)+\\sum_{n=1}^\\infty b_n\\sin (n\\omega_0  t)</span><p>The constant <i>a<sub>0</sub></i> is the mean or zero-frequency component. Each pair <i>a<sub>n</sub>,b<sub>n</sub></i> describes one harmonic with arbitrary phase.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-50T-09-15.webp\" alt=\"Sine and cosine harmonics reconstruct a periodic signal · sum\"></button><figcaption>A repeating nonsinusoidal waveform is reconstructed by adding a constant and sinusoidal harmonics with selected amplitudes and phases.</figcaption></figure>",
    "heading": "Harmonics reconstruct a period",
    "major": true
   },
   {
    "body": "<p>Suppose a complicated periodic signal hides a small second harmonic. Multiply the signal by <span class=\"fl-inline\">\\cos(2\\omega_0t)</span> and average over a whole period <span class=\"fl-inline\">T</span>. Every product with a different cosine becomes a sum of oscillations with nonzero integer frequencies in units of <span class=\"fl-inline\">\\omega_0</span>. Each integrates to zero. The sine products and the constant term vanish on averaging as well.</p><p>The matching product is different because <span class=\"fl-inline\">\\cos^2(2\\omega_0t)</span> has average <span class=\"fl-inline\">1/2</span>. Doubling the average picks out the coefficient.</p><span class=\"fl-display\">a_2=\\frac{2}{T}\\int_0^T f(t)\\cos(2\\omega_0t)\\,dt.</span><p>An incomplete period spoils the cancellation. Even a large fundamental alone can then give a misleading reading in the second-harmonic channel.</p>",
    "heading": "Extracting just one frequency"
   },
   {
    "body": "<p><b>Problem.</b> List the nonzero real Fourier coefficients of the following waveform, using <span class=\"fl-inline\">a_0</span> for the mean.</p><span class=\"fl-display\">f(t)=2+3\\cos \\omega_0  t-\\sin 2\\omega_0  t</span><p><b>Solution.</b> The argument determines the index and the trigonometric function picks the coefficient family. The constant gives <span class=\"fl-inline\">a_0=2</span>. The first cosine gives <span class=\"fl-inline\">a_1=3</span>, and the negative second sine gives <span class=\"fl-inline\">b_2=-1</span>. The other coefficients vanish.</p><p><b>Check.</b> The second harmonic has positive amplitude one. For the convention <span class=\"fl-inline\">A_2\\cos(2\\omega_0t-\\phi_2)</span> choose <span class=\"fl-inline\">\\phi_2=-\\pi/2</span>, since <span class=\"fl-inline\">\\cos(2\\omega_0t+\\pi/2)=-\\sin(2\\omega_0t)</span>. The sign of a coefficient carries phase information.</p>",
    "heading": "Worked Example 4 - Reading a short series",
    "kind": "example"
   },
   {
    "body": "<p>One harmonic can be written</p><span class=\"fl-display\">a_n\\cos  n\\omega_0  t+b_n\\sin  n\\omega_0  t=A_n\\cos (n\\omega_0  t-\\phi _n)</span><p>where</p><span class=\"fl-display\">A_n=\\sqrt{a_n^2+b_n^2}</span><p>and a consistent phase convention satisfies</p><span class=\"fl-display\">a_n=A_n\\cos \\phi _n,\\quad  b_n=A_n\\sin \\phi _n</span><p>Use a two-argument inverse tangent to place <i>φ<sub>n</sub></i> in the correct quadrant. The amplitude spectrum <i>A<sub>n</sub></i> ignores phase; the full waveform generally does not.</p>",
    "heading": "Amplitude and phase form",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A harmonic has cosine coefficient <span class=\"fl-inline\">a_n=3</span> and sine coefficient <span class=\"fl-inline\">b_n=4</span>. Write the term as a single shifted cosine.</p><p><b>Solution.</b> Expand <span class=\"fl-inline\">A_n\\cos(n\\omega_0t-\\phi_n)</span>. Matching the two terms gives <span class=\"fl-inline\">A_n\\cos\\phi_n=3</span> and <span class=\"fl-inline\">A_n\\sin\\phi_n=4</span>. Squaring and adding gives <span class=\"fl-inline\">A_n=5</span>. Both coefficients are positive, placing the phase in the first quadrant.</p><span class=\"fl-display\">\\phi _n=\\tan^{-1}(4/3)=53.13^\\circ</span><p>The harmonic is <span class=\"fl-inline\">5\\cos(n\\omega_0t-53.13^\\circ)</span>. Its value at <span class=\"fl-inline\">t=0</span> is <span class=\"fl-inline\">3</span> and the initial slope is positive. The opposite sign in the phase would reverse that slope.</p>",
    "heading": "Worked Example 5 - Amplitude and phase",
    "kind": "example"
   },
   {
    "body": "<p>Can two waveforms have the same harmonic amplitudes but different shapes?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>Yes. Write <span class=\"fl-inline\">\\theta=\\omega_0t</span> and compare</p><span class=\"fl-display\">f=\\cos\\theta+\\cos(2\\theta),\\qquad</span><span class=\"fl-display\">g=\\cos\\theta-\\cos(2\\theta).</span><p>Each has unit amplitudes at the first two harmonics. Yet at <span class=\"fl-inline\">\\theta=0</span> the first signal is two and the second is zero. At <span class=\"fl-inline\">\\theta=\\pi/2</span> the values are <span class=\"fl-inline\">-1</span> and <span class=\"fl-inline\">+1</span>. Their traces differ even when a listener finds the sustained tones hard to distinguish.</p>"
   },
   {
    "body": "<p>A time shift <i>t→ t-t<sub>0</sub></i> leaves each harmonic amplitude <i>A<sub>n</sub></i> unchanged but rotates its cosine and sine coefficients by phase <i>nω<sub>0</sub>t<sub>0</sub></i>. The spectrum's magnitude is independent of time origin, while phase spectrum records alignment.</p><p>If a function is even about the chosen origin, <i>f(-t)=f(t)</i>, all sine coefficients vanish. If it is odd, <i>f(-t)=-f(t)</i>, the constant and cosine coefficients vanish. If it has half-wave antisymmetry,</p><span class=\"fl-display\">f(t+T/2)=-f(t)</span><p>all even harmonics vanish.</p>",
    "heading": "Time shifts and symmetry",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A zero-mean square wave is odd and has half-wave antisymmetry. Which coefficient families can survive?</p><p><b>Solution.</b> On an interval centered at zero, multiplying an odd waveform by a cosine gives an odd integrand. Thus the mean and every cosine coefficient vanish. Multiplication by a sine gives an even integrand, so an additional test is needed.</p><p>Let <span class=\"fl-inline\">\\omega_0=2\\pi/T</span>. Pair each time <span class=\"fl-inline\">t</span> in the first half-period with <span class=\"fl-inline\">t+T/2</span> in the second. The signal changes sign and the sine gains a factor <span class=\"fl-inline\">(-1)^n</span>. Combining the halves gives</p><span class=\"fl-display\">b_n=\\frac{2}{T}\\left[1-(-1)^n\\right]\\int_0^{T/2} f(t)\\sin(n\\omega_0t)\\,dt.</span><p>Even indices cancel. For an ideal square wave equal to <span class=\"fl-inline\">+A</span> on the first half-period, the integral is <span class=\"fl-inline\">2A/(n\\omega_0)</span> at odd indices. Hence <span class=\"fl-inline\">b_n=4A/(n\\pi)</span> for odd <span class=\"fl-inline\">n</span>. Changing the sign of the whole wave changes the signs of these coefficients but keeps the same missing harmonics.</p>",
    "heading": "Worked Example 6 - Symmetry forecast",
    "kind": "example"
   }
  ]
 },
 {
  "id": "3",
  "title": "Quality and consonance",
  "page": 11,
  "groups": [
   {
    "body": "<p>Two instruments playing the same pitch share a fundamental period, but their harmonic amplitudes differ. A nearly pure tone has mostly one sinusoid. A rich tone has substantial higher harmonics. Instrument construction determines how a source excites modes and how efficiently each mode radiates into air.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-50T-11-16.webp\" alt=\"A periodic tone has spectral lines at integer multiples of a fundamental · frequency · amplitude · 1f0 2f0 3f0 4f0 5f0 6f0\"></button><figcaption>Two tones with the same fundamental can have different harmonic amplitudes, producing different steady spectral qualities.</figcaption></figure><p>An additive synthesizer recreates timbres by combining oscillators at <i>f<sub>0</sub>,2f<sub>0</sub>,3f<sub>0</sub>,..</i> with chosen amplitudes. Harmonic phases matter to the exact pressure waveform and transients, even though the ear is often less sensitive to phase changes in a steady complex tone than a waveform recorder is.</p>",
    "heading": "Timbre as harmonic composition",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two tones have harmonic amplitudes <span class=\"fl-inline\">(1,0.10,0.05)</span> and <span class=\"fl-inline\">(1,0.60,0.40)</span> at indices one through three. Which has stronger upper harmonics relative to the fundamental?</p><p><b>Solution.</b> Compare the upper harmonics' combined mean square to that of the fundamental. The common factor <span class=\"fl-inline\">1/2</span> for squared sinusoids cancels, leaving</p><span class=\"fl-display\">R=\\frac{A_2^2+A_3^2}{A_1^2}.</span><p>For tone A, <span class=\"fl-inline\">R_A=0.10^2+0.05^2=0.0125</span>. For tone B, <span class=\"fl-inline\">R_B=0.60^2+0.40^2=0.52</span>. The second tone has much stronger upper partials by this measure. This calculation alone cannot determine a listener's preference.</p>",
    "heading": "Worked Example 7 - Comparing spectra",
    "kind": "example"
   },
   {
    "body": "<p>Vocal cords provide a harmonic-rich source. The vocal tract acts as a resonant filter. Changing mouth shape emphasizes different frequency regions, called formants in modern speech science. The same vowel can remain recognizable across different pitches even though the harmonic numbers nearest fixed formant frequencies change. Therefore vowel identity is not simply one unchanging ratio of harmonic amplitudes to fundamental.</p>",
    "heading": "Vowels and resonant filtering",
    "major": true
   },
   {
    "body": "<p>If two singers produce the same fundamental frequency, must their vowels and timbres match?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>No. A singer sustaining <span class=\"fl-inline\">200\\,\\mathrm{Hz}</span> produces a pattern that repeats about every <span class=\"fl-inline\">5\\,\\mathrm{ms}</span>. Changing the shape of the vocal tract strengthens some harmonics and weakens others while that period stays fixed. Different resonances, source spectra, onset, phases and radiation patterns can distinguish the vowels and voices.</p>"
   },
   {
    "body": "<p>Two notes in ratio <i>2:1</i> share every upper harmonic of the higher note with an even harmonic of the lower. Notes in ratio <i>3:2</i> share the lower note's third harmonic with the higher note's second. Coincidences among low-order strong harmonics help explain why simple ratios often sound consonant.</p><p>Near but unequal upper harmonics can create rapid beats and roughness. Yet acoustical coincidence is not a complete theory of aesthetics. Musical culture, tuning, context, spectrum, level, and auditory processing also matter.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-50T-12-16.webp\" alt=\"Simple frequency ratios realign after short common periods · ratio 3:2 realigns at a common period\"></button><figcaption>Octave and fifth ratios align low-order harmonics, while slight detuning produces nearby components and audible roughness.</figcaption></figure>",
    "heading": "Coincident harmonics and simple intervals",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Notes have fundamentals <i>300</i> and <i>450 Hz</i>. Identify the lowest shared harmonic frequency.</p><p><b>Solution.</b> Seek the smallest positive integers <span class=\"fl-inline\">m,n</span> such that <span class=\"fl-inline\">300m=450n</span>. Dividing by <span class=\"fl-inline\">150</span> gives <span class=\"fl-inline\">2m=3n</span>, whose smallest solution is <span class=\"fl-inline\">m=3</span>, <span class=\"fl-inline\">n=2</span>. The lower tone’s third harmonic and the higher tone’s second harmonic therefore meet at</p><span class=\"fl-display\">900\\ \\mathrm{Hz}</span><p>The two fundamentals are different, yet these two partials complete the same number of cycles in any fixed time interval.</p>",
    "heading": "Worked Example 8 - Shared harmonics",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Fundamentals are <span class=\"fl-inline\">300</span> and <span class=\"fl-inline\">452</span> hertz. Compare the lower note's third harmonic with the upper note's second.</p><p><b>Solution.</b> The two partials are at <span class=\"fl-inline\">3(300)=900</span> and <span class=\"fl-inline\">2(452)=904</span> hertz. Their relative phase changes by one turn every</p><span class=\"fl-display\">T_b=\\frac{1}{904-900}\\,\\mathrm s=0.25\\,\\mathrm s.</span><p>When these components overlap in one detection channel, the intensity varies four times per second. The variation is weak if either partial has small amplitude.</p><p><b>Check.</b> Lowering the upper fundamental to <span class=\"fl-inline\">450\\,\\mathrm{Hz}</span> moves its second harmonic down by <span class=\"fl-inline\">4\\,\\mathrm{Hz}</span>. The two partials then coincide and the beat disappears.</p>",
    "heading": "Worked Example 9 - Roughness from detuning",
    "kind": "example"
   },
   {
    "body": "<p>An ideal major triad can use ratio <i>4:5:6</i>. Just intonation builds intervals from simple rational ratios, but one fixed set of ratios cannot make every key equally convenient on a fixed-pitch keyboard.</p><p>Equal temperament divides an octave into twelve equal frequency ratios. Each semitone ratio is</p><span class=\"fl-display\">r=2^{1/12}</span><p>After twelve steps, <i>r<sup>12</sup>=2</i>. An equal-tempered fifth spans seven semitones:</p><span class=\"fl-display\">2^{7/12}=1.4983</span><p>close to the just ratio <i>3/2=1.5000</i>.</p>",
    "heading": "Just intonation and equal temperament",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Starting from <i>440 Hz</i>, find the frequency seven semitones higher.</p><p><b>Solution.</b> In equal temperament the same frequency ratio <span class=\"fl-inline\">r</span> is used at each semitone. Twelve steps double frequency, so <span class=\"fl-inline\">r^{12}=2</span> and seven steps multiply the original frequency by <span class=\"fl-inline\">2^{7/12}</span>.</p><span class=\"fl-display\">f=440\\cdot2^{7/12}=659.3\\ \\mathrm{Hz}</span><p>The just fifth would be <span class=\"fl-inline\">(3/2)(440)=660\\,\\mathrm{Hz}</span>. The equal-tempered result is lower by about <span class=\"fl-inline\">0.7\\,\\mathrm{Hz}</span>.</p>",
    "heading": "Worked Example 10 - Equal-tempered note",
    "kind": "example"
   },
   {
    "body": "<p>If a piano key is held silently so its damper is lifted, sounding a lower note can excite the undamped string when one of the lower note's harmonics matches its natural frequency. After damping the original string, the sympathetically excited string can continue ringing. This demonstrates physical harmonic content and resonant coupling.</p><p>The effect depends on spectral amplitude, coupling through the soundboard and air, damping, and tuning. Failure to hear it does not prove the harmonic is absent; the coupling may be weak or the environment noisy.</p>",
    "heading": "Sympathetic resonance",
    "major": true
   },
   {
    "heading": "Self-check · Equal beat rates",
    "kind": "check",
    "body": "<p>With the lower fundamental still at <span class=\"fl-inline\">300\\,\\mathrm{Hz}</span>, the same partial pair produces four beats per second. Find both possible upper fundamentals. Which one is indicated if raising the upper frequency slightly slows the beating?</p>",
    "answer": "<p>The measurement gives an absolute difference,</p><span class=\"fl-display\">|2f-900\\,\\mathrm{Hz}|=4\\,\\mathrm{Hz}.</span><p>The two candidates are <span class=\"fl-inline\">448</span> and <span class=\"fl-inline\">452</span> hertz. Increasing <span class=\"fl-inline\">448\\,\\mathrm{Hz}</span> moves the second harmonic up toward <span class=\"fl-inline\">900\\,\\mathrm{Hz}</span>. Increasing <span class=\"fl-inline\">452\\,\\mathrm{Hz}</span> moves it farther away. Slower beats therefore select <span class=\"fl-inline\">448\\,\\mathrm{Hz}</span>.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The Fourier coefficients",
  "page": 13,
  "groups": [
   {
    "body": "<p>Over a period <span class=\"fl-inline\">T</span> let <span class=\"fl-inline\">\\omega_0=2\\pi/T</span> and take nonnegative integer indices. Products of different harmonics average to zero. You can see why by writing each product as a sum at the difference and sum frequencies. Each nonconstant term completes a whole number of cycles.</p><span class=\"fl-display\">\\int_0^T\\sin (n\\omega_0  t)\\cos (m\\omega_0  t)\\,dt=0</span><span class=\"fl-display\">\\int_0^T\\cos (n\\omega_0  t)\\cos (m\\omega_0  t)\\,dt=\\begin{cases}0&amp;n\\ne m\\\\T/2&amp;n=m&gt;0\\\\T&amp;n=m=0\\end{cases}</span><p>For two sines with positive indices the integral is also zero for unequal indices and <span class=\"fl-inline\">T/2</span> for equal ones. At index zero, however, <span class=\"fl-inline\">\\sin(0t)=0</span> while <span class=\"fl-inline\">\\cos(0t)=1</span>. Only the cosine supplies a constant term. The integral of its square is <span class=\"fl-inline\">T</span>, twice the value for a nonzero harmonic.</p><p>Divide each projection by the integral of the squared basis function. This gives the mean <span class=\"fl-inline\">a_0</span> and, for <span class=\"fl-inline\">n\\ge1</span>, the cosine and sine coefficients.</p><span class=\"fl-display\">a_0=\\frac1T\\int_0^Tf(t)\\,dt</span><span class=\"fl-display\">a_n=\\frac2T\\int_0^Tf(t)\\cos (n\\omega_0  t)\\,dt</span><span class=\"fl-display\">b_n=\\frac2T\\int_0^Tf(t)\\sin (n\\omega_0  t)\\,dt</span><p>Multiplication by one harmonic and averaging removes every other harmonic, like a matched filter.</p>",
    "heading": "How a projection selects one frequency",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Use integrals conceptually to recover coefficients of <i>f=5-2cos3ω<sub>0</sub>t+7sin4ω<sub>0</sub>t</i>.</p><p><b>Solution.</b> The periodic sine and cosine average to zero, leaving <span class=\"fl-inline\">a_0=5</span>. To extract the third cosine coefficient, multiply by <span class=\"fl-inline\">\\cos(3\\omega_0t)</span> and integrate over one period. Only the squared cosine term survives.</p><span class=\"fl-display\">a_3=\\frac2T(-2)\\frac T2=-2.</span><p>Projecting onto <span class=\"fl-inline\">\\sin(4\\omega_0t)</span> in the same way gives <span class=\"fl-inline\">b_4=(2/T)7(T/2)=7</span>. Every other positive-index projection vanishes by orthogonality.</p>",
    "heading": "Worked Example 11 - Coefficients already in series form",
    "kind": "example"
   },
   {
    "body": "<p>When <i>f(t)</i> is defined by different expressions on subintervals, split the coefficient integral at each change. Symmetry can reduce work before integration. Units of every coefficient match units of <i>f</i>, because trigonometric functions are dimensionless and the factor <i>dt/T</i> is dimensionless.</p>",
    "heading": "Piecewise functions",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> During a period, <i>f=3</i> for the first quarter and <i>f=-1</i> for the remaining three quarters. Find <i>a<sub>0</sub></i>.</p><p><b>Solution.</b> Here <span class=\"fl-inline\">a_0</span> is the mean over one period. Split the integral at the level change. The first interval contributes a signed area of <span class=\"fl-inline\">3T/4</span> and the second contributes <span class=\"fl-inline\">(-1)(3T/4)</span>. Divide their sum by <span class=\"fl-inline\">T</span>.</p><span class=\"fl-display\">a_0=\\frac1T\\left[3\\left(\\frac T4\\right)-1\\left(\\frac{3T}4\\right)\\right]=0</span><p>The shorter interval has three times the magnitude of the longer one. Averaging only the two levels would ignore these different durations.</p>",
    "heading": "Worked Example 12 - Mean of a two-level signal",
    "kind": "example"
   },
   {
    "body": "<p>The real series can be written in a two-sided complex form</p><span class=\"fl-display\">f(t)=\\sum_{n=-\\infty}^\\infty c_ne^{in\\omega_0  t}</span><p>where</p><span class=\"fl-display\">c_n=\\frac1T\\int_0^Tf(t)e^{-in\\omega_0  t}\\,dt</span><p>For real <i>f</i>,</p><span class=\"fl-display\">c_{-n}=c_n^*</span><p>Under the chapter's real convention,</p><span class=\"fl-display\">c_0=a_0,\\quad  c_n=\\frac{a_n-ib_n}2\\quad (n&gt;0)</span><p>The official lecture also uses a one-sided real-part complex notation with a different coefficient scaling. State the convention rather than comparing symbols by appearance.</p>",
    "heading": "Complex notation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A harmonic is <span class=\"fl-inline\">6\\cos(2\\omega_0 t)-8\\sin(2\\omega_0 t)</span>. Find <span class=\"fl-inline\">c_2</span> and <span class=\"fl-inline\">c_{-2}</span> using the basis <span class=\"fl-inline\">e^{in\\omega_0 t}</span>.</p><p><b>Solution.</b> Expanding the cosine as a sum of exponentials assigns half its coefficient to each frequency. The sine contributes opposite imaginary parts. At positive index <span class=\"fl-inline\">n</span>, <span class=\"fl-inline\">c_n=(a_n-i b_n)/2</span>. Here <span class=\"fl-inline\">a_2=6</span> and <span class=\"fl-inline\">b_2=-8</span>.</p><span class=\"fl-display\">c_2=\\frac{6-i(-8)}2=3+4i,\\quad  c_{-2}=3-4i</span><p>The two coefficients are conjugates, as required for a real signal. Each has magnitude five, so the pair reconstructs a sinusoid of amplitude ten.</p>",
    "heading": "Worked Example 13 - Real-to-complex conversion",
    "kind": "example"
   },
   {
    "body": "<p>For a broad class of physical piecewise-smooth functions, the Fourier series reconstructs the function at points of continuity. At a jump from <i>f<sub>-</sub></i> to <i>f<sub>+</sub></i>, it converges to</p><span class=\"fl-display\">\\frac{f_-+f_+}2</span><p>The value assigned to the original function at one isolated jump does not change any integral coefficient. A finite partial sum cannot jump instantly; it develops oscillatory ringing near the discontinuity. The limiting overshoot is called the Gibbs phenomenon. Adding more harmonics narrows the affected region but does not make the maximum relative overshoot vanish.</p>",
    "heading": "Convergence at jumps",
    "major": true
   },
   {
    "body": "<p>If a function is redefined at one single time point, do its Fourier coefficients change?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. A single point has zero measure in the integrals. The series' convergence value at a jump is determined by the one-sided limits.</p>"
   },
   {
    "body": "<p>Consider the odd square wave</p><span class=\"fl-display\">f(t)=\\begin{cases}+1&amp;0&lt;t&lt;T/2\\\\-1&amp;-T/2&lt;t&lt;0\\end{cases}</span><p>repeated periodically. Odd symmetry removes <i>a<sub>0</sub></i> and all <i>a<sub>n</sub></i>. Sine projection gives zero for even <i>n</i> and</p><span class=\"fl-display\">b_n=\\frac4{n\\pi}\\quad \\text{for odd }n</span><p>Thus</p><span class=\"fl-display\">f(t)=\\frac4\\pi\\Big[\\sin \\omega_0  t+\\frac13\\sin 3\\omega_0  t+\\frac15\\sin 5\\omega_0  t+\\cdots\\Big]</span><p>At <i>t=T/4</i>, alternating sine signs give</p><span class=\"fl-display\">1=\\frac4\\pi\\Big(1-\\frac13+\\frac15-\\frac17+\\cdots\\Big)</span><p>so the alternating odd reciprocal series equals <i>π/4</i>.</p>",
    "heading": "The square wave",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Write the first three nonzero Fourier terms for the odd square wave that is <span class=\"fl-inline\">+1</span> on <span class=\"fl-inline\">0&lt;t&lt;T/2</span> and <span class=\"fl-inline\">-1</span> on <span class=\"fl-inline\">-T/2&lt;t&lt;0</span>.</p><p><b>Solution.</b> Odd symmetry removes the constant and all cosines. The sine coefficient comes from twice the positive half of the integral because the product is even.</p><span class=\"fl-display\">b_n=\\frac4T\\int_0^{T/2}\\sin(n\\omega_0 t)\\,dt=\\frac{2[1-(-1)^n]}{n\\pi}.</span><p>Even indices vanish. For odd <span class=\"fl-inline\">n</span> the numerator is four. Retain <span class=\"fl-inline\">n=1,3,5</span>.</p><span class=\"fl-display\">f_3(t)=\\frac4\\pi\\Big[\\sin \\omega_0  t+\\frac13\\sin 3\\omega_0  t+\\frac15\\sin 5\\omega_0  t\\Big]</span><p>The subscript here counts retained terms. The highest included harmonic is the fifth. More terms narrow the transition region, although an overshoot remains near each jump.</p>",
    "heading": "Worked Example 14 - First three square-wave harmonics",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> The square wave jumps from <i>-1</i> to <i>+1</i> at <i>t=0</i>. What value does its Fourier series take there?</p><p><b>Solution.</b> At a jump of a piecewise smooth periodic function the Fourier series approaches the mean of the two one-sided limits. Use the value just before the jump and the value just after it.</p><span class=\"fl-display\">\\frac{-1+1}2=0</span><p>There is also a direct check. At <span class=\"fl-inline\">t=0</span> every sine in this particular series vanishes, so even a finite partial sum gives zero there.</p>",
    "heading": "Worked Example 15 - Midpoint at a jump",
    "kind": "example"
   },
   {
    "kind": "check",
    "heading": "The missing zero-frequency sine",
    "body": "<p>A constant signal has value <span class=\"fl-inline\">3</span> for an entire period. Why is its constant coefficient <span class=\"fl-inline\">3</span> instead of <span class=\"fl-inline\">6</span>, and why is there no separate zero-frequency sine coefficient?</p>",
    "answer": "<p>The constant basis function is <span class=\"fl-inline\">\\cos 0=1</span>, whose square integrates to <span class=\"fl-inline\">T</span>. Divide the integral <span class=\"fl-inline\">3T</span> by <span class=\"fl-inline\">T</span> to recover <span class=\"fl-inline\">3</span>. The factor <span class=\"fl-inline\">2/T</span> belongs to nonzero harmonics. At zero frequency the sine is identically zero, so multiplying it by any coefficient adds nothing.</p>"
   },
   {
    "heading": "Worked example 15A - The same pulse at a different time",
    "kind": "example",
    "body": "<p><b>Problem.</b> A centered rectangular pulse train of height <span class=\"fl-inline\">A</span> has duty cycle <span class=\"fl-inline\">1/3</span>. Delay it by <span class=\"fl-inline\">T/4</span>. Which of its first three harmonics now carry sine or cosine coefficients?</p><p><b>Solution.</b> The centered train is even. Its mean is <span class=\"fl-inline\">A/3</span> and direct integration over the pulse gives</p><span class=\"fl-display\">a_n=\\frac{2A}{n\\pi}\\sin(n\\pi/3),\\qquad b_n=0.</span><p>In particular <span class=\"fl-inline\">a_1=\\sqrt3A/\\pi</span>, <span class=\"fl-inline\">a_2=\\sqrt3A/(2\\pi)</span> and <span class=\"fl-inline\">a_3=0</span>. A delay <span class=\"fl-inline\">T/4</span> replaces <span class=\"fl-inline\">\\cos(n\\omega_0t)</span> by <span class=\"fl-inline\">\\cos(n\\omega_0t-n\\pi/2)</span>. Expanding the shifted cosine gives</p><span class=\"fl-display\">a'_n=a_n\\cos(n\\pi/2),\\qquad b'_n=a_n\\sin(n\\pi/2).</span><p>The first term becomes a positive sine. The second becomes a negative cosine. Both coefficients of the third harmonic still vanish.</p><p><b>Check.</b> The shift preserves the pulse area and the length of each coefficient pair. The mean stays <span class=\"fl-inline\">A/3</span>.</p>"
   },
   {
    "heading": "Self-check · A missing line or a phase shift?",
    "kind": "check",
    "body": "<p>A measured first harmonic has <span class=\"fl-inline\">a'_1=0</span> and <span class=\"fl-inline\">b'_1=\\sqrt3A/\\pi</span>, with <span class=\"fl-inline\">A&gt;0</span>. Does the zero cosine projection mean the fundamental is missing? Could a time shift make both projections zero?</p>",
    "answer": "<p>The cosine projection vanishes, but the sine projection is nonzero. Combine both to find the harmonic amplitude,</p><span class=\"fl-display\">A_1=\\sqrt{(a'_1)^2+(b'_1)^2}=\\frac{\\sqrt3 A}{\\pi}.</span><p>Changing the time origin rotates the coefficient pair and preserves its length. A quarter-period shift can put the fundamental entirely into the cosine projection. No shift can make both projections zero while this length is positive.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The energy theorem",
  "page": 18,
  "groups": [
   {
    "body": "<p>For a wave quantity whose energy over a period is proportional to <i>∫<sub>0</sub><sup>T</sup>f<sup>2</sup>dt</i>, insert the Fourier series and expand the square. Orthogonality removes all cross terms between distinct harmonics and between sine and cosine at the same harmonic. Constant and square terms remain:</p><span class=\"fl-display\">\\int_0^Tf^2(t)\\,dt=Ta_0^2+\\frac T2\\sum_{n=1}^\\infty(a_n^2+b_n^2)</span><p>Dividing by <i>T</i> gives mean square:</p><span class=\"fl-display\">\\langle f^2\\rangle=a_0^2+\\frac12\\sum_{n=1}^\\infty(a_n^2+b_n^2)</span><p>This is Parseval's identity for the stated normalization. It says total squared strength equals the sum of squared strengths of orthogonal components.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-50T-18-18.webp\" alt=\"Signal energy equals the sum of its Fourier-component energies · n1 n2 n3 n4 n5 · total · sum of squares\"></button><figcaption>Orthogonal Fourier components contribute independent nonnegative shares whose sum equals the waveform's total mean-square strength.</figcaption></figure>",
    "heading": "Parseval's identity in the chapter convention",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find the mean square of <span class=\"fl-inline\">f(t)=2+3\\cos(\\omega_0t)+4\\sin(2\\omega_0t)</span> over a whole period.</p><p><b>Solution.</b> Expand the square. The two oscillating terms have zero mean and are mutually orthogonal, so each cross term averages to zero. The constant contributes its full square. Each squared sinusoid contributes half its squared amplitude.</p><span class=\"fl-display\">\\langle f^2\\rangle=2^2+\\frac12(3^2+4^2)=4+\\frac{25}2=16.5</span><p>The square of the mean alone would be four. The extra <span class=\"fl-inline\">12.5</span> measures the mean square of the fluctuations around that mean.</p>",
    "heading": "Worked Example 16 - Mean square from coefficients",
    "kind": "example"
   },
   {
    "body": "<p>For harmonic <i>n</i>, the contribution depends on <i>a<sub>n</sub><sup>2</sup>+b<sub>n</sub><sup>2</sup>=A<sub>n</sub><sup>2</sup></i>, not phase <i>φ<sub>n</sub></i>. Shifting a harmonic in time changes its cosine and sine coefficients but preserves their squared sum. Thus total mean square is time-origin invariant.</p><p>In physical systems, energy may include derivatives or frequency-dependent constants. For a string, kinetic and potential energies require <span class=\"fl-inline\">\\partial_t y</span> and <i>y<sub>x</sub></i>; each mode's energy includes frequency and wave-number factors. Parseval's core statement remains: orthogonal modes contribute additively when the correct energy inner product is used.</p>",
    "heading": "Energy distribution and phase",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A voltage in volts is <span class=\"fl-inline\">v(t)=10\\cos(\\omega_0t)+6\\sin(3\\omega_0t)</span>. Find the rms voltage.</p><p><b>Solution.</b> The harmonics have different frequencies, so their product averages to zero over the common period. The given coefficients are peak amplitudes. Each harmonic contributes half its peak squared to the mean square.</p><span class=\"fl-display\">\\langle v^2\\rangle=\\frac12(10^2+6^2)=68\\ \\mathrm V^2</span><p>The units are still volts squared. Take the positive square root to get the rms voltage.</p><span class=\"fl-display\">v_{\\mathrm{rms}}=\\sqrt{68}\\ \\mathrm V=8.246\\ \\mathrm V</span><p>This exceeds the fundamental’s rms voltage <span class=\"fl-inline\">10/\\sqrt2</span> because the third harmonic adds positive mean square. Adding the two rms voltages directly would include a spurious cross term.</p>",
    "heading": "Worked Example 17 - RMS value",
    "kind": "example"
   },
   {
    "body": "<p>Can two signals with identical amplitude spectra but different phase spectra have the same mean square?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> Yes. Parseval depends on harmonic amplitude squares, so phase changes leave total mean square unchanged even though waveform shape can differ.</p>"
   },
   {
    "body": "<p>For the unit square wave, <i>f<sup>2</sup>=1</i> except at isolated jumps, so <span class=\"fl-inline\">\\langle f^2\\rangle=1</span>. Parseval with <i>b<sub>n</sub>=4/(nπ)</i> for odd <i>n</i> gives</p><span class=\"fl-display\">1=\\frac12\\sum_{n=1,3,5,\\ldots}^\\infty\\frac{16}{n^2\\pi^2}</span><p>Therefore</p><span class=\"fl-display\">\\sum_{n=1,3,5,\\ldots}^\\infty\\frac1{n^2}=\\frac{\\pi^2}8</span><p>This provides an independent check on coefficient normalization.</p>",
    "heading": "Square-wave energy check",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> What fraction of unit square-wave mean square lies in the fundamental?</p><p><b>Solution.</b> The unit square wave spends the whole period at magnitude one apart from the jumps, so its mean square is one. Its fundamental has peak amplitude <span class=\"fl-inline\">4/\\pi</span>. The mean of a squared sine is one half, giving the following fraction of total mean square.</p><span class=\"fl-display\">\\frac12\\left(\\frac4\\pi\\right)^2=\\frac8{\\pi^2}=0.8106</span><p>The fundamental accounts for about <span class=\"fl-inline\">81.1\\%</span>. The remaining harmonics carry less mean square but play a large role in shaping the steep transitions.</p>",
    "heading": "Worked Example 18 - Energy in the fundamental",
    "kind": "example"
   },
   {
    "body": "<p>What numerical series follows if the harmonic amplitudes decay as <span class=\"fl-inline\">1/n^2</span>? Consider the periodic extension of</p><span class=\"fl-display\">g(t)=\\left(t-\\frac T2\\right)^2,\\quad 0\\le t\\le T</span><p>Its values agree at the endpoints, although the slope changes at the join. Since <span class=\"fl-inline\">g(T-t)=g(t)</span>, the sine coefficients vanish. Substituting <span class=\"fl-inline\">u=t-T/2</span> makes the mean an integral over a symmetric interval,</p><span class=\"fl-display\">a_0=\\frac1T\\int_0^T\\left(t-\\frac T2\\right)^2dt=\\frac{T^2}{12}</span><p>For <span class=\"fl-inline\">n\\ge1</span>, put <span class=\"fl-inline\">q=2\\pi n/T</span>. The boundary term containing <span class=\"fl-inline\">\\sin(qt)</span> vanishes in the first integration by parts, leaving</p><span class=\"fl-display\">\\int_0^T g(t)\\cos(qt)\\,dt</span><span class=\"fl-display\">=-\\frac1q\\int_0^T g'(t)\\sin(qt)\\,dt.</span><p>Integrating once more gives a boundary contribution <span class=\"fl-inline\">[g'(T)-g'(0)]/q^2=2T/q^2</span>. The remaining integral vanishes because <span class=\"fl-inline\">g''=2</span> and the cosine has zero integral. Multiplying by <span class=\"fl-inline\">2/T</span> yields</p><span class=\"fl-display\">a_n=\\frac2T\\int_0^T\\left(t-\\frac T2\\right)^2\\cos \\left(\\frac{2\\pi nt}T\\right)\\,dt=\\frac{T^2}{\\pi^2n^2}</span><p>To apply Parseval, average the squared waveform. The same centered substitution now integrates <span class=\"fl-inline\">u^4</span>,</p><span class=\"fl-display\">\\langle g^2\\rangle=\\frac1T\\int_0^T\\left(t-\\frac T2\\right)^4dt=\\frac{T^4}{80}</span><p>The mean contributes its full square. Every positive-index cosine contributes half its squared coefficient, giving</p><span class=\"fl-display\">\\frac{T^4}{80}=\\left(\\frac{T^2}{12}\\right)^2+\\frac12\\sum_{n=1}^\\infty\\left(\\frac{T^2}{\\pi^2n^2}\\right)^2</span><p>After division by <span class=\"fl-inline\">T^4</span>, subtract the mean contribution. The remainder is <span class=\"fl-inline\">1/80-1/144=1/180</span>. Multiplying by <span class=\"fl-inline\">2\\pi^4</span> gives</p><span class=\"fl-display\">\\sum_{n=1}^\\infty\\frac1{n^4}=\\frac{\\pi^4}{90}</span><p>The fourth power arose because each coefficient already contained a reciprocal square before the mean-square calculation.</p>",
    "heading": "A fourth-power sum from a quadratic waveform",
    "major": true
   },
   {
    "heading": "Self-check · What does removing the mean cost?",
    "kind": "check",
    "body": "<p>For the quadratic waveform above, subtract <span class=\"fl-inline\">T^2/12</span> from every sample. What fraction of the original mean square remains? Do any of the nonconstant coefficients change?</p>",
    "answer": "<p>The constant basis function is orthogonal to every nonzero harmonic, so the subtraction changes only <span class=\"fl-inline\">a_0</span>. The remaining mean square is <span class=\"fl-inline\">T^4/180</span>. Its fraction of the original is</p><span class=\"fl-display\">\\frac{T^4/180}{T^4/80}=\\frac49.</span><p>The other <span class=\"fl-inline\">5/9</span> came from the squared mean. Subtracting the mean directly from the rms value would give an incorrect result because orthogonal contributions add in mean square.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Nonlinear responses",
  "page": 21,
  "groups": [
   {
    "body": "<p>Fourier analysis decomposes a waveform; it does not by itself say how its components were produced. A linear time-invariant system driven by one sinusoid responds at that same frequency in steady state, changing only amplitude and phase. A memoryless nonlinear element can create new frequencies because output is not strictly proportional to input.</p><p>A simple weakly nonlinear model is</p><span class=\"fl-display\">x_{\\mathrm{out}}(t)=K[x_{\\mathrm{in}}(t)+\\varepsilon x_{\\mathrm{in}}^2(t)]</span><p>where <i>ε</i> is small over the operating range. For <i>x<sub>in</sub>=cosω t</i>,</p><span class=\"fl-display\">x_{\\mathrm{out}}=K[\\cos \\omega  t+\\frac{\\varepsilon}2+\\frac{\\varepsilon}2\\cos 2\\omega  t]</span><p>The output contains the original frequency, a second harmonic, and a nonzero average. Producing a DC or mean shift from an alternating input is called <b>rectification</b>. Because the time waveform is no longer a pure cosine, it is also described as distorted.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-50T-22-17.webp\" alt=\"A nonlinear response creates harmonics absent from the input · nonlinear · response · 1f 2f 3f\"></button><figcaption>A nonlinear response reshapes a sinusoid, producing rectification and spectral lines at multiples of the input frequency.</figcaption></figure>",
    "heading": "Linear response, nonlinear response, and rectification",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Let <span class=\"fl-inline\">y=x+\\alpha x^2</span> with <span class=\"fl-inline\">x=A\\cos(\\omega t)</span>. Identify the output frequencies and how their amplitudes scale with <span class=\"fl-inline\">A</span>.</p><p><b>Solution.</b> Substitution gives a linear cosine and a term <span class=\"fl-inline\">\\alpha A^2\\cos^2(\\omega t)</span>. The identity <span class=\"fl-inline\">\\cos^2 u=(1+\\cos 2u)/2</span> separates this second term into a constant and an oscillation.</p><span class=\"fl-display\">y=A\\cos \\omega  t+\\frac{\\alpha  A^2}2+\\frac{\\alpha  A^2}2\\cos 2\\omega  t</span><p>The fundamental at <span class=\"fl-inline\">\\omega</span> scales as <span class=\"fl-inline\">A</span>. The constant offset and the coefficient at <span class=\"fl-inline\">2\\omega</span> both equal <span class=\"fl-inline\">\\alpha A^2/2</span>. Doubling the input therefore doubles the fundamental but quadruples each quadratic contribution.</p>",
    "heading": "Worked Example 19 - Quadratic nonlinearity",
    "kind": "example"
   },
   {
    "body": "<p>A polynomial response can include <i>x<sup>3</sup>,x<sup>4</sup>,..</i> Each power can be reduced to a sum of harmonics. For example,</p><span class=\"fl-display\">\\cos ^3\\theta =\\frac34\\cos \\theta +\\frac14\\cos 3\\theta</span><p>A cubic nonlinearity modifies the fundamental and creates a third harmonic, but it creates neither DC nor a second harmonic for a centered single-cosine input. A fourth-order term can create DC, a second harmonic, and a fourth harmonic. Symmetry of the response law therefore helps predict which distortion orders appear.</p>",
    "heading": "Higher-order harmonic generation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> The fundamental amplitude grows approximately as <span class=\"fl-inline\">A</span>, the second harmonic as <span class=\"fl-inline\">A^2</span> and the third as <span class=\"fl-inline\">A^3</span>. What weak response terms are consistent with those slopes?</p><p><b>Solution.</b> Take <span class=\"fl-inline\">x=A\\cos u</span> with <span class=\"fl-inline\">u=\\omega t</span> and try <span class=\"fl-inline\">y=ax+bx^2+cx^3</span>. Use the double-angle and triple-angle identities to separate the powers into harmonics.</p><span class=\"fl-display\">bx^2=\\tfrac12 bA^2(1+\\cos 2u),</span><span class=\"fl-display\">cx^3=\\tfrac14 cA^3(3\\cos u+\\cos 3u).</span><p>The second harmonic and the constant offset both have coefficient <span class=\"fl-inline\">bA^2/2</span>. The third harmonic has coefficient <span class=\"fl-inline\">cA^3/4</span>. The fundamental also acquires a cubic correction, giving <span class=\"fl-inline\">aA+3cA^3/4</span>. Its linear scaling should be most accurate at low drive. Check the source harmonics and noise floor before assigning these terms to the device.</p>",
    "heading": "Worked Example 20 - Quadratic and cubic signatures",
    "kind": "example"
   },
   {
    "body": "<p>Let a nonlinear input contain two tones,</p><span class=\"fl-display\">x_{\\mathrm{in}}=A\\cos \\omega _1t+B\\cos \\omega _2t</span><p>The quadratic response contains the cross term</p><span class=\"fl-display\">2AB\\cos \\omega _1t\\cos \\omega _2t=AB\\cos [(\\omega _1+\\omega _2)t]+AB\\cos [(\\omega _1-\\omega _2)t]</span><p>Thus a nonlinearity generates sum and difference frequencies in addition to DC and the two second harmonics. When <i>ω<sub>1</sub>=ω<sub>c</sub></i> is a high carrier frequency and <i>ω<sub>2</sub>=ω<sub>m</sub></i> is a much lower message or modulation frequency, the same product has two equivalent descriptions:</p><ul><li>in time, the carrier amplitude varies at <i>ω<sub>m</sub></i>;</li><li>in frequency, lower and upper sidebands appear at <i>ω<sub>c</sub>-ω<sub>m</sub></i> and <i>ω<sub>c</sub>+ω<sub>m</sub></i>.</li></ul><p>The time-domain amplitude-modulation view and the frequency-domain sideband view are not competing mechanisms. They are two representations of the same product-to-sum identity. Beating of the two nearby sidebands produces the same slow envelope description.</p>",
    "heading": "Modulation and the sideband description",
    "major": true
   },
   {
    "body": "<p>Nonlinearity can be unwanted or deliberately useful:</p><ul><li><b>Hearing and audio equipment.</b> At high levels, the ear can generate sensations of harmonics and combination tones even when the incident sound contains purer components. Amplifiers and loudspeakers also have finite nonlinearities; their added harmonics and intermodulation products are distortion, which high-fidelity design tries to suppress. A careful experiment must distinguish products generated in the source, playback chain, microphone, and ear.</li><li><b>AM radio.</b> A transmitter uses a nonlinear modulator or multiplier to combine a low-frequency message with a high-frequency carrier, creating carrier-adjacent sidebands. A receiver uses envelope detection or nonlinear mixing so an appropriate difference component reproduces the message band.</li><li><b>Nonlinear optics.</b> Ordinary light-matter response is nearly linear at modest fields. Intense coherent light can drive higher-order polarization in a nonlinear medium, generating a second harmonic at <i>2ω</i>. In vacuum this component has half the input wavelength and therefore lies toward the blue or ultraviolet relative to the input.</li></ul><p>Quadratic self-products scale as <i>A<sup>2</sup></i> or <i>B<sup>2</sup></i>, and two-tone cross products scale as <i>AB</i>. These level dependences explain why nonlinear effects strengthen rapidly for large signals and provide an experimental way to separate them from linear filtering.</p>",
    "heading": "Practical consequences and applications",
    "major": true
   },
   {
    "body": "<p>A detector’s output is <span class=\"fl-inline\">y=x+\\alpha x^2</span>. You apply two distinct positive frequencies <span class=\"fl-inline\">f_1</span> and <span class=\"fl-inline\">f_2</span>. Both input amplitudes are halved without changing the frequencies. How does the amplitude of the difference-frequency component change? Assume no other term lands at that frequency.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>For input amplitudes <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">B</span>, squaring produces the mixed term</p><span class=\"fl-display\">y_{\\rm mix}=2\\alpha AB\\cos(2\\pi f_1t)\\cos(2\\pi f_2t).</span><p>The product identity splits this into a sum and a difference tone, each with coefficient <span class=\"fl-inline\">\\alpha AB</span>. Halving both inputs multiplies the product by one quarter. The difference-frequency amplitude falls to one quarter and its frequency stays at <span class=\"fl-inline\">|f_1-f_2|</span>. A measurement of power proportional to squared amplitude would fall to one sixteenth.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 24,
  "groups": [
   {
    "heading": "Deep reasoning extensions",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Product-to-sum identities make orthogonality transparent:</p><span class=\"fl-display\">\\cos  n\\omega_0  t\\cos  m\\omega_0  t=\\frac12\\cos [(n-m)\\omega_0  t]+\\frac12\\cos [(n+m)\\omega_0  t]</span><p>When <i>n≠ m</i>, both right-side cosines complete an integer number of cycles during <i>T</i>, so each integral is zero. When <i>n=m</i>, the difference-frequency cosine becomes <i>cos0=1</i>, while the sum-frequency term still averages to zero. The integral is then <i>T/2</i>.</p><p>Similarly,</p><span class=\"fl-display\">\\sin  n\\omega_0  t\\sin  m\\omega_0  t=\\frac12\\cos [(n-m)\\omega_0  t]-\\frac12\\cos [(n+m)\\omega_0  t]</span><p>and sine-cosine products become sums of sines that average to zero. Orthogonality is therefore another consequence of frequency addition and difference-the same algebra that produced beats and sidebands.</p><p>The coefficients are projections because multiplying <i>f</i> by one basis function and integrating eliminates every perpendicular component. The factor <i>2/T</i> divides by the basis function's squared norm <i>T/2</i>. The constant has squared norm <i>T</i>, so its projection uses <i>1/T</i>.</p>",
    "heading": "Extension 1 - Deriving orthogonality rather than memorizing it",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">\\omega_0=2\\pi/T</span>, evaluate the following integral over one period.</p><span class=\"fl-display\">\\int_0^T\\cos (3\\omega_0  t)\\cos (5\\omega_0  t)\\,dt</span><p><b>Solution.</b> Set <span class=\"fl-inline\">\\theta=\\omega_0t</span>. Then</p><span class=\"fl-display\">\\cos(3\\theta)\\cos(5\\theta)</span><span class=\"fl-display\">=\\tfrac12[\\cos(2\\theta)+\\cos(8\\theta)].</span><p>The two terms complete two and eight cycles over the same interval. Each integrates to zero because the antiderivative is a sine that has matching endpoint values. The full integral is zero.</p><p><b>Check.</b> Replacing index five by three would make the difference frequency zero. The resulting constant <span class=\"fl-inline\">1/2</span> would contribute <span class=\"fl-inline\">T/2</span>.</p>",
    "heading": "Worked Example 21 - An orthogonality integral",
    "kind": "example"
   },
   {
    "body": "<p>Would this same <i>3</i>-and-<i>5</i> cosine-product integral vanish over any interval of length <i>T/2</i>?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> Yes. Product-to-sum produces cosines at <i>2ω<sub>0</sub></i> and <i>8ω<sub>0</sub></i>; during <i>T/2</i> they complete one and four full cycles, respectively, so both integrals vanish regardless of the interval's starting phase. This special result should not be overgeneralized: arbitrary pairs need not remain orthogonal on an arbitrarily shifted half-period, whereas a full period guarantees orthogonality for every distinct integer-harmonic pair.</p>"
   },
   {
    "body": "<p>Suppose</p><span class=\"fl-display\">f(t)=A_n\\cos (n\\omega_0  t-\\phi _n)</span><p>Shift the waveform by <i>t<sub>0</sub></i>:</p><span class=\"fl-display\">g(t)=f(t-t_0)=A_n\\cos [n\\omega_0  t-(\\phi _n+n\\omega_0  t_0)]</span><p>The amplitude stays <i>A<sub>n</sub></i>, but phase advances by <i>nω<sub>0</sub>t<sub>0</sub></i>. In coefficient form,</p><span class=\"fl-display\">\\begin{pmatrix}a'_n\\\\mathbf'_n\\end{pmatrix}=\\begin{pmatrix}\\cos \\theta _n&amp;-\\sin \\theta _n\\\\\\sin \\theta _n&amp;\\cos \\theta _n\\end{pmatrix}\\begin{pmatrix}a_n\\\\mathbf_n\\end{pmatrix}</span><p>with a sign choice tied to shift convention and <i>θ<sub>n</sub>=nω<sub>0</sub>t<sub>0</sub></i>. This is a rotation, so</p><span class=\"fl-display\">(a'_n)^2+(b'_n)^2=a_n^2+b_n^2</span><p>Parseval is therefore invariant under choosing a different time origin.</p>",
    "heading": "Extension 2 - Time origin rotates coefficients",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Delay <span class=\"fl-inline\">f(t)=\\cos\\omega_0t</span> by one quarter of its period <span class=\"fl-inline\">T</span> to form <span class=\"fl-inline\">g(t)=f(t-T/4)</span>. How do the cosine and sine coefficients change?</p><p><b>Solution.</b> One period corresponds to <span class=\"fl-inline\">\\omega_0T=2\\pi</span>. Subtracting <span class=\"fl-inline\">T/4</span> in the argument therefore subtracts <span class=\"fl-inline\">\\pi/2</span> in phase. Apply the cosine difference identity.</p><span class=\"fl-display\">g(t)=\\cos (\\omega_0  t-\\pi/2)=\\sin \\omega_0  t</span><p>The coefficient pair <span class=\"fl-inline\">(a_1,b_1)</span> changes from <span class=\"fl-inline\">(1,0)</span> to <span class=\"fl-inline\">(0,1)</span> with amplitude <span class=\"fl-inline\">\\sqrt{a_1^2+b_1^2}=1</span> throughout. Check the sign at <span class=\"fl-inline\">t=T/4</span>. The delayed waveform must reach its original maximum there, which selects positive sine.</p>",
    "heading": "Worked Example 22 - Quarter-period shift",
    "kind": "example"
   },
   {
    "body": "<p>Fourier coefficient decay reflects waveform smoothness. A waveform with a jump, such as a square wave or sawtooth, typically has amplitudes decreasing as <i>1/n</i>. A continuous triangle wave with corners but no jump has amplitudes decreasing as <i>1/n<sup>2</sup></i>. A function with more continuous derivatives usually has still faster decay.</p><p>This can be understood by integration by parts. Differentiation multiplies a harmonic coefficient by <i>nω<sub>0</sub></i>. If a derivative remains well behaved, the original coefficient must fall fast enough to compensate. A jump behaves like a concentrated derivative and produces slow decay.</p><p>An odd sawtooth can have a series of the form</p><span class=\"fl-display\">f(t)\\propto\\sum_{n=1}^\\infty\\frac{(-1)^{n+1}}n\\sin (n\\omega_0  t)</span><p>containing all harmonics. A symmetric triangle wave contains only odd harmonics with amplitudes proportional to <i>1/n<sup>2</sup></i>, often with alternating signs. The square wave also contains odd harmonics but falls only as <i>1/n</i>. Thus harmonic presence alone does not determine shape; coefficient decay and phase matter.</p>",
    "heading": "Extension 3 - Sawtooth, triangle, and smoothness",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Spectrum A has an amplitude envelope proportional to <span class=\"fl-inline\">1/n</span> and spectrum B one proportional to <span class=\"fl-inline\">1/n^2</span>. Which suggests a smoother periodic trace?</p><p><b>Solution.</b> Let <span class=\"fl-inline\">M(n)</span> denote the envelope magnitude at the <span class=\"fl-inline\">n</span>th harmonic. Compare two indices a factor of ten apart.</p><span class=\"fl-display\">\\frac{M_A(10n)}{M_A(n)}=\\frac1{10},\\qquad \\frac{M_B(10n)}{M_B(n)}=\\frac1{100}.</span><p>If the envelopes coincide at <span class=\"fl-inline\">n</span>, the envelope in B is ten times smaller at <span class=\"fl-inline\">10n</span>. This faster decay suggests a smoother trace.</p><p><b>Reason.</b> For a piecewise smooth periodic signal, integrating the Fourier coefficient by parts introduces <span class=\"fl-inline\">1/(in\\omega_0)</span>. Jumps in value leave boundary terms of order <span class=\"fl-inline\">1/n</span>. If the value is continuous across all joins, including the period boundary, these terms cancel. Integrating once more can leave terms of order <span class=\"fl-inline\">1/n^2</span> from jumps in slope. The envelope alone cannot locate the features because translation changes the phases without changing any coefficient magnitude.</p>",
    "heading": "Worked Example 23 - Spectral smoothness diagnosis",
    "kind": "example"
   },
   {
    "body": "<p>Consider a pulse train of amplitude <i>A</i> that is on for fraction <i>D</i> of each period and zero otherwise. Center the pulse about zero for even symmetry. Then sine coefficients vanish. The mean is</p><span class=\"fl-display\">a_0=AD</span><p>Cosine coefficients have a sinc-like envelope:</p><span class=\"fl-display\">a_n=\\frac{2A}{n\\pi}\\sin (n\\pi D)</span><p>The zeros depend on duty cycle. For <i>D=1/2</i>, even harmonics vanish because <i>sin(nπ/2)=0</i> for even <i>n</i>. As pulses become narrower, the spectrum spreads across more harmonics. This is the time-frequency reciprocal principle in periodic form.</p>",
    "heading": "Extension 4 - Duty-cycle pulse train",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A pulse of height <span class=\"fl-inline\">A</span> centered on <span class=\"fl-inline\">t=0</span> fills one third of each period and is zero otherwise. Which positive harmonics vanish in the cosine spectrum?</p><p><b>Solution.</b> For duty fraction <span class=\"fl-inline\">D</span>, integrate over the interval from <span class=\"fl-inline\">-DT/2</span> to <span class=\"fl-inline\">DT/2</span>. Using <span class=\"fl-inline\">\\omega_0=2\\pi/T</span>, the coefficient for <span class=\"fl-inline\">n\\ge1</span> is</p><span class=\"fl-display\">a_n=\\frac{2A}{T}\\int_{-DT/2}^{DT/2}\\cos(n\\omega_0t)\\,dt</span><span class=\"fl-display\">=\\frac{2A}{n\\pi}\\sin(n\\pi D).</span><p>For <span class=\"fl-inline\">D=1/3</span>, the sine vanishes at <span class=\"fl-inline\">n=3,6,9,\\ldots</span>. The constant term must be computed separately. The pulse area divided by the period is <span class=\"fl-inline\">ADT/T=A/3</span>, so the mean survives.</p>",
    "heading": "Worked Example 24 - Pulse-train coefficients",
    "kind": "example"
   },
   {
    "body": "<p>In the two-sided complex representation,</p><span class=\"fl-display\">f(t)=\\sum_{n=-\\infty}^\\infty c_ne^{in\\omega_0  t}</span><p>For real <i>f</i>, taking the complex conjugate gives</p><span class=\"fl-display\">f(t)=\\sum_n c_n^*e^{-in\\omega_0  t}</span><p>Relabeling the index shows <i>c<sub>-n</sub>=c<sub>n</sub><sup>*</sup></i>. Therefore negative-frequency coefficients do not add independent information for a real signal; they ensure the sum is real.</p><p>Parseval becomes</p><span class=\"fl-display\">\\frac1T\\int_0^T|f(t)|^2\\,dt=\\sum_{n=-\\infty}^\\infty|c_n|^2</span><p>For real <i>f</i>, the positive and negative members of each pair contribute equally. With <i>c<sub>n</sub>=(a<sub>n</sub>-ib<sub>n</sub>)/2</i>, their combined contribution is</p><span class=\"fl-display\">2|c_n|^2=\\frac12(a_n^2+b_n^2)</span><p>matching the real-series theorem.</p>",
    "heading": "Extension 5 - Complex coefficients and conjugate symmetry",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Let <i>f=4cosω<sub>0</sub>t</i>. Find nonzero complex coefficients and mean square.</p><p><b>Solution.</b> Euler’s identity writes the signal as <span class=\"fl-inline\">2e^{i\\omega_0t}+2e^{-i\\omega_0t}</span>. The two nonzero coefficients are <span class=\"fl-inline\">c_1=c_{-1}=2</span>. Complex Parseval sums the squared magnitudes over both positive and negative indices.</p><span class=\"fl-display\">\\langle f^2\\rangle=|2|^2+|2|^2=8</span><p>The direct mean-square calculation <span class=\"fl-inline\">4^2/2=8</span> agrees. Counting only the positive index while keeping these two-sided coefficients would lose half of the mean square.</p>",
    "heading": "Worked Example 25 - Complex Parseval check",
    "kind": "example"
   },
   {
    "body": "<p>The <i>N</i>-harmonic partial sum is</p><span class=\"fl-display\">S_N(t)=a_0+\\sum_{n=1}^N[a_n\\cos  n\\omega_0  t+b_n\\sin  n\\omega_0  t]</span><p>At smooth points, increasing <i>N</i> generally improves local accuracy. Near a jump, the finite sum must transition continuously and therefore rings. The largest overshoot approaches about nine percent of the jump height in the classic limit. The ringing region becomes narrower roughly as the shortest included period, so integrated squared error still decreases.</p><p>Filtering or windowing coefficients can reduce ringing at the cost of blurring transitions. This is not a free improvement: suppressing high harmonics removes the very components required for sharp edges. Signal processing continually balances resolution and ringing.</p>",
    "heading": "Extension 6 - Partial sums and Gibbs behavior",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A piecewise smooth periodic function jumps from <span class=\"fl-inline\">2</span> to <span class=\"fl-inline\">8</span>. What value does its Fourier series approach exactly at the jump?</p><p><b>Solution.</b> Separate the midpoint from the step. The left and right limits differ from the midpoint by equal and opposite amounts. At the discontinuity the Fourier limit weights the two sides equally, giving</p><span class=\"fl-display\">\\frac{2+8}2=5</span><p>Assigning the isolated point a different value, even <span class=\"fl-inline\">100</span>, leaves the integrals defining all the coefficients unchanged.</p>",
    "heading": "Worked Example 26 - Jump midpoint",
    "kind": "example"
   },
   {
    "body": "<p>Let <i>S<sub>N</sub></i> be a truncated series and <i>R<sub>N</sub>=f-S<sub>N</sub></i> the omitted remainder. Orthogonality gives</p><span class=\"fl-display\">\\langle R_N^2\\rangle=\\frac12\\sum_{n&gt;N}(a_n^2+b_n^2)</span><p>for zero omitted constant. This is the mean-square truncation error. The Fourier partial sum is the best mean-square approximation among all combinations of the retained harmonics because projection leaves an orthogonal residual.</p><p>For the unit square wave, the fraction captured by the first <i>M</i> nonzero odd harmonics is</p><span class=\"fl-display\">F_M=\\frac8{\\pi^2}\\sum_{j=0}^{M-1}\\frac1{(2j+1)^2}</span><p>The remainder is <i>1-F<sub>M</sub></i>. Although pointwise error near a jump rings, mean-square energy steadily approaches the exact value.</p>",
    "heading": "Extension 7 - Parseval as an error measure",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Estimate the fraction of the mean square of a unit square wave captured by harmonics <span class=\"fl-inline\">1</span>, <span class=\"fl-inline\">3</span> and <span class=\"fl-inline\">5</span>.</p><p><b>Solution.</b> The full mean square is one. Each odd harmonic <span class=\"fl-inline\">n</span> has amplitude <span class=\"fl-inline\">4/(n\\pi)</span> and therefore contributes half its square, <span class=\"fl-inline\">8/(n^2\\pi^2)</span>. The harmonics are orthogonal, so add those three contributions.</p><span class=\"fl-display\">F_3=\\frac8{\\pi^2}\\left(1+\\frac19+\\frac1{25}\\right)=0.933</span><p>About <span class=\"fl-inline\">93.3\\%</span> of the mean square is captured. The remaining <span class=\"fl-inline\">6.7\\%</span> can still produce visible changes near the jumps because mean square is an average over the entire period.</p>",
    "heading": "Worked Example 27 - Three-term square-wave energy",
    "kind": "example"
   },
   {
    "body": "<p>If <i>f</i> is voltage across resistance <i>R</i>, average power is</p><span class=\"fl-display\">P=\\frac{\\langle f^2\\rangle}R</span><p>If <i>f</i> is acoustic pressure, intensity includes division by acoustic impedance under plane-wave conditions. If <i>f</i> is string displacement, total mechanical energy involves time and space derivatives, not displacement square alone. Parseval applies to whichever squared norm is physically appropriate, but the proportionality to energy must be justified.</p>",
    "heading": "Extension 8 - RMS, power, and physical units",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A voltage in volts given by <span class=\"fl-inline\">v(t)=12+10\\cos(\\omega_0 t)+4\\cos(3\\omega_0 t)</span> is applied across an <span class=\"fl-inline\">8.0\\,\\Omega</span> resistor. Find the average power.</p><p><b>Solution.</b> The instantaneous power is <span class=\"fl-inline\">v(t)^2/R</span>. Average the square over a full period. Constant voltage contributes its square, each harmonic contributes half its peak voltage squared and all mixed products average to zero.</p><span class=\"fl-display\">\\langle v^2\\rangle=12^2+\\frac12(10^2+4^2)=202\\ \\mathrm V^2</span><p>Divide by the resistance to convert mean-square voltage to watts.</p><span class=\"fl-display\">P=\\frac{202}{8.0}=25.25\\ \\mathrm W</span><p>As a check, the constant part supplies <span class=\"fl-inline\">144/8=18\\,\\mathrm W</span>. The two harmonics supply <span class=\"fl-inline\">50/8=6.25\\,\\mathrm W</span> and <span class=\"fl-inline\">8/8=1\\,\\mathrm W</span>. Their sum agrees with the total.</p>",
    "heading": "Worked Example 28 - Harmonic voltage power",
    "kind": "example"
   },
   {
    "body": "<p>Musical interval deviations are often measured in cents:</p><span class=\"fl-display\">C=1200\\log_2\\left(\\frac{r_2}{r_1}\\right)</span><p>An octave is <i>1200</i> cents and one equal-tempered semitone is <i>100</i> cents. The just fifth <i>3/2</i> compared with the equal-tempered fifth <i>2<sup>7/12</sup></i> differs by</p><span class=\"fl-display\">1200\\log_2\\left(\\frac{3/2}{2^{7/12}}\\right)\\approx 1.955\\ \\text{cents}</span><p>Small though measurable, this discrepancy accumulates across tuning cycles and motivates compromises among keys.</p>",
    "heading": "Extension 9 - Tuning differences in cents",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Express a doubling of frequency in cents.</p><p><b>Solution.</b> Use the ratio of final to initial frequency. Its base-two logarithm counts octaves, and each octave contains <span class=\"fl-inline\">1200</span> cents. The input to the logarithm is dimensionless.</p><span class=\"fl-display\">C=1200\\log_2 2=1200</span><p>Two equal steps with frequency ratio <span class=\"fl-inline\">\\sqrt2</span> would each contribute <span class=\"fl-inline\">600</span> cents. Multiplying the ratios adds their logarithms, so the two steps give the same total.</p>",
    "heading": "Worked Example 29 - Octave check",
    "kind": "example"
   },
   {
    "body": "<p>Coincident harmonics provide a mechanism for spectral fusion, while nearby unresolved components produce beating or roughness. However, a pure-tone experiment reduces upper harmonics and can change judgments; spectral envelope affects which coincidences matter; auditory filters have finite bandwidth; level and duration influence perception. Musical training and cultural context shape categorization and preference.</p><p>Physics can calculate pressure waveforms, cochlear excitation approximations, beat rates, and tuning ratios. It should not turn \"many listeners in one context report consonance\" into \"nature declares this interval beautiful.\" The official discussion models scientific humility: a successful quantitative correlation is valuable even when it does not generalize into a complete aesthetic theory.</p>",
    "heading": "Extension 10 - Consonance without overclaiming",
    "major": true
   },
   {
    "body": "<p>Modern instruments estimate coefficients from sampled data. If <i>N</i> equally spaced samples cover exactly one period, discrete Fourier analysis projects onto discrete harmonics. The sampling rate must exceed twice the highest frequency one wishes to distinguish in the ideal band-limited case. Otherwise higher harmonics can alias into lower apparent frequencies.</p><p>Capturing a noninteger number of periods creates spectral leakage because the sampled record's endpoints do not join smoothly. Window functions reduce distant leakage but broaden peaks and change amplitude calibration. These effects are analysis artifacts, not new physical harmonics.</p>",
    "heading": "Extension 11 - Sampling a periodic waveform",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A real waveform includes components up to <span class=\"fl-inline\">9\\,\\mathrm{kHz}</span>. What sampling rate separates the spectral copies for ordinary baseband sampling?</p><p><b>Solution.</b> Uniform sampling repeats the original spectrum at multiples of <span class=\"fl-inline\">f_s</span>. The original band extends to <span class=\"fl-inline\">+9\\,\\mathrm{kHz}</span> and the nearest positive replica starts at <span class=\"fl-inline\">f_s-9\\,\\mathrm{kHz}</span>. To keep them strictly separated, <span class=\"fl-inline\">f_s</span> must exceed</p><span class=\"fl-display\">2(9\\ \\mathrm{kHz})=18\\ \\mathrm{kHz}</span><p>At exact equality, a <span class=\"fl-inline\">9\\,\\mathrm{kHz}</span> sine with zero starting phase gives samples <span class=\"fl-inline\">\\sin(\\pi j)=0</span> for every integer <span class=\"fl-inline\">j</span>. A rate such as <span class=\"fl-inline\">24\\,\\mathrm{kHz}</span> puts the folding frequency at <span class=\"fl-inline\">12\\,\\mathrm{kHz}</span> and leaves room for an analog filter to suppress higher frequencies before sampling.</p>",
    "heading": "Worked Example 30 - Sampling requirement",
    "kind": "example"
   },
   {
    "body": "<p>Record one sustained note from two instruments at safe volume. Select a stable segment, subtract any mean, and estimate the period. Use a window containing many cycles. Compute a spectrum and identify the fundamental and harmonic peaks. Normalize harmonic magnitudes by the fundamental to compare timbre independently of recording level.</p><p>Controls include fixed microphone position, identical gain, similar note level, and checking clipping. Repeat recordings to assess variability. Change analysis-window length and window function to identify leakage. Reconstruct the waveform using the first few measured harmonics, then compare both shape and sound.</p><p>A second experiment synthesizes a square wave by adding odd harmonics. Increase the number gradually at safe listening level. The waveform becomes squarer, while ringing appears near transitions. Compare measured RMS with the coefficient prediction. Never feed an ideal discontinuous high-amplitude signal into equipment without respecting bandwidth and hearing safety.</p>",
    "heading": "Extension 12 - Audio analysis laboratory",
    "major": true
   },
   {
    "body": "<p>With two input tones,</p><span class=\"fl-display\">x=A\\cos \\omega _1t+B\\cos \\omega _2t</span><p>a quadratic nonlinearity contains</p><span class=\"fl-display\">2AB\\cos \\omega _1t\\cos \\omega _2t=AB\\cos [(\\omega _1-\\omega _2)t]+AB\\cos [(\\omega _1+\\omega _2)t]</span><p>It generates sum and difference frequencies as well as second harmonics and DC. A cubic nonlinearity generates components such as <i>2ω<sub>1</sub>-ω<sub>2</sub></i> and <i>2ω<sub>2</sub>-ω<sub>1</sub></i>. These intermodulation products can fall inside a signal band and are important distortion measures.</p>",
    "heading": "Extension 13 - Nonlinearity and intermodulation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Inputs are <i>1.00</i> and <i>1.20 kHz</i>. Which cross frequencies appear from a quadratic term?</p><p><b>Solution.</b> Squaring the sum of two cosines produces two separate squares and a mixed term. For the latter use</p><span class=\"fl-display\">2\\cos a\\cos b=\\cos(a-b)+\\cos(a+b).</span><p>The difference term has frequency</p><span class=\"fl-display\">1.20-1.00=0.20\\ \\mathrm{kHz}</span><p>and the sum term has frequency</p><span class=\"fl-display\">1.20+1.00=2.20\\ \\mathrm{kHz}</span><p>The separate squares give a constant and the doubled input frequencies <span class=\"fl-inline\">2.00</span> and <span class=\"fl-inline\">2.40\\,\\mathrm{kHz}</span>. Only the sum and difference terms disappear when either input is removed.</p>",
    "heading": "Worked Example 31 - Two-tone nonlinearity",
    "kind": "example"
   },
   {
    "body": "<p>When given a coefficient problem, first state the convention. Then identify period and origin. Draw the function over one full period and mark every discontinuity. Check mean and symmetries before integrating. Split piecewise intervals and preserve units. After obtaining coefficients, reconstruct at a simple point.</p><p>Next apply a spectral check. Even symmetry should leave only cosines; odd symmetry only sines; half-wave antisymmetry only odd harmonics. A real signal's complex coefficients must be conjugate symmetric. High-frequency decay should be compatible with smoothness.</p><p>Finally apply an energy check. Calculate <span class=\"fl-inline\">\\langle f^2\\rangle</span> directly if possible and compare with Parseval. A finite truncation cannot exceed total mean square. Phase shifts must preserve <i>a<sub>n</sub><sup>2</sup>+b<sub>n</sub><sup>2</sup></i>. If these checks fail, locate the normalization, integration, or symmetry error before trusting the result.</p>",
    "heading": "Extension 14 - Comprehensive Fourier audit",
    "major": true
   },
   {
    "body": "<p>These workshops connect the chapter's ideas into longer chains of reasoning. Each begins with a physical question, identifies the mathematical model, and ends with checks that can expose a plausible but incorrect answer.</p>",
    "heading": "Mastery workshops"
   },
   {
    "body": "<p>Suppose two instruments sustain the same concert note. Their pressure signals have the same period <i>T</i>, so they share the fundamental frequency <i>f<sub>0</sub>=1/T</i>. That fact alone does not make the signals identical. One instrument may have large coefficients at <i>2f<sub>0</sub></i> and <i>3f<sub>0</sub></i>, while the other may emphasize <i>4f<sub>0</sub></i> and <i>5f<sub>0</sub></i>. Their harmonic amplitude spectra differ, giving different tone quality.</p><p>Now multiply the entire first waveform by a constant <i>K</i>. Every Fourier coefficient is multiplied by <i>K</i>, but the frequencies and relative coefficient ratios are unchanged. The acoustic mean square is multiplied by <i>K<sup>2</sup></i>. Thus a uniform scale change primarily changes level, while a change in the normalized harmonic pattern changes timbre. A time shift changes harmonic phases by different amounts but does not change the amplitude spectrum or mean square.</p><p>This clean separation is a model, not a complete theory of hearing. At very high levels, the ear and playback system can become nonlinear, creating extra harmonics. A note also evolves during its attack and decay, so a short fixed-period series may describe only a sustained segment. Nevertheless, distinguishing period, overall scale, and spectral shape prevents three common confusions.</p>",
    "heading": "Workshop 1 - Separating pitch, loudness, and quality",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Compare the pitch, normalized harmonic balance and mean square of the two pressure signals</p><span class=\"fl-display\">p_A=2\\cos \\omega_0  t+0.8\\cos 2\\omega_0  t</span><span class=\"fl-display\">p_B=6\\cos \\omega_0  t+2.4\\cos 2\\omega_0  t</span><p><b>Solution.</b> Both have fundamental angular frequency <span class=\"fl-inline\">\\omega_0</span>. The second-to-first amplitude ratio is <span class=\"fl-inline\">0.8/2=2.4/6=0.4</span> in both cases, and the phases match. In fact <span class=\"fl-inline\">p_B=3p_A</span>. Averaging the squares gives</p><span class=\"fl-display\">\\langle p_A^2\\rangle=(2^2+0.8^2)/2=2.32,</span><span class=\"fl-display\">\\langle p_B^2\\rangle=9(2.32)=20.88</span><p>in squared pressure units. The normalized steady waveform and nominal pitch agree, while the rms pressure triples.</p>",
    "heading": "Worked Example 32 - What changed?",
    "kind": "example"
   },
   {
    "body": "<p>A periodic waveform need not contain a nonzero coefficient at its lowest repetition frequency. For example, suppose spectral components occur at <i>600</i>, <i>800</i>, and <i>1000 Hz</i>. These frequencies are <i>3</i>, <i>4</i>, and <i>5</i> times <i>200 Hz</i>. Their sum repeats every <i>1/200 s</i>, even though there is no <i>200 Hz</i> sinusoid in the sum. Listeners often associate such a pattern with a pitch near the common spacing or implied fundamental. This is called the missing-fundamental effect in modern acoustics.</p><p>The mathematics asks for the greatest common frequency spacing, with care about exactness and phase. If all component frequencies are integer multiples of <i>f<sub>0</sub></i>, the waveform is periodic with period <i>1/f<sub>0</sub></i>, although it might also repeat sooner if the selected harmonic indices share a common divisor. For indices <i>6,8,10</i>, their greatest common divisor is two, so the actual shortest period corresponds to <i>2f<sub>0</sub></i>, not <i>f<sub>0</sub></i>.</p><p>This reasoning distinguishes a declared series parameter from the waveform's true fundamental. Writing only even harmonics of <i>f<sub>0</sub></i> creates a waveform whose shortest period is <i>T/2</i>. A correct solution checks whether the harmonic index set has a common factor.</p>",
    "heading": "Workshop 2 - Repetition can imply a pitch absent from the spectrum",
    "major": true
   },
   {
    "body": "<p>A signal contains exactly <i>750</i>, <i>1000</i>, and <i>1250 Hz</i>. The common divisor is <i>250 Hz</i>, with indices <i>3,4,5</i>. Because those indices have greatest common divisor one, the shortest common period is</p><span class=\"fl-display\">T=\\frac1{250\\ \\mathrm{Hz}}=4.00\\ \\mathrm{ms}</span><p>The result concerns waveform repetition. Perceived pitch may depend on listening conditions, but it is not correct to declare <i>750 Hz</i> the only possible pitch merely because it is the lowest present line.</p>",
    "heading": "Worked Example 33 - Recovering the repetition rate",
    "kind": "example"
   },
   {
    "body": "<p>Let an even periodic waveform of period <i>T</i> equal <i>A</i> for <i>|t|&lt;DT/2</i> and zero for the rest of a centered period. Its mean follows from area divided by period:</p><span class=\"fl-display\">a_0=\\frac{A(DT)}T=AD</span><p>Even symmetry makes every <i>b<sub>n</sub></i> vanish. For <i>n≥1</i>,</p><span class=\"fl-display\">a_n=\\frac2T\\int_{-T/2}^{T/2}f(t)\\cos (n\\omega_0  t)\\,dt=\\frac2T\\int_{-DT/2}^{DT/2}A\\cos (n\\omega_0  t)\\,dt=\\frac{2A}{n\\pi}\\sin (n\\pi D)</span><p>Several checks are immediate. The coefficient has the units of <i>A</i>. It approaches <i>2AD</i> for fixed <i>n</i> and very small <i>D</i>, since <i>sin(nπ D)≈ nπ D</i>. Zeros occur when <i>nD</i> is an integer. The coefficient envelope scales as <i>1/n</i>, consistent with two jump discontinuities per period.</p><p>At the pulse center, a convergent reconstruction should approach <i>A</i>. Well away from a boundary, it should approach zero. At either edge, it approaches <i>A/2</i>, the midpoint of the jump. These pointwise facts and the direct mean are stronger checks than repeating the integral algebra.</p>",
    "heading": "Workshop 3 - Deriving coefficients for a rectangular pulse",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For an even pulse centered at zero with height <span class=\"fl-inline\">A</span> and duty cycle <span class=\"fl-inline\">D=1/4</span>, find the first two cosine coefficients and the missing harmonics.</p><p><b>Solution.</b> The pulse occupies <span class=\"fl-inline\">-T/8&lt;t&lt;T/8</span>. Projecting the constant height onto each cosine over this interval, with zero elsewhere, gives</p><span class=\"fl-display\">a_0=\\frac A4,\\quad  a_n=\\frac{2A}{n\\pi}\\sin \\left(\\frac{n\\pi}4\\right)</span><p>At <span class=\"fl-inline\">n=1</span> the sine is <span class=\"fl-inline\">\\sqrt2/2</span>, so <span class=\"fl-inline\">a_1=\\sqrt2A/\\pi</span>. At <span class=\"fl-inline\">n=2</span> it is one, giving <span class=\"fl-inline\">a_2=A/\\pi</span>. Every positive multiple of four gives zero. The mean is a separate term.</p><p><b>Check.</b> The fifth coefficient is negative because <span class=\"fl-inline\">\\sin(5\\pi/4)&lt;0</span>. Replacing every signed coefficient by its magnitude changes the pulse shape.</p>",
    "heading": "Worked Example 34 - Quarter-duty pulse",
    "kind": "example"
   },
   {
    "body": "<p>Symmetry predictions should be justified from the coefficient integrals. If <i>f(-t)=f(t)</i>, then <i>f(t)sin(nω<sub>0</sub>t)</i> is odd. Its integral over <i>[-T/2,T/2]</i> is zero, so <i>b<sub>n</sub>=0</i>. If <i>f(-t)=-f(t)</i>, then the product with cosine is odd, so <i>a<sub>n</sub>=0</i> and the mean also vanishes.</p><p>Half-wave antisymmetry gives another selection rule. If <i>f(t+T/2)=-f(t)</i>, compare one half-period integral with the other. The harmonic basis acquires a factor</p><span class=\"fl-display\">\\cos [n\\omega_0 (t+T/2)]=(-1)^n\\cos (n\\omega_0  t)</span><p>and similarly for sine. The waveform contributes a minus sign. For even <i>n</i>, the two half-period contributions cancel; therefore all even harmonics vanish. Odd harmonics can remain.</p><p>These rules are one-way predictions. Even symmetry forces zero sine coefficients, but a particular zero cosine coefficient does not prove a new global symmetry. Accidental cancellation is possible. Likewise, an observed spectrum with tiny rather than exactly zero even harmonics may indicate measurement noise, imperfect symmetry, or a slightly misplaced time origin.</p>",
    "heading": "Workshop 4 - Symmetry as a proof tool",
    "major": true
   },
   {
    "body": "<p>A real waveform of period <span class=\"fl-inline\">T</span> is odd about the chosen time origin and also obeys <span class=\"fl-inline\">f(t+T/2)=-f(t)</span>. Which Fourier terms can survive?</p><p><b>Solution.</b> Oddness removes the constant and cosine terms by integration over a symmetric interval. With <span class=\"fl-inline\">\\omega_0=2\\pi/T</span>, a half-period shift changes a sine term by</p><span class=\"fl-display\">\\sin[n\\omega_0(t+T/2)]=(-1)^n\\sin(n\\omega_0 t).</span><p>The required minus sign permits only odd indices. Thus <span class=\"fl-inline\">b_1,b_3,b_5,\\ldots</span> can survive, as in the odd square wave. Projection is still needed to find their values.</p><p>For a counterexample to using oddness alone, take <span class=\"fl-inline\">f(t)=\\sin\\omega_0t+\\sin 2\\omega_0t</span>. The first term changes sign after half a period. The second repeats unchanged. The sum is odd but fails the half-wave test.</p>",
    "heading": "Worked Example 35 - Combining independent symmetries",
    "kind": "example"
   },
   {
    "body": "<p>The unit odd square wave equals <i>+1</i> for one half-period and <i>-1</i> for the other. Its Fourier series contains only odd sine terms:</p><span class=\"fl-display\">f(t)=\\frac4\\pi\\Big(\\sin \\omega_0  t+\\frac13\\sin 3\\omega_0  t+\\frac15\\sin 5\\omega_0  t+\\cdots\\Big)</span><p>At <i>t=T/4</i>, the sine factors alternate between <i>+1</i> and <i>-1</i>. The equality there yields the numerical identity</p><span class=\"fl-display\">1=\\frac4\\pi\\Big(1-\\frac13+\\frac15-\\frac17+\\cdots\\Big)</span><p>At a jump such as <i>t=0</i>, every sine term is zero, and the series converges to zero. That does not conflict with the waveform taking a chosen value <i>+1</i> or <i>-1</i> at that single point. Fourier coefficients are integrals, so changing finitely many point values changes none of them. The standard convergence theorem selects the average of the one-sided limits.</p><p>A finite partial sum is continuous, so it cannot jump instantly. It oscillates near the boundary. Adding more harmonics narrows the transition region but does not eliminate the limiting fractional overshoot. Both observations can coexist with decreasing mean-square error because the troublesome region occupies less time.</p>",
    "heading": "Workshop 5 - Square-wave convergence without contradiction",
    "major": true
   },
   {
    "body": "<p>If a square wave is redefined to equal <i>7</i> at one jump point, do its Fourier coefficients change?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. A single point has zero width in the defining integrals. The series still converges to the midpoint of the neighboring limits at that point, not necessarily to <i>7</i>.</p>"
   },
   {
    "body": "<p>For the convention used here,</p><span class=\"fl-display\">\\langle f^2\\rangle=a_0^2+\\frac12\\sum_{n=1}^\\infty(a_n^2+b_n^2)</span><p>Every term on the right is nonnegative. Therefore a partial spectral sum can never exceed the total direct mean square if the coefficients and normalization are correct. This simple inequality catches missing factors of two. A DC component contributes its full square because a constant's mean square is itself; each nonzero sinusoid contributes half its amplitude squared because <span class=\"fl-inline\">\\langle\\cos^2\\theta\\rangle=\\langle\\sin^2\\theta\\rangle=1/2</span> over a full cycle.</p><p>Parseval also shows that harmonic phases do not alter total mean square. Replace <i>(a<sub>n</sub>,b<sub>n</sub>)</i> by a rotated pair with the same length, and its contribution is unchanged. But phase can move peaks in time and change crest factor, the ratio of peak magnitude to RMS. Equal energy therefore does not imply identical waveform, equal peak value, or equal timbre.</p>",
    "heading": "Workshop 6 - Parseval as bookkeeping and diagnosis",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A zero-mean signal has measured mean square <span class=\"fl-inline\">25</span>. The only nonzero real coefficients are <span class=\"fl-inline\">a_1=4</span>, <span class=\"fl-inline\">b_1=2</span> and <span class=\"fl-inline\">a_3=C</span>. How much can these data tell us about <span class=\"fl-inline\">C</span>?</p><p><b>Solution.</b> The first harmonic contributes <span class=\"fl-inline\">(4^2+2^2)/2=10</span> to the mean square. Orthogonality assigns the rest to the third harmonic,</p><span class=\"fl-display\">25=\\frac12(4^2+2^2+C^2)</span><p>Thus <span class=\"fl-inline\">C^2=50-20=30</span> and <span class=\"fl-inline\">C=\\pm\\sqrt{30}</span>. The sign cannot be recovered from mean square.</p><p><b>Check.</b> At <span class=\"fl-inline\">t=0</span> both cosines are one and the sine vanishes, giving <span class=\"fl-inline\">f(0)=4+C</span>. A calibrated sample at the chosen origin distinguishes the two candidates.</p>",
    "heading": "Worked Example 36 - Finding a missing coefficient",
    "kind": "example"
   },
   {
    "body": "<p>If two fundamentals are in the ratio <i>p:q</i>, with integers reduced to lowest terms, the <i>p</i>-th harmonic of the lower-indexed description and the <i>q</i>-th counterpart meet at a common multiple. For a frequency ratio <i>3/2</i>, the second harmonic of the upper note equals the third harmonic of the lower note. Repeated coincidences occur at higher common multiples.</p><p>Simple ratios tend to bring coincidences among low harmonics, which are often strong in musical tones. Nearby but noncoincident components can beat. Yet the physical spectrum matters: two nearly pure sinusoids have few upper harmonics to coincide, and a strongly filtered instrument may suppress the relevant partials. The explanation is thus conditional, not a universal ranking of intervals.</p><p>Equal temperament chooses a constant semitone ratio <i>2<sup>1/12</sup></i>, allowing transposition among keys while slightly altering most just ratios. Seven semitones give <i>2<sup>7/12</sup></i>, close to <i>3/2</i>. The ratio error can be reported multiplicatively, as a percentage, or logarithmically in cents. Cents are especially useful because interval ratios then add.</p>",
    "heading": "Workshop 7 - Coincident harmonics and tuning choices",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> How far apart are an equal-tempered major third and a just major third? State the larger interval.</p><p><b>Solution.</b> Four equal-tempered semitones multiply frequency by <span class=\"fl-inline\">2^{4/12}=2^{1/3}\\simeq1.25992</span>. The just multiplier is <span class=\"fl-inline\">5/4=1.25</span>. Divide the first by the second and take a base-two logarithm to measure the difference in octaves. Multiplying by <span class=\"fl-inline\">1200</span> converts to cents,</p><span class=\"fl-display\">1200\\log_2\\left(\\frac{2^{1/3}}{5/4}\\right)\\approx 13.69\\ \\text{cents}</span><p>The positive result makes the equal-tempered interval wider. Changing the starting frequency multiplies both upper frequencies by the same factor, which cancels in the ratio.</p>",
    "heading": "Worked Example 37 - Major-third comparison",
    "kind": "example"
   },
   {
    "body": "<p>A measured tone is finite in duration and rarely contains an exact integer number of periods. Directly treating its endpoints as adjacent in a periodic record creates an artificial jump, spreading energy into neighboring frequency bins. This is spectral leakage. Selecting a record with nearly integral cycles or applying a window reduces the artifact, but a window changes amplitude scaling and widens spectral peaks.</p><p>The frequency spacing of an analysis record of duration <i>T<sub>rec</sub></i> is approximately <i>1/T<sub>rec</sub></i>. A longer record separates close stable tones more clearly. A higher sampling rate increases the highest representable frequency but does not, by itself, improve the close-frequency spacing of a fixed-duration record. These are different design choices.</p><p>Before interpreting a spectrum, check that the microphone and converter did not clip. Clipping is nonlinear and generates harmonics that were not present in the incoming acoustic field. Also compare a background recording, repeat the measurement, and preserve physical calibration if absolute sound level matters. Fourier analysis can be exact for the numbers supplied yet still answer the wrong physical question if the measurement chain is ignored.</p>",
    "heading": "Workshop 8 - From measured samples to a trustworthy spectrum",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two components differ by <span class=\"fl-inline\">2\\,\\mathrm{Hz}</span>. Can doubling the sampling rate of a <span class=\"fl-inline\">0.10\\,\\mathrm s</span> record reduce the nominal Fourier bin spacing to their separation?</p><p><b>Solution.</b> For <span class=\"fl-inline\">N</span> samples at rate <span class=\"fl-inline\">f_s</span> the observation duration is <span class=\"fl-inline\">T_{\\rm obs}=N/f_s</span> and</p><span class=\"fl-display\">\\Delta f_{\\rm bin}=\\frac{f_s}{N}=\\frac{1}{T_{\\rm obs}}.</span><p>At <span class=\"fl-inline\">0.10\\,\\mathrm s</span> the spacing is <span class=\"fl-inline\">10\\,\\mathrm{Hz}</span>. Doubling both <span class=\"fl-inline\">f_s</span> and <span class=\"fl-inline\">N</span> leaves it unchanged. A <span class=\"fl-inline\">0.50\\,\\mathrm s</span> record gives <span class=\"fl-inline\">2\\,\\mathrm{Hz}</span> spacing. A longer stable recording can help separate peaks because the window also affects their widths.</p><p><b>Check.</b> Zero padding samples the same windowed spectrum more finely. It adds no observation time.</p>",
    "heading": "Worked Example 38 - Resolution versus sampling rate",
    "kind": "example"
   },
   {
    "body": "<p>If an existing periodic waveform is nonsinusoidal, Fourier analysis decomposes it into harmonics. No physical device must be creating those components at the moment of analysis; the harmonic description and time waveform are two representations of the same signal. By contrast, when a pure sinusoid passes through a nonlinear element, the output waveform changes and new spectral frequencies can be physically generated.</p><p>For a memoryless weak nonlinearity</p><span class=\"fl-display\">y=\\alpha  x+\\beta  x^2+\\gamma  x^3</span><p>a single cosine input produces DC and a second harmonic through <i>x<sup>2</sup></i>, while <i>x<sup>3</sup></i> modifies the fundamental and produces a third harmonic. With two input tones, cross products create sum and difference frequencies. A linear system may change each harmonic's amplitude and phase, but it cannot mix frequencies into new sums and differences.</p><p>This distinction supports an experimental test. Reduce the input amplitude. Components caused by a quadratic term scale approximately as input amplitude squared, while the desired linear output scales once with amplitude. Their relative level therefore falls as the input is reduced. Harmonics already present in the source may behave differently.</p>",
    "heading": "Workshop 9 - Distinguishing decomposition from generation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For a weak response <span class=\"fl-inline\">y=\\alpha x+\\beta x^2</span> driven by <span class=\"fl-inline\">x=A\\cos(\\omega t)</span>, what happens to the ratio of second harmonic to fundamental if the input amplitude is halved?</p><p><b>Solution.</b> The fundamental amplitude is <span class=\"fl-inline\">|\\alpha|A</span>. Expanding the square gives equal magnitudes <span class=\"fl-inline\">|\\beta|A^2/2</span> for the mean shift and the second harmonic. For nonzero <span class=\"fl-inline\">\\alpha</span>,</p><span class=\"fl-display\">\\frac{A_{2\\omega}}{A_{\\omega}}=\\frac{|\\beta|A}{2|\\alpha|}.</span><p>Halving <span class=\"fl-inline\">A</span> halves the fundamental and reduces the second harmonic to a quarter of its old amplitude. Their ratio therefore halves. Measure the input spectrum too, since a pre-existing second harmonic would complicate the test.</p>",
    "heading": "Worked Example 39 - Scaling test for distortion",
    "kind": "example"
   },
   {
    "body": "<p>Consider an unfamiliar periodic waveform. First determine the shortest period rather than accepting a visually convenient longer interval. State <i>ω<sub>0</sub>=2π/T</i> and the constant-term convention. Choose an origin that exposes symmetry. Compute the mean from signed area before any harmonic integral; it provides an independent check on <i>a<sub>0</sub></i>.</p><p>Second, write the relevant coefficient integrals and split them only where the formula for <i>f</i> changes. Apply symmetry to eliminate entire coefficient families. Keep phase signs: a negative cosine coefficient is not merely a positive magnitude. Estimate high-index decay from waveform smoothness and verify that the answer has the expected units.</p><p>Third, reconstruct at several diagnostic times. Use a continuity point, a symmetry point, and a jump if one exists. Remember the midpoint convergence rule. Then compare direct mean square with the Parseval sum. For a finite set of measured coefficients, compute the captured fraction and treat the rest as unresolved energy rather than assuming it is zero.</p><p>Finally, interpret the physics. Identify which feature represents pitch, which represents overall strength, and which describes quality. If notes are combined, search for common harmonics and nearby beat frequencies without claiming that either calculation completely determines musical judgment. If unexpected frequencies appear, ask whether they were already present, introduced by windowing or aliasing, or generated by nonlinearity.</p>",
    "heading": "Workshop 10 - A complete solution protocol",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Find the harmonic amplitudes and mean square of</p><span class=\"fl-display\">f(t)=1+3\\cos \\omega_0  t-4\\sin \\omega_0  t+2\\cos 2\\omega_0  t</span><p><b>Solution.</b> The mean is one. The fundamental has coefficients <span class=\"fl-inline\">(3,-4)</span>, so <span class=\"fl-inline\">A_1=\\sqrt{3^2+(-4)^2}=5</span>. With <span class=\"fl-inline\">A_1\\cos(\\omega_0t-\\phi_1)</span>, <span class=\"fl-inline\">\\phi_1=\\operatorname{atan2}(-4,3)\\simeq-0.9273\\,\\mathrm{rad}</span>. The second harmonic has amplitude two and zero phase. Parseval gives</p><span class=\"fl-display\">\\langle f^2\\rangle=1^2+\\frac12(3^2+(-4)^2+2^2)=15.5</span><p><b>Check.</b> Delay the waveform by <span class=\"fl-inline\">T/4</span>. With <span class=\"fl-inline\">\\theta=\\omega_0t</span>, the delayed signal is</p><span class=\"fl-display\">g=1+4\\cos\\theta+3\\sin\\theta-2\\cos(2\\theta).</span><p>The first pair has rotated and the second cosine has reversed sign. The amplitudes are still five and two and the mean square is still <span class=\"fl-inline\">15.5</span>.</p>",
    "heading": "Worked Example 40 - End-to-end audit",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 39,
  "groups": [
   {
    "body": "<p><b>Misconception 1: Every non-sinusoidal sound is noise.</b> A repeating non-sinusoidal waveform is a tone with harmonics.</p><p><b>Misconception 2: Pitch equals the strongest spectral line in every perception.</b> Fundamental repetition strongly guides pitch, but missing-fundamental and contextual effects add nuance.</p><p><b>Misconception 3: Fourier series creates energy.</b> It is a change of representation; Parseval shows the same mean-square strength redistributed among components.</p><p><b>Misconception 4:</b> <i>a<sub>0</sub></i> <b>always means half the average.</b> In this chapter's convention, <i>a<sub>0</sub></i> is the average. Other conventions must be translated.</p><p><b>Misconception 5: Harmonic phase never matters.</b> It does not enter Parseval's total, but it affects exact waveform and many measurements.</p><p><b>Misconception 6: A time shift changes harmonic amplitudes.</b> It rotates sine and cosine coefficients while preserving <i>A<sub>n</sub></i>.</p><p><b>Misconception 7: All periodic functions have only cosine terms.</b> That is true only for an even choice of time origin.</p><p><b>Misconception 8: A square wave contains all integer harmonics equally.</b> The ideal odd square wave contains odd harmonics with amplitudes decreasing as <i>1/n</i>.</p><p><b>Misconception 9: Adding more Fourier terms removes Gibbs overshoot height completely.</b> It narrows the ringing region, while limiting relative overshoot remains.</p><p><b>Misconception 10: The value assigned at one jump changes the coefficients.</b> A single point does not change an integral.</p><p><b>Misconception 11: Simple ratios prove why music is beautiful.</b> They describe harmonic coincidences and beating, not a complete aesthetic theory.</p><p><b>Misconception 12: Equal temperament uses exact</b> <i>3:2</i> <b>fifths.</b> Its fifth is <i>2<sup>7/12</sup></i>, close but not equal.</p><p><b>Misconception 13: A linear system driven by one sine creates harmonics.</b> New harmonics require nonlinearity or time variation.</p><p><b>Misconception 14: Parseval says each coefficient itself is energy.</b> Energy-like contributions are proportional to squared amplitudes with convention- and system-dependent factors.</p><p><b>Misconception 15: Every odd periodic function has half-wave antisymmetry.</b> Oddness and half-wave antisymmetry are independent; for example, <i>sin(2ω<sub>0</sub>t)</i> is odd but repeats rather than changes sign after <i>T/2</i>.</p><p><b>Misconception 16: Modulation and sidebands are unrelated descriptions.</b> A carrier multiplied by a modulation tone is both a time-varying-amplitude waveform and a pair of sum/difference sidebands.</p>",
    "heading": "Misconceptions and repairs"
   },
   {
    "body": "<ul><li>Ideal musical tones are periodic; noise is comparatively irregular.</li><li>Loudness, pitch, and timbre relate respectively to strength, repetition rate, and waveform/spectrum, with perceptual qualifications.</li><li>A plucked ideal string repeats after <i>2L/c</i>.</li><li>Any physical periodic waveform can be represented by a constant plus integer harmonics.</li><li>Cosine and sine pairs encode arbitrary amplitude and phase.</li><li>Symmetry predicts many zero coefficients before integration.</li><li>Harmonic amplitudes strongly influence instrumental timbre.</li><li>Coincident low-order harmonics help explain consonance of simple ratios but not all aesthetics.</li><li>Equal temperament uses a semitone ratio <i>2<sup>1/12</sup></i>.</li><li>Orthogonality isolates each Fourier coefficient.</li><li>Piecewise functions require splitting integrals at their breakpoints.</li><li>Complex coefficients provide a compact equivalent representation.</li><li>At a jump, the Fourier series converges to the midpoint of one-sided limits.</li><li>An odd unit square wave has only odd sine harmonics with amplitudes <i>4/(nπ)</i>.</li><li>Parseval equates time-domain mean square to the sum of harmonic squared contributions.</li><li>Applying Parseval to a quadratic periodic waveform yields <i>Σ<sub>n=1</sub><sup>∞</sup>n<sup>−4</sup>=π<sup>4</sup>/90</i>.</li><li>Harmonic phase affects waveform but not total mean square.</li><li>A quadratic nonlinearity produces rectification and a second harmonic from a pure sinusoid.</li><li>Two-tone nonlinear mixing is equivalently described as amplitude modulation or sum/difference sidebands.</li><li>Nonlinear frequency conversion appears in hearing and audio equipment, AM radio, and intense-light optics.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<p>Fundamental:</p><span class=\"fl-display\">f_0=\\frac1T,\\quad \\omega_0 =\\frac{2\\pi}T</span><p>Real Fourier series:</p><span class=\"fl-display\">f=a_0+\\sum_{n=1}^\\infty[a_n\\cos (n\\omega_0  t)+b_n\\sin (n\\omega_0  t)]</span><p>Coefficients:</p><span class=\"fl-display\">a_0=\\frac1T\\int_0^Tf(t)\\,dt</span><span class=\"fl-display\">a_n=\\frac2T\\int_0^Tf(t)\\cos (n\\omega_0  t)\\,dt,\\quad  b_n=\\frac2T\\int_0^Tf(t)\\sin (n\\omega_0  t)\\,dt</span><p>Amplitude and phase:</p><span class=\"fl-display\">A_n=\\sqrt{a_n^2+b_n^2},\\quad \\phi _n=\\operatorname{atan2}(b_n,a_n)</span><p>Two-sided complex coefficients:</p><span class=\"fl-display\">c_n=\\frac1T\\int_0^Tf(t)e^{-in\\omega_0  t}\\,dt</span><p>Odd unit square wave:</p><span class=\"fl-display\">f=\\frac4\\pi\\sum_{n=1,3,5,\\ldots}^\\infty\\frac{\\sin (n\\omega_0  t)}n</span><p>Parseval:</p><span class=\"fl-display\">\\frac1T\\int_0^Tf^2\\,dt=a_0^2+\\frac12\\sum_{n=1}^\\infty(a_n^2+b_n^2)</span><p>Fourth-power sum:</p><span class=\"fl-display\">\\sum_{n=1}^\\infty\\frac1{n^4}=\\frac{\\pi^4}{90}</span><p>Quadratic mixing:</p><span class=\"fl-display\">\\cos ^2\\theta =\\frac12(1+\\cos 2\\theta )</span><span class=\"fl-display\">2\\cos \\omega _1t\\cos \\omega _2t=\\cos [(\\omega _1+\\omega _2)t]+\\cos [(\\omega _1-\\omega _2)t]</span><p>Equal-tempered semitone:</p><span class=\"fl-display\">r=2^{1/12}</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Amplitude spectrum:</b> Harmonic magnitudes <i>A<sub>n</sub></i> as a function of frequency.</p><p><b>Consonance:</b> Perceptual quality often associated with simple ratios and coincident harmonics, but dependent on context and hearing.</p><p><b>DC component:</b> Zero-frequency mean value <i>a<sub>0</sub></i>.</p><p><b>Equal temperament:</b> Tuning dividing an octave into twelve equal logarithmic frequency steps.</p><p><b>Fourier coefficient:</b> Projection measuring one harmonic's cosine, sine, or complex contribution.</p><p><b>Fourier series:</b> Representation of a periodic function as integer-frequency harmonics.</p><p><b>Formant:</b> Resonant frequency region of the vocal tract important to vowel quality.</p><p><b>Fundamental:</b> Reciprocal of the waveform's basic period.</p><p><b>Gibbs phenomenon:</b> Persistent overshoot pattern of truncated Fourier sums near jumps.</p><p><b>Harmonic:</b> Sinusoidal component at an integer multiple of the fundamental.</p><p><b>Just intonation:</b> Tuning based on selected small-integer frequency ratios.</p><p><b>Noise:</b> Irregular or stochastic sound without one short exact repeating period.</p><p><b>Orthogonality:</b> Zero period integral of distinct harmonic products.</p><p><b>Parseval's identity:</b> Equality between total mean square and summed coefficient contributions.</p><p><b>Phase spectrum:</b> Harmonic phases as a function of frequency.</p><p><b>Power spectrum:</b> Squared-magnitude distribution with normalization appropriate to the signal.</p><p><b>Rectification:</b> Production of a DC or nonzero-average output from an alternating input by a nonlinear response.</p><p><b>RMS:</b> Square root of mean square.</p><p><b>Sideband:</b> Spectral component displaced from a carrier by a modulation frequency.</p><p><b>Amplitude modulation:</b> Variation of a carrier's amplitude by a message signal; equivalently represented by carrier-adjacent sidebands.</p><p><b>Second-harmonic generation:</b> Nonlinear frequency conversion that produces a component at twice an input optical frequency.</p><p><b>Sympathetic resonance:</b> Excitation of an undriven resonator by a matching component from another source.</p><p><b>Timbre:</b> Perceptual quality distinguishing sounds of similar pitch and loudness.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
