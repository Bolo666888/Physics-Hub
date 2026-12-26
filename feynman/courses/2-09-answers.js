Feynman.add('2-09', 'answers', {
 "MCQ-01": {
  "answer": "D",
  "page": 4,
  "why": "<p>A positive test charge loses potential energy when it moves along the electric field. If the potential is larger at greater height, that lower-energy direction is downward. With <span class=\"fl-inline\">z</span> upward, <span class=\"fl-inline\">dV/dz&gt;0</span> and <span class=\"fl-inline\">E_z&lt;0</span>.</p>",
  "other": {
   "A": "<p>A positive test charge moves downhill in potential when driven by the field. The upward gradient points against that force.</p>",
   "B": "<p>A tangent to an equipotential has zero potential change. The electrostatic field is normal to the surface.</p>",
   "C": "<p>The potential still changes between different heights. That vertical derivative supplies a field component.</p>"
  }
 },
 "MCQ-02": {
  "answer": "A",
  "page": 4,
  "why": "<p>Integrate <span class=\"fl-inline\">dV=-E_z\\,dz</span> over the measurement interval. The height average is</p><span class=\"fl-display\">\\overline{E_z}=-\\frac{V(2\\,\\mathrm m)-V(0)}{2\\,\\mathrm m}</span><span class=\"fl-display\">=-\\frac{240\\,\\mathrm V}{2\\,\\mathrm m}=-120\\,\\mathrm{V/m}.</span><p>The negative sign means downward. The field need not have been uniform to determine its average.</p>",
  "other": {
   "B": "<p>This is the average potential gradient. The field component has the opposite sign.</p>",
   "C": "<p>The potential difference accumulated over two metres. Dividing by the full interval halves the numerical magnitude.</p>",
   "D": "<p>Multiplying volts by metres cannot give volts per metre. Use the negative voltage change per unit height.</p>"
  }
 },
 "MCQ-03": {
  "answer": "A",
  "page": 5,
  "why": "<p>Treat the ground as a conductor in electrostatic equilibrium with the outward normal pointing up. The interior field vanishes. The external field points toward the surface, so its outward normal component is negative and the surface charge is negative.</p>",
  "other": {
   "B": "<p>A positive surface charge would give a normal field directed out of the conductor, upward here.</p>",
   "C": "<p>A constant potential along the surface forbids a tangential field. Its normal derivative can remain nonzero.</p>",
   "D": "<p>The air charge density depends on spatial changes of the field. Its direction at one point cannot establish its divergence.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 5,
  "why": "<p>Apply Gauss's law to a thin pillbox straddling the conductor. The side area tends to zero and the inner face has zero field. Divide the remaining flux by the cap area.</p><span class=\"fl-display\">\\sigma=\\epsilon_0 E_{\\rm out,n}</span><span class=\"fl-display\">=(8.85\\times10^{-12})(-100)\\,\\mathrm{C/m^2}</span><span class=\"fl-display\">=-8.85\\times10^{-10}\\,\\mathrm{C/m^2}.</span><p>The negative charge is consistent with field lines ending on the surface.</p>",
  "other": {
   "B": "<p>With the normal directed out of the conductor, the external normal component is negative. Its sign carries through to the surface charge.</p>",
   "C": "<p>A factor of two would apply to an isolated symmetric charge sheet with equal fields on both sides. The conductor's interior field vanishes.</p>",
   "D": "<p>Averaging the two fields helps compute the force on a charge layer. Its charge density depends on their jump.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 6,
  "why": "<p>Mobile charge redistributes on a grounded conducting object until its interior field is nearly zero in static equilibrium. The connection to Earth fixes its potential. Its surface changes the boundary shape and bends the surrounding field lines.</p>",
  "other": {
   "A": "<p>A vertical potential difference through a conducting body would drive charge redistribution until equilibrium is restored.</p>",
   "C": "<p>The connection through the conducting body ties the top to the same potential as the ground.</p>",
   "D": "<p>The field is suppressed in the conductor. Outside, the altered boundary can even concentrate the field near protrusions.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 6,
  "why": "<p>Start with a conducting model of the grounded body. If a tangential field remained at equilibrium, charges would still move. Its surface must therefore be nearly equipotential. Solving for the surrounding field with that surface present explains the distortion.</p>",
  "other": {
   "A": "<p>A ground connection permits net charge to enter or leave. Neutrality of the isolated object is not required.</p>",
   "C": "<p>A surface charge supports an exterior normal field even at electrostatic equilibrium.</p>",
   "D": "<p>Induced charges add their own field to that of the distant sources. This is precisely how the boundary condition is satisfied.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 7,
  "why": "<p>A field mill periodically exposes and shields a conducting sensing plate. The induced surface charge changes as the exposed area changes. Charge flowing to and from the plate gives an alternating signal even in a steady external field.</p>",
  "other": {
   "A": "<p>The external field can remain constant through many cycles. The rotating shield supplies the periodic change.</p>",
   "B": "<p>The modulation works even with constant permittivity. It changes which part of the electrode is exposed.</p>",
   "C": "<p>A field mill responds to electrostatic induction and can work in the absence of a conduction current in the air.</p>"
  }
 },
 "MCQ-08": {
  "answer": "C",
  "page": 8,
  "why": "<p>In the calibrated geometry, <span class=\"fl-inline\">\\Delta Q=\\epsilon_0 E_n A</span>. Use the change in exposed area and convert picocoulombs to coulombs.</p><span class=\"fl-display\">E_n=\\frac{-17.7\\times10^{-12}}{(8.85\\times10^{-12})(0.020)}</span><span class=\"fl-display\">=-100\\,\\mathrm{V/m}.</span><p>The minus sign means the field points into the sensing surface.</p>",
  "other": {
   "A": "<p>The observed charge change is negative, which makes the field component negative for the specified outward normal.</p>",
   "B": "<p>Dividing the charge by permittivity alone gives <span class=\"fl-inline\">-2.00\\,\\mathrm{V\\,m}</span>. The exposed area still has to divide that result.</p>",
   "D": "<p>The switch is from shielded to fully exposed. There is no second equal change of opposite polarity to divide out.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 8,
  "why": "<p>Potential difference is accumulated work per unit charge with a minus sign. Along a vertical column, <span class=\"fl-inline\">V(h)-V(0)=-\\int_0^h E_z(z)\\,dz</span>. The field may change rapidly with altitude even on a clear day.</p>",
  "other": {
   "A": "<p>This uses only the final reading and gives the wrong sign even for a uniform nonzero field.</p>",
   "B": "<p>This integral gives the work done by the field per unit positive charge. The potential change is its negative.</p>",
   "D": "<p>Extending the ground reading throughout the column assumes a constant field. Altitude dependence generally changes the result.</p>"
  }
 },
 "MCQ-10": {
  "answer": "A",
  "page": 9,
  "why": "<p>A linear profile has height average equal to the mean of its endpoint values. Hence <span class=\"fl-inline\">\\overline{E_z}=(-120-20)/2=-70\\,\\mathrm{V/m}</span>. The potential rise is the negative signed area under the profile.</p><span class=\"fl-display\">\\Delta V=-\\overline{E_z}\\,\\Delta z</span><span class=\"fl-display\">=-(-70)(100)\\,\\mathrm V=+7.0\\,\\mathrm{kV}.</span>",
  "other": {
   "B": "<p>The average field is negative. The potential change for upward displacement therefore has positive sign.</p>",
   "C": "<p>This extends the strong ground field across the entire height. The field weakens linearly with altitude.</p>",
   "D": "<p>This is the triangular part of the area only. The <span class=\"fl-inline\">20\\,\\mathrm{V/m}</span> baseline across <span class=\"fl-inline\">100\\,\\mathrm m</span> adds <span class=\"fl-inline\">2.0\\,\\mathrm{kV}</span>.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 9,
  "why": "<p>A positive ion drifts with the electric field and a negative ion drifts against it. Conventional current is charge times directed particle flux. The negative ion's opposite charge and opposite drift multiply to give the same current direction as the positive ion.</p>",
  "other": {
   "A": "<p>Charge and drift direction both reverse between species. The two sign changes cancel in the current.</p>",
   "C": "<p>Positive charge drifting downward defines a downward contribution. Negative charge drifting up adds to it.</p>",
   "D": "<p>Each moving species supplies a term <span class=\"fl-inline\">n_s q_s\\mathbf v_s</span>. Both terms count even at equal densities.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 10,
  "why": "<p>With drift velocities <span class=\"fl-inline\">\\pm\\mu\\mathbf E</span> and charges <span class=\"fl-inline\">\\pm e</span>, the two current contributions are</p><span class=\"fl-display\">\\mathbf J_+=ne\\mu\\mathbf E,</span><span class=\"fl-display\">\\mathbf J_-=n(-e)(-\\mu\\mathbf E)=ne\\mu\\mathbf E.</span><p>They add to <span class=\"fl-inline\">2ne\\mu\\mathbf E</span> even though the local charge density <span class=\"fl-inline\">ne-ne</span> vanishes.</p>",
  "other": {
   "A": "<p>The charge densities cancel, but the two carrier velocities have opposite signs. Neutrality does not require the current to vanish.</p>",
   "C": "<p>This is the magnitude from one ion species. The other carries an equal current in the same direction.</p>",
   "D": "<p>The density <span class=\"fl-inline\">n</span> already refers to each species. Using <span class=\"fl-inline\">2n</span> for each one would double the actual carrier population.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 10,
  "why": "<p>In the linear regime each drift velocity is proportional to the field. The fixed carrier densities and mobilities keep the conductivity <span class=\"fl-inline\">\\kappa</span> unchanged. Thus</p><span class=\"fl-display\">\\mathbf J'=\\kappa(2\\mathbf E)=2\\mathbf J.</span><p>The current density doubles without changing direction. The power density changes by a different factor because both <span class=\"fl-inline\">\\mathbf J</span> and <span class=\"fl-inline\">\\mathbf E</span> enter the dot product.</p>",
  "other": {
   "A": "<p>The drift speed of each carrier also enters the current. At fixed mobility that speed increases with field.</p>",
   "B": "<p>An inverse dependence on conductivity arises for the field at fixed current. Here the field is varied and the conductivity stays fixed.</p>",
   "C": "<p>The dissipated power density <span class=\"fl-inline\">\\kappa E^2</span> quadruples. The current density itself is linear in the field.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 11,
  "why": "<p>Define mobility as the magnitude of drift speed per unit field. Each species contributes <span class=\"fl-inline\">n_s|q_s|\\mu_s</span> to <span class=\"fl-inline\">\\kappa</span>. This separates how many carriers exist, how much charge each carries and how readily each moves.</p>",
  "other": {
   "A": "<p>Signed charges alone would make equal positive and negative populations cancel. Negative ions also drift oppositely.</p>",
   "B": "<p>Mobility is drift speed divided by field strength. Faster drift at fixed field increases the conductivity.</p>",
   "D": "<p>This omits the number of carriers per volume. A more dilute sample conducts less if single-particle mobilities stay fixed.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 12,
  "why": "<p>A source confined to the ground predicts less ionizing radiation as a detector climbs away through absorbing air. An increase high in the atmosphere contradicts that exclusive ground-source picture and indicates a substantial contribution arriving from above.</p>",
  "other": {
   "B": "<p>Attenuation of radiation from below naturally gives a decrease with increasing height near the ground.</p>",
   "C": "<p>Spatial variation of soil radioactivity is compatible with sources confined to the ground.</p>",
   "D": "<p>Extra shielding can attenuate a ground contribution too. This observation does not establish where the radiation originated.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 12,
  "why": "<p>Make a prediction before looking at the altitude profile. The ground-only model predicts attenuation aloft. Comparing readings from comparable calibrated instruments at different heights tests that prediction, even without first identifying the additional source.</p>",
  "other": {
   "B": "<p>A longer flight can record more events at exactly the same rate. The totals also discard the height dependence.</p>",
   "C": "<p>Ionization creates carriers of both signs whether the incoming radiation originates above or below.</p>",
   "D": "<p>The field governs ion drift after production. It does not reconstruct the direction of the radiation that produced the ions.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 13,
  "why": "<p>When a small ion attaches to an aerosol, the charge can remain available while its drift mobility falls. The larger charged particle moves more slowly for the same weak field, reducing its current contribution.</p>",
  "other": {
   "B": "<p>Charge conservation fixes the available charge. Mobility still determines how fast that charge is transported.</p>",
   "C": "<p>Drift conductivity is weighted by mobility. Adding mass without adding charge does not supply an extra current term.</p>",
   "D": "<p>After attachment the aerosol carries the ion's charge. Its slower motion still produces current.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 13,
  "why": "<p>Let the original density be <span class=\"fl-inline\">n</span> and mobility <span class=\"fl-inline\">\\mu</span>. Add the two carrier contributions and divide by the original <span class=\"fl-inline\">ne\\mu</span>.</p><span class=\"fl-display\">\\frac{\\kappa'}{\\kappa}=\\frac12+\\frac12\\frac{\\mu/10}{\\mu}</span><span class=\"fl-display\">=0.50+0.05=0.55.</span><p>The lost fraction is <span class=\"fl-inline\">0.45</span>, even though every charge is still present.</p>",
  "other": {
   "B": "<p>A tenth would remain if every carrier were slowed by this factor. Half still have their initial mobility.</p>",
   "C": "<p>This ignores the slow carriers. They contribute a further <span class=\"fl-inline\">0.05</span> of the initial conductivity.</p>",
   "D": "<p>The attached half loses nine tenths of its contribution. A tenth of that half is what it retains.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 14,
  "why": "<p>Higher ion production supplies more charge carriers, and reduced gas density often lets each carrier drift faster for a given field. Both effects can increase <span class=\"fl-inline\">\\kappa=\\sum_s n_s|q_s|\\mu_s</span> with altitude, subject to losses such as recombination.</p>",
  "other": {
   "A": "<p>Neutral gas density affects collision rates, but the given carrier densities and mobilities both raise the conductivity.</p>",
   "B": "<p>A neutral gas can conduct. Oppositely charged ions drifting oppositely contribute current in the same direction.</p>",
   "D": "<p>Losses through attachment and recombination help set the number of surviving carriers. Their drift mobilities also enter.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 14,
  "why": "<p>The same current crosses the same area in each layer. Use <span class=\"fl-inline\">J=\\kappa E</span> with the two conductivities.</p><span class=\"fl-display\">\\kappa_{\\rm low} E_{\\rm low}=\\kappa_{\\rm high} E_{\\rm high}.</span><p>The upper field is <span class=\"fl-inline\">E_{\\rm low}/10=12\\,\\mathrm{V/m}</span>. Multiplying it by the upper conductivity reproduces the specified current density.</p>",
  "other": {
   "A": "<p>This multiplies by the conductivity ratio. At a fixed current density a larger conductivity needs a smaller driving field.</p>",
   "B": "<p>Current continuity fixes the same current density in the two layers. The electric field depends on each layer's conductivity.</p>",
   "D": "<p>The relation between current and field is linear. Dividing twice by the conductivity ratio would give one tenth of the required current.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 15,
  "why": "<p>The total is the integral of normal current density over area. As an order-of-magnitude example, a mean <span class=\"fl-inline\">2\\times10^{-12}\\,\\mathrm{A/m^2}</span> across <span class=\"fl-inline\">5\\times10^{14}\\,\\mathrm{m^2}</span> gives <span class=\"fl-inline\">10^3</span> A. A small local density can matter on a planetary scale.</p>",
  "other": {
   "B": "<p>A picoampere is <span class=\"fl-inline\">10^{-12}</span> ampere. The area supplies a factor of <span class=\"fl-inline\">10^{14}</span> and the numerical coefficients supply another factor of ten.</p>",
   "C": "<p>This is what passes through just one square metre at the stated mean density. The return path covers many such elements.</p>",
   "D": "<p>This result would follow from using nanoamperes per square metre, a factor of a thousand larger than the given density.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 16,
  "why": "<p>Integrate the normal component over each region with the same sign convention. Each factor of <span class=\"fl-inline\">10^{12}\\,\\mathrm{m^2}</span> cancels the <span class=\"fl-inline\">10^{-12}</span> in picoamperes per square metre.</p><span class=\"fl-display\">I=\\sum_i J_{n,i}A_i</span><span class=\"fl-display\">=(+6.0\\,\\mathrm A)+(-4.0\\,\\mathrm A)=+2.0\\,\\mathrm A.</span><p>The positive result means a net downward current.</p>",
  "other": {
   "A": "<p>An unweighted average of the two densities assigns equal areas to the regions. The positive contribution covers three times as much area.</p>",
   "C": "<p>This counts just the first region. The opposite flow in the second region must also enter the net current.</p>",
   "D": "<p>Adding the magnitudes gives the total unsigned traffic. The second region carries current upward and reduces the signed sum.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 16,
  "why": "<p>A charge <span class=\"fl-inline\">dq</span> crossing a potential drop <span class=\"fl-inline\">\\Delta V</span> releases energy <span class=\"fl-inline\">\\Delta V\\,dq</span>. Dividing by time gives power <span class=\"fl-inline\">P\\simeq I\\Delta V</span>. For example, a 250 kV drop and a 1000 A total current correspond to about 250 MW over the whole return path.</p>",
  "other": {
   "A": "<p>The ratio of voltage to current gives <span class=\"fl-inline\">250\\,\\Omega</span> in this model. Power uses their product.</p>",
   "B": "<p>This treats the drop as <span class=\"fl-inline\">250\\,\\mathrm V</span>. Convert the kilovolts before multiplying by the current in amperes.</p>",
   "C": "<p>The one-half factor for charging an initially uncharged capacitor does not enter a steady voltage drop.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 17,
  "why": "<p>Each path dissipates <span class=\"fl-inline\">I_i\\Delta V</span>. The common voltage drop factors out of the sum, so the total is</p><span class=\"fl-display\">P=(200+300+500)\\,\\mathrm A</span><span class=\"fl-display\">\\quad{}\\times(200\\times10^3\\,\\mathrm V)=200\\,\\mathrm{MW}.</span><p>The generators must supply that same power to maintain constant energy in the circuit model.</p>",
  "other": {
   "A": "<p>This supplies only the first path. The other two carry an additional <span class=\"fl-inline\">800\\,\\mathrm A</span> at the same voltage.</p>",
   "B": "<p>The paths are in parallel. Their currents add, while adding their voltage drops as well would triple the power.</p>",
   "C": "<p>Constant stored energy requires generation to replenish the energy continually dissipated in the return paths.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 17,
  "why": "<p>The atmosphere conducts weakly, so separated charge would leak away without a source. Electrified storms transport charge and help keep the upper conducting region positive relative to Earth. The average fair-weather current forms the return path.</p>",
  "other": {
   "B": "<p>Conduction down a potential drop dissipates energy. Without a generator the separated charge decreases.</p>",
   "C": "<p>Ionization creates both signs. A net separation requires transport after the pairs form.</p>",
   "D": "<p>A conducting upper region can redistribute charge horizontally, but the return current still crosses the atmosphere.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 18,
  "why": "<p>Count current into the upper region as positive. Over the stated interval</p><span class=\"fl-display\">\\Delta Q=(I_{\\rm storm}-I_{\\rm return})\\Delta t</span><span class=\"fl-display\">=(900-960)(5.0)\\,\\mathrm C=-300\\,\\mathrm C.</span><p>For a steady long-term mean charge, the time averages of these currents must agree. Individual intervals can show an imbalance.</p>",
  "other": {
   "B": "<p>The outward current is larger than the inward one. The sign of accumulation must be negative.</p>",
   "C": "<p>The imbalance is <span class=\"fl-inline\">60</span> coulombs per second and persists for five seconds.</p>",
   "D": "<p>This counts only the entering storm current and omits the larger outward transfer.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 18,
  "why": "<p>A conducting upper region can communicate changes in the total storm-generator activity to widely separated fair-weather columns. A shared variation with universal time is therefore consistent with a common upper potential, even where local solar times differ.</p>",
  "other": {
   "A": "<p>Local noon occurs at different universal times. This mechanism predicts a longitude-dependent shift.</p>",
   "C": "<p>Even with a common potential difference, different local conductivity profiles can give different surface fields.</p>",
   "D": "<p>A fixed local charge could offset one reading. It supplies no shared time dependence at distant stations.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 19,
  "why": "<p>The Earth turns through about <span class=\"fl-inline\">360^\\circ</span> in <span class=\"fl-inline\">24</span> hours. The expected difference for local solar timing is</p><span class=\"fl-display\">\\Delta t=\\frac{90^\\circ}{360^\\circ}(24\\,\\mathrm h)=6\\,\\mathrm h.</span><p>A peak appearing at the same universal time instead supports a common driver. Multiple stations and repeated days help distinguish that pattern from a local fluctuation.</p>",
  "other": {
   "A": "<p>Noon follows the Sun across longitudes and would separate the peaks in universal time.</p>",
   "C": "<p>That shift is precisely the expected local-noon difference at this longitude separation.</p>",
   "D": "<p>Equal means contain no information about when the daily peaks occur.</p>"
  }
 },
 "MCQ-29": {
  "answer": "C",
  "page": 20,
  "why": "<p>A lifted unsaturated parcel expands as the surrounding pressure falls. If it cools more per meter than the surrounding temperature decreases, it arrives colder and denser than its surroundings at the same pressure. The resulting buoyancy opposes the displacement.</p>",
  "other": {
   "A": "<p>The surrounding air is less dense aloft too. Compare the two densities at the same final pressure.</p>",
   "B": "<p>Equal pressure permits different densities if the temperatures differ.</p>",
   "D": "<p>Starting from equal temperatures, the larger temperature decrease makes the parcel colder after a rise.</p>"
  }
 },
 "MCQ-30": {
  "answer": "D",
  "page": 20,
  "why": "<p>Write the two final temperatures using the same initial value <span class=\"fl-inline\">T_0</span>. It cancels on subtraction.</p><span class=\"fl-display\">T_{\\rm parcel}-T_{\\rm env}</span><span class=\"fl-display\">=(\\Gamma_{\\rm env}-\\Gamma_{\\rm dry})\\Delta z</span><span class=\"fl-display\">=(6.0-9.8)(0.50)\\,\\mathrm K=-1.9\\,\\mathrm K.</span><p>At equal pressure this cooler parcel has restoring buoyancy in the dry model.</p>",
  "other": {
   "A": "<p>This subtracts the parcel temperature from the environmental temperature, reversing the requested order.</p>",
   "B": "<p>This is the change of the parcel alone. The surrounding air at the new height is also cooler.</p>",
   "C": "<p>The two temperatures decrease from a common starting point. Their difference uses the difference of the lapse rates.</p>"
  }
 },
 "MCQ-31": {
  "answer": "C",
  "page": 21,
  "why": "<p>When saturated air rises, expansion cools it and some vapor condenses. Condensation releases latent energy into the parcel, partly compensating for expansion cooling. Under comparable conditions the saturated parcel cools more slowly with height than dry air.</p>",
  "other": {
   "A": "<p>Pressure still falls with height. The saturated parcel can expand and do work on its surroundings.</p>",
   "B": "<p>Evaporation absorbs latent energy. Condensation releases it to the parcel.</p>",
   "D": "<p>The saturation water content varies with temperature and pressure. The parcel can keep cooling while vapor condenses.</p>"
  }
 },
 "MCQ-32": {
  "answer": "B",
  "page": 21,
  "why": "<p>Convert the condensed mass to kilograms and multiply by the latent heat per kilogram.</p><span class=\"fl-display\">L_v\\Delta m=(2.5\\times10^6)(2.0\\times10^{-3})\\,\\mathrm J</span><span class=\"fl-display\">=5.0\\times10^3\\,\\mathrm J.</span><p>This released energy offsets part of the cooling during expansion. The net temperature change also depends on the expansion work and the rest of the parcel.</p>",
  "other": {
   "A": "<p>This would describe evaporation of the same mass. Condensation makes latent energy available for heating.</p>",
   "C": "<p>The latent heat is specified per kilogram. The condensed mass is <span class=\"fl-inline\">0.0020\\,\\mathrm{kg}</span>.</p>",
   "D": "<p>The mass can be conserved while its phase changes. Vapor and liquid have different specific enthalpies.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 22,
  "why": "<p>For a warm, moist updraft surrounded by cooler, drier air, entrainment mixes environmental air into the rising flow. The mixture carries less water vapor per unit mass. Evaporation of cloud droplets into it can cool it further and reduce buoyancy.</p>",
  "other": {
   "A": "<p>The drier air dilutes the vapor, but the entrained air is cooler and also lowers the temperature.</p>",
   "B": "<p>The added mass has a smaller vapor fraction, so the mixed fraction must fall between the two initial values.</p>",
   "C": "<p>Entrainment adds both mass and energy. The final specific quantities include a contribution from the environment.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 22,
  "why": "<p>Consider one kilogram of the final mixture. It contains <span class=\"fl-inline\">0.75\\,\\mathrm{kg}</span> from the updraft and <span class=\"fl-inline\">0.25\\,\\mathrm{kg}</span> from outside. The water mass is</p><span class=\"fl-display\">m_w=[0.75(12)+0.25(4)]\\,\\mathrm g=10\\,\\mathrm g.</span><p>That gives <span class=\"fl-inline\">10\\,\\mathrm{g/kg}</span>. A later phase change can move this water between vapor and droplets while preserving the total if none leaves.</p>",
  "other": {
   "B": "<p>A simple average of the two concentrations would assume equal masses. The updraft supplies three quarters of the final mass.</p>",
   "C": "<p>This includes the water from the original updraft alone. The entrained air contributes another gram per kilogram of mixture.</p>",
   "D": "<p>This gives the environmental air three quarters of the weight and the updraft only one quarter.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 23,
  "why": "<p>A mature storm can keep rising warm, buoyant air in one part of the cell while precipitation drag and evaporation promote sinking air elsewhere. A vertical velocity map can therefore contain both signs at the same time.</p>",
  "other": {
   "A": "<p>Falling precipitation can drag some air downward while rising air continues to feed the cloud elsewhere.</p>",
   "B": "<p>Rain-driven descent can be localized. Warm, buoyant inflow may still rise beside it.</p>",
   "D": "<p>A steady mean height constrains an average. Opposite local vertical motions can coexist and partly cancel.</p>"
  }
 },
 "MCQ-36": {
  "answer": "C",
  "page": 24,
  "why": "<p>Compare velocity, humidity and precipitation in distinct parts of the cell over time. A rising inflow and a separate rain-cooled descending region can coexist. Following only one parcel would leave the cell-wide circulation unresolved.</p>",
  "other": {
   "A": "<p>A daily maximum loses the spatial and temporal information needed to test simultaneity.</p>",
   "B": "<p>The same accumulated rain can accompany either circulation. It does not give vertical velocities at distinct positions.</p>",
   "D": "<p>A parcel can reveal its own changes of direction. It cannot show what a neighboring region was doing at the same instant.</p>"
  }
 },
 "MCQ-37": {
  "answer": "D",
  "page": 24,
  "why": "<p>In a common mature storm the main negative region lies below a positive one. A smaller lower positive pocket can coexist with both. The distribution has a large dipole moment even if the total charge is small.</p>",
  "other": {
   "A": "<p>This reverses the stated main polarity. Such an inverted profile requires a different sign assignment.</p>",
   "B": "<p>Two like-signed layers do not form the model's main dipole. It requires separated opposite charges.</p>",
   "C": "<p>A small net charge can coexist with a large dipole moment if opposite charges are separated in height. Local neutrality everywhere would remove that separation.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 25,
  "why": "<p>The divergence is approximately <span class=\"fl-inline\">dE_z/dz</span> when the two horizontal derivatives can be neglected. Gauss's law gives</p><span class=\"fl-display\">\\rho\\simeq\\epsilon_0\\frac{dE_z}{dz}.</span><p>The negative lower slope therefore indicates negative charge there. The positive upper slope indicates positive charge aloft. A field profile tests the signs and locations together.</p>",
  "other": {
   "A": "<p>The upper layer has a positive field gradient. Its charge density follows that gradient even when the field itself points downward.</p>",
   "B": "<p>This uses the negative sign from the potential-gradient relation. The divergence of the electric field carries a positive coefficient in Gauss's law.</p>",
   "D": "<p>A potential reference is unnecessary for a field derivative. Under the stated approximation the vertical slope determines the divergence.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 25,
  "why": "<p>Suppose a stroke removes <span class=\"fl-inline\">20\\,\\mathrm C</span> and the charge is replenished in <span class=\"fl-inline\">10\\,\\mathrm s</span>. The mean replacement current is <span class=\"fl-inline\">2\\,\\mathrm A</span>. This concerns the comparatively slow storm generator, distinct from the large brief discharge current.</p>",
  "other": {
   "A": "<p>Dividing time by charge gives seconds per coulomb. Current requires coulombs per second.</p>",
   "B": "<p>Multiplying charge by time gives coulomb seconds. The average rate requires division by the elapsed time.</p>",
   "D": "<p>A <span class=\"fl-inline\">20\\,\\mathrm C</span> transfer in a millisecond would average this current. The given interval is the much slower recharge.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 26,
  "why": "<p>Count the separation current as inward and leakage as outward. Then <span class=\"fl-inline\">\\Delta Q/\\Delta t=I_{\\rm sep}-I_{\\rm leak}</span>. Rearranging gives</p><span class=\"fl-display\">I_{\\rm sep}=\\frac{20\\,\\mathrm C}{10\\,\\mathrm s}+0.50\\,\\mathrm A</span><span class=\"fl-display\">=2.5\\,\\mathrm A.</span><p>The source supplies <span class=\"fl-inline\">25\\,\\mathrm C</span>, of which <span class=\"fl-inline\">5\\,\\mathrm C</span> leaks away.</p>",
  "other": {
   "A": "<p>Subtracting leakage from the observed gain treats losses as helping restore charge. The source must compensate for them.</p>",
   "B": "<p>This is the measured net rate of increase, after leakage has removed some of the supplied charge.</p>",
   "D": "<p>Leakage removes <span class=\"fl-inline\">5.0\\,\\mathrm C</span> over the interval. This amount is a charge and must be added to the net gain before dividing by time.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 26,
  "why": "<p>The field displaces positive and negative charge slightly in opposite directions inside a droplet. It produces two poles while leaving the droplet neutral overall. Capturing an outside ion can then change its net charge.</p>",
  "other": {
   "A": "<p>An external field can rearrange charge already in the droplet. Changing its total requires charge to cross the boundary.</p>",
   "C": "<p>Positive and negative charge can separate internally even when their sum vanishes.</p>",
   "D": "<p>A remaining interior field would keep driving the mobile charges. At electrostatic equilibrium the conducting interior has zero field.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 27,
  "why": "<p>In a proposed capture model, opposite poles attract opposite signs of ion. Relative airflow brings more ions past one face than the other. Unequal capture rates can therefore leave a net charge even though polarization alone cannot.</p>",
  "other": {
   "A": "<p>Equal numbers of singly charged ions of each sign add zero net charge, even if they land at different poles.</p>",
   "C": "<p>Stronger polarization alone rearranges equal positive and negative amounts within the boundary.</p>",
   "D": "<p>Changing the dipole orientation changes its spatial distribution while preserving the total charge.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 28,
  "why": "<p>A mechanism can put the correct sign at the top and still move too little charge per second. It must operate at the observed altitude with the water or ice particles actually present and replenish the charge on time.</p>",
  "other": {
   "A": "<p>Different particles can move differently. Those differences can help separate charge in the first place.</p>",
   "B": "<p>Rapid discharge and gradual rebuilding have distinct timescales. The generator model needs to reproduce the rebuilding rate.</p>",
   "C": "<p>Oppositely charged particles can be redistributed to separate charge while conserving the total.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 28,
  "why": "<p>Test distinct predictions independently. For example, use a field profile to locate charge layers, sample particles at those heights, and compare the calculated separation current with the observed charge recovery following a discharge.</p>",
  "other": {
   "B": "<p>Both mechanisms predict that sign. Greater precision on a shared prediction provides little separation.</p>",
   "C": "<p>A nearly neutral cloud can support large separated charges. Its total says little about their distribution or the carriers.</p>",
   "D": "<p>Flash frequency by itself does not determine a separation current. Each flash may remove a different amount of charge.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 29,
  "why": "<p>In a typical negative cloud-to-ground flash, the intense field near the leader tip ionizes fresh air in short advances. This faint branching track brings a conducting channel close enough to the ground for attachment.</p>",
  "other": {
   "A": "<p>The bright return-stroke front begins near the lower end of the connected channel after attachment.</p>",
   "C": "<p>The active tip advances by electrical breakdown in successive regions of air. It can progress without one parcel traversing the channel.</p>",
   "D": "<p>The first stepped leader prepares a path before the first return stroke. Cooling follows the high-current event.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 29,
  "why": "<p>Use successive images to identify a faint advancing tip and then a bright pulse along the connected path. The first process ionizes new air. The second can carry a much larger current once the path reaches ground.</p>",
  "other": {
   "A": "<p>The return stroke requires the channel prepared during the initial leader stage. This ordering reverses those roles.</p>",
   "B": "<p>Light marks changes in the state of the channel. A moving luminous region need not follow the same individual carriers.</p>",
   "C": "<p>Channel conductivity changes during breakdown. A completed path can carry a much larger current than the developing leader.</p>"
  }
 },
 "MCQ-47": {
  "answer": "D",
  "page": 30,
  "why": "<p>Once a descending negative leader connects with an upward streamer, the lower channel discharges first. Successive regions higher up then brighten. This upward-moving disturbance accompanies the transfer of negative charge toward the ground.</p>",
  "other": {
   "A": "<p>The front marks successive regions responding to the connection near the ground. Its direction can differ from the motion of the charge.</p>",
   "B": "<p>The return stroke follows the connected lightning channel. The initial brightening occurs near its lower end.</p>",
   "C": "<p>The electrical disturbance propagates along the channel at finite speed. Successive heights respond at different times.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 30,
  "why": "<p>Label height positive upward. The upper onset is later, so both <span class=\"fl-inline\">\\Delta z</span> and <span class=\"fl-inline\">\\Delta t</span> are positive. The mean propagation speed is</p><span class=\"fl-display\">v_{\\rm front}=\\frac{600\\,\\mathrm m}{6.0\\times10^{-6}\\,\\mathrm s}</span><span class=\"fl-display\">=1.0\\times10^8\\,\\mathrm{m/s}.</span><p>This tracks the onset of luminosity along the channel. Individual carriers can move through only a small part of that length.</p>",
  "other": {
   "A": "<p>Timing the onset of light identifies the motion of the disturbance. It does not label the trajectory of an electron.</p>",
   "C": "<p>The higher point brightens second. With the propagation delays to the camera removed, the onset advances upward.</p>",
   "D": "<p>This uses <span class=\"fl-inline\">6</span> milliseconds for the delay. A microsecond is <span class=\"fl-inline\">10^{-6}</span> seconds.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 31,
  "why": "<p>A channel takes time to cool and lose its conductivity. A later supply of cloud charge may follow this easier route in a dart leader. A fresh attachment can then produce another return stroke along much of the old track.</p>",
  "other": {
   "A": "<p>A channel begins to cool and recombine after a stroke. Its conductivity can fall well below its peak yet remain high enough to favor a later leader.</p>",
   "B": "<p>Complete recovery would remove the conductivity advantage of that path over nearby air.</p>",
   "C": "<p>Repeated strokes can involve another downward leader before the next upward bright pulse. A simple reflection omits this stage.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 32,
  "why": "<p>Look for separate downward leader events followed by upward brightening in the same channel. A time-integrated image can show a single track even when the time record contains several distinct current peaks. Some flashes have just one stroke.</p>",
  "other": {
   "A": "<p>The exposure combines different times at the same location. Reuse of a channel can leave a single visible trace.</p>",
   "C": "<p>A leader and its following return stroke play different roles. Counting both as return strokes doubles the observed number.</p>",
   "D": "<p>The time record resolves the peaks and the associated front motions in sequence, even though the image integrates them.</p>"
  }
 },
 "FRQ-01": {
  "page": 32,
  "why": "<p><b>(a)</b> Compare the potentials of air at two nearby heights using calibrated collectors. In fair weather the upper reading is normally higher. Take <span class=\"fl-inline\">z</span> positive upward, along the outward normal to level ground.</p><p><b>(b)</b> The work per unit positive charge from the field is the decrease in potential. A thin pillbox straddling the conducting ground has flux only through its upper face because the interior field vanishes. Thus the vertical field and surface charge density satisfy</p><span class=\"fl-display\">E_z=-\\frac{dV}{dz},\\qquad \\sigma=\\epsilon_0 E_z(0^+).</span><p><b>(c)</b> A near-surface increase of <span class=\"fl-inline\">100\\,\\mathrm V</span> per meter gives <span class=\"fl-inline\">E_z=-100\\,\\mathrm{V/m}</span> and <span class=\"fl-inline\">\\sigma\\simeq-0.89\\,\\mathrm{nC/m^2}</span>. Twice the local slope doubles the magnitude of both quantities. The field points toward the negatively charged ground.</p><p><b>(d)</b> A surface reading alone cannot establish the entire atmospheric voltage. Compare successive equal height intervals. Smaller voltage increments aloft favor a decaying gradient over a uniform field. Nearby buildings and charged clouds would distort this comparison.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Two heights, measured potential difference and upward convention.</li><li><b>(b)</b> Negative gradient, conductor interior and Gauss’s law.</li><li><b>(c)</b> Field direction, surface charge sign and proportional change.</li><li><b>(d)</b> Local-field caveat, profile test and contrasting predictions.</li></ul><p><b>Check your reasoning.</b> A rising potential gives a downward field when height increases upward.</p><p><b>Alternative approach.</b> Start with a trial surface charge of <span class=\"fl-inline\">-0.89\\,\\mathrm{nC/m^2}</span>. The conducting boundary gives <span class=\"fl-inline\">E_z=\\sigma/\\epsilon_0\\simeq-101\\,\\mathrm{V/m}</span>. A positive test charge gains roughly <span class=\"fl-inline\">100\\,\\mathrm{J/C}</span> in potential energy per unit charge over the first meter, consistent with the readings.</p>"
 },
 "FRQ-02": {
  "page": 34,
  "why": "<p><b>(a)</b> A potential difference measured in empty air describes the field before a conductor is inserted. Compare it with the potential difference along a grounded conducting model of the same height.</p><p><b>(b)</b> Mobile charges rearrange until there is essentially no electric field along the surface. Any tangential field would keep driving charge. The conducting ground and model therefore share one potential in electrostatic equilibrium.</p><span class=\"fl-display\">V_{\\rm top}-V_{\\rm base}=-\\int_{\\rm base}^{\\rm top}\\mathbf E\\cdot d\\mathbf l\\simeq0.</span><p><b>(c)</b> In initially uniform air with a potential gradient of <span class=\"fl-inline\">100\\,\\mathrm{V/m}</span>, points <span class=\"fl-inline\">2\\,\\mathrm m</span> apart vertically would differ by <span class=\"fl-inline\">200\\,\\mathrm V</span>. Increasing the applied gradient increases the induced surface charge and the field around exposed parts. The potential difference along the conductor stays near zero.</p><p><b>(d)</b> In a controlled static field, compare the air potential profile with and without a grounded metal post. Distortion near its tip tests the redistribution explanation. Finite resistance, a poor ground connection and rapid changes of field limit this idealization.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Undisturbed air reading, conducting model and measured voltage comparison.</li><li><b>(b)</b> Mobile charges, vanishing tangential field and common potential.</li><li><b>(c)</b> Height estimate, induced charge response and near-zero conductor voltage.</li><li><b>(d)</b> Static assumption, controlled comparison and test of field distortion.</li></ul><p><b>Check your reasoning.</b> The original air field changes as soon as the grounded conductor is introduced.</p><p><b>Alternative approach.</b> Integrate around a loop from the base to the top along the conductor, then back through the surrounding air to the base. The electrostatic circulation vanishes. Both paths must give the same zero potential difference after the post is inserted, even though the field in the air can be appreciable along parts of the return path.</p>"
 },
 "FRQ-03": {
  "page": 35,
  "why": "<p><b>(a)</b> A grounded field mill measures the charge that flows to and from a sensing plate as a screen alternately covers and uncovers it. The instrument converts that measured charge into the undisturbed field using a calibration.</p><p><b>(b)</b> For an ideal flat plate flush with ground, Gauss’s law gives the exposed surface charge density <span class=\"fl-inline\">\\epsilon_0 E_n</span> for outward normal field <span class=\"fl-inline\">E_n</span>. With a grounded cover the field at the sensor is nearly zero. For area <span class=\"fl-inline\">A</span> the charge change on exposure is</p><span class=\"fl-display\">\\Delta Q=\\int I\\,dt\\simeq \\epsilon_0 A E_n.</span><p><b>(c)</b> Take positive current to mean positive charge entering the plate. A downward field gives negative transferred charge on exposure. Covering restores the original charge and sends an equal, opposite pulse. Doubling the area doubles each pulse integral. At a faster rate with full settling, the charge per pulse stays the same. At cycle frequency <span class=\"fl-inline\">f</span> the mean absolute current for two single-sign pulses per cycle is</p><span class=\"fl-display\">\\langle |I|\\rangle=2f|\\Delta Q|.</span><p>The signed mean over a complete cycle is still zero.</p><p><b>(d)</b> Fringing and nearby structures change the effective area. Calibrate in a known reversible field, then compare with the potential difference from water-dropper collectors at two heights. A signal that fails to reverse with the applied field suggests an instrumental offset.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Shielding cycle, transferred charge and calibration.</li><li><b>(b)</b> Surface charge relation, shielded reference and charge integral.</li><li><b>(c)</b> Area scaling, polarity and reversal on covering.</li><li><b>(d)</b> Geometry error, calibration test and independent potential comparison.</li></ul><p><b>Check your reasoning.</b> The instrument measures an induced charge before it can infer the undisturbed field.</p><p><b>Alternative approach.</b> Reverse a known calibration field of magnitude <span class=\"fl-inline\">E_0</span>. If the two exposure integrals are <span class=\"fl-inline\">Q_+</span> and <span class=\"fl-inline\">Q_-</span>, their half-sum measures a constant offset. Their difference divided by <span class=\"fl-inline\">2E_0</span> measures the sensitivity, ideally <span class=\"fl-inline\">\\epsilon_0 A</span>.</p>"
 },
 "FRQ-04": {
  "page": 36,
  "why": "<p><b>(a)</b> Measure field and conductivity at several heights in one fair-weather column. The field is directed downward but gets weaker aloft. The potential can keep rising because its slope remains positive.</p><p><b>(b)</b> With no accumulation or appreciable lateral current the downward current density <span class=\"fl-inline\">J</span> is constant. Local conductivity <span class=\"fl-inline\">\\kappa</span> then gives <span class=\"fl-inline\">E_z=-J/\\kappa</span>. For illustration let <span class=\"fl-inline\">\\kappa=\\kappa_0 e^{z/H}</span>, with scale height <span class=\"fl-inline\">H</span>. Integration gives</p><span class=\"fl-display\">V(z)-V(0)=\\frac{JH}{\\kappa_0}(1-e^{-z/H}).</span><p><b>(c)</b> A ground gradient of <span class=\"fl-inline\">100\\,\\mathrm{V/m}</span> and <span class=\"fl-inline\">H=3\\,\\mathrm{km}</span> give a limiting rise of <span class=\"fl-inline\">300\\,\\mathrm{kV}</span>. Most occurs within the first few scale heights. Doubling conductivity in a layer halves that layer’s voltage drop at the same current.</p><p><b>(d)</b> The real profile varies with weather and ion production. Compare the products <span class=\"fl-inline\">\\kappa |E_z|</span> along a sounding. A nearly constant product with decreasing field supports a conducting column. A uniform-field extrapolation would give equal voltage increments for equal climbs.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Field profile, conductivity profile and potential trend.</li><li><b>(b)</b> Current continuity, local conduction law and integrated potential.</li><li><b>(c)</b> Voltage scale, altitude dependence and conductivity response.</li><li><b>(d)</b> Variable profile, paired measurements and uniform-field prediction.</li></ul><p><b>Check your reasoning.</b> A weaker field aloft can still give a positive increase of potential with height.</p><p><b>Alternative approach.</b> Compare two climbs of height <span class=\"fl-inline\">H</span> starting at <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">H</span>. The first gives <span class=\"fl-inline\">300(1-e^{-1})\\simeq190\\,\\mathrm{kV}</span>. The next gives <span class=\"fl-inline\">e^{-1}</span> times as much, about <span class=\"fl-inline\">70\\,\\mathrm{kV}</span>. The ratio cancels any constant calibration factor in the voltage measurements.</p>"
 },
 "FRQ-05": {
  "page": 38,
  "why": "<p><b>(a)</b> Collect the small charge reaching a known area per unit time in fair weather. Continuing ion production makes the air weakly conducting even though the great majority of its molecules are neutral.</p><p><b>(b)</b> In a weak field each singly charged species drifts at speed <span class=\"fl-inline\">\\mu_\\pm |E|</span> with positive mobility <span class=\"fl-inline\">\\mu_\\pm</span>. Negatives move against the field. Their negative charge reverses the sign again in the current <span class=\"fl-inline\">nqv</span>, so the two contributions add.</p><span class=\"fl-display\">J_z=e(n_+\\mu_++n_-\\mu_-)E_z\\equiv\\kappa E_z.</span><p><b>(c)</b> Doubling the field at fixed densities and mobilities doubles the current and reversing it reverses the current. Conversely, at fixed imposed current a doubling of conductivity halves the required field. This helps explain the weak field aloft.</p><p><b>(d)</b> Winds can transport net charge independently of the field. In a controlled air sample measure steady current for equal positive and negative fields after transients decay. The part that reverses linearly with field supports drift conduction. A persistent offset calls for another mechanism.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Collected charge, area and time and source of ions.</li><li><b>(b)</b> Opposite drift signs, charge signs and summed conductivity.</li><li><b>(c)</b> Field dependence, reversal and fixed-current check.</li><li><b>(d)</b> Transport by wind, controlled field reversal and separation of offsets.</li></ul><p><b>Check your reasoning.</b> Negative charge moving opposite to the field contributes conventional current along the field.</p><p><b>Alternative approach.</b> Write <span class=\"fl-inline\">J_{\\pm}=J_{\\rm wind}\\pm\\kappa E_0</span> for matched runs with fields <span class=\"fl-inline\">\\pm E_0</span>. If the wind and ion population stay fixed, <span class=\"fl-inline\">(J_+-J_-)/(2E_0)</span> gives the conductivity and <span class=\"fl-inline\">(J_++J_-)/2</span> gives the field-independent current. A zero-field run can test the inferred offset.</p>"
 },
 "FRQ-06": {
  "page": 39,
  "why": "<p><b>(a)</b> An ion chamber carried aloft measures collected charge per unit time. Above an initial range the measured ionization increased with altitude. Radiation from radioactive ground alone should weaken with increasing distance and intervening air.</p><p><b>(b)</b> In a sealed chamber of volume <span class=\"fl-inline\">\\mathcal V</span>, let <span class=\"fl-inline\">s</span> be the number of ion pairs produced per unit volume per second. If essentially all pairs are collected without gas multiplication, each pair transfers one elementary charge through the external circuit.</p><span class=\"fl-display\">I=e s\\mathcal V,\\qquad |dV/dt|=I/C</span><p>The second form applies when the chamber drains a capacitor of capacitance <span class=\"fl-inline\">C</span>.</p><p><b>(c)</b> At fixed chamber volume twice the production rate gives twice the current. A rising signal high above ground supports an additional penetrating source from above. Secondary particles produced by cosmic radiation can replenish ions as they are lost.</p><p><b>(d)</b> Pressure, temperature and insulation leakage could mimic a change. Compare repeated ascents and descents with a sealed calibrated chamber and a matched leakage monitor. An increase confined to the radiation-sensitive signal argues against leakage.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Balloon observation, collection current and prediction from ground radiation.</li><li><b>(b)</b> Production per volume, charge per pair and current or discharge relation.</li><li><b>(c)</b> Rate scaling, observed high-altitude increase and penetrating source.</li><li><b>(d)</b> Spurious leakage, calibrated control and discriminating outcome.</li></ul><p><b>Check your reasoning.</b> The eventual rise with height is more revealing than one elevated reading.</p><p><b>Alternative approach.</b> Count the pairs produced in a time <span class=\"fl-inline\">T</span>. Each electrode collects <span class=\"fl-inline\">s\\mathcal V T</span> ions of one sign. The charge passing a single lead has magnitude <span class=\"fl-inline\">es\\mathcal V T</span>, so <span class=\"fl-inline\">C|\\Delta V|=es\\mathcal V T</span>. Counting both electrodes as separate currents would double the voltage slope.</p>"
 },
 "FRQ-07": {
  "page": 40,
  "why": "<p><b>(a)</b> Compare current through clean and aerosol-rich samples in the same weak field. A count of charged particles misses an important distinction. A large particle carrying a charge usually drifts much more slowly than a small ion.</p><p><b>(b)</b> Each population with number density <span class=\"fl-inline\">n</span>, charge magnitude <span class=\"fl-inline\">|q|</span> and mobility <span class=\"fl-inline\">\\mu</span> contributes <span class=\"fl-inline\">n|q|\\mu</span> to conductivity. Suppose a fraction <span class=\"fl-inline\">f</span> of equivalent single charges moves from small ions to larger particles.</p><span class=\"fl-display\">\\kappa=n|q|\\big[(1-f)\\mu_s+f\\mu_a\\big].</span><p><b>(c)</b> If <span class=\"fl-inline\">\\mu_a</span> is negligible relative to <span class=\"fl-inline\">\\mu_s</span>, transferring half the charges halves this contribution even at unchanged charge count. If this population dominates, maintaining the same current requires about twice the field.</p><p><b>(d)</b> Attachment can also change recombination, number density and charge per particle. Measure the mobility distribution and conductivity before and after filtering at controlled humidity and ion production. A change in average mobility at nearly fixed count distinguishes attachment from simple loss of carriers.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Controlled air samples, measured current and mobility distinction.</li><li><b>(b)</b> Carrier contribution, attachment fractions and summed conductivity.</li><li><b>(c)</b> Low-mobility limit, predicted reduction and field at fixed current.</li><li><b>(d)</b> Other ion losses, mobility measurement and contrast with a number change.</li></ul><p><b>Check your reasoning.</b> Counting charged particles alone cannot determine how quickly they carry charge across a plane.</p><p><b>Alternative approach.</b> Use the clean sample as a reference. For mobility ratio <span class=\"fl-inline\">r=\\mu_a/\\mu_s</span> the relative conductivity of the population is <span class=\"fl-inline\">1-f(1-r)</span>. At <span class=\"fl-inline\">f=1/2</span> and <span class=\"fl-inline\">r=0.1</span> this gives <span class=\"fl-inline\">0.55</span>, so maintaining the same current requires a field larger by a factor <span class=\"fl-inline\">1/0.55\\simeq1.82</span> if these are the only carriers.</p>"
 },
 "FRQ-08": {
  "page": 41,
  "why": "<p><b>(a)</b> Measure ion density, drift mobility and conductivity separately with height. Ion production can increase over part of the ascent, while the thinning air lets ions drift more readily between collisions.</p><p><b>(b)</b> In a simple drag model an ion of mass <span class=\"fl-inline\">m</span> gains directed velocity <span class=\"fl-inline\">qE\\tau/m</span> during an effective momentum relaxation time <span class=\"fl-inline\">\\tau</span>. Longer times between collisions raise the mobility. For one species</p><span class=\"fl-display\">\\mu=\\frac{|q|\\tau}{m},\\qquad \\kappa=n|q|\\mu.</span><p><b>(c)</b> At fixed ion density <span class=\"fl-inline\">n</span>, doubling <span class=\"fl-inline\">\\tau</span> doubles conductivity. If <span class=\"fl-inline\">n</span> also doubles, conductivity quadruples and a steady column current needs a quarter of the field. Changes in neutral gas density and in the number of ions enter differently.</p><p><b>(d)</b> Compare measured conductivity per carrier with pressure on the same ascent. A rise in this ratio rules out an explanation based on ion numbers alone if the species are unchanged. Changing composition, ionization sources and magnetic effects limit the scalar model at high altitude.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Density, mobility and altitude trend.</li><li><b>(b)</b> Collision time, drift speed and conductivity relation.</li><li><b>(c)</b> Fixed-count test, combined scaling and inverse field response.</li><li><b>(d)</b> Species assumption, pressure comparison and high-altitude limitation.</li></ul><p><b>Check your reasoning.</b> Neutral gas density affects collisions while charged-particle density enters the current directly.</p><p><b>Alternative approach.</b> Balance the mean electric force against linear drag. Setting <span class=\"fl-inline\">qE-mv_d/\\tau=0</span> gives <span class=\"fl-inline\">v_d=qE\\tau/m</span>. The product <span class=\"fl-inline\">nqv_d</span> has the sign of <span class=\"fl-inline\">E</span> for either carrier sign because the conductivity contains <span class=\"fl-inline\">q^2</span>.</p>"
 },
 "FRQ-09": {
  "page": 43,
  "why": "<p><b>(a)</b> Measure the downward fair-weather current per unit area and estimate the area it represents. A tiny local signal can correspond to a large total because the return current is distributed across much of Earth.</p><p><b>(b)</b> Add currents through parallel surface patches. With <span class=\"fl-inline\">J_n</span> positive toward Earth and upper-atmosphere potential <span class=\"fl-inline\">V</span> above ground, a charge <span class=\"fl-inline\">q</span> releases energy <span class=\"fl-inline\">qV</span> on the way down.</p><span class=\"fl-display\">I=\\int_{\\rm fair} J_n\\,dA,\\qquad P=VI.</span><p><b>(c)</b> For an illustrative mean of <span class=\"fl-inline\">2\\,\\mathrm{pA/m^2}</span> over <span class=\"fl-inline\">4\\times10^{14}\\,\\mathrm{m^2}</span>, the total is <span class=\"fl-inline\">800\\,\\mathrm A</span>. At <span class=\"fl-inline\">300\\,\\mathrm{kV}</span> the power is <span class=\"fl-inline\">240\\,\\mathrm{MW}</span>. Doubling the conducting area at unchanged voltage and mean density doubles both current and power.</p><p><b>(d)</b> This power is distributed throughout resistive air columns. A single collector intercepts only a small current. Compare area-weighted samples over ocean and land, excluding generator regions, with independently estimated storm currents. Persistent imbalance would change the global charge.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Local current density, represented area and direction.</li><li><b>(b)</b> Area integral, voltage per charge and total power.</li><li><b>(c)</b> Current estimate, power estimate and area dependence.</li><li><b>(d)</b> Regional variation, separate storm contribution and independent balance test.</li></ul><p><b>Check your reasoning.</b> A large total dissipated power is spread over an enormous conducting area.</p><p><b>Alternative approach.</b> Calculate power per unit ground area first. Each square meter of the idealized column dissipates <span class=\"fl-inline\">(2\\times10^{-12})(3\\times10^5)=6\\times10^{-7}\\,\\mathrm W</span>. Multiplying by the fair-weather area recovers <span class=\"fl-inline\">2.4\\times10^8\\,\\mathrm W</span>. Even that tiny per-area power is spread over the whole column.</p>"
 },
 "FRQ-10": {
  "page": 44,
  "why": "<p><b>(a)</b> The high conducting atmosphere and Earth act approximately as two common electrodes. Fair-weather current flows down between them, while electrified storms maintain the upper electrode at higher potential. Measure vertical current density and the potential difference to follow the loop.</p><p><b>(b)</b> Represent the columns by parallel conductances with total <span class=\"fl-inline\">G</span>. Storms supply an upward conventional current <span class=\"fl-inline\">I_s</span>, including the effect of transferring negative charge downward. Charge balance for effective capacitance <span class=\"fl-inline\">C</span> gives</p><span class=\"fl-display\">C\\frac{dV}{dt}=I_s-GV.</span><p><b>(c)</b> At steady state <span class=\"fl-inline\">V=I_s/G</span>. Doubling the generator current at fixed conductance doubles the eventual potential and return current. For a step to any constant input, subtract the new steady voltage. The difference then obeys a homogeneous decay law.</p><span class=\"fl-display\">V(t)-\\frac{I_s}{G}=\\left[V(0)-\\frac{I_s}{G}\\right]e^{-Gt/C}.</span><p>With the generators off, the potential falls to <span class=\"fl-inline\">1/e</span> of its initial value in time <span class=\"fl-inline\">C/G</span>.</p><p><b>(d)</b> Test for a shared source by comparing the universal-time variation at remote clean ocean sites with global storm activity. A purely local source should generally give different phases at different longitudes. Local resistance, precipitation currents and time delays complicate the comparison.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Conducting regions, storm source and fair-weather return.</li><li><b>(b)</b> Parallel paths, signed charge balance and storage term.</li><li><b>(c)</b> Steady state, response to stronger generation and decay without generation.</li><li><b>(d)</b> Shared-node test, global comparison and local complication.</li></ul><p><b>Check your reasoning.</b> The downward transport of negative charge corresponds to upward conventional current.</p><p><b>Alternative approach.</b> Multiply the charge balance by <span class=\"fl-inline\">V</span>. The input power <span class=\"fl-inline\">VI_s</span> splits into <span class=\"fl-inline\">GV^2</span> dissipated in the air and <span class=\"fl-inline\">d(CV^2/2)/dt</span> stored in the field. With the source off the energy must decay twice as fast in the exponent as the voltage.</p>"
 },
 "FRQ-11": {
  "page": 45,
  "why": "<p><b>(a)</b> Record the hour of maximum fair-weather potential gradient at clean stations separated in longitude. A common peak in universal time means the sites respond together even though their local solar times differ.</p><p><b>(b)</b> For station <span class=\"fl-inline\">i</span>, the column current is <span class=\"fl-inline\">I_i(t)=V(t)/R_i</span>. Divide by its daily mean, denoted by an overbar. For fixed resistances,</p><span class=\"fl-display\">\\frac{I_1(t)}{\\bar I_1}=\\frac{V(t)}{\\bar V}=\\frac{I_2(t)}{\\bar I_2}.</span><p>Interpreting a surface gradient as a current measurement also requires the local conductivity or evidence that it stays constant.</p><p><b>(c)</b> The station farther east reaches local noon earlier in universal time by <span class=\"fl-inline\">90^\\circ/(15^\\circ\\,\\mathrm{h^{-1}})=6\\,\\mathrm h</span>. A shared voltage predicts simultaneous current maxima if the column responses are fast.</p><p><b>(d)</b> Aerosols and weather can alter local resistance. Compare simultaneous measurements over quiet oceans, correct for conductivity, and check whether daily peaks align with the worldwide cycle of storm activity. Persistent alignment by local time alone would favor a local solar mechanism.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Timing observable, longitude difference and common peak.</li><li><b>(b)</b> Column resistance, common voltage and fractional variation.</li><li><b>(c)</b> Rotation rate, predicted local-time lag and shared-potential prediction.</li><li><b>(d)</b> Local conductivity, synchronized sampling and independent storm record.</li></ul><p><b>Check your reasoning.</b> Simultaneous universal time corresponds to different local times at different longitudes.</p><p><b>Alternative approach.</b> Form <span class=\"fl-inline\">I_1(t)/I_2(t)</span> wherever the second current is nonzero. The common-voltage model predicts the constant <span class=\"fl-inline\">R_2/R_1</span>. A daily oscillation in this ratio would prompt a check for local resistance changes or a phase shift.</p>"
 },
 "FRQ-12": {
  "page": 47,
  "why": "<p><b>(a)</b> Measure the temperature decrease with height, <span class=\"fl-inline\">\\Gamma=-dT_{\\rm env}/dz</span>, in unsaturated air. Stability concerns the acceleration of a parcel after a slight displacement. Its own temperature changes as it rises into lower pressure.</p><p><b>(b)</b> In a dry adiabatic displacement <span class=\"fl-inline\">c_p\\,dT=dp/\\rho</span>. Initially the parcel density equals that of the environment. For a small displacement use the hydrostatic gradient <span class=\"fl-inline\">dp\\simeq-\\rho g\\,dz</span> to obtain <span class=\"fl-inline\">\\Gamma_d=g/c_p</span>. Subtract the environmental temperature change from that of the parcel to get the signed difference.</p><span class=\"fl-display\">T_p-T_{\\rm env}\\simeq(\\Gamma-\\Gamma_d)\\Delta z.</span><p><b>(c)</b> If <span class=\"fl-inline\">\\Gamma=6\\,\\mathrm{K/km}</span> and <span class=\"fl-inline\">\\Gamma_d\\simeq9.8\\,\\mathrm{K/km}</span>, a <span class=\"fl-inline\">100\\,\\mathrm m</span> lift leaves the parcel <span class=\"fl-inline\">0.38\\,\\mathrm K</span> colder. At equal pressure it is denser and sinks back. Increasing <span class=\"fl-inline\">\\Gamma</span> above <span class=\"fl-inline\">\\Gamma_d</span> reverses the buoyancy.</p><p><b>(d)</b> Compare temperatures along a weak dry updraft with nearby environmental soundings. A restoring acceleration despite temperature falling with height rejects the idea that any such profile is unstable. Condensation or entrainment invalidates the dry isolated-parcel calculation.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Temperature profile, unsaturated parcel and displacement.</li><li><b>(b)</b> Adiabatic relation, pressure balance and parcel cooling rate.</li><li><b>(c)</b> Temperature difference, density comparison and restoring or amplifying force.</li><li><b>(d)</b> Dry limit, paired temperature records and competing prediction.</li></ul><p><b>Check your reasoning.</b> Compare the lifted parcel and its surroundings at the same final height and pressure.</p><p><b>Alternative approach.</b> At fixed pressure the density of a dry ideal gas varies as <span class=\"fl-inline\">1/T</span>. After the lift the upward acceleration is approximately <span class=\"fl-inline\">g(T_p-T_{\\rm env})/T_{\\rm env}</span>. At <span class=\"fl-inline\">T_{\\rm env}=280\\,\\mathrm K</span> it is about <span class=\"fl-inline\">-0.013\\,\\mathrm{m/s^2}</span>, so the displacement is restoring.</p>"
 },
 "FRQ-13": {
  "page": 48,
  "why": "<p><b>(a)</b> Compare the temperature of saturated rising air with nearby air at the same height and pressure. Condensation releases latent heat as the parcel expands, so it can stay warmer and more buoyant than a dry parcel would.</p><p><b>(b)</b> Write <span class=\"fl-inline\">dq_v&lt;0</span> for the decrease of water vapor mass per unit mass of air and <span class=\"fl-inline\">L</span> for latent heat per unit mass. Ignoring retained water loading, a small rise has the approximate energy balance</p><span class=\"fl-display\">c_p\\,dT\\simeq-g\\,dz-L\\,dq_v.</span><p>The last term is positive. It offsets some of the expansion cooling.</p><p><b>(c)</b> More condensation per meter reduces the cooling rate. For example, a parcel cooling by <span class=\"fl-inline\">5\\,\\mathrm{K/km}</span> in an environment cooling by <span class=\"fl-inline\">7\\,\\mathrm{K/km}</span> gains a <span class=\"fl-inline\">2\\,\\mathrm K</span> temperature advantage per kilometer from a common starting point. The same environment can be stable for a dry parcel.</p><p><b>(d)</b> Use temperature and humidity profiles to test whether cooling slows near the condensation level. A dry model predicts no such change. Mixing, precipitation loading and the variation of the moist cooling rate with temperature and pressure limit the estimate.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Saturated ascent, relative temperature and buoyancy.</li><li><b>(b)</b> Expansion cooling, sign of vapor change and latent heating.</li><li><b>(c)</b> Effect of more condensation, example lapse rates and buoyancy prediction.</li><li><b>(d)</b> Mixing limitation, humidity evidence and comparison across condensation level.</li></ul><p><b>Check your reasoning.</b> Latent heat offsets part of the cooling. The rising parcel can still cool overall.</p><p><b>Alternative approach.</b> Compare two otherwise identical ascents. A dry parcel cooling at <span class=\"fl-inline\">9.8\\,\\mathrm{K/km}</span> would end <span class=\"fl-inline\">2.8\\,\\mathrm K</span> colder than this environment after one kilometer. The saturated parcel ends <span class=\"fl-inline\">2\\,\\mathrm K</span> warmer. Condensation has therefore offset <span class=\"fl-inline\">4.8\\,\\mathrm K</span> of cooling in this comparison.</p>"
 },
 "FRQ-14": {
  "page": 49,
  "why": "<p><b>(a)</b> Compare the observed temperature and water content of an updraft with the values predicted by lifting unmixed air from cloud base. Cooler, drier air entering through the sides can reduce both the temperature excess and buoyancy.</p><p><b>(b)</b> At one pressure let a mass fraction <span class=\"fl-inline\">f</span> of the mixture come from the environment. With similar heat capacities and before any evaporation, conservation of heat and water mass gives</p><span class=\"fl-display\">\\begin{aligned}T_m-T_e&amp;=(1-f)(T_p-T_e),\\\\q_m&amp;=(1-f)q_p+f q_e.\\end{aligned}</span><p>Here <span class=\"fl-inline\">p,e,m</span> denote parcel, environment and mixture, and <span class=\"fl-inline\">q</span> is water mass fraction. Evaporation into unsaturated air consumes heat and cools the mixture further.</p><p><b>(c)</b> A parcel initially <span class=\"fl-inline\">4\\,\\mathrm K</span> warmer than its surroundings retains only <span class=\"fl-inline\">3\\,\\mathrm K</span> of excess at <span class=\"fl-inline\">f=1/4</span> before evaporation. More entrainment reduces the temperature excess and generally weakens the updraft.</p><p><b>(d)</b> Compare core and edge samples at the same height using a tracer whose concentration differs inside and outside the cloud. If cooler samples also contain more environmental tracer, mixing is implicated. A single fraction cannot describe the full intermittent flow.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Cloud excess temperature, humidity and environmental source.</li><li><b>(b)</b> Mass fraction, heat balance and water balance.</li><li><b>(c)</b> Dilution factor, example change and buoyancy effect.</li><li><b>(d)</b> Intermittent mixing, tracer test and alternative explanation.</li></ul><p><b>Check your reasoning.</b> Additional cooling by evaporation follows mixing and can change the simple temperature average.</p><p><b>Alternative approach.</b> Let a conserved tracer have concentrations <span class=\"fl-inline\">c_p</span> and <span class=\"fl-inline\">c_e</span> in the original parcel and environment, with <span class=\"fl-inline\">c_e\\ne c_p</span>. The observed concentration <span class=\"fl-inline\">c_m</span> gives <span class=\"fl-inline\">f=(c_m-c_p)/(c_e-c_p)</span>. Compare this with the independent temperature estimate <span class=\"fl-inline\">1-3/4=1/4</span>. A discrepancy could reveal evaporative cooling.</p>"
 },
 "FRQ-15": {
  "page": 50,
  "why": "<p><b>(a)</b> Follow the vertical velocity, precipitation and ice distribution through successive radar observations of a single cell. Strong ascent first carries vapor and droplets upward. Cooling and condensation feed buoyancy, and ice grows in the colder upper regions.</p><p><b>(b)</b> With upward air speed <span class=\"fl-inline\">w</span> and particle fall speed <span class=\"fl-inline\">v_t</span> relative to the air, the particle’s vertical speed is <span class=\"fl-inline\">w-v_t</span>. As particles grow, some descend. Their drag and evaporative cooling help start a downdraft beside the updraft. Large separated charges can build during this mature stage.</p><p><b>(c)</b> Increasing <span class=\"fl-inline\">w</span> from <span class=\"fl-inline\">5</span> to <span class=\"fl-inline\">9\\,\\mathrm{m/s}</span> reverses a particle with <span class=\"fl-inline\">v_t=7\\,\\mathrm{m/s}</span> from descending at <span class=\"fl-inline\">2\\,\\mathrm{m/s}</span> to rising at that speed. When cold outflow cuts off warm inflow, ascent weakens, precipitation falls out and high ice can remain as an anvil.</p><p><b>(d)</b> Doppler radar measures a component of particle velocity. For a vertical beam with upward velocity positive, add the estimated fall speed to recover the air speed. Compare the inferred air motion in adjacent regions with surface outflow. Simultaneous rising and sinking air contradicts motion of the entire cloud as one parcel. Adjacent cells can renew the inflow and prolong the apparent lifetime.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Time sequence, vertical velocity and ice and precipitation.</li><li><b>(b)</b> Relative fall speed, particle transport and downdraft mechanism.</li><li><b>(c)</b> Updraft change, signed speed check and loss of warm inflow.</li><li><b>(d)</b> Cell isolation, radar or outflow evidence and competing motion model.</li></ul><p><b>Check your reasoning.</b> Rising and falling flows can coexist in different parts of the same cell.</p><p><b>Alternative approach.</b> Check the displacements in ten seconds of steady motion. Relative to the air the particle falls <span class=\"fl-inline\">70\\,\\mathrm m</span>. The air rises <span class=\"fl-inline\">50\\,\\mathrm m</span> or <span class=\"fl-inline\">90\\,\\mathrm m</span>, giving ground displacements of <span class=\"fl-inline\">-20\\,\\mathrm m</span> and <span class=\"fl-inline\">+20\\,\\mathrm m</span>.</p>"
 },
 "FRQ-16": {
  "page": 52,
  "why": "<p><b>(a)</b> Field soundings commonly indicate a main upper positive region above a lower negative one, sometimes with a smaller positive pocket below. A distant sensor records a sudden field change during a discharge followed by a slower recovery.</p><p><b>(b)</b> For approximately fixed geometry the field change tracks the change of charge moment. If a discharge removes charge <span class=\"fl-inline\">\\Delta Q</span> from layers separated by <span class=\"fl-inline\">h</span>, the dipole moment changes in magnitude by roughly <span class=\"fl-inline\">h\\Delta Q</span>. Restoring that charge over <span class=\"fl-inline\">\\Delta t</span> requires a mean net current</p><span class=\"fl-display\">I_{\\rm net}\\simeq\\frac{\\Delta Q}{\\Delta t}.</span><p><b>(c)</b> Replacing <span class=\"fl-inline\">20\\,\\mathrm C</span> in <span class=\"fl-inline\">5\\,\\mathrm s</span> requires <span class=\"fl-inline\">4\\,\\mathrm A</span>. Twice the charge in the same time requires twice the current. In an exponential recovery, one time constant restores only <span class=\"fl-inline\">1-e^{-1}\\simeq63\\%</span> of the original deficit.</p><p><b>(d)</b> Write <span class=\"fl-inline\">p=Qh</span> for the magnitude of the dipole moment in the layer model. If the geometry changes,</p><span class=\"fl-display\">\\frac{dp}{dt}=h\\frac{dQ}{dt}+Q\\frac{dh}{dt}.</span><p>Use field measurements at several distances with soundings of the layer heights to isolate the second term. Compare recovery times with actual intervals between strokes. Thresholds and available paths can vary even at the same charging rate.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Main layer signs, possible lower pocket and field recovery.</li><li><b>(b)</b> Charge moment, geometric assumption and current estimate.</li><li><b>(c)</b> Numerical scale, rate dependence and meaning of a time constant.</li><li><b>(d)</b> Changing heights, independent profiles and comparison with stroke intervals.</li></ul><p><b>Check your reasoning.</b> A relaxation time describes recovery. It cannot set the exact time of the next discharge.</p><p>To test whether recovery controls triggering, compare strokes with similar weather and layer geometry. A wide range of stroke intervals at the same measured recovery time would rule out a fixed triggering delay.</p><p><b>Alternative approach.</b> For a <span class=\"fl-inline\">20\\,\\mathrm C</span> initial deficit and a five-second exponential time constant, <span class=\"fl-inline\">20/e\\simeq7.36\\,\\mathrm C</span> remains after five seconds. The mean net current over that interval is only <span class=\"fl-inline\">2.53\\,\\mathrm A</span>. The <span class=\"fl-inline\">4\\,\\mathrm A</span> estimate assumes the full <span class=\"fl-inline\">20\\,\\mathrm C</span> has actually returned.</p>"
 },
 "FRQ-17": {
  "page": 53,
  "why": "<p><b>(a)</b> Compare the charge acquired by initially neutral drops crossing a known ion population with and without an applied field. Polarization first displaces charge inside each drop. Net charging requires unequal capture of the two signs.</p><p><b>(b)</b> In a downward field the bottom of a conducting drop becomes positive and the top negative. The lower face attracts negative ions. If the drop falls through the air, that face encounters fresh air first. With capture rates <span class=\"fl-inline\">R_+</span> and <span class=\"fl-inline\">R_-</span> for singly charged ions,</p><span class=\"fl-display\">\\frac{dQ}{dt}=e(R_+-R_-).</span><p><b>(c)</b> Increasing the excess negative capture rate makes the drop more negative per second. Negative charge can descend with the particles while positive charge is carried up. With no capture imbalance, even a strongly polarized drop gains no net charge.</p><p><b>(d)</b> Reverse the field at fixed airflow, ion supply and drop size. A reversal of acquired charge supports a field-dependent mechanism. Compare with ice collisions at zero applied field and different temperatures. Polarization alone does not establish which process supplies the measured storm current.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Initial condition, external field and acquired charge.</li><li><b>(b)</b> Induced signs, airflow direction and signed capture balance.</li><li><b>(c)</b> Net capture change, charge separation and balanced limit.</li><li><b>(d)</b> Reversal test, collision alternative and current sufficiency.</li></ul><p><b>Check your reasoning.</b> Induced poles alone leave a neutral drop with zero total charge.</p><p><b>Alternative approach.</b> Count arrivals over a fixed exposure. If 130 negative ions and 100 positive ions stick to a neutral drop, its final charge is <span class=\"fl-inline\">-30e</span>. The air has gained <span class=\"fl-inline\">+30e</span> relative to its original state. A polarized drop with no captures would leave that balance unchanged.</p>"
 },
 "FRQ-18": {
  "page": 54,
  "why": "<p><b>(a)</b> A testable model must predict charge per particle, the signs at different heights and the rate at which charge separates. Measurements of particle size, phase, concentration and vertical motion let us test each part of that prediction.</p><p><b>(b)</b> For particle class <span class=\"fl-inline\">i</span>, multiply number density <span class=\"fl-inline\">n_i</span> by mean charge <span class=\"fl-inline\">q_i</span> and signed vertical velocity <span class=\"fl-inline\">w_i</span> for a narrow uniform population. Sum the charge fluxes and enforce continuity for the total charge density <span class=\"fl-inline\">\\rho</span>.</p><span class=\"fl-display\">J_z=\\sum_i n_iq_iw_i,\\qquad \\partial_t\\rho=-\\nabla\\cdot\\mathbf J.</span><p>Collisions transferring charge between two classes must add equal and opposite amounts to their charge budgets.</p><p><b>(c)</b> Doubling the number of effective collisions per second at fixed transfer per collision doubles the gross separation rate. Check that the resulting current through the measured area can replenish the charge lost per flash and that enough carriers are available.</p><p><b>(d)</b> Measure transfer per collision in the laboratory at several temperatures. Combine it with independent particle and velocity profiles, then compare predicted signs and recharge rates with field observations. Correct signs but insufficient current would rule out that mechanism acting alone. Turbulent correlations can also invalidate a product of means.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Measurable particle properties, charge pattern and predicted rate.</li><li><b>(b)</b> Signed flux, continuity and transfer between populations.</li><li><b>(c)</b> Collision scaling, current requirement and available charge.</li><li><b>(d)</b> Laboratory inputs, independent cloud data and possible falsification.</li></ul><p><b>Check your reasoning.</b> A mechanism that produces the observed sign can still transport charge too slowly.</p><p><b>Alternative approach.</b> For two equally numerous groups with charges <span class=\"fl-inline\">\\pm q</span> moving at velocities <span class=\"fl-inline\">\\pm w</span> respectively, the mean charge and mean velocity both vanish. Yet each contributes positive charge flux. For total density <span class=\"fl-inline\">n</span> the result is <span class=\"fl-inline\">n\\langle qw\\rangle=nqw</span>, so multiplying the separate means would miss the entire current.</p>"
 },
 "FRQ-19": {
  "page": 56,
  "why": "<p><b>(a)</b> Fast images of a typical negative cloud-to-ground flash first show a faint branching tip advancing downward in steps. Near the ground an upward connecting discharge may meet it. The bright return stroke follows attachment.</p><p><b>(b)</b> Track the same branch through successive frames. If its path length grows by <span class=\"fl-inline\">\\ell</span> in an interval <span class=\"fl-inline\">\\Delta t</span> including the pause, the mean advance speed is <span class=\"fl-inline\">\\ell/\\Delta t</span>. A final bright trace alone gives no order of travel.</p><p><b>(c)</b> For illustrative steps of <span class=\"fl-inline\">40\\,\\mathrm m</span> every <span class=\"fl-inline\">40\\,\\mu\\mathrm s</span>, the average speed is <span class=\"fl-inline\">10^6\\,\\mathrm{m/s}</span>. Doubling the pause-dominated interval at fixed step length halves the mean speed. The moving tip is faster during each active advance.</p><p><b>(d)</b> Record short-exposure images synchronized with the current. Repeated pauses of the faint tip before the large pulse distinguish stepped growth from a single continuous luminous front. Two viewing angles help separate real pauses from motion along the line of sight. Different flash types need not follow this sequence.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Faint tip, downward steps and attachment sequence.</li><li><b>(b)</b> Measured length, elapsed time including pauses and average speed.</li><li><b>(c)</b> Example speed, interval scaling and active speed comparison.</li><li><b>(d)</b> Optical resolution, synchronized current and competing front model.</li></ul><p><b>Check your reasoning.</b> The time between steps includes a pause and exceeds the time spent advancing.</p><p><b>Alternative approach.</b> If the tip covers each <span class=\"fl-inline\">40\\,\\mathrm m</span> during just <span class=\"fl-inline\">4\\,\\mu\\mathrm s</span> of the stated interval, its active speed is <span class=\"fl-inline\">10^7\\,\\mathrm{m/s}</span>. Motion during one tenth of the time gives the observed mean of <span class=\"fl-inline\">10^6\\,\\mathrm{m/s}</span> even with zero advance during the pauses.</p>"
 },
 "FRQ-20": {
  "page": 57,
  "why": "<p><b>(a)</b> Compare the first brightening times at two heights along an attached channel. In a typical negative cloud-to-ground return stroke the lower segment brightens first. A high-current disturbance travels upward through the conducting path left by the leader.</p><p><b>(b)</b> A segment can discharge as soon as its neighbor below has changed potential. The front speed is the distance along the channel divided by the onset delay. Charge transport is instead obtained from the signed current.</p><span class=\"fl-display\">v_f=\\frac{\\Delta s}{\\Delta t},\\qquad \\Delta Q=\\int I(t)\\,dt.</span><p><b>(c)</b> Greater path length gives a proportionally greater delay at fixed front speed. Take positive current at ground to mean positive charge arriving there. A negative integral then records net negative charge arrival even as the region of intense emission advances upward. The heating power in a channel segment is <span class=\"fl-inline\">I^2R</span> for a fixed resistance. Rapid expansion of the heated air launches the pressure wave heard as thunder.</p><p><b>(d)</b> Compare synchronized optical records with the polarity of the measured ground current. Upward brightening with negative charge arriving at ground separates the wave direction from carrier motion. Branching, time-dependent resistance and channel curvature limit a uniform-wire model.</p>",
  "review": "<p>Give one point for each check, up to three points per part and 12 overall.</p><ul><li><b>(a)</b> Onset times, ground connection and upward luminous front.</li><li><b>(b)</b> Local discharge, path distance over delay and integrated current.</li><li><b>(c)</b> Delay scaling, direction of charge transfer and heating and thunder.</li><li><b>(d)</b> Optical timing, electrical polarity and channel limitation.</li></ul><p><b>Check your reasoning.</b> A front can move up the channel while negative charge is transferred down it.</p><p><b>Alternative approach.</b> Plot emission time against path length measured from the ground. A common timing offset changes only the intercept. A constant positive slope <span class=\"fl-inline\">1/v_f</span> indicates steady upward propagation. Integrate the separate ground-current trace to determine the sign and amount of charge delivered.</p>"
 }
});
