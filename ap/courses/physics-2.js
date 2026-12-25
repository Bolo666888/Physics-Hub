
addLessons('physics-2', 9, String.raw`
# Molecules, temperature and the ideal gas law
A sealed tire supports a car even though individual air molecules are tiny. Each time a molecule bounces off the rubber, its momentum changes. The many small impulses add up to a measurable force.
^ Averaging a square and squaring an average
Imagine four particles traveling along a line with velocities $-4,-2,+2,+4$ m/s. Their signed velocities average to zero. Their speeds average to 3 m/s. The root-mean-square speed is a third quantity. Square each velocity first, average the results and then take the positive root.
= v_{\rm rms}=\sqrt{\frac{16+4+4+16}{4}}=\sqrt{10}\ \mathrm{m/s}
That is about 3.16 m/s. The faster particles have a bigger effect on a mean square because their contributions grow quadratically. The energy of a particle moving at the rms speed equals the mean kinetic energy of these equal-mass particles.
## Build a model for pressure
An ideal gas consists of particles whose own volume is negligible compared with the container. They move freely between brief elastic collisions. In equilibrium with no bulk flow the random velocities have no preferred direction. This works best at low density and well above the condensation temperature.
Imagine one particle of mass $m$ moving in a cube of side $L$. At a wall perpendicular to $x$, its $x$ momentum reverses. The impulse delivered to that wall has magnitude $2m|v_x|$. The round trip to the opposite wall and back takes $2L/|v_x|$ in the simple free-flight model.
= F_{\rm avg}=\frac{2m|v_x|}{2L/|v_x|}=\frac{mv_x^2}{L}
Divide by wall area $L^2$ and add $N$ particles. Since random motion is equally distributed over three axes, the mean squared $x$ component is one third of the mean squared speed.
= PV=Nm\overline{v_x^2}=\tfrac13 Nm\overline{v^2}
## Connect the model to a thermometer
Experiments on dilute gases establish $PV=Nk_BT=nRT$. Here $N$ counts particles and $n$ counts moles. One mole contains $N_A\approx6.02\times10^{23}$ particles. With $k_B\approx1.38\times10^{-23}$ J/K the product $N_A k_B=R\approx8.31$ J/(mol·K). Use absolute pressure in Pa, volume in m³ and temperature in kelvin, $T=T_{\rm Celsius}+273.15$.
Equate the microscopic expression with the measured gas law. Dividing by $N$ gives the temperature interpretation.
= \overline K_{\rm trans}=\tfrac12m\overline{v^2}=\tfrac32 k_BT,\qquad v_{\rm rms}=\sqrt{\frac{3k_BT}{m}}
The root-mean-square speed uses the mean of the squares. The average velocity vector of a still gas is zero even when this speed is enormous. In a hotter sample the distribution broadens and shifts toward higher speeds. A few particles in the cooler sample can still outrun particles in the hotter sample.
~ molecules
## Move between a molecule and a mole
The symbols $m$ and $M$ often describe very different amounts of matter. Here $m$ is the mass of **one molecule** in kilograms and $M=N_A m$ is molar mass in kg/mol. In the formula for rms speed, multiply numerator and denominator inside the square root by $N_A$. The result is
= v_{\rm rms}=\sqrt{\frac{3RT}{M}}.
For nitrogen gas, use $M=0.028$ kg/mol at 300 K to get about 517 m/s. This is a typical molecular speed. Gas in a still room can have an enormous number of molecules moving in opposite directions with essentially zero net momentum.
Individual gas species share the container volume. Each contributes pressure $P_j=N_j k_BT/V$ through its own wall collisions in an ideal mixture. Adding these contributions gives the total pressure. A species comprising one fifth of the molecules contributes one fifth of that pressure, regardless of its molecular mass.
## Distinguish temperature from total energy
For a monatomic ideal gas, random translational motion accounts for the thermal internal energy, so $U=\tfrac32 Nk_BT=\tfrac32 PV$ with a convenient zero. More particles at the same temperature give greater total energy. Molecules with rotational or vibrational motion can store additional energy. The average translational energy still depends only on temperature.
@ A warm tire with a slow leak
A rigid model tire reads 200 kPa above atmospheric pressure at 300 K. After warming to 330 K it reads 215 kPa above atmospheric pressure. If atmospheric pressure is 100 kPa throughout, what fraction of the gas escaped?
Molecular collisions produce the entire pressure on the inside wall. The gauge reports how much that exceeds the pressure outside. Recover absolute pressures before comparing particle counts.
**Predict a sealed tire.** Initially the absolute pressure is $200+100=300$ kPa. At fixed volume and fixed particle count, warming from 300 to 330 K should raise it to 330 kPa. The observed absolute pressure is only 315 kPa.
**Let particle count vary.** Solve $PV=Nk_BT$ for $N$. In the ratio the fixed volume and Boltzmann constant cancel.
= \frac{N_f}{N_i}=\frac{P_f}{P_i}\frac{T_i}{T_f}
= \frac{N_f}{N_i}=\frac{315}{300}\frac{300}{330}\approx0.955
About **4.5 percent** escaped. The measured pressure rose despite the leak because hotter molecules deliver more momentum per collision and hit the wall more frequently. The measured rise was smaller than a sealed sample would produce. This conclusion relies on the stated constant volume.
? Gas A contains particles four times as massive as gas B. They reach the same temperature. Compare translational energies and rms speeds. | Each particle has mean translational energy $\tfrac32k_BT$ in its own gas, so these are equal. Since $v_{\rm rms}$ scales as $1/\sqrt m$, the heavier particles have half the rms speed. Total energies also depend on how many particles each sample contains.

# Gas processes and pressure–volume diagrams
A state of a fixed sample can be specified by two independent values among pressure, volume and temperature. A process is the path the gas takes between states. The distinction matters because several routes can connect the same endpoints.
^ Reading energy from pressure and volume units
Each rectangle on a pressure–volume graph has an area in pressure units times volume units. One kilopascal is $10^3$ Pa and one liter is $10^{-3}$ m³. Their powers of ten cancel.
= 1\ \mathrm{kPa\,L}=1\ \mathrm{Pa\,m^3}
= 1\ \frac{\mathrm N}{\mathrm{m^2}}\mathrm{m^3}=1\ \mathrm J
A horizontal path from 3 L to 5 L at 120 kPa represents $120(5-3)=240$ J of work by the gas. If the horizontal axis had been in m³, the same numerical labels would have represented a thousand times as much work.
## Locate and compare states
On a $P$ versus $V$ graph, volume is horizontal and pressure is vertical. Each point represents an equilibrium state. For a fixed number of particles, $T=PV/(nR)$. Compare temperatures by comparing the areas of rectangles extending from the origin to each point. A hotter isotherm lies above a cooler one at equal volume.
= \frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2}
If pressure doubles while volume falls to three quarters of its original value, temperature becomes $2(3/4)=1.5$ times as large on the Kelvin scale. If a valve lets molecules escape, go back to $PV=Nk_BT$ and include the change in $N$.
## Identify what the apparatus holds fixed
A rigid tank gives an **isochoric** path, a vertical line. No volume change occurs. Raising $T$ raises $P$ in direct proportion. A frictionless piston under a constant load in slow mechanical balance gives an **isobaric** path, a horizontal line. Its pressure is set by the pressure above the piston plus the load divided by the piston area.
An **isothermal** process keeps temperature constant. Good thermal contact with a large bath and slow motion can achieve this. Then $PV$ is constant and doubling volume halves pressure. An **adiabatic** process transfers no energy by heating. Insulation or a short duration can approximate this. A gas doing work in an insulated expansion cools, so its pressure drops faster than on the isotherm from the same point.
~ gas
## Read the work from the path
At a moving piston of area $A$, force is $PA$ when the gas stays very close to mechanical equilibrium. A displacement $\Delta x$ changes volume by $A\Delta x$. Thus at constant pressure $W_{\rm by}=PA\Delta x=P\Delta V$. For changing pressure, add thin strips of signed area under the curve. Expansion gives positive work by the gas and compression negative.
A straight path from 100 kPa and 1 L to 300 kPa and 3 L gives a trapezoid of area $(100+300)(3-1)/2=400$ J. One kPa·L is one joule.
## Estimate an area under a curved path
A gas expands isothermally from 1 L at 300 kPa to 2 L. The pressure drops to 150 kPa. Divide the interval at 1.5 L, where the pressure is $300/1.5=200$ kPa. Approximate each half by a straight segment. Using kPa and liters, the two trapezoids give
= W_{\rm by}\approx\tfrac12(300+200)(0.5)+\tfrac12(200+150)(0.5)
This estimates 212.5 J. A single straight line between the endpoints would give 225 J. The isothermal curve bends upward, so both straight-line estimates lie above the curve. Finer strips reduce the overestimate, approaching about 208 J. The reverse path requires about 208 J of work **on** the gas.
@ Which path does more work?
An ideal gas goes from 2 L at 300 kPa to 6 L at 100 kPa. In one slow process the pressure falls in a straight line on a pressure–volume graph. In a second it first falls at fixed volume, then the gas expands at 100 kPa. Compare the work done by the gas and the endpoint temperatures.
Label the two endpoints on a graph. Use the area under each path for work, and the product of the two coordinates at each endpoint for temperature.
**Start with the piston.** During a small displacement, pressure times area gives force and area times distance gives the volume swept out. Therefore the work is the sum of the pressure times each small increase of volume.
**Compare the areas.** The straight line forms a trapezoid of mean height 200 kPa. The second path’s vertical part has zero width and its horizontal part gives a rectangle.
= W_1=\tfrac12{(300+100)(6-2)}=800\ \mathrm J
= W_2=100(6-2)=400\ \mathrm J
Here $1\ \mathrm{kPa\,L}=10^3\ \mathrm{Pa}\cdot10^{-3}\ \mathrm{m^3}=1$ J. The first path does twice as much work because the expansion happens under greater pressure.
**Inspect the states.** Both endpoints have $PV=600$ J. For a fixed amount of ideal gas $T=PV/(nR)$, so the final and initial temperatures are equal on both paths. That equality alone does not guarantee a constant temperature throughout either path.
? Two gases undergo the same volume increase from the same state. One is heated to maintain constant pressure, the other stays at constant temperature. Which does more work? | The constant-pressure path lies above the falling isotherm throughout the expansion after the initial point. It therefore has a larger area under it. The heated gas does more work on the surroundings.

# Thermal equilibrium, heat and calorimetry
Place a warm metal spoon in cool water. Energy passes from the warmer material to the cooler one until their temperatures match. The final temperature depends on the amount of each substance and on how much energy it takes to change its temperature.
^ Solving for a shared final temperature
Suppose one object releases 3 J per degree it cools, while another absorbs 2 J per degree it warms. They start at 70 °C and 20 °C. For a final temperature $T$ between those values, both temperature-change magnitudes below are positive.
= 3(70-T)=2(T-20)
Expand the brackets to get $210-3T=2T-40$. Put the terms containing $T$ on one side by adding $3T$ to each side. Add 40 to get $250=5T$, or $T=50^\circ\mathrm C$. The hotter body releases $3(20)=60$ J and the cooler one absorbs $2(30)=60$ J. This check assumes no other energy transfer or change of phase.
## Choose a boundary
**Heat** $Q$ describes energy transferred because of a temperature difference. Internal energy describes microscopic energy stored in a system. Temperature is a state variable that indicates which direction heat will flow if thermal contact is allowed. Two objects in thermal equilibrium exchange no net heat even though their molecules still collide.
The zeroth law makes thermometers useful. If two samples are separately in thermal equilibrium with the same thermometer at the same reading, they are in thermal equilibrium with each other. A conducting divider permits heat transfer. A rigid divider prevents volume exchange. A movable divider can allow work as well. Equal temperatures do not by themselves require equal pressures or densities.
## Relate energy to a temperature change
For a solid or liquid with negligible mechanical work, no phase change and approximately constant specific heat $c$, measurements give
= Q=mc(T_f-T_i).
The product $mc$ is its heat capacity in J/K. A negative $Q$ means energy leaves the sample. Celsius and kelvin temperature differences have the same numerical value. During a phase change at fixed pressure, energy can change molecular arrangements while temperature remains constant. Use $|Q|=mL$ for a complete change with latent heat $L$.
## Read a heating curve
Supply a sample with constant thermal power $P$. In time $\Delta t$ the sample absorbs $P\Delta t$ if there are no losses. During a sloping section of a temperature–time graph, equate this to $mc\Delta T$.
= \frac{\Delta T}{\Delta t}=\frac{P}{mc}
For one sample at fixed power, a steeper segment means a smaller heat capacity. On a flat section corresponding to melting or boiling, temperature stays fixed while the input changes the relative amounts of the phases. If the whole sample changes phase, $P\Delta t=mL$.
For example, a 200 W heater supplies 60 kJ during a five-minute plateau. A 0.20 kg sample changing phase throughout that interval has $L=60{,}000/0.20=300{,}000$ J/kg. Any energy lost to the surroundings would make that estimate too high.
## Predict a mixture’s temperature
Put a 0.20 kg metal block at 100°C into 0.10 kg of water at 20°C. Let $c_m=450$ and $c_w=4200$ J/(kg·K). Assume an insulated cup with negligible heat capacity. Since the energy lost by one is gained by the other,
= 90(T_f-100)+420(T_f-20)=0.
Solving gives $T_f=17400/510\approx34.1^\circ\mathrm C$. The result lies closer to the initial water temperature because water contributes the larger heat capacity. A real cup that warms also takes energy. Add its $C_{\rm cup}\Delta T$ to the balance.
> If ice is initially present, first test whether the available energy can warm it to the melting temperature and melt all of it. A final mixture of ice and water can stay at 0°C at atmospheric pressure.
~ mixing
@ Will all the ice melt?
An insulated cup contains 0.20 kg of water at 30°C. Add 0.10 kg of ice at 0°C. Use $c_w=4200\ \mathrm{J/(kg\,K)}$ and $L_f=334{,}000\ \mathrm{J/kg}$. Find the final temperature and remaining ice mass at atmospheric pressure. Ignore the cup’s own heat capacity.
Before solving for a temperature above freezing, compare the energy available as the water cools to 0°C with the cost of melting all the ice.
**Find the most the warm water can supply before reaching freezing.** Cooling it by 30 K releases
= Q_{\rm available}=(0.20)(4200)(30)=25{,}200\ \mathrm J
The ice starts at its melting point, so no preliminary warming is needed. Melting the full sample would require $0.10(334{,}000)=33{,}400$ J. The water cannot supply that much.
**Use the phase-change condition.** When ice and liquid water coexist in equilibrium at this pressure, the temperature is **0°C**. The released energy goes into rearranging molecules during melting. Find the amount that can change phase.
= m_{\rm melt}=\frac{Q_{\rm available}}{L_f}\approx0.0754\ \mathrm{kg}
There are about **24.6 g of ice left** and 275.4 g of liquid water. The masses still add to 300 g. If the available energy had exceeded 33,400 J, the surplus would warm all the liquid, including the melted ice.
? Two rigid sealed vessels have equal numbers of monatomic ideal-gas particles at 300 K and 500 K. They are insulated from the room but exchange heat with each other. What is the final temperature? | Neither vessel changes volume. Their combined internal energy is conserved and each has the same heat capacity $\tfrac32 Nk_B$. Thus $300+500=2T_f$ and $T_f=400$ K. Different fixed volumes could still give different final pressures.

# The first law and energy in a cycle
A gas can warm up when compressed even if perfectly insulated. Compression transfers energy by mechanical work. An energy balance must include both ways energy can cross the system boundary.
^ Changing a sign convention
A quantity measured positive in one direction can be described as negative in the reverse direction. If a gas does $+45$ J of work on a piston, the piston does $-45$ J of work on the gas. Write the conversion once.
= W_{\rm on}=-W_{\rm by}
Then $Q-W_{\rm by}$ and $Q+W_{\rm on}$ are the same energy balance. For 70 J of heating, each gives 25 J. If the piston compresses the gas and supplies 45 J while 70 J still enters by heating, the internal energy rises by 115 J. The sign changes with the physical direction of transfer.
## Set the signs before calculating
Choose the gas as the system. Let $Q$ be positive for energy entering by heating, $W_{\rm on}$ positive for work done on the gas and $W_{\rm by}=-W_{\rm on}$ positive for work done by the gas. Conservation gives the first law for a closed gas with negligible bulk motion and height change.
= \Delta U=Q+W_{\rm on}=Q-W_{\rm by}
When 400 J enters by heating and the gas expands doing 150 J, $U$ rises by 250 J. When 150 J of work compresses an insulated sample, $Q=0$ and $U$ rises by 150 J. A temperature increase alone does not reveal which transfer occurred.
## Use the constraints
For an ideal gas $U$ depends only on temperature at fixed particle number. In an isothermal expansion $\Delta U=0$, so $Q=W_{\rm by}>0$. In a rigid container volume work is zero, so $\Delta U=Q$ if no other work occurs. In an adiabatic expansion $Q=0$, so work supplied by the gas reduces internal energy.
For a monatomic ideal gas, two equilibrium endpoints determine $\Delta U=\tfrac32(P_fV_f-P_iV_i)$. To find work for a slow process use the actual area under its path. For rapid expansion against a specified constant external pressure use $W_{\rm by}=P_{\rm ext}\Delta V$. In free expansion into vacuum this work is zero. An insulated ideal gas then keeps its temperature even as its volume increases.
## Why heat capacity depends on the path
Raise $n$ moles of monatomic ideal gas by $\Delta T$ without changing the particle number. The internal energy increase is $\tfrac32nR\Delta T$. In a rigid container there is no piston work, so heating supplies just this amount. At constant pressure, the gas law gives $P\Delta V=nR\Delta T$. Heating must supply both the internal increase and this expansion work.
= Q_V=\tfrac32 nR\Delta T,\qquad Q_P=\tfrac52 nR\Delta T
For one mole warmed by 10 K, the two transfers are about 125 J and 208 J. The difference of 83 J moves the piston. The heat required per mole per kelvin is called **molar heat capacity**. These values assume only translational modes store thermal energy and volume work is the only work transfer.
## Close the loop
A cycle returns to its initial state, so the net change in internal energy is zero and $Q_{\rm net}=W_{\rm by,net}$. Subtract compression area from expansion area. A clockwise loop gives positive net work by the gas. A counterclockwise loop requires net work input.
A rectangular cycle expands from 1 L to 4 L at 300 kPa and compresses back at 100 kPa. The vertical legs contribute zero work. Expansion gives $+900$ J and compression $-300$ J, leaving 600 J supplied to the surroundings. A net 600 J of heat must enter over the cycle.
~ cycle
@ Follow the energy through a triangular cycle
A monatomic ideal gas follows three slow steps. At 2 L its pressure rises from 100 to 300 kPa. It then moves along a straight line to 4 L at 100 kPa. A constant-pressure compression closes the loop. How much heat enters or leaves on each leg? Find the net work by the gas.
Name the three corners A, B and C. Calculate $PV$ at each before looking at area under each leg. Keep work by the gas positive on expansion.
**Find the stored energies.** The products $PV$ at A, B and C are 200, 600 and 400 J. Multiplying each by $3/2$ gives the monatomic gas energies 300, 900 and 600 J. The first law in our convention is $Q=\Delta U+W_{\rm by}$.
**A to B.** At fixed volume there is no work. Internal energy rises by 600 J, so **600 J enters**.
**B to C.** Under the sloping line, mean pressure 200 kPa times a 2 L expansion gives 400 J of work. Internal energy falls by 300 J, so **100 J enters**. A gas can cool while receiving heat if it does enough work.
**C to A.** Compression gives $W_{\rm by}=100(2-4)=-200$ J. Internal energy falls by 300 J, so $Q=-500$ J. **500 J leaves**.
= W_{\rm net}=0+400-200=200\ \mathrm J
The net heat is also $600+100-500=200$ J. This matches the enclosed triangular area and a return to the original internal energy.
? A monatomic gas moves along two different paths between the same endpoints. Path A requires 120 J more work by the gas. How do the heats compare? | Both paths have the same $\Delta U$ because the endpoint states match. Rearranging gives $Q=\Delta U+W_{\rm by}$. Path A must receive 120 J more net heat. Heat and work depend on the path even though internal energy is a state variable.

# Conduction, convection and radiation
A metal handle and wooden handle in the same room can have the same temperature while feeling different. Your hand initially transfers energy into the metal more rapidly. Rate of transfer is distinct from the total energy exchanged.
^ Recognizing when ratios multiply
If a heat-transfer rate is proportional to area and temperature difference and inversely proportional to thickness, divide the new expression by the old one. With the material fixed, its conductivity cancels.
= \frac{P_2}{P_1}=\frac{A_2}{A_1}\frac{\Delta T_2}{\Delta T_1}\frac{L_1}{L_2}
Twice the area, three times the thickness and half the temperature difference give a rate factor $2(1/2)(1/3)=1/3$. Treat each change separately before multiplying. A change in the radius of a circular rod affects area through the **square** of the radius ratio.
## Model conduction
In a stationary material, collisions, atomic vibrations and mobile electrons transfer energy between neighboring regions. For a uniform slab in steady state, doubling the cross-sectional area doubles the number of parallel routes for transfer. Doubling thickness at fixed end temperatures halves the temperature drop per meter. For approximately constant thermal conductivity $\kappa$,
= \frac{Q}{\Delta t}=\kappa A\frac{T_{\rm hot}-T_{\rm cold}}{L}.
Conductivity is measured in W/(m·K). A 0.10 m slab of area 2.0 m² and conductivity 0.040 W/(m·K) with a 20 K temperature difference transmits 16 W, or 960 J per minute. This calculation assumes steady end temperatures and negligible loss from the sides.
## Put layers together
In series the same power passes through each layer once the interface stops warming. Write $\Delta T=P_{\rm thermal}L/(\kappa A)$ for each layer and add temperature drops. Each $L/(\kappa A)$ acts as a thermal resistance. The largest resistance accounts for the greatest temperature drop. In side-by-side paths the temperature differences match and the powers add.
A test of conductivity can use an electrically heated end, a cooled end and insulated sides. After temperatures settle, plot transmitted power against $\Delta T/L$ for fixed $A$. Slope divided by area estimates $\kappa$. Energy leaking sideways makes the input heater power an overestimate of the power conducted along the entire rod.
~ conduction
## Recognize two other mechanisms
**Convection** transports energy with moving fluid. A warmed portion may expand, become less dense and rise while cooler material descends. A fan or pump can drive forced convection. A vacuum gap suppresses conduction through gas and convection.
**Radiation** transfers energy through electromagnetic waves, including across empty space. A surface of emissivity $\epsilon$ in a large uniform enclosure has net outward radiative power approximately $\epsilon\sigma A(T^4-T_{\rm room}^4)$ with absolute temperatures. Both surfaces radiate even when their net exchange vanishes. Reflective coatings can reduce exchange.
## Decide which mechanism sets the rate
Imagine warm liquid in a closed, double-walled vessel. A vacuum between walls removes the moving gas that could carry energy. A thin solid connection at the neck can still conduct energy. Radiation still crosses the gap. The remaining paths operate simultaneously, so their transfer rates add.
For a quantitative radiation check, let the object be at 400 K in a 300 K enclosure. The net outward rate is smaller than its gross emission by the absorbed input. Divide the net rate by $\epsilon\sigma A(400)^4$ to obtain $1-(300/400)^4\approx0.684$. About 68% of the gross emitted power is lost on net. Using Celsius in either fourth power would give an incorrect ratio.
@ Find the temperature between two layers
A 2.0 m² wall has a 4.0 cm inner layer of conductivity 0.20 W/(m·K) and a 6.0 cm outer layer of conductivity 0.10 W/(m·K). The inner face is at 30°C and the outer face at 6°C. Find the steady power conducted and the interface temperature. Assume perfect contact and no edge losses.
The interface has stopped warming or cooling. Each second, the same amount of energy must arrive from the inner layer and leave through the outer layer.
**Translate each layer into a temperature drop.** If $P=\kappa A\Delta T/L$, then $\Delta T=P[L/(\kappa A)]$. The factor in brackets tells how many kelvin are needed to drive each watt.
= R_1=\frac{0.040}{0.20(2.0)}=0.10\ \mathrm{K/W}
= R_2=\frac{0.060}{0.10(2.0)}=0.30\ \mathrm{K/W}
**Share the total drop.** The two drops sum to 24 K. The common power is therefore
= P=\frac{24}{0.10+0.30}=60\ \mathrm W
Across the first layer the drop is $60(0.10)=6$ K, putting the interface at **24°C**. Across the second it is $60(0.30)=18$ K, bringing the temperature down to 6°C as required. The thicker, less conductive layer needs the larger temperature difference to carry the same power.
? Two rods of the same material and length join the same hot and cold baths in parallel. One has twice the radius. How does the total rate compare with the thinner rod alone? | Cross-sectional area scales with radius squared. The thick rod carries four times the thin rod’s power. The two rates add to five times that of the thin rod. The bath temperatures must stay fixed for this comparison.

# Entropy, irreversibility and heat engines
An ice cube melts in a warm room. A puddle does not ordinarily pull heat from a cooler patch of air and reassemble into an ice cube while warming the rest of the room. Energy accounting alone cannot select the spontaneous direction. Entropy provides that additional test.
^ Counting arrangements and taking a logarithm
A logarithm answers a power question. For example, $\log_2 8=3$ because $2^3=8$. The natural logarithm uses the base $e\approx2.718$. If $A=e^a$ and $B=e^b$, then $AB=e^{a+b}$, giving
= \ln(AB)=\ln A+\ln B.
Suppose two independent boxes hold particles with four possible arrangements in one box and eight in the other. Each arrangement in the first can pair with every arrangement in the second, making 32 possibilities. The logarithm converts this multiplication into addition. This explains the usefulness of a logarithm in a physical quantity that adds for independent systems.
## Count microscopic possibilities
A macrostate describes a few large-scale measurements such as volume and energy. A microstate specifies microscopic particle positions and motions consistent with them. In an isolated equilibrium system, a macrostate with vastly more accessible microstates is vastly more probable. Entropy measures this multiplicity through $S=k_B\ln\Omega$ for equally probable microstates.
Remove a partition confining $N$ ideal-gas particles to half a box. Each particle now has twice the available position volume. All else equal, the number of possibilities grows by $2^N$. The entropy gain is $Nk_B\ln2$. The probability of finding all particles in the original half at a random equilibrium instant is $2^{-N}$. For a macroscopic gas it is extraordinarily small.
## Apply the second law
The total entropy of an isolated system cannot decrease in a macroscopic process. It increases in an irreversible process and stays constant in an ideal reversible one. A subsystem can lose entropy when its surroundings gain enough. For a large reservoir at constant absolute temperature $T$, heat $Q$ entering it produces $\Delta S=Q/T$.
Transfer 120 J from a 400 K reservoir to a 300 K reservoir. The hot source loses $120/400=0.30$ J/K. The cooler one gains $120/300=0.40$ J/K. The net change is $+0.10$ J/K. Reversing this transfer by itself would decrease total entropy. A refrigerator can move energy in that direction by using work and releasing additional heat.
## Set an upper limit on efficiency
A cyclic engine absorbs heat of magnitude $Q_H$ from a hot bath, does work $W$ and rejects $Q_C$ to a cold bath. Over one cycle the engine’s energy and entropy return to their initial values.
= W=Q_H-Q_C,\qquad \eta=\frac{W}{Q_H}=1-\frac{Q_C}{Q_H}
The baths must satisfy $Q_C/T_C-Q_H/T_H\geq0$. Rearranging gives $\eta\leq1-T_C/T_H$. Equality requires a reversible cycle. Real friction and finite temperature differences generate entropy and lower efficiency.
~ engineLimit
For the 500 K and 300 K baths, the hot reservoir loses $1200/500=2.4$ J/K per cycle. To offset this loss, the cold bath must gain at least $300(2.4)=720$ J. At most $1200-720=480$ J can appear as work. Raising the proposed output to 500 J keeps the energy sum correct while making the total entropy change negative.
## Run a cycle in reverse
A refrigerator removes $Q_C$ from the cooler space and uses work $W_{\rm in}$ to deliver $Q_H=Q_C+W_{\rm in}$ to the hotter room. The room’s entropy increase must at least balance the cooler space’s decrease.
= \frac{Q_C+W_{\rm in}}{T_H}\ge\frac{Q_C}{T_C}
Rearranging gives $W_{\rm in}\ge Q_C(T_H-T_C)/T_C$. A larger temperature gap makes heat removal more expensive. The ratio $Q_C/W_{\rm in}$ can exceed one because the refrigerator transports energy that was already in the cold space.
@ What is the least work a refrigerator needs?
A cyclic refrigerator removes 900 J from a 270 K compartment each cycle and releases heat to a room at 300 K. Find the least possible work input. If the actual work is 160 J, how much does total entropy change each cycle?
The refrigerator returns to its initial state. Write the entropy loss of the cool compartment and the entropy gain of the room. The room also receives the work input as part of the rejected energy.
**Conserve energy.** Let $Q_C=900$ J be removed from the cold compartment and $W$ be supplied to the device. The room receives $Q_H=Q_C+W$ because no energy accumulates inside a cyclic device.
**Apply the entropy condition.** With the refrigerator back in its starting state, only the two reservoirs have net entropy changes.
= \Delta S_{\rm total}=\frac{Q_C+W}{T_H}-\frac{Q_C}{T_C}\ge0
The least work occurs at equality, the reversible limit. Multiplying by $T_H$ and subtracting $Q_C$ gives
= W_{\min}=Q_C\left(\frac{T_H}{T_C}-1\right)=100\ \mathrm J
With actual input 160 J the room receives 1060 J. The entropy change is $1060/300-900/270=+0.20$ J/K. The positive value is consistent with irreversible operation. As the two temperatures approach each other, the ideal minimum work approaches zero.
? Could an engine take 1000 J from a 600 K bath and give 700 J of work while rejecting 300 J to a 300 K bath? | Energy balances, but the upper efficiency limit is $1-300/600=0.50$. The claimed efficiency is 0.70. The baths would change entropy by $300/300-1000/600<0$ J/K with no compensating change in the engine. The proposed cycle is impossible.
`);

