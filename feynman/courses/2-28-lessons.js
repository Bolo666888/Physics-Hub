Feynman.add('2-28', 'lessons', [
 {
  "id": "1",
  "title": "The field energy of a point charge",
  "page": 3,
  "groups": [
   {
    "body": "<p>A charged sphere makes the ultraviolet difficulty visible: how much energy is stored in its electrostatic field, and what happens as the assumed radius shrinks to zero?</p>"
   },
   {
    "body": "<p>Take total charge <i>q</i> uniformly spread on a thin spherical shell of radius <i>a</i>. Outside, <i>E=q/(4πε<sub>0</sub>r<sup>2</sup>)</i>; inside, the ideal shell field vanishes. The calculation is classical, static, and excludes whatever nonelectromagnetic agency holds the charge together.</p><span class=\"fl-display\">U_\\mathrm{em}=\\int_a^\\infty\\frac{\\epsilon_0 E^2}2\\,4\\pi r^2\\,dr=\\frac{q^2}{8\\pi\\epsilon_0 a}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Insert the inverse-square field into <i>u<sub>E</sub>=ε<sub>0</sub>E<sup>2</sup>/2</i>. Although energy density scales as <i>r<sup>−4</sup></i>, the spherical volume element supplies <i>r<sup>2</sup>dr</i>, leaving an integral proportional to <i>∫<sub>a</sub><sup>∞</sup> r<sup>−2</sup>dr=1/a</i>. The upper limit converges; the lower limit causes the difficulty. A different smooth charge distribution changes the numerical coefficient but not the inverse-size behavior.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The infinity is not an isolated mathematical nuisance. If a point charge carries infinite field energy, changing its motion can require an infinite energy or momentum change. A finite cutoff makes a model calculable but introduces a size whose dynamics and stabilizing stresses must be specified.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The dimensions are energy because <i>q<sup>2</sup>/(4πε<sub>0</sub>a)</i> is charge times potential. Doubling <i>a</i> halves the exterior field energy. Integrating the equivalent assembly work gives the same result for a shell.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Classical continuum electrodynamics is being extrapolated to arbitrarily short distance. The result does not prove that an electron is a literal shell, and a quantum theory does not automatically remove every self-energy issue.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Calling the divergence harmless because only energy differences are measured fails when acceleration changes field momentum and makes the divergent coefficient observable as inertia.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The calculation is a prototype for cutoff dependence, model comparison, and the need to keep short-distance assumptions visible in any effective theory.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-28T-05-16.webp\" alt=\"Point Charge Energy · inner middle outer · point-charge field energy diverges as the inner radius shrinks\"></button><figcaption>Spherical field-energy shells reveal the inverse-radius divergence at the short-distance cutoff.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "2",
  "title": "The field momentum of a moving charge",
  "page": 5,
  "groups": [
   {
    "body": "<p>A slowly moving charge carries magnetic field and therefore field momentum. How does integrating the momentum density turn the electromagnetic field into an inertial contribution?</p>"
   },
   {
    "body": "<p>For <i>v&lt;&lt; c</i>, retain the nearly Coulomb electric field and use <b><i>B</i></b> <i>=</i> <b><i>v</i></b> <i>×</i> <b><i>E</i></b> <i>/c<sup>2</sup></i>. The momentum density is <b><i>g</i></b> <i>=ε<sub>0</sub></i> <b><i>E</i></b> <i>×</i> <b><i>B</i></b>. Spherical symmetry cancels transverse components, but the component parallel to <b><i>v</i></b> adds.</p><span class=\"fl-display\">\\mathbf P_\\mathrm{em}=\\frac43\\frac{U_\\mathrm{em}}{c^2}\\mathbf v=\\frac{q^2}{6\\pi\\epsilon_0 ac^2}\\mathbf v</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Use the vector triple product to resolve <b><i>E</i></b> <i>×(</i> <b><i>v</i></b> <i>×</i> <b><i>E</i></b> <i>)</i>. At polar angle <i>θ</i>, the forward component is proportional to <i>E<sup>2</sup>vsin<sup>2</sup>θ</i>. The angular integral supplies <i>8π/3</i>; the remaining radial integral is the same inverse-radius integral that produced the electrostatic energy. The result is parallel to velocity and proportional to velocity at low speed.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The coefficient of <b><i>v</i></b> behaves like a mass, but it is <i>4/3</i> times <i>U<sub>em</sub>/c<sup>2</sup></i>. That mismatch is a warning that the electromagnetic field alone is not a closed, mechanically stable system.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Momentum density is unchanged when the sign of <i>q</i> reverses because both fields reverse. It vanishes with <i>v</i>, points with <b><i>v</i></b>, and has units of momentum. The transverse integral vanishes by azimuthal symmetry.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The approximation neglects relativistic distortion of the moving field and says nothing about the stresses needed to maintain the shell. At high speed, a consistent calculation must transform the full energy-momentum system.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Multiplying energy by <i>v/c<sup>2</sup></i> before checking whether the chosen subsystem is closed hides the famous <i>4/3</i> discrepancy rather than resolving it.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>Field momentum is measurable through recoil, forces, and conservation accounting. The method also illustrates why a distributed field can carry mechanical quantities.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-28T-06-18.webp\" alt=\"Moving Charge Momentum · v · the crossed electric and magnetic fields carry forward momentum\"></button><figcaption>Electric and magnetic fields of a slowly moving charge produce a forward momentum-density pattern.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "3",
  "title": "Electromagnetic mass",
  "page": 6,
  "groups": [
   {
    "body": "<p>Can the observed inertia of a charged particle be explained entirely as electromagnetic field momentum, and why does the attractive idea fail in its simplest classical form?</p>"
   },
   {
    "body": "<p>Define a low-speed electromagnetic mass by <b><i>P</i></b><i><sub>em</sub>=m<sub>em</sub></i> <b><i>v</i></b>. Compare it with a possible mechanical mass and with the relativistic energy relation. Introduce the nominal classical electron radius <i>r<sub>e</sub>=q<sub>e</sub><sup>2</sup>/(4πε<sub>0</sub>m<sub>e</sub>c<sup>2</sup>)</i> as a scale, not a measured hard radius.</p><span class=\"fl-display\">m_\\mathrm{em}=\\frac{q^2}{6\\pi\\epsilon_0 ac^2}=\\frac43\\frac{U_\\mathrm{em}}{c^2},\\quad r_e=\\frac{q_e^2}{4\\pi\\epsilon_0m_ec^2}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The momentum calculation identifies the first expression. The energy calculation would assign <i>U<sub>em</sub>/c<sup>2</sup></i>, smaller by a factor <i>4/3</i>. Altering the charge profile changes numerical coefficients but not the need for internal binding forces. Relativity requires the total energy and momentum of a closed system to form a four-vector; the field-only subsystem of an unsupported charged shell does not.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>Electromagnetic energy does contribute to inertia, but a stable extended particle must include the energy and momentum of whatever balances electrostatic repulsion. Poincaré stresses repair total covariance while ending the claim that all mass has been explained by Maxwell fields alone.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>The nominal radius is a useful scale of about <i>2.82 fm</i>, yet scattering does not reveal an electron surface at that radius. Any proposed decomposition must reproduce one total relativistic energy-momentum relation.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>Separating observed mass into electromagnetic and mechanical pieces is model dependent. Modern renormalized quantum field theory uses different concepts and does not turn the classical shell into a literal electron model.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>The phrase classical electron radius does not mean that experiment found a spherical electron of radius <i>r<sub>e</sub></i>; it names a combination of constants with dimensions of length.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The episode teaches how conservation laws constrain composite models and how an appealing interpretation can fail because an omitted subsystem carries stress and momentum.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-28T-08-16.webp\" alt=\"Electromagnetic Mass · electric magnetic inertia · energy and momentum contribute to system inertia\"></button><figcaption>Field energy, field momentum, mechanical support, and observed mass must be compared as one system.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "4",
  "title": "The force of an electron on itself",
  "page": 8,
  "groups": [
   {
    "body": "<p>Why can an accelerating extended charge exert a net retarded force on itself even though mutual forces cancel for rest or uniform motion?</p>"
   },
   {
    "body": "<p>Represent the charge as a small distribution of size <i>a</i>. Electromagnetic influence between different elements propagates at <i>c</i>, so an element responds to the earlier state of the others. Expand the resulting one-dimensional self-force in time derivatives when motion changes slowly over the light-crossing time <i>a/c</i>.</p><span class=\"fl-display\">F_\\mathrm{self}=-m_\\mathrm{em}\\frac{d^2x}{dt^2}+\\frac{q^2}{6\\pi\\epsilon_0 c^3}\\frac{d^3x}{dt^3}+O\\left(\\frac a{c^4}\\frac{d^4x}{dt^4}\\right)</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>The acceleration term represents the rate of change of near-field momentum and diverges as <i>1/a</i>. After it is combined with bare mechanical inertia, the finite derivative-of-acceleration term remains. Sign conventions differ according to whether one writes the force exerted by the charge on the pusher or the force acting on the charge; the energy balance fixes the consistent convention.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>The finite radiation-reaction term is required because an accelerated charge radiates. Its instantaneous power can differ from the far-zone Larmor power by a total time derivative associated with reversible near-field energy. For periodic motion that derivative averages to zero.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Uniform velocity gives no self-force. Constant acceleration makes the derivative-of-acceleration term vanish locally even though boundary histories matter, warning against a purely instantaneous energy story. For periodic motion, integration by parts recovers positive average radiated power.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>The derivative expansion assumes smooth motion and a finite source model. Taken as an exact point-particle equation, the Abraham-Lorentz form admits runaway and preacceleration pathologies and requires careful boundary conditions or reduction of order.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Radiation reaction is not generally a friction force proportional to velocity. It depends on higher derivatives and exchanges energy with both radiation and the near field.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The self-force connects local dynamics, far-field radiation, and conservation. It is a classic test of whether a proposed modification preserves all three.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-28T-10-14.webp\" alt=\"Self Force Shell · retarded internal forces fail to cancel during acceleration\"></button><figcaption>Retarded forces between elements of an accelerating charged shell no longer cancel pairwise.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "5",
  "title": "Attempts to modify the Maxwell theory",
  "page": 10,
  "groups": [
   {
    "body": "<p>Can one eliminate divergent self-action without also losing radiation reaction, locality, superposition, or agreement with experiment?</p>"
   },
   {
    "body": "<p>Compare several strategies: forbid a particle from acting on itself, make the field equations nonlinear, combine retarded and advanced solutions, or absorb the divergent inertial coefficient into a measured mass. Each changes a different assumption and therefore carries a different cost.</p><span class=\"fl-display\">P_\\mathrm{Larmor}=\\frac{q^2a^2}{6\\pi\\epsilon_0 c^3},\\quad\\frac{q^2}{6\\pi\\epsilon_0 c^3}\\dot a\\,v=\\frac d{dt}\\left(\\frac{q^2av}{6\\pi\\epsilon_0 c^3}\\right)-P_\\mathrm{Larmor}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>Start from the finite self-force term and multiply by velocity. Use <i>(d(a)/dt) v=d(av)/dt-a<sup>2</sup></i>. The first contribution is a total derivative of near-field energy; the second supplies radiated power. Removing all self-action removes this necessary balance. Nonlinear or advanced-field proposals must then be judged not only by finiteness but also by causality, observed linearity, and their predictions.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A repair that solves one infinity can damage a successful part of the theory. The history is an example of constrained model building: conservation, relativity, causality, empirical precision, and mathematical consistency must be satisfied together.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>For periodic motion the total derivative averages to zero and external work equals average radiation. In the limit of weak fields, any nonlinear replacement should recover ordinary Maxwell theory to high accuracy.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>This chapter presents classical historical attempts. Modern quantum electrodynamics organizes self-energy through renormalization and measured parameters, yet conceptual and mathematical subtleties remain.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>Declaring that a charge simply ignores its own field is not a harmless bookkeeping choice because the total field would no longer determine the force and radiative energy balance would be lost.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The audit framework applies broadly: list the success to preserve, the failure to repair, the new degrees of freedom, and a decisive experimental consequence.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-28T-11-20.webp\" alt=\"Maxwell Modification Attempt · candidate density · local allocation · added divergence · local allocation · same total balance · local allocation · local bookkeeping can shift while observable totals stay fixed\"></button><figcaption>Historical repair strategies trade self-action, linearity, causality, and renormalized parameters.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "6",
  "title": "The nuclear force field",
  "page": 12,
  "groups": [
   {
    "body": "<p>What does the analogy between electromagnetism and a massive mediator teach about the short range of nuclear forces, and where does the analogy cease to be a complete theory?</p>"
   },
   {
    "body": "<p>A massless field has a static Green function proportional to <i>1/r</i>. Add a mass scale <i>μ</i> to a scalar field equation; the static solution becomes a Yukawa form. Identifying <i>μ=m<sub>π</sub> c/</i>ℏ gives a characteristic range set by the mediator Compton wavelength.</p><span class=\"fl-display\">(\\nabla ^2-\\mu ^2)\\phi =-g\\delta ^{(3)}(\\mathbf r),\\quad\\phi (r)=\\frac g{4\\pi r}e^{-\\mu  r},\\quad\\ell=\\mu ^{-1}=\\frac\\hbar {m_\\pi c}</span>",
    "heading": "Building the model"
   },
   {
    "body": "<p>For <i>r&gt;0</i>, spherical symmetry reduces the modified Helmholtz equation. Writing <i>u=rφ</i> gives <i>u''-μ<sup>2</sup>u=0</i>; the solution finite at infinity is <i>u ∝ e<sup>−μ r</sup></i>. Source normalization fixes the coefficient. The exponential suppresses the field beyond a few ranges, unlike the power-law Coulomb tail.</p>",
    "heading": "Derivation"
   },
   {
    "body": "<p>A nonzero mediator mass naturally introduces a finite range. This historical meson-field idea captured an important scale, but the modern strong interaction is quantum chromodynamics; pion exchange is most useful as a low-energy description of the long-range part of the force between nucleons.</p>",
    "heading": "Physical interpretation"
   },
   {
    "body": "<p>Letting <i>μ→0</i> restores a <i>1/r</i> potential. Increasing mediator mass shortens the range. The exponent <i>μ r</i> is dimensionless, and a pion-scale mass gives a range of order a femtometer.</p>",
    "heading": "Independent checks"
   },
   {
    "body": "<p>A single scalar Yukawa field omits spin, isospin, multi-pion effects, quark and gluon dynamics, and short-range nuclear structure. It is an instructive effective model rather than a complete fundamental account.</p>",
    "heading": "Domain of validity"
   },
   {
    "body": "<p>A neutral composite particle can still possess electromagnetic self-energy because zero net charge does not imply zero internal charge distribution or magnetic moment.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>The range-mass relation is used throughout particle and nuclear physics to infer which degrees of freedom can act over a given distance.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-28T-13-19.webp\" alt=\"Nuclear Force Range · a massive mediator produces a short-range field\"></button><figcaption>Massless and massive mediator equations produce long-range and exponentially screened fields.</figcaption></figure>",
    "heading": "Applications"
   }
  ]
 },
 {
  "id": "examples",
  "title": "Worked examples and concept checks",
  "page": 13,
  "groups": [
   {
    "body": "<p><b>Problem.</b> A shell of radius <i>a</i> carries charge <i>q</i>. Calculate exterior field energy.</p><p><b>Plan.</b> Insert the Coulomb field into the field-energy integral and retain the lower limit.</p><p><b>Solution.</b> <i>U=∫<sub>a</sub><sup>∞</sup>[ε<sub>0</sub>q<sup>2</sup>/(32π<sup>2</sup>ε<sub>0</sub><sup>2</sup>r<sup>4</sup>)]4π r<sup>2</sup>dr=q<sup>2</sup>/(8πε<sub>0</sub>a)</i>.</p><p><b>Interpretation.</b> Half of charge times surface potential gives the same value.</p><p><b>Verification.</b> The result scales as <i>q<sup>2</sup></i> and <i>1/a</i>.</p><p><b>Extension.</b> Repeat for two radii and compare the energy required to compress the shell.</p>",
    "heading": "Worked Example 1 - Energy outside a charged shell",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the fraction of shell energy lying between <i>a</i> and <i>2a</i>.</p><p><b>Plan.</b> Integrate the same radial density over the restricted interval.</p><p><b>Solution.</b> The restricted integral is proportional to <i>1/a-1/(2a)=1/(2a)</i>, exactly half of the total <i>1/a</i> integral.</p><p><b>Interpretation.</b> The energy is concentrated near the short-distance cutoff.</p><p><b>Verification.</b> The remaining region from <i>2a</i> to infinity contains the other half.</p><p><b>Extension.</b> Find the radius enclosing ninety percent of the energy.</p>",
    "heading": "Worked Example 2 - Where the divergence resides",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Express the electromagnetic momentum of a slowly moving shell in terms of its electrostatic energy.</p><p><b>Plan.</b> Use the angular factor from the momentum-density integral.</p><p><b>Solution.</b> <b><i>P</i></b><i><sub>em</sub>=(4/3)(U<sub>em</sub>/c<sup>2</sup>)</i> <b><i>v</i></b>.</p><p><b>Interpretation.</b> The coefficient behaves as inertia but exposes a nonclosed subsystem.</p><p><b>Verification.</b> It vanishes at rest and is even in charge sign.</p><p><b>Extension.</b> Explain why simply invoking <i>U/c<sup>2</sup></i> is insufficient.</p>",
    "heading": "Worked Example 3 - Low-speed field momentum",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Form a length from <i>q<sub>e</sub>,m<sub>e</sub>,c,ε<sub>0</sub></i> by comparing electrostatic and rest-energy scales.</p><p><b>Plan.</b> Set <i>q<sub>e</sub><sup>2</sup>/(4πε<sub>0</sub>r<sub>e</sub>)=m<sub>e</sub>c<sup>2</sup></i>.</p><p><b>Solution.</b> <i>r<sub>e</sub>=q<sub>e</sub><sup>2</sup>/(4πε<sub>0</sub>m<sub>e</sub>c<sup>2</sup>)≈2.82 fm</i>.</p><p><b>Interpretation.</b> The result is a classical scale, not a measured electron surface.</p><p><b>Verification.</b> The units reduce to length.</p><p><b>Extension.</b> Compare <i>r<sub>e</sub></i> with the electron Compton wavelength.</p>",
    "heading": "Worked Example 4 - Nominal classical electron radius",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Compare field-inferred mass from momentum with energy divided by <i>c<sup>2</sup></i>.</p><p><b>Plan.</b> Use the two derived expressions for the same unsupported shell.</p><p><b>Solution.</b> <i>m<sub>P</sub>=(4/3)U/c<sup>2</sup></i>, whereas <i>m<sub>U</sub>=U/c<sup>2</sup></i>; their ratio is <i>4/3</i>.</p><p><b>Interpretation.</b> Missing stress energy and momentum invalidate the field-only comparison.</p><p><b>Verification.</b> Adding an unspecified mechanical mass alone does not repair covariance unless its stresses are included.</p><p><b>Extension.</b> Describe what a closed-system energy-momentum tensor must include.</p>",
    "heading": "Worked Example 5 - The four-thirds mismatch",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Define the electron time scale <i>τ=q<sub>e</sub><sup>2</sup>/(6πε<sub>0</sub>m<sub>e</sub>c<sup>3</sup>)</i>.</p><p><b>Plan.</b> Divide the finite self-force coefficient by observed mass.</p><p><b>Solution.</b> <i>τ</i> is of order <i>10<sup>−23</sup> s</i>, extraordinarily short on laboratory mechanical scales.</p><p><b>Interpretation.</b> Reduction of order is accurate when external forces vary slowly compared with <i>τ</i>.</p><p><b>Verification.</b> The combination has units of time.</p><p><b>Extension.</b> Predict why runaway solutions vary on an unphysical ultrashort scale.</p>",
    "heading": "Worked Example 6 - Radiation-reaction timescale",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For periodic <i>x(t)</i>, relate average work from the <i>d<sup>3</sup>x/dt<sup>3</sup></i> term to Larmor power.</p><p><b>Plan.</b> Integrate by parts over a full period.</p><p><b>Solution.</b> <i>mean(-(d<sup>3</sup>x/dt<sup>3</sup>)(dx/dt))=mean((d<sup>2</sup>x/dt<sup>2</sup>)<sup>2</sup>)</i> because the average total derivative of <i>(dx/dt)(d<sup>2</sup>x/dt<sup>2</sup>)</i> vanishes.</p><p><b>Interpretation.</b> Average external work supplies positive radiated energy.</p><p><b>Verification.</b> The squared acceleration is nonnegative.</p><p><b>Extension.</b> Explain why the instantaneous powers need not match.</p>",
    "heading": "Worked Example 7 - Periodic energy balance",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Audit a model that deletes every force caused by a particle's own field.</p><p><b>Plan.</b> Track both the divergent inertial term and the finite radiative term.</p><p><b>Solution.</b> The rule removes the infinity but also removes the radiation-reaction contribution required for energy conservation, and it prevents total local field from determining force.</p><p><b>Interpretation.</b> A successful repair must preserve observed radiation.</p><p><b>Verification.</b> Apply it to a radiating antenna element and locate the missing work.</p><p><b>Extension.</b> Propose an empirical criterion for any replacement theory.</p>",
    "heading": "Worked Example 8 - A failed no-self-action rule",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the range of a mediator with rest energy <i>140 MeV</i>.</p><p><b>Plan.</b> Use <i>ℓ=</i>ℏ <i>c/(mc<sup>2</sup>)</i> and ℏ <i>c≈197 MeV fm</i>.</p><p><b>Solution.</b> <i>ℓ≈197/140 fm≈1.4 fm</i>.</p><p><b>Interpretation.</b> A pion-scale mediator naturally gives a nuclear distance.</p><p><b>Verification.</b> A heavier mediator would give a shorter range.</p><p><b>Extension.</b> Compare with the massless limit.</p>",
    "heading": "Worked Example 9 - Yukawa range",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Explain why a neutron may have electromagnetic energy despite zero net charge.</p><p><b>Plan.</b> Separate total charge from spatial charge and current distributions.</p><p><b>Solution.</b> Positive and negative internal contributions can integrate to zero while leaving nonzero electric-field energy, magnetic moment, and electromagnetic mass corrections.</p><p><b>Interpretation.</b> Integrated neutrality does not erase internal structure.</p><p><b>Verification.</b> A multipole expansion can begin beyond the monopole term.</p><p><b>Extension.</b> Name a measurement sensitive to internal charge distribution.</p>",
    "heading": "Worked Example 10 - Neutral does not mean field-free",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why does the point-charge energy diverge even though shells at large <i>r</i> have increasing area?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The energy density falls as <i>r<sup>−4</sup></i>, the volume factor supplies only <i>r<sup>2</sup></i>, and <i>∫<sub>0</sub> r<sup>−2</sup>dr</i> diverges at the lower limit.</p>"
   },
   {
    "body": "<p><b>Question.</b> Does reversing charge reverse electromagnetic momentum for fixed velocity?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Both electric and magnetic fields reverse, leaving their cross product and momentum density unchanged.</p>"
   },
   {
    "body": "<p><b>Question.</b> Is <i>r<sub>e</sub></i> an experimentally observed hard electron radius?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It is a classical length assembled from constants and marks a useful energy scale.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why are Poincaré stresses relevant to relativity?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> They carry energy and momentum needed to make the supported charged body a closed system with covariant total energy-momentum.</p>"
   },
   {
    "body": "<p><b>Question.</b> Why can average radiation loss agree with a higher-derivative self-force?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The difference in instantaneous power is a total derivative of reversible near-field energy, whose average vanishes for periodic motion.</p>"
   },
   {
    "body": "<p><b>Question.</b> What happens to Yukawa range when mediator mass doubles?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The range halves because it is proportional to the inverse mediator mass.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 23,
  "groups": [
   {
    "body": "<p>A divergence is not cured by saying that only differences matter when the divergent coefficient changes observable inertia. The nominal classical electron radius is not a measured material boundary. Field momentum cannot be assigned the transformation law of a complete particle while the binding subsystem is omitted. Radiation reaction is not ordinary velocity drag, and instantaneous mechanical power need not equal far-zone power because bound fields exchange energy. Deleting all self-action also deletes finite radiative consequences. Finally, the historical meson analogy is not identical to the modern fundamental theory of strong interactions.</p>",
    "heading": "Common mistake",
    "kind": "alert"
   },
   {
    "body": "<p>A classical charge distribution stores energy proportional to inverse size and carries momentum when moving. For a shell, the low-speed field momentum corresponds to <i>4U<sub>em</sub>/(3c<sup>2</sup>)</i>, exposing that an unsupported field configuration is not a closed relativistic object. Stabilizing stresses repair total energy-momentum but add nonelectromagnetic structure. Retarded internal interactions generate a divergent inertial term and a finite radiation-reaction term; periodic energy balance links the latter to Larmor radiation through a reversible near-field derivative. Proposed cures must preserve conservation, causality, weak-field Maxwell behavior, and experiment. A massive-field equation gives a Yukawa range ℏ<i>/(mc)</i>, an enduring effective-theory insight even though modern nuclear physics is richer than the historical scalar model.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">U_\\mathrm{em}=\\int_a^\\infty\\frac{\\epsilon_0 E^2}2\\,4\\pi r^2\\,dr=\\frac{q^2}{8\\pi\\epsilon_0 a}</span>",
    "heading": "28-1 The field energy of a point charge"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf P_\\mathrm{em}=\\frac43\\frac{U_\\mathrm{em}}{c^2}\\mathbf v=\\frac{q^2}{6\\pi\\epsilon_0 ac^2}\\mathbf v</span>",
    "heading": "28-2 The field momentum of a moving charge"
   },
   {
    "body": "<span class=\"fl-display\">m_\\mathrm{em}=\\frac{q^2}{6\\pi\\epsilon_0 ac^2}=\\frac43\\frac{U_\\mathrm{em}}{c^2},\\quad r_e=\\frac{q_e^2}{4\\pi\\epsilon_0m_ec^2}</span>",
    "heading": "28-3 Electromagnetic mass"
   },
   {
    "body": "<span class=\"fl-display\">F_\\mathrm{self}=-m_\\mathrm{em}\\frac{d^2x}{dt^2}+\\frac{q^2}{6\\pi\\epsilon_0 c^3}\\frac{d^3x}{dt^3}+O\\left(\\frac a{c^4}\\frac{d^4x}{dt^4}\\right)</span>",
    "heading": "28-4 The force of an electron on itself"
   },
   {
    "body": "<span class=\"fl-display\">P_\\mathrm{Larmor}=\\frac{q^2a^2}{6\\pi\\epsilon_0 c^3},\\quad\\frac{q^2}{6\\pi\\epsilon_0 c^3}\\dot a\\,v=\\frac d{dt}\\left(\\frac{q^2av}{6\\pi\\epsilon_0 c^3}\\right)-P_\\mathrm{Larmor}</span>",
    "heading": "28-5 Attempts to modify the Maxwell theory"
   },
   {
    "body": "<span class=\"fl-display\">(\\nabla ^2-\\mu ^2)\\phi =-g\\delta ^{(3)}(\\mathbf r),\\quad\\phi (r)=\\frac g{4\\pi r}e^{-\\mu  r},\\quad\\ell=\\mu ^{-1}=\\frac\\hbar {m_\\pi c}</span>",
    "heading": "28-6 The nuclear force field"
   },
   {
    "body": "<ul><li><b>Self-energy.</b> Energy stored in the field sourced by an object itself.</li><li><b>Ultraviolet divergence.</b> A divergence caused by arbitrarily short distances or high spatial frequencies.</li><li><b>Field momentum.</b> Spatial integral of electromagnetic momentum density.</li><li><b>Electromagnetic mass.</b> The coefficient relating field momentum to low-speed velocity in a specified model.</li><li><b>Classical electron radius.</b> The length <i>q<sub>e</sub><sup>2</sup>/(4πε<sub>0</sub>m<sub>e</sub>c<sup>2</sup>)</i>, not a measured hard surface.</li><li><b>Four-thirds problem.</b> Mismatch between shell field momentum and <i>U<sub>em</sub></i> <b><i>v</i></b> <i>/c<sup>2</sup></i>.</li><li><b>Poincare stress.</b> A nonelectromagnetic stress introduced to stabilize a classical charged body.</li><li><b>Retarded field.</b> A solution determined by source behavior at earlier light-cone time.</li><li><b>Radiation reaction.</b> Back-reaction associated with radiation and changing bound-field momentum.</li><li><b>Schott term.</b> A total-derivative contribution associated with reversible near-field energy.</li><li><b>Runaway.</b> An exponentially growing acceleration solution of a naive higher-derivative equation.</li><li><b>Reduction of order.</b> A perturbative replacement that removes spurious high-frequency solutions.</li><li><b>Renormalization.</b> Definition of measured parameters after combining cutoff-dependent contributions.</li><li><b>Yukawa field.</b> A massive-mediator field with an exponentially screened static potential.</li><li><b>Compton range.</b> The inverse mass length ℏ<i>/(mc)</i>.</li></ul>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
