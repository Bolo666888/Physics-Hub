Feynman.add('1-15', 'lessons', [
 {
  "id": "1",
  "title": "The principle of relativity",
  "page": 4,
  "groups": [
   {
    "body": "<p>An inertial frame is one in which an isolated body moves with constant velocity. If frame <i>S'</i> moves at constant velocity relative to inertial frame <i>S</i>, then <i>S'</i> is also inertial. The special-relativity principle says that the same fundamental laws hold in every inertial frame. No experiment performed entirely inside a sealed, uniformly moving laboratory can reveal a privileged state of absolute rest.</p><p>This does not mean observers must agree on every measured number. They can disagree about position, time separation, simultaneity, energy, and momentum. They agree about the form of the laws and about invariant quantities. Coordinate differences are organized by transformations, not left to opinion.</p><p>Maxwell's equations created the historical tension. Their electromagnetic waves propagate in vacuum with speed</p><span class=\"fl-display\">c=\\frac1{\\sqrt{\\mu_0\\epsilon_0}}</span><p>Under a Galilean transformation <i>x'=x-vt</i>, <i>t'=t</i>, ordinary velocity subtraction would make a light ray's speed <i>c-v</i> in <i>S'</i>. Experiments and electromagnetic theory instead support the same vacuum value <i>c</i> for every inertial observer. Einstein's special theory accepts both inertial-law equivalence and invariant <i>c</i>, then changes the transformation of space and time.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-15T-04-19.webp\" alt=\"laboratory S · at rest · laboratory S&#x27; · uniform motion · constant relative velocity · Internal experiments obey the same laws in every inertial frame\"></button><figcaption>Two inertial laboratories compare identical experiments; neither reveals absolute uniform motion.</figcaption></figure>",
    "heading": "Inertial frames and lawful equivalence"
   },
   {
    "body": "<p>Accelerating frames can detect acceleration with an accelerometer, so not every frame is interchangeable in the simple special-relativistic sense. A laboratory can also determine its velocity relative to a material reference such as Earth, the cosmic microwave background, or a passing gas. Such relative velocities do not define an absolute mechanical rest frame in which different fundamental laws hold.</p><p>The relativity principle is local to the modeled conditions. Gravity, acceleration, rotation, and curved spacetime require additional treatment. Special relativity remains essential because every sufficiently small freely falling laboratory is locally described by it.</p>",
    "heading": "What the principle does not say"
   },
   {
    "body": "<p>A spacecraft recedes from Earth at <span class=\"fl-inline\">v=0.60c</span>. Earth sends a light pulse after it. In Earth coordinates the distance between pulse and craft shrinks at the Galilean difference</p><span class=\"fl-display\">u'_{\\mathrm{Galilean}}=c-0.60c=0.40c</span><p>A speed measured on board uses the ship's rulers <b>and</b> synchronized clocks. For two events on the pulse, <span class=\"fl-inline\">\\Delta x=c\\Delta t</span>. Their transformed separations obey</p><span class=\"fl-display\">\\Delta x'=\\gamma(c-v)\\Delta t,</span><span class=\"fl-display\">\\Delta t'=\\gamma(1-v/c)\\Delta t.</span><p>For this speed <span class=\"fl-inline\">\\gamma=1.25</span>. Both <span class=\"fl-inline\">c\\Delta t</span> and <span class=\"fl-inline\">\\Delta x</span> shrink by the same factor <span class=\"fl-inline\">0.50</span>, leaving <span class=\"fl-inline\">\\Delta x'/\\Delta t'=c</span>. In the low-speed limit for two slow objects, the clock correction <span class=\"fl-inline\">v u/c^2</span> is small and ordinary subtraction is a useful approximation.</p>",
    "heading": "Worked Example 1 - Galilean prediction versus invariant light speed",
    "kind": "example"
   },
   {
    "body": "<p>Two sealed laboratories coast uniformly past one another. Can either laboratory establish that it is \"really moving\" by dropping a ball?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p>No. Each sees ordinary inertial motion in its own frame. They can measure relative motion between laboratories, but neither obtains a privileged absolute velocity.</p><p><b>Misconception - Relativity says motion is unreal.</b> Relative motion is measurable and physically consequential. What is rejected is a preferred inertial frame with different fundamental laws.</p>"
   },
   {
    "heading": "Self-check · A slower messenger",
    "kind": "check",
    "body": "<p>Replace the light pulse by a probe traveling at <span class=\"fl-inline\">0.80c</span> in the Earth frame. At what speed does it pass the <span class=\"fl-inline\">0.60c</span> spacecraft in the ship's frame?</p>",
    "answer": "<p>Divide the transformed distance by the transformed time for two events on the probe. Keeping the clock correction gives</p><span class=\"fl-display\">\\frac{u'}c=\\frac{0.80-0.60}{1-0.60(0.80)}=\\frac5{13}.</span><p>Earth sees the gap closing at <span class=\"fl-inline\">0.20c</span>. The ship measures a different interval between those events, so it finds <span class=\"fl-inline\">u'\\approx0.385c</span>.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The Lorentz transformation",
  "page": 5,
  "groups": [
   {
    "body": "<p>An event is something localized in space and time, such as a detector click. Give the event coordinates <i>(t,x,y,z)</i> in frame <i>S</i> and <i>(t',x',y',z')</i> in frame <i>S'</i>. Suppose <i>S'</i> moves at speed <i>v</i> along <i>+x</i>, the axes are parallel, and the origins coincide at <i>t=t'=0</i>.</p><p>Homogeneity of space and time motivates a linear transformation. Requiring light rays <i>x=± ct</i> also to satisfy <i>x'=± ct'</i>, together with symmetry between inertial frames, yields</p><span class=\"fl-display\">x'=\\gamma(x-vt)</span><span class=\"fl-display\">t'=\\gamma\\left(t-\\frac{vx}{c^2}\\right)</span><span class=\"fl-display\">y'=y,\\quad z'=z</span><p>The inverse transformation is found by replacing <i>v</i> with <i>-v</i>:</p><span class=\"fl-display\">x=\\gamma(x'+vt'),\\quad t=\\gamma\\left(t'+\\frac{vx'}{c^2}\\right)</span><p>Time and position mix. The term <i>vx/c<sup>2</sup></i> has units of time, an immediate dimensional check. When <i>v&lt;&lt; c</i>, <i>γ≈1</i> and the correction to time is small, recovering Galilean behavior.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-15T-06-19.webp\" alt=\"x · ct · x&#x27; · ct&#x27; · Lorentz transformations mix space and time while preserving light rays\"></button><figcaption>Parallel frames in standard configuration show one event, relative speed v, and mixed space-time coordinates.</figcaption></figure>",
    "heading": "Events and standard configuration"
   },
   {
    "body": "<p>The moving origin follows <span class=\"fl-inline\">x=vt</span>. Linearity therefore gives <span class=\"fl-inline\">x'=A(x-vt)</span> with a constant <span class=\"fl-inline\">A</span> to determine. Write the most general linear time reading as <span class=\"fl-inline\">t'=Bt+Cx</span>. Send a flash right and another left from the common origin. Each has speed <span class=\"fl-inline\">c</span> in either frame. Inserting <span class=\"fl-inline\">x=ct</span> into <span class=\"fl-inline\">x'=ct'</span> and <span class=\"fl-inline\">x=-ct</span> into <span class=\"fl-inline\">x'=-ct'</span> gives</p><span class=\"fl-display\">A(1-v/c)=B+Cc,</span><span class=\"fl-display\">A(1+v/c)=B-Cc.</span><p>Add the equations to find <span class=\"fl-inline\">B=A</span>, then subtract to find <span class=\"fl-inline\">C=-Av/c^2</span>. All that remains is the scale. Reversing the direction of the boost leaves the scale unchanged by spatial symmetry. Transform back with <span class=\"fl-inline\">x=A(x'+vt')</span>.</p><span class=\"fl-display\">x=A^2(1-v^2/c^2)x.</span><p>This must return every position. The positive root, continuous with <span class=\"fl-inline\">A=1</span> at rest, is <span class=\"fl-inline\">\\gamma</span>. The light signals fixed how space and time mix, and the round trip between frames fixed the scale.</p>",
    "heading": "Finding the scale factor with two flashes"
   },
   {
    "body": "<p>Take two events in <span class=\"fl-inline\">S</span> and subtract the coordinates of the first from those of the second. If <span class=\"fl-inline\">S'</span> moves along <span class=\"fl-inline\">+x</span> at speed <span class=\"fl-inline\">v</span>, their coordinate differences transform as</p><span class=\"fl-display\">\\Delta x'=\\gamma(\\Delta x-v\\Delta t)</span><span class=\"fl-display\">\\Delta t'=\\gamma\\left(\\Delta t-\\frac{v\\Delta x}{c^2}\\right)</span><p>To see what stays fixed, put <span class=\"fl-inline\">T=c\\Delta t</span>, <span class=\"fl-inline\">X=\\Delta x</span> and <span class=\"fl-inline\">\\beta=v/c</span>. Both <span class=\"fl-inline\">T</span> and <span class=\"fl-inline\">X</span> are lengths. The difference of their transformed squares contains</p><span class=\"fl-display\">\\begin{aligned}(T-\\beta X)^2-(X-\\beta T)^2\\\\=(1-\\beta^2)(T^2-X^2).\\end{aligned}</span><p>The two mixed terms cancel. The common factor <span class=\"fl-inline\">\\gamma^2</span> from the boost cancels <span class=\"fl-inline\">1-\\beta^2</span>, leaving</p><span class=\"fl-display\">c^2(\\Delta t')^2-(\\Delta x')^2=c^2\\Delta t^2-\\Delta x^2</span><p>The boost has left <span class=\"fl-inline\">\\Delta y</span> and <span class=\"fl-inline\">\\Delta z</span> unchanged. Subtracting their squares on both sides gives the invariant interval in three spatial dimensions,</p><span class=\"fl-display\">\\Delta s^2=c^2\\Delta t^2-\\Delta x^2-\\Delta y^2-\\Delta z^2</span><p>With this choice of signs, a positive interval squared is timelike, a negative one is spacelike, and a zero interval between distinct events is lightlike. Observers can disagree about the two coordinate differences while agreeing on this classification.</p>",
    "heading": "Invariance of the spacetime interval"
   },
   {
    "body": "<p><b>Problem.</b> A flash occurs at <span class=\"fl-inline\">x=900\\,\\mathrm m</span>, <span class=\"fl-inline\">t=4.00\\,\\mu\\mathrm s</span> in <span class=\"fl-inline\">S</span>. Find its coordinates in <span class=\"fl-inline\">S'</span> moving at <span class=\"fl-inline\">+0.60c</span> along <span class=\"fl-inline\">x</span>. The origins coincide at time zero and <span class=\"fl-inline\">c\\simeq3.00\\times10^8\\,\\mathrm{m/s}</span>.</p><p><b>Solution.</b> First <span class=\"fl-inline\">\\gamma=1/\\sqrt{1-0.60^2}=1.25</span>. Use <span class=\"fl-inline\">x'=\\gamma(x-vt)</span>,</p><span class=\"fl-display\">x'=1.25[900-(0.60c)(4.00\\times10^{-6})]</span><p>Light covers <span class=\"fl-inline\">1200\\,\\mathrm m</span> in <span class=\"fl-inline\">4.00\\,\\mu\\mathrm s</span>. The moving origin covers <span class=\"fl-inline\">0.60</span> times that distance, giving</p><span class=\"fl-display\">x'\\approx1.25(900-720)=225\\ \\mathrm m</span><p>To transform the time, include the position of the flash in <span class=\"fl-inline\">t'=\\gamma(t-vx/c^2)</span>,</p><span class=\"fl-display\">t'=1.25\\left[4.00\\ \\mu\\mathrm s-\\frac{(0.60c)(900\\ \\mathrm m)}{c^2}\\right]</span><p>The correction is <span class=\"fl-inline\">0.60(900\\,\\mathrm m)/c=1.80\\,\\mu\\mathrm s</span>, so</p><span class=\"fl-display\">t'\\approx1.25(2.20\\ \\mu\\mathrm s)=2.75\\ \\mu\\mathrm s</span><p><b>Check against the common origin.</b> In <span class=\"fl-inline\">S'</span>, <span class=\"fl-inline\">ct'=825\\,\\mathrm m</span>. The two interval calculations are</p><span class=\"fl-display\">\\begin{aligned}s^2&amp;=(1200^2-900^2)\\,\\mathrm m^2,\\\\(s')^2&amp;=(825^2-225^2)\\,\\mathrm m^2.\\end{aligned}</span><p>Both give <span class=\"fl-inline\">630\\,000\\,\\mathrm m^2</span>. Using only the time-dilation factor would miss the position correction and spoil this agreement.</p>",
    "heading": "Worked Example 2 - Transforming one event",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two events on the <span class=\"fl-inline\">x</span> axis in <span class=\"fl-inline\">S</span> have <span class=\"fl-inline\">\\Delta x=600\\,\\mathrm m</span> and <span class=\"fl-inline\">\\Delta t=3.00\\,\\mu\\mathrm s</span>. Can a single inertial clock pass through both events?</p><p><b>Solution.</b> Its rest frame must have <span class=\"fl-inline\">\\Delta x'=0</span>. Set the transformed displacement to zero and divide by the nonzero Lorentz factor,</p><span class=\"fl-display\">0=\\gamma(\\Delta x-v\\Delta t)\\quad\\Rightarrow\\quad v=\\frac{\\Delta x}{\\Delta t}=\\frac{600}{3.00\\times10^{-6}}=2.00\\times10^8\\ \\mathrm{m\\,s^{-1}}\\approx0.667c</span><p>The required speed is below <span class=\"fl-inline\">c</span>. As a check, light travels about <span class=\"fl-inline\">900\\,\\mathrm m</span> during the given time, more than the separation,</p><span class=\"fl-display\">c^2\\Delta t^2-\\Delta x^2\\approx(900^2-600^2)\\ \\mathrm m^2&gt;0</span><p>In the clock frame the spatial term vanishes, so the elapsed proper time is</p><span class=\"fl-display\">\\Delta\\tau=\\frac{\\sqrt{900^2-600^2}\\,\\mathrm m}{c}\\simeq2.24\\,\\mu\\mathrm s.</span><p>A frame in which the events were simultaneous would have a nonpositive interval squared. This rules it out for this pair.</p>",
    "heading": "Worked Example 3 - Finding the frame where two events share a position",
    "kind": "example"
   },
   {
    "body": "<p>Why does the inverse transformation use <i>-v</i>?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p>If <i>S'</i> moves at <i>+v</i> relative to <i>S</i>, then <i>S</i> moves at <i>-v</i> relative to <i>S'</i>. Symmetry between inertial frames requires the same transformation form with the reversed relative velocity.</p>"
   },
   {
    "heading": "Self-check · One place or one time?",
    "kind": "check",
    "body": "<p>Two flashes have <span class=\"fl-inline\">\\Delta x=900\\,\\mathrm m</span> and <span class=\"fl-inline\">\\Delta t=2.00\\,\\mu\\mathrm s</span> in <span class=\"fl-inline\">S</span>. Can a physical boost along <span class=\"fl-inline\">x</span> make them occur at one position? Can it make them simultaneous?</p>",
    "answer": "<p>A common position would require <span class=\"fl-inline\">v=\\Delta x/\\Delta t=1.50c</span>, outside the allowed range. The time equation gives a different condition,</p><span class=\"fl-display\">\\Delta t'=0\\quad\\Rightarrow\\quad v=\\frac{c^2\\Delta t}{\\Delta x}=\\frac23c.</span><p>The interval squared is <span class=\"fl-inline\">(600^2-900^2)\\,\\mathrm m^2&lt;0</span>. This spacelike pair can be simultaneous in one frame without occurring at the same point.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The Michelson-Morley experiment",
  "page": 8,
  "groups": [
   {
    "body": "<p>Nineteenth-century physicists often pictured light as a wave in a mechanical luminiferous ether. If Earth moved through that medium, light travel time along an interferometer arm parallel to the supposed ether wind would differ from travel time along a perpendicular arm.</p><p>For arm length <i>L</i>, a simple pre-relativistic calculation gives the parallel round-trip time</p><span class=\"fl-display\">t_\\parallel=\\frac L{c-v}+\\frac L{c+v}=\\frac{2Lc}{c^2-v^2}</span><p>while the transverse path, using a diagonal light route in the presumed ether frame, gives</p><span class=\"fl-display\">t_\\perp=\\frac{2L}{\\sqrt{c^2-v^2}}</span><p>For <i>β&lt;&lt;1</i>, the difference is approximately</p><span class=\"fl-display\">\\Delta t\\approx\\frac{Lv^2}{c^3}</span><p>Rotating the apparatus should interchange the arms and shift the interference fringes. Michelson and Morley did not observe the expected ether-wind shift.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-15T-09-15.webp\" alt=\"source · arm 1 · arm 2 · Rotation produced no ether-wind fringe shift\"></button><figcaption>A two-arm interferometer rotates while predicted ether-wind travel-time differences fail to appear.</figcaption></figure>",
    "heading": "The ether-wind expectation"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">t_0=2L/c</span> and <span class=\"fl-inline\">\\beta=v/c</span>. Divide both classical round-trip times by <span class=\"fl-inline\">t_0</span>. The parallel arm contributes <span class=\"fl-inline\">(1-\\beta^2)^{-1}</span> and the transverse arm contributes <span class=\"fl-inline\">(1-\\beta^2)^{-1/2}</span>. To first order in the small quantity <span class=\"fl-inline\">\\beta^2</span>, the factors become <span class=\"fl-inline\">1+\\beta^2</span> and <span class=\"fl-inline\">1+\\beta^2/2</span>.</p><span class=\"fl-display\">t_\\parallel-t_\\perp\\simeq t_0\\frac{\\beta^2}{2}=\\frac{Lv^2}{c^3}.</span><p>A fixed error in arm length could imitate a constant offset. Turning the apparatus a quarter turn exchanges the two predicted times, so their difference changes sign. The change in the measured difference should therefore be twice the expression above. Multiplication by <span class=\"fl-inline\">c/\\lambda</span> converts that change in time to a fringe count.</p>",
    "heading": "Why turn the instrument?"
   },
   {
    "body": "<p>The experiment strongly undermined the simple stationary-ether model and helped motivate Lorentz-invariant physics. It did not, by itself and without theoretical context, derive every equation of special relativity. Lorentz and FitzGerald proposed length contraction as an ether-compatible explanation; Einstein reorganized the subject around inertial-frame equivalence and invariant light speed.</p><p>Modern resonator and clock experiments test Lorentz symmetry far beyond the original sensitivity. The historical lesson is not that one apparatus single-handedly \"proved Einstein,\" but that precise null results constrain the structure of viable theories.</p>",
    "heading": "What the null result means"
   },
   {
    "body": "<p>In a stationary-ether model take each one-way arm length to be <span class=\"fl-inline\">L=11.0\\ \\mathrm m</span>, Earth's speed <span class=\"fl-inline\">v=3.00\\times10^4\\ \\mathrm{m/s}</span> and the wavelength <span class=\"fl-inline\">500\\ \\mathrm{nm}</span>. Write <span class=\"fl-inline\">\\beta=v/c</span>. A longitudinal round trip uses speeds <span class=\"fl-inline\">c-v</span> and <span class=\"fl-inline\">c+v</span>. A transverse trip requires the light to keep up with the sideways motion of its mirror.</p><span class=\"fl-display\">t_\\parallel=\\frac{2L/c}{1-\\beta^2},\\qquad t_\\perp=\\frac{2L/c}{\\sqrt{1-\\beta^2}}.</span><p>To order <span class=\"fl-inline\">\\beta^2</span>, the two factors are <span class=\"fl-inline\">1+\\beta^2</span> and <span class=\"fl-inline\">1+\\beta^2/2</span>. Rotating by <span class=\"fl-inline\">90^\\circ</span> exchanges the arms, so the measured change in path difference is twice <span class=\"fl-inline\">c(t_\\parallel-t_\\perp)</span> in magnitude.</p><span class=\"fl-display\">\\Delta\\ell\\sim\\frac{2Lv^2}{c^2}</span><p>Substituting the trial values gives</p><span class=\"fl-display\">\\Delta\\ell\\sim\\frac{2(11.0)(3.00\\times10^4)^2}{(3.00\\times10^8)^2}=2.20\\times10^{-7}\\ \\mathrm m</span><p>One full fringe corresponds to one wavelength of path change.</p><span class=\"fl-display\">N\\sim\\frac{\\Delta\\ell}\\lambda=\\frac{2.20\\times10^{-7}}{5.00\\times10^{-7}}=0.44</span><p>This estimates a change between orientations. A fixed arm-length mismatch shifts the starting fringe and drops out of that difference. The predicted periodic motion therefore gives the null result its significance for this model.</p>",
    "heading": "Worked Example 4 - Estimated classical fringe shift",
    "kind": "example"
   },
   {
    "body": "<p>Why is a null result informative?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p>Because a quantitative theory predicted a signal above the apparatus sensitivity with a definite dependence on orientation. Failure to observe that signature excludes or restricts the theory.</p><p><b>Misconception - Michelson-Morley measured the one-way speed of light without clocks.</b> The interferometer compares round-trip phases. One-way speed measurements also require a clock-synchronization convention.</p>"
   },
   {
    "heading": "Self-check · A sensitivity bound",
    "kind": "check",
    "body": "<p>Under the same classical assumptions, suppose rotation could have detected a shift of <span class=\"fl-inline\">0.011</span> fringe. What speed would just reach that threshold?</p>",
    "answer": "<p>At fixed length and wavelength the predicted shift is quadratic in speed. Compare with the <span class=\"fl-inline\">0.44</span>-fringe estimate.</p><span class=\"fl-display\">v_{\\rm lim}=(30\\ \\mathrm{km/s})\\sqrt{\\frac{0.011}{0.44}}\\approx4.74\\ \\mathrm{km/s}.</span><p>The sensitivity improves as the square root of the fringe precision. This bound assumes a wind in the plane of the arms and the stated rotation.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Transformation of time",
  "page": 10,
  "groups": [
   {
    "body": "<p>Proper time <i>Δτ</i> is the time between two timelike-separated events measured by a clock present at both events. In the clock's rest frame, <i>Δ x'=0</i>. The interval gives</p><span class=\"fl-display\">c^2\\Delta\\tau^2=c^2\\Delta t^2-\\Delta x^2</span><p>If the clock moves at speed <i>v</i> in <i>S</i>, then <i>Δ x=vΔ t</i>, so</p><span class=\"fl-display\">\\Delta\\tau=\\Delta t\\sqrt{1-\\frac{v^2}{c^2}}=\\frac{\\Delta t}\\gamma</span><p>Thus</p><span class=\"fl-display\">\\Delta t=\\gamma\\Delta\\tau</span><p>The coordinate time between the same events in a frame where the clock moves is greater than the proper time recorded by the clock.</p><p>A light clock makes the geometry visible. In its rest frame, light travels vertically between mirrors. In a frame where the clock moves sideways, the light follows a longer diagonal route. Since every inertial observer measures the same <i>c</i>, the moving clock's tick interval is longer.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-15T-11-14.webp\" alt=\"proper time longer light path · A moving light clock takes longer between ticks\"></button><figcaption>A light clock is vertical at rest but traces a longer diagonal light path when the clock moves.</figcaption></figure>",
    "heading": "Proper time and a light clock"
   },
   {
    "body": "<p>Each inertial observer may say the other's uniformly moving clocks run slow. These statements compare different pairs of distant synchronized clocks and different simultaneity slices. There is no contradiction until one specifies common departure and reunion events. If two travelers reunite after one changes inertial frames, their elapsed proper times can differ; Chapter 16 analyzes that twin scenario.</p>",
    "heading": "Reciprocal observations without contradiction"
   },
   {
    "body": "<p>A muon's mean proper lifetime is approximately <span class=\"fl-inline\">2.20\\ \\mu\\mathrm s</span>. Suppose a beam moves at <span class=\"fl-inline\">0.995c</span>. The production and decay events occur at the same point in each muon's rest frame, so that frame supplies the proper time.</p><span class=\"fl-display\">\\gamma=\\frac1{\\sqrt{1-0.995^2}}\\approx10.0</span><p>The laboratory lifetime is longer by the factor <span class=\"fl-inline\">\\gamma</span>.</p><span class=\"fl-display\">\\Delta t=\\gamma\\Delta\\tau\\approx22.0\\ \\mu\\mathrm s</span><p>Using this rounded lifetime gives the mean travel distance</p><span class=\"fl-display\">d=v\\Delta t\\approx(0.995c)(22.0\\times10^{-6}\\ \\mathrm s)\\approx6.56\\ \\mathrm{km}</span><p>Retaining the unrounded factor gives about <span class=\"fl-inline\">6.57\\ \\mathrm{km}</span>, compared with <span class=\"fl-inline\">657\\ \\mathrm m</span> if the laboratory lifetime were just <span class=\"fl-inline\">2.20\\ \\mu\\mathrm s</span>. To predict a count at a given depth <span class=\"fl-inline\">D</span>, apply the decay law to the elapsed proper time.</p><span class=\"fl-display\">\\frac{N(D)}{N(0)}=\\exp\\!\\left(-\\frac{D}{\\gamma v\\tau_0}\\right).</span><p>At one mean distance, about <span class=\"fl-inline\">37\\%</span> of the muons remain. The mean is a scale for decay, not a cutoff.</p>",
    "heading": "Worked Example 5 - Muon survival",
    "kind": "example"
   },
   {
    "body": "<p>A spacecraft coasts at <i>0.80c</i> for <i>5.00</i> years of Earth-frame coordinate time. Here <i>γ=1.667</i>. The spacecraft clock advances</p><span class=\"fl-display\">\\Delta\\tau\\approx\\frac{5.00}{1.667}\\approx3.00\\ \\mathrm{yr}</span><p>If the question instead specified <i>5.00</i> years on the spacecraft, Earth would assign <i>8.33</i> years to that same inertial segment. Identifying which time is proper prevents inversion.</p><p><b>Check.</b> Proper time is the smaller positive time for a timelike interval. Since the spacecraft clock connects the two endpoint events, its reading <i>3.00</i> years must not exceed Earth's <i>5.00</i> years for this segment.</p>",
    "heading": "Worked Example 6 - Designing a clock comparison",
    "kind": "example"
   },
   {
    "body": "<p>Is time dilation caused by a mechanical defect in moving clocks?</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p>No. Atomic, optical, biological, and light clocks all accumulate the same proper time along the same path. Time dilation is a spacetime relation, not an apparatus malfunction.</p>"
   },
   {
    "heading": "Self-check · The same survivors from the beam frame",
    "kind": "check",
    "body": "<p>A detector is two mean decay distances downstream in the lab. What fraction of the beam reaches it? Explain why a beam-frame calculation gives the same fraction.</p>",
    "answer": "<p>In the laboratory <span class=\"fl-inline\">D=2\\gamma v\\tau_0</span>. In the beam frame the initial detector distance is <span class=\"fl-inline\">D/\\gamma</span> and the detector approaches at <span class=\"fl-inline\">v</span>. The wait is <span class=\"fl-inline\">D/(\\gamma v)=2\\tau_0</span>, giving</p><span class=\"fl-display\">P=e^{-2}\\approx0.135.</span><p>This assumes one common speed, negligible energy loss and no removal of particles except by decay.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Lorentz contraction",
  "page": 12,
  "groups": [
   {
    "body": "<p>The proper length <i>L<sub>0</sub></i> of an object is the distance between its endpoints measured in the object's rest frame. To measure the length in a frame where the object moves, record both endpoint positions simultaneously in that frame. The result is</p><span class=\"fl-display\">L=\\frac{L_0}\\gamma</span><p>Only the dimension parallel to relative motion contracts. Transverse lengths are unchanged in the standard Lorentz transformation.</p><p>The simultaneity condition is essential. Measuring the front now and the rear later does not generally produce a length. Different frames use different sets of simultaneous endpoint events, which is why they can obtain different lengths without disagreeing about any single event.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-15T-13-16.webp\" alt=\"proper length L0 · moving length L · Only the dimension parallel to relative motion contracts\"></button><figcaption>A moving rod is measured by simultaneous endpoint marks in one frame and by its proper length at rest.</figcaption></figure>",
    "heading": "Proper length and simultaneous endpoints"
   },
   {
    "body": "<p>Let the rod be at rest in <span class=\"fl-inline\">S'</span>. In the lab <span class=\"fl-inline\">S</span>, set off synchronized flashes at the two ends at the same lab time. Name the rear flash event 1 and the front flash event 2. Then <span class=\"fl-inline\">\\Delta t=0</span> and <span class=\"fl-inline\">\\Delta x=L</span>. The spatial transformation gives</p><span class=\"fl-display\">\\Delta x'=\\gamma(L-v\\cdot0)=\\gamma L.</span><p>The endpoints have fixed primed coordinates, so their spatial separation is <span class=\"fl-inline\">L_0</span> even though the flashes occur at different primed times. This gives <span class=\"fl-inline\">L=L_0/\\gamma</span>. There is a useful sign check for a rod moving to the right.</p><span class=\"fl-display\">\\Delta t'=-\\gamma vL/c^2&lt;0.</span><p>Passengers assign the earlier time to the front flash. Requiring equal times in both frames would discard precisely the term that makes their measurements consistent.</p>",
    "heading": "Which two events give the length?"
   },
   {
    "body": "<p>A spacecraft of proper length <span class=\"fl-inline\">L_0=120\\ \\mathrm m</span> moves at <span class=\"fl-inline\">0.80c</span>, so <span class=\"fl-inline\">\\gamma=5/3</span>. Earth records both ends at the <b>same Earth time</b>. Since <span class=\"fl-inline\">\\Delta t=0</span>, the position transformation gives <span class=\"fl-inline\">\\Delta x'=\\gamma\\Delta x</span>. The ends are at fixed ship positions, so <span class=\"fl-inline\">\\Delta x'=L_0</span> even though the two events occur at different ship times.</p><span class=\"fl-display\">L\\approx\\frac{120}{1.667}\\approx72.0\\ \\mathrm m</span><p>Passengers measuring the length in their own frame still obtain <span class=\"fl-inline\">120\\ \\mathrm m</span>. Earth can also use one marker and a single clock, timing the gap from nose passage to tail passage.</p><span class=\"fl-display\">\\Delta t=\\frac Lv=\\frac{72.0}{0.80c}\\approx3.00\\times10^{-7}\\ \\mathrm s</span><p>The two passage events happen at one place on Earth. The marker clock therefore records their proper time. On board, the marker moves the full <span class=\"fl-inline\">120\\ \\mathrm m</span> at <span class=\"fl-inline\">0.80c</span>, taking <span class=\"fl-inline\">0.500\\ \\mu\\mathrm s</span>, just <span class=\"fl-inline\">\\gamma</span> times the marker reading.</p>",
    "heading": "Worked Example 7 - A moving spacecraft",
    "kind": "example"
   },
   {
    "body": "<p>Uniform motion poses no stress by itself. Accelerating an extended object while preserving a fixed proper length is subtler because different parts must follow coordinated acceleration histories. Special relativity forbids perfectly rigid bodies whose disturbances propagate instantaneously. Length contraction is a relation between measurements, not a universal recipe for material deformation during acceleration.</p>",
    "heading": "Born rigidity and acceleration"
   },
   {
    "body": "<p>An observer sees a rod moving perpendicular to its long axis. Is its long dimension Lorentz-contracted?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p>No. Contraction applies only to the component parallel to the relative velocity.</p><p><b>Misconception - A photograph directly displays Lorentz-contracted length.</b> A photograph collects light emitted at different times from different points. Optical appearance includes light-travel-time effects and is not identical to a simultaneous coordinate measurement.</p>"
   },
   {
    "heading": "Self-check · Simultaneous for which observer?",
    "kind": "check",
    "body": "<p>Earth records the nose and tail at the same instant, <span class=\"fl-inline\">72.0\\ \\mathrm m</span> apart. On synchronized ship clocks, which recording happens first and by how much? Take the ship to move in the positive direction.</p>",
    "answer": "<p>Subtract the tail event from the nose event. Set <span class=\"fl-inline\">\\Delta t=0</span> and <span class=\"fl-inline\">\\Delta x=+72.0\\ \\mathrm m</span>.</p><span class=\"fl-display\">\\Delta t'=\\gamma\\!\\left(\\Delta t-\\frac{v\\Delta x}{c^2}\\right)</span><span class=\"fl-display\">=-\\frac{96.0\\ \\mathrm m}{c}\\approx-0.320\\ \\mu\\mathrm s.</span><p>The nose recording occurs first on the ship's clocks. These are two endpoint observations at different Earth locations, distinct from the two passages of a single marker.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Simultaneity",
  "page": 14,
  "groups": [
   {
    "body": "<p>To say two distant events are simultaneous in one frame, that frame needs synchronized clocks. Einstein synchronization uses light: place clocks <i>A</i> and <i>B</i> at rest in one inertial frame, send a light signal from <i>A</i> at <i>t<sub>1</sub></i>, reflect it at <i>B</i>, and receive it back at <i>A</i> at <i>t<sub>2</sub></i>. Set the reflection time to</p><span class=\"fl-display\">t_B=\\frac{t_1+t_2}2</span><p>This convention is compatible with isotropic two-way light speed and the Lorentz transformation.</p><p>For two events,</p><span class=\"fl-display\">\\Delta t'=\\gamma\\left(\\Delta t-\\frac{v\\Delta x}{c^2}\\right)</span><p>If they are simultaneous in <i>S</i>, then <i>Δ t=0</i>, but</p><span class=\"fl-display\">\\Delta t'=-\\gamma\\frac{v\\Delta x}{c^2}</span><p>which is generally nonzero. Distant simultaneity is frame-dependent.</p>",
    "heading": "Distant clocks and operational definitions"
   },
   {
    "body": "<p>Two lightning strikes occur simultaneously in a track frame, separated by <i>Δ x=600 m</i>. A train moves at <i>0.60c</i>, with <i>γ=1.25</i>. In the train frame,</p><span class=\"fl-display\">\\Delta t'=-1.25\\frac{(0.60c)(600\\ \\mathrm m)}{c^2}\\approx-1.50\\ \\mu\\mathrm s</span><p>If event 2 is in the <i>+x</i> direction, it occurs <i>1.50 μs</i> earlier in the train frame. The sign follows the chosen event ordering and axis; the nonzero magnitude is the physical lesson.</p>",
    "heading": "Worked Example 8 - Simultaneous lightning strikes",
    "kind": "example"
   },
   {
    "body": "<p>For spacelike separation, <i>c<sup>2</sup>Δ t<sup>2</sup>-Δ r<sup>2</sup>&lt;0</i>, some inertial frames can reverse event order, and one frame makes the events simultaneous. No signal traveling at or below <i>c</i> can connect them.</p><p>For timelike separation, the order is the same in every inertial frame, and a massive particle or slower-than-light signal can travel from the earlier event to the later one. For lightlike separation, all inertial frames agree that a light signal connects the events.</p><p>Relativity of simultaneity therefore does not make cause precede effect. Causally connectible events have invariant order.</p>",
    "heading": "Event-order reversal and causality"
   },
   {
    "body": "<p>Let <i>Δ x=900 m</i> and <i>Δ t=2.00 μs</i>. The speed of a frame that would make <i>Δ t'=0</i> is</p><span class=\"fl-display\">v=\\frac{c^2\\Delta t}{\\Delta x}\\approx\\frac{(3.00\\times10^8)^2(2.00\\times10^{-6})}{900}=2.00\\times10^8\\ \\mathrm{m\\,s^{-1}}\\approx0.667c</span><p>This is allowed because the separation is spacelike:</p><span class=\"fl-display\">c\\Delta t\\approx600\\ \\mathrm m&lt;900\\ \\mathrm m</span><p>No subluminal influence can travel <i>900 m</i> in <i>2.00 μs</i>, so reversed temporal order cannot create a causal paradox.</p>",
    "heading": "Worked Example 9 - Can two events be simultaneous?",
    "kind": "example"
   },
   {
    "body": "<p>Two distinct events occur at the same place in frame <span class=\"fl-inline\">S</span>. Can another inertial frame make them simultaneous?</p>",
    "heading": "Concept check 6",
    "kind": "check",
    "answer": "<p>No. In the Lorentz transformation the term involving their spatial separation vanishes in <span class=\"fl-inline\">S</span>.</p><span class=\"fl-display\">\\Delta t'=\\gamma\\left(\\Delta t-\\frac{v\\Delta x}{c^2}\\right)=\\gamma\\Delta t.</span><p>Since <span class=\"fl-inline\">\\gamma\\ge1</span> and <span class=\"fl-inline\">\\Delta t\\ne0</span>, all inertial observers agree on the order. The clock at the common location measures the shortest interval among these inertial frames.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Four-vectors",
  "page": 15,
  "groups": [
   {
    "body": "<p>Define the spacetime position four-vector</p><span class=\"fl-display\">x^\\mu=(ct,x,y,z)</span><p>Its Minkowski squared norm is</p><span class=\"fl-display\">x^\\mu x_\\mu=c^2t^2-x^2-y^2-z^2</span><p>Lorentz transformations mix the components while preserving this norm, just as rotations mix Euclidean vector components while preserving ordinary length. The analogy is powerful but not exact: Minkowski geometry has a different sign structure.</p><p>For an interval,</p><span class=\"fl-display\">\\Delta x^\\mu=(c\\Delta t,\\Delta x,\\Delta y,\\Delta z)</span><p>The sign of <i>Δ x<sup>μ</sup>Δ x<sub>μ</sub></i> classifies causal geometry.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-15T-16-19.webp\" alt=\"space x · time ct · event X · four-vector · Space-time components change by frame; the interval does not\"></button><figcaption>A spacetime displacement has temporal and spatial components while its Minkowski norm remains invariant.</figcaption></figure>",
    "heading": "Coordinates as one geometric object"
   },
   {
    "body": "<p>For events along a material clock’s path, choose a frame in which the clock is instantaneously at rest. Two neighboring ticks have zero spatial separation to first order there. The interval between them is <span class=\"fl-inline\">c^2d\\tau^2</span>. An observer who sees the clock move at speed <span class=\"fl-inline\">v</span> measures that same interval as</p><span class=\"fl-display\">c^2d\\tau^2=c^2dt^2-v^2dt^2.</span><p>Consequently <span class=\"fl-inline\">dt/d\\tau=\\gamma</span>. This explains why dividing a displacement four-vector by proper time works. Everyone divides by the same reading on the traveling clock. Dividing by a particular observer’s coordinate time would introduce an extra factor when changing frames.</p>",
    "heading": "A norm you can measure with one clock"
   },
   {
    "body": "<p>For a massive particle, divide displacement by proper time:</p><span class=\"fl-display\">U^\\mu=\\frac{dx^\\mu}{d\\tau}=\\gamma(c,\\mathbf v)</span><p>Its invariant norm is</p><span class=\"fl-display\">U^\\mu U_\\mu=c^2</span><p>Multiplying by invariant mass gives four-momentum:</p><span class=\"fl-display\">p^\\mu=mU^\\mu=\\left(\\frac Ec,\\mathbf p\\right)=(\\gamma mc,\\gamma m\\mathbf v)</span><p>Its norm is</p><span class=\"fl-display\">p^\\mu p_\\mu=\\frac{E^2}{c^2}-p^2=m^2c^2</span><p>Equivalently,</p><span class=\"fl-display\">E^2=p^2c^2+m^2c^4</span><p>Four-vectors make conservation laws frame-consistent. If total four-momentum is conserved in one inertial frame, Lorentz transformation guarantees conservation in every inertial frame.</p>",
    "heading": "Four-velocity and four-momentum"
   },
   {
    "body": "<p>Two detector events in the <span class=\"fl-inline\">xy</span> plane have</p><span class=\"fl-display\">c\\Delta t=500\\ \\mathrm m,\\quad \\Delta x=300\\ \\mathrm m,\\quad \\Delta y=400\\ \\mathrm m</span><p>Subtract the squared spatial separation from the squared time component.</p><span class=\"fl-display\">\\Delta s^2=(500^2-300^2-400^2)\\ \\mathrm m^2=0</span><p>A light pulse can connect them. Boost along <span class=\"fl-inline\">+x</span> at <span class=\"fl-inline\">0.60c</span> and measure all three components in meters.</p><span class=\"fl-display\">c\\Delta t'=1.25(500-0.60\\cdot300)=400,</span><span class=\"fl-display\">\\Delta x'=1.25(300-0.60\\cdot500)=0.</span><p>The transverse component is still <span class=\"fl-inline\">400\\ \\mathrm m</span>. The pulse travels purely along <span class=\"fl-inline\">y'</span> in this frame, with the same speed <span class=\"fl-inline\">c</span> and zero interval.</p>",
    "heading": "Worked Example 10 - Classifying an interval",
    "kind": "example"
   },
   {
    "body": "<p>Can a massive particle have a lightlike four-velocity?</p>",
    "heading": "Concept check 7",
    "kind": "check",
    "answer": "<p>No. Its four-velocity is defined using proper time and has norm <i>c<sup>2</sup></i>. Light follows a null path with <i>dτ=0</i>, so this massive-particle definition does not apply to photons.</p>"
   },
   {
    "heading": "Self-check · A frame riding beside the flash",
    "kind": "check",
    "body": "<p>A boost at <span class=\"fl-inline\">0.60c</span> removed the horizontal separation of the two detector events. Could a second physical boost now remove the remaining vertical separation?</p>",
    "answer": "<p>The new components obey <span class=\"fl-inline\">\\Delta y'=c\\Delta t'</span>. A boost along <span class=\"fl-inline\">y'</span> would give</p><span class=\"fl-display\">\\Delta y''=\\gamma_w\\Delta y'(1-w/c).</span><p>Every allowed <span class=\"fl-inline\">|w|&lt;c</span> leaves a positive separation. Approaching <span class=\"fl-inline\">c</span> can make the separation arbitrarily small, but there is no rest frame for this pulse.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Relativistic dynamics",
  "page": 17,
  "groups": [
   {
    "body": "<p>Classical momentum <b><i>p</i></b><i>=m</i><b><i>v</i></b> does not transform consistently with Lorentz symmetry at high speed. Relativistic momentum is</p><span class=\"fl-display\">\\mathbf p=\\gamma m\\mathbf v</span><p>At low speed,</p><span class=\"fl-display\">\\gamma=1+\\frac12\\beta^2+\\frac38\\beta^4+\\cdots</span><p>so <b><i>p</i></b><i>≈ m</i><b><i>v</i></b>. The classical result is recovered rather than discarded.</p><p>The force definition</p><span class=\"fl-display\">\\mathbf F=\\frac{d\\mathbf p}{dt}</span><p>remains useful, but <b><i>F</i></b> is not generally parallel to acceleration. For acceleration parallel to velocity,</p><span class=\"fl-display\">F_\\parallel=\\gamma^3ma_\\parallel</span><p>while for perpendicular acceleration,</p><span class=\"fl-display\">F_\\perp=\\gamma ma_\\perp</span><p>This anisotropy is one reason modern treatments avoid interpreting <i>γ m</i> as a universal velocity-dependent mass.</p>",
    "heading": "Momentum and the low-speed limit"
   },
   {
    "body": "<p>The power delivered is</p><span class=\"fl-display\">\\frac{dE}{dt}=\\mathbf F\\cdot \\mathbf v</span><p>Integration gives</p><span class=\"fl-display\">E=\\gamma mc^2,\\quad K=E-mc^2=(\\gamma-1)mc^2</span><p>For <i>v&lt;&lt; c</i>,</p><span class=\"fl-display\">K\\approx\\frac12mv^2+\\frac38m\\frac{v^4}{c^2}+\\cdots</span><p>Energy grows without bound as <i>v→ c</i>. A finite force can keep increasing momentum and energy, but it cannot accelerate a massive particle through <i>c</i>.</p>",
    "heading": "Work and energy"
   },
   {
    "body": "<p>Consider a straight push parallel to the velocity. During a small displacement <span class=\"fl-inline\">dx=v\\,dt</span>, work adds kinetic energy <span class=\"fl-inline\">dK=F\\,dx=v\\,dp</span>. In differentiating <span class=\"fl-inline\">p=m\\gamma v</span>, the factor <span class=\"fl-inline\">\\gamma</span> varies too.</p><span class=\"fl-display\">\\frac{d\\gamma}{dv}=\\frac{\\gamma^3 v}{c^2},\\qquad \\frac{dp}{dv}=m\\gamma^3.</span><p>Substituting into the work increment gives</p><span class=\"fl-display\">dK=m\\gamma^3 v\\,dv=mc^2\\,d\\gamma.</span><p>The lower limit for a particle initially at rest is <span class=\"fl-inline\">\\gamma=1</span>. Integrating gives <span class=\"fl-inline\">K=mc^2(\\gamma-1)</span>. Expanding <span class=\"fl-inline\">\\gamma</span> at small speed recovers <span class=\"fl-inline\">mv^2/2</span>. The work calculation determines an energy difference. The four-momentum identifies the additional rest term <span class=\"fl-inline\">mc^2</span> in the total energy.</p>",
    "heading": "Integrating the work without guessing the energy"
   },
   {
    "body": "<p><b>Problem.</b> A particle of invariant mass <span class=\"fl-inline\">m</span> moves at <span class=\"fl-inline\">0.80c</span>. Find its momentum, total energy and kinetic energy. Check the result independently of the rounded numbers.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">\\beta=4/5</span>. Then <span class=\"fl-inline\">1-\\beta^2=9/25</span>, so <span class=\"fl-inline\">\\gamma=5/3</span>. The momentum is <span class=\"fl-inline\">m</span> times <span class=\"fl-inline\">\\gamma v</span>,</p><span class=\"fl-display\">p=\\gamma mv=\\frac53m(0.80c)\\approx1.333\\,mc</span><p>The total energy includes the rest energy,</p><span class=\"fl-display\">E=\\gamma mc^2\\approx1.667\\,mc^2</span><p>Subtracting <span class=\"fl-inline\">mc^2</span> gives the energy supplied to bring the particle from rest to this speed,</p><span class=\"fl-display\">K=(\\gamma-1)mc^2\\approx0.667\\,mc^2</span><p>The quoted decimal values give the invariant to their working precision,</p><span class=\"fl-display\">\\frac{E^2}{c^2}-p^2\\approx(1.667^2-1.333^2)m^2c^2\\approx1.00\\,m^2c^2</span><p>Keeping the fractions instead gives <span class=\"fl-inline\">E/(mc^2)=5/3</span> and <span class=\"fl-inline\">p/(mc)=4/3</span>. Their squared difference is <span class=\"fl-inline\">(25-16)/9=1</span> exactly. Using the kinetic energy in this check would give the wrong sign.</p>",
    "heading": "Worked Example 11 - Momentum and kinetic energy at 0.80c",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An electron initially at rest gains energy through a potential difference of magnitude <span class=\"fl-inline\">1.00\\,\\mathrm{MV}</span>. Find its speed, using <span class=\"fl-inline\">m_ec^2=0.511\\,\\mathrm{MeV}</span> and neglecting radiation.</p><p><b>Solution.</b> The electron moves in the accelerating direction, toward higher electric potential. Since its charge is <span class=\"fl-inline\">-e</span>, the gain in kinetic energy is <span class=\"fl-inline\">-\\Delta U=e\\Delta V=1.00\\,\\mathrm{MeV}</span>. Add its rest energy before forming the Lorentz factor,</p><span class=\"fl-display\">\\gamma=1+\\frac K{m_ec^2}=1+\\frac{1.00}{0.511}\\approx2.957</span><p>Now invert <span class=\"fl-inline\">\\gamma^{-2}=1-\\beta^2</span>,</p><span class=\"fl-display\">\\beta=\\sqrt{1-\\frac1{\\gamma^2}}\\approx0.941</span><p>The speed is about <span class=\"fl-inline\">0.941c</span>. At this energy the classical estimate <span class=\"fl-inline\">v/c=\\sqrt{2K/(m_ec^2)}\\simeq1.98</span> is outside its domain. Additional work can always increase <span class=\"fl-inline\">\\gamma</span> while the speed stays below <span class=\"fl-inline\">c</span>.</p>",
    "heading": "Worked Example 12 - Electron accelerated through a potential",
    "kind": "example"
   },
   {
    "body": "<p>A constant force acts along the direction of motion of a massive particle. Does it produce constant acceleration in the laboratory?</p>",
    "heading": "Concept check 8",
    "kind": "check",
    "answer": "<p>In one dimension <span class=\"fl-inline\">dp/dv=m\\gamma^3</span>, so the chain rule gives</p><span class=\"fl-display\">F=\\frac{dp}{dt}=m\\gamma^3\\frac{dv}{dt}.</span><p>Momentum grows linearly with time. The coordinate acceleration <span class=\"fl-inline\">F/(m\\gamma^3)</span> decreases as the particle gains speed. At low speed the factor <span class=\"fl-inline\">\\gamma^3</span> approaches one.</p>"
   },
   {
    "heading": "Worked example 12A - The same impulse at two different speeds",
    "kind": "example",
    "body": "<p><b>Problem.</b> Two particles of the same mass receive identical forward impulses <span class=\"fl-inline\">mc</span>. One starts from rest and the other already has momentum <span class=\"fl-inline\">mc</span> in the direction of the impulse. Compare their changes of speed.</p><p><b>Solution.</b> The final momenta are <span class=\"fl-inline\">mc</span> and <span class=\"fl-inline\">2mc</span>. From <span class=\"fl-inline\">E^2=p^2c^2+m^2c^4</span> and <span class=\"fl-inline\">v=pc^2/E</span> we get</p><span class=\"fl-display\">\\frac vc=\\frac{p/(mc)}{\\sqrt{1+[p/(mc)]^2}}.</span><p>The first particle gains <span class=\"fl-inline\">c/\\sqrt2\\simeq0.707c</span>. The second starts at <span class=\"fl-inline\">c/\\sqrt2</span> and finishes at <span class=\"fl-inline\">2c/\\sqrt5</span>, so its gain is only</p><span class=\"fl-display\">\\Delta v_2=c\\left(\\frac2{\\sqrt5}-\\frac1{\\sqrt2}\\right)\\simeq0.187c.</span><p>The equal impulses give equal changes of momentum. The larger starting momentum makes the second speed less sensitive to the same impulse.</p>"
   },
   {
    "heading": "Self-check · Work at equal impulse",
    "kind": "check",
    "body": "<p>Which particle in the example gains more kinetic energy? Express both gains in units of <span class=\"fl-inline\">mc^2</span>.</p>",
    "answer": "<p>The total energies at <span class=\"fl-inline\">p=0,mc,2mc</span> are <span class=\"fl-inline\">mc^2</span> times <span class=\"fl-inline\">1,\\sqrt2,\\sqrt5</span>. The rest terms cancel in the differences. The first gain is <span class=\"fl-inline\">\\sqrt2-1\\simeq0.414</span> and the second is <span class=\"fl-inline\">\\sqrt5-\\sqrt2\\simeq0.822</span>. Since <span class=\"fl-inline\">dK=v\\,dp</span>, an equal momentum interval transfers more energy at the higher speeds.</p>"
   }
  ]
 },
 {
  "id": "9",
  "title": "Equivalence of mass and energy",
  "page": 20,
  "groups": [
   {
    "body": "<p>Even a particle at rest has energy</p><span class=\"fl-display\">E_0=mc^2</span><p>This does not mean ordinary matter spontaneously releases all rest energy. Energy release depends on a transition to a lower-energy final state while conserving total four-momentum and other relevant quantities.</p><p>The invariant mass of a system includes internal energy measured in the system's center-of-momentum frame. Heating a sealed box increases its mass by</p><span class=\"fl-display\">\\Delta m=\\frac{\\Delta E_{\\mathrm{internal}}}{c^2}</span><p>Binding a system can reduce its mass because the bound state has lower total energy than the separated constituents. Nuclear mass defect, chemical binding, excitation energy, and thermal energy all obey the same principle.</p>",
    "heading": "Rest energy and system mass"
   },
   {
    "body": "<p>Older texts sometimes define \"relativistic mass\" <i>m<sub>rel</sub>=γ m</i>, allowing <i>E=m<sub>rel</sub>c<sup>2</sup></i> and <b><i>p</i></b><i>=m<sub>rel</sub></i><b><i>v</i></b>. The language is algebraically possible but can obscure the invariant geometric role of mass and the direction-dependent force-acceleration relation. Modern particle physics normally keeps <i>m</i> invariant and lets energy and momentum change with frame.</p>",
    "heading": "Relativistic mass language"
   },
   {
    "body": "<p>A battery stores <i>3.60×10<sup>6</sup> J</i>, one kilowatt-hour. Its mass increase is</p><span class=\"fl-display\">\\Delta m=\\frac{3.60\\times10^6}{(2.9979\\times10^8)^2}\\approx4.01\\times10^{-11}\\ \\mathrm{kg}</span><p>This is about <i>40</i> nanograms. The small value explains why ordinary chemical mass changes are hard to weigh, but it is not zero.</p>",
    "heading": "Worked Example 13 - Mass equivalent of electrical energy",
    "kind": "example"
   },
   {
    "body": "<p>An electron and a positron annihilate in empty space with negligible kinetic energy in their center-of-momentum frame. Their total momentum vanishes and their combined energy is</p><span class=\"fl-display\">E_{\\mathrm{initial}}=2m_ec^2=1.022\\ \\mathrm{MeV}</span><p>A single photon carrying this energy would also carry momentum of magnitude <span class=\"fl-inline\">E_{\\rm initial}/c</span>. For a two-photon final state, <span class=\"fl-inline\">\\mathbf p_1+\\mathbf p_2=0</span> requires opposite directions and equal magnitudes. Since <span class=\"fl-inline\">E_i=c|\\mathbf p_i|</span>, the photons divide the energy equally.</p><span class=\"fl-display\">E_\\gamma=0.511\\ \\mathrm{MeV}</span><p>This equality refers to the pair's rest frame. A moving observer can measure different photon energies while agreeing on the invariant mass.</p>",
    "heading": "Worked Example 14 - Electron-positron annihilation at rest",
    "kind": "example"
   },
   {
    "body": "<p>Suppose a nucleus has mass <i>0.200 u</i> less than the sum of its separated nucleons. Using <i>1 u c<sup>2</sup>=931.5 MeV</i>,</p><span class=\"fl-display\">B=(0.200)(931.5)=186.3\\ \\mathrm{MeV}</span><p>The bound nucleus is lighter because energy was released during formation. To separate it completely, at least <i>186.3 MeV</i> must be supplied, apart from recoil details.</p><p><b>Reasonableness check.</b> A positive binding energy corresponds to a negative change in system mass relative to separated constituents.</p><p><b>Misconception - Mass alone and energy alone are separately conserved in every reaction.</b> The conserved relativistic quantity is total four-momentum. Invariant mass of a composite system can change when internal energy or radiation changes, while total energy and momentum remain conserved.</p>",
    "heading": "Worked Example 15 - Binding energy from a mass deficit",
    "kind": "example"
   },
   {
    "body": "<p>Two identical photons, each of energy <span class=\"fl-inline\">E</span>, travel in opposite directions. What is the invariant mass of the pair? What changes if they travel side by side in the same direction?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Add momenta as vectors before taking their magnitude. In both arrangements the total energy is <span class=\"fl-inline\">2E</span>. The system mass obeys</p><span class=\"fl-display\">M^2c^4=(2E)^2-c^2|\\mathbf p_1+\\mathbf p_2|^2.</span><p>Opposite momenta cancel, so the pair has a rest frame and <span class=\"fl-inline\">M=2E/c^2</span>. Parallel momenta add to magnitude <span class=\"fl-inline\">2E/c</span>, so the second term cancels the first and <span class=\"fl-inline\">M=0</span>. The individual photons have zero invariant mass in both cases.</p>"
   },
   {
    "heading": "Worked Example 15A · Annihilation in a moving detector frame",
    "kind": "example",
    "body": "<p>In a laboratory the pair's center of momentum travels at <span class=\"fl-inline\">0.60c</span> along <span class=\"fl-inline\">+x</span>. One annihilation photon leaves along the motion and one against it. Find the laboratory energies without transforming the photon directions.</p><p><b>Solution.</b> Take <span class=\"fl-inline\">Mc^2=1.022\\ \\mathrm{MeV}</span> and <span class=\"fl-inline\">\\gamma=1.25</span>. The total laboratory energy and momentum are</p><span class=\"fl-display\">E=\\gamma Mc^2=1.2775\\ \\mathrm{MeV},</span><span class=\"fl-display\">p_xc=0.60E=0.7665\\ \\mathrm{MeV}.</span><p>Add the photon energies to obtain <span class=\"fl-inline\">E</span> and subtract them to obtain <span class=\"fl-inline\">p_xc</span>. Solving these two equations gives</p><span class=\"fl-display\">E_+=\\frac{E+p_xc}{2}=1.022\\ \\mathrm{MeV},</span><span class=\"fl-display\">E_-=\\frac{E-p_xc}{2}=0.2555\\ \\mathrm{MeV}.</span><p>The forward photon carries four times the energy of the backward one. The positive momentum difference accounts for the initial motion.</p>"
   },
   {
    "heading": "Self-check · Recovering the original pair",
    "kind": "check",
    "body": "<p>Two photons arrive from opposite directions with energies <span class=\"fl-inline\">1.022</span> and <span class=\"fl-inline\">0.2555\\ \\mathrm{MeV}</span>. Which combination of the readings gives their invariant mass energy?</p>",
    "answer": "<p>Use the sum for energy and the difference for momentum times <span class=\"fl-inline\">c</span>. Their squared difference leaves only a cross term.</p><span class=\"fl-display\">M^2c^4=(E_++E_-)^2-(E_+-E_-)^2=4E_+E_-.</span><p>Thus <span class=\"fl-inline\">Mc^2=2\\sqrt{E_+E_-}=1.022\\ \\mathrm{MeV}</span>. The sum alone includes kinetic energy of the moving system.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 22,
  "groups": [
   {
    "heading": "Deeper development and transfer",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>It is useful to see which assumptions do the work. Homogeneity means that shifting every event by the same amount cannot change the transformation rule, so the mapping between inertial coordinates is linear. Isotropy means that empty space has no preferred transverse direction. Standard configuration and the motion of the <i>S'</i> origin require <i>x'=0</i> when <i>x=vt</i>, so one may begin with</p><span class=\"fl-display\">x'=A(v)(x-vt)</span><p>The inverse must have the same form with <i>v→-v</i>:</p><span class=\"fl-display\">x=A(v)(x'+vt')</span><p>Now require a light pulse emitted at the common origin to satisfy <i>x=ct</i> and <i>x'=ct'</i>. A pulse sent in the negative direction must likewise satisfy <i>x=-ct</i> and <i>x'=-ct'</i>. Solving these conditions fixes both the time mixing and</p><span class=\"fl-display\">A(v)=\\gamma</span><p>The result is not obtained by declaring clocks slow or rods short in advance. Time dilation, contraction, and simultaneity follow from one coordinate transformation. This logical order matters: using those effects to \"derive\" the transformation and then using the transformation to prove the same effects would be circular unless independent assumptions were stated.</p><p>The transformation has a group property. Applying a boost from <i>S</i> to <i>S'</i>, then another collinear boost from <i>S'</i> to <i>S''</i>, produces another Lorentz boost rather than a different kind of rule. The combined speed is not <i>v+w</i>, but</p><span class=\"fl-display\">u=\\frac{v+w}{1+vw/c^2}</span><p>This structure guarantees that combining two subluminal inertial motions remains subluminal and that <i>c</i> is a fixed point.</p>",
    "heading": "Why the Lorentz transformation has its particular form"
   },
   {
    "body": "<p>Frame <i>S'</i> moves at <i>0.60c</i> relative to <i>S</i>, and <i>S''</i> moves at <i>0.60c</i> relative to <i>S'</i>, in the same direction. The speed of <i>S''</i> relative to <i>S</i> is</p><span class=\"fl-display\">u=\\frac{0.60c+0.60c}{1+0.60^2}=\\frac{1.20}{1.36}c\\approx0.882c</span><p>Galilean addition would give <i>1.20c</i>, which violates the invariant-speed structure. The relativistic result is below <i>c</i>, larger than either individual speed, and symmetric in the two inputs.</p><p>The combined Lorentz factor can also be checked:</p><span class=\"fl-display\">\\gamma_u=\\gamma_v\\gamma_w(1+\\beta_v\\beta_w)=(1.25)^2(1.36)=2.125</span><p>Using <i>u=0.882c</i> directly gives <i>γ<sub>u</sub>≈2.13</i>, agreeing within rounding.</p>",
    "heading": "Worked Example 16 - Two successive boosts",
    "kind": "example"
   },
   {
    "body": "<p>A coordinate system is more than labels drawn on paper. An inertial observer can imagine a lattice of clocks at rest in the frame, synchronized by a stated procedure. Each event receives the reading of the local clock and the position of that clock. Alternatively, one observer can assign radar coordinates by sending a pulse at time <i>t<sub>1</sub></i>, receiving the echo at <i>t<sub>2</sub></i>, and defining the event time and distance by</p><span class=\"fl-display\">t_{\\mathrm{radar}}=\\frac{t_1+t_2}2,\\quad r_{\\mathrm{radar}}=\\frac{c(t_2-t_1)}2</span><p>These definitions expose a common mistake: a coordinate time at a distant event is not automatically the reading of the observer's wristwatch at reception. Signal travel time must be removed. Relativity does not confuse observation delay with the transformation of events; it explicitly models both.</p><p>The one-way speed of light between distant clocks depends on how those clocks are synchronized. Einstein synchronization makes it isotropic and equal to <i>c</i>. The round-trip speed can be measured with one clock and is convention-independent in the relevant sense. The conventional element in synchronization does not make the theory empty: once a convention is fixed, measurable predictions for closed experiments, particle collisions, clock reunions, and interferometer phases are unambiguous.</p>",
    "heading": "Coordinates, measurements, and radar distance"
   },
   {
    "body": "<p>Interferometers compare phase, not merely arrival times read from a stopwatch. A beam splitter sends coherent light down perpendicular arms. After reflection, the beams recombine. A change in relative optical phase moves bright and dark fringes. Rotating the apparatus was valuable because an ether-wind signal should change with orientation, while many fixed construction offsets would not.</p><p>Real experiments require controls. Temperature changes alter arm lengths and refractive index. Vibration changes mirror positions. Air flow changes optical path. Source drift changes wavelength. A persuasive null result therefore needs calibration, reversal, uncertainty analysis, and a predicted signal signature. Michelson and Morley's result became influential because the expected simple-ether signal was not merely small; it was tied to an orientation pattern that could be sought repeatedly.</p><p>The Lorentz transformation makes the null result natural. One may describe the apparatus in its own inertial frame, where both arms are stationary and light has speed <i>c</i> in every direction. Both round-trip times are <i>2L/c</i> for equal proper arm lengths. No special dynamical contraction hypothesis has to be attached to an independently privileged ether frame.</p>",
    "heading": "Michelson-Morley as experimental reasoning"
   },
   {
    "body": "<p>Before Einstein's kinematic interpretation, FitzGerald and Lorentz proposed that motion through the ether physically shortened the arm parallel to the motion. If its rest length is <i>L<sub>0</sub></i>, assign the ether-frame parallel length</p><span class=\"fl-display\">L_\\parallel=L_0\\sqrt{1-\\beta^2}=\\frac{L_0}\\gamma</span><p>The classical parallel time becomes</p><span class=\"fl-display\">t_\\parallel=\\frac{2L_\\parallel/c}{1-\\beta^2}=\\frac{2L_0/c}{\\sqrt{1-\\beta^2}}</span><p>The transverse time for an uncontracted transverse arm is</p><span class=\"fl-display\">t_\\perp=\\frac{2L_0/c}{\\sqrt{1-\\beta^2}}</span><p>The times match and the expected fringe shift disappears. Algebraically, the hypothesis supplies exactly the needed factor. Historically it was a serious dynamical response to the null result, not a careless guess.</p><p>Special relativity changes the interpretation. There is no privileged ether frame in which contraction is a one-sided material reaction. Every inertial frame uses the same Lorentz geometry, and moving length is defined by simultaneous endpoint events in that frame. Contraction becomes one consequence of the same transformation that yields time dilation, simultaneity, electromagnetic covariance, and relativistic dynamics.</p><p>This historical progression illustrates underdetermination: one null experiment can sometimes be accommodated by more than one theoretical story. Symmetry, explanatory unity, new predictions, and consistency across clocks, particles, fields, and reactions help distinguish the theories. Einstein's formulation did more than append a contraction factor; it reorganized the meanings of space and time measurements.</p>",
    "heading": "The Lorentz-FitzGerald contraction account"
   },
   {
    "body": "<p>For motion along <i>x</i>,</p><span class=\"fl-display\">d\\tau=dt\\sqrt{1-\\frac{v(t)^2}{c^2}}</span><p>If speed changes, one cannot multiply a single <i>γ</i> by the total duration unless the speed is constant. The elapsed time on a clock following an arbitrary timelike path is</p><span class=\"fl-display\">\\tau=\\int\\sqrt{1-\\frac{v(t)^2}{c^2}}\\,dt</span><p>This makes proper time analogous to a path length, but Minkowski geometry reverses an important Euclidean intuition. Between two fixed timelike-separated events in flat spacetime, the inertial straight worldline has the greatest proper time. A path involving speed changes accumulates less. This fact underlies the twin effect without requiring any mysterious biological change.</p>",
    "heading": "Proper time as path length in spacetime"
   },
   {
    "body": "<p>A probe travels for <i>3.00</i> hours in an Earth frame at <i>0.60c</i>, then for <i>4.00</i> hours at <i>0.80c</i>. Ignore the brief acceleration between segments.</p><p>For <i>0.60c</i>, <i>γ=1.25</i>, so</p><span class=\"fl-display\">\\Delta\\tau_1=\\frac{3.00}{1.25}=2.40\\ \\mathrm h</span><p>For <i>0.80c</i>, <i>γ=1.667</i>, so</p><span class=\"fl-display\">\\Delta\\tau_2\\approx\\frac{4.00}{1.667}\\approx2.40\\ \\mathrm h</span><p>The probe accumulates</p><span class=\"fl-display\">\\tau=4.80\\ \\mathrm h</span><p>while Earth accumulates <i>7.00 h</i>. Averaging the speeds first would be wrong because <i>1/γ</i> is nonlinear. The integral or piecewise sum is the correct method.</p>",
    "heading": "Worked Example 17 - Piecewise proper time",
    "kind": "example"
   },
   {
    "body": "<p>Suppose a pole has proper length greater than a barn's proper length. In the barn frame, a sufficiently fast pole is contracted, so both ends can momentarily lie inside. In the pole frame, the barn is contracted, so it cannot enclose the pole at one pole-frame time. The resolution is relativity of simultaneity. \"Close both doors simultaneously\" describes different event pairs in the two frames.</p><p>No physical contradiction occurs if doors close briefly and reopen in the barn frame: in the pole frame, the front door closes and reopens before the rear door closes. If one changes the scenario by locking both doors and stopping the pole, stresses and signals propagate through the material; the simple inertial length-contraction formula alone no longer describes the acceleration and deformation.</p><p>This example teaches a general method. When two frames appear to give mutually exclusive statements about an extended object, list the relevant endpoint events. Transform those events. Usually, the disagreement concerns simultaneity rather than whether one specific event occurred.</p>",
    "heading": "Length contraction and the pole-barn lesson"
   },
   {
    "body": "<p>A pole has proper length <i>L<sub>0</sub>=20.0 m</i>, and a barn has proper length <i>12.0 m</i>. What minimum speed makes the pole's barn-frame length no more than <i>12.0 m</i>?</p><span class=\"fl-display\">\\frac{L_0}\\gamma\\le12.0\\quad\\Rightarrow\\quad\\gamma\\ge\\frac{20.0}{12.0}\\approx1.667</span><p>Thus</p><span class=\"fl-display\">\\beta=\\sqrt{1-\\frac1{\\gamma^2}}\\approx\\sqrt{1-\\frac1{1.667^2}}\\approx0.800</span><p>At <i>0.800c</i>, the barn frame measures the pole as <i>12.0 m</i>. This does not mean the pole frame measures itself contracted. It means the barn-frame simultaneous endpoint events are not simultaneous in the pole frame.</p>",
    "heading": "Worked Example 18 - A pole that fits momentarily",
    "kind": "example"
   },
   {
    "body": "<p>For two events separated along <i>x</i>, the speed required to make them simultaneous is</p><span class=\"fl-display\">v_{\\mathrm{sim}}=\\frac{c^2\\Delta t}{\\Delta x}</span><p>This is physically allowed only if <i>|v<sub>sim</sub>|&lt;c</i>, equivalent to <i>|cΔ t|&lt;|Δ x|</i>, the spacelike condition.</p><p>The speed required to make them occur at the same position is</p><span class=\"fl-display\">v_{\\text{same place}}=\\frac{\\Delta x}{\\Delta t}</span><p>This is allowed only if <i>|Δ x/Δ t|&lt;c</i>, the timelike condition. A lightlike pair would require exactly <i>c</i> for either construction, which no material inertial frame can attain.</p><p>These results provide a fast diagnostic:</p><ul><li>timelike: a same-place frame exists, but no simultaneous frame;</li><li>spacelike: a simultaneous frame exists, but no same-place subluminal frame;</li><li>lightlike: neither material rest frame exists, and every observer agrees on zero interval.</li></ul>",
    "heading": "Causal classification in algebraic form"
   },
   {
    "body": "<p>The temporal and longitudinal components of any four-vector transform like <i>ct</i> and <i>x</i>. For</p><span class=\"fl-display\">A^\\mu=(A^0,A^1,A^2,A^3)</span><p>a boost along <i>x</i> gives</p><span class=\"fl-display\">{A'}^0=\\gamma(A^0-\\beta A^1),\\quad {A'}^1=\\gamma(A^1-\\beta A^0)</span><span class=\"fl-display\">{A'}^2=A^2,\\quad {A'}^3=A^3</span><p>The signs correspond to the <i>(+,-,-,-)</i> convention and the chosen transformation direction. The invariant is</p><span class=\"fl-display\">A^\\mu A_\\mu=(A^0)^2-(A^1)^2-(A^2)^2-(A^3)^2</span>",
    "heading": "Four-vector component transformations"
   },
   {
    "body": "<p>An ordinary Euclidean rotation mixes <i>x</i> and <i>y</i> while preserving <i>x<sup>2</sup>+y<sup>2</sup></i>:</p><span class=\"fl-display\">x'=x\\cos\\theta+y\\sin\\theta,\\quad y'=-x\\sin\\theta+y\\cos\\theta</span><p>A Lorentz boost mixes <i>ct</i> and <i>x</i> while preserving <i>c<sup>2</sup>t<sup>2</sup>-x<sup>2</sup></i>. Introduce rapidity <i>φ</i>:</p><span class=\"fl-display\">\\tanh\\phi=\\beta,\\quad \\cosh\\phi=\\gamma,\\quad \\sinh\\phi=\\gamma\\beta</span><p>Then the boost is</p><span class=\"fl-display\">ct'=ct\\cosh\\phi-x\\sinh\\phi</span><span class=\"fl-display\">x'=x\\cosh\\phi-ct\\sinh\\phi</span><p>This is a hyperbolic rotation. The analogy explains the four-vector viewpoint: an object remains geometrically the same while observer axes change its components. The sign difference in the invariant requires hyperbolic functions rather than ordinary sine and cosine.</p><p>Successive collinear rapidities add:</p><span class=\"fl-display\">\\phi_{\\mathrm{total}}=\\phi_1+\\phi_2</span><p>Taking the hyperbolic tangent gives</p><span class=\"fl-display\">\\beta_{\\mathrm{total}}=\\frac{\\beta_1+\\beta_2}{1+\\beta_1\\beta_2}</span><p>the relativistic velocity-addition law. Nonlinear ordinary velocity addition is therefore linear addition in a more natural boost parameter.</p><p>The rotation analogy has a boundary. A finite Lorentz boost cannot rotate a timelike axis through the light cone into a spacelike direction. Timelike, lightlike, and spacelike classes remain distinct.</p>",
    "heading": "Lorentz boosts as spacetime rotations"
   },
   {
    "body": "<p>For <i>β=0.60</i>,</p><span class=\"fl-display\">\\phi=\\operatorname{artanh}(0.60)=\\frac12\\ln\\left(\\frac{1+0.60}{1-0.60}\\right)=\\frac12\\ln4\\approx0.693</span><p>Two identical boosts have total rapidity <i>1.386</i>, hence</p><span class=\"fl-display\">\\beta_{\\mathrm{total}}\\approx\\tanh(1.386)\\approx0.882</span><p>This matches direct velocity addition. No finite sum of finite rapidities gives a material speed greater than <i>c</i>.</p><p>For four-momentum, <i>A<sup>0</sup>=E/c</i> and <i>A<sup>1</sup>=p<sub>x</sub></i>, so</p><span class=\"fl-display\">E'=\\gamma(E-vp_x)</span><span class=\"fl-display\">p'_x=\\gamma\\left(p_x-\\frac{vE}{c^2}\\right)</span><p>These equations show explicitly that energy and momentum are frame-dependent components of one object.</p>",
    "heading": "Worked Example 19A - Rapidity for two boosts",
    "kind": "example"
   },
   {
    "body": "<p>A photon moves along <i>+x</i> in <i>S</i> with energy <i>E</i>, so <i>p<sub>x</sub>=E/c</i>. An observer moves along <i>+x</i> at <i>0.60c</i>. Then</p><span class=\"fl-display\">E'=\\gamma(E-vp_x)=1.25E(1-0.60)=0.500E</span><p>The observer moving with the photon direction measures a redshift by a factor <i>1/2</i>. Momentum remains <i>p<sub>x</sub>'=E'/c</i>, so the photon stays massless:</p><span class=\"fl-display\">(E')^2-(p')^2c^2=0</span><p>An observer moving toward the photon would use <i>v&lt;0</i> and measure a blueshift.</p>",
    "heading": "Worked Example 19 - Transforming photon energy",
    "kind": "example"
   },
   {
    "body": "<p>Starting from <b><i>p</i></b><i>=γ m</i><b><i>v</i></b>, differentiate carefully. For one-dimensional motion,</p><span class=\"fl-display\">\\frac{dp}{dt}=m\\frac{d(\\gamma v)}{dt}=\\gamma^3ma</span><p>Thus a constant coordinate force does not produce constant coordinate acceleration:</p><span class=\"fl-display\">a=\\frac F{\\gamma^3m}</span><p>As speed approaches <i>c</i>, <i>γ</i> grows and coordinate acceleration approaches zero, although momentum and energy continue to increase.</p><p>For a force perpendicular to velocity, the speed may remain constant while direction changes. The momentum magnitude is <i>γ mv</i>, and the transverse relation becomes <i>F<sub>⊥</sub>=γ ma<sub>⊥</sub></i>. Accelerator magnets exploit this by bending high-energy particle beams; the required magnetic rigidity depends on momentum, not merely classical <i>mv</i>.</p>",
    "heading": "Relativistic force and acceleration"
   },
   {
    "body": "<p>A particle has momentum <i>p=3.00 mc</i>. Its total energy is</p><span class=\"fl-display\">E=\\sqrt{p^2c^2+m^2c^4}=mc^2\\sqrt{3.00^2+1}=\\sqrt{10}\\,mc^2\\approx3.162\\,mc^2</span><p>Its kinetic energy is</p><span class=\"fl-display\">K=E-mc^2\\approx2.162\\,mc^2</span><p>Its speed follows from <i>pc/E=v/c<sup>2</sup></i> rearranged as</p><span class=\"fl-display\">\\beta=\\frac{pc}E\\approx\\frac{3.00}{3.162}\\approx0.949</span><p>The answer is below <i>c</i> and has <i>γ=E/(mc<sup>2</sup>)=3.162</i>, consistent with <i>γβ=3.00</i>.</p>",
    "heading": "Worked Example 20 - Energy from measured momentum",
    "kind": "example"
   },
   {
    "body": "<p>The invariant mass of several particles is not generally the sum of their individual invariant masses. Add their four-momenta:</p><span class=\"fl-display\">P^\\mu_{\\mathrm{tot}}=\\left(\\frac{E_{\\mathrm{tot}}}c,\\mathbf P_{\\mathrm{tot}}\\right)</span><p>Then define system mass <i>M</i> by</p><span class=\"fl-display\">M^2c^4=E_{\\mathrm{tot}}^2-P_{\\mathrm{tot}}^2c^2</span><p>Two photons individually have zero invariant mass, yet a two-photon system can have positive invariant mass if the photon momenta do not point in the same direction. In their center-of-momentum frame, total momentum is zero and all total energy contributes to <i>Mc<sup>2</sup></i>.</p>",
    "heading": "Composite systems and invariant mass"
   },
   {
    "body": "<p>Two photons each have energy <i>2.00 MeV</i> and travel in opposite directions. Total momentum is zero, while total energy is <i>4.00 MeV</i>. Therefore</p><span class=\"fl-display\">Mc^2=E_{\\mathrm{tot}}=4.00\\ \\mathrm{MeV}</span><p>so</p><span class=\"fl-display\">M=4.00\\ \\mathrm{MeV}/c^2</span><p>If the same photons traveled in exactly the same direction, then <i>P<sub>tot</sub>c=E<sub>tot</sub></i> and the system invariant mass would be zero. System mass depends on the energy-momentum geometry, not just a list of particle rest masses.</p>",
    "heading": "Worked Example 21 - Invariant mass of two photons",
    "kind": "example"
   },
   {
    "body": "<p>For any isolated reaction,</p><span class=\"fl-display\">\\sum p^\\mu_{\\mathrm{initial}}=\\sum p^\\mu_{\\mathrm{final}}</span><p>This single equation includes energy and all three momentum components. A reaction permitted by energy alone may still be impossible because momentum cannot be conserved. Threshold energies in fixed-target collisions are often much larger than the rest-energy increase because some final kinetic energy is required to carry momentum. Colliding beams are efficient because equal and opposite momenta can make the laboratory the center-of-momentum frame.</p><p>Mass-energy equivalence is therefore not a conversion slogan detached from dynamics. It is part of four-momentum conservation. Nuclear fission, fusion, particle creation, annihilation, heating, and chemical binding all obey the same framework, despite their very different energy scales.</p>",
    "heading": "Energy bookkeeping in reactions"
   },
   {
    "heading": "A unified problem-solving method",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Time dilation, length contraction, and simultaneity are statements about selected pairs of events. Write what physically happens at each event before choosing a formula.</p>",
    "heading": "Step 1: Name the events"
   },
   {
    "body": "<p>Proper time belongs to one clock present at both events. Proper length belongs to the object's rest frame. Invariant mass belongs to the particle or complete system. Mark these with <i>τ</i>, <i>L<sub>0</sub></i>, and <i>m</i>.</p>",
    "heading": "Step 2: Identify proper quantities"
   },
   {
    "body": "<p>If <i>S'</i> moves at <i>+v</i> relative to <i>S</i>, use</p><span class=\"fl-display\">x'=\\gamma(x-vt),\\quad t'=\\gamma\\left(t-\\frac{vx}{c^2}\\right)</span><p>Use <i>v→-v</i> for the inverse. Do not change signs by intuition after substitution.</p>",
    "heading": "Step 3: Choose the transformation direction"
   },
   {
    "body": "<p>Compute</p><span class=\"fl-display\">\\Delta s^2=c^2\\Delta t^2-|\\Delta \\mathbf r|^2</span><p>The sign tells you which special frame may exist and whether event order can change.</p>",
    "heading": "Step 4: Check the interval"
   },
   {
    "body": "<p>For a particle,</p><span class=\"fl-display\">E^2-p^2c^2=m^2c^4</span><p>For a system, add total energy and total momentum first, then find the system invariant mass.</p>",
    "heading": "Step 5: Use invariant mass-energy relations"
   },
   {
    "body": "<p>Set <i>v=0</i>, expand for <i>v&lt;&lt; c</i>, check that speeds stay below <i>c</i>, and verify that <i>vx/c<sup>2</sup></i> has time units. A result that fails a simple limit is not repaired by more decimal places.</p>",
    "heading": "Step 6: Test limits and units"
   },
   {
    "body": "<p>Special relativity is supported by a network of experiments rather than one celebrated observation. Particle accelerators use relativistic momentum to determine magnetic bending and collision energy. Unstable particles survive distances predicted by proper time. Atomic and optical clocks flown or transported along different paths accumulate the predicted differences after gravitational effects are modeled. Nuclear and particle reactions conserve four-momentum and exhibit mass-energy accounting. Electromagnetic resonators, spectroscopy, and high-energy observations test whether Lorentz symmetry depends on direction, speed, particle type, or time.</p><p>These tests probe different logical parts of the theory. Michelson-Morley-type experiments test directional dependence of light propagation and resonator frequencies. Ives-Stilwell-type spectroscopy tests the relativistic Doppler relation and time-dilation factor. Accelerator measurements test energy-momentum transformations. Clock transport tests integrated proper time. Reaction thresholds test system invariant mass and conservation. Agreement across distinct methods is stronger than repeating one apparatus many times because unrelated systematic effects are unlikely to imitate every signature.</p><p>Experimental claims require a model of the instrument and environment. A clock comparison on Earth must account for gravitational potential, motion, temperature sensitivity, signal-path delay, and calibration drift. A resonator test must model thermal expansion and orientation-dependent stress. A particle-lifetime measurement must distinguish decay probability from detector acceptance. Relativity predicts the spacetime relation; an experiment still needs careful inference from raw signals.</p>",
    "heading": "Evidence, applicability, and experimental discipline",
    "major": true
   },
   {
    "body": "<p>For <i>β=0.0100</i>,</p><span class=\"fl-display\">\\gamma=\\frac1{\\sqrt{1-10^{-4}}}\\approx1.000050</span><p>The leading fractional time-dilation correction is about</p><span class=\"fl-display\">\\gamma-1\\approx5.00\\times10^{-5}</span><p>Over one second this corresponds to <i>50 μs</i>, which is small for an ordinary stopwatch but enormous for a modern clock. Calling a motion \"nonrelativistic\" therefore depends on required accuracy, not speed alone.</p><p>For <i>β=10<sup>−6</sup></i>, the leading correction is <i>5×10<sup>−13</sup></i>. That may be negligible in classroom mechanics but measurable in precision timing. A disciplined approximation states both the small parameter and the accuracy goal.</p>",
    "heading": "Worked Example 22 - When is the classical approximation accurate?",
    "kind": "example"
   },
   {
    "body": "<p>Light frequency is not invariant even though light speed is. Suppose a source and observer separate along the line of sight at relative speed <i>v</i>. The longitudinal Doppler factor is</p><span class=\"fl-display\">\\frac{f_{\\mathrm{rec}}}{f_{\\mathrm{emit}}}=\\sqrt{\\frac{1-\\beta}{1+\\beta}}</span><p>For approach, reverse the sign of <i>β</i>, producing a blueshift. This expression combines source pulse timing, relativity of simultaneity, and propagation. It is not merely the classical sound-wave formula with <i>c</i> substituted, because there is no medium rest frame and time dilation contributes.</p><p>The same result follows from photon four-momentum. A photon moving along <i>+x</i> has <i>E=hf</i> and <i>p<sub>x</sub>=E/c</i>. Transforming energy into a frame moving along <i>+x</i> gives</p><span class=\"fl-display\">E'=\\gamma E(1-\\beta)</span><p>Using</p><span class=\"fl-display\">\\gamma(1-\\beta)=\\sqrt{\\frac{1-\\beta}{1+\\beta}}</span><p>one obtains the Doppler factor. This agreement connects wave frequency, clock transformations, and four-vector dynamics.</p>",
    "heading": "Relativistic Doppler shift as a bridge between clocks and four-vectors"
   },
   {
    "body": "<p>A source recedes at <i>0.60c</i>. The received-to-emitted frequency ratio is</p><span class=\"fl-display\">\\sqrt{\\frac{1-0.60}{1+0.60}}=\\sqrt{\\frac{0.40}{1.60}}=0.500</span><p>A <i>600 THz</i> emitted line is received at <i>300 THz</i>. Its wavelength doubles because <i>c=fλ</i> remains invariant. The result agrees with the earlier photon-energy transformation: energy and frequency halve, momentum magnitude halves, but propagation speed remains <i>c</i>.</p><p>For transverse observation in the frame where the photon direction is perpendicular at reception, a time-dilation-related transverse Doppler effect remains. Care is needed because \"transverse\" can refer to different frame angles under aberration. Stating the frame and geometry is essential.</p><p>The Doppler relation is experimentally useful because frequency ratios can be measured much more precisely than a direct attempt to watch a clock \"run.\" Spectroscopy of fast ions separates approaching and receding shifts, allowing first-order motion effects to be combined so the remaining factor tests time dilation. Astrophysical spectra likewise encode relative motion, although gravitational redshift, source dynamics, and cosmological expansion may also contribute. A measured redshift therefore requires a model of its origin; the same numerical wavelength change can arise from different physical circumstances.</p><p>This example reinforces a general theme. Lorentz transformations act on complete events and four-vectors, while instruments often report derived quantities such as frequency, phase, or arrival time. Good experimental reasoning builds the bridge from raw observable to transformed physical quantity and keeps competing effects explicit.</p><p>Independent clocks, interferometers, and particle measurements test complementary consequences, making the overall evidential structure substantially stronger than any single demonstration.</p>",
    "heading": "Worked Example 22A - A spectral redshift",
    "kind": "example"
   },
   {
    "body": "<p>Special relativity describes inertial motion in flat spacetime and can handle acceleration by comparing instantaneous inertial frames or integrating proper time, provided gravity and spacetime curvature are negligible. It does not say acceleration is forbidden. It says one global inertial coordinate system cannot remain comoving with an accelerating observer.</p><p>When gravitational potential differences matter, general relativity determines clock rates and trajectories. When quantum processes matter, relativistic quantum theory supplies probabilities and particle creation while preserving Lorentz symmetry. When both quantum fields and strong spacetime curvature matter, current theory is incomplete. These extensions do not remove special relativity; they contain its local causal structure.</p><p>The invariant speed also limits information transfer, not every mathematical phase velocity or projected spot. A laser spot swept across a distant screen can move faster than <i>c</i> because no single material object or controllable local signal follows the entire spot path. Wave phase velocities may exceed <i>c</i> without carrying new information at that speed. The relevant causal speed concerns the front of a signal and the propagation of influence.</p>",
    "heading": "Domain boundaries"
   },
   {
    "body": "<p>Advanced physics often sets <i>c=1</i>, writing <i>E<sup>2</sup>=p<sup>2</sup>+m<sup>2</sup></i> and measuring mass, momentum, and energy in related units. This is convenient but can conceal dimensions for beginners. To restore SI-style dimensions, track whether a momentum requires a factor <i>c</i> and whether a mass requires <i>c<sup>2</sup></i>. In this chapter the explicit relation</p><span class=\"fl-display\">E^2=p^2c^2+m^2c^4</span><p>serves as the safe dimensional anchor.</p><p>For particle data, masses are commonly quoted in <i>MeV/c<sup>2</sup></i> or <i>GeV/c<sup>2</sup></i>, momenta in <i>MeV/c</i>, and energies in <i>MeV</i>. These units are not interchangeable unless the corresponding powers of <i>c</i> are understood.</p>",
    "heading": "A note on units with c=1"
   },
   {
    "body": "<p>Relativity books do not all use the same metric signature. This chapter uses</p><span class=\"fl-display\">\\Delta s^2=c^2\\Delta t^2-|\\Delta \\mathbf r|^2</span><p>Another source may use the negative of this expression. Both conventions describe the same physics if used consistently; the labels \"timelike\" and \"spacelike\" remain tied to causal behavior even though the numerical sign reverses. When comparing formulas, identify the signature before diagnosing an apparent contradiction.</p><p>Boost signs also depend on which frame moves in which direction. Rather than memorizing isolated minus signs, state: \"<i>S'</i> moves at <i>+v</i> along <i>x</i> relative to <i>S</i>.\" Then the <i>S'</i> origin satisfies <i>x=vt</i> and must transform to <i>x'=0</i>. This one check fixes the sign in <i>x'=γ(x-vt)</i>. The time sign follows from preserving the light cone. Clear convention statements are part of a correct solution, not decorative prose.</p><p>Numerical reporting deserves similar care. A calculated <i>γ=1.0000005</i> may be physically significant in a precision clock experiment but irrelevant to a rough trajectory estimate. Give enough digits to support the evidence, distinguish exact definitions from measured constants, and never let calculator precision replace an uncertainty model.</p>",
    "heading": "Sign conventions and communication"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 33,
  "groups": [
   {
    "body": "<ul><li>1 <b>\"Everything is relative.\"</b> False. The interval, proper time, invariant mass, causal classification, and physical law structure are invariant.</li><li>2 <b>\"Moving clocks malfunction.\"</b> False. All ideal clocks accumulate proper time.</li><li>3 <b>\"Length contraction is what a camera sees.\"</b> False. A simultaneous coordinate measurement and an optical image use different event sets.</li><li>4 <b>\"Simultaneity is subjective psychology.\"</b> False. It is operationally defined by synchronized clocks and transforms quantitatively.</li><li>5 <b>\"Either observer must really be younger during uniform motion.\"</b> Inertial reciprocity is symmetric until a complete path with reunions and frame changes is specified.</li><li>6 <b>\"Mass increases, so just replace</b> <i>m</i> <b>by</b> <i>γ m</i> <b>everywhere.\"</b> This can hide invariant mass and fails to simplify general force directions.</li><li>7 <b>\"Nothing with zero rest mass has energy or momentum.\"</b> Photons have <i>E=pc</i> despite <i>m=0</i>.</li><li>8 <b>\"Mass-energy equivalence permits energy without conservation laws.\"</b> Reactions must conserve total four-momentum and relevant quantum numbers.</li><li>9 <b>\"The Michelson-Morley null result alone is every proof of relativity.\"</b> It is one historically important constraint within a much larger evidence network.</li><li>10 <b>\"Faster-than-light coordinates are only another viewpoint.\"</b> Lorentz transformations preserve the light cone; massive particles do not cross it in special relativity.</li></ul>",
    "heading": "Consolidated misconception clinic",
    "major": true
   },
   {
    "body": "<ul><li>The same fundamental laws hold in every inertial frame.</li><li>Vacuum light speed <i>c</i> is invariant, requiring Lorentz rather than Galilean transformations.</li><li>Space and time coordinates mix, while the spacetime interval remains invariant.</li><li>Michelson-Morley found no predicted stationary-ether wind fringe shift.</li><li>Proper time is measured by one clock along its path; moving-frame coordinate time is <i>γΔτ</i>.</li><li>Proper length is measured in an object's rest frame; a moving parallel length is <i>L<sub>0</sub>/γ</i>.</li><li>Distant simultaneity depends on inertial frame, but causal order for timelike and lightlike events does not.</li><li>Four-vectors transform as unified spacetime objects and have invariant Minkowski norms.</li><li>Relativistic momentum is <i>γ m</i><b><i>v</i></b>; total energy is <i>γ mc<sup>2</sup></i>.</li><li>The relation <i>E<sup>2</sup>=p<sup>2</sup>c<sup>2</sup>+m<sup>2</sup>c<sup>4</sup></i> connects energy, momentum, and invariant mass.</li><li>Rest energy <i>mc<sup>2</sup></i> contributes to the mass of particles and systems.</li><li>Binding, heating, excitation, and reaction energy all change system mass by <i>Δ E/c<sup>2</sup></i>.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\beta=\\frac vc,\\quad \\gamma=\\frac1{\\sqrt{1-\\beta^2}}</span><span class=\"fl-display\">x'=\\gamma(x-vt),\\quad t'=\\gamma\\left(t-\\frac{vx}{c^2}\\right)</span><span class=\"fl-display\">x=\\gamma(x'+vt'),\\quad t=\\gamma\\left(t'+\\frac{vx'}{c^2}\\right)</span>",
    "heading": "Lorentz factors and transformations"
   },
   {
    "body": "<span class=\"fl-display\">\\Delta s^2=c^2\\Delta t^2-\\Delta x^2-\\Delta y^2-\\Delta z^2</span><span class=\"fl-display\">\\Delta t=\\gamma\\Delta\\tau,\\quad L=\\frac{L_0}\\gamma</span>",
    "heading": "Interval, proper time, and length"
   },
   {
    "body": "<span class=\"fl-display\">U^\\mu=\\gamma(c,\\mathbf v),\\quad p^\\mu=\\left(\\frac Ec,\\mathbf p\\right)</span><span class=\"fl-display\">\\mathbf p=\\gamma m\\mathbf v,\\quad E=\\gamma mc^2,\\quad K=(\\gamma-1)mc^2</span><span class=\"fl-display\">E^2=p^2c^2+m^2c^4,\\quad E_0=mc^2</span>",
    "heading": "Four-vectors and dynamics"
   },
   {
    "body": "<span class=\"fl-display\">\\gamma\\approx1+\\frac12\\beta^2+\\frac38\\beta^4\\quad(\\beta\\ll1)</span><span class=\"fl-display\">K\\approx\\frac12mv^2+\\frac38m\\frac{v^4}{c^2}</span>",
    "heading": "Useful approximations"
   },
   {
    "body": "<p><b>Causal order</b> - The before-after relation for events that can be connected by signals at or below <i>c</i>; invariant for timelike and lightlike separation.</p><p><b>Event</b> - A physical occurrence assigned one time and three spatial coordinates in a frame.</p><p><b>Four-momentum</b> - <i>p<sup>μ</sup>=(E/c,</i><b><i>p</i></b><i>)</i>, the conserved energy-momentum four-vector.</p><p><b>Four-vector</b> - A four-component object transforming by Lorentz transformations and possessing a Minkowski inner product.</p><p><b>Four-velocity</b> - <i>U<sup>μ</sup>=dx<sup>μ</sup>/dτ=γ(c,</i><b><i>v</i></b><i>)</i> for a massive particle.</p><p><b>Inertial frame</b> - A coordinate frame in which isolated bodies maintain constant velocity.</p><p><b>Invariant mass</b> - Frame-independent mass <i>m</i>, equal to the total center-of-momentum energy divided by <i>c<sup>2</sup></i>.</p><p><b>Lightlike interval</b> - Separation with <i>Δ s<sup>2</sup>=0</i>, connectible by light.</p><p><b>Lorentz contraction</b> - Reduction <i>L=L<sub>0</sub>/γ</i> of a moving object's parallel coordinate length.</p><p><b>Lorentz factor</b> - <i>γ=(1-β<sup>2</sup>)<sup>−1/2</sup></i>.</p><p><b>Lorentz transformation</b> - Coordinate transformation connecting inertial frames while preserving light speed and spacetime interval.</p><p><b>Proper length</b> - Length measured in the rest frame of an object.</p><p><b>Proper time</b> - Time recorded by a clock passing through both events.</p><p><b>Relativity of simultaneity</b> - Frame dependence of whether spatially separated events occur at the same coordinate time.</p><p><b>Rest energy</b> - <i>E<sub>0</sub>=mc<sup>2</sup></i>, energy of a system in its center-of-momentum frame.</p><p><b>Spacelike interval</b> - Separation with <i>Δ s<sup>2</sup>&lt;0</i>; no causal signal at or below <i>c</i> connects the events.</p><p><b>Timelike interval</b> - Separation with <i>Δ s<sup>2</sup>&gt;0</i>; a slower-than-light worldline can connect the events.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
