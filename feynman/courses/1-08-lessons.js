Feynman.add('1-08', 'lessons', [
 {
  "id": "1",
  "title": "Description of motion",
  "page": 6,
  "groups": [
   {
    "body": "<p>The simplest kinematic object is a point particle: something whose position can be assigned by one coordinate in one dimension or by a coordinate triple in three dimensions. A real automobile is extended, but for a journey of hundreds of kilometres its front-to-back length may be negligible compared with the distance scale of interest. We may track its center, a hood ornament, or another fixed marker.</p><p>The point-particle model is a scale-dependent approximation. It is unsuitable if the problem asks whether the front of a train has crossed a platform while the rear has not, how a wheel rotates, or how a deforming cloud changes shape. A cloud's boundary may evaporate and reform, so \"the cloud's velocity\" needs a chosen feature, center of mass, tracer, or flow field. Description must say what entity is being tracked.</p><p>One-dimensional motion adds more choices:</p><ul><li>select an origin <i>x=0</i>;</li><li>choose which direction is positive;</li><li>choose a time origin <i>t=0</i>;</li><li>state the reference frame in which the coordinates are measured.</li></ul><p>Only after these conventions are fixed does a table such as <i>(t,x)</i> become unambiguous.</p>",
    "heading": "Choose a representative point",
    "major": true
   },
   {
    "body": "<p>The source's first detailed example records a car once per minute. In feet from the chosen origin, the positions are</p><div class=\"fl-table\" tabindex=\"0\"><table><tr><th><i>t (min)</i></th><th><b>0</b></th><th><b>1</b></th><th><b>2</b></th><th><b>3</b></th><th><b>4</b></th><th><b>5</b></th><th><b>6</b></th><th><b>7</b></th><th><b>8</b></th><th><b>9</b></th></tr><tr><th><i>x (ft)</i></th><td>0</td><td>1200</td><td>4000</td><td>9000</td><td>9500</td><td>9600</td><td>13000</td><td>18000</td><td>23500</td><td>24000</td></tr></table></div><p>Differences between adjacent entries show what happened during each recorded minute:</p><span class=\"fl-display\">1200,\\ 2800,\\ 5000,\\ 500,\\ 100,\\ 3400,\\ 5000,\\ 5500,\\ 500</span><p>feet. The car made little progress around minutes 3-5 and again in the last minute. It may have waited, crawled, reversed briefly and recovered, or followed a more complicated path that happened to give those endpoints. The table alone does not decide.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-08T-07-25.webp\" alt=\"t0 · x0 · t1 · x1 · t2 · x2 · t3 · x3 · t4 · x4 · t5 · x5 · Motion is encoded by position assigned to each time\"></button><figcaption>Sampled car positions admit several curves, exposing the information missing between measurements.</figcaption></figure><p>A graph displays the same samples with time horizontally and position vertically. Connecting the points with a smooth curve is a modeling choice. The graph's rising sections indicate positive average velocity; a horizontal section indicates zero displacement over that interval. If <i>x</i> decreased, the curve would slope downward.</p>",
    "heading": "A sampled car journey",
    "major": true
   },
   {
    "body": "<p>Between <i>t=6 min</i> and <i>t=8 min</i>,</p><span class=\"fl-display\">\\Delta x=23\\,500-13\\,000=10\\,500\\ \\mathrm{ft}</span><span class=\"fl-display\">\\Delta t=2.00\\ \\mathrm{min}</span><p>The average velocity is</p><span class=\"fl-display\">\\bar v_x=\\frac{10\\,500}{2.00}=5250\\ \\mathrm{ft\\,min^{-1}}</span><p>This equals <i>87.5 ft s<sup>−1</sup></i>, but it is not automatically the velocity at <i>t=7 min</i>. It summarizes the endpoint displacement. The table shows <i>5000 ft</i> in minute 6-7 and <i>5500 ft</i> in minute 7-8, so a value near <i>5250 ft min<sup>−1</sup></i> at the middle is plausible under smooth motion, not proven.</p>",
    "heading": "Worked example 1: interval velocity from the car table",
    "kind": "example"
   },
   {
    "body": "<p>For a simpler source example, a body released from rest falls according to the near-Earth approximation</p><span class=\"fl-display\">s(t)=16t^2</span><p>when <i>s</i> is downward distance in feet and <i>t</i> is time in seconds. The coefficient <i>16 ft s<sup>−2</sup></i> is one-half the approximate gravitational acceleration <i>32 ft s<sup>−2</sup></i>.</p><p>The formula generates the sequence</p><span class=\"fl-display\">0,16,64,144,256,400,576\\ \\mathrm{ft}</span><p>at integer times <i>0</i> through <i>6 s</i>, but unlike the table it also predicts every intermediate time. In abstract form we write</p><span class=\"fl-display\">x=f(t)</span><p>meaning that the model assigns one position to each allowed time.</p>",
    "heading": "A formula supplies a continuous model",
    "major": true
   },
   {
    "body": "<p>At <i>t=2.50 s</i>,</p><span class=\"fl-display\">s=16(2.50)^2=16(6.25)=100\\ \\mathrm{ft}</span><p>The result lies between <i>64 ft</i> at <i>2 s</i> and <i>144 ft</i> at <i>3 s</i>, as it should. It is not halfway between them because a falling object speeds up; the parabolic graph bends upward.</p>",
    "heading": "Worked example 2: an intermediate position and a reasonableness check",
    "kind": "example"
   },
   {
    "body": "<p>Imagine two position laws that agree at every integer second:</p><span class=\"fl-display\">x_1(t)=t</span><span class=\"fl-display\">x_2(t)=t+0.20\\sin(2\\pi t)</span><p>At integer <i>t=n</i>, <i>sin(2π n)=0</i>, so both give <i>x=n</i>. Between samples their velocities differ. No finite table uniquely determines a continuous trajectory unless additional assumptions-smoothness, band limit, a dynamical law, or a chosen interpolation-are supplied.</p>",
    "heading": "A table does not contain its own interpolation",
    "major": true
   },
   {
    "body": "<p>At <i>t=0.25 s</i>,</p><span class=\"fl-display\">x_1=0.25\\ \\mathrm m,\\quad x_2=0.25+0.20\\sin(\\pi/2)=0.45\\ \\mathrm m</span><p>Their derivatives are</p><span class=\"fl-display\">v_1=1.00\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">v_2=1.00+0.40\\pi\\cos(2\\pi t)</span><p>At <i>t=0.25 s</i>, <i>cos(π/2)=0</i>, so both happen to have velocity <i>1.00 m s<sup>−1</sup></i> there despite different positions. At <i>t=0</i>, however, <i>v<sub>2</sub>=1+0.40π≈2.26 m s<sup>−1</sup></i>, whereas <i>v<sub>1</sub>=1.00 m s<sup>−1</sup></i>. Endpoint agreement cannot recover these details.</p>",
    "heading": "Worked example 3: same samples, different instantaneous velocities",
    "kind": "example"
   },
   {
    "body": "<p>The chapter intentionally begins with ordinary scales and modest precision. Relativity later refines how different frames assign space and time coordinates. Quantum mechanics later replaces a continuously observed atomic marker with a state and probabilities for measurement outcomes. These deeper theories do not make introductory kinematics useless. They specify its domain.</p><p>For a car, ball, or laboratory cart whose speed is far below <i>c</i> and whose quantum wavelength is negligible at the chosen resolution, a classical trajectory <i>x(t)</i> is an excellent model. Scientific precision means using enough conceptual detail for the question-not demanding the final theory before making any progress.</p>",
    "heading": "Scope: classical point trajectories",
    "major": true
   },
   {
    "body": "<p>A runner completes a lap and returns to the starting line. What are displacement and distance traveled?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p>Displacement compares the endpoints. Distance adds the lengths of all the segments. On a <span class=\"fl-inline\">400\\,\\mathrm m</span> track a completed lap gives</p><span class=\"fl-display\">\\Delta\\mathbf r=\\mathbf r_f-\\mathbf r_i=\\mathbf0,\\qquad s=400\\,\\mathrm m.</span><p>If the lap takes <span class=\"fl-inline\">80\\,\\mathrm s</span>, the average speed is <span class=\"fl-inline\">400/80=5\\,\\mathrm{m/s}</span>. The average velocity is zero because the displacement vanishes.</p>"
   },
   {
    "body": "<p>Can the car table prove the car was stationary throughout minute 4-5 because its position changed by only <i>100 ft</i>?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. It proves only a net positive displacement of <i>100 ft</i>. The car might have moved, stopped, or briefly reversed between observations.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Speed and the instantaneous limit",
  "page": 10,
  "groups": [
   {
    "body": "<p>For a one-dimensional coordinate,</p><span class=\"fl-display\">\\bar v_x=\\frac{x(t_2)-x(t_1)}{t_2-t_1}</span><p>is average velocity. It can be negative. Average speed is</p><span class=\"fl-display\">\\text{average speed}=\\frac{\\text{total path length}}{t_2-t_1}</span><p>which cannot be negative and may exceed <i>|v̄<sub>x</sub>|</i> when reversal occurs.</p><p>An instantaneous velocity describes the local rate at one time. Saying a car is moving at <i>60 mi h<sup>−1</sup></i> does not require it to continue for an hour. The unit means its local displacement rate is equivalent to sixty miles per hour; it can also be written as <i>88 ft s<sup>−1</sup></i>.</p><p>A speedometer is designed to estimate this physical rate. A broken speedometer does not make the car's velocity cease to exist. Conversely, a displayed number is not automatically correct: the instrument must be calibrated against an independent operational definition.</p>",
    "heading": "Average quantities are not instantaneous quantities",
    "major": true
   },
   {
    "body": "<p>In the Achilles paradox, a runner moves ten times as fast as a tortoise initially <i>100 m</i> ahead. Achilles first reaches the tortoise's starting point; during that time the tortoise moves <i>10 m</i>. When Achilles covers those <i>10 m</i>, the tortoise moves <i>1 m</i>, and so on. The argument lists infinitely many stages and incorrectly concludes that the catch requires infinite time.</p><p>The distances form a convergent geometric series:</p><span class=\"fl-display\">100+10+1+0.1+\\cdots=\\frac{100}{1-0.1}=111.\\overline1\\ \\mathrm m</span><p>If Achilles runs at <i>10 m s<sup>−1</sup></i>, the corresponding time is</p><span class=\"fl-display\">t=\\frac{111.\\overline1\\ \\mathrm m}{10\\ \\mathrm{m\\,s^{-1}}}=11.\\overline1\\ \\mathrm s</span><p>An infinite number of progressively shorter subintervals can have a finite sum. Calculus makes this fact quantitative.</p>",
    "heading": "Zeno, infinite subdivisions, and finite time",
    "major": true
   },
   {
    "body": "<p>Achilles starts at the origin and runs at <span class=\"fl-inline\">10\\,\\mathrm{m/s}</span>. A tortoise starts <span class=\"fl-inline\">100\\,\\mathrm m</span> ahead and moves in the same direction at <span class=\"fl-inline\">1\\,\\mathrm{m/s}</span>. When and where does Achilles catch it?</p><p><b>Solution.</b> Use the same position axis and the same starting time for both. With time in seconds and position in meters the two laws are</p><span class=\"fl-display\">x_A=10t,\\quad x_T=100+t</span><p>A catch means equality of positions, so</p><span class=\"fl-display\">10t=100+t</span><p>Subtract <span class=\"fl-inline\">t</span> from each side. The original gap closes at <span class=\"fl-inline\">10-1=9\\,\\mathrm{m/s}</span>, giving</p><span class=\"fl-display\">t=\\frac{100}9=11.\\overline1\\ \\mathrm s</span><p>The meeting position is <span class=\"fl-inline\">10(100/9)=1000/9\\,\\mathrm m</span>. As an independent check, the times to reach the tortoise’s successive former positions are <span class=\"fl-inline\">10,1,0.1,\\ldots</span> seconds. Their geometric sum is</p><span class=\"fl-display\">\\sum_{n=0}^\\infty 10(0.1)^n\\,\\mathrm s=\\frac{10}{1-0.1}\\,\\mathrm s=\\frac{100}{9}\\,\\mathrm s.</span><p>Infinitely many subdivisions give the same finite time as the relative-speed calculation.</p>",
    "heading": "Worked example 4: solve the chase directly and by series",
    "kind": "example"
   },
   {
    "body": "<p>To find velocity at time <i>t</i>, measure displacement over a nearby interval:</p><span class=\"fl-display\">q(\\Delta t)=\\frac{x(t+\\Delta t)-x(t)}{\\Delta t}</span><p>This is a forward secant slope on the position-time graph. As <i>Δ t</i> approaches zero, the second point approaches the first. If the slopes approach one value, that limit is the instantaneous velocity:</p><span class=\"fl-display\">v_x(t)=\\lim_{\\Delta t\\to0}q(\\Delta t)</span><p>The limit is not obtained by substituting <i>Δ t=0</i> into the original fraction; that would produce <i>0/0</i>. Algebra is performed for nonzero <i>Δ t</i>, and only then is the limiting value taken.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-08T-12-16.webp\" alt=\"time · position · secant: average speed\"></button><figcaption>Forward, backward, and central secants converge toward the tangent slope that defines instantaneous velocity.</figcaption></figure>",
    "heading": "Shrinking the interval",
    "major": true
   },
   {
    "body": "<p>For the source law <i>s=16t<sup>2</sup></i>, the distance fallen during the interval from <i>4</i> to <i>5 s</i> is</p><span class=\"fl-display\">400-256=144\\ \\mathrm{ft}</span><p>That gives the average velocity during the fifth second, not the instantaneous velocity at its end. A forward interval from <i>5.0</i> to <i>5.1 s</i> gives</p><span class=\"fl-display\">\\frac{16(5.1)^2-16(5.0)^2}{0.1}=161.6\\ \\mathrm{ft\\,s^{-1}}</span><p>With <i>Δ t=0.001 s</i>,</p><span class=\"fl-display\">\\frac{16(5.001)^2-16(5.0)^2}{0.001}=160.016\\ \\mathrm{ft\\,s^{-1}}</span><p>The estimates approach <i>160 ft s<sup>−1</sup></i>.</p>",
    "heading": "The falling-body calculation at five seconds",
    "major": true
   },
   {
    "body": "<p>At a general time <i>t<sub>0</sub></i>,</p><span class=\"fl-display\">q(\\Delta t)=\\frac{16(t_0+\\Delta t)^2-16t_0^2}{\\Delta t}</span><p>Expand the numerator:</p><span class=\"fl-display\">16(t_0^2+2t_0\\Delta t+(\\Delta t)^2)-16t_0^2=32t_0\\Delta t+16(\\Delta t)^2</span><p>For <i>Δ t≠0</i>,</p><span class=\"fl-display\">q(\\Delta t)=32t_0+16\\Delta t</span><p>Therefore</p><span class=\"fl-display\">v(t_0)=\\lim_{\\Delta t\\to0}(32t_0+16\\Delta t)=32t_0</span><p>At <i>t<sub>0</sub>=5 s</i>, <i>v=160 ft s<sup>−1</sup></i>. The units check: the coefficient <i>32</i> carries <i>ft s<sup>−2</sup></i>, so multiplying by time gives <i>ft s<sup>−1</sup></i>.</p>",
    "heading": "Worked example 5: derive the exact limit",
    "kind": "example"
   },
   {
    "body": "<p>A forward quotient samples after <i>t</i>; a backward quotient samples before it:</p><span class=\"fl-display\">q_+(h)=\\frac{x(t+h)-x(t)}h,\\quad q_-(h)=\\frac{x(t)-x(t-h)}h</span><p>A central quotient uses both sides:</p><span class=\"fl-display\">q_c(h)=\\frac{x(t+h)-x(t-h)}{2h}</span><p>For smooth functions, the central estimate often cancels leading error and converges faster as <i>h</i> shrinks. In experiments, however, making <i>h</i> extremely small can magnify position noise because a noisy difference is divided by a small number. Mathematical limits and practical numerical estimates must be distinguished.</p>",
    "heading": "One-sided and central estimates",
    "major": true
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">x(t)=3t^2+2t</span> in meters with <span class=\"fl-inline\">t</span> in seconds. Compare derivative estimates at <span class=\"fl-inline\">t=2.0\\,\\mathrm s</span> with step <span class=\"fl-inline\">h=0.10\\,\\mathrm s</span>.</p><p><b>Solution.</b> Differentiate first to obtain a reference value at <span class=\"fl-inline\">t=2</span>.</p><span class=\"fl-display\">v=6t+2=14.0\\ \\mathrm{m\\,s^{-1}}</span><p>The three sampled positions at <span class=\"fl-inline\">1.9</span>, <span class=\"fl-inline\">2.0</span> and <span class=\"fl-inline\">2.1</span> seconds are <span class=\"fl-inline\">14.63</span>, <span class=\"fl-inline\">16.00</span> and <span class=\"fl-inline\">17.43</span> meters. Using the middle and last readings gives the forward slope.</p><span class=\"fl-display\">q_+=\\frac{x(2.1)-x(2.0)}{0.10}=14.3\\ \\mathrm{m\\,s^{-1}}</span><p>Using the earlier interval gives the backward slope.</p><span class=\"fl-display\">q_-=\\frac{x(2.0)-x(1.9)}{0.10}=13.7\\ \\mathrm{m\\,s^{-1}}</span><p>Joining the two outer points doubles the time interval.</p><span class=\"fl-display\">q_c=\\frac{x(2.1)-x(1.9)}{0.20}=14.0\\ \\mathrm{m\\,s^{-1}}</span><p>For any positive <span class=\"fl-inline\">h</span> the two one-sided estimates here are <span class=\"fl-inline\">14+3h</span> and <span class=\"fl-inline\">14-3h</span> in the stated units. Their mean cancels the two errors exactly for this quadratic.</p>",
    "heading": "Worked example 6: compare finite-difference estimates",
    "kind": "example"
   },
   {
    "body": "<p>Can a car have zero average velocity over ten seconds while its average speed is positive?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Yes. It can travel away and return to its starting position. Net displacement is zero, but path length is positive.</p><p><b>Misconception - an instantaneous speed requires motion for a full unit of time.</b> Units describe a rate. The derivative defines the local rate through the limiting behavior of shorter intervals.</p>"
   },
   {
    "heading": "Self-check · Will symmetry remove a cubic error?",
    "kind": "check",
    "body": "<p>Measure <span class=\"fl-inline\">x(t)=t^3</span> in meters with <span class=\"fl-inline\">t</span> in seconds. At <span class=\"fl-inline\">t=2</span> use <span class=\"fl-inline\">h=0.10</span> in the central quotient. What is the error? How does it change if the step is halved?</p>",
    "answer": "<p>Expanding both cubes cancels the constant term and the term proportional to <span class=\"fl-inline\">h^2</span> in the numerator.</p><span class=\"fl-display\">\\frac{(t+h)^3-(t-h)^3}{2h}=3t^2+h^2</span><p>The estimate is <span class=\"fl-inline\">12.01\\,\\mathrm{m/s}</span>, exceeding the instantaneous velocity by <span class=\"fl-inline\">0.01\\,\\mathrm{m/s}</span>. Halving <span class=\"fl-inline\">h</span> leaves a quarter of that error, <span class=\"fl-inline\">0.0025\\,\\mathrm{m/s}</span>. A symmetric estimate need not be exact for a cubic.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Speed as a derivative",
  "page": 14,
  "groups": [
   {
    "body": "<p>For two times separated by <i>Δ t</i>, define</p><span class=\"fl-display\">\\Delta x=x(t+\\Delta t)-x(t)</span><p>The symbol <i>Δ</i> means \"change in.\" It is not a number multiplying <i>x</i> or <i>t</i>. Thus <i>Δ x/Δ t</i> cannot be simplified by canceling the triangles to obtain <i>x/t</i>. The numerator and denominator are complete differences whose ratio depends on two endpoints.</p><p>The derivative is</p><span class=\"fl-display\">v_x(t)=\\frac{dx}{dt}=\\lim_{\\Delta t\\to0}\\frac{\\Delta x}{\\Delta t}</span><p>Leibniz notation <i>dx/dt</i> keeps track of the dependent quantity and the variable with respect to which change is measured. Newton's dot notation is also common when time is the independent variable:</p><span class=\"fl-display\">\\dot x=\\frac{dx}{dt},\\quad\\ddot x=\\frac{d^2x}{dt^2}</span><p>The differential statement</p><span class=\"fl-display\">dx=v_x\\,dt</span><p>expresses the local linear change. For a finite interval, <i>Δ x=v<sub>x</sub>Δ t</i> is exact only when velocity is constant throughout the interval. In general,</p><span class=\"fl-display\">\\Delta x=v_x(t)\\Delta t+O((\\Delta t)^2)</span><p>where the remainder becomes small faster than <i>Δ t</i> for a smooth trajectory.</p>",
    "heading": "Difference notation and derivative notation",
    "major": true
   },
   {
    "body": "<p>On an <i>x</i>-versus-<i>t</i> graph, average velocity is the slope of a secant line through two points. Instantaneous velocity is the tangent slope in the limit. A positive slope means positive velocity; a negative slope means negative velocity; a horizontal tangent means zero instantaneous velocity.</p><p>Zero velocity at an instant does not mean zero acceleration or permanent rest. At the top of a vertically tossed ball's flight, vertical velocity is momentarily zero while downward acceleration remains approximately <i>-g</i>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-08T-16-19.webp\" alt=\"t · x · position x(t) · t · v · slope v(t)\"></button><figcaption>The derivative converts a position curve into instantaneous speed Position-curve slopes become velocity: positive, zero, or negative according to rise, flatness, or fall.</figcaption></figure>",
    "heading": "The graph meaning: slope",
    "major": true
   },
   {
    "body": "<p>The source illustrates differentiation with</p><span class=\"fl-display\">x(t)=At^3+Bt+C</span><p>where units of the constants must make every term a length:</p><span class=\"fl-display\">[A]=\\mathrm{L\\,T^{-3}},\\quad[B]=\\mathrm{L\\,T^{-1}},\\quad[C]=\\mathrm L</span><p>At <i>t+Δ t</i>,</p><span class=\"fl-display\">x(t+\\Delta t)=A(t+\\Delta t)^3+B(t+\\Delta t)+C</span><p>After expansion and subtraction of <i>x(t)</i>,</p><span class=\"fl-display\">\\Delta x=(3At^2+B)\\Delta t+3At(\\Delta t)^2+A(\\Delta t)^3</span><p>Divide by nonzero <i>Δ t</i>:</p><span class=\"fl-display\">\\frac{\\Delta x}{\\Delta t}=3At^2+B+3At\\Delta t+A(\\Delta t)^2</span><p>The last two terms approach zero as <i>Δ t→0</i>, so</p><span class=\"fl-display\">v_x(t)=3At^2+B</span><p>The constant position offset <i>C</i> disappears because shifting the origin does not change velocity.</p>",
    "heading": "Derive a cubic motion law",
    "major": true
   },
   {
    "body": "<p>Find the signed velocity at <span class=\"fl-inline\">t=2.0\\,\\mathrm s</span> for the motion</p><span class=\"fl-display\">x(t)=(0.50\\ \\mathrm{m\\,s^{-3}})t^3-(2.0\\ \\mathrm{m\\,s^{-1}})t+4.0\\ \\mathrm m</span><p><b>Solution.</b> The derivative of the cubic term brings down a factor of three. The linear term contributes its coefficient, and the constant position offset contributes zero.</p><span class=\"fl-display\">v_x(t)=(1.50\\ \\mathrm{m\\,s^{-3}})t^2-2.0\\ \\mathrm{m\\,s^{-1}}</span><p>Insert the time only after taking the derivative.</p><span class=\"fl-display\">v_x=1.50(4.0)-2.0=4.0\\ \\mathrm{m\\,s^{-1}}</span><p>At <span class=\"fl-inline\">t=0</span> the position is <span class=\"fl-inline\">+4.0\\,\\mathrm m</span> and the velocity is <span class=\"fl-inline\">-2.0\\,\\mathrm{m/s}</span>. At <span class=\"fl-inline\">t=2.0\\,\\mathrm s</span> the object has returned to that same position moving in the positive direction. Position by itself does not determine velocity.</p>",
    "heading": "Worked example 7: velocity from a cubic and physical interpretation",
    "kind": "example"
   },
   {
    "body": "<p>For constants <i>c</i> and differentiable functions <i>u(t)</i> and <i>w(t)</i>, useful rules include</p><span class=\"fl-display\">\\frac{d}{dt}c=0</span><span class=\"fl-display\">\\frac{d}{dt}t^n=nt^{n-1}</span><span class=\"fl-display\">\\frac{d}{dt}[cu]=c\\frac{du}{dt}</span><span class=\"fl-display\">\\frac{d}{dt}[u+w]=\\frac{du}{dt}+\\frac{dw}{dt}</span><span class=\"fl-display\">\\frac{d}{dt}[uw]=u\\frac{dw}{dt}+w\\frac{du}{dt}</span><p>and the chain rule</p><span class=\"fl-display\">\\frac{d}{dt}F(u(t))=\\frac{dF}{du}\\frac{du}{dt}</span><p>The source's derivative table also presents a compact rule for products of powers. Modern students usually build that result from the product rule and chain rule or logarithmic differentiation. Rules are shortcuts whose validity comes from the limit definition.</p>",
    "heading": "Essential derivative rules",
    "major": true
   },
   {
    "body": "<p>Consider sinusoidal motion with amplitude <span class=\"fl-inline\">X_0=0.20\\,\\mathrm m</span>, angular frequency <span class=\"fl-inline\">\\omega=3.0\\,\\mathrm{rad/s}</span> and initial phase <span class=\"fl-inline\">\\phi=0</span>.</p><span class=\"fl-display\">x(t)=X_0\\cos(\\omega t+\\phi)</span><p><b>Solution.</b> Differentiate the cosine with respect to its phase. Then multiply by the phase derivative <span class=\"fl-inline\">\\omega</span> to obtain velocity in meters per second.</p><span class=\"fl-display\">v_x(t)=-\\omega X_0\\sin(\\omega t+\\phi)</span><p>At <span class=\"fl-inline\">t=(\\pi/6)\\,\\mathrm s</span> the argument is</p><span class=\"fl-display\">\\omega t=\\frac\\pi2</span><p>The cosine is zero and the sine is one, so</p><span class=\"fl-display\">x=0,\\quad v_x=-(3.0)(0.20)=-0.60\\ \\mathrm{m\\,s^{-1}}</span><p>The velocity points along negative <span class=\"fl-inline\">x</span>. The speed is its magnitude, <span class=\"fl-inline\">0.60\\,\\mathrm{m/s}</span>, the largest speed in this motion. At either extreme position the sine vanishes and the object momentarily stops.</p>",
    "heading": "Worked example 8: oscillatory position",
    "kind": "example"
   },
   {
    "body": "<p>Not every continuous position function has a derivative at every time. For</p><span class=\"fl-display\">x(t)=|t|</span><p>the left-hand slope at <i>t=0</i> is <i>-1</i>, while the right-hand slope is <i>+1</i>. No single instantaneous velocity exists at the corner in this idealized model. A real finite-mass object cannot reverse velocity discontinuously without unbounded acceleration, so the corner may signal an over-idealized time scale.</p><p>Likewise, a jump in position would imply teleportation in a classical model. A jump in velocity represents an impulse idealization: velocity changes over a duration treated as negligible. Mathematics allows such models, but the physical meaning must be stated.</p>",
    "heading": "Differentiability is a physical and mathematical assumption",
    "major": true
   },
   {
    "body": "<p>Locate the times of rest and identify any reversals for a particle with position in meters and <span class=\"fl-inline\">t</span> in seconds given by</p><span class=\"fl-display\">x(t)=(t^3-6t^2+9t)\\ \\mathrm m</span><p><b>Solution.</b> Apply the power rule term by term. Factor the quadratic to find its zeros.</p><span class=\"fl-display\">v_x(t)=(3t^2-12t+9)\\ \\mathrm{m\\,s^{-1}}=3(t-1)(t-3)\\ \\mathrm{m\\,s^{-1}}</span><p>The two factors have like signs before <span class=\"fl-inline\">1\\,\\mathrm s</span>, opposite signs between <span class=\"fl-inline\">1</span> and <span class=\"fl-inline\">3\\,\\mathrm s</span>, and like signs after <span class=\"fl-inline\">3\\,\\mathrm s</span>. The particle therefore reverses at both zeros. Substitution into the position gives a local maximum <span class=\"fl-inline\">x(1)=4\\,\\mathrm m</span> and a local minimum <span class=\"fl-inline\">x(3)=0</span>.</p>",
    "heading": "Worked example 9: locate rest times and reversal",
    "kind": "example"
   },
   {
    "body": "<p>If <i>x(t)</i> is increasing but its graph is bending downward, what can be said about velocity?</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Velocity is positive because slope is positive, but it is decreasing because the slope is becoming less steep; acceleration is negative.</p><p><b>Misconception - higher powers of</b> <i>Δ t</i> <b>may be discarded before division in every expression.</b> Terms vanish only after the difference quotient is formed and the limiting behavior is analyzed. Premature deletion can remove the leading contribution.</p>"
   },
   {
    "heading": "Self-check · Compare speed and displacement through both reversals",
    "kind": "check",
    "body": "<p>For the same particle between <span class=\"fl-inline\">t=0</span> and <span class=\"fl-inline\">t=4\\,\\mathrm s</span>, find the average velocity and the average speed. Which one can be obtained from the endpoint positions alone?</p>",
    "answer": "<p>The successive positions at <span class=\"fl-inline\">t=0,1,3,4</span> seconds are <span class=\"fl-inline\">0,4,0,4</span> meters. The endpoint displacement is <span class=\"fl-inline\">4\\,\\mathrm m</span>, while the distance traveled is <span class=\"fl-inline\">4+4+4=12\\,\\mathrm m</span>.</p><span class=\"fl-display\">\\bar v_x=\\frac{4\\,\\mathrm m}{4\\,\\mathrm s}=1\\,\\mathrm{m/s},\\qquad \\overline{|v_x|}=\\frac{12\\,\\mathrm m}{4\\,\\mathrm s}=3\\,\\mathrm{m/s}</span><p>Only average velocity follows from the endpoints alone. The two turning points are needed to add the lengths of the three pieces.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Distance as an integral",
  "page": 20,
  "groups": [
   {
    "body": "<p>Differentiation asks for local change when position is known. Integration asks for accumulated position change when velocity is known. Over a short interval <i>Δ t</i>, if velocity is nearly constant,</p><span class=\"fl-display\">\\Delta x\\approx v_x(t_i)\\Delta t</span><p>Adding many intervals from <i>t<sub>0</sub></i> to <i>t<sub>f</sub></i> gives</p><span class=\"fl-display\">x(t_f)-x(t_0)\\approx\\sum_{i=1}^N v_x(t_i)\\Delta t</span><p>As the largest interval width approaches zero, the Riemann sum approaches the definite integral:</p><span class=\"fl-display\">x(t_f)-x(t_0)=\\int_{t_0}^{t_f}v_x(t)\\,dt</span><p>The source writes <i>s=∫ v(t)dt</i> in a monotonic setting. More generally, an indefinite integral includes a constant:</p><span class=\"fl-display\">x(t)=\\int v_x(t)\\,dt+C</span><p>The constant is determined by an initial position. Velocity alone fixes position changes, not the coordinate origin.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-08T-21-14.webp\" alt=\"time · speed · area = displacement\"></button><figcaption>Velocity rectangles refine into signed area under a velocity-time curve, giving displacement while absolute area gives path length.</figcaption></figure>",
    "heading": "The inverse problem",
    "major": true
   },
   {
    "body": "<p>On a velocity-time graph, area above the time axis is positive displacement and area below is negative displacement. Thus</p><span class=\"fl-display\">\\Delta x=\\int_{t_0}^{t_f}v_x(t)\\,dt</span><p>Distance traveled is</p><span class=\"fl-display\">\\Delta s=\\int_{t_0}^{t_f}|v_x(t)|\\,dt</span><p>These agree only when velocity does not change sign, except for intervals of rest. In multiple dimensions,</p><span class=\"fl-display\">\\Delta s=\\int_{t_0}^{t_f}|\\mathbf v(t)|\\,dt</span>",
    "heading": "Signed area versus total area",
    "major": true
   },
   {
    "body": "<p>For the lecture's downward-positive fall,</p><span class=\"fl-display\">v(t)=32t\\ \\mathrm{ft\\,s^{-1}}</span><p>Starting at <i>s(0)=0</i>,</p><span class=\"fl-display\">s(t)=\\int_0^t32\\tau\\,d\\tau=16t^2</span><p>recovering the original position law. Differentiating the answer returns <i>32t</i>, an immediate consistency check.</p>",
    "heading": "Recover the falling-body position",
    "major": true
   },
   {
    "body": "<p>Estimate the distance fallen from <i>t=0</i> to <i>t=4 s</i> using four one-second left-end rectangles. Velocities at <i>0,1,2,3 s</i> are <i>0,32,64,96 ft s<sup>−1</sup></i>. Thus</p><span class=\"fl-display\">s_L=(0+32+64+96)\\ \\mathrm{ft\\,s^{-1}}(1\\ \\mathrm s)=192\\ \\mathrm{ft}</span><p>The right-end sum is</p><span class=\"fl-display\">s_R=(32+64+96+128)\\ \\mathrm{ft\\,s^{-1}}(1\\ \\mathrm s)=320\\ \\mathrm{ft}</span><p>The exact result is</p><span class=\"fl-display\">s=16(4)^2=256\\ \\mathrm{ft}</span><p>between the two estimates. Because <i>v(t)</i> is linear, the trapezoidal average of left and right sums is exact:</p><span class=\"fl-display\">s_T=\\frac{192+320}2=256\\ \\mathrm{ft}</span><p>Finer rectangles would shrink the gap.</p>",
    "heading": "Worked example 10: Riemann sums converge to the fall distance",
    "kind": "example"
   },
   {
    "body": "<p>Define accumulated displacement</p><span class=\"fl-display\">X(t)=X(t_0)+\\int_{t_0}^tv(\\tau)\\,d\\tau</span><p>Under standard continuity conditions,</p><span class=\"fl-display\">\\frac{dX}{dt}=v(t)</span><p>Conversely, if <i>V'(t)=v(t)</i>, then</p><span class=\"fl-display\">\\int_a^b v(t)\\,dt=V(b)-V(a)</span><p>This is why differentiation and integration undo one another, up to the constant initial condition. Every sufficiently regular function has an antiderivative in this definite-integral sense, even when no elementary closed-form expression exists. Numerical integration remains available when symbolic antiderivatives do not.</p>",
    "heading": "The Fundamental Theorem of Calculus",
    "major": true
   },
   {
    "heading": "Piecewise motion and reversal",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Suppose</p><span class=\"fl-display\">v_x(t)=\\begin{cases}4.0\\ \\mathrm{m\\,s^{-1}},&amp;0\\le t&lt;3\\ \\mathrm s\\\\-2.0\\ \\mathrm{m\\,s^{-1}},&amp;3\\ \\mathrm s\\le t\\le7\\ \\mathrm s\\end{cases}</span><p>The displacement is</p><span class=\"fl-display\">\\Delta x=(4.0)(3)+(-2.0)(4)=12-8=4.0\\ \\mathrm m</span><p>The distance traveled is</p><span class=\"fl-display\">\\Delta s=(4.0)(3)+(2.0)(4)=20\\ \\mathrm m</span><p>If <i>x(0)=5.0 m</i>, then <i>x(7)=9.0 m</i>. A student who integrates speed instead of velocity would incorrectly report <i>x(7)=25 m</i>.</p>",
    "heading": "Worked example 11: displacement and distance from a piecewise velocity",
    "kind": "example"
   },
   {
    "body": "<p>With tabulated velocities at equal spacing <i>h</i>, the trapezoidal rule is</p><span class=\"fl-display\">\\int_{t_0}^{t_N}v(t)\\,dt\\approx h\\left[\\frac{v_0+v_N}2+\\sum_{i=1}^{N-1}v_i\\right]</span><p>This treats velocity as linear between samples. Simpson's rule and higher-order methods can be more accurate for smooth data, but no numerical method reconstructs unmeasured rapid oscillations without assumptions. Sampling rate and noise remain physical issues.</p>",
    "heading": "Numerical integration from measured data",
    "major": true
   },
   {
    "body": "<p>A cart's measured velocities are</p><div class=\"fl-table\" tabindex=\"0\"><table><tr><th><i>t (s)</i></th><th><b>0</b></th><th><b>1</b></th><th><b>2</b></th><th><b>3</b></th><th><b>4</b></th></tr><tr><th><span class=\"fl-inline\">v_x</span> (m/s)</th><td>0.0</td><td>1.8</td><td>3.1</td><td>3.9</td><td>4.2</td></tr></table></div><p>With <i>h=1.0 s</i>,</p><span class=\"fl-display\">\\Delta x\\approx1.0\\left[\\frac{0.0+4.2}2+1.8+3.1+3.9\\right]=10.9\\ \\mathrm m</span><p>Units are <i>(m s<sup>−1</sup>)(s)=m</i>. The estimate is reasonable because the average velocity is <i>10.9/4=2.725 m s<sup>−1</sup></i>, between the minimum and maximum readings.</p>",
    "heading": "Worked example 12: trapezoidal displacement from a sensor table",
    "kind": "example"
   },
   {
    "body": "<p>A velocity–time graph has signed areas <span class=\"fl-inline\">+12\\,\\mathrm m</span> and <span class=\"fl-inline\">-12\\,\\mathrm m</span> above and below the time axis. What are the displacement and minimum distance traveled? If the object started at <span class=\"fl-inline\">x=5\\,\\mathrm m</span>, where does it finish?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p>Signed areas give the displacement. For distance, integrate the absolute value of the velocity.</p><span class=\"fl-display\">\\Delta x=12-12=0\\,\\mathrm m,\\qquad s=12+12=24\\,\\mathrm m.</span><p>The distance is exactly <span class=\"fl-inline\">24\\,\\mathrm m</span> if the given areas account for all motion. Any extra unrecorded round trip would increase the distance. Add the displacement to the initial position to obtain <span class=\"fl-inline\">x_f=5\\,\\mathrm m</span>.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Acceleration",
  "page": 25,
  "groups": [
   {
    "body": "<p>Acceleration is defined by the same limiting idea used for velocity:</p><span class=\"fl-display\">a_x(t)=\\lim_{\\Delta t\\to0}\\frac{v_x(t+\\Delta t)-v_x(t)}{\\Delta t}=\\frac{dv_x}{dt}</span><p>Because <i>v<sub>x</sub>=dx/dt</i>,</p><span class=\"fl-display\">a_x=\\frac{d}{dt}\\left(\\frac{dx}{dt}\\right)=\\frac{d^2x}{dt^2}</span><p>Its SI unit is</p><span class=\"fl-display\">\\frac{\\mathrm{m\\,s^{-1}}}{\\mathrm s}=\\mathrm{m\\,s^{-2}}</span><p>The unit means velocity changes by so many metres per second during each second, under a constant-acceleration interpretation. It does not mean \"metres divided by seconds and then divided again because someone canceled incorrectly.\"</p><p>For the downward-positive source example,</p><span class=\"fl-display\">v=32t\\ \\mathrm{ft\\,s^{-1}}</span><p>so</p><span class=\"fl-display\">a=\\frac{dv}{dt}=32\\ \\mathrm{ft\\,s^{-2}}</span><p>Near Earth in SI units, ideal free fall has magnitude about <i>g=9.81 m s<sup>−2</sup></i>, with sign determined by the chosen coordinate direction. The value varies slightly with location and height; air resistance makes an object's actual acceleration differ from the ideal vacuum model.</p>",
    "heading": "The rate of change of velocity",
    "major": true
   },
   {
    "body": "<p>In one dimension, positive acceleration means velocity is becoming more positive. It does not always mean speed is increasing.</p><div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Velocity sign</b></th><th><b>Acceleration sign</b></th><th><b>What happens to speed initially?</b></th></tr><tr><th>positive</th><td>positive</td><td>increases</td></tr><tr><th>positive</th><td>negative</td><td>decreases</td></tr><tr><th>negative</th><td>positive</td><td>decreases</td></tr><tr><th>negative</th><td>negative</td><td>increases</td></tr></table></div><p>When velocity and acceleration have the same sign, <i>|v|</i> grows. When they have opposite signs, <i>|v|</i> shrinks. At a reversal, speed reaches zero and then grows in the new direction if acceleration persists.</p>",
    "heading": "The sign of acceleration",
    "major": true
   },
   {
    "body": "<p>Take upward as positive and neglect air drag. For a ball launched upward with <i>v<sub>0</sub>=19.6 m s<sup>−1</sup></i>,</p><span class=\"fl-display\">v_y(t)=19.6-9.80t</span><p>At <i>t=1.0 s</i>,</p><span class=\"fl-display\">v_y=+9.8\\ \\mathrm{m\\,s^{-1}},\\quad a_y=-9.8\\ \\mathrm{m\\,s^{-2}}</span><p>The ball moves upward but slows. At <i>t=2.0 s</i>, <i>v<sub>y</sub>=0</i> while acceleration is still downward. At <i>t=3.0 s</i>, <i>v<sub>y</sub>=-9.8 m s<sup>−1</sup></i> and <i>a<sub>y</sub>=-9.8 m s<sup>−2</sup></i>, so downward speed grows. The acceleration did not reverse at the top.</p>",
    "heading": "Worked example 13: signs during an upward toss",
    "kind": "example"
   },
   {
    "body": "<p>For the source law</p><span class=\"fl-display\">x=At^3+Bt+C</span><p>velocity is</p><span class=\"fl-display\">v_x=3At^2+B</span><p>and acceleration is</p><span class=\"fl-display\">a_x=6At</span><p>The constant <i>B</i> affects velocity but not acceleration; <i>C</i> affects position but neither velocity nor acceleration. Each derivative removes one level of initial-condition information.</p>",
    "heading": "From a polynomial position to acceleration",
    "major": true
   },
   {
    "body": "<p>Let</p><span class=\"fl-display\">x(t)=(0.40\\ \\mathrm{m\\,s^{-3}})t^3+(1.5\\ \\mathrm{m\\,s^{-1}})t-2.0\\ \\mathrm m</span><p>Then</p><span class=\"fl-display\">v_x(t)=(1.20\\ \\mathrm{m\\,s^{-3}})t^2+1.5\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">a_x(t)=(2.40\\ \\mathrm{m\\,s^{-3}})t</span><p>At <i>t=2.0 s</i>,</p><span class=\"fl-display\">x=0.40(8)+1.5(2)-2.0=4.2\\ \\mathrm m</span><span class=\"fl-display\">v_x=1.20(4)+1.5=6.3\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">a_x=2.40(2)=4.8\\ \\mathrm{m\\,s^{-2}}</span><p>Every result has the appropriate dimension, which checks the coefficient units and differentiation.</p>",
    "heading": "Worked example 14: derivative hierarchy and units",
    "kind": "example"
   },
   {
    "body": "<p>Suppose <i>a<sub>x</sub>=a</i> is constant and the initial conditions at <i>t=0</i> are <i>v<sub>x</sub>(0)=v<sub>0</sub></i> and <i>x(0)=x<sub>0</sub></i>. Integrate once:</p><span class=\"fl-display\">v_x(t)-v_0=\\int_0^ta\\,d\\tau=at</span><p>so</p><span class=\"fl-display\">v_x(t)=v_0+at</span><p>Integrate again:</p><span class=\"fl-display\">x(t)-x_0=\\int_0^t(v_0+a\\tau)\\,d\\tau</span><span class=\"fl-display\">x(t)=x_0+v_0t+\\frac12at^2</span><p>The lecture's formulas <i>v=gt</i> and <span class=\"fl-inline\">s=\\tfrac12gt^2</span> are the special case <i>x<sub>0</sub>=0</i>, <i>v<sub>0</sub>=0</i>, and a coordinate chosen positive along acceleration.</p><p>Eliminating time gives another useful relation. From <i>a=dv/dt</i> and <i>v=dx/dt</i>, the chain rule yields</p><span class=\"fl-display\">a=\\frac{dv}{dx}\\frac{dx}{dt}=v\\frac{dv}{dx}</span><p>For constant <i>a</i>, integrate:</p><span class=\"fl-display\">\\int_{v_0}^vv\\,dv=\\int_{x_0}^xa\\,dx</span><span class=\"fl-display\">v^2=v_0^2+2a(x-x_0)</span>",
    "heading": "Integrating constant acceleration",
    "major": true
   },
   {
    "body": "<p>A car has <i>v<sub>0</sub>=24.0 m s<sup>−1</sup></i> and constant acceleration <i>a=-6.00 m s<sup>−2</sup></i>. It stops when</p><span class=\"fl-display\">0=24.0-6.00t</span><p>so <i>t=4.00 s</i>. Its displacement is</p><span class=\"fl-display\">\\Delta x=v_0t+\\frac12at^2=(24.0)(4.00)+\\frac12(-6.00)(4.00)^2=48.0\\ \\mathrm m</span><p>The time-free relation checks the result:</p><span class=\"fl-display\">0^2=(24.0)^2+2(-6.00)\\Delta x</span><span class=\"fl-display\">\\Delta x=48.0\\ \\mathrm m</span><p>A negative acceleration did not produce negative displacement; the car moved forward while slowing.</p>",
    "heading": "Worked example 15: braking with signs and a time-free check",
    "kind": "example"
   },
   {
    "body": "<p>In three dimensions, position is a vector:</p><span class=\"fl-display\">\\mathbf r(t)=x(t)\\hat{\\mathbf i}+y(t)\\hat{\\mathbf j}+z(t)\\hat{\\mathbf k}</span><p>For fixed Cartesian unit vectors,</p><span class=\"fl-display\">\\mathbf v(t)=\\frac{d\\mathbf r}{dt}=\\frac{dx}{dt}\\hat{\\mathbf i}+\\frac{dy}{dt}\\hat{\\mathbf j}+\\frac{dz}{dt}\\hat{\\mathbf k}</span><span class=\"fl-display\">\\mathbf a(t)=\\frac{d\\mathbf v}{dt}=\\frac{d^2x}{dt^2}\\hat{\\mathbf i}+\\frac{d^2y}{dt^2}\\hat{\\mathbf j}+\\frac{d^2z}{dt^2}\\hat{\\mathbf k}</span><p>The speed is the magnitude</p><span class=\"fl-display\">v=|\\mathbf v|=\\sqrt{v_x^2+v_y^2+v_z^2}</span><p>The path length accumulated from <i>t<sub>0</sub></i> to <i>t<sub>1</sub></i> is</p><span class=\"fl-display\">s=\\int_{t_0}^{t_1}\\sqrt{\\left(\\frac{dx}{dt}\\right)^2+\\left(\\frac{dy}{dt}\\right)^2+\\left(\\frac{dz}{dt}\\right)^2}\\,dt</span><p>This extends the source's Pythagorean argument from a tiny displacement <i>Δ</i><b><i>r</i></b>.</p>",
    "heading": "Position, velocity, and acceleration in several dimensions",
    "major": true
   },
   {
    "body": "<p>A particle moves in the plane. Find its velocity and speed at <span class=\"fl-inline\">t=1.0\\,\\mathrm{s}</span> from the following position, with <span class=\"fl-inline\">t</span> measured in seconds.</p><span class=\"fl-display\">\\mathbf r(t)=[(2.0t^2)\\hat{\\mathbf i}+(6.0t-t^2)\\hat{\\mathbf j}]\\ \\mathrm m</span><p><b>Solution.</b> Differentiate both coordinates at the same time. The <span class=\"fl-inline\">x</span> component grows linearly while the <span class=\"fl-inline\">y</span> component decreases linearly.</p><span class=\"fl-display\">\\mathbf v(t)=[(4.0t)\\hat{\\mathbf i}+(6.0-2.0t)\\hat{\\mathbf j}]\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">\\mathbf a(t)=(4.0\\hat{\\mathbf i}-2.0\\hat{\\mathbf j})\\ \\mathrm{m\\,s^{-2}}</span><p>At <span class=\"fl-inline\">t=1.0\\,\\mathrm{s}</span> the two velocity components are equal, so the velocity points <span class=\"fl-inline\">45^\\circ</span> above the positive <span class=\"fl-inline\">x</span> axis.</p><span class=\"fl-display\">\\mathbf v=(4.0\\hat{\\mathbf i}+4.0\\hat{\\mathbf j})\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">v=\\sqrt{4.0^2+4.0^2}\\approx5.66\\ \\mathrm{m\\,s^{-1}}</span><p>The sum <span class=\"fl-inline\">v_x+v_y=8.0\\,\\mathrm{m\\,s^{-1}}</span> would give a different value if we rotated the axes. The magnitude stays the same.</p>",
    "heading": "Worked example 16: velocity and speed from a planar trajectory",
    "kind": "example"
   },
   {
    "body": "<p>A speedometer measures the length of the velocity vector. Square that length before differentiating.</p><span class=\"fl-display\">v=\\sqrt{\\mathbf v\\cdot\\mathbf v}</span><span class=\"fl-display\">2v\\frac{dv}{dt}=2\\mathbf v\\cdot\\mathbf a</span><p>For <span class=\"fl-inline\">v\\ne0</span> divide by <span class=\"fl-inline\">2v</span>. The result is the projection onto the direction of motion <span class=\"fl-inline\">\\hat{\\mathbf t}=\\mathbf v/v</span>.</p><span class=\"fl-display\">\\frac{dv}{dt}=\\frac{\\mathbf v\\cdot\\mathbf a}v</span><p>The velocity is <span class=\"fl-inline\">v\\hat{\\mathbf t}</span>. In its derivative the first term changes the speed and the second turns the direction.</p><span class=\"fl-display\">\\mathbf a=\\dot v\\,\\hat{\\mathbf t}+v\\frac{d\\hat{\\mathbf t}}{dt}</span><span class=\"fl-display\">\\mathbf a=a_t\\hat{\\mathbf t}+a_n\\hat{\\mathbf n}</span><p>The tangential component is signed.</p><span class=\"fl-display\">a_t=\\frac{dv}{dt}</span><p>The tip of the unit tangent sweeps out an angle <span class=\"fl-inline\">d\\phi</span> as the particle moves an arc length <span class=\"fl-inline\">ds=R\\,d\\phi</span> on the local circle of curvature. Thus <span class=\"fl-inline\">|d\\hat{\\mathbf t}/dt|=v/R</span>. The normal component points toward the center of that circle.</p><span class=\"fl-display\">a_n=\\frac{v^2}R</span><p>In the figure, projecting the acceleration along the tangent tells you what the speedometer will do next. Projecting inward tells you how sharply the path bends at that speed.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-08T-32-14.webp\" alt=\"normal · Acceleration may change speed, direction, or both\"></button><figcaption>Tangential acceleration changes speed; normal acceleration bends the velocity direction.</figcaption></figure>",
    "heading": "Acceleration can change direction, speed, or both",
    "major": true
   },
   {
    "body": "<p>A car rounds a circular track of radius <span class=\"fl-inline\">R=50.0\\,\\mathrm m</span> at a constant <span class=\"fl-inline\">v=10.0\\,\\mathrm{m\\,s^{-1}}</span>. Find its acceleration and the rate at which its heading turns.</p><p><b>Solution.</b> Since the speed is steady, <span class=\"fl-inline\">a_t=0</span>. During each second the car travels <span class=\"fl-inline\">10.0\\,\\mathrm m</span> along the arc. Its heading turns at the same rate as the radius.</p><span class=\"fl-display\">\\dot\\phi=\\frac{v}{R}=0.200\\,\\mathrm{rad\\,s^{-1}}</span><p>Multiplying the turning rate by the speed gives the inward acceleration.</p><span class=\"fl-display\">a_n=\\frac{v^2}R=\\frac{(10.0)^2}{50.0}=2.00\\ \\mathrm{m\\,s^{-2}}</span><p>An accelerometer can register this sideways acceleration even while the speedometer reading stays fixed.</p>",
    "heading": "Worked example 17: constant speed with nonzero acceleration",
    "kind": "example"
   },
   {
    "body": "<p>The source's final example combines two independent Cartesian components. Choose <i>x</i> horizontal and <i>y</i> upward. Launch a projectile horizontally from the coordinate origin with speed <i>u</i>, neglect air resistance, and take uniform downward acceleration:</p><span class=\"fl-display\">a_x=0,\\quad a_y=-g</span><p>With <i>x(0)=y(0)=0</i>, <i>v<sub>x</sub>(0)=u</i>, and <i>v<sub>y</sub>(0)=0</i>, integration gives</p><span class=\"fl-display\">x(t)=ut</span><span class=\"fl-display\">y(t)=-\\frac12gt^2</span><p>Eliminate time using <i>t=x/u</i>:</p><span class=\"fl-display\">y=-\\frac12g\\left(\\frac xu\\right)^2=-\\frac g{2u^2}x^2</span><p>The trajectory is a parabola in this ideal model. Horizontal and vertical motion share the same time but have different acceleration components.</p>",
    "heading": "Projectile motion as compound motion",
    "major": true
   },
   {
    "body": "<p>A ball leaves a <i>45.0 m</i> high cliff horizontally at <i>u=12.0 m s<sup>−1</sup></i>. Set launch height <i>y=0</i> and ground at <i>y=-45.0 m</i>. From</p><span class=\"fl-display\">-45.0=-\\frac12(9.80)t^2</span><span class=\"fl-display\">t=\\sqrt{\\frac{90.0}{9.80}}\\approx3.03\\ \\mathrm s</span><p>Horizontal range is</p><span class=\"fl-display\">x=ut\\approx(12.0)(3.03)\\approx36.4\\ \\mathrm m</span><p>Just before impact,</p><span class=\"fl-display\">v_x=12.0\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">v_y=-gt\\approx-29.7\\ \\mathrm{m\\,s^{-1}}</span><p>Speed is</p><span class=\"fl-display\">v=\\sqrt{12.0^2+29.7^2}\\approx32.0\\ \\mathrm{m\\,s^{-1}}</span><p>The fall time is independent of horizontal speed in the ideal model. Air drag would couple the components through a velocity-dependent force.</p>",
    "heading": "Worked example 18: horizontal launch from a cliff",
    "kind": "example"
   },
   {
    "body": "<p>If initial velocity has components</p><span class=\"fl-display\">v_{0x}=v_0\\cos\\theta,\\quad v_{0y}=v_0\\sin\\theta</span><p>then</p><span class=\"fl-display\">x=x_0+(v_0\\cos\\theta)t</span><span class=\"fl-display\">y=y_0+(v_0\\sin\\theta)t-\\frac12gt^2</span><p>For equal launch and landing heights with no air drag, nonzero flight time is</p><span class=\"fl-display\">T=\\frac{2v_0\\sin\\theta}g</span><p>and range is</p><span class=\"fl-display\">R=\\frac{v_0^2\\sin2\\theta}g</span><p>These extensions follow from the same component method, though the source focuses on horizontal launch.</p>",
    "heading": "General launch angle",
    "major": true
   },
   {
    "body": "<p>A projectile is launched at <i>v<sub>0</sub>=20.0 m s<sup>−1</sup></i> and <i>θ=30.0°</i>, landing at its launch height. Its components are</p><span class=\"fl-display\">v_{0x}=20.0\\cos30^\\circ\\approx17.3\\ \\mathrm{m\\,s^{-1}}</span><span class=\"fl-display\">v_{0y}=20.0\\sin30^\\circ=10.0\\ \\mathrm{m\\,s^{-1}}</span><p>Flight time is</p><span class=\"fl-display\">T=\\frac{2(10.0)}{9.80}\\approx2.04\\ \\mathrm s</span><p>Range is</p><span class=\"fl-display\">R\\approx(17.3)(2.04)\\approx35.3\\ \\mathrm m</span><p>The equivalent formula gives</p><span class=\"fl-display\">R=\\frac{(20.0)^2\\sin60^\\circ}{9.80}\\approx35.3\\ \\mathrm m</span><p>Agreement checks the component calculation.</p>",
    "heading": "Worked example 19: launch at an angle",
    "kind": "example"
   },
   {
    "body": "<p>The parabolic result assumes:</p><ul><li>uniform gravitational acceleration;</li><li>a flat, nonrotating reference frame over the trajectory;</li><li>negligible air resistance and wind;</li><li>a point-like object with no lift or spin force;</li><li>speeds where Newtonian kinematics is adequate.</li></ul><p>With drag, horizontal acceleration is not zero and the descending branch is not symmetric with the ascent. Earth's curvature and rotation matter for long-range trajectories. A spinning ball can curve through the Magnus effect. The ideal parabola remains valuable because it isolates the consequence of constant downward acceleration and provides a baseline for detecting corrections.</p>",
    "heading": "What real projectiles add",
    "major": true
   },
   {
    "body": "<p>A particle moves east while its acceleration points west. What happens immediately to its speed?</p>",
    "heading": "Concept check 6",
    "kind": "check",
    "answer": "<p><b>Answer:</b> It decreases, because acceleration is opposite velocity. If westward acceleration persists through zero velocity, the particle reverses and then speeds up westward.</p>"
   },
   {
    "body": "<p>A satellite in a circular orbit has nearly constant speed. Is its acceleration zero?</p>",
    "heading": "Concept check 7",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Its velocity direction changes continuously, requiring inward acceleration.</p><p><b>Misconception - components are separate motions that happen at separate times.</b> They are simultaneous coordinate descriptions of one trajectory. The same <i>t</i> appears in every component.</p>"
   },
   {
    "heading": "Self-check · Speed at the top of a toss",
    "kind": "check",
    "body": "<p>In the vertical toss from Example 13 the ball stops for an instant at <span class=\"fl-inline\">t_*=2.0\\,\\mathrm s</span>. Does its speed have a derivative there? How would the answer change if it also had a constant horizontal velocity <span class=\"fl-inline\">u&gt;0</span>?</p>",
    "answer": "<p>Measure time from the top with <span class=\"fl-inline\">\\tau=t-t_*</span>. The vertical velocity is <span class=\"fl-inline\">-g\\tau</span>, so its derivative is <span class=\"fl-inline\">-g</span> throughout. For the vertical toss the speed is</p><span class=\"fl-display\">v=g|\\tau|.</span><p>The left slope is <span class=\"fl-inline\">-g</span> and the right slope is <span class=\"fl-inline\">+g</span>. There is no single derivative of the speed at the turn, and <span class=\"fl-inline\">\\mathbf v\\cdot\\mathbf a/v</span> would be <span class=\"fl-inline\">0/0</span>.</p><p>With horizontal motion the speed never vanishes.</p><span class=\"fl-display\">v=\\sqrt{u^2+g^2\\tau^2},\\qquad \\dot v=\\frac{g^2\\tau}{v}.</span><p>Now <span class=\"fl-inline\">\\dot v=0</span> at the top. Gravity points perpendicular to the nonzero horizontal velocity at that instant.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 36,
  "groups": [
   {
    "heading": "Measurement, data, and model judgment",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Suppose each measured position has independent uncertainty <i>u<sub>x</sub></i>. A central velocity estimate is</p><span class=\"fl-display\">v_c(t)=\\frac{x(t+h)-x(t-h)}{2h}</span><p>If timing uncertainty is negligible, its position-noise contribution is approximately</p><span class=\"fl-display\">u_v\\approx\\frac{\\sqrt{u_x^2+u_x^2}}{2h}=\\frac{u_x}{\\sqrt2\\,h}</span><p>Shrinking <i>h</i> reduces error from curvature but increases the noise term as <i>1/h</i>. There is usually an optimal scale rather than a rule that the smallest available interval is always best. Smoothing or fitting a physically motivated trajectory can help, but it also introduces model assumptions.</p>",
    "heading": "Derivatives amplify measurement noise",
    "major": true
   },
   {
    "body": "<p>A tracking system reports</p><span class=\"fl-display\">x(1.9\\ \\mathrm s)=7.24\\ \\mathrm m,\\quad x(2.1\\ \\mathrm s)=8.84\\ \\mathrm m</span><p>with independent position uncertainty <i>u<sub>x</sub>=0.02 m</i> for each reading. The central velocity estimate at <i>2.0 s</i> is</p><span class=\"fl-display\">v_c=\\frac{8.84-7.24}{0.20}=8.00\\ \\mathrm{m\\,s^{-1}}</span><p>Its position-derived uncertainty is</p><span class=\"fl-display\">u_v=\\frac{\\sqrt{(0.02)^2+(0.02)^2}}{0.20}\\approx0.14\\ \\mathrm{m\\,s^{-1}}</span><p>So a sensible result is approximately <i>8.00±0.14 m s<sup>−1</sup></i>, before timing or calibration contributions. Reporting <i>8.000000 m s<sup>−1</sup></i> would invent unsupported precision.</p>",
    "heading": "Worked example 20: finite difference with uncertainty",
    "kind": "example"
   },
   {
    "body": "<p>Numerical integration tends to average independent high-frequency noise, but a small velocity bias accumulates steadily. If a velocity sensor reads</p><span class=\"fl-display\">v_{\\mathrm{meas}}=v_{\\mathrm{true}}+b</span><p>then the inferred displacement error over duration <i>T</i> is</p><span class=\"fl-display\">\\Delta x_{\\mathrm{error}}=bT</span><p>An accelerometer bias is even more consequential: integrating it once creates velocity error growing with time and integrating twice creates position error proportional to <i>T<sup>2</sup></i>.</p>",
    "heading": "Integration accumulates bias",
    "major": true
   },
   {
    "body": "<p>A sensor has constant velocity bias <i>b=0.020 m s<sup>−1</sup></i>. Over <i>T=120 s</i>,</p><span class=\"fl-display\">\\Delta x_{\\mathrm{error}}=(0.020)(120)=2.4\\ \\mathrm m</span><p>Repeating the same integration with more time steps does not remove the <i>2.4 m</i> systematic error. Calibration against position fixes, zero-velocity intervals, or another sensor is needed.</p>",
    "heading": "Worked example 21: displacement drift from a velocity offset",
    "kind": "example"
   },
   {
    "body": "<p>Given acceleration <i>a(t)</i>, integrating gives</p><span class=\"fl-display\">v(t)=\\int a(t)\\,dt+C_1</span><p>The first constant is fixed by one known velocity. Integrating again gives</p><span class=\"fl-display\">x(t)=\\int v(t)\\,dt+C_2</span><p>requiring one known position. Acceleration alone does not identify which of infinitely many trajectories occurs. Dynamics plus initial conditions determine a classical motion model.</p>",
    "heading": "Initial conditions are information, not decorations",
    "major": true
   },
   {
    "body": "<p>Let <i>a<sub>x</sub>=2.0 m s<sup>−2</sup></i>. Two particles have</p><span class=\"fl-display\">x_A(0)=0,\\quad v_A(0)=0</span><span class=\"fl-display\">x_B(0)=10\\ \\mathrm m,\\quad v_B(0)=-3.0\\ \\mathrm{m\\,s^{-1}}</span><p>Their motions are</p><span class=\"fl-display\">x_A=t^2\\ \\mathrm m</span><span class=\"fl-display\">x_B=(10-3.0t+t^2)\\ \\mathrm m</span><p>Both have identical acceleration at all times, yet their positions and velocities differ. At <i>t=2.0 s</i>, <i>x<sub>A</sub>=4.0 m</i> and <i>x<sub>B</sub>=8.0 m</i>. A graph of acceleration alone cannot reconstruct either trajectory without constants.</p>",
    "heading": "Worked example 22: same acceleration, different trajectories",
    "kind": "example"
   },
   {
    "body": "<p>If a second origin is shifted by constant <i>X</i>,</p><span class=\"fl-display\">x'=x-X</span><p>then</p><span class=\"fl-display\">v'_x=v_x,\\quad a'_x=a_x</span><p>Position coordinates change, while velocity and acceleration do not under a stationary translation. For a frame moving at constant speed <i>U</i> in classical Galilean kinematics,</p><span class=\"fl-display\">x'=x-Ut</span><span class=\"fl-display\">v'_x=v_x-U,\\quad a'_x=a_x</span><p>Observers can disagree about position and velocity yet agree about acceleration under this transformation. Special relativity modifies the transformations when relative speeds are not negligible compared with <i>c</i>, but the methodological lesson remains: a coordinate value must be attached to a frame.</p>",
    "heading": "Coordinate changes and physical agreement",
    "major": true
   },
   {
    "body": "<p>Position, velocity, and acceleration graphs are linked in four ways:</p><ul><li>the slope of <i>x(t)</i> is <i>v(t)</i>;</li><li>the slope of <i>v(t)</i> is <i>a(t)</i>;</li><li>signed area under <i>v(t)</i> is displacement;</li><li>signed area under <i>a(t)</i> is change in velocity.</li></ul><p>Extrema also connect. A smooth local maximum or minimum of position usually has <i>v=0</i>. A smooth extremum of velocity has <i>a=0</i>. The converses require care: <i>v=0</i> at <i>x=t<sup>3</sup></i> when <i>t=0</i>, but the position continues increasing and has no local extremum there.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-08T-40-24.webp\" alt=\"position · x(t) · velocity · slope of x · acceleration · slope of v · differentiate differentiate · Integration reverses each derivative once initial data are supplied\"></button><figcaption>Aligned position, velocity, and acceleration graphs show derivative links by slopes and integral links by signed areas.</figcaption></figure>",
    "heading": "Reading the three graph types together",
    "major": true
   },
   {
    "body": "<p>When given any one motion graph:</p><ul><li>Read axes, units, origin, and sign convention.</li><li>Identify whether the vertical variable is position, velocity, speed, or acceleration.</li><li>Mark zeros, extrema, discontinuities, and intervals of constant sign.</li><li>Use slopes only to infer the next derivative level.</li><li>Use signed areas only to infer accumulated change in the preceding level.</li><li>Supply initial conditions when reconstructing an absolute graph.</li><li>Check units: slope divides vertical units by seconds; area multiplies by seconds.</li><li>Decide whether corners or jumps are mathematical idealizations.</li></ul><p>A frequent graph error is to say \"the graph goes downward, so the object moves backward.\" That is true for a downward-sloping <b>position</b> graph, because its derivative is negative. It is not generally true for a velocity graph that decreases while remaining above zero; the object still moves forward but slows.</p>",
    "heading": "A disciplined graph-analysis routine",
    "major": true
   },
   {
    "body": "<p>A derivative is local. Knowing <span class=\"fl-inline\">v(t_*)</span> at one instant describes the tangent behavior near <span class=\"fl-inline\">t_*</span>, not the whole trip. Infinitely many position functions can share the same value and derivative at one time. For example,</p><span class=\"fl-display\">x_1(t)=2+3t,\\quad x_2(t)=2+3t+t^2</span><p>have the same position <i>2</i> and velocity <i>3</i> at <i>t=0</i>, but different accelerations and later positions. A Taylor approximation makes the hierarchy visible:</p><span class=\"fl-display\">x(t+\\Delta t)\\approx x(t)+v(t)\\Delta t+\\frac12a(t)(\\Delta t)^2+\\cdots</span><p>Velocity controls the first-order change; acceleration enters at second order.</p><p>An integral is global over its interval. The same total displacement can arise from many velocity histories. A constant <i>2 m s<sup>−1</sup></i> for <i>5 s</i>, or <i>4 m s<sup>−1</sup></i> for the first half and zero for the second half, both produce <i>10 m</i> displacement. Integral data do not uniquely reveal the pointwise function. Differentiation and integration are inverses when the full accumulation function is known, not when only one total area is reported.</p>",
    "heading": "Local information and global information",
    "major": true
   },
   {
    "body": "<p>A defensible motion experiment should record more than a column of numbers. It should specify:</p><ul><li>the tracked physical feature or center-estimation rule;</li><li>the reference frame, coordinate origin, and positive directions;</li><li>the clock and position calibration;</li><li>sampling times and whether they are simultaneous across coordinates;</li><li>measurement resolution and plausible systematic errors;</li><li>the interpolation, fit, or numerical differentiation method;</li><li>how uncertainty changes when the step size changes;</li><li>whether the model permits reversals, discontinuities, drag, or other effects.</li></ul><p>For video tracking, perspective can convert equal image-pixel shifts into unequal physical distances if motion is not in the calibration plane. Rolling-shutter cameras can assign slightly different times to different image rows. A scale bar placed away from the trajectory can introduce parallax. These are systematic effects, not random scatter cured by averaging many frames.</p><p>One useful validation is to analyze the data in two independent directions. Differentiate fitted position to predict velocity, and compare it with a separately calibrated Doppler or wheel sensor. Integrate measured velocity and compare reconstructed position with landmarks. Disagreement can reveal timing offset, scale error, drift, or an inadequate motion model.</p>",
    "heading": "Designing a motion measurement",
    "major": true
   },
   {
    "body": "<p>Units are essential, yet rescaling can expose the universal structure of a motion. Suppose</p><span class=\"fl-display\">x(t)=x_0+v_0t+\\frac12at^2</span><p>Choose a characteristic time <i>T</i> and length <i>L</i>, and define</p><span class=\"fl-display\">\\tilde t=\\frac tT,\\quad\\tilde x=\\frac{x-x_0}L</span><p>Then</p><span class=\"fl-display\">\\tilde x=\\left(\\frac{v_0T}L\\right)\\tilde t+\\frac12\\left(\\frac{aT^2}L\\right)\\tilde t^2</span><p>The behavior depends on dimensionless groups <span class=\"fl-inline\">v_0T/L</span> and <i>aT<sup>2</sup>/L</i>, not on a preferred choice of metres versus feet. Selecting <i>L=|a|T<sup>2</sup></i> makes the acceleration coefficient order unity and helps compare trajectories of different scale.</p><p>Nondimensionalization also catches nonsense: an argument of <i>sin</i>, <i>cos</i>, or an exponential must be dimensionless. In <i>x=X<sub>0</sub> cos(ω t+φ)</i>, <i>ω t</i> is dimensionless because <i>ω</i> has inverse-time units. Writing <i>cos t</i> is shorthand that assumes a numerical time in a chosen unit or a dimensionless variable.</p>",
    "heading": "Dimensionless form reveals the shape",
    "major": true
   },
   {
    "body": "<p>Kinematics describes a trajectory without asking why that trajectory occurs. Dynamics adds forces, momentum, and energy. For ordinary projectiles, Newton's laws predict the acceleration model used here. For speeds approaching light speed, relativistic definitions of momentum and frame transformations become necessary even though velocity remains a derivative of position within a frame. For atomic systems, a classical path may not be an appropriate continuously possessed property; quantum theory predicts probability distributions and measurement statistics.</p><p>The handoff is not a failure of derivatives or integrals. Those mathematical ideas remain central in modern theories. What changes is the object being differentiated or integrated and the physical interpretation attached to it. A competent model states its scale rather than pretending one description is exact everywhere.</p>",
    "heading": "Where classical kinematics hands off",
    "major": true
   },
   {
    "body": "<p>Mastery is stronger when one motion can be expressed in five connected forms: words, a data table, a graph, an equation, and a physical experiment. Do not practice each form in isolation. Start with any one and deliberately translate to the other four.</p><p>For example, \"the cart moves right while slowing uniformly, stops, and then moves left\" implies an initially positive velocity that decreases linearly through zero. Its acceleration is a negative constant. The position graph rises with decreasing slope, has a horizontal tangent at the turning instant, and then falls. A possible equation is</p><span class=\"fl-display\">x(t)=x_0+v_0t-\\frac12bt^2</span><p>where <i>v<sub>0</sub>&gt;0</i> and <i>b&gt;0</i>. A table generated at equal time intervals should show positive position increments that shrink, reach zero across the turning neighborhood, and then become negative with increasing magnitude. An experiment could test the model by fitting a quadratic to tracked position and checking that velocity residuals are consistent with a line and acceleration residuals with a constant.</p><p>Use three consistency questions during every translation. First, do the signs agree? A rising position graph requires positive velocity, while negative acceleration only says the slope is decreasing. Second, do the units agree? The coefficient of <i>t<sup>2</sup></i> in a position equation must have acceleration units. Third, do local and global claims remain separate? A horizontal tangent identifies one instant of zero velocity, whereas equal endpoint positions identify zero net displacement over an interval.</p><p>A useful closed-loop check begins with a proposed <i>x(t)</i>. Differentiate twice to obtain <i>v(t)</i> and <i>a(t)</i>; interpret their signs and sketch their graphs. Then integrate <i>a(t)</i> using the original initial velocity, and integrate the result using the original initial position. If the reconstructed function does not match <i>x(t)</i>, an algebraic error or missing constant has occurred. Repeat the loop from a velocity table by numerical integration and finite differentiation. The two numerical routes will not agree exactly because sampling and approximation errors differ; explaining that discrepancy is part of understanding.</p><p>When studying, vary one modeling choice at a time. Reverse the positive axis and confirm that coordinate components change sign while path length does not. Shift the origin and confirm that only position coordinates change. Add a constant frame velocity and confirm that velocities shift but classical accelerations remain the same. Replace a one-way motion with one that reverses and observe where displacement and distance separate. These controlled variations turn formulas into a connected language and make unfamiliar problems easier to diagnose.</p>",
    "heading": "A five-representation study method",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 43,
  "groups": [
   {
    "heading": "Misconception clinic",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p><b>Misconception 1: A positive position means motion in the positive direction.</b> Position tells where the object is relative to an origin. Velocity's sign tells the instantaneous direction. An object at <i>x=+10 m</i> can move left.</p><p><b>Misconception 2: Distance from the origin equals distance traveled.</b> They coincide only for suitable one-way motion starting at the origin. A return trip can produce small or zero displacement after a large path length.</p><p><b>Misconception 3: A smooth line connecting sampled data is observed fact.</b> The samples are observed; the interpolation is a model. Faster variations between samples may be missed.</p>",
    "heading": "Position and distance",
    "major": true
   },
   {
    "body": "<p><b>Misconception 4: Average velocity over an interval is the instantaneous velocity at the midpoint.</b> This is exact for linear position and happens for some symmetric polynomial cases. It is not a general theorem. The Mean Value Theorem guarantees some interior time under suitable conditions, not necessarily the midpoint.</p><p><b>Misconception 5: Substituting</b> <i>Δ t=0</i> <b>computes a derivative.</b> The original quotient becomes <i>0/0</i>. Simplify or analyze the quotient for nonzero increments, then take a limit.</p><p><b>Misconception 6:</b> <i>Δ x/Δ t</i> <b>simplifies to</b> <i>x/t</i><b>.</b> Delta is an operator-like label meaning \"change,\" not a multiplicative factor.</p><p><b>Misconception 7: Smaller finite differences are always more accurate experimentally.</b> Truncation error shrinks, but measurement noise and timing uncertainty can dominate after division by a tiny interval.</p><p><b>Misconception 8: Zero velocity means zero acceleration.</b> A tossed ball at its peak and an oscillating mass at a turning point have zero instantaneous velocity with nonzero acceleration.</p>",
    "heading": "Velocity and derivatives",
    "major": true
   },
   {
    "body": "<p><b>Misconception 9: Area under velocity is always distance.</b> Signed area is displacement. Distance uses the area under speed, <i>|v|</i>.</p><p><b>Misconception 10: An antiderivative determines position uniquely.</b> It contains an arbitrary constant. Initial position is required.</p><p><b>Misconception 11: A function without an elementary antiderivative cannot be integrated.</b> Definite integrals can be defined and computed numerically. \"No elementary closed form\" is not \"no integral.\"</p>",
    "heading": "Integrals",
    "major": true
   },
   {
    "body": "<p><b>Misconception 12: Negative acceleration always means slowing down.</b> It means velocity becomes more negative. A negative-moving object with negative acceleration speeds up.</p><p><b>Misconception 13: Acceleration is the rate of change of speed only.</b> It is the rate of change of the velocity vector. Turning at constant speed produces acceleration.</p><p><b>Misconception 14: Vector magnitude is the sum of component magnitudes.</b> Orthogonal components combine through a square root of squared components.</p><p><b>Misconception 15: Horizontal launch delays falling.</b> In the ideal uniform-gravity model, vertical fall time is set by vertical initial conditions and height. Horizontal speed changes range, not fall time.</p><p><b>Misconception 16: A parabolic projectile path is exact for every thrown object.</b> It follows from constant vertical acceleration, zero horizontal acceleration, and the other stated idealizations. Drag, wind, spin, and changing gravity alter the path.</p>",
    "heading": "Acceleration and vectors",
    "major": true
   },
   {
    "body": "<ul><li>Motion is described only after choosing a tracked point, origin, axes, time zero, and reference frame.</li><li>A point-particle model is an approximation whose validity depends on the scale and question.</li><li>A position table records sampled facts; a curve between samples adds assumptions.</li><li>A function <i>x=f(t)</i> supplies a continuous classical trajectory model within its domain.</li><li>Displacement is final position minus initial position; path length is cumulative travel.</li><li>Average velocity is displacement divided by duration. Average speed is path length divided by duration.</li><li>Instantaneous velocity is the derivative of position, defined by a limiting difference quotient.</li><li>A secant slope becomes a tangent slope as the time interval approaches zero.</li><li>Infinitely many shrinking stages can sum to finite distance and time, resolving the mathematical core of Zeno's chase paradox.</li><li>Delta denotes a finite change and is not a factor to cancel.</li><li>Derivative rules compress the limit procedure, but units and domain still matter.</li><li>On a position-time graph, slope is velocity; on a velocity-time graph, slope is acceleration.</li><li>A corner in an ideal position graph can represent an undefined instantaneous velocity.</li><li>Displacement is the definite integral of velocity; distance traveled is the integral of speed.</li><li>A Riemann sum approximates accumulation, and its refinement defines the integral.</li><li>Differentiation and integration are inverse processes up to initial conditions.</li><li>Acceleration is the derivative of velocity and the second derivative of position.</li><li>Constant acceleration gives <i>v=v<sub>0</sub>+at</i> and <span class=\"fl-inline\">x=x_0+v_0t+\\tfrac12at^2</span>.</li><li>Negative acceleration is not synonymous with slowing; compare velocity and acceleration signs.</li><li>Multi-dimensional motion is differentiated and integrated component by component.</li><li>Speed is <i>|</i><b><i>v</i></b><i>|</i>, not a component sum.</li><li>Acceleration can change velocity magnitude, direction, or both.</li><li>Ideal uniform circular motion has constant speed and inward acceleration <i>v<sup>2</sup>/R</i>.</li><li>Uniform downward acceleration plus constant horizontal velocity yields a parabolic projectile path.</li><li>Differentiation can amplify noise; integration can accumulate bias.</li><li>Every reconstructed velocity or position should state sampling, uncertainty, model, and initial conditions.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\Delta x=x(t_2)-x(t_1)</span><span class=\"fl-display\">\\bar v_x=\\frac{\\Delta x}{\\Delta t}</span><span class=\"fl-display\">v_x(t)=\\frac{dx}{dt}=\\lim_{\\Delta t\\to0}\\frac{x(t+\\Delta t)-x(t)}{\\Delta t}</span><span class=\"fl-display\">a_x(t)=\\frac{dv_x}{dt}=\\frac{d^2x}{dt^2}</span>",
    "heading": "One-dimensional definitions",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">x(t)-x(t_0)=\\int_{t_0}^tv_x(\\tau)\\,d\\tau</span><span class=\"fl-display\">v_x(t)-v_x(t_0)=\\int_{t_0}^ta_x(\\tau)\\,d\\tau</span><span class=\"fl-display\">\\Delta s=\\int_{t_0}^{t_1}|v_x(t)|\\,dt</span>",
    "heading": "Accumulation",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">v_x=v_0+at</span><span class=\"fl-display\">x=x_0+v_0t+\\frac12at^2</span><span class=\"fl-display\">v_x^2=v_0^2+2a(x-x_0)</span>",
    "heading": "Constant acceleration",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf r=x\\hat{\\mathbf i}+y\\hat{\\mathbf j}+z\\hat{\\mathbf k}</span><span class=\"fl-display\">\\mathbf v=\\frac{d\\mathbf r}{dt}=v_x\\hat{\\mathbf i}+v_y\\hat{\\mathbf j}+v_z\\hat{\\mathbf k}</span><span class=\"fl-display\">\\mathbf a=\\frac{d\\mathbf v}{dt}=a_x\\hat{\\mathbf i}+a_y\\hat{\\mathbf j}+a_z\\hat{\\mathbf k}</span><span class=\"fl-display\">v=|\\mathbf v|=\\sqrt{v_x^2+v_y^2+v_z^2}</span><span class=\"fl-display\">\\frac{dv}{dt}=\\frac{\\mathbf v\\cdot\\mathbf a}v</span><span class=\"fl-display\">a_n=\\frac{v^2}R</span>",
    "heading": "Vectors",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">x=x_0+(v_0\\cos\\theta)t</span><span class=\"fl-display\">y=y_0+(v_0\\sin\\theta)t-\\frac12gt^2</span><p>For horizontal launch from the origin,</p><span class=\"fl-display\">y=-\\frac g{2u^2}x^2</span>",
    "heading": "Ideal projectile motion",
    "major": true
   },
   {
    "body": "<p><b>Acceleration</b> - time derivative of velocity; a vector describing change of magnitude or direction of velocity.</p><p><b>Antiderivative</b> - a function whose derivative is the given integrand.</p><p><b>Average speed</b> - total path length divided by elapsed time.</p><p><b>Average velocity</b> - displacement divided by elapsed time.</p><p><b>Central difference</b> - symmetric finite-difference derivative estimate using data before and after the target time.</p><p><b>Component</b> - signed projection of a vector along a chosen coordinate axis.</p><p><b>Coordinate</b> - numerical label for position relative to an origin and axes.</p><p><b>Derivative</b> - limit of a difference quotient; local rate of change.</p><p><b>Difference quotient</b> - ratio of change in a function to change in its independent variable over a finite interval.</p><p><b>Differential</b> - local linear change notation, such as <i>dx=v dt</i>, associated with a derivative.</p><p><b>Displacement</b> - vector or signed coordinate change from initial to final position.</p><p><b>Dummy variable</b> - integration symbol such as <i>τ</i> whose name has no effect on the integral's value.</p><p><b>Finite difference</b> - derivative approximation built from nonzero sample spacing.</p><p><b>Frame of reference</b> - coordinate axes and clocks relative to which motion is described.</p><p><b>Fundamental Theorem of Calculus</b> - connection showing that accumulation by integration and local change by differentiation undo one another under suitable conditions.</p><p><b>Instantaneous speed</b> - magnitude of instantaneous velocity.</p><p><b>Instantaneous velocity</b> - derivative of position with respect to time.</p><p><b>Integral</b> - limit of sums representing signed accumulation; in kinematics, velocity integrates to displacement.</p><p><b>Integration constant</b> - undetermined constant introduced by indefinite integration and fixed by an initial condition.</p><p><b>Kinematics</b> - description of motion without yet explaining the forces that produce it.</p><p><b>Limit</b> - value approached by a quantity as its input approaches a specified value.</p><p><b>Normal acceleration</b> - acceleration perpendicular to velocity, associated with changing direction.</p><p><b>Path length</b> - cumulative scalar distance traveled along a trajectory.</p><p><b>Point particle</b> - model in which an object's spatial extent is neglected for the question at hand.</p><p><b>Position</b> - location relative to a specified coordinate system.</p><p><b>Projectile</b> - object whose ideal post-launch acceleration is taken to be gravity alone.</p><p><b>Reference frame</b> - physical perspective supplying coordinates and synchronized time labels.</p><p><b>Riemann sum</b> - finite sum of function values times interval widths used to approximate an integral.</p><p><b>Secant slope</b> - average rate between two graph points.</p><p><b>Speed</b> - scalar magnitude of velocity.</p><p><b>Tangent slope</b> - limiting local slope of a differentiable graph.</p><p><b>Tangential acceleration</b> - component of acceleration parallel to velocity, equal to the rate of change of speed.</p><p><b>Trajectory</b> - position as a function of time, or the spatial curve traced by that function.</p><p><b>Velocity</b> - time derivative of position; a vector or signed one-dimensional rate.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