addLessons('physics-2', 10, String.raw`
# Charge, Coulomb’s law and superposition
Rub two initially neutral materials together and separate them. Each can now exert an electrical force on the other. The materials exchanged charged particles. Counting what moved is the first step toward predicting the forces.
^ Scientific notation through a force calculation
Write each number as a coefficient times a power of ten. Multiply coefficients and add exponents. A microcoulomb is $10^{-6}$ C, while a nanocoulomb is $10^{-9}$ C. For two positive charges, a useful intermediate product is
= (3\times10^{-6})(4\times10^{-9})=1.2\times10^{-14}.
The coefficient 12 became 1.2, so the exponent increased by one. When squaring a separation, square the power of ten as well. For example $(2\times10^{-2})^2=4\times10^{-4}$. Dividing by this number subtracts a negative exponent. Keep the signs of the charges separate from negative exponents.
## Charge is conserved and comes in units
A proton has electric charge $+e$ and an electron has $-e$, where $e\approx1.60\times10^{-19}$ coulomb (C). Ordinary objects can gain or lose electrons. A neutral body has balanced positive and negative charge. Removing electrons leaves a positive net charge. Adding them makes it negative.
An isolated system keeps the same total signed charge. If an initially neutral pair separates and one object has $-3.2$ nC, it has gained $(3.2\times10^{-9})/e\approx2.0\times10^{10}$ electrons. The other has $+3.2$ nC. The number moved can be huge even when the charge in coulombs looks small.
## Force between two point charges
Measurements show that the magnitude of the force in vacuum is proportional to both charge magnitudes and inversely proportional to the square of the separation.
= F=k_e\frac{|q_1q_2|}{r^2},\qquad k_e\approx8.99\times10^9\ \mathrm{N\,m^2/C^2}
This empirical relation is Coulomb’s law. Like charges repel and opposite charges attract. Both objects experience equal-magnitude opposite forces even if one has much greater charge. Different masses can give different accelerations. The direction lies on the joining line. Use center-to-center distance for spherically symmetric, nonoverlapping charge distributions.
~ coulomb
## Test the inverse square experimentally
Imagine keeping the two charges fixed in magnitude and measuring the force at several center separations. If doubling $r$ quarters $F$, then multiplying the new force by the new squared distance should undo the change. For each reading calculate $1/r^2$. A graph of $F$ against $1/r^2$ should be a straight line with slope $k_e|q_1q_2|$.
For $+2$ μC and $-1$ μC at 1.0 m, convert each microcoulomb to $10^{-6}$ C. Their product in magnitude is $2\times10^{-12}$ C². The predicted force is about $0.018$ N. At 0.50 m it is about $0.072$ N. Keep the charged spheres small compared with the separation, as nearby conducting spheres can redistribute their surface charge.
## Add forces as vectors
Place a $+2.0$ μC test particle at the origin. A $+3.0$ μC charge 0.30 m to its right repels it to the left with force about 0.60 N. A $-4.0$ μC charge 0.30 m above attracts it upward with force about 0.80 N.
= \vec F_{\rm net}=(-0.60\,\hat x+0.80\,\hat y)\ \mathrm N
The magnitude is 1.0 N at about $53^\circ$ north of west. Superposition means finding each interaction independently and then adding components. For charges on a diagonal, first draw the force direction, then project it. Do not apply the charge signs a second time after choosing the arrows.
@ A charge midway between two neighbors
A $+1.0$ μC charge sits 0.30 m above the midpoint of a horizontal line joining two fixed charges 0.80 m apart. The left charge is $+5.0$ μC and the right is $-5.0$ μC. Find the net electric force on the upper charge. Use $k_e=9.0\times10^9$ in SI units.
Draw one arrow pointing away from the positive source and one toward the negative source. Compare their vertical components before doing any arithmetic.
**Use the geometry.** Each source is 0.40 m horizontally from the midpoint and 0.30 m below the test charge. Pythagoras gives a common separation of 0.50 m. Equal source magnitudes give equal force magnitudes.
= F=(9.0\times10^9)\frac{(5.0\times10^{-6})(1.0\times10^{-6})}{(0.50)^2}
Each force is 0.18 N. Repulsion from the left source points up and right. Attraction to the right source points down and right.
**Add components.** The vertical parts cancel. Each horizontal part is the force times the horizontal fraction of the separation.
= F_x=2F\frac{0.40}{0.50}=0.288\ \mathrm N
The net force points **right**, parallel to the line joining the sources. If the upper charge were negative, both arrows would reverse and the same-sized resultant would point left. Replacing the two sources by their zero sum at the midpoint would erase the effect of their distinct locations.
? One charge triples while the distance to the other doubles. By what factor does the force magnitude change? | Form a ratio of the new Coulomb expression to the old one. The charge product gains a factor of 3, and the squared distance gains a factor of 4. The result is $3/4$. The force on each particle changes by this same factor.

# Conductors, polarization and charging
A charged comb can attract neutral paper. To explain the observation, distinguish net charge from the places within the paper where positive and negative charge are concentrated.
^ Keeping a signed charge account
Count excess electrons as negative contributions and missing electrons as positive contributions. If $N_{\rm in}$ electrons arrive and $N_{\rm out}$ leave, each arriving electron contributes $-e$ and each departing one removes $-e$.
= q_f=q_i-eN_{\rm in}+eN_{\rm out}
An object initially at $-5e$ receives two electrons and loses eight. Its final charge is $(-5-2+8)e=+e$. You can check conservation by including the surroundings. They lose two electrons and receive eight, a net charge change of $-6e$. This cancels the object’s $+6e$ change.
## What can move?
In a metal, mobile electrons can redistribute throughout the conductor. The positive ion cores stay near their lattice sites. In an insulator charges remain bound to more localized regions, although the centers of positive and negative charge can shift a little relative to each other.
Bring a negatively charged rod near a neutral conductor. Mobile electrons move toward the far side, leaving an electron deficit on the near side. The near positive region is attracted and the far negative region is repelled. Because the field is stronger on the near side, the resulting force is attractive. A similar polarization can occur within neutral molecules of an insulator. A uniform field can align a dipole without producing a net force on it.
## Compare three charging methods
Rubbing unlike materials can transfer electrons through many contacts. Charging by direct contact lets charge move between objects through a conducting path. Identical isolated metal spheres far from other influences share total charge equally when connected and then separated symmetrically. For example, $+8$ nC and $-2$ nC give $+3$ nC each. For different sizes the final condition is equal potential during connection, which can mean unequal charges.
Charging by induction uses a nearby charge and a temporary connection. Bring the negative rod close to an isolated neutral sphere. Ground the sphere while the rod remains. Repelled electrons flow to Earth. Disconnect the ground first and then remove the rod. The sphere retains a positive net charge. Earth received the electrons. Reversing the last two actions lets electrons flow back and leaves the sphere neutral.
~ induction
## Use an electroscope to distinguish causes
An electroscope has a metal cap joined to two light conducting leaves. Give it a net negative charge. Both leaves carry excess electrons and repel. A nearby negative rod pushes more electrons toward the leaves, increasing their separation. A nearby positive rod attracts electrons toward the cap, initially reducing the leaf separation.
Use a weak approach and watch the **first** change. A strong positive rod can pull so many electrons away that the leaves become positively charged and spread again. With an initially neutral electroscope either sign of nearby charge can make the leaves spread by redistribution. The known starting charge makes the direction test possible.
## Explain electrostatic equilibrium
If a field persisted inside conducting material, the mobile charges would accelerate. Once electrostatic equilibrium is reached the interior field in the metal is zero. A tangential field at the surface would also drive charge, so the field just outside is perpendicular. In a solid isolated conductor excess charge lies on the outer surface. Nearby objects and sharp curvature affect how densely that charge gathers.
A closed, empty cavity inside a conductor is shielded from static external fields. Placing charge inside the cavity changes the situation by inducing charge on the cavity wall.
@ Share charge in two contacts
Three identical conducting spheres on insulating stands start far apart with charges $+12$ nC, $-4$ nC and zero. Bring A and B into contact, separate them, then touch B to C and separate them. What are the final charges? In which direction did electrons move during each contact?
Analyze one pair at a time. Only the two spheres touching can exchange charge. Assume the third sphere stays so far away that it has negligible influence.
**First contact.** The total charge on A and B is $12-4=8$ nC. Free electrons move through the contact until there is no further driving field along the connection. Identical spheres in a symmetric environment then carry equal charges.
= q_A'=q_B'=\frac{12-4}{2}=4\ \mathrm{nC}
A has become less positive while B has become more positive. Negative electrons therefore moved **from B to A**.
**Second contact.** A is isolated with its 4 nC. B and C share $4+0=4$ nC, leaving
= q_B''=q_C''=\frac{4+0}{2}=2\ \mathrm{nC}
C has become positive by losing electrons to B. The final charges are **4, 2 and 2 nC**, adding to the original 8 nC. Equal division relied on identical shapes and surroundings. Unequal conductors can reach a common potential while carrying unequal charges.
? A positively charged rod attracts an unknown light sphere. Does this prove the sphere is negative? | It could be negatively charged, or it could be neutral and polarized, with the negative region closer to the rod. Repulsion by a known positive rod in the usual simple test provides evidence for positive net charge. Attraction alone leaves two possibilities.

# Electric fields and motion in a field
Instead of redrawing every pairwise force when a new particle enters a region, first describe what the existing charges produce at each point. This vector map is the electric field.
^ Solving for a cancellation point
Suppose two positive quantities are inversely proportional to squared distances $x$ and $L-x$ from opposite ends of a segment. To find equal magnitudes with relative strengths 1 and 9, write
= \frac{1}{x^2}=\frac{9}{(L-x)^2}
Inside the segment, both distances are positive. Take positive roots to get $1/x=3/(L-x)$. Multiplying through by $x(L-x)$ gives $L-x=3x$, so $x=L/4$. The stronger source is three times farther from the point. For vectors, check that the two directions oppose there before concluding that the result is zero.
## Define the field with a small test charge
At a point place a positive test charge small enough to leave the source distribution essentially unchanged. Divide the electric force by the test charge. Coulomb’s law makes the test charge cancel for a point source $Q$.
= \vec E=\frac{\vec F_{\rm electric}}{q_{\rm test}},\qquad \vec E_Q=k_e\frac{Q}{r^2}\hat r
The unit vector $\hat r$ points from the source to the field point. A positive source creates an outward field and a negative one an inward field. Field units are N/C. Draw arrows tangent to field lines. Closely spaced lines in a consistent diagram indicate stronger field. Lines cannot cross at a point with a nonzero field because the direction there is unique.
## Find a zero by comparing two contributions
Two charges $+Q$ and $+4Q$ are distance $d$ apart. Outside the pair their fields point in the same direction along the joining line. Between them the fields oppose. Measure $x$ from the smaller charge and equate magnitudes.
= \frac{k_eQ}{x^2}=\frac{4k_eQ}{(d-x)^2}
Both distances are positive, so $d-x=2x$ and $x=d/3$. A zero occurs closer to the smaller source. With opposite signs the fields instead reinforce between the charges. Look outside on the side of the smaller magnitude for a possible zero.
~ balanceField
## Put a particle into the field
The electric force is $q\vec E$. A negative charge accelerates opposite the field if electricity is the only force. A uniform field between wide, oppositely charged plates produces constant acceleration $\vec a=q\vec E/m$. An incoming horizontal velocity in a vertical field produces a parabolic path, just as in projectile motion.
A particle moving horizontally at $v_x$ crosses a plate length $L$ in $t=L/v_x$. Starting with zero vertical velocity gives $y=\tfrac12(qE_y/m)(L/v_x)^2$ provided it misses both plates. Doubling entry speed reduces the deflection to one quarter.
## Measure an electric field with a suspended charge
A small charged bead hangs motionless from an insulating thread in a horizontal field. Suppose the thread leans by angle $\theta$ from the vertical. Draw the weight downward, the electric force horizontally and tension toward the support. Force balance gives
= T\cos\theta=mg,\qquad T\sin\theta=|q|E.
Divide the second equation by the first to remove the unknown tension. Then $E=mg\tan\theta/|q|$. A bead of mass 0.10 g with charge $+2.0$ μC deflected by $30^\circ$ indicates a field of about 283 N/C in the direction of the deflection. Reversing only the charge reverses the lean.
@ A zero field outside two unlike charges
Place $+Q$ at $x=0$ and $-4Q$ at $x=d$. Where on this line, at a finite distance from the charges, is the net electric field zero?
Test the direction of the field from each source in the three regions before equating magnitudes. Cancellation requires opposite arrows.
**Exclude impossible regions.** Between the charges the field points right from the positive charge and right toward the negative charge. To the right of both, the negative source is stronger and closer. Neither region can give cancellation.
**Measure leftward from the smaller charge.** At a point $s$ to its left, the positive charge gives a leftward field at distance $s$, and the negative charge gives a rightward field at distance $d+s$. Equate magnitudes.
= \frac{k_e Q}{s^2}=\frac{4k_e Q}{(d+s)^2}
Both distances are positive. Taking the positive square root gives $d+s=2s$, so $s=d$. In the original coordinate the answer is **one separation to the left**, $x=-d$.
The stronger source is twice as far away there. Its factor of four in charge is canceled by the squared distance ratio. Zero field means a test charge placed exactly there feels no net electric force. It gives no guarantee of stability after a displacement.
? An electron and a proton enter a uniform field at rest. Compare their forces and accelerations. | The charges have equal magnitude and opposite signs, so their forces have equal magnitude and opposite direction. The electron’s much smaller mass gives a much larger acceleration. The proton accelerates along the field and the electron against it.

# Electric potential energy and work
Push two positive charges closer together while keeping them nearly at rest. You must work against their repulsion. If released, stored energy can become kinetic energy. The stored amount depends on the arrangement of the charges.
^ Counting pairs without counting twice
Label four objects A, B, C and D. A can pair with B, C and D. B now has two **new** partners, C and D. The only remaining pair is CD. The total is $3+2+1=6$.
For $N$ objects, choose an initial member in $N$ ways and a different second member in $N-1$ ways. This counts AB and BA separately. For an energy shared by the same two objects, divide that count by two.
= N_{\rm pairs}=\frac{N(N-1)}2
Adding a fifth object introduces four new interactions. Existing pair energies stay the same if all original positions and charges stay fixed.
## Relate work to a change in configuration
The electrostatic force is conservative. Its work between two positions depends only on the endpoints. Define potential energy so $\Delta U=-W_{\rm electric}$. An external agent moving a charge slowly with negligible kinetic energy change does $W_{\rm ext}=\Delta U$ if no other transfers occur.
In a uniform field, displacement by signed distance $d_\parallel$ along the field gives $W_{\rm electric}=qEd_\parallel$. Perpendicular motion gives zero electric work. A curved path can be divided into small displacements. For uniform fields their parallel components add to the same net projection.
## Understand the inverse-distance energy
For two point charges the force changes with radius. A force versus separation graph for like charges has height $k_e q_1q_2/r^2$. Work for radial motion is the signed area under that graph. There is a useful algebraic way to see its dependence on the endpoints.
= \frac{1}{r}-\frac{1}{r+\Delta r}=\frac{\Delta r}{r(r+\Delta r)}\approx\frac{\Delta r}{r^2}
For a very thin strip, multiplying by $k_eq_1q_2$ gives its work. When adjacent strips are added, the inside reciprocal terms cancel. In the limit only the first and last terms survive. Choosing $U=0$ at infinite separation gives
= U=\frac{k_e q_1q_2}{r}.
Use signed charges. Like charges give positive energy. Opposite charges give negative energy and need added energy to separate to infinity from rest.
~ pairEnergy
Move two opposite unit-microcoulomb charges from 1 m to 2 m separation. Their energy changes from $-8.99$ mJ to about $-4.50$ mJ. Subtract in final-minus-initial order. The change is **positive**, about $+4.50$ mJ, though both endpoint energies are negative. An external agent pulling slowly supplies this increase. The electric attraction does the opposite work.
If released from rest at 2 m, the pair could move closer, converting the same amount of potential energy into kinetic energy by 1 m. How much kinetic energy each receives depends on whether either charge is held fixed and on the two masses.
## Assemble a system once per pair
With three point charges sum $U_{12}+U_{13}+U_{23}$. The first charge can be brought from infinity with no other charges present. Bringing the second adds one interaction. Bringing the third adds the two remaining interactions. Counting both $U_{12}$ and $U_{21}$ would count one pair twice.
For an equilateral triangle of side $a$ with charges $+q,+q,-q$, the three terms in units of $k_eq^2/a$ are $+1,-1,-1$. The total is $-k_eq^2/a$.
@ Separate one charge from a triangle
Fixed charges $+2q$ and $-q$ are 5.0 m apart. A third charge $+q$ is 3.0 m from the first and 4.0 m from the second. A hand moves the third charge slowly to infinity. Find the work by the hand and by the electric force. Take $q=1.0$ μC and $k_e=9.0\times10^9$ in SI units.
List the three interaction pairs. Which separation never changes? Its energy appears in both totals and will cancel.
**Identify the changing energy.** The two fixed charges keep their mutual separation. The movable charge initially has one positive interaction energy with $+2q$ and one negative interaction energy with $-q$.
= U_{\rm changing,i}=k_eq^2\left(\frac{2}{3.0\ \mathrm m}-\frac{1}{4.0\ \mathrm m}\right)
Since $k_eq^2=9.0\times10^{-3}$ J·m, this sum is $+3.75\times10^{-3}$ J. Both terms approach zero at infinite separation.
**Assign the work signs.** The potential energy drops by 3.75 mJ. The electric force therefore does **+3.75 mJ** of net work. With negligible change in kinetic energy, the sum of the hand’s work and the electric work must be zero.
= W_{\rm hand}=\Delta U=-3.75\ \mathrm{mJ}
The negative result means the hand removes energy overall while controlling the speed. It does not require the force to oppose the motion at every point on a chosen path.
? A positive charge moves closer to a fixed negative charge. What are the signs of electric work and the change in potential energy? | The attractive force points along the inward motion and does positive work. Since $U=-k_e|qQ|/r$, reducing $r$ makes the energy more negative. Its decrease equals the positive work done by the field.
`);

addLessons('physics-2', 10, String.raw`
# Voltage, potential maps and fields
You can describe a hill by its steepness and direction downhill, or by its elevation at every point. Similarly, a vector electric field and a scalar electric potential carry related information. The sign of the moving charge matters when using that information.
^ Turning a contour map into a signed slope
Choose a short straight line on the map and mark which end is positive. If the potential falls from 9 V to 6 V as you travel 2 cm in that direction, the change is $-3$ V over $+0.020$ m.
= \frac{\Delta V}{\Delta x}=\frac{-3}{0.020}=-150\ \mathrm{V/m}
Reversing the two data points flips the signs of both numerator and denominator, leaving the slope unchanged. Choosing a different axis direction flips the component itself. For nearby parallel contours, the steepest change occurs along their shortest separation. Use that perpendicular distance to estimate the full field magnitude.
## Energy per coulomb
Electric potential $V$ is the potential energy per unit test charge due to the other charges. A volt is a joule per coulomb. Potential difference is often called voltage. For a point source with zero potential chosen at infinity, divide the pair energy by the test charge.
= V=\frac{U}{q}=\frac{k_eQ}{r},\qquad \Delta U=q(V_f-V_i)
For several sources add signed potentials as ordinary numbers. The field must be added as vectors. At the midpoint of equal positive charges the fields cancel and the potentials add. For an equal positive and negative pair the potentials cancel there while the fields reinforce.
~ field
## From voltage change to field
In a uniform field $W_{\rm electric}=qEd_\parallel=-q\Delta V$. Divide by $q$ to obtain
= \Delta V=-E d_\parallel.
Moving in the direction of the field decreases potential. The units V/m and N/C agree. Across parallel plates 0.020 m apart with a 120 V difference, the field away from edges has magnitude $120/0.020=6000$ V/m, pointing from the higher potential toward the lower one.
## Read an equipotential map
An equipotential joins locations with equal $V$. Moving along it changes no potential energy, so there is no field component along the contour. Draw the field perpendicular to contours toward decreasing labels. Choose the shortest perpendicular spacing $\Delta s$ between nearby contours. The local field magnitude is approximately $|\Delta V|/\Delta s$. Smaller spacing means stronger field when the voltage step is the same.
## Read a one-dimensional voltage graph
Suppose $V$ falls uniformly from 12 V to 2 V over the first 0.050 m along $+x$, stays level over a second interval, then rises 6 V over 0.020 m. The first slope is $-10/0.050=-200$ V/m, so $E_x=+200$ V/m there. The flat region has $E_x=0$. The final positive slope gives $E_x=-300$ V/m.
With a curved graph the slope of a short chord estimates the local field component with a minus sign. In reverse, adding contributions $-E_x\Delta x$ across the trip gives the overall potential change. In the example the three contributions sum to $-10+0+6=-4$ V. The final reading is 8 V.
A conductor in electrostatic equilibrium is equipotential throughout. A constant nonzero potential is compatible with zero interior field. Shifting all potential values by a constant changes none of the differences.
@ A walk across a potential map
Vertical equipotential lines at horizontal positions 0, 2.0 and 4.0 cm have values 12, 8 and 4 V. Assume a uniform field. A $-3.0$ μC charge moves 3.0 cm right and 4.0 cm up from the 12 V line. Find the field, the potential change and the work by the field.
An equipotential line allows motion along it with zero voltage change. Only the horizontal part of this displacement crosses contours.
**Read a signed slope.** Every 0.020 m to the right decreases potential by 4 V. The horizontal field is the negative of the rate of change of potential with position.
= E_x=-\frac{-4.0\ \mathrm V}{0.020\ \mathrm m}=+200\ \mathrm{V/m}
The field points right. A 3.0 cm rightward step gives $\Delta V=-E_x\Delta x=-6.0$ V. The final potential is 6.0 V regardless of the vertical distance traveled.
**Use the charge sign once.** The electric potential energy change is $q\Delta V=(-3.0\times10^{-6})(-6.0)=+18$ μJ. Thus the field does $-18$ μJ of work.
Check directly using force. A negative charge feels $6.0\times10^{-4}$ N to the left while moving 0.030 m to the right. The product with the opposing displacement is negative, as found above.
? An electron moves from 3 V to 8 V. What happens to its electric potential energy? | The voltage change is $+5$ V. Multiplying by $q=-e$ gives $\Delta U=-5$ eV, or about $-8.0\times10^{-19}$ J. A negative charge loses electric potential energy when moving toward higher potential.

# Parallel plates, capacitance and dielectrics
A capacitor has two conductors separated by an insulating region. Moving electrons from one conductor to the other leaves equal and opposite charges. Even if the net charge is zero, an electric field between them stores energy.
^ Prefixes in capacitance calculations
The lowercase prefixes m, μ, n and p mean milli, micro, nano and pico. Their factors are $10^{-3}$, $10^{-6}$, $10^{-9}$ and $10^{-12}$. The step between adjacent prefixes in this list is a factor of one thousand.
Since one farad is one coulomb per volt, multiplying a capacitance in microfarads by a voltage in volts gives a charge in microcoulombs.
= (4.7\ \mathrm{\mu F})(2.0\ \mathrm V)=9.4\ \mathrm{\mu C}
You can also write the result as $9.4\times10^{-6}$ C or $9400$ nC. Use one consistent set of units before adding charges. Numerical values with different prefixes cannot be added directly.
## Define capacitance and predict its geometry
Let $Q$ be the magnitude of charge on either plate and $V$ the positive voltage difference. For fixed geometry and a linear insulator, doubling charge doubles field and voltage. Their ratio $C=Q/V$ is capacitance, measured in farads (F), or coulombs per volt.
A wide pair of oppositely charged plates produces a nearly uniform field between them. Its strength in vacuum is $E=\sigma/\epsilon_0$, where $\sigma=Q/A$ is charge per area and $\epsilon_0\approx8.85\times10^{-12}$ F/m. The field of each plate contributes half this magnitude. Their fields add between the plates and nearly cancel outside. Neglect edge effects when gap $d$ is small relative to the plate width.
= V=Ed=\frac{Qd}{\epsilon_0 A},\qquad C=\frac{\epsilon_0 A}{d}
A larger area holds more charge for a given field. A wider gap requires more voltage at the same charge. Filling the gap with a dielectric of relative permittivity $\kappa$ polarizes its molecules. Their field opposes the original one at fixed free charge. The capacitance rises to $\kappa\epsilon_0A/d$.
## Find the energy needed to charge it
During charging the voltage rises from zero to $Q/C$. To move a little charge $\Delta q$ through voltage $V$ takes work $V\Delta q$. Add the area under the straight $V$ versus $q$ graph. The triangle gives
= U_C=\tfrac12 QV=\frac{Q^2}{2C}=\tfrac12 CV^2.
For $C=4.0$ μF at 12 V the charge is 48 μC and the energy is 288 μJ. Multiplying final voltage by all the charge would double the result.
## Decide what is fixed
A disconnected capacitor keeps its charge if leakage is negligible. Doubling capacitance halves voltage and stored energy. With an ideal battery attached, voltage stays fixed. Doubling capacitance then doubles charge and stored energy. Energy exchange with the battery and mechanical work on the plates or dielectric must both be considered.
~ plates
## Predict the mechanical work when the gap grows
Start with an isolated capacitor in vacuum and increase the separation from $d$ to $2d$. The charge is trapped on its plates, so the field $Q/(\epsilon_0A)$ stays nearly constant. The larger gap doubles the voltage and halves the capacitance. The stored energy becomes
= U_f=\frac{Q^2}{2(C_i/2)}=2U_i.
An agent pulling the plates apart slowly supplies $U_i$ of work against attraction. The extra energy occupies the additional volume of electric field. To quantify that idea, substitute $C=\epsilon_0A/d$ and $V=Ed$ into $CV^2/2$ and divide by the gap volume $Ad$. The result is an energy density $\epsilon_0E^2/2$ in J/m³.
@ Insert an insulator with and without a battery
A 2.0 μF capacitor is charged to 12 V. An insulating slab with dielectric constant 3 fills the gap. Compare the final charge, voltage and stored energy when the battery has been removed with those when it stays connected. Assume ideal plates and no leakage.
Write the initial charge and energy once. On each trial circle the quantity the external connection keeps fixed. Use a form of the energy equation containing that quantity.
**Set the baseline.** Initially $Q_i=C_iV_i=24$ μC and $U_i=C_iV_i^2/2=144$ μJ. For the same free charge, polarization reduces the field by a factor of three, so the voltage would fall by three. The capacitance therefore triples to 6.0 μF.
**Disconnected.** The charge has nowhere to go. With 24 μC still on the positive plate, $V_f=Q_i/C_f=4.0$ V. The stored energy becomes
= U_f=\frac{Q_i^2}{2C_f}=48\ \mathrm{\mu J}
The field can do mechanical work drawing the slab in.
**Connected.** The battery maintains 12 V, so $Q_f=C_fV_i=72$ μC. The final energy is
= U_f=\tfrac12 C_fV_i^2=432\ \mathrm{\mu J}
The battery transfers an additional 48 μC at 12 V, supplying 576 μJ. Only 288 μJ is added to stored field energy. In slow ideal insertion the other 288 μJ can be delivered as mechanical work on the slab.
? Two wide vacuum capacitors are connected to the same battery. The second has three times the area and twice the gap of the first. Compare their fields, charges and energies. | The battery fixes a common $V$. The field $V/d$ in the second gap is half as strong. Its capacitance $\epsilon_0 A/d$ is $3/2$ as large, so each of $Q=CV$ and $U=CV^2/2$ is $3/2$ as large too. The weaker field occupies six times the volume, giving the same energy ratio $6(1/2)^2=3/2$.

# Energy conservation for charged particles
A voltage difference can accelerate a particle without giving any information about the time of flight. The work depends only on the potential difference. To find direction or timing, combine energy with the local force.
^ From a squared speed to an allowed region
If energy conservation gives $\tfrac12mv_f^2=K_i-\Delta U$, solve for speed by multiplying by $2/m$ and taking a positive square root.
= v_f=\sqrt{\frac{2(K_i-\Delta U)}{m}}
Test the sign inside the root first. A particle starting with 6 eV of kinetic energy can climb a 4 eV potential-energy rise and retain 2 eV. A rise of 6 eV leaves zero speed. A rise of 8 eV cannot be reached from this start under energy conservation. In electric problems calculate $\Delta U$ using the signed charge, since a voltage rise can give a particle an energy decrease.
## Choose the system and write the balance
For a particle moving under electrostatic forces from stationary sources, take its kinetic energy and the interaction potential energy together. Since electric work increases kinetic energy by the same amount potential energy falls,
= \tfrac12 mv_i^2+qV_i=\tfrac12 mv_f^2+qV_f.
Include $mgy$ for a significant height change near Earth, or an external work term for energy entering mechanically. A negative result for predicted $v_f^2$ signals that the particle cannot reach that point under the assumptions.
## Convert electron-volts carefully
One electron-volt is the energy associated with one elementary charge moving through one volt in the favorable direction, $1\ \mathrm{eV}\approx1.60\times10^{-19}$ J. It is an energy unit for any particle. A doubly ionized positive atom falling through 500 V gains 1000 eV.
An electron released from rest at 10 V arrives at 210 V. Its change in potential energy is $(-e)(200\ \mathrm V)=-200$ eV. The final kinetic energy is $3.20\times10^{-17}$ J. For mass $9.11\times10^{-31}$ kg,
= v_f=\sqrt{\frac{2(3.20\times10^{-17})}{9.11\times10^{-31}}}\approx8.38\times10^6\ \mathrm{m/s}.
This is well below the speed of light. Near light speed the classical kinetic energy expression needs replacement.
~ voltageRun
At a potential rise of 80 V the proton would need to give up 80 eV to complete the trip. It has only 50 eV, so it stops after a 50 V rise. In a uniform field this occurs at $50/80=0.625$ of the distance. The field still acts at zero speed and sends it back. In a nonuniform field the same 50 V criterion holds, but that potential may be reached at a different fraction of the distance.
## Locate a turning point
A positive particle approaching a fixed positive charge head-on slows as electric potential energy rises. At the closest point it is instantaneously at rest. With initial kinetic energy $K_i$ at distance $r_i$,
= K_i+\frac{k_e qQ}{r_i}=\frac{k_e qQ}{r_{\min}}.
If both objects move, include both kinetic energies. For an off-center approach the particle may keep a tangential velocity at closest approach, so vanishing radial velocity alone does not justify setting all kinetic energy to zero.
## Share the released energy
Release two initially stationary like charges far from other influences. At very large separation the initial electric potential energy has become kinetic energy. Initial momentum was zero, so the two momentum magnitudes must match. Using $K=p^2/(2m)$ gives $K_1/K_2=m_2/m_1$. If particle 2 is three times as massive, particle 1 receives three quarters of the released energy. The same force magnitude acting over the same time has given both particles equal momentum magnitudes and very different speeds.
@ Turn an electron beam around
An electron enters a uniform field moving right with kinetic energy 60 eV. The potential drops uniformly from 100 V to 20 V over 4.0 cm to the right. Where does the electron turn around? Neglect other forces and take its initial velocity along the field.
At a turning point all the initial kinetic energy has become additional electric potential energy. The electron has charge $-e$, so keep the sign when determining the required voltage change.
**Predict the direction.** Potential falls to the right, so the field points right. The negative electron feels a leftward force. The electron initially moves against that force and slows.
**Use energy at the stop.** Since $K+qV$ is constant and $K_f=0$, the increase $q(V_f-V_i)$ must be 60 eV.
= (-e)(V_f-100\ \mathrm V)=60\ \mathrm{eV}
Dividing by the negative charge gives a change of $-60$ V, so $V_f=40$ V. This potential lies inside the region.
**Translate voltage into distance.** The drop is $80/4.0=20$ V per centimeter. A drop of 60 V occurs **3.0 cm from entry**. The force still points left when the speed reaches zero, so the electron reverses. On its return to the entry point it regains the original 60 eV.
? A proton and a doubly charged alpha particle start at rest and cross the same voltage drop. The alpha particle has about four proton masses. Compare final speeds. | The alpha gains twice the kinetic energy but has four times the mass. Since $v^2=2K/m$, its squared speed is half the proton’s. Its speed is $v_p/\sqrt2$. Equal voltage drops give equal energy gain per unit charge.
`);

