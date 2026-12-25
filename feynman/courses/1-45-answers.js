Feynman.add('1-45', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>Holding <i>y</i> fixed, the derivative of <i>x<sup>2</sup>y</i> is <i>2xy</i>, while <i>3y</i> contributes zero.</p><p><b>Diagnostic reasoning.</b> Write the held-fixed variable as a constant before differentiating. A partial derivative is an experimental instruction, not merely typography. For derivative questions, translate the subscript into a laboratory constraint and recompute the slope with the other variable frozen. A useful transfer test is to change the held-fixed variable and predict qualitatively why the measured response would differ.</p>",
  "other": {
   "A": "<p>This differentiates with respect to the wrong variable and also drops the factor multiplying the cubic-style term.</p>",
   "B": "<p>The derivative of the separate term <i>3y</i> is zero when <i>y</i> is held fixed, so the added 3 is spurious.</p>",
   "D": "<p>This treats the product and linear term as though both variables changed together rather than holding <i>y</i> fixed.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>The two contributions are <i>4(0.30)=1.20</i> and <i>(-2)(-0.20)=0.40</i>, totaling <i>1.60</i>.</p><p><b>Diagnostic reasoning.</b> Evaluate each directional contribution separately, including signs, then add them. The result is a first-order local approximation. For derivative questions, translate the subscript into a laboratory constraint and recompute the slope with the other variable frozen. A useful transfer test is to change the held-fixed variable and predict qualitatively why the measured response would differ.</p>",
  "other": {
   "A": "<p>This misses the positive contribution <i>(-2)(-0.20)=+0.40</i>.</p>",
   "C": "<p>A negative result comes from losing the second negative sign in the <i>dy</i> term.</p>",
   "D": "<p>This reverses the sign of both local contributions.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 3,
  "why": "<p>At fixed volume there is no pressure-volume work, so reversible heat added equals <i>dU=C<sub>V</sub>dT</i>.</p><p><b>Diagnostic reasoning.</b> Use both the constraint and dimensions: heat capacity is energy per kelvin, and fixed volume removes boundary work. For derivative questions, translate the subscript into a laboratory constraint and recompute the slope with the other variable frozen. A useful transfer test is to change the held-fixed variable and predict qualitatively why the measured response would differ.</p>",
  "other": {
   "A": "<p>This is a thermal pressure coefficient and has pressure-per-temperature units, not heat-capacity units.</p>",
   "B": "<p>This derivative is associated with constant-pressure heating and enthalpy, not constant-volume internal energy.</p>",
   "C": "<p>This derivative measures energy change per volume during an isothermal change.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 4,
  "why": "<p>For <i>P=nRT/V</i>, the thermal-pressure term equals <i>P</i>, so the difference vanishes.</p><p><b>Diagnostic reasoning.</b> The ideal-gas limit is a powerful sign check because its internal energy depends only on temperature. For derivative questions, translate the subscript into a laboratory constraint and recompute the slope with the other variable frozen. A useful transfer test is to change the held-fixed variable and predict qualitatively why the measured response would differ.</p>",
  "other": {
   "B": "<p>This omits the subtractive pressure term in the thermodynamic identity.</p>",
   "C": "<p>This omits the heat required to keep the expansion isothermal.</p>",
   "D": "<p>The units are wrong: <i>RT</i> is molar energy, whereas this derivative has pressure units.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 4,
  "why": "<p>The <i>RT/(V-b)</i> terms cancel, leaving <i>a/V<sup>2</sup></i>.</p><p><b>Diagnostic reasoning.</b> Differentiate pressure with respect to temperature at fixed volume before substituting; do not differentiate every parameter. For derivative questions, translate the subscript into a laboratory constraint and recompute the slope with the other variable frozen. A useful transfer test is to change the held-fixed variable and predict qualitatively why the measured response would differ.</p>",
  "other": {
   "A": "<p>Attraction makes energy rise when molecules are separated, so the sign is positive for increasing volume.</p>",
   "B": "<p>This is the thermal-pressure term before subtracting the total pressure.</p>",
   "D": "<p>No such product follows from differentiating the stated equation of state.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 4,
  "why": "<p>The infinitesimal Carnot comparison gives exactly this reversible isothermal heat.</p><p><b>Diagnostic reasoning.</b> Equate the narrow Carnot loop's area to its efficiency times absorbed heat, then cancel the small temperature interval. For the internal-energy identity, compare the thermal-pressure term with the mechanical pressure and verify the ideal-gas cancellation. Recalculate once with the thermal coefficient equal to <i>P/T</i>; any nonzero ideal-gas remainder exposes a sign or algebra error.</p>",
  "other": {
   "A": "<p>This is neither the heat nor the work-by-system sign used here; it ignores the thermal response.</p>",
   "C": "<p>An isothermal path has <i>dT=0</i>, and <i>C<sub>V</sub>dT</i> is not the required heat.</p>",
   "D": "<p>The differential is mismatched: an energy-per-volume coefficient must multiply <i>dV</i>, not <i>dT</i>.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 5,
  "why": "<p>Pressure per kelvin times kelvin is pressure, matching <i>(∂ U/∂ V)<sub>T</sub></i>.</p><p><b>Diagnostic reasoning.</b> Dimensional agreement is a fast way to reconstruct the fundamental identity and detect missing factors. For the internal-energy identity, compare the thermal-pressure term with the mechanical pressure and verify the ideal-gas cancellation. Recalculate once with the thermal coefficient equal to <i>P/T</i>; any nonzero ideal-gas remainder exposes a sign or algebra error.</p>",
  "other": {
   "A": "<p>An additional volume factor would be needed to obtain energy.</p>",
   "B": "<p>Multiplying the derivative by temperature cancels the per-kelvin unit.</p>",
   "C": "<p>The derivative concerns pressure, not volume response.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 5,
  "why": "<p>Equality of mixed partial derivatives follows from smoothness and underlies Maxwell relations.</p><p><b>Diagnostic reasoning.</b> Do not confuse equality of mixed second derivatives with equality of unrelated first derivatives. For the internal-energy identity, compare the thermal-pressure term with the mechanical pressure and verify the ideal-gas cancellation. Recalculate once with the thermal coefficient equal to <i>P/T</i>; any nonzero ideal-gas remainder exposes a sign or algebra error.</p>",
  "other": {
   "B": "<p>The first derivatives describe different directions and need not be equal.</p>",
   "C": "<p>A state function can change; exactness means endpoint independence, not zero change.</p>",
   "D": "<p>Smooth functions may be nonlinear while retaining equal mixed derivatives.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 5,
  "why": "<p>Heat describes energy crossing a boundary during a process, so it depends on the route.</p><p><b>Diagnostic reasoning.</b> State functions have exact differentials and endpoint changes; heat and work are modes of transfer. For the internal-energy identity, compare the thermal-pressure term with the mechanical pressure and verify the ideal-gas cancellation. Recalculate once with the thermal coefficient equal to <i>P/T</i>; any nonzero ideal-gas remainder exposes a sign or algebra error.</p>",
  "other": {
   "A": "<p>Internal energy is fixed by the equilibrium state.</p>",
   "C": "<p>Enthalpy is the state-function combination <i>U+PV</i>.</p>",
   "D": "<p>Entropy is a state function even though its change may be computed on a reversible comparison path.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 5,
  "why": "<p>The near-parallelogram has pressure height <i>dP</i> and volume width <i>dV</i>, so their product is work.</p><p><b>Diagnostic reasoning.</b> On a pressure-volume graph, area has units of pressure times volume and therefore work. For the internal-energy identity, compare the thermal-pressure term with the mechanical pressure and verify the ideal-gas cancellation. Recalculate once with the thermal coefficient equal to <i>P/T</i>; any nonzero ideal-gas remainder exposes a sign or algebra error.</p>",
  "other": {
   "A": "<p>Pressure times temperature does not have work units.</p>",
   "B": "<p>Temperature times volume is not an energy.</p>",
   "D": "<p>This is an energy change along an isochoric path, not loop area.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 6,
  "why": "<p>The rubber relation gives <i>δ Q<sub>T</sub>=-T(∂ F/∂ T)<sub>L</sub>dL&lt;0</i>, so heat leaves.</p><p><b>Diagnostic reasoning.</b> Start from the band's own first-law work sign rather than copying a gas formula mechanically. For generalized work, draw the energy arrow across the system boundary before deciding the sign of force times displacement. Reverse the displacement mentally: every correctly signed work and reversible-heat contribution should reverse while the state law remains consistent.</p>",
  "other": {
   "B": "<p>This misses the minus sign created by mapping pressure to negative tension.</p>",
   "C": "<p>Zero would require a zero temperature coefficient, which ordinary rubber does not have.</p>",
   "D": "<p>Mechanical work and heat are distinct transfers and need not have equal magnitudes.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 6,
  "why": "<p><i>Q=-T(∂ F/∂ T)<sub>L</sub>Δ L=-(300)(0.020)(0.050)=-0.30 J</i>.</p><p><b>Diagnostic reasoning.</b> A newton times a metre is a joule; the negative sign means heat leaves the chosen band system. For generalized work, draw the energy arrow across the system boundary before deciding the sign of force times displacement. Reverse the displacement mentally: every correctly signed work and reversible-heat contribution should reverse while the state law remains consistent.</p>",
  "other": {
   "A": "<p>The magnitude is right but the heat-flow direction is reversed.</p>",
   "B": "<p>This omits the length factor's decimal scale.</p>",
   "C": "<p>Both magnitude and sign are inconsistent with the rubber relation.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 6,
  "why": "<p>Adding <i>PV</i> to internal energy produces the state function natural for pressure control.</p><p><b>Diagnostic reasoning.</b> Differentiate <i>U+PV</i> and use the first law to verify the useful form <i>dH=δ Q+VdP</i>. For generalized work, draw the energy arrow across the system boundary before deciding the sign of force times displacement. Reverse the displacement mentally: every correctly signed work and reversible-heat contribution should reverse while the state law remains consistent.</p>",
  "other": {
   "A": "<p>This sign would not cancel the <i>-P dV</i> term when the product differential is added.</p>",
   "C": "<p>This is related to a free-energy combination, not enthalpy.</p>",
   "D": "<p>Heat and work are path transfers, so their sum cannot define an equilibrium state function.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 7,
  "why": "<p>With <i>dP=0</i>, <i>dH=δ Q</i>, so finite heat equals the enthalpy change under the stated conditions.</p><p><b>Diagnostic reasoning.</b> The equality is conditional: non-pressure work or uncontrolled kinetic changes require additional ledger terms. For generalized work, draw the energy arrow across the system boundary before deciding the sign of force times displacement. Reverse the displacement mentally: every correctly signed work and reversible-heat contribution should reverse while the state law remains consistent.</p>",
  "other": {
   "A": "<p>Internal energy omits the expansion-work contribution at constant pressure.</p>",
   "B": "<p>The sign is reversed for heat entering the system.</p>",
   "D": "<p>The first law gives <i>Q=Δ U+PΔ V</i>, not the stated difference.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 7,
  "why": "<p>Because <i>V ∝ T</i> at fixed pressure, <i>T(∂ V/∂ T)<sub>P</sub>=V</i>, so the identity cancels.</p><p><b>Diagnostic reasoning.</b> Ideal-gas enthalpy depends on temperature alone, mirroring the volume independence of ideal-gas internal energy at fixed temperature. For generalized work, draw the energy arrow across the system boundary before deciding the sign of force times displacement. Reverse the displacement mentally: every correctly signed work and reversible-heat contribution should reverse while the state law remains consistent.</p>",
  "other": {
   "B": "<p>This omits the thermal-expansion term.</p>",
   "C": "<p>This would require twice the thermal contribution rather than cancellation.</p>",
   "D": "<p>The dimensions are volume per pressure, not energy per pressure.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 7,
  "why": "<p><i>T(∂ E/∂ T)<sub>Z</sub>-E=-0.15-1.20=-1.35 J C<sup>−1</sup></i>.</p><p><b>Diagnostic reasoning.</b> A volt is a joule per coulomb, so both terms are directly comparable; reaction direction fixes the overall sign convention. For enthalpy or cell questions, confirm which variable is controlled and keep state functions separate from heat and work transfers. Check the ideal-gas limit and then name one real mechanism, such as interaction energy or polarization, that breaks that simplification.</p>",
  "other": {
   "A": "<p>Both the voltage term and the temperature-coefficient contribution have the wrong combined sign.</p>",
   "B": "<p>This subtracts the magnitude of the thermal term from a positive voltage but ignores the stated mapping.</p>",
   "C": "<p>The sign is plausible, but the magnitudes should add: <i>0.15+1.20</i>.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 7,
  "why": "<p>The thermodynamic identity connects both scales, and a unit choice sets the proportionality constant to one.</p><p><b>Diagnostic reasoning.</b> The result is a bridge between a molecular definition and a substance-independent Carnot definition. For enthalpy or cell questions, confirm which variable is controlled and keep state functions separate from heat and work transfers. Check the ideal-gas limit and then name one real mechanism, such as interaction energy or polarization, that breaks that simplification.</p>",
  "other": {
   "A": "<p>No particular material thermometer defines the thermodynamic scale.</p>",
   "B": "<p>Real gases deviate; the agreement concerns the ideal-gas limit and scale calibration.</p>",
   "D": "<p>Celsius zero is an arbitrary reference near water's freezing point.</p>"
  }
 },
 "MCQ-18": {
  "answer": "B",
  "page": 8,
  "why": "<p>Only an absolute scale makes proportional ratios meaningful and places zero at vanishing thermodynamic temperature.</p><p><b>Diagnostic reasoning.</b> Offsets cancel in temperature differences but not in ratios, logarithms, or reciprocal temperatures. For enthalpy or cell questions, confirm which variable is controlled and keep state functions separate from heat and work transfers. Check the ideal-gas limit and then name one real mechanism, such as interaction energy or polarization, that breaks that simplification.</p>",
  "other": {
   "A": "<p>Kelvin and Celsius degree intervals are equal in size.</p>",
   "C": "<p>Celsius can represent negative values; that is not the issue.</p>",
   "D": "<p>Pressure units are independent of the temperature unit.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 8,
  "why": "<p>Following energy flow establishes whether the generalized work raises or lowers system energy.</p><p><b>Diagnostic reasoning.</b> A physical boundary ledger is more reliable than memorizing signs attached to different generalized coordinates. For enthalpy or cell questions, confirm which variable is controlled and keep state functions separate from heat and work transfers. Check the ideal-gas limit and then name one real mechanism, such as interaction energy or polarization, that breaks that simplification.</p>",
  "other": {
   "A": "<p>Generalized forces may be tension, voltage, surface tension, or other coefficients.</p>",
   "B": "<p>Letter substitution without an energy ledger is a common source of sign errors.</p>",
   "C": "<p>The sign cannot be defined until the system is named.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 8,
  "why": "<p>Rate reduction does not remove material hysteresis, internal friction, or other dissipation unless their limiting contribution vanishes.</p><p><b>Diagnostic reasoning.</b> Reversible means no entropy production in the limiting comparison, not simply long elapsed time. For enthalpy or cell questions, confirm which variable is controlled and keep state functions separate from heat and work transfers. Check the ideal-gas limit and then name one real mechanism, such as interaction energy or polarization, that breaks that simplification.</p>",
  "other": {
   "B": "<p>Energy conservation remains valid at every rate.</p>",
   "C": "<p>A slowly equilibrated band can have a well-defined temperature.</p>",
   "D": "<p>Length remains a measurable coordinate, although history-dependent behavior may require more state variables.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 9,
  "why": "<p>Liquid and vapor interconvert while temperature and saturation pressure remain fixed.</p><p><b>Diagnostic reasoning.</b> Label liquid, coexistence, and vapor regions before reading slopes or areas from the isotherm. For phase diagrams, identify both axes and the phase direction before interpreting a plateau, slope, or latent heat. Trace a small move on the actual graph; the direction of phase conversion should agree with the signs of both <i>L</i> and <i>Δ V</i>.</p>",
  "other": {
   "A": "<p>Single-phase ideal-gas behavior occurs only on the vapor side under suitable conditions.</p>",
   "B": "<p>Equilibrium states exist throughout the coexistence segment as the phase fraction changes.</p>",
   "D": "<p>Latent heat and internal-energy differences remain important even though pressure is constant.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 9,
  "why": "<p><i>J/(K m<sup>3</sup>)=Pa/K</i>, matching a coexistence-curve slope.</p><p><b>Diagnostic reasoning.</b> Dimensional equivalence is necessary, while the physical interpretation identifies the derivative direction. For phase diagrams, identify both axes and the phase direction before interpreting a plateau, slope, or latent heat. Trace a small move on the actual graph; the direction of phase conversion should agree with the signs of both <i>L</i> and <i>Δ V</i>.</p>",
  "other": {
   "A": "<p>Dividing latent energy by temperature and volume removes the pure energy unit.</p>",
   "C": "<p>This is the reciprocal form with the wrong temperature dependence.</p>",
   "D": "<p>Entropy per volume has the same base dimensions as pressure per temperature, but the requested physical derivative is specifically a pressure-temperature slope.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 9,
  "why": "<p>Clapeyron gives <i>40700/[373(0.0306)]≈3.57×10<sup>3</sup> Pa K<sup>−1</sup></i>.</p><p><b>Diagnostic reasoning.</b> Convert latent heat to joules and molar volume to cubic metres before substitution. For phase diagrams, identify both axes and the phase direction before interpreting a plateau, slope, or latent heat. Trace a small move on the actual graph; the direction of phase conversion should agree with the signs of both <i>L</i> and <i>Δ V</i>.</p>",
  "other": {
   "A": "<p>This loses factors from both kilojoules and molar volume.</p>",
   "B": "<p>This is low by about two orders of magnitude.</p>",
   "C": "<p>This is high by about three orders of magnitude.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 9,
  "why": "<p>This follows by integrating <i>dln P/dT=L/(RT<sup>2</sup>)</i> between the two temperatures.</p><p><b>Diagnostic reasoning.</b> When <i>T<sub>2</sub>&gt;T<sub>1</sub></i>, the reciprocal-temperature difference is negative, so the logarithmic pressure ratio is positive. For phase diagrams, identify both axes and the phase direction before interpreting a plateau, slope, or latent heat. Trace a small move on the actual graph; the direction of phase conversion should agree with the signs of both <i>L</i> and <i>Δ V</i>.</p>",
  "other": {
   "B": "<p>Vapor pressure is not generally linear in temperature over a wide range.</p>",
   "C": "<p>The coefficient and temperature dependence are both incorrect.</p>",
   "D": "<p>This proportionality describes a fixed-volume ideal gas, not a saturation curve.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 10,
  "why": "<p>Writing <i>ln P=constant-L/(RT)</i> identifies slope <i>-L/R</i>.</p><p><b>Diagnostic reasoning.</b> The slope yields an effective latent heat only over a range where the approximations are credible. For phase diagrams, identify both axes and the phase direction before interpreting a plateau, slope, or latent heat. Trace a small move on the actual graph; the direction of phase conversion should agree with the signs of both <i>L</i> and <i>Δ V</i>.</p>",
  "other": {
   "A": "<p>The sign must be negative because vapor pressure decreases as reciprocal temperature increases.</p>",
   "B": "<p>The coefficient has the wrong reciprocal magnitude and dimensions.</p>",
   "D": "<p>This is negative but has the wrong coefficient.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 10,
  "why": "<p>At constant pressure, <i>L=Δ U+PΔ V=Δ H</i>.</p><p><b>Diagnostic reasoning.</b> Distinguish the microscopic energy gap from the constant-pressure heat required to create the vapor. For Clapeyron calculations, use a common molar basis, convert volumes to cubic metres, and test the sign from the density ordering. Invert the reported slope and its units as a second check, especially when a small phase-volume difference makes the direct slope steep.</p>",
  "other": {
   "A": "<p>Vaporization can occur at substantial saturation pressure.</p>",
   "B": "<p>The large gas-liquid volume difference is central to the process.</p>",
   "C": "<p>Total energy remains conserved; the issue is how it is partitioned.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 10,
  "why": "<p>With <i>V<sub>L</sub>-V<sub>S</sub>&lt;0</i> and <i>L&gt;0</i>, Clapeyron gives a negative slope.</p><p><b>Diagnostic reasoning.</b> Pressure favors the denser phase, so it favors liquid water and lowers the equilibrium melting temperature. For Clapeyron calculations, use a common molar basis, convert volumes to cubic metres, and test the sign from the density ordering. Invert the reported slope and its units as a second check, especially when a small phase-volume difference makes the direct slope steep.</p>",
  "other": {
   "A": "<p>Melting absorbs positive latent heat.</p>",
   "C": "<p>Thermodynamic temperature is positive in this regime.</p>",
   "D": "<p>Ice has nonzero entropy except in the idealized zero-temperature perfect-crystal limit.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 11,
  "why": "<p>Both numerator and volume difference change sign, leaving their ratio unchanged.</p><p><b>Diagnostic reasoning.</b> Define every phase difference in the same direction; reversing only one creates an artificial sign error. For Clapeyron calculations, use a common molar basis, convert volumes to cubic metres, and test the sign from the density ordering. Invert the reported slope and its units as a second check, especially when a small phase-volume difference makes the direct slope steep.</p>",
  "other": {
   "B": "<p>The slope is a property of the same coexistence curve and does not depend on naming direction.</p>",
   "C": "<p>No factor of two enters when relabeling phases.</p>",
   "D": "<p>The coexistence curve remains physically present.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 11,
  "why": "<p>The assumptions of constant latent heat, large vapor volume, and sharply distinct phases break down.</p><p><b>Diagnostic reasoning.</b> The exact local thermodynamic relation and its approximate integrated form have different domains of validity. For Clapeyron calculations, use a common molar basis, convert volumes to cubic metres, and test the sign from the density ordering. Invert the reported slope and its units as a second check, especially when a small phase-volume difference makes the direct slope steep.</p>",
  "other": {
   "A": "<p>Absolute temperature remains the proper scale.</p>",
   "B": "<p>Critical pressure is not zero.</p>",
   "C": "<p>Energy conservation remains valid.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 11,
  "why": "<p><i>L=TΔ V(dP/dT)=400(1.5×10<sup>−4</sup>)(2.0×10<sup>5</sup>)=1.2×10<sup>4</sup> J</i>.</p><p><b>Diagnostic reasoning.</b> Multiply the three factors and convert joules to kilojoules only at the end. For Clapeyron calculations, use a common molar basis, convert volumes to cubic metres, and test the sign from the density ordering. Invert the reported slope and its units as a second check, especially when a small phase-volume difference makes the direct slope steep.</p>",
  "other": {
   "A": "<p>This omits the pressure magnitude by three orders.</p>",
   "B": "<p>This remains low by two orders.</p>",
   "D": "<p>This is high by a factor of ten.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 11,
  "why": "<p>Neglecting <i>V<sub>L</sub></i> and using the ideal-gas molar volume gives the approximation.</p><p><b>Diagnostic reasoning.</b> State both parts: vapor ideality and dominance of vapor volume over condensed-phase volume. For integrated vapor pressure, check that the ideal-vapor, negligible-liquid-volume, and constant-latent-heat assumptions are actually invoked. Repeat the prediction over a narrower temperature interval; improved linearity supports, but does not prove, the constant-property approximation.</p>",
  "other": {
   "A": "<p>The condensed phase is not being modeled as an ideal gas.</p>",
   "C": "<p>A zero latent heat would remove the ordinary first-order transition.</p>",
   "D": "<p>Equal volumes make the approximation impossible rather than valid.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 12,
  "why": "<p>This captures their complementary strengths and the constraint that microscopic theories must satisfy thermodynamic laws.</p><p><b>Diagnostic reasoning.</b> Separate model-independent constraints from model-dependent numerical detail. For integrated vapor pressure, check that the ideal-vapor, negligible-liquid-volume, and constant-latent-heat assumptions are actually invoked. Repeat the prediction over a narrower temperature interval; improved linearity supports, but does not prove, the constant-property approximation.</p>",
  "other": {
   "B": "<p>Thermodynamic differential relations often leave material constants undetermined.</p>",
   "C": "<p>Any valid microscopic model must reproduce macroscopic thermodynamic behavior in the appropriate limit.</p>",
   "D": "<p>Comparing their predictions is a powerful consistency test.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 12,
  "why": "<p>Positive <i>dP<sub>sat</sub>/dT</i> means a higher imposed coexistence pressure corresponds to higher temperature.</p><p><b>Diagnostic reasoning.</b> Boiling occurs when saturation pressure matches the applied pressure, so the phase curve supplies the trend. For integrated vapor pressure, check that the ideal-vapor, negligible-liquid-volume, and constant-latent-heat assumptions are actually invoked. Repeat the prediction over a narrower temperature interval; improved linearity supports, but does not prove, the constant-property approximation.</p>",
  "other": {
   "A": "<p>Vaporization latent heat remains positive in the ordinary regime.</p>",
   "B": "<p>Vapor normally remains less dense than liquid.</p>",
   "D": "<p>The gas constant is universal and does not change with pressure.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 12,
  "why": "<p>Clapeyron gives positive <i>dP/dT</i>, so higher pressure corresponds to higher melting temperature.</p><p><b>Diagnostic reasoning.</b> Water is an important exception because its liquid is denser than its solid near ordinary pressure. For integrated vapor pressure, check that the ideal-vapor, negligible-liquid-volume, and constant-latent-heat assumptions are actually invoked. Repeat the prediction over a narrower temperature interval; improved linearity supports, but does not prove, the constant-property approximation.</p>",
  "other": {
   "A": "<p>A positive volume change gives a positive, not negative, melting-curve slope.</p>",
   "B": "<p>Pressure couples to the nonzero phase-volume difference.</p>",
   "C": "<p>Absolute temperature does not change sign.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 13,
  "why": "<p>Additional volume converts liquid into vapor while both phases remain at the same coexistence conditions.</p><p><b>Diagnostic reasoning.</b> A flat pressure curve does not mean the state is unchanged; phase fraction and total volume evolve. For integrated vapor pressure, check that the ideal-vapor, negligible-liquid-volume, and constant-latent-heat assumptions are actually invoked. Repeat the prediction over a narrower temperature interval; improved linearity supports, but does not prove, the constant-property approximation.</p>",
  "other": {
   "B": "<p>The path is an isotherm by construction.</p>",
   "C": "<p>Pressure remains at its saturation value along the ideal equilibrium plateau.</p>",
   "D": "<p>The substance remains chemically the same pure material.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 13,
  "why": "<p>Angular averaging for isotropic photons gives <i>P=u/3</i>.</p><p><b>Diagnostic reasoning.</b> The factor one third is the photon-gas equation of state and is the starting point for the thermodynamic scaling. For radiation, distinguish total energy, energy density, gross emission, and net flux before applying the fourth-power law. Set the two temperatures equal in a net-flux expression and require zero, then double one absolute temperature to test the fourth power.</p>",
  "other": {
   "A": "<p>Radiation momentum directions reduce the normal pressure relative to total energy density.</p>",
   "C": "<p>This reverses the correct factor.</p>",
   "D": "<p>Dividing by speed gives incompatible dimensions.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 13,
  "why": "<p>Stefan-Boltzmann gives <i>j ∝ T<sup>4</sup></i>, so the ratio is <i>2<sup>4</sup>=16</i>.</p><p><b>Diagnostic reasoning.</b> Use absolute-temperature ratios; the fourth-power dependence is the central result. For radiation, distinguish total energy, energy density, gross emission, and net flux before applying the fourth-power law. Set the two temperatures equal in a net-flux expression and require zero, then double one absolute temperature to test the fourth power.</p>",
  "other": {
   "A": "<p>The law is not linear in temperature.</p>",
   "B": "<p>A square law would describe neither energy density nor blackbody flux.</p>",
   "C": "<p>A cube law misses one temperature factor.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 13,
  "why": "<p>Energy density is a function of temperature alone; total energy scales with volume.</p><p><b>Diagnostic reasoning.</b> Distinguish an extensive quantity, total energy, from the intensive energy density and pressure. For radiation, distinguish total energy, energy density, gross emission, and net flux before applying the fourth-power law. Set the two temperatures equal in a net-flux expression and require zero, then double one absolute temperature to test the fourth power.</p>",
  "other": {
   "A": "<p>Total energy doubles, but density does not.</p>",
   "B": "<p>There is no dilution at equilibrium because additional photons populate the larger cavity at the same temperature.</p>",
   "D": "<p>Equilibrium radiation remains present at nonzero temperature.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 14,
  "why": "<p>Half-direction and average-projection factors combine to give one quarter.</p><p><b>Diagnostic reasoning.</b> Only the outward normal velocity component crosses the aperture, producing the geometric factor. For radiation, distinguish total energy, energy density, gross emission, and net flux before applying the fourth-power law. Set the two temperatures equal in a net-flux expression and require zero, then double one absolute temperature to test the fourth power.</p>",
  "other": {
   "B": "<p>This incorrectly sends all radiation outward normal to the hole.</p>",
   "C": "<p>The dimensions are not power per area.</p>",
   "D": "<p>This exceeds even the impossible all-normal outward estimate.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 14,
  "why": "<p>Equal temperatures give equal opposing fluxes and zero net exchange.</p><p><b>Diagnostic reasoning.</b> Always distinguish gross emission from net exchange with radiating surroundings. For radiation, distinguish total energy, energy density, gross emission, and net flux before applying the fourth-power law. Set the two temperatures equal in a net-flux expression and require zero, then double one absolute temperature to test the fourth power.</p>",
  "other": {
   "A": "<p>This is the gross outward emission but ignores equal incoming radiation.</p>",
   "C": "<p>There is no net inward flux when both temperatures are equal.</p>",
   "D": "<p>Thermal equilibrium makes the net flux well defined.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 14,
  "why": "<p>Integration fixes the functional dependence but not the coefficient; quantum theory supplies it.</p><p><b>Diagnostic reasoning.</b> General laws often determine relations or scaling while microscopic constants set absolute magnitudes. For quantum-radiation items, separate the thermodynamic scaling exponent from the microscopic coefficient and dimensionless integral. Use dimensional analysis with <i>kT</i>, ℏ, and <i>c</i> to confirm the powers in the radiation prefactor before trusting arithmetic.</p>",
  "other": {
   "A": "<p>The fourth-power scaling is a valid thermodynamic result.</p>",
   "B": "<p>Radiation carries both energy and momentum.</p>",
   "D": "<p>Radiation pressure is measurable and central to the derivation.</p>"
  }
 },
 "MCQ-42": {
  "answer": "A",
  "page": 15,
  "why": "<p>The change of variable isolates temperature dependence and leaves the number <i>π<sup>4</sup>/15</i>.</p><p><b>Diagnostic reasoning.</b> A dimensionless substitution reveals universal scaling and identifies the remaining pure number. For quantum-radiation items, separate the thermodynamic scaling exponent from the microscopic coefficient and dimensionless integral. Use dimensional analysis with <i>kT</i>, ℏ, and <i>c</i> to confirm the powers in the radiation prefactor before trusting arithmetic.</p>",
  "other": {
   "B": "<p>The Planck spectrum is intrinsically quantum.</p>",
   "C": "<p>Powers of <i>c</i> remain in the prefactor.</p>",
   "D": "<p>The integral still sums contributions from a continuum of frequencies.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 15,
  "why": "<p>Substitution gives about <i>7.57×10<sup>−4</sup> J m<sup>−3</sup></i>.</p><p><b>Diagnostic reasoning.</b> Track <i>T<sup>4</sup>=10<sup>12</sup></i> and <i>c≈3×10<sup>8</sup></i> explicitly to control powers of ten. For quantum-radiation items, separate the thermodynamic scaling exponent from the microscopic coefficient and dimensionless integral. Use dimensional analysis with <i>kT</i>, ℏ, and <i>c</i> to confirm the powers in the radiation prefactor before trusting arithmetic.</p>",
  "other": {
   "A": "<p>This misses the large speed-of-light denominator by many orders.</p>",
   "B": "<p>This remains much too large for a 1000-kelvin cavity.</p>",
   "C": "<p>This effectively divides by too many powers of ten.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 15,
  "why": "<p>Since <i>PV=U/3</i>, <i>H=U+U/3=4U/3</i>.</p><p><b>Diagnostic reasoning.</b> Use the photon-gas equation of state before applying the enthalpy definition. For quantum-radiation items, separate the thermodynamic scaling exponent from the microscopic coefficient and dimensionless integral. Use dimensional analysis with <i>kT</i>, ℏ, and <i>c</i> to confirm the powers in the radiation prefactor before trusting arithmetic.</p>",
  "other": {
   "A": "<p>This equals <i>PV</i>, not total enthalpy.</p>",
   "C": "<p>The pressure-volume contribution is only one third of <i>U</i>.</p>",
   "D": "<p>Both internal energy and pressure-volume contribution are positive at nonzero temperature.</p>"
  }
 },
 "MCQ-45": {
  "answer": "C",
  "page": 15,
  "why": "<p>The Planck spectrum and mode counting determine the absolute coefficient.</p><p><b>Diagnostic reasoning.</b> Separate the exponent, fixed macroscopically, from the coefficient, fixed by quantum constants. For quantum-radiation items, separate the thermodynamic scaling exponent from the microscopic coefficient and dimensionless integral. Use dimensional analysis with <i>kT</i>, ℏ, and <i>c</i> to confirm the powers in the radiation prefactor before trusting arithmetic.</p>",
  "other": {
   "A": "<p>Radiation pressure follows from electromagnetic momentum transfer.</p>",
   "B": "<p>Thermodynamics establishes the fourth-power increase.</p>",
   "D": "<p>Energy conservation is a general law used throughout.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 16,
  "why": "<p>Setting <i>dV=0</i> in the total differential gives the positive ratio <i>α/κ<sub>T</sub></i>.</p><p><b>Diagnostic reasoning.</b> Derive the relation from <i>dV=0</i> rather than relying on a cyclic-derivative mnemonic. For synthesis items, close the calculation by two routes whenever possible and label each exact identity and each approximation explicitly. State what an instrument would directly read and what must be inferred; this prevents a transfer quantity from being mislabeled as a state property.</p>",
  "other": {
   "A": "<p>The product has incorrect dimensions and sign.</p>",
   "B": "<p>This ratio has reciprocal pressure-temperature dimensions.</p>",
   "C": "<p>The dimensions are again incorrect.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 16,
  "why": "<p>A rigid calibrated volume enforces the stated constraint while pressure responds to temperature.</p><p><b>Diagnostic reasoning.</b> The derivative's subscript should translate directly into the apparatus constraint. For synthesis items, close the calculation by two routes whenever possible and label each exact identity and each approximation explicitly. State what an instrument would directly read and what must be inferred; this prevents a transfer quantity from being mislabeled as a state property.</p>",
  "other": {
   "B": "<p>This measures volume response at fixed pressure instead.</p>",
   "C": "<p>Free expansion does not isolate an equilibrium constant-volume thermal slope.</p>",
   "D": "<p>An arbitrary nonequilibrium path does not define the required response coefficient.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 16,
  "why": "<p>Heat enters positively while positive expansion work leaves, so the terms have opposite signs.</p><p><b>Diagnostic reasoning.</b> Declare both transfer directions before writing an equation; the same physics can use another convention if it is consistent. For synthesis items, close the calculation by two routes whenever possible and label each exact identity and each approximation explicitly. State what an instrument would directly read and what must be inferred; this prevents a transfer quantity from being mislabeled as a state property.</p>",
  "other": {
   "A": "<p>This would count outward expansion work as energy entering the system.</p>",
   "B": "<p>It reverses the heat sign and also misstates the work ledger.</p>",
   "D": "<p>This is the negative of the correct balance.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 17,
  "why": "<p>Real latent heat varies with temperature, so constancy is a limited model assumption.</p><p><b>Diagnostic reasoning.</b> A strong solution labels where an exact law ends and a constitutive or constant-property approximation begins. For synthesis items, close the calculation by two routes whenever possible and label each exact identity and each approximation explicitly. State what an instrument would directly read and what must be inferred; this prevents a transfer quantity from being mislabeled as a state property.</p>",
  "other": {
   "A": "<p>This is the definition of a state function.</p>",
   "C": "<p>This is the first-law balance under the declared simple-work assumptions.</p>",
   "D": "<p>Clapeyron is an exact local equilibrium relation for a first-order phase boundary.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 17,
  "why": "<p><i>Δ U=(260-200)×10<sup>3</sup>(5.0×10<sup>−5</sup>)=3.0 J</i>.</p><p><b>Diagnostic reasoning.</b> Compute heat and work independently if desired: <i>13 J-10 J=3 J</i>, closing the ledger. For synthesis items, close the calculation by two routes whenever possible and label each exact identity and each approximation explicitly. State what an instrument would directly read and what must be inferred; this prevents a transfer quantity from being mislabeled as a state property.</p>",
  "other": {
   "A": "<p>This subtracts heat and work with reversed magnitude.</p>",
   "B": "<p>This is the heat input, not the energy remaining after work.</p>",
   "C": "<p>This is the work done by the system.</p>"
  }
 },
 "FRQ-01": {
  "page": 17,
  "why": "<p><b>(a)</b> Holding <i>y</i> fixed gives <i>(∂ f/∂ x)<sub>y</sub>=2xy</i>; holding <i>x</i> fixed gives <i>(∂ f/∂ y)<sub>x</sub>=x<sup>2</sup>+e<sup>y</sup></i>.</p><p><b>(b)</b> At <i>(2,0)</i>, the two slopes are <i>0</i> and <i>5</i>.</p><p><b>(c)</b> Thus <i>Δ f≈0(0.010)+5(-0.020)=-0.100</i>. Direct evaluation differs only by second-order terms.</p><p><b>(d)</b> A general displacement has components along both coordinate directions. The total differential adds the response to each component, whereas one partial derivative describes only a held-fixed path.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: Holding <i>y</i> fixed gives <i>(∂ f/∂ x)<sub>y</sub>=2xy</i>; holding <i>x</i> fixed gives <i>(∂ f/∂ y)<sub>x</sub>=x<sup>2</sup>+e<sup>y</sup></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: At <i>(2,0)</i>, the two slopes are <i>0</i> and <i>5</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: Thus <i>Δ f≈0(0.010)+5(-0.020)=-0.100</i>. Direct evaluation differs only by second-order terms. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: A general displacement has components along both coordinate directions. The total differential adds the response to each component, whereas one partial derivative describes only a held-fixed path. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> Equivalent notation for clearly held-fixed variables is acceptable.</p><p><b>Common errors:</b> Differentiating both variables simultaneously, omitting the exponential derivative, or treating the local estimate as exact for a large step. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-02": {
  "page": 18,
  "why": "<p><b>(a)</b> <i>dU=(∂ U/∂ T)<sub>V</sub>dT+(∂ U/∂ V)<sub>T</sub>dV=C<sub>V</sub>dT+(∂ U/∂ V)<sub>T</sub>dV</i>.</p><p><b>(b)</b> The terms are <i>45.0 J</i> and <i>4.00 J</i>, so <i>Δ U≈49.0 J</i>.</p><p><b>(c)</b> Heat entering is positive and work done by the system is positive, so <i>dU=δ Q-PdV</i> for quasistatic pressure-volume work.</p><p><b>(d)</b> An isothermal expansion generally requires heat transfer. The internal-energy response includes both that heat and outward work, so the second law is needed to find the heat.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: <i>dU=(∂ U/∂ T)<sub>V</sub>dT+(∂ U/∂ V)<sub>T</sub>dV=C<sub>V</sub>dT+(∂ U/∂ V)<sub>T</sub>dV</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: The terms are <i>45.0 J</i> and <i>4.00 J</i>, so <i>Δ U≈49.0 J</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: Heat entering is positive and work done by the system is positive, so <i>dU=δ Q-PdV</i> for quasistatic pressure-volume work. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: An isothermal expansion generally requires heat transfer. The internal-energy response includes both that heat and outward work, so the second law is needed to find the heat. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> A consistently stated work-on convention earns full credit.</p><p><b>Common errors:</b> Mixing work conventions, multiplying the volume derivative by temperature, or claiming heat is a state function. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-03": {
  "page": 19,
  "why": "<p><b>(a)</b> The loop lies between nearby isotherms at <i>T</i> and <i>T-dT</i> and nearby adiabats; the upper isothermal leg changes volume by <i>dV</i>.</p><p><b>(b)</b> As the increments shrink, the loop approaches a parallelogram with pressure separation <i>dP</i> and volume width <i>dV</i>, so its signed area and work are <i>dP dV</i>.</p><p><b>(c)</b> Carnot gives <i>W=δ Q<sub>T</sub>dT/T</i>. Also <i>dP=(∂ P/∂ T)<sub>V</sub>dT</i>. Equating works and cancelling <i>dT</i> gives the stated heat relation.</p><p><b>(d)</b> On the upper isotherm, <i>dU=δ Q<sub>T</sub>-PdV=[T(∂ P/∂ T)<sub>V</sub>-P]dV</i>; dividing by <i>dV</i> gives the identity.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: The loop lies between nearby isotherms at <i>T</i> and <i>T-dT</i> and nearby adiabats; the upper isothermal leg changes volume by <i>dV</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: As the increments shrink, the loop approaches a parallelogram with pressure separation <i>dP</i> and volume width <i>dV</i>, so its signed area and work are <i>dP dV</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: Carnot gives <i>W=δ Q<sub>T</sub>dT/T</i>. Also <i>dP=(∂ P/∂ T)<sub>V</sub>dT</i>. Equating works and cancelling <i>dT</i> gives the stated heat relation. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: On the upper isotherm, <i>dU=δ Q<sub>T</sub>-PdV=[T(∂ P/∂ T)<sub>V</sub>-P]dV</i>; dividing by <i>dV</i> gives the identity. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> A correct Helmholtz-free-energy and Maxwell-relation derivation is an acceptable alternative for the final identity, but the narrow-cycle geometry must still be addressed.</p><p><b>Common errors:</b> Using Celsius in the efficiency ratio, calling the loop perimeter work, or omitting the isothermal heat. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-04": {
  "page": 20,
  "why": "<p><b>(a)</b> At fixed volume, <i>(∂ P/∂ T)<sub>V</sub>=R/(V-b)</i>.</p><p><b>(b)</b> Substitution gives <i>RT/(V-b)-[RT/(V-b)-a/V<sup>2</sup>]=a/V<sup>2</sup></i>.</p><p><b>(c)</b> Integrating with respect to volume gives <i>U(T,V)=g(T)-a/V</i>, where calorimetry determines the temperature-only function <i>g</i>.</p><p><b>(d)</b> The excluded-volume pressure is purely thermal in this model and cancels; attraction changes separation energy. Setting <i>a=b=0</i> leaves <i>U=g(T)</i>, the ideal-gas result.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: At fixed volume, <i>(∂ P/∂ T)<sub>V</sub>=R/(V-b)</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: Substitution gives <i>RT/(V-b)-[RT/(V-b)-a/V<sup>2</sup>]=a/V<sup>2</sup></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: Integrating with respect to volume gives <i>U(T,V)=g(T)-a/V</i>, where calorimetry determines the temperature-only function <i>g</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: The excluded-volume pressure is purely thermal in this model and cancels; attraction changes separation energy. Setting <i>a=b=0</i> leaves <i>U=g(T)</i>, the ideal-gas result. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> Any algebraically equivalent function with an arbitrary temperature-only integration term is acceptable.</p><p><b>Common errors:</b> Dropping the integration function, differentiating <i>a</i> or <i>b</i> with temperature, or assigning the attraction term the wrong sign. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-05": {
  "page": 20,
  "why": "<p><b>(a)</b> External stretching work enters the band, so <i>dU=δ Q+F dL</i>.</p><p><b>(b)</b> Mapping <i>-P</i> to <i>F</i> gives <i>δ Q<sub>T</sub>=-T(∂ F/∂ T)<sub>L</sub>dL</i>.</p><p><b>(c)</b> <i>Q<sub>T</sub>=-(300)(0.015)(0.100)=-0.450 J</i>; heat leaves during isothermal extension.</p><p><b>(d)</b> Cycle extension and contraction at progressively lower rates, monitor temperature, use the same length endpoints, calibrate force and heat sensors, and quantify loop area. Extrapolate toward vanishing rate rather than assuming slow is reversible.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: External stretching work enters the band, so <i>dU=δ Q+F dL</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: Mapping <i>-P</i> to <i>F</i> gives <i>δ Q<sub>T</sub>=-T(∂ F/∂ T)<sub>L</sub>dL</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: <i>Q<sub>T</sub>=-(300)(0.015)(0.100)=-0.450 J</i>; heat leaves during isothermal extension. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: Cycle extension and contraction at progressively lower rates, monitor temperature, use the same length endpoints, calibrate force and heat sensors, and quantify loop area. Extrapolate toward vanishing rate rather than assuming slow is reversible. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> A sign convention based on work by the band is acceptable if all formulas and interpretation are transformed consistently.</p><p><b>Common errors:</b> Copying the gas sign, calling rapid stretching isothermal, or ignoring hysteresis and internal friction. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-06": {
  "page": 21,
  "why": "<p><b>(a)</b> With the chapter's charge direction, <i>(∂ U/∂ Z)<sub>T</sub>=T(∂ E/∂ T)<sub>Z</sub>-E</i>.</p><p><b>(b)</b> The value is <i>(298)(-3.00×10<sup>−4</sup>)-1.05=-1.1394 J C<sup>−1</sup></i>.</p><p><b>(c)</b> Multiplication gives <i>-1.1394(96485)=-1.099×10<sup>5</sup> J mol<sup>−1</sup></i>, or about <i>-110 kJ mol<sup>−1</sup></i>.</p><p><b>(d)</b> Current causes ohmic heating, polarization, concentration gradients, and overpotential. Open circuit after equilibration approximates the reversible state voltage whose temperature derivative has thermodynamic meaning.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: With the chapter's charge direction, <i>(∂ U/∂ Z)<sub>T</sub>=T(∂ E/∂ T)<sub>Z</sub>-E</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: The value is <i>(298)(-3.00×10<sup>−4</sup>)-1.05=-1.1394 J C<sup>−1</sup></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: Multiplication gives <i>-1.1394(96485)=-1.099×10<sup>5</sup> J mol<sup>−1</sup></i>, or about <i>-110 kJ mol<sup>−1</sup></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: Current causes ohmic heating, polarization, concentration gradients, and overpotential. Open circuit after equilibration approximates the reversible state voltage whose temperature derivative has thermodynamic meaning. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> Reversing reaction and charge direction may reverse signs; a clearly declared convention with the same magnitude earns credit.</p><p><b>Common errors:</b> Treating volts as joules rather than joules per coulomb, omitting Faraday's constant, or using loaded terminal voltage as reversible voltage. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-07": {
  "page": 22,
  "why": "<p><b>(a)</b> Because <i>d(PV)=PdV+VdP</i>, defining <i>H=U+PV</i> gives <i>dH=dU+PdV+VdP=δ Q+VdP</i>.</p><p><b>(b)</b> If pressure is constant and pressure-volume work is the only work mode, with negligible bulk kinetic and potential changes, then <i>dP=0</i> and <i>Q<sub>P</sub>=Δ H</i>.</p><p><b>(c)</b> Using the constant-pressure variable transformation or the Gibbs Maxwell relation gives <i>(∂ H/∂ P)<sub>T</sub>=V-T(∂ V/∂ T)<sub>P</sub></i>.</p><p><b>(d)</b> At fixed pressure, <i>(∂ V/∂ T)<sub>P</sub>=nR/P=V/T</i>, so the two terms cancel.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: Because <i>d(PV)=PdV+VdP</i>, defining <i>H=U+PV</i> gives <i>dH=dU+PdV+VdP=δ Q+VdP</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: If pressure is constant and pressure-volume work is the only work mode, with negligible bulk kinetic and potential changes, then <i>dP=0</i> and <i>Q<sub>P</sub>=Δ H</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: Using the constant-pressure variable transformation or the Gibbs Maxwell relation gives <i>(∂ H/∂ P)<sub>T</sub>=V-T(∂ V/∂ T)<sub>P</sub></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: At fixed pressure, <i>(∂ V/∂ T)<sub>P</sub>=nR/P=V/T</i>, so the two terms cancel. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> A derivation using Gibbs free energy is acceptable for part (c).</p><p><b>Common errors:</b> Calling enthalpy stored heat, omitting <i>VdP</i>, or assuming <i>Q=Δ H</i> when non-pressure work is present. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-08": {
  "page": 22,
  "why": "<p><b>(a)</b> The identity becomes <i>T(∂ P/∂ T)<sub>V</sub>=P</i>, or <i>dP/P=dT/T</i> at fixed volume.</p><p><b>(b)</b> Integration gives <i>ln P=ln T+constant</i>, hence <i>P/T</i> is constant.</p><p><b>(c)</b> <i>P<sub>2</sub>=90.0(330/270)=110 kPa</i>.</p><p><b>(d)</b> Kinetic theory and Carnot thermodynamics independently yield proportional scales; their units are chosen to coincide. A Celsius offset destroys ratios and reciprocal-temperature relations.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: The identity becomes <i>T(∂ P/∂ T)<sub>V</sub>=P</i>, or <i>dP/P=dT/T</i> at fixed volume. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: Integration gives <i>ln P=ln T+constant</i>, hence <i>P/T</i> is constant. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: <i>P<sub>2</sub>=90.0(330/270)=110 kPa</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: Kinetic theory and Carnot thermodynamics independently yield proportional scales; their units are chosen to coincide. A Celsius offset destroys ratios and reciprocal-temperature relations. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> Use of another absolute unit is acceptable if the proportionality is maintained.</p><p><b>Common errors:</b> Treating the result as proof that every real gas is ideal, using Celsius ratios, or failing to hold volume fixed. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-09": {
  "page": 23,
  "why": "<p><b>(a)</b> At small volume the liquid branch is steep; the middle segment is horizontal at saturation pressure; at large volume the vapor branch slopes downward with increasing volume.</p><p><b>(b)</b> Temperature and pressure remain fixed while liquid converts to vapor, so phase fraction and volume change until one phase disappears.</p><p><b>(c)</b> Use isotherms at <i>T</i> and <i>T-dT</i> and connect corresponding coexistence endpoints with nearby reversible adiabats. The enclosed area is approximately <i>Δ P(V<sub>G</sub>-V<sub>L</sub>)</i>.</p><p><b>(d)</b> The sample must be pure or its composition controlled, changes must be quasistatic enough for phase equilibrium, temperature must be uniform, and nucleation delays or pressure gradients must be negligible.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: At small volume the liquid branch is steep; the middle segment is horizontal at saturation pressure; at large volume the vapor branch slopes downward with increasing volume. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: Temperature and pressure remain fixed while liquid converts to vapor, so phase fraction and volume change until one phase disappears. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: Use isotherms at <i>T</i> and <i>T-dT</i> and connect corresponding coexistence endpoints with nearby reversible adiabats. The enclosed area is approximately <i>Δ P(V<sub>G</sub>-V<sub>L</sub>)</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: The sample must be pure or its composition controlled, changes must be quasistatic enough for phase equilibrium, temperature must be uniform, and nucleation delays or pressure gradients must be negligible. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> A qualitatively correct annotated graph earns full credit without artistic scale.</p><p><b>Common errors:</b> Calling the plateau an ideal-gas region, saying no state quantity changes, or confusing a pressure-volume isotherm with a pressure-temperature phase curve. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-10": {
  "page": 24,
  "why": "<p><b>(a)</b> The reversible cycle absorbs <i>L</i> on the upper phase-change isotherm and produces <i>L dT/T</i>. Its geometric area is <i>(V<sub>G</sub>-V<sub>L</sub>)dP</i>. Equating and dividing by <i>dT(V<sub>G</sub>-V<sub>L</sub>)</i> gives the relation.</p><p><b>(b)</b> <i>dP/dT=40000/[360(0.0250)]=4.44×10<sup>3</sup> Pa K<sup>−1</sup></i>.</p><p><b>(c)</b> The positive value means saturation pressure increases with temperature. Joules per kelvin-cubic-metre reduce to pascals per kelvin.</p><p><b>(d)</b> Clapeyron uses actual phase volumes and local latent heat. Integration additionally assumes ideal vapor, negligible condensed volume, and nearly constant latent heat over a finite range.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: The reversible cycle absorbs <i>L</i> on the upper phase-change isotherm and produces <i>L dT/T</i>. Its geometric area is <i>(V<sub>G</sub>-V<sub>L</sub>)dP</i>. Equating and dividing by <i>dT(V<sub>G</sub>-V<sub>L</sub>)</i> gives the relation. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: <i>dP/dT=40000/[360(0.0250)]=4.44×10<sup>3</sup> Pa K<sup>−1</sup></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: The positive value means saturation pressure increases with temperature. Joules per kelvin-cubic-metre reduce to pascals per kelvin. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: Clapeyron uses actual phase volumes and local latent heat. Integration additionally assumes ideal vapor, negligible condensed volume, and nearly constant latent heat over a finite range. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> Writing the formula with specific rather than molar quantities is acceptable if units are consistent.</p><p><b>Common errors:</b> Using <i>V<sub>G</sub></i> in litres without conversion, omitting absolute temperature, or presenting the approximate exponential as exact. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-11": {
  "page": 25,
  "why": "<p><b>(a)</b> Use <i>V<sub>G</sub>-V<sub>L</sub>≈ V<sub>G</sub>=RT/P</i>: <i>dP/dT=LP/(RT<sup>2</sup>)</i>, hence <i>dln P/dT=L/(RT<sup>2</sup>)</i>.</p><p><b>(b)</b> Integration gives <i>ln(P<sub>2</sub>/P<sub>1</sub>)=-(L/R)(1/T<sub>2</sub>-1/T<sub>1</sub>)</i>.</p><p><b>(c)</b> The exponent is <i>-(32000/8.314)(1/340-1/320)=0.708</i>. Thus <i>P<sub>2</sub>=15.0e<sup>0.708</sup>=30.5 kPa</i>.</p><p><b>(d)</b> Latent heat may vary with temperature, vapor may be nonideal, liquid volume may not be negligible, composition may change, or data may approach a critical or another phase region.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: Use <i>V<sub>G</sub>-V<sub>L</sub>≈ V<sub>G</sub>=RT/P</i>: <i>dP/dT=LP/(RT<sup>2</sup>)</i>, hence <i>dln P/dT=L/(RT<sup>2</sup>)</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: Integration gives <i>ln(P<sub>2</sub>/P<sub>1</sub>)=-(L/R)(1/T<sub>2</sub>-1/T<sub>1</sub>)</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: The exponent is <i>-(32000/8.314)(1/340-1/320)=0.708</i>. Thus <i>P<sub>2</sub>=15.0e<sup>0.708</sup>=30.5 kPa</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: Latent heat may vary with temperature, vapor may be nonideal, liquid volume may not be negligible, composition may change, or data may approach a critical or another phase region. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> A result differing slightly from rounding the exponential earns credit.</p><p><b>Common errors:</b> Reversing the reciprocal-temperature sign, using degrees Celsius, or assuming a straight line proves a molecular escape mechanism. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-12": {
  "page": 25,
  "why": "<p><b>(a)</b> <i>dP/dT=L<sub>fus</sub>/[T(V<sub>L</sub>-V<sub>S</sub>)]</i>, with both differences defined liquid minus solid.</p><p><b>(b)</b> Converting volume gives <i>dP/dT=6010/[273(-1.60×10<sup>−6</sup>)]=-1.38×10<sup>7</sup> Pa K<sup>−1</sup></i>.</p><p><b>(c)</b> The reciprocal is <i>-7.27×10<sup>−8</sup> K Pa<sup>−1</sup>=-0.0727 K MPa<sup>−1</sup></i>.</p><p><b>(d)</b> Pressure favors denser liquid water and lowers the melting temperature. Phase properties and even ice phases change with pressure, so the constant-property local slope is not a global law.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: <i>dP/dT=L<sub>fus</sub>/[T(V<sub>L</sub>-V<sub>S</sub>)]</i>, with both differences defined liquid minus solid. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: Converting volume gives <i>dP/dT=6010/[273(-1.60×10<sup>−6</sup>)]=-1.38×10<sup>7</sup> Pa K<sup>−1</sup></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: The reciprocal is <i>-7.27×10<sup>−8</sup> K Pa<sup>−1</sup>=-0.0727 K MPa<sup>−1</sup></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: Pressure favors denser liquid water and lowers the melting temperature. Phase properties and even ice phases change with pressure, so the constant-property local slope is not a global law. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> Values based on slightly different tabulated volumes are acceptable.</p><p><b>Common errors:</b> Failing to convert cubic centimetres, reversing only one phase difference, or claiming pressure melting alone explains all ice friction. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-13": {
  "page": 26,
  "why": "<p><b>(a)</b> <i>L=TΔ V(dP/dT)</i>.</p><p><b>(b)</b> <i>L=(420)(1.20×10<sup>−4</sup>)(7.50×10<sup>4</sup>)=3.78×10<sup>3</sup> J mol<sup>−1</sup></i>.</p><p><b>(c)</b> Independent relative uncertainties combine in quadrature: <i>√(0.03<sup>2</sup>+0.04<sup>2</sup>)=0.05</i>, or 5 percent, giving about <i>0.19 kJ mol<sup>−1</sup></i>.</p><p><b>(d)</b> Control purity and composition, equilibrium lag and hysteresis, pressure and temperature calibration, thermal gradients, and density measurement at the same coexistence state.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: <i>L=TΔ V(dP/dT)</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: <i>L=(420)(1.20×10<sup>−4</sup>)(7.50×10<sup>4</sup>)=3.78×10<sup>3</sup> J mol<sup>−1</sup></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: Independent relative uncertainties combine in quadrature: <i>√(0.03<sup>2</sup>+0.04<sup>2</sup>)=0.05</i>, or 5 percent, giving about <i>0.19 kJ mol<sup>−1</sup></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: Control purity and composition, equilibrium lag and hysteresis, pressure and temperature calibration, thermal gradients, and density measurement at</li></ul><p>the same coexistence state. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</p><p><b>Acceptable alternatives:</b> A conservative linear uncertainty sum of 7 percent may earn partial credit if justified, but quadrature is expected for independent random errors.</p><p><b>Common errors:</b> Adding quantities with inconsistent molar bases, reporting false precision, or differentiating noisy data without an uncertainty model. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-14": {
  "page": 27,
  "why": "<p><b>(a)</b> At fixed temperature, equilibrium pressure is volume independent and <i>U=3PV</i>, so <i>(∂ U/∂ V)<sub>T</sub>=3P</i>.</p><p><b>(b)</b> The identity gives <i>3P=T(dP/dT)-P</i>, or <i>T(dP/dT)=4P</i>.</p><p><b>(c)</b> Thus <i>dP/P=4dT/T</i>, so <i>P=CT<sup>4</sup></i>. Since <i>u=3P</i>, energy density also scales as <i>T<sup>4</sup></i>.</p><p><b>(d)</b> The multiplicative constant, equivalently the Stefan-Boltzmann constant, is not fixed. Quantum mode counting and the Planck spectrum determine it.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: At fixed temperature, equilibrium pressure is volume independent and <i>U=3PV</i>, so <i>(∂ U/∂ V)<sub>T</sub>=3P</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: The identity gives <i>3P=T(dP/dT)-P</i>, or <i>T(dP/dT)=4P</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: Thus <i>dP/P=4dT/T</i>, so <i>P=CT<sup>4</sup></i>. Since <i>u=3P</i>, energy density also scales as <i>T<sup>4</sup></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: The multiplicative constant, equivalently the Stefan-Boltzmann constant, is not fixed. Quantum mode counting and the Planck spectrum determine it. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> A derivation in terms of energy density throughout is acceptable.</p><p><b>Common errors:</b> Treating total energy as volume independent, dropping the factor three, or claiming thermodynamics derives ℏ. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-15": {
  "page": 27,
  "why": "<p><b>(a)</b> The substitution <i>x=</i>ℏ<i>ω/(kT)</i> separates the entire <i>T<sup>4</sup></i> dependence from a universal dimensionless integral.</p><p><b>(b)</b> The integral is <i>π<sup>4</sup>/15</i>. It can be obtained by expanding the denominator into exponentials and summing reciprocal fourth powers.</p><p><b>(c)</b> <i>σ=π<sup>2</sup>k<sup>4</sup>/(60</i>ℏ<i><sup>3</sup>c<sup>2</sup>)</i>.</p><p><b>(d)</b> Thermodynamics fixes the fourth-power form using pressure and reversibility. Quantum theory supplies the spectrum, mode count, dimensionless numerical factor, and therefore the absolute coefficient.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: The substitution <i>x=</i>ℏ<i>ω/(kT)</i> separates the entire <i>T<sup>4</sup></i> dependence from a universal dimensionless integral. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: The integral is <i>π<sup>4</sup>/15</i>. It can be obtained by expanding the denominator into exponentials and summing reciprocal fourth powers. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: <i>σ=π<sup>2</sup>k<sup>4</sup>/(60</i>ℏ<i><sup>3</sup>c<sup>2</sup>)</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: Thermodynamics fixes the fourth-power form using pressure and reversibility. Quantum theory supplies the spectrum, mode count, dimensionless numerical factor, and therefore the absolute coefficient. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> A correct equivalent formula using the radiation constant <i>a=4σ/c</i> is acceptable.</p><p><b>Common errors:</b> Using a dimensional variable as the integral limit without transforming the measure, quoting the wrong power of <i>c</i>, or saying quantum theory is needed for energy conservation. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-16": {
  "page": 28,
  "why": "<p><b>(a)</b> Only half the isotropic rays travel outward, and their mean normal projection over the outward hemisphere contributes another factor one half, producing one quarter.</p><p><b>(b)</b> <i>P=Aσ T<sup>4</sup>=(3.00×10<sup>−6</sup>)(5.67×10<sup>−8</sup>)(1000)<sup>4</sup>=0.170 W</i>.</p><p><b>(c)</b> <i>P<sub>net</sub>=Aσ(1000<sup>4</sup>-300<sup>4</sup>)=0.169 W</i> to three significant figures.</p><p><b>(d)</b> The cavity should be near thermal equilibrium and optically thick, the hole should be small compared with cavity area so leakage does not disturb equilibrium, and the aperture view should not be blocked or reflective.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: Only half the isotropic rays travel outward, and their mean normal projection over the outward hemisphere contributes another factor one half, producing one quarter. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: <i>P=Aσ T<sup>4</sup>=(3.00×10<sup>−6</sup>)(5.67×10<sup>−8</sup>)(1000)<sup>4</sup>=0.170 W</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: <i>P<sub>net</sub>=Aσ(1000<sup>4</sup>-300<sup>4</sup>)=0.169 W</i> to three significant figures. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: The cavity should be near thermal equilibrium and optically thick, the hole should be small compared with cavity area so leakage does not disturb equilibrium, and the aperture view should not be blocked or reflective. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> An explicit solid-angle integral is an acceptable derivation of part (a).</p><p><b>Common errors:</b> Using <i>cu</i> instead of <i>cu/4</i>, forgetting inward radiation, or leaving square millimetres unconverted. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-17": {
  "page": 29,
  "why": "<p><b>(a)</b> Thermal expansion is fractional volume increase per kelvin at fixed pressure; compressibility is fractional volume decrease per pressure increase at fixed temperature.</p><p><b>(b)</b> At fixed volume, <i>0=dV=Vα dT-Vκ<sub>T</sub>dP</i>, hence <i>dP/dT=α/κ<sub>T</sub></i>.</p><p><b>(c)</b> The thermal term is <i>Tα/κ<sub>T</sub>=4.50×10<sup>8</sup> Pa</i>, so the derivative is <i>4.499×10<sup>8</sup> J m<sup>−3</sup></i>.</p><p><b>(d)</b> The units are pressure. For an ideal gas, <i>α=1/T</i> and <i>κ<sub>T</sub>=1/P</i>, so the thermal term becomes <i>P</i> and the derivative vanishes.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: Thermal expansion is fractional volume increase per kelvin at fixed pressure; compressibility is fractional volume decrease per pressure increase at fixed temperature. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: At fixed volume, <i>0=dV=Vα dT-Vκ<sub>T</sub>dP</i>, hence <i>dP/dT=α/κ<sub>T</sub></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: The thermal term is <i>Tα/κ<sub>T</sub>=4.50×10<sup>8</sup> Pa</i>, so the derivative is <i>4.499×10<sup>8</sup> J m<sup>−3</sup></i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: The units are pressure. For an ideal gas, <i>α=1/T</i> and <i>κ<sub>T</sub>=1/P</i>, so the thermal term becomes <i>P</i> and the derivative vanishes. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> Derivation using a cyclic derivative identity is acceptable if signs are demonstrated.</p><p><b>Common errors:</b> Dropping the minus sign in compressibility, confusing isothermal and adiabatic compressibility, or interpreting a large derivative without considering the small volume change. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-18": {
  "page": 30,
  "why": "<p><b>(a)</b> Seal a known amount in a calibrated rigid vessel, step temperature in small intervals, wait for equilibrium, record pressure, and fit a local slope while correcting vessel expansion.</p><p><b>(b)</b> Move a low-friction piston quasistatically in a controlled thermal bath, measure heat input and <i>∫ P dV</i>, then calculate <i>Δ U=Q-W</i> per small <i>Δ V</i>.</p><p><b>(c)</b> The measured values should obey <i>Δ U/Δ V→ T(∂ P/∂ T)<sub>V</sub>-P</i> as the step shrinks.</p><p><b>(d)</b> Correct sensor calibration, leaks, thermal gradients, vessel expansion, piston friction, hysteresis, and heat capacity of apparatus. Repeating at decreasing rate and step size helps separate equilibrium response from dissipative lag, though nonvanishing friction must still be modeled.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: Seal a known amount in a calibrated rigid vessel, step temperature in small intervals, wait for equilibrium, record pressure, and fit a local slope while correcting vessel expansion. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: Move a low-friction piston quasistatically in a controlled thermal bath, measure heat input and <i>∫ P dV</i>, then calculate <i>Δ U=Q-W</i> per small <i>Δ V</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: The measured values should obey <i>Δ U/Δ V→ T(∂ P/∂ T)<sub>V</sub>-P</i> as the step shrinks. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: Correct sensor calibration, leaks, thermal gradients, vessel expansion, piston friction, hysteresis, and heat capacity of apparatus. Repeating at decreasing rate and step size helps separate equilibrium response from dissipative lag, though nonvanishing friction must still be modeled. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> Equivalent differential-scanning or flow-calorimetry designs are acceptable when they measure the same constrained quantities.</p><p><b>Common errors:</b> Measuring derivatives on different states, assuming slow automatically means reversible, or failing to subtract work from heat. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-19": {
  "page": 31,
  "why": "<p><b>(a)</b> <i>Q=T(∂ P/∂ T)<sub>V</sub>Δ V=(500×10<sup>3</sup>)(2.00×10<sup>−5</sup>)=10.0 J</i>; <i>W=PΔ V=6.40 J</i>.</p><p><b>(b)</b> The first law gives <i>Δ U=Q-W=3.60 J</i>. The identity gives <i>[500-320]×10<sup>3</sup>(2.00×10<sup>−5</sup>)=3.60 J</i>.</p><p><b>(c)</b> The reported heat and work imply <i>3.6 J</i>, not <i>2.0 J</i>; either the internal-energy value, process assumptions, or measured transfers are inconsistent by <i>1.6 J</i>.</p><p><b>(d)</b> Confirm the thermal derivative is at fixed volume and the step is isothermal; take expansion work positive outward; verify kilopascal-cubic-metre conversion; and test the ideal-gas limit where the two pressure terms coincide.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: <i>Q=T(∂ P/∂ T)<sub>V</sub>Δ V=(500×10<sup>3</sup>)(2.00×10<sup>−5</sup>)=10.0 J</i>; <i>W=PΔ V=6.40 J</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: The first law gives <i>Δ U=Q-W=3.60 J</i>. The identity gives <i>[500-320]×10<sup>3</sup>(2.00×10<sup>−5</sup>)=3.60 J</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: The reported heat and work imply <i>3.6 J</i>, not <i>2.0 J</i>; either the internal-energy value, process assumptions, or measured transfers are inconsistent by <i>1.6 J</i>. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: Confirm the thermal derivative is at fixed volume and the step is isothermal; take expansion work positive outward; verify kilopascal-cubic-metre conversion; and test the ideal-gas limit where the two pressure terms coincide. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> A measurement-uncertainty explanation for the mismatch is acceptable only if quantified.</p><p><b>Common errors:</b> Forcing inconsistent numbers to agree, adding work to heat under the stated convention, or skipping the held-fixed constraint. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 },
 "FRQ-20": {
  "page": 31,
  "why": "<p><b>(a)</b> Clapeyron's local slope <i>dP/dT=L/(TΔ V)</i> is exact for equilibrium first-order coexistence; assuming ideal vapor, negligible liquid volume, and constant <i>L</i> yields the approximate exponential pressure law.</p><p><b>(b)</b> Thermodynamics gives <i>u ∝ T<sup>4</sup></i>; the Planck spectrum and quantum constants determine <i>σ</i> and spectral shape.</p><p><b>(c)</b> At constant pressure, latent heat is <i>Δ H=Δ U+PΔ V</i>. A microscopic escape model may emphasize <i>Δ U</i>; expansion work explains the difference.</p><p><b>(d)</b> Use thermodynamics first for universal constraints, feasibility, and relations among measurable states. Use microscopic theory for mechanisms and constants when a validated model exists. Combine them when exact constraints can test or calibrate the model.</p>",
  "review": "<ul><li><b>(a), 3 points:</b> earns 2 points for the specific physics and result summarized here: Clapeyron's local slope <i>dP/dT=L/(TΔ V)</i> is exact for equilibrium first-order coexistence; assuming ideal vapor, negligible liquid volume, and constant <i>L</i> yields the approximate exponential pressure law. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(b), 3 points:</b> earns 2 points for the specific physics and result summarized here: Thermodynamics gives <i>u ∝ T<sup>4</sup></i>; the Planck spectrum and quantum constants determine <i>σ</i> and spectral shape. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(c), 3 points:</b> earns 2 points for the specific physics and result summarized here: At constant pressure, latent heat is <i>Δ H=Δ U+PΔ V</i>. A microscopic escape model may emphasize <i>Δ U</i>; expansion work explains the difference. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li><li><b>(d), 3 points:</b> earns 2 points for the specific physics and result summarized here: Use thermodynamics first for universal constraints, feasibility, and relations among measurable states. Use microscopic theory for mechanisms and constants when a validated model exists. Combine them when exact constraints can test or calibrate the model. The remaining 1 point requires consistent notation, units where applicable, and a sentence connecting the result to the stated constraint.</li></ul><p><b>Acceptable alternatives:</b> Other examples from rubber or electrochemistry are acceptable if the universal relation and model-dependent detail are clearly separated.</p><p><b>Common errors:</b> Calling every constitutive equation exact, claiming thermodynamics explains mechanisms by itself, or allowing a microscopic model to violate the first or second law. A response that merely quotes a formula without naming its constraint cannot earn full reasoning credit.</p>"
 }
});
