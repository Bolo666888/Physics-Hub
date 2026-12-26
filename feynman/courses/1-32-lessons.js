Feynman.add('1-32', 'lessons', [
 {
  "id": "1",
  "title": "Radiation resistance",
  "page": 4,
  "groups": [
   {
    "body": "<p>In a locally plane vacuum wave, average outward energy flux is</p><span class=\"fl-display\">\\langle S\\rangle=\\epsilon _0c\\langle E^2\\rangle=c\\epsilon _0E_{\\mathrm{rms}}^2=\\frac{E_{\\mathrm{rms}}^2}{Z_0}</span><p>where <i>Z<sub>0</sub>=1/(ε<sub>0</sub>c)</i> in this plane-wave relationship and is approximately <i>377 Ω</i>. If an antenna launches this flux, a generator must supply the corresponding real power. From the terminals, that energy transfer looks resistive: voltage and current have an in-phase component and the time-averaged input power is positive.</p><p>Radiation resistance is defined by</p><span class=\"fl-display\">P_{\\mathrm{rad}}=I_{\\mathrm{rms}}^2R_{\\mathrm{rad}}</span><p>If peak current is used instead, then <i>P<sub>rad</sub>=½I<sub>0</sub><sup>2</sup>R<sub>rad</sub></i>. A current reference must be specified because current varies along many antennas. For a center-fed thin dipole, feed current is a common reference. Changing from feed current to some other current amplitude changes the numerical equivalent resistance even though radiated power is unchanged.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-32T-05-15.webp\" alt=\"Radiation carries power away as if an antenna had an effective resistance · Rrad AC · equivalent circuit power carried away\"></button><figcaption>A generator supplies in-phase feed power; radiation resistance represents energy carried outward rather than local heating.</figcaption></figure>",
    "heading": "A radiating antenna draws real power"
   },
   {
    "body": "<p>An ordinary resistor converts electrical energy mainly to internal energy and heat. Radiation resistance represents energy that leaves in electromagnetic fields. Both remove average energy from the feeding circuit, so both contribute to the real part of input impedance. A practical antenna can have</p><span class=\"fl-display\">R_{\\mathrm{in}}=R_{\\mathrm{rad}}+R_{\\mathrm{loss}}</span><p>along with a reactive part <i>X<sub>in</sub></i>. The radiation efficiency in a simple series model is</p><span class=\"fl-display\">\\eta=\\frac{R_{\\mathrm{rad}}}{R_{\\mathrm{rad}}+R_{\\mathrm{loss}}}</span><p>Reactance stores and returns energy during a cycle; it does not consume net average power in an ideal steady sinusoid. Antenna tuning can cancel reactance at one frequency, leaving an input that appears nearly real. That does not imply every watt is radiated: ohmic and dielectric losses must still be separated.</p>",
    "heading": "Equivalent resistance does not identify the destination"
   },
   {
    "body": "<p>An antenna radiates <i>18.0 W</i> when its rms feed current is <i>0.600 A</i>. Its radiation resistance is</p><span class=\"fl-display\">R_{\\mathrm{rad}}=\\frac{P_{\\mathrm{rad}}}{I_{\\mathrm{rms}}^2}=\\frac{18.0}{(0.600)^2}=50.0\\ \\Omega</span><p>If <i>0.600 A</i> had instead been a peak current, the result would be <i>100 Ω</i> because average squared current would be half the peak square. The stated rms convention is therefore part of the answer, not a cosmetic detail. Units check: watts per ampere squared are ohms.</p>",
    "heading": "Worked Example 1 - Radiation resistance from measured power",
    "kind": "example"
   },
   {
    "body": "<p>An antenna has radiation resistance <span class=\"fl-inline\">36.0\\ \\Omega</span> and material loss resistance <span class=\"fl-inline\">4.00\\ \\Omega</span> referred to the same feed current. Its reactance has been tuned to zero. Each contribution to real power is <span class=\"fl-inline\">I_{\\rm rms}^2 R</span>. Dividing the radiated power by the total cancels the squared current.</p><span class=\"fl-display\">\\eta=\\frac{36.0}{36.0+4.00}=0.900</span><p>For <span class=\"fl-inline\">I_{\\rm rms}=1.50\\ \\mathrm A</span> the two powers are</p><span class=\"fl-display\">P_{\\rm rad}=(1.50)^2(36.0)=81.0\\ \\mathrm W,</span><span class=\"fl-display\">P_{\\rm heat}=(1.50)^2(4.00)=9.00\\ \\mathrm W.</span><p>Their sum <span class=\"fl-inline\">90.0\\ \\mathrm W</span> equals the terminal power. The loss is <span class=\"fl-inline\">10\\%</span> of the <b>input</b>. Calling all <span class=\"fl-inline\">40.0\\ \\Omega</span> radiation resistance would overestimate the actual <b>radiated</b> power by <span class=\"fl-inline\">9/81\\approx11.1\\%</span>.</p>",
    "heading": "Worked Example 2 - Radiation efficiency",
    "kind": "example"
   },
   {
    "body": "<p>Energy conservation lets us infer that the source experiences a reaction: maintaining the motion requires work. In an extended antenna, charges and currents in one region interact with fields from other regions. Their relative delays produce an in-phase input component that accounts for outward power. A detailed calculation requires near and intermediate fields, current distribution, conductor geometry, and boundary conditions, not only the far-zone field.</p><p>For one classical point charge, assigning a self-force is subtler. Old extended-electron pictures imagined delayed forces between different pieces of a tiny charged sphere, but the electron is not regarded as a literal classical sphere. Classical radiation-reaction equations can be useful within controlled approximations, yet naive forms can exhibit runaway or pre-acceleration solutions. This chapter uses energy balance and does not claim to solve the fundamental quantum self-interaction problem.</p>",
    "heading": "Where does the back-action force come from?"
   },
   {
    "body": "<p>A transmitter delivers a net <span class=\"fl-inline\">120\\ \\mathrm W</span> at the antenna terminals after cable loss and reflection are accounted for. Calorimetry finds <span class=\"fl-inline\">18\\ \\mathrm W</span> of heat in the antenna assembly. Integrating the measured far-field pattern gives <span class=\"fl-inline\">96\\ \\mathrm W</span> of radiation. For this steady-state test the unaccounted power is</p><span class=\"fl-display\">P_{\\rm residual}=120-18-96=6\\ \\mathrm W.</span><p>This is <span class=\"fl-inline\">6/120=5\\%</span> of the terminal input. Loss in the upstream cable must not be subtracted again. If the input had been measured at the transmitter instead, the intervening cable would be inside the power balance.</p><p>Check for missing directions in the angular scan, power absorbed in the ground, currents on supporting structures, and calibration error. The size of the residual alone does not identify its cause. Compare it with the combined uncertainties of the three readings.</p>",
    "heading": "Worked Example 3 - Power balance as a diagnostic",
    "kind": "example"
   },
   {
    "body": "<p>Can a perfectly conducting antenna have nonzero input resistance?</p>",
    "heading": "Concept Check 1",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Yes. Even with zero ohmic loss, it can draw real power that leaves as radiation. The real input component representing that channel is radiation resistance.</p>"
   },
   {
    "heading": "Self-check · Is six watts significant?",
    "kind": "check",
    "body": "<p>In the terminal power balance above, take independent standard uncertainties of <span class=\"fl-inline\">2.0\\ \\mathrm W</span> in input, <span class=\"fl-inline\">1.0\\ \\mathrm W</span> in heat and <span class=\"fl-inline\">3.0\\ \\mathrm W</span> in radiated power. How large is the residual in units of its standard uncertainty?</p>",
    "answer": "<p>Independent variances add even though the two outputs are subtracted.</p><span class=\"fl-display\">u_r=\\sqrt{2.0^2+1.0^2+3.0^2}\\ \\mathrm W\\approx3.74\\ \\mathrm W.</span><p>The <span class=\"fl-inline\">6\\ \\mathrm W</span> residual is about <span class=\"fl-inline\">1.60</span> standard uncertainties. This warrants a check of the setup but cannot by itself establish another loss channel. Shared calibration errors would require covariance terms.</p>"
   }
  ]
 },
 {
  "id": "2",
  "title": "The rate of radiation of energy",
  "page": 7,
  "groups": [
   {
    "body": "<p>The nonrelativistic far-zone electric field from acceleration magnitude <i>a</i> has angular factor <i>sinθ</i>. Squaring the field and multiplying by <i>ε<sub>0</sub>c</i> gives the instantaneous far-zone flux associated with retarded acceleration:</p><span class=\"fl-display\">S(r,\\theta )=\\frac{q^2a^2\\sin ^2\\theta }{16\\pi^2\\epsilon _0c^3r^2}</span><p>The <i>1/r<sup>2</sup></i> dependence is exactly what allows finite total power through every large sphere. The angular factor makes radiation strongest perpendicular to acceleration and zero along the acceleration axis.</p><p>To integrate, divide the sphere into thin polar bands. A band between <i>θ</i> and <i>θ+dθ</i> has circumference <i>2π rsinθ</i>, width <i>r dθ</i>, and area</p><span class=\"fl-display\">dA=2\\pi r^2\\sin \\theta \\,d\\theta</span><p>Multiplying flux by area gives a <i>sin<sup>3</sup>θ</i> integrand:</p><span class=\"fl-display\">P=\\frac{q^2a^2}{8\\pi\\epsilon _0c^3}\\int_0^\\pi\\sin ^3\\theta \\,d\\theta</span><p>Since the integral equals <i>4/3</i>,</p><span class=\"fl-display\">P_{\\mathrm{Larmor}}=\\frac{q^2a^2}{6\\pi\\epsilon _0c^3}</span><p>This is the SI Larmor formula for a nonrelativistic point charge.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-32T-08-24.webp\" alt=\"Driving work divides among stored, dissipated, and radiated energy · drive work · Pin · oscillator · energy · stored · power · dissipated · power · radiated · power input power = rate of storage + losses + radiation\"></button><figcaption>Dipole flux is integrated over spherical bands; radius cancels and the sin-cubed angular integral gives total power.</figcaption></figure>",
    "heading": "Angular energy flux"
   },
   {
    "body": "<p>Let <i>u=cosθ</i>, so <i>du=-sinθ dθ</i>. Then</p><span class=\"fl-display\">\\int_0^\\pi\\sin ^3\\theta \\,d\\theta =\\int_{-1}^1(1-u^2)\\,du=\\left[u-\\frac{u^3}3\\right]_{-1}^1=\\frac43</span><p>The result must be positive and less than <i>π</i>, because <i>0≤sin<sup>3</sup>θ≤1</i> over an interval of length <i>π</i>. Both checks succeed. Missing the extra <i>sinθ</i> from spherical area would produce the wrong total.</p>",
    "heading": "Worked Example 4 - Verifying the angular integral",
    "kind": "example"
   },
   {
    "body": "<p>An electron has acceleration magnitude <i>a=2.00×10<sup>18</sup> m s<sup>−2</sup></i>. With <i>q<sub>e</sub>=1.602×10<sup>−19</sup> C</i>,</p><span class=\"fl-display\">P=\\frac{q_e^2a^2}{6\\pi\\epsilon _0c^3}\\approx 2.28\\times10^{-17}\\ \\mathrm W</span><p>The power is tiny for one electron despite the large acceleration. Doubling acceleration would quadruple power. This formula assumes speed remains nonrelativistic over the interval and does not include quantum recoil or discrete transitions.</p>",
    "heading": "Worked Example 5 - Power of an accelerated electron",
    "kind": "example"
   },
   {
    "body": "<p>The power between polar angles <i>θ<sub>1</sub></i> and <i>θ<sub>2</sub></i> is proportional to <span class=\"fl-inline\">\\int_{\\theta_1}^{\\theta_2}\\sin^3\\theta\\,d\\theta</span>. For a band symmetric about <i>90°</i>, most power lies near the equator of the dipole pattern, not near the axis.</p>",
    "heading": "How much power lies near broadside?"
   },
   {
    "body": "<p>What fraction of the radiation of an ideal electric dipole lies between polar angles <span class=\"fl-inline\">60^\\circ</span> and <span class=\"fl-inline\">120^\\circ</span>? Use all azimuths. The intensity supplies <span class=\"fl-inline\">\\sin^2\\theta</span> and the spherical band supplies another <span class=\"fl-inline\">\\sin\\theta</span> through <span class=\"fl-inline\">d\\Omega</span>. The common azimuth factor <span class=\"fl-inline\">2\\pi</span> cancels in the fraction. With <span class=\"fl-inline\">u=\\cos\\theta</span>, the band integral is <span class=\"fl-inline\">\\int_{-1/2}^{1/2}(1-u^2)\\,du</span>.</p><span class=\"fl-display\">\\int_{\\pi/3}^{2\\pi/3}\\sin ^3\\theta \\,d\\theta =\\frac{11}{12}</span><p>Divide by the corresponding integral over all directions.</p><span class=\"fl-display\">f=\\frac{11/12}{4/3}=\\frac{11}{16}=0.6875</span><p>About <span class=\"fl-inline\">68.8\\%</span> of the power lies in this band. An isotropic source would put <b>half</b> its power there, since <span class=\"fl-inline\">\\cos\\theta</span> ranges over one unit out of two. Comparing equal solid angles shows the dipole's concentration toward broadside.</p>",
    "heading": "Worked Example 6 - Fraction in a broadside band",
    "kind": "example"
   },
   {
    "body": "<p>For <i>x(t)=x<sub>0</sub>cosω t</i>,</p><span class=\"fl-display\">a(t)=-\\omega ^2x_0\\cos \\omega  t,\\quad \\langle a^2\\rangle=\\frac12\\omega ^4x_0^2</span><p>Cycle-averaging the Larmor power gives</p><span class=\"fl-display\">\\langle P\\rangle=\\frac{q^2\\omega ^4x_0^2}{12\\pi\\epsilon _0c^3}</span><p>A complex amplitude is only a calculation aid. One must square the real physical cosine and average it; directly squaring <i>e<sup>iω t</sup></i> does not produce physical average power.</p>",
    "heading": "Harmonic acceleration"
   },
   {
    "body": "<p>Two identical nonrelativistic charges oscillate sinusoidally with the same displacement amplitude <span class=\"fl-inline\">x_0</span>. Oscillator B has frequency <span class=\"fl-inline\">1.50</span> times that of A. Differentiate <span class=\"fl-inline\">x=x_0\\cos\\omega t</span> twice. The acceleration amplitude is <span class=\"fl-inline\">\\omega^2 x_0</span>, so the mean square is <span class=\"fl-inline\">\\omega^4x_0^2/2</span>. Larmor power is proportional to this mean square, giving</p><span class=\"fl-display\">\\frac{\\langle P_B\\rangle}{\\langle P_A\\rangle}=(1.50)^4=5.0625</span><p>If B instead has half the displacement amplitude, the ratio falls to <span class=\"fl-inline\">5.0625(0.5)^2\\approx1.266</span>. The fourth-power scaling at equal amplitude need not hold at equal energy or fixed drive.</p>",
    "heading": "Worked Example 7 - Harmonic radiation scaling",
    "kind": "example"
   },
   {
    "body": "<p>The flux crossing a large sphere at time <i>t</i> depends on earlier acceleration. It is tempting to say the source \"lost\" exactly that power at the single retarded instant. In a full electromagnetic energy balance, near-field energy can be stored and returned, so assigning each bit of far-zone power to an exact source instant is not always unique. Robust statements concern total radiation over a complete acceleration episode, or average power over a complete periodic cycle when boundary terms vanish.</p>",
    "heading": "Retarded time and the limits of \"instantaneous loss\""
   },
   {
    "body": "<p>Older literature often defines</p><span class=\"fl-display\">e_{\\mathrm{hist}}^2=\\frac{q_e^2}{4\\pi\\epsilon _0}</span><p>and writes the Larmor formula as <i>P=2e<sub>hist</sub><sup>2</sup>a<sup>2</sup>/(3c<sup>3</sup>)</i>. This <i>e<sub>hist</sub><sup>2</sup></i> is not the square of a charge measured in coulombs. Mixing it with an SI charge value without the <i>4πε<sub>0</sub></i> conversion is dimensionally and numerically wrong. Modern work should state the unit system explicitly.</p>",
    "heading": "Historical notation"
   },
   {
    "body": "<p>Why does the radius disappear from the integrated Larmor power?</p>",
    "heading": "Concept Check 2",
    "kind": "check",
    "answer": "<p><b>Answer:</b> Flux falls as <i>1/r<sup>2</sup></i>, while every spherical band area grows as <i>r<sup>2</sup></i>. Their product is independent of radius in the lossless far zone.</p>"
   },
   {
    "heading": "Self-check · Changing frequency at equal energy",
    "kind": "check",
    "body": "<p>The two harmonic oscillators have equal masses and equal mechanical energies. Oscillator B still has <span class=\"fl-inline\">1.50</span> times the frequency of A. What is their mean radiated power ratio for weak damping and equal charges?</p>",
    "answer": "<p>At a turning point the energy is <span class=\"fl-inline\">m\\omega^2x_0^2/2</span>. Equal energies require <span class=\"fl-inline\">x_{0B}/x_{0A}=1/1.50</span>. Consequently</p><span class=\"fl-display\">\\frac{\\langle P_B\\rangle}{\\langle P_A\\rangle}=(1.50)^4(1/1.50)^2=2.25.</span><p>The higher-frequency source moves through a smaller distance at the same peak speed, so its acceleration amplitude increases by only a factor of <span class=\"fl-inline\">1.50</span>.</p>"
   }
  ]
 },
 {
  "id": "3",
  "title": "Radiation damping",
  "page": 10,
  "groups": [
   {
    "body": "<p>For a weakly damped oscillator, define</p><span class=\"fl-display\">Q=-\\frac{\\omega  W}{dW/dt}</span><p>The minus sign makes <i>Q</i> positive when energy decreases. If <i>Q</i> is approximately constant,</p><span class=\"fl-display\">\\frac{dW}{dt}=-\\frac{\\omega }QW</span><p>so</p><span class=\"fl-display\">W(t)=W_0e^{-\\omega  t/Q}</span><p>Because energy is proportional to amplitude squared, the displacement envelope is</p><span class=\"fl-display\">x_0(t)=x_0(0)e^{-\\omega  t/(2Q)}</span><p>The energy <i>1/e</i> lifetime is <i>τ<sub>W</sub>=Q/ω</i>; the amplitude <i>1/e</i> lifetime is twice as long. This factor of two is a frequent source of error.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-32T-11-17.webp\" alt=\"Radiation reaction produces a slowly decaying oscillation envelope · time · displacement · exponential envelope\"></button><figcaption>The dotted curves trace the displacement envelope. It falls to <span class=\"fl-inline\">1/e</span> of its initial value in <span class=\"fl-inline\">2Q/\\omega</span>. The energy reaches the same fraction in <span class=\"fl-inline\">Q/\\omega</span>.</figcaption></figure>",
    "heading": "Quality factor as energy bookkeeping"
   },
   {
    "body": "<p>The total energy of a harmonic oscillator with amplitude <i>x<sub>0</sub></i> is</p><span class=\"fl-display\">W=\\frac12 m\\omega_0 ^2x_0^2</span><p>Near weak damping, use <i>ω≈ω<sub>0</sub></i>. Dividing average radiated power by <i>ω<sub>0</sub>W</i> gives</p><span class=\"fl-display\">\\frac1Q=\\frac{q^2\\omega_0 }{6\\pi\\epsilon _0mc^3}</span><p>For an electron define the classical electron radius</p><span class=\"fl-display\">r_e=\\frac{q_e^2}{4\\pi\\epsilon _0m_ec^2}</span><p>Since <i>ω<sub>0</sub>/c=2π/λ</i>,</p><span class=\"fl-display\">\\frac1Q=\\frac{4\\pi r_e}{3\\lambda },\\quad  Q=\\frac{3\\lambda }{4\\pi r_e}</span><p>The combination <i>r<sub>e</sub>≈2.818×10<sup>−15</sup> m</i> is a useful classical scale. It is not a measured hard radius of the quantum electron.</p>",
    "heading": "Deriving the radiation-limited Q"
   },
   {
    "body": "<p>For <i>λ=600 nm</i>,</p><span class=\"fl-display\">Q=\\frac{3(600\\times10^{-9})}{4\\pi(2.818\\times10^{-15})}=5.08\\times10^7</span><p>The result is extremely large, meaning only a small energy fraction is radiated per radian. The number of cycles per energy <i>1/e</i> decay is <i>Q/(2π)=8.09×10<sup>6</sup></i>, not <i>Q</i> cycles.</p>",
    "heading": "Worked Example 8 - Radiation-limited optical Q",
    "kind": "example"
   },
   {
    "body": "<p>At <i>600 nm</i>,</p><span class=\"fl-display\">\\omega =\\frac{2\\pi c}{\\lambda }=3.14\\times10^{15}\\ \\mathrm{rad\\,s^{-1}}</span><p>Using the previous <i>Q</i>,</p><span class=\"fl-display\">\\tau _W=\\frac Q{\\omega }=1.62\\times10^{-8}\\ \\mathrm s,\\quad \\tau _x=2\\tau _W=3.24\\times10^{-8}\\ \\mathrm s</span><p>After <i>τ<sub>W</sub></i>, energy is <i>W<sub>0</sub>/e</i>, while amplitude is <i>x<sub>0</sub>/√(e)</i>. After <i>τ<sub>x</sub></i>, amplitude is <i>x<sub>0</sub>/e</i> and energy is <i>W<sub>0</sub>/e<sup>2</sup></i>. Naming the decaying quantity prevents ambiguity.</p>",
    "heading": "Worked Example 9 - Energy and amplitude lifetimes",
    "kind": "example"
   },
   {
    "body": "<p>For weak damping, a common oscillator form has energy damping rate <i>γ=ω<sub>0</sub>/Q</i>. The angular-frequency linewidth is of order</p><span class=\"fl-display\">\\Delta\\omega =\\frac{\\omega_0 }Q</span><p>For a narrow line, <i>|Δλ|/λ≈|Δω|/ω<sub>0</sub></i>, so</p><span class=\"fl-display\">\\Delta\\lambda \\approx \\frac{\\lambda }Q=\\frac{4\\pi r_e}3\\approx 1.18\\times10^{-14}\\ \\mathrm m</span><p>in this elementary classical electron-oscillator model.</p>",
    "heading": "Linewidth connection"
   },
   {
    "body": "<p>For <i>λ=600 nm</i> and <i>Q=5.08×10<sup>7</sup></i>, ordinary frequency is <i>ν=c/λ=4.997×10<sup>14</sup> Hz</i>. The approximate full frequency scale is</p><span class=\"fl-display\">\\Delta\\nu\\approx \\frac\\nu Q=9.84\\times10^6\\ \\mathrm{Hz}</span><p>The fractional width is <i>1/Q=1.97×10<sup>−8</sup></i>. Whether a published linewidth is full width, half width, angular frequency, or ordinary frequency must be checked; conventions can introduce factors of two or <i>2π</i>.</p>",
    "heading": "Worked Example 10 - Frequency linewidth",
    "kind": "example"
   },
   {
    "body": "<p>The classical result captures the link between radiative loss, lifetime, and linewidth, but real atomic emission is quantum mechanical. Transition dipole moments, selection rules, level degeneracy, stimulated processes, and the photonic environment matter. Collisions add pressure broadening; motion adds Doppler broadening; solids add phonon and electronic interactions; fields can shift or split levels; cavities can enhance or suppress spontaneous emission. Therefore a measured linewidth need not be radiation limited.</p>",
    "heading": "Real atoms and materials"
   },
   {
    "body": "<p>Suppose a radiator has radiative <i>Q<sub>rad</sub>=5.0×10<sup>7</sup></i> and collision-limited <i>Q<sub>col</sub>=2.0×10<sup>7</sup></i>. Independent exponential energy-loss rates add:</p><span class=\"fl-display\">\\frac1{Q_{\\mathrm{total}}}=\\frac1{Q_{\\mathrm{rad}}}+\\frac1{Q_{\\mathrm{col}}}</span><p>Thus</p><span class=\"fl-display\">Q_{\\mathrm{total}}=(2.0\\times10^{-8}+5.0\\times10^{-8})^{-1}=1.43\\times10^7</span><p>The lower total <i>Q</i> and broader line are sensible because adding a loss channel cannot make decay slower. Adding <i>Q</i> values directly would predict the opposite trend.</p>",
    "heading": "Worked Example 11 - Additional damping channels",
    "kind": "example"
   },
   {
    "body": "<p>If energy has fallen to one quarter of its initial value, what fraction of the initial amplitude remains?</p>",
    "heading": "Concept Check 3",
    "kind": "check",
    "answer": "<p>For an oscillator with unchanged stiffness, the energy at a turning point is <span class=\"fl-inline\">kA^2/2</span>. Divide the two energies, then take the positive square root because amplitude is a magnitude.</p><span class=\"fl-display\">\\frac{A}{A_0}=\\sqrt{\\frac{E}{E_0}}=\\sqrt{\\frac14}=\\frac12.</span>"
   }
  ]
 },
 {
  "id": "4",
  "title": "Independent sources",
  "page": 14,
  "groups": [
   {
    "body": "<p>For two same-frequency field amplitudes at one detector,</p><span class=\"fl-display\">\\widetilde A=A_1e^{i\\phi _1}+A_2e^{i\\phi _2}</span><p>and</p><span class=\"fl-display\">|\\widetilde A|^2=A_1^2+A_2^2+2A_1A_2\\cos (\\phi _1-\\phi _2)</span><p>The first two terms are what each source produces alone. The last term is interference. It is always present in an instantaneous coherent field calculation, but an instrument reports an average over some time, area, bandwidth, polarization channel, and ensemble of source states. If relative phase explores a balanced set of values inside that averaging operation, the mean cosine vanishes and the measured intensity is <i>I<sub>1</sub>+I<sub>2</sub></i>.</p><p>It is therefore imprecise to say that \"independent sources cannot interfere.\" The observable question is whether the detection process preserves or resolves their mutual phase. Modern coherence theory writes</p><span class=\"fl-display\">\\langle I\\rangle=I_1+I_2+2\\sqrt{I_1I_2}\\,\\Re(\\gamma _{12})</span><p>where the complex degree of coherence <i>γ<sub>12</sub></i> includes phase correlation for the specified detector sampling. When <i>|γ<sub>12</sub>|=0</i>, the average cross term vanishes; when it is one, full phase-stable modulation is possible.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-32T-15-14.webp\" alt=\"Random source phases add in intensity, not fixed amplitude · random phases locked phases · average I proportional to N peak I proportional to N squared\"></button><figcaption>Instantaneous cross terms oscillate, but spatial, temporal, or ensemble averaging can leave only the sum of source intensities.</figcaption></figure>",
    "heading": "The cross term is measurement-dependent"
   },
   {
    "body": "<p>Suppose two sources are separated by many wavelengths. Arrival phase then changes rapidly with viewing direction. A detector aperture that spans many fringe periods averages positive and negative cross terms. Even at a single mathematical point the phase is definite, but the physical detector integrates over area.</p><p>If intensity varies as</p><span class=\"fl-display\">I(x)=2I_1[1+\\cos (Kx)]</span><p>and a detector of width <i>L</i> averages uniformly, the modulation is multiplied by</p><span class=\"fl-display\">\\frac{\\sin (KL/2)}{KL/2}</span><p>This sinc factor approaches one for a detector much narrower than a fringe and zero when the aperture spans many periods.</p>",
    "heading": "Spatial averaging"
   },
   {
    "body": "<p>A fringe intensity is <i>I(x)=2I<sub>1</sub>[1+cos(2π x/p)]</i>. A detector averages over width <i>L=p</i>, centered at <i>x<sub>0</sub></i>. The averaged cosine is proportional to</p><span class=\"fl-display\">\\frac{\\sin (\\pi L/p)}{\\pi L/p}=\\frac{\\sin \\pi}\\pi=0</span><p>The detector reports <i>2I<sub>1</sub></i>, independent of its center. A point detector would see values from zero to <i>4I<sub>1</sub></i>. The lost visibility is a property of spatial resolution, not proof that the fields lack a phase relationship.</p>",
    "heading": "Worked Example 12 - Detector aperture washes out fringes",
    "kind": "example"
   },
   {
    "body": "<p>Two frequencies <i>ω<sub>1</sub></i> and <i>ω<sub>2</sub></i> have relative phase</p><span class=\"fl-display\">\\Delta\\phi (t)=(\\omega _1-\\omega _2)t+\\Delta\\phi _0</span><p>Their cross term oscillates at beat angular frequency <i>|Δω|</i>. A fast detector resolves the beat envelope; a slow detector averages it. For a rectangular integration time <i>T<sub>m</sub></i>, the modulation is reduced by a factor related to</p><span class=\"fl-display\">\\frac{\\sin (\\Delta\\omega  T_m/2)}{\\Delta\\omega  T_m/2}</span><p>If <i>T<sub>m</sub></i> contains many beat periods, the average approaches zero.</p>",
    "heading": "Temporal averaging and beats"
   },
   {
    "body": "<p>Two radio sources differ by <i>2.00 kHz</i>. Their intensity beat period is</p><span class=\"fl-display\">T_b=\\frac1{\\Delta\\nu}=0.500\\ \\mathrm{ms}</span><p>A receiver with <i>10 μ s</i> time resolution can sample about fifty points per beat and should resolve modulation if bandwidth is sufficient. A meter averaging for <i>0.100 s</i> spans two hundred beat periods, so its cross term is nearly zero and it reports the summed powers. The sources have not stopped superposing; the slow display has discarded the timing information.</p>",
    "heading": "Worked Example 13 - Resolved and unresolved beats",
    "kind": "example"
   },
   {
    "body": "<p>An emitter that radiates a phase-stable wave train for only a finite time has finite spectral width. Two ordinary independent thermal sources undergo unrelated emission events, so their relative optical phase changes rapidly. A laser can maintain first-order phase correlation much longer, but no real source has infinite coherence. A useful coherence length scale is</p><span class=\"fl-display\">L_c\\sim c\\tau _c</span><p>with convention-dependent factors determined by spectral line shape and the definition of coherence width.</p><p>The Chapter 32 historical estimate of an isolated atomic radiation time around <i>10<sup>−8</sup> s</i> illustrates why ordinary visual detectors, with much longer integration times, do not show stable fringes from two separate lamps. It should not be treated as one universal coherence time for every atom, line, gas pressure, or light source.</p>",
    "heading": "Finite wave trains and coherence time"
   },
   {
    "body": "<p>For <i>N</i> amplitudes,</p><span class=\"fl-display\">\\left|\\sum_{j=1}^N A_je^{i\\phi _j}\\right|^2=\\sum_j A_j^2+\\sum_{j\\ne k}A_jA_ke^{i(\\phi _j-\\phi _k)}</span><p>If random positions or changing phases make pairwise cross terms average to zero, equal sources give average intensity proportional to <i>N</i>. If all <i>N</i> fields are phase aligned in a selected mode, amplitude is proportional to <i>N</i> and intensity to <i>N<sup>2</sup></i>. These are different correlation assumptions, not competing algebra.</p>",
    "heading": "Many random sources"
   },
   {
    "body": "<p>One scatterer gives intensity <span class=\"fl-inline\">I_1</span> in a specified direction. Compare the signals from <span class=\"fl-inline\">100</span> identical scatterers in phase and with independent, uniformly random phases.</p><p><b>Solution.</b> Add the fields before squaring. With equal individual magnitudes the result is</p><span class=\"fl-display\">\\frac{I}{I_1}=\\left|\\sum_{j=1}^N e^{i\\phi_j}\\right|^2=N+2\\sum_{j&lt;k}\\cos(\\phi_j-\\phi_k).</span><p>If the phases match, all <span class=\"fl-inline\">N(N-1)/2</span> cosines equal one. The intensity is <span class=\"fl-inline\">N^2I_1=10{,}000I_1</span>. If the phases are independent and uniform, each cosine averages to zero. The mean is then <span class=\"fl-inline\">NI_1=100I_1</span>, although a single realization fluctuates.</p><p>The enhancement by a factor of <span class=\"fl-inline\">100</span> is directional. To compare total radiated power one must also account for the angular width of the bright region and the power supplied to the scatterers.</p>",
    "heading": "Worked Example 14 - Coherent versus random scaling",
    "kind": "example"
   },
   {
    "body": "<p>Does a vanishing time-averaged cross term mean the instantaneous total field is the sum of intensities?</p>",
    "heading": "Concept Check 4",
    "kind": "check",
    "answer": "<p><b>Answer:</b> No. Fields still add instantaneously. The detector's averaging makes the signed cross term contribute zero to the reported mean.</p>"
   },
   {
    "heading": "Worked example 14A - What a finite exposure leaves behind",
    "kind": "example",
    "body": "<p>Two parallel-polarized waves each give intensity <span class=\"fl-inline\">I_0</span>. During a short reading the detector averages many optical cycles while the relative phase <span class=\"fl-inline\">\\delta</span> stays fixed. Between readings it changes independently and uniformly over a full turn. How much does the mean of 50 readings typically differ from <span class=\"fl-inline\">2I_0</span>?</p><p><b>Solution.</b> A single reading can be anywhere between zero and <span class=\"fl-inline\">4I_0</span>. Its departure from the mean comes entirely from interference.</p><span class=\"fl-display\">I-2I_0=2I_0\\cos\\delta.</span><p>The average cosine vanishes but its mean square is <span class=\"fl-inline\">1/2</span>. Squaring the departure before averaging gives</p><span class=\"fl-display\">\\operatorname{Var}(I)=4I_0^2\\langle\\cos^2\\delta\\rangle=2I_0^2.</span><p>For <span class=\"fl-inline\">M</span> independent readings the variance of the sum is <span class=\"fl-inline\">M</span> times this result. Divide by <span class=\"fl-inline\">M^2</span> for the variance of the mean. The relative rms fluctuation is</p><span class=\"fl-display\">\\frac{\\sqrt{\\operatorname{Var}(\\bar I)}}{2I_0}</span><span class=\"fl-display\">=\\frac{1}{\\sqrt{2M}}=0.10\\quad(M=50).</span><p>Random phase predicts the mean signal exactly while still allowing a ten percent rms variation from one such exposure to the next. We have neglected counting noise and intensity fluctuations of the individual sources.</p>"
   },
   {
    "heading": "Self-check - Fifty readings but only five phases",
    "kind": "check",
    "body": "<p>Suppose the phase instead persists for ten consecutive readings at a time. The five blocks have independent uniform phases. What relative rms fluctuation do you expect for the mean of all fifty readings?</p>",
    "answer": "<p>Each block repeats the same interference contribution ten times. The equal-weight mean is therefore the mean of five independent values. Its relative rms fluctuation is</p><span class=\"fl-display\">\\frac{1}{\\sqrt{2(5)}}\\simeq0.316.</span><p>It rises to about <span class=\"fl-inline\">32\\%</span>. Sampling faster within each block did nothing to average out its phase.</p>"
   }
  ]
 },
 {
  "id": "5",
  "title": "Scattering of light",
  "page": 17,
  "groups": [
   {
    "body": "<p>An incident electric field exerts force <i>q</i><b><i>E</i></b> on a bound charge. In a one-dimensional damped oscillator model,</p><span class=\"fl-display\">m\\ddot x+m\\gamma \\dot x+m\\omega_0 ^2x=qE_0\\cos \\omega  t</span><p>Using a complex amplitude convention, the displacement amplitude is</p><span class=\"fl-display\">\\tilde x=\\frac{(q/m)\\widetilde E_0}{\\omega_0 ^2-\\omega ^2+i\\gamma \\omega }</span><p>Acceleration amplitude is <i>ω<sup>2</sup>|</i><span class=\"fl-inline\">\\tilde{x}</span><i>|</i>. The accelerating charge radiates. In the forward direction, coherent reradiation from many regularly driven atoms combines with the incident wave and contributes to refraction. Away from forward propagation, random gas positions and motion often make pairwise phases average out, so intensities from separate molecules can be summed.</p>",
    "heading": "A driven electron reradiates"
   },
   {
    "body": "<p>Define scattering cross section by</p><span class=\"fl-display\">\\sigma _s=\\frac{P_{\\mathrm{scat}}}{I_{\\mathrm{inc}}}</span><p>Because power divided by power per area has area units, <i>σ<sub>s</sub></i> acts as an effective collecting area for the specified scattering process. It does not assert that a point electron has a physical disk of that size.</p><p>Combining the driven amplitude with the Larmor formula gives the damped one-oscillator result</p><span class=\"fl-display\">\\sigma _s(\\omega )=\\frac{8\\pi r_e^2}3\\frac{\\omega ^4}{(\\omega_0 ^2-\\omega ^2)^2+\\gamma ^2\\omega ^2}</span><p>Neglecting damping away from resonance yields</p><span class=\"fl-display\">\\sigma _s(\\omega )=\\frac{8\\pi r_e^2}3\\frac{\\omega ^4}{(\\omega_0 ^2-\\omega ^2)^2}</span><p>Near resonance, damping cannot be dropped because the undamped denominator would vanish. Real atoms also require a quantum treatment and a sum over allowed transitions.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-32T-19-16.webp\" alt=\"A driven small particle reradiates with a dipole pattern · incident wave · dipole reradiation · strength proportional to 1/lambda to the fourth\"></button><figcaption>An incident field drives a bound charge; reradiation has a dipole pattern and a short-wavelength-enhanced Rayleigh cross section.</figcaption></figure>",
    "heading": "Cross section as an effective area"
   },
   {
    "body": "<p>For a free electron, set <i>ω<sub>0</sub>=0</i> and neglect damping at frequencies where the classical low-energy description is appropriate:</p><span class=\"fl-display\">\\sigma _T=\\frac{8\\pi r_e^2}3\\approx 6.65\\times10^{-29}\\ \\mathrm m^2</span><p>This is frequency independent in the classical Thomson regime. At photon energies where recoil and relativistic quantum effects matter, the Klein-Nishina result replaces it.</p>",
    "heading": "The Thomson limit"
   },
   {
    "body": "<p><b>Problem.</b> Use the classical electron radius <span class=\"fl-inline\">r_e=2.818\\times10^{-15}\\,\\mathrm m</span> to calculate the Thomson cross section. What disk radius would give that same area?</p><p><b>Solution.</b> In the low-energy limit, integrating the angular scattering pattern gives <span class=\"fl-inline\">\\sigma_T=(8\\pi/3)r_e^2</span>. Squaring the length converts it into the required area.</p><span class=\"fl-display\">\\sigma _T=\\frac{8\\pi}3(2.818\\times10^{-15})^2=6.65\\times10^{-29}\\ \\mathrm m^2</span><p>Now solve <span class=\"fl-inline\">\\pi R^2=\\sigma_T</span> for the positive radius.</p><span class=\"fl-display\">R=\\sqrt{\\frac83}\\,r_e\\approx4.60\\times10^{-15}\\,\\mathrm m.</span><p>The numerical factor explains why <span class=\"fl-inline\">R</span> differs from <span class=\"fl-inline\">r_e</span>. This equivalent disk visualizes an effective scattering area. It does not measure a material surface of the electron.</p>",
    "heading": "Worked Example 15 - Thomson scattering area",
    "kind": "example"
   },
   {
    "body": "<p>For bound electrons driven well below resonance, <i>ω&lt;&lt;ω<sub>0</sub></i>. Then</p><span class=\"fl-display\">\\sigma _R\\approx \\frac{8\\pi r_e^2}3\\left(\\frac{\\omega }{\\omega_0 }\\right)^4</span><p>Thus</p><span class=\"fl-display\">\\sigma _R\\propto\\omega ^4\\propto\\frac1{\\lambda ^4}</span><p>Shorter wavelengths are scattered much more strongly by particles much smaller than the wavelength. The proportionality coefficient for a real molecule depends on its polarizability rather than literally one electron oscillator, but the fourth-power wavelength dependence remains the defining Rayleigh trend away from resonances.</p>",
    "heading": "The Rayleigh limit"
   },
   {
    "body": "<p>Compare <i>450 nm</i> blue light with <i>650 nm</i> red light for identical incident spectral irradiance and a strict Rayleigh scatterer:</p><span class=\"fl-display\">\\frac{\\sigma _{450}}{\\sigma _{650}}=\\left(\\frac{650}{450}\\right)^4=4.35</span><p>Blue is scattered over four times as strongly in this simplified comparison. The visible sky color also depends on the solar spectrum, eye sensitivity, atmospheric path, ozone absorption, aerosols, and multiple scattering, so the perceived color is not determined by this ratio alone.</p>",
    "heading": "Worked Example 16 - Blue versus red wavelength",
    "kind": "example"
   },
   {
    "body": "<p>Every molecule is driven by the incident wave with a phase set by its location. In a perfectly periodic medium, coherent sums cancel in most directions and reinforce in allowed directions. In a dilute, disordered, moving gas, relative phases for off-axis scattering vary among pairs and over time. Cross terms average away, leaving the sum of single-molecule intensities. This makes the weak sideways Rayleigh scattering visible over the enormous number of atmospheric molecules.</p><p>The forward direction is special. Path phase from the incident wave and reradiation geometry can remain organized, and the coherent forward field is closely connected to refractive index. Saying \"random phases\" without naming direction and averaging scale would miss that distinction.</p>",
    "heading": "Why random gas scatters sideways"
   },
   {
    "body": "<p>When the Sun is high, an observer looking away from its disk sees light scattered from other directions into the line of sight. Small atmospheric molecules preferentially scatter shorter visible wavelengths, so the diffuse sky is blue. At sunset, direct sunlight follows a much longer slanted path through the atmosphere. More blue and violet light is scattered out of the direct beam, leaving a transmitted spectrum enriched in orange and red.</p><figure class=\"fl-figure\"><button type=\"button\" class=\"fl-enlarge\" aria-label=\"Enlarge diagram\"><img loading=\"lazy\" decoding=\"async\" src=\"feynman/figures/1-32T-21-17.webp\" alt=\"Short wavelengths scatter sideways more strongly than long wavelengths · Sun · red-rich transmitted light · observer · blue-rich side scattering\"></button><figcaption>Short paths send blue Rayleigh-scattered light sideways; long sunset paths remove more blue from the direct solar beam.</figcaption></figure><p>This explanation distinguishes two observations:</p><ul><li>blue sky is dominated by light scattered into a sideward view;</li><li>red sunset is direct or near-direct light after wavelength-selective removal along a long path.</li></ul><p>Real sunsets can be intensified or muted by aerosols, clouds, humidity, volcanic particles, and multiple scattering. Violet is scattered even more strongly than blue under a pure <i>λ<sup>−4</sup></i> law, but the Sun emits less visible power at the shortest wavelengths reaching the ground, human vision is less sensitive to violet, and atmospheric absorption and multiple scattering alter the balance.</p>",
    "heading": "Sky color and sunset geometry"
   },
   {
    "body": "<p>Suppose a simplified atmosphere has Rayleigh optical depth <i>0.100</i> at <i>600 nm</i>. At <i>450 nm</i>,</p><span class=\"fl-display\">\\tau _{450}=0.100\\left(\\frac{600}{450}\\right)^4=0.316</span><p>Direct-beam transmission in a single-scattering attenuation model is <i>T=e<sup>−τ</sup></i>. Thus <i>T<sub>600</sub>=0.905</i>, while <i>T<sub>450</sub>=0.729</i>. The shorter wavelength is removed more strongly. For a sunset path several times longer, both optical depths scale with path column, and the color contrast becomes larger until multiple scattering and aerosols invalidate the simple model.</p>",
    "heading": "Worked Example 17 - Optical depth scaling",
    "kind": "example"
   },
   {
    "body": "<p>If <i>N</i> molecules occupy a region much smaller than <i>λ</i>, the incident phase and selected scattering phase are nearly the same across the cluster. Their fields can add as <i>N</i>, giving intensity proportional to <i>N<sup>2</sup></i> in a direction. If the same molecules were widely separated with random phases, average intensity would scale as <i>N</i>. Condensation therefore creates strong scattering by correlated groups.</p><p>The <i>N<sup>2</sup></i> rule cannot grow without limit. Once particle size is comparable to wavelength, different parts acquire significant phase differences, internal fields and boundary conditions matter, and the angular distribution becomes structured. Mie theory describes scattering by spheres of arbitrary size parameter. Cloud droplets commonly scatter a broad visible range strongly and undergo multiple scattering, which helps clouds appear bright white or gray rather than saturated blue.</p>",
    "heading": "Coherent clusters, droplets, and clouds"
   },
   {
    "body": "<p>A subwavelength cluster contains <i>N=500</i> identical molecular scatterers. In a direction where all scattered fields align, its ideal intensity relative to one molecule is</p><span class=\"fl-display\">\\frac{I_{\\mathrm{cluster}}}{I_1}=N^2=2.50\\times10^5</span><p>Five hundred independent random scatterers would average to only <i>500I<sub>1</sub></i>. The coherent directional enhancement is a factor of <i>500</i>. This estimate assumes the cluster is sufficiently small, each molecule responds as before, multiple scattering inside the cluster is negligible, and observation direction preserves phase alignment. As the cluster grows toward a wavelength, those assumptions fail.</p>",
    "heading": "Worked Example 18 - Cluster enhancement and its limit",
    "kind": "example"
   },
   {
    "body": "<p>A dipole does not radiate along its oscillation axis. Consider unpolarized sunlight traveling horizontally and observe light scattered at <i>90°</i>. The component of incident electric field that drives charges along the observer's line of sight cannot radiate toward the observer. The perpendicular component can. Therefore single-scattered light near <i>90°</i> is strongly linearly polarized.</p>",
    "heading": "Polarization of right-angle scattering"
   },
   {
    "body": "<p>If ideal single scattering at <i>90°</i> produces linearly polarized intensity <i>I<sub>max</sub></i>, a linear analyzer at angle <i>β</i> to that polarization transmits</p><span class=\"fl-display\">I(\\beta )=I_{\\max}\\cos ^2\\beta</span><p>Rotating the analyzer from <i>0°</i> to <i>90°</i> changes transmission from <i>I<sub>max</sub></i> to zero. A nonzero experimental minimum can result from multiple scattering, aerosols, unpolarized background, finite angular acceptance, or imperfect analyzer extinction. The angular modulation, not one reading, tests polarization.</p>",
    "heading": "Worked Example 19 - Analyzer test",
    "kind": "example"
   },
   {
    "body": "<p>A cell transmits <i>70%</i> of an incident beam. An integrating sphere measures scattered power equal to <i>20%</i> of input, and specular reflections account for <i>3%</i>. Energy accounting assigns</p><span class=\"fl-display\">100\\%-70\\%-20\\%-3\\%=7\\%</span><p>to absorption and unmeasured loss combined. Calling the full <i>30%</i> direct-beam reduction \"absorption\" would be wrong because two thirds of it was observed as scattered light. A better experiment calibrates sphere collection efficiency and measures blank-cell reflection so the residual can be given with uncertainty.</p>",
    "heading": "Worked Example 20 - Separating absorption from scattering",
    "kind": "example"
   },
   {
    "body": "<p>The Rayleigh approximation requires a size parameter <span class=\"fl-inline\">x=2\\pi a/\\lambda\\ll1</span>. For <span class=\"fl-inline\">\\lambda=500\\,\\mathrm{nm}</span>, compare a particle of radius <span class=\"fl-inline\">5\\,\\mathrm{nm}</span> with a cloud droplet of radius <span class=\"fl-inline\">5\\,\\mu\\mathrm m</span>. Why need the cloud not show the same <span class=\"fl-inline\">\\lambda^{-4}</span> color dependence?</p>",
    "heading": "Concept Check 5",
    "kind": "check",
    "answer": "<p>Express each radius in the same units as the wavelength. The size parameters are</p><span class=\"fl-display\">x_1=2\\pi\\frac5{500}\\approx0.063,\\qquad x_2=2\\pi\\frac{5000}{500}\\approx63.</span><p>The first particle is small on the wave scale. Across the droplet the phase of the incident field varies substantially. A single pointlike dipole no longer describes the full response. Multiple scattering in a cloud can further change its appearance.</p>"
   },
   {
    "body": "<p>If two identical scatterers are coherent, is their intensity four times the one-scatterer value in every direction? Compare phase differences of zero and <span class=\"fl-inline\">\\pi/2</span>.</p>",
    "heading": "Concept Check 6",
    "kind": "check",
    "answer": "<p>For equal magnitudes and phase difference <span class=\"fl-inline\">\\delta</span>, the intensity relative to one scatterer is</p><span class=\"fl-display\">\\frac I{I_1}=|1+e^{i\\delta}|^2=2+2\\cos\\delta.</span><p>The ratios are <span class=\"fl-inline\">4</span> and <span class=\"fl-inline\">2</span>, respectively. Coherence means the phase relation is stable. It need not be the same in every direction. To find the total power, integrate over the angular pattern and account for how the source drives the particles and how they interact.</p>"
   }
  ]
 },
 {
  "id": "deeper",
  "title": "Further derivations and applications",
  "page": 23,
  "groups": [
   {
    "heading": "A unified reasoning framework",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Begin at the feed or mechanical driver. Identify the average work rate delivered to the charged system. In a steady state, divide it among radiated power, material heating, absorption in surroundings, and any other measured channel. Reactive energy stored near the source can be large even though its cycle-average transfer is zero. Radiation resistance is an input-accounting parameter:</p><span class=\"fl-display\">R_{\\mathrm{rad}}=\\frac{P_{\\mathrm{rad}}}{I_{\\mathrm{rms}}^2}</span><p>It should not be inferred from total input resistance unless other losses and reactance have been separated. Conversely, a far-field integration can determine <i>P<sub>rad</sub></i> without knowing every near-field force; conservation then constrains the in-phase source reaction.</p>",
    "heading": "Chain 1: source work to radiated power"
   },
   {
    "body": "<p>Write the far-zone flux, retain its angular factor, multiply by the correct spherical area element, and integrate. For an axisymmetric dipole,</p><span class=\"fl-display\">dA=r^2\\sin \\theta \\,d\\theta \\,d\\phi</span><p>Integrating azimuth gives <i>2π</i>, leaving the <i>sin<sup>3</sup>θ</i> integral because the dipole flux already contains <i>sin<sup>2</sup>θ</i>. The <i>r<sup>2</sup></i> area cancels inverse-square flux. A result retaining <i>r</i> after a full-sphere lossless integration signals an error.</p>",
    "heading": "Chain 2: field pattern to total power"
   },
   {
    "body": "<p>State which energy is stored and which loss is averaged. Use</p><span class=\"fl-display\">\\frac1Q=\\frac{P_{\\mathrm{loss}}}{\\omega  W}</span><p>When several independent exponential loss channels act on the same stored energy, their inverse <i>Q</i> values add. Energy decays with rate <i>ω/Q</i>; amplitude decays at half that rate. In a weakly damped resonance, fractional linewidth is of order <i>1/Q</i>, subject to the reported width convention.</p>",
    "heading": "Chain 3: power loss to decay and linewidth"
   },
   {
    "body": "<p>Always add fields first. Then write explicitly what the detector averages:</p><span class=\"fl-display\">\\left\\langle\\left|\\sum_j A_je^{i\\phi _j}\\right|^2\\right\\rangle</span><p>Move the averaging operation through the expansion only after identifying whether phases are constant, spatially unresolved, temporally drifting, spectrally broad, polarization-orthogonal, or ensemble random. \"Independent\" is shorthand for a correlation statement relative to a measurement, not a command to skip field superposition.</p>",
    "heading": "Chain 4: amplitudes to measured source addition"
   },
   {
    "body": "<p>The incident field drives displacement; displacement determines acceleration; acceleration radiates. Divide total reradiated power by incident irradiance to obtain cross section. Then take a controlled frequency limit:</p><ul><li><i>ω<sub>0</sub>=0</i> with low photon energy gives Thomson scattering;</li><li><i>ω&lt;&lt;ω<sub>0</sub></i> gives Rayleigh scattering;</li><li><i>ω≈ω<sub>0</sub></i> requires damping and, for atoms, quantum resonance physics;</li><li>particle size comparable with <i>λ</i> requires finite-size scattering rather than a point-dipole approximation.</li></ul>",
    "heading": "Chain 5: incident drive to scattering"
   },
   {
    "body": "<p>A bound-electron model has natural wavelength corresponding to <i>ω<sub>0</sub>=4ω</i>, negligible damping, and is driven at <i>ω</i>. Relative to the Thomson cross section,</p><span class=\"fl-display\">\\frac{\\sigma _s}{\\sigma _T}=\\frac{\\omega ^4}{(\\omega_0 ^2-\\omega ^2)^2}=\\frac1{(16-1)^2}=\\frac1{225}</span><p>The Rayleigh approximation would give <i>(ω/ω<sub>0</sub>)<sup>4</sup>=1/256</i>, about <i>12.1%</i> lower. Because <i>ω/ω<sub>0</sub>=0.25</i> is small but not infinitesimal, the difference is plausible. The exact denominator remains nonzero, the ratio is dimensionless, and the cross section is below the free-electron value, passing basic checks.</p>",
    "heading": "Worked Example 21 - One complete model audit",
    "kind": "example"
   },
   {
    "heading": "Further deductions and connections",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>Maximum power transfer from a generator requires matching the relevant source and load impedances, but a good match does not by itself imply high radiation efficiency. A matched lossy dummy load and a matched antenna can both accept power while sending it to different destinations. Efficiency measurements require separating <i>R<sub>rad</sub></i> from <i>R<sub>loss</sub></i>, commonly through field measurements, calibrated reference antennas, Wheeler-cap methods, or validated simulation.</p>",
    "heading": "Radiation resistance and impedance matching"
   },
   {
    "body": "<p>A finite exponential wave train cannot be perfectly monochromatic. Shorter decay time produces broader spectrum; longer decay produces narrower spectrum. This is a Fourier relationship, not an instrumental defect. Additional random collisions shorten correlation time and broaden lines. Doppler broadening is different: a distribution of velocities shifts many narrow emitters to different center frequencies, producing an inhomogeneous ensemble width.</p>",
    "heading": "Lifetime-linewidth duality"
   },
   {
    "body": "<p>For <i>N</i> equal random phases, the mean complex amplitude is zero, but the mean squared magnitude is <i>NA<sup>2</sup></i>. A typical resultant amplitude is therefore of order <i>√(N) A</i>, not zero. This explains how many pairwise cross terms average away while a positive total intensity remains. Phase alignment changes the resultant from the random-walk scale <i>√(N) A</i> to <i>NA</i>.</p>",
    "heading": "Random phasor walks"
   },
   {
    "body": "<p>Scattering and forward interference are not independent stories. In full wave theory, extinction of a forward beam is tied to the forward scattering amplitude through the optical theorem. The elementary chapter foreshadows this link by connecting coherent forward reradiation with refraction and off-axis random-phase radiation with visible scattering. A rigorous treatment requires complex polarizability, absorption, and boundary conditions.</p>",
    "heading": "Optical theorem caution"
   },
   {
    "body": "<p>Rayleigh's <i>λ<sup>−4</sup></i> law describes particles much smaller than wavelength and frequencies away from strong resonances. Aerosols often have sizes closer to visible wavelengths and scatter more weakly dependent on color, producing white haze. Very large droplets create angular features such as rainbows and glories through refraction, reflection, diffraction, and interference. Multiple scattering depolarizes light and prevents a simple single-event cross section from predicting every sky radiance.</p>",
    "heading": "Atmospheric limits"
   },
   {
    "heading": "Laboratory reasoning and data interpretation",
    "kind": "part",
    "body": ""
   },
   {
    "body": "<p>One route starts with terminal power and current, but current calibration must refer to the same feed plane as power. Reflected power in the transmission line should be removed from forward power. Conductor and matching-network heating can be estimated calorimetrically or by a validated loss model. A second route integrates far-field radiation intensity over angle. Agreement between the two routes, within uncertainty, supports the inferred radiation resistance.</p><p>Neither route is trivial. A finite chamber can reflect fields. A directional scan may miss polarization components or solid-angle regions. Probe loading can perturb the current. A balun, cable, support, and ground plane can radiate. The useful lesson is methodological: radiation resistance is not read from one instrument without a model; it is inferred from a closed and tested power balance.</p>",
    "heading": "Measuring a radiation resistance"
   },
   {
    "body": "<p>Suppose <i>P<sub>rad</sub>=20.0±1.0 W</i> and <i>I<sub>rms</sub>=0.500±0.010 A</i>, with independent small uncertainties. The central value is</p><span class=\"fl-display\">R_{\\mathrm{rad}}=\\frac{20.0}{0.500^2}=80.0\\ \\Omega</span><p>For <i>R=P/I<sup>2</sup></i>, approximate fractional uncertainty is</p><span class=\"fl-display\">\\frac{\\delta  R}R\\approx \\sqrt{\\left(\\frac{\\delta  P}P\\right)^2+\\left(2\\frac{\\delta  I}I\\right)^2}=\\sqrt{0.050^2+0.040^2}=0.064</span><p>Thus <i>R<sub>rad</sub>≈80.0±5.1 Ω</i>. Quoting <i>80.000 Ω</i> would falsely imply precision. If current and power calibrations share systematic errors, covariance must also be considered.</p>",
    "heading": "Worked Example 22 - Uncertainty in an inferred resistance",
    "kind": "example"
   },
   {
    "body": "<p>Natural radiative damping and collision rates act on each emitter's temporal coherence and commonly produce Lorentzian-like homogeneous broadening. Doppler shifts differ from atom to atom and commonly produce a Gaussian-like inhomogeneous distribution. Their combination can make a Voigt profile. Measuring width versus gas pressure can separate a pressure-dependent contribution; measuring width versus temperature can reveal Doppler scaling; extrapolating both toward zero can approach, but does not automatically prove, a natural linewidth.</p><p>Instrument response also broadens spectra. A measured profile is a convolution of source spectrum and spectrometer response. Deconvolution is sensitive to noise and requires a calibrated line-spread function. A good report states whether the quoted width is observed, instrument-corrected, homogeneous, or inferred natural width.</p>",
    "heading": "Distinguishing homogeneous and inhomogeneous broadening"
   },
   {
    "body": "<p>A detector does not simply \"look for interference.\" It applies weighting functions in time, space, and frequency. The measured intensity can be viewed as an ideal pattern convolved with detector response. A wide aperture smooths fine spatial fringes; long integration smooths fast beats; broad spectral sensitivity sums patterns with different wavelength. The Fourier transform of each weighting window controls how strongly a particular phase variation survives.</p><p>This viewpoint unifies apparently different failures of visibility. It also suggests repairs: shrink the aperture, shorten integration, narrow the spectrum, lock phases, align polarizations, or record enough resolved data to reconstruct the correlation afterward. Each repair trades signal-to-noise ratio, light collection, or bandwidth against resolution.</p>",
    "heading": "Interference averaging as a convolution"
   },
   {
    "body": "<p>Equal sources have frequency difference <i>Δν=100 Hz</i>. A rectangular detector exposure lasts <i>T<sub>m</sub>=7.50 ms</i>. The cross-term amplitude is reduced by</p><span class=\"fl-display\">F=\\left|\\frac{\\sin (\\pi\\Delta\\nu T_m)}{\\pi\\Delta\\nu T_m}\\right|=\\left|\\frac{\\sin (0.75\\pi)}{0.75\\pi}\\right|=0.300</span><p>Only <i>30.0%</i> of ideal modulation survives. If the exposure were exactly <i>10.0 ms</i>, one full beat period, the rectangular average would be zero. The result assumes uniform exposure and stable amplitudes; a rolling shutter or electronic filter has a different weighting function.</p>",
    "heading": "Worked Example 23 - Finite integration of a beat",
    "kind": "example"
   },
   {
    "body": "<p>Place a dilute sample in a calibrated beam of known irradiance. Measure total scattered power with an integrating sphere, correct for port loss, sample-cell reflection, detector spectrum, and background, then divide by the number of scatterers if a per-particle cross section is desired. The sample should be dilute enough that a photon is unlikely to scatter multiple times and that particles do not alter one another's response.</p><p>Angular measurements provide a differential cross section, power per solid angle divided by incident irradiance. Integrating the differential result over all directions should match the total cross section. Missing forward angles can be especially serious because the direct beam obscures small-angle scattering. Energy conservation connects extinction, scattering, and absorption, so transmission alone cannot identify which process removed light.</p>",
    "heading": "Measuring a scattering cross section"
   },
   {
    "body": "<p>A dilute gas has number density <i>n=2.00×10<sup>22</sup> m<sup>−3</sup></i>, path length <i>L=0.500 m</i>, and measured single-scattering optical depth <i>τ=6.00×10<sup>−4</sup></i> after absorption is excluded. In the independent-scatterer limit,</p><span class=\"fl-display\">\\tau =n\\sigma _sL</span><p>Therefore</p><span class=\"fl-display\">\\sigma _s=\\frac{\\tau }{nL}=\\frac{6.00\\times10^{-4}}{(2.00\\times10^{22})(0.500)}=6.00\\times10^{-26}\\ \\mathrm m^2</span><p>Transmission is <i>e<sup>−τ</sup>≈0.999400</i>, so the lost direct fraction is small, consistent with the single-scattering assumption. If particles cluster, the inferred per-molecule value can change because intensities no longer add independently.</p>",
    "heading": "Worked Example 24 - From sample attenuation to molecular cross section",
    "kind": "example"
   },
   {
    "body": "<p>First compare particle size <i>a</i> with wavelength using <i>x=2π a/λ</i>. If <i>x&lt;&lt;1</i>, a dipole approximation may work. Next compare drive frequency with internal resonances. A free electron leads to Thomson scattering; a bound, off-resonant small particle leads to Rayleigh behavior; near resonance requires damping and often quantum transition physics. If <i>x</i> is not small, use Mie theory for spheres or a more general electromagnetic solver. If concentration is high, include dependent scattering, structure factors, and multiple scattering.</p><p>Finally ask what is measured: total power, one angle, one polarization, direct-beam extinction, or apparent radiance. These are related but not interchangeable. Many conceptual errors arise from applying a total cross section to one direction or using a single-scattering result in an optically thick cloud.</p>",
    "heading": "A decision tree for scattering regimes"
   },
   {
    "body": "<p>A spherical aerosol has radius <i>a=100 nm</i> and is illuminated at <i>λ=500 nm</i>. Its size parameter is</p><span class=\"fl-display\">x=\\frac{2\\pi a}{\\lambda }=\\frac{2\\pi(100)}{500}=1.26</span><p>Since <i>x</i> is not much less than one, a pure Rayleigh law is not reliably quantitative. Mie-scale angular and spectral structure should be expected. By contrast, a <i>2 nm</i> molecule at the same wavelength has <i>x=0.025</i>, much more compatible with a dipole approximation if it is also off resonance.</p>",
    "heading": "Worked Example 25 - Regime identification",
    "kind": "example"
   },
   {
    "body": "<p>Every major result in the chapter is a ratio or balance. Radiation resistance compares power with current squared. <i>Q</i> compares stored energy with loss per radian. Coherence compares cross correlation with separate intensities. Cross section compares scattered power with incident irradiance. These quantities compress a complex field problem into one parameter, but each is meaningful only after its reference amplitude, averaging operation, geometry, and regime have been declared.</p>",
    "heading": "Synthesis checkpoint"
   }
  ]
 },
 {
  "id": "review",
  "title": "Review and reference",
  "page": 28,
  "groups": [
   {
    "body": "<p>Radiation resistance is an equivalent input representation of outward electromagnetic power. Ohmic resistance represents heating. Both are real impedance components, but their energy destinations differ. Repair the statement by reporting <i>P<sub>rad</sub></i> and <i>P<sub>heat</sub></i> separately.</p>",
    "heading": "Misconception 1: radiation resistance is a hot resistor hidden in the antenna",
    "kind": "alert"
   },
   {
    "body": "<p>Feed cables, conductors, dielectrics, ground, and matching networks can dissipate power. Repair the inference by measuring or modeling those losses and using <i>R<sub>in</sub>=R<sub>rad</sub>+R<sub>loss</sub></i> only under a clearly stated equivalent circuit.</p>",
    "heading": "Misconception 2: every real input resistance is radiation resistance",
    "kind": "alert"
   },
   {
    "body": "<p>For a sinusoid, <i>I<sub>rms</sub>=I<sub>0</sub>/√(2)</i>. Average power is <i>I<sub>rms</sub><sup>2</sup>R=½I<sub>0</sub><sup>2</sup>R</i>. Repair the calculation by labeling every amplitude peak or rms before substitution.</p>",
    "heading": "Misconception 3: peak current can be inserted directly into P=I2R without qualification",
    "kind": "alert"
   },
   {
    "body": "<p>Radiation field is proportional to acceleration; energy flux is proportional to field squared. Reversing acceleration changes field sign but not total power. Repair the scaling by keeping the field-to-intensity step explicit.</p>",
    "heading": "Misconception 4: the Larmor power follows a, not a2",
    "kind": "alert"
   },
   {
    "body": "<p>Spherical band area adds another <i>sinθ</i>, producing <i>sin<sup>3</sup>θ</i>. Repair the integral by deriving <i>dA=r<sup>2</sup>sinθ dθ dφ</i> rather than treating equal angle intervals as equal areas.</p>",
    "heading": "Misconception 5: the dipole's sin2θ factor is the complete integration measure",
    "kind": "alert"
   },
   {
    "body": "<p>Retarded acceleration identifies the radiative field contribution, but near-field storage can shift energy bookkeeping through total derivatives. Repair the claim by using complete-cycle averages or total energy over an acceleration episode.</p>",
    "heading": "Misconception 6: a far-zone power crossing now was lost at one precisely defined source instant",
    "kind": "alert"
   },
   {
    "body": "<p>In older electromagnetic notation used here, <i>e<sub>hist</sub><sup>2</sup>=q<sub>e</sub><sup>2</sup>/(4πε<sub>0</sub>)</i>. Repair the unit mismatch by rewriting every formula in one declared system before inserting numbers.</p>",
    "heading": "Misconception 7: the historical symbol e2 is simply coulomb charge squared",
    "kind": "alert"
   },
   {
    "body": "<p>Energy is proportional to squared amplitude. If <i>W</i> decays as <span class=\"fl-inline\">e^{-t/\\tau_W}</span>, amplitude decays as <span class=\"fl-inline\">e^{-t/(2\\tau_W)}</span>. Repair the answer by naming the <i>1/e</i> quantity.</p>",
    "heading": "Misconception 8: energy and amplitude have the same decay time",
    "kind": "alert"
   },
   {
    "body": "<p>The value <i>r<sub>e</sub></i> is a classical combination of constants. Modern experiments treat the electron as pointlike at much smaller probed scales, within current limits. Repair the interpretation by calling <i>r<sub>e</sub></i> a useful classical length scale.</p>",
    "heading": "Misconception 9: the classical electron radius is a measured hard edge",
    "kind": "alert"
   },
   {
    "body": "<p>Their fields superpose. Stable fringes disappear when relative phase averages across the detector's time, area, bandwidth, polarization, or ensemble. Repair the slogan by specifying coherence and resolution.</p>",
    "heading": "Misconception 10: two different sources never interfere",
    "kind": "alert"
   },
   {
    "body": "<p>It means positive and negative cross-term contributions cancel in the average. The self terms remain, so intensity generally equals their sum. Repair the reasoning by expanding the squared phasor sum before averaging.</p>",
    "heading": "Misconception 11: a zero average cross term means total field is zero",
    "kind": "alert"
   },
   {
    "body": "<p>A random phasor sum fluctuates with typical magnitude of order <i>√(N) A</i>. Its mean vector may be zero while its mean intensity is <i>NA<sup>2</sup></i>. Repair the confusion by distinguishing mean amplitude from mean squared amplitude.</p>",
    "heading": "Misconception 12: random phases make the resultant amplitude exactly zero",
    "kind": "alert"
   },
   {
    "body": "<p>Cross section is total event rate or scattered power divided by incident flux. It can be larger or smaller than a geometric area and depends on frequency and internal response. Repair the picture by checking its operational definition.</p>",
    "heading": "Misconception 13: a scattering cross section is the physical area of a particle",
    "kind": "alert"
   },
   {
    "body": "<p>A free electron in the Thomson limit has frequency-independent cross section. The fourth-power law arises for a bound oscillator driven well below resonance. Repair the conclusion by checking <i>ω<sub>0</sub></i>.</p>",
    "heading": "Misconception 14: all classical electron scattering varies as λ-4",
    "kind": "alert"
   },
   {
    "body": "<p>Scattering strength is only one factor. Solar spectrum, atmospheric transmission, ozone, multiple scattering, and human spectral sensitivity affect perceived color. Repair the model by separating scattering cross section from detected visual response.</p>",
    "heading": "Misconception 15: the sky should be violet because violet scatters most",
    "kind": "alert"
   },
   {
    "body": "<p>As clusters approach a wavelength, phases differ across them and internal electromagnetic structure matters. Multiple scattering and finite energy supply also constrain the result. Repair the extrapolation by checking size parameter <i>2π a/λ</i>.</p>",
    "heading": "Misconception 16: cloud brightness is unlimited N2 Rayleigh scattering",
    "kind": "alert"
   },
   {
    "body": "<p>The elementary dominant explanation is selective removal of shorter wavelengths from a long direct path. Some scattered light also contributes, especially with aerosols and clouds. Repair the geometry by drawing incident, direct, and side-scattered rays.</p>",
    "heading": "Misconception 17: red sunsets are red light scattered into the direct solar beam",
    "kind": "alert"
   },
   {
    "body": "<p>Ideal single Rayleigh scattering has strong polarization near <i>90°</i>, but multiple scattering, aerosols, ground reflection, clouds, and finite viewing angles reduce it. Repair the prediction by stating the single-scattering limit.</p>",
    "heading": "Misconception 18: right-angle sky light is perfectly polarized everywhere",
    "kind": "alert"
   },
   {
    "body": "<p>Radiation resistance expresses the average power that an oscillator or antenna loses from its driving circuit into electromagnetic radiation. It is defined relative to a stated current and is distinct from heat-producing resistance and reactive impedance.</p><p>The angular flux of a nonrelativistically accelerated charge varies as <i>a<sup>2</sup>sin<sup>2</sup>θ/r<sup>2</sup></i>. Integrating over spherical bands gives the Larmor power <i>q<sup>2</sup>a<sup>2</sup>/(6πε<sub>0</sub>c<sup>3</sup>)</i>. Harmonic motion produces average power proportional to <i>q<sup>2</sup>ω<sup>4</sup>x<sub>0</sub><sup>2</sup></i>.</p><p>Radiative loss makes a free charged oscillator decay. Quality factor satisfies <i>1/Q=P<sub>loss</sub>/(ω W)</i>. Energy decays as <i>e<sup>−ω t/Q</sup></i>, while amplitude decays twice as slowly. The classical electron model gives <i>Q=3λ/(4π r<sub>e</sub>)</i> and connects decay time with linewidth, though real atomic spectra require quantum and environmental physics.</p><p>Independent sources still superpose as fields. Their measured cross terms can vanish through spatial, temporal, spectral, polarization, or ensemble averaging. Random equal sources give average intensity proportional to <i>N</i>; phase-aligned fields can give directional intensity proportional to <i>N<sup>2</sup></i>.</p><p>Incident light drives bound charges, whose acceleration reradiates. Dividing scattered power by incident irradiance defines a cross section. The free-electron Thomson limit is constant, while the below-resonance bound-electron Rayleigh limit varies as <i>ω<sup>4</sup></i> or <i>λ<sup>−4</sup></i>. This preference helps make the diffuse sky blue and long-path direct sunlight red. Coherent subwavelength clusters scatter strongly, while wavelength-sized droplets require finite-size theory and help clouds appear white. Right-angle single scattering is strongly polarized.</p>",
    "heading": "Chapter summary",
    "major": true
   },
   {
    "body": "<p>Vacuum sinusoidal irradiance:</p><span class=\"fl-display\">\\langle S\\rangle=c\\epsilon _0E_{\\mathrm{rms}}^2=\\frac{E_{\\mathrm{rms}}^2}{Z_0}</span><p>Radiation resistance and simple efficiency:</p><span class=\"fl-display\">P_{\\mathrm{rad}}=I_{\\mathrm{rms}}^2R_{\\mathrm{rad}},\\quad \\eta=\\frac{R_{\\mathrm{rad}}}{R_{\\mathrm{rad}}+R_{\\mathrm{loss}}}</span><p>Angular accelerated-charge flux and Larmor power:</p><span class=\"fl-display\">S(r,\\theta )=\\frac{q^2a^2\\sin ^2\\theta }{16\\pi^2\\epsilon _0c^3r^2},\\quad  P=\\frac{q^2a^2}{6\\pi\\epsilon _0c^3}</span><p>Harmonic average radiated power:</p><span class=\"fl-display\">\\langle P\\rangle=\\frac{q^2\\omega ^4x_0^2}{12\\pi\\epsilon _0c^3}</span><p>Quality factor, energy decay, and amplitude decay:</p><span class=\"fl-display\">Q=\\frac{\\omega  W}{P_{\\mathrm{loss}}},\\quad  W=W_0e^{-\\omega  t/Q},\\quad  x_0(t)=x_0(0)e^{-\\omega  t/(2Q)}</span><p>Classical electron radius and radiation-limited oscillator <i>Q</i>:</p><span class=\"fl-display\">r_e=\\frac{q_e^2}{4\\pi\\epsilon _0m_ec^2},\\quad  Q=\\frac{3\\lambda }{4\\pi r_e}</span><p>Two-source squared amplitude:</p><span class=\"fl-display\">A_R^2=A_1^2+A_2^2+2A_1A_2\\cos (\\phi _1-\\phi _2)</span><p>Driven oscillator:</p><span class=\"fl-display\">\\tilde x=\\frac{(q/m)\\widetilde E_0}{\\omega_0 ^2-\\omega ^2+i\\gamma \\omega }</span><p>Scattering cross section:</p><span class=\"fl-display\">\\sigma _s=\\frac{8\\pi r_e^2}3\\frac{\\omega ^4}{(\\omega_0 ^2-\\omega ^2)^2+\\gamma ^2\\omega ^2}</span><p>Thomson and Rayleigh limits:</p><span class=\"fl-display\">\\sigma _T=\\frac{8\\pi r_e^2}3,\\quad \\sigma _R\\approx \\sigma _T\\left(\\frac{\\omega }{\\omega_0 }\\right)^4</span>",
    "heading": "Formula sheet",
    "major": true
   },
   {
    "body": "<p><b>Absorption:</b> Transfer of incident electromagnetic energy into internal or other nonradiative degrees of freedom.</p><p><b>Beat:</b> Intensity modulation caused by a steadily changing phase difference between nearby frequencies.</p><p><b>Classical electron radius</b> <i>r<sub>e</sub></i><b>:</b> Length formed from electron charge, mass, <i>ε<sub>0</sub></i>, and <i>c</i>; not a literal hard electron size.</p><p><b>Coherence time:</b> Characteristic interval over which a field maintains useful phase correlation.</p><p><b>Cross section:</b> Effective area equal to event rate or scattered power divided by incident flux.</p><p><b>Damping rate</b> <i>γ</i><b>:</b> Parameter setting exponential decay and resonance width under a stated oscillator convention.</p><p><b>Independent sources:</b> Sources whose mutual cross terms average away for the specified measurement.</p><p><b>Larmor formula:</b> Nonrelativistic total radiated power <i>q<sup>2</sup>a<sup>2</sup>/(6πε<sub>0</sub>c<sup>3</sup>)</i>.</p><p><b>Linewidth:</b> Frequency or wavelength width assigned to a spectral feature under a defined width convention.</p><p><b>Mie scattering:</b> Electromagnetic scattering by particles whose size cannot be treated as negligible compared with wavelength.</p><p><b>Optical depth</b> <i>τ</i><b>:</b> Dimensionless integrated extinction measure; simple direct transmission is <i>e<sup>−τ</sup></i>.</p><p><b>Quality factor</b> <i>Q</i><b>:</b> Angular frequency times stored energy divided by average power loss.</p><p><b>Radiation damping:</b> Decay caused by energy carried away in radiation.</p><p><b>Radiation resistance:</b> Equivalent real input resistance representing radiated power for a specified current.</p><p><b>Rayleigh scattering:</b> Small-particle, off-resonant scattering with characteristic <i>λ<sup>−4</sup></i> dependence.</p><p><b>Scattering:</b> Redirection of incident wave energy by induced or other radiating sources.</p><p><b>Thomson scattering:</b> Classical low-energy scattering from a free electron with cross section <i>8π r<sub>e</sub><sup>2</sup>/3</i>.</p>",
    "heading": "Glossary",
    "major": true
   }
  ]
 }
]);