addLessons('physics-2', 11, String.raw`
# Current and the motion of charge
Connect a lamp to a battery with a complete conducting loop. The filament begins to heat almost immediately, although individual electrons drift along a wire slowly. A current describes the rate at which charge passes a cross section.
^ Reading a rate that changes sign
Choose a positive direction through a surface. Suppose a current of $+3$ mA lasts 4 s, followed by $-2$ mA for 5 s. Multiplying each current by its duration gives the signed charge through the surface. Since a milliampere is a millicoulomb per second,
= \Delta Q=(3)(4)+(-2)(5)=2\ \mathrm{mC}.
The total amount passing in the two directions separately is $12+10=22$ mC. Only 2 mC of net charge crossed in the chosen positive direction. Average signed current over the full 9 s is $2/9$ mA. The two durations determine the weights in this average.
## Count charge per second
Draw an imaginary plane through a wire and choose a positive direction through it. Count the net signed charge crossing during a time interval.
= I_{\rm avg}=\frac{\Delta q}{\Delta t}
One ampere (A) means one coulomb per second. In 2.0 minutes a steady current of 0.50 A transports 60 C through a cross section, equivalent in magnitude to about $3.75\times10^{20}$ electrons. For variable current, the signed area under an $I$ versus $t$ graph is charge transferred.
Conventional current points in the direction positive charge would move. An electron moving to the left carries negative charge to the left, equivalent to positive current to the right. Outside a discharging battery, conventional current through a simple resistive loop travels from the positive terminal to the negative terminal.
## Read a reversal on a current graph
~ chargeArea
Break the graph into narrow strips. In a short interval when the current is nearly steady, the height times the width gives $I\Delta t$, measured in A·s or C. Adding the strips gives the area argument for a changing current. On the graph above the first triangle has area $\tfrac12(3\ \mathrm s)(3\ \mathrm A)=4.5$ C. That is the largest net transfer from the start, even though the current at that instant is zero.
From 3 s to 6 s an equal amount goes back. The net transfer over all six seconds is zero, so average current is zero. Counting the magnitudes of the two transfers gives 9 C. A resistor can still warm up during both intervals. Reversing the current also reverses the direction of the voltage drop.
## Derive a microscopic current
Let a wire have cross-sectional area $A$, carrier number density $n$ and carrier charge magnitude $|q|$. Thermal motion in many directions largely cancels. The small average directed velocity is called drift velocity. At drift speed $v_d$ the carriers that cross in time $\Delta t$ correspond to a slice of length $v_d\Delta t$.
= |\Delta q|=nAv_d\Delta t\,|q|,\qquad |I|=n|q|Av_d
If the same current passes through a narrower section of the same wire, the drift speed must rise. The electrons in a metal are already present throughout the circuit. When the switch closes, a change in the electric field propagates through the circuit and sets carriers moving locally. An electron need not travel from the battery to the lamp before it lights.
## Track what the lamp uses
A filament transfers electrical energy to its surroundings as light and heating. In steady operation charge enters as quickly as it leaves. If charge began piling up at one end, the resulting field would alter the currents.
@ Count the charges in a changing current
The conventional current to the right in a copper wire rises uniformly from 0 to 3.0 A in 2.0 s, stays at 3.0 A for 1.0 s and falls uniformly to zero in 4.0 s. How many electrons pass a cross section, and in which direction?
The graph of current against time counts charge through its area. Each electron carries a charge of magnitude $1.60\times10^{-19}$ C.
**Build up the transferred charge.** During a short time interval the charge that passes is approximately $I\Delta t$. Adding the contributions gives the area under the current graph. The rise and fall form triangles and the steady part forms a rectangle.
= Q=\tfrac12(2)(3)+(1)(3)+\tfrac12(4)(3)
The three regions contribute 3 C, 3 C and 6 C. For the full 7 s, 12 C passes. This is equivalent to a steady current of about $12/7=1.71$ A.
**Translate to carriers.** Divide by the charge magnitude per electron.
= N=\frac{12}{1.60\times10^{-19}}=7.5\times10^{19}
This is the net number of electrons moving **to the left** across the section. Negative charge drifting left corresponds to positive conventional current toward the right. Random thermal motion adds crossings in both directions that largely cancel.
? A wire narrows to half its diameter. How do steady current and drift speed change if the carrier density stays the same? | With no branch there is the same current through both sections. Halving diameter quarters area. Since $I=n|q|Av_d$ in magnitude, the drift speed in the narrow section is four times as large.

# Reading a circuit and connecting meters
A circuit diagram records which terminals are connected. Redrawing a winding wire as a straight one leaves the electrical behavior unchanged if the connections and idealizations stay the same.
^ Subtracting the readings at two nodes
A voltage difference $V_{AB}$ means $V_A-V_B$. Meter leads do that subtraction in a definite order. For a red lead at $A$ and a black lead at $B$, the sign tells you which point has the higher potential.
If $V_A=7$ V and $V_B=2$ V, the reading is $+5$ V. Shift the reference by subtracting 4 V from every listed potential.
= (7-4)-(2-4)=3-(-2)=5
The reference changes each node number but cancels from the meter reading. Swapping the leads would instead change the order of subtraction, giving $-5$ V.
## Name the nodes
Treat each uninterrupted ideal wire as one **node** with a common potential. Mark all points connected without passing through a circuit element with the same letter. Each resistor, battery or bulb belongs between two nodes. A crossing without a junction can represent wires passing without contact. A connection dot indicates a shared node.
A closed ideal switch joins two nodes. Its voltage drop is zero even if current passes through it. An open switch breaks that branch and carries zero current even if there is a voltage across the gap. Trace every possible path before deciding which bulbs are off.
A resistor with an ideal wire bridging its terminals has both ends at the same potential. Its voltage and current become zero. The wire bypasses the resistor. A wire directly across a battery creates a very low-resistance path. Real internal resistance then limits the current.
## Distinguish current and voltage measurements
An ammeter counts charge flowing through it. Insert it in series by breaking the branch and placing the meter in that path. An ideal ammeter has zero resistance so it adds no voltage drop. Across a source it would create a short circuit.
A voltmeter compares two potentials. Connect it in parallel across the element of interest. An ideal voltmeter has infinite resistance so it diverts no current. Its reading is the potential at the positive lead minus that at the negative lead. Reverse the leads and the sign reverses.
## Predict an actual reading
An ideal 9 V battery supplies two identical resistors in a single loop. Current through them is the same. Identical voltage drops must add to 9 V, giving 4.5 V each. An ammeter immediately before or after either reads the same current. A voltmeter spanning both reads 9 V. If a switch in series opens, current falls to zero and the open switch can carry the entire 9 V difference.
~ meters
## Explain why the readings move in opposite directions
Call the adjustable resistance $R$ and measure it in ohms. Every coulomb gains 9 J in the battery and gives it up in two parts. Each resistor takes $IR$ joules per coulomb, using its own resistance. Since the meter branch draws no current, the same $I$ flows through both resistors.
= 9=10I+RI,\qquad I=\frac{9}{10+R}
= V_{\rm meter}=IR=9-\frac{90}{10+R}
Raising $R$ lowers current and reduces the drop across the fixed resistor. That leaves a larger part of the available 9 V across the adjustable resistor. At 40 Ω, only 0.18 A passes through the loop, yet the voltmeter reads 7.2 V. The remaining 1.8 V accounts for every joule per coulomb in the loop.
@ When a voltmeter changes the voltage
Two 10 kΩ resistors form a single loop with an ideal 12 V source. A voltmeter with internal resistance 20 kΩ is connected across the second resistor. What does it read? Compare the reading with the voltage before connection.
The meter joins the same two nodes as the second resistor. Its finite resistance creates another path for current. Recalculate the circuit with that path included.
**Before connection.** With the same current through equal resistors, each drops half the supply voltage, or 6.0 V.
**After connection.** Let $V$ be the voltage across the second resistor. The currents through that resistor and the meter add, so the equivalent resistance of that pair obeys
= \frac1{R_p}=\frac1{10\ \mathrm{k\Omega}}+\frac1{20\ \mathrm{k\Omega}}
This gives $R_p=6.67$ kΩ. The first 10 kΩ resistor carries the combined current. The supply current is now $12/(16.67\ \mathrm{k\Omega})=0.720$ mA.
= V=IR_p\approx4.80\ \mathrm V
The reading has fallen by 1.20 V, or 20 percent. With that voltage the two branch currents are 0.480 mA and 0.240 mA, which add back to the supply current. A very high resistance meter makes its own branch current negligible and brings the reading close to 6.0 V.
? A student connects an ideal voltmeter in place of a wire in a single-loop circuit. The lamp goes out. Why? | The voltmeter’s very large resistance makes the series path effectively open. Almost all the source voltage appears across the meter, leaving negligible current in the lamp. Restore the wire and connect the meter to the two lamp terminals to measure the operating voltage.

# Resistance, resistivity and Ohm’s law
A steady electric field tends to accelerate mobile charges in a conductor. Repeated interactions with the material transfer energy and limit the average drift speed. Resistance measures how much potential difference is needed to sustain a current.
^ Scaling a cylinder at constant volume
A wire of uniform cross section has volume $AL$. If the same material is drawn to three times its original length without changing its volume, $A_f(3L)=A_iL$. Its final area is one third the original.
For a circular cross section $A=\pi r^2$. Dividing two areas cancels $\pi$, so
= \frac{r_f}{r_i}=\sqrt{\frac{A_f}{A_i}}=\frac{1}{\sqrt3}.
The radius shrinks by a smaller factor than the area. A quantity proportional to $L/A$ gains a factor of three from the longer length and another factor of three from the smaller area.
## Separate a component from its material
For a component carrying current $I$ under voltage $V$, the operating resistance is $R=V/I$. One ohm ($\Omega$) is one volt per ampere. An ohmic device obeys $V=IR$ with a constant $R$ over the range considered at fixed physical conditions.
In an ohmic material the local current per area $J=I/A$ is proportional to the electric field. Define the resistivity $\rho$ through $E=\rho J$. For a uniform wire of length $L$ with a nearly uniform field, $V=EL$. Combining gives
= V=\rho\frac IA L,\qquad R=\rho\frac{L}{A}.
Resistivity has units $\Omega\cdot\mathrm m$. Increasing length acts like placing more resistive segments in series. Increasing area provides more parallel routes. A wire twice as long and twice the diameter has $2/2^2=1/2$ the original resistance if resistivity is unchanged.
~ wire
## Recognize changes in shape and temperature
Stretch a wire uniformly to twice its length without changing its volume. Because $AL$ is fixed, area halves. Its resistance becomes four times larger at constant resistivity. A metal heated by a large current usually has larger resistivity because lattice vibrations increase electron scattering. A filament lamp can be very different when cold and when glowing.
## Obtain a resistance from data
Measure current with a series ammeter and voltage directly across the sample with a parallel voltmeter. Vary the supply in small steps. A graph of $V$ vertically versus $I$ horizontally should be a line through the origin for an ohmic resistor. Its slope gives $R$. Reversing the axes gives slope $1/R$. A curve indicates a changing ratio. On a nonlinear graph a tangent slope and the ratio from the origin can differ.
To find resistivity, repeat at different lengths using the same uniform wire and plot $R$ against $L$. The slope equals $\rho/A$. A positive intercept may reflect contact or lead resistance. A systematic error in diameter affects the area through its square.
## Recover a material property from the slope
Suppose the fitted line for resistance against length passes through 0.50 Ω at 0.20 m and 1.70 Ω at 0.80 m. Subtracting the readings eliminates any fixed resistance in the connections. Its slope is $1.20/0.60=2.0$ Ω/m. In the expression $R=R_{\rm leads}+(\rho/A)L$ the coefficient of $L$ is that very slope.
For a measured diameter of 0.40 mm, take half the diameter and convert to metres before squaring. The area is $\pi(2.0\times10^{-4}\ \mathrm m)^2$. Multiplication by the slope gives $\rho\approx2.5\times10^{-7}$ Ω·m. Substitution back into the first reading gives 0.10 Ω for the leads. Mistaking diameter for radius would multiply the inferred resistivity by four while leaving the slope unchanged.
@ Stretch a wire without losing material
A uniform wire of resistance 5.0 Ω is stretched uniformly to 1.50 times its original length. Suppose its volume and resistivity are unchanged. What is its new resistance and how does its current change at the same voltage?
Stretching also changes the cross section. Use the equality of the old and new volumes to express the final area in terms of the original area.
**Keep track of geometry.** Let the length factor be $s$. The original volume is $AL$ and the new volume is $A'(sL)$. Setting them equal shows that $A'=A/s$.
**Identify both contributions.** A longer conducting path acts like more short pieces in series. A smaller area leaves fewer side-by-side paths. In $R=\rho L/A$ both changes increase resistance.
= R'=\rho\frac{sL}{A/s}=s^2R
= R'=(1.50)^2(5.0\ \Omega)=11.25\ \Omega
At the same voltage, $I'/I=R/R'=1/2.25=4/9$. The new current is about **44 percent of the original**. If the wire had instead been lengthened by joining extra wire of the same cross section, only the length factor would have entered. Constant volume is what supplies the second factor here.
? At 2 V a device draws 0.50 A. At 6 V it draws 1.0 A. Is a constant resistance a good description? | The first ratio gives $R=4\ \Omega$ and the second gives $6\ \Omega$. Tripling the voltage only doubles the current. Unless the uncertainties cover that difference, the device is nonohmic over the measured range.

# Power, energy and lamp brightness
A battery transports energy to a resistor by maintaining a potential difference. A lamp looks brighter when it converts energy more rapidly into visible light. For identical bulbs in these models, compare their electrical powers.
^ The square of an average can give the wrong power
Suppose the current through a 2 Ω heater is 0 A for half of each cycle and 4 A for the rest. The average current is 2 A. A steady 2 A through that heater would give $2(2^2)=8$ W.
To find the actual average, compute the power during each interval and then weight by the fraction of the cycle.
= P_{\rm avg}=\tfrac12(2)(0^2)+\tfrac12(2)(4^2)=16\ \mathrm W
The larger pulses contribute disproportionately because current is squared. Using the root-mean-square current $\sqrt{(0^2+4^2)/2}$ in the steady heating formula produces the correct average.
## Derive power from voltage
When charge $\Delta q$ moves through a voltage drop $V$, the energy transferred is $V\Delta q$. Divide by elapsed time. Charge per time is current, giving
= P=IV.
Power is measured in watts, with $1\ \mathrm W=1\ \mathrm{J/s}$. For a resistive element, substitute $V=IR$ or $I=V/R$ to get
= P=I^2R=\frac{V^2}{R}.
These formulas describe the same device at one operating point. Before comparing two devices, determine which quantity they share. A larger resistance dissipates more power at equal current. A smaller resistance dissipates more power at equal voltage.
## See the difference in one pair
Connect 3 Ω and 6 Ω resistors in series across 9 V. The current is $9/(3+6)=1$ A. The 3 Ω element dissipates 3 W and the 6 Ω element dissipates 6 W. In parallel across the same 9 V, powers are $81/3=27$ W and $81/6=13.5$ W. The ranking reverses because the connection changed.
If two identical bulbs in series share a given voltage equally, each sees half the source voltage. With constant resistance each then has one quarter the power of a single bulb across that source. A real bulb’s resistance and light-emission efficiency also change with temperature.
~ ratings
## Total energy over time
At constant power $E=P\Delta t$. A 12 W lamp operating for five minutes receives $12(300)=3600$ J. With variable power find the area under the power–time graph. A kilowatt-hour is an energy unit equal to $1000(3600)=3.6\times10^6$ J.
In a steady ideal circuit, add the powers supplied by sources and compare with the powers received by all components. A mismatch signals missing branches, a sign error or unaccounted internal resistance.
## Separate the average power from the average current
A controller sends 2.0 A through a 5.0 Ω heating element for one second, then turns it off for one second. During the first second the element receives $2.0^2(5.0)=20$ W. The complete two-second cycle transfers 20 J, so the average power is 10 W. A continuous 1.0 A has the same average current but supplies only 5 W.
The difference comes from squaring the current. To find the steady current that gives the same heating, average the **squares** first and take a square root.
= I_{\rm rms}=\sqrt{\frac{(2.0)^2+0^2}{2}}\ \mathrm A\approx1.41\ \mathrm A
For a fixed resistance this root-mean-square current gives $P_{\rm avg}=I_{\rm rms}^2R$ even when the current changes sign.
@ Which lamp is brighter after rewiring?
Two idealized lamps have fixed resistances of 3.0 Ω and 6.0 Ω. Compare their electrical powers first in series and then in parallel across an ideal 6.0 V battery. Assume brightness increases with power and both lamps have equal light-producing efficiency.
Power measures energy delivered per second. Decide whether the two lamps share current or voltage in each arrangement, and use that common quantity to compare them.
**Derive both useful forms.** Each coulomb loses $V$ joules and $I$ coulombs pass per second, giving $P=IV$. Substituting either $V=IR$ or $I=V/R$ gives $I^2R$ and $V^2/R$.
**One path in series.** The total resistance is 9.0 Ω. Both lamps carry $6/9=2/3$ A.
= P_3=(2/3)^2(3)=1.33\ \mathrm W
= P_6=(2/3)^2(6)=2.67\ \mathrm W
The 6 Ω lamp is brighter. Their combined power of 4 W matches the battery’s $6(2/3)$ W.
**Two paths in parallel.** Each lamp receives 6.0 V. The powers become $36/3=12$ W and $36/6=6$ W. Now the **3 Ω lamp** is brighter. It takes twice as much charge through the same voltage each second. Real filament resistances change with temperature, so these numerical comparisons use the stated fixed-resistance model.
? A 60 W and a 100 W bulb are both rated at 120 V. Which has larger operating resistance at its rating? | Since $R=V^2/P$ at a common voltage, the 60 W bulb has the larger resistance, $240\ \Omega$ compared with $144\ \Omega$. The higher-power bulb draws the larger current at its rated voltage.
`);

