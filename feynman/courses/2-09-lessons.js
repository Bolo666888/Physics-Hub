Feynman.add('2-09', 'lessons', [
 {
  "id": "1",
  "title": "The electric potential gradient of the atmosphere",
  "page": 5,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"478\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii09-column.svg\" alt=\"In the linear-field example, the downward field falls from 100 volts per metre at the ground to zero at eight kilometres. Potential rises from zero to 400 kilovolts. At four kilometres the modeled rise is already 300 kilovolts.\"></button><figcaption>In the worked model the field magnitude falls linearly with height. The white dots mark 4 km, where the field has halved and three quarters of the total potential rise has accumulated.</figcaption></figure>"
   },
   {
    "body": "<p>Choose <span class=\"fl-inline\">z</span> positive upward and set the potential of a flat conducting ground to zero. A small vertical displacement obeys <span class=\"fl-inline\">dV=-E_z\\,dz</span>. A pillbox straddling the ground has zero field on its inner face. The flux through the outer face fixes the local surface charge.</p><span class=\"fl-display\">E_z=-\\frac{dV}{dz},\\quad \\sigma =\\epsilon_0 E_n</span><p>Here the outward normal from the ground is <span class=\"fl-inline\">+\\hat{\\mathbf z}</span>. A potential that increases with height gives <span class=\"fl-inline\">E_n=E_z&lt;0</span>, so the field points down and the ground charge is negative. For the illustrative gradient <span class=\"fl-inline\">+100\\,\\mathrm{V/m}</span>,</p><span class=\"fl-display\">\\sigma\\simeq(8.85\\times10^{-12})(-100)\\,\\mathrm{C/m^2}</span><span class=\"fl-display\">=-8.85\\times10^{-10}\\,\\mathrm{C/m^2}.</span><p>This is a local fair-weather estimate. Terrain, nearby structures, suspended particles and weather can change both the strength and the direction. To obtain a column voltage one needs the field throughout the column.</p>",
    "heading": "Fair-weather field, potential, and sign"
   },
   {
    "body": "<p><b>Problem.</b> Moving <span class=\"fl-inline\">1.0\\,\\mathrm m</span> upward in fair-weather air raises the potential by <span class=\"fl-inline\">120\\,\\mathrm V</span>. Take <span class=\"fl-inline\">+z</span> upward. Find the average vertical electric field.</p><p><b>Solution.</b> The relation <span class=\"fl-inline\">dV=-\\mathbf E\\cdot d\\boldsymbol\\ell</span> gives the potential change when moving along a path. On this vertical path only <span class=\"fl-inline\">E_z</span> enters, so</p><span class=\"fl-display\">\\overline E_z=-\\frac{\\Delta V}{\\Delta z}=-120\\,\\mathrm{V/m}.</span><p>The negative component means the field points downward. A positive test charge would be pushed toward lower potential. Reversing the path changes both differences in the ratio and leaves the field unchanged.</p>",
    "heading": "Worked Example 1 - Field sign",
    "kind": "example"
   },
   {
    "body": "<p>Before inserting an object, the voltage between two air points separated vertically by <span class=\"fl-inline\">h</span> in a uniform downward field of magnitude <span class=\"fl-inline\">E_0</span> is <span class=\"fl-inline\">E_0h</span>. Now replace the intervening region by a grounded conducting body. Mobile charges rearrange until the electric field in the conductor vanishes at electrostatic equilibrium.</p><p>A path between two points inside this ideal conductor has zero integral of the electric field. In the approximation of a grounded person as such a conductor,</p><span class=\"fl-display\">\\Delta V_{\\mathrm{body}}\\approx 0</span><p>The field outside has changed as well. Equipotentials bend around the body, and the normal field can become stronger near an exposed surface. The original voltage difference between air points and the new potential difference along the body belong to different boundary-value problems. Finite conductivity, insulation from the ground and rapidly varying fields limit this static approximation.</p>",
    "heading": "The field around a grounded object"
   },
   {
    "body": "<p><b>Problem.</b> Undisturbed air has a downward field of <span class=\"fl-inline\">100\\,\\mathrm{V/m}</span>. What potential difference exists between two points separated vertically by <span class=\"fl-inline\">1.8\\,\\mathrm m</span>? Why does that calculation change when a grounded person occupies the space?</p><p><b>Solution.</b> Before insertion, the higher point is above the lower one in potential by</p><span class=\"fl-display\">V_{\\rm high}-V_{\\rm low}=(100\\,\\mathrm{V/m})(1.8\\,\\mathrm m)=180\\,\\mathrm V.</span><p>Now model the person as a grounded conductor in electrostatic equilibrium. Mobile charge redistributes on the surface, changing the surrounding field. The conductor is nearly at ground potential throughout, so the original two-point difference in empty air cannot be assigned to the head and feet.</p>",
    "heading": "Worked Example 2 - Undisturbed body voltage",
    "kind": "example"
   },
   {
    "body": "<p>A grounded metal probe changes the field it samples. A field mill uses a repeatable change in the boundary instead. Expose a grounded plate of area <span class=\"fl-inline\">A</span> to a nearly uniform normal field, then cover it with a grounded shield. Define <span class=\"fl-inline\">\\Delta Q</span> as the charge on the sensing face when exposed minus its charge when shielded.</p><p>If the covered field is negligible, the difference is <span class=\"fl-inline\">\\Delta Q\\simeq A\\epsilon_0 E_n</span>. In the ideal flat-plate limit,</p><span class=\"fl-display\">E_n=\\frac{\\Delta Q}{\\epsilon_0 A}</span><p>The measured current can be integrated over the opening part of a cycle to obtain <span class=\"fl-inline\">\\Delta Q</span>. Closing the shield reverses the current. Integrating over the full cycle would cancel the signal if the field is constant.</p><p>Edges, incomplete shielding and nearby objects alter the effective area. Calibration also has to distinguish charge from the intended exposure from leakage. A water-dropper collector approaches the local air potential by shedding charged drops. Comparing measurements made by different methods can help expose a sign or geometric error.</p>",
    "heading": "Measuring a field that the instrument perturbs"
   },
   {
    "body": "<p><b>Problem.</b> A field mill alternately shields and exposes a plate of area <span class=\"fl-inline\">0.020\\,\\mathrm{m^2}</span>. The measured charge change has magnitude <span class=\"fl-inline\">18\\,\\mathrm{pC}</span>. Estimate the normal field in the ideal flat-plate limit.</p><p><b>Solution.</b> Just outside a conductor, <span class=\"fl-inline\">E_n=\\sigma/\\epsilon_0</span>. If shielding removes the field on the sensing face, then exposing it changes the surface charge density by about <span class=\"fl-inline\">|\\Delta Q|/A</span>. Convert the charge to <span class=\"fl-inline\">18\\times10^{-12}\\,\\mathrm C</span>.</p><span class=\"fl-display\">|E_n|\\simeq\\frac{|\\Delta Q|}{\\epsilon_0 A}\\simeq102\\,\\mathrm{V/m}.</span><p>The plate normal and the measured sign of the charge change set the direction. In a real instrument, edge fields and incomplete shielding change the effective area and require calibration.</p>",
    "heading": "Worked Example 3 - Field-mill charge",
    "kind": "example"
   },
   {
    "body": "<p>In a simplified vertical column with nearly steady downward current, the required field is smaller where the conductivity is greater. A downward field that weakens with height can still give an increasing potential because every increment <span class=\"fl-inline\">-E_z\\,dz</span> is positive for <span class=\"fl-inline\">dz&gt;0</span>.</p><span class=\"fl-display\">V(z)-V(0)=-\\int_0^zE_z(z')\\,dz'</span><p>For example, take <span class=\"fl-inline\">E_z=-E_0e^{-z/H}</span>. Direct integration gives</p><span class=\"fl-display\">V(z)-V(0)=E_0H(1-e^{-z/H}).</span><p>The asymptotic rise is <span class=\"fl-inline\">E_0H</span>. Near the ground, <span class=\"fl-inline\">1-e^{-z/H}\\simeq z/H</span>, so the local slope is <span class=\"fl-inline\">E_0</span>. Extrapolating that slope through many scale heights would overestimate the voltage.</p><p>In this model much of the drop occurs in the more resistive lower air. A highly conducting upper region can be approximated as an equipotential when lateral variations relax quickly compared with the changes being studied. Real atmospheric profiles vary in space and time.</p>",
    "heading": "Vertical profile and ionospheric potential"
   },
   {
    "body": "<p><b>Problem.</b> A downward electric field decreases linearly in magnitude from <span class=\"fl-inline\">100\\,\\mathrm{V/m}</span> at ground level to zero at height <span class=\"fl-inline\">8.0\\,\\mathrm{km}</span>. Find the potential rise.</p><p><b>Solution.</b> With <span class=\"fl-inline\">z</span> upward, <span class=\"fl-inline\">E_z</span> is negative. The potential rise is the area under <span class=\"fl-inline\">-E_z</span> against height. The graph is a triangle of base <span class=\"fl-inline\">8000\\,\\mathrm m</span> and height <span class=\"fl-inline\">100\\,\\mathrm{V/m}</span>.</p><span class=\"fl-display\">\\Delta V=-\\int_0^H E_z\\,dz=\\tfrac12(8000)(100)\\,\\mathrm V=4.0\\times10^5\\,\\mathrm V.</span><p>The mean field magnitude is only <span class=\"fl-inline\">50\\,\\mathrm{V/m}</span>. Extending the ground-level value through the whole column would overestimate the rise by a factor of two.</p>",
    "heading": "Worked Example 4 - Column potential",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Does upward-increasing potential mean an upward field?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. With <span class=\"fl-inline\">z</span> positive upward the vertical component is <span class=\"fl-inline\">E_z=-dV/dz</span>. If the potential increases by <span class=\"fl-inline\">100\\,\\mathrm V</span> over one meter, the average vertical field is <span class=\"fl-inline\">-100\\,\\mathrm{V/m}</span>. A positive test charge would feel a downward electric force.</p>"
   },
   {
    "heading": "Self-check · Compare two profiles with the same total voltage",
    "kind": "check",
    "body": "<p>An exponential field profile has <span class=\"fl-inline\">E_0=100\\,\\mathrm{V/m}</span> and <span class=\"fl-inline\">H=4.0\\,\\mathrm{km}</span>. Its limiting voltage rise is <span class=\"fl-inline\">400\\,\\mathrm{kV}</span>, the same as for the triangular profile in the worked example. What is the rise at <span class=\"fl-inline\">4.0\\,\\mathrm{km}</span> in each case?</p>",
    "answer": "<p>For the exponential, one scale height gives <span class=\"fl-inline\">(400\\,\\mathrm{kV})(1-e^{-1})\\approx253\\,\\mathrm{kV}</span>. For the triangular profile the field magnitude falls from <span class=\"fl-inline\">100</span> to <span class=\"fl-inline\">50\\,\\mathrm{V/m}</span> in the first four kilometers. The mean over that interval is <span class=\"fl-inline\">75\\,\\mathrm{V/m}</span>.</p><span class=\"fl-display\">(75\\,\\mathrm{V/m})(4000\\,\\mathrm m)=300\\,\\mathrm{kV}</span><p>Matching the surface gradient and the total voltage leaves room for different height profiles.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Electric currents in the atmosphere",
  "page": 8,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"472\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii09-current.svg\" alt=\"Under a downward electric field positive ions drift down and negative ions drift up. Both carry conventional current downward.\"></button><figcaption>The two signs of mobile ion drift in opposite directions. Multiplying each drift velocity by its charge gives the same direction of conventional current.</figcaption></figure>"
   },
   {
    "body": "<p>Air can conduct weakly even when it is electrically neutral overall. Let species <span class=\"fl-inline\">s</span> have number density <span class=\"fl-inline\">n_s</span>, signed charge <span class=\"fl-inline\">q_s</span> and positive mobility <span class=\"fl-inline\">\\mu_s</span>. In a weak field with negligible bulk motion its drift velocity is <span class=\"fl-inline\">\\mathbf v_s=\\operatorname{sgn}(q_s)\\mu_s\\mathbf E</span>. Hence</p><span class=\"fl-display\">\\mathbf J_s=n_sq_s\\mathbf v_s=n_s|q_s|\\mu_s\\mathbf E.</span><p>Adding the species gives</p><span class=\"fl-display\">\\mathbf J=\\kappa\\mathbf E,\\quad \\kappa=\\sum_s n_s|q_s|\\mu _s</span><p>The signs cancel within each charge–velocity product. Positive and negative ions both contribute conventional current along the electric field even though they travel in opposite directions. The sum of charges per volume can be zero at the same time.</p><p>This relation describes local conduction in the linear drift regime. Moving air carrying net charge, a strong discharge or a rapid field change can introduce other contributions. Under steady conditions with fixed current density the required electric field varies inversely with the conductivity.</p>",
    "heading": "Atmospheric Ohm's law"
   },
   {
    "body": "<p><b>Problem.</b> A fair-weather current density has magnitude <span class=\"fl-inline\">2.0\\,\\mathrm{pA/m^2}</span> where the field magnitude is <span class=\"fl-inline\">100\\,\\mathrm{V/m}</span>. Estimate the local conductivity <span class=\"fl-inline\">\\kappa</span>.</p><p><b>Solution.</b> Assuming a local ohmic response, <span class=\"fl-inline\">\\mathbf J=\\kappa\\mathbf E</span>. The current density equals <span class=\"fl-inline\">2.0\\times10^{-12}\\,\\mathrm{A/m^2}</span>, so</p><span class=\"fl-display\">\\kappa=\\frac{J}{E}=\\frac{2.0\\times10^{-12}}{100}\\,\\mathrm{S/m}=2.0\\times10^{-14}\\,\\mathrm{S/m}.</span><p>An ampere per volt is a siemens, leaving one inverse metre. The tiny conductivity accounts for how a large voltage gradient can coexist with a very small current per square metre.</p>",
    "heading": "Worked Example 5 - Conductivity",
    "kind": "example"
   },
   {
    "body": "<p>Ionization produces mobile charge pairs. An insulated capacitor of constant capacitance <span class=\"fl-inline\">C</span> provides one way to infer the resulting small current. If <span class=\"fl-inline\">I</span> is positive for charge leaving the positive plate, <span class=\"fl-inline\">Q=CV</span> and <span class=\"fl-inline\">I=-dQ/dt</span> give</p><span class=\"fl-display\">I=-C\\frac{dV}{dt}</span><p>Measure the rate of voltage decrease and subtract the loss caused by the instrument itself. For an ohmic leakage path with conductance <span class=\"fl-inline\">G</span>, the equation becomes <span class=\"fl-inline\">C\\,dV/dt=-GV</span>. Thus <span class=\"fl-inline\">\\ln[V(0)/V(t)]=Gt/C</span> for constant <span class=\"fl-inline\">G</span>. A calibrated change of slope can indicate a change in conductivity.</p><p>The altitude profile is useful evidence about the origin of ions. Radiation from the ground alone would be expected to diminish with distance. The rise in measured ionization at sufficiently high balloon altitudes points to an additional penetrating source. Cosmic-ray secondaries produce ions while recombination and collection remove them. A comparison across altitudes needs controls for pressure, shielding, instrument leakage and ionization within the apparatus.</p>",
    "heading": "Ion production and cosmic-ray evidence"
   },
   {
    "body": "<p>For one species with a fixed charge magnitude <span class=\"fl-inline\">|q|</span>, its contribution to conductivity is <span class=\"fl-inline\">n|q|\\mu</span>. Comparing two populations with the same <span class=\"fl-inline\">|q|</span> therefore gives</p><span class=\"fl-display\">\\kappa\\propto n\\mu</span><p>A small ion that attaches to a suspended particle can retain its charge but drift much more slowly. Suppose a fraction <span class=\"fl-inline\">f</span> of the carriers is transferred to particles with mobility <span class=\"fl-inline\">\\mu_a</span>. If the original mobility was <span class=\"fl-inline\">\\mu_i</span> and the number of elementary charges carried stays fixed, the relative contribution is</p><span class=\"fl-display\">\\frac{\\kappa'}{\\kappa}=(1-f)+f\\frac{\\mu_a}{\\mu_i}.</span><p>In the limit <span class=\"fl-inline\">\\mu_a\\ll\\mu_i</span> only the remaining fast fraction contributes appreciably. Dust, spray, smoke and humidity can change carrier populations as well as mobilities. Recombination and multiple charging require separate terms in the conductivity sum.</p>",
    "heading": "Small ions, aerosol attachment, and mobility"
   },
   {
    "body": "<p><b>Problem.</b> Air conductivity drops by a factor of five when ions attach to aerosols. What happens to the field if the vertical current density is held fixed?</p><p><b>Solution.</b> In a steady column with no lateral current loss the same current crosses each horizontal layer. Write <span class=\"fl-inline\">J=\\kappa_1E_1=\\kappa_2E_2</span>. If <span class=\"fl-inline\">\\kappa_2=\\kappa_1/5</span>, then</p><span class=\"fl-display\">E_2=\\frac{\\kappa_1}{\\kappa_2}E_1=5E_1.</span><p>A layer initially at <span class=\"fl-inline\">100\\,\\mathrm{V/m}</span> would require <span class=\"fl-inline\">500\\,\\mathrm{V/m}</span> to carry the same current. This mechanism can increase the local potential gradient in dusty air. If the field were held fixed instead, the current would fall fivefold.</p>",
    "heading": "Worked Example 6 - Aerosol effect",
    "kind": "example"
   },
   {
    "body": "<p>For a plane-parallel column with negligible lateral current, charge conservation gives <span class=\"fl-inline\">\\partial_t\\rho_q=-\\partial_zJ_z</span>. In a steady state without net charge accumulation the current through horizontal slices is the same.</p><span class=\"fl-display\">J_z\\approx \\kappa(z)E_z(z)\\approx \\text{constant}</span><p>The local field is <span class=\"fl-inline\">E_z=J_z/\\kappa(z)</span>. Ion production affects the concentration of carriers. The mean time between collisions also matters. In a simple drift model with collision time <span class=\"fl-inline\">\\tau</span>, balancing electric force against mean momentum loss gives <span class=\"fl-inline\">\\mu\\simeq |q|\\tau/m</span>. Less frequent collisions can therefore raise mobility even if the ion density stays fixed.</p><p>Increasing conductivity with height reduces the field needed for a given current. At sufficiently high altitude changes in composition, solar ionization and magnetic effects limit an isotropic scalar description. A varying column area would also require conserving the total current through a slice instead of the density alone.</p>",
    "heading": "Altitude, mean free path, and conductivity"
   },
   {
    "body": "<p>Take the normal for the fair-weather return current to point downward. A patch of area <span class=\"fl-inline\">dA</span> contributes <span class=\"fl-inline\">J_n\\,dA</span>. Integrate over the fair-weather region, keeping the storm generators separate. If the upper atmosphere has approximately common potential <span class=\"fl-inline\">V_I</span> relative to Earth,</p><span class=\"fl-display\">I_{\\mathrm{global}}=\\int J_n\\,dA,\\quad  P\\approx  V_I I</span><p>For example, <span class=\"fl-inline\">2\\,\\mathrm{pA/m^2}</span> over an illustrative area of <span class=\"fl-inline\">4\\times10^{14}\\,\\mathrm{m^2}</span> gives <span class=\"fl-inline\">800\\,\\mathrm A</span>. The very large area accounts for the scale of the total. The area participating and the current density vary with location and time.</p><p>At fixed current through a column, most of its power is dissipated where the voltage drop is greatest. A local collector would change the field and draw through the column resistance. The product of the global voltage and global current describes the distributed circuit.</p>",
    "heading": "From tiny current density to global power"
   },
   {
    "body": "<p><b>Problem.</b> A model of the global atmospheric circuit uses a potential difference of <span class=\"fl-inline\">4.0\\times10^5\\,\\mathrm V</span> and a total current of <span class=\"fl-inline\">1.8\\times10^3\\,\\mathrm A</span>. Estimate the electrical power.</p><p><b>Solution.</b> Every coulomb traversing the potential difference transfers <span class=\"fl-inline\">4.0\\times10^5\\,\\mathrm J</span>. The current gives the number of coulombs transferred per second, so</p><span class=\"fl-display\">P=VI=7.2\\times10^8\\,\\mathrm W=720\\,\\mathrm{MW}.</span><p>This estimate refers to the whole circuit. The return current spreads over an enormous area. For example, at <span class=\"fl-inline\">2.0\\,\\mathrm{pA/m^2}</span> a square metre carries just two trillionths of an ampere even while the global total reaches thousands of amperes.</p>",
    "heading": "Worked Example 7 - Global power",
    "kind": "example"
   },
   {
    "body": "<p><b>Question.</b> Why can positive and negative ions add rather than cancel in current?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer.</b> Take the field direction as positive. A positive ion of charge <span class=\"fl-inline\">+e</span> drifts at <span class=\"fl-inline\">+u_+</span>, and a negative ion of charge <span class=\"fl-inline\">-e</span> drifts at <span class=\"fl-inline\">-u_-</span>. Their current densities add.</p><span class=\"fl-display\">j=n_+eu_++n_-(-e)(-u_-)</span><span class=\"fl-display\">=e(n_+u_++n_-u_-).</span><p>Equal densities can cancel the net charge density while leaving a current. Each negative ion moving backward transports conventional current forward.</p>"
   },
   {
    "heading": "Self-check · Subtract instrument leakage before comparing air samples",
    "kind": "check",
    "body": "<p>An isolated <span class=\"fl-inline\">100\\,\\mathrm{pF}</span> capacitor has an initial voltage drop rate of <span class=\"fl-inline\">0.30\\,\\mathrm{V/s}</span> in one sample and <span class=\"fl-inline\">0.50\\,\\mathrm{V/s}</span> in another. The instrument alone accounts for <span class=\"fl-inline\">0.10\\,\\mathrm{V/s}</span> at the same starting voltage. What are the two air currents, and what is their ratio?</p>",
    "answer": "<p>Subtract the background rates before multiplying by <span class=\"fl-inline\">C</span>. The corrected magnitudes are</p><span class=\"fl-display\">I_1=(100\\,\\mathrm{pF})(0.20\\,\\mathrm{V/s})=20\\,\\mathrm{pA}</span><span class=\"fl-display\">I_2=(100\\,\\mathrm{pF})(0.40\\,\\mathrm{V/s})=40\\,\\mathrm{pA}.</span><p>Their ratio is <span class=\"fl-inline\">2</span>. The uncorrected ratio <span class=\"fl-inline\">5/3</span> would underestimate the change. Interpreting the ratio as a conductivity ratio also assumes the same electric field and collection geometry.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Origin of the atmospheric currents",
  "page": 11,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"440\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii09-circuit.svg\" alt=\"A storm acts as an electrical generator. Conventional current flows upward in the storm, along the upper conducting region, downward in fair-weather air and back through the Earth.\"></button><figcaption>Upward conventional current in storm regions and dispersed downward return current in fair weather complete a circuit through the upper atmosphere and Earth.</figcaption></figure>"
   },
   {
    "body": "<p>In a simple global circuit, the conducting upper atmosphere and the ground act as two nodes. Electrified storms transfer positive charge toward the upper node and negative charge toward Earth. The many fair-weather columns between the nodes conduct conventional current downward. Take <span class=\"fl-inline\">I_{\\rm storm}</span> positive into the upper reservoir and <span class=\"fl-inline\">I_{\\rm fair}</span> positive out of it.</p><span class=\"fl-display\">\\frac{dQ_{\\rm upper}}{dt}=\\sum I_{\\rm storm}-\\sum I_{\\rm fair}</span><p>When the stored charge changes slowly on the averaging interval, this gives</p><span class=\"fl-display\">\\sum I_{\\mathrm{storm}}\\approx \\sum I_{\\mathrm{fair}}</span><p>The return paths are in parallel. If an individual column has resistance <span class=\"fl-inline\">R_j</span>, its current is approximately <span class=\"fl-inline\">V_I/R_j</span> and the total return current is <span class=\"fl-inline\">V_I\\sum_j1/R_j</span>. A new conducting path increases the return current at a specified voltage.</p><p>A negative cloud-to-ground transfer can help maintain negative charge on Earth while a storm also feeds the upper reservoir. A single stroke accounts for only part of the circuit. The two-node model averages over local charge storage, precipitation currents, conductivity variations and other transient pathways.</p>",
    "heading": "The global electric circuit"
   },
   {
    "body": "<p><b>Problem.</b> A storm rebuilds <span class=\"fl-inline\">20\\,\\mathrm C</span> of separated charge in <span class=\"fl-inline\">5\\,\\mathrm s</span>. Estimate the required mean current.</p><p><b>Solution.</b> Count the change on one charge reservoir. A coulomb moved from one region to another increases the magnitude of the charge on each region, but it crosses the separating surface only once.</p><span class=\"fl-display\">I_{\\rm net}=\\frac{\\Delta Q}{\\Delta t}=\\frac{20\\,\\mathrm C}{5\\,\\mathrm s}=4\\,\\mathrm A.</span><p>A candidate separation mechanism must sustain at least this mean rate. Any simultaneous leakage demands an even larger gross separation current. A single observation of separated charge alone would give no rate.</p>",
    "heading": "Worked Example 10 - Storm current",
    "kind": "example"
   },
   {
    "body": "<p>Suppose the upper potential <span class=\"fl-inline\">V_I(t)</span> is nearly common to two distant observing stations. For a column of cross-sectional area <span class=\"fl-inline\">A</span> and resistance <span class=\"fl-inline\">R_{\\rm column}</span>, the downward current density follows from <span class=\"fl-inline\">I=V_I/R_{\\rm column}</span>.</p><span class=\"fl-display\">J_{\\mathrm{fair}}(t)\\approx \\frac{V_I(t)}{R_{\\mathrm{column}}A}</span><p>For a vertical conductivity profile with no lateral leakage, a slice has resistance <span class=\"fl-inline\">dz/[\\kappa(z)A]</span>. Thus</p><span class=\"fl-display\">R_{\\rm column}A=\\int_0^H\\frac{dz}{\\kappa(z)}.</span><p>The product <span class=\"fl-inline\">R_{\\rm column}A</span> is independent of the chosen column area for this uniform cross section. Columns with different air properties can respond with different amplitudes to the same fractional change of the upper voltage.</p><p>A local solar effect would tend to follow the clock of the Sun at each longitude. A daily variation synchronized in universal time across distant fair-weather stations supports a shared influence. Oceanic observations help reduce local disturbances. Changes of column resistance, weather and other influences still need to be separated from the remote signal.</p>",
    "heading": "Universal time as evidence for a shared upper node"
   },
   {
    "body": "<p><b>Question.</b> Would a purely local solar-day mechanism peak at the same universal time everywhere?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. Two stations <span class=\"fl-inline\">90^\\circ</span> apart in longitude reach local solar noon about six hours apart. A peak tied to local sunlight should shift in universal time between them. A common universal-time peak suggests a shared influence, such as a conducting upper atmosphere responding to the global distribution of storms. Compare many fair-weather records to reduce local effects.</p>"
   },
   {
    "heading": "Worked Example 10A · A temporary imbalance of charging and return currents",
    "kind": "example",
    "body": "<p>Model the upper reservoir by a capacitance <span class=\"fl-inline\">C</span> connected to Earth through a total resistance <span class=\"fl-inline\">R</span>. At first a steady storm current <span class=\"fl-inline\">I_0</span> maintains the voltage <span class=\"fl-inline\">V_0</span>. At <span class=\"fl-inline\">t=0</span> the current falls to <span class=\"fl-inline\">I_0/2</span>. How does the voltage respond in this model?</p><p><b>Solution.</b> Initially <span class=\"fl-inline\">V_0=I_0R</span>. The voltage cannot jump under a finite change of current. After the change, use <span class=\"fl-inline\">Q=CV</span> and subtract the return current <span class=\"fl-inline\">V/R</span> from the new supply.</p><span class=\"fl-display\">C\\frac{dV}{dt}=\\frac{I_0}{2}-\\frac{V}{R}</span><p>The new equilibrium is <span class=\"fl-inline\">V_0/2</span>. The excess <span class=\"fl-inline\">V-V_0/2</span> decays with time constant <span class=\"fl-inline\">RC</span>.</p><span class=\"fl-display\">V(t)=\\frac{V_0}{2}\\left(1+e^{-t/(RC)}\\right)</span><p>The old return current initially exceeds the new supply. As charge leaves the upper reservoir, that return current falls toward <span class=\"fl-inline\">I_0/2</span>. The result assumes fixed effective capacitance and fixed return conductance throughout the change.</p>"
   },
   {
    "heading": "Self-check · Change the return path instead",
    "kind": "check",
    "body": "<p>Restore the original steady conditions, then <b>double</b> the total return conductance and leave the storm current fixed at <span class=\"fl-inline\">I_0</span>. Is the final voltage the same as in the worked example? How do the initial return current and relaxation time differ?</p>",
    "answer": "<p>The new resistance is <span class=\"fl-inline\">R/2</span>, so the equilibrium is again <span class=\"fl-inline\">V_0/2</span>. But the voltage initially stays at <span class=\"fl-inline\">V_0</span>, giving a return current <span class=\"fl-inline\">V_0/(R/2)=2I_0</span> compared with <span class=\"fl-inline\">I_0</span> for the source change. The time constant is now <span class=\"fl-inline\">RC/2</span>.</p><span class=\"fl-display\">V(t)=\\frac{V_0}{2}\\left(1+e^{-2t/(RC)}\\right)</span><p>The same final voltage can arise from a change in the source or the return path. A time record can distinguish these cases.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Thunderstorms",
  "page": 13,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"448\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii09-lift.svg\" alt=\"At a height of one kilometre, a dry parcel has cooled by 9.8 kelvins while the environment is 6 kelvins cooler. The parcel is 3.8 kelvins colder than its surroundings.\"></button><figcaption>After the same one-kilometre ascent, the dry parcel is 3.8 K colder than the surroundings. This density difference provides a restoring force.</figcaption></figure>"
   },
   {
    "body": "<p>Displace a small dry air parcel upward. Suppose it stays close to the surrounding pressure and exchanges no heat. The first law per unit mass gives <span class=\"fl-inline\">c_p\\,dT=dp/\\rho</span> for an ideal dry gas. For a small displacement from initial buoyancy equilibrium use the hydrostatic pressure gradient <span class=\"fl-inline\">dp/dz=-\\rho g</span>. Combining them gives <span class=\"fl-inline\">dT_{\\rm parcel}/dz\\simeq-g/c_p</span>.</p><p>Define a positive lapse rate for temperature decreasing with height. For the environment and the dry parcel these rates are</p><span class=\"fl-display\">\\Gamma_{\\mathrm{env}}=-\\frac{dT_{\\mathrm{env}}}{dz},\\quad \\Gamma_d\\approx \\frac g{c_p}</span><p>If both begin at the same temperature, the temperature contrast after a small lift <span class=\"fl-inline\">\\Delta z&gt;0</span> is</p><span class=\"fl-display\">T_{\\rm parcel}-T_{\\rm env}\\simeq(\\Gamma_{\\rm env}-\\Gamma_d)\\Delta z.</span><p>For <span class=\"fl-inline\">\\Gamma_{\\rm env}&lt;\\Gamma_d</span> the parcel is colder at the new pressure. With the same composition it is denser, so buoyancy tends to restore it. For a steeper environmental decrease the displacement grows. The comparison assumes the parcel stays unsaturated. The sign of the environmental temperature slope alone cannot decide stability.</p>",
    "heading": "Dry adiabatic stability"
   },
   {
    "body": "<p><b>Problem.</b> The environmental temperature decreases by <span class=\"fl-inline\">6\\,\\mathrm{K/km}</span> while a lifted dry parcel cools at <span class=\"fl-inline\">9.8\\,\\mathrm{K/km}</span>. If they start at the same temperature, is the layer stable to a small upward displacement?</p><p><b>Solution.</b> Compare temperatures at the same new height. After a lift of <span class=\"fl-inline\">1\\,\\mathrm{km}</span> the parcel has cooled by <span class=\"fl-inline\">9.8\\,\\mathrm K</span> while the surrounding air there is <span class=\"fl-inline\">6\\,\\mathrm K</span> cooler than at the starting level.</p><span class=\"fl-display\">T_{\\rm parcel}-T_{\\rm env}=(-9.8+6.0)\\,\\mathrm K=-3.8\\,\\mathrm K.</span><p>At the same pressure and composition the cooler parcel is denser. The buoyancy force tends to return it downward, so this is a stable dry layer. The same sign holds for a smaller lift while the stated lapse rates apply.</p>",
    "heading": "Worked Example 8 - Dry stability",
    "kind": "example"
   },
   {
    "body": "<p>Once rising air reaches saturation, some water vapor can condense during further ascent. The energy released by condensation offsets part of the expansion cooling. In a simple energy balance, let <span class=\"fl-inline\">dq_c&gt;0</span> denote the mass condensed per unit mass of air and <span class=\"fl-inline\">L_v</span> the latent heat of vaporization.</p><span class=\"fl-display\">c_p\\,dT_{\\rm parcel}\\simeq-g\\,dz+L_v\\,dq_c</span><p>For active condensation the temperature decreases less rapidly than in the dry model, so the moist lapse rate satisfies</p><span class=\"fl-display\">\\Gamma_m&lt;\\Gamma_d</span><p>A layer with <span class=\"fl-inline\">\\Gamma_m&lt;\\Gamma_{\\rm env}&lt;\\Gamma_d</span> can restore a small dry displacement yet favor further ascent of a saturated parcel. Air may need an initial lift before condensation begins. The moist rate varies with temperature and pressure. A single constant value can represent only a limited altitude range.</p><p>The energy released here was associated with the earlier vaporization of water. Condensate loading, precipitation, mixing and changes in water content also influence the buoyancy of a real updraft.</p>",
    "heading": "Moist convection and latent heat"
   },
   {
    "body": "<p>An updraft can draw surrounding air through its sides. To estimate this entrainment, take masses <span class=\"fl-inline\">m_c</span> of cloud air and <span class=\"fl-inline\">m_e</span> of environmental air. If a property <span class=\"fl-inline\">\\chi</span> per unit mass is conserved in mixing, its total amount is <span class=\"fl-inline\">m_c\\chi_{\\rm cloud}+m_e\\chi_{\\rm env}</span>. Divide by the final mass and define <span class=\"fl-inline\">f=m_e/(m_c+m_e)</span>.</p><span class=\"fl-display\">\\chi _{\\mathrm{mix}}=(1-f)\\chi _{\\mathrm{cloud}}+f\\chi _{\\mathrm{env}}</span><p>Subtract <span class=\"fl-inline\">\\chi_{\\rm env}</span> from both sides. Only a fraction <span class=\"fl-inline\">1-f</span> of the initial contrast remains.</p><span class=\"fl-display\">\\chi_{\\rm mix}-\\chi_{\\rm env}=(1-f)(\\chi_{\\rm cloud}-\\chi_{\\rm env})</span><p>This dilution can reduce buoyancy. Mixing dry air into a cloudy parcel can also evaporate droplets and cool it. In that case temperature by itself need not be a conserved tracer. A narrow rising column has more lateral boundary per volume than a wide one and can be especially affected by mixing.</p>",
    "heading": "Entrainment corrects the isolated-parcel picture"
   },
   {
    "body": "<p><b>Problem.</b> A cloud parcel carries 20 units of a conserved property per unit mass and the surrounding air carries 10. After entrainment, environmental air accounts for <span class=\"fl-inline\">30\\%</span> of the final mass. Find the mixed value.</p><p><b>Solution.</b> Take one unit of final mass. Of this, <span class=\"fl-inline\">0.70</span> came from the cloud and <span class=\"fl-inline\">0.30</span> from outside. Add the respective amounts of the property and divide by the unit mass.</p><span class=\"fl-display\">X_{\\rm mix}=0.70(20)+0.30(10)=17.</span><p>The value has moved three units toward the environment, exactly <span class=\"fl-inline\">30\\%</span> of the original ten-unit contrast. This weighted average assumes no creation or loss of the property while the air mixes.</p>",
    "heading": "Worked Example 9 - Entrainment mix",
    "kind": "example"
   },
   {
    "body": "<p>Draw a boundary around a storm cell. Air can enter through the lower inflow or sides and leave through upper outflow or descending flow. Include precipitation among the outgoing mass transfers if the budget counts water as part of the cell. Conservation gives</p><span class=\"fl-display\">\\frac{dM_{\\mathrm{cell}}}{dt}=\\dot M_{\\mathrm{in}}-\\dot M_{\\mathrm{out}}</span><p>During growth, rising air cools, condenses and can carry droplets and ice upward. In a mature cell, precipitation loading and evaporative cooling can help initiate downdrafts even while a warm updraft continues. Cool spreading outflow can produce a gust front. Replacing the warm inflow weakens the updraft, while falling precipitation and the upper anvil can persist.</p><p>Equal inflow and outflow imply constant total mass but permit rapid replacement of the air inside. The rising and descending streams can have different origins and water contents. Shear, rotation or interaction among several cells can change this simple sequence.</p>",
    "heading": "Storm-cell life cycle"
   },
   {
    "body": "<p><b>Question.</b> If the air is warmer below and colder above, must the atmosphere be convectively unstable?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. A rising parcel expands and cools. Compare it with the surrounding air at the new height. Suppose a dry parcel cools by <span class=\"fl-inline\">10\\,\\mathrm K</span> as it rises a kilometer while the surroundings cool by only <span class=\"fl-inline\">6\\,\\mathrm K</span>. It ends up <span class=\"fl-inline\">4\\,\\mathrm K</span> colder and denser at the same pressure, so buoyancy tends to restore it. Condensation can change the parcel's cooling rate.</p>"
   },
   {
    "heading": "Self-check · The same displacement before and after saturation",
    "kind": "check",
    "body": "<p>For a short ascent, assume <span class=\"fl-inline\">\\Gamma_{\\rm env}=7.0\\,\\mathrm{K/km}</span>, <span class=\"fl-inline\">\\Gamma_d=9.8\\,\\mathrm{K/km}</span> and <span class=\"fl-inline\">\\Gamma_m=5.0\\,\\mathrm{K/km}</span>. Two model parcels start at the environmental temperature. One stays dry and one remains saturated. Compare their temperature departures after a <span class=\"fl-inline\">0.50\\,\\mathrm{km}</span> lift, neglecting differences in composition and water loading for the buoyancy comparison.</p>",
    "answer": "<p>Subtract the parcel cooling rate from the environmental rate in each case.</p><span class=\"fl-display\">\\Delta T_d=(7.0-9.8)(0.50)\\,\\mathrm K=-1.4\\,\\mathrm K</span><span class=\"fl-display\">\\Delta T_m=(7.0-5.0)(0.50)\\,\\mathrm K=+1.0\\,\\mathrm K</span><p>At the new height the dry parcel is colder and tends to sink back. The saturated parcel is warmer and tends to rise farther. This is conditional instability in the simplified comparison.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The mechanism of charge separation",
  "page": 16,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"431\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii09-drop.svg\" alt=\"A downward ambient field displaces positive charge toward the bottom and negative charge toward the top of a neutral drop. The dipole moment points downward before any net charge is collected.\"></button><figcaption>An applied field separates charge within a neutral drop. Selective ion capture could then change the total charge. Polarization by itself conserves it.</figcaption></figure>"
   },
   {
    "body": "<p>A simple mature-cloud sketch has a main positive region aloft, a main negative region below it and sometimes a smaller positive pocket near the base. The distribution can change through the life of a storm. A proposed generator must explain how charges of the right signs reach the observed levels and how quickly the separation can recover after a transfer.</p><p>Follow one region. If the magnitude of its separated charge grows by <span class=\"fl-inline\">\\Delta Q</span> in an interval <span class=\"fl-inline\">\\Delta t</span>, the scale of the charging current in the absence of appreciable leakage is</p><span class=\"fl-display\">I_{\\mathrm{generator}}\\sim\\frac{\\Delta Q}{\\Delta t}</span><p>With simultaneous losses, the separation current has to supply the observed net increase plus the loss. The same transfer also changes the opposite region, so adding the magnitudes of both changes would count the event twice.</p><p>A remote field can respond to changes in the separation of the layers as well as to the amount of charge. For two opposite charges separated vertically by <span class=\"fl-inline\">h</span>, the dipole magnitude is <span class=\"fl-inline\">Qh</span>. Neither a field recovery time nor an inferred charging time specifies the exact instant of the next discharge.</p>",
    "heading": "Observed cloud charge layers and generator current"
   },
   {
    "body": "<p>In a simple linear model, a drop in an ambient field acquires an electric dipole moment</p><span class=\"fl-display\">\\mathbf p=\\alpha \\mathbf E</span><p>For <span class=\"fl-inline\">\\alpha&gt;0</span> the positive end points along the field. A downward field therefore induces positive charge on the lower side and negative charge on the upper side. A neutral polarized drop still has zero total charge.</p><p>To produce net transfer, a model must also explain which ions attach and where the particle travels afterward. A descending particle encounters airflow that can deliver ions differently to its leading and trailing regions. Electrostatic forces and ion mobility affect which trajectories end on its surface. If it collects more ions of one sign, compensating charge remains elsewhere.</p><p>The historical selective-capture picture illustrates how a field could bias separation. A quantitative explanation also needs available ion densities and collection rates. Collisions among ice particles, temperature, water content and the different motions of the particles are important in real clouds. An induced dipole alone predicts no net charge collection.</p>",
    "heading": "Polarization and selective capture"
   },
   {
    "body": "<p>Write <span class=\"fl-inline\">\\rho_q</span> for the charge density carried by <b>one class</b> of particles, <span class=\"fl-inline\">\\mathbf J_q</span> for its transport current and <span class=\"fl-inline\">S_q</span> for the rate at which interactions transfer charge to that class per volume. In a fixed volume, the gain equals the source integral minus the net outward current. Its local form is</p><span class=\"fl-display\">\\frac{\\partial \\rho _q}{\\partial  t}+\\nabla \\cdot \\mathbf J_q=S_q</span><p>For a charge transfer between two classes, a positive source for one is a negative source for the other. Summing over every carrier, including free ions, gives <span class=\"fl-inline\">\\sum S_q=0</span>. A separation mechanism redistributes charge. It must also predict how transport places the opposite signs in different regions.</p><p>Test the proposed rates against laboratory collision measurements, vertical velocities and carrier densities, then compare their implied layer locations and recovery times with observations. A mechanism requiring a liquid phase where only ice is available, or demanding more charge carriers than the measured supply, fails a distinct physical test even if its sign is correct.</p>",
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
    "answer": "<p><b>Answer.</b> No. Test the charge budget as well. If each encounter separates an effective charge <span class=\"fl-inline\">q_{\\rm eff}</span> and the encounter rate is <span class=\"fl-inline\">\\dot N</span>, the mechanism supplies</p><span class=\"fl-display\">I=q_{\\rm eff}\\dot N.</span><p>A mechanism can put the right sign at the top of a cloud yet be too slow to build up the observed charge. Compare the required current, layer altitudes, available charge carriers and conditions for water and ice with observations.</p>"
   },
   {
    "heading": "Self-check · Separate transfer from loss",
    "kind": "check",
    "body": "<p>Suppose one layer gains <span class=\"fl-inline\">12\\,\\mathrm C</span> of positive charge in <span class=\"fl-inline\">4.0\\,\\mathrm s</span> while a steady <span class=\"fl-inline\">0.50\\,\\mathrm A</span> of positive charge leaks out. What mean separation current is needed? How much positive charge did the source transfer to the layer?</p>",
    "answer": "<p>The net accumulation is <span class=\"fl-inline\">3.0\\,\\mathrm A</span>. Add the outward current to find the supply.</p><span class=\"fl-display\">I_{\\rm sep}=\\frac{12\\,\\mathrm C}{4.0\\,\\mathrm s}+0.50\\,\\mathrm A=3.5\\,\\mathrm A</span><p>The source transferred <span class=\"fl-inline\">14\\,\\mathrm C</span> and <span class=\"fl-inline\">2.0\\,\\mathrm C</span> left the layer. The equal and opposite change at the source is part of the same transfer.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Lightning",
  "page": 18,
  "groups": [
   {
    "body": "<figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img width=\"760\" height=\"426\" loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/ii09-flash.svg\" alt=\"A negative leader moves downward in steps. An upward discharge from the ground completes a channel. The bright return-stroke front then travels upward along it.\"></button><figcaption>A negative leader approaches the ground, an upward connection forms, and the bright return front travels back up the channel. The arrows track the fronts.</figcaption></figure>"
   },
   {
    "body": "<p>In a typical downward negative cloud-to-ground flash, a relatively faint leader advances in steps. Each advance prepares part of a conducting channel. Pauses and branches separate the steps. Near the ground an upward connecting discharge can complete the path.</p><p>Measure the distance advanced along a selected branch and the time during which its tip moves. The step speed is estimated by</p><span class=\"fl-display\">v_{\\mathrm{step}}\\sim\\frac{\\ell_{\\mathrm{step}}}{\\Delta t_{\\mathrm{step}}}</span><p>If each advance also has a pause <span class=\"fl-inline\">t_p</span>, the average over many identical step-and-pause cycles is</p><span class=\"fl-display\">\\bar v=\\frac{\\ell_{\\rm step}}{\\Delta t_{\\rm step}+t_p}.</span><p>Time-resolved images can distinguish the two intervals. A single projected image can also underestimate the length of an oblique branch. Leader propagation, the subsequent bright return front and individual carrier drift describe different motions.</p>",
    "heading": "Stepped leader and channel preparation"
   },
   {
    "body": "<p><b>Problem.</b> A leader advances <span class=\"fl-inline\">50\\,\\mathrm m</span> in a moving interval of <span class=\"fl-inline\">1.0\\,\\mu\\mathrm s</span>. Estimate its speed during that interval.</p><p><b>Solution.</b> Convert the moving time to seconds before dividing.</p><span class=\"fl-display\">v_{\\rm step}=\\frac{50\\,\\mathrm m}{1.0\\times10^{-6}\\,\\mathrm s}=5.0\\times10^7\\,\\mathrm{m/s}.</span><p>This is about one sixth of the speed of light. A camera that averages over pauses between steps would report a much smaller speed. For example, if the leader paused for <span class=\"fl-inline\">49\\,\\mu\\mathrm s</span> after each such step, the average would be <span class=\"fl-inline\">50\\,\\mathrm m/(50\\,\\mu\\mathrm s)=10^6\\,\\mathrm{m/s}</span>. The two measurements cover different intervals.</p>",
    "heading": "Worked Example 11 - Leader speed",
    "kind": "example"
   },
   {
    "body": "<p>After connection to ground, the lower segment of the channel brightens first. A front of rapid change in current and luminosity travels upward along the previously prepared path. Successive sections respond at successive times. This observation does not assign that upward velocity to individual electrons.</p><p>To estimate the transferred charge, choose a positive current direction and integrate the current measured at one cross section.</p><span class=\"fl-display\">\\Delta Q=\\int I(t)\\,dt</span><p>Two pulses with the same peak can transfer different charges if their widths or shapes differ. The integral has units of ampere-seconds, or coulombs. A fast luminous front by itself gives no measurement of that area.</p><p>Rapid energy deposition heats the channel and makes the surrounding gas expand, launching the pressure disturbance heard as thunder. Its acoustic travel time is distinct from the leader and return-front times. The detailed channel has distributed resistance, inductance and radiation, so a single lumped wire model misses the propagation.</p>",
    "heading": "Return stroke, current, and thunder"
   },
   {
    "body": "<p><b>Problem.</b> A triangular current pulse peaks at <span class=\"fl-inline\">20\\,\\mathrm{kA}</span> and lasts <span class=\"fl-inline\">2.0\\,\\mathrm{ms}</span>. Estimate the charge transferred.</p><p><b>Solution.</b> Current is the rate of charge transfer, so the charge magnitude is the area of the positive current pulse. A triangle occupies half the area of a rectangle of the same height and base.</p><span class=\"fl-display\">Q=\\tfrac12 I_{\\rm peak}\\Delta t=\\tfrac12(20{,}000\\,\\mathrm A)(0.0020\\,\\mathrm s)=20\\,\\mathrm C.</span><p>A rectangular pulse at the same peak for the full duration would transfer <span class=\"fl-inline\">40\\,\\mathrm C</span>. The current profile supplies information that a single peak reading cannot.</p>",
    "heading": "Worked Example 12 - Stroke charge",
    "kind": "example"
   },
   {
    "body": "<p>Residual ionization can let a later dart leader reuse much of an earlier channel, followed by another return stroke. Time-resolved records distinguish multiple strokes that may look like one flickering flash. At a branch junction the direction of subsequent brightening can differ from that of the main return front.</p><p>For a signed record split into nonoverlapping current contributions <span class=\"fl-inline\">I_k(t)</span> at a common measurement section, add the areas.</p><span class=\"fl-display\">Q_{\\mathrm{flash}}=\\sum_k\\int I_k(t)\\,dt</span><p>Include any continuing current between strokes, either within the chosen integration windows or as its own additional term. If two branches combine, counting both branch currents and their downstream sum would double the transfer. Positive lightning and intracloud discharges can require other choices of path and sign.</p>",
    "heading": "Dart leaders, repeated strokes, and branches"
   },
   {
    "body": "<p><b>Question.</b> For a typical downward negative cloud-to-ground flash, does the bright return-stroke front initially travel from cloud to ground?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p><b>Answer.</b> No. The stepped leader prepares a path downward. Once the connection is made, the lower part of the channel brightens first and the high-current front propagates upward. Compare the times when two different heights light up. The motion of this front is distinct from the drift of individual charges.</p>"
   },
   {
    "heading": "Self-check · Do the short peaks carry most of the charge?",
    "kind": "check",
    "body": "<p>A model flash has two nonoverlapping triangular pulses, each peaking at <span class=\"fl-inline\">10\\,\\mathrm{kA}</span> for a total width of <span class=\"fl-inline\">1.0\\,\\mathrm{ms}</span>. A separate continuing current of <span class=\"fl-inline\">100\\,\\mathrm A</span> flows for <span class=\"fl-inline\">0.15\\,\\mathrm s</span> in the same direction. What share of the transferred charge comes from the continuing current?</p>",
    "answer": "<p>Each triangle contributes <span class=\"fl-inline\">\\tfrac12(10^4)(10^{-3})\\,\\mathrm C=5\\,\\mathrm C</span>. The continuing current contributes <span class=\"fl-inline\">(100)(0.15)\\,\\mathrm C=15\\,\\mathrm C</span>.</p><span class=\"fl-display\">\\frac{Q_{\\rm continuing}}{Q_{\\rm total}}=\\frac{15}{5+5+15}=0.60</span><p>The much smaller current accounts for <span class=\"fl-inline\">60\\%</span> of the charge because it lasts much longer.</p>"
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
    "body": "<ul><li>Fair-weather potential generally increases upward near ground, so the electric field points downward and Earth is negatively charged.</li><li>Conductors distort the field they are meant to probe; calibrated shielding or equilibration methods are required.</li><li>Ion drift produces <b><i>J</i></b> <i>=κ</i> <b><i>E</i></b>. Cosmic rays replenish ions; aerosol attachment reduces mobility.</li><li>Increasing conductivity aloft weakens the field while the integrated potential approaches a global upper-atmosphere value.</li><li>Tiny current density integrated over Earth yields a large total current and requires continuous storm generation.</li><li>Universal-time variation supports a laterally connected upper node driven by global thunderstorm activity.</li><li>Dry and moist parcel lapse rates, latent heat, entrainment, precipitation, and downdrafts control a storm cell's evolution.</li><li>A viable charge-separation model must match sign, layer height, current magnitude, and rapid recharge.</li><li>A stepped leader prepares a path; upward attachment permits a bright return stroke; dart leaders reuse the channel.</li><li>Charge transfer is the time integral of current, not peak current multiplied by an arbitrary flash duration.</li></ul><p><b>Reading an atmospheric measurement.</b> Distinguish the directly measured voltage or charge from the ambient field inferred through calibration. With height positive upward, a positive vertical potential gradient means a downward electric field. A probe can perturb that field. Check whether the calibration includes its shape and grounding, then compare the height and time scales of the measurement with those of the atmospheric model.</p>",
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
