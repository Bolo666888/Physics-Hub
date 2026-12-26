Feynman.add('3-13', 'lessons', [
 {
  "id": "1",
  "title": "States for an electron in a one-dimensional lattice",
  "page": 3,
  "groups": [
   {
    "body": "<p>How does a localized-orbital basis turn periodic motion into a nearest-neighbor amplitude equation?</p>"
   },
   {
    "body": "<p>Retain one orthonormal orbital <span class=\"fl-inline\">|n\\rangle</span> per site at <span class=\"fl-inline\">x_n=nb</span>. Let <span class=\"fl-inline\">C_n</span> be its amplitude and <span class=\"fl-inline\">\\rho_n=|C_n|^2</span> its occupation probability. In this uniform chain every site energy is <span class=\"fl-inline\">E_0</span> and the real matrix element to either neighbor is <span class=\"fl-inline\">-A</span>, with <span class=\"fl-inline\">A&gt;0</span>. The sign convention makes equal phases energetically favorable.</p><span class=\"fl-display\">i\\hbar \\dot C_n=E_0 C_n-A(C_{n+1}+C_{n-1}),\\quad\\dot\\rho _n=J_{n-1\\to n}-J_{n\\to n+1},\\quad J_{n\\to n+1}=\\frac{2A}\\hbar \\operatorname{Im}(C_n^*C_{n+1})</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Project <span class=\"fl-inline\">i\\hbar|\\dot\\psi\\rangle=H|\\psi\\rangle</span> onto site <span class=\"fl-inline\">n</span>. In the expansion <span class=\"fl-inline\">|\\psi\\rangle=\\sum_m C_m|m\\rangle</span>, only <span class=\"fl-inline\">m=n,n\\pm1</span> contribute. To track probability, multiply the projected equation by <span class=\"fl-inline\">C_n^*</span> and add the complex-conjugate time derivative.</p><span class=\"fl-display\">\\dot\\rho_n=2\\operatorname{Re}(C_n^*\\dot C_n)=-\\frac{2A}{\\hbar}\\operatorname{Im}\\!\\left[C_n^*(C_{n+1}+C_{n-1})\\right].</span><p>The real site energy cancels. Reversing the order of a conjugate product reverses its imaginary part. The left-neighbor term therefore enters as incoming current and the right-neighbor term as outgoing current.</p><p><b>Conservation.</b> Summing over any segment cancels its internal bonds,</p><span class=\"fl-display\">\\frac d{dt}\\sum_{n=l}^{r}\\rho_n=J_{l-1\\to l}-J_{r\\to r+1}.</span><p>On a ring the sum over all sites has no boundary term. A finite packet has <span class=\"fl-inline\">\\sum_n\\rho_n=1</span>, while an extended Bloch wave can be normalized in a box. For <span class=\"fl-inline\">C_{n+1}=e^{ikb}C_n</span>, the current is proportional to <span class=\"fl-inline\">\\sin(kb)</span>, the same phase dependence as the group velocity.</p><p><b>Short times.</b> Starting at one site, a neighbor acquires amplitude <span class=\"fl-inline\">iA\\Delta t/\\hbar</span> to first order. Its probability starts quadratically in time. The hopping energy <span class=\"fl-inline\">A</span> therefore cannot be read as a classical jump rate.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The lattice model replaces continuous motion by coherent hopping between equivalent sites. It retains phase information: equal site probabilities can describe very different momenta when their neighboring phases differ.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Set <i>A=0</i> and recover independent atomic phases. Reverse a Bloch wave from <i>k</i> to <i>-k</i> and confirm that its bond current reverses. Sum <i>J<sub>n-1→ n</sub>-J<sub>n→ n+1</sub></i> over all sites and verify exact cancellation. Translate every index by one and confirm that the equation is unchanged.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Nearest-neighbor tight binding assumes one well-localized retained orbital, substantial periodic order, and overlaps small enough to neglect farther sites and nonorthogonality corrections.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The electron does not jump stochastically at rate <i>A</i>; <i>A</i> is a coherent amplitude coupling and its dimension is energy.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Atomic chains, optical lattices, molecular orbitals, and numerical discretizations all use site-amplitude equations.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-13T-05-13.webp\" alt=\"Lattice Hopping · -4 -3 -2 -1 0 1 2 3 4 · nearest-neighbor hopping turns localized site amplitudes into traveling lattice waves\"></button><figcaption>Equivalent site orbitals are coupled coherently to nearest neighbors.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An electron starts fully localized at site 0 of an infinite uniform chain. Take the common site energy as zero and the nearest-neighbor matrix element as <span class=\"fl-inline\">-A</span>. At a short time <span class=\"fl-inline\">t</span>, how far has the electron spread?</p><p>Initially <span class=\"fl-inline\">C_0=1</span> and every other amplitude vanishes. Each neighboring site receives the same rate <span class=\"fl-inline\">\\dot C_{\\pm1}=iA/\\hbar</span>, while the center has zero first derivative. Substituting the growing neighbor amplitudes back into the central equation gives</p><span class=\"fl-display\">C_{\\pm1}\\simeq iAt/\\hbar,\\qquad C_0\\simeq1-(At/\\hbar)^2.</span><p>The two neighboring probabilities each start at <span class=\"fl-inline\">(At/\\hbar)^2</span>. The central probability falls by twice that amount, conserving total probability through second order. There is no preferred direction, so the mean position remains at the origin while the width grows.</p>",
    "heading": "Worked example - A packet's first step away from a single site",
    "kind": "example"
   },
   {
    "body": "<p>For lattice spacing <span class=\"fl-inline\">b</span>, what are the leading mean square displacement and root mean square displacement? Why can a site two steps away be neglected to this order?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Each nearest neighbor has probability <span class=\"fl-inline\">(At/\\hbar)^2</span> to leading order. Both displacements contribute positively when squared, while the starting site contributes zero.</p><span class=\"fl-display\">\\langle x^2\\rangle\\simeq b^2\\left(\\frac{At}{\\hbar}\\right)^2+(-b)^2\\left(\\frac{At}{\\hbar}\\right)^2=2b^2\\left(\\frac{At}{\\hbar}\\right)^2.</span><p>For positive <span class=\"fl-inline\">A</span> and <span class=\"fl-inline\">t</span> the root mean square distance is <span class=\"fl-inline\">\\sqrt2\\,bAt/\\hbar</span>. Reaching either next-nearest site requires two hops, so its amplitude begins at order <span class=\"fl-inline\">t^2</span> and its probability at order <span class=\"fl-inline\">t^4</span>.</p>"
   },
   {
    "body": "<p>At one instant two neighboring sites have <span class=\"fl-inline\">C_n=1/\\sqrt2</span> and <span class=\"fl-inline\">C_{n+1}=i/\\sqrt2</span>, with all other amplitudes zero. Which site gains probability? What if <span class=\"fl-inline\">i</span> is replaced by <span class=\"fl-inline\">-i</span>?</p>",
    "heading": "Self-check - Current across a single bond",
    "kind": "check",
    "answer": "<p>The directed current is <span class=\"fl-inline\">(2A/\\hbar)\\operatorname{Im}(i/2)=A/\\hbar</span>. The right site gains probability and the left loses it at the same rate. Conjugation reverses the flow without changing the two instantaneous populations.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "States of definite energy",
  "page": 5,
  "groups": [
   {
    "body": "<p>Which phase pattern is reproduced by a lattice translation, and what energy band does it generate?</p>"
   },
   {
    "body": "<p>On a uniform ring of <span class=\"fl-inline\">N</span> sites, a translation by one spacing <span class=\"fl-inline\">b</span> leaves the Hamiltonian unchanged. Choose simultaneous eigenstates of translation and energy. With hopping <span class=\"fl-inline\">-A</span> and <span class=\"fl-inline\">A&gt;0</span>, each step in the amplitude column multiplies by the same unit phase <span class=\"fl-inline\">e^{ikb}</span>.</p><span class=\"fl-display\">C_n=C_0e^{iknb},\\quad E(k)=E_0-2A\\cos (kb)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Give every component the stationary time factor <span class=\"fl-inline\">e^{-iEt/\\hbar}</span>. The two neighboring amplitudes relative to <span class=\"fl-inline\">C_n</span> are <span class=\"fl-inline\">e^{ikb}</span> and <span class=\"fl-inline\">e^{-ikb}</span>. Their sum determines the energy.</p><span class=\"fl-display\">E-E_0=-A(e^{ikb}+e^{-ikb})=-2A\\cos(kb).</span><p>The infinite-chain band runs from <span class=\"fl-inline\">E_0-2A</span> to <span class=\"fl-inline\">E_0+2A</span>, a width <span class=\"fl-inline\">4A</span>. A finite ring samples this curve at discrete points. If the active translation sends <span class=\"fl-inline\">|n\\rangle</span> to <span class=\"fl-inline\">|n+1\\rangle</span>, its component at <span class=\"fl-inline\">n</span> comes from <span class=\"fl-inline\">n-1</span>, giving translation eigenvalue <span class=\"fl-inline\">e^{-ikb}</span>.</p><p><b>State count.</b> Returning to the starting site requires <span class=\"fl-inline\">e^{ikNb}=1</span>, so <span class=\"fl-inline\">k=2\\pi m/(Nb)</span>. Adding <span class=\"fl-inline\">2\\pi/b</span> changes none of the site amplitudes. One Brillouin zone, for example <span class=\"fl-inline\">-\\pi/b&lt;k\\le\\pi/b</span>, therefore suffices.</p><p>For different values of <span class=\"fl-inline\">m</span> modulo <span class=\"fl-inline\">N</span>, the normalized inner product is a finite geometric sum,</p><span class=\"fl-display\">\\frac1N\\sum_{n=0}^{N-1}e^{2\\pi i(m'-m)n/N}=0.</span><p>There are exactly <span class=\"fl-inline\">N</span> orthogonal states before including spin.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A continuous band arises because a macroscopically large lattice supplies closely spaced translation phases. Crystal momentum labels symmetry; it need not equal the momentum of a free electron in vacuum.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Insert <i>k=0</i> and <i>k=π/b</i>, check periodicity under <i>k maps to k+2π/b</i>, and count exactly <i>N</i> allowed wave numbers for an <i>N</i>-site ring.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The cosine band belongs to one orbital and one-dimensional nearest-neighbor coupling. Additional orbitals or couplings create more bands and alter the curve.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Different k labels outside the first zone do not create new tight-binding states when they differ by a reciprocal-lattice vector.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Band widths, effective masses, density of states, and transport velocities begin with the energy-versus-k relation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-13T-06-21.webp\" alt=\"Band Dispersion · wave number k · energy · periodic band · the cosine dispersion repeats across reciprocal-lattice zones\"></button><figcaption>Translation phases generate a cosine energy band within one Brillouin zone.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Two normalized states on a ring of <span class=\"fl-inline\">N</span> sites have phases <span class=\"fl-inline\">e^{i\\pi n/3}</span> and <span class=\"fl-inline\">e^{-i\\pi n/3}</span>, with <span class=\"fl-inline\">N</span> a multiple of six. Compare their energies and their probability currents through one link.</p><p>The cosine dispersion gives the same energy <span class=\"fl-inline\">E_0-2A\\cos(\\pi/3)=E_0-A</span> for both. Across a link the neighboring amplitude product is <span class=\"fl-inline\">e^{\\pm i\\pi/3}/N</span>. Its imaginary part changes sign under complex conjugation.</p><span class=\"fl-display\">J_\\pm=\\frac{2A}{N\\hbar}\\sin(\\pm\\pi/3)=\\pm\\frac{\\sqrt3 A}{N\\hbar}.</span><p>The two states have identical stationary site probabilities and opposite circulating currents. A density measurement alone cannot distinguish them. Equal energies also allow a fixed coherent combination to remain stationary.</p>",
    "heading": "Worked example - One energy, opposite currents",
    "kind": "example"
   },
   {
    "body": "<p>What happens to the current and the site probabilities for the normalized equal sum of these two states?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The spatial column becomes real, <span class=\"fl-inline\">C_n=\\sqrt{2/N}\\cos(\\pi n/3)</span> up to a common phase. Every neighboring product is real and the current vanishes. The probabilities are <span class=\"fl-inline\">2\\cos^2(\\pi n/3)/N</span>, a stationary modulation instead of the uniform single-wave distribution.</p>"
   },
   {
    "body": "<p>On a five-site ring, does the band maximum <span class=\"fl-inline\">E_0+2A</span> occur at any allowed <span class=\"fl-inline\">k</span>? How many distinct energies are there?</p>",
    "heading": "Self-check - Counting the distinct states of a ring",
    "kind": "check",
    "answer": "<p>Periodicity requires <span class=\"fl-inline\">e^{5ikb}=1</span>. The distinct phases are <span class=\"fl-inline\">0,\\pm2\\pi/5,\\pm4\\pi/5</span>. None reaches <span class=\"fl-inline\">\\pi</span> modulo <span class=\"fl-inline\">2\\pi</span>.</p><span class=\"fl-display\">E_{\\max}=E_0-2A\\cos(4\\pi/5)=E_0+\\frac{1+\\sqrt5}{2}A.</span><p>For <span class=\"fl-inline\">A&gt;0</span> this lies below <span class=\"fl-inline\">E_0+2A</span>. Opposite phases give the same cosine, so there are three energies with multiplicities <span class=\"fl-inline\">1,2,2</span> in increasing order.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Time-dependent states",
  "page": 6,
  "groups": [
   {
    "body": "<p>How does a localized or modulated superposition move when every Bloch component has its own frequency?</p>"
   },
   {
    "body": "<p>Build a packet from a narrow range of wave numbers near <span class=\"fl-inline\">k_0</span> in the band <span class=\"fl-inline\">E(k)=E_0-2A\\cos(kb)</span>. The lattice remains periodic in space. The state can be localized because different translation phases are present.</p><span class=\"fl-display\">C_n(t)=\\int a(k)e^{iknb-iE(k)t/\\hbar }dk,\\quad v_g=\\frac1\\hbar \\frac{dE}{dk}=\\frac{2Ab}\\hbar \\sin (kb)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Each Fourier coefficient keeps its magnitude and acquires the phase <span class=\"fl-inline\">e^{-iE(k)t/\\hbar}</span>. On a finite ring one can transform the initial column to discrete wave numbers, apply each phase, then transform back to obtain the exact amplitudes.</p><p>Put <span class=\"fl-inline\">q=k-k_0</span> and expand the phase about <span class=\"fl-inline\">k_0</span>. After separating the carrier, the first terms in the exponent divided by <span class=\"fl-inline\">i</span> are</p><span class=\"fl-display\">q(nb-v_gt)-\\frac{E''(k_0)t}{2\\hbar}q^2+\\cdots,\\qquad v_g=\\frac{E'(k_0)}{\\hbar}.</span><p>The linear term translates the envelope. Curvature changes the relative velocities and usually spreads it. Higher derivatives can distort its shape. A single energy eigenstate has stationary site probabilities. A narrow packet’s centroid follows <span class=\"fl-inline\">v_g</span> while band variation across the packet, scattering and boundary wrapping are small.</p><p><b>Effective mass.</b> At the bottom of the band <span class=\"fl-inline\">E\\simeq E_0-2A+Ab^2k^2</span>. Matching the quadratic term to <span class=\"fl-inline\">\\hbar^2k^2/(2m^*)</span> gives</p><span class=\"fl-display\">m^*=\\frac{\\hbar^2}{2Ab^2}.</span><p>Near <span class=\"fl-inline\">kb=\\pi</span> the curvature changes sign, giving negative electron effective mass in the same convention.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Transport is governed by the derivative of energy, not by phase velocity. A band edge has zero group velocity even though neighboring sites carry a nontrivial phase pattern at the upper edge.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Differentiate the exact cosine, check zero velocity at both edges and maximum speed at midband, and verify that the effective mass has units of mass.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The packet picture requires a narrow k distribution and weak enough scattering that a coherent envelope survives. Broad packets need the exact dispersion rather than a quadratic truncation.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A negative effective mass is band curvature, not a particle with negative inertial rest mass; forces move its crystal momentum according to the band dynamics.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Wave-packet propagation, Bloch oscillations, electronic mobility, and engineered lattice dispersion use group velocity and curvature.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-13T-08-14.webp\" alt=\"Wavepacket Group Velocity · early later · group motion · the envelope velocity is the slope of the energy band divided by h-bar\"></button><figcaption>A narrow packet moves with band slope and spreads according to curvature.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Prepare a narrow distribution around <span class=\"fl-inline\">k_0b=\\pi/2</span> in a nearest-neighbor band. Which way does the packet move, and how differently do neighboring wave numbers travel?</p><p>Let <span class=\"fl-inline\">q=(k-k_0)b</span>. Near the center the group velocity is</p><span class=\"fl-display\">v_g(k)=\\frac{2Ab}{\\hbar}\\cos q\\simeq\\frac{2Ab}{\\hbar}\\left(1-\\frac{q^2}{2}\\right).</span><p>The center travels at the maximum positive group speed for <span class=\"fl-inline\">A&gt;0</span>. At <span class=\"fl-inline\">q=\\pm0.10</span> the speed falls by only about 0.5 percent. The linear variation of speed vanishes because the energy has an inflection point here. A finite packet can still distort through the higher powers of <span class=\"fl-inline\">q</span>.</p>",
    "heading": "Worked example - A packet with almost no leading dispersion",
    "kind": "example"
   },
   {
    "body": "<p>For a packet centered instead at <span class=\"fl-inline\">k=0</span>, compare the velocities of the two components with <span class=\"fl-inline\">kb=\\pm0.10</span>. How does that affect spreading?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The two velocities are approximately <span class=\"fl-inline\">\\pm0.10(2Ab/\\hbar)</span>. They separate in opposite directions while the center remains at rest for a symmetric distribution. The band curvature there produces a first-order variation of velocity across the packet.</p>"
   },
   {
    "body": "<p>A normalized traveling wave on an <span class=\"fl-inline\">N</span>-site ring has probability <span class=\"fl-inline\">1/N</span> at each site and <span class=\"fl-inline\">kb=\\pi/6</span>. Relate its current through a bond to the group velocity. Does a uniform probability distribution imply zero current?</p>",
    "heading": "Self-check - Reading group velocity from a bond",
    "kind": "check",
    "answer": "<p>The product of neighboring amplitudes <span class=\"fl-inline\">C_n^*C_{n+1}=e^{ikb}/N</span> has a nonzero imaginary part. For <span class=\"fl-inline\">kb=\\pi/6</span> the bond current is</p><span class=\"fl-display\">J=\\frac{2A}{\\hbar N}\\sin(\\pi/6)=\\frac{A}{\\hbar N}.</span><p>Differentiating <span class=\"fl-inline\">E_0-2A\\cos(kb)</span> gives <span class=\"fl-inline\">v_g=(2Ab/\\hbar)\\sin(kb)=Ab/\\hbar</span>. Hence <span class=\"fl-inline\">J=v_g/(Nb)</span>, the velocity times the probability per unit length. Equal currents enter and leave each site, so a uniform density can persist during flow.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "An electron in a three-dimensional lattice",
  "page": 8,
  "groups": [
   {
    "body": "<p>How do translation phases and band curvature generalize when the electron can hop along three independent axes?</p>"
   },
   {
    "body": "<p>Take a rectangular lattice with one orbital at each site <span class=\"fl-inline\">(n_xb_x,n_yb_y,n_zb_z)</span>. Hopping to either neighbor along axis <span class=\"fl-inline\">i</span> has matrix element <span class=\"fl-inline\">-A_i</span>. Equal spacings and equal couplings recover the simple cubic model.</p><span class=\"fl-display\">E(\\mathbf k)=E_0-2A_x\\cos (k_xb_x)-2A_y\\cos (k_y b_y)-2A_z\\cos (k_zb_z)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The Bloch phase is <span class=\"fl-inline\">e^{i(k_x n_x b_x +k_y n_y b_y +k_z n_z b_z)}</span>. Shifting the site by one step in either sense along axis <span class=\"fl-inline\">i</span> gives factors <span class=\"fl-inline\">e^{\\pm ik_i b_i}</span>. Each neighbor pair therefore contributes one cosine to the band energy.</p><p>Differentiating gives the velocity and the curvature along each axis,</p><span class=\"fl-display\">v_i=\\frac{2A_i b_i}{\\hbar}\\sin(k_i b_i),\\qquad (m^{*-1})_{ii}=\\frac{2A_i b_i^2}{\\hbar^2}\\cos(k_i b_i).</span><p><b>General stationary point.</b> Put <span class=\"fl-inline\">\\mathbf q=\\mathbf k-\\mathbf k_0</span> and define the symmetric inverse mass tensor by <span class=\"fl-inline\">(m^{*-1})_{ij}=\\hbar^{-2}\\partial_{k_i}\\partial_{k_j}E</span> at <span class=\"fl-inline\">\\mathbf k_0</span>. To quadratic order,</p><span class=\"fl-display\">E\\simeq E_*+\\frac{\\hbar^2}{2}\\mathbf q^{\\mathsf T}m^{*-1}\\mathbf q,\\qquad \\mathbf v\\simeq\\hbar m^{*-1}\\mathbf q.</span><p>The velocity can point away from the direction of <span class=\"fl-inline\">\\mathbf q</span>. The principal curvatures are invariant under coordinate rotation. All positive gives a minimum, all negative a maximum, and mixed signs a saddle. A zero curvature calls for higher-order terms.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Constant-energy surfaces in k space determine the possible velocity directions and the response to a force. Crystal symmetry constrains but does not always make the effective mass isotropic.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Reduce to one dimension by setting two couplings to zero, verify that velocity components are energy derivatives, and check that the Hessian is symmetric.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Real crystals may have noncubic unit cells, several atoms per cell, and orbital-dependent hopping. A scalar effective mass is reliable only near an approximately isotropic extremum whose principal curvatures have the same sign; a saddle point requires the full signed tensor.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Three-dimensional motion is not obtained by multiplying three probabilities; the energy receives coherent hopping contributions from all connected neighbors.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Semiconductor valleys, anisotropic conductivity, Fermi surfaces, and numerical band structures use vector k and mass tensors.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-13T-09-20.webp\" alt=\"Anisotropic Lattice · strong hopping · weak · direction-dependent hopping produces direction-dependent curvature and effective mass\"></button><figcaption>Three-dimensional hopping creates vector velocity and an effective-mass tensor.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>Near the bottom of a rectangular-lattice band let <span class=\"fl-inline\">b_x=b_y=b</span>, <span class=\"fl-inline\">A_x=2A_y</span> and <span class=\"fl-inline\">k_x=k_y=k</span> with <span class=\"fl-inline\">kb\\ll1</span> and <span class=\"fl-inline\">k_z=0</span>. Is the packet moving parallel to its wave vector?</p><p>Differentiate each cosine in the band energy. At small wave number <span class=\"fl-inline\">\\sin(kb)\\simeq kb</span>, so</p><span class=\"fl-display\">v_x\\simeq\\frac{2A_xb^2k}{\\hbar},\\qquad v_y\\simeq\\frac{2A_yb^2k}{\\hbar}.</span><p>For positive <span class=\"fl-inline\">k</span> and hoppings, <span class=\"fl-inline\">v_x/v_y=2</span>. The wave vector points at <span class=\"fl-inline\">45^\\circ</span> to <span class=\"fl-inline\">x</span>, but the velocity points at <span class=\"fl-inline\">\\arctan(1/2)\\simeq26.6^\\circ</span>. The group velocity is normal to the constant-energy surface, which is elliptical in this plane.</p>",
    "heading": "Worked example - Motion along a diagonal of an anisotropic crystal",
    "kind": "example"
   },
   {
    "body": "<p>Keeping the hopping ratio fixed, what ratio <span class=\"fl-inline\">b_x/b_y</span> would make the small-wave-number constant-energy contours circular in the plane?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Expanding the two cosines about the minimum gives the planar energy increase <span class=\"fl-inline\">A_xb_x^2 k_x^2+A_yb_y^2 k_y^2</span> to quadratic order. A circle requires the same coefficient in both directions.</p><span class=\"fl-display\">A_xb_x^2=A_yb_y^2\\quad\\Longrightarrow\\quad\\frac{b_x}{b_y}=\\sqrt{\\frac{A_y}{A_x}}=\\frac1{\\sqrt2}.</span><p>This equalizes the two effective masses near the minimum. Higher powers of the wave numbers can still distort the contour farther out.</p>"
   },
   {
    "body": "<p>Take all <span class=\"fl-inline\">A_i&gt;0</span>. At <span class=\"fl-inline\">(k_x b_x,k_y b_y,k_z b_z)=(\\pi,0,0)</span> the group velocity vanishes. Is this a band edge? What happens to energy for small displacements along <span class=\"fl-inline\">x</span> and <span class=\"fl-inline\">y</span>?</p>",
    "heading": "Self-check - A saddle in the band",
    "kind": "check",
    "answer": "<p>The curvature signs are <span class=\"fl-inline\">(-,+,+)</span>. Moving along <span class=\"fl-inline\">x</span> lowers the energy while moving along <span class=\"fl-inline\">y</span> raises it. The point is a saddle. A single scalar effective mass would miss these opposite signs.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Other states in a lattice",
  "page": 9,
  "groups": [
   {
    "body": "<p>Why does one periodic crystal support several bands, gaps, electron-like states, and hole-like descriptions?</p>"
   },
   {
    "body": "<p>Retain several orbitals per unit cell. Each wave vector now labels a small matrix whose eigenvalues form bands <span class=\"fl-inline\">E_s(\\mathbf k)</span>. A reciprocal-lattice shift <span class=\"fl-inline\">\\mathbf G</span> leaves the site phases unchanged. Spin and the number of bands determine how many distinct states can be filled.</p><span class=\"fl-display\">E_s(\\mathbf k)=E_s^{(0)}+\\Delta_s(\\mathbf k),\\quad\\Delta_s(\\mathbf k+\\mathbf G)=\\Delta_s(\\mathbf k),\\quad\\mathbf v_s=\\frac1\\hbar \\nabla _{\\mathbf k}E_s</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Each retained orbital supplies one Bloch combination at each allowed <span class=\"fl-inline\">\\mathbf k</span>. When two compatible bare levels coincide at <span class=\"fl-inline\">E_*</span>, coupling <span class=\"fl-inline\">V</span> splits the pair.</p><span class=\"fl-display\">\\det\\begin{pmatrix}E_*-E&amp;V\\\\V^*&amp;E_*-E\\end{pmatrix}=0,\\qquad E=E_*\\pm|V|.</span><p>This opens a local gap <span class=\"fl-inline\">2|V|</span>. A gap over the entire crystal spectrum also requires that no other wave vector or band supplies states in that energy interval.</p><p><b>Filling the band.</b> In the ordinary band-velocity model, integrating <span class=\"fl-inline\">\\nabla_{\\mathbf k}E_s</span> over a complete periodic zone gives zero. All allowed states, including each allowed spin, are occupied. A small shift of the full distribution cannot create a net intraband drift.</p><p>Removing an electron of velocity <span class=\"fl-inline\">\\mathbf v_e</span> subtracts its contribution <span class=\"fl-inline\">-e\\mathbf v_e/\\mathcal V</span> to current density in volume <span class=\"fl-inline\">\\mathcal V</span>. Relative to the full band,</p><span class=\"fl-display\">\\Delta\\mathbf j=+\\frac{e\\mathbf v_e}{\\mathcal V},\\qquad \\mathbf k_h=-\\mathbf k_e</span><p>up to a reciprocal vector. With hole energy measured down from the valence maximum, <span class=\"fl-inline\">E_h(\\mathbf k_h)=E_v-E_e(-\\mathbf k_h)</span>, the hole has that same velocity and opposite energy curvature. Near a maximum this gives a positive hole mass. Several maxima require a valley label as well.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Bands are collective stationary states of the entire periodic lattice, not broadened classical paths. Hole language packages the motion of many occupied electron states into the dynamics of the missing state.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Count one Bloch state per cell per retained orbital before spin, confirm velocity cancellation for k and minus k in a filled symmetric band, and locate gaps only after all coupled bands are diagonalized.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The chapter's qualitative multiband picture omits detailed chemical bonding, electron-electron interactions, spin-orbit coupling, and self-consistent electrostatics.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A hole is not an additional positron inside the solid; it is an efficient quasiparticle description of an unoccupied state in an otherwise filled band.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Valence and conduction bands, optical gaps, holes, and material-specific effective masses extend the one-orbital lattice model.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>In a simplified one-dimensional crystal two independent bands have energies in eV given by <span class=\"fl-inline\">E_1=-2\\cos(kb)</span> and <span class=\"fl-inline\">E_2=4+\\cos(kb)</span>. Find the smallest energy needed to promote an electron from a filled lower band to the empty upper band.</p><p>The lower band reaches its maximum of 2 eV at <span class=\"fl-inline\">kb=\\pi</span>. The upper band has its minimum of 3 eV there too. Hence the band gap is <span class=\"fl-inline\">3-2=1</span> eV. At a fixed wave number the vertical separation is</p><span class=\"fl-display\">E_2-E_1=4+3\\cos(kb),</span><p>whose minimum is also 1 eV. The two relevant edges lie at the same crystal momentum, so a photon with negligible momentum can satisfy this part of the transition kinematics.</p>",
    "heading": "Worked example - Testing for a gap between two bands",
    "kind": "example"
   },
   {
    "body": "<p>Change the upper band to <span class=\"fl-inline\">4-\\cos(kb)</span>. What happens to the edge gap and to the minimum vertical transition energy?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>The upper minimum moves to <span class=\"fl-inline\">kb=0</span> and remains at <span class=\"fl-inline\">3\\,\\mathrm{eV}</span>. The lower maximum is <span class=\"fl-inline\">2\\,\\mathrm{eV}</span> at <span class=\"fl-inline\">kb=\\pi</span>, so the edge gap is still <span class=\"fl-inline\">1\\,\\mathrm{eV}</span>. A vertical transition must use a common wave number.</p><span class=\"fl-display\">E_2(k)-E_1(k)=[4-\\cos(kb)+2\\cos(kb)]\\,\\mathrm{eV}=[4+\\cos(kb)]\\,\\mathrm{eV}.</span><p>The minimum vertical cost is <span class=\"fl-inline\">3\\,\\mathrm{eV}</span> at <span class=\"fl-inline\">kb=\\pi</span>. A transition across the smaller gap needs a source of crystal momentum, such as a phonon.</p>"
   },
   {
    "body": "<p>An electron with band velocity <span class=\"fl-inline\">-v\\hat{\\mathbf x}</span> is removed from a filled band. What is the direction of conventional current from the remaining states? What if the opposite-velocity state is also emptied?</p>",
    "heading": "Self-check - The current of a missing electron",
    "kind": "check",
    "answer": "<p>The removed electron contributed <span class=\"fl-inline\">+ev\\hat{\\mathbf x}/\\mathcal V</span>, so the remaining current points toward <span class=\"fl-inline\">-x</span>. The hole gives the same answer with charge <span class=\"fl-inline\">+e</span>. Removing the opposite-velocity electron as well restores zero net current.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Scattering from imperfections in the lattice",
  "page": 11,
  "groups": [
   {
    "body": "<p>How does one changed site energy reflect and transmit an otherwise stationary lattice wave?</p>"
   },
   {
    "body": "<p>Let one site, <span class=\"fl-inline\">n=0</span>, have energy <span class=\"fl-inline\">E_0+F</span>. Use identical leads with hopping <span class=\"fl-inline\">-A</span>, <span class=\"fl-inline\">A&gt;0</span>, and an incoming wave of unit amplitude with <span class=\"fl-inline\">0&lt;kb&lt;\\pi</span>. The real shift <span class=\"fl-inline\">F</span> can have either sign. Normalize outgoing currents to the incident current.</p><span class=\"fl-display\">C_n=e^{iknb}+\\beta  e^{-iknb}\\ (n&lt;0),\\quad C_n=\\gamma  e^{iknb}\\ (n&gt;0),\\quad\\beta =\\frac{-F}{F-2iA\\sin (kb)},\\quad\\gamma =1+\\beta</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The unperturbed equations at sites <span class=\"fl-inline\">-1</span> and <span class=\"fl-inline\">1</span> continue the two lead solutions to the same defect amplitude, <span class=\"fl-inline\">C_0=1+\\beta=\\gamma</span>. Apply the equation at site zero using <span class=\"fl-inline\">E-E_0=-2A\\cos(kb)</span>.</p><span class=\"fl-display\">\\begin{aligned}(-2A\\cos kb-F)\\gamma&amp;=-A(C_{-1}+C_1),\\\\ 2iA\\sin(kb)\\,\\beta&amp;=F(1+\\beta).\\end{aligned}</span><p>Solving gives the stated amplitudes. Each outgoing mode has the incident speed magnitude here, so the reflected and transmitted current fractions are</p><span class=\"fl-display\">R=|\\beta|^2=\\frac{F^2}{F^2+4A^2\\sin^2(kb)},\\qquad T=|\\gamma|^2=1-R.</span><p><b>Checks.</b> For a weak defect away from a band edge, <span class=\"fl-inline\">\\beta</span> and the transmitted phase change linearly in <span class=\"fl-inline\">F</span>, while <span class=\"fl-inline\">R</span> starts quadratically. Two weak scatterers can therefore produce phase-sensitive interference.</p><p>Flux conservation follows from Hermiticity. Matching <span class=\"fl-inline\">C_0</span> alone does not establish it. For different leads, transmitted probability current includes the outgoing-to-incoming group speed ratio in the same density normalization. A negative imaginary site energy models loss and reduces <span class=\"fl-inline\">R+T</span> below one.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Reflection is interference produced by a local mismatch. Even a weak defect is highly reflective near a band edge because the group velocity and current scale vanish there.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Set <i>F=0</i> and recover <i>β=0</i>, <i>γ=1</i>. Take <i>|F|&gt;&gt; A</i> and recover nearly complete reflection. Verify <i>R+T=1</i> and the phase-sensitive amplitude relation <i>γ=1+β</i>.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The calculation treats one static elastic defect. Inelastic phonons, many defects, absorption, and higher-dimensional scattering need additional channels and velocity factors.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Transmission probability is not generally just the squared transmitted amplitude when incoming and outgoing group velocities differ; equality here follows from using the same band and k magnitude.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Impurity resistance, coherent backscattering, defect spectroscopy, and transfer-matrix methods build on this matching calculation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-13T-12-14.webp\" alt=\"Impurity Scattering · reflected · a changed site energy creates coherent reflected and transmitted amplitudes\"></button><figcaption>One changed site produces coherent incident, reflected, and transmitted waves.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>A wave with <span class=\"fl-inline\">kb=\\pi/2</span> encounters a single site shifted by <span class=\"fl-inline\">F=+2A</span> or <span class=\"fl-inline\">F=-2A</span>, with <span class=\"fl-inline\">A&gt;0</span>. Can a measurement of transmitted intensity alone distinguish the two?</p><p>Use <span class=\"fl-inline\">\\gamma=1+\\beta</span> and combine terms to get</p><span class=\"fl-display\">\\gamma=\\frac{-2iA\\sin(kb)}{F-2iA\\sin(kb)}.</span><p>At the specified wave number the two cases give <span class=\"fl-inline\">\\gamma_+=(1-i)/2</span> and <span class=\"fl-inline\">\\gamma_-=(1+i)/2</span>. Both transmit probability <span class=\"fl-inline\">1/2</span> because the incoming and outgoing group velocities are identical. The phase shifts are opposite, <span class=\"fl-inline\">-\\pi/4</span> and <span class=\"fl-inline\">+\\pi/4</span>. Interference with a coherent reference can distinguish them.</p>",
    "heading": "Worked example - Distinguishing a raised site from a lowered site",
    "kind": "example"
   },
   {
    "body": "<p>Combine the transmitted wave with a reference of amplitude <span class=\"fl-inline\">i</span> in the same units before a common normalization factor. Which defect gives the stronger signal and by what ratio?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Add the reference before taking the squared magnitude. For the raised site the imaginary parts partially cancel, while for the lowered site they reinforce.</p><span class=\"fl-display\">I_+=\\left|\\frac{1-i}{2}+i\\right|^2=\\frac12,\\qquad I_-=\\left|\\frac{1+i}{2}+i\\right|^2=\\frac52.</span><p>The lowered site gives <span class=\"fl-inline\">I_-/I_+=5</span> times the signal. These are relative intensities. Common splitter factors cancel in their ratio and are needed to turn the outputs into probabilities.</p>"
   },
   {
    "body": "<p>At fixed <span class=\"fl-inline\">F\\ne0</span>, how do <span class=\"fl-inline\">R</span> and <span class=\"fl-inline\">T</span> behave as <span class=\"fl-inline\">kb</span> approaches zero from above? Does taking <span class=\"fl-inline\">F</span> to zero first give the same limit?</p>",
    "heading": "Self-check - Detecting the strength of a defect",
    "kind": "check",
    "answer": "<p>At fixed defect strength, <span class=\"fl-inline\">\\sin(kb)\\to0</span> gives <span class=\"fl-inline\">R\\to1</span> and <span class=\"fl-inline\">T\\to0</span>. At any fixed interior wave number, removing the defect gives <span class=\"fl-inline\">R=0</span> and <span class=\"fl-inline\">T=1</span>. The limits differ. At the exact band edge the incident group velocity vanishes, so these are limits of flux ratios.</p>"
   }
  ]
 },
 {
  "id": "7",
  "title": "Trapping by a lattice imperfection",
  "page": 12,
  "groups": [
   {
    "body": "<p>When can the same local imperfection support a normalizable stationary state outside the allowed band?</p>"
   },
   {
    "body": "<p>Use an infinite chain with spacing <span class=\"fl-inline\">b</span> and hopping <span class=\"fl-inline\">-A</span> for <span class=\"fl-inline\">A&gt;0</span>. Lower the energy of site zero by <span class=\"fl-inline\">|F|</span>, so <span class=\"fl-inline\">F&lt;0</span>. A trapped electron must have finite total probability. Choose equal tails on the two sides with decay constant <span class=\"fl-inline\">\\kappa&gt;0</span>.</p><span class=\"fl-display\">E_b=E_0-\\sqrt{4A^2+F^2}\\quad(F&lt;0),\\quad C_n=C_0e^{-\\kappa|n|b},\\quad |C_0|^2=\\tanh(\\kappa b)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Write <span class=\"fl-inline\">u=\\kappa b</span> and <span class=\"fl-inline\">C_n=C_0e^{-u|n|}</span>. A site in the right tail has one neighbor larger by <span class=\"fl-inline\">e^u</span> and one smaller by <span class=\"fl-inline\">e^{-u}</span>. Both neighbors of the central site are smaller. The two lattice equations give</p><span class=\"fl-display\">\\begin{aligned} E_b-E_0&amp;=-2A\\cosh u,\\\\ E_b-E_0&amp;=F-2Ae^{-u}.\\end{aligned}</span><p>Subtract to obtain <span class=\"fl-inline\">F=-2A\\sinh u</span>. Eliminating <span class=\"fl-inline\">u</span> puts the energy below <span class=\"fl-inline\">E_0-2A</span>. Measuring the tail therefore predicts both the shift <span class=\"fl-inline\">F</span> and the bound energy for known <span class=\"fl-inline\">A</span>.</p><p><b>Normalize both tails.</b> Set <span class=\"fl-inline\">q=e^{-2u}</span>. Count the center once and every other distance twice.</p><span class=\"fl-display\">1=|C_0|^2\\left(1+2\\frac{q}{1-q}\\right),\\qquad |C_0|^2=\\frac{1-q}{1+q}=\\tanh u.</span><p>For <span class=\"fl-inline\">u\\ll1</span> only a fraction about <span class=\"fl-inline\">u</span> sits at the defect. For <span class=\"fl-inline\">u\\gg1</span> the central probability tends to one. Each boundary of a finite chain must be many amplitude decay lengths <span class=\"fl-inline\">1/\\kappa</span> away for this infinite-chain estimate to apply.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A bound state is the analytic continuation of lattice waves to complex wave number, with normalizability selecting the decaying rather than growing branch.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Confirm the energy is below the band, the amplitude decays on both sides, the weak-defect energy approaches the lower edge, and stronger attraction deepens and localizes the state.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A single-site model cannot predict chemical reconstruction or several bound orbitals at a real defect. Finite chains also hybridize a shallow state with boundaries.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>An energy outside the band is not sufficient by itself; the associated spatial solution must decay in both directions and satisfy the defect equation.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Donor and acceptor localization, defect states, waveguide modes, and discrete bound-state engineering use the same recurrence logic.</p>",
    "heading": "Applications"
   },
   {
    "body": "<p>A bound state centered at a lowered site has amplitudes <span class=\"fl-inline\">C_n=C_0 r^{|n|}</span> with real <span class=\"fl-inline\">0&lt;r&lt;1</span>. The first neighbor has one quarter of the central probability. What fraction of the electron probability lies on the central site and its nearest pair of neighbors?</p><p>The probability ratio fixes <span class=\"fl-inline\">r^2=1/4</span>, so the amplitude ratio is <span class=\"fl-inline\">1/2</span>. Sum the central probability and both geometric tails to normalize.</p><span class=\"fl-display\">1=|C_0|^2\\left(1+\\frac{2r^2}{1-r^2}\\right).</span><p>Thus <span class=\"fl-inline\">|C_0|^2=3/5</span>. Each first neighbor carries <span class=\"fl-inline\">3/20</span>, and the central three sites carry <span class=\"fl-inline\">3/5+2(3/20)=0.90</span>. The infinite chain still has ten percent of the probability beyond these sites.</p>",
    "heading": "Worked example - Measuring localization from neighboring probabilities",
    "kind": "example"
   },
   {
    "body": "<p>Using the uniform lattice equation away from the defect, find the energy for <span class=\"fl-inline\">r=1/2</span>. How far below the band does it lie?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>At a site on the positive tail, neighboring amplitudes are <span class=\"fl-inline\">rC_n</span> and <span class=\"fl-inline\">C_n/r</span>. Hence <span class=\"fl-inline\">E=E_0-A(r+1/r)=E_0-2.5A</span>. This lies <span class=\"fl-inline\">0.5A</span> below the lower edge <span class=\"fl-inline\">E_0-2A</span> for positive hopping strength <span class=\"fl-inline\">A</span>.</p>"
   },
   {
    "body": "<p>Define the positive binding energy as the distance below the bottom of the band. For <span class=\"fl-inline\">|F|\\ll A</span>, does doubling <span class=\"fl-inline\">|F|</span> double that binding energy? What happens to the central probability?</p>",
    "heading": "Self-check - The binding energy of a shallow trap",
    "kind": "check",
    "answer": "<p>Rationalize the difference of the two energies to find</p><span class=\"fl-display\">(E_0-2A)-E_b=\\frac{F^2}{\\sqrt{4A^2+F^2}+2A}\\simeq\\frac{F^2}{4A}.</span><p>So doubling a weak shift roughly quadruples the binding energy. The central probability <span class=\"fl-inline\">\\tanh u=|F|/\\sqrt{4A^2+F^2}</span> starts linearly in <span class=\"fl-inline\">|F|</span> and roughly doubles.</p>"
   }
  ]
 },
 {
  "id": "8",
  "title": "Scattering amplitudes and bound states",
  "page": 13,
  "groups": [
   {
    "body": "<p>Why do poles of the scattering amplitude encode localized states, and how must analytic branches be interpreted?</p>"
   },
   {
    "body": "<p>Keep the outgoing-wave convention <span class=\"fl-inline\">C_n\\propto e^{ik|n|b}</span> on the two sides when continuing the scattering amplitudes to complex <span class=\"fl-inline\">k</span>. Work on a single infinite chain with hopping <span class=\"fl-inline\">-A</span> and real on-site shift <span class=\"fl-inline\">F\\ne0</span>. The first continuation below uses <span class=\"fl-inline\">F&lt;0</span>.</p><span class=\"fl-display\">F-2iA\\sin (kb)=0,\\quad k=i\\kappa\\implies|F|=2A\\sinh(\\kappa b)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>A pole is a zero of the scattering denominator where the numerator stays nonzero. At such a point the matching equations allow a nonzero solution with <b>no incident wave</b>. Insert <span class=\"fl-inline\">C_{\\pm1}=C_0e^{ikb}</span> in the defect equation and use the lead dispersion.</p><span class=\"fl-display\">-2A\\cos(kb)=F-2Ae^{ikb}\\quad\\Longrightarrow\\quad F=2iA\\sin(kb).</span><p><b>Select the decaying branch.</b> Positive <span class=\"fl-inline\">\\operatorname{Im}k</span> makes the outward amplitude decay. With <span class=\"fl-inline\">u=\\kappa b&gt;0</span>, the two relevant continuations are</p><span class=\"fl-display\">\\begin{aligned}kb=iu&amp;:\\quad F=-2A\\sinh u,\\\\ kb=\\pi+iu&amp;:\\quad F=+2A\\sinh u.\\end{aligned}</span><p>The first gives same-sign tails below the band. The second multiplies the envelope by <span class=\"fl-inline\">(-1)^n</span> and lies above the band. A growing tail cannot be normalized even if the algebraic denominator vanishes.</p><p>In complex <span class=\"fl-inline\">k</span> the amplitudes are ratios of analytic functions. Expressing them in energy introduces branches at the band edges through the inverse of <span class=\"fl-inline\">E=E_0-2A\\cos(kb)</span>. The pole position fixes the energy and decay length, while its residue sets the strength of the pole term in the amplitude.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Scattering and binding are two boundary conditions applied to one Hamiltonian. Poles provide a compact bridge between continuum response and discrete spectrum.</p>",
    "heading": "What we can measure"
   },
   {
    "body": "<p>Compute the pole residue only after choosing the physical branch, verify exponential decay, and recover the same energy as direct bound-state matching. Check that a pole approaching the band edge corresponds to a diverging localization length.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The one-channel lattice has simple analytic structure. Multiple bands, loss, and higher dimensions add thresholds, resonances, and sheet choices that require more careful complex analysis.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Not every denominator zero is automatically a physical bound state; normalizability, boundary conditions, and the correct analytic sheet remain essential.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Resonances, Green functions, impurity spectroscopy, and the general relation between S-matrix poles and bound states extend this chapter's result.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/3-13T-15-21.webp\" alt=\"Bound State Pole · localized envelope · a bound state appears as an exponentially localized solution and a scattering pole\"></button><figcaption>Analytic continuation connects a scattering pole to a decaying impurity state.</figcaption></figure>",
    "heading": "Applications"
   },
   {
    "body": "<p>An attractive defect permits a pole at <span class=\"fl-inline\">k=i\\kappa</span>. Try a raised site <span class=\"fl-inline\">F&gt;0</span> at the other band edge using <span class=\"fl-inline\">kb=\\pi+i\\kappa b</span> with <span class=\"fl-inline\">\\kappa&gt;0</span>. Is the pole compatible with decay away from the site?</p><p>The sine becomes <span class=\"fl-inline\">-i\\sinh(\\kappa b)</span>. The pole condition <span class=\"fl-inline\">F-2iA\\sin(kb)=0</span> becomes <span class=\"fl-inline\">F=2A\\sinh(\\kappa b)</span>, possible for positive <span class=\"fl-inline\">F</span> and <span class=\"fl-inline\">A</span>. Substitute in the dispersion.</p><span class=\"fl-display\">E=E_0+2A\\cosh(\\kappa b)=E_0+\\sqrt{4A^2+F^2}.</span><p>The wave falls as <span class=\"fl-inline\">(-1)^n e^{-\\kappa |n|b}</span>. The alternating sign puts it above the upper edge, while the exponential tail is square summable. A band with a finite top can therefore support a state bound to a raised site.</p>",
    "heading": "Worked example - A localized state above the band",
    "kind": "example"
   },
   {
    "body": "<p>What goes wrong if you keep the same real part of <span class=\"fl-inline\">k</span> but use the opposite imaginary sign in the outward wave on the right?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>On the right, <span class=\"fl-inline\">e^{iknb}</span> would grow as <span class=\"fl-inline\">e^{+\\kappa nb}</span> and its squared norm would diverge. The algebraic continuation of the energy alone cannot decide whether a candidate describes a physical bound state. The boundary behavior on both tails is essential.</p>"
   },
   {
    "body": "<p>Defects of strengths <span class=\"fl-inline\">+f</span> and <span class=\"fl-inline\">-f</span> with <span class=\"fl-inline\">f&gt;0</span> give equal reflection probabilities for every propagating wave. Can they bind states with equal localization lengths and different energies? What distinguishes the tails?</p>",
    "heading": "Self-check - Two poles with identical reflection probabilities",
    "kind": "check",
    "answer": "<p>The decay equation <span class=\"fl-inline\">2A\\sinh(\\kappa b)=f</span> is identical for both shifts. Their energies sit on opposite sides of the band,</p><span class=\"fl-display\">E_\\pm=E_0\\pm\\sqrt{4A^2+f^2}.</span><p>Their site probabilities agree. The ratio <span class=\"fl-inline\">C_{n+1}/C_n</span> on the right is negative for the raised site and positive for the lowered site, a distinction lost when squaring amplitudes.</p>"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 15,
  "groups": [
   {
    "body": "<p><b>Problem.</b> In a nearest-neighbor chain with real on-site energy <span class=\"fl-inline\">E_0</span> and hopping <span class=\"fl-inline\">-A</span>, derive the change of the probability at site <span class=\"fl-inline\">n</span>. How does a local absorbing term <span class=\"fl-inline\">-iW_n</span> with <span class=\"fl-inline\">W_n\\ge0</span> modify it?</p><p><b>Solution.</b> Start with <span class=\"fl-inline\">i\\hbar\\dot C_n=E_0 C_n-A(C_{n+1}+C_{n-1})</span>. The derivative of <span class=\"fl-inline\">\\rho_n=|C_n|^2</span> is <span class=\"fl-inline\">2\\operatorname{Re}(C_n^*\\dot C_n)</span>. The term proportional to <span class=\"fl-inline\">E_0</span> is purely imaginary in this product and drops out. Since <span class=\"fl-inline\">\\operatorname{Im}(C_n^*C_{n-1})=-\\operatorname{Im}(C_{n-1}^*C_n)</span>, define</p><span class=\"fl-display\">J_{n\\to n+1}=\\frac{2A}{\\hbar}\\operatorname{Im}(C_n^*C_{n+1}).</span><p>The result is <span class=\"fl-inline\">\\dot\\rho_n=J_{n-1\\to n}-J_{n\\to n+1}</span>. On a ring the sum telescopes to zero. Each bond is an outflow from one site and an inflow to its neighbor.</p><p><b>Absorber check.</b> The extra energy contributes <span class=\"fl-inline\">-W_nC_n/\\hbar</span> to <span class=\"fl-inline\">\\dot C_n</span>. The probability equation therefore gains a sink <span class=\"fl-inline\">-2W_n\\rho_n/\\hbar</span>. On a closed ring the surviving total probability decreases at the sum of these local loss rates.</p>",
    "heading": "Worked Example 1 - Neighbor-current conservation",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For site spacing <span class=\"fl-inline\">b</span> and hopping <span class=\"fl-inline\">-A</span> with <span class=\"fl-inline\">A&gt;0</span>, insert the Bloch amplitudes <span class=\"fl-inline\">C_n=C_0e^{iknb}</span> into the stationary lattice equation. Find the energy band and add hopping <span class=\"fl-inline\">-A_2</span> to the next-nearest sites.</p><p><b>Solution.</b> The neighboring amplitudes differ from <span class=\"fl-inline\">C_n</span> by phases <span class=\"fl-inline\">e^{ikb}</span> and <span class=\"fl-inline\">e^{-ikb}</span>. The recurrence becomes</p><span class=\"fl-display\">EC_n=E_0 C_n-A(e^{ikb}+e^{-ikb})C_n.</span><p>Cancel the common amplitude to obtain <span class=\"fl-inline\">E(k)=E_0-2A\\cos(kb)</span>. The in-phase state <span class=\"fl-inline\">k=0</span> has energy <span class=\"fl-inline\">E_0-2A</span> and the alternating state <span class=\"fl-inline\">k=\\pi/b</span> has <span class=\"fl-inline\">E_0+2A</span>. The band width is <span class=\"fl-inline\">4A</span>.</p><p><b>Extension.</b> The sites <span class=\"fl-inline\">n\\pm2</span> give the phases <span class=\"fl-inline\">e^{\\pm2ikb}</span>, so</p><span class=\"fl-display\">E(k)=E_0-2A\\cos(kb)-2A_2\\cos(2kb).</span><p>Both original edge values shift by <span class=\"fl-inline\">-2A_2</span>, while the value at <span class=\"fl-inline\">kb=\\pi/2</span> shifts by <span class=\"fl-inline\">+2A_2</span>. Stronger longer-range hopping can change where the extrema occur.</p>",
    "heading": "Worked Example 2 - Cosine dispersion",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Quantize <span class=\"fl-inline\">k</span> for a ring of <span class=\"fl-inline\">N</span> equally spaced sites with one orbital per site and fixed spin. Count the states and compare with an open chain of the same size.</p><p><b>Solution.</b> The condition <span class=\"fl-inline\">C_{n+N}=C_n</span> applied to <span class=\"fl-inline\">C_n\\propto e^{iknb}</span> gives</p><span class=\"fl-display\">e^{ikNb}=1,\\quad k_m=\\frac{2\\pi m}{Nb}.</span><p>Increasing <span class=\"fl-inline\">m</span> by <span class=\"fl-inline\">N</span> adds <span class=\"fl-inline\">2\\pi/b</span> to <span class=\"fl-inline\">k</span>. The extra phase at site <span class=\"fl-inline\">n</span> is <span class=\"fl-inline\">e^{2\\pi i n}=1</span>, so <span class=\"fl-inline\">m=0,\\ldots,N-1</span> supplies exactly <span class=\"fl-inline\">N</span> distinct columns. Distinct columns are orthogonal by the finite geometric sum.</p><p><b>Open chain.</b> For sites <span class=\"fl-inline\">1,\\ldots,N</span> omit the outside neighbors by imposing <span class=\"fl-inline\">C_0=C_{N+1}=0</span>. The standing waves <span class=\"fl-inline\">C_n\\propto\\sin(knb)</span> then require</p><span class=\"fl-display\">k_j=\\frac{j\\pi}{(N+1)b},\\quad j=1,\\ldots,N.</span><p>The boundary condition changes the permitted waves but leaves the dimension equal to <span class=\"fl-inline\">N</span>. The choice <span class=\"fl-inline\">j=0</span> would give the zero column.</p>",
    "heading": "Worked Example 3 - Finite-ring wave numbers",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Near each edge of <span class=\"fl-inline\">E(k)=E_0-2A\\cos(kb)</span> with <span class=\"fl-inline\">A&gt;0</span>, approximate the dispersion by a parabola. Determine the effective mass, including its sign.</p><p><b>Solution.</b> Near <span class=\"fl-inline\">k=0</span>, <span class=\"fl-inline\">\\cos(kb)\\simeq1-(kb)^2/2</span>. Thus</p><span class=\"fl-display\">E(k)\\simeq E_0-2A+Ab^2k^2.</span><p>Match the quadratic term to <span class=\"fl-inline\">\\hbar^2 k^2/(2m^*)</span>. At the lower edge <span class=\"fl-inline\">m^*=\\hbar^2/(2Ab^2)&gt;0</span>. An action squared divided by an energy times a length squared has units of mass.</p><p><b>Upper edge.</b> Put <span class=\"fl-inline\">k=\\pi/b+q</span> with <span class=\"fl-inline\">|qb|\\ll1</span>. Since <span class=\"fl-inline\">\\cos(\\pi+qb)=-\\cos(qb)</span>,</p><span class=\"fl-display\">E(k)\\simeq E_0+2A-Ab^2q^2.</span><p>The effective mass is now <span class=\"fl-inline\">-\\hbar^2/(2Ab^2)</span>. In semiclassical motion <span class=\"fl-inline\">\\hbar\\dot k=F</span> and <span class=\"fl-inline\">v=E'(k)/\\hbar</span>, so negative curvature makes the velocity change opposite to a small applied force.</p>",
    "heading": "Worked Example 4 - Effective mass",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the maximum group speed of a narrow packet in the band <span class=\"fl-inline\">E_0-2A\\cos(kb)</span>. Does the same maximum necessarily occur at the same <span class=\"fl-inline\">k</span> when hopping to sites two cells away is included?</p><p><b>Solution.</b> Differentiate the dispersion and divide by <span class=\"fl-inline\">\\hbar</span>.</p><span class=\"fl-display\">v_g=\\frac{2Ab}{\\hbar}\\sin(kb).</span><p>For <span class=\"fl-inline\">A&gt;0</span> the greatest magnitude is <span class=\"fl-inline\">2Ab/\\hbar</span>, attained at <span class=\"fl-inline\">kb=\\pm\\pi/2</span> in the first zone. The two choices give opposite directions. Both band edges have zero velocity because the corresponding energy slopes vanish.</p><p><b>Longer-range check.</b> Adding <span class=\"fl-inline\">-2A_2\\cos(2kb)</span> to the energy changes the velocity to</p><span class=\"fl-display\">v_g=\\frac{2b}{\\hbar}[A\\sin(kb)+2A_2\\sin(2kb)].</span><p>An interior extremum now requires <span class=\"fl-inline\">A\\cos(kb)+4A_2\\cos(2kb)=0</span>. At <span class=\"fl-inline\">kb=\\pi/2</span> this equals <span class=\"fl-inline\">-4A_2</span>, so any nonzero <span class=\"fl-inline\">A_2</span> shifts the extremum. The nearest-neighbor speed bound belongs to that particular dispersion.</p>",
    "heading": "Worked Example 5 - Maximum lattice speed",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An orthorhombic lattice has energy <span class=\"fl-inline\">E=E_0-2\\sum_i A_i\\cos(k_i b_i)</span> with axes <span class=\"fl-inline\">i=x,y,z</span>. Find the group-velocity components and the effective mass tensor near the lower edge for positive <span class=\"fl-inline\">A_i</span>.</p><p><b>Solution.</b> Differentiate one term at a time. Each <span class=\"fl-inline\">k_i</span> appears only in its own cosine.</p><span class=\"fl-display\">v_i=\\frac1\\hbar\\frac{\\partial E}{\\partial k_i}</span><span class=\"fl-display\">=\\frac{2A_i b_i}{\\hbar}\\sin(k_i b_i).</span><p>With <span class=\"fl-inline\">k_y=k_z=0</span> the velocity lies along <span class=\"fl-inline\">x</span>. With two nonzero components the vector need not be parallel to <span class=\"fl-inline\">\\mathbf k</span> because the slopes can differ between axes.</p><p><b>Principal axes.</b> For small <span class=\"fl-inline\">|k_i b_i|</span> the energy above the minimum is <span class=\"fl-inline\">\\sum_i A_i b_i^2 k_i^2</span>. Thus the inverse mass tensor is diagonal in these axes.</p><span class=\"fl-display\">(M^{-1})_{ij}=\\frac{2A_i b_i^2}{\\hbar^2}\\delta_{ij}.</span><p>If a laboratory frame has mixed second derivatives, diagonalize the symmetric curvature matrix with an orthogonal rotation. Its eigenvectors give the principal axes and its eigenvalues divided by <span class=\"fl-inline\">\\hbar^2</span> give the inverse principal masses.</p>",
    "heading": "Worked Example 6 - Anisotropic packet",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A real defect raises the on-site energy at <span class=\"fl-inline\">n=0</span> by <span class=\"fl-inline\">F</span> in a chain with hopping <span class=\"fl-inline\">-A</span>. Find the reflected and transmitted fractions for a unit incident Bloch amplitude with <span class=\"fl-inline\">0&lt;kb&lt;\\pi</span>.</p><p><b>Solution.</b> Put <span class=\"fl-inline\">u=kb</span>. The left wave is <span class=\"fl-inline\">e^{inu}+\\beta e^{-inu}</span> and the right wave is <span class=\"fl-inline\">\\gamma e^{inu}</span>. The recurrences next to the defect give a common amplitude <span class=\"fl-inline\">C_0=1+\\beta=\\gamma</span>. At the defect use <span class=\"fl-inline\">E-E_0=-2A\\cos u</span> to obtain</p><span class=\"fl-display\">(F+2A\\cos u)C_0=A(C_{-1}+C_1).</span><p>Substituting the two waves gives <span class=\"fl-inline\">F(1+\\beta)=2iA\\beta\\sin u</span>. Thus</p><span class=\"fl-display\">\\beta=\\frac{-F}{F-2iA\\sin u},\\quad</span><span class=\"fl-display\">\\gamma=\\frac{-2iA\\sin u}{F-2iA\\sin u}.</span><p>The identical leads have equal speed magnitudes, so the flux ratios are</p><span class=\"fl-display\">R=\\frac{F^2}{F^2+4A^2\\sin^2u},\\quad T=1-R.</span><p><b>Check.</b> With <span class=\"fl-inline\">F=0</span> all the flux passes. As <span class=\"fl-inline\">|F|\\to\\infty</span> it all reflects. For different leads and amplitudes normalized to equal probability density, include the ratio of outgoing to incident speeds in <span class=\"fl-inline\">T=(v_R/v_L)|\\gamma|^2</span>.</p>",
    "heading": "Worked Example 7 - Single-defect reflection",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Approach the lower band edge <span class=\"fl-inline\">k\\to0^+</span> for a fixed nonzero defect energy <span class=\"fl-inline\">F</span>. Compare with removing the defect first, and with scaling <span class=\"fl-inline\">F</span> in proportion to <span class=\"fl-inline\">k</span>.</p><p><b>Solution.</b> At small <span class=\"fl-inline\">kb</span> use <span class=\"fl-inline\">\\sin(kb)\\simeq kb</span> in the reflection coefficient. This gives</p><span class=\"fl-display\">R\\simeq\\frac{F^2}{F^2+4A^2 k^2b^2}.</span><p>For fixed <span class=\"fl-inline\">F\\ne0</span>, <span class=\"fl-inline\">R</span> tends to one and <span class=\"fl-inline\">T</span> tends to zero. The incident speed also tends to zero, so these are limits of flux ratios taken inside the band. If the defect is removed at any interior <span class=\"fl-inline\">k</span> first, <span class=\"fl-inline\">R</span> is identically zero.</p><p><b>Joint limit.</b> Choose <span class=\"fl-inline\">F=2A\\eta kb</span> with a fixed dimensionless <span class=\"fl-inline\">\\eta</span>. Cancel the common factor <span class=\"fl-inline\">4A^2 k^2b^2</span> to find</p><span class=\"fl-display\">R\\longrightarrow\\frac{\\eta^2}{1+\\eta^2},\\qquad</span><span class=\"fl-display\">T\\longrightarrow\\frac{1}{1+\\eta^2}.</span><p>For <span class=\"fl-inline\">\\eta=1</span> half the incident flux reflects. The limiting answer depends on the path to the joint zero.</p>",
    "heading": "Worked Example 8 - Band-edge reflection",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A negative defect <span class=\"fl-inline\">F&lt;0</span> produces a localized state <span class=\"fl-inline\">C_n=C_0e^{-\\kappa b|n|}</span> with <span class=\"fl-inline\">\\kappa&gt;0</span>. Eliminate the decay constant to find the energy and normalize the state.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">u=\\kappa b</span>. Away from the defect the two neighbors have relative factors <span class=\"fl-inline\">e^{\\pm u}</span>, giving <span class=\"fl-inline\">E=E_0-2A\\cosh u</span>. At site zero both neighbors have relative factor <span class=\"fl-inline\">e^{-u}</span>, giving <span class=\"fl-inline\">E=E_0+F-2Ae^{-u}</span>. Subtracting the equations yields</p><span class=\"fl-display\">F=-2A\\sinh u,\\qquad</span><span class=\"fl-display\">E=E_0-\\sqrt{4A^2+F^2}.</span><p>Here <span class=\"fl-inline\">\\cosh u=\\sqrt{1+\\sinh^2u}</span> is positive. The energy lies below <span class=\"fl-inline\">E_0-2A</span> and approaches that edge as <span class=\"fl-inline\">F\\to0^-</span>.</p><p><b>Normalization.</b> Site zero occurs once and every positive distance occurs twice. Put <span class=\"fl-inline\">r=e^{-u}</span> and sum the geometric tail.</p><span class=\"fl-display\">1=|C_0|^2\\left(1+\\frac{2r^2}{1-r^2}\\right),</span><span class=\"fl-display\">|C_0|^2=\\frac{1-r^2}{1+r^2}=\\tanh u.</span><p>For a weak defect <span class=\"fl-inline\">u</span> becomes small and the probability spreads over many sites.</p>",
    "heading": "Worked Example 9 - Attractive bound energy",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Continue the scattering denominator <span class=\"fl-inline\">F-2iA\\sin(kb)</span> to a complex wave number. Show when its zero corresponds to a decaying state, and locate the corresponding state for <span class=\"fl-inline\">F&gt;0</span>.</p><p><b>Solution.</b> An outgoing wave on either side has spatial factor <span class=\"fl-inline\">e^{ikb|n|}</span>. Set <span class=\"fl-inline\">k=i\\kappa</span> with <span class=\"fl-inline\">\\kappa&gt;0</span> for decay and write <span class=\"fl-inline\">u=\\kappa b</span>. The identity <span class=\"fl-inline\">\\sin(iu)=i\\sinh u</span> makes the pole condition</p><span class=\"fl-display\">F+2A\\sinh u=0.</span><p>This is the attractive-defect condition. At the pole the homogeneous matching equations admit a nonzero solution with no incoming wave. A negative <span class=\"fl-inline\">\\kappa</span> would instead give growing tails and cannot describe a normalizable state.</p><p><b>Repulsive defect.</b> Put <span class=\"fl-inline\">kb=\\pi+iu</span>. Now <span class=\"fl-inline\">\\sin(kb)=-i\\sinh u</span>, so <span class=\"fl-inline\">F=2A\\sinh u&gt;0</span>. The amplitudes alternate in sign as <span class=\"fl-inline\">(-1)^n e^{-u|n|}</span>. Since <span class=\"fl-inline\">\\cos(\\pi+iu)=-\\cosh u</span>,</p><span class=\"fl-display\">E=E_0+2A\\cosh u</span><span class=\"fl-display\">=E_0+\\sqrt{4A^2+F^2}.</span><p>The localized state is above the band, which is possible here because the propagating band has an upper edge.</p>",
    "heading": "Worked Example 10 - Pole-to-state check",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Remove one electron with wave number <span class=\"fl-inline\">k_e</span> from a completely filled inversion-symmetric band. Find the change in charge and current. How would the answer change for a band that already carried a current?</p><p><b>Solution.</b> Since <span class=\"fl-inline\">E(k)=E(-k)</span>, the group velocities obey <span class=\"fl-inline\">v(-k)=-v(k)</span>. In a filled band each pair cancels in the current sum. With <span class=\"fl-inline\">e&gt;0</span> the removed electron contributed charge <span class=\"fl-inline\">-e</span> and current density <span class=\"fl-inline\">-ev(k_e)/\\mathcal V</span> in normalization volume <span class=\"fl-inline\">\\mathcal V</span>. Removing it changes the totals by</p><span class=\"fl-display\">\\Delta Q=+e,\\qquad</span><span class=\"fl-display\">\\Delta j=\\frac{e\\,v(k_e)}{\\mathcal V}.</span><p>A positive hole moving at <span class=\"fl-inline\">v(k_e)</span> accounts for the change. Assigning hole wave number <span class=\"fl-inline\">k_h=-k_e</span> agrees with removing the electron's crystal momentum.</p><p><b>Distribution check.</b> If the original occupation <span class=\"fl-inline\">f(k)</span> is asymmetric, compute the initial current <span class=\"fl-inline\">j_0=-(e/\\mathcal V)\\sum_k f(k)v(k)</span>. Removing an occupied state adds the same <span class=\"fl-inline\">\\Delta j</span> to <span class=\"fl-inline\">j_0</span>. The single missing state alone no longer accounts for the whole current.</p>",
    "heading": "Worked Example 11 - Hole velocity",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> What makes a lattice state a Bloch state?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In this one-orbital chain, translating by one cell gives <span class=\"fl-inline\">C_{n+1}=e^{ikb}C_n</span> with the same phase factor at every site. A second translation multiplies by the same factor again. Equal site probabilities alone would not ensure that fixed phase relation.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why do <span class=\"fl-inline\">k</span> and <span class=\"fl-inline\">k+2\\pi/b</span> describe the same lattice amplitudes?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> At site <span class=\"fl-inline\">x_n=nb</span> the extra phase is <span class=\"fl-inline\">e^{i(2\\pi/b)nb}=e^{2\\pi in}=1</span>. The sampled amplitudes coincide at every integer site. One interval of wave numbers of width <span class=\"fl-inline\">2\\pi/b</span> therefore contains one representative of each phase pattern.</p>"
   },
   {
    "body": "<p><b>Question.</b> What controls a packet's center velocity?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Neighboring components in a narrow packet accumulate time phase at slightly different rates. Tracking their interference maximum gives <span class=\"fl-inline\">\\mathbf v_g=\\nabla_{\\mathbf k}E/\\hbar</span>. At a band extremum the gradient vanishes, even if the central wave number is nonzero.</p>"
   },
   {
    "body": "<p><b>Question.</b> What does negative effective mass mean?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Near a band maximum the curvature <span class=\"fl-inline\">E''(k)</span> is negative. Under a weak force the band velocity changes at rate <span class=\"fl-inline\">F E''(k)/\\hbar^2</span>, opposite to the force. The negative sign describes this response within the band. The electron's rest mass has not changed.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why does a completely filled inversion-symmetric band have zero ordinary group-velocity current?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Each occupied state of velocity <span class=\"fl-inline\">v(k)</span> has an occupied partner of velocity <span class=\"fl-inline\">-v(k)</span>. Sliding the entire filled distribution through a periodic zone simply relabels those states. Empty states in a partially occupied band allow an imbalance of velocities to develop.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why must the scattering amplitudes obey <span class=\"fl-inline\">\\gamma=1+\\beta</span> at a single on-site defect?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The left recurrence at site <span class=\"fl-inline\">-1</span> fixes the amplitude at site zero to the incident plus reflected value <span class=\"fl-inline\">1+\\beta</span>. The right recurrence at site <span class=\"fl-inline\">+1</span> fixes that same amplitude to <span class=\"fl-inline\">\\gamma</span>. There is only one orbital at site zero, so the two values must agree.</p>"
   },
   {
    "body": "<p><b>Question.</b> What makes an impurity state bound?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> In this single-band chain a bound impurity state has a finite sum <span class=\"fl-inline\">\\sum_n|C_n|^2</span>. An energy beyond a band edge allows a complex wave number, and matching at the defect must select a tail that decreases on both sides. A tail that grows in either direction fails normalization.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can a scattering pole describe a bound state?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> At a pole the matching equations can have a nonzero solution even after the incoming amplitude is set to zero. To identify a bound state, continue the outgoing waves to the branch on which both tails decay. A zero of the denominator on a growing branch is insufficient.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 25,
  "groups": [
   {
    "body": "<p>Do not interpret hopping as classical random jumps, count reciprocal copies as new states, substitute phase velocity for group velocity, extend effective mass across an entire band, mistake a hole for a positron, add reflected probabilities before amplitudes for multiple defects, equate transmission amplitude with probability across unequal channels, or accept a complex-k root without checking decay and the physical analytic branch.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>A periodic one-orbital chain obeys a nearest-neighbor amplitude equation whose translation eigenstates have <i>E=E<sub>0</sub>-2Acos(kb)</i>. A packet moves at ℏ<i><sup>−1</sup>dE/dk</i> and near an extremum behaves with an effective mass set by curvature. In three dimensions these results become gradients and mass tensors; additional orbitals generate multiple bands and hole descriptions. A single on-site imperfection coherently reflects and transmits Bloch waves with conserved flux. Attractive and repulsive defects can create exponentially localized states outside the band. Continuing the scattering amplitudes to complex k shows that physical bound states appear as poles on decaying branches.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">i\\hbar \\dot C_n=E_0 C_n-A(C_{n+1}+C_{n-1}),\\quad\\dot\\rho _n=J_{n-1\\to n}-J_{n\\to n+1},\\quad J_{n\\to n+1}=\\frac{2A}\\hbar \\operatorname{Im}(C_n^*C_{n+1})</span>",
    "heading": "13-1 States for an electron in a one-dimensional lattice"
   },
   {
    "body": "<span class=\"fl-display\">C_n=C_0e^{iknb},\\quad E(k)=E_0-2A\\cos (kb)</span>",
    "heading": "13-2 States of definite energy"
   },
   {
    "body": "<span class=\"fl-display\">C_n(t)=\\int a(k)e^{iknb-iE(k)t/\\hbar }dk,\\quad v_g=\\frac1\\hbar \\frac{dE}{dk}=\\frac{2Ab}\\hbar \\sin (kb)</span>",
    "heading": "13-3 Time-dependent states"
   },
   {
    "body": "<span class=\"fl-display\">E(\\mathbf k)=E_0-2A_x\\cos (k_xb_x)-2A_y\\cos (k_y b_y)-2A_z\\cos (k_zb_z)</span>",
    "heading": "13-4 An electron in a three-dimensional lattice"
   },
   {
    "body": "<span class=\"fl-display\">E_s(\\mathbf k)=E_s^{(0)}+\\Delta_s(\\mathbf k),\\quad\\Delta_s(\\mathbf k+\\mathbf G)=\\Delta_s(\\mathbf k),\\quad\\mathbf v_s=\\frac1\\hbar \\nabla _{\\mathbf k}E_s</span>",
    "heading": "13-5 Other states in a lattice"
   },
   {
    "body": "<span class=\"fl-display\">C_n=e^{iknb}+\\beta  e^{-iknb}\\ (n&lt;0),\\quad C_n=\\gamma  e^{iknb}\\ (n&gt;0),\\quad\\beta =\\frac{-F}{F-2iA\\sin (kb)},\\quad\\gamma =1+\\beta</span>",
    "heading": "13-6 Scattering from imperfections in the lattice"
   },
   {
    "body": "<span class=\"fl-display\">E_b=E_0-\\sqrt{4A^2+F^2}\\quad(F&lt;0),\\quad C_n=C_0e^{-\\kappa|n|b},\\quad |C_0|^2=\\tanh(\\kappa b)</span>",
    "heading": "13-7 Trapping by a lattice imperfection"
   },
   {
    "body": "<span class=\"fl-display\">F-2iA\\sin (kb)=0,\\quad k=i\\kappa\\implies|F|=2A\\sinh(\\kappa b)</span>",
    "heading": "13-8 Scattering amplitudes and bound states"
   },
   {
    "body": "<ul><li><b>site orbital.</b> Localized basis state retained at one lattice position.</li><li><b>hopping amplitude.</b> Off-diagonal energy coupling between sites.</li><li><b>Bloch phase.</b> Translation eigenvalue accumulated per unit cell.</li><li><b>Brillouin zone.</b> One nonredundant interval or region of crystal wave vector.</li><li><b>bandwidth.</b> Difference between maximum and minimum energy in a band.</li><li><b>group velocity.</b> Energy gradient with respect to crystal wave vector divided by ℏ.</li><li><b>effective mass.</b> Inverse curvature measure controlling near-extremum dynamics.</li><li><b>mass tensor.</b> Directional generalization built from the k-space Hessian.</li><li><b>hole.</b> Missing-electron quasiparticle relative to a filled band.</li><li><b>imperfection.</b> Local departure from perfect lattice parameters.</li><li><b>reflection amplitude.</b> Complex coefficient of the outgoing wave on the incident side.</li><li><b>flux conservation.</b> Equality of incident current with reflected plus transmitted currents.</li><li><b>localization length.</b> Inverse spatial decay rate of a bound state.</li><li><b>analytic continuation.</b> Extension of an amplitude from real to complex wave number.</li><li><b>physical pole.</b> Scattering singularity on a branch satisfying bound-state boundary conditions.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