addLessons('physics-2', 11, String.raw`
# Kirchhoff’s loop rule and real batteries
Walk a positive test charge around a closed circuit and return it to the starting point. Its potential energy per unit charge must return to its original value in a steady circuit. This is the energy basis of the loop rule.
^ Reading a negative slope and a positive intercept
A straight line through $(0.5,8)$ and $(1.5,6)$ on a graph of terminal voltage versus current has slope
= m=\frac{6-8}{1.5-0.5}=-2\ \mathrm{V/A}.
The vertical intercept follows from $b=V-mI$. At the first point, $b=8-(-2)(0.5)=9$ V. Thus the line is $V=9-2I$ in these units. The negative slope describes a falling voltage. If the model is $V=\mathcal E-Ir$, the internal resistance is the negative of that slope, a positive 2 Ω.
## Create a signed voltage record
Pick a traversal direction and keep it for one complete loop. Across an ideal battery from its negative terminal to its positive terminal, add its electromotive force $\mathcal E$. Moving the other way subtract it. Despite its name, emf measures energy supplied per coulomb, in volts.
Across a resistor in the assumed current direction, subtract $IR$. Against the current add $IR$. Along ideal connecting wires the change is zero. With no changing magnetic flux through the loop, the sum of all potential changes is zero.
= \sum_{\rm loop}\Delta V=0
For a single loop containing a 12 V source, an opposing 3 V source and resistors of 2 Ω and 4 Ω in series, the equation is $12-3-2I-4I=0$. The current is 1.5 A along the chosen direction. A negative result would mean that the actual current runs opposite the assumed arrow. The opposing source receives energy at $3(1.5)=4.5$ W.
## Add internal resistance
A real battery can be modeled as an ideal emf in series with a small resistance $r$. Let $R$ be the external load. For current leaving the battery’s positive terminal during discharge,
= \mathcal E-Ir-IR=0,\qquad I=\frac{\mathcal E}{R+r}
= V_{\rm terminal}=IR=\mathcal E-Ir.
For $\mathcal E=12$ V, $r=1$ Ω and $R=5$ Ω, the current is 2 A and terminal voltage is 10 V. Of the 24 W supplied internally, 20 W goes to the external load and 4 W heats the battery. Charging reverses current through the internal resistor, making the required terminal voltage $\mathcal E+|I|r$.
## Measure the two battery parameters
Vary an external resistor, use an ammeter to measure current and a voltmeter across the battery. Plot terminal voltage vertically against current horizontally. The intercept estimates the open-circuit emf and the negative slope gives $r$. Use many points to check whether the linear model holds.
## Find the load that receives the most power
A tiny load has almost no voltage across it. A very large load draws almost no current. To find what happens between those limits, substitute the loop current into the load power for positive $R$ and $r$.
= P_R=\frac{\mathcal E^2R}{(R+r)^2}
= \frac{\mathcal E^2}{P_R}=\frac{(R-r)^2}{R}+4r
The second form follows by expanding the squares. Its right side is smallest when $R=r$ because the squared term then vanishes. The power is largest there, $\mathcal E^2/(4r)$. Equal resistances mean equal heating inside and outside the battery. Only half the supplied power reaches the load. A larger $R$ raises the useful fraction $I^2R/(\mathcal EI)=R/(R+r)$ while reducing the number of useful joules delivered each second.
~ loadpower
@ Predict a battery’s behavior under a new load
A battery supplies 0.50 A at a terminal voltage of 8.0 V and 1.50 A at 6.0 V. Fit an ideal source plus a series internal resistance. What current and power will a 7.0 Ω load receive?
Imagine plotting terminal voltage vertically against delivered current. Increasing current lowers terminal voltage by the extra drop inside the battery.
**Write a loop equation.** The emf $\mathcal E$ is the energy supplied per unit charge inside the battery. Each coulomb loses $Ir$ internally, so the external terminals receive $V=\mathcal E-Ir$.
**Use the change between readings.** The common emf drops out on subtraction. The slope of the terminal voltage graph equals $-r$.
= r=-\frac{6.0-8.0}{1.50-0.50}=2.0\ \Omega
Insert either reading. The emf is $8.0+0.50(2.0)=9.0$ V. With a 7.0 Ω external load, the two resistances carry one current.
= I=\frac{9.0}{7.0+2.0}=1.00\ \mathrm A
The load receives $I^2R=7.0$ W and its terminal voltage is 7.0 V. Both the voltage and current lie between the original readings. Internally $I^2r=2.0$ W becomes thermal energy. The sum, 9.0 W, equals $\mathcal E I$, the rate at which the source supplies energy.
? A source measures 9.0 V with negligible current and 8.4 V while delivering 0.30 A. What is its internal resistance? | The internal voltage drop is $9.0-8.4=0.60$ V. The same 0.30 A passes through the internal resistor, so $r=0.60/0.30=2.0\ \Omega$. The terminal voltage would fall further for a larger discharge current in this model.

# Equivalent resistors and capacitors
A network can sometimes be replaced by a single component with the same relationship at its two external terminals. Start by identifying which elements share a current, a voltage or a stored charge.
^ Adding reciprocals for unequal components
Let $1/X=1/A+1/B$. Multiplying every term by $AB$ gives $AB/X=A+B$. Multiply by $X$ and divide by the sum to isolate the unknown.
= X=\frac{AB}{A+B}
For $A=4$ and $B=12$ in the same units, the result is $48/16=3$ in those units. Check by adding $1/4+1/12=1/3$. For three components, start from the full reciprocal sum or combine two at a time. Simply multiplying all three and dividing by their sum would have the wrong units.
## Reduce resistors
Two components in series share a node with no other conducting branch. Charge cannot accumulate there steadily, so the same current passes through each. Their voltage drops add.
= V=IR_1+IR_2=I(R_1+R_2),\qquad R_s=R_1+R_2
Resistors in parallel connect between the same two nodes. They have the same voltage and their currents add.
= I=\frac{V}{R_1}+\frac{V}{R_2},\qquad \frac1{R_p}=\frac1{R_1}+\frac1{R_2}
A series equivalent exceeds each positive resistance. A parallel equivalent is smaller than the smallest branch resistance. Adding a parallel branch gives charge another route.
## Work outward, then back inward
A 4 Ω resistor is in series with a parallel pair of 6 Ω and 3 Ω, all across 12 V. Combine the pair to get $R_p=2$ Ω. The total is 6 Ω and total current 2 A. The series resistor drops 8 V. Both parallel branches have 4 V, carrying $4/6$ A and $4/3$ A. Their sum returns 2 A.
Record the voltage across each combined group as you undo the reduction. Using the full battery voltage on a group in series with another component would overestimate its current.
## Explain why capacitor formulas exchange roles
Parallel capacitors see the same voltage. The total charge delivered to their positive plates is $Q=C_1V+C_2V$, so $C_p=C_1+C_2$. In series, an initially neutral isolated junction between plates stays neutral. The charges on opposite sides of the junction are equal and opposite, forcing the same charge magnitude on either capacitor.
= V=\frac{Q}{C_1}+\frac{Q}{C_2},\qquad \frac1{C_s}=\frac1{C_1}+\frac1{C_2}
For 3 μF and 6 μF capacitors in series across 12 V, $C_s=2$ μF. Each stores 24 μC and the voltages are 8 V and 4 V. The smaller capacitance requires the greater voltage for the same charge.
~ capacitorPair
## Use stored energy to check the replacement
In a series connection each capacitor has energy $Q^2/(2C)$ with the same $Q$. Add the two energies and factor out the shared quantity.
= U_{\rm pair}=\frac{Q^2}{2}\left(\frac1{C_1}+\frac1{C_2}\right)=\frac{Q^2}{2C_s}
For the example above the energy on the 3 μF capacitor is $\tfrac12(24\ \mathrm{\mu C})(8\ \mathrm V)=96$ μJ. The other holds 48 μJ. The equivalent 2 μF capacitor at 12 V holds the same 144 μJ in total. In parallel the shared quantity is $V$. Adding $\tfrac12 C_1V^2$ and $\tfrac12 C_2V^2$ gives $\tfrac12 C_pV^2$. This also explains why the larger capacitor stores more energy in parallel and less in series.
@ Find every charge in a capacitor network
A 3.0 μF capacitor and a 6.0 μF capacitor are connected in series. The pair is connected in parallel with a 4.0 μF capacitor across a 12 V battery. All start uncharged. Find the voltage and charge magnitude on each once charging is complete.
The whole series pair spans 12 V. Its middle connection is isolated and initially neutral. The two plates meeting there must acquire opposite charges of the same magnitude.
**Follow the series branch.** Let the common charge magnitude be $Q$. The branch voltage is the sum of its two voltage drops.
= 12\ \mathrm V=\frac{Q}{3.0\ \mathrm{\mu F}}+\frac{Q}{6.0\ \mathrm{\mu F}}
Using microcoulombs and microfarads gives volts. The sum of reciprocals is $1/2$ per microfarad, giving $Q=24$ μC. Dividing by capacitance gives **8 V on the 3 μF capacitor** and **4 V on the 6 μF capacitor**.
**Follow the other branch.** The 4 μF capacitor connects directly to the two battery terminals. It has all 12 V, so $Q=4(12)=48$ μC.
**Check the source charge.** Only the first plate of the series pair and the positive plate of the parallel branch connect to the positive terminal. Together they take $24+48=72$ μC. That equals 12 V times an equivalent capacitance of 6 μF, the sum of the 2 μF series equivalent and 4 μF branch.
? A charged capacitor of capacitance $C$ at $V_0$ is disconnected and joined in parallel to an uncharged capacitor of $3C$. What final voltage do they share? | The total charge on the two connected positive-side plates stays $CV_0$. Their final capacitance is $4C$, so $V_f=CV_0/(4C)=V_0/4$. The stored energy becomes one quarter of the initial value. The redistribution transfers energy into the connecting circuit and surroundings.

# Kirchhoff’s junction rule and branching networks
A junction cannot absorb current indefinitely. If more charge entered than left, the local electric field would change until the flow adjusted. In an ordinary steady network the net current into a node is zero.
^ Clearing denominators in a junction equation
When several branches meet, a potential difference divided by each branch resistance gives several fractions involving the same unknown. Consider the numerical equation
= \frac{9-V}{3}=\frac V2+\frac V6
The smallest number divisible by 3, 2 and 6 is 6. Multiply **every term** by 6 to obtain $2(9-V)=3V+V$. Expanding gives $18-2V=4V$, so $V=3$. Substitute it back. The left side is 2 and the right side is $1.5+0.5$, confirming that charge flows out as quickly as it arrives.
## Derive the junction rule
Surround a junction with an imaginary surface. In a short time $\Delta t$, each incoming branch adds $I_{\rm in}\Delta t$ and each outgoing branch removes $I_{\rm out}\Delta t$. With negligible change in charge held at the junction, division by $\Delta t$ gives
= \sum I_{\rm in}=\sum I_{\rm out}.
A node with 3.0 A entering from one wire and 0.8 A leaving through another must send 2.2 A out of its only remaining wire. If a branch charges a capacitor, include the current arriving at that plate. A time-dependent plate charge is different from accumulation in the connecting wire junction.
~ junction
## Follow the effect of changing one branch
Use the negative battery terminal as zero. Call the potential where the current divides $V$, in volts. Then $(12-V)/2$ amperes arrives through the 2 Ω resistor. The sum leaving through the 6 Ω and adjustable $R$ branches must match that value.
= \frac{12-V}{2}=\frac V6+\frac VR
= V=\frac{12}{1+2/6+2/R}
At $R=12$ Ω the junction is at 8 V. At $R=6$ Ω it falls to 7.2 V. Adding an easier route raises the total current. This makes the first resistor take a bigger voltage drop, so the current in the **unchanged** 6 Ω branch falls from 1.33 A to 1.20 A. The battery voltage is fixed, while the voltage across the parallel group can vary.
## Solve a junction that has several sources
One node at unknown potential $V$ has three connections. A 2 Ω resistor leads to a fixed 12 V terminal, a 4 Ω resistor leads to a fixed 6 V terminal and a 4 Ω resistor leads to a common 0 V return. Choose currents leaving the node as positive. Ohm’s law converts each difference in potential into current.
= \frac{V-12}{2}+\frac{V-6}{4}+\frac V4=0
Multiply by four. The equation $2V-24+V-6+V=0$ gives $V=7.5$ V. The three signed currents are $-2.25$ A, $+0.375$ A and $+1.875$ A. Thus current arrives from the 12 V terminal and divides between the lower-potential destinations. The 6 V terminal receives current from the node even though it belongs to a source.
## Check a bridge
Two voltage dividers across one supply can have a wire or resistor linking their midpoint nodes. If the two ratios of upper to lower resistances match, the unloaded midpoint potentials match. Connecting a resistor between them then produces zero current. If the ratios differ, use the junction equations at both midpoints with the link included.
@ Predict whether the bridge wire carries current
A 12 V supply feeds two parallel branches. From the positive terminal to the negative terminal, the left branch has 2 Ω then 4 Ω, and the right branch has 3 Ω then 6 Ω. A 5 Ω resistor joins the two midpoints. Find its current and the current supplied by the battery.
Temporarily imagine the midpoint link removed. Calculate the two midpoint potentials from the same zero. Would reconnecting the link put any voltage across it?
**Test the open-link circuit.** Use the negative terminal as 0 V. The left branch carries $12/(2+4)=2$ A. Its midpoint lies $2(4)=8$ V above zero. The right branch carries $12/(3+6)=4/3$ A, putting its midpoint at $(4/3)(6)=8$ V.
**Restore the link.** These two potentials would drive a link current of
= I_{\rm link}=\frac{8-8}{5}=0\ \mathrm A
No charge leaves either midpoint through the link. Each incoming branch current can therefore continue through its own lower resistor. The trial voltages satisfy the junction rule with the link in place.
= I_{\rm source}=2+\frac43=\frac{10}{3}\ \mathrm A
Both branches put the same fraction of their voltage across the lower resistor because $4/(2+4)=6/(3+6)$. If one resistance changed, that balance could fail and the link would have to be included in both midpoint equations.
? A node is connected through three equal resistors to terminals at 0 V, 3 V and 12 V. Find the node voltage and current directions. | Adding the outward currents gives $[V+(V-3)+(V-12)]/R=0$. Hence $3V=15$ and $V=5$ V. Current enters from 12 V and leaves toward 3 V and 0 V. The two outward voltage differences sum to the inward difference of 7 V.

# Charging and discharging an RC circuit
Close a switch connecting an initially uncharged capacitor through a resistor to a battery. Current is initially large and gradually dies away, even though the wire and battery have not changed. The growing voltage on the capacitor explains why.
^ Solving an exponential for elapsed time
An exponential decrease multiplies the remaining amount by the same fraction over equal time intervals. If $Q/Q_0=e^{-t/\tau}$, use the natural logarithm to recover the exponent. The identity $\ln(e^z)=z$ gives
= \ln(Q/Q_0)=-t/\tau
Both ratios are dimensionless. For 20% remaining, $t=-\tau\ln(0.20)\approx1.61\tau$. A fraction below one has a negative logarithm, giving a positive time. For a quantity rising toward a final value, apply this calculation to the fraction of the original **gap** that remains. Reaching 80% of the final amount from zero leaves a 20% gap.
## Compare the first instant and the final state
Let $q$ be the magnitude on the positive plate. Its voltage is $q/C$. Applying the loop rule during charging gives
= \mathcal E=IR+\frac qC,\qquad I=\frac{\mathcal E-q/C}{R}.
At the first instant $q=0$, so $I_0=\mathcal E/R$. Finite current cannot change a capacitor’s charge by a finite amount in zero time. An initially charged capacitor therefore keeps its old voltage at the instant of switching. A long time after connection to a steady source, current into an ideal capacitor falls to zero. In this single loop $V_C=\mathcal E$ and $q_f=C\mathcal E$.
## Understand the exponential pattern
Let $D=q_f-q$ be the missing charge. The current equals $D/(RC)$. During a short interval $\Delta t$, the charge added is about $D\Delta t/(RC)$. Each equal short interval removes the same fraction of what is missing. Repeated fractional change produces an exponential. The time constant $\tau=RC$ has units of seconds since $\Omega\cdot\mathrm F=(\mathrm{V/A})(\mathrm{C/V})$.
= q(t)=C\mathcal E(1-e^{-t/(RC)}),\qquad I(t)=\frac{\mathcal E}{R}e^{-t/(RC)}
At one time constant the capacitor has gained about 63 percent of the final charge while the current has fallen to 37 percent of its original value. At five time constants charging is more than 99 percent complete.
## Build one time constant out of short steps
Set $\tau=RC$. During a short interval $\Delta t$ the capacitor receives about $I\Delta t=D\Delta t/\tau$ more charge. Subtract it from the deficit. Each step multiplies the remaining deficit by $1-\Delta t/\tau$. For ten steps covering one time constant this predicts
= \frac{D(\tau)}{D(0)}\approx(1-1/10)^{10}\approx0.349.
Using one hundred steps gives about 0.366. Each refinement accounts more closely for the current falling during a step. In the limit the fraction becomes $1/e\approx0.368$. An additional time constant multiplies the remaining amount by exactly the same fraction. This repeated multiplication explains both the exponential and the complementary shapes of the two voltage curves below.
~ rc
## Discharge and measure
Remove the battery and complete a loop through a resistor. The capacitor now drives current in the reverse direction through the resistor. The remaining charge and voltage decay as $q=q_0e^{-t/(RC)}$ and $V_C=V_0e^{-t/(RC)}$. The initial energy $\tfrac12 CV_0^2$ becomes thermal energy in the resistor.
With $R=20$ kΩ and $C=100$ μF, $\tau=2.0$ s. A 10 V capacitor drops to about 3.68 V in 2.0 s and 1.35 V in 4.0 s. Measure the time to reach $V_0/e$ or plot $\ln(V_C/V_0)$ against time. The line has slope $-1/(RC)$.
@ Find a capacitance from two discharge readings
A capacitor discharges through a 50 kΩ resistor. Its voltage falls from 8.0 V at $t=1.0$ s to 2.0 V at $t=4.0$ s. Find its capacitance without knowing its voltage at the start. When does it reach 1.0 V?
Divide the later reading by the earlier one. Exponential decay loses the same fraction over equal time intervals, wherever the clock starts.
**Eliminate the initial voltage.** In the law $V(t)=V_0e^{-t/(RC)}$, the unknown $V_0$ is common to both readings. Division leaves
= \frac{2.0}{8.0}=e^{-(4.0-1.0)/(RC)}
The natural logarithm undoes the exponential. Thus $\ln(1/4)=-3.0/(RC)$ with time in seconds and $RC=3.0/\ln4\approx2.16$ s.
**Recover the capacitance.** Convert 50 kΩ to $5.0\times10^4$ Ω before dividing.
= C=\frac{3.0/\ln 4}{5.0\times10^4}\ \mathrm F\approx43.3\ \mathrm{\mu F}
**Use the pattern.** Dropping to one quarter means two halvings occurred in 3.0 s. Each halving takes 1.5 s, so the voltage reaches 1.0 V at **5.5 s**. Falling from 2 V to 1 V takes as long as falling from 4 V to 2 V. A smaller voltage drives less discharge current.
? A larger resistor replaces the original one in a simple charging circuit with the same ideal battery. How do the initial current, final charge and charging time change? | The initial current $\mathcal E/R$ decreases. The final voltage still reaches the battery voltage, so the final charge $C\mathcal E$ is unchanged. The time constant grows in direct proportion to $R$, making the approach slower.
`);

addLessons('physics-2', 12, String.raw`
# Magnetic fields, poles and compasses
Bring a compass near a bar magnet. Its needle turns until its north-seeking end points along the local magnetic field. Mapping that direction at many points builds a picture of the field without requiring any visible material between the magnets.
^ Reading compass angles on a coordinate plane
Compass bearings often start at north and increase clockwise. A standard mathematical angle starts at east and increases counterclockwise. Sketch the axes first. If a direction is $\beta$ east of north, the vertical component is the adjacent side of the triangle.
= B_x=B\sin\beta,\qquad B_y=B\cos\beta
A 20 μT field pointing $30^\circ$ east of north therefore has components 10 μT east and about 17.3 μT north. Add fields component by component. Check the convention by setting $\beta=0$. The entire vector should point north. This method works even when north and east use different signs in your chosen coordinate system, provided you adjust the signs accordingly.
## Interpret a field diagram
Magnetic field $\vec B$ is a vector measured in tesla (T). Outside a bar magnet field lines run from its north pole to its south pole. Inside they continue from south to north, forming closed paths. Closely packed lines represent stronger field in a consistently drawn map. Dots represent arrows pointing out of the page toward you. Crosses represent arrows pointing into the page.
Like poles repel and unlike poles attract. Cutting a magnet in half leaves two smaller magnets, each with a north and a south pole. Microscopic magnetic moments arise from electron motion and intrinsic spin. In a ferromagnetic material many moments can align in regions called domains. A magnetized sample has a substantial net alignment.
~ compass
## Build the field map one direction at a time
At the midpoint of the dashed path, the field from the left pole region points up and to the right. The equally strong contribution toward the right pole region points down and to the right. The vertical components cancel and the horizontal components reinforce. Farther left, the nearer north pole dominates. Move far enough left and the horizontal component reverses. The compass rotates even though the magnet has stayed still.
To sketch one field line, mark the direction at a point and move a small distance **along that direction** before measuring again. The dashed track samples different field lines. Two field lines crossing at an ordinary point would require a single compass needle to point in two different directions there.
## Distinguish a turn from a net force
A small magnet in a uniform field can experience a torque. The field tends to align the magnet with itself. Once aligned the torque vanishes. In a uniform field the opposing forces on the two ends balance. A nonuniform field can also pull the magnet toward a stronger field region when aligned. An unmagnetized iron object near either pole can become magnetized and attracted.
## Add Earth’s field to a laboratory field
Superpose magnetic fields as vectors. A compass away from other magnets responds approximately to the horizontal component of Earth’s field. Suppose this points north with magnitude 30 μT. A nearby wire adds 40 μT east. The resulting horizontal field has magnitude $\sqrt{30^2+40^2}=50$ μT and lies $\tan^{-1}(40/30)\approx53^\circ$ east of north.
To map a small magnet, record the baseline compass direction first. Move the compass around the magnet at a fixed height. Trace small arrows tangent to the needle at each location. Far away the arrows return toward the baseline as the magnet’s contribution weakens.
@ Calibrate a coil using a compass
Earth’s horizontal magnetic field at a bench points north with magnitude 24 μT. A coil carrying 0.50 A makes a horizontal field due east, deflecting a small compass $30^\circ$ east of north. If coil field is proportional to current, what current produces a $60^\circ$ deflection?
The compass aligns with the vector sum. Draw a right triangle with Earth’s field as the northward leg and the coil’s field as the eastward leg.
**Connect an angle to a field.** The deflection starts at north, so its tangent is the eastward field divided by the northward field. If the coil produces $B_c=kI$, then
= \tan\theta=\frac{kI}{B_E}
The first reading gives $B_c=24\tan30^\circ\approx13.9$ μT and about 27.7 μT per ampere for the coil.
**Use the ratio.** With the same geometry and Earth field, division eliminates both $k$ and $B_E$.
= \frac{I_2}{I_1}=\frac{\tan60^\circ}{\tan30^\circ}=3
The current must rise to **1.50 A**. Doubling the angle here requires tripling the current because field strength is proportional to the tangent. Reversing the original current should give the same angle west of north. Unequal deflections could reveal a local background field or misaligned coil.
? A second magnet creates a field equal and opposite to the first at a point. What will a compass there indicate if all other fields are negligible? | The vector sum at that point is zero. There is no preferred aligning direction for a sufficiently small ideal compass. A real needle may respond to weak background fields or to variation of the field across its finite length.

# Force on a moving charge
An electric field can accelerate a charge from rest. A magnetic field acts on the part of the charge’s velocity perpendicular to that field. This produces a distinctive curved trajectory.
^ Separating motion along and across a field
Let $\theta$ be the angle from a field direction to the velocity. The component along the field is the adjacent leg $v\cos\theta$ and the perpendicular speed is $v\sin\theta$. If the total speed is 10 m/s and the parallel component is $-6$ m/s, use a right triangle.
= v_\perp=\sqrt{10^2-(-6)^2}=8\ \mathrm{m/s}
The negative sign tells you that the parallel motion points opposite the field. It disappears when finding a length. Only the perpendicular part bends into a circle in a uniform magnetic field. The other component carries the particle along the axis of the resulting helix.
## Determine direction and size
Experiments give the magnetic force magnitude on a particle of charge $q$ moving at speed $v$ at angle $\theta$ to the field.
= F_B=|q|vB\sin\theta=|q|v_\perp B
For positive charge point the fingers of your right hand along velocity and curl them toward the magnetic field through the smaller angle. Your thumb gives the direction of $\vec v\times\vec B$. Reverse this direction for negative charge. A positive particle moving right in a field into the page feels an upward force. A stationary particle or one moving along the field feels none.
Because the force is perpendicular to the velocity, it does no work. A static magnetic field alone leaves speed and kinetic energy unchanged. It can still change momentum by changing direction.
## Derive the radius and period
For motion perpendicular to a uniform field, magnetic force supplies the inward force at every point. Set $|q|vB=mv^2/r$ and divide by $v$. For a full turn the distance is $2\pi r$.
= r=\frac{mv}{|q|B},\qquad T=\frac{2\pi r}{v}=\frac{2\pi m}{|q|B}
A faster particle follows a bigger circle in the same period in the nonrelativistic model. If there is also velocity along the field, that component stays fixed while the perpendicular part rotates. The path is a helix with radius $mv_\perp/(|q|B)$ and advance per turn $v_\parallel T$.
~ magnetic
## Read the charge-to-mass ratio from a track
A source accelerates a particle from rest through a potential difference of magnitude $V$ before the particle enters the magnetic field at right angles. The electric field does work $|q|V=\tfrac12mv^2$. In the curved part of the track rearrange the radius equation to get $v=|q|Br/m$. Substitution eliminates the unknown speed.
= |q|V=\frac{q^2B^2r^2}{2m},\qquad \frac{|q|}{m}=\frac{2V}{B^2r^2}
Measure the diameter of a semicircular track and halve it before using this relation. At fixed voltage and field, two ions of equal charge with a mass ratio of four have a radius ratio of two. The heavier one enters more slowly. A comparison at **equal speed** would give a radius ratio of four instead.
## Balance electric and magnetic forces
In a velocity selector, perpendicular electric and magnetic fields are arranged so a beam traveling perpendicular to both feels opposing forces. A straight trajectory requires $|q|E=|q|vB$, so $v=E/B$. Both forces reverse for negative charge and the same speed still passes. Afterward a purely magnetic region can separate particles by $m/|q|$ through the measured radius.
@ Separate two ions after a speed selector
Positive ions enter moving right at $2.0\times10^5$ m/s. A field of 0.10 T points into the page. What electric field allows a straight path? After the electric field ends, two singly charged ions of masses $3.2\times10^{-26}$ and $4.8\times10^{-26}$ kg make semicircles in the same magnetic field. How far apart are their landing marks on the entrance line? Use $e=1.60\times10^{-19}$ C.
First balance the two perpendicular forces. In the magnetic region alone, the distance from entry to impact on the same straight boundary is a diameter.
**Select the speed.** For positive charge, rightward velocity crossed into the page gives an upward magnetic force. The electric force must be downward. Equating $qE=qvB$ gives
= E=vB=2.0\times10^4\ \mathrm{V/m}
The electric field points down. Charge cancels because both forces are proportional to it.
**Bend the selected beam.** Once the electric field ends, the magnetic force stays perpendicular to velocity, so it changes direction at fixed speed. Use it as the inward force.
= qvB=\frac{mv^2}{r},\qquad r=\frac{mv}{qB}
Substituting gives $r_1=0.40$ m and $r_2=0.60$ m. Both paths bend upward at entry. After each semicircle its displacement up the boundary is twice its radius. The marks are $2(0.60-0.40)=$ **0.40 m apart**. The heavier ion bends less sharply at the same speed and charge.
? A proton and an electron have equal momentum magnitudes perpendicular to the same field. Compare their radii and turning directions. | Since $r=p/(|q|B)$ and their charge magnitudes match, their radii are equal. For the same entry direction the opposite signs give opposite curvature. Their periods differ because the period depends on mass.

# Currents as sources of fields and forces
A current is moving charge. It creates a magnetic field around a wire, and in an external magnetic field the moving carriers can transmit a force to the wire itself. Keep these two roles separate when drawing directions.
^ Adding two terms with a changing distance
Put two wires at $x=0$ and $x=L$. At a point between them the distances are $x$ and $L-x$. If two opposite field contributions have equal coefficients, their signed sum contains
= \frac{1}{x}-\frac{1}{L-x}=\frac{L-2x}{x(L-x)}.
The denominator is positive everywhere between the wires. The numerator alone determines the sign, which changes at $x=L/2$. Try $x=L/4$ to check which side is positive. If the field directions agree, the two fractions add and cannot cancel. Determine their directions from the currents before doing this algebra.
## Map the field of a current
Point your right thumb along conventional current in a long straight wire. Your curling fingers give the circular field direction. Current out of the page gives counterclockwise circles. For distance $r$ small compared with the length of the straight wire and far from its ends,
= B=\frac{\mu_0 I}{2\pi r},\qquad \mu_0\approx4\pi\times10^{-7}\ \mathrm{T\,m/A}.
Circular symmetry makes the strength constant along a circle. The magnetic circulation around that circle is $B(2\pi r)=\mu_0 I$, giving the inverse-distance dependence. Add fields from different wires at the same observation point using directions first.
For a coil, curl fingers along its current. The thumb points through its interior toward the north end. In a long tightly wound solenoid, contributions from neighboring turns reinforce inside. The interior field far from the ends is approximately $\mu_0(N/L)I$ in air for $N$ turns over length $L$.
## Derive the force on a straight segment
A segment of length $\ell$ and area $A$ contains $nA\ell$ mobile carriers. Each feels a magnetic force of magnitude $|q|v_d B\sin\theta$ associated with its drift. Multiply and group $nA|q|v_d=I$.
= F=I\ell B\sin\theta
Use the direction of conventional current crossed into the external field. The sign of the mobile carrier is already included in the current direction. For a 0.20 m section carrying 3 A perpendicular to 0.50 T the force is 0.30 N.
## Predict the interaction between two wires
Wire 1 produces a field $\mu_0 I_1/(2\pi d)$ at parallel wire 2. That field is perpendicular to wire 2. Substituting into the force formula gives $F/\ell=\mu_0 I_1I_2/(2\pi d)$ for the magnitude using positive current sizes. Two right-hand rules show that currents in the same direction attract and opposite currents repel.
~ throughWire
## Distinguish a field measurement from a force measurement
Take the midpoint between the two wires in the model. At 0.10 m the field magnitude per ampere is $\mu_0/(2\pi\times0.10\ \mathrm m)=2.0$ μT/A. The left current gives a 6 μT upward contribution. With an inward current of 2 A on the right, the second field also points up and the total is 10 μT.
To find the force on the right wire, move the observation point **to that wire** and include only the field of the other wire. Twice the distance gives 3 μT there. An inward current crossed with an upward field points to the right, away from the left wire. The force per metre is $(2\ \mathrm A)(3\ \mathrm{\mu T})=6$ μN/m.
@ A point where two wire fields cancel
Two long wires perpendicular to the page carry 3.0 A and 9.0 A out of the page. They are 0.40 m apart, with the 3.0 A wire on the left. Find the zero-field point along the line joining them. Does zero field there mean the wires exert no force on one another?
Place your right thumb out of the page. Follow the curl of your fingers on the right of one wire and on the left of the other.
**Compare the fields.** Both magnetic fields circulate counterclockwise. Between the wires the left wire contributes an upward field and the right one a downward field. On the outer portions of the line, the two fields point the same way.
**Use the correct distance dependence.** Let $x$ be the distance from the left wire in meters. Each long wire produces a field proportional to $I/r$, so matching magnitudes gives
= \frac{3.0}{x}=\frac{9.0}{0.40-x}
Cross multiplication gives $1.20-3x=9x$, hence $x=0.10$ m. The zero lies closer to the weaker current.
**Evaluate the force at the wire.** At the right wire, the left wire alone makes an upward field. Its magnitude is $\mu_0(3.0)/(2\pi\cdot0.40)=1.5$ μT. A current out of the page in that field feels a leftward force. The wires still attract with force per length $9.0(1.5\times10^{-6})=1.35\times10^{-5}$ N/m.
? Two equal currents point out of the page from wires at equal distances left and right of a point. Find the field there. | Each current gives counterclockwise field lines. At the midpoint the left wire gives an upward field and the right wire a downward field. Equal distances and equal currents make the magnitudes equal, so the net field there is zero.

# Magnetic flux, Faraday’s law and Lenz’s law
Move a magnet toward a conducting loop and a current appears. Hold the magnet still and the current dies away in an ordinary resistive loop. The key observation is a change in how much magnetic field passes through the loop.
^ Projecting a tilted area
Hold a rectangular card of area $A=wh$ facing a beam of parallel light. Turn it by angle $\theta$ around its vertical edge. The height of the shadow stays $h$, and looking straight along the rays makes the width appear shortened to $w|\cos\theta|$.
= A_{\rm shadow}=A|\cos\theta|
For a signed projection choose one face as positive. A turn through $120^\circ$ exposes the opposite face and gives a signed area $A\cos120^\circ=-A/2$. The shadow itself still has area $A/2$. This is why the angle to a chosen normal matters when adding magnetic flux.
## Define magnetic flux
For a flat loop of area $A$ in a uniform field, choose a normal perpendicular to its surface. If $\theta$ is the angle between this normal and the field, the perpendicular field component is $B\cos\theta$. The signed magnetic flux is
= \Phi_B=BA\cos\theta.
One weber (Wb) equals one T·m². The flux magnitude is greatest when the field is perpendicular to the plane, and zero when the field lies in the plane. For nonuniform fields divide the surface into small patches and add each signed contribution. A change in field, enclosed area or orientation can change flux.
## Turn a flux change into a voltage
Faraday’s law is an experimental law. For a coil of $N$ identical turns the average induced emf is
= \mathcal E_{\rm avg}=-N\frac{\Delta\Phi_B}{\Delta t}.
Choose the positive loop direction by pointing the right thumb along the chosen normal and curling the fingers. The minus sign expresses Lenz’s law. The induced current creates a magnetic field opposing the change in flux. An increasing field out of the page calls for a field into the page, so the current is clockwise. If that outward field is decreasing, the current is counterclockwise.
With a resistance $R$ and negligible self-induction, $I=\mathcal E/R$. An open loop can have an induced emf without a sustained current. A graph of flux versus time gives emf from its signed slope multiplied by $-N$. Large constant flux produces zero emf.
~ flux
## Compute a pulse
A 50-turn coil of area 0.020 m² faces a perpendicular field rising from 0.10 T to 0.40 T in 0.20 s. Flux per turn increases by $0.020(0.30)=0.0060$ Wb. The emf magnitude is $50(0.0060)/0.20=1.5$ V. A 3.0 Ω loop carries 0.50 A during a uniform ramp.
## Predict the sequence of currents as a loop moves
A rectangular conducting loop with sides aligned to the page moves to the right into a strip of field directed out of the page. The strip is wider than the loop. Choose outward flux as positive. If the vertical side has length $h$, the overlap area initially grows at $hv$ per second. The flux slope is $Bhv$ and the negative emf means clockwise current.
While the loop is fully inside, the overlap is fixed. Even at full speed there is no induced emf. At the far edge the area decreases at the original rate, so a counterclockwise pulse follows. If the speed doubles, each pulse has twice the magnitude and half the duration. For constant resistance, these effects cancel in the charge transported during each pulse.
@ Rotate a loop and track the charge
A 20-turn coil of area 0.030 m² per turn and total resistance 6.0 Ω sits in a uniform 0.50 T field. Its chosen normal rotates from parallel to the field to $90^\circ$ away in 0.10 s. Find the average induced emf, total charge passing a wire cross section and current direction as seen from the tip of the chosen normal. Neglect self-inductance.
Write the flux through one turn at the start and at the end. Decide whether the positive flux increases or decreases. Follow the chosen normal as it turns.
**Compute the signed flux change.** The normal initially aligns with the field, so $BA\cos0^\circ=0.015$ Wb threads each turn. At the end the field lies in the plane of the loop and the flux is zero.
= \mathcal E_{\rm avg}=-20\frac{0-0.015}{0.10}=+3.0\ \mathrm V
**Identify the sense.** The induced field tends to preserve the decreasing positive flux. Its direction is along the chosen normal. With your right thumb toward the observer the fingers curl counterclockwise, so the current is **counterclockwise** during a monotonic turn.
**Count the charge.** Constant resistance lets us divide the average emf by resistance to obtain average current, 0.50 A. Thus $Q=I_{\rm avg}\Delta t=0.050$ C. A slower turn through the same angle would produce a smaller average current over a longer interval. The total charge $-N\Delta\Phi/R$ is unchanged.
? A closed loop falls toward a magnet, passes its center and continues away. Why can the induced current reverse even though the loop’s velocity keeps the same direction? | As the loop approaches, the linked flux grows. Once it passes the maximum, that same signed flux falls. The slope changes sign, so Faraday’s law requires opposite emf signs. In both stages the magnetic interaction resists the relative motion and converts mechanical energy into other forms.

# Moving rods, motors and generators
Slide a conducting rod along two rails joined by a resistor. A uniform magnetic field points into the page and the rod moves right, increasing the circuit area. Both the force on the carriers and the changing flux explain the induced voltage.
^ A product can change in two ways
Suppose a rectangle has a fixed side $\ell$ and a moving side at position $x$. Its area is $\ell x$, so a small change $\Delta x$ sweeps area $\ell\Delta x$. If the perpendicular field $B$ also changes, expand the new flux before subtracting the old value.
= \Delta\Phi=\ell[(B+\Delta B)(x+\Delta x)-Bx]
= \Delta\Phi=\ell(B\Delta x+x\Delta B+\Delta B\,\Delta x)
For a fixed field only the first term remains. For a stationary bar only the second remains. When both vary by finite amounts, include the last term or simply calculate the two endpoint fluxes and subtract.
## Derive a motional emf two ways
The rod has length $\ell$ across the rails. In time $\Delta t$ it sweeps area $\ell v\Delta t$. The magnetic flux changes in magnitude by $B\ell v\Delta t$. Faraday’s law gives $|\mathcal E|=B\ell v$ for the perpendicular geometry.
For an isolated moving rod, positive charge would be pushed up by $q\vec v\times\vec B$. Electrons gather at the lower end, leaving the top positive. In open-circuit equilibrium the electric field built by separation balances the magnetic force, $qE=qvB$. The voltage difference $E\ell$ again equals $B\ell v$.
## Account for energy
Close the circuit with total resistance $R$. The induced current has magnitude $B\ell v/R$ and points up the moving rod, creating an outward field to oppose the growing inward flux. The external field pushes the current-carrying rod left. To maintain steady speed apply an equal force to the right.
= F_{\rm pull}=I\ell B,\qquad P_{\rm pull}=F_{\rm pull}v=I\mathcal E=I^2R
The mechanical input supplies the thermal output. If the magnetic force instead accelerated the rod along its motion without an energy source, both kinetic and thermal energy would increase spontaneously. The opposing direction in Lenz’s law prevents this.
~ backEmf
## Turn the process around
In a motor a prescribed current in opposite sides of a rectangular loop experiences opposite forces. When their lines of action are separated they produce a torque. For $N$ turns in a uniform field the torque magnitude is $NIAB\sin\theta$, where $\theta$ is measured from the loop normal. In a generator an external agent rotates the loop. The flux $BA\cos(\omega t)$ varies periodically. Its slope is greatest when flux passes through zero and vanishes at flux extrema.
## Derive the turning effect from a pair of forces
Choose the rotation axis parallel to two opposite sides of a rectangular coil and perpendicular to the field. Call those sides length $a$ and their separation $b$. Each feels a force $IaB$ per turn. When the normal makes angle $\theta$ with the field, the perpendicular distance between the two lines of action is $b\sin\theta$. Each force has half that lever arm about the center. Their turning effects add even though their vector sum vanishes.
= \tau=2N(IaB)\frac{b\sin\theta}{2}=NIAB\sin\theta
At alignment the lever arm vanishes. An idealized direct-current motor uses a split ring to reverse the current every half turn so the torque keeps driving the same sense of rotation.
@ A sliding rod reaches terminal speed
A conducting rod of length 0.50 m bridges two horizontal rails joined at the left. A 0.20 N horizontal pull moves the rod right from rest in a uniform field of 0.80 T into the page. The total circuit resistance is 2.0 Ω. Ignoring friction and inductance, what steady speed does it approach? Where does the supplied energy go?
The growing loop area produces an emf proportional to speed. Express the magnetic force on the rod in terms of that current and then in terms of speed.
**Determine the opposing force.** As the rod moves right, flux into the page grows. Counterclockwise current creates an outward field. It runs up the moving rod, giving a leftward magnetic force. In time $\Delta t$ the additional area is $\ell v\Delta t$, so
= \mathcal E=B\ell v,\qquad I=\frac{B\ell v}{R}
The magnetic force magnitude is $I\ell B=B^2\ell^2v/R$. It grows with speed until the pull and magnetic force balance.
= v_{\rm terminal}=\frac{FR}{B^2\ell^2}=\frac{0.20(2.0)}{(0.80)^2(0.50)^2}
The limiting speed is **2.5 m/s**. The current then is 0.50 A. The pull supplies $Fv=0.50$ W and the circuit dissipates $I^2R=0.50$ W. Earlier, when the opposing force was smaller, some of the supplied energy increased the rod’s kinetic energy.
? A complete rectangular loop translates at constant speed entirely inside a uniform steady field. Does the same rod formula imply a net current? | Each side can experience charge separation, but the contributions on opposite sides cancel around the loop. Its area, orientation and field remain fixed, so the net flux change is zero. A current can appear while only part of the loop is entering or leaving the field.
`);

