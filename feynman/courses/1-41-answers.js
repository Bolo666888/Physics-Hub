Feynman.add('1-41', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 3,
  "why": "<p>For independent unbiased increments the signed displacements cancel in the average, while their variances add. In one dimension at long times,</p><span class=\"fl-display\">\\langle\\Delta x\\rangle=0,\\qquad \\langle(\\Delta x)^2\\rangle=2Dt.</span><p>A constant drift <span class=\"fl-inline\">u</span> would instead add <span class=\"fl-inline\">ut</span> to the mean.</p>",
  "other": {
   "A": "<p>Linear mean displacement with zero spread describes a common deterministic velocity.</p>",
   "B": "<p>Different particles receive different molecular impulses. Identical paths would suggest a shared disturbance or duplicated data.</p>",
   "C": "<p>A warm bath supplies fresh impulses as well as drag, so speeds need not decay to zero.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>For one component in the rest frame of a classical gas, equipartition assigns <span class=\"fl-inline\">kT/2</span> to <span class=\"fl-inline\">mv_x^2/2</span>. Canceling the common factor gives</p><span class=\"fl-display\">\\langle v_x^2\\rangle=\\frac{kT}{m}.</span><p>This variance increases on heating.</p>",
  "other": {
   "A": "<p>The square of a zero mean omits fluctuations. Equipartition involves the average of the squared velocity.</p>",
   "C": "<p>Three components together give <span class=\"fl-inline\">m\\langle v^2\\rangle=3kT</span>. One component contributes a third of that.</p>",
   "D": "<p>The temperature belongs in the numerator. Dividing by it would also leave two unwanted inverse powers of kelvin.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 4,
  "why": "<p>Each component has the same mean kinetic energy in the two particles. Their masses appear under a square root when converting that energy to a speed,</p><span class=\"fl-display\">\\frac{v_{B,\\rm rms}}{v_{A,\\rm rms}}=\\sqrt{\\frac{m_A}{m_B}}=\\frac13.</span>",
  "other": {
   "B": "<p>One ninth is the ratio of mean squares. The requested speeds require square roots.</p>",
   "C": "<p>With the larger mass this speed increase would multiply the mean kinetic energy by <span class=\"fl-inline\">9^3</span>.</p>",
   "D": "<p>Equal speeds at nine times the mass would give nine times as much kinetic energy.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>With the origin at the equilibrium angle, <span class=\"fl-inline\">\\langle\\theta\\rangle=0</span>. Apply equipartition to the angular potential energy alone,</p><span class=\"fl-display\">\\tfrac12 I\\omega_0^2\\langle\\theta^2\\rangle=\\tfrac12 kT.</span><p>Dividing by the torsional stiffness gives <span class=\"fl-inline\">\\operatorname{Var}(\\theta)=kT/(I\\omega_0^2)</span>.</p>",
  "other": {
   "A": "<p>This is the reciprocal variance. It would make a stiffer mirror fluctuate more.</p>",
   "B": "<p>One power of frequency is missing from the stiffness. The expression has units of inverse time.</p>",
   "D": "<p><span class=\"fl-inline\">kT/I</span> sets the mean square angular velocity. Angular displacement also depends on the restoring torque.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 5,
  "why": "<p>At fixed moment of inertia and temperature the root-mean-square displacement is</p><span class=\"fl-display\">\\theta_{\\rm rms}=\\frac1{\\omega_0}\\sqrt{\\frac{kT}{I}}.</span><p>Doubling <span class=\"fl-inline\">\\omega_0</span> quadruples the torsional stiffness and halves the fluctuation amplitude.</p>",
  "other": {
   "A": "<p>The variance falls to a quarter, and its square root falls to a half.</p>",
   "B": "<p>A higher frequency at this inertia means a larger restoring torque per angle and smaller fluctuations.</p>",
   "C": "<p>The mean potential energy stays fixed. The displacement required to store it changes with the stiffness.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 6,
  "why": "<p>The magnetic energy of an inductor is <span class=\"fl-inline\">LI^2/2</span>. Equating its average to <span class=\"fl-inline\">kT/2</span> first gives <span class=\"fl-inline\">\\langle I^2\\rangle=kT/L</span>. The measured current scale is then</p><span class=\"fl-display\">I_{\\rm rms}=\\sqrt{\\langle I^2\\rangle}=\\sqrt{kT/L}.</span>",
  "other": {
   "A": "<p>The units are amperes squared, appropriate for the mean square current.</p>",
   "C": "<p>The ratio is inverted. A larger inductance stores more energy at a fixed current, so the typical current must decrease.</p>",
   "D": "<p><span class=\"fl-inline\">\\omega_0L</span> is an impedance. Multiplying by an energy cannot give a current.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 6,
  "why": "<p>Suppose the resistor removed energy at rate <span class=\"fl-inline\">\\gamma W</span> while supplying no random drive. Then <span class=\"fl-inline\">W(t)=W(0)e^{-\\gamma t}</span> would decay even in a warm bath. Thermal current fluctuations restore the average loss. This balance is an example of the fluctuation–dissipation relation.</p>",
  "other": {
   "A": "<p>The inductor and capacitor store the oscillating energy. Resistance transfers energy to many microscopic degrees of freedom.</p>",
   "B": "<p>A positive resistance damps current. Without a fluctuating drive the mode energy would fall.</p>",
   "D": "<p>Equilibrium fixes the distribution. Individual currents still vary in time.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 7,
  "why": "<p>With one-sided white voltage density <span class=\"fl-inline\">S_V</span> and unit gain across a band of width <span class=\"fl-inline\">B</span>, the area under the spectrum is</p><span class=\"fl-display\">\\langle(\\Delta V)^2\\rangle=S_V B.</span><p>Doubling <span class=\"fl-inline\">B</span> doubles the variance, increasing the root-mean-square voltage by <span class=\"fl-inline\">\\sqrt2</span>.</p>",
  "other": {
   "B": "<p>Four times the variance would require twice the root-mean-square voltage. The added band supplies equal independent noise power.</p>",
   "C": "<p>A wider passband adds frequencies that contribute positive variance.</p>",
   "D": "<p>White noise has the same density in each interval of equal width. Doubling the total width doubles the integrated contribution.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 7,
  "why": "<p>Compare spectra by preserving the variance in corresponding frequency bins. For densities defined per unit of their indicated frequency variable,</p><span class=\"fl-display\">S_\\omega\\,d\\omega=S_f\\,df,\\qquad d\\omega=2\\pi\\,df.</span><p>For real signals a one-sided density also folds in the negative-frequency contribution. Converting current noise to voltage noise through an impedance multiplies the density by <span class=\"fl-inline\">|Z|^2</span>.</p>",
  "other": {
   "A": "<p>Two spectra per hertz can still differ by a factor of two if only one is one-sided.</p>",
   "B": "<p>The electrical variable matters, but so do the frequency unit and the choice of frequency range.</p>",
   "C": "<p>Equal temperature fixes a physical scale, while numerical spectral densities still depend on how the frequency bins are defined.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 8,
  "why": "<p>For a symmetric distribution concentrated at <span class=\"fl-inline\">\\pm a</span> with equal probabilities, <span class=\"fl-inline\">\\langle x\\rangle=0</span> and <span class=\"fl-inline\">\\operatorname{Var}(x)=a^2</span>. Varying <span class=\"fl-inline\">a</span> changes the variance while keeping the mean fixed.</p>",
  "other": {
   "A": "<p>Positive and negative displacements can cancel in the mean. Both enter the second moment with the same sign.</p>",
   "C": "<p>A centered oscillator can repeatedly cross the origin while spending time on both sides.</p>",
   "D": "<p>A uniform positive density on the entire real line cannot be normalized. Many normalized distributions have zero mean.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 9,
  "why": "<p>An accelerating charge emits field energy, and an incident wave can do work on that charge. A closed cavity retains both contributions. In equilibrium the mean power absorbed from the field balances the mean radiated power.</p>",
  "other": {
   "B": "<p>Electromagnetic waves store energy in the electric and magnetic fields and can transfer it to charged matter.</p>",
   "C": "<p>An ideal reflecting wall redirects radiation into the cavity. A real absorbing wall can also emit.</p>",
   "D": "<p>Charged matter can equilibrate with radiation through the same coupling that allows it to emit.</p>"
  }
 },
 "MCQ-12": {
  "answer": "C",
  "page": 9,
  "why": "<p>For weak damping <span class=\"fl-inline\">Q</span> is the stored energy divided by the loss per radian. With a positive power loss <span class=\"fl-inline\">P_{\\rm loss}=\\gamma W</span>,</p><span class=\"fl-display\">Q=\\frac{\\omega_0 W}{P_{\\rm loss}}=\\frac{\\omega_0}{\\gamma}.</span><p>A higher quality factor therefore means a longer energy lifetime at fixed frequency.</p>",
  "other": {
   "A": "<p>This is the energy decay time, which is the reciprocal of the rate.</p>",
   "B": "<p>Multiplying by <span class=\"fl-inline\">Q</span> predicts faster decay as the fractional loss shrinks.</p>",
   "D": "<p>This quantity has units of time and would also decrease with <span class=\"fl-inline\">Q</span>.</p>"
  }
 },
 "MCQ-13": {
  "answer": "A",
  "page": 10,
  "why": "<p>With radiative loss alone the energy falls as <span class=\"fl-inline\">W(t)=W_0e^{-\\gamma t}</span>. Its rate of change is negative. The outward power is its positive loss rate,</p><span class=\"fl-display\">P_{\\rm emit}=-\\frac{dW}{dt}=\\gamma W.</span>",
  "other": {
   "B": "<p>Dividing by a rate gives energy times time, instead of energy per second.</p>",
   "C": "<p>This would decrease as the stored energy increases. The fractional loss rate multiplies the energy available.</p>",
   "D": "<p>The ratio <span class=\"fl-inline\">\\omega_0/\\gamma</span> is dimensionless, so this expression still has units of energy.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 10,
  "why": "<p>A narrow scattering resonance strongly weights the interval near <span class=\"fl-inline\">\\omega_0</span>. For a smooth spectrum <span class=\"fl-inline\">I</span> and a localized response <span class=\"fl-inline\">\\sigma</span>, the approximation is</p><span class=\"fl-display\">\\int I(\\omega)\\sigma(\\omega)\\,d\\omega</span><span class=\"fl-display\">\\simeq I(\\omega_0)\\int \\sigma(\\omega)\\,d\\omega.</span><p>Check that <span class=\"fl-inline\">I</span> varies little across the linewidth and that the distant tails contribute negligibly.</p>",
  "other": {
   "A": "<p>Only the frequencies carrying appreciable weight in the integral need to see nearly the same intensity.</p>",
   "B": "<p>Strong damping spreads the response across a broad band where the intensity may vary greatly.</p>",
   "C": "<p>The scattering cross section peaks near resonance, which is why the local spectrum matters.</p>"
  }
 },
 "MCQ-15": {
  "answer": "C",
  "page": 11,
  "why": "<p>Shift the variable to <span class=\"fl-inline\">x=\\omega-\\omega_0</span> and write <span class=\"fl-inline\">a=\\gamma/2&gt;0</span>. Use the antiderivative <span class=\"fl-inline\">\\arctan(x/a)/a</span>. The angle changes by <span class=\"fl-inline\">\\pi</span> across the full line, giving</p><span class=\"fl-display\">\\int_{-\\infty}^\\infty\\frac{dx}{x^2+a^2}=\\frac{\\pi}{a}=\\frac{2\\pi}{\\gamma}.</span>",
  "other": {
   "A": "<p>The height falls as <span class=\"fl-inline\">\\gamma^{-2}</span> and the width grows as <span class=\"fl-inline\">\\gamma</span>. Their product decreases as <span class=\"fl-inline\">1/\\gamma</span>.</p>",
   "B": "<p>The endpoint angles differ by <span class=\"fl-inline\">\\pi</span> and the reciprocal half-width is <span class=\"fl-inline\">2/\\gamma</span>. Both numerical factors multiply.</p>",
   "D": "<p>Integrating an inverse squared frequency over frequency must leave inverse frequency.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 11,
  "why": "<p>Let <span class=\"fl-inline\">a</span> be the Lorentzian half-width. The fraction of its full-line area below zero is</p><span class=\"fl-display\">\\frac12-\\frac1\\pi\\arctan\\frac{\\omega_0}{a}.</span><p>For <span class=\"fl-inline\">\\omega_0\\gg a</span> this is about <span class=\"fl-inline\">a/(\\pi\\omega_0)</span>, so the added tail is small.</p>",
  "other": {
   "A": "<p>A peak centered on zero puts exactly half the Lorentzian area below zero.</p>",
   "C": "<p>A broad line extends over the boundary and makes the omitted area substantial.</p>",
   "D": "<p>This is a mathematical approximation to a positive-frequency integral. It introduces no extra source of radiation.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 12,
  "why": "<p>The number of electromagnetic modes per unit angular frequency grows as <span class=\"fl-inline\">\\omega^2</span>. Assigning mean energy <span class=\"fl-inline\">kT</span> to each gives the lecture’s intensity convention</p><span class=\"fl-display\">I_{\\rm RJ}(\\omega)=\\frac{\\omega^2 kT}{\\pi^2 c^2}.</span><p>Doubling <span class=\"fl-inline\">\\omega</span> multiplies this classical spectral density by four at fixed temperature.</p>",
  "other": {
   "B": "<p>An exponential occupation penalty appears in the high-frequency quantum limit. The classical mode energy is independent of frequency.</p>",
   "C": "<p>This reverses the growth of the count of states in a spherical shell of wave vectors.</p>",
   "D": "<p>A thermal spectrum must change with temperature. The classical result is proportional to <span class=\"fl-inline\">T</span>.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 13,
  "why": "<p>Integrate the classical intensity up to an angular-frequency cutoff <span class=\"fl-inline\">\\Omega</span>,</p><span class=\"fl-display\">\\int_0^\\Omega I_{\\rm RJ}(\\omega)\\,d\\omega=\\frac{kT\\Omega^3}{3\\pi^2c^2}.</span><p>At any fixed positive temperature there is no finite limit as the cutoff is removed.</p>",
  "other": {
   "A": "<p>At nonzero low frequencies the classical law gives positive radiation and approximates the thermal quantum result.</p>",
   "B": "<p>A finite cavity has discrete resonances but supports ever shorter wavelengths and infinitely many modes.</p>",
   "C": "<p>Classical equipartition assigns a positive mean energy <span class=\"fl-inline\">kT</span> to each field mode.</p>"
  }
 },
 "MCQ-19": {
  "answer": "B",
  "page": 13,
  "why": "<p>The oscillator’s charge and mass help determine the radiative damping rate <span class=\"fl-inline\">\\gamma</span>. They also set the strength and width of its scattering response. The same coupling factor appears in the integrated absorption and emission rates and cancels when these powers balance. Different weak probes at the same resonance must agree.</p>",
  "other": {
   "A": "<p>Probes with different masses and charges can be tuned to the same frequency by adjusting their restoring forces.</p>",
   "C": "<p>Charge and mass have physical dimensions. Their cancellation follows from the two power expressions.</p>",
   "D": "<p>Without energy exchange the test oscillator could neither sample the field nor equilibrate with it.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 14,
  "why": "<p>In an interval <span class=\"fl-inline\">d\\omega</span> the equilibrium energy is the mode count times the mean energy per mode. Classically that product grows as <span class=\"fl-inline\">\\omega^2 kT\\,d\\omega</span>. The growing mode density becomes a problem because the assigned energy never falls.</p>",
  "other": {
   "A": "<p>Zero energy per mode gives zero total energy at every finite cutoff.</p>",
   "B": "<p>A finite number of oscillators with finite thermal energies has a finite sum.</p>",
   "D": "<p>One classical oscillator has finite mean energy <span class=\"fl-inline\">kT</span>. The ultraviolet divergence involves summing over the field spectrum.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 14,
  "why": "<p>Measure energy from the oscillator ground level. Subtracting <span class=\"fl-inline\">E_0=\\hbar\\omega/2</span> from <span class=\"fl-inline\">(n+\\tfrac12)\\hbar\\omega</span> leaves <span class=\"fl-inline\">n\\hbar\\omega</span>. The temperature sets the relative populations of these equally spaced levels.</p>",
  "other": {
   "B": "<p>Changing the bath temperature changes the occupation probabilities while the oscillator frequency and spacing stay fixed.</p>",
   "C": "<p>This is undefined for <span class=\"fl-inline\">n=0</span> and decreases with increasing excitation number.</p>",
   "D": "<p>Even the classical thermal distribution suppresses high energies. Equal probability density over the whole real line cannot be normalized.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 15,
  "why": "<p>Divide the two Boltzmann probabilities. Their common partition sum cancels and the spacing is the same for every adjacent pair,</p><span class=\"fl-display\">\\frac{p_{n+1}}{p_n}=e^{-(E_{n+1}-E_n)/(kT)}</span><span class=\"fl-display\">=e^{-\\hbar\\omega/(kT)}.</span>",
  "other": {
   "A": "<p>This would make occupation increase with energy and the sum over levels diverge.</p>",
   "B": "<p>The gap divided by thermal energy belongs in the exponent. The population ratio approaches one when this quotient tends to zero.</p>",
   "D": "<p>This gives zero for the first excited-to-ground ratio at every temperature, even in a hot bath.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 16,
  "why": "<p>At positive temperature and frequency, <span class=\"fl-inline\">0&lt;x&lt;1</span>. The ground state supplies the first term, one, and all nonnegative integers are allowed. Subtract a shifted copy of the series,</p><span class=\"fl-display\">Z=1+x+x^2+\\cdots,\\qquad Z-xZ=1.</span><p>Hence <span class=\"fl-inline\">Z=1/(1-x)</span>.</p>",
  "other": {
   "A": "<p>Each state contributes a positive weight, so successive terms must have the same sign.</p>",
   "B": "<p>This is the excited probability of a two-level system with weight ratio <span class=\"fl-inline\">x</span>. The oscillator sum already contains one from its ground state.</p>",
   "C": "<p>The first excitation has energy <span class=\"fl-inline\">\\hbar\\omega</span> and weight <span class=\"fl-inline\">x</span>. There is no restriction to even occupation.</p>"
  }
 },
 "MCQ-24": {
  "answer": "B",
  "page": 16,
  "why": "<p>Put <span class=\"fl-inline\">x=e^{-\\hbar\\omega/(kT)}</span>. Differentiating the partition sum <span class=\"fl-inline\">Z=1/(1-x)</span> counts the excitation number,</p><span class=\"fl-display\">\\langle n\\rangle=x\\frac{d\\ln Z}{dx}=\\frac{x}{1-x}.</span><p>Multiply by <span class=\"fl-inline\">\\hbar\\omega</span> and divide numerator and denominator by <span class=\"fl-inline\">x</span> to get the mean excitation energy.</p>",
  "other": {
   "A": "<p>This would leave one full quantum of thermal excitation in the limit of zero temperature.</p>",
   "C": "<p>The positive exponent makes energy grow as the bath cools, even though the oscillator returns to its ground state.</p>",
   "D": "<p>At positive temperature and frequency this denominator is negative, impossible for a mean excitation above the ground level.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 17,
  "why": "<p>Expand <span class=\"fl-inline\">e^y-1=y+y^2/2+\\cdots</span>. The leading term cancels the gap between adjacent levels,</p><span class=\"fl-display\">\\frac{\\hbar\\omega}{e^y-1}\\simeq\\frac{\\hbar\\omega}{y}=kT.</span><p>This recovers the sum of the classical kinetic and potential contributions.</p>",
  "other": {
   "B": "<p>Many excitations are accessible when the gap is small compared with the thermal energy.</p>",
   "C": "<p>This expression is of order <span class=\"fl-inline\">\\hbar\\omega</span> at small <span class=\"fl-inline\">y</span>. It omits the large mean occupation of order <span class=\"fl-inline\">1/y</span>.</p>",
   "D": "<p>Only one power of <span class=\"fl-inline\">y</span> appears at leading order in <span class=\"fl-inline\">e^y-1</span>, and the numerator already supplies that power through <span class=\"fl-inline\">\\hbar\\omega=kTy</span>.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 17,
  "why": "<p>At large <span class=\"fl-inline\">y=\\hbar\\omega/(kT)</span>, write the exact average as</p><span class=\"fl-display\">\\langle E\\rangle=\\hbar\\omega\\frac{e^{-y}}{1-e^{-y}}.</span><p>The denominator approaches one. The first excited state then accounts for nearly all the thermal energy.</p>",
  "other": {
   "A": "<p>Classical equipartition requires many thermally accessible oscillator levels. Large gaps suppress their occupation.</p>",
   "B": "<p>A positive exponent makes the excitation grow on cooling, when it should vanish.</p>",
   "C": "<p>This expression decays as a power of the temperature and misses the exponential cost of reaching the first level.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 18,
  "why": "<p>In the lecture’s intensity convention the radiation spectrum is the product of a factor <span class=\"fl-inline\">\\omega^2/(\\pi^2c^2)</span> and the mean thermal energy per mode. Multiplying by the quantum <span class=\"fl-inline\">\\hbar\\omega</span> gives</p><span class=\"fl-display\">I(\\omega)=\\frac{\\hbar\\omega^3}{\\pi^2c^2(e^{\\hbar\\omega/(kT)}-1)}.</span>",
  "other": {
   "A": "<p>The density of modes grows quadratically with frequency. Inverting that dependence fails even in the classical limit.</p>",
   "B": "<p>Both the number of modes and the energy of each quantum depend on frequency.</p>",
   "D": "<p>An exponent must be dimensionless. Angular frequency needs a time scale such as <span class=\"fl-inline\">\\hbar/(kT)</span> to appear in an exponential.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 19,
  "why": "<p>With <span class=\"fl-inline\">a=\\hbar/(kT)&gt;0</span>, the high-frequency tail is proportional to <span class=\"fl-inline\">\\omega^3e^{-a\\omega}</span>. Its convergence follows from the finite comparison integral</p><span class=\"fl-display\">\\int_0^\\infty\\omega^3 e^{-a\\omega}\\,d\\omega=\\frac{6}{a^4}.</span><p>Thermal excitation becomes rare even though modes remain available.</p>",
  "other": {
   "A": "<p>The speed of light is constant in the vacuum cavity model. The frequency dependence comes from the mode count and occupation.</p>",
   "C": "<p>No visible-band boundary appears in the thermal spectrum. The numerator continues to grow as <span class=\"fl-inline\">\\omega^3</span>.</p>",
   "D": "<p>The cavity still supports arbitrarily short wavelengths, but their mean occupation falls rapidly.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 19,
  "why": "<p>Form the new dimensionless gap explicitly,</p><span class=\"fl-display\">\\frac{\\hbar(2\\omega)}{k(2T)}=\\frac{\\hbar\\omega}{kT}.</span><p>The occupation probabilities stay fixed even though each excitation now carries twice as much energy.</p>",
  "other": {
   "B": "<p>This would be the change if only the frequency doubled.</p>",
   "C": "<p>This would be the change if only the absolute temperature doubled.</p>",
   "D": "<p>Doubling a finite positive numerator and denominator preserves their positive ratio.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 20,
  "why": "<p>The common shift <span class=\"fl-inline\">E_0=\\hbar\\omega/2</span> multiplies all Boltzmann weights and their partition sum by <span class=\"fl-inline\">e^{-E_0/(kT)}</span>. It cancels from normalized populations and from every transition energy <span class=\"fl-inline\">E_{n+1}-E_n</span>. The thermal calculation measures energy above that fixed ground state.</p>",
  "other": {
   "A": "<p>The usual oscillator ground energy is positive for <span class=\"fl-inline\">\\omega&gt;0</span>. Its sign is immaterial to cancellation of a common shift.</p>",
   "B": "<p>A cavity has many nonzero frequencies, each with its own finite energy gap.</p>",
   "D": "<p>The normalized ground-state probability is <span class=\"fl-inline\">1-e^{-\\hbar\\omega/(kT)}</span> for a single oscillator. It cannot exceed one.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 20,
  "why": "<p>Each unbiased step has vector mean zero. Linearity of the average then gives</p><span class=\"fl-display\">\\langle\\mathbf R_N\\rangle=\\sum_{i=1}^N\\langle\\mathbf L_i\\rangle=\\mathbf0.</span><p>Individual walks can end far from the origin without any preferred direction across trials.</p>",
  "other": {
   "A": "<p>The first direction is random too. Conditioning on it would still leave later unbiased steps with zero mean.</p>",
   "B": "<p><span class=\"fl-inline\">L\\sqrt N</span> measures the root-mean-square distance for independent steps. It selects no direction.</p>",
   "C": "<p>Every endpoint lies within a distance <span class=\"fl-inline\">NL</span> of the origin, so the average is finite.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 21,
  "why": "<p>Expand the squared sum of step vectors. There are <span class=\"fl-inline\">N</span> self-products of value <span class=\"fl-inline\">L^2</span> and cross terms whose averages vanish by independence and isotropy.</p><span class=\"fl-display\">\\langle R_N^2\\rangle=\\sum_i\\langle L_i^2\\rangle=NL^2.</span>",
  "other": {
   "A": "<p>This is the maximum squared distance, reached when all steps are parallel.</p>",
   "C": "<p>Dividing by <span class=\"fl-inline\">N</span> here would give the mean square of the average step vector <span class=\"fl-inline\">\\mathbf R_N/N</span>.</p>",
   "D": "<p>The mean vector vanishes. The nonnegative squared distances from independent walks have a positive mean.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 21,
  "why": "<p>For independent isotropic steps the mean square distance is <span class=\"fl-inline\">100L^2</span> after 100 steps. Taking the square root gives <span class=\"fl-inline\">10L</span>, ten times the length of one step.</p>",
  "other": {
   "B": "<p>This counts the entire path, including segments that partly undo earlier motion.</p>",
   "C": "<p>A fixed fraction of the path would scale linearly with the number of steps. The rms distance scales with its square root.</p>",
   "D": "<p>This would keep the rms distance equal to its one-step value despite 99 additional independent increments.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 22,
  "why": "<p>Fix an earlier step <span class=\"fl-inline\">\\mathbf L_i</span>. The conditional average of the later independent isotropic step <span class=\"fl-inline\">\\mathbf L_j</span> is zero. Dotting the first vector into that average gives zero, and averaging over the first step leaves it zero.</p>",
  "other": {
   "A": "<p>Perpendicular steps give zero individually, but the walk also permits acute and obtuse angles with opposite signs of the dot product.</p>",
   "B": "<p>Each step can have nonzero fixed length. Random orientation is enough to cancel the averaged cross term.</p>",
   "D": "<p>Antiparallel steps of length <span class=\"fl-inline\">L</span> give <span class=\"fl-inline\">-L^2</span> in every such pair, a negative correlation.</p>"
  }
 },
 "MCQ-35": {
  "answer": "D",
  "page": 23,
  "why": "<p>Path length adds the lengths of the segments, so <span class=\"fl-inline\">s=\\sum_i|\\mathbf L_i|=NL</span>. Displacement adds vectors. A step followed by its reverse contributes <span class=\"fl-inline\">2L</span> to the path and zero to the displacement.</p>",
  "other": {
   "A": "<p>Equality with the displacement magnitude requires alignment of all the steps.</p>",
   "B": "<p>The root-mean-square displacement is <span class=\"fl-inline\">L\\sqrt N</span> for this walk.</p>",
   "C": "<p>The average displacement vector is zero by symmetry and carries directional information.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 23,
  "why": "<p>Let the average number of steps in time <span class=\"fl-inline\">t</span> be <span class=\"fl-inline\">\\lambda t</span>. Conditional on <span class=\"fl-inline\">N</span> unbiased independent steps, the mean square displacement is <span class=\"fl-inline\">NL^2</span>. Averaging over the step count gives</p><span class=\"fl-display\">\\langle R^2(t)\\rangle=\\lambda L^2 t.</span>",
  "other": {
   "A": "<p>A persistent velocity would give a quadratic law. The independent-step model has no such directional memory.</p>",
   "C": "<p>Inverse time would diverge at the start, where the initial displacement is zero.</p>",
   "D": "<p>Each extra independent step adds a positive mean square. A long-time plateau would require a constraint such as confinement.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 24,
  "why": "<p>At constant terminal velocity the acceleration is zero. With a constant force <span class=\"fl-inline\">F</span> and positive drag coefficient <span class=\"fl-inline\">\\zeta</span>, the force balance gives</p><span class=\"fl-display\">0=F-\\zeta v_{\\rm d},\\qquad v_{\\rm d}=F/\\zeta.</span><p>Mass controls how quickly the particle reaches this limit.</p>",
  "other": {
   "B": "<p>The reciprocal speed <span class=\"fl-inline\">\\zeta/F</span> has units of time per length.</p>",
   "C": "<p>This is the terminal momentum. In the steady equation the acceleration term carrying the mass disappears.</p>",
   "D": "<p>Stronger drag at a fixed force slows the drift, so multiplying by <span class=\"fl-inline\">\\zeta</span> reverses the effect.</p>"
  }
 },
 "MCQ-38": {
  "answer": "D",
  "page": 24,
  "why": "<p>In the linear drag regime <span class=\"fl-inline\">F=\\zeta v_{\\rm d}</span>. Divide drift speed by applied force to get the mechanical mobility,</p><span class=\"fl-display\">b=\\frac{v_{\\rm d}}{F}=\\frac{1}{\\zeta}.</span><p>Its SI units are <span class=\"fl-inline\">\\mathrm{s/kg}</span>.</p>",
  "other": {
   "A": "<p>The drag coefficient measures force per speed, the inverse of the requested quantity.</p>",
   "B": "<p>Multiplying drag by mass gives units <span class=\"fl-inline\">\\mathrm{kg^2/s}</span> and predicts a spurious direct increase with inertia.</p>",
   "C": "<p>Thermal energy times drag has units of force squared times time. It cannot convert force to velocity.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 25,
  "why": "<p>In equilibrium a weak conservative force <span class=\"fl-inline\">F</span> produces a density gradient <span class=\"fl-inline\">dn/dx=nF/(kT)</span>. Balance the drift current <span class=\"fl-inline\">nbF</span> against the diffusive current <span class=\"fl-inline\">-D\\,dn/dx</span> to get</p><span class=\"fl-display\">D=bkT=\\frac{kT}{\\zeta}.</span>",
  "other": {
   "A": "<p>At fixed mobility heating strengthens the diffusion. Dividing by thermal energy would weaken it.</p>",
   "B": "<p>This makes smaller mobility produce faster diffusion at the same temperature, reversing the role of drag.</p>",
   "D": "<p>Mobility times mass has units of time. It describes momentum relaxation for linear drag.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 25,
  "why": "<p>In free one-dimensional diffusion the variance grows at rate <span class=\"fl-inline\">2D</span>. Starting at <span class=\"fl-inline\">x=0</span> with no drift gives zero mean and zero initial variance, so</p><span class=\"fl-display\">\\langle x^2(t)\\rangle=\\int_0^t 2D\\,ds=2Dt.</span>",
  "other": {
   "A": "<p>Ballistic growth is quadratic in time and needs a mean squared velocity for its coefficient. <span class=\"fl-inline\">D</span> has units of area per time.</p>",
   "C": "<p>The factor six comes from adding three independent components of variance <span class=\"fl-inline\">2Dt</span> each.</p>",
   "D": "<p>Dividing by time produces units of velocity squared and gives the wrong time dependence for a spreading cloud.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 26,
  "why": "<p>The squared distance is <span class=\"fl-inline\">R^2=x^2+y^2+z^2</span> from the starting point. Each coordinate contributes <span class=\"fl-inline\">2Dt</span> to its expectation, so</p><span class=\"fl-display\">\\langle R^2\\rangle=3(2Dt)=6Dt.</span>",
  "other": {
   "B": "<p>This is the mean square projection on a single axis.</p>",
   "C": "<p>The diffusive mean square grows linearly with time. Multiplying by <span class=\"fl-inline\">t^2</span> also leaves an extra factor of time in the units.</p>",
   "D": "<p>This has units of squared speed and would decrease as the cloud spreads.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 26,
  "why": "<p>In <span class=\"fl-inline\">d</span> dimensions the root-mean-square displacement for free diffusion is <span class=\"fl-inline\">\\sqrt{2dDt}</span>. Keeping <span class=\"fl-inline\">D</span> and <span class=\"fl-inline\">d</span> fixed gives</p><span class=\"fl-display\">\\frac{R_{\\rm rms}(4t)}{R_{\\rm rms}(t)}=\\sqrt4=2.</span>",
  "other": {
   "A": "<p>Four is the growth factor for the mean square, before taking its square root.</p>",
   "B": "<p>Sixteen is the factor for a quantity proportional to <span class=\"fl-inline\">t^2</span>, such as the early ballistic mean square.</p>",
   "D": "<p>A constant rms displacement can arise after confinement limits the spread. In free diffusion the spread keeps growing.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 27,
  "why": "<p>When <span class=\"fl-inline\">t\\ll m/\\zeta</span>, the initial velocity has barely changed, so <span class=\"fl-inline\">\\Delta x\\simeq v_x(0)t</span>. Using the equilibrium mean square velocity gives</p><span class=\"fl-display\">\\langle(\\Delta x)^2\\rangle\\simeq\\frac{kT}{m}t^2.</span><p>At longer times repeated randomization removes that velocity memory.</p>",
  "other": {
   "A": "<p>The linear law applies after the particle has lost memory of its initial velocity.</p>",
   "B": "<p>A stationary distribution of velocities still produces motion over a short interval.</p>",
   "C": "<p>Inverse time would make the displacement diverge as the time interval shrinks to zero.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 28,
  "why": "<p>Let <span class=\"fl-inline\">s</span> be the slope of mean square displacement against time for <span class=\"fl-inline\">d</span> observed coordinates. From <span class=\"fl-inline\">s=2dD</span> and <span class=\"fl-inline\">D=kT/\\zeta</span>,</p><span class=\"fl-display\">k=\\frac{\\zeta s}{2dT}.</span><p>Temperature, displacement scale, timing and drag must be calibrated independently of the unknown <span class=\"fl-inline\">k</span>.</p>",
  "other": {
   "A": "<p>One image contains no interval over which to measure a rate of spreading.</p>",
   "C": "<p>The mean displacement of unbiased motion is zero in the ensemble. Individual short tracks have large random deviations.</p>",
   "D": "<p>These quantities determine <span class=\"fl-inline\">k/\\zeta</span>. A separate drag measurement is needed to isolate <span class=\"fl-inline\">k</span>.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 28,
  "why": "<p>The image measures two components. For isotropic diffusion each has variance <span class=\"fl-inline\">2Dt</span> over the observation interval. Summing the two projected squares gives</p><span class=\"fl-display\">\\langle\\Delta x^2+\\Delta y^2\\rangle=4Dt.</span><p>Motion perpendicular to the image plane is unobserved.</p>",
  "other": {
   "B": "<p>This uses a single coordinate and discards half the expected planar spread.</p>",
   "C": "<p>The third coordinate would contribute another <span class=\"fl-inline\">2Dt</span> only if its displacement were measured too.</p>",
   "D": "<p>Dividing <span class=\"fl-inline\">D</span> by time gives the wrong dimensions and predicts decreasing spread.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 29,
  "why": "<p>Track a fixed bead at the same exposure, brightness and magnification. With independent, zero-mean position errors of variance <span class=\"fl-inline\">\\sigma^2</span> per axis, subtracting two frames gives</p><span class=\"fl-display\">\\operatorname{Var}(e_2-e_1)=2\\sigma^2.</span><p>The expected planar offset is therefore <span class=\"fl-inline\">4\\sigma^2</span> after removing stage drift.</p>",
  "other": {
   "A": "<p>Additional drift adds real displacement to the measurement and obscures the noise.</p>",
   "B": "<p>Removing short intervals can reduce sensitivity to error but does not measure its size.</p>",
   "C": "<p>A finite image and photon noise leave uncertainty in a fitted particle position even with a calibrated pixel grid.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 29,
  "why": "<p>In a bounded region the separation between any two positions cannot exceed its diameter. For widely separated observations in a stationary, mixing trap, the one-coordinate displacement variance approaches <span class=\"fl-inline\">2\\operatorname{Var}(x)</span>. Local diffusion can continue after this plateau appears.</p>",
  "other": {
   "A": "<p>Unbounded quadratic growth would eventually exceed the maximum possible squared separation.</p>",
   "B": "<p>The diffusion coefficient still has units of area divided by time. Confinement introduces another length scale.</p>",
   "D": "<p>A particle away from the wall can still diffuse over distances small compared with the available region.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 30,
  "why": "<p>Linear drag removes organized motion. Random impulses from the same thermal bath maintain the equilibrium velocity variance. Their link can be measured by combining a driven response <span class=\"fl-inline\">b=1/\\zeta</span> with spontaneous diffusion,</p><span class=\"fl-display\">D=bkT.</span><p>At fixed temperature a different mobility implies a different diffusion coefficient.</p>",
  "other": {
   "A": "<p>A damped bead in a warm liquid jitters even when no mean force is applied.</p>",
   "C": "<p>The measured response constrains the growth of the displacement variance through the Einstein relation.</p>",
   "D": "<p>An arbitrary change in the random forcing at fixed drag would generally change the equilibrium energy.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 31,
  "why": "<p>Rearrange the one-coordinate diffusion law as <span class=\"fl-inline\">D=\\langle(\\Delta x)^2\\rangle/(2t)</span>. A squared length divided by a time gives square meters per second.</p>",
  "other": {
   "B": "<p>This is the unit of acceleration. A displacement variance has two powers of length.</p>",
   "C": "<p>This is momentum and includes a mass factor absent from area per time.</p>",
   "D": "<p>This is the unit of Boltzmann’s constant. Multiplying <span class=\"fl-inline\">k</span> by temperature and mobility produces the units of diffusion.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 31,
  "why": "<p>The torsional stiffness converts thermal energy to angular variance. The circuit and cavity responses select a frequency range, and the Brownian mobility sets <span class=\"fl-inline\">D=bkT</span>. In each case an equilibrium energy constraint and a known response predict a measurable fluctuation.</p>",
  "other": {
   "A": "<p>Random impacts and thermal currents need no common period. Even an oscillatory response can have a random amplitude.</p>",
   "B": "<p>Dissipation is essential in the resistor, cavity and Brownian balances. It determines how a disturbance relaxes.</p>",
   "D": "<p>A single reading may be far from the mean. Variances and spectra require statistical samples.</p>"
  }
 },
 "FRQ-01": {
  "page": 32,
  "why": "<p><b>(a)</b> In the rest frame of the bath, symmetry gives <span class=\"fl-inline\">\\langle v_x\\rangle=0</span>. The quadratic energy of one component has an equilibrium average <span class=\"fl-inline\">kT/2</span>, so</p><span class=\"fl-display\">\\tfrac12m\\langle v_x^2\\rangle=\\tfrac12 kT,</span><span class=\"fl-display\">\\operatorname{Var}(v_x)=\\langle v_x^2\\rangle=\\frac{kT}{m}.</span><p>This describes a distribution of instantaneous velocities.</p><p><b>(b)</b> With the given mass and temperature, <span class=\"fl-inline\">kT/m\\simeq1.36\\times10^{-6}\\,\\mathrm{m^2/s^2}</span>. Taking the square root gives</p><span class=\"fl-display\">v_{x,\\rm rms}=\\sqrt{\\frac{kT}{m}}\\simeq1.17\\times10^{-3}\\,\\mathrm{m/s}.</span><p>The units follow from <span class=\"fl-inline\">\\mathrm{J/kg}=\\mathrm{m^2/s^2}</span>.</p><p><b>(c)</b> Add the three independent component energies,</p><span class=\"fl-display\">\\langle K\\rangle=\\frac32 kT\\simeq6.11\\times10^{-21}\\,\\mathrm J.</span><p>At fixed temperature a heavier particle has the same mean translational energy and a smaller thermal speed.</p><p><b>(d)</b> If the momentum relaxes much faster than a millisecond, many reversals occur in a single exposure. A camera averages their positions, and opposite signed increments partly cancel between frames. The speed inferred from those frames can be much smaller than the instantaneous thermal scale. The comparison requires a relaxation time or drag estimate.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> States one quadratic degree of freedom and isolates the correct variance.</li><li><b>Part (b), 3 points:</b> Substitutes consistently, reports units, and rounds only at the end.</li><li><b>Part (c), 3 points:</b> Uses three degrees of freedom and distinguishes energy from speed.</li><li><b>Part (d), 3 points:</b> Explains temporal averaging and rapid direction reversal rather than claiming the energy vanishes.</li></ul><p><b>Acceptable alternatives.</b> A derivation using three-dimensional equipartition followed by division among coordinates is equivalent. A symbolic result with the exact constant left unevaluated is acceptable before the numerical substitution.</p><p><b>Common errors.</b> Using mean velocity in the kinetic energy, assigning three halves of thermal energy to one coordinate, or reporting a persistent directed speed.</p><p><b>Further check.</b> Quadrupling the mass at fixed temperature halves the root-mean-square speed. Multiplying its squared value by the new mass leaves the mean kinetic energy unchanged.</p>"
 },
 "FRQ-02": {
  "page": 33,
  "why": "<p><b>(a)</b> The torsional stiffness is <span class=\"fl-inline\">\\kappa=I\\omega_0^2</span> with <span class=\"fl-inline\">\\omega_0=2\\pi f_0</span>. For small displacements from equilibrium <span class=\"fl-inline\">U=\\kappa\\theta^2/2</span>. The mean angle vanishes by symmetry, and <span class=\"fl-inline\">\\langle U\\rangle=kT/2</span> gives</p><span class=\"fl-display\">\\langle\\theta^2\\rangle=\\frac{kT}{\\kappa}=\\frac{kT}{I\\omega_0^2}.</span><p><b>(b)</b> Convert the frequency to <span class=\"fl-inline\">50.27\\,\\mathrm{rad/s}</span>. The stiffness is <span class=\"fl-inline\">1.01\\times10^{-8}\\,\\mathrm{N\\,m/rad}</span>. Using the unrounded values,</p><span class=\"fl-display\">\\theta_{\\rm rms}=\\sqrt{\\frac{kT}{\\kappa}}\\simeq6.40\\times10^{-7}\\,\\mathrm{rad}.</span><p><b>(c)</b> At fixed stiffness the variance scales with <span class=\"fl-inline\">T</span>. The temperature ratio is <span class=\"fl-inline\">75/300=1/4</span>, giving</p><span class=\"fl-display\">\\theta'_{\\rm rms}=\\frac12\\theta_{\\rm rms}\\simeq3.20\\times10^{-7}\\,\\mathrm{rad}.</span><p><b>(d)</b> A static torque <span class=\"fl-inline\">\\tau</span> produces angle <span class=\"fl-inline\">\\tau/\\kappa</span>, while the thermal angle decreases only as <span class=\"fl-inline\">1/\\sqrt\\kappa</span>. A stiffer suspension thus reduces the static signal more rapidly than the integrated angular noise. It can also move the resonance relative to a finite measurement band.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Derives variance from the correct quadratic energy.</li><li><b>Part (b), 3 points:</b> Converts frequency, computes amplitude, and includes radians.</li><li><b>Part (c), 3 points:</b> Uses the square-root temperature scaling.</li><li><b>Part (d), 3 points:</b> Identifies a genuine measurement tradeoff rather than only restating the formula.</li></ul><p><b>Acceptable alternatives.</b> Using the torsional stiffness <i>κ<sub>θ</sub>=Iω<sub>0</sub><sup>2</sup></i> directly is equivalent. A clearly justified discussion of bandwidth or readout gain earns full credit for the tradeoff.</p><p><b>Common errors.</b> Using ordinary frequency in place of angular frequency without <i>2π</i>, confusing variance with amplitude, or saying stiffness removes thermal energy.</p><p><b>Further check.</b> Quadruple the stiffness at fixed <span class=\"fl-inline\">I,T</span> and applied torque. The resonance frequency doubles, the thermal angle halves and the static signal falls to one quarter, halving their ratio.</p>"
 },
 "FRQ-03": {
  "page": 33,
  "why": "<p><b>(a)</b> The inductive energy <span class=\"fl-inline\">LI^2/2</span> is one quadratic term. The capacitor supplies the other. Equating the mean magnetic energy to <span class=\"fl-inline\">kT/2</span> and taking the square root gives</p><span class=\"fl-display\">I_{\\rm rms}=\\sqrt{\\frac{kT}{L}}.</span><p><b>(b)</b> Convert the inductance to <span class=\"fl-inline\">0.0200\\,\\mathrm H</span>. The current variance is <span class=\"fl-inline\">2.00\\times10^{-19}\\,\\mathrm{A^2}</span>, so</p><span class=\"fl-display\">I_{\\rm rms}\\simeq4.47\\times10^{-10}\\,\\mathrm A.</span><p><b>(c)</b> At resonance <span class=\"fl-inline\">\\omega_0=2\\pi f_0\\simeq6.283\\times10^4\\,\\mathrm{rad/s}</span>. The inductive reactance has magnitude <span class=\"fl-inline\">\\omega_0L\\simeq1257\\,\\Omega</span>. For this narrow mode,</p><span class=\"fl-display\">V_{L,\\rm rms}=\\omega_0L I_{\\rm rms}</span><span class=\"fl-display\">\\simeq5.62\\times10^{-7}\\,\\mathrm V.</span><p>The capacitor has the same rms voltage in the ideal mode.</p><p><b>(d)</b> A voltmeter sees the circuit it loads. Its input impedance, the connection points and the passband determine the transfer function <span class=\"fl-inline\">H(f)</span>. The observed variance from a source spectrum <span class=\"fl-inline\">S_V</span> is <span class=\"fl-inline\">\\int |H(f)|^2 S_V(f)\\,df</span>, plus any independent instrument noise. Several modes can contribute.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Uses inductive equipartition and solves for root-mean-square current.</li><li><b>Part (b), 3 points:</b> Evaluates the current with correct SI units.</li><li><b>Part (c), 3 points:</b> Uses the resonance relation and reports voltage.</li><li><b>Part (d), 3 points:</b> Names bandwidth and transfer/loading effects and distinguishes a mode from a wideband measurement.</li></ul><p><b>Acceptable alternatives.</b> Calculating voltage first from <span class=\"fl-inline\">\\langle V_L^2\\rangle=L\\omega_0^2 kT</span> is equivalent. Reasonable significant figures are acceptable.</p><p><b>Common errors.</b> Dropping the square root, omitting the angular-frequency conversion, or treating a single-mode variance as a universal open-circuit voltage.</p><p><b>Further check.</b> Infer <span class=\"fl-inline\">C=1/(\\omega_0^2L)</span> from resonance. Then <span class=\"fl-inline\">\\sqrt{kT/C}=\\omega_0\\sqrt{LkT}</span> reproduces the voltage from the capacitor’s energy.</p>"
 },
 "FRQ-04": {
  "page": 34,
  "why": "<p><b>(a)</b> Use a one-sided spectral density <span class=\"fl-inline\">S_V(f)</span> in <span class=\"fl-inline\">\\mathrm{V^2/Hz}</span>. For an ideal rectangular passband of width <span class=\"fl-inline\">\\Delta f</span> over which the spectrum is constant,</p><span class=\"fl-display\">\\sigma_V^2=\\int_{\\rm band}S_V(f)\\,df=S_V\\Delta f.</span><p><b>(b)</b> The density is the same in both bands, so it cancels from the variance ratio.</p><span class=\"fl-display\">\\frac{\\sigma_B^2}{\\sigma_A^2}=\\frac{4000\\,\\mathrm{Hz}}{1000\\,\\mathrm{Hz}}=4.</span><p><b>(c)</b> Taking square roots gives <span class=\"fl-inline\">\\sigma_B/\\sigma_A=2</span>. The measured rms fluctuation doubles when the accepted variance quadruples.</p><p><b>(d)</b> First match the frequency measures using <span class=\"fl-inline\">d\\omega=2\\pi\\,df</span>. Then check whether negative frequencies have already been folded into the reported density. Finally specify the electrical observable and termination. For an open-circuit voltage spectrum of a resistor <span class=\"fl-inline\">R</span>, a matched load sees half the voltage and receives available power density <span class=\"fl-inline\">S_V/(4R)</span> per hertz.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Writes the spectral integral and rectangular-band reduction.</li><li><b>Part (b), 3 points:</b> Uses the correct linear bandwidth scaling of variance.</li><li><b>Part (c), 3 points:</b> Takes the square root for amplitude.</li><li><b>Part (d), 3 points:</b> Names three relevant conventions and explains why they change prefactors.</li></ul><p><b>Acceptable alternatives.</b> A transfer-function integral for nonrectangular filters is acceptable if it reduces to the stated bandwidth result. Equivalent lists of three genuine spectral conventions receive full credit.</p><p><b>Common errors.</b> Claiming the amplitude ratio equals the bandwidth ratio, forgetting to integrate density, or comparing prefactors without specifying the electrical quantity.</p><p><b>Further check.</b> For a one-sided available-power density integrated directly over <span class=\"fl-inline\">d\\omega</span>, the last result becomes <span class=\"fl-inline\">S_V/(8\\pi R)</span>. Integrating over <span class=\"fl-inline\">2\\pi\\Delta f</span> returns the same power <span class=\"fl-inline\">S_V\\Delta f/(4R)</span>.</p>"
 },
 "FRQ-05": {
  "page": 35,
  "why": "<p><b>(a)</b> For one harmonic coordinate the kinetic and potential terms together store mean energy <span class=\"fl-inline\">kT</span>. The radiative contribution to <span class=\"fl-inline\">dW/dt</span> is <span class=\"fl-inline\">-\\gamma W</span>, so the outward power is positive,</p><span class=\"fl-display\">\\langle P_{\\rm emit}\\rangle=\\gamma\\langle W\\rangle=\\gamma kT.</span><p><b>(b)</b> At a common stationary temperature the oscillator has constant mean energy. With radiation as its exchange channel,</p><span class=\"fl-display\">0=\\frac{d\\langle W\\rangle}{dt}=\\langle P_{\\rm in}\\rangle-\\gamma kT.</span><p>A deficit would cool the oscillator and an excess would heat it. Individual transfers continue.</p><p><b>(c)</b> A high quality factor confines most of the scattering weight to a narrow line about <span class=\"fl-inline\">\\omega_0</span>. If the field spectrum <span class=\"fl-inline\">I</span> changes little there and the tails are negligible, the absorbed power in the lecture’s convention is approximately</p><span class=\"fl-display\">\\int I(\\omega)\\sigma(\\omega)\\,d\\omega</span><span class=\"fl-display\">\\simeq I(\\omega_0)\\int\\sigma(\\omega)\\,d\\omega.</span><p>A known line area converts the measured response into a local spectral estimate.</p><p><b>(d)</b> Charge and mass set both radiative loss and the integrated response. Their common coupling dependence cancels in the balance of powers. Otherwise two weak probes at the same frequency could disagree about the equilibrium field in a single cavity.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Combines damping rate with mean energy.</li><li><b>Part (b), 3 points:</b> States the detailed-balance energy argument.</li><li><b>Part (c), 3 points:</b> Explains resonance localization and the smooth-factor approximation.</li><li><b>Part (d), 3 points:</b> Connects cancellation to universality and coupling in both directions.</li></ul><p><b>Acceptable alternatives.</b> A three-direction oscillator treatment is acceptable if the factor of three is used consistently in both emitted energy and polarization-averaged absorption.</p><p><b>Common errors.</b> Equating instantaneous rather than mean rates, omitting the smooth-spectrum condition, or claiming all oscillators literally have identical microscopic parameters.</p><p><b>Further check.</b> Halving the radiative rate at fixed <span class=\"fl-inline\">T</span> halves the average emitted power and the balancing input. The mean energy stays <span class=\"fl-inline\">kT</span> while its relaxation time doubles.</p>"
 },
 "FRQ-06": {
  "page": 36,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">a=\\gamma/2</span> and <span class=\"fl-inline\">x=\\omega-\\omega_0</span>. Replace the slowly varying intensity by <span class=\"fl-inline\">I_0=I(\\omega_0)</span> in the resonant region and extend only the resulting line integral,</p><span class=\"fl-display\">\\int_0^\\infty I(\\omega)g(\\omega)\\,d\\omega</span><span class=\"fl-display\">\\simeq CI_0\\int_{-\\infty}^{\\infty}\\frac{dx}{x^2+a^2}.</span><p><b>(b)</b> The antiderivative is <span class=\"fl-inline\">\\arctan(x/a)/a</span>. The endpoint angles differ by <span class=\"fl-inline\">\\pi</span>, giving area <span class=\"fl-inline\">\\pi/a=2\\pi/\\gamma</span> for the unit-numerator line. Thus</p><span class=\"fl-display\">\\int_0^\\infty I g\\,d\\omega\\simeq\\frac{2\\pi CI_0}{\\gamma}.</span><p><b>(c)</b> First require <span class=\"fl-inline\">\\gamma/\\omega_0\\ll1</span>, here <span class=\"fl-inline\">10^{-5}</span>. Second, the fractional change <span class=\"fl-inline\">|I(\\omega)-I_0|/I_0</span> should be small across several linewidths for <span class=\"fl-inline\">I_0&gt;0</span>. For a locally linear spectrum this requires <span class=\"fl-inline\">\\gamma|I'(\\omega_0)|/I_0\\ll1</span>. Check that remote spectral features do not overcome the small line tails.</p><p><b>(d)</b> At fixed <span class=\"fl-inline\">C</span> doubling <span class=\"fl-inline\">\\gamma</span> divides the peak height by four and doubles the width. The area and the leading estimate of the integral both halve. If a physical coupling also changes <span class=\"fl-inline\">C</span>, its change must be included.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Sets up the localized-spectrum approximation.</li><li><b>Part (b), 3 points:</b> Evaluates the area and complete approximate integral.</li><li><b>Part (c), 3 points:</b> States two scale-separation conditions.</li><li><b>Part (d), 3 points:</b> Uses the inverse linewidth scaling while qualifying the fixed-numerator assumption.</li></ul><p><b>Acceptable alternatives.</b> Keeping the exact zero lower limit and showing its correction is negligible is acceptable. A graph-based area argument with the correct scaling is also acceptable.</p><p><b>Common errors.</b> Using pi times linewidth instead of pi divided by half-width, or forgetting that a physical numerator might vary when damping changes.</p><p><b>Further check.</b> The fraction of the full line below zero is <span class=\"fl-inline\">\\arctan[\\gamma/(2\\omega_0)]/\\pi\\simeq1.59\\times10^{-6}</span>. This estimates the boundary error separately from the error in holding <span class=\"fl-inline\">I</span> constant.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> At fixed temperature all factors except <span class=\"fl-inline\">\\omega^2</span> can be taken outside the integral. In the stated intensity convention,</p><span class=\"fl-display\">\\mathcal I(\\Omega)=\\frac{kT}{\\pi^2c^2}\\int_0^\\Omega\\omega^2\\,d\\omega</span><span class=\"fl-display\">=\\frac{kT\\Omega^3}{3\\pi^2c^2}.</span><p><b>(b)</b> Taking the ratio <span class=\"fl-inline\">\\mathcal I(2\\Omega)/\\mathcal I(\\Omega)</span> cancels the temperature and constants. The result is <span class=\"fl-inline\">2^3=8</span>. The classical prediction grows without bound as the cutoff is removed.</p><p><b>(c)</b> A three-dimensional shell of wave vectors has area proportional to its squared radius. Since <span class=\"fl-inline\">\\omega=c|\\mathbf k|</span> in vacuum, equal angular-frequency intervals contain a mode count proportional to <span class=\"fl-inline\">\\omega^2</span>. Each mode contributes the same classical energy <span class=\"fl-inline\">kT</span>. Integration adds the third power of cutoff frequency.</p><p><b>(d)</b> Probe charge and mass affect the rates of both emission and absorption and cancel from the equilibrium intensity. Changing them cannot suppress the classical energy assigned to high-frequency field modes. A change in the occupation law is needed.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Performs the definite integral with its prefactor.</li><li><b>Part (b), 3 points:</b> Applies cubic scaling.</li><li><b>Part (c), 3 points:</b> Connects mode density and equipartition.</li><li><b>Part (d), 3 points:</b> Explains universality and coupling cancellation.</li></ul><p><b>Acceptable alternatives.</b> A derivation in ordinary frequency is acceptable if the transformed prefactor and cutoff variable are consistent. Mode-counting language may replace the direct integral in part (c).</p><p><b>Common errors.</b> Integrating omega squared as omega squared, overlooking the cutoff power, or suggesting a weakly coupled probe changes the equilibrium field.</p><p><b>Further check.</b> The upper half of the admitted frequency range contains <span class=\"fl-inline\">1-(1/2)^3=7/8</span> of the integrated classical prediction. Moving the cutoff changes most of the result.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">x=e^{-\\epsilon/(kT)}</span>, so <span class=\"fl-inline\">0&lt;x&lt;1</span>. All powers of <span class=\"fl-inline\">x</span> occur exactly once. The geometric sum and normalized probabilities are</p><span class=\"fl-display\">Z=\\sum_{n=0}^\\infty x^n=\\frac1{1-x},</span><span class=\"fl-display\">p_n=(1-x)x^n.</span><p><b>(b)</b> Multiply the derivative of the geometric sum by <span class=\"fl-inline\">x</span> to bring down the level number without changing the final power of <span class=\"fl-inline\">x</span>.</p><span class=\"fl-display\">\\sum_{n=0}^{\\infty}n x^n=x\\frac{dZ}{dx}=\\frac{x}{(1-x)^2}.</span><p>Division by <span class=\"fl-inline\">Z</span> gives <span class=\"fl-inline\">\\langle n\\rangle=x/(1-x)</span>.</p><p><b>(c)</b> Each excitation adds <span class=\"fl-inline\">\\epsilon</span>, hence</p><span class=\"fl-display\">\\langle E\\rangle=\\frac{\\epsilon x}{1-x}=\\frac{\\epsilon}{e^{\\epsilon/(kT)}-1}.</span><p>This energy is measured from the ground state. The zero-point offset cancels from the normalized probabilities.</p><p><b>(d)</b> At <span class=\"fl-inline\">y=\\epsilon/(kT)\\ll1</span>, expand <span class=\"fl-inline\">e^y-1=y+y^2/2+\\cdots</span>. Keeping the leading term gives <span class=\"fl-inline\">\\langle E\\rangle\\simeq\\epsilon/y=kT</span>, the classical energy of the two quadratic terms.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Normalizes the geometric distribution.</li><li><b>Part (b), 3 points:</b> Obtains the weighted geometric sum or equivalent derivative.</li><li><b>Part (c), 3 points:</b> Derives the exact mean energy.</li><li><b>Part (d), 3 points:</b> Uses a valid small-argument expansion and interprets the limit.</li></ul><p><b>Acceptable alternatives.</b> Using the partition-function identity <span class=\"fl-inline\">\\langle E\\rangle=-\\partial_\\beta\\ln Z</span> with <span class=\"fl-inline\">\\beta=1/(kT)</span> is acceptable if the steps and energy convention are clear.</p><p><b>Common errors.</b> Forgetting normalization, differentiating the series incorrectly, reversing the Boltzmann sign, or adding a zero-point term without explaining the convention.</p><p><b>Further check.</b> Choose <span class=\"fl-inline\">x=1/2</span>. Then half the systems occupy the ground state, yet <span class=\"fl-inline\">\\langle n\\rangle=1</span> because levels above <span class=\"fl-inline\">n=1</span> also contribute.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">y=\\hbar\\omega/(kT)</span>. For <span class=\"fl-inline\">y\\ll1</span>, <span class=\"fl-inline\">e^y-1\\simeq y</span>. Dividing the numerator by <span class=\"fl-inline\">y</span> cancels one power of frequency and the factor <span class=\"fl-inline\">\\hbar</span>,</p><span class=\"fl-display\">I(\\omega)\\simeq\\frac{\\omega^2 kT}{\\pi^2c^2}.</span><p>This is the Rayleigh–Jeans form.</p><p><b>(b)</b> For <span class=\"fl-inline\">y\\gg1</span>, the denominator’s exponential dominates the subtracted one. The leading term is</p><span class=\"fl-display\">I(\\omega)\\simeq\\frac{\\hbar\\omega^3}{\\pi^2c^2}e^{-\\hbar\\omega/(kT)}.</span><p><b>(c)</b> For <span class=\"fl-inline\">y\\ge\\ln2</span> the factor <span class=\"fl-inline\">1/(e^y-1)</span> is at most <span class=\"fl-inline\">2e^{-y}</span>. After changing variables to <span class=\"fl-inline\">y</span>, the tail is bounded by a constant times <span class=\"fl-inline\">\\int_0^\\infty y^3e^{-y}dy=6</span>. Thus it converges.</p><p><b>(d)</b> A corresponding pair of frequency and wavelength bins must contain equal integrated intensity. In vacuum <span class=\"fl-inline\">\\omega=2\\pi c/\\lambda</span>, giving</p><span class=\"fl-display\">I_\\lambda(\\lambda)=I_\\omega(2\\pi c/\\lambda)\\frac{2\\pi c}{\\lambda^2}.</span><p>The factor from the bin width varies with <span class=\"fl-inline\">\\lambda</span>, so it shifts the maximum of the density.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Obtains Rayleigh-Jeans with correct dependence.</li><li><b>Part (b), 3 points:</b> Obtains the exponential tail.</li><li><b>Part (c), 3 points:</b> Explains convergence mathematically.</li><li><b>Part (d), 3 points:</b> Uses the spectral-density Jacobian concept.</li></ul><p><b>Acceptable alternatives.</b> Series expansion or l'Hopital's rule may establish the low-frequency limit. A qualitative exponential-versus-polynomial comparison is acceptable for convergence if stated clearly.</p><p><b>Common errors.</b> Dropping one in the wrong limit, claiming a hard maximum frequency, or transforming only the horizontal coordinate and not the density Jacobian.</p><p><b>Further check.</b> In terms of <span class=\"fl-inline\">y</span>, the frequency spectrum peaks where <span class=\"fl-inline\">3(1-e^{-y})=y</span>, while the extra Jacobian makes the coefficient five for the wavelength spectrum. The positive roots are about <span class=\"fl-inline\">2.82</span> and <span class=\"fl-inline\">4.97</span>, respectively.</p>"
 },
 "FRQ-10": {
  "page": 38,
  "why": "<p><b>(a)</b> Divide the quantum mean excitation energy by the classical energy <span class=\"fl-inline\">kT</span>. The resulting dimensionless function is</p><span class=\"fl-display\">r=\\frac{\\langle E\\rangle}{kT}=\\frac{y}{e^y-1}</span><span class=\"fl-display\">=\\frac{0.50}{e^{0.50}-1}\\simeq0.770747.</span><p><b>(b)</b> Using the quantum result as the reference, the classical prediction exceeds it by</p><span class=\"fl-display\">\\frac{kT-\\langle E\\rangle}{\\langle E\\rangle}=\\frac{1-r}{r}\\simeq29.7\\%.</span><p>Expressed as a fraction of the classical prediction, the same difference is <span class=\"fl-inline\">1-r\\simeq22.9\\%</span>. The denominators explain the two percentages.</p><p><b>(c)</b> The neighboring levels differ by one quantum. Their population ratio in order of increasing energy is</p><span class=\"fl-display\">\\frac{p_{n+1}}{p_n}=e^{-y}=e^{-0.50}\\simeq0.6065.</span><p><b>(d)</b> Doubling both <span class=\"fl-inline\">\\omega</span> and <span class=\"fl-inline\">T</span> leaves <span class=\"fl-inline\">y</span> fixed. The dimensionless mean <span class=\"fl-inline\">r</span>, both percentage differences and the population ratio are unchanged. The energy spacing and the mean energy in joules both double.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Evaluates the exact dimensionless energy.</li><li><b>Part (b), 3 points:</b> Calculates and labels a consistent percentage error.</li><li><b>Part (c), 3 points:</b> Uses the Boltzmann ratio.</li><li><b>Part (d), 3 points:</b> Recognizes scale invariance of the dimensionless ratio and distinguishes absolute energy.</li></ul><p><b>Acceptable alternatives.</b> Either clearly labeled percentage-error denominator is acceptable. Direct use of the geometric distribution is equivalent for the population ratio.</p><p><b>Common errors.</b> Reporting the energy ratio as the population ratio, leaving percentage-error convention unstated, or changing <i>y</i> when numerator and denominator scale together.</p><p><b>Further check.</b> If only the frequency doubles, <span class=\"fl-inline\">y=1</span>. The adjacent ratio falls to <span class=\"fl-inline\">1/e</span> and the mean excitation energy falls to <span class=\"fl-inline\">kT/(e-1)\\simeq0.582\\,kT</span>.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Add the displacements from the start in order. Isotropy means that every direction and its opposite have equal weight, giving</p><span class=\"fl-display\">\\mathbf R_N=\\sum_{j=1}^N\\mathbf L_j,\\qquad \\langle\\mathbf R_N\\rangle=\\mathbf0.</span><p><b>(b)</b> Dot the sum with itself. The <span class=\"fl-inline\">N</span> self-products each give <span class=\"fl-inline\">L^2</span> and every unordered pair of distinct steps occurs twice.</p><span class=\"fl-display\">R_N^2=NL^2+2\\sum_{i&lt;j}\\mathbf L_i\\cdot\\mathbf L_j.</span><p><b>(c)</b> Fix the history through step <span class=\"fl-inline\">i</span>. For <span class=\"fl-inline\">j&gt;i</span> independence leaves the mean of <span class=\"fl-inline\">\\mathbf L_j</span> equal to zero. The expected dot product with <span class=\"fl-inline\">\\mathbf L_i</span> therefore vanishes, even though a particular pair can reinforce or cancel. Averaging gives</p><span class=\"fl-display\">\\langle R_N^2\\rangle=NL^2.</span><p><b>(d)</b> The root-mean-square displacement is <span class=\"fl-inline\">L\\sqrt N</span>. The path length counts every segment positively, so it is exactly <span class=\"fl-inline\">NL</span>. Dividing the latter by the former gives <span class=\"fl-inline\">\\sqrt N</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Defines the vector sum and mean direction.</li><li><b>Part (b), 3 points:</b> Expands the square completely.</li><li><b>Part (c), 3 points:</b> Uses independence and isotropy to average cross terms.</li><li><b>Part (d), 3 points:</b> Reports and distinguishes both requested distances.</li></ul><p><b>Acceptable alternatives.</b> A recursive proof using <b><i>R</i></b><i><sub>N</sub>=</i> <b><i>R</i></b><i><sub>N-1</sub>+</i> <b><i>L</i></b><i><sub>N</sub></i> is equivalent. Variable step lengths are acceptable if <span class=\"fl-inline\">L^2</span> is replaced by the mean squared step length.</p><p><b>Common errors.</b> Claiming each cross term is individually zero, treating all steps as parallel, or confusing path length with displacement.</p><p><b>Further check.</b> For two equal one-dimensional steps the four possible paths end at <span class=\"fl-inline\">2L,0,0,-2L</span>. Their mean squared endpoint is <span class=\"fl-inline\">2L^2</span> and each path has length <span class=\"fl-inline\">2L</span>.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> With no preferred direction the expected displacement vector is <span class=\"fl-inline\">\\langle\\mathbf R\\rangle=\\mathbf0</span>. The sample of 10,000 walkers will generally have a small residual mean vector.</p><p><b>(b)</b> Step directions are independent, so the averaged cross terms vanish. Only the sum of the squared step lengths remains,</p><span class=\"fl-display\">\\langle R^2\\rangle=NL^2</span><span class=\"fl-display\">=400(0.50\\,\\mathrm{mm})^2=100\\,\\mathrm{mm^2}.</span><p><b>(c)</b> The square root of this ensemble mean square is</p><span class=\"fl-display\">R_{\\rm rms}=\\sqrt{100\\,\\mathrm{mm^2}}=10.0\\,\\mathrm{mm}.</span><p><b>(d)</b> Averaging the endpoint magnitudes gives <span class=\"fl-inline\">\\langle R\\rangle</span>. The difference between the squared rms and the squared mean is</p><span class=\"fl-display\">\\langle R^2\\rangle-\\langle R\\rangle^2=\\operatorname{Var}(R).</span><p>Since the walks end at different radii, the variance is positive and the mean radius is strictly smaller than the rms radius.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Uses isotropy for the vector mean.</li><li><b>Part (b), 3 points:</b> Computes the squared endpoint with units.</li><li><b>Part (c), 3 points:</b> Takes the correct root and reports distance.</li><li><b>Part (d), 3 points:</b> Explains the distinction between two statistical operations.</li></ul><p><b>Acceptable alternatives.</b> A component-variance derivation is acceptable. A correct Rayleigh-distribution calculation of the mean magnitude can be included but is not required.</p><p><b>Common errors.</b> Saying a zero vector mean gives zero typical distance, failing to square the step length, or assuming mean and root-mean-square are algebraically interchangeable.</p><p><b>Further check.</b> Averaging 10,000 independent endpoint vectors divides the mean square of their vector average by 10,000. The rms magnitude of the sample mean is therefore <span class=\"fl-inline\">10.0\\,\\mathrm{mm}/100=0.10\\,\\mathrm{mm}</span>.</p>"
 },
 "FRQ-13": {
  "page": 40,
  "why": "<p><b>(a)</b> At terminal speed the applied force balances the drag <span class=\"fl-inline\">\\zeta v_{\\rm d}</span>. Convert micrometers to meters before dividing.</p><span class=\"fl-display\">\\zeta=\\frac{3.00\\times10^{-14}\\,\\mathrm N}{2.00\\times10^{-6}\\,\\mathrm{m/s}}</span><span class=\"fl-display\">=1.50\\times10^{-8}\\,\\mathrm{kg/s}.</span><p><b>(b)</b> Mechanical mobility measures the drift response per unit force. Inverting the drag gives</p><span class=\"fl-display\">b=\\frac{v_{\\rm d}}F=\\frac1\\zeta\\simeq6.67\\times10^7\\,\\mathrm{s/kg}.</span><p>These units are also meters per second per newton.</p><p><b>(c)</b> At <span class=\"fl-inline\">298\\,\\mathrm K</span> the equilibrium thermal energy is <span class=\"fl-inline\">kT\\simeq4.11\\times10^{-21}\\,\\mathrm J</span>. The Einstein relation predicts</p><span class=\"fl-display\">D=bkT\\simeq2.74\\times10^{-13}\\,\\mathrm{m^2/s}.</span><p><b>(d)</b> Apply several weak forces in both directions. Check whether the mean steady speed is linear in the force with negligible intercept. Repeat using longer settling times and verify the same slope. Hold temperature and wall distance fixed, and track a control for convection.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Uses terminal force balance and computes drag.</li><li><b>Part (b), 3 points:</b> Takes the reciprocal with suitable units.</li><li><b>Part (c), 3 points:</b> Applies Einstein's relation and evaluates it.</li><li><b>Part (d), 3 points:</b> Names two tests tied to linearity, steady state, or environmental assumptions.</li></ul><p><b>Acceptable alternatives.</b> Reciprocal units for drag and mobility may be expressed in equivalent base units. A slope fit rather than a single ratio is preferred and earns full credit.</p><p><b>Common errors.</b> Using acceleration instead of terminal balance, interchanging drag and mobility, or using Celsius rather than kelvin in thermal energy.</p><p><b>Further check.</b> A constant background velocity <span class=\"fl-inline\">u</span> would change the measured speed to <span class=\"fl-inline\">u+bF</span>. Subtract the signed velocities measured at opposite forces and divide by <span class=\"fl-inline\">2F</span> to remove that background and recover <span class=\"fl-inline\">b</span>.</p>"
 },
 "FRQ-14": {
  "page": 41,
  "why": "<p><b>(a)</b> A concentration gradient drives a number current down the gradient. The force <span class=\"fl-inline\">F=-dU/dx</span> produces a drift velocity <span class=\"fl-inline\">bF</span>. Multiplying that velocity by <span class=\"fl-inline\">n</span> gives the second current.</p><span class=\"fl-display\">J_{\\rm diff}=-D\\frac{dn}{dx},\\qquad J_{\\rm drift}=nbF.</span><p><b>(b)</b> Equilibrium requires the total current to vanish. The two contributions can be nonzero individually, with</p><span class=\"fl-display\">D\\frac{dn}{dx}=nbF.</span><p><b>(c)</b> Differentiate <span class=\"fl-inline\">n(x)=n_0 e^{-U(x)/(kT)}</span> at fixed temperature. The minus sign in the exponent combines with the force definition,</p><span class=\"fl-display\">\\frac{dn}{dx}=-\\frac{n}{kT}\\frac{dU}{dx}=\\frac{nF}{kT}.</span><p><b>(d)</b> Substitute into the balance equation for a nonzero weak test force in a region with <span class=\"fl-inline\">n&gt;0</span>.</p><span class=\"fl-display\">D\\frac{nF}{kT}=nbF,\\qquad D=bkT.</span><p>The linear-response relation extends to zero force by taking the limit after cancellation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Writes both currents with correct directions.</li><li><b>Part (b), 3 points:</b> Uses zero net current, not zero microscopic current.</li><li><b>Part (c), 3 points:</b> Differentiates the Boltzmann factor correctly.</li><li><b>Part (d), 3 points:</b> Combines and isolates the Einstein relation with units or interpretation.</li></ul><p><b>Acceptable alternatives.</b> A derivation from the Langevin equation or Fokker-Planck equation is acceptable if it clearly invokes thermal equilibrium and the same mobility definition.</p><p><b>Common errors.</b> Using the wrong sign for force, equating density rather than flux, or cancelling factors before establishing the equilibrium condition.</p><p><b>Further check.</b> In a uniform gravitational field <span class=\"fl-inline\">U=mgx</span> the upward diffusive current is <span class=\"fl-inline\">Dnm g/(kT)</span> and the downward drift current is <span class=\"fl-inline\">-nbmg</span>. They cancel at every height when <span class=\"fl-inline\">D=bkT</span>.</p>"
 },
 "FRQ-15": {
  "page": 41,
  "why": "<p><b>(a)</b> Use the force mobility <span class=\"fl-inline\">1/\\zeta</span> in the Einstein relation. The thermal energy is <span class=\"fl-inline\">4.28\\times10^{-21}\\,\\mathrm J</span>, so</p><span class=\"fl-display\">D=\\frac{kT}{\\zeta}\\simeq5.35\\times10^{-13}\\,\\mathrm{m^2/s}.</span><p><b>(b)</b> Over <span class=\"fl-inline\">t=5.00\\,\\mathrm s</span>, one axis contributes variance <span class=\"fl-inline\">2Dt=5.35\\times10^{-12}\\,\\mathrm{m^2}</span>. Its square root gives</p><span class=\"fl-display\">x_{\\rm rms}=\\sqrt{2Dt}\\simeq2.31\\,\\mathrm{\\mu m}.</span><p><b>(c)</b> Add three component variances before taking the root. The three-dimensional distance is larger by <span class=\"fl-inline\">\\sqrt3</span>,</p><span class=\"fl-display\">R_{\\rm rms}=\\sqrt{6Dt}\\simeq4.01\\,\\mathrm{\\mu m}.</span><p><b>(d)</b> Doubling the drag at the same temperature gives <span class=\"fl-inline\">D'=D/2</span>. Both rms distances fall by the factor <span class=\"fl-inline\">1/\\sqrt2</span>, to about <span class=\"fl-inline\">1.64\\,\\mathrm{\\mu m}</span> and <span class=\"fl-inline\">2.83\\,\\mathrm{\\mu m}</span> respectively, using unrounded intermediate values.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Applies the drag form of Einstein's relation.</li><li><b>Part (b), 3 points:</b> Uses the one-dimensional coefficient and evaluates distance.</li><li><b>Part (c), 3 points:</b> Uses the three-dimensional coefficient and interprets the ratio.</li><li><b>Part (d), 3 points:</b> Combines inverse drag scaling with a square root.</li></ul><p><b>Acceptable alternatives.</b> Leaving answers as square-root expressions is acceptable if values and units are consistent. A component-by-component three-dimensional calculation is equivalent.</p><p><b>Common errors.</b> Using <i>6Dt</i> as a distance rather than distance squared, omitting the square root, or scaling root-mean-square distance linearly with drag.</p><p><b>Further check.</b> Waiting twice as long after the change restores the original values because <span class=\"fl-inline\">(D/2)(2t)=Dt</span> in either dimension.</p>"
 },
 "FRQ-16": {
  "page": 42,
  "why": "<p><b>(a)</b> For lag <span class=\"fl-inline\">\\tau</span> the two observed coordinates each have displacement variance <span class=\"fl-inline\">2D\\tau</span>. The ideal planar mean square displacement is</p><span class=\"fl-display\">M(\\tau)=\\langle\\Delta x^2+\\Delta y^2\\rangle=4D\\tau,</span><p>so the slope is <span class=\"fl-inline\">4D</span>.</p><p><b>(b)</b> Suppose that each measured coordinate has independent zero-mean errors of variance <span class=\"fl-inline\">\\sigma^2</span> in different frames. Subtracting two positions doubles that variance. Summing over two coordinates adds <span class=\"fl-inline\">4\\sigma^2</span> to the mean square at nonzero lags. This gives a positive extrapolated intercept even for a stationary bead.</p><p><b>(c)</b> A constant drift <span class=\"fl-inline\">\\mathbf u</span> adds displacement <span class=\"fl-inline\">\\mathbf u\\tau</span>. Its cross term with the centered random displacement averages to zero, so the expected curve becomes</p><span class=\"fl-display\">M(\\tau)=4D\\tau+|\\mathbf u|^2\\tau^2+4\\sigma^2.</span><p>The quadratic term bends the curve upward at long lag.</p><p><b>(d)</b> Calibrate the pixel scale and time base. Track immobilized beads under identical conditions to estimate the offset and common drift. Correct the moving tracks for drift, check for exposure blur and fit over lags short enough to avoid confinement. Use independent tracks for uncertainty estimates because overlapping increments share data.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Identifies the planar factor four.</li><li><b>Part (b), 3 points:</b> Connects intercept to two-position localization variance or justified alternative.</li><li><b>Part (c), 3 points:</b> Derives or explains the quadratic drift contribution.</li><li><b>Part (d), 3 points:</b> Provides a coherent fit range and at least two controls.</li></ul><p><b>Acceptable alternatives.</b> A covariance-based localization correction or maximum-likelihood diffusion estimate is acceptable when its assumptions are stated. Tracking one coordinate with slope <i>2D</i> is also acceptable if declared.</p><p><b>Common errors.</b> Using the three-dimensional factor six for planar data, calling every intercept physical diffusion, or fitting all lags without checking drift and boundaries.</p><p><b>Further check.</b> With the drift removed, a positional uncertainty of <span class=\"fl-inline\">0.10\\,\\mathrm{\\mu m}</span> per coordinate predicts an intercept <span class=\"fl-inline\">4(0.10)^2=0.040\\,\\mathrm{\\mu m^2}</span>. Forcing the fitted line through the origin would bias the slope upward.</p>"
 },
 "FRQ-17": {
  "page": 43,
  "why": "<p><b>(a)</b> Linear drag gives <span class=\"fl-inline\">m\\,dv/dt=-\\zeta v</span> for the decay of a velocity perturbation. The exponential <span class=\"fl-inline\">e^{-t/\\tau_m}</span> has relaxation time</p><span class=\"fl-display\">\\tau_m=\\frac m\\zeta=5.00\\times10^{-8}\\,\\mathrm s=50.0\\,\\mathrm{ns}.</span><p><b>(b)</b> At <span class=\"fl-inline\">t\\ll\\tau_m</span> the initial velocity persists and <span class=\"fl-inline\">\\Delta x\\simeq v_x(0)t</span>. Average its square and use equipartition,</p><span class=\"fl-display\">\\langle(\\Delta x)^2\\rangle\\simeq\\frac{kT}{m}t^2.</span><p><b>(c)</b> At <span class=\"fl-inline\">t\\gg\\tau_m</span> the velocity memory has decayed. The leading growth is diffusive, with <span class=\"fl-inline\">D=kT/\\zeta</span>,</p><span class=\"fl-display\">\\langle(\\Delta x)^2\\rangle\\simeq2Dt=\\frac{2kT}{\\zeta}t.</span><p><b>(d)</b> The ballistic estimate evaluated at <span class=\"fl-inline\">\\tau_m</span> gives <span class=\"fl-inline\">\\sqrt{kT/m}\\,\\tau_m\\simeq0.102\\,\\mathrm{nm}</span>. The long-time formula there gives <span class=\"fl-inline\">\\sqrt2</span> times as much, about <span class=\"fl-inline\">0.144\\,\\mathrm{nm}</span>. Both suggest a scale near <span class=\"fl-inline\">10^{-10}\\,\\mathrm m</span>. A typical millisecond exposure spans many such intervals and ordinary video cannot localize a bead at this scale.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Computes the relaxation time with units.</li><li><b>Part (b), 3 points:</b> Uses velocity memory and equipartition for the ballistic law.</li><li><b>Part (c), 3 points:</b> Uses Einstein diffusion for the long-time law.</li><li><b>Part (d), 3 points:</b> Estimates a spatial scale and connects it to instrumental resolution.</li></ul><p><b>Acceptable alternatives.</b> An exact Ornstein-Uhlenbeck mean-square formula is acceptable and may give the crossover coefficient more accurately. Order-of-magnitude agreement earns full credit in part (d).</p><p><b>Common errors.</b> Using drag time as <i>ζ/m</i>, applying the diffusive law at zero time without qualification, or confusing variance and root-mean-square displacement.</p><p><b>Further check.</b> With exponential velocity memory the exact mean square is <span class=\"fl-inline\">2D[t-\\tau_m(1-e^{-t/\\tau_m})]</span>. At <span class=\"fl-inline\">t=\\tau_m</span> the rms is <span class=\"fl-inline\">\\sqrt{2D\\tau_m/e}\\simeq0.0873\\,\\mathrm{nm}</span>. Neither limiting law is exact in the crossover.</p>"
 },
 "FRQ-18": {
  "page": 43,
  "why": "<p><b>(a)</b> For free isotropic diffusion the three-dimensional slope is <span class=\"fl-inline\">6D</span>. Combine it with <span class=\"fl-inline\">D=kT/\\zeta</span> and solve for the inferred constant,</p><span class=\"fl-display\">s=\\frac{6kT}{\\zeta},\\qquad k_{\\rm est}=\\frac{s\\zeta}{6T}.</span><p><b>(b)</b> Multiplying the slope by drag gives <span class=\"fl-inline\">2.40\\times10^{-20}\\,\\mathrm J</span>. Dividing by <span class=\"fl-inline\">6T=1800\\,\\mathrm K</span> gives</p><span class=\"fl-display\">k_{\\rm est}\\simeq1.33\\times10^{-23}\\,\\mathrm{J/K}.</span><p><b>(c)</b> Use the unrounded estimate in the molar relation <span class=\"fl-inline\">R=N_{\\rm A}k</span>,</p><span class=\"fl-display\">N_{\\rm A,est}=\\frac{6RT}{s\\zeta}\\simeq6.24\\times10^{23}\\,\\mathrm{mol^{-1}}.</span><p><b>(d)</b> The inferred <span class=\"fl-inline\">k</span> is about 3.43 percent below the given reference. A nearby wall could increase the true drag above the value used, making the inferred <span class=\"fl-inline\">k</span> low. Underestimating the length per pixel would also bias the measured slope downward. Without uncertainties the significance of the discrepancy is unknown.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Rearranges the correct three-dimensional slope.</li><li><b>Part (b), 3 points:</b> Computes <i>k</i> with units.</li><li><b>Part (c), 3 points:</b> Uses the molar relation and evaluates <i>N<sub>A</sub></i>.</li><li><b>Part (d), 3 points:</b> Compares responsibly and names two credible systematic effects.</li></ul><p><b>Acceptable alternatives.</b> A fit through <i>D=s/6</i> followed by <i>k=Dζ/T</i> is equivalent. Correct propagation of reasonable measurement uncertainties can supplement the assessment.</p><p><b>Common errors.</b> Using the planar factor four, reversing <i>R=N<sub>A</sub>k</i>, omitting kelvin temperature, or reporting agreement without discussing uncertainty.</p><p><b>Further check.</b> Repeating the experiment with planar projections requires <span class=\"fl-inline\">s_{\\rm plane}=4D</span>. Mistaking that slope for <span class=\"fl-inline\">6D</span> would return only two thirds of the true <span class=\"fl-inline\">k</span>.</p>"
 },
 "FRQ-19": {
  "page": 44,
  "why": "<p><b>(a)</b> The mirror stores kinetic and elastic energy in angular velocity and angle. Its restoring term is <span class=\"fl-inline\">\\kappa\\theta^2/2</span>. An electrical mode stores <span class=\"fl-inline\">LI^2/2</span> in current and <span class=\"fl-inline\">q^2/(2C)</span> in charge. A charged mechanical oscillator has quadratic velocity and displacement terms. A free bead stores <span class=\"fl-inline\">mv_x^2/2</span> in each velocity component, with no spring energy in its wandering position.</p><p><b>(b)</b> Suspension friction or gas drag damps the mirror. Resistance dissipates circuit energy. Radiation carries energy from the charged oscillator. Viscous drag transfers the bead’s energy to the liquid.</p><p><b>(c)</b> The same bath that removes energy must also supply fluctuations at equilibrium. Each independent classical quadratic term has mean <span class=\"fl-inline\">kT/2</span>. For the mirror and circuit this predicts</p><span class=\"fl-display\">\\langle\\theta^2\\rangle=\\frac{kT}{\\kappa},\\qquad \\langle I^2\\rangle=\\frac{kT}{L}.</span><p>The cavity returns mean power <span class=\"fl-inline\">\\gamma kT</span> to one radiating coordinate. For the bead the measured drag fixes <span class=\"fl-inline\">D=kT/\\zeta</span>.</p><p><b>(d)</b> At <span class=\"fl-inline\">\\hbar\\omega\\gtrsim kT</span> discrete excitation changes the oscillator’s thermal energy. At Brownian lags <span class=\"fl-inline\">t\\ll m/\\zeta</span>, inertia gives quadratic growth of displacement variance before diffusion sets in. Confinement or a driven environment can also invalidate the simple free equilibrium model.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Maps all four systems to relevant quadratic coordinates.</li><li><b>Part (b), 3 points:</b> Names a physical loss channel for each.</li><li><b>Part (c), 3 points:</b> Explains detailed balance and calibration of fluctuations.</li><li><b>Part (d), 3 points:</b> States two genuine regime limitations with their consequences.</li></ul><p><b>Acceptable alternatives.</b> Other correct pairs of quadratic coordinate and environmental loss are acceptable. A modern fluctuation-dissipation theorem statement is welcome if it is explained rather than merely named.</p><p><b>Common errors.</b> Saying dissipation destroys equilibrium fluctuations, assigning <i>kT</i> to every coordinate regardless of quantum scale, or failing to identify a concrete response channel.</p><p><b>Further check.</b> Double the bead’s drag at fixed temperature and mass in the linear model. The diffusion coefficient halves, but <span class=\"fl-inline\">\\langle v_x^2\\rangle=kT/m</span> stays fixed. The relaxation time halves, explaining the smaller long-time spread.</p>"
 },
 "FRQ-20": {
  "page": 45,
  "why": "<p><b>(a)</b> Endpoint distance divided by time has units of speed. Diffusion has units of area per time and concerns the growth of a mean squared displacement. One endpoint from five frames also gives too little evidence to identify the growth law or its uncertainty.</p><p><b>(b)</b> A flow velocity <span class=\"fl-inline\">\\mathbf u</span> contributes <span class=\"fl-inline\">\\mathbf u\\tau</span> over a time lag <span class=\"fl-inline\">\\tau</span>. With zero-mean diffusive increments in <span class=\"fl-inline\">d</span> dimensions,</p><span class=\"fl-display\">\\langle|\\Delta\\mathbf r|^2\\rangle=2dD\\tau+|\\mathbf u|^2\\tau^2.</span><p>The extra quadratic term can make the inferred diffusion coefficient increase with lag.</p><p><b>(c)</b> Measure the mean displacement across independent tracks to estimate the common flow. Form the mean square of the displacements after removing that drift. Fit the linear part against lag, allowing an intercept for localization noise. Divide the fitted slope by <span class=\"fl-inline\">2d</span>, using <span class=\"fl-inline\">d=2</span> for a planar image. Report uncertainty across independent runs.</p><p><b>(d)</b> Calibrate distance per pixel and time between frames. Measure the offset with immobilized beads. Monitor flow with separate tracers, record longer independent tracks and test several lag ranges for blur and confinement. Check temperature, bead size and distance from walls. A separate steady-force measurement of drag provides a prediction for comparison.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> Names two distinct observable or sampling errors.</li><li><b>Part (b), 3 points:</b> Explains the drift contribution and its time dependence.</li><li><b>Part (c), 3 points:</b> Defines a valid mean-square or equivalent statistical estimator.</li><li><b>Part (d), 3 points:</b> Provides four relevant checks tied to identified assumptions.</li></ul><p><b>Acceptable alternatives.</b> A likelihood or Bayesian trajectory model is acceptable if it estimates diffusion, drift, and measurement noise explicitly. Four well-justified controls from the solution list or comparable alternatives earn full credit.</p><p><b>Common errors and transfer check.</b> Do not use speed units for diffusion, treat one endpoint as an ensemble, ignore drift curvature, or overfit correlated lags. For transfer, vary drift or localization noise and state how the estimator and controls must change.</p><p><b>Further check.</b> If the flow speed doubles while the diffusion and imaging noise stay fixed, the uncorrected curvature term quadruples. The drift-corrected slope should stay the same.</p>"
 }
});
