Feynman.add('1-45', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>Hold <span class=\"fl-inline\">y</span> constant and factor it out. Only the square of <span class=\"fl-inline\">x</span> changes,</p><span class=\"fl-display\">f=y(x^2+3),\\qquad \\left(\\frac{\\partial f}{\\partial x}\\right)_y=2xy.</span><p>Changing the constraint gives a different slope. At fixed <span class=\"fl-inline\">x</span> the derivative with respect to <span class=\"fl-inline\">y</span> is <span class=\"fl-inline\">x^2+3</span>.</p>",
  "other": {
   "A": "<p>This is exactly <span class=\"fl-inline\">(\\partial f/\\partial y)_x</span>. It changes the variable that was supposed to remain fixed.</p>",
   "B": "<p>The derivative of the separate term <i>3y</i> is zero when <i>y</i> is held fixed, so the added 3 is spurious.</p>",
   "D": "<p>The factor <span class=\"fl-inline\">y</span> remains in the derivative of <span class=\"fl-inline\">x^2y</span>. The separate constant <span class=\"fl-inline\">3y</span> contributes zero.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>Evaluate both contributions to the local change. The negative <span class=\"fl-inline\">y</span> slope multiplies a negative step, so this contribution reinforces the <span class=\"fl-inline\">x</span> term,</p><span class=\"fl-display\">df=4(0.30)-2(-0.20)</span><span class=\"fl-display\">=1.20+0.40=1.60.</span><p>This predicts a finite change only to first order unless the function is linear over the displacement.</p>",
  "other": {
   "A": "<p>The result <span class=\"fl-inline\">0.80</span> would follow from a positive <span class=\"fl-inline\">y</span> step. The stated step is negative.</p>",
   "C": "<p>The result <span class=\"fl-inline\">-0.80</span> comes from reversing the <span class=\"fl-inline\">x</span> contribution. The positive <span class=\"fl-inline\">x</span> slope and step give <span class=\"fl-inline\">+1.20</span>.</p>",
   "D": "<p>This reverses the sign of both local contributions.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 3,
  "why": "<p>The first law gives <span class=\"fl-inline\">\\delta Q=dU+P\\,dV</span> for reversible pressure–volume work. At fixed volume the work term vanishes. Thus heat added per kelvin is</p><span class=\"fl-display\">C_V=\\left(\\frac{\\partial U}{\\partial T}\\right)_V.</span><p>The corresponding constant-pressure heating experiment measures the temperature derivative of enthalpy instead.</p>",
  "other": {
   "A": "<p>This is a thermal pressure coefficient and has pressure-per-temperature units, not heat-capacity units.</p>",
   "B": "<p>This derivative is associated with constant-pressure heating and enthalpy, not constant-volume internal energy.</p>",
   "C": "<p>This derivative measures energy change per volume during an isothermal change.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 4,
  "why": "<p>At fixed volume the ideal-gas pressure is linear in absolute temperature, so <span class=\"fl-inline\">T(\\partial P/\\partial T)_V=TnR/V=P</span>. Subtract the actual pressure,</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T=P-P=0.</span><p>Isothermal expansion can therefore transfer energy as work while leaving the internal energy unchanged.</p>",
  "other": {
   "B": "<p>This omits the subtractive pressure term in the thermodynamic identity.</p>",
   "C": "<p>This omits the heat required to keep the expansion isothermal.</p>",
   "D": "<p>The units are wrong: <i>RT</i> is molar energy, whereas this derivative has pressure units.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 4,
  "why": "<p>At fixed <span class=\"fl-inline\">V</span> the attraction term is independent of <span class=\"fl-inline\">T</span>. Thus <span class=\"fl-inline\">T(\\partial P/\\partial T)_V=RT/(V-b)</span>. Subtract the entire equation of state,</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T</span><span class=\"fl-display\">=\\frac{RT}{V-b}-\\left(\\frac{RT}{V-b}-\\frac a{V^2}\\right)</span><span class=\"fl-display\">=\\frac a{V^2}.</span><p>The excluded-volume term cancels. For <span class=\"fl-inline\">a&gt;0</span> separating the molecules increases internal energy at fixed temperature.</p>",
  "other": {
   "A": "<p>Attraction makes energy rise when molecules are separated, so the sign is positive for increasing volume.</p>",
   "B": "<p>This is the thermal-pressure term before subtracting the total pressure.</p>",
   "D": "<p>No such product follows from differentiating the stated equation of state.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 4,
  "why": "<p>With <span class=\"fl-inline\">T</span> fixed, <span class=\"fl-inline\">dU=(\\partial U/\\partial V)_T\\,dV</span>. The reversible heat must also cover the expansion work,</p><span class=\"fl-display\">\\delta Q_{\\rm rev}=dU+P\\,dV</span><span class=\"fl-display\">=T\\left(\\frac{\\partial P}{\\partial T}\\right)_VdV.</span><p>For an ideal gas the coefficient reduces to <span class=\"fl-inline\">P</span>, consistent with <span class=\"fl-inline\">dU=0</span> on that isotherm.</p>",
  "other": {
   "A": "<p>This is neither the heat nor the work-by-system sign used here; it ignores the thermal response.</p>",
   "C": "<p>An isothermal path has <i>dT=0</i>, and <i>C<sub>V</sub>dT</i> is not the required heat.</p>",
   "D": "<p>The differential is mismatched: an energy-per-volume coefficient must multiply <i>dV</i>, not <i>dT</i>.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 5,
  "why": "<p>The slope at fixed volume has units <span class=\"fl-inline\">\\mathrm{Pa/K}</span>. Multiplication by absolute temperature cancels kelvin and leaves pascals. This also matches the units of <span class=\"fl-inline\">(\\partial U/\\partial V)_T</span> because <span class=\"fl-inline\">1\\,\\mathrm{J/m^3}=1\\,\\mathrm{Pa}</span>.</p>",
  "other": {
   "A": "<p>An additional volume factor would be needed to obtain energy.</p>",
   "B": "<p>Multiplying the derivative by temperature cancels the per-kelvin unit.</p>",
   "C": "<p>The derivative concerns pressure, not volume response.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 5,
  "why": "<p>Continuous second derivatives make the order of mixed differentiation immaterial. For example, differentiating <span class=\"fl-inline\">f=x^2y</span> first in <span class=\"fl-inline\">x</span> gives <span class=\"fl-inline\">2xy</span> and first in <span class=\"fl-inline\">y</span> gives <span class=\"fl-inline\">x^2</span>. Each remaining derivative gives <span class=\"fl-inline\">2x</span>. The same symmetry applied to thermodynamic potentials produces the Maxwell relations.</p>",
  "other": {
   "B": "<p>The first derivatives describe different directions and need not be equal.</p>",
   "C": "<p>A state function can change; exactness means endpoint independence, not zero change.</p>",
   "D": "<p>Smooth functions may be nonlinear while retaining equal mixed derivatives.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 5,
  "why": "<p>The endpoints determine <span class=\"fl-inline\">\\Delta U</span>. If two paths do different amounts of work, the first law requires their heat inputs to differ by the same amount,</p><span class=\"fl-display\">Q_1-Q_2=W_1-W_2.</span><p>Thus heat describes an energy transfer along a process. It cannot be read from the state alone.</p>",
  "other": {
   "A": "<p>Internal energy is fixed by the equilibrium state.</p>",
   "C": "<p>Enthalpy is the state-function combination <i>U+PV</i>.</p>",
   "D": "<p>Entropy is a state function even though its change may be computed on a reversible comparison path.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 5,
  "why": "<p>Compare two nearby isotherms at the same volume. Their vertical separation is <span class=\"fl-inline\">dP=(\\partial P/\\partial T)_V\\,dT</span>. Multiplying by the volume span <span class=\"fl-inline\">dV</span> of the upper isothermal leg gives the leading enclosed area,</p><span class=\"fl-display\">W_{\\rm cycle}\\simeq dP\\,dV.</span><p>The adiabatic sides may be tilted. The area uses the separation at fixed volume, not the pressure change along a tilted side.</p>",
  "other": {
   "A": "<p>Pressure times temperature does not have work units.</p>",
   "B": "<p>Temperature times volume is not an energy.</p>",
   "D": "<p>This is an energy change along an isochoric path, not loop area.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 6,
  "why": "<p>Stretching work enters the band, so <span class=\"fl-inline\">dU=\\delta Q+F\\,dL</span>. Its analog of gas pressure is <span class=\"fl-inline\">-F</span>. The reversible isothermal heat is therefore</p><span class=\"fl-display\">\\delta Q_T=-T\\left(\\frac{\\partial F}{\\partial T}\\right)_L dL&lt;0.</span><p>The band releases heat on extension and absorbs it when the same path is reversed.</p>",
  "other": {
   "B": "<p>This misses the minus sign created by mapping pressure to negative tension.</p>",
   "C": "<p>A zero heat transfer on this nonzero step would require vanishing temperature slope, contrary to the given positive slope.</p>",
   "D": "<p>Mechanical work and heat are distinct transfers and need not have equal magnitudes.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 6,
  "why": "<p>First multiply the tension slope by <span class=\"fl-inline\">T</span> to obtain a force of <span class=\"fl-inline\">6.0\\,\\mathrm N</span>. The reversible isothermal relation supplies a minus sign for heat entering the stretched band,</p><span class=\"fl-display\">Q_T=-(6.0\\,\\mathrm N)(0.050\\,\\mathrm m)</span><span class=\"fl-display\">=-0.30\\,\\mathrm J.</span><p>The negative sign means <span class=\"fl-inline\">0.30\\,\\mathrm J</span> leaves the band.</p>",
  "other": {
   "A": "<p>The magnitude is right but the heat-flow direction is reversed.</p>",
   "B": "<p>The product <span class=\"fl-inline\">-T(\\partial F/\\partial T)_L</span> is <span class=\"fl-inline\">-6.0\\,\\mathrm N</span>. Multiplying by the extension converts this force to energy.</p>",
   "C": "<p>The number <span class=\"fl-inline\">6.0</span> describes the magnitude of the force coefficient. The heat also requires the extension and the sign for work on the band.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 6,
  "why": "<p>Add the pressure–volume product to internal energy to form enthalpy. The product rule explains why this combination is useful,</p><span class=\"fl-display\">H=U+PV,\\qquad dH=dU+P\\,dV+V\\,dP.</span><p>For a simple compressible system the <span class=\"fl-inline\">P\\,dV</span> term cancels the expansion work in <span class=\"fl-inline\">dU</span>, making fixed-pressure heat calculations particularly direct.</p>",
  "other": {
   "A": "<p>This sign would not cancel the <i>-P dV</i> term when the product differential is added.</p>",
   "C": "<p>This is related to a free-energy combination, not enthalpy.</p>",
   "D": "<p>Heat and work are path transfers, so their sum cannot define an equilibrium state function.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 7,
  "why": "<p>For constant pressure and only expansion work, <span class=\"fl-inline\">W=P(V_2-V_1)</span>. The first law gives</p><span class=\"fl-display\">Q=\\Delta U+P\\Delta V</span><span class=\"fl-display\">=\\Delta(U+PV)=\\Delta H.</span><p>If pressure varies, the change in <span class=\"fl-inline\">PV</span> also contains the effect of <span class=\"fl-inline\">V\\,dP</span> and this argument no longer applies.</p>",
  "other": {
   "A": "<p>Internal energy omits the expansion-work contribution at constant pressure.</p>",
   "B": "<p>The sign is reversed for heat entering the system.</p>",
   "D": "<p>The first law gives <i>Q=Δ U+PΔ V</i>, not the stated difference.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 7,
  "why": "<p>For a fixed amount of ideal gas, <span class=\"fl-inline\">V=nRT/P</span>. At constant pressure <span class=\"fl-inline\">T(\\partial V/\\partial T)_P=V</span>, so</p><span class=\"fl-display\">\\left(\\frac{\\partial H}{\\partial P}\\right)_T=V-V=0.</span><p>The same result follows from <span class=\"fl-inline\">H=U(T)+nRT</span>. Once <span class=\"fl-inline\">T</span> is fixed, neither term changes with pressure.</p>",
  "other": {
   "B": "<p>The term <span class=\"fl-inline\">V</span> is only part of <span class=\"fl-inline\">(\\partial H/\\partial P)_T</span>. For an ideal gas <span class=\"fl-inline\">T(\\partial V/\\partial T)_P=nRT/P=V</span>, so the thermal expansion term cancels it.</p>",
   "C": "<p>This would require twice the thermal contribution rather than cancellation.</p>",
   "D": "<p>Energy divided by pressure has dimensions of volume. The quantity <span class=\"fl-inline\">RT/P^2</span> is molar volume divided by pressure.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 7,
  "why": "<p>With charge <span class=\"fl-inline\">Z</span> delivered to the load, electrical work leaves the cell. The reversible heat per unit charge is <span class=\"fl-inline\">T(\\partial E/\\partial T)_Z=-0.15\\,\\mathrm V</span>. Subtract the electrical work per unit charge,</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial Z}\\right)_T=-0.15\\,\\mathrm V-1.20\\,\\mathrm V</span><span class=\"fl-display\">=-1.35\\,\\mathrm{J/C}.</span><p>Both transfers reduce the cell's internal energy in this convention.</p>",
  "other": {
   "A": "<p>Both the voltage term and the temperature-coefficient contribution have the wrong combined sign.</p>",
   "B": "<p>This subtracts the magnitude of the thermal term from a positive voltage but ignores the stated mapping.</p>",
   "C": "<p>The sign is plausible, but the magnitudes should add: <i>0.15+1.20</i>.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 7,
  "why": "<p>Write the gas law as <span class=\"fl-inline\">PV=nR\\theta</span> in terms of the kinetic temperature <span class=\"fl-inline\">\\theta</span>. For an ideal gas the internal energy is independent of volume at fixed temperature. The thermodynamic identity then implies</p><span class=\"fl-display\">T\\frac{d\\theta}{dT}=\\theta.</span><p>Thus <span class=\"fl-inline\">d\\ln\\theta=d\\ln T</span>, so the two temperatures differ by a constant factor. Choosing the same unit fixes that factor to one.</p>",
  "other": {
   "A": "<p>No particular material thermometer defines the thermodynamic scale.</p>",
   "B": "<p>Real gases deviate; the agreement concerns the ideal-gas limit and scale calibration.</p>",
   "D": "<p>Celsius zero is an arbitrary reference near water's freezing point.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 8,
  "why": "<p>At fixed volume the pressure is proportional to the absolute temperature. Raising an ideal gas from <span class=\"fl-inline\">300</span> to <span class=\"fl-inline\">600\\,\\mathrm K</span> doubles its pressure. The same temperatures are <span class=\"fl-inline\">26.85</span> and <span class=\"fl-inline\">326.85\\,^\\circ\\mathrm C</span>, whose ratio differs from two because the Celsius scale has an additive offset.</p>",
  "other": {
   "A": "<p>Kelvin and Celsius degree intervals are equal in size.</p>",
   "C": "<p>Celsius can represent negative values; that is not the issue.</p>",
   "D": "<p>Pressure units are independent of the temperature unit.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 8,
  "why": "<p>Decide which body receives the mechanical energy. With work on the system counted positive, extension of a band under tension contributes <span class=\"fl-inline\">+F\\,dL</span>. Expansion of a gas against pressure contributes <span class=\"fl-inline\">-P\\,dV</span>. The displacement can be positive in both cases even though the transfers are opposite.</p>",
  "other": {
   "A": "<p>Generalized forces may be tension, voltage, surface tension, or other coefficients.</p>",
   "B": "<p>Letter substitution without an energy ledger is a common source of sign errors.</p>",
   "C": "<p>The sign cannot be defined until the system is named.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 8,
  "why": "<p>Compare loading and unloading on a force–length plot. If tension on extension exceeds tension on return at the same length, the net work input is</p><span class=\"fl-display\">W_{\\rm in}=\\oint F\\,dL&gt;0.</span><p>A persistent loop at fixed temperature means energy is dissipated each cycle. Moving slowly can reduce rate-dependent losses while leaving hysteresis.</p>",
  "other": {
   "B": "<p>Energy conservation remains valid at every rate.</p>",
   "C": "<p>A slowly equilibrated band can have a well-defined temperature.</p>",
   "D": "<p>Length remains a measurable coordinate, although history-dependent behavior may require more state variables.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 9,
  "why": "<p>At fixed temperature a pure liquid and its vapor coexist at one saturation pressure. Moving the piston along the plateau changes how much of each phase is present. Once the last liquid evaporates, further expansion lowers the pressure on the single-phase vapor branch.</p>",
  "other": {
   "A": "<p>Single-phase ideal-gas behavior occurs only on the vapor side under suitable conditions.</p>",
   "B": "<p>Equilibrium states exist throughout the coexistence segment as the phase fraction changes.</p>",
   "D": "<p>Latent heat and internal-energy differences remain important even though pressure is constant.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 9,
  "why": "<p>Use the same amount of substance for latent heat <span class=\"fl-inline\">L</span> and the phase volumes. The mole units cancel in the ratio, leaving</p><span class=\"fl-display\">\\frac{\\mathrm J}{\\mathrm K\\,\\mathrm{m^3}}=\\frac{\\mathrm{Pa}}{\\mathrm K}.</span><p>These are the units of <span class=\"fl-inline\">dP_{\\rm sat}/dT</span>. They can also be written as entropy per unit volume, since <span class=\"fl-inline\">L/T</span> is the entropy change.</p>",
  "other": {
   "A": "<p>Dividing latent energy by temperature and volume removes the pure energy unit.</p>",
   "C": "<p>A volume divided by a pressure has units of <span class=\"fl-inline\">\\mathrm{m^3/Pa}</span>. Here energy is divided by both volume and temperature.</p>",
   "D": "<p>Energy per volume gives pressure alone. Dividing by the absolute temperature contributes a further inverse kelvin.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 9,
  "why": "<p>Convert <span class=\"fl-inline\">40.7\\,\\mathrm{kJ/mol}</span> to <span class=\"fl-inline\">40700\\,\\mathrm{J/mol}</span> before dividing by the product of temperature and molar volume change,</p><span class=\"fl-display\">\\frac{dP_{\\rm sat}}{dT}=\\frac{L}{T\\Delta V}</span><span class=\"fl-display\">=\\frac{40700}{373(0.0306)}\\,\\mathrm{Pa/K}</span><span class=\"fl-display\">\\simeq3.57\\times10^3\\,\\mathrm{Pa/K}.</span><p>The sign is positive because both the heat absorbed and the volume increase are positive on vaporization.</p>",
  "other": {
   "A": "<p>This loses factors from both kilojoules and molar volume.</p>",
   "B": "<p>This is low by about two orders of magnitude.</p>",
   "C": "<p>This is high by about three orders of magnitude.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 9,
  "why": "<p>Neglect the liquid volume and use <span class=\"fl-inline\">V_G=RT/P</span> per mole. The Clapeyron equation then gives <span class=\"fl-inline\">dP/P=(L/R)\\,dT/T^2</span>. If <span class=\"fl-inline\">L</span> stays constant, integration yields</p><span class=\"fl-display\">\\ln\\frac{P_2}{P_1}=\\frac{L}{R}\\left(\\frac1{T_1}-\\frac1{T_2}\\right).</span><p>For <span class=\"fl-inline\">T_2&gt;T_1</span> the right side is positive, confirming that the vapor pressure rises.</p>",
  "other": {
   "B": "<p>The right side has units of squared temperature. The left side is a pressure difference.</p>",
   "C": "<p>The coefficient and temperature dependence are both incorrect.</p>",
   "D": "<p>This proportionality describes a fixed-volume ideal gas, not a saturation curve.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 10,
  "why": "<p>Let <span class=\"fl-inline\">x=1/T</span>. The integrated vapor-pressure approximation becomes</p><span class=\"fl-display\">\\ln(P_{\\rm sat}/P_0)=b-\\frac{L}{R}x,</span><p>where the choice of fixed reference pressure <span class=\"fl-inline\">P_0</span> affects only the intercept. The slope is negative, with units of kelvin. A fitted slope <span class=\"fl-inline\">m</span> gives <span class=\"fl-inline\">L=-mR</span>.</p>",
  "other": {
   "A": "<p>The sign must be negative because vapor pressure decreases as reciprocal temperature increases.</p>",
   "B": "<p>The coefficient has the wrong reciprocal magnitude and dimensions.</p>",
   "D": "<p>This is negative but has the wrong coefficient.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 10,
  "why": "<p>Vaporization at fixed pressure usually requires expansion work in addition to the change in internal energy. With only pressure–volume work, the heat absorbed per mole is</p><span class=\"fl-display\">L=U_G-U_L+P(V_G-V_L)</span><span class=\"fl-display\">=H_G-H_L.</span><p>Enthalpy includes the work needed to displace the surroundings.</p>",
  "other": {
   "A": "<p>Vaporization can occur at substantial saturation pressure.</p>",
   "B": "<p>The large gas-liquid volume difference is central to the process.</p>",
   "C": "<p>Energy is conserved. Internal energy can change, but that change alone omits the expansion work.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 10,
  "why": "<p>For ordinary ice melting near atmospheric pressure, the same amount of water occupies less volume as liquid than as solid. In the Clapeyron relation,</p><span class=\"fl-display\">\\frac{dP}{dT}=\\frac{L_f}{T(V_L-V_S)},</span><p>the numerator is positive and the denominator negative. Raising pressure favors the smaller-volume phase and lowers the melting temperature.</p>",
  "other": {
   "A": "<p>For melting, <span class=\"fl-inline\">L_f=T(S_L-S_S)&gt;0</span>. The negative slope comes from the loss of volume as ordinary ice melts.</p>",
   "C": "<p>Thermodynamic temperature is positive in this regime.</p>",
   "D": "<p>Ice has nonzero entropy except in the idealized zero-temperature perfect-crystal limit.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 11,
  "why": "<p>Define the signed transition heat as <span class=\"fl-inline\">L=H_2-H_1</span> and the molar volume change as <span class=\"fl-inline\">\\Delta V=V_2-V_1</span>. Exchanging the phase labels reverses both differences,</p><span class=\"fl-display\">\\frac{-L}{T(-\\Delta V)}=\\frac{L}{T\\Delta V}.</span><p>The same equilibrium curve is traced in the opposite direction.</p>",
  "other": {
   "B": "<p>The slope is a property of the same coexistence curve and does not depend on naming direction.</p>",
   "C": "<p>No factor of two enters when relabeling phases.</p>",
   "D": "<p>The coexistence curve remains physically present.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 11,
  "why": "<p>As the liquid and vapor become indistinguishable, both <span class=\"fl-inline\">V_G-V_L</span> and <span class=\"fl-inline\">L</span> tend to zero. Neglecting <span class=\"fl-inline\">V_L</span> and treating <span class=\"fl-inline\">L</span> as constant then breaks down. In the full ratio <span class=\"fl-inline\">L/[T(V_G-V_L)]</span>, vanishing numerator and denominator alone tell us neither the size nor the sign of the limiting slope.</p>",
  "other": {
   "A": "<p>Absolute temperature remains the proper scale.</p>",
   "B": "<p>Liquid and vapor become indistinguishable at a finite critical pressure. Their molar volumes approach one another, making the neglected liquid volume important.</p>",
   "C": "<p>The first law still applies. The approximations that fail are dilute ideal vapor, negligible liquid volume and nearly constant latent heat.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 11,
  "why": "<p>Rearrange the Clapeyron slope to solve for the signed molar heat,</p><span class=\"fl-display\">L=T\\Delta V\\frac{dP}{dT}.</span><p>First multiply the slope by the molar volume change. Since <span class=\"fl-inline\">\\mathrm{Pa\\,m^3}=\\mathrm J</span>, the product is <span class=\"fl-inline\">30\\,\\mathrm{J/(mol\\,K)}</span>. Now multiply by <span class=\"fl-inline\">400\\,\\mathrm K</span> to obtain <span class=\"fl-inline\">12000\\,\\mathrm{J/mol}=12\\,\\mathrm{kJ/mol}</span>.</p>",
  "other": {
   "A": "<p>The numerical result <span class=\"fl-inline\">12</span> belongs with kilojoules per mole. Reporting joules per mole loses a factor of <span class=\"fl-inline\">1000</span>.</p>",
   "B": "<p>Multiplying the volume change by the slope already gives <span class=\"fl-inline\">30\\,\\mathrm{J/(mol\\,K)}</span>. A heat of <span class=\"fl-inline\">120\\,\\mathrm{J/mol}</span> would correspond to only <span class=\"fl-inline\">4\\,\\mathrm K</span>.</p>",
   "D": "<p>The powers of ten in the product give <span class=\"fl-inline\">10^{-4}10^5=10</span>. Using <span class=\"fl-inline\">100</span> there overestimates the heat tenfold.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 11,
  "why": "<p>Start with the exact difference <span class=\"fl-inline\">\\Delta V=V_G(1-V_L/V_G)</span>. A small ratio <span class=\"fl-inline\">V_L/V_G</span> lets us keep only <span class=\"fl-inline\">V_G</span>. A separate ideal-gas approximation gives <span class=\"fl-inline\">V_G\\simeq RT/P</span> per mole. Both steps matter as the vapor becomes denser.</p>",
  "other": {
   "A": "<p>The condensed phase is not being modeled as an ideal gas.</p>",
   "C": "<p>Latent heat enters the slope formula separately. Its value cannot justify ignoring the liquid volume or imposing an ideal vapor equation of state.</p>",
   "D": "<p>Equal volumes make the approximation impossible rather than valid.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 12,
  "why": "<p>Thermodynamics relates the coexistence slope to measurable quantities through <span class=\"fl-inline\">dP/dT=L/(T\\Delta V)</span>. A molecular model might predict the values of <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">\\Delta V</span> from forces and structure. In equilibrium its predictions must satisfy the thermodynamic relation, providing a check on the model.</p>",
  "other": {
   "B": "<p>Thermodynamic differential relations often leave material constants undetermined.</p>",
   "C": "<p>Any valid microscopic model must reproduce macroscopic thermodynamic behavior in the appropriate limit.</p>",
   "D": "<p>Comparing their predictions is a powerful consistency test.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 12,
  "why": "<p>At boiling, the saturation pressure matches the imposed pressure. For ordinary vaporization both <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">V_G-V_L</span> are positive, so the Clapeyron slope <span class=\"fl-inline\">dP_{\\rm sat}/dT</span> is positive. Reaching a higher external pressure therefore requires a higher temperature.</p>",
  "other": {
   "A": "<p>Vaporization latent heat remains positive in the ordinary regime.</p>",
   "B": "<p>Vapor normally remains less dense than liquid.</p>",
   "D": "<p>The gas constant is universal and does not change with pressure.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 12,
  "why": "<p>On melting, set <span class=\"fl-inline\">\\Delta V=V_L-V_S&gt;0</span>. Inverting the Clapeyron slope gives</p><span class=\"fl-display\">\\frac{dT_m}{dP}=\\frac{T_m\\Delta V}{L_f}&gt;0.</span><p>Pressure favors the more compact solid. A higher temperature is needed to bring the liquid back into equilibrium with it.</p>",
  "other": {
   "A": "<p>A positive volume change gives a positive, not negative, melting-curve slope.</p>",
   "B": "<p>Pressure couples to the nonzero phase-volume difference.</p>",
   "C": "<p>Absolute temperature does not change sign.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 13,
  "why": "<p>Write <span class=\"fl-inline\">x</span> for the fraction of moles in the vapor. The molar volume on the plateau is a weighted average,</p><span class=\"fl-display\">V=(1-x)V_L+xV_G,</span><span class=\"fl-display\">x=\\frac{V-V_L}{V_G-V_L}.</span><p>Increasing <span class=\"fl-inline\">V</span> at fixed coexistence temperature raises <span class=\"fl-inline\">x</span> until the last liquid vanishes. The saturation pressure stays fixed throughout the two-phase segment.</p>",
  "other": {
   "B": "<p>The path is an isotherm by construction.</p>",
   "C": "<p>Pressure remains at its saturation value along the ideal equilibrium plateau.</p>",
   "D": "<p>The substance remains chemically the same pure material.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 13,
  "why": "<p>Radiation striking a wall delivers normal momentum. One factor of <span class=\"fl-inline\">\\cos\\theta</span> projects photon momentum onto the normal. Another counts how rapidly the photons cross the surface. For isotropic radiation each of the three squared direction cosines has the same mean and their sum is one. Thus</p><span class=\"fl-display\">P=u\\langle\\cos^2\\theta\\rangle=\\frac u3.</span>",
  "other": {
   "A": "<p>Radiation momentum directions reduce the normal pressure relative to total energy density.</p>",
   "C": "<p>The pressure on one wall involves one squared direction cosine. Isotropy divides the sum of all three, which is one, equally among the axes.</p>",
   "D": "<p>Pressure and energy density both have units <span class=\"fl-inline\">\\mathrm{J/m^3}</span>. Dividing <span class=\"fl-inline\">u</span> by <span class=\"fl-inline\">c</span> instead gives momentum per unit volume.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 13,
  "why": "<p>Gross emission is <span class=\"fl-inline\">j=\\sigma T^4</span>. Divide the new flux by the old to cancel the same material-independent constant,</p><span class=\"fl-display\">\\frac{j(2T)}{j(T)}=\\frac{\\sigma(2T)^4}{\\sigma T^4}=16.</span><p>This factor applies before subtracting any radiation arriving from the surroundings.</p>",
  "other": {
   "A": "<p>The law is not linear in temperature.</p>",
   "B": "<p>A square law would describe neither energy density nor blackbody flux.</p>",
   "C": "<p>A cube law misses one temperature factor.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 13,
  "why": "<p>In a large cavity at thermal equilibrium, <span class=\"fl-inline\">u=aT^4</span> depends only on the absolute temperature. Hence <span class=\"fl-inline\">u</span> stays fixed. The total radiation energy is <span class=\"fl-inline\">U=uV</span>, so it doubles when the volume doubles. Maintaining temperature requires energy exchange with the walls.</p>",
  "other": {
   "A": "<p>Total energy doubles, but density does not.</p>",
   "B": "<p>There is no dilution at equilibrium because additional photons populate the larger cavity at the same temperature.</p>",
   "D": "<p>Equilibrium radiation remains present at nonzero temperature.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 14,
  "why": "<p>Divide the energy density among directions uniformly in solid angle. Only the outward hemisphere contributes, and each ray has normal speed <span class=\"fl-inline\">c\\cos\\theta</span>. With <span class=\"fl-inline\">z=\\cos\\theta</span>, the outward flux is</p><span class=\"fl-display\">j=\\frac{cu}{2}\\int_0^1 z\\,dz=\\frac{cu}{4}.</span><p>Half the rays head out and their average projection factor is one half.</p>",
  "other": {
   "B": "<p>This incorrectly sends all radiation outward normal to the hole.</p>",
   "C": "<p>The dimensions are not power per area.</p>",
   "D": "<p>Even a beam carrying the whole energy density straight out would yield only <span class=\"fl-inline\">cu</span>. The angular spread decreases this flux.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 14,
  "why": "<p>At <span class=\"fl-inline\">500\\,\\mathrm K</span> each black surface emits about <span class=\"fl-inline\">3.54\\times10^3\\,\\mathrm{W/m^2}</span>. In an enclosure at the same temperature the absorbed flux equals the emitted flux, so</p><span class=\"fl-display\">j_{\\rm net}=\\sigma(T_s^4-T_{\\rm env}^4)=0.</span><p>Thermal radiation continues to travel both ways.</p>",
  "other": {
   "A": "<p>This is the gross outward emission but ignores equal incoming radiation.</p>",
   "C": "<p>There is no net inward flux when both temperatures are equal.</p>",
   "D": "<p>Thermal equilibrium makes the net flux well defined.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 14,
  "why": "<p>Insert <span class=\"fl-inline\">U=u(T)V</span> and <span class=\"fl-inline\">P=u(T)/3</span> into the internal-energy identity. Rearranging gives</p><span class=\"fl-display\">T\\frac{du}{dT}=4u,\\qquad u=aT^4.</span><p>Every positive value of <span class=\"fl-inline\">a</span> solves that differential equation. Thus <span class=\"fl-inline\">\\sigma=ac/4</span> needs a measured normalization or an independent microscopic calculation.</p>",
  "other": {
   "A": "<p>The fourth-power scaling is a valid thermodynamic result.</p>",
   "B": "<p>Radiation carries both energy and momentum.</p>",
   "D": "<p>Radiation pressure is measurable and central to the derivation.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 15,
  "why": "<p>The cubic frequency factor supplies three powers of temperature and the integration measure supplies one more,</p><span class=\"fl-display\">\\omega^3d\\omega=\\left(\\frac{k_BT}{\\hbar}\\right)^4 x^3dx.</span><p>The exponential becomes <span class=\"fl-inline\">e^x</span>. All temperature dependence has moved outside the remaining integral, whose value is</p><span class=\"fl-display\">\\int_0^\\infty\\frac{x^3}{e^x-1}\\,dx=\\frac{\\pi^4}{15}.</span>",
  "other": {
   "B": "<p>The Planck spectrum is intrinsically quantum.</p>",
   "C": "<p>Powers of <i>c</i> remain in the prefactor.</p>",
   "D": "<p>The integral still sums contributions from a continuum of frequencies.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 15,
  "why": "<p>At <span class=\"fl-inline\">1000\\,\\mathrm K</span>, the fourth power of the temperature is <span class=\"fl-inline\">10^{12}\\,\\mathrm{K^4}</span>. The gross flux is then <span class=\"fl-inline\">\\sigma T^4=5.67\\times10^4\\,\\mathrm{W/m^2}</span>. Convert this flux to an energy density,</p><span class=\"fl-display\">u=\\frac{4\\sigma T^4}{c}</span><span class=\"fl-display\">\\simeq\\frac{4(5.67\\times10^4)}{2.998\\times10^8}\\,\\mathrm{J/m^3}</span><span class=\"fl-display\">\\simeq7.57\\times10^{-4}\\,\\mathrm{J/m^3}.</span>",
  "other": {
   "A": "<p>This misses the large speed-of-light denominator by many orders.</p>",
   "B": "<p>Substituting this density into <span class=\"fl-inline\">cu/4</span> would give roughly <span class=\"fl-inline\">5.7\\times10^8\\,\\mathrm{W/m^2}</span>, ten thousand times the stated temperature's blackbody flux.</p>",
   "C": "<p>This effectively divides by too many powers of ten.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 15,
  "why": "<p>The pressure equals one third of the energy density. Multiply by volume to obtain <span class=\"fl-inline\">PV=uV/3=U/3</span>, then include the internal energy,</p><span class=\"fl-display\">H=U+PV=U+\\frac U3=\\frac43 U.</span><p>Each term has dimensions of energy.</p>",
  "other": {
   "A": "<p>This equals <i>PV</i>, not total enthalpy.</p>",
   "C": "<p>The pressure-volume contribution is only one third of <i>U</i>.</p>",
   "D": "<p>Both internal energy and pressure-volume contribution are positive at nonzero temperature.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 15,
  "why": "<p>Thermodynamics with <span class=\"fl-inline\">P=u/3</span> fixes the fourth power of temperature. Counting the electromagnetic modes and weighting them with the Planck distribution fixes the coefficient as well,</p><span class=\"fl-display\">\\sigma=\\frac{\\pi^2 k_B^4}{60\\hbar^3c^2}.</span><p>This predicts the absolute emitted power per area at a specified temperature.</p>",
  "other": {
   "A": "<p>Radiation pressure follows from electromagnetic momentum transfer.</p>",
   "B": "<p>For <span class=\"fl-inline\">U=u(T)V</span> and <span class=\"fl-inline\">P=u/3</span>, the identity <span class=\"fl-inline\">(\\partial U/\\partial V)_T=T(\\partial P/\\partial T)_V-P</span> gives <span class=\"fl-inline\">T\\,du/dT=4u</span>. This fixes the temperature dependence <span class=\"fl-inline\">u\\propto T^4</span> while leaving a constant to determine.</p>",
   "D": "<p>Energy conservation is a general law used throughout.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 16,
  "why": "<p>Express the volume response using <span class=\"fl-inline\">T</span> and <span class=\"fl-inline\">P</span> as independent variables. From the definitions,</p><span class=\"fl-display\">\\frac{dV}{V}=\\alpha\\,dT-\\kappa_T\\,dP.</span><p>Holding volume fixed sets the left side to zero. When <span class=\"fl-inline\">\\kappa_T\\ne0</span> the slope needed to compensate thermal expansion is</p><span class=\"fl-display\">\\left(\\frac{\\partial P}{\\partial T}\\right)_V=\\frac{\\alpha}{\\kappa_T}.</span><p>The ratio has units of pressure per kelvin. Its sign depends on <span class=\"fl-inline\">\\alpha</span> for a mechanically stable substance.</p>",
  "other": {
   "A": "<p>The product has incorrect dimensions and sign.</p>",
   "B": "<p>The reciprocal <span class=\"fl-inline\">\\kappa_T/\\alpha</span> has units of kelvin per pascal and is undefined at zero expansion coefficient.</p>",
   "C": "<p>This inverse product carries units of pressure times temperature. It cannot multiply <span class=\"fl-inline\">dT</span> to produce <span class=\"fl-inline\">dP</span>.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 16,
  "why": "<p>Confine a fixed sample in a rigid vessel. Measure pressure after equilibration at <span class=\"fl-inline\">T-h</span> and <span class=\"fl-inline\">T+h</span>. The central slope is</p><span class=\"fl-display\">\\left(\\frac{\\partial P}{\\partial T}\\right)_V\\simeq\\frac{P(T+h)-P(T-h)}{2h}.</span><p>Check the vessel's own thermal expansion, since a changing volume would introduce another contribution to the measured pressure difference.</p>",
  "other": {
   "B": "<p>This measures volume response at fixed pressure instead.</p>",
   "C": "<p>Free expansion does not isolate an equilibrium constant-volume thermal slope.</p>",
   "D": "<p>An arbitrary nonequilibrium path does not define the required response coefficient.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 16,
  "why": "<p>For a small expansion <span class=\"fl-inline\">dV&gt;0</span> at positive pressure, the work delivered to the surroundings is <span class=\"fl-inline\">P\\,dV&gt;0</span>. Energy leaving as work reduces the increase due to heat input,</p><span class=\"fl-display\">dU=\\delta Q-P\\,dV.</span><p>As a sign check, an adiabatic expansion then decreases the internal energy.</p>",
  "other": {
   "A": "<p>This would count outward expansion work as energy entering the system.</p>",
   "B": "<p>This keeps the outward work term negative but also subtracts heat entering the system. Heat input must increase the balance.</p>",
   "D": "<p>This is the negative of the correct balance.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 17,
  "why": "<p>The exact equilibrium slope uses the latent heat and volume change at the temperature of interest. Removing <span class=\"fl-inline\">L</span> from the vapor-pressure integral assumes its variation is negligible over the chosen interval. Over a wider range one may need to integrate with <span class=\"fl-inline\">L(T)</span> inside.</p>",
  "other": {
   "A": "<p>This is the definition of a state function.</p>",
   "C": "<p>This is the first-law balance under the declared simple-work assumptions.</p>",
   "D": "<p>Clapeyron is an exact local equilibrium relation for a first-order phase boundary.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 17,
  "why": "<p>Subtract the actual pressure from the thermal pressure term to get the isothermal internal-energy derivative. The difference is <span class=\"fl-inline\">60\\,\\mathrm{kPa}</span>. Multiplying by the small volume increment gives</p><span class=\"fl-display\">\\Delta U\\simeq(6.0\\times10^4)(5.0\\times10^{-5})\\,\\mathrm J</span><span class=\"fl-display\">=3.0\\,\\mathrm J.</span><p>Independently, the heat supplied is about <span class=\"fl-inline\">13\\,\\mathrm J</span> and the expansion work about <span class=\"fl-inline\">10\\,\\mathrm J</span>. Their difference confirms the sign and magnitude.</p>",
  "other": {
   "A": "<p>This treats both the <span class=\"fl-inline\">13\\,\\mathrm J</span> heat input and the <span class=\"fl-inline\">10\\,\\mathrm J</span> work output as losses. Only the latter leaves the system.</p>",
   "B": "<p>This is the heat input, not the energy remaining after work.</p>",
   "C": "<p>This is the work done by the system.</p>"
  }
 },
 "FRQ-01": {
  "page": 17,
  "why": "<p><b>(a)</b> First treat <span class=\"fl-inline\">y</span> as a constant, then repeat with <span class=\"fl-inline\">x</span> fixed. The exponential contributes only in the second derivative listed here,</p><span class=\"fl-display\">f_x=2xy,\\qquad f_y=x^2+e^y.</span><p><b>(b)</b> At the stated point the factor <span class=\"fl-inline\">y</span> vanishes but <span class=\"fl-inline\">e^0=1</span>. The two slopes are <span class=\"fl-inline\">f_x(2,0)=0</span> and <span class=\"fl-inline\">f_y(2,0)=4+1=5</span>.</p><p><b>(c)</b> Add the two first-order contributions,</p><span class=\"fl-display\">\\Delta f\\simeq f_x\\Delta x+f_y\\Delta y</span><span class=\"fl-display\">=0(0.010)+5(-0.020)=-0.100.</span><p>Direct substitution gives <span class=\"fl-inline\">f(2.01,-0.02)-f(2,0)\\simeq-0.100603</span>. The difference comes from terms beyond first order.</p><p><b>(d)</b> A partial derivative probes a single coordinate direction. Along a curve parameterized by <span class=\"fl-inline\">t</span> both components can contribute,</p><span class=\"fl-display\">\\frac{df}{dt}=f_x\\frac{dx}{dt}+f_y\\frac{dy}{dt}.</span><p>Here the <span class=\"fl-inline\">x</span> term vanishes at the initial point, yet the <span class=\"fl-inline\">x</span> displacement enters the finite change through the product with <span class=\"fl-inline\">y</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Hold the other coordinate fixed in each derivative. Obtain <span class=\"fl-inline\">2xy</span>. Obtain <span class=\"fl-inline\">x^2+e^y</span>.</li><li><b>Part (b), 3 points.</b> Substitute the base point. Find the zero <span class=\"fl-inline\">x</span> slope. Find the <span class=\"fl-inline\">y</span> slope of five.</li><li><b>Part (c), 3 points.</b> Set up the linear differential. Include the sign of the <span class=\"fl-inline\">y</span> step. Report <span class=\"fl-inline\">-0.100</span> as an estimate.</li><li><b>Part (d), 3 points.</b> Describe the constraint in a partial derivative. Combine both directional responses. Recognize that the first contribution vanishes only locally here.</li></ul><h4>Alternative approach</h4><p>Differentiate <span class=\"fl-inline\">f(2+0.010t,-0.020t)</span> at <span class=\"fl-inline\">t=0</span> to get the linear estimate along the specified displacement.</p><h4>Common errors</h4><p>The exponential term has zero derivative with respect to <span class=\"fl-inline\">x</span> but contributes one to <span class=\"fl-inline\">f_y</span> at the base point. Omitting that one changes the estimate to <span class=\"fl-inline\">-0.080</span>.</p>"
 },
 "FRQ-02": {
  "page": 18,
  "why": "<p><b>(a)</b> Vary the temperature at fixed volume and the volume at fixed temperature. The two partial derivatives supply the coefficients,</p><span class=\"fl-display\">C_V=\\left(\\frac{\\partial U}{\\partial T}\\right)_V,</span><span class=\"fl-display\">dU=C_V\\,dT+\\left(\\frac{\\partial U}{\\partial V}\\right)_T dV.</span><p><b>(b)</b> For the small displacement, use the coefficients at the initial state. The temperature term gives <span class=\"fl-inline\">30.0(1.50)=45.0\\,\\mathrm J</span>. The volume term gives <span class=\"fl-inline\">(2.00\\times10^5)(2.00\\times10^{-5})=4.00\\,\\mathrm J</span>. Hence</p><span class=\"fl-display\">\\Delta U\\simeq45.0\\,\\mathrm J+4.00\\,\\mathrm J=49.0\\,\\mathrm J.</span><p><b>(c)</b> Positive heat enters the system. Positive work leaves it. With only quasistatic pressure–volume work, <span class=\"fl-inline\">dU=\\delta Q-P\\,dV</span>.</p><p><b>(d)</b> Holding <span class=\"fl-inline\">T</span> fixed does not set <span class=\"fl-inline\">\\delta Q</span> to zero. For a reversible isothermal displacement the heat per unit volume is <span class=\"fl-inline\">T(\\partial P/\\partial T)_V</span>. Subtracting the work contribution gives</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T=T\\left(\\frac{\\partial P}{\\partial T}\\right)_V-P.</span>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the temperature term and its constraint. Identify <span class=\"fl-inline\">C_V</span>. Add the volume term at fixed temperature.</li><li><b>Part (b), 3 points.</b> Obtain <span class=\"fl-inline\">45.0\\,\\mathrm J</span>. Obtain <span class=\"fl-inline\">4.00\\,\\mathrm J</span>. Add to find about <span class=\"fl-inline\">49.0\\,\\mathrm J</span>.</li><li><b>Part (c), 3 points.</b> State the heat direction. State the work direction. Write a consistent balance.</li><li><b>Part (d), 3 points.</b> Distinguish fixed temperature from zero heat. Identify the missing heat contribution. Give the resulting derivative or a valid counterexample.</li></ul><h4>Alternative approach</h4><p>Use work on the system, <span class=\"fl-inline\">\\delta W_{\\rm on}=-P\\,dV</span>, and add it to the heat. An ideal gas with zero isothermal energy derivative provides a counterexample in part (d).</p><h4>Common errors</h4><p>Multiply each coefficient by the change of its own variable. The volume derivative has pressure units, which become energy only after multiplication by volume.</p>"
 },
 "FRQ-03": {
  "page": 19,
  "why": "<p><b>(a)</b> The working substance expands on the hot isotherm, cools by reversible adiabatic expansion, compresses on the cold isotherm and returns to the hot state by reversible adiabatic compression. This circuit is clockwise.</p><p><b>(b)</b> The small loop approaches a parallelogram. The vertical gap between isotherms at the same volume is <span class=\"fl-inline\">dP=(\\partial P/\\partial T)_VdT</span>. Multiplying by the horizontal span of the hot leg gives the leading area,</p><span class=\"fl-display\">W_{\\rm loop}\\simeq dP\\,dV.</span><p><b>(c)</b> The reversible efficiency is <span class=\"fl-inline\">1-(T-dT)/T=dT/T</span>. Equate the two leading expressions for the work,</p><span class=\"fl-display\">\\delta Q_T\\frac{dT}{T}=\\left(\\frac{\\partial P}{\\partial T}\\right)_V dT\\,dV.</span><p>Cancel <span class=\"fl-inline\">dT</span> and multiply by <span class=\"fl-inline\">T</span> to obtain <span class=\"fl-inline\">\\delta Q_T=T(\\partial P/\\partial T)_VdV</span>.</p><p><b>(d)</b> Apply the first law to the hot leg alone, where <span class=\"fl-inline\">dU=(\\partial U/\\partial V)_T dV</span>. The gas does work <span class=\"fl-inline\">P\\,dV</span>, so</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T=\\frac{\\delta Q_T}{dV}-P</span><span class=\"fl-display\">=T\\left(\\frac{\\partial P}{\\partial T}\\right)_V-P.</span>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the two isotherms. Connect them by two reversible adiabats. Order the four legs for an engine.</li><li><b>Part (b), 3 points.</b> Use the enclosed area. Measure pressure separation at fixed volume. Multiply by the volume span with positive orientation.</li><li><b>Part (c), 3 points.</b> Evaluate the Carnot efficiency. Equate efficiency times hot heat to the loop work. Cancel <span class=\"fl-inline\">dT</span> and recover the heat relation.</li><li><b>Part (d), 3 points.</b> Select the hot isotherm. Subtract expansion work. Divide by <span class=\"fl-inline\">dV</span> and substitute the heat.</li></ul><h4>Alternative approach</h4><p>For an independent check use <span class=\"fl-inline\">dF=-S\\,dT-P\\,dV</span>. Equality of mixed derivatives gives <span class=\"fl-inline\">(\\partial S/\\partial V)_T=(\\partial P/\\partial T)_V</span>. The small-loop geometry still needs to be explained.</p><h4>Common errors</h4><p>The loop work is second order in the small increments. Dropping their product removes the entire work being compared.</p>"
 },
 "FRQ-04": {
  "page": 20,
  "why": "<p><b>(a)</b> At fixed volume the attraction term has no temperature dependence. The first term is linear in temperature with slope</p><span class=\"fl-display\">\\left(\\frac{\\partial P}{\\partial T}\\right)_V=\\frac{R}{V-b}.</span><p><b>(b)</b> Subtract the full pressure from the temperature times that slope,</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T</span><span class=\"fl-display\">=\\frac{RT}{V-b}-\\left(\\frac{RT}{V-b}-\\frac a{V^2}\\right)</span><span class=\"fl-display\">=\\frac a{V^2}.</span><p><b>(c)</b> Integration with respect to volume leaves a function of the variable held fixed,</p><span class=\"fl-display\">U(T,V)=g(T)-\\frac aV.</span><p>The equation of state alone cannot fix <span class=\"fl-inline\">g(T)</span>. Calorimetry gives <span class=\"fl-inline\">g'(T)=C_V</span> in this model.</p><p><b>(d)</b> The excluded volume changes the coefficient of a term proportional to <span class=\"fl-inline\">T</span>, so it drops out of <span class=\"fl-inline\">T P_T-P</span>. Attraction makes separation cost energy for <span class=\"fl-inline\">a&gt;0</span>. In the limit <span class=\"fl-inline\">a=b=0</span>, <span class=\"fl-inline\">P=RT/V</span> and <span class=\"fl-inline\">U=g(T)</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Fix <span class=\"fl-inline\">V</span>. Drop the constant attraction term on differentiation. Find <span class=\"fl-inline\">R/(V-b)</span>.</li><li><b>Part (b), 3 points.</b> Use the thermal pressure identity. Subtract both terms with correct signs. Simplify to <span class=\"fl-inline\">a/V^2</span>.</li><li><b>Part (c), 3 points.</b> Integrate at fixed temperature. Obtain <span class=\"fl-inline\">-a/V</span>. Include the arbitrary function of <span class=\"fl-inline\">T</span>.</li><li><b>Part (d), 3 points.</b> Explain the thermal term cancellation. Connect attraction to increasing energy on expansion. Recover both ideal-gas forms.</li></ul><h4>Alternative approach</h4><p>Between two volumes at fixed temperature the equivalent result is <span class=\"fl-inline\">\\Delta U=a(1/V_1-1/V_2)</span>. A reference energy at one volume can still depend on <span class=\"fl-inline\">T</span>.</p><h4>Common errors</h4><p>Writing <span class=\"fl-inline\">+a/V</span> in the energy would give a negative volume derivative. Differentiation checks both the sign and the power of <span class=\"fl-inline\">V</span>.</p>"
 },
 "FRQ-05": {
  "page": 20,
  "why": "<p><b>(a)</b> During extension the applied tension does positive work on the band. With heat entering positive, the balance is</p><span class=\"fl-display\">dU=\\delta Q+F\\,dL.</span><p><b>(b)</b> Compare with the gas contribution <span class=\"fl-inline\">-P\\,dV</span>. The role of pressure is played by <span class=\"fl-inline\">-F</span> and that of volume by <span class=\"fl-inline\">L</span>. Therefore</p><span class=\"fl-display\">\\delta Q_T=-T\\left(\\frac{\\partial F}{\\partial T}\\right)_L dL.</span><p><b>(c)</b> At constant temperature and slope, integrate over the extension,</p><span class=\"fl-display\">Q_T=-(300)(0.015)(0.100)\\,\\mathrm J</span><span class=\"fl-display\">=-0.450\\,\\mathrm J.</span><p>The band releases heat even as it receives mechanical work.</p><p><b>(d)</b> Calibrate the force and heat sensors, control bath temperature and monitor the band's temperature. Cycle between the same endpoints at successively lower rates. Compare the two heat transfers and the area <span class=\"fl-inline\">\\oint F\\,dL</span>. In the reversible limit the heats cancel and the force curves retrace. A persistent area signals dissipation.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose the band as the system. Count external tensile work as input. Write the signed first law.</li><li><b>Part (b), 3 points.</b> Match <span class=\"fl-inline\">V</span> to <span class=\"fl-inline\">L</span>. Match <span class=\"fl-inline\">P</span> to <span class=\"fl-inline\">-F</span>. Use the tension slope at fixed length.</li><li><b>Part (c), 3 points.</b> Integrate over the stated length. Obtain a magnitude of <span class=\"fl-inline\">0.450\\,\\mathrm J</span>. Interpret the negative sign.</li><li><b>Part (d), 3 points.</b> Match the temperature and length endpoints. Vary speed and compare both directions. Test the loop area or net cycle heat in the slow limit.</li></ul><h4>Alternative approach</h4><p>Defining work by the band as <span class=\"fl-inline\">-F\\,dL</span> gives the same first law after subtracting that work.</p><h4>Common errors</h4><p>Rapid stretching can raise temperature when heat cannot escape. It does not directly measure the isothermal heat calculated here.</p>"
 },
 "FRQ-06": {
  "page": 21,
  "why": "<p><b>(a)</b> Electrical work <span class=\"fl-inline\">E\\,dZ</span> leaves the cell. Replacing <span class=\"fl-inline\">P,V</span> by <span class=\"fl-inline\">E,Z</span> in the isothermal identity gives</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial Z}\\right)_T=T\\left(\\frac{\\partial E}{\\partial T}\\right)_Z-E.</span><p>The first term accounts for reversible heat per unit charge and the second for work output.</p><p><b>(b)</b> The temperature term is <span class=\"fl-inline\">(298)(-3.00\\times10^{-4})=-0.0894\\,\\mathrm V</span>. Subtract the cell voltage to obtain</p><span class=\"fl-display\">-0.0894-1.05=-1.1394</span><p>in joules per coulomb, keeping extra digits for conversion.</p><p><b>(c)</b> Multiply by charge transferred per mole,</p><span class=\"fl-display\">(-1.1394)(96485)\\,\\mathrm{J/mol}</span><span class=\"fl-display\">\\simeq-1.10\\times10^2\\,\\mathrm{kJ/mol}.</span><p>The stated direction corresponds to a loss of internal energy by the cell.</p><p><b>(d)</b> At each temperature let the cell equilibrate at the same state of charge. A high-impedance reading approximates the reversible voltage. Under load, internal resistance, concentration gradients and polarization change the terminal voltage. Their temperature dependence would contaminate the inferred heat coefficient.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Establish the sign of electrical work. Hold <span class=\"fl-inline\">Z</span> fixed in the thermal slope. Subtract <span class=\"fl-inline\">E</span> from the heat coefficient.</li><li><b>Part (b), 3 points.</b> Calculate the signed temperature term. Find the negative sum. Give volts or joules per coulomb.</li><li><b>Part (c), 3 points.</b> Use one Faraday per mole. Cancel charge units and convert joules to kilojoules. Retain the sign and roughly <span class=\"fl-inline\">110\\,\\mathrm{kJ/mol}</span> magnitude.</li><li><b>Part (d), 3 points.</b> Specify an equilibrated open circuit. Maintain the same charge state. Explain how at least one load effect biases the measured slope.</li></ul><h4>Alternative approach</h4><p>Reversing the defined charge direction also reverses the conjugate voltage and the signed energy change per charge. The physical energy loss on discharge agrees.</p><h4>Common errors</h4><p>A volt measures energy per charge. Multiply by <span class=\"fl-inline\">F_A</span> once for a mole of singly charged transfers. A constant-pressure cell with expansion work would require a different energy balance.</p>"
 },
 "FRQ-07": {
  "page": 22,
  "why": "<p><b>(a)</b> Apply the product rule before substituting the first law,</p><span class=\"fl-display\">dH=dU+P\\,dV+V\\,dP</span><span class=\"fl-display\">=\\delta Q+V\\,dP.</span><p>The pressure times the volume increment cancels between the two expressions.</p><p><b>(b)</b> At constant pressure <span class=\"fl-inline\">dP=0</span>. With only pressure–volume work and negligible changes in bulk kinetic and potential energy, integration gives <span class=\"fl-inline\">Q_P=\\Delta H</span>. Additional electrical work, for example, would enter the balance separately.</p><p><b>(c)</b> For reversible changes <span class=\"fl-inline\">dH=T\\,dS+V\\,dP</span>. Differentiating <span class=\"fl-inline\">G=H-TS</span> gives <span class=\"fl-inline\">dG=-S\\,dT+V\\,dP</span>. Equality of mixed partials implies</p><span class=\"fl-display\">\\left(\\frac{\\partial S}{\\partial P}\\right)_T=-\\left(\\frac{\\partial V}{\\partial T}\\right)_P.</span><p>Insert this into the pressure derivative of <span class=\"fl-inline\">H</span> at fixed <span class=\"fl-inline\">T</span>,</p><span class=\"fl-display\">\\left(\\frac{\\partial H}{\\partial P}\\right)_T=V-T\\left(\\frac{\\partial V}{\\partial T}\\right)_P.</span><p><b>(d)</b> The ideal-gas temperature slope is <span class=\"fl-inline\">nR/P=V/T</span> at fixed pressure. The two terms give <span class=\"fl-inline\">V-T(V/T)=0</span>, so the enthalpy depends on temperature alone for a fixed amount of ideal gas.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Start with <span class=\"fl-inline\">H=U+PV</span>. Include both product terms. Cancel <span class=\"fl-inline\">P\\,dV</span> and retain <span class=\"fl-inline\">V\\,dP</span>.</li><li><b>Part (b), 3 points.</b> Fix pressure. Specify the work and energy assumptions. Integrate to <span class=\"fl-inline\">Q_P=\\Delta H</span>.</li><li><b>Part (c), 3 points.</b> Express the enthalpy response at fixed <span class=\"fl-inline\">T</span>. Derive or use the mixed-derivative relation. Obtain the difference with the correct constraints.</li><li><b>Part (d), 3 points.</b> Differentiate <span class=\"fl-inline\">V</span> at fixed <span class=\"fl-inline\">P</span>. Identify <span class=\"fl-inline\">V/T</span>. Show the cancellation.</li></ul><h4>Alternative approach</h4><p>Transform the internal-energy derivative using <span class=\"fl-inline\">V(T,P)</span> and the chain rule. The fixed-pressure identity <span class=\"fl-inline\">P_T+P_V(\\partial V/\\partial T)_P=0</span> produces the same cancellation when the derivatives are defined.</p><h4>Common errors</h4><p>Omitting the <span class=\"fl-inline\">V\\,dP</span> term would incorrectly imply <span class=\"fl-inline\">Q=\\Delta H</span> for a variable-pressure process with expansion work.</p>"
 },
 "FRQ-08": {
  "page": 22,
  "why": "<p><b>(a)</b> Set the volume derivative to zero in the internal-energy identity. With the volume fixed this becomes</p><span class=\"fl-display\">T\\left(\\frac{\\partial P}{\\partial T}\\right)_V=P,</span><span class=\"fl-display\">\\frac{dP}{P}=\\frac{dT}{T}.</span><p><b>(b)</b> Integrate between the initial and final states so the logarithms have dimensionless arguments,</p><span class=\"fl-display\">\\ln\\frac{P_2}{P_1}=\\ln\\frac{T_2}{T_1}.</span><p>Thus <span class=\"fl-inline\">P/T</span> is constant along the isochore.</p><p><b>(c)</b> Multiply the initial pressure by the absolute temperature ratio,</p><span class=\"fl-display\">P_2=90.0\\,\\mathrm{kPa}\\frac{330}{270}</span><span class=\"fl-display\">=110\\,\\mathrm{kPa}.</span><p><b>(d)</b> Kinetic theory makes pressure proportional to kinetic temperature at fixed density. The thermodynamic derivation gives the same proportionality to absolute temperature. Choosing matching units makes the scales coincide. The readings here are <span class=\"fl-inline\">-3.15</span> and <span class=\"fl-inline\">56.85\\,^\\circ\\mathrm C</span>, whose ratio would incorrectly predict a negative final absolute pressure.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Set the energy derivative to zero. Retain the fixed-volume pressure slope. Separate pressure and temperature.</li><li><b>Part (b), 3 points.</b> Use fixed-volume limits. Obtain logarithms of ratios. Conclude <span class=\"fl-inline\">P_2/P_1=T_2/T_1</span>.</li><li><b>Part (c), 3 points.</b> Form the final-to-initial temperature ratio. Apply it to the initial pressure. Give <span class=\"fl-inline\">110\\,\\mathrm{kPa}</span>.</li><li><b>Part (d), 3 points.</b> Connect pressure to both scales. Explain the role of unit calibration. Explain why an additive offset destroys the ratio.</li></ul><h4>Alternative approach</h4><p>Plot <span class=\"fl-inline\">P</span> against absolute temperature. The ideal-gas line through the origin has slope <span class=\"fl-inline\">90.0/270=1/3\\,\\mathrm{kPa/K}</span> for this thermometer.</p><h4>Common errors</h4><p>A real thermometer needs a dilute-gas extrapolation for high accuracy. Neither fixed-volume proportionality nor the ideal-gas energy assumption holds for every real fluid.</p>"
 },
 "FRQ-09": {
  "page": 23,
  "why": "<p><b>(a)</b> With molar volume horizontal and pressure vertical, the compressed liquid has a steep falling branch at small volume. It meets the horizontal line <span class=\"fl-inline\">P=P_{\\rm sat}(T)</span> at <span class=\"fl-inline\">V_L</span>. At <span class=\"fl-inline\">V_G</span> the vapor branch begins and pressure falls with further expansion.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/answer-1-45-09.svg\" width=\"720\" height=\"482\" alt=\"The steep liquid branch on the left and the falling vapor branch on the right meet a flat segment at saturation pressure. Molar volume on the plateau increases from saturated liquid to saturated vapor.\"></button><figcaption>At fixed temperature, increasing the volume along the plateau raises the vapor fraction from zero to one. The branches and volume scale are schematic.</figcaption></figure><p><b>(b)</b> For vapor mole fraction <span class=\"fl-inline\">x</span>, the total molar volume is</p><span class=\"fl-display\">V=V_L+x(V_G-V_L).</span><p>Moving right on the plateau raises <span class=\"fl-inline\">x</span> from zero to one. Heat supplies the latent energy while temperature and pressure stay fixed.</p><p><b>(c)</b> Vaporize on the upper isotherm, then follow a reversible adiabat down to <span class=\"fl-inline\">T-dT</span>. Compress along the colder isotherm and return adiabatically. The lower corners are fixed by equal entropy along each adiabat. They need not coincide exactly with the two lower saturation endpoints. To leading order the work per mole is</p><span class=\"fl-display\">W\\simeq (V_G-V_L)\\,dP,</span><p>where <span class=\"fl-inline\">dP</span> is the separation of the two plateau pressures.</p><p><b>(d)</b> Use a pure sample and allow time for phase equilibrium. Maintain uniform temperature in a bath and suppress pressure gradients. Nucleation delays can produce a metastable branch instead of the equilibrium plateau.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Label axes and the steep liquid branch. Draw the plateau from <span class=\"fl-inline\">V_L</span> to <span class=\"fl-inline\">V_G</span>. Continue into the decreasing vapor branch.</li><li><b>Part (b), 3 points.</b> Keep <span class=\"fl-inline\">T</span> and <span class=\"fl-inline\">P</span> fixed. Identify phase fraction as the changing variable. Connect the two ends to saturated liquid and vapor.</li><li><b>Part (c), 3 points.</b> Identify the nearby isotherms. Connect them by two reversible adiabats. Give the leading area with the full upper volume change.</li><li><b>Part (d), 3 points.</b> State one material or equilibration condition. Give a second independent condition. Connect a condition to a departure from a flat plateau.</li></ul><h4>Alternative approach</h4><p>A qualitative sketch with the correct order of branches and labels suffices. It may be traced right to left to show condensation.</p><h4>Common errors</h4><p>The flat segment is on a pressure–volume plot at one temperature. A pressure–temperature plot instead gives one coexistence point for each such plateau.</p>"
 },
 "FRQ-10": {
  "page": 24,
  "why": "<p><b>(a)</b> The upper leg absorbs molar latent heat <span class=\"fl-inline\">L</span>. With sink temperature <span class=\"fl-inline\">T-dT</span>, the efficiency is <span class=\"fl-inline\">dT/T</span>. Equating work per mole to the leading area between plateau pressures gives</p><span class=\"fl-display\">L\\frac{dT}{T}=(V_G-V_L)\\,dP,</span><span class=\"fl-display\">\\frac{dP}{dT}=\\frac{L}{T(V_G-V_L)}.</span><p><b>(b)</b> Convert the latent heat to joules per mole. The stated molar volume difference is already in cubic meters per mole,</p><span class=\"fl-display\">\\frac{dP}{dT}=\\frac{40000}{360(0.0250)}\\,\\mathrm{Pa/K}</span><span class=\"fl-display\">\\simeq4.44\\times10^3\\,\\mathrm{Pa/K}.</span><p><b>(c)</b> Since both <span class=\"fl-inline\">L</span> and <span class=\"fl-inline\">\\Delta V</span> are positive, the saturation pressure rises by about <span class=\"fl-inline\">4.44\\,\\mathrm{kPa}</span> for a small one-kelvin increase near this state. The units follow from <span class=\"fl-inline\">\\mathrm{J/m^3}=\\mathrm{Pa}</span> after canceling the mole factors.</p><p><b>(d)</b> The local Clapeyron equation uses the measured volumes of both phases and the latent heat at that state. The usual exponential formula replaces <span class=\"fl-inline\">V_G</span> by <span class=\"fl-inline\">RT/P</span>, drops <span class=\"fl-inline\">V_L</span> and takes <span class=\"fl-inline\">L</span> approximately constant over the integration interval.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use <span class=\"fl-inline\">L</span> and the Carnot efficiency. Express the leading area. Equate and solve for the slope.</li><li><b>Part (b), 3 points.</b> Convert kilojoules. Use <span class=\"fl-inline\">T\\Delta V=9.00\\,\\mathrm{K\\,m^3/mol}</span>. Obtain the numerical slope.</li><li><b>Part (c), 3 points.</b> Relate sign to the two positive differences. Interpret the local pressure increase. Reduce energy per volume to pressure.</li><li><b>Part (d), 3 points.</b> Distinguish local data from a finite extrapolation. Identify the two volume approximations. Name the extra constant-heat assumption.</li></ul><h4>Alternative approach</h4><p>Specific heat of transition and specific volumes per unit mass give the same slope when every quantity uses the same mass basis.</p><h4>Common errors</h4><p>A pressure interval by itself is not a slope. The calculation divides by absolute temperature as well as by the molar volume change.</p>"
 },
 "FRQ-11": {
  "page": 25,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">V_G-V_L\\simeq RT/P</span>, the local equation gives <span class=\"fl-inline\">dP/dT\\simeq LP/(RT^2)</span>. Dividing by pressure yields</p><span class=\"fl-display\">\\frac{d\\ln(P/P_0)}{dT}\\simeq\\frac{L}{RT^2}.</span><p><b>(b)</b> Hold <span class=\"fl-inline\">L</span> fixed and use <span class=\"fl-inline\">\\int T^{-2}dT=-1/T</span>. The reference pressure cancels between the endpoint logarithms,</p><span class=\"fl-display\">\\ln\\frac{P_2}{P_1}=\\frac{L}{R}\\left(\\frac1{T_1}-\\frac1{T_2}\\right).</span><p><b>(c)</b> With <span class=\"fl-inline\">L=32000\\,\\mathrm{J/mol}</span> and <span class=\"fl-inline\">R=8.314\\,\\mathrm{J/(mol\\,K)}</span>, the logarithm is <span class=\"fl-inline\">0.7075238\\ldots</span>. Keep these digits until after exponentiation,</p><span class=\"fl-display\">P_2=15.0\\,e^{0.7075238\\ldots}\\,\\mathrm{kPa}</span><span class=\"fl-display\">\\simeq30.4\\,\\mathrm{kPa}.</span><p>This exceeds the original pressure, as expected for vaporization with positive <span class=\"fl-inline\">L</span>.</p><p><b>(d)</b> A temperature-dependent latent heat changes the slope directly. Vapor nonideality changes the relation between pressure and molar volume. A growing liquid-to-vapor volume ratio invalidates the approximation <span class=\"fl-inline\">\\Delta V\\simeq V_G</span>. Each can bend the plot.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the ideal molar vapor volume. Neglect the liquid volume. Divide by pressure to get the logarithmic slope.</li><li><b>Part (b), 3 points.</b> Integrate between the specified limits. Use a dimensionless pressure ratio. Put the reciprocal temperatures in the correct order.</li><li><b>Part (c), 3 points.</b> Use consistent energy units. Obtain an exponent near <span class=\"fl-inline\">0.708</span>. Exponentiate and include the initial pressure and units.</li><li><b>Part (d), 3 points.</b> Identify variation of <span class=\"fl-inline\">L</span>. Name vapor nonideality or a change in composition. Identify another independent effect on the phase volumes or transition.</li></ul><h4>Alternative approach</h4><p>Fitting the straight line of slope <span class=\"fl-inline\">-L/R</span> through the given point in reciprocal-temperature coordinates is equivalent. Allow a small rounding difference if the pressure ratio was rounded to <span class=\"fl-inline\">2.03</span> before multiplying. Keeping the full ratio gives <span class=\"fl-inline\">30.4344\\ldots\\,\\mathrm{kPa}</span>.</p><h4>Common errors</h4><p>Using <span class=\"fl-inline\">1/T_2-1/T_1</span> without the leading minus predicts a pressure decrease on warming. Celsius temperatures also give incorrect reciprocal differences.</p>"
 },
 "FRQ-12": {
  "page": 25,
  "why": "<p><b>(a)</b> Use liquid minus solid for both changes. Heat enters on melting, <span class=\"fl-inline\">L_f=H_L-H_S&gt;0</span>, while the specified volume difference is negative. The local relation is</p><span class=\"fl-display\">\\frac{dP}{dT}=\\frac{L_f}{T(V_L-V_S)}.</span><p><b>(b)</b> A cubic centimeter is <span class=\"fl-inline\">10^{-6}\\,\\mathrm{m^3}</span>. Convert kilojoules to joules as well, obtaining</p><span class=\"fl-display\">\\frac{dP}{dT}=\\frac{6010}{273(-1.60\\times10^{-6})}\\,\\mathrm{Pa/K}</span><span class=\"fl-display\">\\simeq-1.38\\times10^7\\,\\mathrm{Pa/K}.</span><p><b>(c)</b> Take the reciprocal before rounding. The inverse slope is <span class=\"fl-inline\">-7.27\\times10^{-8}\\,\\mathrm{K/Pa}</span>. Multiplication by <span class=\"fl-inline\">10^6\\,\\mathrm{Pa/MPa}</span> gives</p><span class=\"fl-display\">\\frac{dT}{dP}\\simeq-0.0727\\,\\mathrm{K/MPa}.</span><p><b>(d)</b> Raising pressure favors the denser liquid, so equilibrium with ordinary ice occurs at a lower temperature. The result is a local tangent. Heat of fusion and the two volumes change with pressure, and other solid phases can become stable.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the melting direction. Identify the positive heat of fusion. Use the volume difference in the same order.</li><li><b>Part (b), 3 points.</b> Convert the signed molar volume. Use <span class=\"fl-inline\">6010\\,\\mathrm{J/mol}</span>. Give the signed pressure slope with units.</li><li><b>Part (c), 3 points.</b> Invert the derivative. Convert the pressure unit in the denominator. Retain the negative sign and correct numerical value.</li><li><b>Part (d), 3 points.</b> Relate pressure to smaller volume. Explain why melting temperature falls. Name a limitation on extrapolation.</li></ul><h4>Alternative approach</h4><p>Directly evaluating <span class=\"fl-inline\">T(V_L-V_S)/L_f</span> avoids rounding the pressure slope. Multiply the result in kelvin per pascal by one million for kelvin per megapascal.</p><h4>Common errors</h4><p>Reversing only the volume difference would predict the opposite pressure effect. To describe freezing, reverse both the phase volumes and the heat of transition.</p>"
 },
 "FRQ-13": {
  "page": 26,
  "why": "<p><b>(a)</b> Denote the slope by <span class=\"fl-inline\">s=dP/dT</span>. Multiply <span class=\"fl-inline\">s=L/(T\\Delta V)</span> by the absolute temperature and molar volume difference,</p><span class=\"fl-display\">L=T\\Delta V\\,s.</span><p><b>(b)</b> The product <span class=\"fl-inline\">\\Delta V\\,s</span> is <span class=\"fl-inline\">9.00\\,\\mathrm{J/(mol\\,K)}</span>. It measures the molar entropy change. Thus</p><span class=\"fl-display\">L=(420)(9.00)\\,\\mathrm{J/mol}</span><span class=\"fl-display\">=3.78\\,\\mathrm{kJ/mol}.</span><p><b>(c)</b> For this product the independent relative variances add to first order,</p><span class=\"fl-display\">\\frac{u_L}{L}\\simeq\\sqrt{0.03^2+0.04^2}=0.050.</span><p>Multiply by <span class=\"fl-inline\">3.78\\,\\mathrm{kJ/mol}</span> to obtain <span class=\"fl-inline\">u_L\\simeq0.19\\,\\mathrm{kJ/mol}</span>. The result is <span class=\"fl-inline\">(3.78\\pm0.19)\\,\\mathrm{kJ/mol}</span> at one standard uncertainty.</p><p><b>(d)</b> Temperature gradients bias the assigned coexistence temperature. Compare sensors in both phases after equilibration. Hysteresis from delayed nucleation can shift the apparent slope. Approach each point from both directions and repeat with longer settling times. Also verify purity and calibrate the pressure gauge over the range used.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the coexistence pressure slope. Use a consistent molar volume change. Isolate <span class=\"fl-inline\">L</span> with <span class=\"fl-inline\">T</span> in the numerator.</li><li><b>Part (b), 3 points.</b> Find the product of slope and volume change. Multiply by <span class=\"fl-inline\">420\\,\\mathrm K</span>. Report the heat with its molar unit.</li><li><b>Part (c), 3 points.</b> Combine independent variances. Obtain <span class=\"fl-inline\">5\\%</span>. Convert it to <span class=\"fl-inline\">0.19\\,\\mathrm{kJ/mol}</span>.</li><li><b>Part (d), 3 points.</b> Identify two possible systematic effects. Pair the first with a control. Pair the second with a different control.</li></ul><h4>Alternative approach</h4><p>A linear sum of <span class=\"fl-inline\">7\\%</span> is a conservative first-order bound if the percentages are bounds. Give partial credit for this interpretation only if the distinction from independent standard uncertainties is stated.</p><h4>Common errors</h4><p>Using <span class=\"fl-inline\">dT/dP</span> in place of <span class=\"fl-inline\">dP/dT</span> reverses the dimensions. The uncertainty calculation cannot remove any systematic offset shared by the measurements.</p>"
 },
 "FRQ-14": {
  "page": 27,
  "why": "<p><b>(a)</b> At fixed temperature the radiation pressure is the same in cavities of different sizes. Total energy is extensive, <span class=\"fl-inline\">U=3P(T)V</span>, giving</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T=3P.</span><p><b>(b)</b> In the identity the fixed-volume pressure slope is the ordinary derivative <span class=\"fl-inline\">dP/dT</span>. Substitution gives</p><span class=\"fl-display\">3P=T\\frac{dP}{dT}-P,</span><span class=\"fl-display\">T\\frac{dP}{dT}=4P.</span><p><b>(c)</b> Separate variables, <span class=\"fl-inline\">dP/P=4\\,dT/T</span>. Relative to a reference state at <span class=\"fl-inline\">T_0&gt;0</span>,</p><span class=\"fl-display\">\\frac{P(T)}{P(T_0)}=\\left(\\frac{T}{T_0}\\right)^4.</span><p>Since <span class=\"fl-inline\">u=3P</span>, the same law holds for energy density, <span class=\"fl-inline\">u=aT^4</span>.</p><p><b>(d)</b> The coefficient <span class=\"fl-inline\">a</span> is an integration constant. With gross flux <span class=\"fl-inline\">j=cu/4</span> the Stefan–Boltzmann coefficient is <span class=\"fl-inline\">\\sigma=ca/4</span>. Its absolute value requires an independent measurement or a microscopic theory of the radiation spectrum.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Express total energy in terms of <span class=\"fl-inline\">P</span> and <span class=\"fl-inline\">V</span>. Hold pressure fixed because <span class=\"fl-inline\">T</span> is fixed. Differentiate to get <span class=\"fl-inline\">3P</span>.</li><li><b>Part (b), 3 points.</b> Use the isothermal energy derivative. Include the negative pressure term. Isolate the factor of four.</li><li><b>Part (c), 3 points.</b> Separate the differential equation. Integrate to get the pressure power law. Use <span class=\"fl-inline\">u=3P</span> to obtain the density scaling.</li><li><b>Part (d), 3 points.</b> Name the unassigned normalization. Connect it to <span class=\"fl-inline\">\\sigma</span>. Explain what supplies its value.</li></ul><h4>Alternative approach</h4><p>Substitute <span class=\"fl-inline\">P=u/3</span> directly to obtain <span class=\"fl-inline\">T\\,du/dT=4u</span>. This yields the same dependence without integrating for pressure first.</p><h4>Common errors</h4><p>Taking <span class=\"fl-inline\">(\\partial U/\\partial V)_T=0</span> confuses total energy with energy density. Twice the volume contains twice the radiation energy at the same temperature.</p>"
 },
 "FRQ-15": {
  "page": 27,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">x=\\hbar\\omega/(k_BT)</span>. The measure changes as <span class=\"fl-inline\">d\\omega=(k_BT/\\hbar)\\,dx</span>. Together with <span class=\"fl-inline\">\\omega^3</span> this gives four powers of temperature,</p><span class=\"fl-display\">u=\\frac{k_B^4T^4}{\\pi^2\\hbar^3c^3}\\,I,</span><span class=\"fl-display\">I=\\int_0^\\infty\\frac{x^3}{e^x-1}\\,dx.</span><p>The remaining integral is a pure number.</p><p><b>(b)</b> For <span class=\"fl-inline\">x&gt;0</span> expand <span class=\"fl-inline\">1/(e^x-1)=\\sum_{m=1}^\\infty e^{-mx}</span>. Each positive term integrates to <span class=\"fl-inline\">\\int_0^\\infty x^3e^{-mx}dx=6/m^4</span>. Using the reciprocal fourth-power sum,</p><span class=\"fl-display\">I=6\\sum_{m=1}^\\infty\\frac1{m^4}=6\\frac{\\pi^4}{90}</span><span class=\"fl-display\">=\\frac{\\pi^4}{15}.</span><p><b>(c)</b> Substitute <span class=\"fl-inline\">I</span> into the energy density and multiply by <span class=\"fl-inline\">c/4</span> for the outward flux,</p><span class=\"fl-display\">j=\\frac{\\pi^2 k_B^4}{60\\hbar^3c^2}T^4.</span><p>Thus <span class=\"fl-inline\">\\sigma=\\pi^2k_B^4/(60\\hbar^3c^2)</span>, in <span class=\"fl-inline\">\\mathrm{W/(m^2\\,K^4)}</span>.</p><p><b>(d)</b> Equilibrium thermodynamics with <span class=\"fl-inline\">P=u/3</span> fixes the temperature exponent. Quantum mode occupations and the electromagnetic mode density supply the spectrum and hence the multiplicative constant. That second step predicts the emitted power at a specified temperature.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define <span class=\"fl-inline\">x</span>. Transform the measure as well as frequency. Factor out <span class=\"fl-inline\">T^4</span> with the correct prefactor.</li><li><b>Part (b), 3 points.</b> Identify an evaluation method. Relate the integral to the fourth-power sum or equivalent evaluation. Give <span class=\"fl-inline\">\\pi^4/15</span>.</li><li><b>Part (c), 3 points.</b> Insert the integral into <span class=\"fl-inline\">u</span>. Apply the angular flux factor. Identify the coefficient of <span class=\"fl-inline\">T^4</span>.</li><li><b>Part (d), 3 points.</b> Give the thermodynamic constraint. Identify the microscopic ingredients. Distinguish the exponent from the absolute normalization.</li></ul><h4>Alternative approach</h4><p>Ordinary frequency <span class=\"fl-inline\">\\nu</span> with <span class=\"fl-inline\">h\\nu=k_BTx</span> gives the equivalent <span class=\"fl-inline\">\\sigma=2\\pi^5k_B^4/(15h^3c^2)</span> because <span class=\"fl-inline\">h=2\\pi\\hbar</span>.</p><h4>Common errors</h4><p>Leaving <span class=\"fl-inline\">d\\omega</span> unchanged loses one power of temperature. Equating energy density directly to energy flux also loses the factor <span class=\"fl-inline\">c/4</span>.</p>"
 },
 "FRQ-16": {
  "page": 28,
  "why": "<p><b>(a)</b> The energy per unit volume per solid angle is <span class=\"fl-inline\">u/(4\\pi)</span>. A ray at angle <span class=\"fl-inline\">\\theta</span> to the outward normal has crossing speed <span class=\"fl-inline\">c\\cos\\theta</span>. Integrate over the outward hemisphere,</p><span class=\"fl-display\">j=\\frac{cu}{4\\pi}\\,2\\pi\\int_0^{\\pi/2}\\cos\\theta\\sin\\theta\\,d\\theta</span><span class=\"fl-display\">=\\frac{cu}{4}.</span><p><b>(b)</b> Square the length conversion to get <span class=\"fl-inline\">A=3.00\\times10^{-6}\\,\\mathrm{m^2}</span>. Multiplying the emitted flux by this area gives</p><span class=\"fl-display\">P_{\\rm out}=A\\sigma(1000\\,\\mathrm K)^4</span><span class=\"fl-display\">=0.1701\\,\\mathrm W\\simeq0.170\\,\\mathrm W.</span><p><b>(c)</b> The incident power is <span class=\"fl-inline\">A\\sigma(300\\,\\mathrm K)^4\\simeq0.001378\\,\\mathrm W</span>. With both surfaces exchanging radiation,</p><span class=\"fl-display\">P_{\\rm net}=A\\sigma(T^4-T_{\\rm env}^4)</span><span class=\"fl-display\">\\simeq0.169\\,\\mathrm W.</span><p>The positive sign denotes net energy loss from the hotter cavity.</p><p><b>(d)</b> Keep the walls nearly isothermal and absorbing enough that repeated reflections bring the radiation to equilibrium. Make the opening small compared with the internal area, so losses barely disturb the cavity field. The geometric calculation also assumes the opening is large compared with the dominant wavelengths.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Restrict to outward directions. Weight by the normal speed. Average to get the factor <span class=\"fl-inline\">1/4</span>.</li><li><b>Part (b), 3 points.</b> Convert aperture area. Use gross flux at the cavity temperature. Obtain <span class=\"fl-inline\">0.170\\,\\mathrm W</span>.</li><li><b>Part (c), 3 points.</b> Evaluate the incoming term. Subtract the fourth powers before rounding. Obtain the outward net power.</li><li><b>Part (d), 3 points.</b> Describe internal thermalization. Explain the small-hole condition or another relevant scale. Connect the conditions to the emitted field.</li></ul><h4>Alternative approach</h4><p>The incoming fraction of the gross output is <span class=\"fl-inline\">(300/1000)^4=0.0081</span>. Multiplying the unrounded output by <span class=\"fl-inline\">0.9919</span> gives the same net power.</p><h4>Common errors</h4><p>The net flux involves the difference of two fourth powers. Raising the temperature difference to the fourth power incorrectly predicts the incoming correction and cannot reverse the flux sign.</p>"
 },
 "FRQ-17": {
  "page": 29,
  "why": "<p><b>(a)</b> Thermal expansion measures fractional volume increase per kelvin at fixed pressure. Isothermal compressibility measures fractional volume decrease per unit pressure increase at fixed temperature,</p><span class=\"fl-display\">\\alpha=\\frac1V\\left(\\frac{\\partial V}{\\partial T}\\right)_P,</span><span class=\"fl-display\">\\kappa_T=-\\frac1V\\left(\\frac{\\partial V}{\\partial P}\\right)_T.</span><p>The minus sign makes <span class=\"fl-inline\">\\kappa_T</span> positive for a stable fluid that contracts under pressure.</p><p><b>(b)</b> Add the two fractional responses and impose constant volume,</p><span class=\"fl-display\">0=\\frac{dV}{V}=\\alpha\\,dT-\\kappa_T\\,dP.</span><p>A rise in pressure compensates for the thermal expansion. The slope is <span class=\"fl-inline\">(\\partial P/\\partial T)_V=\\alpha/\\kappa_T</span>.</p><p><b>(c)</b> The slope is <span class=\"fl-inline\">1.5\\times10^6\\,\\mathrm{Pa/K}</span>. The energy identity then gives</p><span class=\"fl-display\">\\left(\\frac{\\partial U}{\\partial V}\\right)_T=T\\frac{\\alpha}{\\kappa_T}-P</span><span class=\"fl-display\">=(4.50\\times10^8-1.0\\times10^5)\\,\\mathrm{Pa}.</span><p>The unrounded difference is <span class=\"fl-inline\">4.499\\times10^8\\,\\mathrm{J/m^3}</span>, about <span class=\"fl-inline\">4.5\\times10^8\\,\\mathrm{J/m^3}</span> at the precision of the inputs.</p><p><b>(d)</b> A pascal times a cubic meter is a joule. For an ideal gas, <span class=\"fl-inline\">\\alpha=1/T</span> and <span class=\"fl-inline\">\\kappa_T=1/P</span>. Then <span class=\"fl-inline\">T\\alpha/\\kappa_T=P</span> and the energy derivative vanishes.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define expansion at fixed pressure. Define compression at fixed temperature. Include the volume normalization and compression sign.</li><li><b>Part (b), 3 points.</b> Write the volume differential. Impose zero volume change. Solve for the signed pressure slope.</li><li><b>Part (c), 3 points.</b> Obtain the pressure slope. Multiply by temperature and subtract the actual pressure. Give the derivative in pressure or energy-density units.</li><li><b>Part (d), 3 points.</b> Check dimensions. Use both ideal-gas coefficients. Show cancellation.</li></ul><h4>Alternative approach</h4><p>The cyclic derivative rule gives the same result when the minus sign in the compressibility definition is retained.</p><h4>Common errors</h4><p>The result is a derivative. The energy change also depends on the volume increment, which can be very small in a weakly compressible fluid.</p>"
 },
 "FRQ-18": {
  "page": 30,
  "why": "<p><b>(a)</b> Fix the amount and composition. In a calibrated vessel of volume <span class=\"fl-inline\">V_0</span>, measure equilibrium pressures at <span class=\"fl-inline\">T_0-h</span> and <span class=\"fl-inline\">T_0+h</span>, and measure <span class=\"fl-inline\">P_0</span> at <span class=\"fl-inline\">T_0</span>. Correct for vessel expansion. Estimate</p><span class=\"fl-display\">s_V\\simeq\\frac{P(T_0+h)-P(T_0-h)}{2h}.</span><p><b>(b)</b> Prepare the same amount at <span class=\"fl-inline\">(T_0,V_0)</span> in a low-friction piston calorimeter. Expand slowly in a controlled bath. Measure heat <span class=\"fl-inline\">Q</span> entering the gas and the pressure along the path. Compute</p><span class=\"fl-display\">W=\\int_{V_0}^{V_0+\\Delta V}P\\,dV,</span><span class=\"fl-display\">u_V^{\\rm meas}=\\frac{Q-W}{\\Delta V}.</span><p><b>(c)</b> Extrapolate to small steps and equilibrium conditions, then compare</p><span class=\"fl-display\">u_V^{\\rm meas}\\longrightarrow T_0s_V-P_0.</span><p>Both sides have units of pascals. A residual consistent with zero within the propagated uncertainties supports the identity.</p><p><b>(d)</b> Calibrate the pressure and temperature sensors, measure vessel expansion, subtract the calorimeter's own heat uptake and quantify piston friction using reversed strokes. Slower runs expose thermal lag and hysteresis. Smaller steps reduce curvature bias. A persistent friction loop or calibration offset needs its own correction even in the slow limit.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Fix the volume and sample amount. Use nearby equilibrium measurements. Fit or difference the pressure slope.</li><li><b>Part (b), 3 points.</b> Match the starting state. Measure heat and integrated work independently. Divide the internal-energy change by the volume change.</li><li><b>Part (c), 3 points.</b> Use the same state for both sides. Compare with <span class=\"fl-inline\">T_0s_V-P_0</span>. Interpret agreement using units and uncertainty.</li><li><b>Part (d), 3 points.</b> Give four specific corrections or failure modes. Distinguish rate extrapolation from step-size reduction. Identify a bias that can survive extrapolation.</li></ul><h4>Alternative approach</h4><p>Fit a local equilibrium surface <span class=\"fl-inline\">P(T,V)</span> using several calibrated vessel sizes. Differentiate the fit at fixed <span class=\"fl-inline\">V_0</span> and compare it with the separate calorimetric measurement.</p><h4>Common errors</h4><p>Inferring the heat from the identity being tested makes the comparison circular. A separate heat measurement is essential.</p>"
 },
 "FRQ-19": {
  "page": 31,
  "why": "<p><b>(a)</b> Multiply the thermal pressure coefficient times temperature by the volume change for the heat, and the actual pressure by that change for the work,</p><span class=\"fl-display\">Q=(5.00\\times10^5)\\Delta V=10.0\\,\\mathrm J,</span><span class=\"fl-display\">W=(3.20\\times10^5)\\Delta V=6.40\\,\\mathrm J,</span><p>using pressures in pascals and volume in cubic meters.</p><p><b>(b)</b> The first law gives <span class=\"fl-inline\">\\Delta U=Q-W=3.60\\,\\mathrm J</span>. Directly, the isothermal energy derivative is <span class=\"fl-inline\">(500-320)\\,\\mathrm{kPa}=180\\,\\mathrm{kPa}</span>. Thus</p><span class=\"fl-display\">\\Delta U\\simeq(1.80\\times10^5)\\Delta V=3.60\\,\\mathrm J.</span><p><b>(c)</b> The reported balance leaves an unexplained <span class=\"fl-inline\">10.0-6.4-2.0=1.6\\,\\mathrm J</span>. If both transfers are correct and complete, the internal-energy increase is understated by that amount. Otherwise check for an omitted transfer or a measurement error. The residual alone cannot identify a particular instrument.</p><p><b>(d)</b> The pressure slope is measured at fixed <span class=\"fl-inline\">V</span> but the expansion is at fixed <span class=\"fl-inline\">T</span>. Work is positive outward. Use <span class=\"fl-inline\">1\\,\\mathrm{kPa\\,m^3}=1000\\,\\mathrm J</span>. In the ideal-gas limit <span class=\"fl-inline\">T(\\partial P/\\partial T)_V=P</span>, so heat and work cancel in the internal-energy balance.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the respective pressures. Compute positive heat input. Compute positive work output.</li><li><b>Part (b), 3 points.</b> Subtract work from heat. Evaluate the energy derivative. Compare the two changes in joules.</li><li><b>Part (c), 3 points.</b> Form the residual. Find the <span class=\"fl-inline\">1.6\\,\\mathrm J</span> discrepancy. Give a conditional diagnosis.</li><li><b>Part (d), 3 points.</b> Separate the two constraints. Check the work sign and unit conversion. Show the ideal-gas cancellation.</li></ul><h4>Alternative approach</h4><p>Holding the reported <span class=\"fl-inline\">\\Delta U</span> and <span class=\"fl-inline\">W</span> fixed instead would require <span class=\"fl-inline\">Q=8.4\\,\\mathrm J</span>. A proposed experimental uncertainty should be compared quantitatively with the residual.</p><h4>Common errors</h4><p>Isothermal and adiabatic are different constraints. Treating the heat as zero would incorrectly predict a loss of <span class=\"fl-inline\">6.40\\,\\mathrm J</span>.</p>"
 },
 "FRQ-20": {
  "page": 31,
  "why": "<p><b>(a)</b> For a first-order phase boundary in equilibrium the local Clapeyron equation is</p><span class=\"fl-display\">\\frac{dP}{dT}=\\frac{L}{T\\Delta V}.</span><p>To obtain the familiar integrated vapor-pressure formula, use the ideal-vapor molar volume <span class=\"fl-inline\">RT/P</span>, neglect the liquid volume and treat <span class=\"fl-inline\">L</span> as nearly constant over the temperature interval.</p><p><b>(b)</b> For thermal radiation, <span class=\"fl-inline\">P=u/3</span> together with the thermodynamic identity gives <span class=\"fl-inline\">T\\,du/dT=4u</span>. Thus <span class=\"fl-inline\">u=aT^4</span>. The quantum spectrum fixes <span class=\"fl-inline\">a</span> and the distribution over frequencies, which in turn determine the emitted flux coefficient <span class=\"fl-inline\">\\sigma=ac/4</span>.</p><p><b>(c)</b> For constant-pressure vaporization with only expansion work,</p><span class=\"fl-display\">L=\\Delta H=\\Delta U+P\\Delta V.</span><p>A molecular model of changes in energy and binding may predict <span class=\"fl-inline\">\\Delta U</span>. It must also account for the work of displacing the environment to predict the heat of vaporization. An activation barrier is a separate kinetic quantity.</p><p><b>(d)</b> Start with thermodynamic constraints when comparing measurable state changes. Use a microscopic model for an otherwise unknown coefficient or mechanism. Combine the two by predicting an observable independently. For example, use molecular estimates of both phase volumes and latent heat to predict a saturation slope, then compare with data.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Give the slope. State the equilibrium and transition conditions. Name an approximation used to integrate it.</li><li><b>Part (b), 3 points.</b> Supply the radiation pressure relation. Obtain the fourth-power behavior. Identify a microscopic prediction.</li><li><b>Part (c), 3 points.</b> Identify the enthalpy difference. Separate the internal-energy part. Interpret expansion work.</li><li><b>Part (d), 3 points.</b> Choose a macroscopic constraint. Identify when a model supplies missing information. Give a quantitative comparison that can test the model.</li></ul><h4>Alternative approach</h4><p>In a rubber band, thermodynamics relates the reversible isothermal heat to the measured tension slope. A polymer model can predict that slope from molecular configurations.</p><h4>Common errors</h4><p>Thermodynamics alone does not determine all material constants. Conversely, matching one equilibrium ratio does not establish a particular microscopic transition mechanism.</p>"
 }
});
