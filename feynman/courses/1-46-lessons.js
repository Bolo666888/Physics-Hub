Feynman.add('1-46', 'lessons', [
 {
  "id": "1",
  "title": "How a ratchet works",
  "page": 5,
  "groups": [
   {
    "body": "<p>Gas molecules strike vanes attached to an axle, making the axle jiggle randomly. A sawtooth wheel on the other end appears to allow forward steps while a spring-loaded pawl blocks reverse steps. If the device lifted a weight steadily while all parts remained at one temperature, its only net effect would be conversion of heat from a single reservoir into work. That is precisely the cyclic process forbidden by the Kelvin-Planck form of the second law.</p><p>The apparent paradox comes from analyzing the vanes as noisy while treating the pawl as perfectly quiet. But the pawl and wheel are matter at temperature <i>T</i>. They undergo Brownian motion. The spring must flex, and the pawl can fluctuate upward. When it is raised at the right moment, a backward step becomes possible. A component cannot be used as an ideal logical constraint while its thermal degrees of freedom are omitted from the system.</p>",
    "heading": "The tempting one-reservoir engine",
    "major": true
   },
   {
    "body": "<p>The pawl needs a restoring spring so it returns to the tooth after being lifted. If collisions were perfectly elastic and no damping existed, the pawl could bounce and remain temporarily clear, permitting reverse motion. A practical ratchet needs damping so the pawl settles. Damping converts organized mechanical energy into disordered internal energy and warms the wheel side. That heating increases pawl fluctuations, making backward events more likely. The very mechanism introduced to make the ratchet reliable also supplies the thermal noise that defeats one-temperature rectification.</p><p>The fluctuation-dissipation connection is the deeper lesson. Damping and random forcing are not independent accessories that one may choose separately at equilibrium. A system coupled strongly enough to dissipate energy into a bath is also kicked by that bath. Omitting the kicks while retaining damping produces a physically inconsistent model.</p>",
    "heading": "Why a spring and damping are essential",
    "major": true
   },
   {
    "body": "<p>Let <i>ε</i> be the energy needed to lift the pawl over a tooth. With no external load, a forward event on the vane side and a pawl-lifting reverse opportunity on the ratchet side are controlled by the same Boltzmann rarity,</p><span class=\"fl-display\">e^{-\\varepsilon/(kT)}</span><p>The tooth shape is asymmetric, but the complete transition pathways and their thermal probabilities restore balance. The wheel moves forward and backward irregularly, yet its long-time average angle does not drift.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-46T-06-17.webp\" alt=\"Thermal agitation drives microscopic steps in both directions · no preferred microscopic direction at one temperature\"></button><figcaption>At one temperature, forward vane kicks and pawl-lifting reverse opportunities occur with balancing rates.</figcaption></figure>",
    "heading": "Equal barriers at equal temperature",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A pawl barrier has height <span class=\"fl-inline\">\\varepsilon=8kT</span>. Estimate the fraction of attempts leading to an activated event in the simple thermal model.</p><p><b>Solution.</b> In this model the rate is <span class=\"fl-inline\">r=\\nu_0 e^{-\\varepsilon/(kT)}</span>, where <span class=\"fl-inline\">\\nu_0</span> sets the attempt frequency. Divide by <span class=\"fl-inline\">\\nu_0</span> to isolate the suppression due to the barrier.</p><span class=\"fl-display\">e^{-8}=3.35\\times10^{-4}</span><p>With <span class=\"fl-inline\">\\nu_0=10^6\\ \\mathrm{s^{-1}}</span> this corresponds to about <span class=\"fl-inline\">335</span> events per second, or a mean waiting time <span class=\"fl-inline\">1/r\\approx2.98\\ \\mathrm{ms}</span> at constant rate. A small probability per attempt can still give frequent events. Counting these events alone says nothing about the direction of net motion.</p>",
    "heading": "Worked Example 1 - Boltzmann rarity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At one temperature and zero load the forward and reverse rates are each <span class=\"fl-inline\">120\\ \\mathrm{s^{-1}}</span>. Each step has angular magnitude <span class=\"fl-inline\">\\theta=0.020\\ \\mathrm{rad}</span>. Find the mean angular velocity and total number of steps per second.</p><p><b>Solution.</b> Write the angle accumulated over time <span class=\"fl-inline\">t</span> as <span class=\"fl-inline\">\\Delta\\phi=\\theta(N_+-N_-)</span>. The mean counts are <span class=\"fl-inline\">r_+t</span> and <span class=\"fl-inline\">r_-t</span>. Divide the mean angle by <span class=\"fl-inline\">t</span> to get</p><span class=\"fl-display\">\\omega =\\theta (r_+-r_-)=0</span><p>Counting clicks without regard to direction instead adds the rates, giving <span class=\"fl-inline\">r_++r_-=240\\ \\mathrm{s^{-1}}</span>. For a single short trace the two counts need not coincide. Equilibrium constrains the long-run signed rate.</p>",
    "heading": "Worked Example 2 - Equal-temperature drift",
    "kind": "example"
   },
   {
    "body": "<p>Would making the teeth more asymmetric create equilibrium rotation at one temperature?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Shape changes barriers and attempt dynamics for complete forward and reverse paths, but detailed balance still forbids stationary current in thermal equilibrium. An asymmetric coordinate is not a free energy source.</p>"
   },
   {
    "body": "<p>Why can we not cool the pawl perfectly while still calling the entire machine a one-temperature device?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A cooled pawl is a second reservoir. Maintaining the temperature difference requires an external thermodynamic resource, so directed motion would no longer be extracted from one equilibrium bath.</p>"
   },
   {
    "heading": "Worked Example 2A · An apparent pause in a moving ratchet",
    "kind": "example",
    "body": "<p>For the same unloaded ratchet, assume independent Poisson steps in each direction. A camera samples the unwrapped angular position every <span class=\"fl-inline\">5.00\\ \\mathrm{ms}</span>. How often does no step occur between samples? How often do exactly two steps cancel?</p><p><b>Solution.</b> The expected number of steps in either direction separately is <span class=\"fl-inline\">120(0.00500)=0.600</span>. The combined Poisson mean is <span class=\"fl-inline\">1.20</span>, so</p><span class=\"fl-display\">P(N_+=N_-=0)=e^{-1.20}\\approx0.301.</span><p>Exactly two canceling steps require one of each sign. Multiply the two independent one-step probabilities.</p><span class=\"fl-display\">P(N_+=N_-=1)=(0.600e^{-0.600})^2</span><span class=\"fl-display\">\\approx0.108.</span><p>Both cases give identical positions in successive frames. Higher equal counts can also leave the angle unchanged. Counting unchanged frames alone would overestimate the chance that no step occurred.</p>"
   },
   {
    "heading": "Self-check · A two-step interval",
    "kind": "check",
    "body": "<p>An independent counter confirms exactly two clicks occurred in one sampling interval. For equal independent forward and reverse rates, what is the probability of returning to the original angle? Which other displacements are possible?</p>",
    "answer": "<p>Condition on two clicks. Equal forward and reverse rates make the four ordered sign pairs <span class=\"fl-inline\">++</span>, <span class=\"fl-inline\">+-</span>, <span class=\"fl-inline\">-+</span> and <span class=\"fl-inline\">--</span> equally likely. With step angle <span class=\"fl-inline\">\\theta=0.020\\,\\mathrm{rad}</span> the distribution is</p><span class=\"fl-display\">P(0)=\\frac24,\\qquad P(+2\\theta)=P(-2\\theta)=\\frac14.</span><p>The ratchet returns to its initial angle half the time. The two nonzero displacements are <span class=\"fl-inline\">+0.040</span> and <span class=\"fl-inline\">-0.040\\,\\mathrm{rad}</span>. Their contributions to the mean cancel.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The ratchet as an engine",
  "page": 7,
  "groups": [
   {
    "body": "<p>Now hold the vane side at <i>T<sub>1</sub></i> and the ratchet side at <i>T<sub>2</sub>&lt;T<sub>1</sub></i>. A forward step must borrow enough energy from the hot vane bath to lift the pawl and raise the load:</p><span class=\"fl-display\">E_+=\\varepsilon+L\\theta</span><p>Its rate is modeled as</p><span class=\"fl-display\">r_+=\\frac1{\\tau }e^{-(\\varepsilon+L\\theta )/(kT_1)}</span><p>A backward step begins when the colder pawl side supplies <i>ε</i> to lift the pawl:</p><span class=\"fl-display\">r_-=\\frac1{\\tau }e^{-\\varepsilon/(kT_2)}</span><p>During a forward step, heat <i>Q<sub>1</sub>=ε+Lθ</i> is taken from the hot side, work <i>W=Lθ</i> is delivered, and heat <i>Q<sub>2</sub>=ε</i> is deposited on the cold side when the pawl falls and damps. A backward step reverses these transfers. Energy is conserved in each completed event:</p><span class=\"fl-display\">Q_1=W+Q_2</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-46T-08-17.webp\" alt=\"Directed work requires a maintained temperature difference · vane reservoir · hot T1 · pawl reservoir · cold T2 · net work consumes the maintained temperature contrast\"></button><figcaption>Forward and backward steps cross different thermal barriers and exchange heat, work, and pawl energy.</figcaption></figure>",
    "heading": "Two temperatures and a load",
    "major": true
   },
   {
    "body": "<p>The mean angular velocity is</p><span class=\"fl-display\">\\omega =\\theta (r_+-r_-)</span><p>Positive drift requires</p><span class=\"fl-display\">\\frac{\\varepsilon+L\\theta }{T_1}&lt;\\frac{\\varepsilon}{T_2}</span><p>The direction follows this rate comparison, not the tooth labels alone. In particular, at zero load a hotter vane side, <i>T<sub>1</sub>&gt;T<sub>2</sub></i>, gives <i>r<sub>+</sub>&gt;r<sub>-</sub></i> and forward drift. If the pawl side is made hotter instead, <i>T<sub>2</sub>&gt;T<sub>1</sub></i>, then <i>r<sub>-</sub>&gt;r<sub>+</sub></i> and the mean rotation reverses. Swapping the reservoir ordering therefore reverses the engine; geometric asymmetry fixes which direction is called forward but cannot override the thermal ledger.</p><p>The stall or reversible load occurs when the rates are equal:</p><span class=\"fl-display\">\\frac{\\varepsilon+L_{\\mathrm{st}}\\theta }{T_1}=\\frac{\\varepsilon}{T_2}</span><p>Solving,</p><span class=\"fl-display\">L_{\\mathrm{st}}\\theta =\\varepsilon\\left(\\frac{T_1}{T_2}-1\\right)</span><p>At stall the average velocity and power are zero, but forward and backward events continue equally. An infinitesimal reduction of the load produces slow forward operation; an infinitesimal increase produces reverse operation. That two-way accessibility is the mechanical meaning of reversibility.</p>",
    "heading": "Net rate, angular velocity, and stall",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Let <i>T<sub>1</sub>=400 K</i>, <i>T<sub>2</sub>=300 K</i>, and <i>ε=1.20×10<sup>−20</sup> J</i>. Find the reversible work per step.</p><p><b>Solution.</b> From the balance relation,</p><span class=\"fl-display\">W_{\\mathrm{st}}=L_{\\mathrm{st}}\\theta =\\varepsilon\\left(\\frac{400}{300}-1\\right)=4.00\\times10^{-21}\\ \\mathrm J</span><p>The hot-side heat per forward step is <i>Q<sub>1</sub>=1.60×10<sup>−20</sup> J</i>, and cold-side heat is <i>Q<sub>2</sub>=1.20×10<sup>−20</sup> J</i>.</p><p><b>Check.</b> <i>Q<sub>1</sub>-Q<sub>2</sub>=4.00×10<sup>−21</sup> J=W</i>.</p>",
    "heading": "Worked Example 3 - Stall work",
    "kind": "example"
   },
   {
    "body": "<p>Assume that each backward step reverses all the heat and work transfers of a forward step, with no additional heat leak. At the balance point the rate exponents agree. Since <span class=\"fl-inline\">Q_1=\\varepsilon+L\\theta</span> and <span class=\"fl-inline\">Q_2=\\varepsilon</span> for one forward event, this gives</p><span class=\"fl-display\">\\frac{Q_1}{T_1}=\\frac{Q_2}{T_2}</span><p>The hot reservoir's entropy loss is exactly the cold one's gain. The event heat ratio is therefore</p><span class=\"fl-display\">\\frac{Q_2}{Q_1}=\\frac{T_2}{T_1}</span><p>During forward operation the mean work and hot heat rates are <span class=\"fl-inline\">W(r_+-r_-)</span> and <span class=\"fl-inline\">Q_1(r_+-r_-)</span>. Divide them before taking the limit of equal rates. The common net rate cancels and energy conservation gives</p><span class=\"fl-display\">\\eta_{\\mathrm{rev}}=\\frac W{Q_1}=1-\\frac{Q_2}{Q_1}=1-\\frac{T_2}{T_1}</span><p>Exactly at stall both rates of energy transfer vanish on average. The Carnot value is a limit of the running efficiency. A continuous heat leak would introduce another input term that does not vanish with the step current.</p>",
    "heading": "Carnot efficiency from activation balance",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An ideal ratchet approaches reversible stall between <span class=\"fl-inline\">T_1=500\\,\\mathrm K</span> and <span class=\"fl-inline\">T_2=300\\,\\mathrm K</span>. In the limit, a forward event takes <span class=\"fl-inline\">2.00\\,\\mathrm{pJ}</span> from the hot side. Find the heat rejected and work delivered in that event.</p><p><b>Solution.</b> Let <span class=\"fl-inline\">Q_1</span> and <span class=\"fl-inline\">Q_2</span> denote positive amounts absorbed and rejected. In the reversible limit the hot reservoir loses entropy <span class=\"fl-inline\">Q_1/T_1</span> and the cold reservoir gains <span class=\"fl-inline\">Q_2/T_2</span>. The two changes sum to zero, giving</p><span class=\"fl-display\">Q_2=Q_1\\frac{T_2}{T_1}=1.20\\ \\mathrm{pJ}</span><p>Energy conservation leaves <span class=\"fl-inline\">W=Q_1-Q_2=0.80\\,\\mathrm{pJ}</span> for the load. The efficiency is <span class=\"fl-inline\">W/Q_1=0.40</span>, which agrees with <span class=\"fl-inline\">1-T_2/T_1</span>. This limiting efficiency says nothing about the number of steps per second.</p>",
    "heading": "Worked Example 4 - Reversible efficiency",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Take <i>ε/(kT<sub>2</sub>)=6.00</i>, <i>(ε+Lθ)/(kT<sub>1</sub>)=5.50</i>, <i>τ=1.00 ms</i>, and <i>θ=0.0100 rad</i>. Find <i>r<sub>+</sub></i>, <i>r<sub>-</sub></i>, and <i>ω</i>.</p><p><b>Solution.</b> The rates are</p><span class=\"fl-display\">r_+=1000e^{-5.50}=4.09\\ \\mathrm s^{-1},\\quad  r_-=1000e^{-6.00}=2.48\\ \\mathrm s^{-1}</span><p>Thus</p><span class=\"fl-display\">\\omega =0.0100(4.09-2.48)=1.61\\times10^{-2}\\ \\mathrm{rad\\,s^{-1}}</span><p>The wheel still steps backward frequently; useful drift is the small difference of two noisy rates.</p>",
    "heading": "Worked Example 5 - Net rate away from stall",
    "kind": "example"
   },
   {
    "body": "<p>At <i>T<sub>1</sub>=T<sub>2</sub>=T</i>, the loaded model gives</p><span class=\"fl-display\">\\omega =\\frac{\\theta }{\\tau }e^{-\\varepsilon/(kT)}[e^{-L\\theta /(kT)}-1]</span><p>For positive resisting load, the bracket is negative, so the load drives backward slip rather than being lifted by one-bath fluctuations. For small <i>|Lθ|&lt;&lt; kT</i>, expand the exponential:</p><span class=\"fl-display\">\\omega \\approx -\\frac{\\theta ^2L}{\\tau  kT}e^{-\\varepsilon/(kT)}</span><p>This is a linear-response relation near equilibrium. Farther away, the torque-speed curve is strongly asymmetric. Electrical rectifiers show analogous nonlinear current-voltage curves, yet an equilibrium rectifier plus its own thermal noise cannot produce a dc current without a nonequilibrium resource.</p>",
    "heading": "One-temperature loaded response and rectification",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Let <i>θ=0.020 rad</i>, <i>τ=10<sup>−4</sup> s</i>, <i>ε=5kT</i>, and <i>Lθ=0.02kT</i>. Estimate <i>ω</i> with the linear approximation.</p><p><b>Solution.</b> Since <i>L=0.02kT/θ</i>,</p><span class=\"fl-display\">\\omega \\approx -\\frac{\\theta }{\\tau }e^{-5}(0.02)=-(200)(0.006738)(0.02)=-2.70\\times10^{-2}\\ \\mathrm{rad\\,s^{-1}}</span><p>The negative sign means the applied resisting torque drives motion in the backward direction. The approximation is reliable because the dimensionless load is only <i>0.02</i>.</p>",
    "heading": "Worked Example 6 - Small-load mobility",
    "kind": "example"
   },
   {
    "body": "<p>Is the reversible operating point the point of maximum power in the ideal two-temperature ratchet model?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>Let <span class=\"fl-inline\">r_+</span> and <span class=\"fl-inline\">r_-</span> be the forward and reverse step rates. The work delivered per net step is the load torque <span class=\"fl-inline\">L</span> times the tooth angle <span class=\"fl-inline\">\\theta</span>. Thus</p><span class=\"fl-display\">\\mathcal P=L\\theta(r_+-r_-).</span><p>Reversible balance makes the rates equal. Both the mean speed and the delivered power vanish at stall. Positive power needs a net forward rate under load, which in this model produces entropy and gives an efficiency below the reversible limit.</p>"
   },
   {
    "heading": "Worked example 6A - Which load gives the greatest power?",
    "kind": "example",
    "body": "<p><b>Problem.</b> Let <span class=\"fl-inline\">T_1/T_2=3/2</span> and <span class=\"fl-inline\">\\varepsilon=4k_BT_1</span>. Assume equal attempt frequencies, one tooth angle <span class=\"fl-inline\">\\theta</span> and no heat leak. In terms of the dimensionless load <span class=\"fl-inline\">x=L\\theta/(k_BT_1)</span>, find the maximum-power point. Compare its efficiency with the reversible limit.</p><p><b>Solution.</b> The barrier ratios for forward and reverse steps are <span class=\"fl-inline\">4+x</span> and <span class=\"fl-inline\">6</span>. Equal rates give stall at <span class=\"fl-inline\">x=2</span>. Multiply the net step rate by the work per step to obtain the dimensionless power,</p><span class=\"fl-display\">p(x)=\\frac{\\mathcal P\\,\\tau}{k_BT_1}</span><span class=\"fl-display\">=x\\left(e^{-(4+x)}-e^{-6}\\right).</span><p>At <span class=\"fl-inline\">x=0</span> the wheel turns without doing work. At <span class=\"fl-inline\">x=2</span> it bears a load without turning on average. Inside that interval, set the derivative to zero,</p><span class=\"fl-display\">p'(x)=(1-x)e^{-(4+x)}-e^{-6},</span><span class=\"fl-display\">1-x=e^{x-2}.</span><p>The left side decreases and the right side increases. Their unique crossing lies between <span class=\"fl-inline\">0.72</span> and <span class=\"fl-inline\">0.73</span>. Numerically, <span class=\"fl-inline\">x\\simeq0.7215</span> gives <span class=\"fl-inline\">p\\simeq0.00463</span>.</p><p>At this load the work fraction is <span class=\"fl-inline\">\\eta=x/(4+x)\\simeq15.3\\%</span>, below the reversible limit <span class=\"fl-inline\">1-T_2/T_1=1/3</span>. These particular numbers depend on the barrier model.</p>"
   },
   {
    "heading": "Self-check · Faster attempts",
    "kind": "check",
    "body": "<p>In the maximum-power example, reduce the common attempt time <span class=\"fl-inline\">\\tau</span> by half without changing the temperatures, tooth angle or activation barriers. What happens to the best load and to the maximum power?</p>",
    "answer": "<p>Both directional rates are proportional to <span class=\"fl-inline\">1/\\tau</span>. Halving the common attempt time therefore doubles the net rate at every load.</p><span class=\"fl-display\">\\mathcal P(L,\\tau/2)=2\\mathcal P(L,\\tau).</span><p>Multiplying an entire power curve by the same positive factor preserves the maximizing load. The maximum power doubles. The dimensionless optimum remains <span class=\"fl-inline\">x\\simeq0.7215</span>, and the work and heat per step stay fixed, so the efficiency there is unchanged.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Reversibility in mechanics",
  "page": 11,
  "groups": [
   {
    "body": "<p>For particles obeying Newton's equation with forces depending only on positions,</p><span class=\"fl-display\">m_i\\frac{d^2\\mathbf x_i}{dt^2}=\\mathbf F_i(\\mathbf x_1,\\ldots)</span><p>if <b><i>x</i></b><i><sub>i</sub>(t)</i> is a solution, then <b><i>x</i></b><i><sub>i</sub>(-t)</i> is also a solution. Velocities reverse while accelerations do not change sign under the second derivative. A film of perfectly elastic molecular collisions played backward shows another allowed mechanical history.</p><p>This does not say every state explores every imaginable configuration. Conserved energy, momentum, angular momentum, and other invariants restrict the accessible region. Nor does it guarantee rapid exploration: recurrence times can be fantastically long. The lecture's qualitative \"tries everything\" idea should be read with these qualifications. What matters for equilibrium balance is that microscopic dynamics do not privilege one current direction when all constraints and bath temperatures are symmetric.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-46T-12-16.webp\" alt=\"A reversible path can be retraced through neighboring equilibrium states · coordinate · potential · A B C\"></button><figcaption>Reversing all velocities traces an allowed microscopic path back through the same collisions.</figcaption></figure>",
    "heading": "Time reversal of a trajectory",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two equal masses collide elastically in one dimension. Show how to reverse the motion and check what happens to momentum and energy.</p><p><b>Solution.</b> A head-on elastic impact exchanges the velocities <span class=\"fl-inline\">u_1</span> and <span class=\"fl-inline\">u_2</span>. Let them be <span class=\"fl-inline\">3</span> and <span class=\"fl-inline\">-1\\,\\mathrm{m/s}</span>, respectively. The forward collision and the collision after reversing both velocities are, in <span class=\"fl-inline\">\\mathrm{m/s}</span>,</p><span class=\"fl-display\">(3,-1)\\longrightarrow(-1,3),\\qquad (1,-3)\\longrightarrow(-3,1).</span><p>The final pair in the second experiment is <span class=\"fl-inline\">(-u_1,-u_2)</span>. Both particles now retrace their original incoming paths.</p><p>For <span class=\"fl-inline\">1\\,\\mathrm{kg}</span> masses the forward momentum is <span class=\"fl-inline\">+2\\,\\mathrm{kg\\,m/s}</span> and the reversed momentum is <span class=\"fl-inline\">-2\\,\\mathrm{kg\\,m/s}</span>. Each is conserved during its own collision. Kinetic energy is <span class=\"fl-inline\">5\\,\\mathrm J</span> in all four states. Reversing only one velocity would generally fail to recreate the approach to the second collision.</p>",
    "heading": "Worked Example 7 - Time-reversing a collision",
    "kind": "example"
   },
   {
    "body": "<p>Maxwell imagined a gatekeeper sorting fast and slow molecules to create a temperature difference without apparent work. A spring-loaded trapdoor is a mechanical demon, but it fluctuates like the ratchet pawl and cannot sort indefinitely at one temperature. A finite controller must sense, store, act, and reset while coupled to physical degrees of freedom.</p><p>An observation can, in principle, correlate a blank register with a molecule's state reversibly. Reusing a finite register requires another step. The demon must restore its working memory, supply fresh blanks, or transfer the record elsewhere. Include these resources when deciding whether the device has completed a cycle.</p><p>Consider a symmetric memory whose bit is one with probability <span class=\"fl-inline\">p</span> and has no correlations available to the reset mechanism. Its logical entropy is</p><span class=\"fl-display\">S_{\\rm bit}=-k[p\\ln p+(1-p)\\ln(1-p)].</span><p>Resetting the memory to a known state removes that uncertainty. With no other entropy sink, the bath must gain at least <span class=\"fl-inline\">S_{\\rm bit}</span>. For equally probable inputs this gives <span class=\"fl-inline\">Q_{\\min}=kT\\ln 2</span> in the reversible limit. A biased bit can have a smaller entropy, so the state of the register before reset matters.</p>",
    "heading": "Maxwell's demon as a physical device",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Estimate the least heat transferred to a reservoir at <span class=\"fl-inline\">300\\,\\mathrm K</span> in an ideal reset of an initially unbiased bit.</p><p><b>Solution.</b> A memory with two equally likely logical states has entropy <span class=\"fl-inline\">k\\ln 2</span> associated with that choice. Resetting to a known state removes that entropy from the memory. With no other entropy sink, the reservoir must gain at least as much. In the reversible limit <span class=\"fl-inline\">Q_{\\min}/T=k\\ln 2</span>, so</p><span class=\"fl-display\">Q_{\\min}=kT\\ln2=(1.380649\\times10^{-23})(300)(0.693)=2.87\\times10^{-21}\\ \\mathrm J</span><p>For <span class=\"fl-inline\">10^{12}</span> independent unbiased bits this gives <span class=\"fl-inline\">2.87\\,\\mathrm{nJ}</span>. The estimate assumes an ideal operation without extra dissipation. A bit already known to be in the target state needs no such reduction in uncertainty.</p>",
    "heading": "Worked Example 8 - Landauer scale",
    "kind": "example"
   },
   {
    "body": "<p>Does information have energy simply because it is information?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Information is represented by physical states. Thermodynamic cost depends on the physical operation and logical transformation. The robust statement is about cyclic processing and logically irreversible reset, not a universal energy assigned to an abstract bit.</p>"
   },
   {
    "heading": "Self-check · Two identical records",
    "kind": "check",
    "body": "<p>Two registers contain identical copies of one unbiased bit. Each register separately looks random. If the reset mechanism can use both registers together, what is the ideal minimum heat for resetting the pair in a single bath at temperature <span class=\"fl-inline\">T</span>? Assume symmetric memory states and no other records.</p>",
    "answer": "<p>Only <span class=\"fl-inline\">00</span> and <span class=\"fl-inline\">11</span> occur, each with probability <span class=\"fl-inline\">1/2</span>. The joint entropy counts two possible pairs, even though each register viewed separately appears random.</p><span class=\"fl-display\">S_{\\rm pair}=-2k\\left(\\tfrac12\\ln\\tfrac12\\right)=k\\ln2.</span><p>A reversible controlled flip maps <span class=\"fl-inline\">11</span> to <span class=\"fl-inline\">10</span> and leaves <span class=\"fl-inline\">00</span> unchanged. The second register is now blank. Resetting the remaining unbiased bit ideally releases <span class=\"fl-inline\">Q_{\\rm bath,min}=T S_{\\rm pair}=kT\\ln2</span> to the bath. Counting the copies as independent would double the estimate.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Irreversibility",
  "page": 13,
  "groups": [
   {
    "body": "<p>A broken egg does not spontaneously reassemble, and mixed gases do not visibly separate, even though reversing every molecular velocity would produce an allowed return trajectory. The return state requires extraordinarily precise correlations among an enormous number of molecules. Ordinary macroscopic preparation specifies only coarse quantities such as energy, volume, and particle numbers, not those correlations. Almost all compatible microstates evolve toward macrostates with vastly greater multiplicity.</p><p>Irreversibility is therefore statistical. It is not an absolute logical impossibility of entropy decrease in a small fluctuating subsystem. It is the overwhelming typicality of entropy increase for macroscopic systems prepared in low-multiplicity conditions. The probability of a large spontaneous reversal becomes exponentially small in particle number.</p>",
    "heading": "Why reversible equations allow irreversible experience",
    "major": true
   },
   {
    "body": "<p>For a reversible isothermal expansion of an ideal gas,</p><span class=\"fl-display\">\\delta  Q=P\\,dV=\\frac{NkT}V\\,dV</span><p>Thus</p><span class=\"fl-display\">\\Delta S=\\int\\frac{\\delta  Q_{\\mathrm{rev}}}T=Nk\\ln\\frac{V_2}{V_1}</span><p>The same entropy difference applies to free expansion between the same endpoints even though the actual insulated path has <i>Q=0</i>. Entropy is a state function; the reversible path is a calculation route.</p>",
    "heading": "Entropy of isothermal ideal-gas expansion",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> One mole of ideal gas expands isothermally from <i>10.0 L</i> to <i>25.0 L</i>. Find <i>Δ S</i>.</p><p><b>Solution.</b> Entropy is a state function, so choose a reversible isothermal path between the same endpoints. The internal energy of an ideal gas stays fixed and the heat absorbed equals the work <span class=\"fl-inline\">P\\,dV</span> at each step. Substituting <span class=\"fl-inline\">P=RT/V</span> for one mole gives</p><span class=\"fl-display\">\\Delta S=\\int_{V_i}^{V_f}\\frac{P\\,dV}{T}=R\\ln\\frac{V_f}{V_i}.</span><p>Both volumes are in liters so the ratio is dimensionless.</p><span class=\"fl-display\">\\Delta S=R\\ln(2.50)=(8.314)(0.9163)=7.62\\ \\mathrm{J\\,K^{-1}}</span><p>The entropy increases because more positions are accessible. A reversible compression along the reverse path would give the same magnitude with the opposite sign.</p>",
    "heading": "Worked Example 9 - Expansion entropy",
    "kind": "example"
   },
   {
    "body": "<p>Suppose <i>N<sub>A</sub></i> particles of gas A and <i>N<sub>B</sub></i> particles of gas B begin separated, with each gas later able to occupy the combined volume. Semipermeable membranes provide a reversible comparison path. For equal initial half-volumes and ideal gases,</p><span class=\"fl-display\">\\Delta S_{\\mathrm{mix}}=N_Ak\\ln2+N_Bk\\ln2=(N_A+N_B)k\\ln2</span><p>The entropy increase is not a claim that each molecule carries an individual parcel of entropy. It counts the increase in total compatible arrangements. If the gases are physically identical, exchanging labels does not create a new microstate, and the mixing entropy vanishes. This distinction anticipates the Gibbs paradox and the role of indistinguishability.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-46T-14-17.webp\" alt=\"Many disordered arrangements outweigh a specially ordered arrangement · ordered many disordered states\"></button><figcaption>Separated and mixed macrostates contain dramatically different numbers of compatible molecular arrangements.</figcaption></figure>",
    "heading": "Mixing distinguishable gases",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> One mole of neon and one mole of argon, at the same temperature and pressure, occupy equal separate volumes. The partition is removed. Find the ideal mixing entropy.</p><p><b>Solution.</b> Each gas doubles its accessible volume:</p><span class=\"fl-display\">\\Delta S_{\\mathrm{mix}}=2R\\ln2=11.53\\ \\mathrm{J\\,K^{-1}}</span><p>There is no ideal-gas internal-energy change at fixed temperature, yet entropy increases because species locations become less constrained.</p>",
    "heading": "Worked Example 10 - Mixing two gases",
    "kind": "example"
   },
   {
    "body": "<p>Take a typical mixed state and reverse every molecular velocity with impossible precision. The gas will unmix along the exact reverse trajectory. To a coarse observer, the initial mixed-looking state seems high entropy, but it contains extraordinary position-velocity correlations chosen to produce future separation. Once those correlations are included, it is not a typical equilibrium microstate.</p><p>This resolves the apparent contradiction. Mechanics permits the reverse movie; probability says an uncontrolled mixed gas will almost never possess the required correlations. Coarse-grained entropy depends on what macroscopic information is specified. Fine-grained Hamiltonian phase-space volume is conserved, while the distribution develops increasingly intricate correlations that ordinary macroscopic descriptions ignore.</p>",
    "heading": "A reversed movie and hidden correlations",
    "major": true
   },
   {
    "body": "<p>An ideal gas is at equilibrium in a box. At a randomly chosen instant, what is the probability that all <span class=\"fl-inline\">20</span> molecules lie in the left half? How does the probability change for <span class=\"fl-inline\">40</span> molecules? Does such a fluctuation contradict the second law?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>In the ideal model each molecule independently has probability <span class=\"fl-inline\">1/2</span> of being in the specified half. Thus</p><span class=\"fl-display\">P_{20}=2^{-20}\\approx9.54\\times10^{-7},\\qquad P_{40}=P_{20}^2\\approx9.09\\times10^{-13}.</span><p>The fluctuation is possible. Its probability at a snapshot falls exponentially with particle number, making comparable deviations extraordinarily unlikely for a macroscopic gas. Converting that probability into a waiting time would also require the time scale over which configurations become independent.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Order and entropy",
  "page": 15,
  "groups": [
   {
    "body": "<p>A <b>microstate</b> specifies the detailed microscopic configuration consistent with the laws and constraints. A <b>macrostate</b> specifies coarse observables such as energy, volume, particle numbers, and perhaps composition in spatial cells. The multiplicity <i>Ω</i> is the number or phase-space measure of microstates compatible with a macrostate. Boltzmann entropy is</p><span class=\"fl-display\">S=k\\ln\\Omega +\\text{constant}</span><p>The logarithm makes entropy additive: if independent systems have multiplicities <i>Ω<sub>A</sub></i> and <i>Ω<sub>B</sub></i>, the combined multiplicity is their product, and</p><span class=\"fl-display\">S_{AB}=k\\ln(\\Omega _A\\Omega _B)=S_A+S_B</span><p>\"Disorder\" is only a metaphor. A shuffled deck arranged alphabetically by suit may look ordered to a person, but thermodynamic order means restriction of compatible microscopic possibilities. A crystal can have high vibrational entropy at high temperature; a visually messy configuration can be a uniquely prepared low-entropy state if its microscopic correlations are special.</p>",
    "heading": "Macrostates, microstates, and multiplicity",
    "major": true
   },
   {
    "body": "<p>Let <i>N</i> distinguishable particles independently occupy left or right halves. There are <i>2<sup>N</sup></i> possible side assignments. The macrostate with exactly <i>n</i> particles left has multiplicity</p><span class=\"fl-display\">\\Omega (n)=\\binom{N}{n}</span><p>The balanced macrostate near <i>n=N/2</i> has the greatest multiplicity. The all-left macrostate has multiplicity one. Random motion therefore overwhelmingly produces near balance.</p>",
    "heading": "Counting a simple two-compartment model",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Four particles can occupy left or right halves. List the multiplicity for each possible number on the left.</p><p><b>Solution.</b> The binomial row is</p><span class=\"fl-display\">1,4,6,4,1</span><p>for <i>n=0,1,2,3,4</i>. Six of sixteen assignments are exactly balanced, while only one has all particles left. For four particles, large fluctuations are common. For Avogadro-scale <i>N</i>, comparable fractional fluctuations are fantastically unlikely.</p>",
    "heading": "Worked Example 11 - Small-system multiplicities",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Macrostate B has <i>10<sup>20</sup></i> times as many microstates as macrostate A. Find <i>S<sub>B</sub>-S<sub>A</sub></i>.</p><p><b>Solution.</b> Use Boltzmann’s expression <span class=\"fl-inline\">S=k\\ln\\Omega</span> for each macrostate. Subtracting the two logarithms gives <span class=\"fl-inline\">S_B-S_A=k\\ln(\\Omega_B/\\Omega_A)</span>, so the given ratio is enough.</p><span class=\"fl-display\">\\Delta S=k\\ln(10^{20})=20k\\ln10=6.36\\times10^{-22}\\ \\mathrm{J\\,K^{-1}}</span><p>The large multiplicity ratio translates into about <span class=\"fl-inline\">46k</span>. The entropy is small in joules per kelvin because the logarithm grows slowly and <span class=\"fl-inline\">k</span> is a microscopic unit. For a macroscopic gas the logarithm of the multiplicity can scale with the number of particles.</p>",
    "heading": "Worked Example 12 - Entropy difference from multiplicity",
    "kind": "example"
   },
   {
    "body": "<p>When macrostates share the same energy and other constraints, equilibrium probability is proportional to multiplicity. Therefore</p><span class=\"fl-display\">\\frac{P_B}{P_A}=\\frac{\\Omega _B}{\\Omega _A}=e^{(S_B-S_A)/k}</span><p>An entropy decrease <i>Δ S&lt;0</i> is suppressed by <i>e<sup>Δ S/k</sup></i>. Even a decrease of <i>100k</i> has probability ratio <i>e<sup>−100</sup>≈3.7×10<sup>−44</sup></i>. Macroscopic entropy differences are commonly many orders larger than <i>k</i>, explaining the practical certainty of the arrow of time.</p>",
    "heading": "Fluctuation probabilities and entropy",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> At fixed total energy, compare the probability of a macrostate lower in entropy by <span class=\"fl-inline\">25k</span> with that of the equilibrium macrostate. Assume equally probable accessible microstates.</p><p><b>Solution.</b> In this ensemble the probability of each macrostate is proportional to its multiplicity. Inverting <span class=\"fl-inline\">S=k\\ln\\Omega</span> gives <span class=\"fl-inline\">\\Omega=e^{S/k}</span>. The ratio therefore contains the entropy difference divided by <span class=\"fl-inline\">k</span> in its exponent.</p><span class=\"fl-display\">\\frac{P_{\\mathrm{low}}}{P_{\\mathrm{eq}}}=e^{-25}=1.39\\times10^{-11}</span><p>The negative sign matters. The lower-entropy state is rarer by a factor of about <span class=\"fl-inline\">7.2\\times10^{10}</span>. Over many independent trials such a fluctuation may be detectable. An entropy deficit of <span class=\"fl-inline\">10^{20}k</span> would suppress the ratio far more strongly.</p>",
    "heading": "Worked Example 13 - Probability of a fluctuation",
    "kind": "example"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">p_i</span> be the probability of occupying state <span class=\"fl-inline\">i</span> and <span class=\"fl-inline\">w_{i\\to j}</span> the transition rate conditional on being there. In an equilibrium jump model with time-reversal-even states, detailed balance requires</p><span class=\"fl-display\">p_iw_{i\\to j}=p_jw_{j\\to i}</span><p>Multiply each rate by the probability of occupying its starting state before comparing directions. Equal opposing currents allow continued jumps at equilibrium. In the unloaded one-temperature ratchet, each step between equivalent teeth balances its reverse.</p><p>Stationarity alone requires only that the total flow into each state equals its total outflow. A network with a return route can support a circulating current while these totals balance. Sustaining such a current in this motor requires a resource, such as a temperature difference, a chemical free-energy drop or a driven controller.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-46T-18-18.webp\" alt=\"At one temperature forward and backward fluctuation rates balance · tooth i · probability pi · tooth i+1 · probability pi+1 · forward fluctuation · reverse fluctuation\"></button><figcaption>Opposing probability currents cancel at equilibrium but become unequal when a maintained resource breaks detailed balance.</figcaption></figure>",
    "heading": "Detailed balance as zero probability current",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> State A has equilibrium probability <i>0.20</i>, state B has probability <i>0.80</i>, and <i>w<sub>A→ B</sub>=40 s<sup>−1</sup></i>. Find the reverse rate required by detailed balance.</p><p><b>Solution.</b> A transition can begin in <span class=\"fl-inline\">A</span> only when <span class=\"fl-inline\">A</span> is occupied. The average forward event rate is therefore <span class=\"fl-inline\">P_A w_{A\\to B}</span>. Detailed balance equates this with the corresponding reverse event rate, giving</p><span class=\"fl-display\">(0.20)(40)=(0.80)w_{B\\to A}</span><p>Divide by <span class=\"fl-inline\">0.80</span> to get <span class=\"fl-inline\">w_{B\\to A}=10\\,\\mathrm{s^{-1}}</span>. The system spends four times as long in <span class=\"fl-inline\">B</span> on average, which compensates for the fourfold smaller rate while in that state. The two event rates are each <span class=\"fl-inline\">8\\,\\mathrm{s^{-1}}</span>, leaving zero net current.</p>",
    "heading": "Worked Example 14 - Detailed-balance rates",
    "kind": "example"
   },
   {
    "body": "<p>Electromagnetic calculations often choose retarded fields: effects at a point depend on source motion at an earlier time. Maxwell's equations themselves admit time-reversed advanced solutions as well. The usual radiating boundary condition reflects the physical state of the surroundings: incoming coherent radiation from the distant future is absent, while outgoing radiation disperses into many environmental modes. The apparent arrow is therefore connected to boundary and initial conditions, not a simple one-way term in the underlying equations.</p>",
    "heading": "Retarded fields and the arrow of time",
    "major": true
   },
   {
    "body": "<p>If current low-entropy structure were merely a local random fluctuation from equilibrium, regions not yet observed would most likely remain disordered. Instead, new astronomical observations continue to reveal coherent structures and common physical history. The useful inference is that the observable universe had much lower entropy in the past relative to what was available at its energy, and subsequent evolution has increased entropy while creating local structures through free-energy flows.</p><p>Gravity complicates naive \"uniform equals disordered\" pictures: a nearly uniform early universe can be low gravitational entropy, while clumping, stars, radiation, and black holes open enormous multiplicity. Chapter 46's core logical point remains: microscopic reversibility does not by itself select a temporal direction. The observed arrow depends on a special low-entropy boundary condition and statistical evolution away from it.</p>",
    "heading": "Why the past matters",
    "major": true
   },
   {
    "body": "<p>Why is \"entropy is disorder\" an incomplete definition?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Visual disorder depends on human categories. Thermodynamic entropy is quantitatively related to multiplicity or phase-space measure under specified macroscopic constraints. Special correlations can make a visually mixed state low probability and low coarse-grained entropy for a chosen description.</p>"
   },
   {
    "heading": "Self-check · Stationary but circulating",
    "kind": "check",
    "body": "<p>A three-state ring has equal state probabilities. From each state, the clockwise jump rate is <span class=\"fl-inline\">6\\,\\mathrm{s^{-1}}</span> and the counterclockwise rate is <span class=\"fl-inline\">3\\,\\mathrm{s^{-1}}</span>. Can the probabilities stay constant? Is this detailed balance?</p>",
    "answer": "<p>Each state sends out probability at rate <span class=\"fl-inline\">(6+3)/3=3\\,\\mathrm{s^{-1}}</span> and receives the same total. Its probability can remain steady. Now compare opposite flows on just one edge,</p><span class=\"fl-display\">J_{\\circlearrowright}=\\frac13(6\\,\\mathrm{s^{-1}})-\\frac13(3\\,\\mathrm{s^{-1}})=1\\,\\mathrm{s^{-1}}.</span><p>The net current circulates without changing the populations. Detailed balance would require zero current on each edge, so this stationary state fails that stronger condition.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 19,
  "groups": [
   {
    "heading": "Extended derivation and problem-solving clinic",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The forward-to-backward rate ratio is</p><span class=\"fl-display\">\\frac{r_+}{r_-}=\\exp\\left[-\\frac{\\varepsilon+L\\theta }{kT_1}+\\frac{\\varepsilon}{kT_2}\\right]</span><p>For one forward event, the reservoirs' entropy change is</p><span class=\"fl-display\">\\Delta S_{\\mathrm{res}}=-\\frac{\\varepsilon+L\\theta }{T_1}+\\frac{\\varepsilon}{T_2}</span><p>Therefore</p><span class=\"fl-display\">\\frac{r_+}{r_-}=e^{\\Delta S_{\\mathrm{res}}/k}</span><p>This local detailed-balance relation gives a compact physical interpretation. If a forward step creates positive reservoir entropy, it is more frequent than its reverse. At the reversible point <i>Δ S<sub>res</sub>=0</i>, rates are equal. The formula also shows why a transition direction cannot be inferred from tooth shape alone: the entropy ledger for the complete event controls the probability ratio.</p>",
    "heading": "Clinic A - Rate ratio and entropy production"
   },
   {
    "body": "<p><b>Problem.</b> A forward step produces reservoir entropy <i>2.50k</i>. Find the forward-to-reverse rate ratio.</p><p><b>Solution.</b> In the stated local detailed-balance model, the logarithm of the rate ratio is the reservoir entropy change per step divided by <span class=\"fl-inline\">k</span>. Here <span class=\"fl-inline\">\\ln(r_+/r_-)=2.50</span>. Exponentiate to obtain the ratio.</p><span class=\"fl-display\">\\frac{r_+}{r_-}=e^{2.50}=12.18</span><p>The forward rate is about twelve times the reverse rate. The reverse rate is finite. An entropy change of zero would instead give equal rates.</p>",
    "heading": "Worked Example 15 - Rate ratio from entropy",
    "kind": "example"
   },
   {
    "body": "<p>At stall, efficiency reaches Carnot in the limiting sense but current vanishes. At zero load, the wheel may rotate rapidly under a temperature difference but delivers no useful work per step. Maximum power lies between these limits. Its exact position depends on barrier shape, attempt frequencies, heat leaks, and load dependence. No universal claim that efficiency at maximum power equals a particular simple formula should be made without specifying a model.</p><p>The modeled mechanical power is</p><span class=\"fl-display\">\\mathcal P=L\\omega =L\\theta (r_+-r_-)</span><p>Both factors matter. Increasing load raises work per step but suppresses forward rate. A realistic engine also conducts heat between reservoirs even when stalled, which lowers efficiency below the ideal event ledger. The lecture's model isolates the reversible bound; engineering performance requires the omitted transport channels.</p>",
    "heading": "Clinic B - Efficiency and power tradeoff"
   },
   {
    "body": "<p><b>Problem.</b> A load has <i>Lθ=2.0×10<sup>−21</sup> J</i>, with forward and reverse rates <i>900 s<sup>−1</sup></i> and <i>300 s<sup>−1</sup></i>. Find mean power.</p><p><b>Solution.</b> Net event rate is <i>600 s<sup>−1</sup></i>, so</p><span class=\"fl-display\">\\mathcal P=(2.0\\times10^{-21})(600)=1.2\\times10^{-18}\\ \\mathrm W</span><p>The gross forward work rate is larger, but reverse events return part of that work. Net rate must be used.</p>",
    "heading": "Worked Example 16 - Power from biased steps",
    "kind": "example"
   },
   {
    "body": "<p>At equal temperature and zero load, let forward and backward steps be independent Poisson events with rate <i>r</i> each. The mean angular displacement vanishes, but the variance grows:</p><span class=\"fl-display\">\\langle[\\Delta\\phi (t)]^2\\rangle=2r\\theta ^2t</span><p>The wheel diffuses in angle. A long observed forward excursion is not evidence of a motor unless the average drift persists across times much longer than the fluctuation correlation time and survives reversal and control tests.</p>",
    "heading": "Clinic C - Random walk at equilibrium"
   },
   {
    "body": "<p><b>Problem.</b> A wheel makes independent forward and backward Poisson steps, each direction at rate <span class=\"fl-inline\">r=50\\,\\mathrm{s^{-1}}</span>. Each step has magnitude <span class=\"fl-inline\">\\theta=0.010\\,\\mathrm{rad}</span>. Find the rms angular displacement after <span class=\"fl-inline\">t=20\\,\\mathrm s</span>.</p><p><b>Solution.</b> Write the signed displacement as <span class=\"fl-inline\">\\theta(N_+-N_-)</span>. Each count has mean and variance <span class=\"fl-inline\">rt</span>. Their means subtract to zero, but independence means their variances add. Multiply by the squared step size to get the angular variance, then take its square root.</p><span class=\"fl-display\">\\phi _{\\mathrm{rms}}=\\sqrt{2r\\theta ^2t}=\\sqrt{2(50)(10^{-4})(20)}=0.447\\ \\mathrm{rad}</span><p>The wheel makes about a thousand steps each way on average. The difference in counts fluctuates by roughly <span class=\"fl-inline\">45</span> steps, accounting for the observed scale even with no preferred direction.</p>",
    "heading": "Worked Example 17 - Angular diffusion",
    "kind": "example"
   },
   {
    "body": "<p>For <i>N</i> particles in two halves, the binomial distribution has mean <i>N/2</i> and standard deviation <i>√(N)/2</i>. The fractional imbalance therefore scales as <i>1/√(N)</i>. With <i>N=10<sup>20</sup></i>, ordinary fractional fluctuations are about <i>10<sup>−10</sup></i>. A complete spontaneous separation is far more extreme, with probability <i>2/2<sup>N</sup>=2<sup>1-N</sup></i> if either all-left or all-right counts.</p>",
    "heading": "Clinic D - Combinatorics and the thermodynamic limit"
   },
   {
    "body": "<p><b>Problem.</b> For <i>N=10<sup>8</sup></i> independent particles, estimate the standard deviation of the fraction on the left.</p><p><b>Solution.</b> The standard deviation in number is <i>√(N)/2=5000</i>. Dividing by <i>N</i> gives</p><span class=\"fl-display\">\\sigma _f=5.0\\times10^{-5}</span><p>Thus a fraction such as <i>0.50005</i> is a one-standard-deviation fluctuation, while an all-left state is incomparably rarer.</p>",
    "heading": "Worked Example 18 - Relative number fluctuation",
    "kind": "example"
   },
   {
    "body": "<p>Entropy calculations require a declared macrodescription. If every exact position and momentum is tracked under Hamiltonian dynamics, phase-space volume is preserved. A thermodynamic observer groups many detailed states into cells labeled by macroscopic observables. As dynamics stretch and fold a distribution into fine filaments, ordinary measurements cannot resolve the correlations, and coarse-grained entropy rises.</p><p>This does not make entropy \"subjective\" in the casual sense. Macroscopic variables and resolution are fixed by reproducible experimental operations. Predictions become robust because an enormous range of microscopic descriptions agree on the same equilibrium behavior. The relevant distinction is between information deliberately controlled and microscopic detail left uncontrolled.</p>",
    "heading": "Clinic E - Entropy and coarse graining"
   },
   {
    "body": "<p><b>Problem.</b> Independent subsystems have multiplicities <i>10<sup>30</sup></i> and <i>10<sup>50</sup></i>. Find the combined multiplicity and show entropy additivity.</p><p><b>Solution.</b> For each of the <span class=\"fl-inline\">10^{30}</span> states of the first subsystem there are <span class=\"fl-inline\">10^{50}</span> independent choices for the second. Multiply to get <span class=\"fl-inline\">10^{80}</span> combinations. Taking <span class=\"fl-inline\">k</span> times the logarithm gives</p><span class=\"fl-display\">k\\ln(10^{80})=80k\\ln10=30k\\ln10+50k\\ln10</span><p>This is <span class=\"fl-inline\">S_1+S_2</span>. If a constraint couples the subsystems, check whether every pairing is allowed before multiplying their separate state counts.</p>",
    "heading": "Worked Example 19 - Entropy from a multiplicity product",
    "kind": "example"
   },
   {
    "body": "<p>Molecular motors and synthetic Brownian ratchets do produce directed motion, but they consume free energy. A cell may maintain chemical-potential differences, ATP hydrolysis, ion gradients, flashing potentials, or spatially varying temperatures. Time-dependent driving can alternate barriers so diffusion is rectified during different phases. None is an equilibrium one-bath machine.</p><p>To audit any claimed Brownian motor, identify the nonequilibrium resource, include the controller or fuel products, and calculate total entropy production. If no resource is visible, inspect hidden feedback, measurement, temperature gradients, chemical reactions, or nonthermal noise. An asymmetric potential plus equilibrium noise is insufficient.</p>",
    "heading": "Clinic F - Modern Brownian motors"
   },
   {
    "body": "<p><b>Problem.</b> A molecular motor consumes one fuel molecule of free-energy drop <i>20kT</i> per cycle and performs <i>12kT</i> of mechanical work. What minimum free energy is dissipated, and what is the maximum cycle efficiency in this ledger?</p><p><b>Solution.</b> At least <i>8kT</i> remains as dissipated free energy. The work ratio is</p><span class=\"fl-display\">\\eta=\\frac{12kT}{20kT}=0.60</span><p>The remaining free-energy decrease produces entropy in the motor and environment. A complete biochemical ledger may contain additional coupled transports.</p>",
    "heading": "Worked Example 20 - Chemical free-energy ledger",
    "kind": "example"
   },
   {
    "heading": "Guided investigations and deeper reasoning",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Suppose an inventor presents an asymmetric rotor immersed in water at uniform temperature and reports a short clockwise run. A serious audit begins with statistics. How long was the trajectory compared with its rotational correlation time? Was the mean angular displacement averaged over independent trials? Was a confidence interval reported against the null hypothesis of zero drift? Equilibrium diffusion naturally produces long-looking runs over short windows.</p><p>Next inspect hidden nonequilibrium inputs. Illumination can create a temperature gradient or photochemical reaction. A camera-and-feedback system consumes electrical work and exports entropy. The support may vibrate nonthermally. Surface chemistry may evolve. A concentration gradient may drive phoretic motion. A magnetic or electric field may be time dependent. Even sedimentation in gravity can supply relaxation free energy until equilibrium is reached.</p><p>Then test reversals. Rotate the device, exchange nominally equivalent materials, reverse an applied field, and vary temperature. A true equilibrium ratchet current would be independent of all energy sources yet would violate detailed balance. More commonly, the controls reveal an overlooked resource or a systematic tracking bias. The correct lesson is not that asymmetric microscopic objects cannot move. They move vigorously. The claim that needs extraordinary evidence is nonzero stationary current with every physical degree of freedom in one equilibrium bath.</p>",
    "heading": "Investigation 1 - Auditing a proposed one-bath motor"
   },
   {
    "body": "<p><b>Problem.</b> An equilibrium angular random walk has diffusion coefficient <i>D<sub>φ</sub>=2.0×10<sup>−4</sup> rad<sup>2</sup> s<sup>−1</sup></i>. Over <i>1000 s</i>, one trial drifts by <i>0.50 rad</i>. Compare this with the root-mean-square equilibrium displacement.</p><p><b>Solution.</b> In the zero-drift diffusion model the mean displacement is zero and its variance grows as <span class=\"fl-inline\">2D_\\phi t</span>. Take the square root to get the single-run scale,</p><span class=\"fl-display\">\\phi _{\\mathrm{rms}}=\\sqrt{2D_\\phi  t}=\\sqrt{2(2.0\\times10^{-4})(1000)}=0.632\\ \\mathrm{rad}</span><p>The observed excursion is only <span class=\"fl-inline\">0.50/0.632\\simeq0.79</span> times this scale. It gives little evidence for directed motion by itself. Compare the mean of many independent trials with the predicted uncertainty, and check whether that mean grows linearly with time.</p>",
    "heading": "Worked Example 21 - Drift significance",
    "kind": "example"
   },
   {
    "body": "<p>The relation <i>r<sub>+</sub>/r<sub>-</sub>=</i><span class=\"fl-inline\">e^{\\Delta S_{\\rm res}/k}</span> can be generalized to entire stochastic trajectories. Roughly, the probability of observing a forward history compared with its properly time-reversed history is exponentially related to total entropy production. This modern fluctuation-theorem viewpoint does not forbid negative entropy production over short intervals. It quantifies how much rarer those histories become.</p><p>If the total entropy production along a trajectory is <i>Σ</i>, then a common schematic relation is</p><span class=\"fl-display\">\\frac{P[\\text{forward path}]}{P[\\text{reversed path}]}=e^{\\Sigma/k}</span><p>Precise versions require definitions of the reversed protocol, initial ensembles, and heat exchanges. The ratchet's single-step rate ratio is the simplest local example. At equilibrium <i>Σ=0</i>, forward and reversed paths have equal statistical weight. Under driving, positive-entropy paths dominate while their reverses remain possible.</p>",
    "heading": "Investigation 2 - Entropy production as a directional score"
   },
   {
    "body": "<p><b>Problem.</b> A driven microscopic trajectory produces total entropy <i>8k</i>. How does its probability compare with the properly reversed trajectory in the schematic fluctuation relation?</p><p><b>Solution.</b> The specified fluctuation relation compares a forward path with its counterpart under the reversed protocol. Take <span class=\"fl-inline\">\\ln(P_F/P_R)=\\Delta S_{\\rm tot}/k</span>. The entropy change is positive, so exponentiating should produce a number greater than one.</p><span class=\"fl-display\">\\frac{P_F}{P_R}=e^8=2.98\\times10^3</span><p>The reverse path has about one three-thousandth the probability of the forward path. The comparison gives a ratio, so the absolute probability of either trajectory still depends on the experiment.</p>",
    "heading": "Worked Example 22 - Comparing path probabilities",
    "kind": "example"
   },
   {
    "body": "<p>Consider <i>N<sub>A</sub></i> distinguishable A particles and <i>N<sub>B</sub></i> distinguishable B particles distributed among two equal halves. If the initial macrostate restricts all A left and all B right, the positional side assignment is unique at the species level. After mixing, the number of ways to choose which <i>N<sub>A</sub></i> of the total <i>N<sub>A</sub>+N<sub>B</sub></i> particle slots are occupied by A is</p><span class=\"fl-display\">\\Omega _{\\mathrm{mix}}=\\frac{(N_A+N_B)!}{N_A!\\,N_B!}</span><p>For equal large amounts, Stirling's approximation gives a logarithm proportional to <i>(N<sub>A</sub>+N<sub>B</sub>)ln2</i>, consistent with the reversible expansion calculation. Counting and thermodynamic integration are two descriptions of the same entropy increase.</p><p>If A and B are identical, the supposed color labels have no operational meaning. Exchanging two identical molecules does not produce a new physical microstate, and removing an imaginary partition between equal states does not change entropy. The counting must divide out permutations that do not correspond to distinct physics. This is why the definition of microstate is tied to measurable distinguishability.</p>",
    "heading": "Investigation 3 - A precise mixing count"
   },
   {
    "body": "<p><b>Problem.</b> Five A particles and five B particles mix among ten labeled positions. How many species arrangements are possible, and what is the associated entropy increase in the simplified side-assignment model?</p><p><b>Solution.</b> Choose the five positions occupied by species A. Species B must fill the remaining positions. Exchanging two A particles leaves the species arrangement unchanged, so the count is <span class=\"fl-inline\">10!/(5!\\,5!)</span>. Use one fixed unmixed arrangement as the reference.</p><span class=\"fl-display\">\\Omega =\\binom{10}5=252,\\quad \\Delta S=k\\ln252=5.529k</span><p>The leading large-system estimate <span class=\"fl-inline\">10k\\ln2=6.931k</span> is higher. Counting all <span class=\"fl-inline\">2^{10}</span> strings would include strings with too many or too few A particles. The requirement of exactly five of each species is significant for this small system.</p>",
    "heading": "Worked Example 23 - Ten-particle mixing count",
    "kind": "example"
   },
   {
    "body": "<p>Loschmidt's reversibility objection asks: if mechanics is reversible, then for every entropy-increasing trajectory there is a reversed entropy-decreasing trajectory. That statement is correct. The statistical answer is that low-entropy macrostates occupy a tiny fraction of the accessible phase space, while equilibrium macrostates occupy nearly all of it. Starting from a normally prepared low-entropy macrostate, almost every compatible microstate evolves toward higher entropy. Starting from the specially velocity-reversed endpoint selects an extraordinarily atypical correlated microstate.</p><p>The key asymmetry lies in preparation. Laboratory procedures set walls, pistons, temperatures, and particle numbers but do not encode exquisite future-directed correlations among <i>10<sup>23</sup></i> velocities. We condition on a low-entropy macrostate in the past and otherwise sample typical microstates. Reversing the film mathematically imposes a different, highly special condition. The dynamical equations remain symmetric while the statistical boundary conditions are not.</p>",
    "heading": "Investigation 4 - Loschmidt's challenge"
   },
   {
    "body": "<p>For dynamics preserving a finite phase-space measure, Poincaré recurrence implies that almost every initial point in a region of positive measure eventually returns to that region. For ordinary bounded phase spaces this gives arbitrarily close returns for almost all starting states. The theorem does not supply a short return time or imply exact periodicity.</p><p>In a macroscopic mixing experiment the fraction of states that look unmixed can be extremely small. Ordinary observations can therefore display reliable irreversible behavior even when the ideal dynamics permit recurrence. Environmental coupling also matters when deciding whether the finite, isolated model applies.</p><p>Nor does recurrence allow cyclic work extraction from one bath. Waiting for a rare low-entropy fluctuation without measurement yields no timed work protocol. Detecting and exploiting it requires a controller whose memory and reset enter the entropy ledger. A demon cannot turn recurrence into perpetual power while remaining outside the accounting.</p>",
    "heading": "Investigation 5 - Recurrence does not restore practical reversibility"
   },
   {
    "body": "<p>In an ideal mixing model with Poincaré recurrence, why can mixing still be called irreversible on laboratory time scales?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p>The theorem concerns eventual returns and gives no useful experimental deadline. If <span class=\"fl-inline\">N</span> particles independently choose equal halves, only one of <span class=\"fl-inline\">2^N</span> side assignments puts all particles on the left. This illustrates how small the target region can be without assuming independent samples at successive times.</p>"
   },
   {
    "body": "<p>Begin with equal activated rates:</p><span class=\"fl-display\">e^{-(\\varepsilon+L\\theta )/(kT_1)}=e^{-\\varepsilon/(kT_2)}</span><p>Because the exponential is one-to-one, the dimensionless exponents are equal. Multiplying by <i>k</i> gives</p><span class=\"fl-display\">\\frac{\\varepsilon+L\\theta }{T_1}=\\frac{\\varepsilon}{T_2}</span><p>Notice what cancels: the common attempt frequency. If forward and backward pathways had different kinetic prefactors, an additional logarithmic term would appear in the naive rate equality. A thermodynamically consistent microscopic model restores the universal reversible relation when all degeneracies and pathway entropies are included. Treating arbitrary unequal prefactors while ignoring their physical origin can create a false violation.</p><p>Solving for load gives</p><span class=\"fl-display\">L_{\\mathrm{st}}=\\frac{\\varepsilon}{\\theta }\\left(\\frac{T_1-T_2}{T_2}\\right)</span><p>The load tends to zero as the temperatures approach one another. If <i>T<sub>2</sub>→0</i> in the classical model, the expression diverges, but the model is not valid there: heat capacities, quantum states, barrier dynamics, and the unattainability of absolute zero all matter.</p>",
    "heading": "Investigation 6 - Deriving the reversible load carefully"
   },
   {
    "body": "<p><b>Problem.</b> Let <i>ε=6.0×10<sup>−21</sup> J</i>, <i>θ=0.030 rad</i>, <i>T<sub>1</sub>=360 K</i>, and <i>T<sub>2</sub>=300 K</i>. Find stall torque.</p><p><b>Solution.</b> At stall the forward and reverse rates match. In the equal-prefactor model this requires <span class=\"fl-inline\">(\\varepsilon+L\\theta)/T_1=\\varepsilon/T_2</span>. Solving for <span class=\"fl-inline\">L</span> gives <span class=\"fl-inline\">(\\varepsilon/\\theta)(T_1-T_2)/T_2</span>.</p><span class=\"fl-display\">L_{\\mathrm{st}}=\\frac{6.0\\times10^{-21}}{0.030}\\left(\\frac{60}{300}\\right)=4.0\\times10^{-20}\\ \\mathrm{N\\,m}</span><p>The load work per forward step is <span class=\"fl-inline\">L\\theta=1.2\\times10^{-21}\\,\\mathrm J</span>. The mean power is zero at stall because reverse steps occur just as often. Equal reservoir temperatures would give zero stall torque.</p>",
    "heading": "Worked Example 24 - Stall torque and limiting checks",
    "kind": "example"
   },
   {
    "body": "<p>The ideal event ledger assumes heat crosses from hot to cold only when a step occurs. A real axle, support, surrounding gas, and radiative environment conduct heat continuously. Let parasitic heat <i>Q<sub>leak</sub></i> pass per operating interval without contributing work. Then</p><span class=\"fl-display\">\\eta=\\frac W{Q_{1,\\mathrm{steps}}+Q_{\\mathrm{leak}}}</span><p>Even if step events individually approach reversible ratios, the leak lowers overall efficiency. Reducing thermal conductance may also slow mechanical coupling, creating an engineering tradeoff. Carnot is a ceiling, not a promise that a small machine can approach it while delivering useful power.</p><p>At microscopic scales, defining heat per single event may require stochastic thermodynamics: energy stored transiently in the spring and interaction region must be assigned consistently, and averages over many events recover steady ledgers. Ambiguous boundaries can move terms between \"system energy\" and \"heat,\" but total entropy production remains invariant when the complete physical model is consistent.</p>",
    "heading": "Investigation 7 - Heat leaks and real efficiency"
   },
   {
    "body": "<p>A memory bit can be implemented by a particle in a double-well potential. Logical 0 and 1 are two metastable regions. If the bit is equally likely to be either value, its logical entropy is <i>kln2</i>. Reset maps both possible inputs to one output state. Phase-space compression of the memory must be accompanied by entropy export to the environment in a cyclic process. An ideal quasistatic reset dissipates at least <i>kTln2</i>.</p><p>If the bit is already known to be 0, leaving it at 0 need not incur this bound. If a protocol preserves a copy elsewhere, the total information has not been erased. If the memory is allowed to grow without reset, the device is not cyclic and will eventually run out of blank states. These qualifications prevent slogans about information from replacing a physical ledger.</p>",
    "heading": "Investigation 8 - Entropy, information, and memory reset"
   },
   {
    "body": "<p><b>Problem.</b> A memory stores 1 with probability <span class=\"fl-inline\">p=0.10</span> and 0 otherwise. Find the minimum entropy exported by a complete reset when the initial distribution is known and the bit is uncorrelated with other records.</p><p><b>Solution.</b> The initial logical entropy is <span class=\"fl-inline\">-k[p\\ln p+(1-p)\\ln(1-p)]</span>. The final state is certain, so the final logical entropy is zero. A reversible reset exports exactly the lost entropy to the surroundings.</p><span class=\"fl-display\">S_{\\mathrm{bit}}=-k[0.10\\ln0.10+0.90\\ln0.90]=0.3251k</span><p>At reservoir temperature <span class=\"fl-inline\">T</span>, the ideal heat cost is <span class=\"fl-inline\">0.3251kT</span>. The more predictable bit starts with less uncertainty than an unbiased bit, for which the corresponding cost is <span class=\"fl-inline\">kT\\ln2</span>.</p>",
    "heading": "Worked Example 25 - Resetting a biased bit",
    "kind": "example"
   },
   {
    "body": "<p>At the most detailed level, a trajectory lists every coordinate and momentum. At the stochastic level, the ratchet angle and pawl state evolve through rates after bath degrees of freedom are averaged out. At the thermodynamic level, only heat, work, temperatures, and entropy production remain. Each coarse description discards detail but gains practical predictive power.</p><p>Consistency must run down the hierarchy. Thermodynamic reversibility requires zero entropy production. The stochastic model expresses this as equal forward and reverse probability currents. The mechanical model expresses it as time-reversible microscopic trajectories sampled with equilibrium weights. A conflict usually signals omitted degrees of freedom, an inconsistent noise-damping pair, or a hidden driving protocol.</p>",
    "heading": "Investigation 9 - A hierarchy of descriptions"
   },
   {
    "body": "<p>Can a coarse stochastic equation be irreversible even if the underlying full mechanics is reversible?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. Eliminating bath variables produces damping, noise, and effective Markovian dynamics. The lost microscopic correlations carry the information needed to reverse the full trajectory. A consistent equilibrium stochastic model still satisfies detailed balance.</p>"
   },
   {
    "body": "<p>When facing a new ratchet or entropy claim, use five ledgers. The <b>energy ledger</b> accounts for every heat and work transfer per event. The <b>rate ledger</b> lists forward and backward barriers, temperatures, and prefactors. The <b>entropy ledger</b> divides reservoir heats by their temperatures with signs. The <b>information ledger</b> includes any measurement, memory, feedback, and reset. The <b>boundary-condition ledger</b> states what special low-entropy preparation or external protocol is imposed.</p><p>The ledgers should agree. Equal temperature and no drive must give zero stationary current. Reversible rate balance must give zero entropy production. Net work must be no greater than the supplied free energy. A controller used cyclically must return to its starting state. A time-reversed trajectory must reverse all relevant momenta and correlations. These are powerful audits because they do not depend on the artistic ingenuity of the proposed mechanism.</p>",
    "heading": "Investigation 10 - A complete reasoning template"
   },
   {
    "body": "<p>A simulated ratchet trajectory should normally be presented with more than a single angle-versus-time curve. Plot the ensemble mean angle, the variance, forward and reverse event counts, reservoir heat, and accumulated work. At equilibrium, the mean should remain statistically consistent with zero while variance grows. Under a temperature difference, the mean may grow linearly after transients, but reverse steps remain visible. At reversible stall, the mean slope returns to zero while forward and backward counts remain equal and nonzero.</p><p>A torque-speed plot should declare the sign of torque and angular velocity. Its intercept at zero load measures driven drift, its zero crossing locates stall, and the product <i>Lω</i> gives mechanical power with a sign. A curve that looks asymmetric is not by itself evidence of second-law violation. At one temperature, the response to an externally imposed load can be nonlinear and asymmetric while equilibrium drift at zero load remains zero.</p><p>Numerical simulations also require a thermodynamically consistent integrator. If damping is added without matching random noise, the system cools artificially. If random kicks are added without damping, energy grows. If discrete time steps are too large, barrier crossings and detailed balance can be distorted. A good validation reproduces the Boltzmann equilibrium distribution, zero probability current, and the correct fluctuation-dissipation relation before exploring engine operation.</p>",
    "heading": "Investigation 11 - Reading plots and simulations"
   },
   {
    "body": "<p><b>Problem.</b> A run lasts <i>200 s</i> with <i>4200</i> forward and <i>3800</i> reverse steps of size <i>0.0050 rad</i>. Find mean angular velocity. Then explain why one run alone does not establish a steady engine.</p><p><b>Solution.</b> Forward and backward counts contribute opposite signs, giving the unwrapped angular displacement</p><span class=\"fl-display\">\\Delta\\phi =(4200-3800)(0.0050)=2.00\\ \\mathrm{rad}</span><p>The mean angular velocity for this record is <span class=\"fl-inline\">2.00/200=0.0100\\,\\mathrm{rad/s}</span>.</p><p><b>How unusual is that count?</b> Suppose directions are independent and equally likely given <span class=\"fl-inline\">N=8000</span> jumps. Under this null model <span class=\"fl-inline\">N_+</span> is binomial with variance <span class=\"fl-inline\">N/4</span>. The difference <span class=\"fl-inline\">N_+-N_-=2N_+-N</span> therefore has standard deviation <span class=\"fl-inline\">\\sqrt N</span>,</p><span class=\"fl-display\">\\frac{4200-3800}{\\sqrt{8000}}\\simeq4.47.</span><p>For a prespecified run the two-sided probability of a difference at least this large is about <span class=\"fl-inline\">8.13\\times10^{-6}</span> in that model. This is strong evidence against independent fair steps. Correlated jumps, startup effects or selecting the most extreme run would alter the calculation.</p><p>Repeat the experiment, check for a persistent slope after transients and measure the energy source and work against a load. A statistically significant count imbalance alone cannot establish sustained power.</p>",
    "heading": "Worked Example 26 - Event-count audit",
    "kind": "example"
   },
   {
    "body": "<p>Explain the chapter as one continuous argument. Begin with the proposed one-reservoir ratchet and identify the omitted pawl fluctuations. Introduce a temperature difference and derive the two activated rates. Move the load to the equal-rate point and recover the Carnot ratio. Then zoom into mechanics and show that reverse trajectories are dynamically allowed. Finally, zoom out statistically: typical macrostates have larger multiplicity, entropy is logarithmic multiplicity, and special initial conditions explain why the world displays a consistent arrow. If every transition in that story is clear, you understand more than a formula-you understand why directed macroscopic work requires a consumed thermodynamic resource.</p><p>In written solutions, avoid saying merely that \"the second law forbids it.\" Name the physical compensation. At equal temperature the pawl's own fluctuations restore backward steps. With two temperatures, heat flows and only part can become work. With feedback, the controller and memory enter the cycle. With chemical driving, reaction free energy decreases. This explicit resource accounting is both more explanatory and more testable than an appeal to authority.</p><p>Also separate an average claim from a trajectory claim. A thermal system can move backward, show temporary negative power, or fluctuate toward lower entropy. Equilibrium asserts zero long-time current and a stationary probability distribution; nonequilibrium thermodynamics predicts average entropy production while quantifying rare reversals. State the averaging interval, ensemble, and controlled variables whenever interpreting a microscopic time series.</p><p>Finally, report dimensionless barrier ratios such as <i>ε/(kT)</i> and <i>Lθ/(kT)</i>. They reveal which events are rare, make temperature comparisons transparent, and expose equations whose exponents incorrectly carry units.</p><p>That normalization is essential for every activated-rate comparison in the chapter.</p><p>It also makes hidden dimensional mistakes immediately visible before numerical work begins.</p><ul><li>1 <b>Misconception: asymmetric teeth guarantee one-way thermal motion.</b> Repair: at one temperature, complete forward and reverse pathways satisfy detailed balance.</li><li>2 <b>Misconception: zero drift means zero movement.</b> Repair: equilibrium wheels continue to fluctuate and diffuse.</li><li>3 <b>Misconception: damping may be included without noise.</b> Repair: equilibrium dissipation is accompanied by fluctuations.</li><li>4 <b>Misconception: the pawl can be treated as perfectly cold for free.</b> Repair: cooling creates and maintains a second reservoir.</li><li>5 <b>Misconception: a forward step only needs</b> <i>ε</i><b>.</b> Repair: under load it must also acquire <i>Lθ</i>.</li><li>6 <b>Misconception: stall means no microscopic events.</b> Repair: opposing rates are equal and nonzero.</li><li>7 <b>Misconception: reversible operation gives maximum power.</b> Repair: reversible current and power vanish in the limiting state.</li><li>8 <b>Misconception: Carnot efficiency is peculiar to gases.</b> Repair: the ratchet's activation balance yields the same universal limit.</li><li>9 <b>Misconception: nonlinear response allows equilibrium power extraction.</b> Repair: rectification shape does not defeat thermal noise.</li><li>10 <b>Misconception: time-reversal-invariant laws force macroscopic movies to look reversible.</b> Repair: typicality and special correlations distinguish the two directions.</li><li>11 <b>Misconception: a demon is outside physics.</b> Repair: its gate, memory, measurement, and reset are physical operations.</li><li>12 <b>Misconception: every measurement costs exactly</b> <i>kTln2</i><b>.</b> Repair: the robust lower bound applies to logically irreversible reset under specified conditions.</li><li>13 <b>Misconception: entropy belongs separately to each molecule.</b> Repair: it characterizes the multiplicity of the whole constrained macrostate.</li><li>14 <b>Misconception: entropy is whatever looks messy.</b> Repair: it is <i>klnΩ</i> for a declared macrodescription.</li><li>15 <b>Misconception: entropy can never decrease locally.</b> Repair: small fluctuations occur; total statistical trends and compensated changes remain consistent with the second law.</li><li>16 <b>Misconception: identical gases acquire mixing entropy from imaginary labels.</b> Repair: permutations of indistinguishable particles do not create new physical microstates.</li><li>17 <b>Misconception: retarded fields prove Maxwell's equations are irreversible.</b> Repair: boundary conditions select the usual retarded solution from time-symmetric equations.</li><li>18 <b>Misconception: the universe's arrow is explained solely by dynamics.</b> Repair: a low-entropy past boundary condition is essential.</li></ul>",
    "heading": "Final synthesis prompt"
   },
   {
    "heading": "Self-check · Paired steps",
    "kind": "check",
    "body": "<p>Suppose the same 8000 recorded steps actually occurred in 4000 independent pairs, with both steps in each pair always in the same direction. How far is the recorded difference of 400 from zero in standard deviations under fair direction choices?</p>",
    "answer": "<p>A pair contributes <span class=\"fl-inline\">+2</span> or <span class=\"fl-inline\">-2</span> with equal probabilities, so its variance is four. The standard deviation of the total difference is <span class=\"fl-inline\">2\\sqrt{4000}</span>, giving <span class=\"fl-inline\">400/(2\\sqrt{4000})\\simeq3.16</span>. Positive correlations reduce the apparent significance.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 29,
  "groups": [
   {
    "body": "<ul><li>The ratchet fails as a one-temperature engine because the pawl and wheel fluctuate as well as the vanes.</li><li>Spring, damping, heat, and noise must be analyzed as parts of one physical machine.</li><li>Equal-temperature activated forward and reverse processes balance despite geometric asymmetry.</li><li>Two maintained temperatures can bias the rates and allow work.</li><li>A forward loaded step absorbs <i>ε+Lθ</i>, delivers <i>Lθ</i>, and rejects <i>ε</i>.</li><li>Reversible rate balance gives <i>Q<sub>2</sub>/Q<sub>1</sub>=T<sub>2</sub>/T<sub>1</sub></i> and Carnot efficiency.</li><li>Reversible stall has zero net drift and zero power, although microscopic steps continue.</li><li>Newtonian trajectories can be time reversed by reversing all velocities under appropriate forces and constraints.</li><li>A physical Maxwell demon must include its thermal fluctuations and cyclic information processing.</li><li>Macroscopic irreversibility arises statistically from the enormous multiplicity of equilibrium-like macrostates.</li><li>Ideal-gas expansion gives <i>Δ S=Nkln(V<sub>2</sub>/V<sub>1</sub>)</i>.</li><li>Mixing distinguishable ideal gases increases entropy because more species-location arrangements are available.</li><li>Boltzmann entropy <i>S=klnΩ</i> makes independent-system entropies additive.</li><li>Rare entropy-decreasing trajectories are allowed but exponentially suppressed.</li><li>The arrow of time reflects special low-entropy past conditions as well as reversible microscopic laws.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">r_+=\\frac1{\\tau }e^{-(\\varepsilon+L\\theta )/(kT_1)},\\quad  r_-=\\frac1{\\tau }e^{-\\varepsilon/(kT_2)}</span><span class=\"fl-display\">\\omega =\\theta (r_+-r_-),\\quad \\mathcal P=L\\omega</span><span class=\"fl-display\">\\frac{\\varepsilon+L_{\\mathrm{st}}\\theta }{T_1}=\\frac{\\varepsilon}{T_2}</span><span class=\"fl-display\">\\frac{Q_2}{Q_1}=\\frac{T_2}{T_1},\\quad \\eta_{\\mathrm{rev}}=1-\\frac{T_2}{T_1}</span><span class=\"fl-display\">\\frac{r_+}{r_-}=e^{\\Delta S_{\\mathrm{res}}/k}</span><span class=\"fl-display\">\\Delta S_{\\text{ideal gas}}=Nk\\ln\\frac{V_2}{V_1}</span><span class=\"fl-display\">S=k\\ln\\Omega +\\text{constant}</span><span class=\"fl-display\">\\Omega (n)=\\binom Nn,\\quad \\frac{P_B}{P_A}=e^{(S_B-S_A)/k}</span><span class=\"fl-display\">p_iw_{i\\to j}=p_jw_{j\\to i}</span><span class=\"fl-display\">Q_{\\mathrm{erase},\\min}=kT\\ln2</span>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<p><b>Activated process:</b> A transition requiring a thermal fluctuation over an energy barrier.</p><p><b>Arrow of time:</b> The observed direction in which macroscopic entropy overwhelmingly increases from a low-entropy past.</p><p><b>Attempt frequency:</b> The prefactor setting how often a system samples a barrier-crossing opportunity.</p><p><b>Boltzmann factor:</b> The exponential weight <i>e<sup>−E/(kT)</sup></i> for an energy cost in thermal equilibrium.</p><p><b>Brownian motor:</b> A small driven device that biases thermal motion using a nonequilibrium resource.</p><p><b>Coarse graining:</b> Grouping many microscopic states into experimentally distinguishable macrostates.</p><p><b>Detailed balance:</b> Equality of opposing equilibrium probability currents for each connected pair of states.</p><p><b>Dissipation:</b> Conversion of organized work or free energy into less recoverable internal energy with entropy production.</p><p><b>Entropy:</b> A state quantity related statistically to compatible multiplicity by <i>S=klnΩ</i>.</p><p><b>Fluctuation:</b> A temporary random departure of a small system from its average macrostate.</p><p><b>Landauer principle:</b> The minimum ideal thermodynamic cost associated with erasing logically unknown information in a cyclic physical memory.</p><p><b>Macrostate:</b> A state specified by coarse observables rather than every microscopic coordinate.</p><p><b>Maxwell's demon:</b> A hypothetical molecule-sorting controller used to test complete thermodynamic accounting.</p><p><b>Microstate:</b> A detailed configuration compatible with the stated macroscopic constraints.</p><p><b>Multiplicity:</b> The count or phase-space measure <i>Ω</i> of microstates representing a macrostate.</p><p><b>Nonequilibrium steady state:</b> A time-independent statistical state maintained by ongoing resource consumption and entropy production.</p><p><b>Pawl barrier:</b> The energy <i>ε</i> required to lift the pawl above a tooth.</p><p><b>Probability current:</b> The rate at which probability flows between states; equilibrium has no net current under detailed balance.</p><p><b>Reversible stall:</b> The equal-rate load at which a ratchet has zero net drift and can be biased in either direction by an infinitesimal change.</p><p><b>Thermodynamic limit:</b> Behavior as particle number becomes very large, making relative fluctuations vanish.</p><p><b>Time reversal:</b> Transformation that reverses velocities and follows a dynamically allowed trajectory backward under time-symmetric laws.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
