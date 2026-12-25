Feynman.add('1-42', 'lessons', [
 {
  "id": "1",
  "title": "Evaporation",
  "page": 5,
  "groups": [
   {
    "body": "<p>Imagine a liquid in a closed vessel with its vapor. Let <i>1/V<sub>a</sub></i> be a rough molecular number density in the liquid, so <i>V<sub>a</sub></i> is the volume per molecule. Let <i>n</i> be the vapor number density. Moving a molecule from the bound liquid environment into the dilute vapor costs energy <i>W&gt;0</i>. The elementary equilibrium population rule then suggests</p><span class=\"fl-display\">\\frac n{1/V_a}=e^{-W/kT},\\quad  nV_a=e^{-W/kT}</span><p>This expression is most trustworthy away from the critical point, when vapor is dilute and the liquid density is nearly fixed. The important result is the exponential. Molecular rotations, vibrations, translational state counting, interactions, and surface structure modify the prefactor and can give temperature dependence not shown in this schematic model.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-42T-05-14.webp\" alt=\"Escaping and returning molecular fluxes set vapor equilibrium · equilibrium: upward flux equals return flux\"></button><figcaption>At phase equilibrium, upward escape flux balances downward capture flux; pumping removes the returning flux. At phase equilibrium, upward escape flux balances downward capture flux; pumping removes the returning flux.</figcaption></figure>",
    "heading": "Two phases and an energy cost",
    "major": true
   },
   {
    "body": "<p>Let <i>W=0.40 eV</i> and <i>T=400 K</i>. Using <i>k=8.61733×10<sup>−5</sup> eV K<sup>−1</sup></i>,</p><span class=\"fl-display\">\\frac W{kT}=11.6045,\\quad  nV_a=e^{-11.6045}=9.12\\times10^{-6}</span><p>A modest barrier measured in electron-volts is many thermal energies at ordinary temperatures, so the vapor can be far less dense than the liquid.</p>",
    "heading": "Worked Example 1 -- Vapor-density ratio",
    "kind": "example"
   },
   {
    "body": "<p>Equilibrium is dynamic. Molecules continually leave the surface and return. A rough condensation flux is proportional to vapor density and a thermal speed:</p><span class=\"fl-display\">\\Phi_c\\sim nv</span><p>Exact kinetic theory supplies directional and distribution factors, often of order one, but the lecture focuses on scaling. For evaporation, imagine <i>1/A</i> molecules per unit surface area and an escape attempt time <i>D/v</i>, where <i>D</i> is a molecular layer thickness. Only the Boltzmann fraction has enough energy to cross the binding hill:</p><span class=\"fl-display\">\\Phi_e\\sim\\frac1A\\frac vD e^{-W/kT}\\sim\\frac v{V_a}e^{-W/kT}</span><p>because <i>AD~ V<sub>a</sub></i>. Setting <i>Φ<sub>e</sub>=Φ<sub>c</sub></i> reproduces <i>nV<sub>a</sub>=e<sup>−W/kT</sup></i>. This agreement illustrates detailed balance: a population ratio can be recovered by equating microscopic opposing rates.</p><p>Molecules that barely cross the barrier need not emerge with enormous residual speed. Those with extra energy lose it while climbing the attractive potential. A selection of faster incident molecules combined with deceleration can leave an outgoing distribution comparable to the vapor's thermal distribution.</p>",
    "heading": "Flux balance",
    "major": true
   },
   {
    "body": "<p>At equilibrium, does evaporation stop?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. Equal opposing fluxes produce zero net change while individual molecules continue crossing the interface in both directions.</p>"
   },
   {
    "body": "<p>If vapor is swept away as soon as it forms, the condensation flux is nearly removed and evaporation becomes a net loss. Rather than trust a crude escape calculation, use the accurately measured equilibrium vapor density. At equilibrium, the outgoing rate must equal the fraction of incoming molecules that would be captured. If <i>R</i> is a reflection probability, the sticking probability is <i>1-R</i>, and</p><span class=\"fl-display\">\\Phi_e\\sim nv(1-R)</span><p>This relation predicts maximum evaporation into a good vacuum from equilibrium vapor data. Latent cooling can lower the surface temperature, so maintaining a specified <i>T</i> may require heat input. Mass transport away from the interface can also become rate limiting; the kinetic surface flux is not always the bottleneck.</p>",
    "heading": "Pumped evaporation and surface accommodation",
    "major": true
   },
   {
    "body": "<p>For fixed <i>W</i>, compare the exponential vapor factors at <i>T<sub>1</sub>=350 K</i> and <i>T<sub>2</sub>=370 K</i>:</p><span class=\"fl-display\">\\frac{n_2}{n_1}=\\exp\\left[\\frac Wk\\left(\\frac1{T_1}-\\frac1{T_2}\\right)\\right]</span><p>With <i>W=0.40 eV</i>, the exponent is <i>0.716</i>, so the ratio is <i>2.05</i>. A temperature rise of less than six percent roughly doubles the vapor density in this model.</p>",
    "heading": "Worked Example 2 -- Effect of temperature",
    "kind": "example"
   },
   {
    "body": "<p>An order-one uncertainty in collision geometry matters far less than an exponent changing by several units. That does not make the prefactor irrelevant for precision work; it means the simple model is especially good at predicting temperature sensitivity over a limited range.</p>",
    "heading": "Misconception repair 1 -- Prefactor versus exponential",
    "kind": "alert"
   }
  ]
 },
 {
  "id": "2",
  "title": "Thermionic emission",
  "page": 7,
  "groups": [
   {
    "body": "<p>Electrons in a hot metal are bound relative to vacuum. The work function may be written as an energy <i>Φ</i>, commonly quoted in electron-volts, or in the lecture's notation as a potential <i>φ</i>, for which the escape energy is <i>eφ</i>. In the evaporation analogy, an equilibrium cloud just outside the metal would have a density suppressed by</p><span class=\"fl-display\">e^{-\\Phi/kT}=e^{-e\\phi /kT}</span><p>A positive collecting electrode removes emitted electrons, playing the role of a pump. The emission current density is charge multiplied by the outgoing number flux. A schematic classical expression is</p><span class=\"fl-display\">j\\sim e\\frac v{V_a}e^{-e\\phi /kT}</span><p>The exponential is the central conclusion. Real conduction electrons obey Fermi-Dirac statistics, and a more accurate clean-surface theory leads to Richardson-Dushman behavior <i>j=A<sub>R</sub>T<sup>2</sup>e<sup>−Φ/kT</sup></i>, with an effective work function <i>Φ</i> and material-dependent coefficient. Surface contamination, crystal face, fields, and space charge can dominate measured currents.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-42T-08-17.webp\" alt=\"Thermal electrons must surmount a surface work-function barrier · position · electron energy · work function\"></button><figcaption>A thermal electron population samples a work-function barrier while a positive collector removes successful escapees. A thermal electron population samples a work-function barrier while a positive collector removes successful escapees.</figcaption></figure>",
    "heading": "Electron evaporation from a metal",
    "major": true
   },
   {
    "body": "<p>For <i>Φ=2.5 eV</i> and <i>T=2000 K</i>,</p><span class=\"fl-display\">\\frac{\\Phi}{kT}=\\frac{2.5}{(8.61733\\times10^{-5})(2000)}=14.51</span><p>so the exponential factor is <i>5.02×10<sup>−7</sup></i>. Even at a white-hot temperature, only a small high-energy fraction can escape. Increasing <i>T</i> changes that fraction rapidly.</p>",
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
    "body": "<p>Ignoring prefactor changes, the ratio of currents at <i>1900 K</i> and <i>1800 K</i> for a <i>2.5 eV</i> barrier is</p><span class=\"fl-display\">\\frac{j_{1900}}{j_{1800}}=\\exp\\left[\\frac{2.5}k\\left(\\frac1{1800}-\\frac1{1900}\\right)\\right]=2.34</span><p>The small fractional temperature increase more than doubles the exponential contribution.</p>",
    "heading": "Worked Example 4 -- Temperature sensitivity of emission",
    "kind": "example"
   }
  ]
 },
 {
  "id": "3",
  "title": "Thermal ionization",
  "page": 9,
  "groups": [
   {
    "body": "<p>Let <i>n<sub>a</sub></i> be the number density of neutral atoms, <i>n<sub>i</sub></i> the density of singly charged ions, and <i>n<sub>e</sub></i> the free-electron density. Conservation of nuclei gives</p><span class=\"fl-display\">n_a+n_i=N</span><p>where <i>N</i> is the total nuclei density. If ionization is the only source of charge and the system is macroscopically neutral,</p><span class=\"fl-display\">n_e=n_i</span><p>Removing an electron costs ionization energy <i>W</i>. A simple site-counting and Boltzmann argument gives the lecture's schematic Saha form</p><span class=\"fl-display\">\\frac{n_en_i}{n_a}=\\frac1{V_a}e^{-W/kT}</span><p>The factor <i>1/V<sub>a</sub></i> represents the translational state volume and available bound sites in a simplified way. The full Saha equation includes thermal de Broglie wavelength, statistical weights, partition functions, and ionization stages. The density product and exponential structure are the essential points here.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-42T-10-18.webp\" alt=\"Ionization balances atoms, ions, electrons, and thermal energy · neutral atom · bound electron · positive ion · plus free electron · ionization · recombination\"></button><figcaption>Ionization and recombination balance subject to charge neutrality and conservation of atomic nuclei. Ionization and recombination balance subject to charge neutrality and conservation of atomic nuclei.</figcaption></figure>",
    "heading": "Composition constraints",
    "major": true
   },
   {
    "body": "<p>Define <i>f=n<sub>i</sub>/N=n<sub>e</sub>/N</i>. Then <i>n<sub>a</sub>=(1-f)N</i>, so</p><span class=\"fl-display\">\\frac{f^2}{1-f}N=\\frac1{V_a}e^{-W/kT}</span><p>At fixed temperature the right side is fixed. Lowering total density <i>N</i> therefore requires a larger ionized fraction <i>f</i>. This can seem paradoxical: expansion does not supply the ionization energy. The kinetic explanation is that an electron occasionally escapes through a rare energetic event, while recombination needs an electron and ion to find each other. Dilution suppresses the two-body encounter rate more strongly relative to the one-body population of atoms available to ionize.</p>",
    "heading": "Ionized fraction and density dependence",
    "major": true
   },
   {
    "body": "<p>Suppose the right-side concentration is <i>K=1.00×10<sup>15</sup> m<sup>−3</sup></i> and <i>N=1.00×10<sup>17</sup> m<sup>−3</sup></i>. Then</p><span class=\"fl-display\">\\frac{f^2}{1-f}=0.0100</span><p>The quadratic equation <i>f<sup>2</sup>+0.0100f-0.0100=0</i> gives <i>f=0.0951</i>. If <i>N</i> falls by a factor of one hundred, the dimensionless ratio becomes one and <i>f=(√(5)-1)/2=0.618</i>.</p>",
    "heading": "Worked Example 5 -- Solving an ionized fraction",
    "kind": "example"
   },
   {
    "body": "<p>Recombination requires both an electron and an ion, so its rate per volume has the form</p><span class=\"fl-display\">r_{\\mathrm{rec}}\\propto n_en_i</span><p>Ionization starts from a neutral atom, so for a fixed bath its rate has the form</p><span class=\"fl-display\">r_{\\mathrm{ion}}\\propto n_a</span><p>At equilibrium the rates are equal, explaining why <i>n<sub>e</sub>n<sub>i</sub>/n<sub>a</sub></i> is a temperature-dependent constant. This argument predicts concentration structure without calculating every collision cross section. It also warns that the equilibrium fraction can fail if the radiation field, electron distribution, or observation time does not support detailed balance.</p>",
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
    "body": "<p>For a reversible association</p><span class=\"fl-display\">A+B\\rightleftharpoons AB</span><p>the density form analogous to ionization is</p><span class=\"fl-display\">\\frac{n_An_B}{n_{AB}}=C(T)e^{-W/kT}</span><p>with a convention-dependent <i>W</i> and prefactor <i>C(T)</i>. What matters is that equilibrium depends on the free-energy difference and statistical state counting. If <i>AB</i> is more strongly bound, the direction favored at low temperature depends on the sign convention used for <i>W</i>; the exponential must always be interpreted from explicitly defined energies rather than memorized signs.</p><p>The law of mass action is independent of the microscopic route. If a third species <i>C</i> participates in both association and dissociation, its concentration appears in both rate expressions and cancels from the equilibrium ratio. It can still strongly affect how rapidly equilibrium is reached.</p>",
    "heading": "Equilibrium composition for association",
    "major": true
   },
   {
    "body": "<p>Plot potential energy along a reaction coordinate. Initial reactants and final products differ by reaction energy, but the path rises to a transition-state region. The forward activation energy <i>E<sub>a,f</sub></i> is measured from reactants to the barrier; the reverse activation energy <i>E<sub>a,r</sub></i> is measured from products to the same barrier. Their difference is tied to the reaction energy under a consistent sign convention.</p><p>An Arrhenius rate constant has the schematic form</p><span class=\"fl-display\">k_f(T)=A_f(T)e^{-E_{a,f}/kT}</span><p>The prefactor contains collision frequency, orientation, entropy, and dynamical transmission probability. For this elementary association convention, the association equilibrium constant relates forward and reverse rates:</p><span class=\"fl-display\">K_{\\mathrm{assoc}}=\\frac{n_{AB}}{n_An_B}=\\frac{k_f}{k_r}</span><p>for the corresponding elementary rate convention. Barriers govern speed; state differences govern equilibrium.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-42T-12-17.webp\" alt=\"Reaction rate is controlled by the population above an energy barrier · reaction coordinate · energy · activation energy\"></button><figcaption>A catalyst lowers forward and reverse barriers along a new path while leaving endpoint energy difference unchanged. A catalyst lowers forward and reverse barriers along a new path while leaving endpoint energy difference unchanged.</figcaption></figure>",
    "heading": "Activation energy is not reaction energy",
    "major": true
   },
   {
    "body": "<p>For <i>E<sub>a</sub>=0.80 eV</i>, ignoring prefactor change, compare <i>T<sub>1</sub>=500 K</i> with <i>T<sub>2</sub>=550 K</i>:</p><span class=\"fl-display\">\\frac{k_2}{k_1}=\\exp\\left[\\frac{E_a}k\\left(\\frac1{T_1}-\\frac1{T_2}\\right)\\right]=5.41</span><p>A ten-percent temperature increase changes the rate by more than a factor of five.</p>",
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
   }
  ]
 },
 {
  "id": "5",
  "title": "Einstein's laws of radiation",
  "page": 13,
  "groups": [
   {
    "body": "<p>Consider atomic levels <i>n</i> and <i>m</i>, with <i>E<sub>m</sub>&gt;E<sub>n</sub></i> and</p><span class=\"fl-display\">E_m-E_n=\\hbar \\omega</span><p>Einstein proposed three transition mechanisms:</p><ul><li>1 <b>Absorption:</b> an atom in <i>n</i> absorbs resonant radiation and moves to <i>m</i>, at a rate per atom <i>B<sub>nm</sub>I(ω)</i>.</li><li>2 <b>Spontaneous emission:</b> an atom in <i>m</i> falls to <i>n</i> without incident radiation, at rate <i>A<sub>mn</sub></i>.</li><li>3 <b>Stimulated emission:</b> resonant radiation increases the downward rate by <i>B<sub>mn</sub>I(ω)</i>.</li></ul><p>For populations <i>N<sub>n</sub></i> and <i>N<sub>m</sub></i>,</p><span class=\"fl-display\">R_{n\\to m}=N_n B_{nm}I(\\omega )</span><span class=\"fl-display\">R_{m\\to n}=N_m[A_{mn}+B_{mn}I(\\omega )]</span><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-42T-14-14.webp\" alt=\"Absorption, spontaneous emission, and stimulated emission share two levels · absorption spontaneous stimulated\"></button><figcaption>Absorption, spontaneous emission, and stimulated emission connect the same pair of atomic levels. Absorption, spontaneous emission, and stimulated emission connect the same pair of atomic levels.</figcaption></figure>",
    "heading": "Three elementary radiative processes",
    "major": true
   },
   {
    "body": "<p>Thermal populations satisfy</p><span class=\"fl-display\">\\frac{N_m}{N_n}=e^{-\\hbar \\omega /kT}</span><p>for nondegenerate levels under the lecture's simplified assumptions. At equilibrium, upward and downward rates balance. Substitute the population ratio and solve for spectral intensity:</p><span class=\"fl-display\">I(\\omega )=\\frac{A_{mn}}{B_{nm}e^{\\hbar \\omega /kT}-B_{mn}}</span><p>To match Planck's denominator at all temperatures,</p><span class=\"fl-display\">B_{nm}=B_{mn}</span><p>and, in the chapter's intensity convention,</p><span class=\"fl-display\">\\frac{A_{mn}}{B_{mn}}=\\frac{\\hbar \\omega ^3}{\\pi^2c^2}</span><p>Modern treatments include level degeneracies, for which weighted <i>B</i> relations replace simple equality. The conclusion remains profound: spontaneous and stimulated processes are quantitatively linked by equilibrium radiation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-42T-15-17.webp\" alt=\"At equilibrium every upward flow is balanced by downward flow · lower · upper · upward rate downward rate · equilibrium requires equal population flow\"></button><figcaption>Thermal level populations make upward absorption equal spontaneous plus stimulated downward transitions. Thermal level populations make upward absorption equal spontaneous plus stimulated downward transitions.</figcaption></figure>",
    "heading": "Detailed balance and coefficient relations",
    "major": true
   },
   {
    "body": "<p>For a transition energy <i>1.00 eV</i> at <i>T=3000 K</i>,</p><span class=\"fl-display\">\\frac{N_m}{N_n}=e^{-1/[(8.61733\\times10^{-5})(3000)]}=0.0209</span><p>At positive thermal equilibrium and equal degeneracy, the upper level is less populated. A population inversion therefore requires nonequilibrium pumping.</p>",
    "heading": "Worked Example 7 -- Population ratio",
    "kind": "example"
   },
   {
    "body": "<p>Suppose the downward transition had only spontaneous emission. Detailed balance would give a spectrum proportional to an exponential decay without the Planck denominator's minus one. The stimulated term contributes a downward rate proportional to existing radiation and produces the required denominator. Einstein inferred the process before lasers made its technological importance obvious.</p><p>Spontaneous emission has a characteristic lifetime <i>1/A<sub>mn</sub></i> for an isolated two-level decay channel. Stimulated emission dominates spontaneous emission when <i>B<sub>mn</sub>I(ω)&gt;&gt; A<sub>mn</sub></i>. Absorption competes with stimulated emission; net amplification requires more atoms effectively available in the upper transition state than in the lower state after degeneracy and line-shape factors are included.</p>",
    "heading": "Why stimulated emission is required",
    "major": true
   },
   {
    "body": "<p>If <i>A=2.0×10<sup>7</sup> s<sup>−1</sup></i> and <i>BI=6.0×10<sup>7</sup> s<sup>−1</sup></i>, the total downward rate per excited atom is <i>8.0×10<sup>7</sup> s<sup>−1</sup></i>. The mean waiting time for that combined ideal exponential process is <i>12.5 ns</i>, and three quarters of the events are stimulated under constant intensity.</p>",
    "heading": "Worked Example 8 -- Competing downward rates",
    "kind": "example"
   },
   {
    "body": "<p>At positive equilibrium temperature, Boltzmann factors favor lower levels. Net gain therefore requires a nonequilibrium population inversion. A pump raises atoms to higher states; rapid decays can accumulate them in a relatively long-lived metastable upper laser level. A resonant photon then stimulates a transition that adds a photon to the same field mode. Mirrors provide feedback, and threshold occurs when round-trip gain balances losses.</p><p>The two-level picture is conceptual. Real lasers require line broadening, selection rules, cavity modes, saturation, spatial pumping, and at least three or four effective levels for practical inversion. The essential chapter lesson is the existence and detailed-balance necessity of stimulated emission.</p>",
    "heading": "Population inversion and lasers",
    "major": true
   },
   {
    "body": "<p>Why can no ordinary positive-temperature two-level equilibrium amplify a weak beam?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> The lower state is more populated, so absorption exceeds stimulated emission after the proper degeneracy weighting. Pumping must drive the system away from thermal equilibrium.</p>"
   },
   {
    "body": "<p>The two downward contributions are equal when</p><span class=\"fl-display\">BI=A,\\quad  I=\\frac AB</span><p>Using the Einstein relation, this crossover spectral intensity has the same cubic frequency scale that appears in Planck's numerator. The exact numerical interpretation depends on the chapter's intensity convention and line normalization.</p>",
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
    "body": "<p>If a rate follows <i>r=C e<sup>−E</sup><sub>a</sub><sup>/kT</sup></i> with constant <i>C</i>, then</p><span class=\"fl-display\">\\ln r=\\ln C-\\frac{E_a}k\\frac1T</span><p>A plot of <i>ln r</i> against <i>1/T</i> has slope <i>-E<sub>a</sub>/k</i>. Curvature warns that the prefactor, barrier, or mechanism changes with temperature.</p>",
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
    "body": "<p><b>Central claim.</b> A barrier many times larger than thermal energy makes a population exponentially rare. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>p<sub>2</sub>/p<sub>1</sub>=e<sup>−W/kT</sup></i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Compare the energies of two states, form a dimensionless positive cost, and keep the negative sign required for a less probable high-energy state. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Plot the logarithm of the ratio against inverse temperature and identify the slope. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Degeneracy, interactions, and nonequilibrium driving add state-counting factors or invalidate a single temperature. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 1 -- Boltzmann sensitivity",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Zero net evaporation can coexist with large molecular traffic across the interface. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>Φ<sub>e</sub>=Φ<sub>c</sub></i> at equilibrium. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Count upward and downward crossing events over the same area and time rather than imagining a static surface. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Remove vapor with a pump and predict the direction of the resulting net flux. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> If latent cooling changes surface temperature, the original equilibrium flux no longer applies without an energy balance. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 2 -- Dynamic phase equilibrium",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Not every vapor molecule striking a surface is captured. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>Φ<sub>captured</sub>=(1-R)Φ<sub>incident</sub></i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Separate collision with the geometric surface from successful transfer into the bound phase. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Check the limits <i>R=0</i> and <i>R=1</i> for complete sticking and complete reflection. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> The coefficient can depend on speed, angle, temperature, coverage, and surface chemistry. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 3 -- Surface accommodation",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Taking a ratio at two temperatures cancels an uncertain constant prefactor in the simplest model. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>n<sub>2</sub>/n<sub>1</sub>=exp[(W/k)(1/T<sub>1</sub>-1/T<sub>2</sub>)]</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Write the exponential at each temperature and divide before inserting numbers. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Confirm higher temperature increases vapor density for positive escape energy. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> If binding energy or prefactor changes appreciably, curvature appears in the inverse-temperature plot. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 4 -- Vapor-pressure ratios",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> A work function in electron-volts can be compared directly with <i>kT</i> expressed in electron-volts. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>k=8.61733×10<sup>−5</sup> eV K<sup>−1</sup></i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Use one energy unit consistently so no extra electron charge is inserted after converting the work function to energy. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> At about 11,600 kelvin, <i>kT</i> is about one electron-volt. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> A quoted work function as an electric potential requires multiplying by electron charge in SI joules. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 5 -- Thermionic barrier units",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> A linear-in-temperature contribution to a barrier can be absorbed into a fitted constant. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>e<sup>−(W</sup><sub>0</sub><sup>+α kT)/kT</sup>=e<sup>−α</sup>e<sup>−W</sup><sub>0</sub><sup>/kT</sup></i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Separate the exponent into a temperature-independent term and an inverse-temperature term. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Look for curvature or surface-dependent intercepts in an emission plot. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Nonlinear barrier changes cannot generally be hidden in one constant prefactor. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 6 -- Effective emission prefactor",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Ion, electron, and neutral densities cannot be varied independently. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>n<sub>a</sub>+n<sub>i</sub>=N</i> and <i>n<sub>e</sub>=n<sub>i</sub></i> for simple single ionization. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Apply conservation of nuclei and macroscopic charge neutrality before solving the equilibrium equation. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Substitute a proposed fraction and verify both constraints. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Multiple ionization stages, external charge injection, or nonneutral plasmas require additional equations. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 7 -- Ionization constraints",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> At fixed temperature, dilution can increase the equilibrium ionized fraction. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>f<sup>2</sup>N/(1-f)=K(T)</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> The two-body recombination concentration product falls rapidly with dilution, whereas neutral population enters linearly. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Solve the weak-ionization limit <i>f ≈ √(K/N)</i> and inspect its density dependence. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> The full Saha equation and equilibrium assumptions are required for quantitative plasma work. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 8 -- Saha density effect",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> An electron and ion must encounter each other, so recombination rate is proportional to both densities in a simple model. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>r<sub>rec</sub>=α n<sub>e</sub>n<sub>i</sub></i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Count possible pairs per unit volume and attach a collision coefficient. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Double only electron density and predict a doubled recombination rate when other quantities are fixed. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Three-body recombination, radiative trapping, and density-dependent coefficients change the elementary law. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 9 -- Two-body recombination",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Equilibrium composition depends on activities or dilute concentrations in a product ratio. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>n<sub>A</sub>n<sub>B</sub>/n<sub>AB</sub>=K(T)</i> in the stated density convention. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Equate forward and reverse rates for an elementary reversible association. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Verify that a helper concentration present in both rates cancels from the equilibrium ratio. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Nonideal systems require activities, and a multistep mechanism need not have the elementary rate powers. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 10 -- Mass action",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Endpoint energy difference and path barrier answer different questions. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>E<sub>a,f</sub>-E<sub>a,r</sub></i> equals the endpoint difference under a consistent sign convention. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Measure both barriers from their respective starting states to the same transition-state peak. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Draw a single energy diagram and label all three quantities before writing exponentials. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> A reaction with multiple competing paths may not have one temperature-independent activation energy. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 11 -- Reaction and activation energies",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> A constant-barrier rate appears linear on a logarithm versus inverse-temperature plot. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>dln k/d(1/T)=-E<sub>a</sub>/k</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Take the logarithm of the rate expression to separate prefactor and exponential. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Use the slope sign to confirm that rate rises with temperature for a positive barrier. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Temperature-dependent prefactors and changing mechanisms produce curvature or piecewise slopes. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 12 -- Arrhenius slope",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> A catalyst lowers a kinetic barrier while preserving the ideal equilibrium endpoint difference. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>K=k<sub>f</sub>/k<sub>r</sub></i> remains fixed when both rates change consistently. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Compare energy diagrams for uncatalyzed and catalyzed routes with identical initial and final levels. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Predict that starting from either side reaches the same equilibrium faster. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Removing products, binding one species irreversibly, or changing the environment can shift observed composition through effects beyond ideal catalysis. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 13 -- Catalytic pathway",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> A helper can be kinetically essential yet absent from the final equilibrium law. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>k<sub>f</sub>n<sub>A</sub>n<sub>B</sub>n<sub>C</sub>=k<sub>r</sub>n<sub>AB</sub>n<sub>C</sub></i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Write both opposing elementary rates before cancelling the common helper concentration. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Lower helper density and predict slower equilibration with unchanged ideal ratio. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> If the helper participates differently in the two directions or changes thermodynamic activities, cancellation need not hold. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 14 -- Third-body cancellation",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Thermal level populations make upward absorption equal all downward radiative processes combined. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>N<sub>n</sub>B<sub>nm</sub>I=N<sub>m</sub>(A<sub>mn</sub>+B<sub>mn</sub>I)</i>. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Multiply each per-atom transition probability by the population available in its starting level. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Check the zero-intensity limit: only spontaneous downward transitions remain. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Degeneracy, line profiles, collisions, and multiple levels require weighted or coupled rate equations. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 15 -- Radiative detailed balance",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Agreement with Planck's spectrum requires equal simplified absorption and stimulated-emission coefficients. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>B<sub>nm</sub>=B<sub>mn</sub></i> and <i>A/B</i> has the cubic frequency scale. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Solve detailed balance for intensity and compare numerator and denominator for every temperature. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Delete stimulated emission and show the Planck minus-one denominator cannot be recovered. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> With unequal level degeneracies the relation includes statistical weights rather than bare equality. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 16 -- Einstein coefficient matching",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> Net stimulated gain requires a nonequilibrium upper-state advantage after degeneracy weighting. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>N<sub>m</sub>B<sub>mn</sub>&gt;N<sub>n</sub>B<sub>nm</sub></i> for net induced gain in the simplest line model. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Subtract absorption events from stimulated emission events for the same mode. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Use the positive-temperature Boltzmann ratio to show ordinary equilibrium fails the inequality for equal degeneracy. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Cavity loss, saturation, spatial hole burning, and linewidth determine whether population inversion reaches laser threshold. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 17 -- Population inversion",
    "major": true
   },
   {
    "body": "<p><b>Central claim.</b> A long-lived upper state allows pumping to accumulate population faster than it decays spontaneously. This claim is useful only when its symbols and ensemble are stated. Here the controlling relationship is <i>τ<sub>m</sub>=1/A<sub>m</sub></i> for a dominant spontaneous channel. The relationship should be read as a statement about an average over many comparable trials, not as a promise about one microscopic history.</p><p><b>Reasoning route.</b> Compare pump rate, spontaneous loss rate, and stimulated depletion in a rate ledger. A reliable derivation begins by naming what is held fixed, identifying the elementary probability or flux, and only then averaging. Dimensional consistency is the first check; the relevant limiting behavior is the second. When a result contains an exponential, inspect the dimensionless exponent. When it contains a gradient, verify that the sign sends a passive flux from larger concentration or temperature toward smaller concentration or temperature.</p><p><b>Diagnostic test.</b> Increase lifetime and predict a lower pump rate needed for a given stored population in the unsaturated limit. A strong response reports both the calculation and the physical interpretation. It also distinguishes an equilibrium statement from a rate statement, because the same Boltzmann factor can enter both while the prefactor and the controlling barrier are different.</p><p><b>Boundary of validity.</b> Additional nonradiative channels and collisions shorten the effective lifetime. If this boundary fails, the formula may still suggest a trend, but its numerical coefficient or even its functional form can change. The appropriate scientific response is to return to the microscopic assumptions rather than force a familiar equation onto a different regime.</p>",
    "heading": "Workshop 18 -- Metastable storage",
    "major": true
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
