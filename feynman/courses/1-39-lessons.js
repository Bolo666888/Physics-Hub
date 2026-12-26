Feynman.add('1-39', 'lessons', [
 {
  "id": "1",
  "title": "Properties of matter",
  "page": 3,
  "groups": [
   {
    "body": "<p>The macroscopic behavior of matter emerges from enormous numbers of interacting microscopic constituents. Directly integrating every atomic trajectory is neither practical nor conceptually useful for a gas containing roughly <i>10<sup>23</sup></i> molecules. Kinetic theory instead asks for stable averages, distributions, and rates. It combines mechanics with probability and selects the few microscopic quantities that control observables such as pressure and temperature.</p><p>This style of reasoning is an approximation hierarchy. An ideal gas neglects intermolecular potential energy except during brief collisions, treats the container as large compared with molecular scales, and assumes equilibrium or a controlled departure from it. Classical mechanics gives many successful low-density results, while quantum mechanics becomes essential for internal molecular states, low temperatures, identical-particle statistics, or high densities. The boundary of validity should accompany every equation.</p><p>Thermodynamics takes a complementary route: it relates bulk variables without tracking the underlying mechanism. Kinetic theory explains why some thermodynamic relations work and predicts microscopic scales behind them. The famous result that equal volumes at equal pressure and temperature contain equal numbers of molecules will emerge from momentum transfer and thermal equilibration rather than being inserted as an empirical coincidence.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-39T-04-19.webp\" alt=\"Gas pressure is momentum transfer to container walls · wall force\"></button><figcaption>Random molecular impacts transfer momentum to a wall and create a steady average pressure.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> Helium at number density <span class=\"fl-inline\">n=2.0\\times10^{25}\\,\\mathrm{m^{-3}}</span> has <span class=\"fl-inline\">v_{\\rm rms}=1200\\,\\mathrm{m/s}</span>. Use <span class=\"fl-inline\">m=6.64\\times10^{-27}\\,\\mathrm{kg}</span> per atom to find the pressure.</p><p><b>Solution.</b> Take <span class=\"fl-inline\">x</span> normal to the wall. In an isotropic gas the three mean squared velocity components are equal. Their sum is <span class=\"fl-inline\">v_{\\rm rms}^2</span>.</p><span class=\"fl-display\">\\langle v_x^2\\rangle=\\frac{1200^2}{3}\\,\\mathrm{m^2/s^2}</span><span class=\"fl-display\">=4.80\\times10^5\\,\\mathrm{m^2/s^2}.</span><p>The mass density <span class=\"fl-inline\">nm</span> is <span class=\"fl-inline\">0.1328\\,\\mathrm{kg/m^3}</span> before rounding. Multiplying by the mean squared normal speed gives</p><span class=\"fl-display\">P=nm\\langle v_x^2\\rangle\\simeq6.4\\times10^4\\,\\mathrm{Pa}.</span><p>This is below one atmosphere. Faster particles deliver more momentum per collision and also hit the wall more frequently, which explains the square of speed.</p>",
    "heading": "Worked Example 1 - Pressure from molecular speed",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A wall receives <span class=\"fl-inline\">3.0\\times10^{20}</span> normal impacts per second, each transferring <span class=\"fl-inline\">4.0\\times10^{-23}\\,\\mathrm{kg\\,m/s}</span> over a wall area of <span class=\"fl-inline\">0.020\\,\\mathrm{m^2}</span>. Find the mean force and pressure.</p><p><b>Solution.</b> Let <span class=\"fl-inline\">R</span> be the impact rate and <span class=\"fl-inline\">J</span> the impulse per collision. The total momentum delivered in time <span class=\"fl-inline\">\\Delta t</span> is <span class=\"fl-inline\">R\\Delta t\\,J</span>. Divide by that time and then by area.</p><span class=\"fl-display\">F=RJ=(3.0\\times10^{20})(4.0\\times10^{-23})\\,\\mathrm N</span><span class=\"fl-display\">=1.2\\times10^{-2}\\,\\mathrm N.</span><span class=\"fl-display\">P=\\frac{F}{A}=\\frac{0.012}{0.020}\\,\\mathrm{Pa}=0.60\\,\\mathrm{Pa}.</span><p>These are averages over many discrete kicks. Doubling the wall area while holding the total impact rate fixed would leave the force unchanged and halve the pressure.</p>",
    "heading": "Worked Example 2 - Wall impulse rate",
    "kind": "example"
   },
   {
    "body": "<p>How can a gas with zero average velocity exert pressure?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p>Equal populations moving at <span class=\"fl-inline\">+u</span> and <span class=\"fl-inline\">-u</span> along the wall normal have</p><span class=\"fl-display\">\\langle v_x\\rangle=\\tfrac12(u-u)=0,\\qquad \\langle v_x^2\\rangle=\\tfrac12(u^2+u^2)=u^2.</span><p>The incident half of a population of number density <span class=\"fl-inline\">n</span> strikes one wall at rate <span class=\"fl-inline\">nu/2</span> per unit area. Each rebound gives that wall impulse <span class=\"fl-inline\">2mu</span>. Multiplying gives pressure <span class=\"fl-inline\">nmu^2</span>. The opposite wall feels a force in the opposite direction.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The pressure of a gas",
  "page": 5,
  "groups": [
   {
    "body": "<p>Pressure is momentum delivered to a wall per unit time per unit area. For elastic reflection from a wall normal to <i>x</i>, one molecule changes momentum by <i>Δ p<sub>x</sub>=-2mv<sub>x</sub></i>, so the wall receives <i>2mv<sub>x</sub></i>. In time <i>dt</i>, molecules with positive <i>v<sub>x</sub></i> within a slab of thickness <i>v<sub>x</sub>dt</i> can reach area <i>A</i>. The collision rate is proportional to <span class=\"fl-inline\">v_x</span> and the impulse contributes a second factor of <span class=\"fl-inline\">v_x</span>. Average over the full velocity distribution, counting only particles headed toward the wall. Symmetry under <span class=\"fl-inline\">v_x\\mapsto-v_x</span> gives <span class=\"fl-inline\">\\langle v_x^2\\,\\mathbf1_{v_x&gt;0}\\rangle=\\langle v_x^2\\rangle/2</span>. This half cancels the factor of two in the impulse, giving</p><span class=\"fl-display\">P=nm\\langle v_x^2\\rangle</span><p>By isotropy all three component mean squares are equal. Their sum is <span class=\"fl-inline\">\\langle v^2\\rangle</span>, so <span class=\"fl-inline\">\\langle v_x^2\\rangle=\\langle v^2\\rangle/3</span>. Therefore</p><span class=\"fl-display\">P=\\frac13nm\\langle v^2\\rangle=\\frac23n\\langle K_{\\mathrm{tr}}\\rangle</span><p>For <i>N</i> monatomic molecules, <i>PV=2U/3</i>. A piston displaced quasi-statically does work on the gas <i>dW<sub>on</sub>=-P dV</i>. If no heat crosses the boundary, <i>dU=-P dV</i>. More generally write <i>PV=(γ-1)U</i>. When <i>γ</i> is constant, eliminating <i>U</i> and integrating gives</p><span class=\"fl-display\">PV^\\gamma =\\text{constant}</span><p>for a reversible adiabatic path. For a classical monatomic ideal gas, <i>γ=5/3</i>. The sign convention is important: during compression <i>dV&lt;0</i>, so work done on the gas and <i>dU</i> are positive. The derivation fails if heat leaks, collisions are inelastic in an unmodeled way, or the state changes too rapidly to remain near equilibrium.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-39T-06-19.webp\" alt=\"A moving piston changes molecular rebound energy · piston speed\"></button><figcaption>Only molecules within a velocity-dependent collision slab reach a piston during a short interval.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> A monatomic ideal gas is compressed reversibly and adiabatically from <span class=\"fl-inline\">V_1</span> to <span class=\"fl-inline\">V_1/2</span>. Find <span class=\"fl-inline\">P_2/P_1</span>.</p><p><b>Solution.</b> Three translational degrees of freedom give <span class=\"fl-inline\">C_V=3Nk/2</span>. With <span class=\"fl-inline\">C_P=C_V+Nk</span>, the heat-capacity ratio is <span class=\"fl-inline\">\\gamma=5/3</span>. Equate <span class=\"fl-inline\">PV^\\gamma</span> at the two endpoints.</p><span class=\"fl-display\">P_1V_1^{5/3}=P_2V_2^{5/3}</span><span class=\"fl-display\">\\frac{P_2}{P_1}=\\left(\\frac{V_1}{V_2}\\right)^{5/3}</span><span class=\"fl-display\">=2^{5/3}\\simeq3.17.</span><p>At constant temperature halving the volume would only double the pressure. Here the work raises the temperature by a factor <span class=\"fl-inline\">T_2/T_1=(P_2/P_1)/2\\simeq1.59</span>, which explains the extra increase.</p>",
    "heading": "Worked Example 3 - Adiabatic compression",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A gas is slowly compressed by <span class=\"fl-inline\">\\Delta V=-2.0\\times10^{-5}\\,\\mathrm{m^3}</span> at a pressure of approximately <span class=\"fl-inline\">1.5\\times10^5\\,\\mathrm{Pa}</span> with no heat transfer. Find the work on the gas and its internal-energy change.</p><p><b>Solution.</b> Take work delivered to the gas as positive. Over this small volume change treat the resisting pressure as constant.</p><span class=\"fl-display\">W_{\\rm on}\\simeq-P\\Delta V</span><span class=\"fl-display\">=-(1.5\\times10^5)(-2.0\\times10^{-5})\\,\\mathrm J</span><span class=\"fl-display\">=+3.0\\,\\mathrm J.</span><p>Since <span class=\"fl-inline\">Q=0</span>, the first law gives <span class=\"fl-inline\">\\Delta U=Q+W_{\\rm on}=+3.0\\,\\mathrm J</span>. The force exerted on the gas and the piston displacement both point inward, which checks the positive sign.</p>",
    "heading": "Worked Example 4 - Adiabatic work sign",
    "kind": "example"
   },
   {
    "body": "<p>An insulated piston does <span class=\"fl-inline\">90\\,\\mathrm J</span> of work on an ideal gas with constant total heat capacity <span class=\"fl-inline\">C_V=30\\,\\mathrm{J/K}</span>. If the gas is at rest at both endpoints, how much does it warm? Why does the energy increase?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>Compression transfers energy to the gas as molecules rebound from the inward-moving piston. Insulation gives <span class=\"fl-inline\">Q=0</span>, and work done on the gas is positive. With no other energy transfers,</p><span class=\"fl-display\">\\Delta U=Q+W_{\\rm on}=90\\,\\mathrm J,\\qquad \\Delta T=\\frac{\\Delta U}{C_V}=3\\,\\mathrm K.</span><p>For this ideal gas, internal energy depends only on temperature. We can use <span class=\"fl-inline\">C_V</span> to calculate the change between equilibrium states even though the volume changed.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Compressibility of radiation",
  "page": 7,
  "groups": [
   {
    "body": "<p>The wall-collision argument can be written without assuming nonrelativistic momentum. For an isotropic collection of particles,</p><span class=\"fl-display\">PV=\\frac N3\\langle\\mathbf p\\cdot \\mathbf v\\rangle</span><p>For photons, <i>v=c</i> and <i>E=pc</i>, so each dot product equals the photon energy. If the total radiation energy is <i>U</i>, then</p><span class=\"fl-display\">P=\\frac U{3V}=\\frac u3</span><p>Radiation pressure is not <i>u</i> because an isotropic photon gas contains rays in all directions; only the normal momentum component contributes to a chosen wall, and angular averaging supplies the factor one third. A unidirectional normally incident beam is a different geometry and has pressure <i>I/c</i> when absorbed.</p><p>Comparing <i>PV=U/3</i> with <i>PV=(γ-1)U</i> gives <i>γ=4/3</i>. Adiabatic compression therefore follows <i>PV<sup>4/3</sup>=constant</i>. This relation is important in hot stellar and cosmological environments where radiation contributes significantly to pressure and energy. It assumes an equilibrated, trapped, isotropic radiation field; freely streaming light or a material-radiation mixture needs a separate momentum and energy balance.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-39T-08-17.webp\" alt=\"Trapped radiation exerts pressure and stores energy · pressure\"></button><figcaption>Photon momentum transfer gives radiation pressure equal to one third of energy density.</figcaption></figure>"
   },
   {
    "body": "<p>Move a wall slowly so that the trapped radiation stays in equilibrium. With no heat exchange, the energy change during a small expansion is <span class=\"fl-inline\">dU=-P\\,dV</span>. At the same time <span class=\"fl-inline\">U=3PV</span>, so a change of volume also changes the pressure.</p><span class=\"fl-display\">3P\\,dV+3V\\,dP=-P\\,dV.</span><p>Move both volume terms to the right and divide by <span class=\"fl-inline\">3PV</span>.</p><span class=\"fl-display\">\\frac{dP}{P}=-\\frac43\\frac{dV}{V}.</span><p>Integrating from the initial state gives <span class=\"fl-inline\">P/P_1=(V_1/V)^{4/3}</span>. The minus sign in the differential equation has physical content. During expansion the radiation loses energy to the wall, so the energy per volume falls faster than it would by dilution alone.</p>",
    "heading": "Deriving the compression law from the work done"
   },
   {
    "body": "<p><b>Problem.</b> An isotropic photon gas has energy density <span class=\"fl-inline\">u=9.0\\times10^5\\,\\mathrm{J/m^3}</span>. Find its pressure.</p><p><b>Solution.</b> A photon traveling at angle <span class=\"fl-inline\">\\theta</span> to the wall normal contributes a normal momentum proportional to <span class=\"fl-inline\">\\cos\\theta</span>. The rate at which it reaches the wall contributes another projection. For isotropic directions the three squared direction cosines have equal means and sum to one.</p><span class=\"fl-display\">P=u\\langle\\cos^2\\theta\\rangle=\\frac{u}{3}</span><span class=\"fl-display\">=3.0\\times10^5\\,\\mathrm{Pa}.</span><p>The units agree because <span class=\"fl-inline\">\\mathrm{J/m^3}=\\mathrm{N/m^2}</span>. Using the full energy density as pressure on one wall would drop the directional average.</p>",
    "heading": "Worked Example 5 - Radiation pressure from energy density",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> An equilibrated photon gas is slowly compressed adiabatically to one eighth its volume. Find the pressure ratio.</p><p><b>Solution.</b> For isotropic radiation <span class=\"fl-inline\">U=3PV</span>. During a reversible adiabatic change <span class=\"fl-inline\">dU=-P\\,dV</span>, giving <span class=\"fl-inline\">3V\\,dP=-4P\\,dV</span>. Integrate the fractional changes to get <span class=\"fl-inline\">PV^{4/3}=\\text{constant}</span>.</p><span class=\"fl-display\">\\frac{P_2}{P_1}=\\left(\\frac{V_1}{V_2}\\right)^{4/3}</span><span class=\"fl-display\">=8^{4/3}=(\\sqrt[3]{8})^4=16.</span><p>Since <span class=\"fl-inline\">U=3PV</span>, the total energy rises by <span class=\"fl-inline\">16/8=2</span>. The radiation is squeezed into less space and also gains energy from the walls. Equivalently, the equilibrium temperature doubles, raising the photon number per volume eightfold and the mean photon energy twofold.</p>",
    "heading": "Worked Example 6 - Photon-gas compression",
    "kind": "example"
   },
   {
    "body": "<p>Why is cavity radiation pressure one third of energy density rather than equal to it?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>The normal momentum flux contains the square of the direction cosine. For isotropic directions <span class=\"fl-inline\">\\mu=\\cos\\theta</span> is uniform on <span class=\"fl-inline\">[-1,1]</span>. Its mean square is</p><span class=\"fl-display\">\\langle\\mu^2\\rangle=\\tfrac12\\int_{-1}^{1}\\mu^2\\,d\\mu=\\tfrac13.</span><p>A beam directed straight at a perfectly absorbing wall has <span class=\"fl-inline\">\\mu=1</span> and pressure equal to its energy density. That beam has a preferred direction.</p>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Temperature and kinetic energy",
  "page": 10,
  "groups": [
   {
    "body": "<p>Equal mean pressures can balance a movable partition while the two gases still exchange energy. Individual molecular impacts make the partition jitter. At thermal equilibrium energy still crosses back and forth, but there is no systematic transfer. To see which molecular averages agree, consider a dilute classical gas in its rest frame.</p><p>For a pair of particles define the total mass <span class=\"fl-inline\">M=m_1+m_2</span>, the relative velocity and the center-of-mass velocity by</p><span class=\"fl-display\">\\mathbf w=\\mathbf v_1-\\mathbf v_2,</span><span class=\"fl-display\">\\mathbf V=\\frac{m_1\\mathbf v_1+m_2\\mathbf v_2}{M}.</span><p>An elastic collision conserves <span class=\"fl-inline\">\\mathbf V</span> and <span class=\"fl-inline\">|\\mathbf w|</span> while it can redirect <span class=\"fl-inline\">\\mathbf w</span>. In the equilibrium distribution, fix <span class=\"fl-inline\">\\mathbf V</span> and the length of <span class=\"fl-inline\">\\mathbf w</span>. Opposite relative directions are equally probable, so the positive and negative projections onto <span class=\"fl-inline\">\\mathbf V</span> cancel.</p><span class=\"fl-display\">\\langle\\mathbf w\\cdot\\mathbf V\\rangle=0.</span><p><b>Why the qualification matters.</b> A common rotation of both vectors leaves their dot product unchanged. Rotational symmetry of the gas as a whole cannot establish this cancellation. The argument uses the equilibrium statistics of the relative direction at a given center-of-mass velocity. The lecture cautions that a symmetry statement made in one frame needs justification when applied in another.</p><p>Now expand the dot product before averaging.</p><span class=\"fl-display\">M\\,\\mathbf w\\cdot\\mathbf V=m_1v_1^2-m_2v_2^2</span><span class=\"fl-display\">\\qquad{}+(m_2-m_1)\\mathbf v_1\\cdot\\mathbf v_2.</span><p>For two independently sampled particles in the dilute equilibrium gas, each velocity has zero mean. Thus <span class=\"fl-inline\">\\langle\\mathbf v_1\\cdot\\mathbf v_2\\rangle=0</span>. The first two terms must balance on average, giving</p><span class=\"fl-display\">\\left\\langle\\frac12 m_1v_1^2\\right\\rangle=\\left\\langle\\frac12 m_2v_2^2\\right\\rangle</span><p>A heavier molecule therefore has a smaller rms speed. In thermal equilibrium each quadratic translational component contributes <span class=\"fl-inline\">kT/2</span> to the mean energy, giving</p><span class=\"fl-display\">\\langle K_{\\mathrm{tr}}\\rangle=\\frac32 kT</span><p>Individual molecules continue to exchange energy and occupy a broad distribution of speeds. These equations compare averages over the two species.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-39T-10-16.webp\" alt=\"Higher temperature broadens the molecular speed distribution · speed · probability density · cool · hot\"></button><figcaption>Two gases exchange energy until their mean translational kinetic energies agree.</figcaption></figure>",
    "heading": "How collisions link temperature to kinetic energy"
   },
   {
    "body": "<p><b>Problem.</b> Hydrogen molecules and oxygen molecules share one temperature. Estimate <span class=\"fl-inline\">v_{\\mathrm{rms},\\mathrm{H}_2}/v_{\\mathrm{rms},\\mathrm{O}_2}</span>.</p><p><b>Solution.</b> In a classical ideal mixture the mean translational energy of each species is <span class=\"fl-inline\">3kT/2</span>. Use the definition <span class=\"fl-inline\">v_{\\rm rms}^2=\\langle v^2\\rangle</span> to cancel that common energy.</p><span class=\"fl-display\">m_{\\mathrm H_2}v_{\\rm rms,H_2}^2=m_{\\mathrm O_2}v_{\\rm rms,O_2}^2.</span><p>With molecular masses of approximately <span class=\"fl-inline\">2</span> and <span class=\"fl-inline\">32</span> atomic mass units, the lighter species has the higher rms speed.</p><span class=\"fl-display\">\\frac{v_{\\rm rms,H_2}}{v_{\\rm rms,O_2}}=\\sqrt{\\frac{32}{2}}=4.</span><p>Equal rms speeds would give oxygen sixteen times the mean translational energy of hydrogen, which would contradict the shared temperature.</p>",
    "heading": "Worked Example 7 - Equal energy, unequal speeds",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> Find the mean translational kinetic energy per molecule of a classical ideal gas at <span class=\"fl-inline\">300\\,\\mathrm K</span>.</p><p><b>Solution.</b> Each of the three independent quadratic terms <span class=\"fl-inline\">mv_x^2/2</span>, <span class=\"fl-inline\">mv_y^2/2</span> and <span class=\"fl-inline\">mv_z^2/2</span> contributes <span class=\"fl-inline\">kT/2</span>. Adding the terms gives</p><span class=\"fl-display\">\\langle K_{\\rm tr}\\rangle=\\frac32 kT</span><span class=\"fl-display\">=\\frac32(1.380649\\times10^{-23})(300)\\,\\mathrm J</span><span class=\"fl-display\">\\simeq6.21\\times10^{-21}\\,\\mathrm J.</span><p>Divide by <span class=\"fl-inline\">1.602\\times10^{-19}\\,\\mathrm{J/eV}</span> to obtain about <span class=\"fl-inline\">0.0388\\,\\mathrm{eV}</span>. This is small compared with many chemical bond energies. Doubling the absolute temperature doubles this mean.</p>",
    "heading": "Worked Example 8 - Thermal kinetic energy",
    "kind": "example"
   },
   {
    "body": "<p>Can helium and xenon share a temperature while moving at different characteristic speeds?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p>Yes. Both have the same mean translational kinetic energy at equilibrium. Since <span class=\"fl-inline\">m\\langle v^2\\rangle=3kT</span>, the heavier xenon atoms have a smaller mean squared speed. Individual speeds fluctuate, so a particular xenon atom can still outrun a particular helium atom.</p>"
   },
   {
    "heading": "Worked example 8A - Isotropy without thermal equilibrium",
    "kind": "example",
    "body": "<p>Prepare two dilute populations with masses <span class=\"fl-inline\">m</span> and <span class=\"fl-inline\">3m</span>. Every particle initially has speed <span class=\"fl-inline\">u</span>, with directions chosen independently and uniformly over the sphere. Does the absence of a preferred laboratory direction force <span class=\"fl-inline\">\\langle\\mathbf w\\cdot\\mathbf V\\rangle=0</span>?</p><p><b>Solution.</b> The cross term averages to zero by independence. Insert the fixed speeds into the expansion above.</p><span class=\"fl-display\">\\langle\\mathbf w\\cdot\\mathbf V\\rangle</span><span class=\"fl-display\">=\\frac{mu^2-3mu^2}{4m}=-\\frac{u^2}{2}.</span><p>The heavy particles start with three times the kinetic energy per particle. All laboratory directions are equivalent, yet the relative velocity tends to point against the center-of-mass motion. The ensemble fails the equilibrium test.</p>"
   },
   {
    "heading": "Self-check - Adjusting the heavy-particle speed",
    "kind": "check",
    "body": "<p>Keep the directions independent and isotropic and the light-particle speed equal to <span class=\"fl-inline\">u</span>. What speed of the heavy particles makes the mean dot product vanish? Does this single equality prove that the gas is in thermal equilibrium?</p>",
    "answer": "<p>Independence and isotropy make the mixed velocity term vanish. For speeds <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">v</span> the remaining condition is</p><span class=\"fl-display\">\\langle\\mathbf w\\cdot\\mathbf V\\rangle=\\frac{mu^2-3mv^2}{4m}=0.</span><p>The heavy particles must move at <span class=\"fl-inline\">v=u/\\sqrt3</span>. This equalizes mean translational energies. Both populations still occupy fixed-speed shells, lacking the spread of speeds of an equilibrium gas. Further collisions can redistribute energy.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "The ideal gas law",
  "page": 12,
  "groups": [
   {
    "body": "<p>Substituting the thermal kinetic energy into the pressure result gives the microscopic ideal-gas law</p><span class=\"fl-display\">PV=NkT</span><p>If <i>n<sub>mol</sub></i> is amount in moles and <i>N=n<sub>mol</sub>N<sub>A</sub></i>, then <i>R=N<sub>A</sub>k</i> and</p><span class=\"fl-display\">PV=n_{\\mathrm{mol}}RT</span><p>The two equations are identical bookkeeping with different counting units. At fixed <i>P,V,T</i>, the molecule count is therefore fixed independently of chemical identity, which explains Avogadro's equal-volume statement in the ideal-gas regime. The law requires absolute temperature; inserting degrees Celsius directly breaks proportionality near the origin.</p><p>Internal vibration and rotation can store energy and change heat capacities, but they do not alter the translational center-of-mass contribution that creates ideal-gas pressure. Each whole molecule has mean translational energy <i>3kT/2</i> at equilibrium, even while its parts carry additional internal energy. Real gases depart from <i>PV=NkT</i> when molecular size and attractions matter. The density, temperature, and required accuracy determine whether the approximation is acceptable.</p><p>For a classical molecule made from <i>r</i> atoms, equipartition assigns total kinetic energy <i>3rkT/2</i>. The center-of-mass share remains <i>3kT/2</i>, leaving <i>3(r-1)kT/2</i> in internal rotational and vibrational kinetic motion. This decomposition is compatible with the pressure law because internal forces cancel in the total momentum balance. It is also a place where the classical chapter reaches a boundary: quantum level spacings determine which internal motions actually participate at a given temperature.</p><p>Useful speed scales follow immediately. For molecular mass <i>m</i>, the root-mean-square speed is <i>v<sub>rms</sub>=√(3kT/m)</i>. Doubling absolute temperature increases this speed only by <i>√(2)</i>; quadrupling molecular mass halves it. Those comparisons are more reliable than memorizing isolated numerical values.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-39T-13-24.webp\" alt=\"Pressure, volume, particle number, and temperature obey one state law · p V = N k T · one equilibrium surface · pressure p · volume V · temperature T\"></button><figcaption>Ideal-gas equilibrium states lie on the surface defined by pressure, volume, amount, and temperature.</figcaption></figure><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-39T-13-25.webp\" alt=\"Most-probable, mean, and rms speeds are distinct · speed · probability density · most probable mean rms\"></button><figcaption>At one temperature lighter molecules have a broader speed scale while sharing mean kinetic energy.</figcaption></figure>"
   },
   {
    "body": "<p><b>Problem.</b> Estimate the rms speed of nitrogen at <span class=\"fl-inline\">300\\,\\mathrm K</span> given a molecular mass of <span class=\"fl-inline\">4.65\\times10^{-26}\\,\\mathrm{kg}</span>.</p><p><b>Solution.</b> Set the mean kinetic energy of translation equal to <span class=\"fl-inline\">3kT/2</span> and solve first for the mean square.</p><span class=\"fl-display\">\\langle v^2\\rangle=\\frac{3kT}{m}</span><span class=\"fl-display\">=\\frac{3(1.380649\\times10^{-23})(300)}{4.65\\times10^{-26}}\\,\\mathrm{m^2/s^2}</span><span class=\"fl-display\">\\simeq2.67\\times10^5\\,\\mathrm{m^2/s^2}.</span><p>Take the square root to obtain <span class=\"fl-inline\">v_{\\rm rms}\\simeq517\\,\\mathrm{m/s}</span>. This is a scale for individual molecular speeds. The mean velocity of the gas in a stationary container can be zero because opposite directions cancel.</p>",
    "heading": "Worked Example 9 - RMS speed of nitrogen",
    "kind": "example"
   },
   {
    "body": "<p><b>Problem.</b> A <span class=\"fl-inline\">1.00\\,\\mathrm L</span> vessel contains ideal gas at <span class=\"fl-inline\">1.00\\times10^5\\,\\mathrm{Pa}</span> and <span class=\"fl-inline\">300\\,\\mathrm K</span>. Find the number of molecules.</p><p><b>Solution.</b> Each molecule contributes <span class=\"fl-inline\">kT</span> to <span class=\"fl-inline\">PV</span>. Express the volume in cubic meters to give <span class=\"fl-inline\">PV</span> in joules.</p><span class=\"fl-display\">PV=(1.00\\times10^5)(10^{-3})\\,\\mathrm J=100\\,\\mathrm J.</span><span class=\"fl-display\">N=\\frac{PV}{kT}=\\frac{100}{(1.380649\\times10^{-23})(300)}</span><span class=\"fl-display\">\\simeq2.41\\times10^{22}.</span><p>Dividing this count by Avogadro's constant gives about <span class=\"fl-inline\">0.0401\\,\\mathrm{mol}</span>. With so many molecules, a wall typically samples enough collisions that fluctuations in the measured pressure are small.</p>",
    "heading": "Worked Example 10 - Microscopic ideal-gas count",
    "kind": "example"
   },
   {
    "body": "<p>Do internal rotations invalidate <span class=\"fl-inline\">PV=NkT</span> for a dilute equilibrium gas?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>Rotations can store energy and raise the heat capacity. Pressure in the dilute ideal gas follows from translational momentum crossing a surface. At equilibrium the normal component satisfies <span class=\"fl-inline\">m\\langle v_x^2\\rangle=kT</span>. Hence</p><span class=\"fl-display\">P=\\frac NVm\\langle v_x^2\\rangle=\\frac{NkT}{V}.</span><p>Rotational energy changes how much heat is needed to reach the specified temperature. It does not change this pressure at fixed <span class=\"fl-inline\">N,V,T</span>.</p>"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 14,
  "groups": [
   {
    "heading": "Misconception repair workshop",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>A nonrelativistic ideal gas and an isotropic photon gas each contain <span class=\"fl-inline\">90\\,\\mathrm{J/m^3}</span> of translational or radiant energy. Do they produce the same pressure?</p>",
    "heading": "Pressure and energy density",
    "kind": "check",
    "answer": "<p>No. In an isotropic distribution the pressure involves one third of <span class=\"fl-inline\">\\mathbf p\\cdot\\mathbf v</span> per unit volume. This dot product is <span class=\"fl-inline\">2K</span> for a slow molecule and <span class=\"fl-inline\">E</span> for a photon. The gas gives <span class=\"fl-inline\">60\\,\\mathrm{Pa}</span> and the radiation gives <span class=\"fl-inline\">30\\,\\mathrm{Pa}</span>.</p>"
   },
   {
    "body": "<p>A sealed gas has zero average velocity in its container. Would an internal pressure gauge read zero? Consider a toy gas in which half the molecules have <span class=\"fl-inline\">v_x=u</span> and half have <span class=\"fl-inline\">v_x=-u</span>.</p>",
    "heading": "A motionless gas",
    "kind": "check",
    "answer": "<p>The signed velocities sum to zero, but the momentum transfers to either wall add. In the toy gas <span class=\"fl-inline\">\\langle v_x^2\\rangle=u^2</span>, giving normal pressure <span class=\"fl-inline\">P_x=nmu^2</span>. Zero bulk motion allows a positive pressure.</p>"
   },
   {
    "body": "<p>Two molecules have kinetic energies <span class=\"fl-inline\">kT</span> and <span class=\"fl-inline\">2kT</span>. Their average is <span class=\"fl-inline\">3kT/2</span>. Would a third molecule drawn from an equilibrium gas necessarily have that mean energy?</p>",
    "heading": "Interpreting a mean energy",
    "kind": "check",
    "answer": "<p>No. The first two molecules already demonstrate that different values can have the same average as the ensemble. In equilibrium the energy distribution remains steady while collisions redistribute energy between individuals. Many samples are needed to estimate the mean reliably.</p>"
   },
   {
    "body": "<p>An insulated piston compresses a monatomic ideal gas slowly to one eighth of its initial volume. A student expects its temperature to stay fixed because no heat enters. What is the final temperature in terms of the initial one?</p>",
    "heading": "An insulated cylinder",
    "kind": "check",
    "answer": "<p>In a reversible adiabatic compression the work supplies energy. Use <span class=\"fl-inline\">TV^{\\gamma-1}=\\text{constant}</span> with <span class=\"fl-inline\">\\gamma=5/3</span>.</p><span class=\"fl-display\">\\frac{T_2}{T_1}=8^{2/3}=4.</span><p>To keep the same temperature during that compression, the gas would have to release the supplied work as heat.</p>"
   },
   {
    "body": "<p>A piston compresses a gas against a constant external pressure of <span class=\"fl-inline\">100\\,\\mathrm{kPa}</span> through a volume decrease of <span class=\"fl-inline\">2.0\\,\\mathrm L</span>. One student reports <span class=\"fl-inline\">+200\\,\\mathrm J</span> and another reports <span class=\"fl-inline\">-200\\,\\mathrm J</span>. Can both results be consistent?</p>",
    "heading": "Choosing the work convention",
    "kind": "check",
    "answer": "<p>Yes. Here <span class=\"fl-inline\">\\Delta V=-2.0\\times10^{-3}\\,\\mathrm{m^3}</span>. The work by the gas is <span class=\"fl-inline\">P_{\\rm ext}\\Delta V=-200\\,\\mathrm J</span>, and the work on the gas is <span class=\"fl-inline\">+200\\,\\mathrm J</span>. The first law gives the same energy change with either convention.</p><span class=\"fl-display\">\\Delta U=Q-W_{\\rm by}=Q+W_{\\rm on}.</span>"
   },
   {
    "body": "<p>A beam of energy density <span class=\"fl-inline\">u</span> strikes a wall normally. Compare the pressure on a perfect absorber, the pressure on a perfect mirror and the pressure due to an isotropic photon gas of energy density <span class=\"fl-inline\">u</span>.</p>",
    "heading": "Directed light and a cavity",
    "kind": "check",
    "answer": "<p>The incident beam delivers energy <span class=\"fl-inline\">uc</span> per area per second. An absorber takes the momentum <span class=\"fl-inline\">E/c</span> of each photon, giving pressure <span class=\"fl-inline\">u</span>. A mirror reverses the momentum and gets twice the impulse, giving <span class=\"fl-inline\">2u</span>. In an isotropic cavity the directional average of <span class=\"fl-inline\">\\cos^2\\theta</span> gives pressure <span class=\"fl-inline\">u/3</span>. The specified beam density refers to the incident beam alone.</p>"
   },
   {
    "body": "<p>Two dilute gases equilibrate. An atom of B has nine times the mass of an atom of A. What ratio of rms speeds should a measurement give?</p>",
    "heading": "Comparing species at the same temperature",
    "kind": "check",
    "answer": "<p>Each species has the same mean translational kinetic energy <span class=\"fl-inline\">3kT/2</span>. Equating <span class=\"fl-inline\">m_Av_{{\\rm rms},A}^2</span> to <span class=\"fl-inline\">m_Bv_{{\\rm rms},B}^2</span> gives</p><span class=\"fl-display\">\\frac{v_{{\\rm rms},B}}{v_{{\\rm rms},A}}=\\sqrt{\\frac{m_A}{m_B}}=\\frac13.</span><p>The heavier atoms move more slowly on average, though the speed distributions overlap.</p>"
   },
   {
    "body": "<p>Two compartments at the same pressure contain ideal gas. The number density on the left is twice that on the right. Have the gases reached thermal equilibrium?</p>",
    "heading": "What balanced pressures establish",
    "kind": "check",
    "answer": "<p>Equal pressure puts the partition in mechanical balance. Since <span class=\"fl-inline\">P=nkT</span>, the left temperature must be half the right temperature. If the partition conducts heat, energy will flow from the hotter right side to the cooler left side. Equal mean forces alone cannot establish thermal equilibrium.</p>"
   },
   {
    "body": "<p>A sealed rigid vessel of ideal gas warms from <span class=\"fl-inline\">0^\\circ\\mathrm C</span> to <span class=\"fl-inline\">20^\\circ\\mathrm C</span>. What pressure ratio follows from the ideal gas law?</p>",
    "heading": "Heating through zero Celsius",
    "kind": "check",
    "answer": "<p>With molecule count and volume fixed the pressure is proportional to absolute temperature. Convert both readings to kelvin before taking the ratio.</p><span class=\"fl-display\">\\frac{P_2}{P_1}=\\frac{293.15}{273.15}\\simeq1.073.</span><p>The pressure rises by about <span class=\"fl-inline\">7.3\\%</span>. Substituting zero Celsius directly would incorrectly predict zero initial pressure.</p>"
   },
   {
    "body": "<p>A sample contains <span class=\"fl-inline\">0.50\\,\\mathrm{mol}</span> of gas. A student substitutes <span class=\"fl-inline\">N=0.50</span> in <span class=\"fl-inline\">PV=NkT</span>. How can the calculation be corrected in two different ways?</p>",
    "heading": "Molecules or moles",
    "kind": "check",
    "answer": "<p>Multiply the amount by Avogadro's constant to obtain about <span class=\"fl-inline\">3.01\\times10^{23}</span> molecules and use that count with <span class=\"fl-inline\">k</span>. Alternatively, keep the amount in moles and use <span class=\"fl-inline\">PV=n_{\\rm mol}RT</span>. The two forms agree because <span class=\"fl-inline\">R=N_Ak</span>.</p>"
   },
   {
    "body": "<p>At fixed <span class=\"fl-inline\">N,V,T</span>, two classical ideal gases have the same number of particles. One gas stores energy in molecular rotation while the other has only translational degrees of freedom. Which pressure is higher?</p>",
    "heading": "Rotational energy and the pressure reading",
    "kind": "check",
    "answer": "<p>They have equal pressures, <span class=\"fl-inline\">NkT/V</span>. The normal momentum flux involves the translational speed of the center of mass. Rotations add to the internal energy. To reveal this difference, supply the same small heat input at fixed volume. The gas with more active modes has the smaller temperature rise.</p>"
   },
   {
    "body": "<p>Pressure doubles when a gas is compressed isothermally to half its volume at low density. Does this establish <span class=\"fl-inline\">PV=NkT</span> at every density? Suggest a quantity to plot.</p>",
    "heading": "Testing an idealization",
    "kind": "check",
    "answer": "<p>Plot <span class=\"fl-inline\">Z=PV/(NkT)</span> against number density at fixed temperature. The ideal law predicts a horizontal line at one. Attractions and finite molecular size can produce departures as molecules get closer together. A test near one density establishes only local agreement within the experimental precision.</p>"
   },
   {
    "body": "<ul><li>Mastery includes the ability to explain why averages and distributions, rather than individual trajectories, are central to kinetic theory.</li><li>Mastery includes the ability to derive gas pressure from molecular collision rate and momentum transfer.</li><li>Mastery includes the ability to use isotropy to convert a one-component mean square into a three-dimensional mean square.</li><li>Mastery includes the ability to relate pressure, translational kinetic energy, and monatomic internal energy.</li><li>Mastery includes the ability to apply the work sign convention and derive the reversible adiabatic law.</li><li>Mastery includes the ability to generalize wall pressure to relativistic particles through the average of momentum dotted with velocity.</li><li>Mastery includes the ability to derive radiation pressure and the adiabatic exponent of a photon gas.</li><li>Mastery includes the ability to explain how collisions establish equal mean translational kinetic energy across different molecular species.</li><li>Mastery includes the ability to relate absolute temperature to energy per translational degree of freedom.</li><li>Mastery includes the ability to use both molecular-count and molar forms of the ideal-gas law without confusing their symbols.</li><li>Mastery includes the ability to calculate root-mean-square molecular speeds and compare gases at one temperature.</li><li>Mastery includes the ability to identify density, interaction, equilibrium, and quantum limits of the ideal classical model.</li></ul>",
    "heading": "Chapter summary"
   },
   {
    "body": "<p><b>Pressure definition</b></p><span class=\"fl-display\">P=F/A</span><p><b>Compression work on gas</b></p><span class=\"fl-display\">dW_{\\mathrm{on}}=-P\\,dV</span><p><b>Molecular pressure</b></p><span class=\"fl-display\">P=nm\\langle v_x^2\\rangle=nm\\langle v^2\\rangle/3</span><p><b>Pressure--kinetic-energy relation</b></p><span class=\"fl-display\">P=2n\\langle K_{\\mathrm{tr}}\\rangle/3</span><p><b>General isotropic particles</b></p><span class=\"fl-display\">PV=N\\langle\\mathbf p\\cdot \\mathbf v\\rangle/3</span><p><b>Adiabatic relation</b></p><span class=\"fl-display\">PV^\\gamma =\\text{constant}</span><p><b>Photon gas</b></p><span class=\"fl-display\">P=u/3,\\quad \\gamma =4/3</span><p><b>Thermal translational energy</b></p><span class=\"fl-display\">\\langle K_{\\mathrm{tr}}\\rangle=3kT/2</span><p><b>Ideal gas</b></p><span class=\"fl-display\">PV=NkT=n_{\\mathrm{mol}}RT</span><p><b>RMS speed</b></p><span class=\"fl-display\">v_{\\mathrm{rms}}=\\sqrt{3kT/m}</span>",
    "heading": "Formula sheet"
   },
   {
    "body": "<ul><li><b>number density:</b> Molecule count per volume, written here as <i>n=N/V</i>.</li><li><b>pressure:</b> Normal momentum-transfer rate per unit area.</li><li><b>isotropy:</b> Statistical equivalence of spatial directions in an equilibrium gas with no directed flow.</li><li><b>internal energy:</b> Microscopic energy stored in translational and internal degrees of the sample.</li><li><b>adiabatic:</b> A process with no heat transfer across the system boundary.</li><li><b>adiabatic exponent:</b> The heat-capacity ratio <i>γ</i> entering reversible ideal-gas power laws.</li><li><b>radiation pressure:</b> Momentum flux delivered by electromagnetic radiation.</li><li><b>thermal equilibrium:</b> A stationary state with no net energy transfer between coupled subsystems.</li><li><b>equipartition:</b> Classical sharing of <i>kT/2</i> per independent quadratic energy term.</li><li><b>Boltzmann constant:</b> The exact SI conversion between absolute temperature and energy per microscopic degree.</li><li><b>mole:</b> Exactly <i>N<sub>A</sub></i> specified entities.</li><li><b>ideal gas:</b> A dilute model with negligible particle volume and intermolecular potential energy except during collisions.</li><li><b>RMS speed:</b> The square root of the ensemble mean of squared speed.</li></ul>",
    "heading": "Glossary"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 16,
  "groups": [
   {
    "heading": "Cumulative mastery workshop",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>A pressure gauge divides the normal force on its sensing surface by the area. If the pressure is uniform, <span class=\"fl-inline\">P=F_\\perp/A</span>. For a piston of radius <span class=\"fl-inline\">r</span>, the area is <span class=\"fl-inline\">\\pi r^2</span>. Doubling <span class=\"fl-inline\">r</span> at fixed gas pressure therefore multiplies the force on one face by four.</p><p>A piston exposed to gas on both faces responds to the difference of the two forces.</p><span class=\"fl-display\">F_{\\rm net}=(P_{\\rm in}-P_{\\rm out})\\pi r^2.</span><p>If the piston balances an added load of weight <span class=\"fl-inline\">W</span>, then <span class=\"fl-inline\">W/A</span> measures the excess above the outside pressure. Add the outside pressure before using an equation of state that requires absolute pressure.</p>",
    "heading": "From a force reading to pressure"
   },
   {
    "body": "<p>Let the outward displacement of a piston be <span class=\"fl-inline\">dx</span>. Its area <span class=\"fl-inline\">A</span> sweeps out volume <span class=\"fl-inline\">dV=A\\,dx</span>. The external pressure acts inward. Taking the scalar product of the force with the displacement gives the work delivered to the gas.</p><span class=\"fl-display\">\\delta W_{\\rm on}=-P_{\\rm ext}A\\,dx=-P_{\\rm ext}\\,dV.</span><p>For a slow, frictionless compression the external pressure nearly matches the gas pressure. If it varies appreciably, sum the contributions along the path.</p><span class=\"fl-display\">W_{\\rm on}=-\\int_{V_1}^{V_2}P_{\\rm ext}\\,dV.</span><p>An inward stroke has <span class=\"fl-inline\">V_2&lt;V_1</span> and gives positive work. In free expansion against vacuum, <span class=\"fl-inline\">P_{\\rm ext}=0</span> and the work vanishes even though the volume changes.</p>",
    "heading": "Why the sign of compression work matters"
   },
   {
    "body": "<p>Imagine <span class=\"fl-inline\">N</span> identical molecules of mass <span class=\"fl-inline\">m</span> in a rectangular box of length <span class=\"fl-inline\">L</span> normal to a wall of area <span class=\"fl-inline\">A</span>. For elastic reflections, one molecule delivers impulse <span class=\"fl-inline\">2m|v_x|</span> at that wall. In the free-flight model it returns after <span class=\"fl-inline\">2L/|v_x|</span>.</p><span class=\"fl-display\">\\bar F_{\\rm one}=\\frac{2m|v_x|}{2L/|v_x|}=\\frac{mv_x^2}{L}.</span><p>Sum over molecules and divide by <span class=\"fl-inline\">A</span>. With <span class=\"fl-inline\">n=N/(AL)</span> this gives <span class=\"fl-inline\">P_x=nm\\langle v_x^2\\rangle</span>. This result counts returns to the same wall, so there is no additional factor of one half.</p><p>In an isotropic gas the sum of the three component means is <span class=\"fl-inline\">\\langle v^2\\rangle</span> and each is a third of that sum. Thus <span class=\"fl-inline\">P=nm\\langle v^2\\rangle/3</span>.</p>",
    "heading": "Counting collisions at one wall"
   },
   {
    "body": "<p>For a nonrelativistic molecule, <span class=\"fl-inline\">K_{\\rm tr}=mv^2/2</span> describes motion of the center of mass. The isotropic wall calculation can therefore be written using the translational energy per molecule or the total translational energy <span class=\"fl-inline\">U_{\\rm tr}</span>.</p><span class=\"fl-display\">P=\\frac23 n\\langle K_{\\rm tr}\\rangle=\\frac{2U_{\\rm tr}}{3V}.</span><p>If <span class=\"fl-inline\">U_{\\rm tr}=150\\,\\mathrm J</span> in a <span class=\"fl-inline\">1.0\\,\\mathrm L</span> box, <span class=\"fl-inline\">PV=100\\,\\mathrm J</span> and <span class=\"fl-inline\">P=10^5\\,\\mathrm{Pa}</span>. Adding rotational energy while keeping the translational distribution and volume fixed leaves that pressure unchanged. In a gas with active internal modes, substituting the full internal energy here would overestimate the pressure.</p>",
    "heading": "Which kinetic energy enters the pressure?"
   },
   {
    "body": "<p>The collision argument uses two different quantities. Reflection transfers <span class=\"fl-inline\">2|p_x|</span> to a wall, and the rate of return depends on <span class=\"fl-inline\">|v_x|</span>. For particles whose momentum is parallel to velocity, the product gives <span class=\"fl-inline\">p_xv_x/L</span> per particle. Isotropy makes the three axis contributions equal.</p><span class=\"fl-display\">PV=N\\langle p_xv_x\\rangle</span><span class=\"fl-display\">=\\frac N3\\langle\\mathbf p\\cdot\\mathbf v\\rangle.</span><p>For slow massive particles <span class=\"fl-inline\">\\mathbf p\\cdot\\mathbf v=mv^2=2K_{\\rm tr}</span>. For photons <span class=\"fl-inline\">pc=E</span>, so the same geometry gives <span class=\"fl-inline\">PV=U/3</span> for isotropic radiation. The change comes from the energy–momentum relation. The directional average is the same in both cases.</p>",
    "heading": "Wall pressure for particles with a general momentum"
   },
   {
    "body": "<p>For a fixed amount of ideal gas with constant heat capacities, a reversible adiabatic change satisfies <span class=\"fl-inline\">C_V\\,dT=-P\\,dV</span>. Substitute <span class=\"fl-inline\">P=NkT/V</span>, then divide by <span class=\"fl-inline\">C_VT</span>.</p><span class=\"fl-display\">\\frac{dT}{T}=-\\frac{Nk}{C_V}\\frac{dV}{V}.</span><p>Since <span class=\"fl-inline\">C_P-C_V=Nk</span>, the coefficient is <span class=\"fl-inline\">\\gamma-1</span> with <span class=\"fl-inline\">\\gamma=C_P/C_V</span>. Integration gives <span class=\"fl-inline\">TV^{\\gamma-1}=\\text{constant}</span>. Eliminate the temperature using <span class=\"fl-inline\">T=PV/(Nk)</span> to get</p><span class=\"fl-display\">PV^\\gamma=\\text{constant}.</span><p>Pressure carries the exponent <span class=\"fl-inline\">\\gamma</span> in its volume dependence, while temperature carries <span class=\"fl-inline\">\\gamma-1</span>. An insulated free expansion fails the reversible-work assumption, so this power law cannot be applied to it.</p>",
    "heading": "Deriving the adiabatic exponent"
   },
   {
    "body": "<p>In an equilibrated radiation cavity the energy density is <span class=\"fl-inline\">u=U/V</span> and the pressure is <span class=\"fl-inline\">u/3</span>. Suppose the walls move slowly and are insulated. The pressure performs work during expansion, so <span class=\"fl-inline\">dU=-P\\,dV</span>.</p><span class=\"fl-display\">\\frac{dU}{U}=-\\frac13\\frac{dV}{V}.</span><p>Thus <span class=\"fl-inline\">U\\propto V^{-1/3}</span>. To obtain the pressure, divide this energy by <span class=\"fl-inline\">3V</span>. That adds one more inverse power of the volume.</p><span class=\"fl-display\">P\\propto V^{-4/3},\\qquad \\gamma_{\\rm rad}=\\frac43.</span><p>If the volume increases eightfold, the energy halves and the pressure falls to one sixteenth. This reasoning uses the radiation equation of state and requires no assumption of a conserved photon number.</p>",
    "heading": "Why a photon gas has a different exponent"
   },
   {
    "body": "<p>Consider the center of mass of one molecule in a classical dilute gas at thermal equilibrium. Each quadratic term in its kinetic energy contributes <span class=\"fl-inline\">kT/2</span> on average. The three directions give</p><span class=\"fl-display\">\\left\\langle \\frac{m(v_x^2+v_y^2+v_z^2)}{2}\\right\\rangle=\\frac32 kT.</span><p>A heavier molecule can have the same mean kinetic energy by having a smaller mean square speed. If its mass is four times as large, its mean square speed is one quarter as large and its rms speed is half as large.</p><p>Collisions exchange energy between molecules. Equal mean energies are a statement about the equilibrium distribution and give no time scale for reaching it.</p>",
    "heading": "How temperature fixes a mean kinetic energy"
   },
   {
    "body": "<p>Combining the wall result <span class=\"fl-inline\">PV=2N\\langle K_{\\rm tr}\\rangle/3</span> with <span class=\"fl-inline\">\\langle K_{\\rm tr}\\rangle=3kT/2</span> eliminates the molecular mass.</p><span class=\"fl-display\">PV=NkT=n_{\\rm mol}RT.</span><p>Here <span class=\"fl-inline\">N</span> counts molecules and <span class=\"fl-inline\">n_{\\rm mol}=N/N_A</span> measures the amount in moles. The gas constant <span class=\"fl-inline\">R=N_Ak</span> carries a factor of Avogadro's constant. Multiplying a molecule count by <span class=\"fl-inline\">R</span> would include that factor twice.</p><p>At fixed temperature and volume, adding the same number of helium atoms or nitrogen molecules gives the same pressure increment in the ideal limit. Their masses affect the speed distribution.</p>",
    "heading": "Counting molecules and moles consistently"
   },
   {
    "body": "<p>For a single species of mass density <span class=\"fl-inline\">\\rho=nm</span>, write the kinetic pressure as <span class=\"fl-inline\">P=\\rho v_{\\rm rms}^2/3</span> and solve.</p><span class=\"fl-display\">v_{\\rm rms}=\\sqrt{\\frac{3P}{\\rho}}=\\sqrt{\\frac{3kT}{m}}.</span><p>The units of <span class=\"fl-inline\">P/\\rho</span> reduce to <span class=\"fl-inline\">\\mathrm{m^2/s^2}</span>. At fixed temperature, doubling the number density doubles both <span class=\"fl-inline\">P</span> and <span class=\"fl-inline\">\\rho</span>, leaving this speed unchanged. At fixed molecular mass the temperature must quadruple to double the rms speed.</p><p>This statistic weights fast molecules through the square of their speed. To estimate the ordinary average speed from data, average the individual speed magnitudes directly.</p>",
    "heading": "Estimating molecular speed from pressure"
   },
   {
    "body": "<p>For each problem choose the system boundary, identify what the experiment holds fixed and predict one observable before opening the answer. Check whether the gas is dilute, whether the process is slow and whether heat can cross the boundary. Those conditions determine which relations apply.</p>",
    "heading": "Testing a gas model with measurements"
   },
   {
    "body": "<p>Two dilute gases in contact reach a common temperature. Molecules of gas B have twice the mass of those of A. At equal number densities, which gas exerts more pressure? Trace how the momentum of one impact and the number of impacts per second enter the answer.</p>",
    "heading": "From impacts to the gas law",
    "major": true,
    "kind": "check",
    "answer": "<p>Reflection transfers <span class=\"fl-inline\">2m|v_x|</span> per incident molecule. The rate of collisions with a given wall scales as <span class=\"fl-inline\">|v_x|</span>, so the pressure involves <span class=\"fl-inline\">m\\langle v_x^2\\rangle</span>. Isotropy divides the mean square speed equally among the three axes.</p><span class=\"fl-display\">P=\\frac n3 m\\langle v^2\\rangle=nkT.</span><p>At common temperature the heavier molecules have <span class=\"fl-inline\">1/\\sqrt2</span> times the rms speed. Their larger typical impulse and smaller impact rate compensate. Equal molecule counts per volume give equal pressures. For a mixture in one vessel the two partial pressures add.</p>"
   },
   {
    "body": "<p>Start a monatomic ideal gas at <span class=\"fl-inline\">P_1,V_1,T_1</span>. Slowly compress it to half its volume. In one run insulate it. In another hold it at <span class=\"fl-inline\">T_1</span> with a reservoir. Compare the final pressure, work sign and direction of heat flow.</p>",
    "heading": "Insulating and conducting piston walls",
    "major": true,
    "kind": "check",
    "answer": "<p>The piston does positive work in both runs because the volume decreases. In the insulated, reversible run <span class=\"fl-inline\">Q=0</span> and the work raises the internal energy.</p><span class=\"fl-display\">\\frac{P_2}{P_1}=2^{5/3},\\qquad \\frac{T_2}{T_1}=2^{2/3}.</span><p>In the isothermal run <span class=\"fl-inline\">P_2/P_1=2</span>. The internal energy returns to the same value at the final temperature. The heat supplied to the gas must equal the negative of the work done on it. Heat therefore leaves the gas.</p><p>Record both pressure and temperature at the end of the stroke. Waiting for the insulated apparatus to leak heat to the room would erase the temperature difference.</p>"
   },
   {
    "body": "<p>A hot enclosure contains a dilute monatomic gas and isotropic radiation. Suppose their energy densities are equal to <span class=\"fl-inline\">u</span> each, counting only translational energy for the gas. Find the total pressure. Can either component's adiabatic exponent alone describe compression of the mixture?</p>",
    "heading": "When matter and radiation share a cavity",
    "major": true,
    "kind": "check",
    "answer": "<p>In an isotropic system the momentum flux along one axis is one third of the average of <span class=\"fl-inline\">\\mathbf p\\cdot\\mathbf v</span> per unit volume. For a massive nonrelativistic particle this dot product equals twice the kinetic energy. For a photon it equals the photon energy.</p><span class=\"fl-display\">P_{\\rm gas}=\\frac{2u}{3},\\qquad P_{\\rm rad}=\\frac{u}{3}.</span><p>The pressures add to <span class=\"fl-inline\">u</span>, while the total energy density is <span class=\"fl-inline\">2u</span>. Equal energy densities give unequal pressures.</p><p>A separately insulated gas would have exponent <span class=\"fl-inline\">5/3</span>, and a separately insulated radiation field would have <span class=\"fl-inline\">4/3</span>. If they exchange energy, follow the total energy and their common temperature. Neither component's exponent alone governs the general mixture.</p>"
   },
   {
    "body": "<p>Helium, nitrogen and xenon occupy the same vessel at equilibrium. Their particle counts are in the ratio <span class=\"fl-inline\">2:1:1</span>. Rank the rms speeds and find each species' share of the total pressure. What would changing the composition at fixed total count, volume and temperature do to the total pressure?</p>",
    "heading": "Three species at one temperature",
    "major": true,
    "kind": "check",
    "answer": "<p>Collisions establish the same mean translational energy <span class=\"fl-inline\">3kT/2</span>. The rms speed <span class=\"fl-inline\">\\sqrt{3kT/m}</span> is highest for helium, intermediate for nitrogen molecules and lowest for xenon. At a given temperature each species contributes <span class=\"fl-inline\">P_i=N_i kT/V</span>.</p><span class=\"fl-display\">\\frac{P_{\\rm He}}P=\\frac12,\\qquad</span><span class=\"fl-display\">\\frac{P_{\\rm N_2}}P=\\frac{P_{\\rm Xe}}P=\\frac14.</span><p>Swapping one species for another at fixed total count leaves the ideal total pressure unchanged. To test the speed prediction with flight times, account for detector acceptance and the greater likelihood that faster molecules escape through an aperture.</p>"
   },
   {
    "body": "<p>A fixed amount of gas gives <span class=\"fl-inline\">Z=PV/(NkT)=0.97</span> at moderate density and <span class=\"fl-inline\">Z=1.10</span> at high density. Explain the sign of each departure from ideality and propose a check for a measurement error.</p>",
    "heading": "Testing a real gas against the ideal limit",
    "major": true,
    "kind": "check",
    "answer": "<p>At the same <span class=\"fl-inline\">N,V,T</span>, the first pressure is 3 percent below the ideal value and the second is 10 percent above it. Attraction can lower the momentum transferred to the wall. At higher densities, short-range repulsion and the reduced space available to molecular centers can raise the pressure.</p><p>Repeat the sequence after allowing the temperature to equilibrate at each step. Verify the pressure zero and the vessel volume, and check that <span class=\"fl-inline\">Z</span> approaches one as the gas is diluted. Use <span class=\"fl-inline\">n_{\\rm mol}R</span> in place of <span class=\"fl-inline\">Nk</span> if the sample is measured in moles. These controls help distinguish a physical density trend from calibration or counting errors.</p>"
   },
   {
    "body": "<p>Select a case and write a ten-point answer. Give one point each for naming the system, the fixed quantities, the observable, the main relation, its derivation, the unit check, a limiting case, an approximation, a way it could fail and a control measurement. Practice any missing steps, especially if the total falls below eight.</p><p>Now reverse the inference. If the pressure rose more than expected during compression, explain how to distinguish heating from nonideal interactions by repeating the run at a controlled temperature.</p>",
    "heading": "Review your gas experiment",
    "major": true
   }
  ]
 }
]);
