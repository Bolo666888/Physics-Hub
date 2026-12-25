Feynman.add('1-48', 'lessons', [
 {
  "id": "1",
  "title": "Adding two waves",
  "page": 6,
  "groups": [
   {
    "body": "<p>In a linear wave system, the total disturbance is the algebraic sum of the disturbances that would be present separately. If two sources contribute</p><span class=\"fl-display\">y_1=A_1\\cos (\\omega _1t+\\phi _1),\\quad  y_2=A_2\\cos (\\omega _2t+\\phi _2)</span><p>then <i>y=y<sub>1</sub>+y<sub>2</sub></i>. Superposition does not say that energies add without cross terms. It says that the wave variable-displacement, pressure deviation, electric field, or probability amplitude-is added first. A detector that responds to its square then displays interference.</p><p>For equal frequencies, the relative phase <i>Δφ=φ<sub>1</sub>-φ<sub>2</sub></i> is constant. The resultant has a fixed amplitude. For unequal frequencies, the relative phase evolves:</p><span class=\"fl-display\">\\Delta\\Phi(t)=(\\omega _1-\\omega _2)t+(\\phi _1-\\phi _2)</span><p>Every time this phase advances by <i>2π</i>, the sources return to the same relative alignment. Thus the rate at which reinforcement patterns recur is controlled by the frequency difference. This phase-ledger explanation is often more revealing than immediately applying a memorized beat formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-48T-07-15.webp\" alt=\"Nearby frequencies alternately reinforce and cancel · f1 · f2 · sum\"></button><figcaption>Two nearby sinusoids add to rapid oscillations within a slowly varying envelope; successive maxima mark one beat period.</figcaption></figure>",
    "heading": "Superposition and relative phase",
    "major": true
   },
   {
    "body": "<p>The complex exponential relation <i>e<sup>iθ</sup>=cosθ+isinθ</i> gives the angle-addition identities. The particular identity needed for beats is</p><span class=\"fl-display\">\\cos \\alpha +\\cos \\beta =2\\cos \\left(\\frac{\\alpha +\\beta }2\\right)\\cos \\left(\\frac{\\alpha -\\beta }2\\right)</span><p>Set <i>α=ω<sub>1</sub>t</i> and <i>β=ω<sub>2</sub>t</i>. For equal amplitudes <i>A</i>,</p><span class=\"fl-display\">y(t)=2A\\cos \\left(\\frac{\\omega _1-\\omega _2}2t\\right)\\cos \\left(\\frac{\\omega _1+\\omega _2}2t\\right)</span><p>Define</p><span class=\"fl-display\">\\bar\\omega=\\frac{\\omega _1+\\omega _2}2,\\quad \\Delta\\omega =\\omega _1-\\omega _2</span><p>The rapid factor oscillates at the mean angular frequency <i>ω̄</i>. The signed multiplier <i>2Acos(Δω t/2)</i> changes slowly when the two frequencies are close. On a graph, the rapid wave lies between positive and negative envelope curves.</p><p>The sign of the envelope contains a phase reversal: when the cosine multiplier changes sign, the carrier is shifted by <i>π</i>. A listener usually attends to strength, not this sign. The perceived amplitude magnitude is <i>2A|cos(Δω t/2)|</i>, whose maxima recur every <i>2π/|Δω|</i>. Thus</p><span class=\"fl-display\">f_{\\mathrm{beat}}=|f_1-f_2|,\\quad  T_{\\mathrm{beat}}=\\frac1{|f_1-f_2|}</span><p>This is the chapter's most common factor-of-two trap. The <i>signed</i> envelope cosine has angular frequency <i>|Δω|/2</i>; the maxima of its magnitude, and the maxima of intensity, occur twice during one signed-envelope cycle. The observed beat rate is the full ordinary-frequency difference.</p>",
    "heading": "Deriving the sum identity",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A tuning fork labeled <i>440.0 Hz</i> is sounded with a string. Four loudness maxima occur per second. Tightening the string slightly makes the beats slower. Find the string's initial frequency.</p><p><b>Solution.</b> The magnitude of the difference is</p><span class=\"fl-display\">|f_s-440.0\\ \\mathrm{Hz}|=4.0\\ \\mathrm{Hz}</span><p>so the two mathematical candidates are <i>436.0 Hz</i> and <i>444.0 Hz</i>. Tightening raises a string's frequency. Because tightening makes the difference smaller, the initial string frequency must have been below <i>440.0 Hz</i>. Therefore</p><span class=\"fl-display\">f_s=436.0\\ \\mathrm{Hz}</span><p><b>Check.</b> Beat data alone gives only an absolute difference. The controlled change supplies the missing sign information.</p>",
    "heading": "Worked Example 1 - Tuning by beats",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Equal signals have angular frequencies <i>1000 rad s<sup>−1</sup></i> and <i>1040 rad s<sup>−1</sup></i>. Find the mean angular frequency, observed beat rate, and beat period.</p><p><b>Solution.</b> The rapid oscillation is centered at</p><span class=\"fl-display\">\\bar\\omega=1020\\ \\mathrm{rad\\,s^{-1}}</span><p>The angular-frequency difference is <i>40 rad s<sup>−1</sup></i>, so</p><span class=\"fl-display\">f_{\\mathrm{beat}}=\\frac{40}{2\\pi}\\ \\mathrm{Hz}=6.37\\ \\mathrm{Hz},\\quad  T_{\\mathrm{beat}}=0.157\\ \\mathrm s</span><p><b>Check.</b> Reporting <i>40 Hz</i> would confuse angular frequency with cycles per second.</p>",
    "heading": "Worked Example 2 - Mean oscillation and recurrence time",
    "kind": "example"
   },
   {
    "body": "<p>Two equal-amplitude waves are exactly opposite at <i>t=0</i>. Must the first event be a loud maximum?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. Initial phase changes the time origin of the envelope. The beat spacing remains <i>1/|f<sub>1</sub>-f<sub>2</sub>|</i>, but cancellation can occur first. Frequency difference controls recurrence; initial relative phase controls placement.</p>"
   },
   {
    "body": "<p>For unequal amplitudes, a single product of two real cosines is no longer the simplest representation. Write the analytic signal as</p><span class=\"fl-display\">z(t)=A_1e^{i\\omega _1t}+A_2e^{i\\omega _2t}</span><p>Its measurable squared magnitude is</p><span class=\"fl-display\">|z|^2=A_1^2+A_2^2+2A_1A_2\\cos (\\Delta\\omega  t)</span><p>The maximum occurs when the phasors align and has amplitude <i>A<sub>1</sub>+A<sub>2</sub></i>; the minimum occurs when they oppose and has amplitude <i>|A<sub>1</sub>-A<sub>2</sub>|</i>. Complete cancellation requires equal amplitudes. Geometrically, the two phasors rotate at slightly different rates. In a frame rotating with one, the other turns slowly at the difference frequency, and their vector sum repeatedly lengthens and shortens.</p><p>The phasor picture works for arbitrary initial phase: replace <i>Δω t</i> by <i>Δω t+Δφ<sub>0</sub></i>. It also exposes a broader principle. Whenever two coherent alternatives reach a detector, their relative phase controls a cross term. Beats are interference in time.</p>",
    "heading": "Unequal amplitudes and a rotating-vector view",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two coherent pressure amplitudes are in the ratio <i>3:1</i>. Find the maximum-to-minimum intensity ratio.</p><p><b>Solution.</b> Let the amplitudes be <i>3A</i> and <i>A</i>. Then</p><span class=\"fl-display\">I_{\\max}\\propto(4A)^2=16A^2,\\quad  I_{\\min}\\propto(2A)^2=4A^2</span><p>Hence <i>I<sub>max</sub>/I<sub>min</sub>=4</i>. The minimum is not silent because the smaller wave cannot cancel all of the larger wave.</p><p><b>Check.</b> If the smaller amplitude approached zero, the ratio would approach one: no visible beating remains when only one source matters.</p>",
    "heading": "Worked Example 3 - Incomplete minima",
    "kind": "example"
   }
  ]
 },
 {
  "id": "2",
  "title": "Beat notes and modulation",
  "page": 9,
  "groups": [
   {
    "body": "<p>A microphone voltage can follow positive and negative pressure deviations, while the ear's sensation of loudness is connected to energy delivered over many rapid oscillations. A photodetector ordinarily averages optical cycles far too fast to resolve directly. Therefore the detector model matters.</p><p>For two analytic amplitudes with fixed magnitudes,</p><span class=\"fl-display\">I(t)=I_1+I_2+2\\sqrt{I_1I_2}\\cos (\\Delta\\omega  t+\\Delta\\phi _0)</span><p>where intensities are proportional to squared amplitudes. The extremes are</p><span class=\"fl-display\">I_{\\max}=(A_1+A_2)^2C,\\quad  I_{\\min}=(A_1-A_2)^2C</span><p>for a suitable constant <i>C</i>. A useful modulation visibility is</p><span class=\"fl-display\">\\mathcal V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}=\\frac{2A_1A_2}{A_1^2+A_2^2}</span><p>It equals one for balanced amplitudes and tends to zero when either contribution dominates. This formula appears across optics, acoustics, interferometry, and coherent electronics.</p>",
    "heading": "What a detector actually measures",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A detector records <i>I<sub>max</sub>=25</i> arbitrary units and <i>I<sub>min</sub>=1</i> unit. Find the positive amplitude ratio <i>A<sub>1</sub>/A<sub>2</sub></i>, taking <i>A<sub>1</sub>≥ A<sub>2</sub></i>.</p><p><b>Solution.</b> Square roots give <i>A<sub>1</sub>+A<sub>2</sub>=5/√(C)</i> and <i>A<sub>1</sub>-A<sub>2</sub>=1/√(C)</i>. Adding and subtracting yields <i>A<sub>1</sub>=3/√(C)</i> and <i>A<sub>2</sub>=2/√(C)</i>. Therefore</p><span class=\"fl-display\">\\frac{A_1}{A_2}=\\frac32</span><p><b>Check.</b> The resulting extreme amplitudes are <i>5</i> and <i>1</i>, which square to the observed intensities.</p>",
    "heading": "Worked Example 4 - Recovering an amplitude ratio",
    "kind": "example"
   },
   {
    "body": "<p>If a slow detector averages over many beat periods, does the interference cross term remain in its reported mean?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> For stable, unequal frequencies averaged over an integer number of beat periods, the cosine cross term averages to zero, leaving <i>I<sub>1</sub>+I<sub>2</sub></i>. A faster detector reveals the time-dependent beat. \"Interference disappeared\" would be misleading; the measurement discarded its time structure.</p>"
   },
   {
    "body": "<p>Beats arise when two neighboring frequencies are added. Amplitude modulation reverses the viewpoint: deliberately vary the amplitude of a rapid carrier with a slower message. A single-tone model is</p><span class=\"fl-display\">s(t)=A_c[1+m\\cos (\\omega _mt)]\\cos (\\omega _ct)</span><p>where <i>A<sub>c</sub></i> is carrier amplitude, <i>ω<sub>c</sub></i> carrier angular frequency, <i>ω<sub>m</sub></i> modulation angular frequency, and <i>m</i> the modulation index. For <i>0≤ m≤1</i>, the envelope ranges from <i>A<sub>c</sub>(1-m)</i> to <i>A<sub>c</sub>(1+m)</i>. At <i>m=1</i> it just reaches zero. For <i>m&gt;1</i>, the bracket changes sign; a simple envelope detector then produces distortion because crossings through zero imply phase reversals.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-48T-11-15.webp\" alt=\"A slow envelope multiplies a rapidly oscillating carrier · slow envelope, fast carrier\"></button><figcaption>A rapid carrier is bounded by an envelope proportional to the message; modulation depth fixes the two envelope extremes.</figcaption></figure><p>The receiver need not reproduce carrier oscillations in the loudspeaker. It must recover the slowly varying message. In elementary envelope detection, rectification and low-pass filtering estimate the envelope. More general coherent demodulation multiplies by a synchronized reference and filters the result. Both operations illustrate that measurement is an intentional separation of time scales.</p>",
    "heading": "Deliberate amplitude modulation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An AM envelope has maximum amplitude <i>9.0 V</i> and minimum amplitude <i>3.0 V</i>. Find <i>A<sub>c</sub></i> and <i>m</i>.</p><p><b>Solution.</b> For ordinary amplitude modulation without overmodulation, the envelope extremes are <span class=\"fl-inline\">A_c(1+m)</span> and <span class=\"fl-inline\">A_c(1-m)</span>. Adding them cancels the modulation terms and gives twice the carrier amplitude.</p><span class=\"fl-display\">A_c=\\frac{A_{\\max}+A_{\\min}}2=6.0\\ \\mathrm V</span><p>Subtracting the extremes gives <span class=\"fl-inline\">2A_c m</span>. Divide this difference by their sum to eliminate <span class=\"fl-inline\">A_c</span>.</p><span class=\"fl-display\">m=\\frac{A_{\\max}-A_{\\min}}{A_{\\max}+A_{\\min}}=\\frac{6.0}{12.0}=0.500</span><p>The envelope swings by half the carrier amplitude on either side of its center. Substitution gives <span class=\"fl-inline\">6(1+0.5)=9</span> and <span class=\"fl-inline\">6(1-0.5)=3</span> volts, matching the measured bounds.</p>",
    "heading": "Worked Example 5 - Modulation depth from an oscilloscope",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A <i>1.00 MHz</i> carrier is modulated by a <i>2.00 kHz</i> tone. How many carrier cycles occur during one message period?</p><p><b>Solution.</b> The message period is <i>0.500 ms</i>. The carrier period is <i>1.00 μ s</i>. Therefore the number is</p><span class=\"fl-display\">N=\\frac{0.500\\ \\mathrm{ms}}{1.00\\ \\mu\\mathrm s}=500</span><p><b>Interpretation.</b> The envelope is slowly varying: hundreds of carrier cycles fit under one message cycle, making time-scale separation effective.</p>",
    "heading": "Worked Example 6 - Time-domain interpretation",
    "kind": "example"
   },
   {
    "body": "<p>Beat counting is a form of heterodyne measurement. A known reference converts a small, hard-to-measure difference between high frequencies into a slow signal. Musicians tune this way, radio receivers shift bands to an intermediate frequency, and optical heterodyne systems measure tiny Doppler shifts. The principle is always the same: a nonlinear detector or square-law response creates a difference-frequency term.</p><p>Coherence matters. If the source phases wander randomly on a time scale shorter than a beat period, the cross term loses a stable phase and the beat contrast falls. Spatial overlap matters too: two sound fields must reach the microphone, or two optical polarizations must project onto the same analyzed direction. Frequency proximity by itself is not sufficient for an observable high-contrast beat.</p>",
    "heading": "Beat notes as measurement tools",
    "major": true
   },
   {
    "body": "<p>Two independent light sources differ by <i>1 Hz</i>. Does a photodetector necessarily show a clean one-hertz beat?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. The sources must maintain coherence long enough, overlap spatially and in polarization, and be detected with adequate bandwidth. The frequency difference predicts a beat only when a stable cross term survives the measurement.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Side bands",
  "page": 12,
  "groups": [
   {
    "body": "<p>Expand the single-tone AM signal:</p><span class=\"fl-display\">s(t)=A_c\\cos \\omega _ct+mA_c\\cos \\omega _mt\\cos \\omega _ct=A_c\\cos \\omega _ct+\\frac{mA_c}2\\cos [(\\omega _c+\\omega _m)t]+\\frac{mA_c}2\\cos [(\\omega _c-\\omega _m)t]</span><p>One time-domain waveform is therefore exactly equivalent to three frequency components: the carrier at <i>ω<sub>c</sub></i>, an upper sideband at <i>ω<sub>c</sub>+ω<sub>m</sub></i>, and a lower sideband at <i>ω<sub>c</sub>-ω<sub>m</sub></i>. Each sideband's amplitude is <i>mA<sub>c</sub>/2</i> for this normalization. A spectrum is not an extra physical signal pasted onto the time wave; it is another description of the same signal.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-48T-13-16.webp\" alt=\"Modulation creates frequency components on both sides of a carrier · frequency · amplitude · fc-fm fc fc+fm\"></button><figcaption>A single-tone AM spectrum contains a carrier and symmetric sidebands separated from it by the message frequency.</figcaption></figure><p>If power in a fixed impedance is proportional to squared amplitude, each sideband has power <i>m<sup>2</sup>/4</i> times the unmodulated carrier power. Together the sidebands have <i>m<sup>2</sup>/2</i> times carrier power. At <i>m=1</i>, the two sidebands together carry half as much power as the carrier. This calculation depends on the conventional AM model and should not be generalized blindly to every modulation scheme.</p>",
    "heading": "Product-to-sum turns modulation into a spectrum",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <i>900 kHz</i> carrier is sinusoidally modulated at <i>5.0 kHz</i> with <i>m=0.60</i>. Find the spectral frequencies and each sideband's power relative to carrier power.</p><p><b>Solution.</b> The components are at <i>900 kHz</i>, <i>905 kHz</i>, and <i>895 kHz</i>. Each sideband amplitude is <i>0.30A<sub>c</sub></i>, so each power ratio is</p><span class=\"fl-display\">\\frac{P_{SB}}{P_c}=(0.30)^2=0.090</span><p>The two sidebands together contain <i>18.0%</i> of the carrier power.</p><p><b>Check.</b> Sidebands are symmetric about the carrier, and their offsets equal the message frequency.</p>",
    "heading": "Worked Example 7 - Sideband locations and power ratios",
    "kind": "example"
   },
   {
    "body": "<p>A voice or picture is not one sinusoid. In a linear description it is a superposition of many message frequencies. Multiplication by a carrier shifts every message component upward and downward around the carrier. If the baseband message occupies frequencies from nearly zero to <i>B</i>, conventional double-sideband AM occupies approximately <i>f<sub>c</sub>-B</i> through <i>f<sub>c</sub>+B</i>, a total bandwidth <i>2B</i>.</p><p>This makes two engineering constraints transparent. Adjacent stations require separation sufficient to avoid unacceptable overlap. A receiver must be selective enough to reject neighbors but broad enough to admit the wanted sidebands; a filter that passed only the carrier would remove the changing information. Real systems allocate guard bands and specify emission masks rather than using an ideal abrupt boundary.</p>",
    "heading": "General messages and bandwidth",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A conventional AM message contains frequencies no higher than <i>7.5 kHz</i>. Estimate the occupied bandwidth. If two carriers are only <i>10 kHz</i> apart, explain the problem.</p><p><b>Solution.</b> The spectrum extends <i>7.5 kHz</i> to either side, so the idealized occupied bandwidth is</p><span class=\"fl-display\">2B=15.0\\ \\mathrm{kHz}</span><p>Carriers separated by only <i>10 kHz</i> have overlapping sidebands. A receiver cannot isolate all of one message without admitting part of the other unless further filtering or a different modulation allocation is used.</p>",
    "heading": "Worked Example 8 - Channel placement",
    "kind": "example"
   },
   {
    "body": "<p>For a real message, positive- and negative-frequency descriptions are related; conventional upper and lower sidebands contain linked information. A transmitter can suppress one sideband and, depending on the scheme, the carrier, reducing bandwidth and power expenditure. A suitable receiver reconstructs the baseband using a local reference. This does not mean one arbitrarily discards half of an unrelated spectrum. It exploits the conjugate symmetry imposed by a real-valued time signal and an agreed demodulation method.</p><p>The chapter's historical broadcasting examples use older units and analog technology, but the spectral lesson is current. Wi-Fi, cellular links, radar, medical imaging, and digital audio all manage spectra, modulation, filtering, and bandwidth. Modern schemes may encode information in amplitude, phase, frequency, or many orthogonal subcarriers, yet product identities and superposition remain foundational.</p>",
    "heading": "Redundancy and single-sideband ideas",
    "major": true
   },
   {
    "body": "<p>If a transmitter's crystal oscillator is exactly at <i>f<sub>c</sub></i>, is every radiated component exactly at <i>f<sub>c</sub></i> while speech is sent?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. The oscillator stabilizes the carrier, but modulation produces sidebands at offsets determined by speech frequencies. The transmitted signal necessarily occupies a band if it carries changing information.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Localized wave trains",
  "page": 14,
  "groups": [
   {
    "body": "<p>A monochromatic traveling wave has phase <i>kx-ω t</i>. Its crests satisfy <i>kx-ω t=constant</i>, so differentiating gives</p><span class=\"fl-display\">v_p=\\frac{dx}{dt}=\\frac{\\omega }k</span><p>This is the <b>phase velocity</b>, the speed of a fixed phase such as a crest. A perfect sinusoid extends through all space and has no localized beginning that could serve as a message. To describe a recognizable pulse or modulation, combine nearby wave numbers.</p><p>Take equal-amplitude waves</p><span class=\"fl-display\">y=\\cos (k_1x-\\omega _1t)+\\cos (k_2x-\\omega _2t)</span><p>The sum identity gives</p><span class=\"fl-display\">y=2\\cos \\left(\\frac{\\Delta kx-\\Delta\\omega  t}2\\right)\\cos (\\bar kx-\\bar\\omega t)</span><p>where <i>k̄=(k<sub>1</sub>+k<sub>2</sub>)/2</i> and <i>Δ k=k<sub>1</sub>-k<sub>2</sub></i>. The rapid carrier phase moves approximately at <i>ω̄/k̄</i>. The envelope has constant phase when <i>Δ k x-Δω t</i> is constant, so its finite-difference speed is</p><span class=\"fl-display\">v_{\\mathrm{env}}=\\frac{\\Delta\\omega }{\\Delta k}</span><p>In the limit of very close components,</p><span class=\"fl-display\">v_g=\\frac{d\\omega }{dk}</span><p>This is the <b>group velocity</b>. In weakly dispersive, narrow-band conditions it is the speed of the packet envelope and often the speed at which energy or slowly varying information travels.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-48T-16-16.webp\" alt=\"Many wave numbers combine into a localized train\"></button><figcaption>Several nearby wave numbers reinforce only within a localized envelope whose center moves at the group velocity.</figcaption></figure>",
    "heading": "Adding space as well as time",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A medium obeys <i>ω=ck+α k<sup>2</sup></i>, where <i>c</i> is a speed and <i>α</i> has suitable units. Find phase and group velocities.</p><p><b>Solution.</b> At <span class=\"fl-inline\">k&gt;0</span>, divide the dispersion relation by <span class=\"fl-inline\">k</span> for the phase velocity. For the group velocity use the local slope. Differentiating the quadratic term brings down the power of two, giving</p><span class=\"fl-display\">v_p=\\frac{\\omega }k=c+\\alpha k,\\quad v_g=\\frac{d\\omega }{dk}=c+2\\alpha k</span><p>The envelope gains on a crest at the signed rate <span class=\"fl-inline\">v_g-v_p=\\alpha k</span>. Since <span class=\"fl-inline\">\\alpha k^2</span> has units of inverse time, <span class=\"fl-inline\">[\\alpha]=\\mathrm{m^2/s}</span> and the difference is a velocity.</p><p><b>Limit check.</b> When <i>α→0</i>, the relation becomes linear and both velocities become <i>c</i>.</p>",
    "heading": "Worked Example 9 - Group velocity from a dispersion relation",
    "kind": "example"
   },
   {
    "body": "<p>If <i>ω=ck</i> with constant <i>c</i>, every Fourier component has the same phase speed and <i>dω/dk=c</i>. A packet can move without changing shape. Such a medium is nondispersive over the relevant band. In a dispersive medium, the slope of <i>ω(k)</i> varies with <i>k</i>. Components accumulate different phases, and a packet generally changes shape or spreads.</p><p>The local slope gives the center speed of a narrow packet. The curvature <i>d<sup>2</sup>ω/dk<sup>2</sup></i> estimates how rapidly nearby group velocities differ. Zero curvature means locally uniform group velocity. Large curvature means a packet with finite spectral width distorts quickly. Group velocity is therefore a first-order approximation in a Taylor expansion:</p><span class=\"fl-display\">\\omega (k)\\approx \\omega_0 +v_g(k-k_0)+\\frac12\\omega ''(k_0)(k-k_0)^2+\\cdots</span><p>The constant term sets a carrier phase, the linear term translates the envelope, and higher-order terms distort it.</p>",
    "heading": "Nondispersive and dispersive media",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> In ideal deep water, <i>ω=√(gk)</i>. Find <i>v<sub>p</sub></i> and <i>v<sub>g</sub></i>, and compare them.</p><p><b>Solution.</b> The phase speed is</p><span class=\"fl-display\">v_p=\\frac{\\omega }k=\\sqrt{\\frac gk}</span><p>Differentiation gives</p><span class=\"fl-display\">v_g=\\frac{d\\omega }{dk}=\\frac12\\sqrt{\\frac gk}=\\frac{v_p}2</span><p>Thus crests move through the packet twice as fast as the packet envelope. A visual observer can see crests appear at the rear, pass through, and fade at the front without material water or information moving with an individual crest.</p>",
    "heading": "Worked Example 10 - Deep-water wave speeds",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two components have <i>(k<sub>1</sub>,ω<sub>1</sub>)=(20.0 m<sup>−1</sup>,60.0 s<sup>−1</sup>)</i> and <i>(k<sub>2</sub>,ω<sub>2</sub>)=(22.0 m<sup>−1</sup>,67.0 s<sup>−1</sup>)</i>. Find the envelope speed and approximate carrier phase speed.</p><p><b>Solution.</b> The envelope speed is</p><span class=\"fl-display\">v_{\\mathrm{env}}=\\frac{67.0-60.0}{22.0-20.0}\\ \\mathrm{m\\,s^{-1}}=3.50\\ \\mathrm{m\\,s^{-1}}</span><p>Using mean values, the carrier phase speed is approximately</p><span class=\"fl-display\">\\frac{63.5}{21.0}\\ \\mathrm{m\\,s^{-1}}=3.02\\ \\mathrm{m\\,s^{-1}}</span><p>The difference is not an error; it is evidence of dispersion.</p>",
    "heading": "Worked Example 11 - Two-component finite difference",
    "kind": "example"
   },
   {
    "body": "<p>In a transparent frequency band take the refractive index <span class=\"fl-inline\">n(\\omega)</span> to be real. From <span class=\"fl-inline\">k=n\\omega/c</span> a single crest moves at <span class=\"fl-inline\">v_p=c/n</span>. A narrow packet samples nearby frequencies. The product rule gives its inverse group velocity.</p><span class=\"fl-display\">\\frac{dk}{d\\omega }=\\frac1c\\left(n+\\omega \\frac{dn}{d\\omega }\\right)</span><p>Taking the reciprocal gives</p><span class=\"fl-display\">v_g=\\left(\\frac{dk}{d\\omega }\\right)^{-1}=\\frac c{n+\\omega \\frac{dn}{d\\omega }}</span><p>The <b>group index</b> <span class=\"fl-inline\">n_g=n+\\omega\\,dn/d\\omega</span> includes the slope of the index as well as its value. Two media can have the same <span class=\"fl-inline\">n</span> at the center of a packet and different transit times for its envelope.</p><p>The lecture's simplified x-ray model has <span class=\"fl-inline\">n=1-a/\\omega^2</span> with <span class=\"fl-inline\">a&gt;0</span>, so</p><span class=\"fl-display\">k(\\omega )=\\frac{\\omega }c-\\frac a{\\omega  c}</span><p>For <span class=\"fl-inline\">0&lt;a/\\omega^2\\ll1</span> the phase speed exceeds <span class=\"fl-inline\">c</span>.</p><span class=\"fl-display\">v_p=\\frac{\\omega }k=\\frac c{1-a/\\omega ^2}</span><p>Differentiating the negative reciprocal term produces a positive contribution to the delay per unit length.</p><span class=\"fl-display\">\\frac{dk}{d\\omega }=\\frac1c+\\frac a{\\omega ^2c},\\quad  v_g=\\frac c{1+a/\\omega ^2}&lt;c</span><p>A single sinusoid has no identifiable front. The envelope of a narrow band moves below <span class=\"fl-inline\">c</span> in this model, even as individual crests move faster than <span class=\"fl-inline\">c</span>.</p>",
    "heading": "The chapter's refractive-index example",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Let <i>a/ω<sup>2</sup>=0.0100</i>. Evaluate <i>v<sub>p</sub>/c</i> and <i>v<sub>g</sub>/c</i> in the simplified model.</p><p><b>Solution.</b> Direct substitution gives</p><span class=\"fl-display\">\\frac{v_p}c=\\frac1{0.9900}=1.0101,\\quad \\frac{v_g}c=\\frac1{1.0100}=0.9901</span><p>The crest speed is slightly above <i>c</i>, while the narrow-band envelope speed is slightly below it.</p><p><b>Interpretation.</b> Relativity constrains causal influence, not the motion of an infinitely extended phase pattern.</p>",
    "heading": "Worked Example 12 - Simplified x-ray dispersion",
    "kind": "example"
   },
   {
    "body": "<p>Two waves produce a periodic train of envelopes rather than one isolated pulse. A localized packet requires many wave numbers whose phases align in one region and cancel elsewhere. In continuous notation,</p><span class=\"fl-display\">\\Psi(x,t)=\\int A(k)e^{i[kx-\\omega (k)t]}\\,dk</span><p>The spectral amplitude <i>A(k)</i> specifies how much of each wave number is present. A narrow distribution in <i>k</i> produces a long packet in <i>x</i>; a highly localized packet requires a broad spectrum. This reciprocal localization principle is mathematical and precedes quantum mechanics, though it later becomes central there.</p><p>In more than one dimension, wave number becomes a vector. Surfaces of constant phase are wavefronts, and their normals give local propagation directions in uniform media. A narrow bundle of nearby wave vectors can form a beam or packet. The geometry of the dispersion surface then determines the direction of group velocity.</p>",
    "heading": "From two waves to a localized packet",
    "major": true
   },
   {
    "body": "<p>Can a perfectly monochromatic wave be switched on for only one second while remaining perfectly monochromatic?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. Finite duration requires a spread of frequencies. Abrupt switching is itself modulation and creates sidebands. Exact monochromaticity implies unlimited temporal extent in the ideal mathematical model.</p>"
   },
   {
    "body": "<p>Group velocity is powerful but not universal. It cleanly represents envelope and energy transport for a narrow-band packet in a weakly absorbing region. Near strong absorption or gain, a pulse can reshape so severely that the envelope peak moves anomalously, even faster than <i>c</i> or backward. Such peak motion does not automatically equal the arrival of new information. Causal signal-front analysis and the full material response are then required.</p><p>The responsible hierarchy is: phase velocity tracks constant phase; group velocity is the local dispersion slope and usually tracks a slowly varying narrow-band envelope; front velocity concerns the earliest causal disturbance. Chapter 48 establishes the first two and points toward the third by emphasizing that a recognizable modulation, rather than a featureless infinite sinusoid, carries a signal.</p>",
    "heading": "Signal velocity and responsible interpretation",
    "major": true
   },
   {
    "heading": "Self-check - Equal phase speeds, unequal delays",
    "kind": "check",
    "body": "<p>Two transparent slabs each have thickness <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">n=1.5</span> at the same carrier frequency <span class=\"fl-inline\">\\omega_0</span>. There <span class=\"fl-inline\">\\omega_0\\,dn/d\\omega</span> equals <span class=\"fl-inline\">0</span> in A and <span class=\"fl-inline\">0.1</span> in B. Which pulse arrives later and by how much? Assume identical narrow incident pulses with negligible distortion and reflection.</p>",
    "answer": "<p>The group indices are <span class=\"fl-inline\">1.5</span> and <span class=\"fl-inline\">1.6</span>. The envelope takes <span class=\"fl-inline\">Ln_g/c</span> to cross, so B delays the pulse by an additional <span class=\"fl-inline\">0.1L/c</span>. Both slabs give the same carrier phase shift at <span class=\"fl-inline\">\\omega_0</span>.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Probability amplitudes for particles",
  "page": 19,
  "groups": [
   {
    "body": "<p>For a free particle, a plane-wave probability amplitude can be represented as</p><span class=\"fl-display\">\\psi(x,t)=Ae^{i(kx-\\omega  t)}</span><p>The associations</p><span class=\"fl-display\">E=\\hbar \\omega ,\\quad  p=\\hbar  k</span><p>connect quantum phase rates to energy and momentum. A single exact wave number means exact momentum, but its magnitude <i>|ψ|<sup>2</sup>=|A|<sup>2</sup></i> is uniform throughout space. It does not describe a particle localized near one position. A localized probability distribution requires a packet made by superposing a range of wave numbers.</p><p>The probability density is <i>|ψ|<sup>2</sup></i>, not <i>ψ</i> itself. Complex and negative values of amplitude are essential because they carry phase and interfere; probabilities are real and nonnegative after the absolute square. This distinction repeats the chapter's foundational measurement rule: add amplitudes first, then form the detector-like square.</p><p>The center of a narrow free-particle packet moves at group velocity. If quantum mechanics is to agree with classical relativistic motion in the appropriate limit, that group velocity must equal the particle velocity associated with its energy and momentum. The relativistic energy-momentum relation is</p><span class=\"fl-display\">E^2=p^2c^2+m^2c^4</span><p>Substituting <i>E=</i>ℏ<i>ω</i> and <i>p=</i>ℏ <i>k</i> gives</p><span class=\"fl-display\">\\omega ^2=c^2k^2+\\frac{m^2c^4}{\\hbar ^2}</span><p>The positive-frequency branch is</p><span class=\"fl-display\">\\omega (k)=\\sqrt{c^2k^2+\\frac{m^2c^4}{\\hbar ^2}}</span><p>Differentiate:</p><span class=\"fl-display\">v_g=\\frac{d\\omega }{dk}=\\frac{c^2k}{\\omega }=\\frac{c^2p}E</span><p>Relativistic mechanics gives <i>p=γ mv</i> and <i>E=γ mc<sup>2</sup></i>, so <i>c<sup>2</sup>p/E=v</i>. The quantum packet's group velocity is exactly the corresponding classical particle velocity.</p>",
    "heading": "Quantum phase relations",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A particle has total energy <i>E=1.25mc<sup>2</sup></i>. Find its packet group speed as a fraction of <i>c</i>.</p><p><b>Solution.</b> From <i>E=γ mc<sup>2</sup></i>, <i>γ=1.25</i>. Therefore</p><span class=\"fl-display\">\\frac vc=\\sqrt{1-\\frac1{\\gamma ^2}}=\\sqrt{1-\\frac1{1.25^2}}=0.600</span><p>The group relation <i>v<sub>g</sub>=c<sup>2</sup>p/E</i> gives the same result. The associated phase velocity is <i>v<sub>p</sub>=E/p=c<sup>2</sup>/v</i>, which exceeds <i>c</i>; their product is <i>c<sup>2</sup></i>.</p>",
    "heading": "Worked Example 18 - Relativistic packet speed",
    "kind": "example"
   },
   {
    "body": "<p>Does a plane wave with exact momentum say the particle is located at the crest?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. A complex plane wave has constant probability density. Its crests describe phase, not peaks of localization. A position-localized probability distribution requires superposition of momenta.</p>"
   },
   {
    "body": "<p>The packet center indicates where the probability distribution is concentrated, not a tiny classical bead hidden beneath a visible envelope. A general packet can spread because its quantum dispersion relation is curved. For low momentum, subtracting the constant rest-energy phase leaves the familiar nonrelativistic relation <i>E<sub>kinetic</sub>≈ p<sup>2</sup>/(2m)</i>, whose quadratic dependence makes group velocity <i>p/m</i> and causes free spreading.</p><p>The chapter uses group motion to establish consistency between quantum phase relations and classical velocity. It is not claiming that every quantum state has a sharply defined trajectory. Exact position and exact momentum cannot both be represented by one narrow distribution. Nor is the wave amplitude a material density. Its absolute square governs probabilities, and its linear superposition enables interference.</p>",
    "heading": "What the packet interpretation does and does not say",
    "major": true
   }
  ]
 },
 {
  "id": "6",
  "title": "Waves in three dimensions",
  "page": 21,
  "groups": [
   {
    "body": "<p>The one-dimensional scalar wave equation is</p><span class=\"fl-display\">\\frac{\\partial ^2u}{\\partial  x^2}=\\frac1{c^2}\\frac{\\partial ^2u}{\\partial  t^2}</span><p>In sound, displacement, excess density, and excess pressure are related by spatial derivatives and constitutive relations, so each can satisfy a wave equation in a uniform linear medium. Pressure is often convenient because it is a scalar. In three dimensions the spatial second derivative becomes the sum of second derivatives:</p><span class=\"fl-display\">\\nabla^2u=\\frac{\\partial ^2u}{\\partial  x^2}+\\frac{\\partial ^2u}{\\partial  y^2}+\\frac{\\partial ^2u}{\\partial  z^2}=\\frac1{c^2}\\frac{\\partial ^2u}{\\partial  t^2}</span><p>The operator ∇ <i><sup>2</sup></i> is the Laplacian. It measures spatial curvature in all coordinate directions. A plane-wave trial solution is</p><span class=\"fl-display\">u(\\mathbf r,t)=Ae^{i(\\mathbf k\\cdot \\mathbf r-\\omega  t)}</span><p>Two spatial derivatives contribute <i>-k<sub>x</sub><sup>2</sup></i>, <i>-k<sub>y</sub><sup>2</sup></i>, and <i>-k<sub>z</sub><sup>2</sup></i>, while two time derivatives contribute <i>-ω<sup>2</sup></i>. Substitution yields</p><span class=\"fl-display\">\\omega ^2=c^2(k_x^2+k_y^2+k_z^2)=c^2|\\mathbf k|^2</span><p>Thus the vector <b><i>k</i></b> is normal to planes of constant phase and its magnitude is <i>2π/λ</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-48T-22-17.webp\" alt=\"A compact source launches expanding three-dimensional wavefronts · radial propagation\"></button><figcaption>Constant-phase surfaces advance along their normals while a finite beam requires a distribution of nearby wave vectors.</figcaption></figure>",
    "heading": "From the one-dimensional equation to the Laplacian",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A sound wave has <b><i>k</i></b> <i>=(3,4,0) m<sup>−1</sup></i> in a medium with <i>c<sub>s</sub>=340 m s<sup>−1</sup></i>. Find <i>|</i> <b><i>k</i></b> <i>|</i>, wavelength, angular frequency, and ordinary frequency.</p><p><b>Solution.</b> The magnitude is <i>5 m<sup>−1</sup></i>. Hence</p><span class=\"fl-display\">\\lambda =\\frac{2\\pi}5=1.257\\ \\mathrm m,\\quad \\omega =c_s|\\mathbf k|=1700\\ \\mathrm{rad\\,s^{-1}}</span><p>and</p><span class=\"fl-display\">f=\\frac{\\omega }{2\\pi}=270.6\\ \\mathrm{Hz}</span><p>The wavefront normal points in the <i>(3,4,0)</i> direction.</p>",
    "heading": "Worked Example 19 - Three-dimensional plane wave",
    "kind": "example"
   },
   {
    "body": "<p>If <i>k<sub>z</sub>=0</i>, has the wave ceased to be a three-dimensional solution?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. It is a valid three-dimensional plane wave whose phase is uniform along <i>z</i>. The direction happens to lie in the <i>xy</i> plane.</p>"
   },
   {
    "body": "<p>Working backward from the relativistic dispersion relation suggests the scalar equation</p><span class=\"fl-display\">\\nabla^2\\phi -\\frac1{c^2}\\frac{\\partial ^2\\phi }{\\partial  t^2}=\\frac{m^2c^2}{\\hbar ^2}\\phi</span><p>A plane-wave substitution reproduces</p><span class=\"fl-display\">\\frac{\\omega ^2}{c^2}-|\\mathbf k|^2=\\frac{m^2c^2}{\\hbar ^2}</span><p>The equation is linear: if <i>φ<sub>1</sub></i> and <i>φ<sub>2</sub></i> solve it, then <i>aφ<sub>1</sub>+bφ<sub>2</sub></i> also solves it. This superposition property permits localized packets and interference. In modern language this is the free Klein-Gordon equation for a scalar field. A careful modern course adds interpretive qualifications, spin, interactions, and quantum-field ideas; here its role is to show how a desired dispersion relation can be encoded in a wave equation.</p><p>The massless limit removes the right-hand mass term and recovers the ordinary wave dispersion <i>ω=c|</i> <b><i>k</i></b> <i>|</i>. The massive case has a nonzero frequency even at <i>k=0</i>, reflecting rest energy. That constant frequency strongly affects phase velocity but has zero derivative with respect to <i>k</i>, reinforcing the distinction between phase rotation and packet transport.</p>",
    "heading": "A relativistic free-particle wave equation",
    "major": true
   }
  ]
 },
 {
  "id": "7",
  "title": "Normal modes",
  "page": 23,
  "groups": [
   {
    "body": "<p>Consider two equal pendulums weakly linked by a spring. If only the left pendulum is displaced initially, the oscillation appears to migrate: left amplitude decreases while right amplitude grows, then the process reverses. One description says resonance transfers energy between the pendulums. A deeper linear description writes the motion as a superposition of two normal modes.</p><p>In the <b>in-phase mode</b>, both pendulums move together. The connecting spring is not stretched, so the frequency is the single-pendulum frequency <i>ω<sub>0</sub></i>. In the <b>out-of-phase mode</b>, the pendulums move oppositely. The spring stretches and supplies extra restoring force, so the frequency is slightly higher. These two patterns retain their shapes and oscillate at single definite frequencies.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-48T-24-14.webp\" alt=\"Independent normal modes add to make a general motion · + · modes general motion\"></button><figcaption>In-phase and out-of-phase normal modes add so that excitation alternates between two weakly coupled pendulums.</figcaption></figure><p>Let the two mode coordinates have equal amplitudes and frequencies <i>ω<sub>-</sub></i> and <i>ω<sub>+</sub></i>. A convenient superposition is</p><span class=\"fl-display\">x_1=A\\cos \\omega _-t+A\\cos \\omega _+t</span><span class=\"fl-display\">x_2=A\\cos \\omega _-t-A\\cos \\omega _+t</span><p>Using sum identities,</p><span class=\"fl-display\">x_1=2A\\cos \\left(\\frac{\\Delta\\omega  t}2\\right)\\cos (\\bar\\omega t)</span><span class=\"fl-display\">x_2=2A\\sin \\left(\\frac{\\Delta\\omega  t}2\\right)\\sin (\\bar\\omega t)</span><p>up to an overall sign convention. Their slow amplitude factors are in quadrature: when one is maximal, the other is zero. Energy, proportional roughly to squared amplitude for weak coupling, therefore moves back and forth on the difference-frequency time scale.</p>",
    "heading": "Coupled pendulums as a beat system",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Coupled normal-mode frequencies are <i>1.00 Hz</i> and <i>1.04 Hz</i>. Starting with one pendulum excited and the other at rest, estimate the time until the second first reaches maximum amplitude.</p><p><b>Solution.</b> Complete transfer occurs when the two modal phases differ by <i>π</i>, half of a full relative-phase cycle. Thus</p><span class=\"fl-display\">t_{\\mathrm{transfer}}=\\frac1{2|f_+-f_-|}=\\frac1{2(0.04\\ \\mathrm{Hz})}=12.5\\ \\mathrm s</span><p>The full return to the original excitation pattern takes <i>25.0 s</i>.</p>",
    "heading": "Worked Example 20 - Energy-transfer time",
    "kind": "example"
   },
   {
    "body": "<p>Does the apparent decay of the first pendulum require friction?</p>",
    "heading": "Concept Check 9",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. In the ideal system its energy is coherently transferred to the second pendulum and later returns. Friction would reduce the total energy envelope and prevent perfect recurrence.</p>"
   },
   {
    "body": "<p>Normal modes convert a coupled problem into independent oscillations. The observed coordinates may exchange energy and show beats, but each mode coordinate evolves sinusoidally with constant amplitude in the ideal linear system. Initial conditions determine how much of each mode is present. This perspective generalizes to molecules, electrical circuits, elastic structures, fields in cavities, and quantum systems.</p><p>The splitting between <i>ω<sub>+</sub></i> and <i>ω<sub>-</sub></i> controls the exchange time. Weak coupling gives close frequencies and slow beats. Stronger coupling increases the splitting and speeds exchange, although the simple weak-coupling sinusoidal picture eventually requires more exact modeling. If the pendulums are not identical, the mode shapes are no longer perfectly symmetric and energy transfer may be incomplete. The normal-mode method still works for a linear system, but amplitudes must be found from the coupled equations rather than guessed by symmetry.</p><p>Section 48-7 therefore closes the chapter's circle. Beats are not merely an acoustic curiosity caused by two external sources. They can reveal the hidden eigenfrequencies of one coupled system. What looks like time-dependent transfer in the original coordinates becomes the steady superposition of independent normal modes.</p>",
    "heading": "Why normal modes matter",
    "major": true
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 25,
  "groups": [
   {
    "heading": "Integrated study laboratory",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Use two phone tone generators or laboratory oscillators connected to separate speakers at safe volume. Set one to <i>500 Hz</i> and the other to <i>503 Hz</i>. Record ten seconds with a microphone. Predict about thirty intensity maxima. Repeat with the second amplitude reduced. The minimum should become less deep, while the beat spacing remains almost unchanged. Then change the difference to <i>8 Hz</i>. The maxima should arrive more rapidly.</p><p>Do not infer acoustic intensity directly from uncalibrated microphone voltage without stating the proxy. A useful analysis squares or takes the analytic-envelope magnitude of the waveform, smooths over carrier cycles, and plots the result. Controls include recording each source separately, keeping the microphone fixed, and checking that automatic gain control is disabled. Uncertainty arises from generator accuracy, reflections, microphone response, and background noise.</p>",
    "heading": "Laboratory A - Acoustic beat mapping",
    "major": true
   },
   {
    "body": "<p>Construct <i>s(t)=[1+0.7cos(2π 50t)]cos(2π 1000t)</i> over enough time to resolve <i>50 Hz</i> spacing. A discrete Fourier transform should show peaks at <i>950</i>, <i>1000</i>, and <i>1050 Hz</i>. The sideband amplitudes should be about <i>0.35</i> of carrier amplitude after consistent normalization. Shortening the record broadens spectral peaks; using a noninteger number of cycles causes leakage. These are measurement-window effects, not new sidebands generated by the physics.</p>",
    "heading": "Laboratory B - Numerical spectrum of AM",
    "major": true
   },
   {
    "body": "<p>Simulate a Gaussian spectrum centered at <i>k<sub>0</sub></i> under two dispersion relations: <i>ω=ck</i> and <i>ω=ck+α k<sup>2</sup></i>. In the linear case, the envelope translates without spreading. In the quadratic case, different spectral components have different group velocities and the packet broadens. Track the centroid, not merely the largest sampled point, and compare the measured speed with <i>dω/dk</i> at <i>k<sub>0</sub></i>.</p><p>These labs build a common habit: predict in both time and frequency domains, state what the instrument measures, and distinguish genuine dynamics from sampling or processing artifacts.</p>",
    "heading": "Laboratory C - Packet motion on a dispersive line",
    "major": true
   },
   {
    "heading": "Deep reasoning extensions",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The complex method is worth mastering because it handles amplitude and phase without a new trigonometric identity for every case. Begin with</p><span class=\"fl-display\">z(t)=A_1e^{i(\\omega _1t+\\phi _1)}+A_2e^{i(\\omega _2t+\\phi _2)}</span><p>The physical wave variable is the real part, but the squared complex magnitude gives the slowly varying amplitude squared. Multiply by the complex conjugate:</p><span class=\"fl-display\">|z|^2=A_1^2+A_2^2+A_1A_2e^{i[(\\omega _1-\\omega _2)t+(\\phi _1-\\phi _2)]}+A_1A_2e^{-i[(\\omega _1-\\omega _2)t+(\\phi _1-\\phi _2)]}</span><p>The last two terms are conjugates whose sum is twice a cosine. Hence</p><span class=\"fl-display\">|z|^2=A_1^2+A_2^2+2A_1A_2\\cos (\\Delta\\omega  t+\\Delta\\phi _0)</span><p>This calculation reveals three ideas. First, absolute phase disappears: multiplying the entire signal by one phase factor rotates every phasor together and does not change magnitude. Second, only relative phase matters. Third, the cross term contains the product <i>A<sub>1</sub>A<sub>2</sub></i>; if either alternative vanishes, so does interference.</p><p>One can also factor out the average motion:</p><span class=\"fl-display\">z=e^{i\\bar\\omega t}[A_1e^{i(\\Delta\\omega  t/2+\\phi _1)}+A_2e^{-i(\\Delta\\omega  t/2-\\phi _2)}]</span><p>The front factor has unit magnitude and supplies rapid rotation. Everything about the changing resultant magnitude sits inside the bracket. For equal amplitudes and zero initial-phase difference, the bracket becomes <i>2Acos(Δω t/2)</i>. For unequal amplitudes it traces an offset ellipse-like motion in a rotating representation rather than crossing the origin.</p><p>A detector may not be a perfect square-law device. Suppose its output is proportional to a time average of <i>y<sup>2</sup></i> over a window <i>τ</i>. To eliminate carrier oscillations but preserve beats, the useful scale separation is</p><span class=\"fl-display\">\\frac1{\\bar f}\\ll\\tau \\ll\\frac1{|f_1-f_2|}</span><p>The left inequality averages many carrier cycles; the right prevents averaging away the envelope. If no window satisfies both inequalities, the concepts of a clean rapid carrier and slowly varying beat envelope are not operationally distinct. This is why the \"nearby frequencies\" assumption is more than visual convenience.</p>",
    "heading": "Extension 1 - A complete complex-amplitude derivation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two optical-frequency signals are represented after electronic down-conversion by a <i>100 kHz</i> carrier and a <i>20 Hz</i> beat. Suggest an averaging-window range that suppresses carrier ripple while following the beat.</p><p><b>Solution.</b> The carrier period is <i>10 μ s</i>, and the beat period is <i>50 ms</i>. A window such as <i>1 ms</i> spans one hundred carrier cycles but only two percent of a beat. It therefore satisfies</p><span class=\"fl-display\">10\\ \\mu\\mathrm s\\ll1\\ \\mathrm{ms}\\ll50\\ \\mathrm{ms}</span><p>The exact choice trades residual carrier ripple against temporal smoothing.</p>",
    "heading": "Worked Example 13 - Detector averaging window",
    "kind": "example"
   },
   {
    "body": "<p>Let an unmodulated carrier <i>A<sub>c</sub>cosω<sub>c</sub>t</i> deliver average power <i>P<sub>c</sub></i> into a fixed linear load. In single-tone AM, the sideband amplitudes are <i>mA<sub>c</sub>/2</i>. Since average power for a sinusoid in the same load is proportional to squared amplitude, each sideband delivers</p><span class=\"fl-display\">P_{\\mathrm{USB}}=P_{\\mathrm{LSB}}=\\frac{m^2}4P_c</span><p>The total is</p><span class=\"fl-display\">P_{\\mathrm{total}}=P_c\\left(1+\\frac{m^2}2\\right)</span><p>At full modulation, <i>m=1</i>, total power is <i>1.5P<sub>c</sub></i>. Only one third of that total lies in the two sidebands; two thirds remains in the carrier. In elementary envelope detection the carrier serves as a built-in reference, but it does not contain the varying message by itself. This motivates suppressed-carrier and single-sideband systems when power or bandwidth efficiency is important.</p><p>The formula assumes a pure sinusoidal message, an ideal linear transmitter, and a fixed load. A general message has many sideband pairs, and its average squared value replaces the simple factor <i>m<sup>2</sup>/2</i>. Nonlinearity can generate additional harmonics and intermodulation products. Those components are not part of ideal AM and may spill outside the intended channel.</p>",
    "heading": "Extension 2 - AM energy accounting",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An AM transmitter has <i>P<sub>c</sub>=10.0 kW</i> and modulation index <i>m=0.80</i> for a single tone. Find each sideband power and total average power.</p><p><b>Solution.</b> Each sideband has</p><span class=\"fl-display\">P_{\\mathrm{SB}}=\\frac{0.80^2}4(10.0\\ \\mathrm{kW})=1.60\\ \\mathrm{kW}</span><p>The total is</p><span class=\"fl-display\">P_{\\mathrm{total}}=10.0\\ \\mathrm{kW}+2(1.60\\ \\mathrm{kW})=13.2\\ \\mathrm{kW}</span><p><b>Check.</b> The alternative expression <i>10.0[1+0.80<sup>2</sup>/2] kW</i> gives the same result.</p>",
    "heading": "Worked Example 14 - Transmitter power",
    "kind": "example"
   },
   {
    "body": "<p>Suppose a real message has the Fourier representation</p><span class=\"fl-display\">m(t)=\\int_{-B}^B M(f)e^{i2\\pi ft}\\,df</span><p>Multiplication by <i>cos(2π f<sub>c</sub>t)</i> is multiplication by half the sum of <span class=\"fl-inline\">e^{i2\\pi f_c t}</span> and <span class=\"fl-inline\">e^{-i2\\pi f_c t}</span>. Therefore the spectrum of the product is a pair of shifted message spectra:</p><span class=\"fl-display\">S(f)=\\frac12 M(f-f_c)+\\frac12 M(f+f_c)</span><p>In a plot that includes negative frequencies, the translation is perfectly symmetric. In the common positive-frequency picture, the relevant band appears around <i>f<sub>c</sub></i>. This is the general version of the three-line single-tone derivation.</p><p>Demodulation performs another translation. Multiplying the received signal by <i>2cos(2π f<sub>c</sub>t)</i> produces a baseband copy plus components near <i>2f<sub>c</sub></i>. A low-pass filter retains the baseband. If the receiver's local oscillator has a frequency or phase error, the recovered message is shifted or mixed with a quadrature component. Thus coherent detection gains flexibility but demands synchronization.</p><p>This translation view explains heterodyne receivers. Rather than building an exquisitely selective filter at every possible station frequency, a tunable local oscillator shifts the chosen band to a fixed intermediate frequency. Filtering and amplification then occur at that convenient frequency. The underlying mathematics is the same product-to-sum identity used for elementary beats.</p>",
    "heading": "Extension 3 - Sidebands as frequency translation",
    "major": true
   },
   {
    "body": "<p>Why can an ideal linear filter remove an unwanted sideband but not create a new frequency that was absent from its input?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> A time-invariant linear filter scales and phase-shifts existing Fourier components independently. Frequency creation requires time variation or nonlinearity, such as multiplication in a mixer. Filtering can reveal, suppress, or reshape a spectrum, but it cannot translate it on its own.</p>"
   },
   {
    "body": "<p>A packet centered near <i>k<sub>0</sub></i> can be written by setting <i>q=k-k<sub>0</sub></i>:</p><span class=\"fl-display\">\\Psi(x,t)=e^{i(k_0x-\\omega_0  t)}\\allowbreak\\int A(k_0+q)e^{i[qx-(\\omega (k_0+q)-\\omega_0 )t]}\\,dq</span><p>If the spectrum is narrow, expand</p><span class=\"fl-display\">\\omega (k_0+q)=\\omega_0 +v_gq+\\frac12\\omega_0 ''q^2+\\cdots</span><p>Ignoring curvature temporarily gives</p><span class=\"fl-display\">\\Psi\\approx  e^{i(k_0x-\\omega_0  t)}\\allowbreak\\int A(k_0+q)e^{iq(x-v_gt)}\\,dq</span><p>The integral is exactly the original envelope evaluated at <i>x-v<sub>g</sub>t</i>. It translates rigidly at <i>v<sub>g</sub></i>. This derivation shows why the derivative appears: nearby phases stay aligned along a trajectory whose speed cancels the first-order phase difference.</p><p>Restore the quadratic term and each <i>q</i> gains a phase proportional to <i>q<sup>2</sup>t</i>. The spectrum no longer reconstructs the same shape at later times. A Gaussian often remains Gaussian but grows wider and acquires a phase chirp. Other shapes develop more complex distortion. The sign of curvature controls the direction of chirp, while its magnitude and spectral width control spreading rate.</p><p>Localization and bandwidth are reciprocal. A rough scaling relation is <i>Δ x Δ k~1</i>. It is not an extra force or a statement about measurement error. It follows because many nearly equal spatial frequencies interfere over a long region, whereas a sharply localized feature requires rapid spatial variation and therefore a broad range of <i>k</i>. The analogous relation <i>Δ t Δω~1</i> explains why a brief tone burst has a broadened frequency spectrum.</p>",
    "heading": "Extension 4 - Building and moving a packet by Fourier reasoning",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A narrow packet has wave-number spread of order <i>Δ k=0.20 m<sup>−1</sup></i>. Estimate its spatial scale using <i>Δ x~1/Δ k</i>.</p><p><b>Solution.</b> The order-of-magnitude length is</p><span class=\"fl-display\">\\Delta x\\sim\\frac1{0.20\\ \\mathrm m^{-1}}=5\\ \\mathrm m</span><p>This estimate omits convention-dependent factors tied to whether widths mean standard deviations, half-widths, or another measure. The robust conclusion is reciprocal: halving spectral width roughly doubles packet length.</p>",
    "heading": "Worked Example 15 - Packet length from spectral width",
    "kind": "example"
   },
   {
    "body": "<p>A graph of <i>ω</i> versus <i>k</i> summarizes propagation. Draw a line from the origin to a point <i>(k<sub>0</sub>,ω<sub>0</sub>)</i>. Its slope is <i>ω<sub>0</sub>/k<sub>0</sub>=v<sub>p</sub></i>. Draw the tangent at that point. Its slope is <i>dω/dk=v<sub>g</sub></i>. If the graph is a straight line through the origin, these slopes match everywhere. If it bends upward, the tangent slope can exceed the origin-to-point slope. If it bends downward, it can be smaller.</p><p>One must not compare slopes without checking axes and signs. A negative <i>k</i> can represent propagation in the opposite direction. In anisotropic media, <i>ω</i> depends on the wave-vector direction, and group velocity is the vector gradient in wave-vector space, not necessarily parallel to the phase wave vector. The one-dimensional chapter result is the simplest slice of a richer geometric construction.</p><p>Near a resonance, <i>n(ω)</i> can change rapidly and absorption is often appreciable. A formula for real <i>k</i> alone may be inadequate because the wave number becomes complex: its real part governs phase, while its imaginary part governs attenuation. In such a region, a pulse peak can be reshaped as some frequencies are absorbed more strongly than others. Calling that peak speed \"the information speed\" without qualification is unsafe.</p>",
    "heading": "Extension 5 - Reading a dispersion graph",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Near <i>k=4.0 m<sup>−1</sup></i>, a medium has <i>ω(3.9)=11.50 s<sup>−1</sup></i>, <i>ω(4.0)=12.00 s<sup>−1</sup></i>, and <i>ω(4.1)=12.54 s<sup>−1</sup></i>. Estimate <i>v<sub>p</sub></i> and <i>v<sub>g</sub></i> at <i>k=4.0 m<sup>−1</sup></i>.</p><p><b>Solution.</b> The phase velocity is</p><span class=\"fl-display\">v_p=\\frac{12.00}{4.0}\\ \\mathrm{m\\,s^{-1}}=3.00\\ \\mathrm{m\\,s^{-1}}</span><p>A centered finite difference estimates</p><span class=\"fl-display\">v_g\\approx \\frac{12.54-11.50}{4.1-3.9}\\ \\mathrm{m\\,s^{-1}}=5.20\\ \\mathrm{m\\,s^{-1}}</span><p>The large difference says the relation is strongly curved or changing rapidly in this neighborhood. A smaller spacing would test convergence of the derivative estimate.</p>",
    "heading": "Worked Example 16 - Slopes from tabulated dispersion data",
    "kind": "example"
   },
   {
    "body": "<p>Suppose <i>N</i> maxima are counted during a measured interval <i>Δ t</i>. A natural beat estimate is <i>f<sub>b</sub>=N/Δ t</i>, but endpoint conventions matter: counting peaks rather than intervals can introduce one-cycle ambiguity. A better procedure times the interval between the first and last of many labeled maxima. If there are <i>N</i> maxima from first to last, there are <i>N-1</i> beat intervals, so</p><span class=\"fl-display\">f_b=\\frac{N-1}{t_N-t_1}</span><p>Longer records reduce fractional timing uncertainty but make source drift more important. Repeating trials reveals scatter. Recording the waveform allows a fit to the envelope or a frequency-spectrum estimate. Agreement between direct counting and spectral difference is a useful cross-check.</p><p>Room reflections can create spatial nodes and antinodes even when frequencies match. Moving the microphone may then change strength for reasons unrelated to temporal beats. To distinguish the effects, keep position fixed while studying time modulation, then scan position with equal frequencies to map standing interference. This isolates variables and prevents one type of interference from being mistaken for another.</p><p>The ear's response is nonlinear and frequency dependent. Perceived loudness does not scale directly with acoustic intensity, so a careful report distinguishes predicted physical intensity from subjective sensation. At high beat rates, the listener may hear roughness or separate pitches rather than count individual pulses. That perceptual transition does not invalidate the wave calculation; it changes the biological detector's interpretation.</p>",
    "heading": "Extension 6 - An uncertainty-aware beat experiment",
    "major": true
   },
   {
    "body": "<p>When given an unfamiliar two-frequency waveform, first factor or identify its fast and slow phases. If only ordinary frequencies are given, stay in hertz until angular phase is needed. If a question states \"amplitude beats at,\" inspect whether it means a signed mathematical factor or positive peak recurrence. Draw two or three relative-phasor positions to settle the interpretation.</p><p>For a modulation spectrum, identify whether the signal is a sum or a product. A sum of two tones has two spectral lines and a beat in a square-law detector. A product of message and carrier creates translated sum-and-difference components. Adding a carrier to that product gives conventional AM. This distinction prevents the common claim that every visible envelope automatically implies a physical carrier line at the mean frequency; two equal tones at <i>f<sub>1</sub></i> and <i>f<sub>2</sub></i> have spectral lines only at those frequencies, even though the time-domain pattern resembles a carrier at their mean.</p><p>For a packet, write <i>ω(k)</i> before calculating speeds. Phase velocity is a ratio at one point; group velocity is a slope. If the problem gives two nearby measured pairs, use a finite difference. If it gives a formula, differentiate. If the packet is broad or the medium is absorptive, state that the group-velocity interpretation may be approximate. Finally, test the nondispersive limit: a relation proportional to <i>k</i> must give equal phase and group velocities.</p>",
    "heading": "Extension 7 - A transfer checklist for unfamiliar problems",
    "major": true
   },
   {
    "body": "<p><b>Case A: equal frequencies, unequal phase.</b> Let <i>y=Acosω t+Acos(ω t+φ)</i>. Factoring gives</p><span class=\"fl-display\">y=2A\\cos \\left(\\frac{\\phi }2\\right)\\cos \\left(\\omega  t+\\frac{\\phi }2\\right)</span><p>The resultant is one sinusoid with fixed amplitude. There are no temporal beats because relative phase does not drift. Changing <i>φ</i> changes the fixed amplitude, and <i>φ=π</i> cancels it. This case separates ordinary interference from beats: interference needs phase relation; beats need a phase relation that changes in time.</p><p><b>Case B: unequal frequencies, one tiny amplitude.</b> Let <i>A<sub>2</sub>/A<sub>1</sub>=ε&lt;&lt;1</i>. The intensity is approximately</p><span class=\"fl-display\">I\\approx  CA_1^2[1+2\\varepsilon\\cos (\\Delta\\omega  t)]</span><p>after dropping <i>ε<sup>2</sup></i>. The fractional modulation is about <i>2ε</i>, so it becomes hard to observe as the weaker source fades. Yet its frequency remains exactly the difference. Visibility concerns contrast, not beat rate.</p><p><b>Case C: frequencies far apart.</b> The algebraic identity remains exact even if <i>f<sub>1</sub></i> and <i>f<sub>2</sub></i> are not close. However, calling the mean factor a \"carrier\" with a \"slow envelope\" loses usefulness when the scales are comparable. A listener may resolve two pitches instead of beats, and a detector might not average the rapid structure as assumed. Exact mathematics and useful physical interpretation are distinct claims.</p><p><b>Case D: suppressed-carrier double sideband.</b> The waveform <i>s=m(t)cosω<sub>c</sub>t</i> has translated sidebands but no added carrier term. For a zero-mean sinusoidal message it is simply the sum of two equal-frequency-offset cosines. An elementary envelope detector cannot generally recover the sign of <i>m(t)</i>; coherent detection supplies the missing reference. This case connects beat algebra to communications architecture.</p><p><b>Case E: standing modulation in a nondispersive medium.</b> If two nearby components obey <i>ω=ck</i>, then</p><span class=\"fl-display\">\\frac{\\Delta\\omega }{\\Delta k}=c,\\quad \\frac{\\bar\\omega}{\\bar k}=c</span><p>Envelope and crests move together. The internal phase pattern does not slip through the envelope, and a packet retains its form. This is the clean limit against which dispersive behavior should be compared.</p><p><b>Case F: a negative group velocity from a graph.</b> A local negative slope of <i>ω(k)</i> makes <i>v<sub>g</sub>&lt;0</i>. Mathematically, the envelope peak moves toward decreasing <i>x</i> even if the chosen component has positive phase velocity. In periodic media this may describe backward-wave behavior; in strongly absorbing media it may instead reflect reshaping. One must inspect the physical model, energy flux, bandwidth, and loss before attaching a causal story to the sign.</p>",
    "heading": "Extension 8 - Guided comparison cases",
    "major": true
   },
   {
    "body": "<p>Beat problems provide several powerful automatic checks. A frequency difference must have frequency units. A beat period must be its reciprocal. Maximum intensity cannot be smaller than minimum intensity. Visibility must lie between zero and one. When <i>A<sub>1</sub>=A<sub>2</sub></i>, the minimum must vanish; when <i>A<sub>2</sub>=0</i>, maximum and minimum must coincide.</p><p>AM problems have equally strong limits. At <i>m=0</i>, both sidebands vanish and the envelope is constant. At <i>m=1</i>, the ideal envelope just reaches zero. Sideband offsets must equal message frequencies, not carrier frequency. Increasing message bandwidth while fixing the carrier broadens the occupied band but does not move its center. Power ratios square amplitude ratios.</p><p>For dispersion, <i>ω/k</i> and <i>dω/dk</i> must both have speed units. If <i>ω=ck</i>, both must reduce to <i>c</i>. Adding a constant <i>ω<sub>0</sub></i> to a dispersion relation changes phase velocity but not group velocity because a constant shifts temporal phase without changing the slope. Multiplying the entire relation by a constant scales both rates in a consistent way.</p>",
    "heading": "Extension 9 - Dimensional and limiting checks",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A guide supports <i>ω<sup>2</sup>=ω<sub>c</sub><sup>2</sup>+c<sup>2</sup>k<sup>2</sup></i> for <i>ω&gt;ω<sub>c</sub></i>. Derive <i>v<sub>p</sub>v<sub>g</sub></i>.</p><p><b>Solution.</b> The phase velocity is <i>v<sub>p</sub>=ω/k</i>. Differentiate the squared relation:</p><span class=\"fl-display\">2\\omega \\frac{d\\omega }{dk}=2c^2k</span><p>so <i>v<sub>g</sub>=c<sup>2</sup>k/ω</i>. Their product is</p><span class=\"fl-display\">v_pv_g=\\frac{\\omega }k\\frac{c^2k}{\\omega }=c^2</span><p>Above cutoff, <i>v<sub>p</sub>&gt;c</i> and <i>v<sub>g</sub>&lt;c</i>. The product check makes arithmetic errors easy to find.</p>",
    "heading": "Worked Example 17 - A cutoff-like relation",
    "kind": "example"
   },
   {
    "body": "<p>Learn this chapter in representations, not as isolated formulas. For beats, move among a time graph, a pair of rotating phasors, and two spectral lines. For AM, move among an envelope graph, a product expression, and a carrier-plus-sidebands spectrum. For packets, move among a localized shape, a distribution in <i>k</i>, and a dispersion graph. Each representation makes one inference easy and hides another.</p><p>When reviewing an error, classify it. A <b>unit error</b> confuses <i>f</i> and <i>ω</i>. A <b>measurement error</b> confuses amplitude with intensity. A <b>representation error</b> treats a product as though it were a sum. A <b>regime error</b> applies narrow-band group velocity to a strongly distorted pulse. Naming the error type makes the repair transferable.</p><p>Finally, explain answers in sentences. \"The beat rate is five hertz because relative phase gains five cycles per second\" is stronger than a bare subtraction. \"The lower sideband is at <i>f<sub>c</sub>-f<sub>m</sub></i> because multiplication translates the message spectrum\" is stronger than a memorized label. \"The packet travels at the dispersion-curve slope because neighboring phases remain aligned along that trajectory\" turns a derivative into physical understanding.</p>",
    "heading": "Extension 10 - Learning strategy",
    "major": true
   },
   {
    "body": "<p>Try to answer the following sequence without notes. Why do equal-frequency sources produce fixed interference while unequal-frequency sources produce beats? Derive the cosine sum identity and point to the mean and difference phases. Explain why the positive beat maxima recur at the full difference frequency even though the signed envelope contains half the angular-frequency difference. State what prevents complete cancellation for unequal amplitudes. Describe one experimental condition besides frequency proximity that controls beat contrast.</p><p>Next, start from <i>[1+mcosω<sub>m</sub>t]cosω<sub>c</sub>t</i> and produce the three spectral terms. Identify which terms contain the changing message, calculate their amplitude ratios, and say what happens when a receiver admits the carrier but rejects both sidebands. Explain how a message with maximum frequency <i>B</i> leads to an ideal conventional AM bandwidth <i>2B</i>, and why a single-sideband system can reduce that bandwidth without discarding the baseband information.</p><p>Finally, write two nearby traveling waves and factor their sum. Point to the carrier phase and envelope phase. Derive <i>Δω/Δ k</i>, then take the limit that produces <i>dω/dk</i>. On a dispersion graph, show phase velocity as an origin-to-point slope and group velocity as a tangent slope. Give a nondispersive example in which they agree and a dispersive example in which they differ. Explain why localization demands spectral width and why a phase velocity above <i>c</i> does not by itself carry a superluminal signal.</p><p>If any answer relies on \"because that is the formula,\" return to the phase evolution, detector model, or dispersion graph. Mastery means being able to rebuild the formulas from those three ideas.</p><p>A final self-test is dimensional. Convert one beat example entirely into angular frequency and back to hertz. Recompute one AM example from its spectrum and from its envelope extrema. Estimate one group velocity both from a derivative and from two nearby tabulated points. When both representations agree, vary a parameter and predict the limit before calculating. This deliberate redundancy is not wasted effort: it exposes hidden assumptions, catches factors of <i>2π</i>, and builds the ability to transfer the chapter's reasoning to unfamiliar acoustic, optical, mechanical, or electronic waves.</p>",
    "heading": "Extension 11 - One-page oral exam",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 34,
  "groups": [
   {
    "body": "<p><b>Misconception 1: The beat frequency is the average frequency.</b> The average determines the rapid carrier-like oscillation. The difference determines the rate of recurring strength maxima.</p><p><b>Misconception 2: The envelope cosine's half-difference is the heard beat rate.</b> The signed envelope changes sign. Its magnitude and the intensity repeat twice per signed-envelope cycle, giving <i>|f<sub>1</sub>-f<sub>2</sub>|</i>.</p><p><b>Misconception 3: Energies from two waves always add.</b> Linear superposition applies to amplitudes. Squaring the sum creates a cross term that can reinforce or cancel.</p><p><b>Misconception 4: Unequal amplitudes can still cancel completely.</b> At opposition the remaining amplitude is <i>|A<sub>1</sub>-A<sub>2</sub>|</i>. Zero requires equality.</p><p><b>Misconception 5: Any two nearby sources must produce visible beats.</b> Stable coherence, overlap, compatible polarization, adequate detector bandwidth, and sufficient amplitude balance are required.</p><p><b>Misconception 6: AM transmits only at the named carrier frequency.</b> Modulation creates sidebands. A carrier-only receiver would discard the changing message.</p><p><b>Misconception 7: Sidebands are accidental distortion.</b> For intentional amplitude modulation, sidebands are the exact frequency-domain representation of the information-bearing envelope.</p><p><b>Misconception 8: Double sidebands imply two independent copies of arbitrary information.</b> For a real baseband signal they are constrained by conjugate symmetry. Single-sideband methods exploit this relationship with a compatible receiver.</p><p><b>Misconception 9: Phase velocity is always the signal speed.</b> A monochromatic phase pattern is not localized. A slow envelope generally moves at group velocity in the regime studied here.</p><p><b>Misconception 10: Group velocity always equals energy or front velocity.</b> It usually does for narrow, weakly distorted packets, but strong absorption or reshaping requires a more careful causal analysis.</p><p><b>Misconception 11: If</b> <i>v<sub>p</sub>&gt;c</i><b>, relativity is violated.</b> An infinite phase pattern carries no new identifiable event at its crest. Causal information is constrained separately.</p><p><b>Misconception 12: A localized pulse can contain exactly one frequency.</b> Localization requires a band. Narrow frequency content means broad temporal or spatial extent.</p>",
    "heading": "Misconceptions and diagnostic repairs"
   },
   {
    "body": "<ul><li>Linear wave variables add before an intensity-like detector squares or averages them.</li><li>Two equal sinusoids can be rewritten as a rapid mean-frequency oscillation multiplied by a slow difference-frequency envelope.</li><li>The observed beat rate in hertz is <i>|f<sub>1</sub>-f<sub>2</sub>|</i>, not the average and not half the difference.</li><li>Initial relative phase shifts the beat pattern in time without changing its recurrence rate.</li><li>Unequal amplitudes produce incomplete minima; their intensity is <i>A<sub>1</sub><sup>2</sup>+A<sub>2</sub><sup>2</sup>+2A<sub>1</sub>A<sub>2</sub>cosΔΦ</i>.</li><li>Phasors give a geometric account of alternating alignment and opposition.</li><li>Intentional amplitude modulation multiplies a carrier by a slowly varying message factor.</li><li>Single-tone AM contains a carrier plus upper and lower sidebands.</li><li>A general message generates a band around the carrier, so information demands bandwidth.</li><li>For conventional double-sideband AM, a baseband limit <i>B</i> produces total idealized bandwidth <i>2B</i>.</li><li>A traveling sinusoid has phase velocity <i>ω/k</i>.</li><li>The envelope made by two nearby traveling waves moves at <i>Δω/Δ k</i>.</li><li>In the narrow-band limit, group velocity is <i>dω/dk</i>.</li><li>Linear dispersion gives equal phase and group velocities; nonlinear dispersion makes them differ and can spread packets.</li><li>A localized packet requires many wave numbers and is reconstructed by Fourier superposition.</li><li>Phase, group, energy, and front velocities must be distinguished when dispersion or absorption is strong.</li><li>A quantum plane wave has definite momentum but uniform probability density; localization requires a momentum superposition.</li><li>For a relativistic free-particle packet, <i>v<sub>g</sub>=dω/dk=c<sup>2</sup>p/E</i>, equal to the classical particle velocity.</li><li>The three-dimensional scalar wave equation uses the Laplacian and admits plane waves with <i>ω<sup>2</sup>=c<sup>2</sup>|</i> <b><i>k</i></b> <i>|<sup>2</sup></i>.</li><li>A relativistic massive scalar wave equation reproduces the free-particle energy-momentum dispersion relation and remains linear.</li><li>Coupled equal pendulums have in-phase and out-of-phase normal modes with slightly different frequencies.</li><li>Alternating energy between pendulums is the beat pattern formed by superposing those steady normal modes.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<p>Frequency conversion:</p><span class=\"fl-display\">\\omega =2\\pi f,\\quad  k=\\frac{2\\pi}{\\lambda }</span><p>Sum-to-product identity:</p><span class=\"fl-display\">\\cos \\alpha +\\cos \\beta =2\\cos \\left(\\frac{\\alpha +\\beta }2\\right)\\cos \\left(\\frac{\\alpha -\\beta }2\\right)</span><p>Beat variables:</p><span class=\"fl-display\">\\bar\\omega=\\frac{\\omega _1+\\omega _2}2,\\quad  f_{\\mathrm{beat}}=|f_1-f_2|,\\quad  T_{\\mathrm{beat}}=\\frac1{f_{\\mathrm{beat}}}</span><p>Two-wave intensity:</p><span class=\"fl-display\">I=C[A_1^2+A_2^2+2A_1A_2\\cos (\\Delta\\omega  t+\\Delta\\phi _0)]</span><p>Extremes and visibility:</p><span class=\"fl-display\">I_{\\max}=C(A_1+A_2)^2,\\quad  I_{\\min}=C(A_1-A_2)^2</span><span class=\"fl-display\">\\mathcal V=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}=\\frac{2A_1A_2}{A_1^2+A_2^2}</span><p>Single-tone amplitude modulation:</p><span class=\"fl-display\">s=A_c(1+m\\cos \\omega _mt)\\cos \\omega _ct</span><p>Sideband expansion:</p><span class=\"fl-display\">s=A_c\\cos \\omega _ct+\\frac{mA_c}2\\cos [(\\omega _c+\\omega _m)t]+\\frac{mA_c}2\\cos [(\\omega _c-\\omega _m)t]</span><p>Conventional AM bandwidth:</p><span class=\"fl-display\">\\mathrm{BW}=2B</span><p>Traveling-wave phase velocity:</p><span class=\"fl-display\">v_p=\\frac{\\omega }k</span><p>Two-component envelope and group velocities:</p><span class=\"fl-display\">v_{\\mathrm{env}}=\\frac{\\Delta\\omega }{\\Delta k},\\quad  v_g=\\frac{d\\omega }{dk}</span><p>Optical group velocity:</p><span class=\"fl-display\">v_g=\\frac c{n+\\omega \\frac{dn}{d\\omega }}</span><p>Quantum phase relations and relativistic dispersion:</p><span class=\"fl-display\">E=\\hbar \\omega ,\\quad  p=\\hbar  k,\\quad  E^2=p^2c^2+m^2c^4</span><span class=\"fl-display\">v_g=\\frac{d\\omega }{dk}=\\frac{c^2p}E=v</span><p>Three-dimensional scalar wave equation:</p><span class=\"fl-display\">\\nabla^2u=\\frac1{c^2}\\frac{\\partial ^2u}{\\partial  t^2},\\quad \\omega ^2=c^2|\\mathbf k|^2</span><p>Coupled-mode transfer scale:</p><span class=\"fl-display\">t_{\\mathrm{transfer}}=\\frac\\pi{|\\omega _+-\\omega _-|}=\\frac1{2|f_+-f_-|}</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Amplitude:</b> Maximum magnitude of a sinusoidal wave variable before squaring into an intensity measure.</p><p><b>Amplitude modulation:</b> Encoding in which a carrier's amplitude varies with a message.</p><p><b>Analytic signal:</b> Complex representation whose real part is a physical sinusoid and whose magnitude conveniently gives an envelope.</p><p><b>Bandwidth:</b> Frequency interval occupied or admitted by a signal or system.</p><p><b>Beat:</b> Periodic change in resultant strength caused by interference of different frequencies.</p><p><b>Carrier:</b> Rapid oscillation used to translate information to a chosen frequency band.</p><p><b>Coherence:</b> Stability of relative phase sufficient for an interference cross term to persist.</p><p><b>Dispersion:</b> Dependence of propagation behavior on frequency or wave number.</p><p><b>Envelope:</b> Slowly varying boundary or amplitude factor multiplying faster oscillations.</p><p><b>Fourier component:</b> Sinusoidal or exponential contribution at a particular frequency or wave number.</p><p><b>Frequency:</b> Number of cycles per second, measured in hertz.</p><p><b>Group velocity:</b> Local slope <i>dω/dk</i>, often the speed of a narrow packet envelope.</p><p><b>Heterodyne measurement:</b> Mixing with a reference to produce a convenient sum or difference frequency.</p><p><b>Intensity:</b> Energy-flow measure commonly proportional to time-averaged squared amplitude.</p><p><b>Modulation index:</b> Fractional depth <i>m</i> in the elementary AM expression.</p><p><b>Normal mode:</b> Pattern in which every coordinate oscillates at one common frequency with fixed amplitude ratios.</p><p><b>Probability amplitude:</b> Complex quantum quantity whose absolute square produces a probability density.</p><p><b>Overmodulation:</b> The case <i>m&gt;1</i>, for which an elementary AM envelope crosses zero and simple detection distorts.</p><p><b>Phase velocity:</b> Speed <i>ω/k</i> of a fixed phase in a monochromatic component.</p><p><b>Phasor:</b> Rotating complex vector representing sinusoidal amplitude and phase.</p><p><b>Sideband:</b> Frequency component offset from a carrier by a modulation frequency.</p><p><b>Superposition:</b> Linear rule that solutions add to form another solution.</p><p><b>Wave number:</b> Spatial angular frequency <i>k=2π/λ</i>.</p><p><b>Wave packet:</b> Localized disturbance assembled from a range of wave numbers.</p><p><b>Wave vector:</b> Vector <b><i>k</i></b> normal to constant-phase planes, with magnitude <i>2π/λ</i>.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
