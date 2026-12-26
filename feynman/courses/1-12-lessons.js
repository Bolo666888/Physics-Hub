Feynman.add('1-12', 'lessons', [
 {
  "id": "1",
  "title": "What is a force?",
  "page": 4,
  "groups": [
   {
    "body": "<p>Suppose we observe a body's acceleration and define its force to be <i>m</i><b><i>a</i></b>. Then the statement</p><span class=\"fl-display\">\\mathbf F=m\\mathbf a</span><p>is guaranteed by the definition, but it predicts nothing. It would be like defining a new word for velocity and then announcing a \"law\" that the new quantity equals velocity.</p><p>Dynamics gains empirical content because forces have properties discovered independently of the motion being predicted. For example:</p><span class=\"fl-display\">\\mathbf F_s=-k\\mathbf x,\\quad \\mathbf F_g=-\\frac{GMm}{r^3}\\mathbf r,\\quad \\mathbf F_E=q\\mathbf E</span><p>Once a spring constant, masses, charges, fields, geometry, and initial state have been measured, these laws plus Newton's equation predict a later motion that was not used to define the force. Experiment can then support or reject the model.</p><p>The logical structure is</p><span class=\"fl-display\">\\text{source and state}\\to\\text{force model}\\to\\text{net force}\\to\\text{acceleration and motion}</span><p>If the middle step is replaced by \"whatever <i>m</i><b><i>a</i></b> turns out to be,\" the reasoning becomes circular.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-12T-05-25.webp\" alt=\"forces · interaction models · gravity · long range · electromagnetic · atoms + contact · strong · nuclei · weak · decays · Familiar material forces emerge mainly from electromagnetic interactions\"></button><figcaption>Force models range from fundamental interactions to effective, empirical, and frame-dependent descriptions.</figcaption></figure>",
    "heading": "Why F=ma cannot be the whole definition"
   },
   {
    "body": "<p>Every physical model isolates a system and simplifies it. A \"block\" is treated as one object even though it contains atoms, exchanges heat, sheds material, and deforms. A force applied \"at a point\" is actually distributed over a finite contact. A rigid body is never perfectly rigid. These idealizations are useful when the neglected differences are smaller than the accuracy required.</p><p>A law should therefore be stated as a conditional claim:</p><p>Under specified conditions, measured outcomes are represented to stated accuracy by this equation.</p><p>For dry sliding contact, <i>f≈μ N</i> may be useful over a limited load, speed, temperature, and surface preparation. For an ideal spring, <i>F=-kx</i> applies near equilibrium before nonlinearity or permanent deformation. Refining measurements often reveals the boundaries of an effective law rather than uncovering a single exact coefficient.</p><p>Approximation does not mean arbitrariness. A good approximation is quantitatively tested, reproducible within uncertainty, and improvable. Its residuals should behave as expected; its parameters should not drift unpredictably when conditions that supposedly do not matter are changed.</p>",
    "heading": "Force laws, idealizations, and domains"
   },
   {
    "body": "<p>It helps to distinguish four levels:</p><ul><li>1 <b>Response law:</b> Newton's law connects net external force to change of momentum.</li><li>2 <b>Fundamental interaction theory:</b> examples include electromagnetism and, in modern particle physics, quantum chromodynamics for the strong interaction.</li><li>3 <b>Effective force law:</b> a simplified law that summarizes more microscopic physics over a restricted scale, such as a nucleon-nucleon potential or Hooke's law.</li><li>4 <b>Empirical engineering correlation:</b> a fitted relation such as drag proportional to <i>v<sup>2</sup></i> for a specified shape and flow regime.</li></ul><p>The levels are not ranked by usefulness. A wind-tunnel drag curve may be more valuable for designing an aircraft than a direct calculation from molecular electrodynamics. \"Fundamental\" describes explanatory level and theoretical simplicity, not practical importance.</p>",
    "heading": "A practical hierarchy of force descriptions"
   },
   {
    "body": "<p>Two researchers study a cart. Researcher A measures <i>x(t)</i>, differentiates twice, and defines</p><span class=\"fl-display\">F_A(t)=m\\frac{d^2x}{dt^2}</span><p>Researcher B independently calibrates a spring, obtaining <i>F<sub>B</sub>(x)=-kx</i>, then predicts the cart's trajectory from</p><span class=\"fl-display\">m\\frac{d^2x}{dt^2}=-kx</span><p>and initial data.</p><p><b>Analysis.</b> Researcher A has reconstructed a net force history from observed motion. This is a legitimate description but not an independent prediction. Researcher B can predict new trials with different initial states before observing them. If those predictions fail systematically, the spring model or neglected forces must be revised.</p><p><b>Units check.</b></p><span class=\"fl-display\">[kx]=(\\mathrm{N\\,m^{-1}})(\\mathrm m)=\\mathrm N</span><p>matches <i>m x''</i>.</p><p><b>Interpretation.</b> Newton's law becomes testable when the force side contains information not taken from the same acceleration record.</p><p><b>Reasonableness check.</b> A model that fits the one trajectory used to define <i>F<sub>A</sub>(t)</i> may fail every other trajectory; predictive trials are the stronger test.</p>",
    "heading": "Worked Example 1 - Exposing circular reasoning",
    "kind": "example"
   },
   {
    "body": "<p>If an unknown force is inferred as <i>m</i><b><i>a</i></b> from a measured trajectory, has Newton's second law been experimentally confirmed?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Not by that step alone. The calculation defines or reconstructs the net force for that record. A stronger test compares the measured motion with a force law determined independently or checks whether the inferred law predicts different conditions.</p>"
   },
   {
    "body": "<p>\"Independent\" does not mean that motion is never measured. It means that the data used to characterize the interaction are separated logically from the later outcomes used to test prediction. A spring may be calibrated statically with known loads, then used to predict an oscillator's period. A drag coefficient may be fitted in a wind tunnel, then used to predict a drop test at a different initial speed. A Coulomb field may be computed from source charges, then tested with another charge.</p><p>A strong experimental program varies one control at a time, repeats trials, and studies residuals:</p><span class=\"fl-display\">\\text{residual}=\\text{measured outcome}-\\text{model prediction}</span><p>Random-looking residuals comparable with stated uncertainty support the model over that domain. Residuals that curve with speed, drift with temperature, or flip with surface preparation reveal missing dependence. A coefficient that must be refitted for every trial has little predictive scope.</p><p>There is also a difference between <b>identifiability</b> and <b>fit</b>. If only one terminal speed is measured, the data may determine the ratio <i>mg/c</i> but not independently establish mass, gravity, and drag coefficient. Multiple measurements or independently known parameters are needed. This is another way force laws acquire empirical content: their parameters connect different experiments rather than serving as arbitrary knobs for one curve.</p>",
    "heading": "How an independent force model is established"
   },
   {
    "body": "<p>A spring is statically calibrated: forces <i>1.00,2.00,3.00 N</i> produce extensions <i>0.020,0.040,0.060 m</i>. Thus</p><span class=\"fl-display\">k=F/x=50.0\\ \\mathrm{N\\,m^{-1}}</span><p>Without using oscillation data, predict the period for a <i>0.500 kg</i> cart:</p><span class=\"fl-display\">T=2\\pi\\sqrt{\\frac mk}=2\\pi\\sqrt{\\frac{0.500}{50.0}}\\approx0.628\\ \\mathrm s</span><p>If repeated free oscillations give <i>T=0.635±0.004 s</i>, the difference is <i>0.007 s</i>, about <i>1.1%</i>. That small discrepancy can motivate tests for spring mass, friction, or calibration bias.</p><p><b>Interpretation.</b> The period prediction is noncircular because <i>k</i> came from separate static measurements.</p><p><b>Reasonableness check.</b> Increasing <i>m</i> would lengthen the period; increasing <i>k</i> would shorten it, consistent with inertia and stiffness.</p>",
    "heading": "Worked Example 1A - Predictive calibration",
    "kind": "example"
   },
   {
    "heading": "Self-check · Test an extra mass hypothesis",
    "kind": "check",
    "body": "<p>For the calibrated spring <span class=\"fl-inline\">k=50.0\\,\\mathrm{N/m}</span>, assume the observed <span class=\"fl-inline\">0.635\\,\\mathrm s</span> period of a <span class=\"fl-inline\">0.500\\,\\mathrm{kg}</span> cart is entirely due to a small additional moving mass. How much mass would be needed? What independent test could distinguish this hypothesis from a spring calibration error?</p>",
    "answer": "<p>Solve <span class=\"fl-inline\">T=2\\pi\\sqrt{m_{\\rm eff}/k}</span> for the effective moving mass.</p><span class=\"fl-display\">m_{\\rm eff}=k\\left(\\frac T{2\\pi}\\right)^2\\simeq0.5107\\,\\mathrm{kg}</span><p>The central estimate for the extra mass is about <span class=\"fl-inline\">0.0107\\,\\mathrm{kg}</span> or <span class=\"fl-inline\">11\\,\\mathrm g</span>. This fit alone cannot identify its cause. Repeat with several known cart masses. In <span class=\"fl-inline\">T^2=(4\\pi^2/k)(m+m_{\\rm extra})</span>, constant extra mass shifts the intercept while a change in <span class=\"fl-inline\">k</span> changes the slope. Compare those fitted quantities with their uncertainties.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Friction",
  "page": 8,
  "groups": [
   {
    "body": "<p>The word covers fluid drag, sliding resistance, rolling resistance, internal damping, and more. Their mechanisms and equations differ. One must identify the interaction before choosing a formula.</p><p>For a body moving slowly through a viscous fluid, a common model is linear drag:</p><span class=\"fl-display\">\\mathbf F_D=-b\\mathbf v</span><p>For many higher-speed flows, a useful approximate model is quadratic drag:</p><span class=\"fl-display\">\\mathbf F_D=-c|\\mathbf v|\\mathbf v</span><p>In one-dimensional motion with <i>v&gt;0</i>, these reduce to <i>-bv</i> and <i>-cv<sup>2</sup></i>. The vector forms remain correct after velocity reverses. The constants depend on fluid properties, shape, size, and flow regime. The transition is associated with how inertia and viscosity compete in the flow; there is no universal speed at which every object switches laws.</p>",
    "heading": "\"Friction\" names several different phenomena"
   },
   {
    "body": "<p>A <i>0.0200 kg</i> bead falls in a viscous liquid. Take downward as positive, effective downward weight after buoyancy as <i>0.120 N</i>, and <i>b=0.0400 N s m<sup>−1</sup></i>.</p><p>The equation is</p><span class=\"fl-display\">m\\frac{dv}{dt}=0.120-bv</span><p>At terminal speed <i>dv/dt=0</i>:</p><span class=\"fl-display\">v_t=\\frac{0.120}{0.0400}=3.00\\ \\mathrm{m\\,s^{-1}}</span><p><b>Interpretation.</b> Terminal speed is not zero net interaction. Downward effective weight and upward drag are equal, so acceleration is zero.</p><p><b>Units check.</b></p><span class=\"fl-display\">\\frac{\\mathrm N}{\\mathrm{N\\,s\\,m^{-1}}}=\\mathrm{m\\,s^{-1}}</span><p><b>Reasonableness check.</b> At <i>v=1.50 m s<sup>−1</sup></i>, drag is <i>0.0600 N</i>, leaving a positive downward force; the bead should still speed up toward <i>3.00 m s<sup>−1</sup></i>.</p>",
    "heading": "Worked Example 2 - Terminal speed with linear drag",
    "kind": "example"
   },
   {
    "body": "<p>A falling object has mass <i>80.0 kg</i>. Model high-speed drag by <i>F<sub>D</sub>=cv<sup>2</sup></i> upward, with <i>c=0.300 kg m<sup>−1</sup></i>, and ignore buoyancy.</p><p>At terminal speed:</p><span class=\"fl-display\">mg=cv_t^2</span><span class=\"fl-display\">v_t=\\sqrt{\\frac{mg}c}=\\sqrt{\\frac{(80.0)(9.81)}{0.300}}\\approx51.1\\ \\mathrm{m\\,s^{-1}}</span><p><b>Assumptions.</b> Constant <i>c</i>, fixed posture and area, constant air density, downward motion, and speeds within the quadratic regime.</p><p><b>Interpretation.</b> Doubling mass does not double <i>v<sub>t</sub></i>; it multiplies terminal speed by <i>√(2)</i> when <i>c</i> is unchanged.</p><p><b>Reasonableness check.</b> Inserting <i>51.1 m s<sup>−1</sup></i> gives <i>c v<sub>t</sub><sup>2</sup>≈785 N</i>, matching <i>mg≈785 N</i>.</p>",
    "heading": "Worked Example 3 - Terminal speed with quadratic drag",
    "kind": "example"
   },
   {
    "body": "<p>A common engineering model is</p><span class=\"fl-display\">f_k\\approx\\mu_kN</span><p>directed opposite relative sliding at the interface. The coefficient <i>μ<sub>k</sub></i> is dimensionless. It is not generally a fundamental constant of \"material A on material B.\" It depends on surface films, oxides, roughness, temperature, history, humidity, speed, vibration, and load range.</p><p>For a non-sliding contact, static friction adjusts to the value needed up to a limit:</p><span class=\"fl-display\">0\\le f_s\\le f_{s,\\max}\\approx\\mu_sN</span><p>One must not automatically write <span class=\"fl-inline\">f_s=\\mu_sN</span>. Equality holds only at impending slip in the elementary model. The lecture cautions that a clean, universal distinction between static and kinetic coefficients is hard to demonstrate for dry metals; modern introductory notation is useful, but the measured behavior remains surface- and protocol-dependent.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-12T-10-18.webp\" alt=\"applied force · friction magnitude · maximum static · kinetic · Friction is a material-dependent response, not one exact universal constant\"></button><figcaption>Friction laws are regime-dependent approximations; thresholds and coefficients vary with conditions.</figcaption></figure>",
    "heading": "Dry sliding friction"
   },
   {
    "body": "<p>For a block on an incline at angle <i>θ</i>, weight components are</p><span class=\"fl-display\">mg\\sin\\theta\\quad\\text{down the plane}</span><span class=\"fl-display\">mg\\cos\\theta\\quad\\text{normal to the plane}</span><p>If there is no other normal force,</p><span class=\"fl-display\">N=mg\\cos\\theta</span><p>At impending downward slip,</p><span class=\"fl-display\">mg\\sin\\theta=\\mu_s mg\\cos\\theta</span><p>so</p><span class=\"fl-display\">\\mu_s\\approx\\tan\\theta_c</span><p>Mass cancels. Under this approximate law, loading the block should not change the critical angle. Scatter in repeated angles reveals spatially varying surface condition and ambiguous onset.</p>",
    "heading": "Inclined-plane test"
   },
   {
    "body": "<p>A block begins to slide in repeated trials at <i>24.0°,25.5°,24.8°,26.0°,</i> and <i>24.7°</i>.</p><p>The mean angle is</p><span class=\"fl-display\">\\bar\\theta=\\frac{125.0^\\circ}5=25.0^\\circ</span><p>The elementary estimate is</p><span class=\"fl-display\">\\mu_s\\approx\\tan25.0^\\circ\\approx0.466</span><p>The extreme-angle estimates are</p><span class=\"fl-display\">\\tan24.0^\\circ\\approx0.445,\\quad \\tan26.0^\\circ\\approx0.488</span><p>A responsible summary is therefore roughly <i>μ<sub>s</sub>≈0.47</i>, with trial-to-trial variation of order <i>0.02</i>, before adding instrument uncertainty.</p><p><b>Interpretation.</b> Reporting <i>0.466307</i> would be false precision.</p><p><b>Reasonableness check.</b> A coefficient near <i>0.47</i> corresponds to an angle well below <i>45°</i>, consistent with <i>tanθ&lt;1</i>.</p>",
    "heading": "Worked Example 4 - Critical angle and uncertainty",
    "kind": "example"
   },
   {
    "body": "<p>The old picture of rigid bumps lifting one another cannot by itself explain energy loss: an ideal block would regain gravitational potential energy after descending the back of each bump. Real asperities deform, adhere, fracture, vibrate, and excite atomic motion. Organized mechanical energy becomes internal energy, sound, surface damage, and material transfer.</p><p>Contact occurs over microscopic patches, not the full apparent area. Cleaning nominally identical metals can increase adhesion dramatically because oxide and contaminant layers no longer separate like atoms. Very clean metal surfaces in vacuum can join-a phenomenon related to cold welding. This is why a tabulated coefficient without preparation details is never the whole experiment.</p>",
    "heading": "Where the lost mechanical energy goes"
   },
   {
    "body": "<p>A measurement of <i>μ</i> should record more than force and load. At minimum, report surface preparation, apparent contact geometry, sliding speed, temperature, humidity or vacuum condition, distance already worn, sampling rate, and whether the apparatus vibrates. Measure the normal force rather than assuming <i>N=mg</i> when the pull is angled or the track accelerates.</p><p>For each load, acquire a time series of tangential force after initial transients. Report the mean and variation rather than selecting one smooth-looking value. Randomize load order so progressive wear is not confused with load dependence. Repeat on fresh and worn tracks. A graph of friction versus <i>N</i> with uncertainty bars can test approximate proportionality; a graph of residual versus speed can expose regime dependence.</p><p>The elementary law also predicts that changing apparent contact area at fixed <i>N</i> has little effect for some dry contacts. That prediction is not universal. Soft materials, adhesives, tires, lubricated contacts, and nanoscale contacts can depend strongly on area and deformation. A controlled failure of <i>f=μ N</i> is information about the mechanism, not a failure of Newton's law.</p>",
    "heading": "Designing a credible friction experiment"
   },
   {
    "body": "<p>A <i>12.0 kg</i> crate is pulled horizontally by <i>50.0 N</i> on a level floor. Use <i>μ<sub>k</sub>=0.300</i>.</p><p>Vertical balance gives</p><span class=\"fl-display\">N=mg=(12.0)(9.81)=117.72\\ \\mathrm N</span><p>The friction model gives</p><span class=\"fl-display\">f_k=\\mu_kN=(0.300)(117.72)=35.316\\ \\mathrm N</span><p>Net horizontal force:</p><span class=\"fl-display\">F_{\\mathrm{net},x}=50.0-35.316=14.684\\ \\mathrm N</span><span class=\"fl-display\">a_x=\\frac{14.684}{12.0}\\approx1.22\\ \\mathrm{m\\,s^{-2}}</span><p><b>Assumptions.</b> It is already sliding; the pull is horizontal; the coefficient is valid for this surface state.</p><p><b>Reasonableness check.</b> The acceleration is positive but less than <i>50/12=4.17 m s<sup>−2</sup></i>, as opposing friction requires.</p>",
    "heading": "Worked Example 5 - Sliding block with a pull",
    "kind": "example"
   },
   {
    "body": "<p>The same <i>12.0 kg</i> crate is pulled by <i>50.0 N</i> at <i>30.0°</i> above horizontal, with <i>μ<sub>k</sub>=0.300</i>.</p><p>Vertical acceleration is zero, so</p><span class=\"fl-display\">N+50.0\\sin30.0^\\circ-mg=0</span><span class=\"fl-display\">N=117.72-25.0=92.72\\ \\mathrm N</span><p>Then</p><span class=\"fl-display\">f_k=(0.300)(92.72)=27.816\\ \\mathrm N</span><p>The horizontal pull is</p><span class=\"fl-display\">50.0\\cos30.0^\\circ\\approx43.30\\ \\mathrm N</span><p>Therefore</p><span class=\"fl-display\">a_x\\approx\\frac{43.30-27.816}{12.0}\\approx1.29\\ \\mathrm{m\\,s^{-2}}</span><p><b>Interpretation.</b> Tilting the pull reduces both its horizontal component and the normal force. Here the reduced friction slightly outweighs the lost horizontal pull compared with the horizontal-pull example.</p><p><b>Reasonableness check.</b> <i>N&lt;mg</i>, as an upward pull requires; using <i>N=mg</i> would overestimate friction.</p>",
    "heading": "Worked Example 5A - Angled pull changes the normal force",
    "kind": "example"
   },
   {
    "body": "<p>A block rests on a horizontal surface while a <i>2 N</i> horizontal force is applied. If <span class=\"fl-inline\">\\mu_sN=10\\,\\mathrm N</span>, what is the static-friction magnitude?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> <i>2 N</i>, not <i>10 N</i>. Static friction supplies what is needed for no relative motion, up to the approximate maximum.</p>"
   },
   {
    "heading": "Worked Example 5B · Which pull angle gives the largest acceleration?",
    "kind": "example",
    "body": "<p>The <span class=\"fl-inline\">12.0\\,\\mathrm{kg}</span> crate is already sliding to the right on a level floor. Keep the pull at <span class=\"fl-inline\">F=50.0\\,\\mathrm N</span> and <span class=\"fl-inline\">\\mu_k=0.300</span>. Choose an angle <span class=\"fl-inline\">0\\le\\theta\\le90^\\circ</span> above the horizontal. Which angle maximizes the rightward acceleration while the crate stays in contact?</p><p><b>Solution.</b> Vertical balance gives <span class=\"fl-inline\">N=mg-F\\sin\\theta</span>. Subtract kinetic friction from the horizontal pull.</p><span class=\"fl-display\">ma_x=F(\\cos\\theta+\\mu_k\\sin\\theta)-\\mu_kmg</span><p>The bracket is the dot product of the unit direction of the pull with <span class=\"fl-inline\">(1,\\mu_k)</span>. The largest value occurs when the vectors are parallel.</p><span class=\"fl-display\">\\theta_*=\\tan^{-1}\\mu_k\\simeq16.7^\\circ,\\qquad \\max(\\cos\\theta+\\mu_k\\sin\\theta)=\\sqrt{1+\\mu_k^2}</span><span class=\"fl-display\">a_{\\max}=\\frac{50.0\\sqrt{1+0.300^2}}{12.0}-0.300(9.81)\\simeq1.41\\,\\mathrm{m/s^2}</span><p>The pull is smaller than the weight, so the normal force stays positive for every angle considered. This maximum exceeds the <span class=\"fl-inline\">1.22</span> and <span class=\"fl-inline\">1.29\\,\\mathrm{m/s^2}</span> results for horizontal and <span class=\"fl-inline\">30^\\circ</span> pulls.</p>"
   },
   {
    "heading": "Self-check · A second angle with the original acceleration",
    "kind": "check",
    "body": "<p>At what nonzero angle does the same pull produce exactly the horizontal-pull acceleration again? Use the fact that the force-dependent term is symmetric about <span class=\"fl-inline\">\\theta_*</span>.</p>",
    "answer": "<p>The angular factor can be written as <span class=\"fl-inline\">\\sqrt{1+\\mu_k^2}\\cos(\\theta-\\theta_*)</span>. At zero angle its argument is <span class=\"fl-inline\">-\\theta_*</span>. By evenness of cosine it has the same value at <span class=\"fl-inline\">+\\theta_*</span>.</p><span class=\"fl-display\">\\theta=2\\theta_*=2\\tan^{-1}(0.300)\\simeq33.4^\\circ</span><p>At that angle the loss in horizontal pull exactly balances the reduction in friction. Above it the rightward acceleration is smaller than for the horizontal pull.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Molecular forces",
  "page": 13,
  "groups": [
   {
    "body": "<p>At short separation, overlapping electron clouds can produce strong repulsion. At somewhat larger separation the same pair can attract. A stable separation <span class=\"fl-inline\">d</span> lies between the two regimes if a small displacement to either side produces a restoring force.</p><p>Use the interaction energy <span class=\"fl-inline\">U(r)</span> to find the radial force.</p><span class=\"fl-display\">F_r(r)=-\\frac{dU}{dr}</span><p>At an ordinary minimum the following two conditions establish stability and a nonzero linear stiffness.</p><span class=\"fl-display\">U'(d)=0,\\quad U''(d)&gt;0</span><p>The equivalent force test looks for a zero with negative slope.</p><span class=\"fl-display\">F(d)=0,\\quad F'(d)&lt;0</span><p>For <span class=\"fl-inline\">r</span> just below <span class=\"fl-inline\">d</span> this force points outward, increasing <span class=\"fl-inline\">r</span>. Just above <span class=\"fl-inline\">d</span> it points inward. A zero slope at the crossing requires a closer look. For example, <span class=\"fl-inline\">U=U(d)+a(r-d)^4</span> with <span class=\"fl-inline\">a&gt;0</span> still produces a restoring force, but it is cubic in the displacement.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-12T-14-18.webp\" alt=\"separation r · potential U · strong repulsion · attractive well\"></button><figcaption>Near a potential minimum, restoring force is approximately linear; farther away, the interaction becomes nonlinear.</figcaption></figure>",
    "heading": "Attraction, repulsion, and equilibrium"
   },
   {
    "body": "<p>A polar molecule has separated centers of positive and negative charge and a permanent electric dipole moment. Dipole interactions depend on orientations as well as separation. A nonpolar molecule has no permanent dipole, yet quantum fluctuations can produce correlated temporary dipoles. At separations large compared with atomic dimensions but still within the nonretarded London regime, the dispersion potential between idealized neutral atoms behaves as</p><span class=\"fl-display\">U(r)\\sim-\\frac{C_6}{r^6}</span><p>so its radial force behaves as</p><span class=\"fl-display\">F_r(r)=-\\frac{dU}{dr}\\sim-\\frac{6C_6}{r^7}</span><p>This is the lecture's <i>1/r<sup>7</sup></i> attractive-force statement. At still greater separations, electromagnetic retardation changes the asymptotic power law in the Casimir-Polder regime. Both results are effective molecular consequences of quantum electromagnetism, not new fundamental interactions.</p>",
    "heading": "Polar and nonpolar molecules"
   },
   {
    "body": "<p>Let <span class=\"fl-inline\">x=r-d</span> measure displacement from a stable equilibrium at separation <span class=\"fl-inline\">d</span>. For a smooth potential, the expansion about <span class=\"fl-inline\">d</span> is</p><span class=\"fl-display\">U(d+x)=U(d)+U'(d)x+\\frac12U''(d)x^2+\\cdots</span><p>At equilibrium <span class=\"fl-inline\">U'(d)=0</span>. For an ordinary minimum with positive curvature, the leading change is therefore quadratic,</p><span class=\"fl-display\">U(d+x)\\approx U(d)+\\frac12k_{\\mathrm{eff}}x^2,\\quad k_{\\mathrm{eff}}=U''(d)</span><p>A derivative with respect to displacement gives the force,</p><span class=\"fl-display\">F=-\\frac{dU}{dx}\\approx-k_{\\mathrm{eff}}x</span><p>The minus sign makes the force point back toward the minimum for either sign of <span class=\"fl-inline\">x</span>. The stiffness is the local curvature. A flat minimum with <span class=\"fl-inline\">U''(d)=0</span> can still be stable, but then a higher power supplies the leading restoring force. At large strain, higher terms, rearrangements and bond failure can all invalidate the linear model.</p>",
    "heading": "Hooke’s law near a minimum"
   },
   {
    "body": "<p><b>Problem.</b> Find the equilibrium spacing and local spring constant for the Lennard-Jones model</p><span class=\"fl-display\">U(r)=4\\varepsilon\\left[\\left(\\frac{\\sigma}{r}\\right)^{12}-\\left(\\frac{\\sigma}{r}\\right)^6\\right]</span><p><b>Solution.</b> The radial force is <span class=\"fl-inline\">-dU/dr</span>. Differentiating the two inverse powers gives</p><span class=\"fl-display\">F_r(r)=24\\varepsilon\\left[\\frac{2\\sigma^{12}}{r^{13}}-\\frac{\\sigma^6}{r^7}\\right]</span><p>For a finite equilibrium the attractive and repulsive terms cancel,</p><span class=\"fl-display\">2\\frac{\\sigma^{12}}{r^{13}}=\\frac{\\sigma^6}{r^7}\\quad\\Rightarrow\\quad r_0=2^{1/6}\\sigma</span><p>To find the stiffness, set <span class=\"fl-inline\">u=(\\sigma/r)^6</span> and differentiate once more. Using <span class=\"fl-inline\">du/dr=-6u/r</span> gives</p><span class=\"fl-display\">U''(r)=\\frac{4\\varepsilon}{r^2}(156u^2-42u).</span><p>At <span class=\"fl-inline\">r_0</span> we have <span class=\"fl-inline\">u=1/2</span>, so the bracket is <span class=\"fl-inline\">39-21=18</span>. The curvature is positive, confirming a minimum,</p><span class=\"fl-display\">k_{\\mathrm{eff}}=U''(r_0)=\\frac{72\\varepsilon}{r_0^2}</span><p>For <span class=\"fl-inline\">\\varepsilon=1.00\\times10^{-21}\\,\\mathrm J</span> and <span class=\"fl-inline\">r_0=0.350\\,\\mathrm{nm}=3.50\\times10^{-10}\\,\\mathrm m</span>,</p><span class=\"fl-display\">k_{\\mathrm{eff}}=\\frac{72(1.00\\times10^{-21})}{(3.50\\times10^{-10})^2}\\approx0.588\\ \\mathrm{N\\,m^{-1}}</span><p>The equilibrium distance is <span class=\"fl-inline\">2^{1/6}\\sigma\\simeq1.122\\sigma</span>, just beyond the zero of the potential. The units of curvature are <span class=\"fl-inline\">\\mathrm{J/m^2}=\\mathrm{N/m}</span>. The full potential is asymmetric even though its quadratic approximation is symmetric.</p>",
    "heading": "Worked Example 6 - Linearize a molecular potential",
    "kind": "example"
   },
   {
    "body": "<p>Precisely lapped gauge blocks can adhere because their surfaces approach closely over appreciable microscopic area. This gives direct evidence that intermolecular attraction matters at contacts. The same microscopic interactions underlie cohesion within solids, but a macroscopic elastic constant also depends on crystal structure, defects, geometry, and collective deformation.</p><p>A long helical spring makes a small twist in each coil add to a visible extension. Equal load increments often produce nearly equal extension increments within the elastic range. Beyond that range, the graph curves; after yielding, removing the load may not restore the original length.</p>",
    "heading": "Adhesion and macroscopic elasticity"
   },
   {
    "body": "<p>The potential-well depth sets an energy scale for separating a bound pair. A force maximum alone does not determine the required work; work is the potential-energy change:</p><span class=\"fl-display\">W_{\\text{external, quasistatic}}=\\Delta U</span><p>Thermal agitation samples a distribution of molecular energies. As temperature changes, mean separation and elastic properties can change because a real potential is asymmetric: the repulsive wall is steeper than the attractive side. This asymmetry helps explain thermal expansion and shows why a perfectly quadratic potential is only local.</p><p>In a solid, failure is collective. A macroscopic crack concentrates stress; breaking does not require every bond in a cross-section to be stretched uniformly to the isolated-pair limit. Defects therefore matter even when the microscopic interaction law is unchanged.</p>",
    "heading": "Energy, temperature, and bond failure"
   },
   {
    "body": "<p><b>Problem.</b> A harmonic coordinate has <span class=\"fl-inline\">k_{\\rm eff}=0.600\\,\\mathrm{N/m}</span>. How much work is needed to move it slowly from equilibrium to <span class=\"fl-inline\">x=0.0500\\,\\mathrm{nm}</span>?</p><p><b>Solution.</b> The applied force grows from zero to <span class=\"fl-inline\">kx</span>. Its average during the displacement is <span class=\"fl-inline\">kx/2</span>, so the work is the triangular area under the force curve. With <span class=\"fl-inline\">x=5.00\\times10^{-11}\\,\\mathrm m</span>,</p><span class=\"fl-display\">\\Delta U\\approx\\frac12kx^2=\\frac12(0.600)(5.00\\times10^{-11})^2=7.50\\times10^{-22}\\ \\mathrm J</span><p>Divide by the energy of one electron-volt, <span class=\"fl-inline\">1.602\\times10^{-19}\\,\\mathrm J</span>, to obtain</p><span class=\"fl-display\">\\Delta U\\approx4.68\\times10^{-3}\\ \\mathrm{eV}</span><p>Halving the displacement divides the estimate by four. This calculation describes a local elastic energy. The energy needed to separate a pair completely depends on the full potential.</p>",
    "heading": "Worked Example 6A - Work in a harmonic well",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A spring gives the measurements below. Fit a Hooke model to the first three points, then check whether the other extensions are within <span class=\"fl-inline\">3\\%</span> of the prediction.</p><div class=\"fl-table\" tabindex=\"0\"><table><tr><th><b>Load</b> <i>F</i> <b>(N)</b></th><th><i>2.0</i></th><th><i>4.0</i></th><th><i>6.0</i></th><th><i>8.0</i></th><th><i>10.0</i></th></tr><tr><th>Extension <i>x</i> (m)</th><td><i>0.010</i></td><td><i>0.020</i></td><td><i>0.030</i></td><td><i>0.041</i></td><td><i>0.055</i></td></tr></table></div><p><b>Solution.</b> The first three ratios are <span class=\"fl-inline\">2.0/0.010</span>, <span class=\"fl-inline\">4.0/0.020</span> and <span class=\"fl-inline\">6.0/0.030</span> in newtons per meter. Each gives</p><span class=\"fl-display\">k=\\frac Fx=200\\ \\mathrm{N\\,m^{-1}}</span><p>At <span class=\"fl-inline\">8.0\\,\\mathrm N</span> the predicted extension is <span class=\"fl-inline\">8.0/200=0.040\\,\\mathrm m</span>. The measured value is <span class=\"fl-inline\">0.041\\,\\mathrm m</span>, so the fractional excess is</p><span class=\"fl-display\">\\frac{0.041-0.040}{0.040}=0.025.</span><p>This point passes the stated tolerance. At <span class=\"fl-inline\">10.0\\,\\mathrm N</span> the prediction is <span class=\"fl-inline\">0.050\\,\\mathrm m</span> and the measurement is <span class=\"fl-inline\">0.055\\,\\mathrm m</span>, an excess of <span class=\"fl-inline\">10\\%</span>. The constant stiffness fits through <span class=\"fl-inline\">8.0\\,\\mathrm N</span> at this tolerance and fails by <span class=\"fl-inline\">10.0\\,\\mathrm N</span>.</p><p><b>What the table leaves open.</b> A nonlinear spring can still recover its shape. To test permanent deformation, unload it and measure whether it returns to its original length.</p>",
    "heading": "Worked Example 7 - Test the range of a linear spring model",
    "kind": "example"
   },
   {
    "body": "<p>A bound pair sits at a stable equilibrium with zero force. If the zero of energy is chosen at infinite separation, must the interaction energy also vanish at equilibrium?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>No. A bound minimum below the separated state has <span class=\"fl-inline\">U(d)&lt;0</span> while <span class=\"fl-inline\">U'(d)=0</span>. Work done slowly against the attraction can separate the pair. With <span class=\"fl-inline\">U(\\infty)=0</span>, the energy increase is <span class=\"fl-inline\">-U(d)&gt;0</span>. Shifting the reference adds a constant to both endpoint energies, leaving this difference and the force unchanged.</p>"
   },
   {
    "heading": "Worked example 7A - Equal displacements on opposite sides of the well",
    "kind": "example",
    "body": "<p><b>Problem.</b> Use the Lennard-Jones parameters of Example 6. Compare the exact energy costs of increasing and decreasing the spacing by <span class=\"fl-inline\">0.0500\\,\\mathrm{nm}</span>. Would the local spring model distinguish them?</p><p><b>Solution.</b> Write <span class=\"fl-inline\">y=r/r_0</span>. Since <span class=\"fl-inline\">(\\sigma/r_0)^6=1/2</span> and <span class=\"fl-inline\">U(r_0)=-\\varepsilon</span>, completing the square gives</p><span class=\"fl-display\">\\frac{U(r)-U(r_0)}{\\varepsilon}=(y^{-6}-1)^2.</span><p>For extension <span class=\"fl-inline\">y=8/7</span>, the cost is <span class=\"fl-inline\">0.304\\varepsilon</span>. For compression <span class=\"fl-inline\">y=6/7</span>, the cost is <span class=\"fl-inline\">2.32\\varepsilon</span>. The repulsive side is much steeper.</p><p>The quadratic model uses the curvature of Example 6 and gives the same result on both sides,</p><span class=\"fl-display\">\\frac{k_{\\rm eff}x^2}{2\\varepsilon}=36\\left(\\frac{x}{r_0}\\right)^2=\\frac{36}{49}\\simeq0.735.</span><p>The discrepancy tests how far a local expansion can be trusted. The slight rounding of the stiffness in Example 6A is much smaller than this effect.</p>"
   },
   {
    "heading": "Self-check · Which spring constant?",
    "kind": "check",
    "body": "<p>Using the spring data from <span class=\"fl-inline\">8.0</span> to <span class=\"fl-inline\">10.0\\,\\mathrm N</span>, find the slope <span class=\"fl-inline\">\\Delta F/\\Delta x</span>. Why does it differ from <span class=\"fl-inline\">F/x</span> at the last point?</p>",
    "answer": "<p>Over the last interval,</p><span class=\"fl-display\">\\frac{\\Delta F}{\\Delta x}=\\frac{2.0}{0.055-0.041}\\,\\mathrm{N/m}\\simeq143\\,\\mathrm{N/m}.</span><p>At the endpoint <span class=\"fl-inline\">F/x\\simeq182\\,\\mathrm{N/m}</span> averages the slope all the way from zero load. The smaller final interval slope shows that equal extra loads produce greater extensions late in the test.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Fundamental forces. Fields",
  "page": 18,
  "groups": [
   {
    "body": "<p>The field concept separates two questions:</p><ul><li>What field is produced by specified sources?</li><li>How does a test object respond at its location?</li></ul><p>For a point charge <i>q<sub>s</sub></i> at the origin,</p><span class=\"fl-display\">\\mathbf E(\\mathbf r)=\\frac1{4\\pi\\epsilon_0}\\frac{q_s}{r^3}\\mathbf r</span><p>A test charge <i>q<sub>t</sub></i> responds through</p><span class=\"fl-display\">\\mathbf F_E=q_t\\mathbf E</span><p>For a point mass <i>M</i>,</p><span class=\"fl-display\">\\mathbf g(\\mathbf r)=-\\frac{GM}{r^3}\\mathbf r</span><p>and a test mass responds through</p><span class=\"fl-display\">\\mathbf F_g=m\\mathbf g</span><p>The source field is defined independently of the chosen test object in the ideal test-particle limit. The test object must be small enough not to alter the source configuration appreciably.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-12T-19-12.webp\" alt=\"A field assigns a force tendency at every location\"></button><figcaption>Fields separate a source's influence from a test object's response, and multiple source fields add vectorially.</figcaption></figure>",
    "heading": "Source law and response law"
   },
   {
    "body": "<p>For charges <i>q<sub>1</sub></i> and <i>q<sub>2</sub></i> separated by <b><i>r</i></b><i>=</i><b><i>r</i></b><i><sub>2</sub>−</i><b><i>r</i></b><i><sub>1</sub></i>,</p><span class=\"fl-display\">\\mathbf F_{1\\to2}=\\frac1{4\\pi\\epsilon_0}\\frac{q_1q_2}{r^3}\\mathbf r</span><p>Like charges make the coefficient positive and force outward along <b><i>r</i></b>; unlike charges reverse it. In SI,</p><span class=\"fl-display\">k_e=\\frac1{4\\pi\\epsilon_0}\\approx8.99\\times10^9\\ \\mathrm{N\\,m^2\\,C^{-2}}</span><p>The current exact elementary charge is</p><span class=\"fl-display\">e=1.602\\,176\\,634\\times10^{-19}\\ \\mathrm C</span><p>For several sources in classical electromagnetism,</p><span class=\"fl-display\">\\mathbf E_{\\mathrm{total}}=\\sum_i\\mathbf E_i</span><p>Vector superposition permits sources to be analyzed separately. Cancellation at one point does not imply that the field vanishes everywhere.</p>",
    "heading": "Coulomb law and superposition"
   },
   {
    "body": "<p>A source charge <i>q<sub>s</sub>=+2.00 μC</i> is at the origin. Find the field at <i>x=0.300 m</i> and the force on <i>q<sub>t</sub>=-5.00 nC</i>.</p><span class=\"fl-display\">E=k_e\\frac{q_s}{r^2}=\\frac{(8.99\\times10^9)(2.00\\times10^{-6})}{(0.300)^2}\\approx1.9978\\times10^5\\ \\mathrm{N\\,C^{-1}}</span><p>The field points <i>+x</i>. Then</p><span class=\"fl-display\">\\mathbf F=q_t\\mathbf E\\approx(-5.00\\times10^{-9})(1.9978\\times10^5)\\hat{\\mathbf i}\\ \\mathrm N\\approx-9.99\\times10^{-4}\\hat{\\mathbf i}\\ \\mathrm N</span><p><b>Interpretation.</b> The negative test charge feels force opposite the field, toward the positive source.</p><p><b>Reasonableness check.</b> The field depends on the source charge, not the test charge. Changing <i>q<sub>t</sub></i> changes force but not the ideal source field.</p>",
    "heading": "Worked Example 8 - Electric field and force",
    "kind": "example"
   },
   {
    "body": "<p>Charges <i>+3.00 μC</i> and <i>-3.00 μC</i> are separated by <i>0.400 m</i>. Find the electric field at the midpoint.</p><p>The midpoint is <i>0.200 m</i> from each. The positive charge's field points away from it, toward the negative charge. The negative charge's field also points toward the negative charge. Therefore the fields add:</p><span class=\"fl-display\">E_{\\mathrm{total}}=2k_e\\frac{3.00\\times10^{-6}}{(0.200)^2}\\approx1.35\\times10^6\\ \\mathrm{N\\,C^{-1}}</span><p><b>Interpretation.</b> Equal and opposite charges do not cancel at the midpoint because their field directions there are the same.</p><p><b>Reasonableness check.</b> Far from the pair, partial cancellation occurs and the dipole field falls more rapidly than a single-charge field.</p>",
    "heading": "Worked Example 9 - Superposition at a midpoint",
    "kind": "example"
   },
   {
    "body": "<p>For static sources, splitting \"source makes field\" from \"test body responds\" can look algebraic. With changing sources, electromagnetic effects propagate at finite speed and fields carry energy and momentum. The local field contains the information needed to predict a nearby charge's response without an instantaneous action-at-a-distance rule.</p><p>The full electromagnetic response of a charge is the Lorentz force:</p><span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B)</span><p>The magnetic part is perpendicular to both <b><i>v</i></b> and <b><i>B</i></b>. Therefore</p><span class=\"fl-display\">\\mathbf F_B\\cdot \\mathbf v=q(\\mathbf v\\times\\mathbf B)\\cdot \\mathbf v=0</span><p>A magnetic field alone changes direction of velocity but not speed or kinetic energy for a point charge.</p>",
    "heading": "Fields are more than bookkeeping"
   },
   {
    "body": "<p>The cross product can be written in components:</p><span class=\"fl-display\">F_x=q(E_x+v_y B_z-v_z B_y)</span><span class=\"fl-display\">F_y=q(E_y+v_z B_x-v_x B_z)</span><span class=\"fl-display\">F_z=q(E_z+v_x B_y-v_y B_x)</span><p>These equations reproduce the electron-beam logic in the lecture. If velocity is <i>+x</i> and magnetic field <i>+y</i>, then <b><i>v</i></b><i>×</i><b><i>B</i></b> points <i>+z</i>. A negative electron reverses the force to <i>-z</i>. Reversing <b><i>B</i></b> reverses the magnetic deflection; merely moving the magnet to the other side without reversing the field direction need not.</p><p>Electric and magnetic contributions can cancel for a selected velocity. In crossed fields with <b><i>E</i></b><i>⊥</i><b><i>B</i></b>, a velocity selector satisfies</p><span class=\"fl-display\">\\mathbf E+\\mathbf v\\times\\mathbf B=\\mathbf 0</span><p>For mutually perpendicular magnitudes, <i>v=E/B</i>. This cancellation does not mean either field is absent; another velocity or charge still responds.</p>",
    "heading": "3A. Direction, components, and combined fields"
   },
   {
    "body": "<p>A proton has velocity</p><span class=\"fl-display\">\\mathbf v=(3.00\\times10^6\\hat{\\mathbf i})\\ \\mathrm{m\\,s^{-1}}</span><p>in a magnetic field</p><span class=\"fl-display\">\\mathbf B=(0.200\\hat{\\mathbf j})\\ \\mathrm T</span><p>With <i>q=+e</i>,</p><span class=\"fl-display\">\\mathbf v\\times\\mathbf B=(3.00\\times10^6)(0.200)(\\hat{\\mathbf i}\\times\\hat{\\mathbf j})=6.00\\times10^5\\hat{\\mathbf k}\\ \\mathrm{m\\,T\\,s^{-1}}</span><span class=\"fl-display\">\\mathbf F_B=(1.602\\times10^{-19})(6.00\\times10^5)\\hat{\\mathbf k}\\ \\mathrm N\\approx9.61\\times10^{-14}\\hat{\\mathbf k}\\ \\mathrm N</span><p>For an electron with the same velocity, the force direction would reverse.</p><p><b>Reasonableness check.</b> Force is perpendicular to <i>+x</i> and <i>+y</i>, hence along <i>+z</i> for positive charge.</p>",
    "heading": "Worked Example 10 - Magnetic deflection",
    "kind": "example"
   },
   {
    "body": "<p>An electric field of magnitude <i>E=3.00×10<sup>4</sup> N C<sup>−1</sup></i> points <i>+y</i>. A magnetic field <i>B=0.0200 T</i> points <i>+z</i>. A positive particle moves <i>+x</i>.</p><p>Since</p><span class=\"fl-display\">\\hat{\\mathbf i}\\times\\hat{\\mathbf k}=-\\hat{\\mathbf j}</span><p>the magnetic force opposes the electric force. Zero deflection requires</p><span class=\"fl-display\">qE=qvB</span><span class=\"fl-display\">v=\\frac EB=\\frac{3.00\\times10^4}{0.0200}=1.50\\times10^6\\ \\mathrm{m\\,s^{-1}}</span><p><b>Interpretation.</b> Charge magnitude cancels. A negative charge reverses both force directions, so the same speed also cancels in the ideal fields.</p><p><b>Units check.</b> <i>(N C<sup>−1</sup>)/T=m s<sup>−1</sup></i>.</p>",
    "heading": "Worked Example 10A - Crossed-field velocity selection",
    "kind": "example"
   },
   {
    "body": "<p>Maxwell's classical electromagnetic equations are linear in the electromagnetic fields for prescribed sources, so field solutions superpose. Matter can respond nonlinearly: its charges may rearrange, changing the sources. Thus doubling an applied voltage need not double every measured force in a nonlinear dielectric or plasma even though the underlying field equations retain their form.</p><p>Newtonian gravitational fields superpose linearly. General relativity is nonlinear: gravitational fields themselves contribute to spacetime dynamics, so \"add two Newtonian <b><i>g</i></b> fields\" is an approximation outside weak-field, slow-motion conditions. The scope of superposition must name the theory.</p>",
    "heading": "3B. Limits of simple superposition statements"
   },
   {
    "body": "<p>The lecture contrasts simple gravitational and electromagnetic field laws with emergent friction and molecular forces, then treats nuclear forces as poorly understood. That accurately reflects the early 1960s. Modern particle physics organizes nongravitational fundamental interactions through the Standard Model: electromagnetic and weak interactions share an electroweak framework, while quantum chromodynamics describes the strong interaction of quarks and gluons. Gravity is not incorporated into the Standard Model.</p><p>This does not turn the force between two nuclei into one simple function <i>F(r)</i>. Nuclei are composite quantum systems. The effective interaction can depend on spin, isospin, momentum, many-body configuration, and energy. \"Fundamental theory known\" and \"every complex force easily calculated\" are different claims.</p>",
    "heading": "Historical and modern meaning of \"fundamental\""
   },
   {
    "body": "<p>At a point in an electrostatic field where <span class=\"fl-inline\">\\mathbf E=0</span>, must the electric potential be zero?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>No. In electrostatics <span class=\"fl-inline\">\\mathbf E=-\\nabla V</span>, so the information fixes the gradient at that point. Adding a constant to <span class=\"fl-inline\">V</span> leaves every electric field unchanged. Even after choosing zero at infinity, the field can vanish where <span class=\"fl-inline\">V</span> is nonzero. Equal positive charges at equal distances on opposite sides of a midpoint provide one example.</p>"
   },
   {
    "heading": "Self-check · Reverse the test velocity",
    "kind": "check",
    "body": "<p>The velocity selector has <span class=\"fl-inline\">\\mathbf E=(3.00\\times10^4\\,\\mathrm{N/C})\\hat{\\mathbf y}</span> and <span class=\"fl-inline\">\\mathbf B=(0.0200\\,\\mathrm T)\\hat{\\mathbf z}</span>. A positive charge moving at <span class=\"fl-inline\">1.50\\times10^6\\,\\mathrm{m/s}</span> along <span class=\"fl-inline\">+x</span> passes straight through. What is the force per charge when the motion reverses? Can reversing the charge as well restore the cancellation?</p>",
    "answer": "<p>For motion along <span class=\"fl-inline\">-x</span> the magnetic contribution points along <span class=\"fl-inline\">+y</span>, since <span class=\"fl-inline\">(-\\hat{\\mathbf x})\\times\\hat{\\mathbf z}=+\\hat{\\mathbf y}</span>. Its magnitude is <span class=\"fl-inline\">vB=3.00\\times10^4\\,\\mathrm{N/C}</span>.</p><span class=\"fl-display\">\\frac{\\mathbf F}{q}=\\mathbf E+\\mathbf v\\times\\mathbf B=(6.00\\times10^4\\,\\mathrm{N/C})\\hat{\\mathbf y}</span><p>Reversing <span class=\"fl-inline\">q</span> reverses both forces together. They still reinforce one another. A selected speed also requires the appropriate direction.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Pseudo forces",
  "page": 23,
  "groups": [
   {
    "body": "<p>Let an inertial frame use coordinate <b><i>r</i></b>, while a translating frame uses</p><span class=\"fl-display\">\\mathbf r=\\mathbf r'+\\mathbf s(t)</span><p>Differentiate twice:</p><span class=\"fl-display\">\\mathbf a=\\mathbf a'+\\mathbf A,\\quad \\mathbf A=\\frac{d^2\\mathbf s}{dt^2}</span><p>Newton's law in the inertial frame is</p><span class=\"fl-display\">m\\mathbf a=\\mathbf F_{\\mathrm{real}}</span><p>Substitute:</p><span class=\"fl-display\">m(\\mathbf a'+\\mathbf A)=\\mathbf F_{\\mathrm{real}}</span><span class=\"fl-display\">m\\mathbf a'=\\mathbf F_{\\mathrm{real}}-m\\mathbf A</span><p>An observer who insists on writing \"mass times acceleration equals total force\" in the accelerating frame introduces</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{pseudo}}=-m\\mathbf A</span><p>It has no separate interacting source. It appears because the coordinate frame accelerates.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-12T-24-19.webp\" alt=\"car acceleration · apparent backward force · An accelerating coordinate frame requires an inertial or pseudo force\"></button><figcaption>In an accelerating vehicle frame, an inertial force points opposite the frame acceleration.</figcaption></figure><p>If <b><i>s</i></b> is constant or moves with constant velocity, then <b><i>A</i></b><i>=0</i>. Galilean-related frames are all inertial for Newtonian mechanics and require no translational pseudo force.</p>",
    "heading": "Translating accelerated frames"
   },
   {
    "body": "<p>A <i>10.0 kg</i> suitcase sits on a train floor. The train accelerates east at <i>1.50 m s<sup>−2</sup></i>, and static friction makes the suitcase accelerate with it.</p><p><b>Ground frame.</b> The real horizontal force is friction:</p><span class=\"fl-display\">f_s=ma=(10.0)(1.50)=15.0\\ \\mathrm N</span><p>east.</p><p><b>Train frame.</b> The suitcase is at rest relative to the train, so <b><i>a</i></b><i>'=0</i>. Include the same real friction east and a pseudo force</p><span class=\"fl-display\">F_{\\mathrm{pseudo}}=-mA=-(10.0)(1.50)=-15.0\\ \\mathrm N</span><p>west. The two sum to zero in that frame.</p><p><b>Interpretation.</b> The pseudo force is not an additional physical interaction acting in the ground frame. Mixing both frame descriptions would double-count.</p>",
    "heading": "Worked Example 11 - Apparent force in an accelerating train",
    "kind": "example"
   },
   {
    "body": "<p>In a container accelerating horizontally with <b><i>A</i></b><i>=A</i><span class=\"fl-inline\">\\hat{\\boldsymbol{\\imath}}</span>, the effective body acceleration in the container frame is</p><span class=\"fl-display\">\\mathbf g_{\\mathrm{eff}}=-A\\hat{\\mathbf i}-g\\hat{\\mathbf j}</span><p>when <i>+y</i> is upward. A static free surface is perpendicular to <b><i>g</i></b><i><sub>eff</sub></i>. Its slope magnitude obeys</p><span class=\"fl-display\">\\tan\\theta=\\frac Ag</span><p>The liquid rises on the side opposite the container's acceleration.</p>",
    "heading": "Tilted liquid in an accelerating container"
   },
   {
    "body": "<p>A tank accelerates to the right at <span class=\"fl-inline\">A=2.50\\,\\mathrm{m/s^2}</span>. Once the water is steady in the tank frame, which end is higher? Find the surface angle. Take <span class=\"fl-inline\">g=9.81\\,\\mathrm{m/s^2}</span>.</p><p><b>Solution.</b> With <span class=\"fl-inline\">x</span> rightward and <span class=\"fl-inline\">z</span> upward, effective gravity has components <span class=\"fl-inline\">(-A,-g)</span>. In the liquid, the pressure gradients are <span class=\"fl-inline\">\\partial_x p=-\\rho A</span> and <span class=\"fl-inline\">\\partial_z p=-\\rho g</span>. Along the free surface the pressure is constant, so</p><span class=\"fl-display\">0=dp=-\\rho A\\,dx-\\rho g\\,dz,\\qquad \\frac{dz}{dx}=-\\frac A g.</span><p>The negative slope makes the rear higher. The angle below horizontal toward the right is</p><span class=\"fl-display\">\\theta=\\tan^{-1}\\left(\\frac{2.50}{9.81}\\right)\\approx14.3^\\circ</span><p>The surface becomes horizontal when <span class=\"fl-inline\">A</span> goes to zero. The density canceled because it multiplies both components of the pressure gradient.</p>",
    "heading": "Worked Example 12 - Water-surface angle",
    "kind": "example"
   },
   {
    "body": "<p>Rotating coordinates require additional terms. For angular velocity <b><i>Ω</i></b>, the standard pseudo forces include</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{centrifugal}}=-m\\boldsymbol\\Omega\\times(\\boldsymbol\\Omega\\times\\mathbf r)</span><span class=\"fl-display\">\\mathbf F_{\\mathrm{Coriolis}}=-2m\\boldsymbol\\Omega\\times\\mathbf v'</span><p>plus an Euler term</p><span class=\"fl-display\">\\mathbf F_{\\mathrm{Euler}}=-m\\frac{d\\boldsymbol\\Omega}{dt}\\times\\mathbf r</span><p>if the rotation rate changes. \"Centrifugal force\" is meaningful as a pseudo force in the rotating frame. In an inertial frame, circular motion instead requires a real inward centripetal net force; there is no real outward partner on the same object.</p><p>The Coriolis term acts only on motion relative to the rotating frame. It is perpendicular to <b><i>v</i></b><i>'</i> and therefore does no work in that frame by itself, though it deflects trajectories. On Earth it contributes to large-scale atmospheric and oceanic motion and to precision projectiles. Its direction depends on the cross product and geographic orientation; slogans such as \"everything curves right\" require hemisphere and motion context.</p>",
    "heading": "Rotating frames"
   },
   {
    "body": "<p>A <i>2.00 kg</i> object is stationary relative to a horizontal platform rotating at <i>Ω=1.20 rad s<sup>−1</sup></i>, <i>r=0.500 m</i>.</p><p>The rotating-frame centrifugal magnitude is</p><span class=\"fl-display\">F_{\\mathrm{cf}}=m\\Omega^2r=(2.00)(1.20)^2(0.500)=1.44\\ \\mathrm N</span><p>outward. A real inward static-friction force of <i>1.44 N</i> balances it in the rotating description. In the inertial description, friction alone supplies inward centripetal acceleration.</p><p><b>Reasonableness check.</b> Doubling <i>Ω</i> would quadruple the required force.</p>",
    "heading": "Worked Example 13 - Centrifugal term on a platform",
    "kind": "example"
   },
   {
    "body": "<p>In a frame rotating with <i>Ω=7.29×10<sup>−5</sup> s<sup>−1</sup></i>, a <i>1000 kg</i> air parcel moves at <i>20.0 m s<sup>−1</sup></i> perpendicular to the relevant rotation vector component. The maximum Coriolis magnitude for these stated perpendicular vectors is</p><span class=\"fl-display\">F_{\\mathrm{Cor}}=2m\\Omega v'=2(1000)(7.29\\times10^{-5})(20.0)\\approx2.92\\ \\mathrm N</span><p>The corresponding acceleration is</p><span class=\"fl-display\">a_{\\mathrm{Cor}}=2\\Omega v'\\approx2.92\\times10^{-3}\\ \\mathrm{m\\,s^{-2}}</span><p><b>Interpretation.</b> The acceleration is small compared with <i>g</i> but can accumulate over hours and large distances.</p><p><b>Reasonableness check.</b> It vanishes if the parcel is at rest in the rotating frame or moves parallel to <b><i>Ω</i></b>.</p>",
    "heading": "Worked Example 13A - Coriolis-force magnitude",
    "kind": "example"
   },
   {
    "body": "<p>For a person of mass <i>m</i> in an elevator accelerating upward at <i>A</i>, the inertial-frame forces give</p><span class=\"fl-display\">N-mg=mA</span><p>so</p><span class=\"fl-display\">N=m(g+A)</span><p>The scale reads the normal force, not \"mass times local gravity\" during arbitrary motion. In the elevator frame, the person is at rest while downward gravity <i>mg</i> and downward pseudo force <i>mA</i> are balanced by <i>N</i>.</p>",
    "heading": "3B. Accelerating elevator and apparent weight"
   },
   {
    "body": "<p>A <i>70.0 kg</i> passenger rides an elevator accelerating downward at <i>1.20 m s<sup>−2</sup></i>. Taking upward positive, <i>a=-1.20 m s<sup>−2</sup></i>:</p><span class=\"fl-display\">N-mg=ma</span><span class=\"fl-display\">N=m(g-1.20)=(70.0)(9.81-1.20)\\approx603\\ \\mathrm N</span><p>At rest the reading would be <i>687 N</i>. During free fall at downward acceleration <i>g</i>, the ideal reading becomes zero even though gravity still acts.</p><p><b>Reasonableness check.</b> Downward acceleration reduces the support force; the computed value is positive and below <i>mg</i>.</p>",
    "heading": "Worked Example 13B - Scale reading",
    "kind": "example"
   },
   {
    "body": "<p>A sealed laboratory accelerating upward at <i>g</i> in gravity-free space can locally imitate a laboratory supported at Earth's surface. Both produce an apparent downward effect proportional to mass. This is the seed of Einstein's equivalence principle.</p><p>The equivalence is local. Across a sufficiently large laboratory, Earth's gravitational field changes magnitude and direction; nearby freely falling trajectories have relative acceleration called a tidal effect. A single uniformly accelerating frame can eliminate the gravitational effect at one event or along one freely falling trajectory, but not all tidal structure over a finite region. General relativity describes gravity through spacetime geometry rather than a Newtonian force field alone.</p><p>The lecture's curved-surface analogy is pedagogical, not a literal model of spacetime curvature. Two great circles can converge even though locally each is the straightest available path. The analogy shows how geometry can mimic attraction but does not supply Einstein's field equations.</p>",
    "heading": "Equivalence and its local limit"
   },
   {
    "body": "<p>You feel \"thrown backward\" when a bus accelerates forward. In the ground frame, what real horizontal force acts on you?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> A forward contact force from the seat or floor accelerates you. The backward pseudo force appears only if the analysis is performed in the accelerating bus frame.</p>"
   },
   {
    "heading": "Self-check · Reverse the acceleration while still moving right",
    "kind": "check",
    "body": "<p>The tank is <span class=\"fl-inline\">1.20\\,\\mathrm m</span> long and starts braking at <span class=\"fl-inline\">2.50\\,\\mathrm{m/s^2}</span> while still traveling right. If the water settles to a steady slope during the braking interval, which end is higher and by how much?</p>",
    "answer": "<p>Now <span class=\"fl-inline\">A=-2.50\\,\\mathrm{m/s^2}</span> along the chosen <span class=\"fl-inline\">x</span> axis. The surface rises toward the right.</p><span class=\"fl-display\">z_{\\rm right}-z_{\\rm left}=-\\frac{A L}{g}=\\frac{2.50(1.20)}{9.81}\\,\\mathrm m\\simeq0.306\\,\\mathrm m</span><p>The direction of the slope follows the acceleration. The result assumes no spilling and that the liquid still covers the floor.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Nuclear forces",
  "page": 28,
  "groups": [
   {
    "body": "<p>Nuclear interactions act over distances of order a femtometre:</p><span class=\"fl-display\">1\\ \\mathrm{fm}=10^{-15}\\ \\mathrm m=10^{-13}\\ \\mathrm{cm}</span><p>That is roughly the lecture's quoted range. The interaction between nucleons does not follow an inverse-square law and falls rapidly outside nuclear dimensions. A schematic finite-range potential is of Yukawa form:</p><span class=\"fl-display\">U(r)=-A\\frac{e^{-r/r_0}}{r}</span><p>Its force is</p><span class=\"fl-display\">F_r=-\\frac{dU}{dr}=-Ae^{-r/r_0}\\left(\\frac1{r^2}+\\frac1{rr_0}\\right)</span><p>directed attractively in this simplified sign convention. The lecture's rough <span class=\"fl-inline\">e^{-r/r_0}</span><i>/r<sup>2</sup></i> expression captures rapid attenuation but omits part of the derivative of a Yukawa potential.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-12T-29-18.webp\" alt=\"separation · interaction strength · nuclear scale · rapidly negligible at larger distances\"></button><figcaption>A Yukawa-like interaction falls exponentially beyond its short characteristic range.</figcaption></figure>",
    "heading": "Range and quantum character"
   },
   {
    "body": "<p>Compare only the exponential factor at <i>r=r<sub>0</sub></i> and <i>r=3r<sub>0</sub></i>:</p><span class=\"fl-display\">e^{-1}\\approx0.3679,\\quad e^{-3}\\approx0.0498</span><p>Thus the exponential part at <i>3r<sub>0</sub></i> is</p><span class=\"fl-display\">\\frac{e^{-3}}{e^{-1}}=e^{-2}\\approx0.135</span><p>of its value at <i>r<sub>0</sub></i>. Including the algebraic <i>1/r</i> or <i>1/r<sup>2</sup></i> factors suppresses the interaction still further.</p><p>For a simple <span class=\"fl-inline\">e^{-r/r_0}</span><i>/r<sup>2</sup></i> magnitude,</p><span class=\"fl-display\">\\frac{F(3r_0)}{F(r_0)}=\\frac{e^{-3}/(3r_0)^2}{e^{-1}/r_0^2}=\\frac{e^{-2}}9\\approx0.0150</span><p><b>Interpretation.</b> A range parameter does not mean the force abruptly becomes zero; it sets a rapid-decay scale.</p><p><b>Reasonableness check.</b> Both exponential decay and the larger denominator reduce the far value, so a ratio much less than one is required.</p>",
    "heading": "Worked Example 14 - Exponential range suppression",
    "kind": "example"
   },
   {
    "body": "<p>The statement that the origin of nuclear forces was unknown was historically appropriate in 1963. Modern understanding separates two levels:</p><ul><li><b>Fundamental strong interaction:</b> quantum chromodynamics, a gauge field theory of quarks and gluons.</li><li><b>Residual interaction among color-neutral nucleons:</b> an effective low-energy consequence of QCD, described using pion exchange, contact terms, chiral effective field theory, lattice QCD input, and other controlled approximations.</li></ul><p>The longest-range important piece of the nucleon-nucleon interaction is associated with pion exchange. A scale estimate from the pion Compton wavelength,</p><span class=\"fl-display\">\\lambda_\\pi\\sim\\frac{\\hbar}{m_\\pi c}</span><p>is of order <i>1</i>-<i>1.5 fm</i>, consistent with nuclear range. At shorter distances, the interaction is more complicated. Two-nucleon forces are not enough for every nucleus; three-nucleon and higher effective terms can matter.</p><p>Nuclear behavior cannot generally be reduced to classical particles following trajectories under one central <i>F(r)</i>. Quantum states, antisymmetry, spin, isospin, coupled channels, scattering amplitudes, and binding energies are central. Effective potentials remain valuable, but their form and domain must be declared.</p>",
    "heading": "What changed after the lecture"
   },
   {
    "body": "<p>Two protons experience both electromagnetic repulsion and residual strong interaction. A neutron and proton have different charge but participate in related strong-interaction channels. The effective interaction can differ between spin configurations and orbital-angular-momentum states. Tensor components can couple different orbital patterns, and three-nucleon terms cannot always be represented as a sum of independent pairs.</p><p>At low energies, chiral effective field theory organizes allowed interactions by symmetry and a momentum expansion. Long-range pion exchange, intermediate-range multi-pion contributions, and short-range contact operators appear at controlled orders. Parameters are fitted to data, while truncation order supplies an estimate of theory error. Lattice QCD attacks the underlying theory numerically on a spacetime grid and increasingly connects QCD to hadron and nuclear observables.</p><p>These methods improve on a single phenomenological exponential, but they remain approximations with calculational and uncertainty limits. The lesson from friction reappears at a deeper level: the most useful description depends on scale and purpose.</p>",
    "heading": "Why \"the nuclear force\" is not one curve"
   },
   {
    "body": "<p>In quantum mechanics, position and momentum do not form simultaneous classical trajectories. Experiments commonly determine energy levels, decay rates, phase shifts, cross sections, polarization observables, and correlations. A potential can be one representation used in a nonrelativistic effective calculation, but different potential representations can yield the same observable scattering information.</p><p>Therefore a request for \"the exact force at each instant between two nucleons\" may not identify a unique observable. A modern account focuses on Hamiltonians, quantum fields, amplitudes, and probability distributions. This is the mature version of the lecture's warning that classical force language becomes inadequate at nuclear scales.</p>",
    "heading": "Force language versus quantum observables"
   },
   {
    "body": "<p>Use</p><span class=\"fl-display\">\\hbar c\\approx197.3\\ \\mathrm{MeV\\,fm}</span><p>and a representative pion rest energy</p><span class=\"fl-display\">m_\\pi c^2\\approx140\\ \\mathrm{MeV}</span><p>Then</p><span class=\"fl-display\">\\lambda_\\pi=\\frac{\\hbar c}{m_\\pi c^2}\\approx\\frac{197.3\\ \\mathrm{MeV\\,fm}}{140\\ \\mathrm{MeV}}\\approx1.41\\ \\mathrm{fm}</span><p><b>Interpretation.</b> Exchange of a massive quantum naturally produces a finite range of order its reduced Compton wavelength.</p><p><b>Reasonableness check.</b> The energy units cancel, leaving femtometres. The result matches the nuclear-size scale rather than atomic scales near <i>10<sup>5</sup> fm</i>.</p>",
    "heading": "Worked Example 15 - Pion range estimate",
    "kind": "example"
   },
   {
    "body": "<p>Does knowing QCD mean that the force between two nuclei is a simple exact function of their center-to-center distance?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Nuclei are composite quantum many-body systems. Effective interactions can depend on internal state, spin, isospin, momentum, orientation, and additional nucleons; solving QCD at low energy is also nonperturbative and computationally difficult.</p>"
   },
   {
    "heading": "Self-check · Use the derivative of the entire potential",
    "kind": "check",
    "body": "<p>Take the model <span class=\"fl-inline\">U(r)=-A e^{-r/r_0}/r</span> with <span class=\"fl-inline\">A&gt;0</span>. Calculate the force magnitude ratio at <span class=\"fl-inline\">3r_0</span> and <span class=\"fl-inline\">r_0</span> including both derivative terms. How does it compare with the estimate that used the exponential times <span class=\"fl-inline\">1/r^2</span> alone?</p>",
    "answer": "<p>Differentiating both factors gives <span class=\"fl-inline\">|F(r)|=Ae^{-r/r_0}(1+r/r_0)/r^2</span>. The extra bracket is four at <span class=\"fl-inline\">3r_0</span> and two at <span class=\"fl-inline\">r_0</span>.</p><span class=\"fl-display\">\\frac{|F(3r_0)|}{|F(r_0)|}=\\frac{e^{-2}}{9}\\frac42\\simeq0.0301</span><p>The full ratio is twice the simplified estimate. Both calculations predict rapid attenuation, but the extra term becomes relatively more important as <span class=\"fl-inline\">r/r_0</span> grows.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 31,
  "groups": [
   {
    "heading": "A unified workflow for force problems",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Name the system boundary and decide whether the coordinate frame is inertial. If it accelerates or rotates, state the frame motion before adding pseudo forces.</p>",
    "heading": "Step 1: choose system and frame"
   },
   {
    "body": "<p>Identify gravity, electromagnetic fields, contact, drag, elasticity, or an effective nuclear interaction. Do not place velocity, acceleration, \"centripetal force,\" or a pseudo force on an inertial-frame interaction list.</p>",
    "heading": "Step 2: list interactions independently"
   },
   {
    "body": "<p>These force laws summarize different ranges of motion. Compare their dependence on speed, direction and displacement.</p><span class=\"fl-display\">\\mathbf F_D=-b\\mathbf v\\quad\\text{for an appropriate low-speed viscous regime}</span><span class=\"fl-display\">\\mathbf F_D=-c|\\mathbf v|\\mathbf v\\quad\\text{for an appropriate higher-speed regime}</span><span class=\"fl-display\">f_k\\approx\\mu_kN\\quad\\text{for specified sliding surfaces and conditions}</span><span class=\"fl-display\">\\mathbf F_s\\approx-k\\mathbf x\\quad\\text{near stable equilibrium}</span><p>Check the range before extrapolating. Drag can change its speed dependence as the flow changes. Sliding friction assumes the surfaces are already moving relative to each other. The spring law assumes a positive linear stiffness and small enough displacements for higher powers to be negligible.</p>",
    "heading": "Step 3: choose models and validity conditions"
   },
   {
    "body": "<p>Resolve real fields and contact forces. For magnetic force, use the cross product. For an accelerated frame, append the correctly signed pseudo terms after transforming the acceleration.</p>",
    "heading": "Step 4: draw vectors and write components"
   },
   {
    "body": "<p>Check units, signs, limiting cases, and energy behavior. Compare with independent data. Change load, speed, surface preparation, distance, or frame acceleration to test whether a fitted coefficient remains meaningful.</p>",
    "heading": "Step 5: solve and test"
   },
   {
    "body": "<ul><li><b>Measurement uncertainty:</b> sensor resolution, calibration, timing, surface variability.</li><li><b>Parameter uncertainty:</b> imperfect knowledge of <i>b,c,μ,k,q,</i> or field strength.</li><li><b>Model error:</b> wrong drag regime, nonlinear spring, missing magnetic term, neglected tides.</li><li><b>Frame error:</b> using inertial equations in an accelerating frame without transformation.</li><li><b>Numerical error:</b> inadequate discretization when solving the chosen equations.</li></ul><p>Reducing a time step cannot correct a wrong friction coefficient, missing force, or inappropriate frame.</p>",
    "heading": "Step 6: separate errors"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 32,
  "groups": [
   {
    "body": "<p>That definition makes Newton's equation empty as a prediction. Physics requires independently testable source and interaction laws.</p>",
    "heading": "Misconception 1: \"Force is nothing more than a name for ma.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Approximate laws are scientific when their conditions and uncertainties are tested. The danger is presenting an effective parameter as universal.</p>",
    "heading": "Misconception 2: \"An approximate law is unscientific.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Low-speed viscous drag can be linear, higher-speed drag can be approximately quadratic, and both coefficients depend on the body and flow.</p>",
    "heading": "Misconception 3: \"Drag is always proportional to v2.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Static friction ranges up to an approximate threshold; sliding proportionality is empirical and limited.</p>",
    "heading": "Misconception 4: \"Friction always equals μ N.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Surface films, preparation, wear, temperature, humidity, speed, load, and vibration matter.</p>",
    "heading": "Misconception 5: \"A coefficient of friction belongs only to a pair of material names.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Ideal reversible lifting over rigid bumps would return energy. Deformation, adhesion, fracture, vibration, and internal excitation produce dissipation.</p>",
    "heading": "Misconception 6: \"Microscopic roughness explains friction without energy loss.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Hooke’s law gives the leading force near a minimum with positive curvature. If the curvature vanishes, a higher power can dominate even for tiny displacements. At large strain the force can also depart from linearity as bonds stretch or the material rearranges.</p>",
    "heading": "Misconception 7: \"Hooke's law is a fundamental exact law.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Force is the negative potential slope. Potential at its minimum need not be zero.</p>",
    "heading": "Misconception 8: \"Zero molecular force means zero potential energy.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Fields can be predicted from sources, superposed, propagate, and carry energy and momentum. The test body supplies a response law.</p>",
    "heading": "Misconception 9: \"A field is just force divided by a test mass or charge, so it has no independent role.\"",
    "kind": "alert"
   },
   {
    "body": "<p>It points in the force direction for a positive test charge. A negative charge feels the opposite direction.</p>",
    "heading": "Misconception 10: \"Electric field points in the force direction for every charge.\"",
    "kind": "alert"
   },
   {
    "body": "<p>The magnetic Lorentz force is perpendicular to velocity and does no work by itself on an ideal point charge.</p>",
    "heading": "Misconception 11: \"A magnetic field changes a particle's speed.\"",
    "kind": "alert"
   },
   {
    "body": "<p>It is a pseudo force in a rotating frame. In an inertial frame, real inward net force produces circular motion.</p>",
    "heading": "Misconception 12: \"Centrifugal force is a real outward interaction in every frame.\"",
    "kind": "alert"
   },
   {
    "body": "<p>They are coordinate terms, not source interactions, but they are useful and necessary when applying Newton-like equations consistently in a noninertial frame.</p>",
    "heading": "Misconception 13: \"Pseudo forces are fake and should never be used.\"",
    "kind": "alert"
   },
   {
    "body": "<p>A freely falling frame removes gravity locally; tidal variation across a finite region remains.</p>",
    "heading": "Misconception 14: \"Gravity can be transformed away everywhere.\"",
    "kind": "alert"
   },
   {
    "body": "<p>Modernly it is an effective residual strong interaction among composite nucleons, rooted in QCD and governed by quantum many-body physics.</p>",
    "heading": "Misconception 15: \"Nuclear force is a fifth simple classical force.\"",
    "kind": "alert"
   },
   {
    "body": "<ul><li>Newton's second law is predictive only when forces have independently specified properties.</li><li>Physical objects and forces are modeled through controlled idealizations; no useful model is separated from its domain.</li><li>Linear and quadratic drag summarize different flow regimes:</li></ul><span class=\"fl-display\">\\mathbf F_D=-b\\mathbf v,\\quad \\mathbf F_D=-c|\\mathbf v|\\mathbf v</span><ul><li>Dry sliding friction is often approximated by <span class=\"fl-inline\">f_k=\\mu_kN</span>, while static friction satisfies <span class=\"fl-inline\">f_s\\le\\mu_sN</span>.</li><li>The incline threshold gives <i>μ<sub>s</sub>≈tanθ<sub>c</sub></i> under the elementary model.</li><li>Friction coefficients depend on surface state and protocol; dissipation involves deformation and microscopic excitation.</li><li>Molecular attraction and short-range repulsion produce stable equilibrium.</li><li>Hooke's law is a local expansion:</li></ul><span class=\"fl-display\">F\\approx-kx,\\quad k=U''(d)</span><ul><li>Fields separate source laws from response laws; electric and gravitational fields superpose in their classical domains.</li><li>Lorentz force is</li></ul><span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B)</span><ul><li>A translating accelerated frame adds</li></ul><span class=\"fl-display\">\\mathbf F_{\\mathrm{pseudo}}=-m\\mathbf A_{\\mathrm{frame}}</span><ul><li>Rotating frames add centrifugal, Coriolis, and sometimes Euler terms.</li><li>Acceleration and uniform gravity are locally equivalent, but tidal effects reveal nonuniform gravity.</li><li>Nuclear interactions are short-range and quantum mechanical. Modernly, QCD is fundamental and nucleon forces are effective low-energy consequences.</li></ul>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf F_{\\mathrm{net}}=\\frac{d\\mathbf p}{dt},\\quad \\mathbf F_{\\mathrm{net}}=m\\mathbf a\\quad\\text{for constant mass}</span>",
    "heading": "Newtonian response"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf F_D=-b\\mathbf v,\\quad \\mathbf F_D=-c|\\mathbf v|\\mathbf v</span><span class=\"fl-display\">v_{t,\\mathrm{linear}}=\\frac{F_{\\mathrm{drive}}}b,\\quad v_{t,\\mathrm{quadratic}}=\\sqrt{\\frac{F_{\\mathrm{drive}}}c}</span>",
    "heading": "Drag"
   },
   {
    "body": "<span class=\"fl-display\">f_k\\approx\\mu_kN,\\quad f_s\\le\\mu_sN</span><span class=\"fl-display\">\\mu_s\\approx\\tan\\theta_c\\quad\\text{at impending slip on an incline}</span>",
    "heading": "Dry friction"
   },
   {
    "body": "<span class=\"fl-display\">F_r=-\\frac{dU}{dr}</span><span class=\"fl-display\">U'(d)=0,\\quad U''(d)&gt;0,\\quad k_{\\mathrm{eff}}=U''(d)</span><span class=\"fl-display\">F\\approx-k_{\\mathrm{eff}}(r-d)</span><span class=\"fl-display\">U_{\\mathrm{LJ}}(r)=4\\varepsilon[(\\sigma/r)^{12}-(\\sigma/r)^6]</span><span class=\"fl-display\">r_0=2^{1/6}\\sigma,\\quad k_{\\mathrm{eff}}=72\\varepsilon/r_0^2</span>",
    "heading": "Molecular force and elasticity"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf E=\\frac1{4\\pi\\epsilon_0}\\frac{q_s}{r^3}\\mathbf r,\\quad \\mathbf F_E=q_t\\mathbf E</span><span class=\"fl-display\">\\mathbf g=-\\frac{GM}{r^3}\\mathbf r,\\quad \\mathbf F_g=m\\mathbf g</span><span class=\"fl-display\">\\mathbf E_{\\mathrm{total}}=\\sum_i\\mathbf E_i,\\quad \\mathbf g_{\\mathrm{total}}=\\sum_i\\mathbf g_i\\quad\\text{in Newtonian gravity}</span>",
    "heading": "Electric and gravitational fields"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B)</span>",
    "heading": "Lorentz force"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf r=\\mathbf r'+\\mathbf s(t),\\quad \\mathbf a=\\mathbf a'+\\mathbf A_{\\mathrm{frame}}</span><span class=\"fl-display\">m\\mathbf a'=\\sum \\mathbf F_{\\mathrm{real}}-m\\mathbf A_{\\mathrm{frame}}</span>",
    "heading": "Translating accelerated frame"
   },
   {
    "body": "<span class=\"fl-display\">\\mathbf F_{\\mathrm{cf}}=-m\\boldsymbol\\Omega\\times(\\boldsymbol\\Omega\\times\\mathbf r)</span><span class=\"fl-display\">\\mathbf F_{\\mathrm{Cor}}=-2m\\boldsymbol\\Omega\\times\\mathbf v'</span><span class=\"fl-display\">\\mathbf F_{\\mathrm{Euler}}=-m\\dot{\\boldsymbol\\Omega}\\times\\mathbf r</span>",
    "heading": "Rotating frame"
   },
   {
    "body": "<span class=\"fl-display\">\\tan\\theta=\\frac Ag</span>",
    "heading": "Accelerating liquid"
   },
   {
    "body": "<span class=\"fl-display\">U(r)=-A\\frac{e^{-r/r_0}}r</span><span class=\"fl-display\">\\lambda_\\pi\\sim\\frac{\\hbar}{m_\\pi c}</span>",
    "heading": "Finite-range nuclear model"
   },
   {
    "body": "<p><b>Adhesion:</b> Tendency of contacting surfaces to remain joined through intermolecular interactions.</p><p><b>Approximation:</b> Quantified representation valid within specified conditions and accuracy.</p><p><b>Centrifugal force:</b> Outward pseudo force in a rotating frame.</p><p><b>Coefficient of friction:</b> Empirical ratio parameter relating friction to normal load under defined conditions.</p><p><b>Coriolis force:</b> Velocity-dependent pseudo force in a rotating frame.</p><p><b>Coulomb force:</b> Electrostatic inverse-square force between ideal point charges.</p><p><b>Dipole moment:</b> Vector measure of separated positive and negative charge.</p><p><b>Dispersion force:</b> Quantum-induced attraction between neutral atoms or molecules; a van der Waals interaction.</p><p><b>Drag:</b> Force exerted by a fluid that generally opposes relative motion.</p><p><b>Effective force:</b> Scale-limited interaction model summarizing more microscopic degrees of freedom.</p><p><b>Electric field:</b> Vector field whose force response on charge <i>q</i> is <i>q</i><b><i>E</i></b>.</p><p><b>Elastic range:</b> Deformation range over which a body approximately returns to its original configuration and often follows a linear law.</p><p><b>Equivalence principle:</b> Local equivalence between uniform gravitational effects and an accelerated frame.</p><p><b>Euler force:</b> Pseudo force appearing when a rotating frame's angular velocity changes.</p><p><b>Field:</b> Physical quantity assigned throughout space and time that locally governs response.</p><p><b>Field equation:</b> Law specifying how sources and dynamics produce a field.</p><p><b>Friction:</b> Family of contact or fluid interactions resisting relative motion or impending motion.</p><p><b>Fundamental interaction:</b> Interaction not presently modeled as a low-energy consequence of another known interaction within the relevant theory.</p><p><b>Gauge block:</b> Precisely lapped length standard capable of adhering to another through close surface contact.</p><p><b>Gravitational field:</b> Force per unit test mass in the Newtonian description.</p><p><b>Hooke's law:</b> Local linear restoring law <i>F=-kx</i>.</p><p><b>Inertial frame:</b> Frame in which an isolated particle maintains constant velocity.</p><p><b>Isospin:</b> Quantum label important in organizing nucleons and nuclear interactions.</p><p><b>Kinetic friction:</b> Friction during relative sliding.</p><p><b>Lennard-Jones potential:</b> Model combining steep short-range repulsion and longer-range <i>r<sup>−6</sup></i> attraction.</p><p><b>Linear drag:</b> Model <i>-b</i><b><i>v</i></b> applicable in specified viscous regimes.</p><p><b>Lorentz force:</b> Electromagnetic response <i>q(</i><b><i>E</i></b><i>+</i><b><i>v</i></b><i>×</i><b><i>B</i></b><i>)</i>.</p><p><b>Molecular force:</b> Effective interaction among atoms or molecules, ultimately electromagnetic and quantum in ordinary matter.</p><p><b>Normal force:</b> Contact force perpendicular to an interface.</p><p><b>Nuclear force:</b> Effective short-range interaction among nucleons in nuclei.</p><p><b>Noninertial frame:</b> Accelerating or rotating coordinate frame requiring pseudo terms for Newton-like equations.</p><p><b>Parameter uncertainty:</b> Uncertainty in a model coefficient such as <i>μ,b,k,</i> or <i>r<sub>0</sub></i>.</p><p><b>Polar molecule:</b> Molecule with a permanent electric dipole moment.</p><p><b>Potential energy:</b> Scalar function whose negative gradient gives a conservative force.</p><p><b>Pseudo force:</b> Mass-dependent coordinate term introduced in a noninertial frame.</p><p><b>QCD:</b> Quantum chromodynamics, the Standard Model gauge theory of quarks and gluons.</p><p><b>Quadratic drag:</b> Model <i>-c|</i><b><i>v</i></b><i>|</i><b><i>v</i></b> used in suitable inertia-dominated flows.</p><p><b>Residual strong interaction:</b> Effective interaction between color-neutral hadrons arising from QCD.</p><p><b>Static friction:</b> Adjusting contact force that prevents sliding up to an approximate threshold.</p><p><b>Superposition:</b> Addition of individual field contributions to obtain a total linear field.</p><p><b>Terminal speed:</b> Constant speed at which driving and resisting forces balance.</p><p><b>Tidal effect:</b> Relative acceleration caused by spatial variation of a gravitational field.</p><p><b>Tribology:</b> Study of friction, lubrication, and wear.</p><p><b>Validity domain:</b> Conditions and scales over which a model meets its intended accuracy.</p><p><b>Yukawa potential:</b> Exponentially screened <span class=\"fl-inline\">e^{-r/r_0}</span><i>/r</i> potential associated with massive exchange in an idealized description.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
