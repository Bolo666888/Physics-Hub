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
  "why": "<p>For a classical gas at rest, the energy of one component is <span class=\"fl-inline\">mv_x^2/2</span>. Its Boltzmann weight gives the normalized density</p><span class=\"fl-display\">f_x(u)=\\sqrt{\\frac{m}{2\\pi kT}}\\,e^{-mu^2/(2kT)}.</span><p>It is symmetric about zero with variance <span class=\"fl-inline\">kT/m</span>.</p>",
  "other": {
   "A": "<p>A constant positive density integrated over the entire real line would have infinite total probability.</p>",
   "B": "<p>A fixed temperature specifies a mean energy, leaving a range of possible velocities.</p>",
   "D": "<p>With a positive sign the density would grow at large <span class=\"fl-inline\">|v_x|</span> and could never be normalized.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 15,
  "why": "<p>Collect all vectors whose lengths lie between <span class=\"fl-inline\">v</span> and <span class=\"fl-inline\">v+dv</span>. They form a spherical shell of volume</p><span class=\"fl-display\">d^3v_{\\rm shell}=4\\pi v^2\\,dv.</span><p>Multiplying the density per unit velocity volume by that shell volume counts all the directions at that speed.</p>",
  "other": {
   "A": "<p>Kinetic energy is quadratic in speed. It supplies the exponent and gives no count of directions.</p>",
   "B": "<p>A two-dimensional ring has circumference <span class=\"fl-inline\">2\\pi v</span> and would supply only one power of speed.</p>",
   "D": "<p>The exponential is essential to make the integral converge at high speed.</p>"
  }
 },
 "MCQ-23": {
  "answer": "A",
  "page": 16,
  "why": "<p>The Maxwell density per unit speed is <span class=\"fl-inline\">C v^2 e^{-mv^2/(2kT)}</span>. At <span class=\"fl-inline\">v=0</span> the exponential is one, while the shell factor is zero. A small positive interval near zero still contains some molecules.</p>",
  "other": {
   "B": "<p>The density per unit velocity-space volume peaks at the origin. The speed density includes the shrinking shell area.</p>",
   "C": "<p>The exponential and normalization are finite at the origin and no inverse power of speed occurs.</p>",
   "D": "<p>A probability density is nonnegative at every speed.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 16,
  "why": "<p>In units of <span class=\"fl-inline\">\\sqrt{kT/m}</span> the mode, mean and root-mean-square speed are respectively</p><span class=\"fl-display\">\\sqrt{2}&lt;\\sqrt{8/\\pi}&lt;\\sqrt{3}.</span><p>The high-speed tail pulls the mean above the peak. Squaring before averaging gives the fastest molecules extra weight.</p>",
  "other": {
   "A": "<p>The variance <span class=\"fl-inline\">\\langle v^2\\rangle-\\langle v\\rangle^2</span> is positive, so the root-mean-square speed exceeds the mean.</p>",
   "C": "<p>Equality of mean and root-mean-square speeds would require every molecule to have the same speed.</p>",
   "D": "<p>The mean coefficient <span class=\"fl-inline\">\\sqrt{8/\\pi}</span> exceeds the peak coefficient <span class=\"fl-inline\">\\sqrt 2</span>.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 17,
  "why": "<p>Maximize the speed density <span class=\"fl-inline\">f(v)</span> by differentiating its logarithm for <span class=\"fl-inline\">v&gt;0</span>. At the peak</p><span class=\"fl-display\">0=\\frac{d\\ln f}{dv}=\\frac{2}{v}-\\frac{mv}{kT}.</span><p>Thus <span class=\"fl-inline\">v_{\\rm mp}=\\sqrt{2kT/m}</span>. The density vanishes at zero and tends to zero at infinity.</p>",
  "other": {
   "A": "<p>This is the square root of the mean square, obtained from the three energy components.</p>",
   "B": "<p>This is the integral of speed times probability density, which gives the mean speed.</p>",
   "D": "<p>Energy divided by mass has units of speed squared.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 17,
  "why": "<p>Three independent velocity components each contribute a mean square <span class=\"fl-inline\">kT/m</span>. Adding and then taking the square root gives</p><span class=\"fl-display\">v_{\\rm rms}=\\sqrt{\\langle v^2\\rangle}=\\sqrt{3kT/m}.</span>",
  "other": {
   "A": "<p>A factor two appears when locating the peak of the speed density. Its second moment counts three components.</p>",
   "C": "<p>This gives <span class=\"fl-inline\">\\langle v^2\\rangle</span>. Taking its square root restores the units of speed.</p>",
   "D": "<p>This expression has units of time per length, the reciprocal of a speed.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 18,
  "why": "<p>In time <span class=\"fl-inline\">dt</span> an outgoing molecule with normal velocity <span class=\"fl-inline\">v_n&gt;0</span> can reach a hole from a layer of thickness <span class=\"fl-inline\">v_n\\,dt</span>. The sampled volume is <span class=\"fl-inline\">A v_n\\,dt</span>. Doubling <span class=\"fl-inline\">v_n</span> doubles the sampling weight at fixed bulk density in velocity space.</p>",
  "other": {
   "A": "<p>A molecule moving exactly parallel to the opening contributes zero normal flux.</p>",
   "B": "<p>At any one molecular mass, particles have a range of normal velocities with different crossing rates.</p>",
   "D": "<p>A random snapshot samples the particles present. A crossing count weights each velocity by the volume it sweeps toward the hole.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 19,
  "why": "<p>A component density <span class=\"fl-inline\">f_x</span> has units of inverse speed. The probability of a reading in a bin is its area,</p><span class=\"fl-display\">P(a&lt;v_x&lt;b)=\\int_a^b f_x(u)\\,du.</span><p>The units cancel and a continuous density gives zero probability to one exact value.</p>",
  "other": {
   "A": "<p>A single point has zero width. A nonzero height of the density there does not create a finite probability.</p>",
   "B": "<p>Integrating over positions alone leaves the dependence on velocity and its units.</p>",
   "C": "<p>When changing variables to energy, include the factor relating velocity-bin width to energy-bin width and account for velocities with the same energy.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 19,
  "why": "<p>For a term <span class=\"fl-inline\">E=ax^2/2</span> with <span class=\"fl-inline\">a&gt;0</span>, the classical thermal distribution has <span class=\"fl-inline\">\\langle x^2\\rangle=kT/a</span>. Hence</p><span class=\"fl-display\">\\langle E\\rangle=\\tfrac12 a\\langle x^2\\rangle=\\tfrac12 kT.</span><p>Changing the stiffness changes the fluctuation size while leaving this mean fixed.</p>",
  "other": {
   "A": "<p>This is the combined energy of two quadratic terms, as in a one-dimensional harmonic oscillator.</p>",
   "B": "<p>This would require four independent terms at <span class=\"fl-inline\">kT/2</span> apiece.</p>",
   "D": "<p>For positive temperature the thermal fluctuations have a positive mean square.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 20,
  "why": "<p>Each of the three translational components contributes <span class=\"fl-inline\">k/2</span> to the heat capacity per atom at constant volume. Since <span class=\"fl-inline\">C_P-C_V=Nk</span> for an ideal sample,</p><span class=\"fl-display\">\\gamma=\\frac{C_P}{C_V}=\\frac{5Nk/2}{3Nk/2}=\\frac53.</span>",
  "other": {
   "A": "<p>Five quadratic terms would give this ratio, as in a rotating rigid linear molecule.</p>",
   "B": "<p>This requires seven terms, as in a diatomic molecule with a fully excited vibration.</p>",
   "D": "<p>At constant pressure, heating also supplies expansion work. That makes <span class=\"fl-inline\">C_P</span> greater than <span class=\"fl-inline\">C_V</span>.</p>"
  }
 },
 "MCQ-31": {
  "answer": "A",
  "page": 20,
  "why": "<p>A rigid linear molecule can translate along three axes and rotate about two axes perpendicular to the bond. For two point nuclei the moment of inertia about the bond itself is zero. Thus <span class=\"fl-inline\">f=3+2=5</span>.</p>",
  "other": {
   "B": "<p>Three counts only translation. The two active rotations store energy as well.</p>",
   "C": "<p>Seven would include the kinetic and potential energies of the frozen bond vibration.</p>",
   "D": "<p>Three independent rotational terms apply to a nonlinear rigid molecule with three nonzero principal moments of inertia.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 21,
  "why": "<p>Three translations and two rotations give <span class=\"fl-inline\">C_V=5R/2</span> per mole. At constant pressure the gas also does expansion work, so <span class=\"fl-inline\">C_P=C_V+R</span> per mole. The ratio becomes</p><span class=\"fl-display\">\\gamma=\\frac{7R/2}{5R/2}=\\frac75=1.40.</span>",
  "other": {
   "A": "<p>This counts the three translational terms alone, as for a monatomic gas.</p>",
   "C": "<p>This counts two additional terms for a fully active vibration.</p>",
   "D": "<p>From <span class=\"fl-inline\">\\gamma=1+2/f</span> this would imply just two terms, fewer than the translations alone.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 21,
  "why": "<p>A harmonic normal coordinate <span class=\"fl-inline\">q</span> with effective mass <span class=\"fl-inline\">\\mu</span> and stiffness <span class=\"fl-inline\">K</span> has energy</p><span class=\"fl-display\">E=\\frac{p_q^2}{2\\mu}+\\frac{Kq^2}{2}.</span><p>Each term averages <span class=\"fl-inline\">kT/2</span> in classical equilibrium. The mode therefore contributes <span class=\"fl-inline\">kT</span> in total.</p>",
  "other": {
   "A": "<p>In the classical distribution both displacement and momentum fluctuate at positive temperature.</p>",
   "B": "<p>Vibration changes the relative positions of atoms. The center of mass can stay at rest throughout the oscillation.</p>",
   "D": "<p>When the oscillator passes through equilibrium, displacement vanishes and the energy is kinetic.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 22,
  "why": "<p>A diatomic molecule has one bond-stretching coordinate. Its kinetic and potential energies bring the total to <span class=\"fl-inline\">f=3+2+2=7</span>, giving <span class=\"fl-inline\">C_V=7R/2</span> per mole in the fully classical harmonic model.</p>",
  "other": {
   "B": "<p>Five describes the rigid molecule with no energy stored in vibration.</p>",
   "C": "<p>Three includes only the motion of the center of mass.</p>",
   "D": "<p>Nine adds two vibrations to the rigid-molecule count. The only internal shape variable of two point nuclei is their separation.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 23,
  "why": "<p>Classical equipartition predicts <span class=\"fl-inline\">C_V=7R/2</span> per mole of a harmonic diatomic gas with all modes active. A measured <span class=\"fl-inline\">5R/2</span> instead leaves a difference of <span class=\"fl-inline\">R</span> per mole, exactly the contribution expected from the vibration. The measured capacity can rise as the temperature increases.</p>",
  "other": {
   "A": "<p>Three translational terms give the familiar monatomic result <span class=\"fl-inline\">3R/2</span> per mole. The puzzle concerned additional internal modes.</p>",
   "B": "<p>The atoms can rotate about their common center of mass and oscillate in separation.</p>",
   "C": "<p>The ideal-gas law gives the difference <span class=\"fl-inline\">C_P-C_V</span> per mole as <span class=\"fl-inline\">R</span>. It leaves <span class=\"fl-inline\">C_V</span> itself undetermined.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 23,
  "why": "<p>The first excited state at gap <span class=\"fl-inline\">\\Delta E</span> carries a relative weight <span class=\"fl-inline\">e^{-\\Delta E/(kT)}</span>. With <span class=\"fl-inline\">kT\\ll\\Delta E</span> almost all systems stay in the lowest level. Heating slightly then adds very little energy to that mode.</p>",
  "other": {
   "A": "<p>A stiff classical oscillator can have small displacements and still have average energy <span class=\"fl-inline\">kT</span>.</p>",
   "B": "<p>Small gaps compared with the thermal energy allow many higher levels to become populated.</p>",
   "C": "<p>Closely accessible energies remove the large gap responsible for this suppression.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 24,
  "why": "<p>The harmonic levels satisfy <span class=\"fl-inline\">E_n=(n+\\tfrac12)\\hbar\\omega</span>. Subtract successive energies to find</p><span class=\"fl-display\">E_{n+1}-E_n=\\hbar\\omega=h\\nu.</span><p>The zero-point contribution cancels and the gap stays the same for every <span class=\"fl-inline\">n</span>.</p>",
  "other": {
   "B": "<p>Thermal energy controls occupation. It can vary in the same oscillator without changing the gap.</p>",
   "C": "<p>Dividing an action by a frequency produces energy times time squared.</p>",
   "D": "<p>Equal spacing means identical nonzero gaps for <span class=\"fl-inline\">\\omega&gt;0</span>, so consecutive levels are distinct.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 24,
  "why": "<p>Heat capacity measures <span class=\"fl-inline\">d\\langle E\\rangle/dT</span>. When <span class=\"fl-inline\">x=\\hbar\\omega/(kT)\\gg1</span>, the leading change above the ground energy is only <span class=\"fl-inline\">\\hbar\\omega e^{-x}</span>. Consequently</p><span class=\"fl-display\">C_V\\simeq kx^2e^{-x}\\longrightarrow0.</span>",
  "other": {
   "A": "<p>The zero-point term <span class=\"fl-inline\">\\hbar\\omega/2</span> is independent of temperature at fixed frequency.</p>",
   "C": "<p>Even the oscillator ground state has kinetic energy. A constant mean energy contributes no heat capacity.</p>",
   "D": "<p>Classical equipartition would predict a fixed capacity <span class=\"fl-inline\">k</span> per oscillator, which disagrees with this limit.</p>"
  }
 },
 "MCQ-39": {
  "answer": "D",
  "page": 25,
  "why": "<p>For <span class=\"fl-inline\">x=\\hbar\\omega/(kT)\\ll1</span>, the expansion <span class=\"fl-inline\">e^x-1\\simeq x</span> gives the leading thermal energy</p><span class=\"fl-display\">\\frac{\\hbar\\omega}{e^x-1}\\simeq kT.</span><p>The populated levels are then numerous enough for the classical oscillator result to emerge.</p>",
  "other": {
   "A": "<p>A large thermal energy relative to the gap makes excited levels easy to reach.</p>",
   "B": "<p>The classical limit includes both kinetic and potential terms, each contributing <span class=\"fl-inline\">k/2</span> to the capacity.</p>",
   "C": "<p>The energy can grow without bound while its temperature derivative approaches a constant.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 26,
  "why": "<p>For spring constant <span class=\"fl-inline\">K</span>, classical equilibrium gives <span class=\"fl-inline\">\\langle q^2\\rangle=kT/K</span>. Hence <span class=\"fl-inline\">K\\langle q^2\\rangle/2=kT/2</span> even for a stiff spring. The kinetic term adds another <span class=\"fl-inline\">kT/2</span>. In quantum theory increasing <span class=\"fl-inline\">K</span> raises the gap <span class=\"fl-inline\">\\hbar\\sqrt{K/\\mu}</span> and can suppress excitation.</p>",
  "other": {
   "B": "<p>The momentum distribution at fixed mass and temperature is independent of the spring constant.</p>",
   "C": "<p>The frequency increases as <span class=\"fl-inline\">\\sqrt K</span> at fixed mass. Changing that frequency alone leaves classical equipartition intact.</p>",
   "D": "<p>The physical constant stays fixed. The oscillator frequency sets the change in quantum energy spacing.</p>"
  }
 },
 "MCQ-41": {
  "answer": "D",
  "page": 26,
  "why": "<p>The number of three-dimensional radiation modes per frequency interval grows as <span class=\"fl-inline\">\\nu^2</span>. With classical energy <span class=\"fl-inline\">kT</span> per mode, the energy up to a cutoff <span class=\"fl-inline\">\\nu_c</span> grows as</p><span class=\"fl-display\">kT\\int_0^{\\nu_c}\\nu^2\\,d\\nu=\\frac{kT\\nu_c^3}{3}</span><p>apart from a geometric factor. Doubling the cutoff multiplies the prediction by eight.</p>",
  "other": {
   "A": "<p>At high frequencies the modes become more numerous in a given frequency interval.</p>",
   "B": "<p>The integral near zero scales as the cube of the interval width and stays finite.</p>",
   "C": "<p>Equipartition gives equal energy per mode. More modes per frequency interval mean more energy in that interval.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 27,
  "why": "<p>For <span class=\"fl-inline\">\\hbar\\omega\\gg kT</span>, the first excitation has a tiny relative weight <span class=\"fl-inline\">e^{-\\hbar\\omega/(kT)}</span>. The thermal energy per mode then falls as <span class=\"fl-inline\">\\hbar\\omega e^{-\\hbar\\omega/(kT)}</span>. This exponential beats the polynomial growth in the mode count.</p>",
  "other": {
   "B": "<p>Any finite frequency is allowed. High-frequency excitations are rare, leaving a small continuous tail.</p>",
   "C": "<p>Uniform energy per mode produces the classical divergence when summed over all frequencies.</p>",
   "D": "<p>Quantum occupation probabilities remain nonnegative. Suppression alone suffices for convergence.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 27,
  "why": "<p>Kinetic theory explained gas pressure and monatomic heat capacity. Applying classical equipartition to every molecular vibration also predicted a contribution that measurements often lacked. The pattern identified when the continuous-energy assumption failed and gave a quantitative test for a new model.</p>",
  "other": {
   "A": "<p>A mode can exist even when its first energy gap is too large to be appreciably populated.</p>",
   "B": "<p>The pressure of the ideal gas follows from translational momentum flux, which remains useful when internal modes freeze out.</p>",
   "C": "<p>Under classical equipartition increasing stiffness reduces the displacement variance while keeping mean potential energy at <span class=\"fl-inline\">kT/2</span>.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 28,
  "why": "<p>Form the ratio of the two unnormalized weights at the same temperature. The initial energy cancels,</p><span class=\"fl-display\">\\frac{w(E+kT)}{w(E)}=e^{-kT/(kT)}=e^{-1}.</span><p>About 37 percent of the original weight remains.</p>",
  "other": {
   "A": "<p>The factor <span class=\"fl-inline\">e</span> would correspond to lowering the energy by <span class=\"fl-inline\">kT</span>.</p>",
   "B": "<p>The exponent changes by a full unit, so the weight changes even though the temperature stays fixed.</p>",
   "C": "<p>A finite energy increase at positive temperature leaves a positive exponential weight.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 28,
  "why": "<p>For <span class=\"fl-inline\">U(x)=\\kappa x^2/2</span>, thermal equilibrium gives <span class=\"fl-inline\">\\kappa\\langle x^2\\rangle=kT</span>. Quadrupling the stiffness divides the variance by four. Taking the square root gives</p><span class=\"fl-display\">\\frac{x'_{\\rm rms}}{x_{\\rm rms}}=\\sqrt{\\frac{\\kappa}{4\\kappa}}=\\frac12.</span>",
  "other": {
   "B": "<p>A larger cost for a given displacement makes that displacement less frequent.</p>",
   "C": "<p>A quarter of the original value applies to the mean square, before taking the square root.</p>",
   "D": "<p>The mean position stays at zero by symmetry. The root-mean-square position measures the width.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 29,
  "why": "<p>The most probable, mean and root-mean-square speeds each have the form <span class=\"fl-inline\">a\\sqrt{kT/m}</span> with a different numerical constant <span class=\"fl-inline\">a</span>. At the same mass, their ratios after heating are all <span class=\"fl-inline\">\\sqrt{2T/T}=\\sqrt 2</span>.</p>",
  "other": {
   "A": "<p>Doubling <span class=\"fl-inline\">T</span> doubles the mean square speed. Doubling a speed scale would require four times the temperature.</p>",
   "B": "<p>A fourfold velocity scale corresponds to sixteen times the initial mean kinetic energy.</p>",
   "C": "<p>A higher temperature broadens the velocity distribution, even though each signed component still has zero mean in the rest frame.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 30,
  "why": "<p>Let <span class=\"fl-inline\">\\Delta E</span> be the positive energy gap. The upper level wins if</p><span class=\"fl-display\">\\frac{g_u}{g_l}e^{-\\Delta E/(kT)}&gt;1.</span><p>For <span class=\"fl-inline\">g_u/g_l=10</span>, equal populations occur at <span class=\"fl-inline\">kT=\\Delta E/\\ln 10</span>. Heating above that value favors the larger multiplicity.</p>",
  "other": {
   "A": "<p>The lower energy favors each individual state. Many upper states can outweigh that single-state advantage.</p>",
   "B": "<p>At sufficiently low temperature the exponential beats any fixed finite degeneracy ratio.</p>",
   "D": "<p>Degeneracy counts distinct states with the same energy. Their probabilities add to the level population.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 30,
  "why": "<p>For two levels with upward and downward rates <span class=\"fl-inline\">a,b</span>, detailed balance gives <span class=\"fl-inline\">p_l a=p_u b</span>. Multiply both rates by ten. The ratio <span class=\"fl-inline\">p_u/p_l=a/b</span> survives while the relaxation time <span class=\"fl-inline\">1/(a+b)</span> falls by a factor of ten.</p>",
  "other": {
   "A": "<p>The dimensionless population factor contains no absolute collision rate or clock.</p>",
   "C": "<p>At equilibrium upward and downward transitions can continue at equal total rates.</p>",
   "D": "<p>For a thermal equilibrium of two levels the rate ratio must agree with the equilibrium population ratio.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 31,
  "why": "<p>Compare two positions using <span class=\"fl-inline\">\\Delta U=U_2-U_1</span>. For <span class=\"fl-inline\">|\\Delta U|\\ll kT</span> the first-order expansion yields</p><span class=\"fl-display\">\\frac{n_2}{n_1}=e^{-\\Delta U/(kT)}\\simeq1-\\frac{\\Delta U}{kT}.</span><p>Small differences throughout the region therefore give nearly uniform density.</p>",
  "other": {
   "A": "<p>A large energy difference strongly suppresses population at the higher point.</p>",
   "B": "<p>Cooling favors the lowest-energy region and tends to concentrate the distribution in a nonuniform potential.</p>",
   "D": "<p>For an already specified potential <span class=\"fl-inline\">U</span>, mass is absent from the configurational ratio. Increasing it does not flatten <span class=\"fl-inline\">U</span>.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 31,
  "why": "<p>The classical energy is <span class=\"fl-inline\">K(\\mathbf v)+U(\\mathbf r)</span>. The equilibrium weight factors into</p><span class=\"fl-display\">e^{-K/(kT)}e^{-U/(kT)}.</span><p>Integrating over positions gives a common factor for every velocity. It cancels on normalization, leaving the Maxwell density at the same temperature.</p>",
  "other": {
   "A": "<p>Conservative forces accelerate individual molecules, even while the equilibrium velocity distribution stays stationary.</p>",
   "B": "<p>A molecule can trade kinetic energy for potential energy along its path. The comparison concerns the distribution over many molecules.</p>",
   "D": "<p>An additive energy separates the two exponential factors without requiring equal kinetic and potential energies in any one configuration.</p>"
  }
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
