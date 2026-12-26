Feynman.add('1-01', 'lessons', [
 {
  "id": "1",
  "title": "Physics as a connected, experimental map",
  "page": 6,
  "groups": [
   {
    "body": "<p>A finished map is easy to summarize; an unfinished map is not. Physics is an unfinished map of nature. Its best-tested principles fit together, but the frontier is still changing. Even established laws often require mathematical ideas that must be learned before the law can be used meaningfully. For these reasons, a physics course cannot simply display a short list of ultimate truths on page one and then declare the subject complete.</p><p>There is another obstacle: a physical law is rarely an isolated sentence. It includes definitions, mathematical relationships, experimental procedures, idealizations, and limits. Saying that gas pressure comes from collisions, for example, becomes scientifically useful only after one knows what pressure means, how it is measured, what assumptions describe the gas, and what observations would challenge the model.</p><p>A productive way to study is therefore spiral-like. Begin with a simple model, test what it explains, identify where it fails, and then replace or extend it. The earlier model may remain extremely useful within its domain.</p>",
    "heading": "Why physics cannot begin with a final list of laws",
    "major": true
   },
   {
    "body": "<p>A scientific model is a deliberately selective representation. It emphasizes features needed for prediction. Molecular diagrams often show atoms as colored balls linked by sticks. Real atoms do not possess those colors, and chemical bonds are not tiny rigid rods. The picture is still valuable because it records composition, connectivity, approximate geometry, and motion.</p><p>Ask four questions whenever you meet a model:</p><ul><li>What does it represent?</li><li>What does it omit?</li><li>Which observations does it predict?</li><li>Over what conditions and accuracy should it be trusted?</li></ul><p>This prevents two opposite errors: treating a useful model as literal in every detail, or rejecting it because it is not a complete copy of reality.</p>",
    "heading": "A model is not a miniature photograph"
   },
   {
    "body": "<p>Imagination is essential to science. Someone must propose the possible rule, design a representation, or notice a pattern worth testing. Mathematics develops the consequences of the proposal. But agreement with experiment is the decisive test. A beautiful theory that repeatedly disagrees with reliable observations must be revised or abandoned.</p><p>The labels \"theorist\" and \"experimentalist\" describe emphases, not sealed professions. A theorist must understand what experiments can actually distinguish. An experimentalist uses theory when choosing what to measure and when interpreting results. Many advances arise from people or teams moving between both roles.</p><p>Evidence does not make a theory unchangeable. Instead, repeated agreement across diverse tests increases confidence and defines a domain in which the model works. A new theory must normally account for the older theory's successful predictions as limiting cases, while also explaining observations the older theory could not.</p>",
    "heading": "Experiment is the final judge",
    "major": true
   },
   {
    "body": "<p>A <b>measurement error</b> is the difference between a reading and a reference value. It has a sign. For a ruler that shows <span class=\"fl-inline\">10.2\\,\\mathrm{cm}</span> on a <span class=\"fl-inline\">10.0\\,\\mathrm{cm}</span> reference, the observed error is <span class=\"fl-inline\">+0.2\\,\\mathrm{cm}</span>. A reproducible offset can be corrected. In an ordinary measurement the exact error is usually unknown.</p><p><b>Measurement uncertainty</b> describes the spread of values reasonably assigned to the quantity using the available information. Resolution, repeated readings and the precision of a calibration all contribute. A correction can itself have uncertainty. A transcription mistake should be fixed, and problems such as parallax, biased sampling or unintended heat leakage should be investigated.</p><p>Suppose a ruler marked every millimeter gives a length of <span class=\"fl-inline\">12.4\\,\\mathrm{cm}</span>. Writing <span class=\"fl-inline\">12.400000\\,\\mathrm{cm}</span> would suggest unsupported precision. If the method justifies a standard uncertainty of one millimeter, report</p><span class=\"fl-display\">L=(12.4\\pm0.1)\\,\\mathrm{cm}</span><p>Here <span class=\"fl-inline\">\\pm0.1\\,\\mathrm{cm}</span> expresses the stated standard uncertainty. It does not guarantee that the true length lies within those endpoints. How the two ends are located matters as well as the marks on the ruler.</p>",
    "heading": "Error versus uncertainty"
   },
   {
    "body": "<p>In ordinary mechanics, mass is often treated as constant. This approximation is extraordinarily accurate for baseballs, cars, and planets moving much more slowly than light. At speeds approaching the speed of light, relativistic relationships between energy, momentum, and velocity are required. The older rules are not useless; they occupy a well-defined low-speed limit.</p><p>The source lecture makes this concrete by noting that below roughly 100 miles per second the constant-mass approximation is accurate to about one part in a million. Its historical language describes mass as increasing with speed; modern introductory treatments usually keep invariant mass fixed and put the speed dependence into energy and momentum. Either convention leaves the main lesson unchanged: a tiny measured correction can require a deep change in the conceptual model.</p><p>This example illustrates a broad principle:</p><p>A numerical rule without its conditions and target accuracy is incomplete.</p><p>Write a model's validity information beside the model. For an ideal-gas treatment, note \"low density, weak intermolecular effects.\" For projectile motion with constant downward acceleration, note \"small altitude change, negligible air resistance if appropriate.\" For constant mass in basic mechanics, note \"speed much less than light speed.\"</p><p>Teaching introduces a genuine tradeoff. The simplest model is often easiest to learn and most useful for first calculations, yet a learner may later mistake it for an exact universal description. Starting with the most exact known framework can bury the main idea under unfamiliar mathematics. The solution is not to choose simplicity or accuracy once and for all. It is to use a hierarchy:</p><ul><li>State the simple model.</li><li>Mark its assumptions.</li><li>Test it in a case where it works.</li><li>Name a case where it needs refinement.</li><li>Upgrade it when the question demands greater reach or precision.</li></ul><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-01T-08-20.webp\" alt=\"speed / regime · predicted effect · broader model · simple approximation · useful range\"></button><figcaption>A simple approximation can be excellent in one regime and fail beyond it.</figcaption></figure>",
    "heading": "Laws as approximations with domains",
    "major": true
   },
   {
    "body": "<p>A model predicts a fall time of <span class=\"fl-inline\">2.00\\,\\mathrm s</span>. A measurement gives <span class=\"fl-inline\">(2.08\\pm0.12)\\,\\mathrm s</span>. Treat the quoted uncertainty as one standard uncertainty and assume the uncertainty in the prediction is negligible for this comparison.</p><p><b>Solution.</b> The interval one standard uncertainty to either side of the reading runs from <span class=\"fl-inline\">1.96</span> to <span class=\"fl-inline\">2.20\\,\\mathrm s</span>. A useful way to compare results of different precision is to divide the discrepancy by the quoted standard uncertainty <span class=\"fl-inline\">u</span>.</p><span class=\"fl-display\">\\frac{t_{\\rm measured}-t_{\\rm predicted}}{u}=\\frac{2.08-2.00}{0.12}\\simeq0.67</span><p>A difference smaller than one standard uncertainty gives little reason by itself to question the model. It also leaves room for other models that predict similar times.</p><p>Suppose repeated careful measurements instead give <span class=\"fl-inline\">(2.080\\pm0.005)\\,\\mathrm s</span>. Then the same difference gives</p><span class=\"fl-display\">\\frac{2.080-2.00}{0.005}=16.</span><p>Such a large discrepancy calls for a check of timing offsets, the uncertainty estimate and the model’s assumptions. Stating a probability for the discrepancy would also require a statistical model.</p>",
    "heading": "Worked example 1: Is a disagreement meaningful?",
    "kind": "example"
   },
   {
    "body": "<p>A formula agrees with ten experiments. Has it become an exceptionless fact?</p>",
    "heading": "Concept check 1",
    "kind": "check",
    "answer": "<p><b>Brief answer:</b> No. Agreement supports the formula over the tested conditions and precision. Further tests may broaden that domain or reveal a limit.</p>"
   },
   {
    "body": "<p>Why can a known approximation still be \"right\"?</p>",
    "heading": "Concept check 2",
    "kind": "check",
    "answer": "<p><b>Brief answer:</b> Because \"right\" in applied science often means accurate enough for the stated conditions and purpose. Newtonian mechanics remains excellent at ordinary speeds even though relativity has a wider domain.</p>"
   },
   {
    "body": "<p><b>Misconception: \"Approximate\" means careless.</b> A controlled approximation can be accurate to many decimal places. What matters is whether omitted effects are smaller than the required tolerance.</p><p><b>Misconception: Better instruments remove all uncertainty.</b> Better instruments can reduce uncertainty, but every real measurement has finite resolution and variation.</p><p><b>Misconception: Experimenters only collect facts while theorists only guess.</b> Both activities require creative choices and disciplined inference. Their methods continuously inform each other.</p>",
    "heading": "Common misconceptions"
   },
   {
    "heading": "Self-check · Find the sign of a correction",
    "kind": "check",
    "body": "<p>The timer reads <span class=\"fl-inline\">1.070\\,\\mathrm s</span> for a reference interval of <span class=\"fl-inline\">1.000\\,\\mathrm s</span>. Suppose its only bias is a constant additive offset. Correct the measured <span class=\"fl-inline\">2.080\\,\\mathrm s</span> fall time. If the independent standard uncertainties of the fall-time reading and the offset are <span class=\"fl-inline\">0.005</span> and <span class=\"fl-inline\">0.012\\,\\mathrm s</span>, how does the corrected result compare with <span class=\"fl-inline\">2.00\\,\\mathrm s</span>?</p>",
    "answer": "<p>The observed error on the reference is <span class=\"fl-inline\">+0.070\\,\\mathrm s</span>. Subtract that offset to obtain <span class=\"fl-inline\">2.010\\,\\mathrm s</span>. For independent contributions the variances add even when the readings are subtracted.</p><span class=\"fl-display\">u=\\sqrt{0.005^2+0.012^2}\\,\\mathrm s=0.013\\,\\mathrm s</span><p>The remaining difference is <span class=\"fl-inline\">0.010/0.013\\simeq0.77</span> standard uncertainties. Repeating the fall-time measurement alone cannot remove the shared uncertainty of the offset.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Matter is atomic",
  "page": 9,
  "groups": [
   {
    "body": "<p>An astonishing amount of everyday behavior follows from a compact microscopic picture:</p><ul><li>Matter consists of tiny atomic units.</li><li>These units are never classically motionless under ordinary conditions.</li><li>At moderate separation, their interactions can draw them together.</li><li>When their electron clouds are forced into severe overlap, the interaction is strongly resistant to further compression.</li></ul><p>The words \"attract\" and \"repel\" summarize the direction of the interaction, not invisible hooks or springs. The detailed modern explanation involves electric forces and quantum mechanics. At this stage, a separation-dependent interaction is the useful model.</p><p>Attraction helps matter cohere. Strong short-range resistance explains why ordinary objects do not pass through one another and why liquids are hard to compress. Continual motion is central to temperature, pressure, diffusion, phase changes, and reaction rates.</p>",
    "heading": "The high-value atomic model",
    "major": true
   },
   {
    "body": "<p>Atomic radii are roughly <i>1</i> to <i>2 Angstrom</i>, or around <i>10<sup>−10</sup> m</i>. A water molecule spans a few angstroms. Compare this with an apple about <i>0.1 m</i> across:</p><p>Successive magnification also clarifies why matter looks continuous. A small drop first appears smooth; optical magnification may reveal suspended organisms such as paramecia while the water itself still looks uniform. Only at roughly billion-fold molecular scale does the particle picture become an appropriate schematic. At that scale, drawings must enlarge the particles, omit almost all of them, flatten three dimensions, and ask the reader to imagine continual motion.</p><span class=\"fl-display\">\\frac{0.1\\,\\mathrm m}{10^{-10}\\,\\mathrm m}=10^9</span><p>An apple is therefore about a billion atomic lengths across. If an apple were enlarged by a factor near a billion, it would become planetary in scale. Under the same enlargement, an atom would become an object roughly comparable to its original apple-scale referent. This analogy is intentionally order-of-magnitude; atomic \"diameter\" is not one unique hard boundary.</p>",
    "heading": "How small is an atom?",
    "major": true
   },
   {
    "body": "<p>Take a layer of water <i>1.0 mm=10<sup>−3</sup> m</i> thick and use <i>3 × 10<sup>−10</sup> m</i> as a representative molecular spacing.</p><span class=\"fl-display\">\\text{Number of spacings}\\approx\\frac{10^{-3}}{3\\times10^{-10}}\\approx3.3\\times10^6</span><p>Even a millimetre contains millions of molecular layers. This enormous count explains why ordinary matter appears smooth and continuous even though it is particulate.</p>",
    "heading": "Worked example 2: Counting molecular spacings",
    "kind": "example"
   },
   {
    "body": "<p>A water molecule contains two hydrogen atoms and one oxygen atom, written <i>H<sub>2</sub>O</i>. Its equilibrium geometry is bent and planar rather than a straight row, while the whole molecule moves and rotates in three-dimensional space. The source chapter uses an H-O-H angle of about <i>105</i> degrees and an O-H center-to-center distance of <i>0.957</i> angstrom as examples of how quantitatively well a simple molecule is known. In liquid water, huge numbers of these molecules translate from place to place, rotate, and vibrate internally. The liquid has no permanent crystal lattice, yet neighboring molecules remain close because of intermolecular attraction.</p><p>Three kinds of motion are worth distinguishing:</p><ul><li><b>Translation:</b> movement of the molecule's center from one location to another.</li><li><b>Rotation:</b> change in the molecule's orientation.</li><li><b>Vibration:</b> periodic changes in atomic positions within the molecule.</li></ul><p>The division of energy among these modes depends on temperature and quantum rules. For an introductory particle picture, the central fact is that molecular motion is disordered, continual, and described statistically.</p>",
    "heading": "Water as a moving molecular assembly",
    "major": true
   },
   {
    "body": "<p>Imagine molecules separated by large empty distances. Attractions draw them toward one another. Once they approach typical liquid spacing, strong resistance to overlap prevents indefinite collapse. The result is a dense state whose molecules stay near one another but can continually exchange neighbors. That is why a liquid keeps nearly fixed volume but flows to match its container.</p><p>A solid has stronger positional order: each particle oscillates near a lattice site. A gas has separations large enough that molecules spend much of their time traveling almost freely between collisions. These are not three unrelated substances; they are different collective regimes of particles, motion, and interactions.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-01T-10-14.webp\" alt=\"Solid: ordered + vibrating Liquid: close + rearranging Gas: far apart + fast\"></button><figcaption>The same particle framework distinguishes solid, liquid, and gas.</figcaption></figure>",
    "heading": "From attraction and excluded volume to a liquid"
   },
   {
    "body": "<p>Heating a sample transfers energy into microscopic degrees of freedom. In a simple classical picture, a higher temperature corresponds to a larger average kinetic energy per particle. The word <b>average</b> matters. At one temperature, molecules possess a broad distribution of speeds. Some move slowly, some rapidly, and collisions continually redistribute energy.</p><p>Therefore:</p><ul><li>a single molecule does not possess the sample's temperature in the ordinary thermodynamic sense;</li><li>not all molecules move at the same speed;</li><li>temperature is not identical to total thermal energy, because the total also depends on how much matter is present and what energy modes are available.</li></ul><p>Heating liquid water increases molecular agitation. Average separation may increase slightly, producing thermal expansion. With enough energy, molecules can escape into the gas phase. Heating a gas generally raises typical molecular speeds and, in a rigid container, increases pressure.</p>",
    "heading": "Temperature and microscopic motion",
    "major": true
   },
   {
    "body": "<p>Gas molecules strike the walls of their container and rebound. Rebounding changes molecular momentum. By Newton's laws, the wall receives an equal and opposite momentum transfer. One collision produces a tiny impulse; an astronomical number of uncoordinated impacts produces a steady macroscopic force.</p><p>Pressure is force divided by area:</p><span class=\"fl-display\">P=\\frac FA</span><p>At low density and fixed temperature, pressure is approximately proportional to number density:</p><span class=\"fl-display\">P\\propto\\frac NV</span><p>This follows qualitatively because twice as many molecules in the same volume lead to about twice as many wall impacts per unit time. At fixed number density, raising temperature raises typical speed. Molecules then hit the walls more often and transfer more momentum per collision, so pressure rises.</p><p>The ideal-gas law collects these trends:</p><span class=\"fl-display\">PV=Nk_{\\mathrm B}T</span><p>where <i>k<sub>m</sub>athrm B</i> is Boltzmann's constant. This equation is an extension useful for calculations, but remember its approximate domain: it works best when the gas is dilute and molecular interaction energy is small compared with thermal energy.</p><p>For a real gas, attractions tend to reduce the measured pressure relative to the simplest ideal prediction because molecules near a wall are pulled back by neighbors. Finite molecular size tends to raise pressure because the particles have less free volume in which to move. Both corrections become less important as the gas becomes more dilute.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-01T-12-22.webp\" alt=\"external force · moving piston · collisions create pressure · F = pA · compression · adds motion\"></button><figcaption>Wall impacts create pressure; an inward-moving piston transfers energy to the gas.</figcaption></figure>",
    "heading": "Gas pressure as averaged impacts",
    "major": true
   },
   {
    "body": "<p>Air presses on a window of area <i>1.5 m<sup>2</sup></i> at about <i>1.01 × 10<sup>5</sup> Pa</i>.</p><span class=\"fl-display\">F=PA=(1.01\\times10^5)(1.5)\\approx1.52\\times10^5\\,\\mathrm N</span><p>This is a very large force. Why does the window not explode inward? Air on the opposite side usually exerts nearly the same pressure, so the forces almost cancel. The window responds mainly to the <b>pressure difference</b>, not to either absolute pressure alone.</p>",
    "heading": "Worked example 3: Force on a window",
    "kind": "example"
   },
   {
    "body": "<p>A rigid low-density gas initially has pressure <i>P<sub>0</sub></i>. Half the molecules are removed while temperature is held fixed. Then the remaining gas is heated from <i>300 K</i> to <i>450 K</i>.</p><p>At fixed <i>V</i>, <i>P ∝ NT</i>, so</p><span class=\"fl-display\">\\frac{P_f}{P_0}=\\frac{N_f}{N_0}\\frac{T_f}{T_0}=\\frac12\\left(\\frac{450}{300}\\right)=0.75</span><p>The final pressure is <i>0.75P<sub>0</sub></i>. The temperature increase partly compensates for the lower number density but does not fully restore the original pressure.</p>",
    "heading": "Worked example 4: Changing particle count and temperature",
    "kind": "example"
   },
   {
    "body": "<p>Move a piston slowly inward against a gas. Molecules approaching the inward-moving piston rebound with greater speed because the moving boundary transfers energy to them. Macroscopically, work done <b>on</b> the gas raises its internal energy and often its temperature.</p><p>Move the piston outward. Molecules that catch the retreating surface tend to rebound with less kinetic energy, transferring energy to the piston. The gas cools as it does work on its surroundings.</p><p>This simple picture is clearest when little heat enters or leaves during the process - an approximately adiabatic compression or expansion. If compression is extremely slow in a thermally conducting cylinder, heat may escape and keep the temperature nearly constant. Again, the result depends on conditions.</p>",
    "heading": "Compression heats; expansion cools",
    "major": true
   },
   {
    "body": "<p>Why does a bicycle pump warm during a rapid stroke? As a simple model, trap the air before the outlet valve opens. The moving piston does work on the gas. Collisions with the inward-moving piston increase molecular kinetic energy.</p><p><b>Solution.</b> Suppose the average force exerted on the trapped gas is <span class=\"fl-inline\">40\\,\\mathrm N</span> over a stroke of <span class=\"fl-inline\">0.10\\,\\mathrm m</span>. If little heat escapes during the stroke, the gas gains about</p><span class=\"fl-display\">W_{\\rm on}=(40\\,\\mathrm N)(0.10\\,\\mathrm m)=4.0\\,\\mathrm J.</span><p>The warmer gas then transfers energy to the barrel and your hand. Rubbing can also warm the barrel, but compression alone supplies energy. Hold the piston in place and allow the trapped gas to cool. The air remains dense while its temperature and pressure fall.</p>",
    "heading": "Worked example 5: A bicycle pump",
    "kind": "example"
   },
   {
    "body": "<p>As liquid water cools, its molecules lose enough disordered thermal motion that an ordered arrangement becomes stable. In ice, water molecules occupy a repeating crystalline network. They are not motionless; they vibrate about equilibrium positions.</p><p>Long-range order gives a crystal rigidity. Displacing one region from its preferred arrangement creates restoring interactions with neighboring regions. In a liquid, by contrast, molecules can reorganize and flow over experimental time scales.</p><p>The structure of ordinary ice contains hexagonal organization: a rotation by <i>60</i> degrees reproduces the relevant sixfold pattern. Large snow crystals inherit this microscopic symmetry, although temperature and humidity shape their branching details. A macroscopic snowflake is thus not a magnified molecule. It is a growth pattern constrained by the symmetry of an immense molecular array.</p>",
    "heading": "Cooling into an ordered solid",
    "major": true
   },
   {
    "body": "<p>The open network in ordinary ice occupies more volume than the same molecules in liquid water. Ice is therefore less dense and floats. On melting, parts of the open structure collapse, so the material initially contracts rather than expands. Many substances behave oppositely: their solids are denser than their liquids and expand on melting.</p><p>This exception matters environmentally. Floating ice insulates water below, and freezing at the surface rather than the bottom helps lakes retain liquid regions through winter.</p>",
    "heading": "Water's density anomaly"
   },
   {
    "body": "<p>In a crystal, atoms or molecules vibrate around ordered positions. Raising temperature increases the amplitude and complexity of this motion. At melting, the ordered arrangement can no longer remain stable against thermal disruption, and particles gain the mobility characteristic of a liquid.</p><p>It is tempting to extrapolate classical physics and say that at absolute zero, <i>0 K</i>, all particles stop. Quantum mechanics forbids that simple conclusion. Bound particles retain minimum, or <b>zero-point</b>, motion. Helium provides a dramatic example: at ordinary pressure it does not freeze merely by cooling to the lowest temperatures; external pressure is needed to stabilize a solid.</p><p>This is an early warning that every microscopic picture has a domain. Classical moving balls provide insight, but the most accurate atomic theory is quantum mechanical.</p>",
    "heading": "Melting and the limit of cooling",
    "major": true
   },
   {
    "body": "<p>At the same temperature, are all gas molecules traveling at the same speed?</p>",
    "heading": "Concept check 3",
    "kind": "check",
    "answer": "<p>No. Even in a gas of identical molecules, a collision can speed up one molecule and slow down another. At equilibrium the distribution of speeds stays steady while individual molecules move through that distribution. Temperature sets the mean translational kinetic energy in a classical ideal gas.</p>"
   },
   {
    "body": "<p>A sealed rigid container of dilute gas is heated from <span class=\"fl-inline\">300</span> to <span class=\"fl-inline\">432\\,\\mathrm K</span>. What changes at the wall? Estimate the pressure increase and explain it in terms of collisions.</p>",
    "heading": "Concept check 4",
    "kind": "check",
    "answer": "<p>At fixed volume and particle number, the ideal gas pressure scales with absolute temperature.</p><span class=\"fl-display\">\\frac{P_2}{P_1}=\\frac{432}{300}=1.44.</span><p>The pressure rises by <span class=\"fl-inline\">44\\%</span>. In the equilibrium molecular picture, speeds scale as <span class=\"fl-inline\">\\sqrt T</span>. The number of impacts per second at a wall and the mean momentum transferred per impact each rise by a factor <span class=\"fl-inline\">\\sqrt{1.44}=1.20</span>. Their product gives the pressure ratio.</p>"
   },
   {
    "body": "<p>Why does ice float without appealing to \"coldness\" as a force?</p>",
    "heading": "Concept check 5",
    "kind": "check",
    "answer": "<p><b>Brief answer:</b> Its open crystal network gives the solid a lower mass per unit volume than liquid water, so buoyancy can support it.</p>"
   },
   {
    "body": "<p><b>Misconception: Particles in a solid do not move.</b> They vibrate about ordered sites, and quantum zero-point motion remains even at the lowest possible temperature.</p><p><b>Misconception: Gas pressure points downward because gravity pulls molecules down.</b> At ordinary scales, random collisions generate pressure in all directions. Gravity produces a gradual pressure change with height but is not the basic origin of wall pressure.</p><p><b>Misconception: Temperature is the total motion in a sample.</b> Temperature is tied to statistical energy per available degree of freedom. A bathtub of warm water can contain more total internal energy than a cup of hotter water.</p><p><b>Misconception: The ideal-gas law is exact for every gas.</b> Dense gases and gases near condensation show significant intermolecular effects and require refined equations.</p>",
    "heading": "Common misconceptions"
   }
  ]
 },
 {
  "id": "3",
  "title": "Atomic processes: interfaces, gases, and solutions",
  "page": 14,
  "groups": [
   {
    "body": "<p>A glass of water in a room does not end at an empty region. Above it is air, mainly nitrogen (<i>N<sub>2</sub></i>) and oxygen (<i>O<sub>2</sub></i>), along with water vapor, argon, carbon dioxide, and variable trace gases. Molecules from the gas repeatedly strike the liquid. Molecules in the liquid continually reach the surface.</p><p>Some surface water molecules have enough appropriately directed energy to overcome intermolecular attraction and enter the gas. This is <b>evaporation</b>. Some water-vapor molecules collide with the surface and become incorporated into the liquid. This is <b>condensation</b>. Both processes can occur at the same time.</p><p>The surface is therefore a traffic boundary, not a static skin.</p>",
    "heading": "The liquid surface is an active boundary",
    "major": true
   },
   {
    "body": "<p>Imagine liquid water in a sealed container held at fixed temperature. Initially, if the space above is dry, evaporation exceeds condensation. Water-vapor density increases. As more vapor molecules occupy the gas, more of them strike and reenter the liquid. Eventually, the condensation rate equals the evaporation rate.</p><p>The macroscopic amount of liquid and vapor is then steady even though individual molecules continuously cross the boundary both ways. This is <b>dynamic equilibrium</b>.</p><p>Dynamic equilibrium requires equality of opposing rates, not absence of activity:</p><span class=\"fl-display\">\\text{Rate of evaporation}=\\text{rate of condensation}</span><p>At a specified temperature, the equilibrium vapor exerts a characteristic vapor pressure. Raising temperature usually increases that vapor pressure because the liquid's molecular energy distribution has a larger high-energy tail.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-01T-15-19.webp\" alt=\"Closed: equal opposing rates Dry airflow: net evaporation\"></button><figcaption>A closed vessel balances evaporation and condensation; dry airflow suppresses the return traffic.</figcaption></figure>",
    "heading": "Dynamic equilibrium in a closed vessel",
    "major": true
   },
   {
    "body": "<p>Equilibrium reasoning is broadly useful. Instead of asking only, \"Can evaporation occur?\" ask:</p><ul><li>How quickly do molecules leave?</li><li>How quickly do they return?</li><li>Which conditions change each rate?</li></ul><p>A process may be occurring rapidly in both directions even while the observable state remains unchanged.</p>",
    "heading": "A rate picture, not a one-way story"
   },
   {
    "body": "<p>In still humid air, a water-rich layer can accumulate just above a wet surface. Many vapor molecules then return to the liquid. Moving air carries that vapor away and replaces it with air containing less water vapor. The condensation rate drops, so net evaporation increases.</p><p>Dry air has the same qualitative effect: fewer incoming water molecules are available to condense. This explains why laundry dries faster on a dry, breezy day than on a still, humid one, even at similar temperature.</p><p>\"Wind makes molecules leave\" is incomplete. The liquid's temperature controls the leaving process strongly; wind chiefly reduces the return traffic and improves transport away from the surface.</p>",
    "heading": "Why wind and dryness accelerate evaporation",
    "major": true
   },
   {
    "body": "<p>Molecules that escape a liquid are not a random sample. They are disproportionately drawn from the higher-energy part of the distribution and must have a velocity component directed out of the surface. When they leave, the average energy of the remaining liquid decreases. Unless energy arrives from the surroundings, the liquid cools.</p><p>This is why sweating can cool the body: the strongest cooling occurs when sweat actually evaporates. High humidity reduces net evaporation and therefore reduces cooling effectiveness.</p><p>The reverse process transfers energy into the receiving phase. When vapor condenses, the binding-related energy released is shared with surrounding molecules, warming the liquid or environment. Steam can cause severe burns partly because it releases substantial energy when it condenses on skin.</p>",
    "heading": "Evaporative cooling and condensation heating",
    "major": true
   },
   {
    "body": "<p>Suppose ten molecules have relative kinetic energies</p><span class=\"fl-display\">1,\\,1,\\,2,\\,2,\\,2,\\,3,\\,3,\\,4,\\,5,\\,7</span><p>Their mean is <i>3.0</i> arbitrary units. If the two most energetic molecules escape, the remaining total is <i>18</i> across eight molecules, with mean <i>2.25</i>. The numbers are only illustrative, but the selection principle is correct: preferential loss from the energetic tail lowers the remaining average.</p>",
    "heading": "Worked example 6: Selecting the fast tail",
    "kind": "example"
   },
   {
    "body": "<p>A puddle and room have reached the same temperature. Can water still evaporate?</p>",
    "heading": "Concept check 6",
    "kind": "check",
    "answer": "<p><b>Brief answer:</b> Yes. Individual molecules have a distribution of energies, and some can escape. Thermal equilibrium does not mean microscopic events stop.</p>"
   },
   {
    "body": "<p>Gas molecules colliding with a water surface sometimes enter and remain in the liquid. Other dissolved gas molecules escape. At fixed conditions these opposing rates can establish equilibrium. The amount that dissolves depends on the gas, liquid, temperature, and gas pressure above the liquid.</p><p>Increasing the pressure of a gas in contact with a liquid generally increases the equilibrium amount of that gas dissolved. If pressure is reduced rapidly, the liquid may temporarily contain more dissolved gas than is stable under the new conditions. Gas gathers into bubbles and escapes.</p><p>This is familiar when a carbonated drink is opened. It is physiologically important for divers: breathing compressed gas at depth allows more nitrogen to dissolve in tissues. Rising too quickly reduces external pressure before dissolved gas can be carried away gradually, allowing bubbles to form in the body. Safe ascent procedures manage the rate of pressure change. This qualitative discussion is not a substitute for dive training or medical advice.</p>",
    "heading": "Dissolved gases and decompression bubbles",
    "major": true
   },
   {
    "body": "<p>A supersaturated carbonated drink may remain quiet until the bottle is opened or its wall is disturbed. A bubble needs a small initial gas pocket or suitable surface irregularity. Forming a brand-new microscopic bubble in uniform liquid costs surface energy, so scratches, dust, and existing bubbles lower the barrier. The liquid can therefore be out of equilibrium yet persist until a pathway for change becomes available.</p><p>This introduces an important distinction:</p><ul><li><b>Thermodynamic tendency</b> asks which state is favored.</li><li><b>Kinetics</b> asks how quickly the system can reach that state.</li></ul>",
    "heading": "Worked example 7: Why a nucleation site matters",
    "kind": "example"
   },
   {
    "body": "<p>Table salt is sodium chloride. In a solid salt crystal, sodium and chlorine are present primarily as ions:</p><span class=\"fl-display\">\\mathrm{Na}^{+}\\qquad\\mathrm{Cl}^{-}</span><p>A neutral sodium atom has lost an electron to become positively charged; a neutral chlorine atom has gained an electron to become negatively charged. Opposite charges attract, and the ions form a repeating three-dimensional lattice.</p><p>It is useful to write the composition ratio as <i>NaCl</i>, but the solid does not consist of separate, naturally bounded NaCl pairs packed together like water molecules. Each ion has several oppositely charged neighbors in an extended array. Thus <b>formula unit</b> is more accurate than \"salt molecule\" for the crystal.</p>",
    "heading": "Salt as an ionic crystal",
    "major": true
   },
   {
    "body": "<p>Water's electrons are distributed unevenly. The oxygen side is partially negative, while the hydrogen side is partially positive. The whole molecule remains electrically neutral, but it is <b>polar</b>.</p><p>Near a chloride ion, water molecules tend to orient their partially positive hydrogen sides inward. Near a sodium ion, they tend to orient their partially negative oxygen sides inward. These ion-dipole attractions surround and stabilize ions in solution. Molecular collisions and water-ion attractions can pull ions away from the crystal surface.</p><p>The process is not \"water making salt vanish.\" The ions remain present, dispersed and hydrated by oriented water molecules. Their mobility helps saltwater conduct electric current.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-01T-17-27.webp\" alt=\"Ionic crystal · + - + - + · - + - + - · + - + - + · - + - + - · &lt;-&gt; · Hydrated ions in water · + · - · Water&#x27;s polar ends orient around charge\"></button><figcaption>An ionic lattice exchanges ions with water, whose polar ends orient around charge.</figcaption></figure>",
    "heading": "Why polar water can pull salt apart",
    "major": true
   },
   {
    "body": "<p>One can symbolize the process as</p><span class=\"fl-display\">\\mathrm{NaCl}(s)\\rightleftharpoons\\mathrm{Na}^+(aq)+\\mathrm{Cl}^-(aq)</span><p>Here <i>(s)</i> means solid and <i>(aq)</i> means hydrated in aqueous solution. The double arrow reminds us that ions can leave the crystal and ions in solution can join it.</p>",
    "heading": "Particle accounting for dissolution"
   },
   {
    "body": "<p>Place a salt crystal in pure water. Initially, very few dissolved ions are available to return to the crystal, so the rate of dissolution is greater than the rate of crystallization. The crystal shrinks.</p><p>As dissolved-ion concentration rises, ions strike the crystal more often. Some attach in the correct positions. In a sealed sample at fixed temperature, the two rates can become equal:</p><span class=\"fl-display\">\\text{Rate of dissolution}=\\text{rate of crystallization}</span><p>The solution is then <b>saturated</b> with respect to that solid under those conditions. Like liquid-vapor equilibrium, the state is dynamic.</p><ul><li>In an <b>unsaturated</b> solution, adding more solid can produce net dissolution.</li><li>In a <b>saturated</b> solution in contact with solid, dissolution and crystallization balance macroscopically.</li><li>In a <b>supersaturated</b> solution, concentration exceeds the usual equilibrium value. Net crystallization is favored, but nucleation may be delayed.</li></ul><p>Concentration alone does not determine the rate of dissolution. Surface area, stirring, and temperature can affect how quickly equilibrium is approached. Solubility, the equilibrium amount, is a separate concept from dissolution rate.</p>",
    "heading": "Dissolution, crystallization, and saturation",
    "major": true
   },
   {
    "body": "<p>Changing temperature changes molecular motion and the energy balance of both dissolution and crystallization. One must not memorize that every solid becomes more soluble in hotter water. Many do, but some show weak or opposite trends over certain ranges. The direction depends on the substance and conditions and must be determined by measurement or a validated thermodynamic model.</p>",
    "heading": "Temperature and solubility"
   },
   {
    "body": "<p>A crystal in a saturated salt solution shows no visible growth. Imagine labeling a few ions in the solid without changing their behavior. Could some labels appear in the liquid?</p><p><b>Solution.</b> Count exchanges of one ion species. Suppose <span class=\"fl-inline\">1000</span> ions leave the crystal and <span class=\"fl-inline\">1000</span> enter it during an interval. If <span class=\"fl-inline\">12</span> departures and <span class=\"fl-inline\">3</span> arrivals carry labels, the two changes in the crystal are</p><span class=\"fl-display\">\\Delta N=1000-1000=0,\\qquad \\Delta N_{\\rm label}=3-12=-9.</span><p>The solution gains nine labeled ions even though the crystal keeps the same total number of that species. At equilibrium the average rates balance. Exact equality of counts in each short interval is unnecessary.</p>",
    "heading": "Worked example 8: Equilibrium after adding labeled ions",
    "kind": "example"
   },
   {
    "body": "<p>If solid salt remains at the bottom of a saturated solution, has dissolution stopped?</p>",
    "heading": "Concept check 7",
    "kind": "check",
    "answer": "<p>No. Ions still leave the crystal and other ions join it. Imagine marking some of the ions in the solid. Their appearance in the liquid would reveal the exchange even though the mass of solid stays constant on average. At equilibrium the two rates are equal.</p>"
   },
   {
    "body": "<p>Why does crushing salt often speed dissolution without changing the equilibrium solubility appreciably? Estimate the exposed area if a cube is cut into <span class=\"fl-inline\">27</span> equal cubes and all pieces are separated.</p>",
    "heading": "Concept check 8",
    "kind": "check",
    "answer": "<p>A cube of side <span class=\"fl-inline\">s</span> has area <span class=\"fl-inline\">6s^2</span>. Each smaller cube has side <span class=\"fl-inline\">s/3</span>. With all faces exposed the ratio is</p><span class=\"fl-display\">\\frac{27\\cdot6(s/3)^2}{6s^2}=3.</span><p>More surface is available for exchange. If the initial rate per unit area stays the same, the initial total rate triples. At fixed temperature, ordinary macroscopic pieces of the same solid still equilibrate with the same saturated solution. Clumping or slow mixing could reduce the rate increase.</p>"
   },
   {
    "body": "<p><b>Misconception: Equilibrium means equal amounts.</b> Equilibrium means equal opposing rates. The amounts of liquid and vapor, or solid and dissolved material, need not be equal.</p><p><b>Misconception: Evaporation occurs only at boiling temperature.</b> Surface molecules can escape at many temperatures. Boiling is a distinct bulk process associated with vapor-bubble stability.</p><p><b>Misconception: Wind substantially raises every water molecule's energy.</b> Wind often accelerates net evaporation mainly by removing nearby vapor and lowering the return rate.</p><p><b>Misconception: Dissolved salt has been destroyed.</b> Its ions are separated and hydrated. Evaporating the water can allow them to crystallize again.</p><p><b>Misconception: A saturated solution is unusually concentrated in an absolute sense.</b> \"Saturated\" is relative to a particular solute, solvent, temperature, and often pressure. A sparingly soluble substance can reach saturation at low concentration.</p>",
    "heading": "Common misconceptions"
   }
  ]
 },
 {
  "id": "4",
  "title": "Chemical reactions: atoms change partners",
  "page": 19,
  "groups": [
   {
    "body": "<p>During a phase change or dissolution, the chemical identity of the main particles can remain recognizable: water molecules are still <i>H<sub>2</sub>O</i> in ice, liquid water, and vapor; sodium and chloride ions remain those ions while moving between crystal and solution. A <b>chemical reaction</b> changes which atoms are joined or associated closely enough to form new chemical species.</p><p>The most important bookkeeping rule is that atoms are rearranged, not conjured or erased. If a balanced reaction begins with six oxygen atoms, its products must contain six oxygen atoms. The nuclei ordinarily retain their elemental identities in chemistry; nuclear reactions are a different category.</p><p>The distinction between physical and chemical change is useful but not perfectly sharp at every scale. Dissolving an ionic solid breaks crystal interactions and creates ion-water interactions. Is that \"only physical\"? The answer depends partly on the classification purpose. More robust questions are:</p><ul><li>Which particles are present before and after?</li><li>Which interactions or bonds have changed?</li><li>Is the change reversible under the stated conditions?</li><li>What energy and matter transfers occur?</li></ul><p>These questions preserve the science even when a one-word label is debatable.</p>",
    "heading": "What changes in a reaction?",
    "major": true
   },
   {
    "body": "<p>Carbon atoms in a fuel can combine with oxygen from the air. With enough oxygen and suitable reaction conditions, a simplified overall equation is</p><span class=\"fl-display\">\\mathrm C+\\mathrm O_2\\to\\mathrm{CO}_2</span><p>The product carbon dioxide contains one carbon atom and two oxygen atoms. Its molecular geometry is approximately linear:</p><span class=\"fl-display\">\\mathrm O=\\mathrm C=\\mathrm O</span><p>When oxygen is limited or combustion is rapid and mixing is poor, carbon monoxide can form. One balanced representation is</p><span class=\"fl-display\">2\\mathrm C+\\mathrm O_2\\to 2\\mathrm{CO}</span><p>Carbon monoxide can undergo further oxidation:</p><span class=\"fl-display\">2\\mathrm{CO}+\\mathrm O_2\\to2\\mathrm{CO}_2</span><p>Real flames involve many short-lived intermediates and parallel pathways, so these equations summarize net changes rather than every collision. Still, atom counting reveals essential constraints.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-01T-20-36.webp\" alt=\"limited oxygen · more oxygen + time · C + O O -&gt; C O + heat · C O + O -&gt; O C O + heat/light · Energy accounting · New attractions can lower · stored interaction energy. · The difference appears as · random motion and radiation.\"></button><figcaption>Carbon and oxygen can form carbon monoxide first and carbon dioxide after further oxidation.</figcaption></figure>",
    "heading": "Carbon reacting with oxygen",
    "major": true
   },
   {
    "body": "<p>Consider the incorrect equation</p><span class=\"fl-display\">\\mathrm C+\\mathrm O_2\\to\\mathrm{CO}</span><p>The left has two oxygen atoms and the right has one. One balanced version is</p><span class=\"fl-display\">2\\mathrm C+\\mathrm O_2\\to 2\\mathrm{CO}</span><p>Now there are two carbon and two oxygen atoms on each side. Coefficients count reacting proportions; they do not alter the subscripts inside a chemical formula. Changing <i>CO</i> to <i>CO<sub>2</sub></i> would name a different substance rather than merely balancing the same reaction.</p>",
    "heading": "Worked example 9: Balance before interpreting",
    "kind": "example"
   },
   {
    "body": "<p>Carbon monoxide is colorless and odorless and interferes with the blood's ability to transport oxygen. Oxygen-poor combustion in faulty heaters, enclosed engines, fires, or poorly ventilated appliances can create hazardous concentrations. Odor is not a reliable warning; properly placed carbon-monoxide alarms and safe ventilation are essential.</p>",
    "heading": "Why carbon monoxide is dangerous"
   },
   {
    "body": "<p>Chemical bonds and intermolecular arrangements have associated potential energies. A reaction requires old interactions to be disrupted and new ones to form. Breaking a bond requires energy; forming a stable bond releases energy. The net reaction energy depends on the difference between all relevant energy costs and releases, not on either step alone.</p><p>In an exothermic combustion reaction, the products occupy a lower chemical-energy arrangement than the reactants. The energy difference appears initially in molecular motion, rotation, vibration, and electronic excitation. Collisions distribute it among surrounding particles, raising temperature. Excited molecules, atoms, soot, or ions may emit visible light, producing a flame.</p><p>Thus \"chemical energy turns into heat\" is convenient macroscopic language. Microscopically, energy is conserved while being redistributed among potential energy, kinetic energy, radiation, and work.</p><p>A spark may be needed even when the products have lower total energy. Reactants must cross an activation barrier before bond rearrangement can proceed rapidly. Once enough reactions release energy, that energy can activate neighboring reactants and sustain a flame.</p>",
    "heading": "Energy becomes motion, heat, and sometimes light",
    "major": true
   },
   {
    "body": "<p>A room containing wood and oxygen does not immediately burn because most molecular encounters do not have the required energy and geometry to reorganize bonds. A lit match heats a small region, increasing the fraction of collisions able to cross activation barriers. If heat release outpaces heat loss, the reaction becomes self-sustaining. If a thin twig loses heat too quickly, the flame dies despite the overall reaction being energetically favorable.</p><p>This again separates thermodynamics from kinetics: a lower-energy product state can be favored while the pathway toward it remains slow.</p>",
    "heading": "Worked example 10: Why a match is needed",
    "kind": "example"
   },
   {
    "body": "<p>Does breaking chemical bonds by itself release energy?</p>",
    "heading": "Concept check 9",
    "kind": "check",
    "answer": "<p>Breaking a bond requires energy. Suppose, for example, that disrupting the initial bonds costs <span class=\"fl-inline\">80\\,\\mathrm{kJ}</span> and forming the final bonds releases <span class=\"fl-inline\">110\\,\\mathrm{kJ}</span> for the chosen amount. If these are the only energy changes, the reacting system's change is</p><span class=\"fl-display\">\\Delta E=80\\,\\mathrm{kJ}-110\\,\\mathrm{kJ}=-30\\,\\mathrm{kJ}.</span><p>The net release is <span class=\"fl-inline\">30\\,\\mathrm{kJ}</span>. It comes from the larger decrease in energy when the new bonds form. A full balance must also include any other changes in the system.</p>"
   },
   {
    "body": "<p>Carbon monoxide and carbon dioxide contain the same element types but in different ratios and arrangements, so they have very different properties. More generally, knowing which elements occur in a material is not enough. One must know atom counts, connectivity, three-dimensional geometry, charge distribution, and sometimes how the molecule changes shape over time.</p><p>This is why a rearrangement can transform familiar reactants into products with new color, odor, acidity, toxicity, reactivity, or phase behavior. The atoms obey the same physical laws, but organization controls the collective result.</p>",
    "heading": "Substances are arrangements, not just ingredient lists",
    "major": true
   },
   {
    "body": "<p>To smell a substance, some of its molecules must enter the gas, travel through air, reach receptors in the nose, and interact with them. Their spread is <b>diffusion</b>, produced by random molecular motion and repeated collisions. Air currents often carry odor faster over room-scale distances, but diffusion works even in still air.</p><p>Random motion does not mean molecules travel without rules. Between collisions they move according to mechanics; each collision redirects them. Individual random steps need not point down a concentration gradient. Net spreading occurs because more molecules begin on the high-concentration side of any imagined boundary, so on average more cross toward the low-concentration side than cross back.</p>",
    "heading": "Odor as molecular transport",
    "major": true
   },
   {
    "body": "<p>If a molecule travels at hundreds of metres per second, why can a scent take seconds or longer to cross a room?</p><p><b>Solution.</b> Model collisions by independent steps of fixed length <span class=\"fl-inline\">\\ell</span> in random directions. The molecule travels <span class=\"fl-inline\">N\\ell</span> in <span class=\"fl-inline\">N</span> steps. On squaring its displacement, cross terms between different steps average to zero because no direction is preferred.</p><span class=\"fl-display\">\\langle r^2\\rangle=N\\ell^2,\\qquad r_{\\rm rms}=\\sqrt N\\,\\ell.</span><p>After <span class=\"fl-inline\">10{,}000</span> steps the path length is <span class=\"fl-inline\">10{,}000\\ell</span> but the typical displacement is only <span class=\"fl-inline\">100\\ell</span>. Doubling this displacement takes four times as many steps. A current of air can carry a scent across a room much faster than this random motion alone.</p>",
    "heading": "Worked example 11: Diffusion is not a straight flight",
    "kind": "example"
   },
   {
    "body": "<p>A chemical formula is a compressed description. <i>CO<sub>2</sub></i> states composition but does not by itself display the linear geometry. A structural drawing adds connectivity, yet a flat page still cannot fully show a molecule's three-dimensional form, rotation, vibration, electron distribution, or possible conformations.</p><p>The violet-like odor molecule alpha-irone illustrates the importance of complex shape. It contains a non-flat, or puckered, carbon ring and substituents arranged in three dimensions. The source chapter notes three closely related violet-odor molecules that differ only in hydrogen arrangement. Such variants can fit biological odor receptors differently, so slight structural differences can produce distinct smells or strengths.</p><p>Several kinds of structural information should be kept separate:</p><ul><li><b>Molecular formula:</b> numbers and types of atoms.</li><li><b>Connectivity:</b> which atoms are bonded to which.</li><li><b>Bond geometry:</b> approximate angles and distances.</li><li><b>Stereochemistry:</b> three-dimensional arrangement that can differ even when connectivity is identical.</li><li><b>Conformation:</b> shapes accessible through rotation or flexing without changing connectivity.</li></ul><p>A ball-and-stick picture emphasizes geometry but exaggerates empty space and treats bonds like rods. A space-filling model better represents occupied volume but can hide internal connectivity. Neither is \"the real molecule\"; each serves a purpose.</p>",
    "heading": "Molecular shape is three-dimensional",
    "major": true
   },
   {
    "body": "<p>Systematic chemical names are not arbitrary verbal obstacles. Their components can encode a main carbon framework, positions of double bonds, attached groups, and stereochemical information. A complex name is a compact construction recipe for a structure. Common names remain useful in everyday practice, but systematic naming helps distinguish molecules whose subtle structural differences matter.</p><p>For example, the long-form name discussed in the source - 4-(2,2,3,6-tetramethyl-5-cyclohexenyl)-3-buten-2-one - is difficult because the structural description itself is difficult, not because chemists prefer obscurity.</p>",
    "heading": "Systematic names as structural codes"
   },
   {
    "body": "<p>Long before direct atomic-resolution imaging became possible, chemists inferred molecular structures through disciplined detective work. They measured which elements were present, determined mass ratios, studied reaction products, compared related compounds, and identified how many distinct substitutions were possible. A proposed structure had to explain all observations at once.</p><p>Modern physical methods add powerful constraints. Spectroscopy reveals characteristic energy transitions and local atomic environments. Diffraction techniques connect wave-scattering patterns to spatial order. Other measurements constrain molecular mass, connectivity, geometry, and charge distribution. Agreement among chemically inferred structures and physical measurements is stronger evidence than any single diagram.</p><p>This history illustrates the scientific method described in Section 1-1: imagination proposes structures, mathematical and chemical reasoning develops predictions, and experiment eliminates inconsistent possibilities.</p>",
    "heading": "How chemists infer structures",
    "major": true
   },
   {
    "body": "<p>Atoms are not accepted because one textbook draws them. The atomic framework succeeds across an interlocking network of evidence.</p>",
    "heading": "Independent evidence for atoms",
    "major": true
   },
   {
    "body": "<p>Atomic models explain fixed composition ratios, gas behavior, diffusion, crystal symmetries, spectroscopy, electrical conduction in solutions, reaction bookkeeping, and material properties. The same elements and atomic parameters work across independent experiments. A model that had to invent a new type of atom for each phenomenon would have little explanatory power; the actual framework unifies them.</p>",
    "heading": "Predictive consistency across sciences"
   },
   {
    "body": "<p>Small particles suspended in a fluid undergo irregular, persistent motion visible under a microscope. The suspended particles are much larger than individual molecules. Their zigzag motion arises because molecular impacts on opposite sides never balance perfectly at each instant. The average force may be zero, yet short-time fluctuations are not.</p><p>Quantitative theories connect the statistical motion to temperature, fluid resistance, particle size, and molecular-scale constants. Agreement with measurement provides evidence not merely that \"something moves,\" but that matter has the predicted particulate character.</p><p>Do not confuse Brownian particles with molecules themselves. The visible speck is buffeted by molecules too small to see in an ordinary light microscope.</p>",
    "heading": "Brownian motion"
   },
   {
    "body": "<p>The spacing of atoms in crystals is comparable to X-ray wavelengths. Waves scattered from regularly spaced atomic planes reinforce in some directions and cancel in others, producing a diffraction pattern. From the angles and intensities, researchers infer the repeating atomic arrangement.</p><p>The inferred microscopic symmetry corresponds to macroscopic crystal features. For example, regular face angles and characteristic cleavage reflect underlying lattice organization. In favorable cases, face angles agree with values inferred from atomic layers to within seconds of arc. The match between measured diffraction and bulk geometry is a powerful bridge from atomic scale to visible form.</p><p>No single line of evidence stands alone. Converging measurements using mechanics, chemistry, electricity, optics, thermodynamics, and wave behavior make the atomic interpretation robust.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-01T-24-16.webp\" alt=\"Brownian motion: irregular path Crystal evidence: repeating layers\"></button><figcaption>Brownian paths reveal fluctuating molecular impacts; repeating crystal layers produce precise geometric evidence.</figcaption></figure>",
    "heading": "X-ray diffraction from crystals"
   },
   {
    "body": "<p>Living cells consist of atoms and molecules obeying physical laws. Metabolism rearranges atoms through reaction networks. Membranes self-organize through molecular interactions. Genetic information is stored in molecular structure, copied through selective binding and reaction, and expressed through coordinated cellular machinery.</p><p>Saying this does not mean an organism is \"merely\" a pile of atoms. A library is made of ink and paper, but its organization carries information not conveyed by an inventory of carbon and cellulose. Likewise, biological function depends on multilevel organization, feedback, history, environment, and enormous networks of interactions.</p><p><b>Emergence</b> describes collective behavior that arises from these interactions and is most usefully expressed at a higher level: a cell maintains internal conditions, a heart pumps, an animal learns. Such descriptions do not violate atomic laws. They complement them by identifying patterns that would be impractical or unilluminating to describe one atom at a time.</p><p>Reduction to components and study of organization are partners. Physics constrains what biological systems can do; biology discovers the organized strategies living systems actually use.</p>",
    "heading": "Living matter is physical matter - and still complex",
    "major": true
   },
   {
    "body": "<p>Two molecules contain exactly the same kinds and numbers of atoms. Must they have identical properties?</p>",
    "heading": "Concept check 10",
    "kind": "check",
    "answer": "<p>No. For example, ethanol and dimethyl ether both have the formula <span class=\"fl-inline\">\\mathrm{C_2H_6O}</span>. In ethanol the oxygen is bonded to a hydrogen. In the ether it joins the two carbons. That difference changes how neighboring molecules attract one another. Even molecules with identical connections can differ in their arrangement in space.</p>"
   },
   {
    "body": "<p>Why is Brownian motion evidence for invisible molecules rather than proof that visible grains are alive?</p>",
    "heading": "Concept check 11",
    "kind": "check",
    "answer": "<p><b>Brief answer:</b> Its statistical behavior is quantitatively explained by fluctuating impacts from thermally moving fluid molecules, and it occurs for nonliving suspended particles.</p>"
   },
   {
    "body": "<p><b>Misconception: A chemical reaction changes one element into another.</b> Ordinary chemistry rearranges atoms while their nuclei retain elemental identity. Element conversion requires nuclear processes.</p><p><b>Misconception: Any reaction that releases energy begins by itself.</b> An activation barrier can keep a favorable reaction slow until heat, light, a catalyst, or another pathway enables it.</p><p><b>Misconception: Flames are stored inside fuel.</b> Light and heat arise during energy redistribution in a reaction involving fuel, oxidizer, and a viable reaction pathway.</p><p><b>Misconception: A flat structural formula is a literal picture.</b> It is a code for selected information about a dynamic three-dimensional molecule.</p><p><b>Misconception: Explaining life with physical laws explains away life.</b> A physical basis and meaningful higher-level organization are compatible descriptions at different scales.</p>",
    "heading": "Common misconceptions"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 25,
  "groups": [
   {
    "body": "<p>The atomic hypothesis connects observations that seem unrelated. Start with the particles and their interactions, work out how the particles move and arrange themselves, then use the statistics of many such events to predict macroscopic behavior. The table shows where each explanation applies.</p><div class=\"fl-table\" tabindex=\"0\"><table><tr><th scope=\"col\"><b>Observation</b></th><th scope=\"col\"><b>Microscopic explanation</b></th><th scope=\"col\"><b>Important condition or limit</b></th></tr><tr><th scope=\"row\">A gas pushes on a wall</th><td>Molecules repeatedly transfer momentum in collisions</td><td>Ideal description is best at low density</td></tr><tr><th scope=\"row\">A rapidly compressed gas warms</th><td>Moving boundary does work on molecules</td><td>Heat exchange must not remove all added energy</td></tr><tr><th scope=\"row\">Ice is rigid</th><td>Molecules occupy a long-range ordered network and vibrate near sites</td><td>Crystal defects and temperature affect behavior</td></tr><tr><th scope=\"row\">Ice floats</th><td>Open ice lattice has lower density than liquid water</td><td>Refers to ordinary ice near common pressures</td></tr><tr><th scope=\"row\">A puddle disappears</th><td>Escape rate exceeds return rate</td><td>Humidity, airflow, temperature, and energy supply matter</td></tr><tr><th scope=\"row\">Evaporation cools</th><td>Higher-energy molecules leave preferentially</td><td>Cooling may be offset by heat from surroundings</td></tr><tr><th scope=\"row\">Salt dissolves</th><td>Polar water stabilizes separated ions</td><td>Equilibrium amount depends on substance and temperature</td></tr><tr><th scope=\"row\">A saturated solution looks unchanged</th><td>Dissolution and crystallization rates are equal</td><td>Requires fixed relevant conditions</td></tr><tr><th scope=\"row\">Fuel burns</th><td>Atoms rearrange, releasing energy into motion and radiation</td><td>Needs oxygen, mixing, and an activation pathway</td></tr><tr><th scope=\"row\">Odor spreads</th><td>Molecules undergo random motion plus bulk air transport</td><td>Diffusion alone is slow across large distances</td></tr></table></div>",
    "heading": "Synthesis: one particle model, many observations"
   },
   {
    "heading": "Three recurring distinctions",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>One gas collision is an impulse; countless collisions create steady pressure. One molecule can evaporate while a liquid's temperature remains measurable. One ion can join a crystal while its mass appears fixed. Macroscopic variables summarize enormous populations, so fluctuations that dominate at small scale usually average out.</p>",
    "heading": "Microscopic event versus macroscopic average"
   },
   {
    "body": "<p>In vapor-liquid and crystal-solution equilibrium, both directions continue. The observable state is steady because rates balance. A static picture can hide molecular traffic.</p>",
    "heading": "Equilibrium versus inactivity"
   },
   {
    "body": "<p>A change can be favored yet slow. Supersaturated solutions may await a seed crystal; fuel and oxygen may await a spark. Equilibrium reasoning describes the destination under specified constraints, while kinetics describes the pathway and time scale.</p>",
    "heading": "Favorability versus speed"
   },
   {
    "body": "<p>When asked to explain a material process, use this sequence:</p><ul><li>1 <b>Name the particles.</b> Atoms, molecules, ions, suspended grains?</li><li>2 <b>Describe their arrangement.</b> Dilute, close-packed, crystalline, dissolved, interfacial?</li><li>3 <b>Describe their motion.</b> Translation, rotation, vibration, collision, random walk?</li><li>4 <b>Identify interactions and energy transfers.</b> Attraction, repulsion, charge, bonding, work, heat, radiation?</li><li>5 <b>Compare competing rates.</b> Leaving versus returning, dissolving versus crystallizing, forward versus reverse reaction?</li><li>6 <b>Connect to the observable.</b> Pressure, temperature, density, odor, concentration, light?</li><li>7 <b>State assumptions.</b> Fixed temperature, dilute gas, closed vessel, ordinary pressure, sufficient time?</li></ul>",
    "heading": "A reusable explanation template",
    "major": true
   },
   {
    "body": "<p><b>Particles:</b> Water molecules in room air and in liquid droplets. <b>Arrangement and motion:</b> Vapor molecules move randomly and collide with the mirror. <b>Energy transfer:</b> The cold mirror removes energy from nearby gas and newly forming liquid. <b>Competing rates:</b> At the cooled surface, condensation exceeds evaporation. <b>Observable:</b> Microscopic droplets scatter light, making the mirror appear foggy. <b>Assumptions:</b> The mirror is below the local dew-point temperature and enough water vapor is present.</p><p>This explanation is stronger than \"cold creates water.\" The water was already present as vapor; cooling changed the balance of molecular traffic.</p>",
    "heading": "Worked example 12: Explain fog on a cold mirror",
    "kind": "example"
   },
   {
    "body": "<p>Before trusting a conclusion, ask:</p><ul><li>Are the particles dilute enough to ignore most attractions?</li><li>Is the system near equilibrium, or is it changing rapidly?</li><li>Is temperature uniform and well defined?</li><li>Is the container open, closed, rigid, or movable?</li><li>Can matter enter or leave?</li><li>Can energy enter as heat, work, or radiation?</li><li>Are classical ideas adequate, or are quantum effects essential?</li><li>What accuracy is required?</li></ul><p>These questions transform caveats into tools. They tell you which model to choose and which measurement would be informative.</p>",
    "heading": "Model-range checklist",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 27,
  "groups": [
   {
    "heading": "Mastery review",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<ul><li>Physics is a connected but unfinished map; laws are learned with their meanings and limits.</li><li>Imagination generates models, mathematics develops them, and reproducible experiment judges them.</li><li>Matter's atomic structure, perpetual microscopic motion, attraction, and short-range resistance explain many bulk properties.</li><li>Temperature describes a distribution of microscopic energies, not the motion of one chosen particle.</li><li>Gas pressure is collective momentum transfer to surfaces.</li><li>Compression and expansion transfer energy between moving boundaries and molecular motion.</li><li>Crystal order explains rigidity and macroscopic symmetry; thermal motion disrupts order at melting.</li><li>Evaporation and condensation are simultaneous, and equal rates define dynamic equilibrium.</li><li>Polar water can separate and stabilize ions; saturation balances dissolution with crystallization.</li><li>Chemical reactions conserve and rearrange atoms while redistributing energy.</li><li>Molecular composition, connectivity, and three-dimensional arrangement all influence properties.</li><li>Brownian motion, diffraction, chemical regularities, and many other measurements form converging evidence for atoms; organized living behavior remains compatible with an atomic basis.</li></ul>",
    "heading": "The chapter in twelve claims",
    "major": true
   },
   {
    "body": "<p>Use these aloud or in writing before attempting the separate practice set:</p><ul><li>Explain pressure without using the word \"pressure\" until your final sentence.</li><li>Explain why a wet cloth can cool an object even when cloth and object initially share a temperature.</li><li>Compare a molecule in liquid water, water vapor, and ice. What changes, and what remains the same?</li><li>Explain how a saturated solution can be active at the particle level.</li><li>Draw particle-level before-and-after pictures for salt dissolving and carbon burning. Identify which is an exchange between arrangements and which makes new molecular species.</li><li>Explain why a six-branched snowflake is evidence of microscopic order but is not a giant water molecule.</li><li>Give one example of an approximation you trust and state its domain.</li><li>Describe how you would distinguish \"reaction is not favorable\" from \"reaction is favorable but slow.\"</li></ul><p>A strong response names particles, motion, interactions, rates, observations, and conditions. If one of those is absent, improve the explanation.</p>",
    "heading": "Self-explanation prompts",
    "major": true
   },
   {
    "body": "<p><b>Absolute zero:</b> <i>0 K</i>, the lower limit of thermodynamic temperature. It does not imply complete absence of quantum motion.</p><p><b>Activation barrier:</b> Energy or pathway constraint that reactants must overcome before a reaction proceeds readily.</p><p><b>Angstrom ( Angstrom):</b> A length unit equal to <i>10<sup>−10</sup> m</i>, useful for atomic dimensions.</p><p><b>Approximation:</b> A representation that neglects selected effects while achieving adequate accuracy within a stated domain.</p><p><b>Atom:</b> A basic unit of an element, consisting of a nucleus and electrons, that retains elemental identity in ordinary chemical reactions.</p><p><b>Brownian motion:</b> Irregular movement of a small suspended particle caused by fluctuating molecular impacts from the surrounding fluid.</p><p><b>Chemical reaction:</b> A process that changes atomic associations or bonding to form new chemical species.</p><p><b>Condensation:</b> Transfer of particles from gas to liquid; at a surface it occurs concurrently with evaporation.</p><p><b>Conformation:</b> One of the shapes a molecule can adopt through rotations and flexing without changing its bond connectivity.</p><p><b>Crystal lattice:</b> A repeating, long-range arrangement of atoms, ions, or molecules in a solid.</p><p><b>Diffraction:</b> Direction-dependent wave reinforcement and cancellation caused by scattering from regularly spaced structures; used to infer crystal arrangement.</p><p><b>Diffusion:</b> Net spreading caused by random particle motion, generally smoothing concentration differences over time.</p><p><b>Dynamic equilibrium:</b> A steady macroscopic state in which opposing microscopic rates are equal.</p><p><b>Emergence:</b> Collective organization or behavior usefully described at a scale above the individual components while remaining consistent with their underlying rules.</p><p><b>Evaporation:</b> Escape of molecules from a liquid surface into the gas phase.</p><p><b>Formula unit:</b> The simplest whole-number ion ratio in an ionic compound; it does not require a discrete molecule in the solid.</p><p><b>Hydration:</b> Surrounding and stabilization of a dissolved particle by oriented water molecules.</p><p><b>Ideal gas:</b> A model of particles whose own volume and intermolecular interactions are neglected except for elastic collisions.</p><p><b>Ion:</b> An atom or group with net electric charge due to unequal numbers of protons and electrons.</p><p><b>Kinetics:</b> Study or description of process rates and pathways.</p><p><b>Macroscopic:</b> Referring to bulk, directly measurable behavior of a large particle population.</p><p><b>Measurement uncertainty:</b> Quantified range associated with finite precision and variability in a measurement.</p><p><b>Microscopic:</b> Referring to atoms, molecules, ions, or other constituents and their individual-scale behavior.</p><p><b>Model:</b> A selective representation used to explain and predict observations.</p><p><b>Molecule:</b> A distinct group of atoms held together in a particular arrangement.</p><p><b>Number density:</b> Number of particles per unit volume, <i>n=N/V</i>.</p><p><b>Partial charge:</b> Uneven electron distribution that gives parts of a neutral molecule slightly positive or negative character.</p><p><b>Polar molecule:</b> A molecule with separated regions of partial positive and partial negative charge.</p><p><b>Pressure:</b> Normal force per area; for a gas it arises microscopically from momentum transfer in wall collisions.</p><p><b>Saturated solution:</b> A solution at its equilibrium solute concentration under specified conditions. When undissolved solid is present, dissolution and crystallization occur at equal average rates.</p><p><b>Solubility:</b> Equilibrium amount of a substance that can dissolve under stated conditions.</p><p><b>Stereochemistry:</b> Three-dimensional atomic arrangement, especially differences not captured by formula and connectivity alone.</p><p><b>Sublimation:</b> Direct transfer from solid to gas; included here as a related surface process though not a central focus.</p><p><b>Supersaturated solution:</b> A metastable solution containing more dissolved solute than the usual equilibrium amount under those conditions.</p><p><b>Thermodynamics:</b> Framework describing energy, equilibrium, and which macroscopic changes are allowed or favored.</p><p><b>Vapor pressure:</b> Pressure exerted by a vapor in equilibrium with its condensed phase at a specified temperature.</p><p><b>Zero-point motion:</b> Minimum quantum motion that remains even in the lowest-energy state.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
