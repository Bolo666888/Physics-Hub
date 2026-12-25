Feynman.add('1-39', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>A pressure gauge combines impulses from many molecular hits. If comparable hits fluctuate independently, the rms fluctuation of their sum grows as <span class=\"fl-inline\">\\sqrt N</span> while the average grows as <span class=\"fl-inline\">N</span>. The relative noise then falls as <span class=\"fl-inline\">1/\\sqrt N</span>, making bulk measurements reproducible.</p>",
  "other": {
   "A": "<p>Newton’s laws allow molecular motion. The number of moving particles makes a complete trajectory list impractical.</p>",
   "C": "<p>Individual molecules occupy a broad distribution of speeds even at equilibrium.</p>",
   "D": "<p>Impacts supply the momentum flux that a wall registers as pressure.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>During time <span class=\"fl-inline\">\\Delta t</span>, sum the normal impulses <span class=\"fl-inline\">J_x</span> delivered to a wall patch of area <span class=\"fl-inline\">A</span>. Dividing by time gives the average normal force, and dividing by area gives</p><span class=\"fl-display\">P=\\frac{\\sum J_x}{A\\Delta t}.</span>",
  "other": {
   "A": "<p>Energy density and pressure share units. The factor relating them depends on directions and on the relation between particle speed and momentum.</p>",
   "C": "<p>The same number of molecules can exert more pressure if their normal speeds increase.</p>",
   "D": "<p>Tangential momentum transfer is associated with shear. Velocity divided by mass also has the wrong units for pressure.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 4,
  "why": "<p>Choose <span class=\"fl-inline\">+x</span> toward the wall. The molecular impulse is final momentum minus initial momentum, <span class=\"fl-inline\">-mv_x-mv_x=-2mv_x</span>. The wall receives the opposite impulse.</p><span class=\"fl-display\">J_{\\rm wall}=2mv_x.</span>",
  "other": {
   "A": "<p>The molecule keeps its kinetic energy but reverses its normal momentum.</p>",
   "B": "<p>The momentum change includes both stopping and reversing the normal motion.</p>",
   "C": "<p>The expression <span class=\"fl-inline\">mv_x^2</span> has units of energy. An impulse has units of momentum.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 5,
  "why": "<p>In a short interval <span class=\"fl-inline\">dt</span>, molecules with <span class=\"fl-inline\">v_x&gt;0</span> reach a patch of area <span class=\"fl-inline\">A</span> from a layer of thickness <span class=\"fl-inline\">v_xdt</span>. Its volume <span class=\"fl-inline\">Av_xdt</span> sets the number of hits. Each elastic impact contributes another factor of <span class=\"fl-inline\">v_x</span> through its impulse.</p>",
  "other": {
   "A": "<p>The molecular mass is fixed in the nonrelativistic gas model. Speed changes the available arrival volume.</p>",
   "B": "<p>Pressure measures momentum flux. The rate factor follows from distance traveled in a given time.</p>",
   "C": "<p>A stationary molecule cannot cover the distance to the wall without first acquiring velocity.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 5,
  "why": "<p>All axes are equivalent in an isotropic gas. Square the speed and average the three component contributions.</p><span class=\"fl-display\">\\langle v^2\\rangle=\\langle v_x^2+v_y^2+v_z^2\\rangle</span><span class=\"fl-display\">=3\\langle v_x^2\\rangle.</span><p>Each component therefore supplies one third of the mean square speed.</p>",
  "other": {
   "A": "<p>This assigns the whole mean square to one axis and leaves nothing for the other two.</p>",
   "B": "<p>The signed component can average to zero. Both signs contribute positively to its square.</p>",
   "C": "<p>Three multiplies the one-axis mean square to obtain the total. Here we need the reverse operation.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 6,
  "why": "<p>Take number density <span class=\"fl-inline\">n</span> and a velocity distribution symmetric in <span class=\"fl-inline\">v_x</span>. Wallward particles hit at a rate proportional to <span class=\"fl-inline\">v_x</span> and deliver <span class=\"fl-inline\">2mv_x</span> each. Only half of the even second moment belongs to these incoming particles, cancelling the factor two.</p><span class=\"fl-display\">P=nm\\langle v_x^2\\rangle.</span>",
  "other": {
   "A": "<p>The signed velocity averages to zero for the equilibrium gas. Momentum delivery to the wall remains positive.</p>",
   "B": "<p>At a given speed each impulse grows with molecular mass. The total mean square speed also requires an angular factor.</p>",
   "D": "<p>The expression has units of mass and contains no measure of molecular motion.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 6,
  "why": "<p>A monatomic ideal gas has translational internal energy <span class=\"fl-inline\">U=Nm\\langle v^2\\rangle/2</span>. The wall pressure uses one component, so isotropy gives</p><span class=\"fl-display\">PV=\\frac{Nm}{3}\\langle v^2\\rangle=\\frac23 U.</span>",
  "other": {
   "A": "<p>The factor <span class=\"fl-inline\">3/2</span> converts <span class=\"fl-inline\">PV</span> into <span class=\"fl-inline\">U</span>. Solving the other way requires its reciprocal.</p>",
   "C": "<p>Equality would miss the distinct factors of one third in pressure and one half in kinetic energy.</p>",
   "D": "<p>Even a gas with no bulk motion transfers momentum at the walls.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 7,
  "why": "<p>Move a piston of area <span class=\"fl-inline\">A</span> inward by <span class=\"fl-inline\">dx&gt;0</span>. The volume change is <span class=\"fl-inline\">dV=-A\\,dx</span>. At pressure <span class=\"fl-inline\">P</span> the work supplied is</p><span class=\"fl-display\">\\delta W_{\\rm on}=PA\\,dx=-P\\,dV&gt;0.</span>",
  "other": {
   "A": "<p>This is the work done by the gas on its surroundings. The question asks for the opposite transfer.</p>",
   "B": "<p>A finite piston displacement against positive pressure requires work even if heat cannot enter.</p>",
   "D": "<p>The force needed to balance the gas is pressure times area, so the pressure sets the work per volume change.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 7,
  "why": "<p>An adiabatic boundary transmits no heat. For a quasistatic process with only pressure–volume work, the first law becomes <span class=\"fl-inline\">dU=-P\\,dV</span>. Compression therefore increases the energy of the gas, even in a reversible adiabatic process.</p>",
  "other": {
   "A": "<p>A monatomic ideal gas heats up under reversible adiabatic compression.</p>",
   "B": "<p>Moving the insulated piston still permits mechanical energy transfer.</p>",
   "D": "<p>A reversible adiabatic expansion of an ideal gas generally reduces pressure.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 8,
  "why": "<p>For a monatomic ideal gas <span class=\"fl-inline\">U=3Nk_BT/2</span> and <span class=\"fl-inline\">PV=Nk_BT</span>. With fixed particle number, <span class=\"fl-inline\">C_V=3Nk_B/2</span> and <span class=\"fl-inline\">C_P=C_V+Nk_B</span>, so</p><span class=\"fl-display\">\\gamma=\\frac{C_P}{C_V}=\\frac{5/2}{3/2}=\\frac53.</span><p>Equivalently, <span class=\"fl-inline\">PV=(\\gamma-1)U</span> gives the same ratio.</p>",
  "other": {
   "B": "<p>The value <span class=\"fl-inline\">4/3</span> follows for isotropic radiation with <span class=\"fl-inline\">PV=U/3</span>.</p>",
   "C": "<p>A constant-temperature ideal gas follows <span class=\"fl-inline\">PV=\\text{constant}</span>. Its heat capacity ratio still exceeds one.</p>",
   "D": "<p>This is <span class=\"fl-inline\">C_V/C_P</span>, the reciprocal of the adiabatic exponent.</p>"
  }
 },
 "MCQ-11": {
  "answer": "C",
  "page": 9,
  "why": "<p>For fixed composition and constant heat capacities, <span class=\"fl-inline\">dU=d(PV)/(\\gamma-1)</span>. Substitute the reversible adiabatic work relation <span class=\"fl-inline\">dU=-P\\,dV</span> and expand the product.</p><span class=\"fl-display\">V\\,dP+\\gamma P\\,dV=0,</span><span class=\"fl-display\">\\frac{dP}{P}=-\\gamma\\frac{dV}{V}.</span><p>Integration gives <span class=\"fl-inline\">PV^\\gamma=\\mathrm{constant}</span>.</p>",
  "other": {
   "A": "<p>At fixed amount <span class=\"fl-inline\">PV</span> tracks absolute temperature, which changes during adiabatic compression.</p>",
   "B": "<p>A fixed ratio <span class=\"fl-inline\">P/V</span> would make pressure decrease as the gas is compressed.</p>",
   "D": "<p>Positive pressure and volume give a positive product for any finite real exponent.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 9,
  "why": "<p>Along a reversible adiabat, <span class=\"fl-inline\">P_2V_2^\\gamma=P_1V_1^\\gamma</span>. Use the initial volume divided by the final one in the pressure ratio.</p><span class=\"fl-display\">\\frac{P_2}{P_1}=\\left(\\frac{V_1}{V_2}\\right)^{5/3}</span><span class=\"fl-display\">=2^{5/3}\\simeq3.17.</span><p>The pressure more than doubles because the gas also warms.</p>",
  "other": {
   "A": "<p>A factor of two would apply at constant temperature.</p>",
   "C": "<p>The reduction in volume increases the momentum flux at the walls.</p>",
   "D": "<p>The reciprocal exponent converts a pressure ratio back to a volume ratio. Here the volume ratio is given.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 10,
  "why": "<p>In a dilute gas the pressure on a wall normal to <span class=\"fl-inline\">x</span> is <span class=\"fl-inline\">P=(N/V)\\langle p_xv_x\\rangle</span>. Isotropy gives equal averages for the three axes. Their sum is <span class=\"fl-inline\">\\langle\\mathbf p\\cdot\\mathbf v\\rangle</span>, which yields</p><span class=\"fl-display\">PV=\\frac{N}{3}\\langle\\mathbf p\\cdot\\mathbf v\\rangle.</span><p>This reasoning also works when momentum is relativistic.</p>",
  "other": {
   "B": "<p>A momentum alone has the wrong dimensions. Velocity supplies both the crossing rate and the missing factor of speed.</p>",
   "C": "<p>A single wall measures one of the three equal terms that sum to the dot product.</p>",
   "D": "<p>Rest energy can be large even when the gas pressure is small. A photon gas also has pressure despite zero rest mass per photon.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 10,
  "why": "<p>For a photon in vacuum the momentum points along the propagation direction and has magnitude <span class=\"fl-inline\">E/c</span>. Taking the scalar product with its velocity gives</p><span class=\"fl-display\">\\mathbf p\\cdot\\mathbf v=\\frac Ec\\,c\\cos0=E.</span>",
  "other": {
   "B": "<p>The electric and magnetic fields are transverse. Photon momentum and propagation are parallel.</p>",
   "C": "<p>This gives momentum magnitude before the factor of speed is included.</p>",
   "D": "<p>Using <span class=\"fl-inline\">Ec</span> would count the speed without first converting energy to momentum.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 11,
  "why": "<p>For isotropic radiation each direction contributes to pressure with a factor <span class=\"fl-inline\">\\cos^2\\theta</span> relative to normal incidence. One cosine comes from the crossing rate and one from normal momentum.</p><span class=\"fl-display\">\\langle\\cos^2\\theta\\rangle=\\frac12\\int_{-1}^1\\mu^2\\,d\\mu=\\frac13.</span><p>Thus <span class=\"fl-inline\">P=u/3</span> for radiation energy density <span class=\"fl-inline\">u</span>.</p>",
  "other": {
   "B": "<p>This would apply to the longitudinal momentum flux of a single beam traveling normally to the wall.</p>",
   "C": "<p>Multiplication by three reverses the angular average. The given energy density already includes every direction.</p>",
   "D": "<p>Opposite beams cancel the net energy current while their contributions to normal pressure add.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 11,
  "why": "<p>A photon gas has <span class=\"fl-inline\">U=3PV</span>. For a reversible compression without heat transfer, <span class=\"fl-inline\">dU=-P\\,dV</span>. Combining the two gives</p><span class=\"fl-display\">3V\\,dP+4P\\,dV=0.</span><p>The coefficient in <span class=\"fl-inline\">d\\ln P=-(4/3)d\\ln V</span> gives the adiabatic exponent <span class=\"fl-inline\">\\gamma=4/3</span>.</p>",
  "other": {
   "A": "<p>The nonrelativistic monatomic value follows from <span class=\"fl-inline\">U=3PV/2</span>.</p>",
   "B": "<p>This is the ideal value for a rigid diatomic gas with rotations active and vibrations frozen.</p>",
   "D": "<p>The ratio <span class=\"fl-inline\">PV/U=1/3</span> gives <span class=\"fl-inline\">\\gamma-1</span>. The pressure exponent is one larger.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 12,
  "why": "<p>In the radiation cavity <span class=\"fl-inline\">P=u/3</span>. The work done on compression increases the radiation energy <span class=\"fl-inline\">U=uV</span>, giving <span class=\"fl-inline\">V\\,du=-(4/3)u\\,dV</span>. Integrating yields <span class=\"fl-inline\">uV^{4/3}=\\mathrm{constant}</span> and therefore the same volume exponent for <span class=\"fl-inline\">P</span>.</p>",
  "other": {
   "A": "<p>That exponent describes monatomic matter with quadratic kinetic energy, while each photon has energy <span class=\"fl-inline\">pc</span>.</p>",
   "B": "<p>Under compression the photon energy density and pressure increase as volume decreases.</p>",
   "C": "<p>Radiation in a finite cavity with positive energy has positive pressure.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 12,
  "why": "<p>A normal beam with energy density <span class=\"fl-inline\">u_{\\rm beam}</span> carries energy flux <span class=\"fl-inline\">I=cu_{\\rm beam}</span>. Complete absorption transfers momentum flux <span class=\"fl-inline\">I/c=u_{\\rm beam}</span>. In an isotropic cavity the angular average of the two normal projection factors is <span class=\"fl-inline\">1/3</span>, giving <span class=\"fl-inline\">P=u/3</span>.</p>",
  "other": {
   "A": "<p>Photons have zero rest mass in both geometries.</p>",
   "B": "<p>The speed <span class=\"fl-inline\">c</span> is common to all the directions in vacuum. Its projection onto the normal varies.</p>",
   "C": "<p>Beam absorption transfers energy to the wall, and the lost beam momentum supplies the force. Both conservation laws hold.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 13,
  "why": "<p>In a classical equilibrium mixture each molecular species has three translational degrees of freedom. The common temperature sets the same energy average for each species.</p><span class=\"fl-display\">\\tfrac12m_i\\langle v_i^2\\rangle=\\tfrac32 k_BT.</span><p>The mass changes the mean square speed required to achieve that energy.</p>",
  "other": {
   "A": "<p>For different masses the characteristic speeds differ even at a common temperature.</p>",
   "C": "<p>Energy exchange does not change the masses of the colliding molecules.</p>",
   "D": "<p>Individual velocity vectors change from collision to collision. Their distributions persist in equilibrium.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 14,
  "why": "<p>Solve the mean energy relation for the rms speed.</p><span class=\"fl-display\">v_{\\rm rms}=\\sqrt{\\frac{3k_BT}{m}}.</span><p>At fixed temperature a molecule four times as massive has one half the rms speed and twice the rms momentum.</p>",
  "other": {
   "A": "<p>Equal rms speeds at unequal masses would imply different mean translational energies.</p>",
   "B": "<p>The mass increase is offset by the decrease in mean square speed.</p>",
   "D": "<p>The average vector momentum may be zero for either species. Individual heavy molecules still carry momentum.</p>"
  }
 },
 "MCQ-21": {
  "answer": "B",
  "page": 14,
  "why": "<p>At fixed pressure, <span class=\"fl-inline\">nT=P/k_B</span>. A gas at twice the temperature can have the same pressure at half the number density. Mean forces on an intervening piston balance, yet fluctuations of the movable piston can transfer energy between the gases.</p>",
  "other": {
   "A": "<p>Pressure measures the normal momentum supplied per unit area per unit time.</p>",
   "C": "<p>The example of two nonzero densities with the same <span class=\"fl-inline\">nT</span> already gives equal pressure.</p>",
   "D": "<p>A coupling that allows energy exchange can bring the temperatures to a common value.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 15,
  "why": "<p>Fix the center-of-mass velocity <span class=\"fl-inline\">\\mathbf V</span> and the magnitude of the relative velocity <span class=\"fl-inline\">\\mathbf w</span>. In the dilute equilibrium distribution, opposite relative directions are equally probable. Their projections cancel, yielding <span class=\"fl-inline\">\\langle\\mathbf w\\cdot\\mathbf V\\rangle=0</span>. Isotropy under common rotations of both vectors alone would leave their relative angle unconstrained.</p>",
  "other": {
   "A": "<p>Parallel vectors give a positive projection when both speeds are nonzero.</p>",
   "B": "<p>A zero relative velocity contradicts the specified magnitude. Equilibrium allows many nonzero relative speeds.</p>",
   "C": "<p>The molecular color gives no rule for pairing equal and opposite relative directions.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 15,
  "why": "<p>The translational energy separates into three quadratic terms, <span class=\"fl-inline\">m(v_x^2+v_y^2+v_z^2)/2</span>. At classical equilibrium each contributes <span class=\"fl-inline\">k_BT/2</span>, giving <span class=\"fl-inline\">3k_BT/2</span> per molecule. Rotational and vibrational energies are counted separately.</p>",
  "other": {
   "B": "<p>This counts only one velocity component.</p>",
   "C": "<p>This counts twice the energy contribution from each quadratic component.</p>",
   "D": "<p>Boltzmann’s constant has units of energy per kelvin and must be multiplied by absolute temperature.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 16,
  "why": "<p>In thermal equilibrium the three velocity axes share the translational energy equally. Divide <span class=\"fl-inline\">3k_BT/2</span> by three to obtain</p><span class=\"fl-display\">\\left\\langle\\tfrac12m v_x^2\\right\\rangle=\\tfrac12k_BT.</span><p>This remains positive when the signed mean <span class=\"fl-inline\">\\langle v_x\\rangle</span> is zero at a positive temperature.</p>",
  "other": {
   "A": "<p>This includes all three directions of translational motion.</p>",
   "C": "<p>The product <span class=\"fl-inline\">m\\langle v_x^2\\rangle</span> equals <span class=\"fl-inline\">k_BT</span>. Kinetic energy also carries a factor of one half.</p>",
   "D": "<p>Squaring the velocity makes both signs contribute positively.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 17,
  "why": "<p>At fixed volume and molecule count, the gas law says pressure is proportional to the absolute temperature. Substituting Celsius directly would predict zero pressure at the freezing point of water. That temperature is near <span class=\"fl-inline\">273\\,\\mathrm K</span> and corresponds to a positive classical thermal energy.</p>",
  "other": {
   "B": "<p>Temperature intervals of one kelvin and one Celsius degree agree, but their zeros are separated by <span class=\"fl-inline\">273.15</span> degrees.</p>",
   "C": "<p>The SI pressure unit is the pascal, or one newton per square meter.</p>",
   "D": "<p>A multiplicative constant cannot correct an additive shift of the temperature scale.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 17,
  "why": "<p>Combine the kinetic pressure <span class=\"fl-inline\">P=Nm\\langle v^2\\rangle/(3V)</span> with the equilibrium result <span class=\"fl-inline\">m\\langle v^2\\rangle=3k_BT</span>. The mass and numerical factors cancel, giving</p><span class=\"fl-display\">PV=Nk_BT.</span><p>Each of the <span class=\"fl-inline\">N</span> molecules contributes <span class=\"fl-inline\">k_BT</span> to the product.</p>",
  "other": {
   "A": "<p><span class=\"fl-inline\">R</span> gives the contribution per mole per kelvin. Here the number counts individual molecules.</p>",
   "B": "<p>This would increase pressure when the same gas expands isothermally.</p>",
   "C": "<p>Dividing by temperature gives the wrong units and leaves out the amount of gas.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 18,
  "why": "<p>A sample of <span class=\"fl-inline\">n_{\\rm mol}</span> moles contains <span class=\"fl-inline\">N=n_{\\rm mol}N_A</span> molecules. Insert that count into the molecular gas law and collect the constants.</p><span class=\"fl-display\">PV=n_{\\rm mol}N_A k_BT=n_{\\rm mol}RT.</span>",
  "other": {
   "A": "<p>The factor converting moles to a number of molecules is missing.</p>",
   "B": "<p>The right side has no sample amount and cannot double when twice as much gas is added at fixed temperature.</p>",
   "C": "<p>At fixed temperature, <span class=\"fl-inline\">PV</span> grows in proportion to the amount of gas.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 18,
  "why": "<p>Solve the molecular ideal-gas law for <span class=\"fl-inline\">N</span>.</p><span class=\"fl-display\">N=\\frac{PV}{k_BT}.</span><p>The stated measurements fix every quantity on the right. Molecular mass drops out because the mean square speed at a common temperature compensates for the mass.</p>",
  "other": {
   "B": "<p>A sample of helium can have the same count as a sample of nitrogen despite the different masses per particle.</p>",
   "C": "<p>Rms speed varies as <span class=\"fl-inline\">1/\\sqrt m</span> at fixed temperature.</p>",
   "D": "<p>Monatomic and diatomic gases can obey the same pressure law while storing different internal energies.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 19,
  "why": "<p>One mole of ideal gas contributes <span class=\"fl-inline\">RT</span> to <span class=\"fl-inline\">PV</span> when <span class=\"fl-inline\">R</span> is expressed per mole and the amount is one mole. Counting the same particles separately gives the relation</p><span class=\"fl-display\">R=N_A k_B.</span><p>Multiplying <span class=\"fl-inline\">\\mathrm{mol^{-1}}</span> by <span class=\"fl-inline\">\\mathrm{J/K}</span> supplies the required units <span class=\"fl-inline\">\\mathrm{J/(mol\\,K)}</span>.</p>",
  "other": {
   "A": "<p>Converting a per-particle contribution to a per-mole contribution requires summing over the particles.</p>",
   "B": "<p>Dividing by <span class=\"fl-inline\">k_B</span> puts energy in the denominator and cannot give a molar gas constant.</p>",
   "D": "<p><span class=\"fl-inline\">R</span> and <span class=\"fl-inline\">k_B</span> have different magnitudes and different units in SI.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 19,
  "why": "<p>Specify the entity first, for example an atom or a molecule. The number in a sample is <span class=\"fl-inline\">N=n_{\\rm mol} N_A</span>. A mole of oxygen molecules contains about <span class=\"fl-inline\">6.02\\times10^{23}</span> molecules and twice as many oxygen atoms.</p>",
  "other": {
   "B": "<p>Different substances have different masses per mole.</p>",
   "C": "<p>Even an ideal gas has molar volume <span class=\"fl-inline\">RT/P</span>, which varies with temperature and pressure.</p>",
   "D": "<p>A molecule is a single entity. A mole counts a very large collection of such entities.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 20,
  "why": "<p>Because <span class=\"fl-inline\">Nk_BT</span> stays fixed, both states have the same pressure–volume product. If <span class=\"fl-inline\">V_2=2V_1</span> then</p><span class=\"fl-display\">\\frac{P_2}{P_1}=\\frac{V_1}{V_2}=\\frac12.</span><p>Each unit of volume contains half as many molecules with the same thermal speed distribution.</p>",
  "other": {
   "A": "<p>The number density falls during this expansion, so pressure falls as well.</p>",
   "C": "<p>This would require a large increase in temperature or molecule number.</p>",
   "D": "<p>Unchanged pressure at doubled volume would require <span class=\"fl-inline\">NT</span> to double.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 21,
  "why": "<p>With number density <span class=\"fl-inline\">n=N/V</span>, the pressure is <span class=\"fl-inline\">P=nk_BT</span>. Hold <span class=\"fl-inline\">n</span> fixed and form the ratio <span class=\"fl-inline\">P_2/P_1=T_2/T_1=2</span>. The temperature ratio must use an absolute scale.</p>",
  "other": {
   "A": "<p>Inverse temperature dependence occurs for number density at fixed pressure, a different constraint.</p>",
   "B": "<p>The mean square speed is proportional to temperature, so doubling temperature doubles the contribution from that second moment.</p>",
   "D": "<p>A fixed density supplies the same number of molecules per volume, but hotter molecules transfer momentum more rapidly.</p>"
  }
 },
 "MCQ-33": {
  "answer": "B",
  "page": 21,
  "why": "<p>From <span class=\"fl-inline\">m\\langle v^2\\rangle=3k_BT</span>, take the square root after averaging.</p><span class=\"fl-display\">v_{\\rm rms}=\\sqrt{3k_BT/m}.</span><p>For fixed mass, increasing the absolute temperature from <span class=\"fl-inline\">100\\,\\mathrm K</span> to <span class=\"fl-inline\">400\\,\\mathrm K</span> doubles the rms speed.</p>",
  "other": {
   "A": "<p>The mean <b>square</b> speed grows linearly with temperature.</p>",
   "C": "<p>If speed scaled as <span class=\"fl-inline\">T^2</span>, the mean kinetic energy would grow as <span class=\"fl-inline\">T^4</span>.</p>",
   "D": "<p>Inverse scaling would predict slower molecules at higher temperature.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 22,
  "why": "<p>Equating the mean translational energies gives <span class=\"fl-inline\">m v_1^2=4m v_2^2</span> for the two rms speeds. The second speed therefore obeys <span class=\"fl-inline\">v_2/v_1=1/\\sqrt4=1/2</span>. Its rms momentum is twice the original.</p>",
  "other": {
   "A": "<p>A greater mass at fixed energy requires a lower speed.</p>",
   "B": "<p>This ratio would preserve momentum magnitude. The condition here fixes mean translational energy.</p>",
   "C": "<p>Unchanged rms speed would quadruple the mean kinetic energy.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 22,
  "why": "<p>A vibrational mode stores kinetic and potential energy in motion relative to the molecular center of mass. Exciting that mode changes <span class=\"fl-inline\">U(T)</span> and therefore <span class=\"fl-inline\">C_V=(\\partial U/\\partial T)_V</span>. Ideal translational pressure at fixed <span class=\"fl-inline\">N,V,T</span> still follows <span class=\"fl-inline\">PV=Nk_BT</span>.</p>",
  "other": {
   "A": "<p>At fixed temperature the center-of-mass velocity distribution already sets the ideal pressure.</p>",
   "B": "<p>Boltzmann’s constant converts temperature into an energy scale for every species.</p>",
   "D": "<p>The container volume is a geometric property and is unchanged by counting internal modes.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 23,
  "why": "<p>Sum the atomic momenta within one molecule. The contributions relative to its center of mass cancel, leaving <span class=\"fl-inline\">\\mathbf p=M\\mathbf V_{\\rm cm}</span>. Its three center-of-mass components carry mean kinetic energy <span class=\"fl-inline\">3k_BT/2</span>. Wall impulses change this total molecular momentum.</p>",
  "other": {
   "A": "<p>Atoms in the molecule can rotate and vibrate while the molecule as a whole translates.</p>",
   "C": "<p>Molecules of many different masses share the same mean translational energy at equilibrium.</p>",
   "D": "<p>Internal force pairs exchange momentum between the atoms. Their sum cannot impart an external impulse to the whole molecule.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 23,
  "why": "<p>At high number density the available space per molecule decreases. The excluded volume of the molecules and the potential energy of their interactions can then be significant. With these effects, <span class=\"fl-inline\">PV/(Nk_BT)</span> can depart from one.</p>",
  "other": {
   "A": "<p>Weak interactions and a small occupied volume fraction support the dilute ideal-gas limit.</p>",
   "B": "<p>Scaling the volume and count together at fixed low density leaves the typical intermolecular spacing unchanged.</p>",
   "D": "<p>Kelvin is the temperature scale needed in the equation. Its use introduces no physical interactions.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 24,
  "why": "<p>If the count of similar, independent impulses has mean <span class=\"fl-inline\">N</span> and Poisson fluctuations, the standard deviation is <span class=\"fl-inline\">\\sqrt N</span>. The relative fluctuation is therefore <span class=\"fl-inline\">1/\\sqrt N</span>. Increasing the sampling interval to collect a hundred times as many events reduces the relative noise by a factor of ten.</p>",
  "other": {
   "A": "<p>The stable reading results from many collisions during the sample interval.</p>",
   "B": "<p>Each impact still transfers finite momentum. The average becomes more precise.</p>",
   "C": "<p>The units remain force per unit area at every sampling scale.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 25,
  "why": "<p>Imagine equal numbers of molecules with <span class=\"fl-inline\">v_x=+u</span> and <span class=\"fl-inline\">v_x=-u</span>. Their mean velocity component vanishes, but</p><span class=\"fl-display\">\\langle v_x^2\\rangle=\\tfrac12(u^2+u^2)=u^2.</span><p>The two groups approach opposite walls. Each wall registers positive pressure <span class=\"fl-inline\">nmu^2</span> in this example.</p>",
  "other": {
   "A": "<p>Both groups have positive kinetic energy whenever <span class=\"fl-inline\">u\\ne0</span>.</p>",
   "C": "<p>A gas in a closed container can exert pressure even in the absence of gravity.</p>",
   "D": "<p>At one wall all incoming molecules carry momentum toward that wall. Impacts on the opposite wall act elsewhere.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 25,
  "why": "<p>A molecule arriving normally has momentum <span class=\"fl-inline\">mv_x</span> toward the wall. If it sticks, its final normal momentum is zero. The wall gains <span class=\"fl-inline\">mv_x</span> in this impact. Elastic reversal would transfer <span class=\"fl-inline\">mv_x-(-mv_x)=2mv_x</span>.</p>",
  "other": {
   "B": "<p>This requires the molecule to leave the wall with the reversed initial speed.</p>",
   "C": "<p>Bringing the molecule to rest removes its full incident momentum.</p>",
   "D": "<p>Mass times speed squared is an energy scale. An impulse must have momentum units.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 26,
  "why": "<p>In a time interval <span class=\"fl-inline\">dt</span> the wall can be reached by molecules within distance <span class=\"fl-inline\">v_xdt</span> for an incoming speed component <span class=\"fl-inline\">v_x</span>. At fixed velocity distribution, doubling the number density doubles the number in every such layer. The impulse per collision stays the same, so the pressure doubles.</p>",
  "other": {
   "B": "<p>Changing how many molecules fit in a volume leaves the mass of each unchanged.</p>",
   "C": "<p>The wall area and its measurement units stay fixed throughout the comparison.</p>",
   "D": "<p>The velocity distribution can retain the same angular symmetry at both densities.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 26,
  "why": "<p>Use a rigid, sealed vessel to keep number density fixed. For each equilibrated temperature, measure the pressure and independently infer the velocity distribution, for example from Doppler broadening. Isotropy gives <span class=\"fl-inline\">\\langle v^2\\rangle=3\\langle v_x^2\\rangle</span>. The predicted slope of <span class=\"fl-inline\">P</span> against <span class=\"fl-inline\">\\langle v^2\\rangle</span> is <span class=\"fl-inline\">nm/3</span>.</p>",
  "other": {
   "A": "<p>A color change alone provides no controlled range of molecular speed distributions.</p>",
   "B": "<p>A single measurement cannot establish the mean square speed of the ensemble.</p>",
   "D": "<p>A moving piston can change number density while the experiment holds the variable being tested fixed.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 27,
  "why": "<p>Each species delivers its own momentum flux to the same wall. At common temperature <span class=\"fl-inline\">T</span>, the partial pressure is <span class=\"fl-inline\">P_i=N_i k_BT/V</span>. Adding the forces per area gives</p><span class=\"fl-display\">P=\\sum_i P_i=\\frac{k_BT}{V}\\sum_i N_i.</span>",
  "other": {
   "A": "<p>A less abundant species still transfers momentum and contributes its partial pressure.</p>",
   "C": "<p>A product of two pressures has units of pressure squared. Forces on a common area add.</p>",
   "D": "<p>Different masses give different thermal speeds, but all species contribute positive pressure.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 27,
  "why": "<p>The power law follows from <span class=\"fl-inline\">dU=-P\\,dV</span> for a reversible adiabat. If heat escapes during quasistatic compression, the first law gives <span class=\"fl-inline\">dU=\\delta Q-P\\,dV</span> with <span class=\"fl-inline\">\\delta Q&lt;0</span>. Some work supplied to the gas leaves as heat, changing the pressure at the same final volume.</p>",
  "other": {
   "B": "<p>Heat transfer violates the condition used to derive the adiabatic relation.</p>",
   "C": "<p>At positive temperature and finite volume the gas can exert positive pressure while losing heat.</p>",
   "D": "<p>The piston can still move inward while energy escapes through a conducting wall.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 28,
  "why": "<p>The differential equation for a reversible ideal-gas adiabat is <span class=\"fl-inline\">d\\ln P=-\\gamma\\,d\\ln V</span>. Pulling <span class=\"fl-inline\">\\gamma</span> outside the integral requires it to stay essentially constant through the change. If new internal modes become active, the heat capacities and hence the slope can change.</p>",
  "other": {
   "A": "<p>The heat capacities describe energy storage by an ensemble with many velocities.</p>",
   "B": "<p>The logarithmic pressure relation requires <span class=\"fl-inline\">P&gt;0</span>.</p>",
   "C": "<p>A dimensional volume is allowed. The integrated relation can be written using the dimensionless ratio <span class=\"fl-inline\">V_2/V_1</span>.</p>"
  }
 },
 "MCQ-46": {
  "answer": "C",
  "page": 29,
  "why": "<p>In an optically thick region with nearly isotropic radiation, <span class=\"fl-inline\">P_{\\rm rad}=u/3</span>. Under reversible adiabatic compression the radiation pressure scales as <span class=\"fl-inline\">V^{-4/3}</span>. Where the radiation energy density is large and decreases outward, its pressure gradient can help support stellar matter against gravity.</p>",
  "other": {
   "A": "<p>Photons have zero rest mass but carry momentum <span class=\"fl-inline\">E/c</span>.</p>",
   "B": "<p>Equilibrium can eliminate a net energy flow while retaining a positive pressure from all directions.</p>",
   "D": "<p>Momentum is carried by photons throughout the spectrum, including ultraviolet and infrared radiation.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 29,
  "why": "<p>For one beam normal to an absorber, every photon delivers its full incoming normal momentum. Its intensity is <span class=\"fl-inline\">I=cu</span>, so <span class=\"fl-inline\">P=I/c=u</span>. The factor <span class=\"fl-inline\">1/3</span> appears only after averaging the squared normal projection over an isotropic set of directions.</p>",
  "other": {
   "B": "<p>A beam with nonzero intensity carries energy density <span class=\"fl-inline\">I/c</span> in vacuum.</p>",
   "C": "<p>Directing the beam selects a propagation direction. Its vacuum speed remains <span class=\"fl-inline\">c</span>.</p>",
   "D": "<p>The factor is found for isotropic photons themselves, which have zero rest mass.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 30,
  "why": "<p>For a classical equilibrium gas, <span class=\"fl-inline\">\\langle K_{\\rm tr}\\rangle=3k_BT/2</span> fixes a mean. An elastic collision conserves the sum of the two kinetic energies for structureless molecules while allowing their individual shares to change. The distribution stays stationary over many collisions.</p>",
  "other": {
   "A": "<p>Setting every individual energy to the mean would eliminate the observed thermal spread of speeds.</p>",
   "B": "<p>A freely moving molecule retains its kinetic energy during the flight between collisions.</p>",
   "C": "<p>For a given mass there is still a distribution of speeds and hence energies.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 30,
  "why": "<p>Thermodynamics relates measurable quantities such as <span class=\"fl-inline\">P,V,T</span> and <span class=\"fl-inline\">U</span>. Kinetic theory computes pressure from collision impulses and temperature from the energy distribution. In a classical ideal gas these microscopic calculations reproduce <span class=\"fl-inline\">PV=Nk_BT</span> and explain why a pressure gauge gives a stable reading.</p>",
  "other": {
   "A": "<p>The same ideal-gas relation can be measured in bulk and derived statistically.</p>",
   "C": "<p>Thermodynamic variables summarize the macroscopic state without requiring a list of particle trajectories.</p>",
   "D": "<p>Mean kinetic energies, speed distributions and fluctuation estimates all involve probability.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 31,
  "why": "<p>A mode with excitation gap <span class=\"fl-inline\">\\Delta E</span> has a relative thermal weight proportional to <span class=\"fl-inline\">e^{-\\Delta E/(k_BT)}</span>. If <span class=\"fl-inline\">\\Delta E=10k_BT</span> this factor is only about <span class=\"fl-inline\">4.5\\times10^{-5}</span>. Raising the temperature can make a previously negligible vibrational contribution to heat capacity important.</p>",
  "other": {
   "B": "<p>Classical momentum transfer accounts well for pressure in the dilute nonrelativistic regime.</p>",
   "C": "<p>The molecular energy gaps vary among species, while the constant converting temperature to energy is universal.</p>",
   "D": "<p>Classical equipartition would assign energy to each accessible quadratic term. The observed loss of contributions on cooling is precisely what needs explanation.</p>"
  }
 },
 "FRQ-01": {
  "page": 32,
  "why": "<p><b>(a)</b> In a short time <span class=\"fl-inline\">dt</span> the wall is reached by particles within a distance <span class=\"fl-inline\">s\\,dt</span> of it and moving toward it. For a wall patch of area <span class=\"fl-inline\">A</span> the source slab has volume <span class=\"fl-inline\">As\\,dt</span>. Only the incoming half of the class contributes.</p><span class=\"fl-display\">dN_{\\rm hit}=\\frac{n_s}{2}As\\,dt,</span><span class=\"fl-display\">\\Phi_s=\\frac{dN_{\\rm hit}}{A\\,dt}=\\frac{n_s s}{2}.</span><p><b>(b)</b> Normal momentum reverses from <span class=\"fl-inline\">ms</span> to <span class=\"fl-inline\">-ms</span> for a molecule of mass <span class=\"fl-inline\">m</span>. The wall receives <span class=\"fl-inline\">2ms</span>. Multiplying this by the rate per area gives</p><span class=\"fl-display\">P_s=\\Phi_s(2ms)=n_s m s^2.</span><p><b>(c)</b> Sum over classes with <span class=\"fl-inline\">\\sum_s n_s=n</span>. The weighted mean of <span class=\"fl-inline\">s^2</span> is <span class=\"fl-inline\">\\langle v_x^2\\rangle</span>. Each direction supplies one third of the total mean square speed, so</p><span class=\"fl-display\">P=nm\\langle v_x^2\\rangle=\\frac{nm}{3}\\langle v^2\\rangle.</span><p><b>(d)</b> The ideal derivation assumes dilute free flight between impacts, elastic reflection at a stationary wall and an isotropic velocity distribution. Dense fluids have interaction stresses, adsorbing walls can absorb molecules and directed flows can give unequal normal stresses.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Construct the incoming slab. Count only velocities toward the wall. Divide by area and time for the flux.</li><li><b>Part (b), 3 points.</b> Reverse the normal momentum. Give the positive impulse on the wall. Multiply by the flux and simplify.</li><li><b>Part (c), 3 points.</b> Sum the partial pressures. Identify the density-weighted second moment. Use the isotropic average.</li><li><b>Part (d), 3 points.</b> Identify a free-flight assumption. State a wall condition. State the relevant symmetry or equilibrium condition.</li></ul><h4>Alternative approach</h4><p>Count returns to one wall of a box of length <span class=\"fl-inline\">L</span>. A molecule returns every <span class=\"fl-inline\">2L/s</span> and delivers <span class=\"fl-inline\">2ms</span> per return, giving mean force <span class=\"fl-inline\">ms^2/L</span>.</p><h4>Common errors</h4><p>The factor of one half belongs to the incoming population only if the quoted class density counts both directions. A flux per unit area already includes the division by area.</p>"
 },
 "FRQ-02": {
  "page": 33,
  "why": "<p><b>(a)</b> Use the isotropic second moment, <span class=\"fl-inline\">v_{\\rm rms}^2=\\langle v^2\\rangle</span>. The product <span class=\"fl-inline\">nm</span> is the mass density, <span class=\"fl-inline\">0.166\\,\\mathrm{kg/m^3}</span>.</p><span class=\"fl-display\">P=\\frac{nm v_{\\rm rms}^2}{3}</span><span class=\"fl-display\">=\\frac{0.166(1360)^2}{3}\\,\\mathrm{Pa}</span><span class=\"fl-display\">\\simeq1.02345\\times10^5\\,\\mathrm{Pa}.</span><p>The last expression keeps extra digits for the consistency check. The pressure is about <span class=\"fl-inline\">1.0\\times10^5\\,\\mathrm{Pa}</span> at the precision of the density.</p><p><b>(b)</b> Each molecule contributes its own kinetic energy. Averaging the square gives</p><span class=\"fl-display\">\\langle K\\rangle=\\tfrac12m v_{\\rm rms}^2</span><span class=\"fl-display\">\\simeq6.14\\times10^{-21}\\,\\mathrm J.</span><p><b>(c)</b> Solve the translational energy relation with the unrounded second moment.</p><span class=\"fl-display\">T=\\frac{m v_{\\rm rms}^2}{3 k_B}\\simeq296.51\\,\\mathrm K.</span><p>Thus the inferred temperature is about <span class=\"fl-inline\">297\\,\\mathrm K</span>.</p><p><b>(d)</b> Using <span class=\"fl-inline\">297\\,\\mathrm K</span> in <span class=\"fl-inline\">nk_BT</span> gives <span class=\"fl-inline\">1.025\\times10^5\\,\\mathrm{Pa}</span> to four significant figures. The small difference from part (a) comes from rounding the temperature. Using the unrounded <span class=\"fl-inline\">T</span> makes the two expressions identical because the calculation uses the same rms speed.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write the isotropic pressure relation. Square the rms speed and use the stated mass density. Obtain about <span class=\"fl-inline\">102\\,\\mathrm{kPa}</span> with appropriate rounding.</li><li><b>Part (b), 3 points.</b> Use the particle mass. Include the factor of one half. Evaluate energy per molecule in joules.</li><li><b>Part (c), 3 points.</b> Equate the kinetic energy to <span class=\"fl-inline\">3k_BT/2</span>. Isolate the absolute temperature. Give a result near <span class=\"fl-inline\">297\\,\\mathrm K</span>.</li><li><b>Part (d), 3 points.</b> Evaluate the gas law with number density. Compare the two estimates. Explain rounding and the shared physical input.</li></ul><h4>Alternative approach</h4><p>From the two relations one can instead compute <span class=\"fl-inline\">\\langle K\\rangle=3P/(2n)</span> and then recover <span class=\"fl-inline\">T</span>.</p><h4>Common errors</h4><p>Replacing the mean square speed with the square of the mean velocity would give zero for a stationary gas. Using <span class=\"fl-inline\">R</span> here would require a molar density.</p>"
 },
 "FRQ-03": {
  "page": 34,
  "why": "<p><b>(a)</b> With heat entering and work done on the gas counted positive, <span class=\"fl-inline\">dU=\\delta Q+\\delta W_{\\rm on}</span>. The insulated boundary has <span class=\"fl-inline\">\\delta Q=0</span>, and the slowly moving piston supplies <span class=\"fl-inline\">\\delta W_{\\rm on}=-P\\,dV</span>. Thus <span class=\"fl-inline\">dU=-P\\,dV</span>.</p><p><b>(b)</b> Differentiate <span class=\"fl-inline\">U=PV/(\\gamma-1)</span> using constant <span class=\"fl-inline\">\\gamma</span> and substitute the energy balance.</p><span class=\"fl-display\">P\\,dV+V\\,dP=-(\\gamma-1)P\\,dV,</span><span class=\"fl-display\">\\frac{dP}{P}+\\gamma\\frac{dV}{V}=0.</span><p><b>(c)</b> Integrate between two equilibrium states so that the arguments of both logarithms are dimensionless.</p><span class=\"fl-display\">\\ln\\frac{P_2}{P_1}+\\gamma\\ln\\frac{V_2}{V_1}=0,</span><span class=\"fl-display\">P_2V_2^\\gamma=P_1V_1^\\gamma.</span><p>The pressure rises as the volume falls.</p><p><b>(d)</b> A rapid piston can launch shocks and leave different pressures in different parts of the gas. The boundary force need not equal a single equilibrium pressure times the area. Dissipation can produce entropy even with no heat exchange, so a reversible adiabat cannot generally describe that path.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Adopt a consistent sign convention. Set heat transfer to zero. Relate the energy change to the volume change.</li><li><b>Part (b), 3 points.</b> Differentiate the product. Substitute <span class=\"fl-inline\">dU</span>. Separate pressure and volume differentials.</li><li><b>Part (c), 3 points.</b> Integrate the pressure term. Integrate the volume term with fixed <span class=\"fl-inline\">\\gamma</span>. Recover the power law.</li><li><b>Part (d), 3 points.</b> Identify the equilibrium assumption. Give a mechanism that violates it. Explain why insulation alone is insufficient.</li></ul><h4>Alternative approach</h4><p>Starting from <span class=\"fl-inline\">C_V dT=-P\\,dV</span> and <span class=\"fl-inline\">PV=n_{\\rm mol}RT</span> gives <span class=\"fl-inline\">TV^{\\gamma-1}</span> constant and hence the same pressure law.</p><h4>Common errors</h4><p>Leaving out <span class=\"fl-inline\">P\\,dV</span> when differentiating <span class=\"fl-inline\">PV</span> gives the wrong exponent. For compression, negative <span class=\"fl-inline\">dV</span> gives positive work on the gas.</p>"
 },
 "FRQ-04": {
  "page": 35,
  "why": "<p><b>(a)</b> The volume ratio is <span class=\"fl-inline\">V_1/V_2=2</span>. For a monatomic ideal gas <span class=\"fl-inline\">\\gamma=5/3</span>, so</p><span class=\"fl-display\">T_2=T_1(V_1/V_2)^{\\gamma-1}</span><span class=\"fl-display\">=(300\\,\\mathrm K)2^{2/3}\\simeq476.22\\,\\mathrm K.</span><p><b>(b)</b> The constant-volume heat capacity of this one-mole sample is <span class=\"fl-inline\">3R/2</span> in numerical value. Keeping extra digits in the temperature difference gives</p><span class=\"fl-display\">\\Delta U=\\tfrac32(1\\,\\mathrm{mol})R(T_2-T_1)</span><span class=\"fl-display\">\\simeq2.20\\times10^3\\,\\mathrm J.</span><p><b>(c)</b> No heat crosses the boundary. By the first law the work supplied equals the increase in internal energy, <span class=\"fl-inline\">W_{\\rm on}=\\Delta U\\simeq+2.20\\,\\mathrm{kJ}</span>. The positive sign agrees with inward piston motion.</p><p><b>(d)</b> An isothermal compression holds <span class=\"fl-inline\">T</span> fixed by exporting heat. The final pressure doubles, compared with a factor <span class=\"fl-inline\">2^{5/3}\\simeq3.17</span> on the adiabat. Integrating <span class=\"fl-inline\">P=n_{\\rm mol}RT_1/V</span> along the isotherm gives <span class=\"fl-inline\">W_{\\rm on}=n_{\\rm mol}RT_1\\ln2\\simeq1.73\\,\\mathrm{kJ}</span>. Less work is needed because the gas remains cooler.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use <span class=\"fl-inline\">TV^{\\gamma-1}</span> constant. Insert the correct volume ratio and exponent. Obtain about <span class=\"fl-inline\">476\\,\\mathrm K</span>.</li><li><b>Part (b), 3 points.</b> Use the translational heat capacity. Calculate the positive temperature change. Give the energy increase with units.</li><li><b>Part (c), 3 points.</b> Set the heat transfer to zero. Identify the work with the energy change. Give positive work on the gas.</li><li><b>Part (d), 3 points.</b> Explain heat removal at constant temperature. Compare the pressure ratios. Relate the smaller isothermal work to the lower pressure.</li></ul><h4>Alternative approach</h4><p>Integrate <span class=\"fl-inline\">-P_1(V_1/V)^\\gamma\\,dV</span> directly. The result <span class=\"fl-inline\">(P_2V_2-P_1V_1)/(\\gamma-1)</span> gives the same adiabatic work.</p><h4>Common errors</h4><p>The exponent on volume in the temperature law is <span class=\"fl-inline\">\\gamma-1</span>. Using <span class=\"fl-inline\">\\gamma</span> there incorrectly treats the pressure and temperature ratios as equal.</p>"
 },
 "FRQ-05": {
  "page": 36,
  "why": "<p><b>(a)</b> For each photon <b><i>p</i></b> <i>·</i> <b><i>v</i></b> <i>=pc=E</i>. Summing and applying the isotropic one-third factor gives <i>PV=U/3</i>.</p><p><b>(b)</b> Thus <i>γ-1=1/3</i> and <i>γ=4/3</i>.</p><p><b>(c)</b> Adiabatic behavior gives <i>P<sub>2</sub>/P<sub>1</sub>=(V<sub>1</sub>/V<sub>2</sub>)<sup>4/3</sup>=10<sup>4/3</sup>=21.5</i>.</p><p><b>(d)</b> The cavity uses an angularly isotropic distribution and <i>P=u/3</i>; a normal absorbed beam directs all momentum at the wall and gives <i>P=I/c</i>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Use the general pressure formula to derive <i>PV=U/3</i>.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Find <i>γ</i> in <i>PV=(γ-1)U</i>.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Find the pressure factor for compression to one tenth the volume.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Contrast this cavity with a normally incident absorbed beam.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-06": {
  "page": 37,
  "why": "<p><b>(a)</b> Pressures add: <i>P=P<sub>g</sub>+P<sub>r</sub></i>, with <i>P<sub>g</sub>=2u<sub>g</sub>/3</i> for monatomic translational energy and <i>P<sub>r</sub>=u<sub>r</sub>/3</i>.</p><p><b>(b)</b> Equality requires <i>2u<sub>g</sub>/3=u<sub>r</sub>/3</i>, hence <i>u<sub>r</sub>=2u<sub>g</sub></i>.</p><p><b>(c)</b> Separate adiabatic laws give exponents <i>5/3</i> for monatomic gas and <i>4/3</i> for radiation, so material pressure rises faster with decreasing volume under those assumptions.</p><p><b>(d)</b> Matter and radiation exchange energy, opacity can trap or release photons, ionization changes degrees of freedom, and gravity makes conditions spatially nonuniform.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Write total pressure and each component in terms of suitable energy densities.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"If <i>P<sub>g</sub>=P<sub>r</sub></i>, compare material and radiation energy densities.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Predict which component grows faster under separate adiabatic compression.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"State two reasons the components may not compress independently in a real star.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-07": {
  "page": 38,
  "why": "<p><b>(a)</b> In a dilute classical mixture each translational component contributes <span class=\"fl-inline\">k_BT/2</span> in the rest frame of the gas. The same three components are available to both species.</p><span class=\"fl-display\">\\langle K_1\\rangle=\\langle K_2\\rangle=\\tfrac32 k_BT.</span><p><b>(b)</b> Solve <span class=\"fl-inline\">\\tfrac12m_i\\langle v_i^2\\rangle=\\tfrac32 k_BT</span> for the rms speed, then take the ratio.</p><span class=\"fl-display\">v_{i,\\rm rms}=\\sqrt{\\frac{3k_BT}{m_i}},</span><span class=\"fl-display\">\\frac{v_{2,\\rm rms}}{v_{1,\\rm rms}}=\\sqrt{\\frac m{9m}}=\\frac13.</span><p><b>(c)</b> Each momentum is mass times velocity. The mass ratio more than compensates for the speed difference.</p><span class=\"fl-display\">p_{i,\\rm rms}=\\sqrt{3m_i k_BT},</span><span class=\"fl-display\">\\frac{p_{2,\\rm rms}}{p_{1,\\rm rms}}=9\\left(\\frac13\\right)=3.</span><p><b>(d)</b> Elastic collisions conserve the pair’s total energy and momentum while changing each particle’s share. Repeated collisions establish a common equilibrium distribution of translational energies. Individual energy transfers continue after the net transfer between species has vanished.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use a common absolute temperature. Count three translational components. State the equal mean energies per particle.</li><li><b>Part (b), 3 points.</b> Use the mean square speed. Take the inverse square root of the mass ratio. Identify species 2 as one third as fast in rms speed.</li><li><b>Part (c), 3 points.</b> Use the rms momentum definition. Include the extra mass factor. Obtain a ratio of three for heavy to light.</li><li><b>Part (d), 3 points.</b> State a pair conservation law. Explain individual energy exchange. Describe equilibrium as zero mean transfer.</li></ul><h4>Alternative approach</h4><p>Starting with <span class=\"fl-inline\">K=p^2/(2m)</span> gives the momentum ratio first. Divide each rms momentum by its own mass to recover the speeds.</p><h4>Common errors</h4><p>A zero mean velocity in the gas frame still permits a nonzero rms speed. Equal temperatures do not set individual molecular velocities equal.</p>"
 },
 "FRQ-08": {
  "page": 39,
  "why": "<p><b>(a)</b> In the equilibrium argument, conditional on <span class=\"fl-inline\">\\mathbf V</span> and <span class=\"fl-inline\">|\\mathbf w|</span>, every direction of <span class=\"fl-inline\">\\mathbf w</span> has the same probability as its opposite. Their projections on <span class=\"fl-inline\">\\mathbf V</span> cancel in pairs. Rotating the entire system preserves <span class=\"fl-inline\">\\mathbf w\\cdot\\mathbf V</span>, so symmetry under common rotations alone cannot imply a zero average.</p><p><b>(b)</b> Distribute the dot product over the two velocities. The two mixed products are equal scalars with coefficients <span class=\"fl-inline\">m_2</span> and <span class=\"fl-inline\">-m_1</span>, giving</p><span class=\"fl-display\">\\mathbf w\\cdot \\mathbf V=\\frac{m_1v_1^2-m_2v_2^2+(m_2-m_1)\\mathbf v_1\\cdot \\mathbf v_2}{m_1+m_2}.</span><p><b>(c)</b> Independently sampled molecular velocities with zero means have <span class=\"fl-inline\">\\langle\\mathbf v_1\\cdot\\mathbf v_2\\rangle=0</span>. Average part (b), use part (a), then divide by two.</p><span class=\"fl-display\">\\tfrac12m_1\\langle v_1^2\\rangle=\\tfrac12m_2\\langle v_2^2\\rangle.</span><p>This argument concerns a representative pair in the gas. A sample restricted to actual collision events can be biased toward larger relative speeds.</p><p><b>(d)</b> Two dilute beams moving through each other with unequal drift velocities have a preferred relative direction. A typical pair can have a nonzero projection along its center-of-mass motion. One must separate organized drift from thermal motion and check local equilibrium before applying the result.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Hold the center-of-mass velocity and relative speed fixed. Pair opposite relative directions. Explain the limitation of common rotations.</li><li><b>Part (b), 3 points.</b> Retain the total mass denominator. Give both squared speeds with the correct signs. Combine the mixed terms with coefficient <span class=\"fl-inline\">m_2-m_1</span>.</li><li><b>Part (c), 3 points.</b> State the zero velocity cross-correlation. Combine the two statistical conditions. Deduce equality of mean kinetic energies.</li><li><b>Part (d), 3 points.</b> Give a concrete directed preparation. Identify a failed angular or correlation assumption. Explain the consequence for the energy comparison.</li></ul><h4>Alternative approach</h4><p>For independent Maxwell distributions at a common temperature the kinetic energy separates into <span class=\"fl-inline\">MV^2/2+\\mu w^2/2</span>, where <span class=\"fl-inline\">M=m_1+m_2</span> and <span class=\"fl-inline\">\\mu=m_1m_2/M</span>. This verifies the angular assumption for that distribution.</p><h4>Common errors</h4><p>Isotropy of either vector separately allows the two to be correlated. The dot product also need not vanish in an individual collision.</p>"
 },
 "FRQ-09": {
  "page": 40,
  "why": "<p><b>(a)</b> A partition of area <span class=\"fl-inline\">A</span> receives mean normal forces <span class=\"fl-inline\">AP_L</span> and <span class=\"fl-inline\">AP_R</span> from opposite sides. Their difference <span class=\"fl-inline\">A(P_L-P_R)</span> vanishes initially even if the two temperatures differ.</p><p><b>(b)</b> For a partition of mass <span class=\"fl-inline\">M</span> with initial speed component <span class=\"fl-inline\">V</span>, an impulse <span class=\"fl-inline\">J</span> changes its kinetic energy by</p><span class=\"fl-display\">\\Delta K=VJ+\\frac{J^2}{2M}.</span><p>Equal average impulses from opposite sides constrain the mean force but leave fluctuations and velocity–impulse correlations undetermined. A kick can set the partition moving and let it do work in a later collision on the other side.</p><p><b>(c)</b> Once thermal equilibrium is reached there is no persistent heat flow and <span class=\"fl-inline\">T_L=T_R=T</span>. For classical gases this gives <span class=\"fl-inline\">\\langle K_{\\rm tr}\\rangle=3k_BT/2</span> per molecule on each side. Different initial distribution shapes alone would not specify the initial direction of heat flow.</p><p><b>(d)</b> Estimate <span class=\"fl-inline\">m\\langle v^2\\rangle/(3k_B)</span> separately on both sides, subtracting any mean drift first. Look for agreement within sampling uncertainty over many collision times and no systematic energy drift. The partition should continue to fluctuate.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Connect force to pressure times area. Assign opposite signs. Use equal pressures to find zero mean force.</li><li><b>Part (b), 3 points.</b> Describe discrete impacts. Distinguish mean momentum flux from energy transfer. Explain how the moving object carries energy across.</li><li><b>Part (c), 3 points.</b> Identify thermal balance. Use equal temperature. Relate it to mean translational energy per molecule.</li><li><b>Part (d), 3 points.</b> Specify an observable on both sides. Describe a sustained comparison. Allow equilibrium fluctuations in the criterion.</li></ul><h4>Alternative approach</h4><p>Measure the long-time average power transferred by the partition while varying the initial temperature difference. At common equilibrium temperature the net power should vanish.</p><h4>Common errors</h4><p>A stationary mean position can signal mechanical balance even before thermal equilibrium. A single quiet interval is too short to establish either condition.</p>"
 },
 "FRQ-10": {
  "page": 41,
  "why": "<p><b>(a)</b> Using <i>N=PV/(kT)</i> gives <i>N=(1.50×10<sup>5</sup>)(2.00×10<sup>−3</sup>)/[(1.380649×10<sup>−23</sup>)(350)]=6.21×10<sup>22</sup></i>.</p><p><b>(b)</b> The molar route gives <i>n=PV/(RT)=0.103 mol</i>, and multiplying by <i>N<sub>A</sub></i> reproduces the count.</p><p><b>(c)</b> Nothing changes in the ideal model; count is fixed by the same state variables regardless of chemical identity.</p><p><b>(d)</b> Finite molecular volume, attractions, adsorption to walls, pressure calibration, temperature gradients, or leakage cause departures.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Find the molecule count.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Find amount in moles by a second route.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"If the gas is replaced by helium at unchanged <i>P,V,T</i>, what changes in count?\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"List two reasons a real measurement might depart from the ideal value.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-11": {
  "page": 41,
  "why": "<p><b>(a)</b> At one temperature, <i>v<sub>rms,Ne</sub>/v<sub>rms,Xe</sub>=√(M<sub>Xe</sub>/M<sub>Ne</sub>)</i>.</p><p><b>(b)</b> The numerical ratio is <i>√(131.3/20.2)=2.55</i>.</p><p><b>(c)</b> Equilibrium molecules have a Maxwell distribution; RMS is one moment, while the detector's measured arrival distribution can be additionally flux weighted.</p><p><b>(d)</b> Aperture selection, collisions, detector timing, and unequal temperatures are systematics. Calibrate timing with a known beam and alternate gases in the same geometry.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Derive the expected RMS-speed ratio in terms of molar masses.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Evaluate it for <i>M<sub>Ne</sub>=20.2</i> and <i>M<sub>Xe</sub>=131.3 g mol<sup>−1</sup></i>.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain why a time-of-flight detector samples a distribution rather than one speed.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Describe two systematic effects and a control.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-12": {
  "page": 42,
  "why": "<p><b>(a)</b> Use <i>P<sub>i</sub>=N<sub>i</sub>kT/V</i>: helium contributes <i>4.14×10<sup>4</sup> Pa</i>, nitrogen <i>8.28×10<sup>4</sup> Pa</i>.</p><p><b>(b)</b> Total pressure is <i>1.24×10<sup>5</sup> Pa</i>.</p><p><b>(c)</b> Each molecule has the same <i>3kT/2</i> mean translational energy, but helium's lower mass gives a larger RMS speed.</p><p><b>(d)</b> At high density, strong cross-interactions, chemical reaction, condensation, or significant nonideal wall effects make simple independent partial pressures inaccurate.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Find each partial pressure.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Find total pressure.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Compare mean translational energies and RMS speeds qualitatively.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"State when Dalton addition would fail.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-13": {
  "page": 43,
  "why": "<p><b>(a)</b> Isothermal ideal-gas behavior gives <i>P<sub>2</sub>/P<sub>1</sub>=V<sub>1</sub>/V<sub>2</sub>=3</i>.</p><p><b>(b)</b> The adiabatic ratio is <i>3<sup>5/3</sup>=6.24</i>.</p><p><b>(c)</b> Isothermal temperature is unchanged; adiabatic temperature rises by <i>3<sup>2/3</sup>=2.08</i>.</p><p><b>(d)</b> Both curves rise on compression, with the adiabatic curve steeper and above the isotherm. The magnitude of <i>∫ P dV</i> is boundary work, with sign set by convention.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Find the isothermal pressure ratio.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Find the monatomic adiabatic pressure ratio.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Compare final temperatures.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Sketch both paths qualitatively on a <i>P-V</i> plane and explain the area meaning.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-14": {
  "page": 44,
  "why": "<p><b>(a)</b> Elastic reversal transfers <i>2p<sub>x</sub></i>; immediate stopping transfers <i>p<sub>x</sub></i> for a normally incident molecule.</p><p><b>(b)</b> Thermal re-emission carries outgoing momentum drawn from the wall's temperature distribution, so net pressure requires both incident and outgoing fluxes.</p><p><b>(c)</b> A molecule reflecting from a moving wall can gain or lose kinetic energy depending on wall velocity at impact; this enables thermal exchange through piston jitter.</p><p><b>(d)</b> The simplest derivation assumes stationary, smooth, perfectly elastic walls and an isotropic equilibrium gas with negligible residence time.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Compare immediate normal impulse for elastic reflection and stopping.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Explain how later re-emission affects long-time momentum balance.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Predict how a moving wall changes molecular energy.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Identify what the ideal piston derivation assumes.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-15": {
  "page": 45,
  "why": "<p><b>(a)</b> Poisson-like relative fluctuations scale as <i>1/√(N<sub>c</sub>)</i>.</p><p><b>(b)</b> If collision count grows with time, one hundred times longer gives ten times smaller fractional fluctuations.</p><p><b>(c)</b> Mean impulse rate is proportional to <i>N<sub>c</sub></i>, while the standard deviation grows only as <i>√(N<sub>c</sub>)</i>; their ratio therefore stabilizes.</p><p><b>(d)</b> Collective flow, sound waves, repeated correlated rebounds, clustering, or detector dead time can make impacts nonindependent.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"State the expected scaling of fractional counting fluctuations.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Predict the effect of increasing averaging time by a factor of one hundred.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain why mean pressure remains finite as fluctuations shrink.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Describe one correlation that would invalidate the simple estimate.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-16": {
  "page": 46,
  "why": "<p><b>(a)</b> Write <i>PV=N<sub>molecules</sub>kT</i> and <i>PV=n<sub>mol</sub>RT</i>.</p><p><b>(b)</b> Since <i>N<sub>molecules</sub>=n<sub>mol</sub>N<sub>A</sub></i> and <i>R=N<sub>A</sub>k</i>, the right sides are equal.</p><p><b>(c)</b> Boltzmann's constant has joules per kelvin; <i>R</i> has joules per mole-kelvin. Multiplying either by the wrong count leaves an uncanceled mole unit or enormous numerical error.</p><p><b>(d)</b> Define symbols once, reserve uppercase <i>N</i> for entity count and lowercase <i>n<sub>mol</sub></i> for amount, and always attach units to constants.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Write unambiguous molecular and molar equations.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Show their equivalence.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Use dimensions to detect the mix-up.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Recommend a notation policy for a laboratory report.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-17": {
  "page": 47,
  "why": "<p><b>(a)</b> The compressibility factor <i>Z=0.75</i> is below the ideal value one, so measured pressure is lower than ideal at the same <i>N,V,T</i>.</p><p><b>(b)</b> Attractions reduce wall momentum flux because molecules pull one another inward and spend time in correlated configurations.</p><p><b>(c)</b> Finite molecular size reduces available volume and can raise pressure at sufficiently high density.</p><p><b>(d)</b> Measure <i>Z</i> over a grid of density and temperature, especially above and below the attraction scale, and fit a controlled real-gas equation rather than one point.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Interpret the dimensionless ratio relative to ideal behavior.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Give one attractive-interaction explanation.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Give one excluded-volume effect that can push in the opposite direction.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Propose measurements that separate the two effects.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-18": {
  "page": 48,
  "why": "<p><b>(a)</b> Both have <i>P=NkT/V</i> in the ideal regime, so pressures are equal.</p><p><b>(b)</b> Each whole molecule carries mean center-of-mass translational energy <i>3kT/2</i>.</p><p><b>(c)</b> The diatomic gas stores additional rotational energy and therefore has greater internal energy at the same temperature if those modes are active.</p><p><b>(d)</b> Calorimetry measures energy required per temperature change and exposes internal degrees; pressure at fixed state variables reflects only translational momentum flux.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Compare pressures.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Compare translational center-of-mass energies.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Compare total internal energies qualitatively.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Explain what calorimetry would reveal that a pressure measurement alone does not.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-19": {
  "page": 49,
  "why": "<p><b>(a)</b> The isotropic cavity gives <i>P=u/3</i>.</p><p><b>(b)</b> For a unidirectional vacuum beam, <i>I=uc</i>; absorption gives <i>P=I/c=u</i>.</p><p><b>(c)</b> Perfect normal reflection reverses momentum, giving <i>P=2I/c=2u</i>.</p><p><b>(d)</b> Pressure is a tensorial momentum-flux effect. Isotropic, incident, transmitted, absorbed, and reflected fields carry different normal momentum balances despite equal scalar energy density.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Find cavity pressure.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Relate beam intensity to energy density and find absorbed pressure.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Find reflected-beam pressure.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Explain why energy density alone is insufficient without angular and boundary information.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-20": {
  "page": 50,
  "why": "<p><b>(a)</b> Wall collisions give <i>P=nmmean(v<sub>x</sub><sup>2</sup>)</i>.</p><p><b>(b)</b> Equipartition gives <i>mmean(v<sub>x</sub><sup>2</sup>)/2=kT/2</i>, hence <i>mmean(v<sub>x</sub><sup>2</sup>)=kT</i>.</p><p><b>(c)</b> Therefore <i>P=(N/V)kT</i>, or <i>PV=NkT</i>.</p><p><b>(d)</b> Units are energy per volume, equal to pascals. At fixed <i>N,V</i>, pressure tends to zero as classical <i>T→0</i>; at fixed <i>T,V</i>, doubling particle count doubles pressure.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> wall-flux principle; correct component formula; interpretation.</li><li><b>(b), 3 points:</b> equipartition relation; substitution; component-energy result.</li><li><b>(c), 3 points:</b> number-density substitution; ideal-gas equation; physical meaning.</li><li><b>(d), 3 points:</b> units; classical low-temperature limit; particle-number limit.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent algebra, a graph preserving the assumptions, or a normalized statistical derivation earns credit. A simulation may replace an analytic step if it demonstrates the relation and includes a convergence or limiting check.</p><h4>Common errors</h4><p>Common errors include confusing a velocity component with speed, reversing a density ratio, dropping the wall-flux factor, or treating an ensemble mean as every molecule's value. Correct the first invalid step. For transfer, change one assumption and name the altered equation, surviving trend, and new measurement.</p>"
 }
});
