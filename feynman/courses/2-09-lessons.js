Feynman.add('2-09', 'lessons', [
 {
  "id": "1",
  "title": "The electric potential gradient of the atmosphere",
  "page": 5,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-09T-05-14.webp\" alt=\"Atmospheric Potential Profile · ground · electric fields couple charge separation to a global current\"></button><figcaption>Fair-weather potential rises with altitude while the downward field weakens aloft.</figcaption></figure>"
   },
   {
    "body": "<p>What does an upward increase of atmospheric potential say about the electric field and Earth's surface charge? Because field points toward decreasing potential, a potential that increases with height corresponds to a downward fair-weather field and negative charge on the ground.</p><p><b>Reasoning route.</b> Take height <i>z</i> positive upward and apply <i>E<sub>z</sub>=-dV/dz</i>. Relate the field just outside a conductor to surface charge using the outward normal. The compact relation is</p><span class=\"fl-display\">E_z=-\\frac{dV}{dz},\\quad \\sigma =\\epsilon_0 E_n</span><p><b>Meaning and evidence.</b> A representative near-surface gradient near <i>100 V m<sup>−1</sup></i> is a local fair-weather value, not a universal constant. Weather, aerosols, terrain, buildings, and time alter it. Integrating field with height, rather than multiplying a surface value by all atmospheric depth, explains why the total ionospheric potential is finite and why most change occurs low down.</p><p><b>Model audit.</b> The sign depends on coordinate and normal conventions, and disturbed weather is outside the fair-weather profile. <b>Common trap:</b> Calling the potential gradient the field without its minus sign reverses the physical direction. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Fair-weather field, potential, and sign"
   },
   {
    "body": "<p><b>Problem.</b> Potential rises <i>120 V</i> over <i>1.0 m</i> upward. Find <i>E<sub>z</sub></i>.</p><p><b>Solution.</b> <i>E<sub>z</sub>=-Δ V/Δ z=-120 V m<sup>−1</sup></i>, so the field points downward.</p><p><b>Interpretation and check.</b> The sign follows the chosen upward coordinate. Check units, sign, and whether the assumed field, current, or parcel property is local or global.</p>",
    "heading": "Worked Example 1 - Field sign",
    "kind": "example"
   },
   {
    "body": "<p>Why does an upright person not simply acquire the undisturbed potential difference between head and feet? A conducting body in contact with ground becomes nearly equipotential. Charges rearrange on it and distort nearby equipotential surfaces, replacing the original local field configuration.</p><p><b>Reasoning route.</b> Apply the conductor boundary condition: tangential electric field vanishes and the body-ground system has nearly one potential in static equilibrium. The compact relation is</p><span class=\"fl-display\">\\Delta V_{\\mathrm{body}}\\approx 0</span><p><b>Meaning and evidence.</b> The field that existed before insertion cannot be sampled without perturbation by a large conductor. This is an instance of measurement back-action in classical field problems. Field concentrates around exposed regions and induced surface charge replaces the hypothetical body-length voltage drop.</p><p><b>Model audit.</b> Finite body resistance, insulation from ground, rapid transients, and storm fields complicate the approximation. <b>Common trap:</b> Multiplying undisturbed field by a person's height assumes the field remains unchanged after the person is inserted. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Why a grounded person does not span the undisturbed air voltage"
   },
   {
    "body": "<p><b>Problem.</b> Why is <i>(100 V m<sup>−1</sup>)(1.8 m)</i> not the voltage across a grounded person's body?</p><p><b>Solution.</b> The person changes the boundary-value problem and becomes nearly equipotential with ground.</p><p><b>Interpretation and check.</b> The multiplication describes the air field before insertion, not the conductor after insertion.</p>",
    "heading": "Worked Example 2 - Undisturbed body voltage",
    "kind": "example"
   },
   {
    "body": "<p>How can atmospheric potential gradient be measured without mistaking induced charge for the ambient field? Classical instruments alternate exposure and shielding or let a collector equilibrate with local air potential, then infer charge or potential under a calibrated geometry.</p><p><b>Reasoning route.</b> Use a grounded sensing plate: exposed, it carries <i>σ=ε<sub>0</sub>E<sub>n</sub></i>; shielded by a grounded cover, its charge changes. Measure the transferred charge per area. The compact relation is</p><span class=\"fl-display\">E_n=\\frac{\\Delta Q}{\\epsilon_0 A}</span><p><b>Meaning and evidence.</b> A rotating field mill is a modern version of periodic shielding. Modulation turns a difficult static charge measurement into a repeatable current signal. A water-dropper collector sheds charged surface and approaches the air potential at its height; multiple techniques can cross-check sign and scale.</p><p><b>Model audit.</b> Calibration depends on geometry, leakage, wind, humidity, nearby objects, and space charge. <b>Common</b> <b>trap:</b> Placing two ordinary conducting probes in air does not guarantee they remain at the undisturbed local potentials. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Measuring a field that the instrument perturbs"
   },
   {
    "body": "<p><b>Problem.</b> A shielded plate of area <i>0.020 m<sup>2</sup></i> changes charge by <i>18 pC</i>. Estimate normal field.</p><p><b>Solution.</b> <i>E=Δ Q/(ε<sub>0</sub>A)≈102 V m<sup>−1</sup></i>.</p><p><b>Interpretation and check.</b> Geometry and shielding calibration determine the sign.</p>",
    "heading": "Worked Example 3 - Field-mill charge",
    "kind": "example"
   },
   {
    "body": "<p>Why does the field weaken with altitude while potential continues to rise? Conductivity increases aloft and the same small global current needs less field where conductivity is greater. Potential is the accumulated integral of field, so a weakening field can still add positive increments.</p><p><b>Reasoning route.</b> Use <i>V(z)-V(0)=-∫<sub>0</sub><sup>z</sup>E<sub>z</sub>(z')dz'</i> and compare a decreasing field profile with its area. The compact relation is</p><span class=\"fl-display\">V(z)-V(0)=-\\int_0^zE_z(z')\\,dz'</span><p><b>Meaning and evidence.</b> Most fair-weather potential change is concentrated in lower, more resistive air. At sufficiently conductive altitude, horizontal potential differences relax rapidly and an approximate equipotential upper boundary becomes useful. A total scale of hundreds of kilovolts is compatible with near-ground gradients of order one hundred volts per meter only because the gradient is not maintained unchanged to high altitude.</p><p><b>Model audit.</b> The effective upper conductor is an approximation with regional and temporal structure, not a rigid metal shell. <b>Common trap:</b> Extrapolating the surface gradient linearly through tens of kilometers grossly overestimates potential. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Vertical profile and ionospheric potential"
   },
   {
    "body": "<p><b>Problem.</b> Approximate a field that falls linearly from <i>100 V m<sup>−1</sup></i> at ground to zero at <i>8.0 km</i>. Find potential rise.</p><p><b>Solution.</b> The area of the triangle is <i>(1/2)(100)(8000)=4.0×10<sup>5</sup> V</i>.</p><p><b>Interpretation and check.</b> A decreasing profile yields hundreds of kilovolts without constant field to high altitude.</p>",
    "heading": "Worked Example 4 - Column potential",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Does upward-increasing potential mean an upward field?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Field points toward decreasing potential, so the field is downward in the chosen coordinates.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Electric currents in the atmosphere",
  "page": 8,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-09T-08-15.webp\" alt=\"Atmospheric Conduction Current · ground · electric fields couple charge separation to a global current\"></button><figcaption>Mobile ions carry a tiny conduction current; aerosols reduce mobility by scavenging small ions.</figcaption></figure>"
   },
   {
    "body": "<p>How can poorly conducting air carry a persistent current? Ionization supplies mobile positive and negative ions. Their slow drift under the fair-weather field produces a tiny current density that is nevertheless measurable.</p><p><b>Reasoning route.</b> Combine contributions <i>n<sub>s</sub>q<sub>s</sub>μ<sub>s</sub></i> <b><i>E</i></b> from each charged species and define their sum as conductivity times field. The compact relation is</p><span class=\"fl-display\">\\mathbf J=\\kappa\\mathbf E,\\quad \\kappa=\\sum_s n_s|q_s|\\mu _s</span><p><b>Meaning and evidence.</b> Both signs can contribute current in the same conventional direction because their drift velocities are opposite while their charges are opposite. If global current density varies less than local conductivity, then field magnitude varies roughly inversely with conductivity.</p><p><b>Model audit.</b> The scalar law assumes weak fields, local equilibrium mobility, and no strong convection or displacement current. <b>Common trap:</b> Saying positive and negative ion currents cancel overlooks the product of charge and opposite drift velocity. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Atmospheric Ohm's law"
   },
   {
    "body": "<p><b>Problem.</b> For <i>J=2.0 pA m<sup>−2</sup></i> and <i>E=100 V m<sup>−1</sup></i>, estimate <i>κ</i>.</p><p><b>Solution.</b> <i>κ=J/E=2.0×10<sup>−14</sup> S m<sup>−1</sup></i>.</p><p><b>Interpretation and check.</b> Air is a very weak but nonzero conductor.</p>",
    "heading": "Worked Example 5 - Conductivity",
    "kind": "example"
   },
   {
    "body": "<p>What observation showed that ground radioactivity could not be the only source of atmospheric ions? Ionization measured in balloon ascents eventually increased with altitude rather than steadily falling away from radioactive ground, pointing to penetrating radiation from above.</p><p><b>Reasoning route.</b> Use an insulated capacitor or ion chamber: measure its leakage or discharge rate at controlled voltage as a proxy for conductivity and ion production. The compact relation is</p><span class=\"fl-display\">I=-C\\frac{dV}{dt}</span><p><b>Meaning and evidence.</b> The result illustrates scientific inference from an altitude trend: a source hypothesis predicts a direction of change, and observation falsifies that prediction. Cosmic-ray secondaries sustain ion pairs even as existing ions recombine or are swept to surfaces.</p><p><b>Model audit.</b> Instrument leakage, pressure response, shielding, and radioactive material in the apparatus must be controlled. <b>Common trap:</b> One altitude point cannot distinguish a ground source from an external source; the profile and controls matter. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Ion production and cosmic-ray evidence"
   },
   {
    "body": "<p>Why can dirty air have lower electrical conductivity even when it contains many charged particles? Fast small ions are efficient charge carriers. When they attach to aerosol particles, charge is transferred to much heavier, less mobile carriers, lowering conductivity.</p><p><b>Reasoning route.</b> Compare conductivity contributions <i>n|q|μ</i> before and after attachment while allowing number density and mobility to change separately. The compact relation is</p><span class=\"fl-display\">\\kappa\\propto n\\mu</span><p><b>Meaning and evidence.</b> More charged objects do not guarantee larger current; mobility can dominate. Coastal spray, dust, smoke, pollution, humidity, and nucleation alter the carrier population. At roughly common fair-weather current, a conductivity reduction produces a larger potential gradient near the surface.</p><p><b>Model audit.</b> Recombination, multiple charging, aerosol size spectra, ventilation, and radon sources require fuller balance equations. <b>Common trap:</b> Equating ion count with conductivity ignores charge magnitude and mobility. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Small ions, aerosol attachment, and mobility"
   },
   {
    "body": "<p><b>Problem.</b> At fixed current density conductivity falls by factor <i>5</i>. What happens to field?</p><p><b>Solution.</b> Ohm's law gives a fivefold field increase.</p><p><b>Interpretation and check.</b> This explains strong local gradient variability in polluted or dusty air.</p>",
    "heading": "Worked Example 6 - Aerosol effect",
    "kind": "example"
   },
   {
    "body": "<p>Why does atmospheric conductivity generally rise strongly with altitude? Cosmic-ray ionization tends to rise over important altitude ranges, and lower gas density permits ions to gain drift between less frequent collisions, increasing mobility.</p><p><b>Reasoning route.</b> Separate source density from transport mobility; both enter conductivity. Use steady current continuity to link the conductivity profile to field decline. The compact relation is</p><span class=\"fl-display\">J_z\\approx \\kappa(z)E_z(z)\\approx \\text{constant}</span><p><b>Meaning and evidence.</b> A highly conductive upper region equalizes horizontal potential on relevant timescales and supports the global-circuit approximation. The field profile and conductivity measurements offer independent estimates of column current and resistance.</p><p><b>Model audit.</b> At very high altitude, composition, solar ionization, magnetic fields, and time variability complicate a simple scalar column. <b>Common trap:</b> Attributing the full increase to ion count alone misses mobility and pressure effects. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Altitude, mean free path, and conductivity"
   },
   {
    "body": "<p>How can a minuscule current per square meter add to a large global current? Earth has enormous area. Integrating fair-weather current density across the applicable area yields a total of order kiloamperes and, with hundreds of kilovolts, substantial global electrical power.</p><p><b>Reasoning route.</b> Compute <i>I=∫ J<sub>n</sub> dA</i>, then <i>P=VI</i>, while excluding or separately treating disturbed-weather generator regions. The compact relation is</p><span class=\"fl-display\">I_{\\mathrm{global}}=\\int J_n\\,dA,\\quad  P\\approx  V_I I</span><p><b>Meaning and evidence.</b> Large power does not mean it is easily harvested locally: local current density is extremely small and any collector perturbs the field. Without a generator, Earth's charge would relax on a short timescale compared with the persistence of atmospheric electricity.</p><p><b>Model audit.</b> Current density is nonuniform; Earth area, fair-weather fraction, and simultaneous storm activity are time dependent. <b>Common trap:</b> Multiplying global voltage by a local electrode current and calling it an available power source ignores internal column resistance and perturbation. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "From tiny current density to global power"
   },
   {
    "body": "<p><b>Problem.</b> Use <i>V=4.0×10<sup>5</sup> V</i> and <i>I=1.8×10<sup>3</sup> A</i>.</p><p><b>Solution.</b> <i>P=VI=7.2×10<sup>8</sup> W</i>, or <i>720 MW</i>.</p><p><b>Interpretation and check.</b> Global power coexists with tiny locally collectible current density.</p>",
    "heading": "Worked Example 7 - Global power",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why can positive and negative ions add rather than cancel in current?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Their charge signs and drift directions both reverse, leaving charge times velocity in the same conventional-current direction.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Origin of the atmospheric currents",
  "page": 11,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-09T-11-16.webp\" alt=\"Global Electric Circuit · ground · electric fields couple charge separation to a global current\"></button><figcaption>Thunderstorms charge the conducting upper atmosphere while fair-weather regions return current to Earth.</figcaption></figure>"
   },
   {
    "body": "<p>What closes the fair-weather current loop? Electrified storms act as generators that transfer negative charge toward Earth and positive charge toward the conducting upper atmosphere. Fair-weather columns provide distributed return conduction.</p><p><b>Reasoning route.</b> Draw a circuit with Earth and upper atmosphere as approximate nodes, thunderstorm generators in parallel, and many fair-weather resistive columns in parallel. The compact relation is</p><span class=\"fl-display\">\\sum I_{\\mathrm{storm}}\\approx \\sum I_{\\mathrm{fair}}</span><p><b>Meaning and evidence.</b> Lightning is not simply discharging the fair-weather field; dominant negative cloud-to-ground events help maintain Earth's negative charge while storm currents also feed the upper node. A universal-time daily variation over oceans correlates with the changing global distribution of thunderstorm activity.</p><p><b>Model audit.</b> The circuit is distributed, dynamic, and leaky; sprites, precipitation currents, solar influences, and regional conductivity add pathways. <b>Common trap:</b> Treating one local storm as the entire battery ignores simultaneous global generators and return paths. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "The global electric circuit"
   },
   {
    "body": "<p><b>Problem.</b> A storm rebuilds <i>20 C</i> in <i>5 s</i>. Estimate current.</p><p><b>Solution.</b> <i>I~Δ Q/Δ t=4 A</i>.</p><p><b>Interpretation and check.</b> A viable charge-separation model must sustain amperes, not merely a detectable charge.</p>",
    "heading": "Worked Example 10 - Storm current",
    "kind": "example"
   },
   {
    "body": "<p>Why is a daily variation synchronized by universal rather than local time revealing? If the upper atmosphere conducts laterally, its potential varies globally. The summed thunderstorm activity across longitudes can then modulate fair-weather current everywhere with a common universal-time phase.</p><p><b>Reasoning route.</b> Compare predictions: a local solar mechanism should track local time, whereas a shared global potential should show synchronized universal-time behavior across remote clean sites. The compact relation is</p><span class=\"fl-display\">J_{\\mathrm{fair}}(t)\\approx \\frac{V_I(t)}{R_{\\mathrm{column}}A}</span><p><b>Meaning and evidence.</b> Correlation does not alone prove every circuit detail, but the phase coherence supports a global connection rather than independent local batteries. Oceanic measurements reduce aerosol and local-source noise, making the common daily curve easier to identify.</p><p><b>Model audit.</b> Column resistance still varies locally, and modern data show meteorological and solar-terrestrial contributions beyond a single curve. <b>Common trap:</b> Confusing synchronized universal time with simultaneous local afternoon ignores longitude. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Universal time as evidence for a shared upper node"
   },
   {
    "body": "<p><b>Question.</b> Would a purely local solar-day mechanism peak at the same universal time everywhere?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Universal-time synchronization suggests coupling through a shared upper-atmosphere potential and global generator distribution.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Thunderstorms",
  "page": 13,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-09T-13-15.webp\" alt=\"Thundercloud Charge Layers · ground · electric fields couple charge separation to a global current\"></button><figcaption>A storm cell evolves from moist updraft to mixed mature flow and a precipitation-driven downdraft.</figcaption></figure>"
   },
   {
    "body": "<p>Why can warm air below colder air remain mechanically stable? A lifted unsaturated parcel expands and cools. Stability depends on whether it becomes colder and denser than its new environment, not simply on the fact that environmental temperature decreases with height.</p><p><b>Reasoning route.</b> Compare environmental lapse rate with the parcel's dry adiabatic lapse rate using a small vertical displacement and buoyancy sign. The compact relation is</p><span class=\"fl-display\">\\Gamma_{\\mathrm{env}}=-\\frac{dT_{\\mathrm{env}}}{dz},\\quad \\Gamma_d\\approx \\frac g{c_p}</span><p><b>Meaning and evidence.</b> If the environment cools more slowly with height than a dry parcel, the lifted parcel is cooler and returns downward; the stratification is stable to dry convection. Potential temperature provides a compact modern stability diagnostic, but the parcel comparison captures the core physics.</p><p><b>Model audit.</b> Water phase change, entrainment, radiation, wind shear, and pressure dependence complicate the ideal reversible parcel. <b>Common trap:</b> Calling any decrease of temperature with height unstable ignores adiabatic cooling. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Dry adiabatic stability"
   },
   {
    "body": "<p><b>Problem.</b> Environment cools <i>6 K km<sup>−1</sup></i>; a dry parcel cools <i>9.8 K km<sup>−1</sup></i>. Is a lifted parcel buoyant?</p><p><b>Solution.</b> It becomes colder than its environment and tends to sink, so the layer is dry stable.</p><p><b>Interpretation and check.</b> Compare parcel and environment at the same new altitude.</p>",
    "heading": "Worked Example 8 - Dry stability",
    "kind": "example"
   },
   {
    "body": "<p>Why can saturated rising air remain buoyant to great altitude? Condensation releases latent heat, so a saturated parcel cools more slowly with ascent than a dry parcel. In a suitable environment it remains warmer and less dense, sustaining upward acceleration.</p><p><b>Reasoning route.</b> Compare environmental lapse rate with a moist adiabatic parcel curve and include condensation energy qualitatively in the first-law balance. The compact relation is</p><span class=\"fl-display\">\\Gamma_m&lt;\\Gamma_d</span><p><b>Meaning and evidence.</b> Moist instability powers deep cloud growth once lifting reaches saturation and free convection; it is not a violation of energy conservation because solar heating and water's phase energy supply the cycle. Rapid updrafts carry droplets and ice upward until particle fall speed or changing flow permits precipitation.</p><p><b>Model audit.</b> Moist lapse rate varies with temperature and pressure; irreversible mixing means real parcels are not perfectly adiabatic. <b>Common trap:</b> Treating moist and dry parcels with the same cooling rate removes the main thunderstorm energy source. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Moist convection and latent heat"
   },
   {
    "body": "<p>Why are real cloud updraft temperatures lower than a simple moist-adiabatic prediction? Rising cloud air draws in environmental air from its sides. Mixing can cool and dry the updraft, reduce buoyancy, evaporate droplets, and change its thermodynamic path.</p><p><b>Reasoning route.</b> Write a qualitative mixture budget for heat and water content; increasing entrained fraction pulls parcel properties toward the environment. The compact relation is</p><span class=\"fl-display\">\\chi _{\\mathrm{mix}}=(1-f)\\chi _{\\mathrm{cloud}}+f\\chi _{\\mathrm{env}}</span><p><b>Meaning and evidence.</b> Entrainment links cloud dynamics to geometry and turbulence. A narrow plume can mix proportionally more boundary air than a broad protected core. Measured in-cloud temperature profiles lie closer to environmental values than an unmixed saturated ascent predicts.</p><p><b>Model audit.</b> Mixing is spatially intermittent and involves momentum as well as scalar properties; one fraction is a teaching model. <b>Common trap:</b> Using one material parcel for both the updraft and later downdraft creates a false perpetual-motion puzzle. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Entrainment corrects the isolated-parcel picture"
   },
   {
    "body": "<p><b>Problem.</b> A cloud property is <i>20</i> units, environment <i>10</i>, and entrained fraction <i>0.30</i>. Find mixture.</p><p><b>Solution.</b> <i>(0.70)(20)+(0.30)(10)=17</i> units.</p><p><b>Interpretation and check.</b> Mixing pulls the updraft toward environmental conditions.</p>",
    "heading": "Worked Example 9 - Entrainment mix",
    "kind": "example"
   },
   {
    "body": "<p>How do updraft, ice growth, precipitation, downdraft, and anvil stage fit one evolving cell? A developing cell is updraft dominated; a mature cell contains strong rising and falling regions as precipitation forms; a dissipating cell loses the warm inflow while downdraft and high ice remnants persist.</p><p><b>Reasoning route.</b> Track mass, buoyancy, phase changes, and hydrometeor loading through time rather than treating the cloud as a static object. The compact relation is</p><span class=\"fl-display\">\\frac{dM_{\\mathrm{cell}}}{dt}=\\dot M_{\\mathrm{in}}-\\dot M_{\\mathrm{out}}</span><p><b>Meaning and evidence.</b> Falling ice and rain help initiate descending flow; entrained high-altitude air can become negatively buoyant as it descends. Surface outflow produces the cool gust front preceding rain. The appearance of precipitation, strong downdraft, and major electrification are temporally linked in the mature phase.</p><p><b>Model audit.</b> Multicell storms, supercells, shear, rotation, terrain, and mesoscale organization extend beyond a single isolated cell. <b>Common trap:</b> Assuming a cell's updraft and downdraft contain identical unmixed air obscures the mass replacement and energy source. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Storm-cell life cycle"
   },
   {
    "body": "<p><b>Question.</b> Is warm-below-cold automatically convectively unstable?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Compare a displaced parcel's adiabatic temperature with its environment at the new height.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The mechanism of charge separation",
  "page": 16,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-09T-16-13.webp\" alt=\"Droplet Charge Separation · ground · electric fields couple charge separation to a global current\"></button><figcaption>Polarized hydrometeors and selective ion capture illustrate one route to vertical charge separation.</figcaption></figure>"
   },
   {
    "body": "<p>What charge structure must a viable storm generator reproduce? A common mature pattern has main positive charge aloft, main negative charge lower down, and sometimes a smaller positive pocket near cloud base. Lightning transfers tens of coulombs and the field can recover over seconds.</p><p><b>Reasoning route.</b> Infer an effective charging current from transferred charge divided by recharge time, while recognizing that an exponential recovery has a time constant rather than a fixed stroke interval. The compact relation is</p><span class=\"fl-display\">I_{\\mathrm{generator}}\\sim\\frac{\\Delta Q}{\\Delta t}</span><p><b>Meaning and evidence.</b> A model must get sign, altitude, magnitude, and rapid replenishment right. Explaining only that some separation is possible is not sufficient. Far-field electric measurements track a storm's changing dipole moment through sudden discharge and gradual recharge.</p><p><b>Model audit.</b> Charge architecture varies among storms and stages; modern observations contain more layers and mechanisms than one schematic. <b>Common trap:</b> Equating a five-second recovery time with an exactly periodic five-second lightning clock confuses relaxation with triggering. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Observed cloud charge layers and generator current"
   },
   {
    "body": "<p>How can a pre-existing field bias which ions a falling particle collects? A conducting or polarizable drop or ice particle acquires induced opposite poles. Aerodynamic flow and ion mobility can make attachment selective, giving the falling particle one sign and leaving the other sign for updraft transport.</p><p><b>Reasoning route.</b> Determine induced polarity from the ambient field, then compare electrostatic attraction or repulsion with the relative airflow around a descending particle. The compact relation is</p><span class=\"fl-display\">\\mathbf p=\\alpha \\mathbf E</span><p><b>Meaning and evidence.</b> The Wilson-style mechanism is valuable because it predicts a sign, but a complete cloud theory must also supply enough ions and explain feedback at much larger storm fields. Field enhancement around curved particles may enable local corona or avalanche ion production once separation has begun.</p><p><b>Model audit.</b> Real thunderstorm charging is now understood to involve important ice-particle collisions and temperature-dependent microphysics; a historical single mechanism is not complete. <b>Common trap:</b> A visually plausible laboratory water-stream effect is not automatically the operative in-cloud mechanism. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Polarized hydrometeors and selective capture"
   },
   {
    "body": "<p>What turns a qualitative story into a testable storm-electrification model? A model must predict sign, charge rate, altitude layers, dependence on temperature and phase, particle-size sorting, and response to field, while respecting limited ion supply.</p><p><b>Reasoning route.</b> Write a charge continuity budget for each particle class and couple it to measured vertical velocities, collision rates, and electric-field evolution. The compact relation is</p><span class=\"fl-display\">\\frac{\\partial \\rho _q}{\\partial  t}+\\nabla \\cdot \\mathbf J_q=S_q</span><p><b>Meaning and evidence.</b> Historical breaking-drop ideas fail when predicted sign or required liquid phase disagrees with storms. A limited mechanism can still teach which experimental discriminants matter. Laboratory collision experiments, instrumented balloons, radar hydrometeor classification, and in situ field measurements constrain different pieces of the budget.</p><p><b>Model audit.</b> No small set of bulk variables captures all turbulence, mixed-phase chemistry, and stochastic discharge initiation. <b>Common trap:</b> Adding ad hoc mechanisms until a sign matches, without checking current magnitude and resource depletion, is not an explanation. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "How to judge charge-separation theories"
   },
   {
    "body": "<p>In a simplified cloud model, collisions separate <span class=\"fl-inline\">50\\,\\mathrm{pC}</span> per successful encounter. Only one encounter in five ultimately carries the charges to different layers. How many encounters per second would maintain a separation current of <span class=\"fl-inline\">2.0\\,\\mathrm A</span>?</p><p>The current counts the magnitude of positive charge delivered to one layer per second. The equal negative charge delivered to the other layer records the same separation event. Counting both would double the inferred current.</p><span class=\"fl-display\">q_{\\rm eff}=0.20(50\\times10^{-12}\\,\\mathrm C)=1.0\\times10^{-11}\\,\\mathrm C.</span><span class=\"fl-display\">\\dot N=\\frac{I}{q_{\\rm eff}}=2.0\\times10^{11}\\,\\mathrm{s^{-1}}.</span><p>A measured rate of <span class=\"fl-inline\">10^{10}</span> such encounters per second would account for only <span class=\"fl-inline\">0.10\\,\\mathrm A</span>. The proposed microscopic mechanism could have the correct charge sign yet supply just five percent of the required current. This calculation tests a hypothetical rate model, and real clouds require spatially resolved measurements.</p>",
    "heading": "Worked example - Can a proposed charge carrier supply the storm current?",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Is getting the observed charge sign enough to validate a storm electrification theory?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. It must also supply charge magnitude, rate, altitude structure, phase dependence, and ion resources.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Lightning",
  "page": 18,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/2-09T-18-14.webp\" alt=\"Lightning Leader Return · ground · leader / return · electric fields couple charge separation to a global current\"></button><figcaption>A stepped leader prepares a channel; upward attachment and a bright return stroke complete the discharge.</figcaption></figure>"
   },
   {
    "body": "<p>What happens before the bright cloud-to-ground return stroke? A relatively faint negatively charged leader advances downward in discrete steps, pauses, branches, and ionizes a conducting path. Near ground, upward connecting discharges can rise from objects.</p><p><b>Reasoning route.</b> Separate propagation of the leader tip from later current through the completed channel; use time-resolved images to reconstruct direction and step timing. The compact relation is</p><span class=\"fl-display\">v_{\\mathrm{step}}\\sim\\frac{\\ell_{\\mathrm{step}}}{\\Delta t_{\\mathrm{step}}}</span><p><b>Meaning and evidence.</b> The leader is a channel-building phase. Its branching records competition among locally enhanced field paths, and tall sharp objects favor upward attachment. A characteristic step length near tens of meters and pauses near tens of microseconds imply very fast intermittent propagation.</p><p><b>Model audit.</b> Values vary widely with flash type, polarity, altitude, and atmospheric conditions; the chapter's numbers are representative. <b>Common trap:</b> Calling the first faint downward event the bright visible return stroke reverses the sequence. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Stepped leader and channel preparation"
   },
   {
    "body": "<p><b>Problem.</b> A leader step of <i>50 m</i> occurs over <i>1.0 μ s</i>. Find step speed.</p><p><b>Solution.</b> Convert the moving time to seconds before dividing.</p><span class=\"fl-display\">v_{\\rm step}=\\frac{50\\,\\mathrm m}{1.0\\times10^{-6}\\,\\mathrm s}=5.0\\times10^7\\,\\mathrm{m/s}.</span><p>This is about one sixth of the speed of light. A camera that averages over pauses between steps would report a much smaller speed. For example, if the leader paused for <span class=\"fl-inline\">49\\,\\mu\\mathrm s</span> after each such step, the average would be <span class=\"fl-inline\">50\\,\\mathrm m/(50\\,\\mu\\mathrm s)=10^6\\,\\mathrm{m/s}</span>. The two measurements cover different intervals.</p>",
    "heading": "Worked Example 11 - Leader speed",
    "kind": "example"
   },
   {
    "body": "<p>Why does the brightest motion appear to travel upward after ground connection? Once a conducting path connects cloud and ground, discharge begins near the attachment point and a high-current wave of channel neutralization propagates upward, producing intense light and heating.</p><p><b>Reasoning route.</b> Track which channel segment changes current and luminosity first rather than following individual electrons as though they travel the full channel instantly. The compact relation is</p><span class=\"fl-display\">\\Delta Q=\\int I(t)\\,dt</span><p><b>Meaning and evidence.</b> Peak current and total transferred charge describe different features of the pulse. Rapid heating expands air and launches the acoustic wave heard as thunder. Time-resolved photographs show the bright front progressing from ground toward cloud along the leader path.</p><p><b>Model audit.</b> Channel electrodynamics, distributed resistance, inductance, radiation, and shock-wave formation require more than a lumped wire analogy. <b>Common trap:</b> The apparent upward luminous front does not mean negative cloud charge is being transported upward from Earth. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Return stroke, current, and thunder"
   },
   {
    "body": "<p><b>Problem.</b> A triangular current pulse peaks at <i>20 kA</i> and lasts <i>2.0 ms</i>. Estimate charge.</p><p><b>Solution.</b> Current is the rate of charge transfer, so the charge magnitude is the area of the positive current pulse. A triangle occupies half the area of a rectangle of the same height and base.</p><span class=\"fl-display\">Q=\\tfrac12 I_{\\rm peak}\\Delta t=\\tfrac12(20{,}000\\,\\mathrm A)(0.0020\\,\\mathrm s)=20\\,\\mathrm C.</span><p>A rectangular pulse at that same peak for the full duration would transfer 40 C. A current trace tells us something a peak reading alone cannot.</p>",
    "heading": "Worked Example 12 - Stroke charge",
    "kind": "example"
   },
   {
    "body": "<p>Why can one visible flash flicker several times along nearly the same path? After a return stroke, residual ionization makes the old channel easier to reuse. A faster dart leader can descend more continuously, followed by another return stroke. Branch connections determine which paths brighten.</p><p><b>Reasoning route.</b> Treat a flash as a sequence of leader-return pairs rather than one continuous current. Use optical timing and current records to count strokes. The compact relation is</p><span class=\"fl-display\">Q_{\\mathrm{flash}}=\\sum_k\\int I_k(t)\\,dt</span><p><b>Meaning and evidence.</b> A branch that does not reach ground may brighten in an apparently downward direction as charge empties after the return front passes its junction. Another stroke may later choose a different grounded branch. Rotating or streak-camera images separate repeated luminous events in time and demonstrate path reuse.</p><p><b>Model audit.</b> Continuing current, recoil leaders, intracloud activity, and positive lightning add variants beyond the basic negative downward flash. <b>Common trap:</b> Counting one photographed channel as one current pulse ignores multiple strokes too close for unaided vision. Before accepting a result, identify the measured quantity, the inferred quantity, the sign convention, and the spatial or temporal scale over which the approximation is used.</p>",
    "heading": "Dart leaders, repeated strokes, and branches"
   },
   {
    "body": "<p><b>Question.</b> Does the bright return stroke initially travel from cloud to ground?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> The prepared leader travels downward, but after attachment the bright return-stroke front propagates upward along the channel.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 20,
  "groups": [
   {
    "body": "<p>Earth and the conductive upper atmosphere form approximate electrical nodes separated by a resistive, ionized gas. Fair-weather columns leak charge downward. Storms, electrified shower clouds, and lightning-related currents replenish the separation. That circuit analogy is useful only when its distributed nature remains visible: resistance varies with altitude and aerosol, generators occupy limited regions, and both nodes and paths change with time.</p><p>The weather machine supplies the generator. Solar heating and water phase changes create buoyancy; entrainment and precipitation organize updrafts and downdrafts; mixed-phase collisions and field-biased particle processes separate charge. Once fields become large enough, ionization can run away along local paths. The stepped leader is not the main bright pulse: it prepares a channel. Upward attachment completes the connection, and a return-stroke front rapidly changes current and temperature along that path. Residual ionization permits repeated strokes.</p>",
    "heading": "Synthesis: a planet-sized leaky capacitor with weather generators"
   },
   {
    "body": "<p><b>Misconception: a fair-weather field offers one hundred volts per meter as an ordinary power outlet.</b> The available local current density is extremely small, collection perturbs the field, and the column has enormous effective resistance.</p><p><b>Misconception: a person outdoors must have hundreds of volts across the body.</b> A grounded conducting body rearranges charge and distorts the field, becoming nearly equipotential.</p><p><b>Misconception: dirty air conducts better because it has more charged dust.</b> Capturing mobile small ions on slow aerosol can reduce conductivity.</p><p><b>Misconception: lightning merely drains Earth's fair-weather charge.</b> Dominant storm charging and negative cloud-to-ground transfer participate in maintaining the global circuit.</p><p><b>Misconception: warm lower air always rises indefinitely.</b> Parcel cooling and environmental lapse rate determine buoyancy; moisture and entrainment change the comparison.</p><p><b>Misconception: one elegant polarization story completely explains thunderstorms.</b> Modern cloud electrification is mixed-phase, collision-driven, turbulent, and variable. Historical mechanisms are valuable hypotheses, not final closure.</p><p><b>Misconception: lightning is one downward bolt.</b> A flash can contain a downward leader, upward return stroke, later dart leaders, repeated strokes, branches, and upward attachments.</p>",
    "heading": "Misconceptions and repairs",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 21,
  "groups": [
   {
    "body": "<ul><li>Fair-weather potential generally increases upward near ground, so the electric field points downward and Earth is negatively charged.</li><li>Conductors distort the field they are meant to probe; calibrated shielding or equilibration methods are required.</li><li>Ion drift produces <b><i>J</i></b> <i>=κ</i> <b><i>E</i></b>. Cosmic rays replenish ions; aerosol attachment reduces mobility.</li><li>Increasing conductivity aloft weakens the field while the integrated potential approaches a global upper-atmosphere value.</li><li>Tiny current density integrated over Earth yields a large total current and requires continuous storm generation.</li><li>Universal-time variation supports a laterally connected upper node driven by global thunderstorm activity.</li><li>Dry and moist parcel lapse rates, latent heat, entrainment, precipitation, and downdrafts control a storm cell's evolution.</li><li>A viable charge-separation model must match sign, layer height, current magnitude, and rapid recharge.</li><li>A stepped leader prepares a path; upward attachment permits a bright return stroke; dart leaders reuse the channel.</li><li>Charge transfer is the time integral of current, not peak current multiplied by an arbitrary flash duration.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">E_z=-\\frac{dV}{dz},\\quad  V(z)-V(0)=-\\int_0^z E_z(z')\\,dz'</span><span class=\"fl-display\">\\sigma =\\epsilon_0 E_n,\\quad \\mathbf J=\\kappa\\mathbf E,\\quad\\kappa=\\sum_s n_s|q_s|\\mu _s</span><span class=\"fl-display\">I=\\int\\mathbf J\\cdot  d\\mathbf A,\\quad P=VI</span><span class=\"fl-display\">\\Gamma_\\mathrm{env}=-\\frac{dT_\\mathrm{env}}{dz},\\quad\\Gamma_d\\approx\\frac{g}{c_p},\\quad\\Gamma_m&lt;\\Gamma_d</span><span class=\"fl-display\">I_\\mathrm{generator}\\sim\\frac{\\Delta Q}{\\Delta t},\\quad\\Delta Q=\\int I(t)\\,dt</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<p><b>Aerosol ion:</b> A comparatively large, slow charged particle formed when small ions attach to dust, salt, smoke, or droplets. <b>Conductivity:</b> Proportionality between current density and electric field in the weak-field drift regime. <b>Cosmic rays:</b> High-energy particles and secondaries that ionize the atmosphere. <b>Dart leader:</b> A fast later leader that often reuses a prior lightning channel. <b>Entrainment:</b> Mixing of environmental air into an updraft. <b>Environmental lapse rate:</b> Observed temperature decrease with altitude. <b>Fair-weather current:</b> Weak conduction current outside disturbed storm regions. <b>Field mill:</b> A modulated shielding instrument that infers electric field from induced charge. <b>Global electric circuit:</b> Distributed current system linking storm generators, conductive upper atmosphere, fair-weather columns, and Earth. <b>Hydrometeor:</b> A cloud or precipitation particle such as a droplet, ice crystal, graupel, or hail. <b>Moist adiabatic lapse rate:</b> Cooling rate of a saturated rising parcel when condensation releases latent heat. <b>Return stroke:</b> Bright high-current lightning phase propagating upward after attachment. <b>Stepped leader:</b> Intermittent channel-forming lightning precursor. <b>Upward attachment:</b> Discharge rising from ground or an object to meet a descending leader.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
