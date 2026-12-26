Feynman.add('1-17', 'lessons', [
 {
  "id": "1",
  "title": "The geometry of space-time",
  "page": 4,
  "groups": [
   {
    "body": "<p>An <b>event</b> is an idealized occurrence at one place and one time. \"The detector clicks at <i>x=2.00 m</i> when its clock reads <i>7.00 ns</i>\" specifies an event. \"The detector\" by itself is an object, not an event. A persistent particle or apparatus occupies a sequence of events called a <b>worldline</b>.</p><p>In a one-space-dimensional diagram, plot <i>x</i> horizontally and <i>ct</i> vertically. Multiplying time by <i>c</i> puts both axes in length units. A stationary object has constant <i>x</i>, so its worldline is vertical. Uniform motion <i>x=x<sub>0</sub>+ut</i> is a straight line. Its slope in a <i>ct</i>-versus-<i>x</i> graph is</p><span class=\"fl-display\">\\frac{\\Delta(ct)}{\\Delta x}=\\frac cu</span><p>A massive particle has <i>|u|&lt;c</i>, so its worldline is steeper than a light ray. Light satisfies <i>x=± ct+constant</i> and appears at <i>45°</i> when the axes share the same scale. An accelerating particle follows a curve whose tangent gives its instantaneous velocity. A decay is a vertex at which one incoming worldline ends and multiple outgoing worldlines begin. A collision reverses that pattern or combines both.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-17T-04-14.webp\" alt=\"rest moving light · Worldlines encode positions through time\"></button><figcaption>Events form worldlines; rest is vertical, light lies at 45 degrees, and interactions appear as vertices.</figcaption></figure><p>A spacetime diagram is not a photograph. Its vertical direction represents time, and the full line represents the history of an object. Nor does diagram angle by itself have meaning until axis scales are stated. If <i>t</i>, rather than <i>ct</i>, is placed vertically, a light ray has slope <i>1/c</i>, not <i>1</i>.</p>",
    "heading": "Events and worldlines"
   },
   {
    "body": "<p>On a graph with <i>ct</i> vertical and <i>x</i> horizontal, a straight worldline passes from event <i>A=(0,0)</i> to event <i>B=(900 m,1500 m)</i>, where the ordered entries are <i>(x,ct)</i>.</p><p>The coordinate speed is</p><span class=\"fl-display\">u=c\\frac{\\Delta x}{\\Delta(ct)}=c\\frac{900}{1500}=0.600c</span><p>The elapsed coordinate time is</p><span class=\"fl-display\">\\Delta t=\\frac{1500\\ \\mathrm m}c\\approx5.00\\ \\mu\\mathrm s</span><p>Because the worldline is steeper than the light line, the speed is subluminal. A quick check is <i>Δ x&lt;Δ(ct)</i>, which must hold for a massive particle.</p>",
    "heading": "Worked Example 1 - Reading worldline slopes",
    "kind": "example"
   },
   {
    "body": "<p>Under a rotation of spatial axes, new components mix old components while the Euclidean length remains fixed. For a rotation in the <i>xy</i>-plane,</p><span class=\"fl-display\">x'=x\\cos\\theta+y\\sin\\theta,\\quad y'=y\\cos\\theta-x\\sin\\theta</span><p>A Lorentz boost along <i>x</i> also mixes two coordinates:</p><span class=\"fl-display\">ct'=\\gamma_V(ct-\\beta_V x),\\quad x'=\\gamma_V(x-\\beta_V ct)</span><p>where <i>β<sub>V</sub>=V/c</i> and <i>γ<sub>V</sub>=(1-β<sub>V</sub><sup>2</sup>)<sup>−1/2</sup></i>. The mixing is between <i>ct</i> and <i>x</i>, not between two spatial coordinates. The preserved quadratic form contains a minus sign:</p><span class=\"fl-display\">\\text{Lorentz invariant}\\quad(ct)^2-x^2,\\quad \\text{rotation invariant}\\quad x^2+y^2</span><p>That sign difference makes a boost a <b>hyperbolic rotation</b>. Define rapidity <i>η</i> by</p><span class=\"fl-display\">\\tanh\\eta=\\beta_V,\\quad \\cosh\\eta=\\gamma_V,\\quad \\sinh\\eta=\\gamma_V\\beta_V</span><p>Then</p><span class=\"fl-display\">\\begin{pmatrix}ct'\\\\x'\\end{pmatrix}=\\begin{pmatrix}\\cosh\\eta&amp;-\\sinh\\eta\\\\-\\sinh\\eta&amp;\\cosh\\eta\\end{pmatrix}\\begin{pmatrix}ct\\\\x\\end{pmatrix}</span><p>The identity <i>cosh<sup>2</sup>η-sinh<sup>2</sup>η=1</i> replaces <i>cos<sup>2</sup>θ+sin<sup>2</sup>θ=1</i>. Collinear rapidities add, which is why boosts form a group even though velocities do not add arithmetically.</p>",
    "heading": "A boost resembles-but is not-an ordinary rotation"
   },
   {
    "body": "<p>The <i>ct'</i>-axis consists of events at <i>x'=0</i>. From <i>x'=γ(x-β ct)</i>,</p><span class=\"fl-display\">x=\\beta_V ct</span><p>It is the worldline of the moving primed origin and tilts toward the <i>+x</i> light ray. The <i>x'</i>-axis consists of events at <i>t'=0</i>, giving</p><span class=\"fl-display\">ct=\\beta_Vx</span><p>It is the primed frame's simultaneity line and tilts upward toward the same light ray. The axes look symmetrically inclined around the light diagonal if <i>ct</i> and <i>x</i> share scale, but coordinates cannot be read by ordinary perpendicular projection. One projects parallel to the other primed axis, or more safely, uses the Lorentz equations.</p><p>The light lines do not rotate under a boost. Substituting <i>x=± ct</i> gives <i>x'=± ct'</i>. This fixed light-cone structure separates Lorentz geometry from ordinary Euclidean rotation.</p>",
    "heading": "Tilted axes and projections"
   },
   {
    "body": "<p>Event <i>Q</i> has <i>x=600 m</i> and <i>ct=1000 m</i>. Let <i>S'</i> move at <i>V=0.60c</i>, so <i>γ<sub>V</sub>=1.25</i>.</p><span class=\"fl-display\">ct'=1.25(1000-0.60\\times600)\\ \\mathrm m=800\\ \\mathrm m</span><span class=\"fl-display\">x'=1.25(600-0.60\\times1000)\\ \\mathrm m=0</span><p>Thus <i>Q</i> lies on the <i>ct'</i>-axis: it occurs at the moving origin. Its primed time is <i>t'=800/c=2.67 μs</i>. The interval check is</p><span class=\"fl-display\">(1000^2-600^2)\\ \\mathrm m^2=640\\,000\\ \\mathrm m^2</span><p>and</p><span class=\"fl-display\">(800^2-0^2)\\ \\mathrm m^2=640\\,000\\ \\mathrm m^2</span><p>The event did not move physically when frames changed; only its coordinate description changed.</p>",
    "heading": "Worked Example 2 - Coordinates from tilted axes",
    "kind": "example"
   },
   {
    "body": "<p>A rigid-looking object at one instant becomes a world-tube when its entire history is represented. A flashing sign is a patterned set of emission events in that tube. Different inertial frames slice the tube with different simultaneity planes, explaining length contraction without requiring a moving material to experience a local squeeze. Similarly, a particle that exists for a finite lifetime occupies a finite worldline segment. Its proper lifetime is a geometric measure along that segment.</p><p>This viewpoint changes the question from \"Which snapshot is real?\" to \"What invariant spacetime pattern do the different snapshots cut?\" The complete pattern does not privilege a frame, but particular measurements still require an operational slicing rule.</p>",
    "heading": "Objects as spacetime patterns"
   },
   {
    "body": "<p>A line on a <i>ct</i>-versus-<i>x</i> diagram becomes less steep while remaining inside the light cone. Is the object slowing down or speeding up?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It is speeding up because the slope is <i>c/u</i>. Less steep means larger <i>|u|</i>. A graph with <i>x</i> vertical and <i>t</i> horizontal would reverse this visual intuition, so axes must always be read first.</p>"
   },
   {
    "heading": "Self-check · Marking the horizontal axis",
    "kind": "check",
    "body": "<p>In the diagram of Worked Example 2 the moving origin passes through <span class=\"fl-inline\">(x,ct)=(600,1000)\\ \\mathrm m</span>. Which event on the <span class=\"fl-inline\">x'</span> axis is marked <span class=\"fl-inline\">x'=800\\ \\mathrm m</span>? Why would a perpendicular projection give the wrong point?</p>",
    "answer": "<p>A point on the <span class=\"fl-inline\">x'</span> axis has <span class=\"fl-inline\">ct'=0</span>. For this frame <span class=\"fl-inline\">ct=0.60x</span> there. Substitute into the spatial transformation.</p><span class=\"fl-display\">x'=1.25(x-0.60ct)=0.80x.</span><p>The required coordinates are <span class=\"fl-inline\">(1000,600)\\ \\mathrm m</span>. The two axes tilt toward the same light ray. Their scale comes from the invariant interval, here <span class=\"fl-inline\">x^2-(ct)^2=(800\\ \\mathrm m)^2</span>. A Euclidean perpendicular would tilt the other way.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Space-time intervals",
  "page": 7,
  "groups": [
   {
    "body": "<p>Ordinary rotations preserve squared distance. Lorentz boosts preserve the squared spacetime interval between events <i>A</i> and <i>B</i>:</p><span class=\"fl-display\">\\Delta s^2=c^2\\Delta t^2-\\Delta x^2-\\Delta y^2-\\Delta z^2</span><p>Writing differences is essential. The norm of a coordinate position relative to an arbitrarily chosen origin is less physically general than the separation of two actual events. Translations change each event's coordinates but cancel from the differences.</p><p>For a boost along <i>x</i>,</p><span class=\"fl-display\">c\\Delta t'=\\gamma(c\\Delta t-\\beta\\Delta x),\\quad \\Delta x'=\\gamma(\\Delta x-\\beta c\\Delta t)</span><p>Then</p><span class=\"fl-display\">c^2(\\Delta t')^2-(\\Delta x')^2=\\gamma^2[(c\\Delta t-\\beta\\Delta x)^2-(\\Delta x-\\beta c\\Delta t)^2]=\\gamma^2(1-\\beta^2)(c^2\\Delta t^2-\\Delta x^2)=c^2\\Delta t^2-\\Delta x^2</span><p>Since <i>Δ y'=Δ y</i> and <i>Δ z'=Δ z</i>, the full interval is invariant.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-17T-08-16.webp\" alt=\"space x · time ct · Hyperbolas replace circles for constant time-like interval\"></button><figcaption>A Lorentz boost changes coordinate projections while preserving the signed spacetime interval between events.</figcaption></figure>",
    "heading": "From Euclidean distance to Minkowski interval"
   },
   {
    "body": "<p>The combination <i>cΔ t</i> is a time interval expressed as a distance. One second corresponds to <i>299 792 458 m</i>, and one meter of light-travel time is approximately <i>3.34 ns</i>. In <b>natural units</b>, set <i>c=1</i> after measuring time and distance compatibly:</p><span class=\"fl-display\">\\Delta s^2=\\Delta t^2-\\Delta x^2-\\Delta y^2-\\Delta z^2\\quad(c=1)</span><p>Natural units simplify structure but do not excuse dimensional confusion. To restore <i>c</i>, inspect dimensions. A term <i>1-v<sup>2</sup></i> must become <i>1-v<sup>2</sup>/c<sup>2</sup></i>; an energy-momentum relation <i>E<sup>2</sup>=p<sup>2</sup>+m<sup>2</sup></i> becomes</p><span class=\"fl-display\">E^2=p^2c^2+m^2c^4</span><p>The constants are conversion factors between conventional units, not optional physical corrections.</p>",
    "heading": "Matching units and natural units"
   },
   {
    "body": "<p>With the adopted signature:</p><ul><li><b>Timelike:</b> <i>Δ s<sup>2</sup>&gt;0</i>, or <i>c|Δ t|&gt;|Δ</i><b><i>x</i></b><i>|</i>. A subluminal object can travel between the events. There is a frame in which they occur at the same place.</li><li><b>Spacelike:</b> <i>Δ s<sup>2</sup>&lt;0</i>, or <i>c|Δ t|&lt;|Δ</i><b><i>x</i></b><i>|</i>. No causal signal traveling at or below <i>c</i> can connect them. There is a frame in which they are simultaneous.</li><li><b>Null or lightlike:</b> <i>Δ s<sup>2</sup>=0</i>. A vacuum light ray can connect them. No inertial frame makes two distinct null events coincide spatially or temporally.</li></ul><p>These classes are invariant because the interval is invariant. A boost can change magnitudes and sometimes signs of coordinate differences, but it cannot turn a timelike separation into a spacelike one.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-17T-09-17.webp\" alt=\"future · elsewhere · Light rays form the causal boundary\"></button><figcaption>Null rays bound the timelike interior from the spacelike exterior and keep the same 45 degrees lines under boosts.</figcaption></figure>",
    "heading": "Three interval classes"
   },
   {
    "body": "<p>Events have <i>Δ t=5.00 μs</i>, <i>Δ x=1200 m</i>, and no transverse separation. Since</p><span class=\"fl-display\">c\\Delta t=(3.00\\times10^8)(5.00\\times10^{-6})=1500\\ \\mathrm m</span><span class=\"fl-display\">\\Delta s^2=(1500)^2-(1200)^2=8.10\\times10^5\\ \\mathrm m^2&gt;0</span><p>The pair is timelike. Its proper-time separation is</p><span class=\"fl-display\">\\Delta\\tau=\\frac{\\sqrt{\\Delta s^2}}c\\approx\\frac{900\\ \\mathrm m}{3.00\\times10^8\\ \\mathrm{m\\,s^{-1}}}=3.00\\ \\mu\\mathrm s</span><p>The coordinate speed of the frame in which the events share a place is</p><span class=\"fl-display\">V=\\frac{\\Delta x}{\\Delta t}=0.800c</span><p>All results cohere: a subluminal frame exists and measures the invariant proper time between the events.</p>",
    "heading": "Worked Example 3 - Classifying a pair",
    "kind": "example"
   },
   {
    "body": "<p>For events on one clock's worldline,</p><span class=\"fl-display\">c^2d\\tau^2=c^2dt^2-|d\\mathbf x|^2=c^2dt^2\\left(1-\\frac{v^2}{c^2}\\right)</span><p>Thus</p><span class=\"fl-display\">d\\tau=dt\\sqrt{1-\\frac{v^2}{c^2}}</span><p>Proper time is not \"the time in whichever frame we like.\" It is the reading difference of a clock physically present at both events. For a curved worldline, integrate segment by segment. The invariant interval between endpoints equals the proper time only for the inertial straight path connecting them; a clock on a different path has its own integral.</p>",
    "heading": "Proper time for timelike intervals"
   },
   {
    "body": "<p>In a laboratory a probe travels along <span class=\"fl-inline\">+x</span> for <span class=\"fl-inline\">4.00\\ \\mathrm h</span> at <span class=\"fl-inline\">0.60c</span> and then for <span class=\"fl-inline\">3.00\\ \\mathrm h</span> at <span class=\"fl-inline\">0.80c</span>. Neglect the brief acceleration. On each straight segment <span class=\"fl-inline\">\\Delta\\tau=\\Delta t\\sqrt{1-v^2/c^2}</span>.</p><span class=\"fl-display\">\\Delta\\tau_1=4.00(0.80)=3.20\\ \\mathrm h</span><span class=\"fl-display\">\\Delta\\tau_2=3.00(0.60)=1.80\\ \\mathrm h</span><p>The probe clock advances <span class=\"fl-inline\">5.00\\ \\mathrm h</span> in <span class=\"fl-inline\">7.00\\ \\mathrm h</span> of laboratory time. To see what an endpoint calculation would measure, first find the total displacement divided by <span class=\"fl-inline\">c</span>.</p><span class=\"fl-display\">\\frac{\\Delta x}{c}=(4\\cdot0.60+3\\cdot0.80)\\ \\mathrm h=4.80\\ \\mathrm h.</span><p>A second clock traveling uniformly between exactly those endpoints would record</p><span class=\"fl-display\">\\tau_{\\rm straight}=\\sqrt{7^2-4.8^2}\\ \\mathrm h\\approx5.095\\ \\mathrm h.</span><p>The extra <span class=\"fl-inline\">5.7</span> minutes belong to the straight path. The original probe must add the proper times along its two actual segments.</p>",
    "heading": "Worked Example 4 - A piecewise worldline",
    "kind": "example"
   },
   {
    "body": "<p>For a spacelike pair, define the invariant proper distance</p><span class=\"fl-display\">\\Delta\\ell=\\sqrt{-\\Delta s^2}</span><p>It equals the spatial separation in the frame where the two events are simultaneous. Setting <i>Δ t'=0</i> in</p><span class=\"fl-display\">\\Delta t'=\\gamma\\left(\\Delta t-\\frac{V\\Delta x}{c^2}\\right)</span><p>gives</p><span class=\"fl-display\">V=\\frac{c^2\\Delta t}{\\Delta x}</span><p>The condition <i>|V|&lt;c</i> is exactly the spacelike condition <i>|cΔ t|&lt;|Δ x|</i>.</p>",
    "heading": "Proper distance for spacelike intervals"
   },
   {
    "body": "<p>Two events have <i>Δ x=1000 m</i> and <i>Δ t=2.00 μs</i>, so <i>cΔ t=600 m</i>. The interval is</p><span class=\"fl-display\">\\Delta s^2=600^2-1000^2=-6.40\\times10^5\\ \\mathrm m^2</span><p>The invariant proper distance is <i>800 m</i>. The simultaneous-frame speed is</p><span class=\"fl-display\">V=\\frac{c(600\\ \\mathrm m)}{1000\\ \\mathrm m}=0.600c</span><p>Transforming,</p><span class=\"fl-display\">\\Delta x'=1.25(1000-0.60\\times600)\\ \\mathrm m=800\\ \\mathrm m</span><p>while <i>Δ t'=0</i>. The numerical match verifies the geometric interpretation.</p>",
    "heading": "Worked Example 5 - The simultaneous frame",
    "kind": "example"
   },
   {
    "body": "<p>If a light signal connects two events, <i>c<sup>2</sup>Δ t<sup>2</sup>=Δ</i><b><i>x</i></b><i><sup>2</sup></i>, so <i>Δ s<sup>2</sup>=0</i>. Because the interval remains zero after any Lorentz boost,</p><span class=\"fl-display\">c^2(\\Delta t')^2=|\\Delta \\mathbf x'|^2</span><p>Therefore every inertial frame measures the signal speed as <i>c</i>. Interval invariance and invariant light speed are two views of the same null-cone structure.</p><p>A null interval does not mean the two events are identical. It means their separation vector has zero Minkowski norm. Nonzero null vectors are possible because the time contribution cancels the spatial contribution; this never occurs in a positive-definite Euclidean metric.</p>",
    "heading": "Null separation and invariant light speed"
   },
   {
    "body": "<p>Can a timelike pair be simultaneous in any inertial frame?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The required speed <i>V=c<sup>2</sup>Δ t/Δ x</i> would have magnitude greater than <i>c</i> for a timelike pair. A timelike pair instead has a frame in which the events occur at the same place.</p>"
   },
   {
    "heading": "Self-check · Turning back at the speed change",
    "kind": "check",
    "body": "<p>Suppose the second leg of Worked Example 4 is at <span class=\"fl-inline\">-0.80c</span>. Where does the probe finish, and how far apart are the readings on departure and return if the probe and station clocks started together?</p>",
    "answer": "<p>In station coordinates the two legs have opposite displacements. Measured in light-hours they add to <span class=\"fl-inline\">4(0.60)-3(0.80)=0</span>. Both clocks meet again at the station.</p><p>The proper time on each leg depends on the square of the velocity. In hours the probe records</p><span class=\"fl-display\">\\Delta\\tau=4\\sqrt{1-0.60^2}+3\\sqrt{1-0.80^2}=3.20+1.80=5.00.</span><p>The station clock advances <span class=\"fl-inline\">4+3=7.00\\,\\mathrm h</span>. Their difference at reunion is <span class=\"fl-inline\">2.00\\,\\mathrm h</span>, measurable at one event with no correction for signal travel time.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Past, present, and future",
  "page": 12,
  "groups": [
   {
    "body": "<p>Choose an event <i>O</i>. Its future light cone contains future-directed null rays and encloses events reachable from <i>O</i> by signals slower than or equal to light. Its past light cone contains events capable of influencing <i>O</i>. Events outside both cones are spacelike separated from <i>O</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-17T-12-20.webp\" alt=\"time-like · can be causal · space-like · no signal link · space-like · no signal link · Interval sign separates causal and noncausal event pairs\"></button><figcaption>Past and future cones contain possible causes and effects; the spacelike exterior has frame-dependent time order.</figcaption></figure><p>The terms <b>causal future</b> and <b>causal past</b> are stronger than coordinate labels. If event <i>A</i> is timelike or null before event <i>B</i> in one proper orthochronous inertial frame, every such frame preserves that order. Lorentz boosts do not exchange future and past cones. A frame may relabel distant spacelike events, but it cannot make an effect precede its timelike cause.</p><p>The spacelike exterior is different. No allowed signal can connect <i>A</i> and <i>B</i>, and some frames assign <i>Δ t'&gt;0</i>, another assigns <i>Δ t'=0</i>, and others assign <i>Δ t'&lt;0</i>. This order reversal is not a causal paradox precisely because neither event can influence the other within relativity.</p>",
    "heading": "Causal regions around an event"
   },
   {
    "body": "<p>Let event <i>B</i> occur <i>1.00 μs</i> after event <i>A</i> and <i>600 m</i> to the right in frame <i>S</i>. Here <i>cΔ t=300 m</i>, so the pair is spacelike. A frame moving at <i>V=0.80c</i> gives</p><span class=\"fl-display\">\\Delta t'=\\gamma_V\\left(\\Delta t-\\frac{V\\Delta x}{c^2}\\right)</span><p>Since <i>Δ x/c=2.00 μs</i>,</p><span class=\"fl-display\">\\Delta t'=\\frac53[1.00-0.80(2.00)]\\ \\mu\\mathrm s=-1.00\\ \\mu\\mathrm s</span><p>The order reverses. The simultaneous frame would have <i>V=0.50c</i>. Because a <i>600 m</i> influence in <i>1.00 μs</i> would require <i>2c</i>, the events cannot be cause and effect.</p>",
    "heading": "Worked Example 6 - Reversing a spacelike order",
    "kind": "example"
   },
   {
    "body": "<p>\"What is happening on a star right now?\" requires a simultaneity convention. In a chosen inertial frame, synchronized clocks define a spatial hypersurface of constant <i>t</i>. Another moving frame uses a different hypersurface. Neither observer sees the distant present directly; light arriving now was emitted in the past light cone.</p><p>This does not make nearby current observations unknowable in a practical sense. At short distances the light delay and relativity-of-simultaneity offset may be negligible for the desired accuracy. It does mean that a universal present across spacelike distances is not an invariant physical layer.</p>",
    "heading": "The distant present is frame-dependent"
   },
   {
    "body": "<p>A star remains <span class=\"fl-inline\">4.00</span> light-years from Earth. Use synchronized clocks at rest in their common frame. At Earth year <span class=\"fl-inline\">10.0</span> a telescope sees the star's clock reading <span class=\"fl-inline\">6.0</span>. Light from star year <span class=\"fl-inline\">10.0</span>, simultaneous in this frame with the reception, will reach Earth in year <span class=\"fl-inline\">14.0</span>.</p><p>An observer passes the telescope heading toward the star at <span class=\"fl-inline\">0.60c</span>. For the star and Earth events both labeled year <span class=\"fl-inline\">10.0</span>, subtract the Earth coordinates from the star coordinates. Then <span class=\"fl-inline\">\\Delta t=0</span> but <span class=\"fl-inline\">\\Delta x=4.00\\ \\mathrm{ly}</span>, so</p><span class=\"fl-display\">\\Delta t'=-\\gamma\\frac{V\\Delta x}{c^2}=-1.25(0.60)(4.00)\\ \\mathrm{yr}=-3.00\\ \\mathrm{yr}</span><p>Which <b>other</b> star event does the traveler assign to the instant of reception? Now require <span class=\"fl-inline\">\\Delta t'=0</span> and solve for the Earth-frame time gap.</p><span class=\"fl-display\">\\Delta t=\\frac{V\\Delta x}{c^2}=2.40\\ \\mathrm{yr}.</span><p>The star clock at this event reads <span class=\"fl-inline\">12.4</span>. Both observers at the telescope receive the same image of year <span class=\"fl-inline\">6.0</span> even though they assign different distant events to their present.</p>",
    "heading": "Worked Example 7 - Observation versus assigned present",
    "kind": "example"
   },
   {
    "body": "<p>Suppose a controllable signal could travel faster than <i>c</i>. Its emission and reception would be spacelike separated, so some inertial frame would see reception first. Order reversal alone is not yet a loop. But if the receiver could immediately return another superluminal signal under a rule that looks the same in its own frame, the reply can arrive before the original emission in the first frame. Then information could be used to prevent its own sending.</p><p>The contradiction arises from combining Lorentz symmetry, controllable faster-than-light influence, and ordinary causal response. It is not caused by spacelike order reversal for unrelated events. Quantum entanglement correlations do not provide a controllable superluminal message and therefore do not enable this construction.</p>",
    "heading": "Superluminal signaling and causal loops"
   },
   {
    "body": "<p>An explosion occurs <i>9.00×10<sup>11</sup> m</i> from a station. What is the earliest the station can respond to information from the explosion?</p><span class=\"fl-display\">\\Delta t_{\\min}=\\frac{\\Delta x}c\\approx\\frac{9.00\\times10^{11}}{3.00\\times10^8}=3.00\\times10^3\\ \\mathrm s=50.0\\ \\mathrm{min}</span><p>Any response claimed earlier is outside the explosion's future light cone unless some earlier cause or prearranged prediction supplied the information. Uncertainty in where the explosion occurred would broaden the arrival-time prediction, but it cannot move a causal signal outside the light cone.</p>",
    "heading": "Worked Example 8 - Earliest possible influence",
    "kind": "example"
   },
   {
    "body": "<p>Two spacelike-separated alarms sound. Frame <i>S</i> says the left alarm sounds first, while <i>S'</i> says the right alarm sounds first. Must either clock be faulty?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The frames use different simultaneity conventions, and the alarms cannot be causally linked at subluminal speed. Each frame's coordinates transform consistently, while both agree on the alarm events and their spacelike interval.</p>"
   },
   {
    "body": "<p>Before solving a signal problem, mark emissions and receptions and draw null lines. A received message must lie on or inside the sender event's future cone. A proposed massive trajectory must stay strictly inside. A simultaneity line may cross the spacelike exterior but should never be mistaken for a light signal.</p><p>In three spatial dimensions, a light ray from a point forms an expanding sphere at each later time; stacking those spheres creates a cone in spacetime. The familiar two-dimensional \"V\" is a slice. Causal classification depends on the full spatial separation</p><span class=\"fl-display\">\\Delta r=\\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}</span><p>not only the plotted component.</p>",
    "heading": "Causal diagrams as error detectors"
   },
   {
    "heading": "Self-check · Passing the telescope on the way back",
    "kind": "check",
    "body": "<p>A second traveler passes Earth at the same reception event but heads away from the star at <span class=\"fl-inline\">0.60c</span>. What star-clock reading is simultaneous for this traveler, and when does Earth receive its light?</p>",
    "answer": "<p>Put the star at <span class=\"fl-inline\">x=+4.00</span> light-years and use <span class=\"fl-inline\">V=-0.60c</span>. Setting the traveler’s time difference to zero in the Lorentz transformation gives <span class=\"fl-inline\">\\Delta t=V\\Delta x/c^2</span>. In Earth years the simultaneous star reading is</p><span class=\"fl-display\">t_{\\rm star}=10.0+(-0.60)(4.00)=7.60.</span><p>Its light reaches Earth four years later, at year <span class=\"fl-inline\">11.6</span>. At the crossing in year <span class=\"fl-inline\">10.0</span>, both travelers see the light emitted in year <span class=\"fl-inline\">6.0</span>. Their assignments of simultaneity can differ while they receive the same light.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "More about four-vectors",
  "page": 14,
  "groups": [
   {
    "body": "<p>A four-vector is not simply a list containing four numbers. It is an object whose components transform by the Lorentz transformation. For a boost <i>V</i> along <i>x</i>, a contravariant four-vector <i>A<sup>μ</sup>=(A<sup>0</sup>,A<sup>1</sup>,A<sup>2</sup>,A<sup>3</sup>)</i> obeys</p><span class=\"fl-display\">\\begin{aligned}{A'}^0&amp;=\\gamma_V(A^0-\\beta_V A^1)\\\\{A'}^1&amp;=\\gamma_V(A^1-\\beta_V A^0)\\\\{A'}^2&amp;=A^2\\\\{A'}^3&amp;=A^3\\end{aligned}</span><p>Four-position <i>x<sup>μ</sup>=(ct,</i><b><i>x</i></b><i>)</i> is the defining example. Differences of four-position are also four-vectors. The tangent to a particle worldline with respect to invariant proper time is four-velocity:</p><span class=\"fl-display\">U^\\mu=\\frac{dx^\\mu}{d\\tau}=\\gamma_u(c,\\mathbf u)</span><p>Its norm is</p><span class=\"fl-display\">U^\\mu U_\\mu=\\gamma_u^2(c^2-u^2)=c^2</span><p>Multiplying by invariant mass gives four-momentum:</p><span class=\"fl-display\">p^\\mu=mU^\\mu=\\left(\\frac Ec,\\mathbf p\\right)</span><p>where <i>E=γ<sub>u</sub>mc<sup>2</sup></i> and <b><i>p</i></b><i>=γ<sub>u</sub>m</i><b><i>u</i></b>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-17T-15-19.webp\" alt=\"x · ct · X · spatial component · time component · A four-vector transforms as one geometric object\"></button><figcaption>Four-momentum is tangent to a massive worldline; boosts change its components while preserving its mass-shell norm.</figcaption></figure>",
    "heading": "What makes four entries a four-vector?"
   },
   {
    "body": "<p>Let a particle move along <i>x</i> at velocity <i>u</i> in <i>S</i>. Let <i>S'</i> move at <i>+V</i>. Velocity addition gives</p><span class=\"fl-display\">u'=\\frac{u-V}{1-uV/c^2}</span><p>We first derive the transformed Lorentz factor rather than assuming energy is a four-vector. Squaring and subtracting from one,</p><span class=\"fl-display\">1-\\frac{(u')^2}{c^2}=1-\\frac{(u-V)^2/c^2}{(1-uV/c^2)^2}=\\frac{(1-uV/c^2)^2-(u-V)^2/c^2}{(1-uV/c^2)^2}=\\frac{(1-u^2/c^2)(1-V^2/c^2)}{(1-uV/c^2)^2}</span><p>For future-directed subluminal motion, the denominator is positive. Taking reciprocal square roots gives</p><span class=\"fl-display\">\\gamma_{u'}=\\gamma_V\\gamma_u\\left(1-\\frac{uV}{c^2}\\right)</span><p>Multiply by <i>mc<sup>2</sup></i>:</p><span class=\"fl-display\">\\begin{aligned}E'&amp;=\\gamma_{u'}mc^2\\\\&amp;=\\gamma_V(\\gamma_umc^2-V\\gamma_umu)\\\\&amp;=\\gamma_V(E-Vp_x)\\end{aligned}</span><p>The energy component transforms exactly like <i>ct</i>, with <i>E/c</i> in the time-like position.</p>",
    "heading": "Explicit derivation of the energy transformation"
   },
   {
    "body": "<p>Use <i>p'<sub>x</sub>=γ<sub>u'</sub>μ'</i>:</p><span class=\"fl-display\">\\begin{aligned}p'_x&amp;=\\gamma_V\\gamma_u\\left(1-\\frac{uV}{c^2}\\right)m\\frac{u-V}{1-uV/c^2}\\\\&amp;=\\gamma_V\\gamma_um(u-V)\\\\&amp;=\\gamma_V\\left(p_x-\\frac{VE}{c^2}\\right)\\end{aligned}</span><p>For general particle motion, the transverse velocity formula is</p><span class=\"fl-display\">u'_y=\\frac{u_y}{\\gamma_V(1-u_x V/c^2)}</span><p>The transformed particle Lorentz factor is</p><span class=\"fl-display\">\\gamma_{u'}=\\gamma_V\\gamma_u(1-u_xV/c^2)</span><p>Therefore</p><span class=\"fl-display\">p'_y=\\gamma_{u'}mu'_y=\\gamma_umu_y=p_y</span><p>and similarly <i>p'<sub>z</sub>=p<sub>z</sub></i>. The complete result is</p><span class=\"fl-display\">\\begin{aligned}E'&amp;=\\gamma_V(E-Vp_x)\\\\p'_x&amp;=\\gamma_V\\left(p_x-\\frac{VE}{c^2}\\right)\\\\p'_y&amp;=p_y\\\\p'_z&amp;=p_z\\end{aligned}</span><p>This derivation establishes, rather than merely announces, that energy and three-momentum form one four-vector.</p>",
    "heading": "Explicit derivation of the momentum transformation"
   },
   {
    "body": "<p>In <i>S</i>, a particle has <i>E=5.00 GeV</i>, <i>p<sub>x</sub>=3.00 GeV/c</i>, and <i>p<sub>y</sub>=2.00 GeV/c</i>. Let <i>S'</i> move at <i>0.60c</i>, so <i>γ<sub>V</sub>=1.25</i>.</p><span class=\"fl-display\">E'=1.25[5.00-0.60(3.00)]\\ \\mathrm{GeV}=4.00\\ \\mathrm{GeV}</span><span class=\"fl-display\">p'_x c=1.25[3.00-0.60(5.00)]\\ \\mathrm{GeV}=0</span><p>and <i>p'<sub>y</sub>=2.00 GeV/c</i>. The particle is not at rest in <i>S'</i>; only its longitudinal momentum vanishes.</p><p>The invariant rest energy is</p><span class=\"fl-display\">mc^2=\\sqrt{5.00^2-3.00^2-2.00^2}=\\sqrt{12.0}\\approx3.464\\ \\mathrm{GeV}</span><p>and in <i>S'</i>,</p><span class=\"fl-display\">\\sqrt{4.00^2-0^2-2.00^2}=\\sqrt{12.0}\\ \\mathrm{GeV}</span><p>The agreement checks every component and sign.</p>",
    "heading": "Worked Example 9 - Transforming a massive particle",
    "kind": "example"
   },
   {
    "body": "<p>For a photon moving along <i>+x</i>, <i>p<sub>x</sub>=E/c</i>. The energy transformation becomes</p><span class=\"fl-display\">E'=\\gamma_VE(1-\\beta_V)=E\\sqrt{\\frac{1-\\beta_V}{1+\\beta_V}}</span><p>Since <i>E=hν</i>, the frequency transforms by the same factor. Chasing the photon produces a redshift. A photon moving along <i>-x</i> has <i>p<sub>x</sub>=-E/c</i>, producing the reciprocal blueshift.</p><p>The photon has zero invariant mass:</p><span class=\"fl-display\">p^\\mu p_\\mu=\\frac{E^2}{c^2}-p^2=0</span><p>Zero norm does not mean zero four-vector. A photon can carry nonzero energy and momentum, but no inertial boost reaches a rest frame because that would require <i>V=c</i>.</p>",
    "heading": "Photon energy and the Doppler effect"
   },
   {
    "body": "<p>A <i>500 nm</i> photon travels along <i>+x</i>. An observer moves along <i>+x</i> at <i>0.80c</i>. The frequency factor is</p><span class=\"fl-display\">\\sqrt{\\frac{1-0.80}{1+0.80}}=\\frac13</span><p>Thus <i>ν'=ν/3</i>. Since wavelength in vacuum is <i>c/ν</i>, the observer measures</p><span class=\"fl-display\">\\lambda'=3(500\\ \\mathrm{nm})=1500\\ \\mathrm{nm}</span><p>The result is a redshift because the observer moves in the propagation direction. Reversing the observer velocity gives a <i>3</i>-fold blueshift.</p>",
    "heading": "Worked Example 10 - Photon Doppler shift",
    "kind": "example"
   },
   {
    "body": "<p>The spatial momentum <b><i>p</i></b> rotates normally when spatial axes rotate. Under a boost, it mixes with <i>E/c</i>. Energy is therefore not a Lorentz scalar even though it is a scalar under ordinary spatial rotations. The words \"scalar\" and \"vector\" must name the transformation group: three-scalar, three-vector, Lorentz scalar, or four-vector.</p><p>Four-acceleration <i>A<sup>μ</sup>=dU<sup>μ</sup>/dτ</i> is another four-vector. Differentiating the fixed norm <i>U<sup>μ</sup> U<sub>μ</sub>=c<sup>2</sup></i> gives</p><span class=\"fl-display\">U^\\mu A_\\mu=0</span><p>Minkowski orthogonality does not imply a visually right Euclidean angle. In the momentary rest frame, <i>U<sup>μ</sup>=(c,</i><b><i>0</i></b><i>)</i>, so <i>A<sup>0</sup>=0</i> and the four-acceleration is purely spatial there.</p>",
    "heading": "Four-vector versus three-vector geometry"
   },
   {
    "body": "<p>If a boost makes <i>p'<sub>x</sub>=0</i>, has it necessarily reached the particle rest frame?</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Transverse momentum may remain, as Worked Example 9 shows. A rest frame requires all three spatial momentum components to vanish.</p>"
   },
   {
    "heading": "Self-check · A second boost to rest",
    "kind": "check",
    "body": "<p>After the first boost in Worked Example 9, the particle has <span class=\"fl-inline\">E'=4.00\\ \\mathrm{GeV}</span> and only <span class=\"fl-inline\">p'_y=2.00\\ \\mathrm{GeV}/c</span> remains. What second boost in this frame brings it to rest? What energy does the final observer measure?</p>",
    "answer": "<p>Set <span class=\"fl-inline\">p''_yc=\\gamma_w(p'_yc-\\beta_w E')=0</span>. A boost along <span class=\"fl-inline\">+y'</span> at <span class=\"fl-inline\">w=0.50c</span> cancels the remaining momentum and leaves <span class=\"fl-inline\">p''_x=0</span>.</p><span class=\"fl-display\">E''=\\frac{4.00-0.50(2.00)}{\\sqrt{1-0.50^2}}\\ \\mathrm{GeV}</span><span class=\"fl-display\">=\\sqrt{12}\\ \\mathrm{GeV}.</span><p>The final energy equals the invariant mass times <span class=\"fl-inline\">c^2</span> computed from the original three components.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Four-vector algebra",
  "page": 19,
  "groups": [
   {
    "body": "<p>Use Greek indices <i>μ,ν∈{0,1,2,3}</i> for spacetime components and Latin indices <i>i,j∈{1,2,3}</i> for spatial components. A contravariant vector is</p><span class=\"fl-display\">A^\\mu=(A^0,A^1,A^2,A^3)</span><p>For the <i>(+,-,-,-)</i> signature, the metric matrix is</p><span class=\"fl-display\">g_{\\mu\\nu}=\\begin{pmatrix}1&amp;0&amp;0&amp;0\\\\0&amp;-1&amp;0&amp;0\\\\0&amp;0&amp;-1&amp;0\\\\0&amp;0&amp;0&amp;-1\\end{pmatrix}</span><p>Lowering an index means</p><span class=\"fl-display\">A_\\mu=g_{\\mu\\nu}A^\\nu</span><p>so</p><span class=\"fl-display\">A_\\mu=(A^0,-A^1,-A^2,-A^3)</span><p>Upper and lower components are not two different physical vectors. They are two component forms linked by the metric. With the opposite metric signature, all signs reverse systematically.</p>",
    "heading": "Components, indices, and the metric"
   },
   {
    "body": "<p>Four-vectors add component by component:</p><span class=\"fl-display\">(A+B)^\\mu=A^\\mu+B^\\mu</span><p>An equation <i>A<sup>μ</sup>=B<sup>μ</sup></i> means four component equations in any chosen frame. Because Lorentz transformations are linear, if the equation holds in one inertial frame it holds after applying the same transformation to both sides.</p><p>This is why energy conservation and momentum conservation belong together:</p><span class=\"fl-display\">\\sum_{\\mathrm{in}}p^\\mu=\\sum_{\\mathrm{out}}p^\\mu</span><p>Its time component is energy conservation, and its three spatial components are momentum conservation. Conserving only three-momentum without energy would be like asserting equality of only selected components of an ordinary vector: a boost would mix an omitted component back in.</p>",
    "heading": "Addition and equality"
   },
   {
    "body": "<p>A parent at rest has mass <i>5.00 GeV/c<sup>2</sup></i> and decays into two products. In the parent rest frame suppose one daughter has</p><span class=\"fl-display\">p_1^\\mu=(3.00,2.00,0,0)\\ \\mathrm{GeV}/c</span><p>Four-momentum conservation requires</p><span class=\"fl-display\">p_2^\\mu=(5.00,\\mathbf0)-(3.00,2.00,0,0)=(2.00,-2.00,0,0)\\ \\mathrm{GeV}/c</span><p>The second vector has zero norm because <i>2.00<sup>2</sup>-2.00<sup>2</sup>=0</i>, so it can describe a photon. The first daughter's norm is <i>3.00<sup>2</sup>-2.00<sup>2</sup>=5.00</i>, giving mass <i>√(5) GeV/c<sup>2</sup></i>. Energy and vector momentum both balance.</p>",
    "heading": "Worked Example 11 - Component conservation",
    "kind": "example"
   },
   {
    "body": "<p>The invariant scalar product of four-vectors <i>A<sup>μ</sup></i> and <i>B<sup>μ</sup></i> is</p><span class=\"fl-display\">A\\cdot B=g_{\\mu\\nu}A^\\mu B^\\nu=A^0B^0-A^1B^1-A^2B^2-A^3B^3</span><p>In compact Einstein notation, a repeated upper-lower index is summed:</p><span class=\"fl-display\">A\\cdot B=A^\\mu B_\\mu</span><p>The squared norm is <i>A<sup>2</sup>=A· A</i>. Unlike a Euclidean length squared, it can be positive, negative, or zero for a nonzero vector.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-17T-22-18.webp\" alt=\"space · time · A · B · A · B · frame invariant · The Minkowski scalar product is preserved by Lorentz transformations\"></button><figcaption>The Minkowski dot product adds time components and subtracts aligned spatial components to form a Lorentz scalar.</figcaption></figure>",
    "heading": "Minkowski scalar product"
   },
   {
    "body": "<p>A boost along <span class=\"fl-inline\">x</span> mixes only components 0 and 1. For <span class=\"fl-inline\">A</span> these become</p><span class=\"fl-display\">{A'}^0=\\gamma(A^0-\\beta A^1),\\quad {A'}^1=\\gamma(A^1-\\beta A^0)</span><p>Apply the same boost to <span class=\"fl-inline\">B</span> and form the product of the time components minus the product of the longitudinal components. The mixed terms <span class=\"fl-inline\">A^0B^1</span> and <span class=\"fl-inline\">A^1B^0</span> each occur twice with opposite signs,</p><span class=\"fl-display\">\\begin{aligned}&amp;{A'}^0{B'}^0-{A'}^1{B'}^1\\\\&amp;=\\gamma^2[(A^0-\\beta A^1)(B^0-\\beta B^1)\\\\&amp;\\qquad-(A^1-\\beta A^0)(B^1-\\beta B^0)]\\\\&amp;=\\gamma^2(1-\\beta^2)(A^0B^0-A^1B^1)\\\\&amp;=A^0B^0-A^1B^1\\end{aligned}</span><p>The remaining factor <span class=\"fl-inline\">\\gamma^2(1-\\beta^2)</span> equals one. The two transverse products enter with minus signs and remain unchanged, so the full scalar product is invariant.</p>",
    "heading": "Explicit invariance of a dot product"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate the scalar product of</p><span class=\"fl-display\">A^\\mu=(5,3,0,0),\\quad B^\\mu=(4,1,2,0)</span><p>before and after a boost at <span class=\"fl-inline\">\\beta=0.60</span> along <span class=\"fl-inline\">+x</span>.</p><p><b>Solution.</b> Using the time-positive metric gives</p><span class=\"fl-display\">A\\cdot B=5(4)-3(1)-0(2)=17</span><p>Now <span class=\"fl-inline\">\\gamma=1.25</span>. For the first vector, the time component becomes <span class=\"fl-inline\">1.25(5-0.60\\times3)=4</span>, while <span class=\"fl-inline\">3-0.60\\times5=0</span> makes the longitudinal component vanish,</p><span class=\"fl-display\">A'=(4.00,0,0,0)</span><p>For the second vector the time component is <span class=\"fl-inline\">1.25(4-0.60)=4.25</span>, the longitudinal component is <span class=\"fl-inline\">1.25(1-0.60\\times4)=-1.75</span> and the transverse entries are unchanged,</p><span class=\"fl-display\">B'=(4.25,-1.75,2,0)</span><p>Only the time component of <span class=\"fl-inline\">A'</span> contributes to the new scalar product,</p><span class=\"fl-display\">A'\\cdot B'=4.00(4.25)-0(-1.75)-0(2)=17</span><p>The zero in <span class=\"fl-inline\">A'</span> makes the arithmetic short. As a separate check, <span class=\"fl-inline\">B^2=4^2-1^2-2^2=11</span> and <span class=\"fl-inline\">(B')^2=4.25^2-1.75^2-2^2=11</span>.</p>",
    "heading": "Worked Example 12 - A scalar-product check",
    "kind": "example"
   },
   {
    "body": "<p>For a massive particle, <span class=\"fl-inline\">E=\\gamma mc^2</span> and <span class=\"fl-inline\">\\mathbf p=\\gamma m\\mathbf v</span>. Subtracting the squared momentum from the squared time component leaves <span class=\"fl-inline\">\\gamma^2m^2c^2(1-v^2/c^2)=m^2c^2</span>. Thus</p><span class=\"fl-display\">p^\\mu p_\\mu=\\frac{E^2}{c^2}-\\mathbf p^2=m^2c^2</span><p>Multiplying by <span class=\"fl-inline\">c^2</span> gives the energy relation in terms of <span class=\"fl-inline\">p=|\\mathbf p|</span>,</p><span class=\"fl-display\">E^2=p^2c^2+m^2c^4</span><p>The allowed energy and momentum values for a fixed mass form its <b>mass shell</b>. A boost changes the coordinates of a point on that shell without changing its mass. A massive particle has a future-directed timelike momentum, while a photon satisfies <span class=\"fl-inline\">E=pc</span> and has null momentum.</p><p>A report of <span class=\"fl-inline\">E&lt;pc</span> for a complete isolated collection of ordinary physical particles would give a negative squared invariant mass. Check units, calibration, missing energy and whether the quoted energy is total or kinetic before interpreting that result.</p>",
    "heading": "Four-momentum norm and mass shell"
   },
   {
    "body": "<p><b>Problem.</b> A particle has total energy <span class=\"fl-inline\">13.0\\,\\mathrm{GeV}</span> and momentum magnitude <span class=\"fl-inline\">12.0\\,\\mathrm{GeV}/c</span>. Find its invariant mass and speed.</p><p><b>Solution.</b> First form <span class=\"fl-inline\">pc</span> so both quantities are energies. The difference of squares factors as <span class=\"fl-inline\">(13-12)(13+12)=25</span> in <span class=\"fl-inline\">\\mathrm{GeV}^2</span>. Thus</p><span class=\"fl-display\">mc^2=\\sqrt{13.0^2-12.0^2}\\ \\mathrm{GeV}=5.00\\ \\mathrm{GeV}</span><p>The particle has mass <span class=\"fl-inline\">5.00\\,\\mathrm{GeV}/c^2</span> and kinetic energy <span class=\"fl-inline\">8.00\\,\\mathrm{GeV}</span>. Dividing <span class=\"fl-inline\">\\gamma mv</span> by <span class=\"fl-inline\">\\gamma mc^2</span> eliminates the mass and Lorentz factor,</p><span class=\"fl-display\">\\beta=\\frac{pc}E=\\frac{12}{13}\\approx0.923</span><p>For a check, <span class=\"fl-inline\">E/(mc^2)=13/5=2.60</span> gives the Lorentz factor. Invert its definition,</p><span class=\"fl-display\">\\sqrt{1-\\gamma^{-2}}\\approx0.923</span><p>This confirms <span class=\"fl-inline\">v\\simeq0.923c</span>. Using <span class=\"fl-inline\">K</span> in place of <span class=\"fl-inline\">E</span> in the speed ratio would give <span class=\"fl-inline\">12/8&gt;1</span>.</p>",
    "heading": "Worked Example 13 - Inferring mass and speed",
    "kind": "example"
   },
   {
    "body": "<p>Add energy and all three <b>signed</b> momentum components in a common frame. For a collection of free particles this gives</p><span class=\"fl-display\">P^\\mu_{\\mathrm{tot}}=\\sum_i p_i^\\mu=\\left(\\frac{E_{\\mathrm{tot}}}c,\\mathbf P_{\\mathrm{tot}}\\right)</span><p>For a complete interacting system, include any energy and momentum carried by fields and binding as well. Take the norm only after summing,</p><span class=\"fl-display\">M^2c^4=E_{\\mathrm{tot}}^2-\\mathbf P_{\\mathrm{tot}}^2c^2</span><p>When <span class=\"fl-inline\">\\mathbf P_{\\rm tot}=0</span>, the system mass is the total energy in that frame divided by <span class=\"fl-inline\">c^2</span>. Relative kinetic energy in the center-of-momentum frame contributes to the mass. Binding can reduce a system’s energy below the sum for its separated parts.</p>",
    "heading": "System four-momentum and invariant mass"
   },
   {
    "body": "<p><b>Problem.</b> Two photons each have energy <span class=\"fl-inline\">2.00\\,\\mathrm{MeV}</span>. Compare the invariant mass of the pair for opposite and identical propagation directions. What changes at an intermediate angle?</p><p><b>Solution.</b> Each photon has momentum magnitude <span class=\"fl-inline\">E/c</span>. For opposite directions, the momenta cancel and the total energy is <span class=\"fl-inline\">4.00\\,\\mathrm{MeV}</span>. Thus</p><span class=\"fl-display\">M=\\frac{4.00\\ \\mathrm{MeV}}{c^2}</span><p>For the same direction, the momenta instead add to <span class=\"fl-inline\">4.00\\,\\mathrm{MeV}/c</span>. With energies in MeV, the squared rest energy in <span class=\"fl-inline\">\\mathrm{MeV}^2</span> becomes</p><span class=\"fl-display\">M^2c^4=(4.00)^2-(4.00)^2=0</span><p>To interpolate between these limits, allow arbitrary photon energies <span class=\"fl-inline\">E_1,E_2</span> and angle <span class=\"fl-inline\">\\theta</span>. The spatial momentum sum obeys</p><span class=\"fl-display\">c^2|\\mathbf P_{\\rm tot}|^2=E_1^2+E_2^2+2E_1E_2\\cos\\theta.</span><p>Subtract this from <span class=\"fl-inline\">(E_1+E_2)^2</span>. The individual squared energies cancel, leaving</p><span class=\"fl-display\">M^2c^4=2E_1E_2(1-\\cos\\theta)</span><p>At right angles the original pair has <span class=\"fl-inline\">Mc^2=\\sqrt8\\,\\mathrm{MeV}\\simeq2.83\\,\\mathrm{MeV}</span>. The individual photon masses remain zero in all three geometries.</p>",
    "heading": "Worked Example 14 - Two photons as a massive system",
    "kind": "example"
   },
   {
    "body": "<p>For incoming four-momenta <span class=\"fl-inline\">p_1</span> and <span class=\"fl-inline\">p_2</span> the total <span class=\"fl-inline\">P=p_1+p_2</span> satisfies</p><span class=\"fl-display\">P^2=p_1^2+p_2^2+2p_1\\cdot p_2</span><p>Consider a projectile of <b>total</b> energy <span class=\"fl-inline\">E_b</span> striking an equal-mass target at rest. Each momentum has squared norm <span class=\"fl-inline\">m^2c^2</span>. The target has no spatial momentum, so the cross term uses only the time components,</p><span class=\"fl-display\">p_1\\cdot p_2=(E_b/c)(mc)=mE_b.</span><p>Divide <span class=\"fl-inline\">P^2</span> by <span class=\"fl-inline\">c^2</span> to express the result in mass-squared units,</p><span class=\"fl-display\">M_{\\mathrm{sys}}^2=2m^2+\\frac{2mE_b}{c^2}</span><p>Multiplying by <span class=\"fl-inline\">c^4</span> gives the center-of-momentum energy squared,</p><span class=\"fl-display\">E_{\\mathrm{CM}}^2=2m^2c^4+2mc^2E_b</span><p>At zero beam kinetic energy <span class=\"fl-inline\">E_b=mc^2</span> this gives <span class=\"fl-inline\">E_{\\rm CM}=2mc^2</span>, the rest energy of the two particles. For <span class=\"fl-inline\">E_b\\gg mc^2</span>, the growth is proportional to <span class=\"fl-inline\">\\sqrt{E_b}</span> because the system also carries forward momentum.</p>",
    "heading": "Scalar products in collision kinematics"
   },
   {
    "body": "<p><b>Problem.</b> A proton of <b>total</b> laboratory energy <span class=\"fl-inline\">10.0\\,\\mathrm{GeV}</span> strikes a proton at rest. Use <span class=\"fl-inline\">m_pc^2=0.938\\,\\mathrm{GeV}</span>. Find the center-of-momentum energy and compare it with the result if the quoted <span class=\"fl-inline\">10.0\\,\\mathrm{GeV}</span> were kinetic energy.</p><p><b>Solution.</b> The target supplies its rest energy and zero momentum. Substitute the projectile’s total energy in the equal-mass expression,</p><span class=\"fl-display\">E_{\\mathrm{CM}}=\\sqrt{2(0.938)^2+2(0.938)(10.0)}\\ \\mathrm{GeV}\\approx4.53\\ \\mathrm{GeV}</span><p>This is smaller than the laboratory energy sum <span class=\"fl-inline\">10.938\\,\\mathrm{GeV}</span>. As a check, the lab momentum has <span class=\"fl-inline\">pc=\\sqrt{10.0^2-0.938^2}\\,\\mathrm{GeV}</span>. Subtracting its square from the squared energy sum gives the same invariant.</p><p>If the beam label gives kinetic energy, first add the projectile rest energy. Then <span class=\"fl-inline\">E_b=10.938\\,\\mathrm{GeV}</span> and</p><span class=\"fl-display\">E_{\\rm CM}=\\sqrt{2(0.938)(0.938+10.938)}\\,\\mathrm{GeV}\\simeq4.72\\,\\mathrm{GeV}.</span><p>The distinction concerns what the beam energy includes. The target rest energy enters once in either calculation.</p>",
    "heading": "Worked Example 15 - Fixed-target invariant",
    "kind": "example"
   },
   {
    "body": "<p><b>Conservation compares times.</b> In one fixed frame a closed collision obeys <span class=\"fl-inline\">P^\\mu_{\\rm before}=P^\\mu_{\\rm after}</span>. If you boost both sides by the same Lorentz transformation, they remain equal. Each observer therefore finds a consistent energy balance, even if the two observers assign different total energies.</p><p><b>Invariance compares frames.</b> The norm <span class=\"fl-inline\">P^\\mu P_\\mu</span> of that same system has the same value in each frame. A sum of individual rest masses can change through a reaction because relative kinetic energy and internal excitation contribute to the total energy.</p><p>An apparent imbalance can point to an incomplete system. Fields carry energy and momentum, radiation can leave the detector and a support can take recoil. Check the system boundary before attributing the imbalance to an unseen particle.</p>",
    "heading": "Conservation, invariance and subsystems"
   },
   {
    "body": "<p><b>Problem.</b> An initial state in its center-of-momentum frame has four-momentum</p><span class=\"fl-display\">P_{\\mathrm{in}}^\\mu=(10.0,\\mathbf 0)\\ \\mathrm{GeV}/c</span><p>The detected products sum to</p><span class=\"fl-display\">P_{\\mathrm{vis}}^\\mu=(7.00,3.00,0,0)\\ \\mathrm{GeV}/c</span><p>Determine the missing four-momentum and test whether it could belong to a single photon.</p><p><b>Solution.</b> Subtract the measured final four-vector component by component. The initial momentum is zero, so the missing spatial component must point opposite to the visible one,</p><span class=\"fl-display\">P_{\\mathrm{miss}}^\\mu=P_{\\mathrm{in}}^\\mu-P_{\\mathrm{vis}}^\\mu=(3.00,-3.00,0,0)\\ \\mathrm{GeV}/c</span><p>Compute its squared rest energy,</p><span class=\"fl-display\">M_{\\rm miss}^2c^4=(3.00^2-3.00^2)\\,\\mathrm{GeV}^2=0.</span><p>The missing energy is positive and <span class=\"fl-inline\">E_{\\rm miss}=|\\mathbf P_{\\rm miss}|c</span>. One <span class=\"fl-inline\">3.00\\,\\mathrm{GeV}</span> photon moving toward <span class=\"fl-inline\">-x</span> would fit. Two photons of <span class=\"fl-inline\">1.00</span> and <span class=\"fl-inline\">2.00\\,\\mathrm{GeV}</span> traveling together in that direction give exactly the same sum. Detector losses can also mimic missing momentum.</p>",
    "heading": "Worked Example 16 - Missing four-momentum",
    "kind": "example"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">W^\\mu</span> be the observer’s future-directed four-velocity, with <span class=\"fl-inline\">W\\cdot W=c^2</span>. In the observer’s rest frame <span class=\"fl-inline\">W^\\mu=(c,\\mathbf 0)</span>, so <span class=\"fl-inline\">p\\cdot W=(E/c)c=E</span>. The scalar product gives that observer’s measured energy in any coordinates,</p><span class=\"fl-display\">E_{\\mathrm{observed}}=p^\\mu W_\\mu</span><p>To extract the spatial part, subtract the component parallel to <span class=\"fl-inline\">W</span>. Define</p><span class=\"fl-display\">p_\\perp^\\mu=p^\\mu-\\frac{p\\cdot W}{c^2}W^\\mu.</span><p>The contraction <span class=\"fl-inline\">p_\\perp\\cdot W</span> vanishes because the subtracted term contributes <span class=\"fl-inline\">(p\\cdot W)W^2/c^2=p\\cdot W</span>. In the observer’s own coordinates <span class=\"fl-inline\">p_\\perp^\\mu=(0,\\mathbf p_{\\rm obs})</span>. With the time-positive metric, <span class=\"fl-inline\">p_\\perp^2=-|\\mathbf p_{\\rm obs}|^2</span>.</p><p>Changing coordinates transforms both <span class=\"fl-inline\">p</span> and <span class=\"fl-inline\">W</span> together. Choosing a different observer changes <span class=\"fl-inline\">W</span> physically and can change the energy reported for the same particle.</p>",
    "heading": "An observer’s energy and spatial momentum"
   },
   {
    "body": "<p><b>Problem.</b> A particle of mass <span class=\"fl-inline\">m</span> rests in <span class=\"fl-inline\">S</span>, so <span class=\"fl-inline\">p^\\mu=(mc,\\mathbf0)</span>. Find the energy and signed longitudinal momentum measured by an observer moving at <span class=\"fl-inline\">0.60c</span> along <span class=\"fl-inline\">+x</span>.</p><p><b>Solution.</b> In <span class=\"fl-inline\">S</span> the observer has Lorentz factor <span class=\"fl-inline\">1.25</span> and four-velocity</p><span class=\"fl-display\">W^\\mu=\\gamma(c,0.60c,0,0)=(1.25c,0.75c,0,0)</span><p>The particle has no spatial momentum in <span class=\"fl-inline\">S</span>, so only the time entries contribute to the scalar product,</p><span class=\"fl-display\">p\\cdot W=(mc)(1.25c)=1.25mc^2</span><p>In the observer’s frame the particle moves toward <span class=\"fl-inline\">-x</span>. The momentum is therefore <span class=\"fl-inline\">p'_x=1.25m(-0.60c)=-0.75mc</span>. The invariant check gives</p><span class=\"fl-display\">(1.25mc^2)^2-(-0.75mc)^2c^2=m^2c^4.</span><p>The measured energy includes <span class=\"fl-inline\">0.25mc^2</span> of kinetic energy, even though the original observer measured only the rest energy.</p>",
    "heading": "Worked Example 17 - Observer-measured energy",
    "kind": "example"
   },
   {
    "body": "<p>If a four-vector has <span class=\"fl-inline\">A^2=0</span>, must every component be zero? Give a concrete example.</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p>No. In the time-positive convention <span class=\"fl-inline\">A^\\mu=(5,3,4,0)</span> has squared norm <span class=\"fl-inline\">25-9-16=0</span>. Its nonzero time component equals the length of its spatial part. A photon four-momentum has precisely this relation.</p>"
   },
   {
    "heading": "Self-check · Positive energy and a negative squared mass",
    "kind": "check",
    "body": "<p>An instrument reports <span class=\"fl-inline\">8.00\\,\\mathrm{GeV}</span> of energy and <span class=\"fl-inline\">12.0\\,\\mathrm{GeV}/c</span> of momentum for a particle of known mass <span class=\"fl-inline\">5.00\\,\\mathrm{GeV}/c^2</span>. Does the energy entry have to be an error?</p>",
    "answer": "<p>Check whether the instrument reports total or kinetic energy. With total energy <span class=\"fl-inline\">8.00\\,\\mathrm{GeV}</span>, the inferred squared rest energy would be <span class=\"fl-inline\">8^2-12^2=-80</span> in <span class=\"fl-inline\">\\mathrm{GeV}^2</span>, impossible for this particle. If the entry is kinetic energy, first add <span class=\"fl-inline\">mc^2=5.00\\,\\mathrm{GeV}</span>.</p><span class=\"fl-display\">E^2-(pc)^2=\\left[(8+5)^2-12^2\\right]\\mathrm{GeV}^2=25\\,\\mathrm{GeV}^2.</span><p>This agrees with the known mass. The entry is consistent when interpreted as kinetic energy.</p>"
   },
   {
    "heading": "Worked example 17A - Unequal photons and a moving center of momentum",
    "kind": "example",
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">9.00\\,\\mathrm{MeV}</span> photon travels along <span class=\"fl-inline\">+x</span> and a <span class=\"fl-inline\">1.00\\,\\mathrm{MeV}</span> photon travels along <span class=\"fl-inline\">-x</span>. Find the observer who measures zero total momentum and the two photon energies in that frame.</p><p><b>Solution.</b> In the lab the total energy is <span class=\"fl-inline\">10.0\\,\\mathrm{MeV}</span> and <span class=\"fl-inline\">P_xc=8.00\\,\\mathrm{MeV}</span>. A boost that eliminates this momentum satisfies</p><span class=\"fl-display\">P'_xc=\\gamma(P_xc-\\beta E_{\\rm tot})=0.</span><p>Thus <span class=\"fl-inline\">\\beta=0.800</span> and <span class=\"fl-inline\">\\gamma=5/3</span>. The forward and backward photon momenta have opposite signs, so their energies transform differently,</p><span class=\"fl-display\">\\begin{aligned}E'_1&amp;=\\tfrac53(9.00)(1-0.800)\\,\\mathrm{MeV}=3.00\\,\\mathrm{MeV},\\\\E'_2&amp;=\\tfrac53(1.00)(1+0.800)\\,\\mathrm{MeV}=3.00\\,\\mathrm{MeV}.\\end{aligned}</span><p>They now have equal and opposite momenta. Their energy sum <span class=\"fl-inline\">6.00\\,\\mathrm{MeV}</span> matches <span class=\"fl-inline\">\\sqrt{10^2-8^2}\\,\\mathrm{MeV}</span> from the lab data.</p>"
   },
   {
    "heading": "Self-check · Which way does the zero-momentum frame move?",
    "kind": "check",
    "body": "<p>Reverse both photon directions in the <span class=\"fl-inline\">9.00\\,\\mathrm{MeV}</span> and <span class=\"fl-inline\">1.00\\,\\mathrm{MeV}</span> example while keeping their energies. Which quantities change among the boost velocity, the pair mass and each photon’s energy in the center-of-momentum frame?</p>",
    "answer": "<p>The lab momentum changes from <span class=\"fl-inline\">+8.00</span> to <span class=\"fl-inline\">-8.00\\,\\mathrm{MeV}/c</span>, so the required boost changes from <span class=\"fl-inline\">+0.800c</span> to <span class=\"fl-inline\">-0.800c</span>. The squared momentum stays fixed. The pair mass remains <span class=\"fl-inline\">6.00\\,\\mathrm{MeV}/c^2</span>, and the two opposing photons still have <span class=\"fl-inline\">3.00\\,\\mathrm{MeV}</span> each in their center-of-momentum frame.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 27,
  "groups": [
   {
    "heading": "Extended applications and synthesis",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>For one-dimensional motion,</p><span class=\"fl-display\">U^\\mu=c(\\cosh\\eta,\\sinh\\eta,0,0)</span><p>and</p><span class=\"fl-display\">p^\\mu=mc(\\cosh\\eta,\\sinh\\eta,0,0)</span><p>The energy and momentum are</p><span class=\"fl-display\">E=mc^2\\cosh\\eta,\\quad p_x=mc\\sinh\\eta</span><p>The invariant follows immediately from the hyperbolic identity. A boost subtracts its rapidity from the particle rapidity, explaining why the same matrix transforms positions, velocities through their tangents, and four-momenta.</p>",
    "heading": "Rapidity and four-vector components"
   },
   {
    "body": "<p>One spacecraft moves at <i>0.60c</i> relative to Earth, for which</p><span class=\"fl-display\">\\eta_1=\\operatorname{artanh}(0.60)\\approx0.693</span><p>A probe moves at <i>0.60c</i> forward relative to the craft, with the same rapidity. Earth assigns total rapidity <i>1.386</i>, so</p><span class=\"fl-display\">\\beta_{\\mathrm{total}}\\approx\\tanh(1.386)\\approx0.882</span><p>Direct velocity addition gives</p><span class=\"fl-display\">\\frac{0.60+0.60}{1+0.36}\\approx0.882</span><p>confirming the result. Adding ordinary velocities would incorrectly give <i>1.20c</i>.</p>",
    "heading": "Worked Example 18 - Adding rapidities",
    "kind": "example"
   },
   {
    "body": "<p>At a decay vertex, four-momentum conservation means the incoming arrow equals the vector sum of outgoing arrows in energy-momentum space. The spacetime worldlines and momentum arrows occupy different mathematical spaces, but they are linked: momentum is tangent to a free massive worldline, while an interaction changes that tangent.</p><p>For a two-body decay of a parent of mass <i>M</i> at rest, the daughter momenta are equal and opposite. Dot-product algebra yields</p><span class=\"fl-display\">E_1=\\frac{M^2+m_1^2-m_2^2}{2M}c^2,\\quad E_2=\\frac{M^2+m_2^2-m_1^2}{2M}c^2</span><p>These expressions assume masses are all written in the same units. They reveal that unequal daughter masses produce unequal energies even though momentum magnitudes match.</p>",
    "heading": "Decay geometry"
   },
   {
    "body": "<p>Let <i>M=5.00 GeV/c<sup>2</sup></i>, <i>m<sub>1</sub>=3.00 GeV/c<sup>2</sup></i>, and <i>m<sub>2</sub>=1.00 GeV/c<sup>2</sup></i>. In natural units,</p><span class=\"fl-display\">E_1=\\frac{25+9-1}{10}=3.30\\ \\mathrm{GeV}</span><span class=\"fl-display\">E_2=\\frac{25+1-9}{10}=1.70\\ \\mathrm{GeV}</span><p>The common momentum magnitude is</p><span class=\"fl-display\">pc=\\sqrt{E_1^2-m_1^2c^4}=\\sqrt{10.89-9.00}\\approx1.375\\ \\mathrm{GeV}</span><p>The energy sum is <i>5.00 GeV</i>, and momenta cancel, satisfying all four component equations.</p>",
    "heading": "Worked Example 19 - Unequal-mass decay",
    "kind": "example"
   },
   {
    "body": "<p>In experimental work, four-vectors are reconstructed from detector measurements with uncertainty. The invariant mass calculated from a sum is nonlinear, so uncertainties in energy, momentum magnitude, and angle can correlate. A negative reconstructed <i>M<sup>2</sup></i> for a supposedly massive state does not establish a spacelike particle; it usually indicates resolution, missing products, background, or an ill-defined subsystem.</p><p>Frame invariance provides a calibration check but not immunity to bias. If every energy is scaled incorrectly while momentum is not, reconstructed norms shift. Analysts use control reactions, redundant detector subsystems, covariance matrices, and simulations to estimate such effects.</p>",
    "heading": "Measurement uncertainty and invariant reconstruction"
   },
   {
    "body": "<p>Two photons each have energy <i>1.00 GeV</i> and meet at angle <i>θ=60°</i>. Their invariant mass is</p><span class=\"fl-display\">M^2c^4=2(1.00)(1.00)(1-\\cos60^\\circ)=1.00\\ \\mathrm{GeV}^2</span><p>so <i>M=1.00 GeV/c<sup>2</sup></i>.</p><p>If the angle were mistakenly reconstructed as <i>55°</i>,</p><span class=\"fl-display\">Mc^2=\\sqrt{2[1-\\cos55^\\circ]}\\ \\mathrm{GeV}\\approx0.923\\ \\mathrm{GeV}</span><p>An angular bias of <i>5°</i> would shift the inferred mass by about <i>7.7%</i>, showing why detector geometry matters.</p>",
    "heading": "Worked Example 20 - Sensitivity to opening angle",
    "kind": "example"
   },
   {
    "body": "<p>Spacetime coordinates are not labels pasted onto nature without a measurement procedure. An inertial observer can assign a distant event radar coordinates by sending a light pulse at proper time <i>τ<sub>-</sub></i>, receiving its echo at <i>τ<sub>+</sub></i>, and defining</p><span class=\"fl-display\">t_{\\mathrm{radar}}=\\frac{\\tau_++\\tau_-}2,\\quad r_{\\mathrm{radar}}=\\frac{c(\\tau_+-\\tau_-)}2</span><p>The average assigns time; half the round-trip light distance assigns range. For an inertial observer in flat spacetime, this procedure reproduces Einstein synchronization. Another moving observer has a different worldline, emission time, and return time, so a spacelike event receives different coordinates. The event itself and any intersection of physical worldlines remain common.</p><p>Radar coordinates also clarify why one-way speed measurements require synchronized separated clocks while round-trip speed measurements need only one clock. The invariant <i>c</i> is not based on assuming that every remote clock happens to agree; a synchronization convention is constructed so that the two directions are symmetric in an inertial frame, and Lorentz transformations connect consistent constructions.</p>",
    "heading": "Operational coordinates by radar"
   },
   {
    "body": "<p>An observer emits a pulse at <i>τ<sub>-</sub>=4.00 μs</i> and receives the reflection at <i>τ<sub>+</sub>=10.0 μs</i>. The assigned radar time is</p><span class=\"fl-display\">t_{\\mathrm{radar}}=7.00\\ \\mu\\mathrm s</span><p>and range is</p><span class=\"fl-display\">r_{\\mathrm{radar}}=\\frac{(3.00\\times10^8)(6.00\\times10^{-6})}2=900\\ \\mathrm m</span><p>The reflecting event is not observed at <i>7.00 μs</i>; the return is observed at <i>10.0 μs</i>. The earlier value is an inferred coordinate based on the two light legs.</p>",
    "heading": "Worked Example 21 - Radar ranging",
    "kind": "example"
   },
   {
    "body": "<p>Events at fixed timelike interval from the origin satisfy</p><span class=\"fl-display\">(ct)^2-x^2=c^2\\tau^2</span><p>They lie on a hyperbola, not a Euclidean circle. Every event on the future branch can be reached by an inertial clock that departed the origin and accumulated the same proper time <i>τ</i>, though the coordinate time and position differ among those clocks.</p><p>Similarly, a fixed spacelike proper distance satisfies</p><span class=\"fl-display\">x^2-(ct)^2=\\ell^2</span><p>These hyperbolae provide calibration curves for a Minkowski diagram. Ordinary tick marks copied perpendicularly onto tilted axes would be wrong because the geometry is not Euclidean. The hyperbolae locate events whose primed coordinate equals a selected unit while preserving the light diagonals.</p>",
    "heading": "Hyperbolae and clock calibration"
   },
   {
    "body": "<p>Take <i>τ=3.00 μs</i>, so <i>cτ=900 m</i>. An event on the same hyperbola at <i>x=1200 m</i> must satisfy</p><span class=\"fl-display\">ct=\\sqrt{x^2+(c\\tau)^2}=\\sqrt{1200^2+900^2}=1500\\ \\mathrm m</span><p>Thus <i>t=5.00 μs</i>. The inertial speed joining the origin to the event is <i>x/t=0.80c</i>, and <i>t/γ=5.00/(5/3)=3.00 μs</i>, confirming the hyperbola's meaning.</p>",
    "heading": "Worked Example 22 - One proper-time hyperbola",
    "kind": "example"
   },
   {
    "body": "<p>For two timelike-separated events <i>A</i> and <i>B</i>, the intersection of the future cone of <i>A</i> with the past cone of <i>B</i> is a <b>causal</b> <b>diamond</b>. It contains all events that can both be influenced by <i>A</i> and influence <i>B</i>. Any apparatus that begins at <i>A</i>, performs intermediate operations, and reports by <i>B</i> must keep those operations inside the diamond.</p><p>This construction is useful for distributed experiments. A laboratory may schedule measurements at spacelike separation, but neither station can condition its setting on the other's just-generated outcome until a light-speed or slower message arrives. Results can later be brought together inside the common causal future. Correlation discovered later does not imply a controllable signal crossed the spacelike gap.</p><p>The diamond also helps separate prediction from influence. A station can correctly predict an event outside its current future cone using earlier shared information; accuracy alone does not prove that information traveled from the predicted event backward or faster than light.</p>",
    "heading": "Causal diamonds and finite experiments"
   },
   {
    "body": "<p>An inertial observer with four-velocity <i>W<sup>μ</sup></i> calls two nearby events simultaneous when their separation <i>Δ x<sup>μ</sup></i> is Minkowski-orthogonal to the observer's time direction:</p><span class=\"fl-display\">W_\\mu\\Delta x^\\mu=0</span><p>In the observer rest frame <i>W<sup>μ</sup>=(c,</i><b><i>0</i></b><i>)</i>, this reduces to <i>c<sup>2</sup>Δ t=0</i>. In another coordinate frame where the observer moves at <b><i>V</i></b>,</p><span class=\"fl-display\">W^\\mu=\\gamma_V(c,\\mathbf V)</span><p>and the condition becomes</p><span class=\"fl-display\">c\\Delta t-\\frac{\\mathbf V\\cdot \\Delta \\mathbf x}c=0</span><p>or</p><span class=\"fl-display\">\\Delta t=\\frac{\\mathbf V\\cdot \\Delta \\mathbf x}{c^2}</span><p>This is the familiar tilted simultaneity plane expressed without restricting motion to one spatial direction.</p>",
    "heading": "Relativity of simultaneity from a scalar equation"
   },
   {
    "body": "<p>Some four-component objects arise naturally as gradients and are covectors. If <i>φ(x)</i> is a Lorentz scalar field, then</p><span class=\"fl-display\">\\partial_\\mu\\phi=\\left(\\frac1c\\frac{\\partial\\phi}{\\partial t},\\nabla\\phi\\right)</span><p>with sign details controlled by whether the index is upper or lower. Covectors transform with the inverse Lorentz matrix so that contraction with a four-vector remains scalar.</p><p>A plane wave has invariant phase</p><span class=\"fl-display\">\\Phi=k_\\mu x^\\mu=\\omega t-\\mathbf k\\cdot \\mathbf x</span><p>Thus the wave four-vector can be written</p><span class=\"fl-display\">k^\\mu=\\left(\\frac\\omega c,\\mathbf k\\right)</span><p>For a photon, <i>p<sup>μ</sup>=ℏ k<sup>μ</sup></i>, connecting spacetime phase geometry with energy and momentum through <i>E=ℏω</i> and <b><i>p</i></b><i>=ℏ</i><b><i>k</i></b>. Doppler shift and aberration are therefore different component changes of one wave four-vector.</p>",
    "heading": "Covectors and invariant phase"
   },
   {
    "body": "<p>A wave travels along <i>+x</i>, so <i>k=ω/c</i>. Under a boost <i>+V</i>,</p><span class=\"fl-display\">\\frac{\\omega'}c=\\gamma_V\\left(\\frac\\omega c-\\beta_V k\\right)=\\gamma_V\\frac\\omega c(1-\\beta_V)</span><p>Therefore</p><span class=\"fl-display\">\\omega'=\\omega\\sqrt{\\frac{1-\\beta_V}{1+\\beta_V}}</span><p>For <i>V=0.60c</i>, the factor is <i>1/2</i>. At any event,</p><span class=\"fl-display\">\\omega't'-k'x'=\\omega t-kx</span><p>so every observer assigns the same phase to the same wave crest even while disagreeing about frequency and wavelength.</p>",
    "heading": "Worked Example 23 - Phase invariance and Doppler shift",
    "kind": "example"
   },
   {
    "body": "<p>For a physical system with future-directed timelike total four-momentum</p><span class=\"fl-display\">P^\\mu=\\left(\\frac Ec,\\mathbf P\\right)</span><p>choose a boost parallel to <b><i>P</i></b>. The longitudinal transformation is</p><span class=\"fl-display\">P'_\\parallel=\\gamma_V\\left(P-\\frac{VE}{c^2}\\right)</span><p>Setting <i>P'<sub>∥</sub>=0</i> gives</p><span class=\"fl-display\">\\mathbf V_{\\mathrm{CM}}=\\frac{c^2\\mathbf P}E</span><p>Because a timelike system satisfies <i>Pc&lt;E</i>, the speed is below <i>c</i>. In that frame, <i>P'<sup>μ</sup>=(Mc,</i><b><i>0</i></b><i>)</i>, so total energy is the invariant center-of-momentum energy <i>Mc<sup>2</sup></i>.</p><p>A null system, such as several perfectly parallel photons, satisfies <i>Pc=E</i>. The formula would require <i>V<sub>CM</sub>=c</i>, so no inertial center-of-momentum frame exists. Nonparallel photons usually form a timelike system and do have such a frame.</p>",
    "heading": "Center-of-momentum frame from four-vector algebra"
   },
   {
    "body": "<p>A system has total energy <i>E=10.0 GeV</i> and total momentum</p><span class=\"fl-display\">\\mathbf P=(3.00,4.00,0)\\ \\mathrm{GeV}/c</span><p>The momentum magnitude is <i>5.00 GeV/c</i>, so</p><span class=\"fl-display\">\\mathbf V_{\\mathrm{CM}}=\\frac{c^2\\mathbf P}E=(0.300,0.400,0)c</span><p>with magnitude <i>0.500c</i>. The system invariant mass is</p><span class=\"fl-display\">Mc^2=\\sqrt{10.0^2-5.00^2}\\ \\mathrm{GeV}\\approx8.66\\ \\mathrm{GeV}</span><p>The corresponding boost factor is <i>1/√(1-0.50<sup>2</sup>)=1.155</i>. Transforming along the momentum direction yields zero total spatial momentum and energy <i>8.66 GeV</i>, as required.</p>",
    "heading": "Worked Example 24 - Finding a system rest frame",
    "kind": "example"
   },
   {
    "body": "<p>Long verbal arguments about which clock runs slowly or which particle \"really\" has more energy become fragile when several frames or products are involved. Four-vector algebra replaces them with a small set of rules: transform linearly, contract with the metric, and conserve complete system vectors. The method does not eliminate physical interpretation; it organizes it.</p><p>The algebra also exposes what must be specified. A scalar product needs two four-vectors. A system norm needs a boundary. An observer-measured energy needs an observer four-velocity. A proper time needs a worldline. When a problem statement omits one of these ingredients, the missing information cannot be repaired by manipulating symbols more vigorously.</p>",
    "heading": "Why component algebra scales well"
   },
   {
    "body": "<p>The <i>x</i>-boost can be written as <span class=\"fl-inline\">A'^\\mu=\\Lambda^\\mu{}_\\nu A^\\nu</span>, with</p><span class=\"fl-display\">\\Lambda(V)=\\begin{pmatrix}\\gamma&amp;-\\gamma\\beta&amp;0&amp;0\\\\-\\gamma\\beta&amp;\\gamma&amp;0&amp;0\\\\0&amp;0&amp;1&amp;0\\\\0&amp;0&amp;0&amp;1\\end{pmatrix}</span><p>The metric-preservation statement is</p><span class=\"fl-display\">\\Lambda^{\\mathrm T}g\\Lambda=g</span><p>This one matrix equation guarantees preservation of every Minkowski scalar product. It is the Lorentz analogue of the Euclidean rotation condition <i>R<sup>T</sup>R=I</i>, with <i>g</i> replacing the identity matrix.</p><p>The inverse boost is obtained by reversing velocity:</p><span class=\"fl-display\">\\Lambda^{-1}(V)=\\Lambda(-V)</span><p>Multiplying the two matrices produces the identity because <i>γ<sup>2</sup>(1-β<sup>2</sup>)=1</i>. This provides a practical check on a transformation: applying <i>+V</i> and then <i>-V</i> must recover every component, not just the norm.</p><p>The boosts used here are <b>proper</b> and <b>orthochronous</b>. \"Proper\" means determinant <i>+1</i>, so spatial handedness is not reflected. \"Orthochronous\" means a future-directed timelike vector remains future-directed, so a positive-energy massive particle does not acquire negative time orientation under an ordinary inertial boost. Spatial parity and time reversal can also preserve the quadratic form, but they are discrete transformations and are not generated by smoothly changing an inertial velocity.</p>",
    "heading": "Lorentz matrices and consistency tests"
   },
   {
    "body": "<p>Start with</p><span class=\"fl-display\">A^\\mu=(10,6,2,0)</span><p>and boost at <i>β=0.60</i>, <i>γ=1.25</i>. Then</p><span class=\"fl-display\">{A'}^0=1.25(10-0.60\\times6)=8.00</span><span class=\"fl-display\">{A'}^1=1.25(6-0.60\\times10)=0</span><p>while <i>A'<sup>2</sup>=2</i>. Apply the inverse:</p><span class=\"fl-display\">A^0=1.25(8.00+0.60\\times0)=10.0</span><span class=\"fl-display\">A^1=1.25(0+0.60\\times8.00)=6.00</span><p>Both the original components and the norm</p><span class=\"fl-display\">A_\\mu A^\\mu=10^2-6^2-2^2=60</span><p>are recovered. Checking only the norm would not detect every possible component permutation, so inverse recovery and norm recovery complement one another.</p>",
    "heading": "Worked Example 25 - Matrix inverse audit",
    "kind": "example"
   },
   {
    "body": "<p>Suppressing transverse coordinates in a diagram is a visualization choice, not a physical assumption. If two events differ by</p><span class=\"fl-display\">(c\\Delta t,\\Delta x,\\Delta y,\\Delta z)=(1300,600,800,0)\\ \\mathrm m</span><p>their spatial separation is <i>1000 m</i> and</p><span class=\"fl-display\">\\Delta s^2=1300^2-600^2-800^2=6.90\\times10^5\\ \\mathrm m^2</span><p>The pair is timelike, with proper time</p><span class=\"fl-display\">\\Delta\\tau=\\frac{\\sqrt{6.90\\times10^5}\\ \\mathrm m}c\\approx2.77\\ \\mu\\mathrm s</span><p>The same-place frame moves with velocity vector</p><span class=\"fl-display\">\\mathbf V=\\frac{\\Delta \\mathbf x}{\\Delta t}=c\\left(\\frac{600}{1300},\\frac{800}{1300},0\\right)</span><p>whose magnitude is <i>0.769c</i>. Using only the plotted <i>x</i>-component would incorrectly suggest <i>0.462c</i> and would fail to make the full spatial displacement vanish.</p><p>This example generalizes a recurring lesson: an invariant uses every relevant component. A two-dimensional sketch can guide reasoning, but the calculation must restore any suppressed directions before classification, conservation, or reconstruction.</p>",
    "heading": "Three-dimensional interval practice"
   },
   {
    "heading": "Problem-solving framework",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<ul><li>Name the two events physically.</li><li>Write <i>(cΔ t,Δ x,Δ y,Δ z)</i> in one frame and one unit system.</li><li>Calculate <i>Δ s<sup>2</sup></i> before transforming.</li><li>Use the sign to decide which special frame can exist.</li><li>Draw light lines and reject any proposed causal path outside them.</li><li>Transform only after the invariant classification is clear.</li><li>Check the result by recomputing the interval.</li></ul>",
    "heading": "Event and causality problems"
   },
   {
    "body": "<ul><li>Define the system boundary and reference frame.</li><li>Write every four-momentum with a consistent component order.</li><li>Check each on-shell relation <i>p<sub>i</sub><sup>2</sup>=m<sub>i</sub><sup>2</sup>c<sup>2</sup></i>.</li><li>Add energy components and momentum vectors, not momentum magnitudes.</li><li>Use the total norm to find center-of-momentum energy or system mass.</li><li>Apply four-vector conservation across the interaction.</li><li>Transform components with one declared boost sign convention.</li><li>Check units, invariant norms, limiting cases, and physical energy signs.</li></ul>",
    "heading": "Four-momentum problems"
   },
   {
    "body": "<p>When <i>c=1</i>, speed is dimensionless, mass is quoted in energy units, and momentum is quoted in the same numerical unit as energy. To restore conventional particle-physics units:</p><ul><li>a mass number in <i>GeV</i> becomes <i>GeV/c<sup>2</sup></i>;</li><li>a momentum number becomes <i>GeV/c</i>;</li><li><i>E<sup>2</sup>=p<sup>2</sup>+m<sup>2</sup></i> becomes <i>E<sup>2</sup>=p<sup>2</sup>c<sup>2</sup>+m<sup>2</sup>c<sup>4</sup></i>;</li><li><i>p=vE</i> becomes <b><i>p</i></b><i>=</i><b><i>v</i></b><i>E/c<sup>2</sup></i>.</li></ul><p>Never restore <i>c</i> by memorized pattern alone. Verify that every additive term has the same dimensions.</p>",
    "heading": "Natural-unit restoration"
   },
   {
    "body": "<p>Before using a borrowed formula, compare its component order and metric signature with this chapter's choices. A source using <i>(-,+,+,+)</i> writes the four-momentum norm as <i>-m<sup>2</sup>c<sup>2</sup></i>, while obtaining the same energy and momentum predictions. A source may order coordinates as <i>(x,y,z,ct)</i> rather than <i>(ct,x,y,z)</i>. Neither is wrong, but copying one line without translating the surrounding convention can reverse a sign or place a factor in the wrong matrix entry.</p><p>Boost direction also needs a sentence. Here <i>S'</i> moves at <i>+V</i> relative to <i>S</i>, so a particle at rest in <i>S</i> has velocity <i>-V</i> in <i>S'</i>. This immediately checks the sign of</p><span class=\"fl-display\">p'_x=\\gamma_V\\left(p_x-\\frac{VE}{c^2}\\right)</span><p>Setting <i>p<sub>x</sub>=0</i> gives negative <i>p'<sub>x</sub></i>, as it should. Similarly, chasing a <i>+x</i> photon must reduce its energy, so <i>E'=γ(E-Vp<sub>x</sub>)</i> has the correct minus sign.</p><p>For interval classification, calculate the sign before taking any square root. Writing <i>√(Δ s<sup>2</sup>)</i> for a spacelike separation invites imaginary-number confusion; write <i>Δℓ=√(-Δ s<sup>2</sup>)</i> instead. For momentum reconstruction, retain the vector norm:</p><span class=\"fl-display\">\\mathbf P^2=P_x^2+P_y^2+P_z^2</span><p>Replacing it by <i>(P<sub>x</sub>+P<sub>y</sub>+P<sub>z</sub>)<sup>2</sup></i> invents cross terms and makes the result coordinate-axis dependent.</p>",
    "heading": "Sign and convention discipline"
   },
   {
    "body": "<p>A book uses the opposite metric signature and reports <i>p<sup>μ</sup> p<sub>μ</sub>=-m<sup>2</sup>c<sup>2</sup></i>. Does it predict a different mass?</p>",
    "heading": "Concept check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Its metric reverses the sign of every norm. After translating the convention, the same components obey the same mass-shell energy relation and yield the same positive invariant mass.</p>"
   },
   {
    "body": "<p>Can two observers disagree about a particle's energy yet agree about the scalar <i>p· W</i>?</p>",
    "heading": "Concept check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> They agree on <i>p· W</i> only when <i>W<sup>μ</sup></i> specifies the same physical observer in both coordinate descriptions. Choosing a different observer changes <i>W<sup>μ</sup></i> physically and can change the measured energy. Coordinate invariance of a contraction does not mean independence from which physical vectors are contracted.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 38,
  "groups": [
   {
    "body": "<ul><li>1 <b>\"A spacetime diagram is what an observer sees.\"</b> It is a coordinate map of events, not an optical image.</li><li>2 <b>\"Boosts are ordinary rotations.\"</b> They are hyperbolic transformations preserving a signed norm, not a positive Euclidean distance.</li><li>3 <b>\"A zero interval means the same event.\"</b> Distinct events joined by light have a nonzero separation vector with zero norm.</li><li>4 <b>\"Negative interval squared is unphysical.\"</b> With this signature it labels a spacelike separation.</li><li>5 <b>\"All frames disagree about causal order.\"</b> Timelike and null order is preserved; only spacelike order can reverse.</li><li>6 <b>\"The distant present is directly observable.\"</b> Reception shows a past emission; distant simultaneity requires a frame.</li><li>7 <b>\"Any four numbers make a four-vector.\"</b> Transformation law, not list length, defines a four-vector.</li><li>8 <b>\"Energy is a Lorentz scalar.\"</b> It is the time component of four-momentum and depends on the observer.</li><li>9 <b>\"Zero invariant mass means zero energy.\"</b> Photons have null but nonzero four-momentum.</li><li>10 <b>\"If one momentum component vanishes, the particle is at rest.\"</b> All three spatial components must vanish.</li><li>11 <b>\"Conserved and invariant mean the same thing.\"</b> They compare different states and different frames, respectively.</li><li>12 <b>\"System mass is the sum of particle masses.\"</b> Sum four-momenta first; internal energy and relative motion matter.</li><li>13 <b>\"Natural units eliminate dimensions.\"</b> They suppress conversion factors; dimensional relations remain.</li><li>14 <b>\"A negative reconstructed mass squared proves exotic physics.\"</b> Measurement, missing particles, and subsystem definition must be audited first.</li></ul>",
    "heading": "Misconception clinic",
    "kind": "alert"
   },
   {
    "body": "<ul><li>An event is a spacetime point; an object's history is a worldline.</li><li>On a <i>ct</i>-versus-<i>x</i> graph, light lies at <i>45°</i> and massive paths lie inside the light cone.</li><li>Lorentz boosts mix time and one spatial coordinate like hyperbolic rotations.</li><li>The interval <i>c<sup>2</sup>Δ t<sup>2</sup>-Δ</i><b><i>x</i></b><i><sup>2</sup></i> is invariant.</li><li>Timelike pairs have a same-place frame, spacelike pairs have a simultaneous frame, and null pairs are connected by light.</li><li>Past and future light cones define invariant causal accessibility; distant spacelike \"now\" depends on frame.</li><li>Four-position, four-velocity, four-momentum, and four-acceleration transform as four-vectors.</li><li>Energy and momentum transform together:</li></ul><span class=\"fl-display\">E'=\\gamma_V(E-Vp_x),\\quad p'_x=\\gamma_V\\left(p_x-\\frac{VE}{c^2}\\right)</span><ul><li>The Minkowski scalar product is <i>A· B=A<sup>0</sup>B<sup>0</sup>-</i><b><i>A</i></b><i>·</i><b><i>B</i></b>.</li><li>The four-momentum norm gives <i>E<sup>2</sup>=p<sup>2</sup>c<sup>2</sup>+m<sup>2</sup>c<sup>4</sup></i>.</li><li>Four-momentum conservation combines energy conservation with all three momentum-component equations.</li><li>A system's invariant mass is the norm of the summed four-momentum.</li><li>A photon has nonzero null four-momentum, <i>E=pc</i>, and no inertial rest frame.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\begin{aligned}ct'&amp;=\\gamma_V(ct-\\beta_V x)\\\\x'&amp;=\\gamma_V(x-\\beta_Vct)\\\\y'&amp;=y,\\quad z'=z\\end{aligned}</span><span class=\"fl-display\">\\gamma_V=\\frac1{\\sqrt{1-\\beta_V^2}},\\quad \\beta_V=\\frac Vc</span>",
    "heading": "Lorentz boost along x"
   },
   {
    "body": "<span class=\"fl-display\">\\Delta s^2=c^2\\Delta t^2-|\\Delta \\mathbf x|^2</span><span class=\"fl-display\">\\begin{aligned}\\Delta s^2&gt;0&amp;\\quad\\text{timelike}\\\\\\Delta s^2=0&amp;\\quad\\text{null}\\\\\\Delta s^2&lt;0&amp;\\quad\\text{spacelike}\\end{aligned}</span><span class=\"fl-display\">\\Delta\\tau=\\frac{\\sqrt{\\Delta s^2}}c\\quad\\text{for a timelike inertial segment}</span><span class=\"fl-display\">\\Delta\\ell=\\sqrt{-\\Delta s^2}\\quad\\text{for a spacelike pair}</span>",
    "heading": "Spacetime interval"
   },
   {
    "body": "<span class=\"fl-display\">U^\\mu=\\gamma_u(c,\\mathbf u),\\quad U^\\mu U_\\mu=c^2</span><span class=\"fl-display\">p^\\mu=mU^\\mu=\\left(\\frac Ec,\\mathbf p\\right)</span><span class=\"fl-display\">E=\\gamma_umc^2,\\quad \\mathbf p=\\gamma_um\\mathbf u</span>",
    "heading": "Four-velocity and four-momentum"
   },
   {
    "body": "<span class=\"fl-display\">\\begin{aligned}E'&amp;=\\gamma_V(E-Vp_x)\\\\p'_x&amp;=\\gamma_V\\left(p_x-\\frac{VE}{c^2}\\right)\\\\p'_y&amp;=p_y,\\quad p'_z=p_z\\end{aligned}</span>",
    "heading": "Four-momentum transformation"
   },
   {
    "body": "<span class=\"fl-display\">g_{\\mu\\nu}=\\operatorname{diag}(1,-1,-1,-1)</span><span class=\"fl-display\">A_\\mu=g_{\\mu\\nu}A^\\nu</span><span class=\"fl-display\">A\\cdot B=A^\\mu B_\\mu=A^0B^0-\\mathbf A\\cdot \\mathbf B</span>",
    "heading": "Metric and scalar products"
   },
   {
    "body": "<span class=\"fl-display\">p^\\mu p_\\mu=m^2c^2</span><span class=\"fl-display\">E^2=p^2c^2+m^2c^4</span><span class=\"fl-display\">P^\\mu_{\\mathrm{tot}}=\\sum_i p_i^\\mu</span><span class=\"fl-display\">M^2c^4=E_{\\mathrm{tot}}^2-\\mathbf P_{\\mathrm{tot}}^2c^2</span><span class=\"fl-display\">\\sum_{\\mathrm{in}}p^\\mu=\\sum_{\\mathrm{out}}p^\\mu</span>",
    "heading": "Mass shell and systems"
   },
   {
    "body": "<span class=\"fl-display\">E=h\\nu,\\quad p=\\frac h\\lambda,\\quad E=pc</span><span class=\"fl-display\">M_{\\gamma\\gamma}^2c^4=2E_1E_2(1-\\cos\\theta)</span>",
    "heading": "Photon relations"
   },
   {
    "body": "<ul><li><b>Boost:</b> Lorentz transformation between inertial frames in relative motion without a spatial-axis rotation.</li><li><b>Causal future:</b> Events reachable from a chosen event by future-directed timelike or null paths.</li><li><b>Causal past:</b> Events capable of influencing a chosen event by future-directed timelike or null paths.</li><li><b>Contravariant component:</b> Upper-index component transforming directly with the Lorentz matrix.</li><li><b>Covariant component:</b> Lower-index component obtained with the metric; spatial signs reverse in the adopted convention.</li><li><b>Event:</b> Idealized occurrence with one spacetime coordinate quadruple in each frame.</li><li><b>Four-momentum:</b> <i>p<sup>μ</sup>=(E/c,</i><b><i>p</i></b><i>)</i>, the Lorentz vector joining energy and momentum.</li><li><b>Four-position:</b> <i>x<sup>μ</sup>=(ct,</i><b><i>x</i></b><i>)</i>.</li><li><b>Four-vector:</b> Object whose components obey the Lorentz-vector transformation law.</li><li><b>Four-velocity:</b> Proper-time tangent <i>U<sup>μ</sup>=dx<sup>μ</sup>/dτ</i>.</li><li><b>Hyperbolic rotation:</b> Geometric interpretation of a boost that preserves a signed Minkowski norm.</li><li><b>Invariant:</b> Quantity unchanged under the relevant transformation.</li><li><b>Light cone:</b> Null boundary separating timelike-reachable events from spacelike-separated events.</li><li><b>Mass shell:</b> Set of four-momenta satisfying <i>p<sup>2</sup>=m<sup>2</sup>c<sup>2</sup></i> for fixed invariant mass.</li><li><b>Metric:</b> Bilinear rule assigning spacetime scalar products and index signs.</li><li><b>Minkowski scalar product:</b> Lorentz-invariant contraction <i>A<sup>0</sup>B<sup>0</sup>-</i><b><i>A</i></b><i>·</i><b><i>B</i></b>.</li><li><b>Natural units:</b> Unit convention setting <i>c=1</i>, often also setting other constants to one in advanced contexts.</li><li><b>Null:</b> Having zero Minkowski norm; also called lightlike.</li><li><b>Proper distance:</b> Invariant spatial distance for a spacelike pair, measured in its simultaneous frame.</li><li><b>Proper time:</b> Time recorded along a clock's worldline.</li><li><b>Rapidity:</b> Hyperbolic boost parameter satisfying <i>tanhη=v/c</i>.</li><li><b>Spacelike:</b> Interval class with <i>Δ s<sup>2</sup>&lt;0</i> under the adopted signature.</li><li><b>Timelike:</b> Interval class with <i>Δ s<sup>2</sup>&gt;0</i>.</li><li><b>Worldline:</b> Curve representing an object's sequence of events.</li><li><b>World-tube:</b> Four-dimensional region occupied by an extended object's history.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
