Feynman.add('1-40', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 3,
  "why": "<p>The lower face of a slab pushes up with pressure <span class=\"fl-inline\">P</span> and the upper face pushes down with <span class=\"fl-inline\">P+dP</span>. Balancing their difference against the slab’s weight per unit area gives</p><span class=\"fl-display\">-dP=mgn\\,dh.</span>",
  "other": {
   "B": "<p>This would make the upper face push harder than the lower one, adding a downward force to the weight.</p>",
   "C": "<p>Equal pressures on both faces leave the slab’s weight unbalanced.</p>",
   "D": "<p>Temperature is constant here. Also, force times temperature lacks the units of pressure.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>At fixed <span class=\"fl-inline\">T</span>, substitute <span class=\"fl-inline\">dP=kT\\,dn</span> into hydrostatic balance. Integrate with <span class=\"fl-inline\">n(0)=n_0</span> and constant <span class=\"fl-inline\">g</span> to obtain</p><span class=\"fl-display\">\\ln\\frac{n(h)}{n_0}=-\\frac{mgh}{kT}.</span><p>The density decreases as the gravitational energy increases.</p>",
  "other": {
   "A": "<p>A positive exponent puts the highest density at the greatest gravitational energy.</p>",
   "B": "<p>This predicts zero density at the reference level, where the density should be <span class=\"fl-inline\">n_0</span>.</p>",
   "C": "<p>A finite density in nonzero gravity needs a downward pressure gradient in the upward coordinate.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 4,
  "why": "<p>The scale height <span class=\"fl-inline\">H</span> is the rise that reduces the density by a factor <span class=\"fl-inline\">e</span>. Setting <span class=\"fl-inline\">mgH=kT</span> makes the exponent <span class=\"fl-inline\">-1</span>. Energy divided by force is a length.</p>",
  "other": {
   "A": "<p>This is the coefficient of height in the exponent, with units of inverse length.</p>",
   "C": "<p>This would shrink the scale height on heating. It also leaves two powers of inverse temperature in the units.</p>",
   "D": "<p>A greater molecular mass would increase this expression, although lifting each molecule then costs more energy.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 5,
  "why": "<p>The density ratio at two fixed heights contains <span class=\"fl-inline\">e^{-mg\\Delta h/(kT)}</span>. Heating brings this ratio closer to one. Doubling the absolute temperature doubles <span class=\"fl-inline\">H=kT/(mg)</span> at fixed <span class=\"fl-inline\">g</span>.</p>",
  "other": {
   "A": "<p>A thinner atmosphere would have a steeper logarithmic gradient. Its magnitude <span class=\"fl-inline\">mg/(kT)</span> falls as the gas warms.</p>",
   "B": "<p>The gravitational energy difference is fixed, but its size relative to <span class=\"fl-inline\">kT</span> changes.</p>",
   "D": "<p>At positive <span class=\"fl-inline\">T</span> the exponential has a nonzero tail at every finite height.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 5,
  "why": "<p>At a given height the energy cost <span class=\"fl-inline\">mgh</span> is greater for a heavier molecule. In diffusive equilibrium under constant gravity,</p><span class=\"fl-display\">\\frac{H_2}{H_1}=\\frac{m_1}{m_2}.</span><p>A species twice as massive has half the scale height.</p>",
  "other": {
   "A": "<p>At the same <span class=\"fl-inline\">T</span> the lighter species can rise farther before gaining energy <span class=\"fl-inline\">kT</span>.</p>",
   "B": "<p>A well-mixed gas can maintain nearly fixed fractions through stirring. Diffusive equilibrium permits separation by mass.</p>",
   "C": "<p>Internal states independent of height have the same statistical weight at both levels and cancel in the density ratio.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 6,
  "why": "<p>Each isothermal layer of fixed composition and nearly constant gravity can have its own approximate scale height. Varying temperature or mean molecular mass changes the pressure slope</p><span class=\"fl-display\">\\frac{d\\ln P}{dh}=-\\frac{\\bar m g}{kT}.</span><p>Vertical mixing can also prevent diffusive separation of the species.</p>",
  "other": {
   "A": "<p>Even a small molecular weight produces a measurable gradient over a sufficiently large height.</p>",
   "C": "<p>Balance requires the pressure difference to support the weight of each layer.</p>",
   "D": "<p>One constant enters at every altitude. Adjusting it would rescale the slope everywhere without explaining variations between layers.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 6,
  "why": "<p>Mechanical equilibrium gives <span class=\"fl-inline\">kT\\,dn=nF\\,dx</span> at constant <span class=\"fl-inline\">T</span>. With <span class=\"fl-inline\">F=-dU/dx</span>, integration yields</p><span class=\"fl-display\">\\frac{n(x)}{n(x_0)}=e^{-[U(x)-U(x_0)]/(kT)}.</span><p>The lower potential therefore attracts the larger equilibrium density.</p>",
  "other": {
   "B": "<p>This puts more particles at higher potential energy and reverses the equilibrium density gradient.</p>",
   "C": "<p>Changing the arbitrary zero of <span class=\"fl-inline\">U</span> would change density ratios and could give negative densities.</p>",
   "D": "<p>A stable potential minimum has zero force and can have the largest density.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 7,
  "why": "<p>A shift <span class=\"fl-inline\">E_i\\mapsto E_i+C</span> multiplies every weight by the same factor <span class=\"fl-inline\">e^{-C/(kT)}</span>. The partition sum acquires that factor too, so it cancels from every normalized probability.</p>",
  "other": {
   "B": "<p>Relative populations depend on energy differences. Subtracting two shifted energies eliminates <span class=\"fl-inline\">C</span>.</p>",
   "C": "<p>A choice of energy zero exchanges no heat and leaves the temperature unchanged.</p>",
   "D": "<p>If <span class=\"fl-inline\">E_j&gt;E_i</span> then <span class=\"fl-inline\">E_j+C&gt;E_i+C</span> for the same shift.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 7,
  "why": "<p>Divide the upper-state weight by the lower-state weight. The normalization cancels, leaving</p><span class=\"fl-display\">\\frac{p_u}{p_l}=e^{-(E_u-E_l)/(kT)}.</span><p>A positive gap of <span class=\"fl-inline\">kT</span> gives a ratio <span class=\"fl-inline\">1/e</span>, smaller than one.</p>",
  "other": {
   "A": "<p>This is the inverse ratio and predicts the upper state is favored at positive temperature.</p>",
   "C": "<p>A vanishing gap should give equal probabilities, whereas this expression tends to zero.</p>",
   "D": "<p>Equal populations occur in the zero-gap or infinite-temperature limit. A positive gap at finite positive temperature suppresses the upper state.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 8,
  "why": "<p>Each state contributes a positive relative weight. Dividing by their sum gives a probability distribution,</p><span class=\"fl-display\">Z=\\sum_i e^{-E_i/(kT)},\\qquad p_i=\\frac{e^{-E_i/(kT)}}{Z}.</span><p>Summing the normalized probabilities gives <span class=\"fl-inline\">Z/Z=1</span>.</p>",
  "other": {
   "A": "<p>A common choice of reference energy can set one level to zero while leaving all the gaps.</p>",
   "C": "<p>Both the weights and the sum generally depend on temperature. The relative populations change on heating.</p>",
   "D": "<p>All accessible states enter the sum. At low temperature the lowest levels contribute most.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 9,
  "why": "<p>The energy <span class=\"fl-inline\">E</span> labels a level shared by <span class=\"fl-inline\">g</span> different states. Add their probabilities to obtain</p><span class=\"fl-display\">p(E)=\\sum_{j=1}^{g}\\frac{e^{-E/(kT)}}{Z}=\\frac{g e^{-E/(kT)}}{Z}.</span><p>Two states at exactly the same energy contribute twice the single-state weight.</p>",
  "other": {
   "A": "<p>Multiplying <span class=\"fl-inline\">E</span> by <span class=\"fl-inline\">g</span> treats alternative states as if the system had to occupy them all at once.</p>",
   "C": "<p>This reduces the population as the number of equal-energy possibilities increases.</p>",
   "D": "<p>This would diverge when the chosen energy zero coincides with the level.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 9,
  "why": "<p>The exponential has a power series beginning <span class=\"fl-inline\">1+x+x^2/2</span>. Its terms must have compatible units. In <span class=\"fl-inline\">x=-E/(kT)</span> the joules cancel because <span class=\"fl-inline\">k</span> is energy per kelvin.</p>",
  "other": {
   "A": "<p>Energy is the numerator. It must be divided by the thermal energy to enter the exponential.</p>",
   "B": "<p><span class=\"fl-inline\">E/k</span> has units of kelvin. Dividing once more by <span class=\"fl-inline\">T</span> removes those units.</p>",
   "C": "<p>Force times displacement can supply an energy change. A force alone has the wrong dimensions.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 10,
  "why": "<p>At fixed <span class=\"fl-inline\">T</span> the equilibrium condition is <span class=\"fl-inline\">kT\\,d\\ln n=\\mathbf F\\cdot d\\mathbf r</span>. Return to the starting point along a closed loop. A positive, single-valued density requires</p><span class=\"fl-display\">kT\\oint d\\ln n=0.</span><p>Nonzero loop work contradicts this condition. A driven steady flow could still have a time-independent density.</p>",
  "other": {
   "B": "<p>The force already carries directional information. The problem arises on integrating around a loop at fixed scalar temperature.</p>",
   "C": "<p>Inserting a zero into a positive Boltzmann density would require a singular potential and would leave the work inconsistency unresolved.</p>",
   "D": "<p>A gas can have positive pressure during circulation. The obstruction concerns equilibrium force balance.</p>"
  }
 },
 "MCQ-14": {
  "answer": "A",
  "page": 10,
  "why": "<p>Put <span class=\"fl-inline\">x=\\Delta E/(kT)</span>. For a fixed gap and high <span class=\"fl-inline\">T</span>, <span class=\"fl-inline\">x</span> is small and</p><span class=\"fl-display\">\\frac{p_u}{p_l}=e^{-x}\\simeq 1-x.</span><p>The upper level is still slightly less populated at finite positive temperature.</p>",
  "other": {
   "B": "<p>A very large lower-to-upper ratio requires <span class=\"fl-inline\">\\Delta E\\gg kT</span>, the opposite limit.</p>",
   "C": "<p>Each level retains a positive weight at finite temperature. Other levels can dilute both probabilities without changing this ratio.</p>",
   "D": "<p>The two levels have the same multiplicity, so there is no factor two when the Boltzmann factors approach equality.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 11,
  "why": "<p>For fixed <span class=\"fl-inline\">\\Delta E&gt;0</span>, the ratio of the excited-state weight to the ground-state weight is <span class=\"fl-inline\">e^{-\\Delta E/(kT)}</span>. At <span class=\"fl-inline\">kT=\\Delta E/10</span> this is already about <span class=\"fl-inline\">4.54\\times10^{-5}</span>.</p>",
  "other": {
   "A": "<p>Raising the energy lowers its Boltzmann weight at positive temperature.</p>",
   "C": "<p>Equal populations require a negligible gap relative to <span class=\"fl-inline\">kT</span>. Cooling makes the gap more significant.</p>",
   "D": "<p>An exponential approaches zero from above and cannot produce a negative probability.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 11,
  "why": "<p>Bringing the molecules closer on the repulsive side of the well raises the energy sharply. Here <span class=\"fl-inline\">dU/dr&lt;0</span>, so the radial force <span class=\"fl-inline\">-dU/dr</span> points toward larger separation. At the minimum the force vanishes.</p>",
  "other": {
   "A": "<p>A purely attractive force would lower the potential as the molecules approach.</p>",
   "C": "<p>The derivative at a smooth minimum is zero. Repulsion appears on the small-separation side.</p>",
   "D": "<p>A constant added to <span class=\"fl-inline\">U</span> leaves its slope unchanged, so it cannot create a steep rise.</p>"
  }
 },
 "MCQ-17": {
  "answer": "D",
  "page": 12,
  "why": "<p>Suppose binding lowers the energy by <span class=\"fl-inline\">\\epsilon&gt;0</span>. With fixed counts <span class=\"fl-inline\">g_b,g_f</span> of bound and free configurations in a two-energy model,</p><span class=\"fl-display\">\\frac{p_b}{p_f}=\\frac{g_b}{g_f}e^{\\epsilon/(kT)}.</span><p>Cooling enlarges the exponential advantage even if free configurations are more numerous.</p>",
  "other": {
   "A": "<p>The distribution of kinetic energies narrows as the temperature falls. Individual molecules keep moving at finite <span class=\"fl-inline\">T</span>.</p>",
   "B": "<p>The same attractive well can be used at both temperatures. The ratio of its depth to <span class=\"fl-inline\">kT</span> changes.</p>",
   "C": "<p>The number of configurations multiplies each weight and can strongly favor the unbound phase.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 13,
  "why": "<p>An escaping molecule must reach the surface moving outward and do work against its neighbors’ attraction. Increasing the escape energy by <span class=\"fl-inline\">kT</span> reduces a simple Boltzmann escape factor by <span class=\"fl-inline\">e^{-1}</span>, even at fixed temperature.</p>",
  "other": {
   "A": "<p>A stationary molecule cannot cross the surface without receiving energy and outward momentum.</p>",
   "B": "<p>Deep, strongly bound molecules have more interactions to escape and must first reach the interface.</p>",
   "D": "<p>A distribution of molecular energies makes evaporation possible even when the mean energy is below the escape threshold.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 13,
  "why": "<p>In a simple energy-selection model let <span class=\"fl-inline\">N</span> molecules have average energy <span class=\"fl-inline\">\\bar E</span>. Remove one carrying <span class=\"fl-inline\">E_{\\rm out}&gt;\\bar E</span>. The change of the remaining mean is</p><span class=\"fl-display\">\\bar E'-\\bar E=\\frac{\\bar E-E_{\\rm out}}{N-1}&lt;0.</span><p>In a liquid, escape also costs binding energy. With no incoming heat, collisions redistribute the remaining energy at a lower temperature.</p>",
  "other": {
   "A": "<p>Kinetic energy in this model is <span class=\"fl-inline\">mv^2/2\\ge0</span>. Binding can make potential energy negative.</p>",
   "C": "<p>The energy needed to overcome cohesion comes from the liquid if the surroundings supply none.</p>",
   "D": "<p>Collisions are what restore a thermal distribution after the most energetic molecules have preferentially left.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 14,
  "why": "<p>Even for pair forces the total energy can involve every separation,</p><span class=\"fl-display\">U=\\sum_{i&lt;j}u(|\\mathbf r_i-\\mathbf r_j|).</span><p>Moving one molecule changes many terms. The Boltzmann weight therefore couples the coordinates in the integral for a measurable average.</p>",
  "other": {
   "B": "<p>The potential energy inside the exponential varies as the configuration changes.</p>",
   "C": "<p>The pairs <span class=\"fl-inline\">(1,2)</span> and <span class=\"fl-inline\">(1,3)</span> share molecule 1. Their coordinates cannot generally be integrated independently.</p>",
   "D": "<p>Many geometries share the same energy. A distribution over configurations is needed to infer pair correlations.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 14,
  "why": "<p>Its density is proportional to <span class=\"fl-inline\">e^{-mv_x^2/(2kT)}</span>. The decisive check is: Boltzmann kinetic energy yields a normal component distribution.</p>"
 },
 "MCQ-22": {
  "answer": "C",
  "page": 15,
  "why": "<p>Many velocity vectors share the same speed; the shell state count grows with radius squared. The decisive check is: distinguish a component distribution from a radial speed distribution.</p>"
 },
 "MCQ-23": {
  "answer": "A",
  "page": 16,
  "why": "<p>Although the Boltzmann factor is largest at zero, the velocity-space shell factor <i>v<sup>2</sup></i> vanishes there. The decisive check is: include density of states when converting variables.</p>"
 },
 "MCQ-24": {
  "answer": "B",
  "page": 16,
  "why": "<p>The positive high-speed tail raises the mean and raises the square-weighted RMS still further. The decisive check is: know which statistic weights the tail most.</p>"
 },
 "MCQ-25": {
  "answer": "C",
  "page": 17,
  "why": "<p>Differentiating the Maxwell speed density locates its peak. The decisive check is: do not confuse peak, mean, and RMS formulas.</p>"
 },
 "MCQ-26": {
  "answer": "B",
  "page": 17,
  "why": "<p>Equipartition gives <i>mmean(v<sup>2</sup>)/2=3kT/2</i>. The decisive check is: take the square root after finding mean square.</p>"
 },
 "MCQ-27": {
  "answer": "C",
  "page": 18,
  "why": "<p>Crossing rate contains a factor of the normal component, so fast outward molecules are sampled more often. The decisive check is: flux distributions are speed weighted.</p>"
 },
 "MCQ-28": {
  "answer": "D",
  "page": 19,
  "why": "<p>A continuous density has units and probability comes from area or volume under it. The decisive check is: distinguish density from probability.</p>"
 },
 "MCQ-29": {
  "answer": "C",
  "page": 19,
  "why": "<p>Each independent quadratic term contributes half the thermal energy scale. The decisive check is: count terms in the Hamiltonian, not names of coordinates.</p>"
 },
 "MCQ-30": {
  "answer": "C",
  "page": 20,
  "why": "<p>Three active translational quadratic terms give <i>f=3</i> and <i>1+2/f=5/3</i>. The decisive check is: connect heat-capacity ratio to active degrees.</p>"
 },
 "MCQ-31": {
  "answer": "A",
  "page": 20,
  "why": "<p>Three translation plus two rotational kinetic terms yield <i>f=5</i>. The decisive check is: rotation about the molecular axis is neglected for point nuclei.</p>"
 },
 "MCQ-32": {
  "answer": "B",
  "page": 21,
  "why": "<p>Using <i>f=5</i> in <i>γ=1+2/f</i> gives <i>1.40</i>. The decisive check is: compute gamma after counting active degrees.</p>"
 },
 "MCQ-33": {
  "answer": "C",
  "page": 21,
  "why": "<p>A harmonic mode has momentum-squared and displacement-squared energy, totaling <i>kT</i> classically. The decisive check is: vibration contributes two quadratic terms.</p>"
 },
 "MCQ-34": {
  "answer": "A",
  "page": 22,
  "why": "<p>The single vibration adds two quadratic terms to the rigid molecule's five. The decisive check is: distinguish one mode from one quadratic term.</p>"
 },
 "MCQ-35": {
  "answer": "D",
  "page": 23,
  "why": "<p>Observed <i>γ</i> varied with temperature and often resembled fewer active modes. The decisive check is: a theorem under classical assumptions conflicted with experiment.</p>"
 },
 "MCQ-36": {
  "answer": "D",
  "page": 23,
  "why": "<p>Excited-state Boltzmann factors become exponentially small when <i>Δ E/(kT)</i> is large. The decisive check is: compare discrete spacing to thermal energy.</p>"
 },
 "MCQ-37": {
  "answer": "A",
  "page": 24,
  "why": "<p>Quantization fixes energy spacing by the oscillator frequency, independent of temperature. The decisive check is: do not replace spectral spacing with mean thermal energy.</p>"
 },
 "MCQ-38": {
  "answer": "B",
  "page": 24,
  "why": "<p>Changing temperature barely changes its mean energy while the system stays near the ground state. The decisive check is: heat capacity measures an energy derivative.</p>"
 },
 "MCQ-39": {
  "answer": "D",
  "page": 25,
  "why": "<p>Many levels are populated and the discrete sum approaches a classical continuum result. The decisive check is: quantum theory contains the classical limit.</p>"
 },
 "MCQ-40": {
  "answer": "A",
  "page": 26,
  "why": "<p>Only quantized spacing grows with frequency and suppresses occupation at low temperature. The decisive check is: changing a classical parameter does not evade equipartition.</p>"
 },
 "MCQ-41": {
  "answer": "D",
  "page": 26,
  "why": "<p>The density of modes grows without bound while classical equipartition fails to suppress large frequency. The decisive check is: the same overactive-mode logic extends beyond molecules.</p>"
 },
 "MCQ-42": {
  "answer": "A",
  "page": 27,
  "why": "<p>Boltzmann suppression turns off modes whose first accessible excitation is too costly. The decisive check is: discrete energies regulate mode participation.</p>"
 },
 "MCQ-43": {
  "answer": "D",
  "page": 27,
  "why": "<p>Maxwell recognized that equipartition contradicted known heat-capacity ratios despite kinetic theory's other successes. The decisive check is: treat anomalies as evidence about assumptions.</p>"
 },
 "MCQ-44": {
  "answer": "D",
  "page": 28,
  "why": "<p>The exponent decreases by one. The decisive check is: translate energy changes directly into weight ratios.</p>"
 },
 "MCQ-45": {
  "answer": "A",
  "page": 28,
  "why": "<p>Since <i>mean(x<sup>2</sup>)=kT/κ</i>, RMS width scales as <i>κ<sup>−1/2</sup></i>. The decisive check is: distinguish variance from standard deviation.</p>"
 },
 "MCQ-46": {
  "answer": "D",
  "page": 29,
  "why": "<p>Each characteristic speed is proportional to <i>√(T/m)</i>. The decisive check is: take the square root of temperature ratios.</p>"
 },
 "MCQ-47": {
  "answer": "C",
  "page": 30,
  "why": "<p>Equilibrium level population balances energetic suppression against number of available microstates. The decisive check is: energy alone is not population when degeneracies differ.</p>"
 },
 "MCQ-48": {
  "answer": "B",
  "page": 30,
  "why": "<p>A system may have the same equilibrium distribution but different relaxation times under different dynamics. The decisive check is: do not infer timescale from a static distribution.</p>"
 },
 "MCQ-49": {
  "answer": "C",
  "page": 31,
  "why": "<p>When <i>U/(kT)</i> varies little, the exponential weight is nearly constant. The decisive check is: compare potential differences, not absolute energy zero.</p>"
 },
 "MCQ-50": {
  "answer": "C",
  "page": 31,
  "why": "<p>Normalization factorizes, leaving the universal kinetic exponential for velocities. The decisive check is: separability explains independence of distributions.</p>"
 },
 "FRQ-01": {
  "page": 32,
  "why": "<p><b>(a)</b> For upward coordinate <i>h</i>, the pressure difference supports slab weight: <i>dP=-mgn dh</i>.</p><p><b>(b)</b> At constant <i>T</i>, <i>P=nkT</i> gives <i>kT dn=-mgn dh</i>, or <i>dln n/dh=-mg/(kT)</i>.</p><p><b>(c)</b> Integration yields <i>n=n<sub>0</sub>e<sup>−h/H</sup></i> with <i>H=kT/(mg)</i>.</p><p><b>(d)</b> Real atmospheres have variable temperature and gravity, multiple species, turbulent mixing, winds, chemistry, escape, and possible nonideal behavior.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Write hydrostatic balance for a thin horizontal slab.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Use the local ideal-gas law to obtain a differential equation for density.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Integrate and identify the scale height.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"State four limitations for a planetary atmosphere.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-02": {
  "page": 33,
  "why": "<p><b>(a)</b> Because <i>H ∝ 1/g</i>, <i>H<sub>B</sub>/H<sub>A</sub>=1/0.40=2.5</i>.</p><p><b>(b)</b> At a common height the exponent magnitude is smaller on B, so <i>n<sub>B</sub>(h)/n<sub>B</sub>(0)</i> is larger than the corresponding normalized ratio on A.</p><p><b>(c)</b> Doubling temperature doubles <i>H<sub>B</sub></i>, making the profile still more extended.</p><p><b>(d)</b> Atmospheric escape involves a velocity tail, changing gravity, collisions, exosphere physics, and replenishment; a local isothermal scale height is not a complete loss model.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Compare scale heights.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Compare density ratios at a common physical height.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Predict the effect of doubling temperature on planet B.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Explain why escape cannot be decided from scale height alone.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-03": {
  "page": 34,
  "why": "<p><b>(a)</b> Let <i>q=e<sup>−ε/(kT)</sup></i>. Then <i>Z=1+q+q<sup>2</sup></i>.</p><p><b>(b)</b> The probabilities are <i>P<sub>0</sub>=1/Z</i>, <i>P<sub>1</sub>=q/Z</i>, and <i>P<sub>2</sub>=q<sup>2</sup>/Z</i>.</p><p><b>(c)</b> The mean is <i>mean(E)=ε(q+2q<sup>2</sup>)/(1+q+q<sup>2</sup>)</i>.</p><p><b>(d)</b> As <i>T→0</i>, <i>q→0</i> and the ground state dominates. As <i>T→∞</i>, <i>q→1</i>, probabilities approach one third and mean energy approaches <i>ε</i>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Write the partition sum.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Write all normalized probabilities.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Find the mean energy.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Give high- and low-temperature limits.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-04": {
  "page": 35,
  "why": "<p><b>(a)</b> The ratio is <i>(10/2)e<sup>−0.060/0.02585</sup>=0.491</i>.</p><p><b>(b)</b> With only two levels, excited fraction is <i>0.491/(1+0.491)=0.329</i>.</p><p><b>(c)</b> Equality requires <i>5e<sup>−Δ E/(kT)</sup>=1</i>, so <i>T=Δ E/[kln5]≈433 K</i>.</p><p><b>(d)</b> Energy favors the ground level; multiplicity favors the excited level. Temperature sets how strongly the energy penalty competes with the count of states.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Find the total excited-to-ground population ratio.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Find the fraction in the excited level.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Find the temperature at which total level populations are equal.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Explain the roles of energy and degeneracy.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-05": {
  "page": 36,
  "why": "<p><b>(a)</b> Integration gives <i>∮ dln n=W<sub>0</sub>/(kT)</i>.</p><p><b>(b)</b> The left side must be zero when returning to the same point, whereas the right side is nonzero, so no equilibrium Boltzmann density satisfies the equation.</p><p><b>(c)</b> The force continually supplies or removes work around cycles, so detailed equilibrium is impossible.</p><p><b>(d)</b> A driven nonequilibrium steady state can have circulating probability or particle current, balanced by dissipation to a reservoir; it is not described by a zero-current equilibrium weight.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Integrate the equation once around the ring.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Explain the contradiction with single-valued density.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"State the physical implication.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Describe one way a steady state could still exist.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-06": {
  "page": 37,
  "why": "<p><b>(a)</b> Boltzmann's law gives <i>n(x) ∝ </i><span class=\"fl-inline\">e^{-\\kappa x^2/(2kT)}</span>.</p><p><b>(b)</b> The normalized density is <i>√(κ/(2π kT))</i><span class=\"fl-inline\">e^{-\\kappa x^2/(2kT)}</span>.</p><p><b>(c)</b> The variance is <i>kT/κ</i>, so <i>x<sub>rms</sub>=√(kT/κ)</i>.</p><p><b>(d)</b> Doubling temperature multiplies RMS width by <i>√(2)</i>; quadrupling stiffness halves it. Applying both gives width factor <i>1/√(2)</i>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Write the unnormalized density.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Normalize it.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Find the RMS displacement.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Predict changes under doubling <i>T</i> and quadrupling <i>κ</i>.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-07": {
  "page": 38,
  "why": "<p><b>(a)</b> At <i>350 K</i>, <i>kT=0.0302 eV</i>, so <span class=\"fl-inline\">e^{-E_b /(kT)}</span><i>=9.2×10<sup>−6</sup></i>.</p><p><b>(b)</b> At <i>400 K</i>, the factor is <i>e<sup>−0.35/0.03447</sup>=3.89×10<sup>−5</sup></i>, about <i>4.2</i> times larger.</p><p><b>(c)</b> Escape preferentially removes molecules with above-average energy; collisions then re-equilibrate the remainder at lower mean energy unless heat enters.</p><p><b>(d)</b> Surface orientation, collision frequency, entropy, density of states, quantum interactions, return condensation, vapor transport, and the distribution's velocity prefactor are omitted.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Estimate the Boltzmann suppression factor.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Predict the factor change if temperature rises to <i>400 K</i>.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain evaporative cooling.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"List effects omitted by this one-factor estimate.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-08": {
  "page": 39,
  "why": "<p><b>(a)</b> The local energy-weight ratio is <i>e<sup>ε/(kT)</sup></i>.</p><p><b>(b)</b> For <i>ε=4kT</i>, the factor is <i>e<sup>4</sup>=54.6</i>.</p><p><b>(c)</b> A radial probability also includes a geometric state-count factor proportional to <i>r<sup>2</sup></i>, and a many-particle environment changes available configurations.</p><p><b>(d)</b> Strong low-energy preference promotes association and dense phases, but phase coexistence requires collective free-energy and chemical-potential analysis, not one isolated pair.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Compare Boltzmann weights at <i>r<sub>0</sub></i> and infinity.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Evaluate the ratio for <i>ε=4kT</i>.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain why the probability density need not peak exactly according to energy alone in three dimensions.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Connect the result to condensation while naming a limitation.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-09": {
  "page": 40,
  "why": "<p><b>(a)</b> The density is <i>f(v<sub>x</sub>)=C </i><span class=\"fl-inline\">e^{-mv_x^2/(2kT)}</span>.</p><p><b>(b)</b> Gaussian normalization gives <i>C=√(m/(2π kT))</i>.</p><p><b>(c)</b> Symmetry gives <i>mean(v<sub>x</sub>)=0</i>, while equipartition or Gaussian integration gives <i>mean(v<sub>x</sub><sup>2</sup>)=kT/m</i>.</p><p><b>(d)</b> Collisions redistribute velocities while conserving total energy and respecting detailed balance; the Maxwell distribution is stationary under that exchange, though collisions establish it dynamically.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Write its Boltzmann form.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Normalize it using the Gaussian integral.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Find its mean and variance.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Explain why collisions do not alter the equilibrium form.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-10": {
  "page": 40,
  "why": "<p><b>(a)</b> The joint density is <i>(m/(2π kT))<sup>3/2</sup></i><span class=\"fl-inline\">e^{-mv^2/(2kT)}</span>.</p><p><b>(b)</b> A spherical shell has volume <i>4π v<sup>2</sup>dv</i>, so <i>F(v)=4π(m/(2π kT))<sup>3/2</sup>v<sup>2</sup></i><span class=\"fl-inline\">e^{-mv^2/(2kT)}</span>.</p><p><b>(c)</b> The stated constant integrates the distribution from zero to infinity to one.</p><p><b>(d)</b> The shell factor grows as <i>v<sup>2</sup></i> from zero, while the energy exponential decays at large speed. Their product peaks at an intermediate value.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Write the joint velocity density.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Convert to a speed density using spherical velocity coordinates.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Normalize or state the normalization constant.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Explain the competing factors that create a nonzero peak.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-11": {
  "page": 41,
  "why": "<p><b>(a)</b> <i>v<sub>mp</sub>=√(2kT/m)=487 m s<sup>−1</sup></i>.</p><p><b>(b)</b> <i>mean(v)=√(8kT/(π m))=550 m s<sup>−1</sup></i>.</p><p><b>(c)</b> <i>v<sub>rms</sub>=√(3kT/m)=597 m s<sup>−1</sup></i>.</p><p><b>(d)</b> The high-speed tail pulls the ordinary mean above the mode and weights the squared-speed mean even more strongly, so <i>v<sub>mp</sub>&lt;mean(v)&lt;v<sub>rms</sub></i>.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Calculate most-probable speed.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Calculate mean speed.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Calculate RMS speed.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Explain and verify their ordering.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-12": {
  "page": 42,
  "why": "<p><b>(a)</b> In a fixed interval, faster normal velocities draw candidates from a thicker slab <i>v<sub>x</sub>dt</i>, so their crossing rate is proportionally larger.</p><p><b>(b)</b> For <i>v<sub>x</sub>&gt;0</i>, the flux density is proportional to <i>v<sub>x</sub> f(v<sub>x</sub>,v<sub>y</sub>,v<sub>z</sub>)</i>; angular integration similarly adds speed weighting to a beam distribution.</p><p><b>(c)</b> The effusing population is biased faster because high outward normal speeds cross more frequently.</p><p><b>(d)</b> Chop the beam and measure arrival times over known distance. Correct for detector efficiency, aperture size versus mean free path, angular acceptance, and collisions downstream.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Explain why crossing flux is weighted by positive <i>v<sub>x</sub></i>.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Write the qualitative flux distribution from the bulk velocity density.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Predict whether the effusing sample is faster or slower on average than the bulk.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Design a time-of-flight test and list two corrections.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-13": {
  "page": 43,
  "why": "<p><b>(a)</b> Three translational terms give <i>U=3nRT/2</i>, so molar <i>C<sub>V</sub>=3R/2</i>.</p><p><b>(b)</b> At constant volume, <i>Q=Δ U=n(3R/2)Δ T=2(1.5)(8.314)(50)=1.25×10<sup>3</sup> J</i>.</p><p><b>(c)</b> <i>C<sub>P</sub>=C<sub>V</sub>+R=5R/2</i>, and <i>γ=C<sub>P</sub>/C<sub>V</sub>=5/3</i>.</p><p><b>(d)</b> At very low temperature, quantum statistics and level spacing matter; at high density, interactions matter; electronic excitation or ionization can add energy storage at high temperature.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Derive molar <i>C<sub>V</sub></i> from equipartition.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Calculate added heat.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Find <i>C<sub>P</sub></i> and <i>γ</i>.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"State when these classical values may fail.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-14": {
  "page": 44,
  "why": "<p><b>(a)</b> Translation only has <i>f=3</i>, so <i>γ=1+2/3=5/3</i>.</p><p><b>(b)</b> Adding two rotational quadratic kinetic terms gives <i>f=5</i>, so <i>γ=7/5=1.40</i>.</p><p><b>(c)</b> One vibration adds kinetic and potential terms, giving <i>f=7</i>, so <i>γ=9/7≈1.286</i>.</p><p><b>(d)</b> Quantum freeze-out can produce the sequence: translation at lowest relevant temperatures, rotation activates next, and higher-spaced vibration activates later, lowering <i>γ</i> in stages rather than keeping one classical value.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Count <i>f</i> and <i>γ</i> for translation only.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Count them with two rotations active.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Count them with one harmonic vibration also active.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Compare the trend with temperature-dependent measurements.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-15": {
  "page": 45,
  "why": "<p><b>(a)</b> With <i>x=Δ/(kT)</i>, <i>P<sub>1</sub>=e<sup>−x</sup>/(1+e<sup>−x</sup>)=1/(e<sup>x</sup>+1)</i>.</p><p><b>(b)</b> Mean energy is <i>mean(E)=Δ/(e<sup>Δ/(kT)</sup>+1)</i>.</p><p><b>(c)</b> At low <i>T</i>, excitation and the derivative of energy are exponentially small. At very high <i>T</i>, populations approach one half and mean energy saturates, so heat capacity again tends toward zero.</p><p><b>(d)</b> The strongest change occurs when <i>kT</i> is of order <i>Δ</i>; it is a broad crossover, not an abrupt threshold.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Write the excited-state probability.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Write mean energy.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain low- and high-temperature heat-capacity behavior.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Estimate the crossover condition.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-16": {
  "page": 46,
  "why": "<p><b>(a)</b> <i>hf=(4.136×10<sup>−15</sup> eV s)(6.0×10<sup>13</sup> s<sup>−1</sup>)=0.248 eV</i>.</p><p><b>(b)</b> At room temperature <i>kT=0.02585 eV</i>, so the ratio in the exponent is <i>9.59</i>.</p><p><b>(c)</b> The population ratio is <i>e<sup>−9.59</sup>=6.8×10<sup>−5</sup></i>, showing strong freeze-out.</p><p><b>(d)</b> Classical equipartition assigns <i>kT</i> per harmonic mode independent of spring stiffness; quantization makes stiffness raise the discrete energy spacing.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Calculate quantum spacing <i>hf</i> in electron-volts.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Find <i>Δ E/(kT)</i> at <i>300 K</i>.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Estimate the first-excited to ground ratio.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Explain why classical stiffness cannot reproduce the result.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-17": {
  "page": 47,
  "why": "<p><b>(a)</b> The number of modes grows without bound, so assigning <i>kT</i> to each makes total energy diverge toward high frequency: the ultraviolet catastrophe.</p><p><b>(b)</b> Field excitations come in quanta ℏ<i>ω</i>; the first excitation costs more for higher frequency.</p><p><b>(c)</b> When ℏ<i>ω&gt;&gt; kT</i>, the excited-to-ground weight contains <span class=\"fl-inline\">e^{-\\hbar\\omega/(kT)}</span>, which is extremely small.</p><p><b>(d)</b> Both radiation and molecular modes freeze out when their spacing exceeds thermal energy. The radiation application is a modern contextual extension beyond the chapter's molecular calculation.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Explain the predicted high-frequency problem.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"State the quantum modification of mode energy access.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Use a Boltzmann factor to explain suppression.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Relate the logic to molecular specific heats while naming the extension.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-18": {
  "page": 47,
  "why": "<p><b>(a)</b> From <i>P<sub>2</sub>/P<sub>1</sub>=(V<sub>1</sub>/V<sub>2</sub>)<sup>γ</sup></i>, <i>γ=ln3.00/ln2.20=1.393</i>.</p><p><b>(b)</b> Then <i>f=2/(γ-1)≈5.08</i>.</p><p><b>(c)</b> The value is near rigid linear diatomic behavior <i>f=5,γ=1.40</i>, not monatomic <i>5/3</i>.</p><p><b>(d)</b> Gradual quantum activation, intermolecular interactions, measurement uncertainty, state-dependent heat capacity, imperfect adiabaticity, and molecular nonlinearity can yield noninteger effective counts.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Infer <i>γ</i>.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Infer effective quadratic degree count <i>f</i> using <i>γ=1+2/f</i>.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Interpret the value relative to monatomic and rigid-diatomic limits.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Give two reasons effective <i>f</i> may not be an exact integer.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-19": {
  "page": 48,
  "why": "<p><b>(a)</b> <i>f(v<sub>x</sub>)</i> is a density on signed one-dimensional components; <i>F(v)</i> is a density on nonnegative speed and includes the <i>4π v<sup>2</sup></i> shell; effusive flux additionally weights outward crossings.</p><p><b>(b)</b> The component Gaussian has maximum at zero, but the number of velocity vectors with speed near zero shrinks as <i>v<sup>2</sup></i>, forcing the speed density to zero.</p><p><b>(c)</b> Crossing rate grows with outward normal velocity, so faster and more normally directed particles are overrepresented relative to bulk sampling.</p><p><b>(d)</b> Define the random variable and measure, include the absolute Jacobian, set correct bounds, normalize, and test an expectation value or limiting case.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Distinguish their domains and Jacobians.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Explain why <i>f(v<sub>x</sub>)</i> peaks at zero while <i>F(v)</i> does not.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"Explain the extra effusion weighting.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Provide a checklist for transforming probability densities.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 },
 "FRQ-20": {
  "page": 49,
  "why": "<p><b>(a)</b> The weight is proportional to <span class=\"fl-inline\">e^{-[U(\\mathbf r)+p^2/(2m)]/(kT)}</span>.</p><p><b>(b)</b> Because the exponent is a sum, it factors into <i>e<sup>−U/(kT)</sup></i><span class=\"fl-inline\">e^{-p^2/(2mkT)}</span>.</p><p><b>(c)</b> After separate normalization, position follows the potential Boltzmann factor while momentum has the universal Maxwell form, so the joint equilibrium distribution has no position--momentum correlation in this separable model.</p><p><b>(d)</b> A magnetic vector potential or another velocity-dependent interaction can make the Hamiltonian depend jointly on position and canonical momentum, preventing this simple product. Nonequilibrium driving can also produce position--momentum correlations and circulating phase-space current. By contrast, an ordinary interparticle potential that depends only on positions changes the spatial distribution but does not by itself destroy position--momentum factorization; a relativistic kinetic energy changes the momentum factor but can still remain separable from position.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> one point for identifying the appropriate physical principle or balance; one for a correct symbolic setup; one for the justified conclusion corresponding to \"Write the equilibrium phase-space weight.\"</li><li><b>(b), 3 points:</b> one point for the correct relation or substitution; one for transparent intermediate reasoning; one for the result and interpretation corresponding to \"Show how it factorizes.\"</li><li><b>(c), 3 points:</b> one point for the relevant comparison, calculation, or limit; one for consistent execution; one for the physical meaning corresponding to \"State the resulting independence of position and momentum distributions.\"</li><li><b>(d), 3 points:</b> one point for a valid limitation, design feature, or synthesis claim; one for explaining why it matters; one for a concrete check corresponding to \"Identify two conditions that break this simple conclusion.\"</li></ul><h4>Acceptable alternatives</h4><p>An algebraically equivalent derivation, a graph-based argument that preserves the same assumptions, or a correctly normalized probability treatment is acceptable. Opposite axis signs receive full credit when declared and used consistently. A numerical simulation or carefully described experiment may replace an analytic step when it clearly demonstrates the requested relation and includes a convergence, calibration, or limiting check.</p><h4>Common errors</h4><p>Common errors include substituting before defining symbols, mixing a component distribution with a magnitude distribution, reversing an energy or volume ratio, dropping a geometric or state-count factor, reporting a dimensional exponent, and treating an ensemble mean as the value of every member. Another frequent error is naming an ideal-model limitation without explaining its effect. A correction should point to the first invalid step, not merely replace the final number.</p>"
 }
});
