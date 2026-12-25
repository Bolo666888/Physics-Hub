Feynman.add('3-21', 'lessons', [
 {
  "id": "1",
  "title": "Schrödinger's equation in a magnetic field",
  "page": 4,
  "groups": [
   {
    "body": "<p>How does a magnetic vector potential enter quantum dynamics while preserving gauge-covariant predictions?</p>"
   },
   {
    "body": "<p>For signed charge q, a path segment contributes phase <i>exp[(iq/</i>ℏ<i>)∫</i> <b><i>A</i></b> <i>· d</i> <b><i>s</i></b> <i>]</i>. On a lattice it multiplies hopping amplitudes; the continuum limit replaces canonical momentum by <i>-i</i>ℏ ∇ <i>-q</i> <b><i>A</i></b>. Scalar potential contributes <i>qφ</i>. Coupled gauge changes of potentials and wavefunction phase leave fields and loop phases invariant.</p><span class=\"fl-display\">i\\hbar \\frac{\\partial \\psi }{\\partial t}=\\left[\\frac1{2m}(-i\\hbar \\nabla -q\\mathbf A)^2+q\\varphi \\right]\\psi ,\\quad\\psi '=e^{iq\\chi /\\hbar }\\psi ,\\quad\\mathbf A'=\\mathbf A+\\nabla \\chi ,\\quad\\varphi '=\\varphi -\\partial _t\\chi</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Compare neighboring amplitudes with and without a magnetic field. A link from <b><i>r</i></b> to <b><i>r</i></b> <i>+</i> <b><i>a</i></b> acquires the line-integral phase. Expanding links to second order yields the covariant derivative <i>D=</i> ∇ <i>-iq</i> <b><i>A</i></b> <i>/</i>ℏ and kinetic operator <i>(-i</i>ℏ ∇ <i>-q</i> <b><i>A</i></b> <i>)<sup>2</sup>/(2m)</i>. Expanding the square requires operator order because derivatives act on A as well as on <i>ψ</i>.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The local vector potential is gauge dependent, but relative phases accumulated around closed paths are gauge invariant and equal <i>qΦ/</i>ℏ. Magnetic fields influence interference even where the local field vanishes along a path. Effective lattice bands can replace m by an effective mass without changing the coupling principle.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Set A to zero, verify gauge covariance, and check that <i>q∫</i> <b><i>A</i></b> <i>· d</i> <b><i>s</i></b> <i>/</i>ℏ is dimensionless.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The nonrelativistic equation omits intrinsic magnetic moments; effective mass also assumes a suitable slowly varying band envelope.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A itself is not an absolute local observable. Gauge-invariant field strengths, closed-loop phases, and consistently transformed interference predictions are observable.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Minimal coupling governs magnetic interference, solids, superconductors, and flux-sensitive circuits.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-21T-05-18.webp\" alt=\"Vector Potential Path Phase · S D flux · path-dependent phase; loop difference measures enclosed flux · wavefunction phase and vector potential change with gauge, but their loop combination does not\"></button><figcaption>Link phases accumulate along paths and produce the covariant derivative in the continuum.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "2",
  "title": "The equation of continuity for probabilities",
  "page": 5,
  "groups": [
   {
    "body": "<p>How does the magnetic Schrödinger equation guarantee local probability conservation?</p>"
   },
   {
    "body": "<p>Probability density is <i>ρ=ψ<sup>*</sup>ψ</i>. Multiply Schrödinger's equation and its conjugate by opposite amplitudes, subtract, and reorganize as a divergence. Conserved current contains phase-gradient and vector-potential terms. Probability lost from a region equals outward boundary flux.</p><span class=\"fl-display\">\\frac{\\partial \\rho }{\\partial t}+\\nabla \\cdot \\mathbf j=0,\\quad\\mathbf j=\\frac\\hbar {2mi}(\\psi ^*\\nabla \\psi -\\psi \\nabla \\psi ^*)-\\frac qm\\mathbf A|\\psi |^2</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The scalar-potential terms cancel because they multiply density equally in the equation and conjugate. Covariant kinetic terms combine into <i>-</i> ∇ <i>·</i> <b><i>j</i></b>. Writing <i>ψ=√(ρ) e<sup>iθ</sup></i> gives <b><i>j</i></b> <i>=ρ(</i>ℏ ∇ <i>θ-q</i> <b><i>A</i></b> <i>)/m</i>. Both density and current are gauge invariant under the paired transformations.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Current is probability per area per time, not necessarily electric current; multiplying by signed q yields charge current for one species. A stationary density can support nonzero circulating current. Nodes with zero density cannot carry finite regular current through the simple velocity product.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Use the divergence theorem, verify current units and the A-zero limit, and confirm gauge-term cancellation.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Open-system sources or sinks modify continuity; spin can add magnetization current.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Zero time derivative of density does not imply zero current; a steady incompressible flow may have zero divergence while remaining nonzero.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Continuity connects amplitudes to detector flux, transport, superflow, and conservation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-21T-06-18.webp\" alt=\"Probability Current · surface probability flow J · the continuity equation says probability lost from a volume crosses its boundary as current\"></button><figcaption>Density change balances divergence of the gauge-invariant probability current.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "3",
  "title": "Two kinds of momentum",
  "page": 6,
  "groups": [
   {
    "body": "<p>Why must canonical momentum be distinguished from mechanical momentum in a magnetic field?</p>"
   },
   {
    "body": "<p>Canonical <b><i>p</i></b> <i>=-i</i>ℏ ∇ generates translations. Mechanical momentum <i>m</i> <b><i>v</i></b> <i>=</i> <b><i>p</i></b> <i>-q</i> <b><i>A</i></b> enters kinetic energy and current. Gauge transformation shifts canonical phase gradient and A together, leaving the mechanical combination invariant. Canonical components commute; mechanical components need not in a magnetic field.</p><span class=\"fl-display\">\\mathbf p_\\mathrm{can}=m\\mathbf v+q\\mathbf A,\\quad\\mathbf p_\\mathrm{mech}=m\\mathbf v=\\mathbf p_\\mathrm{can}-q\\mathbf A,\\quad\\mathbf v=\\frac{-i\\hbar \\nabla -q\\mathbf A}m</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The classical minimally coupled Lagrangian gives canonical momentum <i>∂ L/∂</i> <b><i>v</i></b> <i>=m</i> <b><i>v</i></b> <i>+q</i> <b><i>A</i></b>. Quantization turns canonical momentum into the derivative generator. The Hamiltonian then uses <i>(</i> <b><i>p</i></b> <i>-q</i> <b><i>A</i></b> <i>)<sup>2</sup>/(2m)</i>. If A changes suddenly, the continuous wavefunction and its phase gradient cannot jump instantly, so canonical momentum initially persists while mechanical velocity changes.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Momentum labels from spatial phase and momentum inferred from velocity are different gauge-related bookkeeping quantities. The kinetic, force, and current relations use mechanical momentum. A sudden vector-potential impulse illustrates why treating p as always equal to mv fails.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Set A to zero, check qA units and gauge covariance, and verify the mechanical commutator depends on B.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Relativity, spin, crystals, and many-body systems can modify the velocity relation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Canonical momentum is not automatically mass times velocity. Equality holds only in gauges and regions where the relevant vector potential vanishes.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The distinction controls magnetic forces, cyclotron motion, supercurrent, and gauge-invariant phase gradients.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-21T-07-23.webp\" alt=\"Canonical Mechanical Momentum · canonical p · phase gradient · minus q A · gauge correction · mechanical m v · physical motion · in a magnetic field canonical momentum and mass times velocity are different quantities\"></button><figcaption>Canonical phase momentum and mechanical velocity momentum separate in a vector potential.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "4",
  "title": "The meaning of the wave function",
  "page": 7,
  "groups": [
   {
    "body": "<p>What does a single-particle amplitude mean, and how can a macroscopic superconducting wavefunction be meaningful without becoming a classical charge smear?</p>"
   },
   {
    "body": "<p>For one particle, <i>|ψ(</i> <b><i>r</i></b> <i>)|<sup>2</sup>d<sup>3</sup>r</i> is localized-detection probability after identical preparation, not a fraction of charge continuously occupying each point. Many-particle physics normally needs all coordinates or fields. A complex order parameter can nevertheless summarize coherent pair density and phase.</p><span class=\"fl-display\">\\psi (\\mathbf r)=\\sqrt{\\rho (\\mathbf r)}e^{i\\theta (\\mathbf r)},\\quad\\mathbf j=\\rho \\mathbf v,\\quad m\\mathbf v=\\hbar \\nabla \\theta -q\\mathbf A</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The polar form separates measurable density from phase. For independent identically occupied bosonic constituents, a common orbital produces a macroscopic field-like amplitude, while fermionic electrons require pairing or a more complete antisymmetric description. In a superconductor, the relevant coherent objects carry pair charge and have an extended collective phase; the order parameter is not the literal wavefunction of one localized electron.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Born probability and macroscopic order are related but not interchangeable. A classical-looking complex field arises because many correlated pairs share phase coherence. Its phase gradient has measurable consequences through current and flux quantization, although absolute phase remains convention dependent.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Check density positivity, gauge-invariant momentum, and the distinct normalization conventions for one-particle and pair densities.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>One order parameter omits quasiparticles, fluctuations, strong-coupling details, and microscopic pair structure.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A superconducting wavefunction is neither a giant localized electron nor a classical distribution of fractional charges. It summarizes a coherent many-body order.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Amplitude and phase explain interference, supercurrent, vortices, and macroscopic quantum behavior.</p>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "5",
  "title": "Superconductivity",
  "page": 8,
  "groups": [
   {
    "body": "<p>How can paired electrons form a coherent current that persists without ordinary resistance?</p>"
   },
   {
    "body": "<p>Electrons near a filled Fermi sea can experience an effective attraction through lattice response and form extended Cooper pairs. The pair combines two fermions into a composite with integer total spin and charge <i>q<sub>pair</sub>=2q<sub>e</sub></i>, where <i>q<sub>e</sub>=-e</i>. Many overlapping pairs develop a shared phase. An energy gap suppresses low-energy scattering channels that would relax the supercurrent.</p><span class=\"fl-display\">q_\\mathrm{pair}=-2e,\\quad m_\\mathrm{pair}\\mathbf v=\\hbar \\nabla \\theta -q_\\mathrm{pair}\\mathbf A,\\quad\\mathbf J=q_\\mathrm{pair}\\rho _s\\mathbf v</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Pairing does not mean two tiny electrons orbit each other as a compact molecule; the pair size may exceed interparticle spacing and pairs overlap. Opposite momenta and correlated spins can create a bosonic collective degree of freedom. A state with a coherent phase gradient carries current. Resistance-free persistence depends on the gap and collective rigidity, not on an absence of all collisions.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Superconductivity is a phase-coherent many-body state. The pair charge fixes magnetic coupling and flux quantum. At nonzero temperature, only the superfluid density <i>ρ<sub>s</sub></i> contributes to the dissipationless component, while normal excitations may remain.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Track the sign of electron and pair charge, distinguish density from charge current, and use an energy argument for persistent flow. The zero-pair-density or above-critical-temperature limit removes supercurrent.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The chapter's effective description does not derive microscopic pairing strength for every material and does not cover all unconventional superconductors.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Cooper pairs are not isolated, nonoverlapping point bosons, and superconductivity does not require every electron in the material to join the condensate.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Pair coherence underlies persistent currents, energy gaps, critical fields, magnetic screening, flux quantization, and Josephson devices.</p>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "6",
  "title": "The Meissner effect",
  "page": 10,
  "groups": [
   {
    "body": "<p>Why does a superconductor expel magnetic field rather than merely behaving as a perfect classical conductor with frozen flux?</p>"
   },
   {
    "body": "<p>In a simply connected bulk region with uniform condensate phase, <i>m</i> <b><i>v</i></b> <i>=</i>ℏ ∇ <i>θ-q</i> <b><i>A</i></b> gives current proportional to <i>-</i> <b><i>A</i></b>. Combining the resulting London relation with Maxwell's equation yields exponential magnetic-field decay into the material. The Meissner state is an equilibrium response that excludes bulk field below critical conditions.</p><span class=\"fl-display\">\\nabla ^2\\mathbf B=\\lambda _L^{-2}\\mathbf B,\\quad\\mathbf B(x)=\\mathbf B(0)e^{-x/\\lambda _L},\\quad\\lambda _L^2=\\frac m{\\mu_0  \\rho _s q^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Taking curl removes the phase gradient in a vortex-free simply connected region: ∇ <i>×</i> <b><i>v</i></b> <i>=-(q/m)</i> <b><i>B</i></b>. With <b><i>J</i></b> <i>=ρ<sub>s</sub>q</i> <b><i>v</i></b>, this gives ∇ <i>×</i> <b><i>J</i></b> <i>=-ρ<sub>s</sub>q<sup>2</sup></i> <b><i>B</i></b> <i>/m</i>. Combining with ∇ <i>×</i> <b><i>B</i></b> <i>=μ<sub>0</sub></i> <b><i>J</i></b> and ∇ <i>·</i> <b><i>B</i></b> <i>=0</i> produces the penetration equation. The official chapter may use a symbol proportional to inverse penetration length; here <i>λ<sub>L</sub></i> is explicitly a length.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Surface supercurrents generate a field opposing the applied field, leaving only an exponentially thin penetration region. This differs from an ideal zero-resistance conductor, which could preserve the flux present when resistance vanished.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Confirm <i>λ<sub>L</sub></i> has length units, choose the decaying rather than growing solution, and verify field continuity at the surface. Larger superfluid density shortens penetration depth.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Strong fields, vortices in type-II materials, finite geometry, and nonlocal response complicate the simple one-dimensional London model.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Zero resistance alone does not logically imply field expulsion. The Meissner effect is a separate thermodynamic signature of the superconducting phase.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Magnetic levitation, shielding, penetration-depth measurements, critical-field studies, and superconducting resonators rely on Meissner screening.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-21T-11-15.webp\" alt=\"Meissner Penetration · field decays exponentially inside · surface supercurrents expel magnetic field over the London penetration depth\"></button><figcaption>Surface current produces exponential magnetic-field penetration over the London length.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "7",
  "title": "Flux quantization",
  "page": 11,
  "groups": [
   {
    "body": "<p>How do single-valued phase and multiply connected geometry quantize magnetic flux through a superconducting ring?</p>"
   },
   {
    "body": "<p>A superconducting order parameter must return to the same value after a closed loop, so its phase change is <i>2π n</i>. Integrating the gauge-invariant momentum relation around a loop relates phase winding, mechanical circulation, and magnetic flux. Deep in a thick ring where current and velocity vanish, the enclosed flux is an integer multiple of <i>h/|q<sub>pair</sub>|=h/(2e)</i>.</p><span class=\"fl-display\">\\oint(m\\mathbf v+q\\mathbf A)\\cdot  d\\mathbf l=nh,\\quad m\\oint\\mathbf v\\cdot  d\\mathbf l+q\\Phi=nh,\\quad\\Phi_0=\\frac h{2e}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>From <i>m</i> <b><i>v</i></b> <i>=</i>ℏ ∇ <i>θ-q</i> <b><i>A</i></b>, integrate around a closed material path. Single-valuedness supplies <i>∮</i> ∇ <i>θ· d</i> <b><i>l</i></b> <i>=2π n</i>, and Stokes' theorem gives <i>∮</i> <b><i>A</i></b> <i>· d</i> <b><i>l</i></b> <i>=Φ</i>. If the chosen contour lies where supercurrent is negligible, the circulation term vanishes and flux is quantized. Otherwise fluxoid, rather than bare flux, is the exactly quantized combination.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Topology permits nonzero winding because the loop cannot be contracted through the central hole without leaving the superconducting region. The observed quantum reveals the mobile charge magnitude <i>2e</i>. Different winding sectors support persistent currents.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Use signed q during derivation and quote the positive magnitude <i>Φ<sub>0</sub>=h/(2e)</i>. Verify dimensions of webers and distinguish flux from local field. For a simply connected loop shrinkable to a point with no vortex, n is zero.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Thin rings, finite penetration, vortices, and weak links require fluxoid or phase-drop corrections. Thermal or quantum phase slips can change n.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Every arbitrary loop in space does not enclose quantized flux. The loop must follow a coherent multiply connected superconducting path with the stated current conditions.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Flux quanta stabilize persistent-current states and set the calibration of SQUIDs, vortices, and superconducting circuits.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-21T-12-19.webp\" alt=\"Flux Quantization Ring · n flux · phase winds by 2 pi n · single-valued pair phase quantizes trapped flux in units h divided by 2e\"></button><figcaption>Single-valued phase around a multiply connected ring quantizes fluxoid and limiting flux.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "8",
  "title": "The dynamics of superconductivity",
  "page": 12,
  "groups": [
   {
    "body": "<p>How can the amplitude and phase equations be rewritten as fluid-like density and velocity dynamics?</p>"
   },
   {
    "body": "<p>Insert <i>ψ=√(ρ)e<sup>iθ</sup></i> into the minimally coupled Schrödinger equation and separate imaginary and real parts. The imaginary part is continuity. The real part is a phase or Bernoulli equation containing kinetic energy, electromagnetic potentials, and a quantum-pressure term. Taking a gradient yields an Euler-like equation with the convective derivative.</p><span class=\"fl-display\">\\frac{\\partial \\rho }{\\partial t}+\\nabla \\cdot (\\rho \\mathbf v)=0,\\quad m\\left(\\frac{\\partial }{\\partial t}+\\mathbf v\\cdot \\nabla \\right)\\mathbf v=q(\\mathbf E+\\mathbf v\\times\\mathbf B)-\\nabla  Q,\\quad Q=-\\frac{\\hbar ^2}{2m}\\frac{\\nabla ^2\\sqrt\\rho }{\\sqrt\\rho }</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The current identifies <b><i>v</i></b> <i>=(</i>ℏ ∇ <i>θ-q</i> <b><i>A</i></b> <i>)/m</i>. The imaginary part controls density transport; the real part controls phase evolution. Differentiating the velocity and using electromagnetic definitions gives Lorentz force plus the density-gradient correction Q. The convective derivative follows a moving fluid element rather than a fixed point. Additional interaction or compressibility terms can supply an equation of state.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Quantum dynamics can resemble ideal fluid mechanics while retaining phase quantization, quantum pressure, and constrained vorticity. The macroscopic field transports density coherently; it does not assign classical trajectories to named pairs.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Recover ordinary continuity, verify force units, and take uniform-density Q to zero. Gauge-dependent phases must combine into gauge-invariant velocity. Away from vortices, curl of the phase gradient vanishes.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A one-component nondissipative equation omits normal fluid, viscosity, pair breaking, microscopic lattice forces, and stochastic phase slips.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Dropping quantum pressure and compressibility without stating a long-wavelength limit can erase precisely the effects that regularize density variation or collective modes.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Hydrodynamic equations describe supercurrents, plasma and sound modes, vortices, phase slips, and electromagnetic acceleration.</p>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "9",
  "title": "The Josephson junction",
  "page": 13,
  "groups": [
   {
    "body": "<p>How does weak coupling between two superconductors convert a phase difference into current and voltage into phase evolution?</p>"
   },
   {
    "body": "<p>Across a thin barrier, coherent pair tunneling couples the two order parameters. The gauge-invariant phase difference <i>δ</i> controls the supercurrent <i>J=J<sub>c</sub>sinδ</i>. A voltage difference changes phase at <i>(d(δ)/dt)=q<sub>pair</sub>V/</i>ℏ; in magnitude the Josephson frequency is <i>2e|V|/h</i> cycles per second. Magnetic flux changes phase across an extended junction and modulates its net critical current.</p><span class=\"fl-display\">J=J_c\\sin \\delta ,\\quad\\frac{d\\delta }{dt}=\\frac{q_\\mathrm{pair} V}\\hbar ,\\quad f_J=\\frac{2e|V|}h</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Model two macroscopic amplitudes with weak off-diagonal coupling. Particle transfer is proportional to the sine of their relative phase, while the difference of phase-evolution equations is set by electrochemical potential. A constant nonzero voltage makes <i>δ</i> advance linearly, so the ideal supercurrent oscillates with zero time average unless circuitry or irradiation phase-locks it. Two paths around a loop add coherently and become flux sensitive.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The dc effect is a zero-voltage supercurrent; the ac effect is an oscillating current under constant voltage. External microwaves can lock the oscillation and produce voltage steps. A two-junction loop converts tiny flux changes into measurable critical-current modulation.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Use signed charge for phase direction and magnitude for frequency. At V=0 the phase can be constant. Check <i>2π f=(d(δ)/dt)</i> and require gauge-invariant phase differences including line integrals of A.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Capacitance, resistance, noise, quasiparticles, junction geometry, and strong coupling modify the ideal two-mode relations.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A constant dc voltage does not produce a constant ideal Josephson supercurrent. It produces steadily advancing phase and an ac current.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Josephson standards, SQUID magnetometers, qubits, microwave detectors, and precision phase metrology exploit these relations.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-21T-15-24.webp\" alt=\"Josephson Interference · superconductor 1 superconductor 2 · two weak-link paths · phase difference drives Josephson current; two junction paths interfere periodically with flux\"></button><figcaption>Junction phase drives current, voltage drives phase, and two paths create flux interference.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 15,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Apply a gauge change <i>ψ'=e<sup>iqχ/</sup></i><sup>ℏ</sup><i>ψ</i>, <b><i>A</i></b> <i>'=</i> <b><i>A</i></b> <i>+</i> ∇ <i>χ</i>.</p><p><b>Representation.</b> Act with the transformed covariant momentum and use the product rule.</p><p><b>Solution.</b> <i>(-i</i>ℏ ∇ <i>-q</i> <b><i>A</i></b> <i>')ψ'=e<sup>iqχ/</sup></i><sup>ℏ</sup><i>(-i</i>ℏ ∇ <i>-q</i> <b><i>A</i></b> <i>)ψ</i>; the added gradient terms cancel.</p><p><b>Physical interpretation.</b> Mechanical predictions transform by one harmless phase.</p><p><b>Verification.</b> Taking the norm removes that phase.</p><p><b>Extension.</b> Include the scalar-potential time transformation.</p><p><b>Why this solution is trustworthy.</b> The independent check is: Taking the norm removes that phase. For the extension-Include the scalar-potential time transformation.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 1 - Gauge-covariant momentum check",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Insert <i>ψ=√(ρ) e<sup>iθ</sup></i> into the magnetic probability current.</p><p><b>Representation.</b> Differentiate both amplitude and phase and subtract conjugates.</p><p><b>Solution.</b> Amplitude-gradient terms cancel, leaving <b><i>j</i></b> <i>=ρ(</i>ℏ ∇ <i>θ-q</i> <b><i>A</i></b> <i>)/m=ρ</i> <b><i>v</i></b>.</p><p><b>Physical interpretation.</b> Only the gauge-invariant phase gradient transports probability.</p><p><b>Verification.</b> The expression is unchanged under a gauge transformation.</p><p><b>Extension.</b> Find the charge current.</p><p><b>Why this solution is trustworthy.</b> The independent check is: The expression is unchanged under a gauge transformation. For the extension-Find the charge current.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 2 - Current from amplitude and phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A changes rapidly while the wavefunction is initially continuous. Compare momenta.</p><p><b>Representation.</b> Hold the phase gradient fixed at the instant and use <i>m</i> <b><i>v</i></b> <i>=</i> <b><i>p</i></b> <i>-q</i> <b><i>A</i></b>.</p><p><b>Solution.</b> Canonical momentum initially stays fixed, but mechanical momentum changes by <i>-qΔ</i> <b><i>A</i></b>.</p><p><b>Physical interpretation.</b> Canonical and mechanical momentum answer different operational questions.</p><p><b>Verification.</b> The zero-charge limit removes the response.</p><p><b>Extension.</b> Relate the impulse to an electric field.</p><p><b>Why this solution is trustworthy.</b> The independent check is: The zero-charge limit removes the response. For the extension-Relate the impulse to an electric field.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 3 - Sudden vector-potential change",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Solve <i>B''=B/λ<sub>L</sub><sup>2</sup></i> for a superconductor occupying <i>x&gt;0</i>.</p><p><b>Representation.</b> Choose the bounded exponential and match the surface field.</p><p><b>Solution.</b> <i>B(x)=B(0)e<sup>−x/λ</sup><sub>L</sub></i>; the growing exponential is rejected in a thick sample.</p><p><b>Physical interpretation.</b> Surface current screens the bulk.</p><p><b>Verification.</b> At one penetration depth the field falls by <i>e<sup>−1</sup></i>.</p><p><b>Extension.</b> Estimate the field energy per unit area.</p><p><b>Why this solution is trustworthy.</b> The independent check is: At one penetration depth the field falls by <i>e<sup>−1</sup></i>. For the extension-Estimate the field energy per unit area.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 4 - Penetration into a half-space",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate the flux unit for mobile charge magnitude <i>2e</i>.</p><p><b>Representation.</b> Set the zero-current loop phase winding to <i>2π n</i>.</p><p><b>Solution.</b> <i>|q|Φ=nh</i>, so adjacent sectors differ by <i>Φ<sub>0</sub>=h/(2e)</i>, not <i>h/e</i>.</p><p><b>Physical interpretation.</b> Flux periodicity reveals pairing.</p><p><b>Verification.</b> The units are volt-seconds or webers.</p><p><b>Extension.</b> Retain a nonzero circulation term.</p><p><b>Why this solution is trustworthy.</b> The independent check is: The units are volt-seconds or webers. For the extension-Retain a nonzero circulation term.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 5 - Flux quantum from pair charge",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare a loop contractible inside a solid superconductor with a loop around a hole.</p><p><b>Representation.</b> Ask whether phase winding can be removed continuously without crossing zero density.</p><p><b>Solution.</b> A contractible vortex-free loop has zero winding; a loop around the hole may carry integer winding and persistent current.</p><p><b>Physical interpretation.</b> Quantization combines phase coherence with topology.</p><p><b>Verification.</b> Changing winding requires a phase slip or vortex crossing.</p><p><b>Extension.</b> Discuss a thin ring.</p><p><b>Why this solution is trustworthy.</b> The independent check is: Changing winding requires a phase slip or vortex crossing. For the extension-Discuss a thin ring.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 6 - Topology of a ring",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A junction has constant voltage magnitude V. Find the oscillation frequency.</p><p><b>Representation.</b> Use <i>|(d(δ)/dt)|=2eV/</i>ℏ and convert angular to ordinary frequency.</p><p><b>Solution.</b> <i>f<sub>J</sub>=|(d(δ)/dt)|/(2π)=2eV/h</i>.</p><p><b>Physical interpretation.</b> Voltage is converted into a precisely determined frequency.</p><p><b>Verification.</b> At zero voltage the forced phase advance vanishes.</p><p><b>Extension.</b> Predict a microwave locking voltage.</p><p><b>Why this solution is trustworthy.</b> The independent check is: At zero voltage the forced phase advance vanishes. For the extension-Predict a microwave locking voltage.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 7 - Josephson frequency",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two coherent junction paths enclose flux <i>Φ</i>. Find their relative magnetic phase.</p><p><b>Representation.</b> Integrate A around the closed loop.</p><p><b>Solution.</b> The relative phase contribution is <i>q<sub>pair</sub>Φ/</i>ℏ<i>=2πΦ/Φ<sub>0</sub></i> up to orientation sign.</p><p><b>Physical interpretation.</b> Flux modulates coherent pair-tunneling amplitudes.</p><p><b>Verification.</b> Adding one flux quantum restores the pattern.</p><p><b>Extension.</b> Derive the symmetric SQUID critical-current envelope.</p><p><b>Why this solution is trustworthy.</b> The independent check is: Adding one flux quantum restores the pattern. For the extension-Derive the symmetric SQUID critical-current envelope.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 8 - Two-junction flux phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Evaluate Q for constant nonzero density.</p><p><b>Representation.</b> Differentiate <i>√(ρ)</i>.</p><p><b>Solution.</b> All spatial derivatives vanish, so <i>Q=0</i>. Density gradients or boundaries are required for quantum pressure.</p><p><b>Physical interpretation.</b> Long uniform regions support a simpler classical-looking force law.</p><p><b>Verification.</b> Q has energy units.</p><p><b>Extension.</b> Estimate Q for density varying over length L.</p><p><b>Why this solution is trustworthy.</b> The independent check is: Q has energy units. For the extension-Estimate Q for density varying over length L.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 9 - Quantum pressure vanishes uniformly",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Give a state with <i>∂<sub>t</sub>ρ=0</i> but nonzero current.</p><p><b>Representation.</b> Use constant density and a linear phase in zero A.</p><p><b>Solution.</b> <i>ψ=√(ρ<sub>0</sub>)e<sup>ikx-iω t</sup></i> has uniform density and <b><i>j</i></b> <i>=ρ<sub>0</sub></i>ℏ <i>k x̂/m</i>.</p><p><b>Physical interpretation.</b> Continuity constrains divergence, not current magnitude.</p><p><b>Verification.</b> The constant current has zero divergence.</p><p><b>Extension.</b> Place the state on a ring and impose single-valuedness.</p><p><b>Why this solution is trustworthy.</b> The independent check is: The constant current has zero divergence. For the extension-Place the state on a ring and impose single-valuedness.-identify the first equation or modeling assumption that changes before recomputing the result.</p>",
    "heading": "Worked Example 10 - Steady current with steady density",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> What is gauge invariant?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Fields, closed-loop phase, density, and mechanical momentum are invariant when potentials and wavefunction phase transform together.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does current contain A?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The vector-potential term cancels the gauge change of the ordinary phase-gradient current.</p>"
   },
   {
    "body": "<p><b>Question.</b> Canonical or mechanical?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Canonical momentum generates translations; mechanical momentum equals mass times velocity and enters kinetic energy.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does the macroscopic wavefunction mean?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It is an order parameter for coherent pair density and phase, not one giant electron.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does Meissner screening differ from perfect conduction?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> It expels equilibrium bulk field rather than merely preserving the initial flux.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is exactly quantized in a finite ring?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The phase-winding fluxoid; bare flux follows in the negligible-current contour limit.</p>"
   },
   {
    "body": "<p><b>Question.</b> What drives Josephson oscillation?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A voltage makes the gauge-invariant phase difference advance at <i>qV/</i>ℏ.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 26,
  "groups": [
   {
    "body": "<p>Minimal coupling uses the signed charge and an ordered covariant derivative. A and absolute phase are gauge dependent, while fields, current, mechanical momentum, and closed-loop phase are invariant. Probability current is not automatically charge current. Canonical momentum is not generally mass times velocity. A macroscopic order parameter is not one giant particle or a fractional charge smear. Cooper pairs overlap and coexist with normal excitations. Perfect conductivity alone does not imply Meissner expulsion. In finite rings fluxoid is the exact winding quantity; bare flux is quantized under additional current conditions. Fluid equations retain quantum pressure and phase topology. Constant voltage produces ac, not constant dc, ideal Josephson current.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>A charged wavefunction couples through <i>-i</i>ℏ ∇ <i>-q</i> <b><i>A</i></b> and transforms with the electromagnetic gauge. The resulting continuity equation has gauge-invariant current <i>ρ(</i>ℏ ∇ <i>θ-q</i> <b><i>A</i></b> <i>)/m</i>, identifying mechanical momentum separately from canonical phase momentum. In a superconductor, coherent charge-<i>2e</i> pairs support a macroscopic phase and persistent current. London response produces Meissner penetration; phase winding around a hole quantizes fluxoid and gives the flux quantum <i>h/(2e)</i> when circulation is negligible. Separating amplitude and phase yields continuity plus an Euler-like equation with Lorentz force and quantum pressure. A weak link carries <i>J<sub>c</sub>sinδ</i>; voltage advances the gauge-invariant phase and produces the Josephson frequency <i>2e|V|/h</i>, while loop flux modulates coherent junction paths.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">i\\hbar \\frac{\\partial \\psi }{\\partial t}=\\left[\\frac1{2m}(-i\\hbar \\nabla -q\\mathbf A)^2+q\\varphi \\right]\\psi ,\\quad\\psi '=e^{iq\\chi /\\hbar }\\psi ,\\quad\\mathbf A'=\\mathbf A+\\nabla \\chi ,\\quad\\varphi '=\\varphi -\\partial _t\\chi</span>",
    "heading": "21-1 Schrödinger's equation in a magnetic field"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{\\partial \\rho }{\\partial t}+\\nabla \\cdot \\mathbf j=0,\\quad\\mathbf j=\\frac\\hbar {2mi}(\\psi ^*\\nabla \\psi -\\psi \\nabla \\psi ^*)-\\frac qm\\mathbf A|\\psi |^2</span>",
    "heading": "21-2 The equation of continuity for probabilities"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf p_\\mathrm{can}=m\\mathbf v+q\\mathbf A,\\quad\\mathbf p_\\mathrm{mech}=m\\mathbf v=\\mathbf p_\\mathrm{can}-q\\mathbf A,\\quad\\mathbf v=\\frac{-i\\hbar \\nabla -q\\mathbf A}m</span>",
    "heading": "21-3 Two kinds of momentum"
   },
   {
    "body": "<span class=\"fl-display\">\\psi (\\mathbf r)=\\sqrt{\\rho (\\mathbf r)}e^{i\\theta (\\mathbf r)},\\quad\\mathbf j=\\rho \\mathbf v,\\quad m\\mathbf v=\\hbar \\nabla \\theta -q\\mathbf A</span>",
    "heading": "21-4 The meaning of the wave function"
   },
   {
    "body": "<span class=\"fl-display\">q_\\mathrm{pair}=-2e,\\quad m_\\mathrm{pair}\\mathbf v=\\hbar \\nabla \\theta -q_\\mathrm{pair}\\mathbf A,\\quad\\mathbf J=q_\\mathrm{pair}\\rho _s\\mathbf v</span>",
    "heading": "21-5 Superconductivity"
   },
   {
    "body": "<span class=\"fl-display\">\\nabla ^2\\mathbf B=\\lambda _L^{-2}\\mathbf B,\\quad\\mathbf B(x)=\\mathbf B(0)e^{-x/\\lambda _L},\\quad\\lambda _L^2=\\frac m{\\mu_0  \\rho _s q^2}</span>",
    "heading": "21-6 The Meissner effect"
   },
   {
    "body": "<span class=\"fl-display\">\\oint(m\\mathbf v+q\\mathbf A)\\cdot  d\\mathbf l=nh,\\quad m\\oint\\mathbf v\\cdot  d\\mathbf l+q\\Phi=nh,\\quad\\Phi_0=\\frac h{2e}</span>",
    "heading": "21-7 Flux quantization"
   },
   {
    "body": "<span class=\"fl-display\">\\frac{\\partial \\rho }{\\partial t}+\\nabla \\cdot (\\rho \\mathbf v)=0,\\quad m\\left(\\frac{\\partial }{\\partial t}+\\mathbf v\\cdot \\nabla \\right)\\mathbf v=q(\\mathbf E+\\mathbf v\\times\\mathbf B)-\\nabla  Q,\\quad Q=-\\frac{\\hbar ^2}{2m}\\frac{\\nabla ^2\\sqrt\\rho }{\\sqrt\\rho }</span>",
    "heading": "21-8 The dynamics of superconductivity"
   },
   {
    "body": "<span class=\"fl-display\">J=J_c\\sin \\delta ,\\quad\\frac{d\\delta }{dt}=\\frac{q_\\mathrm{pair} V}\\hbar ,\\quad f_J=\\frac{2e|V|}h</span>",
    "heading": "21-9 The Josephson junction"
   },
   {
    "body": "<ul><li><b>Minimal coupling.</b> Replacement <b><i>p</i></b> <i>→</i> <b><i>p</i></b> <i>-q</i> <b><i>A</i></b> with scalar term <i>qφ</i>.</li><li><b>Gauge transformation.</b> Coordinated change of potentials and wavefunction phase leaving observables fixed.</li><li><b>Covariant momentum.</b> Gauge-covariant mechanical-momentum operator.</li><li><b>Probability current.</b> Flux density satisfying local probability continuity.</li><li><b>Canonical momentum.</b> Translation generator conjugate to position.</li><li><b>Mechanical momentum.</b> Mass times velocity and kinetic momentum.</li><li><b>Order parameter.</b> Macroscopic complex field encoding coherent density and phase.</li><li><b>Cooper pair.</b> Correlated two-electron composite carrying charge magnitude <i>2e</i>.</li><li><b>Superfluid density.</b> Density participating in dissipationless coherent flow.</li><li><b>Meissner effect.</b> Equilibrium expulsion of bulk magnetic field.</li><li><b>London penetration depth.</b> Exponential magnetic-screening length.</li><li><b>Phase winding.</b> Integer net phase change around a closed coherent loop.</li><li><b>Fluxoid.</b> Quantized combination of magnetic flux and circulation.</li><li><b>Flux quantum.</b> Magnitude <i>h/(2e)</i> for paired electrons.</li><li><b>Quantum pressure.</b> Density-gradient contribution in amplitude-phase dynamics.</li><li><b>Convective derivative.</b> Time rate following a moving fluid element.</li><li><b>Josephson junction.</b> Weak link permitting coherent pair tunneling.</li><li><b>Critical current.</b> Maximum zero-voltage Josephson supercurrent in the ideal relation.</li><li><b>AC Josephson effect.</b> Voltage-driven phase advance and oscillating current.</li><li><b>SQUID.</b> Flux-sensitive loop containing Josephson junctions.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
