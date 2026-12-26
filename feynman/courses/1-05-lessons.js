Feynman.add('1-05', 'lessons', [
 {
  "id": "1",
  "title": "Motion: turning \"where?\" and \"when?\" into data",
  "page": 6,
  "groups": [
   {
    "body": "<p>Motion can be discussed philosophically without producing a numerical law. Galileo's decisive change was to arrange an event, record distances at identified times, and search for a quantitative pattern. In the inclined-plane experiment, the slope slowed the motion enough that a pulse or another crude clock could mark nearly equal time intervals. A helper marked the ball's location at successive beats; distances from the release point could then be measured.</p><p>For equal elapsed-time units <i>1,2,3,4,..</i>, the measured displacements followed the pattern</p><span class=\"fl-display\">1,4,9,16,\\ldots</span><p>so the compact law is</p><span class=\"fl-display\">D\\propto t^2</span><p>This claim is richer than \"the ball gets faster.\" It specifies exactly how position changes with elapsed time. If the ball starts from rest and acceleration is approximately constant, modern notation writes</p><span class=\"fl-display\">D(t)=\\frac12at^2</span><p>The inclined plane does not remove gravity; it reduces the component that accelerates the ball along the track. Rolling details introduce corrections, but the experiment's methodological lesson survives: identify variables, measure them, and test a proposed relation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-05T-07-22.webp\" alt=\"t=0 · 0 · t=1 · 1 · t=2 · 4 · t=3 · 9 · t=4 · 16 Equal time marks reveal a square-law distance pattern\"></button><figcaption>Equal clock beats mark a rolling ball whose displacement from release grows in the square-number pattern.</figcaption></figure>",
    "heading": "From argument to measurement",
    "major": true
   },
   {
    "body": "<p>If total displacement at times <i>t=0,1,2,3,4</i> is proportional to <i>0,1,4,9,16</i>, then the increments during successive one-unit intervals are</p><span class=\"fl-display\">1-0=1,\\quad4-1=3,\\quad9-4=5,\\quad16-9=7</span><p>The odd-number sequence <i>1,3,5,7,..</i> increases uniformly. This is a discrete signature of constant acceleration. Confusing total displacement with the distance covered in the latest interval is a common source of error.</p>",
    "heading": "Distance in each interval versus total displacement",
    "major": true
   },
   {
    "body": "<p>A ball released from rest travels <i>0.80 m</i> in <i>2.0 s</i>, and its motion is modeled by <span class=\"fl-inline\">D=\\tfrac12at^2</span>. Then</p><span class=\"fl-display\">a=\\frac{2D}{t^2}=\\frac{2(0.80\\,\\mathrm m)}{(2.0\\,\\mathrm s)^2}=0.40\\,\\mathrm{m\\,s^{-2}}</span><p>At <i>t=5.0 s</i>, the predicted displacement is</p><span class=\"fl-display\">D=\\frac12(0.40)(5.0)^2\\,\\mathrm m=5.0\\,\\mathrm m</span><p>The extrapolation is justified only while the same acceleration model remains adequate.</p>",
    "heading": "Worked example 1: infer acceleration from an inclined-plane datum",
    "kind": "example"
   },
   {
    "body": "<p>Suppose measurements are <i>(t,D)=(1,0.30),(2,1.18),(3,2.72),(4,4.77)</i> in SI units. Compute <i>D/t<sup>2</sup></i>:</p><span class=\"fl-display\">0.300,\\quad0.295,\\quad0.302,\\quad0.298\\,\\mathrm{m\\,s^{-2}}</span><p>The ratio is nearly constant, so <i>D≈ kt<sup>2</sup></i> with <i>k≈0.299 m s<sup>−2</sup></i>. For motion from rest, <i>a=2k≈0.598 m s<sup>−2</sup></i>. Scatter in the ratio represents measurement variation or small model imperfections, not a reason to demand exact integer squares from real data.</p>",
    "heading": "Worked example 2: diagnose a square-law data set",
    "kind": "example"
   },
   {
    "body": "<p>A ball's displacement after <span class=\"fl-inline\">1\\,\\mathrm s</span> is <span class=\"fl-inline\">0.20\\,\\mathrm m</span>. If <span class=\"fl-inline\">D\\propto t^2</span>, find its displacements at <span class=\"fl-inline\">2</span> and <span class=\"fl-inline\">3\\,\\mathrm s</span>. How far does it travel during the third second alone?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p>The displacement law is <span class=\"fl-inline\">D(t)=(0.20\\,\\mathrm{m/s^2})t^2</span>. Squaring the time factors gives</p><span class=\"fl-display\">D(2\\,\\mathrm s)=0.80\\,\\mathrm m,\\qquad D(3\\,\\mathrm s)=1.80\\,\\mathrm m.</span><p>The motion is in one direction, so the distance during the third second is <span class=\"fl-inline\">1.80-0.80=1.00\\,\\mathrm m</span>. Measuring both time and position lets us distinguish cumulative displacement from the distance in a single interval.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Time: an operational quantity built from regularity",
  "page": 8,
  "groups": [
   {
    "body": "<p>A dictionary definition of time tends to circle through words such as duration and period. Physics does not escape this circle by finding a more elegant synonym. It specifies procedures for comparing durations.</p><p>A clock uses a process that repeats with sufficient regularity: an oscillating pendulum, a vibrating quartz crystal, a transition frequency in an atom, or another stable phenomenon. Counting cycles assigns a numerical duration. This is an <b>operational definition</b>: meaning is tied to repeatable measurement operations.</p><p>That does not prove that a chosen clock is perfectly uniform. Instead, different candidates are compared. A solar day can be compared with an hourglass; the hourglass can be compared with a pendulum; several pendulums can be compared with atomic oscillators. Agreement among physically different processes increases confidence because the same hidden disturbance is less likely to affect all of them identically.</p>",
    "heading": "Definition by procedure",
    "major": true
   },
   {
    "body": "<p>\"Day\" can mean daylight, a civil calendar interval, or one cycle of Earth's rotation relative to a chosen astronomical reference. Daylight plainly changes with season and latitude, so it is not the repeatable unit needed here. Even sunrise-to-sunrise can vary because Earth's orbit, axial tilt, and the definition of sunrise matter. The lecture's noon-to-noon comparison isolates a more stable rotational cycle than human impressions such as \"this day felt long.\"</p><p>An hourglass comparison illustrates mutual testing. If the number of glass turnings between successive chosen solar markers changes, possibilities include irregular sand flow, a variable astronomical interval, inconsistent event definitions, or observational error. One cannot identify the culprit from one comparison alone. A network of clocks and astronomical observations is stronger.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-05T-09-13.webp\" alt=\"Sun cycle Pendulum Atomic transition · A time standard gains confidence through reproducible comparison\"></button><figcaption>Independent periodic processes are compared through cycle counts, revealing drift without assuming any one clock is perfect.</figcaption></figure>",
    "heading": "What counts as a day?",
    "major": true
   },
   {
    "body": "<p>Nature supplies regularities, but humans choose the unit. We could label a duration in pendulum swings, heartbeats, or fractions of a day. A shared standard makes results communicable. The numerical label is conventional; the repeatable relation among phenomena is empirical.</p><p>The source imagines an all-powerful agent who speeds the sand by day and slows it by night. No finite comparison can logically rule out every coordinated manipulation. Science instead seeks economical descriptions that survive many independent tests. \"These clocks agree within stated uncertainty\" is a testable claim. \"An undetectable influence changes every process in exactly the same way\" produces no contrasting observation and adds no predictive content.</p>",
    "heading": "Conventional units and physical regularities",
    "major": true
   },
   {
    "body": "<p>During an interval of <span class=\"fl-inline\">24.000\\,\\mathrm h</span> on a reference clock, a test clock records <span class=\"fl-inline\">24.012\\,\\mathrm h</span>. Does it run fast or slow, and how much time would it gain or lose over a week at this rate?</p><p><b>Solution.</b> Subtract the two elapsed times. Divide the excess by the reference interval so the rate comparison is independent of the units.</p><span class=\"fl-display\">\\epsilon=\\frac{24.012-24.000}{24.000}=5.0\\times10^{-4}</span><p>The sign is positive. The clock gains <span class=\"fl-inline\">0.012\\,\\mathrm h</span> per reference day. Multiplying by <span class=\"fl-inline\">3600\\,\\mathrm{s/h}</span> gives <span class=\"fl-inline\">43.2\\,\\mathrm s</span> per day. With a stable rate the weekly gain is</p><span class=\"fl-display\">7(43.2\\,\\mathrm s)=302.4\\,\\mathrm s=5.04\\,\\mathrm{min}</span><p>As a check, multiplying the fractional error directly by seven days in seconds gives <span class=\"fl-inline\">0.00050(604800)=302.4\\,\\mathrm s</span>. Changing temperature or other conditions could invalidate the extrapolation.</p>",
    "heading": "Worked example 3: compare two clocks and estimate drift",
    "kind": "example"
   },
   {
    "body": "<p>Three clocks agree for a week, and a fourth drifts. What is established?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p><b>Answer:</b> The fourth differs from the common rate of the other three. Agreement does not logically prove perfect uniformity, but diverse clocks agreeing provides stronger operational evidence than trusting one device.</p><p><b>Misconception - time is whatever a particular clock says.</b> A device is a realization of a time scale, not an unquestionable authority. Calibration, comparison, and uncertainty remain essential.</p>"
   },
   {
    "heading": "Self-check · Resetting a fast clock",
    "kind": "check",
    "body": "<p>A clock with the rate error above starts <span class=\"fl-inline\">90\\,\\mathrm s</span> behind the reference. When will their displays first agree if neither is adjusted? Has the rate discrepancy disappeared at that instant?</p>",
    "answer": "<p>The signed display difference after <span class=\"fl-inline\">t</span> reference seconds is <span class=\"fl-inline\">-90\\,\\mathrm s+0.00050t</span>. Set this equal to zero.</p><span class=\"fl-display\">t=\\frac{90\\,\\mathrm s}{0.00050}=180000\\,\\mathrm s=50\\,\\mathrm h</span><p>The displays agree once because the faster clock has made up its initial offset. One hour later it is already <span class=\"fl-inline\">0.00050(3600)=1.8\\,\\mathrm s</span> ahead. A rate comparison needs two readings separated in time.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Short times: faster clocks and calibrated inference",
  "page": 10,
  "groups": [
   {
    "body": "<p>Once a long interval is reproducible, smaller intervals can be produced by counting a faster periodic process. For small-amplitude swings, a pendulum is approximately isochronous: its period changes little with amplitude. A mechanism that counts and sustains its oscillations becomes a clock.</p><p>If a pendulum completes <i>3600</i> periods per hour and there are <i>24</i> hours per day, one period is one second. A day contains</p><span class=\"fl-display\">24\\times3600\\,\\mathrm s=86\\,400\\,\\mathrm s</span><p>which is close to <i>10<sup>5</sup></i> seconds. Each step transfers calibration from a slower standard to a faster one.</p>",
    "heading": "Subdividing a day",
    "major": true
   },
   {
    "body": "<p>Mechanical pendulums cannot oscillate arbitrarily fast. Electrical oscillators can. An oscilloscope turns rapid voltage variation into a visible graph, allowing the cycles of a fast oscillator to be counted during one cycle of a slower reference.</p><p>If oscillator B makes exactly ten cycles while oscillator A makes one, then</p><span class=\"fl-display\">T_B=\\frac{T_A}{10},\\qquad f_B=10f_A</span><p>A sequence of such comparisons forms a <b>calibration chain</b>. The unknown fast process need not be compared directly with a day; it can be linked through intermediate frequencies whose ratios are measurable.</p>",
    "heading": "Period, frequency, and calibration chains",
    "major": true
   },
   {
    "body": "<p>A calibrated oscillator has frequency <span class=\"fl-inline\">f_0=1.000\\,\\mathrm{kHz}</span>. Four successive oscillators each run 100 times faster than the preceding one. Find the final frequency and period.</p><p><b>Solution.</b> Each comparison multiplies frequency by 100 and divides period by 100. Starting at <span class=\"fl-inline\">10^3\\,\\mathrm{Hz}</span>, the exponents go <span class=\"fl-inline\">3,5,7,9,11</span> over the four steps.</p><span class=\"fl-display\">f_4=(100)^4 f_0=10^8(10^3\\,\\mathrm{Hz})=10^{11}\\,\\mathrm{Hz}</span><p>The duration of one cycle is the reciprocal of cycles per second.</p><span class=\"fl-display\">T_4=\\frac1{f_4}=1.0\\times10^{-11}\\,\\mathrm s</span><p>That is <span class=\"fl-inline\">10\\,\\mathrm{ps}</span>. Multiplying this period by <span class=\"fl-inline\">100^4</span> recovers the <span class=\"fl-inline\">1\\,\\mathrm{ms}</span> period of the first oscillator. Each step needs a measured frequency ratio for the calibration to be reliable.</p>",
    "heading": "Worked example 4: descend a frequency chain",
    "kind": "example"
   },
   {
    "body": "<p>Very short lifetimes can be inferred from how far a moving object travels before changing or decaying. If the laboratory-frame speed is <i>v</i> and the mean flight distance is <i>L</i>, then</p><span class=\"fl-display\">t_{\\mathrm{lab}}=\\frac Lv</span><p>The lecture applies this idea to the neutral pion: microscopic tracks and a speed near that of light imply a lifetime around <i>10<sup>−16</sup> s</i>. This procedure is operationally different from counting a clock's cycles, yet the two belong to one time concept because they agree in regimes where both can be tested.</p><p>For particles moving close to <i>c</i>, special relativity adds an important qualification. The distance-over-speed calculation gives elapsed time in the laboratory frame. The particle's proper lifetime is</p><span class=\"fl-display\">\\tau=\\frac{t_{\\mathrm{lab}}}\\gamma,\\qquad \\gamma=\\frac1{\\sqrt{1-v^2/c^2}}</span><p>This does not invalidate the method; it requires the frame to be stated.</p>",
    "heading": "A different route: convert distance into time",
    "major": true
   },
   {
    "body": "<p>A sample of particles of one species all move at <span class=\"fl-inline\">0.80c</span> and travel an average of <span class=\"fl-inline\">2.4\\times10^{-7}\\,\\mathrm m</span> before decaying. Infer the mean lifetime in the laboratory and in the particle rest frame.</p><p><b>Solution.</b> The distances and speed refer to the laboratory. Since the speed is common and constant, the mean distance divided by that speed gives the mean laboratory time.</p><span class=\"fl-display\">t_{\\mathrm{lab}}=\\frac{2.4\\times10^{-7}}{0.80(2.998\\times10^8)}\\,\\mathrm s\\approx1.00\\times10^{-15}\\,\\mathrm s</span><p>The moving particle accumulates less proper time than the laboratory clock interval. Compute the dilation factor from the speed ratio.</p><span class=\"fl-display\">\\gamma=\\frac1{\\sqrt{1-0.80^2}}\\approx1.667</span><p>Use <span class=\"fl-inline\">t_{\\rm lab}=\\gamma\\tau</span> and solve for the rest-frame mean lifetime.</p><span class=\"fl-display\">\\tau\\approx\\frac{1.00\\times10^{-15}}{1.667}\\,\\mathrm s\\approx6.0\\times10^{-16}\\,\\mathrm s</span><p>The invariant-interval check gives <span class=\"fl-inline\">\\tau/t_{\\rm lab}=\\sqrt{1-0.80^2}=0.60</span>. Both the order of magnitude and the direction of the correction agree.</p>",
    "heading": "Worked example 5: infer a short lifetime",
    "kind": "example"
   },
   {
    "body": "<p>The lecture describes electrical-oscillator comparison chains reaching periods of order <i>10<sup>−12</sup> s</i>, an extraordinary laboratory scale for its era. It also notes that early lasers oscillated faster, although their periods had not yet been calibrated through that comparison chain. Still shorter intervals need not be read from a clock face: they can be inferred from decay distances, resonance widths, and other calibrated observables.</p><p>Nuclear and particle processes can have characteristic times around <i>10<sup>−24</sup> s</i>, comparable to the time light needs to cross a nuclear distance:</p><span class=\"fl-display\">\\frac{10^{-15}\\,\\mathrm m}{3.0\\times10^8\\,\\mathrm{m\\,s^{-1}}}\\approx3.3\\times10^{-24}\\,\\mathrm s</span><p>Modern laser and particle techniques probe intervals far shorter than the electronic-oscillator limits described in the 1960s lecture. Nevertheless, \"the Planck time is the smallest possible time\" is not an established experimental result. The Planck time is a theoretically constructed scale, approximately <i>5.39×10<sup>−44</sup> s</i>, where quantum-gravity effects may become important. Whether time has a discrete minimum remains open.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-05T-13-22.webp\" alt=\"10^-18 s · cosmic · 10^-9 s · human · 10^0 s · second · 10^9 s · atomic · 10^18 s · nuclear · Physics connects clocks across many orders of magnitude\"></button><figcaption>A logarithmic ladder links days, seconds, electronic periods, particle lifetimes, and a clearly labeled theoretical Planck scale.</figcaption></figure>",
    "heading": "How short can a measured time be?",
    "major": true
   },
   {
    "body": "<p>Why is <i>L/v</i> a measurement of time rather than merely a calculation?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p><b>Answer:</b> <i>L</i> and <i>v</i> are measured, and the relation between distance, speed, and elapsed time has been independently tested. The result is an inferred time within a stated model and frame.</p><p><b>Misconception - indirect means less real.</b> Direct perception is not the criterion for reality. An indirect result is strong when its calibration, assumptions, uncertainty, and cross-checks are strong.</p>"
   },
   {
    "heading": "Self-check · Compare the mean tracks at two speeds",
    "kind": "check",
    "body": "<p>A second beam of the same species travels at <span class=\"fl-inline\">0.60c</span>. If the rest lifetime is unchanged, how long is its mean track? Does the distance scale in direct proportion to speed?</p>",
    "answer": "<p>Use <span class=\"fl-inline\">L=\\beta\\gamma c\\tau</span>. At <span class=\"fl-inline\">0.60c</span> the factor <span class=\"fl-inline\">\\beta\\gamma</span> is <span class=\"fl-inline\">0.60/0.80=3/4</span>. At <span class=\"fl-inline\">0.80c</span> it was <span class=\"fl-inline\">0.80/0.60=4/3</span>.</p><span class=\"fl-display\">L_2=\\frac{3/4}{4/3}(2.4\\times10^{-7}\\,\\mathrm m)=1.35\\times10^{-7}\\,\\mathrm m</span><p>This is about <span class=\"fl-inline\">1.4\\times10^{-7}\\,\\mathrm m</span> at two significant figures. The slower beam travels less far both because its speed is lower and because its mean lifetime in the laboratory is shorter.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Long times: natural records and radioactive clocks",
  "page": 13,
  "groups": [
   {
    "body": "<p>Long intervals can be measured by counting days and years, provided a continuous record exists. Nature sometimes supplies its own counters. Annual tree growth may produce rings; seasonal deposition can produce layered sediments or ice. These are not automatically perfect calendars. Investigators must establish that a layer is annual, recognize missing or duplicated layers, and cross-date overlapping records.</p><p>Some long-time methods are periodic: they count repeated cycles. Radioactive dating uses a different regularity. A large population of unstable nuclei loses the same <b>fraction</b>, on average, during equal time intervals. Individual decays are unpredictable, but the population follows a highly reproducible statistical law.</p>",
    "heading": "Counting cycles and reading accumulated records",
    "major": true
   },
   {
    "body": "<p>Let <i>N<sub>0</sub></i> be the initial number of radioactive parent nuclei and <i>T<sub>1/2</sub></i> the half-life. After time <i>t</i>, the expected number remaining is</p><span class=\"fl-display\">N(t)=N_0\\left(\\frac12\\right)^{t/T_{1/2}}</span><p>Equivalently,</p><span class=\"fl-display\">N(t)=N_0e^{-\\lambda t},\\qquad\\lambda=\\frac{\\ln 2}{T_{1/2}}</span><p>Activity <i>R</i>, the decay rate, is proportional to the number of parent nuclei:</p><span class=\"fl-display\">R=\\lambda N</span><p>Therefore the same fractional law applies to activity. After one half-life, one-half remains; after two, one-quarter; after three, one-eighth. A common error is to subtract the same amount each interval. Radioactive decay is exponential, not linear.</p>",
    "heading": "Half-life and exponential decay",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A closed sample retains <span class=\"fl-inline\">12.5\\%</span> of its initial parent isotope. Its half-life is <span class=\"fl-inline\">1.20\\times10^6\\,\\mathrm{yr}</span>. Find its age.</p><p><b>Solution.</b> Each half-life halves the remaining parent population. Convert the percentage to a fraction before counting halvings.</p><span class=\"fl-display\">0.125=\\frac18=\\left(\\frac12\\right)^3</span><p>The exponent tells us that three half-lives have elapsed. Multiply that count by the duration of one half-life.</p><span class=\"fl-display\">t=3T_{1/2}=3.60\\times10^6\\,\\mathrm{yr}</span><p>For a fraction <span class=\"fl-inline\">f</span> that is harder to recognize, solve <span class=\"fl-inline\">f=2^{-t/T_{1/2}}</span> by taking logarithms. The result <span class=\"fl-inline\">t=T_{1/2}\\ln(1/f)/\\ln 2</span> gives the same positive age here.</p>",
    "heading": "Worked example 6: age from a remaining fraction",
    "kind": "example"
   },
   {
    "body": "<p>If the measured ratio is <i>N/N<sub>0</sub>=0.30</i>, then</p><span class=\"fl-display\">t=T_{1/2}\\frac{\\ln(N/N_0)}{\\ln(1/2)}</span><p>For <i>T<sub>1/2</sub>=5730 yr</i>,</p><span class=\"fl-display\">t=(5730\\,\\mathrm{yr})\\frac{\\ln(0.30)}{\\ln(0.5)}\\approx9.95\\times10^3\\,\\mathrm{yr}</span><p>The number is a model age. Its uncertainty also depends on measurement precision and whether the assumed initial ratio is justified.</p>",
    "heading": "Worked example 7: age requiring logarithms",
    "kind": "example"
   },
   {
    "body": "<p>Cosmic-ray reactions continually create carbon-14 in the atmosphere. Through carbon dioxide, photosynthesis, and food webs, living organisms exchange carbon with the environment. Once an organism dies, that exchange largely stops, and its carbon-14 content decreases by radioactive decay. Comparing the sample's carbon-14 fraction with a reference can therefore estimate time since biological carbon exchange ceased.</p><p>The lecture uses a rounded half-life of about <i>5000 yr</i> and suggests dating to roughly <i>100 000 yr</i>. Modern context is more precise:</p><ul><li>the physical half-life is about <i>5730 yr</i>;</li><li>conventional reported radiocarbon ages historically use the Libby half-life of <i>5568 yr</i> and are converted through calibration conventions;</li><li>atmospheric carbon-14 has not been constant, so tree rings and other archives calibrate calendar ages;</li><li>contamination, reservoir effects, isotope fractionation, and exchange after formation can bias results;</li><li>practical limits are commonly around <i>50 000</i> to <i>60 000 yr</i>, although favorable cases and specialized procedures can differ.</li></ul><p>The simple formula teaches the clock. Reliable dating also requires sample chemistry, context, controls, and a calibration curve.</p>",
    "heading": "Radiocarbon dating",
    "major": true
   },
   {
    "body": "<p>An uncontaminated sample eight half-lives old retains</p><span class=\"fl-display\">f_{\\mathrm{old}}=2^{-8}=0.00390625</span><p>of modern carbon-14 activity. Suppose <i>1.0%</i> of the carbon is replaced by modern contamination. The measured fraction is approximately</p><span class=\"fl-display\">f_{\\mathrm{meas}}=0.99(0.00390625)+0.01(1)\\approx0.013867</span><p>If contamination is ignored, the apparent number of half-lives is</p><span class=\"fl-display\">n=-\\log_2(0.013867)\\approx6.17</span><p>not <i>8</i>. The apparent age would be too young by about</p><span class=\"fl-display\">(8-6.17)(5730\\,\\mathrm{yr})\\approx10\\,500\\,\\mathrm{yr}</span>",
    "heading": "Worked example 8: why small contamination matters for an old sample",
    "kind": "example"
   },
   {
    "body": "<p>For longer times, isotopes with much longer half-lives are needed. Uranium-238 has a half-life near <i>4.47×10<sup>9</sup> yr</i>, while uranium-235 has a half-life near <i>7.04×10<sup>8</sup> yr</i>. They decay through chains to stable lead isotopes. In a mineral that behaved as a closed system, parent and daughter isotope ratios constrain the time since the mineral formed or last reset.</p><p>The lecture's simplified picture imagines uranium and lead initially separated by chemistry, then counts radiogenic lead. Real geochronology handles possible initial lead, loss or gain, multiple isotopic systems, and uncertainties. Concordant clocks and meteorite ages support an Earth age of approximately <i>4.54×10<sup>9</sup> yr</i>.</p>",
    "heading": "Uranium-lead dating and geological time",
    "major": true
   },
   {
    "body": "<p>Assume a mineral began with <i>N<sub>0</sub></i> parent nuclei and no daughter atoms of the measured radiogenic isotope. If the present daughter-to-parent ratio is <i>D/P=3</i>, then conservation gives <i>N<sub>0</sub>=P+D=4P</i>. Thus</p><span class=\"fl-display\">\\frac P{N_0}=\\frac14=\\left(\\frac12\\right)^2</span><p>so two half-lives have elapsed. With <i>T<sub>1/2</sub>=7.04×10<sup>8</sup> yr</i>,</p><span class=\"fl-display\">t=1.408\\times10^9\\,\\mathrm{yr}</span><p>This answer fails if daughter atoms were initially present or if the mineral exchanged parent or daughter isotopes with its surroundings. Those are scientific assumptions to test, not footnotes to ignore.</p>",
    "heading": "Worked example 9: idealized parent-daughter clock",
    "kind": "example"
   },
   {
    "body": "<p>Agreement between radiometric ages of meteorites and the oldest solar-system materials supports a common formation epoch around <i>4.6×10<sup>9</sup> yr</i>. The lecture's estimate for the age of the universe, roughly <i>10</i> to <i>12</i> billion years, reflected evidence available at the time. Modern cosmological data place the age near <i>13.8×10<sup>9</sup> yr</i>.</p><p>Asking \"what occurred before the beginning?\" is not settled by grammar. In some cosmological models, time extends earlier; in others, the classical concept of time loses applicability near the early-universe boundary. Chapter 5's methodological point is durable: a time claim becomes physical when a model connects it to possible evidence.</p>",
    "heading": "Earth, meteorites, and the age of the universe",
    "major": true
   },
   {
    "body": "<p>Two closed samples retain the same fraction of their initial parent isotope. Sample B's isotope has ten times the half-life of sample A's. Which inferred age is larger? Check your answer for a remaining fraction of <span class=\"fl-inline\">1/8</span>.</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p>Write the remaining fraction as <span class=\"fl-inline\">f=2^{-t/T}</span> with half-life <span class=\"fl-inline\">T</span>. Solving for time gives</p><span class=\"fl-display\">t=T\\log_2(1/f).</span><p>For <span class=\"fl-inline\">f=1/8</span> both ages are three half-lives. Since <span class=\"fl-inline\">T_B=10T_A</span>, sample B is ten times as old. This comparison assumes a known initial fraction and no gain or loss of parent atoms other than decay. Real dating also needs an uncertainty estimate.</p>"
   },
   {
    "kind": "check",
    "heading": "What if some parent atoms escaped?",
    "body": "<p>A sample lost some undecayed parent atoms after it formed. If its original parent count is known, how does using the remaining fraction alone affect the estimated age?</p>",
    "answer": "<p>The inferred age is too large. The calculation attributes every missing parent atom to decay. For example, if half the parents still present escaped in one event, the measured fraction would be reduced by an extra factor of two and the inferred age would increase by one half-life.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Units and standards of time",
  "page": 17,
  "groups": [
   {
    "body": "<p>A unit allows measurements from different people and places to be compared. A pulse varies with physiology. Two well-made clocks agree much better, but choosing \"whose clock\" by authority would be fragile. The lecture's story of a town seeking a common noon-while each owner wants everyone else to follow that owner's clock-captures this coordination problem. A standard should be accessible in principle, reproducible, stable, and accompanied by a method of realization.</p><p>Earth's rotation provided a shared astronomical clock. Historically, the second was treated as <i>1/86 400</i> of a mean solar day. Increasingly precise clocks revealed that Earth rotation itself varies. Atmospheric and oceanic motion, exchange with Earth's interior, tides, and other effects change the length of day; tidal interaction produces long-term slowing. The discovery did not mean clocks had \"broken.\" It showed that the astronomical reference was not perfectly uniform.</p>",
    "heading": "A standard solves coordination, not metaphysics",
    "major": true
   },
   {
    "body": "<p>Since 1967, atomic physics has supplied the defining reference. In the current SI, the second is defined by fixing the unperturbed ground-state hyperfine transition frequency of caesium-133 at exactly</p><span class=\"fl-display\">\\Delta\\nu_{\\mathrm{Cs}}=9\\,192\\,631\\,770\\,\\mathrm{Hz}</span><p>Thus one second corresponds to <i>9 192 631 770</i> periods of that specified radiation under the definition's conditions.</p><p>This is a <b>definition</b>, not a claim that every laboratory apparatus automatically produces a perfect second. Real atomic clocks must control magnetic fields, motion, temperature-related shifts, collisions, electronics, and relativistic effects. Metrology institutes compare realizations and report uncertainties.</p><p>Optical atomic clocks use much higher-frequency transitions and have surpassed caesium-fountain realizations in performance. The international metrology community is actively preparing for a possible future redefinition of the second, but the caesium definition remains current.</p><p>Historically, the lecture describes a newly improved hydrogen atomic clock and anticipates an imminent atomic definition of the second. The forecast was correct even though the adopted definition ultimately used the caesium-133 transition rather than making that hydrogen device the defining standard.</p>",
    "heading": "The current SI second",
    "major": true
   },
   {
    "body": "<p>These words should not be merged:</p><ul><li><b>Accuracy</b> concerns agreement with the accepted reference value.</li><li><b>Precision</b> concerns the spread of repeated readings.</li><li><b>Stability</b> concerns how a clock's rate changes over time.</li><li><b>Synchronization</b> concerns whether separated clocks assign the same reading to coordinated events under a stated convention.</li></ul><p>A clock may be precise but inaccurate, producing tightly clustered readings with a fixed bias. It may be accurate on average but unstable. Two excellent clocks may be unsynchronized even though each keeps an excellent rate.</p>",
    "heading": "Accuracy, precision, stability, and synchronization",
    "major": true
   },
   {
    "body": "<p>A clock’s frequency is consistently high by a fraction <span class=\"fl-inline\">2.0\\times10^{-12}</span>. If synchronized at the start of a year lasting about <span class=\"fl-inline\">3.156\\times10^7\\,\\mathrm s</span>, how far ahead will its display be at the end?</p><p><b>Solution.</b> An oscillator at <span class=\"fl-inline\">(1+\\epsilon)f_0</span> generates <span class=\"fl-inline\">\\epsilon f_0 t</span> extra cycles in reference time <span class=\"fl-inline\">t</span>. The display divides the count by the nominal <span class=\"fl-inline\">f_0</span>. The timing difference is therefore <span class=\"fl-inline\">\\epsilon t</span>.</p><span class=\"fl-display\">\\Delta t=(2.0\\times10^{-12})(3.156\\times10^7\\,\\mathrm s)\\approx6.31\\times10^{-5}\\,\\mathrm s</span><p>Since one microsecond is <span class=\"fl-inline\">10^{-6}\\,\\mathrm s</span>, this is a gain of about <span class=\"fl-inline\">63\\,\\mu\\mathrm s</span>. A negative frequency error of the same magnitude would produce a lag. Random fluctuations with zero mean would require a different accumulation model.</p>",
    "heading": "Worked example 10: accumulate a fractional clock error",
    "kind": "example"
   },
   {
    "body": "<p>Atomic time provides uniform seconds, while civil time remains connected to Earth's rotation. Coordinated Universal Time has historically used leap seconds to keep that connection within an agreed tolerance. This is a policy for linking two time scales, not a change in the SI second. Because Earth rotation is irregular, the dates of any required adjustments cannot be extrapolated indefinitely from a simple fixed formula.</p><p>The lecture predicted that atomic clocks would replace the astronomical definition of the second. That prediction was fulfilled. Its deeper lesson is that a better standard can reveal variation in the phenomenon once used as the standard.</p>",
    "heading": "Civil time and rotating Earth",
    "major": true
   },
   {
    "body": "<p>If a new optical clock disagrees with Earth rotation, why is it not enough to say that the optical clock is wrong?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Multiple independently built atomic and optical clocks can be compared and modeled. Their mutual agreement, plus known geophysical mechanisms for rotation variability, supports interpreting the difference as real variation in Earth's rotation.</p><p><b>Misconception - defining the second with caesium makes the atom a tiny mechanical clock.</b> The standard refers to a quantum transition frequency. Practical clocks interrogate ensembles of atoms or ions with carefully controlled electromagnetic fields.</p>"
   },
   {
    "body": "<p>The same story repeats for length. The metre was intended to be tied to Earth's size: one ten-millionth of the distance from equator to pole along a meridian. In terms of an ideal spherical Earth radius <i>R<sub>⊕</sub></i>, this is approximately</p><span class=\"fl-display\">1\\,\\mathrm m\\approx\\frac{\\pi R_\\oplus}{2\\times10^7}</span><p>A metal prototype later provided a more practical reference. In 1960, the metre was redefined as <i>1 650 763.73</i> vacuum wavelengths of a specified orange-red transition of krypton-86. This is the spectral-wavelength standard current when the lecture was prepared. Since 1983, and in the current SI wording, the metre is defined by fixing</p><span class=\"fl-display\">c=299\\,792\\,458\\,\\mathrm{m\\,s^{-1}}</span><p>with the second already defined. Equivalently, one metre is the distance light travels in vacuum during</p><span class=\"fl-display\">\\frac1{299\\,792\\,458}\\,\\mathrm s</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-05T-19-17.webp\" alt=\"R · shadow angles · plus surface separation · geometry · gives Earth&#x27;s radius\"></button><figcaption>Earth's quarter-meridian motivates the historical metre, contrasted with the modern light-and-time definition.</figcaption></figure><p>The transition from Earth to artifact to wavelength to a defining constant demonstrates a general design principle: standards evolve when science can realize a quantity more reproducibly and universally.</p>",
    "heading": "Bridge: the historical metre and the logic of standards"
   },
   {
    "heading": "Self-check · Use two clocks for a one-way range",
    "kind": "check",
    "body": "<p>A transmitter is on reference time. The receiving clock has gained <span class=\"fl-inline\">63\\,\\mu\\mathrm s</span> since synchronization. If a light signal’s one-way travel time is inferred by subtracting the transmitted timestamp from the receiver’s reading, how large is the range error? Take <span class=\"fl-inline\">c=3.0\\times10^8\\,\\mathrm{m/s}</span>.</p>",
    "answer": "<p>The receiver’s late numerical timestamp overestimates the travel time by its full positive offset.</p><span class=\"fl-display\">\\Delta d=c\\,\\Delta t=(3.0\\times10^8)(63\\times10^{-6})\\,\\mathrm m=18.9\\,\\mathrm{km}</span><p>There is no factor of two in this one-way measurement. A round-trip echo timed on one clock instead cancels a constant offset between that clock’s start and finish readings.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Large distances: geometry, signals, and calibrated ladders",
  "page": 20,
  "groups": [
   {
    "body": "<p>For a tabletop length, a ruler can be laid alongside the object and units counted. That method becomes impractical across a canyon, to a satellite, or between planets. Physics then extends the concept of distance with other operations. The extension is legitimate when indirect and direct methods agree wherever both can be used.</p><p>Indirect distance is always model-dependent to some degree. Triangulation assumes a geometry; radar assumes signal propagation and clock calibration; brightness methods assume a source luminosity and account for absorption; cosmological distances use a model of expanding spacetime. \"Model-dependent\" does not mean arbitrary. It means the assumptions must be named and tested.</p>",
    "heading": "Direct comparison has a limited reach",
    "major": true
   },
   {
    "body": "<p>Take two observing points separated by a known baseline <i>b</i>. Measure the direction to the target from each end. The baseline and two angles determine the triangle. In a symmetric setup with equal base angles <i>α</i>, the perpendicular height <i>h</i> is</p><span class=\"fl-display\">h=\\frac b2\\tan\\alpha</span><p>For a very remote object with a small parallax angle <i>θ</i> in radians, the approximate form is</p><span class=\"fl-display\">d\\approx\\frac b\\theta</span><p>The source uses triangulation to illustrate a satellite altitude near <i>5×10<sup>5</sup> m</i> and the Moon's distance near <i>4×10<sup>8</sup> m</i>. Modern lunar distance is not one fixed number because the orbit is elliptical; a commonly quoted mean center-to-center distance is about <i>3.844×10<sup>8</sup> m</i>.</p>",
    "heading": "Triangulation on Earth and nearby space",
    "major": true
   },
   {
    "body": "<p>Two stations on level ground are <span class=\"fl-inline\">20.0\\,\\mathrm{km}</span> apart. Each measures an elevation angle of <span class=\"fl-inline\">68.0^\\circ</span> to an object above the midpoint. Find its height in a flat-ground model.</p><p><b>Solution.</b> Drop a perpendicular from the object. The equal angles divide the baseline into two equal horizontal legs of <span class=\"fl-inline\">10.0\\,\\mathrm{km}</span>. In either right triangle <span class=\"fl-inline\">\\tan\\alpha</span> is the height divided by that leg.</p><span class=\"fl-display\">h=\\frac{20.0\\,\\mathrm{km}}2\\tan68.0^\\circ\\approx24.8\\,\\mathrm{km}</span><p>Using the full baseline as the adjacent side would double the inferred height. For unequal angles solve for both horizontal legs. For precision work also account for curvature, refraction, station altitudes and whether the observations were simultaneous.</p>",
    "heading": "Worked example 11: symmetric triangulation",
    "kind": "example"
   },
   {
    "body": "<p>Orbital observations determine relative sizes of planetary orbits. One accurate absolute distance then sets the entire scale. Historically, a close approach of the asteroid Eros allowed triangulation. Radar later measured distances to Venus and other bodies by timing a transmitted pulse and its echo.</p><p>Because the pulse covers the distance twice,</p><span class=\"fl-display\">d=\\frac{c\\Delta t}2</span><p>For a real radar measurement, one also models motion during the signal's travel, atmospheric and plasma delays, reflection geometry, and relativistic timing corrections.</p>",
    "heading": "Scaling the solar system",
    "major": true
   },
   {
    "body": "<p>A radar echo returns <span class=\"fl-inline\">300.0\\,\\mathrm s</span> after transmission. Estimate the range to the reflecting point. Neglect relative motion, instrumental delay and propagation corrections.</p><p><b>Solution.</b> The signal traverses the range twice. With timing at the sending station, <span class=\"fl-inline\">ct=2d</span>, giving</p><span class=\"fl-display\">d=\\frac{(299\\,792\\,458\\,\\mathrm{m\\,s^{-1}})(300.0\\,\\mathrm s)}2\\approx4.497\\times10^{10}\\,\\mathrm m</span><p>The one-way time is <span class=\"fl-inline\">150.0\\,\\mathrm s</span>. As a unit check the range is roughly <span class=\"fl-inline\">0.301\\,\\mathrm{au}</span> using <span class=\"fl-inline\">1\\,\\mathrm{au}=149\\,597\\,870\\,700\\,\\mathrm m</span> exactly. This fixed unit differs from the changing physical separation of Earth and the Sun.</p>",
    "heading": "Worked example 12: radar range to a planet",
    "kind": "example"
   },
   {
    "body": "<p>Earth's orbit supplies a baseline vastly larger than the diameter of Earth. A nearby star appears to shift against more distant background objects as Earth moves from one side of its orbit to the other. The <b>annual parallax</b> <i>p</i> is conventionally half the total angular shift, corresponding to a baseline of one astronomical unit.</p><p>The parsec is defined so that</p><span class=\"fl-display\">d(\\mathrm{pc})=\\frac1{p(\\mathrm{arcsec})}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-05T-22-14.webp\" alt=\"known baseline b · target · small angle p\"></button><figcaption>Earth's opposite orbital positions reveal a nearby star's half-angle parallax against a distant background.</figcaption></figure>",
    "heading": "Stellar parallax",
    "major": true
   },
   {
    "body": "<p>A star has an annual parallax of <span class=\"fl-inline\">p=0.0500</span> arcsecond with standard uncertainty <span class=\"fl-inline\">0.0010</span> arcsecond. Estimate its distance and the uncertainty in the inferred distance.</p><p><b>Solution.</b> Use the half-angle parallax in arcseconds in the parsec relation.</p><span class=\"fl-display\">d=\\frac1{0.0500}\\,\\mathrm{pc}=20.0\\,\\mathrm{pc}</span><p>Each parsec is about <span class=\"fl-inline\">3.26</span> light-years, giving</p><span class=\"fl-display\">d\\approx65.2\\,\\mathrm{ly}</span><p>For <span class=\"fl-inline\">d=1/p</span>, differentiation gives <span class=\"fl-inline\">dd/dp=-1/p^2</span> when these units are understood. A larger measured parallax means a smaller distance. For the magnitudes of small uncertainties,</p><span class=\"fl-display\">\\frac{\\Delta d}d\\approx\\frac{\\Delta p}p=0.020</span><p>Two percent of <span class=\"fl-inline\">20.0\\,\\mathrm{pc}</span> is <span class=\"fl-inline\">0.4\\,\\mathrm{pc}</span>. Direct inversion of <span class=\"fl-inline\">0.0490</span> and <span class=\"fl-inline\">0.0510</span> arcsecond gives about <span class=\"fl-inline\">20.41</span> and <span class=\"fl-inline\">19.61\\,\\mathrm{pc}</span>, consistent with the approximation. The inverse becomes strongly asymmetric for larger fractional parallax errors.</p>",
    "heading": "Worked example 13: distance from parallax",
    "kind": "example"
   },
   {
    "body": "<p>If a source emits luminosity <i>L</i> isotropically, the same power spreads across a sphere of area <i>4π d<sup>2</sup></i>. The observed flux is</p><span class=\"fl-display\">F=\\frac L{4\\pi d^2}</span><p>and therefore</p><span class=\"fl-display\">d=\\sqrt{\\frac L{4\\pi F}}</span><p>The lecture describes estimating a star's intrinsic brightness from color and comparing it with apparent brightness. This is historically called <b>spectroscopic parallax</b>, although it is not geometric parallax. Modern stellar classification uses spectra, temperature, luminosity class, models, and calibrated populations. Interstellar dust can dim and redden light, so color alone is not enough.</p>",
    "heading": "Brightness as a distance indicator",
    "major": true
   },
   {
    "body": "<p>A calibrated star has luminosity <span class=\"fl-inline\">L=3.0\\times10^{28}\\,\\mathrm W</span> and measured flux <span class=\"fl-inline\">F=2.4\\times10^{-12}\\,\\mathrm{W/m^2}</span>. Find the implied distance assuming isotropic emission and negligible attenuation.</p><p><b>Solution.</b> The measured power per area is <span class=\"fl-inline\">F=L/(4\\pi d^2)</span>. Thus <span class=\"fl-inline\">L/(4\\pi F)</span> has units of square meters. Take the positive square root.</p><span class=\"fl-display\">d=\\sqrt{\\frac{3.0\\times10^{28}}{4\\pi(2.4\\times10^{-12})}}\\,\\mathrm m\\approx3.15\\times10^{19}\\,\\mathrm m</span><p>Convert by dividing by the length of one parsec, retaining the unrounded distance through the calculation.</p><span class=\"fl-display\">d\\approx\\frac{3.15\\times10^{19}}{3.086\\times10^{16}}\\,\\mathrm{pc}\\approx1.02\\times10^3\\,\\mathrm{pc}</span><p>The result is roughly a kiloparsec. If dust transmits only one quarter of the light, a model that neglects that attenuation infers a distance too large by <span class=\"fl-inline\">1/\\sqrt{1/4}=2</span>. The star could then be half as far away as the uncorrected result suggests.</p>",
    "heading": "Worked example 14: infer distance from luminosity and flux",
    "kind": "example"
   },
   {
    "body": "<p>Globular clusters offer an important cross-check: stars that appear as a coherent cluster should yield consistent distances within the cluster's physical depth. The sky distribution and distances of globular clusters historically showed that the Sun is not at the Milky Way's center. The source quotes a galactic-center scale around <i>10<sup>20</sup> m</i>; the modern Sun-to-center distance is roughly <i>8 kpc</i>, about <i>2.5×10<sup>20</sup> m</i>.</p><p>For other galaxies, the lecture proposes assuming a physical diameter like that of the Milky Way and using angular size. If a small angular diameter <i>θ</i> in radians corresponds to true diameter <i>D</i>, then</p><span class=\"fl-display\">d\\approx\\frac D\\theta</span><p>The geometry is sound, but \"galaxies are all the same size\" is not. Galaxies span a broad range of sizes and structures. Angular-size estimates require a calibrated class or other information.</p><p>As a historical illustration, the lecture applies this assumption to a spiral galaxy placed at about <i>30</i> million light-years, or <i>3×10<sup>23</sup> m</i>. The numerical example demonstrates angular-size geometry; it should not be read as validating a universal galaxy diameter.</p><p>Modern astronomy uses an overlapping <b>distance ladder</b>:</p><ul><li>1 radar and laser ranging establish solar-system geometry;</li><li>2 geometric parallax calibrates nearby stellar distances;</li><li>3 calibrated stellar relations and standard candles extend farther;</li><li>4 supernovae, galaxy relations, gravitational lenses, and other methods reach larger scales;</li><li>5 redshift interpreted in a cosmological model connects distance, lookback time, and expansion.</li></ul><p>No rung should float unsupported. Overlap between rungs transfers calibration and exposes systematic error. The Gaia mission has transformed stellar parallax measurements. At cosmological distances, \"distance\" itself can mean luminosity distance, angular-diameter distance, comoving distance, or light-travel distance; these coincide nearby but differ in an expanding universe.</p><p>The lecture's 1960 example 3C 295, placed at a distance of order <i>5×10<sup>25</sup> m</i>, and its description as near the \"limit of the universe\" are historically informative but not current limits. Modern telescopes observe galaxies whose light was emitted only a few hundred million years after the Big Bang. The observable universe has a present comoving radius of roughly <i>4.4×10<sup>26</sup> m</i>, larger than <i>c</i> times the universe's age because space expanded while the light traveled.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-05T-25-25.webp\" alt=\"10^-15 m · nucleus · 10^-10 m · atom · 10^-6 m · cell · 10^0 m · human · 10^7 m · Earth · 10^16 m · light-year · 10^26 m · galaxies\"></button><figcaption>A logarithmic distance ladder links rulers, Earth baselines, radar, parallax, calibrated luminosity, and cosmological inference.</figcaption></figure>",
    "heading": "Clusters, the Galaxy, and the distance ladder",
    "major": true
   },
   {
    "body": "<p>Why does a second, independent distance method matter even when the first gives many digits?</p>",
    "heading": "Concept check 6",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Extra digits may reflect precision within one model while leaving a shared systematic error untouched. A method based on different physics can test the calibration and assumptions.</p><p><b>Misconception - the inverse-square law alone gives a stellar distance.</b> It gives distance only when intrinsic luminosity is independently known and attenuation, geometry, and measurement uncertainty are handled.</p>"
   },
   {
    "heading": "Self-check · Triangulate without midpoint symmetry",
    "kind": "check",
    "body": "<p>Two stations are still <span class=\"fl-inline\">20.0\\,\\mathrm{km}</span> apart on level ground. A target in their vertical plane lies above a point between them. The elevation angles are now <span class=\"fl-inline\">30^\\circ</span> and <span class=\"fl-inline\">60^\\circ</span>. What height follows? Which station lies nearer the point below the target?</p>",
    "answer": "<p>Both triangles have height <span class=\"fl-inline\">h</span>. Their horizontal legs are <span class=\"fl-inline\">h/\\tan30^\\circ</span> and <span class=\"fl-inline\">h/\\tan60^\\circ</span>. Add the legs to span the baseline.</p><span class=\"fl-display\">h=\\frac{20.0\\,\\mathrm{km}}{\\sqrt3+1/\\sqrt3}=5\\sqrt3\\,\\mathrm{km}\\simeq8.66\\,\\mathrm{km}</span><p>The legs are <span class=\"fl-inline\">15</span> and <span class=\"fl-inline\">5\\,\\mathrm{km}</span> respectively. The station seeing the steeper angle is nearer the point directly below the target.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Short distances: wavelength, scattering, and effective size",
  "page": 25,
  "groups": [
   {
    "body": "<p>A metre can be divided into millimetres, and a millimetre into micrometres. At still smaller scales, scratches on a ruler are no longer practical. Visible light has wavelengths of order <i>4×10<sup>−7</sup></i> to <i>7×10<sup>−7</sup> m</i>, and diffraction prevents a conventional optical system from resolving arbitrary detail far below its wavelength scale.</p><p>For a circular aperture, a useful scale is</p><span class=\"fl-display\">\\delta x\\approx\\frac{0.61\\lambda}{\\mathrm{NA}}</span><p>where <i>NA</i> is numerical aperture. This is not simply a claim that \"objects smaller than the wavelength are invisible.\" Small objects can affect light and be detected; <b>resolving their structure or separating nearby features</b> is the issue. Specialized near-field, fluorescence, and computational methods can beat the ordinary far-field diffraction scale under specific assumptions.</p><p>Electron microscopes use electron waves with much shorter wavelengths than visible light. The source's approximate <i>10<sup>−8</sup></i> <i>m</i> scale reflects early instruments and its virus image example. Modern electron microscopy can resolve atomic-scale structure, although aberrations, specimen damage, contrast, environment, and signal remain limiting factors.</p>",
    "heading": "Subdivision and the limits of visible-light imaging",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A microscope uses <span class=\"fl-inline\">550\\,\\mathrm{nm}</span> light and an objective with numerical aperture <span class=\"fl-inline\">1.40</span>. Can it resolve two point sources <span class=\"fl-inline\">50\\,\\mathrm{nm}</span> apart by the usual Rayleigh criterion?</p><p><b>Solution.</b> A circular aperture spreads light from a point into a diffraction pattern. The conventional resolution estimate uses the separation for which the central maximum of one pattern lies at the first minimum of the other. Insert the wavelength and numerical aperture into <span class=\"fl-inline\">0.61\\lambda/\\mathrm{NA}</span>.</p><span class=\"fl-display\">\\delta x\\approx\\frac{0.61(550\\,\\mathrm{nm})}{1.40}\\approx240\\,\\mathrm{nm}</span><p>The desired separation is about one fifth of this value. The pair can give a detectable light signal while the two points remain unresolved. Increasing magnification alone enlarges the same overlapping patterns.</p>",
    "heading": "Worked example 15: compare diffraction scales",
    "kind": "example"
   },
   {
    "body": "<p>Short-wavelength radiation extends measurement below visible-light scales. A known grating can calibrate wavelength from a diffraction pattern. Conversely, radiation of known wavelength can probe an unknown periodic spacing. For a crystal, Bragg's law is</p><span class=\"fl-display\">2d\\sin\\theta=n\\lambda</span><p>where <i>d</i> is spacing between lattice planes, <i>θ</i> the Bragg angle, and <i>n</i> the diffraction order.</p><p>The measured pattern constrains relative atomic positions. Agreement with chemical structure and other scattering methods provides cross-validation. Typical atomic dimensions are around <i>10<sup>−10</sup> m</i>, not because an atom is a hard billiard ball with one universal radius, but because electron distributions and bond lengths occupy that scale.</p>",
    "heading": "X-ray diffraction and atomic spacing",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> X rays of wavelength <span class=\"fl-inline\">0.154\\,\\mathrm{nm}</span> give a first-order peak at a glancing angle of <span class=\"fl-inline\">22.0^\\circ</span> to the crystal planes. Find the spacing of those planes.</p><p><b>Solution.</b> The wave scattered from the next plane travels an extra <span class=\"fl-inline\">d\\sin\\theta</span> on the way in and again on the way out. Constructive interference requires <span class=\"fl-inline\">2d\\sin\\theta=n\\lambda</span>. Use <span class=\"fl-inline\">n=1</span> for this peak.</p><span class=\"fl-display\">d=\\frac\\lambda{2\\sin\\theta}=\\frac{0.154\\,\\mathrm{nm}}{2\\sin22.0^\\circ}\\approx0.206\\,\\mathrm{nm}</span><p>Since <span class=\"fl-inline\">2\\sin22^\\circ&lt;1</span>, the spacing should exceed one wavelength. If an instrument reports the angle between incident and scattered beams, halve that reading to obtain the Bragg angle used here.</p>",
    "heading": "Worked example 16: lattice spacing from a diffraction peak",
    "kind": "example"
   },
   {
    "body": "<p>Atomic dimensions near <i>10<sup>−10</sup> m</i> are about <i>10<sup>5</sup></i> times larger than a nuclear length of <i>10<sup>−15</sup> m</i>. The atom is not a uniformly filled sphere. Its nuclear mass and positive charge are concentrated in a tiny region surrounded by an extended electron distribution.</p><p>At nuclear scales, \"size\" is often operationally expressed as an interaction cross section <i>σ</i>, an effective area. If it is represented by a circle,</p><span class=\"fl-display\">\\sigma=\\pi r^2,\\qquad r=\\sqrt{\\frac{\\sigma}\\pi}</span><p>In the lecture's simple thin-target picture, a beam with <i>n<sub>1</sub></i> incident particles leaves <i>n<sub>2</sub></i> transmitted. Its illustration considers a <i>1 cm</i>-thick slab containing roughly <i>10<sup>8</sup></i> atomic layers, yet the nuclear profiles cover such a small fraction of the projected area that overlap is initially neglected. If an observed area <i>A</i> contains <i>N</i> nuclei along the path and their effective profiles scarcely overlap, then</p><span class=\"fl-display\">\\frac{n_1-n_2}{n_1}=\\frac{N\\sigma}A</span><p>Solving,</p><span class=\"fl-display\">\\sigma=\\frac AN\\frac{n_1-n_2}{n_1},\\qquad r=\\sqrt{\\frac{A}{\\pi N}\\frac{n_1-n_2}{n_1}}</span><p>This model treats all missing beam particles as relevant interactions and assumes single-hit, thin-target behavior. Real experiments account for detector acceptance, backgrounds, multiple scattering, energy dependence, and the fact that a cross section is an interaction probability expressed as area-not necessarily a literal sharp-edged geometric silhouette.</p><p>The femtometre is</p><span class=\"fl-display\">1\\,\\mathrm{fm}=10^{-15}\\,\\mathrm m</span><p>This unit was historically called the <b>fermi</b>, in honor of Enrico Fermi. The lecture reports inferred nuclear radii of roughly <i>1</i> to <i>6 fm</i>, depending on the nucleus and the operational interaction used.</p><p>Nuclear radii are commonly approximated by</p><span class=\"fl-display\">R\\approx r_0A^{1/3}</span><p>where <i>A</i> is nucleon number and <i>r<sub>0</sub></i> is about <i>1.2 fm</i>. This captures an approximate constant nuclear density; it is not exact for every nucleus.</p>",
    "heading": "Nuclear scales and cross sections",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A thin target of projected area <span class=\"fl-inline\">A=1.00\\times10^{-4}\\,\\mathrm{m^2}</span> contains <span class=\"fl-inline\">N=2.00\\times10^{23}</span> effective nuclei in the beam. Of <span class=\"fl-inline\">n_1=1.00\\times10^6</span> incident particles, <span class=\"fl-inline\">n_2=9.80\\times10^5</span> pass through. Estimate an equivalent nuclear radius.</p><p><b>Solution.</b> Count the missing particles and divide by the incident count.</p><span class=\"fl-display\">f=\\frac{n_1-n_2}{n_1}=0.0200</span><p>For uniform illumination and small loss, the effective areas overlap very little. The fractional coverage is approximately <span class=\"fl-inline\">N\\sigma/A</span>. Solve for the cross section of one nucleus, <span class=\"fl-inline\">\\sigma\\simeq fA/N</span>.</p><span class=\"fl-display\">\\sigma=\\frac{1.00\\times10^{-4}}{2.00\\times10^{23}}(0.0200)=1.00\\times10^{-29}\\ \\mathrm m^2</span><p>Define the equivalent radius by setting a disk’s area <span class=\"fl-inline\">\\pi r^2</span> equal to this cross section.</p><span class=\"fl-display\">r=\\sqrt{\\frac{1.00\\times10^{-29}}{\\pi}}\\approx1.78\\times10^{-15}\\ \\mathrm m=1.78\\ \\mathrm{fm}</span><p>The inferred size describes the interaction measured here. If losses were large, overlapping effective areas and multiple interactions would make the simple coverage estimate unreliable.</p>",
    "heading": "Worked example 17: infer a nuclear radius from beam loss",
    "kind": "example"
   },
   {
    "body": "<p>To probe a spatial scale, a wave must carry sufficiently short wavelength or sufficiently large momentum transfer. Higher resolution therefore usually demands higher energy, which can disturb or transform the target. Measurement is an interaction.</p><p>The uncertainty relation</p><span class=\"fl-display\">\\Delta x\\,\\Delta p\\ge\\frac{\\hbar}{2}</span><p>states a limit on the joint statistical spreads of position and momentum for a quantum state. It is not merely that the ruler is poorly made, nor is it a claim that every single position measurement has the same fixed error. Preparing a state with smaller <i>Δ x</i> requires a broader momentum distribution <i>Δ p</i>.</p>",
    "heading": "Shorter distances and quantum limits",
    "major": true
   },
   {
    "body": "<p>If an electron is localized with <i>Δ x=1.0×10<sup>−10</sup> m</i>, then</p><span class=\"fl-display\">\\Delta p\\ge\\frac{\\hbar}{2\\Delta x}=\\frac{1.055\\times10^{-34}}{2(1.0\\times10^{-10})}\\approx5.3\\times10^{-25}\\ \\mathrm{kg\\,m\\,s^{-1}}</span><p>The calculation gives a lower bound on momentum spread for the prepared state, not a deterministic momentum kick of that exact size.</p><p>No experimentally established \"smallest length\" follows directly from this inequality. The lecture speculates that unresolved nuclear-force physics might require a modified concept of space or measurement. Modern quantum field theory has since explained nuclear interactions far more deeply without establishing discrete space; quantum gravity may still require new concepts at vastly shorter scales, but that remains an open frontier.</p>",
    "heading": "Worked example 18: minimum momentum spread",
    "kind": "example"
   },
   {
    "body": "<p>The lecture writes the time-energy form</p><span class=\"fl-display\">\\Delta t\\ge\\frac{\\hbar}{2\\Delta E}</span><p>Equivalently, its product has the scale <i>Δ t Δ E≳ℏ/2</i>. This relation needs more interpretive care than the position-momentum relation. In ordinary quantum mechanics, time is generally a parameter rather than a universal observable represented by a time operator. Depending on the experiment, <i>Δ t</i> may describe a state's lifetime, the duration over which it changes appreciably, or a pulse's temporal width, while <i>Δ E</i> may be a linewidth or energy bandwidth. For an unstable state one often writes an order-of-magnitude linewidth-lifetime relation <i>Γτ~ℏ</i>; for a short pulse, a narrower duration requires a broader frequency and energy spectrum. Numerical factors depend on how the widths are defined.</p><p>For a duration scale <i>Δ t=1.0×10<sup>−15</sup> s</i>, the displayed relation gives an energy-spread scale</p><span class=\"fl-display\">\\Delta E\\gtrsim\\frac{\\hbar}{2\\Delta t}=5.3\\times10^{-20}\\ \\mathrm J\\approx0.33\\ \\mathrm{eV}</span><p>This is not a claim that every timestamp has that error, and it does not establish a smallest possible time. It relates temporal and energetic descriptions within a specified quantum process.</p>",
    "heading": "Time-energy uncertainty needs a stated context"
   },
   {
    "body": "<p>The lecture closes by warning that time intervals and distances depend on the observer's frame of reference. Special relativity does not say that measurements are arbitrary. It supplies exact transformation rules that relate measurements made by inertial observers.</p><p>For two events separated in one frame by <i>Δ t</i> and <i>Δ x</i>, the spacetime interval</p><span class=\"fl-display\">c^2\\Delta t^2-\\Delta x^2</span><p>is invariant under Lorentz transformations in one spatial dimension, although <i>Δ t</i> and <i>Δ x</i> separately can differ between frames. Later chapters develop this fully. Here the point is methodological: every time or distance result must identify the events, procedure, and reference frame.</p>",
    "heading": "Observer dependence",
    "major": true
   },
   {
    "body": "<p>Does the uncertainty principle imply that ordinary metre sticks cannot be manufactured accurately?</p>",
    "heading": "Concept check 7",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Quantum uncertainty constrains state spreads and becomes important at appropriate scales. Macroscopic length standards can be realized with extraordinarily small relative uncertainty while remaining consistent with quantum mechanics.</p><p><b>Misconception - cross section is always the literal geometric area of a solid nucleus.</b> It is an experimentally defined effective interaction area and may depend on projectile, energy, and reaction channel.</p>"
   },
   {
    "heading": "Self-check · Effective area and beam energy",
    "kind": "check",
    "body": "<p>A thin target gives an interaction probability of <span class=\"fl-inline\">0.002</span> for one beam energy. The cross section at another energy is three times larger. In the dilute limit what happens to the fraction interacting? Did the target particles necessarily change size?</p>",
    "answer": "<p>The interaction probability is approximately the number of target particles per unit area times the cross section, <span class=\"fl-inline\">p\\simeq n_A\\sigma</span>. Therefore</p><span class=\"fl-display\">p_2\\simeq3p_1=0.006=0.6\\%.</span><p>The cross section measures the effectiveness of an interaction at that energy. An energy-dependent interaction can change the probability with no change in geometric size.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 30,
  "groups": [
   {
    "body": "<p>The chapter's examples can be organized as one workflow:</p><ul><li>1 <b>Define the quantity operationally.</b> Identify events, endpoints, frame, and comparison procedure.</li><li>2 <b>Choose a reference.</b> Use a unit or a calibrated standard.</li><li>3 <b>Build an instrument or inference.</b> A pendulum, oscillator, triangle, radar pulse, decay law, diffraction pattern, or scattering experiment connects observations to the desired quantity.</li><li>4 <b>State the model.</b> Examples include constant acceleration, exponential decay, Euclidean triangle geometry, isotropic luminosity, or a thin target.</li><li>5 <b>Calibrate.</b> Link the instrument to standards through comparisons.</li><li>6 <b>Estimate uncertainty.</b> Include random scatter and plausible systematic effects.</li><li>7 <b>Cross-check.</b> Seek overlap with an independent method.</li><li>8 <b>Revise when standards improve.</b> A better clock may reveal Earth's irregular rotation; a better telescope may overturn an old distance limit.</li></ul><p>Quantitative science does not remove interpretation. It disciplines interpretation with procedures that other investigators can inspect and repeat.</p>",
    "heading": "A unified strategy for measurement"
   },
   {
    "heading": "Deeper measurement practice: from a reading to a defensible result",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>An instrument rarely reports the desired physical quantity without interpretation. A measurement is often an <b>inverse</b> <b>problem</b>: observed indications are inputs to a model whose output is the quantity of interest. A useful abstract form is</p><span class=\"fl-display\">y=f(x_1,x_2,\\ldots,x_n)</span><p>where <i>y</i> is the reported result and the <i>x<sub>i</sub></i> include readings, calibration constants, environmental corrections, and reference values. Radar ranging uses <i>y=d</i>, <i>x<sub>1</sub>=Δ t</i>, and the measurement equation <i>d=cΔ t/2</i>. Parallax uses an angle plus a baseline. Radiometric dating uses an isotope ratio, half-life, and an initial-condition model.</p><p>A result is <b>traceable</b> when its calibration can be connected through a documented, unbroken chain of comparisons to stated references, with uncertainty at each link. Traceability does not require every classroom ruler to be compared personally with the BIPM. A manufacturer may calibrate a master, use it to calibrate working standards, and use those to mark rulers. What matters is that the relationship can be audited.</p><p>The unit definition sits at the top of such a logical chain, but it does not erase uncertainty lower in the chain. The value of <i>c</i> in SI is exact, while an echo time, detector delay, atmospheric correction, or station coordinate is not. Exact constants can appear inside uncertain results.</p>",
    "heading": "Measurement equations and traceability"
   },
   {
    "body": "<p>Repeated readings often vary because of counting statistics, finite resolution, release differences, or environmental fluctuations. Averaging can reduce the contribution from independent random effects. A <b>systematic effect</b> shifts results in a structured way: an incorrect ruler scale, a camera viewed obliquely, an unmodeled signal delay, or dust extinction. Repeating an unchanged procedure may reproduce the same bias very precisely.</p><p>For a result <i>y=f(x<sub>1</sub>,x<sub>2</sub>,...)</i>, small independent uncertainties can be estimated by</p><span class=\"fl-display\">u_y^2\\approx\\left(\\frac{\\partial f}{\\partial x_1}u_{x_1}\\right)^2+\\left(\\frac{\\partial f}{\\partial x_2}u_{x_2}\\right)^2+\\cdots</span><p>This root-sum-square form is not a ritual. It comes from a local linear approximation and an independence assumption. Correlated errors need covariance terms. Large nonlinear uncertainties may require direct simulation or a full probability model.</p>",
    "heading": "Random effects, systematic effects, and uncertainty propagation"
   },
   {
    "body": "<p>An echo time is <i>Δ t=2.000000 s</i> with timing standard uncertainty <i>u<sub>t</sub>=4.0 ns</i>. In the simple vacuum model,</p><span class=\"fl-display\">d=\\frac{c\\Delta t}2=2.99792458\\times10^8\\ \\mathrm m</span><p>Because <i>d</i> is linear in <i>Δ t</i>,</p><span class=\"fl-display\">u_d=\\frac c2u_t=\\frac{299\\,792\\,458}{2}(4.0\\times10^{-9})\\approx0.60\\ \\mathrm m</span><p>That <i>0.60 m</i> is only the timing contribution. An unknown cable delay of <i>20 ns</i> would bias the range by about <i>3.0 m</i>, no matter how many identical echoes were averaged. The uncertainty budget must therefore include modeled systematics, not just the scatter of repeated times.</p>",
    "heading": "Worked example 19: uncertainty in radar range",
    "kind": "example"
   },
   {
    "body": "<p>A calculator may display twelve digits even when the experiment supports only three. The reported precision should be compatible with the uncertainty and with the input data. If a range is <i>6.30×10<sup>10</sup> m</i> with uncertainty <i>2.0×10<sup>7</sup> m</i>, writing <i>62 956 416 180 m</i> suggests unjustified resolution. A good report might be</p><span class=\"fl-display\">d=(6.300\\pm0.002)\\times10^{10}\\ \\mathrm m</span><p>provided the uncertainty evaluation supports it.</p><p>Significant figures are a communication convention, not a substitute for an uncertainty budget. Exact counts and defined constants do not limit digits, while measured inputs do. Intermediate calculations should retain guard digits so repeated rounding does not bias the final result. The final line should include units, uncertainty when available, and enough context to say what endpoints, frame, and model the number represents.</p>",
    "heading": "Reporting digits without inventing information"
   },
   {
    "body": "<p>Units expose many algebraic errors. A proposed radar distance <i>c/Δ t</i> has units <i>m s<sup>−2</sup></i>, so it cannot be a length. A cross section must have units of area. An angular parallax must be dimensionless when used in <i>d=b/θ</i>, which is why degrees or arcseconds must be converted consistently unless a paired unit relation such as parsecs and arcseconds is used.</p><p>Limiting cases test meaning. In <i>d=b/θ</i>, an angle approaching zero should imply a very remote target. In <span class=\"fl-inline\">N=N_0(1/2)^{t/T_{1/2}}</span>, <i>t=0</i> should return <i>N<sub>0</sub></i>, while increasing time should never produce a negative population. In <i>F=L/(4π d<sup>2</sup>)</i>, doubling distance should reduce flux. A formula that fails these checks has likely been inverted or applied outside its domain.</p>",
    "heading": "Dimensional analysis and limiting cases"
   },
   {
    "body": "<p>Taking a logarithm of the decay law gives</p><span class=\"fl-display\">\\ln N=\\ln N_0-\\lambda t</span><p>A graph of <i>ln N</i> against <i>t</i> should therefore be a straight line with slope <i>-λ</i>, provided background has been subtracted and one decay component dominates. This uses every data point instead of estimating a half-life from one crossing. Curvature can reveal background, contamination, multiple isotopes, detector drift, or failure of the assumed initial model.</p>",
    "heading": "Linearizing exponential decay"
   },
   {
    "body": "<p>A background-corrected activity data set gives best-fit slope</p><span class=\"fl-display\">m=-0.0347\\ \\mathrm d^{-1}</span><p>on a graph of <i>ln R</i> against time. Thus <i>λ=-m=0.0347 d<sup>−1</sup></i>, and</p><span class=\"fl-display\">T_{1/2}=\\frac{\\ln2}{\\lambda}=\\frac{0.6931}{0.0347}\\approx20.0\\ \\mathrm d</span><p>The intercept estimates <i>ln R<sub>0</sub></i>. A strong residual pattern would warn against reporting the fitted half-life without a revised model.</p>",
    "heading": "Worked example 20: recover a half-life from a fitted slope",
    "kind": "example"
   },
   {
    "body": "<p>When <i>d=b/θ</i>, small independent relative uncertainties obey approximately</p><span class=\"fl-display\">\\left(\\frac{u_d}d\\right)^2\\approx\\left(\\frac{u_b}b\\right)^2+\\left(\\frac{u_\\theta}\\theta\\right)^2</span><p>If the baseline is known much better than the angle, the fractional distance uncertainty is essentially the fractional angular uncertainty. This is why parallax becomes difficult for distant stars: the angle shrinks while instrument noise and systematic angular offsets do not automatically shrink with it.</p>",
    "heading": "Angle uncertainty becomes distance uncertainty"
   },
   {
    "body": "<p>Let <i>p=2.00±0.05 mas</i>, where <i>1 mas=10<sup>−3</sup> arcsec</i>. The nominal distance is</p><span class=\"fl-display\">d=\\frac{1}{0.00200}=500\\ \\mathrm{pc}</span><p>The fractional parallax uncertainty is</p><span class=\"fl-display\">\\frac{0.05}{2.00}=0.025</span><p>so the small-error distance uncertainty is about <i>2.5%</i>, or <i>13 pc</i>. If the same <i>0.05 mas</i> uncertainty applied to a <i>0.10 mas</i> parallax, the fractional uncertainty would be <i>50%</i>, and simple reciprocal error propagation would no longer provide a reliable probability description.</p>",
    "heading": "Worked example 21: the leverage of a small parallax",
    "kind": "example"
   },
   {
    "body": "<p>The lecture's covered-area model assumes a small interaction probability and negligible overlap. For a homogeneous target with number density <i>n</i>, thickness <i>ℓ</i>, and cross section <i>σ</i>, a more general single-process attenuation law is</p><span class=\"fl-display\">I=I_0 e^{-n\\sigma\\ell}</span><p>The lost fraction is</p><span class=\"fl-display\">1-\\frac I{I_0}=1-e^{-n\\sigma\\ell}</span><p>When <i>nσℓ≪1</i>, the approximation <i>e<sup>−x</sup>≈1-x</i> gives</p><span class=\"fl-display\">1-\\frac I{I_0}\\approx n\\sigma\\ell</span><p>which is the thin-target logic in a different notation. For a thick target, simply multiplying area fractions can exceed one and fail physically; the exponential handles the declining surviving beam.</p>",
    "heading": "From the thin-target picture to exponential attenuation"
   },
   {
    "body": "<p>If <i>nσℓ=0.030</i>, the simple approximation predicts <i>3.00%</i> loss. The exponential model gives</p><span class=\"fl-display\">1-e^{-0.030}\\approx0.02955</span><p>or <i>2.955%</i>, a small difference. If <i>nσℓ=1.0</i>, however, the linear approximation predicts <i>100%</i> loss while the exponential gives</p><span class=\"fl-display\">1-e^{-1}\\approx0.632</span><p>or <i>63.2%</i>. Model domain matters as much as algebra.</p>",
    "heading": "Worked example 22: test the thin-target approximation",
    "kind": "example"
   },
   {
    "body": "<p>A relativistic measurement begins by identifying events: for example, pulse emission, reflection, and reception; particle production and decay; or the two endpoints of a moving rod measured simultaneously in a stated frame. \"At the same time\" for separated locations requires a synchronization convention. Einstein synchronization uses light signals and assumes equal one-way light speed in opposite directions within an inertial frame.</p><p>Observers do not disagree because one has a defective ruler. They use different sets of simultaneous events when measuring a moving object's length, and their clocks accumulate different proper times along different paths. Once events and frames are specified, Lorentz transformations predict the relationships. Operational precision therefore reveals the structure of relativity; it does not reduce physics to personal perception.</p>",
    "heading": "Events, frames, and synchronization"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 35,
  "groups": [
   {
    "body": "<ul><li>Galileo's inclined-plane measurements replaced qualitative argument with a relation between measured position and time: <i>D∝ t<sup>2</sup></i>.</li><li>Physics treats time operationally by comparing repeated processes and counting cycles. No candidate clock is trusted without comparison.</li><li>Period and frequency satisfy <i>f=1/T</i>. Calibration chains connect slow standards to rapid oscillations.</li><li>A short lifetime can be inferred from <i>t=L/v</i>; at relativistic speed the frame and Lorentz factor matter.</li><li>Radioactive decay removes the same fraction in equal intervals: <span class=\"fl-inline\">N=N_0(1/2)^{t/T_{1/2}}</span>.</li><li>Radiometric ages depend on isotope measurement plus assumptions about initial conditions, contamination, calibration, and system closure.</li><li>Carbon-14's physical half-life is about <i>5730 yr</i>; Earth is about <i>4.54×10<sup>9</sup> yr</i> old; the universe is about <i>13.8×10<sup>9</sup> yr</i> old.</li><li>The SI second fixes the caesium-133 transition frequency; the SI metre fixes the speed of light in vacuum.</li><li>Earth rotation is a useful astronomical reference but is not perfectly uniform.</li><li>Triangulation, radar, parallax, brightness, and cosmological models extend distance measurement through overlapping calibration.</li><li>Radar requires the round-trip factor <i>1/2</i>; parallax in parsecs satisfies <i>d=1/p</i>; flux from an isotropic source obeys <i>F=L/(4π d<sup>2</sup>)</i>.</li><li>Visible-light resolution is limited by diffraction, while electron waves and X-rays probe smaller scales.</li><li>Crystal diffraction infers atomic spacing; particle attenuation infers an effective nuclear cross section.</li><li>A cross section is an interaction probability represented as area, not always a hard geometric target.</li><li>Relativity makes time and distance frame-dependent but connects frames through precise laws.</li><li>The uncertainty relation limits joint position and momentum spreads; it is not ordinary measurement clumsiness.</li><li>Time-energy uncertainty connects duration or lifetime with energy bandwidth or linewidth in a stated context; it is not a universal stopwatch-error formula.</li><li>Indirect measurement is trustworthy when operations, calibration, assumptions, uncertainties, and independent checks are strong.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">D=\\frac12at^2\\quad\\text{for constant acceleration from rest}</span><span class=\"fl-display\">f=\\frac1T,\\qquad N_{\\mathrm{cycles}}=f\\Delta t</span>",
    "heading": "Motion and oscillation",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">t_{\\mathrm{lab}}=\\frac Lv,\\quad\\gamma=\\frac1{\\sqrt{1-v^2/c^2}},\\quad\\tau=\\frac{t_{\\mathrm{lab}}}{\\gamma}</span>",
    "heading": "Short-time inference",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">N=N_0\\left(\\frac12\\right)^{t/T_{1/2}}=N_0e^{-\\lambda t}</span><span class=\"fl-display\">\\lambda=\\frac{\\ln2}{T_{1/2}},\\qquad t=T_{1/2}\\frac{\\ln(N/N_0)}{\\ln(1/2)}</span>",
    "heading": "Radioactive clocks",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">d_{\\mathrm{radar}}=\\frac{c\\Delta t}2</span><span class=\"fl-display\">d\\approx\\frac b\\theta\\quad(\\theta\\text{ small and in radians})</span><span class=\"fl-display\">d(\\mathrm{pc})=\\frac1{p(\\mathrm{arcsec})}</span><span class=\"fl-display\">F=\\frac L{4\\pi d^2},\\quad d=\\sqrt{\\frac L{4\\pi F}}</span><span class=\"fl-display\">d\\approx\\frac D\\theta\\quad\\text{for small angular diameter}</span>",
    "heading": "Large distances",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\delta x\\approx\\frac{0.61\\lambda}{\\mathrm{NA}}</span><span class=\"fl-display\">2d\\sin\\theta=n\\lambda</span><span class=\"fl-display\">\\sigma=\\pi r^2</span><span class=\"fl-display\">\\sigma=\\frac AN\\frac{n_1-n_2}{n_1}</span><span class=\"fl-display\">\\Delta x\\,\\Delta p\\ge\\frac{\\hbar}{2}</span><span class=\"fl-display\">\\Delta t\\,\\Delta E\\gtrsim\\frac{\\hbar}2\\quad\\text{with context-dependent meanings of }\\Delta t\\text{ and }\\Delta E</span>",
    "heading": "Small distances",
    "major": true
   },
   {
    "body": "<p><b>Accuracy</b> - closeness of a result to an accepted reference value, within a stated evaluation.</p><p><b>Activity</b> - expected number of radioactive decays per unit time; <i>R=λ N</i>.</p><p><b>Angular diameter</b> - the angle subtended by an object's apparent width.</p><p><b>Astronomical unit (au)</b> - an exact defined length of <i>149 597 870 700 m</i>.</p><p><b>Baseline</b> - known separation used in triangulation or parallax.</p><p><b>Calibration</b> - establishing how an instrument's indications relate to standards or known inputs.</p><p><b>Calibration chain</b> - linked comparisons that transfer a reference across scales or frequencies.</p><p><b>Cross section</b> - effective interaction probability expressed as an area.</p><p><b>Decay constant</b> - fractional decay probability per unit time in the exponential model; <i>λ=ln2/T<sub>1/2</sub></i>.</p><p><b>Diffraction</b> - wave spreading and interference that limits ordinary imaging resolution and enables structure measurements.</p><p><b>Distance ladder</b> - overlapping methods that transfer astronomical distance calibration from nearby to remote objects.</p><p><b>Flux</b> - power received per unit area.</p><p><b>Frame of reference</b> - coordinate and clock system relative to which positions and times are assigned.</p><p><b>Frequency</b> - number of cycles per unit time, measured in hertz.</p><p><b>Half-life</b> - time for the expected number or activity of a radioactive population to fall by one-half.</p><p><b>Intrinsic luminosity</b> - total power emitted by a source, distinct from flux observed at a distance.</p><p><b>Isochronous</b> - having approximately equal periods, independent of allowed variations such as small pendulum amplitude.</p><p><b>Metrology</b> - science of measurement, standards, calibration, and uncertainty.</p><p><b>Numerical aperture</b> - an optical system's light-gathering parameter relevant to diffraction-limited resolution.</p><p><b>Operational definition</b> - specification of a quantity through repeatable comparison or measurement procedures.</p><p><b>Parallax</b> - apparent angular shift caused by a change of observing position.</p><p><b>Parsec</b> - distance at which one astronomical unit subtends one arcsecond; approximately <i>3.086×10<sup>16</sup> m</i>.</p><p><b>Period</b> - time required for one cycle.</p><p><b>Precision</b> - closeness of repeated results to one another.</p><p><b>Proper time</b> - time measured by a clock traveling between the events whose separation is considered.</p><p><b>Radiometric dating</b> - inference of age from radioactive parent, daughter, or activity measurements and a decay model.</p><p><b>Resolution</b> - ability to distinguish nearby features or extract separate spatial detail.</p><p><b>Stability</b> - constancy of an instrument's rate or output over time.</p><p><b>Standard</b> - agreed reference or defining basis used to make measurements comparable.</p><p><b>Synchronization</b> - assignment of coordinated readings to separated clocks according to a stated procedure.</p><p><b>Systematic error</b> - consistent effect that shifts results and is not removed merely by repeating the same procedure.</p><p><b>Time-energy uncertainty</b> - context-dependent quantum relation connecting a temporal duration, lifetime, or evolution scale with an energy width or bandwidth.</p><p><b>Triangulation</b> - determining an unknown distance from a known baseline and measured angles.</p><p><b>Uncertainty</b> - quantified doubt associated with a measurement result or model inference.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