addLessons('physics-2', 13, String.raw`
# Rays, reflection and plane mirrors
Stand 1 m in front of a flat mirror. The light reaching your eyes has traveled in front of the mirror, yet your reflection appears 1 m behind it. The distinction between where rays travel and where they appear to originate is central to optics.
^ Angles from the surface and the normal
A normal is a line perpendicular to the surface at the point where the ray arrives. The acute angle to the surface and the acute angle to the normal must add to $90^\circ$. If the incoming ray makes $25^\circ$ with a mirror, its angle of incidence is
= \theta_i=90^\circ-25^\circ=65^\circ.
The reflected ray makes $65^\circ$ with the normal on the other side. Draw both ray segments from the point of incidence. The angle between the segments in front of the mirror is $130^\circ$. The change in travel direction is the supplement, $180^\circ-130^\circ=50^\circ$, because one ray is incoming.
## Trace a ray
Light in a uniform transparent medium travels in straight lines in the ray model. A ray gives the direction energy travels. Draw an arrow to show that direction. At a reflecting surface draw the **normal**, a line perpendicular to the surface at the point of incidence. Both incident and reflected angles are measured from that normal, in the same plane.
= \theta_{\rm incident}=\theta_{\rm reflected}
A ray making $20^\circ$ with a flat mirror makes $70^\circ$ with the normal. Its reflected ray also makes $70^\circ$ with the normal. On a rough surface each small patch still follows this rule. Different local normals scatter rays in many directions, producing diffuse reflection.
## Why equal angles produce an image
Take a luminous point A and reflect its location across the mirror to an imaginary point A′ at equal perpendicular distance behind it. Draw a line from A′ to your eye. It crosses the mirror at a point P. Right triangles on either side show that the incoming path A to P and outgoing path P to your eye make equal angles with the normal.
Every reflected ray reaching different observers extends backward to the same A′. No light actually travels through A′ in this setup. Such an image is **virtual** and cannot be projected there onto a screen. A real image is formed where actual rays converge. A plane mirror’s image is upright, equal in size and the same perpendicular distance behind the mirror as its object is in front.
~ planeMirror
## Apply the geometry
To see the top of your head, a ray must reflect halfway in height between your eyes and the top of your head. To see your feet, the relevant point is halfway between your eyes and the floor. Subtract these two heights. The minimum vertical mirror length for a full-body view is half your height, independent of your distance from the mirror.
## Follow the image when the mirror moves
Choose a coordinate increasing from the object toward the mirror. If the object stands at $x_o$ and the mirror at $x_m$, the perpendicular distance between them is $x_m-x_o$. The image lies that same distance farther along the line.
= x_i=x_m+(x_m-x_o)=2x_m-x_o
Keep the object fixed and move the mirror 10 cm away. The image moves 20 cm in the room. Keep the mirror fixed instead and move the object 10 cm toward it. The image moves 10 cm in the opposite direction, so the object and image approach each other by 20 cm. These are different motions despite the same magnitude of change in their separation.
@ Find the reflection point on a wall
Viewed from above, a lamp sits 2.0 m in front of a plane mirror. An observer is 4.0 m in front of the mirror and 3.0 m along the wall from the lamp’s nearest point. Where on the mirror does the ray from the lamp to the observer reflect? How far does it travel?
Reflect the lamp across the mirror on paper. Join its virtual image to the observer with a straight line. The crossing marks the point on the mirror.
**Unfold the path.** Replacing the incoming ray by its straight extension behind the mirror preserves its length and angle with the normal. This construction works because the reflection angles are equal. The observer and virtual lamp are separated by $4+2=6$ m perpendicular to the mirror and 3 m along it.
**Use similar triangles.** The crossing point sits 2 m of perpendicular travel from the virtual lamp, one third of the whole perpendicular separation. Its distance $s$ along the wall from the point nearest the lamp satisfies
= \frac{s}{3.0}=\frac{2.0}{6.0}
Hence $s=1.0$ m toward the observer’s end of the wall. The actual bent path and the unfolded straight line have equal lengths.
= D=\sqrt{6.0^2+3.0^2}\approx6.71\ \mathrm m
The incident and reflected tangents relative to the normal are $1/2$ and $2/4$. Their equality independently verifies the reflection point.
? A mirror rotates through $8^\circ$ while the incident ray stays fixed and the reflection stays on the same face. How far does the reflected direction turn? | The normal turns through $8^\circ$. It bisects the angle between the incoming ray traced backward and the outgoing ray. Holding one side fixed makes the outgoing direction turn by twice the normal’s rotation, or $16^\circ$.

# Spherical mirrors and the mirror equation
A concave mirror curves inward and can bring parallel rays to a real focus. A convex mirror bulges toward the object and sends parallel rays apart. Draw two rays from the same point on the object to determine the image.
^ Solving an equation with a reciprocal unknown
Given $1/f=1/p+1/q$, isolate the reciprocal containing $q$ before taking an inverse. Common denominators give
= \frac1q=\frac1f-\frac1p=\frac{p-f}{fp}.
For finite nonzero $p,f$ with $p\ne f$, flip the **whole fraction** to obtain $q=fp/(p-f)$. With $f=12$ cm and $p=8$ cm, $q=96/(-4)=-24$ cm. Substitute back to check the sign. The difference $1/8-1/24$ is $1/12$. If $p=f$, the reciprocal is zero and there is no finite image distance.
## Locate the focus
Let the principal axis pass through the center of curvature $C$ and the mirror’s vertex. The normal at any mirror point lies along the radius through $C$. A ray parallel to the axis striking a concave mirror at small height $h$ meets a radius tilted by a small angle $\theta\approx h/R$. Reflection tilts the returning ray through about $2\theta$ relative to the reversed axis. Its crossing distance is approximately
= f\approx\frac{h}{2\theta}\approx\frac R2.
This paraxial approximation uses rays close to the axis at small angles. Rays far from the axis can focus at different positions. For a convex mirror the reflected rays appear to come from a focus behind the mirror.
## Construct the image
A parallel incoming ray reflects through the near focus of a concave mirror, or reflects as though it came from the far focus of a convex mirror. Reverse this path for a second ray. A ray aimed along a radius through the center of curvature retraces its path. Use dashed backward extensions if reflected rays diverge.
For a real object take $d_o>0$. A real image in front of a mirror has $d_i>0$, a virtual one behind it $d_i<0$. A concave mirror has $f>0$ and a convex one $f<0$. Use signed heights, positive above the axis.
## Derive the equation from two triangles
A ray from the object tip reflecting at the vertex makes equal angles with the axis on its two sides. Similar triangles give the signed magnification $m=h_i/h_o=-d_i/d_o$. The ray arriving parallel at height $h_o$ crosses the axis at $f$ after reflection. Its line gives $h_i/h_o=1-d_i/f$. Equate the ratios and divide by $d_i$.
= -\frac{d_i}{d_o}=1-\frac{d_i}{f}
= \frac1f=\frac1{d_o}+\frac1{d_i},\qquad m=-\frac{d_i}{d_o}
For $f=15$ cm and $d_o=45$ cm, $1/d_i=1/15-1/45=2/45$. The 22.5 cm real image has $m=-0.5$, so it is inverted and half-size. Inside the focus a concave mirror gives a virtual, upright, enlarged image. A convex mirror gives a reduced upright virtual image for a real object.
~ mirror
## Make a prediction before substituting numbers
Write $f=-F$ for a convex mirror, where $F$ is the positive distance from the mirror to its virtual focus. Subtract $1/d_o$ from the mirror equation and take the reciprocal.
= d_i=-\frac{Fd_o}{F+d_o},\qquad m=\frac{F}{F+d_o}
For any positive object distance the image distance is negative, and its magnitude is smaller than $F$. The magnification lies between zero and one. Now consider a distant object. As $d_o$ becomes large, $d_o/(F+d_o)$ approaches one, so the image moves close to the focus. For a very close object the magnification approaches one. Over such a short distance the curved surface behaves almost like a plane mirror.
@ Design a magnifying mirror
A concave mirror should make an upright image three times as tall as an object 12 cm in front of it. Find the image position, focal length and radius of curvature in the paraxial approximation.
An upright image has a positive height ratio. Use the signed magnification before the mirror equation. Draw the virtual image behind the mirror if the image distance comes out negative.
**Use the height information.** The ray that reflects at the mirror’s vertex forms similar triangles with object and image. Their signed heights give $m=-d_i/d_o$. An upright image three times taller means $m=+3$.
= d_i=-m d_o=-3(12\ \mathrm{cm})=-36\ \mathrm{cm}
The image is 36 cm behind the mirror. The reflected rays diverge as though they originated there.
**Infer the focus.** Substituting the signed distances in the mirror equation gives
= \frac1f=\frac1{12\ \mathrm{cm}}-\frac1{36\ \mathrm{cm}}=\frac1{18\ \mathrm{cm}}
Thus the focal length is **18 cm**. Near the axis, a spherical mirror focuses parallel rays halfway to its center of curvature, so $R\approx2f=36$ cm. The object lies between vertex and focus. That placement is consistent with an upright, enlarged virtual image.
? A convex mirror has focal length $-20$ cm and the object is 30 cm away. Where is the image? | Compute $1/d_i=-1/20-1/30=-1/12$ in inverse centimeters. The image lies 12 cm behind the mirror. Its magnification is $-(-12)/30=+0.40$, so it is upright and reduced.

# Refraction, Snell’s law and internal reflection
A straight straw appears displaced at the water surface because light changes speed at the boundary. A wavefront construction explains which way the rays bend and why the frequency stays the same.
^ Using an inverse sine and checking its range
To solve $\sin\theta=s$ for a refracted angle between $0^\circ$ and $90^\circ$, use the inverse sine in degree mode. For $s=0.60$, this gives about $36.9^\circ$. You can check with the sine of that angle.
= \arcsin(0.60)\approx36.9^\circ
The notation $\sin^{-1}$ on the calculator means this inverse operation. The reciprocal $1/\sin\theta$ is a different number. A ratio above 1 cannot be the sine of any real angle. In refraction this can be a physical result. Check which medium is incident before deciding whether the absence of a transmitted ray makes sense.
## Define refractive index
The index $n=c/v$ compares light speed in vacuum, $c\approx3.00\times10^8$ m/s, with its wave speed $v$ in a transparent medium. A higher index means a smaller speed. At a stationary boundary the oscillations on the two sides have to keep time. Frequency remains fixed. Since $v=f\lambda$, wavelength changes in the same ratio as speed.
= \lambda_{\rm medium}=\frac{\lambda_0}{n}
For light of vacuum wavelength 600 nm in glass of index 1.50, the wavelength is 400 nm and the speed is $2.00\times10^8$ m/s. Frequency is $5.00\times10^{14}$ Hz in both.
## Construct the transmitted direction
Draw successive parallel wavefronts perpendicular to the incident rays. Their intersections with the boundary are separated by some distance $D$ along it. Projecting that spacing onto the incoming ray direction gives $\lambda_1=D\sin\theta_1$, with $\theta_1$ measured from the normal. The transmitted wavefronts match those same intersection points, so $\lambda_2=D\sin\theta_2$.
= \frac{\sin\theta_1}{\sin\theta_2}=\frac{\lambda_1}{\lambda_2}=\frac{v_1}{v_2}=\frac{n_2}{n_1}
= n_1\sin\theta_1=n_2\sin\theta_2
Entering higher index bends an oblique ray toward the normal. At normal incidence there is no bend even when the speed changes. A parallel-sided slab in air gives two opposite bends, so the emerging ray is parallel to the initial one but can be shifted sideways.
## Find the critical angle
Going from higher $n_1$ to lower $n_2$, the refracted angle grows until it reaches $90^\circ$. At that point $\sin\theta_c=n_2/n_1$. Beyond it Snell’s law would require a sine larger than one. No propagating ray enters the second medium and total internal reflection occurs at an ideal interface. Glass of index 1.50 facing air gives $\theta_c\approx41.8^\circ$.
~ snell
## Explain why the bottom of a pool appears higher
Imagine a ray that leaves a coin at depth $d$ and reaches the surface a horizontal distance $x$ from the point directly above it. In water $\tan\theta_w=x/d$. Trace the emerging ray backward into the water in a straight line. It appears to come from depth $d'$ with $\tan\theta_a=x/d'$.
= \frac{d'}{d}=\frac{\tan\theta_w}{\tan\theta_a}\approx\frac{\sin\theta_w}{\sin\theta_a}=\frac{n_a}{n_w}
The approximation works for viewing nearly straight down, when cosines of both angles are nearly one. With air above water a 1.33 m depth looks close to 1.00 m. At large viewing angles the tangent ratio changes, so a single apparent depth need not fit every observer.
@ Which rays can leave a pool?
A point light source is 2.0 m below a flat water surface. Take the refractive indices of water and air as $4/3$ and 1.00. Find the radius of the circle on the surface through which light can escape directly. Ignore scattering.
Draw the vertical above the source. At the edge of the circle the transmitted ray would run along the surface, and the incident ray is at the critical angle from the vertical.
**Find the limiting angle.** Snell’s law connects the angle in water to the angle in air. At the limit $\sin\theta_{\rm air}=1$, so
= \sin\theta_c=\frac{n_{\rm air}}{n_{\rm water}}=\frac34
The critical angle is about $48.6^\circ$. Rays striking at larger angles undergo total internal reflection.
**Convert the angle to a radius.** From the source to the surface, the vertical leg of the right triangle is the depth $h$. The horizontal leg $r$ is opposite the critical angle. Since $\cos\theta_c=\sqrt{1-(3/4)^2}=\sqrt7/4$,
= r=h\tan\theta_c=(2.0\ \mathrm m)\frac{3}{\sqrt7}
The limiting radius is **2.27 m**. The same cross section works in every horizontal direction, giving a circular boundary. Increasing the depth spreads this circle in direct proportion to depth while leaving the critical angle fixed.
? A ray enters water of index 1.33 from air at $30^\circ$ from the surface. Find its angle in water from the normal. | The incident angle from the normal is $60^\circ$. Use $\sin\theta_2=(1.00/1.33)\sin60^\circ=0.651$. The result is about $40.6^\circ$, closer to the normal as expected for a slower medium.

# Thin lenses and ray diagrams
A thin glass lens in air changes the directions of rays at its two curved surfaces. A lens thicker at its center usually bends parallel rays inward. A lens thinner at its center spreads them. The result depends on the index difference between the lens and its surroundings.
^ Signed heights from similar triangles
Put the lens at the origin and draw a straight ray through its center. If the object tip is at $(-p,h)$ and the image tip lies on the same line at $(q,h')$, the slope is the same on either side of the origin.
= \frac{h}{-p}=\frac{h'}q,\qquad \frac{h'}h=-\frac qp
An object 30 cm to the left with a 4 cm height gives $h'=-2$ cm when the image is 15 cm to the right. A negative height means the tip lies below the axis. A negative image coordinate instead means the image is on the object side.
## Choose three reference rays
Draw a horizontal optical axis through the lens center and mark a focal point a distance $|f|$ on each side. Draw a real upright object on the left. In the thin-lens approximation, a ray through the optical center continues straight. A ray parallel to the axis emerges through the far focus for a converging lens or as though it came from the near focus for a diverging lens.
A third ray through the near focus of a converging lens emerges parallel. For a diverging lens aim it toward the far focus to get parallel output. The intersection of two outgoing rays gives the image of the object tip. If only their backward extensions meet, draw those as dashed lines to locate the virtual image.
## Derive the thin-lens relation
For a real object to the left set $d_o>0$. Take a real image on the outgoing side as $d_i>0$ and a virtual image on the incoming side as $d_i<0$. Converging lenses have $f>0$ and diverging lenses have $f<0$.
The straight center ray gives $h_i/h_o=-d_i/d_o$. The ray at height $h_o$ leaving toward the far focus has slope $-h_o/f$, so its height after traveling signed distance $d_i$ is $h_i=h_o(1-d_i/f)$. Equating gives
= \frac1f=\frac1{d_o}+\frac1{d_i},\qquad m=\frac{h_i}{h_o}=-\frac{d_i}{d_o}.
~ lens
## Predict qualitative changes
For a converging lens with the object beyond $2f$, the real inverted image is reduced and lies between $f$ and $2f$. At $2f$ it is equal in size. Between $f$ and $2f$ it is enlarged beyond $2f$. At $f$ the outgoing rays are parallel, producing no finite image. Inside $f$ the virtual image is upright and magnified. A diverging lens with a real object produces an upright reduced virtual image between the lens and near focus.
## How much room does a projector need?
For a real image on a screen the object and image distances are both positive. Their sum $D=d_o+d_i$ is the distance from object to screen. The lens equation gives $d_od_i=fD$. Square the difference of the distances and substitute for their product.
= (d_o-d_i)^2=D^2-4fD=D(D-4f)
The left side cannot be negative, so $D\ge4f$. With a 15 cm lens you need at least 60 cm from object to screen. At the limiting distance each side measures 30 cm and the image is inverted with the original size. With more room, two lens positions give sharp images. Interchanging the two distances turns an enlargement into a reduction.
@ Project an image four times taller
A converging thin lens has focal length 10 cm. A student wants a sharp image of a 3.0 cm arrow on a screen, enlarged by a factor of four. How far from the lens should the arrow and screen be, and which way will the image point?
The screen requires actual converging rays. Use the center ray to relate the two distances to the required magnification before using the focal length.
**Fix the signs from the setup.** The arrow is a real object and the screen receives a real image, so both distances are positive. The center ray crosses the axis and reaches the opposite side of it, making the height ratio negative.
= m=\frac{h_i}{h_o}=-\frac{d_i}{d_o}=-4
Thus $d_i=4d_o$. Place this constraint in the lens equation so only one unknown remains.
= \frac1f=\frac1{d_o}+\frac1{4d_o}=\frac5{4d_o}
Solving gives $d_o=5f/4=12.5$ cm. Put the screen **50 cm beyond the lens**. The image height is $-4(3.0)=-12$ cm, indicating a downward arrow for an upward object.
Check the ray diagram. An object just beyond the near focus produces an image beyond twice the focal length on the far side. Both distances fit that expectation.
? A converging lens has $f=12$ cm and a 2 cm tall object is placed 8 cm away. Find the image position and height. | $1/d_i=1/12-1/8=-1/24$, so the virtual image is 24 cm away on the object side. Magnification is $+3$, giving an upright image 6 cm high. A screen on the far side cannot catch this image.

# Testing a lens and combining optical elements
A sharp image on a screen gives a way to measure focal length. When a second lens is added, the image formed by the first becomes the object for the second. Both tasks require a careful distance reference.
^ Changing the origin for the next lens
Use one horizontal coordinate system for the entire drawing. Let light travel rightward from a first lens at $x=0$ to a second at $x=L$. If the first lens alone would make an image at $x=b$, compare that coordinate with the next lens position.
= p_2=L-b
For $L=50$ cm and $b=35$ cm the rays reach the second lens as if launched from 15 cm to its left. If $b=65$ cm instead, the rays are still converging as they enter it, giving $p_2=-15$ cm. A final signed distance $q_2$ from that lens corresponds to the original coordinate $L+q_2$.
## Find the focal length in a lab
Place an illuminated object, a converging lens and a screen at the same height along a ruler. Start with an object several focal lengths away. Adjust the screen for the sharpest image. Measure both distances from the lens center for a thin lens. Estimate focus uncertainty from the range over which the image looks equally sharp.
Rearrange the lens equation to $1/d_i=-1/d_o+1/f$. Plot $1/d_i$ vertically against $1/d_o$ horizontally for several object positions. The predicted slope is $-1$ and the intercept is $1/f$. An intercept of 5.0 m⁻¹ gives $f=0.20$ m. A failure to focus when the object lies inside the focal distance is predicted by the model.
Partly covering the lens reduces the light reaching each image point. For an ordinary object visible through the remaining aperture the whole image remains, usually dimmer. Each object point sends a bundle of rays through many parts of the lens.
## Follow a ray bundle through two lenses
A first lens at coordinate 0 has $f_1=10$ cm. An object at $-30$ cm gives $d_{i1}=15$ cm and $m_1=-0.50$. A second lens at coordinate $+45$ cm with $f_2=12$ cm sees a real object at $+15$ cm. Its object distance is $45-15=30$ cm.
= \frac1{d_{i2}}=\frac1{12}-\frac1{30}=\frac1{20}
The final image lies 20 cm to the right of the second lens, at coordinate $+65$ cm. Since $m_2=-20/30$, the total magnification $m_1m_2=+1/3$. Two inversions yield an upright image.
~ relayLens
## Track two different distances
Call the separation $L$ in centimetres. The first image stays fixed at 15 cm even as the second lens moves. Its distance from that lens becomes $L-15$. The second lens equation then gives
= d_{i2}=\frac{12(L-15)}{L-27},\qquad x_{\rm final}=L+d_{i2}
At $L=31$ cm, the image forms 48 cm beyond the second lens, at 79 cm on the ruler. Move the lens right to 39 cm. The new object distance is 24 cm, exactly twice the focal length. The image distance is also 24 cm, placing the image at 63 cm. The lens moved right but the screen has to move left to stay in focus.
If an incoming bundle is already converging toward a point beyond the second lens, that point is a virtual object for this lens. Its object distance is negative under the same convention.
@ Intercept a converging beam with a second lens
An object is at $x=-30$ cm and a converging lens of focal length 10 cm is at $x=0$. A second, diverging lens of focal length $-10$ cm is at $x=10$ cm. Where does the final image form? Is it upright or inverted relative to the original object?
Find where the beam would focus without the second lens. If it is already converging toward a point beyond lens 2, that point acts as a virtual object for lens 2.
**Trace the first lens.** In inverse centimeters, $1/d_{i1}=1/10-1/30=1/15$. The beam would converge at $x=15$ cm, with $m_1=-15/30=-0.50$.
**Use a signed object distance.** The second lens intercepts the beam 5 cm before that intended focus. The incoming rays aim toward a point on the outgoing side of lens 2. This is a virtual object, so $d_{o2}=10-15=-5$ cm. The negative focal length describes a diverging lens.
= \frac1{d_{i2}}=-\frac1{10}-\frac1{-5}=\frac1{10}
The refracted rays still converge, but now 10 cm beyond lens 2. The final image is real at $x=20$ cm. The second magnification is $m_2=-10/(-5)=+2$, and $m_1m_2=-1$. The final image is inverted and the same height as the original. The diverging lens has moved the focus farther along the path.
? A distant scene projects sharply onto a screen 18 cm behind a lens. Estimate the focal length and explain the approximation. | Parallel incident rays meet at the focus. Algebraically, a very large $d_o$ makes $1/d_o$ negligible in the lens equation, leaving $1/f\approx1/d_i$. Thus $f\approx18$ cm. A finite object distance would make the true focal length a little smaller.
`);

