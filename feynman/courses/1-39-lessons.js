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
    "answer": "<p>Equal populations moving at <span class=\"fl-inline\">+u</span> and <span class=\"fl-inline\">-u</span> have mean velocity zero along the wall normal. Both contribute <span class=\"fl-inline\">u^2</span> to the mean square. A molecule incident on a wall reverses its normal momentum there, so the impulses on that wall add. The opposite wall feels a force in the other direction.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The pressure of a gas",
  "page": 5,
  "groups": [
   {
    "body": "<p>Pressure is momentum delivered to a wall per unit time per unit area. For elastic reflection from a wall normal to <i>x</i>, one molecule changes momentum by <i>Δ p<sub>x</sub>=-2mv<sub>x</sub></i>, so the wall receives <i>2mv<sub>x</sub></i>. In time <i>dt</i>, molecules with positive <i>v<sub>x</sub></i> within a slab of thickness <i>v<sub>x</sub>dt</i> can reach area <i>A</i>. Averaging the collision rate and recognizing that half of an isotropic population moves toward that wall gives</p><span class=\"fl-display\">P=nm\\langle v_x^2\\rangle</span><p>Isotropy implies <i>mean(v<sub>x</sub><sup>2</sup>)=mean(v<sup>2</sup>)/3</i>, and therefore</p><span class=\"fl-display\">P=\\frac13nm\\langle v^2\\rangle=\\frac23n\\langle K_{\\mathrm{tr}}\\rangle</span><p>For <i>N</i> monatomic molecules, <i>PV=2U/3</i>. A piston displaced quasi-statically does work on the gas <i>dW<sub>on</sub>=-P dV</i>. If no heat crosses the boundary, <i>dU=-P dV</i>. More generally write <i>PV=(γ-1)U</i>. When <i>γ</i> is constant, eliminating <i>U</i> and integrating gives</p><span class=\"fl-display\">PV^\\gamma =\\text{constant}</span><p>for a reversible adiabatic path. For a classical monatomic ideal gas, <i>γ=5/3</i>. The sign convention is important: during compression <i>dV&lt;0</i>, so work done on the gas and <i>dU</i> are positive. The derivation fails if heat leaks, collisions are inelastic in an unmodeled way, or the state changes too rapidly to remain near equilibrium.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-39T-06-19.webp\" alt=\"A moving piston changes molecular rebound energy · piston speed\"></button><figcaption>Only molecules within a velocity-dependent collision slab reach a piston during a short interval.</figcaption></figure>"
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
    "body": "<p>Why does adiabatic compression usually heat an ideal gas?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p>During compression the piston moves inward. Molecules bouncing from the moving face gain energy on average. With no heat exchange, the work stays in the gas. For an ideal gas with positive heat capacity, increasing its internal energy raises its temperature.</p>"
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
    "body": "<p>Thermal equilibrium is more than equality of mean pressure. A movable partition is struck by discrete molecules and jitters. Those fluctuations transfer energy between gases until there is no systematic net exchange. A collision analysis in the center-of-mass frame explains the equilibrium rule for species of different masses.</p><p>Let <b><i>w</i></b> <i>=</i> <b><i>v</i></b><i><sub>1</sub>-</i> <b><i>v</i></b><i><sub>2</sub></i> be relative velocity and <b><i>V</i></b> <i>=(m<sub>1</sub></i> <b><i>v</i></b><i><sub>1</sub>+m<sub>2</sub></i> <b><i>v</i></b><i><sub>2</sub>)/(m<sub>1</sub>+m<sub>2</sub>)</i> the center-of-mass velocity. Repeated collisions randomize the direction of <b><i>w</i></b> relative to <b><i>V</i></b>, making their average dot product zero. With uncorrelated incident directions this implies</p><span class=\"fl-display\">\\left\\langle\\frac12 m_1v_1^2\\right\\rangle=\\left\\langle\\frac12 m_2v_2^2\\right\\rangle</span><p>The lecture explicitly warns that this Maxwell-style angular argument is subtle: isotropy asserted in one frame is not, by symmetry alone, a complete proof in every moving frame. The result is correct at equilibrium, but <i>mean(</i><b><i>w</i></b> <i>·</i> <b><i>V</i></b><i>)=0</i> and the absence of velocity cross-correlations must be treated as statistical equilibrium conditions established by the collision dynamics, not as consequences of one casual symmetry sentence.</p><p>At equilibrium, different species share mean translational kinetic energy, not mean speed. A heavier molecule therefore has a smaller mean-square speed. Absolute temperature is scaled so that each quadratic translational component contributes <i>kT/2</i>; three directions give</p><span class=\"fl-display\">\\langle K_{\\mathrm{tr}}\\rangle=\\frac32 kT</span><p>Equality of temperature is a statement about equilibrium energy exchange. It is not equality of every molecule's energy: a broad distribution persists, and individual collisions continually change molecular speeds. Nor is pressure equality alone sufficient when a fluctuating coupling can still move energy between differently prepared gases.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-39T-10-16.webp\" alt=\"Higher temperature broadens the molecular speed distribution · speed · probability density · cool · hot\"></button><figcaption>Two gases exchange energy until their mean translational kinetic energies agree.</figcaption></figure>"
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
    "answer": "<p>No. Pressure depends on the translational momentum crossing a surface. In the ideal gas, <span class=\"fl-inline\">m\\langle v_x^2\\rangle=kT</span> for motion normal to that surface, giving <span class=\"fl-inline\">P=(N/V)kT</span>. Rotations can store extra energy and increase the heat capacity without changing this pressure at fixed <span class=\"fl-inline\">N,V,T</span>.</p>"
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
    "body": "<p><b>Repair.</b> Pressure is normal momentum flux; isotropic nonrelativistic gases produce the two-thirds relation only after averaging. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 1: Pressure is molecular energy density with no angular factor in every situation.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Opposite signed velocities cancel in the mean but squared normal speeds remain positive. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 2: Zero mean velocity means zero pressure.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The mean summarizes a broad, changing distribution. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 3: Every molecule has the mean kinetic energy.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It means no heat crosses the boundary; compression can raise temperature. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 4: Adiabatic means constant temperature.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It depends on whether work by or on the gas is defined; with work on the gas, <i>-P dV&gt;0</i> during compression. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 5: The sign of compression work is automatically positive.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Their angular distributions and boundary momentum changes differ. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 6: A photon gas and directed beam share one pressure formula.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> It means equal mean translational energy, so heavier molecules move more slowly on average. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 7: Equal temperature means equal molecular speeds.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Systems can have equal mean force while fluctuations still exchange energy. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 8: Equal pressure alone proves thermal equilibrium.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> The proportional state equation requires absolute temperature. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 9: Celsius may be inserted into PV=NkT.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Molecule count pairs with <i>k</i>; amount in moles pairs with <i>R</i>. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 10: N may switch freely between molecules and moles.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> They change internal energy and heat capacity; center-of-mass translation still gives <i>NkT/V</i>. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 11: Internal modes change ideal translational pressure at fixed N,V,T.",
    "kind": "alert"
   },
   {
    "body": "<p><b>Repair.</b> Finite size and attraction produce measurable real-gas deviations. To make the repair durable, identify the governing definition, derive the trend in one line, and test a limiting case. Then describe an observation that could distinguish the corrected model from the mistaken one. This converts a warning into a reusable problem-solving tool.</p>",
    "heading": "Misconception 12: The ideal law is exact for all densities.",
    "kind": "alert"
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
    "body": "<p>Start from the relation <i>P=F/A</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 1 - Pressure definition"
   },
   {
    "body": "<p>Start from the relation <i>dW<sub>on</sub>=-P dV</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 2 - Compression work on gas"
   },
   {
    "body": "<p>Start from the relation <i>P=nmmean(v<sub>x</sub><sup>2</sup>)=nmmean(v<sup>2</sup>)/3</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 3 - Molecular pressure"
   },
   {
    "body": "<p>Start from the relation <i>P=2nmean(K<sub>tr</sub>)/3</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 4 - Pressure--kinetic-energy relation"
   },
   {
    "body": "<p>Start from the relation <i>PV=Nmean(</i><b><i>p</i></b> <i>·</i> <b><i>v</i></b><i>)/3</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 5 - General isotropic particles"
   },
   {
    "body": "<p>Start from the relation <i>PV<sup>γ</sup>=constant</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 6 - Adiabatic relation"
   },
   {
    "body": "<p>Start from the relation <i>P=u/3, γ=4/3</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 7 - Photon gas"
   },
   {
    "body": "<p>Start from the relation <i>mean(K<sub>tr</sub>)=3kT/2</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 8 - Thermal translational energy"
   },
   {
    "body": "<p>Start from the relation <i>PV=NkT=n<sub>mol</sub>RT</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 9 - Ideal gas"
   },
   {
    "body": "<p>Start from the relation <i>v<sub>rms</sub>=√(3kT/m)</i>. Define every symbol and state the conditions under which the relation was obtained. Next, change one independent variable while holding the others fixed and predict the response before calculating. Ask whether the result is an equality, a proportionality, an estimate, or a lower bound; those logical categories cannot be interchanged.</p><p>For numerical work, carry units through intermediate steps and preserve an extra significant digit until the final report. For conceptual work, give a three-link causal chain rather than repeating the formula in words. Finally, invent one plausible distractor by reversing a ratio, dropping an angular or state-count factor, or confusing a mean with an individual value; explain exactly which check exposes it.</p><p>For experimental transfer, name the preparation, measured observable, control condition, and dominant limitation. If the relation is an equilibrium result, do not use it to infer a relaxation time. If it is an ideal-model result, indicate how interactions, finite resolution, quantum statistics, or nonequilibrium driving could change the prediction without invalidating the underlying reasoning in its intended domain.</p>",
    "heading": "Mastery lens 10 - RMS speed"
   },
   {
    "body": "<p>The official sections form one argument rather than a set of independent facts. The cases below deliberately cross section boundaries. For each case, begin with a ledger of system, preparation, energy or momentum transfer, measured distribution, and approximation. Draw arrows only when a causal or mathematical link has been justified.</p><p>A strong synthesis response must do three things. First, it derives at least one relation rather than quoting every formula. Second, it checks the result by units, normalization, or a limiting case. Third, it distinguishes an equilibrium statement from a rate, an ensemble mean from an individual event, and an ideal law from an uncontrolled real system. Those distinctions are where advanced problems usually hide their difficulty.</p>",
    "heading": "Integrated reasoning laboratory"
   },
   {
    "body": "<p>A dilute gas strikes a piston and equilibrates with a second gas.</p><p><b>Connection task.</b> Connect collision impulse, isotropic averaging, equal translational energy, and the universal ideal-gas relation. Start with <b>statistical compression of information</b> and finish with <b>the universal ideal-gas state relation</b>. Write the intermediate link in words before placing equations beside it. The purpose is to expose whether the conclusion follows from dynamics, geometry, probability normalization, or an equilibrium assumption.</p><p><b>Evidence plan.</b> Identify an observable associated with stable macroscopic averages and a second observable associated with gas metrology and speed scales. Predict how both respond when one controlled scale is doubled. A useful experiment changes only that scale, records repeated trials, and includes a calibration or background control. If the observables move in incompatible directions, reassess the model rather than averaging the disagreement away.</p><p><b>Error audit.</b> A tempting failure is treating an idealization as exact; another is mixing moles with molecules. Explain why each error can produce a plausible-looking answer, then apply a decisive test: dimensions, sign, probability sum, high- or low-temperature behavior, zero-width or infinite-width limit, or conservation of energy and momentum. State which test is strongest for this case and why.</p><p><b>Boundary statement.</b> Conclude with one sentence describing the domain where the calculation is reliable and one sentence naming the first omitted effect likely to matter outside that domain. This is not a ritual disclaimer. The omitted effect should be tied to an observable deviation, such as peak broadening, altered heat capacity, loss of interference visibility, nonideal pressure, or a changed population ratio.</p>",
    "heading": "Integration case 1 - From impacts to state equation",
    "major": true
   },
   {
    "body": "<p>The piston compresses the gas with either insulating or conducting walls.</p><p><b>Connection task.</b> Connect the work sign, internal-energy change, adiabatic power law, and the contrast with isothermal compression. Start with <b>normal momentum flux</b> and finish with <b>equal mean translational energy</b>. Write the intermediate link in words before placing equations beside it. The purpose is to expose whether the conclusion follows from dynamics, geometry, probability normalization, or an equilibrium assumption.</p><p><b>Evidence plan.</b> Identify an observable associated with pressure and adiabatic heating and a second observable associated with mixtures and thermometry. Predict how both respond when one controlled scale is doubled. A useful experiment changes only that scale, records repeated trials, and includes a calibration or background control. If the observables move in incompatible directions, reassess the model rather than averaging the disagreement away.</p><p><b>Error audit.</b> A tempting failure is losing the half-population or work sign; another is equating temperature with speed. Explain why each error can produce a plausible-looking answer, then apply a decisive test: dimensions, sign, probability sum, high- or low-temperature behavior, zero-width or infinite-width limit, or conservation of energy and momentum. State which test is strongest for this case and why.</p><p><b>Boundary statement.</b> Conclude with one sentence describing the domain where the calculation is reliable and one sentence naming the first omitted effect likely to matter outside that domain. This is not a ritual disclaimer. The omitted effect should be tied to an observable deviation, such as peak broadening, altered heat capacity, loss of interference visibility, nonideal pressure, or a changed population ratio.</p>",
    "heading": "Integration case 2 - From work to temperature",
    "major": true
   },
   {
    "body": "<p>A hot enclosure contains both massive particles and an isotropic photon field.</p><p><b>Connection task.</b> Compare the dot-product pressure formula, angular factor, energy density, and distinct adiabatic exponents. Start with <b>relativistic momentum transfer</b> and finish with <b>the one-third angular factor</b>. Write the intermediate link in words before placing equations beside it. The purpose is to expose whether the conclusion follows from dynamics, geometry, probability normalization, or an equilibrium assumption.</p><p><b>Evidence plan.</b> Identify an observable associated with the one-third angular factor and a second observable associated with radiation-supported stars. Predict how both respond when one controlled scale is doubled. A useful experiment changes only that scale, records repeated trials, and includes a calibration or background control. If the observables move in incompatible directions, reassess the model rather than averaging the disagreement away.</p><p><b>Error audit.</b> A tempting failure is using beam pressure for an isotropic field; another is confusing <i>γ</i> with <i>γ-1</i> when translating <i>PV=U/3</i> into an adiabatic exponent. The first loses the angular average, while the second predicts <i>PV<sup>1/3</sup></i> instead of <i>PV<sup>4/3</sup></i>. A momentum-component audit and the defining relation <i>PV=(γ-1)U</i> expose the two errors.</p><p><b>Boundary statement.</b> Conclude with one sentence describing the domain where the calculation is reliable and one sentence naming the first omitted effect likely to matter outside that domain. This is not a ritual disclaimer. The omitted effect should be tied to an observable deviation, such as peak broadening, altered heat capacity, loss of interference visibility, nonideal pressure, or a changed population ratio.</p>",
    "heading": "Integration case 3 - Matter and radiation in one cavity",
    "major": true
   },
   {
    "body": "<p>Helium, nitrogen, and xenon coexist at equilibrium.</p><p><b>Connection task.</b> Connect equal mean translational energy with different RMS speeds, additive partial pressures, and molecule-count bookkeeping. Start with collision-driven equilibration, use <i>v<sub>rms</sub>=√(3kT/m)</i>, and finish with <i>P<sub>i</sub>=N<sub>i</sub> kT/V</i> for each ideal component. The purpose is to distinguish what temperature equalizes from what molecular mass changes.</p><p><b>Evidence plan.</b> At one calibrated temperature, measure time-of-flight distributions for helium, nitrogen, and xenon and measure total pressure while varying mixture composition. The squared RMS speeds should scale inversely with mass, whereas each species contributes <i>N<sub>i</sub> kT/V</i> to pressure. Use the same vessel and detector geometry to control temperature and acceptance bias.</p><p><b>Error audit.</b> A tempting failure is equating temperature with speed; another is assuming equal partial pressures despite unequal molecule counts. The first fails the <i>m v<sub>rms</sub><sup>2</sup>=3kT</i> check. The second fails the collision-count scaling <i>P<sub>i</sub> ∝ N<sub>i</sub></i> at fixed volume and temperature.</p><p><b>Boundary statement.</b> Conclude with one sentence describing the domain where the calculation is reliable and one sentence naming the first omitted effect likely to matter outside that domain. This is not a ritual disclaimer. The omitted effect should be tied to an observable deviation, such as peak broadening, altered heat capacity, loss of interference visibility, nonideal pressure, or a changed population ratio.</p>",
    "heading": "Integration case 4 - Same temperature, different motion",
    "major": true
   },
   {
    "body": "<p>A measured compressibility factor departs from one as density rises.</p><p><b>Connection task.</b> Use the ideal result as a baseline, then diagnose attractions, excluded volume, temperature gradients, and calibration limits. Start with <b>molecule counting</b> and finish with <b>stable macroscopic averages</b>. Write the intermediate link in words before placing equations beside it. The purpose is to expose whether the conclusion follows from dynamics, geometry, probability normalization, or an equilibrium assumption.</p><p><b>Evidence plan.</b> Identify an observable associated with the universal ideal-gas state relation and a second observable associated with thermodynamic state variables. Predict how both respond when one controlled scale is doubled. A useful experiment changes only that scale, records repeated trials, and includes a calibration or background control. If the observables move in incompatible directions, reassess the model rather than averaging the disagreement away.</p><p><b>Error audit.</b> A tempting failure is mixing moles with molecules; another is treating an idealization as exact. Explain why each error can produce a plausible-looking answer, then apply a decisive test: dimensions, sign, probability sum, high- or low-temperature behavior, zero-width or infinite-width limit, or conservation of energy and momentum. State which test is strongest for this case and why.</p><p><b>Boundary statement.</b> Conclude with one sentence describing the domain where the calculation is reliable and one sentence naming the first omitted effect likely to matter outside that domain. This is not a ritual disclaimer. The omitted effect should be tied to an observable deviation, such as peak broadening, altered heat capacity, loss of interference visibility, nonideal pressure, or a changed population ratio.</p>",
    "heading": "Integration case 5 - Ideal prediction and real-gas test",
    "major": true
   },
   {
    "body": "<p>Choose one case and solve it without looking back at the chapter. Award yourself one point each for: an explicit system boundary; a correct governing relation; a derivation or justification; consistent variables; correct units; a limiting check; an observable prediction; a control measurement; a stated approximation; and a defensible boundary of validity. A score below eight identifies a reasoning step to practice, not a reason to reread passively.</p><p>Now reverse the problem. Begin with a measurement, not a theory, and list at least two mechanisms that could produce it. Design one additional observation that discriminates between them. This habit guards against confirmation bias and prepares the learner for the FRQs, where explanation and experimental design carry the same weight as numerical calculation.</p>",
    "heading": "Integration self-assessment",
    "major": true
   }
  ]
 }
]);
