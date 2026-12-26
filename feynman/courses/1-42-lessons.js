Feynman.add('1-42', 'lessons', [
 {
  "id": "1",
  "title": "Evaporation",
  "page": 5,
  "groups": [
   {
    "body": "<p>Imagine a liquid in a closed vessel with its vapor. Let <i>1/V<sub>a</sub></i> be a rough molecular number density in the liquid, so <i>V<sub>a</sub></i> is the volume per molecule. Let <i>n</i> be the vapor number density. Moving a molecule from the bound liquid environment into the dilute vapor costs energy <i>W&gt;0</i>. The elementary equilibrium population rule then suggests</p><span class=\"fl-display\">\\frac n{1/V_a}=e^{-W/kT},\\quad  nV_a=e^{-W/kT}</span><p>This expression is most trustworthy away from the critical point, when vapor is dilute and the liquid density is nearly fixed. The important result is the exponential. Molecular rotations, vibrations, translational state counting, interactions, and surface structure modify the prefactor and can give temperature dependence not shown in this schematic model.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-42T-05-14.webp\" alt=\"Escaping and returning molecular fluxes set vapor equilibrium · equilibrium: upward flux equals return flux\"></button><figcaption>At phase equilibrium, upward escape flux balances downward capture flux; pumping removes the returning flux.</figcaption></figure>",
    "heading": "Two phases and an energy cost",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Estimate the ratio of vapor to liquid number density at <span class=\"fl-inline\">400\\,\\mathrm K</span> for a molecular escape energy of <span class=\"fl-inline\">0.40\\,\\mathrm{eV}</span>. Use the chapter’s simple state-counting model.</p><p><b>Solution.</b> The liquid density is <span class=\"fl-inline\">1/V_a</span>, so the ratio is <span class=\"fl-inline\">nV_a</span>. With <span class=\"fl-inline\">k=8.61733\\times10^{-5}\\,\\mathrm{eV/K}</span> the thermal energy is <span class=\"fl-inline\">0.03447\\,\\mathrm{eV}</span>. Compare it with the barrier before evaluating the Boltzmann factor.</p><span class=\"fl-display\">\\frac W{kT}=11.6045,\\quad  nV_a=e^{-11.6045}=9.12\\times10^{-6}</span><p>In this estimate a fixed volume of vapor has roughly nine molecules for every million in the same volume of liquid. The energy cost is modest in electronvolts but exceeds eleven thermal units.</p>",
    "heading": "Worked Example 1 -- Vapor-density ratio",
    "kind": "example"
   },
   {
    "body": "<p>At phase equilibrium, molecules continually leave and return. Write <span class=\"fl-inline\">n</span> for the vapor density and <span class=\"fl-inline\">v</span> for a characteristic thermal speed. Ignoring angular and sticking factors of order one gives the scaling of the condensation flux,</p><span class=\"fl-display\">\\Phi_c\\sim nv</span><p><b>Counting molecules headed toward a surface.</b> In an isotropic vapor with mean speed <span class=\"fl-inline\">\\bar v</span>, a direction at angle <span class=\"fl-inline\">\\theta</span> to the inward normal contributes the velocity projection <span class=\"fl-inline\">v\\cos\\theta</span>. Average over incident directions using the full-sphere probability measure,</p><span class=\"fl-display\">J_{\\rm in}=n\\bar v\\int_0^{\\pi/2}\\cos\\theta\\,\\frac{\\sin\\theta}{2}\\,d\\theta</span><span class=\"fl-display\">=\\frac14 n\\bar v.</span><p>Only half the molecules head toward the surface, and the conditional mean of the cosine for that half is <span class=\"fl-inline\">1/2</span>. The captured flux equals <span class=\"fl-inline\">J_{\\rm in}</span> if all stick.</p><p><b>Estimating attempts to leave.</b> Let <span class=\"fl-inline\">A</span> be the surface area per molecule and <span class=\"fl-inline\">D</span> the thickness of one molecular layer. About <span class=\"fl-inline\">1/A</span> molecules per unit area try to escape on a time scale <span class=\"fl-inline\">D/v</span>. The Boltzmann factor estimates the fraction that can pay the binding energy.</p><span class=\"fl-display\">\\Phi_e\\sim\\frac1A\\frac vD e^{-W/kT}\\sim\\frac v{V_a}e^{-W/kT}</span><p>Here <span class=\"fl-inline\">AD\\sim V_a</span>. Equating the two rough flux estimates gives the exponential density dependence <span class=\"fl-inline\">nV_a\\sim e^{-W/(kT)}</span>. Keeping an exact factor on only one side would imply more precision than this model supports.</p><p>Molecules that barely clear the barrier convert most of their available kinetic energy into potential energy. Selection of energetic molecules inside the liquid can therefore produce outgoing molecules with ordinary thermal speeds.</p>",
    "heading": "Flux balance",
    "major": true
   },
   {
    "body": "<p>At equilibrium, does evaporation stop?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>No. At equilibrium an equal number of molecules cross each way on average, so the net flux is zero. If 1000 molecules per second evaporate from a patch, about 1000 per second must condense on it in steady equilibrium. A constant liquid level measures the difference between those rates.</p>"
   },
   {
    "body": "<p>If vapor is swept away as soon as it forms, the condensation flux is nearly removed and evaporation becomes a net loss. Rather than trust a crude escape calculation, use the accurately measured equilibrium vapor density. At equilibrium, the outgoing rate must equal the fraction of incoming molecules that would be captured. If <i>R</i> is a reflection probability, the sticking probability is <i>1-R</i>, and</p><span class=\"fl-display\">\\Phi_e\\sim nv(1-R)</span><p>This relation predicts maximum evaporation into a good vacuum from equilibrium vapor data. Latent cooling can lower the surface temperature, so maintaining a specified <i>T</i> may require heat input. Mass transport away from the interface can also become rate limiting; the kinetic surface flux is not always the bottleneck.</p>",
    "heading": "Pumped evaporation and surface accommodation",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> At fixed <span class=\"fl-inline\">W=0.40\\,\\mathrm{eV}</span>, by what factor does the predicted vapor density increase between <span class=\"fl-inline\">T_1=350\\,\\mathrm K</span> and <span class=\"fl-inline\">T_2=370\\,\\mathrm K</span>?</p><p><b>Solution.</b> Keep the density prefactor fixed. Dividing the two equilibrium expressions eliminates the uncertain prefactor and gives</p><span class=\"fl-display\">\\frac{n_2}{n_1}=\\exp\\left[\\frac Wk\\left(\\frac1{T_1}-\\frac1{T_2}\\right)\\right]</span><p>The exponent is <span class=\"fl-inline\">(4642\\,\\mathrm K)(1/T_1-1/T_2)</span> when the energies are in electronvolts and temperatures in kelvin. It is positive because the hotter vapor pays a smaller cost in thermal units.</p><span class=\"fl-display\">\\frac{n_2}{n_1}\\simeq e^{0.71688}\\simeq2.05.</span><p>An increase of less than six percent in temperature roughly doubles the predicted vapor density.</p>",
    "heading": "Worked Example 2 -- Effect of temperature",
    "kind": "example"
   },
   {
    "body": "<p>An order-one uncertainty in collision geometry matters far less than an exponent changing by several units. That does not make the prefactor irrelevant for precision work; it means the simple model is especially good at predicting temperature sensitivity over a limited range.</p>",
    "heading": "Misconception repair 1 -- Prefactor versus exponential",
    "kind": "alert"
   },
   {
    "heading": "Self-check · The missing angular factor",
    "kind": "check",
    "body": "<p>An isotropic vapor has density <span class=\"fl-inline\">2.0\\times10^{20}\\,\\mathrm{m^{-3}}</span> and mean speed <span class=\"fl-inline\">400\\,\\mathrm{m/s}</span>. If three quarters of the incident molecules stick, what is the gross equilibrium evaporation flux?</p>",
    "answer": "<p>The incident flux is <span class=\"fl-inline\">n\\bar v/4=2.0\\times10^{22}\\,\\mathrm{m^{-2}s^{-1}}</span>. Multiply by the sticking fraction. At equilibrium the gross evaporation flux equals the captured flux,</p><span class=\"fl-display\">\\Phi_e=0.75J_{\\rm in}=1.5\\times10^{22}\\,\\mathrm{m^{-2}s^{-1}}.</span><p>The net transfer is zero even though both rates are large.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "Thermionic emission",
  "page": 7,
  "groups": [
   {
    "body": "<p>An electron leaving a metal must overcome a surface barrier. Write the work function as an energy <span class=\"fl-inline\">\\Phi</span> or as <span class=\"fl-inline\">e\\phi</span> for a barrier potential <span class=\"fl-inline\">\\phi</span>, with <span class=\"fl-inline\">e</span> the positive elementary charge. In the evaporation analogy the relative thermal population outside the metal contains</p><span class=\"fl-display\">e^{-\\Phi/kT}=e^{-e\\phi /kT}</span><p>A positive collecting electrode removes escaping electrons much as a pump removes vapor. Multiply their outward number flux by the charge magnitude to estimate the current density,</p><span class=\"fl-display\">j\\sim e\\frac v{V_a}e^{-e\\phi /kT}</span><p>The exponential captures the large sensitivity to temperature. Real conduction electrons obey Fermi–Dirac statistics. A more accurate clean-surface model gives the Richardson–Dushman law for the saturation current density,</p><span class=\"fl-display\">j=A_{\\rm R}T^2 e^{-\\Phi/(kT)}.</span><p>The effective coefficient <span class=\"fl-inline\">A_{\\rm R}</span> and work function can depend on the material and exposed crystal faces. Contamination, an applied field and charge in the gap can change the measured current.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-42T-08-17.webp\" alt=\"Thermal electrons must surmount a surface work-function barrier · position · electron energy · work function\"></button><figcaption>A thermal electron population samples a work-function barrier while a positive collector removes successful escapees.</figcaption></figure>",
    "heading": "Electron evaporation from a metal",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> How many units of thermal energy are needed to overcome a work function of <span class=\"fl-inline\">2.5\\,\\mathrm{eV}</span> at <span class=\"fl-inline\">2000\\,\\mathrm K</span>? Estimate the resulting exponential suppression.</p><p><b>Solution.</b> Use <span class=\"fl-inline\">k</span> in electronvolts per kelvin so that the thermal energy <span class=\"fl-inline\">kT\\simeq0.1723\\,\\mathrm{eV}</span> can be compared directly with the work function.</p><span class=\"fl-display\">\\frac{\\Phi}{kT}=\\frac{2.5}{(8.61733\\times10^{-5})(2000)}=14.51</span><p>Using the unrounded quotient gives</p><span class=\"fl-display\">e^{-\\Phi/(kT)}\\simeq5.02\\times10^{-7}.</span><p>This factor multiplies a supply prefactor. It cannot by itself give a current density. Even at this temperature the work function is many times the thermal energy.</p>",
    "heading": "Worked Example 3 -- Work function in thermal units",
    "kind": "example"
   },
   {
    "body": "<p>Suppose the true barrier changes approximately linearly with temperature:</p><span class=\"fl-display\">W(T)=W_0+\\alpha  kT</span><p>Then</p><span class=\"fl-display\">e^{-W(T)/kT}=e^{-\\alpha }e^{-W_0/kT}</span><p>The linear temperature term appears only as a constant multiplier. A fitted prefactor may therefore absorb unmodeled temperature dependence in the work function. To estimate a barrier, one often plots a logarithm of current after dividing by the theoretical temperature prefactor against <i>1/T</i>. The slope then gives the effective activation energy, provided that the barrier and mechanism remain stable.</p>",
    "heading": "Why the apparent prefactor is slippery",
    "major": true
   },
   {
    "body": "<p>Does a larger collecting voltage always increase the emission-limited current indefinitely?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. Once nearly every emitted electron is collected, the source can become emission limited. At lower voltages, space charge or incomplete collection may control the measured current; at very high fields, the surface barrier itself can be altered.</p>"
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">\\Phi=2.5\\,\\mathrm{eV}</span>, compare the emitted current densities at <span class=\"fl-inline\">1900\\,\\mathrm K</span> and <span class=\"fl-inline\">1800\\,\\mathrm K</span> with a fixed prefactor. How does the comparison change if the prefactor is proportional to <span class=\"fl-inline\">T^2</span>?</p><p><b>Solution.</b> In the constant-prefactor model divide the two exponentials. The difference of inverse temperatures is positive in the order shown. Using <span class=\"fl-inline\">k</span> in electronvolts per kelvin and the numerical temperatures in kelvin gives</p><span class=\"fl-display\">\\frac{j_{1900}}{j_{1800}}=\\exp\\left[\\frac{2.5}k\\left(\\frac1{1800}-\\frac1{1900}\\right)\\right]=2.34</span><p>The full Richardson–Dushman ratio for the same surface multiplies the thermal factor by a second contribution,</p><span class=\"fl-display\">\\left(\\frac{1900}{1800}\\right)^2 e^{0.84828}\\simeq2.60.</span><p>A temperature increase of about 5.6 percent more than doubles the current in either model.</p>",
    "heading": "Worked Example 4 -- Temperature sensitivity of emission",
    "kind": "example"
   },
   {
    "heading": "Self-check · Two cathodes at one temperature",
    "kind": "check",
    "body": "<p>Two cathodes at <span class=\"fl-inline\">2000\\,\\mathrm K</span> have the same prefactor and emitting area. The second emits half as much saturation current. Which work function is larger, and by how much?</p>",
    "answer": "<p>With <span class=\"fl-inline\">\\Delta\\Phi=\\Phi_2-\\Phi_1</span>, the ratio <span class=\"fl-inline\">1/2=e^{-\\Delta\\Phi/(kT)}</span> requires a positive difference.</p><span class=\"fl-display\">\\Delta\\Phi=kT\\ln2\\simeq0.119\\,\\mathrm{eV}.</span><p>The comparison would be ambiguous if either current were limited by collection losses.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Thermal ionization",
  "page": 9,
  "groups": [
   {
    "body": "<p>Let <i>n<sub>a</sub></i> be the number density of neutral atoms, <i>n<sub>i</sub></i> the density of singly charged ions, and <i>n<sub>e</sub></i> the free-electron density. Conservation of nuclei gives</p><span class=\"fl-display\">n_a+n_i=N</span><p>where <i>N</i> is the total nuclei density. If ionization is the only source of charge and the system is macroscopically neutral,</p><span class=\"fl-display\">n_e=n_i</span><p>Removing an electron costs ionization energy <i>W</i>. A simple site-counting and Boltzmann argument gives the lecture's schematic Saha form</p><span class=\"fl-display\">\\frac{n_en_i}{n_a}=\\frac1{V_a}e^{-W/kT}</span><p>The factor <i>1/V<sub>a</sub></i> represents the translational state volume and available bound sites in a simplified way. The full Saha equation includes thermal de Broglie wavelength, statistical weights, partition functions, and ionization stages. The density product and exponential structure are the essential points here.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-42T-10-18.webp\" alt=\"Ionization balances atoms, ions, electrons, and thermal energy · neutral atom · bound electron · positive ion · plus free electron · ionization · recombination\"></button><figcaption>Ionization and recombination balance subject to charge neutrality and conservation of atomic nuclei.</figcaption></figure>",
    "heading": "Composition constraints",
    "major": true
   },
   {
    "body": "<p>Define <i>f=n<sub>i</sub>/N=n<sub>e</sub>/N</i>. Then <i>n<sub>a</sub>=(1-f)N</i>, so</p><span class=\"fl-display\">\\frac{f^2}{1-f}N=\\frac1{V_a}e^{-W/kT}</span><p>At fixed temperature the right side is fixed. Lowering total density <i>N</i> therefore requires a larger ionized fraction <i>f</i>. This can seem paradoxical: expansion does not supply the ionization energy. The kinetic explanation is that an electron occasionally escapes through a rare energetic event, while recombination needs an electron and ion to find each other. Dilution suppresses the two-body encounter rate more strongly relative to the one-body population of atoms available to ionize.</p>",
    "heading": "Ionized fraction and density dependence",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Take <span class=\"fl-inline\">K=1.00\\times10^{15}\\,\\mathrm{m^{-3}}</span> for the equilibrium concentration and <span class=\"fl-inline\">N=1.00\\times10^{17}\\,\\mathrm{m^{-3}}</span> for the total nuclei density. Find the singly ionized fraction before and after a hundredfold dilution at fixed temperature.</p><p><b>Solution.</b> Neutrality gives <span class=\"fl-inline\">n_e=n_i=fN</span>. The remaining neutral atoms have density <span class=\"fl-inline\">(1-f)N</span>, so the ratio <span class=\"fl-inline\">n_en_i/n_a=K</span> gives</p><span class=\"fl-display\">\\frac{f^2}{1-f}=0.0100</span><p>Multiplication by <span class=\"fl-inline\">1-f</span> yields <span class=\"fl-inline\">f^2+0.0100f-0.0100=0</span>. The root in the physical interval is</p><span class=\"fl-display\">f=\\frac{\\sqrt{0.0100^2+0.0400}-0.0100}{2}</span><span class=\"fl-display\">\\simeq0.0951.</span><p>After dilution <span class=\"fl-inline\">N'=K</span>. Solve <span class=\"fl-inline\">f'^2+f'-1=0</span> to find</p><span class=\"fl-display\">f'=\\frac{\\sqrt5-1}{2}\\simeq0.618.</span><p>The weak-ionization estimate <span class=\"fl-inline\">\\sqrt{K/N'}=1</span> fails here because the density of neutral atoms is well below <span class=\"fl-inline\">N'</span>.</p>",
    "heading": "Worked Example 5 -- Solving an ionized fraction",
    "kind": "example"
   },
   {
    "body": "<p>An electron and an ion must meet for two-body recombination. In a dilute gas with fixed temperature the number of potential partners gives</p><span class=\"fl-display\">r_{\\mathrm{rec}}\\propto n_en_i</span><p>For an ionizing bath with a fixed rate per neutral atom, the production rate scales differently,</p><span class=\"fl-display\">r_{\\mathrm{ion}}\\propto n_a</span><p>Write these rates as <span class=\"fl-inline\">\\alpha n_e n_i</span> and <span class=\"fl-inline\">\\beta n_a</span>. At equilibrium their equality fixes <span class=\"fl-inline\">n_e n_i/n_a=\\beta/\\alpha</span>. Detailed balance with a thermal bath determines the temperature dependence of that ratio. The argument gives the density dependence without calculating every cross section.</p><p>A different reaction mechanism needs its own rate law. For electron-impact ionization the incoming electron contributes a factor <span class=\"fl-inline\">n_e</span> to the forward rate. Its microscopic reverse is three-body recombination, with an extra electron on the reverse side too. At equilibrium these two common factors cancel, recovering the same density combination.</p><p>A nonthermal radiation field, a driven electron distribution or a cooling time shorter than the relaxation time can prevent the gas from reaching the predicted composition.</p>",
    "heading": "Rate interpretation",
    "major": true
   },
   {
    "body": "<p>Dilution shifts equilibrium because it changes encounter statistics and translational state counting. It does not lower the energy needed to ionize one atom. A rare ionization can persist longer when recombination partners are far apart.</p>",
    "heading": "Misconception repair 2 -- Low density creates energy",
    "kind": "alert"
   },
   {
    "body": "<p>At fixed temperature a gas is weakly ionized. Its total density drops by a factor of 100 and it reaches equilibrium again. How do the ionized fraction and the number of free electrons per cubic meter change? Assume the final fraction is still small.</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>For <span class=\"fl-inline\">f\\ll1</span> the neutral fraction <span class=\"fl-inline\">1-f</span> is nearly one. Write the temperature-dependent right side of the equilibrium law as <span class=\"fl-inline\">K</span>. Then</p><span class=\"fl-display\">f\\simeq\\sqrt{K/N},\\qquad n_e=fN\\simeq\\sqrt{KN}.</span><p>Reducing <span class=\"fl-inline\">N</span> by 100 increases <span class=\"fl-inline\">f</span> by ten and decreases <span class=\"fl-inline\">n_e</span> by ten. More of the remaining atoms are ionized, even as each cubic meter contains fewer free electrons. If the estimated fraction approaches one, the neutral fraction must be retained in the equation.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Chemical kinetics",
  "page": 11,
  "groups": [
   {
    "body": "<p>Consider a reversible association of two distinct partners in a dilute mixture,</p><span class=\"fl-display\">A+B\\rightleftharpoons AB</span><p>Define <span class=\"fl-inline\">W=E_A+E_B-E_{AB}</span> to be the energy required to separate a bound pair. With this choice <span class=\"fl-inline\">W&gt;0</span> when the associated molecule lies lower. The dissociation ratio has the density form</p><span class=\"fl-display\">\\frac{n_An_B}{n_{AB}}=C(T)e^{-W/kT}</span><p>The product <span class=\"fl-inline\">n_A n_B</span> counts possible pairs of free partners. The factor <span class=\"fl-inline\">C(T)</span> includes the translational and internal states available on both sides and supplies the units of density.</p><p>For fixed positive <span class=\"fl-inline\">W</span>, cooling suppresses the dissociation factor <span class=\"fl-inline\">e^{-W/(kT)}</span>. If the prefactor varies slowly, more molecules bind. Changing how we name the energy difference changes the written sign in the exponent, never the physical prediction. In a quantitative equilibrium calculation, entropy and the available amounts matter too.</p><p>A helper <span class=\"fl-inline\">C</span> can participate in both association and dissociation. When the same power of <span class=\"fl-inline\">n_C</span> multiplies both rates it cancels from their ratio. It can still affect how quickly the mixture equilibrates.</p>",
    "heading": "Equilibrium composition for association",
    "major": true
   },
   {
    "body": "<p><b>Reading a reaction path.</b> Let the reactants, products and transition state have energies <span class=\"fl-inline\">E_R,E_P,E^\\ddagger</span>. Measure each climb from its own starting state,</p><span class=\"fl-display\">E_{a,f}=E^\\ddagger-E_R,\\quad E_{a,r}=E^\\ddagger-E_P.</span><p>Subtract the reverse climb from the forward climb. The peak cancels,</p><span class=\"fl-display\">E_{a,f}-E_{a,r}=E_P-E_R.</span><p>For the association above, this difference is <span class=\"fl-inline\">-W</span>. A lower-energy product therefore has the larger reverse barrier on the same path.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-42T-12-17.webp\" alt=\"Reaction rate is controlled by the population above an energy barrier · reaction coordinate · energy · activation energy\"></button><figcaption>A catalyst lowers forward and reverse barriers along a new path while leaving endpoint energy difference unchanged.</figcaption></figure><p>The forward rate coefficient is often modeled by the Arrhenius expression</p><span class=\"fl-display\">k_f(T)=A_f(T)e^{-E_{a,f}/kT}</span><p>The prefactor includes collision frequency, orientation, entropy and the probability that crossing the barrier leads to product. For the elementary rates <span class=\"fl-inline\">k_f n_A n_B</span> and <span class=\"fl-inline\">k_r n_{AB}</span>, equality at equilibrium gives</p><span class=\"fl-display\">K_{\\mathrm{assoc}}=\\frac{n_{AB}}{n_An_B}=\\frac{k_f}{k_r}</span><p>This association constant is the reciprocal of the dissociation ratio above. A catalyst can lower both barriers, speeding both directions while leaving the equilibrium ratio fixed.</p>",
    "heading": "Activation energy is not reaction energy",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A reaction has <span class=\"fl-inline\">E_a=0.80\\,\\mathrm{eV}</span>. With a fixed prefactor, how much does the rate coefficient change as temperature rises from <span class=\"fl-inline\">500\\,\\mathrm K</span> to <span class=\"fl-inline\">550\\,\\mathrm K</span>?</p><p><b>Solution.</b> Divide the two Arrhenius expressions. The activation energy in thermal units falls by <span class=\"fl-inline\">(E_a/k)(1/T_1-1/T_2)\\simeq1.688</span>. This reduction gives a positive exponent in the hot-to-cold ratio.</p><span class=\"fl-display\">\\frac{k_2}{k_1}=\\exp\\left[\\frac{E_a}k\\left(\\frac1{T_1}-\\frac1{T_2}\\right)\\right]=5.41</span><p>A ten percent increase in temperature raises the predicted rate coefficient more than fivefold. This calculation leaves the concentrations fixed when comparing reaction rates.</p>",
    "heading": "Worked Example 6 -- Arrhenius rate ratio",
    "kind": "example"
   },
   {
    "body": "<p>A catalyst provides an alternative route with a lower activation barrier. It does not change the energies of the equilibrated reactants and products, so it does not change the equilibrium constant in an ideal closed system. It accelerates both directions consistently and shortens the time required to reach equilibrium.</p><p>Why might <i>A+B→ AB</i> need a third body? In an isolated two-body collision, forming one stable product must conserve both energy and momentum. The binding energy has nowhere to go while satisfying the one-product momentum constraint. A third body, emitted photon, or internal channel can carry energy and momentum. If the same helper participates in reverse collisions, it can cancel from the equilibrium composition even though it is essential to the kinetics.</p>",
    "heading": "Catalysts and third bodies",
    "major": true
   },
   {
    "body": "<p>A catalyst makes product appear faster. Must the final equilibrium contain more product?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. Faster approach is not a shifted equilibrium. If the catalyst does not alter endpoint free energies or remove a species, it accelerates forward and reverse processes without changing the equilibrium composition.</p>"
   },
   {
    "body": "<p>The equilibrium factor and the rate factor may contain different energies. Using reaction energy as activation energy can predict the wrong temperature dependence by many orders of magnitude.</p>",
    "heading": "Misconception repair 3 -- One exponential fits every question",
    "kind": "alert"
   },
   {
    "heading": "Self-check · Which barrier changes the equilibrium ratio?",
    "kind": "check",
    "body": "<p>A bound product lies <span class=\"fl-inline\">0.30\\,\\mathrm{eV}</span> below its reactants. The forward barrier is <span class=\"fl-inline\">0.50\\,\\mathrm{eV}</span>. Find the reverse barrier. What happens to their difference if a catalyst lowers the common peak by <span class=\"fl-inline\">0.20\\,\\mathrm{eV}</span>?</p>",
    "answer": "<p>Set the reactants at zero energy. The product is at <span class=\"fl-inline\">-0.30\\,\\mathrm{eV}</span> and the transition state at <span class=\"fl-inline\">+0.50\\,\\mathrm{eV}</span>. The reverse barrier starts at the product, so</p><span class=\"fl-display\">E_{a,r}=0.50\\,\\mathrm{eV}-(-0.30\\,\\mathrm{eV})=0.80\\,\\mathrm{eV}.</span><p>Lowering the shared peak by <span class=\"fl-inline\">0.20\\,\\mathrm{eV}</span> gives forward and reverse barriers of <span class=\"fl-inline\">0.30</span> and <span class=\"fl-inline\">0.60\\,\\mathrm{eV}</span>. The difference <span class=\"fl-inline\">E_{a,f}-E_{a,r}=-0.30\\,\\mathrm{eV}</span> is unchanged. The catalyst changes the rates while leaving the endpoint equilibrium intact.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Einstein's laws of radiation",
  "page": 13,
  "groups": [
   {
    "body": "<p>Consider atomic levels <i>n</i> and <i>m</i>, with <i>E<sub>m</sub>&gt;E<sub>n</sub></i> and</p><span class=\"fl-display\">E_m-E_n=\\hbar \\omega</span><p>Einstein proposed three transition mechanisms:</p><ul><li>1 <b>Absorption:</b> an atom in <i>n</i> absorbs resonant radiation and moves to <i>m</i>, at a rate per atom <i>B<sub>nm</sub>I(ω)</i>.</li><li>2 <b>Spontaneous emission:</b> an atom in <i>m</i> falls to <i>n</i> without incident radiation, at rate <i>A<sub>mn</sub></i>.</li><li>3 <b>Stimulated emission:</b> resonant radiation increases the downward rate by <i>B<sub>mn</sub>I(ω)</i>.</li></ul><p>For populations <i>N<sub>n</sub></i> and <i>N<sub>m</sub></i>,</p><span class=\"fl-display\">R_{n\\to m}=N_n B_{nm}I(\\omega )</span><span class=\"fl-display\">R_{m\\to n}=N_m[A_{mn}+B_{mn}I(\\omega )]</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-42T-14-14.webp\" alt=\"Absorption, spontaneous emission, and stimulated emission share two levels · absorption spontaneous stimulated\"></button><figcaption>Absorption, spontaneous emission, and stimulated emission connect the same pair of atomic levels.</figcaption></figure>",
    "heading": "Three elementary radiative processes",
    "major": true
   },
   {
    "body": "<p>Take a pair of nondegenerate levels in thermal equilibrium. Their populations obey</p><span class=\"fl-display\">\\frac{N_m}{N_n}=e^{-\\hbar \\omega /kT}</span><p>Balance absorption against both forms of emission. Dividing by <span class=\"fl-inline\">N_m</span> and substituting <span class=\"fl-inline\">N_n/N_m</span> gives</p><span class=\"fl-display\">B_{nm}I e^{\\hbar\\omega/(kT)}=A_{mn}+B_{mn}I.</span><p>Move the induced downward term to the left and collect <span class=\"fl-inline\">I</span> to obtain</p><span class=\"fl-display\">I(\\omega )=\\frac{A_{mn}}{B_{nm}e^{\\hbar \\omega /kT}-B_{mn}}</span><p>For the denominator to be a constant times <span class=\"fl-inline\">e^{\\hbar\\omega/(kT)}-1</span> at every temperature, the induced coefficients must satisfy</p><span class=\"fl-display\">B_{nm}=B_{mn}</span><p>Comparing the remaining numerator with Planck’s law in the chapter’s convention fixes the second relation,</p><span class=\"fl-display\">\\frac{A_{mn}}{B_{mn}}=\\frac{\\hbar \\omega ^3}{\\pi^2c^2}</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-42T-15-17.webp\" alt=\"At equilibrium every upward flow is balanced by downward flow · lower · upper · upward rate downward rate · equilibrium requires equal population flow\"></button><figcaption>Thermal level populations make upward absorption equal spontaneous plus stimulated downward transitions.</figcaption></figure><p>If the lower and upper levels have degeneracies <span class=\"fl-inline\">g_n</span> and <span class=\"fl-inline\">g_m</span> and the substates within each are equally occupied, the Boltzmann ratio acquires a factor <span class=\"fl-inline\">g_m/g_n</span>. Repeating the comparison gives <span class=\"fl-inline\">g_nB_{nm}=g_mB_{mn}</span>. The familiar equality of the two induced coefficients is the equal-degeneracy case.</p>",
    "heading": "Detailed balance and coefficient relations",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A pair of equally degenerate levels is separated by <span class=\"fl-inline\">1.00\\,\\mathrm{eV}</span>. Find the upper-to-lower population ratio in equilibrium at <span class=\"fl-inline\">3000\\,\\mathrm K</span>.</p><p><b>Solution.</b> With <span class=\"fl-inline\">k</span> in electronvolts per kelvin, the thermal energy is <span class=\"fl-inline\">0.2585\\,\\mathrm{eV}</span>. The upper level is about <span class=\"fl-inline\">3.87</span> thermal units higher. Insert the gap with a negative sign in the Boltzmann factor.</p><span class=\"fl-display\">\\frac{N_m}{N_n}=e^{-1/[(8.61733\\times10^{-5})(3000)]}=0.0209</span><p>That means roughly 21 excited atoms for every thousand lower-state atoms. A population inversion on this line requires preparation outside ordinary thermal equilibrium.</p>",
    "heading": "Worked Example 7 -- Population ratio",
    "kind": "example"
   },
   {
    "body": "<p>Suppose the downward transition had only spontaneous emission. Detailed balance would give a spectrum proportional to an exponential decay without the Planck denominator's minus one. The stimulated term contributes a downward rate proportional to existing radiation and produces the required denominator. Einstein inferred the process before lasers made its technological importance obvious.</p><p>Spontaneous emission has a characteristic lifetime <i>1/A<sub>mn</sub></i> for an isolated two-level decay channel. Stimulated emission dominates spontaneous emission when <i>B<sub>mn</sub>I(ω)&gt;&gt; A<sub>mn</sub></i>. Absorption competes with stimulated emission; net amplification requires more atoms effectively available in the upper transition state than in the lower state after degeneracy and line-shape factors are included.</p>",
    "heading": "Why stimulated emission is required",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> For <span class=\"fl-inline\">A=2.0\\times10^7\\,\\mathrm{s^{-1}}</span> and <span class=\"fl-inline\">BI=6.0\\times10^7\\,\\mathrm{s^{-1}}</span> at constant intensity, find the mean waiting time and the fraction of decays stimulated by the field.</p><p><b>Solution.</b> Either event can end the excited state. Their independent rates add,</p><span class=\"fl-display\">\\Gamma=A+BI=8.0\\times10^7\\,\\mathrm{s^{-1}}.</span><p>The survival probability is <span class=\"fl-inline\">e^{-\\Gamma t}</span>. Its integral gives the mean waiting time,</p><span class=\"fl-display\">\\tau=\\frac1\\Gamma=12.5\\,\\mathrm{ns}.</span><p>Of the downward events, a fraction <span class=\"fl-inline\">BI/\\Gamma=6/8=0.75</span> are stimulated. The rest occur spontaneously. The probabilities add to one because these are the only decay channels in the model.</p>",
    "heading": "Worked Example 8 -- Competing downward rates",
    "kind": "example"
   },
   {
    "body": "<p>At positive temperature a pair of levels in thermal equilibrium has fewer atoms per upper substate than per lower substate. A weak beam therefore loses more photons to absorption than it gains from stimulated emission. To reverse that balance, a pump can excite atoms to a higher level that feeds a long-lived upper laser level. If the lower laser level empties rapidly, population can accumulate above it.</p><p>A resonant photon can stimulate emission into the same field mode. Mirrors provide feedback. If <span class=\"fl-inline\">G</span> is the intensity multiplication factor of the active medium over a round trip and <span class=\"fl-inline\">\\ell</span> is the fractional loss elsewhere, the threshold condition is</p><span class=\"fl-display\">G(1-\\ell)=1.</span><p>Inversion allows gain, while reaching threshold also requires that the gain make up the losses. Practical pumping schemes often use three or four levels. The line shape, selection rules, spatial variation of pumping and gain saturation determine which cavity modes can grow.</p>",
    "heading": "Population inversion and lasers",
    "major": true
   },
   {
    "body": "<p>Why can no ordinary positive-temperature two-level equilibrium amplify a weak beam?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>For a thermal pair with gap <span class=\"fl-inline\">\\hbar\\omega&gt;0</span>, combine the population ratio with <span class=\"fl-inline\">g_nB_{nm}=g_mB_{mn}</span>. The induced photon production rate relative to absorption is</p><span class=\"fl-display\">\\frac{N_mB_{mn}I}{N_nB_{nm}I}=e^{-\\hbar\\omega/(kT)}&lt;1.</span><p>This holds even when the total upper population is larger because there are many more upper substates. Net stimulated gain requires an excess per substate.</p>"
   },
   {
    "body": "<p><b>Problem.</b> At what resonant spectral intensity do spontaneous and stimulated decays contribute equally? What if the transition frequency doubles?</p><p><b>Solution.</b> Each excited atom decays spontaneously at rate <span class=\"fl-inline\">A</span> and by stimulation at rate <span class=\"fl-inline\">BI</span>. Equating the rates gives</p><span class=\"fl-display\">BI=A,\\quad  I=\\frac AB</span><p>In this angular-frequency intensity convention, <span class=\"fl-inline\">I_*=\\hbar\\omega^3/(\\pi^2 c^2)</span>. Doubling the frequency therefore raises the required spectral intensity by eight. With a finite line width, compare the intensity averaged over the normalized transition profile.</p>",
    "heading": "Worked Example 9 -- Stimulated-to-spontaneous crossover",
    "kind": "example"
   },
   {
    "body": "<p>Stimulated emission is resonant and mode selective. Energy conservation fixes the photon energy by the level spacing. Momentum, polarization, direction, and phase relationships are governed by the electromagnetic mode and quantum transition, not by a classical atom choosing randomly to duplicate any incident light.</p>",
    "heading": "Misconception repair 4 -- Stimulated means an arbitrary extra photon",
    "kind": "alert"
   },
   {
    "body": "<p>Evaporation balances condensation. Ionization balances recombination. Chemical association balances dissociation. Atomic absorption balances spontaneous plus stimulated emission. In every case, equilibrium constrains ratios even when the microscopic prefactors are hard to calculate. Rate laws require more detail than equilibrium laws because rates depend on barriers, pathways, collision geometry, and coupling strength.</p>",
    "heading": "One detailed-balance pattern",
    "major": true
   },
   {
    "body": "<p>Can detailed balance determine every absolute transition rate?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. It relates forward and reverse rates at equilibrium. One independent microscopic coefficient or measurement is still needed to set the overall time scale.</p>"
   },
   {
    "body": "<p><b>Problem.</b> Suppose a rate follows <span class=\"fl-inline\">r=C e^{-E_a/(kT)}</span> with constant <span class=\"fl-inline\">C</span>. What activation energy would a slope of <span class=\"fl-inline\">-5800\\,\\mathrm K</span> imply in a logarithmic plot against <span class=\"fl-inline\">1/T</span>?</p><p><b>Solution.</b> Take logarithms of <span class=\"fl-inline\">r</span> and <span class=\"fl-inline\">C</span> relative to the same fixed rate unit. The temperature dependence separates into one term,</p><span class=\"fl-display\">\\ln r=\\ln C-\\frac{E_a}k\\frac1T</span><p>The slope <span class=\"fl-inline\">s=-E_a/k</span> is negative for a positive barrier. With <span class=\"fl-inline\">k</span> in electronvolts per kelvin,</p><span class=\"fl-display\">E_a=-ks\\simeq0.500\\,\\mathrm{eV}.</span><p>Curvature can indicate a changing prefactor, barrier or dominant pathway. A single fit over the entire range would then obscure that change.</p>",
    "heading": "Worked Example 10 -- Logarithmic slope",
    "kind": "example"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 17,
  "groups": [
   {
    "heading": "Integrating the chapter",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>The chapter's most important distinction can be summarized as two ledgers. The equilibrium ledger compares state populations and uses energy differences, entropy, and conservation constraints. The kinetic ledger counts crossings per time and uses collision rates, available reactants, activation barriers, and coupling coefficients. Detailed balance connects the ledgers at equilibrium, but they remain different questions.</p><p>For example, a catalyst changes the route ledger and not the endpoint ledger. A vacuum pump changes boundary conditions, so an equilibrium vapor formula can be used to infer an outgoing flux even though the actual system is no longer in phase equilibrium. A laser pump creates a population ratio that deliberately violates the thermal Boltzmann relation.</p>",
    "heading": "Equilibrium ledger versus kinetic route",
    "major": true
   },
   {
    "body": "<ul><li>1 <b>Equilibrium means no microscopic events.</b> Opposing rates continue and balance.</li><li>2 <b>The Boltzmann factor gives an exact prefactor.</b> It usually controls the strongest temperature dependence; state counting supplies additional factors.</li><li>3 <b>Escaping molecules retain all barrier energy as kinetic energy.</b> They spend energy climbing the potential.</li><li>4 <b>Work function is universal for an element.</b> Surface orientation and contamination matter.</li><li>5 <b>Lower density supplies ionization energy.</b> It mainly suppresses recombination encounters and changes state counting.</li><li>6 <b>Activation energy equals reaction energy.</b> One is a path barrier; the other is an endpoint difference.</li><li>7 <b>A catalyst changes equilibrium.</b> In an ideal closed system it changes approach rate, not endpoint free energies.</li><li>8 <b>Two particles can always stick into one stable product.</b> Energy and momentum often require a photon or third body.</li><li>9 <b>Spontaneous emission alone reproduces Planck's law.</b> Stimulated emission is required by detailed balance.</li><li>10 <b>A positive-temperature equilibrium is a laser.</b> Gain requires a nonequilibrium inversion.</li></ul>",
    "heading": "Misconception inventory",
    "kind": "alert"
   },
   {
    "heading": "Mastery workshops",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p><b>Problem.</b> Two nondegenerate states have an energy difference <span class=\"fl-inline\">W</span> with <span class=\"fl-inline\">W/k=2400\\,\\mathrm K</span>. What is the upper-to-lower population ratio at <span class=\"fl-inline\">300\\,\\mathrm K</span>? How does the result change at <span class=\"fl-inline\">600\\,\\mathrm K</span>?</p><p><b>Solution.</b> The upper state costs <span class=\"fl-inline\">W&gt;0</span>. Divide the equilibrium weights, with the same normalization for both,</p><span class=\"fl-display\">r=\\frac{p_2}{p_1}=e^{-W/(kT)}.</span><p>At <span class=\"fl-inline\">300\\,\\mathrm K</span> the gap is eight thermal units, giving <span class=\"fl-inline\">r=e^{-8}\\simeq0.000335</span>. At <span class=\"fl-inline\">600\\,\\mathrm K</span> the exponent halves and <span class=\"fl-inline\">r=e^{-4}\\simeq0.0183</span>. The ratio increases by about 55 even though the temperature only doubles.</p>",
    "heading": "Worked example 1 - Boltzmann sensitivity",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Reading an inverse-temperature plot",
    "kind": "check",
    "body": "<p>Plot <span class=\"fl-inline\">\\ln r</span> against <span class=\"fl-inline\">1/T</span>. What is the slope? What if the upper level is threefold degenerate?</p>",
    "answer": "<p>The slope is <span class=\"fl-inline\">-W/k=-2400\\,\\mathrm K</span>. Three upper states of equal energy triple the total upper weight. The graph shifts up by <span class=\"fl-inline\">\\ln 3</span> with no change of slope.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A surface patch in equilibrium loses <span class=\"fl-inline\">6.0\\times10^8</span> molecules per second to the vapor. In <span class=\"fl-inline\">0.50\\,\\mathrm s</span>, how many molecular transfers into and out of the bound phase occur on average? What is the net change?</p><p><b>Solution.</b> Equilibrium requires equal gross rates of escape and capture. Multiplying each by the duration gives <span class=\"fl-inline\">3.0\\times10^8</span> transfers in each direction. The total number of transfers is <span class=\"fl-inline\">6.0\\times10^8</span> while the mean change of the bound population is</p><span class=\"fl-display\">\\Delta N_{\\rm liq}=(r_c-r_e)\\Delta t=0.</span><p>A stationary liquid level alone therefore cannot establish the size of either gross rate.</p>",
    "heading": "Worked example 2 - Dynamic phase equilibrium",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Turning on the pump",
    "kind": "check",
    "body": "<p>A pump reduces the incoming capture rate by 90 percent. Find the initial net loss per second. Why might it decrease as the experiment continues?</p>",
    "answer": "<p>The initial net loss is <span class=\"fl-inline\">(1-0.10)(6.0\\times10^8)=5.4\\times10^8</span> molecules per second. Without heat input the surface may cool, reducing subsequent escape.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A beam supplies <span class=\"fl-inline\">2.0\\times10^{20}</span> molecules per square meter per second to an area of <span class=\"fl-inline\">3.0\\,\\mathrm{mm^2}</span>. The reflection probability is <span class=\"fl-inline\">0.35</span>. Estimate how many molecules enter the bound phase in one second.</p><p><b>Solution.</b> The area is <span class=\"fl-inline\">3.0\\times10^{-6}\\,\\mathrm{m^2}</span>. The incident count in one second is therefore <span class=\"fl-inline\">6.0\\times10^{14}</span>. Only the fraction <span class=\"fl-inline\">1-R</span> sticks, giving</p><span class=\"fl-display\">N_{\\rm cap}=(1-0.35)(6.0\\times10^{14})</span><span class=\"fl-display\">=3.9\\times10^{14}.</span><p>This uses a reflection probability averaged over the incident flux. Changing the beam’s speed or direction distribution, the temperature or the surface coverage can change that average.</p>",
    "heading": "Worked example 3 - Surface accommodation",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · A surface that reflects part of the flux",
    "kind": "check",
    "body": "<p>What captured fluxes would the same incident beam produce at <span class=\"fl-inline\">R=0</span> and <span class=\"fl-inline\">R=1</span>? Would the incoming flux itself change?</p>",
    "answer": "<p>At <span class=\"fl-inline\">R=0</span> all <span class=\"fl-inline\">2.0\\times10^{20}\\,\\mathrm{m^{-2}s^{-1}}</span> are captured. At <span class=\"fl-inline\">R=1</span> none stick. The incident flux is imposed by the beam and is the same in both cases.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A vapor has density <span class=\"fl-inline\">n=C e^{-W/(kT)}</span> with constant <span class=\"fl-inline\">C</span> and <span class=\"fl-inline\">W=0.36\\,\\mathrm{eV}</span>. Heating from <span class=\"fl-inline\">380\\,\\mathrm K</span> to <span class=\"fl-inline\">420\\,\\mathrm K</span> changes its equilibrium pressure. Find the factors by which the density and the ideal-gas pressure change.</p><p><b>Solution.</b> Divide the densities before substituting values. The constant <span class=\"fl-inline\">C</span> cancels. Using <span class=\"fl-inline\">k=8.61733\\times10^{-5}\\,\\mathrm{eV/K}</span> gives</p><span class=\"fl-display\">\\ln\\frac{n_2}{n_1}=\\frac Wk\\left(\\frac1{T_1}-\\frac1{T_2}\\right)</span><span class=\"fl-display\">\\simeq1.047.</span><p>Thus the density rises by a factor of <span class=\"fl-inline\">2.85</span>. The pressure <span class=\"fl-inline\">p=nkT</span> gains an additional factor <span class=\"fl-inline\">420/380</span>, so the pressure ratio is about <span class=\"fl-inline\">3.15</span>.</p>",
    "heading": "Worked example 4 - Vapor-pressure ratios",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Comparing pressure with density",
    "kind": "check",
    "body": "<p>A pressure sensor finds exactly twice the initial pressure for the same temperature change. What density ratio would that imply? Is it consistent with this constant-barrier estimate?</p>",
    "answer": "<p>The ideal-gas density ratio would be <span class=\"fl-inline\">2(380/420)\\simeq1.81</span>, still an increase but smaller than predicted. Check thermometry, equilibration and possible variation of <span class=\"fl-inline\">C</span> or <span class=\"fl-inline\">W</span> before fitting a single slope.</p>"
   },
   {
    "body": "<p><b>Problem.</b> An electron needs <span class=\"fl-inline\">2.00\\,\\mathrm{eV}</span> to escape a metal at <span class=\"fl-inline\">1800\\,\\mathrm K</span>. Find the dimensionless work function and the leading thermal suppression factor.</p><p><b>Solution.</b> Choose Boltzmann’s constant in electronvolts per kelvin. Then <span class=\"fl-inline\">kT\\simeq0.1551\\,\\mathrm{eV}</span>, so</p><span class=\"fl-display\">\\frac{\\Phi}{kT}\\simeq12.89,\\qquad e^{-\\Phi/(kT)}\\simeq2.51\\times10^{-6}.</span><p>The work function is already an energy. If instead a barrier is quoted as a potential difference in volts, multiplying its magnitude by the electron charge magnitude gives the energy in joules. Convert <span class=\"fl-inline\">k</span> to joules per kelvin as well.</p>",
    "heading": "Worked example 5 - Thermionic barrier units",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · A work function in two unit systems",
    "kind": "check",
    "body": "<p>At what temperature is <span class=\"fl-inline\">kT=1\\,\\mathrm{eV}</span>? At that temperature what is the escape factor for the original work function?</p>",
    "answer": "<p>Dividing one electronvolt by <span class=\"fl-inline\">8.61733\\times10^{-5}\\,\\mathrm{eV/K}</span> gives roughly <span class=\"fl-inline\">11{,}600\\,\\mathrm K</span>. The barrier now costs two thermal units, so the factor is <span class=\"fl-inline\">e^{-2}\\simeq0.135</span>. This comparison holds the barrier fixed.</p>"
   },
   {
    "body": "<p><b>Problem.</b> Two emitting surfaces have the same constant prefactor <span class=\"fl-inline\">A</span> in <span class=\"fl-inline\">j=AT^2 e^{-W/(kT)}</span>. On the first, <span class=\"fl-inline\">W=W_0</span>. On the second, <span class=\"fl-inline\">W=W_0+kT\\ln4</span>. Compare their current densities at equal temperatures.</p><p><b>Solution.</b> Substitute the second barrier into the exponential,</p><span class=\"fl-display\">e^{-(W_0+kT\\ln4)/(kT)}=\\tfrac14 e^{-W_0/(kT)}.</span><p>The second surface emits one quarter as much at every temperature in this model. In a plot of <span class=\"fl-inline\">\\ln(j/T^2)</span> in fixed units against <span class=\"fl-inline\">1/T</span>, the two lines have slope <span class=\"fl-inline\">-W_0/k</span> and the second intercept is lower by <span class=\"fl-inline\">\\ln4</span>.</p>",
    "heading": "Worked example 6 - Effective emission prefactor",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · What an intercept can reveal",
    "kind": "check",
    "body": "<p>Could a fourfold difference in <span class=\"fl-inline\">A</span> alone give the same plots? What signature would a term proportional to <span class=\"fl-inline\">T^2</span> in the barrier produce?</p>",
    "answer": "<p>Yes. The intercept alone cannot distinguish these causes. An extra barrier <span class=\"fl-inline\">bT^2</span> adds <span class=\"fl-inline\">-bT/k</span> to the logarithm, which varies with temperature and bends the inverse-temperature graph.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A neutral sample contains <span class=\"fl-inline\">8.0\\times10^{16}</span> nuclei per cubic meter. One quarter of the atoms are singly ionized. How many free electrons, ions and neutral atoms are there per cubic meter?</p><p><b>Solution.</b> The ionized fraction counts nuclei that have lost one electron. Charge neutrality equates the density of the electrons to the density of the positive ions. Conservation then gives</p><span class=\"fl-display\">n_i=n_e=0.25N=2.0\\times10^{16}\\,\\mathrm{m^{-3}},</span><span class=\"fl-display\">n_a=N-n_i=6.0\\times10^{16}\\,\\mathrm{m^{-3}}.</span><p>Counting free electrons in the nuclear inventory would count some original atoms twice.</p>",
    "heading": "Worked example 7 - Ionization constraints",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Testing a proposed plasma composition",
    "kind": "check",
    "body": "<p>A fit gives the same neutral and ion densities but <span class=\"fl-inline\">n_e=3.0\\times10^{16}\\,\\mathrm{m^{-3}}</span>. Which constraint fails? Could doubly charged ions account for the numbers?</p>",
    "answer": "<p>The nuclei still sum to <span class=\"fl-inline\">N</span>, but single ionization would leave excess negative charge. If half the ions are doubly charged, <span class=\"fl-inline\">n_e=n_{+}+2n_{2+}</span> gives the proposed value while conserving the number of nuclei.</p>"
   },
   {
    "body": "<p><b>Problem.</b> At fixed temperature <span class=\"fl-inline\">K(T)=10^{12}\\,\\mathrm{m^{-3}}</span>. Estimate the ionized fraction as the total nuclei density drops from <span class=\"fl-inline\">10^{18}</span> to <span class=\"fl-inline\">10^{16}\\,\\mathrm{m^{-3}}</span>. Is the weak-ionization model still reasonable?</p><p><b>Solution.</b> In <span class=\"fl-inline\">f^2N/(1-f)=K</span> replace <span class=\"fl-inline\">1-f</span> by one when <span class=\"fl-inline\">f</span> is small. Then</p><span class=\"fl-display\">f\\simeq\\sqrt{K/N}.</span><p>The initial estimate is <span class=\"fl-inline\">0.001</span> and the final one is <span class=\"fl-inline\">0.010</span>. Both leave nearly all nuclei neutral. Dilution reduces the number of possible electron–ion encounters, so the equilibrium fraction rises even though the absolute number of ions per volume decreases.</p>",
    "heading": "Worked example 8 - Saha density effect",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Estimating the limit of weak ionization",
    "kind": "check",
    "body": "<p>Continue the same estimate down to <span class=\"fl-inline\">N=K</span>. What warning does it give? Solve the full fraction equation at that point.</p>",
    "answer": "<p>The approximation gives <span class=\"fl-inline\">f=1</span> even though it assumed <span class=\"fl-inline\">f\\ll1</span>. Restoring the neutral fraction gives <span class=\"fl-inline\">f^2=1-f</span>, whose positive solution is <span class=\"fl-inline\">(\\sqrt5-1)/2\\simeq0.618</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A dilute sample has electron and target-ion densities of <span class=\"fl-inline\">4.0\\times10^{14}\\,\\mathrm{m^{-3}}</span> each. For a two-body recombination coefficient <span class=\"fl-inline\">\\alpha=2.0\\times10^{-13}\\,\\mathrm{m^3/s}</span>, estimate the initial recombination rate per volume.</p><p><b>Solution.</b> The probability per unit time of one electron recombining is <span class=\"fl-inline\">\\alpha n_i=80\\,\\mathrm{s^{-1}}</span>. Multiplying by the number of electrons per unit volume gives</p><span class=\"fl-display\">r_{\\rm rec}=\\alpha n_e n_i</span><span class=\"fl-display\">=3.2\\times10^{16}\\,\\mathrm{m^{-3}s^{-1}}.</span><p>This is the instantaneous rate. Depletion will reduce it unless the populations are replenished. Three-body processes or a changing velocity distribution can change the density dependence.</p>",
    "heading": "Worked example 9 - Two-body recombination",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Counting available pairs",
    "kind": "check",
    "body": "<p>A separate source briefly doubles <span class=\"fl-inline\">n_e</span> at fixed target-ion density, with compensating positive charge elsewhere. How does the rate change? What if both reacting densities double?</p>",
    "answer": "<p>The first change doubles the available pairs and the rate. Doubling both densities multiplies the rate by four, provided <span class=\"fl-inline\">\\alpha</span> and the two-body mechanism stay fixed.</p>"
   },
   {
    "body": "<p><b>Problem.</b> An ideal dilute mixture has <span class=\"fl-inline\">n_A=6n_0</span>, <span class=\"fl-inline\">n_B=2n_0</span> and <span class=\"fl-inline\">n_{AB}=3n_0</span> at equilibrium. For the elementary pair of rates <span class=\"fl-inline\">k_f n_A n_B</span> and <span class=\"fl-inline\">k_r n_{AB}</span>, find <span class=\"fl-inline\">k_r/k_f</span>. Here <span class=\"fl-inline\">n_0</span> is a reference density.</p><p><b>Solution.</b> Equal rates give</p><span class=\"fl-display\">\\frac{k_r}{k_f}=\\frac{n_A n_B}{n_{AB}}</span><span class=\"fl-display\">=\\frac{(6n_0)(2n_0)}{3n_0}=4n_0.</span><p>The ratio has density units because the forward rate is second order and the reverse rate is first order. In a nonideal mixture the thermodynamic equilibrium law uses activities.</p>",
    "heading": "Worked example 10 - Mass action",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · A third body in both rates",
    "kind": "check",
    "body": "<p>If the same positive helper density <span class=\"fl-inline\">n_C</span> multiplies both rate expressions, what happens to the equilibrium ratio and the forward rate when <span class=\"fl-inline\">n_C</span> triples?</p>",
    "answer": "<p>Divide both sides of the rate balance by <span class=\"fl-inline\">n_C</span> to recover <span class=\"fl-inline\">4n_0</span>. At unchanged reacting densities the forward and reverse rates both triple, so gross exchange is faster.</p>"
   },
   {
    "body": "<p><b>Problem.</b> An energy diagram has reactants at <span class=\"fl-inline\">0.10\\,\\mathrm{eV}</span>, a peak at <span class=\"fl-inline\">0.80\\,\\mathrm{eV}</span> and products at <span class=\"fl-inline\">0.35\\,\\mathrm{eV}</span>. What are the two activation energies and the reaction energy in the forward direction?</p><p><b>Solution.</b> Measure each barrier upward from the level at which that direction starts. In electronvolts, the order along the path is</p><span class=\"fl-display\">\\begin{array}{ccccc} &amp;&amp;0.80&amp;&amp;\\\\ &amp;\\nearrow&amp;&amp;\\searrow&amp;\\\\ 0.10&amp;&amp;&amp;&amp;0.35\\\\ R&amp;&amp;&amp;&amp;P\\end{array}</span><p>The forward climb is <span class=\"fl-inline\">0.80-0.10=0.70\\,\\mathrm{eV}</span>. From the products the reverse climb is <span class=\"fl-inline\">0.80-0.35=0.45\\,\\mathrm{eV}</span>. Subtracting cancels the peak energy,</p><span class=\"fl-display\">E_{a,f}-E_{a,r}=E_P-E_R=0.25\\,\\mathrm{eV}.</span>",
    "heading": "Worked example 11 - Reaction and activation energies",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Reading the same path backward",
    "kind": "check",
    "body": "<p>Redraw the path starting at the products. Label the two barriers and the new endpoint difference. Which quantity changes sign?</p>",
    "answer": "<p>The starting barrier is now <span class=\"fl-inline\">0.45\\,\\mathrm{eV}</span> and the return barrier is <span class=\"fl-inline\">0.70\\,\\mathrm{eV}</span>. Both remain positive. The reaction energy reverses sign to <span class=\"fl-inline\">-0.25\\,\\mathrm{eV}</span>.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A rate coefficient increases by a factor <span class=\"fl-inline\">e^2</span> when the temperature rises from <span class=\"fl-inline\">400\\,\\mathrm K</span> to <span class=\"fl-inline\">500\\,\\mathrm K</span>. Assume an Arrhenius law with a constant prefactor. What activation energy follows?</p><p><b>Solution.</b> The logarithm of the rate changes by two while inverse temperature decreases. The slope of the line is</p><span class=\"fl-display\">s=\\frac{\\ln(k_2/k_1)}{1/T_2-1/T_1}</span><span class=\"fl-display\">=\\frac2{-0.00050\\,\\mathrm{K^{-1}}}=-4000\\,\\mathrm K.</span><p>Since <span class=\"fl-inline\">s=-E_a/k</span>, multiplication by <span class=\"fl-inline\">-k</span> gives <span class=\"fl-inline\">E_a\\simeq0.345\\,\\mathrm{eV}</span>. A positive barrier is consistent with the measured increase.</p>",
    "heading": "Worked example 12 - Arrhenius slope",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Inferring a barrier from two rates",
    "kind": "check",
    "body": "<p>If the prefactor stayed constant, how would the rate at <span class=\"fl-inline\">500\\,\\mathrm K</span> compare with that at <span class=\"fl-inline\">1000\\,\\mathrm K</span>? What would a much smaller change suggest?</p>",
    "answer": "<p>The inverse-temperature difference now has magnitude <span class=\"fl-inline\">0.001\\,\\mathrm{K^{-1}}</span>. The high-temperature rate should be <span class=\"fl-inline\">e^4\\simeq54.6</span> times the lower one. A smaller ratio suggests a changing prefactor, effective barrier or dominant pathway.</p>"
   },
   {
    "body": "<p><b>Problem.</b> In a closed mixture <span class=\"fl-inline\">A\\rightleftharpoons B</span>, the first-order rate coefficients are <span class=\"fl-inline\">k_f=0.30\\,\\mathrm{s^{-1}}</span> and <span class=\"fl-inline\">k_r=0.10\\,\\mathrm{s^{-1}}</span>. A catalyst multiplies both by five. Find the fraction of B and the relaxation time before and after catalysis.</p><p><b>Solution.</b> For the fraction <span class=\"fl-inline\">f</span> of B, the forward contribution is <span class=\"fl-inline\">k_f(1-f)</span> and the reverse contribution is <span class=\"fl-inline\">k_r f</span>. Thus</p><span class=\"fl-display\">\\dot f=k_f-(k_f+k_r)f.</span><p>The stationary fraction is <span class=\"fl-inline\">k_f/(k_f+k_r)=0.75</span> in both cases. The relaxation time is <span class=\"fl-inline\">1/(k_f+k_r)</span>, falling from <span class=\"fl-inline\">2.5\\,\\mathrm s</span> to <span class=\"fl-inline\">0.50\\,\\mathrm s</span>. The new path lowers kinetic barriers while preserving the endpoint equilibrium.</p>",
    "heading": "Worked example 13 - Catalytic pathway",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Starting from opposite sides",
    "kind": "check",
    "body": "<p>Compare an initially pure A sample with an initially pure B sample after one relaxation time. Does either approach the equilibrium from the wrong side?</p>",
    "answer": "<p>The residual <span class=\"fl-inline\">f(t)-0.75</span> keeps its initial sign and shrinks by <span class=\"fl-inline\">1/e</span>. The two fractions become about <span class=\"fl-inline\">0.474</span> and <span class=\"fl-inline\">0.842</span>. Both move toward <span class=\"fl-inline\">0.75</span>. Removing products or binding one species permanently would change the model.</p>"
   },
   {
    "body": "<p><b>Problem.</b> An association is stabilized by collisions with a helper <span class=\"fl-inline\">C</span>. The measured forward and reverse rates at one composition are <span class=\"fl-inline\">9</span> and <span class=\"fl-inline\">6</span> in the same concentration-per-time units. Each is proportional to <span class=\"fl-inline\">n_C</span>. What happens to the net rate and the equilibrium ratio if <span class=\"fl-inline\">n_C</span> falls by a factor of three?</p><p><b>Solution.</b> At the original reacting densities the rates become three and two, respectively. Net formation falls from three to one. At equilibrium the elementary balance is</p><span class=\"fl-display\">k_fn_A n_B n_C=k_r n_{AB} n_C.</span><p>Canceling the common positive density gives <span class=\"fl-inline\">n_A n_B/n_{AB}=k_r/k_f</span>. Changing <span class=\"fl-inline\">n_C</span> has no effect on that ratio as long as it only multiplies the kinetic rates.</p>",
    "heading": "Worked example 14 - Third-body cancellation",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Reducing the helper concentration",
    "kind": "check",
    "body": "<p>In this model how long does the same relaxation take at one third the original helper density? What fails if all the helper is removed?</p>",
    "answer": "<p>Multiplying the whole rate equation by <span class=\"fl-inline\">1/3</span> triples the time to trace the same concentration history. At <span class=\"fl-inline\">n_C=0</span> both rates vanish and this path can no longer bring the mixture to equilibrium.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A pair of nondegenerate levels has <span class=\"fl-inline\">N_n=800</span> lower-state atoms and <span class=\"fl-inline\">N_m=200</span> excited atoms. The spontaneous rate is <span class=\"fl-inline\">A=300\\,\\mathrm{s^{-1}}</span> and the induced rate per atom is <span class=\"fl-inline\">BI=100\\,\\mathrm{s^{-1}}</span>. Are the populations in radiative balance?</p><p><b>Solution.</b> Multiply each rate by the number of atoms in its starting level. Absorption produces</p><span class=\"fl-display\">R_\\uparrow=800(100)=80{,}000\\,\\mathrm{s^{-1}}.</span><p>Spontaneous and stimulated decays together give</p><span class=\"fl-display\">R_\\downarrow=200(300+100)</span><span class=\"fl-display\">=80{,}000\\,\\mathrm{s^{-1}}.</span><p>The two rates balance. Omitting stimulated emission would lose 20,000 downward transitions per second. This comparison assumes an isolated pair of levels with the indicated resonant illumination.</p>",
    "heading": "Worked example 15 - Radiative detailed balance",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Turning off the incident field",
    "kind": "check",
    "body": "<p>The field is suddenly removed. What are the initial upward and downward rates? Will the downward rate stay at that value?</p>",
    "answer": "<p>Absorption and stimulated emission stop. Initially <span class=\"fl-inline\">R_\\downarrow=200(300)=60{,}000\\,\\mathrm{s^{-1}}</span>. It decreases as the upper population decays, assuming no other pump or decay pathway.</p>"
   },
   {
    "body": "<p><b>Problem.</b> Suppose the upper-to-lower thermal population ratio of two nondegenerate levels is <span class=\"fl-inline\">1/4</span>. Express the equilibrium intensity in units of <span class=\"fl-inline\">A/B</span> with both induced channels present. How would the prediction change if stimulated emission were omitted?</p><p><b>Solution.</b> With <span class=\"fl-inline\">N_n/N_m=4</span>, divide the balance equation by <span class=\"fl-inline\">N_m</span>. Absorption and stimulated emission have the same coefficient, so</p><span class=\"fl-display\">4BI=A+BI,\\qquad I=\\frac{A}{3B}.</span><p>Omitting the final term gives <span class=\"fl-inline\">I=A/(4B)</span>, 25 percent below the balanced value. In general <span class=\"fl-inline\">N_n/N_m=e^{\\hbar\\omega/(kT)}</span>, and the stimulated term produces the subtraction of one in Planck’s denominator.</p>",
    "heading": "Worked example 16 - Einstein coefficient matching",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Deleting one channel",
    "kind": "check",
    "body": "<p>How does Planck’s numerator fix <span class=\"fl-inline\">A/B</span> in this intensity convention? Would unequal level degeneracies still imply equal induced coefficients?</p>",
    "answer": "<p>Comparison gives <span class=\"fl-inline\">A/B=\\hbar\\omega^3/(\\pi^2c^2)</span>. With degeneracies <span class=\"fl-inline\">g_n,g_m</span> the balance instead requires <span class=\"fl-inline\">g_n B_{nm}=g_m B_{mn}</span>, so the two coefficients can differ.</p>"
   },
   {
    "body": "<p><b>Problem.</b> A transition has an upper level with degeneracy four and a lower level with degeneracy two. There are 600 upper and 400 lower atoms, equally distributed among their respective substates. Does a weak resonant beam experience induced gain?</p><p><b>Solution.</b> The weighted coefficient relation gives <span class=\"fl-inline\">2B_{nm}=4B_{mn}</span>. Subtract absorption from stimulated emission in the same mode,</p><span class=\"fl-display\">R_{\\rm ind}=I(N_m B_{mn}-N_n B_{nm})</span><span class=\"fl-display\">=(600-800)B_{mn}I.</span><p>The result is negative. Each upper substate holds 150 atoms on average and each lower substate holds 200. The larger total upper population is insufficient for gain.</p>",
    "heading": "Worked example 17 - Population inversion",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · Counting atoms per substate",
    "kind": "check",
    "body": "<p>With 400 lower atoms, what upper population gives transparency? Could positive-temperature thermal equilibrium produce more than this population?</p>",
    "answer": "<p>Induced emission balances absorption at 800 upper atoms. Thermal equilibrium gives <span class=\"fl-inline\">N_m/N_n=2e^{-\\hbar\\omega/(kT)}&lt;2</span>, so it falls short. A pumped laser must also overcome cavity losses.</p>"
   },
   {
    "body": "<p><b>Problem.</b> An unsaturated pump feeds a metastable level at <span class=\"fl-inline\">5.0\\times10^8</span> atoms per second. Spontaneous loss has rate <span class=\"fl-inline\">A=2.0\\times10^3\\,\\mathrm{s^{-1}}</span> per atom. Find the lifetime and steady population in the absence of stimulated depletion.</p><p><b>Solution.</b> The rate equation is <span class=\"fl-inline\">dN/dt=P-AN</span>. Without pumping the population decays with lifetime <span class=\"fl-inline\">1/A=0.50\\,\\mathrm{ms}</span>. With steady pumping, input balances loss at</p><span class=\"fl-display\">N_*=\\frac PA=P\\tau=2.5\\times10^5.</span><p>A long lifetime allows a large population to accumulate from a modest input. A sufficiently intense resonant field can add a substantial stimulated loss.</p>",
    "heading": "Worked example 18 - Metastable storage",
    "major": true,
    "kind": "example"
   },
   {
    "heading": "Self-check · An additional loss channel",
    "kind": "check",
    "body": "<p>Collisions add an independent nonradiative loss rate of <span class=\"fl-inline\">3.0\\times10^3\\,\\mathrm{s^{-1}}</span>. Find the new lifetime and the pump needed to maintain the original population.</p>",
    "answer": "<p>Add the rates before inverting. The lifetime becomes <span class=\"fl-inline\">1/5000\\,\\mathrm s=0.20\\,\\mathrm{ms}</span>. The required pump rises to <span class=\"fl-inline\">(5000)(2.5\\times10^5)=1.25\\times10^9</span> atoms per second.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 18,
  "groups": [
   {
    "body": "<ul><li>A population separated by energy <i>W</i> is often suppressed by <i>e<sup>−W/kT</sup></i>.</li><li>A rough phase-equilibrium result is <i>nV<sub>a</sub>=e<sup>−W/kT</sup></i>.</li><li>Evaporation and condensation continue at equal rates in equilibrium.</li><li>Pumped evaporation can be inferred from equilibrium return flux and a sticking probability.</li><li>Thermionic emission is electron evaporation over a work-function barrier; its exponential is robust while its prefactor is model dependent.</li><li>The simplified Saha relation contains <i>n<sub>e</sub>n<sub>i</sub>/n<sub>a</sub></i> and predicts greater ionized fraction at lower total density.</li><li>Chemical equilibrium composition and chemical reaction speed are governed by different energy quantities.</li><li>Catalysts lower activation barriers without changing ideal equilibrium endpoint differences.</li><li>Einstein's three radiative processes are absorption, spontaneous emission, and stimulated emission.</li><li>Detailed balance with Planck's law fixes relations among the Einstein coefficients.</li><li>Population inversion and metastability enable laser gain far from thermal equilibrium.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<span class=\"fl-display\">nV_a=e^{-W/kT},\\quad \\Phi_e\\sim nv(1-R)</span><span class=\"fl-display\">j\\sim\\text{prefactor}\\times e^{-\\Phi/kT}</span><span class=\"fl-display\">\\frac{n_en_i}{n_a}=\\frac1{V_a}e^{-W/kT},\\quad \\frac{f^2}{1-f}N=\\frac1{V_a}e^{-W/kT}</span><span class=\"fl-display\">\\frac{n_An_B}{n_{AB}}=C(T)e^{-W/kT},\\quad  k_f=A_fe^{-E_{a,f}/kT}</span><span class=\"fl-display\">R_{n\\to m}=N_n B_{nm}I,\\quad  R_{m\\to n}=N_m(A_{mn}+B_{mn}I)</span><span class=\"fl-display\">B_{nm}=B_{mn},\\quad \\frac{A_{mn}}{B_{mn}}=\\frac{\\hbar \\omega ^3}{\\pi^2c^2}</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<ul><li><b>Binding energy</b> <i>W</i><b>:</b> Energy required in the simplified model to move a particle from a bound state to a free state.</li><li><b>Vapor pressure:</b> Pressure of vapor in equilibrium with its condensed phase at a stated temperature.</li><li><b>Flux:</b> Number, charge, or energy crossing unit area per unit time.</li><li><b>Detailed balance:</b> Equality of each paired forward and reverse ensemble rate at equilibrium.</li><li><b>Sticking coefficient:</b> Probability that an incident particle is captured rather than reflected.</li><li><b>Work function:</b> Minimum energy associated with removing an electron from a specified material surface to vacuum.</li><li><b>Thermionic emission:</b> Thermal escape of electrons from a heated material.</li><li><b>Ionization energy:</b> Energy required to remove a bound electron from an atom or ion.</li><li><b>Saha equation:</b> Equilibrium relation among ion, electron, and neutral densities including state-counting factors.</li><li><b>Charge neutrality:</b> Equality of positive and negative charge densities on the macroscopic scale considered.</li><li><b>Law of mass action:</b> Equilibrium or rate relation involving products of species activities or concentrations.</li><li><b>Reaction coordinate:</b> Abstract coordinate describing progress along a reaction route.</li><li><b>Activation energy:</b> Barrier height controlling exponential rate sensitivity.</li><li><b>Catalyst:</b> Substance or structure that changes a reaction pathway and rate without being consumed in the net ideal cycle.</li><li><b>Spontaneous emission:</b> Downward radiative transition occurring without incident resonant radiation.</li><li><b>Stimulated emission:</b> Downward transition whose rate is proportional to resonant radiation intensity.</li><li><b>Einstein</b> <i>A</i> <b>coefficient:</b> Spontaneous transition probability per unit time.</li><li><b>Einstein</b> <i>B</i> <b>coefficient:</b> Proportionality between radiation spectral intensity and induced transition rate.</li><li><b>Population inversion:</b> Nonequilibrium condition with sufficiently greater effective upper-level population for gain.</li><li><b>Metastable state:</b> Excited state with a relatively long lifetime that can store pumped population.</li></ul>",
    "heading": "Glossary"
   }
  ]
 }
]);