addLessons('physics-2', 14, String.raw`
# Waves, oscillations and energy transfer
Give one end of a rope a quick upward flick. A pulse travels along the rope. Tie a ribbon in the middle. It moves up and down as the pulse passes but does not travel to the far end. This separates the motion of the medium from the motion of a disturbance.
^ Dividing a length into repeated intervals
A series of equally spaced crests can be labeled 0, 1, 2, 3 and 4. The distance between the first and last contains **four** complete intervals even though you counted five crests.
= \lambda=\frac{x_{\rm last}-x_{\rm first}}{N_{\rm crests}-1}
For five consecutive crests spanning 12 m, the wavelength is 3 m. The same counting rule works for arrival times at a fixed detector. If eight consecutive crests pass from 2 s to 16 s, the seven periods take 14 s, giving 2 s per period. Use matching points in the cycle at both ends.
## Identify what oscillates
In a transverse mechanical wave the medium moves perpendicular to the direction the disturbance travels. On a stretched string the ribbon can move vertically while energy travels horizontally. In a longitudinal wave the medium oscillates along the propagation direction. Sound in air consists of moving regions of compression and rarefaction. A graph of pressure against position can look sinusoidal even though the air moves longitudinally.
Mechanical waves require interactions between neighboring parts of a medium. Electromagnetic waves consist of changing electric and magnetic fields and can cross empty space. A moving particle of matter is distinct from either type of propagating disturbance.
## Measure a repeating pattern
Amplitude $A$ is the largest deviation from equilibrium. Wavelength $\lambda$ is the shortest distance between points in the same phase, for example successive crests. A crest to the next trough is $\lambda/2$. Period $T$ is the time between successive crests passing a single location. Frequency $f=1/T$ counts cycles per second.
In one period the pattern travels exactly one wavelength. Distance divided by time yields
= v=\frac{\lambda}{T}=f\lambda.
A wave with frequency 5 Hz and wavelength 0.80 m travels at 4.0 m/s. A point of the string does not move along the string at that speed. Its transverse speed changes throughout the cycle.
~ waveParticles
## Relate a compression to particle displacement
The two waves in the model have a 0.50 s period. Start the lower wave at zero time. The orange particle sits at equilibrium. Its neighbors to the left are displaced left and its neighbors to the right are displaced right. Local spacing has increased, so this region is a rarefaction.
Advance to 0.25 s. The orange particle is back at its original position, but now neighbors on both sides are displaced toward it. Smaller spacing means greater density and a compression. The strongest compression can therefore occur where a particle’s displacement is **zero**. In another quarter second the disturbance advances a further metre and the local arrangement repeats.
## Explain intensity
Intensity is time-averaged energy transmitted per time per area perpendicular to propagation, $I=P/A_{\rm area}$. For waves of the same kind, frequency and medium in the linear regime it scales with amplitude squared. Twice the displacement involves twice the particle speeds and four times the typical kinetic energy.
For an isotropic source spreading constant power over spheres without absorption, $I=P/(4\pi r^2)$. Doubling distance quarters intensity and halves the amplitude. Real sources may be directional.
@ Move a detector away from a point source
An ideal point source radiates 12 W of sound equally in all directions in open air. A small detector faces it at 2.0 m and is then moved to 6.0 m. Find the intensity at each location and the ratio of pressure amplitudes. Ignore absorption and reflections.
Imagine a sphere passing through the detector with the source at its center. The same 12 J crosses each sphere every second. What area shares that energy?
**Spread the power.** At radius $r$ the energy crosses an area $4\pi r^2$. Intensity is the power per unit area, giving
= I_1=\frac{12}{4\pi(2.0)^2}\approx0.239\ \mathrm{W/m^2}
= I_2=\frac{12}{4\pi(6.0)^2}\approx0.0265\ \mathrm{W/m^2}
Tripling the radius increases the spherical area ninefold. Each detector-sized patch now receives one ninth as much power.
**Connect to the wave amplitude.** In the same air, for weak traveling sound waves, intensity is proportional to the square of the oscillating pressure amplitude. Both the pressure variation and the induced particle speed grow in proportion to amplitude, so their product scales as amplitude squared.
= \frac{\Delta p_{2,\max}}{\Delta p_{1,\max}}=\sqrt{\frac{I_2}{I_1}}=\frac13
The pressure amplitude falls to one third. A fixed source frequency still determines how many compressions arrive each second.
? A source doubles its frequency on the same ideal string at fixed tension. What changes? | Wave speed is set by the string properties and stays fixed. Since $v=f\lambda$, the wavelength halves. The period also halves, while the amplitude depends on how strongly the source drives the string.

# Reading wave graphs and writing a wave equation
A snapshot of a wave at one instant and a recording made at one point can look identical. The horizontal axis tells you whether the spacing between peaks measures length or time.
^ Reading a phase in radians
A phase angle records a fraction of a cycle. Multiplying by $2\pi$ turns a count of cycles into radians. For a wave repeating every $\lambda$ in space and every $T$ in time, the quantities $x/\lambda$ and $t/T$ count spatial and temporal cycles.
= \phi=2\pi\left(\frac{x}{\lambda}-\frac tT\right)
At $x=3\lambda/4$ and $t=T/4$, the phase is $\pi$. Adding one wavelength raises it by $2\pi$ without changing its sine or cosine. Increasing position by one wavelength while also waiting one period keeps the phase exactly fixed. This identifies motion toward increasing $x$.
## Encode a repeating shape
A sine or cosine completes one cycle when its argument increases by $2\pi$. A spatial change of one wavelength must produce that phase change. Define the wave number $k=2\pi/\lambda$ in radians per meter. A time change of one period also gives one cycle, so the angular frequency is $\omega=2\pi/T=2\pi f$.
At time zero write a snapshot as $y(x,0)=A\cos(kx+\phi)$. If the whole shape moves to the right at speed $v$, its value at $x$ later came from $x-vt$ in the first snapshot. Replace $x$ by $x-vt$.
= y(x,t)=A\cos(kx-\omega t+\phi),\qquad \omega=kv
Following a crest means keeping the phase fixed. If $t$ increases then $x$ must increase for the minus sign above. A plus sign between $kx$ and $\omega t$ gives travel to the left for positive $k,\omega$. The same pattern can describe the electric field component of a light wave.
## Recover constants from graphs
A string snapshot has peak-to-trough height 6.0 cm and successive crests 2.0 m apart. Then $A=0.030$ m and $k=\pi$ rad/m. At the origin, peaks arrive every 0.50 s, giving $\omega=4\pi$ rad/s and $v=4.0$ m/s. If a crest begins at the origin and travels right, $y=0.030\cos(\pi x-4\pi t)$ in meters for $x$ in meters and $t$ in seconds.
## Infer the motion of one point
For a right-moving wave, look just left of the point in the current snapshot. That part arrives next. If the spatial graph rises to the right, the left-hand neighbor is lower, so this point is moving down. A left-moving wave uses the right-hand neighbor. A single snapshot without direction information leaves this ambiguous.
~ traveling
## Fix the initial phase from two observations
Suppose $y=A\cos(kx-\omega t+\phi)$ and the point at the origin starts at half its positive maximum and is rising. At $x=t=0$ the equation gives $\cos\phi=1/2$. Both $\pi/3$ and $-\pi/3$ fit this height. The direction of motion distinguishes them.
At the origin, a short time later the argument has decreased by a small positive amount $\omega\Delta t$. Starting at $\pi/3$ this moves it toward zero, where cosine is largest. Starting at $-\pi/3$ it moves farther from zero and the height falls. The rising motion therefore selects $\phi=\pi/3$ up to whole cycles. Measuring only the displacement would leave two possible phases.
@ Which way is the wave moving?
A string has the snapshot $y(x,0)=0.040\sin(\pi x)$ with distances in meters. At $x=0$ the string is moving upward. The next upward crossing of equilibrium there occurs 0.50 s later. Write a traveling-wave equation and determine the direction and speed.
The snapshot slopes upward at the origin. If the shape shifts left, which neighboring part of that snapshot arrives at the origin a moment later?
**Read the two scales.** The coefficient of $x$ is $k=\pi$ rad/m, so a full spatial cycle $2\pi/k$ is 2.0 m. The same-direction crossings are one period apart. Thus $T=0.50$ s and $\omega=2\pi/T=4\pi$ rad/s.
**Choose the time sign.** Slightly to the right of the origin the snapshot is positive. To bring that part to the origin next, the pattern must move left. Choose a plus sign so that at $x=0$ a small positive time gives a positive displacement.
= y(x,t)=0.040\sin(\pi x+4\pi t)
Track a crest by keeping its phase fixed. If time increases by $\Delta t$, then $\pi\Delta x+4\pi\Delta t=0$. Thus $\Delta x/\Delta t=-4.0$ m/s. The wave travels **left at 4.0 m/s**, while individual pieces of string oscillate vertically.
? A right-moving wave is $y=0.02\sin(5x-20t)$ in SI units. Find speed, period and wavelength. | The coefficients give $k=5$ rad/m and $\omega=20$ rad/s. Thus $v=\omega/k=4$ m/s, $T=2\pi/20\approx0.314$ s and $\lambda=2\pi/5\approx1.26$ m. The 0.02 m coefficient is amplitude.

# Boundaries, polarization and wave speed
When a wave reaches a boundary, the second region’s physical properties determine what can continue and what is reflected. A boundary can change wave speed, direction or the allowed orientation of oscillation.
^ Projecting an amplitude and then squaring it
A vector of length $E$ making angle $\theta$ with an axis has projection $E\cos\theta$ along that axis. Suppose a measured quantity is proportional to the **square** of the amplitude. Then its transmitted fraction is
= \frac{(E\cos\theta)^2}{E^2}=\cos^2\theta.
At $60^\circ$ the amplitude ratio is $1/2$, so the intensity ratio is $1/4$. For a second projection, measure its angle from the axis that just set the polarization. Two successive $60^\circ$ changes retain $1/4$ of $1/4$, which is $1/16$ of the original polarized intensity.
## Relate speed to string tension
Imagine riding alongside a small pulse moving on a taut string. In that frame the shape stays still while string material passes through the curved part at speed $v$. A small piece of length $\Delta s$ with local radius of curvature $R$ has mass $\mu\Delta s$, where $\mu$ is mass per length.
The two tension forces of magnitude $F_T$ point almost oppositely. Their small inward resultant is approximately $F_T\Delta\theta=F_T\Delta s/R$. This supplies the inward acceleration $v^2/R$.
= F_T\frac{\Delta s}{R}=\mu\Delta s\frac{v^2}{R},\qquad v=\sqrt{\frac{F_T}{\mu}}
A heavier string at the same tension transmits the wave more slowly. A stationary boundary is driven at the frequency of the incoming wave. The transmitted wave has that same frequency, so entering a slower medium shortens the wavelength.
## Predict the sign of the reflected pulse
At a rigid support the endpoint cannot move. When a displacement $+y$ reaches that point, the returning wave must contribute $-y$ there at the same instant. This cancellation holds throughout the pulse, so the whole reflected pulse is inverted.
Now attach the end to a light ring that slides without friction on a vertical rod. A ring with negligible mass needs negligible net vertical force. The string must meet it horizontally so the vertical tension component vanishes. Two mirror-image pulse shapes of the **same** sign cancel their slopes at the ring while adding their heights. The endpoint can briefly reach twice the incident displacement. At a junction with another string, some of the energy can also leave through the transmitted pulse.
## Select an oscillation direction
A transverse wave traveling along one axis can oscillate in different perpendicular directions. A polarizer transmits the component along its transmission axis. For an incident linearly polarized electric field of amplitude $E_0$ making angle $\theta$ with that axis, projection gives $E=E_0\cos\theta$.
= I=I_0\cos^2\theta
This is Malus’s law, obtained because intensity is proportional to squared field amplitude. An ideal first polarizer transmits half the average intensity of unpolarized light because the average of $\cos^2\theta$ over orientations is one half. A second polarizer then uses the angle measured from the first. Longitudinal sound in air has no independent transverse vibration direction to select this way.
~ polarizers
## Try a third filter
Two perpendicular ideal polarizers transmit no light. Insert a third at $45^\circ$ between them. Starting from unpolarized intensity $I_0$, the first transmits $I_0/2$, the middle passes half of that and the last passes half again. The result is $I_0/8$.
@ A pulse crosses into a heavier string
A string of mass per length 0.010 kg/m joins one of 0.040 kg/m. Both have tension 100 N. A 25 Hz wave travels from the light string to the heavy one. Find the speeds and wavelengths. What happens to the reflected pulse at the junction?
The joined ends must oscillate together. Determine which wave property is fixed by that common motion and which depends on the string’s inertia.
**Use the transverse force balance.** The curvature of a small piece makes the tension at its ends point in slightly different directions. The resulting inward force for a given curvature and tension is the same on either string. More mass per length $\mu$ reduces the wave speed according to $v=\sqrt{F_T/\mu}$.
= v_1=\sqrt{100/0.010}=100\ \mathrm{m/s}
= v_2=\sqrt{100/0.040}=50\ \mathrm{m/s}
**Match the junction motion.** Both sides repeat at 25 Hz. In one period each wave travels one wavelength, so $\lambda_1=100/25=4.0$ m and $\lambda_2=50/25=2.0$ m.
Part of an incoming upward pulse reflects as a **downward pulse**. The heavier string resists the imposed motion more strongly. In the limit of an extremely heavy second string, the junction barely moves, so the reflected displacement must cancel the incoming one there. With finite masses part of the pulse is also transmitted upright.
? A vertically polarized wave passes through a filter inclined $60^\circ$ to vertical. What fractions of field amplitude and intensity remain? | The transmitted field is the projection $E_0\cos60^\circ=E_0/2$. Intensity depends on the square, so $I/I_0=1/4$. There is no initial factor of one half because the incident wave is already polarized.

# The electromagnetic spectrum and sound
An explosion on a distant airless moon can send light toward a spacecraft. Sound from the explosion cannot travel through the surrounding vacuum. Identifying the mechanism of propagation is essential before using speed, frequency or arrival time.
^ Undoing a base-ten logarithm
If $a=\log_{10}x$, the definition says $10^a=x$. On the decibel scale, first divide the level difference by 10 and then raise 10 to that power. This recovers the intensity ratio.
= \frac{I_2}{I_1}=10^{(\beta_2-\beta_1)/10}
A 15 dB increase gives $10^{1.5}=10\sqrt{10}\approx31.6$ times the intensity. A decrease of the same size gives its reciprocal, about 0.0316. Two increases of 15 dB add to 30 dB while their intensity factors multiply to 1000. A logarithm is useful when the underlying values span many powers of ten.
## Follow an electromagnetic wave
In a plane electromagnetic wave in vacuum the electric and magnetic fields oscillate perpendicular to each other and to the direction of propagation. The direction of $\vec E\times\vec B$ gives the travel direction. In vacuum $E_0=cB_0$. Both fields reach their extrema together. Their oscillations carry energy across space.
In order of increasing frequency, the spectrum runs from radio waves through microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays. Within visible light red has lower frequency and longer wavelength than violet. All have the same speed $c$ in vacuum, so $\lambda=c/f$. A radio pulse and an X-ray pulse emitted together in vacuum arrive together even when their wavelengths differ enormously.
In a transparent material the phase speed is $c/n$. The frequency is set by the source and remains fixed across a stationary boundary. A change in index with frequency causes dispersion, allowing a prism to separate colors.
## Follow a sound wave
A vibrating surface pushes neighboring air molecules into a compression and then permits expansion. Molecular collisions pass the pressure disturbance along. Speed depends on the medium’s stiffness and inertia. In air near room temperature it is roughly 343 m/s and generally increases as the air warms. Higher frequency corresponds to higher perceived pitch for a pure tone. Greater pressure amplitude gives greater intensity.
A sound level can be expressed on a logarithmic decibel scale, $\beta=10\log_{10}(I/I_{\rm ref})$ dB. Increasing intensity tenfold adds 10 dB. Doubling it adds about 3 dB. For sound in air the conventional intensity reference is $10^{-12}$ W/m².
~ soundLevel
## Convert a distance change to a level change
Suppose no sound is absorbed between two detectors. Divide the two intensities $P/(4\pi r^2)$ to remove the unknown source power. Subtracting two logarithmic levels is equivalent to taking the logarithm of this intensity ratio.
= \beta_2-\beta_1=10\log_{10}\frac{I_2}{I_1}
= 20\log_{10}\frac{r_1}{r_2}\ \mathrm{dB}
Moving from 1 m to 4 m divides intensity by sixteen. The level change is $10\log_{10}(1/16)\approx-12.0$ dB, taking a 70 dB reading down to 58 dB. The physical intensity at that point is $10/16=0.625$ μW/m². Dividing a decibel reading by sixteen would treat a logarithmic scale as a linear one.
## Compare travel times
If a flash and a sharp sound are emitted simultaneously at distance $d$, their arrival delay is $\Delta t=d/v_{\rm sound}-d/c$. Over ordinary distances in air the light time is negligible. A three-second delay corresponds to about 1030 m. For an echo measured from emission to return, divide $v\Delta t$ by two because the wave travels both ways.
@ Combine two sound levels
One small machine produces 70 dB at a detector. Another independently produces 80 dB there. What level does the detector register with both running? Assume uncorrelated sources and negligible background.
Decibels use a logarithmic scale. Convert each level to a multiple of the same reference intensity before adding the intensities.
**Undo the logarithm.** A sound level $\beta=10\log_{10}(I/I_{\rm ref})$ means $I/I_{\rm ref}=10^{\beta/10}$ when the numerical level is in decibels. Thus the two separately measured intensities are
= I_1=10^7 I_{\rm ref},\qquad I_2=10^8 I_{\rm ref}
**Add what the detector receives.** For uncorrelated sources the interference contribution averages to zero over time. The average energy arriving per second per area is the sum.
= I_{\rm total}=1.1\times10^8 I_{\rm ref}
= \beta_{\rm total}=10\log_{10}{(1.1\times10^8)}\approx80.41\ \mathrm{dB}
The combined level is only **0.41 dB above the louder machine**. The weaker machine adds one tenth as much intensity as the stronger one. Two equal independent 80 dB sources would instead double intensity and add about 3 dB. For coherent waves, a fixed phase difference can change the local result.
? Two pulses travel $3.0\times10^8$ m through empty space. One is radio and the other visible. Which arrives first? | Each travels at $3.0\times10^8$ m/s, so both take about 1 s. Their frequencies and energies per photon differ. Neither difference gives an advantage in vacuum travel speed.

# The Doppler effect
A siren’s pitch can fall abruptly as a vehicle passes you even when the siren steadily emits the same frequency. Count the rate at which successive wavefronts reach an observer to explain the change.
^ Comparing a moving observer with a moving source
A listener can meet more crests each second by moving toward them. If the crest spacing stays fixed, a 10% increase in the closing speed multiplies the arrival rate by 1.10.
A moving source can instead reduce the spacing by 10% while the wave speed at a stationary listener stays fixed. This multiplies the arrival rate by
= \frac{1}{1-0.10}=\frac{1}{0.90}\approx1.111.
The two increases are close but unequal. A percentage change in a denominator must be inverted. Write down what happens to the spacing and the speed relative to the listener before combining the factors.
## Move the source
Let sound speed in still air be $v$, source frequency $f_s$ and emission period $T_s=1/f_s$. During one period a wavefront travels $vT_s$. A source approaching a stationary listener at speed $v_s$ advances $v_sT_s$ before releasing the next front. The spacing ahead is smaller.
= \lambda_{\rm front}=(v-v_s)T_s,\qquad f_{\rm heard}=\frac{v}{v-v_s}f_s
Behind the retreating source the spacing is $(v+v_s)T_s$ and the frequency is lower. The source motion changes the spacing. The wave itself still travels at the medium’s sound speed.
~ doppler
## Move the listener
For a stationary source the wavelength remains $v/f_s$. A listener moving toward the incoming fronts at speed $v_o$ meets them at a relative speed $v+v_o$, so the frequency is $(v+v_o)f_s/v$. For motion along the line joining source and listener combine the two effects.
= f_{\rm heard}=f_s\frac{v+v_o}{v-v_s}
In this convention use positive $v_o$ for a listener moving toward the source and positive $v_s$ for a source moving toward the listener. Use negative values for motion away. Both speeds are measured relative to the medium. The simple wavefront model assumes subsonic motion.
A 500 Hz siren travels toward a stationary listener at 20 m/s with $v=340$ m/s. The listener hears $500(340/320)\approx531$ Hz. After the siren moves directly away, the result is $500(340/360)\approx472$ Hz.
## Predict the shift of a reflected wave
A stationary instrument sends a tone toward a flat panel moving directly toward it at speed $u$. The panel first acts as a moving listener. Its surface receives $f_1=f_s(v+u)/v$ cycles per second. The reflection must follow those oscillations at the panel, which now acts as an approaching source sending sound back toward the instrument. Applying the second factor gives
= f_{\rm return}=f_1\frac{v}{v-u}=f_s\frac{v+u}{v-u}
With $v=340$ m/s, $u=10$ m/s and $f_s=330$ Hz the returning frequency is 350 Hz. Counting just the panel’s motion as a listener would give only about half the observed change.
## Distinguish light
Light can also show a Doppler shift, even in vacuum. Recession gives a lower frequency and longer wavelength, a redshift. Approach gives a blueshift. The sound formula assumes a material medium. For light the exact relation comes from relativity. At low relative speeds along the line of sight, the magnitude of the fractional frequency shift is approximately speed divided by $c$.
@ Find the speed of a moving source
A stationary detector measures 510 Hz as a source approaches in a straight line and 450 Hz as it travels directly away. Assume constant speed, constant emitted frequency and still air with sound speed 340 m/s. Find the source speed and emitted frequency.
One emitted period lets the source move forward a distance $uT$ while a crest moves $vT$ through the air. Write the forward and backward crest spacings before dividing the frequency readings.
**Find the spacings.** Let $v$ be the sound speed and $u$ the positive source speed. Ahead of the source, successive crests are $(v-u)T$ apart. Behind it the spacing is $(v+u)T$. The detector counts crests at the wave speed divided by spacing.
= f_a=\frac{v f_0}{v-u},\qquad f_r=\frac{v f_0}{v+u}
**Remove the unknown emitted frequency.** Dividing gives $f_a/f_r=(v+u)/(v-u)$. Cross multiply and collect the terms containing $u$.
= u=v\frac{f_a-f_r}{f_a+f_r}=340\frac{60}{960}
The source speed is **21.25 m/s**. Substitution into the approach equation gives $f_0=510(340-21.25)/340\approx478.1$ Hz. The result lies between the readings, as expected. Their ordinary average, 480 Hz, misses the unequal effects of the two different wavelength denominators.
? A source and listener travel together at constant separation through still air, one following the other at 15 m/s. Is the received frequency shifted? | For a source behind the listener, $v_s=+15$ m/s and $v_o=-15$ m/s. The reduced wavelength ahead and reduced encounter speed give equal factors $v-15$ in denominator and numerator. Their ratio is one and the pitch is unchanged.
`);

