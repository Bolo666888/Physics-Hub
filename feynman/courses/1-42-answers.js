Feynman.add('1-42', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 3,
  "why": "<p>A liquid molecule has the lower energy. Raising it by <span class=\"fl-inline\">W&gt;0</span> gives the relative weight <span class=\"fl-inline\">e^{-W/(kT)}</span>. In the simplified model divide vapor density <span class=\"fl-inline\">n</span> by liquid density <span class=\"fl-inline\">1/V_a</span> to get</p><span class=\"fl-display\">\\frac{n}{1/V_a}=nV_a=e^{-W/(kT)}.</span>",
  "other": {
   "B": "<p>Dividing by a molecular volume gives inverse volume squared. A density ratio must be dimensionless.</p>",
   "C": "<p>This implies equal densities even for <span class=\"fl-inline\">W\\gg kT</span>, where the vapor is strongly suppressed.</p>",
   "D": "<p>The positive sign would favor the more costly vapor state and increase its relative density on cooling.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>For surface area <span class=\"fl-inline\">A</span>, the mean rate of change of the vapor population is</p><span class=\"fl-display\">\\frac{d\\langle N_v\\rangle}{dt}=A(\\Phi_e-\\Phi_c).</span><p>In a closed vessel a stationary population requires equal outward and captured inward fluxes. Both can remain large.</p>",
  "other": {
   "A": "<p>Individual molecules can still cross in either direction when the net transfer vanishes.</p>",
   "C": "<p>In a closed vessel continuous escape without capture would increase the vapor population.</p>",
   "D": "<p>Condensation transfers molecules into the liquid. Without evaporation the liquid would grow.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>For <span class=\"fl-inline\">n=A(T)e^{-W/(kT)}</span> and a slowly varying prefactor, the dominant slope of <span class=\"fl-inline\">\\ln n</span> against <span class=\"fl-inline\">1/T</span> is <span class=\"fl-inline\">-W/k</span>. This can predict a strong relative change even when the absolute density is uncertain.</p>",
  "other": {
   "B": "<p>Surface structure, internal modes and the number of accessible configurations can all affect the prefactor.</p>",
   "C": "<p>Raising <span class=\"fl-inline\">T</span> makes the fixed binding cost smaller in thermal units and increases the vapor fraction.</p>",
   "D": "<p>The estimate compares equilibrium populations. It provides no force history for an individual molecule.</p>"
  }
 },
 "MCQ-04": {
  "answer": "B",
  "page": 4,
  "why": "<p>Consider a molecule with kinetic energy <span class=\"fl-inline\">K_{\\rm in}=W+\\delta</span> available for escape, where <span class=\"fl-inline\">\\delta&gt;0</span>. In a conservative crossing the gain in potential energy is <span class=\"fl-inline\">W</span>, so the outgoing kinetic energy is only</p><span class=\"fl-display\">K_{\\rm out}=K_{\\rm in}-W=\\delta.</span><p>It can be small even for a high initial energy.</p>",
  "other": {
   "A": "<p>Ordinary evaporation changes the molecule’s surroundings without increasing its mass.</p>",
   "C": "<p>A molecule above threshold retains the energy in excess of the barrier in the conservative model.</p>",
   "D": "<p>A molecule below the threshold would need additional energy from a collision or another source.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 5,
  "why": "<p>At fixed surface temperature the equilibrium outgoing flux is calibrated by the captured incoming flux. For equilibrium incident flux <span class=\"fl-inline\">J_{\\rm in}</span> and reflection probability <span class=\"fl-inline\">R</span>,</p><span class=\"fl-display\">\\Phi_e=(1-R)J_{\\rm in}.</span><p>Removing the returning gas leaves approximately this outward flux as the net loss.</p>",
  "other": {
   "A": "<p>The original balance required a returning vapor. Pumping removes most of the condensing contribution.</p>",
   "B": "<p>Density alone has units of number per volume. A flux also requires a velocity scale and surface information.</p>",
   "C": "<p>Reflected molecules return directly to the gas. Only the captured portion balances the loss from the liquid.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 6,
  "why": "<p>The two possible outcomes are reflection and sticking. Since they are mutually exclusive and exhaustive in this model,</p><span class=\"fl-display\">P_{\\rm stick}+R=1.</span><p>For example, 30 percent reflection implies 70 percent capture.</p>",
  "other": {
   "A": "<p>For any positive reflection probability the sum <span class=\"fl-inline\">R+1</span> exceeds the maximum possible probability.</p>",
   "B": "<p>The reciprocal diverges as reflection tends to zero, where capture should become certain.</p>",
   "D": "<p>Perfect reflection would give <span class=\"fl-inline\">R^2=1</span> despite there being no capture.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 6,
  "why": "<p>At fixed barrier <span class=\"fl-inline\">W&gt;0</span>, the exponent becomes less negative on heating. The logarithmic sensitivity is positive,</p><span class=\"fl-display\">\\frac{d\\ln B}{dT}=\\frac{W}{kT^2},\\qquad B=e^{-W/(kT)}.</span><p>The factor approaches one from below.</p>",
  "other": {
   "A": "<p>The gap in units of <span class=\"fl-inline\">kT</span> decreases as <span class=\"fl-inline\">T</span> rises. The reduced penalty increases the weight.</p>",
   "C": "<p>A finite negative exponent gives a strictly positive exponential at every finite positive temperature.</p>",
   "D": "<p>The binding energy stays fixed, but the thermal energy in the denominator varies.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 7,
  "why": "<p>Far from the critical point a dense, nearly incompressible liquid can coexist with a much more dilute vapor. As the critical point is approached, the coexisting densities converge. A fixed molecular volume for the liquid and a dilute vapor then give a poor description.</p>",
  "other": {
   "A": "<p>A closed vessel allows equilibrium to be established and can contain well-separated phase densities.</p>",
   "B": "<p>Absolute temperature is exactly what the Boltzmann weight requires.</p>",
   "D": "<p>A choice of density units changes numerical values without changing compressibility or the physical phases.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 7,
  "why": "<p>Each net departure requires energy to separate the molecule from its neighbors. At a net rate <span class=\"fl-inline\">\\dot N_{\\rm out}</span> and latent energy <span class=\"fl-inline\">\\ell</span> per molecule, maintaining a fixed temperature requires heat input of order</p><span class=\"fl-display\">\\dot Q=\\ell\\dot N_{\\rm out}.</span><p>Without it the surface can cool and the escape rate can fall.</p>",
  "other": {
   "A": "<p>Condensation releases binding energy into the liquid and tends to offset cooling.</p>",
   "B": "<p>Boltzmann’s constant is fixed. The energy balance changes the surface temperature.</p>",
   "C": "<p>Pumping reduces the number of returning molecules. The remaining liquid can cool while staying at positive absolute temperature.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 8,
  "why": "<p>With a constant prefactor <span class=\"fl-inline\">n_0</span> and fixed <span class=\"fl-inline\">W</span>, taking the logarithm of the density relative to a reference gives</p><span class=\"fl-display\">\\ln\\frac{n}{n_{\\rm ref}}=\\ln\\frac{n_0}{n_{\\rm ref}}-\\frac{W}{k}\\frac1T.</span><p>The slope is negative and has units of kelvin.</p>",
  "other": {
   "A": "<p>Multiplication by <span class=\"fl-inline\">k</span> gives the wrong units and the positive sign predicts that density increases on cooling.</p>",
   "B": "<p>This is the inverse of the desired slope and has units of inverse kelvin.</p>",
   "D": "<p>A zero slope would require the exponential to be independent of temperature, contrary to the positive barrier.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 9,
  "why": "<p>An electron must gain enough energy to cross the surface work function <span class=\"fl-inline\">\\Phi</span>. The escaping population contains the thermal factor <span class=\"fl-inline\">e^{-\\Phi/(kT)}</span>, analogous to molecular escape from a liquid. A positive collector removes emitted electrons much as a pump removes vapor.</p>",
  "other": {
   "B": "<p>The thermionic current is carried by electrons released from the surface, even with the metal solid.</p>",
   "C": "<p>The electrons originate in a distribution of occupied energies and can retain different kinetic energies after emission.</p>",
   "D": "<p>The surface composition and electronic structure of the emitting metal set its work function.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 9,
  "why": "<p>Both energies are in electronvolts, so their ratio is dimensionless. The escape barrier costs 15 thermal units,</p><span class=\"fl-display\">\\frac{\\Phi}{kT}=\\frac{3}{0.2}=15,</span><p>giving <span class=\"fl-inline\">e^{-15}\\simeq3.06\\times10^{-7}</span> before the prefactor.</p>",
  "other": {
   "A": "<p>A positive exponent would reward a higher work function and predict greater emission on cooling.</p>",
   "B": "<p>The ratio of energies is the magnitude of the exponent. It does not multiply the base of the exponential.</p>",
   "D": "<p>This reverses the energy ratio and gives little suppression despite a large barrier.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 10,
  "why": "<p>In the clean-surface Richardson–Dushman model the saturation current density is</p><span class=\"fl-display\">J=A_{\\rm R}T^2 e^{-\\Phi/(kT)}.</span><p>The thermal supply of electronic states contributes the <span class=\"fl-inline\">T^2</span> prefactor. Dividing by it isolates the barrier dependence when <span class=\"fl-inline\">A_{\\rm R}</span> and <span class=\"fl-inline\">\\Phi</span> are stable.</p>",
  "other": {
   "A": "<p>Such a factor would cancel the main barrier suppression.</p>",
   "B": "<p>This would reduce the prefactor on heating. The thermal supply increases in this model.</p>",
   "C": "<p><span class=\"fl-inline\">A_{\\rm R}</span> is treated as constant, but the full multiplier of the exponential includes an explicit power of temperature.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 10,
  "why": "<p>Separate the temperature-dependent part of the exponent,</p><span class=\"fl-display\">-\\frac{W_0+\\alpha kT}{kT}=-\\frac{W_0}{kT}-\\alpha.</span><p>Thus a plot of the logarithm against <span class=\"fl-inline\">1/T</span> shifts vertically by <span class=\"fl-inline\">-\\alpha</span> while its slope stays <span class=\"fl-inline\">-W_0/k</span>.</p>",
  "other": {
   "A": "<p>The coefficient of <span class=\"fl-inline\">1/T</span> still comes entirely from <span class=\"fl-inline\">-W_0/(kT)</span>.</p>",
   "B": "<p>The extra term cannot cancel a fixed nonzero barrier over a range of temperatures.</p>",
   "C": "<p>The <span class=\"fl-inline\">T</span> multiplying <span class=\"fl-inline\">\\alpha k</span> cancels the <span class=\"fl-inline\">T</span> in the denominator.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 11,
  "why": "<p>At fixed temperature and prefactor a barrier change <span class=\"fl-inline\">\\delta\\Phi</span> multiplies the current by <span class=\"fl-inline\">e^{-\\delta\\Phi/(kT)}</span>. A patch with work function lower by <span class=\"fl-inline\">3kT</span> emits about 20 times the current per unit area. Surface coverage and crystal orientation can therefore matter strongly.</p>",
  "other": {
   "A": "<p>The electron charge stays fixed. Contamination can change the energy required to extract it.</p>",
   "C": "<p>Adsorbed material changes the surface potential and available emission sites without changing the free electron mass.</p>",
   "D": "<p>The exponential weights low-barrier patches heavily, so two surfaces with the same average barrier can have different currents.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 12,
  "why": "<p>With collection efficiency <span class=\"fl-inline\">\\eta</span> and emission rate <span class=\"fl-inline\">\\dot N_e</span>, the current magnitude is <span class=\"fl-inline\">e\\eta\\dot N_e</span>. Once <span class=\"fl-inline\">\\eta\\simeq1</span>, a fixed temperature and unchanged surface barrier give a saturation current set by the electron supply.</p>",
  "other": {
   "A": "<p>Increasing arrival energy can raise delivered power without increasing the count of electrons arriving per second.</p>",
   "B": "<p>A vacuum diode in saturation does not behave like a fixed resistor with current proportional to voltage.</p>",
   "D": "<p>Return of every electron would mean zero collection efficiency, contradicting the stated regime.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 12,
  "why": "<p>For a stable emitting area and work function, <span class=\"fl-inline\">I=A T^2e^{-\\Phi/(kT)}</span>. Let <span class=\"fl-inline\">Y=I/T^2</span> and choose a fixed reference <span class=\"fl-inline\">Y_0</span> with its units. Then</p><span class=\"fl-display\">\\ln(Y/Y_0)=\\ln(A/Y_0)-\\frac{\\Phi}{kT}.</span><p>The slope against inverse temperature is <span class=\"fl-inline\">-\\Phi/k</span>.</p>",
  "other": {
   "A": "<p>Multiplying by another <span class=\"fl-inline\">T^2</span> adds to the prefactor. The exponent also depends on inverse temperature.</p>",
   "C": "<p>The untransformed current contains a power and an exponential, making its slope temperature dependent.</p>",
   "D": "<p>Time is relevant to stability checks. An inverse-temperature axis is needed to make the barrier term linear.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 13,
  "why": "<p>Electrons in transit create their own electric field. A dense negative cloud near the cathode can oppose extraction and return some electrons. The measured current can then increase with collector voltage even at fixed cathode temperature.</p>",
  "other": {
   "A": "<p>Under complete steady collection, the number arriving per second matches the emitted number, even if the transit time changes.</p>",
   "B": "<p>Equal charge magnitudes enforce the usual conversion between electron count and current. Loss requires a transport mechanism.</p>",
   "C": "<p>A unit conversion changes the reported number without changing the physical charge flow.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 13,
  "why": "<p>Ionizing one atom removes one neutral, adds one singly charged ion and releases one electron. With total nuclei density <span class=\"fl-inline\">N</span>, conservation of nuclei and charge neutrality give</p><span class=\"fl-display\">n_a+n_i=N,\\qquad n_i-n_e=0.</span>",
  "other": {
   "A": "<p>Counting <span class=\"fl-inline\">N</span> neutral atoms and <span class=\"fl-inline\">N</span> ions would require twice the available nuclei.</p>",
   "B": "<p>The product has units of density squared. Nuclei are conserved independently of any equilibrium relation.</p>",
   "C": "<p>An ion still contains its nucleus, so the two nuclear populations add. Positive ions also require compensating electrons here.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 14,
  "why": "<p>In the reaction <span class=\"fl-inline\">A\\rightleftharpoons A^++e^-</span> the two product densities occur once each. The equilibrium ratio in the lecture’s simple model is</p><span class=\"fl-display\">\\frac{n_e n_i}{n_a}=\\frac1{V_a}e^{-W/(kT)}.</span><p>Both sides have units of number per volume.</p>",
  "other": {
   "B": "<p>This dimensionless ratio omits the product of independent electron and ion state counts.</p>",
   "C": "<p>A total particle count cannot describe the balance between a neutral atom and its two ionization products.</p>",
   "D": "<p>Neutral atoms belong on the reactant side, so their density divides the product. The ratio also depends strongly on temperature.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 15,
  "why": "<p>With nuclei density <span class=\"fl-inline\">N</span> and ionized fraction <span class=\"fl-inline\">f</span>, neutrality gives <span class=\"fl-inline\">n_e=n_i=fN</span> and <span class=\"fl-inline\">n_a=(1-f)N</span>. At fixed temperature the Saha equation becomes</p><span class=\"fl-display\">\\frac{f^2}{1-f}=\\frac{K(T)}{N}.</span><p>Decreasing <span class=\"fl-inline\">N</span> raises the right side. The left side increases with <span class=\"fl-inline\">f</span> for <span class=\"fl-inline\">0&lt;f&lt;1</span>, so the fraction must rise.</p>",
  "other": {
   "A": "<p>Ionization changes an atom’s charge state while preserving its nucleus.</p>",
   "B": "<p>A vanishing fraction would make the left side approach zero, the opposite of the required increase.</p>",
   "C": "<p>With the fraction fixed, the ratio <span class=\"fl-inline\">n_en_i/n_a</span> would fall in proportion to <span class=\"fl-inline\">N</span> and violate the fixed-temperature condition.</p>"
  }
 },
 "MCQ-22": {
  "answer": "A",
  "page": 15,
  "why": "<p>At small <span class=\"fl-inline\">f</span>, the neutral fraction <span class=\"fl-inline\">1-f</span> is close to one. Dividing <span class=\"fl-inline\">f^2N\\simeq K(T)</span> by <span class=\"fl-inline\">N</span> and choosing the nonnegative square root gives</p><span class=\"fl-display\">f\\simeq\\sqrt{\\frac{K(T)}{N}}.</span><p>This approximation is consistent only for <span class=\"fl-inline\">K(T)\\ll N</span>.</p>",
  "other": {
   "B": "<p>This would exceed one in the weak-ionization regime, where nuclei greatly outnumber the scale <span class=\"fl-inline\">K(T)</span>.</p>",
   "C": "<p>Both <span class=\"fl-inline\">K</span> and <span class=\"fl-inline\">N</span> are densities. Their product cannot be a dimensionless fraction.</p>",
   "D": "<p>This leaves units of volume and omits the square root required by <span class=\"fl-inline\">f^2</span>.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 16,
  "why": "<p>In a dilute uncorrelated gas each electron encounters ions at a rate <span class=\"fl-inline\">n_i\\langle\\sigma v_{\\rm rel}\\rangle</span>. Multiplying by the number of electrons per volume gives</p><span class=\"fl-display\">r_{\\rm rec}=n_e n_i\\langle\\sigma v_{\\rm rel}\\rangle.</span><p>At fixed velocity distribution, doubling both densities quadruples this two-body rate.</p>",
  "other": {
   "B": "<p>Recombination produces a neutral atom by capturing an electron on an ion.</p>",
   "C": "<p>Doubling the electron population at fixed ion density doubles the number of candidate electrons in the volume.</p>",
   "D": "<p>Without incident electrons this particular capture channel has zero rate.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 16,
  "why": "<p>Ionizing one atom still costs its positive binding energy. At fixed temperature the thermal environment provides that energy. Dilution changes the number of possible separated states and reduces electron–ion encounters, so the new equilibrium can have a higher ionized fraction.</p>",
  "other": {
   "A": "<p>The ion and liberated electron carry compensating charges.</p>",
   "C": "<p>The neutral atom provides the nucleus of the new ion.</p>",
   "D": "<p>The temperature is held fixed. Energy transfer from a reservoir can occur without raising that temperature.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 17,
  "why": "<p>The factor multiplying <span class=\"fl-inline\">e^{-W/(kT)}</span> must have density units. In an ideal dilute gas the free electron contributes a translational state density proportional to <span class=\"fl-inline\">\\lambda_e^{-3}</span>, with</p><span class=\"fl-display\">\\lambda_e=\\frac{h}{\\sqrt{2\\pi m_e kT}}.</span><p>Statistical weights and internal partition functions also enter the balance for each stage.</p>",
  "other": {
   "A": "<p>Charge neutrality remains a separate constraint needed to solve for the populations.</p>",
   "C": "<p>The thermal wavelength depends on temperature, as do the ionization exponential and internal state populations.</p>",
   "D": "<p>A liquid’s reflection coefficient affects a surface flux. This balance concerns free and bound electronic states in a gas.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 18,
  "why": "<p>A nonthermal radiation source can ionize a neutral atom at a rate <span class=\"fl-inline\">\\Gamma</span> set by its photon flux. If this dominates ionization and radiative recombination is the main loss, a steady state satisfies</p><span class=\"fl-display\">\\Gamma n_a=\\alpha(T)n_e n_i.</span><p>The ratio then depends on the external illumination as well as the gas temperature.</p>",
  "other": {
   "B": "<p>Changing photon flux can directly change the rate of ion production.</p>",
   "C": "<p>Neutrality may equate the electron and ion densities, but it does not set the neutral density equal to them.</p>",
   "D": "<p>A driven photon distribution need not supply the equilibrium ratio of forward and reverse transitions.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 18,
  "why": "<p>Let <span class=\"fl-inline\">n_z</span> count nuclei in charge state <span class=\"fl-inline\">+ze</span>. With no external charges the coupled constraints are</p><span class=\"fl-display\">\\sum_z n_z=N,\\qquad n_e=\\sum_z z n_z.</span><p>Each adjacent pair of charge states also needs its own equilibrium ratio with the corresponding ionization energy and statistical factors.</p>",
  "other": {
   "A": "<p>A doubly ionized atom contributes two free electrons. Each stage needs a factor equal to its charge number.</p>",
   "B": "<p>A change of charge state neither creates a nucleus nor changes the total electric charge.</p>",
   "C": "<p>The remaining electrons see a different ion after each removal. The successive energy costs generally differ.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 19,
  "why": "<p>For a simple balance with an ionization rate <span class=\"fl-inline\">\\beta n_a</span> and a recombination rate <span class=\"fl-inline\">\\alpha n_e n_i</span>, equating the rates gives</p><span class=\"fl-display\">\\frac{n_e n_i}{n_a}=\\frac{\\beta(T)}{\\alpha(T)}.</span><p>Individual densities can vary with total density even while this equilibrium combination stays fixed.</p>",
  "other": {
   "A": "<p>Neutrality equates the free-electron and singly charged ion densities. The neutral population can be different.</p>",
   "C": "<p>Thermal motion enters the rate coefficients and the counting of translational states.</p>",
   "D": "<p>The equilibrium ratios are solved together with the constraint <span class=\"fl-inline\">n_a+n_i=N</span>.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 19,
  "why": "<p>Each association needs one free A and one free B. For an elementary reversible association, balance the forward and reverse rates,</p><span class=\"fl-display\">k_f n_A n_B=k_r n_{AB}.</span><p>Dividing gives <span class=\"fl-inline\">n_A n_B/n_{AB}=k_r/k_f</span>. The association constant uses the reciprocal convention.</p>",
  "other": {
   "A": "<p>This is the association ratio. The question asks for free partners relative to bound pairs.</p>",
   "B": "<p>Adding concentrations counts particles and omits the multiplicity of possible A–B encounters.</p>",
   "C": "<p>The number of possible pairs is proportional to a product of reactant densities. The sum gives a nonzero partner count even if one species is absent.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 20,
  "why": "<p>Write the reactant, product and transition energies as <span class=\"fl-inline\">E_R,E_P,E^\\ddagger</span>. The forward and reverse barriers are measured from their own initial states, so</p><span class=\"fl-display\">E_{a,f}-E_{a,r}=E_P-E_R=\\Delta E.</span><p>A reaction can release energy overall while still requiring activation to begin.</p>",
  "other": {
   "B": "<p>The barrier measured from products defines the reverse activation energy. It does not give the endpoint difference.</p>",
   "C": "<p>A collision frequency enters a kinetic prefactor. It supplies neither the energies of the states nor the height of the barrier.</p>",
   "D": "<p>For <span class=\"fl-inline\">E_R=0</span>, <span class=\"fl-inline\">E_P=-1\\,\\mathrm{eV}</span> and <span class=\"fl-inline\">E^\\ddagger=2\\,\\mathrm{eV}</span> the reaction releases energy while the forward barrier remains <span class=\"fl-inline\">2\\,\\mathrm{eV}</span>.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 21,
  "why": "<p>A catalyst can offer a path with lower barriers and is regenerated in the cycle. With unchanged endpoint free energies the equilibrium constant stays fixed. For example, multiplying both elementary rate coefficients by ten changes the fluxes while leaving <span class=\"fl-inline\">k_f/k_r</span> unchanged.</p>",
  "other": {
   "B": "<p>Raising only the forward coefficient would change <span class=\"fl-inline\">k_f/k_r</span> and violate equilibrium balance for the same endpoints.</p>",
   "C": "<p>A regenerated catalyst cannot act as a perpetual heat source. The net reaction supplies or absorbs energy according to the endpoints.</p>",
   "D": "<p>A different intermediate can change a barrier even though the initial and final chemical states are the same.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 21,
  "why": "<p>Consider the center-of-mass frame. A single final molecule must have zero momentum there, so it cannot dispose of the released binding energy as translational motion. A third body or an emitted photon can carry energy away while the product recoils.</p>",
  "other": {
   "A": "<p>The extra participant lets energy be conserved during stabilization.</p>",
   "B": "<p>A lower-energy bound product still releases energy. The third body provides a place for that energy to go.</p>",
   "C": "<p>Momentum transferred to the third body changes its own motion and must be included in the balance.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 22,
  "why": "<p>Let <span class=\"fl-inline\">M</span> be the third body with positive number density <span class=\"fl-inline\">n_M</span>. At equilibrium,</p><span class=\"fl-display\">k_f n_A n_B n_M=k_r n_{AB} n_M.</span><p>Divide by <span class=\"fl-inline\">n_M</span> and solve for <span class=\"fl-inline\">n_{AB}/(n_A n_B)=k_f/k_r</span>. The relaxation time can still depend on <span class=\"fl-inline\">n_M</span>.</p>",
  "other": {
   "A": "<p>Cancellation of equal factors leaves a finite ratio when both rate coefficients are positive.</p>",
   "C": "<p>The common density appears in a quotient of the two rates. Equal powers subtract in the exponent.</p>",
   "D": "<p>Multiplying two equal rates by the same factor preserves their equality.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 22,
  "why": "<p>Write <span class=\"fl-inline\">k_r</span> for the rate coefficient and <span class=\"fl-inline\">k</span> for Boltzmann’s constant. Taking a logarithm in fixed reference units gives</p><span class=\"fl-display\">\\ln\\frac{k_r}{k_*}=\\ln\\frac{A}{k_*}-\\frac{E_a}{k}\\frac1T.</span><p>The slope has units of kelvin and is negative for <span class=\"fl-inline\">E_a&gt;0</span>.</p>",
  "other": {
   "A": "<p>As <span class=\"fl-inline\">1/T</span> increases, the sample cools and the rate falls. The slope must be negative.</p>",
   "B": "<p>Inverting the energy scale gives inverse temperature units. The axis <span class=\"fl-inline\">1/T</span> already carries those units.</p>",
   "D": "<p>The constant prefactor determines the intercept after taking the logarithm.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 23,
  "why": "<p>A single fixed barrier with a constant prefactor makes <span class=\"fl-inline\">\\ln k_r</span> linear in <span class=\"fl-inline\">1/T</span>. For parallel pathways, <span class=\"fl-inline\">k_r=k_1+k_2</span>, and the logarithm of that sum can change slope as the faster pathway changes. A temperature-dependent prefactor can also cause curvature.</p>",
  "other": {
   "A": "<p>Curvature can arise with energy conserved in each pathway. It tests the simple rate law.</p>",
   "B": "<p>A temperature-independent rate would give a horizontal straight line.</p>",
   "D": "<p>A logarithm of a rate relative to a fixed reference is well defined. Curvature then carries information about the model.</p>"
  }
 },
 "MCQ-36": {
  "answer": "A",
  "page": 24,
  "why": "<p>For a shared transition state, lowering its energy by <span class=\"fl-inline\">\\delta</span> lowers both activation energies by <span class=\"fl-inline\">\\delta</span>. Their difference remains the reaction energy. A reversible catalytic path thus accelerates access to both endpoints while respecting detailed balance.</p>",
  "other": {
   "B": "<p>The microscopic path is reversible. Eliminating the reverse rate would destroy the equilibrium balance.</p>",
   "C": "<p>The reverse barrier is measured from a fixed product energy to the same lowered transition state, so it also decreases.</p>",
   "D": "<p>The endpoint equilibrium ratio remains fixed. Faster exchange need not reduce the product fraction.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 24,
  "why": "<p>At fixed temperature the equilibrium relation constrains the composition. For an idealized association,</p><span class=\"fl-display\">n_{AB}=K_{\\rm assoc}(T)n_A n_B.</span><p>The equilibrium constant contains endpoint free-energy and state-count information. Conserved amounts then determine how much of each species can be present.</p>",
  "other": {
   "A": "<p>At equilibrium the mean populations are stationary even as the observation time grows.</p>",
   "B": "<p>A forward barrier tells how readily a path is entered. The reverse path and endpoint statistics also matter for the balance.</p>",
   "D": "<p>A catalyst can change the approach time without changing the thermodynamic equilibrium constant.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 25,
  "why": "<p>For a simple reversible conversion take <span class=\"fl-inline\">k_f=10^{-9}\\,\\mathrm{s^{-1}}</span> and <span class=\"fl-inline\">k_r=10^{-12}\\,\\mathrm{s^{-1}}</span>. The equilibrium product-to-reactant ratio is <span class=\"fl-inline\">10^3</span>, but the relaxation time is</p><span class=\"fl-display\">\\frac1{k_f+k_r}\\simeq10^9\\,\\mathrm s.</span><p>The reaction can look static over an ordinary laboratory run.</p>",
  "other": {
   "A": "<p>A small forward coefficient can still be much larger than the reverse coefficient.</p>",
   "C": "<p>For this conversion the equilibrium constant is the ratio of two rate coefficients. A single coefficient has units of inverse time.</p>",
   "D": "<p>Rare crossing of a high barrier is fully compatible with energy conservation.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 25,
  "why": "<p>A lower-state atom absorbs at rate <span class=\"fl-inline\">B_{nm}I(\\omega)</span>. Multiplying by the number of available absorbers gives</p><span class=\"fl-display\">R_{n\\to m}=N_n B_{nm}I(\\omega).</span><p>The rate vanishes if either the lower state or the resonant radiation is absent.</p>",
  "other": {
   "A": "<p>This describes spontaneous downward transitions from the populated upper level.</p>",
   "C": "<p>Increasing resonant intensity increases the absorption rate at fixed population. An inverse dependence would diverge in darkness.</p>",
   "D": "<p><span class=\"fl-inline\">A_{mn}</span> is a rate per excited atom for spontaneous emission. It contains no information about incident intensity or the number of absorbers.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 26,
  "why": "<p>For a fixed upper population <span class=\"fl-inline\">N_m</span> the two emission rates are</p><span class=\"fl-display\">R_{\\rm sp}=N_m A_{mn},\\qquad R_{\\rm st}=N_m B_{mn}I.</span><p>Setting the resonant intensity <span class=\"fl-inline\">I</span> to zero leaves the spontaneous term.</p>",
  "other": {
   "B": "<p>For independent emitters the spontaneous rate per excited atom is <span class=\"fl-inline\">A_{mn}</span>. The total consequently increases with the number of emitters.</p>",
   "C": "<p>Both emission mechanisms lower the atomic energy. Absorption raises it.</p>",
   "D": "<p>The emitted photon carries the level difference, <span class=\"fl-inline\">E_m-E_n=\\hbar\\omega</span>, whether the process is spontaneous or stimulated.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 27,
  "why": "<p>Both spontaneous and stimulated emission remove atoms from the upper level. Their probabilities per unit time add. For an upper population <span class=\"fl-inline\">N_m</span>,</p><span class=\"fl-display\">R_\\downarrow=N_m(A_{mn}+B_{mn}I).</span><p>Divide by <span class=\"fl-inline\">N_m</span> for the rate per excited atom.</p>",
  "other": {
   "A": "<p>This would predict a negative decay rate at sufficiently large intensity, even though resonant illumination stimulates emission.</p>",
   "C": "<p>The induced rate grows linearly with <span class=\"fl-inline\">I</span>. The spontaneous contribution stays finite in darkness.</p>",
   "D": "<p>Multiplying coefficients misses the independent spontaneous channel and the dependence on intensity.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 27,
  "why": "<p>Divide the thermal weights for the two individual states. With an upper energy greater by <span class=\"fl-inline\">\\hbar\\omega&gt;0</span>, the ratio is</p><span class=\"fl-display\">\\frac{N_m}{N_n}=e^{-(E_m-E_n)/(kT)}=e^{-\\hbar\\omega/(kT)}.</span><p>It approaches one from below on heating.</p>",
  "other": {
   "A": "<p>Reversing the sign gives the lower-to-upper population ratio.</p>",
   "C": "<p>Even the small-gap expansion starts with <span class=\"fl-inline\">1-\\hbar\\omega/(kT)</span>, since the excited state is suppressed.</p>",
   "D": "<p>A ratio above one for this nondegenerate pair would be a population inversion.</p>"
  }
 },
 "MCQ-43": {
  "answer": "C",
  "page": 28,
  "why": "<p>Put <span class=\"fl-inline\">x=\\hbar\\omega/(kT)</span>. Inserting <span class=\"fl-inline\">N_n/N_m=e^x</span> in the equilibrium rate balance gives</p><span class=\"fl-display\">I=\\frac{A_{mn}}{B_{nm}e^x-B_{mn}}.</span><p>For the denominator to be proportional to <span class=\"fl-inline\">e^x-1</span> at all temperatures, its two coefficients must have equal magnitudes and both physical <span class=\"fl-inline\">B</span> values are positive.</p>",
  "other": {
   "A": "<p>Without absorption the radiation cannot drive upward transitions to balance the downward ones.</p>",
   "B": "<p>A negative stimulated rate is unphysical here and would give an exponential plus one in the denominator.</p>",
   "D": "<p>Removing spontaneous decay eliminates the temperature-independent emission term that supplies the numerator.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 28,
  "why": "<p>In the nondegenerate case, equating upward and downward rates yields <span class=\"fl-inline\">I=(A_{mn}/B_{mn})/(e^{\\hbar\\omega/(kT)}-1)</span>. Comparing the numerator with the lecture’s Planck intensity gives</p><span class=\"fl-display\">\\frac{A_{mn}}{B_{mn}}=\\frac{\\hbar\\omega^3}{\\pi^2c^2}.</span><p>The temperature affects the populations and intensity, leaving this coefficient ratio fixed for a given transition.</p>",
  "other": {
   "B": "<p>This has units of action and depends on the bath temperature.</p>",
   "C": "<p>The numerator combines a quadratic count of modes and one power of frequency from the quantum energy.</p>",
   "D": "<p>This dimensionless quantity is the relative thermal weight of two nondegenerate levels.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 29,
  "why": "<p>Remove the stimulated downward term from the equilibrium equation. Absorption must then balance spontaneous emission alone, giving</p><span class=\"fl-display\">I=\\frac{A_{mn}}{B_{nm}}e^{-\\hbar\\omega/(kT)}.</span><p>This reproduces an exponential tail but misses the full Planck denominator at lower frequencies.</p>",
  "other": {
   "A": "<p>Spontaneous emission is independent of the incident field and remains in the reduced model.</p>",
   "B": "<p>The energy gap <span class=\"fl-inline\">\\hbar\\omega</span> is a property of the atomic levels and still selects the resonant frequency.</p>",
   "D": "<p>The speed of light still enters the electromagnetic mode count. The missing term concerns a transition rate.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 29,
  "why": "<p>With total populations <span class=\"fl-inline\">N_m,N_n</span> and degeneracies <span class=\"fl-inline\">g_m,g_n</span>, gain requires more occupation per upper substate,</p><span class=\"fl-display\">\\frac{N_m}{g_m}&gt;\\frac{N_n}{g_n}.</span><p>Positive-temperature equilibrium gives the reverse inequality. A pump can build the necessary imbalance, especially if the upper state is long lived.</p>",
  "other": {
   "A": "<p>In ordinary positive-temperature equilibrium each upper substate has a smaller Boltzmann weight.</p>",
   "B": "<p>Two empty levels have equal zero populations and provide no stimulated gain.</p>",
   "D": "<p>A reversal of propagation direction can result from reflection and implies nothing about the atomic populations.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 30,
  "why": "<p>If pumping supplies atoms to an upper state at rate <span class=\"fl-inline\">P</span> and its lifetime is <span class=\"fl-inline\">\\tau</span>, neglecting stimulated depletion gives</p><span class=\"fl-display\">\\frac{dN_m}{dt}=P-\\frac{N_m}{\\tau}.</span><p>The steady value <span class=\"fl-inline\">P\\tau</span> grows with the lifetime until other losses or depletion matter.</p>",
  "other": {
   "B": "<p>A useful upper state still couples to the laser transition. A small spontaneous decay rate allows time for storage.</p>",
   "C": "<p>For exponential decay the lifetime is the reciprocal of the total loss rate per atom, <span class=\"fl-inline\">\\tau=1/\\Gamma</span>. Changing the energy zero leaves the lifetime unchanged.</p>",
   "D": "<p>Inversion changes the balance between positive absorption and stimulated emission rates. Individual transition probabilities remain nonnegative.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 31,
  "why": "<p>For equal degeneracies the two induced coefficients coincide. At weak intensity <span class=\"fl-inline\">I</span> the excess rate of photons added to the incident mode by induced processes is</p><span class=\"fl-display\">BI(N_m-N_n).</span><p>Positive material gain therefore requires <span class=\"fl-inline\">N_m&gt;N_n</span>. An operating cavity must also overcome optical losses.</p>",
  "other": {
   "A": "<p>An empty upper level contributes no stimulated emission. The lower population can still absorb.</p>",
   "B": "<p>A positive thermal temperature puts more atoms in the lower level for this pair.</p>",
   "C": "<p>Physical intensity and photon energy are positive. The sign of the net stimulated response comes from the population difference.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 31,
  "why": "<p>In a two-state system at equilibrium <span class=\"fl-inline\">p_1 k_{12}=p_2 k_{21}</span>. Multiplying both rate coefficients by five leaves this equality and the populations unchanged but makes relaxation five times faster. An independent lifetime or coupling sets the time scale.</p>",
  "other": {
   "A": "<p>The two populations fix a ratio of rates. A common multiplier remains undetermined.</p>",
   "B": "<p>Different microscopic couplings can produce the same equilibrium populations with different lifetimes.</p>",
   "D": "<p>Several paths and catalysts can respect the same equilibrium balance.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 32,
  "why": "<p>At high temperature each of the accessible substates approaches equal thermal weight. Hence <span class=\"fl-inline\">N_m/N_n\\to g_m/g_n</span>. Matching the leading induced rates in this limit requires</p><span class=\"fl-display\">g_n B_{nm}=g_m B_{mn}.</span><p>Equal degeneracies recover the simpler equality of coefficients.</p>",
  "other": {
   "A": "<p>Multiplicity changes state counts. The photon energy still equals the energy difference for the transition.</p>",
   "B": "<p>An upper level can decay spontaneously even when it has several substates.</p>",
   "C": "<p>Even at high temperature, equality of weight per substate generally gives unequal total level populations.</p>"
  }
 },
 "FRQ-01": {
  "page": 33,
  "why": "<p><b>(a)</b> Compare vapor number density <span class=\"fl-inline\">n</span> with the liquid number density <span class=\"fl-inline\">1/V_a</span>. A vapor molecule costs an extra energy <span class=\"fl-inline\">W</span>, so the simplified Boltzmann model gives</p><span class=\"fl-display\">\\frac{n}{1/V_a}=e^{-W/(kT)},\\qquad n=\\frac{e^{-W/(kT)}}{V_a}.</span><p><b>(b)</b> Use <span class=\"fl-inline\">k</span> in electronvolts per kelvin in the exponent. At <span class=\"fl-inline\">420\\,\\mathrm K</span> the barrier is <span class=\"fl-inline\">12.433</span> thermal units, so</p><span class=\"fl-display\">n\\simeq\\frac{3.983\\times10^{-6}}{3.00\\times10^{-29}\\,\\mathrm{m^3}}</span><span class=\"fl-display\">\\simeq1.33\\times10^{23}\\,\\mathrm{m^{-3}}.</span><p><b>(c)</b> For pressure use <span class=\"fl-inline\">k</span> in joules per kelvin. The ideal-gas law with the unrounded density yields</p><span class=\"fl-display\">p=nkT\\simeq7.70\\times10^2\\,\\mathrm{Pa}.</span><p>This is about <span class=\"fl-inline\">0.00760</span> atmosphere. A joule per cubic meter is one pascal.</p><p><b>(d)</b> The prefactor omits internal states and detailed translational state counting. The liquid molecular volume and escape energy can vary with temperature. Interactions can also make the vapor nonideal, particularly near the critical point. Surface curvature and contamination introduce further uncertainties.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Builds the correct density ratio from the Boltzmann factor.</li><li><b>Part (b), 3 points:</b> Evaluates exponent and density with units.</li><li><b>Part (c), 3 points:</b> Uses the ideal-gas relation consistently.</li><li><b>Part (d), 3 points:</b> Names three specific assumptions rather than merely saying the model is rough.</li></ul><p><b>Acceptable alternatives.</b> Using joules throughout is equivalent. Any three physically relevant approximation limits earn full credit.</p><p><b>Common errors.</b> Reversing the exponent, multiplying by rather than dividing by molecular volume, or using electron-volts with the SI value of <i>k</i> without conversion.</p><p><b>Further check.</b> Increasing <span class=\"fl-inline\">W</span> by one thermal unit at fixed <span class=\"fl-inline\">V_a,T</span> reduces both density and pressure by <span class=\"fl-inline\">e^{-1}</span>. This would lower the predicted pressure to about <span class=\"fl-inline\">283\\,\\mathrm{Pa}</span>.</p>"
 },
 "FRQ-02": {
  "page": 33,
  "why": "<p><b>(a)</b> Only molecules that stick count toward condensation. Reflection and capture are complementary, so the captured flux is</p><span class=\"fl-display\">\\Phi_c=nv(1-R).</span><p>The factor <span class=\"fl-inline\">nv</span> has units of molecules per area per time.</p><p><b>(b)</b> At equilibrium the mean liquid population is stationary, requiring</p><span class=\"fl-display\">\\Phi_e=\\Phi_c=nv(1-R).</span><p>Thus observed vapor density and sticking probability can calibrate the gross emission without modeling every escape attempt.</p><p><b>(c)</b> An ideal pump makes the returning density near the surface negligible. The net outward flux then approaches the original <span class=\"fl-inline\">\\Phi_e</span> if surface temperature and composition are maintained and the gas can be removed rapidly enough. Use the original equilibrium density in the calibration.</p><p><b>(d)</b> Each departure requires binding energy and each capture releases it. At equilibrium these opposing energy transfers balance on average while the individual events continue. A pump breaks the balance, and a heater may be needed to replace the lost energy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Defines captured incident flux.</li><li><b>Part (b), 3 points:</b> Applies detailed balance to the gross outgoing rate.</li><li><b>Part (c), 3 points:</b> Explains boundary-condition change and at least one caveat.</li><li><b>Part (d), 3 points:</b> Distinguishes net balance from continuing microscopic energy exchange.</li></ul><p><b>Acceptable alternatives.</b> Including an order-one directional factor consistently in both fluxes is acceptable. A mass flux may be obtained by multiplying number flux by molecular mass.</p><p><b>Common errors.</b> Calling the gross evaporation rate zero, using <i>R</i> instead of <i>1-R</i> for capture, or ignoring temperature change under pumping.</p><p><b>Further check.</b> If <span class=\"fl-inline\">R=0.20</span> and the original incident flux is <span class=\"fl-inline\">10^{21}\\,\\mathrm{m^{-2}s^{-1}}</span>, the gross escape flux is <span class=\"fl-inline\">8.0\\times10^{20}\\,\\mathrm{m^{-2}s^{-1}}</span>. The net flux is zero before pumping and approaches that value during ideal pumping.</p>"
 },
 "FRQ-03": {
  "page": 34,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">n_i=C e^{-W/(kT_i)}</span>. Dividing the hotter density by the colder one cancels <span class=\"fl-inline\">C</span> and subtracts the two exponents.</p><span class=\"fl-display\">\\frac{n_2}{n_1}=\\exp\\!\\left[\\frac Wk\\left(\\frac1{T_1}-\\frac1{T_2}\\right)\\right].</span><p><b>(b)</b> Here <span class=\"fl-inline\">W/k\\simeq6963\\,\\mathrm K</span> and the inverse-temperature difference is <span class=\"fl-inline\">1/4500\\,\\mathrm{K^{-1}}</span>. Their product is about <span class=\"fl-inline\">1.547</span>, giving</p><span class=\"fl-display\">\\frac{n_2}{n_1}\\simeq e^{1.547}\\simeq4.70.</span><p>The hotter vapor has the higher density.</p><p><b>(c)</b> With density expressed in fixed reference units, the intercept is set by <span class=\"fl-inline\">C</span>. The slope in the inverse-temperature plot is</p><span class=\"fl-display\">\\frac{d\\ln n}{d(1/T)}=-\\frac Wk\\simeq-6.96\\times10^3\\,\\mathrm K.</span><p><b>(d)</b> Curvature would call the single fixed-barrier, constant-prefactor model into question. The effective barrier, internal populations or vapor nonideality might vary across the temperature range. A fit over a short range would then give a local slope.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Derives the ratio before substitution.</li><li><b>Part (b), 3 points:</b> Computes a physically directed numerical ratio.</li><li><b>Part (c), 3 points:</b> Finds and units the inverse-temperature slope.</li><li><b>Part (d), 3 points:</b> Interprets curvature through model assumptions.</li></ul><p><b>Acceptable alternatives.</b> For ideal vapor, a pressure comparison is acceptable if the additional factor is included explicitly: <i>p<sub>2</sub>/p<sub>1</sub>=(n<sub>2</sub>/n<sub>1</sub>)(T<sub>2</sub>/T<sub>1</sub>)</i>. Students must state which prefactor they assume.</p><p><b>Common errors.</b> Using <i>1/T<sub>2</sub>-1/T<sub>1</sub></i> and predicting lower density at higher temperature, or treating curvature as random by definition.</p><p><b>Further check.</b> For an ideal vapor the pressure ratio has an extra factor of temperature. Here <span class=\"fl-inline\">p_2/p_1=(n_2/n_1)(500/450)\\simeq5.22</span>. Dividing by <span class=\"fl-inline\">T</span> before fitting pressure data recovers the density slope.</p>"
 },
 "FRQ-04": {
  "page": 35,
  "why": "<p><b>(a)</b> Hold the liquid’s surface temperature fixed at the value used in the vapor-density calibration. Evaporation removes latent energy, so a thermometer deep in the liquid may overestimate the actual surface temperature.</p><p><b>(b)</b> Restricted pumping conductance can leave a vapor cloud near the interface. Returning molecules then reduce the net flux. Raise the pumping speed at fixed surface temperature and test for a plateau in the measured mass loss per unit area.</p><p><b>(c)</b> Calibrate the equilibrium incident flux <span class=\"fl-inline\">J_{\\rm in}</span> and measure the fraction of incoming particles captured instead of reflected. Alternatively, when return is negligible, divide the steady loss rate by the molecular mass <span class=\"fl-inline\">m</span> and surface area <span class=\"fl-inline\">A</span> to obtain the outgoing molecular flux. The sticking estimate is</p><span class=\"fl-display\">1-R\\simeq\\frac{|\\dot M|}{mA J_{\\rm in}}.</span><p>Use the same angular and speed conventions in the calibration and the measurement.</p><p><b>(d)</b> Calibrate temperature and pressure sensors. Verify the exposed area and surface cleanliness. Measure empty-chamber outgassing. Repeat at several pump speeds and surface temperatures, checking that composition and steady conditions persist. Correct for any known temperature dependence of the prefactor before fitting a barrier.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Identifies surface temperature and its role.</li><li><b>Part (b), 3 points:</b> Describes a return or conductance limitation.</li><li><b>Part (c), 3 points:</b> Gives a measurable comparison tied to sticking probability.</li><li><b>Part (d), 3 points:</b> Names four relevant experimental controls.</li></ul><p><b>Acceptable alternatives.</b> Molecular-beam reflection measurements or mass-loss methods are acceptable if they isolate surface capture and state their geometric factors.</p><p><b>Common errors.</b> Ignoring latent cooling, assuming chamber pressure equals surface equilibrium pressure during strong pumping, or estimating a barrier from one temperature point.</p><p><b>Further check.</b> A fitted sticking probability above one is a calibration warning. For example, using half the true exposed area doubles the inferred probability. Check area, background mass loss and the incident-flux convention.</p>"
 },
 "FRQ-05": {
  "page": 35,
  "why": "<p><b>(a)</b> For a common emitting area and constant prefactor, the ratio of currents is the ratio of the two thermal escape factors,</p><span class=\"fl-display\">\\frac{j_2}{j_1}=\\exp\\!\\left[\\frac{\\Phi}{k}\\left(\\frac1{T_1}-\\frac1{T_2}\\right)\\right].</span><p><b>(b)</b> In electronvolt units <span class=\"fl-inline\">\\Phi/k\\simeq25{,}530\\,\\mathrm K</span>. Multiplying by the difference of inverse temperatures gives <span class=\"fl-inline\">1.7729</span>, so the higher temperature increases the exponential contribution by</p><span class=\"fl-display\">e^{1.7729}\\simeq5.89.</span><p><b>(c)</b> The Richardson model adds a factor <span class=\"fl-inline\">(1800/1600)^2\\simeq1.266</span>. Multiplying before rounding gives</p><span class=\"fl-display\">\\left(\\frac{j_2}{j_1}\\right)_{\\rm full}\\simeq1.265625(5.88798)\\simeq7.45.</span><p><b>(d)</b> At a weak collecting field, space charge and electrons returning to the surface can limit the current. Scan collector voltage at each temperature and look for a plateau. Compare the plateau currents before strong fields appreciably lower the work function.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Writes the correct temperature ratio.</li><li><b>Part (b), 3 points:</b> Evaluates the exponential factor.</li><li><b>Part (c), 3 points:</b> Adds the squared-temperature factor consistently.</li><li><b>Part (d), 3 points:</b> Explains collection, space charge, and the meaning of a plateau.</li></ul><p><b>Acceptable alternatives.</b> A purely lecture-style answer may stop at the exponential in part (b); part (c) specifically requests the modern prefactor extension.</p><p><b>Common errors.</b> Multiplying the work function by electron charge after already using electron-volts, reversing the ratio, or assuming every current is surface limited.</p><p><b>Further check.</b> If the emitting area also grows by ten percent on heating, the total current ratio becomes <span class=\"fl-inline\">1.10(7.45)\\simeq8.20</span> even though the current-density ratio stays at 7.45.</p>"
 },
 "FRQ-06": {
  "page": 36,
  "why": "<p><b>(a)</b> Divide <span class=\"fl-inline\">j</span> by the known <span class=\"fl-inline\">T^2</span> dependence. Choose a fixed reference <span class=\"fl-inline\">A_*</span> in the same units as <span class=\"fl-inline\">A_{\\rm R}</span> and plot</p><span class=\"fl-display\">Y=\\ln\\frac{j}{A_*T^2}\\quad\\text{against}\\quad X=\\frac1T.</span><p><b>(b)</b> Taking the logarithm gives the straight line</p><span class=\"fl-display\">Y=\\ln\\frac{A_{\\rm R}}{A_*}-\\frac{\\Phi}{k}X.</span><p>For fitted slope <span class=\"fl-inline\">s</span> the work function is <span class=\"fl-inline\">\\Phi=-ks</span>. A slope in kelvin multiplied by <span class=\"fl-inline\">k</span> in <span class=\"fl-inline\">\\mathrm{eV/K}</span> gives electronvolts.</p><p><b>(c)</b> The modified escape factor separates as</p><span class=\"fl-display\">e^{-W(T)/(kT)}=e^{-\\alpha}e^{-W_0/(kT)}.</span><p>The new slope is <span class=\"fl-inline\">-W_0/k</span> and the intercept shifts by <span class=\"fl-inline\">-\\alpha</span>. A fit alone cannot separate this shift from a change of the constant prefactor.</p><p><b>(d)</b> Changing surface coverage can change the local barrier. Space charge can limit current before saturation. A nonuniform cathode temperature can mix emissions from several regions with different exponential factors. Field-induced barrier lowering and thermometry errors are further possible sources of curvature.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Defines a correct linear plot.</li><li><b>Part (b), 3 points:</b> Derives the work-function slope relation.</li><li><b>Part (c), 3 points:</b> Separates the linear temperature barrier term exactly.</li><li><b>Part (d), 3 points:</b> Names three plausible physical or instrumental causes.</li></ul><p><b>Acceptable alternatives.</b> A base-10 logarithm is acceptable if the factor of <i>ln 10</i> is included in the slope relation.</p><p><b>Common errors.</b> Plotting <i>ln j</i> without addressing the <i>T<sup>2</sup></i> term, using Celsius, or interpreting every intercept as a universal constant.</p><p><b>Further check.</b> A measured slope of <span class=\"fl-inline\">-25{,}530\\,\\mathrm K</span> gives <span class=\"fl-inline\">\\Phi\\simeq2.20\\,\\mathrm{eV}</span>. Multiplying every measured current by two changes only the intercept by <span class=\"fl-inline\">\\ln2</span>.</p>"
 },
 "FRQ-07": {
  "page": 37,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">N</span> denote the conserved nuclei per volume, <span class=\"fl-inline\">n_a</span> neutral atoms, <span class=\"fl-inline\">n_i</span> singly charged ions and <span class=\"fl-inline\">n_e</span> free electrons per volume. With no external source of charge,</p><span class=\"fl-display\">n_a+n_i=N,\\qquad n_e=n_i.</span><p><b>(b)</b> For ionization cost <span class=\"fl-inline\">W</span> the lecture’s simplified balance is</p><span class=\"fl-display\">\\frac{n_en_i}{n_a}=\\frac1{V_a}e^{-W/(kT)}\\equiv K(T).</span><p>The full state-counting factor also depends on the free-electron thermal wavelength and internal partition functions.</p><p><b>(c)</b> Define <span class=\"fl-inline\">f=n_i/N</span>. Substitution of <span class=\"fl-inline\">n_i=n_e=fN</span> and <span class=\"fl-inline\">n_a=(1-f)N</span> yields</p><span class=\"fl-display\">\\frac{(fN)^2}{(1-f)N}=K(T),</span><span class=\"fl-display\">\\frac{f^2}{1-f}=\\frac{K(T)}{N}.</span><p><b>(d)</b> For <span class=\"fl-inline\">0&lt;f&lt;1</span> the numerator on the left increases with <span class=\"fl-inline\">f</span> while its denominator decreases. At fixed temperature lowering <span class=\"fl-inline\">N</span> increases the right side, so <span class=\"fl-inline\">f</span> must increase. Dilution reduces the frequency of recombination encounters and makes separated charges more numerous relative to the bound atoms.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> States both independent constraints.</li><li><b>Part (b), 3 points:</b> Writes the product-over-neutral equilibrium law.</li><li><b>Part (c), 3 points:</b> Substitutes fractions and simplifies correctly.</li><li><b>Part (d), 3 points:</b> Gives both algebraic and kinetic explanations of the density effect.</li></ul><p><b>Acceptable alternatives.</b> Use of activities or a full Saha prefactor is acceptable if it reduces to the same concentration structure and assumptions are stated.</p><p><b>Common errors.</b> Forgetting neutrality, placing <i>N</i> in the denominator incorrectly, or saying expansion directly pays the ionization energy.</p><p><b>Further check.</b> If the gas is weakly ionized, <span class=\"fl-inline\">f\\simeq\\sqrt{K/N}</span> and <span class=\"fl-inline\">n_e\\simeq\\sqrt{KN}</span>. Reducing <span class=\"fl-inline\">N</span> fourfold then doubles the fraction while halving the free-electron density.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> Divide the density relation by <span class=\"fl-inline\">N</span> and put <span class=\"fl-inline\">r=K/N=0.0400</span>. The ionized fraction obeys</p><span class=\"fl-display\">f^2=r(1-f),\\qquad f^2+rf-r=0.</span><p><b>(b)</b> The negative root gives a negative population. The physical root is</p><span class=\"fl-display\">f=\\frac{\\sqrt{r^2+4r}-r}{2}\\simeq0.181.</span><p>Thus about 18 percent of the nuclei are initially ionized.</p><p><b>(c)</b> At the same temperature <span class=\"fl-inline\">K</span> is unchanged. Dividing <span class=\"fl-inline\">N</span> by 100 raises <span class=\"fl-inline\">r</span> to <span class=\"fl-inline\">4.00</span>. The new equation and physical solution are</p><span class=\"fl-display\">f'^2+4f'-4=0,</span><span class=\"fl-display\">f'=-2+2\\sqrt2\\simeq0.828.</span><p><b>(d)</b> The weak-ionization approximation replaces <span class=\"fl-inline\">1-f</span> by one, giving <span class=\"fl-inline\">f\\simeq\\sqrt r</span>. Initially it predicts <span class=\"fl-inline\">0.200</span>, about 10.5 percent high. After dilution it predicts two, outside the physical interval from zero to one.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Forms the correct dimensionless quadratic.</li><li><b>Part (b), 3 points:</b> Finds and selects the physical root.</li><li><b>Part (c), 3 points:</b> Updates density and solves again.</li><li><b>Part (d), 3 points:</b> Tests the approximation quantitatively in both regimes.</li></ul><p><b>Acceptable alternatives.</b> Numerical solution without explicitly expanding the quadratic is acceptable if the physical root and checks are shown.</p><p><b>Common errors.</b> Keeping the negative root, failing to enforce <i>0≤ f≤1</i>, or using the weak approximation when it predicts more than complete ionization.</p><p><b>Further check.</b> For <span class=\"fl-inline\">r\\gg1</span> the quadratic formula subtracts nearly equal numbers. Rationalizing gives <span class=\"fl-inline\">f=2/(1+\\sqrt{1+4/r})</span>, which also shows directly that the fraction approaches one from below.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> In equilibrium forward and reverse events occur at the same mean rate. Dividing <span class=\"fl-inline\">\\beta n_a=\\alpha n_en_i</span> by <span class=\"fl-inline\">\\alpha n_a</span> gives</p><span class=\"fl-display\">\\frac{n_en_i}{n_a}=\\frac{\\beta}{\\alpha}.</span><p>The units agree because <span class=\"fl-inline\">\\beta</span> is a rate and <span class=\"fl-inline\">\\alpha</span> is a volume per time.</p><p><b>(b)</b> If the matter and radiation share thermal equilibrium and these channels are microscopic reverses, detailed balance requires <span class=\"fl-inline\">\\beta(T)/\\alpha(T)=K(T)</span>. The Saha function includes the Boltzmann cost of ionization and a temperature-dependent count of free and bound states.</p><p><b>(c)</b> At a given total nuclei density <span class=\"fl-inline\">N</span> let <span class=\"fl-inline\">u=n_i=n_e</span>. Since <span class=\"fl-inline\">n_a=N-u</span> the rate equation is</p><span class=\"fl-display\">\\dot u=\\beta(N-u)-\\alpha u^2.</span><p>For <span class=\"fl-inline\">u=u_*+\\delta u</span> near equilibrium the linear term is <span class=\"fl-inline\">-(\\beta+2\\alpha u_*)\\delta u</span>. Dilution lowers the equilibrium ion density <span class=\"fl-inline\">u_*</span>, reducing this relaxation rate even as the ionized fraction increases.</p><p><b>(d)</b> If cooling is faster than the population response, the charge fractions retain a memory of the earlier, hotter state. Evolve the rate equation with changing coefficients. The instantaneous Saha value is then only a comparison state.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Equates rates and isolates the concentration ratio.</li><li><b>Part (b), 3 points:</b> Connects coefficient ratio to thermal equilibrium.</li><li><b>Part (c), 3 points:</b> Distinguishes fraction shift from relaxation speed.</li><li><b>Part (d), 3 points:</b> Explains nonequilibrium freeze-in through competing time scales.</li></ul><p><b>Acceptable alternatives.</b> A characteristic-time estimate based on the Jacobian of the rate equation is acceptable but not required.</p><p><b>Common errors.</b> Equating rate coefficients instead of rates, omitting the density product, or assuming an equilibrium formula applies instantaneously during rapid cooling.</p><p><b>Further check.</b> The equilibrium quadratic gives <span class=\"fl-inline\">\\beta+2\\alpha u_*=\\sqrt{\\beta^2+4\\alpha\\beta N}</span>. In the dilute limit the relaxation time approaches <span class=\"fl-inline\">1/\\beta</span> when the imposed ionization rate per neutral remains fixed.</p>"
 },
 "FRQ-10": {
  "page": 39,
  "why": "<p><b>(a)</b> With no net production at equilibrium, <span class=\"fl-inline\">r_f=r_r</span>. Rearrange the rate equation to get the dissociation ratio,</p><span class=\"fl-display\">k_fn_A n_B=k_rn_{AB},</span><span class=\"fl-display\">\\frac{n_A n_B}{n_{AB}}=\\frac{k_r}{k_f}.</span><p><b>(b)</b> The quotient <span class=\"fl-inline\">k_r/k_f</span> has density units in this convention. It is constrained by endpoint free energies and state counting at the chosen temperature. Together with the conserved amounts it fixes the equilibrium composition. Its value leaves the overall time scale open.</p><p><b>(c)</b> If <span class=\"fl-inline\">C</span> is required for both directions, the balance becomes</p><span class=\"fl-display\">k'_f n_A n_B n_C=k'_r n_{AB} n_C.</span><p>For <span class=\"fl-inline\">n_C&gt;0</span> the common factor cancels. The concentration quotient is <span class=\"fl-inline\">k'_r/k'_f</span> even though each rate can vary with <span class=\"fl-inline\">n_C</span>.</p><p><b>(d)</b> At the same thermal equilibrium, two reversible pathways connecting the same species must give compatible ratios. A third body can help remove binding energy or transfer it back and change the speed of equilibration while preserving the endpoint constraint.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Equates the elementary rates correctly.</li><li><b>Part (b), 3 points:</b> Separates the rate ratio from absolute speed.</li><li><b>Part (c), 3 points:</b> Writes and cancels the helper consistently.</li><li><b>Part (d), 3 points:</b> Connects route independence to thermodynamic equilibrium.</li></ul><p><b>Acceptable alternatives.</b> Activities may replace densities in a nonideal derivation. A chemical-potential derivation is fully acceptable.</p><p><b>Common errors.</b> Reversing the rate-constant ratio, cancelling a species present in only one direction, or claiming the mechanism never affects approach time.</p><p><b>Further check.</b> Double <span class=\"fl-inline\">n_C</span> at fixed reacting densities in this elementary model. Both gross rates double. If <span class=\"fl-inline\">C</span> is absent the channel is closed and its zero rates alone impose no composition constraint.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Subtract the reactant energy from the product energy. The negative difference means that the products lie lower,</p><span class=\"fl-display\">\\Delta E=E_P-E_R=(-0.30-0.20)\\,\\mathrm{eV}</span><span class=\"fl-display\">=-0.50\\,\\mathrm{eV}.</span><p><b>(b)</b> Each activation energy is an uphill distance from its own starting level to the same peak.</p><span class=\"fl-display\">E_{a,f}=(1.10-0.20)\\,\\mathrm{eV}=0.90\\,\\mathrm{eV},</span><span class=\"fl-display\">E_{a,r}=[1.10-(-0.30)]\\,\\mathrm{eV}=1.40\\,\\mathrm{eV}.</span><p><b>(c)</b> With a peak at <span class=\"fl-inline\">0.60\\,\\mathrm{eV}</span>, subtract the same two starting energies.</p><span class=\"fl-display\">E'_{a,f}=(0.60-0.20)\\,\\mathrm{eV}=0.40\\,\\mathrm{eV},</span><span class=\"fl-display\">E'_{a,r}=[0.60-(-0.30)]\\,\\mathrm{eV}=0.90\\,\\mathrm{eV}.</span><p>Both barriers fall by <span class=\"fl-inline\">0.50\\,\\mathrm{eV}</span>.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-42-11.svg\" width=\"720\" height=\"492\" alt=\"The two paths start at 0.20 eV and end at −0.30 eV. Their peaks are at 1.10 eV without a catalyst and 0.60 eV with one.\"></button><figcaption>Read from either end toward the peak to find the corresponding barrier. The heights are to scale. The shapes between the marked states are schematic.</figcaption></figure><p><b>(d)</b> The catalyst opens a faster route in both directions. The endpoint energies remain fixed. For an ideal catalyst that leaves the endpoint free energies unchanged, the equilibrium constant is unchanged. The energy diagram alone cannot give an exact composition without state counts or entropy information.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Computes and signs the endpoint difference.</li><li><b>Part (b), 3 points:</b> Finds both uncatalyzed barriers from the same peak.</li><li><b>Part (c), 3 points:</b> Finds both catalyzed barriers.</li><li><b>Part (d), 3 points:</b> Separates kinetic changes from equilibrium endpoint invariance.</li></ul><p><b>Acceptable alternatives.</b> A free-energy diagram treatment is preferable for real equilibria and is acceptable if all quantities are relabeled consistently.</p><p><b>Common errors.</b> Measuring reverse barrier from the reactant level, saying the catalyst changes only the forward barrier, or identifying activation energy with endpoint difference.</p><p><b>Further check.</b> Subtract the reverse barrier from the forward barrier on either path. Both <span class=\"fl-inline\">0.90-1.40</span> and <span class=\"fl-inline\">0.40-0.90</span> give <span class=\"fl-inline\">-0.50</span> in electronvolts, reproducing the endpoint difference.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> Label the rate coefficient by temperature and use <span class=\"fl-inline\">k</span> for Boltzmann’s constant. Divide the Arrhenius expressions at the two temperatures to cancel the prefactor,</p><span class=\"fl-display\">\\frac{k_{650}}{k_{600}}=\\exp\\!\\left[\\frac{E_a}{k}\\left(\\frac1{600}-\\frac1{650}\\right)\\right],</span><p>with the numerical temperatures in kelvin.</p><p><b>(b)</b> The difference of the inverse temperatures is <span class=\"fl-inline\">1/7800</span> in inverse kelvin. Multiplying it by <span class=\"fl-inline\">E_a/k\\simeq8703\\,\\mathrm K</span> gives a positive exponent of <span class=\"fl-inline\">1.116</span>, so the rate increases by a factor of about <span class=\"fl-inline\">3.05</span>.</p><p><b>(c)</b> Taking the logarithm in fixed units leaves the coefficient of <span class=\"fl-inline\">1/T</span> as the slope,</p><span class=\"fl-display\">s=-\\frac{E_a}{k}\\simeq-8.70\\times10^3\\,\\mathrm K.</span><p><b>(d)</b> For two parallel routes the observed rate coefficient is <span class=\"fl-inline\">k_1+k_2</span>. The local logarithmic slope is a weighted average of the separate slopes with weights <span class=\"fl-inline\">k_1/(k_1+k_2)</span> and <span class=\"fl-inline\">k_2/(k_1+k_2)</span>. Different barriers change these weights as the temperature changes, curving the graph.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Forms the correct ratio.</li><li><b>Part (b), 3 points:</b> Evaluates it with physically sensible direction.</li><li><b>Part (c), 3 points:</b> Computes and units the slope.</li><li><b>Part (d), 3 points:</b> Explains competing-pathway curvature.</li></ul><p><b>Acceptable alternatives.</b> A two-point slope calculation is acceptable. Base-10 plots require the logarithm conversion.</p><p><b>Common errors.</b> Reversing the temperature subtraction, treating the exponent as carrying energy units, or assuming curvature proves measurement failure.</p><p><b>Further check.</b> When both pathways contribute equally and their prefactors are constant, the apparent activation energy is the arithmetic mean of their barriers.</p>"
 },
 "FRQ-13": {
  "page": 41,
  "why": "<p><b>(a)</b> In the center-of-mass frame a lone final product must be at rest. Forming a stable bound molecule releases the binding energy <span class=\"fl-inline\">W</span> as well as the initial relative kinetic energy. With no place to transfer <span class=\"fl-inline\">W+K_{\\rm rel}</span>, the pair may form an excited complex and separate again. A third body, a wall or radiation can accept energy and momentum.</p><p><b>(b)</b> In the dilute third-body model the two elementary rates are</p><span class=\"fl-display\">r_f=k_f n_A n_B n_C,\\qquad r_r=k_r n_{AB}n_C.</span><p>At equilibrium and positive <span class=\"fl-inline\">n_C</span> their equality yields <span class=\"fl-inline\">n_A n_B/n_{AB}=k_r/k_f</span>. The helper density still multiplies the rates of individual events.</p><p><b>(c)</b> A surface can bind and orient the reactants so that the highest barrier along the new path is smaller. Vibrations of the wall can also accept excess energy and recoil, stabilizing the product.</p><p><b>(d)</b> Increasing the active wall area or <span class=\"fl-inline\">n_C</span> generally speeds equilibration while the respective path limits the rate. The equilibrium ratio is unchanged for an ideal catalyst with no change of activities. Selective removal or substantial storage on the surface would change the material balance.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Uses both conservation laws to motivate a helper channel.</li><li><b>Part (b), 3 points:</b> Writes paired rates and distinguishes cancellation from speed.</li><li><b>Part (c), 3 points:</b> Explains an alternative lower-barrier route.</li><li><b>Part (d), 3 points:</b> Separates time-scale effects from equilibrium and gives the open-system caveat.</li></ul><p><b>Acceptable alternatives.</b> Photon emission may replace the third body in part (a). A surface microkinetic rate scheme is acceptable if it preserves detailed balance.</p><p><b>Common errors.</b> Saying a catalyst supplies net energy, cancelling <i>C</i> from only one rate, or promising an unchanged composition in an open product-removal system.</p><p><b>Further check.</b> In the unsaturated third-body limit, halving <span class=\"fl-inline\">n_C</span> at fixed reacting densities halves both gross gas-phase rates. If this is the only path, a small departure from equilibrium relaxes twice as slowly.</p>"
 },
 "FRQ-14": {
  "page": 41,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">x=\\hbar\\omega/(kT)</span> the ratio of the Boltzmann weights gives</p><span class=\"fl-display\">\\frac{N_m}{N_n}=e^{-x},\\qquad\\frac{N_n}{N_m}=e^x.</span><p><b>(b)</b> Equate the opposing rates and divide by the upper population <span class=\"fl-inline\">N_m</span>. Move the stimulated term to the left and factor out the radiation intensity,</p><span class=\"fl-display\">B_{nm}I e^x=A_{mn}+B_{mn}I,</span><span class=\"fl-display\">I=\\frac{A_{mn}}{B_{nm}e^x-B_{mn}}.</span><p><b>(c)</b> Planck’s denominator is proportional to <span class=\"fl-inline\">e^x-1</span> for every temperature. Dividing our denominator by <span class=\"fl-inline\">B_{nm}</span> shows that <span class=\"fl-inline\">B_{mn}/B_{nm}=1</span> for the nondegenerate levels. Denote the common coefficient by <span class=\"fl-inline\">B</span>.</p><p><b>(d)</b> Comparing <span class=\"fl-inline\">I=(A_{mn}/B)/(e^x-1)</span> with the lecture’s intensity per unit angular frequency fixes the remaining ratio,</p><span class=\"fl-display\">\\frac{A_{mn}}{B_{mn}}=\\frac{\\hbar\\omega^3}{\\pi^2c^2}.</span><p>An absolute lifetime still requires an independent measurement or microscopic calculation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> States the correct Boltzmann population ratio.</li><li><b>Part (b), 3 points:</b> Solves the rate equation algebraically.</li><li><b>Part (c), 3 points:</b> Matches the full denominator and coefficient relation.</li><li><b>Part (d), 3 points:</b> Matches the numerator under the declared intensity convention.</li></ul><p><b>Acceptable alternatives.</b> A derivation including degeneracies is acceptable if it states the weighted coefficient relation and reduces to this result for equal degeneracy.</p><p><b>Common errors.</b> Reversing the population ratio, omitting stimulated emission, or matching the formula at only one temperature rather than functionally.</p><p><b>Further check.</b> For multiplicities <span class=\"fl-inline\">g_m,g_n</span> the ratio <span class=\"fl-inline\">N_n/N_m</span> gains a factor <span class=\"fl-inline\">g_n/g_m</span>. Repeating the denominator comparison gives <span class=\"fl-inline\">g_n B_{nm}=g_m B_{mn}</span>.</p>"
 },
 "FRQ-15": {
  "page": 42,
  "why": "<p><b>(a)</b> Either spontaneous or stimulated emission can take the atom down. For a short interval <span class=\"fl-inline\">dt</span> their probabilities add to <span class=\"fl-inline\">(A+BI)dt</span>, giving the total rate</p><span class=\"fl-display\">\\Gamma=A+BI=4.0\\times10^7\\,\\mathrm{s^{-1}}.</span><p><b>(b)</b> The probability of remaining excited until time <span class=\"fl-inline\">t</span> is <span class=\"fl-inline\">e^{-\\Gamma t}</span>. Integrate the survival probability to get the mean waiting time,</p><span class=\"fl-display\">\\tau=\\int_0^\\infty e^{-\\Gamma t}\\,dt=\\frac1\\Gamma</span><span class=\"fl-display\">=2.5\\times10^{-8}\\,\\mathrm s=25\\,\\mathrm{ns}.</span><p><b>(c)</b> The probability density for a stimulated first decay at time <span class=\"fl-inline\">t</span> is <span class=\"fl-inline\">BI\\,e^{-\\Gamma t}</span>. Its integral is</p><span class=\"fl-display\">\\frac{BI}{\\Gamma}=\\frac14=0.25.</span><p>The remaining three quarters of the downward events are spontaneous.</p><p><b>(d)</b> A lower population <span class=\"fl-inline\">N_n</span> can absorb at rate <span class=\"fl-inline\">N_nB_{nm}I</span>. Compare this with <span class=\"fl-inline\">N_mB_{mn}I</span> for net stimulated gain. Spontaneous decay can supply seed photons without guaranteeing amplification.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Adds positive rates.</li><li><b>Part (b), 3 points:</b> Takes the reciprocal and converts units.</li><li><b>Part (c), 3 points:</b> Computes a normalized branching fraction.</li><li><b>Part (d), 3 points:</b> Identifies absorption and its starting population.</li></ul><p><b>Acceptable alternatives.</b> A lifetime notation <i>τ=1/(A+BI)</i> is acceptable. Line shape may be included if normalized consistently.</p><p><b>Common errors.</b> Subtracting downward rates, using <i>1/A</i> after stimulated emission is specified, or calling stimulated fraction the ratio <i>BI/A</i> without normalization.</p><p><b>Further check.</b> Turning off the illumination leaves the spontaneous rate <span class=\"fl-inline\">A</span>, lengthening the mean waiting time to <span class=\"fl-inline\">1/A\\simeq33\\,\\mathrm{ns}</span>.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> Compare the rates for one excited atom. Stimulated emission equals spontaneous decay at <span class=\"fl-inline\">BI_*=A</span>, so</p><span class=\"fl-display\">I_*=\\frac AB=\\frac{\\hbar\\omega^3}{\\pi^2c^2}.</span><p><b>(b)</b> The crossover intensity per unit angular frequency scales as <span class=\"fl-inline\">\\omega^3</span>. A transition of twice the frequency requires eight times the spectral intensity for equality in this convention.</p><p><b>(c)</b> For <span class=\"fl-inline\">N_m&gt;0</span> the ratio of the two total downward rates is</p><span class=\"fl-display\">\\frac{N_mBI}{N_mA}=\\frac{I}{I_*}.</span><p>Population matters for emitted power and for competition with absorption, but it cancels from this comparison.</p><p><b>(d)</b> Unequal degeneracies modify the relation between absorption and stimulated emission to <span class=\"fl-inline\">g_nB_{nm}=g_mB_{mn}</span>. For a line of finite width, take a normalized profile <span class=\"fl-inline\">\\phi(\\omega)</span> and replace the single intensity by the overlap <span class=\"fl-inline\">\\int I(\\omega)\\phi(\\omega)\\,d\\omega</span> when the coefficient varies negligibly across the line.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Sets and solves the equality of two downward rates.</li><li><b>Part (b), 3 points:</b> Identifies cubic frequency scaling.</li><li><b>Part (c), 3 points:</b> Explains cancellation of the common upper population.</li><li><b>Part (d), 3 points:</b> Names and correctly describes both requested refinements.</li></ul><p><b>Acceptable alternatives.</b> A symbolic answer is sufficient because no frequency is specified. Equivalent energy-density conventions are acceptable with the appropriate prefactor conversion.</p><p><b>Common errors.</b> Using <i>I=B/A</i>, placing Boltzmann temperature in an atomic coefficient ratio, or forgetting that absorption affects net gain.</p><p><b>Further check.</b> At an effective intensity <span class=\"fl-inline\">3I_*</span> the stimulated rate is <span class=\"fl-inline\">3A</span>. Its fraction of all downward events is <span class=\"fl-inline\">3A/(A+3A)=3/4</span>.</p>"
 },
 "FRQ-17": {
  "page": 43,
  "why": "<p><b>(a)</b> Stimulated emission adds one photon to the mode per transition, while absorption removes one. Subtract the upward rate from the induced downward rate,</p><span class=\"fl-display\">R_{\\rm ind}=N_mBI-N_nBI</span><span class=\"fl-display\">=BI(N_m-N_n).</span><p>This balance excludes spontaneous emission and propagation losses.</p><p><b>(b)</b> For a weak incident field with <span class=\"fl-inline\">BI&gt;0</span>, the induced rate is positive if <span class=\"fl-inline\">N_m&gt;N_n</span>. With unequal degeneracies one compares populations per substate, provided the corresponding line profiles and selection rules give the usual Einstein relation.</p><p><b>(c)</b> The equilibrium population ratio for equal degeneracies is</p><span class=\"fl-display\">\\frac{N_m}{N_n}=e^{-\\hbar\\omega/(kT)}&lt;1</span><p>for a positive gap and finite positive temperature. The material then absorbs more photons than it adds by stimulation.</p><p><b>(d)</b> Pump atoms to a higher level that rapidly feeds a long-lived upper laser level. Population accumulates there if the pumping rate exceeds its losses. Rapid removal from the lower laser level can sustain an inversion. The pump supplies energy to maintain the cycle away from thermal equilibrium.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Writes stimulated emission minus absorption.</li><li><b>Part (b), 3 points:</b> States the correct population inequality.</li><li><b>Part (c), 3 points:</b> Uses the Boltzmann ratio to reject equilibrium gain.</li><li><b>Part (d), 3 points:</b> Gives a coherent pump, transfer, storage, and lower-level depletion mechanism.</li></ul><p><b>Acceptable alternatives.</b> A four-level or three-level rate diagram is acceptable. Inclusion of cavity loss and threshold improves but is not required for the inversion condition.</p><p><b>Common errors.</b> Counting spontaneous emission as negative absorption, omitting the lower population, or claiming ordinary heating alone always inverts a two-level system.</p><p><b>Further check.</b> Transferring one atom directly from the lower to the upper level increases <span class=\"fl-inline\">N_m-N_n</span> by two. At fixed incident intensity the net induced rate increases by <span class=\"fl-inline\">2BI</span>.</p>"
 },
 "FRQ-18": {
  "page": 44,
  "why": "<p><b>(a)</b> Use intensity throughout. Define <span class=\"fl-inline\">G_0</span> as the factor by which a weak field’s intensity is multiplied by the active medium over one round trip. The incident field is too weak to appreciably deplete the inversion. Absorption is included in this small-signal material gain.</p><p><b>(b)</b> Let <span class=\"fl-inline\">\\ell</span> be the fraction of intensity lost elsewhere on that trip, including output coupling. An existing signal is multiplied by</p><span class=\"fl-display\">M=G_0(1-\\ell).</span><p>Threshold is <span class=\"fl-inline\">M=1</span>. Below it a seed decays without replenishment. Above it the signal first grows, then depletion and saturation can reduce the effective gain until losses balance it.</p><p><b>(c)</b> Excited atoms can decay spontaneously with no incident resonant field. A fraction of these photons enter a supported cavity mode, supplying a seed even below threshold. Near threshold successive passes amplify that seed or allow it to persist for many trips.</p><p><b>(d)</b> A uniform two-level model misses the spectral line shape, spatial variation of pumping, competition between cavity modes and nonradiative decay. Polarization selection rules and local saturation can also change which modes grow.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Defines gain as a net induced response.</li><li><b>Part (b), 3 points:</b> Balances gain and loss in one consistent convention.</li><li><b>Part (c), 3 points:</b> Describes seeding without confusing processes.</li><li><b>Part (d), 3 points:</b> Names four genuine physical refinements.</li></ul><p><b>Acceptable alternatives.</b> Either field-amplitude or intensity gain language is acceptable if losses use the same convention.</p><p><b>Common errors.</b> Calling inversion alone sufficient regardless of cavity loss, saying spontaneous emission is stimulated, or treating all atoms and frequencies as identical.</p><p><b>Further check.</b> If each round trip loses 20 percent of the light, the medium must multiply intensity by <span class=\"fl-inline\">1/0.80=1.25</span> at threshold. A gain of only 20 percent would give <span class=\"fl-inline\">1.20(0.80)=0.96</span> and the signal would decay.</p>"
 },
 "FRQ-19": {
  "page": 45,
  "why": "<p><b>(a)</b> Evaporation is balanced by capture from the vapor, ionization by recombination, and association by dissociation. For atoms and radiation, upward absorption balances the sum of spontaneous and stimulated emission. Individual events continue in each system.</p><p><b>(b)</b> In the simple phase model the vapor-to-liquid density ratio is <span class=\"fl-inline\">nV_a=e^{-W/(kT)}</span>. With the corresponding density conventions for a dilute gas,</p><span class=\"fl-display\">\\frac{n_e n_i}{n_a}=K_{\\rm ion}(T),</span><span class=\"fl-display\">\\frac{n_A n_B}{n_{AB}}=K_{\\rm diss}(T).</span><p>For nondegenerate levels <span class=\"fl-inline\">N_m/N_n=e^{-\\hbar\\omega/(kT)}</span> and rate balance constrains the spectral intensity. One must also impose conserved amounts and charge neutrality.</p><p><b>(c)</b> In a pair of equilibrium states <span class=\"fl-inline\">i,j</span>, detailed balance relates their populations and transition rates by</p><span class=\"fl-display\">p_i k_{ij}=p_j k_{ji}.</span><p>This fixes a rate ratio from an equilibrium distribution. Matching the radiation law across temperatures can also reveal the need for a stimulated downward term.</p><p><b>(d)</b> Multiplying both rates by the same factor leaves the balance equation intact. Absolute transition times, surface sticking probabilities, cross sections, catalytic pathways and matrix elements require measurements or a microscopic model.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Names all four opposing-process pairs.</li><li><b>Part (b), 3 points:</b> Maps each to a correct equilibrium combination.</li><li><b>Part (c), 3 points:</b> States at least two kinds of relationship detailed balance supplies.</li><li><b>Part (d), 3 points:</b> States at least three absolute or mechanistic quantities it cannot supply alone.</li></ul><p><b>Acceptable alternatives.</b> Chemical-potential language may replace the concentration list if each example is mapped clearly to its equilibrium condition.</p><p><b>Common errors.</b> Saying detailed balance stops all events, treating an equilibrium ratio as an absolute time scale, or omitting conservation constraints.</p><p><b>Further check.</b> If both rate coefficients for a two-state conversion triple at fixed equilibrium populations, the probability difference relaxes three times faster. Its decay constant <span class=\"fl-inline\">k_{ij}+k_{ji}</span> triples.</p>"
 },
 "FRQ-20": {
  "page": 45,
  "why": "<p><b>(a)</b> The factor captures the thermal penalty of reaching an energy <span class=\"fl-inline\">W</span> above a reference. If <span class=\"fl-inline\">C,W</span> are constant, a logarithmic plot against inverse temperature is straight, with slope <span class=\"fl-inline\">-W/k</span>. This makes a useful local comparison.</p><p><b>(b)</b> In an equilibrium population ratio <span class=\"fl-inline\">W</span> can be an endpoint difference, such as an ionization energy. In a reaction rate it can be a path-dependent activation energy. For electron escape it is the surface work function. Catalysis can change a barrier while leaving endpoint energies fixed.</p><p><b>(c)</b> Thermal speed changes a molecular flux prefactor. Electron emission can carry a <span class=\"fl-inline\">T^2</span> factor. Ionization depends on translational state counts and internal partition functions. Surface coverage changes the sticking fraction. Interactions, transport limitations and competing reaction paths can introduce further changes.</p><p><b>(d)</b> Define the measured observable and its units in each case. Correct known prefactors before fitting a limited range. Estimate uncertainties, inspect residuals and repeat at different densities and boundary conditions. Test forward and reverse measurements together, then use a model with the appropriate states or transport law if the deviations are reproducible.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> States the legitimate exponential insight.</li><li><b>Part (b), 3 points:</b> Distinguishes two context-specific energy meanings.</li><li><b>Part (c), 3 points:</b> Names four concrete prefactor or model failures.</li><li><b>Part (d), 3 points:</b> Offers a staged analysis with scope, diagnostics, and refinement.</li></ul><p><b>Acceptable alternatives.</b> Other valid distinctions between free-energy differences and activation barriers are acceptable. Any four specific prefactor mechanisms earn full credit.</p><p><b>Common errors.</b> Calling one fitted <i>W</i> a universal molecular constant, hiding curvature, or changing the model without documenting the regime.</p><p><b>Further check.</b> For <span class=\"fl-inline\">r=CT^2e^{-W/(kT)}</span> the local slope of <span class=\"fl-inline\">\\ln r</span> against <span class=\"fl-inline\">1/T</span> is <span class=\"fl-inline\">-W/k-2T</span>. Treating the prefactor as constant would overestimate the local barrier by <span class=\"fl-inline\">2kT</span>.</p>"
 }
});
