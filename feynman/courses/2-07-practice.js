Feynman.add('2-07', 'practice', {
 "questions": [
  {
   "id": "MCQ-01",
   "page": 6,
   "prompt": "<p>Inside a charge-free region of vacuum, which spatial equation must the electrostatic potential satisfy?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\nabla^2\\phi=-\\phi/\\epsilon_0</span>",
    "<span class=\"fl-inline\">\\partial_t\\phi=0</span> alone",
    "<span class=\"fl-inline\">\\nabla\\phi=\\mathbf0</span>",
    "<span class=\"fl-inline\">\\nabla^2\\phi=0</span>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-02",
   "page": 6,
   "prompt": "<p>Why is Laplace's equation alone insufficient to determine the field around conductors?</p>",
   "choices": [
    "A magnetic field must first be calculated.",
    "The electric field is always zero outside a conductor.",
    "Laplace's equation applies only to spherical conductors.",
    "Boundary data are needed to select one harmonic solution."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-03",
   "page": 6,
   "prompt": "<p>At an interior node of a uniform square relaxation mesh, the four neighbors are <i>8</i>, <i>4</i>, <i>0</i>, and <i>0</i> volts. What is the harmonic update?</p>",
   "choices": [
    "<i>2 V</i>",
    "<i>4 V</i>",
    "<i>12 V</i>",
    "<i>3 V</i>"
   ],
   "section": "1"
  },
  {
   "id": "MCQ-04",
   "page": 6,
   "prompt": "<p>Which observation best validates a numerical electrostatic boundary solution?</p>",
   "choices": [
    "The largest field occurs at the center of every domain.",
    "The residual is small, the boundary values are satisfied and the fields converge under mesh refinement.",
    "The contour colors look smooth.",
    "All computed potentials are positive."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-05",
   "page": 7,
   "prompt": "<p>For an analytic function <span class=\"fl-inline\">F(x+iy)=U(x,y)+iV(x,y)</span>, which pair gives the Cauchy–Riemann equations?</p>",
   "choices": [
    "<span class=\"fl-inline\">U_x=V_y</span> and <span class=\"fl-inline\">U_y=-V_x</span>",
    "<span class=\"fl-inline\">U_x=-U_y</span> and <span class=\"fl-inline\">V_x=-V_y</span>",
    "<span class=\"fl-inline\">U=V</span> everywhere",
    "<span class=\"fl-inline\">U_x=V_x</span> and <span class=\"fl-inline\">U_y=V_y</span>"
   ],
   "section": "2"
  },
  {
   "id": "MCQ-06",
   "page": 7,
   "prompt": "<p>With <span class=\"fl-inline\">\\zeta=x+iy</span>, what is the real part of <span class=\"fl-inline\">F(\\zeta)=\\zeta^2</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">x-y</span>",
    "<span class=\"fl-inline\">x^2-y^2</span>",
    "<span class=\"fl-inline\">2xy</span>",
    "<span class=\"fl-inline\">x^2+y^2</span>"
   ],
   "section": "2"
  },
  {
   "id": "MCQ-07",
   "page": 7,
   "prompt": "<p>At a point where both gradients are nonzero, how do the level curves of the real and imaginary parts of an analytic function meet?</p>",
   "choices": [
    "Zero degrees.",
    "Forty-five degrees.",
    "A right angle.",
    "An angle determined only by units."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-08",
   "page": 7,
   "prompt": "<p>For <span class=\"fl-inline\">\\phi=K(x^2-y^2)</span> with constant <span class=\"fl-inline\">K</span>, which electric field is correct?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\mathbf E=-2Kx\\hat{\\mathbf x}+2Ky\\hat{\\mathbf y}</span>",
    "<span class=\"fl-inline\">\\mathbf E=2Kx\\hat{\\mathbf x}-2Ky\\hat{\\mathbf y}</span>",
    "<span class=\"fl-inline\">\\mathbf E=K(x^2-y^2)\\hat{\\mathbf x}</span>",
    "<span class=\"fl-inline\">\\mathbf E=-2Kx\\hat{\\mathbf x}-2Ky\\hat{\\mathbf y}</span>"
   ],
   "section": "2"
  },
  {
   "id": "MCQ-09",
   "page": 7,
   "prompt": "<p>Near the center of a static two-dimensional quadrupole in charge-free space, how does the force act on a particle of fixed nonzero charge?</p>",
   "choices": [
    "Stable focusing along both transverse axes.",
    "Focusing along one transverse axis and defocusing along the other.",
    "A spatially uniform force only.",
    "No force anywhere because the potential is harmonic."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-10",
   "page": 8,
   "prompt": "<p>Near an ideal edge described locally by a complex potential proportional to <span class=\"fl-inline\">\\zeta^{1/2}</span>, how does the field magnitude scale with <span class=\"fl-inline\">r=|\\zeta|</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">r^{-1/2}</span>",
    "<span class=\"fl-inline\">r^{1/2}</span>",
    "<span class=\"fl-inline\">r</span>",
    "It is independent of radius."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-11",
   "page": 8,
   "prompt": "<p>What is the principal limitation of complex-potential methods discussed here?</p>",
   "choices": [
    "They work only when the field is zero.",
    "They violate superposition.",
    "They cannot represent any conductor boundary.",
    "They directly exploit analyticity only for effectively two-dimensional problems."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-12",
   "page": 8,
   "prompt": "<p>In a uniform electron population a one-dimensional displacement <span class=\"fl-inline\">s(x)</span> is constant. What first-order change occurs in the bulk number density?</p>",
   "choices": [
    "The density becomes zero.",
    "No bulk density change.",
    "The density change is proportional to <i>s</i> itself.",
    "The electron density doubles."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-13",
   "page": 8,
   "prompt": "<p>For a small positive displacement gradient <span class=\"fl-inline\">\\partial_x s&gt;0</span> in an initially uniform plasma, what happens to the electron number density?</p>",
   "choices": [
    "It increases above <span class=\"fl-inline\">n_0</span>.",
    "It becomes negative.",
    "It remains exactly <span class=\"fl-inline\">n_0</span> for every gradient.",
    "It decreases below <span class=\"fl-inline\">n_0</span>."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-14",
   "page": 8,
   "prompt": "<p>For cold electrons of equilibrium density <span class=\"fl-inline\">n_0</span> moving against a fixed positive background, which expression gives the ideal electron plasma angular frequency in SI?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\omega_p=\\sqrt{\\epsilon_0m_e/(n_0e^2)}</span>",
    "<span class=\"fl-inline\">\\omega_p=\\sqrt{n_0e/\\epsilon_0}</span>",
    "<span class=\"fl-inline\">\\omega_p=n_0e/(\\epsilon_0m_e)</span>",
    "<span class=\"fl-inline\">\\omega_p=\\sqrt{n_0e^2/(\\epsilon_0m_e)}</span>"
   ],
   "section": "3"
  },
  {
   "id": "MCQ-15",
   "page": 9,
   "prompt": "<p>The electron density increases by a factor of 16 with other plasma parameters fixed. How does <span class=\"fl-inline\">\\omega_p</span> change?</p>",
   "choices": [
    "It becomes four times as large.",
    "It becomes one-fourth as large.",
    "It does not change.",
    "It becomes sixteen times as large."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-16",
   "page": 9,
   "prompt": "<p>Which approximation justifies <span class=\"fl-inline\">n\\simeq n_0(1-\\partial_x s)</span> for an initially uniform electron population?</p>",
   "choices": [
    "<span class=\"fl-inline\">|\\partial_x s|\\ll1</span>",
    "<span class=\"fl-inline\">n_0=0</span>",
    "<span class=\"fl-inline\">\\partial_x s=1</span> exactly",
    "<span class=\"fl-inline\">s=0</span> everywhere"
   ],
   "section": "3"
  },
  {
   "id": "MCQ-17",
   "page": 9,
   "prompt": "<p>In the cold-plasma oscillator model, why are positive ions treated as fixed?</p>",
   "choices": [
    "Their much larger mass makes their response slow on the electron timescale.",
    "Electrons have greater mass.",
    "Positive ions have no electric charge.",
    "Gauss's law forbids ion motion."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-18",
   "page": 9,
   "prompt": "<p>Which statement best describes a plasmon in the chapter's context?</p>",
   "choices": [
    "It is a single stationary proton.",
    "It is the Debye screening length.",
    "It is a quantum of a collective electron-density oscillation.",
    "It is a static equipotential curve."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-19",
   "page": 9,
   "prompt": "<p>Where <span class=\"fl-inline\">\\phi&gt;0</span> relative to the neutral bulk, which ion population is enhanced at equilibrium in a dilute symmetric monovalent electrolyte?</p>",
   "choices": [
    "Both densities by the same factor.",
    "The positive-ion density.",
    "The negative-ion density.",
    "Neither density can change at equilibrium."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-20",
   "page": 10,
   "prompt": "<p>What dimensionless quantity must be small for linear Debye screening of singly charged ions?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\lambda_D/T</span>",
    "<span class=\"fl-inline\">|e\\phi|/(k_BT)</span>",
    "<span class=\"fl-inline\">m_e/(k_BT)</span>",
    "<span class=\"fl-inline\">n_0e</span>"
   ],
   "section": "4"
  },
  {
   "id": "MCQ-21",
   "page": 10,
   "prompt": "<p>At fixed temperature and permittivity, how does the Debye length scale with the bulk density <span class=\"fl-inline\">n_0</span> of each ion species in a dilute symmetric monovalent electrolyte?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\lambda_D\\propto n_0^{1/2}</span>",
    "<span class=\"fl-inline\">\\lambda_D\\propto n_0^{-1/2}</span>",
    "<span class=\"fl-inline\">\\lambda_D\\propto n_0</span>",
    "It is independent of density."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-22",
   "page": 10,
   "prompt": "<p>At fixed ion density and permittivity, what happens to the ideal Debye length as the absolute temperature <span class=\"fl-inline\">T</span> increases?</p>",
   "choices": [
    "It becomes imaginary.",
    "It decreases as <span class=\"fl-inline\">1/T</span>.",
    "It increases as <span class=\"fl-inline\">\\sqrt T</span>.",
    "It remains fixed."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-23",
   "page": 10,
   "prompt": "<p>For <span class=\"fl-inline\">\\phi(x)=\\phi_0e^{-x/\\lambda_D}</span>, what fraction of the surface potential remains at <span class=\"fl-inline\">x=\\lambda_D</span>?</p>",
   "choices": [
    "Exactly zero.",
    "<span class=\"fl-inline\">e^{-1}</span>",
    "<span class=\"fl-inline\">1/2</span>",
    "<span class=\"fl-inline\">e</span>"
   ],
   "section": "4"
  },
  {
   "id": "MCQ-24",
   "page": 10,
   "prompt": "<p>For a planar surface with zero field on the solid side, use the lesson's simplified linear electrolyte model with <span class=\"fl-inline\">\\epsilon=\\epsilon_0</span>. Which expression gives the potential relative to the distant bulk?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\phi_0=\\sigma\\epsilon_0\\lambda_D</span>",
    "<span class=\"fl-inline\">\\phi_0=\\sigma\\lambda_D/\\epsilon_0</span>",
    "<span class=\"fl-inline\">\\phi_0=\\epsilon_0\\sigma/\\lambda_D</span>",
    "<span class=\"fl-inline\">\\phi_0=\\sigma/(\\epsilon_0\\lambda_D)</span>"
   ],
   "section": "4"
  },
  {
   "id": "MCQ-25",
   "page": 11,
   "prompt": "<p>Why can added salt promote colloid aggregation in the screening model?</p>",
   "choices": [
    "It shortens the range of electrostatic repulsion, allowing closer encounters.",
    "It lengthens the screening distance by increasing the number of charge carriers.",
    "Screening requires the surface charge on every particle to disappear.",
    "It strengthens repulsion at all separations by increasing the ionic concentration."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-26",
   "page": 11,
   "prompt": "<p>Which nonzero solution of <span class=\"fl-inline\">d^2\\phi/dx^2=\\phi/\\lambda_D^2</span> on <span class=\"fl-inline\">x&gt;0</span> vanishes at infinity, with <span class=\"fl-inline\">\\lambda_D&gt;0</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">A\\cos(x/\\lambda_D)</span>",
    "<span class=\"fl-inline\">A e^{x/\\lambda_D}</span>",
    "<span class=\"fl-inline\">Ax^2</span>",
    "<span class=\"fl-inline\">A e^{-x/\\lambda_D}</span>"
   ],
   "section": "4"
  },
  {
   "id": "MCQ-27",
   "page": 11,
   "prompt": "<p>A periodic grid of wires has spacing <span class=\"fl-inline\">a</span>. What is the vertical e-folding length of the first nonuniform potential harmonic in the charge-free half-space?</p>",
   "choices": [
    "<span class=\"fl-inline\">1/a</span>",
    "<span class=\"fl-inline\">2\\pi a</span>",
    "<span class=\"fl-inline\">a/(2\\pi)</span>",
    "<span class=\"fl-inline\">a\\pi/2</span>"
   ],
   "section": "5"
  },
  {
   "id": "MCQ-28",
   "page": 11,
   "prompt": "<p>Above a periodic grid, which spatial mode can supply a nonzero uniform electric field far from the wires?</p>",
   "choices": [
    "Every nonzero harmonic with equal amplitude.",
    "No component can survive.",
    "The zero spatial harmonic.",
    "Only the highest harmonic."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-29",
   "page": 11,
   "prompt": "<p>Above a periodic grid, how does the third harmonic decay compared with the first?</p>",
   "choices": [
    "Its vertical decay constant is three times as large.",
    "It grows with height.",
    "It decays three times more slowly.",
    "It has exactly the same decay."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-30",
   "page": 12,
   "prompt": "<p>For a grid of spacing <span class=\"fl-inline\">a</span>, a nonzero first harmonic is measured at <span class=\"fl-inline\">z</span> and <span class=\"fl-inline\">z+\\Delta z</span> above the grid with <span class=\"fl-inline\">\\Delta z&gt;0</span>. What is the magnitude at <span class=\"fl-inline\">z+\\Delta z</span> divided by that at <span class=\"fl-inline\">z</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">e^{2\\pi\\Delta z/a}</span>",
    "<span class=\"fl-inline\">e^{-2\\pi\\Delta z/a}</span>",
    "<span class=\"fl-inline\">2\\pi\\Delta z/a</span>",
    "<span class=\"fl-inline\">a/(2\\pi\\Delta z)</span>"
   ],
   "section": "5"
  },
  {
   "id": "MCQ-31",
   "page": 12,
   "prompt": "<p>Which quantity is a temporal angular frequency, given grid spacing <span class=\"fl-inline\">a</span> and Debye length <span class=\"fl-inline\">\\lambda_D</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">1/\\lambda_D</span>",
    "<span class=\"fl-inline\">\\omega_p</span>",
    "<span class=\"fl-inline\">2\\pi/a</span>",
    "<span class=\"fl-inline\">2\\pi n/a</span>"
   ],
   "section": "3"
  },
  {
   "id": "MCQ-32",
   "page": 12,
   "prompt": "<p>For positive <span class=\"fl-inline\">\\omega_p,\\lambda_D,a</span> and integer <span class=\"fl-inline\">n&gt;0</span>, which equation describes an oscillation in its indicated variable?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\nabla^2\\phi=0</span> with <span class=\"fl-inline\">\\phi</span> constant",
    "<span class=\"fl-inline\">d^2s/dt^2=-\\omega_p^2s</span>",
    "<span class=\"fl-inline\">d^2\\phi/dx^2=\\phi/\\lambda_D^2</span>",
    "<span class=\"fl-inline\">d^2F_n/dz^2=(2\\pi n/a)^2F_n</span>"
   ],
   "section": "3"
  },
  {
   "id": "MCQ-33",
   "page": 12,
   "prompt": "<p>A plasma has <span class=\"fl-inline\">\\omega_p=6.28\\times10^8\\,\\mathrm{rad/s}</span>. What is its ordinary frequency to three significant figures?</p>",
   "choices": [
    "<span class=\"fl-inline\">9.99\\times10^7\\,\\mathrm{Hz}</span>",
    "<span class=\"fl-inline\">1.59\\times10^{-9}\\,\\mathrm{Hz}</span>",
    "<span class=\"fl-inline\">3.94\\times10^9\\,\\mathrm{Hz}</span>",
    "<span class=\"fl-inline\">6.28\\times10^8\\,\\mathrm{Hz}</span>"
   ],
   "section": "3"
  },
  {
   "id": "MCQ-34",
   "page": 12,
   "prompt": "<p>In planar linear screening with <span class=\"fl-inline\">\\lambda_D=5.0\\,\\mathrm{nm}</span>, at what distance does the potential fall to <span class=\"fl-inline\">e^{-3}</span> of its surface value?</p>",
   "choices": [
    "<span class=\"fl-inline\">15\\,\\mathrm{nm}</span>",
    "<span class=\"fl-inline\">1.67\\,\\mathrm{nm}</span>",
    "<span class=\"fl-inline\">25\\,\\mathrm{nm}</span>",
    "<span class=\"fl-inline\">5.0\\,\\mathrm{nm}</span>"
   ],
   "section": "4"
  },
  {
   "id": "MCQ-35",
   "page": 13,
   "prompt": "<p>At fixed ion concentration and permittivity, the absolute temperature is quadrupled. What happens to <span class=\"fl-inline\">\\lambda_D</span> in the ideal screening model?</p>",
   "choices": [
    "It becomes one-fourth as large.",
    "It halves.",
    "It quadruples.",
    "It doubles."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-36",
   "page": 13,
   "prompt": "<p>A grid's spacing is halved at fixed positive height and nonzero harmonic index. How does the magnitude of the attenuation exponent change?</p>",
   "choices": [
    "It becomes zero.",
    "It is unchanged.",
    "It doubles in magnitude.",
    "It halves."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-37",
   "page": 13,
   "prompt": "<p>Which condition is necessary and sufficient for a twice continuously differentiable potential to be harmonic in a two-dimensional region?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\partial_x^2\\phi+\\partial_y^2\\phi=0</span>",
    "<span class=\"fl-inline\">\\partial_x\\phi=\\partial_y\\phi=0</span>",
    "<span class=\"fl-inline\">\\phi&gt;0</span> everywhere",
    "<span class=\"fl-inline\">\\partial_x^2\\phi=\\partial_y^2\\phi</span>"
   ],
   "section": "2"
  },
  {
   "id": "MCQ-38",
   "page": 13,
   "prompt": "<p>Why does a field line meet an equipotential at a right angle at a point where the electrostatic field is nonzero?</p>",
   "choices": [
    "Gauss's law requires every line to be circular.",
    "The electric field is the negative gradient of the potential.",
    "Their potentials are both zero.",
    "They carry equal charge."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-39",
   "page": 14,
   "prompt": "<p>A candidate analytic function has a pole inside the claimed charge-free domain. What should be concluded?</p>",
   "choices": [
    "The electric field is automatically zero at the pole.",
    "The pole can be ignored because all complex functions are harmonic.",
    "The pole must be treated as a singular source or excluded point.",
    "The entire potential must be constant."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-40",
   "page": 14,
   "prompt": "<p>Why does a physical plate edge not produce a literally infinite measured field?</p>",
   "choices": [
    "Complex numbers cannot describe measurable quantities.",
    "Laplace's equation prohibits large fields.",
    "Finite curvature and material processes cut off the ideal mathematical singularity.",
    "All conductors have zero exterior field."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-41",
   "page": 14,
   "prompt": "<p>Choose zero potential in the neutral bulk of an electrolyte occupying <span class=\"fl-inline\">x&gt;0</span>. Which condition must the screened perturbation from a charged plane at <span class=\"fl-inline\">x=0</span> satisfy?</p>",
   "choices": [
    "<span class=\"fl-inline\">d\\phi/dx\\to\\infty</span>",
    "<span class=\"fl-inline\">\\phi\\to\\infty</span>",
    "<span class=\"fl-inline\">\\phi=\\phi_0\\ne0</span> everywhere",
    "<span class=\"fl-inline\">\\phi\\to0</span> as <span class=\"fl-inline\">x\\to\\infty</span>"
   ],
   "section": "4"
  },
  {
   "id": "MCQ-42",
   "page": 14,
   "prompt": "<p>In the symmetric electrolyte, why do constant terms cancel when Boltzmann factors are linearized?</p>",
   "choices": [
    "Equal bulk positive and negative densities are electrically neutral.",
    "Poisson's equation removes constants automatically.",
    "Both ions have zero charge.",
    "Temperature is set to zero."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-43",
   "page": 14,
   "prompt": "<p>Which expression belongs on the right of <span class=\"fl-inline\">d^2\\phi/dx^2</span> in the linear planar screening equation?</p>",
   "choices": [
    "Zero for every electrolyte.",
    "<span class=\"fl-inline\">+\\lambda_D^2\\phi</span>",
    "<span class=\"fl-inline\">-\\phi/\\lambda_D^2</span>",
    "<span class=\"fl-inline\">+\\phi/\\lambda_D^2</span>"
   ],
   "section": "4"
  },
  {
   "id": "MCQ-44",
   "page": 15,
   "prompt": "<p>Above a grid of spacing <span class=\"fl-inline\">a</span>, at what height does the first harmonic drop to about <span class=\"fl-inline\">0.00187</span> of its surface amplitude?</p>",
   "choices": [
    "Ten spacings.",
    "One e-folding length, <span class=\"fl-inline\">a/(2\\pi)</span>.",
    "One grid spacing, <span class=\"fl-inline\">a</span>.",
    "Half a spacing, <span class=\"fl-inline\">a/2</span>."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-45",
   "page": 15,
   "prompt": "<p>A harmonic potential is continuous up to the fixed boundary of a bounded, connected region. What follows from the maximum principle?</p>",
   "choices": [
    "The field must have the same direction everywhere.",
    "The potential must be zero everywhere.",
    "Every interior value lies between the minimum and maximum boundary values, inclusive.",
    "Every interior point equals the boundary average."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-46",
   "page": 15,
   "prompt": "<p>Why can a shallow electrolytic tank of uniform conductivity model a two-dimensional electrostatic problem in a charge-free region?</p>",
   "choices": [
    "The current density has the units of electric field.",
    "The liquid contains no mobile charges.",
    "Both potentials obey Laplace's equation with corresponding boundary data.",
    "The tank makes every three-dimensional boundary condition exact."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-47",
   "page": 15,
   "prompt": "<p>For a dimensionless complex coordinate <span class=\"fl-inline\">\\zeta</span> of magnitude <span class=\"fl-inline\">r</span>, what is the real part of <span class=\"fl-inline\">F(\\zeta)=\\ln\\zeta</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">r^2</span>",
    "<span class=\"fl-inline\">\\ln r</span>",
    "<span class=\"fl-inline\">1/r^2</span>",
    "A constant independent of radius."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-48",
   "page": 15,
   "prompt": "<p>A branch cut in a fractional-power complex potential is best understood as</p>",
   "choices": [
    "a region where all charges vanish automatically.",
    "a requirement that the conductor be spherical.",
    "proof that electric potential is physically random.",
    "a choice needed to make the phase single valued on the selected domain."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-49",
   "page": 16,
   "prompt": "<p>In the small-disturbance electron plasma model, what explains the independence of the predicted frequency from oscillation amplitude?</p>",
   "choices": [
    "The model requires infinite temperature.",
    "The electron charge vanishes.",
    "The model assumes arbitrarily large displacements.",
    "The restoring force is linear in displacement."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-50",
   "page": 16,
   "prompt": "<p>Which change lowers the electron plasma frequency?</p>",
   "choices": [
    "Increasing the effective carrier mass while holding density fixed.",
    "Replacing the carrier mass by a smaller mass.",
    "Increasing electron density.",
    "Increasing the charge magnitude."
   ],
   "section": "3"
  },
  {
   "id": "FRQ-01",
   "page": 16,
   "title": "Boundary-value logic",
   "prompt": "<p>A connected, charge-free vacuum region is bounded by ideal conductors held at specified potentials.</p><p><b>(a) (3 points)</b> State the field equation and all boundary data needed, including the case of an exterior domain.</p><p><b>(b) (3 points)</b> Explain why two solutions with the same data must coincide.</p><p><b>(c) (3 points)</b> Recover the electric field and surface charge, specifying your normal convention.</p><p><b>(d) (3 points)</b> Describe two independent checks of a numerical solution.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-02",
   "page": 16,
   "title": "Finite-difference relaxation",
   "prompt": "<p><b>(a) (3 points)</b> Derive the four-neighbor averaging rule from a centered finite-difference approximation to the two-dimensional Laplacian.</p><p><b>(b) (3 points)</b> Update a node whose neighbors are <i>12</i>, <i>8</i>, <i>4</i>, and <i>0</i> volts.</p><p><b>(c) (3 points)</b> Explain why repeated updates with fixed boundaries approach a harmonic solution.</p><p><b>(d) (3 points)</b> Design a convergence and mesh-refinement test.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-03",
   "page": 17,
   "title": "Cauchy-Riemann to Laplace",
   "prompt": "<p><b>(a) (3 points)</b> Write <i>F(ζ)=U+iV</i> and state the Cauchy-Riemann relations.</p><p><b>(b) (3 points)</b> Differentiate them to prove <i>U</i> satisfies the two-dimensional Laplace equation.</p><p><b>(c) (3 points)</b> Repeat the argument for <i>V</i>.</p><p><b>(d) (3 points)</b> Show that the level curves of <i>U</i> and <i>V</i> are orthogonal where gradients are nonzero.</p>",
   "section": "2"
  },
  {
   "id": "FRQ-04",
   "page": 17,
   "title": "Quadratic complex potential",
   "prompt": "<p>Let <span class=\"fl-inline\">F(\\zeta)=K\\zeta^2</span> for a nonzero real <span class=\"fl-inline\">K</span> and <span class=\"fl-inline\">\\zeta=x+iy</span>.</p><p><b>(a) (3 points)</b> Expand the real and imaginary parts.</p><p><b>(b) (3 points)</b> Use the real part as the potential to calculate <span class=\"fl-inline\">\\mathbf E</span>.</p><p><b>(c) (3 points)</b> Describe both families of equipotentials and field lines.</p><p><b>(d) (3 points)</b> Explain the focusing and defocusing action on a particle of charge <span class=\"fl-inline\">q</span>.</p>",
   "section": "2"
  },
  {
   "id": "FRQ-05",
   "page": 17,
   "title": "Fractional power and a conductor edge",
   "prompt": "<p>Near an ideal conducting edge take <span class=\"fl-inline\">F=C\\zeta^p</span>, with <span class=\"fl-inline\">C</span> real and nonzero and <span class=\"fl-inline\">p&gt;0</span>. Use its real part as the electrostatic potential.</p><p><b>(a) (3 points)</b> Write the complex power in polar form on one branch and identify both parts.</p><p><b>(b) (3 points)</b> Derive the radial scaling of the electric field magnitude.</p><p><b>(c) (3 points)</b> Specialize to <span class=\"fl-inline\">p=1/2</span> and explain the mathematical singularity.</p><p><b>(d) (3 points)</b> Name two physical effects that limit the divergence near a real edge.</p>",
   "section": "2"
  },
  {
   "id": "FRQ-06",
   "page": 17,
   "title": "Logarithmic and reciprocal complex fields",
   "prompt": "<p><b>(a) (3 points)</b> Write <i>lnζ</i> in polar form and interpret its two real curve families.</p><p><b>(b) (3 points)</b> Explain why it is associated with a line-source-like potential.</p><p><b>(c) (3 points)</b> Describe qualitatively what <i>1/ζ</i> represents in two dimensions.</p><p><b>(d) (3 points)</b> State the singularities and branch issues that must be included in the domain.</p>",
   "section": "2"
  },
  {
   "id": "FRQ-07",
   "page": 17,
   "title": "Density from a displacement map",
   "prompt": "<p><b>(a) (3 points)</b> Map an initial electron slice from width <i>dx</i> to its displaced width and conserve particle number.</p><p><b>(b) (3 points)</b> Linearize to obtain the perturbed number density.</p><p><b>(c) (3 points)</b> Combine the electron charge with the fixed positive background to obtain the net charge density.</p><p><b>(d) (3 points)</b> Explain why a rigid translation creates no bulk charge and list two assumptions.</p>",
   "section": "3"
  },
  {
   "id": "FRQ-08",
   "page": 18,
   "title": "Plasma-frequency derivation and scaling",
   "prompt": "<p><b>(a) (3 points)</b> Use Gauss's law to relate the one-dimensional disturbance field to displacement.</p><p><b>(b) (3 points)</b> Apply Newton's second law and derive the oscillator equation.</p><p><b>(c) (3 points)</b> Calculate how frequency and period change if density becomes nine times larger.</p><p><b>(d) (3 points)</b> List three physical effects absent from the elementary model.</p>",
   "section": "3"
  },
  {
   "id": "FRQ-09",
   "page": 18,
   "title": "Plasma cutoff and radio reasoning",
   "prompt": "<p><b>(a) (3 points)</b> Define the local electron plasma frequency and its density dependence.</p><p><b>(b) (3 points)</b> Explain qualitatively why a wave below an ideal plasma cutoff can be reflected rather than propagate deeply.</p><p><b>(c) (3 points)</b> A stratified ionosphere has increasing density with height. Describe a turning-point interpretation.</p><p><b>(d) (3 points)</b> State limitations of a single sharp cutoff prediction.</p>",
   "section": "3"
  },
  {
   "id": "FRQ-10",
   "page": 18,
   "title": "Collective excitation in a metal",
   "prompt": "<p><b>(a) (3 points)</b> Explain why conduction electrons in a metal can be viewed as a dense plasma for this model.</p><p><b>(b) (3 points)</b> Relate the classical natural frequency to a quantum excitation energy.</p><p><b>(c) (3 points)</b> Predict how the loss energy changes if effective carrier density is quadrupled.</p><p><b>(d) (3 points)</b> Distinguish a plasmon energy-loss signal from a single isolated atomic transition.</p>",
   "section": "3"
  },
  {
   "id": "FRQ-11",
   "page": 18,
   "title": "Poisson-Boltzmann construction",
   "prompt": "<p><b>(a) (3 points)</b> Write equilibrium densities for positive and negative monovalent ions in potential <i>φ</i>.</p><p><b>(b) (3 points)</b> Form the net charge density and combine it with Poisson's equation.</p><p><b>(c) (3 points)</b> Linearize for small electrostatic energy compared with thermal energy.</p><p><b>(d) (3 points)</b> Interpret the sign of the induced charge for positive potential.</p>",
   "section": "4"
  },
  {
   "id": "FRQ-12",
   "page": 18,
   "title": "Debye-length calculation and audit",
   "prompt": "<p><b>(a) (3 points)</b> Derive the Debye length from the coefficient in the linear screening equation.</p><p><b>(b) (3 points)</b> Show how it scales with temperature and density.</p><p><b>(c) (3 points)</b> At fixed temperature, find the length ratio when density increases by <i>100</i>.</p><p><b>(d) (3 points)</b> Give two reasons the ideal numerical prediction may fail in a concentrated real electrolyte.</p>",
   "section": "4"
  },
  {
   "id": "FRQ-13",
   "page": 19,
   "title": "Charged planar surface in an electrolyte",
   "prompt": "<p><b>(a) (3 points)</b> Select the bounded solution of the linear screening equation in the half-space.</p><p><b>(b) (3 points)</b> Use the field-potential relation and surface boundary condition to find <i>φ<sub>0</sub></i> in terms of <i>σ</i>.</p><p><b>(c) (3 points)</b> Calculate the potential ratio at <i>x=2λ<sub>D</sub></i>.</p><p><b>(d) (3 points)</b> Check the small-potential approximation at room temperature in terms of <i>eφ<sub>0</sub>/(k<sub>B</sub>T)</i>.</p>",
   "section": "4"
  },
  {
   "id": "FRQ-14",
   "page": 19,
   "title": "Colloid stability experiment",
   "prompt": "<p><b>(a) (3 points)</b> Explain the electrostatic reason like-charged colloids can remain separated.</p><p><b>(b) (3 points)</b> Predict the effect of increasing monovalent salt concentration by a factor of <i>36</i> at fixed temperature.</p><p><b>(c) (3 points)</b> Design measurements that test whether aggregation correlates with screening length.</p><p><b>(d) (3 points)</b> Identify confounding physics beyond the Debye model.</p>",
   "section": "4"
  },
  {
   "id": "FRQ-15",
   "page": 19,
   "title": "Grid-field separation of variables",
   "prompt": "<p><b>(a) (3 points)</b> Write a separated trial potential for harmonic <i>n</i> above wires of spacing <i>a</i>.</p><p><b>(b) (3 points)</b> Substitute it into Laplace's equation and obtain the equation for the height factor.</p><p><b>(c) (3 points)</b> Choose the bounded branch and give the characteristic decay length.</p><p><b>(d) (3 points)</b> Explain the role of the zero harmonic.</p>",
   "section": "5"
  },
  {
   "id": "FRQ-16",
   "page": 19,
   "title": "Numerical attenuation above a grid",
   "prompt": "<p><b>(a) (3 points)</b> A grid spacing is <i>6.0 mm</i>. Find the first harmonic's e-folding height.</p><p><b>(b) (3 points)</b> Find the fraction of that harmonic remaining at <i>z=6.0 mm</i>.</p><p><b>(c) (3 points)</b> Find the corresponding fraction for <i>n=2</i>.</p><p><b>(d) (3 points)</b> Explain why the distant field looks uniform even if the near-grid field is strongly corrugated.</p>",
   "section": "5"
  },
  {
   "id": "FRQ-17",
   "page": 19,
   "title": "Inferring a grid from measurements",
   "prompt": "<p><b>(a) (3 points)</b> A first-harmonic amplitude falls from <i>20.0 V</i> to <i>5.00 V</i> over <i>Δ z=1.00 mm</i>. Write the ratio equation.</p><p><b>(b) (3 points)</b> Solve for the grid spacing <i>a</i>.</p><p><b>(c) (3 points)</b> Predict the amplitude after one additional <i>1.00 mm</i> step if the same mode dominates.</p><p><b>(d) (3 points)</b> Explain why the inference becomes unstable when measured far from the grid.</p>",
   "section": "5"
  },
  {
   "id": "FRQ-18",
   "page": 20,
   "title": "Three characteristic equations",
   "prompt": "<p><b>(a) (3 points)</b> Write the ideal equations governing plasma displacement in time, Debye potential in space, and one grid harmonic in height.</p><p><b>(b) (3 points)</b> Classify each solution as oscillatory or exponential and justify from the sign.</p><p><b>(c) (3 points)</b> Identify the physical parameters that set each characteristic scale.</p><p><b>(d) (3 points)</b> State the linearization or idealization behind each model.</p>",
   "section": "5"
  },
  {
   "id": "FRQ-19",
   "page": 20,
   "title": "Model-failure diagnosis",
   "prompt": "<p><b>(a) (3 points)</b> A measured plasma resonance is broad and shifted. Give two model additions that could explain it.</p><p><b>(b) (3 points)</b> A high-potential electrolyte profile is not a single exponential. Diagnose the failed approximation.</p><p><b>(c) (3 points)</b> A finite wire grid disagrees with a two-dimensional Fourier prediction near its ends. Diagnose the geometry.</p><p><b>(d) (3 points)</b> Give a general procedure for deciding whether to repair an equation, boundary condition, or constitutive law.</p>",
   "section": "5"
  },
  {
   "id": "FRQ-20",
   "page": 20,
   "title": "Integrated electrostatic analyzer",
   "prompt": "<p><b>(a) (3 points)</b> Propose electrodes that create a local quadrupole potential and write its leading field.</p><p><b>(b) (3 points)</b> Suppose the device is behind a periodic shielding grid. Estimate how grid corrugation changes with distance.</p><p><b>(c) (3 points)</b> If operated in a dilute plasma, identify the drive-frequency condition that avoids strong ideal plasma reflection.</p><p><b>(d) (3 points)</b> Develop a validation plan separating boundary, plasma, and grid effects.</p>",
   "section": "5"
  }
 ]
});