addLessons('physics-2', 14, String.raw`
# Superposition, beats and standing waves
Cross two pulses on a string. While they overlap, each point takes the algebraic sum of the two displacements. Afterward each pulse continues in its original direction in a linear medium. This superposition principle explains both reinforcement and cancellation.
^ Why adding close frequencies produces beats
Two trigonometric identities come from expanding $\cos(a+b)$ and $\cos(a-b)$. Add them and the two sine products cancel. The result is
= \cos(a+b)+\cos(a-b)=2\cos a\cos b.
For two oscillations at 252 and 248 Hz, choose $a=2\pi(250)t$ and $b=2\pi(2)t$. The fast 250 Hz motion is multiplied by a slowly varying factor $2\cos b$. That factor repeats twice each second, yet its **magnitude** reaches a maximum at both positive and negative peaks. The result is four loudness maxima each second, matching the frequency difference.
## Compare phases where waves meet
For two coherent sources of equal frequency starting in phase, a path difference $\Delta r$ adds phase difference $2\pi\Delta r/\lambda$. Whole wavelengths give constructive interference. Half-odd multiples, $(m+\tfrac12)\lambda$, give destructive interference. Include any initial or reflection phase shifts as well. Complete cancellation requires matching amplitudes.
~ interference
A stationary interference pattern needs a stable phase relationship. Adding two waves of amplitude $A$ in phase gives amplitude $2A$ and four times one wave’s intensity at that point. Other locations can be dark. Across the full pattern, interference redistributes energy.
## Hear beats
For slightly different frequencies $f_1$ and $f_2$, their relative phase drifts by $2\pi(f_1-f_2)t$. Each time it changes by a whole turn the waves line up again. The loudness rises and falls at $f_{\rm beat}=|f_1-f_2|$. Tones of 256 Hz and 260 Hz give four loudness maxima per second.
## Fit waves between boundaries
Two equal waves traveling in opposite directions on the same string can add to $y=2A\sin(kx)\cos(\omega t)$. A node always has zero displacement. Adjacent nodes are separated by $\lambda/2$ and an antinode of maximum amplitude lies halfway between. With fixed ends a length $L$ must fit a whole number of half-wavelengths.
= L=n\frac{\lambda_n}{2},\qquad f_n=\frac{nv}{2L},\quad n=1,2,3,\ldots
The standing-wave form comes directly from adding $A\sin(kx-\omega t)$ and $A\sin(kx+\omega t)$. Expand each sine using $\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b$. The opposite terms cancel, leaving $2A\sin(kx)\cos(\omega t)$. The time factor changes sign together everywhere, while the factor $\sin(kx)$ sets the local size and sign of the oscillation.
Where $kx$ is a multiple of $\pi$, the position factor vanishes at **every** time. Elsewhere the string can still pass through zero whenever $\cos(\omega t)=0$. A photograph of a straight string at one instant therefore cannot identify all the nodes. Compare several frames and look for points that never move.
~ standing
An air column open at both ends also supports this sequence, with displacement antinodes at both ends. A closed end is a displacement node and pressure antinode. With one closed and one open end the length fits an odd number of quarter-wavelengths. The frequencies are $v/(4L),3v/(4L),5v/(4L),\ldots$ ignoring end corrections.
@ Measure sound speed with a sliding piston
A tube is open at one end and closed by a movable piston at the other. With a 500 Hz source, two consecutive resonances occur at air-column lengths 0.16 m and 0.50 m. Find the sound speed. If the shorter resonance is the fundamental, estimate the correction to the measured length at the open end.
The closed end fixes a displacement node. The open end has a displacement antinode just outside the tube. Each successive allowed pattern inserts one more node-to-node interval.
**Fit the boundaries.** Call the extra effective length $\delta$. The fundamental stretches from a node to the nearest antinode, a quarter wavelength. The next mode has three quarters of a wavelength.
= L_1+\delta=\lambda/4
= L_2+\delta=3\lambda/4
**Subtract to remove the unknown correction.** The difference of lengths is $\lambda/2$. This applies to any two consecutive resonances if the same end correction is valid.
= \lambda=2(0.50-0.16)=0.68\ \mathrm m
A wave travels one wavelength in each cycle, so $v=f\lambda=500(0.68)=340$ m/s. Since the shorter length is the fundamental, the effective quarter wavelength is 0.17 m. Subtracting the measured 0.16 m gives **a 1.0 cm end correction**. The longer resonance checks the result because $0.50+0.01=3(0.68)/4$ m.
? A string fixed at both ends has three loops between successive nodes over a 1.20 m length. Wave speed is 80 m/s. Find frequency. | Each loop spans half a wavelength. Thus $1.20=3\lambda/2$ and $\lambda=0.80$ m. The frequency is $80/0.80=100$ Hz. This is the third harmonic, with two interior nodes and two end nodes.

# Diffraction at a single slit
Waves passing through an opening spread into the region behind it. This bending and spreading is diffraction. It becomes especially noticeable when the width of the opening is comparable to the wavelength.
^ Relating a screen coordinate to an angle
Let $L$ be the distance straight ahead to a flat screen and $y$ the distance to one side of its center. A right triangle gives the exact relations
= \tan\theta=\frac yL,\qquad \sin\theta=\frac{y}{\sqrt{L^2+y^2}}.
For $y=0.05L$, the sine is about 0.04994 and the tangent is 0.05000. They are close because the hypotenuse barely exceeds $L$. At $y=L$, the tangent is 1 and the sine only about 0.707. For wide patterns, solve for the angle using sine and then locate the point using tangent.
## Treat the opening as many sources
Imagine every small part of a slit of width $a$ sending out a wavelet. On the centerline of a distant screen the distances are nearly equal. The contributions arrive in phase, giving a bright central maximum for light.
At viewing angle $\theta$ from the centerline, rays from the top and bottom edges travel distances differing by approximately $a\sin\theta$. Draw parallel outgoing rays and project the slit width onto their propagation direction to see the sine. All points between the edges contribute intermediate path lengths.
## Derive the first and later minima
Divide the slit into two equal halves. Pair a point in the upper half with the corresponding point halfway down the slit. Their separation is $a/2$. If $(a/2)\sin\theta=\lambda/2$, each pair cancels. That condition gives the first dark direction, $a\sin\theta=\lambda$.
For the next minimum divide the slit into four equal strips, pairing neighboring strips. Each pair cancels if $(a/4)\sin\theta=\lambda/2$. Continuing gives
= a\sin\theta=m\lambda,\qquad m=\pm1,\pm2,\ldots
The zero direction is bright. This equation locates dark fringes for a single slit. A physical minimum requires $|m\lambda/a|\leq1$. For a very narrow slit there may be no first dark direction on a forward screen.
## Calculate the width
At a screen distance $L$ the position is $y=L\tan\theta$. At small angles in radians, $\sin\theta\approx\tan\theta\approx\theta$. The first dark locations lie about $\lambda L/a$ on either side. The central maximum therefore has width $2\lambda L/a$.
For 500 nm light, a 0.20 mm slit and a screen 2 m away, the width is $2(5.0\times10^{-7})(2)/(2.0\times10^{-4})=0.010$ m. Narrowing the slit broadens the maximum even though less total light may enter.
~ slit
## Know when the screen approximation fails
Suppose the slit width is only twice the wavelength. Then the first minimum has $\sin\theta=1/2$ and $\theta=30^\circ$. The distance from the center is $L\tan30^\circ=L/\sqrt3$. The full central width is about $1.155L$. Using the small-angle expression would give $L$, about 13 percent too small.
At the second minimum the sine would have to equal one. That direction runs parallel to the screen, so no second dark fringe appears at a finite position there. As $a$ falls toward $\lambda$, even the first minimum moves farther and farther out. Check which dark orders exist before estimating the width of a measured pattern.
@ Infer the width of a narrow slit
Light of wavelength 600 nm illuminates a single slit. A screen 1.50 m away shows a central bright band 18.0 mm wide between its first dark edges. Find the slit width and the position of the next dark edge on the right.
Use half the central width as the distance from the center to the first minimum. To explain why a whole wavelength appears in the first-dark condition, pair points across the slit.
**Pair the opening.** A ray from the top edge and one from the midpoint have a path difference $(a/2)\sin\theta$. When this equals $\lambda/2$, each point in the top half has an opposing partner in the bottom half. The first minimum therefore satisfies $a\sin\theta_1=\lambda$.
**Translate the screen measurement.** The distance to either first minimum is $y_1=9.0$ mm. The ratio $y_1/L=0.006$ is small, so $\sin\theta_1\approx\tan\theta_1=y_1/L$.
= a\approx\frac{\lambda L}{y_1}=\frac{(6.00\times10^{-7})(1.50)}{0.0090}
This gives **0.100 mm**. For the second minimum divide the slit into four strips and pair neighboring strips. The required path difference across the whole slit is $2\lambda$. At these small angles $y_2\approx2y_1=18.0$ mm right of center. The central band spans both sides of the origin.
? Red and blue light pass separately through the same slit. Which pattern has the wider central band, and why? | Red has the longer wavelength in the same medium. A larger viewing angle is required to accumulate a half-wavelength difference between paired parts of the slit. Its first dark directions lie farther from the axis, so the central band is wider.

# Double slits and diffraction gratings
Where a single slit has contributions from a continuous opening, two very narrow slits can be treated as a pair of coherent sources. Their separation determines the spacing of bright and dark bands.
^ Counting allowed integer orders
Suppose an interference condition is $d\sin\theta=m\lambda$. The integer $m$ can be zero, positive or negative. Since $|\sin\theta|\le1$, any possible order must satisfy
= |m|\le d/\lambda.
For $d=2.4\lambda$ the allowed integers are $-2,-1,0,1,2$. The central maximum counts once, so there are five directions. If $d/\lambda$ is exactly an integer, the outermost mathematical solutions are at $\pm90^\circ$. A flat screen a finite distance directly ahead cannot collect rays traveling exactly parallel to its surface.
## Compare the two path lengths
Illuminate two slits separated center to center by $d$ with one monochromatic plane wave at normal incidence. At a distant screen point viewed at angle $\theta$, the paths are nearly parallel. Their difference is the projection $d\sin\theta$.
For in-phase slits an integer number of extra wavelengths brings two crests together. A half-wavelength more pairs a crest with a trough.
= d\sin\theta=m\lambda\quad\text{(bright)}
= d\sin\theta=(m+\tfrac12)\lambda\quad\text{(dark)}
Here $m$ is an integer. At the center $\theta=0$ both waves travel equal distances, so the pattern has a bright central maximum. A dark fringe can still receive some light if the slit intensities differ.
## Relate angle to the ruler
The exact screen position in a flat screen perpendicular to the axis is $y=L\tan\theta$. For small angles $\tan\theta\approx\sin\theta$. Then $y_m\approx m\lambda L/d$ and the difference between successive bright positions is
= \Delta y\approx\frac{\lambda L}{d}.
~ fringes
To measure wavelength, measure the distance from order $-5$ to $+5$ and divide by ten spacings. Then $\lambda\approx d\Delta y/L$. Using several orders reduces the fractional effect of a ruler reading error. Large angles require the sine and tangent separately.
## Add many slits
A grating has many regularly spaced slits. The same bright condition $d\sin\theta=m\lambda$ makes neighboring slits reinforce, and therefore all slits reinforce. More illuminated slits make primary maxima narrower. If a grating has 500 lines per millimeter, $d=(1/500)$ mm $=2.0\times10^{-6}$ m. Larger wavelength spreads a given nonzero order to larger angle.
Real slits have a width $a$ as well as separation $d$. Each slit supplies a diffraction envelope. A double-slit maximum can be missing where a single-slit minimum occurs.
## Locate missing orders
Consider two slits whose centers are separated by four times the width of either slit, $d=4a$. The two centers reinforce in order $m$ when $\sin\theta=m\lambda/d$. But the light from within each slit cancels in its first dark direction at $\sin\theta=\lambda/a$. Equate those directions.
= \frac{m\lambda}{d}=\frac{\lambda}{a}\quad\Rightarrow\quad m=\frac da=4
The expected fourth bright fringe is absent on each side. The central diffraction band contains orders $0,\pm1,\pm2,\pm3$, seven bright fringes when all these angles are accessible. At the next single-slit minimum the eighth interference order disappears. The ratio $d/a$ determines this coincidence even if a different wavelength moves the pattern across the screen.
@ How many bright orders are possible?
A diffraction grating has 600 lines per millimeter and is illuminated normally with light of wavelength 500 nm. Which principal orders can occur? Find the angle of the outermost order and compare it with a small-angle prediction.
The condition for constructive interference involves a sine. Use its largest possible magnitude to set a bound on the integer order before calculating an angle.
**Convert the line density.** One millimeter contains 600 equal spacings, so the separation between neighboring slits is $d=10^{-3}/600=1.667\times10^{-6}$ m.
**Apply the phase condition.** Rays from adjacent slits differ in path by $d\sin\theta$. A whole number of wavelengths puts them in phase.
= |\sin\theta|=\frac{|m|\lambda}{d}\le1
= |m|\le\frac{d}{\lambda}=3.33
Orders $-3,-2,-1,0,1,2,3$ are possible, giving **seven principal directions**. In the third order $\sin\theta=0.90$, so $\theta\approx64.2^\circ$ from the normal.
Replacing sine by the angle in radians would give 0.90 rad, about $51.6^\circ$. The discrepancy is large because the outermost order is far from the center. Use the full sine relation and $y=L\tan\theta$ for a screen at such angles.
? A student doubles slit separation and moves the screen twice as far away. How does the near-center bright spacing change? | The ratio $L/d$ remains the same, so for unchanged wavelength the near-center spacing stays the same. The actual angular separation decreases because $d$ increased. The more distant screen compensates.

# Thin films and reflection phase shifts
A soap film reflects different colors at different thicknesses. Light reflected at the front surface combines with light that travels through the film, reflects at the back surface and returns. Both the path and the reflections affect phase.
^ Combining half-cycle phase changes
Two waves agree in phase whenever their phase difference is a whole number of cycles. Represent a single reflection reversal by half a cycle. Count extra travel in wavelengths **inside** the film, then add the relative reflection shift.
= 1.5\ \text{cycles}+0.5\ \text{cycle}=2\ \text{cycles}
In this case the waves reinforce. If both reflections reverse the wave, their relative reflection shift is zero. The same travel difference of 1.5 cycles then leaves the waves half a cycle apart. Subtract whole cycles to see whether a crest meets a crest or a trough.
## Count optical path
For near-normal incidence and film thickness $t$, the second ray travels an extra distance $2t$ in a film of index $n_f$. Its wavelength inside is $\lambda_0/n_f$. The extra number of cycles is therefore $2n_ft/\lambda_0$. Expressing the difference as $2n_ft$ lets us compare directly with the vacuum wavelength.
When light reflects from a boundary toward a higher-index medium, its electric field gains a half-cycle phase reversal in this model. Reflection toward a lower-index medium adds no such reversal. Count the two reflections separately. If both reverse, the relative reflection shift is zero, just as if neither reversed.
## Decide which thickness is bright
For zero or two reversals, reflected rays reinforce at $2n_ft=m\lambda_0$ and cancel most strongly at $2n_ft=(m+\tfrac12)\lambda_0$. For exactly one reversal the reflection already supplies half a cycle, exchanging the conditions.
= 2n_ft=(m+\tfrac12)\lambda_0\quad\text{(bright, one reversal)}
= 2n_ft=m\lambda_0\quad\text{(dark, one reversal)}
Choose $m=0,1,2,\ldots$ consistent with a physical thickness. At a very thin air wedge between glass plates, one reflection reverses, so the contact is dark in reflected light. With unequal reflected amplitudes a minimum can have residual brightness.
## Design a coating
A coating of index 1.25 lies between air and glass of index 1.50. Reflection at air to coating reverses phase, as does reflection at coating to glass. The relative reflection shift is zero. To minimize reflected light of vacuum wavelength 550 nm, the least positive thickness must add half a path cycle.
= 2(1.25)t=\tfrac12(550\ \mathrm{nm}),\qquad t=110\ \mathrm{nm}
This quarter-wavelength thickness in the film makes the returning waves out of phase. Perfect cancellation also requires matching amplitudes. With little absorption, a reflected minimum corresponds to increased transmission.
~ filmPhase
## Derive the intensity between maxima and minima
Suppose each returning wave has field amplitude $E_0$ and their total phase difference is $\delta$ radians, including any reflection shifts. At time $\tau$, represent the two oscillations by $E_0\cos(\omega\tau)$ and $E_0\cos(\omega\tau+\delta)$. The cosine addition identity gives a combined amplitude of magnitude $2E_0|\cos(\delta/2)|$. Since intensity scales as amplitude squared,
= \frac{I}{I_{\max}}=\cos^2\left(\frac{\delta}{2}\right).
Two identical reversals leave $\delta=2\pi(2n_ft/\lambda_0)$ from propagation alone, where $t$ here denotes thickness. With just one reversal add $\pi$. The resulting intensity fraction becomes the sine squared of half the propagation phase. This is why a peak of one curve aligns with a minimum of the other.
@ Recover a film thickness from two missing colors
A transparent film of index 1.40 is surrounded by air. At normal incidence two neighboring minima in reflected light occur at vacuum wavelengths 600 nm and 450 nm. Find the film thickness. Assume the index is constant over these wavelengths.
The upper reflection reverses phase and the lower reflection does not. For reflected darkness, the extra round-trip path must contribute an integer number of cycles. The shorter wavelength fits one additional cycle.
**Count both phase contributions.** Reflection from lower to higher index adds half a cycle to the first ray. The second ray travels twice through the film with no reversal at the lower face. For destructive interference the travel contribution must be a whole number of cycles.
= 2nt=m\lambda_1=(m+1)\lambda_2
**Find the otherwise unknown order.** Use nanometers throughout. Then $600m=450(m+1)$, so $150m=450$ and $m=3$. The optical path is $3(600)=1800$ nm, also $4(450)=1800$ nm.
= t=\frac{1800\ \mathrm{nm}}{2(1.40)}\approx643\ \mathrm{nm}
The film thickness is **about 643 nm**. A single missing color could fit many thicknesses. Identifying the minima as neighbors fixes the difference of their integer orders, giving enough information to choose one thickness.
? A soap film of index 1.33 in air is viewed in reflected 532 nm light at normal incidence. Find the least positive thickness for a bright region. | Only the air-to-film reflection reverses phase. The round trip must add a further half-cycle for reinforcement. Thus $t=\lambda_0/(4n_f)=532/(4\times1.33)=100$ nm.
`);

addLessons('physics-2', 15, String.raw`
# Photons, matter waves and probability
A very weak beam of light reaches a detector in individual events. Send it through two slits and many events build up interference fringes. Individual energy transfers are discrete, while the distribution of detection locations reflects wave interference.
^ Connecting probability with the expected count
A probability of 0.02 means an average of two successes per hundred trials in a large collection. If 400 photons each have this probability of reaching a particular pixel, add the expected contributions of all photons.
= \langle N\rangle=400(0.02)=8
Eight is the mean count over many such exposures. A single exposure can record more or fewer. If two disjoint pixels have probabilities 0.02 and 0.03 for the same photon, the probability it hits either is 0.05. Distinguish adding probabilities for separate detection outcomes from combining wave amplitudes for indistinguishable paths to one outcome.
## Relate photon energy and momentum
Measurements of radiation and matter establish that one photon of frequency $f$ has energy $E=hf$, where Planck’s constant is $h\approx6.626\times10^{-34}$ J·s. In vacuum $c=f\lambda$, so $E=hc/\lambda$. For photons the relativistic energy–momentum relation with zero rest mass gives $E=pc$. Combining,
= E=hf=\frac{hc}{\lambda},\qquad p=\frac Ec=\frac h\lambda.
A photon’s momentum points along its travel direction. Absorbing a photon transfers momentum $p$ to the target as a whole. Reversing the photon’s direction with unchanged energy changes its momentum by magnitude $2p$, producing twice the impulse.
A convenient conversion is $hc\approx1240$ eV·nm. A 620 nm photon carries about 2.0 eV, or $3.20\times10^{-19}$ J. A 1.0 mW monochromatic beam at this wavelength supplies about $(10^{-3})/(3.20\times10^{-19})=3.1\times10^{15}$ photons per second. Increasing beam power at fixed frequency increases the arrival rate.
## Associate a wavelength with matter
De Broglie proposed $\lambda=h/p$ for matter too. Electron diffraction supports this relation. For a nonrelativistic particle of mass $m$, $p=mv$ and $K=p^2/(2m)$. A particle initially at rest gaining kinetic energy $|q|\Delta V_{\rm magnitude}$ has
= \lambda=\frac{h}{\sqrt{2m|q|\Delta V_{\rm magnitude}}}.
A fourfold accelerating voltage halves the wavelength. Shorter wavelength means narrower diffraction features for the same aperture geometry. For macroscopic objects with ordinary momenta the wavelength is extraordinarily small.
## Interpret a detection pattern
A quantum wave describes probability amplitudes. The squared magnitude gives a probability density. A dark interference fringe has low probability of detection. It does not mean each particle carries less energy there. Recording information that distinguishes the two paths can remove interference. Even single-particle experiments yield statistical predictions over repeated trials.
~ photonHits
## Predict numbers of arrivals
Imagine dividing the screen into narrow strips. The probability that a photon arrives in one strip is approximately the height of the probability density there times the strip’s width. The area across the whole detection region must be scaled to one. If a strip accounts for 3 percent of that area, 1,000 independent detections give an expected count of 30 there. The actual number fluctuates.
Why do dark bands matter? If each slit alone sends photons to that strip, simply adding two positive probabilities cannot produce zero. In the two-path experiment the **amplitudes** combine first. Equal contributions with opposite phase can cancel before their squared magnitude is calculated. Information that records which path was taken changes this prediction.
@ Give an electron and a photon the same wavelength
An electron and a photon each have wavelength 0.100 nm. Compare their momenta and kinetic or photon energies. Use $h=6.63\times10^{-34}$ J·s, $m_e=9.11\times10^{-31}$ kg and $c=3.00\times10^8$ m/s.
Both obey the wavelength–momentum relation. The rule connecting momentum to energy depends on whether the particle has rest mass. Check the electron’s speed before using a low-speed formula.
**Convert the length.** The common wavelength is $1.00\times10^{-10}$ m. For both objects the momentum magnitude is
= p=\frac h\lambda=6.63\times10^{-24}\ \mathrm{kg\,m/s}
**For the electron**, estimate $v=p/m_e\approx7.28\times10^6$ m/s. This is about 2.4 percent of light speed, small enough for a nonrelativistic kinetic-energy estimate.
= K_e=\frac{p^2}{2m_e}\approx2.41\times10^{-17}\ \mathrm J
That is about 151 eV using $1\ \mathrm{eV}=1.60\times10^{-19}$ J.
**For the photon**, the energy is $pc=1.99\times10^{-15}$ J, about 12,400 eV. Despite equal momentum magnitudes, the photon energy is about 82 times the electron’s kinetic energy. This comparison excludes the electron’s rest energy. Equal wavelengths can produce similar diffraction angles in a given geometry without requiring equal energy transfers.
? A proton and an electron have equal nonrelativistic kinetic energies. Which has the longer matter wavelength? | Using $p=\sqrt{2mK}$, the less massive electron has smaller momentum for equal energy. Since $\lambda=h/p$, it has the longer wavelength. At equal momentum the wavelengths would match.

# The Bohr model and quantized atomic energy
Hydrogen atoms emit only particular colors. A model that permits any orbital energy would allow a continuous range of energy changes. The historical Bohr model uses a wave condition to restrict the possible energies in a one-electron atom.
^ Why discrete integers give uneven energy gaps
Consider a sequence $E_n=-C/n^2$ where $C$ is positive and $n$ takes successive positive integer values. The first three terms are $-C$, $-C/4$ and $-C/9$. They rise toward zero, since a smaller positive amount is subtracted at every step.
= E_2-E_1=\frac{3C}{4},\qquad E_3-E_2=\frac{5C}{36}
The two changes in $n$ are equal and the energy changes differ. For any successive pair, the gap is $C(2n+1)/[n^2(n+1)^2]$, obtained by putting the two fractions over a common denominator. This tends toward zero as $n$ grows.
## Combine circular motion with a standing wave
Treat a hydrogen nucleus as a stationary proton and the electron as moving in a circle of radius $r$. Coulomb attraction supplies the inward force. At this stage any radius that fits the mechanical condition could work.
= \frac{mv^2}{r}=\frac{k_e e^2}{r^2},\qquad mv^2=\frac{k_e e^2}{r}
Now demand that a whole number of de Broglie wavelengths fits around the orbit, allowing the wave to join itself in phase.
= 2\pi r=n\lambda=n\frac{h}{mv},\qquad mvr=n\hbar
Here $\hbar=h/(2\pi)$ and $n=1,2,3,\ldots$. Substitute $v=n\hbar/(mr)$ into the mechanical condition.
= r_n=\frac{n^2\hbar^2}{mk_e e^2}=n^2a_0
The smallest radius $a_0$ is about $5.29\times10^{-11}$ m. Radii grow like $n^2$ while speeds decrease like $1/n$.
~ orbitWave
## Reconcile a longer orbit with a longer wavelength
At $n=2$ the circular path has four times the ground-state circumference, but it fits only twice as many wavelengths. Each wavelength therefore doubles. The same reasoning for any $n$ gives
= \lambda_n=\frac{2\pi n^2a_0}{n}=n\lambda_1.
Since $\lambda=h/p$, the electron momentum in the model falls by a factor of $n$. Angular momentum still grows because multiplying that momentum by the radius gives a factor $n^2/n=n$. In the diagram the green points mark equal phases one wavelength apart. The blue undulation represents phase around the circle. It is not a record of the electron moving in and out.
## Find energy and its sign
For opposite charges $U=-k_e e^2/r$, using zero at infinite separation. The circular condition gives $K=k_e e^2/(2r)$. The negative potential energy has twice the magnitude of the positive kinetic energy.
= E_n=K+U=-\frac{k_e e^2}{2r_n}=-\frac{13.6\ \mathrm{eV}}{n^2}
The ground state $n=1$ is most tightly bound. The next state $n=2$ has $E=-3.40$ eV. Raising the atom from $n=1$ to $n=2$ requires 10.2 eV. Removing the electron from $n=2$ with negligible final kinetic energy requires another 3.40 eV.
## Know the limits
The model predicts the principal energy levels of hydrogen well. Modern quantum mechanics represents stationary states by wavefunctions and probability distributions. An electron in an atom does not follow the literal classical circular path in this model’s sketch. Many-electron atoms have more complicated levels because electrons interact with each other.
@ Extend the Bohr model to a one-electron ion
A helium ion has one electron bound to a nucleus of charge $+2e$. In the Bohr model, compare its ground-state radius and ionization energy with those of hydrogen. Ignore nuclear motion. Hydrogen has radius $a_0$ and ground-state energy $-13.6$ eV.
Replace the nuclear charge by $+Ze$ in the electric force. The standing-wave condition for one electron in the ground state remains $mvr=\hbar$.
**Keep both conditions.** For circular motion $mv^2/r=k_eZe^2/r^2$. The ground-state circumference contains one electron wavelength, so $v=\hbar/(mr)$. Substitute and solve for radius.
= \frac{\hbar^2}{mr^2}=\frac{k_eZe^2}{r}
= r=\frac{\hbar^2}{mk_eZe^2}=\frac{a_0}{Z}
The stronger attraction shrinks the ground orbit to half the hydrogen radius when $Z=2$.
**Count the energy factors.** The kinetic energy is half of $k_eZe^2/r$ by the force equation. The potential energy is the negative of that full quantity. Adding them gives
= E=-\frac{k_eZe^2}{2r}=Z^2E_{\rm H}
One factor of $Z$ comes from the nuclear charge and one from the smaller radius. For this helium ion the ground energy is $-54.4$ eV. Reaching the zero-energy threshold requires **54.4 eV**, four times the hydrogen ionization energy.
? How much energy is needed to ionize hydrogen from $n=3$? Is its electron moving faster than in the ground state in the Bohr picture? | The level is $-13.6/9\approx-1.51$ eV, so reaching zero requires 1.51 eV. The radius is nine times larger. Since $v^2$ is proportional to $1/r$, the model’s speed is one third the ground-state value.

# Absorption, emission and spectra
An energy-level diagram uses vertical position to represent total energy. Horizontal lines represent allowed stationary states. The distance between two lines determines a photon’s energy in a transition.
^ Moving between nanometers and electron-volts
The product $hc$ has units energy times length. Use the value of Planck’s constant in eV·s and the speed of light in m/s. The seconds cancel.
= hc\approx(4.136\times10^{-15})(3.00\times10^8)\ \mathrm{eV\,m}
= hc\approx1.24\times10^3\ \mathrm{eV\,nm}
The second step uses $10^9$ nm per meter. A photon with wavelength 620 nm has energy about $1240/620=2.0$ eV. To go backward, divide 1240 by the energy in eV. The numerical shortcut depends on using these particular units.
## Track the energy difference
An atom falling from a higher state $E_i$ to a lower state $E_f$ can emit a photon. Energy conservation with negligible atomic recoil gives $E_i=E_f+hf$. For absorption the atom gains the photon energy instead. In both cases
= hf=|E_f-E_i|,\qquad \lambda=\frac{hc}{|E_f-E_i|}.
A longer vertical arrow corresponds to a higher frequency and a shorter wavelength. The absolute location of the zero of energy cancels in the difference. For example, a drop from $-2$ to $-5$ eV gives 3 eV, or a wavelength near 413 nm.
## Determine which transitions are possible
In the simplified sharp-level model, a photon absorbed in one bound-to-bound transition must match the energy gap from the occupied level to an allowed higher state. A photon with surplus energy cannot simply leave the atom at that upper level while disappearing. Above the ionization threshold an electron can instead escape with excess energy as kinetic energy.
An incident electron can excite an atom in a collision and carry away the remaining kinetic energy. A 7 eV electron can provide 5 eV of excitation and emerge with approximately 2 eV if recoil is negligible. That differs from the all-or-nothing absorption of a single photon.
## Compare direct and cascade emission
Consider levels at 0, 2 and 5 eV measured from the ground state. An atom at 5 eV can go directly to 0 and emit a 5 eV photon. Or it can emit 3 eV on its way to 2 and then another 2 eV to reach 0. Both paths release a total of 5 eV. The photon energies add, while their wavelengths do not.
Across many atoms with $N$ accessible levels, there are $N(N-1)/2$ possible downward pairs because each unordered pair supplies one downward direction. Equal gaps or selection rules may reduce the number of distinct lines. A cool gas in front of a continuous source absorbs particular frequencies. A hot dilute gas can emit those same frequencies.
~ spectrum
## Predict where a series of lines ends
For hydrogen emission ending at level 2, subtract $E_2=-13.6/4$ eV from the initial energy $-13.6/n^2$ eV. The result is the emitted photon energy. In wavelength units,
= \frac{1}{\lambda}=\frac{13.6\ \mathrm{eV}}{hc}\left(\frac14-\frac1{n^2}\right).
At $n=3$ the gap is about 1.89 eV, giving the red line near 656 nm. Increasing $n$ makes the subtracted term smaller. Even with a very large starting level the gap approaches just 3.40 eV, so the wavelengths crowd toward about 365 nm from above. A photon of energy above that limiting gap can ionize hydrogen initially in level 2, with the excess going into kinetic energy.
@ Identify a two-step atomic transition
An atom has allowed levels at $-8.0$, $-5.0$ and $-3.0$ eV. A sample starts in its ground state. Assuming all transitions among the three levels are allowed, which single photon can raise an atom directly to the highest of these levels? List the wavelengths that could appear as many such excited atoms relax.
Mark the three levels in order. Measure every downward arrow by its energy difference. Use $hc=1240$ eV·nm and neglect atomic recoil.
**Excite one atom.** The initial energy is $-8.0$ eV. Reaching $-3.0$ eV requires $-3.0-(-8.0)=5.0$ eV. The incoming photon must supply this gap.
= \lambda_{\rm in}=\frac{1240\ \mathrm{eV\,nm}}{5.0\ \mathrm{eV}}=248\ \mathrm{nm}
**Follow the possible descents.** Direct return to the ground state emits one 248 nm photon. Passing through the middle level releases $-3.0-(-5.0)=2.0$ eV, then $-5.0-(-8.0)=3.0$ eV.
= \lambda_1=\frac{1240}{2.0}\ \mathrm{nm}=620\ \mathrm{nm}
= \lambda_2=\frac{1240}{3.0}\ \mathrm{nm}\approx413\ \mathrm{nm}
A collection can therefore emit **three different wavelengths**. A single atom relaxing once from the top can emit either the one direct photon or the pair in succession. In both cases the total photon energy is 5.0 eV. Adding the two wavelengths would have no corresponding conservation law.
? Hydrogen receives 12.0 eV photons while in its ground state. Can each photon excite the atom to the $n=2$ state by ordinary single-photon absorption? | The required energy is exactly 10.2 eV in the ideal level model. A 12.0 eV photon does not match this transition and is below the 13.6 eV ionization threshold. A colliding electron of 12.0 eV could transfer 10.2 eV and keep the difference.

# Blackbody radiation and temperature
A heated solid can glow red, then appear brighter and whiter as its temperature rises. Its radiation covers a continuous range of wavelengths. A blackbody is the ideal limit of a surface that absorbs all incident radiation and emits a thermal spectrum determined by temperature.
^ Comparing fourth powers of temperature
For an expression proportional to $T^4$, the effect of a 10% temperature increase is found by multiplying four copies of the new-to-old ratio.
= \left(\frac{T_f}{T_i}\right)^4=(1.10)^4=1.4641
That is about 46% more power at fixed area and emissivity. Use absolute temperatures. Heating from 20 °C to 40 °C changes the ratio to about $313/293$, giving a fourth-power factor of about 1.30. Taking the Celsius ratio as 2 would incorrectly predict a factor of 16. To solve for a temperature from a power ratio, take two successive square roots.
## Read a spectrum carefully
A graph of emitted power per area per wavelength interval against wavelength has a broad peak. The horizontal location tells which small equal-width wavelength band carries the most power. The area beneath the full curve gives the total emitted power per area. Even at a single temperature the emitted photons have many energies.
Measurements yield Wien’s displacement law for this wavelength spectrum.
= \lambda_{\rm peak}T=b,\qquad b\approx2.90\times10^{-3}\ \mathrm{m\,K}
Doubling absolute temperature halves the peak wavelength. For a 300 K object the peak is near $9.7$ μm in the infrared. For 5800 K it is near 500 nm. A peak near green does not imply that the object emits only green light. Its broad visible spectrum can stimulate all color receptors.
## Relate area under the curve to power
The Stefan–Boltzmann law gives the total power emitted by a blackbody of area $A$.
= P=\sigma AT^4,\qquad \sigma\approx5.67\times10^{-8}\ \mathrm{W/(m^2\,K^4)}
For a spherical source $A=4\pi R^2$. Compare two sources by taking a ratio. A star half the radius and twice the absolute temperature of another has $(1/2)^2(2)^4=4$ times the emitted power. Measured intensity at distance $d$ is $P/(4\pi d^2)$ for isotropic propagation without losses.
~ blackbody
## Account for surroundings
A surface both emits and absorbs. For a gray body with constant emissivity $\epsilon$ in a large enclosure, the net outward power is $\epsilon\sigma A(T^4-T_{\rm env}^4)$. At thermal equilibrium both terms remain nonzero but they cancel. With a vacuum between bodies, radiation can still exchange energy.
The blackbody spectrum was an early clue that radiation exchanges energy in quanta. High-frequency photons cost more energy per photon, strongly limiting their thermal populations at a given temperature.
## Infer a radius from radiation received far away
A detector at distance $d$ measures energy from a spherical blackbody star. The star’s power $\sigma(4\pi R^2)T^4$ spreads over a much larger sphere of area $4\pi d^2$. Divide to get the measured intensity and solve for the radius.
= I=\sigma T^4\frac{R^2}{d^2},\qquad R=d\sqrt{\frac{I}{\sigma T^4}}
Use the peak **position** to estimate $T$ and the **area** across the measured spectrum to estimate $I$. Peak height alone does not give the total intensity. If two stars at the same distance look equally intense across all wavelengths combined, the hotter one must be smaller. Twice the temperature requires one quarter of the radius for the same received intensity.
@ Compare two stars from their spectra
Treat two stars as blackbodies. Star A has twice the radius of star B, but its spectrum per unit wavelength peaks at 800 nm compared with 400 nm for B. Compare their temperatures, total powers and received intensities at a detector twice as far from A as from B.
Work outward from surface temperature to power per area, then whole surface area, then the area over which each star’s radiation has spread at the detector.
**Use the peak.** Wien’s law gives $T=b/\lambda_{\rm peak}$. Dividing removes the common constant. Star A has $T_A/T_B=400/800=1/2$.
**Use the entire surface.** A blackbody emits $\sigma T^4$ per unit area. Each sphere has area $4\pi R^2$. The greater surface area of A partially offsets its lower temperature.
= \frac{P_A}{P_B}=\left(\frac{R_A}{R_B}\right)^2\left(\frac{T_A}{T_B}\right)^4
= \frac{P_A}{P_B}=2^2(1/2)^4=\frac14
**Spread the radiation.** At distances large compared with either radius, the flux at a detector is the emitted power divided by $4\pi d^2$, assuming no absorption along the path.
= \frac{I_A}{I_B}=\frac{P_A}{P_B}\left(\frac{d_B}{d_A}\right)^2=\frac1{16}
Per unit detector area, B delivers sixteen times as much energy per second. The spectral peak alone gives temperature information. The absolute flux also depends on radius and distance.
? A blackbody’s peak shifts from 1200 nm to 600 nm at fixed surface area. By what factor does its total emitted power change? | The peak wavelength halves. Wien’s relation means absolute temperature doubles. Since total emitted power is proportional to $T^4$ at fixed area, the power rises by a factor of 16. Net power would also depend on surrounding radiation.
`);

