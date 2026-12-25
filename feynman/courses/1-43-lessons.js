Feynman.add('1-43', 'lessons', [
 {
  "id": "1",
  "title": "Collisions between molecules",
  "page": 5,
  "groups": [
   {
    "body": "<p>Let one molecule experience many statistically similar collisions. If its long-time average collision rate is <i>1/τ</i>, then a small time interval <i>dt</i> has collision probability</p><span class=\"fl-display\">\\Pr(\\text{collision in }dt)=\\frac{dt}{\\tau }</span><p>provided <i>dt&lt;&lt;τ</i> and the hazard is approximately constant. The quantity <i>τ</i> is the mean time between collisions. It does not mean every free flight lasts exactly <i>τ</i>.</p><p>Let <i>N(t)</i> be the number in a large ensemble that have not collided since a chosen starting instant. During <i>dt</i>, the expected number removed is <i>N(t)dt/τ</i>:</p><span class=\"fl-display\">dN=-\\frac N{\\tau }\\,dt</span><p>Integrating,</p><span class=\"fl-display\">N(t)=N_0e^{-t/\\tau },\\quad  P(t)=e^{-t/\\tau }</span><p>The probability density of the waiting time is</p><span class=\"fl-display\">p(t)=-\\frac{dP}{dt}=\\frac1{\\tau }e^{-t/\\tau },\\quad  t\\ge0</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-43T-06-14.webp\" alt=\"Collision cross section follows from relative trajectories and size · impact parameter\"></button><figcaption>A constant collision hazard creates exponentially distributed free-flight times rather than evenly spaced impacts.</figcaption></figure>",
    "heading": "Constant collision hazard",
    "major": true
   },
   {
    "body": "<p>At <i>t=τ</i>, survival probability is <i>e<sup>−1</sup>=0.368</i>, so most molecules collide before one mean time has passed. The median solves <i>P(t<sub>1/2</sub>)=1/2</i>:</p><span class=\"fl-display\">t_{1/2}=\\tau \\ln2=0.693\\tau</span><p>The mean is still <i>τ</i> because the long tail of unusually long flights raises the average. The most probable waiting time is zero for the ideal continuous exponential density, even though the probability of a collision at exactly zero time is zero. These are different statistical summaries.</p><p>The exponential is memoryless:</p><span class=\"fl-display\">\\Pr(T&gt;s+t\\mid T&gt;s)=\\Pr(T&gt;t)</span><p>Surviving a long time does not make a collision 'overdue' when the hazard remains constant. Real molecular speeds and cross sections vary, so an ensemble mixture may deviate from one perfect exponential; the model captures the central constant-rate logic.</p>",
    "heading": "What the exponential means",
    "major": true
   },
   {
    "body": "<p>Suppose a molecule has gone three mean times without colliding. To find its chance of surviving one more mean time, count the survivors at four mean times and divide by the number still in flight at three.</p><span class=\"fl-display\">\\Pr(T&gt;4\\tau\\mid T&gt;3\\tau)=\\frac{e^{-4}}{e^{-3}}=e^{-1}.</span><p>The previous waiting time cancels. This memoryless property follows from a constant collision probability per unit time among the survivors. It can fail if the molecules have different persistent speeds. The unusually long flights may then select a slower group with a lower collision rate.</p>",
    "heading": "Does a long flight make a collision overdue?"
   },
   {
    "body": "<p>If <i>τ=2.0 ns</i>, the probability of no collision for <i>5.0 ns</i> is</p><span class=\"fl-display\">P=e^{-5/2}=0.0821</span><p>The probability of at least one collision is <i>1-P=0.9179</i>. The conditional probability of surviving an additional <i>1.0 ns</i>, given survival to <i>5.0 ns</i>, is still <i>e<sup>−1/2</sup>=0.6065</i>.</p>",
    "heading": "Worked Example 1 -- Collision survival",
    "kind": "example"
   },
   {
    "body": "<p>Why can fewer than half of the molecules survive one mean waiting time?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> The distribution is skewed. Many short flights and a smaller number of very long flights produce a mean greater than the median.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The mean free path",
  "page": 7,
  "groups": [
   {
    "body": "<p>If a molecule's representative speed is <i>v</i>, the mean free path is approximately</p><span class=\"fl-display\">\\ell=v\\tau</span><p>The chapter does not distinguish carefully among mean, root-mean-square, and other molecular speeds because exact coefficients already require more advanced averaging. For precision, speed-dependent collision rates must be averaged over relative velocity distributions.</p><p>The survival probability expressed in path length is</p><span class=\"fl-display\">P(x)=e^{-x/\\ell}</span><p>Again, <i>l</i> is an average, not a fixed distance assigned to every flight.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-43T-07-16.webp\" alt=\"A molecule travels randomly between successive collisions · mean free path is an ensemble-average flight length\"></button><figcaption>A molecule sweeps an effective collision tube whose target occupancy sets the mean free path.</figcaption></figure>",
    "heading": "Time converted to distance",
    "major": true
   },
   {
    "body": "<p>Let the background contain <i>n<sub>0</sub></i> targets per unit volume, each presenting effective collision cross section <i>σ<sub>c</sub></i>. In traveling distance <i>dx</i>, a test particle sweeps volume <i>σ<sub>c</sub>dx</i>. The expected number of target centers in that volume is <i>n<sub>0</sub>σ<sub>c</sub>dx</i>, which is the small collision probability:</p><span class=\"fl-display\">dP_{\\mathrm{coll}}=n_0\\sigma _c\\,dx</span><p>Compare with <i>dx/l</i>:</p><span class=\"fl-display\">\\frac1\\ell=n_0\\sigma _c,\\quad \\ell=\\frac1{n_0\\sigma _c}</span><p>For hard spheres of radii <i>r<sub>1</sub>,r<sub>2</sub></i>, a geometric estimate is</p><span class=\"fl-display\">\\sigma _c=\\pi(r_1+r_2)^2</span><p>An interaction cross section need not equal a literal hard outline. Long-range forces, energy-dependent scattering probability, and quantum waves can make it larger, smaller, or speed dependent.</p>",
    "heading": "Cross section and density",
    "major": true
   },
   {
    "body": "<p>Freeze the target molecules and follow the center of a moving hard sphere. A collision occurs when the two centers come within <span class=\"fl-inline\">r_1+r_2</span>. Looking along the direction of travel, the allowed target centers therefore fill a disk of area <span class=\"fl-inline\">\\pi(r_1+r_2)^2</span>.</p><p>For equal spheres of radius <span class=\"fl-inline\">r</span>, the collision area is <span class=\"fl-inline\">4\\pi r^2</span>. Using the silhouette <span class=\"fl-inline\">\\pi r^2</span> of only the moving molecule would undercount encounters by four and overestimate the mean free path by the same factor. This geometric correction is separate from the effect of target motion.</p>",
    "heading": "Why the cross section uses the sum of the radii"
   },
   {
    "body": "<p><b>Problem.</b> Take a target density <span class=\"fl-inline\">n_0=2.5\\times10^{25}\\,\\mathrm{m^{-3}}</span>, collision cross section <span class=\"fl-inline\">\\sigma_c=4.0\\times10^{-19}\\,\\mathrm{m^2}</span> and speed <span class=\"fl-inline\">v=500\\,\\mathrm{m/s}</span>. Estimate the mean free path and flight time in the stationary-target model.</p><p><b>Solution.</b> A flight of length <span class=\"fl-inline\">x</span> sweeps out a tube of volume <span class=\"fl-inline\">\\sigma_c x</span>. Setting the expected number <span class=\"fl-inline\">n_0\\sigma_c x</span> of targets in that tube equal to one gives the characteristic flight length.</p><span class=\"fl-display\">\\ell=\\frac1{(2.5\\times10^{25})(4.0\\times10^{-19})}=1.0\\times10^{-7}\\ \\mathrm m</span><p>The product <span class=\"fl-inline\">n_0\\sigma_c</span> has units of inverse length. At the representative speed, the corresponding mean time is</p><span class=\"fl-display\">\\tau=\\frac{\\ell}{v}=\\frac{1.0\\times10^{-7}}{500}\\,\\mathrm s</span><span class=\"fl-display\">=2.0\\times10^{-10}\\,\\mathrm s.</span><p>Individual paths vary. With exponential survival a fraction <span class=\"fl-inline\">e^{-1}</span> of particles reach one mean free path without a collision. Moving targets require averaging over relative velocities.</p>",
    "heading": "Worked Example 2 -- Mean free path",
    "kind": "example"
   },
   {
    "body": "<p>The simple formula treats targets as stationary relative to a test particle. In an identical gas both collision partners move; more careful averaging introduces an order-one relative-speed factor, often yielding <i>l=1/(√(2)nσ)</i> for hard spheres under standard assumptions. The official chapter intentionally emphasizes scaling rather than this refinement.</p>",
    "heading": "Misconception repair 1 -- Identical gas correction",
    "kind": "alert"
   },
   {
    "body": "<p>If density doubles while cross section and speed stay fixed, what happens to <i>l</i> and <i>τ</i>?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> Both halve. More targets per volume shorten the flight distance and therefore the flight time at the same speed.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The drift speed",
  "page": 9,
  "groups": [
   {
    "body": "<p>Suppose special molecules experience a constant force <i>F</i> not shared by the background. Between collisions each acquires acceleration <i>a=F/m</i>. Thermal velocities remain large and random, but the force adds a small average component in its direction. The resulting drift is a bias superposed on random motion, not the total molecular speed.</p><p>Under the simplified assumption that each collision completely erases the force-induced velocity, the average time since the last collision at an arbitrary observation instant is <i>τ</i>. Therefore</p><span class=\"fl-display\">v_d=\\frac{F\\tau }m</span><p>Define mobility per force by</p><span class=\"fl-display\">v_d=\\mu  F,\\quad \\mu =\\frac{\\tau }m</span><p>This chapter's <i>μ</i> has units of speed per force. In electrical engineering, mobility often means speed per electric field, <i>μ<sub>E</sub>=v<sub>d</sub>/E=qμ</i> for a carrier of signed charge <i>q</i>. Declaring the convention prevents a missing or extra charge.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-43T-09-15.webp\" alt=\"Random thermal motion can contain a small directed drift · small average drift\"></button><figcaption>Random post-collision velocities average away while force-induced increments create a small steady drift.</figcaption></figure>",
    "heading": "Random motion plus a small bias",
    "major": true
   },
   {
    "body": "<p>A plausible but wrong argument says a molecule starts each flight with zero drift increment, ends after time <i>τ</i> with <i>Fτ/m</i>, and therefore has half that average. The error replaces random flight durations by one fixed duration. Long flights are sampled disproportionately when observing at a random time and contribute disproportionately to drift.</p><p>For exponential free-flight times, the age since the last collision has mean <i>τ</i>, not <i>τ/2</i>. Directly averaging the instantaneous force-induced speed <i>a×age</i> gives <i>aτ</i>. This is a lesson about averages: the average over completed intervals and the average seen at a random observation time need not be related by a naive midpoint.</p>",
    "heading": "The tempting factor one half",
    "major": true
   },
   {
    "body": "<p>An ion of mass <i>5.0×10<sup>−26</sup> kg</i> experiences force <i>2.0×10<sup>−20</sup> N</i> with momentum-randomization time <i>1.0×10<sup>−10</sup> s</i>. Then</p><span class=\"fl-display\">v_d=\\frac{F\\tau }m=4.0\\times10^{-5}\\ \\mathrm{m\\,s^{-1}}</span><p>This drift is tiny relative to a thermal speed of hundreds of metres per second, yet a large ensemble produces a measurable current.</p>",
    "heading": "Worked Example 3 -- Drift speed",
    "kind": "example"
   },
   {
    "body": "<p>A heavy special particle struck by lighter molecules retains memory through many collisions. Replace the literal collision time with a longer momentum-relaxation or 'forgetting' time <i>τ<sub>p</sub></i>:</p><span class=\"fl-display\">v_d=\\frac{F\\tau _p}m,\\quad \\mu =\\frac{\\tau _p}m</span><p>The linear-response form can survive even when the naive collision-reset picture does not. At large force, however, the velocity distribution and collision rate can change, making mobility field dependent.</p>",
    "heading": "Incomplete momentum loss",
    "major": true
   },
   {
    "body": "<p>Does a positive drift imply most instantaneous molecular velocities point forward?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>No. Drift is a velocity average, so speed magnitudes matter as well as the number moving each way. For example, two molecules moving at <span class=\"fl-inline\">-1\\,\\mathrm{m/s}</span> and one moving at <span class=\"fl-inline\">+3\\,\\mathrm{m/s}</span> have mean velocity <span class=\"fl-inline\">+1/3\\,\\mathrm{m/s}</span>. In a thermal gas even a small imbalance between opposing motions can give a measurable drift.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Ionic conductivity",
  "page": 10,
  "groups": [
   {
    "body": "<p>Take parallel plates of area <i>A</i> separated by distance <i>b</i>, with voltage <i>V</i>. Approximate the field as uniform:</p><span class=\"fl-display\">E=\\frac Vb</span><p>An ion of charge <i>q</i> feels force <i>F=qE</i>, so with mobility per force,</p><span class=\"fl-display\">v_d=\\mu  qE</span><p>For ion number density <i>n<sub>i</sub></i>, charge crossing area per time gives</p><span class=\"fl-display\">I=n_iqAv_d=n_iq^2\\mu \\frac Ab V</span><p>Thus</p><span class=\"fl-display\">\\frac1R=n_iq^2\\mu \\frac Ab</span><p>and the material conductivity is</p><span class=\"fl-display\">\\sigma =n_iq^2\\mu</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-43T-11-17.webp\" alt=\"Opposite ions drift in opposite directions but contribute to one current · - + - + - + - · electric field\"></button><figcaption>Oppositely charged ions drift in opposite directions but their charge currents add along the electric field.</figcaption></figure><p>Negative carriers have <i>q&lt;0</i> and drift opposite the field, so the product <i>qv<sub>d</sub></i> is positive along the conventional-current direction. That is why <i>q<sup>2</sup></i> appears. With multiple species,</p><span class=\"fl-display\">\\sigma =\\sum_s n_sq_s^2\\mu _s</span><p>when each <i>μ<sub>s</sub></i> is the positive mobility per force magnitude under this convention.</p>",
    "heading": "From drift to current",
    "major": true
   },
   {
    "body": "<p>During a short time <span class=\"fl-inline\">\\Delta t</span>, positive carriers with drift speed <span class=\"fl-inline\">v_d</span> sweep through a slab of thickness <span class=\"fl-inline\">v_d\\Delta t</span> next to a plane inside the gas. The slab contains <span class=\"fl-inline\">n_i A v_d\\Delta t</span> ions on average. Multiplying by the charge and dividing by time gives the current.</p><span class=\"fl-display\">I=\\frac{q\\,n_i A v_d\\Delta t}{\\Delta t}=n_i q A v_d.</span><p>Random thermal motion carries ions through the plane in both directions. Those large opposing rates cancel on average. The small directed drift supplies their difference. This explains why inserting the much larger thermal speed into the current formula gives a misleading answer.</p>",
    "heading": "Counting the charge that reaches a plate"
   },
   {
    "body": "<p>Let <i>n<sub>i</sub>=1.0×10<sup>16</sup> m<sup>−3</sup></i>, <i>|q|=e</i>, <i>μ=2.0×10<sup>14</sup> m s<sup>−1</sup> N<sup>−1</sup></i>, <i>A=1.0×10<sup>−3</sup> m<sup>2</sup></i>, and <i>b=0.020 m</i>. Then</p><span class=\"fl-display\">G=\\frac1R=n_iq^2\\mu \\frac Ab=2.57\\times10^{-9}\\ \\mathrm S</span><p>At <i>V=100 V</i>, the current is <i>2.57×10<sup>−7</sup> A</i>. Recombination, field nonuniformity, and space charge are neglected.</p>",
    "heading": "Worked Example 4 -- Conductance of an ionized gas",
    "kind": "example"
   },
   {
    "body": "<p>If conventional electrical mobility is <i>μ<sub>E</sub>=v<sub>d</sub>/E</i>, then <i>μ<sub>E</sub>=|q|μ</i> and conductivity is <i>σ=n|q|μ<sub>E</sub></i> for one carrier sign. Both forms are correct within their definitions. Mixing them produces an erroneous extra factor of charge.</p>",
    "heading": "Misconception repair 2 -- Mobility conventions",
    "kind": "alert"
   },
   {
    "body": "<p>A neutral gas has equal densities of singly charged positive and negative ions. The negative ions have twice the mobility per unit force of the positive ions. What fraction of the total current comes from the negative ions?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>For each species, reversing the charge reverses both the force and the drift. Hence <span class=\"fl-inline\">qv_d=\\mu q^2E</span> has the same sign for both species. Densities and charge magnitudes are equal, so the currents are in the ratio of mobilities. The negative ions carry two parts out of three. Electrical neutrality fixes the net charge density and still allows a current.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Molecular diffusion",
  "page": 12,
  "groups": [
   {
    "body": "<p>Place an imaginary plane normal to <i>x</i>. Special molecules crossing from the left last sampled a density roughly one mean free path to the left; those crossing from the right sampled density to the right. If concentration decreases with <i>x</i>, more particles cross toward positive <i>x</i> than toward negative <i>x</i>. The net number flux is down the concentration gradient.</p><p>A rough difference is</p><span class=\"fl-display\">n(x-\\ell)-n(x+\\ell)\\approx -2\\ell\\frac{dn}{dx}</span><p>Careful averaging over velocity directions and flight lengths gives Fick's first law</p><span class=\"fl-display\">J_x=-D\\frac{dn}{dx}</span><p>with the simple gas estimate</p><span class=\"fl-display\">D=\\frac13\\ell v</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-43T-13-14.webp\" alt=\"Random motion smooths a concentration gradient · net flux down the concentration gradient\"></button><figcaption>Unequal molecular traffic from two sides of a plane creates net flux down a concentration gradient.</figcaption></figure><p>The factor one third reflects isotropic velocity components: <i>mean(v<sub>x</sub><sup>2</sup>)=mean(v<sup>2</sup>)/3</i>. The negative sign is physical, not conventional decoration. If <i>dn/dx&gt;0</i>, density is larger to the right and diffusive flux points left, so <i>J<sub>x</sub>&lt;0</i>.</p>",
    "heading": "Flux from a concentration gradient",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Given <span class=\"fl-inline\">\\ell=1.0\\times10^{-7}\\,\\mathrm m</span>, <span class=\"fl-inline\">v=500\\,\\mathrm{m/s}</span> and <span class=\"fl-inline\">dn/dx=-2.0\\times10^{20}\\,\\mathrm{m^{-4}}</span>, estimate the diffusion coefficient and the number flux in a gas with no bulk motion.</p><p><b>Solution.</b> In the simple isotropic flight model the projection onto one axis gives a factor of one third. Multiply a flight length by a speed to form a diffusivity.</p><span class=\"fl-display\">D=\\frac13\\ell v=1.67\\times10^{-5}\\ \\mathrm{m^2\\,s^{-1}}</span><p>Apply Fick's law using the unrounded diffusivity. The two minus signs give a positive flux.</p><span class=\"fl-display\">J_x=-D\\frac{dn}{dx}=3.33\\times10^{15}\\ \\mathrm{m^{-2}\\,s^{-1}}</span><p>The concentration falls toward positive <span class=\"fl-inline\">x</span>, so the predicted net transport is toward positive <span class=\"fl-inline\">x</span>. A uniform concentration would make the two directions balance even though molecules still cross the plane.</p>",
    "heading": "Worked Example 5 -- Diffusion coefficient",
    "kind": "example"
   },
   {
    "body": "<p>Diffusion is molecular transport relative to the local bulk fluid. Convection carries concentration with a mean fluid velocity <b><i>u</i></b>. A general number flux can be decomposed as</p><span class=\"fl-display\">\\mathbf J_{\\mathrm{total}}=n\\mathbf u-D\\nabla n</span><p>The official chapter isolates the no-wind case. In experiments, temperature gradients and buoyancy can create convection much faster than molecular diffusion, so suppressing or measuring bulk flow is essential.</p>",
    "heading": "Diffusion is not convection",
    "major": true
   },
   {
    "body": "<p>Use <i>l=vτ</i>, <i>μ=τ/m</i>, and classical equipartition <i>mv<sup>2</sup>=3kT</i>. Then</p><span class=\"fl-display\">D=\\frac13\\ell v=\\frac13v^2\\tau =\\mu  kT</span><p>The rough kinetic factors happen to combine into the exact linear-response coefficient. A stronger derivation balances fluxes in an external potential. Under force <i>F=-dU/dx</i>, drift flux is</p><span class=\"fl-display\">J_{\\mathrm{drift}}=n\\mu  F</span><p>At equilibrium <i>n=n<sub>0</sub>e<sup>−U/kT</sup></i>, so</p><span class=\"fl-display\">\\frac{dn}{dx}=\\frac{nF}{kT}</span><p>Zero total flux requires</p><span class=\"fl-display\">-D\\frac{dn}{dx}+n\\mu  F=0</span><p>Substitution gives</p><span class=\"fl-display\">D=\\mu  kT</span><p>This argument does not depend on a dilute hard-sphere gas and therefore applies to Brownian particles in liquids under appropriate equilibrium linear response.</p>",
    "heading": "Einstein relation",
    "major": true
   },
   {
    "body": "<p>An ion has <i>D=1.20×10<sup>−5</sup> m<sup>2</sup> s<sup>−1</sup></i> at <i>300 K</i>. Its mobility per force is</p><span class=\"fl-display\">\\mu =\\frac D{kT}=2.90\\times10^{15}\\ \\mathrm{m\\,s^{-1}\\,N^{-1}}</span><p>For a singly charged ion, its electric-field mobility magnitude is <i>eμ=4.65×10<sup>−4</sup> m<sup>2</sup> V<sup>−1</sup> s<sup>−1</sup></i>.</p>",
    "heading": "Worked Example 6 -- Mobility from diffusion",
    "kind": "example"
   },
   {
    "body": "<p>Why can an equilibrium density gradient exist without diffusion erasing it?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> An external force produces an opposing drift flux. Individual particles still move, but total flux is zero when the Boltzmann gradient balances drift.</p>"
   },
   {
    "body": "<p>Particle conservation in one dimension is</p><span class=\"fl-display\">\\frac{\\partial n}{\\partial t}=-\\frac{\\partial J_x}{\\partial x}</span><p>For constant <i>D</i> and no convection,</p><span class=\"fl-display\">\\frac{\\partial n}{\\partial t}=D\\frac{\\partial^2 n}{\\partial x^2}</span><p>A point-like initial cloud spreads as a Gaussian whose variance is <i>2Dt</i> per coordinate. The equation explains how Fick's flux law changes a density field over time. Boundaries require flux or concentration conditions, and density-dependent <i>D</i> makes the equation nonlinear.</p>",
    "heading": "Diffusion equation as a modern extension",
    "major": true
   },
   {
    "body": "<p>A concentration variation has length scale <i>L=1.0 cm</i> in a gas with <i>D=2.0×10<sup>−5</sup> m<sup>2</sup> s<sup>−1</sup></i>. The order-of-magnitude smoothing time is</p><span class=\"fl-display\">t_D\\sim\\frac{L^2}D=5.0\\ \\mathrm s</span><p>An exact coefficient depends on geometry and boundary conditions, but the <i>L<sup>2</sup></i> scaling is robust.</p>",
    "heading": "Worked Example 7 -- Diffusion time scale",
    "kind": "example"
   }
  ]
 },
 {
  "id": "6",
  "title": "Thermal conductivity",
  "page": 16,
  "groups": [
   {
    "body": "<p>If temperature varies with <i>z</i>, molecules arriving from the hotter side carry greater mean internal and kinetic energy than those arriving from the colder side. Their unequal energy traffic produces a heat flux down the temperature gradient:</p><span class=\"fl-display\">\\frac1A\\frac{dQ}{dt}=-\\kappa\\frac{dT}{dz}</span><p>For an ideal gas whose mean molecular energy is</p><span class=\"fl-display\">\\bar\\varepsilon=\\frac{kT}{\\gamma -1}</span><p>the chapter's kinetic estimate is</p><span class=\"fl-display\">\\kappa\\sim\\frac{kn\\ell v}{\\gamma -1}</span><p>Use <i>nlσ<sub>c</sub>=1</i>:</p><span class=\"fl-display\">\\kappa\\sim\\frac1{\\gamma -1}\\frac{kv}{\\sigma _c}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-43T-17-14.webp\" alt=\"Molecular transport carries energy from hot regions to cold regions · energy flux · hot cold\"></button><figcaption>Molecules last equilibrated about one mean free path away carry unequal energies across a temperature-gradient plane.</figcaption></figure>",
    "heading": "Energy carried by molecular flights",
    "major": true
   },
   {
    "body": "<p>In the bulk dilute-gas regime, raising density creates more energy carriers but shortens each carrier's free path in inverse proportion. The factors cancel, making thermal conductivity approximately independent of density at fixed temperature. This result is restricted to</p><span class=\"fl-display\">\\ell\\ll L_{\\mathrm{container}}</span><p>so that many intermolecular collisions occur across the temperature-variation scale. As density falls until <i>l</i> is comparable to the apparatus, molecules travel wall to wall and the continuum gradient model fails. Heat transfer then depends on geometry and molecule-wall accommodation and ultimately vanishes with the number of molecules.</p>",
    "heading": "Surprising density independence",
    "major": true
   },
   {
    "body": "<p>For a monatomic gas with <i>γ=5/3</i>, representative speed <i>500 m s<sup>−1</sup></i>, and <i>σ<sub>c</sub>=4.0×10<sup>−19</sup> m<sup>2</sup></i>,</p><span class=\"fl-display\">\\kappa\\sim\\frac1{2/3}\\frac{(1.380649\\times10^{-23})(500)}{4.0\\times10^{-19}}=2.59\\times10^{-2}\\ \\mathrm{W\\,m^{-1}\\,K^{-1}}</span><p>This order of magnitude is plausible for a gas, but precise values require correct speed and collision integrals.</p>",
    "heading": "Worked Example 8 -- Conductivity estimate",
    "kind": "example"
   },
   {
    "body": "<p>Why does the bulk formula not predict finite heat conduction in a perfect vacuum?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> Its derivation assumes mean free path is short compared with apparatus dimensions. That assumption fails before density reaches zero; the cancellation cannot be extrapolated into the free-molecular regime.</p>"
   },
   {
    "body": "<p>Define the Knudsen number</p><span class=\"fl-display\">\\mathrm{Kn}=\\frac\\ell L</span><p>For <i>l=0.10 mm</i> and <i>L=10 cm</i>, <i>Kn=10<sup>−3</sup></i>, a bulk transport description is reasonable. If density falls by <i>10<sup>4</sup></i> at fixed cross section, <i>l</i> rises to <i>1 m</i> and <i>Kn=10</i>; the continuum formula is no longer appropriate.</p>",
    "heading": "Worked Example 9 -- Knudsen check",
    "kind": "example"
   },
   {
    "body": "<p>Diffusion transports particles, electrical conduction transports charge, and thermal conduction transports energy. Each has a flux proportional to a generalized driving gradient or force in the near-equilibrium regime. Microscopic flights set the response coefficients. Conservation equations then determine how densities, charge, or temperature evolve.</p>",
    "heading": "Transport coefficient family",
    "major": true
   },
   {
    "body": "<p>If the collision cross section is approximately constant and representative molecular speed scales as <i>√(T)</i>, then the simple gas model predicts</p><span class=\"fl-display\">D\\sim\\frac v{n\\sigma _c}\\propto\\frac{\\sqrt T}n,\\quad \\kappa\\propto\\sqrt T</span><p>Real cross sections depend on relative speed, so measured powers can differ. Scaling statements must retain their collision-model assumptions.</p>",
    "heading": "Worked Example 10 -- Scaling with temperature",
    "kind": "example"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 18,
  "groups": [
   {
    "heading": "Integrating the chapter",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The collision hazard gives a distribution of flight times. Multiplying by speed produces a flight-length distribution and mean free path. A force biases velocity accumulated during a flight, producing drift. A concentration gradient creates unequal particle traffic from opposite sides of a plane, producing diffusion. A temperature gradient creates unequal energy traffic, producing heat conduction. The chain is coherent because each new transport law reuses the same microscopic flights.</p><p>The chapter also teaches a hierarchy of confidence. The cross-section and mean-free-path scalings are robust within a dilute gas. Factors such as one third require angular averages. The elementary drift model requires a properly interpreted relaxation time. The Einstein relation is more general because equilibrium Boltzmann balance fixes its coefficient independently of hard-sphere details.</p>",
    "heading": "Microscopic flights to macroscopic laws",
    "major": true
   },
   {
    "body": "<ul><li>1 <b>Mean collision time is a fixed schedule.</b> Free times are broadly and exponentially distributed.</li><li>2 <b>A molecule surviving a long time is overdue.</b> A constant-hazard exponential process is memoryless.</li><li>3 <b>Cross section is always literal geometric area.</b> It is an effective interaction probability area.</li><li>4 <b>Drift is the total molecular speed.</b> It is a small ensemble bias atop thermal motion.</li><li>5 <b>Average speed during a flight is automatically half the final speed.</b> Random observation weights flight ages differently.</li><li>6 <b>Every collision erases momentum completely.</b> Heavy particles require a longer relaxation time.</li><li>7 <b>Negative ions reduce conventional current.</b> Their charge and drift direction both reverse, so contributions add.</li><li>8 <b>Diffusion is ordinary wind mixing.</b> Convection and diffusion are distinct flux components.</li><li>9 <b>The negative sign in Fick's law is optional.</b> It enforces down-gradient passive transport.</li><li>10 <b>Gas conductivity remains density independent to vacuum.</b> The bulk-collision assumption fails in the rarefied limit.</li></ul>",
    "heading": "Misconception inventory",
    "kind": "alert"
   },
   {
    "heading": "Mastery workshops",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p><b>Central claim.</b> A constant conditional collision rate produces an exponential survival law. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>P(t+dt)=P(t)(1-dt/τ)</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Translate the small-interval hazard into a differential equation for the ensemble that has not yet collided. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Differentiate the survival function and confirm the probability density integrates to one. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Speed-dependent hazards or changing density create mixtures or nonexponential survival. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 1 -- Collision survival",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> The exponential mean exceeds its median because a long tail weights rare flights strongly. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>mean(t)=τ</i> and <i>t<sub>1/2</sub>=τln2</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Integrate time times the waiting density for the mean and solve survival equals one half for the median. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Check that only <i>36.8%</i> survive to one mean time. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> A nonexponential waiting distribution has different relations among its summaries. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 2 -- Mean and median free time",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> For a constant hazard, past survival does not change the distribution of remaining free time. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>P(T&gt;s+t| T&gt;s)=P(T&gt;t)</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Divide exponential survival at the combined time by survival to the conditioning time. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Calculate the same additional survival probability after two different elapsed times. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Aging materials, deterministic flight limits, and changing environments break memorylessness. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 3 -- Memorylessness",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Cross section times path length is the volume in which target centers cause collision. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>dP=n<sub>0</sub>σ<sub>c</sub>dx</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Multiply swept volume by target number density in the dilute, low-overlap limit. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Verify dimensions cancel and collision probability grows linearly for very small distance. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> At large probability use exponential survival; correlations and multiple scattering defeat the independent-target picture. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 4 -- Swept collision tube",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Mean free path is inversely proportional to target density for fixed cross section. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>l=1/(n<sub>0</sub>σ<sub>c</sub>)</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Set the expected target coverage in a tube of length <i>l</i> to order one. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Double density and verify both mean free path and mean time halve at fixed speed. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Cross section may depend on density or speed in dense or interacting media. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 5 -- Density scaling of free path",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> A collision cross section is a probability area and need not equal a hard geometric outline. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>σ<sub>c</sub>=collision rate/(n<sub>0</sub>v)</i> in a beam-target convention. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Infer an area from how often encounters occur rather than from literal contact radii. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Compare measurements at two speeds to test energy dependence. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Long-range and quantum scattering require angle- and energy-resolved cross sections. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 6 -- Effective cross section",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> A weak force adds a mean velocity while leaving much larger random thermal motion. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>v<sub>d</sub>=Fτ<sub>p</sub>/m</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Average acceleration times the age since momentum randomization at a random observation instant. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Reverse the force and confirm drift reverses while speed variance remains nearly unchanged. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Strong force can heat carriers and make relaxation time field dependent. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 7 -- Force-induced drift",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> A random observation samples longer free flights more often than shorter ones. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>mean(flight age)=τ</i> for the exponential reset model. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Use the memoryless age distribution rather than replacing every interval by its mean. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Show why the midpoint of one average-length interval gives an incorrect factor one half. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Nonrenewal dynamics and correlated collisions require a different age distribution. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change.</p><p>The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 8 -- Observation-time weighting",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Several collisions may be needed to erase directed motion even when collision events are frequent. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>μ=τ<sub>p</sub>/m</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Define the relaxation time by decay of the ensemble momentum rather than by time to any collision. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Compare light and heavy tracer masses in the same background. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Anisotropic relaxation requires a mobility tensor rather than one scalar. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 9 -- Momentum relaxation",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Charge-current response is the product of carrier density, charge, and drift speed. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>j=nqv<sub>d</sub>=nq<sup>2</sup>μ E</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Count carriers crossing unit area and substitute force <i>qE</i> into force mobility. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Reverse carrier charge and verify conventional current still points along the field. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Space charge, recombination, and nonlinear field response invalidate uniform Ohmic behavior. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 10 -- Conductivity from carriers",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Mobility per force and mobility per electric field differ by charge magnitude. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>μ<sub>E</sub>=|q|μ</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Set <i>v<sub>d</sub>=μ qE</i> and compare magnitudes with <i>v<sub>d</sub>=μ<sub>E</sub>E</i>. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Check units before choosing a conductivity formula. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Signed versus magnitude conventions must be declared for negative carriers. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 11 -- Mobility conversion",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Passive diffusion sends particles from higher concentration toward lower concentration. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>J<sub>x</sub>=-D dn/dx</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Compare molecular traffic arriving from one mean free path on either side of a plane. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Sketch an increasing concentration and verify flux points in negative <i>x</i>. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> External forces, active transport, or convection add other flux terms. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 12 -- Down-gradient diffusion",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Only one third of mean squared speed belongs to one Cartesian direction in an isotropic gas. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>mean(v<sub>x</sub><sup>2</sup>)=mean(v<sup>2</sup>)/3</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Use rotational symmetry and add the three equal component variances. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Confirm the diffusion estimate has units of area per time. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Anisotropic velocity distributions produce direction-dependent diffusion. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 13 -- Isotropic factor one third",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Diffusion and force mobility share an exact equilibrium coefficient relation in linear response. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>D=μ kT</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Balance Fick diffusion against drift in a Boltzmann density profile. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Check that mobility times energy has diffusion units. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Nonisothermal, driven, or nonlinear systems can require generalized fluctuation-response relations. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 14 -- Einstein relation by equilibrium",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Smoothing across length <i>L</i> takes a time of order <i>L<sup>2</sup>/D</i>. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>t<sub>D</sub>~ L<sup>2</sup>/D</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Balance the time derivative and second spatial derivative scales in the diffusion equation. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Double length and predict four times the smoothing time. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Exact coefficients depend on geometry, initial condition, and boundary conditions. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 15 -- Diffusive time scale",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Bulk flow and molecular diffusion contribute additive but physically distinct fluxes. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <b><i>J</i></b> <i>=n</i> <b><i>u</i></b> <i>-D</i> ∇ <i>n</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Measure transport relative to the laboratory and decompose it into local fluid motion plus relative molecular spreading. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Use inert tracers to estimate the common velocity field. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Turbulence creates fluctuating advection that may resemble an enhanced diffusion coefficient. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 16 -- Convection separation",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Carrier density and mean free path cancel in the simple bulk dilute-gas conductivity. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>κ=kv/[σ<sub>c</sub>(γ-1)]</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Start with energy per molecule, number of carriers, speed, and sampling distance, then substitute <i>nlσ<sub>c</sub>=1</i>. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Vary density while keeping the Knudsen number small and compare heat flux. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> When mean free path approaches the apparatus scale, wall accommodation replaces local intermolecular transport. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 17 -- Gas thermal conductivity",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> A continuum transport coefficient requires many collisions over the macroscopic gradient length. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>Kn=l/L&lt;&lt;1</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Compare the microscopic sampling length with the scale over which temperature or concentration changes. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Reduce density and track the inverse growth of <i>l</i> until the criterion fails. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> At large Knudsen number, use free-molecular or kinetic boundary analysis instead of local Fourier or Fick laws. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 18 -- Knudsen validity",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Over a long observation interval, the expected collision number is elapsed time divided by mean collision time. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>mean(N)=T/τ</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Add the constant hazard over many short intervals, while remembering that the actual count fluctuates from one molecule to another. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Double the observation duration and predict twice the expected count and a relative fluctuation that becomes smaller for a Poisson process. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Changing density, speed, or cross section makes the rate time dependent and the simple stationary count law fail. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 19 -- Expected collision count",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> When collisions with walls compete with intermolecular collisions, geometry and wall accommodation control transport. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>l</i> comparable with <i>L</i> marks the crossover. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> A molecule arriving at a surface may carry information from the opposite wall rather than from a nearby local equilibrium layer. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Compare heat transfer at successively lower pressures and look for departure from the bulk density-independent plateau. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> A full prediction requires surface temperature, shape, velocity distribution, and molecule-wall energy-transfer probability. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 20 -- Rarefied boundary transport",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 19,
  "groups": [
   {
    "body": "<ul><li>Constant collision hazard gives <i>P(t)=e<sup>−t/τ</sup></i>.</li><li>Mean free path satisfies <i>l=vτ</i> and <i>l<sup>−1</sup>=n<sub>0</sub>σ<sub>c</sub></i> in the simple target model.</li><li>A weak constant force produces <i>v<sub>d</sub>=Fτ<sub>p</sub>/m=μ F</i>.</li><li>The relevant <i>τ<sub>p</sub></i> is a momentum-relaxation time when one collision does not erase memory.</li><li>Ionic conductivity is a carrier-density sum proportional to <i>q<sup>2</sup></i> and mobility.</li><li>Fick's law is <b><i>J</i></b> <i>=-D</i> ∇ <i>n</i>.</li><li>The simple isotropic gas model gives <i>D=lv/3</i>.</li><li>Equilibrium flux balance gives the general Einstein relation <i>D=μ kT</i>.</li><li>Conservation plus Fick's law gives the diffusion equation.</li><li>Gas thermal conductivity is roughly <i>knlv/(γ-1)</i> and becomes density independent only within the bulk-collision regime.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">P(t)=e^{-t/\\tau },\\quad  p(t)=\\frac1{\\tau }e^{-t/\\tau }</span><span class=\"fl-display\">\\ell=v\\tau ,\\quad \\ell=\\frac1{n_0\\sigma _c}</span><span class=\"fl-display\">v_d=\\frac{F\\tau _p}m=\\mu  F,\\quad \\mu =\\frac{\\tau _p}m</span><span class=\"fl-display\">I=n_iq^2\\mu \\frac Ab V,\\quad \\sigma =\\sum_s n_sq_s^2\\mu _s</span><span class=\"fl-display\">\\mathbf J=-D\\nabla n,\\quad  D=\\frac13\\ell v=\\mu  kT</span><span class=\"fl-display\">\\frac{\\partial n}{\\partial t}=D\\frac{\\partial^2n}{\\partial x^2}</span><span class=\"fl-display\">\\frac1A\\frac{dQ}{dt}=-\\kappa\\frac{dT}{dz},\\quad \\kappa\\sim\\frac{kn\\ell v}{\\gamma -1}</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<ul><li><b>Collision hazard:</b> Probability per unit time of collision conditional on no earlier collision.</li><li><b>Survival probability:</b> Probability that a free flight lasts beyond a specified time or distance.</li><li><b>Mean collision time</b> <i>τ</i><b>:</b> Average interval between collisions in the stated model.</li><li><b>Mean free path</b> <i>l</i><b>:</b> Average flight distance between collisions.</li><li><b>Collision cross section</b> <i>σ<sub>c</sub></i><b>:</b> Effective area that converts target density and path length into collision probability.</li><li><b>Drift velocity:</b> Small ensemble-average velocity caused by a force.</li><li><b>Momentum-relaxation time:</b> Time over which directed momentum memory decays.</li><li><b>Mobility per force</b> <i>μ</i><b>:</b> Drift speed divided by force.</li><li><b>Electric mobility:</b> Drift speed divided by electric field; it differs by a charge factor from mobility per force.</li><li><b>Conductivity</b> <i>σ</i><b>:</b> Current-density response per electric field.</li><li><b>Diffusion:</b> Molecular spreading relative to bulk flow caused by random motion and concentration gradients.</li><li><b>Convection:</b> Transport by mean bulk-fluid velocity.</li><li><b>Number flux</b> <b><i>J</i>:</b> Net number crossing unit area per unit time.</li><li><b>Fick's first law:</b> Linear relation between diffusive flux and negative concentration gradient.</li><li><b>Diffusion coefficient</b> <i>D</i><b>:</b> Transport coefficient with units of area per time.</li><li><b>Einstein relation:</b> <i>D=μ kT</i> for mobility defined per force in equilibrium linear response.</li><li><b>Thermal conductivity</b> <i>κ</i><b>:</b> Heat-flux response to a negative temperature gradient.</li><li><b>Heat capacity ratio</b> <i>γ</i><b>:</b> Ratio of constant-pressure to constant-volume heat capacities for the gas model.</li><li><b>Knudsen number:</b> Ratio of mean free path to a macroscopic length.</li><li><b>Free-molecular regime:</b> Rarefied limit in which wall-to-wall flights replace local bulk collision transport.</li></ul>",
    "heading": "Glossary"
   }
  ]
 }
]);
