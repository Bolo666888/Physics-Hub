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
    "body": "<p><b>Problem.</b> A molecule experiences a constant collision hazard with <span class=\"fl-inline\">\\tau=2.0\\,\\mathrm{ns}</span>. Find its chance of avoiding collisions for <span class=\"fl-inline\">5.0\\,\\mathrm{ns}</span>, and its chance of surviving one more nanosecond if it has lasted that long.</p><p><b>Solution.</b> Five nanoseconds span <span class=\"fl-inline\">5/2</span> mean collision times. In the exponential survival law both times must use the same units.</p><span class=\"fl-display\">P=e^{-5/2}=0.0821</span><p>The complementary probability of at least one collision is <span class=\"fl-inline\">1-P=0.9179</span>. To count those still on their original flight at six nanoseconds among the five-nanosecond survivors, take a ratio,</p><span class=\"fl-display\">\\frac{S(6\\,\\mathrm{ns})}{S(5\\,\\mathrm{ns})}=\\frac{e^{-3}}{e^{-5/2}}</span><span class=\"fl-display\">=e^{-1/2}\\simeq0.6065.</span><p>The second answer is larger because the first five nanoseconds are already accounted for by the condition.</p>",
    "heading": "Worked Example 1 -- Collision survival",
    "kind": "example"
   },
   {
    "body": "<p>Why can fewer than half of the molecules survive one mean waiting time?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>In the constant-rate model the fraction with no collision by time <span class=\"fl-inline\">t</span> is <span class=\"fl-inline\">S(t)=e^{-t/\\tau}</span>. Set this to one half to find the median, then evaluate the survival fraction at the mean.</p><span class=\"fl-display\">t_{\\rm median}=\\tau\\ln 2\\approx0.693\\tau,\\qquad S(\\tau)=e^{-1}\\approx0.368.</span><p>By one mean flight time about <span class=\"fl-inline\">63.2\\%</span> have collided. A minority of exceptionally long flights pulls the mean above the median.</p>"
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
    "body": "<p>The mean free path is <span class=\"fl-inline\">60\\,\\mathrm{nm}</span> and the mean speed is <span class=\"fl-inline\">500\\,\\mathrm{m/s}</span>. What happens to the mean free path and mean time between collisions if the number density doubles at fixed cross section and speed distribution?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>With the same collision model the mean free path obeys <span class=\"fl-inline\">\\ell\\propto1/(n\\sigma)</span>, so it falls to <span class=\"fl-inline\">30\\,\\mathrm{nm}</span>. Using the mean path length per collision and the time-averaged speed,</p><span class=\"fl-display\">\\tau_1=\\frac{60\\times10^{-9}\\,\\mathrm m}{500\\,\\mathrm{m/s}}=120\\,\\mathrm{ps},\\qquad \\tau_2=60\\,\\mathrm{ps}.</span><p>The collision frequency doubles. The path and time both halve because the speed scale is unchanged.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "The drift speed",
  "page": 9,
  "groups": [
   {
    "body": "<p>A tracer experiences a constant force <span class=\"fl-inline\">F</span> along one axis while the background remains at rest on average. Between collisions it gains velocity at rate <span class=\"fl-inline\">a=F/m</span>. The thermal velocity can be much larger than the bias produced by the force.</p><p>Suppose collisions occur at a constant hazard <span class=\"fl-inline\">1/\\tau</span> and each erases the directed component on average. At a random instant in steady state, the mean time since the last impact is then <span class=\"fl-inline\">\\tau</span>. Multiplying by the acceleration gives the drift component</p><span class=\"fl-display\">v_d=\\frac{F\\tau }m</span><p>The mobility per unit force is the proportionality factor in</p><span class=\"fl-display\">v_d=\\mu  F,\\quad \\mu =\\frac{\\tau }m</span><p>When the force is electric, <span class=\"fl-inline\">F=qE</span>. The signed velocity response per field is <span class=\"fl-inline\">v_d/E=q\\mu</span>. Tables often quote its positive magnitude <span class=\"fl-inline\">|q|\\mu</span>. Specifying which convention is used determines where the charge enters the current formula.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-43T-09-15.webp\" alt=\"Random thermal motion can contain a small directed drift · small average drift\"></button><figcaption>Random post-collision velocities average away while force-induced increments create a small steady drift.</figcaption></figure>",
    "heading": "Random motion plus a small bias",
    "major": true
   },
   {
    "body": "<p>If every flight lasted exactly <span class=\"fl-inline\">\\tau</span>, the drift increment would run linearly from zero to <span class=\"fl-inline\">F\\tau/m</span>, averaging half the endpoint value. To see how random flight durations change the answer, follow the elapsed age <span class=\"fl-inline\">A</span> on a clock over many complete flights.</p><p>Each flight of duration <span class=\"fl-inline\">T_i</span> begins at age zero. The area under its age ramp is <span class=\"fl-inline\">T_i^2/2</span>. Divide the sum of the areas by the total time,</p><span class=\"fl-display\">\\overline A=\\frac{\\sum_i T_i^2}{2\\sum_i T_i}</span><span class=\"fl-display\">\\longrightarrow \\frac{\\langle T^2\\rangle}{2\\langle T\\rangle}.</span><p>Long flights occupy more of the observation time. For exponential durations, <span class=\"fl-inline\">\\langle T\\rangle=\\tau</span> and <span class=\"fl-inline\">\\langle T^2\\rangle=2\\tau^2</span>. Hence <span class=\"fl-inline\">\\overline A\\to\\tau</span> and the mean velocity increment is <span class=\"fl-inline\">F\\tau/m</span>. The factor of two depends on the distribution of flight durations.</p>",
    "heading": "The tempting factor one half",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An ion of mass <span class=\"fl-inline\">5.0\\times10^{-26}\\,\\mathrm{kg}</span> experiences force <span class=\"fl-inline\">2.0\\times10^{-20}\\,\\mathrm N</span>. Its directed momentum is randomized on a time scale of <span class=\"fl-inline\">1.0\\times10^{-10}\\,\\mathrm s</span>. Estimate the steady drift.</p><p><b>Solution.</b> The force produces acceleration <span class=\"fl-inline\">F/m=4.0\\times10^5\\,\\mathrm{m/s^2}</span>. Multiply by the time over which directed momentum persists.</p><span class=\"fl-display\">v_d=\\frac{F\\tau }m=4.0\\times10^{-5}\\ \\mathrm{m\\,s^{-1}}</span><p>A thermal speed of <span class=\"fl-inline\">400\\,\\mathrm{m/s}</span> is ten million times this drift. The random part averages to zero in the gas frame, so the small directed part can still produce a measurable current in a large ensemble.</p>",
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
   },
   {
    "heading": "Self-check · Same mean, different spread",
    "kind": "check",
    "body": "<p>The mean flight time is <span class=\"fl-inline\">\\tau</span> and the standard deviation is <span class=\"fl-inline\">\\tau/2</span>. Impacts fully reset the directed velocity. How large is the steady drift relative to that for exponentially distributed flights of the same mean?</p>",
    "answer": "<p>The second moment combines the variance and squared mean, giving <span class=\"fl-inline\">\\langle T^2\\rangle=(\\tau/2)^2+\\tau^2=5\\tau^2/4</span>. Sampling at a random time weights longer flights more heavily. The mean time since the last impact is</p><span class=\"fl-display\">\\langle t_{\\rm age}\\rangle=\\frac{\\langle T^2\\rangle}{2\\langle T\\rangle}=\\frac{5\\tau}{8}.</span><p>At fixed acceleration the drift is proportional to this age. Exponential flights have mean age <span class=\"fl-inline\">\\tau</span>, so the drift ratio is <span class=\"fl-inline\">5/8</span>. This lies between the constant-duration ratio <span class=\"fl-inline\">1/2</span> and the exponential value <span class=\"fl-inline\">1</span>.</p>"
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
    "body": "<p><b>Problem.</b> A gas has singly charged carriers of density <span class=\"fl-inline\">n_i=1.0\\times10^{16}\\,\\mathrm{m^{-3}}</span> and force mobility <span class=\"fl-inline\">\\mu=2.0\\times10^{14}\\,\\mathrm{s/kg}</span>. The plates have area <span class=\"fl-inline\">A=1.0\\times10^{-3}\\,\\mathrm{m^2}</span> and separation <span class=\"fl-inline\">b=0.020\\,\\mathrm m</span>. Find the conductance and the current at <span class=\"fl-inline\">100\\,\\mathrm V</span>.</p><p><b>Solution.</b> With <span class=\"fl-inline\">|q|=e\\simeq1.60218\\times10^{-19}\\,\\mathrm C</span>, the conductivity is <span class=\"fl-inline\">n_iq^2\\mu\\simeq5.13\\times10^{-8}\\,\\mathrm{S/m}</span>. The geometry factor is <span class=\"fl-inline\">A/b=0.050\\,\\mathrm m</span>. Multiplying gives</p><span class=\"fl-display\">G=\\frac1R=n_iq^2\\mu \\frac Ab=2.57\\times10^{-9}\\ \\mathrm S</span><p>Apply Ohm's law to this particular pair of plates,</p><span class=\"fl-display\">I=GV\\simeq2.57\\times10^{-7}\\,\\mathrm A.</span><p>As a check, the field is <span class=\"fl-inline\">5000\\,\\mathrm{V/m}</span> and the drift speed is <span class=\"fl-inline\">0.160\\,\\mathrm{m/s}</span>. Counting charge at rate <span class=\"fl-inline\">n_i |q| A|v_d|</span> gives the same current. We have neglected recombination, field nonuniformity and space charge.</p>",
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
    "answer": "<p>The force is <span class=\"fl-inline\">qE</span> and the drift velocity is <span class=\"fl-inline\">\\mu qE</span> for mobility per unit force <span class=\"fl-inline\">\\mu</span>. The current density <span class=\"fl-inline\">j=n\\mu q^2E</span> has the same sign for both species. With equal densities and charge magnitudes,</p><span class=\"fl-display\">\\frac{j_-}{j_-+j_+}=\\frac{2\\mu_+}{2\\mu_++\\mu_+}=\\frac23.</span><p>Neutrality cancels the charge densities. The opposite drift directions make their conventional currents add.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Molecular diffusion",
  "page": 12,
  "groups": [
   {
    "body": "<p>Place an imaginary plane normal to <i>x</i>. Special molecules crossing from the left last sampled a density roughly one mean free path to the left; those crossing from the right sampled density to the right. If concentration decreases with <i>x</i>, more particles cross toward positive <i>x</i> than toward negative <i>x</i>. The net number flux is down the concentration gradient.</p><p>A rough difference is</p><span class=\"fl-display\">n(x-\\ell)-n(x+\\ell)\\approx -2\\ell\\frac{dn}{dx}</span><p>Careful averaging over velocity directions and flight lengths gives Fick's first law</p><span class=\"fl-display\">J_x=-D\\frac{dn}{dx}</span><p>with the simple gas estimate</p><span class=\"fl-display\">D=\\frac13\\ell v</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-43T-13-14.webp\" alt=\"Random motion smooths a concentration gradient · net flux down the concentration gradient\"></button><figcaption>Unequal molecular traffic from two sides of a plane creates net flux down a concentration gradient.</figcaption></figure><p>An isotropic distribution has <span class=\"fl-inline\">\\langle v_x^2\\rangle=\\langle v^2\\rangle/3</span>. For a single representative speed <span class=\"fl-inline\">v</span> and collision time <span class=\"fl-inline\">\\tau=\\ell/v</span>, the estimate <span class=\"fl-inline\">D\\simeq\\tau\\langle v_x^2\\rangle</span> gives the stated factor of one third. If <span class=\"fl-inline\">dn/dx&gt;0</span>, the larger density to the right causes a net leftward flux, so <span class=\"fl-inline\">J_x&lt;0</span>.</p>",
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
    "body": "<p>In a simple kinetic model take <span class=\"fl-inline\">v</span> to be the rms speed, <span class=\"fl-inline\">\\tau</span> a common relaxation time and <span class=\"fl-inline\">\\ell=v\\tau</span> the corresponding path scale. The force mobility is <span class=\"fl-inline\">\\mu=\\tau/m</span>. Classical equipartition gives <span class=\"fl-inline\">mv^2=3kT</span>, so</p><span class=\"fl-display\">D=\\frac13\\ell v=\\frac13v^2\\tau =\\mu  kT</span><p>A second argument explains why this relation survives beyond the kinetic estimate. Put a dilute tracer in a conservative potential <span class=\"fl-inline\">U(x)</span> at uniform temperature. With <span class=\"fl-inline\">F=-dU/dx</span> its directed number flux is</p><span class=\"fl-display\">J_{\\mathrm{drift}}=n\\mu  F</span><p>In equilibrium <span class=\"fl-inline\">n=n_0e^{-U/(kT)}</span>. Differentiating the exponent brings down <span class=\"fl-inline\">-U'/(kT)=F/(kT)</span>, giving</p><span class=\"fl-display\">\\frac{dn}{dx}=\\frac{nF}{kT}</span><p>Diffusion must supply an equal and opposite flux,</p><span class=\"fl-display\">-D\\frac{dn}{dx}+n\\mu  F=0</span><p>Substitute the equilibrium gradient and factor the result as <span class=\"fl-inline\">nF[\\mu-D/(kT)]=0</span>. This balance must hold for any weak applied force, including nonzero values. It follows that</p><span class=\"fl-display\">D=\\mu  kT</span><p>The derivation needs thermal equilibrium and a linear drift response. It also applies to dilute Brownian particles in liquids, where the hard-sphere picture of a molecular flight may be inappropriate.</p>",
    "heading": "Einstein relation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An ion has <span class=\"fl-inline\">D=1.20\\times10^{-5}\\,\\mathrm{m^2/s}</span> at <span class=\"fl-inline\">300\\,\\mathrm K</span>. Find its force mobility and its electric-field mobility magnitude for a single elementary charge.</p><p><b>Solution.</b> Use <span class=\"fl-inline\">k=1.380649\\times10^{-23}\\,\\mathrm{J/K}</span>. At the given temperature <span class=\"fl-inline\">kT\\simeq4.142\\times10^{-21}\\,\\mathrm J</span>. Dividing the diffusion coefficient by this energy gives speed per newton,</p><span class=\"fl-display\">\\mu =\\frac D{kT}=2.90\\times10^{15}\\ \\mathrm{m\\,s^{-1}\\,N^{-1}}</span><p>For a singly charged ion multiply the unrounded result by <span class=\"fl-inline\">e=1.602176634\\times10^{-19}\\,\\mathrm C</span>,</p><span class=\"fl-display\">\\mu_E=\\frac{eD}{kT}</span><span class=\"fl-display\">\\simeq4.64\\times10^{-4}\\,\\mathrm{m^2/(V\\,s)}.</span><p>An ion of charge <span class=\"fl-inline\">-e</span> has drift component <span class=\"fl-inline\">-\\mu_E E</span> along the field axis.</p>",
    "heading": "Worked Example 6 -- Mobility from diffusion",
    "kind": "example"
   },
   {
    "body": "<p>Why can an equilibrium density gradient exist without diffusion erasing it?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>The external force produces a drift flux <span class=\"fl-inline\">n\\mu F</span>. The equilibrium gradient is <span class=\"fl-inline\">dn/dx=nF/(kT)</span>. Substitute this into Fick's law and use <span class=\"fl-inline\">D=\\mu kT</span>,</p><span class=\"fl-display\">J=n\\mu F-D\\frac{dn}{dx}=n\\mu F-\\mu kT\\frac{nF}{kT}=0.</span><p>A nonuniform equilibrium density is possible because the two fluxes cancel. Individual particles still cross in both directions.</p>"
   },
   {
    "body": "<p>Particle conservation in one dimension is</p><span class=\"fl-display\">\\frac{\\partial n}{\\partial t}=-\\frac{\\partial J_x}{\\partial x}</span><p>For constant <i>D</i> and no convection,</p><span class=\"fl-display\">\\frac{\\partial n}{\\partial t}=D\\frac{\\partial^2 n}{\\partial x^2}</span><p>A point-like initial cloud spreads as a Gaussian whose variance is <i>2Dt</i> per coordinate. The equation explains how Fick's flux law changes a density field over time. Boundaries require flux or concentration conditions, and density-dependent <i>D</i> makes the equation nonlinear.</p>",
    "heading": "Diffusion equation as a modern extension",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A concentration variation has length scale <span class=\"fl-inline\">L=1.0\\,\\mathrm{cm}</span> in a gas with <span class=\"fl-inline\">D=2.0\\times10^{-5}\\,\\mathrm{m^2/s}</span>. Estimate its smoothing time.</p><p><b>Solution.</b> A density change <span class=\"fl-inline\">\\delta n</span> spread over length <span class=\"fl-inline\">L</span> has curvature of order <span class=\"fl-inline\">\\delta n/L^2</span>. The diffusion equation predicts a rate of change of order <span class=\"fl-inline\">D\\delta n/L^2</span>. Divide the amplitude by this rate and use <span class=\"fl-inline\">L=0.010\\,\\mathrm m</span>.</p><span class=\"fl-display\">t_D\\sim\\frac{L^2}D=5.0\\ \\mathrm s</span><p>An exact coefficient depends on the initial profile and the boundaries. A feature of the same shape twice as wide in a correspondingly scaled apparatus takes about <span class=\"fl-inline\">20\\,\\mathrm s</span> to smooth by the same fraction.</p>",
    "heading": "Worked Example 7 -- Diffusion time scale",
    "kind": "example"
   },
   {
    "heading": "Self-check · Diffusion time after a pressure change",
    "kind": "check",
    "body": "<p>At fixed temperature, double the pressure of an ideal dilute gas and halve the width of a concentration feature. With a constant collision area and no convection, how does its smoothing time change?</p>",
    "answer": "<p>The density doubles, so <span class=\"fl-inline\">\\ell</span> and <span class=\"fl-inline\">D\\sim\\ell v/3</span> halve. In <span class=\"fl-inline\">t_D\\sim L^2/D</span> the squared width falls by a factor of four. The net time is half its original value.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Thermal conductivity",
  "page": 16,
  "groups": [
   {
    "body": "<p>Consider an imaginary plane normal to <span class=\"fl-inline\">z</span> in a gas with no bulk flow. On average the same number of molecules cross in either direction. Those arriving from the hotter side carry more energy apiece. The net heat flux therefore points toward lower temperature, as expressed by Fourier's law,</p><span class=\"fl-display\">\\frac1A\\frac{dQ}{dt}=-\\kappa\\frac{dT}{dz}</span><p>For an ideal gas with fixed molecular degrees of freedom, write the mean thermal energy per molecule as</p><span class=\"fl-display\">\\bar\\varepsilon=\\frac{kT}{\\gamma -1}</span><p>A flight samples a temperature difference of order <span class=\"fl-inline\">\\ell |dT/dz|</span>. Multiply by the energy derivative <span class=\"fl-inline\">k/(\\gamma-1)</span> to estimate the difference in energy transported per crossing. The rate of crossings per unit area has scale <span class=\"fl-inline\">nv</span>. Dropping numerical factors from the angular and speed averages gives</p><span class=\"fl-display\">\\kappa\\sim\\frac{kn\\ell v}{\\gamma -1}</span><p>The free path scales as <span class=\"fl-inline\">1/(n\\sigma_c)</span>. Substituting it removes the explicit number density,</p><span class=\"fl-display\">\\kappa\\sim\\frac1{\\gamma -1}\\frac{kv}{\\sigma _c}</span><p>The mechanism requires a temperature that changes little over a typical flight.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-43T-17-14.webp\" alt=\"Molecular transport carries energy from hot regions to cold regions · energy flux · hot cold\"></button><figcaption>Molecules last equilibrated about one mean free path away carry unequal energies across a temperature-gradient plane.</figcaption></figure>",
    "heading": "Energy carried by molecular flights",
    "major": true
   },
   {
    "body": "<p>In the bulk dilute-gas regime, raising density creates more energy carriers but shortens each carrier's free path in inverse proportion. The factors cancel, making thermal conductivity approximately independent of density at fixed temperature. This result is restricted to</p><span class=\"fl-display\">\\ell\\ll L_{\\mathrm{container}}</span><p>so that many intermolecular collisions occur across the temperature-variation scale. As density falls until <i>l</i> is comparable to the apparatus, molecules travel wall to wall and the continuum gradient model fails. Heat transfer then depends on geometry and molecule-wall accommodation and ultimately vanishes with the number of molecules.</p>",
    "heading": "Surprising density independence",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Estimate the thermal conductivity of a monatomic gas with <span class=\"fl-inline\">\\gamma=5/3</span>, speed scale <span class=\"fl-inline\">500\\,\\mathrm{m/s}</span> and collision area <span class=\"fl-inline\">4.0\\times10^{-19}\\,\\mathrm{m^2}</span>.</p><p><b>Solution.</b> For this gas <span class=\"fl-inline\">1/(\\gamma-1)=3/2</span>, the heat capacity per molecule in units of <span class=\"fl-inline\">k</span>. Multiply by <span class=\"fl-inline\">k=1.380649\\times10^{-23}\\,\\mathrm{J/K}</span> and the speed, then divide by the collision area.</p><span class=\"fl-display\">\\kappa\\sim\\frac1{2/3}\\frac{(1.380649\\times10^{-23})(500)}{4.0\\times10^{-19}}=2.59\\times10^{-2}\\ \\mathrm{W\\,m^{-1}\\,K^{-1}}</span><p>The result has dimensions of heat current per unit area divided by a temperature gradient. For <span class=\"fl-inline\">dT/dz=+10\\,\\mathrm{K/m}</span> it gives a heat flux near <span class=\"fl-inline\">-0.26\\,\\mathrm{W/m^2}</span>. The last digits in the substitution only track the arithmetic. A precise prediction requires averaging the collision rates and molecular speeds.</p>",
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
    "body": "<p><b>Problem.</b> A gas with <span class=\"fl-inline\">\\ell=0.10\\,\\mathrm{mm}</span> fills a gap of width <span class=\"fl-inline\">L=10\\,\\mathrm{cm}</span>. Test the bulk approximation before and after reducing the density by a factor of <span class=\"fl-inline\">10^4</span> at fixed collision area.</p><p><b>Solution.</b> The Knudsen number compares the microscopic sampling length to the gap width,</p><span class=\"fl-display\">\\mathrm{Kn}=\\frac\\ell L</span><p>Initially <span class=\"fl-inline\">L=100\\,\\mathrm{mm}</span> and <span class=\"fl-inline\">\\mathrm{Kn}=0.10/100=10^{-3}</span>. A molecule typically collides many times on the scale of the gap.</p><p>Since <span class=\"fl-inline\">\\ell</span> is inversely proportional to density, the second run gives</p><span class=\"fl-display\">\\ell'=10^4\\ell=1.0\\,\\mathrm m,\\qquad \\mathrm{Kn}'=10.</span><p>The gas now samples the walls directly. The bulk Fourier law cannot predict the heat transfer without information about energy exchange at the walls.</p>",
    "heading": "Worked Example 9 -- Knudsen check",
    "kind": "example"
   },
   {
    "body": "<p>Diffusion transports particles, electrical conduction transports charge, and thermal conduction transports energy. Each has a flux proportional to a generalized driving gradient or force in the near-equilibrium regime. Microscopic flights set the response coefficients. Conservation equations then determine how densities, charge, or temperature evolve.</p>",
    "heading": "Transport coefficient family",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A dilute gas is heated from <span class=\"fl-inline\">300</span> to <span class=\"fl-inline\">600\\,\\mathrm K</span>. How do <span class=\"fl-inline\">D</span> and <span class=\"fl-inline\">\\kappa</span> change if density stays fixed? How does the answer change at fixed pressure? Keep the collision area and molecular degrees of freedom constant.</p><p><b>Solution.</b> A typical molecular speed grows as <span class=\"fl-inline\">\\sqrt T</span>. Diffusion scales as <span class=\"fl-inline\">\\ell v</span>, whereas heat conduction scales as <span class=\"fl-inline\">n\\ell v</span> times the heat capacity per molecule. Substitute <span class=\"fl-inline\">\\ell\\sim1/(n\\sigma_c)</span> and suppress numerical factors,</p><span class=\"fl-display\">D\\sim\\frac v{n\\sigma _c}\\propto\\frac{\\sqrt T}n,\\quad \\kappa\\propto\\sqrt T</span><p>At fixed density both coefficients grow by <span class=\"fl-inline\">\\sqrt2</span>. At fixed pressure the ideal gas law gives <span class=\"fl-inline\">n=p/(kT)</span>, so the density halves. The free path then doubles, giving</p><span class=\"fl-display\">\\frac{D_2}{D_1}=2\\sqrt2,\\qquad \\frac{\\kappa_2}{\\kappa_1}=\\sqrt2.</span><p>Real collision areas can depend on relative speed. Both runs must also stay in the bulk regime for these estimates to apply.</p>",
    "heading": "Worked Example 10 -- Scaling with temperature",
    "kind": "example"
   },
   {
    "heading": "Self-check · A thermal gradient across a thin layer",
    "kind": "check",
    "body": "<p>A cell is <span class=\"fl-inline\">1\\,\\mathrm{cm}</span> wide, but nearly all the temperature change occurs in a layer <span class=\"fl-inline\">10\\,\\mu\\mathrm m</span> thick. The mean free path is <span class=\"fl-inline\">5\\,\\mu\\mathrm m</span>. Does the small ratio <span class=\"fl-inline\">\\ell/L_{\\rm cell}</span> justify a bulk conductivity law throughout?</p>",
    "answer": "<p>Compare the path with the distance over which temperature varies. Convert the cell width to <span class=\"fl-inline\">10^4\\,\\mu\\mathrm m</span> and form both ratios,</p><span class=\"fl-display\">\\frac{\\ell}{L_{\\rm cell}}=\\frac5{10^4}=5\\times10^{-4},\\qquad \\frac{\\ell}{L_{\\rm layer}}=\\frac5{10}=0.5.</span><p>A molecule can sample much of the temperature change in one flight within the layer. The small ratio for the full cell cannot justify a local conductivity law there.</p>"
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
    "body": "<p><b>Problem.</b> A dilute beam loses <span class=\"fl-inline\">20\\%</span> of its remaining particles to collisions in every microsecond. Assuming constant hazard, find the mean free time and the fraction left after three microseconds.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">S</span> for the collision-free fraction. The short-interval rule <span class=\"fl-inline\">S(t+dt)=S(t)(1-dt/\\tau)</span> gives <span class=\"fl-inline\">S'=-S/\\tau</span> with <span class=\"fl-inline\">S(0)=1</span>. Use the observed survival to fix the time scale,</p><span class=\"fl-display\">S(t)=e^{-t/\\tau},\\qquad \\tau=\\frac{-1\\,\\mu\\mathrm s}{\\ln(0.8)}</span><span class=\"fl-display\">\\simeq4.48\\,\\mu\\mathrm s.</span><p>Thus <span class=\"fl-inline\">S(3\\,\\mu\\mathrm s)=0.8^3=0.512</span>. The density <span class=\"fl-inline\">-S'</span> integrates to <span class=\"fl-inline\">S(0)-S(\\infty)=1</span>. A changing density along the beam could spoil this single exponential.</p>",
    "heading": "Worked example 1 - Collision survival",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Two kinds of collision",
    "kind": "check",
    "body": "<p>A second independent gas would transmit <span class=\"fl-inline\">90\\%</span> over each microsecond by itself. What fraction survives one microsecond in the mixture?</p>",
    "answer": "<p>A survivor must avoid both collision types. The two survival probabilities multiply to <span class=\"fl-inline\">0.8(0.9)=0.72</span>, which is equivalent to adding their constant hazards.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A collision counter records every completed flight in a long run. The time distribution is exponential with mean <span class=\"fl-inline\">8.00\\,\\mathrm{ns}</span>. Find its median and the fraction of flights longer than the mean.</p><p><b>Solution.</b> The mean follows from integrating <span class=\"fl-inline\">tp(t)</span> by parts. The remaining area is that under the survival curve,</p><span class=\"fl-display\">\\langle T\\rangle=\\int_0^\\infty e^{-t/\\tau}\\,dt=\\tau.</span><p>Setting the survival to <span class=\"fl-inline\">1/2</span> gives <span class=\"fl-inline\">t_{1/2}=\\tau\\ln 2=5.55\\,\\mathrm{ns}</span>. Only <span class=\"fl-inline\">e^{-1}\\simeq36.8\\%</span> of flights exceed the mean. The long tail pulls the average above the median.</p>",
    "heading": "Worked example 2 - Mean and median free time",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Long flights and total flight time",
    "kind": "check",
    "body": "<p>What fraction of the total observation time lies in those flights longer than the mean?</p>",
    "answer": "<p>Weight each completed flight by its duration and divide by the mean duration. With <span class=\"fl-inline\">u=t/\\tau</span>, the fraction is</p><span class=\"fl-display\">\\int_1^\\infty ue^{-u}\\,du=2/e\\simeq0.736.</span><p>Thus a minority of the flights account for most of the time.</p>"
   },
   {
    "body": "<p><b>Problem.</b> Two independent molecules have each avoided a collision so far, one for <span class=\"fl-inline\">2\\,\\mathrm{ns}</span> and the other for <span class=\"fl-inline\">20\\,\\mathrm{ns}</span>. With constant hazard and <span class=\"fl-inline\">\\tau=5\\,\\mathrm{ns}</span>, compare their chances of lasting a further <span class=\"fl-inline\">3\\,\\mathrm{ns}</span>.</p><p><b>Solution.</b> Let <span class=\"fl-inline\">s</span> denote the elapsed age. Among all flights lasting to <span class=\"fl-inline\">s</span>, count the fraction also lasting to <span class=\"fl-inline\">s+t</span>,</p><span class=\"fl-display\">\\frac{S(s+t)}{S(s)}=\\frac{e^{-(s+t)/\\tau}}{e^{-s/\\tau}}=e^{-t/\\tau}.</span><p>Both chances equal <span class=\"fl-inline\">e^{-3/5}=0.549</span>. The initial probability of reaching age <span class=\"fl-inline\">20\\,\\mathrm{ns}</span> is much smaller, but that event is already known to have occurred.</p>",
    "heading": "Worked example 3 - Memorylessness",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · A clock with a deadline",
    "kind": "check",
    "body": "<p>Suppose every flight ends at a wall exactly <span class=\"fl-inline\">6\\,\\mathrm{ns}</span> after launch. What are the chances of lasting three more nanoseconds at ages two and four nanoseconds?</p>",
    "answer": "<p>At age two, four nanoseconds remain and survival for three is certain. At age four, only two remain and the chance is zero. A fixed deadline destroys memorylessness.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A molecule sweeps a collision tube of area <span class=\"fl-inline\">5.0\\times10^{-19}\\,\\mathrm{m^2}</span> through stationary targets of density <span class=\"fl-inline\">2.0\\times10^{24}\\,\\mathrm{m^{-3}}</span>. Compare the probabilities of at least one hit in <span class=\"fl-inline\">10\\,\\mathrm{nm}</span> and <span class=\"fl-inline\">2\\,\\mu\\mathrm m</span>.</p><p><b>Solution.</b> An advance <span class=\"fl-inline\">dx</span> samples volume <span class=\"fl-inline\">\\sigma_c dx</span>. Its expected target count <span class=\"fl-inline\">n_0\\sigma_c dx</span> is dimensionless. For independent targets the probability of a collision in the whole layer is</p><span class=\"fl-display\">P_{\\rm hit}=1-e^{-n_0\\sigma_c x}.</span><p>Here <span class=\"fl-inline\">n_0\\sigma_c=10^6\\,\\mathrm{m^{-1}}</span>. The thin layer gives <span class=\"fl-inline\">1-e^{-0.01}\\simeq0.00995</span>, close to the linear estimate <span class=\"fl-inline\">0.01</span>. The thick layer gives <span class=\"fl-inline\">1-e^{-2}\\simeq0.865</span>. Its expected count of two in the unperturbed tube cannot be a probability.</p>",
    "heading": "Worked example 4 - Swept collision tube",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · A thin layer and a thick layer",
    "kind": "check",
    "body": "<p>In this model what thickness transmits exactly half the beam without collision?</p>",
    "answer": "<p>Set the exponential survival to one half. The required thickness is <span class=\"fl-inline\">\\ln 2/(n_0\\sigma_c)=0.693\\,\\mu\\mathrm m</span>, shorter than one mean free path.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A test particle has mean path <span class=\"fl-inline\">240\\,\\mathrm{nm}</span> at <span class=\"fl-inline\">400\\,\\mathrm{m/s}</span>. Find the mean flight time, then double the stationary target density while keeping speed and cross section fixed.</p><p><b>Solution.</b> At constant speed, distance equals speed times duration for every flight. Hence the initial mean time is</p><span class=\"fl-display\">\\tau=\\frac{\\ell}{v}=\\frac{240\\times10^{-9}\\,\\mathrm m}{400\\,\\mathrm{m/s}}</span><span class=\"fl-display\">=0.600\\,\\mathrm{ns}.</span><p>A tube of length <span class=\"fl-inline\">\\ell</span> contains one target on average, so <span class=\"fl-inline\">n_0\\sigma_c\\ell=1</span>. Doubling <span class=\"fl-inline\">n_0</span> halves the path to <span class=\"fl-inline\">120\\,\\mathrm{nm}</span> and halves the mean time to <span class=\"fl-inline\">0.300\\,\\mathrm{ns}</span>.</p>",
    "heading": "Worked example 5 - Density scaling of free path",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Speed and density in separate runs",
    "kind": "check",
    "body": "<p>At the doubled density, what changes if the particle speed also doubles and the cross section stays constant?</p>",
    "answer": "<p>The path stays at <span class=\"fl-inline\">120\\,\\mathrm{nm}</span> because the coverage per meter is unchanged. The mean time halves again to <span class=\"fl-inline\">0.150\\,\\mathrm{ns}</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> At target density <span class=\"fl-inline\">10^{22}\\,\\mathrm{m^{-3}}</span> a beam particle suffers <span class=\"fl-inline\">2.0\\times10^6</span> collisions per second at <span class=\"fl-inline\">500\\,\\mathrm{m/s}</span>. At twice the speed the rate rises to <span class=\"fl-inline\">3.0\\times10^6\\,\\mathrm{s^{-1}}</span>. Is a constant cross section consistent with these ideal data?</p><p><b>Solution.</b> A beam particle sweeps out an effective volume <span class=\"fl-inline\">v\\sigma_c</span> per second. Divide the observed collision rate <span class=\"fl-inline\">\\nu</span> by the incident flux scale to get an area,</p><span class=\"fl-display\">\\sigma_c=\\frac{\\nu}{n_0v}.</span><p>The first run gives <span class=\"fl-inline\">4.0\\times10^{-19}\\,\\mathrm{m^2}</span> and the second gives <span class=\"fl-inline\">3.0\\times10^{-19}\\,\\mathrm{m^2}</span>. The faster beam has a larger rate but a smaller effective area. An interaction that depends on encounter energy could give such a change.</p>",
    "heading": "Worked example 6 - Effective cross section",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Distinguishing rate from cross section",
    "kind": "check",
    "body": "<p>What rate should the second run give for hard spheres of fixed radius with stationary targets?</p>",
    "answer": "<p>The area would be unchanged and doubling the speed would double the rate to <span class=\"fl-inline\">4.0\\times10^6\\,\\mathrm{s^{-1}}</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A tracer has <span class=\"fl-inline\">m=4.0\\times10^{-26}\\,\\mathrm{kg}</span> and complete momentum resets at Poisson times with mean interval <span class=\"fl-inline\">2.0\\,\\mathrm{ns}</span>. Calculate the steady drift under <span class=\"fl-inline\">F=6.0\\times10^{-18}\\,\\mathrm N</span> and compare with a thermal speed of <span class=\"fl-inline\">300\\,\\mathrm{m/s}</span>.</p><p><b>Solution.</b> The random velocity after each reset averages to zero. The directed increment is the acceleration times the age of the current flight. At a random time the mean age is <span class=\"fl-inline\">\\tau</span> in this model,</p><span class=\"fl-display\">v_d=\\frac{F\\tau}{m}=0.30\\,\\mathrm{m/s}.</span><p>The drift is only one part in a thousand of the thermal speed. Reversing the force reverses the drift while the leading thermal spread at fixed temperature is unchanged.</p>",
    "heading": "Worked example 7 - Force-induced drift",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Drift under a reversed force",
    "kind": "check",
    "body": "<p>A flow of unknown speed adds the same offset to both measurements. The observed velocities are <span class=\"fl-inline\">+0.38</span> and <span class=\"fl-inline\">-0.22\\,\\mathrm{m/s}</span>. Find the offset.</p>",
    "answer": "<p>Take the mean of the two readings to cancel drift. The flow is <span class=\"fl-inline\">+0.08\\,\\mathrm{m/s}</span> and the half difference recovers <span class=\"fl-inline\">0.30\\,\\mathrm{m/s}</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A reset process alternates flights lasting <span class=\"fl-inline\">1\\,\\mathrm{ms}</span> and <span class=\"fl-inline\">3\\,\\mathrm{ms}</span>. At an instant chosen uniformly from many cycles, find the mean time elapsed since the last reset.</p><p><b>Solution.</b> The short flight occupies a quarter of each cycle, the long flight three quarters. Within a flight the observation time is uniform. Average the two midpoint ages with the time fractions,</p><span class=\"fl-display\">\\langle A\\rangle=\\tfrac14(0.5)+\\tfrac34(1.5)</span><span class=\"fl-display\">=1.25\\,\\mathrm{ms}</span><p>when the numbers in the first line are in milliseconds. Using half the mean flight length in time would give <span class=\"fl-inline\">1\\,\\mathrm{ms}</span>. That weights flights equally even though they occupy different shares of the clock.</p>",
    "heading": "Worked example 8 - Observation-time weighting",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Sampling flights and sampling time",
    "kind": "check",
    "body": "<p>Compare with exponentially distributed flight times having the same mean of <span class=\"fl-inline\">2\\,\\mathrm{ms}</span>. What is the mean age there?</p>",
    "answer": "<p>At stationarity, age exceeds <span class=\"fl-inline\">t</span> exactly when the preceding interval of length <span class=\"fl-inline\">t</span> contains no impact. For Poisson impacts the resulting exponential age has mean <span class=\"fl-inline\">2\\,\\mathrm{ms}</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A tracer has a collision every <span class=\"fl-inline\">0.50\\,\\mathrm{ns}</span> on average. Each Poisson impact retains <span class=\"fl-inline\">80\\%</span> of the incoming mean directed momentum. Find the relaxation time and the fraction of directed momentum left <span class=\"fl-inline\">5.0\\,\\mathrm{ns}</span> after switching off the force.</p><p><b>Solution.</b> In time <span class=\"fl-inline\">dt</span> a fraction <span class=\"fl-inline\">dt/\\tau</span> collide, losing on average <span class=\"fl-inline\">0.20</span> of their directed momentum. With <span class=\"fl-inline\">P</span> the ensemble mean, this gives</p><span class=\"fl-display\">\\dot P=-\\frac{0.20}{\\tau}P,\\qquad \\tau_p=\\frac{\\tau}{0.20}.</span><p>Hence <span class=\"fl-inline\">\\tau_p=2.5\\,\\mathrm{ns}</span> and <span class=\"fl-inline\">P(5\\,\\mathrm{ns})/P(0)=e^{-2}\\simeq0.135</span>. The momentum decays over several collision times.</p>",
    "heading": "Worked example 9 - Momentum relaxation",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Momentum retained per impact",
    "kind": "check",
    "body": "<p>A second tracer has twice the mass but the same momentum relaxation time in every direction. Compare their force mobilities.</p>",
    "answer": "<p>Since <span class=\"fl-inline\">\\mu=\\tau_p/m</span>, the heavier tracer has half the mobility. Equal collision rates alone would not imply equal relaxation times.</p>"
   },
   {
    "body": "<p><b>Problem.</b> Two species have the same density <span class=\"fl-inline\">n=10^{16}\\,\\mathrm{m^{-3}}</span> and force mobility <span class=\"fl-inline\">\\mu=2.0\\times10^{14}\\,\\mathrm{s/kg}</span>. Their charges are <span class=\"fl-inline\">\\pm1.6\\times10^{-19}\\,\\mathrm C</span>. Calculate the total current density at <span class=\"fl-inline\">E=100\\,\\mathrm{V/m}</span>.</p><p><b>Solution.</b> Their velocities <span class=\"fl-inline\">v_\\pm=\\pm\\mu |q|E</span> are <span class=\"fl-inline\">\\pm3.2\\times10^{-3}\\,\\mathrm{m/s}</span>. The signed crossing rates per unit area are <span class=\"fl-inline\">nv_\\pm</span>. Multiplying by each carrier charge makes their contributions add,</p><span class=\"fl-display\">j=2nq^2\\mu E\\simeq1.02\\times10^{-5}\\,\\mathrm{A/m^2}.</span><p>The two particle fluxes cancel even though a conventional current flows. This calculation assumes that the field does not change the mobilities or the mobile densities.</p>",
    "heading": "Worked example 10 - Conductivity from carriers",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Opposite charges in equal numbers",
    "kind": "check",
    "body": "<p>If the negative carriers are trapped at rest while the positive carriers remain equally mobile in the same field, what happens to <span class=\"fl-inline\">j</span>?</p>",
    "answer": "<p>The trapped charges contribute no crossing current. The moving positive carriers still contribute <span class=\"fl-inline\">5.12\\times10^{-6}\\,\\mathrm{A/m^2}</span> along the field.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A table lists a positive mobility <span class=\"fl-inline\">u=1.6\\times10^{-4}\\,\\mathrm{m^2/(V\\,s)}</span> for ions of charge <span class=\"fl-inline\">q=-1.6\\times10^{-19}\\,\\mathrm C</span>. Find the force mobility and the signed drift in a field of <span class=\"fl-inline\">250\\,\\mathrm{V/m}</span>.</p><p><b>Solution.</b> The units identify speed per electric field. Since <span class=\"fl-inline\">v_d=\\mu qE</span> for force mobility <span class=\"fl-inline\">\\mu</span>, the tabulated magnitude obeys <span class=\"fl-inline\">u=\\mu |q|</span>. Thus</p><span class=\"fl-display\">\\mu=\\frac{u}{|q|}=1.0\\times10^{15}\\,\\mathrm{s/kg}.</span><p>The negative ion drifts against the field with <span class=\"fl-inline\">v_d=-uE=-0.040\\,\\mathrm{m/s}</span>. The charge sign enters when converting a speed to a signed velocity.</p>",
    "heading": "Worked example 11 - Mobility conversion",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · A mobility table for negative ions",
    "kind": "check",
    "body": "<p>For <span class=\"fl-inline\">n=10^{15}\\,\\mathrm{m^{-3}}</span>, which conductivity formula uses the table entry directly? Evaluate it.</p>",
    "answer": "<p>Each carrier contributes charge magnitude once in <span class=\"fl-inline\">\\sigma=n|q|u=2.56\\times10^{-8}\\,\\mathrm{S/m}</span>. The drift response to the field already contains the other charge factor.</p>"
   },
   {
    "body": "<p><b>Problem.</b> At <span class=\"fl-inline\">x=-1.0\\,\\mathrm{mm}</span> the tracer density is <span class=\"fl-inline\">4.0\\times10^{17}\\,\\mathrm{m^{-3}}</span>. At <span class=\"fl-inline\">x=+1.0\\,\\mathrm{mm}</span> it is <span class=\"fl-inline\">6.0\\times10^{17}\\,\\mathrm{m^{-3}}</span>. Estimate the flux at the center for a linear profile and <span class=\"fl-inline\">D=2.0\\times10^{-5}\\,\\mathrm{m^2/s}</span>.</p><p><b>Solution.</b> Molecules arriving from the right sample higher concentrations near their last collisions than those arriving from the left. Subtract the left density from the right and divide by the full sample separation,</p><span class=\"fl-display\">n'=\\frac{2.0\\times10^{17}}{2.0\\times10^{-3}}\\,\\mathrm{m^{-4}}</span><span class=\"fl-display\">=1.0\\times10^{20}\\,\\mathrm{m^{-4}}.</span><p>Fick's law gives <span class=\"fl-inline\">J_x=-Dn'=-2.0\\times10^{15}\\,\\mathrm{m^{-2}s^{-1}}</span>. The net transport is to the left.</p>",
    "heading": "Worked example 12 - Down-gradient diffusion",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Inferring a gradient from two samples",
    "kind": "check",
    "body": "<p>What uniform rightward gas velocity would cancel the diffusive flux at the center?</p>",
    "answer": "<p>The local density is <span class=\"fl-inline\">5.0\\times10^{17}\\,\\mathrm{m^{-3}}</span>. Setting <span class=\"fl-inline\">nu+J_x=0</span> gives <span class=\"fl-inline\">u=4.0\\times10^{-3}\\,\\mathrm{m/s}</span> at this instant. The two contributions are equal in magnitude and point in opposite directions.</p>"
   },
   {
    "body": "<p><b>Problem.</b> In an isotropic gas the rms speed is <span class=\"fl-inline\">480\\,\\mathrm{m/s}</span>. Each velocity component loses memory exponentially in <span class=\"fl-inline\">1.5\\,\\mathrm{ns}</span>. Find the rms speed along one axis and estimate the diffusion coefficient.</p><p><b>Solution.</b> Rotational symmetry makes all three component second moments equal. Since <span class=\"fl-inline\">v^2=v_x^2+v_y^2+v_z^2</span>, each contributes one third of the total,</p><span class=\"fl-display\">\\langle v_x^2\\rangle=\\frac{480^2}{3}\\,\\mathrm{m^2/s^2}.</span><p>The component rms speed is <span class=\"fl-inline\">480/\\sqrt3\\simeq277\\,\\mathrm{m/s}</span>. Multiplying its square by the correlation time gives <span class=\"fl-inline\">D_x=\\langle v_x^2\\rangle\\tau\\simeq1.15\\times10^{-4}\\,\\mathrm{m^2/s}</span>.</p>",
    "heading": "Worked example 13 - Isotropic factor one third",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Isotropy versus directional bias",
    "kind": "check",
    "body": "<p>Suppose half the total mean squared speed lies along <span class=\"fl-inline\">x</span> and each component keeps the same correlation time. By what factor would <span class=\"fl-inline\">D_x</span> change?</p>",
    "answer": "<p>Its value increases by <span class=\"fl-inline\">(1/2)/(1/3)=1.5</span>. The sum of the three directional diffusion coefficients stays fixed if the total mean squared speed stays fixed.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A dilute tracer at <span class=\"fl-inline\">300\\,\\mathrm K</span> has <span class=\"fl-inline\">D=8.28\\times10^{-11}\\,\\mathrm{m^2/s}</span>. Use equilibrium in a weak conservative force to infer its force mobility. Take <span class=\"fl-inline\">k=1.38\\times10^{-23}\\,\\mathrm{J/K}</span>.</p><p><b>Solution.</b> The Boltzmann density <span class=\"fl-inline\">n\\propto e^{-U/(kT)}</span> has derivative <span class=\"fl-inline\">n'=nF/(kT)</span> because <span class=\"fl-inline\">F=-U'</span>. At equilibrium, upward and downward particle fluxes balance,</p><span class=\"fl-display\">0=n\\mu F-Dn'=nF\\left(\\mu-\\frac{D}{kT}\\right).</span><p>For a nonzero force this gives <span class=\"fl-inline\">\\mu=D/(kT)=2.00\\times10^{10}\\,\\mathrm{s/kg}</span>. Multiplying this mobility by an energy restores the diffusion units of area per time.</p>",
    "heading": "Worked example 14 - Einstein relation by equilibrium",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · A mobility measurement from diffusion",
    "kind": "check",
    "body": "<p>What steady drift would this mobility predict for a force of <span class=\"fl-inline\">3.0\\times10^{-16}\\,\\mathrm N</span> before a compensating concentration gradient develops?</p>",
    "answer": "<p>Multiplying by the force gives <span class=\"fl-inline\">6.0\\,\\mu\\mathrm{m/s}</span> in the force direction. This prediction assumes the response remains linear and isothermal.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A periodic tracer density has a small sinusoidal modulation of wavelength <span class=\"fl-inline\">2.00\\,\\mathrm{cm}</span>. Its diffusion coefficient is <span class=\"fl-inline\">1.00\\times10^{-5}\\,\\mathrm{m^2/s}</span>. Find the time for the modulation amplitude to fall by a factor of <span class=\"fl-inline\">e</span>.</p><p><b>Solution.</b> Write the density as <span class=\"fl-inline\">n_0+A(t)\\cos(2\\pi x/L)</span>. Two spatial derivatives multiply the cosine by <span class=\"fl-inline\">-(2\\pi/L)^2</span>. Substitution into <span class=\"fl-inline\">\\partial_t n=D\\partial_x^2 n</span> gives</p><span class=\"fl-display\">\\dot A=-\\frac{4\\pi^2D}{L^2}A,\\qquad \\tau=\\frac{L^2}{4\\pi^2D}.</span><p>The decay time is <span class=\"fl-inline\">1.01\\,\\mathrm s</span>. Balancing derivatives gives the general scaling <span class=\"fl-inline\">L^2/D</span>, while the periodic shape fixes the numerical coefficient.</p>",
    "heading": "Worked example 15 - Diffusive time scale",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Diffusion of a periodic pattern",
    "kind": "check",
    "body": "<p>If the wavelength doubles, how much of the initial modulation remains after one original decay time?</p>",
    "answer": "<p>The new decay time is four times as long. The remaining fraction is <span class=\"fl-inline\">e^{-1/4}\\simeq0.779</span>, larger than the original <span class=\"fl-inline\">e^{-1}</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> Over <span class=\"fl-inline\">4.0\\,\\mathrm s</span> the center of a cloud moves <span class=\"fl-inline\">12\\,\\mathrm{mm}</span> to the right. Its rms width along that axis grows from <span class=\"fl-inline\">2.0</span> to <span class=\"fl-inline\">6.0\\,\\mathrm{mm}</span>. Infer the uniform flow speed and the molecular diffusion coefficient.</p><p><b>Solution.</b> For number flux <span class=\"fl-inline\">J_x=nu-D\\,\\partial_x n</span>, constant <span class=\"fl-inline\">u</span> shifts the center, while diffusion increases the central variance by <span class=\"fl-inline\">2Dt</span>. The speed is <span class=\"fl-inline\">12/4=3.0\\,\\mathrm{mm/s}</span>. Subtract the squared widths,</p><span class=\"fl-display\">D=\\frac{6^2-2^2}{2(4)}\\,\\mathrm{mm^2/s}</span><span class=\"fl-display\">=4.0\\times10^{-6}\\,\\mathrm{m^2/s}.</span><p>Inert markers should move with this same mean velocity. Spatially varying flow or turbulence can also broaden the cloud, so that agreement of the centers alone is insufficient.</p>",
    "heading": "Worked example 16 - Convection separation",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · A moving tracer cloud",
    "kind": "check",
    "body": "<p>What value would be inferred by including the squared center shift in the variance increase?</p>",
    "answer": "<p>The extra contribution would be <span class=\"fl-inline\">12^2/(2\\times4)=18\\,\\mathrm{mm^2/s}</span>. Adding this to the correct value gives an apparent <span class=\"fl-inline\">22\\,\\mathrm{mm^2/s}</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the bulk heat flux through a dilute gas with <span class=\"fl-inline\">v=400\\,\\mathrm{m/s}</span>, <span class=\"fl-inline\">\\gamma=1.4</span>, <span class=\"fl-inline\">\\sigma_c=4.0\\times10^{-19}\\,\\mathrm{m^2}</span> and <span class=\"fl-inline\">dT/dx=-30\\,\\mathrm{K/m}</span>. Take <span class=\"fl-inline\">k=1.38\\times10^{-23}\\,\\mathrm{J/K}</span> and omit geometric factors of order one.</p><p><b>Solution.</b> A molecule samples a temperature difference of order <span class=\"fl-inline\">\\ell|dT/dx|</span> and has heat capacity <span class=\"fl-inline\">k/(\\gamma-1)</span>. Multiply the resulting energy difference by a crossing rate of order <span class=\"fl-inline\">nv</span>. Using <span class=\"fl-inline\">n\\ell\\sigma_c\\simeq1</span> gives</p><span class=\"fl-display\">\\kappa\\sim\\frac{kv}{\\sigma_c(\\gamma-1)}</span><span class=\"fl-display\">\\simeq0.035\\,\\mathrm{W/(m\\,K)}.</span><p>The heat flux <span class=\"fl-inline\">-\\kappa\\,dT/dx</span> is about <span class=\"fl-inline\">1\\,\\mathrm{W/m^2}</span> toward positive <span class=\"fl-inline\">x</span>. The model predicts a scale, since it leaves out the angular averages.</p>",
    "heading": "Worked example 17 - Gas thermal conductivity",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Conductivity and temperature gradient",
    "kind": "check",
    "body": "<p>At fixed gradient and temperature, how does halving the density affect this estimate while <span class=\"fl-inline\">\\ell</span> remains small compared with the cell?</p>",
    "answer": "<p>The crossing rate halves while the typical sampled temperature difference doubles. These changes cancel in the heat flux estimate.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A gas has mean path <span class=\"fl-inline\">80\\,\\mathrm{nm}</span> at <span class=\"fl-inline\">100\\,\\mathrm{kPa}</span> in a <span class=\"fl-inline\">0.40\\,\\mathrm{mm}</span> gap. At what pressures does <span class=\"fl-inline\">\\mathrm{Kn}=\\ell/L</span> reach <span class=\"fl-inline\">0.01</span> and <span class=\"fl-inline\">1</span>? Assume constant temperature and collision area.</p><p><b>Solution.</b> The initial ratio is <span class=\"fl-inline\">80\\times10^{-9}/(4.0\\times10^{-4})=2.0\\times10^{-4}</span>. For an ideal gas at fixed temperature, <span class=\"fl-inline\">n\\propto p</span> and <span class=\"fl-inline\">\\ell\\propto1/p</span>. Hence</p><span class=\"fl-display\">\\mathrm{Kn}(p)=\\mathrm{Kn}_0\\frac{p_0}{p}=\\frac{20\\,\\mathrm{Pa}}{p}.</span><p>The two pressures are <span class=\"fl-inline\">2000\\,\\mathrm{Pa}</span> and <span class=\"fl-inline\">20\\,\\mathrm{Pa}</span>. At the second pressure, a single flight can span the gap, undermining a local transport description.</p>",
    "heading": "Worked example 18 - Knudsen validity",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Pressure at the crossover",
    "kind": "check",
    "body": "<p>A temperature variation is concentrated within a layer only <span class=\"fl-inline\">40\\,\\mu\\mathrm m</span> thick. At <span class=\"fl-inline\">2000\\,\\mathrm{Pa}</span> what ratio matters in that layer?</p>",
    "answer": "<p>The mean path is <span class=\"fl-inline\">4\\,\\mu\\mathrm m</span>. Relative to the thickness of the layer the ratio is <span class=\"fl-inline\">0.10</span>, ten times the value based on the full gap.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A detector records a Poisson process with mean interval <span class=\"fl-inline\">20\\,\\mathrm{ns}</span> for <span class=\"fl-inline\">2\\,\\mu\\mathrm s</span>, then <span class=\"fl-inline\">10\\,\\mathrm{ns}</span> for the next <span class=\"fl-inline\">2\\,\\mu\\mathrm s</span>. Find the expected total count and its standard deviation.</p><p><b>Solution.</b> Add the small-interval means <span class=\"fl-inline\">\\nu(t)\\,dt</span>. The integral of the rate is a sum over the two constant parts, with all times converted to nanoseconds,</p><span class=\"fl-display\">\\langle N\\rangle=\\frac{2000}{20}+\\frac{2000}{10}=300.</span><p>The counts in disjoint intervals are independent. Their variances add to <span class=\"fl-inline\">300</span>, so the standard deviation is <span class=\"fl-inline\">\\sqrt{300}\\simeq17.3</span> collisions. Using the arithmetic mean of the waiting times would average the wrong quantity.</p>",
    "heading": "Worked example 19 - Expected collision count",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Counting collisions at two rates",
    "kind": "check",
    "body": "<p>Repeat the full rate sequence twice in independent windows. How does the relative uncertainty in the combined count change?</p>",
    "answer": "<p>The expected count doubles to <span class=\"fl-inline\">600</span> and the relative standard deviation falls from <span class=\"fl-inline\">1/\\sqrt{300}</span> to <span class=\"fl-inline\">1/\\sqrt{600}</span>, a reduction by a factor of <span class=\"fl-inline\">\\sqrt2</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> Two parallel walls are so close compared with the mean free path that intermolecular collisions can be ignored. In each direction <span class=\"fl-inline\">3.0\\times10^{20}</span> molecules per square meter per second cross the gap. A molecule leaving the hot wall carries on average <span class=\"fl-inline\">8.0\\times10^{-22}\\,\\mathrm J</span> more than one leaving the cold wall. Find the heat flux.</p><p><b>Solution.</b> Equal number fluxes give no net flow of particles. Subtract the counterpropagating energy fluxes by multiplying the common crossing rate <span class=\"fl-inline\">\\Phi</span> by the difference of the two outgoing mean energies,</p><span class=\"fl-display\">J_Q=\\Phi(\\epsilon_h-\\epsilon_c)</span><span class=\"fl-display\">=0.24\\,\\mathrm{W/m^2}</span><p>toward the cold wall. Molecules remember the wall from which they departed. The supplied energy difference includes the effect of energy exchange at both surfaces.</p>",
    "heading": "Worked example 20 - Rarefied boundary transport",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Energy exchange at the walls",
    "kind": "check",
    "body": "<p>What would happen if evacuation halved the crossing rate and a surface treatment also halved the outgoing energy difference?</p>",
    "answer": "<p>The flux falls to one quarter of the original value, <span class=\"fl-inline\">0.060\\,\\mathrm{W/m^2}</span>. In this regime both the number of carriers and the degree of thermal accommodation matter.</p>"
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
