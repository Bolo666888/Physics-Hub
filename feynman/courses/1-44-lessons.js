Feynman.add('1-44', 'lessons', [
 {
  "id": "1",
  "title": "Heat engines; the first law",
  "page": 6,
  "groups": [
   {
    "body": "<p>Microscopic physics explains pressure as molecular momentum transfer and temperature as a measure related to energy distribution. Thermodynamics asks a different kind of question: what relationships among measurable properties must hold even if the molecular machinery is unknown or too complicated to calculate? A thermodynamic state of a simple substance can often be specified by variables such as pressure <i>p</i>, volume <i>V</i>, temperature <i>T</i>, particle number <i>N</i>, and internal energy <i>U</i>. An equation of state links some of these variables. The ideal-gas example is</p><span class=\"fl-display\">pV=NkT=nRT</span><p>Thermodynamics does not claim that microscopic structure is irrelevant. It says that conservation and reversibility impose macroscopic restrictions that every microscopic model must respect. If a proposed material law enabled a cyclic device to create net energy or to convert heat from one temperature entirely into work, the material law would be impossible regardless of its molecular story.</p><p>The lecture's rubber-band example makes this point vivid. Stretching a rubber band rapidly warms it; allowing a stretched band to contract rapidly cools it. Conversely, heating a stretched band can increase its tension and make it contract against a load. Polymer chains provide a qualitative explanation: stretching aligns and orders tangled chains, while thermal agitation favors more kinked configurations. But an exact macroscopic relationship between tension, temperature, heat, and work can be derived without tracking every collision. Thermodynamics turns paired effects into constraints.</p>",
    "heading": "What thermodynamics does",
    "major": true
   },
   {
    "body": "<p>A <b>system</b> is the part chosen for analysis. Everything else is the <b>surroundings</b>. A closed system exchanges energy but not matter across its boundary. An isolated system exchanges neither. A cyclic engine returns its working substance to the initial state after each cycle, even though the surroundings change.</p><p>A <b>thermal reservoir</b> is an ideal body large enough that it can absorb or release a finite amount of heat without appreciably changing temperature. Real oceans, furnaces, atmosphere, or phase-change baths can approximate reservoirs over limited exchanges. A reservoir is described by its temperature and the heat it gives or receives; its internal details are usually irrelevant.</p><p>The system boundary is a choice, not a painted physical wall. If the system is only the gas in a piston, work crosses the boundary through piston motion. If the system includes gas, piston, and lifted weight, that same transfer may appear as an internal redistribution. Correct bookkeeping depends on a clear boundary, but physical predictions do not depend on arbitrary relabeling.</p>",
    "heading": "Systems, surroundings, and reservoirs",
    "major": true
   },
   {
    "body": "<p>Internal energy <i>U</i> includes microscopic kinetic and interaction energies that belong to the chosen system. It excludes bulk kinetic or gravitational potential energy when those are tracked separately, although a broader definition can include them if used consistently. The first law is an energy balance:</p><span class=\"fl-display\">dU=\\delta  Q-\\delta  W</span><p>For a finite change,</p><span class=\"fl-display\">\\Delta U=Q-W</span><p>Heat is energy transfer caused by a temperature difference or by microscopic thermal contact. Work is organized energy transfer associated with generalized force and displacement: pressure-volume work, shaft work, electrical work, stretching work, and others. Heat is not a substance stored inside an object. A system stores internal energy; heat and work describe ways energy crosses a boundary.</p><p>Internal energy is a <b>state function</b>. If the system moves from state <i>A</i> to state <i>B</i>, <i>Δ U=U<sub>B</sub>-U<sub>A</sub></i> is independent of the route. Heat and work generally differ between routes, but their difference <i>Q-W</i> must be the same. Over a complete cycle,</p><span class=\"fl-display\">\\Delta U_{\\mathrm{cycle}}=0,\\quad  Q_{\\mathrm{net}}=W_{\\mathrm{net}}</span><p>This cyclic relation is why a heat engine can repeat: its working substance stores no accumulating energy after a full cycle, so net heat absorbed equals net work delivered.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-44T-07-23.webp\" alt=\"A cyclic engine takes heat, produces work, and rejects the remainder · cyclic engine · returns to start · hot reservoir · T hot · cold reservoir · T cold · Q hot · Q cold · work\"></button><figcaption>A cyclic engine absorbs heat, produces work, and rejects the remaining energy to a colder reservoir.</figcaption></figure>",
    "heading": "Internal energy and the first law",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A gas absorbs <i>650 J</i> of heat and expands while doing <i>240 J</i> of work. Find its internal-energy change. Then translate the result to the lecture's work-on convention.</p><p><b>Calculation.</b> With <i>Q&gt;0</i> into the gas and <i>W&gt;0</i> by the gas,</p><span class=\"fl-display\">\\Delta U=Q-W=650\\ \\mathrm J-240\\ \\mathrm J=410\\ \\mathrm J</span><p>The work done on the gas is <i>W<sub>on</sub>=-240 J</i>, so</p><span class=\"fl-display\">\\Delta U=Q+W_{\\mathrm{on}}=650\\ \\mathrm J-240\\ \\mathrm J=410\\ \\mathrm J</span><p><b>Interpretation.</b> Part of the incoming heat becomes external work and the remainder raises internal energy.</p><p><b>Reasonableness check.</b> The internal-energy increase is positive but smaller than the heat input, as expected for an expansion that delivers work.</p>",
    "heading": "Worked Example 1 - First-law sign discipline",
    "kind": "example"
   },
   {
    "body": "<p>For a quasistatic piston process, the gas pressure is defined closely enough to the external pressure that a sequence of equilibrium states can be drawn. An outward piston displacement <i>dx</i> changes volume by <i>dV=A dx</i>. The gas force <i>pA</i> does work</p><span class=\"fl-display\">\\delta  W=pA\\,dx=p\\,dV</span><p>Therefore,</p><span class=\"fl-display\">W_{A\\to B}=\\int_A^Bp\\,dV</span><p>On a <i>p</i>-versus-<i>V</i> graph, this work is the signed area under the path. Expansion has <i>dV&gt;0</i> and positive work by the gas. Compression has <i>dV&lt;0</i> and negative work by the gas. Around a clockwise loop the enclosed area is positive net work; reversing the loop changes the sign.</p><p>The integral requires the actual path. Knowing only initial and final volumes is insufficient unless pressure as a function of volume is specified. This is a direct visual example of work being path dependent.</p>",
    "heading": "Pressure-volume work",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A gas expands quasistatically from <i>2.00 L</i> to <i>5.00 L</i> at <i>200 kPa</i>, while absorbing <i>900 J</i>. Find work and <i>Δ U</i>.</p><p><b>Calculation.</b> The volume change is</p><span class=\"fl-display\">\\Delta V=3.00\\ \\mathrm L=3.00\\times10^{-3}\\ \\mathrm m^3</span><p>Thus</p><span class=\"fl-display\">W=p\\Delta V=(2.00\\times10^5\\ \\mathrm{Pa})(3.00\\times10^{-3}\\ \\mathrm m^3)=600\\ \\mathrm J</span><p>Then</p><span class=\"fl-display\">\\Delta U=Q-W=900\\ \\mathrm J-600\\ \\mathrm J=300\\ \\mathrm J</span><p><b>Interpretation.</b> Two thirds of the heat input leaves as boundary work.</p><p><b>Reasonableness check.</b> A pascal-cubic-meter is a joule, so the units close. Positive expansion work lowers the fraction retained internally.</p>",
    "heading": "Worked Example 2 - Constant-pressure expansion",
    "kind": "example"
   },
   {
    "body": "<p>Two paths connect the same pair of equilibrium states. The gas does <span class=\"fl-inline\">500\\,\\mathrm J</span> of work along path 1 and <span class=\"fl-inline\">200\\,\\mathrm J</span> along path 2. Must the heat transfers be equal?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>No. With work by the gas taken as positive, the first law is <span class=\"fl-inline\">\\Delta U=Q-W</span>. The endpoints fix <span class=\"fl-inline\">\\Delta U</span>, so subtracting the two energy balances gives</p><span class=\"fl-display\">Q_1-Q_2=W_1-W_2=300\\,\\mathrm J.</span><p>The net heat supplied along path 1 is <span class=\"fl-inline\">300\\,\\mathrm J</span> greater. Finding either heat transfer separately would require knowing the change in internal energy.</p>"
   },
   {
    "body": "<p>A heat engine operates cyclically between at least two effective temperatures. During one cycle it absorbs <i>Q<sub>H</sub>&gt;0</i> from a hot reservoir, delivers work <i>W&gt;0</i>, and rejects <i>Q<sub>C</sub>&gt;0</i> as a magnitude to a cold reservoir. The working substance returns to its initial state. The first law gives</p><span class=\"fl-display\">W=Q_H-Q_C</span><p>Its thermal efficiency is</p><span class=\"fl-display\">\\eta=\\frac W{Q_H}=1-\\frac{Q_C}{Q_H}</span><p>This equation alone does not forbid <i>Q<sub>C</sub>=0</i> and <i>η=1</i>. Energy conservation would allow complete conversion of heat into work. The reason no cyclic engine can do that while interacting with only one reservoir comes from the second law, not the first.</p><p>The working substance must be restored. Letting steam escape after one expansion can produce work, but it is not a closed cyclic engine unless the water and every relevant device are returned to their original condition. Phrases such as \"with no other net change\" prevent a one-shot depletion of stored energy from being mistaken for cyclic heat conversion.</p>",
    "heading": "Heat engines and cyclic ledgers",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> In each cycle an engine absorbs <i>1.50 kJ</i> and rejects <i>0.95 kJ</i>. It completes <i>20.0</i> cycles per second. Find work per cycle, efficiency, and power.</p><p><b>Calculation.</b> First-law work is</p><span class=\"fl-display\">W=Q_H-Q_C=1.50-0.95=0.55\\ \\mathrm{kJ}</span><p>Efficiency is</p><span class=\"fl-display\">\\eta=\\frac{0.55}{1.50}=0.3667=36.7\\%</span><p>Power is</p><span class=\"fl-display\">P=(550\\ \\mathrm{J/cycle})(20.0\\ \\mathrm{cycle/s})=1.10\\times10^4\\ \\mathrm W</span><p><b>Interpretation.</b> Every cycle rejects more energy than it converts to work, but the cycle can still deliver substantial power when repeated rapidly.</p><p><b>Reasonableness check.</b> The efficiency lies between zero and one, and <i>Q<sub>H</sub>=W+Q<sub>C</sub></i> is exactly satisfied.</p>",
    "heading": "Worked Example 3 - Engine energy ledger",
    "kind": "example"
   },
   {
    "body": "<p>Rubber demonstrates that a working substance need not be a gas. For an idealized stretched band, mechanical work can be written as tension times length change. A rapidly stretched band receives positive work and warms if there is little time for heat exchange. A rapidly contracting band does work and cools. When held under load and heated, the band may contract because thermal agitation favors kinked polymer configurations. A cycle that alternately heats, cools, stretches, and contracts can produce net work.</p><p>The molecular explanation is helpful but not necessary for the macroscopic restrictions. Any rubber engine must obey the same first-law ledger as a steam engine. Its performance is also limited by the temperatures at which it receives and rejects heat. The detailed chemistry determines practical losses and force-length behavior; the laws of thermodynamics determine what no chemistry can exceed.</p><p>The lecture makes the heat-engine idea concrete with a wheel whose spokes are rubber bands. Heating the bands on one side strengthens their pull, shifts the effective center of force, and turns the wheel; rotation then carries hot bands away to cool and cool bands toward the heater. The demonstration produces very little useful power compared with the heating power. Its importance is conceptual: even an unusual working substance can turn a cyclic exchange of heat into work, but the relevant question is the greatest fraction any substance could convert.</p>",
    "heading": "Rubber as a thermodynamic working substance",
    "major": true
   },
   {
    "body": "<p>An ordinary steam engine illustrates why the word <b>cycle</b> matters. Heat boils water, expanding steam pushes a piston, and a condenser returns the steam to liquid so it can be pumped back to the boiler. Simply exhausting the steam would consume a supply of water and would not restore the working substance. Carnot therefore asked a universal engineering question: would steam, alcohol, rubber, or some other substance yield the best possible engine between specified temperatures?</p><p>Historically, Carnot's reasoning about the performance limit came before the first law was fully established. Clapeyron later gave a more accessible treatment but used the now-discarded caloric assumption that heat itself is conserved. The historical error was in that simplifying assumption, not in Carnot's reversible-engine comparison. This chapter uses the modern energy law from the start, making the cyclic ledger <i>Q<sub>H</sub>=W+Q<sub>C</sub></i> explicit while preserving Carnot's substance-independent logic.</p><p>The lecture also points to information theory as another case in which an engineering problem exposed a fundamental physical structure. That analogy is not used in the derivations here, but it anticipates the deep connection between thermodynamic entropy and information developed beyond this chapter.</p>",
    "heading": "Historical route: cycles, condensers, and Carnot's question",
    "major": true
   }
  ]
 },
 {
  "id": "2",
  "title": "The second law",
  "page": 11,
  "groups": [
   {
    "body": "<p>The first law tells how much energy is conserved but not which processes occur spontaneously. Friction readily converts organized work into thermal energy. A hot object in contact with a cold object cools while the cold object warms. The exact reverse processes satisfy energy conservation, yet they do not occur without other changes.</p><p>One statement of the second law, the <b>Kelvin-Planck statement</b>, is:</p><p>No cyclic device can have as its only net effect the absorption of heat from a single reservoir and the production of an equal amount of work.</p><p>Another, the <b>Clausius statement</b>, is:</p><p>Heat does not, by itself, flow from a colder body to a hotter body.</p><p>\"By itself\" and \"only net effect\" are essential. A refrigerator moves heat from cold to hot, but it requires work and changes the surroundings. A gas can expand once and do work while drawing heat from one reservoir, but restoring the gas requires compensating work or another change. The statements prohibit a complete cycle whose external record violates the directionality.</p>",
    "heading": "Direction is information beyond conservation",
    "major": true
   },
   {
    "body": "<p>Suppose a one-reservoir engine were possible. It could take heat from a cold reservoir and turn all of it into work. Use that work to run an ordinary resistive heater attached to a hotter reservoir. The only net change would be heat transferred from cold to hot without work input, violating Clausius.</p><p>Conversely, suppose heat could flow from cold to hot with no work and no other change. Couple that impossible device to an ordinary engine that takes <i>Q<sub>H</sub></i> from the hot reservoir, produces work <i>W</i>, and rejects <i>Q<sub>C</sub></i> to the cold reservoir. Transfer exactly <i>Q<sub>C</sub></i> back from cold to hot at no cost. The cold reservoir has no net change; the combined device takes <i>Q<sub>H</sub>-Q<sub>C</sub>=W</i> from the hot reservoir and converts it entirely to work. That violates Kelvin-Planck. Each violation can build the other, so the statements express the same law.</p>",
    "heading": "Why the two statements are equivalent",
    "major": true
   },
   {
    "body": "<p>For a refrigerator, <i>Q<sub>C</sub></i> is extracted from a cold region, <i>W<sub>in</sub></i> is supplied, and <i>Q<sub>H</sub></i> is delivered to a hot region:</p><span class=\"fl-display\">Q_H=Q_C+W_{\\mathrm{in}}</span><p>Refrigerator performance is measured by</p><span class=\"fl-display\">\\mathrm{COP}_R=\\frac{Q_C}{W_{\\mathrm{in}}}</span><p>while a heat pump is valued for delivered heat:</p><span class=\"fl-display\">\\mathrm{COP}_{HP}=\\frac{Q_H}{W_{\\mathrm{in}}}=\\mathrm{COP}_R+1</span><p>A coefficient of performance can exceed one because it is not an efficiency. The device moves heat in addition to converting work. Calling a refrigerator \"more than 100 percent efficient\" confuses two different ratios.</p>",
    "heading": "Reservoirs, engines, refrigerators, and heat pumps",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A refrigerator removes <i>600 J</i> from its interior while consuming <i>200 J</i> of electrical work per cycle. Find the heat delivered to the room and both coefficients of performance.</p><p><b>Calculation.</b> Energy conservation gives</p><span class=\"fl-display\">Q_H=Q_C+W_{\\mathrm{in}}=600+200=800\\ \\mathrm J</span><span class=\"fl-display\">\\mathrm{COP}_R=\\frac{600}{200}=3.00,\\quad \\mathrm{COP}_{HP}=\\frac{800}{200}=4.00</span><p><b>Interpretation.</b> The room receives the extracted heat plus the electrical work. Leaving the refrigerator door open cannot cool the room overall; its motor adds net heat.</p><p><b>Reasonableness check.</b> <i>COP<sub>HP</sub>-COP<sub>R</sub>=1</i>, as the first-law identity requires.</p>",
    "heading": "Worked Example 4 - Refrigerator ledger",
    "kind": "example"
   },
   {
    "body": "<p>A reversible process is an ideal limit that can be reversed by an infinitesimal change while restoring both system and surroundings. Mechanical reversibility requires negligible friction, viscosity, turbulence, and unbalanced finite forces. Thermal reversibility requires heat transfer through an infinitesimal temperature difference. A process can be quasistatic yet irreversible: slowly stirring a viscous fluid passes through nearly steady states but dissipates work.</p><p>Common sources of irreversibility include:</p><ul><li>friction and viscous dissipation;</li><li>heat flow across a finite temperature difference;</li><li>free expansion into a vacuum;</li><li>mixing different substances or concentrations;</li><li>electrical resistance;</li><li>inelastic deformation and chemical reaction away from equilibrium;</li><li>finite pressure differences driving rapid piston motion.</li></ul><p>Reversibility is not merely running a video backward. The reversed movie must be physically driven by only infinitesimal changes, with no unrecorded entropy production in the surroundings.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-44T-13-24.webp\" alt=\"Infinitesimal temperature differences make heat transfer reversible · body A · T + tiny dT · body B · T · an infinitesimal change reverses the direction\"></button><figcaption>Heat exchange through an infinitesimal temperature difference can be reversed by an infinitesimal change.</figcaption></figure>",
    "heading": "Reversible and irreversible changes",
    "major": true
   },
   {
    "body": "<p>One mole of a monatomic ideal gas is compressed in an insulated cylinder to one eighth its original volume. A first run raises the absolute temperature by a factor of four and a second by a factor of five. Which run is consistent with a reversible compression?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>Insulation rules out heat transfer. For a closed gas it leaves the entropy change equal to the entropy generated internally. Calculate that change between equilibrium endpoints using <span class=\"fl-inline\">C_V=3R/2</span> for one mole,</p><span class=\"fl-display\">\\Delta S=\\tfrac32R\\ln(T_f/T_i)+R\\ln(V_f/V_i).</span><p>The first run gives <span class=\"fl-inline\">\\tfrac32\\ln4-\\ln8=0</span> in units of <span class=\"fl-inline\">R</span>. It is consistent with a quasistatic, frictionless adiabatic compression. The second gives</p><span class=\"fl-display\">\\Delta S=\\tfrac32R\\ln(5/4)&gt;0.</span><p>That run is irreversible. Turbulence followed by dissipation can generate entropy even when no heat crosses the walls.</p>"
   },
   {
    "body": "<p><b>Problem.</b> An inventor claims a cyclic device absorbs <i>900 J</i> from a lake at <i>290 K</i> and delivers <i>900 J</i> of work, with no other effect. Does it violate the first law, the second law, or both?</p><p><b>Analysis.</b> The engine returns to its starting state. The proposed transfers satisfy the first law,</p><span class=\"fl-display\">\\Delta U=Q-W=900\\,\\mathrm J-900\\,\\mathrm J=0.</span><p>The only remaining effect is complete conversion of heat from one reservoir into work. Kelvin–Planck rules that out. The engine would need a compensating change elsewhere, such as discharging some heat to a colder reservoir.</p><p><b>Entropy check.</b> The lake loses entropy while the cyclic engine has zero net entropy change. The proposed total would be</p><span class=\"fl-display\">\\Delta S_{\\rm total}=-\\frac{900\\,\\mathrm J}{290\\,\\mathrm K}</span><span class=\"fl-display\">\\simeq-3.10\\,\\mathrm{J/K}.</span><p>The negative sign exposes the failure that energy conservation alone misses.</p>",
    "heading": "Worked Example 5 - Second-law screening",
    "kind": "example"
   }
  ]
 },
 {
  "id": "3",
  "title": "Reversible engines",
  "page": 14,
  "groups": [
   {
    "body": "<p>A reversible engine can be constructed in principle with a gas in a frictionless piston-cylinder and two reservoirs at <i>T<sub>H</sub>&gt;T<sub>C</sub></i>. The Carnot cycle has four reversible steps:</p><ul><li>1 <b>Isothermal expansion at</b> <i>T<sub>H</sub></i><b>:</b> the gas absorbs <i>Q<sub>H</sub></i> while slowly expanding. Its temperature stays infinitesimally close to the hot reservoir's temperature.</li><li>2 <b>Reversible adiabatic expansion:</b> the gas is thermally isolated and expands until its temperature falls from <i>T<sub>H</sub></i> to <i>T<sub>C</sub></i>.</li><li>3 <b>Isothermal compression at</b> <i>T<sub>C</sub></i><b>:</b> the gas rejects heat <i>Q<sub>C</sub></i> while slowly being compressed.</li><li>4 <b>Reversible adiabatic compression:</b> thermal isolation is restored and compression raises the temperature from <i>T<sub>C</sub></i> to <i>T<sub>H</sub></i>, returning to the initial state.</li></ul><p>Every step can be reversed by an infinitesimal change. Reverse the cycle and it becomes an ideal refrigerator or heat pump. The working substance need not actually be an ideal gas for Carnot's theorem; the ideal gas is simply convenient for explicit calculation.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-44T-15-19.webp\" alt=\"Two isotherms and two adiabats form a reversible Carnot cycle · volume V · pressure p · a · b · c · d\"></button><figcaption>The reversible Carnot loop contains two isothermal paths joined by two reversible adiabatic paths.</figcaption></figure>",
    "heading": "The Carnot cycle as a reversible model",
    "major": true
   },
   {
    "body": "<p>On a (pV) diagram, work for each step is <i>∫ p dV</i>. The hot isothermal expansion occurs at higher pressure than the cold isothermal compression for comparable volumes. The clockwise area enclosed by the cycle is</p><span class=\"fl-display\">W_{\\mathrm{net}}=\\oint p\\,dV=Q_H-Q_C</span><p>The adiabatic legs exchange no heat but they do involve work and internal-energy change. During adiabatic expansion, the gas does work at the expense of internal energy and cools. During adiabatic compression, work done on the gas raises internal energy and temperature.</p><p>For a monatomic or otherwise calorically ideal gas with constant heat-capacity ratio <i>γ=C<sub>p</sub>/C<sub>V</sub></i>, a reversible adiabat obeys</p><span class=\"fl-display\">pV^\\gamma =\\text{constant},\\quad  TV^{\\gamma -1}=\\text{constant}</span><p>An adiabatic curve is steeper than an isotherm on a (pV) plot because pressure changes both from volume change and from temperature change.</p>",
    "heading": "Work as the enclosed area",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> One mole of ideal gas expands reversibly and isothermally at <i>500 K</i> from <i>V<sub>a</sub>=2.00 L</i> to <i>V<sub>b</sub>=5.00 L</i>. Find work and heat absorbed.</p><p><b>Calculation.</b> For an ideal gas, <i>p=nRT/V</i>. Therefore</p><span class=\"fl-display\">W=\\int_{V_a}^{V_b}\\frac{nRT}V\\,dV=nRT\\ln\\left(\\frac{V_b}{V_a}\\right)</span><span class=\"fl-display\">W=(1.00\\ \\mathrm{mol})(8.314\\ \\mathrm{J\\,mol^{-1}\\,K^{-1}})\\allowbreak(500\\ \\mathrm{K})\\ln(2.50)=3.81\\times10^3\\ \\mathrm J</span><p>For an ideal gas, internal energy depends only on temperature. Since <i>Δ T=0</i>, <i>Δ U=0</i>, so <i>Q=W=3.81 kJ</i>.</p><p><b>Interpretation.</b> Heat entering the gas is continuously converted to expansion work while temperature stays fixed.</p><p><b>Reasonableness check.</b> The logarithm is positive for expansion, and both heat and work are positive under the declared convention.</p>",
    "heading": "Worked Example 6 - Isothermal ideal-gas work",
    "kind": "example"
   },
   {
    "body": "<p>Consider a reversible engine <i>A</i> and any engine <i>B</i>, both operating between the same hot and cold temperatures and both absorbing the same heat <i>Q<sub>H</sub></i>. Suppose <i>B</i> produced more work than <i>A</i>. Use part of <i>B</i>'s extra work to drive <i>A</i> backward. Because <i>A</i> is reversible, the reversed device returns <i>Q<sub>H</sub></i> to the hot reservoir while extracting heat from the cold reservoir. The hot-reservoir exchanges cancel. The combined device would produce leftover work while drawing its only net heat from the cold reservoir. That is a one-reservoir conversion of heat into work, forbidden by the second law.</p><p>Therefore no engine can outperform a reversible engine between the same two temperatures. If (B) is also reversible, reverse the argument: (A) cannot outperform (B). Hence all reversible engines operating between the same temperatures have identical efficiency, independent of working substance or mechanical design.</p><p>This is an unusually powerful conclusion. A single convenient model can determine the maximum performance of every possible engine between two reservoirs. It also constrains material properties: if some hypothetical rubber, gas, magnet, or chemical cell produced a better reversible cycle, coupling it to a conventional reversible engine would violate the second law.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-44T-16-23.webp\" alt=\"No engine between two reservoirs outperforms a reversible engine · same hot reservoir · T hot · same cold reservoir · T cold · reversible A · maximum W · any B · W no larger · otherwise pairing the engines violates the second law\"></button><figcaption>Pairing a supposedly superior engine with a reversed reversible engine exposes a second-law contradiction.</figcaption></figure>",
    "heading": "Carnot's comparison theorem",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two engines absorb <i>2.00 kJ</i> per cycle from the same <i>600 K</i> source and reject heat to the same <i>300 K</i> sink. A reversible engine delivers <i>1.00 kJ</i>. A proposed engine delivers <i>1.10 kJ</i>. What does Carnot's theorem say?</p><p><b>Solution.</b> The reversible efficiency is <span class=\"fl-inline\">1-300/600=0.500</span>. The proposed engine claims <span class=\"fl-inline\">1.10/2.00=0.550</span>. To see the contradiction, run one cycle of the proposed engine and use part of its work to reverse one cycle of the reversible engine.</p><p>The proposal rejects <span class=\"fl-inline\">2.00-1.10=0.90\\ \\mathrm{kJ}</span> to the cold bath. The reversed engine consumes <span class=\"fl-inline\">1.00\\ \\mathrm{kJ}</span> of work and removes <span class=\"fl-inline\">1.00\\ \\mathrm{kJ}</span> from that bath to return <span class=\"fl-inline\">2.00\\ \\mathrm{kJ}</span> to the hot bath. The hot bath is unchanged. Combining the other transfers gives</p><span class=\"fl-display\">Q_{\\rm from\\,cold}=1.00-0.90=0.10\\ \\mathrm{kJ},</span><span class=\"fl-display\">W_{\\rm out}=1.10-1.00=0.10\\ \\mathrm{kJ}.</span><p>With both devices back in their initial states, the sole result would be conversion of heat drawn from a single reservoir entirely into work. The second law excludes this result even though the energy balance closes.</p>",
    "heading": "Worked Example 7 - Comparing real and reversible engines",
    "kind": "example"
   },
   {
    "body": "<p>Does \"reversible engine\" mean an engine with <i>100%</i> efficiency?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. Reversible means no entropy is generated. A reversible engine must still reject heat when <i>T<sub>C</sub>&gt;0</i>. Its efficiency is the maximum allowed between those temperatures, not necessarily unity.</p>"
   },
   {
    "heading": "Self-check · A proposal below the reversible limit",
    "kind": "check",
    "body": "<p>Keep the same two baths and <span class=\"fl-inline\">2.00\\ \\mathrm{kJ}</span> input. A second proposal delivers only <span class=\"fl-inline\">0.90\\ \\mathrm{kJ}</span>. If it is coupled to the same reversed engine, what must be supplied from outside, and where does that energy go?</p>",
    "answer": "<p>The proposed engine rejects <span class=\"fl-inline\">2.00-0.90=1.10\\,\\mathrm{kJ}</span> to the cold bath. The reversed engine removes <span class=\"fl-inline\">1.00\\,\\mathrm{kJ}</span> from that bath, consumes <span class=\"fl-inline\">1.00\\,\\mathrm{kJ}</span> of work and restores the full <span class=\"fl-inline\">2.00\\,\\mathrm{kJ}</span> to the hot bath. The net exchanges are</p><span class=\"fl-display\">W_{\\rm in}=(1.00-0.90)\\,\\mathrm{kJ}=0.10\\,\\mathrm{kJ},</span><span class=\"fl-display\">Q_{\\rm to\\,cold}=(1.10-1.00)\\,\\mathrm{kJ}=0.10\\,\\mathrm{kJ}.</span><p>An external drive must supply the shortfall. The combined device dissipates that work into the cold bath, which is compatible with the second law.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "The efficiency of an ideal engine",
  "page": 17,
  "groups": [
   {
    "body": "<p>Carnot's theorem says every reversible engine between <i>T<sub>H</sub></i> and <i>T<sub>C</sub></i> has the same efficiency, so we may calculate that efficiency using an ideal gas. During the hot isothermal expansion from <i>V<sub>a</sub></i> to <i>V<sub>b</sub></i>, ideal-gas internal energy does not change. Heat absorbed equals work:</p><span class=\"fl-display\">Q_H=NkT_H\\ln\\left(\\frac{V_b}{V_a}\\right)</span><p>During the cold isothermal compression from <i>V<sub>c</sub></i> to <i>V<sub>d</sub></i>, the magnitude of heat rejected is</p><span class=\"fl-display\">Q_C=NkT_C\\ln\\left(\\frac{V_c}{V_d}\\right)</span><p>The adiabatic relations connect the endpoints:</p><span class=\"fl-display\">T_HV_b^{\\gamma -1}=T_CV_c^{\\gamma -1},\\quad  T_HV_a^{\\gamma -1}=T_CV_d^{\\gamma -1}</span><p>Dividing one relation by the other gives</p><span class=\"fl-display\">\\frac{V_b}{V_a}=\\frac{V_c}{V_d}</span><p>The logarithmic factors are therefore equal, so</p><span class=\"fl-display\">\\frac{Q_H}{T_H}=\\frac{Q_C}{T_C}</span><p>for a reversible engine. The result was calculated with an ideal gas, but Carnot's comparison theorem makes it universal for every reversible working substance.</p>",
    "heading": "Heat exchange on the ideal-gas isotherms",
    "major": true
   },
   {
    "body": "<p>The first law gives <i>W=Q<sub>H</sub>-Q<sub>C</sub></i>. Combining it with the reversible heat ratio,</p><span class=\"fl-display\">Q_C=Q_H\\frac{T_C}{T_H}</span><p>produces</p><span class=\"fl-display\">W=Q_H\\left(1-\\frac{T_C}{T_H}\\right)</span><p>Thus the maximum possible thermal efficiency is</p><span class=\"fl-display\">\\eta_{\\mathrm{Carnot}}=1-\\frac{T_C}{T_H}</span><p>with temperatures on an absolute thermodynamic scale. Any real engine satisfies</p><span class=\"fl-display\">\\eta_{\\mathrm{real}}\\le\\eta_{\\mathrm{Carnot}}</span><p>The equality requires complete reversibility. The formula does not say every engine reaches the limit, nor does it include practical power, cost, heat-transfer area, material strength, or finite-time operation. Approaching reversibility often requires vanishing gradients and infinitely slow operation, so maximum efficiency and useful power can be competing design goals.</p><p>The work and both heat exchanges scale linearly with the amount of working substance or with the number of identical reversible engines run in parallel. Doubling <i>Q<sub>H</sub></i> doubles <i>Q<sub>C</sub></i> and <i>W</i>, while the ratios <i>W/Q<sub>H</sub></i> and <i>Q<sub>C</sub>/Q<sub>H</sub></i> remain fixed by the two temperatures. This scaling is what allows reversible engines of different sizes to be matched so that a selected reservoir exchange cancels in Carnot's comparison arguments.</p>",
    "heading": "Carnot efficiency",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A reversible engine absorbs <i>Q<sub>H</sub>=2.40 kJ</i> from <i>T<sub>H</sub>=600 K</i> and rejects heat to <i>T<sub>C</sub>=300 K</i>. Find <i>Q<sub>C</sub></i>, work, and efficiency.</p><p><b>Calculation.</b> The heat ratio gives</p><span class=\"fl-display\">Q_C=Q_H\\frac{T_C}{T_H}=(2.40\\ \\mathrm{kJ})\\frac{300}{600}=1.20\\ \\mathrm{kJ}</span><span class=\"fl-display\">W=Q_H-Q_C=1.20\\ \\mathrm{kJ},\\quad \\eta=\\frac{1.20}{2.40}=0.500</span><p>Equivalently,</p><span class=\"fl-display\">\\eta=1-\\frac{300}{600}=0.500=50.0\\%</span><p><b>Interpretation.</b> Even an ideal reversible engine must reject half the incoming heat for these reservoir temperatures.</p><p><b>Reasonableness check.</b> The energy ledger closes and <i>Q<sub>H</sub>/T<sub>H</sub>=Q<sub>C</sub>/T<sub>C</sub>=4.00 J K<sup>−1</sup></i>.</p>",
    "heading": "Worked Example 8 - Carnot heat ledger",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An engine operates between <i>327<sup>°</sup>C</i> and <i>27<sup>°</sup>C</i>. Find the Carnot limit and show the error from inserting Celsius numbers directly.</p><p><b>Calculation.</b> Convert to kelvin:</p><span class=\"fl-display\">T_H=600\\ \\mathrm{K},\\quad  T_C=300\\ \\mathrm{K}</span><p>Then <i>η<sub>C</sub>=1-300/600=0.500</i>. Incorrectly using Celsius gives <i>1-27/327=0.917</i>, which is physically false.</p><p><b>Interpretation.</b> A ratio of temperatures requires a scale with a meaningful zero. Kelvin ratios encode reversible heat ratios; Celsius ratios do not.</p><p><b>Reasonableness check.</b> A <i>300 K</i> sink is not \"almost zero temperature,\" so an efficiency near <i>92%</i> should be immediately suspicious.</p>",
    "heading": "Worked Example 9 - Celsius is not an absolute scale",
    "kind": "example"
   },
   {
    "body": "<p>Running the Carnot cycle backward gives the maximum possible refrigerator and heat-pump coefficients of performance:</p><span class=\"fl-display\">\\mathrm{COP}_{R,\\mathrm{rev}}=\\frac{Q_C}{W_{\\mathrm{in}}}=\\frac{T_C}{T_H-T_C}</span><span class=\"fl-display\">\\mathrm{COP}_{HP,\\mathrm{rev}}=\\frac{Q_H}{W_{\\mathrm{in}}}=\\frac{T_H}{T_H-T_C}</span><p>As the temperature lift <i>T<sub>H</sub>-T<sub>C</sub></i> shrinks, ideal COP grows. This does not yield free energy: little work is needed to move heat across a small temperature difference. A large temperature lift is more demanding.</p>",
    "heading": "Reversible refrigerators and heat pumps",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A refrigerator maintains <i>270 K</i> while rejecting heat to a <i>300 K</i> room. What is the largest possible <i>COP<sub>R</sub></i>? If it removes <i>900 J</i>, what minimum work is required?</p><p><b>Solution.</b> A reversible refrigerator transfers heat magnitudes satisfying <span class=\"fl-inline\">Q_H/T_H=Q_C/T_C</span>. The required work is <span class=\"fl-inline\">Q_H-Q_C</span>. Substitute <span class=\"fl-inline\">Q_H=Q_CT_H/T_C</span> into <span class=\"fl-inline\">Q_C/(Q_H-Q_C)</span> to obtain the maximum coefficient of performance.</p><span class=\"fl-display\">\\mathrm{COP}_{R,\\mathrm{rev}}=\\frac{270}{300-270}=9.00</span><p>This ratio is the heat removed per unit work supplied. Invert it to find the least work for the specified cooling.</p><span class=\"fl-display\">W_{\\min}=\\frac{Q_C}{\\mathrm{COP}_R}=\\frac{900\\ \\mathrm J}{9.00}=100\\ \\mathrm J</span><p>Energy conservation gives the room <span class=\"fl-inline\">Q_H=900+100=1000\\ \\mathrm J</span>. The entropy gain <span class=\"fl-inline\">1000/300</span> equals the cold bath's entropy loss <span class=\"fl-inline\">900/270</span> in joules per kelvin. Any entropy production increases the required work at the same cooling load and bath temperatures.</p>",
    "heading": "Worked Example 10 - Ideal refrigerator limit",
    "kind": "example"
   },
   {
    "body": "<p>Consider three reservoirs ordered <span class=\"fl-inline\">T_1&gt;T_2&gt;T_3</span> and let each <span class=\"fl-inline\">Q_i</span> denote a <b>positive magnitude</b> of heat exchanged. Write <span class=\"fl-inline\">F(T_i,T_j)</span> for the heat rejected divided by the heat absorbed when a reversible engine runs from the hotter <span class=\"fl-inline\">T_i</span> to the colder <span class=\"fl-inline\">T_j</span>.</p><p><b>Two engines in series.</b> The first receives <span class=\"fl-inline\">Q_1</span> and rejects <span class=\"fl-inline\">Q_2</span>. Size the second to absorb exactly that <span class=\"fl-inline\">Q_2</span> and reject <span class=\"fl-inline\">Q_3</span>. The intermediate reservoir at <span class=\"fl-inline\">T_2</span> ends with no net exchange. The combined reversible engine has the same heat ratio as a single reversible engine between <span class=\"fl-inline\">T_1</span> and <span class=\"fl-inline\">T_3</span>.</p><span class=\"fl-display\">\\frac{Q_3}{Q_1}=\\frac{Q_2}{Q_1}\\frac{Q_3}{Q_2}.</span><span class=\"fl-display\">F(T_1,T_3)=F(T_1,T_2)F(T_2,T_3)</span><p><b>Defining a temperature scale.</b> Fix a common reference reservoir at <span class=\"fl-inline\">T_3</span> below both temperatures of interest. Solving this product rule for <span class=\"fl-inline\">F(T_1,T_2)</span> and defining <span class=\"fl-inline\">f(T)=1/F(T,T_3)</span> gives</p><span class=\"fl-display\">F(T_1,T_2)=\\frac{f(T_2)}{f(T_1)}</span><p>A new reference rescales all <span class=\"fl-inline\">f</span> values by the same factor. Since a heat engine delivering positive work rejects less heat than it absorbs, <span class=\"fl-inline\">f</span> increases with temperature. Choosing absolute temperature proportional to <span class=\"fl-inline\">f</span> gives <span class=\"fl-inline\">Q_2/Q_1=T_2/T_1</span> without assuming any particular working substance.</p><p><b>Running one machine backward.</b> Start instead with an engine from <span class=\"fl-inline\">T_1</span> to <span class=\"fl-inline\">T_3</span> and use part of its output to drive a refrigerator from <span class=\"fl-inline\">T_3</span> up to <span class=\"fl-inline\">T_2</span>. Match their exchanges at the coldest reservoir, so both move the same <span class=\"fl-inline\">Q_3</span> there in opposite directions. The engine produces <span class=\"fl-inline\">W_{13}=Q_1-Q_3</span>, and the refrigerator requires <span class=\"fl-inline\">W_{32}=Q_2-Q_3</span>. The combined output is</p><span class=\"fl-display\">W_{13}-W_{32}=(Q_1-Q_3)-(Q_2-Q_3)=Q_1-Q_2=W_{12}</span><p>Now the coldest reservoir cancels and the combined device operates between <span class=\"fl-inline\">T_1</span> and <span class=\"fl-inline\">T_2</span>. Both arrangements give the same relation between the three heat magnitudes.</p>",
    "heading": "How reversible heat ratios compose",
    "major": true
   },
   {
    "body": "<p>Could two reversible engines using different fluids have different efficiencies between the same reservoirs?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Resolution.</b> No. Scale the two engines to exchange the same <span class=\"fl-inline\">Q_H</span> with the hot reservoir. If their efficiencies differed, run the more efficient one forward and the other backward. The hot reservoir would have no net heat exchange and the net work would be</p><span class=\"fl-display\">W_{\\rm net}=Q_H(\\eta_{\\rm better}-\\eta_{\\rm worse})&gt;0.</span><p>The only net heat input would come from the cold reservoir. A cyclic device converting that heat entirely to work would violate the second law.</p>"
   },
   {
    "heading": "Worked example 10A - Matching a refrigerator to a heat engine",
    "kind": "example",
    "body": "<p>A reversible engine takes <span class=\"fl-inline\">900\\,\\mathrm J</span> from <span class=\"fl-inline\">600\\,\\mathrm K</span> and rejects heat at <span class=\"fl-inline\">300\\,\\mathrm K</span>. Use part of its work to pump all its rejected heat reversibly to a <span class=\"fl-inline\">400\\,\\mathrm K</span> reservoir. How much work remains?</p><p><b>Solution.</b> The heat ratio sets the first rejection to <span class=\"fl-inline\">Q_3=900(300/600)=450\\,\\mathrm J</span>. The engine supplies <span class=\"fl-inline\">450\\,\\mathrm J</span> of work. The refrigerator takes that same <span class=\"fl-inline\">450\\,\\mathrm J</span> of <b>heat</b> from the cold bath. Its delivery to the warmer bath is</p><span class=\"fl-display\">Q_2=Q_3\\frac{400}{300}=600\\,\\mathrm J.</span><p>It needs <span class=\"fl-inline\">600-450=150\\,\\mathrm J</span> of work. After driving it the engine has <span class=\"fl-inline\">450-150=300\\,\\mathrm J</span> left. A single engine between <span class=\"fl-inline\">600</span> and <span class=\"fl-inline\">400\\,\\mathrm K</span> would deliver the same <span class=\"fl-inline\">900(1-400/600)=300\\,\\mathrm J</span>.</p>"
   },
   {
    "heading": "Self-check · Changing the auxiliary reservoir",
    "kind": "check",
    "body": "<p>Repeat the matching experiment with a <span class=\"fl-inline\">250\\,\\mathrm K</span> auxiliary reservoir in place of the one at <span class=\"fl-inline\">300\\,\\mathrm K</span>. What changes in the two work transfers and their difference?</p>",
    "answer": "<p>The engine rejects <span class=\"fl-inline\">900(250/600)=375\\,\\mathrm J</span>, so it delivers <span class=\"fl-inline\">525\\,\\mathrm J</span>. Raising all <span class=\"fl-inline\">375\\,\\mathrm J</span> to the <span class=\"fl-inline\">400\\,\\mathrm K</span> reservoir still delivers <span class=\"fl-inline\">375(400/250)=600\\,\\mathrm J</span> there. The refrigerator now needs <span class=\"fl-inline\">225\\,\\mathrm J</span>.</p><span class=\"fl-display\">W_{\\rm net}=525\\,\\mathrm J-225\\,\\mathrm J=300\\,\\mathrm J.</span><p>Each work transfer increases by <span class=\"fl-inline\">75\\,\\mathrm J</span>. Matching the heat at the auxiliary reservoir makes that increase cancel in the combination.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The thermodynamic temperature",
  "page": 21,
  "groups": [
   {
    "body": "<p>Empirical thermometers use a property that changes reproducibly: liquid expansion, gas pressure, electrical resistance, or radiation. Different substances need not divide an interval into identical \"degrees\" away from calibration points. Reversible heat engines provide a deeper definition independent of any particular material.</p><p>Choose a reference reservoir and compare reversible heat exchanges. The universal ratio lets one define absolute temperature so that</p><span class=\"fl-display\">\\frac{Q_1}{T_1}=\\frac{Q_2}{T_2}</span><p>for every reversible engine exchanging <i>Q<sub>1</sub></i> and <i>Q<sub>2</sub></i> with two reservoirs. The unit size is fixed by convention; the modern SI kelvin is tied to an exact value of the Boltzmann constant. The conceptual point from the chapter is that temperature ratios can be defined by universal engine behavior rather than the expansion law of a chosen substance.</p><p>An operational version mirrors the lecture's one-degree reference construction. Choose a reference temperature <i>T<sub>*</sub></i> and scale each reversible engine so it delivers the same heat magnitude <i>Q<sub>*</sub></i> there. If it absorbs <i>Q</i> from an unknown reservoir, define</p><span class=\"fl-display\">\\frac T{T_*}=\\frac Q{Q_*}</span><p>Equivalently, the fixed calibration ratio <i>S<sub>*</sub>=Q<sub>*</sub>/T<sub>*</sub></i> gives <i>Q=S<sub>*</sub>T</i>. This <i>S<sub>*</sub></i> records the common reversible heat-to-temperature amount; the next section identifies that kind of quantity as entropy transfer. One reference value fixes the size of the degree, while reversible-engine universality makes the scale independent of the thermometer material.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-44T-22-16.webp\" alt=\"Reversible heat ratios define an absolute temperature scale · reservoir 1 · Q1 at T1 · reservoir 2 · Q2 at T2 · reversible · engine · Q1 / T1 = Q2 / T2\"></button><figcaption>For a reversible engine, exchanged heats are proportional to absolute reservoir temperatures.</figcaption></figure>",
    "heading": "A scale independent of thermometer material",
    "major": true
   },
   {
    "body": "<p>Because</p><span class=\"fl-display\">\\eta_C=1-\\frac{T_C}{T_H}</span><p>unit efficiency would require <i>T<sub>C</sub>=0</i> for a finite <i>T<sub>H</sub></i>. Absolute zero is therefore a boundary of the scale, not the freezing point of an arbitrary substance. A common unattainability formulation associated with the third law says that absolute zero cannot be reached by a finite sequence of ordinary thermodynamic operations; practical refrigeration becomes increasingly demanding as temperature falls.</p><p>An absolute temperature cannot be negative in the ordinary equilibrium systems treated here. Specialized systems with bounded energy spectra can be described with negative thermodynamic temperatures, but those states are hotter than positive-temperature states and lie outside this chapter's assumptions. They do not invalidate the Carnot argument for ordinary reservoirs.</p>",
    "heading": "Absolute zero and efficiency",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A reversible engine operating between an unknown hot reservoir and a <i>250 K</i> reference absorbs <i>600 J</i> and rejects <i>375 J</i>. Find the unknown temperature and efficiency.</p><p><b>Solution.</b> During a complete cycle the working fluid returns to its original state. For a reversible cycle the hot reservoir's entropy loss and the reference reservoir's entropy gain must therefore agree.</p><span class=\"fl-display\">\\frac{600\\ \\mathrm J}{T_H}=\\frac{375\\ \\mathrm J}{250\\ \\mathrm{K}}</span><p>The reference gains <span class=\"fl-inline\">375/250=1.50\\ \\mathrm{J/K}</span>. Dividing <span class=\"fl-inline\">600\\ \\mathrm J</span> by this entropy transfer gives</p><span class=\"fl-display\">T_H=400\\ \\mathrm{K}</span><p>The difference of heat magnitudes is the work output, <span class=\"fl-inline\">600-375=225\\ \\mathrm J</span>. Dividing by the heat input gives</p><span class=\"fl-display\">\\eta=\\frac{225}{600}=0.375=1-\\frac{250}{400}</span><p>The heat ratio thus assigns an absolute temperature without a choice of thermometer fluid. Reversibility is essential to this inference.</p>",
    "heading": "Worked Example 11 - Defining a temperature by heat ratios",
    "kind": "example"
   },
   {
    "body": "<p>A simple equilibrium state can often be described by two independent intensive or extensive variables once composition is fixed. One investigator may use <i>(T,V)</i>, another <i>(p,T)</i>, and another <i>(p,V)</i>. Equations of state translate between them. Internal energy and entropy can be expressed in any convenient coordinates:</p><span class=\"fl-display\">U=U(T,V),\\quad  S=S(T,V)</span><p>or, after a change of variables, as functions of <i>p</i> and <i>T</i>. Thermodynamics can seem difficult because notation changes with the problem, not because the laws themselves multiply. Always identify independent variables and avoid differentiating as though all state variables were independent.</p>",
    "heading": "State variables and coordinate choices",
    "major": true
   },
   {
    "body": "<p>A reversible engine takes 600 J from a hot bath and rejects 400 J to an intermediate bath. A second reversible engine takes all 400 J and rejects 300 J to a cold bath at 300 K. What temperatures does this assign to the other baths? Would bypassing the middle bath change the hot temperature?</p>",
    "heading": "Self-check",
    "kind": "check",
    "answer": "<p>Work upward from the known bath. Reversibility gives a heat ratio equal to the absolute temperature ratio for each engine.</p><span class=\"fl-display\">T_M=300\\,\\mathrm K\\frac{400}{300}=400\\,\\mathrm K,</span><span class=\"fl-display\">T_H=400\\,\\mathrm K\\frac{600}{400}=600\\,\\mathrm K.</span><p>The intermediate heat cancels when the ratios are multiplied. A single reversible engine between the endpoint baths has the same <span class=\"fl-inline\">600/300</span> ratio. This consistency allows different reversible devices to define the same scale.</p>"
   },
   {
    "heading": "Self-check · Can an irreversible engine serve as this thermometer?",
    "kind": "check",
    "body": "<p>The same heat readings of <span class=\"fl-inline\">600\\ \\mathrm J</span> in and <span class=\"fl-inline\">375\\ \\mathrm J</span> out are obtained with a cyclic engine of unknown reversibility and the same <span class=\"fl-inline\">250\\ \\mathrm K</span> reference. Is <span class=\"fl-inline\">400\\ \\mathrm K</span> an upper bound, a lower bound or an exact value for the hot bath?</p>",
    "answer": "<p>For a two-reservoir cycle the total entropy change must be nonnegative.</p><span class=\"fl-display\">\\frac{375}{250}-\\frac{600}{T_H}\\ge0.</span><p>Thus <span class=\"fl-inline\">T_H\\ge400\\ \\mathrm K</span>. The reversible inference gives the <b>lower</b> bound. Any positive entropy generation requires a hotter source for the same two heat transfers.</p>"
   }
  ]
 },
 {
  "id": "6",
  "title": "Entropy",
  "page": 24,
  "groups": [
   {
    "body": "<p>For a reversible differential transfer into a system at boundary temperature <i>T</i>, define</p><span class=\"fl-display\">dS=\\frac{\\delta  Q_{\\mathrm{rev}}}T</span><p>The subscript matters. Entropy change is calculated using a reversible path between the same endpoints, even if the actual path is irreversible. The definition does not say <i>dS=δ Q/T</i> for every actual process.</p><p>Over a reversible path from state <i>A</i> to state <i>B</i>,</p><span class=\"fl-display\">S_B-S_A=\\int_A^B\\frac{\\delta  Q_{\\mathrm{rev}}}T</span><p>Why is this path independent? Suppose two reversible paths gave different values. Travel from <i>A</i> to <i>B</i> along one and return along the reverse of the other. The result would be a reversible cycle with nonzero net <i>∮ δ Q<sub>rev</sub>/T</i>, contradicting the universal reversible heat ratios. Therefore entropy is a state function.</p><p>For a reversible cycle,</p><span class=\"fl-display\">\\oint\\frac{\\delta  Q_{\\mathrm{rev}}}T=0</span><p>For an irreversible cycle, the Clausius inequality is</p><span class=\"fl-display\">\\oint\\frac{\\delta  Q}T\\le0</span><p>when <i>δ Q</i> is positive into the system and <i>T</i> is the boundary reservoir temperature. Equality holds only in the reversible limit.</p>",
    "heading": "From reversible heat ratios to a state function",
    "major": true
   },
   {
    "body": "<p>Entropy can cross a system boundary with heat. It can also be generated inside by irreversibility. A general closed-system balance is</p><span class=\"fl-display\">\\Delta S_{\\mathrm{system}}=\\int\\frac{\\delta  Q}{T_{\\mathrm{boundary}}}+S_{\\mathrm{gen}},\\quad  S_{\\mathrm{gen}}\\ge0</span><p>For a reversible process, <i>S<sub>gen</sub>=0</i>. For an isolated system, no entropy crosses the boundary, so</p><span class=\"fl-display\">\\Delta S_{\\mathrm{isolated}}=S_{\\mathrm{gen}}\\ge0</span><p>Energy is conserved; entropy is not conserved in irreversible processes. The total entropy of a system plus its surroundings remains constant for a reversible process and increases for an irreversible one.</p><p>Entropy is not \"used-up energy,\" although increasing entropy often reduces the fraction of energy available for work in a specified environment. Entropy is a state function with units</p><span class=\"fl-display\">[S]=\\mathrm{J\\,K^{-1}}</span><p>It can be interpreted microscopically through the number of accessible states, but the chapter's thermodynamic definition requires no microscopic counting.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-44T-26-19.webp\" alt=\"Irreversible heat flow increases total entropy · hot body · T hot · cold body · T cold · heat Q · total entropy change = Q/Tcold - Q/Thot &gt; 0\"></button><figcaption>Spontaneous heat flow from hot to cold decreases one entropy but increases total entropy.</figcaption></figure>",
    "heading": "Entropy transfer and entropy generation",
    "major": true
   },
   {
    "body": "<p>During the hot isotherm, the working substance gains</p><span class=\"fl-display\">\\Delta S_{\\mathrm{gas},H}=\\frac{Q_H}{T_H}</span><p>During the cold isotherm it loses</p><span class=\"fl-display\">\\Delta S_{\\mathrm{gas},C}=-\\frac{Q_C}{T_C}</span><p>The reversible adiabats have <i>δ Q=0</i>, so <i>Δ S=0</i>. Since <i>Q<sub>H</sub>/T<sub>H</sub>=Q<sub>C</sub>/T<sub>C</sub></i>, the working substance returns with zero net entropy change. The hot reservoir loses <i>Q<sub>H</sub>/T<sub>H</sub></i>; the cold reservoir gains <i>Q<sub>C</sub>/T<sub>C</sub></i>. These are equal, so the total entropy change is zero.</p><p>A real engine generates entropy. For the same <i>Q<sub>H</sub></i> and reservoir temperatures, it rejects more heat or produces less work than a reversible engine. Entropy generation quantifies the lost opportunity for work.</p>",
    "heading": "Entropy of a reversible Carnot cycle",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> An engine absorbs <i>1000 J</i> from <i>500 K</i>, rejects <i>700 J</i> to <i>300 K</i>, and completes a cycle. Find work and the total entropy change of the reservoirs.</p><p><b>Solution.</b> The working substance returns to its starting state, so its net internal-energy change vanishes. Subtract the heat rejected from the heat taken in.</p><span class=\"fl-display\">W=1000-700=300\\ \\mathrm J</span><p>The fluid's net entropy change also vanishes, but heat leaves the hot reservoir and enters the cold one. Use opposite signs for their entropy changes.</p><span class=\"fl-display\">\\Delta S_{\\mathrm{tot}}=-\\frac{1000}{500}+\\frac{700}{300}=-2.000+2.333=0.333\\ \\mathrm{J\\,K^{-1}}</span><p>The positive total identifies an irreversible cycle. A reversible engine would deliver <span class=\"fl-inline\">1000(1-300/500)=400\\ \\mathrm J</span>, an efficiency of <span class=\"fl-inline\">40\\%</span> compared with the actual <span class=\"fl-inline\">30\\%</span>. At fixed heat input the lost work is</p><span class=\"fl-display\">W_{\\rm rev}-W=T_C\\Delta S_{\\rm tot}.</span><p>Multiplication by <span class=\"fl-inline\">300\\ \\mathrm K</span> gives <span class=\"fl-inline\">100\\ \\mathrm J</span>, exactly the shortfall from the reversible work.</p>",
    "heading": "Worked Example 12 - Entropy ledger for an irreversible engine",
    "kind": "example"
   },
   {
    "body": "<p>For reversible isothermal expansion of an ideal gas,</p><span class=\"fl-display\">\\delta  Q_{\\mathrm{rev}}=p\\,dV=\\frac{nRT}V\\,dV</span><p>Therefore</p><span class=\"fl-display\">\\Delta S=\\int_{V_1}^{V_2}\\frac{\\delta  Q_{\\mathrm{rev}}}T=nR\\ln\\left(\\frac{V_2}{V_1}\\right)</span><p>Expansion increases gas entropy; compression decreases it. The same endpoint change applies to an irreversible free expansion, even though the actual heat is zero. One calculates <i>Δ S</i> along an imagined reversible isothermal path because entropy depends only on endpoints.</p>",
    "heading": "Isothermal ideal-gas entropy change",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> One mole of ideal gas freely expands in an insulated container from <i>V<sub>1</sub></i> to <i>2V<sub>1</sub></i>. Find <i>Q</i>, <i>W</i>, <i>Δ U</i>, and <i>Δ S</i>.</p><p><b>Calculation.</b> Expansion into vacuum has zero external pressure, so <i>W=0</i>. The container is insulated, so <i>Q=0</i>. Thus <i>Δ U=0</i>. For an ideal gas, temperature remains unchanged. Entropy change is calculated by a reversible isothermal path:</p><span class=\"fl-display\">\\Delta S=nR\\ln2=(1.00)(8.314)\\ln2=5.76\\ \\mathrm{J\\,K^{-1}}</span><p><b>Interpretation.</b> The actual process has no heat transfer, yet entropy increases because the process is irreversible and the gas occupies more accessible volume.</p><p><b>Reasonableness check.</b> The insulated composite system is isolated, so its entropy may increase but cannot decrease.</p>",
    "heading": "Worked Example 13 - Free expansion",
    "kind": "example"
   },
   {
    "body": "<p>For an ideal gas with constant molar heat capacity <i>C<sub>V</sub></i>, the first law for a reversible step gives</p><span class=\"fl-display\">\\delta  Q_{\\mathrm{rev}}=dU+p\\,dV=nC_V\\,dT+\\frac{nRT}V\\,dV</span><p>Divide by <i>T</i>:</p><span class=\"fl-display\">dS=nC_V\\frac{dT}T+nR\\frac{dV}V</span><p>Integrating between two states,</p><span class=\"fl-display\">\\Delta S=nC_V\\ln\\left(\\frac{T_2}{T_1}\\right)+nR\\ln\\left(\\frac{V_2}{V_1}\\right)</span><p>Using <i>pV=nRT</i> and <i>C<sub>p</sub>=C<sub>V</sub>+R</i>, an equivalent form is</p><span class=\"fl-display\">\\Delta S=nC_p\\ln\\left(\\frac{T_2}{T_1}\\right)-nR\\ln\\left(\\frac{p_2}{p_1}\\right)</span><p>For fixed <i>N</i>, a dimensionally explicit single-particle-count form is</p><span class=\"fl-display\">S(V,T)=Nk\\left[\\ln\\left(\\frac V{V_0}\\right)+\\frac1{\\gamma -1}\\ln\\left(\\frac T{T_0}\\right)\\right]+S_0</span><p>where <i>V<sub>0</sub></i> and <i>T<sub>0</sub></i> are reference values. The official chapter writes the equivalent compact form with <i>ln V</i>, <i>ln T</i>, and an additive chemical constant <i>a</i>; that constant absorbs the chosen reference units and depends on the gas and its absolute entropy reference. Since <i>C<sub>V</sub>=R/(γ-1)</i> for a calorically ideal gas per mole, this has the same variable dependence as the modern expression.</p>",
    "heading": "General ideal-gas entropy expression",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> Two moles of monatomic ideal gas go from <span class=\"fl-inline\">300\\ \\mathrm K</span> and <span class=\"fl-inline\">10.0\\ \\mathrm L</span> to <span class=\"fl-inline\">450\\ \\mathrm K</span> and <span class=\"fl-inline\">15.0\\ \\mathrm L</span>. Take the molar <span class=\"fl-inline\">C_V=3R/2</span>. Find the entropy change.</p><p><b>Solution.</b> Choose a reversible path between the same endpoints. First heat at fixed volume, so <span class=\"fl-inline\">dS=nC_V\\,dT/T</span>. Next expand isothermally at the final temperature, so <span class=\"fl-inline\">dS=nR\\,dV/V</span>. Integrate each term.</p><span class=\"fl-display\">\\Delta S=nC_V\\ln(450/300)+nR\\ln(15.0/10.0)</span><p>Both ratios are <span class=\"fl-inline\">1.50</span>, and the heat capacity is constant.</p><span class=\"fl-display\">\\Delta S=(2)(1.5R)\\ln1.5+(2R)\\ln1.5=5R\\ln1.5=16.9\\ \\mathrm{J\\,K^{-1}}</span><p>Both contributions are positive. Since <span class=\"fl-inline\">T/V</span> is unchanged, the endpoints have the same pressure. A reversible isobaric path would give the same result using <span class=\"fl-inline\">nC_P\\ln1.5</span> with <span class=\"fl-inline\">C_P=5R/2</span>. The actual process need not have followed either path.</p>",
    "heading": "Worked Example 14 - Ideal-gas entropy between arbitrary states",
    "kind": "example"
   },
   {
    "body": "<p>Suppose work <i>W</i> is dissipated by friction and ultimately appears as heat in a large body at uniform temperature <i>T</i>. If no entropy leaves, the entropy generation is approximately</p><span class=\"fl-display\">S_{\\mathrm{gen}}=\\frac WT</span><p>This does not mean work \"contains entropy\" <i>W/T</i>. Organized work crosses the boundary without entropy transfer in the simple bookkeeping. Irreversible degradation within the body generates entropy as the work becomes thermal energy.</p>",
    "heading": "Entropy generation by friction",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A brake dissipates <span class=\"fl-inline\">12.0\\ \\mathrm{kJ}</span> of mechanical work while staying near <span class=\"fl-inline\">400\\ \\mathrm K</span>. Estimate the entropy generated by friction.</p><p><b>Solution.</b> Consider a steady interval in which the brake stores negligible heat and rejects the dissipated energy at its own temperature. Work carries no entropy into the brake. The outgoing heat exports <span class=\"fl-inline\">Q_{\\rm out}/T</span> of entropy. For the brake to end with the same entropy, friction must generate this amount inside it.</p><span class=\"fl-display\">S_{\\mathrm{gen}}\\simeq\\frac{12.0\\times10^3\\ \\mathrm J}{400\\ \\mathrm{K}}=30.0\\ \\mathrm{J\\,K^{-1}}</span><p>If the heat then crosses a temperature difference into cooler surroundings, that transfer generates additional entropy. The value above accounts for dissipation at the brake temperature alone.</p>",
    "heading": "Worked Example 15 - Frictional entropy generation",
    "kind": "example"
   },
   {
    "body": "<p>Let heat <i>Q&gt;0</i> flow from a hot reservoir at <i>T<sub>H</sub></i> to a cold reservoir at <i>T<sub>C</sub>&lt;T<sub>H</sub></i>. Their entropy changes are</p><span class=\"fl-display\">\\Delta S_H=-\\frac Q{T_H},\\quad \\Delta S_C=+\\frac Q{T_C}</span><p>Therefore</p><span class=\"fl-display\">\\Delta S_{\\mathrm{total}}=Q\\left(\\frac1{T_C}-\\frac1{T_H}\\right)&gt;0</span><p>The cold reservoir gains more entropy per joule than the hot reservoir loses because entropy transfer per unit heat is inversely proportional to temperature.</p>",
    "heading": "Spontaneous heat flow between reservoirs",
    "major": true
   },
   {
    "body": "<p><b>Problem.</b> A heat transfer of <span class=\"fl-inline\">500\\ \\mathrm J</span> occurs from a hot body near <span class=\"fl-inline\">400\\ \\mathrm K</span> to water near <span class=\"fl-inline\">300\\ \\mathrm K</span>. Treat both temperatures as constant during this small transfer. Find the total entropy change.</p><p><b>Solution.</b> The hot body loses <span class=\"fl-inline\">500/400=1.25\\ \\mathrm{J/K}</span> and the water gains <span class=\"fl-inline\">500/300\\approx1.667\\ \\mathrm{J/K}</span>. Combining the signed contributions before rounding gives</p><span class=\"fl-display\">\\Delta S_{\\mathrm{total}}=500\\left(\\frac1{300}-\\frac1{400}\\right)=0.417\\ \\mathrm{J\\,K^{-1}}</span><p>The hot-to-cold transfer produces entropy because the same energy carries a larger entropy change at the lower temperature. Reversing only these transfers would make the total negative. As the temperatures approach equality, the entropy generated for a fixed transferred heat tends to zero.</p>",
    "heading": "Worked Example 16 - Hot stone and cold water idealization",
    "kind": "example"
   },
   {
    "body": "<p>Entropy differences determine most classical thermodynamics. To assign an absolute entropy, a reference is needed. The chapter presents Nernst's postulate in the compact form that entropy is zero at absolute zero. A modern careful statement is that the entropy of a perfect crystal approaches zero as <i>T→0</i>, provided the ground state is unique. Residual disorder or ground-state degeneracy can leave residual entropy, so \"every object has exactly zero entropy at zero\" is too broad outside the ideal assumptions.</p><p>The third law gives a reference. Its closely associated unattainability formulation says that absolute zero cannot be reached by any finite sequence of ordinary thermodynamic operations; this should not be treated as following from the one-line entropy reference without its equilibrium assumptions. Absolute entropy can be obtained by integrating reversible heat capacities divided by temperature and including entropy changes at phase transitions:</p><span class=\"fl-display\">S(T)-S(0)=\\int_0^T\\frac{C_p(T')}{T'}\\,dT'+\\sum_j\\frac{L_j}{T_j}</span><p>Quantum mechanics is needed for the low-temperature behavior that makes this integral physically meaningful. Classical equipartition alone would not supply the correct approach to zero.</p><p>The official lecture calls the ideal-gas additive offset the <b>chemical constant</b>. Experimentally, it can be fixed by reversibly cooling and condensing or solidifying the gas, summing heat-capacity and phase-transition contributions down to the third-law reference. Quantum mechanics and Planck's constant provide the microscopic route to the same absolute scale.</p>",
    "heading": "The third law and absolute entropy",
    "major": true
   },
   {
    "body": "<p>If a system's entropy decreases, has the second law been violated?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>A subsystem can lose entropy. For example, removing <span class=\"fl-inline\">270\\,\\mathrm J</span> from a cold space at <span class=\"fl-inline\">270\\,\\mathrm K</span> changes its entropy by <span class=\"fl-inline\">-1\\,\\mathrm{J/K}</span>. If a refrigerator uses <span class=\"fl-inline\">60\\,\\mathrm J</span> of work, it delivers <span class=\"fl-inline\">330\\,\\mathrm J</span> to a room at <span class=\"fl-inline\">300\\,\\mathrm K</span>. The room gains <span class=\"fl-inline\">1.10\\,\\mathrm{J/K}</span>. The total change is positive, as the second law requires for this irreversible cycle.</p>"
   },
   {
    "heading": "Worked Example 17 - Recovering work from two finite bodies",
    "kind": "example",
    "body": "<p><b>Problem.</b> Two bodies start at <span class=\"fl-inline\">400\\,\\mathrm K</span> and <span class=\"fl-inline\">225\\,\\mathrm K</span>, each with constant heat capacity <span class=\"fl-inline\">C=100\\,\\mathrm{J/K}</span>. They are insulated from the outside. Compare direct thermal contact with operating a cyclic reversible engine between them until they reach a common temperature. How much work can the engine deliver?</p><p><b>Solution.</b> In direct contact no energy leaves as work. The energy lost by the hot body equals the gain of the cold body. Their common temperature is the arithmetic mean,</p><span class=\"fl-display\">T_{\\rm contact}=\\frac{400+225}{2}\\,\\mathrm K=312.5\\,\\mathrm K.</span><p>The heat capacities are finite, so integrate <span class=\"fl-inline\">C\\,dT/T</span> for each change. Adding gives</p><span class=\"fl-display\">\\Delta S=C\\ln\\frac{(312.5)^2}{400(225)}</span><span class=\"fl-display\">\\simeq8.16\\,\\mathrm{J/K}.</span><p>For reversible operation the entropy changes of the two bodies must cancel. The engine cycles and the external load receives work without heat. Thus</p><span class=\"fl-display\">0=C\\ln\\frac{T_f^2}{T_HT_C},</span><span class=\"fl-display\">T_f=\\sqrt{T_HT_C}=300\\,\\mathrm K.</span><p>The hot body loses <span class=\"fl-inline\">10.0\\,\\mathrm{kJ}</span> and the cold body gains <span class=\"fl-inline\">7.50\\,\\mathrm{kJ}</span>. Their energy difference is the work delivered,</p><span class=\"fl-display\">W=C(T_H+T_C-2T_f)=2.50\\,\\mathrm{kJ}.</span><p>The lower final temperature records the energy delivered to the load. Any entropy generation raises the final common temperature above the geometric mean and reduces the work available.</p>"
   },
   {
    "heading": "Self-check · Testing a larger work claim",
    "kind": "check",
    "body": "<p>For the same two bodies, an inventor claims <span class=\"fl-inline\">3.00\\,\\mathrm{kJ}</span> of work with no other external change. What common final temperature would energy conservation require, and why is it impossible?</p>",
    "answer": "<p>Delivering work lowers the combined energy of the two bodies by <span class=\"fl-inline\">3000\\,\\mathrm J</span>. With identical heat capacities of <span class=\"fl-inline\">100\\,\\mathrm{J/K}</span> the common temperature required by the first law is</p><span class=\"fl-display\">T_f=\\frac{400+225-3000/100}{2}\\,\\mathrm K=297.5\\,\\mathrm K.</span><p>This falls below the geometric mean of <span class=\"fl-inline\">300\\,\\mathrm K</span>. Integrating <span class=\"fl-inline\">C\\,dT/T</span> for both bodies gives</p><span class=\"fl-display\">\\Delta S=200\\,\\mathrm{J/K}\\,\\ln\\frac{297.5}{300}\\approx-1.67\\,\\mathrm{J/K}.</span><p>The proposed cycle leaves no other entropy change. It therefore violates the second law. The reversible upper bound is <span class=\"fl-inline\">2.50\\,\\mathrm{kJ}</span>.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 31,
  "groups": [
   {
    "heading": "Integrating the chapter",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>For any thermodynamic device, use two separate ledgers.</p><p><b>Energy ledger:</b></p><span class=\"fl-display\">\\Delta U=Q-W</span><p>Energy conservation catches missing transfers and sign mistakes. It cannot alone decide feasibility.</p><p><b>Entropy ledger:</b></p><span class=\"fl-display\">\\Delta S=\\int\\frac{\\delta  Q}{T_b}+S_{\\mathrm{gen}},\\quad  S_{\\mathrm{gen}}\\ge0</span><p>The entropy ledger identifies direction, irreversibility, and performance limits. A proposal may pass the energy ledger and fail the entropy ledger, as a one-reservoir heat engine does.</p>",
    "heading": "A two-ledger method",
    "major": true
   },
   {
    "body": "<ul><li>Confirm that the working substance returns to its starting state.</li><li>List <i>Q<sub>H</sub></i>, <i>Q<sub>C</sub></i>, <i>W</i>, <i>T<sub>H</sub></i>, and <i>T<sub>C</sub></i> with declared signs.</li><li>Test <i>W=Q<sub>H</sub>-Q<sub>C</sub></i>.</li><li>Calculate actual efficiency <i>W/Q<sub>H</sub></i>.</li><li>Calculate <i>1-T<sub>C</sub>/T<sub>H</sub></i> using kelvin.</li><li>Reject any claim with actual efficiency above the Carnot limit.</li><li>Compute reservoir entropy change <i>-Q<sub>H</sub>/T<sub>H</sub>+Q<sub>C</sub>/T<sub>C</sub></i>.</li><li>For a valid real engine this total is nonnegative; it is zero only in the reversible limit.</li><li>State practical assumptions: steady reservoirs, cyclic operation, negligible matter leakage, and reliable heat measurements.</li></ul>",
    "heading": "A practical engine-audit workflow",
    "major": true
   },
   {
    "body": "<p>Read a process diagram as a sequence, not as decoration. Label each corner with enough state information to identify it, then add an arrow showing direction. On a pressure-volume graph, mark expansion legs before calculating any area; on a heat-flow diagram, mark which quantity is a positive magnitude and which signed transfer enters the first law. For every leg, write one descriptive constraint - isothermal, adiabatic, isochoric, isobaric, reversible, or irreversible - and use only equations justified by that constraint. An isothermal ideal-gas step permits <i>Δ U=0</i>, while an adiabatic step permits <i>Q=0</i>; confusing those two statements is one of the most common sources of plausible-looking wrong work.</p><p>After completing the energy calculation, repeat the cycle as an entropy audit. A reversible isotherm transfers entropy <i>Q/T</i>, a reversible adiabat transfers none, and any dissipative leg generates a positive amount. The working substance has zero net changes in <i>U</i> and <i>S</i> after a complete cycle, but the reservoirs generally do not. Keep this distinction visible. Finally, imagine shrinking the temperature and pressure differences that drive each step. If the proposed limiting cycle does not approach zero entropy generation, it is not reversible even if its graph is smooth. This diagram-reading routine turns qualitative arrows into a checkable physical argument.</p>",
    "heading": "How to study a thermodynamic process diagram",
    "major": true
   },
   {
    "body": "<p>Use a broad rubber band, a small hanging load, a temperature sensor, and eye protection. First hold the band lightly against a temperature probe, stretch it rapidly, and record the transient temperature change. Let it equilibrate while stretched, then allow rapid contraction and record cooling. In a second setup, hold a fixed load and warm the stretched band gently from a safe distance; measure length change.</p><p>Controls include an unstretched band exposed to the same warm air, repeated cycles at matched initial temperature, and correction for sensor response time. The experiment is qualitative unless heat capacity, strain rate, hysteresis, and heat loss are modeled. It nevertheless demonstrates paired thermoelastic effects: mechanical work changes thermal state, and temperature changes mechanical tension. Do not infer Carnot efficiency from this simple demonstration.</p>",
    "heading": "Experimental investigation 1 - Rubber thermomechanics",
    "major": true
   },
   {
    "body": "<p>A small safe demonstration engine can be supplied by an electric heater and made to lift a mass. Measure electrical input energy <i>Q<sub>in</sub> ≈ VIΔ t</i>, useful gravitational work <i>mgh</i>, and hot/cold temperatures. The crude measured efficiency is <i>mgh/(VIΔ t)</i>. Compare it with the Carnot ceiling.</p><p>Systematic limitations dominate: heater losses bypass the working substance, temperatures vary spatially, friction dissipates work, and not all shaft work reaches the lifted mass. The Carnot comparison remains valid only if <i>T<sub>H</sub></i> and <i>T<sub>C</sub></i> represent the temperatures at which heat actually crosses the engine boundary. A measured value above the limit is evidence of an incomplete boundary or measurement error, not a thermodynamic breakthrough.</p>",
    "heading": "Experimental investigation 2 - Estimating an engine efficiency",
    "major": true
   },
   {
    "body": "<p>Mix known masses of warm and cool water in an insulated calorimeter. With constant heat capacity <i>c</i> and negligible calorimeter heat capacity, predict final temperature from energy conservation. Then calculate</p><span class=\"fl-display\">\\Delta S=m_Hc\\ln\\left(\\frac{T_f}{T_H}\\right)+m_Cc\\ln\\left(\\frac{T_f}{T_C}\\right)</span><p>The first term is negative and the second positive; their sum should be positive. Repeat with smaller initial temperature differences. The generated entropy should decrease toward zero as the difference shrinks. Account for calorimeter heat capacity and heat loss if quantitative agreement is desired.</p>",
    "heading": "Experimental investigation 3 - Entropy generation in mixing water",
    "major": true
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 33,
  "groups": [
   {
    "body": "<p><b>Repair.</b> Internal energy is a state property. Heat is energy in transit because of thermal interaction. After transfer, the energy contributes to internal energy or work; it is not labeled permanently as \"heat.\"</p>",
    "heading": "Misconception 1: Heat is internal energy stored in a body",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> They use different definitions of <i>W</i>. The plus form usually defines work done on the system; the minus form here defines work done by the system. Declare the convention.</p>",
    "heading": "Misconception 2: Δ U=Q+W and Δ U=Q-W conflict",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Adiabatic means <i>Q=0</i>. Expansion can cool and compression can warm because work changes internal energy. Isothermal means constant temperature.</p>",
    "heading": "Misconception 3: An adiabatic process has constant temperature",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Slowness can reduce finite imbalances, but friction, viscosity, resistance, or mixing still generate entropy. Reversibility requires no dissipative effects and infinitesimal driving differences.</p>",
    "heading": "Misconception 4: A slow process is automatically reversible",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Energy is conserved. Irreversibility generates entropy and reduces the ability to convert energy into organized work relative to an environment.</p>",
    "heading": "Misconception 5: The second law says energy is lost",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> A refrigerator moves heat and consumes work. The desired moved heat can exceed work input; the hot-side energy still equals cold-side heat plus work.</p>",
    "heading": "Misconception 6: A coefficient of performance above one violates conservation",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It is maximally efficient for specified reservoir temperatures. It must reject heat unless the cold reservoir is at absolute zero.</p>",
    "heading": "Misconception 7: A reversible engine is perfectly efficient",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Temperature ratios require an absolute scale. Convert to kelvin first.</p>",
    "heading": "Misconception 8: Celsius temperatures may be used in the Carnot formula",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> <i>dS=δ Q<sub>rev</sub>/T</i> defines state change along a reversible comparison path. An irreversible insulated expansion has <i>Q=0</i> but positive <i>Δ S</i>.</p>",
    "heading": "Misconception 9: Entropy change is always Q/T along the actual path",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> A subsystem can lose entropy. The total entropy of an isolated composite cannot decrease.</p>",
    "heading": "Misconception 10: Entropy of every subsystem must increase",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Disorder can be a mnemonic in some examples but is not a quantitative definition. Thermodynamically, entropy is the state function defined by reversible heat over absolute temperature; statistically, it relates to accessible microstates.</p>",
    "heading": "Misconception 11: Entropy is exactly \"disorder\"",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It is an upper bound. Real performance depends on heat-transfer rates, materials, geometry, friction, combustion, leakage, and finite-time constraints.</p>",
    "heading": "Misconception 12: Carnot efficiency predicts real engine performance",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> A reversible engine can transfer heat and produce work while total entropy remains unchanged. Zero generation means every change could be reversed without a residual record.</p>",
    "heading": "Misconception 13: Zero total entropy change implies nothing happened",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The careful reference is a perfect crystal with a unique ground state. Residual disorder can produce residual entropy.</p>",
    "heading": "Misconception 14: The third law simply says every material has zero entropy at zero kelvin",
    "kind": "alert"
   },
   {
    "body": "<ul><li>Thermodynamics constrains macroscopic properties without requiring a detailed molecular calculation.</li><li>Internal energy is a state function; heat and work are path-dependent energy transfers.</li><li>With work positive by the system, the first law is <i>Δ U=Q-W</i>.</li><li>For quasistatic pressure-volume work, <i>W=∫ p dV</i>; a cycle's net work is its signed enclosed area.</li><li>A cyclic engine obeys <i>W=Q<sub>H</sub>-Q<sub>C</sub></i>.</li><li>The second law forbids a cyclic device whose only effect is complete conversion of heat from one reservoir into work.</li><li>The equivalent Clausius statement forbids spontaneous cold-to-hot heat flow.</li><li>Reversibility requires infinitesimal driving differences and no dissipation.</li><li>A Carnot cycle contains two reversible isotherms and two reversible adiabats.</li><li>No engine between fixed reservoirs can outperform a reversible engine.</li><li>All reversible engines between the same temperatures have the same efficiency.</li><li>For a reversible engine, <i>Q<sub>H</sub>/T<sub>H</sub>=Q<sub>C</sub>/T<sub>C</sub></i>.</li><li>The Carnot limit is <i>1-T<sub>C</sub>/T<sub>H</sub></i> with absolute temperatures.</li><li>Reversible engine heat ratios define a substance-independent thermodynamic temperature scale.</li><li>Entropy is a state function with <i>dS=δ Q<sub>rev</sub>/T</i>.</li><li>Reversible total entropy change is zero; irreversible total entropy change is positive.</li><li>Entropy can be transferred with heat and generated by friction, mixing, and finite-gradient transport.</li><li>Ideal-gas entropy depends logarithmically on temperature and volume.</li><li>The third law supplies an absolute reference under appropriate ground-state assumptions.</li><li>A complete feasibility test uses both an energy ledger and an entropy ledger.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "heading": "Formula sheet",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<span class=\"fl-display\">\\Delta U=Q-W,\\quad \\delta  W=p\\,dV,\\quad  W=\\int p\\,dV</span><p>For a cycle,</p><span class=\"fl-display\">\\Delta U=0,\\quad  Q_{\\mathrm{net}}=W_{\\mathrm{net}}</span>",
    "heading": "First law and work",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">W=Q_H-Q_C,\\quad \\eta=\\frac W{Q_H}=1-\\frac{Q_C}{Q_H}</span>",
    "heading": "Heat engines",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\frac{Q_H}{T_H}=\\frac{Q_C}{T_C},\\quad \\eta_C=1-\\frac{T_C}{T_H}</span>",
    "heading": "Reversible engines",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">\\mathrm{COP}_R=\\frac{Q_C}{W_{\\mathrm{in}}},\\quad \\mathrm{COP}_{HP}=\\frac{Q_H}{W_{\\mathrm{in}}}=\\mathrm{COP}_R+1</span><span class=\"fl-display\">\\mathrm{COP}_{R,\\mathrm{rev}}=\\frac{T_C}{T_H-T_C},\\quad \\mathrm{COP}_{HP,\\mathrm{rev}}=\\frac{T_H}{T_H-T_C}</span>",
    "heading": "Refrigerators and heat pumps",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">pV=nRT,\\quad  W_{\\mathrm{iso}}=nRT\\ln\\left(\\frac{V_2}{V_1}\\right)</span><span class=\"fl-display\">pV^\\gamma =\\text{constant},\\quad  TV^{\\gamma -1}=\\text{constant}</span><p>for a reversible adiabat with constant heat capacities.</p>",
    "heading": "Ideal-gas reversible paths",
    "major": true
   },
   {
    "body": "<span class=\"fl-display\">dS=\\frac{\\delta  Q_{\\mathrm{rev}}}T,\\quad \\Delta S=\\int_1^2\\frac{\\delta  Q_{\\mathrm{rev}}}T</span><span class=\"fl-display\">\\Delta S_{\\mathrm{system}}=\\int\\frac{\\delta  Q}{T_b}+S_{\\mathrm{gen}},\\quad  S_{\\mathrm{gen}}\\ge0</span><p>For ideal gases,</p><span class=\"fl-display\">\\Delta S=nC_V\\ln\\left(\\frac{T_2}{T_1}\\right)+nR\\ln\\left(\\frac{V_2}{V_1}\\right)</span><p>For heat <i>Q</i> flowing from <i>T<sub>H</sub></i> to <i>T<sub>C</sub></i>,</p><span class=\"fl-display\">\\Delta S_{\\mathrm{total}}=Q\\left(\\frac1{T_C}-\\frac1{T_H}\\right)</span>",
    "heading": "Entropy",
    "major": true
   },
   {
    "body": "<p><b>Absolute temperature:</b> Substance-independent thermodynamic temperature measured from absolute zero.</p><p><b>Adiabatic process:</b> A process with no heat transfer across the chosen boundary.</p><p><b>Carnot cycle:</b> Reversible cycle formed by two isotherms and two adiabats.</p><p><b>Clausius statement:</b> Heat does not flow from cold to hot with no other net effect.</p><p><b>Coefficient of performance:</b> Desired heat moved divided by required work for a refrigerator or heat pump.</p><p><b>Cyclic process:</b> A sequence returning the working substance to its initial state.</p><p><b>Entropy:</b> State function defined through reversible heat divided by absolute temperature.</p><p><b>Entropy generation:</b> Nonnegative entropy created by irreversibility.</p><p><b>Equation of state:</b> Relation among equilibrium properties such as pressure, volume, and temperature.</p><p><b>First law:</b> Conservation of energy applied to heat, work, and stored energy.</p><p><b>Heat:</b> Energy transfer associated with thermal interaction, not a stored substance.</p><p><b>Heat engine:</b> Cyclic device that absorbs heat, produces work, and rejects remaining heat.</p><p><b>Internal energy:</b> Microscopic energy stored in a system, defined as a state function.</p><p><b>Irreversible process:</b> A process that cannot restore system and surroundings through infinitesimal reversal and that generates entropy.</p><p><b>Isothermal process:</b> A process at constant temperature.</p><p><b>Kelvin-Planck statement:</b> No cyclic device can turn heat from one reservoir completely into work as its only net effect.</p><p><b>Quasistatic process:</b> A sufficiently slow process passing through states close to equilibrium.</p><p><b>Reservoir:</b> Large ideal body that exchanges heat while maintaining nearly constant temperature.</p><p><b>Reversible process:</b> Ideal zero-entropy-generation limit reversible by infinitesimal changes.</p><p><b>Second law:</b> Directional restriction that rules out one-reservoir cyclic heat-to-work conversion and requires nonnegative entropy generation.</p><p><b>State function:</b> Property whose change depends only on initial and final states.</p><p><b>Thermal efficiency:</b> Work output divided by hot-reservoir heat input.</p><p><b>Third law:</b> Low-temperature principle providing an absolute entropy reference for an ideal perfect crystal.</p><p><b>Work:</b> Organized energy transfer associated with generalized force and displacement.</p>",
    "heading": "Glossary"
   }
  ]
 }
]);
