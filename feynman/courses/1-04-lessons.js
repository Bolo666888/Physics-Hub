Feynman.add('1-04', 'lessons', [
 {
  "id": "1",
  "title": "What is energy?",
  "page": 6,
  "groups": [
   {
    "body": "<p>Imagine a sealed teaching laboratory issued a fixed set of identical numbered counters. At the end of each class, the counters visible on the benches are counted. The total is initially constant. One day the visible count is low, but a counter is found under a movable floor panel. On another day the count is high because a visitor carried counters through an open door. Later, a locked cabinet cannot be opened, but its calibrated change in mass reveals how many counters are inside. Finally, an opaque tank hides counters; a measured liquid-level rise supplies another indirect term. The accounting rule becomes more elaborate as inaccessible locations are discovered, yet the full total remains constant.</p><p>The analogy teaches four habits.</p><ul><li>A low visible count does not prove destruction; it may reveal an unobserved storage channel.</li><li>A high count does not prove creation; something may have crossed the boundary.</li><li>An indirect measurement can represent a hidden contribution without revealing its mechanism.</li><li>The conservation claim is testable only when the boundary and all exchanges are controlled or measured.</li></ul><p>Energy goes one conceptual step beyond the counters. There is no underlying pile of identical energy objects that the formulas merely locate. Kinetic energy, gravitational energy, chemical energy, and the other entries are different calculations that share one unit and join one balance. A conservation law constrains the sum even when the detailed process is complicated.</p><p>The power of this abstraction is easy to underestimate. Suppose a motor lifts a cart while warming its windings and emitting sound. A microscopic account would require the motion of enormous numbers of atoms, charges, and electromagnetic fields. An energy ledger can still connect electrical input to gravitational storage, kinetic storage, internal-energy increase, sound, and other transfers. It does not tell the complete story, but it rules out impossible stories.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-04T-06-21.webp\" alt=\"chosen system · stored-energy terms · energy in · work, heating, matter · energy out · work, radiation, matter · change stored = energy in - energy out · Conservation becomes a testable ledger after the boundary is chosen\"></button><figcaption>A boundary encloses a device; arrows show work, heating, radiation, and matter transfers beside stored-energy boxes.</figcaption></figure>",
    "heading": "A conserved number, not a hidden material",
    "major": true
   },
   {
    "body": "<p>A <b>system</b> is the object or collection chosen for analysis. Everything else is the surroundings. The <b>boundary</b> may coincide with a physical surface, but it is primarily a bookkeeping decision.</p><ul><li>An <b>open system</b> exchanges both matter and energy with its surroundings. A running turbine through which steam flows is a standard example.</li><li>A <b>closed system</b> contains a fixed amount of matter but can exchange energy. A sealed gas cylinder heated by a flame is closed with respect to matter but not energy.</li><li>An <b>isolated system</b> exchanges neither matter nor energy in the ideal model. Perfect isolation is an approximation, although a well-insulated rigid container during a short experiment may be modeled as isolated.</li></ul><p>These classifications depend on the timescale and purpose. A thermos may be nearly isolated for ten minutes but not for a day. A pendulum bob is a closed system, yet its mechanical energy changes because Earth and the support act across its boundary. If the system is enlarged to bob plus Earth, gravitational potential energy becomes an internal storage term for that combined system.</p><p>This last point is important: potential energy belongs to an interaction within a chosen composite system. Saying that \"the bob possesses <i>mgh</i>\" is convenient shorthand when Earth's role is understood. A careful ledger assigns gravitational energy to the bob-Earth configuration.</p>",
    "heading": "Systems and boundaries",
    "major": true
   },
   {
    "body": "<p>For a closed system, a useful general structure is</p><span class=\"fl-display\">\\begin{aligned}&amp;\\Delta\\big(K+U_g+U_s+E_{\\mathrm{int}}+E_{\\mathrm{chem}}\\\\&amp;\\qquad+E_{\\mathrm{elec}}+E_{\\mathrm{nuc}}+E_{\\mathrm{rest}}+\\cdots\\big)\\\\&amp;=W_{\\mathrm{in}}-W_{\\mathrm{out}}+Q_{\\mathrm{in}}-Q_{\\mathrm{out}}\\\\&amp;\\qquad+E_{\\mathrm{rad,in}}-E_{\\mathrm{rad,out}}\\end{aligned}</span><p>Here the work terms describe transfer by forces acting through boundary displacements, the <i>Q</i> terms describe heating caused by a temperature difference, and the radiation terms account for electromagnetic energy crossing the boundary. For an open system, matter also carries energy in and out. The notation is less important than the disciplined separation of <b>storage</b> on the left from <b>transfer</b> on the right.</p><p>Every term in such a sum must belong to a <b>non-overlapping partition</b>. For example, if <i>E<sub>rest</sub></i> means the summed rest energies of selected constituent particles, binding and internal terms can be listed separately. If instead <i>E<sub>0</sub>=Mc<sup>2</sup></i> uses the invariant mass <i>M</i> of the entire composite system, that single quantity already includes its center-of-momentum-frame internal and binding energies; adding them again would double-count. Introductory ledgers normally omit constant rest-energy baselines and track only the small changes relevant to the process.</p><p>The word \"work\" has a precise physical meaning: it is a mode of transfer associated with a force acting through a displacement. In the simplest constant-force case,</p><span class=\"fl-display\">W=Fd\\cos\\theta</span><p>where <i>θ</i> is the angle between force and displacement. Force perpendicular to displacement transfers no energy by this term. For a varying force or curved path, the general relation is an integral along the path, a subject developed later.</p><p>Heating is also transfer, not a substance stored inside an object. Once transferred, energy may increase the system's internal energy. Saying \"the block contains 300 joules of heat\" blurs this distinction. Better language is \"300 joules were transferred to the block by heating\" or \"the block's internal energy increased by 300 joules.\"</p><p>An energy-ledger table makes the logic visible:</p><div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Account</b></th><th scope=\"col\"><b>Initial</b></th><th scope=\"col\"><b>Transfer into system</b></th><th scope=\"col\"><b>Transfer out</b></th><th scope=\"col\"><b>Final</b></th></tr><tr><th scope=\"row\">Kinetic <span class=\"fl-inline\">K</span></th><td>measured or calculated</td><td>-</td><td>-</td><td>measured or calculated</td></tr><tr><th scope=\"row\">Gravitational <span class=\"fl-inline\">U_g</span></th><td>from chosen datum</td><td>-</td><td>-</td><td>from chosen datum</td></tr><tr><th scope=\"row\">Elastic <span class=\"fl-inline\">U_s</span></th><td>from deformation</td><td>-</td><td>-</td><td>from deformation</td></tr><tr><th scope=\"row\">Internal <span class=\"fl-inline\">E_{\\rm int}</span></th><td>often only changes are needed</td><td>heating may enter</td><td>heating or radiation may leave</td><td>inferred or measured</td></tr><tr><th scope=\"row\">Chemical/electrical/etc.</th><td>as appropriate</td><td>work, radiation, matter</td><td>work, radiation, matter</td><td>as appropriate</td></tr></table></div><p>The em dash does not mean that kinetic energy cannot change. It means a storage term is not itself a boundary-transfer mechanism.</p>",
    "heading": "The energy ledger",
    "major": true
   },
   {
    "body": "<p>The common energy entries are:</p><ul><li><b>Gravitational potential energy:</b> configuration energy associated with gravitational interaction.</li><li><b>Kinetic energy:</b> energy associated with macroscopic motion relative to a chosen frame.</li><li><b>Internal energy:</b> microscopic kinetic and interaction energy within matter.</li><li><b>Elastic potential energy:</b> interaction energy associated with reversible deformation.</li><li><b>Electrical energy:</b> energy associated with charges, currents, and electric fields.</li><li><b>Chemical energy:</b> differences in electronic arrangements and interatomic configurations of substances, usually dominated by electromagnetic interactions.</li><li><b>Radiant energy:</b> energy transported by electromagnetic radiation.</li><li><b>Nuclear energy:</b> energy differences associated with nuclear structure and reactions.</li><li><b>Rest energy:</b> <i>E<sub>0</sub>=Mc<sup>2</sup></i> for a system of invariant mass <i>M</i> (or <i>mc<sup>2</sup></i> for one particle); use a non-overlapping partition when other internal terms are listed.</li></ul><p>These names are useful partitions, not mutually sealed containers. A stretched molecular bond may be described chemically or elastically depending on scale. Radiation is electromagnetic-field energy in transit. Internal energy includes microscopic motion and interactions. Conservation applies to the total, so the classification can change while the ledger remains correct.</p>",
    "heading": "Named forms are model-dependent accounts",
    "major": true
   },
   {
    "body": "<p>The SI unit of energy is the joule:</p><span class=\"fl-display\">1\\,\\mathrm J=1\\,\\mathrm{N\\,m}=1\\,\\mathrm{kg\\,m^2\\,s^{-2}}</span><p>Since force has dimensions <i>kg m s<sup>−2</sup></i>, multiplying by distance produces energy dimensions. The product <i>mgh</i>, the expression <i>½mv<sup>2</sup></i>, and the spring expression <i>½kx<sup>2</sup></i> all reduce to joules.</p><p>Power measures the rate of energy transfer:</p><span class=\"fl-display\">P=\\frac{\\Delta E}{\\Delta t},\\qquad1\\,\\mathrm W=1\\,\\mathrm{J\\,s^{-1}}</span><p>A watt is not an amount of energy. A <i>900 W</i> heater operating for <i>40 s</i> transfers <i>36,000 J</i>. A low-power device can transfer more total energy than a high-power one if it operates long enough.</p>",
    "heading": "Units, dimensions, and power",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A battery supplies <i>1.80×10<sup>3</sup> J</i> to a small hoist. The hoist raises a <i>12.0 kg</i> package by <i>5.50 m</i>, starting and ending at rest. During the lift, <i>640 J</i> is transferred to the surrounding room by heating and sound. How much energy remains as increased internal energy of the hoist and battery? Use <i>g=9.81 m s<sup>−2</sup></i>.</p><p><b>Assumptions and system.</b> Choose package plus hoist plus battery as the system. The battery's stored chemical/internal energy decreases by the stated <i>1.80×10<sup>3</sup> J</i>; electrical transfer from battery to hoist occurs inside this composite system. Heating and sound cross outward. Changes in kinetic energy vanish because the package starts and ends at rest. Treat <i>g</i> as constant.</p><p><b>Ledger.</b> The increase in gravitational energy is</p><span class=\"fl-display\">\\Delta U_g=mg\\Delta h=(12.0\\,\\mathrm{kg})(9.81\\,\\mathrm{m\\,s^{-2}})(5.50\\,\\mathrm m)\\approx647\\,\\mathrm J</span><p>Conservation gives</p><span class=\"fl-display\">1.80\\times10^3\\,\\mathrm J=647\\,\\mathrm J+640\\,\\mathrm J+\\Delta E_{\\mathrm{int}}</span><p>so</p><span class=\"fl-display\">\\Delta E_{\\mathrm{int}}=513\\,\\mathrm J</span><p><b>Interpretation.</b> The battery's decrease appears as package-Earth gravitational storage, energy leaving as heat and sound, and warming within the system.</p><p><b>Reasonableness check.</b> All outputs are positive and sum to <i>1800 J</i>. The gravitational term is of order <i>10×10×5≈500 J</i>, so <i>647 J</i> is plausible.</p>",
    "heading": "Worked Example 1 - An electrical lifting ledger",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A <i>2.40 kg</i> cart enters a rough region at <i>4.00 m s<sup>−1</sup></i> and exits at <i>1.50 m s<sup>−1</sup></i> at the same height. No external motor acts. How much energy has entered untracked microscopic storage if cart, track, and nearby air form the system?</p><p><b>Assumptions and system.</b> The enlarged system prevents friction from being misclassified as lost energy. Neglect radiation and sound that escape the chosen region during the short event.</p><p><b>Calculation.</b> Initial and final kinetic energies are</p><span class=\"fl-display\">K_i=\\frac12(2.40)(4.00)^2\\,\\mathrm J=19.2\\,\\mathrm J</span><span class=\"fl-display\">K_f=\\frac12(2.40)(1.50)^2\\,\\mathrm J=2.70\\,\\mathrm J</span><p>Therefore,</p><span class=\"fl-display\">\\Delta E_{\\mathrm{int}}=K_i-K_f=16.5\\,\\mathrm J</span><p><b>Interpretation.</b> Deformation, microscopic agitation, and perhaps a small amount of sound account for the reduction in organized motion.</p><p><b>Reasonableness check.</b> The internal-energy increase is smaller than the initial <i>19.2 J</i> and approaches that initial value if the final speed approaches zero, as it should.</p>",
    "heading": "Worked Example 2 - Finding a hidden channel",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A <i>65 W</i> pump runs for <i>18.0 min</i>. A second pump rated <i>260 W</i> runs for <i>3.00 min</i>. Which transfers more energy if both operate at rated power?</p><p><b>Assumptions.</b> Rated input powers remain constant. Convert minutes to seconds.</p><p><b>Calculation.</b> For pump A,</p><span class=\"fl-display\">E_A=P_A t_A=(65\\,\\mathrm{J\\,s^{-1}})(1080\\,\\mathrm s)=70.2\\,\\mathrm{kJ}</span><p>For pump B,</p><span class=\"fl-display\">E_B=(260\\,\\mathrm{J\\,s^{-1}})(180\\,\\mathrm s)=46.8\\,\\mathrm{kJ}</span><p><b>Interpretation.</b> The lower-power pump transfers more energy because it operates six times as long while its power is only four times smaller.</p><p><b>Reasonableness check.</b> The ratio is <i>E<sub>A</sub>/E<sub>B</sub>=(65/260)(1080/180)=1.5</i>, consistent with the calculated values.</p>",
    "heading": "Worked Example 3 - Energy versus power",
    "kind": "example"
   },
   {
    "body": "<p>A cup of hot tea cools in a room. If the system is tea alone, is its energy conserved?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The universal law is not violated, but the tea is not isolated: energy crosses outward by heating and radiation, so its stored energy decreases. For tea plus cup plus room in an adequately isolated larger boundary, the total is approximately constant.</p>"
   },
   {
    "body": "<p>Two ledgers assign different numerical values to gravitational potential energy but predict the same speed at the bottom of a ramp. Can both be correct?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes. They may choose different zero levels. Only the difference <i>Δ U<sub>g</sub></i> affects the conversion, so adding the same constant to every state changes no prediction.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Gravitational potential energy",
  "page": 11,
  "groups": [
   {
    "body": "<p>Consider an ideal device that lowers one weight while raising another. After a complete cycle, the mechanism itself must return to its original state. A cycle whose only net result is a raised weight would provide repeatable output without a compensating change elsewhere; that is the weight-lifting version of perpetual motion. The reasoning begins by excluding such a device, then extracts consequences without examining gears, ropes, or levers.</p><p>Suppose machine <i>R</i> is reversible. A driving weight descends a fixed distance and raises a load through height <i>x</i>. Suppose another machine <i>B</i>, given the same driving descent and the same load, allegedly raises it to height <i>y&gt;x</i>. Run <i>B</i> forward, harvest the load's descent from <i>y</i> to <i>x</i>, and then run <i>R</i> backward to restore the driving weight. Both machines and all weights return to their starting conditions except that the intermediate descent has provided net output. That would be perpetual operation, contrary to the premise. Therefore <i>y≤ x</i>: no machine can outperform the reversible benchmark.</p><p>Now let both machines be reversible. The same argument makes <i>y≤ x</i>. Interchanging their roles makes <i>x≤ y</i>. Both inequalities can hold only if <i>x=y</i>. Therefore all reversible machines carrying out the same input-output exchange must have the same ideal performance, regardless of mechanism.</p><p>This argument does not manufacture a law from logic alone. It begins with a physical premise-no perpetual-motion cycle-and its result must agree with experiment. It also does not say real machines are reversible. Friction, deformation, electrical resistance, turbulence, and uncontrolled heat flow produce internal energy and prevent exact reversal. The reversible device is an unattainable limiting model that establishes the maximum possible output.</p><p>Historically, this style of comparison echoes Carnot's reasoning about ideal reversible heat engines: compare an arbitrary device with a reversible benchmark, reverse the benchmark, and reject any combination whose sole cyclic result would be free output. The lifting argument is simpler than thermodynamics, but it illustrates the same theoretical strategy. Reversibility supplies a limiting standard without claiming that a perfectly reversible laboratory machine exists.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-04T-12-15.webp\" alt=\"load 1 · load 2 · ideal reversible cycle: input load x drop = output load x rise · A device that did better could be paired with the reversible one for net gain\"></button><figcaption>Two lifting machines run in opposite directions; an extra load drop would create forbidden cyclic output.</figcaption></figure>",
    "heading": "Reversible machines and the upper limit",
    "major": true
   },
   {
    "body": "<p>A driving weight <span class=\"fl-inline\">W_d</span> descends by <span class=\"fl-inline\">d_d</span>. How high can a reversible machine lift a load <span class=\"fl-inline\">W_L</span>? First take <span class=\"fl-inline\">W_L=nW_d</span>, with <span class=\"fl-inline\">n</span> an integer. Think of the load as <span class=\"fl-inline\">n</span> identical objects each weighing <span class=\"fl-inline\">W_d</span>. Call their rise <span class=\"fl-inline\">x</span>.</p><p><b>Arrange the levels.</b> Place the objects on shelves at heights <span class=\"fl-inline\">0,x,2x,\\ldots,(n-1)x</span>. Transfer them sideways onto matching shelves on the lifting platform. In this ideal model, sliding an object at a fixed height costs no work against gravity.</p><p><b>Compare before and after.</b> Lower the driver, raise the platform through <span class=\"fl-inline\">x</span>, slide the objects back onto the rack and reset the unloaded mechanism. The occupied heights are now <span class=\"fl-inline\">x,2x,\\ldots,nx</span>. All the intermediate levels still contain one object each. The only net change on the rack is that the object at the bottom has been replaced by one at height <span class=\"fl-inline\">nx</span>.</p><p><b>Try reversing the operation.</b> If <span class=\"fl-inline\">nx&gt;d_d</span>, lowering that one object could restore the driver and still leave a useful descent. If <span class=\"fl-inline\">nx&lt;d_d</span>, running the reversible machine backward would do the same. Excluding both cycles leaves</p><span class=\"fl-display\">nx=d_d,\\qquad d_L=x=\\frac{d_d}{n}.</span><p>Substituting <span class=\"fl-inline\">n=W_L/W_d</span> gives</p><span class=\"fl-display\">W_d d_d=W_L d_L</span><p>The same rearrangement can be applied to both sides. If the driver contains <span class=\"fl-inline\">q</span> equal units of weight and the load contains <span class=\"fl-inline\">p</span>, their equivalent one-unit distances obey <span class=\"fl-inline\">q d_d=p d_L</span>. This covers rational weight ratios. Continuous variation of the ideal loads extends the balance to arbitrary ratios.</p>",
    "heading": "The multi-level rearrangement argument",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A reversible machine lowers a <span class=\"fl-inline\">180\\,\\mathrm N</span> driving weight by <span class=\"fl-inline\">1.40\\,\\mathrm m</span> and raises a <span class=\"fl-inline\">630\\,\\mathrm N</span> load. Find the rise. The mechanism returns to its initial state with no net change in kinetic energy or heat transfer.</p><p><b>Solution.</b> The weight ratio is <span class=\"fl-inline\">630/180=7/2</span>. In the shelf argument, use two <span class=\"fl-inline\">90\\,\\mathrm N</span> units for the driver and seven for the load. The two input units each descend <span class=\"fl-inline\">1.40\\,\\mathrm m</span>, so their combined distance is <span class=\"fl-inline\">2.80\\,\\mathrm m</span>. Dividing it among seven units gives <span class=\"fl-inline\">0.400\\,\\mathrm m</span> per unit.</p><p>The work balance gives the same result,</p><span class=\"fl-display\">(180\\,\\mathrm N)(1.40\\,\\mathrm m)=(630\\,\\mathrm N)d_L</span><p>The energy released by the driver is <span class=\"fl-inline\">252\\,\\mathrm J</span>, giving</p><span class=\"fl-display\">d_L=\\frac{252\\,\\mathrm J}{630\\,\\mathrm N}=0.400\\,\\mathrm m</span><p>The load is <span class=\"fl-inline\">3.50</span> times as heavy and travels <span class=\"fl-inline\">1/3.50</span> as far. Multiplying each weight by its displacement gives <span class=\"fl-inline\">252\\,\\mathrm J</span> on both sides.</p>",
    "heading": "Worked Example 4 - Reversible load-distance exchange",
    "kind": "example"
   },
   {
    "body": "<p>In a region where the weight <span class=\"fl-inline\">mg</span> is effectively constant, raising an object slowly through a height <span class=\"fl-inline\">h</span> transfers work <span class=\"fl-inline\">mgh</span> to the Earth–object system. Relative to the chosen zero of height,</p><span class=\"fl-display\">U_g=mgh=(\\text{weight})h</span><p>Subtracting the initial value from the final one gives</p><span class=\"fl-display\">\\Delta U_g=mg\\Delta h=mg(h_f-h_i)</span><p>With the upward direction positive, a rise gives <span class=\"fl-inline\">\\Delta U_g&gt;0</span> and a descent gives <span class=\"fl-inline\">\\Delta U_g&lt;0</span>. Shifting the height reference by <span class=\"fl-inline\">h_0</span> subtracts the same <span class=\"fl-inline\">mgh_0</span> from both endpoint energies. A negative value just locates a configuration below the datum. The path between the endpoints is immaterial to this change.</p><p>Energy is a scalar measured in joules. The vertical component of force is the negative slope of the energy against height, in joules per meter or newtons,</p><span class=\"fl-display\">F_y=-\\frac{dU_g}{dy}=-mg</span><p><b>How local is this formula?</b> For a spherical Earth of mass <span class=\"fl-inline\">M_E</span>, choosing zero at infinite separation gives the exterior potential energy</p><span class=\"fl-display\">U(r)=-\\frac{GM_E m}r</span><p>Subtract the value at the surface <span class=\"fl-inline\">R</span> from the value at <span class=\"fl-inline\">R+h</span>,</p><span class=\"fl-display\">\\begin{aligned}\\Delta U&amp;=GM_E m\\left(\\frac1R-\\frac1{R+h}\\right)\\\\&amp;=\\frac{m g_0 h}{1+h/R},\\qquad g_0=\\frac{GM_E}{R^2}.\\end{aligned}</span><p>For <span class=\"fl-inline\">h\\ll R</span> the denominator is close to one. At larger heights, using the surface weight throughout the lift overestimates the required energy.</p>",
    "heading": "Near-Earth gravitational potential energy",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">3.20\\,\\mathrm{kg}</span> instrument moves from a balcony <span class=\"fl-inline\">7.40\\,\\mathrm m</span> above a courtyard to a shelf <span class=\"fl-inline\">1.60\\,\\mathrm m</span> below it. Find the two potential energies and their difference using the courtyard as zero. Use <span class=\"fl-inline\">g=9.81\\,\\mathrm{m/s^2}</span>.</p><p><b>Solution.</b> The signed heights are <span class=\"fl-inline\">h_i=+7.40\\,\\mathrm m</span> and <span class=\"fl-inline\">h_f=-1.60\\,\\mathrm m</span>. Multiply each by the same positive weight,</p><span class=\"fl-display\">U_i=(3.20)(9.81)(7.40)\\,\\mathrm J\\approx232.3\\,\\mathrm J\\approx232\\,\\mathrm J</span><span class=\"fl-display\">U_f=(3.20)(9.81)(-1.60)\\,\\mathrm J\\approx-50.23\\,\\mathrm J\\approx-50.2\\,\\mathrm J</span><p>Subtract the initial energy, keeping the minus sign on the final value,</p><span class=\"fl-display\">\\Delta U_g=U_f-U_i\\approx-282.5\\,\\mathrm J\\approx-283\\,\\mathrm J</span><p>The change in height is <span class=\"fl-inline\">-1.60-7.40=-9.00\\,\\mathrm m</span>. Multiplying this by <span class=\"fl-inline\">mg</span> directly gives <span class=\"fl-inline\">-282.528\\,\\mathrm J</span>, in agreement with the subtraction. A rough calculation using <span class=\"fl-inline\">3\\times10\\times9</span> gives an energy loss near <span class=\"fl-inline\">270\\,\\mathrm J</span>.</p><p>If the shelf were zero instead, the instrument would start with about <span class=\"fl-inline\">283\\,\\mathrm J</span> and finish with zero. The system loses the same energy either way.</p>",
    "heading": "Worked Example 5 - Reference levels and signs",
    "kind": "example"
   },
   {
    "body": "<p>For a smooth incline, an object gains <i>mgh</i> while moving a longer distance <i>L</i> along the surface. If a constant applied force <i>F</i> parallel to the plane moves it quasi-statically, ideal energy balance gives</p><span class=\"fl-display\">FL=mgh,\\qquad F=mg\\frac hL=mg\\sin\\theta</span><p>This reproduces the force-component result without resolving forces. A <i>3</i>-<i>4</i>-<i>5</i> triangle, the benchmark geometry used in the official discussion, has <i>h/L=3/5</i>, so the ideal uphill force is <i>3/5</i> of the weight. The force is smaller, but it acts through the longer hypotenuse. There is no energy discount.</p><p>A historical cross-check uses a closed, uniformly weighted chain draped over both sides of an asymmetric triangular support. The freely hanging lower loop is symmetric and contributes no preference for circulation. If the chain portions on the two upper slopes did not balance in proportion to their vertical rises, the chain would circulate continuously while returning to the same configuration after each link spacing. Excluding that cyclic motion gives the same slope ratio as the energy argument. This elegant device is a special equilibrium demonstration, not a substitute for stating the assumptions of smooth contact and uniform chain weight.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-04T-15-17.webp\" alt=\"horizontal run 4 · rise 3 · path 5 · W · At balance, energy lost by the hanging load equals energy gained on the slope\"></button><figcaption>A load rises height h along ramp length L while a hanging input descends; equal work products are labeled.</figcaption></figure>",
    "heading": "Work and the ideal inclined plane",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <i>48.0 kg</i> crate is moved slowly up a frictionless <i>5</i>-<i>12</i>-<i>13</i> ramp whose vertical leg is <i>5.00 m</i> and slope length is <i>13.0 m</i>. Find the required force parallel to the ramp and verify the energy balance.</p><p><b>Assumptions.</b> Speed is effectively constant, so <i>Δ K=0</i>. The ramp is rigid and frictionless; <i>g=9.81 m s<sup>−2</sup></i>.</p><p><b>Calculation.</b> The gravitational gain is</p><span class=\"fl-display\">\\Delta U_g=(48.0)(9.81)(5.00)\\,\\mathrm J\\approx2.35\\times10^3\\,\\mathrm J</span><p>The force is</p><span class=\"fl-display\">F=mg\\frac hL=(48.0)(9.81)\\frac5{13}\\,\\mathrm N\\approx181\\,\\mathrm N</span><p>Its work through <i>13.0 m</i> is</p><span class=\"fl-display\">W=FL=(181\\,\\mathrm N)(13.0\\,\\mathrm m)\\approx2.35\\times10^3\\,\\mathrm J</span><p>apart from rounding.</p><p><b>Interpretation.</b> The incline reduces the applied force from the crate's <i>471 N</i> weight to <i>181 N</i>, but increases the travel from <i>5.00 m</i> vertically to <i>13.0 m</i>.</p><p><b>Reasonableness check.</b> The force ratio <i>181/471≈0.385</i> matches <i>5/13</i>. As <i>h/L→0</i>, the ideal force tends to zero; as <i>h/L→1</i>, it tends to the full weight.</p>",
    "heading": "Worked Example 6 - A different ideal incline",
    "kind": "example"
   },
   {
    "body": "<p>During one complete turn of an ideal screw, a tangential input force <i>F<sub>in</sub></i> at handle radius <i>r</i> moves through circumference <i>2π r</i>, while the load rises by the thread pitch <i>p</i>. Conservation gives</p><span class=\"fl-display\">F_{\\mathrm{in}}(2\\pi r)=F_{\\mathrm{load}}p</span><p>Therefore the ideal mechanical advantage is</p><span class=\"fl-display\">\\mathrm{IMA}=\\frac{F_{\\mathrm{load}}}{F_{\\mathrm{in}}}=\\frac{2\\pi r}{p}</span><p>A long handle and fine pitch produce a large ideal advantage because the input point travels a great distance while the load rises slightly. Real screw jacks have substantial thread friction. Their actual input force is greater, and that friction can also make them resistant to back-driving.</p>",
    "heading": "The screw jack",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A screw jack has handle radius <i>0.300 m</i> and pitch <i>2.50 mm</i> per turn. It raises a <i>9.00 kN</i> load. Find the ideal tangential force. If its measured efficiency is <i>32.0%</i>, find the actual tangential force.</p><p><b>Assumptions.</b> Motion is slow, so kinetic changes vanish. The efficiency is output energy divided by input energy for the same turn.</p><p><b>Calculation.</b> Convert the pitch: <i>p=2.50×10<sup>−3</sup> m</i>. The ideal input force is</p><span class=\"fl-display\">F_{\\mathrm{ideal}}=F_{\\mathrm{load}}\\frac p{2\\pi r}=(9.00\\times10^3)\\frac{2.50\\times10^{-3}}{2\\pi(0.300)}\\,\\mathrm N\\approx11.9\\,\\mathrm N</span><p>Efficiency is</p><span class=\"fl-display\">\\eta=\\frac{E_{\\mathrm{useful,out}}}{E_{\\mathrm{in}}}=\\frac{F_{\\mathrm{ideal}}}{F_{\\mathrm{actual}}}</span><p>for fixed geometry and load. Hence</p><span class=\"fl-display\">F_{\\mathrm{actual}}\\approx\\frac{11.94\\,\\mathrm N}{0.320}\\approx37.3\\,\\mathrm N</span><p><b>Interpretation.</b> Most input energy becomes internal energy at rubbing surfaces, so the real required force is more than three times the ideal force.</p><p><b>Reasonableness check.</b> The ideal mechanical advantage is <i>2π r/p≈754</i>, and <i>9000/754≈11.9 N</i>. Since <i>η&lt;1</i>, the actual force must exceed the ideal force.</p>",
    "heading": "Worked Example 7 - Ideal and actual screw-jack force",
    "kind": "example"
   },
   {
    "body": "<p>An equilibrium structure does not undergo an actual displacement, but we may imagine a tiny displacement consistent with its constraints. For ideal constraints, the net first-order energy change is zero. This is the <b>principle of virtual work</b>.</p><p>For a rigid bar pivoted at one end and rotated through a small angle <i>δθ</i>, a point at distance <i>r</i> from the pivot has vertical displacement approximately <i>rδθ</i> when the bar is horizontal. If downward loads <i>W<sub>1</sub>,W<sub>2</sub>,..</i> act at distances <i>r<sub>1</sub>,r<sub>2</sub>,..</i> and an upward supporting force <i>F</i> acts at distance <i>R</i>, then</p><span class=\"fl-display\">F(R\\delta\\theta)=\\sum_i W_i(r_i\\delta\\theta)</span><p>Canceling <i>δθ</i> yields</p><span class=\"fl-display\">FR=\\sum_iW_i r_i</span><p>This is the familiar moment balance, reached through an imagined motion rather than a direct torque derivation. Only displacements compatible with the geometry may be used.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-04T-18-17.webp\" alt=\"W1 · W2 · F · small imagined rotation: farther points move farther · Virtual work converts an equilibrium problem into an energy balance\"></button><figcaption>A pivoted bar undergoes a tiny rotation; load points show proportional vertical virtual displacements.</figcaption></figure>",
    "heading": "Levers and virtual work",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A massless horizontal bar is pivoted at its left end. Downward forces of <i>260 N</i> and <i>410 N</i> act <i>1.20 m</i> and <i>2.70 m</i> from the pivot. What upward force at <i>3.60 m</i> balances the bar?</p><p><b>Assumptions.</b> The bar is rigid, the pivot is ideal, the displacement is infinitesimal, and the bar's own weight is negligible.</p><p><b>Calculation.</b> Let the endpoint rise virtually by <i>δ y</i>. The two load points rise by <i>(1.20/3.60)δ y</i> and <i>(2.70/3.60)δ y</i>. Zero virtual energy change requires</p><span class=\"fl-display\">F\\delta y=(260)\\left(\\frac{1.20}{3.60}\\delta y\\right)+(410)\\left(\\frac{2.70}{3.60}\\delta y\\right)</span><p>After canceling <i>δ y</i>,</p><span class=\"fl-display\">F\\approx86.7\\,\\mathrm N+307.5\\,\\mathrm N\\approx394\\,\\mathrm N</span><p>The equivalent moment calculation is</p><span class=\"fl-display\">F=\\frac{(260)(1.20)+(410)(2.70)}{3.60}\\,\\mathrm N\\approx394\\,\\mathrm N</span><p><b>Interpretation.</b> The endpoint moves farther than either load point, so its balancing force can be smaller than the combined <i>670 N</i> load.</p><p><b>Reasonableness check.</b> The answer lies between the force needed if both loads acted at <i>1.20 m</i>, <i>223 N</i>, and if both acted at <i>2.70 m</i>, <i>503 N</i>.</p>",
    "heading": "Worked Example 8 - A weighted bar by virtual work",
    "kind": "example"
   },
   {
    "body": "<p>For a machine with a designated useful output,</p><span class=\"fl-display\">\\eta=\\frac{E_{\\mathrm{useful,out}}}{E_{\\mathrm{in}}},\\qquad 0\\le\\eta\\le1</span><p>Energy is still conserved when <i>η&lt;1</i>. The difference is not destroyed; it enters internal energy, sound, deformation, turbulence, or other undesired channels. \"Energy loss\" in engineering usually means loss from the desired mechanical account, not disappearance from the complete ledger.</p><p>A real machine cannot exceed <i>100%</i> efficiency under a correct boundary and consistent definitions. An apparent value above <i>100%</i> signals an omitted input, a transient reduction in stored energy, an inconsistent measurement, or an incorrectly specified useful output.</p>",
    "heading": "Efficiency and irreversibility",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A hoist draws constant electrical power <i>1.60 kW</i> for <i>22.0 s</i> while raising a <i>420 kg</i> load by <i>5.80 m</i> at constant speed. Find its efficiency and the non-useful energy transfer.</p><p><b>Assumptions.</b> Start and final speeds are equal, <i>g=9.81 m s<sup>−2</sup></i>, and the useful output is gravitational energy gained by the load.</p><p><b>Calculation.</b> Input energy is</p><span class=\"fl-display\">E_{\\mathrm{in}}=Pt=(1.60\\times10^3)(22.0)\\,\\mathrm J=35.2\\,\\mathrm{kJ}</span><p>Useful output is</p><span class=\"fl-display\">E_{\\mathrm{useful}}=mgh=(420)(9.81)(5.80)\\,\\mathrm J\\approx23.9\\,\\mathrm{kJ}</span><p>Thus</p><span class=\"fl-display\">\\eta=\\frac{23.9}{35.2}\\approx0.679=67.9\\%</span><p>The other channels receive</p><span class=\"fl-display\">E_{\\mathrm{other}}=(35.2-23.9)\\,\\mathrm{kJ}=11.3\\,\\mathrm{kJ}</span><p><b>Interpretation.</b> Electrical input becomes both useful gravitational storage and primarily internal energy in the motor, cable, and surroundings.</p><p><b>Reasonableness check.</b> The efficiency is between zero and one, and <i>23.9+11.3=35.2 kJ</i>.</p>",
    "heading": "Worked Example 9 - Hoist efficiency and thermal remainder",
    "kind": "example"
   },
   {
    "body": "<p>Could an ideal machine raise ten times the load using the same input force?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Yes, but the input point must move ten times as far as the output load in the simplest ideal exchange. Force multiplication is purchased with displacement; it does not create energy.</p>"
   },
   {
    "body": "<p>Two boxes of equal mass start from rest at the same height and slide down fixed frictionless tracks to the same lower height. One track winds and the other is straight. Compare the changes in gravitational energy and the final speeds.</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>For a vertical drop <span class=\"fl-inline\">H</span>, both changes are <span class=\"fl-inline\">\\Delta U_g=-mgH</span>. The stationary tracks exert normal forces perpendicular to the motion, so the full loss becomes kinetic energy. Each final speed is <span class=\"fl-inline\">\\sqrt{2gH}</span>. The final directions and travel times can differ.</p>"
   },
   {
    "heading": "Self-check · Testing the constant-weight estimate",
    "kind": "check",
    "body": "<p>Suppose an object is lifted from radius <span class=\"fl-inline\">R</span> to <span class=\"fl-inline\">1.10R</span> above a spherical planet’s center. By what percentage does <span class=\"fl-inline\">mg_0h</span> overestimate the <b>exact</b> change in gravitational potential energy?</p>",
    "answer": "<p>Here <span class=\"fl-inline\">h/R=0.10</span>. The exact result is <span class=\"fl-inline\">mg_0h/1.10</span>, so the ratio of the estimate to the exact change is <span class=\"fl-inline\">1.10</span>. The overestimate is <b>10%</b> of the exact change. Dividing the difference by the estimate instead would give about <span class=\"fl-inline\">9.09\\%</span>, using a different reference.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Kinetic energy",
  "page": 20,
  "groups": [
   {
    "body": "<p>Pull a pendulum bob aside and release it. At the endpoint it is momentarily at rest and the bob-Earth system has elevated gravitational energy. As it descends, height decreases and speed increases. At the bottom, gravitational energy relative to that point is smallest and kinetic energy is largest. In an ideal pendulum the exchange reverses on the upward arc, and the bob reaches its original height. The mechanism need not be known in microscopic detail to infer that motion carries an energy account capable of restoring the height.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-04T-20-16.webp\" alt=\"mostly potential · mostly kineticmostly potential · Energy changes form while the ideal pendulum&#x27;s total remains constant\"></button><figcaption>A pendulum at three positions shows high potential at endpoints and maximum kinetic energy at the bottom.</figcaption></figure><p>For a body projected straight upward with initial speed <i>v</i>, constant downward acceleration gives</p><span class=\"fl-display\">v_f^2=v^2-2gH</span><p>At the highest point <i>v<sub>f</sub>=0</i>, so <i>H=v<sup>2</sup>/(2g)</i>. If its initial kinetic energy equals the gravitational energy it can gain,</p><span class=\"fl-display\">K=mgH=mg\\frac{v^2}{2g}=\\frac12mv^2</span><p>Since weight <i>W=mg</i>, the equivalent historical form is</p><span class=\"fl-display\">K=\\frac{Wv^2}{2g}</span><p>The cancellation of <i>g</i> is significant. Gravity offers one way to calibrate the energy of motion, but kinetic energy does not require a gravitational field and does not remember how the speed was produced. A motor, spring, collision, electric field, or gravitational fall gives the same translational kinetic energy to the same mass at the same speed in a specified frame.</p><p>There is a second derivation from work. For motion in one dimension under net force <i>F=ma</i>, constant-acceleration kinematics gives <i>v<sub>f</sub><sup>2</sup>-v<sub>i</sub><sup>2</sup>=2aΔ x</i>. Therefore</p><span class=\"fl-display\">W_{\\mathrm{net}}=F\\Delta x=ma\\Delta x=\\frac12m(v_f^2-v_i^2)=\\Delta K</span><p>This is the work-kinetic-energy theorem. The more general version remains true for varying forces when work is evaluated along the path.</p>",
    "heading": "Motion as an energy account",
    "major": true
   },
   {
    "body": "<p>Kinetic energy is a <b>scalar</b>: it has magnitude but no direction. A particle moving east at <i>6 m s<sup>−1</sup></i> and the same particle moving west at the same speed have equal kinetic energies. Direction matters for momentum,</p><span class=\"fl-display\">\\mathbf p=m\\mathbf v</span><p>which is a vector. Momentum can cancel while kinetic energy remains positive. Two equal carts approaching with equal and opposite velocities have zero total momentum but nonzero total kinetic energy.</p><p>Kinetic energy is also <b>frame-dependent</b>. A passenger at rest in a moving train has zero kinetic energy in the train frame and nonzero kinetic energy in the ground frame. Conservation works in either inertial frame when all system terms and transfers are evaluated consistently in that frame. There is no contradiction because energy values need not be the same in different frames.</p><p>The formula <i>K=½mv<sup>2</sup></i> is the nonrelativistic approximation. For a particle of invariant mass <i>m</i>, when <i>v</i> is not small compared with the speed of light <i>c</i>, relativistic kinetic energy is</p><span class=\"fl-display\">K=(\\gamma-1)mc^2,\\qquad\\gamma=\\frac1{\\sqrt{1-v^2/c^2}}</span><p>For <i>v&lt;&lt; c</i>, expanding this expression gives <i>K≈½mv<sup>2</sup></i>. At classroom mechanical speeds the correction is unmeasurably small, but the limitation is conceptually important: approximate formulas can change while exact total-energy conservation remains.</p>",
    "heading": "Properties and limitations of kinetic energy",
    "major": true
   },
   {
    "body": "<p>When only kinetic and near-Earth gravitational energies change,</p><span class=\"fl-display\">\\frac12mv_i^2+mgh_i=\\frac12mv_f^2+mgh_f</span><p>Mass cancels:</p><span class=\"fl-display\">v_f^2=v_i^2+2g(h_i-h_f)</span><p>Thus objects released from the same height reach the same ideal speed regardless of mass, provided air resistance, rolling rotation, and other storage channels are absent. This is not a claim that all objects fall identically in air; drag can depend strongly on shape, area, and speed.</p>",
    "heading": "Speed-height conversion",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <i>0.750 kg</i> pendulum bob is released from rest at a point <i>0.420 m</i> above its lowest position. Find its ideal speed at the bottom.</p><p><b>Assumptions.</b> Air drag and pivot friction are negligible, the string is massless, and Earth plus bob is the system. The bob does not rotate about its own center.</p><p><b>Calculation.</b> Choose <i>U<sub>g</sub>=0</i> at the bottom. Then</p><span class=\"fl-display\">mgh=\\frac12mv^2</span><p>Mass cancels, giving</p><span class=\"fl-display\">v=\\sqrt{2gh}=\\sqrt{2(9.81)(0.420)}\\,\\mathrm{m/s}\\approx2.87\\,\\mathrm{m/s}</span><p><b>Interpretation.</b> The answer depends on vertical drop, not bob mass or arc length.</p><p><b>Reasonableness check.</b> Squaring the result gives about <i>8.24 m<sup>2</sup> s<sup>−2</sup></i>, equal to <i>2gh</i>. If <i>h→0</i>, then <i>v→0</i>, as required.</p>",
    "heading": "Worked Example 10 - Pendulum speed from vertical drop",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A ball is launched upward from a platform <i>14.0 m</i> above the ground at <i>8.00 m s<sup>−1</sup></i>. Neglect air resistance. Find its speed immediately before reaching the ground.</p><p><b>Assumptions.</b> Treat the ball-Earth system as isolated mechanically and use constant <i>g=9.81 m s<sup>−2</sup></i>.</p><p><b>Calculation.</b> Set ground height to zero:</p><span class=\"fl-display\">\\frac12mv_i^2+mgh_i=\\frac12mv_f^2</span><p>Cancel <i>m</i> and solve:</p><span class=\"fl-display\">v_f=\\sqrt{v_i^2+2gh_i}=\\sqrt{(8.00)^2+2(9.81)(14.0)}\\,\\mathrm{m/s}\\approx18.4\\,\\mathrm{m/s}</span><p><b>Interpretation.</b> The launch energy and gravitational decrease both contribute. The direction immediately before impact is downward, although the kinetic-energy equation determines the speed magnitude.</p><p><b>Reasonableness check.</b> Dropping from rest would give <i>√(2gh)=16.6 m s<sup>−1</sup></i>; adding initial kinetic energy must produce a larger speed, and <i>18.4 m s<sup>−1</sup></i> does.</p>",
    "heading": "Worked Example 11 - A projectile with initial speed",
    "kind": "example"
   },
   {
    "body": "<p>Because <i>K∝ v<sup>2</sup></i>, doubling speed quadruples kinetic energy at fixed mass. If a constant resisting force <i>F<sub>r</sub></i> brings an object to rest over distance <i>d</i>, the magnitude of the resisting work equals the initial kinetic energy:</p><span class=\"fl-display\">F_r d=\\frac12mv^2,\\qquad d=\\frac{mv^2}{2F_r}</span><p>At fixed force and mass, stopping distance also grows as the square of speed. This explains why modest speed increases can have large consequences. Actual vehicle stopping distance includes driver reaction distance and force variations with road, tire, brake, and aerodynamic conditions; the formula isolates only the constant-resistance braking phase.</p>",
    "heading": "Speed squared and stopping distance",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <i>1250 kg</i> car travels at <i>22.0 m s<sup>−1</sup></i>. The net resisting force during braking is <i>8.50 kN</i>. Find the braking distance. Then find the distance at <i>33.0 m s<sup>−1</sup></i> under the same force.</p><p><b>Assumptions.</b> The road is level, the resisting force is constant, rotational-wheel effects are included in the empirical net force, and reaction distance is excluded.</p><p><b>Calculation.</b> At <i>22.0 m s<sup>−1</sup></i>,</p><span class=\"fl-display\">d_1=\\frac{(1250)(22.0)^2}{2(8.50\\times10^3)}\\,\\mathrm m\\approx35.6\\,\\mathrm m</span><p>The second speed is <i>33.0/22.0=1.50</i> times larger, so the distance ratio is <i>1.50<sup>2</sup>=2.25</i>:</p><span class=\"fl-display\">d_2=2.25(35.6\\,\\mathrm m)=80.1\\,\\mathrm m</span><p><b>Interpretation.</b> A <i>50%</i> speed increase more than doubles idealized braking distance.</p><p><b>Reasonableness check.</b> Direct substitution gives the same <i>80.1 m</i>, and both distances are positive. If the resisting force doubled, each distance would halve.</p>",
    "heading": "Worked Example 12 - Constant-force stopping",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Cart A has mass <i>2.00 kg</i> and velocity <i>+3.00 m s<sup>−1</sup></i>. Cart B has mass <i>1.00 kg</i> and velocity <i>-6.00 m s<sup>−1</sup></i>. Find total momentum and total kinetic energy.</p><p><b>Assumptions.</b> Motion is nonrelativistic in a fixed laboratory frame.</p><p><b>Calculation.</b> Total momentum is</p><span class=\"fl-display\">p_{\\mathrm{tot}}=\\big[(2.00)(+3.00)+(1.00)(-6.00)\\big]\\,\\mathrm{kg\\,m/s}=0</span><p>Total kinetic energy is</p><span class=\"fl-display\">K_{\\mathrm{tot}}=\\left[\\frac12(2.00)(3.00)^2+\\frac12(1.00)(6.00)^2\\right]\\,\\mathrm J=27.0\\,\\mathrm J</span><p><b>Interpretation.</b> Opposite momenta cancel because momentum is directional. Kinetic energies add because each is nonnegative in this nonrelativistic expression.</p><p><b>Reasonableness check.</b> Cart B has half the mass but four times <i>v<sup>2</sup></i>, so it has twice cart A's kinetic energy, exactly as calculated.</p>",
    "heading": "Worked Example 13 - Momentum and energy tell different stories",
    "kind": "example"
   },
   {
    "body": "<p>A bicycle's speed triples while its mass is unchanged. By what factors do momentum and kinetic energy change?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>With fixed mass and nonrelativistic speeds, momentum is proportional to speed and kinetic energy to speed squared. Write the new quantities as ratios to cancel the mass.</p><span class=\"fl-display\">\\frac{p'}p=\\frac{3v}v=3,\\qquad\\frac{K'}K=\\frac{(3v)^2}{v^2}=9.</span><p>Equivalently, <span class=\"fl-inline\">K=p^2/(2m)</span> gives a ninefold energy change when momentum magnitude triples.</p>"
   },
   {
    "body": "<p>At the bottom of a real pendulum swing, the measured speed is lower than <i>√(2gh)</i>. Has energy conservation failed?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The ideal expression omitted air motion, pivot warming, bob deformation, sound, and possibly support motion. Enlarging the system and measuring these channels restores the ledger within experimental uncertainty.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Other forms of energy",
  "page": 25,
  "groups": [
   {
    "body": "<p>An ideal spring obeys Hooke's law within its linear range:</p><span class=\"fl-display\">F_s=-kx</span><p>where <i>x</i> is displacement from equilibrium and <i>k</i> is the spring constant. The force needed to stretch it slowly has magnitude <i>kx</i>, which grows from zero to <i>kx</i>. The energy stored is the area beneath the force-displacement graph:</p><span class=\"fl-display\">U_s=\\int_0^x kx'\\,dx'=\\frac12kx^2</span><p>The factor <i>1/2</i> appears because the force is not constant; its average during a slow stretch from zero to <i>x</i> is <i>kx/2</i>. Both compression and extension store positive energy because <i>x<sup>2</sup>≥0</i>. The spring force points toward equilibrium, corresponding to</p><span class=\"fl-display\">F_s=-\\frac{dU_s}{dx}</span><p>In an ideal horizontal mass-spring system,</p><span class=\"fl-display\">\\frac12mv^2+\\frac12 kx^2=\\text{constant}</span><p>At maximum displacement, speed is zero and all mechanical energy is elastic. At equilibrium, elastic energy is zero relative to that choice and speed is greatest. A real oscillator's visible amplitude decreases as mechanical energy enters internal modes and the surroundings.</p>",
    "heading": "Elastic storage",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A horizontal ideal spring with <i>k=320 N m<sup>−1</sup></i> is compressed <i>0.150 m</i> against a <i>0.800 kg</i> cart. The cart is released on a frictionless track. Find its speed when the spring reaches equilibrium.</p><p><b>Assumptions.</b> The spring is massless and linear, the cart does not rotate, and no energy crosses the cart-spring system boundary.</p><p><b>Calculation.</b> Initially,</p><span class=\"fl-display\">U_{s,i}=\\frac12(320)(0.150)^2\\,\\mathrm J=3.60\\,\\mathrm J</span><p>At equilibrium <i>U<sub>s,f</sub>=0</i>, so</p><span class=\"fl-display\">\\frac12mv^2=3.60\\,\\mathrm J</span><p>Therefore,</p><span class=\"fl-display\">v=\\sqrt{\\frac{2(3.60)}{0.800}}\\,\\mathrm{m/s}=3.00\\,\\mathrm{m/s}</span><p><b>Interpretation.</b> Elastic configuration energy becomes organized translational motion.</p><p><b>Reasonableness check.</b> Substitution gives <i>K=½(0.800)(3.00)<sup>2</sup>=3.60 J</i>. If compression doubled, the energy would quadruple and the speed would double.</p>",
    "heading": "Worked Example 14 - Spring launch",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A <i>0.500 kg</i> block is launched by a <i>200 N m<sup>−1</sup></i> spring compressed <i>0.120 m</i>. At the equilibrium point its measured speed is <i>2.10 m s<sup>−1</sup></i>. How much mechanical energy entered internal energy and sound?</p><p><b>Assumptions.</b> The track is horizontal. Spring energy at equilibrium is zero. The block's rotation is absent.</p><p><b>Calculation.</b> Initial elastic energy is</p><span class=\"fl-display\">U_{s,i}=\\frac12(200)(0.120)^2\\,\\mathrm J=1.44\\,\\mathrm J</span><p>Measured kinetic energy is</p><span class=\"fl-display\">K_f=\\frac12(0.500)(2.10)^2\\,\\mathrm J=1.1025\\,\\mathrm J\\approx1.10\\,\\mathrm J</span><p>The other-channel increase is</p><span class=\"fl-display\">\\Delta E_{\\mathrm{other}}=(1.440-1.1025)\\,\\mathrm J=0.3375\\,\\mathrm J\\approx0.338\\,\\mathrm J</span><p><b>Interpretation.</b> About <i>23.4%</i> of the initial elastic energy is not in the measured translation at that instant; friction, vibration, sound, and spring internal motion are candidates.</p><p><b>Reasonableness check.</b> The inferred amount is positive and below <i>1.44 J</i>. The ideal speed would be <i>√(2(1.44)/0.500)=2.40 m s<sup>−1</sup></i>, so a measured <i>2.10 m s<sup>−1</sup></i> is consistent with dissipation.</p>",
    "heading": "Worked Example 15 - Dissipative spring motion",
    "kind": "example"
   },
   {
    "body": "<p>When visible motion decays, its energy has not vanished. Surfaces deform microscopically; atoms and molecules acquire disordered motion; internal vibrations, rotations, and interaction energies change. These microscopic contributions belong to <b>internal energy</b>. Temperature can provide evidence of a change, though internal energy is not simply \"temperature times something\" in every material or phase.</p><p>Modern thermodynamic language distinguishes storage from transfer:</p><ul><li><b>Internal energy</b> is a state property of the system.</li><li><b>Heating</b> is energy transfer driven by a temperature difference.</li><li><b>Work</b> is energy transfer by other organized boundary interactions, such as a force acting through displacement or electrical work.</li></ul><p>After a transfer is complete, energy is not tagged forever as \"heat.\" It has joined the system's internal account. This distinction prevents errors such as adding \"heat energy stored\" and internal energy as two independent terms for the same contribution.</p><p>For a simple warming estimate with approximately constant specific heat <i>c<sub>s</sub></i>,</p><span class=\"fl-display\">\\Delta E_{\\mathrm{int}}=mc_s\\Delta T</span><p>This is a material model, not the definition of internal energy. It may fail across phase changes, chemical reactions, or wide temperature ranges.</p>",
    "heading": "Internal energy and heating",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A metal brake component of mass <i>2.80 kg</i> absorbs <i>18.0 kJ</i> of a vehicle's mechanical energy. Its average specific heat over the range is <i>460 J kg<sup>−1</sup> K<sup>−1</sup></i>. Estimate its temperature rise if no energy leaves during braking.</p><p><b>Assumptions.</b> Temperature is uniform within the component, specific heat is constant, no phase change occurs, and the short event is approximately adiabatic.</p><p><b>Calculation.</b> From <i>Δ E<sub>int</sub>=mc<sub>s</sub>Δ T</i>,</p><span class=\"fl-display\">\\Delta T=\\frac{18.0\\times10^3}{(2.80)(460)}\\,\\mathrm K\\approx14.0\\,\\mathrm K</span><p><b>Interpretation.</b> Organized vehicle motion has entered microscopic storage in the brake. A kelvin temperature difference has the same numerical size as a degree Celsius difference.</p><p><b>Reasonableness check.</b> The component's heat capacity is about <i>1.29 kJ K<sup>−1</sup></i>, so <i>18 kJ</i> should raise it by about <i>14 K</i>.</p>",
    "heading": "Worked Example 16 - Frictional warming estimate",
    "kind": "example"
   },
   {
    "body": "<p>Energy carried by electromagnetic fields and moving charges enters electrical ledgers. A battery can transfer energy electrically to a motor; the motor can raise a mass, stir a fluid, emit sound, and warm. Light and other electromagnetic waves carry radiant energy across boundaries. Chemical reactions alter electronic arrangements and interactions; the energy difference may emerge as radiation, work, or increased internal energy.</p><p>Nuclear reactions involve changes in nuclear binding and particle content. Relativity unifies mass and energy: a system with invariant mass <i>M</i> has, in its center-of-momentum frame, total energy</p><span class=\"fl-display\">E_0=Mc^2</span><p>If a reacting subsystem transfers a net energy <i>E</i> to its surroundings and ends with no other uncounted energy change, its invariant mass decreases by <i>E/c<sup>2</sup></i>. Equivalently, in a reaction analyzed in the center-of-momentum frame, the difference between the initial and final rest-energy totals appears as product kinetic energy, radiation, or both. The exact bookkeeping must include recoil and every emitted particle. Chemical reactions also involve mass differences, but the fractional changes are ordinarily tiny. It is misleading to say matter is a separate substance that simply \"turns into\" an unrelated energy substance. Mass is a property of a system, and total energy-momentum accounting remains unified.</p><p>Modern nuclear physics identifies the strong interaction, described fundamentally by quantum chromodynamics, together with electromagnetic and weak effects as central to nuclear structure and reactions. Calculating the behavior of a many-nucleon nucleus from the underlying theory remains difficult, so effective models are indispensable. This updates the lecture's historical description of nuclear energy as a separate category whose fundamental laws were then less settled.</p><p>Quantum processes can exchange energy in packets. For electromagnetic radiation, a photon has energy <span class=\"fl-inline\">E_\\gamma=h\\nu</span>. This does not turn energy conservation into a count of identical universal blocks: photon frequencies, and therefore photon energies, can vary, and other systems have their own allowed energy differences. Quantization constrains particular systems and processes; the conserved total is still the sum of all contributions, not a count in one fixed energy denomination.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-04T-29-23.webp\" alt=\"gravitational · storage term · kinetic · storage term · elastic · storage term · internal · storage term · other terms · chemical, electrical/radiant, nuclear, rest · Names organize the ledger; transfers and conversions keep the total consistent\"></button><figcaption>Chemical, electrical, radiant, kinetic, potential, internal, nuclear, and rest accounts connect through conversion arrows.</figcaption></figure>",
    "heading": "Electrical, radiant, chemical, nuclear, and rest energy",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A lamp draws <i>9.00 W</i> for <i>6.00 min</i>. Measurements indicate that <i>18.0%</i> of the input crosses the room boundary as visible radiation during that interval. Find the input energy, visible radiant energy, and other energy.</p><p><b>Assumptions.</b> Power and fraction are constant; \"other\" includes nonvisible radiation and internal-energy transfers.</p><p><b>Calculation.</b> The time is <i>360 s</i>, so</p><span class=\"fl-display\">E_{\\mathrm{in}}=(9.00\\,\\mathrm{J\\,s^{-1}})(360\\,\\mathrm s)=3.24\\,\\mathrm{kJ}</span><p>Visible radiant energy is</p><span class=\"fl-display\">E_{\\mathrm{vis}}=0.180(3.24\\,\\mathrm{kJ})\\approx0.583\\,\\mathrm{kJ}</span><p>The remainder is</p><span class=\"fl-display\">E_{\\mathrm{other}}\\approx(3.24-0.583)\\,\\mathrm{kJ}\\approx2.66\\,\\mathrm{kJ}</span><p><b>Interpretation.</b> Low visible-light efficiency does not indicate destroyed energy; most input appears in other wavelengths and internal-energy increases.</p><p><b>Reasonableness check.</b> <i>18%</i> is less than one fifth, so a visible amount slightly below <i>0.648 kJ</i> is appropriate. The two outputs sum to the input within rounding.</p>",
    "heading": "Worked Example 17 - Electrical input and radiant output",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A reaction releases <i>4.50×10<sup>12</sup> J</i> to the surroundings. What decrease in the reacting system's rest mass corresponds to this energy? Use <i>c=2.99792458×10<sup>8</sup> m s<sup>−1</sup></i>.</p><p><b>Assumptions.</b> The quoted energy includes all released forms, and initial and final systems are compared in their center-of-momentum frames.</p><p><b>Calculation.</b> From <i>E=Δ m c<sup>2</sup></i>,</p><span class=\"fl-display\">\\Delta m=\\frac E{c^2}=\\frac{4.50\\times10^{12}}{(2.99792458\\times10^8)^2}\\,\\mathrm{kg}\\approx5.01\\times10^{-5}\\,\\mathrm{kg}</span><p>Thus</p><span class=\"fl-display\">\\Delta m=50.1\\,\\mathrm{mg}</span><p><b>Interpretation.</b> A very small mass difference corresponds to an enormous everyday-scale energy because <i>c<sup>2</sup></i> is large.</p><p><b>Reasonableness check.</b> Since <i>c<sup>2</sup>≈9.0×10<sup>16</sup> m<sup>2</sup> s<sup>−2</sup></i>, dividing <i>4.5×10<sup>12</sup></i> by it gives about <i>5×10<sup>−5</sup> kg</i>, matching the result.</p>",
    "heading": "Worked Example 18 - A small rest-mass change",
    "kind": "example"
   },
   {
    "body": "<p>The labels in an energy-flow diagram depend on the level of description. Consider a hydroelectric station. Solar radiation drives atmospheric and oceanic circulation; water gains gravitational energy; descending water develops kinetic energy; the turbine and generator transform organized motion into electrical transfer; transmission lines and appliances produce radiant output, mechanical work, and internal energy. At no point is energy a colored material passing unchanged through pipes. Each stage has a model-specific way to calculate its contribution.</p><p>The same system may require several terms simultaneously. A rolling cylinder descending a ramp has translational kinetic energy, rotational kinetic energy, gravitational energy, and perhaps internal-energy growth. If a prediction based only on <i>mgh=½mv<sup>2</sup></i> overestimates its speed, rotational storage is not a violation but a missing account.</p>",
    "heading": "One law, many conversion pathways",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A <i>1.50 kg</i> cart descends <i>0.800 m</i> from rest. Its measured translational speed at the bottom is <i>3.40 m s<sup>−1</sup></i>. Assuming negligible energy leaves the cart-track-Earth system, find the energy not represented by translational motion.</p><p><b>Assumptions.</b> Gravitational <i>g</i> is constant. The residual may include wheel rotation, internal energy, track vibration, and sound.</p><p><b>Calculation.</b> The gravitational decrease is</p><span class=\"fl-display\">mgh=(1.50)(9.81)(0.800)\\,\\mathrm J=11.772\\,\\mathrm J\\approx11.8\\,\\mathrm J</span><p>Translational kinetic energy is</p><span class=\"fl-display\">K_{\\mathrm{trans}}=\\frac12(1.50)(3.40)^2\\,\\mathrm J=8.670\\,\\mathrm J</span><p>Thus the residual account is</p><span class=\"fl-display\">E_{\\mathrm{res}}=(11.772-8.670)\\,\\mathrm J=3.102\\,\\mathrm J\\approx3.10\\,\\mathrm J</span><p><b>Interpretation.</b> Without wheel-inertia data, the residual should not automatically be called frictional heating. Rotation is a likely organized storage channel.</p><p><b>Reasonableness check.</b> The ideal point-mass speed would be <i>√(2gh)=3.96 m s<sup>−1</sup></i>, larger than the observed value. The residual is positive and below the initial energy.</p>",
    "heading": "Worked Example 19 - Diagnosing rolling energy",
    "kind": "example"
   },
   {
    "body": "<p>Energy conservation belongs to a family of powerful constraints. <b>Linear momentum</b> is conserved for an isolated system and is associated with uniformity under spatial translation: repeating an isolated experiment at another location does not change the fundamental rules. <b>Angular momentum</b> is conserved when there is no external torque and is connected with uniformity under rotation. <b>Electric charge</b> is conserved: reactions may create or annihilate positive and negative charged particles in balanced combinations, but the net electric charge of an isolated system remains fixed.</p><p>The link between energy and time is especially deep. If the fundamental description has no explicit dependence on an absolute start time-performing the same isolated experiment tomorrow rather than today does not alter its laws-then time-translation symmetry corresponds to a conserved energy. In classical mechanics this relationship is formalized by Noether's theorem; quantum theory expresses it through time evolution and the Hamiltonian. At this stage, the crucial idea is not to attempt the full proof but to recognize that conservation is related to regularity of the laws in time, not to a warehouse of energy pellets.</p><p>This symmetry statement needs careful wording. A system driven by an externally changing schedule may not have a conserved mechanical energy because the chosen system's mathematical description depends explicitly on time. When the driving apparatus and its energy source are included in a larger closed system, total energy accounting remains possible. Likewise, cosmic settings require the framework of general relativity, where defining a single global conserved energy can be subtle if spacetime lacks the required time-translation symmetry. These refinements do not diminish the enormous empirical success of local energy-momentum conservation.</p>",
    "heading": "Other conservation laws and symmetry",
    "major": true
   },
   {
    "body": "<p>The original lecture contrasts the subtle symmetry-linked laws with quantities that appeared more like signed particle counts. Electric charge remains an exact conservation law in established particle physics. The historical treatment also described baryon number and lepton number as exact counts, assigning antiparticles negative values.</p><p>Modern evidence requires qualifications:</p><ul><li><b>Lepton flavor is not individually conserved during propagation.</b> Neutrino oscillations show that electron-, muon-, and tau-flavor states mix. A neutrino created with one flavor can later be detected with another.</li><li><b>Total lepton number is not established as an inviolable law in every possible process.</b> Experiments continue searching for lepton-number violation, including neutrinoless double-beta decay.</li><li><b>Baryon number is extraordinarily well conserved in observed ordinary processes, but searches for violation</b> <b>continue.</b> Proton-decay and neutron-antineutron searches test ideas beyond the Standard Model.</li><li>Some combinations, rather than each historical count separately, have special roles in modern field theory. The detailed theory lies beyond this chapter.</li></ul><p>The correct learning lesson is methodological. A conservation rule can be exact within all observations available at one time yet remain subject to sharper experiments. Historical statements should be understood in their setting, then updated rather than silently repeated as timeless conclusions.</p>",
    "heading": "Historical particle-counting laws and modern status",
    "major": true
   },
   {
    "body": "<p>If energy is conserved, why do fuels run out, machines stop, and societies need energy supplies? Conservation controls quantity, not usefulness. A swinging pendulum's organized mechanical energy spreads into microscopic agitation of air, pivot, and support. The total remains, but collecting that dispersed energy and reconstructing the original coherent swing cannot occur without other changes.</p><p>The concept of <b>entropy</b> quantifies aspects of this irreversibility. A complete treatment belongs to thermodynamics. For now, distinguish two claims:</p><ul><li>The total energy ledger balances.</li><li>The fraction capable of producing a desired organized change under specified environmental conditions can decrease.</li></ul><p>A warm ocean contains enormous internal energy, but extracting work from a single body at uniform temperature is not equivalent to draining a mechanical battery. Useful work from heat engines requires temperature differences, and the second law limits conversion. Efficiency less than one is sometimes caused by avoidable engineering losses, but even an ideal heat engine faces thermodynamic restrictions that a simple reversible lifting machine does not describe.</p>",
    "heading": "Conserved energy versus available energy",
    "major": true
   },
   {
    "body": "<p>The chapter's historical closing survey distinguishes conservation from the practical search for concentrated resources. Solar radiation drives winds, the water cycle, and photosynthesis; stored gravitational energy of elevated water and much of the chemical energy in fossil fuels therefore trace to earlier solar transfers. Fission accesses nuclear binding-energy differences in heavy nuclei. Fusion accesses binding-energy differences among light nuclei, commonly discussed using hydrogen isotopes. These pathways do not create energy: each begins with a lower-availability resource or a configuration capable of changing and ends with energy distributed among output accounts.</p><p>Present technology should not be summarized by mid-twentieth-century forecasts. Controlled fusion has advanced far beyond the historical setting, yet a scientific demonstration, a facility that produces net electricity, and an economically deployable power system are different milestones. Likewise, modern energy demand and generation are not well represented by a single old national number. The enduring physics is to specify the fuel and apparatus as a system, include rest-mass and binding-energy changes where relevant, count all inputs used to operate the facility, and distinguish total released energy from useful delivered power.</p>",
    "heading": "Energy resources in the ledger",
    "major": true
   },
   {
    "body": "<p>A brake converts a car's kinetic energy into warmer brakes and road. Is the process reversible merely because total energy is conserved?</p>",
    "heading": "Concept Check 7",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Conservation alone does not guarantee reversibility. The dispersed internal energy will not spontaneously organize itself to restore the car's motion. Entropy and energy availability distinguish the forward dissipative process from its fantastically improbable reverse.</p>"
   },
   {
    "body": "<p>Does neutrino flavor change violate energy conservation?</p>",
    "heading": "Concept Check 8",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Flavor mixing concerns a historical particle-count classification, not the total energy ledger. Energy and momentum remain conserved in production, propagation, and detection when the complete quantum process is treated consistently.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 33,
  "groups": [
   {
    "heading": "Experimental investigation: auditing a cart-spring system",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>How closely does measured spring energy account for translational, rotational, gravitational, and dissipative changes of a cart released on a track?</p>",
    "heading": "Question",
    "major": true
   },
   {
    "body": "<p>Use a dynamics cart, track with adjustable height, spring or elastic launcher, motion sensor or two photogates, balance, ruler or caliper, angle or height gauge, force sensor, temperature probe if available, and data-acquisition software. Wear eye protection, secure the track, and keep the cart's path clear.</p>",
    "heading": "Apparatus",
    "major": true
   },
   {
    "body": "<ul><li>Measure cart mass <i>m</i> with a balance and record its resolution and repeatability.</li><li>Calibrate position by comparing the motion sensor with a ruler over several points.</li><li>Check the time base or photogate spacing using a known distance.</li><li>Determine the spring constant from multiple pairs of force and compression. Fit <i>F=kx+b</i>; do not force the intercept to zero before checking preload.</li><li>Test the track height difference <i>h</i> at several locations. Record uncertainty from both ruler resolution and alignment.</li><li>If wheels matter, estimate their rotational inertia or plan to leave rotation as a separately interpreted residual.</li></ul>",
    "heading": "Calibration",
    "major": true
   },
   {
    "body": "<p>Compress the spring by measured distance <i>x</i>, release the cart without an extra push, and determine speed at a defined point. Repeat at least five times for each of several compressions. Then incline the track slightly and repeat so that gravitational energy also changes. Record whether the cart stays attached to the spring and whether vibration, wheel slip, or collision occurs. A separate coast-down run can estimate rolling resistance.</p><p>For each trial, construct a complete modeled mechanical ledger,</p><span class=\"fl-display\">E_i=\\frac12kx_i^2+mgh_i+\\frac12mv_i^2+K_{\\mathrm{rot},i}</span><span class=\"fl-display\">E_f=\\frac12kx_f^2+mgh_f+\\frac12mv_f^2+K_{\\mathrm{rot},f}</span><p>For release from rest, <i>v<sub>i</sub>=0</i> and <i>K<sub>rot,i</sub>=0</i>. Keep those terms when analyzing a run with a moving initial cart.</p><p>Define a signed residual</p><span class=\"fl-display\">R=E_i-E_f</span><p>A positive residual may represent increased internal energy, sound leaving the region, unmodeled rotation, or systematic bias. A negative residual is not \"negative friction\"; it more likely indicates an external push, a spring preload, a timing bias, a height sign error, or underestimated initial storage.</p>",
    "heading": "Procedure",
    "major": true
   },
   {
    "body": "<p>For <i>U<sub>s</sub>=½kx<sup>2</sup></i>, a useful small-uncertainty estimate is</p><span class=\"fl-display\">\\frac{\\sigma_{U_s}}{U_s}\\approx\\sqrt{\\left(\\frac{\\sigma_k}{k}\\right)^2+\\left(2\\frac{\\sigma_x}{x}\\right)^2}</span><p>For <i>K=½mv<sup>2</sup></i>,</p><span class=\"fl-display\">\\frac{\\sigma_K}K\\approx\\sqrt{\\left(\\frac{\\sigma_m}{m}\\right)^2+\\left(2\\frac{\\sigma_v}{v}\\right)^2}</span><p>The factor of two shows why speed or compression uncertainty often dominates. Random uncertainty can be reduced by repetition; calibration bias cannot. Compare <i>R</i> with its combined uncertainty. A residual statistically compatible with zero supports the model within sensitivity; it does not prove that every omitted channel is individually zero. A residual consistently larger than uncertainty calls for model revision.</p>",
    "heading": "Uncertainty",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A calibrated spring has <i>k=145±3 N m<sup>−1</sup></i> and compression <i>x=0.100±0.001 m</i>. It launches a <i>0.600±0.002 kg</i> cart to <i>v=1.43±0.02 m s<sup>−1</sup></i> on a level track. Ignore wheel rotation provisionally. Find the energy residual and decide whether it is clearly nonzero.</p><p><b>Assumptions.</b> Quoted uncertainties are independent standard uncertainties. Spring energy at the speed measurement point is zero.</p><p><b>Calculation.</b> Initial spring energy is</p><span class=\"fl-display\">U_s=\\frac12(145)(0.100)^2\\,\\mathrm J=0.725\\,\\mathrm J</span><p>Its relative uncertainty is approximately</p><span class=\"fl-display\">\\frac{\\sigma_{U_s}}{U_s}=\\sqrt{(3/145)^2+[2(0.001/0.100)]^2}\\approx0.0288</span><p>so <span class=\"fl-inline\">\\sigma_{U_s}=0.0209\\,\\mathrm J</span>.</p><p>The translational kinetic energy is</p><span class=\"fl-display\">K=\\frac12(0.600)(1.43)^2\\,\\mathrm J\\approx0.613\\,\\mathrm J</span><p>Its relative uncertainty is</p><span class=\"fl-display\">\\frac{\\sigma_K}K=\\sqrt{(0.002/0.600)^2+[2(0.02/1.43)]^2}\\approx0.0282</span><p>so <i>σ<sub>K</sub>=0.0173 J</i>.</p><p>The residual is</p><span class=\"fl-display\">R=(0.725-0.613)\\,\\mathrm J=0.112\\,\\mathrm J</span><p>Combining independent uncertainties gives</p><span class=\"fl-display\">\\sigma_R=\\sqrt{(0.0209)^2+(0.0173)^2}\\,\\mathrm J\\approx0.0271\\,\\mathrm J</span><p>Thus <i>R=0.112±0.027 J</i>, about four standard uncertainties above zero.</p><p><b>Interpretation.</b> The simple translational model is inadequate at the experiment's sensitivity. Wheel rotation and dissipation should be measured before calling the entire residual frictional heating.</p><p><b>Reasonableness check.</b> The measured translation accounts for <i>0.613/0.725≈85%</i> of initial storage. A roughly <i>15%</i> residual is believable for a small wheeled cart, and its uncertainty is much smaller than the discrepancy.</p>",
    "heading": "Worked Example 20 - Interpreting an experimental residual",
    "kind": "example"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 36,
  "groups": [
   {
    "body": "<p><b>Repair.</b> Energy is a numerical property calculated from a state plus a precisely defined transfer accounting. Fluid metaphors can help visualize flow, but no single mechanical substance lies behind every formula.</p>",
    "heading": "Misconception 1: Energy is a material fluid",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Mechanical energy <i>K+U</i> is only part of the full total. Friction commonly raises internal energy and launches sound or deformation. State the system and add the missing channels.</p>",
    "heading": "Misconception 2: If mechanical energy decreases, energy was destroyed",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Potential energy represents configuration of interacting components. \"The object has <i>mgh</i>\" is convenient shorthand for the near-Earth object-Earth interaction.</p>",
    "heading": "Misconception 3: Potential energy belongs entirely to one object",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The zero is chosen by convention. Negative values are permitted; measurable predictions depend on differences.</p>",
    "heading": "Misconception 4: A negative potential energy is unphysical",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Force is a vector measured in newtons; energy is a scalar measured in joules. A force transfers energy only through displacement with the appropriate directional factor.</p>",
    "heading": "Misconception 5: Energy equals force",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> An ideal machine trades force for distance. Real machines require extra input because of dissipation. Mechanical advantage and efficiency are different quantities.</p>",
    "heading": "Misconception 6: A machine with high mechanical advantage saves energy",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> For constant force, <i>W=Fdcosθ</i>. Only the component along displacement contributes. For varying forces, integrate along the path.</p>",
    "heading": "Misconception 7: Work always equals force times path length",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Both <i>mgh</i> and <i>½mv<sup>2</sup></i> scale with mass, so mass cancels when no other terms matter. Heavier objects have more energy, but also more inertia.</p>",
    "heading": "Misconception 8: Heavier objects released from the same height have a greater ideal final speed",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Opposite vector momenta can cancel. Kinetic energy is scalar and proportional to <i>v<sup>2</sup></i>, so the contributions add.</p>",
    "heading": "Misconception 9: Opposite motions cancel kinetic energy",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Heating is transfer caused by temperature difference. Internal energy is stored. After transfer, speak of an internal-energy change.</p>",
    "heading": "Misconception 10: Heat is energy stored in a hot object",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Efficiency counts a selected useful output divided by input. Other outputs still carry energy. A complete ledger remains balanced.</p>",
    "heading": "Misconception 11: Efficiency below 100% means conservation failed",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Energy conservation is necessary but not sufficient for reversibility. Entropy constrains spontaneous direction and useful-energy availability.</p>",
    "heading": "Misconception 12: Conservation means every process can run backward",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> <i>mgh</i> assumes nearly constant <i>g</i>; the familiar kinetic formula assumes <i>v&lt;&lt; c</i>. The approximations have domains even though exact total conservation persists.</p>",
    "heading": "Misconception 13: mgh and ½mv2 are exact in every regime",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Electric charge is strongly established as exact, but neutrino mixing invalidates separate lepton-flavor conservation in propagation, and experiments continue testing total lepton and baryon number.</p>",
    "heading": "Misconception 14: Every particle count named historically is known to be exact",
    "kind": "alert"
   },
   {
    "body": "<ul><li>Energy conservation states that a correctly calculated total obeys a balance through natural changes. Energy is an abstract invariant, not a visible mechanism.</li><li>Conservation claims require a defined system boundary. Apparent losses often reveal hidden storage; apparent gains often reveal uncounted inputs.</li><li>Stored energy and transfer are distinct. Work, heating, radiation, and matter can move energy across boundaries.</li><li>The names gravitational, kinetic, internal, elastic, electrical, chemical, radiant, nuclear, and rest energy identify useful calculations at different descriptive levels.</li><li>The joule is <i>N m</i> or <i>kg m<sup>2</sup> s<sup>−2</sup></i>. Power is energy per time and is measured in watts.</li><li>Excluding perpetual cyclic output implies that no real lifting machine can outperform a reversible one, and all reversible machines performing the same exchange have equal ideal output.</li><li>An ideal weight-lifting exchange satisfies <i>W<sub>d</sub> d<sub>d</sub>=W<sub>L</sub> d<sub>L</sub></i>. Force multiplication requires increased input travel.</li><li>Near Earth, <i>U<sub>g</sub>=mgh</i> and <i>Δ U<sub>g</sub>=mgΔ h</i>. The zero level is arbitrary, and the approximation fails across very large height changes.</li><li>Energy and virtual work solve inclined-plane, screw-jack, and lever balances without tracking detailed internal forces.</li><li>Real machines have <i>η&lt;1</i> because some input enters other channels, not because energy disappears.</li><li>Nonrelativistic translational kinetic energy is <i>K=½mv<sup>2</sup></i>. It is scalar, frame-dependent, and independent of the mechanism producing the speed.</li><li>Height-speed conversion and constant-force stopping both reveal the importance of <i>v<sup>2</sup></i>.</li><li>Momentum is a directional vector <i>m</i><b><i>v</i></b>; kinetic energy is a scalar. They answer different conservation questions.</li><li>A linear spring stores <i>U<sub>s</sub>=½kx<sup>2</sup></i> and can exchange that storage reversibly with kinetic energy in the ideal limit.</li><li>Dissipation transfers organized mechanical energy into microscopic internal accounts and the surroundings.</li><li>Rest energy <i>Mc<sup>2</sup></i> and nuclear, chemical, electrical, and radiant accounts belong to one consistent total, provided the chosen terms do not double-count the same storage.</li><li>Energy conservation is linked with time-translation symmetry; momentum and angular momentum have analogous spatial symmetry links.</li><li>Historical baryon and lepton counting statements require modern qualification because neutrinos mix and violation searches continue.</li><li>Conserved total energy and useful available energy are different concepts. Irreversibility and entropy govern the latter.</li><li>Experiments test a model by comparing residuals with uncertainty. A mismatch is a clue to inspect assumptions, calibration, and missing channels.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\Delta E_{\\mathrm{system}}=E_{\\mathrm{in}}-E_{\\mathrm{out}}</span><span class=\"fl-display\">W=Fd\\cos\\theta</span><span class=\"fl-display\">P=\\frac{\\Delta E}{\\Delta t},\\qquad1\\,\\mathrm W=1\\,\\mathrm{J\\,s^{-1}}</span><span class=\"fl-display\">1\\,\\mathrm J=1\\,\\mathrm{N\\,m}=1\\,\\mathrm{kg\\,m^2\\,s^{-2}}</span>",
    "heading": "General accounting",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">U_g=mgh,\\qquad\\Delta U_g=mg\\Delta h</span><span class=\"fl-display\">U(r)=-\\frac{GMm}r</span><span class=\"fl-display\">W_dd_d=W_Ld_L</span><span class=\"fl-display\">F_{\\mathrm{incline}}=mg\\frac hL=mg\\sin\\theta</span><span class=\"fl-display\">\\mathrm{IMA}_{\\mathrm{screw}}=\\frac{2\\pi r}{p}</span><span class=\"fl-display\">FR=\\sum_i W_ir_i</span><span class=\"fl-display\">\\eta=\\frac{E_{\\mathrm{useful,out}}}{E_{\\mathrm{in}}}</span>",
    "heading": "Gravitational and machine relations",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">K=\\frac12mv^2=\\frac{Wv^2}{2g}</span><span class=\"fl-display\">W_{\\mathrm{net}}=\\Delta K</span><span class=\"fl-display\">v_f^2=v_i^2+2g(h_i-h_f)</span><span class=\"fl-display\">d_{\\mathrm{stop}}=\\frac{mv^2}{2F_r}</span><span class=\"fl-display\">U_s=\\frac12kx^2,\\qquad F_s=-kx</span>",
    "heading": "Kinetic and elastic energy",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\Delta E_{\\mathrm{int}}=mc_s\\Delta T</span><span class=\"fl-display\">E_0=Mc^2</span><span class=\"fl-display\">K_{\\mathrm{rel}}=(\\gamma-1)mc^2,\\qquad\\gamma=\\frac1{\\sqrt{1-v^2/c^2}}</span>",
    "heading": "Other useful relations",
    "major": true
   },
   {
    "body": "<p><b>Available energy:</b> The portion of energy that can produce a specified useful change under stated environmental conditions.</p><p><b>Boundary:</b> The conceptual surface separating a chosen system from its surroundings.</p><p><b>Chemical energy:</b> A ledger term for energy differences among chemical configurations, largely electromagnetic in origin.</p><p><b>Closed system:</b> A system with fixed matter content that may still exchange energy.</p><p><b>Conservation law:</b> A rule stating that a defined quantity remains constant for an isolated system or changes only through specified boundary fluxes.</p><p><b>Dissipation:</b> Conversion of organized energy into dispersed microscopic modes, often reducing mechanical-energy availability.</p><p><b>Efficiency:</b> Useful output energy divided by input energy for a stated device and boundary.</p><p><b>Elastic potential energy:</b> Configuration energy stored by reversible deformation; <i>½kx<sup>2</sup></i> for an ideal linear spring.</p><p><b>Energy:</b> A scalar numerical property whose total obeys a conservation balance when all contributions and exchanges are included.</p><p><b>Energy residual:</b> Initial energy plus measured input minus final energy and measured output; a diagnostic for uncertainty or missing channels.</p><p><b>Heating:</b> Energy transfer caused by a temperature difference.</p><p><b>Ideal machine:</b> A model with no dissipative loss and no unintended storage change.</p><p><b>Internal energy:</b> Microscopic kinetic and interaction energy stored within a system.</p><p><b>Isolated system:</b> An ideal system exchanging neither matter nor energy with its surroundings.</p><p><b>Joule:</b> SI energy unit equal to one newton metre.</p><p><b>Kinetic energy:</b> Frame-dependent energy of nonrelativistic translational motion, <i>½mv<sup>2</sup></i>.</p><p><b>Mechanical advantage:</b> Load force divided by input force; it need not equal efficiency.</p><p><b>Mechanical energy:</b> The selected sum of macroscopic kinetic and potential-energy terms.</p><p><b>Open system:</b> A system that exchanges matter as well as energy with its surroundings.</p><p><b>Potential energy:</b> Energy associated with the configuration of interacting parts of a system.</p><p><b>Power:</b> Rate of energy transfer or conversion, measured in watts.</p><p><b>Radiant energy:</b> Energy carried by electromagnetic radiation.</p><p><b>Reference level:</b> The arbitrarily selected configuration at which a potential-energy value is assigned, often zero.</p><p><b>Rest energy:</b> Center-of-momentum-frame energy <i>Mc<sup>2</sup></i> associated with a system's invariant mass; it already includes the system's internal and binding contributions.</p><p><b>Reversible machine:</b> An ideal limiting device that can run backward through the same states with no net dissipative change.</p><p><b>System:</b> The object or collection selected for analysis.</p><p><b>Virtual displacement:</b> A small imagined displacement compatible with a system's constraints, used to test equilibrium.</p><p><b>Virtual work:</b> The first-order work associated with a virtual displacement; it sums to zero for ideal equilibrium.</p><p><b>Work:</b> Energy transfer associated with generalized force acting through generalized displacement.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
