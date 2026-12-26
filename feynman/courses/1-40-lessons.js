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
    "answer": "<p>One scale height raises a molecule's gravitational potential energy by <span class=\"fl-inline\">kT</span>. For an isothermal atmosphere with constant <span class=\"fl-inline\">g</span>,</p><span class=\"fl-display\">mgH=kT\\quad\\Longrightarrow\\quad H=\\frac{kT}{mg}.</span><p>Doubling the mass halves the scale height. At the original height <span class=\"fl-inline\">H</span> the heavier species has already passed through two of its own scale heights. Its number density is <span class=\"fl-inline\">e^{-2}</span> times its ground value, compared with <span class=\"fl-inline\">e^{-1}</span> for the lighter species.</p>"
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
    "body": "<p>Why can evaporation continue if few molecules exceed the escape energy? In a simple activation model, by what factor does the escape weight change when cooling raises <span class=\"fl-inline\">E_b/(k_BT)</span> from <span class=\"fl-inline\">8</span> to <span class=\"fl-inline\">10</span>?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>Collisions continually redistribute energy. Other molecules can acquire enough energy to leave after the first energetic molecules have escaped. In the stated model the ratio of the new Boltzmann factor to the old one is</p><span class=\"fl-display\">\\frac{e^{-10}}{e^{-8}}=e^{-2}\\approx0.135.</span><p>The escape weight falls to about <span class=\"fl-inline\">14\\%</span> of its initial value. The rate also depends on the supply of molecules at the surface and on other kinetic factors. Without added heat the liquid tends to cool. In a closed vessel the returning vapor can eventually balance the outgoing flux.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The distribution of molecular speeds",
  "page": 9,
  "groups": [
   {
    "body": "<p><b>Counting velocities and speeds.</b> In the rest frame of a classical ideal gas at equilibrium, one Cartesian velocity component has the Gaussian density</p><span class=\"fl-display\">f(v_x)=\\sqrt{\\frac m{2\\pi kT}}\\exp\\left(-\\frac{mv_x^2}{2kT}\\right)</span><p>The three independent component densities multiply to give a joint density proportional to <span class=\"fl-inline\">e^{-mv^2/(2kT)}</span>. To collect every direction with speed between <span class=\"fl-inline\">v</span> and <span class=\"fl-inline\">v+dv</span>, integrate over a spherical shell of volume <span class=\"fl-inline\">4\\pi v^2\\,dv</span> in velocity space. The density per unit speed is</p><span class=\"fl-display\">F(v)=4\\pi\\left(\\frac m{2\\pi kT}\\right)^{3/2}v^2e^{-mv^2/(2kT)},\\quad  v\\ge0</span><p>Each component density peaks at zero. The speed density vanishes there because the shell area shrinks to zero. The peak, the mean and the root-mean-square speed give three distinct measures of a typical speed.</p><span class=\"fl-display\">v_{\\mathrm{mp}}=\\sqrt{\\frac{2kT}m},\\quad \\langle v\\rangle=\\sqrt{\\frac{8kT}{\\pi m}},\\quad  v_{\\mathrm{rms}}=\\sqrt{\\frac{3kT}m}</span><p>Thus <span class=\"fl-inline\">v_{\\rm mp}&lt;\\langle v\\rangle&lt;v_{\\rm rms}</span>. These measures refer to molecules sampled uniformly from the gas.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-40T-11-21.webp\" alt=\"Three velocity components produce the Maxwell speed curve · speed · probability density · most probable mean rms\"></button><figcaption>The speed distribution combines a decreasing Boltzmann factor with an increasing shell of velocity states.</figcaption></figure><p><b>Why crossing counts differ.</b> Imagine two horizontal planes separated by height <span class=\"fl-inline\">h</span> in an isothermal gas. Follow molecules between planes in the collisionless limit. At the lower plane an upward vertical component just sufficient to reach the upper plane satisfies <span class=\"fl-inline\">mu^2/2=mgh</span>. Horizontal motion cannot supply the needed vertical energy.</p><p>Every upward crossing above this threshold produces an upward crossing of the upper plane. At each height the total upward rate is proportional to the local density because the thermal distribution is the same. The barometric ratio <span class=\"fl-inline\">n(h)/n(0)=e^{-mgh/(kT)}</span> therefore gives</p><span class=\"fl-display\">\\frac{J_{&gt;u}(0)}{J_{&gt;0}(0)}=\\exp\\left(-\\frac{mu^2}{2kT}\\right)</span><p>A molecule with <span class=\"fl-inline\">v_z&gt;0</span> can reach the lower plane within <span class=\"fl-inline\">dt</span> from a distance <span class=\"fl-inline\">v_z\\,dt</span>. If <span class=\"fl-inline\">f(v_z)</span> describes molecules present in the bulk, the rate per unit area crossing with <span class=\"fl-inline\">v_z&gt;u</span> is</p><span class=\"fl-display\">J_{&gt;u}=n\\int_u^\\infty v_zf(v_z)\\,dv_z</span><p>Let <span class=\"fl-inline\">J_0</span> denote the full upward flux at the lower plane. Differentiate <span class=\"fl-inline\">J_{&gt;u}=J_0 e^{-mu^2/(2kT)}</span> with respect to the threshold and use the integral’s lower limit.</p><span class=\"fl-display\">-nu f(u)=-J_0\\frac{mu}{kT}e^{-mu^2/(2kT)}.</span><p>For <span class=\"fl-inline\">u&gt;0</span> cancel the common factor <span class=\"fl-inline\">-u</span>. Continuity supplies the value at zero and symmetry supplies the negative half of the Gaussian. Normalizing over both signs fixes the prefactor in the first equation.</p><p>Collisions in a real gas can interrupt a particular flight. At equilibrium they also redistribute velocities while preserving the Maxwell distribution. The same crossing weight applies locally at an opening small compared with the mean free path.</p>"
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
   },
   {
    "heading": "Worked example 8A - Energy carried out through a small hole",
    "kind": "example",
    "body": "<p><b>Problem.</b> A dilute monatomic gas escapes into vacuum through an aperture much smaller than the mean free path. Find the mean kinetic energy per departing atom. Compare it with the mean for an atom chosen from the vessel.</p><p><b>Solution.</b> Write <span class=\"fl-inline\">\\alpha=m/(2kT)</span>. The bulk speed density is proportional to <span class=\"fl-inline\">v^2e^{-\\alpha v^2}</span>. At a given direction the crossing rate has one extra factor of <span class=\"fl-inline\">v\\cos\\theta</span>. Integrating over outward directions gives a constant angular factor, leaving a speed weight <span class=\"fl-inline\">v^3e^{-\\alpha v^2}</span>.</p><p>Take a weighted average of <span class=\"fl-inline\">mv^2/2</span>. The unknown normalization cancels.</p><span class=\"fl-display\">\\langle K\\rangle_{\\rm out}=\\frac m2\\frac{\\int_0^\\infty v^5e^{-\\alpha v^2}\\,dv}{\\int_0^\\infty v^3e^{-\\alpha v^2}\\,dv}.</span><p>Substituting <span class=\"fl-inline\">y=\\alpha v^2</span> makes the numerator proportional to <span class=\"fl-inline\">\\int_0^\\infty y^2e^{-y}dy=2</span> and the denominator to <span class=\"fl-inline\">\\int_0^\\infty ye^{-y}dy=1</span>. The two extra powers of speed supply one additional factor <span class=\"fl-inline\">1/\\alpha</span>.</p><span class=\"fl-display\">\\langle K\\rangle_{\\rm out}=\\frac m2\\frac2\\alpha=2kT.</span><p>An atom in the vessel carries <span class=\"fl-inline\">3kT/2</span> on average. Each escaping atom therefore removes an extra <span class=\"fl-inline\">kT/2</span> on average. A slowly leaking, insulated vessel cools as the remaining atoms re-equilibrate.</p>"
   },
   {
    "heading": "Self-check - Keeping the leaking gas warm",
    "kind": "check",
    "body": "<p>A rigid vessel of monatomic gas loses <span class=\"fl-inline\">10^{18}</span> atoms per second by effusion at <span class=\"fl-inline\">300\\,\\mathrm K</span>. How much heater power keeps its temperature fixed if there are no other heat transfers? Use <span class=\"fl-inline\">k=1.38\\times10^{-23}\\,\\mathrm{J/K}</span>.</p>",
    "answer": "<p>At constant temperature, losing each atom already reduces the internal energy required in the vessel by <span class=\"fl-inline\">3kT/2</span>. The departing atom carries away <span class=\"fl-inline\">2kT</span> on average. The heater supplies the difference.</p><span class=\"fl-display\">P=\\dot N_{\\rm out}\\left(2kT-\\tfrac32 kT\\right)</span><span class=\"fl-display\">\\simeq2.07\\times10^{-3}\\,\\mathrm W.</span><p>Supplying the entire outgoing energy of <span class=\"fl-inline\">8.28\\,\\mathrm{mW}</span> would keep total energy fixed as the population falls. That would raise the temperature.</p>"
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
    "answer": "<p>A quantum oscillator needs a whole energy spacing <span class=\"fl-inline\">\\hbar\\omega</span> to leave the ground state. For <span class=\"fl-inline\">x=\\hbar\\omega/(kT)</span> the ratio of neighboring thermal populations is <span class=\"fl-inline\">e^{-x}</span>. Summing the geometric distribution gives the energy above the ground state,</p><span class=\"fl-display\">\\langle E_{\\rm th}\\rangle=\\frac{\\hbar\\omega}{e^x-1}.</span><p>When <span class=\"fl-inline\">x\\gg1</span>, the exponential suppresses excitations and the heat capacity is small. When <span class=\"fl-inline\">x\\ll1</span>, using <span class=\"fl-inline\">e^x-1\\simeq x</span> gives <span class=\"fl-inline\">\\langle E_{\\rm th}\\rangle\\simeq kT</span>. This recovers classical equipartition for the two quadratic terms of one oscillator.</p>"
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
    "body": "<p>A student fits one exponential to the density throughout a real atmosphere. Which assumptions would make that fit reliable? What plot would expose a changing scale height?</p>",
    "heading": "Applying the barometric law",
    "kind": "check",
    "answer": "<p>The simple law assumes ideal behavior, hydrostatic equilibrium, nearly constant gravity, uniform temperature and a fixed molecular mass or mixture composition. Then</p><span class=\"fl-display\">\\ln\\frac{n(h)}{n(0)}=-\\frac{h}{H}.</span><p>Plot this logarithm against altitude. A straight line has constant slope <span class=\"fl-inline\">-1/H</span>. Curvature suggests checking the temperature profile, composition and flow before using a single scale height.</p>"
   },
   {
    "body": "<p>Two nondegenerate states are separated by <span class=\"fl-inline\">5kT</span>. The lower one contains about a million particles. Would an equilibrium sample necessarily have an empty upper state?</p>",
    "heading": "A high-energy state",
    "kind": "check",
    "answer": "<p>The upper-to-lower ratio is <span class=\"fl-inline\">e^{-5}\\simeq0.00674</span>. The predicted upper count is about <span class=\"fl-inline\">6740</span>. A small relative probability can still produce many observations in a large sample. Individual counts fluctuate about that prediction.</p>"
   },
   {
    "body": "<p>A table lists three energies as <span class=\"fl-inline\">0</span>, <span class=\"fl-inline\">\\epsilon</span> and <span class=\"fl-inline\">2\\epsilon</span>. Another table uses <span class=\"fl-inline\">-2\\epsilon</span>, <span class=\"fl-inline\">-\\epsilon</span> and <span class=\"fl-inline\">0</span>. How would switching tables change the equilibrium probabilities?</p>",
    "heading": "Changing the energy reference",
    "kind": "check",
    "answer": "<p>Every energy in the second table is lower by <span class=\"fl-inline\">2\\epsilon</span>. Each Boltzmann weight increases by the common factor <span class=\"fl-inline\">e^{2\\epsilon/(kT)}</span>. The sum used to normalize them increases by the same factor, so the probabilities and their ratios stay unchanged.</p>"
   },
   {
    "body": "<p>A nondegenerate ground level lies below four states of equal energy by <span class=\"fl-inline\">\\Delta E=kT\\ln2</span>. What fraction of particles occupy the upper level if these are the only states?</p>",
    "heading": "Counting distinct states",
    "kind": "check",
    "answer": "<p>Each upper state has weight <span class=\"fl-inline\">e^{-\\ln2}=1/2</span> relative to the ground state. There are four such states, so the upper weight is <span class=\"fl-inline\">4(1/2)=2</span>. The upper fraction is then</p><span class=\"fl-display\">\\frac{2}{1+2}=\\frac23.</span><p>Count the states by adding their weights. Multiplying the gap by four in the exponent would describe a different energy.</p>"
   },
   {
    "body": "<p>The Boltzmann factor is a single exponential. Why does that simplicity fail to give the average separation of neighboring molecules in a dense liquid immediately?</p>",
    "heading": "Finding an average in a liquid",
    "kind": "check",
    "answer": "<p>The energy depends on the positions of many molecules together. To find a pair separation distribution, sum or integrate over the positions of the other molecules with the appropriate statistical weights. Even for an isolated pair, a shell of radius <span class=\"fl-inline\">r</span> has a volume proportional to <span class=\"fl-inline\">r^2\\,dr</span>. In a liquid, correlations with neighbors further change which separations are likely.</p>"
   },
   {
    "body": "<p>If every escaped molecule carried away exactly the average energy per molecule of the liquid, what would happen to the average energy left behind? How does actual evaporation differ?</p>",
    "heading": "Which molecules evaporate?",
    "kind": "check",
    "answer": "<p>Removing the mean share would leave the mean unchanged. In evaporation, molecules reaching the surface with enough energy to overcome attraction and move outward are favored. Escape consumes energy and leaves the remaining liquid cooler in the absence of compensating heat flow. Collisions restore the high-energy tail as the liquid re-equilibrates.</p>"
   },
   {
    "body": "<p>A histogram of <span class=\"fl-inline\">v_x</span> for a stationary Maxwell gas peaks at zero. Should a histogram of speed <span class=\"fl-inline\">v</span> in equally wide bins also peak there?</p>",
    "heading": "Zero component and zero speed",
    "kind": "check",
    "answer": "<p>No. Many molecules can have small <span class=\"fl-inline\">v_x</span> while moving rapidly along the other axes. Speed near zero requires all three components to be small. The number of vectors in a narrow shell is proportional to <span class=\"fl-inline\">4\\pi v^2\\,dv</span>. This factor makes the speed density vanish at zero and peak at a positive speed.</p>"
   },
   {
    "body": "<p>You need three estimates from a Maxwell distribution. Which speed identifies the tallest narrow bin, which gives mean distance traveled per unit time, and which reproduces the mean kinetic energy?</p>",
    "heading": "Choosing a speed statistic",
    "kind": "check",
    "answer": "<p>At equal bin widths the peak gives the most probable speed. Average the speed magnitudes for distance traveled per unit time. Use <span class=\"fl-inline\">\\sqrt{\\langle v^2\\rangle}</span> in <span class=\"fl-inline\">mv^2/2</span> to reproduce the mean kinetic energy. For a Maxwell gas the three values satisfy</p><span class=\"fl-display\">\\sqrt{\\frac{2kT}{m}}&lt;\\sqrt{\\frac{8kT}{\\pi m}}&lt;\\sqrt{\\frac{3kT}{m}}.</span><p>The distinctions persist at any positive temperature in the classical model.</p>"
   },
   {
    "body": "<p>Two groups of molecules moving toward a small hole have equal number densities. The first group has twice the normal velocity of the second. In the molecular-flow limit, how many molecules from each group escape in the same short interval?</p>",
    "heading": "Which molecules reach a small opening?",
    "kind": "check",
    "answer": "<p>The first group contributes twice as many. In time <span class=\"fl-inline\">\\Delta t</span>, particles with outward component <span class=\"fl-inline\">v_x</span> can reach the aperture from a slab of thickness <span class=\"fl-inline\">v_x\\Delta t</span>. The count is proportional to <span class=\"fl-inline\">nA v_x\\Delta t</span>. Faster outward motion is overrepresented in the escaping flux compared with the gas inside.</p>"
   },
   {
    "body": "<p>A classical bond vibration is modeled by <span class=\"fl-inline\">E=p^2/(2\\mu)+\\kappa x^2/2</span>. How much thermal energy does this one mode store on average?</p>",
    "heading": "Counting the energy of a vibration",
    "kind": "check",
    "answer": "<p>Both terms are quadratic. Motion contributes <span class=\"fl-inline\">kT/2</span> and displacement contributes another <span class=\"fl-inline\">kT/2</span>. Together they give <span class=\"fl-inline\">kT</span> and a heat capacity of <span class=\"fl-inline\">k</span> per molecule in the classical regime. Counting only the kinetic term loses half of the energy.</p>"
   },
   {
    "body": "<p>At fixed temperature the stiffness of a harmonic spring increases by a factor of four. How does the classical mean potential energy change? Why can the quantum prediction differ?</p>",
    "heading": "A stiffer spring",
    "kind": "check",
    "answer": "<p>Classically <span class=\"fl-inline\">\\langle x^2\\rangle=kT/\\kappa</span> falls by a factor of four. Multiplication by <span class=\"fl-inline\">\\kappa/2</span> leaves the mean potential energy at <span class=\"fl-inline\">kT/2</span>. In the quantum model the spacing <span class=\"fl-inline\">\\hbar\\sqrt{\\kappa/\\mu}</span> doubles. If this spacing becomes large compared with <span class=\"fl-inline\">kT</span>, thermal excitation is strongly suppressed.</p>"
   },
   {
    "body": "<p>A diatomic gas obeys <span class=\"fl-inline\">PV=NkT</span> closely but has a lower heat capacity than a fully classical model predicts. Can one measurement agree with kinetic theory while the other exposes its limits?</p>",
    "heading": "Where classical predictions survive",
    "kind": "check",
    "answer": "<p>Yes. The translational states can be close enough in energy for classical statistics to describe pressure. The vibrational spacing of the same molecules can be large compared with <span class=\"fl-inline\">kT</span>, suppressing vibrational heat capacity. Raising the temperature can restore the classical contribution from vibration while the gas remains dilute and the molecules stay intact.</p>"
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
    "body": "<p>Write the kinetic energy of a molecule in a stationary gas as <span class=\"fl-inline\">m(v_x^2+v_y^2+v_z^2)/2</span>. Its Boltzmann weight factors into one function per axis. Integrating over <span class=\"fl-inline\">v_y</span> and <span class=\"fl-inline\">v_z</span> therefore leaves a constant times <span class=\"fl-inline\">\\exp[-mv_x^2/(2kT)]</span>.</p><p>Use <span class=\"fl-inline\">\\int_{-\\infty}^{\\infty}e^{-ax^2}\\,dx=\\sqrt{\\pi/a}</span> with <span class=\"fl-inline\">a=m/(2kT)</span> to normalize.</p><span class=\"fl-display\">f(v_x)=\\sqrt{\\frac{m}{2\\pi kT}}e^{-mv_x^2/(2kT)}.</span><p>The two signs of <span class=\"fl-inline\">v_x</span> are equally likely. The mean is zero and the variance is <span class=\"fl-inline\">kT/m</span>. A detector measuring the signed component should see a distribution centered at zero, broadening by a factor of two when the absolute temperature quadruples.</p>",
    "heading": "Why one velocity component is Gaussian"
   },
   {
    "body": "<p>For independent Gaussian components the density in velocity space depends only on <span class=\"fl-inline\">v=|\\mathbf v|</span>. All vectors with speeds between <span class=\"fl-inline\">v</span> and <span class=\"fl-inline\">v+dv</span> lie in a shell of radius <span class=\"fl-inline\">v</span> and thickness <span class=\"fl-inline\">dv</span>. Multiply the density per unit volume by the shell area to get a density per unit speed.</p><span class=\"fl-display\">F(v)=4\\pi v^2\\left(\\frac{m}{2\\pi kT}\\right)^{3/2}e^{-mv^2/(2kT)}.</span><p>The probability in a narrow speed bin is approximately <span class=\"fl-inline\">F(v)\\,\\Delta v</span> for <span class=\"fl-inline\">v\\ge0</span>. The factor <span class=\"fl-inline\">v^2</span> makes the density vanish at zero even though the corresponding vector density is largest there. Integrating over all nonnegative speeds counts each vector once.</p>",
    "heading": "From a velocity vector to a speed"
   },
   {
    "body": "<p>Write <span class=\"fl-inline\">a=m/(2kT)</span>. The most probable speed maximizes <span class=\"fl-inline\">v^2e^{-av^2}</span>. Differentiating gives <span class=\"fl-inline\">2ve^{-av^2}(1-av^2)</span>, so the positive maximum is <span class=\"fl-inline\">v_{\\rm mp}=1/\\sqrt a=\\sqrt{2kT/m}</span>.</p><p>For the mean, multiply the speed density by <span class=\"fl-inline\">v</span> and integrate. With <span class=\"fl-inline\">u=av^2</span>,</p><span class=\"fl-display\">\\int_0^\\infty v^3e^{-av^2}\\,dv=\\frac{1}{2a^2}\\int_0^\\infty ue^{-u}\\,du</span><span class=\"fl-display\">=\\frac{1}{2a^2}.</span><p>Multiplication by <span class=\"fl-inline\">4\\pi(a/\\pi)^{3/2}</span> gives <span class=\"fl-inline\">\\langle v\\rangle=\\sqrt{8kT/(\\pi m)}</span>. Finally, the three component variances add to <span class=\"fl-inline\">\\langle v^2\\rangle=3kT/m</span>. Taking the square root gives <span class=\"fl-inline\">v_{\\rm rms}=\\sqrt{3kT/m}</span>. The dimensionless coefficients obey <span class=\"fl-inline\">\\sqrt2&lt;\\sqrt{8/\\pi}&lt;\\sqrt3</span>.</p>",
    "heading": "Three questions about one speed distribution"
   },
   {
    "body": "<p>In the classical regime each independent quadratic term in the energy contributes <span class=\"fl-inline\">kT/2</span> on average. With <span class=\"fl-inline\">f</span> active terms per molecule, the thermal part of the internal energy of <span class=\"fl-inline\">N</span> molecules is</p><span class=\"fl-display\">U=\\frac f2 NkT.</span><p>A linear rigid molecule has three translational and two rotational terms. Adding one harmonic vibration adds both <span class=\"fl-inline\">p^2/(2\\mu)</span> and <span class=\"fl-inline\">\\kappa x^2/2</span>, where <span class=\"fl-inline\">\\mu</span> is the reduced mass. The count rises from five to seven. One vibration thus adds <span class=\"fl-inline\">NkT</span> to the classical thermal energy of the gas.</p><p>Check the temperature range. A mode with quantum spacing much greater than <span class=\"fl-inline\">kT</span> contributes much less than this classical estimate.</p>",
    "heading": "Counting quadratic energy terms"
   },
   {
    "body": "<p>When the number <span class=\"fl-inline\">f</span> of active quadratic terms stays fixed, differentiating the thermal energy gives <span class=\"fl-inline\">C_V=fNk/2</span>. For an ideal gas <span class=\"fl-inline\">C_P=C_V+Nk</span>, hence</p><span class=\"fl-display\">\\gamma=1+\\frac2f,\\qquad f=\\frac{2}{\\gamma-1}.</span><p>For <span class=\"fl-inline\">\\gamma=1.40</span> this gives <span class=\"fl-inline\">f=5</span>. As vibration becomes active, the ratio can fall toward <span class=\"fl-inline\">9/7</span>. During the crossover, <span class=\"fl-inline\">2/(\\gamma-1)</span> can be nonintegral because the vibrational heat capacity changes continuously. Interpreting it as an exact integer count there would be misleading.</p>",
    "heading": "Inferring active modes from heat capacities"
   },
   {
    "body": "<p>A quantum harmonic oscillator has equally spaced levels separated by <span class=\"fl-inline\">\\Delta E=\\hbar\\omega</span>. In equilibrium successive populations have ratio</p><span class=\"fl-display\">q=\\frac{P_1}{P_0}=e^{-\\Delta E/(kT)}.</span><p>Each higher level introduces one more factor of <span class=\"fl-inline\">q</span>. Their geometric sum is <span class=\"fl-inline\">1/(1-q)</span>, so the ground-state fraction is <span class=\"fl-inline\">1-q</span>. For <span class=\"fl-inline\">\\Delta E=5kT</span>, <span class=\"fl-inline\">q\\simeq0.0067</span> and more than <span class=\"fl-inline\">99\\%</span> of the oscillators occupy the ground state.</p><p>At high temperature many levels are populated. The average energy above the ground state is <span class=\"fl-inline\">\\Delta E\\,q/(1-q)</span>, which tends to <span class=\"fl-inline\">kT</span> as <span class=\"fl-inline\">\\Delta E/(kT)</span> becomes small. The constant ground-state energy contributes no heat capacity.</p>",
    "heading": "How a mode freezes out"
   },
   {
    "body": "<p>In each case, identify the quantity being sampled. A distribution measured at a random instant, a flux crossing a surface and an energy change during heating are different observables. Decide which weighting or derivative connects the model to the instrument, then compare your prediction with the hidden calculation.</p>",
    "heading": "Connecting an equilibrium model to an experiment"
   },
   {
    "body": "<p>A dilute gas at a common temperature is studied first in a gravitational field and then in a one-dimensional harmonic trap. Derive the density profiles. How does doubling the temperature affect each characteristic length? What change in trap stiffness halves the width at fixed temperature?</p>",
    "heading": "From a vertical column to a harmonic trap",
    "major": true,
    "kind": "check",
    "answer": "<p>Hydrostatic balance gives <span class=\"fl-inline\">kT\\,dn/dh=-mgn</span>. Integration yields <span class=\"fl-inline\">n(h)=n(0)e^{-h/H}</span> with <span class=\"fl-inline\">H=kT/(mg)</span>. The same Boltzmann weight <span class=\"fl-inline\">e^{-U/(kT)}</span> applied to <span class=\"fl-inline\">U=\\kappa x^2/2</span> gives a Gaussian. Normalize over the line to get</p><span class=\"fl-display\">p(x)=\\frac{1}{\\sqrt{2\\pi}\\,\\sigma}e^{-x^2/(2\\sigma^2)},</span><span class=\"fl-display\">\\sigma=\\sqrt{\\frac{kT}{\\kappa}}.</span><p>Doubling <span class=\"fl-inline\">T</span> doubles the scale height and multiplies the rms trap width by <span class=\"fl-inline\">\\sqrt2</span>. Quadrupling <span class=\"fl-inline\">\\kappa</span> halves the trap width. Test the prediction by measuring the temperature along the column and calibrating the trap stiffness independently. A temperature gradient invalidates the isothermal exponential.</p>"
   },
   {
    "body": "<p>Molecules leaving a liquid form an equilibrated vapor. A small hole samples the vapor into vacuum and a detector measures flight times over distance <span class=\"fl-inline\">L</span>. Does the detector see the bulk speed distribution? Explain how raising the liquid temperature affects the signal.</p>",
    "heading": "From evaporation to a measured flight time",
    "major": true,
    "kind": "check",
    "answer": "<p>Higher temperature increases the weight of energetic molecules able to leave the liquid. The escape rate also depends on interactions near the surface and on the outward component of velocity. Measure mass loss and liquid temperature together, since evaporation can cool the liquid.</p><p>If the hole is small compared with the vapor mean free path, crossing counts are weighted by the outward normal velocity <span class=\"fl-inline\">v\\cos\\theta</span>. Angular averaging over an isotropic vapor leaves a speed density proportional to <span class=\"fl-inline\">vF(v)</span>, favoring faster particles. For a short release pulse and a fixed flight path,</p><span class=\"fl-display\">v=\\frac L t,\\qquad \\left|\\frac{dv}{dt}\\right|=\\frac{L}{t^2}.</span><p>Multiply the beam speed density evaluated at <span class=\"fl-inline\">L/t</span> by <span class=\"fl-inline\">L/t^2</span> to predict the time density. Check aperture size, background gas, detector efficiency and geometry before interpreting a shift toward shorter times.</p>"
   },
   {
    "body": "<p>A dilute linear diatomic gas has a Gaussian <span class=\"fl-inline\">v_x</span> distribution of variance <span class=\"fl-inline\">kT/m</span> at two temperatures. The measured molar heat capacity <span class=\"fl-inline\">C_V</span> rises from <span class=\"fl-inline\">5R/2</span> toward <span class=\"fl-inline\">7R/2</span>. Is this evidence that the translational distribution has stopped obeying equipartition?</p>",
    "heading": "From a Gaussian component to a heat capacity",
    "major": true,
    "kind": "check",
    "answer": "<p>No. Each component still has mean energy <span class=\"fl-inline\">m\\langle v_x^2\\rangle/2=kT/2</span>. Adding all three gives the same translational contribution <span class=\"fl-inline\">3R/2</span> per mole per kelvin. The speed distribution has a shell factor <span class=\"fl-inline\">4\\pi v^2</span>, so use the signed component data to measure that variance directly.</p><p>Two rotational terms account for the next <span class=\"fl-inline\">R</span>. One vibration supplies a kinetic and a potential term when fully excited, increasing <span class=\"fl-inline\">C_V</span> by a further <span class=\"fl-inline\">R</span>. The corresponding ratio <span class=\"fl-inline\">\\gamma=1+R/C_V</span> falls from <span class=\"fl-inline\">7/5</span> toward <span class=\"fl-inline\">9/7</span>. Test both predictions using a velocity calibration and a heat-capacity measurement over the same temperature range.</p>"
   },
   {
    "body": "<p>Compare a molecular vibration and a cavity radiation mode, each with level spacing <span class=\"fl-inline\">hf</span>. Why do both contribute much less thermal energy than the classical prediction when <span class=\"fl-inline\">hf=10kT</span>? What would you observe as <span class=\"fl-inline\">T</span> increases?</p>",
    "heading": "From a molecular vibration to a radiation mode",
    "major": true,
    "kind": "check",
    "answer": "<p>Classical equipartition assigns <span class=\"fl-inline\">kT</span> to each harmonic mode, regardless of frequency. With discrete levels, the ratio of adjacent populations is <span class=\"fl-inline\">q=e^{-hf/(kT)}</span>. At the specified spacing, <span class=\"fl-inline\">q=e^{-10}\\simeq4.54\\times10^{-5}</span>, so the modes are overwhelmingly in their ground states.</p><span class=\"fl-display\">\\frac{\\langle E\\rangle-E_0}{kT}=\\frac{10}{e^{10}-1}\\simeq0.000454.</span><p>At higher temperature the ratio <span class=\"fl-inline\">hf/(kT)</span> decreases. The molecular heat capacity grows, reducing the gas's <span class=\"fl-inline\">\\gamma</span> as vibration becomes active. The cavity spectrum gains appreciable thermal energy at higher frequencies. Compare the crossover in each experiment with the measured mode spacing. In the limit <span class=\"fl-inline\">hf\\ll kT</span> each mode approaches <span class=\"fl-inline\">kT</span> of thermal energy.</p>"
   },
   {
    "body": "<p>Try one case again with the solution covered. Give one point each for defining the system, preparation, sampling rule, governing equation and observable. Add one each for deriving a step, checking units, testing a limit, naming a model assumption and proposing a control. If you have fewer than eight points, practice the missing pieces in a different case.</p><p>To check the reasoning in reverse, suppose a molecular beam arrives earlier than expected. A hotter vapor and preferential detection of faster molecules can both shift the measured times. Describe a temperature or efficiency measurement that could distinguish them.</p>",
    "heading": "Check a distribution against data",
    "major": true
   }
  ]
 }
]);
