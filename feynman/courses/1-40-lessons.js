Feynman.add('1-40', 'lessons', [
 {
  "id": "1",
  "title": "The exponential atmosphere",
  "page": 3,
  "groups": [
   {
    "body": "<p>Consider an idealized atmosphere in thermal equilibrium at uniform absolute temperature <i>T</i>, with molecular mass <i>m</i> and constant gravitational acceleration <i>g</i>. Hydrostatic balance for a thin slab gives <i>dP=-mgn dh</i>, while the local ideal-gas relation is <i>P=nkT</i>. At fixed temperature, <i>dP=kT dn</i>. Combining and integrating yields</p><span class=\"fl-display\">n(h)=n(0)\\exp\\left(-\\frac{mgh}{kT}\\right)</span><p>The characteristic scale height is <i>H=kT/(mg)</i>. Density falls by a factor <i>e</i> when height increases by <i>H</i>. Higher temperature produces a more extended atmosphere; larger molecular mass produces a steeper decline. Ratios are often safer than absolute normalization:</p><span class=\"fl-display\">\\frac{n(h_2)}{n(h_1)}=\\exp\\left[-\\frac{mg(h_2-h_1)}{kT}\\right]</span><p>The model is deliberately idealized. Earth's atmosphere is not globally isothermal, <i>g</i> changes with altitude, composition can vary, and winds prevent strict equilibrium. The derivation remains valuable because it displays a general competition between potential-energy cost and thermal agitation. Temperature uniformity is part of equilibrium here; a persistent gradient could drive energy transfer.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-40T-04-21.webp\" alt=\"Atmospheric density falls exponentially with height · density · height · n(h) proportional to exp(-mgh/kT)\"></button><figcaption>Hydrostatic balance and the ideal-gas law produce an exponential density profile at fixed temperature.</figcaption></figure>"
   },
   {
    "body": "<p>Take a column of unit cross-sectional area extending from height <span class=\"fl-inline\">h</span> to the top of the idealized atmosphere. Its weight per area must be the pressure at its base. Inserting the proposed profile gives an independent check.</p><span class=\"fl-display\">P(h)=mg\\int_h^\\infty n(0)e^{-z/H}\\,dz=mgH\\,n(h).</span><p>The local gas law requires <span class=\"fl-inline\">P(h)=kTn(h)</span>. Comparing the coefficients gives <span class=\"fl-inline\">H=kT/(mg)</span> again. The integral also answers a counting question. The fraction of the whole column above one scale height is <span class=\"fl-inline\">e^{-1}</span>, about <span class=\"fl-inline\">37\\%</span>. That is a fraction of all molecules above the ground, even though the density changes continuously from one altitude to the next.</p>",
    "heading": "Weighing the whole column"
   },
   {
    "body": "<p><b>Problem.</b> Find the isothermal scale height for nitrogen at <span class=\"fl-inline\">300\\,\\mathrm K</span> with molecular mass <span class=\"fl-inline\">4.65\\times10^{-26}\\,\\mathrm{kg}</span> and <span class=\"fl-inline\">g=9.81\\,\\mathrm{m/s^2}</span>.</p><p><b>Solution.</b> At height <span class=\"fl-inline\">H</span> the density falls to <span class=\"fl-inline\">1/e</span> of its initial value. In the Boltzmann factor <span class=\"fl-inline\">\\exp[-mgH/(kT)]</span> this means <span class=\"fl-inline\">mgH=kT</span>. Compare the thermal energy per molecule with its weight.</p><span class=\"fl-display\">kT\\simeq4.142\\times10^{-21}\\,\\mathrm J,</span><span class=\"fl-display\">mg\\simeq4.562\\times10^{-25}\\,\\mathrm N.</span><span class=\"fl-display\">H=\\frac{kT}{mg}\\simeq9.08\\times10^3\\,\\mathrm m.</span><p>The ratio of joules to newtons is a length. The estimate of about <span class=\"fl-inline\">9.1\\,\\mathrm{km}</span> assumes a constant temperature and gravitational field throughout the column.</p>",
    "heading": "Worked Example 1 - Atmospheric scale height",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For an atmosphere of constant scale height <span class=\"fl-inline\">8.0\\,\\mathrm{km}</span>, find <span class=\"fl-inline\">n(12\\,\\mathrm{km})/n(0)</span>.</p><p><b>Solution.</b> The density profile is <span class=\"fl-inline\">n(h)=n(0)e^{-h/H}</span>. Forming the ratio cancels the unknown normalization. Use the same length unit for <span class=\"fl-inline\">h</span> and <span class=\"fl-inline\">H</span>.</p><span class=\"fl-display\">\\frac{n(12\\,\\mathrm{km})}{n(0)}=e^{-12/8}=e^{-1.5}</span><span class=\"fl-display\">\\simeq0.223.</span><p>The density lies between its values at one and two scale heights, <span class=\"fl-inline\">0.368</span> and <span class=\"fl-inline\">0.135</span> times the base density. A higher temperature would increase <span class=\"fl-inline\">H</span> and leave more molecules at this altitude for a fixed base density.</p>",
    "heading": "Worked Example 2 - Density ratio with height",
    "kind": "example"
   },
   {
    "body": "<p>Why does a heavier species have a smaller equilibrium scale height?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>One scale height is the distance over which the gravitational energy increase equals <span class=\"fl-inline\">kT</span>. A heavier molecule gains more energy per meter. Doubling its mass at fixed <span class=\"fl-inline\">T</span> and <span class=\"fl-inline\">g</span> halves <span class=\"fl-inline\">H=kT/(mg)</span> and makes the density drop faster with altitude.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The Boltzmann law",
  "page": 5,
  "groups": [
   {
    "body": "<p>The atmospheric exponent contains gravitational potential energy. Generalize to a conservative force <i>F=-dU/dx</i>. Mechanical equilibrium of a thin element gives <i>dP=Fn dx</i>. With <i>P=nkT</i>,</p><span class=\"fl-display\">\\frac{d\\ln n}{dx}=\\frac F{kT}=-\\frac1{kT}\\frac{dU}{dx}</span><p>Integration gives the Boltzmann law:</p><span class=\"fl-display\">n(x)=Ce^{-U(x)/(kT)}</span><p>Only energy differences affect ratios, so adding a constant to every energy changes the normalization <i>C</i> but no prediction. For discrete states, <i>P<sub>i</sub>=</i><span class=\"fl-inline\">e^{-E_i /(kT)}</span><i>/Z</i>, where the normalization <i>Z=Σ<sub>j</sub> </i><span class=\"fl-inline\">e^{-E_j /(kT)}</span> is the partition sum. The official chapter emphasizes proportionality; the normalized form is a modern bookkeeping extension.</p><p>The exponent must be dimensionless. A state higher by <i>Δ E</i> has population ratio <i>e<sup>−Δ E/(kT)</sup></i> relative to an otherwise equally degenerate lower state. Degeneracy matters: if <i>g<sub>i</sub></i> distinct states share an energy, the energy-level population is proportional to <i>g<sub>i</sub> </i><span class=\"fl-inline\">e^{-E_i /(kT)}</span>. If external forces do nonzero work around a closed path, an equilibrium density of the simple potential form cannot exist; continual driving creates a nonequilibrium steady state instead.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-40T-06-22.webp\" alt=\"Higher-energy states have exponentially smaller populations · E0 · E1 · E2 · E3 · population falls with energy\"></button><figcaption>Boltzmann weights compare equilibrium populations through energy differences measured against thermal energy.</figcaption></figure>"
   },
   {
    "body": "<p>A small system can occupy two states with energies separated by <span class=\"fl-inline\">\\Delta E</span>. When it enters the higher state, a large thermal reservoir has <span class=\"fl-inline\">\\Delta E</span> less energy to distribute among its own microscopic arrangements. Let <span class=\"fl-inline\">\\Omega_R</span> count those arrangements.</p><p>Since <span class=\"fl-inline\">S_R=k\\ln\\Omega_R</span> and <span class=\"fl-inline\">dS_R/dE_R=1/T</span>, the entropy change of a reservoir whose temperature barely moves is approximately <span class=\"fl-inline\">-\\Delta E/T</span>. Exponentiating converts this change into a ratio of counts.</p><span class=\"fl-display\">\\frac{\\Omega_R(E_R-\\Delta E)}{\\Omega_R(E_R)}\\simeq e^{-\\Delta E/(kT)}.</span><p>For one state at each energy, this is the population ratio. If the upper energy has several distinct states, each has the same reservoir count. Adding those possibilities supplies the degeneracy factor.</p>",
    "heading": "How the reservoir supplies the exponential"
   },
   {
    "body": "<p><b>Problem.</b> Two nondegenerate levels differ by <span class=\"fl-inline\">0.050\\,\\mathrm{eV}</span> at <span class=\"fl-inline\">300\\,\\mathrm K</span>. Find the upper-to-lower population ratio in thermal equilibrium.</p><p><b>Solution.</b> Divide the two Boltzmann weights. Their shared normalization cancels, leaving only the gap <span class=\"fl-inline\">\\Delta E=E_1-E_0</span>. With <span class=\"fl-inline\">kT\\simeq0.025852\\,\\mathrm{eV}</span>,</p><span class=\"fl-display\">\\frac{N_1}{N_0}=e^{-\\Delta E/(kT)}</span><span class=\"fl-display\">=e^{-0.050/0.025852}\\simeq0.145.</span><p>That is about 14.5 particles in the upper level per 100 in the lower one. If these are the only levels, the upper fraction of the total is <span class=\"fl-inline\">0.14456/(1+0.14456)\\simeq0.126</span>. For a fixed positive gap the ratio tends to zero at low temperature and one at high temperature.</p>",
    "heading": "Worked Example 3 - Boltzmann population ratio",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> At <span class=\"fl-inline\">300\\,\\mathrm K</span>, the lower level has one state and the upper level has three states at a common energy <span class=\"fl-inline\">0.050\\,\\mathrm{eV}</span> higher. Find the ratio of the total upper and lower populations.</p><p><b>Solution.</b> Each upper state has the same Boltzmann weight. Sum the three weights before dividing by the weight of the lower state.</p><span class=\"fl-display\">\\frac{N_1}{N_0}=\\frac{g_1}{g_0}e^{-\\Delta E/(kT)}</span><span class=\"fl-display\">=3e^{-0.050/0.025852}\\simeq0.434.</span><p>The count of distinct states multiplies the energy factor. Using the unrounded factor <span class=\"fl-inline\">0.14456</span> avoids rounding the final result too early. At very high temperature all four states become nearly equally populated, giving a level ratio approaching three.</p>",
    "heading": "Worked Example 4 - Degenerate upper level",
    "kind": "example"
   },
   {
    "body": "<p>Does adding a constant to all state energies change equilibrium populations?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>No. Shift every energy by <span class=\"fl-inline\">C</span>. Both the individual weight and the sum of all weights acquire the same factor <span class=\"fl-inline\">e^{-C/(kT)}</span>. With <span class=\"fl-inline\">Z</span> the original sum,</p><span class=\"fl-display\">P_i'=\\frac{e^{-C/(kT)}e^{-E_i/(kT)}}{e^{-C/(kT)}Z}=P_i.</span><p>An energy difference, such as the cost of raising one molecule through a height, is also unchanged.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Evaporation of a liquid",
  "page": 7,
  "groups": [
   {
    "body": "<p>Molecules often interact through a potential that is strongly repulsive at very small separation, attractive over an intermediate range, and approaches zero far apart. The probability of a complete configuration is proportional to the exponential of minus its total potential energy divided by <i>kT</i>. At high temperature, modest potential variations matter relatively little. At low temperature, configurations near an energy minimum are strongly favored, allowing association, condensation, and crystalline order.</p><p>Evaporation is governed by the energetic tail. A molecule near a liquid surface must acquire enough outward kinetic energy to overcome attractive binding and must avoid losing that energy in another collision before escape. Cooling the remaining liquid is a selection effect: escaping molecules carry above-average energy, lowering the mean energy of those left behind. Condensation reverses the process and releases energy to the surroundings.</p><p>The formal Boltzmann factor is simple, but a many-body liquid is not. The total energy contains a sum over many pair separations, and extracting density, correlations, coexistence, or nucleation from the enormous configuration space is difficult. A one-dimensional pair-potential sketch explains trends but does not quantitatively predict vapor pressure without molecular interactions, quantum effects, and collective statistics. Equilibrium vapor pressure also requires equal chemical potential between phases, a concept developed beyond this chapter.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-40T-08-20.webp\" alt=\"Only molecules in the energetic tail can escape a liquid · molecular energy · population · escape threshold\"></button><figcaption>Only molecules in the energetic tail can escape an attractive liquid environment.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> A particle in classical thermal equilibrium has <span class=\"fl-inline\">U(x)=\\kappa x^2/2</span> with <span class=\"fl-inline\">\\kappa&gt;0</span>. Find its position distribution and variance.</p><p><b>Solution.</b> Substitute the potential into the Boltzmann weight. The resulting density is proportional to <span class=\"fl-inline\">\\exp[-\\kappa x^2/(2kT)]</span>. Compare the coefficient of <span class=\"fl-inline\">x^2</span> with that in a Gaussian of zero mean.</p><span class=\"fl-display\">\\frac{1}{2\\sigma^2}=\\frac{\\kappa}{2kT},\\qquad</span><span class=\"fl-display\">\\langle x^2\\rangle=\\sigma^2=\\frac{kT}{\\kappa}.</span><p>Normalizing the Gaussian over the whole line gives</p><span class=\"fl-display\">p(x)=\\sqrt{\\frac{\\kappa}{2\\pi kT}}e^{-\\kappa x^2/(2kT)}.</span><p>The variance has units of length squared because <span class=\"fl-inline\">\\kappa</span> is energy per length squared. Heating the trap or making it softer broadens the cloud. Doubling <span class=\"fl-inline\">T</span> increases the standard deviation by <span class=\"fl-inline\">\\sqrt2</span>.</p>",
    "heading": "Worked Example 5 - Harmonic potential width",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the Boltzmann suppression for an escape energy of <span class=\"fl-inline\">8kT</span>. What would doubling the threshold do at the same temperature?</p><p><b>Solution.</b> Compare an individual state at the threshold with a reference state lower by <span class=\"fl-inline\">\\Delta E</span>. In equilibrium their relative weight is</p><span class=\"fl-display\">\\frac{w_{\\rm high}}{w_{\\rm low}}=e^{-\\Delta E/(kT)}</span><span class=\"fl-display\">=e^{-8}\\simeq3.35\\times10^{-4}.</span><p>Doubling the threshold gives <span class=\"fl-inline\">e^{-16}=(e^{-8})^2\\simeq1.13\\times10^{-7}</span>. These are energetic factors. An actual evaporation rate also depends on how many states are available, how often molecules reach the surface moving outward and how readily they escape.</p>",
    "heading": "Worked Example 6 - Boltzmann suppression of escape",
    "kind": "example"
   },
   {
    "body": "<p>Why can evaporation continue when only a tiny fraction exceeds the escape scale?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>Collisions continually redistribute molecular energy. An escaping molecule leaves the liquid, and another can later acquire enough energy to escape. If no heat is supplied, loss of especially energetic molecules cools the liquid and reduces the high-energy population. In a closed vessel returning molecules can eventually balance the outgoing flux.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The distribution of molecular speeds",
  "page": 9,
  "groups": [
   {
    "body": "<p>At equilibrium one Cartesian velocity component has a Gaussian density</p><span class=\"fl-display\">f(v_x)=\\sqrt{\\frac m{2\\pi kT}}\\exp\\left(-\\frac{mv_x^2}{2kT}\\right)</span><p>The components are independent in an ideal isotropic gas, so their joint density is proportional to <span class=\"fl-inline\">e^{-mv^2/(2kT)}</span>. Converting from velocity space to a distribution of speed adds the spherical-shell factor <i>4π v<sup>2</sup></i>:</p><span class=\"fl-display\">F(v)=4\\pi\\left(\\frac m{2\\pi kT}\\right)^{3/2}v^2e^{-mv^2/(2kT)},\\quad  v\\ge0</span><p>The <i>v<sup>2</sup></i> factor makes the speed density vanish at zero even though each component density is largest there. Three useful but distinct scales are</p><span class=\"fl-display\">v_{\\mathrm{mp}}=\\sqrt{\\frac{2kT}m},\\quad \\langle v\\rangle=\\sqrt{\\frac{8kT}{\\pi m}},\\quad  v_{\\mathrm{rms}}=\\sqrt{\\frac{3kT}m}</span><p>They obey <i>v<sub>mp</sub>&lt;mean(v)&lt;v<sub>rms</sub></i>. Flux through a small aperture is weighted by the normal speed, so an effusing beam is not sampled with the same distribution as molecules chosen uniformly inside the vessel. The chapter's gravitational argument connects the fraction energetic enough to climb a potential barrier with the exponential tail and then differentiates an integral relation to obtain the component distribution.</p><p>That gravitational argument is worth writing explicitly because it separates a <b>flux distribution</b> from a <b>bulk population</b> <b>distribution</b>. Let <i>u</i> be the upward component just sufficient to climb through height <i>h</i>, so <i>m u<sup>2</sup>/2=mgh</i>. Conservation of energy and the barometric density ratio imply</p><span class=\"fl-display\">\\frac{J_{&gt;u}(0)}{J_{&gt;0}(0)}=\\exp\\left(-\\frac{mu^2}{2kT}\\right)</span><p>If <i>f(v<sub>z</sub>)</i> is the bulk probability density of the signed vertical component, the upward crossing flux has the speed weight</p><span class=\"fl-display\">J_{&gt;u}=n\\int_u^\\infty v_zf(v_z)\\,dv_z</span><p>Differentiating both sides with respect to the lower limit produces a factor <i>-u f(u)</i> on the left and a factor proportional to <i>-uexp[-m u<sup>2</sup>/(2kT)]</i> on the right. Cancelling <i>u</i> away from the origin and then using continuity gives the Gaussian component density stated above; Gaussian normalization fixes its prefactor. Collisions do not spoil this equilibrium form: they exchange energy between molecules and help establish the stationary distribution, even though the simple climbing argument can be imagined over an interval short enough to contain no collision.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-40T-11-21.webp\" alt=\"Three velocity components produce the Maxwell speed curve · speed · probability density · most probable mean rms\"></button><figcaption>The speed distribution combines a decreasing Boltzmann factor with an increasing shell of velocity states.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> Find the most probable speed of argon atoms at <span class=\"fl-inline\">300\\,\\mathrm K</span> for <span class=\"fl-inline\">m=6.63\\times10^{-26}\\,\\mathrm{kg}</span>.</p><p><b>Solution.</b> At positive speeds the Maxwell density is proportional to <span class=\"fl-inline\">v^2 e^{-mv^2/(2kT)}</span>. Take the logarithm to turn the product into a sum. Its slope vanishes at the peak.</p><span class=\"fl-display\">\\frac{d\\ln F}{dv}=\\frac2v-\\frac{mv}{kT}=0.</span><span class=\"fl-display\">v_{\\rm mp}=\\sqrt{\\frac{2kT}{m}}\\simeq353\\,\\mathrm{m/s}.</span><p>The slope changes from positive to negative here. The high-speed tail pulls the mean and rms speeds above this peak. The peak itself lies lower than for nitrogen at the same temperature because argon is heavier.</p>",
    "heading": "Worked Example 7 - Most-probable speed",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> For a Maxwell gas with <span class=\"fl-inline\">kT/m=1.00\\times10^5\\,\\mathrm{m^2/s^2}</span>, find the most probable, mean and rms speeds.</p><p><b>Solution.</b> Factor out the common speed <span class=\"fl-inline\">s=\\sqrt{kT/m}\\simeq316\\,\\mathrm{m/s}</span>. The peak of the speed density, its first moment and the square root of its second moment give three different multiples of <span class=\"fl-inline\">s</span>.</p><span class=\"fl-display\">v_{\\rm mp}=\\sqrt2\\,s\\simeq447\\,\\mathrm{m/s},</span><span class=\"fl-display\">\\langle v\\rangle=\\sqrt{8/\\pi}\\,s\\simeq505\\,\\mathrm{m/s},</span><span class=\"fl-display\">v_{\\rm rms}=\\sqrt3\\,s\\simeq548\\,\\mathrm{m/s}.</span><p>The peak marks the most populated narrow speed interval for equal bin widths. Fast particles pull the average above the peak, and squaring weights the fast particles even more. The positive spread requires <span class=\"fl-inline\">\\langle v^2\\rangle&gt;\\langle v\\rangle^2</span>.</p>",
    "heading": "Worked Example 8 - Three speed scales",
    "kind": "example"
   },
   {
    "body": "<p>Why is zero not the most probable speed even though zero is the peak of every component Gaussian?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>A component <span class=\"fl-inline\">v_x</span> is a signed coordinate. Speed <span class=\"fl-inline\">v</span> groups together all velocity vectors in a spherical shell of volume <span class=\"fl-inline\">4\\pi v^2\\,dv</span>. This factor drives the speed density to zero at <span class=\"fl-inline\">v=0</span> even though the density per unit volume in velocity space peaks there.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The specific heats of gases",
  "page": 12,
  "groups": [
   {
    "body": "<p>Classical equipartition assigns <i>kT/2</i> to every independent quadratic term in the energy. If a molecule has <i>f</i> active quadratic degrees of freedom, then</p><span class=\"fl-display\">U=\\frac f2NkT,\\quad  C_V=\\frac f2Nk</span><p>and for an ideal gas <i>C<sub>P</sub>=C<sub>V</sub>+Nk</i>, so</p><span class=\"fl-display\">\\gamma =\\frac{C_P}{C_V}=1+\\frac2f</span><p>A monatomic gas has three translational terms, giving <i>f=3</i> and <i>γ=5/3</i>. A rigid linear diatomic molecule adds two rotational quadratic kinetic terms, giving <i>f=5</i> and <i>γ=7/5</i>. A classical vibrational mode adds both kinetic and potential quadratic terms, which would raise <i>f</i> by two and lower the prediction to <i>9/7</i>.</p><p>Measurements show that the effective heat capacity and <i>γ</i> change with temperature. Light diatomic gases near ordinary temperatures often resemble the rigid-rotor value rather than the fully vibrating classical value; at lower temperatures even rotation can become inactive, while at higher temperatures vibration becomes accessible. A model that counts all mechanically possible coordinates as equally active at every temperature therefore fails. Specific heat is a particularly sharp test because it measures how stored energy changes with temperature, not merely the existence of a mode.</p><p>The comparisons emphasized in the lecture make the conflict concrete. A fully classical vibrating diatomic predicts <i>γ=9/7≈1.286</i>, yet hydrogen, oxygen, and hydrogen iodide near the cited laboratory temperatures lie close to <i>1.40</i>, as if vibration were absent. Heavier bromine and iodine lie nearer <i>1.32</i> and <i>1.30</i>, so vibration is more active there. The ratio for a given gas also varies with temperature. Adding the many classical internal motions of a larger molecule would drive <i>γ</i> still closer to one, often worsening the disagreement. Nor can one obtain a rigid molecule merely by making a classical spring arbitrarily stiff: its amplitude shrinks, but equipartition still assigns <i>kT/2</i> to each kinetic and potential quadratic term.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-40T-13-24.webp\" alt=\"Internal modes join equipartition only when thermally accessible · translation · active · rotation · activates next · vibration · often frozen · raising temperature unlocks additional modes\"></button><figcaption>Translation, rotation, and vibration contribute different quadratic terms and heat-capacity predictions.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> Find the molar heat capacities <span class=\"fl-inline\">C_V</span>, <span class=\"fl-inline\">C_P</span> and their ratio <span class=\"fl-inline\">\\gamma</span> for a classical monatomic ideal gas.</p><p><b>Solution.</b> Only the three translational kinetic terms store energy in this model. For one mole, <span class=\"fl-inline\">U=3RT/2</span>. Differentiate with respect to temperature at fixed volume.</p><span class=\"fl-display\">C_V=\\frac{3R}{2}\\simeq12.47\\,\\mathrm{J\\,mol^{-1}K^{-1}}.</span><p>At constant pressure the gas also does expansion work. Since <span class=\"fl-inline\">P\\,dV=R\\,dT</span> for one mole, the additional heat per kelvin is <span class=\"fl-inline\">R</span>.</p><span class=\"fl-display\">C_P=C_V+R=\\frac{5R}{2}</span><span class=\"fl-display\">\\simeq20.79\\,\\mathrm{J\\,mol^{-1}K^{-1}}.</span><p>The units cancel in <span class=\"fl-inline\">\\gamma=C_P/C_V=5/3</span>. Subtracting the unrounded capacities recovers the molar gas constant.</p>",
    "heading": "Worked Example 9 - Monatomic heat capacity",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Predict <span class=\"fl-inline\">\\gamma</span> for a linear diatomic ideal gas with translation and rotation active and vibration frozen out.</p><p><b>Solution.</b> A rigid linear molecule has three translational and two active rotational kinetic terms. Each of these five quadratic terms contributes <span class=\"fl-inline\">R/2</span> per mole to <span class=\"fl-inline\">C_V</span>.</p><span class=\"fl-display\">C_V=\\frac52R,\\qquad C_P=C_V+R=\\frac72R.</span><span class=\"fl-display\">\\gamma=\\frac{C_P}{C_V}=\\frac75=1.40.</span><p>A fully active vibrational mode adds a kinetic and a potential term. That would raise <span class=\"fl-inline\">C_V</span> to <span class=\"fl-inline\">7R/2</span> and lower <span class=\"fl-inline\">\\gamma</span> to <span class=\"fl-inline\">9/7</span>. The value <span class=\"fl-inline\">1.40</span> thus identifies a temperature range in which vibration contributes little.</p>",
    "heading": "Worked Example 10 - Rigid diatomic ratio",
    "kind": "example"
   },
   {
    "body": "<p>Why does activating an internal mode reduce <span class=\"fl-inline\">\\gamma</span> in an ideal gas?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>A mode that stores more energy as temperature rises increases <span class=\"fl-inline\">C_V</span>. The molar difference <span class=\"fl-inline\">C_P-C_V=R</span> stays fixed, so</p><span class=\"fl-display\">\\gamma=1+\\frac{R}{C_V}.</span><p>The extra storage makes a given amount of compression work produce a smaller temperature rise and brings the ratio closer to one.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "The failure of classical physics",
  "page": 14,
  "groups": [
   {
    "body": "<p>Classical equipartition is a theorem under its assumptions, so disagreement with molecular specific heats points to a failure of those assumptions rather than an algebra error. Quantum mechanics supplies discrete internal energies. For two states separated by <i>Δ E</i>, the equilibrium ratio is</p><span class=\"fl-display\">\\frac{P_1}{P_0}=e^{-\\Delta E/(kT)}</span><p>When <i>kT&lt;&lt;Δ E</i>, excitation is exponentially rare. The mode remains near its ground state as temperature changes and contributes little to heat capacity: it is said to be frozen out. When <i>kT</i> becomes comparable to or greater than the spacing, excited states become populated and the classical result emerges gradually. Rotational and vibrational spacings differ, so they turn on over different temperature ranges.</p><p>For a quantum harmonic oscillator the spacing is ℏ<i>ω</i>. A stiff, high-frequency vibration therefore freezes out more readily than a low-frequency rotation. Making the classical spring stiffer cannot remove its <i>kT</i> average energy; quantization changes the state spectrum and resolves the paradox.</p><p>Molecular mass helps explain why different species activate at different temperatures. For comparable restoring forces, a heavier diatomic has a lower vibrational frequency and therefore a smaller quantum spacing. Iodine can consequently approach the classically active vibrational regime at temperatures for which the much lighter hydrogen vibration remains frozen. Rotational spacings are generally smaller than vibrational spacings, so rotations usually activate first as temperature rises, with light hydrogen providing an important room-temperature exception.</p><p>The same classical overcounting appears in thermal radiation: assigning <i>kT</i> to every electromagnetic standing-wave mode predicts unbounded energy at high frequency. Quantum energy steps suppress those modes when ℏ<i>ω&gt;&gt; kT</i>. This ultraviolet connection is a modern-context extension of the chapter's central warning. The historical lesson is methodological: a theory can be powerful over a wide domain and still reveal its own boundary through a clean, persistent contradiction with experiment.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-40T-15-19.webp\" alt=\"Classical cavity theory diverges where quantum theory turns over · frequency · spectral energy · classical · quantum\"></button><figcaption>Classical equipartition overpopulates high-frequency modes; quantum energy spacing suppresses them.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> A vibrational quantum is <span class=\"fl-inline\">0.20\\,\\mathrm{eV}</span>. Compare the first excited population with the ground-state population at <span class=\"fl-inline\">300\\,\\mathrm K</span> for a nondegenerate oscillator.</p><p><b>Solution.</b> The translation of the molecule is irrelevant to this ratio because both vibrational populations share the same translational factor. Express the spacing in thermal units.</p><span class=\"fl-display\">\\frac{\\Delta E}{kT}=\\frac{0.20}{0.025852}\\simeq7.74.</span><span class=\"fl-display\">\\frac{P_1}{P_0}=e^{-\\Delta E/(kT)}\\simeq4.37\\times10^{-4}.</span><p>There are only about four first-excited oscillators per ten thousand ground-state oscillators. A small temperature change then alters the mean vibrational energy very little compared with its classical value of <span class=\"fl-inline\">kT</span> above the minimum.</p>",
    "heading": "Worked Example 11 - Quantum freeze-out",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the temperature at which <span class=\"fl-inline\">kT=0.10\\,\\mathrm{eV}</span>. Would that be an abrupt activation temperature for a mode with this spacing?</p><p><b>Solution.</b> Use Boltzmann's constant in electronvolts per kelvin. Dividing the energy by <span class=\"fl-inline\">k</span> cancels the electronvolts.</p><span class=\"fl-display\">T=\\frac{0.10\\,\\mathrm{eV}}{8.617\\times10^{-5}\\,\\mathrm{eV/K}}</span><span class=\"fl-display\">\\simeq1.16\\times10^3\\,\\mathrm K.</span><p>At this temperature two nondegenerate levels separated by <span class=\"fl-inline\">0.10\\,\\mathrm{eV}</span> have population ratio <span class=\"fl-inline\">e^{-1}\\simeq0.368</span>. At half the temperature the ratio is <span class=\"fl-inline\">e^{-2}\\simeq0.135</span>. It changes smoothly through the crossover.</p>",
    "heading": "Worked Example 12 - Activation temperature",
    "kind": "example"
   },
   {
    "body": "<p>How does quantization repair classical equipartition?</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p>For a quantum oscillator a thermal fluctuation has to supply a whole level spacing <span class=\"fl-inline\">\\hbar\\omega</span> to excite the ground state. If <span class=\"fl-inline\">\\hbar\\omega\\gg kT</span>, the excited populations are tiny and the heat capacity is small. When many nearly adjacent levels are occupied, their mean thermal energy approaches the classical prediction.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 17,
  "groups": [
   {
    "heading": "Misconception repair workshop",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p><b>Repair.</b> It assumes isothermal equilibrium, constant gravity, fixed composition, and ideal behavior. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 1: A barometric law predicts one exact profile for every atmosphere.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> They are suppressed, not forbidden, by Boltzmann factors. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 2: Higher-energy states are impossible at finite temperature.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Only differences matter; a common shift cancels during normalization. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 3: Absolute energy zero affects populations.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It multiplies the weight because it counts distinct states of the same energy. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 4: Degeneracy belongs inside the energy exponent.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Extracting observables from enormous correlated configuration spaces remains difficult. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 5: A compact Boltzmann factor makes many-body liquids easy.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It preferentially selects an energetic outward-moving tail. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 6: Evaporation selects average-energy molecules.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Speed includes a three-dimensional shell factor and is defined only for nonnegative values. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 7: A Gaussian velocity component and Maxwell speed have the same curve.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> They are different moments or features and have a fixed ordering. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 8: Most-probable, mean, and RMS speeds are interchangeable.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Crossing flux weights larger outward normal velocities. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 9: An effusive beam is an unbiased bulk sample.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> A harmonic vibration has kinetic and potential quadratic terms, totaling <i>kT</i>. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 10: A vibrational coordinate contributes only kT/2 classically.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Classical equipartition is stiffness independent; quantum level spacing causes freeze-out. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 11: Making a classical spring stiff freezes it out.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It identified a domain boundary and motivated a quantum extension while preserving valid classical limits. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 12: Classical failure erased all kinetic-theory successes.",
    "kind": "alert"
   },
   {
    "body": "<ul><li>Mastery includes the ability to derive the isothermal barometric density law from hydrostatic balance and the ideal-gas law.</li><li>Mastery includes the ability to interpret scale height and predict its mass and temperature dependence.</li><li>Mastery includes the ability to derive and normalize Boltzmann weights for positions or discrete states.</li><li>Mastery includes the ability to use energy differences, degeneracy, and limiting cases to compare equilibrium populations.</li><li>Mastery includes the ability to explain evaporation and condensation through energy distributions and molecular interactions.</li><li>Mastery includes the ability to distinguish a simple Boltzmann principle from the hard many-body calculations it generates.</li><li>Mastery includes the ability to derive the Gaussian distribution of one velocity component and the Maxwell speed distribution.</li><li>Mastery includes the ability to distinguish most-probable, mean, and root-mean-square speeds.</li><li>Mastery includes the ability to explain flux weighting in effusion and why it differs from bulk sampling.</li><li>Mastery includes the ability to count active quadratic degrees of freedom and predict heat capacities and specific-heat ratios.</li><li>Mastery includes the ability to use quantum level spacings to explain temperature-dependent freeze-out.</li><li>Mastery includes the ability to describe how specific-heat and ultraviolet failures mark the boundary of classical equipartition.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<p><b>Barometric distribution</b></p><span class=\"fl-display\">n(h)=n_0e^{-mgh/(kT)}</span><p><b>Scale height</b></p><span class=\"fl-display\">H=kT/(mg)</span><p><b>Boltzmann density</b></p><span class=\"fl-display\">n(x)=Ce^{-U(x)/(kT)}</span><p><b>Discrete probability</b></p><span class=\"fl-display\">P_i=e^{-E_i/(kT)}/Z</span><p><b>Population ratio</b></p><span class=\"fl-display\">P_i/P_j=e^{-(E_i-E_j)/(kT)}</span><p><b>One-component Maxwell density</b></p><span class=\"fl-display\">f(v_x)=\\sqrt{m/(2\\pi kT)}e^{-mv_x^2/(2kT)}</span><p><b>Maxwell speed density</b></p><span class=\"fl-display\">F(v)=4\\pi[m/(2\\pi kT)]^{3/2}v^2e^{-mv^2/(2kT)}</span><p><b>Speed scales</b></p><span class=\"fl-display\">v_{\\mathrm{mp}}=\\sqrt{2kT/m},\\quad \\langle v\\rangle=\\sqrt{8kT/(\\pi m)},\\quad  v_{\\mathrm{rms}}=\\sqrt{3kT/m}</span><p><b>Equipartition energy</b></p><span class=\"fl-display\">U=fNkT/2</span><p><b>Specific-heat ratio</b></p><span class=\"fl-display\">\\gamma =1+2/f</span><p><b>Quantum freeze-out ratio</b></p><span class=\"fl-display\">P_1/P_0=e^{-\\Delta E/(kT)}</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<ul><li><b>thermal equilibrium:</b> A stationary distribution with no net macroscopic energy or probability current under the stated constraints.</li><li><b>scale height:</b> The vertical distance over which an isothermal barometric density falls by a factor <i>e</i>.</li><li><b>Boltzmann weight:</b> The relative equilibrium factor <i>e<sup>−E/(kT)</sup></i>.</li><li><b>partition sum:</b> The sum of all accessible Boltzmann weights used for normalization.</li><li><b>degeneracy:</b> The number of distinguishable states sharing one energy.</li><li><b>pair potential:</b> Potential energy of a pair as a function of separation.</li><li><b>evaporation:</b> Escape of energetic surface molecules from a condensed phase into vapor.</li><li><b>many-body problem:</b> A system whose vast set of interacting coordinates creates collective behavior and difficult computation.</li><li><b>velocity component distribution:</b> A probability density for one signed Cartesian component of velocity.</li><li><b>Maxwell speed distribution:</b> The equilibrium density for nonnegative speed in a classical ideal gas.</li><li><b>degree of freedom:</b> An independent coordinate or quadratic energy term, counted carefully for equipartition.</li><li><b>specific heat:</b> Energy required per unit temperature change under a specified constraint.</li><li><b>freeze-out:</b> Suppression of a mode's thermal excitation when its quantum spacing exceeds <i>kT</i>.</li><li><b>ultraviolet catastrophe:</b> The divergent high-frequency energy predicted by classical equipartition for radiation modes.</li></ul>",
    "heading": "Glossary"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 18,
  "groups": [
   {
    "heading": "Cumulative mastery workshop",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Take a thin horizontal layer of ideal gas of number density <span class=\"fl-inline\">n</span> and molecular mass <span class=\"fl-inline\">m</span>. The pressure at the bottom exceeds that at the top by the layer's weight per area. With upward coordinate <span class=\"fl-inline\">h</span>, this means <span class=\"fl-inline\">dP/dh=-mgn</span>.</p><p>For an isothermal column <span class=\"fl-inline\">P=nkT</span>, so <span class=\"fl-inline\">kT\\,dn/dh=-mgn</span>. Divide by <span class=\"fl-inline\">n</span> and integrate from the base.</p><span class=\"fl-display\">\\ln\\frac{n(h)}{n(0)}=-\\frac{mgh}{kT},</span><span class=\"fl-display\">n(h)=n(0)e^{-mgh/(kT)}.</span><p>Equal height increments remove the same fraction of the remaining density. If the temperature varies, the pressure derivative includes a term <span class=\"fl-inline\">nk\\,dT/dh</span> and the simple exponential need not hold.</p>",
    "heading": "Deriving an exponential atmosphere"
   },
   {
    "body": "<p>Given two densities in a uniform gravitational field, eliminate the unknown density at the base by taking a ratio. In the isothermal model <span class=\"fl-inline\">n_2/n_1=\\exp[-(h_2-h_1)/H]</span>, so</p><span class=\"fl-display\">H=\\frac{h_2-h_1}{\\ln(n_1/n_2)}=\\frac{kT}{mg}.</span><p>If the density halves over <span class=\"fl-inline\">5.0\\,\\mathrm{km}</span>, the scale height is <span class=\"fl-inline\">5.0/\\ln2\\simeq7.2\\,\\mathrm{km}</span>. Another <span class=\"fl-inline\">5.0\\,\\mathrm{km}</span> should halve the remaining density again. Failure of this second prediction might reveal a change of temperature or composition. Check the temperature independently before inferring a molecular mass.</p>",
    "heading": "Measuring a scale height from two samples"
   },
   {
    "body": "<p>Replace gravity by a force <span class=\"fl-inline\">F_x=-dU/dx</span> on each particle. Static balance of a narrow slice gives <span class=\"fl-inline\">dP/dx=nF_x</span>. For an ideal gas at fixed temperature,</p><span class=\"fl-display\">kT\\frac{d\\ln n}{dx}=-\\frac{dU}{dx}.</span><p>Integration yields <span class=\"fl-inline\">n(x)=Ce^{-U(x)/(kT)}</span>. The constant <span class=\"fl-inline\">C</span> fixes the total number of particles. Comparing two positions avoids having to determine it.</p><span class=\"fl-display\">\\frac{n(b)}{n(a)}=e^{-[U(b)-U(a)]/(kT)}.</span><p>For an energy rise <span class=\"fl-inline\">kT\\ln 2</span> the density halves, whether that rise comes from a uniform gravitational field or a harmonic trap. The distances needed for the same energy rise can differ.</p>",
    "heading": "The same argument for a general potential"
   },
   {
    "body": "<p>Consider three states with energies <span class=\"fl-inline\">0</span>, <span class=\"fl-inline\">\\epsilon</span> and <span class=\"fl-inline\">2\\epsilon</span>. Set <span class=\"fl-inline\">q=e^{-\\epsilon/(kT)}</span>. The relative weights are <span class=\"fl-inline\">1,q,q^2</span> and their sum is the partition function <span class=\"fl-inline\">Z=1+q+q^2</span>. Each probability is <span class=\"fl-inline\">P_i=e^{-E_i/(kT)}/Z</span>.</p><p>Choose a temperature for which <span class=\"fl-inline\">q=1/2</span>. Then <span class=\"fl-inline\">Z=7/4</span>, giving</p><span class=\"fl-display\">P_0=\\frac47,\\qquad P_1=\\frac27,\\qquad P_2=\\frac17.</span><p>The probabilities add to one. The ratio <span class=\"fl-inline\">P_1/P_0=1/2</span> is a different number from the fraction <span class=\"fl-inline\">P_1=2/7</span>. As the temperature rises far above <span class=\"fl-inline\">\\epsilon/k</span>, all three probabilities approach <span class=\"fl-inline\">1/3</span>.</p>",
    "heading": "Normalizing discrete state probabilities"
   },
   {
    "body": "<p>For two individual states <span class=\"fl-inline\">i,j</span>, dividing their normalized probabilities gives <span class=\"fl-inline\">P_i/P_j=\\exp[-(E_i-E_j)/(kT)]</span>. When measured populations sum over several states at one energy, include the counts <span class=\"fl-inline\">g_i</span> and <span class=\"fl-inline\">g_j</span>.</p><span class=\"fl-display\">\\frac{N_i}{N_j}=\\frac{g_i}{g_j}e^{-(E_i-E_j)/(kT)}.</span><p>For <span class=\"fl-inline\">E_i&gt;E_j</span>, taking the logarithm and solving gives</p><span class=\"fl-display\">T=\\frac{E_i-E_j}{k\\ln(g_iN_j/(g_jN_i))}.</span><p>Suppose the upper level has twice as many states as the lower level, yet their total populations are equal. The upper state is then half as likely per microstate, giving <span class=\"fl-inline\">kT=(E_i-E_j)/\\ln2</span>. The inference assumes thermal equilibrium and counts corrected for detection efficiency.</p>",
    "heading": "Inferring temperature from a population ratio"
   },
   {
    "body": "<p>Start from the relation <i>f(v<sub>x</sub>)=√(m/(2π kT))</i><span class=\"fl-inline\">e^{-mv_x^2/(2kT)}</span>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 6 - One-component Maxwell density"
   },
   {
    "body": "<p>Start from the relation <i>F(v)=4π[m/(2π kT)]<sup>3/2</sup>v<sup>2</sup></i><span class=\"fl-inline\">e^{-mv^2/(2kT)}</span>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 7 - Maxwell speed density"
   },
   {
    "body": "<p>Start from the relation <i>v<sub>mp</sub>=√(2kT/m), mean(v)=√(8kT/(π m)), v<sub>rms</sub>=√(3kT/m)</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 8 - Speed scales"
   },
   {
    "body": "<p>Start from the relation <i>U=fNkT/2</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 9 - Equipartition energy"
   },
   {
    "body": "<p>Start from the relation <i>γ=1+2/f</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 10 - Specific-heat ratio"
   },
   {
    "body": "<p>Start from the relation <i>P<sub>1</sub>/P<sub>0</sub>=e<sup>−Δ E/(kT)</sup></i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 11 - Quantum freeze-out ratio"
   },
   {
    "body": "<p>The official sections form one argument rather than a set of independent facts. The cases below deliberately cross section boundaries. For each case, begin with a ledger of system, preparation, energy or momentum transfer, measured distribution, and approximation. Draw arrows only when a causal or mathematical link has been justified.</p><p>A strong synthesis response must do three things. First, it derives at least one relation rather than quoting every formula. Second, it checks the result by units, normalization, or a limiting case. Third, it distinguishes an equilibrium statement from a rate, an ensemble mean from an individual event, and an ideal law from an uncontrolled real system. Those distinctions are where advanced problems usually hide their difficulty.</p>",
    "heading": "Integrated reasoning laboratory"
   },
   {
    "body": "<p>A gas occupies a gravitational field and then a harmonic trap.</p><p><b>Connection task.</b> Use the same equilibrium weighting first for gravity, <i>U=mgh</i>, and then for a harmonic trap, <i>U=κ x<sup>2</sup>/2</i>. Start with hydrostatic balance, derive the barometric exponential, and then generalize it to <i>n ∝ e<sup>−U/(kT)</sup></i>. Normalize the trap distribution and compare its width with the atmospheric scale height. The purpose is to see that two different geometries express the same competition between potential-energy cost and thermal agitation.</p><p><b>Evidence plan.</b> Measure density versus height in an isothermal column and position histograms in traps of several calibrated stiffnesses. Doubling temperature should double the scale height and enlarge trap RMS width by <i>√(2)</i>; quadrupling stiffness should halve that width. Temperature probes and an independent stiffness calibration are essential controls.</p><p><b>Error audit.</b> A tempting failure is assuming a real atmosphere is globally isothermal; another is treating the unnormalized Boltzmann factor as a probability. The first is exposed by measured temperature profiles and macroscopic flows. The second is exposed because its integral need not equal one. In both geometries, check that the exponent is dimensionless and that density concentrates where potential energy is lower.</p><p><b>Boundary statement.</b> Conclude with one sentence describing the domain where the calculation is reliable and one sentence naming the first omitted effect likely to matter outside that domain. This is not a ritual disclaimer. The omitted effect should be tied to an observable deviation, such as peak broadening, altered heat capacity, loss of interference visibility, nonideal pressure, or a changed population ratio.</p>",
    "heading": "Integration case 1 - From atmosphere to Boltzmann law",
    "major": true
   },
   {
    "body": "<p>Energetic molecules leave a liquid, pass a small aperture, and reach a time-of-flight detector.</p><p><b>Connection task.</b> Separate energy-tail suppression, surface escape, aperture crossing, and detector sampling. Start with the rare Boltzmann-weighted population able to escape and finish with the extra outward-normal-speed weighting of an effusive beam. The equilibrium weight determines availability; surface kinetics and the detector transfer function determine the measured rate and spectrum.</p><p><b>Evidence plan.</b> Vary liquid temperature while recording mass loss, liquid cooling, and the time-of-flight distribution beyond a molecular-flow aperture. The escape signal should grow rapidly with temperature, while the detected beam is faster than an unweighted bulk sample. Control background gas, aperture size relative to mean free path, surface area, and detector efficiency.</p><p><b>Error audit.</b> A tempting failure is predicting a liquid from one isolated pair potential; another is using the bulk speed distribution directly for crossing events. The first neglects geometry, correlations, and collective free energy. The second omits the flux factor. A normalized distribution and a detector-response check expose both mistakes.</p><p><b>Boundary statement.</b> Conclude with one sentence describing the domain where the calculation is reliable and one sentence naming the first omitted effect likely to matter outside that domain. This is not a ritual disclaimer. The omitted effect should be tied to an observable deviation, such as peak broadening, altered heat capacity, loss of interference visibility, nonideal pressure, or a changed population ratio.</p>",
    "heading": "Integration case 2 - From liquid tail to molecular beam",
    "major": true
   },
   {
    "body": "<p>A gas velocity distribution is measured while its heat capacity is recorded.</p><p><b>Connection task.</b> Begin with the Gaussian component distribution, use <i>mean(v<sub>x</sub><sup>2</sup>)=kT/m</i> to recover translational equipartition, and then compare that translational storage with rotation and vibration inferred from <i>C<sub>V</sub></i> or <i>γ</i>. Keep component variance, mean speed, and RMS speed distinct throughout.</p><p><b>Evidence plan.</b> Measure a velocity distribution and an adiabatic or calorimetric response over the same temperature range. Translational speed scales grow as <i>√(T)</i>, whereas new internal modes appear as extra heat capacity and a reduction of <i>γ</i>. Calibrate the velocity selection and verify that the gas remains dilute and near equilibrium.</p><p><b>Error audit.</b> A tempting failure is using the Maxwell speed curve as though it were the signed component Gaussian; another is counting one harmonic vibration as only one quadratic term. The first fails support and Jacobian checks. The second misses the kinetic--potential pair and predicts the wrong heat capacity and <i>γ</i>.</p><p><b>Boundary statement.</b> Conclude with one sentence describing the domain where the calculation is reliable and one sentence naming the first omitted effect likely to matter outside that domain. This is not a ritual disclaimer. The omitted effect should be tied to an observable deviation, such as peak broadening, altered heat capacity, loss of interference visibility, nonideal pressure, or a changed population ratio.</p>",
    "heading": "Integration case 3 - From component Gaussian to calorimetry",
    "major": true
   },
   {
    "body": "<p>A diatomic vibration and a high-frequency radiation mode both fail to accept classical thermal energy.</p><p><b>Connection task.</b> Compare classical equipartition with discrete quantum levels. Start from the failed prediction that every mechanically available vibration or radiation mode receives thermal energy, then use <i>P<sub>1</sub>/P<sub>0</sub>=e<sup>−Δ E/(kT)</sup></i> to show freeze-out when <i>Δ E&gt;&gt; kT</i> and recovery of classical behavior when many levels are populated.</p><p><b>Evidence plan.</b> Record <i>γ(T)</i> for a diatomic gas and the spectral energy of a thermal cavity. Raising temperature activates molecular modes and shifts appreciable radiation toward higher frequency. Compare the observed crossover with independently known molecular or electromagnetic spacings; a constant-temperature classical prediction is the control model to reject.</p><p><b>Error audit.</b> A tempting failure is claiming that a stiffer classical spring freezes out; another is applying <i>kT/2</i> to infinitely many field modes without checking convergence. Classical equipartition is stiffness independent, and the unsuppressed mode sum diverges. The decisive check is whether a discrete spacing appears in the dimensionless ratio <i>Δ E/(kT)</i>.</p><p><b>Boundary statement.</b> Conclude with one sentence describing the domain where the calculation is reliable and one sentence naming the first omitted effect likely to matter outside that domain. This is not a ritual disclaimer. The omitted effect should be tied to an observable deviation, such as peak broadening, altered heat capacity, loss of interference visibility, nonideal pressure, or a changed population ratio.</p>",
    "heading": "Integration case 4 - From classical failure to quantum recovery",
    "major": true
   },
   {
    "body": "<p>Choose one case and solve it without looking back at the chapter. Award yourself one point each for: an explicit system boundary; a correct governing relation; a derivation or justification; consistent variables; correct units; a limiting check; an observable prediction; a control measurement; a stated approximation; and a defensible boundary of validity. A score below eight identifies a reasoning step to practice, not a reason to reread passively.</p><p>Now reverse the problem. Begin with a measurement, not a theory, and list at least two mechanisms that could produce it. Design one additional observation that discriminates between them. This habit guards against confirmation bias and prepares the learner for the FRQs, where explanation and experimental design carry the same weight as numerical calculation.</p>",
    "heading": "Integration self-assessment",
    "major": true
   }
  ]
 }
]);
