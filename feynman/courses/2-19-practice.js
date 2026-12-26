Feynman.add('2-19', 'practice', {
 "questions": [
  {
   "id": "MCQ-01",
   "page": 6,
   "prompt": "<p>What is the input and output of the mechanical action functional for one coordinate over a fixed time interval?</p>",
   "choices": [
    "The final velocity alone determines an energy.",
    "One admissible path <span class=\"fl-inline\">q(t)</span> determines one scalar <span class=\"fl-inline\">S[q]</span>.",
    "An initial position determines the entire path without any other information.",
    "A path determines one force value at each time."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-02",
   "page": 6,
   "prompt": "<p>Two smooth paths coincide except inside <span class=\"fl-inline\">a&lt;t&lt;b</span>. For <span class=\"fl-inline\">L(q,\\dot q,t)</span>, which part of the action must be recalculated to find the change?</p>",
   "choices": [
    "Only the integral from <span class=\"fl-inline\">a</span> to <span class=\"fl-inline\">b</span>.",
    "Only the final kinetic energy.",
    "The contributions before <span class=\"fl-inline\">a</span> and after <span class=\"fl-inline\">b</span>, omitting the middle.",
    "None, because the endpoints coincide."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-03",
   "page": 6,
   "prompt": "<p>A variation <span class=\"fl-inline\">q_\\epsilon(t)=q(t)+\\epsilon\\eta(t)</span> must keep both endpoint positions at their specified times. What condition on <span class=\"fl-inline\">\\eta</span> enforces exactly that restriction?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\eta(t_1)=\\eta(t_2)</span> with any common value",
    "<span class=\"fl-inline\">\\int_{t_1}^{t_2}\\eta(t)\\,dt=0</span>",
    "<span class=\"fl-inline\">\\eta(t_1)=\\eta(t_2)=0</span>",
    "<span class=\"fl-inline\">\\dot\\eta(t_1)=\\dot\\eta(t_2)=0</span> alone"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-04",
   "page": 6,
   "prompt": "<p>For <span class=\"fl-inline\">0\\le t\\le T</span>, add <span class=\"fl-inline\">\\epsilon\\sin(\\pi t/T)</span> to a path with <span class=\"fl-inline\">\\epsilon\\ne0</span>. What changes at the two endpoints?</p>",
   "choices": [
    "Both positions stay fixed and the two velocity changes have opposite signs.",
    "The positions change by opposite amounts.",
    "Both positions and velocities remain fixed.",
    "Both velocities increase by the same amount."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-05",
   "page": 7,
   "prompt": "<p>Given <span class=\"fl-inline\">F(\\epsilon)=S[q+\\epsilon\\eta]</span>, which quantity defines the first variation at <span class=\"fl-inline\">q</span> in the direction <span class=\"fl-inline\">\\eta</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">F(0)</span>",
    "<span class=\"fl-inline\">F(1)-F(0)</span>",
    "<span class=\"fl-inline\">F'(0)</span>",
    "<span class=\"fl-inline\">F''(0)</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-06",
   "page": 7,
   "prompt": "<p>The directional derivative of the action vanishes for one nonzero admissible <span class=\"fl-inline\">\\eta</span>. What further test is required to establish stationarity?</p>",
   "choices": [
    "Show it vanishes for every admissible variation.",
    "Repeat only with <span class=\"fl-inline\">2\\eta</span>.",
    "Show that the action itself is zero.",
    "Verify that this variation has positive second derivative."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-07",
   "page": 7,
   "prompt": "<p>What can be inferred from vanishing first variation alone for a general differentiable action functional?</p>",
   "choices": [
    "The path is stationary and its classification still requires more information.",
    "It is the unique global minimum.",
    "It must be a strict maximum.",
    "Every nearby path has exactly the same action."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-08",
   "page": 7,
   "prompt": "<p>Two admissible perturbations of the same stationary path give opposite signs for the second variation. What does this tell you?</p>",
   "choices": [
    "The path minimizes the action because it solves the Euler–Lagrange equation.",
    "The negative direction proves a strict maximum.",
    "The path is a saddle.",
    "The first variation must have been nonzero."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-09",
   "page": 7,
   "prompt": "<p>For <span class=\"fl-inline\">L(q,\\dot q,t)</span> and <span class=\"fl-inline\">q_\\epsilon=q+\\epsilon\\eta</span>, which expression is the coefficient of <span class=\"fl-inline\">\\epsilon</span> in the Lagrangian? Subscripts denote partial derivatives.</p>",
   "choices": [
    "<span class=\"fl-inline\">L_q\\eta</span>",
    "<span class=\"fl-inline\">L_{\\dot q}\\dot\\eta</span>",
    "<span class=\"fl-inline\">L_q\\dot\\eta+L_{\\dot q}\\eta</span>",
    "<span class=\"fl-inline\">L_q\\eta+L_{\\dot q}\\dot\\eta</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-10",
   "page": 8,
   "prompt": "<p>A student tries to vary <span class=\"fl-inline\">\\eta(t)</span> and <span class=\"fl-inline\">\\dot\\eta(t)</span> independently throughout the interval. Why should the velocity term be integrated by parts instead?</p>",
   "choices": [
    "The operation sets every endpoint momentum to zero.",
    "The two functions are linked by differentiation.",
    "Both partial derivatives of <span class=\"fl-inline\">L</span> already vanish on the path.",
    "Integration by parts changes stationarity into a minimum."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-11",
   "page": 8,
   "prompt": "<p>Write <span class=\"fl-inline\">B=[p\\eta]_{t_1}^{t_2}</span> and <span class=\"fl-inline\">J=\\int_{t_1}^{t_2}\\dot p\\,\\eta\\,dt</span>. Before imposing boundary conditions, what is <span class=\"fl-inline\">\\int_{t_1}^{t_2}p\\dot\\eta\\,dt</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">B+J</span>",
    "<span class=\"fl-inline\">B-J</span>",
    "<span class=\"fl-inline\">-B-J</span>",
    "<span class=\"fl-inline\">-J</span> in all cases"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-12",
   "page": 8,
   "prompt": "<p>Positions at both endpoint times are held fixed. What eliminates <span class=\"fl-inline\">[p\\eta]_{t_1}^{t_2}</span> in the action variation?</p>",
   "choices": [
    "Both endpoint momenta have to vanish.",
    "The momentum has to be constant along every path.",
    "The endpoint velocity variations vanish by definition.",
    "The endpoint position variations vanish."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-13",
   "page": 8,
   "prompt": "<p>Which local equation follows from stationarity of <span class=\"fl-inline\">\\int L(q,\\dot q,t)\\,dt</span> for all smooth fixed-endpoint variations? Subscripts denote partial derivatives.</p>",
   "choices": [
    "<span class=\"fl-inline\">L_q=L_{\\dot q}=0</span>",
    "<span class=\"fl-inline\">\\dfrac{d}{dt}L_{\\dot q}+L_q=0</span>",
    "<span class=\"fl-inline\">\\dfrac{d}{dt}L_{\\dot q}-L_q=0</span>",
    "<span class=\"fl-inline\">\\dfrac{d}{dt}L_q-L_{\\dot q}=0</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-14",
   "page": 9,
   "prompt": "<p>A smooth mechanical system has three independent generalized coordinates and a regular Lagrangian. How many Euler–Lagrange equations follow from varying the coordinates?</p>",
   "choices": [
    "One, because the action is a scalar.",
    "Two, one per endpoint.",
    "Six, one per coordinate and velocity.",
    "Three, one per independent coordinate."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-15",
   "page": 9,
   "prompt": "<p>A continuous function <span class=\"fl-inline\">R</span> satisfies <span class=\"fl-inline\">\\int R(t)\\eta(t)\\,dt=0</span> for every smooth test function supported strictly inside the time interval. Which conclusion does the fundamental lemma justify?</p>",
   "choices": [
    "<span class=\"fl-inline\">R</span> must be positive somewhere and negative elsewhere.",
    "Only the average of <span class=\"fl-inline\">R</span> is constrained.",
    "<span class=\"fl-inline\">R</span> vanishes throughout the interior.",
    "<span class=\"fl-inline\">R</span> may be any constant."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-16",
   "page": 9,
   "prompt": "<p>The residual <span class=\"fl-inline\">R(t)=t-1/2</span> has zero average on <span class=\"fl-inline\">[0,1]</span>. Which test will detect a nonzero first variation <span class=\"fl-inline\">\\int_0^1R\\eta\\,dt</span>?</p>",
   "choices": [
    "A nonnegative, nonzero smooth bump supported in <span class=\"fl-inline\">(0.7,0.8)</span>.",
    "<span class=\"fl-inline\">\\eta=t(1-t)</span>",
    "<span class=\"fl-inline\">\\eta=\\sin(\\pi t)</span>",
    "The zero variation."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-17",
   "page": 9,
   "prompt": "<p>A particle of constant mass has <span class=\"fl-inline\">L=m\\dot x^2/2-V(x)</span>. Which equation governs its stationary paths?</p>",
   "choices": [
    "<span class=\"fl-inline\">m\\ddot x=V'(x)</span>",
    "<span class=\"fl-inline\">m\\ddot x=-V'(x)</span>",
    "<span class=\"fl-inline\">m\\dot x=-V'(x)</span>",
    "<span class=\"fl-inline\">m\\ddot x=-V(x)</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-18",
   "page": 9,
   "prompt": "<p>For <span class=\"fl-inline\">L=T-V</span>, replace <span class=\"fl-inline\">V(x)</span> by <span class=\"fl-inline\">V(x)+C</span> with <span class=\"fl-inline\">C</span> constant. What happens on a fixed time interval of duration <span class=\"fl-inline\">\\Delta t</span>?</p>",
   "choices": [
    "The force acquires an extra term <span class=\"fl-inline\">-C</span>.",
    "Only the stationary path changes.",
    "Each action increases by <span class=\"fl-inline\">C\\Delta t</span>.",
    "Each action decreases by <span class=\"fl-inline\">C\\Delta t</span> and the trajectories stay the same."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-19",
   "page": 10,
   "prompt": "<p>A free particle of positive mass travels between distinct positions on a line in a prescribed time <span class=\"fl-inline\">T</span>. Which path minimizes the kinetic action?</p>",
   "choices": [
    "Uniform signed velocity.",
    "Constant speed with a reversal halfway through.",
    "Waiting for half the time and then moving uniformly.",
    "Any path with the same net displacement."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-20",
   "page": 10,
   "prompt": "<p>For fixed free-particle endpoints write <span class=\"fl-inline\">v=\\bar v+u(t)</span>, with <span class=\"fl-inline\">\\bar v</span> the mean velocity. How much action does the fluctuation add compared with uniform motion?</p>",
   "choices": [
    "<span class=\"fl-inline\">m\\bar v\\int_0^T u\\,dt</span>",
    "<span class=\"fl-inline\">-\\dfrac m2\\int_0^T u^2\\,dt</span>",
    "<span class=\"fl-inline\">\\dfrac{m}{2T}\\left(\\int_0^T u\\,dt\\right)^2</span>",
    "<span class=\"fl-inline\">\\dfrac m2\\int_0^T u^2\\,dt</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-21",
   "page": 10,
   "prompt": "<p>For <span class=\"fl-inline\">L=m\\dot y^2/2-mgy</span> with <span class=\"fl-inline\">y</span> increasing upward and <span class=\"fl-inline\">g&gt;0</span>, what is the stationary trajectory’s acceleration?</p>",
   "choices": [
    "<span class=\"fl-inline\">+g</span>",
    "<span class=\"fl-inline\">0</span>",
    "<span class=\"fl-inline\">-2g</span>",
    "<span class=\"fl-inline\">-g</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-22",
   "page": 10,
   "prompt": "<p>In uniform downward gravity a particle goes from <span class=\"fl-inline\">y_0</span> to <span class=\"fl-inline\">y_T</span> in time <span class=\"fl-inline\">T&gt;0</span>. With upward positive, which initial velocity makes the parabolic path meet both endpoints?</p>",
   "choices": [
    "<span class=\"fl-inline\">(y_T-y_0)/T</span>",
    "<span class=\"fl-inline\">(y_T-y_0)/T+gT/2</span>",
    "<span class=\"fl-inline\">(y_T-y_0)/T-gT/2</span>",
    "<span class=\"fl-inline\">(y_T-y_0)/T+gT</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-23",
   "page": 11,
   "prompt": "<p>For <span class=\"fl-inline\">L=m(\\dot x^2-\\omega^2x^2)/2</span> with <span class=\"fl-inline\">\\omega&gt;0</span>, which equation must a stationary path satisfy?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\ddot x-\\omega^2x=0</span>",
    "<span class=\"fl-inline\">\\ddot x+\\omega^2\\dot x=0</span>",
    "<span class=\"fl-inline\">\\ddot x+\\omega^2x=0</span>",
    "<span class=\"fl-inline\">\\ddot x=0</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-24",
   "page": 11,
   "prompt": "<p>A harmonic oscillator has <span class=\"fl-inline\">x(0)=x(T)=0</span>. What does the perturbation <span class=\"fl-inline\">\\epsilon\\sin(\\pi t/T)</span> of the zero path show for <span class=\"fl-inline\">T&gt;\\pi/\\omega</span>?</p>",
   "choices": [
    "The zero path is a strict minimum for every <span class=\"fl-inline\">T</span>.",
    "There is an admissible direction of lower action.",
    "The varied path violates the endpoint conditions.",
    "The first-order change alone is negative."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-25",
   "page": 11,
   "prompt": "<p>For <span class=\"fl-inline\">L=(m\\dot x^2-kx^2)/2</span>, which integrand gives <span class=\"fl-inline\">\\delta^2 S=d^2S[x+\\epsilon\\eta]/d\\epsilon^2</span> at <span class=\"fl-inline\">\\epsilon=0</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">m\\dot\\eta^2+k\\eta^2</span>",
    "<span class=\"fl-inline\">(m\\dot\\eta^2-k\\eta^2)/2</span>",
    "<span class=\"fl-inline\">m\\dot\\eta^2-k\\eta^2</span>",
    "<span class=\"fl-inline\">m\\dot x\\dot\\eta-kx\\eta</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-26",
   "page": 11,
   "prompt": "<p>Use the fixed-endpoint test <span class=\"fl-inline\">\\eta(t)=\\sin(2\\pi t/T)</span> for an oscillator with <span class=\"fl-inline\">\\omega=\\sqrt{k/m}</span>. At which duration does the second variation along this mode change from positive to negative?</p>",
   "choices": [
    "<span class=\"fl-inline\">2\\pi/\\omega</span>",
    "<span class=\"fl-inline\">\\pi/\\omega</span>",
    "<span class=\"fl-inline\">\\pi/(2\\omega)</span>",
    "It stays positive at every duration."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-27",
   "page": 11,
   "prompt": "<p>Which condition permits a direct change from Cartesian to generalized coordinates while retaining the usual independent Euler–Lagrange equations?</p>",
   "choices": [
    "Every generalized coordinate has to measure length.",
    "The new coordinates give a smooth independent description of the allowed configurations.",
    "The kinetic energy must be independent of all positions.",
    "Every coordinate must be cyclic."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-28",
   "page": 12,
   "prompt": "<p>A free particle is relabeled by <span class=\"fl-inline\">x=q^2</span> for <span class=\"fl-inline\">q&gt;0</span>. Why can a term in <span class=\"fl-inline\">\\dot q^2</span> appear in its equation of motion?</p>",
   "choices": [
    "The transformation creates a new interaction.",
    "The coordinate change makes the kinetic coefficient depend on <span class=\"fl-inline\">q</span>.",
    "Energy must be dissipated during the change.",
    "A free particle cannot use this coordinate."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-29",
   "page": 12,
   "prompt": "<p>What is the kinetic energy of a point mass moving in a plane in polar coordinates <span class=\"fl-inline\">(r,\\theta)</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">m(\\dot r^2+\\dot\\theta^2)/2</span>",
    "<span class=\"fl-inline\">m(\\dot r+r\\dot\\theta)^2/2</span>",
    "<span class=\"fl-inline\">m(\\dot r^2-r^2\\dot\\theta^2)/2</span>",
    "<span class=\"fl-inline\">m(\\dot r^2+r^2\\dot\\theta^2)/2</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-30",
   "page": 12,
   "prompt": "<p>For a planar particle with a velocity-independent potential <span class=\"fl-inline\">V(r,\\theta)</span>, which quantity is conjugate to the polar angle <span class=\"fl-inline\">\\theta</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">mr\\dot\\theta</span>",
    "<span class=\"fl-inline\">mr^2\\dot\\theta</span>",
    "<span class=\"fl-inline\">m\\dot r</span>",
    "<span class=\"fl-inline\">mr^2\\dot\\theta^2/2</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-31",
   "page": 12,
   "prompt": "<p>A generalized coordinate <span class=\"fl-inline\">q</span> is absent from <span class=\"fl-inline\">L</span> but its velocity can occur. Which quantity is necessarily conserved along a stationary path?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\partial L/\\partial\\dot q</span>",
    "<span class=\"fl-inline\">q</span>",
    "<span class=\"fl-inline\">\\dot q</span>",
    "<span class=\"fl-inline\">L</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-32",
   "page": 13,
   "prompt": "<p>A particle in a central potential has nonzero angular momentum. As its radius doubles, how does its angular speed change?</p>",
   "choices": [
    "It becomes zero.",
    "It becomes one quarter as large.",
    "It doubles.",
    "It remains constant."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-33",
   "page": 13,
   "prompt": "<p>For smooth <span class=\"fl-inline\">F(q,t)</span> replace <span class=\"fl-inline\">L</span> by <span class=\"fl-inline\">L'=L+dF/dt</span>. Which result holds when endpoint positions and times are fixed?</p>",
   "choices": [
    "The canonical momentum must stay unchanged.",
    "<span class=\"fl-inline\">L'</span> equals <span class=\"fl-inline\">L</span> at every time.",
    "The Euler–Lagrange equations stay the same.",
    "The extra term applies a force <span class=\"fl-inline\">-\\partial F/\\partial q</span>."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-34",
   "page": 13,
   "prompt": "<p>A particle goes from <span class=\"fl-inline\">x=\\ell</span> to <span class=\"fl-inline\">x=3\\ell</span>. If <span class=\"fl-inline\">L'=L+d(ax^2)/dt</span> for constant <span class=\"fl-inline\">a</span>, what is <span class=\"fl-inline\">S'-S</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">0</span>",
    "<span class=\"fl-inline\">8a\\ell^2</span>",
    "<span class=\"fl-inline\">4a\\ell^2</span>",
    "<span class=\"fl-inline\">10a\\ell^2</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-35",
   "page": 13,
   "prompt": "<p>With <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi-\\partial_t\\mathbf A</span> and <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span>, which interaction term gives the Lorentz force on charge <span class=\"fl-inline\">q</span> in SI?</p>",
   "choices": [
    "<span class=\"fl-inline\">q\\mathbf v\\cdot\\mathbf A+q\\phi</span>",
    "<span class=\"fl-inline\">-q|\\mathbf A|</span>",
    "<span class=\"fl-inline\">q\\mathbf v\\cdot\\mathbf A-q\\phi</span>",
    "<span class=\"fl-inline\">-q\\mathbf v\\cdot\\mathbf A-q\\phi</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-36",
   "page": 13,
   "prompt": "<p>For <span class=\"fl-inline\">L=mv^2/2+q\\mathbf v\\cdot\\mathbf A-q\\phi</span>, which force follows when the potentials can vary in both position and time?</p>",
   "choices": [
    "<span class=\"fl-inline\">-q\\nabla\\phi</span>",
    "<span class=\"fl-inline\">q(\\mathbf E-\\mathbf v\\times\\mathbf B)</span>",
    "<span class=\"fl-inline\">q(\\mathbf E+\\mathbf v\\times\\mathbf B)</span>",
    "<span class=\"fl-inline\">q(\\mathbf E+\\mathbf B\\times\\mathbf v)</span> with <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span> only"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-37",
   "page": 14,
   "prompt": "<p>Under <span class=\"fl-inline\">\\mathbf A'=\\mathbf A+\\nabla\\chi</span> and <span class=\"fl-inline\">\\phi'=\\phi-\\partial_t\\chi</span>, how does the charged particle Lagrangian change?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\Delta L=q\\partial_t\\chi</span> only",
    "<span class=\"fl-inline\">\\Delta L=q\\,d\\chi/dt</span>",
    "<span class=\"fl-inline\">\\Delta L=-q\\,d\\chi/dt</span>",
    "<span class=\"fl-inline\">\\Delta L=0</span> for every path"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-38",
   "page": 14,
   "prompt": "<p>A gauge transformation adds <span class=\"fl-inline\">q\\,d\\chi/dt</span> to the Lagrangian. Which quantities can change when the same physical trajectory is described in the new gauge?</p>",
   "choices": [
    "Canonical momentum components can change while the trajectory stays fixed.",
    "The magnetic field reverses.",
    "The mechanical momentum changes by <span class=\"fl-inline\">q\\nabla\\chi</span>.",
    "Every potential and momentum must remain numerically fixed."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-39",
   "page": 14,
   "prompt": "<p>For a free massive particle with action <span class=\"fl-inline\">S=-mc^2\\int d\\tau</span>, which Lagrangian uses coordinate time <span class=\"fl-inline\">t</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">+\\gamma mc^2</span>",
    "<span class=\"fl-inline\">(\\gamma-1)mc^2</span>",
    "<span class=\"fl-inline\">+mc^2\\sqrt{1-v^2/c^2}</span>",
    "<span class=\"fl-inline\">-mc^2\\sqrt{1-v^2/c^2}</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-40",
   "page": 14,
   "prompt": "<p>What momentum follows from <span class=\"fl-inline\">L=-mc^2\\sqrt{1-v^2/c^2}</span>, with <span class=\"fl-inline\">\\gamma=(1-v^2/c^2)^{-1/2}</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">m\\mathbf v/\\gamma</span>",
    "<span class=\"fl-inline\">-\\gamma m\\mathbf v</span>",
    "<span class=\"fl-inline\">\\gamma m\\mathbf v</span>",
    "<span class=\"fl-inline\">m\\mathbf v</span> at every speed"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-41",
   "page": 15,
   "prompt": "<p>Which two terms begin the low-speed expansion of <span class=\"fl-inline\">L=-mc^2\\sqrt{1-v^2/c^2}</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">mc^2+mv^2/2</span>",
    "<span class=\"fl-inline\">-mc^2+mv^2</span>",
    "<span class=\"fl-inline\">-mc^2-mv^2/2</span>",
    "<span class=\"fl-inline\">-mc^2+mv^2/2</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-42",
   "page": 15,
   "prompt": "<p>For a fixed mass and fixed endpoint times, what happens if the term <span class=\"fl-inline\">-mc^2</span> is dropped from the low-speed Lagrangian?</p>",
   "choices": [
    "All actions shift by the same amount and the trajectories stay unchanged.",
    "Each path acquires a different force.",
    "The canonical momentum loses a term <span class=\"fl-inline\">mc</span>.",
    "The kinetic term changes sign."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-43",
   "page": 15,
   "prompt": "<p>How can a stationarity condition on the whole integral of <span class=\"fl-inline\">L(q,\\dot q,t)</span> determine motion during a short part of the path?</p>",
   "choices": [
    "The action of every short segment must be zero.",
    "Localized variations test the equation on any interior segment.",
    "All candidate paths must have the same Lagrangian.",
    "The action has to be a global minimum."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-44",
   "page": 15,
   "prompt": "<p>Does using a fixed final position to derive an equation of motion imply that the particle must receive a signal from that future endpoint?</p>",
   "choices": [
    "No, the boundary data define a comparison and the resulting law can be local.",
    "Yes, the particle must compare every future path.",
    "Yes, because the Lagrangian is necessarily a function of future forces.",
    "No, because the final position plays no role even in selecting a boundary-value solution."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-45",
   "page": 15,
   "prompt": "<p>In a real-time path sum, which factor carries the phase associated with a real classical action <span class=\"fl-inline\">S</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">e^{iS/\\hbar}</span>",
    "<span class=\"fl-inline\">e^{-S/\\hbar}</span>",
    "<span class=\"fl-inline\">S/\\hbar</span>",
    "<span class=\"fl-inline\">e^{i\\hbar/S}</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-46",
   "page": 16,
   "prompt": "<p>In the semiclassical limit, why can a stationary path contribute strongly even when it is a saddle of the action?</p>",
   "choices": [
    "Each individual nonclassical amplitude is exactly zero.",
    "Its action is the smallest possible number.",
    "A saddle always has zero action.",
    "The phases change slowly to first order nearby and can add coherently."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-47",
   "page": 16,
   "prompt": "<p>With prescribed charge density <span class=\"fl-inline\">\\rho</span> and fixed boundary potential, which equation follows by making <span class=\"fl-inline\">U[\\phi]=\\int(\\epsilon_0|\\nabla\\phi|^2/2-\\rho\\phi)\\,dV</span> stationary?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\nabla^2\\phi=-\\rho/\\epsilon_0</span>",
    "<span class=\"fl-inline\">\\nabla^2\\phi=+\\rho/\\epsilon_0</span>",
    "<span class=\"fl-inline\">\\nabla^2\\phi=0</span> even for nonzero <span class=\"fl-inline\">\\rho</span>",
    "<span class=\"fl-inline\">\\nabla\\phi=\\mathbf0</span> everywhere"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-48",
   "page": 16,
   "prompt": "<p>When varying an electrostatic potential with prescribed boundary values, why does the surface term from integrating the gradient energy by parts vanish?</p>",
   "choices": [
    "The potential must be zero at every boundary.",
    "Every normal electric field vanishes there.",
    "The integral of the volume charge is zero.",
    "The allowed variation of potential is zero at the boundary."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-49",
   "page": 16,
   "prompt": "<p>Two steady axial current profiles in a uniform Ohmic bar carry the same total current. Under what conditions does the uniform profile minimize Joule heating?</p>",
   "choices": [
    "For every nonlinear material without restrictions.",
    "Only if total current is allowed to vanish.",
    "With fixed total current and constant positive conductivity across the section.",
    "Only for charge accumulation that grows in time."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-50",
   "page": 17,
   "prompt": "<p>Why does the minimum Joule heating result for a steady linear conductor fail to establish a universal minimum principle for nonequilibrium systems?</p>",
   "choices": [
    "Joule heating always equals the mechanical action.",
    "The proof is independent of the current constraints.",
    "A stationary mechanical action always minimizes dissipation.",
    "The proof uses a particular positive quadratic power and specified transport constraints."
   ],
   "section": "2"
  },
  {
   "id": "FRQ-01",
   "page": 17,
   "title": "Functionals and admissible paths",
   "prompt": "<p>Consider the action <span class=\"fl-inline\">S[q]=\\int_{t_1}^{t_2}L(q,\\dot q,t)\\,dt</span> with fixed times and endpoint positions.</p><p><b>(a) (3 points)</b> Distinguish a function of numerical arguments from this functional and give the units of action.</p><p><b>(b) (3 points)</b> Construct a family <span class=\"fl-inline\">q_\\epsilon</span> through the proposed path. State the restrictions on the variation <span class=\"fl-inline\">\\eta</span>.</p><p><b>(c) (3 points)</b> Define the first variation using the family parameter.</p><p><b>(d) (3 points)</b> Explain why a single test function cannot establish stationarity. Give an example of a residual that one test could miss.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-02",
   "page": 17,
   "title": "General Euler-Lagrange derivation",
   "prompt": "<p>Let <span class=\"fl-inline\">S[q]=\\int_{t_1}^{t_2}L(q,\\dot q,t)\\,dt</span> and <span class=\"fl-inline\">q_\\epsilon=q+\\epsilon\\eta</span>.</p><p><b>(a) (3 points)</b> Vary the action to first order before integration by parts.</p><p><b>(b) (3 points)</b> Integrate the term involving <span class=\"fl-inline\">\\dot\\eta</span> by parts and display the boundary contribution.</p><p><b>(c) (3 points)</b> Use fixed endpoints and the fundamental lemma to obtain the local equation.</p><p><b>(d) (3 points)</b> State how the result generalizes to several independent coordinates.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-03",
   "page": 17,
   "title": "Free-particle path and velocity variance",
   "prompt": "<p>A particle of mass <span class=\"fl-inline\">m&gt;0</span> moves freely in one dimension from <span class=\"fl-inline\">x(t_1)=x_1</span> to <span class=\"fl-inline\">x(t_2)=x_2</span> over <span class=\"fl-inline\">T=t_2-t_1&gt;0</span>.</p><p><b>(a) (3 points)</b> Write its action and derive the Euler–Lagrange equation.</p><p><b>(b) (3 points)</b> Solve the fixed-endpoint problem.</p><p><b>(c) (3 points)</b> Let <span class=\"fl-inline\">v=\\bar v+u(t)</span>. Show that the stationary path globally minimizes the action among paths of finite kinetic action.</p><p><b>(d) (3 points)</b> Explain the difference between constant speed and the required constant signed velocity.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-04",
   "page": 18,
   "title": "Uniform gravity with fixed endpoints",
   "prompt": "<p>A particle of mass <span class=\"fl-inline\">m</span> moves vertically in a uniform gravitational field of magnitude <span class=\"fl-inline\">g</span>. Take <span class=\"fl-inline\">y</span> positive upward.</p><p><b>(a) (3 points)</b> Write the Lagrangian and derive the equation of motion.</p><p><b>(b) (3 points)</b> Find the stationary path with <span class=\"fl-inline\">y(0)=y(T)=0</span>.</p><p><b>(c) (3 points)</b> Determine its peak time and height.</p><p><b>(d) (3 points)</b> Explain how kinetic and potential energy compete in the action. Use a fixed-endpoint variation to check the stationary balance.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-05",
   "page": 18,
   "title": "Harmonic-oscillator boundary values",
   "prompt": "<p>Let <span class=\"fl-inline\">L=m\\dot x^2/2-kx^2/2</span> with <span class=\"fl-inline\">m,k&gt;0</span>. Impose <span class=\"fl-inline\">x(0)=x_0</span> and <span class=\"fl-inline\">x(T)=x_T</span> for <span class=\"fl-inline\">T&gt;0</span>.</p><p><b>(a) (3 points)</b> Derive the harmonic-oscillator equation.</p><p><b>(b) (3 points)</b> Write the general stationary path and define its angular frequency.</p><p><b>(c) (3 points)</b> Solve for both coefficients when <span class=\"fl-inline\">\\sin(\\omega T)\\ne0</span>.</p><p><b>(d) (3 points)</b> Determine which endpoint pairs are compatible when <span class=\"fl-inline\">\\sin(\\omega T)=0</span> and state how many stationary paths each admits.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-06",
   "page": 18,
   "title": "Second variation and oscillator classification",
   "prompt": "<p>Consider a stationary oscillator path <span class=\"fl-inline\">x(t)</span> on <span class=\"fl-inline\">[0,T]</span> for <span class=\"fl-inline\">L=m\\dot x^2/2-kx^2/2</span>. Use variations <span class=\"fl-inline\">x+\\epsilon\\eta</span> with <span class=\"fl-inline\">\\eta(0)=\\eta(T)=0</span>.</p><p><b>(a) (3 points)</b> Derive the exact quadratic action change and state your second-variation convention.</p><p><b>(b) (3 points)</b> Evaluate it for <span class=\"fl-inline\">\\eta=A\\sin(\\pi t/T)</span> with <span class=\"fl-inline\">A\\ne0</span>.</p><p><b>(c) (3 points)</b> Determine the duration at which this direction becomes a zero mode. Classify the stationary path using the higher sine modes as needed.</p><p><b>(d) (3 points)</b> Explain why a negative direction remains compatible with the oscillator equation of motion.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-07",
   "page": 18,
   "title": "Free endpoints and natural boundary data",
   "prompt": "<p>The action is <span class=\"fl-inline\">S=\\int_{t_1}^{t_2}L(q,\\dot q,t)\\,dt</span> with both times fixed and the initial position specified. The final position can vary freely.</p><p><b>(a) (3 points)</b> Derive the first variation and retain the endpoint terms.</p><p><b>(b) (3 points)</b> Find the natural final boundary condition in the absence of an endpoint cost.</p><p><b>(c) (3 points)</b> Compare it with the condition when the final position is prescribed.</p><p><b>(d) (3 points)</b> Add <span class=\"fl-inline\">dF(q,t)/dt</span> to <span class=\"fl-inline\">L</span>. Determine how the free-endpoint condition changes and illustrate it for a free particle.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-08",
   "page": 18,
   "title": "Free motion in polar coordinates",
   "prompt": "<p>A free particle of mass <span class=\"fl-inline\">m</span> moves in a plane. Use polar coordinates with <span class=\"fl-inline\">r&gt;0</span>.</p><p><b>(a) (3 points)</b> Derive the Lagrangian from the velocity in the rotating basis.</p><p><b>(b) (3 points)</b> Vary <span class=\"fl-inline\">r</span> to obtain the radial equation.</p><p><b>(c) (3 points)</b> Vary <span class=\"fl-inline\">\\theta</span> and identify the conserved quantity.</p><p><b>(d) (3 points)</b> Show explicitly that both equations describe straight-line inertial motion.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-09",
   "page": 19,
   "title": "Central force and cyclic symmetry",
   "prompt": "<p>A particle in a plane has <span class=\"fl-inline\">L=m(\\dot r^2+r^2\\dot\\theta^2)/2-V(r)</span> for <span class=\"fl-inline\">r&gt;0</span>.</p><p><b>(a) (3 points)</b> Derive the radial and angular equations of motion.</p><p><b>(b) (3 points)</b> Show that the angular equation implies equal areas in equal times.</p><p><b>(c) (3 points)</b> Construct the one-dimensional effective radial energy and check its force law.</p><p><b>(d) (3 points)</b> Identify the symmetry responsible for the angular conservation law.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-10",
   "page": 19,
   "title": "Two interacting particles",
   "prompt": "<p>Two point masses <span class=\"fl-inline\">m_1,m_2</span> move freely in three dimensions apart from an interaction <span class=\"fl-inline\">V(|\\mathbf r_1-\\mathbf r_2|)</span>.</p><p><b>(a) (3 points)</b> Write their joint Lagrangian.</p><p><b>(b) (3 points)</b> Vary each particle’s coordinates independently to obtain the equations of motion.</p><p><b>(c) (3 points)</b> Show that the internal forces are equal and opposite.</p><p><b>(d) (3 points)</b> Give the dimension of configuration space and determine the motion of the center of mass.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-11",
   "page": 19,
   "title": "Equivalent Lagrangians",
   "prompt": "<p>Let <span class=\"fl-inline\">L'=L+dF(q,t)/dt</span>, where <span class=\"fl-inline\">F</span> is smooth and has units of action.</p><p><b>(a) (3 points)</b> Integrate to relate the two actions.</p><p><b>(b) (3 points)</b> Show that fixed endpoint variations lead to the same interior equations.</p><p><b>(c) (3 points)</b> Calculate the change in canonical momentum.</p><p><b>(d) (3 points)</b> Give a concrete example in which the two descriptions predict the same path but have different action values and canonical momenta.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-12",
   "page": 19,
   "title": "Electromagnetic gauge equivalence",
   "prompt": "<p>A nonrelativistic particle of mass <span class=\"fl-inline\">m</span> and charge <span class=\"fl-inline\">q</span> moves in potentials <span class=\"fl-inline\">\\phi,\\mathbf A</span> in SI units.</p><p><b>(a) (3 points)</b> State the particle Lagrangian and identify the velocity-dependent interaction.</p><p><b>(b) (3 points)</b> Apply <span class=\"fl-inline\">\\mathbf A'=\\mathbf A+\\nabla\\chi</span> and <span class=\"fl-inline\">\\phi'=\\phi-\\partial_t\\chi</span> to obtain <span class=\"fl-inline\">L'-L</span>.</p><p><b>(c) (3 points)</b> Explain why the equation for a path between fixed spacetime endpoints is unchanged.</p><p><b>(d) (3 points)</b> Find the canonical momentum shift and verify that the kinetic momentum and both physical fields are unchanged.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-13",
   "page": 19,
   "title": "Lorentz force from a particle action",
   "prompt": "<p>Use the nonrelativistic SI Lagrangian <span class=\"fl-inline\">L=mv^2/2+q\\mathbf v\\cdot\\mathbf A(\\mathbf x,t)-q\\phi(\\mathbf x,t)</span>. Sum over repeated Cartesian indices.</p><p><b>(a) (3 points)</b> Calculate <span class=\"fl-inline\">\\partial L/\\partial v_i</span> and its total derivative along the path.</p><p><b>(b) (3 points)</b> Calculate <span class=\"fl-inline\">\\partial L/\\partial x_i</span> at fixed velocity.</p><p><b>(c) (3 points)</b> Combine the Euler–Lagrange terms into the electric and magnetic fields, showing the cross-product identity.</p><p><b>(d) (3 points)</b> Explain why an ordinary position-only potential cannot reproduce a general magnetic force.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-14",
   "page": 20,
   "title": "Relativistic action and its limit",
   "prompt": "<p>For a point particle of mass <span class=\"fl-inline\">m</span> with speed <span class=\"fl-inline\">v&lt;c</span>, take <span class=\"fl-inline\">S_0=-mc^2\\int d\\tau</span> in terms of proper time.</p><p><b>(a) (3 points)</b> Write the free Lagrangian in laboratory time and derive its momentum.</p><p><b>(b) (3 points)</b> Add the electromagnetic interaction with the chapter’s SI sign convention.</p><p><b>(c) (3 points)</b> Expand the free Lagrangian for <span class=\"fl-inline\">v\\ll c</span> through the quadratic term.</p><p><b>(d) (3 points)</b> Derive the free relativistic energy and explain why it differs from the Lagrangian.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-15",
   "page": 20,
   "title": "Global law, local law, and quantum phase",
   "prompt": "<p>Consider a classical path with an additive action <span class=\"fl-inline\">S=\\int L(q,\\dot q,t)\\,dt</span>.</p><p><b>(a) (3 points)</b> Show why stationarity on the full path implies stationarity on any interior segment with fixed segment endpoints.</p><p><b>(b) (3 points)</b> Explain how a local equation follows and how initial data enter the classical description.</p><p><b>(c) (3 points)</b> State the phase assigned to a path in the quantum amplitude and check the role and units of <span class=\"fl-inline\">\\hbar</span>.</p><p><b>(d) (3 points)</b> Use a small variation to explain stationary-phase reinforcement without discarding the contributions of other paths.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-16",
   "page": 20,
   "title": "Electrostatic field variation",
   "prompt": "<p>In a region <span class=\"fl-inline\">V</span> of vacuum the volume charge density <span class=\"fl-inline\">\\rho</span> is specified and the boundary potential is fixed.</p><p><b>(a) (3 points)</b> Write a functional whose stationary point gives electrostatics.</p><p><b>(b) (3 points)</b> Set <span class=\"fl-inline\">\\phi_\\epsilon=\\phi+\\epsilon f</span> and calculate the first variation before integrating by parts.</p><p><b>(c) (3 points)</b> Use the divergence theorem and boundary data to derive Poisson’s equation.</p><p><b>(d) (3 points)</b> Explain how the calculation generalizes the particle Euler–Lagrange derivation.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-17",
   "page": 20,
   "title": "Field boundary terms and conductor surfaces",
   "prompt": "<p>In an electrostatic field region <span class=\"fl-inline\">V</span> let <span class=\"fl-inline\">\\mathbf n</span> point outward from the region and write <span class=\"fl-inline\">f=\\delta\\phi</span>.</p><p><b>(a) (3 points)</b> Find the surface term produced by varying the gradient energy.</p><p><b>(b) (3 points)</b> Explain why it vanishes on a conductor held at a specified potential.</p><p><b>(c) (3 points)</b> Determine the natural condition on a boundary where the potential is free to vary point by point. Explain how a surface term in the functional would change it.</p><p><b>(d) (3 points)</b> Explain why specifying the boundary data is part of defining the variational problem.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-18",
   "page": 20,
   "title": "Ritz approximation for a field",
   "prompt": "<p>In a fixed-potential electrostatic problem use <span class=\"fl-inline\">\\phi_{\\rm trial}=\\phi_0+a f</span>. The base field <span class=\"fl-inline\">\\phi_0</span> meets the prescribed boundary data and <span class=\"fl-inline\">f</span> vanishes there.</p><p><b>(a) (3 points)</b> Express stationarity in the single test direction <span class=\"fl-inline\">f</span>.</p><p><b>(b) (3 points)</b> If <span class=\"fl-inline\">U(a)=U_0+ca+da^2</span> with <span class=\"fl-inline\">d&gt;0</span>, find the optimal <span class=\"fl-inline\">a</span> and the minimum value.</p><p><b>(c) (3 points)</b> Explain why adding admissible basis functions cannot worsen the best minimum.</p><p><b>(d) (3 points)</b> State when the upper-bound interpretation fails and what quantity is bounded.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-19",
   "page": 21,
   "title": "Ohmic dissipation principle",
   "prompt": "<p>A straight conductor of length <span class=\"fl-inline\">\\ell</span> and constant cross-sectional area <span class=\"fl-inline\">A</span> has uniform scalar conductivity <span class=\"fl-inline\">\\sigma&gt;0</span>. The total steady current <span class=\"fl-inline\">I</span> is fixed.</p><p><b>(a) (3 points)</b> Express the Joule power in terms of current density.</p><p><b>(b) (3 points)</b> Prove that a uniform distribution minimizes power among longitudinal current densities satisfying the same constraint.</p><p><b>(c) (3 points)</b> State three assumptions needed for the comparison.</p><p><b>(d) (3 points)</b> Explain how this result differs from stationarity of mechanical action.</p>",
   "section": "2"
  },
  {
   "id": "FRQ-20",
   "page": 21,
   "title": "Chapter capstone and the added note",
   "prompt": "<p>Compare the lecture’s stationary-action principle with the added note on transport.</p><p><b>(a) (3 points)</b> Give five questions to ask when assessing a claimed variational principle.</p><p><b>(b) (3 points)</b> Classify the free particle, the long-interval harmonic oscillator, the fixed-potential electrostatic problem and a steady Ohmic conductor. Give a mathematical reason for each classification.</p><p><b>(c) (3 points)</b> Explain the scientific status of the proposed extension to quantum transport in the note.</p><p><b>(d) (3 points)</b> Use one example from the chapter to show how a historical motivation can be turned into a testable calculation.</p>",
   "section": "2"
  }
 ]
});