addLessons('physics-2', 15, String.raw`
# The photoelectric effect
Shine light on a clean metal surface and measure electrons emitted into a vacuum. Below a material-dependent frequency, increasing ordinary light intensity cannot produce single-photon emission. Above it, electrons emerge with a range of energies.
^ Interpreting the intercepts of a straight line
A line $y=mx+b$ meets the vertical axis when $x=0$, giving $y=b$. It crosses the horizontal axis when $y=0$, giving $x=-b/m$. These intercepts have different units.
Suppose a graph of maximum kinetic energy in eV against frequency has fit $K=0.41X-2.05$, where $X$ counts units of $10^{14}$ Hz. Set the energy equal to zero.
= X=\frac{2.05}{0.41}=5
The crossing is at $5\times10^{14}$ Hz. The negative intercept is an extrapolation of the fitted line. It locates an energy cost, even though an emitted electron cannot have negative kinetic energy.
## Balance energy for one photon
In the single-photon model one electron absorbs energy $hf$. The minimum energy needed to escape the metal is the work function $\phi$. An electron that loses no further energy emerges with the maximum kinetic energy. Others may originate deeper or lose energy on the way out.
= K_{\max}=hf-\phi\qquad (hf\geq\phi)
At threshold the maximum kinetic energy reaches zero. Thus $f_0=\phi/h$ and $\lambda_{\max}=hc/\phi$. A photon with energy below $\phi$ cannot eject an electron in this model. A negative value from the formula indicates that emission is forbidden.
~ photo
## Measure energy electrically
Use a collecting electrode and an adjustable voltage. A positive collector attracts electrons. A sufficiently large retarding potential repels even the fastest ones. At the stopping potential of magnitude $V_s$, the largest initial kinetic energy equals the gain in electric potential energy.
= eV_s=K_{\max}=hf-\phi
Plot $K_{\max}$ vertically versus $f$ horizontally. The slope is $h$ and the frequency intercept is $\phi/h$. The extrapolated vertical intercept is $-\phi$. If the graph shows stopping voltage instead, the slope is $h/e$. Different metals produce parallel lines with different thresholds in the ideal model.
## Change one variable at a time
At fixed frequency above threshold, increasing intensity sends more photons per second. With collection conditions fixed and no saturation effects in the emission process, more electrons can emerge per second and the collected current increases. Their maximum energy and the stopping voltage stay fixed. At fixed incident power a higher frequency gives more energy per photon but fewer photons per second.
For light of wavelength 400 nm, the photon energy is $1240/400=3.10$ eV. If $\phi=2.20$ eV, the maximum energy is 0.90 eV and the stopping voltage is 0.90 V.
## Estimate a current from the light power
A beam supplies 1.0 mW in photons of energy 2.5 eV each, above the threshold. Convert the energy per photon to $4.0\times10^{-19}$ J. Dividing the beam power by that energy gives about $2.5\times10^{15}$ incident photons each second.
Suppose one photon in a hundred frees an electron and every emitted electron reaches the collector. With this emission fraction $\eta=0.010$, the magnitude of the collected current is
= I=e\eta\frac{P}{hf}\approx4.0\times10^{-6}\ \mathrm A.
This is the saturation current for the specified illumination and yield. A more positive collecting voltage cannot gather more electrons once every one arrives. The voltage needed to **stop** the current depends instead on the fastest electrons.
@ Extract Planck’s constant from a stopping-voltage graph
A metal has a stopping voltage of 0.48 V under $6.0\times10^{14}$ Hz light and 1.31 V under $8.0\times10^{14}$ Hz light. Estimate Planck’s constant, the metal’s work function and its threshold frequency. Use $e=1.60\times10^{-19}$ C.
For the fastest electrons, one photon pays the extraction energy and supplies kinetic energy. Subtract the two energy equations to eliminate the work function.
**Build the straight line.** A stopping voltage of magnitude $V_s$ removes energy $eV_s$ from the fastest electron. Thus $eV_s=hf-\phi$ and the slope of $V_s$ against $f$ is $h/e$.
= \frac{\Delta V_s}{\Delta f}=\frac{1.31-0.48}{2.0\times10^{14}}=4.15\times10^{-15}\ \mathrm{V\,s}
Multiplying by $e$ gives $h\approx6.64\times10^{-34}$ J·s.
**Find the intercept.** Insert the first frequency into $\phi/e=(h/e)f-V_s$. The result is $2.49-0.48=2.01$ V. The work function is **2.01 eV**, about $3.22\times10^{-19}$ J.
**Go to zero stopping voltage.** At threshold the photon just frees the electron.
= f_0=\frac{\phi/e}{h/e}\approx4.84\times10^{14}\ \mathrm{Hz}
Both measured frequencies exceed this value. Extrapolating the line below threshold would give a negative stopping voltage. Physically there are then no photoelectrons to stop in the single-photon model.
? A metal’s threshold wavelength is 500 nm. A 600 nm beam is made ten times brighter. Will it eject electrons in the single-photon model? | Wavelengths longer than 500 nm have less energy per photon than required. Raising intensity adds more of those insufficient photons. The frequency must reach the threshold, for example by reducing the wavelength below 500 nm, to produce energetic emitted electrons.

# Photon scattering and momentum conservation
A photon can scatter from an electron and leave in another direction. Unlike complete absorption, an outgoing photon remains. Both energy and vector momentum constrain its new wavelength.
^ Subtracting two momenta at an angle
If an incoming momentum is $\vec a$ and an outgoing momentum is $\vec b$, a target initially at rest can receive $\vec a-\vec b$. Put the original vectors tail to tail. The difference is the arrow joining their tips, with squared length
= |\vec a-\vec b|^2=a^2+b^2-2ab\cos\theta.
To get this expression, point $\vec a$ along $x$ and square the components $a-b\cos\theta$ and $-b\sin\theta$. Add them and use $\sin^2\theta+\cos^2\theta=1$. At $90^\circ$ the cross term vanishes. For a reversal at $180^\circ$ the magnitude becomes $a+b$.
## Draw the momentum triangle
Choose an incident photon traveling in the positive $x$ direction and a free electron initially at rest. The initial photon momentum is $p=h/\lambda$. Let the scattered photon have momentum $p'$ at angle $\theta$ above the original direction. The electron carries the difference between the initial and final photon momentum vectors.
= p_{ex}=p-p'\cos\theta,\qquad p_{ey}=-p'\sin\theta
The electron must move below the original line to cancel the scattered photon’s upward momentum. Squaring the components and adding gives
= p_e^2=p^2+p'^2-2pp'\cos\theta.
Since photon energy is $pc$, the electron’s kinetic energy is $K_e=(p-p')c$. A recoiling electron gains energy, so the scattered photon has less energy, a lower frequency and a longer wavelength.
## Derive the Compton shift
For the electron use the relativistic total energy relation $E_e^2=m_e^2c^4+p_e^2c^2$, with $E_e=m_ec^2+K_e$. Substitute $K_e=(p-p')c$, square and cancel the rest-energy term.
= 2m_ec(p-p')+(p-p')^2=p_e^2
Use the momentum triangle on the right. Cancel $p^2+p'^2$ on both sides and divide by $2pp'$.
= m_ec\left(\frac1{p'}-\frac1p\right)=1-\cos\theta
= \lambda'-\lambda=\frac{h}{m_ec}(1-\cos\theta)
The shift depends on scattering angle and target mass. The coefficient for an electron is about $2.43\times10^{-12}$ m. Direct forward scattering has zero shift in this model. Backscattering gives twice the coefficient. A much heavier target gives less wavelength change.
~ compton
## Compare the forward and backward limits
At zero deflection the initial and final photon vectors coincide. Their difference is zero, so the electron remains at rest. At $180^\circ$ the outgoing photon has negative horizontal momentum. Momentum conservation requires the electron to carry $p+p'$ to the right, **more** momentum than the incoming photon carried.
There is still enough energy. For an initial wavelength of 5.00 pm the backward photon has wavelength about 9.85 pm. Its energy falls from about 248 keV to 126 keV. The electron gets the remaining 122 keV as kinetic energy. For a massive particle the kinetic energy associated with a given momentum differs from the photon value $pc$. Only vector momenta and total energies have to balance separately.
## Check which energy formula applies
A photon has energy $pc$. An electron has rest energy even at zero momentum. Use $p^2/(2m_e)$ for the electron kinetic energy only when speeds are well below $c$. Applying the same mechanical formula to both particles would violate the photon energy relation.
@ Find the electron’s recoil energy
A photon of wavelength 10.0 pm hits a free electron initially at rest and scatters through $90^\circ$. Use $h/(m_ec)=2.43$ pm and $hc=1240$ eV·nm. Find the final wavelength, the kinetic energy transferred to the electron and the recoil direction if the photon turns from right to up.
Use the scattering angle in the wavelength shift. Compute two photon energies and subtract them. For the direction, draw the initial momentum as a sum of the two final momenta.
**Find the shift.** The energy and momentum balance for an initially stationary electron gives
= \lambda'-\lambda=\frac{h}{m_ec}(1-\cos\theta)
At a right angle the cosine vanishes. The wavelength increases by 2.43 pm to **12.43 pm**. Divide each wavelength by 1000 to express it in nanometers.
**Track the energy.** Initial photon energy is $1240/0.0100=124{,}000$ eV. The scattered photon has $1240/0.01243\approx99{,}760$ eV. The electron’s rest energy is present on both sides of the balance, so the difference gives about **24.2 keV of recoil kinetic energy**.
**Close the momentum triangle.** The electron takes the original rightward momentum $p$ and a downward component of magnitude $p'$ to cancel the scattered photon’s upward momentum. Since $p=h/\lambda$,
= \tan\alpha=\frac{p'}{p}=\frac{\lambda}{\lambda'}=\frac{10.0}{12.43}
The electron travels about $38.8^\circ$ below the original direction. The direction calculation uses momentum components and remains valid without a low-speed approximation.
? A photon initially traveling right scatters straight upward from a free electron at rest. Which way does the electron move and how does the photon wavelength change? | The electron must carry all initial rightward momentum and enough downward momentum to cancel the final photon’s upward component. It moves down and right. The electron’s kinetic energy comes from the photon, so the photon wavelength increases by $h/(m_ec)$ for this $90^\circ$ scattering angle.
`);

addLessons('physics-2', 15, String.raw`
# Mass, binding energy, fission and fusion
The mass of a bound nucleus can be smaller than the sum of the masses of its separated constituents. Energy leaves when the particles form the bound system. The smaller rest mass records the lower energy of that system.
^ Keeping precision when subtracting large masses
Two masses written as 12.0164 u and 12.0121 u differ by 0.0043 u. Rounding both to one decimal place before subtracting would erase that difference. Preserve the supplied digits until after the subtraction.
= (0.0043\ \mathrm u)(931.5\ \mathrm{MeV/u})\approx4.0\ \mathrm{MeV}
Here $931.5$ MeV is the approximate rest energy corresponding to one atomic mass unit. The factor already incorporates $c^2$. Multiplying by $c^2$ again would give incorrect units. Compare the total initial mass with the total final mass, accounting consistently for any electrons included in the quoted masses.
## Separate mass number from measured mass
Write a nucleus as $ {}^{A}_{Z}X$. The atomic number $Z$ counts protons. The mass number $A$ counts nucleons, so there are $A-Z$ neutrons. Isotopes of the same element have equal $Z$ with different neutron numbers. Mass number is an integer count. Measured mass in atomic mass units (u) includes the effects of binding.
Separating a nucleus into stationary protons and neutrons requires the binding energy. Use nuclear masses consistently.
= B=\big[Zm_p+{(A-Z)}m_n-M_{\rm nucleus}\big]c^2
If using neutral atomic masses instead, use the neutral hydrogen-atom mass in place of the proton mass to account approximately for the matching electrons. Check the electron count carefully when particles are emitted.
## Calculate the energy of a reaction
Let $Q=(M_{\rm initial}-M_{\rm final})c^2$ for the total rest masses of all participants. Positive $Q$ represents energy available for kinetic energy and radiation, with momentum conservation determining how it is shared. Negative $Q$ requires an energy input. Total energy, including rest energy, stays conserved.
Since $1\,{\rm u}\,c^2\approx931.5$ MeV, a decrease of 0.00740 u releases $0.00740(931.5)\approx6.89$ MeV. In joules multiply by $10^6$ and $1.602\times10^{-19}$. To scale to a sample, multiply by the number of reactions, using moles times Avogadro’s constant and accounting for how many nuclei each reaction consumes.
## Read a binding-energy curve
Binding energy per nucleon grows rapidly for many light nuclei, peaks near the iron and nickel region and then decreases gradually for very heavy nuclei. Moving toward more binding per nucleon can release energy. In fusion, light nuclei combine to make a more tightly bound product. In fission, a heavy nucleus splits into more tightly bound fragments. In both cases the final products have lower total rest energy for an energy-releasing reaction.
The short-range strong interaction binds neighboring nucleons while electrical repulsion acts between protons. Binding-energy comparisons explain energy differences. They do not specify the probability or rate of a reaction.
~ bindingBalance
## Get the sign of the released energy from binding
Imagine comparing both arrangements with the same collection of free protons and neutrons. Let that collection have total mass $M_0$. Binding lowers the initial rest energy to $M_0c^2-B_i$ and lowers the final one to $M_0c^2-B_f$. Subtraction eliminates the large common rest energy.
= Q=(M_0c^2-B_i)-(M_0c^2-B_f)=B_f-B_i
For twelve nucleons, a gain of just 0.60 MeV per nucleon gives a **total** release of $12(0.60)=7.2$ MeV. If there are several products, multiply each average binding by its own nucleon count and sum the results. A free neutron contributes one to the nucleon count and zero to the nuclear binding energy.
@ Binding energy from atomic masses
Use the following rounded masses to find the binding energy of helium-4 per nucleon. A neutral hydrogen atom has mass 1.007825 u, a neutron 1.008665 u and a neutral helium-4 atom 4.002603 u. Use $1\ \mathrm u\,c^2=931.5$ MeV and ignore atomic electron binding energies.
Count the electrons as well as the nucleons. Two neutral hydrogen atoms supply two protons and the same number of electrons present in neutral helium.
**Choose matching mass data.** A helium-4 nucleus has two protons and two neutrons. Use two hydrogen atoms in the separated set so the two electron rest masses cancel against the two in the helium atom. The total separated mass is
= M_{\rm sep}=2(1.007825)+2(1.008665)=4.032980\ \mathrm u
**Compare with the bound system.** The mass difference is $4.032980-4.002603=0.030377$ u. Multiplying by $c^2$ converts this difference into the energy required to separate the nucleus completely.
= B=(0.030377)(931.5)\ \mathrm{MeV}\approx28.30\ \mathrm{MeV}
Divide by four nucleons, giving about **7.07 MeV per nucleon**. This is an average over full separation. The energy to remove one specified nucleon would require the mass of the actual remaining nucleus. The positive binding energy here reflects the smaller rest energy of the bound system.
? A reaction consumes particles of total mass 6.020 u and produces particles of total mass 6.015 u. How much energy is available? | The mass difference is positive, $0.005$ u. Multiplication by $931.5$ MeV per u gives about 4.66 MeV, or $7.46\times10^{-13}$ J. It appears as product kinetic energy and possibly radiation, subject to momentum conservation.

# Radioactive decay and nuclear equations
Some nuclei are unstable and change spontaneously. To identify an unknown product, account separately for nucleon number and electric charge. To find particle speeds or directions, add energy and momentum conservation.
^ Balancing two rows in a nuclear equation
Treat the upper and lower labels of each nuclear symbol as separate accounts. For example, start with an upper label of 18 and a lower label of 9. Suppose a daughter has upper label 18 and lower label 8. Subtract each daughter label from the corresponding parent label.
= A_{\rm other}=18-18=0,\qquad Z_{\rm other}=9-8=+1
Together the other products must carry zero nucleons and one positive elementary charge. A positron satisfies those two conditions. A neutrino can accompany it without changing either total. These label equations alone cannot determine how the released energy is shared.
## Balance the symbols
For **alpha decay**, a nucleus emits a helium nucleus containing two protons and two neutrons. The daughter loses four mass-number units and two atomic-number units.
= {}^A_Z X\longrightarrow{}^{A-4}_{Z-2}Y+{}^4_2\mathrm{He}
For **beta-minus decay**, a neutron changes into a proton while emitting an electron and an electron antineutrino. The mass number stays fixed and the daughter has one additional proton. The electron contributes charge $-e$ and nucleon number zero.
= {}^A_Z X\longrightarrow{}^{A}_{Z+1}Y+{}^0_{-1}e+\bar\nu_e
For **beta-plus decay**, a proton changes into a neutron with emission of a positron and an electron neutrino. The daughter has atomic number $Z-1$ and unchanged $A$. In electron capture, an orbital electron combines with a proton to form a neutron and a neutrino. Here too $Z$ decreases by one.
A nucleus in an excited state can emit a **gamma photon**. Its energy and mass decrease, but its proton and neutron counts stay unchanged. Radioactive emission changes the number or energy of nuclei. An ordinary transition of a bound atomic electron involves the electron energy levels.
## Predict recoil
An initially stationary nucleus splitting into two products has zero total initial momentum. Their momenta must be equal in magnitude and opposite in direction. At low speeds $K=p^2/(2m)$, so the lighter fragment gets the larger share of kinetic energy. With three products, two visible momentum arrows may fail to close because a neutrino carries the remaining momentum and energy.
## Follow a chain
A uranium nucleus with $A=238$ and $Z=92$ emits an alpha particle. The daughter has $A=234$ and $Z=90$. Two successive beta-minus decays raise $Z$ back to 92 without changing $A$. Another alpha decay leaves $A=230$ and $Z=90$, hence 140 neutrons.
~ decayChart
## Derive the direction on a neutron–proton chart
The chart uses $N=A-Z$ horizontally and $Z$ vertically. Alpha emission changes these coordinates by $-4-(-2)=-2$ horizontally and $-2$ vertically. A beta-minus step gives $\Delta N=0-(+1)=-1$ and $\Delta Z=+1$. It moves along a diagonal of constant $N+Z$. A gamma transition would leave the marker in place.
Points in the same horizontal row share a proton count and therefore an element. The two uranium points have the same atomic number, yet the later one has four fewer neutrons. Counting only how many times the element name changes would miss the difference between these isotopes.
@ Read a decay chain backward
An unknown nucleus becomes a nucleus with $A=206$ and $Z=82$ after exactly one alpha emission, two beta-minus emissions and a gamma emission. Determine the original numbers of protons and neutrons. Can those counts tell you when the gamma photon was emitted?
Make a separate running total for mass number and charge. Work backward from the final values by undoing the net changes.
**Count the nucleons.** Only the alpha emission removes nucleons from the parent. It takes away two protons and two neutrons. Therefore the original mass number was $206+4=210$.
**Track proton number.** The alpha step decreases $Z$ by two. In each beta-minus step a neutron becomes a proton, with an electron and an antineutrino leaving the nucleus. Each such step raises $Z$ by one. Gamma emission changes the internal energy with no change of proton count.
= Z_f=Z_i-2+1+1=Z_i
Thus the parent had **82 protons and 128 neutrons**, since $210-82=128$. Check the neutron count directly. Two neutrons leave in the alpha particle and two more change to protons, leaving 124 neutrons. This matches $206-82$.
Conservation of charge and nucleon number alone cannot place the gamma step. Information about the nuclear energy levels or the timing of the radiation would be needed.
? A parent with $A=210$, $Z=84$ becomes a daughter with $A=206$, $Z=82$. Which emission accounts for the change, and which object moves faster for a parent initially at rest? | The missing $A=4,Z=2$ identifies an alpha particle. Both outgoing momenta have equal magnitude in a two-product decay. Since $v=p/m$ at low speeds, the alpha particle moves much faster than the heavy daughter.

# Half-life, activity and decay data
No measurement of a single ordinary unstable nucleus tells us its exact future decay time. A large sample follows a predictable statistical pattern because each surviving nucleus has the same probability of decay per unit time under fixed conditions.
^ Finding elapsed time from a remaining fraction
Suppose 30% of a large parent sample remains. To find the number $n$ of half-lives, solve $(1/2)^n=0.30$. Taking logarithms brings the unknown exponent down as a multiplier.
= n\ln(1/2)=\ln(0.30)
= n=\frac{\ln(0.30)}{\ln(0.50)}\approx1.74
The answer falls between one and two half-lives, as it should because 30% is between 50% and 25%. If the half-life is 8 days, the elapsed time is about 13.9 days. A question that reports 70% decayed gives exactly the same remaining fraction.
## Build the exponential law
If the fraction decaying in a short interval $\Delta t$ is approximately $\lambda\Delta t$, the number lost is approximately $\lambda N\Delta t$, proportional to the number currently present. Here $\lambda$ is the decay constant, with units of inverse time. After each tiny interval multiply the number remaining by $1-\lambda\Delta t$. Repeated multiplication over many small steps gives
= N(t)=N_0e^{-\lambda t}.
The half-life $T_{1/2}$ is the time for the expected number of parents to halve. Substitute $N/N_0=1/2$ and take natural logarithms.
= T_{1/2}=\frac{\ln 2}{\lambda},\qquad N(t)=N_0\left(\frac12\right)^{t/T_{1/2}}
After three half-lives one eighth remains and seven eighths have decayed. Each successive half-life removes fewer nuclei because fewer remain available. A daughter nucleus remains in the sample unless it leaves or undergoes further decay.
~ decay
## Connect activity to a detector
Activity is the mean number of decays per second, $A=\lambda N$. One becquerel (Bq) is one decay per second. For a fixed isotope activity has the same half-life as $N$. Two samples with equal parent counts can have different activities if their half-lives differ.
A detector receives only a fraction of emissions and also records background counts. Measure background over a comparable interval and subtract its rate before estimating half-life. Keep geometry and efficiency fixed. A graph of $\ln(A/A_0)$ against time has slope $-\lambda$. Random counting variation is relatively more significant when counts are small.
## Solve a noninteger number of half-lives
Suppose background-corrected activity falls to 30 percent of its initial value in 6.0 h. From $\ln(0.30)=-6.0\lambda$ we obtain $\lambda\approx0.201$ h⁻¹. Then $T_{1/2}=0.693/0.201\approx3.45$ h. Convert to seconds before using $\lambda N$ for becquerels.
## Distinguish a probability from a prediction for one nucleus
Start with four independent parent nuclei and wait one half-life. Each has probability $1/2$ of surviving. The probability that all four survive is $(1/2)^4=1/16$. The same probability applies to none surviving. The expectation is two survivors, but exactly two can occur in six different choices of which pair survives, giving probability $6/16$.
For a much larger sample the relative fluctuations are smaller, so a smooth decay curve becomes a useful approximation. A parent that has already survived one half-life still has a one-half chance of surviving the next one. Conditioning on survival resets the time in the probability ratio $N(t+\Delta t)/N(t)=e^{-\lambda\Delta t}$.
@ Determine the number of undecayed nuclei
A detector records 620 counts per second from a source and its surroundings. With the source removed it records 20 counts per second. The detector registers 25 percent of decays. The sample has a half-life of 30 minutes. Estimate how many undecayed nuclei were present at the first measurement and the expected total count rate 45 minutes later.
Correct for background before efficiency. Activity counts actual decays per second, so the time unit used to calculate the decay constant must be seconds.
**Recover the activity.** The initial net rate is $620-20=600$ counts/s. A quarter of the decays are counted, so $A_0=600/0.25=2400$ Bq.
**Find the inventory.** Each undecayed nucleus has the same small probability of decaying per unit time. The expected total decay rate is $A=\lambda N$. A half-life of 1800 s implies
= \lambda=\frac{\ln 2}{1800\ \mathrm s}\approx3.85\times10^{-4}\ \mathrm{s^{-1}}
= N_0=\frac{2400\ \mathrm{s^{-1}}}{\lambda}\approx6.23\times10^6
**Predict the detector reading.** In 45 minutes the activity falls through 1.5 half-lives. Apply that factor only to the 600 counts/s from the source. Then restore the background.
= R={600(1/2)^{1.5}+20}\approx232\ \mathrm{counts/s}
Actual short readings fluctuate randomly about this expected value. At very long times the total should approach the 20 counts/s background.
? A detector reads 820 counts per minute initially and 220 after 10 minutes. Background is 20 counts per minute. Estimate the half-life. | Corrected rates are 800 and 200 per minute. Their ratio is $1/4$, corresponding to two half-lives. The half-life is 5 minutes. Taking the ratio of uncorrected readings would overestimate it.
`);
