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
    "body": "<p>In one dimension compare neighboring amplitudes at a common point <span class=\"fl-inline\">x</span>. For the value at <span class=\"fl-inline\">x+a</span>, transport it back along the reverse link. The first-order product is</p><span class=\"fl-display\">e^{-(iq/\\hbar)\\int_x^{x+a}A(s)ds}\\psi(x+a)</span><span class=\"fl-display\">=\\psi(x)+aD_x\\psi(x)+O(a^2),\\quad D_x=\\partial_x-iqA/\\hbar.</span><p>Combining the two neighbors cancels the odd terms. After subtracting twice the central amplitude and dividing by <span class=\"fl-inline\">a^2</span>, the second-order term gives <span class=\"fl-inline\">D_x^2\\psi</span>. Thus the kinetic operator uses <span class=\"fl-inline\">-i\\hbar D_x=p_x-qA</span>. In particular,</p><span class=\"fl-display\">(p_x-qA)^2\\psi=-\\hbar^2\\psi''+iq\\hbar A'\\psi</span><span class=\"fl-display\">{}+2iq\\hbar A\\psi'+q^2A^2\\psi.</span><p>The derivative of <span class=\"fl-inline\">A</span> comes from the link phase itself. In three dimensions sum the corresponding ordered squares over axes.</p>",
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
   },
   {
    "body": "<p>A charged particle experiences a scalar potential <span class=\"fl-inline\">\\varphi(t)=V_0</span> that is uniform everywhere in the region of interest, with <span class=\"fl-inline\">\\mathbf A=0</span>. Both fields vanish. Why does the wave function still acquire a time phase, and can it be removed?</p><p>A constant potential adds <span class=\"fl-inline\">qV_0</span> to every energy. Relative to a free solution <span class=\"fl-inline\">\\psi_0</span>, the solution is <span class=\"fl-inline\">\\psi=e^{-iqV_0t/\\hbar}\\psi_0</span>. Choose the gauge function <span class=\"fl-inline\">\\chi=V_0t</span>. Its spatial gradient vanishes, while its time derivative cancels the scalar potential.</p><span class=\"fl-display\">\\varphi'=V_0-\\partial_t\\chi=0,\\qquad\\mathbf A'=0.</span><p>The transformed wave function <span class=\"fl-inline\">e^{iq\\chi/\\hbar}\\psi</span> equals <span class=\"fl-inline\">\\psi_0</span>. The density and current agree in both descriptions. Only the common energy reference changed.</p>",
    "heading": "Worked example - Removing a uniform scalar potential by a gauge choice",
    "kind": "example"
   },
   {
    "body": "<p>If two coherent arms experience different potentials during a time interval, can the same spatially uniform gauge function remove the difference? What would an interference experiment test?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>A spatially uniform gauge transformation shifts both potentials equally. A physical difference can contribute a relative phase <span class=\"fl-inline\">-q\\int(\\varphi_1-\\varphi_2)dt/\\hbar</span> in a gauge with vanishing path contributions from <span class=\"fl-inline\">\\mathbf A</span>. In another gauge, include the vector-potential terms too. The complete interference result remains unchanged.</p>"
   },
   {
    "heading": "Self-check - Generating potentials without a field",
    "kind": "check",
    "body": "<p>Begin with both potentials zero and choose a gauge function <span class=\"fl-inline\">\\chi(x,t)=bxt</span> for constant <span class=\"fl-inline\">b</span>. Find the new potentials, electric field and phase-gradient contribution to mechanical momentum. Does the particle accelerate because of this change?</p>",
    "answer": "<p>Differentiate <span class=\"fl-inline\">\\chi=bxt</span> to get <span class=\"fl-inline\">A_x'=\\partial_x\\chi=bt</span> and <span class=\"fl-inline\">\\varphi'=-\\partial_t\\chi=-bx</span>. The scalar and vector potentials contribute opposite electric fields.</p><span class=\"fl-display\">E_x'=-\\partial_x\\varphi'-\\partial_t A_x'=b-b=0.</span><p>The added phase <span class=\"fl-inline\">qbxt/\\hbar</span> shifts the canonical momentum by <span class=\"fl-inline\">qbt</span>. The mechanical momentum includes the vector potential too.</p><span class=\"fl-display\">\\hbar\\partial_x(qbxt/\\hbar)-qA_x'=qbt-qbt=0.</span><p>There is no change in velocity or acceleration from the gauge transformation.</p>"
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
    "body": "<p>Form <span class=\"fl-inline\">i\\hbar\\partial_t(\\psi^*\\psi)=\\psi^*H\\psi-\\psi(H\\psi)^*</span>. Real multiplicative terms, including <span class=\"fl-inline\">q\\varphi</span> and <span class=\"fl-inline\">q^2|\\mathbf A|^2/(2m)</span>, cancel. The ordinary Laplacian uses the identity</p><span class=\"fl-display\">\\psi^*\\nabla^2\\psi-\\psi\\nabla^2\\psi^*</span><span class=\"fl-display\">=\\nabla\\cdot(\\psi^*\\nabla\\psi-\\psi\\nabla\\psi^*).</span><p>The terms linear in <span class=\"fl-inline\">\\mathbf A</span> supply <span class=\"fl-inline\">(q/m)\\nabla\\cdot(\\rho\\mathbf A)</span> to the density derivative. Together these contributions give the negative divergence of the current above.</p><p>Writing <span class=\"fl-inline\">\\psi=\\sqrt\\rho\\,e^{i\\theta}</span> cancels the two amplitude derivatives, leaving <span class=\"fl-inline\">\\mathbf j=\\rho(\\hbar\\nabla\\theta-q\\mathbf A)/m</span>. Shifting the phase and potential together preserves this combination and the measured flux.</p>",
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
   },
   {
    "body": "<p>An ideal one-dimensional packet passes through a region <span class=\"fl-inline\">a&lt;x&lt;b</span>. For 0.020 s the current at the left boundary averages <span class=\"fl-inline\">3.0\\,\\mathrm{s^{-1}}</span> toward the right and at the right boundary averages <span class=\"fl-inline\">1.5\\,\\mathrm{s^{-1}}</span> toward the right. Initially the probability inside is 0.10. What is it at the end?</p><p>Integrate the continuity equation over space. The spatial derivative becomes an endpoint difference and the outward normals have opposite signs.</p><span class=\"fl-display\">\\frac{d}{dt}\\int_a^b \\rho\\,dx=j(a,t)-j(b,t).</span><p>The incoming probability is 0.060 and the outgoing probability is 0.030. The new value is <span class=\"fl-inline\">0.10+0.060-0.030=0.13</span>. A current density need not itself be a probability. Its time integral across the boundary measures signed probability transfer.</p>",
    "heading": "Worked example - Accounting for probability in a detector region",
    "kind": "example"
   },
   {
    "body": "<p>A reflected wave makes the average current at <span class=\"fl-inline\">a</span> negative during the next interval, while the current at <span class=\"fl-inline\">b</span> is positive. Can the probability inside still increase if there are no sources?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>No. A negative current at the left boundary carries probability out to the left. A positive current at the right boundary carries it out to the right. Both contributions decrease the integrated probability, consistent with the two outward normals.</p>"
   },
   {
    "heading": "Self-check - A current that varies in space",
    "kind": "check",
    "body": "<p>In a one-dimensional interval <span class=\"fl-inline\">0&lt;x&lt;L</span> the current at one instant is <span class=\"fl-inline\">j(x)=j_0(1-x/L)</span> with <span class=\"fl-inline\">j_0&gt;0</span>. What is the local density change? Check the total rate against the two endpoints.</p>",
    "answer": "<p>The current decreases with <span class=\"fl-inline\">x</span>. A short segment therefore receives more probability through its left end than it loses through its right end. The continuity equation gives</p><span class=\"fl-display\">\\partial_t\\rho=-\\partial_xj=\\frac{j_0}{L}.</span><p>Integrate the positive rate over the interval and compare it with the incoming and outgoing currents.</p><span class=\"fl-display\">\\frac{dP}{dt}=\\int_0^L\\frac{j_0}{L}\\,dx=j_0=j(0)-j(L).</span><p>The result is an instantaneous accumulation rate. The specified current need not persist as the density evolves.</p>"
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
    "body": "<p>For <span class=\"fl-inline\">L=mv^2/2+q\\mathbf A\\cdot\\mathbf v-q\\varphi</span>, differentiating with respect to velocity gives <span class=\"fl-inline\">\\mathbf p_{\\rm can}=m\\mathbf v+q\\mathbf A</span>. Forming <span class=\"fl-inline\">\\mathbf p_{\\rm can}\\cdot\\mathbf v-L</span> cancels the term linear in <span class=\"fl-inline\">\\mathbf v</span>, leaving the Hamiltonian</p><span class=\"fl-display\">H=\\frac{(\\mathbf p_{\\rm can}-q\\mathbf A)^2}{2m}+q\\varphi.</span><p>Quantization turns the canonical momentum into the derivative generator of coordinate translations. The difference in the numerator determines velocity.</p><p>For a spatially uniform electric pulse represented with <span class=\"fl-inline\">\\nabla\\varphi=0</span>, the Hamiltonian is translation invariant. The canonical momentum stays fixed and the mechanical change is <span class=\"fl-inline\">-q\\Delta\\mathbf A</span>. A pure gauge change would alter the wavefunction phase as well, leaving velocity unchanged.</p>",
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
   },
   {
    "body": "<p>A uniform field points along <span class=\"fl-inline\">z</span>. Choose <span class=\"fl-inline\">\\mathbf A=(0,Bx,0)</span> and write the mechanical momentum as <span class=\"fl-inline\">\\boldsymbol\\pi=\\mathbf p-q\\mathbf A</span>. Can <span class=\"fl-inline\">\\pi_x</span> and <span class=\"fl-inline\">\\pi_y</span> both be sharply specified?</p><p>In this gauge <span class=\"fl-inline\">\\pi_x=p_x</span> and <span class=\"fl-inline\">\\pi_y=p_y-qBx</span>. The two canonical momenta commute, while <span class=\"fl-inline\">[p_x,x]=-i\\hbar</span>. Therefore</p><span class=\"fl-display\">[\\pi_x,\\pi_y]=[p_x,p_y]-qB[p_x,x]=i\\hbar qB.</span><p>For nonzero <span class=\"fl-inline\">qB</span> the uncertainty relation gives <span class=\"fl-inline\">\\Delta\\pi_x\\,\\Delta\\pi_y\\ge\\hbar|qB|/2</span>. The magnetic field enters even though the chosen vector potential has only one nonzero component. It is the mechanical momentum that sets the velocity.</p>",
    "heading": "Worked example - Why two mechanical momentum components need not commute",
    "kind": "example"
   },
   {
    "body": "<p>Change to <span class=\"fl-inline\">\\mathbf A=(-By,0,0)</span>. Which canonical commutator now contributes? Does the resulting bound change?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Now <span class=\"fl-inline\">\\pi_x=p_x+qBy</span> and <span class=\"fl-inline\">\\pi_y=p_y</span>. The two canonical momenta commute, leaving the position term from <span class=\"fl-inline\">\\pi_x</span>.</p><span class=\"fl-display\">[\\pi_x,\\pi_y]=[p_x,p_y]+qB[y,p_y]=i\\hbar qB.</span><p>The commutator has the same sign and magnitude as before. The bound <span class=\"fl-inline\">\\Delta\\pi_x\\,\\Delta\\pi_y\\ge\\hbar|qB|/2</span> is unchanged.</p>"
   },
   {
    "heading": "Self-check - Following an electron during a pulse",
    "kind": "check",
    "body": "<p>An electron begins with zero velocity in a gauge with <span class=\"fl-inline\">\\mathbf A=0</span>. A uniform electric pulse raises <span class=\"fl-inline\">A_x</span> to <span class=\"fl-inline\">A_0&gt;0</span> while <span class=\"fl-inline\">\\nabla\\varphi=0</span>. What are the final canonical and mechanical momenta along <span class=\"fl-inline\">x</span>? Check the direction with the electric force.</p>",
    "answer": "<p>The canonical component remains at its initial zero. With <span class=\"fl-inline\">q=-e</span>, the mechanical result is <span class=\"fl-inline\">0-(-e)A_0=eA_0</span>. The integrated electric field is <span class=\"fl-inline\">-A_0</span> along <span class=\"fl-inline\">x</span>, so the negative electron charge gives a positive impulse, as required.</p>"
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
    "body": "<p>Write a one-particle amplitude as <span class=\"fl-inline\">\\sqrt\\rho\\,e^{i\\theta}</span>. The integral of <span class=\"fl-inline\">\\rho</span> over a region predicts the fraction of repeated detections there. Relative phase becomes visible when alternatives overlap. A common phase cancels in both the density and the current.</p><p>If <span class=\"fl-inline\">N</span> bosons occupy a common normalized orbital <span class=\"fl-inline\">u</span>, their number density is <span class=\"fl-inline\">N|u|^2</span>. It is useful to collect the number and the amplitude into a field <span class=\"fl-inline\">\\sqrt N\\,u</span>. For electrons one must still respect fermionic antisymmetry. In a conventional superconductor a collective order parameter describes correlations of electron pairs and the stiffness of their shared phase.</p>",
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
   },
   {
    "body": "<p>In a simplified bosonic model, <span class=\"fl-inline\">N</span> identical carriers share a normalized orbital <span class=\"fl-inline\">u(\\mathbf r)</span> in a volume <span class=\"fl-inline\">V</span>. It has constant magnitude <span class=\"fl-inline\">1/\\sqrt V</span>. Construct an amplitude whose squared magnitude is the mean number of carriers per volume. How many are expected in a small region of volume <span class=\"fl-inline\">V/20</span>?</p><p>Set <span class=\"fl-inline\">\\Psi=\\sqrt N\\,u</span>. The orbital of an individual carrier integrates to unit probability, while the collective density integrates to the number in the common state.</p><span class=\"fl-display\">\\int_V|\\Psi|^2\\,d^3r=N,\\qquad\\int_{V/20}|\\Psi|^2\\,d^3r=N/20.</span><p>For <span class=\"fl-inline\">N=10^6</span> the expected count is 50000. A single-carrier detection in the same region has probability <span class=\"fl-inline\">1/20</span>. In superconductivity the pair order parameter plays a related collective role. Its precise normalization depends on the effective theory being used.</p>",
    "heading": "Worked example - Distinguishing one-particle normalization from condensate density",
    "kind": "example"
   },
   {
    "body": "<p>Multiply the whole collective amplitude by <span class=\"fl-inline\">e^{i\\alpha}</span> for constant <span class=\"fl-inline\">\\alpha</span>. What happens to the number density and to the current? Where could a phase change become observable?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The absolute square is unchanged and the gradient of a constant phase is zero. With unchanged vector potential the current is also unchanged. A phase shift relative to a second coherent region can affect the current through a weak link between them.</p>"
   },
   {
    "heading": "Self-check - Counting pairs and electrons",
    "kind": "check",
    "body": "<p>A condensate model normalizes its squared field to the number density of electron pairs. A region contains 1500 pairs in that description. What electron count and mobile charge does this represent? Does a uniform phase change alter these quantities?</p>",
    "answer": "<p>The density integral counts pairs. With <span class=\"fl-inline\">N_{\\rm pair}=\\int|\\Psi|^2d^3r=1500</span>, multiply by two for the electron count and by the pair charge for the mobile charge.</p><span class=\"fl-display\">N_e=2N_{\\rm pair}=3000,\\qquad Q_{\\rm mobile}=(-2e)N_{\\rm pair}=-3000e.</span><p>This excludes any background charge. A uniform phase factor leaves <span class=\"fl-inline\">|e^{i\\alpha}\\Psi|^2=|\\Psi|^2</span>, so it changes neither result.</p>"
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
    "body": "<p>A conventional pair can correlate opposite momenta in a spin singlet. Two charges <span class=\"fl-inline\">-e</span> add to <span class=\"fl-inline\">-2e</span> even when their spin projections cancel. The pair size can exceed the mean distance between electrons, so many pairs overlap. The electronic state remains antisymmetric under electron exchange while the collective pair field can share a phase.</p><p>Take <span class=\"fl-inline\">\\rho_s</span> in pair-density units. Inserting the gauge-invariant velocity into the charge current gives</p><span class=\"fl-display\">\\mathbf J=\\frac{q\\rho_s}{m}(\\hbar\\nabla\\theta-q\\mathbf A).</span><p>A uniform phase gradient in a gauge with <span class=\"fl-inline\">\\mathbf A=0</span> can sustain a steady current. The excitation gap and collective rigidity suppress ordinary relaxation at subcritical currents. A phase slip can still let a finite ring leave a metastable state.</p>",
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
   },
   {
    "body": "<p>A uniform superconducting wire has length <span class=\"fl-inline\">\\ell</span>, cross section <span class=\"fl-inline\">S</span>, pair number density <span class=\"fl-inline\">\\rho_s</span>, pair mass <span class=\"fl-inline\">m</span> and signed charge <span class=\"fl-inline\">q</span>. Assume the current density is uniform across the section. How much kinetic energy is stored when a steady current <span class=\"fl-inline\">I</span> flows?</p><p>There are <span class=\"fl-inline\">\\rho_s S\\ell</span> participating pairs and their velocity is <span class=\"fl-inline\">v=I/(q\\rho_s S)</span>. Insert this into the total kinetic energy.</p><span class=\"fl-display\">K=\\tfrac12 m\\rho_s S\\ell\\,v^2=\\tfrac12\\frac{m\\ell}{q^2\\rho_s S}I^2.</span><p>Comparing with <span class=\"fl-inline\">LI^2/2</span> identifies the kinetic inductance <span class=\"fl-inline\">L_k=m\\ell/(q^2\\rho_s S)</span>. The squared charge makes it positive for either sign of carrier. This energy is stored in motion in addition to any energy in the magnetic field around the wire.</p>",
    "heading": "Worked example - The inductance stored in moving pairs",
    "kind": "example"
   },
   {
    "body": "<p>If the participating pair density halves while the total current is kept fixed, how do the drift speed and kinetic inductance change? Assume the current remains below the critical value.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The same current must be carried by half as many pairs per volume, so the speed doubles. The energy per pair quadruples while the number halves. Total kinetic energy and kinetic inductance therefore both double.</p>"
   },
   {
    "heading": "Self-check - Which way do the pairs move?",
    "kind": "check",
    "body": "<p>At a point where <span class=\"fl-inline\">\\mathbf A=0</span>, the phase increases toward positive <span class=\"fl-inline\">x</span> with slope <span class=\"fl-inline\">k&gt;0</span>. What are the directions of pair motion and conventional current? If the slope doubles below the critical limit, how do the current and flow energy density change at fixed pair density?</p>",
    "answer": "<p>With <span class=\"fl-inline\">\\mathbf A=0</span> and pair mass <span class=\"fl-inline\">m</span>, the positive phase slope gives <span class=\"fl-inline\">v_x=\\hbar k/m&gt;0</span>. The pairs have negative charge, so the conventional current points toward negative <span class=\"fl-inline\">x</span>.</p><span class=\"fl-display\">J_x=-2e\\rho_s\\frac{\\hbar k}{m},\\qquad u_{\\rm flow}=\\frac{m\\rho_s v_x^2}{2}=\\frac{\\rho_s\\hbar^2 k^2}{2m}.</span><p>At fixed pair density below the critical limit, replacing <span class=\"fl-inline\">k</span> by <span class=\"fl-inline\">2k</span> doubles the current magnitude and quadruples the flow energy density.</p>"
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
    "body": "<p>Take the curl of <span class=\"fl-inline\">m\\mathbf v=\\hbar\\nabla\\theta-q\\mathbf A</span> where the phase is smooth and the pair density is uniform. The curl of the gradient vanishes. Multiplying by <span class=\"fl-inline\">\\rho_s q</span> after dividing by <span class=\"fl-inline\">m</span> gives</p><span class=\"fl-display\">\\nabla\\times\\mathbf J=-\\frac{\\rho_s q^2}{m}\\mathbf B.</span><p>No choice of constant phase is needed for this step. In magnetostatics <span class=\"fl-inline\">\\nabla\\times\\mathbf B=\\mu_0\\mathbf J</span>. Curl again and use <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span>.</p><span class=\"fl-display\">-\\nabla^2\\mathbf B=\\mu_0\\nabla\\times\\mathbf J.</span><p>The two minus signs yield the positive inverse-square coefficient in the penetration equation. Here <span class=\"fl-inline\">\\lambda_L</span> denotes a length. For a half-space the growing exponential is excluded by the bulk boundary condition.</p>",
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
   },
   {
    "body": "<p>A superconducting slab extends from <span class=\"fl-inline\">x=-a</span> to <span class=\"fl-inline\">x=+a</span>. A weak magnetic field <span class=\"fl-inline\">B_s</span> parallel to its faces is imposed at both surfaces. Within the London model, how much field remains at the center?</p><p>The equation <span class=\"fl-inline\">B''=B/\\lambda_L^2</span> has both growing and decaying exponential solutions on this finite interval. Reflection symmetry requires the even combination, so use a hyperbolic cosine and match either face.</p><span class=\"fl-display\">B(x)=B_s\\frac{\\cosh(x/\\lambda_L)}{\\cosh(a/\\lambda_L)}.</span><p>At <span class=\"fl-inline\">a=2\\lambda_L</span> the center field is <span class=\"fl-inline\">B_s/\\cosh2\\simeq0.266B_s</span>. A single half-space exponential would miss the contribution from the opposite surface. Screening becomes very effective deep inside a thick sample.</p>",
    "heading": "Worked example - Screening in a film with two exposed faces",
    "kind": "example"
   },
   {
    "body": "<p>Make the total thickness just <span class=\"fl-inline\">0.20\\lambda_L</span>. What fraction of the surface field reaches the middle? Does a large central field imply the sample has lost superconductivity?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Here <span class=\"fl-inline\">a/\\lambda_L=0.10</span>, giving <span class=\"fl-inline\">1/\\cosh(0.10)\\simeq0.995</span>. A film thin compared with the penetration depth can admit nearly the full parallel field even while remaining superconducting. The geometry leaves no point deep within a screened bulk.</p>"
   },
   {
    "heading": "Self-check - Finding a penetration depth",
    "kind": "check",
    "body": "<p>In a thick half-space the field at <span class=\"fl-inline\">x=90\\,\\mathrm{nm}</span> is one-eighth of its surface value. Infer <span class=\"fl-inline\">\\lambda_L</span> and the field fraction at <span class=\"fl-inline\">180\\,\\mathrm{nm}</span> under the same conditions.</p>",
    "answer": "<p>In a thick half-space the field ratio is <span class=\"fl-inline\">B(x)/B(0)=e^{-x/\\lambda_L}</span>. Take the logarithm of the measured ratio to solve for the penetration depth.</p><span class=\"fl-display\">-\\frac{90\\,\\mathrm{nm}}{\\lambda_L}=\\ln(1/8)=-\\ln 8,\\qquad \\lambda_L=\\frac{90\\,\\mathrm{nm}}{\\ln8}\\simeq43.3\\,\\mathrm{nm}.</span><p>Another <span class=\"fl-inline\">90\\,\\mathrm{nm}</span> multiplies the remaining field by the same factor. At <span class=\"fl-inline\">180\\,\\mathrm{nm}</span> the ratio is <span class=\"fl-inline\">(1/8)^2=1/64</span>.</p>"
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
    "body": "<p>Choose a contour on which the order parameter remains nonzero and a surface normal consistent with the traversal. The phase need only return modulo <span class=\"fl-inline\">2\\pi</span>, so <span class=\"fl-inline\">\\hbar\\oint\\nabla\\theta\\cdot d\\mathbf l=nh</span>. Stokes' theorem supplies <span class=\"fl-inline\">\\oint\\mathbf A\\cdot d\\mathbf l=\\Phi</span>. Dividing the integrated momentum equation by <span class=\"fl-inline\">q</span> gives the fluxoid</p><span class=\"fl-display\">\\Phi+\\frac{m}{q}\\oint\\mathbf v\\cdot d\\mathbf l=\\frac{nh}{q}.</span><p>The signed <span class=\"fl-inline\">n</span> tracks the chosen phase winding. For electron pairs the allowed spacing is <span class=\"fl-inline\">h/(2e)</span> in magnitude. Bare flux approaches these quantized values when the contour runs deep enough that the mechanical contribution vanishes. In a thin ring the current term can be substantial.</p>",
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
   },
   {
    "body": "<p>A thin superconducting ring has geometric inductance <span class=\"fl-inline\">L_g</span> and kinetic inductance <span class=\"fl-inline\">L_k</span>. Choose the positive winding label <span class=\"fl-inline\">n</span> so that <span class=\"fl-inline\">\\Phi_{\\rm ext}+(L_g+L_k)I=n\\Phi_0</span>. The magnetic flux through the hole is <span class=\"fl-inline\">\\Phi_{\\rm ext}+L_g I</span>. For <span class=\"fl-inline\">n=1</span>, zero external flux and <span class=\"fl-inline\">L_k=L_g</span>, find the actual flux.</p><p>Solve the winding condition for the persistent current and insert it in the magnetic contribution.</p><span class=\"fl-display\">I=\\frac{\\Phi_0}{2L_g},\\qquad\\Phi=L_gI=\\frac{\\Phi_0}{2}.</span><p>The remaining half of the quantized fluxoid comes from <span class=\"fl-inline\">L_kI</span>, the circulation of the moving pairs expressed in flux units. In a thick ring with negligible kinetic contribution the magnetic flux alone approaches an integer multiple of <span class=\"fl-inline\">\\Phi_0</span>.</p>",
    "heading": "Worked example - Sharing a flux quantum between field and current",
    "kind": "example"
   },
   {
    "body": "<p>Keep <span class=\"fl-inline\">n=1</span> and <span class=\"fl-inline\">L_k=L_g</span>, but apply an external flux of <span class=\"fl-inline\">\\Phi_0/2</span> while the ring remains in the same winding state. What are the current and total magnetic flux?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The external field supplies half of the required fluxoid. The current becomes <span class=\"fl-inline\">\\Phi_0/(4L_g)</span>, producing an additional <span class=\"fl-inline\">\\Phi_0/4</span> of magnetic flux. The total flux is <span class=\"fl-inline\">3\\Phi_0/4</span>. Adding <span class=\"fl-inline\">L_kI=\\Phi_0/4</span> recovers the quantized fluxoid.</p>"
   },
   {
    "heading": "Self-check - Equal energy, opposite currents",
    "kind": "check",
    "body": "<p>A ring of total inductance <span class=\"fl-inline\">L</span> obeys <span class=\"fl-inline\">I_N=(N\\Phi_0-\\Phi_{\\rm ext})/L</span>. Use the positive flux label <span class=\"fl-inline\">N</span>. At <span class=\"fl-inline\">\\Phi_{\\rm ext}=\\Phi_0/2</span>, compare the <span class=\"fl-inline\">N=0</span> and <span class=\"fl-inline\">N=1</span> currents and their stored energies. Which branch becomes lower if the applied flux increases slightly?</p>",
    "answer": "<p>At half a flux quantum, substitution gives <span class=\"fl-inline\">I_0=-\\Phi_0/(2L)</span> and <span class=\"fl-inline\">I_1=+\\Phi_0/(2L)</span>. The opposite currents have equal stored energies <span class=\"fl-inline\">LI_N^2/2=\\Phi_0^2/(8L)</span>. Compare the branches for a general applied flux.</p><span class=\"fl-display\">U_1-U_0=\\frac{(\\Phi_0-\\Phi_{\\rm ext})^2-\\Phi_{\\rm ext}^2}{2L}=\\frac{\\Phi_0}{L}\\left(\\frac{\\Phi_0}{2}-\\Phi_{\\rm ext}\\right).</span><p>Just above half a quantum this difference is negative, so <span class=\"fl-inline\">N=1</span> is lower. A barrier can still delay switching between the two branches.</p>"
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
    "body": "<p>Put <span class=\"fl-inline\">R=\\sqrt\\rho</span> and <span class=\"fl-inline\">\\mathbf v=(\\hbar\\nabla\\theta-q\\mathbf A)/m</span>. The imaginary part of the wave equation gives</p><span class=\"fl-display\">\\partial_t R+\\mathbf v\\cdot\\nabla R=-\\tfrac12 R\\,\\nabla\\cdot\\mathbf v.</span><p>Multiply by <span class=\"fl-inline\">2R</span> and substitute <span class=\"fl-inline\">2R\\nabla R=\\nabla\\rho</span>. The resulting equation <span class=\"fl-inline\">\\partial_t\\rho+\\mathbf v\\cdot\\nabla\\rho=-\\rho\\,\\nabla\\cdot\\mathbf v</span> is exactly the continuity equation above.</p><p>The real part controls phase evolution. Its gradient supplies the acceleration following a moving element, including a force from spatial changes in <span class=\"fl-inline\">Q</span>. In an interacting model, a density-dependent chemical potential supplies an additional force and sets the compressibility.</p>",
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
   },
   {
    "body": "<p>Write the amplitude as <span class=\"fl-inline\">\\sqrt\\rho\\,e^{i\\theta}</span> in a region where the density is positive and the phase is smooth. The real part of the minimally coupled wave equation gives</p><span class=\"fl-display\">\\hbar\\,\\partial_t\\theta=-\\frac{m v^2}{2}-q\\varphi-Q.</span><p>Take its gradient and differentiate <span class=\"fl-inline\">m\\mathbf v=\\hbar\\nabla\\theta-q\\mathbf A</span> in time. The potential derivatives combine into <span class=\"fl-inline\">q\\mathbf E</span>. The curl of the velocity is <span class=\"fl-inline\">-q\\mathbf B/m</span>, since the curl of a smooth phase gradient is zero. Use</p><span class=\"fl-display\">\\nabla(v^2/2)=(\\mathbf v\\cdot\\nabla)\\mathbf v+\\mathbf v\\times(\\nabla\\times\\mathbf v).</span><p>Moving the first term to the left gives the acceleration of a moving fluid element. The second gives the magnetic force. Density-dependent interaction energy would contribute a further gradient in a more complete condensate model.</p>",
    "heading": "Getting the material derivative from the phase"
   },
   {
    "body": "<p>Consider a one-dimensional density <span class=\"fl-inline\">\\rho=\\rho_0e^{-x^2/a^2}</span> at an instant when the velocity and electromagnetic fields vanish. Ignore other interactions in the model. What acceleration follows from the quantum potential?</p><p>The square root has the exponential factor <span class=\"fl-inline\">e^{-x^2/(2a^2)}</span>. Differentiating it twice and dividing by itself gives <span class=\"fl-inline\">x^2/a^4-1/a^2</span>. Hence</p><span class=\"fl-display\">Q=\\frac{\\hbar^2}{2m}\\left(\\frac1{a^2}-\\frac{x^2}{a^4}\\right),\\qquad -\\partial_x Q=\\frac{\\hbar^2 x}{ma^4}.</span><p>The acceleration is <span class=\"fl-inline\">\\hbar^2 x/(m^2a^4)</span>. It points outward on either side of the density maximum, consistent with the initial spreading of a free Gaussian packet.</p>",
    "heading": "Worked example - A force from a nonuniform amplitude",
    "kind": "example"
   },
   {
    "body": "<p>Double <span class=\"fl-inline\">a</span> and compare the acceleration at a point one width from the center in each case. Why does the factor differ from the comparison at a fixed coordinate?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>At <span class=\"fl-inline\">x=a</span> the acceleration is proportional to <span class=\"fl-inline\">1/a^3</span>, so it falls by a factor of eight. At a fixed nonzero <span class=\"fl-inline\">x</span> it scales as <span class=\"fl-inline\">1/a^4</span> and falls by a factor of sixteen. The first comparison moves the observation point too.</p>"
   },
   {
    "heading": "Self-check - A flow that speeds up without changing in time",
    "kind": "check",
    "body": "<p>In a one-dimensional steady channel let <span class=\"fl-inline\">v(x)=v_0(1+x/L)</span> for <span class=\"fl-inline\">x\\ge0</span>, with <span class=\"fl-inline\">v_0,L&gt;0</span> and entrance density <span class=\"fl-inline\">\\rho_0</span>. Use continuity to find the density and the convective derivative to find the acceleration at <span class=\"fl-inline\">x=L</span>.</p>",
    "answer": "<p>Steady continuity in the channel fixes <span class=\"fl-inline\">\\rho v=\\rho_0v_0</span>. Thus <span class=\"fl-inline\">\\rho(x)=\\rho_0/(1+x/L)</span> and <span class=\"fl-inline\">\\rho(L)=\\rho_0/2</span>. A moving fluid element samples the spatial gradient even though <span class=\"fl-inline\">\\partial_t v=0</span>.</p><span class=\"fl-display\">\\left.\\frac{Dv}{Dt}\\right|_{x=L}=v(L)\\left.\\frac{dv}{dx}\\right|_{x=L}=2v_0\\frac{v_0}{L}=\\frac{2v_0^2}{L}.</span><p>The positive sign follows from the speed increasing along the flow.</p>"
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
    "body": "<p>Coherent pair tunneling through a thin barrier couples two superconductors. Write their order parameters as <span class=\"fl-inline\">c_j=\\sqrt{n_j}\\,e^{i\\theta_j}</span>. For pair charge <span class=\"fl-inline\">q=q_{\\rm pair}</span>, compare the phases along a path from side 1 to side 2 using</p><span class=\"fl-display\">\\delta=\\theta_2-\\theta_1-\\frac{q}{\\hbar}\\int_1^2\\mathbf A\\cdot d\\mathbf l .</span><p>Choose the voltage orientation so the pair energy on side 1 exceeds that on side 2 by <span class=\"fl-inline\">qV</span> in a gauge with zero line integral. In the ideal junction, the supercurrent and phase obey</p><span class=\"fl-display\">J=J_c\\sin \\delta ,\\quad\\frac{d\\delta }{dt}=\\frac{q_\\mathrm{pair} V}\\hbar ,\\quad f_J=\\frac{2e|V|}h</span><p>Here <span class=\"fl-inline\">e&gt;0</span> and <span class=\"fl-inline\">|q|=2e</span>. The frequency counts cycles per second. Magnetic flux can make the phase vary across an extended junction, so currents from different paths can reinforce or cancel.</p>",
    "heading": "Building the model"
   },
   {
    "body": "<p>In the gauge just described, let the weak coupling be <span class=\"fl-inline\">-K</span> with <span class=\"fl-inline\">K&gt;0</span>. The equation for side 2 is <span class=\"fl-inline\">i\\hbar\\dot c_2=E_2c_2-Kc_1</span>. The diagonal term only rotates <span class=\"fl-inline\">c_2</span>. The transfer term gives</p><span class=\"fl-display\">\\begin{aligned}\\dot n_2&amp;=2\\operatorname{Re}(c_2^*\\dot c_2)\\\\&amp;=\\frac{2K}{\\hbar}\\sqrt{n_1n_2}\\sin\\delta.\\end{aligned}</span><p>The other side loses the same number of pairs. For large reservoirs the densities remain nearly fixed, so the prefactor sets the critical current scale. The energy terms give <span class=\"fl-inline\">\\dot\\theta_j=-E_j/\\hbar</span> in the uncoupled reservoirs. Taking their difference with <span class=\"fl-inline\">E_1-E_2=qV</span> gives</p><span class=\"fl-display\">\\delta(t)=\\delta_0+\\frac{qV}{\\hbar}t</span><p>for constant voltage. At nonzero voltage the sine averages to zero over a full cycle. A second path around a loop carries another phase, so the two currents can interfere.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The dc effect is a zero-voltage supercurrent; the ac effect is an oscillating current under constant voltage. External microwaves can lock the oscillation and produce voltage steps. A two-junction loop converts tiny flux changes into measurable critical-current modulation.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Changing <span class=\"fl-inline\">\\mathbf A</span> by <span class=\"fl-inline\">\\nabla\\chi</span> shifts the endpoint phase difference by <span class=\"fl-inline\">q(\\chi_2-\\chi_1)/\\hbar</span>. The line integral contributes exactly the opposite change to <span class=\"fl-inline\">\\delta</span>. This cancellation makes the prediction independent of gauge.</p><p>Reversing <span class=\"fl-inline\">V</span> reverses the direction of phase evolution. A frequency measurement counts complete turns in either direction, so <span class=\"fl-inline\">2\\pi f_J=|\\dot\\delta|</span>. At zero voltage the phase can remain constant and still support a steady current.</p>",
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
   },
   {
    "body": "<p>Two Josephson junctions in parallel have critical currents of 6 and 4 microamperes. Neglect the loop's self-inductance. An applied flux fixes the phase difference between their two junction phases to <span class=\"fl-inline\">\\phi=2\\pi\\Phi/\\Phi_0</span>. What is the largest possible total supercurrent at each flux?</p><p>Write the sum as <span class=\"fl-inline\">I_1\\sin\\delta+I_2\\sin(\\delta+\\phi)</span>. Expand the second sine and collect coefficients of <span class=\"fl-inline\">\\sin\\delta</span> and <span class=\"fl-inline\">\\cos\\delta</span>. The maximum over the common phase is the length of that coefficient pair.</p><span class=\"fl-display\">I_{\\max}=\\sqrt{I_1^2+I_2^2+2I_1I_2\\cos\\phi}.</span><p>At zero flux both currents can add to 10 microamperes. At half a flux quantum they oppose, leaving a maximum of 2 microamperes. The nonzero minimum directly reveals unequal junction strengths within the model.</p>",
    "heading": "Worked example - Incomplete cancellation in a two-junction loop",
    "kind": "example"
   },
   {
    "body": "<p>At one quarter of a flux quantum, is the maximum halfway between those two extreme currents? What is the period in applied flux?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>At <span class=\"fl-inline\">\\phi=\\pi/2</span> the cosine vanishes. The maximum is <span class=\"fl-inline\">\\sqrt{6^2+4^2}=\\sqrt{52}\\simeq7.21</span> microamperes, above the midpoint of 6. Increasing the flux by <span class=\"fl-inline\">\\Phi_0</span> adds a full <span class=\"fl-inline\">2\\pi</span> to the relative phase and restores the same maximum.</p>"
   },
   {
    "heading": "Self-check - Voltage reversal at a junction",
    "kind": "check",
    "body": "<p>Two ideal junctions start at <span class=\"fl-inline\">\\delta_0=\\pi/2</span>. Apply constant voltages of equal magnitude and opposite sign. At what fraction of a period does the first current zero occur in each junction?</p>",
    "answer": "<p>The phases advance at opposite signed rates, with the same angular speed <span class=\"fl-inline\">\\omega=|qV|/\\hbar</span>. Starting at <span class=\"fl-inline\">\\pi/2</span> makes their current histories identical.</p><span class=\"fl-display\">J_\\pm(t)=J_c\\sin\\left(\\frac{\\pi}{2}\\pm\\omega t\\right)=J_c\\cos(\\omega t).</span><p>The first zero occurs at <span class=\"fl-inline\">\\omega t=\\pi/2</span>, giving <span class=\"fl-inline\">t=\\pi/(2\\omega)=T/4</span> for both junctions. One phase has reached <span class=\"fl-inline\">0</span> and the other <span class=\"fl-inline\">\\pi</span>.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 15,
  "groups": [
   {
    "body": "<p><b>Problem.</b> Apply the gauge transformation <span class=\"fl-inline\">\\psi'=e^{iq\\chi/\\hbar}\\psi</span> and <span class=\"fl-inline\">\\mathbf A'=\\mathbf A+\\nabla\\chi</span> to the mechanical momentum. What change in scalar potential is required if <span class=\"fl-inline\">\\chi</span> also depends on time?</p><p><b>Solution.</b> Set <span class=\"fl-inline\">g=e^{iq\\chi/\\hbar}</span>. Differentiation of the new factor gives</p><span class=\"fl-display\">-i\\hbar\\nabla(g\\psi)</span><span class=\"fl-display\">=g[-i\\hbar\\nabla\\psi+q(\\nabla\\chi)\\psi].</span><p>Subtract <span class=\"fl-inline\">q\\mathbf A'g\\psi</span>. Its added gradient cancels the new derivative term, leaving</p><span class=\"fl-display\">(-i\\hbar\\nabla-q\\mathbf A')\\psi'</span><span class=\"fl-display\">=g(-i\\hbar\\nabla-q\\mathbf A)\\psi.</span><p>The same identity applied twice handles the kinetic term. The phase has unit magnitude, so the density and mechanical momentum expectation are unchanged.</p><p><b>Time check.</b> On the left of the Schrödinger equation, <span class=\"fl-inline\">i\\hbar\\partial_t(g\\psi)</span> contributes the additional term <span class=\"fl-inline\">-q(\\partial_t\\chi)g\\psi</span>. The scalar potential must therefore transform as <span class=\"fl-inline\">\\varphi'=\\varphi-\\partial_t\\chi</span>. This also keeps <span class=\"fl-inline\">-\\nabla\\varphi-\\partial_t\\mathbf A</span> unchanged.</p>",
    "heading": "Worked Example 1 - Gauge-covariant momentum check",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Insert <span class=\"fl-inline\">\\psi=\\sqrt\\rho\\,e^{i\\theta}</span> into the magnetic probability current. Identify the velocity and convert to charge current.</p><p><b>Solution.</b> In a region with <span class=\"fl-inline\">\\rho&gt;0</span>, the product rule gives</p><span class=\"fl-display\">\\psi^*\\nabla\\psi=\\tfrac12\\nabla\\rho+i\\rho\\nabla\\theta.</span><p>The density derivative is real. Taking the imaginary part and including the vector-potential term yields</p><span class=\"fl-display\">\\mathbf j=\\frac{\\hbar}{m}\\operatorname{Im}(\\psi^*\\nabla\\psi)-\\frac q m\\rho\\mathbf A</span><span class=\"fl-display\">=\\frac{\\rho}{m}(\\hbar\\nabla\\theta-q\\mathbf A).</span><p>Thus <span class=\"fl-inline\">\\mathbf j=\\rho\\mathbf v</span> and the charge current density is <span class=\"fl-inline\">\\mathbf J=q\\mathbf j</span> for particles of charge <span class=\"fl-inline\">q</span>. For a condensate use pair number density and pair charge.</p><p><b>Gauge check.</b> Under <span class=\"fl-inline\">\\theta\\mapsto\\theta+q\\chi/\\hbar</span> the phase term gains <span class=\"fl-inline\">q\\nabla\\chi</span>. The simultaneous change in <span class=\"fl-inline\">\\mathbf A</span> removes that contribution, keeping the local velocity fixed.</p>",
    "heading": "Worked Example 2 - Current from amplitude and phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A spatially uniform vector potential changes by <span class=\"fl-inline\">\\Delta\\mathbf A</span> during a short interval. Take a spatially uniform scalar potential and neglect other interactions. Compare canonical and mechanical momenta. Is this equivalent to a pure gauge change?</p><p><b>Solution.</b> The Hamiltonian depends on momentum and time but has no spatial variation, so it commutes with the canonical momentum. Each plane-wave component keeps its canonical momentum <span class=\"fl-inline\">\\hbar\\mathbf k</span>. Mechanical momentum is <span class=\"fl-inline\">\\boldsymbol\\pi=\\mathbf p_{\\rm can}-q\\mathbf A</span>, giving</p><span class=\"fl-display\">\\Delta\\boldsymbol\\pi=-q\\Delta\\mathbf A.</span><p>For this physical pulse the electric field is <span class=\"fl-inline\">-\\partial_t\\mathbf A</span>. Its impulse reproduces the change directly.</p><span class=\"fl-display\">q\\int\\mathbf E\\,dt=-q\\Delta\\mathbf A.</span><p><b>Check.</b> A neutral particle receives no such impulse. In a pure gauge change the scalar potential and wave-function phase also transform, leaving both the electric field and mechanical momentum invariant. Continuity of the wave function alone would not justify fixing the canonical momentum for a spatially varying pulse.</p>",
    "heading": "Worked Example 3 - Sudden vector-potential change",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A thick superconductor fills <span class=\"fl-inline\">x&gt;0</span>. The tangential magnetic field is <span class=\"fl-inline\">B_s</span> at its surface and satisfies <span class=\"fl-inline\">B''=B/\\lambda_L^2</span> inside. Find the field and the magnetic energy per unit surface area in the sample.</p><p><b>Solution.</b> The two solutions are <span class=\"fl-inline\">e^{x/\\lambda_L}</span> and <span class=\"fl-inline\">e^{-x/\\lambda_L}</span>. A field bounded deep in a semi-infinite sample has no growing term. Imposing the surface value gives</p><span class=\"fl-display\">B(x)=B_s e^{-x/\\lambda_L}.</span><p>At one penetration depth the field has fallen to <span class=\"fl-inline\">B_s/e</span>. Screening currents are concentrated near the surface where the field changes fastest.</p><p><b>Energy check.</b> Integrate the magnetic energy density, which decreases with twice the field exponent.</p><span class=\"fl-display\">\\frac{U_B}{S}=\\int_0^\\infty\\frac{B_s^2}{2\\mu_0}e^{-2x/\\lambda_L}\\,dx</span><span class=\"fl-display\">=\\frac{B_s^2\\lambda_L}{4\\mu_0}.</span><p>The result has units of energy per area. It counts the magnetic field inside the material alone. The moving condensate also has kinetic energy.</p>",
    "heading": "Worked Example 4 - Penetration into a half-space",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A condensate has pair charge <span class=\"fl-inline\">q=-2e</span>. Derive the spacing of allowed fluxes on a loop with negligible circulation of the pair velocity. What is quantized if that circulation is appreciable?</p><p><b>Solution.</b> Where the order parameter stays nonzero, its phase changes by <span class=\"fl-inline\">2\\pi n</span> around a closed contour. Integrate <span class=\"fl-inline\">m\\mathbf v+q\\mathbf A=\\hbar\\nabla\\theta</span> to obtain</p><span class=\"fl-display\">m\\oint\\mathbf v\\cdot d\\mathbf l+q\\Phi=nh.</span><p>With negligible circulation adjacent integers give a flux spacing of magnitude</p><span class=\"fl-display\">\\Phi_0=\\frac h{2e}\\simeq2.07\\times10^{-15}\\,\\mathrm{Wb}.</span><p>Here <span class=\"fl-inline\">h\\simeq6.626\\times10^{-34}\\,\\mathrm{J\\,s}</span> and <span class=\"fl-inline\">e\\simeq1.602\\times10^{-19}\\,\\mathrm C</span>. The units are volt seconds, or webers.</p><p><b>Finite-current check.</b> Dividing the winding equation by <span class=\"fl-inline\">q</span> shows that the combination</p><span class=\"fl-display\">\\Phi+\\frac m q\\oint\\mathbf v\\cdot d\\mathbf l=\\frac{nh}{q}</span><p>is quantized. Its signed integer depends on the charge and orientation conventions. The bare magnetic flux can differ from an integer multiple of <span class=\"fl-inline\">\\Phi_0</span>.</p>",
    "heading": "Worked Example 5 - Flux quantum from pair charge",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare a loop that can contract to a point inside vortex-free superconducting material with a loop around a hole. Why can a thin ring sustain current even when the enclosed flux is between integer multiples of <span class=\"fl-inline\">\\Phi_0</span>?</p><p><b>Solution.</b> On the contractible loop, a nonvanishing continuous order parameter lets the phase winding be followed as the loop shrinks. An integer cannot change continuously and the final point has zero winding. Around a hole no such contraction is available, so the winding can be a nonzero integer.</p><p><b>Thin ring.</b> Choose the integer sign to write the fluxoid as <span class=\"fl-inline\">n\\Phi_0</span>. For approximately uniform current <span class=\"fl-inline\">I</span>, denote the kinetic contribution by <span class=\"fl-inline\">L_k I</span> and the self-flux by <span class=\"fl-inline\">L_g I</span>. Then</p><span class=\"fl-display\">\\Phi_{\\rm ext}+(L_g+L_k)I=n\\Phi_0,</span><span class=\"fl-display\">I=\\frac{n\\Phi_0-\\Phi_{\\rm ext}}{L_g+L_k}.</span><p>The magnetic flux <span class=\"fl-inline\">\\Phi_{\\rm ext}+L_gI</span> need not equal <span class=\"fl-inline\">n\\Phi_0</span> when <span class=\"fl-inline\">L_k</span> matters. Changing winding requires the order parameter to vanish somewhere along the process, as in a phase slip or a vortex crossing.</p>",
    "heading": "Worked Example 6 - Topology of a ring",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A Josephson junction is held at a constant voltage of magnitude <span class=\"fl-inline\">V</span>. Find the oscillation frequency. If it locks to one phase cycle per period of a <span class=\"fl-inline\">10\\,\\mathrm{GHz}</span> drive, what voltage magnitude is expected?</p><p><b>Solution.</b> The gauge-invariant phase difference has rate <span class=\"fl-inline\">\\dot\\delta=q_{\\rm pair}V/\\hbar</span> with the voltage sign set by the chosen junction orientation. The current is proportional to <span class=\"fl-inline\">\\sin\\delta</span>, so each <span class=\"fl-inline\">2\\pi</span> of phase advance gives one cycle.</p><span class=\"fl-display\">f_J=\\frac{|\\dot\\delta|}{2\\pi}=\\frac{2eV}{h}=\\frac{V}{\\Phi_0}.</span><p>For locking at one cycle per drive period, <span class=\"fl-inline\">V=\\Phi_0 f_{\\rm drive}</span>. Using <span class=\"fl-inline\">\\Phi_0\\simeq2.07\\times10^{-15}\\,\\mathrm{V\\,s}</span> gives <span class=\"fl-inline\">V\\simeq20.7\\,\\mathrm{\\mu V}</span>.</p><p><b>Check.</b> More generally, <span class=\"fl-inline\">n</span> cycles per drive period give voltage magnitude <span class=\"fl-inline\">|n|\\Phi_0 f_{\\rm drive}</span>. At zero voltage the phase can remain fixed, so a nonzero steady supercurrent is possible even without oscillation.</p>",
    "heading": "Worked Example 7 - Josephson frequency",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Two identical Josephson junctions in a loop each have critical current <span class=\"fl-inline\">I_0</span>. Find the relative magnetic phase and the largest total supercurrent at flux <span class=\"fl-inline\">\\Phi</span>. Neglect self-inductance and take sinusoidal current-phase laws.</p><p><b>Solution.</b> The two path integrals of the vector potential differ by the circulation around the loop. For a fixed orientation, choose the relative phase modulo <span class=\"fl-inline\">2\\pi</span> to be <span class=\"fl-inline\">\\phi=2\\pi\\Phi/\\Phi_0</span>. Reversing orientation changes its sign. If <span class=\"fl-inline\">\\delta</span> is the mean junction phase, then</p><span class=\"fl-display\">I=I_0\\sin(\\delta+\\phi/2)+I_0\\sin(\\delta-\\phi/2)</span><span class=\"fl-display\">=2I_0\\sin\\delta\\cos(\\phi/2).</span><p>Maximize the magnitude with respect to the common phase.</p><span class=\"fl-display\">I_c(\\Phi)=2I_0\\left|\\cos\\frac{\\pi\\Phi}{\\Phi_0}\\right|.</span><p><b>Check.</b> The symmetric loop carries up to <span class=\"fl-inline\">2I_0</span> at integer flux quanta and has ideal zeros at half-integers. Adding one flux quantum reverses the cosine sign but preserves its magnitude. Unequal junction strengths can leave nonzero minima.</p>",
    "heading": "Worked Example 8 - Two-junction flux phase",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Determine the quantum potential <span class=\"fl-inline\">Q</span> in a region of uniform nonzero density. Estimate its scale when the amplitude changes smoothly over length <span class=\"fl-inline\">L</span>.</p><p><b>Solution.</b> The density-dependent term is</p><span class=\"fl-display\">Q=-\\frac{\\hbar^2}{2m}\\frac{\\nabla^2\\sqrt\\rho}{\\sqrt\\rho}.</span><p>For constant <span class=\"fl-inline\">\\rho&gt;0</span> the amplitude has zero curvature, so <span class=\"fl-inline\">Q=0</span> and the associated force <span class=\"fl-inline\">-\\nabla Q</span> vanishes. If the amplitude changes by a substantial fraction over <span class=\"fl-inline\">L</span>, a typical second derivative has magnitude of order <span class=\"fl-inline\">\\sqrt\\rho/L^2</span>. This gives</p><span class=\"fl-display\">|Q|\\sim\\frac{\\hbar^2}{2mL^2}.</span><p><b>Check.</b> The estimate has units of energy. Doubling <span class=\"fl-inline\">L</span> reduces that scale by four for a similar profile. Near a node the denominator can vanish, so a generic smooth-profile estimate is insufficient.</p>",
    "heading": "Worked Example 9 - Quantum pressure vanishes uniformly",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Give a state with time-independent density and nonzero probability current in zero vector potential. Place it on a ring of circumference <span class=\"fl-inline\">L</span> and impose single-valuedness.</p><p><b>Solution.</b> Take <span class=\"fl-inline\">\\psi(x,t)=\\sqrt{\\rho_0}\\,e^{i(kx-\\omega t)}</span> with <span class=\"fl-inline\">k\\ne0</span> and free-particle frequency <span class=\"fl-inline\">\\omega=\\hbar k^2/(2m)</span>. Its density is <span class=\"fl-inline\">\\rho_0</span>. Its phase gradient is <span class=\"fl-inline\">k</span>, giving</p><span class=\"fl-display\">j=\\frac{\\hbar k}{m}\\rho_0.</span><p>This uniform current has <span class=\"fl-inline\">\\partial_x j=0</span>, so the continuity equation permits <span class=\"fl-inline\">\\partial_t\\rho=0</span> even with probability flowing through each section.</p><p><b>Ring check.</b> Returning to the same point requires <span class=\"fl-inline\">e^{ikL}=1</span>, hence <span class=\"fl-inline\">k=2\\pi n/L</span> for integer <span class=\"fl-inline\">n</span>. Normalize one particle with <span class=\"fl-inline\">\\rho_0=1/L</span>. The allowed currents are</p><span class=\"fl-display\">j_n=\\frac{2\\pi\\hbar n}{mL^2}.</span><p>Changing <span class=\"fl-inline\">n</span> to <span class=\"fl-inline\">-n</span> reverses the current while preserving the density and energy.</p>",
    "heading": "Worked Example 10 - Steady current with steady density",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Which quantities are unchanged by a consistent electromagnetic gauge transformation?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The electric and magnetic fields, density, current and mechanical momentum expectation are unchanged. The integral of a single-valued gauge gradient around a closed loop vanishes. Individual phase values and canonical momentum components can depend on the chosen gauge.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does the magnetic probability current contain a vector-potential term?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The phase gradient alone changes by <span class=\"fl-inline\">(q/\\hbar)\\nabla\\chi</span> under a gauge transformation. Subtracting <span class=\"fl-inline\">q\\mathbf A</span> from <span class=\"fl-inline\">\\hbar\\nabla\\theta</span> cancels that change. The resulting current describes transport independent of the gauge used to calculate it.</p>"
   },
   {
    "body": "<p><b>Question.</b> Which momentum sets the velocity of a charged particle in a vector potential?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In the nonrelativistic Hamiltonian the mechanical momentum <span class=\"fl-inline\">\\mathbf p_{\\rm can}-q\\mathbf A</span> equals <span class=\"fl-inline\">m\\mathbf v</span> and sets the kinetic energy. Canonical momentum generates ordinary coordinate translations. The two expressions coincide when <span class=\"fl-inline\">\\mathbf A=0</span> in the chosen gauge.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does the macroscopic wavefunction mean?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The macroscopic complex field describes coherent pairs. Its squared magnitude gives their number density in this convention and its phase gradient contributes to the collective velocity. Its spatial integral of density counts pairs, unlike the unit normalization of a single-particle probability.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does Meissner screening differ from perfect conduction?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Zero resistance by itself allows a current to persist and can leave an earlier magnetic flux in place. A bulk superconductor in the equilibrium Meissner state develops screening currents that reduce a weak applied field over the penetration depth, even if the field was present during cooling.</p>"
   },
   {
    "body": "<p><b>Question.</b> What is exactly quantized in a finite ring?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Integer phase winding fixes the fluxoid, which includes both magnetic flux and a term from circulation of the pair velocity. Only when that second term is negligible along the chosen contour is the magnetic flux itself an integer multiple of <span class=\"fl-inline\">h/(2e)</span>.</p>"
   },
   {
    "body": "<p><b>Question.</b> What drives Josephson oscillation?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A voltage makes the gauge-invariant phase difference advance at a rate of magnitude <span class=\"fl-inline\">2e|V|/\\hbar</span>. The junction current depends sinusoidally on that phase. Dividing the angular rate by <span class=\"fl-inline\">2\\pi</span> gives the measured frequency <span class=\"fl-inline\">2e|V|/h</span>.</p>"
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
